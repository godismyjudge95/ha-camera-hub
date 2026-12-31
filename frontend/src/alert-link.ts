// The link of a phone notification: the dashboard with the alert to show, for
// example `/lovelace/cameras?camera_hub_alert=1798720642.28-abc&camera_hub_camera=porch`.
// The integration makes it (`_links` in notifier.py). It opens the card,
// because the Home Assistant app cannot show a bare video or picture file: it
// waits for Home Assistant to connect and then shows a connection error.

const ALERT = "camera_hub_alert";
const CAMERA = "camera_hub_camera";
const SHOW = "camera_hub_show";

export interface AlertLink {
  // Frigate's id of the tracked object.
  eventId: string;
  // The camera's name in Frigate.
  camera: string;
  // When the object was first seen (epoch seconds).
  time: number;
  show: "clip" | "snapshot";
}

export function parseAlertLink(search: string): AlertLink | undefined {
  const params = new URLSearchParams(search);
  const eventId = params.get(ALERT);
  const camera = params.get(CAMERA);
  if (!eventId || !camera) return undefined;
  // Frigate's ids start with the time: "1798720642.283643-plzyi4".
  const time = Number(eventId.split("-", 1)[0]);
  if (!Number.isFinite(time) || time <= 0) return undefined;
  return { eventId, camera, time, show: params.get(SHOW) === "snapshot" ? "snapshot" : "clip" };
}

// The query without the alert, so a reload does not open it again.
export function withoutAlertLink(search: string): string {
  const params = new URLSearchParams(search);
  for (const name of [ALERT, CAMERA, SHOW]) params.delete(name);
  const rest = params.toString();
  return rest ? `?${rest}` : "";
}

// The Frigate integration serves the pictures of notifications under this path.
export function snapshotPath(eventId: string): string {
  return `/api/frigate/notifications/${encodeURIComponent(eventId)}/snapshot.jpg`;
}
