import { expect, test } from "bun:test";

import {
  ACTIVITY_EVENT,
  type ActivityRequest,
  ActivityStore,
  FAILURE_MS,
  SHOW_DELAY_MS,
  SUCCESS_MS,
  type Timers,
  track,
} from "../src/activity";

// Timers that run only when the test moves the clock.
function manualClock() {
  let now = 0;
  const pending = new Map<number, { at: number; callback: () => void }>();
  let next = 1;
  const timers: Timers = {
    set(callback, ms) {
      const id = next++;
      pending.set(id, { at: now + ms, callback });
      return id;
    },
    clear(id) {
      pending.delete(id as number);
    },
  };
  const advance = (ms: number) => {
    now += ms;
    for (const [id, timer] of [...pending].sort((a, b) => a[1].at - b[1].at)) {
      if (timer.at <= now && pending.has(id)) {
        pending.delete(id);
        timer.callback();
      }
    }
  };
  return { timers, advance };
}

function setup() {
  const clock = manualClock();
  let changes = 0;
  const store = new ActivityStore(() => changes++, clock.timers);
  // A card: it answers the components' requests with its store.
  const card = new EventTarget();
  card.addEventListener(ACTIVITY_EVENT, (event) => {
    const request = (event as CustomEvent<ActivityRequest>).detail;
    request.handle = store.start(request.label);
  });
  return { store, card, advance: clock.advance, changes: () => changes };
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

test("work that ends quickly shows nothing", async () => {
  const { store, card, advance, changes } = setup();
  await track(card, { label: "Moving the camera", failure: "The camera did not move" }, Promise.resolve());
  advance(SHOW_DELAY_MS * 2);
  expect(store.visible).toEqual([]);
  expect(changes()).toBe(0);
});

test("slow work shows as running after the delay, then its success", async () => {
  const { store, card, advance } = setup();
  const work = deferred<string>();
  const result = track(
    card,
    { label: "Downloading the clip", failure: "The clip was not saved", success: () => "The clip is saved" },
    () => work.promise,
  );
  advance(SHOW_DELAY_MS - 1);
  expect(store.visible).toEqual([]);
  advance(1);
  expect(store.visible).toMatchObject([{ label: "Downloading the clip", state: "running" }]);

  work.resolve("downloaded");
  expect(await result).toBe("downloaded");
  expect(store.visible).toMatchObject([{ label: "The clip is saved", state: "succeeded" }]);
  advance(SUCCESS_MS);
  expect(store.visible).toEqual([]);
});

test("progress shows on a running activity", () => {
  const { store, card, advance } = setup();
  void track(card, { label: "Downloading the clip", failure: "Not saved" }, (report) => {
    report({ fraction: 0.4, detail: "2.0 MB of 5.0 MB" });
    return new Promise(() => {});
  });
  advance(SHOW_DELAY_MS);
  expect(store.visible).toMatchObject([{ state: "running", progress: 0.4, detail: "2.0 MB of 5.0 MB" }]);
});

test("a failure shows at once with the error message, and stays until it times out", async () => {
  const { store, card, advance } = setup();
  const result = await track(
    card,
    { label: "Pausing the alerts", failure: "The alerts were not paused" },
    Promise.reject({ code: "sim_error", message: "Home Assistant refused" }),
  );
  expect(result).toBeUndefined();
  expect(store.visible).toMatchObject([
    { label: "The alerts were not paused", state: "failed", detail: "Home Assistant refused" },
  ]);
  advance(SUCCESS_MS);
  expect(store.visible).toHaveLength(1);
  advance(FAILURE_MS);
  expect(store.visible).toEqual([]);
});

test("work that throws at once is a failure too", async () => {
  const { store, card } = setup();
  await track(card, { label: "Going fullscreen", failure: "The card could not go fullscreen" }, () => {
    throw new Error("Not allowed");
  });
  expect(store.visible).toMatchObject([{ state: "failed", detail: "Not allowed" }]);
});

test("a failure closes when the user dismisses it", async () => {
  const { store, card } = setup();
  await track(card, { label: "Moving the camera", failure: "The camera did not move" }, Promise.reject(new Error("x")));
  store.dismiss(store.visible[0].id);
  expect(store.visible).toEqual([]);
});

test("without a card the work still runs and reports nothing", async () => {
  const lonely = new EventTarget();
  expect(await track(lonely, { label: "Saving", failure: "Not saved" }, Promise.resolve(3))).toBe(3);
  expect(await track(lonely, { label: "Saving", failure: "Not saved" }, Promise.reject(new Error("x")))).toBeUndefined();
});
