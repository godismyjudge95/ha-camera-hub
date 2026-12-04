// Where the cast cameras go on the TV (see cast-screen.ts).
//
// A Chromecast draws video on a hardware plane at the place of the video
// element's box, and drew it offset in a CSS grid. So the boxes are plain
// pixel rectangles: the live camera's box has exactly the 16:9 shape of
// the video, and the stills sit around it.

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TvLayout {
  live: Box;
  stills: Box[];
}

// The screen is split into n x n 16:9 units. The live camera takes
// (n - 1) x (n - 1) units at the top left; the stills fill the right column
// from the top, then the bottom row from the left: 2n - 1 places. On a
// 1280x720 TV with n = 4, the live camera is 960x540 and each still 320x180.
// Without stills in the bottom row, the layout moves down by half a unit,
// so the empty room is above and below it.
const MIN_UNITS = 4;

// `stills` cameras around the live one, in a `width` x `height` screen. The
// layout is centered and keeps 16:9; one camera alone takes all of it.
export function tvLayout(stills: number, width: number, height: number): TvLayout {
  const areaWidth = Math.floor(Math.min(width, (height * 16) / 9));
  const areaHeight = Math.floor((areaWidth * 9) / 16);
  const left = Math.floor((width - areaWidth) / 2);
  const top = Math.floor((height - areaHeight) / 2);
  if (stills === 0) return { live: { x: left, y: top, width: areaWidth, height: areaHeight }, stills: [] };
  let units = MIN_UNITS;
  while (2 * units - 1 < stills) units++;
  const unitWidth = Math.floor(areaWidth / units);
  const unitHeight = Math.floor((unitWidth * 9) / 16);
  const shift = stills < units ? Math.floor(unitHeight / 2) : 0;
  const box = (column: number, row: number, size = 1): Box => ({
    x: left + column * unitWidth,
    y: top + shift + row * unitHeight,
    width: size * unitWidth,
    height: size * unitHeight,
  });
  const places = [
    ...Array.from({ length: units }, (_, row) => box(units - 1, row)),
    ...Array.from({ length: units - 1 }, (_, column) => box(column, units - 1)),
  ];
  return { live: box(0, 0, units - 1), stills: places.slice(0, stills) };
}
