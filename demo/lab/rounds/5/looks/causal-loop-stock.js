// System dynamics: bare-word variables, stocks that fill up like a tank, a policy lever with a
// slider underline. Links are curved, with a polarity sign by the head; loop markers ride on
// the first link of their loop. One scene unit is 6 px of the mockup.
import {shape, text, textSize, picture, group, around, stack, pin} from 'ngraph.forcelayout.view';

const BG = '#f7f3ea';
const P = px => px / 6;
const SERIF = '"Times New Roman", Times, serif';
const MONO = 'ui-monospace, Menlo, monospace';
const INK = '#2b2a28';
const GREEN = '#2d6a4f';

export const nodes = [
  {id: 'contacts', data: {label: 'Contacts per day', kind: 'variable', lever: true, value: 8, min: 0, max: 20, unit: '/day'}},
  {id: 'rate', data: {label: 'Infection rate', kind: 'variable', lever: false}},
  {id: 'susceptible', data: {label: 'Susceptible', kind: 'stock', value: 37600, capacity: 50000, unit: 'people', trend: 'down'}},
  {id: 'infected', data: {label: 'Infected', kind: 'stock', value: 12400, capacity: 50000, unit: 'people', trend: 'up'}}
];

const loops = [
  {type: 'B', name: 'Depletion', nodes: ['susceptible', 'rate'], direction: 'clockwise'},
  {type: 'R', name: 'Contagion', nodes: ['infected', 'rate'], direction: 'counterclockwise'}
];
const polarity = [['contacts', 'rate', '+'], ['susceptible', 'rate', '+'], ['rate', 'susceptible', '-'], ['infected', 'rate', '+'], ['rate', 'infected', '+']];

// A link of a loop bows to its left when the loop runs clockwise (y up), to its right otherwise;
// the first link of each loop carries the loop's marker
export const links = polarity.map(([from, to, sign]) => {
  let loop = loops.find(l => l.nodes.includes(from) && l.nodes.includes(to));
  let bend = loop ? (loop.direction === 'clockwise' ? 0.2 : -0.2) : 0;
  let marker = loop && loop.nodes[0] === from ? loop : null;
  return [from, to, {polarity: sign, bend, marker}];
});

// ---- look ---------------------------------------------------------------------------------
export function look(node) {
  let d = node.data;
  if (d.kind === 'stock') return stock(d);
  if (d.lever) return lever(d);
  return word(d);
}

// One or two lines of serif, wrapped past 140 px
function words(label, options) {
  let lines = [label];
  let parts = label.split(' ');
  if (textSize(label, {size: options.size, font: options.font, weight: options.weight})[0] > P(140) && parts.length > 1) {
    let half = Math.ceil(parts.length / 2);
    lines = [parts.slice(0, half).join(' '), parts.slice(half).join(' ')];
  }
  return stack('down', lines.map(line => text(line, options)), {gap: Math.max(0, P(19) - 1.2 * options.size)});
}

function word(d) {
  let constant = d.kind === 'constant';
  let ink = words(d.label, {size: P(16), font: SERIF, weight: constant ? 'italic 400' : 400, color: constant ? '#6b665e' : INK});
  return around(shape('rect', {color: 0}), ink, [P(2), 0]);
}

function lever(d) {
  let style = {size: P(16), font: SERIF, weight: 700};
  let name = text(d.label, {...style, color: GREEN});
  let width = textSize(d.label, style)[0] - P(4);
  let share = Math.min(1, Math.max(0, (d.value - d.min) / (d.max - d.min)));
  let track = shape('pill', {size: [width, P(2)], color: '#2d6a4f47'});
  pin(track, name, 'baseline', {anchor: 'center', offset: [0, -P(10)]});
  pin(shape('pill', {size: [width * share, P(2)], color: GREEN}), track, 'inside-left');
  pin(shape('disc', {size: P(10.7), color: GREEN, stroke: {width: P(1.5), color: BG}}), track, [share, 0.5]);
  let value = text(`${d.value} ${d.unit}`, {size: P(10.5), font: MONO, color: GREEN});
  pin(value, track, 'right', {gap: P(8), axis: 'x'});
  pin(value, track, 'center', {anchor: 'baseline', offset: [0, -P(4)], axis: 'y'});
  return around(shape('rect', {color: 0}), [name, track, value], [P(2), P(2)]);
}

function stock(d) {
  let nameStyle = {size: P(16), font: SERIF, weight: 700};
  let width = Math.max(P(150), textSize(d.label, nameStyle)[0] + P(40));
  let box = shape('rect', {size: [width, P(60)], color: '#fcfaf5', corner: P(2), stroke: {width: P(1.6), color: INK}});
  if (d.capacity) {
    let level = Math.min(1, Math.max(0, d.value / d.capacity));
    pin(shape('rect', {size: [width, P(60) * level], color: '#d6e2eb'}), box, 'inside-bottom');
  }
  pin(text(d.label, {...nameStyle, color: INK}), box, [0.5, 1], {anchor: 'baseline', offset: [0, -P(34)]});
  let value = text(`${d.value.toLocaleString('en-US')} ${d.unit}`, {size: P(10.5), font: MONO, color: '#4f5d68'});
  let row = stack('right', [value, trend(d.trend)], {gap: P(5), align: 'baseline'});
  pin(row, box, [0.5, 1], {anchor: 'baseline', offset: [0, -P(51)]});
  return box;
}

// Up: a triangle; down: the lower half of a diamond twice as high; flat: a bar
function trend(way) {
  let color = '#4f5d68';
  if (way === 'up') return shape('triangle', {size: [P(8), P(6)], color});
  if (way === 'down') return shape('diamond', {size: [P(8), P(12)], color, sweep: [90, 270]});
  return shape('rect', {size: [P(8), P(2)], color});
}

// ---- links --------------------------------------------------------------------------------
const head = rotate => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path transform="rotate(${rotate} 5 5)" d="M0,1 L10,5 L0,9 Z" fill="#7a746b"/></svg>`;

export function linkLook(link) {
  let d = link.data;
  let side = d.bend < 0 ? -1 : 1;
  let sign = text(d.polarity === '-' ? '−' : '+', {size: P(16), weight: 700, color: d.polarity === '-' ? '#c0392b' : '#2563a8', halo: false});
  // The sign beside the head, on the outer side of the bow; the loop's marker between its two
  // links, which bow apart
  let items = [{mark: sign, at: 1, offset: [-P(9), side * P(1)], clear: true}];
  if (d.marker) items.push({mark: loopMarker(d.marker), straight: true});
  return items;
}

// A circular arrow that runs the way the loop does, its letter in it, its name under it
function loopMarker(loop) {
  let clockwise = loop.direction === 'clockwise';
  let ring = shape('disc', {size: P(23.3), color: 0, stroke: {width: P(1.3), color: '#7a746b'}, sweep: [-150, 150]});
  pin(text(loop.type, {size: P(12), font: SERIF, weight: 700, color: '#5a5650'}), ring, 'center', {offset: [0, P(-0.5)]});
  // the head at the arc's end: lower right running clockwise, lower left running the other way
  pin(picture(head(clockwise ? 150 : 30), {size: P(7)}), ring, clockwise ? [0.75, 0.07] : [0.25, 0.07]);
  let name = text(loop.name, {size: P(11), font: SERIF, weight: 'italic 400', color: '#5a5650'});
  pin(name, ring, 'center', {anchor: 'baseline', offset: [0, -P(28)]});
  return group(ring, name);
}

export const options = {
  theme: 'light',
  background: BG,
  linkColor: 0x4a4640ff,
  linkArrow: true,
  springLength: 18,
  margin: 3,
  view: {
    linkWidth: {scene: P(1.4)},
    linkArrowSize: {scene: P(10)},
    linkGap: {scene: P(6)},
    linkPath: link => (link.data.bend ? [[0.5, link.data.bend]] : null)
  }
};
