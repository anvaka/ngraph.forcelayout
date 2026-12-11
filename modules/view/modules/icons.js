// icons: a picture in each node.
//
//   view.use(iconNodes, {icon: node => node.data.icon});
//
// `icon(node)` gives what to draw in the node, and the browser reads it:
// - the markup of an SVG ('<svg viewBox="0 0 24 24">...</svg>'),
// - the URL of any image (an SVG, a PNG, a photo; a data: URL too),
// - an image, a canvas or an ImageBitmap that the page has already.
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
// icons at 256 texels, 1,000 at 64, 16,000 at 16.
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
// ({icons, loading, failed, drawn, cell, width, height}), failed() (the sources that could not
// be read), dispose().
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
    let look = {count: 0, atlas: null, least: [0, 0], darkInk: null, lightInk: null};
    // The version of the view's nodes the icons were read for (-1: read again)
    let version = -1;
    // The nodes as the view draws them, each row's entry of the atlas (or null), and how long
    // its icon is at most, in scene units
    let drawn = null, entries = [], extent = new Float32Array(0);
    let data = new Float32Array(0);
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
      draw: frame => program.draw(frame, look, 0),
      dispose() {
        clearTimeout(timer);
        program.dispose();
        atlas.dispose();
      }
    });
    // The nodes drawn on top (hovered, selected) cover the layer above: their icons follow them
    ctx.addLayer({order: -1, top: true, draw: frame => program.draw(frame, look, 1)});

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
        let place = placeIcon(nodes.kinds[row], nodes.shapes[2 * row], nodes.shapes[2 * row + 1], 1, settings.size);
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
      if (data.length !== count * STRIDE) data = new Float32Array(count * STRIDE);
      else data.fill(0);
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
        data.set(quad.uv, o);
        data[o + 4] = place.width * quad.grow[0];
        data[o + 5] = place.height * quad.grow[1];
        data[o + 6] = place.lift;
        data[o + 7] = own ? -1 : auto && luminance(colors[row]) < 0.55 ? 1 : 0;
        shown.add(nodes[row].id);
      }
      program.update(data, count);
      look.count = count;
      look.atlas = atlas.texture();
    }

    // How long the largest icon on the screen is: the atlas gives each icon that many texels
    function measure() {
      if (!drawn || !entries.length) return;
      let screen = ctx.screenPositions();
      if (!screen.sizes) return;
      let count = Math.min(entries.length, screen.onScreen.length);
      let longest = 0;
      for (let row = 0; row < count; ++row) {
        if (!entries[row] || !screen.onScreen[row] || !(screen.sizes[row] > 0)) continue;
        let pixels = extent[row] * 2 * screen.radius[row] / screen.sizes[row];
        if (pixels > longest) longest = pixels;
      }
      let ratio = ctx.scene.getDrawContext().pixelRatio || 1;
      if (atlas.resolution(cellFor(longest, ratio, settings.cell, settings.maxCell))) ctx.requestFrame();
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
