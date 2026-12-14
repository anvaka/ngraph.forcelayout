// Arrow heads on links. `linkArrow` says which end of a link has one: true or 'to' (where the
// link points, its `toId`), 'from', 'both', or nothing; or `link => one of those`.
//
// A link with a head is drawn from the border of one node to the border of the other, whatever
// their shapes: the link looks for the border along its own line with the distance function the
// node is drawn with (shapes.js), so a shape that can be drawn can be pointed at. The head's tip
// is on the border, and the line stops where its head begins.
//
// A head is `linkArrowSize` pixels long (9, or 4 link widths when that is more) and three
// quarters as wide, at any zoom, as a link keeps its width. It is never longer than half of
// what shows of its link, and a head that would be no wider than the line is left out: a
// drawing seen from far loses its heads before they turn into noise.
//
// The rules are here once for the picture (JS) and once for the shaders (LINK_ENDS).
import {borderAlong, cornerRadius, SHAPE_DISTANCE, BORDER_ALONG} from './shapes.js';

/** What the shader knows a link's heads by */
export const ARROWS = {none: 0, to: 1, from: 2, both: 3};

/** A head's width as a share of its length */
export const HEAD_WIDTH = 0.75;

/** The number (ARROWS) of what `linkArrow` gave for a link */
export function arrowCode(value) {
  if (value === true) return ARROWS.to;
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(ARROWS, value) ? ARROWS[value] : 0;
}

/** `linkArrow` as a function of the link that returns a number of ARROWS, or null when no link has a head */
export function arrowOf(linkArrow) {
  if (typeof linkArrow === 'function') return link => arrowCode(linkArrow(link));
  let code = arrowCode(linkArrow);
  return code ? () => code : null;
}

/** The length of a head in pixels: `size`, or the default for links `linkWidth` wide */
export function headSize(size, linkWidth) {
  return size > 0 ? +size : Math.max(HEAD_SIZE, 4 * linkWidth);
}

const HEAD_SIZE = 9;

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
 * when nothing of it shows. A link with a head runs from border to border and its line ends
 * where a head begins; `heads` has a triangle for each: [tip x, tip y, x, y, x, y].
 *
 * `from` and `to`: {x, y, kind, hx, hy, corner} (the node's middle, its shape of shapes.js,
 * half its sides and the view's `nodeCorner`). `arrow`: a number of ARROWS. `size`: a head's
 * length, `linkWidth`: the line's width.
 */
export function cutLink(from, to, arrow, size, linkWidth) {
  let dx = to.x - from.x, dy = to.y - from.y;
  let length = Math.hypot(dx, dy);
  let x1 = from.x, y1 = from.y, x2 = to.x, y2 = to.y;
  if (!arrow) return {x1, y1, x2, y2, heads: []};
  if (!(length > 0)) return null;
  let ux = dx / length, uy = dy / length;
  let atFrom = arrow === ARROWS.from || arrow === ARROWS.both, atTo = arrow === ARROWS.to || arrow === ARROWS.both;
  // (a shape's y runs up, the picture's down)
  let cut1 = reach(from, ux, -uy), cut2 = reach(to, -ux, uy);
  let visible = length - cut1 - cut2;
  if (!(visible > 0)) return null;
  let head = headLength(size, visible, linkWidth);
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
 * The same for the link shaders. A shader that includes it has `modelViewProjection`,
 * `resolution`, positionOf() and sidesOf() (programs.js), and the attributes `ends` (the rows
 * of the link's two nodes) and `arrow` (a number of ARROWS).
 *
 * linkEnds() gives where the link's line starts and ends, as clip coordinates and in pixels,
 * and the length of the head at each end in pixels (0: none). It returns false when nothing of
 * the link shows.
 */
export const LINK_ENDS = `
  // A row per node, as the positions: its width, its height (0: a dot), its shape and its room
  uniform highp sampler2D outlines;
  uniform float width;
  // The length of a head, in pixels
  uniform float head;
  // -1 when the view mirrors the scene
  uniform float upright;
  attribute vec2 ends;
  attribute float arrow;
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
  bool linkEnds(vec4 from, vec4 to, out vec4 clip0, out vec4 clip1, out vec2 screen0, out vec2 screen1, out vec2 heads) {
    vec3 start = from.xyz, end = to.xyz;
    heads = vec2(0.0);
    bool atFrom = arrow > 1.5, atTo = arrow > 0.5 && (arrow < 1.5 || arrow > 2.5);
    if (atFrom || atTo) {
      vec3 line = end - start;
      float length3 = length(line);
      // The link as it runs in the plane the nodes lie in: it leaves a node where it crosses the
      // node's border there. A link that leans into the depth is under the node for longer, and
      // one that runs straight into it is under its nodes all the way
      vec2 run = vec2(dot(line, sideOf()), dot(line, topOf()));
      float inPlane = length(run);
      if (length3 <= 0.0 || inPlane <= 1e-6 * length3) return false;
      vec2 toward = run / inPlane;
      float cut0 = reachOf(ends.x, from, toward) / inPlane;
      float cut1 = reachOf(ends.y, to, -toward) / inPlane;
      if (cut0 + cut1 >= 1.0) return false;
      start += line * cut0;
      end -= line * cut1;
    }
    clip0 = modelViewProjection * vec4(start, 1.0);
    clip1 = modelViewProjection * vec4(end, 1.0);
    screen0 = resolution * (0.5 * clip0.xy / clip0.w + 0.5);
    screen1 = resolution * (0.5 * clip1.xy / clip1.w + 0.5);
    if (atFrom || atTo) {
      float size = min(head, 0.5 * length(screen1 - screen0));
      if (${HEAD_WIDTH.toFixed(4)} * size > width + 0.5) heads = vec2(atFrom ? size : 0.0, atTo ? size : 0.0);
    }
    return true;
  }
`;
