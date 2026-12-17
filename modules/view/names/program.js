// Draws names: one quad per glyph, placed from its node's middle in scene units, so a name is
// part of its node. It moves, grows and turns with it, and the shader reads the node's position
// from the positions texture, as the nodes do. Nothing is computed per frame on the CPU.
//
// A glyph's texel holds the distance to its outline (atlas.js): the fragment shader draws where
// that passes one half, smoothed over a pixel.
import {createProgram, createBuffer} from '../gl.js';
import {POSITION_OF, uprightOf} from '../programs.js';
import {anchorCode, bindAnchors, releaseAnchors, setAnchors, ANCHOR_ATTRIBUTES, ANCHOR_UNIFORMS, ANCHOR_STRIDE} from '../marks/anchor.js';

// Floats per glyph: row, x and y of the quad's lower left corner from the node's middle, the
// height of the name's letters; the quad's width and height; the image in the atlas (left, top,
// right, bottom); the ink, a TONE; a color of its own instead of the ink, or 0 0 for none
// (paintOf()); and the CSS pixels its letters fade in between, or 0 0 for the program's `least`
export const STRIDE = 15;

/**
 * A color as the glyphs and pictures take it, two floats that hold it exactly: red × 256 +
 * green + 1, and blue × 256 + alpha
 */
export function paintOf(color, out, at) {
  let c = color >>> 0;
  out[at] = (c >>> 24) * 256 + ((c >>> 16) & 255) + 1;
  out[at + 1] = ((c >>> 8) & 255) * 256 + (c & 255);
}

// GLSL: the color of paintOf()'s two floats, 0 to 1
export const PAINT = `
  vec4 paintColor(vec2 paint) {
    float rg = paint.x - 1.0;
    return vec4(floor(rg / 256.0), mod(rg, 256.0), floor(paint.y / 256.0), mod(paint.y, 256.0)) / 255.0;
  }
`;

/**
 * The inks of a glyph. DARK and LIGHT read on the node's color, and follow it when the node is
 * highlighted (its fill changes); FIXED_DARK and FIXED_LIGHT read on something else that is in
 * the node (a badge); OVER is the ink of text over the background, with a halo of the
 * background's color around the letters; BARE the same ink without the halo.
 */
export const TONE = {DARK: 0, LIGHT: 1, FIXED_DARK: 2, FIXED_LIGHT: 3, OVER: 4, BARE: 5};

// (The shaders are made when a program is: text at the top of a module would stay in every
// bundle that imports the view, used or not)
const vertexShader = () => `
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // Device pixels: letters lower than x are not drawn, and they are at full strength from y
  uniform vec2 least;
  uniform float pixelRatio;
  // -1 when the camera shows the scene mirrored (seen from behind): the names are turned over
  uniform float upright;
  uniform float dimAlpha;
  // The fill of flagged nodes (alpha 0: they keep their color): the ink has to read on it
  uniform vec4 pointedColor;
  uniform vec4 selectedColor;
  uniform vec4 darkInk;
  uniform vec4 lightInk;
  // The ink of text over the background (TONE.OVER), and its halo
  uniform vec4 overInk;
  uniform vec4 overHalo;
  ${POSITION_OF}
  ${anchorCode()}
  ${PAINT}
  attribute vec2 corner; // per vertex, 0..1
  attribute vec4 place;  // row, x, y, height of the letters (scene units)
  attribute vec2 size;   // of the glyph's quad, scene units
  attribute vec4 uv;
  attribute float tone;
  attribute vec2 paint;
  attribute vec2 fade;   // CSS pixels: this glyph's own least, or 0 0

  varying vec2 vUv;
  varying vec4 vInk;
  varying vec4 vHalo;

  float lightOn(vec3 fill) {
    return step(dot(fill, vec3(0.299, 0.587, 0.114)), 0.55);
  }

  void main() {
    // (a name at its node; a mark's text may be on a link: see anchor.js)
    vec3 at;
    float flags;
    vec2 xAxis;
    if (!anchorOf(place.x, at, flags, xAxis)) {
      gl_Position = NOWHERE;
      return;
    }
    vec4 center = modelViewProjection * vec4(at, 1.0);
    float letters = place.w * pixelsPerUnit(center.w);
    vec2 lowest = fade.y > 0.0 ? fade * pixelRatio : least;
    if (hasFlag(flags, 128.0) != pass || center.w <= 0.0 || letters < lowest.x) {
      gl_Position = NOWHERE;
      return;
    }
    gl_Position = modelViewProjection * vec4(markPoint(at, xAxis, place.yz + corner * size), 1.0);
    // The atlas's rows go down, the name's go up
    vUv = vec2(mix(uv.x, uv.z, corner.x), mix(uv.w, uv.y, corner.y));

    float light = mod(tone, 2.0);
    float pointed = isPointed(flags);
    float selected = hasFlag(flags, 2.0);
    // Ink on the node's fill follows the fill of a highlighted node
    if (tone < 1.5 && selected > 0.5 && selectedColor.a > 0.0) light = lightOn(selectedColor.rgb);
    if (tone < 1.5 && pointed > 0.5 && pointedColor.a > 0.0) light = lightOn(pointedColor.rgb);
    vec4 ink = paint.x > 0.5 ? paintColor(paint) : tone > 3.5 ? overInk : mix(darkInk, lightInk, light);
    float alpha = clamp((letters - lowest.x) / max(lowest.y - lowest.x, 1e-3), 0.0, 1.0);
    // While something is selected the rest fades, as the nodes do
    if (pointed + selected + hasFlag(flags, 16.0) < 0.5) alpha *= dimAlpha;
    vInk = vec4(ink.rgb, ink.a * alpha);
    vHalo = tone > 3.5 && tone < 4.5 ? vec4(overHalo.rgb, overHalo.a * alpha) : vec4(0.0);
  }`;

const fragmentShader = () => `
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  uniform sampler2D atlas;
  varying vec2 vUv;
  varying vec4 vInk;
  varying vec4 vHalo;
  // Where the halo ends: 3 texels of the glyph's image out of the outline (the field falls by 1/16
  // per texel, and a glyph's quad has 4 texels of room around it)
  const float HALO_EDGE = 0.5 - 3.0 / 16.0;
  void main() {
    // One mipmap level finer than the size asks for. A level of the field is its average over
    // squares of texels, and where a square is wider than a stem (an i at 11 px is a fifth of
    // the raster) the average falls below the outline and the stem is lost; one level finer it
    // stays. The smoothing below is measured on what is read, so the edges stay a pixel wide
    float distance = texture2D(atlas, vUv, -1.0).a;
  #ifdef GL_OES_standard_derivatives
    // about a pixel around the outline
    float soft = clamp(0.7 * fwidth(distance), 0.01, 0.25);
  #else
    float soft = 0.08;
  #endif
    float coverage = smoothstep(0.5 - soft, 0.5 + soft, distance);
    float halo = vHalo.a > 0.0 ? vHalo.a * smoothstep(HALO_EDGE - soft, HALO_EDGE + soft, distance) : 0.0;
    float ink = vInk.a * coverage;
    float alpha = ink + halo * (1.0 - ink);
    if (alpha <= 0.0) discard;
    gl_FragColor = vec4((vInk.rgb * ink + vHalo.rgb * halo * (1.0 - ink)) / alpha, alpha);
  }`;

const QUAD = new Float32Array([0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0]);
const NO_HALO = new Float32Array(4);

export function createNameProgram(gl, instancing) {
  let info = createProgram(gl, vertexShader(), fragmentShader(), ['corner', 'place', 'size', 'uv', 'tone', 'paint', 'fade', ...ANCHOR_ATTRIBUTES], [
    'modelViewProjection', 'positions', 'positionsSize', 'resolution', 'pass', 'least', 'pixelRatio', 'upright', 'facing', 'dimAlpha',
    'pointedColor', 'selectedColor', 'darkInk', 'lightInk', 'overInk', 'overHalo', 'atlas', ...ANCHOR_UNIFORMS
  ]);
  let quad = createBuffer(gl, QUAD);
  let instances = gl.createBuffer();
  // Where each glyph is when some are on links (marks/anchor.js), else null
  let anchors = null;
  let a = info.attributes, u = info.uniforms;

  return {
    /**
     * New glyphs: `count` of them, STRIDE floats each. `places`: ANCHOR_STRIDE floats per glyph
     * when some are on links, else nothing
     */
    update(data, count, places) {
      gl.bindBuffer(gl.ARRAY_BUFFER, instances);
      gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, count * STRIDE), gl.STATIC_DRAW);
      anchors = setAnchors(gl, anchors, places ? places.subarray(0, count * ANCHOR_STRIDE) : null);
    },
    /**
     * `frame`: what the view passes to layers. `look`: {count, atlas (a texture), least ([from,
     * full] CSS pixels), darkInk, lightInk, and for TONE.OVER overInk and overHalo (vec4s)}.
     * `pass` 0 draws the names of the nodes that are not drawn on top, 1 those of the nodes that
     * are. `first` and `count`: which glyphs (all of them without).
     */
    draw(frame, look, pass, first = 0, count = look.count - first) {
      if (!(count > 0)) return;
      let {positions, mvp, drawContext, style} = frame;
      let ratio = drawContext.pixelRatio || 1;
      gl.useProgram(info.program);
      gl.uniformMatrix4fv(u.modelViewProjection, false, mvp);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, positions.texture);
      gl.uniform1i(u.positions, 0);
      gl.uniform2f(u.positionsSize, positions.width, positions.rows);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, look.atlas);
      gl.uniform1i(u.atlas, 1);
      gl.uniform2f(u.resolution, drawContext.width, drawContext.height);
      gl.uniform1f(u.pass, pass);
      gl.uniform2f(u.least, look.least[0] * ratio, look.least[1] * ratio);
      gl.uniform1f(u.pixelRatio, ratio);
      // The scene's x and y on the screen: turned the other way round when it is seen mirrored
      gl.uniform1f(u.upright, uprightOf(mvp, positions.hasDepth));
      gl.uniform1f(u.facing, positions.hasDepth ? 1 : 0);
      gl.uniform1f(u.dimAlpha, style.dimAlpha);
      gl.uniform4fv(u.pointedColor, style.pointedColor);
      gl.uniform4fv(u.selectedColor, style.selectedColor);
      gl.uniform4fv(u.darkInk, look.darkInk);
      gl.uniform4fv(u.lightInk, look.lightInk);
      gl.uniform4fv(u.overInk, look.overInk || look.lightInk);
      gl.uniform4fv(u.overHalo, look.overHalo || NO_HALO);
      bindAnchors(gl, instancing, info, frame, anchors, first);

      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(a.corner);
      gl.vertexAttribPointer(a.corner, 2, gl.FLOAT, false, 0, 0);
      instancing.vertexAttribDivisorANGLE(a.corner, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, instances);
      let stride = STRIDE * 4, start = first * stride;
      perInstance(a.place, 4, stride, start);
      perInstance(a.size, 2, stride, start + 4 * 4);
      perInstance(a.uv, 4, stride, start + 6 * 4);
      perInstance(a.tone, 1, stride, start + 10 * 4);
      perInstance(a.paint, 2, stride, start + 11 * 4);
      perInstance(a.fade, 2, stride, start + 13 * 4);
      gl.disable(gl.DEPTH_TEST);
      instancing.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, count);
      [a.corner, a.place, a.size, a.uv, a.tone, a.paint, a.fade].forEach(location => {
        instancing.vertexAttribDivisorANGLE(location, 0);
        gl.disableVertexAttribArray(location);
      });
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

  function perInstance(location, size, stride, offset) {
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset);
    instancing.vertexAttribDivisorANGLE(location, 1);
  }
}
