import { describe, expect, test } from "bun:test";

import { chosen, failed, frameShown, previewing, showsStill, stalled, videoAt } from "../src/seek";

const WINDOW_START = 1_700_000_000;
const TAPPED = WINDOW_START + 1214;

describe("Seek", () => {
  test("the tapped time stays while the new video sits at the start of its recording", () => {
    let seek = chosen(TAPPED);
    seek = videoAt(seek, WINDOW_START);
    seek = videoAt(seek, WINDOW_START + 0.2);
    expect(seek).toEqual({ time: TAPPED, phase: "loading" });
    expect(showsStill(seek)).toBe(true);
  });

  test("a frame at the tapped time plays, and the time then follows the video", () => {
    let seek = frameShown(chosen(TAPPED), TAPPED);
    expect(seek).toEqual({ time: TAPPED, phase: "playing" });
    seek = videoAt(seek, TAPPED + 3);
    expect(seek.time).toBe(TAPPED + 3);
    expect(showsStill(seek)).toBe(false);
  });

  test("a frame of an earlier time does not end the loading", () => {
    expect(frameShown(chosen(TAPPED), WINDOW_START)).toEqual({ time: TAPPED, phase: "loading" });
  });

  test("a stall waits and the next frame plays again", () => {
    const waiting = stalled(videoAt(frameShown(chosen(TAPPED), TAPPED), TAPPED + 5));
    expect(waiting).toEqual({ time: TAPPED + 5, phase: "waiting" });
    expect(frameShown(waiting, TAPPED + 5)).toEqual({ time: TAPPED + 5, phase: "playing" });
  });

  test("a device that cannot decode the camera's recordings shows the picture and the message", () => {
    const seek = chosen(TAPPED, "This device cannot play this video format (H.264, 2304×1296)");
    expect(seek.phase).toBe("undecodable");
    expect(showsStill(seek)).toBe(true);
    expect(videoAt(seek, WINDOW_START).time).toBe(TAPPED);
  });

  test("a failure keeps the chosen time", () => {
    expect(failed(chosen(TAPPED), "There is no recording for this time", false)).toEqual({
      time: TAPPED,
      phase: "failed",
      message: "There is no recording for this time",
    });
  });

  test("dragging shows only the picture", () => {
    expect(showsStill(previewing(TAPPED))).toBe(true);
    expect(videoAt(previewing(TAPPED), WINDOW_START).time).toBe(TAPPED);
  });
});
