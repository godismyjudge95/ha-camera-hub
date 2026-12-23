import { afterEach, expect, test } from "bun:test";

import type { HomeAssistant } from "../src/ha-types";
import { fetchMedia, saveRecording } from "../src/save";

const realFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = realFetch;
});

function answer(response: Response): void {
  globalThis.fetch = (async () => response) as unknown as typeof fetch;
}

// Home Assistant signs any path.
const hass = {
  callWS: async (message: { path: string }) => ({ path: `${message.path}?authSig=test` }),
  hassUrl: (path: string) => `http://ha.test${path}`,
} as unknown as HomeAssistant;

test("a clip download that the server refuses fails, and saves nothing", async () => {
  answer(new Response("Failed on purpose", { status: 500, headers: { "Content-Type": "text/plain" } }));
  await expect(saveRecording(hass, "frigate", "front", 100, 130, "Front.mp4")).rejects.toThrow(
    "The server answered with error 500",
  );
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
