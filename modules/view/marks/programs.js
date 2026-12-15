// Draws the pictures and the shapes of the marks module (modules/marks.js): one quad per mark,
// placed from its node's middle in scene units, as the names program places its glyphs. A mark
// moves, grows and fades with its node, and nothing is computed per frame on the CPU.
import {createProgram, createBuffer} from '../gl.js';
import {POSITION_OF, uprightOf} from '../programs.js';
import {anchorCode, bindAnchors, releaseAnchors, setAnchors, ANCHOR_ATTRIBUTES, ANCHOR_UNIFORMS, ANCHOR_STRIDE} from './anchor.js';
import {SHAPE_DISTANCE} from '../shapes.js';
import {EDGE_MASK} from '../icons/program.js';
import {PAINT} from '../names/program.js';

// Floats per picture: row, x and y of its middle from the node's middle, 0; its width and
// height (with the margin of its cell); its part of the atlas (left, top, right, bottom); its
// ink: -1 its own colors, else a TONE of names/program.js; a color of its own instead of the
// ink, or 0 0 for none (paintOf() of names/program.js); and the CSS pixels it fades in
// between, or 0 0 for the program's `least`
export const PICTURE_STRIDE = 15;
// Floats per shape: row, x and y of its middle, its kind (KINDS of shapes.js); its width,
// height, the radius of its corners and the width of its stroke; its color, 0 to 1; its
// stroke's color (paintOf()); the CSS pixels it fades in between (0 0: drawn at any size); its
// dash, on and off (0: none); its sweep, from and to, in degrees clockwise from the top
export const SHAPE_STRIDE = 20;

// What both vertex shaders start with: where the mark is (at its node or on a link, see
// anchor.js), how many pixels a unit of the scene is there, and whether the mark is drawn in
// this pass. (The shaders are made when a program is: text at the top of a module would stay in
// every bundle that imports the view.)
const markHead = () => `
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // -1 when the camera shows the scene mirrored (seen from behind)
  uniform float upright;
  uniform float dimAlpha;
  ${POSITION_OF}
  ${anchorCode()}
  // Selected, pointed or next to a selected node: not dimmed while something is selected
  float dimmed(float flags) {
    return isPointed(flags) + hasFlag(flags, 2.0) + hasFlag(flags, 16.0) < 0.5 ? dimAlpha : 1.0;
  }
`;

const pictureVertex = () => `
  ${markHead()}
  ${PAINT}
  // Device pixels: pictures shorter than x are not drawn, and they are at full strength from y
  uniform vec2 least;
  uniform float pixelRatio;
  uniform vec4 pointedColor;
  uniform vec4 selectedColor;
  uniform vec4 darkInk;
  uniform vec4 lightInk;
  uniform vec4 overInk;
  attribute vec2 corner; // per vertex, -0.5..0.5
  attribute vec4 place;  // row, x, y
  attribute vec2 size;
  attribute vec4 uv;
  attribute float tone;
  attribute vec2 paint;
  attribute vec2 fade;   // CSS pixels: this picture's own least, or 0 0
  varying vec2 vUv;
  varying vec4 vBox;
  varying vec4 vInk;
  varying float vOwn;

  float lightOn(vec3 fill) {
    return step(dot(fill, vec3(0.299, 0.587, 0.114)), 0.55);
  }

  void main() {
    vec3 at;
    float flags;
    vec2 xAxis;
    if (!anchorOf(place.x, at, flags, xAxis)) {
      gl_Position = NOWHERE;
      return;
    }
    vec4 center = modelViewProjection * vec4(at, 1.0);
    float pixels = max(size.x, size.y) * pixelsPerUnit(center.w);
    vec2 lowest = fade.y > 0.0 ? fade * pixelRatio : least;
    if (uv.z <= uv.x || hasFlag(flags, 128.0) != pass || center.w <= 0.0 || pixels < lowest.x) {
      gl_Position = NOWHERE;
      return;
    }
    gl_Position = modelViewProjection * vec4(markPoint(at, xAxis, place.yz + corner * size), 1.0);
    // The atlas's rows go down, the picture's go up
    vUv = vec2(mix(uv.x, uv.z, corner.x + 0.5), mix(uv.w, uv.y, corner.y + 0.5));
    vBox = uv;
    float light = mod(max(tone, 0.0), 2.0);
    if (tone >= 0.0 && tone < 1.5) {
      if (hasFlag(flags, 2.0) > 0.5 && selectedColor.a > 0.0) light = lightOn(selectedColor.rgb);
      if (isPointed(flags) > 0.5 && pointedColor.a > 0.0) light = lightOn(pointedColor.rgb);
    }
    vec4 ink = paint.x > 0.5 ? paintColor(paint) : tone > 3.5 ? overInk : mix(darkInk, lightInk, light);
    float alpha = clamp((pixels - lowest.x) / max(lowest.y - lowest.x, 1e-3), 0.0, 1.0) * dimmed(flags);
    vOwn = tone < 0.0 && paint.x < 0.5 ? 1.0 : 0.0;
    vInk = vec4(ink.rgb, mix(ink.a, 1.0, vOwn) * alpha);
  }`;

const pictureFragment = () => `
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  uniform sampler2D atlas;
  varying vec2 vUv;
  varying vec4 vBox;
  varying vec4 vInk;
  varying float vOwn;
  ${EDGE_MASK}
  void main() {
    // (color times alpha: what is around a picture's edge is no color at all, not black)
    vec4 texel = texture2D(atlas, vUv);
    float alpha = texel.a * edgeMask(vUv, vBox);
    if (alpha <= 0.0) discard;
    gl_FragColor = vec4(mix(vInk.rgb, texel.rgb / texel.a, vOwn), alpha * vInk.a);
  }`;

const shapeVertex = () => `
  ${markHead()}
  ${PAINT}
  uniform float pixelRatio;
  attribute vec2 corner; // per vertex, -0.5..0.5
  attribute vec4 place;  // row, x, y, kind
  attribute vec4 size;   // width, height, radius of the corners, width of the stroke
  attribute vec4 color;
  attribute vec4 line;   // the stroke's color (paintOf()), and the CSS pixels it fades in between
  attribute vec4 cut;    // dash on, off; sweep from, to (degrees clockwise from the top)
  varying vec2 vPoint;
  varying vec4 vShape;
  varying float vKind;
  varying vec4 vColor;
  varying vec4 vStroke;
  varying vec4 vCut;
  void main() {
    vec3 at;
    float flags;
    vec2 xAxis;
    if (!anchorOf(place.x, at, flags, xAxis)) {
      gl_Position = NOWHERE;
      return;
    }
    vec4 center = modelViewProjection * vec4(at, 1.0);
    float scale = pixelsPerUnit(center.w);
    float pixels = max(size.x, size.y) * scale;
    vec2 lowest = line.w > 0.0 ? line.zw * pixelRatio : vec2(1.0, 0.0);
    if (hasFlag(flags, 128.0) != pass || center.w <= 0.0 || pixels < max(lowest.x, 1.0)) {
      gl_Position = NOWHERE;
      return;
    }
    // A pixel of room around the shape for its smoothed edge
    vec2 quad = size.xy + 2.0 / scale;
    gl_Position = modelViewProjection * vec4(markPoint(at, xAxis, place.yz + corner * quad), 1.0);
    vPoint = corner * quad;
    vShape = vec4(0.5 * size.xy, size.z, size.w);
    vKind = place.w;
    // A shape thinner than a pixel fades with its thickness: its smoothed edge alone would ink a
    // whole pixel
    float thin = min(size.x, size.y) * scale;
    float alpha = (line.w > 0.0 ? clamp((pixels - lowest.x) / max(lowest.y - lowest.x, 1e-3), 0.0, 1.0) : 1.0) * dimmed(flags) * min(1.0, thin / (0.5 + 0.5 * thin));
    vColor = vec4(color.rgb, color.a * alpha);
    vec4 stroke = size.w > 0.0 ? paintColor(line.xy) : vec4(0.0);
    vStroke = vec4(stroke.rgb, stroke.a * alpha);
    vCut = cut;
  }`;

const shapeFragment = () => `
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  varying vec2 vPoint;
  varying vec4 vShape;
  varying float vKind;
  varying vec4 vColor;
  varying vec4 vStroke;
  varying vec4 vCut;
  ${SHAPE_DISTANCE}
  ${ALONG_OUTLINE}
  const float TURN = 6.2831853;
  void main() {
    vec3 shape = vShape.xyz;
    float dist = shapeDistance(vKind, vPoint, shape);
  #ifdef GL_OES_standard_derivatives
    // (a pixel, in the shape's units)
    float pixel = max(fwidth(dist), 1e-12);
  #else
    float pixel = 1e-12;
  #endif
    float inside = clamp(0.5 - dist / pixel, 0.0, 1.0);
    if (inside <= 0.0) discard;
    // The sweep: the part between two angles around the middle, smoothed across its two edges
    float sweep = 1.0;
    float spread = radians(vCut.w - vCut.z);
    if (spread < TURN - 1e-4) {
      float angle = mod(atan(vPoint.x, vPoint.y) - radians(vCut.z), TURN);
      float far = length(vPoint);
      float edge = angle <= spread ? min(angle, spread - angle) : -min(angle - spread, TURN - angle);
      sweep = clamp(0.5 + edge * far / pixel, 0.0, 1.0);
    }
    // The stroke: inside the outline, as wide as asked, in dashes that close evenly
    float band = 0.0;
    if (vShape.w > 0.0) {
      band = clamp(0.5 + (dist + vShape.w) / pixel, 0.0, 1.0);
      if (vCut.x > 0.0) {
        vec2 along = alongOutline(vKind, vPoint, shape);
        float period = vCut.x + vCut.y;
        float stretch = along.y / (max(1.0, floor(along.y / period + 0.5)) * period);
        float on = vCut.x * stretch, at = mod(along.x + 0.5 * on, period * stretch);
        band *= clamp(0.5 + min(at, on - at) / pixel, 0.0, 1.0);
      }
    }
    float stroke = vStroke.a * band;
    float fill = vColor.a * (1.0 - stroke);
    float alpha = (stroke + fill) * inside * sweep;
    if (alpha <= 0.0) discard;
    gl_FragColor = vec4((vStroke.rgb * stroke + vColor.rgb * fill) / max(stroke + fill, 1e-6), alpha);
  }`;

// GLSL: how far along its outline a point of a shape is, clockwise from the top middle, and how
// long the outline is (in the shape's units): where the dashes of a stroke are
const ALONG_OUTLINE = `
  vec2 alongOutline(float kind, vec2 point, vec3 shape) {
    vec2 h = shape.xy;
    vec2 p = abs(point);
    float local, quarter;
    if (kind < 2.5) {
      // A box with round corners: its top side, a corner, its right side
      float r = shape.z;
      vec2 c = max(h - r, 0.0);
      vec2 q = p - c;
      quarter = c.x + 1.5707963 * r + c.y;
      if (q.x > 0.0 && q.y > 0.0) local = c.x + r * atan(q.x, q.y);
      else if (q.x <= 0.0 && (q.y > 0.0 || h.y - p.y <= h.x - p.x)) local = p.x;
      else local = quarter - p.y;
    } else if (kind < 3.5) {
      // An ellipse: its length (Ramanujan), shared out by the angle
      quarter = 0.7853982 * (3.0 * (h.x + h.y) - sqrt((3.0 * h.x + h.y) * (h.x + 3.0 * h.y)));
      local = quarter * atan(p.x / h.x, p.y / h.y) / 1.5707963;
    } else if (kind < 4.5) {
      quarter = length(h);
      vec2 e = vec2(h.x, -h.y);
      local = quarter * clamp(dot(p - vec2(0.0, h.y), e) / dot(e, e), 0.0, 1.0);
    } else if (kind < 5.5) {
      // A hexagon: half its top side, then a slanted side
      vec2 b = vec2(0.5 * h.x, h.y), e = vec2(h.x, 0.0) - b;
      float slant = length(e);
      quarter = b.x + slant;
      bool top = toSegment(p, vec2(0.0, h.y), b) <= toSegment(p, b, vec2(h.x, 0.0));
      local = top ? min(p.x, b.x) : b.x + slant * clamp(dot(p - b, e) / dot(e, e), 0.0, 1.0);
    } else {
      // A triangle: its right half from the top, then its base; the left half mirrors it
      vec2 q = vec2(p.x, point.y), apex = vec2(0.0, h.y), e = vec2(h.x, -2.0 * h.y);
      float slant = length(e);
      float halfway = slant + h.x;
      float s = toSegment(q, apex, apex + e) <= toSegment(q, vec2(0.0, -h.y), apex + e) ?
        slant * clamp(dot(q - apex, e) / dot(e, e), 0.0, 1.0) : slant + h.x - min(p.x, h.x);
      return vec2(point.x >= 0.0 ? s : 2.0 * halfway - s, 2.0 * halfway);
    }
    float s = point.x >= 0.0 ? (point.y >= 0.0 ? local : 2.0 * quarter - local) : (point.y < 0.0 ? 2.0 * quarter + local : 4.0 * quarter - local);
    return vec2(s, 4.0 * quarter);
  }
`;

const QUAD = new Float32Array([-0.5, -0.5, -0.5, 0.5, 0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5, -0.5]);

/** The pictures of the marks: update(data, count), draw(frame, look, pass, first, count), dispose() */
export function createPictureProgram(gl, instancing) {
  let info = createProgram(gl, pictureVertex(), pictureFragment(), ['corner', 'place', 'size', 'uv', 'tone', 'paint', 'fade', ...ANCHOR_ATTRIBUTES], [
    'modelViewProjection', 'positions', 'positionsSize', 'resolution', 'pass', 'least', 'pixelRatio', 'upright', 'facing', 'dimAlpha',
    'pointedColor', 'selectedColor', 'darkInk', 'lightInk', 'overInk', 'atlas', ...ANCHOR_UNIFORMS
  ]);
  return createMarkProgram(gl, instancing, info, PICTURE_STRIDE, [['place', 4, 0], ['size', 2, 4], ['uv', 4, 6], ['tone', 1, 10], ['paint', 2, 11], ['fade', 2, 13]], (u, look, ratio, style) => {
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, look.atlas);
    gl.uniform1i(u.atlas, 1);
    gl.uniform2f(u.least, look.least[0] * ratio, look.least[1] * ratio);
    gl.uniform4fv(u.pointedColor, style.pointedColor);
    gl.uniform4fv(u.selectedColor, style.selectedColor);
    gl.uniform4fv(u.darkInk, look.darkInk);
    gl.uniform4fv(u.lightInk, look.lightInk);
    gl.uniform4fv(u.overInk, look.overInk);
  }, look => !!look.atlas);
}

/** The shapes of the marks that are not their node's own: update(data, count), draw(frame, look, pass, first, count), dispose() */
export function createShapeProgram(gl, instancing) {
  let info = createProgram(gl, shapeVertex(), shapeFragment(), ['corner', 'place', 'size', 'color', 'line', 'cut', ...ANCHOR_ATTRIBUTES], [
    'modelViewProjection', 'positions', 'positionsSize', 'resolution', 'pass', 'pixelRatio', 'upright', 'facing', 'dimAlpha', ...ANCHOR_UNIFORMS
  ]);
  return createMarkProgram(gl, instancing, info, SHAPE_STRIDE, [['place', 4, 0], ['size', 4, 4], ['color', 4, 8], ['line', 4, 12], ['cut', 4, 16]], () => {}, () => true);
}

function createMarkProgram(gl, instancing, info, stride, attributes, setUniforms, ready) {
  let quad = createBuffer(gl, QUAD);
  let instances = gl.createBuffer();
  // Where each mark is when some are on links (anchor.js), else null
  let anchors = null;
  let count = 0;
  let a = info.attributes, u = info.uniforms;
  return {
    // `places`: ANCHOR_STRIDE floats per mark, or null when every mark is its node's
    update(data, n, places) {
      count = n;
      gl.bindBuffer(gl.ARRAY_BUFFER, instances);
      gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, n * stride), gl.STATIC_DRAW);
      anchors = setAnchors(gl, anchors, places && places.subarray(0, n * ANCHOR_STRIDE));
    },
    // `first` and `many`: which of them (all without)
    draw(frame, look, pass, first = 0, many = count - first) {
      if (!(many > 0) || !ready(look)) return;
      let {positions, mvp, drawContext, style} = frame;
      gl.useProgram(info.program);
      gl.uniformMatrix4fv(u.modelViewProjection, false, mvp);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, positions.texture);
      gl.uniform1i(u.positions, 0);
      gl.uniform2f(u.positionsSize, positions.width, positions.rows);
      gl.uniform2f(u.resolution, drawContext.width, drawContext.height);
      gl.uniform1f(u.pass, pass);
      gl.uniform1f(u.upright, uprightOf(mvp, positions.hasDepth));
      gl.uniform1f(u.facing, positions.hasDepth ? 1 : 0);
      gl.uniform1f(u.dimAlpha, style.dimAlpha);
      gl.uniform1f(u.pixelRatio, drawContext.pixelRatio || 1);
      setUniforms(u, look, drawContext.pixelRatio || 1, style);
      bindAnchors(gl, instancing, info, frame, anchors, first);

      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(a.corner);
      gl.vertexAttribPointer(a.corner, 2, gl.FLOAT, false, 0, 0);
      instancing.vertexAttribDivisorANGLE(a.corner, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, instances);
      for (let [name, size, offset] of attributes) {
        gl.enableVertexAttribArray(a[name]);
        gl.vertexAttribPointer(a[name], size, gl.FLOAT, false, stride * 4, (first * stride + offset) * 4);
        instancing.vertexAttribDivisorANGLE(a[name], 1);
      }
      gl.disable(gl.DEPTH_TEST);
      instancing.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, many);
      for (let name of ['corner', ...attributes.map(entry => entry[0])]) {
        instancing.vertexAttribDivisorANGLE(a[name], 0);
        gl.disableVertexAttribArray(a[name]);
      }
      releaseAnchors(gl, instancing, info, anchors);
      gl.activeTexture(gl.TEXTURE0);
    },
    dispose() {
      gl.deleteBuffer(quad);
      gl.deleteBuffer(instances);
      if (anchors) gl.deleteBuffer(anchors);
      gl.deleteProgram(info.program);
    }
  };
}

