// picture: one still frame of a graph, without WebGL or a page.
//
//   import {toSVG} from '.../modules/view/picture/index.js';
//   let svg = toSVG(graph, layout, {width: 1200, height: 800, style: {colorBy: 'team'}, labels: true});
//
// For a figure in a paper or a slide, a thumbnail made on a server, or a page whose browser has no
// WebGL. The picture follows the view's rules, so it looks like the view's drawing: colors,
// node sizes and link opacity as the style module sets them (modules/style.js), nodes that give
// way where they crowd (room.js), and labels ranked and placed as the labels module does
// (labels/). It has no highlights, no fog, and nothing moves.
//
// `createPicture(graph, layout, options)` returns what to draw, in pixels:
//
//   {width, height, background, theme, linkWidth, font,
//    links:  [{x1, y1, x2, y2, color, opacity, link, heads, width, dash, curve}],
//    nodes:  [{x, y, radius, color, opacity, node}],
//    names:  [{x, y, text, size, weight, color, node}],
//    labels: [{x, y, anchor, text, size, weight, color, halo, haloOpacity, haloWidth, node, box}]}
//
// Colors are '#rrggbb'. A node that has sides (its size is [width, height]) has `width`, `height`,
// `shape` and `corner` (the radius of its corners) instead of `radius`, and its name in `names`:
// centered at x, on the baseline y. A node that is not a disc, a pill, a box or an ellipse has
// `points` too, the corners of its outline: [x, y, x, y, ...]. A label's x, y is where its text starts ('start'), ends ('end') or is
// centered ('middle'), on the text's baseline; `box` is the room it takes. A link with arrow
// heads (`linkArrow`) runs from the border of one node to the border of the other, its line
// stops where a head begins, and `heads` has a triangle for each: [tip x, tip y, x, y, x, y]. `pictureToSVG(picture)`
// writes it as SVG, and `toSVG(graph, layout, options)` does both.
//
// `layout`: anything with `getNodePosition(id)` ({x, y, z}), or `node => position`.
//
// Options:
// - `width`, `height` (1200, 800): the picture's size in pixels.
// - `fit` (true): the whole drawing, scaled to the picture with `padding` (24) pixels around it.
//   false: as `project` puts it, and what falls outside the picture is left out.
// - `project`: `(x, y, z) => {x, y, scale}` or null: where a point of the layout is in pixels, and
//   how many pixels a unit of the layout is there. Default: the layout seen from above (x to the
//   right, y up). A view gives its camera: `(x, y, z) => view.toScreen(x, y, z)`.
// - `style`: options of the style module (`colorBy`, `palette`, `linkColors`, `color`,
//   `background`, `unit`, `ink`, `alpha`, `crossLinks`, `minSize`, `room`, `linkWidth`).
// - `nodeColor`, `linkColor` (0xRRGGBBAA or a function of the node or link), `nodeSize` (a
//   diameter in layout units or [width, height] for a box, or `node => one of these`, as the
//   view takes it): instead of the style's. `nodeShape` (a name or `node => name`: 'disc', 'pill', 'box', 'rect',
//   'ellipse', 'diamond', 'hexagon', 'triangle') and `nodeCorner` (0.25, how round a box's
//   corners are, or `node => that`), as in the view. `linkArrow` (true, 'to', 'from', 'both', or `link => one of
//   those`), `linkWidth` (the style's without it), `linkDash`, `linkArrowSize`, `linkGap` and
//   `linkPath` and `linkCorner`, as in the view too (a length in scene units is as many pixels as
//   a unit is in the link's middle; a link that bends has its inner control points in `curve`,
//   and an elbow its pieces in `route`).
// - `names` (true): the names in the boxes, as the names module writes them; or its options
//   (`text`, `font`, `weight`, `pad`, `line`, `dark`, `light`). false: boxes without names.
// - `background`: false leaves the picture see-through (the colors still suit the style's
//   background).
// - `labels` (false): true, or options of the labels module (`importance`, `max`, `tiers`,
//   `text`, `font`, `padding`, `spacing`, `gap`, `haloWidth`, `maxLength`, `area`).
// - `nodeLabel`: `node => text` (default: data.label, data.name, or the id).
// - `measure`: `(text, font) => width` in pixels, `font` as CSS ('600 16px system-ui'). Default:
//   an estimate from the characters; a page can measure with a canvas for a tighter fit.
// - `title`, `precision` (toSVG): the SVG's <title>, and the decimals of its coordinates (1).
import {colorsOf, sizeByLinks, linkCrowding, parseColor} from '../modules/style.js';
import {labelSettings, maxLabels, paddingFor, spacingFor} from '../labels/rules.js';
import {computeImportance, rankRows, tiersOf} from '../labels/importance.js';
import {placeLabels} from '../labels/place.js';
import {computeRooms} from '../room.js';
import {isBox} from '../positions.js';
import {measureFor, fitText, roomFor, FONT, WEIGHT} from '../names/text.js';
import {KINDS, kindOf, shapeName, cornerRadius, shapePoints} from '../shapes.js';
import {arrowOf, cutLink} from '../arrows.js';
import {linkLook, linkPaths, gapOf, pixelsOf, headPixels, ROUTES, MOST_THROUGH} from '../links.js';
import {THEMES, themeOf} from '../theme.js';
import {pictureToSVG} from './svg.js';
import {estimateWidth} from './measure.js';

export {pictureToSVG, estimateWidth};

const DEFAULTS = {
  width: 1200,
  height: 800,
  fit: true,
  padding: 24,
  project: null,
  style: null,
  nodeColor: undefined,
  linkColor: undefined,
  nodeSize: undefined,
  nodeCorner: 0.25,
  nodeShape: undefined,
  linkArrow: undefined,
  linkArrowSize: undefined,
  linkWidth: undefined,
  linkDash: null,
  linkGap: 0,
  linkPath: null,
  linkCorner: null,
  names: true,
  background: undefined,
  labels: false,
  nodeLabel: node => {
    let data = node.data;
    if (data && typeof data === 'object') {
      if (data.label !== undefined && data.label !== null) return String(data.label);
      if (data.name !== undefined && data.name !== null) return String(data.name);
    }
    return String(node.id);
  },
  measure: estimateWidth
};

// The style module's defaults that the picture reads (see modules/style.js)
const STYLE = {background: '#0e1624', unit: 1, alpha: [0.05 / 255, 0.5], minSize: 3.5, room: 0.7, linkWidth: 1};
// How many candidates (per label wanted) placement looks at, as the labels module
const LOOK_AT = 12;

/** The graph as SVG text. `options`: createPicture's and pictureToSVG's (`title`, `precision`) */
export function toSVG(graph, layout, options) {
  return pictureToSVG(createPicture(graph, layout, options), options);
}

/** What to draw, in pixels (see the top of this file) */
export function createPicture(graph, layout, options = {}) {
  let settings = Object.assign({}, DEFAULTS, options);
  let style = Object.assign({}, STYLE, settings.style);
  let width = +settings.width, height = +settings.height;
  if (!(width > 0) || !(height > 0)) throw new Error('A picture needs a width and a height above 0');
  let background = parseColor(String(style.background));
  if (!background) throw new Error('The picture needs a color for its background (`#rrggbb` where there is no page), and got: ' + style.background);
  style.background = background;
  let themeName = themeOf(background);
  let theme = THEMES[themeName];
  let colors = colorsOf(graph, style);

  let picture = {
    width, height,
    background: settings.background === false ? null : background,
    theme: themeName,
    linkWidth: style.linkWidth,
    font: null, nameFont: null,
    links: [], nodes: [], names: [], labels: []
  };

  // Nodes that have a position, in the graph's order
  let positionOf = typeof layout === 'function' ? layout : node => layout.getNodePosition(node.id);
  let nodes = [], rowOf = new Map(), places = [];
  let depth = false;
  graph.forEachNode(node => {
    let at = positionOf(node);
    if (!at || !Number.isFinite(at.x) || !Number.isFinite(at.y)) return;
    rowOf.set(node.id, nodes.length);
    nodes.push(node);
    places.push(at);
    if (at.z) depth = true;
  });
  let n = nodes.length;
  if (!n) return picture;

  // Where they are in the picture: x, y in pixels, and pixels per unit there (0: not in it)
  let project = settings.project || ((x, y) => ({x, y: -y, scale: 1}));
  let data = new Float64Array(n * 4);
  let px = new Float64Array(n), py = new Float64Array(n), scale = new Float64Array(n);
  // A projected point where fitTo() moved and scaled what was projected (the points links run
  // through follow the nodes)
  let fitted = (x, y) => [x, y];
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity, seen = 0;
  for (let i = 0; i < n; ++i) {
    let at = places[i], z = at.z || 0;
    data[4 * i] = at.x;
    data[4 * i + 1] = at.y;
    data[4 * i + 2] = z;
    let p = project(at.x, at.y, z);
    if (!p || !(p.scale > 0) || !Number.isFinite(p.x) || !Number.isFinite(p.y)) continue;
    px[i] = p.x;
    py[i] = p.y;
    scale[i] = p.scale;
    seen += 1;
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  if (!seen) return picture;

  let given = settings.nodeSize;
  let sizeOf = typeof given === 'function' ? given : given !== undefined && given !== null ? () => given : sizeByLinks(style.unit);
  let sizes = new Float32Array(n);
  // Width and height of the nodes that are boxes (null: every node is a disc)
  let boxes = null;
  let base = Infinity;
  for (let i = 0; i < n; ++i) {
    let own = sizeOf(nodes[i]);
    if (isBox(own)) {
      let w = +own[0], h = +own[1];
      if (!(w > 0) || !(h > 0)) continue;
      if (!boxes) boxes = new Float32Array(2 * n);
      boxes[2 * i] = w;
      boxes[2 * i + 1] = h;
      // Among discs a box counts as the circle around it
      sizes[i] = Math.hypot(w, h);
      continue;
    }
    let size = +own;
    sizes[i] = size > 0 ? size : 0;
    if (sizes[i] > 0 && sizes[i] < base) base = sizes[i];
  }
  if (!(base < Infinity)) base = 1;
  if (boxes) {
    // A box has its size in the layout's units: the drawing reaches as far as its boxes do
    for (let i = 0; i < n; ++i) {
      if (!(scale[i] > 0) || !(boxes[2 * i + 1] > 0)) continue;
      let rx = boxes[2 * i] * scale[i] / 2, ry = boxes[2 * i + 1] * scale[i] / 2;
      if (px[i] - rx < minX) minX = px[i] - rx;
      if (px[i] + rx > maxX) maxX = px[i] + rx;
      if (py[i] - ry < minY) minY = py[i] - ry;
      if (py[i] + ry > maxY) maxY = py[i] + ry;
    }
  }

  // In pixels: a disc's radius, or half a box's diagonal; and half the sides of the boxes
  let radius = new Float64Array(n);
  let halfWidth = boxes ? new Float64Array(n) : null, halfHeight = boxes ? new Float64Array(n) : null;
  // Rows of the boxes that have their name in them
  let named = new Set();
  if (settings.fit) {
    // Twice: the first pass finds how wide the discs are, the second makes room for them
    let padding = Math.max(0, +settings.padding || 0);
    let scaled = fitTo(padding, padding);
    measureDiscs();
    let overX = 0, overY = 0;
    for (let i = 0; i < n; ++i) {
      if (!(scale[i] > 0)) continue;
      // (the boxes are inside already: the drawing's box holds them)
      if (boxes && boxes[2 * i + 1] > 0) continue;
      overX = Math.max(overX, padding + radius[i] - px[i], px[i] + radius[i] - (width - padding));
      overY = Math.max(overY, padding + radius[i] - py[i], py[i] + radius[i] - (height - padding));
    }
    if (scaled && (overX > 0 || overY > 0)) {
      fitTo(padding + overX, padding + overY);
      measureDiscs();
    }
  } else {
    measureDiscs();
  }

  let inside = new Uint8Array(n);
  for (let i = 0; i < n; ++i) {
    if (!(scale[i] > 0)) continue;
    let r = radius[i];
    inside[i] = px[i] + r >= 0 && px[i] - r <= width && py[i] + r >= 0 && py[i] - r <= height ? 1 : 0;
  }

  addLinks();
  addNodes();
  if (settings.labels) addLabels();
  return picture;

  // Scales and moves what was projected so its box fits the picture, `padX` and `padY` pixels
  // from its edges. Returns false when there is nothing to scale (one point).
  function fitTo(padX, padY) {
    let w = maxX - minX, h = maxY - minY;
    let roomX = Math.max(1, width - 2 * padX), roomY = Math.max(1, height - 2 * padY);
    let f = w > 0 && h > 0 ? Math.min(roomX / w, roomY / h) : w > 0 ? roomX / w : h > 0 ? roomY / h : 1;
    let cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    let before = fitted;
    fitted = (x, y) => {
      let [a, b] = before(x, y);
      return [(a - cx) * f + width / 2, (b - cy) * f + height / 2];
    };
    for (let i = 0; i < n; ++i) {
      if (!(scale[i] > 0)) continue;
      px[i] = (px[i] - cx) * f + width / 2;
      py[i] = (py[i] - cy) * f + height / 2;
      scale[i] *= f;
    }
    minX = width / 2 - w * f / 2;
    maxX = width / 2 + w * f / 2;
    minY = height / 2 - h * f / 2;
    maxY = height / 2 + h * f / 2;
    return w > 0 || h > 0;
  }

  // Every node's radius in pixels: its size, at least `minSize` pixels (less where nodes crowd
  // the picture), and no wider than its room (see the style module and room.js)
  function measureDiscs() {
    let perNode = Math.max(maxX - minX, 1) * Math.max(maxY - minY, 1) / seen;
    let minPixels = style.minSize > 0 ? Math.min(style.minSize, Math.max(1, Math.sqrt(0.15 * perNode))) : 0;
    let diameter = new Float32Array(n), reach = new Float32Array(n), rooms = new Float32Array(n);
    let share = style.room;
    for (let i = 0; i < n; ++i) {
      if (!(scale[i] > 0)) continue;
      diameter[i] = Math.max(sizes[i], minPixels * Math.sqrt(Math.max(sizes[i] / base, 1)) / scale[i]);
      reach[i] = share > 0 ? diameter[i] / share : 0;
    }
    if (share > 0) computeRooms(data, n, sizes, reach, depth, rooms);
    for (let i = 0; i < n; ++i) {
      if (boxes && boxes[2 * i + 1] > 0) {
        // A box keeps its sides (at least the smallest size on each), where nodes crowd too
        halfWidth[i] = Math.max(boxes[2 * i] * scale[i], minPixels) / 2;
        halfHeight[i] = Math.max(boxes[2 * i + 1] * scale[i], minPixels) / 2;
        radius[i] = scale[i] > 0 ? Math.hypot(halfWidth[i], halfHeight[i]) : 0;
        continue;
      }
      let d = diameter[i];
      if (rooms[i] > 0) d = Math.min(d, rooms[i] * share);
      radius[i] = d * scale[i] / 2;
    }
  }

  function addLinks() {
    let from = [], to = [], links = [];
    graph.forEachLink(link => {
      let a = rowOf.get(link.fromId), b = rowOf.get(link.toId);
      if (a === undefined || b === undefined || !(scale[a] > 0) || !(scale[b] > 0)) return;
      from.push(a);
      to.push(b);
      links.push(link);
    });
    if (!links.length) return;
    let colorOf = settings.linkColor;
    if (colorOf === undefined) {
      // As much ink as the style module gives links where they crowd
      let pos = new Float64Array(2 * n);
      for (let i = 0; i < n; ++i) {
        pos[2 * i] = px[i];
        pos[2 * i + 1] = py[i];
      }
      let rect = {min_x: minX, max_x: maxX, min_y: minY, max_y: maxY};
      let crowded = linkCrowding(pos, 2, {n: links.length, from, to}, rect, 1, style.linkWidth);
      let [low, high] = style.alpha;
      let ink = style.ink !== undefined ? style.ink : theme.linkInk;
      let alpha = crowded > 0 ? Math.min(high, Math.max(low, ink / crowded)) : high;
      colorOf = colors.linkColor(alpha);
    }
    let colorFn = typeof colorOf === 'function' ? colorOf : () => colorOf;
    let arrow = arrowOf(settings.linkArrow);
    // Widths, dashes and heads as the view draws them (links.js): a scene unit is as many pixels
    // as it is in the middle of the link
    let look = linkLook({linkWidth: settings.linkWidth === undefined ? style.linkWidth : settings.linkWidth, linkArrowSize: settings.linkArrowSize, linkDash: settings.linkDash});
    let gap = gapOf(settings.linkGap);
    let paths = linkPaths(settings.linkPath, settings.linkCorner);
    let own = new Float32Array(4), bend = new Float32Array(4);
    for (let i = 0; i < links.length; ++i) {
      let a = from[i], b = to[i];
      let path = paths.constant || (paths.of(links[i], bend, 0), bend);
      // (a link to its own node is drawn only along a route, which goes out and comes back)
      if (a === b && !(path[0] === ROUTES.through && path[3] > 0)) continue;
      let x1 = px[a], y1 = py[a], x2 = px[b], y2 = py[b];
      if (Math.max(x1, x2) < 0 || Math.min(x1, x2) > width || Math.max(y1, y2) < 0 || Math.min(y1, y2) > height) continue;
      let color = colorFn(links[i]) >>> 0;
      if (!(color & 0xff)) continue;
      let values = look.constant || (look.of(links[i], own, 0), own);
      let unit = (scale[a] + scale[b]) / 2;
      let lineWidth = pixelsOf(values[0], unit);
      let item = {x1, y1, x2, y2, color: hexOf(color), opacity: (color & 0xff) / 255, link: links[i], width: lineWidth};
      if (values[2]) item.dash = [pixelsOf(values[2], unit), pixelsOf(values[3], unit)];
      let code = arrow ? arrow(links[i]) : 0;
      // From border to border, and nothing when the two nodes leave no room between them
      let through = path[0] === ROUTES.through ? throughOf(paths.through, path[2], path[3], unit) : null;
      if (through && !through.every(Boolean)) continue;
      let cut = cutLink(outlineOf(a), outlineOf(b), code, headPixels(values[1], lineWidth, unit), lineWidth, pixelsOf(gap, unit), path, pixelsOf(path[1], unit), through);
      if (!cut) continue;
      Object.assign(item, cut);
      picture.links.push(item);
    }
  }

  // The points a link runs through (`count` from `first` of `list`: x, y, z and the radius of the
  // corner there, scene units or -1, each), where they are in the picture with that radius in
  // pixels (`unit` a scene unit; -1: the link's), null where one is not in it
  function throughOf(list, first, count, unit) {
    let points = [];
    for (let k = 0; k < Math.min(count, MOST_THROUGH); ++k) {
      let at = 4 * (first + k);
      let p = project(list[at], list[at + 1], list[at + 2]);
      if (!p || !(p.scale > 0) || !Number.isFinite(p.x) || !Number.isFinite(p.y)) points.push(null);
      else points.push(fitted(p.x, p.y).concat(list[at + 3] >= 0 ? list[at + 3] * unit : -1));
    }
    return points;
  }

  // How round a box's corners are, a share of its shorter side
  function cornerOf(node) {
    return typeof settings.nodeCorner === 'function' ? settings.nodeCorner(node) : settings.nodeCorner;
  }

  // A node as a link that points at it sees it: its middle, its shape and half its sides
  function outlineOf(i) {
    let sided = !!boxes && boxes[2 * i + 1] > 0;
    let shape = settings.nodeShape;
    let name = typeof shape === 'function' ? shape(nodes[i]) : shape || undefined;
    return {
      x: px[i], y: py[i], kind: kindOf(name, sided), corner: cornerOf(nodes[i]),
      hx: sided ? halfWidth[i] : radius[i], hy: sided ? halfHeight[i] : radius[i]
    };
  }

  function addNodes() {
    let colorOf = settings.nodeColor !== undefined ? settings.nodeColor : colors.nodeColor;
    let colorFn = typeof colorOf === 'function' ? colorOf : () => colorOf;
    // With depth, what is nearer (a bigger scale) is drawn later, over what is farther
    let order = [];
    for (let i = 0; i < n; ++i) if (inside[i] && radius[i] > 0) order.push(i);
    if (depth) order.sort((a, b) => scale[a] - scale[b] || a - b);
    let shape = settings.nodeShape;
    let shapeOf = typeof shape === 'function' ? shape : shape ? () => shape : null;
    let names = settings.names === false ? null : Object.assign({font: FONT, weight: WEIGHT, dark: 0x0e1624ff, light: 0xffffffff},
      settings.names === true ? null : settings.names);
    let measure = names ? measureFor(names.font, names.weight) : null;
    order.forEach(i => {
      let color = colorFn(nodes[i]) >>> 0;
      if (!(color & 0xff)) return;
      let sided = !!boxes && boxes[2 * i + 1] > 0;
      let kind = kindOf(shapeOf ? shapeOf(nodes[i]) : undefined, sided);
      if (!sided) {
        let dot = {x: px[i], y: py[i], radius: radius[i], color: hexOf(color), opacity: (color & 0xff) / 255, node: nodes[i]};
        // A dot that is not a disc: its outline in the square around it
        if (kind !== KINDS.disc) outline(dot, kind, radius[i], radius[i], cornerOf(nodes[i]));
        picture.nodes.push(dot);
        return;
      }
      let w = 2 * halfWidth[i], h = 2 * halfHeight[i];
      let item = {x: px[i], y: py[i], width: w, height: h, corner: 0, color: hexOf(color), opacity: (color & 0xff) / 255, node: nodes[i]};
      outline(item, kind, w / 2, h / 2, cornerOf(nodes[i]));
      picture.nodes.push(item);
      if (!names) return;
      let text = names.text ? names.text(nodes[i]) : settings.nodeLabel(nodes[i]);
      if (text === undefined || text === null || text === '') return;
      let room = roomFor(kind, w, h);
      let fit = fitText(String(text), room.width, room.height, measure, names);
      if (!(fit.letters > 0)) return;
      let luminance = (0.299 * (color >>> 24) + 0.587 * ((color >>> 16) & 255) + 0.114 * ((color >>> 8) & 255)) / 255;
      picture.nameFont = names.font;
      named.add(i);
      picture.names.push({
        // Capitals stand in the middle of the name's room (y runs down here)
        x: px[i], y: py[i] - room.lift + 0.5 * measure.capHeight * fit.letters,
        text: String(text), size: fit.letters, weight: names.weight,
        color: hexOf((luminance < 0.55 ? names.light : names.dark) >>> 0), node: nodes[i]
      });
    });
  }

  function addLabels() {
    let look = labelSettings(settings.labels === true ? {} : settings.labels);
    let textOf = node => {
      let text = look.text ? look.text(node) : settings.nodeLabel(node);
      if (text === undefined || text === null || text === '') return '';
      text = String(text);
      return text.length > look.maxLength ? text.slice(0, look.maxLength - 1) + '…' : text;
    };
    let scores = computeImportance(graph, id => (rowOf.has(id) ? rowOf.get(id) : -1), n, look.importance);
    let order = rankRows(scores);
    let tier = tiersOf(order, scores, look.tiers, graph.getNodesCount());
    let screen = {width, height, onScreen: inside};
    let max = maxLabels(look, screen);
    let halo = look.haloWidth;
    let candidates = [], texts = new Map();
    for (let i = 0, looked = 0; i < order.length && looked < max * LOOK_AT; ++i) {
      let row = order[i];
      if (!inside[row]) continue;
      looked += 1;
      // Its name is in its box
      if (named.has(row)) continue;
      let text = textOf(nodes[row]);
      if (!text) continue;
      let t = look.tiers[tier[row]] || look.tiers[look.tiers.length - 1];
      let textWidth = settings.measure(text, `${t.weight} ${t.size}px ${look.font}`);
      texts.set(row, {text, tier: t});
      candidates.push({
        row, x: px[row], y: py[row], radius: radius[row],
        width: Math.ceil(textWidth + 2 * halo + 2), height: Math.ceil(t.size * 1.3 + 2 * halo),
        anchor: null, forced: false
      });
    }
    let placed = placeLabels(candidates, {
      width, height, gap: look.gap, padding: paddingFor(look.padding, screen), max,
      spacing: spacingFor(look.spacing, screen, max)
    });
    // The style module's labels: the theme's text on a part-see-through halo of the background
    let ink = look.color !== undefined ? look.color >>> 0 : theme.text;
    let haloColor = look.halo !== undefined ? look.halo >>> 0 : ((parseInt(background.slice(1), 16) << 8) | 0xb3) >>> 0;
    picture.font = look.font;
    placed.forEach(box => {
      let {text, tier: t} = texts.get(box.row);
      // The text's baseline, in the middle of the box
      let y = box.y + box.height / 2 + t.size * 0.35;
      let anchor = box.anchor === 'right' ? 'start' : box.anchor === 'left' ? 'end' : 'middle';
      let x = anchor === 'start' ? box.x + halo + 1 : anchor === 'end' ? box.x + box.width - halo - 1 : box.x + box.width / 2;
      picture.labels.push({
        x, y, anchor, text, size: t.size, weight: t.weight,
        // A dimmer tone mixes the text toward the halo, as the labels' shader does
        color: mix(haloColor, ink, t.tone === undefined ? 1 : t.tone),
        halo: hexOf(haloColor), haloOpacity: (haloColor & 0xff) / 255, haloWidth: halo,
        node: nodes[box.row],
        box: {x: box.x, y: box.y, width: box.width, height: box.height}
      });
    });
  }
}

// '#rrggbb' of 0xRRGGBBAA
function hexOf(color) {
  return '#' + (color >>> 8).toString(16).padStart(6, '0');
}

// '#rrggbb' between two 0xRRGGBBAA colors: `a` at 0, `b` at 1
function mix(a, b, t) {
  let channel = shift => {
    let from = (a >>> shift) & 255, to = (b >>> shift) & 255;
    return Math.round(from + (to - from) * t).toString(16).padStart(2, '0');
  };
  return '#' + channel(24) + channel(16) + channel(8);
}

// What a picture needs to draw a node of `kind` with half sides `hx`, `hy`: its shape's name,
// the radius of its corners, and the corners of a shape that is drawn as a polygon
function outline(item, kind, hx, hy, corner) {
  item.shape = shapeName(kind, item.width !== undefined);
  item.corner = cornerRadius(kind, hx, hy, corner);
  let points = shapePoints(kind, item.x, item.y, hx, hy);
  if (points) item.points = points;
}
