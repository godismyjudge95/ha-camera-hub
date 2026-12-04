// Cameras on a TV with Home Assistant Cast (see custom_components/camera_hub/cast.py).

import type { CastTarget, HomeAssistant } from "../ha-types";

// The cameras to show on a TV (entity ids, in order), and the one of them
// that plays live. A Chromecast plays only one video at a time, so the TV
// shows the others as stills.
export interface CastChoice {
  cameras: string[];
  live: string | null;
}

// The list the TV shows, and the Cast device it was cast to.
export interface CastList extends CastChoice {
  player: string | null;
}

// The live camera: the chosen one if it is in the list, else the first.
// The integration does the same (cast.py).
export function liveCamera({ cameras, live }: CastChoice): string | null {
  return live !== null && cameras.includes(live) ? live : (cameras[0] ?? null);
}

// The app id of Home Assistant Cast. A Cast device that runs it reports it
// in the `app_id` attribute of its media player.
const HOME_ASSISTANT_CAST_APP = "A078F6B0";

// The Cast devices that show a Home Assistant dashboard now.
export function castingPlayers(states: HomeAssistant["states"], targets: CastTarget[]): string[] {
  return targets
    .filter((target) => states[target.entity_id]?.attributes.app_id === HOME_ASSISTANT_CAST_APP)
    .map((target) => target.entity_id);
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

// The list as it is now.
export function getCastList(hass: HomeAssistant): Promise<CastList> {
  return new Promise((resolve, reject) => {
    const unsubscribe = subscribeCastList(hass, (list) => {
      resolve(list);
      void unsubscribe.then((stop) => stop()).catch(() => undefined);
    });
    unsubscribe.catch(reject);
  });
}

export function subscribeCastList(
  hass: HomeAssistant,
  callback: (list: CastList) => void,
): Promise<() => Promise<void>> {
  return hass.connection.subscribeMessage<CastList>(callback, { type: "camera_hub/cast/subscribe" });
}

function listMessage(entityId: string, choice: CastChoice): Record<string, unknown> {
  const live = liveCamera(choice);
  return { entity_id: entityId, cameras: choice.cameras, ...(live ? { live } : {}) };
}

export function startCast(
  hass: HomeAssistant,
  entityId: string,
  choice: CastChoice,
  view: DashboardView,
): Promise<unknown> {
  return hass.callWS({ type: "camera_hub/cast/start", ...listMessage(entityId, choice), ...view });
}

// Changes the list of a TV that casts already, without a new cast: a new
// cast loads the dashboard on the TV again.
export function updateCast(hass: HomeAssistant, entityId: string, choice: CastChoice): Promise<unknown> {
  return hass.callWS({ type: "camera_hub/cast/update", ...listMessage(entityId, choice) });
}

export function stopCast(hass: HomeAssistant, entityId: string): Promise<unknown> {
  return hass.callWS({ type: "camera_hub/cast/stop", entity_id: entityId });
}
