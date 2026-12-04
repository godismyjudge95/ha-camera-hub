// Short-lived caches of a camera's recording summary and its events per day,
// shared by every timeline on the page. Opening the timeline again, or
// changing back to a camera, then shows at once.

import { getCameraReviews, getRecordingsSummary } from "./api/frigate";
import type { HomeAssistant } from "./ha-types";
import type { Review } from "./reviews";
import type { FrigateRecordingDay } from "./timeline-math";

const SUMMARY_MS = 60_000;
// Today's events still change; older days rarely do (only when Frigate
// removes old recordings).
const TODAY_MS = 30_000;
const PAST_DAY_MS = 10 * 60_000;

interface Entry<T> {
  value: Promise<T>;
  at: number;
}

export class TtlCache<T> {
  private readonly entries = new Map<string, Entry<T>>();

  constructor(private readonly now: () => number = Date.now) {}

  get(key: string, maxAgeMs: number, load: () => Promise<T>): Promise<T> {
    const entry = this.entries.get(key);
    if (entry && this.now() - entry.at < maxAgeMs) return entry.value;
    const value = load();
    this.entries.set(key, { value, at: this.now() });
    // A failed load must not stay in the cache.
    value.catch(() => {
      if (this.entries.get(key)?.value === value) this.entries.delete(key);
    });
    return value;
  }
}

const summaries = new TtlCache<FrigateRecordingDay[]>();
const dayReviews = new TtlCache<Review[]>();

export function cachedRecordingsSummary(
  hass: HomeAssistant,
  instanceId: string,
  camera: string,
): Promise<FrigateRecordingDay[]> {
  return summaries.get(`${instanceId}/${camera}`, SUMMARY_MS, () => getRecordingsSummary(hass, instanceId, camera));
}

// The events of a camera in the day that starts at `dayStart` (epoch
// seconds, local midnight).
export function cachedDayReviews(
  hass: HomeAssistant,
  instanceId: string,
  camera: string,
  dayStart: number,
): Promise<Review[]> {
  const today = Date.now() / 1000 - dayStart < 86_400;
  return dayReviews.get(`${instanceId}/${camera}/${dayStart}`, today ? TODAY_MS : PAST_DAY_MS, () =>
    getCameraReviews(hass, instanceId, camera, dayStart, dayStart + 86_400),
  );
}
