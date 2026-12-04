import { LitElement, css, html } from "lit";
import { repeat } from "lit/directives/repeat.js";

import type { HomeAssistant, HubCamera } from "../ha-types";
import { tokens } from "../styles";
import "./grid-cell";
import { type GridShape, cellStream, gridShape, phoneGridMaxHeight } from "./grid-layout";

const GAP = 8;

// The pinned cameras live, side by side. The grid takes the width of the
// main view and at most its height (`--ch-main-max-height`; on a phone see
// phoneGridMaxHeight), and picks the columns that give the cells the most
// room. Each cell plays the stream that suits its size.
export class CameraGrid extends LitElement {
  static override properties = {
    hass: { attribute: false },
    cameras: { attribute: false },
    snapshotRefresh: { attribute: false },
    suspended: { attribute: false },
    phone: { attribute: false },
    wholeScreen: { attribute: false },
    plain: { attribute: false },
    shape: { state: true },
  };

  declare hass: HomeAssistant;
  declare cameras: HubCamera[];
  declare snapshotRefresh: number;
  declare suspended: boolean;
  // The card uses the phone layout: the grid sits above the tabs.
  declare phone: boolean;
  // The card covers the screen (expanded or fullscreen), so on a phone the
  // grid starts higher and gets more height.
  declare wholeScreen: boolean;
  // The cells have no rounded, clipped corners (see GridCell.plain).
  declare plain: boolean;
  declare shape: GridShape | undefined;

  private readonly resizeObserver = new ResizeObserver(() => this.measure());
  private readonly onWindowResize = () => this.measure();

  constructor() {
    super();
    this.cameras = [];
    this.suspended = false;
    this.phone = false;
    this.wholeScreen = false;
    this.plain = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.resizeObserver.observe(this);
    // The height limit follows the window height, which does not resize
    // the grid's own box.
    window.addEventListener("resize", this.onWindowResize);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver.disconnect();
    window.removeEventListener("resize", this.onWindowResize);
  }

  override willUpdate(changed: Map<string, unknown>): void {
    if (changed.has("cameras") || changed.has("phone") || changed.has("wholeScreen")) this.measure();
  }

  private measure(): void {
    const limit = parseFloat(getComputedStyle(this).maxHeight);
    const maxHeight = Number.isFinite(limit)
      ? limit
      : this.phone
        ? phoneGridMaxHeight(window.innerHeight, this.getBoundingClientRect().top)
        : Infinity;
    const shape = gridShape(this.cameras.length, this.clientWidth, maxHeight, GAP);
    if (shape.columns !== this.shape?.columns || shape.cellWidth !== this.shape?.cellWidth) this.shape = shape;
  }

  override render() {
    // Until the first measure, the cells wait: a wrong guess would start
    // the wrong streams.
    const shape = this.shape;
    if (!shape || shape.cellWidth === 0) return html``;
    return html`
      <div
        class="grid"
        style="grid-template-columns: repeat(${shape.columns}, ${shape.cellWidth}px); gap: ${GAP}px"
      >
        <slot name="actions"></slot>
        ${repeat(
          this.cameras,
          (camera) => camera.entity_id,
          (camera) => html`<camera-hub-grid-cell
            .hass=${this.hass}
            .camera=${camera}
            .stream=${cellStream(camera, shape.cellWidth)}
            .snapshotRefresh=${this.snapshotRefresh}
            .suspended=${this.suspended}
            .plain=${this.plain}
          ></camera-hub-grid-cell>`,
        )}
      </div>
    `;
  }

  static override styles = [
    tokens,
    css`
      :host {
        display: block;
        max-height: var(--ch-main-max-height, none);
      }
      .grid {
        position: relative;
        display: grid;
        width: fit-content;
        margin-inline: auto;
      }
      /* The card's buttons for the layout, over the top right cell. */
      slot[name="actions"] {
        position: absolute;
        top: 8px;
        right: 8px;
        z-index: 1;
        display: block;
      }
    `,
  ];
}

customElements.define("camera-hub-camera-grid", CameraGrid);
