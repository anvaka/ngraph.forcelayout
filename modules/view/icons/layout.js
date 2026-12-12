// What the icons module (modules/icons.js) works out without a page or WebGL: what a source is,
// how many texels an icon gets, where it is in the atlas, and how large it is in its node.

/** Transparent texels around an icon in its cell: the icon's edge is smooth, and no neighbour shows */
export const MARGIN = 1;
/** The smallest cell: when there are more icons than fit at this size, the last ones are left out */
export const SMALLEST = 16;

/** The power of two at or above `value` */
export function powerOfTwo(value) {
  let power = 1;
  while (power < value) power *= 2;
  return power;
}

/**
 * What a source of an icon is: 'svg' (the markup of one), 'url' (of any image the browser
 * reads; a data: URL too), 'image' (an image, a canvas or a bitmap that is drawn as it is),
 * 'draw' (a function that draws the icon), or null for no icon.
 */
export function sourceKind(source) {
  if (typeof source === 'string') {
    let text = source.trim();
    if (!text) return null;
    return text[0] === '<' ? 'svg' : 'url';
  }
  if (typeof source === 'function') return 'draw';
  return source && typeof source === 'object' ? 'image' : null;
}

/**
 * The markup of an SVG as a browser needs it to draw it as an image: its root names the SVG
 * namespace (markup copied out of a page has none, and then nothing loads) and has a width and a
 * height (Firefox draws nothing without them). They come from its viewBox, or are 100.
 */
export function sizedSvg(text) {
  let open = /<svg\b[^>]*>/i.exec(text);
  if (!open) return text;
  let tag = open[0];
  let add = '';
  if (!/\sxmlns\s*=/.test(tag)) add += ' xmlns="http://www.w3.org/2000/svg"';
  let box = /\sviewBox\s*=\s*["']([^"']*)["']/i.exec(tag);
  let numbers = box ? box[1].trim().split(/[\s,]+/).map(Number) : [];
  let width = numbers[2] > 0 ? numbers[2] : 100, height = numbers[3] > 0 ? numbers[3] : 100;
  if (!/\swidth\s*=/.test(tag)) add += ` width="${width}"`;
  if (!/\sheight\s*=/.test(tag)) add += ` height="${height}"`;
  if (!add) return text;
  let at = open.index + 4;
  return text.slice(0, at) + add + text.slice(at);
}

/**
 * An atlas for `count` icons, each in a square cell: {cell, columns, rows, width, height,
 * capacity}, in texels. `wanted` is the side of a cell that would show the icons sharply; it is
 * halved (down to SMALLEST) until all fit in a texture of `limit` by `limit`. Every number is a
 * power of two, so no level of the texture's mipmaps mixes two cells.
 */
export function planAtlas(count, wanted, limit) {
  let needed = Math.max(count, 1);
  let cell = Math.min(powerOfTwo(Math.max(wanted, SMALLEST)), limit);
  while (cell > SMALLEST && needed > (limit / cell) * (limit / cell)) cell /= 2;
  let across = limit / cell;
  let columns = Math.min(powerOfTwo(Math.ceil(Math.sqrt(needed))), across);
  let rows = Math.min(powerOfTwo(Math.ceil(needed / columns)), across);
  return {cell, columns, rows, width: columns * cell, height: rows * cell, capacity: columns * rows};
}

/** The cell whose icons are sharp when they show `pixels` CSS pixels long, between `least` and `most` */
export function cellFor(pixels, ratio, least, most) {
  // (an icon may be drawn a quarter larger than its image before it is drawn again)
  let cell = powerOfTwo(Math.ceil(pixels * ratio / 1.25));
  return Math.min(Math.max(cell, least), Math.max(least, most));
}

/**
 * Where icon number `index` of `plan` is: {cellX, cellY} the corner of its cell in the texture,
 * {left, top, width, height} the icon in its cell, as wide as `aspect` (width / height) says,
 * `uv` ([left, top, right, bottom] of the texture, 0 to 1) the icon with its margin, and `grow`
 * ([x, y]) how much larger than the icon that is.
 */
export function cellOf(plan, index, aspect) {
  let room = plan.cell - 2 * MARGIN;
  let ratio = aspect > 0 && Number.isFinite(aspect) ? aspect : 1;
  let width = ratio >= 1 ? room : Math.max(1, Math.round(room * ratio));
  let height = ratio >= 1 ? Math.max(1, Math.round(room / ratio)) : room;
  let left = Math.floor((plan.cell - width) / 2), top = Math.floor((plan.cell - height) / 2);
  let cellX = (index % plan.columns) * plan.cell, cellY = Math.floor(index / plan.columns) * plan.cell;
  let x = cellX + left, y = cellY + top;
  return {
    cellX, cellY, left, top, width, height,
    uv: [(x - MARGIN) / plan.width, (y - MARGIN) / plan.height, (x + width + MARGIN) / plan.width, (y + height + MARGIN) / plan.height],
    grow: [(width + 2 * MARGIN) / width, (height + 2 * MARGIN) / height]
  };
}

// The largest upright rectangle in the middle of each outline (KINDS of shapes.js), as shares of
// the node's width and height, and how far above the node's middle it stands (a share of the
// height). A box keeps its round corners free.
const ROOM = [
  null,               // disc, pill: see iconRoom()
  [0.86, 0.86, 0],    // box
  [1, 1, 0],          // rect
  [Math.SQRT1_2, Math.SQRT1_2, 0], // ellipse
  [0.5, 0.5, 0],      // diamond
  [0.65, 0.7, 0],     // hexagon
  [0.5, 0.5, -0.25]   // triangle: on its base
];

/**
 * The room an icon has in a node of `kind` that is `width` by `height` (a dot: its diameter and
 * 0): {width, height, lift}, in the node's units.
 */
export function iconRoom(kind, width, height) {
  let dot = !(height > 0);
  let w = width, h = dot ? width : height;
  let room = ROOM[kind];
  if (room) return {width: w * room[0], height: h * room[1], lift: h * room[2]};
  // A disc, or a pill (a disc at each end): what its round ends leave
  let ends = Math.min(w, h) * (1 - Math.SQRT1_2);
  return {width: w - ends, height: h - ends, lift: 0};
}

/**
 * How an icon as wide as `aspect` (width / height) goes into a node: as large as its room
 * allows, times `size`. Returns {width, height, lift} as shares of the node's width and height
 * (the node shader gives a dot its diameter for both), or null when there is nothing to draw.
 */
export function placeIcon(kind, width, height, aspect, size) {
  let dot = !(height > 0);
  let sideX = width, sideY = dot ? width : height;
  if (!(sideX > 0) || !(sideY > 0)) return null;
  let room = iconRoom(kind, width, height);
  let ratio = aspect > 0 && Number.isFinite(aspect) ? aspect : 1;
  let high = Math.min(room.width / ratio, room.height) * size;
  if (!(high > 0)) return null;
  return {width: high * ratio / sideX, height: high / sideY, lift: room.lift / sideY};
}
