// Bayesian network belief box, a second rebuild: built as a table. The box is sized around its
// header and its rows, and a row is a stack of cells (the state and its percentage, the bar, the
// change marker), so the columns line up from row to row and a variable with more states makes
// a taller box by itself. Scale: 1 scene unit = 10 px of the design (the box is 19 units wide).
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'smoker', data: {name: 'Smoker', observed: null, states: [{name: 'yes', p: 0.300, prior: 0.300}, {name: 'no', p: 0.700, prior: 0.700}]}},
  {id: 'pollution', data: {name: 'Pollution', observed: 'high', states: [{name: 'low', p: 0.0, prior: 0.900}, {name: 'high', p: 1.0, prior: 0.100}]}},
  {id: 'cancer', data: {name: 'Cancer', observed: null, states: [{name: 'true', p: 0.050, prior: 0.012}, {name: 'false', p: 0.950, prior: 0.988}]}},
  {id: 'xray', data: {name: 'X-ray', observed: null, states: [{name: 'positive', p: 0.225, prior: 0.110}, {name: 'negative', p: 0.775, prior: 0.890}]}}
];
export const links = [['smoker', 'cancer'], ['pollution', 'cancer'], ['cancer', 'xray']];

const INK = '#3b3325', GREY = '#9a907c', EVIDENCE = '#3d5a80', RULE = '#8d7f63';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const WIDTH = 19, HEADER = 2.6, ROW = 1.8, CORNER = 0.4;
// The columns: the state and its percentage (to x 96 px), the bar's cell (its track ends at 170 px)
// and the marker's cell (its middle at 179 px)
const LABELS = 9.6, BAR = 7.4, MARKER = 1.8, TRACK = 6.6;
const eye = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -6 18 12" fill="none" stroke="#fff" stroke-width="1.4"><path d="M-8,0 C-5,-5 5,-5 8,0 C5,5 -5,5 -8,0 Z"/><circle r="2.2" fill="#fff"/></svg>';

// A clear cell of the table, for marks to be pinned in
const cell = width => shape('rect', {size: [width, ROW], color: 0});

export function look(node) {
  let {name, observed, states} = node.data;
  let rows = stack('down', states.map(state => row(state, observed)), {align: 'start'});
  // (a clear spacer of no width: the 5 px under the last row)
  let content = stack('down', [header(name, observed), rows, shape('rect', {size: [0, 0.5], color: 0})], {gap: 0.3, align: 'start'});
  return around(shape('box', {corner: CORNER, color: '#fffdf8',
    stroke: observed ? {width: 0.15, color: EVIDENCE} : {width: 0.1, color: RULE}}), content, 0);
}

// The name on a band whose top corners are round with the box's; evidence colors it and adds
// an eye
function header(name, observed) {
  let fill = observed ? EVIDENCE : '#e7dfc9';
  let band = shape('box', {size: [WIDTH, HEADER], corner: CORNER, color: fill});
  pin(shape('rect', {size: [WIDTH, HEADER / 2], color: fill}), band, 'inside-bottom');
  if (!observed) pin(shape('rect', {size: [WIDTH, 0.1], color: RULE}), band, 'bottom', {anchor: 'center'});
  pin(text(name, {size: 1.25, weight: 700, color: observed ? '#ffffff' : INK}), band, 'inside-left', {gap: 1});
  if (observed) pin(picture(eye, {size: [1.6, 1]}), band, 'inside-right', {gap: 1});
  return band;
}

function row(state, observed) {
  let chosen = observed === state.name;
  let ink = {size: 1.1, weight: chosen ? 700 : 400, color: observed && !chosen ? GREY : INK};
  let labels = cell(LABELS);
  pin(text(state.name, ink), labels, 'inside-left', {gap: 1});
  pin(text((100 * state.p).toFixed(1), {...ink, font: MONO}), labels, 'inside-right');
  let bar = cell(BAR);
  let track = pin(shape('rect', {size: [TRACK, 1], color: '#efe8d8'}), bar, 'inside-right');
  pin(shape('rect', {size: [TRACK * state.p, 1], color: chosen ? EVIDENCE : '#c8a24a'}), track, 'inside-left');
  let marker = cell(MARKER);
  let change = state.p - state.prior;
  if (!observed && Math.abs(change) > 0.005) {
    // Up: a triangle. Down: the lower half of a diamond, its box as far above its middle
    let up = change > 0;
    let sign = up ? shape('triangle', {size: [0.8, 0.7], color: '#c0392b'}) : shape('diamond', {size: [0.8, 1.4], sweep: [90, 270], color: '#2471a3'});
    pin(sign, marker, 'center', {offset: [0, up ? 0 : 0.35]});
  }
  return stack('right', [labels, bar, marker]);
}

export const options = {
  // Causes above their effects
  flow: 'down',
  theme: 'light',
  background: '#f4f1ea',
  linkColor: 0x5c5240ff,
  linkArrow: true,
  springLength: 10,
  margin: 2,
  view: {linkWidth: {scene: 0.13}, linkArrowSize: {scene: 0.9}}
};
