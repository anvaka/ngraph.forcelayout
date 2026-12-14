// Bayesian network belief box: a header with the variable's name (blue with an eye when it is
// observed), and one row per state: its name, its probability, a bar, and a marker of how it
// changed from the prior.
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

// ---- sample data ---------------------------------------------------------------------------
export const nodes = [
  {id: 'smoker', data: {name: 'Smoker', observed: null, states: [{name: 'yes', p: 0.300, prior: 0.300}, {name: 'no', p: 0.700, prior: 0.700}]}},
  {id: 'pollution', data: {name: 'Pollution', observed: 'high', states: [{name: 'low', p: 0.0, prior: 0.900}, {name: 'high', p: 1.0, prior: 0.100}]}},
  {id: 'cancer', data: {name: 'Cancer', observed: null, states: [{name: 'true', p: 0.050, prior: 0.012}, {name: 'false', p: 0.950, prior: 0.988}]}},
  {id: 'xray', data: {name: 'X-ray', observed: null, states: [{name: 'positive', p: 0.225, prior: 0.110}, {name: 'negative', p: 0.775, prior: 0.890}]}}
];
export const links = [['smoker', 'cancer'], ['pollution', 'cancer'], ['cancer', 'xray']];

// ---- the look ------------------------------------------------------------------------------
const px = v => v * 0.1;
const hex = (c, alpha = 'ff') => parseInt(c.slice(1) + alpha, 16);
const BODY = hex('#fffdf8');
const EVIDENCE = '#3d5a80';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const EYE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -6 18 12" fill="none" stroke="#fff" stroke-width="1.4"><path d="M-8,0 C-5,-5 5,-5 8,0 C5,5 -5,5 -8,0 Z"/><circle r="2.2" fill="#fff"/></svg>';
const MARKER = {
  up: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 7"><path d="M0,7 L4,0 L8,7 Z" fill="#c0392b"/></svg>',
  down: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 7"><path d="M0,0 L4,7 L8,0 Z" fill="#2471a3"/></svg>'
};

// One state: a row as wide as the box, 18px high, in the box's color, that its marks are placed in
function stateRow(state, observed, border) {
  let row = shape('rect', {size: [px(190 - 2 * border), px(18)], color: BODY});
  let picked = observed === state.name;
  let weight = picked ? 700 : 400;
  pin(text(state.name, {size: px(11), weight}), row, 'inside-left', {gap: px(10 - border)});
  let track = pin(shape('rect', {size: [px(66), px(10)], color: hex('#efe8d8')}), row, 'inside-left', {gap: px(104 - border)});
  pin(shape('rect', {size: [px(66 * state.p), px(10)], color: hex(picked ? EVIDENCE : '#c8a24a')}), track, 'inside-left');
  pin(text((100 * state.p).toFixed(1), {size: px(11), weight, font: MONO}), track, 'left', {gap: px(8)});
  let change = state.p - state.prior;
  if (!observed && Math.abs(change) > 0.005) pin(picture(MARKER[change > 0 ? 'up' : 'down'], {size: [px(8), px(7)]}), track, 'right', {gap: px(5)});
  return row;
}

export function look(node) {
  let {name, observed, states} = node.data;
  let border = observed ? 1.5 : 1;
  let height = 26 + 18 * states.length + 8;
  // The port is the outline (nodeColor); the body, the header and the rows lie on it
  let port = shape('rect', {size: [px(190), px(height)]});
  let body = pin(shape('rect', {size: [px(190 - 2 * border), px(height - 2 * border)], color: BODY}), port, 'center');
  let header = pin(shape('rect', {size: [px(190 - 2 * border), px(26 - border)], color: hex(observed ? EVIDENCE : '#e7dfc9')}), body, 'inside-top');
  if (!observed) pin(shape('rect', {size: [px(190 - 2 * border), px(1)], color: hex('#8d7f63')}), header, 'bottom');
  pin(text(name, {size: px(12.5), weight: 700}), header, 'inside-left', {gap: px(10 - border)});
  if (observed) pin(picture(EYE, {size: [px(18), px(12)]}), header, 'inside-right', {gap: px(9 - border)});
  // The rows from 3px under the header
  pin(stack('down', states.map(state => stateRow(state, observed, border))), header, 'bottom', {gap: px(3)});
  return port;
}

export const options = {
  theme: 'light',
  background: '#f4f1ea',
  nodeColor: node => hex(node.data.observed ? EVIDENCE : '#8d7f63'),
  linkColor: hex('#5c5240'),
  linkArrow: true,
  springLength: 12
};
