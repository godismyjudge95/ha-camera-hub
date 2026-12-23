import { getReviews, subscribeReviews } from "./api/frigate";
import type { HomeAssistant } from "./ha-types";
import { type Review, upsertReview } from "./reviews";
import { errorMessage } from "./errors";
import { logger } from "./log";

const log = logger("alerts");

const HOURS = 24;
const LIMIT = 60;

// The recent Frigate alerts of the hub's cameras, shared by the alert list
// and the rewind timeline. It loads the last day once and then follows
// Frigate's review messages.
export class ReviewStore {
  reviews: Review[] = [];
  error: string | undefined;
  // The last day's alerts are loading.
  loading = false;
  readonly hours = HOURS;

  private readonly listeners = new Set<() => void>();
  private unsubscribe?: Promise<() => Promise<void>>;
  private load?: () => void;

  start(hass: HomeAssistant, instanceId: string, cameras: string[]): void {
    if (this.unsubscribe) return;
    const wanted = new Set(cameras);
    // Subscribe first, so no review that starts during the load is missed.
    this.unsubscribe = subscribeReviews(hass, instanceId, (message) => {
      if (message.after.severity !== "alert" || !wanted.has(message.after.camera)) return;
      this.reviews = upsertReview(this.reviews, message.after, LIMIT);
      this.notify();
    });
    this.load = () => {
      this.loading = true;
      const after = Math.floor(Date.now() / 1000) - HOURS * 3600;
      getReviews(hass, instanceId, cameras, after, LIMIT).then(
        (loaded) => {
          let reviews = this.reviews;
          for (const review of loaded) reviews = upsertReview(reviews, review, LIMIT);
          this.reviews = reviews;
          this.error = undefined;
          this.loading = false;
          this.notify();
        },
        (error) => {
          this.error = errorMessage(error);
          this.loading = false;
          log.warn(`The recent alerts did not load: ${this.error}`);
          this.notify();
        },
      );
    };
    this.load();
  }

  // Loads the last day again after a failed load.
  retry(): void {
    if (!this.load || !this.error) return;
    this.error = undefined;
    this.load();
    this.notify();
  }

  stop(): void {
    void this.unsubscribe?.then((unsubscribe) => unsubscribe()).catch(() => undefined);
    this.unsubscribe = undefined;
    this.load = undefined;
  }

  onChange(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    for (const listener of this.listeners) listener();
  }
}
