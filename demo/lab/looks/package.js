// npm packages, as an audit reads them: the name and version, the licence (in amber when it asks
// something of whoever ships the package, in red when it is missing or forbids that), the size
// on disk, and how many packages of the graph use it. The package nothing uses (the project, the
// package asked for) has a blue frame. Links run down from a package to those it depends on.
import {shape, text, stack, around, pin} from 'ngraph.forcelayout.view';
import {bytes} from '../fields.js';

export const title = 'npm packages';
export const about = 'Packages: name and version, licence, size, and how many packages use each';

export const fields = {
  name: {about: 'The package name', also: ['label', 'title'], required: true},
  version: {about: 'Its version', required: true},
  license: {about: 'Its licence, as an SPDX expression', also: ['licence', 'licenses']},
  size: {about: 'Its size in bytes', also: ['unpackedSize', 'bytes']}
};

const BACKGROUND = '#0d1117';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const INK = '#e6edf3', MUTED = '#8b949e';
// The licences that ask nothing of whoever ships the package but a notice
const PERMISSIVE = /^(MIT|MIT-0|ISC|0BSD|BSD-[1234]-Clause|Apache-2\.0|Unlicense|CC0-1\.0|BlueOak-1\.0\.0|Zlib|Python-2\.0|WTFPL|CC-BY-[34]\.0|Artistic-2\.0|BSL-1\.0|PSF-2\.0)$/i;
const RECIPROCAL = /^(LGPL|MPL|EPL|CDDL|GPL|AGPL|EUPL|OSL|CC-BY-SA)/i;
const LICENCE_COLORS = {notice: MUTED, reciprocal: '#d29922', none: '#f85149'};

export function look(node) {
  const d = node.data;
  const root = d.degree.in === 0;
  const title = stack('right', [
    text(d.name, {size: 1.3, weight: 700, font: MONO, color: INK}),
    text(d.version, {size: 1.05, weight: 400, font: MONO, color: MUTED})
  ], {gap: 0.6, align: 'baseline'});
  const facts = [];
  const licence = d.license ? String(d.license) : 'no licence';
  facts.push(text(licence, {size: 1, weight: 500, color: LICENCE_COLORS[kindOf(d.license)]}));
  if (typeof d.size === 'number') facts.push(text(bytes(d.size), {size: 1, weight: 400, color: MUTED}));
  if (d.degree.in > 1) facts.push(text(`used by ${d.degree.in}`, {size: 1, weight: 400, color: MUTED}));
  const content = stack('down', [title, stack('right', facts, {gap: 1, align: 'baseline'})], {gap: 0.45, align: 'start'});
  const card = around(shape('box', {
    color: root ? '#0c2240' : '#161b22', corner: 0.7,
    stroke: {width: root ? 0.18 : 0.1, color: root ? '#2f81f7' : '#30363d'}
  }), content, [1.2, 0.9]);
  // Links leave the middle of a card's bottom and come into the middle of its top
  pin(shape('rect', {size: 0, color: 0, end: 'out'}), card, [0.5, 0]);
  pin(shape('rect', {size: 0, color: 0, end: 'in'}), card, [0.5, 1]);
  return card;
}

// 'notice', 'reciprocal' or 'none' for an SPDX expression: of an OR, the kindest; of an AND, the
// strictest
function kindOf(expression) {
  if (!expression || /^(UNLICENSED|SEE LICENSE)/i.test(String(expression))) return 'none';
  const text = String(expression).replace(/[()]/g, ' ');
  const rank = {notice: 0, reciprocal: 1, none: 2};
  const one = id => (PERMISSIVE.test(id) ? 'notice' : RECIPROCAL.test(id) ? 'reciprocal' : 'none');
  const ofAnd = part => part.split(/\s+AND\s+/i).map(id => one(id.trim())).reduce((a, b) => (rank[a] >= rank[b] ? a : b));
  return text.split(/\s+OR\s+/i).map(ofAnd).reduce((a, b) => (rank[a] <= rank[b] ? a : b));
}

export const options = {
  // A package above the packages it depends on
  flow: 'down',
  theme: 'dark',
  background: BACKGROUND,
  linkColor: 0x6e7681cc,
  linkArrow: 'to',
  view: {
    linkWidth: {scene: 0.12},
    linkArrowSize: {scene: 0.8},
    linkPath: 'curve',
    linkEnd: (link, side) => (side === 'from' ? 'out' : 'in')
  }
};
