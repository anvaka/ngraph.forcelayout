// Draws names: one quad per glyph, placed from its node's middle in scene units, so a name is
// part of its node. It moves, grows and turns with it, and the shader reads the node's position
// from the positions texture, as the nodes do. Nothing is computed per frame on the CPU.
//
// A glyph's texel holds the distance to its outline (atlas.js): the fragment shader draws where
// that passes one half, smoothed over a pixel.
import {createProgram, createBuffer} from '../gl.js';
import {POSITION_OF, NODE_PLANE, uprightOf} from '../programs.js';

// Floats per glyph: row, x and y of the quad's lower left corner from the node's middle, the
// height of the name's letters; the quad's width and height; the image in the atlas (left, top,
// right, bottom); 1 for light ink and 0 for dark
export const STRIDE = 11;

const VERTEX = `
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // Device pixels: letters lower than x are not drawn, and they are at full strength from y
  uniform vec2 least;
  // -1 when the camera shows the scene mirrored (seen from behind): the names are turned over
  uniform float upright;
  uniform float dimAlpha;
  // The fill of flagged nodes (alpha 0: they keep their color): the ink has to read on it
  uniform vec4 pointedColor;
  uniform vec4 selectedColor;
  uniform vec4 darkInk;
  uniform vec4 lightInk;
  ${POSITION_OF}
  ${NODE_PLANE}
  attribute vec2 corner; // per vertex, 0..1
  attribute vec4 place;  // row, x, y, height of the letters (scene units)
  attribute vec2 size;   // of the glyph's quad, scene units
  attribute vec4 uv;
  attribute float tone;

  varying vec2 vUv;
  varying vec4 vInk;

  float lightOn(vec3 fill) {
    return step(dot(fill, vec3(0.299, 0.587, 0.114)), 0.55);
  }

  void main() {
    vec4 position = positionOf(place.x);
    float flags = position.w;
    vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
    // pixels per unit of the scene here, as the node program measures it
    float scale = 0.5 * resolution.y * length(vec3(modelViewProjection[0][1], modelViewProjection[1][1], modelViewProjection[2][1])) / max(center.w, 1e-6);
    float letters = place.w * scale;
    if (hasFlag(flags, 128.0) != pass || center.w <= 0.0 || letters < least.x) {
      gl_Position = NOWHERE;
      return;
    }
    vec2 local = place.yz + corner * size;
    local.y *= upright;
    gl_Position = modelViewProjection * vec4(inNodePlane(position.xyz, local), 1.0);
    // The atlas's rows go down, the name's go up
    vUv = vec2(mix(uv.x, uv.z, corner.x), mix(uv.w, uv.y, corner.y));

    float light = tone;
    float pointed = isPointed(flags);
    float selected = hasFlag(flags, 2.0);
    if (selected > 0.5 && selectedColor.a > 0.0) light = lightOn(selectedColor.rgb);
    if (pointed > 0.5 && pointedColor.a > 0.0) light = lightOn(pointedColor.rgb);
    vec4 ink = mix(darkInk, lightInk, light);
    float alpha = clamp((letters - least.x) / max(least.y - least.x, 1e-3), 0.0, 1.0);
    // While something is selected the rest fades, as the nodes do
    if (pointed + selected + hasFlag(flags, 16.0) < 0.5) alpha *= dimAlpha;
    vInk = vec4(ink.rgb, ink.a * alpha);
  }`;

const FRAGMENT = `
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  uniform sampler2D atlas;
  varying vec2 vUv;
  varying vec4 vInk;
  void main() {
    float distance = texture2D(atlas, vUv).a;
  #ifdef GL_OES_standard_derivatives
    // about a pixel around the outline
    float soft = clamp(0.7 * fwidth(distance), 0.01, 0.25);
  #else
    float soft = 0.08;
  #endif
    float coverage = smoothstep(0.5 - soft, 0.5 + soft, distance);
    if (coverage <= 0.0) discard;
    gl_FragColor = vec4(vInk.rgb, vInk.a * coverage);
  }`;

const QUAD = new Float32Array([0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0]);

export function createNameProgram(gl, instancing) {
  let info = createProgram(gl, VERTEX, FRAGMENT, ['corner', 'place', 'size', 'uv', 'tone'], [
    'modelViewProjection', 'positions', 'positionsSize', 'resolution', 'pass', 'least', 'upright', 'facing', 'dimAlpha',
    'pointedColor', 'selectedColor', 'darkInk', 'lightInk', 'atlas'
  ]);
  let quad = createBuffer(gl, QUAD);
  let instances = gl.createBuffer();
  let a = info.attributes, u = info.uniforms;

  return {
    /** New glyphs: `count` of them, STRIDE floats each */
    update(data, count) {
      gl.bindBuffer(gl.ARRAY_BUFFER, instances);
      gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, count * STRIDE), gl.STATIC_DRAW);
    },
    /**
     * `frame`: what the view passes to layers. `look`: {count, atlas (a texture), least ([from,
     * full] CSS pixels), darkInk, lightInk (vec4s)}. `pass` 0 draws the names of the nodes that
     * are not drawn on top, 1 those of the nodes that are.
     */
    draw(frame, look, pass) {
      if (!look.count) return;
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
      // The scene's x and y on the screen: turned the other way round when it is seen mirrored
      gl.uniform1f(u.upright, uprightOf(mvp, positions.hasDepth));
      gl.uniform1f(u.facing, positions.hasDepth ? 1 : 0);
      gl.uniform1f(u.dimAlpha, style.dimAlpha);
      gl.uniform4fv(u.pointedColor, style.pointedColor);
      gl.uniform4fv(u.selectedColor, style.selectedColor);
      gl.uniform4fv(u.darkInk, look.darkInk);
      gl.uniform4fv(u.lightInk, look.lightInk);

      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(a.corner);
      gl.vertexAttribPointer(a.corner, 2, gl.FLOAT, false, 0, 0);
      instancing.vertexAttribDivisorANGLE(a.corner, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, instances);
      let stride = STRIDE * 4;
      perInstance(a.place, 4, stride, 0);
      perInstance(a.size, 2, stride, 4 * 4);
      perInstance(a.uv, 4, stride, 6 * 4);
      perInstance(a.tone, 1, stride, 10 * 4);
      gl.disable(gl.DEPTH_TEST);
      instancing.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, look.count);
      [a.corner, a.place, a.size, a.uv, a.tone].forEach(location => {
        instancing.vertexAttribDivisorANGLE(location, 0);
        gl.disableVertexAttribArray(location);
      });
      gl.activeTexture(gl.TEXTURE0);
    },
    dispose() {
      gl.deleteBuffer(quad);
      gl.deleteBuffer(instances);
      gl.deleteProgram(info.program);
    }
  };

  function perInstance(location, size, stride, offset) {
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset);
    instancing.vertexAttribDivisorANGLE(location, 1);
  }
}
