// Bayesian network belief box: one bar per state, evidence shown in the header
import {shape, text, picture, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'smoker', data: {name: 'Smoker', observed: null, states: [{name: 'yes', p: 0.300, prior: 0.300}, {name: 'no', p: 0.700, prior: 0.700}]}},
  {id: 'pollution', data: {name: 'Pollution', observed: 'high', states: [{name: 'low', p: 0.0, prior: 0.900}, {name: 'high', p: 1.0, prior: 0.100}]}},
  {id: 'cancer', data: {name: 'Cancer', observed: null, states: [{name: 'true', p: 0.050, prior: 0.012}, {name: 'false', p: 0.950, prior: 0.988}]}},
  {id: 'xray', data: {name: 'X-ray', observed: null, states: [{name: 'positive', p: 0.225, prior: 0.110}, {name: 'negative', p: 0.775, prior: 0.890}]}}
];
export const links = [['smoker', 'cancer'], ['pollution', 'cancer'], ['cancer', 'xray']];

// One pixel of the mockup in scene units
const S = 0.1;
const W = 190;
const SANS = 'system-ui, sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const INK = '#3b3325', GREY = '#9a907c', EVIDENCE = '#3d5a80';
const EYE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -6 18 12" fill="none" stroke="#000" stroke-width="1.4"><path d="M-8,0 C-5,-5 5,-5 8,0 C5,5 -5,5 -8,0 Z"/><circle r="2.2" fill="#000"/></svg>';
const DOWN = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 7"><path d="M0,0 L8,0 L4,7 Z"/></svg>';

export function look(node) {
  let {name, observed, states} = node.data;
  let seen = observed !== null && observed !== undefined;
  let H = 26 + 18 * states.length + 8;
  let line = seen ? 1.5 : 1;
  // The outline is a box of its color, the fill a box inside it
  let box = shape('box', {size: [W * S, H * S], corner: 4 * S, color: seen ? EVIDENCE : '#8d7f63'});
  // Puts a mark's anchor at (x, y) of the mockup's box: from its top left corner, y down
  let at = (mark, x, y, anchor = 'center') => pin(mark, box, [x / W, 1 - y / H], {anchor});
  let rect = (width, height, color) => shape('rect', {size: [width * S, height * S], color});
  at(shape('box', {size: [(W - 2 * line) * S, (H - 2 * line) * S], corner: (4 - line) * S, color: '#fffdf8'}), W / 2, H / 2);

  // The header: round at the top only, so a square strip covers its lower corners
  let header = seen ? EVIDENCE : '#e7dfc9';
  at(shape('box', {size: [(W - 2 * line) * S, (26 - line) * S], corner: (4 - line) * S, color: header}), W / 2, (26 + line) / 2);
  at(rect(W - 2 * line, 10, header), W / 2, 21);
  if (!seen) at(rect(W - 2 * line, 1, '#8d7f63'), W / 2, 26);
  // Capitals are centred on a text's middle: its baseline is 0.36 of its size below it
  at(text(name, {size: 12.5 * S, font: SANS, weight: 700, color: seen ? '#ffffff' : INK}), 10, 17.5 - 0.36 * 12.5, 'left');
  if (seen) at(picture(EYE, {size: [18 * S, 12 * S], color: '#ffffff'}), 172, 13);

  states.forEach((state, i) => {
    let baseline = 42 + 18 * i;
    let mid = baseline - 0.36 * 11;
    let isObserved = seen && state.name === observed;
    let color = seen && !isObserved ? GREY : INK;
    let weight = isObserved ? 700 : 400;
    at(text(state.name, {size: 11 * S, font: SANS, weight, color}), 10, mid, 'left');
    at(text((state.p * 100).toFixed(1), {size: 11 * S, font: MONO, weight, color}), 96, mid, 'right');
    at(rect(66, 10, '#efe8d8'), 104, baseline - 4, 'left');
    let filled = state.p * 66;
    if (filled > 0.1) at(rect(filled, 10, isObserved ? EVIDENCE : '#c8a24a'), 104, baseline - 4, 'left');
    let change = state.p - state.prior;
    if (!seen && Math.abs(change) > 0.005) {
      // A shape's triangle points up; one that points down is a picture
      let marker = change > 0 ? shape('triangle', {size: [8 * S, 7 * S], color: '#c0392b'}) : picture(DOWN, {size: [8 * S, 7 * S], color: '#2471a3'});
      at(marker, 179, baseline - 2.5);
    }
  });
  return box;
}

export const options = {
  theme: 'light',
  background: '#f4f1ea',
  linkColor: 0x5c5240ff,
  linkArrow: true,
  springLength: 14,
  margin: 2,
  // linkWidth is in device pixels, the arrow's size in CSS pixels
  view: {linkWidth: 1.3 * (globalThis.devicePixelRatio || 1), linkArrowSize: 9}
};
