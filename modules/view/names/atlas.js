// The glyphs of the names, as distance fields (sdf.js) in one texture. A glyph is drawn once with
// the canvas 2D API, at RASTER pixels per em, and serves every name that has it at any size. So a
// graph of 100,000 names needs the few hundred glyphs of its alphabet, not 100,000 images.
//
// The texture has one byte per texel and mipmaps, so names that are small on the screen don't
// shimmer. It starts at 1024 x 1024 (several hundred glyphs) and doubles when it is full, up to
// 4096.
import {distanceField} from './sdf.js';
import {RASTER} from './text.js';

// Texels of distance field around a glyph's own box, and the distance at which the field ends
const BUFFER = 4;
const RADIUS = 8;
// A glyph's box is at most this many texels each way (an em and a half)
const LARGEST = Math.ceil(RASTER * 1.5);
const START = 1024, LIMIT = 4096;

export {BUFFER, RADIUS};

/**
 * `font`: a CSS font family, `weight`: its weight. `maxSize`: the largest texture the context
 * takes.
 */
export function createGlyphAtlas(gl, font, weight, maxSize) {
  let limit = Math.min(LIMIT, maxSize || LIMIT);
  let size = Math.min(START, limit);
  let data = new Uint8Array(size * size);
  let scratch = document.createElement('canvas');
  scratch.width = scratch.height = LARGEST + 2 * BUFFER;
  let pen = scratch.getContext('2d', {willReadFrequently: true});
  let css = `${weight} ${RASTER}px ${font}`;
  let texture = gl.createTexture();
  let allocated = 0;
  let glyphs = new Map();
  // Where the next glyph goes: glyphs fill shelves from the top
  let shelf = {x: 0, y: 0, height: 0};
  let dirty = true;

  return {
    texture,
    get size() { return size; },
    /**
     * The glyph of `part` (see graphemes()): {x, y, width, height, left, top} in texels, where
     * `left` and `top` say where the image's top left corner is from the pen (to the right of it
     * and above the baseline). A part that draws nothing (a space) is {blank: true}. Null when
     * the atlas is full: grow() it and ask for every glyph again.
     */
    glyph(part) {
      let known = glyphs.get(part);
      if (known) return known;
      let glyph = draw(part);
      if (glyph) glyphs.set(part, glyph);
      return glyph;
    },
    /** Doubles the texture and forgets every glyph. False when it is as large as it gets */
    grow() {
      if (size >= limit) return false;
      size *= 2;
      data = new Uint8Array(size * size);
      glyphs.clear();
      shelf = {x: 0, y: 0, height: 0};
      dirty = true;
      return true;
    },
    /** Sends what was drawn since the last call to the texture */
    upload() {
      if (!dirty) return;
      dirty = false;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.ALPHA, size, size, 0, gl.ALPHA, gl.UNSIGNED_BYTE, data);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
      gl.generateMipmap(gl.TEXTURE_2D);
      if (allocated !== size) {
        allocated = size;
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      }
    },
    dispose() {
      gl.deleteTexture(texture);
      glyphs.clear();
    }
  };

  function draw(part) {
    pen.font = css;
    pen.textBaseline = 'alphabetic';
    pen.textAlign = 'left';
    let m = pen.measureText(part);
    let left = Math.ceil(m.actualBoundingBoxLeft || 0), right = Math.ceil(m.actualBoundingBoxRight || 0);
    let ascent = Math.ceil(m.actualBoundingBoxAscent || 0), descent = Math.ceil(m.actualBoundingBoxDescent || 0);
    let inkWidth = Math.min(left + right, LARGEST), inkHeight = Math.min(ascent + descent, LARGEST);
    if (inkWidth <= 0 || inkHeight <= 0) return {blank: true};
    let width = inkWidth + 2 * BUFFER, height = inkHeight + 2 * BUFFER;
    let at = allocate(width, height);
    if (!at) return null;
    pen.clearRect(0, 0, width, height);
    pen.fillStyle = '#000';
    pen.fillText(part, BUFFER + left, BUFFER + ascent);
    let image = pen.getImageData(0, 0, width, height).data;
    let alpha = new Uint8Array(width * height);
    for (let i = 0; i < alpha.length; ++i) alpha[i] = image[4 * i + 3];
    let field = distanceField(alpha, width, height, RADIUS);
    for (let y = 0; y < height; ++y) data.set(field.subarray(y * width, (y + 1) * width), (at.y + y) * size + at.x);
    dirty = true;
    return {x: at.x, y: at.y, width, height, left: -(left + BUFFER), top: ascent + BUFFER};
  }

  function allocate(width, height) {
    if (shelf.x + width > size) shelf = {x: 0, y: shelf.y + shelf.height, height: 0};
    if (shelf.y + height > size) return null;
    let at = {x: shelf.x, y: shelf.y};
    shelf.x += width;
    if (height > shelf.height) shelf.height = height;
    return at;
  }
}
