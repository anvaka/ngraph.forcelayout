// A card for any graph: the node's name, a dot in its group's color, and up to three more of its
// values, each under the attribute's name. Long values are cut; the whole node is a tap away.
import {shape, text, stack, around} from 'ngraph.forcelayout.view';
import {shown} from '../fields.js';

export const title = 'Card';
export const about = 'Any graph: the name, the group as a color, and up to three more values';

export const fields = {
  title: {about: 'The name on the card', also: ['label', 'name', 'title'], fallback: 'id'},
  group: {about: 'A kind of node; it colors the dot', also: ['group', 'community', 'modularity_class', 'cluster', 'category', 'type', 'kind', 'class', 'folder', 'subgraph', 'parent'], kind: 'category'},
  facts: {about: 'More values, up to three', many: 3}
};

const INK = '#1f2328', MUTED = '#59636e';

export function look(node) {
  const d = node.data;
  const title = text(cut(shown(d.title), 40), {size: 1.4, weight: 600, color: INK});
  const lines = [d.color ? stack('right', [shape('disc', {size: 0.9, color: d.color}), title], {gap: 0.6}) : title];
  for (const [name, value] of d.facts) {
    lines.push(stack('right', [
      text(cut(name, 18), {size: 1.1, weight: 400, color: MUTED}),
      text(cut(shown(value), 28), {size: 1.1, weight: 500, color: INK})
    ], {gap: 0.6, align: 'baseline'}));
  }
  const card = shape('box', {color: '#ffffff', corner: 0.6, stroke: {width: 0.1, color: '#d1d9e0'}});
  return around(card, stack('down', lines, {gap: 0.25, align: 'start'}), [1, 0.7]);
}

function cut(value, most) {
  return value.length > most ? value.slice(0, most - 1) + '…' : value;
}

export const options = {
  theme: 'light',
  background: '#f6f8fa',
  linkColor: 0x59636e99,
  view: {linkWidth: {scene: 0.12}, linkArrowSize: {scene: 0.8}}
};
