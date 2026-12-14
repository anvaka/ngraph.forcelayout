// Pedigree individual (standard notation): a square, circle or diamond by sex, split into
// condition fills, a carrier dot, a deceased slash, a proband arrow with its P, then the id and
// the detail lines under the symbol. A union is a point where the lines meet, drawn as nothing.
// Scale: 1 px of the mockup = 0.25 unit.
import {shape, text, picture, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'I-1', data: {kind: 'person', label: 'I-1', sex: 'male', deceased: true, ageText: 'd. 2009 · 71 y',
    conditions: [{key: 'prostate', onset: 'prostate ca. 64'}, {key: 'pancreatic', onset: 'pancreatic ca. 70'}],
    carrier: false, proband: false, test: null}},
  {id: 'I-2', data: {kind: 'person', label: 'I-2', sex: 'female', deceased: false, ageText: '82 y',
    conditions: [], carrier: true, proband: false, test: 'E+ BRCA2'}},
  {id: 'U-1', data: {kind: 'union'}},
  {id: 'II-1', data: {kind: 'person', label: 'II-1', sex: 'female', deceased: false, ageText: '52 y',
    conditions: [{key: 'breast', onset: 'breast ca. 44'}], carrier: false, proband: true, test: 'E+ BRCA2'}},
  {id: 'II-2', data: {kind: 'person', label: 'II-2', sex: 'male', deceased: false, ageText: '49 y',
    conditions: [], carrier: false, proband: false, test: 'E− BRCA2'}}
];
export const links = [['I-1', 'U-1'], ['I-2', 'U-1'], ['U-1', 'II-1'], ['U-1', 'II-2']];
const legend = {prostate: '#2f5d8a', pancreatic: '#c98a1b', breast: '#b8475f'};

const px = 0.25;
const SERIF = '"Times New Roman", Times, serif';
const MONO = 'ui-monospace, Menlo, monospace';
const INK = '#1d1d1b';
const SYMBOL = {male: 'rect', female: 'disc', unknown: 'diamond'};
// The sweeps that split a symbol: whole, left and right halves, quadrants from the top left
const SPLITS = [null, null, [[180, 360], [0, 180]], [[270, 360], [0, 90], [90, 180]], [[270, 360], [0, 90], [90, 180], [180, 270]]];
// A slash and an arrow are lines at 45 degrees: no mark draws a line or turns a shape, so they
// are pictures. The arrow's tip is the top right corner of its box
const slash = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-32 -32 64 64"><path d="M-32 32 L32 -32" stroke="#000" stroke-width="2"/></svg>';
const arrow = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-26.7 0 26.7 26.7"><path d="M-26 26 L-7 7" stroke="#000" stroke-width="1.8"/><path d="M0 0 L-4.24 11.31 L-11.31 4.24 Z"/></svg>';

export function look(node) {
  let d = node.data;
  if (d.kind === 'union') return shape('disc', {size: 2 * px, color: 0});
  let kind = SYMBOL[d.sex] || 'diamond';
  // The outline is the port's stroke over a clear port, so the fills under it (layer -1) show
  let symbol = shape(kind, {size: 44 * px, color: 0, stroke: {width: 2 * px, color: INK}});
  pin(shape(kind, {size: 44 * px, color: '#ffffff', layer: -1}), symbol, 'center');
  let n = d.conditions.length;
  d.conditions.slice(0, 4).forEach((condition, i) => {
    let sweep = n > 1 ? SPLITS[n][i] : null;
    pin(shape(kind, {size: 44 * px, color: legend[condition.key], sweep, layer: -1}), symbol, 'center');
  });
  if (d.carrier) pin(shape('disc', {size: 13 * px, color: n ? '#ffffff' : INK}), symbol, 'center');
  if (d.deceased) pin(picture(slash, {size: 64 * px, color: INK}), symbol, 'center');
  if (d.proband) {
    // Its tip 3 px from the outline, along the diagonal to the lower left
    let shaft = picture(arrow, {size: 26.7 * px, color: INK});
    pin(shaft, symbol, 'bottom-left', {anchor: 'top-right', gap: 2.1 * px});
    pin(text('P', {size: 13 * px, font: SERIF, weight: 700, color: INK}), shaft, [0, 0], {anchor: 'right', offset: [-1.5 * px, 0]});
  }

  // The id, its first baseline 24 px under the symbol, then a line every 14 px
  let lines = [text(d.label, {size: 12 * px, font: SERIF, weight: 700, color: INK})];
  pin(lines[0], symbol, 'bottom', {anchor: 'baseline', gap: 24 * px});
  let details = [d.ageText, ...d.conditions.map(c => c.onset)].filter(Boolean)
    .map(line => text(line, {size: 11 * px, font: SERIF, weight: 400, color: '#3b3833'}));
  if (d.test) details.push(text(d.test, {size: 10.5 * px, font: MONO, weight: 400, color: '#3b3833'}));
  details.forEach(line => {
    pin(line, lines[lines.length - 1], 'baseline', {offset: [0, -14 * px]});
    lines.push(line);
  });
  return symbol;
}

export const options = {
  theme: 'light',
  background: '#fbfaf6',
  linkArrow: false,
  springLength: 18,
  view: {linkColor: 0x1d1d1bff, linkWidth: 1.6}
};
