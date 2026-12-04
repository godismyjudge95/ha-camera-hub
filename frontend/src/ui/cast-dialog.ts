import { LitElement, css, html, nothing } from "lit";

import { dashboardView, startCast, stopCast } from "../api/cast";
import { errorMessage } from "../errors";
import type { CastTarget, HomeAssistant, HubCamera } from "../ha-types";
import { tokens } from "../styles";

// Picks the cameras to show on a TV and casts this dashboard view to it.
// The TV then shows only those cameras (see cast-screen.ts).
export class CastDialog extends LitElement {
  static override properties = {
    hass: { attribute: false },
    cameras: { attribute: false },
    targets: { attribute: false },
    chosen: { attribute: false },
    player: { state: true },
    busy: { state: true },
    message: { state: true },
  };

  declare hass: HomeAssistant;
  declare cameras: HubCamera[];
  declare targets: CastTarget[];
  // The ticked cameras (entity ids), in the order the TV shows them.
  declare chosen: string[];
  // The Cast device (entity id).
  declare player: string | undefined;
  declare busy: boolean;
  declare message: string | undefined;

  constructor() {
    super();
    this.cameras = [];
    this.targets = [];
    this.chosen = [];
    this.busy = false;
  }

  override willUpdate(): void {
    if (!this.targets.some((target) => target.entity_id === this.player)) this.player = this.targets[0]?.entity_id;
  }

  private close(): void {
    this.dispatchEvent(new CustomEvent("cast-close", { bubbles: true, composed: true }));
  }

  // The card keeps the ticked cameras: it sets `chosen` again each time it
  // renders, so a change kept only here would be lost.
  private toggle(entityId: string, on: boolean): void {
    const chosen = on ? [...this.chosen, entityId] : this.chosen.filter((id) => id !== entityId);
    this.dispatchEvent(new CustomEvent("cast-choose", { detail: chosen, bubbles: true, composed: true }));
  }

  private playerName(): string {
    return this.targets.find((target) => target.entity_id === this.player)?.name ?? "";
  }

  // The TV shows them in this order: as in the pinned grid, then as ticked.
  private castList(): string[] {
    return this.chosen.filter((id) => this.cameras.some((camera) => camera.entity_id === id));
  }

  private cast(): void {
    const cameras = this.castList();
    const view = dashboardView(location.pathname);
    if (!this.player || !view) return;
    const count = cameras.length === 1 ? "1 camera" : `${cameras.length} cameras`;
    void this.run(startCast(this.hass, this.player, cameras, view), "Casting…", `${this.playerName()} shows ${count}.`);
  }

  private stop(): void {
    if (!this.player) return;
    void this.run(stopCast(this.hass, this.player), "Stopping…", `${this.playerName()} stopped casting.`);
  }

  private async run(action: Promise<unknown>, busyText: string, doneText: string): Promise<void> {
    this.busy = true;
    this.message = busyText;
    try {
      await action;
      this.message = doneText;
    } catch (error) {
      this.message = errorMessage(error);
    } finally {
      this.busy = false;
    }
  }

  override render() {
    const view = dashboardView(location.pathname);
    const player = this.player;
    return html`<div class="backdrop" @click=${() => this.close()}>
      <div class="sheet" role="dialog" aria-label="Cast" @click=${(event: Event) => event.stopPropagation()}>
        <div class="head">
          <span>Cast</span>
          <button class="icon-button" aria-label="Close" @click=${() => this.close()}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        ${this.targets.length > 1
          ? html`<label class="field">
              Cast device
              <select @change=${(event: Event) => (this.player = (event.target as HTMLSelectElement).value)}>
                ${this.targets.map(
                  (target) =>
                    html`<option value=${target.entity_id} ?selected=${target.entity_id === player}>${target.name}</option>`,
                )}
              </select>
            </label>`
          : html`<div class="field">Cast device: ${this.playerName()}</div>`}
        <div class="cameras" role="group" aria-label="Cameras">
          ${this.cameras.map(
            (camera) => html`<label class="camera">
              <input
                type="checkbox"
                .checked=${this.chosen.includes(camera.entity_id)}
                @change=${(event: Event) => this.toggle(camera.entity_id, (event.target as HTMLInputElement).checked)}
              />${camera.name}
            </label>`,
          )}
        </div>
        ${this.message ? html`<div class="message" role="status">${this.message}</div>` : nothing}
        ${view ? nothing : html`<div class="message">Open this card on a dashboard to cast it.</div>`}
        <div class="buttons">
          <button
            class="button"
            ?disabled=${this.busy || !player}
            @click=${() => this.stop()}
          >
            Stop casting
          </button>
          <button
            class="button primary"
            ?disabled=${this.busy || !player || !view || this.castList().length === 0}
            @click=${() => this.cast()}
          >
            Cast
          </button>
        </div>
      </div>
    </div>`;
  }

  static override styles = [
    tokens,
    css`
      .backdrop {
        position: fixed;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        z-index: 10;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.55);
      }
      .sheet {
        display: flex;
        flex-direction: column;
        gap: 14px;
        box-sizing: border-box;
        width: 100%;
        max-width: 420px;
        max-height: 90vh;
        overflow: auto;
        padding: 16px;
        border-radius: var(--ch-radius-main);
        background: var(--ch-bg);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
        font-size: 15px;
      }
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 18px;
        font-weight: 600;
      }
      .icon-button {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: 50%;
        background: var(--ch-surface);
        color: var(--ch-text);
        cursor: pointer;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 6px;
        color: var(--ch-text-secondary);
      }
      select {
        min-height: 44px;
        padding: 0 10px;
        border: 1px solid var(--ch-hairline);
        border-radius: var(--ch-radius-thumb);
        background: var(--ch-surface);
        color: var(--ch-text);
        font: inherit;
      }
      .cameras {
        display: flex;
        flex-direction: column;
      }
      .camera {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 44px;
        cursor: pointer;
      }
      input[type="checkbox"] {
        width: 20px;
        height: 20px;
        margin: 0;
        accent-color: var(--ch-accent);
      }
      .message {
        color: var(--ch-text-secondary);
      }
      .buttons {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
      }
      .button {
        min-height: 44px;
        padding: 0 18px;
        border: 1px solid var(--ch-hairline);
        border-radius: 999px;
        background: var(--ch-surface);
        color: var(--ch-text);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
        touch-action: manipulation;
      }
      .button.primary {
        border-color: transparent;
        background: var(--ch-accent);
        color: #fff;
      }
      .button:disabled {
        opacity: 0.45;
        cursor: default;
      }
    `,
  ];
}

customElements.define("camera-hub-cast-dialog", CastDialog);
