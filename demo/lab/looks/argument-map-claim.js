// Argument map claim card: a stance strip on the left, a stance chip, the reference, the claim in
// serif type, a vote histogram and the discussion counts. The thesis has a dark header band
// instead. Links run from a claim to the claim it argues about, in its stance's colour, with a
// + or − glyph at their middle. Scale: 1 scene unit = 10 px of the mockup.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

const PX = 1 / 10;
const SANS = 'system-ui, sans-serif';
const STANCE = {pro: {color: '#2f7d4f', chip: '#e2efe6'}, con: {color: '#b5402f', chip: '#f6e1dc'}};
const CARD = '#fffdf8';

const BUBBLE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="169 124 15 13"><path d="M171.5 125 h10 a1.5 1.5 0 0 1 1.5 1.5 v6 a1.5 1.5 0 0 1 -1.5 1.5 h-6 l-3 2.5 v-2.5 h-1 a1.5 1.5 0 0 1 -1.5 -1.5 v-6 a1.5 1.5 0 0 1 1.5 -1.5 z" fill="none" stroke="#8a8476" stroke-width="1.2"/></svg>';
const DOCUMENT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="2.5 0 11 13"><path d="M3.5 1 h5.5 l3 3 v8 h-8.5 z" fill="none" stroke="#9a9384" stroke-width="1.1" stroke-linejoin="round"/><path d="M5.5 6 h5 M5.5 8.5 h5" stroke="#9a9384" stroke-width="1"/></svg>';

export const nodes = [
  {id: '1', data: {kind: 'thesis', ref: '§1', stance: null, text: 'Cities should make public transit free at the point of use.', votes: [3, 4, 8, 14, 12], comments: 23, pros: 14, cons: 11, sources: 0}},
  {id: '1.1', data: {kind: 'claim', ref: '§1.1', stance: 'pro', text: 'Without fares, buses board through every door, so stops get shorter and the whole route runs faster.', votes: [1, 2, 6, 15, 10], comments: 12, pros: 3, cons: 2, sources: 0}},
  {id: '1.2', data: {kind: 'claim', ref: '§1.2', stance: 'con', text: 'Fare money is steady income; without it, service hinges on a budget fight every year.', votes: [4, 9, 11, 5, 2], comments: 18, pros: 2, cons: 4, sources: 0}},
  {id: '1.2.1', data: {kind: 'claim', ref: '§1.2.1', stance: 'con', text: 'On most large networks, fares already cover well under half of operating costs.', votes: [0, 2, 5, 9, 11], comments: 5, pros: 1, cons: 0, sources: 2}}
];

// A link goes from a claim to the claim it argues about, in the claim's stance
export const links = [['1.1', '1', {stance: 'pro'}], ['1.2', '1', {stance: 'con'}], ['1.2.1', '1.2', {stance: 'con'}]];

// Lines of at most `width` characters, at most `most` of them (the last one cut with …)
function wrap(value, width, most) {
  let lines = [];
  for (let word of value.split(' ')) {
    let last = lines[lines.length - 1];
    if (last !== undefined && (last + ' ' + word).length <= width) lines[lines.length - 1] = last + ' ' + word;
    else lines.push(word);
  }
  if (lines.length > most) lines = lines.slice(0, most - 1).concat(lines[most - 1].replace(/\W*\w*$/, '') + '…');
  return lines;
}

// Letter spacing, as texts have none: a row of one text per letter
const spaced = (value, options, spacing) => stack('right', Array.from(value).map(letter => text(letter, options)), {gap: spacing * PX, align: 'baseline'});

// Puts a mark's left (or right) edge at x and its baseline (or top) at y, px from the card's top
// left corner, as the mockup measures them
const placer = (card, w, h) => (mark, x, y, {right = false, top = false} = {}) => {
  pin(mark, card, [x / w, 0.5], {anchor: [right ? 1 : 0, 0.5], axis: 'x'});
  pin(mark, card, [0.5, 1 - y / h], {anchor: top ? [0.5, 1] : 'baseline', axis: 'y'});
  return mark;
};

export function look(node) {
  let d = node.data;
  let thesis = d.kind === 'thesis';
  let stance = STANCE[d.stance];
  let w = thesis ? 300 : 230;
  let lines = wrap(d.text, thesis ? 34 : 29, 5);
  let step = thesis ? 20 : 18, first = thesis ? 50 : 48;
  let h = (thesis ? 76 : 78) + step * lines.length;
  let card = shape('box', {size: [w * PX, h * PX], corner: 6 * PX, color: CARD,
    stroke: thesis ? {width: 1.5 * PX, color: '#2b2a28'} : {width: PX, color: '#d6cfbf'}});
  // A soft shadow: see-through boxes under the card (no blur)
  [[0.18, '#3a302008'], [0.06, '#3a30200f']].forEach(([grow, color]) =>
    pin(shape('box', {size: [w * PX + 2 * grow, h * PX + 2 * grow], corner: 6 * PX + grow, color, layer: -1}), card, 'center', {offset: [0, -0.15]}));
  let at = placer(card, w, h);
  // (made after the band: a mark is drawn over the marks made before it)
  let ref = () => text(d.ref, {size: 10 * PX, font: 'monospace', weight: 400, color: thesis ? '#bdb6a8' : '#9a9384'});
  if (thesis) {
    // The header band: round corners at the top, square at the bottom
    let band = pin(shape('box', {size: [w * PX, 24 * PX], corner: 6 * PX, color: '#2b2a28'}), card, 'inside-top');
    pin(shape('rect', {size: [w * PX, 12 * PX], color: '#2b2a28'}), band, 'inside-bottom');
    at(spaced('THESIS', {size: 10 * PX, weight: 700, font: SANS, color: CARD}, 1.6), 16, 16);
    at(ref(), w - 16, 16, {right: true});
  } else {
    // The stance strip, its outer corners as round as the card's: a round box, its inner half
    // covered. In layer 1, so that it is drawn over the card's outline, as the mockup clips it
    let strip = pin(shape('box', {size: [10 * PX, h * PX], corner: 6 * PX, color: stance.color, layer: 1}), card, 'inside-left');
    pin(shape('rect', {size: [6 * PX, h * PX - 2 * PX], color: CARD, layer: 1}), strip, 'inside-right', {offset: [PX, 0]});
    let chip = around(shape('box', {size: [34 * PX, 15 * PX], corner: 3 * PX, color: stance.chip}),
      spaced(d.stance.toUpperCase(), {size: 9.5 * PX, weight: 700, font: SANS, color: stance.color}, 0.8), 0);
    at(chip, 16, 10, {top: true});
    if (d.sources > 0) {
      let hint = stack('right', [picture(DOCUMENT, {size: [1.1, 1.3]}), text(`${d.sources} sources`, {size: 10 * PX, font: SANS, weight: 400, color: '#9a9384'})], {gap: 0.35, align: 'center'});
      at(hint, 58, 21);
    }
    at(ref(), w - 12, 21, {right: true});
  }
  // The claim
  lines.forEach((line, i) => at(text(line, {size: (thesis ? 15 : 13.5) * PX, font: 'serif', weight: thesis ? 700 : 400, color: thesis ? '#1f1d1a' : '#23211d'}), 16, first + i * step));
  let divider = first + step * (lines.length - 1) + 14;
  at(shape('rect', {size: [(w - 28) * PX, PX], color: thesis ? '#e4ddcf' : '#ebe5d8'}), 16, divider - 0.5, {top: true});
  // The footer: how the votes fall, and the discussion
  let most = Math.max(...d.votes, 1);
  let bars = stack('right', d.votes.map(v => shape('rect', {size: [5 * PX, Math.max(0.5, 14 * v / most) * PX], color: thesis ? '#5b5850' : stance.color})), {gap: 2 * PX, align: 'end'});
  let total = d.votes.reduce((a, b) => a + b, 0);
  at(stack('right', [bars, text(`${total} votes`, {size: 10.5 * PX, font: SANS, weight: 400, color: '#8a8476'})], {gap: 7 * PX, align: 'baseline'}), 16, divider + 21);
  let count = (value, color) => text(value, {size: 10.5 * PX, font: SANS, weight: 400, color});
  let counts = stack('right', [
    stack('right', [picture(BUBBLE, {size: [1.5, 1.3]}), count(d.comments, '#8a8476')], {gap: 0.3, align: 'center'}),
    stack('right', [shape('triangle', {size: [0.8, 0.7], color: '#2f7d4f'}), count(d.pros, '#2f7d4f')], {gap: 0.3, align: 'baseline'}),
    stack('right', [shape('diamond', {size: [0.8, 1.4], sweep: [90, 270], color: '#b5402f'}), count(d.cons, '#b5402f')], {gap: 0.3, align: 'baseline'})
  ], {gap: 0.9, align: 'baseline'});
  at(counts, w - 18, divider + 21, {right: true});
  // Links leave a claim at the middle of its top edge (or of its bottom edge, when the layout
  // put the claim it argues about below it)
  for (let side of ['top', 'bottom']) pin(shape('disc', {size: 0.1, color: 0, end: 'out'}), card, side, {gap: -0.1});
  return card;
}

export function linkLook(link) {
  let color = STANCE[link.data.stance].color;
  let glyph = shape('disc', {size: 1.95, color: CARD, stroke: {width: 0.15, color}});
  pin(shape('pill', {size: [1.0, 0.2], color}), glyph, 'center');
  if (link.data.stance === 'pro') pin(shape('pill', {size: [0.2, 1.0], color}), glyph, 'center');
  return glyph;
}

export const options = {
  theme: 'light',
  background: '#f3efe6',
  linkColor: link => (link.data.stance === 'pro' ? 0x2f7d4fff : 0xb5402fff),
  linkArrow: 'to',
  springLength: 14,
  margin: 4,
  view: {
    linkWidth: {scene: 0.2},
    linkArrowSize: {scene: 1.0},
    linkEnd: (link, side) => (side === 'from' ? 'out' : null)
  }
};
