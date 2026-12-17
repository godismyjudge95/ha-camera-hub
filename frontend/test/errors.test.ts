import { expect, test } from "bun:test";

import { errorMessage, isRetryableSetupError } from "../src/errors";

test("reads the message of Errors and of Home Assistant's error objects", () => {
  expect(errorMessage(new Error("Could not open the stream connection"))).toBe(
    "Could not open the stream connection",
  );
  expect(errorMessage({ code: "unknown_command", message: "Unknown command." })).toBe("Unknown command.");
  expect(errorMessage("offline")).toBe("offline");
  expect(errorMessage({ code: 3 })).toBe("Something went wrong");
});

test("names the connection errors the websocket library rejects with", () => {
  expect(errorMessage(3)).toBe("The connection to Home Assistant was lost");
  expect(errorMessage(99)).toBe("Home Assistant error 99");
});

test("retries setup errors that happen while Home Assistant is still starting", () => {
  expect(isRetryableSetupError({ code: "unknown_command", message: "Unknown command." })).toBe(true);
  expect(isRetryableSetupError({ code: "not_configured", message: "Camera Hub is not set up" })).toBe(true);
  expect(isRetryableSetupError(1)).toBe(true);
  expect(isRetryableSetupError(3)).toBe(true);
  expect(isRetryableSetupError(2)).toBe(false);
  expect(isRetryableSetupError({ code: "invalid_format", message: "Invalid" })).toBe(false);
  expect(isRetryableSetupError(new Error("Could not open the stream connection"))).toBe(false);
});
