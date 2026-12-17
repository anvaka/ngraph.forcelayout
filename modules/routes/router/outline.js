// The outline of a node: what lines are routed around, and where they end.
//
// A table is a box (a `rect`). Any other node has the outline the view draws it with
// (shapes.js of the view): a disc, a pill, a box with round corners, an ellipse, a diamond, a
// hexagon or a triangle, in the box of its width and height. Three questions about it are all
// the router asks:
//   - how far a point is from it (its signed distance, below 0 inside): the grid's prices;
//   - where a level or upright line crosses it (a span): where a line that comes in straight
//     ends, how much room there is in front of an end, the gaps between nodes, and how near the
//     spreading pass may move a run;
//   - which part of it faces each way (a side's band): where a line may end on that side.
// So a disc is in the way as a disc, and the corner of its box is open room.
//
// The boxes, pills, discs and boxes with round corners are answered in closed form, in the
// terms of their edges: a table's answers are the very numbers the router had for a box. The
// other shapes are answered with the view's distance (borderAcross()), and what does not depend
// on their size (where each is widest, which part faces which way) is found once per shape and
// proportion and kept (`profiles`, one map per router).
import {KINDS, ALIASES, shapeDistance, borderAcross} from '../../view/shapes.js';

/** The sides of an outline, and for each the axis a line runs along to end there and its way out */
export const SIDES = {left: {axis: 0, s: -1}, right: {axis: 0, s: 1}, top: {axis: 1, s: -1}, bottom: {axis: 1, s: 1}};

// An end keeps this far off the ends of its side's band: off a box's corner (a line that meets a
// box at its corner reads as touching the corner), and off where a disc's side turns into its
// top (so two ends on neighbouring sides, as a loop has, never meet at one point)
const CORNER_OFF = 0.3;
// Lines across a shape that its profile samples (see profileOf())
const SAMPLES = 65;

/** The kind (KINDS of the view's shapes.js) of a shape's name, or -1 when it is not one */
export function kindNamed(name) {
  if (name === undefined || name === null) return KINDS.rect;
  const known = typeof name === 'string' ? (ALIASES[name] || name) : '';
  return Object.prototype.hasOwnProperty.call(KINDS, known) ? KINDS[known] : -1;
}

/**
 * The outline of a table {x, y, width, height} (x, y its middle, y down) of `kind`, with corners
 * of radius `corner` (a box's; a disc's and a pill's are half the shorter side, the other shapes
 * have none). `profiles`: a map the profiles of shapes are kept in.
 */
export function outlineOf(table, kind, corner, profiles) {
  const hx = table.width / 2, hy = table.height / 2;
  const box = {left: table.x - hx, top: table.y - hy, right: table.x + hx, bottom: table.y + hy};
  const round = kind <= KINDS.rect;
  const radius = kind === KINDS.disc ? Math.min(hx, hy) : kind === KINDS.box ? Math.min(Math.max(+corner || 0, 0), hx, hy) : 0;
  // (per axis: the spans of other shapes, as lines at one place are asked again and again)
  const known = round ? null : [new Map(), new Map()];
  const profile = round ? null : profileOf(kind, hx, hy, profiles);
  // (`square`: a box with square corners, a table; it reaches across as far as its box)
  const outline = {box, kind, radius, square: round && radius === 0, x: table.x, y: table.y, distance, span, hull, band, facing};
  return outline;

  /** Signed distance from (x, y), y down: below 0 inside */
  function distance(x, y) {
    if (round) {
      const qx = Math.max(box.left + radius - x, x - box.right + radius), qy = Math.max(box.top + radius - y, y - box.bottom + radius);
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - radius;
    }
    return shapeDistance(kind, x - table.x, table.y - y, hx, hy, radius);
  }

  /**
   * Where a line crosses the outline: a level line at y = u when `axis` is 0 (the x where it goes
   * in and out), an upright one at x = u when 1 (the y). [lo, hi], or null where it misses.
   */
  function span(axis, u) {
    if (round) return roundSpan(axis, u, 0);
    const list = known[axis];
    if (list.has(u)) return list.get(u);
    const local = axis === 0 ? table.y - u : u - table.x;
    const found = borderAcross(kind, axis, local, hx, hy, radius);
    const out = !found ? null : axis === 0 ? [table.x + found[0], table.x + found[1]] : [table.y - found[1], table.y - found[0]];
    list.set(u, out);
    return out;
  }

  // A box's span: its sides, short of the corner's circle near its ends. `edge`: how far into the
  // corner's circle at most (a line at the very end of the extent still meets its arc)
  function roundSpan(axis, u, edge) {
    const [lo, hi, a0, a1] = axis === 0 ? [box.top, box.bottom, box.left, box.right] : [box.left, box.right, box.top, box.bottom];
    if (!edge && !(u > lo && u < hi)) return null;
    if (radius > 0) {
      const into = Math.min(u < lo + radius ? lo + radius - u : u > hi - radius ? u - (hi - radius) : 0, radius);
      if (into > 0) {
        const inset = radius - Math.sqrt(Math.max(radius * radius - into * into, 0));
        return [a0 + inset, a1 - inset];
      }
    }
    return [a0, a1];
  }

  /**
   * The spans of all lines along `axis` between `from` and `to` across (not at them), as one
   * [lo, hi]: how far the outline reaches across a run that passes it. null if none meets it.
   */
  function hull(axis, from, to) {
    const [lo, hi] = axis === 0 ? [box.top, box.bottom] : [box.left, box.right];
    const a = Math.max(from, lo), b = Math.min(to, hi);
    if (!(a < b)) return null;
    if (round) {
      if (radius === 0 || (b > lo + radius && a < hi - radius)) return axis === 0 ? [box.left, box.right] : [box.top, box.bottom];
      // (short of the flat part: widest at the place nearest it)
      return roundSpan(axis, b <= lo + radius ? b : a, 1);
    }
    // The outline is convex: each end of the span is farthest out at one place across, so over a
    // range it is farthest at that place, or at the end of the range nearest it
    const [atLo, atHi] = profile.widest[axis];
    const across = axis === 0 ? hy : hx, middle = axis === 0 ? table.y : table.x;
    // (the profile's places run with y up; a hair inside the range, where the line still meets it)
    const place = f => Math.min(Math.max(middle + (axis === 0 ? -f : f) * across, a + 1e-9 * across), b - 1e-9 * across);
    const s0 = span(axis, place(atLo)), s1 = span(axis, place(atHi));
    if (!s0 && !s1) return null;
    return [Math.min(s0 ? s0[0] : Infinity, s1 ? s1[0] : Infinity), Math.max(s0 ? s0[1] : -Infinity, s1 ? s1[1] : -Infinity)];
  }

  /**
   * The band of a side ('left', 'right', 'top', 'bottom'): the part across it where the outline
   * faces that way more than it faces the others (its normal within 45° of the side's way), held
   * CORNER_OFF off its ends; at least its middle, or for a side that is a point (a diamond's
   * tip), the place where the outline reaches out farthest. [lo, hi] across, in world terms (y
   * down), and its middle: [lo, hi, middle].
   */
  function band(side) {
    const [lo, hi] = facing(side);
    const keepLo = lo + CORNER_OFF, keepHi = hi - CORNER_OFF;
    if (keepLo <= keepHi) return [keepLo, keepHi, (lo + hi) / 2];
    return [(lo + hi) / 2, (lo + hi) / 2, (lo + hi) / 2];
  }

  /**
   * The part of the outline that faces `side`'s way (its normal within 45° of it), all of it:
   * [lo, hi] across, in world terms. A side that is a point (a diamond's tip) is [tip, tip].
   */
  function facing(side) {
    const {axis, s} = SIDES[side];
    const across = axis === 0 ? hy : hx, middle = axis === 0 ? table.y : table.x;
    let lo, hi;
    if (round) {
      // the flat part, and of each corner's circle the half that faces this way
      const inner = across - radius + radius * Math.SQRT1_2;
      lo = middle - inner;
      hi = middle + inner;
    } else {
      // (the profile's places run with y up: a level line's band, mirrored)
      const [f0, f1] = profile.bands[side];
      lo = middle + (axis === 0 ? -f1 : f0) * across;
      hi = middle + (axis === 0 ? -f0 : f1) * across;
    }
    if (lo < hi) return [lo, hi];
    // (a side that is a point: where the outline reaches out farthest that way; the profile's
    // ends run with y up, so the top is the upright line's high end)
    const tip = round ? middle : middle + (axis === 0 ? -1 : 1) * across * profile.widest[axis][(s < 0) === (axis === 0) ? 0 : 1];
    return [tip, tip];
  }
}

/**
 * What a shape of `kind` with half sides hx, hy has wherever it is, in shares of its half sides
 * (y up): per axis, the places across where its span reaches lowest and highest (`widest`), and
 * per side the band that faces that way (`bands`). Sampled on SAMPLES lines each way.
 */
function profileOf(kind, hx, hy, profiles) {
  // (found for the proportion as the key has it, so a profile is the same whichever node of
  // nearly that proportion asked first)
  const ratio = +(hx / hy).toPrecision(8);
  const key = kind + ':' + ratio;
  if (profiles && profiles.has(key)) return profiles.get(key);
  const unit = [ratio, 1];   // (half sides with hy 1: the slopes are in the shape's own terms)
  const widest = [], bands = {};
  for (const axis of [0, 1]) {
    const across = axis === 0 ? unit[1] : unit[0];
    const places = [], spans = [];
    for (let i = 0; i < SAMPLES; ++i) {
      const f = (2 * (i + 0.5)) / SAMPLES - 1;
      const found = borderAcross(kind, axis, f * across, unit[0], unit[1], 0);
      if (found) { places.push(f); spans.push(found); }
    }
    let atLo = 0, atHi = 0;
    for (let i = 0; i < spans.length; ++i) {
      if (spans[i][0] < spans[atLo][0]) atLo = i;
      if (spans[i][1] > spans[atHi][1]) atHi = i;
    }
    widest[axis] = [places[atLo], places[atHi]];
    // A side faces its way where the outline leans less than 45° off across: its span's end
    // moves along the line by no more than the line moves across
    const facing = (end, extreme) => {
      const slope = i => (spans[i + 1][end] - spans[i][end]) / ((places[i + 1] - places[i]) * across);
      let first = -1, last = -1;
      for (let i = 0; i + 1 < spans.length; ++i) {
        if (Math.abs(slope(i)) <= 1 + 1e-9) {
          if (first < 0) first = i;
          last = i + 1;
        }
      }
      return first < 0 ? [places[extreme], places[extreme]] : [places[first], places[last]];
    };
    const [lowSide, highSide] = axis === 0 ? ['left', 'right'] : ['bottom', 'top'];
    bands[lowSide] = facing(0, atLo);
    bands[highSide] = facing(1, atHi);
  }
  const profile = {widest, bands};
  if (profiles) profiles.set(key, profile);
  return profile;
}
