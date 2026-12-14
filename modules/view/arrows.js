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
import {borderAlong, cornerRadius, SHAPE_DISTANCE, BORDER_ALONG} from './shapes.js';
import {LINK_LENGTHS, HEAD_SIZE} from './links.js';

/** What the shader knows a link's heads by */
export const ARROWS = {none: 0, to: 1, from: 2, both: 3};

/** A head's width as a share of its length */
export const HEAD_WIDTH = 0.75;
// How many shapes of a node one end of a link may choose from (linkEnd names them)
export const MOST_ENDS = 16;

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
export function cutLink(from, to, arrow, size, linkWidth, gap = 0, path = null) {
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
  // (pixels into t by how fast the curve runs at each end)
  let speed0 = Math.hypot(...slopeAt(q, 0)), speed1 = Math.hypot(...slopeAt(q, 1));
  let t0 = (gap + (atFrom ? head : 0)) / speed0, t1 = 1 - (gap + (atTo ? head : 0)) / speed1;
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
 * positionOf(), sidesOf(), inNodePlane() and pixelsPerUnit() (programs.js). Its textures:
 * `outlines`, a row per node as the positions (width, height (0: a dot), outline, room); and
 * `endShapes`, the shapes links end at when not at their nodes, two texels each (x, y from the
 * node's middle, width, height; the outline as nodes have it), of which a link's `places` say
 * the first and how many there are at its from node, then at its to node (0 shapes: the node).
 *
 * A link runs along a cubic Bézier from its from end to its to end (the middle of a node, or a
 * shape of it), whose inner control points its `path` gives in the link's own terms (see
 * pathOf() of links.js): a share along the way between its ends, and a share of that length to
 * the left. linkCurve() gives the part that shows, a cubic again (q0 to q3): it starts where the
 * curve leaves its from node's border along the way it leaves, and ends where it meets its to
 * node's. It returns false when none of it shows. bezier() and bezierSlope() give its points
 * and the way it runs.
 */
export const LINK_SPAN = `
  uniform highp sampler2D outlines;
  uniform highp sampler2D endShapes;
  uniform vec2 endShapesSize;
  ${SHAPE_DISTANCE}
  ${BORDER_ALONG}
  // How far from its middle the node of \`row\` reaches towards \`toward\` (a direction in the
  // plane the node lies in), in scene units
  float reachOf(float row, vec4 position, vec2 toward) {
    float y = floor(row / positionsSize.x);
    float x = row - y * positionsSize.x;
    vec4 outline = texture2D(outlines, vec2((x + 0.5) / positionsSize.x, (y + 0.5) / positionsSize.y));
    vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
    vec2 sides = sidesOf(outline.xy, position.w, outline.w, pixelsPerUnit(center.w));
    return borderAlong(kindOf(outline.z), vec2(toward.x, toward.y * upright), vec3(0.5 * sides, cornerOf(outline.z, sides)));
  }
  vec4 endTexel(float i) {
    float y = floor(i / endShapesSize.x);
    float x = i - y * endShapesSize.x;
    return texture2D(endShapes, vec2((x + 0.5) / endShapesSize.x, (y + 0.5) / endShapesSize.y));
  }
  // Of the \`count\` shapes from \`first\` that a link may end at, at the node at \`at\`, the one
  // whose middle is nearest \`other\`: x, y, width, height (a width below 0: the node itself), and
  // its outline
  vec4 endAt(float first, float count, vec3 at, vec3 other, out float outline) {
    vec4 best = vec4(0.0, 0.0, -1.0, -1.0);
    float nearest = -1.0;
    outline = 0.0;
    for (int i = 0; i < ${MOST_ENDS}; ++i) {
      if (float(i) >= count) break;
      float texel = 2.0 * (first + float(i));
      vec4 shape = endTexel(texel);
      float away = distance(inNodePlane(at, vec2(shape.x, shape.y * upright)), other);
      if (nearest < 0.0 || away < nearest) {
        nearest = away;
        best = shape;
        outline = endTexel(texel + 1.0).x;
      }
    }
    return best;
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
  bool linkCurve(vec4 from, vec4 to, vec2 rows, vec4 places, vec4 path, out vec3 q0, out vec3 q1, out vec3 q2, out vec3 q3) {
    float outline0, outline1;
    vec4 end0 = endAt(places.x, places.y, from.xyz, to.xyz, outline0);
    vec4 end1 = endAt(places.z, places.w, to.xyz, from.xyz, outline1);
    vec3 start = end0.z < 0.0 ? from.xyz : inNodePlane(from.xyz, vec2(end0.x, end0.y * upright));
    vec3 finish = end1.z < 0.0 ? to.xyz : inNodePlane(to.xyz, vec2(end1.x, end1.y * upright));
    vec3 line = finish - start;
    float length3 = length(line);
    // The link as it runs in the plane the nodes lie in: it leaves a node where it crosses the
    // node's border there. A link that leans into the depth is under the node for longer, and
    // one that runs straight into it is under its nodes all the way
    if (length3 <= 0.0 || inPlaneLength(line) <= 1e-6 * length3) return false;
    vec3 c1 = start + line * path.x + leftOf(line) * path.y;
    vec3 c2 = start + line * path.z + leftOf(line) * path.w;
    // ...the way the curve leaves it
    vec3 out0 = c1 - start, out1 = c2 - finish;
    float plane0 = inPlaneLength(out0), plane1 = inPlaneLength(out1);
    if (plane0 <= 1e-6 * length3 || plane1 <= 1e-6 * length3) return false;
    float reach0 = endReach(rows.x, from, end0, outline0, vec2(dot(out0, sideOf()), dot(out0, topOf())) / plane0);
    float reach1 = endReach(rows.y, to, end1, outline1, vec2(dot(out1, sideOf()), dot(out1, topOf())) / plane1);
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
    return path.y == 0.0 && path.w == 0.0;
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
    return modelViewProjection * vec4(bezier(q0, q1, q2, q3, t), 1.0);
  }
  bool linkEnds(vec4 from, vec4 to, out vec3 q0, out vec3 q1, out vec3 q2, out vec3 q3, out vec4 clip0, out vec4 clip1, out float pixels, out vec4 part, out vec2 heads, out vec2 wide) {
    if (!linkCurve(from, to, ends, places, path, q0, q1, q2, q3)) return false;
    clip0 = modelViewProjection * vec4(q0, 1.0);
    clip1 = modelViewProjection * vec4(q3, 1.0);
    vec2 screen0 = onScreen(clip0);
    pixels = length(onScreen(clip1) - screen0);
    float speed0 = pixels, speed1 = pixels;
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
    part = vec4((gap0 + heads.x) / speed0, 1.0 - (gap1 + heads.y) / speed1, gap0 / speed0, 1.0 - gap1 / speed1);
    return true;
  }
`;
