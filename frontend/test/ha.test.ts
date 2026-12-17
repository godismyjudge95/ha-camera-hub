import { expect, test } from "bun:test";

import { waitForHubConfig } from "../src/api/ha";
import type { HomeAssistant, HubConfig } from "../src/ha-types";

const CONFIG: HubConfig = {
  version: "0.13.1",
  cameras: [],
  default_camera: null,
  return_after_seconds: 120,
  zones: [],
  doorbell: null,
  cast_targets: [],
};

function hassThatRejectsThenSucceeds(failures: unknown[]): HomeAssistant {
  let calls = 0;
  return {
    callWS: () => {
      const failure = failures[calls++];
      if (failure !== undefined) return Promise.reject(failure);
      return Promise.resolve(CONFIG);
    },
  } as unknown as HomeAssistant;
}

test("waits through Unknown command until Camera Hub answers", async () => {
  const waits: number[] = [];
  const hass = hassThatRejectsThenSucceeds([
    { code: "unknown_command", message: "Unknown command." },
    { code: "not_configured", message: "Camera Hub is not set up" },
    3,
  ]);

  await expect(
    waitForHubConfig(hass, {
      sleep: async (ms) => {
        waits.push(ms);
      },
    }),
  ).resolves.toEqual(CONFIG);
  expect(waits).toEqual([500, 1000, 2000]);
});

test("does not retry a different error", async () => {
  const hass = hassThatRejectsThenSucceeds([{ code: "invalid_format", message: "Invalid" }]);
  await expect(waitForHubConfig(hass, { sleep: async () => undefined })).rejects.toEqual({
    code: "invalid_format",
    message: "Invalid",
  });
});

test("stops waiting after a retry when the card is no longer current", async () => {
  let current = true;
  const hass = hassThatRejectsThenSucceeds([{ code: "unknown_command", message: "Unknown command." }]);
  await expect(
    waitForHubConfig(hass, {
      isCurrent: () => current,
      sleep: async () => {
        current = false;
      },
    }),
  ).rejects.toEqual({ code: "unknown_command", message: "Unknown command." });
});
