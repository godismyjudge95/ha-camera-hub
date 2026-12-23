import { afterEach, describe, expect, test } from "bun:test";

import type { HomeAssistant } from "../src/ha-types";
import { type SaveDevice, clipSavePath, fetchMedia, saveClip, savedClipMessage } from "../src/save";

const realFetch = globalThis.fetch;
const realDocument = (globalThis as { document?: unknown }).document;

afterEach(() => {
  globalThis.fetch = realFetch;
  (globalThis as { document?: unknown }).document = realDocument;
});

function answer(response: Response): void {
  globalThis.fetch = (async () => response) as unknown as typeof fetch;
}

// Home Assistant signs any path; Frigate has the recording segments given.
function homeAssistant(segments: Array<{ start_time: number; end_time: number }>): HomeAssistant {
  return {
    callWS: async (message: { type: string; path?: string }) =>
      message.type === "frigate/recordings/get" ? JSON.stringify(segments) : { path: `${message.path}?authSig=test` },
    hassUrl: (path: string) => `http://ha.test${path}`,
  } as unknown as HomeAssistant;
}

const ANDROID_APP =
  "Mozilla/5.0 (Linux; Android 9; S30 Build/PI; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 " +
  "Chrome/124.0 Safari/537.36 Home Assistant/2026.12.1-full (Android 9; S30)";
const IOS_APP = "Home Assistant/2026.12 (io.robbie.HomeAssistant; build:1; iOS 18.1.0) Mobile/HomeAssistant, like Safari";
const PIXEL_CHROME = "Mozilla/5.0 (Linux; Android 15; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36";
const DESKTOP = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

const phone = (userAgent: string): SaveDevice => ({ userAgent, coarsePointer: true, canShareFiles: true });
const SOURCE = { instanceId: "frigate", camera: "front", cameraName: "Front" };

describe("clipSavePath", () => {
  test("the Home Assistant app hands the link to its download manager, whatever the length", () => {
    expect(clipSavePath(phone(ANDROID_APP), 30)).toBe("link");
    expect(clipSavePath(phone(IOS_APP), 30)).toBe("link");
    expect(clipSavePath({ userAgent: ANDROID_APP, coarsePointer: true, canShareFiles: false }, 900)).toBe("link");
  });

  test("a desktop browser downloads the link", () => {
    expect(clipSavePath({ userAgent: DESKTOP, coarsePointer: false, canShareFiles: true }, 30)).toBe("link");
  });

  test("a phone's browser shares a short clip, and downloads a long one", () => {
    expect(clipSavePath(phone(PIXEL_CHROME), 90)).toBe("share");
    expect(clipSavePath(phone(PIXEL_CHROME), 15 * 60)).toBe("link");
  });

  test("a phone's browser that cannot share video files downloads the link", () => {
    expect(clipSavePath({ userAgent: PIXEL_CHROME, coarsePointer: true, canShareFiles: false }, 30)).toBe("link");
  });
});

describe("saveClip", () => {
  test("a range without recording fails before any download", async () => {
    let fetched = false;
    globalThis.fetch = (async () => {
      fetched = true;
      return new Response();
    }) as unknown as typeof fetch;
    await expect(saveClip(homeAssistant([]), SOURCE, { start: 100, end: 130 }, undefined, phone(PIXEL_CHROME))).rejects.toThrow(
      /^Frigate has no recording of Front from /,
    );
    expect(fetched).toBe(false);
  });

  test("a clip download that the server refuses fails, and saves nothing", async () => {
    answer(new Response("Failed on purpose", { status: 500, headers: { "Content-Type": "text/plain" } }));
    const hass = homeAssistant([{ start_time: 90, end_time: 140 }]);
    await expect(saveClip(hass, SOURCE, { start: 100, end: 130 }, undefined, phone(PIXEL_CHROME))).rejects.toThrow(
      "The server answered with error 500",
    );
  });

  test("the saved clip is the recorded part of the range, and the toast says so", async () => {
    const hass = homeAssistant([{ start_time: 110, end_time: 120 }, { start_time: 120, end_time: 125 }]);
    const asked = { start: 100, end: 130 };
    // A desktop browser: the link path, which needs a page to click in.
    const clicked: string[] = [];
    (globalThis as unknown as { document: unknown }).document = {
      createElement: () => ({ style: {}, click() { clicked.push((this as unknown as { href: string }).href); }, remove() {} }),
      body: { append() {} },
    };
    const saved = await saveClip(hass, SOURCE, asked, undefined, { userAgent: DESKTOP, coarsePointer: false, canShareFiles: false });
    expect(saved).toEqual({ result: "started", range: { start: 110, end: 125 } });
    expect(clicked[0]).toContain("/recording/front/start/110/end/125?authSig=test");
    expect(savedClipMessage(asked, saved)).toBe("Download started: 0:15, the recorded part");
    expect(savedClipMessage(asked, { result: "started", range: asked })).toBe("Download started");
  });
});

test("a page that is not a video fails", async () => {
  answer(new Response("<html>Login</html>", { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }));
  await expect(fetchMedia("/clip.mp4", "video/mp4")).rejects.toThrow("The server sent text/html, not video/mp4");
});

test("an empty video fails", async () => {
  answer(new Response(new Uint8Array(), { status: 200, headers: { "Content-Type": "video/mp4" } }));
  await expect(fetchMedia("/clip.mp4", "video/mp4")).rejects.toThrow("The server sent an empty file");
});

test("a video downloads with its progress", async () => {
  const body = new Uint8Array(2_000_000);
  answer(new Response(body, { status: 200, headers: { "Content-Type": "video/mp4", "Content-Length": "2000000" } }));
  const progress: Array<number | undefined> = [];
  const blob = await fetchMedia("/clip.mp4", "video/mp4", (step) => progress.push(step.fraction));
  expect(blob.size).toBe(2_000_000);
  expect(blob.type).toBe("video/mp4");
  expect(progress.at(-1)).toBe(1);
});
