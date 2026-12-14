// Bayesian network belief box: a header with the variable's name (blue with an eye when it is
// observed), then one row per state: name, percentage, a belief bar, and a marker for the change
// from the prior. Scale: 1 px of the mockup = 0.1 unit.
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'smoker', data: {name: 'Smoker', observed: null, states: [{name: 'yes', p: 0.300, prior: 0.300}, {name: 'no', p: 0.700, prior: 0.700}]}},
  {id: 'pollution', data: {name: 'Pollution', observed: 'high', states: [{name: 'low', p: 0.0, prior: 0.900}, {name: 'high', p: 1.0, prior: 0.100}]}},
  {id: 'cancer', data: {name: 'Cancer', observed: null, states: [{name: 'true', p: 0.050, prior: 0.012}, {name: 'false', p: 0.950, prior: 0.988}]}},
  {id: 'xray', data: {name: 'X-ray', observed: null, states: [{name: 'positive', p: 0.225, prior: 0.110}, {name: 'negative', p: 0.775, prior: 0.890}]}}
];
export const links = [['smoker', 'cancer'], ['pollution', 'cancer'], ['cancer', 'xray']];

const px = 0.1;
const W = 190;
const SANS = 'system-ui, sans-serif';
const MONO = 'ui-monospace, Menlo, monospace';
const INK = '#3b3325', GREY = '#9a907c', EVIDENCE = '#3d5a80', EDGE = '#8d7f63';
const eye = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -6 18 12"><path d="M-8,0 C-5,-5 5,-5 8,0 C5,5 -5,5 -8,0 Z" fill="none" stroke="#fff" stroke-width="1.4"/><circle r="2.2" fill="#fff"/></svg>';
// (a triangle that points down: shapes can't be turned)
const down = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 7"><path d="M0,0 L8,0 L4,7 Z"/></svg>';

export function look(node) {
  let {name, observed, states} = node.data;
  let height = (26 + 18 * states.length + 8) * px;
  let box = shape('box', {size: [W * px, height], color: '#fffdf8', corner: 4 * px});

  // The header: round top corners, square bottom ones, a divider under it
  let fill = observed ? EVIDENCE : '#e7dfc9';
  let header = shape('box', {size: [W * px, 26 * px], corner: 4 * px, color: fill});
  pin(header, box, 'inside-top');
  pin(shape('rect', {size: [W * px, 13 * px], color: fill}), header, 'inside-bottom');
  if (!observed) pin(shape('rect', {size: [W * px, px], color: EDGE}), header, [0.5, 0]);
  pin(text(name, {size: 12.5 * px, font: SANS, weight: 700, color: observed ? '#ffffff' : INK}), header, 'inside-left', {gap: 10 * px});
  if (observed) pin(picture(eye, {size: [1.8, 1.2]}), header, 'inside-right', {gap: 9 * px});

  // A row per state: its name, its belief in percent, the bar, the change from the prior
  let rows = states.map(state => {
    let chosen = observed === state.name;
    let color = observed && !chosen ? GREY : INK;
    let weight = chosen ? 700 : 400;
    let row = shape('rect', {size: [W * px, 18 * px], color: 0});
    pin(text(state.name, {size: 11 * px, font: SANS, weight, color}), row, 'inside-left', {gap: 10 * px});
    pin(text((100 * state.p).toFixed(1), {size: 11 * px, font: MONO, weight, color}), row, [96 / W, 0.5], {anchor: 'right'});
    let track = shape('rect', {size: [66 * px, 10 * px], color: '#efe8d8'});
    pin(track, row, [104 / W, 0.5], {anchor: 'left'});
    if (state.p > 0) pin(shape('rect', {size: [66 * px * state.p, 10 * px], color: chosen ? EVIDENCE : '#c8a24a'}), track, 'inside-left');
    let change = state.p - state.prior;
    if (!observed && Math.abs(change) > 0.005) {
      let marker = change > 0
        ? shape('triangle', {size: [8 * px, 7 * px], color: '#c0392b'})
        : picture(down, {size: [8 * px, 7 * px], color: '#2471a3'});
      pin(marker, row, [179 / W, 0.5]);
    }
    return row;
  });
  pin(stack('down', rows), header, 'bottom', {gap: 3 * px});

  // The outline over everything (an observed node's is blue and thicker)
  pin(shape('box', {size: [W * px, height], color: 0, corner: 4 * px,
    stroke: observed ? {width: 1.5 * px, color: EVIDENCE} : {width: px, color: EDGE}}), box, 'center');
  return box;
}

export const options = {
  theme: 'light',
  background: '#f4f1ea',
  linkArrow: true,
  springLength: 12,
  view: {linkColor: 0x5c5240ff, linkWidth: 1.3, linkArrowSize: 9}
};
