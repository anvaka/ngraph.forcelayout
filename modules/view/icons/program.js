// Draws the icons of the nodes: one quad per node, in the node's plane, with the part of the
// atlas (atlas.js) that holds its icon. The atlas has two textures (every icon, and the icons
// the camera is close to), so there are two sets of quads, one for each: a node's quad has a
// width in the set of the texture its icon is drawn from, and none in the other. A quad reads its node's row, shape and room from the
// view's own buffers and sizes the node as the node shader does (NODE_SIDES), so an icon is
// always where its node is and grows with it. In its plane an icon stands upright on the
// screen: a view that shows a flat drawing turned (the fit module turns one to the shape of the
// screen) turns the nodes, and not the pictures in them.
import {createProgram, createBuffer, bindAttribute, unbindAttribute} from '../gl.js';
import {POSITION_OF, NODE_SIDES, FOG, uprightOf} from '../programs.js';

/** Floats per node: where its icon is in the atlas (4), then its width, height, lift and tone */
export const STRIDE = 8;

/**
 * GLSL: how much of a picture of the atlas shows at `uv`, its part of the atlas `box` (left,
 * top, right, bottom). Nothing in the outer pixel of its quad: there, a smaller level of the
 * texture's mipmaps mixes in the picture of the next cell (the MARGIN of layout.js keeps them
 * apart at full size only). Needs GL_OES_standard_derivatives; without it all shows.
 */
export const EDGE_MASK = `
  float edgeMask(vec2 uv, vec4 box) {
  #ifdef GL_OES_standard_derivatives
    vec2 inner = min(uv - box.xy, box.zw - uv) / max(fwidth(uv), vec2(1e-9));
    return clamp(2.0 * min(inner.x, inner.y) - 1.0, 0.0, 1.0);
  #else
    return 1.0;
  #endif
  }
`;

// (The shaders are put together when a program is made, so a page that draws no icons, and
// whose bundler sees that, carries none of their text.)
const vertex = () => `
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // Device pixels: icons shorter than x are not drawn, and they are at full strength from y
  uniform vec2 least;
  // -1 when the camera shows the scene mirrored (seen from behind): the icons are turned over
  uniform float upright;
  uniform float dimAlpha;
  // The fill of flagged nodes (alpha 0: they keep their color): the ink has to read on it
  uniform vec4 pointedColor;
  uniform vec4 selectedColor;
  uniform vec4 darkInk;
  uniform vec4 lightInk;
  ${FOG}
  ${POSITION_OF}
  ${NODE_SIDES}
  attribute vec2 point; // corner of the quad, per vertex
  attribute float row;  // these three per node, from the view's buffers
  attribute vec2 shape;
  attribute float room;
  // The icon's part of the atlas: left, top, right, bottom. Nothing when it has no width
  attribute vec4 uv;
  // The icon's width and height as shares of the node's, how far above the node's middle it
  // stands (a share of the node's height), and its ink: -1 its own colors, 0 dark, 1 light
  attribute vec4 place;

  varying vec2 vUv;
  varying vec4 vBox;
  varying vec4 vInk;
  varying float vOwn;

  float lightOn(vec3 fill) {
    return step(dot(fill, vec3(0.299, 0.587, 0.114)), 0.55);
  }

  void main() {
    vec4 position = positionOf(row);
    float flags = position.w;
    vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
    if (uv.z <= uv.x || hasFlag(flags, 128.0) != pass || center.w <= 0.0) {
      gl_Position = NOWHERE;
      return;
    }
    float scale = pixelsPerUnit(center.w);
    vec2 sides = sidesOf(shape, flags, room, scale);
    vec2 size = sides * place.xy;
    float pixels = max(size.x, size.y) * scale;
    if (pixels < least.x) {
      gl_Position = NOWHERE;
      return;
    }
    vec3 side = sideOf();
    vec3 top = topOf() * upright;
    // (the icon's room is where the node's outline has it: above or below the node's own middle)
    vec3 middle = position.xyz + top * (place.z * sides.y);
    // The direction in a flat drawing's plane that goes to the right on the screen
    vec2 right = vec2(modelViewProjection[0][0], modelViewProjection[1][0]);
    if (facing < 0.5 && dot(right, right) > 0.0) {
      side = vec3(normalize(right), 0.0);
      top = vec3(-side.y, side.x, 0.0) * upright;
    }
    vec2 local = point * size;
    gl_Position = modelViewProjection * vec4(middle + side * local.x + top * local.y, 1.0);
    // The atlas's rows go down, the icon's go up
    vUv = vec2(mix(uv.x, uv.z, point.x + 0.5), mix(uv.w, uv.y, point.y + 0.5));
    vBox = uv;

    float pointed = isPointed(flags);
    float selected = hasFlag(flags, 2.0);
    float light = place.w;
    if (selected > 0.5 && selectedColor.a > 0.0) light = lightOn(selectedColor.rgb);
    if (pointed > 0.5 && pointedColor.a > 0.0) light = lightOn(pointedColor.rgb);
    float alpha = clamp((pixels - least.x) / max(least.y - least.x, 1e-3), 0.0, 1.0);
    // While something is selected the rest fades, as the nodes do, and so does what is far (3D)
    if (pointed + selected + hasFlag(flags, 16.0) < 0.5) alpha *= dimAlpha;
    if (flags == 0.0) alpha *= fogOf(gl_Position.w);
    vOwn = place.w < 0.0 ? 1.0 : 0.0;
    vec4 ink = mix(darkInk, lightInk, light);
    vInk = vec4(ink.rgb, mix(ink.a, 1.0, vOwn) * alpha);
  }`;

const fragment = () => `
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  uniform sampler2D atlas;
  varying vec2 vUv;
  varying vec4 vBox;
  varying vec4 vInk;
  varying float vOwn;
  ${EDGE_MASK}
  void main() {
    // (color times alpha: what is around an icon's edge is no color at all, not black)
    vec4 texel = texture2D(atlas, vUv);
    float alpha = texel.a * edgeMask(vUv, vBox);
    if (alpha <= 0.0) discard;
    gl_FragColor = vec4(mix(vInk.rgb, texel.rgb / texel.a, vOwn), alpha * vInk.a);
  }`;

export function createIconProgram(gl, instancing) {
  let info = createProgram(gl, vertex(), fragment(), ['point', 'row', 'shape', 'room', 'uv', 'place'], [
    'modelViewProjection', 'positions', 'positionsSize', 'resolution', 'pass', 'least', 'upright', 'facing', 'dimAlpha',
    'pointedColor', 'selectedColor', 'pointedSize', 'selectedSize', 'minSize', 'baseSize', 'fog', 'darkInk', 'lightInk', 'atlas'
  ]);
  let quad = createBuffer(gl, new Float32Array([-0.5, -0.5, -0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, -0.5, -0.5, -0.5]));
  // One buffer per texture of the atlas: 0 for every icon, 1 for the close-up
  let instances = [gl.createBuffer(), gl.createBuffer()];
  let a = info.attributes, u = info.uniforms;

  return {
    /** The icons of `count` nodes in set `which`, STRIDE floats for each row */
    update(data, count, which = 0) {
      gl.bindBuffer(gl.ARRAY_BUFFER, instances[which]);
      gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, count * STRIDE), gl.STATIC_DRAW);
    },
    /**
     * `frame`: what the view passes to layers. `look`: {count (rows update() got), atlas and
     * close (the textures of set 0 and set 1), least ([from, full] CSS pixels), darkInk,
     * lightInk (vec4s)}. `pass` 0 draws the icons of the nodes that are not drawn on top, 1
     * those of the nodes that are. `which`: the set to draw.
     */
    draw(frame, look, pass, which = 0) {
      let {nodes, positions, mvp, drawContext, style} = frame;
      let count = Math.min(look.count, nodes.count);
      let texture = which ? look.close : look.atlas;
      if (!count || !texture) return;
      let ratio = drawContext.pixelRatio || 1;
      gl.useProgram(info.program);
      gl.uniformMatrix4fv(u.modelViewProjection, false, mvp);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, positions.texture);
      gl.uniform1i(u.positions, 0);
      gl.uniform2f(u.positionsSize, positions.width, positions.rows);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(u.atlas, 1);
      gl.uniform2f(u.resolution, drawContext.width, drawContext.height);
      gl.uniform1f(u.pass, pass);
      gl.uniform2f(u.least, look.least[0] * ratio, look.least[1] * ratio);
      gl.uniform1f(u.upright, uprightOf(mvp, positions.hasDepth));
      gl.uniform1f(u.facing, positions.hasDepth ? 1 : 0);
      gl.uniform1f(u.dimAlpha, style.dimAlpha);
      gl.uniform4fv(u.pointedColor, style.pointedColor);
      gl.uniform4fv(u.selectedColor, style.selectedColor);
      gl.uniform2fv(u.pointedSize, style.pointedSize);
      gl.uniform2fv(u.selectedSize, style.selectedSize);
      gl.uniform1f(u.minSize, style.minSize || 0);
      gl.uniform1f(u.baseSize, style.baseSize || 1);
      gl.uniform3fv(u.fog, style.fog);
      gl.uniform4fv(u.darkInk, look.darkInk);
      gl.uniform4fv(u.lightInk, look.lightInk);

      bindAttribute(gl, instancing, a.point, quad, 2, gl.FLOAT, false, 0);
      bindAttribute(gl, instancing, a.row, nodes.rows, 1, gl.FLOAT, false, 1);
      bindAttribute(gl, instancing, a.shape, nodes.shapes, 2, gl.FLOAT, false, 1);
      if (nodes.rooms) bindAttribute(gl, instancing, a.room, nodes.rooms, 1, gl.FLOAT, false, 1);
      else {
        gl.disableVertexAttribArray(a.room);
        gl.vertexAttrib1f(a.room, 0);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, instances[which]);
      perInstance(a.uv, 0);
      perInstance(a.place, 4 * 4);
      // With depth an icon is hidden by the nodes in front of its own: it is tested against
      // what the nodes wrote, a hair nearer than its own node, and writes nothing. The icons of
      // the nodes on top are on top
      let deep = positions.hasDepth && pass === 0;
      if (deep) {
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LEQUAL);
        gl.depthMask(false);
        gl.enable(gl.POLYGON_OFFSET_FILL);
        gl.polygonOffset(0, -4);
      } else gl.disable(gl.DEPTH_TEST);
      instancing.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, count);
      if (deep) {
        gl.disable(gl.POLYGON_OFFSET_FILL);
        gl.depthMask(true);
        gl.disable(gl.DEPTH_TEST);
      }
      [a.point, a.row, a.shape, a.room, a.uv, a.place].forEach(location => unbindAttribute(gl, instancing, location));
      gl.activeTexture(gl.TEXTURE0);
    },
    dispose() {
      gl.deleteBuffer(quad);
      instances.forEach(buffer => gl.deleteBuffer(buffer));
      gl.deleteProgram(info.program);
    }
  };

  function perInstance(location, offset) {
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 4, gl.FLOAT, false, STRIDE * 4, offset);
    instancing.vertexAttribDivisorANGLE(location, 1);
  }
}
