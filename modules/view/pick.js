// Which node is under a point of the canvas. Picking runs on the CPU, from the layout's own
// positions, and only when someone asks (a press, a hover module, a selection box).
//
// It works as a bubble cursor with a capped reach: a point inside a node's disc picks that node;
// otherwise the node whose disc edge is nearest wins, if it is within `reach` pixels. Overlapping
// discs go to the node drawn last in 2D, and to the nearest one in 3D. The result also says how
// clearly it won (`gap`): how much farther the next node is.
//
// A disc is the one drawn: at least `minPixels` wide (wider for larger nodes, by the square root
// of their size, as the node shader draws them), and no wider than its room where nodes crowd.
// So the dot that shows is the dot that picks, at any zoom.
//
// A node may have a width and a height (see `shapes` below): then a point inside its outline
// picks it (a box, an ellipse, a diamond: `kinds`), and the reach is measured from its border.
// In 2D that is exact, also in a view that is turned. With depth such a node is taken as it
// would show from straight ahead. A dot (a size that is one number) is picked as a disc,
// whatever its outline.
//
// In 2D the point becomes a point of the scene and the positions are scanned there, with no
// projection (0.1 ms at 100k nodes, 0.9 ms at 1M on an M4 Max). Only the few nodes near it are
// projected, to measure them in pixels. In 3D every node is projected (0.6 ms at 100k, 5 ms at 1M).
import {ORIGIN, Z_NORMAL} from './math.js';
import {KINDS, shapeDistance, cornerRadius} from './shapes.js';

const onScreen = {x: 0, y: 0, w: 0};
const planePoint = [0, 0, 0], stepX = [0, 0, 0], stepY = [0, 0, 0];

/**
 * `state`:
 * - `pos`, `D`: the layout's `store.pos`, `D` numbers per row;
 * - `count`: rows to look at;
 * - `sizes`: diameter of each row's disc in scene units (of a box: its diagonal), and `maxSize`
 *   the largest of them;
 * - optional `shapes`: two numbers per row, a disc's diameter and 0 or a box's width and height
 *   (as collectNodes() gives them). Without it every node is a disc;
 * - optional `kinds`: the outline of each row (KINDS of shapes.js; without it a node with sides
 *   is a box), and `corners`, the radius of each box's corners as a share of its shorter side
 *   (without it boxes have square corners);
 * - `projector`: the camera of this frame (see math.js);
 * - optional, as the view draws the discs: `minPixels` (the smallest drawn diameter in pixels),
 *   `baseSize` (the size drawn `minPixels` wide; larger sizes grow by the square root) and
 *   `rooms` (each row's largest diameter in scene units where nodes crowd; 0: no limit).
 *
 * `sx`, `sy`: the point, in CSS pixels of the canvas. `reach`: pixels from a disc's edge within
 * which a node still counts. Row `sticky` (the hovered node, or -1) gets `bonus` more pixels.
 * Nodes up to `margin` pixels beyond the reach are looked at too, to measure the gap.
 *
 * Returns {row, distance, inside, covers, x, y, radius, gap} or null: `distance` is in pixels
 * from the disc's edge (0 inside), `covers` how many discs the point is inside, `x`, `y` and
 * `radius` are the disc on the canvas (for a box: its middle and half its shorter side), and
 * `gap` is how many pixels farther the next nearest node
 * is (Infinity: none within reach + margin). The gap ignores the bonus: being hovered helps a
 * node win, not look clearly nearer, so a press decides the same for a mouse that hovers and a
 * finger that doesn't. It is negative when the bonus won over a nearer node.
 */
export function pickNode(state, sx, sy, reach, sticky = -1, bonus = 0, margin = 0) {
  let best = {
    row: -1, inside: false, covers: 0, score: Infinity, distance: 0, x: 0, y: 0, w: 0, radius: 0,
    // The two nearest disc edges seen (no bonus), for the gap
    near1: Infinity, near1Row: -1, near2: Infinity
  };
  let around = reach + bonus + margin;
  let flat = state.D < 3;
  if (!flat || !scanPlane(state, sx, sy, reach, around, sticky, bonus, best)) {
    scanAll(state, sx, sy, reach, around, sticky, bonus, best, !flat);
  }
  if (best.row < 0) return null;
  let next = best.near1Row === best.row ? best.near2 : best.near1;
  return {
    row: best.row, distance: best.distance, inside: best.inside, covers: best.covers,
    x: best.x, y: best.y, radius: best.radius, gap: next - best.distance
  };
}

/**
 * Rows whose disc touches the rectangle between two canvas points (CSS pixels), for a selection box
 */
export function nodesInRect(state, x0, y0, x1, y1) {
  let left = Math.min(x0, x1), right = Math.max(x0, x1);
  let top = Math.min(y0, y1), bottom = Math.max(y0, y1);
  let {pos, D, count, projector} = state;
  let rows = [];
  for (let i = 0, j = 0; i < count; ++i, j += D) {
    if (!projector.toScreen(pos[j], D > 1 ? pos[j + 1] : 0, D > 2 ? pos[j + 2] : 0, onScreen)) continue;
    let pixelsPerUnit = projector.pixelsPerUnit(onScreen.w);
    let dx = onScreen.x < left ? left - onScreen.x : (onScreen.x > right ? onScreen.x - right : 0);
    let dy = onScreen.y < top ? top - onScreen.y : (onScreen.y > bottom ? onScreen.y - bottom : 0);
    if (isBoxRow(state, i)) {
      boxHalf(state, i, pixelsPerUnit, half);
      if (dx <= half.x && dy <= half.y) rows.push(i);
      continue;
    }
    let radius = discRadius(state, i, pixelsPerUnit);
    if (dx * dx + dy * dy <= radius * radius) rows.push(i);
  }
  return rows;
}

/**
 * Every row's place on the canvas: {x, y, radius, onScreen, width, height}, with x and y in CSS
 * pixels (NaN behind the camera), the disc's radius in pixels (of a box: half its diagonal), and
 * onScreen 1 for rows in front of the camera and inside the canvas.
 */
export function projectAll(state) {
  let {pos, D, count, projector, sizes} = state;
  let m = projector.mvp, width = projector.width, height = projector.height;
  // NaN: behind the camera
  let xs = new Float32Array(count).fill(NaN), ys = new Float32Array(count).fill(NaN), visible = new Uint8Array(count);
  let radius = new Float32Array(count), scale = new Float32Array(count);
  for (let i = 0, j = 0; i < count; ++i, j += D) {
    let x = pos[j], y = D > 1 ? pos[j + 1] : 0, z = D > 2 ? pos[j + 2] : 0;
    let w = m[3] * x + m[7] * y + m[11] * z + m[15];
    if (!(w > 0)) continue;
    let px = ((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) * 0.5 * width;
    let py = (1 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w) * 0.5 * height;
    xs[i] = px;
    ys[i] = py;
    scale[i] = projector.pixelsPerUnit(w);
    radius[i] = sizes ? sizes[i] * 0.5 * scale[i] : 0;
    visible[i] = px >= 0 && py >= 0 && px <= width && py <= height ? 1 : 0;
  }
  return {x: xs, y: ys, radius, scale, onScreen: visible, width, height};
}

// How many nodes depthNear() looks at, at most (every k-th of more)
const DEPTH_SAMPLE = 4000;

/**
 * How far from the camera the nodes near a point of the canvas are: the middle one of the
 * depths of the nodes that show within `radius` pixels of (sx, sy), or of all that show on the
 * canvas when none is that near. Null when no node shows. The camera turns and zooms about that
 * depth, so that it is about what the user looks at.
 */
export function depthNear(state, sx, sy, radius) {
  let {pos, D, count, projector} = state;
  let m = projector.mvp, width = projector.width, height = projector.height;
  let near = [], all = [];
  let stride = Math.max(1, Math.floor(count / DEPTH_SAMPLE));
  for (let i = 0; i < count; i += stride) {
    let j = i * D;
    let x = pos[j], y = D > 1 ? pos[j + 1] : 0, z = D > 2 ? pos[j + 2] : 0;
    // (the depth along the line of sight, for a camera with perspective)
    let w = m[3] * x + m[7] * y + m[11] * z + m[15];
    if (!(w > 0)) continue;
    let px = ((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) * 0.5 * width;
    let py = (1 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w) * 0.5 * height;
    if (!(px >= 0 && py >= 0 && px <= width && py <= height)) continue;
    all.push(w);
    if (Math.hypot(px - sx, py - sy) <= radius) near.push(w);
  }
  let depths = near.length ? near : all;
  return depths.length ? middleOf(depths) : null;
}

/**
 * The middle of the nodes that show on the canvas: {x, y, depth}, the middle one of their places
 * across, of their places down (pixels) and of their depths. Null when no node shows. The camera
 * turns about it, so what is in view stays in view while it turns.
 */
export function shownMiddle(state) {
  let {pos, D, count, projector} = state;
  let m = projector.mvp, width = projector.width, height = projector.height;
  let xs = [], ys = [], depths = [];
  let stride = Math.max(1, Math.floor(count / DEPTH_SAMPLE));
  for (let i = 0; i < count; i += stride) {
    let j = i * D;
    let x = pos[j], y = D > 1 ? pos[j + 1] : 0, z = D > 2 ? pos[j + 2] : 0;
    let w = m[3] * x + m[7] * y + m[11] * z + m[15];
    if (!(w > 0)) continue;
    let px = ((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) * 0.5 * width;
    let py = (1 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w) * 0.5 * height;
    if (!(px >= 0 && py >= 0 && px <= width && py <= height)) continue;
    xs.push(px);
    ys.push(py);
    depths.push(w);
  }
  if (!xs.length) return null;
  return {x: middleOf(xs), y: middleOf(ys), depth: middleOf(depths)};
}

function middleOf(values) {
  values.sort((a, b) => a - b);
  return values[Math.floor(values.length / 2)];
}

// 2D: scan in the plane z = 0. Returns false when the camera can't map pixels to that plane well
// enough (then every node is projected instead).
function scanPlane(state, sx, sy, reach, around, sticky, bonus, best) {
  let projector = state.projector;
  // Looking away from the plane: nothing is under the point
  if (!projector.onPlane(sx, sy, ORIGIN, Z_NORMAL, planePoint)) return true;
  if (!projector.onPlane(sx + 1, sy, ORIGIN, Z_NORMAL, stepX) ||
      !projector.onPlane(sx, sy + 1, ORIGIN, Z_NORMAL, stepY)) return false;
  // Units of the scene per pixel near the point, with room for a tilted camera
  let unitsPerPixel = 1.25 * Math.max(distance3(planePoint, stepX), distance3(planePoint, stepY));
  if (!Number.isFinite(unitsPerPixel)) return false;

  let near = around * unitsPerPixel;
  // The widest a node can be drawn here, in scene units (the room only makes discs smaller)
  let least = Math.max(minDiameter(state, state.maxSize), state.shapes ? DIAGONAL * (state.minPixels || 0) : 0);
  let limit = near + Math.max(state.maxSize, least * unitsPerPixel) * 0.5;
  let {pos, D, count, sizes} = state;
  let cx = planePoint[0], cy = planePoint[1];
  // -1 when the view mirrors the scene: a triangle points up on the screen (as the shader draws it)
  let m = projector.mvp;
  let upright = m && m[0] * m[5] - m[4] * m[1] < 0 ? -1 : 1;
  for (let i = 0, j = 0; i < count; ++i, j += D) {
    let dx = pos[j] - cx;
    if (dx > limit || dx < -limit) continue;
    let y = D > 1 ? pos[j + 1] : 0;
    let dy = y - cy;
    if (dy > limit || dy < -limit) continue;
    let box = isBoxRow(state, i);
    let across = box ? DIAGONAL * (state.minPixels || 0) : minDiameter(state, sizes[i]);
    let within = near + Math.max(sizes[i], across * unitsPerPixel) * 0.5;
    if (dx * dx + dy * dy > within * within) continue;
    if (!projector.toScreen(pos[j], y, 0, onScreen)) continue;
    let pixelsPerUnit = projector.pixelsPerUnit(onScreen.w);
    if (box) {
      // Along the layout's axes, as the box lies: right in a view that is turned too
      boxHalf(state, i, pixelsPerUnit, half);
      // The point from the node's middle: dx and dy run the other way
      rank(best, i, boxDistance(state, i, -dx * pixelsPerUnit, -dy * pixelsPerUnit * upright, half), Math.min(half.x, half.y), reach, sticky, bonus, false);
    } else {
      let radius = discRadius(state, i, pixelsPerUnit);
      rank(best, i, Math.hypot(onScreen.x - sx, onScreen.y - sy) - radius, radius, reach, sticky, bonus, false);
    }
  }
  return true;
}

function scanAll(state, sx, sy, reach, around, sticky, bonus, best, depth) {
  let {pos, D, count, projector} = state;
  let m = projector.mvp, width = projector.width, height = projector.height;
  let far = around;
  for (let i = 0, j = 0; i < count; ++i, j += D) {
    let x = pos[j], y = D > 1 ? pos[j + 1] : 0, z = D > 2 ? pos[j + 2] : 0;
    let w = m[3] * x + m[7] * y + m[11] * z + m[15];
    if (!(w > 0)) continue;
    let px = ((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) * 0.5 * width;
    let pixelsPerUnit = projector.pixelsPerUnit(w);
    let box = isBoxRow(state, i);
    let radius;
    if (box) {
      boxHalf(state, i, pixelsPerUnit, half);
      radius = Math.hypot(half.x, half.y);
    } else {
      radius = discRadius(state, i, pixelsPerUnit);
    }
    let limit = far + radius;
    if (px - sx > limit || sx - px > limit) continue;
    let py = (1 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w) * 0.5 * height;
    if (py - sy > limit || sy - py > limit) continue;
    onScreen.x = px; onScreen.y = py; onScreen.w = w;
    if (box) rank(best, i, boxDistance(state, i, sx - px, py - sy, half), Math.min(half.x, half.y), reach, sticky, bonus, depth);
    else rank(best, i, Math.hypot(px - sx, py - sy) - radius, radius, reach, sticky, bonus, depth);
  }
}

// Keeps the better of `best` and the row at `onScreen`, whose border is `distance` pixels from
// the point (below 0: the point is inside the node)
function rank(best, row, distance, radius, reach, sticky, bonus, depth) {
  let edge = Math.max(distance, 0);
  let own = edge - (row === sticky ? bonus : 0);
  if (edge < best.near1) {
    best.near2 = best.near1;
    best.near1 = edge;
    best.near1Row = row;
  } else if (edge < best.near2) {
    best.near2 = edge;
  }
  if (distance <= 0) {
    best.covers += 1;
    if (best.inside) {
      // Inside several discs: the hovered one, then the one on top
      if (best.row === sticky) return;
      if (row !== sticky && (depth ? onScreen.w >= best.w : row < best.row)) return;
    }
    best.inside = true;
    best.score = -Infinity;
    keep(best, row, 0, radius);
    return;
  }
  if (best.inside) return;
  if (own > reach || own >= best.score) return;
  best.score = own;
  keep(best, row, distance, radius);
}

function keep(best, row, distance, radius) {
  best.row = row;
  best.distance = distance;
  best.x = onScreen.x;
  best.y = onScreen.y;
  best.w = onScreen.w;
  best.radius = radius;
}

/**
 * The radius in pixels of row `row`'s disc as drawn, `pixelsPerUnit` where it is: its size, at
 * least the smallest drawn diameter (grown by the square root of its size), at most its room.
 * Flags (hovered, selected) draw it larger still; picking doesn't count that.
 */
export function discRadius(state, row, pixelsPerUnit) {
  let size = state.sizes[row];
  let diameter = Math.max(size * pixelsPerUnit, minDiameter(state, size));
  let rooms = state.rooms;
  if (rooms && rooms[row] > 0) diameter = Math.min(diameter, rooms[row] * pixelsPerUnit);
  return diameter * 0.5;
}

// A box is at least `minPixels` on each side: across its corners that is this many times as much
const DIAGONAL = Math.SQRT2;
const half = {x: 0, y: 0};

function isBoxRow(state, row) {
  return !!state.shapes && state.shapes[2 * row + 1] > 0;
}

/**
 * Half the sides in pixels of row `row`'s box as drawn, `pixelsPerUnit` where it is: each side at
 * least the smallest drawn size (the node shader's rule). Written to `out` ({x, y}).
 */
export function boxHalf(state, row, pixelsPerUnit, out) {
  let shapes = state.shapes, min = state.minPixels || 0;
  out.x = Math.max(shapes[2 * row] * pixelsPerUnit, min) * 0.5;
  out.y = Math.max(shapes[2 * row + 1] * pixelsPerUnit, min) * 0.5;
  return out;
}

// Pixels from the border of row `row`'s outline, with half sides `box`, to a point `x`, `y` from
// its middle, y up (below 0 inside it)
function boxDistance(state, row, x, y, box) {
  let kind = state.kinds ? state.kinds[row] : KINDS.rect;
  return shapeDistance(kind, x, y, box.x, box.y, cornerRadius(kind, box.x, box.y, state.corners ? state.corners[row] : 0));
}

// The smallest diameter in pixels the view draws a node of `size` at (the node shader's rule)
function minDiameter(state, size) {
  let min = state.minPixels;
  return min > 0 ? min * Math.sqrt(Math.max(size / (state.baseSize || 1), 1)) : 0;
}

function distance3(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}
