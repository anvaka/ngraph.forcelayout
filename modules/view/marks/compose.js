// What a node is made of: marks, and relations that place them against each other.
//
//   const look = node => {
//     let icon = picture(node.data.icon, {size: 6});
//     let ring = around(shape('disc'), icon, 1.5);      // the disc grows around the icon
//     pin(text(node.data.label, {size: 2.5}), ring, 'bottom', {gap: 0.8});   // the name under it
//     return ring;                                       // links end at the disc
//   };
//
// A mark is a shape (an outline of shapes.js, filled), a text or a picture. Each has a box, in
// scene units, y up. A relation places marks: around() sizes a shape to what it holds, stack()
// puts marks in a row or a column, pin() puts a mark at a side or a corner of another. A
// relation that places a group of marks (what stack() returns, or group()) moves the group as a
// whole. A node's look returns its port: the shape its links end at, which the layout and the
// view take as the node's size. Every mark that a relation ties to the port belongs to the node.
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
//
// Positions are kept as offsets: a placed mark's x is an offset from the mark it was placed
// against (its base). So a group can be placed after its members were placed against each
// other, and a node's marks end up relative to the middle of its port.
import {measureFor, graphemes, FONT, WEIGHT} from '../names/text.js';
import {kindOf, borderAlong, cornerRadius, SHAPES} from '../shapes.js';

/** A text's box is this many times as high as its letters' font size */
export const TEXT_LINE = 1.2;

const AXES = ['x', 'y'];

/**
 * A filled outline: 'disc', 'pill', 'box', 'rect', 'ellipse', 'diamond', 'hexagon', 'triangle'.
 * `options.size`: a number (a disc's diameter, a square's side) or [width, height]; without it,
 * a relation (around()) sizes it. `options.color`: 0xRRGGBBAA; without it the node's color.
 * `options.name`: what errors call it.
 */
export function shape(kind = 'disc', options = {}) {
  if (SHAPES.indexOf(kind) < 0) throw new Error(`Unknown shape ${kind}. Expected one of ${SHAPES.join(', ')}`);
  let mark = createMark('shape', options.name || kind);
  mark.kind = kind;
  mark.color = options.color === undefined ? null : options.color;
  if (options.size !== undefined) setSize(mark, options.size);
  return mark;
}

/**
 * A line of text. `options.size`: the font size in scene units (1); `font`, `weight`: as
 * nameBox() takes them; `ink`: 'auto' (dark or light, whichever reads on the shape the text is
 * in, or the theme's text color with a halo over the background), 'dark' or 'light'.
 */
export function text(value, options = {}) {
  let string = value === undefined || value === null ? '' : String(value);
  let mark = createMark('text', options.name || `text "${string.length > 24 ? string.slice(0, 23) + '…' : string}"`);
  let em = options.size === undefined ? 1 : options.size;
  if (!(em > 0 && em < Infinity)) throw new Error('The size of a text is its font size: a finite number above 0');
  mark.string = string;
  mark.em = em;
  mark.font = options.font || FONT;
  mark.weight = options.weight || WEIGHT;
  mark.ink = options.ink === undefined ? 'auto' : options.ink;
  let measure = measureFor(mark.font, mark.weight);
  let width = 0;
  for (let part of graphemes(string)) width += measure.advance(part);
  mark.size = [width * em, string ? TEXT_LINE * em : 0];
  return mark;
}

/**
 * A picture: what the icons module draws (the markup of an SVG, the URL of an image, an image,
 * a canvas, or a function that draws). `options.size`: a number (a square) or [width, height],
 * in scene units. `options.tint`: null (its own colors), 'auto' (one ink that reads on the
 * shape it is in), 'dark' or 'light'.
 */
export function picture(source, options = {}) {
  let mark = createMark('picture', options.name || 'picture');
  mark.source = source;
  mark.tint = options.tint === undefined ? null : options.tint;
  setSize(mark, options.size === undefined ? 1 : options.size);
  return mark;
}

/**
 * Marks taken as one: their box is the box around them. Placing a group moves all of them.
 * The first mark is the group's anchor: placing the group places it, and the others follow.
 */
export function group(...marks) {
  let members = marks.flat();
  if (!members.length) throw new Error('A group needs at least one mark');
  members.forEach(checkMark);
  let mark = createMark('group', `group(${members.map(m => m.name).join(', ')})`);
  mark.members = members;
  // A group ties its members together: each of them belongs where the group does
  addRelation({name: mark.name, marks: members, run: () => true, ties: true});
  return mark;
}

/**
 * Sizes `outline` (a shape) to the box around `content` (a mark, or a list of them), with
 * `pad` around it (a number, or [across, up and down]), and puts the content in the shape's
 * middle. A shape that has a size of its own keeps it. Returns the shape: placing it places
 * what is in it, so a badge made with around() can be pinned anywhere.
 */
export function around(outline, content, pad = 0) {
  checkMark(outline);
  if (outline.type !== 'shape') throw new Error(`around() puts a shape around marks, and ${outline.name} is a ${outline.type}`);
  let inside = Array.isArray(content) ? group(...content) : checkMark(content);
  let pads = Array.isArray(pad) ? pad : [pad, pad];
  let relation = {name: `around(${outline.name}, ${inside.name})`, marks: [outline, inside]};
  let sizes = !outline.size;
  if (sizes) {
    if (outline.sizedBy) throw new Error(`${outline.name}'s size is set by ${outline.sizedBy.name} and by ${relation.name}`);
    outline.sizedBy = relation;
  }
  own(inside, 0, relation);
  own(inside, 1, relation);
  relation.run = () => {
    let boxes = [boxOf(inside, 0), boxOf(inside, 1)];
    if (!boxes[0] || !boxes[1]) return false;
    if (sizes) {
      outline.size = [boxes[0][1] - boxes[0][0] + 2 * pads[0], boxes[1][1] - boxes[1][0] + 2 * pads[1]];
      // A disc is round: as wide as the longer side
      if (outline.kind === 'disc') outline.size[0] = outline.size[1] = Math.max(outline.size[0], outline.size[1]);
    }
    for (let axis = 0; axis < 2; ++axis) place(inside, axis, outline, -(boxes[axis][0] + boxes[axis][1]) / 2, relation);
    return true;
  };
  addRelation(relation);
  return outline;
}

/**
 * Puts `marks` one after another: `direction` 'down', 'up', 'right' or 'left', `gap` between
 * them. `align` says how they line up across: 'center' (the default), 'start' (left edges, or
 * top edges in a row) or 'end'. The first mark stays where it is; the others follow it.
 * Returns the group of them.
 */
export function stack(direction, marks, options = {}) {
  let main = direction === 'right' || direction === 'left' ? 0 : direction === 'up' || direction === 'down' ? 1 : -1;
  if (main < 0) throw new Error(`A stack goes down, up, right or left, not ${direction}`);
  let list = marks.flat();
  list.forEach(checkMark);
  let sign = direction === 'right' || direction === 'up' ? 1 : -1;
  let gap = options.gap || 0;
  let align = options.align || 'center';
  if (['center', 'start', 'end'].indexOf(align) < 0) throw new Error(`A stack aligns its marks at their center, start or end, not ${align}`);
  let cross = 1 - main;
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
      place(list[i], cross, base, aligned(before[cross], box[cross], align, cross), relation);
    }
    return true;
  };
  addRelation(relation);
  let made = group(...list);
  return made;
}

/**
 * Puts `mark` at `where` of `target`: 'center'; a side, 'top', 'bottom', 'left' or 'right',
 * outside of the target and `gap` from it, in the middle of that side; a corner, 'top-left',
 * 'top-right', 'bottom-left' or 'bottom-right', with the mark's middle on it (on the outline
 * of a shape: a badge on a disc sits on the disc); or the same names after 'inside-', inside
 * the target and `gap` from its edges. Returns the mark.
 */
export function pin(mark, target, where = 'center', options = {}) {
  checkMark(mark);
  checkMark(target);
  let spot = parseSpot(where);
  let gap = options.gap || 0;
  let relation = {name: `pin(${mark.name}, ${target.name}, ${where})`, marks: [mark, target]};
  own(mark, 0, relation);
  own(mark, 1, relation);
  relation.run = () => {
    let mine = [boxOf(mark, 0), boxOf(mark, 1)];
    let to = [boxOf(target, 0), boxOf(target, 1)];
    if (!mine[0] || !mine[1] || !to[0] || !to[1]) return false;
    let base = anchorOf(target);
    let corner = spot.corner && !spot.inside ? cornerOn(target, to, spot) : null;
    for (let axis = 0; axis < 2; ++axis) {
      let side = spot.side[axis];
      let [lo, hi] = to[axis], [mlo, mhi] = mine[axis];
      let offset;
      if (corner) offset = corner[axis] - (mlo + mhi) / 2 + side * gap;
      else if (side === 0) offset = (lo + hi) / 2 - (mlo + mhi) / 2;
      else if (spot.inside) offset = side > 0 ? hi - gap - mhi : lo + gap - mlo;
      else offset = side > 0 ? hi + gap - mlo : lo - gap - mhi;
      place(mark, axis, base, offset, relation);
    }
    return true;
  };
  addRelation(relation);
  return mark;
}

/**
 * The marks of every node of a graph, from `look(node)`, which makes a node's marks and returns
 * its port. Each node is laid out once (layOut()), when it is first asked for, and kept. The
 * functions it returns go to the layout and to the view, so both see the same node:
 *
 *   const marks = nodeMarks(look);
 *   addSizes(layout, {size: marks.size, room: marks.room});            // modules/sizes
 *   const view = createView(scene, {graph, layout, nodeSize: marks.size, nodeShape: marks.shape});
 *   view.use(markNodes, {marks});
 *
 * Returns {look, of(node) (layOut()'s answer), size(node) ([width, height] of the port),
 * shape(node) (the port's outline), room(node) (the box around all of the node's marks, from
 * its position), refresh(node) (lay the node out again; every node without one)}.
 */
export function nodeMarks(look) {
  if (typeof look !== 'function') throw new Error('nodeMarks() needs a function look(node) that returns the port');
  let made = new Map();
  let of = node => {
    let laid = made.get(node.id);
    if (!laid) {
      laid = layOut(look(node));
      made.set(node.id, laid);
    }
    return laid;
  };
  return {
    look,
    of,
    size: node => of(node).port.size,
    // A disc that has a width and a height is drawn as a pill: a circle when the two are one
    shape: node => (of(node).port.kind === 'disc' ? 'pill' : of(node).port.kind),
    room: node => of(node).room,
    refresh(node) {
      if (node) made.delete(node.id);
      else made.clear();
    }
  };
}

/**
 * Lays out the marks of one node from its port: {port, marks, room}. `port` is {kind, size,
 * x, y}; `marks` has every mark but the port, each {type, x, y, width, height, ...} with x and y
 * its middle from the port's middle; `room` is [lowest x, lowest y, highest x, highest y] of the
 * box around all of them, from the port's middle.
 */
export function layOut(port) {
  checkMark(port);
  if (port.type !== 'shape') throw new Error(`A node's port is the shape its links end at, and ${port.name} is a ${port.type}`);
  let {leaves, relations} = connected(port);
  let pending = relations.filter(relation => !relation.done);
  while (pending.length) {
    let left = pending.filter(relation => !(relation.done = relation.run()));
    if (left.length === pending.length) {
      throw new Error(`These relations wait for each other, or for a shape that nothing sizes: ${left.map(r => r.name).join('; ')}`);
    }
    pending = left;
  }
  let unsized = leaves.find(mark => !mark.size);
  if (unsized) throw new Error(`${unsized.name} has no size: give it one, or put it around() something`);
  let origin = [coordinate(port, 0), coordinate(port, 1)];
  let room = [Infinity, Infinity, -Infinity, -Infinity];
  let marks = [];
  for (let mark of leaves) {
    let x = coordinate(mark, 0) - origin[0], y = coordinate(mark, 1) - origin[1];
    let [width, height] = mark.size;
    room[0] = Math.min(room[0], x - width / 2);
    room[1] = Math.min(room[1], y - height / 2);
    room[2] = Math.max(room[2], x + width / 2);
    room[3] = Math.max(room[3], y + height / 2);
    if (mark === port) continue;
    let out = {type: mark.type, name: mark.name, x, y, width, height};
    if (mark.type === 'shape') Object.assign(out, {kind: mark.kind, color: mark.color});
    else if (mark.type === 'text') Object.assign(out, {string: mark.string, em: mark.em, font: mark.font, weight: mark.weight, ink: mark.ink});
    else Object.assign(out, {source: mark.source, tint: mark.tint});
    marks.push(out);
  }
  return {port: {kind: port.kind, size: port.size.slice(), color: port.color}, marks, room};
}

// The marks, every one of them -------------------------------------------------------------

function createMark(type, name) {
  return {
    type, name,
    // [width, height], or null until a relation sizes it
    size: null,
    sizedBy: null,
    // Per axis: the relation that sets the coordinate (null: none, it is 0), the mark it is an
    // offset from, and the offset once the relation ran
    at: [{by: null, base: null, offset: undefined}, {by: null, base: null, offset: undefined}],
    relations: [],
    members: null
  };
}

function checkMark(mark) {
  if (!mark || typeof mark !== 'object' || !mark.at || !mark.relations) {
    throw new Error('Expected a mark: what shape(), text(), picture(), group() or stack() make');
  }
  return mark;
}

function setSize(mark, size) {
  let sides = Array.isArray(size) ? size : [size, size];
  if (sides.length !== 2 || !sides.every(side => side >= 0 && side < Infinity)) {
    throw new Error(`The size of ${mark.name} is a number or [width, height], finite and not negative`);
  }
  mark.size = sides.slice();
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
  if (!mark.members) return mark.size ? [-mark.size[axis] / 2, mark.size[axis] / 2] : undefined;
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

function parseSpot(where) {
  let inside = typeof where === 'string' && where.indexOf('inside-') === 0;
  let name = inside ? where.slice(7) : where;
  let side = SIDES[name];
  if (!side || (inside && name === 'center')) {
    throw new Error(`pin() puts a mark at the center, a side (top, bottom, left, right) or a corner (top-left...), or inside- one of them, not ${where}`);
  }
  return {side, inside, corner: side[0] !== 0 && side[1] !== 0};
}

// A corner of `target`, from its anchor's middle: on the outline of a shape (a disc's corner is
// on the circle), the corner of the box of anything else
function cornerOn(target, boxes, spot) {
  let mx = (boxes[0][0] + boxes[0][1]) / 2, my = (boxes[1][0] + boxes[1][1]) / 2;
  let hx = (boxes[0][1] - boxes[0][0]) / 2, hy = (boxes[1][1] - boxes[1][0]) / 2;
  let [sx, sy] = spot.side;
  if (target.type !== 'shape') return [mx + sx * hx, my + sy * hy];
  let kind = kindOf(target.kind === 'disc' ? 'pill' : target.kind, true);
  let reach = borderAlong(kind, sx * hx, sy * hy, hx, hy, cornerRadius(kind, hx, hy, CORNER));
  let length = Math.hypot(hx, hy);
  return [mx + sx * hx * reach / length, my + sy * hy * reach / length];
}

// The view's nodeCorner by default (a box's corners are this share of its shorter side)
const CORNER = 0.25;

// Every mark and relation tied to `start`, and the leaves among the marks (no groups)
function connected(start) {
  let marks = new Set([start]);
  let relations = new Set();
  let queue = [start];
  while (queue.length) {
    let mark = queue.pop();
    let related = mark.relations.slice();
    // A group belongs with its members, and its members with it
    if (mark.members) mark.members.forEach(member => { if (!marks.has(member)) { marks.add(member); queue.push(member); } });
    for (let relation of related) {
      relations.add(relation);
      for (let other of relation.marks) {
        if (marks.has(other)) continue;
        marks.add(other);
        queue.push(other);
      }
    }
  }
  let leaves = Array.from(marks).filter(mark => !mark.members);
  return {leaves, relations: Array.from(relations)};
}
