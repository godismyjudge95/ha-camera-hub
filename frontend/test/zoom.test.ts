import { expect, test } from "bun:test";

import { NO_ZOOM, clampZoom, zoomAround } from "../src/ui/zoom";

test("zooming keeps the point under the fingers in place", () => {
  const zoomed = zoomAround(NO_ZOOM, 2, { x: 100, y: 50 });
  // The picture point at (100, 50) is still at (100, 50) on screen.
  expect(zoomed.x + 100 * zoomed.scale).toBe(100);
  expect(zoomed.y + 50 * zoomed.scale).toBe(50);
});

test("the picture always covers the frame", () => {
  expect(clampZoom({ scale: 2, x: 50, y: 50 }, 400, 300)).toEqual({ scale: 2, x: 0, y: 0 });
  expect(clampZoom({ scale: 2, x: -900, y: -900 }, 400, 300)).toEqual({ scale: 2, x: -400, y: -300 });
  expect(clampZoom({ scale: 0.5, x: -20, y: 0 }, 400, 300)).toEqual(NO_ZOOM);
  expect(clampZoom({ scale: 20, x: 0, y: 0 }, 400, 300).scale).toBe(6);
});
