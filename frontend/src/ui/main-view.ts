import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import { signedUrls } from "../api/signed-urls";
import { isCameraOffline, recordingStillPath, snapshotUrl } from "../api/snapshot";
import type { HomeAssistant, HubCamera } from "../ha-types";
import { LivePlayer, type PlayerStatus } from "../player/live-player";
import { Talk, type TalkUpdate, talkUnavailableReason } from "../player/talk";
import { prefetchRecording } from "../player/vod-cache";
import { VodPlayer, type VodFailure, type VodState } from "../player/vod-player";
import { recordingPlaylistPath } from "../reviews";
import { type Seek, chosen, failed, frameShown, previewing, showsStill, stalled, videoAt } from "../seek";
import { spinnerStyles, tokens } from "../styles";
import type { ControlAction, TalkState } from "./player-controls";
import { playVideo } from "./player-controls";
import "./ptz-pad";
import "./talk-banner";
import { errorMessage } from "../errors";
import { logger } from "../log";
import { fileName, saveFrame, saveRecording, savedMessage } from "../save";
import { track } from "../activity";
import { NO_ZOOM, ZoomPan, type ZoomState } from "./zoom";
import { defineElement } from "../define";

const log = logger("main-view");

const FADE_MS = 180;
const CONTROLS_HIDE_MS = 4000;
// A rewind loads the recording in fixed windows of this length (from the
// full and half hour); at the end of one the next loads. Fixed windows give
// the same links again, so a download started early (a touch on the
// timeline) is used, and Frigate's slow playlist is not asked for again.
const PLAYBACK_WINDOW_SECONDS = 30 * 60;
// Frigate writes recording segments with a short delay, so playback stays
// this far behind now.
const RECORDING_DELAY_SECONDS = 15;
// A manual recording stops by itself after this long.
const MAX_RECORD_SECONDS = 30 * 60;
// Clip lengths to save from the playback position.
const SAVE_LENGTHS = [
  { seconds: 30, label: "30 s" },
  { seconds: 60, label: "1 min" },
  { seconds: 300, label: "5 min" },
  { seconds: 900, label: "15 min" },
];

// A manual recording: running (no end yet) or stopped and waiting until
// Frigate has written its last part.
interface ManualRecording {
  start: number;
  end?: number;
}

interface Playback {
  // Epoch seconds of the loaded recording.
  windowStart: number;
  windowEnd: number;
}

// A still of the recording, shown over the video until it plays.
interface Still {
  camera: string;
  time: number;
  url: string;
}

// What the main view reports to the card for the timeline: the recording's
// time and how far it is, or null for live.
export type PlaybackPosition = Pick<Seek, "time" | "phase"> | null;

// The large view of one camera: live, or rewound into its recording.
//
// A camera change shows the camera's latest still at once, from the same
// URL the tiles use, so it comes from the browser cache. The stream starts on
// a second, hidden video element. When it plays, that element comes to the
// front and the still fades out. The previous camera never shows under the
// new camera's name, and the view never goes black.
function clockTime(time: number, seconds: boolean): string {
  return new Date(time * 1000).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    ...(seconds ? { second: "2-digit" } : {}),
  });
}

// The video has data at `seconds`.
function isBuffered(video: HTMLVideoElement, seconds: number): boolean {
  const ranges = video.buffered;
  for (let i = 0; i < ranges.length; i++) {
    if (seconds >= ranges.start(i) && seconds < ranges.end(i) - 0.5) return true;
  }
  return false;
}

export class MainView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    camera: { attribute: false },
    snapshotRefresh: { attribute: false },
    timelineOpen: { attribute: false },
    timelineButton: { attribute: false },
    pinned: { attribute: false },
    statuses: { state: true },
    shown: { state: true },
    playback: { state: true },
    seek: { state: true },
    still: { state: true },
    muted: { state: true },
    paused: { state: true },
    duration: { state: true },
    rate: { state: true },
    controlsVisible: { state: true },
    talkUpdate: { state: true },
    ptzOpen: { state: true },
    suspended: { attribute: false },
    zoom: { state: true },
    recording: { state: true },
    now: { state: true },
    savePanelOpen: { state: true },
  };

  declare hass: HomeAssistant;
  declare camera: HubCamera | undefined;
  // The tiles use the same value, so the snapshot comes from the browser
  // cache and shows at once while the stream connects.
  declare snapshotRefresh: number;
  // The card shows the timeline; the timeline button shows it as on.
  declare timelineOpen: boolean;
  // The controls have a button that opens the timeline (see PlayerControls).
  declare timelineButton: boolean;
  // The camera is pinned; the view shows it and toggles it.
  declare pinned: boolean;
  // One status per live video element.
  declare statuses: [PlayerStatus, PlayerStatus];
  // The live video element on screen.
  declare shown: 0 | 1;
  declare playback: Playback | undefined;
  // The recording's time on screen, or while the user drags the timeline's
  // play line (also over live). Undefined when live.
  declare seek: Seek | undefined;
  declare still: Still | undefined;
  declare muted: boolean;
  declare paused: boolean;
  declare duration: number;
  declare rate: number;
  declare controlsVisible: boolean;
  declare talkUpdate: TalkUpdate;
  declare ptzOpen: boolean;
  // Another player shows a camera over the view (the doorbell): the live
  // video stops, so a slow device decodes one stream only.
  declare suspended: boolean;
  declare zoom: ZoomState;
  declare recording: ManualRecording | undefined;
  // Ticks each second while a manual recording runs or waits.
  declare now: number;
  // The panel to save a clip from the playback position is open.
  declare savePanelOpen: boolean;

  private readonly talk = new Talk(
    () => this.hass,
    (update) => (this.talkUpdate = update),
  );
  private talkErrorTimer?: ReturnType<typeof setTimeout>;
  private players: LivePlayer[] = [];
  private vod?: VodPlayer;
  // The live video element that plays the current camera.
  private target: 0 | 1 = 0;
  private hideTimer?: ReturnType<typeof setTimeout>;
  private zoomPan?: ZoomPan;
  private recordTimer?: ReturnType<typeof setInterval>;
  // Cameras whose recordings this device could not decode, and why. Their
  // recordings show as stills; the video is not downloaded again.
  private readonly undecodable = new Map<string, string>();
  // The still to load after the one that loads now: a drag asks for many,
  // and only the latest counts.
  private stillLoading = false;
  private stillWanted?: number;
  // Downloads started by a touch on the timeline, stopped by the next one.
  private prefetch?: AbortController;

  constructor() {
    super();
    this.timelineOpen = false;
    this.timelineButton = false;
    this.statuses = [{ state: "connecting" }, { state: "connecting" }];
    this.shown = 0;
    this.muted = true;
    this.paused = false;
    this.duration = 0;
    this.rate = 1;
    this.controlsVisible = false;
    this.talkUpdate = { phase: "idle", level: 0 };
    this.ptzOpen = false;
    this.suspended = false;
    this.zoom = NO_ZOOM;
    this.now = Date.now() / 1000;
    this.savePanelOpen = false;
  }

  private readonly onVisibilityChange = () => {
    if (document.hidden) {
      this.stopLive();
      this.vodVideo?.pause();
    } else if (!this.playback && !this.suspended) {
      this.startLive();
    }
  };

  private get frame(): HTMLElement | null {
    return this.renderRoot.querySelector(".frame");
  }

  private get vodVideo(): HTMLVideoElement | null {
    return this.renderRoot.querySelector("video.vod");
  }

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.onVisibilityChange);
    // A view that comes back (for example after a layout change) starts live.
    if (this.players.length) {
      this.startLive();
      this.reportPosition(null);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this.onVisibilityChange);
    clearTimeout(this.hideTimer);
    clearInterval(this.recordTimer);
    this.stopLive();
    this.closeVod();
    this.playback = undefined;
    this.talk.close();
  }

  override firstUpdated(): void {
    const videos = [...this.renderRoot.querySelectorAll<HTMLVideoElement>("video.live")];
    this.players = videos.map(
      (video, index) =>
        new LivePlayer(
          () => this.hass,
          video,
          (status) => this.onStatus(index as 0 | 1, status),
        ),
    );
    const vod = this.vodVideo!;
    vod.addEventListener("timeupdate", () => {
      if (this.seek && this.playback) this.setSeek(videoAt(this.seek, this.playback.windowStart + vod.currentTime));
    });
    // The first frame at the chosen time ends the loading; a stall or a
    // seek waits again.
    for (const type of ["loadeddata", "canplay", "seeked", "playing"]) {
      vod.addEventListener(type, () => this.onVideoFrame());
    }
    for (const type of ["waiting", "seeking"]) {
      vod.addEventListener(type, () => this.seek && this.setSeek(stalled(this.seek)));
    }
    vod.addEventListener("durationchange", () => (this.duration = vod.duration || 0));
    vod.addEventListener("play", () => (this.paused = false));
    vod.addEventListener("pause", () => (this.paused = true));
    vod.addEventListener("ended", () => this.onPlaybackEnded());
    this.zoomPan = new ZoomPan(this.frame!, this.renderRoot.querySelector<HTMLElement>(".stage")!, (zoom) => {
      this.zoom = zoom;
    });
    this.startLive();
    this.reportPosition(null);
  }

  // A camera change resets the view before it renders, so it renders once.
  override willUpdate(changed: PropertyValues<this>): void {
    if (!this.hasUpdated) return;
    const previous = changed.get("camera") as HubCamera | undefined;
    if (changed.has("camera") && previous && previous.entity_id !== this.camera?.entity_id) {
      if (this.playback) this.goLive();
      else if (!this.suspended) this.switchCamera();
      this.ptzOpen = false;
      this.savePanelOpen = false;
      this.zoomPan?.reset();
      this.talk.close();
      this.talkUpdate = { phase: "idle", level: 0 };
      // A manual recording belongs to its camera.
      this.stopRecordingTimer();
      this.recording = undefined;
    }
    if (changed.has("suspended") && changed.get("suspended") !== undefined) {
      if (this.suspended) this.stopLive();
      else if (!this.playback) this.startLive();
    }
  }

  override updated(): void {
    for (const video of this.renderRoot.querySelectorAll("video")) {
      video.muted = this.muted;
    }
  }

  // Shows the controls, and hides them again after a while when nothing
  // needs them.
  private showControls(): void {
    this.controlsVisible = true;
    clearTimeout(this.hideTimer);
    this.hideTimer = setTimeout(() => {
      const needed =
        this.timelineOpen ||
        this.ptzOpen ||
        this.savePanelOpen ||
        this.talkUpdate.phase !== "idle" ||
        (this.playback && this.paused);
      if (!needed) this.controlsVisible = false;
    }, CONTROLS_HIDE_MS);
  }

  // --- Live -----------------------------------------------------------------

  private onStatus(index: 0 | 1, status: PlayerStatus): void {
    // The same state again (a new connection attempt) changes nothing.
    if (status.state === "connecting" && this.statuses[index].state === "connecting") return;
    const statuses: [PlayerStatus, PlayerStatus] = [...this.statuses];
    statuses[index] = status;
    this.statuses = statuses;
    if (index === this.target && status.state === "playing" && this.shown !== index) {
      const previous = this.shown;
      this.shown = index;
      setTimeout(() => {
        if (this.target !== previous) this.players[previous]?.stop();
      }, FADE_MS + 50);
    }
  }

  private source() {
    if (!this.camera) return undefined;
    return {
      instanceId: this.camera.instance_id,
      stream: this.camera.stream,
      iceEntityId: this.camera.entity_id,
    };
  }

  // Start the current camera on the element that is on screen.
  private startLive(): void {
    const source = this.source();
    if (!source || document.hidden || this.suspended) return;
    this.target = this.shown;
    this.players[this.target]?.play(source, this.camera?.fallback_stream);
  }

  // Start the new camera on the hidden element, if a camera is on screen.
  private switchCamera(): void {
    const source = this.source();
    if (!source || document.hidden) return;
    if (this.statuses[this.shown].state !== "playing") {
      this.startLive();
      return;
    }
    this.target = this.shown === 0 ? 1 : 0;
    this.players[this.target]?.play(source, this.camera?.fallback_stream);
  }

  private stopLive(): void {
    for (const player of this.players) player.stop();
    this.statuses = [{ state: "connecting" }, { state: "connecting" }];
  }

  // --- Rewind -----------------------------------------------------------------

  // Plays the recording from `time` (epoch seconds). The time shows at once,
  // with a still of the recording at that time, while the video loads. A
  // time in the loaded recording seeks in it; the downloads for a time
  // chosen before move to the new one.
  private rewindTo(time: number): void {
    const camera = this.camera;
    const video = this.vodVideo;
    if (!camera || !video) return;
    const latest = Date.now() / 1000 - RECORDING_DELAY_SECONDS;
    if (time >= latest - 5) {
      this.goLive();
      return;
    }
    const { windowStart, path } = this.window(camera, time);
    const windowEnd = Math.floor(Math.min(latest, windowStart + PLAYBACK_WINDOW_SECONDS));
    const inWindow =
      this.vod !== undefined && this.playback?.windowStart === windowStart && time < this.playback.windowEnd - 5;
    this.stopLive();
    if (!this.playback) this.zoomPan?.reset();
    const undecodable = this.undecodable.get(camera.entity_id);
    this.setSeek(chosen(time, undecodable));
    // A time already in the video's buffer shows in a moment, without a still.
    if (!inWindow || !isBuffered(video, time - windowStart)) this.showStill(time);
    if (inWindow && this.vod) {
      this.vod.seek(time - windowStart);
      return;
    }
    this.closeVod();
    this.playback = { windowStart, windowEnd };
    this.duration = windowEnd - windowStart;
    // This device cannot decode the camera's recordings: the stills show
    // them, and the video is not downloaded for nothing.
    if (undecodable) return;
    video.playbackRate = this.rate;
    const vod = new VodPlayer(video, (state, failure) => this.onVodState(vod, state, failure));
    this.vod = vod;
    signedUrls.get(this.hass, path).then(
      (url) => {
        if (this.vod === vod) void vod.load(url, (this.seek?.time ?? time) - windowStart);
      },
      (error) => {
        if (this.vod !== vod) return;
        const message = errorMessage(error);
        if (this.seek) this.setSeek(failed(this.seek, message, false));
        log.error(`Home Assistant did not sign the recording link: ${message}`, { path });
      },
    );
  }

  private onVodState(vod: VodPlayer, state: VodState, failure?: VodFailure): void {
    if (this.vod !== vod || !this.seek) return;
    if (state === "ready") {
      this.onVideoFrame();
    } else if (state === "error" && failure) {
      if (failure.undecodable && this.camera) {
        this.undecodable.set(this.camera.entity_id, failure.message);
        this.prefetch?.abort();
      }
      this.setSeek(failed(this.seek, failure.message, failure.undecodable));
      this.showStill(this.seek.time);
      this.closeVod();
    }
  }

  // The video may show a frame now.
  private onVideoFrame(): void {
    const video = this.vodVideo;
    if (!this.seek || !this.playback || !this.vod || !video) return;
    if (video.seeking || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
    this.setSeek(frameShown(this.seek, this.playback.windowStart + video.currentTime));
  }

  private setSeek(seek: Seek | undefined): void {
    if (seek === this.seek) return;
    this.seek = seek;
    this.reportPosition(seek ? { time: seek.time, phase: seek.phase } : null);
  }

  // Shows the still of `time`. One loads at a time; while it loads, only the
  // latest time asked for waits.
  private showStill(time: number): void {
    this.stillWanted = Math.round(time);
    if (!this.stillLoading) this.loadStill();
  }

  private loadStill(): void {
    const camera = this.camera;
    const time = this.stillWanted;
    this.stillWanted = undefined;
    if (!camera || time === undefined) return;
    if (this.still?.camera === camera.entity_id && this.still.time === time) return;
    this.stillLoading = true;
    const frame = this.frame;
    // As tall as the frame on screen, in steps, so the browser's cache
    // serves the same time again.
    const pixels = (frame?.clientHeight ?? 540) * (window.devicePixelRatio || 1);
    const height = Math.min(1080, Math.max(180, Math.ceil(pixels / 180) * 180));
    const path = recordingStillPath(camera.instance_id, camera.frigate_name, time, height);
    signedUrls.get(this.hass, path).then(
      (url) => {
        if (this.camera?.entity_id !== camera.entity_id) return this.stillDone();
        // The <img> reports its load, and then the next still loads.
        this.still = { camera: camera.entity_id, time, url };
      },
      () => this.stillDone(),
    );
  }

  private stillDone(): void {
    this.stillLoading = false;
    if (this.stillWanted !== undefined) this.loadStill();
  }

  // The window of the recording that holds `time`, and its playlist path.
  private window(camera: HubCamera, time: number): { windowStart: number; path: string } {
    const windowStart = Math.floor(time / PLAYBACK_WINDOW_SECONDS) * PLAYBACK_WINDOW_SECONDS;
    const path = recordingPlaylistPath(
      camera.instance_id,
      camera.frigate_name,
      windowStart,
      windowStart + PLAYBACK_WINDOW_SECONDS,
    );
    return { windowStart, path };
  }

  // Starts the downloads to play `time`, before the user lets go of the
  // timeline or the alert. The next touch stops them.
  prefetchRecording(time: number): void {
    const camera = this.camera;
    if (!camera || time >= Date.now() / 1000 - RECORDING_DELAY_SECONDS - 5) return;
    if (this.undecodable.has(camera.entity_id)) return;
    if (this.playback && time >= this.playback.windowStart && time < this.playback.windowEnd) return;
    this.prefetch?.abort();
    const prefetch = new AbortController();
    this.prefetch = prefetch;
    const { windowStart, path } = this.window(camera, time);
    void signedUrls
      .get(this.hass, path)
      .then((url) => prefetchRecording(url, time - windowStart, prefetch.signal))
      // Only a head start: the playback itself reports its errors.
      .catch(() => undefined);
  }

  // Plays the camera's recording from `time` (epoch seconds).
  playRecording(time: number): void {
    this.rewindTo(time);
  }

  // Shows the still of `time` while the user drags the timeline's play
  // line. The video stays where it is until the drag ends.
  previewRecording(time: number): void {
    if (!this.camera) return;
    this.setSeek(previewing(time));
    this.showStill(time);
  }

  // Tells the card which time shows, or null for live, so the timeline can
  // follow it.
  private reportPosition(position: PlaybackPosition): void {
    this.dispatchEvent(
      new CustomEvent("playback-position", { detail: position, bubbles: true, composed: true }),
    );
  }

  private onPlaybackEnded(): void {
    const playback = this.playback;
    if (!playback) return;
    // The window ended: continue with the next part, or go live at the end.
    this.rewindTo(playback.windowEnd);
  }

  goLive(): void {
    this.closeVod();
    this.savePanelOpen = false;
    if (this.playback) this.zoomPan?.reset();
    this.playback = undefined;
    this.setSeek(undefined);
    this.rate = 1;
    this.startLive();
  }

  private closeVod(): void {
    this.vod?.close();
    this.vod = undefined;
  }

  // --- Controls -----------------------------------------------------------------

  private onControl(event: CustomEvent<ControlAction>): void {
    this.showControls();
    const video = this.vodVideo;
    const control = event.detail;
    switch (control.action) {
      case "mute":
        this.muted = true;
        break;
      case "unmute":
        this.muted = false;
        break;
      case "play":
        if (video) void playVideo(this, video);
        break;
      case "pause":
        video?.pause();
        break;
      case "seek":
        if (this.playback) this.rewindTo(this.playback.windowStart + control.seconds);
        break;
      case "skip":
        if (this.seek) this.rewindTo(this.seek.time + control.seconds);
        break;
      case "rate":
        this.rate = control.rate;
        if (video) video.playbackRate = control.rate;
        break;
      case "timeline":
        this.dispatchEvent(new CustomEvent("timeline-toggle", { bubbles: true, composed: true }));
        break;
      case "live":
        this.goLive();
        break;
      case "talk-start": {
        const source = this.source();
        const reason = talkUnavailableReason();
        clearTimeout(this.talkErrorTimer);
        if (reason) this.talkUpdate = { phase: "error", level: 0, message: reason };
        else if (source) void this.talk.press(source);
        break;
      }
      case "talk-stop":
        this.talk.release();
        if (this.talkUpdate.phase === "error") {
          this.talkErrorTimer = setTimeout(() => (this.talkUpdate = { phase: "idle", level: 0 }), 4000);
        }
        break;
      case "ptz":
        this.ptzOpen = !this.ptzOpen;
        break;
      case "pin":
        if (this.camera) {
          this.dispatchEvent(
            new CustomEvent("pin-toggle", { detail: this.camera.entity_id, bubbles: true, composed: true }),
          );
        }
        break;
      case "snapshot":
        void this.saveStill();
        break;
      case "record":
        this.toggleRecording();
        break;
      case "save-clip":
        this.savePanelOpen = !this.savePanelOpen;
        break;
    }
  }

  // --- Saving -----------------------------------------------------------------

  // The time the view shows: the playback time, or now when live.
  private shownTime(): number {
    return this.playback && this.seek ? this.seek.time : Date.now() / 1000;
  }

  private async saveStill(): Promise<void> {
    const camera = this.camera;
    const video = (this.playback
      ? this.vodVideo
      : this.renderRoot.querySelectorAll<HTMLVideoElement>("video.live")[this.shown]) as HTMLVideoElement | null;
    if (!camera || !video) return;
    const name = fileName(camera.name, this.shownTime(), "jpg");
    await track(
      this,
      { label: "Saving the picture", failure: "The picture was not saved", success: savedMessage("picture") },
      () => saveFrame(video, name),
    );
  }

  private async saveClip(start: number, end: number): Promise<void> {
    const camera = this.camera;
    if (!camera) return;
    const name = fileName(camera.name, start, "mp4");
    await track(
      this,
      { label: "Downloading the clip", failure: "The clip was not saved", success: savedMessage("clip") },
      (report) => saveRecording(this.hass, camera.instance_id, camera.frigate_name, start, end, name, report),
    );
  }

  private saveFromPosition(seconds: number): void {
    const playback = this.playback;
    if (!playback) return;
    const start = this.shownTime();
    const end = Math.min(start + seconds, Date.now() / 1000 - RECORDING_DELAY_SECONDS);
    this.savePanelOpen = false;
    void this.saveClip(start, end);
  }

  private toggleRecording(): void {
    const recording = this.recording;
    if (recording && recording.end === undefined) {
      this.recording = { start: recording.start, end: Date.now() / 1000 };
    } else {
      this.recording = { start: Date.now() / 1000 };
    }
    this.now = Date.now() / 1000;
    clearInterval(this.recordTimer);
    this.recordTimer = setInterval(() => this.tickRecording(), 1000);
  }

  private tickRecording(): void {
    this.now = Date.now() / 1000;
    const recording = this.recording;
    if (recording && recording.end === undefined && this.now - recording.start >= MAX_RECORD_SECONDS) {
      this.recording = { start: recording.start, end: this.now };
    }
    // Ready: the timer is not needed until the next recording.
    if (recording?.end !== undefined && this.now >= recording.end + RECORDING_DELAY_SECONDS) {
      this.stopRecordingTimer();
    }
  }

  private stopRecordingTimer(): void {
    clearInterval(this.recordTimer);
    this.recordTimer = undefined;
  }

  private renderRecording() {
    const recording = this.recording;
    if (!recording) return nothing;
    const length = (end: number) => {
      const seconds = Math.max(0, Math.round(end - recording.start));
      return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
    };
    if (recording.end === undefined) {
      return html`<div class="recording-banner" data-no-zoom>
        <span class="rec-dot"></span>Recording ${length(this.now)}
        <button class="banner-button" @click=${() => this.toggleRecording()}>Stop</button>
      </div>`;
    }
    const wait = Math.ceil(recording.end + RECORDING_DELAY_SECONDS - this.now);
    const end = recording.end;
    return html`<div class="recording-banner" data-no-zoom>
      ${wait > 0
        ? html`<span>Clip of ${length(end)} · ready in ${wait} s</span>`
        : html`<span>Clip of ${length(end)} ready</span>
            <button class="banner-button" @click=${() => void this.saveClip(recording.start, end)}>
              <ha-icon icon="mdi:download"></ha-icon>Download
            </button>`}
      <button class="banner-button icon" aria-label="Close" @click=${() => (this.recording = undefined)}>
        <ha-icon icon="mdi:close"></ha-icon>
      </button>
    </div>`;
  }

  private renderSavePanel() {
    if (!this.savePanelOpen || !this.playback) return nothing;
    const from = new Date(this.shownTime() * 1000).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    });
    return html`<div class="save-panel" data-no-zoom>
      <span class="save-title">Save a clip from ${from}</span>
      <div class="save-lengths">
        ${SAVE_LENGTHS.map(
          (length) =>
            html`<button class="banner-button" @click=${() => this.saveFromPosition(length.seconds)}>${length.label}</button>`,
        )}
      </div>
    </div>`;
  }

  private talkState(): TalkState | undefined {
    if (!this.camera?.talk) return undefined;
    const reason = talkUnavailableReason();
    return {
      available: !reason,
      active: this.talkUpdate.phase === "talking" || this.talkUpdate.phase === "connecting",
      reason,
    };
  }

  // --- Render -----------------------------------------------------------------

  override render() {
    const camera = this.camera;
    const status = this.statuses[this.target];
    const live = !this.playback;
    const seek = this.seek;
    const playing = live ? status.state === "playing" : seek?.phase === "playing" || seek?.phase === "waiting";
    const offline = camera ? isCameraOffline(this.hass, camera.entity_id) : false;
    const snapshot =
      camera && !offline && live
        ? snapshotUrl(this.hass, camera.entity_id, this.snapshotRefresh)
        : undefined;
    const clock = seek ? clockTime(seek.time, false) : undefined;
    const message = offline
      ? "This camera is offline."
      : seek?.message
        ? seek.message
        : live && status.state === "retrying"
          ? `${status.reason}. Trying again in ${status.inSeconds} s.`
          : undefined;
    const still = this.still && this.still.camera === camera?.entity_id ? this.still : undefined;
    const showChrome =
      this.controlsVisible ||
      this.timelineOpen ||
      this.ptzOpen ||
      this.savePanelOpen ||
      this.talkUpdate.phase !== "idle" ||
      (!live && this.paused);

    return html`
      <div class="view">
      <div class="frame" @pointerdown=${() => this.showControls()}>
        <div class="stage">
          <video class="live ${live && this.shown === 0 ? "on" : ""}" muted playsinline autoplay></video>
          <video class="live ${live && this.shown === 1 ? "on" : ""}" muted playsinline autoplay></video>
          <video class="vod ${live ? "" : "on"}" muted playsinline></video>
          ${still
            ? html`<img
                class="still ${showsStill(seek) ? "on" : ""}"
                src=${still.url}
                alt=""
                draggable="false"
                @load=${() => this.stillDone()}
                @error=${() => this.stillDone()}
              />`
            : nothing}
          ${snapshot
            ? html`<img class="snapshot ${playing ? "faded" : ""}" src=${snapshot} alt="" draggable="false" />`
            : nothing}
        </div>
        <div class="shade top"></div>
        <div class="overlay top">
          ${!seek
            ? html`<span class="badge ${playing ? "live" : ""}">
                <span class=${!playing && !offline && snapshot ? "badge-spinner" : "dot"}></span>${playing
                  ? "Live"
                  : offline
                    ? "Offline"
                    : "Connecting"}
              </span>`
            : html`<span class="badge recording"><ha-icon icon="mdi:history"></ha-icon>${clock}</span>`}
          <span class="name">${camera?.name ?? ""}</span>
          ${this.pinned ? html`<ha-icon class="pinned" icon="mdi:pin" title="Pinned"></ha-icon>` : nothing}
          <div class="end">
            ${this.zoom.scale > 1
              ? html`<button class="zoom-chip" aria-label="Show the whole picture" @click=${() => this.zoomPan?.reset()}>
                  ${this.zoom.scale.toFixed(1)}×<ha-icon icon="mdi:close"></ha-icon>
                </button>`
              : nothing}
            <!-- The card's buttons for the layout (show cameras, full screen). -->
            <slot name="actions"></slot>
          </div>
        </div>
        ${this.renderRecording()} ${this.renderSavePanel()}
        ${message ? html`<div class="message">${message}</div>` : nothing}
        <camera-hub-talk-banner .talk=${this.talkUpdate}></camera-hub-talk-banner>
        ${live && this.ptzOpen && camera?.ptz
          ? html`<camera-hub-ptz-pad class="ptz" .hass=${this.hass} .camera=${camera}></camera-hub-ptz-pad>`
          : nothing}
        ${seek?.phase === "loading"
          ? html`<div class="seek-status"><span class="badge-spinner"></span>Loading ${clockTime(seek.time, true)}</div>`
          : seek?.phase === "waiting" || (live && !seek && !playing && !offline && !message && !snapshot)
            ? html`<div class="spinner"></div>`
            : nothing}
      </div>
        <div class="chrome ${showChrome ? "visible" : ""}" @control=${this.onControl}>
          <div class="shade bottom"></div>
          <camera-hub-player-controls
            .mode=${live ? "live" : "playback"}
            .paused=${this.paused}
            .muted=${this.muted}
            .position=${seek && this.playback ? seek.time - this.playback.windowStart : 0}
            .duration=${this.duration}
            .clockStart=${this.playback?.windowStart}
            .rate=${this.rate}
            .rewinding=${this.timelineOpen}
            .timeline=${this.timelineButton}
            .talk=${live ? this.talkState() : undefined}
            .ptz=${live && (camera?.ptz ?? false)}
            .ptzOpen=${this.ptzOpen}
            .pinned=${this.pinned}
            .recording=${this.recording !== undefined && this.recording.end === undefined}
            .saveOpen=${this.savePanelOpen}
          ></camera-hub-player-controls>
        </div>
      </div>
    `;
  }

  static override styles = [
    tokens,
    spinnerStyles,
    css`
      :host {
        display: block;
      }
      .view {
        position: relative;
        container-type: inline-size;
      }
      .frame {
        position: relative;
        aspect-ratio: 16 / 9;
        /* The card can limit the height (tablet), so the alerts under the
           video stay on screen. The frame then gets narrower, not cut. */
        max-height: var(--ch-main-max-height, none);
        max-width: calc(var(--ch-main-max-height, 100vw) * 16 / 9);
        margin-inline: auto;
        background: #000;
        border-radius: var(--ch-radius-main);
        overflow: hidden;
      }
      .stage {
        position: absolute;
        inset: 0;
        will-change: transform;
      }
      video,
      .still,
      .snapshot {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
      }
      video {
        visibility: hidden;
      }
      video.on {
        visibility: visible;
      }
      /* Frigate's stills come from the detect stream, which can be a squeezed
         copy of the 16:9 picture (for example 704x480). Stretching it to the
         frame matches the live video. */
      .snapshot {
        object-fit: fill;
        background: #000;
        transition: opacity ${FADE_MS}ms ease;
      }
      .snapshot.faded {
        opacity: 0;
      }
      /* The still of the chosen time covers the video until it plays. It
         comes in after a short delay, so a seek in the buffer, which shows
         at once, does not flash it. */
      .still {
        object-fit: fill;
        background: #000;
        opacity: 0;
        transition: opacity ${FADE_MS}ms ease;
      }
      .still.on {
        opacity: 1;
        transition-delay: 150ms;
      }
      .seek-status {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 8px 16px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.6);
        font-size: 15px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        pointer-events: none;
      }
      .shade {
        position: absolute;
        left: 0;
        right: 0;
        pointer-events: none;
      }
      .shade.top {
        top: 0;
        height: calc(58px + var(--ch-inset-top, 14px));
        background: linear-gradient(rgba(0, 0, 0, 0.55), transparent);
      }
      .shade.bottom {
        bottom: 0;
        height: 160px;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
      }
      /* The card sets the --ch-inset-* values in its video view, where the
         video reaches the screen's edges. */
      .overlay.top {
        position: absolute;
        inset: var(--ch-inset-top, 14px) var(--ch-inset-right, 16px) auto var(--ch-inset-left, 16px);
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .name {
        font-size: 20px;
        font-weight: 600;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
      }
      .pinned {
        --mdc-icon-size: 20px;
        color: var(--ch-accent);
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6));
      }
      .end {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .zoom-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        min-height: 36px;
        padding: 0 8px 0 12px;
        border: 0;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.55);
        color: var(--ch-text);
        font: inherit;
        font-size: 13px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        --mdc-icon-size: 16px;
      }
      .recording-banner,
      .save-panel {
        position: absolute;
        top: 60px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 3;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: calc(100% - 24px);
        padding: 6px 6px 6px 14px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.7);
        font-size: 14px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
      }
      .save-panel {
        flex-direction: column;
        align-items: stretch;
        padding: 12px;
        border-radius: var(--ch-radius-tile);
      }
      .save-title {
        padding: 0 4px;
        color: var(--ch-text-secondary);
      }
      .save-lengths {
        display: flex;
        gap: 6px;
      }
      .banner-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 40px;
        min-width: 40px;
        padding: 0 14px;
        border: 0;
        border-radius: 999px;
        background: var(--ch-surface-raised);
        color: var(--ch-text);
        font: inherit;
        font-weight: 700;
        cursor: pointer;
        touch-action: manipulation;
        --mdc-icon-size: 18px;
      }
      .banner-button.icon {
        padding: 0;
      }
      .rec-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--ch-red);
        animation: ch-blink 1.2s steps(2, start) infinite;
      }
      @keyframes ch-blink {
        to {
          visibility: hidden;
        }
      }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.5);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        font-variant-numeric: tabular-nums;
      }
      .badge .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--ch-text-secondary);
      }
      .badge.live .dot {
        background: var(--ch-red);
      }
      .badge.recording {
        background: var(--ch-amber);
        color: #000;
        --mdc-icon-size: 14px;
      }
      .message {
        position: absolute;
        inset: auto 16px 80px 16px;
        padding: 10px 14px;
        border-radius: var(--ch-radius-thumb);
        background: rgba(0, 0, 0, 0.6);
        font-size: 14px;
      }
      /* Over a snapshot the spinner is small, in the badge. */
      .badge-spinner {
        width: 8px;
        height: 8px;
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-top-color: var(--ch-text);
        border-radius: 50%;
        animation: ch-spin 0.9s linear infinite;
      }
      .ptz {
        position: absolute;
        right: 16px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 2;
      }
      .chrome {
        position: absolute;
        inset: auto 0 0 0;
        padding: 0 var(--ch-inset-right, 0px) var(--ch-inset-bottom, 0px) var(--ch-inset-left, 0px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 200ms ease;
      }
      .chrome.visible {
        opacity: 1;
        pointer-events: auto;
      }
      .chrome > :not(.shade) {
        position: relative;
      }
      /* On a phone the controls sit under the video, always visible, so they
         cover nothing and need no tap to appear. */
      @container (max-width: 600px) {
        .chrome {
          position: static;
          opacity: 1;
          pointer-events: auto;
        }
        .chrome .shade {
          display: none;
        }
        .name {
          font-size: 16px;
        }
        .ptz {
          right: 8px;
          transform: translateY(-50%) scale(0.8);
          transform-origin: right center;
        }
      }
    `,
  ];
}

defineElement("camera-hub-main-view", MainView);
