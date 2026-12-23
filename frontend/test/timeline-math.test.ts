import { describe, expect, test } from "bun:test";

import {
  hoursBetween,
  tickStep,
  ticksBetween,
  zoomToFit,
  localDay,
  localTime,
  offsetOf,
  parseRecordingSummary,
  recordedRanges,
  timeAt,
} from "../src/timeline-math";

describe("parseRecordingSummary", () => {
  test("sorts days newest first and hours in order", () => {
    const days = parseRecordingSummary([
      { day: "2026-11-20", hours: [{ hour: "14" }, { hour: "3" }] },
      { day: "2026-11-21", hours: [{ hour: "9" }] },
    ]);

    expect(days).toEqual([
      { day: "2026-11-21", hours: [9] },
      { day: "2026-11-20", hours: [3, 14] },
    ]);
  });
});

describe("recordedRanges", () => {
  test("joins neighbouring hours, also across midnight, newest first", () => {
    const ranges = recordedRanges([
      { day: "2026-11-21", hours: [0, 1, 5] },
      { day: "2026-11-20", hours: [23] },
    ]);

    expect(ranges).toEqual([
      [localTime("2026-11-21", 5), localTime("2026-11-21", 6)],
      [localTime("2026-11-20", 23), localTime("2026-11-21", 2)],
    ]);
  });
});

describe("scale", () => {
  const scale = { top: localTime("2026-11-21", 12), pixelsPerHour: 120 };

  test("places older times further down", () => {
    expect(offsetOf(scale, localTime("2026-11-21", 10))).toBe(240);
  });

  test("turns a position back into a time", () => {
    expect(timeAt(scale, 60)).toBe(localTime("2026-11-21", 12) - 1800);
  });
});

describe("hoursBetween", () => {
  test("lists the full hours, newest first", () => {
    const newest = localTime("2026-11-21", 12) + 25 * 60;
    expect(hoursBetween(newest, localTime("2026-11-21", 10))).toEqual([
      localTime("2026-11-21", 12),
      localTime("2026-11-21", 11),
      localTime("2026-11-21", 10),
    ]);
  });
});

describe("localDay", () => {
  test("names the local date of a time", () => {
    expect(localDay(localTime("2026-11-21", 23) + 3599)).toBe("2026-11-21");
  });
});

describe("ticksBetween", () => {
  test("marks every 5 minutes on whole 5 minutes, newest first", () => {
    const newest = localTime("2026-11-21", 10) + 13 * 60 + 20;
    expect(ticksBetween(newest, localTime("2026-11-21", 10), 300)).toEqual([
      localTime("2026-11-21", 10) + 600,
      localTime("2026-11-21", 10) + 300,
      localTime("2026-11-21", 10),
    ]);
  });

  test("a closer zoom gets closer marks", () => {
    expect(tickStep(120)).toBe(3600);
    expect(tickStep(960)).toBe(300);
    expect(tickStep(14_400)).toBe(60);
  });
});

describe("zoomToFit", () => {
  const zooms = [30, 120, 480, 1920, 7200, 14_400];

  test("a short clip gets the closest zoom, a long one a zoom at which it fits", () => {
    expect(zoomToFit(zooms, 30, 250)).toBe(14_400);
    expect(zoomToFit(zooms, 900, 250)).toBe(480);
    expect(zoomToFit(zooms, 86_400, 250)).toBe(30);
  });
});
