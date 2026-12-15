// Where a mark is drawn: from its node's middle, as a node's marks and names are, or on a link,
// at a share of the part of the link that shows between its nodes, level or turned along it.
// The shaders find that part as the link shaders do (LINK_SPAN of arrows.js), so a mark on a
// link follows the link, and stops where the link's line does, at no cost to the CPU per frame.
import {NODE_SIDES} from '../programs.js';
import {LINK_SPAN} from '../arrows.js';
import {unbindAttribute} from '../gl.js';

// Floats per mark for where it is, in a buffer beside the marks' own: the row of the link's
// other node (-1: the mark is its node's), the share of the link it is at, how far along and
// across the link it is moved (scene units), the link's places and path (see LINK_SPAN), and
// how it turns (TURNS)
export const ANCHOR_STRIDE = 13;
export const TURNS = {level: 0, along: 1, readable: 2};

export const ANCHOR_ATTRIBUTES = ['onLink', 'linkPlaces', 'linkPath', 'linkTurn'];
export const ANCHOR_UNIFORMS = ['outlines', 'endShapes', 'endShapesSize', 'drawing', 'pointedSize', 'selectedSize', 'minSize', 'baseSize'];

// GLSL, after the shader's `modelViewProjection`, `resolution`, `upright` and `pixelRatio`, and
// positionOf().
// It brings NODE_SIDES (inNodePlane(), pixelsPerUnit()). (Made when a program is: see markHead.)
// (with the code for links that follow the ways their ends face: marks on links are few)
export const anchorCode = () => `
  ${NODE_SIDES}
#define LINK_ROUTES
  ${LINK_SPAN}
  attribute vec4 onLink;
  attribute vec4 linkPlaces;
  attribute vec4 linkPath;
  attribute float linkTurn;
  // Where the mark whose node is \`row\` is drawn from, the flags it is drawn by, and the way its
  // x runs, in its own units (y up on the screen). False: it is not drawn
  bool anchorOf(float row, out vec3 at, out float flags, out vec2 xAxis) {
    vec4 from = positionOf(row);
    at = from.xyz;
    flags = from.w;
    xAxis = vec2(1.0, 0.0);
    if (onLink.x < 0.0) return true;
    vec4 to = positionOf(onLink.x);
    vec3 q0, q1, q2, q3;
    if (!linkCurve(from, to, vec2(row, onLink.x), linkPlaces, linkPath, q0, q1, q2, q3)) return false;
    vec3 point = linkPoint(q0, q1, q2, q3, onLink.y);
    vec3 slope = linkSlope(q0, q1, q2, q3, onLink.y);
    vec2 run = vec2(dot(slope, sideOf()), dot(slope, topOf()));
    if (length(run) <= 0.0) return false;
    // The way the link runs there, in the mark's units
    vec2 along = normalize(vec2(run.x, run.y * upright));
    // Never upside down: along the link as it reads, from left to right on the screen
    if (linkTurn > 1.5) {
      vec4 c = modelViewProjection * vec4(point, 1.0), s = modelViewProjection * vec4(slope, 0.0);
      if (s.x * c.w - c.x * s.w < 0.0) along = -along;
    }
    vec2 moved = along * onLink.z + vec2(-along.y, along.x) * onLink.w;
    at = inNodePlane(point, vec2(moved.x, moved.y * upright));
    if (linkTurn > 0.5) xAxis = along;
    // As its link is: on top with its nodes, and not dimmed when one of them is lit (NEIGHBOR)
    float top = max(hasFlag(from.w, 128.0), hasFlag(to.w, 128.0));
    float lit = max(max(isPointed(from.w), hasFlag(from.w, 2.0)), max(isPointed(to.w), hasFlag(to.w, 2.0)));
    flags = 128.0 * top + 16.0 * lit;
    return true;
  }
  // The point \`local\` of a mark (its units, from its middle) in the scene
  vec3 markPoint(vec3 at, vec2 xAxis, vec2 local) {
    vec2 turned = xAxis * local.x + vec2(-xAxis.y, xAxis.x) * local.y;
    return inNodePlane(at, vec2(turned.x, turned.y * upright));
  }
`;

const NOT_ON_LINK = [-1, 0, 0, 0];

/**
 * Binds what anchorOf() reads: the links' textures (`frame.links`, from texture unit 2 on), the
 * sizes of flagged nodes (`frame.style`), and `anchors`, a buffer of ANCHOR_STRIDE floats per
 * mark from mark `first` on, or null when every mark is its node's.
 */
export function bindAnchors(gl, instancing, info, frame, anchors, first) {
  let a = info.attributes, u = info.uniforms;
  let links = anchors && frame.links;
  if (!links || !links.outlines) {
    disable(gl, a);
    gl.vertexAttrib4fv(a.onLink, NOT_ON_LINK);
    // (no mark reads them: the positions texture stands in)
    gl.uniform1i(u.outlines, 0);
    gl.uniform1i(u.endShapes, 0);
    return;
  }
  let style = frame.style;
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D, links.outlines);
  gl.activeTexture(gl.TEXTURE3);
  gl.bindTexture(gl.TEXTURE_2D, links.endShapes ? links.endShapes.texture : links.outlines);
  gl.activeTexture(gl.TEXTURE0);
  gl.uniform1i(u.outlines, 2);
  gl.uniform1i(u.endShapes, 3);
  gl.uniform2f(u.endShapesSize, links.endShapes ? links.endShapes.width : 1, links.endShapes ? links.endShapes.rows : 1);
  gl.uniform4fv(u.drawing, style.drawing);
  gl.uniform2fv(u.pointedSize, style.pointedSize);
  gl.uniform2fv(u.selectedSize, style.selectedSize);
  gl.uniform1f(u.minSize, style.minSize || 0);
  gl.uniform1f(u.baseSize, style.baseSize || 1);
  let stride = ANCHOR_STRIDE * 4, start = first * stride;
  gl.bindBuffer(gl.ARRAY_BUFFER, anchors);
  [[a.onLink, 4, 0], [a.linkPlaces, 4, 16], [a.linkPath, 4, 32], [a.linkTurn, 1, 48]].forEach(([location, size, offset]) => {
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, start + offset);
    instancing.vertexAttribDivisorANGLE(location, 1);
  });
}

export function releaseAnchors(gl, instancing, info, anchors) {
  if (!anchors) return;
  let a = info.attributes;
  ANCHOR_ATTRIBUTES.forEach(name => unbindAttribute(gl, instancing, a[name]));
}

function disable(gl, a) {
  ANCHOR_ATTRIBUTES.forEach(name => gl.disableVertexAttribArray(a[name]));
}

/** The buffer of where marks are (`data`, or none when every mark is its node's): `buffer` reused */
export function setAnchors(gl, buffer, data) {
  if (!data) {
    if (buffer) gl.deleteBuffer(buffer);
    return null;
  }
  let made = buffer || gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, made);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  return made;
}
