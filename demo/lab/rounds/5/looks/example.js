// An example look module for the marks lab: an icon in a disc, the name under it
import {shape, text, picture, around, pin} from 'ngraph.forcelayout.view';

const bolt = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>';

export const nodes = [
  {id: 'a', data: {label: 'Power cut'}},
  {id: 'b', data: {label: 'Schools close'}},
  {id: 'c', data: {label: 'Repair costs'}}
];
export const links = [['a', 'b'], ['a', 'c']];

export function look(node) {
  let disc = around(shape('disc'), picture(bolt, {size: 5, tint: 'auto'}), 1.6);
  pin(text(node.data.label, {size: 2.2}), disc, 'bottom', {gap: 0.7});
  return disc;
}

export const options = {theme: 'light', nodeColor: () => 0xf3929fff};
