// icons: a picture in each node.
//
//   view.use(iconNodes, {icon: node => node.data.icon});
//
// `icon(node)` gives what to draw in the node, and the browser reads it:
// - the markup of an SVG ('<svg viewBox="0 0 24 24">...</svg>'),
// - the URL of any image (an SVG, a PNG, a photo; a data: URL too),
// - an image, a canvas or an ImageBitmap that the page has already,
// - a function `(context, width, height) => {}` that draws the icon with a canvas 2D context,
//   in a box of `width` by `height` pixels at the origin (a square, or as wide for its height
//   as the function's `aspect` property says). It is called again when the icon is needed
//   larger, so what it draws is sharp at any zoom, and it costs no image to load or keep: the
//   way to give thousands of nodes a picture made from their data.
// Nothing (null, '') leaves the node as it is. Nodes that give the same source share one image.
//
// An icon is part of its node: it lies in the node's plane, in the middle of the room the
// node's outline leaves (the square inside a disc, the lower half of a triangle), keeps its own
// proportions, and moves, grows and fades with the node. It costs the CPU nothing per frame.
// Icons that would be shorter than `minPixels` on the screen are not drawn.
//
// The icons are drawn into one texture (icons/atlas.js), each at the size it shows at. When the
// camera comes closer they are drawn again, larger (up to `maxCell`), so an SVG stays sharp. The
// more different icons there are, the fewer texels each gets: a texture of `atlasSize` holds 64
// icons at 256 texels, 1,000 at 64, 16,000 at 16. When that is less than the screen shows, the
// icons that are on the screen and large get a second texture of their own, at the size they
// show at: it is drawn again when the camera has rested on other nodes, and until then those
// show from the texture of all. So a few of ten thousand icons are sharp when the camera is
// close to them.
//
// A source loads when a node first asks for it; until then the node shows without an icon. An
// image from another site needs that site's leave (CORS headers), or WebGL may not read it: it
// is then counted in stats().failed and listed by failed(). An SVG must not point to other
// files (fonts, images, style sheets): a browser doesn't load them for an SVG it draws as an
// image.
//
// Options:
// - `icon`: `node => source` (default: `node.data.icon`).
// - `size` (0.85): the icon's share of the room it has in its node.
// - `tint` (null): null draws an icon in its own colors. 'auto' draws its shape in one ink, dark
//   or light, whichever reads on the node's color: for pictograms of one color. A number
//   (0xRRGGBBAA) is the ink for all.
// - `dark` (0x0e1624ff) and `light` (0xffffffff): the two inks of 'auto'.
// - `minPixels` (6): icons shorter than this many CSS pixels are not drawn; they are at full
//   strength from `fullPixels` (10).
// - `cell` (64), `maxCell` (256): the side of an icon's image in texels, at first and at most.
// - `atlasSize` (2048): the longest side of the texture.
//
// API: update(options), refresh() (icons read again), has(node) (its icon is drawn), stats()
// ({icons, loading, failed, drawn, cell, width, height, close, closeCell}: the last two are the
// icons in the close-up texture and the side of their cells), failed() (the sources that could
// not be read), dispose().
import {createIconAtlas} from '../icons/atlas.js';
import {createIconProgram, STRIDE} from '../icons/program.js';
import {placeIcon, cellFor, powerOfTwo} from '../icons/layout.js';

const DEFAULTS = {
  icon: null,
  size: 0.85,
  tint: null,
  dark: 0x0e1624ff,
  light: 0xffffffff,
  minPixels: 6,
  fullPixels: 10,
  cell: 64,
  maxCell: 256,
  atlasSize: 2048
};

// Milliseconds a frame may spend on drawing icons into a new atlas
const BUDGET = 6;
// How long the camera rests before the icons are measured again
const REST = 200;

export default {
  name: 'icons',
  attach(ctx, options = {}) {
    let settings = {...DEFAULTS, ...options};
    let gl = ctx.gl;
    let program = createIconProgram(gl, ctx.instancing);
    let largest = Math.min(settings.atlasSize, gl.getParameter(gl.MAX_TEXTURE_SIZE));
    let limit = powerOfTwo(largest) > largest ? powerOfTwo(largest) / 2 : largest;
    let atlas = createIconAtlas(gl, limit, () => ctx.requestFrame());
    let look = {count: 0, atlas: null, close: null, least: [0, 0], darkInk: null, lightInk: null};
    // The version of the view's nodes the icons were read for (-1: read again)
    let version = -1;
    // The nodes as the view draws them, each row's entry of the atlas (or null), and how long
    // its icon is at most, in scene units
    let drawn = null, entries = [], extent = new Float32Array(0);
    // What the program draws: each row's icon in the texture of all, or in the close-up
    let data = new Float32Array(0), closeData = new Float32Array(0);
    // Ids of the nodes whose icon is drawn
    let shown = new Set();
    let stale = false;
    let timer = 0;
    readLook();

    ctx.onFrame(() => {
      let nodes = ctx.nodeShapes();
      if (nodes.version !== version) collect(nodes);
      let did = atlas.work(BUDGET);
      if (did.busy) ctx.animate();
      if (did.changed || stale) fill();
    });
    ctx.onCamera(() => {
      if (timer) return;
      timer = setTimeout(() => {
        timer = 0;
        measure();
      }, REST);
    });
    // Under the labels, as the names in boxes
    ctx.addLayer({
      order: -1,
      draw: frame => drawBoth(frame, 0),
      dispose() {
        clearTimeout(timer);
        program.dispose();
        atlas.dispose();
      }
    });
    // The nodes drawn on top (hovered, selected) cover the layer above: their icons follow them
    ctx.addLayer({order: -1, top: true, draw: frame => drawBoth(frame, 1)});

    let api = {
      update(newOptions) {
        Object.assign(settings, newOptions);
        readLook();
        api.refresh();
      },
      refresh() {
        version = -1;
        ctx.requestFrame();
      },
      has: node => !!node && shown.has(node.id),
      stats: () => atlas.stats(),
      failed: () => atlas.failed(),
      dispose() {
        shown.clear();
      }
    };
    ctx.provide('icons', api);
    ctx.requestFrame();
    return api;

    function drawBoth(frame, pass) {
      program.draw(frame, look, pass, 0);
      program.draw(frame, look, pass, 1);
    }

    function readLook() {
      let ink = typeof settings.tint === 'number';
      look.least = [settings.minPixels, settings.fullPixels];
      look.darkInk = rgba(ink ? settings.tint : settings.dark);
      look.lightInk = rgba(ink ? settings.tint : settings.light);
    }

    // Asks every node for its icon
    function collect(nodes) {
      version = nodes.version;
      drawn = nodes;
      let count = nodes.nodes.length;
      let iconOf = settings.icon || fromData;
      let used = new Set();
      entries = new Array(count);
      extent = new Float32Array(count);
      for (let row = 0; row < count; ++row) {
        let node = nodes.nodes[row];
        let source = node ? iconOf(node) : null;
        let entry = source ? atlas.want(source) : null;
        entries[row] = entry;
        if (!entry) continue;
        used.add(entry);
        // (as a square, until its image says how wide it is)
        let place = placeIcon(nodes.kinds[row], nodes.shapes[2 * row], nodes.shapes[2 * row + 1], entry.aspect, settings.size);
        if (place) extent[row] = place.height * (nodes.shapes[2 * row + 1] || nodes.shapes[2 * row]);
      }
      atlas.keep(used);
      stale = true;
      measure();
    }

    // Each row's icon as the atlas has it now
    function fill() {
      stale = false;
      let {nodes, shapes, kinds, colors} = drawn;
      let count = nodes.length;
      if (data.length !== count * STRIDE) {
        data = new Float32Array(count * STRIDE);
        closeData = new Float32Array(count * STRIDE);
      } else {
        data.fill(0);
        closeData.fill(0);
      }
      shown.clear();
      let own = settings.tint === null || settings.tint === undefined;
      let auto = settings.tint === 'auto';
      for (let row = 0; row < count; ++row) {
        let entry = entries[row];
        let quad = entry ? atlas.quadOf(entry) : null;
        if (!quad) continue;
        let place = placeIcon(kinds[row], shapes[2 * row], shapes[2 * row + 1], entry.aspect, settings.size);
        if (!place) continue;
        let o = row * STRIDE;
        let into = quad.close ? closeData : data;
        into.set(quad.uv, o);
        into[o + 4] = place.width * quad.grow[0];
        into[o + 5] = place.height * quad.grow[1];
        into[o + 6] = place.lift;
        into[o + 7] = own ? -1 : auto && luminance(colors[row]) < 0.55 ? 1 : 0;
        shown.add(nodes[row].id);
      }
      let hadClose = !!look.close;
      look.count = count;
      look.atlas = atlas.texture();
      look.close = atlas.closeTexture();
      program.update(data, count, 0);
      if (look.close || hadClose) program.update(closeData, count, 1);
    }

    // How long the icons on the screen are: the atlas gives every icon as many texels as the
    // largest shows, or, when they don't all fit at that size, gives them to those that are on
    // the screen and need them
    function measure() {
      if (!drawn || !entries.length) return;
      let screen = ctx.screenPositions();
      if (!screen.sizes) return;
      let count = Math.min(entries.length, screen.onScreen.length);
      let ratio = ctx.scene.getDrawContext().pixelRatio || 1;
      // (a node shows when any of it is on the canvas; behind the camera its place is no number)
      let pixelsOf = row => {
        if (!entries[row] || !(screen.sizes[row] > 0)) return 0;
        let x = screen.x[row], y = screen.y[row], reach = screen.radius[row];
        if (!(x + reach >= 0 && x - reach <= screen.width && y + reach >= 0 && y - reach <= screen.height)) return 0;
        return extent[row] * 2 * reach / screen.sizes[row];
      };
      let longest = 0;
      for (let row = 0; row < count; ++row) longest = Math.max(longest, pixelsOf(row));
      let changed = atlas.resolution(cellFor(longest, ratio, settings.cell, settings.maxCell));
      let all = atlas.cell();
      let sharp = cellFor(longest, ratio, 1, settings.maxCell);
      let near = new Set();
      if (sharp > all) {
        for (let row = 0; row < count; ++row) {
          let pixels = pixelsOf(row);
          if (pixels > 0 && cellFor(pixels, ratio, 1, settings.maxCell) > all) near.add(entries[row]);
        }
      }
      if (atlas.closeUp([...near], sharp)) changed = true;
      if (changed) ctx.requestFrame();
    }
  }
};

function fromData(node) {
  return node.data && node.data.icon;
}

function luminance(color) {
  let c = color >>> 0;
  return (0.299 * (c >>> 24) + 0.587 * ((c >>> 16) & 255) + 0.114 * ((c >>> 8) & 255)) / 255;
}

function rgba(color) {
  return new Float32Array([((color >>> 24) & 255) / 255, ((color >>> 16) & 255) / 255, ((color >>> 8) & 255) / 255, (color & 255) / 255]);
}
