// Draws the pictures and the shapes of the marks module (modules/marks.js): one quad per mark,
// placed from its node's middle in scene units, as the names program places its glyphs. A mark
// moves, grows and fades with its node, and nothing is computed per frame on the CPU.
import {createProgram, createBuffer} from '../gl.js';
import {POSITION_OF, NODE_PLANE, uprightOf} from '../programs.js';
import {SHAPE_DISTANCE} from '../shapes.js';
import {PAINT} from '../names/program.js';

// Floats per picture: row, x and y of its middle from the node's middle, 0; its width and
// height (with the margin of its cell); its part of the atlas (left, top, right, bottom); its
// ink: -1 its own colors, else a TONE of names/program.js; and a color of its own instead of
// the ink, or 0 0 for none (paintOf() of names/program.js)
export const PICTURE_STRIDE = 13;
// Floats per shape: row, x and y of its middle, its kind (KINDS of shapes.js); its width,
// height and the radius of its corners; its color, 0 to 1
export const SHAPE_STRIDE = 11;

// What both vertex shaders start with: where the node is, how many pixels a unit of the scene
// is there, and whether the mark is drawn in this pass. (The shaders are made when a program
// is: text at the top of a module would stay in every bundle that imports the view.)
const markHead = () => `
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // -1 when the camera shows the scene mirrored (seen from behind)
  uniform float upright;
  uniform float dimAlpha;
  ${POSITION_OF}
  ${NODE_PLANE}
  float pixelsPerUnit(float w) {
    return 0.5 * resolution.y * length(vec3(modelViewProjection[0][1], modelViewProjection[1][1], modelViewProjection[2][1])) / max(w, 1e-6);
  }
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
  varying vec2 vUv;
  varying vec4 vInk;
  varying float vOwn;

  float lightOn(vec3 fill) {
    return step(dot(fill, vec3(0.299, 0.587, 0.114)), 0.55);
  }

  void main() {
    vec4 position = positionOf(place.x);
    float flags = position.w;
    vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
    float pixels = max(size.x, size.y) * pixelsPerUnit(center.w);
    if (uv.z <= uv.x || hasFlag(flags, 128.0) != pass || center.w <= 0.0 || pixels < least.x) {
      gl_Position = NOWHERE;
      return;
    }
    vec2 local = place.yz + corner * size;
    local.y *= upright;
    gl_Position = modelViewProjection * vec4(inNodePlane(position.xyz, local), 1.0);
    // The atlas's rows go down, the picture's go up
    vUv = vec2(mix(uv.x, uv.z, corner.x + 0.5), mix(uv.w, uv.y, corner.y + 0.5));
    float light = mod(max(tone, 0.0), 2.0);
    if (tone >= 0.0 && tone < 1.5) {
      if (hasFlag(flags, 2.0) > 0.5 && selectedColor.a > 0.0) light = lightOn(selectedColor.rgb);
      if (isPointed(flags) > 0.5 && pointedColor.a > 0.0) light = lightOn(pointedColor.rgb);
    }
    vec4 ink = paint.x > 0.5 ? paintColor(paint) : tone > 3.5 ? overInk : mix(darkInk, lightInk, light);
    float alpha = clamp((pixels - least.x) / max(least.y - least.x, 1e-3), 0.0, 1.0) * dimmed(flags);
    vOwn = tone < 0.0 && paint.x < 0.5 ? 1.0 : 0.0;
    vInk = vec4(ink.rgb, mix(ink.a, 1.0, vOwn) * alpha);
  }`;

const pictureFragment = () => `
  precision highp float;
  uniform sampler2D atlas;
  varying vec2 vUv;
  varying vec4 vInk;
  varying float vOwn;
  void main() {
    // (color times alpha: what is around a picture's edge is no color at all, not black)
    vec4 texel = texture2D(atlas, vUv);
    if (texel.a <= 0.0) discard;
    gl_FragColor = vec4(mix(vInk.rgb, texel.rgb / texel.a, vOwn), texel.a * vInk.a);
  }`;

const shapeVertex = () => `
  ${markHead()}
  attribute vec2 corner; // per vertex, -0.5..0.5
  attribute vec4 place;  // row, x, y, kind
  attribute vec3 size;   // width, height, radius of the corners
  attribute vec4 color;
  varying vec2 vPoint;
  varying vec3 vShape;
  varying float vKind;
  varying vec4 vColor;
  void main() {
    vec4 position = positionOf(place.x);
    float flags = position.w;
    vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
    float scale = pixelsPerUnit(center.w);
    if (hasFlag(flags, 128.0) != pass || center.w <= 0.0 || max(size.x, size.y) * scale < 1.0) {
      gl_Position = NOWHERE;
      return;
    }
    // A pixel of room around the shape for its smoothed edge
    vec2 quad = size.xy + 2.0 / scale;
    vec2 local = place.yz + corner * quad;
    local.y *= upright;
    gl_Position = modelViewProjection * vec4(inNodePlane(position.xyz, local), 1.0);
    vPoint = corner * quad;
    vShape = vec3(0.5 * size.xy, size.z);
    vKind = place.w;
    vColor = vec4(color.rgb, color.a * dimmed(flags));
  }`;

const shapeFragment = () => `
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  varying vec2 vPoint;
  varying vec3 vShape;
  varying float vKind;
  varying vec4 vColor;
  ${SHAPE_DISTANCE}
  void main() {
    float dist = shapeDistance(vKind, vPoint, vShape);
  #ifdef GL_OES_standard_derivatives
    float coverage = clamp(0.5 - dist / max(fwidth(dist), 1e-12), 0.0, 1.0);
  #else
    float coverage = dist < 0.0 ? 1.0 : 0.0;
  #endif
    if (coverage <= 0.0) discard;
    gl_FragColor = vec4(vColor.rgb, vColor.a * coverage);
  }`;

const QUAD = new Float32Array([-0.5, -0.5, -0.5, 0.5, 0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5, -0.5]);

/** The pictures of the marks: update(data, count), draw(frame, look, pass, first, count), dispose() */
export function createPictureProgram(gl, instancing) {
  let info = createProgram(gl, pictureVertex(), pictureFragment(), ['corner', 'place', 'size', 'uv', 'tone', 'paint'], [
    'modelViewProjection', 'positions', 'positionsSize', 'resolution', 'pass', 'least', 'upright', 'facing', 'dimAlpha',
    'pointedColor', 'selectedColor', 'darkInk', 'lightInk', 'overInk', 'atlas'
  ]);
  return createMarkProgram(gl, instancing, info, PICTURE_STRIDE, [['place', 4, 0], ['size', 2, 4], ['uv', 4, 6], ['tone', 1, 10], ['paint', 2, 11]], (u, look, ratio, style) => {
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
  let info = createProgram(gl, shapeVertex(), shapeFragment(), ['corner', 'place', 'size', 'color'], [
    'modelViewProjection', 'positions', 'positionsSize', 'resolution', 'pass', 'upright', 'facing', 'dimAlpha'
  ]);
  return createMarkProgram(gl, instancing, info, SHAPE_STRIDE, [['place', 4, 0], ['size', 3, 4], ['color', 4, 7]], () => {}, () => true);
}

function createMarkProgram(gl, instancing, info, stride, attributes, setUniforms, ready) {
  let quad = createBuffer(gl, QUAD);
  let instances = gl.createBuffer();
  let count = 0;
  let a = info.attributes, u = info.uniforms;
  return {
    update(data, n) {
      count = n;
      gl.bindBuffer(gl.ARRAY_BUFFER, instances);
      gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, n * stride), gl.STATIC_DRAW);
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
      setUniforms(u, look, drawContext.pixelRatio || 1, style);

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
      gl.activeTexture(gl.TEXTURE0);
    },
    dispose() {
      gl.deleteBuffer(quad);
      gl.deleteBuffer(instances);
      gl.deleteProgram(info.program);
    }
  };
}
