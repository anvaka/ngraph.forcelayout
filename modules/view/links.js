// How each link is drawn: its width, its dashes and the length of its heads. Each is one value
// for every link, or `link => value`, as linkColor is. A length is a number of CSS pixels (it
// keeps its size on the screen at any zoom), or `{scene: n}`, scene units (it grows and shrinks
// with the nodes: the width of a lane on a map, of a pass between two players).
//
// The GPU gets four numbers per link, `look`: width, head length, dash on, dash off. Pixels are
// positive and scene units negative; a head of 0 takes the default (HEAD_SIZE, or 4 widths), a
// dash of 0 is a solid line. When no option is a function the four are one constant for all
// links and no buffer is made.

/** The default length of a head in CSS pixels, when it is not under 4 widths */
export const HEAD_SIZE = 9;

/** The options this file reads, with what each takes, for errors */
export const LINK_LOOK = {
  linkWidth: 'a width: CSS pixels, {scene: n}, or link => one of those',
  linkArrowSize: 'the length of a head: CSS pixels, {scene: n}, or link => one of those',
  linkDash: '[on, off] in CSS pixels, {scene: [on, off]}, null (solid), or link => one of those',
  linkGap: 'room between a link and its node: CSS pixels, or {scene: n}'
};

/**
 * A length as the GPU takes it: CSS pixels as they are, scene units negative. `what` names the
 * value in an error.
 */
export function lengthOf(value, what) {
  if (typeof value === 'number' && value >= 0 && value < Infinity) return value;
  if (value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).length === 1) {
    let scene = value.scene;
    if (typeof scene === 'number' && scene >= 0 && scene < Infinity) return -scene;
  }
  throw new Error(`${what} is a number of CSS pixels or {scene: n}, n scene units, not ${show(value)}`);
}

/** [on, off] of a dash as the GPU takes them, [0, 0] for a solid line */
export function dashOf(value, what) {
  if (value === null || value === undefined || value === false) return [0, 0];
  let scene = value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).length === 1 && Array.isArray(value.scene);
  let pair = scene ? value.scene : value;
  if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(v => typeof v === 'number' && v >= 0 && v < Infinity) || !(pair[0] > 0)) {
    throw new Error(`${what} is [on, off] in CSS pixels or {scene: [on, off]}, on above 0, or null for a solid line, not ${show(value)}`);
  }
  return scene ? [-pair[0], -pair[1]] : [pair[0], pair[1]];
}

/**
 * The look of every link from the settings: {constant, of(link, out, at)}. `constant` is the
 * four numbers when they are the same for every link (then `of` is null); `of` writes a link's
 * four numbers into `out` at `at`. Values are checked here (a constant) or per link (a function).
 */
export function linkLook(settings) {
  let width = settings.linkWidth === undefined ? 1 : settings.linkWidth;
  let head = settings.linkArrowSize;
  let dash = settings.linkDash;
  let fixed = [width, head, dash].every(value => typeof value !== 'function');
  let headOf = value => (value === undefined || value === null || value === 0 ? 0 : lengthOf(value, 'linkArrowSize'));
  if (fixed) {
    let [on, off] = dashOf(dash, 'linkDash');
    return {constant: new Float32Array([lengthOf(width, 'linkWidth'), headOf(head), on, off]), of: null};
  }
  let at = (value, link) => (typeof value === 'function' ? value(link) : value);
  return {
    constant: null,
    of(link, out, i) {
      out[i] = lengthOf(at(width, link), `linkWidth of link ${link.fromId} → ${link.toId}`);
      let size = at(head, link);
      out[i + 1] = size === undefined || size === null || size === 0 ? 0 : lengthOf(size, `linkArrowSize of link ${link.fromId} → ${link.toId}`);
      let [on, off] = dashOf(at(dash, link), `linkDash of link ${link.fromId} → ${link.toId}`);
      out[i + 2] = on;
      out[i + 3] = off;
    }
  };
}

// A straight link's path: the control points of a cubic that runs along the link evenly
export const STRAIGHT = [1 / 3, 0, 2 / 3, 0];

// Paths that follow the ways a link's ends face (see linkRoute() of arrows.js), and paths through
// points of the scene, by the code in the first of their four floats. (A path of points has 1/3
// there, so they never mix.)
export const ROUTES = {curve: -1, elbow: -2, through: -3};
// The most points a path runs through ({through: points}): those past it are left out
export const MOST_THROUGH = 14;
// The radius of an elbow's corners in CSS pixels, without linkCorner
export const CORNER = 6;

/**
 * The path of a link as the GPU takes it: the two inner control points of a cubic Bézier from its
 * from end (0, 0) to its to end (1, 0), each as a share along the way between them and a share of
 * that length to the left. `points` are where the link runs through, in the same terms: none
 * (null, [], a straight link), one or two. Or `'curve'` and `'elbow'`, which follow the ways the
 * link's ends face: [ROUTES.curve, 0, 0, 0], and [ROUTES.elbow, corner, 0, 0], where `corner` is
 * the radius of its corners as lengthOf() gives it. Or `{through: [[x, y], ...]}` (or [x, y, z]):
 * points of the scene the link runs through, in order, from its from end to its to end, with
 * round corners: what a router gives (see throughPoints()), and `corners`, the radius of the corner
 * at each point (scene units; null or none: `corner`). It is [ROUTES.through, corner, first,
 * count], where `first` is where its points start in `through` (a list of numbers, four per point:
 * x, y, z, and its corner's radius or -1), which it adds them to. `what` names the value in an
 * error.
 */
export function pathOf(points, what = 'linkPath', corner = CORNER, through = null) {
  if (points === undefined || points === null) return STRAIGHT.slice();
  if (points === 'curve') return [ROUTES.curve, 0, 0, 0];
  if (points === 'elbow') return [ROUTES.elbow, corner, 0, 0];
  if (isThrough(points)) {
    let list = throughPoints(points.through, what);
    let radii = throughCorners(points.corners, what);
    if (!through) return [ROUTES.through, corner, 0, list.length];
    let first = through.length / 4;
    list.forEach((p, i) => {
      let r = radii ? radii[i] : null;
      through.push(p[0], p[1], p[2] || 0, r === null || r === undefined ? -1 : r);
    });
    return [ROUTES.through, corner, first, list.length];
  }
  let ok = Array.isArray(points) && points.length <= 2 &&
    points.every(point => Array.isArray(point) && point.length === 2 && point.every(Number.isFinite) && point[0] > 0 && point[0] < 1);
  if (ok && points.length === 2 && !(points[0][0] < points[1][0])) ok = false;
  if (!ok) throw new Error(`${what} is null (straight), 'curve', 'elbow', {through: [[x, y], ...]} (points of the scene it runs through), or one or two points the link runs through, [along, across]: along a share of the way from its from end to its to end, between 0 and 1 (and in order); across a share of that length to the left. Not ${show(points)}`);
  if (!points.length) return STRAIGHT.slice();
  if (points.length === 1) {
    // A quadratic through the point where its parameter is the point's share, raised to a cubic
    let [[t, y]] = points;
    let cx = (t - t * t) / (2 * t * (1 - t)), cy = y / (2 * t * (1 - t));
    return [2 / 3 * cx, 2 / 3 * cy, 1 + 2 / 3 * (cx - 1), 2 / 3 * cy];
  }
  // A cubic through both, where its parameter is each one's share
  let [[t1, y1], [t2, y2]] = points;
  let a = 3 * (1 - t1) * (1 - t1) * t1, b = 3 * (1 - t1) * t1 * t1;
  let c = 3 * (1 - t2) * (1 - t2) * t2, d = 3 * (1 - t2) * t2 * t2;
  let det = a * d - b * c;
  let solve = (r1, r2) => [(r1 * d - b * r2) / det, (a * r2 - c * r1) / det];
  let [x1, x2] = solve(t1 - t1 * t1 * t1, t2 - t2 * t2 * t2);
  let [z1, z2] = solve(y1, y2);
  return [x1, z1, x2, z2];
}

// Whether a linkPath value is points of the scene: {through: [...]}
function isThrough(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value) && 'through' in value;
}

/**
 * The points of `{through: points}`: each [x, y] or [x, y, z], finite. A route's corners: a link
 * leaves its from end (the end of it nearest the first point, when it may end at more than one
 * place) for the first point, turns at each point with a round corner (of linkCorner, or as
 * `corners` asks), and comes from the last to its to end. The first MOST_THROUGH are kept.
 */
/**
 * The radius of the corner at each point of a route (`corners` of {through, corners}), in scene
 * units: a number from 0 (sharp: where links join), or null for linkCorner. Null: all linkCorner
 */
export function throughCorners(radii, what = 'linkPath') {
  if (radii === undefined || radii === null) return null;
  let ok = (Array.isArray(radii) || ArrayBuffer.isView(radii)) && Array.prototype.every.call(radii, r => r === null || (Number.isFinite(r) && r >= 0));
  if (!ok) throw new Error(`${what}.corners is the radius of the corner at each point the link runs through, in scene units (0: sharp, null: linkCorner). Not ${show(radii)}`);
  return radii;
}

export function throughPoints(points, what = 'linkPath') {
  let ok = Array.isArray(points) && points.every(p => (Array.isArray(p) || ArrayBuffer.isView(p)) && (p.length === 2 || p.length === 3) && Array.prototype.every.call(p, Number.isFinite));
  if (!ok) throw new Error(`${what}.through is a list of points of the scene, [x, y] or [x, y, z], that the link runs through. Not ${show(points)}`);
  return points.length > MOST_THROUGH ? points.slice(0, MOST_THROUGH) : points;
}

/**
 * linkPath as the view reads it: `constant`, the path of every link (four floats), or `of(link,
 * out, at)`, which writes each link's. `curved`: whether some link may bend; `routed`: whether
 * some link follows the ways its ends face or runs through points (null: look at the paths, see
 * isRouted()). `corner` is the linkCorner option, the radius of an elbow's corners: CSS pixels or
 * {scene: n}. `through`: the points of the links that run through points, four numbers each
 * (pathOf()); a link's points are added once, so links written again (the links drawn on top)
 * share them
 */
export function linkPaths(value, corner) {
  let round = corner === undefined || corner === null ? CORNER : lengthOf(corner, 'linkCorner');
  let through = [];
  if (typeof value !== 'function') {
    // (one path for every link: through points of their own makes no sense for all of them)
    if (isThrough(value)) throw new Error('linkPath {through: points} is a route of one link: give it as link => {through: points}');
    let constant = new Float32Array(pathOf(value, 'linkPath', round));
    return {constant, of: null, curved: !isStraight(constant, 0), routed: constant[0] < 0, through};
  }
  let written = new Map();
  return {
    constant: null,
    curved: true,
    routed: null,
    through,
    of(link, out, at) {
      let known = written.get(link);
      if (!known) {
        known = pathOf(value(link), `linkPath of link ${link.fromId} → ${link.toId}`, round, through);
        written.set(link, known);
      }
      out.set(known, at);
    }
  };
}

/** Whether some path of `paths` (four floats each) runs through points of the scene */
export function isThroughAny(paths) {
  for (let at = 0; at < paths.length; at += 4) if (paths[at] === ROUTES.through) return true;
  return false;
}

/** Whether some path of `paths` (four floats each) is a curve, an elbow or runs through points */
export function isRouted(paths) {
  for (let at = 0; at < paths.length; at += 4) if (paths[at] < 0) return true;
  return false;
}

/** Whether the path at `at` of `paths` runs straight (along the link, with no turn) */
export function isStraight(paths, at) {
  return paths[at] >= 0 && paths[at + 1] === 0 && paths[at + 3] === 0;
}

/** The gap between links and their nodes as the GPU takes it (0: none) */
export function gapOf(value) {
  return value === undefined || value === null ? 0 : lengthOf(value, 'linkGap');
}

/**
 * Pixels of a length as linkLook() wrote it, where a scene unit is `scale` pixels and a CSS pixel
 * `ratio` of them
 */
export function pixelsOf(length, scale, ratio = 1) {
  return length < 0 ? -length * scale : length * ratio;
}

/** A head's length in pixels from its look: its own, or the default for a line `width` pixels wide */
export function headPixels(head, width, scale, ratio = 1) {
  return head ? pixelsOf(head, scale, ratio) : Math.max(HEAD_SIZE * ratio, 4 * width);
}

/** The same for the shaders, which have `pixelRatio` (device pixels per CSS pixel) */
export const LINK_LENGTHS = `
  uniform float pixelRatio;
  // Device pixels of a length as linkLook() writes it, where a scene unit is \`scale\` of them
  float pixelsOf(float length, float scale) {
    return length < 0.0 ? -length * scale : length * pixelRatio;
  }
`;

function show(value) {
  if (typeof value === 'function') return 'a function';
  try {
    return JSON.stringify(value);
  } catch (e) {
    return String(value);
  }
}
