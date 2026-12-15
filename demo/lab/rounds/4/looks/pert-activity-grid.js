// PERT activity-on-node: a card with the ES/DUR/EF and LS/FLOAT/LF grid, WBS chip, name, owner,
// progress and a status badge on its corner; a milestone diamond. Links end at ports on the
// side their dependency type names (finish: right, start: left), spread evenly along it.
// One scene unit is 8 px.
import {shape, text, picture, around, pin} from 'ngraph.forcelayout.view';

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

// ---- ports: which side each end of a link takes, and its place on that side -----------------
// The finish end of a dependency is on the right of its card, the start end on the left; a start
// end that leaves a card whose left side takes links in leaves from the bottom instead
const ports = {};
const kindOf = id => nodes.find(n => n.id === id).data.kind;
for (let [from, to, data] of links) {
  let toSide = data.type[1] === 'F' ? 'right' : 'left';
  let fromSide = data.type[0] === 'F' ? 'right' : 'left';
  if (fromSide === 'left' && links.some(([, t, d]) => t === from && (d.type[1] === 'S'))) fromSide = 'bottom';
  data.fromEnd = addPort(from, fromSide, data, 'out');
  data.toEnd = addPort(to, toSide, data, 'in');
}
function addPort(id, side, data, way) {
  let list = (ports[id] = ports[id] || []);
  // (a milestone takes every link of a side at its vertex)
  let shared = kindOf(id) === 'milestone' && list.find(p => p.side === side && p.way === way);
  if (shared) {
    shared.links.push(data);
    return shared.name;
  }
  let port = {name: `${side}-${way}-${list.length}`, side, way, links: [data]};
  list.push(port);
  return port.name;
}

// ---- pictograms -----------------------------------------------------------------------------
const check = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 12 12"><path d="M-4.5,0.3 L-1.4,3.4 L4.8,-3.4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const clock = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6.5 -6.5 13 13"><circle r="5.2" fill="none" stroke="#fff" stroke-width="1.7"/><path d="M0,-3 L0,0 L2.4,1.4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';

// ---- look ---------------------------------------------------------------------------------
export function look(node) {
  let d = node.data;
  let port = d.kind === 'milestone' ? milestone(d) : card(d);
  endsOf(node.id, port, d.kind === 'milestone');
  return port;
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
      onBaseline(text(caption, {size: P(8), font: SANS, weight: 700, color: hot ? RED : MUTED}), box, (i + 0.5) * cell, top + 10);
      onBaseline(text(value, {size: P(13), font: MONO, weight: 700, color: hot ? RED : INK}), box, (i + 0.5) * cell, top + 23);
    });
  }

  // The middle band: WBS chip, name (one or two lines), owner, progress
  let band = 28;
  at(around(rect(26, 15, '#eef1f4', 3), text(d.wbs, {size: P(10), font: MONO, weight: 600, color: MUTED}), 0), box, 8, band + 8, 'top-left');
  let first = d.name.length > 1 ? 36 : 40;
  d.name.forEach((line, i) => onBaseline(text(line, {size: P(14), font: SANS, weight: 650, color: INK}), box, 8, band + first + 16 * i, 'left'));
  let avatar = around(shape('disc', {size: P(26), color: d.owner.color}), text(d.owner.initials, {size: P(10.5), font: SANS, weight: 700, color: '#ffffff'}), 0);
  at(avatar, box, W - 22, band + 22);
  let done = d.progress >= 1;
  let track = at(shape('pill', {size: [P(150), P(4)], color: '#e6e9ed'}), box, 8, band + 56, 'top-left');
  if (d.progress > 0) pin(shape('pill', {size: [P(150 * d.progress), P(4)], color: done ? GREEN : '#3b7fc4'}), track, 'inside-left');
  onBaseline(text(Math.round(d.progress * 100) + '%', {size: P(10.5), font: MONO, weight: 600, color: done ? GREEN : MUTED}), box, W - 8, band + 61, 'right');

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
  pin(text(`milestone · ${d.status}`, {size: P(11), font: SANS, weight: 400, color: MUTED}), diamond, [0.5, 0], {anchor: 'baseline', offset: [0, -P(34.8)]});
  if (done) pin(around(shape('disc', {size: P(23), color: GREEN, stroke: {width: P(2.5), color: BG}}), picture(check, {size: P(10)}), 0), diamond, 'center', {offset: [P(20), P(20)]});
  return diamond;
}

// The ends links take: evenly spread on a card's side (a milestone's at its vertex), 30 px in
// from the left corner at the bottom. Where two or more links leave one port, a fork dot
function endsOf(id, port, vertex) {
  let list = ports[id] || [];
  for (let p of list) {
    let mine = list.filter(q => q.side === p.side);
    let share = vertex ? 0.5 : 1 - (mine.indexOf(p) + 1) / (mine.length + 1);
    let fork = p.way === 'out' && p.links.length > 1;
    let color = p.links.some(l => l.critical) ? RED : GREY;
    let dot = shape('disc', fork ? {size: P(6.4), color, end: p.name} : {size: P(1), color: 0, end: p.name});
    if (p.side === 'bottom') pin(dot, port, [0, 0], {offset: [P(30), 0]});
    else pin(dot, port, [p.side === 'right' ? 1 : 0, share]);
  }
}

// ---- links: the type and lag chip ---------------------------------------------------------
export function linkLook(link) {
  let d = link.data;
  let words = [d.type === 'FS' ? '' : d.type, d.lag ? `${d.lag > 0 ? '+' : '-'}${Math.abs(d.lag)}d` : ''].filter(Boolean).join(' ');
  if (!words) return null;
  let color = d.critical ? RED : GREY;
  let chip = around(shape('pill', {color: '#ffffff', stroke: {width: P(d.critical ? 1.6 : 1.2), color}}),
    text(words, {size: P(11.5), font: MONO, weight: 700, color: d.critical ? RED : INK}), [P(7), P(3.1)]);
  return {mark: chip, at: 0.3};
}

export const options = {
  theme: 'light',
  background: BG,
  linkColor: link => (link.data.critical ? 0xd23b3bff : 0x8a939eff),
  linkArrow: true,
  springLength: 14,
  margin: 4,
  view: {
    linkWidth: link => ({scene: P(link.data.critical ? 2.6 : 1.5)}),
    linkArrowSize: link => ({scene: P(link.data.critical ? 11 : 9)}),
    linkEnd: (link, side) => link.data[side === 'from' ? 'fromEnd' : 'toEnd']
  }
};
