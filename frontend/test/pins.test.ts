import { expect, test } from "bun:test";

import type { HubCamera } from "../src/ha-types";
import { type PinView, homeView, pinnedCameras, togglePin, togglePinView } from "../src/pins";

const camera = (id: string): HubCamera => ({
  entity_id: id,
  name: id,
  frigate_name: id,
  instance_id: "frigate",
  stream: id,
  fallback_stream: null,
  talk: false,
  ptz: false,
});

test("a new pin goes last; a second tap removes it", () => {
  expect(togglePin(["camera.a"], "camera.b")).toEqual(["camera.a", "camera.b"]);
  expect(togglePin(["camera.a", "camera.b"], "camera.a")).toEqual(["camera.b"]);
});

test("pinned cameras keep the pin order and skip cameras that are gone", () => {
  const cameras = [camera("camera.a"), camera("camera.b"), camera("camera.c")];
  const pinned = pinnedCameras(["camera.c", "camera.removed", "camera.a"], cameras);
  expect(pinned.map((item) => item.entity_id)).toEqual(["camera.c", "camera.a"]);
});

const cameras = ["camera.a", "camera.b", "camera.c"].map(camera);
const onScreen = (selected: string, pinned: string[] = [], gridOpen = false): PinView => ({ pinned, selected, gridOpen });

test("pinning a camera that is not on screen shows it", () => {
  // The reported bug: the pin was kept, but the screen stayed on camera.a.
  expect(togglePinView(onScreen("camera.a"), "camera.b", cameras, "camera.a")).toEqual(onScreen("camera.b", ["camera.b"]));
});

test("a second pin of the camera on screen keeps the view; the grid does not open", () => {
  expect(togglePinView(onScreen("camera.b", ["camera.a"]), "camera.b", cameras)).toEqual(
    onScreen("camera.b", ["camera.a", "camera.b"]),
  );
});

test("a second pin from a tile shows that camera alone, not the grid", () => {
  expect(togglePinView(onScreen("camera.c", ["camera.a"]), "camera.b", cameras)).toEqual(
    onScreen("camera.b", ["camera.a", "camera.b"]),
  );
});

test("a pin while the grid shows adds a cell to the grid", () => {
  const grid = onScreen("camera.a", ["camera.a", "camera.b"], true);
  expect(togglePinView(grid, "camera.c", cameras)).toEqual(onScreen("camera.a", ["camera.a", "camera.b", "camera.c"], true));
});

test("unpinning a grid camera shows what stays pinned, not the unpinned camera", () => {
  const grid = onScreen("camera.a", ["camera.a", "camera.b"], true);
  expect(togglePinView(grid, "camera.a", cameras)).toEqual(onScreen("camera.b", ["camera.b"]));
});

test("unpinning the camera on screen keeps it on screen", () => {
  expect(togglePinView(onScreen("camera.b", ["camera.b"]), "camera.b", cameras, "camera.a")).toEqual(onScreen("camera.b"));
});

test("without pins the home view is the default camera", () => {
  expect(homeView(onScreen("camera.c"), cameras, "camera.a")).toEqual(onScreen("camera.a"));
});
