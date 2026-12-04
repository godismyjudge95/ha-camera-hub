import { expect, test } from "bun:test";

import { type ViewState, viewButtons } from "../src/ui/view-actions";

const tablet: ViewState = {
  phone: false,
  timelineOpen: false,
  camerasHidden: false,
  alertsHidden: false,
  alerting: false,
  expanded: false,
  fullscreen: false,
  fullscreenEnabled: true,
  castEnabled: false,
  casting: false,
};

const labels = (state: ViewState) => viewButtons(state).map((button) => button.label);

test("a tablet can hide the cameras and the alerts, expand and go fullscreen", () => {
  expect(labels(tablet)).toEqual(["Hide cameras", "Hide recent alerts", "Expand", "Fullscreen"]);
});

test("a phone has tabs for the cameras and the alerts", () => {
  expect(labels({ ...tablet, phone: true })).toEqual(["Expand", "Fullscreen"]);
});

test("without the Fullscreen API only Expand is offered", () => {
  expect(labels({ ...tablet, phone: true, fullscreenEnabled: false })).toEqual(["Expand"]);
});

test("in fullscreen there is nothing to expand", () => {
  expect(labels({ ...tablet, fullscreen: true })).toEqual(["Hide cameras", "Hide recent alerts", "Exit fullscreen"]);
});

test("the open timeline keeps the camera column", () => {
  expect(labels({ ...tablet, timelineOpen: true })).toEqual(["Hide recent alerts", "Expand", "Fullscreen"]);
});

test("a hidden part shows the red dot while an alert goes on", () => {
  const buttons = viewButtons({ ...tablet, camerasHidden: true, alertsHidden: true, alerting: true, expanded: true });
  expect(buttons.map((button) => [button.label, button.dot])).toEqual([
    ["Show cameras", true],
    ["Show recent alerts", true],
    ["Exit expanded view", false],
    ["Fullscreen", false],
  ]);
});

test("with a Cast device every layout can cast", () => {
  expect(labels({ ...tablet, castEnabled: true })[0]).toBe("Cast");
  expect(labels({ ...tablet, phone: true, castEnabled: true })).toEqual(["Cast", "Expand", "Fullscreen"]);
});

test("while a TV shows a dashboard, the Cast button says so", () => {
  const cast = viewButtons({ ...tablet, castEnabled: true, casting: true })[0];
  expect(cast).toMatchObject({ action: "cast", icon: "mdi:cast-connected", label: "Casting" });
});
