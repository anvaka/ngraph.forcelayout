// Knowledge graph entity: a dot (size by sitelinks, colour by type), a focus ring on the focused
// entity, the name and "QID · type" to the right of the dot. Links are directed, with the
// predicate on them. Scale: 1 scene unit = 5 px of the mockup.
import {shape, text, pin} from 'ngraph.forcelayout.view';

const PX = 1 / 5;
const BACKGROUND = '#fbfaf7';
const TYPE_COLOR = {human: '#e4572e', award: '#e9a23b', 'chemical element': '#3a7ca5'};

export const nodes = [
  {id: 'Q7186', data: {label: 'Marie Curie', qid: 'Q7186', type: 'human', sitelinks: 290, focused: true}},
  {id: 'Q37463', data: {label: 'Pierre Curie', qid: 'Q37463', type: 'human', sitelinks: 120, focused: false}},
  {id: 'Q38104', data: {label: 'Nobel Prize in Physics', qid: 'Q38104', type: 'award', sitelinks: 160, focused: false}},
  {id: 'Q979', data: {label: 'Polonium', qid: 'Q979', type: 'chemical element', sitelinks: 40, focused: false}}
];

export const links = [
  ['Q7186', 'Q38104', {predicate: 'award received'}],
  ['Q7186', 'Q37463', {predicate: 'spouse'}],
  ['Q979', 'Q7186', {predicate: 'discoverer or inventor'}],
  ['Q37463', 'Q38104', {predicate: 'award received'}]
];

export function look(node) {
  let {label, qid, type, sitelinks, focused} = node.data;
  let color = TYPE_COLOR[type] || '#8c8a84';
  let r = 4 + 0.65 * Math.sqrt(sitelinks);
  // The port is clear: links stop at the halo (r + 3) or outside the focus ring (r + 7)
  let port = shape('disc', {size: 2 * (focused ? r + 7 : r + 3) * PX, color: 0});
  // The dot, with a halo of the background's colour (the SVG stroke is centred on r)
  let dot = pin(shape('disc', {size: 2 * (r + 1.25) * PX, color, stroke: {width: 2.5 * PX, color: BACKGROUND}}), port, 'center');
  let beside = dot, gap = 8 - 1.25;
  if (focused) {
    beside = pin(shape('disc', {size: 2 * (r + 6) * PX, color: 0, stroke: {width: 2 * PX, color}}), port, 'center');
    gap = 5;
  }
  let name = text(label, {size: 13 * PX, weight: 600, color: '#1f2328'});
  pin(name, beside, 'right', {gap: gap * PX});
  let about = text(`${qid} · ${type}`, {size: 10 * PX, font: 'ui-monospace, Menlo, monospace', weight: 400, color: '#8c8a84'});
  pin(about, name, 'baseline', {anchor: 'baseline', offset: [0, -14 * PX], axis: 'y'});
  pin(about, name, 'inside-left', {axis: 'x'});
  return port;
}

export function linkLook(link) {
  let predicate = text(link.data.predicate, {size: 10 * PX, weight: 'italic 400', color: '#8c8a84'});
  return {mark: predicate, turn: 'readable', offset: [0, 2 * PX], clear: true};
}

export const options = {
  theme: 'light',
  background: BACKGROUND,
  linkColor: 0xb9b6aeff,
  linkArrow: 'to',
  springLength: 30,
  margin: 3,
  view: {
    linkWidth: {scene: 1.2 * PX},
    linkArrowSize: {scene: 8 * PX}
  }
};
