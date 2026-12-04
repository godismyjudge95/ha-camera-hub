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
