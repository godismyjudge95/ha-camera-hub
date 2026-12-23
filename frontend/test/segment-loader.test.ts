import { describe, expect, test } from "bun:test";

import type { Segment } from "../src/player/hls";
import { SegmentLoader } from "../src/player/segment-loader";

const segments: Segment[] = Array.from({ length: 6 }, (_, i) => ({ uri: `seg-${i}.m4s`, start: i * 10, duration: 10 }));

interface Download {
  index: number;
  signal: AbortSignal;
  finish(): void;
}

// A loader with downloads that finish when the test says so.
function setup(position = 0) {
  const state = { position };
  const downloads: Download[] = [];
  const log: string[] = [];
  const loader = new SegmentLoader(
    segments,
    {
      position: () => state.position,
      download: (index, signal) =>
        new Promise<ArrayBuffer>((resolve, reject) => {
          log.push(`download ${index}`);
          signal.addEventListener("abort", () => {
            log.push(`abort ${index}`);
            reject(new DOMException("aborted", "AbortError"));
          });
          downloads.push({ index, signal, finish: () => resolve(new ArrayBuffer(1)) });
        }),
      append: async (index) => {
        log.push(`append ${index}`);
      },
      onLoaded: () => undefined,
      onError: (error) => log.push(`error ${String(error)}`),
    },
    20,
  );
  return { state, downloads, log, loader };
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("SegmentLoader", () => {
  test("downloads the segment at the position first and alone", async () => {
    const { downloads, log, loader } = setup(34);
    loader.update();
    await settle();
    expect(downloads.map((d) => d.index)).toEqual([3]);
    expect(log).toEqual(["download 3"]);
  });

  test("downloads the next segment only after the one before is in the buffer", async () => {
    const { downloads, log, loader } = setup(34);
    loader.update();
    await settle();
    downloads[0].finish();
    await settle();
    expect(log).toEqual(["download 3", "append 3", "download 4"]);
    downloads[1].finish();
    await settle();
    // 20 s ahead of 34 s: segments 3, 4 and 5.
    expect(log).toEqual(["download 3", "append 3", "download 4", "append 4", "download 5"]);
  });

  test("a seek to another segment aborts the stale download and loads the new one", async () => {
    const { state, downloads, log, loader } = setup(0);
    loader.update();
    await settle();
    state.position = 42;
    loader.update();
    await settle();
    expect(downloads[0].signal.aborted).toBe(true);
    expect(log).toEqual(["download 0", "abort 0", "download 4"]);
    downloads[1].finish();
    await settle();
    expect(loader.isLoaded(4)).toBe(true);
    expect(loader.isLoaded(0)).toBe(false);
    // The aborted download is no error.
    expect(log.some((line) => line.startsWith("error"))).toBe(false);
  });

  test("a seek inside the segment that downloads keeps the download", async () => {
    const { state, downloads, loader } = setup(31);
    loader.update();
    await settle();
    state.position = 38;
    loader.update();
    await settle();
    expect(downloads.map((d) => d.index)).toEqual([3]);
    expect(downloads[0].signal.aborted).toBe(false);
  });

  test("a seek into the buffer keeps the download ahead", async () => {
    const { state, downloads, loader } = setup(0);
    loader.update();
    await settle();
    downloads[0].finish();
    await settle();
    state.position = 5;
    loader.update();
    await settle();
    expect(downloads.map((d) => d.index)).toEqual([0, 1]);
    expect(downloads[1].signal.aborted).toBe(false);
  });

  test("close aborts the running download", async () => {
    const { downloads, loader } = setup(0);
    loader.update();
    await settle();
    loader.close();
    expect(downloads[0].signal.aborted).toBe(true);
  });
});
