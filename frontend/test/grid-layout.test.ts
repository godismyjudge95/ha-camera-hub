import { expect, test } from "bun:test";

import type { HubCamera } from "../src/ha-types";
import { MAIN_STREAM_MIN_WIDTH, cellStream, gridShape } from "../src/ui/grid-layout";

test("two cameras on a wide, low box sit side by side", () => {
  expect(gridShape(2, 1500, 500, 8)).toEqual({ columns: 2, cellWidth: 746 });
});

test("two cameras on a phone stack when the height allows it", () => {
  // 55% of an 844 px screen: two full-width rows fit.
  expect(gridShape(2, 366, 464, 8)).toEqual({ columns: 1, cellWidth: 366 });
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
