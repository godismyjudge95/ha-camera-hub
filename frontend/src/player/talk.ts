// Push to talk: microphone audio to a camera's speaker over a go2rtc
// backchannel.
//
// Talk uses its own WebRTC connection that only sends audio, so the video
// keeps playing on its own connection. The microphone is open only while the
// button is held. Between presses the connection stays open with no track, so
// the next press starts at once; it closes after IDLE_CLOSE_MS without a
// press, or when the page goes to the background.

import { getIceServers } from "../api/ha";
import type { HomeAssistant } from "../ha-types";
import { type StreamSource, negotiate, openSocket, waitForConnection } from "./go2rtc-socket";
import { errorMessage } from "../errors";
import { logger } from "../log";

const log = logger("talk");

const CONNECT_TIMEOUT_MS = 8000;
const IDLE_CLOSE_MS = 30_000;

export type TalkPhase = "idle" | "connecting" | "talking" | "error";

export interface TalkUpdate {
  phase: TalkPhase;
  // Microphone loudness from 0 to 1, while talking.
  level: number;
  message?: string;
}

// Why talk cannot work on this page, or undefined when it can.
export function talkUnavailableReason(): string | undefined {
  if (!window.isSecureContext) return "Talk needs Home Assistant over HTTPS";
  // The Home Assistant app for macOS, for example, has neither.
  if (typeof RTCPeerConnection === "undefined" || !navigator.mediaDevices?.getUserMedia) {
    return "Talk does not work in this app. Open Home Assistant in a web browser to talk.";
  }
  return undefined;
}

export class Talk {
  private source?: StreamSource;
  private pc?: RTCPeerConnection;
  private sender?: RTCRtpSender;
  private ws?: WebSocket;
  private microphone?: Promise<MediaStream>;
  private audio?: AudioContext;
  private meterFrame?: number;
  private closeTimer?: ReturnType<typeof setTimeout>;
  private connecting?: Promise<void>;
  private pressed = false;

  constructor(
    private readonly getHass: () => HomeAssistant,
    private readonly onUpdate: (update: TalkUpdate) => void,
  ) {}

  // The button went down.
  async press(source: StreamSource): Promise<void> {
    this.pressed = true;
    clearTimeout(this.closeTimer);
    if (this.source && this.source.stream !== source.stream) this.close();
    this.source = source;
    try {
      const reason = talkUnavailableReason();
      if (reason) throw new Error(reason);
      this.microphone ??= navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      const microphone = this.microphone;
      if (!this.pc) {
        this.onUpdate({ phase: "connecting", level: 0 });
        this.connecting ??= this.connect(source);
      }
      const [stream] = await Promise.all([microphone, this.connecting]);
      if (!this.pressed || this.microphone !== microphone) return;
      await this.sender?.replaceTrack(stream.getAudioTracks()[0] ?? null);
      this.onUpdate({ phase: "talking", level: 0 });
      this.startMeter(stream);
    } catch (error) {
      this.close();
      const message = talkErrorMessage(error);
      log.warn(`Talk to ${source.stream} failed: ${message}`, { error: (error as { name?: string }).name });
      this.onUpdate({ phase: "error", level: 0, message });
    }
  }

  // The button came up: free the microphone, and keep the connection for
  // the next press.
  release(): void {
    this.pressed = false;
    this.releaseMicrophone();
    if (this.pc) this.onUpdate({ phase: "idle", level: 0 });
    clearTimeout(this.closeTimer);
    this.closeTimer = setTimeout(() => this.close(), IDLE_CLOSE_MS);
  }

  close(): void {
    clearTimeout(this.closeTimer);
    document.removeEventListener("visibilitychange", this.onVisibilityChange);
    window.removeEventListener("pagehide", this.onPageHide);
    this.releaseMicrophone();
    this.pc?.close();
    this.ws?.close();
    this.pc = undefined;
    this.sender = undefined;
    this.ws = undefined;
    this.connecting = undefined;
  }

  // A page in the background must not keep the microphone, and its timers
  // may never run, so talk ends at once.
  private readonly onVisibilityChange = (): void => {
    if (document.visibilityState === "hidden") this.onPageHide();
  };

  private readonly onPageHide = (): void => {
    this.pressed = false;
    this.close();
    this.onUpdate({ phase: "idle", level: 0 });
  };

  private async connect(source: StreamSource): Promise<void> {
    document.addEventListener("visibilitychange", this.onVisibilityChange);
    window.addEventListener("pagehide", this.onPageHide);
    const hass = this.getHass();
    const [iceServers, ws] = await Promise.all([getIceServers(hass, source.iceEntityId), openSocket(hass, source)]);
    this.ws = ws;
    const pc = new RTCPeerConnection({ iceServers });
    this.pc = pc;
    // The microphone track goes on this sender while the button is held.
    this.sender = pc.addTransceiver("audio", { direction: "sendonly" }).sender;
    await negotiate(ws, pc);
    await waitForConnection(pc, CONNECT_TIMEOUT_MS);
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === "failed" || pc.connectionState === "closed") {
        log.warn(`The talk connection to ${source.stream} was lost (${pc.connectionState})`);
        this.close();
        this.onUpdate({ phase: "idle", level: 0 });
      }
    };
  }

  // Stops the microphone tracks, also when getUserMedia has not answered yet.
  private releaseMicrophone(): void {
    this.stopMeter();
    const microphone = this.microphone;
    this.microphone = undefined;
    void this.sender?.replaceTrack(null).catch(() => undefined);
    void microphone?.then(
      (stream) => stream.getTracks().forEach((track) => track.stop()),
      () => undefined,
    );
    void this.audio?.close().catch(() => undefined);
    this.audio = undefined;
  }

  private startMeter(microphone: MediaStream): void {
    if (this.meterFrame !== undefined) return;
    this.audio ??= new AudioContext();
    const analyser = this.audio.createAnalyser();
    analyser.fftSize = 512;
    this.audio.createMediaStreamSource(microphone).connect(analyser);
    const samples = new Uint8Array(analyser.fftSize);
    const tick = () => {
      analyser.getByteTimeDomainData(samples);
      let peak = 0;
      for (const sample of samples) peak = Math.max(peak, Math.abs(sample - 128));
      this.onUpdate({ phase: "talking", level: Math.min(1, peak / 64) });
      this.meterFrame = requestAnimationFrame(tick);
    };
    this.meterFrame = requestAnimationFrame(tick);
  }

  private stopMeter(): void {
    if (this.meterFrame !== undefined) cancelAnimationFrame(this.meterFrame);
    this.meterFrame = undefined;
  }
}

function talkErrorMessage(error: unknown): string {
  const name = (error as { name?: string }).name;
  if (name === "NotAllowedError") return "Allow the microphone for Home Assistant to talk";
  if (name === "NotFoundError") return "No microphone found";
  return errorMessage(error);
}
