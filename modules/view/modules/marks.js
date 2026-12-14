// marks: nodes made of marks (marks/compose.js): a shape, texts, pictures, placed by relations.
//
//   const marks = nodeMarks(node => {
//     let ring = around(shape('disc'), picture(node.data.icon, {size: 6}), 1.5);
//     pin(text(node.data.label, {size: 2.5}), ring, 'bottom', {gap: 0.8});
//     return ring;
//   });
//   addSizes(layout, {size: marks.size, room: marks.room});
//   const view = createView(scene, {graph, layout, nodeSize: marks.size, nodeShape: marks.shape});
//   view.use(markNodes, {marks});
//
// The view draws each node's port (the shape the look returns) as it draws any node: its color,
// its ring when it is pointed or selected, the links that end at it. This module draws the rest
// of the marks, each placed from the node's middle in scene units, so they move and grow with
// the node and cost the CPU nothing per frame. A text or a picture over the node's own color
// changes its ink with the node's when the node is highlighted; one over another shape keeps
// its ink; one over the background is in the theme's text color, with a halo of the
// background's color. Texts whose letters would be lower than `minPixels` on the screen, and
// pictures smaller than `pictureMinPixels`, are not drawn.
//
// A tap or a pointer on any mark of a node is on the node (pick() asks this module), and the
// labels module puts no label beside a node that has a text mark.
//
// Options:
// - `marks`: what nodeMarks() returns (needed).
// - `dark` (0x0e1624ff) and `light` (0xffffffff): the inks over colors.
// - `minPixels` (5), `fullPixels` (7): as the names module has them, for texts.
// - `pictureMinPixels` (6), `pictureFullPixels` (10): as the icons module has them.
// - `corner` (0.25): the radius of the corners of a 'box' mark, a share of its shorter side.
// - `cell` (64), `maxCell` (256), `atlasSize` (2048): as the icons module has them.
//
// API: update(options), refresh() (every node is laid out and read again), has(node) (it has a
// text mark), at(x, y) (the node whose mark is at a canvas point), stats(), dispose().
import {createGlyphAtlas} from '../names/atlas.js';
import {createNameProgram, STRIDE as GLYPH_STRIDE, TONE} from '../names/program.js';
import {measureFor, graphemes, RASTER} from '../names/text.js';
import {createIconAtlas} from '../icons/atlas.js';
import {cellFor, powerOfTwo} from '../icons/layout.js';
import {createPictureProgram, createShapeProgram, PICTURE_STRIDE, SHAPE_STRIDE} from '../marks/programs.js';
import {kindOf, cornerRadius} from '../shapes.js';
import {themeValues} from '../theme.js';

const DEFAULTS = {
  marks: null,
  dark: 0x0e1624ff,
  light: 0xffffffff,
  minPixels: 5,
  fullPixels: 7,
  pictureMinPixels: 6,
  pictureFullPixels: 10,
  corner: 0.25,
  cell: 64,
  maxCell: 256,
  atlasSize: 2048
};

// Milliseconds a frame may spend on drawing pictures into a new atlas
const BUDGET = 6;
// How long the camera rests before the pictures are measured again
const REST = 200;

export default {
  name: 'marks',
  attach(ctx, options = {}) {
    let settings = {...DEFAULTS, ...options};
    if (!settings.marks || typeof settings.marks.of !== 'function') {
      throw new Error('The marks module needs `marks`: what nodeMarks(look) returns');
    }
    let gl = ctx.gl;
    let shapes = createShapeProgram(gl, ctx.instancing);
    let pictures = createPictureProgram(gl, ctx.instancing);
    let largest = Math.min(settings.atlasSize, gl.getParameter(gl.MAX_TEXTURE_SIZE));
    let limit = powerOfTwo(largest) > largest ? powerOfTwo(largest) / 2 : largest;
    let pictureAtlas = createIconAtlas(gl, limit, () => ctx.requestFrame());
    // One glyph atlas and program per font and weight: {atlas, program, look, items}
    let fonts = new Map();
    let pictureLook = {atlas: null, least: [0, 0], darkInk: null, lightInk: null, overInk: null};
    let version = -1;
    let drawn = null;
    // Per row: the node's laid out marks (or null); the pictures to place when the atlas has them
    let laid = [];
    let pictureItems = [];
    let pictureData = new Float32Array(0);
    let named = new Set();
    let stale = false;
    let timer = 0;
    // How far the marks of any node reach from its middle, along x and y
    let reach = {x: 0, y: 0};
    let stats = {nodes: 0, shapes: 0, texts: 0, glyphs: 0, pictures: 0, ms: 0};
    readLook();

    ctx.onFrame(() => {
      let nodes = ctx.nodeShapes();
      if (nodes.version !== version) build(nodes);
      let did = pictureAtlas.work(BUDGET);
      if (did.busy) ctx.animate();
      if (did.changed || stale) fillPictures();
    });
    ctx.onCamera(() => {
      if (timer) return;
      timer = setTimeout(() => {
        timer = 0;
        measurePictures();
      }, REST);
    });
    ctx.on('theme', () => {
      readLook();
      ctx.requestFrame();
    });
    // Under the labels, as the names and the icons
    ctx.addLayer({
      order: -1,
      draw: frame => drawAll(frame, 0),
      dispose() {
        clearTimeout(timer);
        shapes.dispose();
        pictures.dispose();
        pictureAtlas.dispose();
        fonts.forEach(font => {
          font.program.dispose();
          font.atlas.dispose();
        });
      }
    });
    ctx.addLayer({order: -1, top: true, draw: frame => drawAll(frame, 1)});

    let api = {
      update(newOptions) {
        Object.assign(settings, newOptions);
        readLook();
        api.refresh();
      },
      refresh() {
        settings.marks.refresh();
        version = -1;
        ctx.requestFrame();
      },
      has: node => !!node && named.has(node.id),
      at: (x, y) => markAt(x, y),
      stats: () => ({...stats, atlas: pictureAtlas.stats()}),
      dispose() {
        let had = named.size;
        named.clear();
        if (had) tellLabels();
      }
    };
    // The labels module asks 'names' which nodes have their name already
    ctx.provide('names', api);
    // The view's pick() asks here: a point on a mark is on its node
    ctx.provide('markTargets', {at: (x, y) => markAt(x, y)});
    // ...and the view's nodeExtent() (what the fit module frames): how far marks reach
    ctx.provide('nodeReach', () => reach);
    ctx.requestFrame();
    return api;

    function drawAll(frame, pass) {
      shapes.draw(frame, {}, pass);
      pictures.draw(frame, pictureLook, pass);
      fonts.forEach(font => {
        if (pass === 0) font.atlas.upload();
        font.program.draw(frame, font.look, pass);
      });
    }

    function readLook() {
      let theme = themeValues(ctx.view.getTheme());
      let ink = {
        least: [settings.minPixels, settings.fullPixels],
        darkInk: rgba(settings.dark),
        lightInk: rgba(settings.light),
        overInk: rgba(theme.text),
        overHalo: rgba(theme.labelHalo)
      };
      fonts.forEach(font => Object.assign(font.look, ink));
      Object.assign(pictureLook, ink, {least: [settings.pictureMinPixels, settings.pictureFullPixels]});
    }

    // Lays out every node, and writes the shapes and the glyphs
    function build(nodes) {
      let start = performance.now();
      version = nodes.version;
      drawn = nodes;
      let count = nodes.nodes.length;
      let had = named.size;
      named.clear();
      laid = new Array(count);
      pictureItems = [];
      let shapeItems = [];
      let texts = new Map();
      let used = new Set();
      let reachX = 0, reachY = 0;
      for (let row = 0; row < count; ++row) {
        let node = nodes.nodes[row];
        if (!node) continue;
        let marks = settings.marks.of(node);
        laid[row] = marks;
        let [x0, y0, x1, y1] = marks.room;
        reachX = Math.max(reachX, -x0, x1);
        reachY = Math.max(reachY, -y0, y1);
        for (let mark of marks.marks) {
          if (mark.type === 'shape') {
            shapeItems.push({row, mark});
          } else if (mark.type === 'text') {
            if (!mark.string) continue;
            let key = mark.weight + ' ' + mark.font;
            if (!texts.has(key)) texts.set(key, []);
            texts.get(key).push({row, mark, tone: toneOf(mark, mark.ink, marks, nodes.colors[row])});
            named.add(node.id);
          } else if (mark.source) {
            let entry = pictureAtlas.want(mark.source);
            used.add(entry);
            pictureItems.push({row, mark, entry, tone: mark.tint === null ? -1 : toneOf(mark, mark.tint, marks, nodes.colors[row])});
          }
        }
      }
      // Shapes: in their own color, or their node's
      let data = new Float32Array(shapeItems.length * SHAPE_STRIDE);
      shapeItems.forEach(({row, mark}, i) => {
        let o = i * SHAPE_STRIDE;
        let kind = kindOf(mark.kind, true);
        let color = mark.color === null ? nodes.colors[row] >>> 0 : mark.color >>> 0;
        data[o] = row;
        data[o + 1] = mark.x;
        data[o + 2] = mark.y;
        data[o + 3] = kind;
        data[o + 4] = mark.width;
        data[o + 5] = mark.height;
        data[o + 6] = cornerRadius(kind, mark.width / 2, mark.height / 2, settings.corner);
        data.set(rgba(color), o + 7);
      });
      shapes.update(data, shapeItems.length);
      // Texts: one batch of glyphs per font
      let glyphs = 0;
      fonts.forEach((font, key) => {
        if (!texts.has(key)) font.program.update(new Float32Array(0), 0);
      });
      texts.forEach(items => {
        let font = fontFor(items[0].mark);
        glyphs += writeGlyphs(font, items);
      });
      reach = {x: reachX, y: reachY};
      pictureAtlas.keep(used);
      stale = true;
      measurePictures();
      stats = {nodes: count, shapes: shapeItems.length, texts: Array.from(texts.values()).reduce((sum, list) => sum + list.length, 0), glyphs, pictures: pictureItems.length, ms: performance.now() - start};
      if (had || named.size) tellLabels();
    }

    function fontFor(mark) {
      let key = mark.weight + ' ' + mark.font;
      let font = fonts.get(key);
      if (!font) {
        font = {
          atlas: createGlyphAtlas(gl, mark.font, mark.weight, gl.getParameter(gl.MAX_TEXTURE_SIZE)),
          program: createNameProgram(gl, ctx.instancing),
          look: {count: 0, atlas: null},
          measure: measureFor(mark.font, mark.weight)
        };
        fonts.set(key, font);
        readLook();
      }
      return font;
    }

    // Writes the glyphs of `items` (texts of one font). Returns how many
    function writeGlyphs(font, items) {
      let parts = items.map(item => graphemes(item.mark.string));
      let total = parts.reduce((sum, list) => sum + list.length, 0);
      let data = new Float32Array(total * GLYPH_STRIDE);
      let count = fill(font, items, parts, data);
      while (count < 0 && font.atlas.grow()) count = fill(font, items, parts, data);
      if (count < 0) count = fill(font, items, parts, data, true);
      font.program.update(data, count);
      font.look.count = count;
      font.look.atlas = font.atlas.texture;
      return count;
    }

    function fill(font, items, parts, data, partly) {
      let {atlas, measure} = font;
      let count = 0, size = atlas.size;
      for (let i = 0; i < items.length; ++i) {
        let {row, mark, tone} = items[i];
        let em = mark.em, texel = em / RASTER;
        let pen = mark.x - mark.width / 2;
        // Capitals stand in the middle of the text's box
        let baseline = mark.y - 0.5 * measure.capHeight * em;
        for (let part of parts[i]) {
          let glyph = atlas.glyph(part);
          if (!glyph && !partly) return -1;
          if (glyph && !glyph.blank) {
            let o = count * GLYPH_STRIDE;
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
            data[o + 10] = tone;
            count += 1;
          }
          pen += measure.advance(part) * em;
        }
      }
      return count;
    }

    // The pictures as the atlas has them now
    function fillPictures() {
      stale = false;
      if (pictureData.length < pictureItems.length * PICTURE_STRIDE) pictureData = new Float32Array(pictureItems.length * PICTURE_STRIDE);
      let count = 0;
      for (let {row, mark, entry, tone} of pictureItems) {
        let quad = pictureAtlas.quadOf(entry);
        if (!quad) continue;
        // A picture keeps its proportions in its box
        let width = mark.width, height = mark.height;
        if (entry.aspect > 0) {
          if (entry.aspect > width / height) height = width / entry.aspect;
          else width = height * entry.aspect;
        }
        let o = count * PICTURE_STRIDE;
        pictureData[o] = row;
        pictureData[o + 1] = mark.x;
        pictureData[o + 2] = mark.y;
        pictureData[o + 3] = 0;
        pictureData[o + 4] = width * quad.grow[0];
        pictureData[o + 5] = height * quad.grow[1];
        pictureData.set(quad.uv, o + 6);
        pictureData[o + 10] = tone;
        count += 1;
      }
      pictures.update(pictureData, count);
      pictureLook.atlas = pictureAtlas.texture();
    }

    // How many texels the largest picture on the screen needs (as the icons module does it)
    function measurePictures() {
      if (!drawn || !pictureItems.length) return;
      let screen = ctx.screenPositions();
      if (!screen.sizes) return;
      let ratio = ctx.scene.getDrawContext().pixelRatio || 1;
      let longest = 0;
      for (let {row, mark} of pictureItems) {
        if (!(screen.sizes[row] > 0) || row >= screen.onScreen.length || !screen.onScreen[row]) continue;
        let perUnit = 2 * screen.radius[row] / screen.sizes[row];
        longest = Math.max(longest, Math.max(mark.width, mark.height) * perUnit);
      }
      if (pictureAtlas.resolution(cellFor(longest, ratio, settings.cell, settings.maxCell))) ctx.requestFrame();
    }

    // The ink of a text or a picture: what it is over decides (the node's color, another shape,
    // or nothing: the background)
    function toneOf(mark, ink, marks, nodeColor) {
      if (ink === 'dark') return TONE.FIXED_DARK;
      if (ink === 'light') return TONE.FIXED_LIGHT;
      let under = null, area = Infinity;
      for (let other of marks.marks) {
        if (other.type !== 'shape' || !contains(other, mark)) continue;
        let size = other.width * other.height;
        if (size < area) { under = other; area = size; }
      }
      if (under && under.color !== null) return lightOn(under.color) ? TONE.FIXED_LIGHT : TONE.FIXED_DARK;
      let port = {x: 0, y: 0, width: marks.port.size[0], height: marks.port.size[1]};
      if (under || contains(port, mark)) {
        let color = under ? nodeColor : marks.port.color === null ? nodeColor : marks.port.color;
        return lightOn(color) ? TONE.LIGHT : TONE.DARK;
      }
      return TONE.OVER;
    }

    // The node whose mark is at canvas point (x, y): {node, x, y, radius} or null
    function markAt(x, y) {
      if (!drawn) return null;
      let point = ctx.fromScreen(x, y);
      if (!point) return null;
      for (let row = laid.length - 1; row >= 0; --row) {
        let marks = laid[row];
        let node = drawn.nodes[row];
        if (!marks || !node) continue;
        let pos = ctx.layout.getNodePosition(node.id);
        let dx = point[0] - pos.x, dy = point[1] - pos.y;
        let room = marks.room;
        if (dx < room[0] || dx > room[2] || dy < room[1] || dy > room[3]) continue;
        let hit = marks.marks.find(mark => Math.abs(dx - mark.x) <= mark.width / 2 && Math.abs(dy - mark.y) <= mark.height / 2);
        if (!hit) continue;
        let at = ctx.toScreen(pos.x + hit.x, pos.y + hit.y, pos.z || 0);
        return {node, x: at ? at.x : x, y: at ? at.y : y, radius: at ? Math.max(hit.width, hit.height) * at.scale / 2 : 0};
      }
      return null;
    }

    function tellLabels() {
      let labels = ctx.view.getModule && ctx.view.getModule('labels');
      if (labels && labels.refresh) labels.refresh();
    }
  }
};

function contains(outer, inner) {
  return Math.abs(inner.x - outer.x) <= outer.width / 2 && Math.abs(inner.y - outer.y) <= outer.height / 2;
}

function lightOn(color) {
  let c = color >>> 0;
  return (0.299 * (c >>> 24) + 0.587 * ((c >>> 16) & 255) + 0.114 * ((c >>> 8) & 255)) / 255 < 0.55;
}

function rgba(color) {
  return new Float32Array([((color >>> 24) & 255) / 255, ((color >>> 16) & 255) / 255, ((color >>> 8) & 255) / 255, (color & 255) / 255]);
}
