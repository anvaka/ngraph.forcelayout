// Knowledge graph entity: a dot sized by sitelinks and coloured by type, a focus ring on the
// focused entity, its name and "qid · type" beside it. Sizes are the mockup's pixels times S.
import {shape, text, pin, stack} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'Q7186', data: {label: 'Marie Curie', qid: 'Q7186', type: 'human', sitelinks: 290, focused: true}},
  {id: 'Q37463', data: {label: 'Pierre Curie', qid: 'Q37463', type: 'human', sitelinks: 120, focused: false}},
  {id: 'Q38104', data: {label: 'Nobel Prize in Physics', qid: 'Q38104', type: 'award', sitelinks: 160, focused: false}},
  {id: 'Q979', data: {label: 'Polonium', qid: 'Q979', type: 'chemical element', sitelinks: 40, focused: false}}
];
export const links = [['Q7186', 'Q38104'], ['Q7186', 'Q37463'], ['Q979', 'Q7186'], ['Q37463', 'Q38104']];

const S = 0.5;
const BG = '#fbfaf7';
const TYPES = {human: '#e4572e', award: '#e9a23b', 'chemical element': '#3a7ca5'};
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

export function look(node) {
  let {label, qid, type, sitelinks, focused} = node.data;
  let r = 4 + 0.65 * Math.sqrt(sitelinks);
  let color = TYPES[type] || '#8c8a84';
  // The port is the dot's halo, in the background's colour: links stop at it (r + 3), or just
  // outside the focus ring (r + 7)
  let port = shape('disc', {size: 2 * (focused ? r + 7 : r + 3) * S, color: BG});
  if (focused) {
    pin(shape('disc', {size: 2 * (r + 6) * S, color}), port);
    pin(shape('disc', {size: 2 * (r + 4) * S, color: BG}), port);
  }
  pin(shape('disc', {size: 2 * r * S, color}), port);
  let name = text(label, {size: 13 * S, weight: 600, color: '#1f2328'});
  let about = text(`${qid} · ${type}`, {size: 10 * S, font: MONO, weight: 400, color: '#8c8a84'});
  pin(name, port, 'right', {gap: 5 * S});
  stack('down', [name, about], {gap: 1.4 * S, align: 'start'});
  return port;
}

export const options = {
  theme: 'light',
  background: BG,
  linkColor: 0xb9b6aeff,
  springLength: 70,
  margin: 4,
  view: {linkWidth: 1.2, linkArrowSize: 8}
};
