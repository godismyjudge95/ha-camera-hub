import { expect, test } from "bun:test";

import { NORMAL, type ViewMode, videoMode, viewModeAfterTurn } from "../src/view-mode";

const phonePortrait = { width: 390, height: 844, touch: true };
const phoneLandscape = { width: 844, height: 390, touch: true };
const tabletLandscape = { width: 1280, height: 800, touch: true };
const tabletPortrait = { width: 800, height: 1280, touch: true };
const laptop = { width: 1440, height: 650, touch: false };

test("Full screen uses the browser's fullscreen where it can", () => {
  expect(videoMode("button", true)).toEqual({ mode: "video", cause: "button", surface: "native" });
});

test("without the Fullscreen API (an iPhone) Full screen covers the page", () => {
  expect(videoMode("button", false)).toEqual({ mode: "video", cause: "button", surface: "overlay" });
});

test("a phone turned to landscape shows the video alone, over the page", () => {
  expect(viewModeAfterTurn(phonePortrait, phoneLandscape, NORMAL)).toEqual({
    mode: "video",
    cause: "turn",
    surface: "overlay",
  });
});

test("a phone turned back to portrait shows the card again", () => {
  const turned = viewModeAfterTurn(phonePortrait, phoneLandscape, NORMAL);
  expect(viewModeAfterTurn(phoneLandscape, phonePortrait, turned)).toEqual(NORMAL);
});

test("a video view from the Full screen button stays when the phone turns", () => {
  const tapped: ViewMode = videoMode("button", true);
  expect(viewModeAfterTurn(phonePortrait, phoneLandscape, tapped)).toBe(tapped);
  expect(viewModeAfterTurn(phoneLandscape, phonePortrait, tapped)).toBe(tapped);
});

test("a phone that left the video view in landscape stays normal until it turns again", () => {
  expect(viewModeAfterTurn(phoneLandscape, { width: 844, height: 380, touch: true }, NORMAL)).toBe(NORMAL);
});

test("tablets and computers do not change when they turn or resize", () => {
  expect(viewModeAfterTurn(tabletPortrait, tabletLandscape, NORMAL)).toBe(NORMAL);
  expect(viewModeAfterTurn({ width: 600, height: 700, touch: false }, laptop, NORMAL)).toBe(NORMAL);
});
