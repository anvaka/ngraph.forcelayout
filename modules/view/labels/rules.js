// The labels module's options and the rules that turn them into numbers: how many labels a canvas
// takes, and how far apart they keep. Shared by the module (modules/labels.js) and by pictures
// drawn without it (picture/).

const DEFAULTS = {
  importance: 'degree',
  max: 0,
  // Text sizes by rank: a tier holds the nodes ranked below `count` (and below `share` of all
  // nodes), so a big graph has as few big labels as a small one. `tone` is the text's brightness:
  // the small labels recede and the big ones read first, as on a map.
  tiers: [
    {count: 20, share: 0.05, min: 3, size: 16, weight: 600, tone: 1},
    {count: 200, share: 0.3, min: 10, size: 13, weight: 500, tone: 0.85},
    {share: 1, min: 0, size: 12, weight: 400, tone: 0.75}
  ],
  // How far apart the nodes of two labels must be ({x, y} CSS pixels, an ellipse), for a sparser,
  // more even spread than padding gives. Off by default
  spacing: 'auto',
  // One label per this many square CSS pixels of canvas at most (20 to 150): about as many at
  // every zoom, so zooming in brings other names, not more of them
  area: 14000,
  // Pixels kept free around each label: room to breathe, so dense parts aren't a wall of text
  padding: 'auto',
  font: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  color: undefined,
  halo: undefined,
  haloWidth: 2,
  gap: 3,
  // Nodes at least this many CSS pixels wide on the screen are kept clear of the labels of
  // other nodes: what is that large is looked at (a picture, a name in a box). 0: labels go
  // over nodes of any size
  clear: 0,
  // A node wider than this many CSS pixels gets no label: it is large enough to say what it is
  // itself, with a caption in its picture. 0: every node may have one
  upTo: 0,
  // A node narrower than this many CSS pixels gets no label: where nodes have sizes that mean
  // something, the names of the small ones come as the camera comes closer. 0: any size
  from: 0,
  every: 250,
  fade: 300,
  maxLength: 40
};

/** Pixels kept free around each label. 'auto': 8 on a desktop, less on a small screen (4 at the least) */
export function paddingFor(padding, screen) {
  if (padding !== 'auto') return padding;
  return Math.round(Math.min(8, Math.max(4, Math.min(screen.width, screen.height) / 110)));
}

// 'auto': labels spread out in proportion to how many nodes each one stands for. Where a label
// stands for a handful of nodes (London, Mammals), they pack as they fit; where it stands for
// hundreds (a 74k-node graph at fit), the nodes of two labels keep up to {x: 90, y: 36} pixels
// apart, so the picture shows the drawing with a few names over it, not a carpet of names.
export function spacingFor(spacing, screen, max) {
  if (spacing !== 'auto') return spacing;
  let on = 0;
  for (let i = 0; i < screen.onScreen.length; ++i) on += screen.onScreen[i];
  let perLabel = on / Math.max(1, max);
  // 0 up to 20 nodes a label, 1 from 200
  let f = Math.min(1, Math.max(0, Math.log10(Math.max(perLabel, 1)) - 1.3));
  // ...and with the screen: a phone's names are fewer already
  f *= Math.min(1, Math.min(screen.width, screen.height) / 700);
  return f > 0 ? {x: 90 * f, y: 36 * f} : null;
}

/** Labels at most on a canvas of `screen`'s size: `max`, or one per `area` pixels (30 to 150) */
export function maxLabels(settings, screen) {
  return settings.max || Math.round(Math.min(150, Math.max(30, screen.width * screen.height / settings.area)));
}

/** The labels module's options with its defaults; every tier complete */
export function labelSettings(options = {}) {
  let settings = Object.assign({}, DEFAULTS, options);
  settings.tiers = (options.tiers || DEFAULTS.tiers).map(t => Object.assign({share: 1, min: 0, size: 12, weight: 400, tone: 1}, t));
  return settings;
}

const sides = [0, 0];
/**
 * The width and height of the node in `row` on the screen, in CSS pixels (an array that the
 * next call fills again). `screen`: the view's screenPositions(); `shapes`: the view's (two
 * numbers a node: the sides of a box, or a diameter and 0).
 */
export function sidesOn(screen, shapes, row) {
  let size = screen.sizes ? screen.sizes[row] : 0;
  let scale = size > 0 ? 2 * screen.radius[row] / size : 0;
  let width = shapes[2 * row] || 0, height = shapes[2 * row + 1] || 0;
  sides[0] = width * scale;
  sides[1] = (height > 0 ? height : width) * scale;
  return sides;
}

/**
 * The nodes that are at least `least` pixels wide or high and show on the canvas: x, y, width
 * and height of each in one flat list, a pixel inside its border (a node's own label touches it).
 */
export function largeNodes(screen, shapes, least) {
  let list = [];
  for (let row = 0; row < screen.x.length; ++row) {
    if (!(screen.radius[row] * 2 >= least)) continue;
    let [width, height] = sidesOn(screen, shapes, row);
    if (Math.max(width, height) < least) continue;
    let x = screen.x[row] - width / 2, y = screen.y[row] - height / 2;
    if (x > screen.width || y > screen.height || x + width < 0 || y + height < 0) continue;
    list.push(x + 1, y + 1, width - 2, height - 2);
  }
  return list;
}
