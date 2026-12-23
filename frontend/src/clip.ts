// A clip of a camera's recording that the user records, trims and saves.
// Each camera has its own clip state, so a camera change keeps a clip that
// is not saved yet. Times are epoch seconds.
//
// idle ── record ──▶ recording ── stop (or the longest clip) ──▶ finalizing
//   ▲                                                               │ Frigate
//   │                                                               ▼ wrote it
//   ├──────────── cancel ──────────────────────────────────────── editing ◀── open (playback)
//   │                                                              │  ▲
//   │                                                         save │  │ try again
//   │                                                              ▼  │
//   └─── done ◀── saved ◀──────────────── saving ──────────────▶ failed

export interface ClipRange {
  start: number;
  end: number;
}

// Frigate writes its recording segments with a short delay: a clip can end
// this far before now at the latest.
export const RECORDING_DELAY_SECONDS = 15;
// Frigate cuts a clip without a new encode, from the keyframe before the
// start; a shorter clip has little more than one keyframe.
export const MIN_CLIP_SECONDS = 5;
// A longer clip is too large to save on a phone or the wall tablet. A
// recording stops by itself at this length, so it can be saved whole.
export const MAX_CLIP_SECONDS = 15 * 60;
// A running recording warns this long before it stops by itself.
export const STOP_WARNING_SECONDS = 60;
// One tap of a nudge button moves a handle this far.
export const NUDGE_SECONDS = 5;
// A clip opened from playback: some time before the play position, for what
// led up to it, and more after it. The user usually pauses or opens the
// clip at the moment they want, or just after it starts.
const BEFORE_POSITION_SECONDS = 10;
const AFTER_POSITION_SECONDS = 20;

// Why a handle stopped where it is.
export type ClipLimit = "shortest" | "longest" | "latest";

export type ClipState =
  | { phase: "idle" }
  | { phase: "recording"; start: number }
  | { phase: "finalizing"; range: ClipRange; readyAt: number; limit?: ClipLimit }
  | { phase: "editing"; range: ClipRange; limit?: ClipLimit }
  | { phase: "saving"; range: ClipRange }
  | { phase: "saved"; range: ClipRange; message: string }
  | { phase: "failed"; range: ClipRange; message: string };

export const IDLE: ClipState = { phase: "idle" };

export type ClipEdge = "start" | "end";

// The clip has a range that is not saved: a camera change or a new
// recording must not drop it.
export function hasDraft(state: ClipState): boolean {
  return state.phase !== "idle" && state.phase !== "recording" && state.phase !== "saved";
}

// The range the editor shows, if any.
export function rangeOf(state: ClipState, now: number): ClipRange | undefined {
  if (state.phase === "idle") return undefined;
  if (state.phase === "recording") return { start: state.start, end: now };
  return state.range;
}

export function duration(range: ClipRange): number {
  return range.end - range.start;
}

// Starts a recording. A clip that is not saved stays: the user saves or
// cancels it first.
export function record(state: ClipState, now: number): ClipState {
  if (state.phase !== "idle" && state.phase !== "saved") return state;
  return { phase: "recording", start: now };
}

// Stops a recording. Frigate writes the last seconds before the clip can
// be checked.
export function stop(state: ClipState, now: number): ClipState {
  if (state.phase !== "recording") return state;
  let range = { start: state.start, end: Math.min(now, state.start + MAX_CLIP_SECONDS) };
  let limit: ClipLimit | undefined = range.end < now ? "longest" : undefined;
  if (duration(range) < MIN_CLIP_SECONDS) {
    range = { start: range.end - MIN_CLIP_SECONDS, end: range.end };
    limit = "shortest";
  }
  return { phase: "finalizing", range, readyAt: range.end + RECORDING_DELAY_SECONDS, limit };
}

// The clock moved on: a recording at the longest length stops, and a
// finished one opens in the editor when Frigate has written it.
export function tick(state: ClipState, now: number): ClipState {
  if (state.phase === "recording" && now - state.start >= MAX_CLIP_SECONDS) return stop(state, now);
  if (state.phase === "finalizing" && now >= state.readyAt) {
    return { phase: "editing", range: state.range, limit: state.limit };
  }
  return state;
}

// Seconds until a running recording stops by itself, in its last minute.
export function stopsIn(state: ClipState, now: number): number | undefined {
  if (state.phase !== "recording") return undefined;
  const left = state.start + MAX_CLIP_SECONDS - now;
  return left <= STOP_WARNING_SECONDS ? Math.max(0, Math.ceil(left)) : undefined;
}

// Seconds until a stopped recording can be checked.
export function readyIn(state: ClipState, now: number): number | undefined {
  return state.phase === "finalizing" ? Math.max(0, Math.ceil(state.readyAt - now)) : undefined;
}

// The latest time a clip can end at `now`.
export function latestEnd(now: number): number {
  return now - RECORDING_DELAY_SECONDS;
}

// Opens the editor around the play position. A clip that is not saved
// stays as it is.
export function openAt(state: ClipState, time: number, now: number): ClipState {
  if (state.phase !== "idle" && state.phase !== "saved") return state;
  const latest = latestEnd(now);
  const end = Math.min(latest, time + AFTER_POSITION_SECONDS);
  const start = Math.min(time - BEFORE_POSITION_SECONDS, end - MIN_CLIP_SECONDS);
  return { phase: "editing", range: { start, end }, limit: end < time + AFTER_POSITION_SECONDS ? "latest" : undefined };
}

// Opens the editor with a given range: an alert's clip.
export function openRange(range: ClipRange): ClipState {
  return { phase: "editing", range };
}

// Moves one handle to `time`. The other handle stays; the clip keeps its
// shortest and longest length and ends before `latest`.
export function moveEdge(state: ClipState, edge: ClipEdge, time: number, latest: number): ClipState {
  if (state.phase !== "editing" && state.phase !== "failed") return state;
  const { start, end } = state.range;
  let limit: ClipLimit | undefined;
  const between = (value: number, low: number, high: number, lowLimit: ClipLimit, highLimit: ClipLimit) => {
    if (value < low) {
      limit = lowLimit;
      return low;
    }
    if (value > high) {
      limit = highLimit;
      return high;
    }
    return value;
  };
  const range =
    edge === "start"
      ? { start: between(time, end - MAX_CLIP_SECONDS, end - MIN_CLIP_SECONDS, "longest", "shortest"), end }
      : {
          start,
          end: between(
            time,
            start + MIN_CLIP_SECONDS,
            Math.min(start + MAX_CLIP_SECONDS, latest),
            "shortest",
            start + MAX_CLIP_SECONDS <= latest ? "longest" : "latest",
          ),
        };
  return { phase: "editing", range, limit };
}

export function nudge(state: ClipState, edge: ClipEdge, seconds: number, latest: number): ClipState {
  if (state.phase !== "editing" && state.phase !== "failed") return state;
  return moveEdge(state, edge, state.range[edge] + seconds, latest);
}

export function save(state: ClipState): ClipState {
  if (state.phase !== "editing" && state.phase !== "failed") return state;
  return { phase: "saving", range: state.range };
}

// `range`: the part that was saved (the recorded part of the clip).
export function saved(state: ClipState, range: ClipRange, message: string): ClipState {
  return state.phase === "saving" ? { phase: "saved", range, message } : state;
}

export function saveFailed(state: ClipState, message: string): ClipState {
  return state.phase === "saving" ? { phase: "failed", range: state.range, message } : state;
}

// --- Recorded time -------------------------------------------------------------

// Frigate's recording segments are about 10 s long and follow each other
// closely; a shorter break between two is no gap.
const GAP_SECONDS = 2;

// The recorded spans in `range`, joined where they follow each other.
export function recordedSpans(range: ClipRange, segments: ClipRange[]): ClipRange[] {
  const spans: ClipRange[] = [];
  for (const segment of [...segments].sort((a, b) => a.start - b.start)) {
    const start = Math.max(range.start, segment.start);
    const end = Math.min(range.end, segment.end);
    if (end <= start) continue;
    const last = spans.at(-1);
    if (last && start - last.end <= GAP_SECONDS) last.end = Math.max(last.end, end);
    else spans.push({ start, end });
  }
  return spans;
}

// The parts of `range` without recording.
export function gaps(range: ClipRange, segments: ClipRange[]): ClipRange[] {
  const result: ClipRange[] = [];
  let from = range.start;
  for (const span of recordedSpans(range, segments)) {
    if (span.start - from > GAP_SECONDS) result.push({ start: from, end: span.start });
    from = span.end;
  }
  if (range.end - from > GAP_SECONDS) result.push({ start: from, end: range.end });
  return result;
}

// The part of `range` from its first to its last recorded second, or none
// when Frigate has no recording in it.
export function recordedPart(range: ClipRange, segments: ClipRange[]): ClipRange | undefined {
  const spans = recordedSpans(range, segments);
  if (spans.length === 0) return undefined;
  return { start: spans[0].start, end: spans.at(-1)!.end };
}

// --- Per camera ------------------------------------------------------------------

// The clip state of each camera.
export class ClipDrafts {
  private readonly states = new Map<string, ClipState>();

  constructor(private readonly onChange: () => void) {}

  get(camera: string): ClipState {
    return this.states.get(camera) ?? IDLE;
  }

  set(camera: string, state: ClipState): void {
    if (state === this.get(camera)) return;
    if (state.phase === "idle") this.states.delete(camera);
    else this.states.set(camera, state);
    this.onChange();
  }

  update(camera: string, change: (state: ClipState) => ClipState): ClipState {
    const next = change(this.get(camera));
    this.set(camera, next);
    return next;
  }

  // Cameras with a recording that runs or waits for Frigate: the clock
  // must tick for them.
  get ticking(): boolean {
    return [...this.states.values()].some((state) => state.phase === "recording" || state.phase === "finalizing");
  }

  // Applies `tick` to every camera; gives the cameras whose clip opened in
  // the editor.
  tick(now: number): string[] {
    const opened: string[] = [];
    for (const [camera, state] of [...this.states]) {
      const next = tick(state, now);
      if (next === state) continue;
      this.states.set(camera, next);
      if (next.phase === "editing") opened.push(camera);
    }
    this.onChange();
    return opened;
  }
}

// "1:30", "12:05".
export function lengthLabel(seconds: number): string {
  const whole = Math.max(0, Math.round(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}
