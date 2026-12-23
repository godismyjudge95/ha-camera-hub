// Plays a Frigate recording from its HLS playlist with Media Source
// Extensions. It loads only the segments around the play position, so a
// long time range (for example the last hours, to rewind a live camera)
// costs no more than a short clip. Frigate's segments carry timestamps that
// start at 0 and follow the playlist, so a segment can be appended on its own
// after a seek.
//
// Browsers without MSE that play HLS themselves (Apple's web views) get the
// signed playlist directly: the Frigate integration signs every segment link
// in it.
//
// The first failure ends playback and is the one reported. A decode error,
// for example, closes the media source; the next append then fails with an
// unrelated message, which must not hide the real cause.

import { type MediaPlaylist, segmentIndexAt, segmentUrl } from "./hls";
import { describeMediaError, mediaErrorDetails, videoLabel } from "./media-error";
import { codecsFromInitSegment, videoSizeFromInitSegment } from "./mp4-codecs";
import { type AttachedMediaSource, attachMediaSource, hasMediaSource, playsHlsNatively } from "./mse";
import { SegmentLoader } from "./segment-loader";
import { loadPlaylist, vodCache } from "./vod-cache";
import { errorMessage } from "../errors";
import { type LogDetails, logger } from "../log";

const log = logger("recording");

// How far ahead of the play position segments are loaded.
const AHEAD_SECONDS = 30;
// How much already-played video stays in the buffer, for short rewinds.
const BEHIND_SECONDS = 60;

export type VodState = "loading" | "ready" | "error";

// Why a recording did not play. `undecodable`: this device cannot decode
// the video (its codec or size), so trying again cannot help.
export interface VodFailure {
  message: string;
  undecodable: boolean;
}

class UndecodableError extends Error {}

export class VodPlayer {
  private playlist?: MediaPlaylist;
  private playlistUrl = "";
  private buffer?: SourceBuffer;
  private attached?: AttachedMediaSource;
  private loader?: SegmentLoader;
  // Resolves when the init segment is in the buffer, so a segment that
  // downloaded before can be appended.
  private sourceReady?: Promise<void>;
  private markSourceReady = () => {};
  // The buffer takes one operation at a time; they wait here in order.
  private operations: Promise<void> = Promise.resolve();
  // The time to show, in seconds from the start of the recording, until
  // the media source is attached and the video can seek.
  private target = 0;
  private started = false;
  private closed = false;
  private failed = false;
  private native = false;
  private readonly abort = new AbortController();
  // For messages and the log: the codec and size, and the playlist path
  // without its token.
  private label = "";
  private recording = "";

  constructor(
    private readonly video: HTMLVideoElement,
    private readonly onState: (state: VodState, failure?: VodFailure) => void,
  ) {}

  get duration(): number {
    if (this.native) return Number.isFinite(this.video.duration) ? this.video.duration : 0;
    return this.playlist?.duration ?? 0;
  }

  // Shows `seconds` into the recording. Before the video can seek, the
  // downloads move to the new time at once; the stale ones stop.
  seek(seconds: number): void {
    this.target = seconds;
    if (this.buffer || this.native) this.video.currentTime = seconds;
    else this.loader?.update();
  }

  // Loads a signed playlist URL and starts playing at `startAt` seconds.
  async load(playlistUrl: string, startAt = 0): Promise<void> {
    this.target = startAt;
    this.onState("loading");
    this.recording = new URL(playlistUrl, location.href).pathname;
    this.video.addEventListener("error", this.onVideoError);
    if (!hasMediaSource() && playsHlsNatively(this.video)) {
      await this.loadNative(playlistUrl);
      return;
    }
    try {
      this.playlist = await this.shared(() => loadPlaylist(playlistUrl, this.abort.signal), this.abort.signal);
      this.playlistUrl = playlistUrl;
      if (this.playlist.segments.length === 0) throw new Error("There is no recording for this time");

      // The segment at the start downloads while the init segment does:
      // Frigate takes about as long for the small init as for a segment.
      this.sourceReady = new Promise((resolve) => (this.markSourceReady = resolve));
      const playlist = this.playlist;
      this.loader = new SegmentLoader(
        playlist.segments,
        {
          position: () => (this.buffer ? this.video.currentTime : this.target),
          download: (index, signal) => this.fetchBytes(playlist.segments[index].uri, signal),
          append: async (index, data) => {
            await this.sourceReady;
            log.debug("Appending a segment", { recording: this.recording, index, start_s: playlist.segments[index].start });
            await this.append(data);
          },
          onLoaded: () => this.onSegmentLoaded(),
          onError: (error, index) =>
            this.fail(error, index >= 0 ? { segment: index, segment_start_s: Math.round(playlist.segments[index].start) } : undefined),
        },
        AHEAD_SECONDS,
      );
      this.loader.update();
      const init = new Uint8Array(await this.fetchBytes(this.playlist.initUri, this.abort.signal));
      const codecs = codecsFromInitSegment(init);
      this.label = videoLabel(codecs, videoSizeFromInitSegment(init));
      log.info("Loading a recording", {
        recording: this.recording,
        codecs,
        video: this.label,
        segments: this.playlist.segments.length,
        duration_s: Math.round(this.playlist.duration),
        start_s: Math.round(this.target),
      });
      this.attached = await attachMediaSource(this.video);
      const { mediaSource } = this.attached;
      mediaSource.addEventListener("sourceclose", this.onSourceClose);
      mediaSource.duration = this.playlist.duration;

      const type = `video/mp4; codecs="${codecs}"`;
      if (!this.attached.isTypeSupported(type)) {
        throw new UndecodableError(`This device cannot play this video format (${this.label})`);
      }
      const buffer = mediaSource.addSourceBuffer(type);
      buffer.mode = "segments";
      this.buffer = buffer;
      await this.append(init.buffer);
      this.video.currentTime = this.target;
      this.video.addEventListener("timeupdate", this.onProgress);
      this.video.addEventListener("seeking", this.onProgress);
      this.markSourceReady();
    } catch (error) {
      this.fail(error);
    }
  }

  // Plays as soon as the segment at the play position is in; the rest
  // loads while it plays.
  private onSegmentLoaded(): void {
    if (this.closed || this.failed || !this.buffer || !this.loader) return;
    void this.trim();
    if (this.started) return;
    const index = segmentIndexAt(this.playlist?.segments ?? [], this.video.currentTime);
    if (index < 0 || !this.loader.isLoaded(index)) return;
    this.started = true;
    this.onState("ready");
    // A refused autoplay leaves the video paused; the Play button starts it.
    void this.video.play().catch(() => undefined);
  }

  close(): void {
    this.closed = true;
    this.abort.abort();
    this.loader?.close();
    this.removeListeners();
    if (this.native) {
      this.video.removeAttribute("src");
      this.video.load();
    }
    this.attached?.detach();
  }

  private removeListeners(): void {
    this.video.removeEventListener("timeupdate", this.onProgress);
    this.video.removeEventListener("seeking", this.onProgress);
    this.video.removeEventListener("error", this.onVideoError);
    this.attached?.mediaSource.removeEventListener("sourceclose", this.onSourceClose);
  }

  // Playback moved: load what the new position needs.
  private readonly onProgress = () => this.loader?.update();

  private readonly onVideoError = () => this.fail(new Error("The video failed"));

  private readonly onSourceClose = () => this.fail(new Error("The browser closed the video player"));

  // Reports the first failure and stops loading. The video's own error, if
  // it has one, is the real cause.
  private fail(error: unknown, details?: LogDetails): void {
    if (this.closed || this.failed) return;
    this.failed = true;
    this.removeListeners();
    // Nothing more plays: the downloads would only take the bandwidth.
    this.abort.abort();
    this.loader?.close();
    const message = describeMediaError(this.video.error, this.label) ?? errorMessage(error);
    const code = this.video.error?.code;
    const undecodable =
      error instanceof UndecodableError ||
      code === MediaError.MEDIA_ERR_DECODE ||
      code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED;
    log.error(`A recording did not play: ${message}`, {
      recording: this.recording,
      video: this.label,
      cause: errorMessage(error),
      ...mediaErrorDetails(this.video.error),
      source_state: this.attached?.mediaSource.readyState,
      position_s: Math.round(this.video.currentTime),
      ...details,
    });
    this.onState("error", { message, undecodable });
  }

  private async loadNative(playlistUrl: string): Promise<void> {
    this.native = true;
    const video = this.video;
    video.srcObject = null;
    video.src = playlistUrl;
    log.info("Loading a recording over native HLS", { recording: this.recording });
    const loaded = await new Promise<boolean>((resolve) => {
      const done = (ok: boolean) => {
        video.removeEventListener("loadedmetadata", onLoaded);
        video.removeEventListener("error", onError);
        resolve(ok);
      };
      const onLoaded = () => done(true);
      const onError = () => done(false);
      video.addEventListener("loadedmetadata", onLoaded);
      video.addEventListener("error", onError);
    });
    if (this.closed || this.failed) return;
    if (!loaded) {
      this.fail(new Error("The recording is not available"));
      return;
    }
    video.currentTime = this.target;
    this.onState("ready");
    // A refused autoplay leaves the video paused; the Play button starts it.
    void video.play().catch(() => undefined);
  }

  private async trim(): Promise<void> {
    const playlist = this.playlist;
    const buffer = this.buffer;
    if (!playlist || !buffer) return;
    const keepFrom = this.video.currentTime - BEHIND_SECONDS;
    const keepTo = this.video.currentTime + AHEAD_SECONDS * 2;
    if (keepFrom > 0) await this.remove(0, keepFrom);
    if (keepTo < playlist.duration) await this.remove(keepTo, playlist.duration);
    this.loader?.forget((segment) => segment.start + segment.duration <= keepFrom || segment.start >= keepTo);
  }

  // A download for this player stops when `signal` aborts (a stale seek,
  // or the player closed). The player closing stops it too.
  private fetchBytes(uri: string, signal: AbortSignal): Promise<ArrayBuffer> {
    const url = this.playlistUrl ? segmentUrl(this.playlistUrl, uri) : uri;
    if (signal !== this.abort.signal) {
      const stop = () => linked.abort();
      const linked = new AbortController();
      this.abort.signal.addEventListener("abort", stop, { once: true });
      signal.addEventListener("abort", stop, { once: true });
      signal = linked.signal;
    }
    const own = signal;
    return this.shared(() => vodCache.fetch(url, own), own);
  }

  // A download may be shared with a prefetch that the next touch on the
  // timeline stops. Stopped by someone else, it starts again for this player.
  private async shared<T>(get: () => Promise<T>, signal: AbortSignal): Promise<T> {
    try {
      return await this.wait(get(), signal);
    } catch (error) {
      if ((error as { name?: string }).name !== "AbortError" || signal.aborted) throw error;
      return this.wait(get(), signal);
    }
  }

  // Waits for a download that may be shared (a prefetch started it): an
  // aborted wait stops waiting, while a shared download itself goes on for
  // whoever else needs it.
  private wait<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      if (signal.aborted) {
        reject(new DOMException("The player closed", "AbortError"));
        return;
      }
      const onAbort = () => reject(new DOMException("The player closed", "AbortError"));
      signal.addEventListener("abort", onAbort, { once: true });
      promise.then(
        (value) => {
          signal.removeEventListener("abort", onAbort);
          resolve(value);
        },
        (error) => {
          signal.removeEventListener("abort", onAbort);
          reject(error);
        },
      );
    });
  }

  private append(data: ArrayBuffer): Promise<void> {
    return this.whenIdle(() => this.buffer!.appendBuffer(data));
  }

  private remove(start: number, end: number): Promise<void> {
    if (end <= start) return Promise.resolve();
    return this.whenIdle(() => this.buffer!.remove(start, end));
  }

  // Runs a buffer operation after the ones before it.
  private whenIdle(operation: () => void): Promise<void> {
    const next = this.operations.then(() => this.run(operation));
    this.operations = next.catch(() => undefined);
    return next;
  }

  private run(operation: () => void): Promise<void> {
    const buffer = this.buffer;
    if (!buffer) return Promise.resolve();
    if (this.attached?.mediaSource.readyState !== "open") {
      return Promise.reject(new Error("The browser closed the video player"));
    }
    return new Promise((resolve, reject) => {
      const onEnd = () => {
        buffer.removeEventListener("error", onError);
        resolve();
      };
      const onError = () => {
        buffer.removeEventListener("updateend", onEnd);
        reject(new Error("The browser could not play this part of the recording"));
      };
      buffer.addEventListener("updateend", onEnd, { once: true });
      buffer.addEventListener("error", onError, { once: true });
      try {
        operation();
      } catch (error) {
        buffer.removeEventListener("updateend", onEnd);
        buffer.removeEventListener("error", onError);
        reject(error);
      }
    });
  }
}
