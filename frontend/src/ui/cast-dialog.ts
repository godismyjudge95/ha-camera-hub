import { LitElement, css, html, nothing } from "lit";
import { live } from "lit/directives/live.js";

import { type CastChoice, dashboardView, liveCamera, startCast, stopCast, updateCast } from "../api/cast";
import { track } from "../activity";
import type { CastTarget, HomeAssistant, HubCamera } from "../ha-types";
import { tokens } from "../styles";
import { defineElement } from "../define";

// Picks the cameras to show on a TV, and the one of them that plays live,
// and casts this dashboard view to it. The TV then shows only those cameras
// (see cast-screen.ts). A TV that casts already gets the new choice without
// a new cast.
export class CastDialog extends LitElement {
  static override properties = {
    hass: { attribute: false },
    cameras: { attribute: false },
    targets: { attribute: false },
    casting: { attribute: false },
    chosen: { attribute: false },
    loading: { attribute: false },
    player: { state: true },
    busy: { state: true },
  };

  declare hass: HomeAssistant;
  declare cameras: HubCamera[];
  declare targets: CastTarget[];
  // The Cast devices that show a Home Assistant dashboard now.
  declare casting: string[];
  // The ticked cameras (entity ids), in the order the TV shows them, and
  // the live one.
  declare chosen: CastChoice;
  // The card still reads the cameras of the TV that casts.
  declare loading: boolean;
  // The Cast device (entity id).
  declare player: string | undefined;
  // A cast, an update or a stop runs; the card shows its result.
  declare busy: boolean;

  constructor() {
    super();
    this.cameras = [];
    this.targets = [];
    this.casting = [];
    this.chosen = { cameras: [], live: null };
    this.busy = false;
    this.loading = false;
  }

  // First the Cast device that casts now, so it can be stopped or changed.
  override willUpdate(): void {
    if (!this.targets.some((target) => target.entity_id === this.player)) {
      this.player = this.casting[0] ?? this.targets[0]?.entity_id;
    }
  }

  private close(): void {
    this.dispatchEvent(new CustomEvent("cast-close", { bubbles: true, composed: true }));
  }

  // The card keeps the choice: it sets `chosen` again each time it renders,
  // so a change kept only here would be lost.
  private choose(chosen: CastChoice): void {
    this.dispatchEvent(new CustomEvent("cast-choose", { detail: chosen, bubbles: true, composed: true }));
  }

  private toggle(entityId: string, on: boolean): void {
    const { cameras, live } = this.chosen;
    this.choose({ cameras: on ? [...cameras, entityId] : cameras.filter((id) => id !== entityId), live });
  }

  private playerName(): string {
    return this.targets.find((target) => target.entity_id === this.player)?.name ?? "";
  }

  // The TV shows them in this order: as in the pinned grid, then as ticked.
  private castChoice(): CastChoice {
    const cameras = this.chosen.cameras.filter((id) => this.cameras.some((camera) => camera.entity_id === id));
    return { cameras, live: liveCamera({ cameras, live: this.chosen.live }) };
  }

  private playerCasting(): boolean {
    return this.player !== undefined && this.casting.includes(this.player);
  }

  private cast(): void {
    const choice = this.castChoice();
    const view = dashboardView(location.pathname);
    if (!this.player) return;
    let action;
    if (this.playerCasting()) action = updateCast(this.hass, this.player, choice);
    else if (view) action = startCast(this.hass, this.player, choice, view);
    else return;
    const count = choice.cameras.length === 1 ? "1 camera" : `${choice.cameras.length} cameras`;
    void this.run(action, {
      label: `Casting to ${this.playerName()}`,
      success: `${this.playerName()} shows ${count}`,
      failure: `${this.playerName()} did not start casting`,
    });
  }

  private stop(): void {
    if (!this.player) return;
    void this.run(stopCast(this.hass, this.player), {
      label: `Stopping ${this.playerName()}`,
      success: `${this.playerName()} stopped casting`,
      failure: `${this.playerName()} did not stop casting`,
    });
  }

  private async run(action: Promise<unknown>, text: { label: string; success: string; failure: string }): Promise<void> {
    this.busy = true;
    await track(this, text, action);
    this.busy = false;
  }

  override render() {
    const view = dashboardView(location.pathname);
    const player = this.player;
    const playerCasting = this.playerCasting();
    // The boxes show the card's choice, also after a click that the card
    // has not taken yet (live()).
    const liveId = this.castChoice().live;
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
        ${playerCasting ? html`<div class="message">${this.playerName()} is casting now.</div>` : nothing}
        <div class="cameras" role="group" aria-label="Cameras">
          ${this.cameras.map((camera) => {
            const ticked = this.chosen.cameras.includes(camera.entity_id);
            return html`<div class="camera">
              <label class="tick">
                <input
                  type="checkbox"
                  .checked=${live(ticked)}
                  @change=${(event: Event) => this.toggle(camera.entity_id, (event.target as HTMLInputElement).checked)}
                />${camera.name}
              </label>
              ${ticked
                ? html`<label class="live">
                    <input
                      type="radio"
                      name="live"
                      aria-label="Live: ${camera.name}"
                      .checked=${live(camera.entity_id === liveId)}
                      @change=${() => this.choose({ ...this.chosen, live: camera.entity_id })}
                    />Live
                  </label>`
                : nothing}
            </div>`;
          })}
        </div>
        ${view ? nothing : html`<div class="message">Open this card on a dashboard to cast it.</div>`}
        <div class="buttons">
          <button
            class="button"
            ?disabled=${this.busy || this.loading || !playerCasting}
            @click=${() => this.stop()}
          >
            Stop casting
          </button>
          <button
            class="button primary"
            ?disabled=${this.busy || this.loading || !player || (!view && !playerCasting) || this.castChoice().cameras.length === 0}
            @click=${() => this.cast()}
          >
            ${playerCasting ? "Update TV" : "Cast"}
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
        justify-content: space-between;
        min-height: 44px;
      }
      .tick,
      .live {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 44px;
        cursor: pointer;
      }
      .tick {
        flex: 1;
      }
      .live {
        gap: 8px;
        color: var(--ch-text-secondary);
      }
      input[type="checkbox"],
      input[type="radio"] {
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

defineElement("camera-hub-cast-dialog", CastDialog);
