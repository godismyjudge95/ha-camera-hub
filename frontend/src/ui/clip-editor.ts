import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import { getRecordingSegments } from "../api/frigate";
import {
  type ClipEdge,
  type ClipLimit,
  type ClipRange,
  type ClipState,
  IDLE,
  MAX_CLIP_SECONDS,
  MIN_CLIP_SECONDS,
  NUDGE_SECONDS,
  RECORDING_DELAY_SECONDS,
  duration,
  gaps,
  lengthLabel,
  readyIn,
} from "../clip";
import { defineElement } from "../define";
import { errorMessage } from "../errors";
import type { HomeAssistant, HubCamera } from "../ha-types";
import { tokens } from "../styles";

// What the user does in the editor; the card changes the clip.
export type ClipEdit =
  | { action: "nudge"; edge: ClipEdge; seconds: number }
  | { action: "preview" }
  | { action: "save" }
  | { action: "cancel" };

// A change of the range loads the recorded parts after this pause, so a
// row of nudges asks once.
const GAPS_DELAY_MS = 400;

function clock(time: number): string {
  return new Date(time * 1000).toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" });
}

const LIMITS: Record<ClipLimit, string> = {
  shortest: `A clip is ${MIN_CLIP_SECONDS} s at least.`,
  longest: `A clip is ${MAX_CLIP_SECONDS / 60} min at most.`,
  latest: `Frigate writes the recording ${RECORDING_DELAY_SECONDS} s behind live; the clip ends there.`,
};

// The clip editor: the times of the clip, buttons that move its Start and
// End by a few seconds, Preview, Save and Cancel. The timeline under it
// has the clip's handles. It says which parts of the clip have no
// recording, as Frigate lists its segments.
export class ClipEditor extends LitElement {
  static override properties = {
    hass: { attribute: false },
    camera: { attribute: false },
    clip: { attribute: false },
    now: { attribute: false },
    playable: { attribute: false },
    missing: { state: true },
  };

  declare hass: HomeAssistant;
  declare camera: HubCamera;
  declare clip: ClipState;
  declare now: number;
  // This device plays the camera's recordings (false: stills only).
  declare playable: boolean;
  // The parts of the range without recording, or why they did not load.
  declare missing: { range: ClipRange; gaps: ClipRange[] } | { range: ClipRange; error: string } | undefined;

  private gapsTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    super();
    this.clip = IDLE;
    this.now = Date.now() / 1000;
    this.playable = true;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.gapsTimer);
  }

  override updated(changed: PropertyValues<this>): void {
    const range = this.range();
    if (!range || !changed.has("clip") || this.clip.phase === "finalizing") return;
    if (this.missing && this.missing.range.start === range.start && this.missing.range.end === range.end) return;
    clearTimeout(this.gapsTimer);
    this.gapsTimer = setTimeout(() => void this.loadGaps(range), GAPS_DELAY_MS);
  }

  private range(): ClipRange | undefined {
    return this.clip.phase === "idle" || this.clip.phase === "recording" ? undefined : this.clip.range;
  }

  private async loadGaps(range: ClipRange): Promise<void> {
    const camera = this.camera;
    try {
      const segments = await getRecordingSegments(
        this.hass,
        camera.instance_id,
        camera.frigate_name,
        range.start,
        range.end,
      );
      if (camera === this.camera) this.missing = { range, gaps: gaps(range, segments) };
    } catch (error) {
      if (camera === this.camera) this.missing = { range, error: errorMessage(error) };
    }
  }

  private send(edit: ClipEdit): void {
    this.dispatchEvent(new CustomEvent("clip-edit", { detail: edit, bubbles: true, composed: true }));
  }

  private nudgeButtons(edge: ClipEdge, label: string, disabled: boolean) {
    return html`<div class="nudges" role="group" aria-label=${label}>
      <span class="nudge-label">${label}</span>
      <button ?disabled=${disabled} @click=${() => this.send({ action: "nudge", edge, seconds: -NUDGE_SECONDS })}>
        −${NUDGE_SECONDS} s
      </button>
      <button ?disabled=${disabled} @click=${() => this.send({ action: "nudge", edge, seconds: NUDGE_SECONDS })}>
        +${NUDGE_SECONDS} s
      </button>
    </div>`;
  }

  // What the user must know about the range: why it stopped, what has no
  // recording, why it was not saved, or that it was saved.
  private note(range: ClipRange) {
    const clip = this.clip;
    if (clip.phase === "failed") return html`<p class="note problem" role="alert">${clip.message}</p>`;
    if (clip.phase === "saved") return html`<p class="note done" role="status">${clip.message}</p>`;
    const notes: string[] = [];
    if ((clip.phase === "editing" || clip.phase === "finalizing") && clip.limit) notes.push(LIMITS[clip.limit]);
    const missing = this.missing;
    if (missing && missing.range.start === range.start && missing.range.end === range.end) {
      if ("error" in missing) notes.push(`Could not check the recording: ${missing.error}`);
      else if (missing.gaps.length === 1 && duration(missing.gaps[0]) >= duration(range) - 2) {
        notes.push("Frigate has no recording in this range. Move the handles to recorded time.");
      } else if (missing.gaps.length > 0) {
        const list = missing.gaps.map((gap) => `${clock(gap.start)}–${clock(gap.end)}`).join(", ");
        notes.push(`No recording ${list}. The clip saves the recorded part.`);
      }
    }
    if (notes.length === 0) {
      return html`<p class="note">Drag the handles on the timeline, or move them by 5 s here.</p>`;
    }
    return html`${notes.map((text) => html`<p class="note warning">${text}</p>`)}`;
  }

  override render() {
    const clip = this.clip;
    if (clip.phase === "finalizing") {
      const left = readyIn(clip, this.now) ?? 0;
      const done = 1 - left / RECORDING_DELAY_SECONDS;
      return html`<section class="editor" aria-label="Clip">
        <div class="head">
          <span class="title">Clip of ${lengthLabel(duration(clip.range))}</span>
          <span class="times">${clock(clip.range.start)} – ${clock(clip.range.end)}</span>
        </div>
        <p class="note" role="status">Frigate is writing the last seconds. The clip opens here in ${left} s.</p>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(done * 100)}>
          <span style="width: ${Math.min(100, Math.max(0, done * 100))}%"></span>
        </div>
        <div class="actions">
          <button class="secondary" @click=${() => this.send({ action: "cancel" })}>Cancel</button>
        </div>
      </section>`;
    }
    const range = this.range();
    if (!range) return nothing;
    const saving = clip.phase === "saving";
    const saved = clip.phase === "saved";
    return html`<section class="editor" aria-label="Clip">
      <div class="head">
        <span class="times">
          <span>Start <b>${clock(range.start)}</b></span>
          <span>End <b>${clock(range.end)}</b></span>
          <span class="length">${lengthLabel(duration(range))}</span>
        </span>
      </div>
      ${saved
        ? nothing
        : html`<div class="nudge-row">
            ${this.nudgeButtons("start", "Start", saving)} ${this.nudgeButtons("end", "End", saving)}
          </div>`}
      ${this.note(range)}
      <div class="actions">
        ${saved
          ? html`<button class="primary" @click=${() => this.send({ action: "cancel" })}>Done</button>`
          : html`
              <button class="secondary" ?disabled=${saving} @click=${() => this.send({ action: "cancel" })}>
                Cancel
              </button>
              ${this.playable
                ? html`<button class="secondary" ?disabled=${saving} @click=${() => this.send({ action: "preview" })}>
                    <ha-icon icon="mdi:play"></ha-icon>Preview
                  </button>`
                : nothing}
              <button class="primary" ?disabled=${saving} @click=${() => this.send({ action: "save" })}>
                ${saving
                  ? html`<span class="spinner"></span>Saving…`
                  : html`<ha-icon icon="mdi:download"></ha-icon>${clip.phase === "failed" ? "Try again" : "Save"}`}
              </button>
            `}
      </div>
    </section>`;
  }

  static override styles = [
    tokens,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }
      .editor {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 12px;
        border-radius: var(--ch-radius-tile);
        background: var(--ch-surface);
        box-shadow: inset 0 0 0 1px rgba(255, 176, 32, 0.5);
      }
      .head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 12px;
      }
      .title {
        font-weight: 700;
      }
      .times {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 12px;
        font-size: 14px;
        color: var(--ch-text-secondary);
        font-variant-numeric: tabular-nums;
      }
      .times b {
        color: var(--ch-text);
      }
      .length {
        color: var(--ch-amber);
        font-weight: 700;
      }
      .nudge-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 16px;
      }
      .nudges {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .nudge-label {
        min-width: 36px;
        font-size: 13px;
        color: var(--ch-text-secondary);
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 40px;
        min-width: 56px;
        padding: 0 12px;
        border: 1px solid var(--ch-hairline);
        border-radius: 999px;
        background: var(--ch-surface-raised);
        color: var(--ch-text);
        font: inherit;
        font-size: 13px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        touch-action: manipulation;
        --mdc-icon-size: 18px;
      }
      button:disabled {
        opacity: 0.5;
        cursor: default;
      }
      /* A phone: both handles' buttons in one row. */
      @container (max-width: 420px) {
        .nudge-row {
          gap: 8px 12px;
        }
        .nudges {
          gap: 4px;
        }
        .nudge-label {
          min-width: 0;
        }
        .nudges button {
          min-width: 48px;
          padding: 0 8px;
        }
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
      .primary {
        border-color: var(--ch-accent);
        background: var(--ch-accent);
        color: #fff;
      }
      .note {
        margin: 0;
        font-size: 13px;
        color: var(--ch-text-secondary);
      }
      .note.warning {
        color: var(--ch-amber);
      }
      .note.problem {
        color: var(--ch-red);
      }
      .note.done {
        color: var(--ch-text);
      }
      .progress {
        height: 4px;
        border-radius: 2px;
        background: var(--ch-hairline);
        overflow: hidden;
      }
      .progress span {
        display: block;
        height: 100%;
        background: var(--ch-amber);
        transition: width 1s linear;
      }
      .spinner {
        width: 12px;
        height: 12px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-top-color: #fff;
        border-radius: 50%;
        animation: ch-spin 0.9s linear infinite;
      }
      @keyframes ch-spin {
        to {
          transform: rotate(360deg);
        }
      }
    `,
  ];
}

defineElement("camera-hub-clip-editor", ClipEditor);
