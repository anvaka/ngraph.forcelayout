// Pedigree individual: sex symbol, condition fills, carrier dot, deceased slash, proband arrow,
// the id and the detail lines under it. One design pixel is 0.25 scene units.
import {shape, text, picture, pin} from 'ngraph.forcelayout.view';

const S = 0.25;
const u = px => px * S;
const INK = '#1d1d1b';
const SERIF = 'serif';
const MONO = 'monospace';
const LEGEND = {prostate: '#2f5d8a', pancreatic: '#c98a1b', breast: '#b8475f'};

export const nodes = [
  {id: 'I-1', data: {kind: 'person', label: 'I-1', sex: 'male', deceased: true, ageText: 'd. 2009 · 71 y', conditions: [{key: 'prostate', onset: 'prostate ca. 64'}, {key: 'pancreatic', onset: 'pancreatic ca. 70'}], carrier: false, proband: false, test: null}},
  {id: 'I-2', data: {kind: 'person', label: 'I-2', sex: 'female', deceased: false, ageText: '82 y', conditions: [], carrier: true, proband: false, test: 'E+ BRCA2'}},
  {id: 'U-1', data: {kind: 'union'}},
  {id: 'II-1', data: {kind: 'person', label: 'II-1', sex: 'female', deceased: false, ageText: '52 y', conditions: [{key: 'breast', onset: 'breast ca. 44'}], carrier: false, proband: true, test: 'E+ BRCA2'}},
  {id: 'II-2', data: {kind: 'person', label: 'II-2', sex: 'male', deceased: false, ageText: '49 y', conditions: [], carrier: false, proband: false, test: 'E− BRCA2'}}
];
export const links = [['I-1', 'U-1'], ['I-2', 'U-1'], ['U-1', 'II-1'], ['U-1', 'II-2']];
const isUnion = id => nodes.find(n => n.id === id).data.kind === 'union';

const KIND = {male: 'rect', female: 'disc'};
// The parts of a symbol that 1, 2, 3 or 4 conditions fill: whole, halves, quadrants clockwise
// from the top left (degrees clockwise from the top)
const SPLITS = {1: [null], 2: [[180, 360], [0, 180]], 3: [[270, 360], [0, 90], [90, 180]], 4: [[270, 360], [0, 90], [90, 180], [180, 270]]};

// A line drawn at 45 degrees: marks are level, so the slash and the arrow are pictures
const SLASH = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-32 -32 64 64"><path d="M-32 32 L32 -32" stroke="${INK}" stroke-width="2"/></svg>`;
const ARROW = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><path d="M1 27 L20 8" stroke="${INK}" stroke-width="1.8"/><path d="M27 1 L22.76 12.32 L15.68 5.24 Z" fill="${INK}"/></svg>`;

function person(d) {
  let kind = KIND[d.sex] || 'diamond';
  // The outline is drawn inside the shape: 46 wide puts its 2 px on the design's 44 px outline
  let symbol = shape(kind, {size: u(46), color: '#ffffff', stroke: {width: u(2), color: INK}});
  let fills = d.conditions.slice(0, 4);
  fills.forEach((condition, i) => {
    let sweep = SPLITS[fills.length][i];
    pin(shape(kind, {size: u(46), color: LEGEND[condition.key], ...(sweep ? {sweep} : {})}), symbol, 'center');
  });
  if (d.carrier) pin(shape('disc', {size: u(13), color: fills.length ? '#ffffff' : INK}), symbol, 'center');
  if (d.deceased) pin(picture(SLASH, {size: u(64), name: 'deceased slash'}), symbol, 'center');
  if (d.proband) {
    // The tip 3 px off the outline, on the lower left
    let arrow = pin(picture(ARROW, {size: u(28), name: 'proband arrow'}), symbol, 'bottom-left', {anchor: [27 / 28, 27 / 28], gap: u(2.1)});
    pin(text('P', {size: u(13), font: SERIF, weight: 700, color: INK}), arrow, [1 / 28, 1 / 28], {offset: [-u(6), 0]});
  }

  // The id, its first baseline 24 px under the symbol, then a line every 14 px
  let lines = [text(d.label, {size: u(12), font: SERIF, weight: 700, color: INK})];
  let detail = (value, font, size) => value && lines.push(text(value, {size: u(size), font, weight: 400, color: '#3b3833'}));
  detail(d.ageText, SERIF, 11);
  d.conditions.forEach(condition => detail(condition.onset, SERIF, 11));
  detail(d.test, MONO, 10.5);
  pin(lines[0], symbol, 'center', {anchor: 'baseline', offset: [0, -u(22 + 24)]});
  for (let i = 1; i < lines.length; ++i) pin(lines[i], lines[i - 1], 'baseline', {anchor: 'baseline', offset: [0, -u(14)]});

  // Partner lines end at the middle of the side that faces the union, a child's line at the top
  pin(shape('rect', {size: u(1), color: 0, end: 'partner'}), symbol, [0, 0.5]);
  pin(shape('rect', {size: u(1), color: 0, end: 'partner'}), symbol, [1, 0.5]);
  pin(shape('rect', {size: u(1), color: 0, end: 'child'}), symbol, [0.5, 1]);
  return symbol;
}

export function look(node) {
  // The union is only the point where the lines meet: of no size, so they join there
  if (node.data.kind === 'union') return shape('disc', {size: 0, color: 0});
  return person(node.data);
}

export const options = {
  // Generations in rows: partners above their union, children under it
  flow: 'down',
  theme: 'light',
  background: '#fbfaf6',
  linkColor: 0x1d1d1bff,
  linkArrow: 'none',
  springLength: 10,
  view: {
    // Pedigree lines are horizontal and vertical only: partner lines out of the symbols' sides,
    // descent lines into their tops
    linkPath: 'elbow',
    linkCorner: 0,
    linkWidth: {scene: u(1.6)},
    // A link from a person goes to a union (partners); a link to a person comes from one (a child)
    linkEnd: (link, side) => (isUnion(side === 'from' ? link.fromId : link.toId) ? null : side === 'from' ? 'partner' : 'child')
  }
};
