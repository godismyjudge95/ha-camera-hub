// Pinch to zoom and drag to pan for a video.
//
// `frame` receives the gestures; `stage` (the element that holds the video)
// gets the transform. The picture always covers the frame: it cannot be
// moved past its edges or made smaller than the frame.
// - Touch: pinch with two fingers, drag with one while zoomed, double tap to
//   zoom in or back out.
// - Mouse and trackpad: pinch on the trackpad (a wheel event with ctrlKey),
//   the wheel while zoomed, drag while zoomed, double click.
//
// While the picture is not zoomed, one finger still scrolls the page
// (touch-action: pan-y), so a sticky video on a phone does not trap the
// page.

const MAX_SCALE = 6;
const DOUBLE_TAP_SCALE = 2.5;
const DOUBLE_TAP_MS = 300;
const DOUBLE_TAP_PX = 30;
// A pointer that moves less than this is a tap, not a drag.
const TAP_SLOP_PX = 8;

interface Point {
  x: number;
  y: number;
}

export interface ZoomState {
  scale: number;
  x: number;
  y: number;
}

export const NO_ZOOM: ZoomState = { scale: 1, x: 0, y: 0 };

// Keeps the picture over the whole frame. With transform-origin 0 0, a
// picture scaled by `scale` covers the frame while its offset is between
// size * (1 - scale) and 0.
export function clampZoom(state: ZoomState, width: number, height: number): ZoomState {
  const scale = Math.min(MAX_SCALE, Math.max(1, state.scale));
  if (scale === 1) return NO_ZOOM;
  const clamp = (value: number, size: number) => Math.min(0, Math.max(size * (1 - scale), value));
  return { scale, x: clamp(state.x, width), y: clamp(state.y, height) };
}

// Zooms to `scale` and keeps the picture point under `anchor` (frame
// coordinates) where it is.
export function zoomAround(state: ZoomState, scale: number, anchor: Point): ZoomState {
  const ratio = scale / state.scale;
  return {
    scale,
    x: anchor.x - (anchor.x - state.x) * ratio,
    y: anchor.y - (anchor.y - state.y) * ratio,
  };
}

export class ZoomPan {
  private state: ZoomState = NO_ZOOM;
  private readonly pointers = new Map<number, Point>();
  // The gesture in progress: where it started, and the state then.
  private gesture?: { state: ZoomState; center: Point; distance: number };
  private lastTap?: { time: number; point: Point };
  private downAt?: Point;
  private moved = false;
  // When a touch double tap last toggled the zoom. A browser that also sends
  // dblclick for it must not toggle it back.
  private touchToggledAt = 0;

  constructor(
    private readonly frame: HTMLElement,
    private readonly stage: HTMLElement,
    private readonly onChange: (state: ZoomState) => void = () => undefined,
  ) {
    frame.addEventListener("pointerdown", this.onDown);
    frame.addEventListener("pointermove", this.onMove);
    frame.addEventListener("pointerup", this.onUp);
    frame.addEventListener("pointercancel", this.onCancel);
    frame.addEventListener("wheel", this.onWheel, { passive: false });
    frame.addEventListener("dblclick", this.onDoubleClick);
    stage.style.transformOrigin = "0 0";
    this.apply();
  }

  get zoomed(): boolean {
    return this.state.scale > 1;
  }

  // True when the last pointer gesture moved the picture. A click handler
  // can then ignore the click that ends a drag.
  get dragged(): boolean {
    return this.moved;
  }

  reset(): void {
    this.set(NO_ZOOM);
  }

  destroy(): void {
    this.frame.removeEventListener("pointerdown", this.onDown);
    this.frame.removeEventListener("pointermove", this.onMove);
    this.frame.removeEventListener("pointerup", this.onUp);
    this.frame.removeEventListener("pointercancel", this.onCancel);
    this.frame.removeEventListener("wheel", this.onWheel);
    this.frame.removeEventListener("dblclick", this.onDoubleClick);
  }

  private set(state: ZoomState): void {
    const box = this.frame.getBoundingClientRect();
    const next = clampZoom(state, box.width, box.height);
    const changed = next.scale !== this.state.scale || next.x !== this.state.x || next.y !== this.state.y;
    this.state = next;
    this.apply();
    if (changed) this.onChange(next);
  }

  private apply(): void {
    const { scale, x, y } = this.state;
    this.stage.style.transform = scale === 1 ? "" : `translate(${x}px, ${y}px) scale(${scale})`;
    this.frame.style.touchAction = scale === 1 ? "pan-y" : "none";
  }

  private local(event: { clientX: number; clientY: number }): Point {
    const box = this.frame.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  }

  // Controls on top of the video (buttons, the PTZ pad) keep their own
  // gestures.
  private onControl(event: Event): boolean {
    return event.composedPath().some(
      (node) => node instanceof HTMLElement && node !== this.frame && node.matches("button, input, [data-no-zoom]"),
    );
  }

  private startGesture(): void {
    const points = [...this.pointers.values()];
    const center =
      points.length >= 2
        ? { x: (points[0].x + points[1].x) / 2, y: (points[0].y + points[1].y) / 2 }
        : points[0];
    const distance = points.length >= 2 ? Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) : 0;
    this.gesture = { state: this.state, center, distance };
  }

  private readonly onDown = (event: PointerEvent) => {
    if (this.onControl(event)) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    this.pointers.set(event.pointerId, this.local(event));
    if (this.pointers.size === 1) {
      this.downAt = this.local(event);
      this.moved = false;
    }
    if (this.pointers.size === 2 || this.zoomed) {
      this.frame.setPointerCapture(event.pointerId);
    }
    this.startGesture();
  };

  private readonly onMove = (event: PointerEvent) => {
    if (!this.pointers.has(event.pointerId) || !this.gesture) return;
    this.pointers.set(event.pointerId, this.local(event));
    const points = [...this.pointers.values()];
    const { state, center, distance } = this.gesture;
    if (points.length >= 2 && distance > 0) {
      const now = { x: (points[0].x + points[1].x) / 2, y: (points[0].y + points[1].y) / 2 };
      const scale = state.scale * (Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) / distance);
      const zoomed = zoomAround(state, Math.min(MAX_SCALE, Math.max(1, scale)), center);
      this.moved = true;
      this.set({ ...zoomed, x: zoomed.x + now.x - center.x, y: zoomed.y + now.y - center.y });
      event.preventDefault();
    } else if (points.length === 1 && state.scale > 1) {
      const dx = points[0].x - center.x;
      const dy = points[0].y - center.y;
      if (!this.moved && Math.hypot(dx, dy) < TAP_SLOP_PX) return;
      this.moved = true;
      this.set({ scale: state.scale, x: state.x + dx, y: state.y + dy });
      event.preventDefault();
    }
  };

  private readonly onUp = (event: PointerEvent) => {
    if (!this.pointers.has(event.pointerId)) return;
    const point = this.local(event);
    this.pointers.delete(event.pointerId);
    const tap =
      this.pointers.size === 0 &&
      !this.moved &&
      this.downAt !== undefined &&
      Math.hypot(point.x - this.downAt.x, point.y - this.downAt.y) < TAP_SLOP_PX;
    if (this.pointers.size > 0) this.startGesture();
    else this.gesture = undefined;
    // Mouse double clicks come as dblclick; touch double taps are counted
    // here, because not every web view sends dblclick for them.
    if (!tap || event.pointerType === "mouse") return;
    const now = Date.now();
    const last = this.lastTap;
    if (last && now - last.time < DOUBLE_TAP_MS && Math.hypot(point.x - last.point.x, point.y - last.point.y) < DOUBLE_TAP_PX) {
      this.lastTap = undefined;
      this.touchToggledAt = now;
      this.toggle(point);
    } else {
      this.lastTap = { time: now, point };
    }
  };

  private readonly onCancel = (event: PointerEvent) => {
    this.pointers.delete(event.pointerId);
    if (this.pointers.size > 0) this.startGesture();
    else this.gesture = undefined;
  };

  private readonly onWheel = (event: WheelEvent) => {
    // A plain wheel over an unzoomed video scrolls the page as usual.
    if (!event.ctrlKey && !this.zoomed) return;
    if (this.onControl(event)) return;
    event.preventDefault();
    const factor = Math.exp(-event.deltaY * (event.ctrlKey ? 0.01 : 0.002));
    const scale = Math.min(MAX_SCALE, Math.max(1, this.state.scale * factor));
    this.set(zoomAround(this.state, scale, this.local(event)));
  };

  private readonly onDoubleClick = (event: MouseEvent) => {
    if (this.onControl(event) || Date.now() - this.touchToggledAt < 600) return;
    this.toggle(this.local(event));
  };

  private toggle(point: Point): void {
    this.set(this.zoomed ? NO_ZOOM : zoomAround(this.state, DOUBLE_TAP_SCALE, point));
  }
}
