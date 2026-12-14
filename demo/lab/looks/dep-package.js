// Package card: a cube pictogram, the name and a version chip, fact chips and an update chip,
// a vulnerability badge across the top border. Root, direct and transitive packages differ in
// colours. Sizes are the mockup's pixels times S.
import {shape, text, picture, around, pin, stack} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'my-shop-web', data: {name: 'my-shop-web', version: '1.4.2', kind: 'root', private: true, depCount: 34, license: null, size: null, latest: null, vulns: null}},
  {id: 'react-dom', data: {name: 'react-dom', version: '18.2.0', kind: 'direct', license: 'MIT', size: '130 kB', latest: '19.0.0', vulns: null}},
  {id: 'lodash', data: {name: 'lodash', version: '4.17.20', kind: 'direct', license: 'MIT', size: '72 kB', latest: '4.17.21', vulns: {count: 1, severity: 'high'}}},
  {id: 'scheduler', data: {name: 'scheduler', version: '0.23.0', kind: 'transitive', license: 'MIT', size: '5 kB', latest: null, vulns: null}}
];
export const links = [['my-shop-web', 'react-dom'], ['my-shop-web', 'lodash'], ['react-dom', 'scheduler']];

const S = 0.1;
const BG = '#0d1117';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
// Per kind: card fill, border, its width, cube, name, chip fill, chip border, chip text
const KINDS = {
  root: {fill: '#0c2240', line: '#2f81f7', width: 1.5, cube: '#58a6ff', name: '#e6edf3', chip: '#132f57', chipLine: '#1f4f8f', ink: '#a5c8ff'},
  direct: {fill: '#161b22', line: '#30363d', width: 1, cube: '#8b949e', name: '#e6edf3', chip: '#21262d', chipLine: '#30363d', ink: '#8b949e'},
  transitive: {fill: BG, line: '#3d444d', width: 1, cube: '#6e7681', name: '#9198a1', chip: '#161b22', chipLine: '#30363d', ink: '#6e7681'}
};
const SEVERITY = {critical: '#8e1519', high: '#da3633', moderate: '#d29922', low: '#6e7681'};
const cube = c => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -7.5 14 15"><path d="M0,-6.5 L6,-3.3 V3.7 L0,6.9 L-6,3.7 V-3.3 Z M-6,-3.3 L0,0 L6,-3.3 M0,0 V6.9" fill="none" stroke="${c}" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
const UP = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -5 8 10"><path d="M0,4 V-3.5 M-3,-1 L0,-4 L3,-1" fill="none" stroke="#d29922" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SHIELD = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="157 -5 8 10.5"><path d="M161,-5 L165,-3.5 V0 C165,3 163,4.5 161,5.5 C159,4.5 157,3 157,0 V-3.5 Z" fill="#fff"/></svg>';
const px = v => v * S;

// A pill around marks, with a border of `line` (shapes have no stroke: a pill under a pill)
function chip(content, fill, line, height, across = 8) {
  let inner = around(shape('pill', {color: fill}), content, [px(across), px((height - 12) / 2)]);
  return line ? around(shape('pill', {color: line}), inner, px(1)) : inner;
}

export function look(node) {
  let {name, version, kind, depCount, license, size, latest, vulns} = node.data;
  let k = KINDS[kind];
  let line = vulns ? '#da3633' : k.line, width = vulns ? 1.2 : k.width;
  let glow = kind === 'root' && shape('box', {size: [px(219), px(73)], corner: px(11.5), color: '#2f81f759'});
  let gap = kind === 'root' && shape('box', {size: [px(213), px(67)], corner: px(8.5), color: BG});
  // The port is the card's border; its fill goes over it
  let port = shape('box', {size: [px(210 + width), px(64 + width)], corner: px(8 + width / 2), color: line});
  if (glow) pin(gap, pin(glow, port));
  pin(shape('box', {size: [px(210 - width), px(64 - width)], corner: px(8 - width / 2), color: k.fill}), port);

  let icon = pin(picture(cube(k.cube), {size: [px(14), px(15)]}), port, 'inside-top-left', {gap: px(12)});
  pin(text(name, {size: px(13), font: MONO, weight: 700, color: k.name}), icon, 'right', {gap: px(6)});
  let tag = chip(text(version, {size: px(10.5), font: MONO, color: k.ink}), k.chip, k.chipLine, 15, 6);
  pin(tag, port, 'inside-top-right', {gap: px(10), offset: [0, px(-2)]});

  let facts = kind === 'root' ? ['private', `${depCount} deps`] : [license, size].filter(Boolean);
  let row = stack('right', facts.map(f => chip(text(f, {size: px(10), color: k.ink}), k.chip, null, 16)), {gap: px(4)});
  pin(row, port, 'inside-bottom-left', {gap: px(10), offset: [px(2), 0]});
  if (latest) {
    let hint = stack('right', [picture(UP, {size: [px(8), px(10)]}), text(latest, {size: px(10), font: MONO, color: '#d29922'})], {gap: px(3)});
    pin(chip(hint, '#2d2205', '#9e6a03', 14, 7), port, 'inside-bottom-right', {gap: px(10)});
  }
  if (vulns) {
    let label = stack('right', [picture(SHIELD, {size: [px(8), px(10.5)]}), text(`${vulns.count} ${vulns.severity}`, {size: px(10), weight: 700, color: '#ffffff'})], {gap: px(4)});
    let badge = around(shape('pill', {size: [px(58), px(18)], color: SEVERITY[vulns.severity]}), label);
    pin(around(shape('pill', {color: BG}), badge, px(2)), port, [1, 1], {anchor: [1, 0.5], offset: [px(-2), 0]});
  }
  return port;
}

const VULNERABLE = new Set(nodes.filter(n => n.data.vulns).map(n => n.id));
export const options = {
  theme: 'dark',
  background: BG,
  linkColor: link => (VULNERABLE.has(link.toId) ? 0xf85149bf : 0x484f58ff),
  springLength: 14,
  margin: 3,
  view: {linkWidth: 1.5, linkArrowSize: 8},
  marks: {minPixels: 3, fullPixels: 4, pictureMinPixels: 3, pictureFullPixels: 4}
};
