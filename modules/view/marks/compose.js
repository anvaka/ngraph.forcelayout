// What a node is made of: marks, and relations that place them against each other.
//
//   const look = node => {
//     let ring = shape('disc', {color: '#2f6fde'});
//     around(ring, picture(node.data.icon, {size: 6}), 1.5);   // the disc grows around the icon
//     pin(text(node.data.label, {size: 2.5}), ring, 'bottom', {gap: 0.8});   // the name under it
//     return ring;                                               // links end at the disc
//   };
//
// A mark is a shape (an outline of shapes.js, filled), a text or a picture. Each has a box, in
// scene units, y up. A relation places marks: around() sizes a shape to what it holds, stack()
// puts marks in a row or a column, pin() puts a mark at a side, a corner or any point of
// another. A relation that places a group of marks (what stack() returns, or group()) moves the
// group as a whole. A node's look returns its port: the shape its links end at, which the layout
// and the view take as the node's size, shape and color. Every mark that a relation ties to the
// port belongs to the node.
//
// The rules, after Bluefish (Pollock et al., UIST 2024), which composes diagrams of relations
// instead of a tree of containers:
// - A mark may be in any number of relations, so two pieces written apart can be put together:
//   a badge pinned to the port of any look, a name pinned under it.
// - Each relation sets only some coordinates: a mark's x, its y, a shape's size. Two relations
//   that set the same one are an error that names both, at the moment the second is made.
// - What no relation sets is 0: a mark that nothing places sits at the middle.
// - There is no solver. Each relation runs once what it reads is known, in one pass; marks that
//   are placed against each other in a circle are an error that names them.
// - Marks are drawn in the order they were made, whatever their kind, the port too: a mark made
//   after another is drawn over it. A shape that around() puts around marks is drawn under them.
//   A mark's `layer` (0) comes first: every mark of a lower layer is drawn before every mark of
//   a higher one, so a shadow (layer -1) can be added to a look after it was made.
//
// Positions are kept as offsets: a placed mark's x is an offset from the mark it was placed
// against (its base). So a group can be placed after its members were placed against each
// other, and a node's marks end up relative to the middle of its port.
import {measureFor, graphemes, FONT, WEIGHT} from '../names/text.js';
import {kindOf, borderAlong, shapeDistance, SHAPES} from '../shapes.js';

/** A text's box is this many times as high as its letters' font size */
export const TEXT_LINE = 1.2;
/** The corners of a box that has no `corner`: their radius is this share of its shorter side */
export const CORNER = 0.25;

const AXES = ['x', 'y'];
const INKS = ['auto', 'dark', 'light'];

// Every mark gets the next number: the order the marks are drawn in
let numbered = 0;
// While nodeMarks() runs a look: {marks} made in it, to tell marks made elsewhere
let making = null;

/**
 * An outline: 'disc', 'pill', 'box', 'rect', 'ellipse', 'diamond', 'hexagon', 'triangle'.
 * Options:
 * - `size`: a number (a disc's diameter, a square's side) or [width, height]; without it, a
 *   relation (around()) sizes it.
 * - `color`: its fill, 0xRRGGBBAA or a CSS color ('#e42313', '#e4231380', 'rgb(...)', a name);
 *   without it the node's color. 0 (or '#0000') leaves it clear: with a stroke, a hollow outline.
 * - `stroke`: {width, color, dash}: a line along the outline, inside it, `width` scene units
 *   wide, in `color` (without it the node's color). `dash`: [on, off] in scene units along the
 *   outline; they are stretched a little so that the dashes close evenly.
 * - `sweep`: [from, to], degrees clockwise from the top (0 is twelve o'clock, 90 three): only
 *   the part of the shape between these angles around its middle is drawn, fill and stroke.
 *   A disc's sweep is an arc or a sector: a gauge, a ring of segments, a pie.
 * - `corner`: the radius of a box's corners in scene units (a 'rect' with one is a box). Without
 *   it a box's corners take a quarter of its shorter side.
 * - `end`: a name links can end at (the view's linkEnd picks it): the link runs to this shape
 *   and stops at its outline. Several shapes of a node may share a name, e.g. a row's port on
 *   its left and on its right: a link ends at the one nearest its other node. The port is where
 *   links end without one.
 * - `layer`, `minPixels`, `fadeWith`, `name`: as every mark has them (see text()).
 */
export function shape(kind = 'disc', options) {
  let given = optionsOf('shape()', options, ['size', 'color', 'stroke', 'sweep', 'corner', 'end', 'layer', 'minPixels', 'fadeWith', 'name']);
  if (SHAPES.indexOf(kind) < 0) throw new Error(`Unknown shape ${kind}. Expected one of ${SHAPES.join(', ')}`);
  let mark = createMark('shape', given.name || kind, given);
  mark.kind = kind;
  mark.color = given.color === undefined ? null : readColor(given.color, mark.name);
  mark.corner = null;
  if (given.corner !== undefined) {
    if (kind !== 'box' && kind !== 'rect') throw new Error(`${mark.name}: only a box (or a rect) takes a corner; a ${kind}'s outline is its own`);
    mark.corner = numberOf(given.corner, `${mark.name}'s corner`);
    mark.kind = 'box';
  }
  mark.stroke = given.stroke === undefined || given.stroke === null ? null : strokeOf(given.stroke, mark.name);
  mark.sweep = null;
  if (given.sweep !== undefined && given.sweep !== null) {
    let sweep = given.sweep;
    if (!Array.isArray(sweep) || sweep.length !== 2 || !sweep.every(Number.isFinite) || sweep[1] < sweep[0]) {
      throw new Error(`${mark.name}: sweep is [from, to], degrees clockwise from the top with to not below from, not ${sweep}`);
    }
    mark.sweep = sweep.slice();
  }
  if (given.end !== undefined && given.end !== null && (typeof given.end !== 'string' || !given.end)) {
    throw new Error(`${mark.name}: end is the name links know this shape by, a string, not ${given.end}`);
  }
  mark.end = given.end || null;
  if (given.size !== undefined) setSize(mark, given.size);
  return mark;
}

// A shape's stroke: {width, color (null: the node's), dash ([on, off] or null)}
function strokeOf(stroke, name) {
  let given = optionsOf(`${name}'s stroke`, stroke, ['width', 'color', 'dash']);
  if (given.width === undefined) throw new Error(`${name}'s stroke needs a width, in scene units`);
  let width = numberOf(given.width, `${name}'s stroke width`);
  let dash = null;
  if (given.dash !== undefined && given.dash !== null) {
    dash = given.dash;
    if (!Array.isArray(dash) || dash.length !== 2 || !dash.every(value => Number.isFinite(value) && value >= 0) || !(dash[0] > 0)) {
      throw new Error(`${name}'s stroke dash is [on, off] in scene units, on above 0, not ${dash}`);
    }
    dash = dash.slice();
  }
  return {width, color: given.color === undefined ? null : readColor(given.color, `${name}'s stroke`), dash};
}

/**
 * A line of text. Its box is as wide as its letters and TEXT_LINE (1.2) times its size high;
 * its capitals stand in the middle of the box, so its baseline is half a capital's height under
 * the middle ('baseline' is a point that pin() and stack() know). textSize() measures a text
 * without making it. Options:
 * - `size`: the font size in scene units (1).
 * - `font`, `weight`: as nameBox() takes them ('italic 400' for an italic).
 * - `color`: 0xRRGGBBAA or a CSS color. Without it the text has an ink:
 * - `ink`: 'auto' (dark or light, whichever reads on what the text is drawn on, or the theme's
 *   text color with a halo over the background), 'dark' or 'light'.
 * - `halo`: false for no halo where the text is over the background.
 * Every mark also takes:
 * - `layer` (0): marks of a lower layer are drawn first (see the rules at the top).
 * - `minPixels`: below this size on the screen the mark is not drawn, and it fades in up to 1.4
 *   times that (or [from, full]). A text's size is its font size, a picture's or a shape's its
 *   longer side, in CSS pixels. Without it: markNodes' minPixels for texts, pictureMinPixels for
 *   pictures; shapes are drawn at any size.
 * - `fadeWith`: another mark of the same look, made before this one: this mark fades out and in
 *   at the zoom that mark does. A chip, a badge or a leader drops out with its text instead of
 *   staying as an empty box.
 * - `name`: what errors call it.
 */
const TEXT_OPTIONS = ['size', 'font', 'weight', 'color', 'ink', 'halo', 'layer', 'minPixels', 'fadeWith', 'name'];

export function text(value, options) {
  let given = optionsOf('text()', options, TEXT_OPTIONS);
  let string = value === undefined || value === null ? '' : String(value);
  let mark = createMark('text', given.name || `text "${string.length > 24 ? string.slice(0, 23) + '…' : string}"`, given);
  mark.string = string;
  mark.color = paintOf(given, 'ink', mark);
  mark.ink = given.ink === undefined ? 'auto' : given.ink;
  if (given.halo !== undefined && typeof given.halo !== 'boolean') throw new Error(`${mark.name}: halo is true or false, not ${given.halo}`);
  mark.halo = given.halo !== false;
  let {size, ...box} = measured(string, given, mark.name);
  Object.assign(mark, box);
  mark.sides = size;
  return mark;
}

/**
 * [width, height] of the box text(value, options) would have, in scene units: for room, a
 * column's width, or a decision to make a mark at all. Takes text()'s size, font and weight.
 */
export function textSize(value, options) {
  // (the options of text() that don't change its size are taken too, so one object serves both)
  let given = optionsOf('textSize()', options, TEXT_OPTIONS);
  return measured(value === undefined || value === null ? '' : String(value), given, 'textSize()').size;
}

function measured(string, given, name) {
  let em = given.size === undefined ? 1 : given.size;
  if (!(em > 0 && em < Infinity)) throw new Error(`${name}: the size of a text is its font size, a finite number above 0`);
  let font = given.font || FONT, weight = given.weight || WEIGHT;
  let measure = measureFor(font, weight);
  let width = 0;
  for (let part of graphemes(string)) width += measure.advance(part);
  // (the baseline: from the box's middle, y up)
  return {em, font, weight, size: [width * em, string ? TEXT_LINE * em : 0], baseline: string ? -0.5 * measure.capHeight * em : 0};
}

/**
 * A picture: what the icons module draws (the markup of an SVG, the URL of an image, an image,
 * a canvas, or a function that draws). Options:
 * - `size`: a number (a square) or [width, height], in scene units.
 * - `color`: draws the picture in this one color (0xRRGGBBAA or a CSS color). Without it:
 * - `tint`: null (the picture's own colors), 'auto' (one ink that reads on what it is drawn on),
 *   'dark' or 'light'.
 * - `layer`, `minPixels`, `fadeWith`, `name`: as every mark has them (see text()).
 */
export function picture(source, options) {
  let given = optionsOf('picture()', options, ['size', 'color', 'tint', 'layer', 'minPixels', 'fadeWith', 'name']);
  let mark = createMark('picture', given.name || 'picture', given);
  mark.source = source;
  mark.color = paintOf(given, 'tint', mark);
  mark.tint = given.tint === undefined ? null : given.tint;
  setSize(mark, given.size === undefined ? 1 : given.size);
  return mark;
}

/**
 * Marks taken as one: their box is the box around them. Placing a group moves all of them.
 * The first mark is the group's anchor: placing the group places it, and the others follow.
 * A group of no marks is an empty point.
 */
export function group(...marks) {
  let members = marks.flat();
  members.forEach((member, i) => checkMark(member, `group()'s mark ${i + 1}`));
  if (!members.length) members = [createMark('space', 'nothing')];
  if (members[0].type === 'space') members[0].sides = [0, 0];
  let mark = createMark('group', `group(${members.map(m => m.name).join(', ')})`);
  mark.members = members;
  // A group ties its members together, and to itself: each of them belongs where the group
  // does, and so does what is placed against the group
  addRelation({name: mark.name, marks: [mark, ...members], run: () => true});
  return mark;
}

/**
 * Sizes `outline` (a shape) to the box around `content` (a mark, or a list of them), with
 * `pad` around it (a number, or [across, up and down]), and puts the content in the shape's
 * middle. A size the shape was given is the least it takes: it grows to hold the content. A shape
 * is sized by one around(). Returns the shape: placing it places
 * what is in it, so a badge made with around() can be pinned anywhere. The shape is drawn
 * under what it holds.
 */
export function around(outline, content, pad = 0) {
  checkMark(outline, "around()'s shape");
  if (outline.type !== 'shape') throw new Error(`around() puts a shape around marks, and ${outline.name} is a ${outline.type}`);
  let inside = Array.isArray(content) ? group(...content) : checkMark(content, "around()'s content");
  let pads = Array.isArray(pad) ? pad : [pad, pad];
  if (pads.length !== 2) throw new Error(`around(${outline.name}): pad is a number or [across, up and down]`);
  pads = pads.map(value => numberOf(value, `around(${outline.name})'s pad`));
  let relation = {name: `around(${outline.name}, ${inside.name})`, marks: [outline, inside], outline, content: inside};
  if (outline.sizedBy) throw new Error(`${outline.name}'s size is set by ${outline.sizedBy.name} and by ${relation.name}`);
  outline.sizedBy = relation;
  // A size the shape was given is the least it takes: it grows to hold its content, and waits
  // for it (what is placed against the shape sees its final size)
  let least = outline.sides || [0, 0];
  outline.sides = null;
  own(inside, 0, relation);
  own(inside, 1, relation);
  relation.run = () => {
    let boxes = [boxOf(inside, 0), boxOf(inside, 1)];
    if (!boxes[0] || !boxes[1]) return false;
    let sides = [0, 1].map(axis => Math.max(least[axis], boxes[axis][1] - boxes[axis][0] + 2 * pads[axis]));
    // A disc is round: as wide as the longer side
    if (outline.kind === 'disc') sides[0] = sides[1] = Math.max(sides[0], sides[1]);
    outline.sides = sides;
    for (let axis = 0; axis < 2; ++axis) place(inside, axis, outline, -(boxes[axis][0] + boxes[axis][1]) / 2, relation);
    return true;
  };
  addRelation(relation);
  return outline;
}

/**
 * Puts `marks` one after another: `direction` 'down', 'up', 'right' or 'left'. Options: `gap`
 * between them; `align`, how they line up across: 'center' (the default), 'start' (left edges,
 * or top edges in a row), 'end', or in a row 'baseline' (texts of any size stand on one line;
 * another mark stands on it with its bottom). The first mark stays where it is; the others
 * follow it. Returns the group of them (an empty point when the list is empty).
 */
export function stack(direction, marks, options) {
  let given = optionsOf('stack()', options, ['gap', 'align']);
  let main = direction === 'right' || direction === 'left' ? 0 : direction === 'up' || direction === 'down' ? 1 : -1;
  if (main < 0) throw new Error(`A stack goes down, up, right or left, not ${direction}`);
  if (!Array.isArray(marks)) throw new Error(`stack(${direction}) takes a list of marks`);
  let list = marks.flat();
  list.forEach((mark, i) => checkMark(mark, `stack()'s mark ${i + 1}`));
  let sign = direction === 'right' || direction === 'up' ? 1 : -1;
  // (below 0 the marks overlap, as tight lines of text do)
  let gap = given.gap === undefined ? 0 : numberOf(given.gap, 'the gap of a stack', true);
  let align = given.align || 'center';
  if (['center', 'start', 'end', 'baseline'].indexOf(align) < 0) throw new Error(`A stack aligns its marks at their center, start, end or (in a row) baseline, not ${align}`);
  if (align === 'baseline' && main !== 0) throw new Error(`A stack ${direction} has no baseline to align on: only a row (right or left) does`);
  let cross = 1 - main;
  if (list.length > 1) {
    let relation = {name: `stack(${direction}: ${list.map(m => m.name).join(', ')})`, marks: list};
    for (let i = 1; i < list.length; ++i) {
      own(list[i], 0, relation);
      own(list[i], 1, relation);
    }
    relation.run = () => {
      let boxes = list.map(mark => [boxOf(mark, 0), boxOf(mark, 1)]);
      if (boxes.some(box => !box[0] || !box[1])) return false;
      for (let i = 1; i < list.length; ++i) {
        let before = boxes[i - 1], box = boxes[i];
        let base = anchorOf(list[i - 1]);
        let along = sign > 0 ? before[main][1] + gap - box[main][0] : before[main][0] - gap - box[main][1];
        place(list[i], main, base, along, relation);
        let across = align === 'baseline' ? baselineOf(list[i - 1]) - baselineOf(list[i]) : aligned(before[cross], box[cross], align, cross);
        place(list[i], cross, base, across, relation);
      }
      return true;
    };
    addRelation(relation);
  }
  return group(...list);
}

/**
 * Puts `mark` at `where` of `target`:
 * - 'center';
 * - a side, 'top', 'bottom', 'left' or 'right': outside of the target, `gap` from it, in the
 *   middle of that side;
 * - a corner, 'top-left', 'top-right', 'bottom-left' or 'bottom-right': the mark's middle on it,
 *   on the outline of a shape (a badge on a disc sits on the disc), `gap` further out on both
 *   axes;
 * - the same names after 'inside-': inside the target, `gap` from its edges;
 * - [x, y]: a point of the target's box, as shares of its width from the left and of its height
 *   from the bottom ([0, 0] the lower left corner, [1, 1] the upper right; y goes up here).
 * - 'baseline': the middle of the line its letters stand on (a group's: its first text's; a
 *   mark that is not a text stands on its bottom edge).
 * Options:
 * - `gap`: as above (0).
 * - `anchor`: the point of the mark that goes there, by the same names or [x, y] in its own box.
 *   Without it: the mark's side that faces the target for a side, the same side for one
 *   inside, the mark's baseline for a baseline, the middle otherwise.
 * - `offset`: [dx, dy] in scene units, y up, added at the end.
 * - `axis`: 'x' or 'y' to place the mark on that axis only, so that another relation can place
 *   it on the other (x from one mark, y from another).
 * Returns the mark.
 */
export function pin(mark, target, where = 'center', options) {
  let given = optionsOf('pin()', options, ['gap', 'anchor', 'offset', 'axis']);
  checkMark(mark, "pin()'s mark");
  checkMark(target, "pin()'s target");
  let spot = parseSpot(where);
  let anchor = given.anchor === undefined ? (spot.baseline ? 'baseline' : null) : given.anchor === 'baseline' ? 'baseline' : pointOf(given.anchor, "pin()'s anchor");
  let offset = [0, 0];
  if (given.offset !== undefined) {
    if (!Array.isArray(given.offset) || given.offset.length !== 2) throw new Error(`pin()'s offset is [dx, dy], not ${given.offset}`);
    offset = given.offset.map(value => numberOf(value, "pin()'s offset", true));
  }
  let gap = given.gap === undefined ? 0 : numberOf(given.gap, "pin()'s gap", true);
  let axes = given.axis === undefined ? [0, 1] : given.axis === 'x' ? [0] : given.axis === 'y' ? [1] : null;
  if (!axes) throw new Error(`pin() places a mark on both axes, or on the one its axis names: 'x' or 'y', not ${given.axis}`);
  let mine = anchor || (spot.inside ? spot.side : spot.corner || spot.point ? [0, 0] : [-spot.side[0], -spot.side[1]]);
  let horizontal = mine === 'baseline' ? [0, 0] : mine;
  let relation = {name: `pin(${mark.name}, ${target.name}, ${spot.name}${axes.length < 2 ? ', ' + AXES[axes[0]] : ''})`, marks: [mark, target]};
  axes.forEach(axis => own(mark, axis, relation));
  relation.run = () => {
    let boxes = [boxOf(mark, 0), boxOf(mark, 1)];
    let to = [boxOf(target, 0), boxOf(target, 1)];
    if (!to[0] || !to[1] || axes.some(axis => !boxes[axis])) return false;
    let base = anchorOf(target);
    let corner = spot.corner && !spot.inside ? cornerOn(target, to, spot) : null;
    for (let axis of axes) {
      let [lo, hi] = to[axis], [mlo, mhi] = boxes[axis];
      let side = spot.side[axis];
      let at = corner ? corner[axis] : spot.baseline && axis === 1 ? baselineOf(target) : (lo + hi) / 2 + side * (hi - lo) / 2;
      let push = spot.point ? 0 : (spot.inside ? -side : side) * gap;
      let from = mine === 'baseline' && axis === 1 ? baselineOf(mark) : (mlo + mhi) / 2 + horizontal[axis] * (mhi - mlo) / 2;
      place(mark, axis, base, at + push + offset[axis] - from, relation);
    }
    return true;
  };
  addRelation(relation);
  return mark;
}

/**
 * The marks of every node of a graph, from `look(node)`, which makes a node's marks and returns
 * its port. Each node is laid out once (layOut()), when it is first asked for, and kept. Give
 * it to the layout and to the view, so both see the same node:
 *
 *   const marks = nodeMarks(look);
 *   addSizes(layout, {size: marks.size, room: marks.room});            // modules/sizes
 *   const view = createView(scene, {graph, layout});
 *   view.use(markNodes, {marks});        // the view draws ports by marks.size, shape, color, corner
 *
 * Every mark a look makes has to belong to its node: one that nothing ties to the port, or one
 * made outside look() (a mark belongs to one node), is an error.
 *
 * Returns {look, of(node) (layOut()'s answer), size(node) ([width, height] of the port),
 * shape(node) (the port's outline), color(node) (the port's color, or undefined: the view's),
 * corner(node) (the radius of a box port's corners as a share of its shorter side, as the
 * view's nodeCorner), end(node, name) (the shape a link ends at), room(node) (the box around all of the node's marks, from its position),
 * refresh(node) (lay the node out again; every node without one)}.
 *
 * of(node) throws when the node's look fails, and names the node. The answers the layout and the
 * view take (size, shape, color, corner, end, room) don't: for that node they are a dot's, and
 * the error goes to the console once, so one node's data can't stop the rest from being drawn.
 */
// What the layout and the view take for a node whose look failed: a dot of the view's default
// size, with no marks
const DOT = Object.freeze({port: {kind: 'disc', size: [1, 1], color: null, radius: 0, stroke: null}, room: [-0.5, -0.5, 0.5, 0.5], marks: [], ends: {}, framed: 0});

// Each error of a look goes to the console once, whichever of the layout and the view meets it
const reported = new WeakSet();
export function reportOnce(error) {
  if (reported.has(error)) return;
  reported.add(error);
  console.error(error);
}

export function nodeMarks(look) {
  if (typeof look !== 'function') throw new Error('nodeMarks() needs a function look(node) that returns the port');
  // Per node id: its laid out marks, or {error} when its look failed (until it is refreshed)
  let made = new Map();
  let of = node => {
    let laid = made.get(node.id);
    if (laid && laid.error) throw laid.error;
    if (laid) return laid;
    let outer = making;
    let session = making = {marks: []};
    try {
      let {result, marks} = lay(look(node));
      let lost = session.marks.filter(mark => !mark.members && mark.type !== 'space' && !marks.has(mark));
      if (lost.length) {
        throw new Error(`${lost.map(mark => mark.name).join(', ')} ${lost.length > 1 ? 'were' : 'was'} made but not tied to the port: place ${lost.length > 1 ? 'them' : 'it'} against a mark of the node (pin, stack, around), or don't make ${lost.length > 1 ? 'them' : 'it'}`);
      }
      laid = result;
    } catch (error) {
      let failed = new Error(`Node ${node.id}: ${error.message}`, {cause: error});
      made.set(node.id, {error: failed});
      throw failed;
    } finally {
      making = outer;
    }
    made.set(node.id, laid);
    return laid;
  };
  let answer = node => {
    try {
      return of(node);
    } catch (error) {
      reportOnce(error);
      return DOT;
    }
  };
  return {
    look,
    of,
    size: node => answer(node).port.size,
    // A disc that has a width and a height is drawn as a pill: a circle when the two are one
    shape: node => (answer(node).port.kind === 'disc' ? 'pill' : answer(node).port.kind),
    // (0 is the view's default color: a port of no color at all stays clear)
    color: node => {
      let color = answer(node).port.color;
      return color === null ? undefined : color === 0 ? 0xffffff00 : color;
    },
    corner: node => {
      let port = answer(node).port;
      let least = Math.min(port.size[0], port.size[1]);
      return port.kind === 'box' && least > 0 ? port.radius / least : CORNER;
    },
    room: node => answer(node).room,
    // The shapes a link may end at, at `node`, for the end `name`: [{x, y, width, height, kind,
    // radius}] from the port's middle (the link takes the one nearest its other node), or an
    // error that lists the node's ends
    end(node, name) {
      let laid = answer(node);
      // (a node whose look failed is a dot: its links end at it)
      if (laid === DOT) return [];
      let found = laid.ends[name];
      if (found) return found;
      let names = Object.keys(laid.ends);
      throw new Error(`Node ${node.id} has no end ${name}. ${names.length ? `Its ends: ${names.join(', ')}` : 'None of its shapes has an end name (shape(kind, {end: name}))'}`);
    },
    refresh(node) {
      if (node) made.delete(node.id);
      else made.clear();
    }
  };
}

const TURN_VALUES = [false, true, 'readable'];
const SIDE_VALUES = ['left', 'up'];

/**
 * Marks on links: `look(link)` makes them as a node's look does, and gives where they go on the
 * link: a mark, {mark, at, offset, turn}, or a list of those (none: nothing, null, []).
 * - `at` (0.5): where on the part of the link that shows between its nodes, 0 where it leaves
 *   its from node and 1 where it meets its to node.
 * - `offset` ([0, 0]): scene units along the link (toward its to node) and across it (to the
 *   left of that), from there.
 * - `turn` (false): false keeps the mark level, as a node's marks are; true turns it with the
 *   link, its x along it; 'readable' turns it along the link as it reads, left to right on the
 *   screen, so a text is never upside down (`offset` then goes along that way, and across it
 *   up).
 * - `clear` (false): true makes `offset` a gap from the mark's edge, not from its middle: the
 *   mark goes the way the offset goes, as far again as its box reaches back, and at an end of
 *   the link (`at` 0 or 1) it goes into the link. A text just past a port, or a head whose tip
 *   touches the node, whatever its size.
 * - `side` ('left'): where across goes, 'left' of the way the link runs or 'up', toward the
 *   mark's top (to the right of a line that runs straight up or down): a word above a line
 *   whichever way the line runs.
 * - `straight` (false): true puts the mark on the straight line between the link's nodes'
 *   middles, not on its path: between two curves that bow apart, as a loop's name is.
 * The marks are laid out from the middle of the mark given (of the box around a group's marks).
 * Returns {look, of(link) (a list of {at, offset, turn, marks, room}, as layOut() gives marks
 * and room), refresh(link)}: the marks module's `links` option.
 */
export function linkMarks(look) {
  if (typeof look !== 'function') throw new Error('linkMarks() needs a function look(link) that gives the marks on the link: a mark, {mark, at, offset, turn}, or a list of them');
  // Per link: what its look placed, or {error} when the look failed (until it is refreshed)
  let made = new Map();
  let of = link => {
    let laid = made.get(link);
    if (laid && laid.error) throw laid.error;
    if (laid) return laid;
    let outer = making;
    let session = making = {marks: []};
    let tied = new Set();
    try {
      let given = look(link);
      let list = given === undefined || given === null ? [] : Array.isArray(given) ? given : [given];
      laid = list.map((item, i) => {
        let placed = placement(item, list.length > 1 ? `The link look's item ${i + 1}` : 'What the link look gave');
        let {result, marks} = lay(placed.mark, true);
        marks.forEach(mark => tied.add(mark));
        return {at: placed.at, offset: placed.offset, turn: placed.turn, clear: placed.clear, side: placed.side, straight: placed.straight, marks: result.marks, room: result.room};
      });
      let lost = session.marks.filter(mark => !mark.members && mark.type !== 'space' && !tied.has(mark));
      if (lost.length) {
        throw new Error(`${lost.map(mark => mark.name).join(', ')} ${lost.length > 1 ? 'were' : 'was'} made but not given: give the link look's mark, or place ${lost.length > 1 ? 'them' : 'it'} against it`);
      }
    } catch (error) {
      let failed = new Error(`Link ${link.fromId} → ${link.toId}: ${error.message}`, {cause: error});
      made.set(link, {error: failed});
      throw failed;
    } finally {
      making = outer;
    }
    made.set(link, laid);
    return laid;
  };
  return {
    look,
    of,
    refresh(link) {
      if (link) made.delete(link);
      else made.clear();
    }
  };
}

// {mark, at, offset, turn, clear, side, straight} of what a link look gave for one place on the link
function placement(item, what) {
  if (item && item.type && item.relations) return {mark: item, at: 0.5, offset: [0, 0], turn: false, clear: false, side: 'left', straight: false};
  if (!item || typeof item !== 'object' || Array.isArray(item)) throw new Error(`${what} is ${describe(item)}: a mark, or {mark, at, offset, turn, clear, side, straight}`);
  let given = optionsOf(what, item, ['mark', 'at', 'offset', 'turn', 'clear', 'side', 'straight']);
  checkMark(given.mark, `${what}'s mark`);
  let at = given.at === undefined ? 0.5 : given.at;
  if (typeof at !== 'number' || !(at >= 0 && at <= 1)) throw new Error(`${what}: at is a share of the link, from 0 (its from node) to 1 (its to node), not ${describe(given.at)}`);
  let offset = given.offset === undefined ? [0, 0] : given.offset;
  if (!Array.isArray(offset) || offset.length !== 2 || !offset.every(Number.isFinite)) throw new Error(`${what}: offset is [along, across], scene units, not ${describe(given.offset)}`);
  let turn = given.turn === undefined ? false : given.turn;
  if (TURN_VALUES.indexOf(turn) < 0) throw new Error(`${what}: turn is false, true or 'readable', not ${describe(given.turn)}`);
  let clear = given.clear === undefined ? false : given.clear;
  if (typeof clear !== 'boolean') throw new Error(`${what}: clear is true (the offset is a gap from the mark's edge) or false (from its middle), not ${describe(given.clear)}`);
  let side = given.side === undefined ? 'left' : given.side;
  if (SIDE_VALUES.indexOf(side) < 0) throw new Error(`${what}: side is 'left' (of the way the link runs) or 'up', where the offset's across goes, not ${describe(given.side)}`);
  let straight = given.straight === undefined ? false : given.straight;
  if (typeof straight !== 'boolean') throw new Error(`${what}: straight is true (on the straight line between the link's nodes) or false (on its path), not ${describe(given.straight)}`);
  return {mark: given.mark, at, offset: offset.slice(), turn, clear, side, straight};
}

/**
 * Lays out the marks of one node from its port: {port, marks, under, room}. `port` is {kind,
 * size, color, radius, stroke}. `marks` has every mark but the port in the order they are drawn,
 * each {type, name, x, y, width, height, minPixels, ...} with x and y its middle from the port's
 * middle (a shape also has kind, color, radius (of its corners), stroke and sweep; a text
 * string, em, font, weight, color, ink, halo and baseline (its y); a picture source, color and
 * tint). The first `under` of them are drawn before the port, and the port's stroke (when it has
 * one) goes before mark `framed`. `ends` has the shapes links may end at, by their end name: a list
 * of {name, x, y, width, height, kind, radius}. `room` is [lowest x, lowest y, highest x, highest y] of the box around all of
 * them, from the port's middle.
 */
export function layOut(port) {
  return lay(port).result;
}

// `loose`: the marks are a link's, laid out from the middle of `port` (of the box around them all
// when it is a group), and `port` is drawn as any of them is
function lay(port, loose) {
  checkMark(port, loose ? 'What the link look gave' : 'What look() returned');
  if (!loose) {
    if (port.type !== 'shape') throw new Error(`A node's port is the shape its links end at, and ${port.name} is a ${port.type}`);
    if (port.sweep) throw new Error(`${port.name} is the port, which the view draws whole: sweep is for the other shapes`);
    if (port.minPixels) throw new Error(`${port.name} is the port, which the view draws at any size: minPixels is for the other marks`);
  }
  let {marks: all, leaves, relations} = connected(port);
  // (a shape that has no size and that nothing will size: say which, before the relations wait for it)
  let unsized = leaves.find(mark => !mark.sides && !mark.sizedBy);
  if (unsized) throw new Error(`${unsized.name} has no size: give it one, or put it around() something`);
  let pending = relations.filter(relation => !relation.done);
  while (pending.length) {
    let left = pending.filter(relation => !(relation.done = relation.run()));
    if (left.length === pending.length) {
      throw new Error(`These relations wait for each other, or for a shape that nothing sizes: ${left.map(r => r.name).join('; ')}`);
    }
    pending = left;
  }
  let origin = port.members ? middleOf(leaves.filter(mark => mark.type !== 'space')) : [coordinate(port, 0), coordinate(port, 1)];
  let room = [Infinity, Infinity, -Infinity, -Infinity];
  let marks = [], layers = [];
  let under = 0;
  // Where links may end: the shapes that have an end name, by name
  let ends = Object.create(null);
  for (let mark of drawOrder(leaves, relations)) {
    let x = coordinate(mark, 0) - origin[0], y = coordinate(mark, 1) - origin[1];
    let [width, height] = mark.sides;
    room[0] = Math.min(room[0], x - width / 2);
    room[1] = Math.min(room[1], y - height / 2);
    room[2] = Math.max(room[2], x + width / 2);
    room[3] = Math.max(room[3], y + height / 2);
    if (mark.end) {
      if (loose) throw new Error(`${mark.name} is on a link: an end name is for the shapes of a node, where links end`);
      (ends[mark.end] || (ends[mark.end] = [])).push({name: mark.name, x, y, width, height, kind: mark.kind, radius: radiusOf(mark)});
    }
    if (mark === port && !loose) {
      under = marks.length;
      continue;
    }
    let out = {type: mark.type, name: mark.name, x, y, width, height, minPixels: mark.minPixels, fadeWith: fadingOf(mark)};
    if (mark.type === 'shape') Object.assign(out, {kind: mark.kind, color: mark.color, radius: radiusOf(mark), stroke: mark.stroke, sweep: mark.sweep});
    else if (mark.type === 'text') Object.assign(out, {string: mark.string, em: mark.em, font: mark.font, weight: mark.weight, color: mark.color, ink: mark.ink, halo: mark.halo, baseline: y + mark.baseline});
    else Object.assign(out, {source: mark.source, color: mark.color, tint: mark.tint});
    marks.push(out);
    layers.push(mark.layer);
  }
  // An outline frames what is in it: the port's stroke goes over the marks of the port's layer
  // that lie inside the port, and under those that cross its border (a badge) or lie outside
  let framed = under;
  if (port.stroke && !loose) {
    let end = under;
    while (end < marks.length && layers[end] === port.layer) ++end;
    let inside = marks.slice(under, end).filter(mark => framedBy(mark, port));
    let rest = marks.slice(under, end).filter(mark => inside.indexOf(mark) < 0);
    marks.splice(under, end - under, ...inside, ...rest);
    framed = under + inside.length;
  }
  if (loose) return {result: {marks, room}, marks: all};
  for (let name in ends) ends[name].forEach(end => { end.facing = facingOf(end.x, end.y, port.sides[0] / 2, port.sides[1] / 2); });
  return {
    result: {port: {kind: port.kind, size: port.sides.slice(), color: port.color, radius: radiusOf(port), stroke: port.stroke}, marks, under, framed, room, ends},
    marks: all
  };
}

// The way an end at x, y from the port's middle faces, y up: out of the side of the port's box it
// is nearest (half `hx` wide, `hy` high), or [0, 0] at the middle, where it faces no way
export function facingOf(x, y, hx, hy) {
  let sx = Math.sign(x), sy = Math.sign(y);
  if (!sx && !sy) return [0, 0];
  if (!sy || (sx && hx - Math.abs(x) <= hy - Math.abs(y))) return [sx, 0];
  return [0, sy];
}

// The middle of the box around `marks` (leaves whose relations have run)
function middleOf(marks) {
  let box = [Infinity, Infinity, -Infinity, -Infinity];
  for (let mark of marks) {
    let x = coordinate(mark, 0), y = coordinate(mark, 1);
    box[0] = Math.min(box[0], x - mark.sides[0] / 2);
    box[1] = Math.min(box[1], y - mark.sides[1] / 2);
    box[2] = Math.max(box[2], x + mark.sides[0] / 2);
    box[3] = Math.max(box[3], y + mark.sides[1] / 2);
  }
  return marks.length ? [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2] : [0, 0];
}

// Whether a laid-out mark lies inside the port: its box in the port's box (an edge it shares
// counts, so a header fills a rounded card's corners), and its middle inside the outline, not on
// it (a badge on a disc's rim is not)
function framedBy(mark, port) {
  let hx = port.sides[0] / 2, hy = port.sides[1] / 2;
  let slack = 1e-6 * Math.max(hx, hy);
  if (Math.abs(mark.x) + mark.width / 2 > hx + slack || Math.abs(mark.y) + mark.height / 2 > hy + slack) return false;
  let kind = kindOf(port.kind === 'disc' ? 'pill' : port.kind, true);
  // (pin() puts a mark on an outline to a thousandth of the shape's size)
  return shapeDistance(kind, mark.x, mark.y, hx, hy, radiusOf(port)) < -1e-3 * Math.max(hx, hy);
}

// The leaves in the order they are drawn: by layer, and in a layer the order they were made in,
// but a shape that around() puts around marks of its layer goes under them
function drawOrder(leaves, relations) {
  let order = leaves.filter(mark => mark.type !== 'space').sort((a, b) => a.layer - b.layer || a.order - b.order);
  let arounds = relations.filter(relation => relation.outline);
  for (let round = 0; round <= order.length; ++round) {
    let moved = false;
    for (let relation of arounds) {
      let at = order.indexOf(relation.outline);
      let layer = relation.outline.layer;
      let first = Math.min(...leavesOf(relation.content).filter(mark => mark.layer === layer).map(mark => order.indexOf(mark)).filter(i => i >= 0));
      if (at > first) {
        order.splice(at, 1);
        order.splice(first, 0, relation.outline);
        moved = true;
      }
    }
    if (!moved) break;
  }
  return order;
}

function leavesOf(mark) {
  return mark.members ? mark.members.flatMap(leavesOf) : [mark];
}

// The radius of a shape's corners in scene units, once its size is known
function radiusOf(mark) {
  let least = Math.min(mark.sides[0], mark.sides[1]);
  if (mark.kind === 'disc' || mark.kind === 'pill') return least / 2;
  if (mark.kind !== 'box') return 0;
  return Math.min(mark.corner === null ? CORNER * least : mark.corner, least / 2);
}

// The marks, every one of them -------------------------------------------------------------

function createMark(type, name, given = {}) {
  let mark = Object.create(MARK);
  Object.assign(mark, {
    type, name,
    order: numbered++,
    layer: given.layer === undefined ? 0 : numberOf(given.layer, `${name}'s layer`, true),
    minPixels: given.minPixels === undefined ? null : fadeOf(given.minPixels, name),
    fadeWith: given.fadeWith === undefined ? null : fadingMark(given, name),
    // [width, height], or null until a relation sizes it (`size` reads it)
    sides: null,
    sizedBy: null,
    // Per axis: the relation that sets the coordinate (null: none, it is 0), the mark it is an
    // offset from, and the offset once the relation ran
    at: [{by: null, base: null, offset: undefined}, {by: null, base: null, offset: undefined}],
    relations: [],
    members: null,
    look: making
  });
  if (making) making.marks.push(mark);
  return mark;
}

// `what` says where the mark was expected: "pin()'s target"
function checkMark(mark, what = 'A mark') {
  if (!mark || typeof mark !== 'object' || !mark.at || !mark.relations) {
    throw new Error(`${what} is ${describe(mark)}, not a mark: what shape(), text(), picture(), group() or stack() make`);
  }
  if (making && mark.look !== making) {
    throw new Error(`${mark.name} was made outside the look() that lays it out, and a mark belongs to one node or link: make every mark inside its look()`);
  }
  return mark;
}

// What a value that should be a mark is, for an error
function describe(value) {
  if (value === undefined || value === null) return String(value);
  if (Array.isArray(value)) return `a list of ${value.length}`;
  if (typeof value === 'object') return 'an object';
  return `${typeof value} ${String(value).slice(0, 24)}`;
}

// What every mark shares: `size` reads its [width, height], known once whatever sizes it ran
const MARK = {
  get size() {
    if (this.sides) return this.sides.slice();
    if (this.members) throw new Error(`${this.name} is a group: its size is the box around its marks, known when the node is laid out. Place against it with a relation instead`);
    throw new Error(`${this.name} is sized by ${this.sizedBy ? this.sizedBy.name : 'a relation'}, which runs when the node is laid out: measure its content with textSize(), or place against it with a relation`);
  }
};

// The mark a new mark fades with (its option fadeWith): a text, a shape or a picture of the
// same look, and not with minPixels of its own too
function fadingMark(given, name) {
  let other = checkMark(given.fadeWith, `${name}'s fadeWith`);
  if (['text', 'shape', 'picture'].indexOf(other.type) < 0) throw new Error(`${name}'s fadeWith is ${other.name}, a ${other.type}: a mark fades with a text, a shape or a picture`);
  if (given.minPixels !== undefined) throw new Error(`${name} has minPixels and fadeWith: it fades at its own size or with another mark, not both`);
  return other;
}

// How a mark that fades with another (fadeWith) fades: the type and own minPixels of the mark
// it follows in the end, and how many times larger this mark is than that one, as the view
// measures them (a text by its font size, a shape or a picture by its longer side). Null when
// it fades by itself
function fadingOf(mark) {
  if (!mark.fadeWith) return null;
  let measure = one => (one.type === 'text' ? one.em : Math.max(...one.size));
  let scale = 1, at = mark;
  while (at.fadeWith) {
    scale *= measure(at) / measure(at.fadeWith);
    at = at.fadeWith;
  }
  return {type: at.type, minPixels: at.minPixels, scale};
}

/**
 * The font size (scene units) that most of the text of laid out nodes (layOut()) has or beats:
 * half of its characters or more are in texts at least this large. Texts with minPixels of their
 * own are left out (a detail for up close). 0 without texts. markNodes' readableScale() is the
 * zoom at which texts of this size show whole
 */
export function mostTextSize(laidOuts) {
  let texts = [], characters = 0;
  for (let laidOut of laidOuts) {
    for (let mark of laidOut.marks) {
      if (mark.type !== 'text' || mark.minPixels !== null || !mark.string || !(mark.em > 0)) continue;
      texts.push(mark);
      characters += mark.string.length;
    }
  }
  texts.sort((a, b) => b.em - a.em);
  let counted = 0;
  for (let mark of texts) {
    counted += mark.string.length;
    if (2 * counted >= characters) return mark.em;
  }
  return 0;
}

// [from, full] CSS pixels from a mark's minPixels: a number fades in up to 1.4 times it
function fadeOf(value, name) {
  let pair = Array.isArray(value) ? value : [value, 1.4 * value];
  if (pair.length !== 2 || !pair.every(v => Number.isFinite(v) && v >= 0) || pair[1] < pair[0]) {
    throw new Error(`${name}: minPixels is a number of CSS pixels (or [from, full]), not ${value}`);
  }
  return pair.slice();
}

// The options of `what`, checked against the names it takes
function optionsOf(what, options, names) {
  if (options === undefined || options === null) return {};
  if (typeof options !== 'object' || Array.isArray(options)) throw new Error(`${what} takes its options as an object, not ${options}`);
  for (let key of Object.keys(options)) {
    if (names.indexOf(key) < 0) throw new Error(`${what} has no option ${key}. Its options: ${names.join(', ')}`);
  }
  return options;
}

// A text's color or ink, a picture's color or tint: one or the other
function paintOf(given, other, mark) {
  if (given[other] !== undefined && given[other] !== null && INKS.indexOf(given[other]) < 0) {
    throw new Error(`${mark.name}: ${other} is ${INKS.join(', ')}${other === 'tint' ? ' or null' : ''}, not ${given[other]}. For a color of your own, give color`);
  }
  if (given.color === undefined) return null;
  if (given[other] !== undefined) throw new Error(`${mark.name}: give a color or ${other === 'ink' ? 'an ink' : 'a tint'}, not both`);
  return readColor(given.color, mark.name);
}

function numberOf(value, what, signed) {
  if (typeof value !== 'number' || !Number.isFinite(value) || (!signed && value < 0)) {
    throw new Error(`${what} is a finite number${signed ? '' : ' not below 0'}, not ${value}`);
  }
  return value;
}

/**
 * 0xRRGGBBAA from a number of that form or a CSS color: '#rgb', '#rgba', '#rrggbb',
 * '#rrggbbaa', 'rgb(r, g, b)', 'rgba(r, g, b, a)', or (in a browser) any other color CSS knows
 */
export function readColor(value, what = 'color') {
  if (typeof value === 'number') {
    if (Number.isInteger(value) && value >= 0 && value <= 0xffffffff) return value >>> 0;
  } else if (typeof value === 'string') {
    let color = value.trim();
    let hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(color);
    if (hex) {
      let digits = hex[1].length <= 4 ? hex[1].split('').map(c => c + c).join('') : hex[1];
      return parseInt(digits.length === 6 ? digits + 'ff' : digits, 16) >>> 0;
    }
    let rgb = /^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)$/i.exec(color);
    if (rgb) {
      let alpha = rgb[4] === undefined ? 1 : Number(rgb[4]) / (rgb[5] ? 100 : 1);
      let bytes = [rgb[1], rgb[2], rgb[3]].map(Number).concat(alpha * 255).map(v => Math.round(Math.min(Math.max(v, 0), 255)));
      return ((bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3]) >>> 0;
    }
    let parsed = cssColor(color);
    if (parsed !== null) return readColor(parsed, what);
  }
  throw new Error(`${what}: ${value} is not a color. Give 0xRRGGBBAA or a CSS color, such as '#e42313'`);
}

// What a canvas makes of a CSS color ('#rrggbb' or 'rgba(...)'), or null
let canvas = null;
function cssColor(value) {
  if (typeof document === 'undefined') return null;
  if (!canvas) canvas = document.createElement('canvas').getContext('2d');
  canvas.fillStyle = '#000001';
  canvas.fillStyle = value;
  let parsed = canvas.fillStyle;
  return parsed === '#000001' ? null : parsed;
}

function setSize(mark, size) {
  let sides = Array.isArray(size) ? size : [size, size];
  if (sides.length !== 2 || !sides.every(side => side >= 0 && side < Infinity)) {
    throw new Error(`The size of ${mark.name} is a number or [width, height], finite and not negative`);
  }
  mark.sides = sides.slice();
}

function addRelation(relation) {
  relation.done = false;
  relation.marks.forEach(mark => mark.relations.push(relation));
}

// The mark whose coordinates stand for `mark`'s: a group's first member's, all the way down
function anchorOf(mark) {
  while (mark.members) mark = mark.members[0];
  return mark;
}

// `relation` sets `mark`'s coordinate on `axis` (for a group: its anchor's)
function own(mark, axis, relation) {
  let anchor = anchorOf(mark);
  let at = anchor.at[axis];
  if (at.by && at.by !== relation) {
    let what = anchor === mark ? mark.name : `${mark.name} (by ${anchor.name})`;
    if (at.by.name === relation.name) {
      throw new Error(`${what}: its ${AXES[axis]} is set by two relations, both ${relation.name}, and one relation sets it. (Give the marks names to tell such relations apart)`);
    }
    throw new Error(`${what}: its ${AXES[axis]} is set by ${at.by.name} and by ${relation.name}`);
  }
  at.by = relation;
}

// Sets the coordinate of `mark` (its anchor) on `axis` so that the mark's own box, which is
// relative to its anchor, is `offset` from `base`'s middle
function place(mark, axis, base, offset, relation) {
  let anchor = anchorOf(mark);
  for (let walk = base; walk; walk = walk.at[axis].by ? walk.at[axis].base : null) {
    if (walk === anchor) throw new Error(`${relation.name} places ${anchor.name} against a mark that is placed against it`);
  }
  anchor.at[axis].base = base;
  anchor.at[axis].offset = offset;
}

// Where `mark`'s middle is on `axis`, from the middle of the marks nothing placed (0)
function coordinate(mark, axis) {
  let sum = 0;
  for (let walk = mark; walk.at[axis].by; walk = walk.at[axis].base) sum += walk.at[axis].offset;
  return sum;
}

// How far `a`'s middle is from `b`'s on `axis` (both leaves), or undefined while a relation
// between them has not run
function between(a, b, axis) {
  let chainOf = mark => {
    let steps = new Map();
    let sum = 0, walk = mark;
    for (;;) {
      steps.set(walk, sum);
      let at = walk.at[axis];
      if (!at.by) return {steps, complete: true};
      if (at.offset === undefined) return {steps, complete: false};
      sum += at.offset;
      walk = at.base;
    }
  };
  let fromA = chainOf(a), fromB = chainOf(b);
  for (let [mark, sum] of fromA.steps) {
    if (fromB.steps.has(mark)) return sum - fromB.steps.get(mark);
  }
  // Two marks that nothing ties together both sit at 0
  if (fromA.complete && fromB.complete) {
    let last = map => Array.from(map.values()).pop();
    return last(fromA.steps) - last(fromB.steps);
  }
  return undefined;
}

// [lowest, highest] of `mark` on `axis`, from its anchor's middle, or undefined while not known
function boxOf(mark, axis) {
  if (!mark.members) return mark.sides ? [-mark.sides[axis] / 2, mark.sides[axis] / 2] : undefined;
  let anchor = anchorOf(mark);
  let lo = Infinity, hi = -Infinity;
  for (let member of mark.members) {
    let box = boxOf(member, axis);
    let offset = between(anchorOf(member), anchor, axis);
    if (!box || offset === undefined) return undefined;
    lo = Math.min(lo, offset + box[0]);
    hi = Math.max(hi, offset + box[1]);
  }
  return [lo, hi];
}

// Where `mark`'s baseline is, from its anchor's middle (y up): a text's letters stand on it; a
// group's is its first text's; another mark's is its bottom edge. Its box has to be known.
function baselineOf(mark) {
  let letters = firstText(mark);
  if (!letters) return boxOf(mark, 1)[0];
  return letters.baseline + (letters === mark ? 0 : between(letters, anchorOf(mark), 1));
}

function firstText(mark) {
  if (mark.type === 'text' && mark.string) return mark;
  if (!mark.members) return null;
  for (let member of mark.members) {
    let found = firstText(member);
    if (found) return found;
  }
  return null;
}

function aligned(before, box, align, axis) {
  // 'start' is the left edge in a column and the top edge in a row
  if (align === 'center') return (before[0] + before[1]) / 2 - (box[0] + box[1]) / 2;
  let top = axis === 1;
  let start = top ? before[1] - box[1] : before[0] - box[0];
  let end = top ? before[0] - box[0] : before[1] - box[1];
  return align === 'start' ? start : end;
}

const SIDES = {
  center: [0, 0], top: [0, 1], bottom: [0, -1], left: [-1, 0], right: [1, 0],
  'top-left': [-1, 1], 'top-right': [1, 1], 'bottom-left': [-1, -1], 'bottom-right': [1, -1]
};

// A point of a box: [x, y] from its middle, -1 to 1 (a name of SIDES, or shares of the box)
function pointOf(where, what) {
  if (Array.isArray(where)) {
    if (where.length !== 2 || !where.every(Number.isFinite)) throw new Error(`${what}: a point of a box is [x, y], shares of its width and height`);
    return [2 * where[0] - 1, 2 * where[1] - 1];
  }
  let side = SIDES[where];
  if (!side) throw new Error(`${what} is center, a side (top, bottom, left, right), a corner (top-left...), baseline or [x, y], not ${where}`);
  return side;
}

function parseSpot(where) {
  if (Array.isArray(where)) {
    return {side: pointOf(where, 'pin()'), inside: false, corner: false, point: true, name: `[${where.join(', ')}]`};
  }
  if (where === 'baseline') return {side: [0, 0], inside: false, corner: false, point: true, baseline: true, name: where};
  let inside = typeof where === 'string' && where.indexOf('inside-') === 0;
  let name = inside ? where.slice(7) : where;
  let side = SIDES[name];
  if (!side || (inside && name === 'center')) {
    throw new Error(`pin() puts a mark at the center, a side (top, bottom, left, right), a corner (top-left...), inside- one of them, the baseline, or [x, y], not ${where}`);
  }
  return {side, inside, corner: side[0] !== 0 && side[1] !== 0, point: false, name: where};
}

// A corner of `target`, from its anchor's middle: on the outline of a shape (a disc's corner is
// on the circle), the corner of the box of anything else
function cornerOn(target, boxes, spot) {
  let mx = (boxes[0][0] + boxes[0][1]) / 2, my = (boxes[1][0] + boxes[1][1]) / 2;
  let hx = (boxes[0][1] - boxes[0][0]) / 2, hy = (boxes[1][1] - boxes[1][0]) / 2;
  let [sx, sy] = spot.side;
  if (target.type !== 'shape') return [mx + sx * hx, my + sy * hy];
  let kind = kindOf(target.kind === 'disc' ? 'pill' : target.kind, true);
  let reach = borderAlong(kind, sx * hx, sy * hy, hx, hy, radiusOf(target));
  let length = Math.hypot(hx, hy);
  return [mx + sx * hx * reach / length, my + sy * hy * reach / length];
}

// Every mark and relation tied to `start`, and the leaves among the marks (no groups)
function connected(start) {
  let marks = new Set([start]);
  let relations = new Set();
  let queue = [start];
  while (queue.length) {
    let mark = queue.pop();
    // A group belongs with its members
    if (mark.members) mark.members.forEach(member => { if (!marks.has(member)) { marks.add(member); queue.push(member); } });
    for (let relation of mark.relations) {
      relations.add(relation);
      for (let other of relation.marks) {
        if (marks.has(other)) continue;
        marks.add(other);
        queue.push(other);
      }
    }
  }
  let leaves = Array.from(marks).filter(mark => !mark.members);
  return {marks, leaves, relations: Array.from(relations)};
}
