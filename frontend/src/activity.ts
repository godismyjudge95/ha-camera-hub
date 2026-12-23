// Feedback for work that the user starts: saving, PTZ, pausing alerts,
// casting. Each card keeps one ActivityStore and shows its activities as
// toasts. A component reports its work with `track`, which sends an event
// that the card catches, so no component needs the card.

import { errorMessage } from "./errors";
import { logger } from "./log";

const log = logger("activity");

export type ActivityState = "running" | "succeeded" | "failed";

export interface Activity {
  id: number;
  // What runs ("Saving the clip"), or what failed ("The clip was not saved").
  label: string;
  state: ActivityState;
  // Progress text while it runs ("2.1 MB of 5 MB"), or the error message.
  detail?: string;
  // 0 to 1, when the size of the work is known.
  progress?: number;
}

export interface Progress {
  fraction?: number;
  detail?: string;
}

export interface ActivityHandle {
  progress(progress: Progress): void;
  // Without a message, the activity goes away without a toast.
  succeed(message?: string): void;
  fail(label: string, error: unknown): void;
}

// Work that ends this fast shows no running toast, so it does not flicker.
export const SHOW_DELAY_MS = 300;
export const SUCCESS_MS = 3000;
export const FAILURE_MS = 12_000;

export interface Timers {
  set(callback: () => void, ms: number): unknown;
  clear(timer: unknown): void;
}

const realTimers: Timers = {
  set: (callback, ms) => setTimeout(callback, ms),
  clear: (timer) => clearTimeout(timer as ReturnType<typeof setTimeout>),
};

interface Entry {
  activity: Activity;
  shown: boolean;
  timer?: unknown;
}

export class ActivityStore {
  private readonly entries = new Map<number, Entry>();
  private nextId = 1;

  constructor(
    private readonly onChange: () => void,
    private readonly timers: Timers = realTimers,
  ) {}

  // The activities to show, oldest first.
  get visible(): Activity[] {
    return [...this.entries.values()].filter((entry) => entry.shown).map((entry) => entry.activity);
  }

  start(label: string): ActivityHandle {
    const id = this.nextId++;
    const entry: Entry = { activity: { id, label, state: "running" }, shown: false };
    entry.timer = this.timers.set(() => this.show(id), SHOW_DELAY_MS);
    this.entries.set(id, entry);
    return {
      progress: (progress) => this.update(id, (activity) => ({ ...activity, ...this.progressOf(progress) })),
      succeed: (message) => {
        if (message === undefined) this.dismiss(id);
        else this.finish(id, { label: message, state: "succeeded" }, SUCCESS_MS);
      },
      fail: (label, error) => this.finish(id, { label, state: "failed", detail: errorMessage(error) }, FAILURE_MS),
    };
  }

  dismiss(id: number): void {
    const entry = this.entries.get(id);
    if (!entry) return;
    this.timers.clear(entry.timer);
    this.entries.delete(id);
    if (entry.shown) this.onChange();
  }

  clear(): void {
    for (const id of [...this.entries.keys()]) this.dismiss(id);
  }

  private progressOf({ fraction, detail }: Progress): Partial<Activity> {
    return { progress: fraction === undefined ? undefined : Math.min(1, Math.max(0, fraction)), detail };
  }

  private show(id: number): void {
    const entry = this.entries.get(id);
    if (!entry || entry.shown) return;
    entry.shown = true;
    this.onChange();
  }

  private update(id: number, change: (activity: Activity) => Activity): void {
    const entry = this.entries.get(id);
    if (!entry || entry.activity.state !== "running") return;
    entry.activity = change(entry.activity);
    if (entry.shown) this.onChange();
  }

  private finish(id: number, result: Pick<Activity, "label" | "state" | "detail">, ms: number): void {
    const entry = this.entries.get(id);
    if (!entry || entry.activity.state !== "running") return;
    this.timers.clear(entry.timer);
    entry.activity = { id, ...result };
    entry.shown = true;
    entry.timer = this.timers.set(() => this.dismiss(id), ms);
    this.onChange();
  }
}

// --- Reporting from a component ------------------------------------------------

export const ACTIVITY_EVENT = "camera-hub-activity";

// The card puts its handle in the request while the event is dispatched.
export interface ActivityRequest {
  label: string;
  handle?: ActivityHandle;
}

const NO_HANDLE: ActivityHandle = { progress() {}, succeed() {}, fail() {} };

export function startActivity(source: EventTarget, label: string): ActivityHandle {
  const request: ActivityRequest = { label };
  source.dispatchEvent(new CustomEvent(ACTIVITY_EVENT, { detail: request, bubbles: true, composed: true }));
  return request.handle ?? NO_HANDLE;
}

export interface TrackOptions<T> {
  // Shown while it runs: "Saving the clip".
  label: string;
  // Shown when it fails, with the error message: "The clip was not saved".
  failure: string;
  // Shown when it is done; without one the toast goes away.
  success?: string | ((value: T) => string | undefined);
}

// Runs the work that a tap starts and shows it on the card: a spinner while
// it runs, then the result. A function runs at once, in the same task, so
// it keeps the tap's user activation (fullscreen, share). The promise never
// rejects: it gives undefined when the work failed, which the card shows
// and the log records.
export async function track<T>(
  source: EventTarget,
  options: TrackOptions<T>,
  work: Promise<T> | ((report: (progress: Progress) => void) => Promise<T>),
): Promise<T | undefined> {
  const handle = startActivity(source, options.label);
  try {
    const value = await (typeof work === "function" ? work((progress) => handle.progress(progress)) : work);
    const success = typeof options.success === "function" ? options.success(value) : options.success;
    handle.succeed(success);
    return value;
  } catch (error) {
    log.warn(`${options.failure}: ${errorMessage(error)}`);
    handle.fail(options.failure, error);
    return undefined;
  }
}
