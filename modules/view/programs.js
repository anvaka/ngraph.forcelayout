// The programs of the view: nodes as discs, boxes and other shapes, and links that end at the
// borders of their nodes, with arrow heads, as wide and dashed as each says (links.js).
// Both read node positions from the positions texture (see positions.js), so the CPU never touches
// an edge after it is built. The texture's fourth float holds the node's flags (see flags.js):
// nodes and links read their style from it with the same fetch.
//
// Edges smooth their own sides: the quad is half a pixel wider on each side than the line, and
// the fragment shader scales alpha by how much of the pixel the line covers. Multisampling (the
// WebGL default) is not needed, and should be off: with it, every blended edge fragment is written
// to every sample, which made edges the most expensive part of a frame. Nodes smooth their
// border the same way, over one pixel (with OES_standard_derivatives; without it the border is
// hard).
//
// A node's fragment measures its distance to the border of the node's shape (shapes.js has one
// distance function per shape; a disc is a box with corners as round as half its side). So one
// shader draws every shape, and a ring follows the border of any of them.
//
// Each program draws in two passes. The first (`pass` 0) skips nodes flagged ON_TOP and the links
// that touch them; the second (`pass` 1) draws only those, from short lists, after everything
// else, so a highlight is never buried under faint links.
import {createProgram, createBuffer, bindAttribute, unbindAttribute} from './gl.js';
import {SHAPE_DISTANCE} from './shapes.js';
import {LINK_ENDS, HEAD_WIDTH} from './arrows.js';
import {MOST_THROUGH} from './links.js';

// Row `i` of the positions texture: xyz, and the node's flags in w. Layers of modules (labels)
// read positions the same way.
export const POSITION_OF = `
  uniform highp sampler2D positions;
  uniform vec2 positionsSize;
  vec4 positionOf(float row) {
    float y = floor(row / positionsSize.x);
    float x = row - y * positionsSize.x;
    return texture2D(positions, vec2((x + 0.5) / positionsSize.x, (y + 0.5) / positionsSize.y));
  }
  // 1.0 when flags has the bit (a power of two)
  float hasFlag(float flags, float bit) {
    return mod(floor(flags / bit + 0.5 / bit), 2.0);
  }
  // Hovered, dragged or focused
  float isPointed(float flags) {
    return max(hasFlag(flags, 1.0), max(hasFlag(flags, 4.0), hasFlag(flags, 8.0)));
  }
  // Out of view: the instance draws nothing
  const vec4 NOWHERE = vec4(0.0, 0.0, 2.0, 1.0);
`;

// Fog in depth (3D): what is farther from the camera fades, from full at fog.x to fog.z at fog.y
// (clip w). fog.z = 1 turns it off.
export const FOG = `
  uniform vec3 fog;
  float fogOf(float w) {
    if (fog.z >= 1.0) return 1.0;
    return mix(1.0, fog.z, clamp((w - fog.x) / max(fog.y - fog.x, 1e-6), 0.0, 1.0));
  }
`;

// The plane a node lies in, for a shader that has \`modelViewProjection\`: the layout's own
// while the drawing is flat, and the screen's when it has depth. A node then faces the viewer
// from every side, as it is picked (see pick.js), and a view of the flat drawing that is turned
// turns the nodes with it.
export const NODE_PLANE = `
  // 1 when the drawing has depth
  uniform float facing;
  // The plane's two axes in the scene: the screen's right and top, or the layout's x and y
  vec3 sideOf() {
    return facing > 0.5 ? normalize(vec3(modelViewProjection[0][0], modelViewProjection[1][0], modelViewProjection[2][0])) : vec3(1.0, 0.0, 0.0);
  }
  vec3 topOf() {
    return facing > 0.5 ? normalize(vec3(modelViewProjection[0][1], modelViewProjection[1][1], modelViewProjection[2][1])) : vec3(0.0, 1.0, 0.0);
  }
  // The point of the scene that is \`local\` from a node's \`middle\`, in the node's plane
  vec3 inNodePlane(vec3 middle, vec2 local) {
    return middle + sideOf() * local.x + topOf() * local.y;
  }
`;

/** -1 when the view shows the nodes' plane mirrored (a flat drawing seen from behind), else 1 */
export function uprightOf(m, hasDepth) {
  return !hasDepth && m[0] * m[5] - m[4] * m[1] < 0 ? -1 : 1;
}

// A node's sides as drawn, for the nodes, for the links that end at their borders and for what a
// module draws in a node (an icon). A shader that includes it has \`modelViewProjection\`,
// \`resolution\` and POSITION_OF.
export const NODE_SIDES = `
  ${NODE_PLANE}
  // Sizes of flagged nodes: x scales the node, y is the smallest diameter in pixels
  uniform vec2 pointedSize;
  uniform vec2 selectedSize;
  // Smallest diameter, in pixels, of the smallest node (0: none); bigger nodes keep their order:
  // a node size/baseSize times as big is at least sqrt of that times minSize wide
  uniform float minSize;
  uniform float baseSize;
  // Pixels per unit of the scene at clip depth w
  float pixelsPerUnit(float w) {
    return 0.5 * resolution.y * length(vec3(modelViewProjection[0][1], modelViewProjection[1][1], modelViewProjection[2][1])) / max(w, 1e-6);
  }
  // Width and height, in scene units, of a node with \`shape\` (a dot: its diameter and 0; a node
  // with sides: its width and height), \`flags\` and \`room\`, where a unit is \`scale\` pixels
  vec2 sidesOf(vec2 shape, float flags, float room, float scale) {
    bool box = shape.y > 0.0;
    vec2 sides = box ? shape : vec2(shape.x);
    // Every node is at least minSize pixels wide, so a node's color shows at any zoom (a disc
    // wider by the square root of its size; a box at least that on each side)
    if (minSize > 0.0) sides = max(sides, vec2(minSize * (box ? 1.0 : sqrt(max(shape.x / baseSize, 1.0))) / scale));
    // ...but a disc is no wider than its room, where nodes crowd (highlighted nodes keep their size)
    if (room > 0.0 && flags == 0.0 && !box) sides = min(sides, vec2(room));
    if (flags > 0.0) {
      // A flagged disc grows. A box doesn't: its size is the one the layout made room for
      if (hasFlag(flags, 2.0) > 0.5) sides = max(box ? sides : sides * selectedSize.x, vec2(selectedSize.y / scale));
      if (isPointed(flags) > 0.5) sides = max(box ? sides : sides * pointedSize.x, vec2(pointedSize.y / scale));
    }
    return sides;
  }
  // A node's outline as the view passes it: its kind (KINDS of shapes.js), and for a box the
  // radius of its corners as a share of its shorter side after the point (1.25: a box whose
  // corners take a quarter)
  float kindOf(float outline) {
    return floor(outline + 0.001);
  }
  // The radius of the corners: a disc's are half its side, a box's its own share, the others
  // have none
  float cornerOf(float outline, vec2 sides) {
    float kind = kindOf(outline);
    return (kind < 0.5 ? 0.5 : kind < 1.5 ? clamp(outline - kind, 0.0, 0.5) : 0.0) * min(sides.x, sides.y);
  }
`;

const NODE_VERTEX = `
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // Colors of flagged nodes; alpha 0 keeps the node's own color
  uniform vec4 pointedColor;
  uniform vec4 selectedColor;
  // Rings around pointed and selected nodes (alpha 0: none), the halo between a node and its ring
  // (the background's color, so the ring reads on any node color), and in pixels the halo's and
  // the ring's widths
  uniform vec4 pointedRing;
  uniform vec4 selectedRing;
  // The ring of a focused node (the keyboard's place, a node search went to); alpha 0: pointedRing
  uniform vec4 focusedRing;
  uniform vec4 ringHalo;
  uniform vec2 ringSize;
  // Alpha of nodes that are neither selected, next to a selected node, nor pointed at, while
  // something is selected (1 otherwise)
  uniform float dimAlpha;
  ${FOG}
  ${POSITION_OF}
  ${NODE_SIDES}
  attribute vec2 point; // corner of the quad, per vertex
  attribute float row;  // per node
  // A dot: its diameter and 0. A node with sides: its width and height. In scene units
  attribute vec2 shape;
  // The outline drawn in that room (KINDS of shapes.js, and a box's corners after the point)
  attribute float kind;
  // Widest diameter a disc's neighbourhood leaves it, in scene units (0: no cap; see room.js)
  attribute float room;
  attribute vec4 color; // 0xRRGGBBAA as four bytes

  varying vec4 vColor;
  // In scene units: the fragment's place from the node's middle, and the node's half width, half
  // height and the radius of its corners
  varying vec2 vPoint;
  varying vec3 vShape;
  varying float vKind;
  // Scene units from the node's border to where its halo ends and to where its ring ends (both 0
  // for nodes without a ring)
  varying vec2 vRadii;
  varying vec4 vRing;
  varying vec4 vHalo;
  void main() {
    vec4 position = positionOf(row);
    float flags = position.w;
    if (hasFlag(flags, 128.0) != pass) {
      gl_Position = NOWHERE;
      return;
    }
    vec4 c = color.abgr;
    vec4 ring = vec4(0.0);
    float scale = 1.0;
    if (flags > 0.0 || minSize > 0.0) {
      vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
      scale = pixelsPerUnit(center.w);
    }
    vec2 sides = sidesOf(shape, flags, room, scale);
    if (flags > 0.0) {
      float pointed = isPointed(flags);
      float selected = hasFlag(flags, 2.0);
      if (selected > 0.5 && selectedColor.a > 0.0) c = selectedColor;
      if (pointed > 0.5 && pointedColor.a > 0.0) c = pointedColor;
      if (pointed + selected + hasFlag(flags, 16.0) < 0.5) c.a *= dimAlpha;
      // A pointer on the node wins, then focus, then selection
      float pointer = max(hasFlag(flags, 1.0), hasFlag(flags, 4.0));
      float focused = hasFlag(flags, 8.0);
      ring = pointer > 0.5 && pointedRing.a > 0.0 ? pointedRing
        : focused > 0.5 && focusedRing.a > 0.0 ? focusedRing
        : pointed > 0.5 && pointedRing.a > 0.0 ? pointedRing
        : selected > 0.5 ? selectedRing : vec4(0.0);
    } else {
      c.a *= dimAlpha;
    }
    vec2 quad = sides;
    vRadii = vec2(0.0);
    if (ring.a > 0.0) {
      // The quad grows by the halo and the ring, which keep their width in pixels at any zoom
      vRadii = vec2(ringSize.x, ringSize.x + ringSize.y) / scale;
      quad = sides + 2.0 * vRadii.y;
    }
    gl_Position = modelViewProjection * vec4(inNodePlane(position.xyz, point * quad), 1.0);
    if (flags == 0.0) c.a *= fogOf(gl_Position.w);
    vColor = c;
    vRing = ring;
    vHalo = vec4(ringHalo.rgb, ringHalo.a * c.a);
    vPoint = point * quad;
    vShape = vec3(0.5 * sides, cornerOf(kind, sides));
    vKind = kindOf(kind);
  }`;

const NODE_FRAGMENT = `
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  // 0: the whole node; 1: only its solid inside; 2: only its smoothed edge
  uniform float part;
  // -1 when the view mirrors the scene: a triangle points up on the screen
  uniform float upright;
  varying vec4 vColor;
  varying vec2 vPoint;
  varying vec3 vShape;
  varying float vKind;
  varying vec2 vRadii;
  varying vec4 vRing;
  varying vec4 vHalo;
  ${SHAPE_DISTANCE}
  void main() {
    // The distance to the border of the node's shape, below 0 inside it
    float dist = shapeDistance(vKind, vec2(vPoint.x, vPoint.y * upright), vShape);
  #ifdef GL_OES_standard_derivatives
    // one pixel, in scene units
    float pixel = max(fwidth(dist), 1e-12);
    float coverage = clamp((vRadii.y - dist) / pixel + 0.5, 0.0, 1.0);
    if (coverage <= 0.0 || (part == 1.0 && coverage < 1.0) || (part == 2.0 && coverage >= 1.0)) {discard;}
    vec4 c = vColor;
    if (vRing.a > 0.0) {
      // node, then halo, then ring, each border smoothed over a pixel
      c = mix(c, vHalo, clamp(dist / pixel + 0.5, 0.0, 1.0));
      c = mix(c, vRing, clamp((dist - vRadii.x) / pixel + 0.5, 0.0, 1.0));
    }
    gl_FragColor = vec4(c.rgb, c.a * coverage);
  #else
    if (dist >= vRadii.y) {discard;}
    vec4 c = vColor;
    if (vRing.a > 0.0) c = dist < 0.0 ? vColor : dist < vRadii.x ? vHalo : vRing;
    gl_FragColor = c;
  #endif
  }`;

// What every link shader starts with: a link's color by the flags of its two nodes
const LINK_HEAD = `
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // Alpha (at least) of links that touch a selected or pointed-at node, and their color (alpha 0:
  // they keep their own)
  uniform float litAlpha;
  uniform vec4 litColor;
  uniform float dimAlpha;
  ${FOG}
  ${POSITION_OF}
  attribute vec2 point; // corner of the quad, per vertex
  attribute vec4 color;
  varying vec4 vColor;
  // Whether the link is drawn in this pass
  bool inPass(vec4 from, vec4 to) {
    return max(hasFlag(from.w, 128.0), hasFlag(to.w, 128.0)) == pass;
  }
  // The link's color at clip depth w
  vec4 linkColor(vec4 from, vec4 to, float w) {
    vec4 c = color.abgr;
    float lit = max(max(isPointed(from.w), hasFlag(from.w, 2.0)), max(isPointed(to.w), hasFlag(to.w, 2.0)));
    if (lit > 0.5) {
      if (litColor.a > 0.0) c.rgb = litColor.rgb;
      c.a = max(c.a, litAlpha);
    } else c.a *= dimAlpha * fogOf(w);
    return c;
  }
`;

// A link from border to border of its nodes, short of its heads (arrows.js), as wide as its look
// says, solid or dashed
const LINE_VERTEX = `
  ${LINK_HEAD}
  ${NODE_SIDES}
  ${LINK_ENDS}
  // How many pieces a curve is drawn in (a straight link is one: see curveStrip())
  uniform float segments;
  // In pixels: how far from the middle of the line, and the line's width
  varying float vAcross;
  varying float vWidth;
  // The dashes, on and off in pixels (0: solid), and where along the line (see below)
  varying vec2 vDash;
  varying vec2 vAlong;
  void main() {
    vec4 from = positionOf(ends.x);
    vec4 to = positionOf(ends.y);
    bool straight = isStraight();
    vec3 q0, q1, q2, q3;
    vec4 clip0, clip1, part;
    float pixels;
    vec2 heads, wide;
    if (!inPass(from, to) || !linkEnds(from, to, q0, q1, q2, q3, clip0, clip1, pixels, part, heads, wide)) {
      gl_Position = NOWHERE;
      return;
    }
    float t;
    vec4 clip;
    vec2 along;
#ifdef LINK_ROUTES
    if (elbowed) {
      // (its pieces go to its corners: see elbowVertex())
      vec3 here, way;
      t = elbowVertex(point.y, segments, part.xy, here, way);
      clip = modelViewProjection * vec4(here, 1.0);
      along = normalize(screenSlope(way, clip));
    } else
#endif
    {
      // (a straight link is the first piece: the pieces after it, a curve's, shrink to its end)
      t = mix(part.x, part.y, straight ? min(point.y, 1.0) : point.y / segments);
      clip = clipAt(q0, q1, q2, q3, clip0, clip1, t);
      along = normalize(straight ? onScreen(clip1) - onScreen(clip0) : screenSlope(bezierSlope(q0, q1, q2, q3, t), clip));
    }
    // Half a pixel wider on each side, for the smoothed sides
    vWidth = mix(wide.x, wide.y, t);
    vAcross = (vWidth + 1.0) * point.x;
    vec2 pt = onScreen(clip) + vec2(-along.y, along.x) * vAcross;
    gl_Position = vec4(clip.w * (2.0 * pt / resolution - 1.0), clip.z, clip.w);
    float scale = pixelsPerUnit(gl_Position.w);
    vDash = look.z == 0.0 ? vec2(0.0) : vec2(pixelsOf(look.z, scale), pixelsOf(look.w, scale));
    // Dashes are counted in pixels along the screen from where the line starts, but a varying is
    // interpolated over depth: it gets the pixels times w, and w, and the fragment divides
    vAlong = vec2((t - part.x) * pixels, 1.0) * gl_Position.w;
    vColor = linkColor(from, to, gl_Position.w);
  }`;

// The heads at one end of the links (\`tip\` 1: where they point, 0: where they start). A head is
// a triangle in a quad: from a pixel behind its base to its tip, a pixel wider on each side
const HEAD_VERTEX = `
  ${LINK_HEAD}
  ${NODE_SIDES}
  ${LINK_ENDS}
  uniform float tip;
  // In pixels: how far the fragment is from the head's base (toward the tip) and from its middle
  // line, the head's length and width, and the line's width
  varying vec2 vAt;
  varying vec2 vSize;
  varying float vWidth;
  void main() {
    vec4 from = positionOf(ends.x);
    vec4 to = positionOf(ends.y);
    vec3 q0, q1, q2, q3;
    vec4 clip0, clip1, part;
    float pixels;
    vec2 heads, wide;
    if (!inPass(from, to) || !linkEnds(from, to, q0, q1, q2, q3, clip0, clip1, pixels, part, heads, wide) || (tip > 0.5 ? heads.y : heads.x) <= 0.0) {
      gl_Position = NOWHERE;
      return;
    }
    // From where the line stops to its tip, past the gap
    vec4 clip = clipAt(q0, q1, q2, q3, clip0, clip1, tip > 0.5 ? part.w : part.z);
    vec2 at = onScreen(clip);
    vec2 toward = at - onScreen(clipAt(q0, q1, q2, q3, clip0, clip1, tip > 0.5 ? part.y : part.x));
    float size = length(toward);
    if (size <= 0.0) {
      gl_Position = NOWHERE;
      return;
    }
    toward /= size;
    vWidth = tip > 0.5 ? wide.y : wide.x;
    vSize = vec2(size, ${HEAD_WIDTH.toFixed(4)} * size);
    vAt = vec2(mix(-1.0, size, point.y), (vSize.y + 2.0) * point.x);
    vec2 pt = at - toward * (size - vAt.x) + vec2(-toward.y, toward.x) * vAt.y;
    gl_Position = vec4(clip.w * (2.0 * pt / resolution - 1.0), clip.z, clip.w);
    vColor = linkColor(from, to, clip.w);
  }`;

const HEAD_FRAGMENT = `
  precision highp float;
  varying vec4 vColor;
  varying vec2 vAt;
  varying vec2 vSize;
  varying float vWidth;
  void main() {
    float halfWidth = 0.5 * vSize.y;
    // The distance to the head's slanted sides, below 0 inside it
    float side = (abs(vAt.y) * vSize.x + vAt.x * halfWidth - vSize.x * halfWidth) / length(vec2(vSize.x, halfWidth));
    // The line ends where the head begins: no smoothing where the two meet, so they neither
    // overlap nor part; the base is smoothed beside the line
    float base = abs(vAt.y) <= 0.5 * vWidth ? step(0.0, vAt.x) : clamp(vAt.x + 0.5, 0.0, 1.0);
    gl_FragColor = vec4(vColor.rgb, vColor.a * clamp(0.5 - side, 0.0, 1.0) * base);
  }`;

const LINE_FRAGMENT = `
  precision highp float;
  varying vec4 vColor;
  varying float vAcross;
  varying float vWidth;
  varying vec2 vDash;
  varying vec2 vAlong;
  void main() {
    // the part of this pixel (one unit wide, centered here) that the line covers
    float coverage = clamp(0.5 * vWidth + 0.5 - abs(vAcross), 0.0, 1.0);
    if (vDash.x > 0.0) {
      // ...and of its dash: from the dash's start and end, or the next dash's start
      float period = vDash.x + vDash.y;
      float at = mod(vAlong.x / vAlong.y, period);
      coverage *= clamp(max(min(at, vDash.x - at), at - period) + 0.5, 0.0, 1.0);
    }
    gl_FragColor = vec4(vColor.rgb, vColor.a * coverage);
  }`;

const POSITION_UNIFORMS = ['modelViewProjection', 'positions', 'positionsSize'];

// Two triangles of a quad
const NODE_QUAD = new Float32Array([-0.5, -0.5, -0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, -0.5, -0.5, -0.5]);
const EDGE_QUAD = new Float32Array([-0.5, 0, -0.5, 1, 0.5, 1, -0.5, 0, 0.5, 1, 0.5, 0]);
// How many pieces a curved link is drawn in, and the strip of triangles they make: a side
// (x) and where along the link (y, from 0 to THROUGH_SEGMENTS), two points at each step. Its
// first four points are one straight piece. A link through points takes more: its corners share
// them (elbowVertex() of arrows.js)
export const CURVE_SEGMENTS = 32;
export const THROUGH_SEGMENTS = 64;
function curveStrip() {
  let data = new Float32Array(4 * (THROUGH_SEGMENTS + 1));
  for (let i = 0; i <= THROUGH_SEGMENTS; ++i) data.set([-0.5, i, 0.5, i], 4 * i);
  return data;
}

/**
 * Draws `nodes.count` nodes: buffers `nodes.rows`, `nodes.shapes` (two floats: a dot's diameter
 * and 0, or a node's width and height), `nodes.kinds` (the outline, see shapes.js) and
 * `nodes.colors`, one entry each. `style` holds the
 * uniforms of flagged nodes (see index.js), `pass` is 0 or 1 (see above).
 *
 * With depth (`positions.hasDepth`, a layout in 3D or more) nodes are drawn in two passes: first
 * their solid insides, which write depth, then their smoothed edges, which are tested against
 * depth but don't write it. An edge then blends over whatever is behind it and is hidden by
 * whatever is in front, in any drawing order. In 2D every node is at depth 0 and one pass draws
 * them in order.
 */
export function createNodeProgram(gl, instancing) {
  let info = createProgram(gl, NODE_VERTEX, NODE_FRAGMENT, ['point', 'row', 'shape', 'kind', 'color', 'room'], POSITION_UNIFORMS.concat([
    'part', 'pass', 'resolution', 'upright', 'facing', 'pointedColor', 'pointedSize', 'selectedColor', 'selectedSize', 'dimAlpha', 'minSize', 'baseSize', 'fog', 'pointedRing', 'selectedRing', 'focusedRing', 'ringHalo', 'ringSize'
  ]));
  let quad = createBuffer(gl, NODE_QUAD);
  let a = info.attributes, u = info.uniforms;

  return {
    draw(nodes, positions, modelViewProjection, drawContext, style, pass) {
      if (!nodes.count) return;
      gl.useProgram(info.program);
      setPositionUniforms(gl, u, positions, modelViewProjection);
      gl.uniform1f(u.pass, pass);
      gl.uniform2f(u.resolution, drawContext.width, drawContext.height);
      gl.uniform4fv(u.pointedColor, style.pointedColor);
      gl.uniform2fv(u.pointedSize, style.pointedSize);
      gl.uniform4fv(u.selectedColor, style.selectedColor);
      gl.uniform2fv(u.selectedSize, style.selectedSize);
      gl.uniform1f(u.dimAlpha, style.dimAlpha);
      gl.uniform1f(u.minSize, style.minSize || 0);
      gl.uniform4fv(u.pointedRing, style.pointedRing);
      gl.uniform4fv(u.selectedRing, style.selectedRing);
      gl.uniform4fv(u.focusedRing, style.focusedRing);
      gl.uniform4fv(u.ringHalo, style.ringHalo);
      gl.uniform2fv(u.ringSize, style.ringSize);
      gl.uniform1f(u.baseSize, style.baseSize || 1);
      gl.uniform1f(u.upright, uprightOf(modelViewProjection, positions.hasDepth));
      gl.uniform1f(u.facing, positions.hasDepth ? 1 : 0);
      gl.uniform3fv(u.fog, style.fog);
      bindAttribute(gl, instancing, a.point, quad, 2, gl.FLOAT, false, 0);
      bindAttribute(gl, instancing, a.row, nodes.rows, 1, gl.FLOAT, false, 1);
      bindAttribute(gl, instancing, a.shape, nodes.shapes, 2, gl.FLOAT, false, 1);
      // Without kinds a node is a disc, or a box when it has sides
      if (nodes.kinds) bindAttribute(gl, instancing, a.kind, nodes.kinds, 1, gl.FLOAT, false, 1);
      else {
        gl.disableVertexAttribArray(a.kind);
        gl.vertexAttrib1f(a.kind, 0);
      }
      bindAttribute(gl, instancing, a.color, nodes.colors, 4, gl.UNSIGNED_BYTE, true, 1);
      // Nodes without a room buffer (those drawn on top) have no cap: one value for all
      if (nodes.rooms) bindAttribute(gl, instancing, a.room, nodes.rooms, 1, gl.FLOAT, false, 1);
      else {
        gl.disableVertexAttribArray(a.room);
        gl.vertexAttrib1f(a.room, 0);
      }
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      if (positions.hasDepth) {
        gl.uniform1f(u.part, 1);
        instancing.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, nodes.count);
        gl.depthMask(false);
        gl.uniform1f(u.part, 2);
        instancing.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, nodes.count);
        gl.depthMask(true);
      } else {
        gl.uniform1f(u.part, 0);
        instancing.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, nodes.count);
      }
      gl.disable(gl.DEPTH_TEST);
      [a.point, a.row, a.shape, a.color].forEach(location => unbindAttribute(gl, instancing, location));
      if (nodes.rooms) unbindAttribute(gl, instancing, a.room);
      if (nodes.kinds) unbindAttribute(gl, instancing, a.kind);
    },
    dispose() {
      gl.deleteBuffer(quad);
      gl.deleteProgram(info.program);
    }
  };
}

/**
 * Draws links: `drawLines()` their lines, `drawHeads()` their heads (arrows.js), each of
 * `edges.count` links from the buffers `edges.ends` (two rows per link), `edges.colors`,
 * `edges.arrows` (a number of ARROWS per link, or null: none) and `edges.looks` (four numbers
 * per link, see links.js, or null: `edges.look` for all of them), `edges.places` with
 * `edges.endShapes` ({texture, width, rows}): where links end when not at their nodes, and
 * `edges.paths` (four numbers per link, or null: `edges.path` for all of them): how they bend,
 * see LINK_SPAN. While `edges.curved` is false every link is drawn straight, in one piece; when
 * it is true every link takes CURVE_SEGMENTS pieces (a straight one draws the first), and
 * THROUGH_SEGMENTS while `edges.through` ({texture, width, rows}: the points links run through,
 * see pathOf() of links.js) is set. While `edges.routed` is true (some link's path is 'curve',
 * 'elbow' or through points) the shaders have the code for them. `edges.heads` says which ends
 * any link has a head at (bit 1: where links point, bit 2: where they start), and `edges.gap` is
 * the room between a link and its nodes. `outlines` is a texture with a row per node, as the
 * positions: its width, its height (0: a dot), its shape and its room. `style.litAlpha` and
 * `style.dimAlpha` style links by the flags of their ends.
 */
export function createLinkProgram(gl, instancing) {
  let attributes = ['point', 'ends', 'arrow', 'look', 'color', 'places', 'path'];
  let uniforms = POSITION_UNIFORMS.concat(['resolution', 'pass', 'litAlpha', 'litColor', 'dimAlpha', 'fog', 'segments',
    'outlines', 'endShapes', 'endShapesSize', 'throughPoints', 'throughPointsSize', 'upright', 'facing', 'tip', 'pointedSize', 'selectedSize', 'minSize', 'baseSize', 'pixelRatio', 'gap', 'drawing']);
  // The programs for links of points ([0]), for when some link follows the ways its ends face
  // ([1], made when one does: their code makes every link's shaders slower), and for when some
  // link runs through points ([2]: routes of more points, slower again)
  let made = [null, null, null];
  let programsFor = edges => {
    let routed = edges.through ? 2 : edges.routed ? 1 : 0;
    if (!made[routed]) {
      let define = routed ? '#define LINK_ROUTES\n' : '';
      if (routed === 2) define += `#define ROUTE_MOST ${MOST_THROUGH + 2}\n`;
      made[routed] = {
        lines: createProgram(gl, define + LINE_VERTEX, LINE_FRAGMENT, attributes, uniforms),
        heads: createProgram(gl, define + HEAD_VERTEX, HEAD_FRAGMENT, attributes, uniforms)
      };
    }
    return made[routed];
  };
  let quad = createBuffer(gl, EDGE_QUAD);
  let pieces = createBuffer(gl, curveStrip());

  return {
    drawLines(edges, positions, outlines, modelViewProjection, drawContext, style, pass) {
      if (!edges.count) return;
      let lines = programsFor(edges).lines;
      use(lines, edges, positions, outlines, modelViewProjection, drawContext, style, pass);
      // (a curve is drawn in pieces; while no link bends, every link is one)
      let segments = edges.through ? THROUGH_SEGMENTS : edges.curved ? CURVE_SEGMENTS : 1;
      gl.uniform1f(lines.uniforms.segments, segments);
      bindAttribute(gl, instancing, lines.attributes.point, pieces, 2, gl.FLOAT, false, 0);
      instancing.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 2 * (segments + 1), edges.count);
      release(lines, edges);
    },
    drawHeads(edges, positions, outlines, modelViewProjection, drawContext, style, pass) {
      if (!edges.count || !edges.heads || !edges.arrows) return;
      let heads = programsFor(edges).heads;
      use(heads, edges, positions, outlines, modelViewProjection, drawContext, style, pass);
      for (let end = 1; end <= 2; ++end) {
        if (!(edges.heads & end)) continue;
        gl.uniform1f(heads.uniforms.tip, end === 1 ? 1 : 0);
        instancing.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, edges.count);
      }
      release(heads, edges);
    },
    dispose() {
      gl.deleteBuffer(quad);
      gl.deleteBuffer(pieces);
      made.forEach(programs => {
        if (!programs) return;
        gl.deleteProgram(programs.lines.program);
        gl.deleteProgram(programs.heads.program);
      });
    }
  };

  function use(info, edges, positions, outlines, modelViewProjection, drawContext, style, pass) {
    let a = info.attributes, u = info.uniforms;
    gl.useProgram(info.program);
    setPositionUniforms(gl, u, positions, modelViewProjection);
    gl.uniform1f(u.pass, pass);
    gl.uniform1f(u.litAlpha, style.litAlpha);
    gl.uniform4fv(u.litColor, style.litColor);
    gl.uniform1f(u.dimAlpha, style.dimAlpha);
    gl.uniform3fv(u.fog, style.fog);
    gl.uniform2f(u.resolution, drawContext.width, drawContext.height);
    gl.uniform1f(u.pixelRatio, drawContext.pixelRatio || 1);
    gl.uniform1f(u.gap, edges.gap || 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, outlines);
    // (without shapes to end at no link reads it, and a texture is still bound)
    let shapes = edges.places && edges.endShapes;
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, shapes ? shapes.texture : outlines);
    gl.activeTexture(gl.TEXTURE0);
    gl.uniform1i(u.outlines, 1);
    gl.uniform1i(u.endShapes, 2);
    gl.uniform2f(u.endShapesSize, shapes ? shapes.width : 1, shapes ? shapes.rows : 1);
    // (the same for the points links run through)
    let through = edges.through;
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, through ? through.texture : outlines);
    gl.activeTexture(gl.TEXTURE0);
    if (u.throughPoints) gl.uniform1i(u.throughPoints, 3);
    if (u.throughPointsSize) gl.uniform2f(u.throughPointsSize, through ? through.width : 1, through ? through.rows : 1);
    gl.uniform4fv(u.drawing, style.drawing);
    gl.uniform1f(u.upright, uprightOf(modelViewProjection, positions.hasDepth));
    gl.uniform1f(u.facing, positions.hasDepth ? 1 : 0);
    gl.uniform2fv(u.pointedSize, style.pointedSize);
    gl.uniform2fv(u.selectedSize, style.selectedSize);
    gl.uniform1f(u.minSize, style.minSize || 0);
    gl.uniform1f(u.baseSize, style.baseSize || 1);
    bindAttribute(gl, instancing, a.point, quad, 2, gl.FLOAT, false, 0);
    bindAttribute(gl, instancing, a.ends, edges.ends, 2, gl.FLOAT, false, 1);
    bindAttribute(gl, instancing, a.color, edges.colors, 4, gl.UNSIGNED_BYTE, true, 1);
    // (one value for every link: no buffer)
    if (edges.arrows) bindAttribute(gl, instancing, a.arrow, edges.arrows, 1, gl.FLOAT, false, 1);
    else {
      gl.disableVertexAttribArray(a.arrow);
      gl.vertexAttrib1f(a.arrow, 0);
    }
    if (shapes) bindAttribute(gl, instancing, a.places, edges.places, 4, gl.FLOAT, false, 1);
    else {
      gl.disableVertexAttribArray(a.places);
      gl.vertexAttrib4f(a.places, 0, 0, 0, 0);
    }
    if (edges.looks) bindAttribute(gl, instancing, a.look, edges.looks, 4, gl.FLOAT, false, 1);
    else {
      gl.disableVertexAttribArray(a.look);
      gl.vertexAttrib4fv(a.look, edges.look);
    }
    if (edges.paths) bindAttribute(gl, instancing, a.path, edges.paths, 4, gl.FLOAT, false, 1);
    else {
      gl.disableVertexAttribArray(a.path);
      gl.vertexAttrib4fv(a.path, edges.path);
    }
  }

  function release(info, edges) {
    let a = info.attributes;
    [a.point, a.ends, a.color].forEach(location => unbindAttribute(gl, instancing, location));
    if (edges.arrows) unbindAttribute(gl, instancing, a.arrow);
    if (edges.looks) unbindAttribute(gl, instancing, a.look);
    if (edges.paths) unbindAttribute(gl, instancing, a.path);
    if (edges.places && edges.endShapes) unbindAttribute(gl, instancing, a.places);
  }
}

// -1 when the view mirrors the scene: what points up in the scene points down on the screen
function setPositionUniforms(gl, u, positions, modelViewProjection) {
  gl.uniformMatrix4fv(u.modelViewProjection, false, modelViewProjection);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, positions.texture);
  gl.uniform1i(u.positions, 0);
  gl.uniform2f(u.positionsSize, positions.width, positions.rows);
}
