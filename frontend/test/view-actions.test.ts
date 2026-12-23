import { expect, test } from "bun:test";

import { type ViewState, viewButtons } from "../src/ui/view-actions";

const tablet: ViewState = {
  phone: false,
  video: false,
  timelineOpen: false,
  camerasHidden: false,
  alertsHidden: false,
  alerting: false,
  castEnabled: false,
  casting: false,
};

const labels = (state: ViewState) => viewButtons(state).map((button) => button.label);

test("a tablet can hide the cameras and the alerts, and show the video full screen", () => {
  expect(labels(tablet)).toEqual(["Hide cameras", "Hide recent alerts", "Full screen"]);
});

test("a phone has tabs for the cameras and the alerts, and a Full screen button", () => {
  expect(labels({ ...tablet, phone: true })).toEqual(["Full screen"]);
});

test("the video view has only the button that leaves it, in the place of Full screen", () => {
  for (const state of [tablet, { ...tablet, phone: true }, { ...tablet, timelineOpen: true, castEnabled: true }]) {
    expect(viewButtons({ ...state, video: true })).toEqual([
      { action: "fullscreen", icon: "mdi:fullscreen-exit", label: "Exit full screen", dot: false },
    ]);
  }
});

test("the open timeline keeps the camera column; the other buttons keep their place at the right", () => {
  const open = viewButtons({ ...tablet, timelineOpen: true, castEnabled: true });
  const closed = viewButtons({ ...tablet, castEnabled: true });
  expect(open.map((button) => button.action)).toEqual(["alerts", "cast", "fullscreen"]);
  expect(closed.slice(-3).map((button) => button.action)).toEqual(open.map((button) => button.action));
});

test("the toggles show by icon and by state whether the part shows", () => {
  const shown = viewButtons(tablet);
  const hidden = viewButtons({ ...tablet, camerasHidden: true, alertsHidden: true });
  for (const index of [0, 1]) {
    expect(shown[index].pressed).toBe(true);
    expect(hidden[index].pressed).toBe(false);
    expect(shown[index].icon).not.toBe(hidden[index].icon);
  }
});

test("a hidden part shows the red dot while an alert goes on", () => {
  const buttons = viewButtons({ ...tablet, camerasHidden: true, alertsHidden: true, alerting: true });
  expect(buttons.map((button) => [button.label, button.dot])).toEqual([
    ["Show cameras", true],
    ["Show recent alerts", true],
    ["Full screen", false],
  ]);
});

test("with a Cast device every layout can cast", () => {
  expect(labels({ ...tablet, castEnabled: true })).toEqual(["Hide cameras", "Hide recent alerts", "Cast", "Full screen"]);
  expect(labels({ ...tablet, phone: true, castEnabled: true })).toEqual(["Cast", "Full screen"]);
});

test("while a TV shows a dashboard, the Cast button says so", () => {
  const cast = viewButtons({ ...tablet, castEnabled: true, casting: true }).find((button) => button.action === "cast");
  expect(cast).toMatchObject({ icon: "mdi:cast-connected", label: "Casting" });
});
