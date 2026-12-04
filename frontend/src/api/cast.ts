// Cameras on a TV with Home Assistant Cast (see custom_components/camera_hub/cast.py).

import type { HomeAssistant } from "../ha-types";

// The cameras the TV shows, and the Cast device they were cast to.
export interface CastList {
  cameras: string[];
  player: string | null;
}

export interface DashboardView {
  dashboard_path: string;
  view_path: string;
}

// Home Assistant Cast loads the dashboard in its own receiver app, on this
// host, on every Cast device. The user agent ("CrKey") would also match
// other apps on a Chromecast, and not all Cast devices send it.
export function isCastReceiver(hostname = location.hostname): boolean {
  return hostname === "cast.home-assistant.io";
}

// The dashboard and view of a Home Assistant page path, for
// cast.show_lovelace_view: "/dashboard-cameras/tv" is the dashboard
// "dashboard-cameras", view "tv". Without a view it is the first view.
export function dashboardView(pathname: string): DashboardView | undefined {
  const [dashboard, view] = pathname.split("/").filter(Boolean);
  return dashboard ? { dashboard_path: dashboard, view_path: view ?? "0" } : undefined;
}

export function subscribeCastList(
  hass: HomeAssistant,
  callback: (list: CastList) => void,
): Promise<() => Promise<void>> {
  return hass.connection.subscribeMessage<CastList>(callback, { type: "camera_hub/cast/subscribe" });
}

export function startCast(
  hass: HomeAssistant,
  entityId: string,
  cameras: string[],
  view: DashboardView,
): Promise<unknown> {
  return hass.callWS({ type: "camera_hub/cast/start", entity_id: entityId, cameras, ...view });
}

export function stopCast(hass: HomeAssistant, entityId: string): Promise<unknown> {
  return hass.callWS({ type: "camera_hub/cast/stop", entity_id: entityId });
}
