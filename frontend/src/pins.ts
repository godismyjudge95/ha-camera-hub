import type { HubCamera } from "./ha-types";

// The cameras a device pinned. The card starts with them and returns to them
// when nobody touches it: one pinned camera in the main view, two or more
// together in a grid. Without a pin it returns to the default camera.

// Pins `entityId`, or unpins it when it is pinned. New pins go last.
export function togglePin(pinned: readonly string[], entityId: string): string[] {
  return pinned.includes(entityId) ? pinned.filter((id) => id !== entityId) : [...pinned, entityId];
}

// The pinned cameras in the order they were pinned. A pin of a camera that
// is no longer set up is left out.
export function pinnedCameras(pinned: readonly string[], cameras: readonly HubCamera[]): HubCamera[] {
  return pinned.flatMap((id) => cameras.find((camera) => camera.entity_id === id) ?? []);
}

// What the card shows: the camera in the main view, or the pinned grid. In
// the grid `selected` stays, for what acts on one camera (the timeline).
export interface PinView {
  pinned: string[];
  selected: string | undefined;
  gridOpen: boolean;
}

// The pinned view: two or more pinned cameras in the grid, else the pinned
// camera, else `defaultCamera`.
export function homeView(view: PinView, cameras: readonly HubCamera[], defaultCamera?: string): PinView {
  const pinned = pinnedCameras(view.pinned, cameras);
  if (pinned.length > 1) return { ...view, gridOpen: true, selected: view.selected ?? pinned[0].entity_id };
  return { ...view, gridOpen: false, selected: pinned[0]?.entity_id ?? defaultCamera };
}

// A new pin shows the camera that was pinned, so the user sees what they
// pinned, but it never opens the grid: the view does not jump away from
// what the user looks at, and the timeline stays open. The "Pinned" tile
// opens the grid. An open grid gets the new camera as a cell. Unpinning a
// camera of the grid shows what stays pinned; unpinning the camera on
// screen keeps it there.
export function togglePinView(
  view: PinView,
  entityId: string,
  cameras: readonly HubCamera[],
  defaultCamera?: string,
): PinView {
  const next = { ...view, pinned: togglePin(view.pinned, entityId) };
  if (next.pinned.includes(entityId)) return view.gridOpen ? next : { ...next, selected: entityId };
  return view.gridOpen ? homeView(next, cameras, defaultCamera) : next;
}
