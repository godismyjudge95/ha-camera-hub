import { LitElement, css, html } from "lit";
import { repeat } from "lit/directives/repeat.js";

import type { HomeAssistant, HubCamera } from "../ha-types";
import { tokens } from "../styles";
import "./grid-cell";
import { type GridShape, cellStream, gridShape } from "./grid-layout";

const GAP = 8;

// The pinned cameras live, side by side. The grid takes the width of the
// main view and at most its height (`--ch-main-max-height`, on a phone
// `--ch-grid-max-height`), and picks the columns that give the cells the
// most room. Each cell plays the stream that suits its size.
export class CameraGrid extends LitElement {
  static override properties = {
    hass: { attribute: false },
    cameras: { attribute: false },
    snapshotRefresh: { attribute: false },
    suspended: { attribute: false },
    shape: { state: true },
  };

  declare hass: HomeAssistant;
  declare cameras: HubCamera[];
  declare snapshotRefresh: number;
  declare suspended: boolean;
  declare shape: GridShape | undefined;

  private readonly resizeObserver = new ResizeObserver(() => this.measure());
  private readonly onWindowResize = () => this.measure();

  constructor() {
    super();
    this.cameras = [];
    this.suspended = false;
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
    if (changed.has("cameras")) this.measure();
  }

  private measure(): void {
    const maxHeight = parseFloat(getComputedStyle(this).maxHeight);
    const shape = gridShape(
      this.cameras.length,
      this.clientWidth,
      Number.isFinite(maxHeight) ? maxHeight : Infinity,
      GAP,
    );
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
        ${repeat(
          this.cameras,
          (camera) => camera.entity_id,
          (camera) => html`<camera-hub-grid-cell
            .hass=${this.hass}
            .camera=${camera}
            .stream=${cellStream(camera, shape.cellWidth)}
            .snapshotRefresh=${this.snapshotRefresh}
            .suspended=${this.suspended}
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
        max-height: var(--ch-main-max-height, var(--ch-grid-max-height, none));
      }
      .grid {
        display: grid;
        justify-content: center;
      }
    `,
  ];
}

customElements.define("camera-hub-camera-grid", CameraGrid);
