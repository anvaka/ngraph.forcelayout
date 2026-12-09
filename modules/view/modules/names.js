// names: the name of a node, written in its box.
//
//   const size = node => nameBox(node.data.label, 4);   // [width, height] around the name
//   const view = createView(scene, {graph, layout, nodeSize: size});
//   view.use(nameNodes);
//
// A node whose `nodeSize` is a box ([width, height]) gets its name in it: as high as the box
// allows, lower when the name is too wide for the box, in dark or light ink, whichever reads on
// the node's color. Discs get no name here (the labels module names them, beside the disc), and
// the labels module leaves the nodes named here alone.
//
// A name is part of its node: it is placed in scene units from the node's middle, so it moves
// and grows with the node and the camera, and costs the CPU nothing per frame. Names whose
// letters would be lower than `minPixels` on the screen are not drawn; the boxes alone show
// then, and the names come as the camera moves in.
//
// The glyphs come from an atlas of distance fields (names/atlas.js), one image per glyph for all
// names at all sizes. A name is drawn glyph by glyph, with no kerning and no shaping: scripts
// that join their letters (Arabic, Devanagari) show them apart. nameBox() (names/text.js)
// measures names the same way, so its boxes fit.
//
// Options:
// - `text`: `node => string` (default: the view's `labelOf`). '' for a box without a name.
// - `font` (system-ui and friends) and `weight` (500): as nameBox() takes them.
// - `pad` (0.6) and `line` (1.6): room at each end of a name, and the height of a box, in letter
//   heights. A box made by nameBox() with the same values fits exactly.
// - `dark` (0x0e1624ff) and `light` (0xffffffff): the ink on light and on dark nodes.
// - `minPixels` (5): letters lower than this many CSS pixels are not drawn; they are at full
//   strength from `fullPixels` (7).
//
// API: update(options), refresh() (names read again), count() (nodes with a name), has(node),
// dispose().
import {createGlyphAtlas} from '../names/atlas.js';
import {createNameProgram, STRIDE} from '../names/program.js';
import {measureFor, fitText, roomFor, FONT, WEIGHT, PAD, LINE, RASTER} from '../names/text.js';

const DEFAULTS = {
  text: null,
  font: FONT,
  weight: WEIGHT,
  pad: PAD,
  line: LINE,
  dark: 0x0e1624ff,
  light: 0xffffffff,
  minPixels: 5,
  fullPixels: 7
};

export default {
  name: 'names',
  attach(ctx, options = {}) {
    let settings = {...DEFAULTS, ...options};
    let gl = ctx.gl;
    let program = createNameProgram(gl, ctx.instancing);
    let atlas = null, atlasKey = '';
    let look = {count: 0, atlas: null, least: [settings.minPixels, settings.fullPixels], darkInk: rgba(settings.dark), lightInk: rgba(settings.light)};
    // The version of the view's nodes that the names were built for (-1: build again)
    let version = -1;
    // Ids of the nodes that have a name in their box
    let named = new Set();
    let stats = {names: 0, glyphs: 0, ms: 0};

    ctx.onFrame(() => {
      let drawn = ctx.nodeShapes();
      if (drawn.version !== version) build(drawn);
    });
    // Under the labels (their layer is 0): a label that comes over a box stays readable
    ctx.addLayer({
      order: -1,
      draw(frame) {
        if (atlas) atlas.upload();
        program.draw(frame, look, 0);
      },
      dispose() {
        program.dispose();
        if (atlas) atlas.dispose();
      }
    });
    // The nodes drawn on top (hovered, selected) cover the layer above: their names follow them
    ctx.addLayer({order: -1, top: true, draw: frame => program.draw(frame, look, 1)});
    let api = {
      update(newOptions) {
        Object.assign(settings, newOptions);
        look.least = [settings.minPixels, settings.fullPixels];
        look.darkInk = rgba(settings.dark);
        look.lightInk = rgba(settings.light);
        api.refresh();
      },
      refresh() {
        version = -1;
        ctx.requestFrame();
      },
      count: () => named.size,
      has: node => !!node && named.has(node.id),
      stats: () => ({...stats}),
      dispose() {
        let had = named.size;
        named.clear();
        if (had) tellLabels();
      }
    };
    // The labels module asks here, and puts no label beside a node that has its name in it
    ctx.provide('names', api);
    ctx.requestFrame();
    return api;

    function build(drawn) {
      let start = performance.now();
      version = drawn.version;
      let had = named.size;
      named.clear();
      look.count = 0;
      let items = drawn.boxed ? collect(drawn) : [];
      if (items.length) {
        useAtlas();
        let glyphs = 0;
        items.forEach(item => { glyphs += item.fit.parts.length; });
        let data = new Float32Array(glyphs * STRIDE);
        let count = fill(items, data);
        // Full: a larger atlas, and every glyph again (its place in the texture is another)
        while (count < 0 && atlas.grow()) count = fill(items, data);
        if (count < 0) count = fill(items, data, true);
        program.update(data, count);
        look.count = count;
        look.atlas = atlas.texture;
        stats.glyphs = count;
      }
      stats.names = named.size;
      stats.ms = performance.now() - start;
      if (had || named.size) tellLabels();
    }

    // The boxes that get a name: [{row, fit, light}]
    function collect(drawn) {
      let measure = measureFor(settings.font, settings.weight);
      let {nodes, shapes, kinds, colors} = drawn;
      let items = [];
      for (let row = 0; row < nodes.length; ++row) {
        let width = shapes[2 * row], height = shapes[2 * row + 1];
        let node = nodes[row];
        if (!node || !(height > 0)) continue;
        let text = settings.text ? settings.text(node) : ctx.labelOf(node);
        if (!text) continue;
        // The part of the node its outline leaves for a name (all of a box, the middle of a diamond)
        let room = roomFor(kinds ? kinds[row] : 1, width, height);
        let fit = fitText(text, room.width, room.height, measure, settings);
        if (!(fit.letters > 0)) continue;
        let color = colors[row] >>> 0;
        let luminance = (0.299 * (color >>> 24) + 0.587 * ((color >>> 16) & 255) + 0.114 * ((color >>> 8) & 255)) / 255;
        items.push({row, fit, lift: room.lift, light: luminance < 0.55 ? 1 : 0});
        named.add(node.id);
      }
      return items;
    }

    // Writes every glyph of `items` to `data`. Returns how many, or -1 when the atlas is full
    // (with `partly`, the glyphs that have no room are left out instead)
    function fill(items, data, partly) {
      let measure = measureFor(settings.font, settings.weight);
      let count = 0, size = atlas.size;
      for (let i = 0; i < items.length; ++i) {
        let {row, fit, lift, light} = items[i];
        // Scene units per em, and per texel of a glyph's image
        let em = fit.letters, texel = em / RASTER;
        let pen = -0.5 * fit.total * em;
        // Capitals stand in the middle of the box
        let baseline = lift - 0.5 * measure.capHeight * em;
        for (let k = 0; k < fit.parts.length; ++k) {
          let glyph = atlas.glyph(fit.parts[k]);
          if (!glyph && !partly) return -1;
          if (glyph && !glyph.blank) {
            let o = count * STRIDE;
            data[o] = row;
            data[o + 1] = pen + glyph.left * texel;
            data[o + 2] = baseline + (glyph.top - glyph.height) * texel;
            data[o + 3] = em;
            data[o + 4] = glyph.width * texel;
            data[o + 5] = glyph.height * texel;
            data[o + 6] = glyph.x / size;
            data[o + 7] = glyph.y / size;
            data[o + 8] = (glyph.x + glyph.width) / size;
            data[o + 9] = (glyph.y + glyph.height) / size;
            data[o + 10] = light;
            count += 1;
          }
          pen += fit.advances[k] * em;
        }
      }
      return count;
    }

    function useAtlas() {
      let key = settings.weight + ' ' + settings.font;
      if (atlas && key === atlasKey) return;
      if (atlas) atlas.dispose();
      atlasKey = key;
      atlas = createGlyphAtlas(gl, settings.font, settings.weight, gl.getParameter(gl.MAX_TEXTURE_SIZE));
    }

    function tellLabels() {
      let labels = ctx.view.getModule && ctx.view.getModule('labels');
      if (labels && labels.refresh) labels.refresh();
    }
  }
};

function rgba(color) {
  return new Float32Array([((color >>> 24) & 255) / 255, ((color >>> 16) & 255) / 255, ((color >>> 8) & 255) / 255, (color & 255) / 255]);
}
