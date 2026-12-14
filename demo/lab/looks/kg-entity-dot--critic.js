// Critic's test: can link labels be made with the marks API today? Each link A->B becomes
// A->label->B, where `label` is a node whose look is a background pill with the predicate.
// The entity look is the developer's, imported unchanged.
import {shape, text, around} from 'ngraph.forcelayout.view';
import {nodes as entities, links as entityLinks, look as entityLook, options as base} from './kg-entity-dot.js';

const PREDICATE = {
  'Q7186->Q38104': 'award received',
  'Q7186->Q37463': 'spouse',
  'Q979->Q7186': 'discoverer or inventor',
  'Q37463->Q38104': 'award received'
};
const BACKGROUND = 0xfbfaf7ff;
const px = v => v / 5;

const labelNodes = entityLinks.map(([from, to]) => ({id: `${from}->${to}`, data: {predicate: PREDICATE[`${from}->${to}`], isLabel: true}}));
export const nodes = entities.concat(labelNodes);
export const links = entityLinks.flatMap(([from, to]) => [[from, `${from}->${to}`], [`${from}->${to}`, to]]);

export function look(node) {
  if (!node.data.isLabel) return entityLook(node);
  // The pill is the port: a link without a head runs to its middle, under it
  return around(shape('pill', {color: BACKGROUND}), text(node.data.predicate, {size: px(10), weight: 'italic 400'}), [px(3), px(1)]);
}

export const options = {
  ...base,
  nodeColor: () => BACKGROUND,
  // A head only where the second half of a link meets its entity
  linkArrow: link => (String(link.fromId).indexOf('->') > 0 ? 'to' : 'none')
};
