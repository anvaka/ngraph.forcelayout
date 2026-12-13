// How far the camera may go, so the drawing can't be lost. It knows nothing about a page or a
// graph: the camera (orbit.js) gives it where it is, the view gives it the drawing, and it can be
// tried without a page (test/viewLimits.js).
//
// Three limits, all about what the user sees:
//
// - Out: the drawing gets no smaller than half the size at which it would fill what shows.
// - In: the smallest node gets no larger than what shows.
// - Across: the drawing's middle stays in what shows, and once the drawing is larger than that,
//   the middle of what shows stays in the drawing's box. So the drawing is always in view or a
//   zoom out away. Empty space inside the box (between a tree's branches, in its corners) is
//   part of the drawing, as the sea is part of a map: a limit that wanted a node on the screen
//   would put walls inside the drawing, where gaps are wider than the screen.
//
// A move never takes the camera farther out than it already is, and it is never pulled back: a
// camera that ended up out of reach (the layout moved, a new graph came) stays where it is, and
// every move toward the drawing is allowed.
//
// "What shows" is the free part of the canvas, out from under a panel (see visible.js).

// The drawing may shrink to this share of the size at which it fills what shows
const SMALLEST_SHARE = 0.5;

/**
 * Where the drawing shows for a camera. `camera`: {center, r, right, up, back, width, height,
 * fov}: the point it looks at, how far it is from it, its axes in the scene, the canvas in CSS
 * pixels, and the vertical field of view in radians. `drawing`: {box: [minX, minY, minZ, maxX,
 * maxY, maxZ], round, smallest}: the box around the nodes (with their size), whether to take the
 * ball around the box instead (a drawing with depth, which the user turns: a ball looks the same
 * from every side), and the diameter of the smallest node.
 *
 * Returns {x, y, width, height} in canvas pixels, with `depth` (how far the drawing's middle is
 * along the line of sight) and `smallest` (how many pixels wide the smallest node shows as far
 * away as the point the camera looks at). With depth the camera may be inside the ball: then
 * only `smallest` is given, with `inside`, and the drawing is all around (it can't be smaller
 * than what shows, nor out of view). Null when part of a flat drawing is behind the camera.
 */
export function drawingOnScreen(camera, drawing) {
  let b = drawing.box;
  let tan = Math.tan(camera.fov / 2);
  let smallest = drawing.smallest > 0 ? drawing.smallest * camera.height / 2 / tan / camera.r : 0;
  let eye = [0, 1, 2].map(i => camera.center[i] + camera.r * camera.back[i]);
  let project = (x, y, z) => {
    let v = [x - eye[0], y - eye[1], z - eye[2]];
    let depth = -dot(v, camera.back);
    if (!(depth > 0)) return null;
    let scale = camera.height / 2 / tan / depth;
    return {x: camera.width / 2 + dot(v, camera.right) * scale, y: camera.height / 2 - dot(v, camera.up) * scale, depth, scale};
  };
  let middle = project((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2);
  if (drawing.round) {
    let radius = 0.5 * Math.hypot(b[3] - b[0], b[4] - b[1], b[5] - b[2]);
    if (!middle || !(middle.depth > radius)) return {inside: true, smallest};
    let size = radius * middle.scale;
    return {x: middle.x - size, y: middle.y - size, width: 2 * size, height: 2 * size, depth: middle.depth, smallest};
  }
  if (!middle) return null;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (let i = 0; i < 8; ++i) {
    let p = project(b[i & 1 ? 3 : 0], b[i & 2 ? 4 : 1], b[i & 4 ? 5 : 2]);
    if (!p) return null;
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  return middle && {x: minX, y: minY, width: maxX - minX, height: maxY - minY, depth: middle.depth, smallest};
}

/**
 * How many times the picture may still grow (`closer`) and shrink (`farther`), for the drawing
 * as `drawingOnScreen()` found it and the free part of the canvas, `free`: {x, y, width,
 * height}. Each is at least 1: where a limit is passed already, the camera may stay.
 */
export function zoomRoom(shown, free) {
  let closer = shown.smallest > 0 ? Math.max(1, Math.max(free.width, free.height) / shown.smallest) : Infinity;
  if (shown.inside) return {closer, farther: Infinity};
  // How many times the drawing could grow before it fills what shows (a drawing of no size,
  // one node of no size, has no limit)
  let fits = Math.max(shown.width, shown.height) > 0 ?
    Math.min(free.width / Math.max(shown.width, 1e-9), free.height / Math.max(shown.height, 1e-9)) : 0;
  // It may shrink until it is SMALLEST_SHARE of the size at which it fills what shows
  let farther = fits > 0 ? Math.max(1, 1 / (SMALLEST_SHARE * fits)) : Infinity;
  return {closer, farther};
}

/**
 * How many pixels the drawing is out of reach, along the canvas's x and y: [x, y], positive
 * when it is too far right or down, negative when too far left or up, 0 within reach.
 */
export function outOfReach(shown, free) {
  if (shown.inside) return [0, 0];
  return [
    beyond(shown.x + shown.width / 2 - (free.x + free.width / 2), Math.max(shown.width, free.width) / 2),
    beyond(shown.y + shown.height / 2 - (free.y + free.height / 2), Math.max(shown.height, free.height) / 2)
  ];
}

/**
 * Pixels to move the picture back by, along x and y, so a move takes the drawing no farther out
 * of reach than it was: `now` and `before` are outOfReach() after and before the move.
 */
export function pullBack(now, before) {
  return now.map((out, i) => {
    let was = before[i];
    if (out > 0) return Math.max(0, out - Math.max(was, 0));
    if (out < 0) return Math.min(0, out - Math.min(was, 0));
    return 0;
  });
}

function beyond(offset, allowed) {
  if (offset > allowed) return offset - allowed;
  if (offset < -allowed) return offset + allowed;
  return 0;
}

function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
