import type { HubCamera } from "../ha-types";

const ASPECT = 16 / 9;
// A camera's sub stream is about 640 px wide. Up to this cell width it
// still looks sharp, and it costs a weak device much less to decode than
// the main stream (up to 2960x1668). A wider cell plays the main stream.
export const MAIN_STREAM_MIN_WIDTH = 960;

// Phone: under the sticky grid stay the tab bar (about 70 px) and a strip of
// the open tab, so the tabs stay usable.
const PHONE_BELOW_GRID = 70 + 140;

// Phone: the most height the grid can take, from its top on screen. Up to
// this height each pinned camera keeps the full width, as one camera alone
// does; more cameras than fit make the cells smaller.
export function phoneGridMaxHeight(viewportHeight: number, gridTop: number): number {
  return Math.max(0, viewportHeight - gridTop - PHONE_BELOW_GRID);
}

export interface GridShape {
  columns: number;
  // The width of one 16:9 cell, in CSS pixels.
  cellWidth: number;
}

// The number of columns that gives `count` 16:9 cells the most room in a box
// `width` wide and at most `maxHeight` high, with `gap` between the cells.
export function gridShape(count: number, width: number, maxHeight: number, gap: number): GridShape {
  let best: GridShape = { columns: 1, cellWidth: 0 };
  for (let columns = 1; columns <= Math.max(1, count); columns++) {
    const rows = Math.ceil(count / columns);
    const byWidth = (width - gap * (columns - 1)) / columns;
    const byHeight = ((maxHeight - gap * (rows - 1)) / rows) * ASPECT;
    const cellWidth = Math.floor(Math.max(0, Math.min(byWidth, byHeight)));
    if (cellWidth > best.cellWidth) best = { columns, cellWidth };
  }
  return best;
}

// The stream a grid cell plays: the sub stream, unless the cell is wide
// enough to show the main stream's detail or the camera has no sub stream.
export function cellStream(camera: HubCamera, cellWidth: number): string {
  if (!camera.fallback_stream || cellWidth >= MAIN_STREAM_MIN_WIDTH) return camera.stream;
  return camera.fallback_stream;
}
