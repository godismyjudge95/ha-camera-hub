import { LitElement, css, html, nothing } from "lit";

import { isCameraOffline, snapshotUrl } from "../api/snapshot";
import type { HomeAssistant, HubCamera } from "../ha-types";
import { LivePlayer, type PlayerStatus } from "../player/live-player";
import { tokens } from "../styles";
import { defineElement } from "../define";

// The one live video on a TV (Home Assistant Cast). A Chromecast plays only
// one video at a time, so the cast screen shows at most one of these, and
// a new camera gets a new element: the old video leaves the page with its
// stream.
//
// The video is a plain block of the exact size of the box the cast screen
// gives this element (16:9, as the stream), so the Chromecast's video plane
// matches the box: no clipping, rounding, transforms or scaling around it.
export class TvLive extends LitElement {
  static override properties = {
    hass: { attribute: false },
    camera: { attribute: false },
    stream: { attribute: false },
    label: { attribute: false },
    snapshotRefresh: { attribute: false },
    status: { state: true },
  };

  declare hass: HomeAssistant;
  declare camera: HubCamera;
  // The go2rtc stream to play: the camera's main or sub stream.
  declare stream: string;
  declare label: string;
  declare snapshotRefresh: number;
  declare status: PlayerStatus;

  private player?: LivePlayer;

  constructor() {
    super();
    this.status = { state: "connecting" };
  }

  override firstUpdated(): void {
    this.player = new LivePlayer(() => this.hass, this.renderRoot.querySelector("video")!, (status) => {
      this.status = status;
    });
    this.play();
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has("stream") && changed.get("stream") !== undefined) this.play();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.player?.stop();
  }

  private play(): void {
    this.player?.play(
      { instanceId: this.camera.instance_id, stream: this.stream, iceEntityId: this.camera.entity_id },
      this.camera.fallback_stream,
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
    // The still covers the video until its first frame.
    return html`
      <video muted playsinline autoplay></video>
      ${playing || offline
        ? nothing
        : html`<img src=${snapshotUrl(this.hass, this.camera.entity_id, this.snapshotRefresh) ?? ""} alt="" />`}
      <span class="label">${this.label}</span>
      ${message ? html`<span class="message">${message}</span>` : nothing}
    `;
  }

  static override styles = [
    tokens,
    css`
      :host {
        position: absolute;
        display: block;
        background: #000;
      }
      /* In the normal flow, the size of the box. */
      video {
        display: block;
        width: 100%;
        height: 100%;
      }
      img {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
      }
      .label,
      .message {
        position: absolute;
        left: 12px;
        padding: 4px 12px;
        background: rgba(0, 0, 0, 0.6);
        font-size: 18px;
        font-weight: 600;
      }
      .label {
        top: 12px;
      }
      .message {
        bottom: 12px;
      }
    `,
  ];
}

defineElement("camera-hub-tv-live", TvLive);
