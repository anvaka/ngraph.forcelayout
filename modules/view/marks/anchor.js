// Where a mark is drawn: from its node's middle, as a node's marks and names are, or on a link,
// at a share of the part of the link that shows between its nodes, level or turned along it.
// The shaders find that part as the link shaders do (LINK_SPAN of arrows.js), so a mark on a
// link follows the link, and stops where the link's line does, at no cost to the CPU per frame.
import {NODE_SIDES} from '../programs.js';
import {LINK_SPAN} from '../arrows.js';
import {MOST_THROUGH} from '../links.js';
import {unbindAttribute} from '../gl.js';

// Floats per mark for where it is, in a buffer beside the marks' own: the row of the link's
// other node (-1: the mark is its node's), the share of the link it is at, how far along and
// across the link it is moved (scene units), the link's places and path (see LINK_SPAN), how it
// is placed (how it turns (TURNS), 1 when the offset is a gap from its edge (`clear`), which way
// across goes (SIDES), 1 when it is on the straight line between the link's nodes), and the box
// around its marks (lowest x, lowest y, highest x, highest y, from its middle)
export const ANCHOR_STRIDE = 20;
export const TURNS = {level: 0, along: 1, readable: 2};
export const SIDES = {left: 0, up: 1};

export const ANCHOR_ATTRIBUTES = ['onLink', 'linkPlaces', 'linkPath', 'linkHow', 'linkRoom'];
export const ANCHOR_UNIFORMS = ['outlines', 'endShapes', 'endShapesSize', 'throughPoints', 'throughPointsSize', 'drawing', 'pointedSize', 'selectedSize', 'minSize', 'baseSize'];

// GLSL, after the shader's `modelViewProjection`, `resolution`, `upright` and `pixelRatio`, and
// positionOf().
// It brings NODE_SIDES (inNodePlane(), pixelsPerUnit()). (Made when a program is: see markHead.)
// (with the code for links that follow the ways their ends face or run through points: marks on
// links are few)
export const anchorCode = () => `
  ${NODE_SIDES}
#define LINK_ROUTES
#define ROUTE_MOST ${MOST_THROUGH + 2}
  ${LINK_SPAN}
  attribute vec4 onLink;
  attribute vec4 linkPlaces;
  attribute vec4 linkPath;
  attribute vec4 linkHow;
  attribute vec4 linkRoom;
  // The parameter of the curve where it is \`gap\` (scene units) from its point at \`t0\`, toward
  // \`farEnd\`, found as heads are (Illinois); -1 when the curve ends nearer than that
  float alongCurve(vec3 q0, vec3 q1, vec3 q2, vec3 q3, float t0, float farEnd, float gap) {
    vec3 start = linkPoint(q0, q1, q2, q3, t0);
    float near = t0, offNear = -gap, far = farEnd;
    float offFar = length(linkPoint(q0, q1, q2, q3, farEnd) - start) - gap;
    if (offFar < 0.0) return -1.0;
    float t = near + (far - near) * offNear / (offNear - offFar), side = 0.0;
    for (int i = 0; i < 6; i++) {
      float off = length(linkPoint(q0, q1, q2, q3, t) - start) - gap;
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
  // How far the box \`room\` (lowest x, lowest y, highest x, highest y from its middle) reaches
  // the way \`way\`
  float roomToward(vec4 room, vec2 way) {
    return max(way.x * room.x, way.x * room.z) + max(way.y * room.y, way.y * room.w);
  }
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
    // On the link's path, or on the straight line between its nodes' middles (between two
    // curves that bow apart: the ends of a curve that shows lean the way it bows)
    bool straight = linkHow.w > 0.5;
    vec3 point = straight ? mix(from.xyz, to.xyz, onLink.y) : linkPoint(q0, q1, q2, q3, onLink.y);
    vec3 slope = straight ? to.xyz - from.xyz : linkSlope(q0, q1, q2, q3, onLink.y);
    vec2 run = vec2(dot(slope, sideOf()), dot(slope, topOf()));
    if (length(run) <= 0.0) return false;
    // The way the link runs there, in the mark's units
    vec2 along = normalize(vec2(run.x, run.y * upright));
    // Never upside down: along the link as it reads, from left to right on the screen
    if (linkHow.x > 1.5) {
      vec4 c = modelViewProjection * vec4(point, 1.0), s = modelViewProjection * vec4(slope, 0.0);
      if (s.x * c.w - c.x * s.w < 0.0) along = -along;
    }
    // Across: to the left of that way, or toward the top (to the right of a line that runs
    // straight up or down)
    vec2 across = vec2(-along.y, along.x);
    float flip = linkHow.z > 0.5 && (across.y < -1e-3 || (abs(across.y) <= 1e-3 && across.x < 0.0)) ? -1.0 : 1.0;
    across *= flip;
    vec2 offset = onLink.zw;
    if (linkHow.y > 0.5) {
      // The offset is a gap from the mark's edge: the mark is moved the way the offset goes (at
      // an end, into the link) by the gap and by as far as its box reaches back toward the point
      bool turned = linkHow.x > 0.5;
      vec2 ownAlong = turned ? vec2(1.0, 0.0) : along;
      vec2 ownAcross = turned ? vec2(0.0, flip) : across;
      float ahead = offset.x != 0.0 ? sign(offset.x) : onLink.y <= 0.0 ? 1.0 : onLink.y >= 1.0 ? -1.0 : 0.0;
      float aside = sign(offset.y);
      offset = vec2(ahead * (abs(offset.x) + roomToward(linkRoom, -ahead * ownAlong)),
        aside * (abs(offset.y) + roomToward(linkRoom, -aside * ownAcross)));
    }
    // On a curve, an offset along the link follows it: the mark goes to the point of the curve
    // that far away and turns the way the curve runs there, so marks at an end stay on their
    // line where it turns soon after the node (a crow's foot and the bars of a key)
    if (!straight && abs(offset.x) > 0.0) {
      float t = alongCurve(q0, q1, q2, q3, onLink.y, offset.x > 0.0 ? 1.0 : 0.0, abs(offset.x));
      vec3 there = t >= 0.0 ? linkSlope(q0, q1, q2, q3, t) : vec3(0.0);
      vec2 runThere = vec2(dot(there, sideOf()), dot(there, topOf()));
      if (length(runThere) > 0.0) {
        point = linkPoint(q0, q1, q2, q3, t);
        float wasFlipped = dot(along, normalize(vec2(run.x, run.y * upright))) < 0.0 ? -1.0 : 1.0;
        along = wasFlipped * normalize(vec2(runThere.x, runThere.y * upright));
        across = vec2(-along.y, along.x);
        across *= linkHow.z > 0.5 && (across.y < -1e-3 || (abs(across.y) <= 1e-3 && across.x < 0.0)) ? -1.0 : 1.0;
        offset.x = 0.0;
      }
    }
    vec2 moved = along * offset.x + across * offset.y;
    at = inNodePlane(point, vec2(moved.x, moved.y * upright));
    if (linkHow.x > 0.5) xAxis = along;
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
 * Binds what anchorOf() reads: the links' textures (`frame.links`, texture units 2 to 4), the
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
    gl.uniform1i(u.throughPoints, 0);
    return;
  }
  let style = frame.style;
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D, links.outlines);
  gl.activeTexture(gl.TEXTURE3);
  gl.bindTexture(gl.TEXTURE_2D, links.endShapes ? links.endShapes.texture : links.outlines);
  gl.activeTexture(gl.TEXTURE4);
  gl.bindTexture(gl.TEXTURE_2D, links.through ? links.through.texture : links.outlines);
  gl.activeTexture(gl.TEXTURE0);
  gl.uniform1i(u.outlines, 2);
  gl.uniform1i(u.endShapes, 3);
  gl.uniform2f(u.endShapesSize, links.endShapes ? links.endShapes.width : 1, links.endShapes ? links.endShapes.rows : 1);
  gl.uniform1i(u.throughPoints, 4);
  gl.uniform2f(u.throughPointsSize, links.through ? links.through.width : 1, links.through ? links.through.rows : 1);
  gl.uniform4fv(u.drawing, style.drawing);
  gl.uniform2fv(u.pointedSize, style.pointedSize);
  gl.uniform2fv(u.selectedSize, style.selectedSize);
  gl.uniform1f(u.minSize, style.minSize || 0);
  gl.uniform1f(u.baseSize, style.baseSize || 1);
  let stride = ANCHOR_STRIDE * 4, start = first * stride;
  gl.bindBuffer(gl.ARRAY_BUFFER, anchors);
  [[a.onLink, 4, 0], [a.linkPlaces, 4, 16], [a.linkPath, 4, 32], [a.linkHow, 4, 48], [a.linkRoom, 4, 64]].forEach(([location, size, offset]) => {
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
