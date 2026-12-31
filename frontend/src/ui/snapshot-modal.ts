import { LitElement, type PropertyValues, css, html } from "lit";

import { defineElement } from "../define";
import { tokens } from "../styles";

// Frigate's snapshot of one alert, large. A tap outside it closes it.
export class SnapshotModal extends LitElement {
  static override properties = {
    src: { attribute: false },
    cameraName: { attribute: false },
    failed: { state: true },
  };

  declare src: string;
  declare cameraName: string;
  declare failed: boolean;

  constructor() {
    super();
    this.failed = false;
  }

  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") this.close();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("keydown", this.onKeyDown);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("keydown", this.onKeyDown);
  }

  override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("src")) this.failed = false;
  }

  private close(): void {
    this.dispatchEvent(new CustomEvent("snapshot-close", { bubbles: true, composed: true }));
  }

  override render() {
    return html`
      <div class="backdrop" @click=${this.close}></div>
      <div class="panel" role="dialog" aria-label="Alert snapshot">
        <div class="header">
          <span class="title">${this.cameraName}</span>
          <button class="close" @click=${this.close} aria-label="Close">
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        ${this.failed
          ? html`<div class="message">The snapshot did not load.</div>`
          : html`<img
              src=${this.src}
              alt="Snapshot of ${this.cameraName}"
              @error=${() => (this.failed = true)}
            />`}
      </div>
    `;
  }

  static override styles = [
    tokens,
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
      }
      .panel {
        position: relative;
        width: min(1100px, 100%);
      }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .title {
        font-size: 20px;
        font-weight: 600;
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
      img {
        display: block;
        width: 100%;
        max-height: calc(100vh - 120px);
        object-fit: contain;
        border-radius: var(--ch-radius-main);
      }
      .message {
        padding: 48px 16px;
        text-align: center;
        color: var(--ch-text-secondary);
      }
    `,
  ];
}

defineElement("camera-hub-snapshot-modal", SnapshotModal);
