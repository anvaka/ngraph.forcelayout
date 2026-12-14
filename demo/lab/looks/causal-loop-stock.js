// System dynamics: a variable is a bare word, a lever is a bold green word over a slider that
// shows its setting, a stock is a box that fills like a tank. Links stop 6 px short of the word
// or the box: each port is a clear rect that much larger than what shows.
// Scale: 1 scene unit = 10 px of the design.
import {shape, text, textSize, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'contacts', data: {label: 'Contacts per day', kind: 'variable', lever: true, value: 8, min: 0, max: 20, unit: '/day'}},
  {id: 'rate', data: {label: 'Infection rate', kind: 'variable', lever: false}},
  {id: 'susceptible', data: {label: 'Susceptible', kind: 'stock', value: 37600, capacity: 50000, unit: 'people', trend: 'down'}},
  {id: 'infected', data: {label: 'Infected', kind: 'stock', value: 12400, capacity: 50000, unit: 'people', trend: 'up'}}
];
export const links = [['contacts', 'rate'], ['susceptible', 'rate'], ['rate', 'susceptible'], ['infected', 'rate'], ['rate', 'infected']];

const BACKGROUND = '#f7f3ea';
const INK = '#2b2a28';
const GREEN = '#2d6a4f';
const MUTED = '#4f5d68';
const SHORT = 0.6;
const serif = (value, weight, color) => text(value, {size: 1.6, font: 'serif', weight, color});
const mono = (value, color) => text(value, {size: 1.05, font: 'monospace', weight: 400, color});
const fraction = (value, lo, hi) => Math.min(Math.max((value - lo) / (hi - lo), 0), 1);

function word(d) {
  let constant = d.kind === 'constant';
  let label = text(d.label, {size: 1.6, font: 'serif', weight: constant ? 'italic 400' : 400, color: constant ? '#6b665e' : INK});
  return around(shape('rect', {color: 0}), label, SHORT);
}

function lever(d) {
  let label = serif(d.label, 700, GREEN);
  let width = textSize(d.label, {size: 1.6, font: 'serif', weight: 700})[0] - 0.4;
  let at = fraction(d.value, d.min, d.max);
  let track = shape('pill', {size: [width, 0.2], color: GREEN + '47'});
  pin(track, label, 'baseline', {anchor: 'center', offset: [0, -1]});
  pin(shape('pill', {size: [width * at, 0.2], color: GREEN}), track, 'inside-left');
  pin(shape('disc', {size: 1.07, color: GREEN, stroke: {width: 0.15, color: BACKGROUND}}), track, [at, 0.5]);
  let value = mono(`${d.value} ${d.unit}`, GREEN);
  pin(value, track, 'right', {gap: 0.8, axis: 'x'});
  pin(value, track, [1, 0.5], {anchor: 'baseline', axis: 'y', offset: [0, -0.4]});
  return around(shape('rect', {color: 0}), [label, track], SHORT);
}

function trendGlyph(trend) {
  if (trend === 'up') return shape('triangle', {size: [0.8, 0.6], color: MUTED});
  // (no shape points down: the lower half of a diamond does)
  if (trend === 'down') return shape('diamond', {size: [0.8, 1.2], color: MUTED, sweep: [90, 270]});
  return shape('rect', {size: [0.8, 0.2], color: MUTED});
}

function stock(d) {
  let w = Math.max(15, textSize(d.label, {size: 1.6, font: 'serif', weight: 700})[0] + 4), h = 6;
  let port = shape('rect', {size: [w + 2 * SHORT, h + 2 * SHORT], color: 0});
  let box = shape('box', {size: [w, h], corner: 0.2, color: '#fcfaf5'});
  pin(box, port, 'center');
  if (d.capacity) {
    let level = shape('rect', {size: [w - 0.16, (h - 0.16) * fraction(d.value, 0, d.capacity)], color: '#d6e2eb'});
    pin(level, box, 'inside-bottom', {gap: 0.08});
  }
  pin(shape('box', {size: [w, h], corner: 0.2, color: 0, stroke: {width: 0.16, color: INK}}), box, 'center');
  pin(serif(d.label, 700, INK), box, [0.5, 1], {anchor: 'baseline', offset: [0, -3.4]});
  let value = mono(`${d.value.toLocaleString('en-US')} ${d.unit}`, MUTED);
  pin(value, box, [0.5, 1], {anchor: 'baseline', offset: [-0.6, -5.1]});
  if (d.trend) stack('right', [value, trendGlyph(d.trend)], {gap: 0.5, align: 'baseline'});
  return port;
}

export function look(node) {
  let d = node.data;
  if (d.kind === 'stock') return stock(d);
  return d.lever ? lever(d) : word(d);
}

export const options = {
  theme: 'light',
  background: BACKGROUND,
  linkColor: 0x4a4640ff,
  linkArrow: true,
  springLength: 14,
  margin: 2,
  view: {linkWidth: 1.4, linkArrowSize: 10}
};
