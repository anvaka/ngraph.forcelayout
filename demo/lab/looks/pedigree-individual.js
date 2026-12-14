// Pedigree individual: a square (male), circle (female) or diamond (unknown) with a 2px outline,
// condition fills (whole, halves, quadrants), a carrier dot, a deceased slash, a proband arrow
// with its P, and the id and detail lines under it. The union node is drawn as nothing. Sizes
// are the mockup's pixels times S.
import {shape, text, picture, pin, stack} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'I-1', data: {kind: 'person', label: 'I-1', sex: 'male', deceased: true, ageText: 'd. 2009 · 71 y', conditions: [{key: 'prostate', onset: 'prostate ca. 64'}, {key: 'pancreatic', onset: 'pancreatic ca. 70'}], carrier: false, proband: false, test: null}},
  {id: 'I-2', data: {kind: 'person', label: 'I-2', sex: 'female', deceased: false, ageText: '82 y', conditions: [], carrier: true, proband: false, test: 'E+ BRCA2'}},
  {id: 'U-1', data: {kind: 'union'}},
  {id: 'II-1', data: {kind: 'person', label: 'II-1', sex: 'female', deceased: false, ageText: '52 y', conditions: [{key: 'breast', onset: 'breast ca. 44'}], carrier: false, proband: true, test: 'E+ BRCA2'}},
  {id: 'II-2', data: {kind: 'person', label: 'II-2', sex: 'male', deceased: false, ageText: '49 y', conditions: [], carrier: false, proband: false, test: 'E− BRCA2'}}
];
export const links = [['I-1', 'U-1'], ['I-2', 'U-1'], ['U-1', 'II-1'], ['U-1', 'II-2']];

const S = 0.25;
const INK = '#1d1d1b';
const LEGEND = {prostate: '#2f5d8a', pancreatic: '#c98a1b', breast: '#b8475f'};
const SYMBOL = {male: 'rect', female: 'disc'};
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const px = v => v * S;
// A line and an arrow: the view has no line mark, and shapes don't turn
const SLASH = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M0 64 L64 0" stroke="${INK}" stroke-width="2"/></svg>`;
const ARROW = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-27 0 27 27"><path d="M-26 26 L-3 3" stroke="${INK}" stroke-width="1.8"/><path d="M0 0 L-11.5 4.5 L-4.5 11.5 Z" fill="${INK}"/></svg>`;
// The parts of the 42px inside: [x, y, width, height] from its top left, clockwise from top left
const PARTS = n => (n === 2 ? [[0, 0, 21, 42], [21, 0, 21, 42]] : [[0, 0, 21, 21], [21, 0, 21, 21], [21, 21, 21, 21], [0, 21, 21, 21]]);

// Halves and quadrants of a circle or a diamond need a clip: drawn as a picture
function splitPicture(kind, colors) {
  let clip = kind === 'disc' ? '<circle cx="21" cy="21" r="21"/>' : '<path d="M21 0 L42 21 L21 42 L0 21Z"/>';
  let rects = PARTS(colors.length).map(([x, y, w, h], i) => (colors[i] ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${colors[i]}"/>` : '')).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 42"><clipPath id="c">${clip}</clipPath><g clip-path="url(#c)">${rects}</g></svg>`;
}

export function look(node) {
  let d = node.data;
  if (d.kind === 'union') return shape('disc', {size: px(2), color: 0});
  let kind = SYMBOL[d.sex] || 'diamond';
  let colors = d.conditions.map(c => LEGEND[c.key]);
  // The outline is the port, the fill a smaller shape over it
  let port = shape(kind, {size: px(46), color: INK});
  pin(shape(kind, {size: px(42), color: colors.length === 1 ? colors[0] : '#ffffff'}), port);
  if (colors.length > 1 && kind === 'rect') {
    // Parts that meet overlap by half a pixel: two smoothed edges side by side let the white through
    let grow = (a, b) => [a - (a === 21 ? 0.5 : 0), b + (b === 21 ? 0.5 : 0)];
    PARTS(colors.length).forEach(([x, y, w, h], i) => {
      let [x0, x1] = grow(x, x + w), [y0, y1] = grow(y, y + h);
      if (colors[i]) pin(shape('rect', {size: [px(x1 - x0), px(y1 - y0)], color: colors[i]}), port, 'center', {offset: [px((x0 + x1) / 2 - 21), px(21 - (y0 + y1) / 2)]});
    });
  } else if (colors.length > 1) {
    pin(picture(splitPicture(kind, colors), {size: px(42)}), port);
  }
  if (d.carrier) pin(shape('disc', {size: px(13), color: colors.length ? '#ffffff' : INK}), port);
  if (d.deceased) pin(picture(SLASH, {size: px(64)}), port);
  if (d.proband) {
    let arrow = pin(picture(ARROW, {size: px(27)}), port, 'bottom-left', {anchor: 'top-right', offset: [px(-2.1), px(-2.1)]});
    pin(text('P', {size: px(13), font: 'serif', weight: 700, color: INK}), arrow, 'bottom-left', {offset: [px(-6), 0]});
  }
  let detail = (value, font, size) => value && text(value, {size: px(size), font, weight: 400, color: '#3b3833'});
  let lines = [
    text(d.label, {size: px(12), font: 'serif', weight: 700, color: INK}),
    detail(d.ageText, 'serif', 11),
    ...d.conditions.map(c => detail(c.onset, 'serif', 11)),
    detail(d.test, MONO, 10.5)
  ].filter(Boolean);
  pin(stack('down', lines, {gap: px(0.8)}), port, 'bottom', {gap: px(11.5)});
  return port;
}

export const options = {
  theme: 'light',
  background: '#fbfaf6',
  linkColor: 0x1d1d1bff,
  linkArrow: false,
  springLength: 22,
  margin: 3,
  view: {linkWidth: 1.6},
  marks: {minPixels: 3, fullPixels: 4, pictureMinPixels: 3, pictureFullPixels: 4}
};
