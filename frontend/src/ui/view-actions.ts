// The buttons over the video that change how much of the screen the card
// uses. They take no layout space, so hidden parts leave none behind.

export type ViewAction = "cast" | "cameras" | "alerts" | "expand" | "fullscreen";

export interface ViewState {
  phone: boolean;
  // Tablet: the timeline uses the camera column, so it cannot be hidden.
  timelineOpen: boolean;
  camerasHidden: boolean;
  alertsHidden: boolean;
  // An alert is going on now.
  alerting: boolean;
  expanded: boolean;
  fullscreen: boolean;
  // The browser can show an element fullscreen (not on an iPhone).
  fullscreenEnabled: boolean;
  // Home Assistant has a Cast device to show cameras on a TV.
  castEnabled: boolean;
  // A Cast device shows a Home Assistant dashboard now.
  casting: boolean;
}

export interface ViewButton {
  action: ViewAction;
  icon: string;
  label: string;
  // A red dot: a hidden part has an alert going on now.
  dot: boolean;
}

export function viewButtons(state: ViewState): ViewButton[] {
  const buttons: ViewButton[] = [];
  if (state.castEnabled) {
    buttons.push(
      state.casting
        ? { action: "cast", icon: "mdi:cast-connected", label: "Casting", dot: false }
        : { action: "cast", icon: "mdi:cast", label: "Cast", dot: false },
    );
  }
  // On a phone the cameras and the alerts are tabs.
  if (!state.phone) {
    if (!state.timelineOpen) {
      buttons.push(
        state.camerasHidden
          ? { action: "cameras", icon: "mdi:dock-right", label: "Show cameras", dot: state.alerting }
          : { action: "cameras", icon: "mdi:dock-right", label: "Hide cameras", dot: false },
      );
    }
    buttons.push(
      state.alertsHidden
        ? { action: "alerts", icon: "mdi:dock-bottom", label: "Show recent alerts", dot: state.alerting }
        : { action: "alerts", icon: "mdi:dock-bottom", label: "Hide recent alerts", dot: false },
    );
  }
  // Fullscreen already covers everything, so Expand would do nothing.
  if (!state.fullscreen) {
    buttons.push(
      state.expanded
        ? { action: "expand", icon: "mdi:arrow-collapse", label: "Exit expanded view", dot: false }
        : { action: "expand", icon: "mdi:arrow-expand", label: "Expand", dot: false },
    );
  }
  if (state.fullscreenEnabled) {
    buttons.push(
      state.fullscreen
        ? { action: "fullscreen", icon: "mdi:fullscreen-exit", label: "Exit fullscreen", dot: false }
        : { action: "fullscreen", icon: "mdi:fullscreen", label: "Fullscreen", dot: false },
    );
  }
  return buttons;
}
