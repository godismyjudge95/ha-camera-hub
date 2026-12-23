import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import { type PtzInfo, type PtzMove, getPtzInfo, ptzCommand } from "../api/ptz";
import type { HomeAssistant, HubCamera } from "../ha-types";
import { type TrackOptions, track } from "../activity";
import { tokens } from "../styles";
import { defineElement } from "../define";

type PtzAction = "move" | "zoom" | "preset" | "stop";

// The toasts of each command. Arrows and zoom send one command at the
// press and "stop" at the release.
function commandText(action: PtzAction, argument: string): TrackOptions<unknown> {
  switch (action) {
    case "move":
      return { label: "Moving the camera", failure: "The camera did not move" };
    case "zoom":
      return { label: "Zooming the camera", failure: "The camera did not zoom" };
    case "preset":
      return { label: `Going to ${argument}`, failure: `The camera did not go to ${argument}` };
    case "stop":
      return { label: "Stopping the camera", failure: "The camera did not stop" };
  }
}

const ARROWS: Array<{ move: PtzMove; icon: string; label: string }> = [
  { move: "up", icon: "mdi:chevron-up", label: "Tilt up" },
  { move: "left", icon: "mdi:chevron-left", label: "Pan left" },
  { move: "right", icon: "mdi:chevron-right", label: "Pan right" },
  { move: "down", icon: "mdi:chevron-down", label: "Tilt down" },
];

// Pan, tilt, zoom and presets for a camera that Frigate controls over ONVIF.
// The camera moves while an arrow is held and stops on release.
export class PtzPad extends LitElement {
  static override properties = {
    hass: { attribute: false },
    camera: { attribute: false },
    info: { state: true },
    moving: { state: true },
    pending: { state: true },
  };

  declare hass: HomeAssistant;
  declare camera: HubCamera;
  declare info: PtzInfo | undefined;
  declare moving: string | undefined;
  // The buttons whose command Frigate has not answered yet, with the number
  // of commands of each.
  declare pending: ReadonlyMap<string, number>;

  constructor() {
    super();
    this.pending = new Map();
  }

  override willUpdate(changed: PropertyValues<this>): void {
    const previous = changed.get("camera") as HubCamera | undefined;
    if (changed.has("camera") && previous?.entity_id !== this.camera.entity_id) {
      this.info = undefined;
      const camera = this.camera;
      void track(
        this,
        { label: "Reading the camera's controls", failure: "The zoom and the presets did not load" },
        getPtzInfo(this.hass, camera.instance_id, camera.frigate_name),
      ).then((info) => {
        // Without the answer, pan and tilt still work.
        if (camera === this.camera) this.info = info ?? { features: ["pt"], presets: [] };
      });
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.moving) this.stop();
  }

  // The move or zoom command of the press that is held: true when it
  // worked.
  private press?: Promise<boolean>;

  private start(event: PointerEvent, action: "move" | "zoom", argument: string): void {
    event.stopPropagation();
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.moving = `${action}-${argument}`;
    this.press = this.send(action, argument, this.moving);
  }

  // One press shows at most one failure: when the move failed, the camera
  // did not move, and a failed stop adds no second toast.
  private stop(event?: Event): void {
    event?.stopPropagation();
    if (!this.moving) return;
    this.moving = undefined;
    const moved = this.press ?? Promise.resolve(true);
    this.press = undefined;
    const command = ptzCommand(this.hass, this.camera.entity_id, "stop");
    void track(this, commandText("stop", ""), async () => {
      try {
        await command;
      } catch (error) {
        if (await moved) throw error;
      }
    });
  }

  private holdButton(action: "move" | "zoom", argument: string, icon: string, label: string, extra = "") {
    const key = `${action}-${argument}`;
    return html`<button
      class="hold ${extra} ${this.moving === key ? "pressed" : ""} ${this.pending.has(key) ? "busy" : ""}"
      aria-label=${label}
      @pointerdown=${(event: PointerEvent) => this.start(event, action, argument)}
      @pointerup=${(event: Event) => this.stop(event)}
      @pointercancel=${(event: Event) => this.stop(event)}
      @contextmenu=${(event: Event) => event.preventDefault()}
      @click=${(event: Event) => event.stopPropagation()}
    >
      <ha-icon icon=${icon}></ha-icon>
    </button>`;
  }

  private goToPreset(event: Event, preset: string): void {
    event.stopPropagation();
    void this.send("preset", preset, `preset-${preset}`);
  }

  // Gives true when the command worked.
  private send(action: PtzAction, argument = "", key?: string): Promise<boolean> {
    if (key) this.count(key, 1);
    const command = ptzCommand(this.hass, this.camera.entity_id, action, argument).then(() => true);
    return track(this, commandText(action, argument), command).then((done) => {
      if (key) this.count(key, -1);
      return done === true;
    });
  }

  private count(key: string, step: number): void {
    const pending = new Map(this.pending);
    const count = (pending.get(key) ?? 0) + step;
    if (count > 0) pending.set(key, count);
    else pending.delete(key);
    this.pending = pending;
  }

  override render() {
    const zoom = this.info?.features.includes("zoom") ?? false;
    const presets = this.info?.presets ?? [];
    const home = presets.find((preset) => preset.toLowerCase() === "home");
    const others = presets.filter((preset) => preset !== home);
    return html`
      <div class="pad" @pointerdown=${(event: Event) => event.stopPropagation()}>
        <div class="dpad">
          ${ARROWS.map((arrow) => this.holdButton("move", arrow.move, arrow.icon, arrow.label, arrow.move))}
          ${home
            ? html`<button
                class="home ${this.pending.has(`preset-${home}`) ? "busy" : ""}"
                aria-label="Go to the home position"
                @click=${(event: Event) => this.goToPreset(event, home)}
              >
                <ha-icon icon="mdi:home"></ha-icon>
              </button>`
            : nothing}
        </div>
        ${zoom
          ? html`<div class="zoom">
              ${this.holdButton("zoom", "in", "mdi:plus", "Zoom in")}
              ${this.holdButton("zoom", "out", "mdi:minus", "Zoom out")}
            </div>`
          : nothing}
        ${others.length
          ? html`<div class="presets">
              ${others.map(
                (preset) => html`<button class="preset ${this.pending.has(`preset-${preset}`) ? "busy" : ""}" @click=${(event: Event) => this.goToPreset(event, preset)}>
                  <ha-icon icon="mdi:crosshairs-gps"></ha-icon>
                  ${preset}
                </button>`,
              )}
            </div>`
          : nothing}
      </div>
    `;
  }

  static override styles = [
    tokens,
    css`
      :host {
        display: block;
      }
      .pad {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
      }
      .dpad {
        position: relative;
        width: 168px;
        height: 168px;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.45);
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
      }
      .hold {
        display: grid;
        place-items: center;
        width: 56px;
        height: 56px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--ch-text);
        cursor: pointer;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        --mdc-icon-size: 32px;
      }
      .dpad .hold {
        position: absolute;
      }
      .home {
        position: absolute;
        top: 60px;
        left: 60px;
        display: grid;
        place-items: center;
        width: 48px;
        height: 48px;
        border: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.16);
        color: var(--ch-text);
        cursor: pointer;
        touch-action: manipulation;
        --mdc-icon-size: 24px;
      }
      .home:active {
        background: var(--ch-accent);
      }
      .hold.pressed {
        background: var(--ch-accent);
      }
      /* Frigate has not answered the button's command yet. */
      .busy ha-icon {
        animation: ch-busy 0.7s ease-in-out infinite alternate;
      }
      @keyframes ch-busy {
        to {
          opacity: 0.35;
        }
      }
      .up {
        top: 4px;
        left: 56px;
      }
      .down {
        bottom: 4px;
        left: 56px;
      }
      .left {
        left: 4px;
        top: 56px;
      }
      .right {
        right: 4px;
        top: 56px;
      }
      .zoom,
      .presets {
        display: flex;
        gap: 8px;
      }
      .zoom .hold {
        background: rgba(0, 0, 0, 0.45);
      }
      .preset {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 44px;
        padding: 0 14px;
        border: 0;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.45);
        color: var(--ch-text);
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        text-transform: capitalize;
        cursor: pointer;
        --mdc-icon-size: 18px;
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
      }
    `,
  ];
}

defineElement("camera-hub-ptz-pad", PtzPad);
