// How much of the screen the card uses. "normal": the card in its dashboard,
// with the camera tiles, the alerts or the phone's tabs. "video": only the
// main view (one camera, or the pinned grid) with its controls, over the
// whole screen.

// What put the card in the video view: a tap on Fullscreen, or a phone that
// turned to landscape.
export type VideoCause = "button" | "turn";

// How the video view covers the screen. "native": the browser's fullscreen.
// "overlay": a fixed layer over the page, above Home Assistant's header and
// sidebar, where the Fullscreen API is missing (an iPhone, some web views)
// or the browser refused it. A turn of the phone is not a tap, and the
// browser allows fullscreen only after a tap, so a turn gives the overlay.
export type VideoSurface = "native" | "overlay";

export type ViewMode = { mode: "normal" } | { mode: "video"; cause: VideoCause; surface: VideoSurface };

export const NORMAL: ViewMode = { mode: "normal" };

export function videoMode(cause: VideoCause, fullscreenEnabled: boolean): ViewMode {
  return { mode: "video", cause, surface: cause === "button" && fullscreenEnabled ? "native" : "overlay" };
}

// The browser window (CSS pixels), and whether its main input is touch.
export interface Screen {
  width: number;
  height: number;
  touch: boolean;
}

// A touch screen whose short side is below this is a phone. The card uses
// the phone layout below the same width.
export const PHONE_MAX_WIDTH = 700;

const landscape = (screen: Screen) => screen.width > screen.height;

// A phone shows the video alone when it turns to landscape, and the card
// again when it turns back to portrait. A video view that the user asked
// for with Fullscreen stays when the phone turns. Tablets and computers do
// not change, nor does a computer's window that the user makes narrow.
export function viewModeAfterTurn(before: Screen, after: Screen, view: ViewMode): ViewMode {
  const phone = after.touch && Math.min(after.width, after.height) < PHONE_MAX_WIDTH;
  if (!phone || landscape(before) === landscape(after)) return view;
  if (landscape(after)) return view.mode === "video" ? view : videoMode("turn", false);
  return view.mode === "video" && view.cause === "turn" ? NORMAL : view;
}
