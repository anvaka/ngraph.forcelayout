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
 *
 * `from` and `to`: {x, y, kind, hx, hy, corner} (the node's middle, its shape of shapes.js,
 * half its sides and the view's `nodeCorner`). `arrow`: a number of ARROWS. `size`: a head's
 * length, `linkWidth`: the line's width (pixels).
 */
export function cutLink(from, to, arrow, size, linkWidth, gap = 0) {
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
 * linkSpan() gives the points p0 and p1 in the scene where that part starts and ends, and the
 * direction it runs in the plane of the nodes. It returns false when none of the link shows.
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
  bool linkSpan(vec4 from, vec4 to, vec2 rows, vec4 places, out vec3 p0, out vec3 p1, out vec2 toward) {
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
    vec2 run = vec2(dot(line, sideOf()), dot(line, topOf()));
    float inPlane = length(run);
    if (length3 <= 0.0 || inPlane <= 1e-6 * length3) return false;
    toward = run / inPlane;
    float cut0 = endReach(rows.x, from, end0, outline0, toward) / inPlane;
    float cut1 = endReach(rows.y, to, end1, outline1, -toward) / inPlane;
    if (cut0 + cut1 >= 1.0) return false;
    p0 = start + line * cut0;
    p1 = finish - line * cut1;
    return true;
  }
`;

/**
 * The same for the link shaders, with LINK_SPAN, `resolution`, and the attributes `ends` (the
 * rows of the link's two nodes), `arrow` (a number of ARROWS), `look` (see links.js) and
 * `places` (see LINK_SPAN).
 *
 * linkEnds() gives where the link's line starts and ends, as clip coordinates and in pixels, the
 * length of the head at each end in pixels (0: none) and the line's width in pixels at each end.
 * It returns false when nothing of the link shows.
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
  ${LINK_LENGTHS}
  ${LINK_SPAN}
  // A head's length in pixels where a scene unit is \`scale\` pixels, on a line \`width\` pixels
  // wide of which \`shown\` pixels show (0: no head)
  float headOf(float scale, float width, float shown) {
    float size = look.y != 0.0 ? pixelsOf(look.y, scale) : max(${HEAD_SIZE.toFixed(1)} * pixelRatio, 4.0 * width);
    size = min(size, 0.5 * shown);
    return ${HEAD_WIDTH.toFixed(4)} * size > width + 0.5 ? size : 0.0;
  }
  bool linkEnds(vec4 from, vec4 to, out vec4 clip0, out vec4 clip1, out vec2 screen0, out vec2 screen1, out vec2 heads, out vec2 wide) {
    vec3 p0, p1;
    vec2 toward;
    if (!linkSpan(from, to, ends, places, p0, p1, toward)) return false;
    clip0 = modelViewProjection * vec4(p0, 1.0);
    clip1 = modelViewProjection * vec4(p1, 1.0);
    screen0 = resolution * (0.5 * clip0.xy / clip0.w + 0.5);
    screen1 = resolution * (0.5 * clip1.xy / clip1.w + 0.5);
    float scale0 = pixelsPerUnit(clip0.w), scale1 = pixelsPerUnit(clip1.w);
    float gap0 = pixelsOf(gap, scale0), gap1 = pixelsOf(gap, scale1);
    float shown = length(screen1 - screen0) - gap0 - gap1;
    if (shown <= 0.0) return false;
    vec2 unit = normalize(screen1 - screen0);
    screen0 += unit * gap0;
    screen1 -= unit * gap1;
    wide = vec2(pixelsOf(look.x, scale0), pixelsOf(look.x, scale1));
    heads = vec2(0.0);
    if (arrow > 1.5) heads.x = headOf(scale0, wide.x, shown);
    if (arrow > 0.5 && (arrow < 1.5 || arrow > 2.5)) heads.y = headOf(scale1, wide.y, shown);
    return true;
  }
`;
