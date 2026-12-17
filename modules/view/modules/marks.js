// marks: nodes made of marks (marks/compose.js): a shape, texts, pictures, placed by relations.
//
//   const marks = nodeMarks(node => {
//     let ring = shape('disc', {color: '#2f6fde'});
//     around(ring, picture(node.data.icon, {size: 6}), 1.5);
//     pin(text(node.data.label, {size: 2.5}), ring, 'bottom', {gap: 0.8});
//     return ring;
//   });
//   addSizes(layout, {size: marks.size, room: marks.room});
//   const view = createView(scene, {graph, layout});
//   view.use(markNodes, {marks});
//
// The view draws each node's port (the shape the look returns) as it draws any node: its ring
// when it is pointed or selected, the links that end at it. This module gives the view the
// ports' sizes, shapes, colors and corners (it sets nodeSize, nodeShape, nodeColor and
// nodeCorner): a port without a color of its own, as any shape without one, takes the node's
// color, the nodeColor that the view had. It draws the rest of the marks, each placed from the
// node's middle in scene units, so they move and grow with the node and cost the CPU nothing
// per frame.
//
// Marks are drawn in the order the look made them, the port among them: one made before the
// port is drawn under it (and over the links). A text or a picture with no color of its own
// takes the ink that reads on what is drawn under its middle: the node's color (its ink then
// changes with the node's when the node is highlighted), another shape (see-through ones mix
// with what is under them), a picture of one color, or the background (the theme's text color,
// with a halo of the background's color). Over a picture of its own colors a text has no halo,
// and its ink reads on what is under the picture. Texts whose letters would be lower than
// `minPixels` on the screen, and pictures smaller than `pictureMinPixels`, are not drawn, unless
// the mark says otherwise (its own minPixels).
//
// A tap or a pointer on any mark of a node is on the node (pick() asks this module), and the
// labels module puts no label beside a node that has a text mark.
//
// Marks on links (`links`: what linkMarks() returns) are placed on the part of a link that shows
// between its nodes, as the shaders find it (marks/anchor.js), and drawn over the nodes' marks,
// as the links' heads are. A shape on a link without a color of its own takes the link's.
//
// Options:
// - `marks`: what nodeMarks() returns (needed).
// - `links`: what linkMarks() returns, for marks on links.
// - `background`: the page's background (0xRRGGBBAA or a CSS color), which the inks of texts
//   over it are chosen for, and the color of their halo. Without it: the theme's halo color.
//   The style module gives it its own background.
// - `halo`: the halo's color instead (false: none).
// - `dark` (0x0e1624ff) and `light` (0xffffffff): the inks over colors.
// - `minPixels` (5), `fullPixels` (7): as the names module has them, for texts.
// - `pictureMinPixels` (6), `pictureFullPixels` (10): as the icons module has them.
// - `cell` (64), `maxCell` (256), `atlasSize` (2048): as the icons module has them.
//
// API: update(options), refresh() (every node is laid out and read again), has(node) (it has a
// text mark), at(x, y) (the node whose mark is at a canvas point), stats(), dispose().
import {createGlyphAtlas} from '../names/atlas.js';
import {createNameProgram, STRIDE as GLYPH_STRIDE, TONE, paintOf} from '../names/program.js';
import {measureFor, graphemes, RASTER} from '../names/text.js';
import {createIconAtlas} from '../icons/atlas.js';
import {cellFor, powerOfTwo} from '../icons/layout.js';
import {createPictureProgram, createShapeProgram, PICTURE_STRIDE, SHAPE_STRIDE} from '../marks/programs.js';
import {ANCHOR_STRIDE, TURNS, SIDES} from '../marks/anchor.js';
import {readColor, reportOnce, mostTextSize} from '../marks/compose.js';
import {kindOf, shapeDistance} from '../shapes.js';
import {themeValues} from '../theme.js';

const DEFAULTS = {
  marks: null,
  links: null,
  background: null,
  halo: null,
  dark: 0x0e1624ff,
  light: 0xffffffff,
  minPixels: 5,
  fullPixels: 7,
  pictureMinPixels: 6,
  pictureFullPixels: 10,
  cell: 64,
  maxCell: 256,
  atlasSize: 2048
};

// Milliseconds a frame may spend on drawing pictures into a new atlas
const BUDGET = 6;
// How long the camera rests before the pictures are measured again
const REST = 200;
// The order one layer draws the kinds of marks in. Marks made in another order go to the next
// layer, so every mark is drawn after the ones made before it
const RANK = {shape: 0, picture: 1, text: 2};
// Where a node's mark is (see marks/anchor.js): at its node
const AT_NODE = new Float32Array(ANCHOR_STRIDE);
AT_NODE[0] = -1;

export default {
  name: 'marks',
  attach(ctx, options = {}) {
    let settings = {...DEFAULTS, ...options};
    checkMarks(settings.marks);
    checkLinks(settings.links);
    layOutAll();
    let gl = ctx.gl;
    let shapes = createShapeProgram(gl, ctx.instancing);
    let pictures = createPictureProgram(gl, ctx.instancing);
    let largest = Math.min(settings.atlasSize, gl.getParameter(gl.MAX_TEXTURE_SIZE));
    let limit = powerOfTwo(largest) > largest ? powerOfTwo(largest) / 2 : largest;
    let pictureAtlas = createIconAtlas(gl, limit, () => ctx.requestFrame());
    // One glyph atlas and program per font and weight: {atlas, program, look, measure}
    let fonts = new Map();
    let pictureLook = {atlas: null, least: [0, 0], darkInk: null, lightInk: null, overInk: null};
    let background = 0;
    // The nodeColor the page gave the view (read once: after this the view has this module's)
    let pageColor = ctx.view.getNodeColor();
    let version = -1;
    let drawn = null;
    // Per row: the node's laid out marks (or null); the pictures to place when the atlas has them
    let laid = [];
    let pictureItems = [];
    let pictureData = new Float32Array(0);
    // (an empty list when some marks are on links: their pictures need where they are)
    let pictureAnchors = null;
    // The layers: the first `underSlots` are drawn under the nodes, and those from `linkSlots` on
    // are on links. Each has the range of its shapes and pictures ([first, count]) and of its
    // glyphs in each font
    let slots = [];
    let underSlots = 0;
    let linkSlots = 0;
    // The nodes that have a text, and of each one's largest text that fades with the module's
    // thresholds (its name, say) the font size and where it is (see nameOf), for reads() and
    // nameAt()
    let named = new Map();
    let stale = false;
    let timer = 0;
    // How far the marks of any node reach from its middle, along x and y
    let reach = {x: 0, y: 0};
    let stats = {nodes: 0, shapes: 0, texts: 0, glyphs: 0, pictures: 0, layers: 0, ms: 0};
    useMarks();
    readLook();

    ctx.onFrame(() => {
      let nodes = ctx.nodeShapes();
      let links = settings.links ? ctx.linkShapes() : null;
      if (nodes.version + ':' + (links ? links.version : -1) !== version) build(nodes, links);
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
      version = -1;
      ctx.requestFrame();
    });
    // Under the labels, as the names and the icons; what was made before the port, under it
    ctx.addLayer({
      order: -1,
      under: true,
      draw: frame => {
        fonts.forEach(font => font.atlas.upload());
        drawSlots(frame, 0, underSlots, 0);
      },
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
    ctx.addLayer({order: -1, draw: frame => drawSlots(frame, underSlots, slots.length, 0)});
    // The marks on a highlighted node's links go under the highlighted nodes, as the links' heads
    // do: a dragged box covers the marks of its links at the other tables it passes over
    ctx.addLayer({order: -1, under: true, top: true, draw: frame => {
      drawSlots(frame, 0, underSlots, 1);
      drawSlots(frame, linkSlots, slots.length, 1);
    }});
    ctx.addLayer({order: -1, top: true, draw: frame => drawSlots(frame, underSlots, linkSlots, 1)});

    let api = {
      update(newOptions) {
        Object.assign(settings, newOptions);
        if (newOptions.links !== undefined) {
          checkLinks(settings.links);
          version = -1;
        }
        if (newOptions.marks) {
          useMarks();
          api.refresh();
          return;
        }
        if (newOptions.links) layOutAll();
        // (inks, halos and how small a mark may be: the marks stay where they are)
        readLook();
        version = -1;
        ctx.requestFrame();
      },
      refresh() {
        settings.marks.refresh();
        if (settings.links) settings.links.refresh();
        layOutAll();
        version = -1;
        // The ports may have changed too
        ctx.view.setDrawing({nodeSize: settings.marks.size});
        ctx.requestFrame();
      },
      has: node => !!node && named.has(node.id),
      /**
       * Whether the node's marks say what it is at a zoom of `scale` CSS pixels per layout unit:
       * its largest text that fades with the module's thresholds reaches fullPixels. The labels
       * module asks it, and names a node whose own texts are too small to read from here
       */
      reads: (node, scale) => !!node && named.has(node.id) && named.get(node.id).em * scale >= settings.fullPixels,
      /**
       * Where the node's name is (the text reads() goes by), for a label that takes its place
       * once it is too small to read: {x, y, t, width, height}. x and y are in scene units from
       * the node's middle, y up: the point of the text that stays put as the label grows; t is
       * how far along the label's width that point is (0 its left edge, 0.5 its middle); width
       * and height are the text's box. Null without one
       */
      nameAt(node) {
        let known = node && named.get(node.id);
        return known && known.em > 0 ? {x: known.x, y: known.y, t: known.t, width: known.width, height: known.height} : null;
      },
      at: (x, y) => markAt(x, y),
      /**
       * The zoom, in CSS pixels per layout unit, at which most of the text of the nodes' marks
       * shows whole: half of its characters or more are in texts that reach fullPixels there
       * (the names and rows, not a badge's digits). Texts with minPixels of their own are left
       * out (a detail for up close fades when its look says). 0 without texts. For fitLayout's
       * leastScale: a drawing that opens no smaller than its texts read
       */
      readableScale() {
        let laidOuts = [];
        ctx.graph.forEachNode(node => {
          let one = settings.marks.of(node);
          if (!one.error) laidOuts.push(one);
        });
        let em = mostTextSize(laidOuts);
        return em > 0 ? settings.fullPixels / em : 0;
      },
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
    // ...and its linkEnd: where a link ends among a node's marks, by the end's name
    ctx.provide('nodeEnd', (node, name) => settings.marks.end(node, name));
    ctx.requestFrame();
    return api;

    // The view draws the ports as the marks say
    function useMarks() {
      let marks = checkMarks(settings.marks);
      ctx.view.setDrawing({nodeSize: marks.size, nodeShape: marks.shape, nodeCorner: marks.corner});
      let colorOf = typeof pageColor === 'function' ? pageColor : () => pageColor;
      ctx.view.setNodeColor(node => {
        let own = marks.color(node);
        return own === undefined ? colorOf(node) : own;
      });
    }

    // Every node's and link's look runs when the module is used, so a look that fails throws
    // here and names its node or link, before anything is drawn
    function layOutAll() {
      ctx.graph.forEachNode(node => { settings.marks.of(node); });
      if (settings.links) ctx.graph.forEachLink(link => { settings.links.of(link); });
    }

    // The marks of a node or link (`look` is what nodeMarks() or linkMarks() returns). One that
    // came later, inside a frame, and whose look fails is drawn without marks, and its error goes
    // to the console once: the rest are drawn
    function laidOut(look, item) {
      try {
        return look.of(item);
      } catch (error) {
        reportOnce(error);
        return null;
      }
    }

    function drawSlots(frame, from, to, pass) {
      for (let s = from; s < to; ++s) {
        let slot = slots[s];
        shapes.draw(frame, null, pass, slot.shapes[0], slot.shapes[1]);
        pictures.draw(frame, pictureLook, pass, slot.pictures[0], slot.pictures[1]);
        fonts.forEach((font, key) => {
          let range = slot.glyphs.get(key);
          if (range) font.program.draw(frame, font.look, pass, range[0], range[1]);
        });
      }
    }

    function readLook() {
      let theme = themeValues(ctx.view.getTheme());
      let page = settings.background === null || settings.background === undefined ? null : readColor(settings.background, "markNodes' background");
      // (opaque: what a see-through mark is mixed with)
      background = (((page === null ? theme.labelHalo : page) >>> 8) * 256 + 255) >>> 0;
      let halo = settings.halo === false ? 0 :
        settings.halo !== null && settings.halo !== undefined ? readColor(settings.halo, "markNodes' halo") :
        page === null ? theme.labelHalo : ((page & 0xffffff00) | 0xe6) >>> 0;
      let ink = {
        least: [settings.minPixels, settings.fullPixels],
        darkInk: rgba(settings.dark),
        lightInk: rgba(settings.light),
        overInk: rgba(theme.text),
        overHalo: rgba(halo)
      };
      fonts.forEach(font => Object.assign(font.look, ink));
      Object.assign(pictureLook, ink, {least: [settings.pictureMinPixels, settings.pictureFullPixels]});
    }

    // Lays out every node (and link, with `links`), puts their marks in layers, and writes the
    // shapes and the glyphs
    function build(nodes, links) {
      let start = performance.now();
      version = nodes.version + ':' + (links ? links.version : -1);
      drawn = nodes;
      let count = nodes.nodes.length;
      let had = named.size;
      named.clear();
      laid = new Array(count);
      // Per layer, under the nodes, over them, and on the links: the shapes, pictures and texts
      // (by font). An item has its row, its mark, the color it stands in for (its node's or
      // link's) and, on a link, where it is there (`anchor`, see marks/anchor.js)
      let groups = [[], [], []];
      let reachX = 0, reachY = 0;
      for (let row = 0; row < count; ++row) {
        let node = nodes.nodes[row];
        if (!node) continue;
        let marks = laidOut(settings.marks, node);
        laid[row] = marks;
        if (!marks) continue;
        let [x0, y0, x1, y1] = marks.room;
        reachX = Math.max(reachX, -x0, x1);
        reachY = Math.max(reachY, -y0, y1);
        // (a port's stroke is drawn over the marks inside the port: see layOut())
        let drawnMarks = marks.port.stroke ? marks.marks.slice(0, marks.framed).concat(portStroke(marks.port), marks.marks.slice(marks.framed)) : marks.marks;
        let order = drawnOrder(marks, drawnMarks);
        let layer = [0, 0], last = [-1, -1];
        drawnMarks.forEach((mark, i) => {
          let g = i < marks.under ? 0 : 1;
          let rank = RANK[mark.type];
          if (rank < last[g]) layer[g] += 1;
          last[g] = rank;
          let list = groups[g];
          while (list.length <= layer[g]) list.push({shapes: [], pictures: [], texts: new Map()});
          let bucket = list[layer[g]];
          if (mark.type === 'shape') {
            // (a shape of no width or height shows nothing, not even its stroke)
            if (mark.width > 0 && mark.height > 0) bucket.shapes.push({row, mark, color: nodes.colors[row]});
          } else if (mark.type === 'text') {
            if (!mark.string) return;
            let key = mark.weight + ' ' + mark.font;
            if (!bucket.texts.has(key)) bucket.texts.set(key, []);
            let tone = toneOf(order, i < marks.under ? i : i + 1, mark.ink, nodes.colors[row]);
            if (tone === TONE.OVER && !mark.halo) tone = TONE.BARE;
            bucket.texts.get(key).push({row, mark, tone});
            let fades = mark.minPixels === null && mark.em > 0 ? mark.em : 0;
            let known = named.get(node.id);
            if (!known || fades > known.em) named.set(node.id, nameOf(mark, fades, marks.port));
          } else if (mark.source) {
            let tone = mark.tint === null && mark.color === null ? -1 : toneOf(order, i < marks.under ? i : i + 1, mark.tint, nodes.colors[row]);
            bucket.pictures.push({row, mark, entry: pictureAtlas.want(mark.source), tone});
          }
        });
      }
      let onLinks = links ? placeOnLinks(links, groups[2]) : 0;
      underSlots = groups[0].length;
      linkSlots = underSlots + groups[1].length;
      let layers = groups[0].concat(groups[1], groups[2]);
      slots = layers.map(() => ({shapes: [0, 0], pictures: [0, 0], glyphs: new Map()}));

      // Shapes: in their own color, or their node's; their strokes, dashes and sweeps
      let shapeCount = layers.reduce((sum, layer) => sum + layer.shapes.length, 0);
      let data = new Float32Array(shapeCount * SHAPE_STRIDE);
      let anchors = onLinks ? new Float32Array(shapeCount * ANCHOR_STRIDE) : null;
      let i = 0;
      layers.forEach((layer, s) => {
        slots[s].shapes = [i, layer.shapes.length];
        for (let {row, mark, color, anchor} of layer.shapes) {
          if (anchors) anchors.set(anchor || AT_NODE, i * ANCHOR_STRIDE);
          let o = i++ * SHAPE_STRIDE;
          let stroke = mark.stroke;
          data[o] = row;
          data[o + 1] = mark.x;
          data[o + 2] = mark.y;
          data[o + 3] = kindOf(mark.kind === 'disc' ? 'pill' : mark.kind, true);
          data[o + 4] = mark.width;
          data[o + 5] = mark.height;
          data[o + 6] = mark.radius;
          data[o + 7] = stroke ? stroke.width : 0;
          data.set(rgba(mark.color === null ? color : mark.color), o + 8);
          if (stroke) paintOf(stroke.color === null ? color : stroke.color, data, o + 12);
          writeFade(fadeOf(mark), data, o + 14);
          if (stroke && stroke.dash) {
            data[o + 16] = stroke.dash[0];
            data[o + 17] = stroke.dash[1];
          }
          data[o + 18] = mark.sweep ? mark.sweep[0] : 0;
          data[o + 19] = mark.sweep ? mark.sweep[1] : 360;
        }
      });
      shapes.update(data, shapeCount, anchors);

      // Texts: one batch of glyphs per font, in the order of the layers
      let byFont = new Map();
      layers.forEach((layer, s) => layer.texts.forEach((items, key) => {
        if (!byFont.has(key)) byFont.set(key, []);
        items.forEach(item => byFont.get(key).push({...item, slot: s}));
      }));
      let glyphs = 0;
      fonts.forEach((font, key) => {
        if (!byFont.has(key)) {
          font.program.update(new Float32Array(0), 0);
          font.look.count = 0;
        }
      });
      byFont.forEach(items => {
        glyphs += writeGlyphs(fontFor(items[0].mark), items, onLinks > 0);
      });

      // Pictures: placed when the atlas has them
      pictureItems = [];
      pictureAnchors = onLinks ? [] : null;
      layers.forEach((layer, s) => layer.pictures.forEach(item => pictureItems.push({...item, slot: s})));
      pictureAtlas.keep(new Set(pictureItems.map(item => item.entry)));
      reach = {x: reachX, y: reachY};
      stale = true;
      measurePictures();
      let texts = layers.reduce((sum, layer) => sum + Array.from(layer.texts.values()).reduce((n, list) => n + list.length, 0), 0);
      stats = {nodes: count, links: onLinks, shapes: shapeCount, texts, glyphs, pictures: pictureItems.length, layers: layers.length, ms: performance.now() - start};
      if (had || named.size) tellLabels();
    }

    // [from, full] CSS pixels a laid out mark fades in between: its own minPixels, or those of
    // the mark it fades with (its own, or this module's for its type) scaled to this mark's size.
    // Null: drawn at any size
    function fadeOf(mark) {
      let fading = mark.fadeWith;
      if (!fading) return mark.minPixels;
      let least = fading.minPixels || (fading.type === 'text' ? [settings.minPixels, settings.fullPixels] :
        fading.type === 'picture' ? [settings.pictureMinPixels, settings.pictureFullPixels] : null);
      return least && [least[0] * fading.scale, least[1] * fading.scale];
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

    // Places the marks of each link that has some into `layers`, as a node's are placed into
    // theirs. Returns how many links have marks
    function placeOnLinks(links, layers) {
      let marked = 0;
      let list = links.links;
      for (let k = 0; k < list.length; ++k) {
        let placed = laidOut(settings.links, list[k]);
        if (!placed || !placed.length) continue;
        marked += 1;
        let from = links.ends[2 * k], to = links.ends[2 * k + 1];
        let color = links.colors[k];
        for (let place of placed) {
          let anchor = new Float32Array(ANCHOR_STRIDE);
          anchor[0] = to;
          anchor[1] = place.at;
          anchor[2] = place.offset[0];
          anchor[3] = place.offset[1];
          if (links.places) anchor.set(links.places.subarray(4 * k, 4 * k + 4), 4);
          anchor.set(links.paths ? links.paths.subarray(4 * k, 4 * k + 4) : links.path, 8);
          anchor[12] = place.turn === 'readable' ? TURNS.readable : place.turn ? TURNS.along : TURNS.level;
          anchor[13] = place.clear ? 1 : 0;
          anchor[14] = SIDES[place.side];
          anchor[15] = place.straight ? 1 : 0;
          anchor.set(place.room, 16);
          let layer = 0, last = -1;
          place.marks.forEach((mark, i) => {
            let rank = RANK[mark.type];
            if (rank < last) layer += 1;
            last = rank;
            while (layers.length <= layer) layers.push({shapes: [], pictures: [], texts: new Map()});
            let bucket = layers[layer];
            if (mark.type === 'shape') {
              if (mark.width > 0 && mark.height > 0) bucket.shapes.push({row: from, mark, color, anchor});
            } else if (mark.type === 'text') {
              if (!mark.string) return;
              let key = mark.weight + ' ' + mark.font;
              if (!bucket.texts.has(key)) bucket.texts.set(key, []);
              let tone = toneOf(place.marks, i, mark.ink, color);
              if (tone === TONE.OVER && !mark.halo) tone = TONE.BARE;
              bucket.texts.get(key).push({row: from, mark, tone, anchor});
            } else if (mark.source) {
              let tone = mark.tint === null && mark.color === null ? -1 : toneOf(place.marks, i, mark.tint, color);
              bucket.pictures.push({row: from, mark, entry: pictureAtlas.want(mark.source), tone, anchor});
            }
          });
        }
      }
      return marked;
    }

    // Writes the glyphs of `items` (texts of one font, by layer), and where they are when some
    // marks are on links (`anchored`). Returns how many
    function writeGlyphs(font, items, anchored) {
      let parts = items.map(item => graphemes(item.mark.string));
      let total = parts.reduce((sum, list) => sum + list.length, 0);
      let data = new Float32Array(total * GLYPH_STRIDE);
      let anchors = anchored ? new Float32Array(total * ANCHOR_STRIDE) : null;
      let count = fill(font, items, parts, data, anchors);
      while (count < 0 && font.atlas.grow()) count = fill(font, items, parts, data, anchors);
      if (count < 0) count = fill(font, items, parts, data, anchors, true);
      font.program.update(data, count, anchors);
      font.look.count = count;
      font.look.atlas = font.atlas.texture;
      return count;
    }

    function fill(font, items, parts, data, anchors, partly) {
      let {atlas, measure} = font;
      let key = items[0].mark.weight + ' ' + items[0].mark.font;
      let count = 0, size = atlas.size;
      let ranges = new Map();
      for (let i = 0; i < items.length; ++i) {
        let {row, mark, tone, slot, anchor} = items[i];
        if (!ranges.has(slot)) ranges.set(slot, [count, 0]);
        let em = mark.em, texel = em / RASTER;
        let pen = mark.x - mark.width / 2;
        // Capitals stand in the middle of the text's box
        let baseline = mark.y - 0.5 * measure.capHeight * em;
        for (let part of parts[i]) {
          let glyph = atlas.glyph(part);
          if (!glyph && !partly) return -1;
          if (glyph && !glyph.blank) {
            if (anchors) anchors.set(anchor || AT_NODE, count * ANCHOR_STRIDE);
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
            if (mark.color !== null) paintOf(mark.color, data, o + 11);
            else data[o + 11] = data[o + 12] = 0;
            writeFade(fadeOf(mark), data, o + 13);
            count += 1;
          }
          pen += measure.advance(part) * em;
        }
        ranges.get(slot)[1] = count - ranges.get(slot)[0];
      }
      slots.forEach(slot => slot.glyphs.delete(key));
      ranges.forEach((range, slot) => slots[slot].glyphs.set(key, range));
      return count;
    }

    // The pictures as the atlas has them now
    function fillPictures() {
      stale = false;
      if (pictureData.length < pictureItems.length * PICTURE_STRIDE) pictureData = new Float32Array(pictureItems.length * PICTURE_STRIDE);
      let anchors = pictureAnchors ? new Float32Array(pictureItems.length * ANCHOR_STRIDE) : null;
      let count = 0;
      slots.forEach(slot => { slot.pictures = [0, 0]; });
      for (let {row, mark, entry, tone, slot, anchor} of pictureItems) {
        let quad = pictureAtlas.quadOf(entry);
        if (!quad) continue;
        let range = slots[slot].pictures;
        if (!range[1]) range[0] = count;
        range[1] += 1;
        // A picture keeps its proportions in its box
        let width = mark.width, height = mark.height;
        if (entry.aspect > 0) {
          if (entry.aspect > width / height) height = width / entry.aspect;
          else width = height * entry.aspect;
        }
        if (anchors) anchors.set(anchor || AT_NODE, count * ANCHOR_STRIDE);
        let o = count * PICTURE_STRIDE;
        pictureData[o] = row;
        pictureData[o + 1] = mark.x;
        pictureData[o + 2] = mark.y;
        pictureData[o + 3] = 0;
        pictureData[o + 4] = width * quad.grow[0];
        pictureData[o + 5] = height * quad.grow[1];
        pictureData.set(quad.uv, o + 6);
        pictureData[o + 10] = tone;
        if (mark.color !== null) paintOf(mark.color, pictureData, o + 11);
        else pictureData[o + 11] = pictureData[o + 12] = 0;
        writeFade(fadeOf(mark), pictureData, o + 13);
        count += 1;
      }
      pictures.update(pictureData, count, anchors);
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

    // The ink of the mark at `at` of `order` (a node's marks as drawn, the port among them): what
    // is drawn under its middle decides. The shapes there, from the top down to the first one
    // that is not see-through; see-through ones mix with what is under them. A picture of one
    // color is a shape of that color; over a picture of its own colors a mark is not over the
    // background (no halo), and what is under the picture decides
    function toneOf(order, at, ink, nodeColor) {
      if (ink === 'dark') return TONE.FIXED_DARK;
      if (ink === 'light') return TONE.FIXED_LIGHT;
      let mark = order[at];
      let over = [];
      let base = null, onPort = false, covered = false;
      for (let j = at - 1; j >= 0; --j) {
        let other = order[j];
        if (other.type === 'picture' && other.source && inBox(other, mark.x, mark.y)) {
          if (other.color === null || (other.color & 255) < 250) {
            covered = true;
            continue;
          }
          base = other.color >>> 0;
          break;
        }
        if (other.type !== 'shape' || !holds(other, mark.x, mark.y)) continue;
        let color = (other.color === null ? nodeColor : other.color) >>> 0;
        let alpha = color & 255;
        if (!alpha) continue;
        if (alpha >= 250) {
          base = color;
          onPort = other.port && !over.length;
          break;
        }
        over.push(color);
      }
      if (base === null) {
        // On the background, unless see-through shapes cover most of it
        let left = over.reduce((sum, color) => sum * (1 - (color & 255) / 255), 1);
        if (left > 0.5 && !covered) return TONE.OVER;
        base = background;
      }
      // The node's own fill: the ink follows it when the node is highlighted
      if (onPort) return lightOn(base) ? TONE.LIGHT : TONE.DARK;
      let mixed = toRGB(base);
      for (let k = over.length - 1; k >= 0; --k) {
        let a = (over[k] & 255) / 255, top = toRGB(over[k]);
        mixed = mixed.map((c, n) => c + (top[n] - c) * a);
      }
      return lightOn(((mixed[0] << 24) | (mixed[1] << 16) | (mixed[2] << 8) | 255) >>> 0) ? TONE.FIXED_LIGHT : TONE.FIXED_DARK;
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

function checkMarks(marks) {
  if (!marks || typeof marks.of !== 'function' || typeof marks.color !== 'function') {
    throw new Error('The marks module needs `marks`: what nodeMarks(look) returns');
  }
  return marks;
}

// (what nodeMarks() returns has a color(): marks of nodes given as marks of links)
function checkLinks(links) {
  if (links === null || links === undefined) return;
  if (typeof links.of !== 'function' || typeof links.refresh !== 'function' || typeof links.color === 'function') {
    throw new Error("The marks module's `links` is what linkMarks(look) returns");
  }
}

// A node's marks as they are drawn (`list`: its marks, a port's stroke among them), with its
// port among them (a shape at the middle)
function drawnOrder(marks, list) {
  let port = {type: 'shape', port: true, kind: marks.port.kind, x: 0, y: 0, width: marks.port.size[0], height: marks.port.size[1], radius: marks.port.radius, color: null};
  return list.slice(0, marks.under).concat(port, list.slice(marks.under));
}

// The stroke of a port, as a clear shape drawn over it
function portStroke(port) {
  return {type: 'shape', name: 'stroke of the port', kind: port.kind, x: 0, y: 0, width: port.size[0], height: port.size[1], radius: port.radius, color: 0, stroke: port.stroke, sweep: null, minPixels: null};
}

// A mark's [from, full] CSS pixels, or 0 0 for the program's own (a full of 0 means that)
// Where a node's name is, for a label that takes its place: the point of the text's box that
// stays put as the label grows (x, y from the node's middle, y up) and how far along the label's
// width that point is (t). The label grows from the name the way the name sits in its node: one
// flush with the node's left side grows to the right, a centred one both ways, so it stays over
// the node as far as it can.
function nameOf(mark, em, port) {
  let half = port.size[0] / 2;
  let left = mark.x - mark.width / 2 + half;
  let right = half - (mark.x + mark.width / 2);
  let t = left + right > 0 ? Math.min(1, Math.max(0, left / (left + right))) : 0.5;
  return {em, x: mark.x - mark.width / 2 + t * mark.width, y: mark.y, t, width: mark.width, height: mark.height};
}

function writeFade(fade, data, at) {
  data[at] = fade ? fade[0] : 0;
  data[at + 1] = fade ? Math.max(fade[1], 1e-3) : 0;
}

function inBox(mark, x, y) {
  return Math.abs(x - mark.x) <= mark.width / 2 && Math.abs(y - mark.y) <= mark.height / 2;
}

// Whether the outline of `shape` (a laid out shape mark) holds the point x, y
function holds(shape, x, y) {
  let kind = kindOf(shape.kind === 'disc' ? 'pill' : shape.kind, true);
  return shapeDistance(kind, x - shape.x, y - shape.y, shape.width / 2, shape.height / 2, shape.radius) <= 0;
}

function toRGB(color) {
  return [color >>> 24, (color >>> 16) & 255, (color >>> 8) & 255];
}

function lightOn(color) {
  let c = color >>> 0;
  return (0.299 * (c >>> 24) + 0.587 * ((c >>> 16) & 255) + 0.114 * ((c >>> 8) & 255)) / 255 < 0.55;
}

function rgba(color) {
  return new Float32Array([((color >>> 24) & 255) / 255, ((color >>> 16) & 255) / 255, ((color >>> 8) & 255) / 255, (color & 255) / 255]);
}
