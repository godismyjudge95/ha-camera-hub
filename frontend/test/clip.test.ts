import { describe, expect, test } from "bun:test";

import {
  ClipDrafts,
  IDLE,
  MAX_CLIP_SECONDS,
  MIN_CLIP_SECONDS,
  RECORDING_DELAY_SECONDS,
  type ClipState,
  gaps,
  hasDraft,
  moveEdge,
  nudge,
  openAt,
  record,
  recordedPart,
  save,
  saveFailed,
  saved,
  stop,
  stopsIn,
  tick,
} from "../src/clip";

const T = 1_700_000_000;

describe("recording", () => {
  test("stop waits for Frigate, then opens the editor with the recorded range", () => {
    let clip = record(IDLE, T);
    expect(clip).toEqual({ phase: "recording", start: T });
    clip = stop(clip, T + 90);
    expect(clip).toEqual({ phase: "finalizing", range: { start: T, end: T + 90 }, readyAt: T + 90 + RECORDING_DELAY_SECONDS, limit: undefined });
    expect(tick(clip, T + 100)).toBe(clip);
    expect(tick(clip, T + 90 + RECORDING_DELAY_SECONDS)).toEqual({ phase: "editing", range: { start: T, end: T + 90 }, limit: undefined });
  });

  test("warns in the last minute, then stops by itself at the longest clip", () => {
    const clip = record(IDLE, T);
    expect(stopsIn(clip, T + MAX_CLIP_SECONDS - 61)).toBeUndefined();
    expect(stopsIn(clip, T + MAX_CLIP_SECONDS - 60)).toBe(60);
    expect(stopsIn(clip, T + MAX_CLIP_SECONDS - 0.5)).toBe(1);
    const stopped = tick(clip, T + MAX_CLIP_SECONDS + 1);
    expect(stopped.phase).toBe("finalizing");
    expect(stopped).toMatchObject({ range: { start: T, end: T + MAX_CLIP_SECONDS }, limit: "longest" });
  });

  test("a tap on Stop right after Record gives the shortest clip", () => {
    expect(stop(record(IDLE, T), T + 1)).toMatchObject({ range: { start: T + 1 - MIN_CLIP_SECONDS, end: T + 1 }, limit: "shortest" });
  });

  test("Record while a clip is not saved keeps the clip", () => {
    const editing: ClipState = { phase: "editing", range: { start: T, end: T + 30 } };
    expect(record(editing, T + 100)).toBe(editing);
    const failed: ClipState = { phase: "failed", range: { start: T, end: T + 30 }, message: "No" };
    expect(record(failed, T + 100)).toBe(failed);
    expect(hasDraft(editing)).toBe(true);
    expect(record({ phase: "saved", range: { start: T, end: T + 30 }, message: "Download started" }, T + 100).phase).toBe("recording");
  });
});

describe("per camera", () => {
  test("a camera change keeps the clip of each camera", () => {
    const drafts = new ClipDrafts(() => {});
    drafts.update("camera.nursery", (state) => record(state, T));
    drafts.update("camera.garage", (state) => openAt(state, T - 600, T));
    expect(drafts.get("camera.nursery").phase).toBe("recording");
    expect(drafts.get("camera.garage").phase).toBe("editing");
    expect(drafts.get("camera.porch")).toBe(IDLE);
  });

  test("the clock opens the editor of every camera whose recording Frigate wrote", () => {
    const drafts = new ClipDrafts(() => {});
    drafts.update("camera.nursery", (state) => stop(record(state, T), T + 30));
    expect(drafts.ticking).toBe(true);
    expect(drafts.tick(T + 35)).toEqual([]);
    expect(drafts.tick(T + 30 + RECORDING_DELAY_SECONDS)).toEqual(["camera.nursery"]);
    expect(drafts.ticking).toBe(false);
  });
});

describe("editing", () => {
  const now = T + 3600;
  const latest = now - RECORDING_DELAY_SECONDS;

  test("opens around the play position: 10 s before, 20 s after", () => {
    expect(openAt(IDLE, T, now)).toEqual({ phase: "editing", range: { start: T - 10, end: T + 20 }, limit: undefined });
  });

  test("opened close to live, the clip ends where Frigate has written", () => {
    expect(openAt(IDLE, latest - 5, now)).toEqual({
      phase: "editing",
      range: { start: latest - 15, end: latest },
      limit: "latest",
    });
  });

  test("a handle keeps the shortest and longest clip and stays before live", () => {
    const clip: ClipState = { phase: "editing", range: { start: T, end: T + 60 } };
    expect(moveEdge(clip, "start", T + 58, latest)).toEqual({
      phase: "editing",
      range: { start: T + 60 - MIN_CLIP_SECONDS, end: T + 60 },
      limit: "shortest",
    });
    expect(moveEdge(clip, "start", T - 3600, latest)).toMatchObject({ range: { start: T + 60 - MAX_CLIP_SECONDS }, limit: "longest" });
    expect(moveEdge(clip, "end", now, latest)).toMatchObject({ range: { end: Math.min(T + MAX_CLIP_SECONDS, latest) }, limit: "longest" });
    const late: ClipState = { phase: "editing", range: { start: latest - 30, end: latest - 10 } };
    expect(moveEdge(late, "end", now, latest)).toMatchObject({ range: { end: latest }, limit: "latest" });
    expect(nudge(clip, "end", 5, latest)).toEqual({ phase: "editing", range: { start: T, end: T + 65 }, limit: undefined });
  });

  test("save, then saved or failed; a failed clip can be changed and saved again", () => {
    const clip: ClipState = { phase: "editing", range: { start: T, end: T + 30 } };
    const saving = save(clip);
    expect(saving.phase).toBe("saving");
    expect(moveEdge(saving, "end", T + 40, latest)).toBe(saving);
    expect(saved(saving, { start: T + 2, end: T + 30 }, "Download started")).toEqual({
      phase: "saved",
      range: { start: T + 2, end: T + 30 },
      message: "Download started",
    });
    const failed = saveFailed(saving, "Frigate has no recording");
    expect(failed).toEqual({ phase: "failed", range: clip.range, message: "Frigate has no recording" });
    expect(save(moveEdge(failed, "end", T + 40, latest)).phase).toBe("saving");
  });
});

describe("recorded time", () => {
  const range = { start: T, end: T + 60 };

  test("segments that follow each other leave no gap", () => {
    const segments = [
      { start: T - 5, end: T + 10 },
      { start: T + 10.5, end: T + 20 },
      { start: T + 40, end: T + 70 },
    ];
    expect(gaps(range, segments)).toEqual([{ start: T + 20, end: T + 40 }]);
    expect(recordedPart(range, segments)).toEqual(range);
  });

  test("the recorded part starts and ends where the recording does", () => {
    expect(recordedPart(range, [{ start: T + 12, end: T + 30 }])).toEqual({ start: T + 12, end: T + 30 });
    expect(gaps(range, [{ start: T + 12, end: T + 30 }])).toEqual([
      { start: T, end: T + 12 },
      { start: T + 30, end: T + 60 },
    ]);
  });

  test("a range without recording has no recorded part", () => {
    expect(recordedPart(range, [{ start: T - 100, end: T - 50 }])).toBeUndefined();
    expect(gaps(range, [])).toEqual([range]);
  });
});
