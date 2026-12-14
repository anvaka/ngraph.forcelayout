// Knowledge graph entity: a dot sized by sitelinks and coloured by type, a focus ring on the
// focused entity, the name beside the dot and the id and type under the name.
import {shape, text, pin, stack} from 'ngraph.forcelayout.view';

const spec = [
  {id: 'Q7186', data: {label: 'Marie Curie', qid: 'Q7186', type: 'human', sitelinks: 290, focused: true}},
  {id: 'Q37463', data: {label: 'Pierre Curie', qid: 'Q37463', type: 'human', sitelinks: 120, focused: false}},
  {id: 'Q38104', data: {label: 'Nobel Prize in Physics', qid: 'Q38104', type: 'award', sitelinks: 160, focused: false}},
  {id: 'Q979', data: {label: 'Polonium', qid: 'Q979', type: 'chemical element', sitelinks: 40, focused: false}}
];
export const nodes = spec;
export const links = [['Q7186', 'Q38104'], ['Q7186', 'Q37463'], ['Q979', 'Q7186'], ['Q37463', 'Q38104']];

// The design is in pixels; a scene unit is 5 of them
const px = v => v / 5;
const BACKGROUND = 0xfbfaf7ff;
const TYPE_COLOR = {human: 0xe4572eff, award: 0xe9a23bff, 'chemical element': 0x3a7ca5ff};
const OTHER = 0x8c8a84ff;

export function look(node) {
  let {label, qid, type, sitelinks, focused} = node.data;
  let color = TYPE_COLOR[type] || OTHER;
  let r = 4 + 0.65 * Math.sqrt(sitelinks);
  // The port is the dot with its halo (and its focus ring): links stop there. It has the
  // background's color, so the halo separates the dot from the links under it
  let port = shape('disc', {size: px(2 * (r + (focused ? 7 : 3))), color: BACKGROUND});
  if (focused) {
    // A ring 2px wide at r + 5: a disc of the dot's color, the background's color inside it
    pin(shape('disc', {size: px(2 * (r + 6)), color}), port, 'center');
    pin(shape('disc', {size: px(2 * (r + 4)), color: BACKGROUND}), port, 'center');
  }
  // The dot: its 2.5px halo stroke takes 1.25px off its fill
  let dot = pin(shape('disc', {size: px(2 * (r - 1.25)), color}), port, 'center');
  let name = text(label, {size: px(13), weight: 600});
  let about = text(`${qid} · ${type}`, {size: px(10), font: 'ui-monospace, Menlo, monospace', weight: 400});
  // The name's left edge 11px past the dot's edge (r), its capitals centred on the dot
  pin(name, dot, 'right', {gap: px(12.25)});
  stack('down', [name, about], {gap: px(1.3), align: 'start'});
  return port;
}

export const options = {
  theme: 'light',
  background: '#fbfaf7',
  // The port's own color (shape({color})) is not what the view draws it with: this is
  nodeColor: () => BACKGROUND,
  linkColor: 0xb9b6aeff,
  linkArrow: true,
  springLength: 30
};
