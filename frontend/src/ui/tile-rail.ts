import { LitElement, css, html, nothing } from "lit";

import { isCameraOffline, snapshotUrl } from "../api/snapshot";
import type { HomeAssistant, HubCamera } from "../ha-types";
import { pinnedCameras } from "../pins";
import { tokens } from "../styles";
import { defineElement } from "../define";
import "./still-image";

// Small still images of every camera. A tap selects the camera for the main
// view; the pin button on a tile pins or unpins the camera. With two or more
// pinned cameras, the first tile shows them together in the grid.
export class TileRail extends LitElement {
  static override properties = {
    hass: { attribute: false },
    cameras: { attribute: false },
    selected: { attribute: false },
    refresh: { attribute: false },
    alerting: { attribute: false },
    pinned: { attribute: false },
    gridShown: { attribute: false },
  };

  declare hass: HomeAssistant;
  declare cameras: HubCamera[];
  declare selected: string | undefined;
  // Changes when the images should be loaded again.
  declare refresh: number;
  // Frigate names of the cameras with an alert going on now.
  declare alerting: Set<string>;
  // Entity ids of the pinned cameras, in pin order.
  declare pinned: string[];
  // The main view shows the pinned grid.
  declare gridShown: boolean;

  constructor() {
    super();
    this.cameras = [];
    this.refresh = 0;
    this.alerting = new Set();
    this.pinned = [];
    this.gridShown = false;
  }

  private send(type: string, entityId?: string): void {
    this.dispatchEvent(new CustomEvent(type, { detail: entityId, bubbles: true, composed: true }));
  }

  private image(camera: HubCamera) {
    const offline = isCameraOffline(this.hass, camera.entity_id);
    return offline
      ? html`<span class="offline">Offline</span>`
      : html`<camera-hub-still .src=${snapshotUrl(this.hass, camera.entity_id, this.refresh)} lazy></camera-hub-still>`;
  }

  private renderGridTile() {
    const cameras = pinnedCameras(this.pinned, this.cameras);
    if (cameras.length < 2) return nothing;
    return html`
      <div class="tile ${this.gridShown ? "selected" : ""}">
        <button class="select" @click=${() => this.send("grid-select")}>
          <span class="name">Pinned</span>
          <span class="image mosaic">${cameras.slice(0, 4).map((camera) => this.image(camera))}</span>
        </button>
      </div>
    `;
  }

  override render() {
    return html`
      <div class="rail">
        ${this.renderGridTile()}
        ${this.cameras.map((camera) => {
          const pinned = this.pinned.includes(camera.entity_id);
          const selected = camera.entity_id === this.selected && !this.gridShown;
          return html`
            <div class="tile ${selected ? "selected" : ""}">
              <button class="select" @click=${() => this.send("camera-select", camera.entity_id)}>
                <span class="name">${camera.name}</span>
                <span class="image">
                  ${this.alerting.has(camera.frigate_name)
                    ? html`<span class="alert" title="Alert now"><ha-icon icon="mdi:walk"></ha-icon></span>`
                    : ""}
                  ${this.image(camera)}
                </span>
              </button>
              <button
                class="pin ${pinned ? "on" : ""}"
                aria-label=${pinned ? `Unpin ${camera.name}` : `Pin ${camera.name}`}
                title=${pinned ? "Unpin" : "Pin"}
                aria-pressed=${pinned}
                @click=${() => this.send("pin-toggle", camera.entity_id)}
              >
                <ha-icon icon=${pinned ? "mdi:pin" : "mdi:pin-outline"}></ha-icon>
              </button>
            </div>
          `;
        })}
      </div>
    `;
  }

  static override styles = [
    tokens,
    css`
      :host {
        display: block;
      }
      .rail {
        display: grid;
        grid-template-columns: repeat(var(--ch-rail-columns, 2), minmax(0, 1fr));
        gap: var(--ch-gap);
      }
      .tile {
        position: relative;
        min-width: 0;
      }
      .select {
        display: flex;
        flex-direction: column;
        gap: 6px;
        width: 100%;
        padding: 0;
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
        touch-action: manipulation;
      }
      .select:active .image {
        transform: scale(0.97);
      }
      .name {
        padding: 0 2px;
        font-size: 13px;
        font-weight: 600;
        color: var(--ch-text-secondary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .selected .name {
        color: var(--ch-accent);
      }
      .image {
        position: relative;
        display: block;
        aspect-ratio: 16 / 9;
        border-radius: var(--ch-radius-tile);
        overflow: hidden;
        background: var(--ch-surface-raised);
        outline: 2px solid transparent;
        outline-offset: 2px;
        transition:
          outline-color 150ms,
          transform 100ms;
      }
      .selected .image {
        outline-color: var(--ch-accent);
      }
      camera-hub-still {
        width: 100%;
        height: 100%;
        --ch-still-fit: cover;
      }
      .mosaic {
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-auto-rows: 1fr;
        gap: 2px;
      }
      .mosaic camera-hub-still,
      .mosaic .offline {
        position: static;
        min-height: 0;
      }
      /* Over the bottom right corner of the still. */
      .pin {
        position: absolute;
        right: 4px;
        bottom: 4px;
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.55);
        color: var(--ch-text);
        cursor: pointer;
        touch-action: manipulation;
        --mdc-icon-size: 18px;
      }
      .pin.on {
        background: var(--ch-accent);
      }
      .alert {
        position: absolute;
        top: 6px;
        right: 6px;
        z-index: 1;
        display: grid;
        place-items: center;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: var(--ch-red);
        color: #fff;
        box-shadow: 0 0 0 3px rgba(255, 69, 58, 0.3);
        --mdc-icon-size: 16px;
      }
      .offline {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: 12px;
        color: var(--ch-text-secondary);
      }
    `,
  ];
}

defineElement("camera-hub-tile-rail", TileRail);
