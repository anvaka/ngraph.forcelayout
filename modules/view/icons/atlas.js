// The icons of the nodes in one texture. The browser reads and draws every source (an SVG, a
// PNG, a photo, a canvas), each into a square cell, at the size the cell has. So an SVG is drawn
// from its shapes at that size, and when the camera comes closer the atlas is drawn again with
// larger cells: icons stay sharp without the view knowing what is in them.
//
// The texels are in color with their alpha multiplied in, and the texture has mipmaps, so icons
// that are small on the screen don't shimmer. A new atlas (more icons, or larger cells) is drawn
// a few cells per frame while the old one is still shown, and takes its place when it is done.
import {planAtlas, cellOf, sizedSvg, sourceKind} from './layout.js';

const LOADING = 0, READY = 1, FAILED = 2;

/**
 * `limit`: the longest side of the texture, a power of two. `wake()` is called when there is
 * work for work() to do (an icon has loaded).
 */
export function createIconAtlas(gl, limit, wake) {
  let entries = new Map();
  // Entries by their number: where each is in an atlas that is planned now
  let list = [];
  // What is drawn from: {plan, texture, slots (entry -> its number in this texture)}
  let current = null;
  // The atlas that is being drawn to take its place
  let next = null;
  let wanted = 64;
  // The entries' numbers changed: what `current` holds no longer fits them
  let renumbered = false;
  let pending = false;
  let disposed = false;
  let scratch = null, pen = null;

  return {
    /**
     * The entry of `source` (see sourceKind()); loading starts when it is new. An entry is
     * {source, aspect (width / height, once it has loaded)}.
     */
    want(source) {
      let entry = entries.get(source);
      if (entry) return entry;
      entry = {source, index: list.length, state: LOADING, image: null, aspect: 1};
      entries.set(source, entry);
      list.push(entry);
      load(entry);
      return entry;
    },
    /** Forgets every entry that is not in `used` (a Set) */
    keep(used) {
      if (used.size === list.length) return;
      list = list.filter(entry => used.has(entry));
      entries.forEach((entry, source) => { if (!used.has(entry)) entries.delete(source); });
      list.forEach((entry, index) => { entry.index = index; });
      renumbered = true;
      pending = true;
    },
    /** Cells at least `cell` texels wide from now on (they never get smaller) */
    resolution(cell) {
      if (cell <= wanted) return false;
      wanted = cell;
      pending = true;
      return true;
    },
    /**
     * Draws what has loaded, for at most `budget` ms. Returns {changed, busy}: `changed` when
     * what quadOf() and texture() say is no longer what it was, `busy` when there is more to draw.
     */
    work(budget) {
      if (!pending || disposed || !list.length) return {changed: false, busy: false};
      let plan = planAtlas(list.length, wanted, limit);
      if (!current || renumbered || !same(current.plan, plan)) {
        if (!next || renumbered || !same(next.plan, plan)) {
          if (next) gl.deleteTexture(next.texture);
          next = create(plan);
        }
        renumbered = false;
      }
      let target = next || current;
      let start = performance.now();
      let drew = 0, left = 0;
      for (let i = 0; i < list.length; ++i) {
        let entry = list[i];
        if (entry.state !== READY || target.slots.has(entry)) continue;
        // (at least one cell a frame, however slow)
        if (drew && performance.now() - start > budget) {
          left += 1;
          continue;
        }
        if (draw(target, entry)) drew += 1;
      }
      if (drew) {
        gl.bindTexture(gl.TEXTURE_2D, target.texture);
        gl.generateMipmap(gl.TEXTURE_2D);
      }
      pending = left > 0;
      if (left) return {changed: drew > 0 && target === current, busy: true};
      if (!next) return {changed: drew > 0, busy: false};
      if (current) gl.deleteTexture(current.texture);
      current = next;
      next = null;
      return {changed: true, busy: false};
    },
    /** The texture to draw from, or null before any icon was drawn */
    texture: () => (current ? current.texture : null),
    /** Where the icon of `entry` is in texture(): see cellOf(). Null while it is not drawn there */
    quadOf(entry) {
      let index = current ? current.slots.get(entry) : undefined;
      return index === undefined ? null : cellOf(current.plan, index, entry.aspect);
    },
    /** {icons, loading, failed, drawn, cell, width, height}: counts of sources, and the texture's texels */
    stats() {
      let loading = 0, failed = 0;
      list.forEach(entry => {
        if (entry.state === LOADING) loading += 1;
        else if (entry.state === FAILED) failed += 1;
      });
      let plan = current ? current.plan : null;
      return {
        icons: list.length, loading, failed, drawn: current ? current.slots.size : 0,
        cell: plan ? plan.cell : 0, width: plan ? plan.width : 0, height: plan ? plan.height : 0
      };
    },
    /** The sources that could not be read or drawn */
    failed: () => list.filter(entry => entry.state === FAILED).map(entry => entry.source),
    dispose() {
      disposed = true;
      if (current) gl.deleteTexture(current.texture);
      if (next) gl.deleteTexture(next.texture);
      current = next = null;
      entries.clear();
      list = [];
    }
  };

  function load(entry) {
    let kind = sourceKind(entry.source);
    if (kind === 'image') {
      let image = entry.source;
      // An <img> that is still loading: when it is there
      if (image.complete === false && image.addEventListener) {
        image.addEventListener('load', () => ready(entry, image), {once: true});
        image.addEventListener('error', () => fail(entry), {once: true});
      } else ready(entry, image);
      return;
    }
    let image = new Image();
    let made = null;
    if (kind === 'svg') {
      made = URL.createObjectURL(new Blob([sizedSvg(entry.source)], {type: 'image/svg+xml'}));
    } else {
      // WebGL takes an image from another site only when that site allows it
      image.crossOrigin = 'anonymous';
    }
    let done = ok => {
      if (made) URL.revokeObjectURL(made);
      if (ok) ready(entry, image);
      else fail(entry);
    };
    image.onload = () => done(true);
    image.onerror = () => done(false);
    image.src = made || entry.source;
  }

  function ready(entry, image) {
    if (disposed) return;
    let width = image.naturalWidth || image.videoWidth || image.displayWidth || image.width;
    let height = image.naturalHeight || image.videoHeight || image.displayHeight || image.height;
    entry.image = image;
    entry.aspect = width > 0 && height > 0 ? width / height : 1;
    entry.state = READY;
    pending = true;
    wake();
  }

  function fail(entry) {
    entry.state = FAILED;
    entry.image = null;
    if (!disposed) wake();
  }

  function create(plan) {
    let texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, plan.width, plan.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return {plan, texture, slots: new Map()};
  }

  // Draws the icon of `entry` into its cell of `target`. False when it has no cell there, or
  // can't be drawn (an image from a site that doesn't allow it)
  function draw(target, entry) {
    let plan = target.plan;
    if (entry.index >= plan.capacity) return false;
    let at = cellOf(plan, entry.index, entry.aspect);
    if (!scratch) {
      scratch = document.createElement('canvas');
      pen = scratch.getContext('2d');
    }
    if (scratch.width !== plan.cell) scratch.width = scratch.height = plan.cell;
    try {
      pen.clearRect(0, 0, plan.cell, plan.cell);
      pen.imageSmoothingQuality = 'high';
      pen.drawImage(entry.image, at.left, at.top, at.width, at.height);
      gl.bindTexture(gl.TEXTURE_2D, target.texture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, at.cellX, at.cellY, gl.RGBA, gl.UNSIGNED_BYTE, scratch);
    } catch (e) {
      fail(entry);
      // The canvas can't be read after an image that is not allowed: a new one for the others
      scratch = null;
      return false;
    } finally {
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    }
    target.slots.set(entry, entry.index);
    return true;
  }
}

function same(a, b) {
  return a.cell === b.cell && a.columns === b.columns && a.rows === b.rows;
}
