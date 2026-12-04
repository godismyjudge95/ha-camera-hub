import { expect, test } from "bun:test";

import type { HubCamera } from "../src/ha-types";
import { pinnedCameras, togglePin } from "../src/pins";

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
