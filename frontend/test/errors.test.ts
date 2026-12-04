import { expect, test } from "bun:test";

import { errorMessage } from "../src/errors";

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
