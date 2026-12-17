// Where links end, and the arrow heads on them. `linkArrow` says which end of a link has a head:
// true or 'to' (where the link points, its `toId`), 'from', 'both', or nothing ('none', false,
// null); or `link => one of those`.
//
// A link runs from the border of one node to the border of the other, whatever their shapes,
// `linkGap` short of each (see links.js): the link looks for the border along its own line with
// the distance function the node is drawn with (shapes.js), so a shape that can be drawn can be
// pointed at, and a node that is see-through or clear shows no link inside it. A head's tip is
// where the link ends, and the line stops where its head begins.
//
// A head is `linkArrowSize` long (9 CSS pixels, or 4 link widths when that is more) and three
// quarters as wide. It is never longer than half of what shows of its link, and a head that
// would be no wider than the line is left out: a drawing seen from far loses its heads before
// they turn into noise.
//
// The rules are here once for the picture (JS) and once for the shaders (LINK_ENDS).
import {borderAlong, borderAcross, cornerRadius, SHAPE_DISTANCE, BORDER_ALONG, BORDER_ACROSS} from './shapes.js';
import {LINK_LENGTHS, HEAD_SIZE, ROUTES} from './links.js';

/** What the shader knows a link's heads by */
export const ARROWS = {none: 0, to: 1, from: 2, both: 3};

/** A head's width as a share of its length */
export const HEAD_WIDTH = 0.75;
// Steps of fitting a head to a curve (fitHead(), fitHeads in the shaders)
const HEAD_STEPS = 5;
// How many shapes of a node one end of a link may choose from (linkEnd names them)
export const MOST_ENDS = 16;
// Up to how many pairs of ends a link whose ends face a way tries them all (endPair())
const ALL_PAIRS = 16;
// How far, in CSS pixels, an elbow goes out from a node before it turns back past it, at least
const STUB = 12;

/** The number (ARROWS) of what `linkArrow` gave for a link. `what` names it in an error */
export function arrowCode(value, what = 'linkArrow') {
  if (value === true) return ARROWS.to;
  if (value === undefined || value === null || value === false || value === 0) return 0;
  if (typeof value === 'string' && Object.prototype.hasOwnProperty.call(ARROWS, value)) return ARROWS[value];
  throw new Error(`${what} is true, 'to', 'from', 'both', or 'none' (false, null), not ${typeof value === 'string' ? `'${value}'` : value}`);
}

/** `linkArrow` as a function of the link that returns a number of ARROWS, or null when no link has a head */
export function arrowOf(linkArrow) {
  if (typeof linkArrow === 'function') return link => arrowCode(linkArrow(link), `linkArrow of link ${link.fromId} → ${link.toId}`);
  let code = arrowCode(linkArrow);
  return code ? () => code : null;
}

/**
 * How long a head is on a link that shows `visible` pixels between its nodes: `size`, at most
 * half of the link, and 0 when the head would be no wider than the line.
 */
export function headLength(size, visible, linkWidth) {
  let length = Math.min(size, 0.5 * visible);
  return HEAD_WIDTH * length > linkWidth + 0.5 ? length : 0;
}

/**
 * A link between two nodes of a picture: `{x1, y1, x2, y2, heads}` in pixels (y down), or null
 * when nothing of it shows. The link runs from border to border, `gap` pixels short of each, and
 * its line ends where a head begins; `heads` has a triangle for each: [tip x, tip y, x, y, x, y].
 * With a `path` that bends (pathOf() of links.js) its line is a cubic from (x1, y1) to (x2, y2),
 * and `curve` has its inner control points [x, y, x, y].
 *
 * `from` and `to`: {x, y, kind, hx, hy, corner} (the node's middle, its shape of shapes.js,
 * half its sides and the view's `nodeCorner`). `arrow`: a number of ARROWS. `size`: a head's
 * length, `linkWidth`: the line's width (pixels).
 */
export function cutLink(from, to, arrow, size, linkWidth, gap = 0, path = null, corner = 0, through = null) {
  if (path && path[0] === ROUTES.through) return cutThrough(from, to, arrow, size, linkWidth, gap, through || [], corner);
  if (path && path[0] < 0) return cutRoute(from, to, arrow, size, linkWidth, gap, path, corner);
  if (path && !(path[1] === 0 && path[3] === 0)) return cutCurve(from, to, arrow, size, linkWidth, gap, path);
  let dx = to.x - from.x, dy = to.y - from.y;
  let length = Math.hypot(dx, dy);
  if (!(length > 0)) return null;
  let x1 = from.x, y1 = from.y, x2 = to.x, y2 = to.y;
  let ux = dx / length, uy = dy / length;
  let atFrom = arrow === ARROWS.from || arrow === ARROWS.both, atTo = arrow === ARROWS.to || arrow === ARROWS.both;
  // (a shape's y runs up, the picture's down)
  let cut1 = reach(from, ux, -uy) + gap, cut2 = reach(to, -ux, uy) + gap;
  let visible = length - cut1 - cut2;
  if (!(visible > 0)) return null;
  let head = arrow ? headLength(size, visible, linkWidth) : 0;
  x1 += ux * cut1;
  y1 += uy * cut1;
  x2 -= ux * cut2;
  y2 -= uy * cut2;
  let heads = [];
  if (head > 0) {
    let half = 0.5 * HEAD_WIDTH * head;
    if (atFrom) {
      heads.push([x1, y1, x1 + ux * head - uy * half, y1 + uy * head + ux * half, x1 + ux * head + uy * half, y1 + uy * head - ux * half]);
      x1 += ux * head;
      y1 += uy * head;
    }
    if (atTo) {
      heads.push([x2, y2, x2 - ux * head - uy * half, y2 - uy * head + ux * half, x2 - ux * head + uy * half, y2 - uy * head - ux * half]);
      x2 -= ux * head;
      y2 -= uy * head;
    }
  }
  return {x1, y1, x2, y2, heads};
}

// The same for a link that bends: its line is one cubic, `curve` its two inner control points
function cutCurve(from, to, arrow, size, linkWidth, gap, path) {
  let dx = to.x - from.x, dy = to.y - from.y;
  if (!(Math.hypot(dx, dy) > 0)) return null;
  // (the scene's left of the link, in the picture, whose y runs down)
  let lx = dy, ly = -dx;
  let c1 = [from.x + dx * path[0] + lx * path[1], from.y + dy * path[0] + ly * path[1]];
  let c2 = [from.x + dx * path[2] + lx * path[3], from.y + dy * path[2] + ly * path[3]];
  let out0 = [c1[0] - from.x, c1[1] - from.y], out1 = [c2[0] - to.x, c2[1] - to.y];
  let long0 = Math.hypot(out0[0], out0[1]), long1 = Math.hypot(out1[0], out1[1]);
  if (!(long0 > 0 && long1 > 0)) return null;
  // It leaves each node's border the way it leaves the node
  let reach0 = reach(from, out0[0] / long0, -out0[1] / long0), reach1 = reach(to, out1[0] / long1, -out1[1] / long1);
  if (reach0 + reach1 >= long0 + Math.hypot(c2[0] - c1[0], c2[1] - c1[1]) + long1) return null;
  let q = [[from.x + out0[0] * reach0 / long0, from.y + out0[1] * reach0 / long0], c1, c2, [to.x + out1[0] * reach1 / long1, to.y + out1[1] * reach1 / long1]];
  return cutCubic(q, arrow, size, linkWidth, gap);
}

// The part of the cubic `q` (four points) that shows past the gaps, its heads, and its line
function cutCubic(q, arrow, size, linkWidth, gap) {
  let length = 0;
  for (let i = 1, last = q[0]; i <= 16; ++i) {
    let next = bezierAt(q, i / 16);
    length += Math.hypot(next[0] - last[0], next[1] - last[1]);
    last = next;
  }
  let visible = length - 2 * gap;
  if (!(visible > 0)) return null;
  let head = arrow ? headLength(size, visible, linkWidth) : 0;
  let atFrom = head > 0 && (arrow === ARROWS.from || arrow === ARROWS.both), atTo = head > 0 && (arrow === ARROWS.to || arrow === ARROWS.both);
  // (pixels into t by how fast the curve runs at each end, and the heads measured: see
  // fitHead())
  let speed0 = Math.hypot(...slopeAt(q, 0)), speed1 = Math.hypot(...slopeAt(q, 1));
  let t0 = (gap + (atFrom ? head : 0)) / speed0, t1 = 1 - (gap + (atTo ? head : 0)) / speed1;
  if (atFrom) t0 = fitHead(q, gap / speed0, Math.min(t0, 1), head, 1);
  if (atTo) t1 = fitHead(q, 1 - gap / speed1, Math.max(t1, 0), head, 0);
  let heads = [];
  // A head runs from where the line stops to its tip, past the gap
  let headAt = (tipAt, baseAt) => {
    let tip = bezierAt(q, tipAt), base = bezierAt(q, baseAt);
    let ux = tip[0] - base[0], uy = tip[1] - base[1];
    let long = Math.hypot(ux, uy);
    if (!(long > 0)) return;
    let half = 0.5 * HEAD_WIDTH * long;
    ux /= long;
    uy /= long;
    heads.push([tip[0], tip[1], base[0] - uy * half, base[1] + ux * half, base[0] + uy * half, base[1] - ux * half]);
  };
  if (atFrom) headAt(gap / speed0, t0);
  if (atTo) headAt(1 - gap / speed1, t1);
  let [p0, p1, p2, p3] = cubicPart(q, t0, t1);
  return {x1: p0[0], y1: p0[1], x2: p3[0], y2: p3[1], heads, curve: [p1[0], p1[1], p2[0], p2[1]]};
}

// Where a head of `head` pixels that ends at t = tipAt begins, toward the curve's end `farEnd` (0
// or 1), from a first guess baseAt. Pixels into t by the curve's speed at its end is a good guess
// while the curve runs on evenly, and far off where it bends hard near the end: the head then
// reached as far as that wrong t, several times its size. Two steps of moving the guess by how
// far off its length is (a secant) still left a head that turns into its end three times as long,
// so the base is found by the Illinois method: t is kept between a point nearer than the head and
// one farther, and five steps bring a head to within 1% of its length (fitHeads in the shaders)
function fitHead(q, tipAt, baseAt, head, farEnd) {
  let tip = bezierAt(q, tipAt);
  let off = t => {
    let base = bezierAt(q, t);
    return Math.hypot(base[0] - tip[0], base[1] - tip[1]) - head;
  };
  let near = tipAt, offNear = -head, far = farEnd, offFar = off(farEnd);
  if (!(offFar > 0)) return farEnd;
  let t = Math.min(Math.max(baseAt, Math.min(near, far)), Math.max(near, far)), side = 0;
  for (let i = 0; i < HEAD_STEPS; ++i) {
    let o = off(t);
    if (o > 0) {
      far = t;
      offFar = o;
      if (side > 0) offNear *= 0.5;
      side = 1;
    } else {
      near = t;
      offNear = o;
      if (side < 0) offFar *= 0.5;
      side = -1;
    }
    t = near + (far - near) * offNear / (offNear - offFar);
  }
  return t;
}

// A link whose path follows the ways its ends face (linkRoute() of the shaders). In a picture its
// ends are its nodes, which face each other along the way the link mostly runs. `corner`: the
// radius of an elbow's corners in pixels
function cutRoute(from, to, arrow, size, linkWidth, gap, path, corner) {
  let dx = to.x - from.x, dy = to.y - from.y;
  if (!(Math.hypot(dx, dy) > 0)) return null;
  let face0 = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
  let face1 = [-face0[0], -face0[1]];
  // (a shape's y runs up, the picture's down)
  let reach0 = reach(from, face0[0], -face0[1]), reach1 = reach(to, face1[0], -face1[1]);
  let b0 = [from.x + face0[0] * reach0, from.y + face0[1] * reach0];
  let b1 = [to.x + face1[0] * reach1, to.y + face1[1] * reach1];
  let apart = Math.hypot(b1[0] - b0[0], b1[1] - b0[1]);
  if (!(apart > 0)) return null;
  if (path[0] === ROUTES.curve) {
    // (as curveReach() of the shaders: half as far as the other end lies along the way an end faces)
    let out = Math.max(Math.abs((b1[0] - b0[0]) * face0[0] + (b1[1] - b0[1]) * face0[1]) / 2, STUB);
    return cutCubic([b0, [b0[0] + face0[0] * out, b0[1] + face0[1] * out], [b1[0] + face1[0] * out, b1[1] + face1[1] * out], b1], arrow, size, linkWidth, gap);
  }
  let route = elbowRoute([b1[0] - b0[0], b1[1] - b0[1]], face0, face0, corner, Math.max(2 * corner, STUB));
  return cutPieces(b0, route, arrow, size, linkWidth, gap);
}

// A link through points (`through`: [x, y, r] in the picture, its corners, r the radius there or
// -1): from its from node's border toward the first point to its to node's border from the last,
// with round corners of `corner` pixels where they ask none. (A picture has no row ends: a link
// leaves its node's border.) A point level with a node, or over or under it, is met straight
// (straightOn()). A route that comes back to its own node (a loop) is drawn too.
function cutThrough(from, to, arrow, size, linkWidth, gap, through, corner) {
  let first = through.length ? through[0] : [to.x, to.y], last = through.length ? through[through.length - 1] : [from.x, from.y];
  let end = (node, toward) => {
    if (through.length) {
      let straight = straightOn(node, toward);
      if (straight) return straight;
    }
    let way = [toward[0] - node.x, toward[1] - node.y];
    let long = Math.hypot(way[0], way[1]);
    if (!(long > 0)) return null;
    // (a shape's y runs up, the picture's down)
    let r = reach(node, way[0] / long, -way[1] / long);
    return [node.x + way[0] / long * r, node.y + way[1] / long * r];
  };
  let b0 = end(from, first), b1 = end(to, last);
  if (!b0 || !b1) return null;
  let points = [b0, ...through, b1].map(p => [p[0] - b0[0], p[1] - b0[1], p[2]]);
  return cutPieces(b0, roundRoute(points, corner, p => p), arrow, size, linkWidth, gap);
}

/**
 * Where a route that comes straight from the point `p` meets a node that has no end of its own:
 * when `p` is level with the node's outline (a level line through it meets the node), the
 * outline's point on the side nearer `p` at its height; when it is over or under the node, the
 * point at its x on the nearer side, top or bottom. A point that is both (beside a corner of the
 * node's box) takes the way it is farther out, as a share of the node's half sides. Null when
 * `p` is neither: the link then leaves the node toward it, as any link does. A router brings its
 * lines in straight, ending them on the outline (the routes module), and the view meets them
 * where they end. `node`: {x, y, kind, hx, hy, corner} in the picture's terms (y down), `p`:
 * [x, y].
 */
export function straightOn(node, p) {
  // (a shape's y runs up, the picture's down)
  let qx = p[0] - node.x, qy = node.y - p[1];
  let radius = cornerRadius(node.kind, node.hx, node.hy, node.corner);
  let level = Math.abs(qy) < node.hy, over = Math.abs(qx) < node.hx;
  if (level && (!over || Math.abs(qx) * node.hy >= Math.abs(qy) * node.hx)) {
    let span = borderAcross(node.kind, 0, qy, node.hx, node.hy, radius);
    return span && [node.x + (qx < 0 ? span[0] : span[1]), p[1]];
  }
  if (over) {
    let span = borderAcross(node.kind, 1, qx, node.hx, node.hy, radius);
    return span && [p[0], node.y - (qy < 0 ? span[0] : span[1])];
  }
  return null;
}

// A route's line from `b0` (its route: roundRoute()), short of its gaps and heads: {x1, y1, x2,
// y2, heads, route}, route its pieces after (x1, y1) as [command, ...points] of an SVG path
function cutPieces(b0, route, arrow, size, linkWidth, gap) {
  let visible = route.long - 2 * gap;
  if (!(visible > 0)) return null;
  let head = arrow ? headLength(size, visible, linkWidth) : 0;
  let atFrom = head > 0 && (arrow === ARROWS.from || arrow === ARROWS.both), atTo = head > 0 && (arrow === ARROWS.to || arrow === ARROWS.both);
  let s0 = gap + (atFrom ? head : 0), s1 = route.long - gap - (atTo ? head : 0);
  let at = s => {
    let [x, y] = route.at(s);
    return [b0[0] + x, b0[1] + y];
  };
  let heads = [];
  let headAt = (tipAt, baseAt) => {
    let tip = at(tipAt), base = at(baseAt);
    let ux = tip[0] - base[0], uy = tip[1] - base[1];
    let long = Math.hypot(ux, uy);
    if (!(long > 0)) return;
    let half = 0.5 * HEAD_WIDTH * long;
    ux /= long;
    uy /= long;
    heads.push([tip[0], tip[1], base[0] - uy * half, base[1] + ux * half, base[0] + uy * half, base[1] - ux * half]);
  };
  if (atFrom) headAt(gap, s0);
  if (atTo) headAt(route.long - gap, s1);
  // Its pieces after (x1, y1): lines, and the corners whole between its ends (a corner that a gap
  // or a head cuts into is left out), as [command, ...points] of an SVG path
  let pieces = [];
  route.corners.forEach(c => {
    if (c.from < s0 || c.to > s1) return;
    let point = [b0[0] + c.point[0], b0[1] + c.point[1]];
    if (c.to > c.from) pieces.push(['L', ...at(c.from)], ['Q', ...point, ...at(c.to)]);
    else pieces.push(['L', ...point]);
  });
  let start = at(s0), end = at(s1);
  pieces.push(['L', ...end]);
  return {x1: start[0], y1: start[1], x2: end[0], y2: end[1], heads, route: pieces};
}

/**
 * The route of an elbow, as the shaders find it (elbowRoute() of LINK_SPAN): from where it leaves
 * along `a` (a way along an axis, [x, y]) to `q` (from where it leaves), where it comes in moving
 * along `b`, with corners of `radius`, and turning `stub` out where it has to go back. Returns
 * {points, long, corners, at(s)}: its 2 to 6 points, its length, its corners ({point, from, to}:
 * where each is along it), and the point `s` along it, all from where it leaves.
 */
export function elbowRoute(q, a, b, radius, stub) {
  // (worked out as if it left along x)
  let turn = ([x, y]) => [x * a[0] + y * a[1], a[0] * y - a[1] * x];
  let back = ([x, y]) => [x * a[0] - y * a[1], x * a[1] + y * a[0]];
  let to = turn(q), arrive = turn(b);
  let inner;
  if (Math.abs(arrive[0]) > 0.5) {
    if (arrive[0] > 0 && to[0] >= 0) inner = [[to[0] / 2, 0], [to[0] / 2, to[1]]];
    else if (arrive[0] > 0) inner = [[stub, 0], [stub, to[1] / 2], [to[0] - stub, to[1] / 2], [to[0] - stub, to[1]]];
    else {
      let x = Math.max(0, to[0]) + stub;
      inner = [[x, 0], [x, to[1]]];
    }
  } else {
    let mirror = arrive[1], y = to[1] * mirror;
    if (to[0] > 0 && y > 0) inner = [[to[0], 0]];
    else {
      let x = to[0] > 0 ? to[0] / 2 : stub, over = (y > 0 ? y / 2 : y - stub) * mirror;
      inner = [[x, 0], [x, over], [to[0], over]];
    }
  }
  return roundRoute([[0, 0], ...inner, to], radius, back);
}

/**
 * A route from the first of `points` through the rest with round corners of `radius`, or of the
 * point's third number where it is 0 or more (smaller where a piece beside a corner is short: a
 * piece at an end gives it all of itself, one between two corners half), as the shaders draw it
 * (elbowShape()): {points, long, corners, at(s)}, its
 * points, its length, its corners ({point, from, to}: where each is along it) and the point `s`
 * along it. `back` turns a point of `points` into the picture's terms.
 */
export function roundRoute(points, radius, back) {
  let n = points.length;
  let to = points[n - 1];
  let ways = [], lengths = [], last = [1, 0];
  for (let j = 0; j < n - 1; ++j) {
    let wx = points[j + 1][0] - points[j][0], wy = points[j + 1][1] - points[j][1];
    let size = Math.hypot(wx, wy);
    lengths.push(size);
    if (size > 0) last = [wx / size, wy / size];
    ways.push(last);
  }
  let radii = points.map((p, i) => (i === 0 || i === n - 1 ? 0 : Math.min(p[2] >= 0 ? p[2] : radius, lengths[i - 1] * (i === 1 ? 1 : 0.5), lengths[i] * (i === n - 2 ? 1 : 0.5))));
  let bends = radii.map((r, i) => (i === 0 || i === n - 1 ? 0 : r * (2 - 0.3768 * (1 - ways[i - 1][0] * ways[i][0] - ways[i - 1][1] * ways[i][1]))));
  let corners = [], long = 0;
  for (let j = 0; j < n - 1; ++j) {
    long += lengths[j] - radii[j] - radii[j + 1];
    if (j + 1 < n - 1) {
      corners.push({point: back(points[j + 1]), from: long, to: long + bends[j + 1]});
      long += bends[j + 1];
    }
  }
  let at = s => {
    let from = 0;
    for (let j = 0; j < n - 1; ++j) {
      let d = ways[j], straight = lengths[j] - radii[j] - radii[j + 1];
      if (j === n - 2 || s <= from + straight) {
        let k = radii[j] + Math.min(Math.max(s - from, 0), straight);
        return back([points[j][0] + d[0] * k, points[j][1] + d[1] * k]);
      }
      from += straight;
      let bend = bends[j + 1];
      if (s <= from + bend) {
        let v = bend > 0 ? (s - from) / bend : 0, next = ways[j + 1], r = radii[j + 1];
        let p = points[j + 1];
        return back([p[0] + r * (v * v * next[0] - (1 - v) * (1 - v) * d[0]), p[1] + r * (v * v * next[1] - (1 - v) * (1 - v) * d[1])]);
      }
      from += bend;
    }
    return back(to);
  };
  return {points: points.map(back), long, corners, at};
}

function bezierAt(q, t) {
  let s = 1 - t;
  let a = s * s * s, b = 3 * s * s * t, c = 3 * s * t * t, d = t * t * t;
  return [a * q[0][0] + b * q[1][0] + c * q[2][0] + d * q[3][0], a * q[0][1] + b * q[1][1] + c * q[2][1] + d * q[3][1]];
}

function slopeAt(q, t) {
  let s = 1 - t;
  return [0, 1].map(k => 3 * s * s * (q[1][k] - q[0][k]) + 6 * s * t * (q[2][k] - q[1][k]) + 3 * t * t * (q[3][k] - q[2][k]));
}

// The cubic of the part of `q` from t0 to t1 (de Casteljau)
function cubicPart(q, t0, t1) {
  let split = (c, t) => {
    let mix = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    let ab = mix(c[0], c[1]), bc = mix(c[1], c[2]), cd = mix(c[2], c[3]);
    let abc = mix(ab, bc), bcd = mix(bc, cd), at = mix(abc, bcd);
    return [[c[0], ab, abc, at], [at, bcd, cd, c[3]]];
  };
  let left = split(q, t1)[0];
  return t1 > 0 ? split(left, t0 / t1)[1] : left;
}

function reach(node, ux, uy) {
  return borderAlong(node.kind, ux, uy, node.hx, node.hy, cornerRadius(node.kind, node.hx, node.hy, node.corner));
}

/**
 * GLSL: the part of a link that shows between the borders of its two nodes. A shader that
 * includes it has `modelViewProjection`, `upright` (-1 when the view mirrors the scene),
 * `pixelRatio`, positionOf(), sidesOf(), inNodePlane() and pixelsPerUnit() (programs.js). Its
 * textures: `outlines`, a row per node as the positions (width, height (0: a dot), outline,
 * room); and `endShapes`, the shapes links end at when not at their nodes, two texels each (x, y
 * from the node's middle, width, height; the outline as nodes have it, and the way the shape
 * faces, y up), of which a link's `places` say the first and how many there are at its from
 * node, then at its to node (0 shapes: the node). Of those the link takes the pair that costs
 * least (endPair()).
 *
 * A link runs along a cubic Bézier from its from end to its to end (the middle of a node, or a
 * shape of it), whose inner control points its `path` gives in the link's own terms (see
 * pathOf() of links.js): a share along the way between its ends, and a share of that length to
 * the left. linkCurve() gives the part that shows, a cubic again (q0 to q3): it starts where the
 * curve leaves its from node's border along the way it leaves, and ends where it meets its to
 * node's. It returns false when none of it shows. bezier() and bezierSlope() give its points
 * and the way it runs. A path of 'curve' or 'elbow' follows the ways the ends face instead
 * (linkRoute()): an elbow is not a cubic, so linkPoint() and linkSlope() give the points of
 * either.
 */
export const LINK_SPAN = `
  uniform highp sampler2D outlines;
  uniform highp sampler2D endShapes;
  uniform vec2 endShapesSize;
  ${SHAPE_DISTANCE}
  ${BORDER_ALONG}
  ${BORDER_ACROSS}
  // The node of \`row\` as it is drawn: its half sides and the radius of its corners (scene
  // units), and its kind in \`kind\`
  vec3 nodeShape(float row, vec4 position, out float kind) {
    float y = floor(row / positionsSize.x);
    float x = row - y * positionsSize.x;
    vec4 outline = texture2D(outlines, vec2((x + 0.5) / positionsSize.x, (y + 0.5) / positionsSize.y));
    vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
    vec2 sides = sidesOf(outline.xy, position.w, outline.w, pixelsPerUnit(center.w));
    kind = kindOf(outline.z);
    return vec3(0.5 * sides, cornerOf(outline.z, sides));
  }
  // How far from its middle the node of \`row\` reaches towards \`toward\` (a direction in the
  // plane the node lies in), in scene units
  float reachOf(float row, vec4 position, vec2 toward) {
    float kind;
    vec3 shape = nodeShape(row, position, kind);
    return borderAlong(kind, vec2(toward.x, toward.y * upright), shape);
  }
  // Where a route that comes straight from \`p\` (from the node's middle, in the plane's terms)
  // meets the node of \`row\`, when \`p\` is level with its outline or over or under it: the
  // outline's point on the nearer side at its height, or at its x (straightOn() in JS says
  // more). False when it is neither
  bool straightOn(float row, vec4 position, vec2 p, out vec2 at) {
    float kind;
    vec3 shape = nodeShape(row, position, kind);
    // (in the shape's terms, y up)
    vec2 q = vec2(p.x, p.y * upright);
    bool level = abs(q.y) < shape.y, over = abs(q.x) < shape.x;
    at = vec2(0.0);
    if (level && (!over || abs(q.x) * shape.y >= abs(q.y) * shape.x)) {
      vec2 span = borderAcross(kind, 0.0, q.y, shape);
      if (span.x > span.y) return false;
      at = vec2(q.x < 0.0 ? span.x : span.y, p.y);
      return true;
    }
    if (over) {
      vec2 span = borderAcross(kind, 1.0, q.x, shape);
      if (span.x > span.y) return false;
      at = vec2(p.x, (q.y < 0.0 ? span.x : span.y) * upright);
      return true;
    }
    return false;
  }
  vec4 endTexel(float i) {
    float y = floor(i / endShapesSize.x);
    float x = i - y * endShapesSize.x;
    return texture2D(endShapes, vec2((x + 0.5) / endShapesSize.x, (y + 0.5) / endShapesSize.y));
  }
  // Where an end is: the middle of its node, or of a shape of it (\`end\`: x, y from the node's
  // middle, width, height; a width below 0: the node itself)
  vec3 endPoint(vec3 middle, vec4 end) {
    return end.z < 0.0 ? middle : inNodePlane(middle, vec2(end.x, end.y * upright));
  }
  // 2D: the drawing's box out to its nodes' sides (left, bottom, right, top; empty in 3D)
  uniform vec4 drawing;
  // How far the point \`at\` (scene units) is past the drawing's box, across and up: 0 inside it
  float pastDrawing(vec2 at) {
    if (drawing.z < drawing.x) return 0.0;
    vec2 past = max(drawing.xy - at, 0.0) + max(at - drawing.zw, 0.0);
    return past.x + past.y;
  }
  // How far a curve that leaves an end the way \`face\` goes on that way before it turns to the
  // other end, \`toward\` from it (both in the plane's terms): half as far as the other end lies
  // along that way, ahead or behind, and at least \`least\`. Two ends that face each other give
  // the S of a tree drawn left to right, as steep as the ends are far apart across it: a curve
  // that went on for half the whole way overshot the other end and swung back to it
  float curveReach(vec2 toward, vec2 face, float least) {
    return max(0.5 * abs(dot(toward, face)), least);
  }
  // What an end at \`at\` that faces \`face\` costs against one at \`other\` that faces
  // \`otherFace\` (ways in the marks' terms, y up; 0: none): the way between them, and when
  // \`facing\`:
  // - as much again for each that faces away from the other;
  // - how far the link's curve would reach past the drawing where it leaves its ends (as far
  //   as curveReach() reaches out). Two ends one above the other have a pair on their left and
  //   one on their right that cost the same, and the link goes around on the side that stays in
  //   the drawing, not out of the screen.
  float endCost(vec3 at, vec2 face, vec3 other, vec2 otherFace, bool facing) {
    vec3 way = other - at;
    float cost = length(way);
    if (!facing) return cost;
    vec2 run = vec2(dot(way, sideOf()), dot(way, topOf()) * upright);
    float least = -1e-4 * cost;
    float stub = ${STUB.toFixed(1)} * pixelRatio / pixelsPerUnit((modelViewProjection * vec4(at, 1.0)).w);
    float out0 = pastDrawing(at.xy + curveReach(run, face, stub) * vec2(face.x, face.y * upright));
    float out1 = pastDrawing(other.xy + curveReach(-run, otherFace, stub) * vec2(otherFace.x, otherFace.y * upright));
    return cost * (1.0 + (dot(face, run) < least ? 1.0 : 0.0) + (dot(otherFace, -run) < least ? 1.0 : 0.0)) + out0 + out1;
  }
  // Of the \`count\` shapes from \`first\` that a link may end at, at the node at \`at\`, the one
  // that costs least against the end at \`other\` (endCost()): x, y, width, height (a width below
  // 0: the node itself), and in \`more\` its outline (x) and the way it faces (y, z)
  vec4 endAgainst(float first, float count, vec3 at, vec3 other, vec2 otherFace, bool facing, out vec4 more) {
    vec4 best = vec4(0.0, 0.0, -1.0, -1.0);
    more = vec4(0.0);
    float least = -1.0;
    for (int i = 0; i < ${MOST_ENDS}; ++i) {
      if (float(i) >= count) break;
      float texel = 2.0 * (first + float(i));
      vec4 shape = endTexel(texel);
      vec4 extra = endTexel(texel + 1.0);
      float cost = endCost(endPoint(at, shape), extra.yz, other, otherFace, facing);
      if (least < 0.0 || cost < least) {
        least = cost;
        best = shape;
        more = extra;
      }
    }
    return best;
  }
  // Where a link ends at its two nodes (\`places\`: see above): the pair that costs least
  // (endCost()), found in three rounds as endAgainst() gives them (its to end against its from
  // node's middle, its from end against that, and its to end again). The rounds change one end
  // at a time. When the ends face a way (\`facing\`), what a pair costs depends on both ends
  // together, and two tables one above the other could be left with the pair on their left when
  // the pair on their right costs less: up to ${ALL_PAIRS} pairs, those links try them all
  void endPair(vec4 places, vec3 from, vec3 to, bool facing, out vec4 end0, out vec4 end1, out vec4 more0, out vec4 more1) {
    end0 = vec4(0.0, 0.0, -1.0, -1.0);
    end1 = end0;
    more0 = vec4(0.0);
    more1 = more0;
    float pairs = places.y * places.w;
    if (facing && pairs > 0.0 && pairs <= ${ALL_PAIRS}.0) {
      float least = -1.0;
      for (int k = 0; k < ${ALL_PAIRS}; ++k) {
        if (float(k) >= pairs) break;
        float i = floor((float(k) + 0.5) / places.w);
        float j = float(k) - i * places.w;
        float texel0 = 2.0 * (places.x + i), texel1 = 2.0 * (places.z + j);
        vec4 shape0 = endTexel(texel0), extra0 = endTexel(texel0 + 1.0);
        vec4 shape1 = endTexel(texel1), extra1 = endTexel(texel1 + 1.0);
        float cost = endCost(endPoint(from, shape0), extra0.yz, endPoint(to, shape1), extra1.yz, facing);
        if (least < 0.0 || cost < least) {
          least = cost;
          end0 = shape0;
          more0 = extra0;
          end1 = shape1;
          more1 = extra1;
        }
      }
      return;
    }
    if (places.w > 0.0) end1 = endAgainst(places.z, places.w, to, from, vec2(0.0), facing, more1);
    if (places.y > 0.0) end0 = endAgainst(places.x, places.y, from, endPoint(to, end1), more1.yz, facing, more0);
    if (places.y > 0.0 && places.w > 1.0) end1 = endAgainst(places.z, places.w, to, endPoint(from, end0), more0.yz, facing, more1);
  }
  // An end that is a line (a shape with one side 0: a card's whole edge) is where the link ends
  // at the point of it nearest \`other\`, so the links that leave one edge for different nodes
  // spread along it, in the order of the nodes they go to. That point is the end then (size 0).
  // Any other end is as it was
  vec4 onEndLine(vec3 middle, vec4 end, vec3 other) {
    bool across = end.z > 0.0 && end.w == 0.0, up = end.w > 0.0 && end.z == 0.0;
    if (!across && !up) return end;
    vec3 way = other - middle;
    vec2 to = vec2(dot(way, sideOf()), dot(way, topOf()) * upright);
    if (across) return vec4(clamp(to.x, end.x - 0.5 * end.z, end.x + 0.5 * end.z), end.y, 0.0, 0.0);
    return vec4(end.x, clamp(to.y, end.y - 0.5 * end.w, end.y + 0.5 * end.w), 0.0, 0.0);
  }
  // How far from where the link ends at a node (its middle, or a shape of its own) it meets the
  // border there, in scene units
  float endReach(float row, vec4 position, vec4 end, float outline, vec2 toward) {
    if (end.z < 0.0) return reachOf(row, position, toward);
    return borderAlong(kindOf(outline), vec2(toward.x, toward.y * upright), vec3(0.5 * end.zw, cornerOf(outline, end.zw)));
  }
  // To the left of a way in the plane of the nodes, as long as the way is in that plane
  vec3 leftOf(vec3 way) {
    return sideOf() * -dot(way, topOf()) + topOf() * dot(way, sideOf());
  }
  float inPlaneLength(vec3 way) {
    return length(vec2(dot(way, sideOf()), dot(way, topOf())));
  }
#ifdef LINK_ROUTES
  // (the most points of a route: an elbow has 6, a path through points two more than it runs
  // through, ROUTE_MOST as linkPrograms() of programs.js defines it)
#ifndef ROUTE_MOST
#define ROUTE_MOST 6
#endif
  // An elbow, or a path through points, set by linkCurve() (\`elbowed\`): from 2 to ROUTE_MOST
  // points (\`elbowCount\`) from where it leaves its from node's border (\`elbowOrigin\`), in its
  // own terms in the nodes' plane (x the way it leaves, \`elbowAxis\` in the plane's terms; y to
  // the left of that). The ways and lengths of the straight pieces between them, the radius of
  // each point's corner (0 at the ends) and how long the corner is. It crosses the depth between
  // its ends (\`elbowDepth\`) evenly
  bool elbowed;
  vec3 elbowOrigin;
  vec3 elbowDepth;
  vec2 elbowAxis;
  float elbowCount;
  float elbowLong;
  vec2 elbowP[ROUTE_MOST];
  // (one more than there are pieces, so no index runs past them)
  vec2 elbowD[ROUTE_MOST];
  float elbowSeg[ROUTE_MOST - 1];
  float elbowR[ROUTE_MOST];
  float elbowBend[ROUTE_MOST];
  // (the radius each corner asks for, scene units; below 0: the link's)
  float elbowAsk[ROUTE_MOST];
  // The points links run through (pathOf() of links.js: x, y, z, the radius of the corner there
  // or -1), a texel each
  uniform highp sampler2D throughPoints;
  uniform vec2 throughPointsSize;
  vec4 throughTexel(float i) {
    float y = floor(i / throughPointsSize.x);
    float x = i - y * throughPointsSize.x;
    return texture2D(throughPoints, vec2((x + 0.5) / throughPointsSize.x, (y + 0.5) / throughPointsSize.y));
  }
  vec3 throughPoint(float i) {
    return throughTexel(i).xyz;
  }
  void elbowShape(float radius);
  // The elbow that leaves along \`a\` and comes to \`q\` (from where it leaves, both in the plane's
  // terms) moving along \`b\`, with corners of \`radius\`, turning \`stub\` out where it has to go
  // back: worked out as if it left along x (elbowRoute() of arrows.js is the same in JS)
  void elbowRoute(vec3 origin, vec3 depth, vec2 q, vec2 a, vec2 b, float radius, float stub) {
    elbowed = true;
    elbowOrigin = origin;
    elbowDepth = depth;
    elbowAxis = a;
    vec2 to = vec2(dot(q, a), a.x * q.y - a.y * q.x);
    vec2 arrive = vec2(dot(b, a), a.x * b.y - a.y * b.x);
    // (the points after the last are the end too)
    for (int i = 0; i < ROUTE_MOST; ++i) {
      elbowP[i] = to;
      elbowAsk[i] = -1.0;
    }
    elbowP[0] = vec2(0.0);
    if (abs(arrive.x) > 0.5) {
      if (arrive.x > 0.0 && to.x >= 0.0) {
        // Across: out halfway, over, and on
        elbowCount = 4.0;
        elbowP[1] = vec2(0.5 * to.x, 0.0);
        elbowP[2] = vec2(0.5 * to.x, to.y);
      } else if (arrive.x > 0.0) {
        // Behind: out, over halfway, back past the end, over, and in
        elbowCount = 6.0;
        elbowP[1] = vec2(stub, 0.0);
        elbowP[2] = vec2(stub, 0.5 * to.y);
        elbowP[3] = vec2(to.x - stub, 0.5 * to.y);
        elbowP[4] = vec2(to.x - stub, to.y);
      } else {
        // Around: out past both, over, and back in
        float x = max(0.0, to.x) + stub;
        elbowCount = 4.0;
        elbowP[1] = vec2(x, 0.0);
        elbowP[2] = vec2(x, to.y);
      }
    } else {
      // A turn: as if it came in moving up (\`s\` mirrors it)
      float s = arrive.y;
      float y = to.y * s;
      if (to.x > 0.0 && y > 0.0) {
        elbowCount = 3.0;
        elbowP[1] = vec2(to.x, 0.0);
      } else {
        float x = to.x > 0.0 ? 0.5 * to.x : stub;
        float over = (y > 0.0 ? 0.5 * y : y - stub) * s;
        elbowCount = 5.0;
        elbowP[1] = vec2(x, 0.0);
        elbowP[2] = vec2(x, over);
        elbowP[3] = vec2(to.x, over);
      }
    }
    elbowShape(radius);
  }
  // A path through \`count\` points of the scene from \`first\` (throughPoint()), from \`origin\`
  // (where it leaves its from end) to \`q\` (its to end, from there, in the plane's terms), with
  // corners of \`radius\`: in the plane's own terms (its x is the plane's)
  void throughRoute(vec3 origin, vec3 depth, vec2 q, float first, float count, float radius) {
    elbowed = true;
    elbowOrigin = origin;
    elbowDepth = depth;
    elbowAxis = vec2(1.0, 0.0);
    for (int i = 0; i < ROUTE_MOST; ++i) {
      elbowP[i] = q;
      elbowAsk[i] = -1.0;
    }
    elbowP[0] = vec2(0.0);
    float inner = min(count, float(ROUTE_MOST - 2));
    elbowCount = inner + 2.0;
    for (int i = 0; i < ROUTE_MOST - 2; ++i) {
      if (float(i) >= inner) break;
      vec4 point = throughTexel(first + float(i));
      vec3 way = point.xyz - origin;
      elbowP[i + 1] = vec2(dot(way, sideOf()), dot(way, topOf()));
      elbowAsk[i + 1] = point.w;
    }
    elbowShape(radius);
  }
  // The rest of an elbow from its points (elbowP, elbowCount): the ways and lengths of its pieces,
  // its corners and its length
  void elbowShape(float radius) {
    vec2 last = vec2(1.0, 0.0);
    for (int j = 0; j < ROUTE_MOST - 1; ++j) {
      vec2 way = elbowP[j + 1] - elbowP[j];
      float size = length(way);
      elbowSeg[j] = size;
      // (a piece of no length goes the way the one before it went)
      elbowD[j] = size > 0.0 ? way / size : last;
      last = elbowD[j];
    }
    elbowD[ROUTE_MOST - 1] = last;
    elbowR[0] = 0.0;
    elbowR[ROUTE_MOST - 1] = 0.0;
    elbowBend[0] = 0.0;
    elbowBend[ROUTE_MOST - 1] = 0.0;
    for (int i = 1; i < ROUTE_MOST - 1; ++i) {
      // As round as asked, unless a piece beside it is shorter: a piece at an end gives the corner
      // all of itself, one between two corners half
      float before = elbowSeg[i - 1] * (i == 1 ? 1.0 : 0.5);
      float after = elbowSeg[i] * (float(i) == elbowCount - 2.0 ? 1.0 : 0.5);
      float asked = elbowAsk[i] >= 0.0 ? elbowAsk[i] : radius;
      elbowR[i] = float(i) < elbowCount - 1.0 ? min(asked, min(before, after)) : 0.0;
      // (a corner is a quadratic: 1.62 radii long where it turns a right angle)
      elbowBend[i] = elbowR[i] * (2.0 - 0.3768 * (1.0 - dot(elbowD[i - 1], elbowD[i])));
    }
    elbowLong = 0.0;
    for (int j = 0; j < ROUTE_MOST - 1; ++j) {
      if (float(j) >= elbowCount - 1.0) break;
      elbowLong += elbowSeg[j] - elbowR[j] - elbowR[j + 1] + elbowBend[j + 1];
    }
  }
  // The point of the elbow \`s\` along it, in its own terms, and the way it runs there (\`way\`).
  // With \`corner\` (a point, from 1) it is the point \`u\` across that corner (0 to 1) instead, so a
  // corner of no radius still turns: the sides of its line go round it
  vec2 elbowAt(float s, float corner, float u, out vec2 way) {
    float from = 0.0;
    for (int j = 0; j < ROUTE_MOST - 1; ++j) {
      vec2 d = elbowD[j];
      float straight = elbowSeg[j] - elbowR[j] - elbowR[j + 1];
      bool last = float(j) >= elbowCount - 2.0;
      bool there = corner == float(j + 1);
      if (corner < 0.5 && (last || s <= from + straight)) {
        way = d;
        return elbowP[j] + d * (elbowR[j] + clamp(s - from, 0.0, straight));
      }
      from += straight;
      float bend = elbowBend[j + 1];
      if (there || (corner < 0.5 && s <= from + bend)) {
        float v = there ? u : (bend > 0.0 ? (s - from) / bend : 0.0);
        vec2 next = elbowD[j + 1];
        way = normalize(mix(d, next, v));
        return elbowP[j + 1] + elbowR[j + 1] * (v * v * next - (1.0 - v) * (1.0 - v) * d);
      }
      from += bend;
    }
    way = elbowD[ROUTE_MOST - 2];
    return elbowP[ROUTE_MOST - 1];
  }
  // The same in the scene, \`way\` per unit of \`s\`
  vec3 elbowPoint(float s, float corner, float u, out vec3 way) {
    vec2 run;
    vec2 at = elbowAt(s, corner, u, run);
    vec2 left = vec2(-elbowAxis.y, elbowAxis.x);
    vec2 plane = elbowAxis * at.x + left * at.y;
    vec2 runs = elbowAxis * run.x + left * run.y;
    float share = elbowLong > 0.0 ? s / elbowLong : 0.0;
    way = sideOf() * runs.x + topOf() * runs.y + elbowDepth / max(elbowLong, 1e-6);
    return elbowOrigin + sideOf() * plane.x + topOf() * plane.y + elbowDepth * share;
  }
  // A link whose path follows the ways its ends face (path.x below 0: ROUTES of links.js). An end
  // faces out of the side of its node it is on (a shape's way, in \`more\`), or when it faces no
  // way, toward the other end along the way the link mostly runs. A curve (-1) leaves and enters
  // along them (curveReach()); an elbow (-2) runs in right angles, with round corners of path.y
  // (a length as linkLook() writes them)
  bool linkRoute(vec4 from, vec4 to, vec2 rows, vec4 path, vec3 start, vec3 finish, vec4 end0, vec4 end1, vec4 more0, vec4 more1, out vec3 q0, out vec3 q1, out vec3 q2, out vec3 q3) {
    vec3 side = sideOf(), top = topOf();
    vec3 line = finish - start;
    vec2 run = vec2(dot(line, side), dot(line, top));
    vec2 main = abs(run.x) >= abs(run.y) ? vec2(sign(run.x), 0.0) : vec2(0.0, sign(run.y));
    if (path.x < -2.5) {
      // Through points (-3): an end leaves the way it faces, or else toward the point nearest it.
      // An end at the node itself meets a point level with it, or over or under it, straight
      // (straightOn()): where a router brought the line in
      vec3 first = path.w > 0.0 ? throughPoint(path.z) : finish;
      vec3 last = path.w > 0.0 ? throughPoint(path.z + min(path.w, float(ROUTE_MOST - 2)) - 1.0) : start;
      vec2 toFirst = vec2(dot(first - start, side), dot(first - start, top));
      vec2 toLast = vec2(dot(last - finish, side), dot(last - finish, top));
      vec2 face0 = dot(more0.yz, more0.yz) > 0.0 ? vec2(more0.y, more0.z * upright) : (length(toFirst) > 0.0 ? normalize(toFirst) : main);
      vec2 face1 = dot(more1.yz, more1.yz) > 0.0 ? vec2(more1.y, more1.z * upright) : (length(toLast) > 0.0 ? normalize(toLast) : -main);
      vec2 meet;
      if (end0.z < 0.0 && path.w > 0.0 && straightOn(rows.x, from, toFirst, meet)) q0 = start + side * meet.x + top * meet.y;
      else q0 = start + (side * face0.x + top * face0.y) * endReach(rows.x, from, end0, more0.x, face0);
      if (end1.z < 0.0 && path.w > 0.0 && straightOn(rows.y, to, toLast, meet)) q3 = finish + side * meet.x + top * meet.y;
      else q3 = finish + (side * face1.x + top * face1.y) * endReach(rows.y, to, end1, more1.x, face1);
      vec3 span = q3 - q0;
      vec2 gone = vec2(dot(span, side), dot(span, top));
      if (length(gone) <= 1e-6 * length(line) && path.w < 0.5) return false;
      q1 = mix(q0, q3, 1.0 / 3.0);
      q2 = mix(q0, q3, 2.0 / 3.0);
      float scale = pixelsPerUnit((modelViewProjection * vec4(q0, 1.0)).w);
      float radius = path.y < 0.0 ? -path.y : path.y * pixelRatio / scale;
      throughRoute(q0, span - side * gone.x - top * gone.y, gone, path.z, path.w, radius);
      return elbowLong > 0.0;
    }
    // (in the plane's terms: the plane's y is a mark's times upright)
    vec2 face0 = dot(more0.yz, more0.yz) > 0.0 ? vec2(more0.y, more0.z * upright) : main;
    vec2 face1 = dot(more1.yz, more1.yz) > 0.0 ? vec2(more1.y, more1.z * upright) : -main;
    vec3 way0 = side * face0.x + top * face0.y, way1 = side * face1.x + top * face1.y;
    q0 = start + way0 * endReach(rows.x, from, end0, more0.x, face0);
    q3 = finish + way1 * endReach(rows.y, to, end1, more1.x, face1);
    vec3 span = q3 - q0;
    vec2 gone = vec2(dot(span, side), dot(span, top));
    float apart = length(gone);
    if (apart <= 1e-6 * length(line)) return false;
    float scale = pixelsPerUnit((modelViewProjection * vec4(q0, 1.0)).w);
    if (path.x > -1.5) {
      float least = ${STUB.toFixed(1)} * pixelRatio / scale;
      q1 = q0 + way0 * curveReach(gone, face0, least);
      q2 = q3 + way1 * curveReach(-gone, face1, least);
      return true;
    }
    q1 = mix(q0, q3, 1.0 / 3.0);
    q2 = mix(q0, q3, 2.0 / 3.0);
    float radius = path.y < 0.0 ? -path.y : path.y * pixelRatio / scale;
    elbowRoute(q0, span - side * gone.x - top * gone.y, gone, face0, -face1, radius, max(2.0 * radius, ${STUB.toFixed(1)} * pixelRatio / scale));
    return true;
  }
#else
  // (without routes no link is an elbow: see linkPrograms() of programs.js)
  const bool elbowed = false;
#endif
  bool linkCurve(vec4 from, vec4 to, vec2 rows, vec4 places, vec4 path, out vec3 q0, out vec3 q1, out vec3 q2, out vec3 q3) {
    vec4 end0, end1, more0, more1;
#ifdef LINK_ROUTES
    elbowed = false;
#endif
#ifdef LINK_ROUTES
    if (path.x < -2.5) {
      // A route through points ends where it comes nearest them: at the end that costs least
      // against its first point (and its last), as the ways they face count (endCost()). An end
      // that is a line (a row's side) is where the route meets it straight, as near as it can be
      vec3 first = path.w > 0.0 ? throughPoint(path.z) : to.xyz;
      vec3 last = path.w > 0.0 ? throughPoint(path.z + min(path.w, float(ROUTE_MOST - 2)) - 1.0) : from.xyz;
      end0 = vec4(0.0, 0.0, -1.0, -1.0);
      end1 = end0;
      more0 = vec4(0.0);
      more1 = more0;
      if (places.y > 0.0) end0 = onEndLine(from.xyz, endAgainst(places.x, places.y, from.xyz, first, vec2(0.0), true, more0), first);
      if (places.w > 0.0) end1 = onEndLine(to.xyz, endAgainst(places.z, places.w, to.xyz, last, vec2(0.0), true, more1), last);
    } else
#endif
    {
      endPair(places, from.xyz, to.xyz, path.x < 0.0, end0, end1, more0, more1);
      end0 = onEndLine(from.xyz, end0, endPoint(to.xyz, end1));
      end1 = onEndLine(to.xyz, end1, endPoint(from.xyz, end0));
    }
    vec3 start = endPoint(from.xyz, end0);
    vec3 finish = endPoint(to.xyz, end1);
    vec3 line = finish - start;
    float length3 = length(line);
    // The link as it runs in the plane the nodes lie in: it leaves a node where it crosses the
    // node's border there. A link that leans into the depth is under the node for longer, and
    // one that runs straight into it is under its nodes all the way. A route through points runs
    // where its points are, even back to its own node (a loop). (linkRoute() is called in one
    // place only: a shader compiler copies a function into every place that calls it, and this
    // one is long)
#ifdef LINK_ROUTES
    bool runsThrough = path.x < -2.5 && path.w > 0.0;
#else
    const bool runsThrough = false;
#endif
    if (!runsThrough && (length3 <= 0.0 || inPlaneLength(line) <= 1e-6 * length3)) return false;
#ifdef LINK_ROUTES
    if (path.x < 0.0) return linkRoute(from, to, rows, path, start, finish, end0, end1, more0, more1, q0, q1, q2, q3);
#endif
    vec3 c1 = start + line * path.x + leftOf(line) * path.y;
    vec3 c2 = start + line * path.z + leftOf(line) * path.w;
    // ...the way the curve leaves it
    vec3 out0 = c1 - start, out1 = c2 - finish;
    float plane0 = inPlaneLength(out0), plane1 = inPlaneLength(out1);
    if (plane0 <= 1e-6 * length3 || plane1 <= 1e-6 * length3) return false;
    float reach0 = endReach(rows.x, from, end0, more0.x, vec2(dot(out0, sideOf()), dot(out0, topOf())) / plane0);
    float reach1 = endReach(rows.y, to, end1, more1.x, vec2(dot(out1, sideOf()), dot(out1, topOf())) / plane1);
    // (nothing shows when the nodes take all of it: as much as its control points go)
    if (reach0 + reach1 >= plane0 + inPlaneLength(c2 - c1) + plane1) return false;
    q0 = start + out0 * (reach0 / plane0);
    q3 = finish + out1 * (reach1 / plane1);
    // A straight link runs evenly between its borders; a curve keeps its control points
    bool straight = path.y == 0.0 && path.w == 0.0;
    q1 = straight ? mix(q0, q3, 1.0 / 3.0) : c1;
    q2 = straight ? mix(q0, q3, 2.0 / 3.0) : c2;
    return true;
  }
  vec3 bezier(vec3 q0, vec3 q1, vec3 q2, vec3 q3, float t) {
    float s = 1.0 - t;
    return s * s * s * q0 + 3.0 * s * s * t * q1 + 3.0 * s * t * t * q2 + t * t * t * q3;
  }
  // The way it runs at t (its derivative)
  vec3 bezierSlope(vec3 q0, vec3 q1, vec3 q2, vec3 q3, float t) {
    float s = 1.0 - t;
    return 3.0 * s * s * (q1 - q0) + 6.0 * s * t * (q2 - q1) + 3.0 * t * t * (q3 - q2);
  }
  // The point of the link at t (0 where it leaves its from node's border, 1 where it meets its to
  // node's) and the way it runs there, per unit of t: on its cubic, or evenly along its elbow
  vec3 linkPoint(vec3 q0, vec3 q1, vec3 q2, vec3 q3, float t) {
#ifdef LINK_ROUTES
    if (elbowed) {
      vec3 way;
      return elbowPoint(t * elbowLong, 0.0, 0.0, way);
    }
#endif
    return bezier(q0, q1, q2, q3, t);
  }
  vec3 linkSlope(vec3 q0, vec3 q1, vec3 q2, vec3 q3, float t) {
#ifdef LINK_ROUTES
    if (elbowed) {
      vec3 way;
      elbowPoint(t * elbowLong, 0.0, 0.0, way);
      return way * elbowLong;
    }
#endif
    return bezierSlope(q0, q1, q2, q3, t);
  }
#ifdef LINK_ROUTES
  // The point of an elbow for the vertex \`v\` of a line drawn in \`pieces\` pieces: its first at
  // the start, as many on each corner as the pieces allow (up to 7), the rest at its end, held to
  // the part that shows (\`range\`, two shares of it), so a corner is drawn in as many pieces
  // however long the link is (6 in an elbow's 32). Its t
  float elbowVertex(float v, float pieces, vec2 range, out vec3 here, out vec3 way) {
    float corner = 0.0, u = 0.0;
    float s = v < 0.5 ? 0.0 : elbowLong;
    float from = 0.0;
    float each = clamp(floor((pieces - 1.0) / max(elbowCount - 2.0, 1.0)), 2.0, 7.0);
    for (int j = 0; j < ROUTE_MOST - 2; ++j) {
      from += elbowSeg[j] - elbowR[j] - elbowR[j + 1];
      float first = 1.0 + each * float(j);
      if (v >= first && v < first + each && float(j) < elbowCount - 2.0) {
        corner = float(j + 1);
        u = (v - first) / (each - 1.0);
        s = from + u * elbowBend[j + 1];
      }
      from += elbowBend[j + 1];
    }
    float lo = range.x * elbowLong, hi = range.y * elbowLong;
    if (s < lo || s > hi) {
      corner = 0.0;
      s = clamp(s, lo, hi);
    }
    here = elbowPoint(s, corner, u, way);
    return elbowLong > 0.0 ? s / elbowLong : 0.0;
  }
#endif
`;

/**
 * The same for the link shaders, with LINK_SPAN, `resolution`, and the attributes `ends` (the
 * rows of the link's two nodes), `arrow` (a number of ARROWS), `look` (see links.js), `places`
 * and `path` (see LINK_SPAN).
 *
 * linkEnds() gives the curve that shows (see linkCurve()) and its ends as clip coordinates
 * (clipAt() gives its other points), about how many pixels long it is on
 * the screen, where things are on it (t): the line from, the line to, the tip of the head at
 * its from end and at its to end (past the gaps); the length of the head at each end in pixels
 * (0: none) and the line's width in pixels at each end. It returns false when nothing of the
 * link shows. A head runs from where the line stops to its tip, so the two meet. A curve is
 * drawn in pieces, and its dashes are spread over t evenly: where it bends hard they are a
 * little uneven.
 */
export const LINK_ENDS = `
  uniform float upright;
  // Room between a link and its node's border (a length as linkLook() writes it)
  uniform float gap;
  attribute vec2 ends;
  attribute float arrow;
  // width, head, dash on, dash off (lengths as linkLook() writes them)
  attribute vec4 look;
  attribute vec4 places;
  attribute vec4 path;
  ${LINK_LENGTHS}
  ${LINK_SPAN}
  // A head's length in pixels where a scene unit is \`scale\` pixels, on a line \`width\` pixels
  // wide of which \`shown\` pixels show (0: no head)
  float headOf(float scale, float width, float shown) {
    float size = look.y != 0.0 ? pixelsOf(look.y, scale) : max(${HEAD_SIZE.toFixed(1)} * pixelRatio, 4.0 * width);
    size = min(size, 0.5 * shown);
    return ${HEAD_WIDTH.toFixed(4)} * size > width + 0.5 ? size : 0.0;
  }
  bool isStraight() {
    return path.x >= 0.0 && path.y == 0.0 && path.w == 0.0;
  }
  vec2 onScreen(vec4 clip) {
    return resolution * (0.5 * clip.xy / clip.w + 0.5);
  }
  // How the curve runs on the screen where its point is \`clip\` and its slope \`slope\`: pixels
  // per unit of t, the way
  vec2 screenSlope(vec3 slope, vec4 clip) {
    vec4 s = modelViewProjection * vec4(slope, 0.0);
    return 0.5 * resolution * (s.xy * clip.w - clip.xy * s.w) / (clip.w * clip.w);
  }
  // The point at t as clip coordinates. On a straight link t is a share of the way on the
  // screen, which in a view with depth is not the same share of the way in the scene
  vec4 clipAt(vec3 q0, vec3 q1, vec3 q2, vec3 q3, vec4 clip0, vec4 clip1, float t) {
    if (isStraight()) return mix(clip0, clip1, t * clip0.w / mix(clip1.w, clip0.w, t));
    return modelViewProjection * vec4(linkPoint(q0, q1, q2, q3, t), 1.0);
  }
  // A head is as long on the screen as it should be: its base is where the curve is \`head\`
  // pixels from the tip at tipAt, toward the curve's end \`farEnd\`, found from the guess baseAt
  // by the Illinois method (fitHead() in JS, which says why)
  float fitHead(vec3 q0, vec3 q1, vec3 q2, vec3 q3, vec4 clip0, vec4 clip1, float tipAt, float baseAt, float farEnd, float head) {
    vec2 tip = onScreen(clipAt(q0, q1, q2, q3, clip0, clip1, tipAt));
    float near = tipAt, offNear = -head, far = farEnd;
    float offFar = length(onScreen(clipAt(q0, q1, q2, q3, clip0, clip1, farEnd)) - tip) - head;
    if (offFar <= 0.0) return farEnd;
    float t = baseAt, side = 0.0;
    for (int i = 0; i < ${HEAD_STEPS}; i++) {
      float off = length(onScreen(clipAt(q0, q1, q2, q3, clip0, clip1, t)) - tip) - head;
      if (off > 0.0) {
        far = t;
        offFar = off;
        if (side > 0.5) offNear *= 0.5;
        side = 1.0;
      } else {
        near = t;
        offNear = off;
        if (side < -0.5) offFar *= 0.5;
        side = -1.0;
      }
      t = near + (far - near) * offNear / (offNear - offFar);
    }
    return t;
  }
  void fitHeads(vec3 q0, vec3 q1, vec3 q2, vec3 q3, vec4 clip0, vec4 clip1, vec2 heads, inout vec4 part) {
    if (heads.x > 0.0) part.x = fitHead(q0, q1, q2, q3, clip0, clip1, part.z, part.x, 1.0, heads.x);
    if (heads.y > 0.0) part.y = fitHead(q0, q1, q2, q3, clip0, clip1, part.w, part.y, 0.0, heads.y);
  }
  bool linkEnds(vec4 from, vec4 to, out vec3 q0, out vec3 q1, out vec3 q2, out vec3 q3, out vec4 clip0, out vec4 clip1, out float pixels, out vec4 part, out vec2 heads, out vec2 wide) {
    if (!linkCurve(from, to, ends, places, path, q0, q1, q2, q3)) return false;
    clip0 = modelViewProjection * vec4(q0, 1.0);
    clip1 = modelViewProjection * vec4(q3, 1.0);
    vec2 screen0 = onScreen(clip0);
    pixels = length(onScreen(clip1) - screen0);
    float speed0 = pixels, speed1 = pixels;
#ifdef LINK_ROUTES
    if (elbowed) {
      // (t runs evenly along an elbow)
      pixels = elbowLong * 0.5 * (pixelsPerUnit(clip0.w) + pixelsPerUnit(clip1.w));
      speed0 = pixels;
      speed1 = pixels;
    } else
#endif
    if (!isStraight()) {
      // A curve is about as long as the mean of its chord and the path of its control points
      // (Gravesen)
      vec2 screen1 = onScreen(modelViewProjection * vec4(q1, 1.0)), screen2 = onScreen(modelViewProjection * vec4(q2, 1.0));
      pixels = 0.5 * (pixels + length(screen1 - screen0) + length(screen2 - screen1) + length(onScreen(clip1) - screen2));
      // (pixels into t by how fast the curve runs at each end)
      speed0 = length(screenSlope(3.0 * (q1 - q0), clip0));
      speed1 = length(screenSlope(3.0 * (q3 - q2), clip1));
    }
    float scale0 = pixelsPerUnit(clip0.w), scale1 = pixelsPerUnit(clip1.w);
    float gap0 = pixelsOf(gap, scale0), gap1 = pixelsOf(gap, scale1);
    float shown = pixels - gap0 - gap1;
    if (shown <= 0.0) return false;
    wide = vec2(pixelsOf(look.x, scale0), pixelsOf(look.x, scale1));
    heads = vec2(0.0);
    if (arrow > 1.5) heads.x = headOf(scale0, wide.x, shown);
    if (arrow > 0.5 && (arrow < 1.5 || arrow > 2.5)) heads.y = headOf(scale1, wide.y, shown);
    speed0 = max(speed0, 1e-6);
    speed1 = max(speed1, 1e-6);
    // (held to the curve: where it bends hard at an end, pixels into t is only a guess)
    part = clamp(vec4((gap0 + heads.x) / speed0, 1.0 - (gap1 + heads.y) / speed1, gap0 / speed0, 1.0 - gap1 / speed1), 0.0, 1.0);
    bool curved = !isStraight();
#ifdef LINK_ROUTES
    if (elbowed) curved = false;
#endif
    if (curved) fitHeads(q0, q1, q2, q3, clip0, clip1, heads, part);
    return true;
  }
`;
