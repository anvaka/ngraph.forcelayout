// The icons of the nodes in one texture. The browser reads and draws every source (an SVG, a
// PNG, a photo, a canvas, a function that draws), each into a square cell, at the size the cell
// has. So an SVG is drawn from its shapes at that size, and when the camera comes closer the
// atlas is drawn again with larger cells: icons stay sharp without the view knowing what is in
// them.
//
// When there are more icons than the texture holds at the size the screen asks for, every icon
// keeps a small cell, and the icons the camera is close to get a second texture, the close-up,
// with cells as large as they show (closeUp()). Zooming into a few of ten thousand icons shows
// those few sharp.
//
// The texels are in color with their alpha multiplied in, and the textures have mipmaps, so
// icons that are small on the screen don't shimmer. A new texture (more icons, larger cells,
// other icons close) is drawn a few cells per frame while the old one is still shown, and takes
// its place when it is done.
import {planAtlas, cellOf, sizedSvg, sourceKind} from './layout.js';

const LOADING = 0, READY = 1, FAILED = 2;

/**
 * `limit`: the longest side of a texture, a power of two. `wake()` is called when there is
 * work for work() to do (an icon has loaded).
 */
export function createIconAtlas(gl, limit, wake) {
  let entries = new Map();
  // Entries by their number: where each is in a texture of all that is planned now
  let list = [];
  // A sheet is one texture: {plan, texture, slots (entry -> the number of its cell), of (what
  // it was made for)}. `current` has every icon and is what is drawn from; `next` is being
  // drawn to take its place
  let current = null, next = null;
  // The same for the icons the camera is close to. `near` is what they should be:
  // {entries, plan}, or null for none
  let close = null, closeNext = null, near = null;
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
      near = null;
      pending = true;
    },
    /** Cells at least `cell` texels wide from now on (they never get smaller) */
    resolution(cell) {
      if (cell <= wanted) return false;
      wanted = cell;
      pending = true;
      return true;
    },
    /** The side of the cell every icon has, as planned now: less than was asked for when they don't all fit */
    cell: () => planAtlas(list.length, wanted, limit).cell,
    /**
     * The icons the camera is close to: `entries` get cells of `cell` texels (fewer when they
     * don't all fit) in a texture of their own, and quadOf() gives that cell once it is drawn.
     * No entries, or cells no larger than every icon has anyway: there is no such texture.
     * Returns whether that changes anything.
     */
    closeUp(nearby, cell) {
      let plan = nearby.length ? planAtlas(nearby.length, cell, limit) : null;
      if (!plan || plan.cell <= planAtlas(list.length, wanted, limit).cell) {
        if (!near && !close && !closeNext) return false;
        near = null;
        pending = true;
        return true;
      }
      if (near && same(near.plan, plan) && sameItems(near.entries, nearby)) return false;
      near = {entries: nearby.slice(), plan};
      pending = true;
      return true;
    },
    /**
     * Draws what has loaded, for at most `budget` ms. Returns {changed, busy}: `changed` when
     * what quadOf() and the textures say is no longer what it was, `busy` when there is more
     * to draw.
     */
    work(budget) {
      if (!pending || disposed) return {changed: false, busy: false};
      let start = performance.now();
      // (at least one cell a frame, however slow)
      let clock = {drew: 0, late: () => clock.drew > 0 && performance.now() - start > budget};
      let changed = false, busy = false;

      if (list.length) {
        let plan = planAtlas(list.length, wanted, limit);
        if (!current || renumbered || !same(current.plan, plan)) {
          if (!next || renumbered || !same(next.plan, plan)) {
            drop(next);
            next = create(plan, null);
          }
        }
        renumbered = false;
        let target = next || current;
        let did = fill(target, list, false, clock);
        if (did.left) busy = true;
        else if (next) {
          drop(current);
          current = next;
          next = null;
          changed = true;
        }
        if (did.drew && target === current) changed = true;
      }

      if (!near) {
        if (close || closeNext) changed = true;
        drop(close);
        drop(closeNext);
        close = closeNext = null;
      } else {
        if (!(close && close.of === near) && !(closeNext && closeNext.of === near)) {
          drop(closeNext);
          closeNext = create(near.plan, near);
        }
        let target = closeNext && closeNext.of === near ? closeNext : close;
        let did = fill(target, near.entries, true, clock);
        if (did.left) busy = true;
        else if (target === closeNext) {
          drop(close);
          close = closeNext;
          closeNext = null;
          changed = true;
        }
        if (did.drew && target === close) changed = true;
      }
      pending = busy;
      return {changed, busy};
    },
    /** The texture of every icon to draw from, or null before any icon was drawn */
    texture: () => (current ? current.texture : null),
    /** The texture of the icons the camera is close to, or null */
    closeTexture: () => (close ? close.texture : null),
    /**
     * Where the icon of `entry` is: see cellOf(). With `close` (true) it is in closeTexture(),
     * else in texture(). Null while it is drawn in neither.
     */
    quadOf(entry) {
      let index = close ? close.slots.get(entry) : undefined;
      if (index !== undefined) {
        let quad = cellOf(close.plan, index, entry.aspect);
        quad.close = true;
        return quad;
      }
      index = current ? current.slots.get(entry) : undefined;
      return index === undefined ? null : cellOf(current.plan, index, entry.aspect);
    },
    /**
     * {icons, loading, failed, drawn, cell, width, height, close, closeCell}: counts of
     * sources, the texels of the texture of all, and how many icons the close-up holds at
     * which cell
     */
    stats() {
      let loading = 0, failed = 0;
      list.forEach(entry => {
        if (entry.state === LOADING) loading += 1;
        else if (entry.state === FAILED) failed += 1;
      });
      let plan = current ? current.plan : null;
      return {
        icons: list.length, loading, failed, drawn: current ? current.slots.size : 0,
        cell: plan ? plan.cell : 0, width: plan ? plan.width : 0, height: plan ? plan.height : 0,
        close: close ? close.slots.size : 0, closeCell: close ? close.plan.cell : 0
      };
    },
    /** The sources that could not be read or drawn */
    failed: () => list.filter(entry => entry.state === FAILED).map(entry => entry.source),
    dispose() {
      disposed = true;
      [current, next, close, closeNext].forEach(drop);
      current = next = close = closeNext = near = null;
      entries.clear();
      list = [];
    }
  };

  function load(entry) {
    let kind = sourceKind(entry.source);
    // A function draws when it is asked to: there is nothing to wait for
    if (kind === 'draw') {
      if (entry.source.aspect > 0 && Number.isFinite(entry.source.aspect)) entry.aspect = entry.source.aspect;
      entry.state = READY;
      pending = true;
      wake();
      return;
    }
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

  function create(plan, of) {
    let texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, plan.width, plan.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return {plan, texture, slots: new Map(), of};
  }

  function drop(sheet) {
    if (sheet) gl.deleteTexture(sheet.texture);
  }

  // Draws the icons of `items` that have loaded and are not in `sheet` yet, until the clock
  // says the frame is late. An icon's cell is its place in `items` (`counted`) or its entry's
  // number. Returns {drew, left}: how many it drew, and how many it had no time for.
  function fill(sheet, items, counted, clock) {
    let drew = 0, left = 0;
    for (let i = 0; i < items.length; ++i) {
      let entry = items[i];
      if (entry.state !== READY || sheet.slots.has(entry)) continue;
      if (clock.late()) {
        left += 1;
        continue;
      }
      if (draw(sheet, entry, counted ? i : entry.index)) {
        drew += 1;
        clock.drew += 1;
      }
    }
    if (drew) {
      gl.bindTexture(gl.TEXTURE_2D, sheet.texture);
      gl.generateMipmap(gl.TEXTURE_2D);
    }
    return {drew, left};
  }

  // Draws the icon of `entry` into cell `index` of `sheet`. False when there is no such cell,
  // or the icon can't be drawn (an image from a site that doesn't allow it)
  function draw(sheet, entry, index) {
    let plan = sheet.plan;
    if (index >= plan.capacity) return false;
    let at = cellOf(plan, index, entry.aspect);
    if (!scratch) {
      scratch = document.createElement('canvas');
      // A canvas the CPU draws: every icon goes from it into the texture, and from a canvas the
      // GPU draws that is a pass of its own and a copy between two GPU contexts for each icon
      // (3,866 icons kept the GPU process busy for a second, and the page waiting for it)
      pen = scratch.getContext('2d', {willReadFrequently: true});
    }
    if (scratch.width !== plan.cell) scratch.width = scratch.height = plan.cell;
    try {
      pen.clearRect(0, 0, plan.cell, plan.cell);
      if (typeof entry.source === 'function') {
        // The function draws in a box at the origin, and what it sets is its own
        pen.save();
        pen.translate(at.left, at.top);
        pen.beginPath();
        pen.rect(0, 0, at.width, at.height);
        pen.clip();
        pen.beginPath();
        try {
          entry.source(pen, at.width, at.height);
        } finally {
          pen.restore();
        }
      } else {
        pen.imageSmoothingQuality = 'high';
        pen.drawImage(entry.image, at.left, at.top, at.width, at.height);
      }
      gl.bindTexture(gl.TEXTURE_2D, sheet.texture);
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
    sheet.slots.set(entry, index);
    return true;
  }
}

function same(a, b) {
  return a.cell === b.cell && a.columns === b.columns && a.rows === b.rows;
}

function sameItems(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; ++i) if (a[i] !== b[i]) return false;
  return true;
}
