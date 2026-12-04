import { LitElement, css, html } from "lit";

import { type CastList, subscribeCastList } from "../api/cast";
import { errorMessage } from "../errors";
import type { HomeAssistant, HubCamera } from "../ha-types";
import { logger } from "../log";
import { tokens } from "../styles";
import "./camera-grid";

const log = logger("cast");

// The card on a TV (Home Assistant Cast): only the cameras that a phone or
// tablet cast, one over the whole screen or a grid of them. The TV has no
// input, so there are no controls. The list follows changes without a new
// cast.
//
// A Chromecast showed a black picture for video under clipped or
// transformed boxes, so the cells are plain (see GridCell.plain).
export class CastScreen extends LitElement {
  static override properties = {
    hass: { attribute: false },
    cameras: { attribute: false },
    snapshotRefresh: { attribute: false },
    suspended: { attribute: false },
    list: { state: true },
  };

  declare hass: HomeAssistant;
  // All the cameras of the integration.
  declare cameras: HubCamera[];
  declare snapshotRefresh: number;
  declare suspended: boolean;
  declare list: CastList | undefined;

  private unsubscribe?: Promise<() => Promise<void>>;

  override connectedCallback(): void {
    super.connectedCallback();
    this.subscribe();
  }

  override updated(): void {
    this.subscribe();
  }

  private subscribe(): void {
    if (!this.hass || this.unsubscribe) return;
    this.unsubscribe = subscribeCastList(this.hass, (list) => (this.list = list));
    this.unsubscribe.catch((error: unknown) => {
      log.error(`The TV cannot get the cast cameras: ${errorMessage(error)}`);
      this.unsubscribe = undefined;
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    void this.unsubscribe?.then((stop) => stop()).catch(() => undefined);
    this.unsubscribe = undefined;
  }

  override render() {
    if (!this.list) return html``;
    const cameras = this.list.cameras
      .map((id) => this.cameras.find((camera) => camera.entity_id === id))
      .filter((camera): camera is HubCamera => camera !== undefined);
    if (cameras.length === 0) return html`<div class="notice">No cameras are cast to this TV.</div>`;
    return html`<camera-hub-camera-grid
      .hass=${this.hass}
      .cameras=${cameras}
      .snapshotRefresh=${this.snapshotRefresh}
      .suspended=${this.suspended}
      .plain=${true}
    ></camera-hub-camera-grid>`;
  }

  static override styles = [
    tokens,
    css`
      :host {
        display: block;
        /* Not dvh: the receiver is Chrome 90. */
        --ch-main-max-height: 100vh;
      }
      .notice {
        padding: 24px;
        color: var(--ch-text-secondary);
        font-size: 20px;
      }
    `,
  ];
}

customElements.define("camera-hub-cast-screen", CastScreen);
