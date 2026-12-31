import { describe, expect, test } from "bun:test";

import { parseAlertLink, snapshotPath, withoutAlertLink } from "../src/alert-link";

const LINK = "?camera_hub_alert=1798720642.283643-plzyi4&camera_hub_camera=front_doorbell";

describe("parseAlertLink", () => {
  test("reads the alert, its camera and its time", () => {
    expect(parseAlertLink(LINK)).toEqual({
      eventId: "1798720642.283643-plzyi4",
      camera: "front_doorbell",
      time: 1798720642.283643,
      show: "clip",
    });
  });

  test("reads a link to the snapshot, with the app's own parameter", () => {
    expect(parseAlertLink(`${LINK}&camera_hub_show=snapshot&external_auth=1`)?.show).toBe("snapshot");
  });

  test("ignores other pages and links without a usable time", () => {
    expect(parseAlertLink("")).toBeUndefined();
    expect(parseAlertLink("?external_auth=1")).toBeUndefined();
    expect(parseAlertLink("?camera_hub_alert=abc&camera_hub_camera=porch")).toBeUndefined();
    expect(parseAlertLink("?camera_hub_alert=1798720642.28-abc")).toBeUndefined();
  });
});

describe("withoutAlertLink", () => {
  test("keeps only the other parameters", () => {
    expect(withoutAlertLink(`${LINK}&camera_hub_show=snapshot&external_auth=1`)).toBe("?external_auth=1");
    expect(withoutAlertLink(LINK)).toBe("");
  });
});

test("snapshotPath escapes the id", () => {
  expect(snapshotPath("1.2-a/b")).toBe("/api/frigate/notifications/1.2-a%2Fb/snapshot.jpg");
});
