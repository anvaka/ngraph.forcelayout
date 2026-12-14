// Where the view keeps what it draws. Node `i` of the drawing is body `i` of the layout (row `i`
// of `simulator.store`), so positions go to the GPU in one pass over `store.pos`, and an edge is
// just the two rows it joins.

import {kindOf} from './shapes.js';

// Positions live in a float texture this many texels wide (a power of two, so the shaders can
// turn a row number into texture coordinates exactly); it grows by rows.
export const TEXTURE_WIDTH = 2048;

/** Texture rows needed for `count` nodes (at least one, so an empty graph still has a texture) */
export function textureRows(count) {
  return Math.max(1, Math.ceil(count / TEXTURE_WIDTH));
}

/**
 * Copies the first three axes of `n` bodies from `pos` (`D` numbers per body, as in
 * `simulator.store.pos`) into `out`, four floats per node: x, y, z (0 when D < 3), and a fourth
 * it doesn't touch (the view keeps node flags there). Axes after the third are not drawn.
 */
export function packPositions(pos, D, n, out) {
  let i, j, o;
  if (D === 2) {
    for (i = 0, j = 0, o = 0; i < n; ++i, j += 2, o += 4) {
      out[o] = pos[j];
      out[o + 1] = pos[j + 1];
      out[o + 2] = 0;
    }
  } else if (D === 3) {
    for (i = 0, j = 0, o = 0; i < n; ++i, j += 3, o += 4) {
      out[o] = pos[j];
      out[o + 1] = pos[j + 1];
      out[o + 2] = pos[j + 2];
    }
  } else {
    let axes = Math.min(D, 3);
    for (i = 0, j = 0, o = 0; i < n; ++i, j += D, o += 4) {
      for (let k = 0; k < 3; ++k) out[o + k] = k < axes ? pos[j + k] : 0;
    }
  }
  return out;
}

/**
 * Node colors, sizes and shapes in body order. `color(node)`, `size(node)` and `shape(node)`
 * give each node's values; a color of 0 (or none) means `defaultColor`. A size is a number, the
 * diameter of a dot, or `[width, height]`, the sides of the box a node takes. A shape is one of
 * the names in shapes.js; without one a number is a disc and a pair is a box.
 *
 * Returns {colors: Uint32Array, sizes: Float32Array, shapes: Float32Array, kinds: Float32Array,
 * corners: Float32Array, nodes, maxSize, boxed, extent} with one entry per body: `nodes[row]`
 * is the graph's node of that row. `shapes` has two numbers per row: a dot's diameter and 0, or
 * a box's width and height. `kinds[row]` is the outline drawn there (KINDS of shapes.js), and
 * `corners[row]` the radius of a box's corners as a share of its shorter side (`corner`: a
 * number or `node => number`, as the view's `nodeCorner`). `sizes[row]` is the
 * diameter of the circle that holds the node (a dot's own, a box's diagonal), `maxSize` the
 * largest of them, `boxed` how many nodes have a width and a height, `cornered` how many dots
 * are not discs, and `extent` the largest half width and half height of any node.
 */
export function collectNodes(graph, layout, color, size, defaultColor, shape, corner = 0.25) {
  let count = layout.simulator.store.n;
  let cornerOf = typeof corner === 'function' ? corner : () => corner;
  let corners = new Float32Array(count);
  let colors = new Uint32Array(count);
  let sizes = new Float32Array(count);
  let shapes = new Float32Array(2 * count);
  let kinds = new Float32Array(count);
  let nodes = new Array(count);
  let maxSize = 0, boxed = 0, cornered = 0, extentX = 0, extentY = 0;
  graph.forEachNode(node => {
    let row = layout.getBody(node.id).index;
    colors[row] = (color && color(node)) || defaultColor;
    let own = size(node);
    let width, height;
    kinds[row] = kindOf(shape ? shape(node) : undefined, isBox(own));
    corners[row] = Math.min(Math.max(+cornerOf(node) || 0, 0), 0.5);
    if (isBox(own)) {
      width = Math.max(+own[0] || 0, 0);
      height = Math.max(+own[1] || 0, 0);
      shapes[2 * row] = width;
      shapes[2 * row + 1] = height;
      sizes[row] = Math.hypot(width, height);
      // A box with no height is not drawn, and is no disc either
      if (height > 0) boxed += 1;
      else shapes[2 * row] = 0;
    } else {
      width = height = Math.max(+own || 0, 0);
      shapes[2 * row] = width;
      sizes[row] = width;
      // A dot that is not a disc has a way up too
      if (kinds[row] > 0 && width > 0) cornered += 1;
    }
    nodes[row] = node;
    if (sizes[row] > maxSize) maxSize = sizes[row];
    if (width > 2 * extentX) extentX = width / 2;
    if (height > 2 * extentY) extentY = height / 2;
  });
  return {colors, sizes, shapes, kinds, corners, nodes, maxSize, boxed, cornered, extent: {x: extentX, y: extentY}};
}

/** Whether a node's size is a box, `[width, height]`, and not the diameter of a dot */
export function isBox(size) {
  return Array.isArray(size) || (ArrayBuffer.isView(size) && size.length >= 2);
}

/**
 * The rows each link joins, two floats per link in the order of `graph.forEachLink()`, and the
 * link colors. `color(link)` gives a link's color; 0 (or none) means `defaultColor`. With
 * `arrow(link)` (a number of ARROWS, see arrows.js) also `arrows`, a float per link, and
 * `heads`: which ends any link has a head at (bit 1: where links point, bit 2: where they start).
 * With `look(link, out, at)` (see links.js) also `looks`, four floats per link. With
 * `end(link, places, at)` (index.js) also `places`: where each end of a link is, four floats per
 * link. With `path(link, out, at)` (linkPaths() of links.js) also `paths`, four floats per link.
 * `links`: the links in that order.
 */
export function collectEdges(graph, layout, color, defaultColor, arrow, look, end, path) {
  let count = graph.getLinksCount();
  let ends = new Float32Array(count * 2);
  let colors = new Uint32Array(count);
  let arrows = arrow ? new Float32Array(count) : null;
  let looks = look ? new Float32Array(count * 4) : null;
  let places = end ? new Float32Array(count * 4) : null;
  let paths = path ? new Float32Array(count * 4) : null;
  let links = new Array(count);
  let heads = 0;
  let k = 0;
  graph.forEachLink(link => {
    links[k] = link;
    ends[2 * k] = layout.getBody(link.fromId).index;
    ends[2 * k + 1] = layout.getBody(link.toId).index;
    colors[k] = (color && color(link)) || defaultColor;
    if (arrows) {
      arrows[k] = arrow(link);
      heads |= arrows[k];
    }
    if (looks) look(link, looks, 4 * k);
    if (places) end(link, places, 4 * k);
    if (paths) path(link, paths, 4 * k);
    k += 1;
  });
  // Links can be fewer than getLinksCount() says while a graph change is in flight
  return {
    ends: ends.subarray(0, 2 * k), colors: colors.subarray(0, k), arrows: arrows && arrows.subarray(0, k),
    looks: looks && looks.subarray(0, 4 * k), places: places && places.subarray(0, 4 * k), paths: paths && paths.subarray(0, 4 * k), heads, count: k,
    links: k < count ? links.slice(0, k) : links
  };
}
