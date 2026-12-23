import { LitElement, css, html, nothing } from "lit";

import type { Activity } from "../activity";
import { tokens } from "../styles";
import { defineElement } from "../define";

// The card's toasts: work that runs, and what it gave. It sits at the
// bottom of the card, or of the screen when the card is taller, above the
// card's dialogs. A failure stays until it is closed or times out.
export class ActivityLayer extends LitElement {
  static override properties = {
    activities: { attribute: false },
  };

  declare activities: Activity[];

  constructor() {
    super();
    this.activities = [];
  }

  private dismiss(id: number): void {
    this.dispatchEvent(new CustomEvent("activity-dismiss", { detail: id, bubbles: true, composed: true }));
  }

  private icon(activity: Activity) {
    if (activity.state === "running") return html`<span class="spinner"></span>`;
    return html`<ha-icon icon=${activity.state === "failed" ? "mdi:alert-circle" : "mdi:check-circle"}></ha-icon>`;
  }

  private detail(activity: Activity): string | undefined {
    if (activity.state !== "running" || activity.progress === undefined) return activity.detail;
    const percent = `${Math.round(activity.progress * 100)} %`;
    return activity.detail ? `${percent} · ${activity.detail}` : percent;
  }

  override render() {
    if (this.activities.length === 0) return nothing;
    return html`<div class="stack">
      ${this.activities.map((activity) => {
        const detail = this.detail(activity);
        return html`<div
          class="toast ${activity.state}"
          role=${activity.state === "failed" ? "alert" : "status"}
          @pointerdown=${(event: Event) => event.stopPropagation()}
        >
          ${this.icon(activity)}
          <div class="text">
            <span class="label">${activity.label}</span>
            ${detail ? html`<span class="detail">${detail}</span>` : nothing}
          </div>
          ${activity.state === "failed"
            ? html`<button class="close" aria-label="Close" @click=${() => this.dismiss(activity.id)}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>`
            : nothing}
          ${activity.state === "running" && activity.progress !== undefined
            ? html`<div class="bar" style="transform: scaleX(${activity.progress})"></div>`
            : nothing}
        </div>`;
      })}
    </div>`;
  }

  static override styles = [
    tokens,
    css`
      :host {
        /* A line at the bottom of the card that sticks to the bottom of the
           screen; the toasts grow up from it. */
        position: sticky;
        bottom: 0;
        z-index: 30;
        display: block;
        height: 0;
        pointer-events: none;
      }
      .stack {
        position: absolute;
        bottom: 16px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        width: min(440px, calc(100% - 24px));
      }
      .toast {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 100%;
        box-sizing: border-box;
        padding: 10px 14px;
        border-radius: var(--ch-radius-tile);
        background: rgba(21, 24, 29, 0.94);
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
        font-size: 14px;
        overflow: hidden;
        pointer-events: auto;
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
        --mdc-icon-size: 20px;
      }
      .toast.failed {
        border: 1px solid rgba(255, 69, 58, 0.5);
      }
      .toast.failed > ha-icon {
        color: var(--ch-red);
      }
      .toast.succeeded > ha-icon {
        color: #30d158;
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .label {
        font-weight: 600;
      }
      .detail {
        color: var(--ch-text-secondary);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
      }
      .spinner {
        flex: none;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-top-color: var(--ch-text);
        border-radius: 50%;
        animation: ch-spin 0.9s linear infinite;
      }
      @keyframes ch-spin {
        to {
          transform: rotate(360deg);
        }
      }
      .close {
        flex: none;
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        margin: -6px -8px -6px auto;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: none;
        color: var(--ch-text);
        cursor: pointer;
        --mdc-icon-size: 18px;
      }
      .bar {
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        height: 3px;
        background: var(--ch-accent);
        transform-origin: left;
        transition: transform 200ms linear;
      }
    `,
  ];
}

defineElement("camera-hub-activity-layer", ActivityLayer);
