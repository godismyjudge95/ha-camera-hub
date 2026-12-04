import { expect, test } from "bun:test";

import type { HubCamera } from "../src/ha-types";
import { MAIN_STREAM_MIN_WIDTH, cellStream, gridShape, phoneGridMaxHeight } from "../src/ui/grid-layout";

test("two cameras on a wide, low box sit side by side", () => {
  expect(gridShape(2, 1500, 500, 8)).toEqual({ columns: 2, cellWidth: 746 });
});

// A 390x844 phone: the grid is 366 px wide and starts 122 px from the top,
// under Home Assistant's header with the view tabs.
const phone = (count: number) => {
  const maxHeight = phoneGridMaxHeight(844, 122);
  const shape = gridShape(count, 366, maxHeight, 8);
  const rows = Math.ceil(count / shape.columns);
  return { ...shape, height: rows * (shape.cellWidth * 9) / 16 + (rows - 1) * 8, maxHeight };
};

test("on a phone two pinned cameras keep the full width of one camera", () => {
  expect(phone(2)).toMatchObject({ columns: 1, cellWidth: 366 });
});

test("on a phone more cameras grow the grid, then shrink the cells", () => {
  const three = phone(3);
  const four = phone(4);
  expect(three.height).toBeGreaterThan(phone(2).height);
  expect(three.cellWidth).toBeGreaterThan(366 * 0.75);
  expect(four.cellWidth).toBeLessThan(three.cellWidth);
  expect(four.cellWidth).toBeGreaterThan(366 * 0.55);
});

test("on a phone the tab bar and a strip of the open tab stay on screen", () => {
  for (const count of [2, 3, 4, 6, 8]) expect(phone(count).height).toBeLessThanOrEqual(844 - 122 - 210);
});

test("the height limit shrinks the cells and can favour more columns", () => {
  // Four cells in one column would be 4 rows of 104 px: two columns are larger.
  const shape = gridShape(4, 860, 440, 8);
  expect(shape.columns).toBe(2);
  expect(shape.cellWidth).toBe(384);
});

test("without a height limit the cells take the full width", () => {
  expect(gridShape(3, 600, Infinity, 8)).toEqual({ columns: 1, cellWidth: 600 });
});

const camera: HubCamera = {
  entity_id: "camera.garage",
  name: "Garage",
  frigate_name: "garage",
  instance_id: "frigate",
  stream: "garage",
  fallback_stream: "garage_sub",
  talk: false,
  ptz: false,
};

test("a small cell plays the sub stream, a large cell the main stream", () => {
  expect(cellStream(camera, 600)).toBe("garage_sub");
  expect(cellStream(camera, MAIN_STREAM_MIN_WIDTH)).toBe("garage");
});

test("a camera without a sub stream always plays its main stream", () => {
  expect(cellStream({ ...camera, fallback_stream: null }, 300)).toBe("garage");
});
