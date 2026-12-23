import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import { signedUrls } from "../api/signed-urls";
import type { HomeAssistant } from "../ha-types";
import { VodPlayer, type VodState } from "../player/vod-player";
import { type Review, clipPlaylistPath, reviewLabel, thumbnailPath } from "../reviews";
import { spinnerStyles, tokens } from "../styles";
import type { ControlAction } from "./player-controls";
import { playVideo } from "./player-controls";
import { errorMessage } from "../errors";
import { logger } from "../log";
import { type SavedClip, fileName, saveClip, saveFrame, savedClipMessage, savedPictureMessage, savingLabel } from "../save";
import { track } from "../activity";
import { ZoomPan } from "./zoom";
import { defineElement } from "../define";

const log = logger("clip");

// A large player for one alert. It starts playing at once, without sound.
export class ClipModal extends LitElement {
  static override properties = {
    hass: { attribute: false },
    review: { attribute: false },
    instanceId: { attribute: false },
    cameraName: { attribute: false },
    poster: { state: true },
    vodState: { state: true },
    message: { state: true },
    playing: { state: true },
    paused: { state: true },
    muted: { state: true },
    position: { state: true },
    duration: { state: true },
    rate: { state: true },
  };

  declare hass: HomeAssistant;
  declare review: Review;
  declare instanceId: string;
  declare cameraName: string;
  // The alert's thumbnail, shown until the clip plays.
  declare poster: string | undefined;
  declare vodState: VodState;
  declare message: string | undefined;
  declare playing: boolean;
  declare paused: boolean;
  declare muted: boolean;
  declare position: number;
  declare duration: number;
  declare rate: number;

  private player?: VodPlayer;
  private zoomPan?: ZoomPan;

  constructor() {
    super();
    this.vodState = "loading";
    this.playing = false;
    this.paused = false;
    this.muted = true;
    this.position = 0;
    this.duration = 0;
    this.rate = 1;
  }

  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") this.close();
  };

  private get video(): HTMLVideoElement | null {
    return this.renderRoot.querySelector("video");
  }

  private get frame(): HTMLElement | null {
    return this.renderRoot.querySelector(".video");
  }

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("keydown", this.onKeyDown);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("keydown", this.onKeyDown);
    this.zoomPan?.destroy();
    this.player?.close();
  }

  override firstUpdated(): void {
    const video = this.video!;
    video.addEventListener("playing", () => (this.playing = true));
    video.addEventListener("timeupdate", () => (this.position = video.currentTime));
    video.addEventListener("durationchange", () => (this.duration = video.duration || 0));
    video.addEventListener("play", () => (this.paused = false));
    video.addEventListener("pause", () => (this.paused = true));
    this.zoomPan = new ZoomPan(this.frame!, this.renderRoot.querySelector<HTMLElement>(".stage")!);
    this.load();
  }

  override updated(changed: PropertyValues<this>): void {
    if (changed.has("review") && changed.get("review")) this.load();
    if (this.video) this.video.muted = this.muted;
  }

  private load(): void {
    const video = this.video;
    if (!video) return;
    this.player?.close();
    this.zoomPan?.reset();
    this.poster = undefined;
    this.playing = false;
    this.position = 0;
    void signedUrls.get(this.hass, thumbnailPath(this.instanceId, this.review)).then(
      (url) => (this.poster = url),
      // Without the poster the spinner shows until the clip plays.
      () => undefined,
    );
    const path = clipPlaylistPath(this.instanceId, this.review);
    if (!path) return;
    const player = new VodPlayer(video, (state, failure) => {
      this.vodState = state;
      this.message = failure?.message;
    });
    this.player = player;
    signedUrls.get(this.hass, path).then(
      (url) => {
        if (this.player === player) void player.load(url);
      },
      (error) => {
        this.vodState = "error";
        this.message = errorMessage(error);
        log.error(`Home Assistant did not sign the clip link: ${this.message}`, { path });
      },
    );
  }

  private onControl(event: CustomEvent<ControlAction>): void {
    const video = this.video;
    const control = event.detail;
    if (!video) return;
    switch (control.action) {
      case "play":
        void playVideo(this, video);
        break;
      case "pause":
        video.pause();
        break;
      case "seek":
        video.currentTime = control.seconds;
        break;
      case "skip":
        video.currentTime = Math.max(0, video.currentTime + control.seconds);
        break;
      case "rate":
        this.rate = control.rate;
        video.playbackRate = control.rate;
        break;
      case "mute":
        this.muted = true;
        break;
      case "unmute":
        this.muted = false;
        break;
      case "snapshot": {
        const name = fileName(this.cameraName, this.review.start_time + video.currentTime - 2, "jpg");
        void track(
          this,
          { label: "Saving the picture", failure: "The picture was not saved", success: savedPictureMessage },
          () => saveFrame(video, name),
        );
        break;
      }
      case "save-clip":
        if (this.review.end_time !== null) {
          const source = { instanceId: this.instanceId, camera: this.review.camera, cameraName: this.cameraName };
          const range = { start: this.review.start_time - 2, end: this.review.end_time + 2 };
          void track<SavedClip>(
            this,
            {
              label: savingLabel(source, range),
              failure: "The clip was not saved",
              success: (saved) => savedClipMessage(range, saved),
            },
            (report) => saveClip(this.hass, source, range, report),
          );
        }
        break;
      default:
        break;
    }
  }

  private close(): void {
    this.dispatchEvent(new CustomEvent("clip-close", { bubbles: true, composed: true }));
  }

  override render() {
    const started = new Date(this.review.start_time * 1000);
    const time = started.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const day = started.toLocaleDateString([], { weekday: "short" });
    return html`
      <div class="backdrop" @click=${this.close}></div>
      <div class="panel" role="dialog" aria-label="Alert clip">
        <div class="header">
          <div class="title">
            <span class="label">${reviewLabel(this.review)}</span>
            <span class="meta">${this.cameraName} · ${day} ${time}</span>
          </div>
          <button class="close" @click=${this.close} aria-label="Close">
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        <div class="video">
          <div class="stage">
            <video muted playsinline></video>
            ${this.poster && !this.playing
              ? html`<img class="poster" src=${this.poster} alt="" draggable="false" />`
              : nothing}
          </div>
          ${this.vodState === "error"
            ? html`<div class="message">${this.message}</div>`
            : !this.playing
              ? html`<div class="spinner"></div>`
              : nothing}
          <div class="controls" @control=${this.onControl}>
            <camera-hub-player-controls
              .mode=${"clip"}
              .paused=${this.paused}
              .muted=${this.muted}
              .position=${this.position}
              .duration=${this.duration}
              .rate=${this.rate}
            ></camera-hub-player-controls>
          </div>
        </div>
      </div>
    `;
  }

  static override styles = [
    tokens,
    spinnerStyles,
    css`
      :host {
        position: fixed;
        inset: 0;
        z-index: 10;
        display: grid;
        place-items: center;
        padding: 16px;
      }
      .backdrop {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        animation: fade 150ms ease;
      }
      .panel {
        position: relative;
        width: min(1100px, 100%, calc((100vh - 120px) * 16 / 9));
        animation: rise 180ms ease;
      }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .title {
        display: flex;
        flex-direction: column;
      }
      .label {
        font-size: 20px;
        font-weight: 600;
      }
      .meta {
        font-size: 13px;
        color: var(--ch-text-secondary);
      }
      .close {
        display: grid;
        place-items: center;
        width: 56px;
        height: 56px;
        border: 0;
        border-radius: 50%;
        background: var(--ch-surface-raised);
        color: var(--ch-text);
        cursor: pointer;
        touch-action: manipulation;
      }
      .video {
        position: relative;
        aspect-ratio: 16 / 9;
        border-radius: var(--ch-radius-main);
        overflow: hidden;
        background: #000;
      }
      .stage {
        position: absolute;
        inset: 0;
        will-change: transform;
      }
      video,
      .poster {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      video {
        object-fit: contain;
      }
      .poster {
        object-fit: fill;
      }
      .controls {
        position: absolute;
        inset: auto 0 0 0;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
      }
      .message {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        color: var(--ch-text-secondary);
      }
      @keyframes fade {
        from {
          opacity: 0;
        }
      }
      @keyframes rise {
        from {
          opacity: 0;
          transform: translateY(12px);
        }
      }
    `,
  ];
}

defineElement("camera-hub-clip-modal", ClipModal);
