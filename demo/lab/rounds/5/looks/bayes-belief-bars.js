// Bayesian network belief box: a header with the variable's name (blue with an eye when it is
// observed), one row per state with its probability, a belief bar and a change marker.
// Scale: 1 scene unit = 10 px of the design (the box is 19 units wide).
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'smoker', data: {name: 'Smoker', observed: null, states: [{name: 'yes', p: 0.300, prior: 0.300}, {name: 'no', p: 0.700, prior: 0.700}]}},
  {id: 'pollution', data: {name: 'Pollution', observed: 'high', states: [{name: 'low', p: 0.0, prior: 0.900}, {name: 'high', p: 1.0, prior: 0.100}]}},
  {id: 'cancer', data: {name: 'Cancer', observed: null, states: [{name: 'true', p: 0.050, prior: 0.012}, {name: 'false', p: 0.950, prior: 0.988}]}},
  {id: 'xray', data: {name: 'X-ray', observed: null, states: [{name: 'positive', p: 0.225, prior: 0.110}, {name: 'negative', p: 0.775, prior: 0.890}]}}
];
export const links = [['smoker', 'cancer'], ['pollution', 'cancer'], ['cancer', 'xray']];

const INK = '#3b3325', GREY = '#9a907c', EVIDENCE = '#3d5a80';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const WIDTH = 19, HEADER = 2.6, ROW = 1.8;
const eye = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -6 18 12" fill="none" stroke="#fff" stroke-width="1.4"><path d="M-8,0 C-5,-5 5,-5 8,0 C5,5 -5,5 -8,0 Z"/><circle r="2.2" fill="#fff"/></svg>';

export function look(node) {
  let {name, observed, states} = node.data;
  let box = shape('box', {
    size: [WIDTH, HEADER + ROW * states.length + 0.8], corner: 0.4, color: '#fffdf8',
    stroke: observed ? {width: 0.15, color: EVIDENCE} : {width: 0.1, color: '#8d7f63'}
  });
  // The header: rounded on top with the box, square below
  let fill = observed ? EVIDENCE : '#e7dfc9';
  let header = shape('box', {size: [WIDTH, HEADER], corner: 0.4, color: fill});
  pin(header, box, 'inside-top');
  pin(shape('rect', {size: [WIDTH, HEADER / 2], color: fill}), header, 'inside-bottom');
  if (!observed) pin(shape('rect', {size: [WIDTH, 0.1], color: '#8d7f63'}), header, 'bottom', {anchor: 'center'});
  pin(text(name, {size: 1.25, weight: 700, color: observed ? '#ffffff' : INK}), header, 'inside-left', {gap: 1});
  if (observed) pin(picture(eye, {size: [1.8, 1.2]}), header, 'inside-right', {gap: 0.9});
  let rows = states.map(state => stateRow(state, observed));
  pin(stack('down', rows), header, 'bottom', {gap: 0.3});
  return box;
}

function stateRow(state, observed) {
  let row = shape('rect', {size: [WIDTH, ROW], color: 0});
  let chosen = observed === state.name;
  let color = observed && !chosen ? GREY : INK;
  let weight = chosen ? 700 : 400;
  pin(text(state.name, {size: 1.1, weight, color}), row, 'inside-left', {gap: 1});
  pin(text((100 * state.p).toFixed(1), {size: 1.1, font: MONO, weight, color}), row, [9.6 / WIDTH, 0.5], {anchor: 'right'});
  let track = shape('rect', {size: [6.6, 1], color: '#efe8d8'});
  pin(track, row, [10.4 / WIDTH, 0.5], {anchor: 'left'});
  pin(shape('rect', {size: [6.6 * state.p, 1], color: chosen ? EVIDENCE : '#c8a24a'}), track, 'inside-left');
  let change = state.p - state.prior;
  if (!observed && Math.abs(change) > 0.005) {
    // up: a triangle; down: the lower half of a diamond, whose box reaches as far above
    let marker = change > 0
      ? shape('triangle', {size: [0.8, 0.7], color: '#c0392b'})
      : shape('diamond', {size: [0.8, 1.4], sweep: [90, 270], color: '#2471a3'});
    pin(marker, row, [17.9 / WIDTH, 0.5], {offset: [0, change > 0 ? 0 : 0.35]});
  }
  return row;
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
