// Package card: the name and version, chips of facts, an update hint, a vulnerability badge on
// the top border. Scale: 1 scene unit = 10 px of the mockup.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'my-shop-web', data: {name: 'my-shop-web', version: '1.4.2', kind: 'root', private: true, depCount: 34, license: null, size: null, latest: null, vulns: null}},
  {id: 'react-dom', data: {name: 'react-dom', version: '18.2.0', kind: 'direct', license: 'MIT', size: '130 kB', latest: '19.0.0', vulns: null}},
  {id: 'lodash', data: {name: 'lodash', version: '4.17.20', kind: 'direct', license: 'MIT', size: '72 kB', latest: '4.17.21', vulns: {count: 1, severity: 'high'}}},
  {id: 'scheduler', data: {name: 'scheduler', version: '0.23.0', kind: 'transitive', license: 'MIT', size: '5 kB', latest: null, vulns: null}}
];
export const links = [['my-shop-web', 'react-dom'], ['my-shop-web', 'lodash'], ['react-dom', 'scheduler']];
const vulnerablePath = {'my-shop-web->lodash': true};

const BG = 0x0d1117ff;
const MONO = 'ui-monospace, Menlo, monospace';
const KIND = {
  root: {fill: 0x0c2240ff, stroke: 0x2f81f7ff, width: 0.15, cube: '#58a6ff', chip: 0x132f57ff, chipStroke: 0x1f4f8fff},
  direct: {fill: 0x161b22ff, stroke: 0x30363dff, width: 0.1, cube: '#8b949e', chip: 0x21262dff, chipStroke: 0x30363dff},
  transitive: {fill: 0x0d1117ff, stroke: 0x3d444dff, width: 0.1, cube: '#6e7681', chip: 0x161b22ff, chipStroke: 0x30363dff}
};
const SEVERITY = {critical: 0x8e1519ff, high: 0xda3633ff, moderate: 0xd29922ff, low: 0x6e7681ff};
const cube = color => `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="-7 -7.5 14 15" fill="none" stroke="${color}" stroke-width="1.3" stroke-linejoin="round"><path d="M0,-6.5 L6,-3.3 V3.7 L0,6.9 L-6,3.7 V-3.3 Z M-6,-3.3 L0,0 L6,-3.3 M0,0 V6.9"/></svg>`;
const ARROW = '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="10" viewBox="-4 -5 8 10" fill="none" stroke="#d29922" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M0,4 V-3.5 M-3,-1 L0,-4 L3,-1"/></svg>';
const SHIELD = '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="10.5" viewBox="157 -5 8 10.5"><path d="M161,-5 L165,-3.5 V0 C165,3 163,4.5 161,5.5 C159,4.5 157,3 157,0 V-3.5 Z" fill="#fff"/></svg>';

// A pill around its content, with an outline: one pill of the outline's color around another
function chip(content, fill, pad, stroke) {
  let inner = around(shape('pill', {color: fill}), content, pad);
  return stroke ? around(shape('pill', {color: stroke}), inner, 0.1) : inner;
}

// A dashed outline: dashes in a row along each straight side (the round corners get none)
function dashes(card, [w, h], color) {
  let r = 0.25 * Math.min(w, h);
  let side = (length, direction) => {
    let n = Math.floor((length + 0.4) / 0.9);
    let dash = () => shape('rect', {size: direction === 'right' ? [0.5, 0.1] : [0.1, 0.5], color});
    return stack(direction, Array.from({length: n}, dash), {gap: 0.4});
  };
  for (let where of ['top', 'bottom']) pin(side(w - 2 * r, 'right'), card, where, {gap: -0.1});
  for (let where of ['left', 'right']) pin(side(h - 2 * r, 'down'), card, where, {gap: -0.1});
}

export function look(node) {
  let d = node.data, k = KIND[d.kind];
  let stroke = d.vulns ? 0xda3633ff : k.stroke;
  let card = shape('box', {size: [21, 6.4], color: k.fill});
  let edge = card;
  if (d.kind === 'transitive') dashes(card, [21, 6.4], k.stroke);
  else edge = around(shape('box', {color: stroke}), card, d.vulns ? 0.12 : k.width);

  let title = stack('right', [picture(cube(k.cube), {size: [1.4, 1.5]}), text(d.name, {size: 1.3, font: MONO, weight: 700})], {gap: 0.6});
  pin(title, card, 'inside-top-left', {gap: 1.25});
  let version = chip(text(d.version, {size: 1.05, font: MONO}), k.chip, [0.7, 0.17], k.chipStroke);
  pin(version, card, 'inside-top-right', {gap: 1.1});

  let facts = d.kind === 'root' ? ['private', d.depCount + ' deps'] : [d.license, d.size];
  let chips = stack('right', facts.filter(Boolean).map(f => chip(text(f, {size: 1.0}), k.chip, [0.8, 0.2])), {gap: 0.4});
  pin(chips, card, 'inside-bottom-left', {gap: 1.1});
  if (d.latest) {
    let hint = stack('right', [picture(ARROW, {size: [0.8, 1.0]}), text(d.latest, {size: 1.0, font: MONO})], {gap: 0.4});
    pin(chip(hint, 0x2d2205ff, [0.7, 0.2], 0x9e6a03ff), card, 'inside-bottom-right', {gap: 1.1});
  }
  if (d.vulns) {
    let label = stack('right', [picture(SHIELD, {size: [0.8, 1.05]}), text(`${d.vulns.count} ${d.vulns.severity}`, {size: 1.0, weight: 700})], {gap: 0.4});
    let badge = around(shape('pill', {color: BG}), around(shape('pill', {color: SEVERITY[d.vulns.severity]}), label, [0.7, 0.3]), 0.2);
    // Its middle on the top border, its right end 0.4 inside the card: one gap can't say both,
    // so a mark of no size marks the corner, and the badge goes left of it
    let corner = shape('rect', {size: 0, color: 0});
    pin(corner, edge, 'inside-top-right');
    pin(badge, corner, 'left', {gap: 0.4});
  }
  if (d.kind !== 'root') return edge;
  // The root glows: a ring of 35% blue, the background's color between it and the outline
  return around(shape('box'), around(shape('box', {color: BG}), edge, 0.075), 0.3);
}

export const options = {
  theme: 'dark',
  background: '#0d1117',
  // The port is drawn in the node's color, whatever color its shape mark has
  nodeColor: node => {
    let d = node.data;
    if (d.kind === 'root') return 0x2f81f759;
    if (d.kind === 'transitive') return KIND.transitive.fill;
    return d.vulns ? 0xda3633ff : KIND[d.kind].stroke;
  },
  linkColor: link => (vulnerablePath[link.fromId + '->' + link.toId] ? 0xf85149bf : 0x484f58ff),
  linkArrow: true,
  springLength: 10,
  margin: 3
};
