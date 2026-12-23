import { LitElement, css, html, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";

import { type CastList, liveCamera, subscribeCastList } from "../api/cast";
import { isCameraOffline, snapshotUrl } from "../api/snapshot";
import { errorMessage } from "../errors";
import type { HomeAssistant, HubCamera } from "../ha-types";
import { logger } from "../log";
import { tokens } from "../styles";
import { cellStream } from "./grid-layout";
import { type Box, tvLayout } from "./tv-layout";
import "./tv-live";
import { defineElement } from "../define";
import "./still-image";

const log = logger("cast");

// The TV has no input: after a failed subscription it tries again by itself.
const RETRY_MS = 15_000;

// The card on a TV (Home Assistant Cast): only the cameras that a phone or
// tablet cast. A Chromecast plays only one video at a time, so one camera
// plays live and the others show as stills (see tv-layout.ts). The TV has
// no input, so there are no controls. The list follows changes without a
// new cast.
//
// While the doorbell rings, its camera is the one live video, over the
// whole screen.
export class CastScreen extends LitElement {
  static override properties = {
    hass: { attribute: false },
    cameras: { attribute: false },
    snapshotRefresh: { attribute: false },
    doorbell: { attribute: false },
    list: { state: true },
    size: { state: true },
    error: { state: true },
  };

  declare hass: HomeAssistant;
  // All the cameras of the integration.
  declare cameras: HubCamera[];
  declare snapshotRefresh: number;
  // The doorbell camera while the doorbell rings.
  declare doorbell: HubCamera | undefined;
  declare list: CastList | undefined;
  // The size of the screen (CSS pixels).
  declare size: [number, number];
  // The cast list did not arrive, with this message.
  declare error: string | undefined;

  private retryTimer?: ReturnType<typeof setTimeout>;
  private unsubscribe?: Promise<() => Promise<void>>;
  private readonly onWindowResize = () => (this.size = [window.innerWidth, window.innerHeight]);

  constructor() {
    super();
    this.size = [window.innerWidth, window.innerHeight];
  }

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("resize", this.onWindowResize);
    this.subscribe();
  }

  override updated(): void {
    this.subscribe();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("resize", this.onWindowResize);
    clearTimeout(this.retryTimer);
    this.retryTimer = undefined;
    void this.unsubscribe?.then((stop) => stop()).catch(() => undefined);
    this.unsubscribe = undefined;
  }

  private subscribe(): void {
    if (!this.hass || this.unsubscribe || this.retryTimer) return;
    this.unsubscribe = subscribeCastList(this.hass, (list) => {
      this.list = list;
      this.error = undefined;
    });
    this.unsubscribe.catch((error: unknown) => {
      this.error = errorMessage(error);
      log.error(`The TV cannot get the cast cameras: ${this.error}`);
      this.unsubscribe = undefined;
      this.retryTimer = setTimeout(() => {
        this.retryTimer = undefined;
        this.subscribe();
      }, RETRY_MS);
    });
  }

  private camera(entityId: string | null): HubCamera | undefined {
    return this.cameras.find((camera) => camera.entity_id === entityId);
  }

  override render() {
    const [width, height] = this.size;
    if (!this.list) {
      return this.error
        ? html`<div class="notice">The cast cameras did not load: ${this.error}. Trying again…</div>`
        : nothing;
    }
    if (this.doorbell) {
      const { live } = tvLayout(0, width, height);
      return this.live(this.doorbell, live, `${this.doorbell.name} · The doorbell rang`);
    }
    const live = this.camera(liveCamera(this.list));
    if (!live) return html`<div class="notice">No cameras are cast to this TV.</div>`;
    const stills = this.list.cameras
      .filter((id) => id !== live.entity_id)
      .map((id) => this.camera(id))
      .filter((camera): camera is HubCamera => camera !== undefined);
    const layout = tvLayout(stills.length, width, height);
    return html`
      ${this.live(live, layout.live, live.name)}
      ${stills.map((camera, index) => this.still(camera, layout.stills[index]))}
    `;
  }

  private live(camera: HubCamera, box: Box, label: string) {
    // A new camera gets a new element, and so a new video.
    return keyed(
      camera.entity_id,
      html`<camera-hub-tv-live
        style=${position(box)}
        .hass=${this.hass}
        .camera=${camera}
        .stream=${cellStream(camera, box.width)}
        .label=${label}
        .snapshotRefresh=${this.snapshotRefresh}
      ></camera-hub-tv-live>`,
    );
  }

  private still(camera: HubCamera, box: Box) {
    return html`<div class="still" style=${position(box)}>
      ${isCameraOffline(this.hass, camera.entity_id)
        ? html`<span class="offline">Offline</span>`
        : html`<camera-hub-still .src=${snapshotUrl(this.hass, camera.entity_id, this.snapshotRefresh)}></camera-hub-still>`}
      <span class="label">${camera.name}</span>
    </div>`;
  }

  static override styles = [
    tokens,
    css`
      /* The whole screen, whatever the page around the card does: no
         padding or scrolling moves the boxes. */
      :host {
        position: fixed;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background: #000;
      }
      .still {
        position: absolute;
        box-sizing: border-box;
        border: 2px solid #000;
      }
      .still camera-hub-still {
        width: 100%;
        height: 100%;
      }
      .label,
      .offline {
        position: absolute;
        left: 8px;
        padding: 2px 8px;
        background: rgba(0, 0, 0, 0.6);
        font-size: 14px;
        font-weight: 600;
      }
      .label {
        top: 8px;
      }
      .offline {
        bottom: 8px;
        color: var(--ch-text-secondary);
      }
      .notice {
        padding: 24px;
        color: var(--ch-text-secondary);
        font-size: 20px;
      }
    `,
  ];
}

function position(box: Box): string {
  return `left: ${box.x}px; top: ${box.y}px; width: ${box.width}px; height: ${box.height}px`;
}

defineElement("camera-hub-cast-screen", CastScreen);
