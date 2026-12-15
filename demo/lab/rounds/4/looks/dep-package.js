// Package cards of an npm-style audit view: name and version, fact chips, an update hint, a
// vulnerability badge on the top border. Links run from the bottom middle of the dependent to
// the top middle of the dependency, with the semver range in a pill. 1 scene unit = 10 px.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

const u = px => px * 0.1;
const BG = '#0d1117';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

export const nodes = [
  {id: 'my-shop-web', data: {name: 'my-shop-web', version: '1.4.2', kind: 'root', private: true, depCount: 34, license: null, size: null, latest: null, vulns: null}},
  {id: 'react-dom', data: {name: 'react-dom', version: '18.2.0', kind: 'direct', license: 'MIT', size: '130 kB', latest: '19.0.0', vulns: null}},
  {id: 'lodash', data: {name: 'lodash', version: '4.17.20', kind: 'direct', license: 'MIT', size: '72 kB', latest: '4.17.21', vulns: {count: 1, severity: 'high'}}},
  {id: 'scheduler', data: {name: 'scheduler', version: '0.23.0', kind: 'transitive', license: 'MIT', size: '5 kB', latest: null, vulns: null}}
];

export const links = [
  ['my-shop-web', 'react-dom', {range: '^18.2.0', vulnerablePath: false}],
  ['my-shop-web', 'lodash', {range: '^4.17.20', vulnerablePath: true}],
  ['react-dom', 'scheduler', {range: '^0.23.0', vulnerablePath: false, transitive: true}]
];

// The colors of each kind of package
const KINDS = {
  root: {fill: '#0c2240', stroke: '#2f81f7', width: 1.5, cube: '#58a6ff', name: '#e6edf3', chip: '#132f57', chipStroke: '#1f4f8f', chipText: '#a5c8ff'},
  direct: {fill: '#161b22', stroke: '#30363d', width: 1, cube: '#8b949e', name: '#e6edf3', chip: '#21262d', chipStroke: '#30363d', chipText: '#8b949e'},
  transitive: {fill: BG, stroke: '#3d444d', width: 1, dash: [u(5), u(4)], cube: '#6e7681', name: '#9198a1', chip: '#161b22', chipStroke: '#30363d', chipText: '#6e7681'}
};
const SEVERITY = {critical: '#8e1519', high: '#da3633', moderate: '#d29922', low: '#6e7681'};

const cube = color => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -7.5 14 15"><path d="M0,-6.5 L6,-3.3 V3.7 L0,6.9 L-6,3.7 V-3.3 Z M-6,-3.3 L0,0 L6,-3.3 M0,0 V6.9" fill="none" stroke="${color}" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
const upArrow = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 10"><path d="M4,9 V1.5 M1,4 L4,1 L7,4" fill="none" stroke="#d29922" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const shield = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 10.5"><path d="M4,0 L8,1.5 V5 C8,8 6,9.5 4,10.5 C2,9.5 0,8 0,5 V1.5 Z" fill="#ffffff"/></svg>';

// A pill `height` px high around marks, `across` px of room at each end
function chip(content, height, across, fill, stroke) {
  let pill = shape('pill', {color: fill, stroke: stroke ? {width: u(1), color: stroke} : null});
  return around(pill, content, [u(across), (u(height) - u(12)) / 2]);
}

// A point of the card `x` px from its left and `y` px from its top
const at = (x, y) => [x / 210, 1 - y / 64];

export function look(node) {
  let d = node.data;
  let k = KINDS[d.kind];
  let vulnerable = !!d.vulns;
  let card = shape('box', {size: [u(210), u(64)], corner: u(8), color: k.fill, stroke: {
    width: u(vulnerable ? 1.2 : k.width), color: vulnerable ? '#da3633' : k.stroke, dash: k.dash || null}});
  if (d.kind === 'root') {
    // The glow: a ring 3 px wide, 3 px outside the card
    pin(shape('box', {size: [u(219), u(73)], corner: u(11.5), color: 0, stroke: {width: u(3), color: '#2f81f759'}, layer: -1}), card, 'center');
  }
  // Row 1: the cube, the name, the version
  pin(picture(cube(k.cube), {size: [u(14), u(15)]}), card, at(19, 20));
  let name = text(d.name, {size: u(13), weight: 700, font: MONO, color: k.name});
  pin(name, card, 'inside-left', {axis: 'x', gap: u(32)});
  pin(name, card, at(0, 24.5), {anchor: 'baseline', axis: 'y'});
  let version = chip(text(d.version, {size: u(10.5), font: MONO, weight: 400, color: k.chipText}), 17, 7, k.chip, k.chipStroke);
  pin(version, card, 'inside-top-right', {gap: u(10), offset: [0, -u(2)]});

  // Row 2: the facts, the update
  let facts = d.kind === 'root' ? ['private', `${d.depCount} deps`] : [d.license, d.size].filter(Boolean);
  let row = stack('right', facts.map(fact => chip(text(fact, {size: u(10), weight: 400, color: k.chipText}), 16, 8, k.chip)), {gap: u(4)});
  pin(row, card, 'inside-bottom-left', {gap: u(10), offset: [u(2), 0]});
  if (d.latest) {
    let hint = stack('right', [picture(upArrow, {size: [u(8), u(10)]}), text(d.latest, {size: u(10), font: MONO, weight: 400, color: '#d29922'})], {gap: u(3)});
    pin(chip(hint, 16, 7, '#2d2205', '#9e6a03'), card, 'inside-bottom-right', {gap: u(10)});
  }

  // The vulnerability badge, on the top border, 4 px in from the right; a 2 px ring of the
  // background around it
  if (vulnerable) {
    let words = text(`${d.vulns.count} ${d.vulns.severity}`, {size: u(10), weight: 700, color: '#ffffff'});
    let content = stack('right', [picture(shield, {size: [u(8), u(10.5)]}), words], {gap: u(4)});
    let badge = around(shape('pill', {color: SEVERITY[d.vulns.severity], stroke: {width: u(2), color: BG}}), content, [u(9), u(4)]);
    pin(badge, card, [1, 1], {anchor: [1, 0.5], offset: [-u(3), 0]});
  }

  // Where links end: the middle of the bottom edge (out) and of the top edge (in)
  pin(shape('rect', {size: u(1), color: 0, end: 'out'}), card, [0.5, 0]);
  pin(shape('rect', {size: u(1), color: 0, end: 'in'}), card, [0.5, 1]);
  return card;
}

// The range of a link, in a pill at its middle
export function linkLook(link) {
  let red = link.data.vulnerablePath;
  let range = text(link.data.range, {size: u(10), font: MONO, weight: 400, color: red ? '#ff7b72' : '#8b949e'});
  let pill = shape('pill', {color: BG, stroke: {width: u(1), color: red ? '#6e2b2b' : '#30363d'}});
  return around(pill, range, [u(7), u(1.5)]);
}

export const options = {
  theme: 'dark',
  background: BG,
  linkColor: link => (link.data.vulnerablePath ? 0xf85149bf : 0x484f58ff),
  linkArrow: 'to',
  springLength: 22,
  margin: 2,
  view: {
    linkWidth: {scene: u(1.5)},
    linkArrowSize: {scene: u(8)},
    linkDash: link => (link.data.transitive ? {scene: [u(5), u(4)]} : null),
    linkEnd: (link, side) => (side === 'from' ? 'out' : 'in')
  }
};
