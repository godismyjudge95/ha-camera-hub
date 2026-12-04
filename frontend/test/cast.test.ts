import { expect, test } from "bun:test";

import { castingPlayers, dashboardView, liveCamera } from "../src/api/cast";

test("the page path gives the dashboard and the view to cast", () => {
  expect(dashboardView("/dashboard-cameras/tv")).toEqual({ dashboard_path: "dashboard-cameras", view_path: "tv" });
});

test("a dashboard without a view casts its first view", () => {
  expect(dashboardView("/lovelace")).toEqual({ dashboard_path: "lovelace", view_path: "0" });
  expect(dashboardView("/lovelace/")).toEqual({ dashboard_path: "lovelace", view_path: "0" });
});

test("a page that is not a dashboard cannot be cast", () => {
  expect(dashboardView("/")).toBeUndefined();
});

test("a Cast device casts while it runs the Home Assistant Cast app", () => {
  const targets = [
    { entity_id: "media_player.den_tv", name: "Den TV" },
    { entity_id: "media_player.bedroom_tv", name: "Bedroom TV" },
  ];
  const states = {
    "media_player.den_tv": { attributes: { app_id: "A078F6B0" } },
    "media_player.bedroom_tv": { attributes: { app_id: "CC1AD845" } },
  } as never;
  expect(castingPlayers(states, targets)).toEqual(["media_player.den_tv"]);
});

test("the chosen live camera plays live while it stays in the list", () => {
  expect(liveCamera({ cameras: ["camera.porch", "camera.garage"], live: "camera.garage" })).toBe("camera.garage");
});

test("without a live camera in the list the first camera is live", () => {
  expect(liveCamera({ cameras: ["camera.porch", "camera.garage"], live: "camera.nursery" })).toBe("camera.porch");
  expect(liveCamera({ cameras: ["camera.porch"], live: null })).toBe("camera.porch");
  expect(liveCamera({ cameras: [], live: null })).toBeNull();
});
