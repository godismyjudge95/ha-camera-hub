// The buttons over the video that change how much of the screen the card
// uses. They take no layout space, so hidden parts leave none behind. The
// buttons that can come and go stand at the left, so the others keep their
// place: Fullscreen is always at the right end.

export type ViewAction = "cast" | "cameras" | "alerts" | "fullscreen";

export interface ViewState {
  phone: boolean;
  // The card shows only the video (see view-mode.ts).
  video: boolean;
  // Tablet: the timeline uses the camera column, so it cannot be hidden.
  timelineOpen: boolean;
  camerasHidden: boolean;
  alertsHidden: boolean;
  // An alert is going on now.
  alerting: boolean;
  // Home Assistant has a Cast device to show cameras on a TV.
  castEnabled: boolean;
  // A Cast device shows a Home Assistant dashboard now.
  casting: boolean;
}

export interface ViewButton {
  action: ViewAction;
  icon: string;
  label: string;
  // A toggle that is on: the part shows.
  pressed?: boolean;
  // A red dot: a hidden part has an alert going on now.
  dot: boolean;
}

export function viewButtons(state: ViewState): ViewButton[] {
  if (state.video) {
    return [{ action: "fullscreen", icon: "mdi:fullscreen-exit", label: "Exit full screen", dot: false }];
  }
  const buttons: ViewButton[] = [];
  // On a phone the cameras and the alerts are tabs. The icons show the
  // layout as it is now.
  if (!state.phone) {
    if (!state.timelineOpen) {
      buttons.push(
        state.camerasHidden
          ? { action: "cameras", icon: "mdi:page-layout-body", label: "Show cameras", pressed: false, dot: state.alerting }
          : { action: "cameras", icon: "mdi:page-layout-sidebar-right", label: "Hide cameras", pressed: true, dot: false },
      );
    }
    buttons.push(
      state.alertsHidden
        ? { action: "alerts", icon: "mdi:page-layout-body", label: "Show recent alerts", pressed: false, dot: state.alerting }
        : { action: "alerts", icon: "mdi:page-layout-footer", label: "Hide recent alerts", pressed: true, dot: false },
    );
  }
  if (state.castEnabled) {
    buttons.push(
      state.casting
        ? { action: "cast", icon: "mdi:cast-connected", label: "Casting", dot: false }
        : { action: "cast", icon: "mdi:cast", label: "Cast", dot: false },
    );
  }
  buttons.push({ action: "fullscreen", icon: "mdi:fullscreen", label: "Full screen", dot: false });
  return buttons;
}
