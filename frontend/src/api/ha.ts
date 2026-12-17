import { isRetryableSetupError } from "../errors";
import type { HomeAssistant, HubConfig } from "../ha-types";

export function getHubConfig(hass: HomeAssistant): Promise<HubConfig> {
  return hass.callWS<HubConfig>({ type: "camera_hub/config" });
}

// After a reboot a wall tablet can still show this dashboard and call
// `camera_hub/config` before the integration has registered that command.
// Home Assistant then answers "Unknown command." Try again until it is up.
const SETUP_RETRY_MS = 500;
const SETUP_RETRY_MAX_MS = 15_000;

export async function waitForHubConfig(
  hass: HomeAssistant,
  options: {
    isCurrent?: () => boolean;
    sleep?: (ms: number) => Promise<void>;
  } = {},
): Promise<HubConfig> {
  const isCurrent = options.isCurrent ?? (() => true);
  const sleep = options.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
  let wait = SETUP_RETRY_MS;
  for (;;) {
    try {
      return await getHubConfig(hass);
    } catch (error) {
      if (!isCurrent() || !isRetryableSetupError(error)) throw error;
      await sleep(wait);
      if (!isCurrent()) throw error;
      wait = Math.min(wait * 2, SETUP_RETRY_MAX_MS);
    }
  }
}

// Returns a URL with an `authSig` token, for requests that cannot send an
// Authorization header (websockets, <img>, <video>). Home Assistant checks the
// token when the request starts, so a short lifetime is enough for websockets.
export async function signPath(
  hass: HomeAssistant,
  path: string,
  expiresSeconds = 30,
): Promise<string> {
  const result = await hass.callWS<{ path: string }>({
    type: "auth/sign_path",
    path,
    expires: expiresSeconds,
  });
  return hass.hassUrl(result.path);
}

// The ICE servers Home Assistant gives WebRTC clients. With Home Assistant
// Cloud this includes TURN relays, so WebRTC also works away from home. The
// TURN credentials are temporary: fetch them for every new connection.
export async function getIceServers(
  hass: HomeAssistant,
  cameraEntityId: string,
): Promise<RTCIceServer[]> {
  const result = await hass.callWS<{ configuration?: RTCConfiguration }>({
    type: "camera/webrtc/get_client_config",
    entity_id: cameraEntityId,
  });
  return result.configuration?.iceServers ?? [];
}

// The URL of Home Assistant's own HLS stream of a camera. Apple's web views
// play it natively; the card uses it where neither MSE nor WebRTC exists.
export async function getCameraHlsUrl(hass: HomeAssistant, cameraEntityId: string): Promise<string> {
  const result = await hass.callWS<{ url: string }>({
    type: "camera/stream",
    entity_id: cameraEntityId,
    format: "hls",
  });
  return hass.hassUrl(result.url);
}
