import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import { isCameraOffline, snapshotUrl } from "../api/snapshot";
import type { HomeAssistant, HubCamera } from "../ha-types";
import { LivePlayer, type PlayerStatus } from "../player/live-player";
import { tokens } from "../styles";

// One camera of the pinned grid: its live video, without controls. A tap
// shows the camera in the main view, with all its controls.
export class GridCell extends LitElement {
  static override properties = {
    hass: { attribute: false },
    camera: { attribute: false },
    stream: { attribute: false },
    snapshotRefresh: { attribute: false },
    suspended: { attribute: false },
    plain: { attribute: false },
    status: { state: true },
  };

  declare hass: HomeAssistant;
  declare camera: HubCamera;
  // The go2rtc stream to play: the camera's main or sub stream.
  declare stream: string;
  declare snapshotRefresh: number;
  // Another player shows a camera over the grid (the doorbell): the video
  // stops, so a slow device decodes fewer streams.
  declare suspended: boolean;
  // No rounded, clipped corners around the video. A Chromecast (Home
  // Assistant Cast) showed a black picture for video in a clipped box.
  declare plain: boolean;
  declare status: PlayerStatus;

  private player?: LivePlayer;

  constructor() {
    super();
    this.suspended = false;
    this.plain = false;
    this.status = { state: "connecting" };
  }

  private readonly onVisibilityChange = () => this.startOrStop();

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.onVisibilityChange);
    if (this.player) this.startOrStop();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this.onVisibilityChange);
    this.player?.stop();
  }

  override firstUpdated(): void {
    const video = this.renderRoot.querySelector("video")!;
    this.player = new LivePlayer(() => this.hass, video, (status) => {
      if (status.state !== "connecting" || this.status.state !== "connecting") this.status = status;
    });
    this.startOrStop();
  }

  override updated(changed: PropertyValues<this>): void {
    const restart = ["camera", "stream", "suspended"].some(
      (key) => changed.has(key as keyof GridCell) && changed.get(key as keyof GridCell) !== undefined,
    );
    if (restart) this.startOrStop();
  }

  private startOrStop(): void {
    if (document.hidden || this.suspended) {
      this.player?.stop();
      this.status = { state: "connecting" };
      return;
    }
    this.player?.play(
      { instanceId: this.camera.instance_id, stream: this.stream, iceEntityId: this.camera.entity_id },
      this.camera.fallback_stream,
    );
  }

  private select(): void {
    this.dispatchEvent(
      new CustomEvent("camera-select", { detail: this.camera.entity_id, bubbles: true, composed: true }),
    );
  }

  override render() {
    const offline = isCameraOffline(this.hass, this.camera.entity_id);
    const playing = this.status.state === "playing";
    const message = offline
      ? "Offline"
      : this.status.state === "retrying"
        ? `Trying again in ${this.status.inSeconds} s`
        : undefined;
    return html`
      <button class="cell ${this.plain ? "plain" : ""}" aria-label="Show ${this.camera.name}" @click=${() => this.select()}>
        <video class=${playing ? "on" : ""} muted playsinline autoplay></video>
        ${offline
          ? nothing
          : html`<img
              class="snapshot ${playing ? "faded" : ""}"
              src=${snapshotUrl(this.hass, this.camera.entity_id, this.snapshotRefresh)}
              alt=""
              draggable="false"
            />`}
        <span class="label">
          <span class=${playing || offline ? `dot ${playing ? "live" : ""}` : "label-spinner"}></span>${this.camera.name}
        </span>
        ${message ? html`<span class="message">${message}</span>` : nothing}
      </button>
    `;
  }

  static override styles = [
    tokens,
    css`
      :host {
        display: block;
      }
      .cell {
        position: relative;
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        padding: 0;
        border: 0;
        border-radius: var(--ch-radius-tile);
        overflow: hidden;
        background: #000;
        color: inherit;
        font: inherit;
        cursor: pointer;
        touch-action: manipulation;
      }
      .cell.plain {
        border-radius: 0;
        overflow: visible;
      }
      video,
      .snapshot {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
        user-select: none;
        -webkit-user-select: none;
      }
      video {
        visibility: hidden;
      }
      video.on {
        visibility: visible;
      }
      /* As in the main view: the detect stream's still can be squeezed. */
      .snapshot {
        object-fit: fill;
        transition: opacity 180ms ease;
      }
      .snapshot.faded {
        opacity: 0;
      }
      .label {
        position: absolute;
        top: 8px;
        left: 8px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: calc(100% - 52px);
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.55);
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .dot {
        flex: none;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--ch-text-secondary);
      }
      .dot.live {
        background: var(--ch-red);
      }
      .message {
        position: absolute;
        left: 8px;
        bottom: 8px;
        padding: 4px 10px;
        border-radius: var(--ch-radius-thumb);
        background: rgba(0, 0, 0, 0.6);
        font-size: 13px;
      }
      .label-spinner {
        flex: none;
        width: 8px;
        height: 8px;
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-top-color: var(--ch-text);
        border-radius: 50%;
        animation: spin 0.9s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `,
  ];
}

customElements.define("camera-hub-grid-cell", GridCell);
