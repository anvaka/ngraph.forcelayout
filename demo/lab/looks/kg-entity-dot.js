// Knowledge graph entity: a dot sized by sitelinks and coloured by type, the name and
// "qid · type" beside it, a ring around the focused entity. 1 scene unit = 2 px of the mockup.
import {shape, text, pin, stack} from 'ngraph.forcelayout.view';

const BACKGROUND = '#fbfaf7';
const TYPE_COLORS = {human: '#e4572e', award: '#e9a23b', 'chemical element': '#3a7ca5'};
const px = value => value / 2;

export const nodes = [
  {id: 'Q7186', data: {label: 'Marie Curie', qid: 'Q7186', type: 'human', sitelinks: 290, focused: true}},
  {id: 'Q37463', data: {label: 'Pierre Curie', qid: 'Q37463', type: 'human', sitelinks: 120, focused: false}},
  {id: 'Q38104', data: {label: 'Nobel Prize in Physics', qid: 'Q38104', type: 'award', sitelinks: 160, focused: false}},
  {id: 'Q979', data: {label: 'Polonium', qid: 'Q979', type: 'chemical element', sitelinks: 40, focused: false}}
];
export const links = [['Q7186', 'Q38104'], ['Q7186', 'Q37463'], ['Q979', 'Q7186'], ['Q37463', 'Q38104']];

export function look(node) {
  let {label, qid, type, sitelinks, focused} = node.data;
  let color = TYPE_COLORS[type] || '#8c8a84';
  let r = 4 + 0.65 * Math.sqrt(sitelinks);
  // The port is clear: links stop 3 px past the dot (7 px for the focused one, past its ring)
  let port = shape('disc', {size: px(2 * (r + (focused ? 7 : 3))), color: 0});
  // The dot with its 2.5 px halo in the background colour (a stroke is inside the outline)
  let dot = shape('disc', {size: px(2 * (r + 1.25)), color, stroke: {width: px(2.5), color: BACKGROUND}});
  pin(dot, port, 'center');
  if (focused) {
    let ring = shape('disc', {size: px(2 * (r + 6)), color: 0, stroke: {width: px(2), color}});
    pin(ring, port, 'center');
  }
  let name = text(label, {size: px(13), weight: 600, color: '#1f2328'});
  let about = text(`${qid} · ${type}`, {size: px(10), font: 'ui-monospace, Menlo, monospace', weight: 400, color: '#8c8a84'});
  // The name's capitals centred on the dot, 11 px past its edge; the second line's baseline 14 px lower
  pin(name, dot, 'right', {gap: px(11 - 1.25)});
  stack('down', [name, about], {align: 'start', gap: px(14 - 0.6 * 13 - 0.6 * 10 + 0.36 * 13 - 0.36 * 10)});
  return port;
}

export const options = {
  theme: 'light',
  background: BACKGROUND,
  linkColor: 0xb9b6aeff,
  linkArrow: true,
  springLength: 40,
  view: {linkWidth: 1.2, linkArrowSize: 8}
};
