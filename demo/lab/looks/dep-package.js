// Package card: the name and version, fact chips, an update hint, and a vulnerability badge
// that straddles the card's top edge (dep-package)
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'my-shop-web', data: {name: 'my-shop-web', version: '1.4.2', kind: 'root', private: true, depCount: 34, license: null, size: null, latest: null, vulns: null}},
  {id: 'react-dom', data: {name: 'react-dom', version: '18.2.0', kind: 'direct', license: 'MIT', size: '130 kB', latest: '19.0.0', vulns: null}},
  {id: 'lodash', data: {name: 'lodash', version: '4.17.20', kind: 'direct', license: 'MIT', size: '72 kB', latest: '4.17.21', vulns: {count: 1, severity: 'high'}}},
  {id: 'scheduler', data: {name: 'scheduler', version: '0.23.0', kind: 'transitive', license: 'MIT', size: '5 kB', latest: null, vulns: null}}
];
export const links = [['my-shop-web', 'react-dom'], ['my-shop-web', 'lodash'], ['react-dom', 'scheduler']];
const linkData = {
  'my-shop-web->react-dom': {range: '^18.2.0', vulnerablePath: false},
  'my-shop-web->lodash': {range: '^4.17.20', vulnerablePath: true},
  'react-dom->scheduler': {range: '^0.23.0', vulnerablePath: false, transitive: true}
};

const BACKGROUND = '#0d1117';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
// Scene units per pixel of the design: a card (210 px) is 21 units wide
const px = value => value * 0.1;

const KINDS = {
  root: {fill: '#0c2240', stroke: '#2f81f7', width: 1.5, cube: '#58a6ff', name: '#e6edf3', chip: '#132f57', chipStroke: '#1f4f8f', ink: '#a5c8ff'},
  direct: {fill: '#161b22', stroke: '#30363d', width: 1, cube: '#8b949e', name: '#e6edf3', chip: '#21262d', chipStroke: '#30363d', ink: '#8b949e'},
  transitive: {fill: BACKGROUND, stroke: '#3d444d', width: 1, dash: [5, 4], cube: '#6e7681', name: '#9198a1', chip: '#161b22', chipStroke: '#30363d', ink: '#6e7681'}
};
const SEVERITY = {critical: '#8e1519', high: '#da3633', moderate: '#d29922', low: '#6e7681'};

const CUBE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6.7 -7.2 13.4 14.8"><path d="M0,-6.5 L6,-3.3 V3.7 L0,6.9 L-6,3.7 V-3.3 Z M-6,-3.3 L0,0 L6,-3.3 M0,0 V6.9" fill="none" stroke="#000" stroke-width="1.3" stroke-linejoin="round"/></svg>';
const ARROW = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.8 0.2 7.6 9.6"><path d="M3,9 V1.5 M0,4 L3,1 L6,4" fill="none" stroke="#000" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SHIELD = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -5 8 10.5"><path d="M0,-5 L4,-3.5 V0 C4,3 2,4.5 0,5.5 C-2,4.5 -4,3 -4,0 V-3.5 Z" fill="#000"/></svg>';

// A pill around a text: `high` px tall, `pad` px at each end
function chip(value, {font, size, fill, stroke, color, high, pad}) {
  let label = text(value, {size: px(size), font, weight: 400, color});
  return around(shape('pill', {color: fill, stroke: stroke && {width: px(1), color: stroke}}), label, [px(pad), px((high - 1.2 * size) / 2)]);
}

export function look(node) {
  let d = node.data;
  let k = KINDS[d.kind];
  let card = shape('box', {
    size: [px(210), px(64)], corner: px(8), color: k.fill,
    stroke: d.vulns ? {width: px(1.2), color: '#da3633'} : {width: px(k.width), color: k.stroke, dash: k.dash && k.dash.map(px)}
  });
  if (d.kind === 'root') {
    // A glow 3 px outside the card
    pin(shape('box', {size: [px(219), px(73)], corner: px(11.5), color: 0, stroke: {width: px(3), color: '#2f81f759'}}), card, 'center');
  }
  // Row 1: the cube and the name; the version on the right
  let name = text(d.name, {size: px(13), font: MONO, weight: 700, color: k.name});
  let title = stack('right', [picture(CUBE, {size: [px(13.4), px(14.8)], color: k.cube}), name], {gap: px(6.3)});
  pin(title, card, 'inside-top-left', {gap: px(12.2), offset: [px(0.1), 0]});
  let version = chip(d.version, {font: MONO, size: 10.5, fill: k.chip, stroke: k.chipStroke, color: k.ink, high: 17, pad: 7});
  pin(version, card, 'inside-right', {gap: px(10), axis: 'x'});
  pin(version, name, 'center', {axis: 'y'});
  // Row 2: facts on the left, the update on the right
  let facts = d.kind === 'root' ? ['private', `${d.depCount} deps`] : [d.license, d.size];
  let chips = facts.filter(Boolean).map(fact => chip(fact, {size: 10, fill: k.chip, color: k.ink, high: 16, pad: 8}));
  pin(stack('right', chips, {gap: px(4)}), card, 'inside-bottom-left', {gap: px(10), offset: [px(2), 0]});
  if (d.latest) {
    let hint = stack('right', [
      picture(ARROW, {size: [px(7.6), px(9.6)], color: '#d29922'}),
      text(d.latest, {size: px(10), font: MONO, weight: 400, color: '#d29922'})
    ], {gap: px(3)});
    let update = around(shape('pill', {color: '#2d2205', stroke: {width: px(1), color: '#9e6a03'}}), hint, [px(7), px(2)]);
    pin(update, card, 'inside-bottom-right', {gap: px(10)});
  }
  if (d.vulns) {
    // On the top edge, its right end 4 px inside the card's
    let words = stack('right', [
      picture(SHIELD, {size: [px(8), px(10.5)], color: '#ffffff'}),
      text(`${d.vulns.count} ${d.vulns.severity}`, {size: px(10), weight: 700, color: '#ffffff'})
    ], {gap: px(4)});
    let badge = around(shape('pill', {size: [px(60), px(20)], color: SEVERITY[d.vulns.severity], stroke: {width: px(2), color: BACKGROUND}}), words);
    pin(badge, card, [1, 1], {anchor: 'right', offset: [-px(3), 0]});
  }
  return card;
}

export const options = {
  theme: 'dark',
  background: BACKGROUND,
  linkColor: link => (linkData[`${link.fromId}->${link.toId}`].vulnerablePath ? 0xf85149bf : 0x484f58ff),
  linkArrow: true,
  springLength: 20,
  margin: 3,
  view: {linkWidth: 1.5, linkArrowSize: 8}
};
