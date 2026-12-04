import { expect, test } from "bun:test";

import { tvLayout } from "../src/ui/tv-layout";

const aspect = (box: { width: number; height: number }) => box.width / box.height;

test("one camera alone fills a 1280x720 TV", () => {
  expect(tvLayout(0, 1280, 720)).toEqual({ live: { x: 0, y: 0, width: 1280, height: 720 }, stills: [] });
});

test("the live camera takes the top left, the stills the right column and then the bottom row", () => {
  const layout = tvLayout(7, 1280, 720);
  expect(layout.live).toEqual({ x: 0, y: 0, width: 960, height: 540 });
  expect(layout.stills.map((box) => [box.x, box.y])).toEqual([
    [960, 0],
    [960, 180],
    [960, 360],
    [960, 540],
    [0, 540],
    [320, 540],
    [640, 540],
  ]);
  expect(layout.stills.every((box) => box.width === 320 && box.height === 180)).toBe(true);
});

test("without stills in the bottom row the layout sits in the middle", () => {
  const layout = tvLayout(2, 1280, 720);
  expect(layout.live).toEqual({ x: 0, y: 90, width: 960, height: 540 });
  expect(layout.stills.map((box) => [box.x, box.y])).toEqual([
    [960, 90],
    [960, 270],
  ]);
});

test("four stills fill the right column from the top", () => {
  const layout = tvLayout(4, 1280, 720);
  expect(layout.live.y).toBe(0);
  expect(layout.stills.map((box) => box.y)).toEqual([0, 180, 360, 540]);
});

test("more stills than places make the units smaller", () => {
  const layout = tvLayout(8, 1280, 720);
  expect(layout.live).toEqual({ x: 0, y: 0, width: 1024, height: 576 });
  expect(layout.stills).toHaveLength(8);
  expect(Math.max(...layout.stills.map((box) => box.y + box.height))).toBeLessThanOrEqual(720);
});

test("a screen that is not 16:9 centers a 16:9 layout with 16:9 boxes", () => {
  const layout = tvLayout(3, 1280, 800);
  expect(layout.live).toEqual({ x: 0, y: 130, width: 960, height: 540 });
  expect(layout.stills.every((box) => aspect(box) === 16 / 9)).toBe(true);
});
