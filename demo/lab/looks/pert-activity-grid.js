// PERT activity-on-node: a card with the ES/DUR/EF and LS/FLOAT/LF grid, WBS chip, name, owner,
// progress and a status badge on its corner; a milestone diamond. Links run in right angles
// between ends on the side their dependency type names (finish: right, start: left), or on the
// edge links come in at or go out at when the layout runs down. One scene unit is 8 px.
import {shape, text, textSize, picture, around, pin} from 'ngraph.forcelayout.view';

const P = px => px / 8;
const BG = '#f3f4f6';
const SANS = 'system-ui, -apple-system, "Segoe UI", sans-serif';
const MONO = 'ui-monospace, Menlo, Consolas, monospace';
const RED = '#d23b3b', GREY = '#8a939e', INK = '#1f2933', MUTED = '#7b8592', GREEN = '#2e9e5b';
const W = 200, H = 120;

export const nodes = [
  {id: 'M1', data: {kind: 'milestone', name: 'Permit issued', day: 10, status: 'done', critical: true}},
  {id: 'A', data: {kind: 'task', wbs: '2.1', name: ['Excavate site'], es: 10, dur: 4, ef: 14, ls: 10, float: 0, lf: 14, progress: 1, status: 'done', owner: {initials: 'RK', name: 'Rosa Kim', color: '#7c5cc4'}, critical: true}},
  {id: 'B', data: {kind: 'task', wbs: '2.2', name: ['Order rebar'], es: 10, dur: 5, ef: 15, ls: 11, float: 1, lf: 16, progress: 0.8, status: 'late', lateBy: 1, owner: {initials: 'JM', name: 'Jonas Meyer', color: '#2a8a8a'}, critical: false}},
  {id: 'C', data: {kind: 'task', wbs: '2.3', name: ['Pour foundation', 'slab'], es: 16, dur: 3, ef: 19, ls: 16, float: 0, lf: 19, progress: 0, status: 'not started', owner: {initials: 'RK', name: 'Rosa Kim', color: '#7c5cc4'}, critical: true}},
  {id: 'D', data: {kind: 'task', wbs: '2.4', name: ['Lay utility', 'conduits'], es: 17, dur: 4, ef: 21, ls: 18, float: 1, lf: 22, progress: 0, status: 'not started', owner: {initials: 'AL', name: 'Ana Lopes', color: '#c2632f'}, critical: false}}
];

export const links = [
  ['M1', 'A', {type: 'FS', lag: 0, critical: true}],
  ['M1', 'B', {type: 'FS', lag: 0, critical: false}],
  ['A', 'C', {type: 'FS', lag: 2, critical: true, note: 'cure'}],
  ['B', 'C', {type: 'FS', lag: 0, critical: false}],
  ['C', 'D', {type: 'SS', lag: 1, critical: false}]
];

// ---- ports: the ends each link may take -------------------------------------------------------
// Each end of a dependency is a start or a finish of its task (FS: the predecessor's finish, the
// successor's start). A port, the end of one link on a card, has a place on the side of its kind
// (start: left, finish: right), spread evenly along it, and one on the edge of its way (in: top,
// out: bottom), on that edge's half of its kind, 30 px in from the corner and 30 px apart. The
// view takes the pair that face each other: side to side when the layout runs across, edge to
// edge when it runs down. A start end that leaves a card whose left side takes links in leaves
// from the bottom only. A milestone has no length in time: all its links in share one port, all
// its links out another, and either may take any vertex but the bottom, where its name is
const ports = {};
const kindOf = id => nodes.find(n => n.id === id).data.kind;
for (let [from, to, data] of links) {
  data.fromEnd = addPort(from, data.type[0] === 'F' ? 'finish' : 'start', 'out', data);
  data.toEnd = addPort(to, data.type[1] === 'F' ? 'finish' : 'start', 'in', data);
}
function addPort(id, kind, way, data) {
  let list = (ports[id] = ports[id] || []);
  let shared = kindOf(id) === 'milestone' && list.find(p => p.way === way);
  if (shared) {
    shared.links.push(data);
    return shared.name;
  }
  let port = {name: `${kind}-${way}-${list.length}`, kind, way, links: [data]};
  list.push(port);
  return port.name;
}
const takesStartsIn = id => (ports[id] || []).some(p => p.kind === 'start' && p.way === 'in');

// ---- pictograms -----------------------------------------------------------------------------
const check = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 12 12"><path d="M-4.5,0.3 L-1.4,3.4 L4.8,-3.4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const clock = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6.5 -6.5 13 13"><circle r="5.2" fill="none" stroke="#fff" stroke-width="1.7"/><path d="M0,-3 L0,0 L2.4,1.4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';

// ---- look ---------------------------------------------------------------------------------
export function look(node) {
  let d = node.data;
  if (d.kind === 'milestone') {
    let diamond = milestone(d);
    vertexEnds(node.id, diamond);
    return diamond;
  }
  let box = card(d);
  cardEnds(node.id, box);
  return box;
}

// Put `mark` with its `anchor` at (x, y) px from the card's top-left corner
const at = (mark, card, x, y, anchor = 'center') => pin(mark, card, [0, 1], {anchor, offset: [P(x), -P(y)]});
// ...or by its baseline: x of its `side` ('left', 'right', or its middle), y of its baseline
function onBaseline(mark, card, x, y, side) {
  pin(mark, card, [0, 1], {anchor: side || 'center', offset: [P(x), 0], axis: 'x'});
  pin(mark, card, [0, 1], {anchor: 'baseline', offset: [0, -P(y)], axis: 'y'});
  return mark;
}
const rect = (w, h, color, corner) => shape('rect', corner ? {size: [P(w), P(h)], color, corner: P(corner)} : {size: [P(w), P(h)], color});

function card(d) {
  let line = d.critical ? {width: P(2.4), color: RED} : {width: P(1.2), color: '#b3bac3'};
  let box = shape('rect', {size: [P(W), P(H)], color: '#ffffff', corner: P(6), stroke: line});
  pin(shape('rect', {size: [P(W), P(H)], corner: P(6), color: '#0000000f', layer: -1}), box, 'center', {offset: [0, -P(2)]});

  // The grid: three cells on top, three at the bottom, 28 px high, with 1 px rules
  let cell = W / 3;
  if (d.float === 0) at(rect(cell - 1, 27, '#fde6e6'), box, W / 2, H - 14);
  [[28, W, 1], [H - 28, W, 1]].forEach(([y, w, h]) => at(rect(w, h, '#e1e5ea'), box, W / 2, y));
  [cell, 2 * cell].forEach(x => [14, H - 14].forEach(y => at(rect(1, 28, '#e1e5ea'), box, x, y)));
  let rows = [[0, [['ES', d.es], ['DUR', d.dur + 'd'], ['EF', d.ef]]], [H - 28, [['LS', d.ls], ['FLOAT', d.float + 'd'], ['LF', d.lf]]]];
  for (let [top, cells] of rows) {
    cells.forEach(([caption, value], i) => {
      let hot = caption === 'FLOAT' && d.float === 0;
      // (the captions stay as long as the values do: a reader can't tell ES from LF without them)
      onBaseline(text(caption, {size: P(10), font: SANS, weight: 700, color: hot ? RED : MUTED, minPixels: [3.5, 5]}), box, (i + 0.5) * cell, top + 10);
      onBaseline(text(value, {size: P(13), font: MONO, weight: 700, color: hot ? RED : INK}), box, (i + 0.5) * cell, top + 23);
    });
  }

  // The middle band: WBS chip, name (one or two lines), owner, progress
  let band = 28;
  at(around(rect(26, 15, '#eef1f4', 3), text(d.wbs, {size: P(11), font: MONO, weight: 600, color: MUTED}), 0), box, 8, band + 8, 'top-left');
  let first = d.name.length > 1 ? 36 : 40;
  d.name.forEach((line, i) => onBaseline(text(line, {size: P(14), font: SANS, weight: 650, color: INK}), box, 8, band + first + 16 * i, 'left'));
  let avatar = around(shape('disc', {size: P(26), color: d.owner.color}), text(d.owner.initials, {size: P(10.5), font: SANS, weight: 700, color: '#ffffff'}), 0);
  at(avatar, box, W - 22, band + 22);
  let done = d.progress >= 1;
  let track = at(shape('pill', {size: [P(150), P(4)], color: '#e6e9ed'}), box, 8, band + 56, 'top-left');
  if (d.progress > 0) pin(shape('pill', {size: [P(150 * d.progress), P(4)], color: done ? GREEN : '#3b7fc4'}), track, 'inside-left');
  onBaseline(text(Math.round(d.progress * 100) + '%', {size: P(11), font: MONO, weight: 600, color: done ? GREEN : MUTED}), box, W - 8, band + 61, 'right');

  // The status badge, on the card's top-right corner
  let ring = {width: P(2.5), color: BG};
  if (d.status === 'done') {
    pin(around(shape('disc', {size: P(27), color: GREEN, stroke: ring}), picture(check, {size: P(12)}), 0), box, [1, 1]);
  } else if (d.status === 'late') {
    let pill = shape('pill', {size: [P(59), P(27)], color: '#e08a12', stroke: ring});
    pin(pill, box, [1, 1], {offset: [P(16), 0]});
    pin(picture(clock, {size: P(13)}), pill, 'center', {offset: [P(-16), 0]});
    pin(text(`+${d.lateBy}d`, {size: P(11), font: MONO, weight: 700, color: '#ffffff'}), pill, 'center', {offset: [P(7), 0]});
  }
  return box;
}

function milestone(d) {
  let done = d.status === 'done';
  let diamond = shape('diamond', {size: P(70.4), color: done ? INK : '#ffffff', stroke: {width: P(2.4), color: d.critical ? RED : '#b3bac3'}});
  pin(text(d.day, {size: P(14), font: MONO, weight: 700, color: done ? '#ffffff' : INK}), diamond, 'center');
  pin(text(d.name, {size: P(13), font: SANS, weight: 650, color: INK}), diamond, [0.5, 0], {anchor: 'baseline', offset: [0, -P(18.8)]});
  // (the diamond says milestone and the check says done; only a status they can't show is written)
  if (!done) pin(text(d.status, {size: P(11), font: SANS, weight: 400, color: MUTED}), diamond, [0.5, 0], {anchor: 'baseline', offset: [0, -P(34.8)]});
  if (done) pin(around(shape('disc', {size: P(23), color: GREEN, stroke: {width: P(2.5), color: BG}}), picture(check, {size: P(10)}), 0), diamond, 'center', {offset: [P(20), P(20)]});
  return diamond;
}

// A clear end of no size at a point of the port's box (shares of its width and height, y up)
const endAt = (name, port, point) => pin(shape('rect', {size: 0, color: 0, end: name}), port, point);

// A card's ends (see ports above)
function cardEnds(id, box) {
  let list = ports[id] || [];
  for (let p of list) {
    let start = p.kind === 'start';
    // ...on the side of its kind, unless it leaves a start side that takes links in
    if (!(start && p.way === 'out' && takesStartsIn(id))) {
      let side = list.filter(q => q.kind === p.kind && !(start && q.way === 'out' && takesStartsIn(id)));
      endAt(p.name, box, [start ? 0 : 1, 1 - (side.indexOf(p) + 1) / (side.length + 1)]);
    }
    // ...and on the edge of its way, from the corner of its kind
    let edge = list.filter(q => q.kind === p.kind && q.way === p.way);
    let inset = (30 + 30 * edge.indexOf(p)) / W;
    endAt(p.name, box, [start ? inset : 1 - inset, p.way === 'in' ? 1 : 0]);
  }
}

// A milestone's ends: its vertices but the bottom one
function vertexEnds(id, diamond) {
  for (let p of ports[id] || []) [[1, 0.5], [0, 0.5], [0.5, 1]].forEach(point => endAt(p.name, diamond, point));
}

// ---- links: the fork dot, and the type and lag chip ---------------------------------------
export function linkLook(link) {
  let d = link.data;
  let marks = [];
  // Where two or more links leave one port, a dot where they leave, in the colour of the most
  // critical of them (a mark on each, so only the end in use shows)
  let from = (ports[link.fromId] || []).find(p => p.name === d.fromEnd);
  if (from && from.links.length > 1) {
    marks.push({mark: shape('disc', {size: P(6.4), color: from.links.some(l => l.critical) ? RED : GREY}), at: 0});
  }
  let words = [d.type === 'FS' ? '' : d.type, d.lag ? `${d.lag > 0 ? '+' : '-'}${Math.abs(d.lag)}d` : ''].filter(Boolean).join(' ');
  if (words) {
    let color = d.critical ? RED : GREY;
    let font = {size: P(11.5), font: MONO, weight: 700};
    let chip = around(shape('pill', {color: '#ffffff', stroke: {width: P(d.critical ? 1.6 : 1.2), color}}),
      text(words, {...font, color: d.critical ? RED : INK}), [P(7), P(3.1)]);
    // On the first leg of the route, just clear of the card
    let width = textSize(words, font)[0] + P(14);
    marks.push({mark: chip, at: 0, offset: [width / 2 + P(10), 0]});
  }
  return marks;
}

export const options = {
  // Time runs to the right
  flow: 'right',
  theme: 'light',
  background: BG,
  linkColor: link => (link.data.critical ? 0xd23b3bff : 0x8a939eff),
  linkArrow: true,
  springLength: 14,
  margin: 4,
  view: {
    linkWidth: link => ({scene: P(link.data.critical ? 2.6 : 1.5)}),
    linkArrowSize: link => ({scene: P(link.data.critical ? 11 : 9)}),
    linkEnd: (link, side) => link.data[side === 'from' ? 'fromEnd' : 'toEnd'],
    // (orthogonal routes with 8 px bends)
    linkPath: 'elbow',
    linkCorner: {scene: P(8)}
  }
};
