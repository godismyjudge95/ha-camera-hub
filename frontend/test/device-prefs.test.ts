import { afterEach, beforeEach, expect, test } from "bun:test";

import { readFlag, readList, writeFlag, writeList } from "../src/device-prefs";

const store = new Map<string, string>();
const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");

beforeEach(() => {
  store.clear();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    },
  });
});

afterEach(() => {
  if (original) Object.defineProperty(globalThis, "localStorage", original);
  else delete (globalThis as { localStorage?: unknown }).localStorage;
});

test("a flag and a list come back after a write", () => {
  writeFlag("flag", true);
  writeList("list", ["camera.a", "camera.b"]);
  expect(readFlag("flag")).toBe(true);
  expect(readList("list")).toEqual(["camera.a", "camera.b"]);
});

test("a damaged list reads as empty or keeps only its text items", () => {
  store.set("broken", "{not json");
  store.set("mixed", JSON.stringify(["camera.a", 3, null]));
  expect(readList("broken")).toEqual([]);
  expect(readList("mixed")).toEqual(["camera.a"]);
});

test("blocked storage gives the defaults and does not throw", () => {
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    get() {
      throw new Error("blocked");
    },
  });
  expect(readFlag("flag")).toBe(false);
  expect(readList("list")).toEqual([]);
  expect(() => writeList("list", ["camera.a"])).not.toThrow();
});
