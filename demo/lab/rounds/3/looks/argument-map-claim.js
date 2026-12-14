// Argument map claim card: a stance strip, the claim in serif lines, a vote histogram, and the
// counts of comments, pros and cons. The thesis has a dark header band instead of the strip
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

// ---- sample data (the design's spec) ---------------------------------------------------------
export const nodes = [
  {id: '1', data: {kind: 'thesis', ref: '§1', stance: null, text: 'Cities should make public transit free at the point of use.', votes: [3, 4, 8, 14, 12], comments: 23, pros: 14, cons: 11, sources: 0}},
  {id: '1.1', data: {kind: 'claim', ref: '§1.1', stance: 'pro', text: 'Without fares, buses board through every door, so stops get shorter and the whole route runs faster.', votes: [1, 2, 6, 15, 10], comments: 12, pros: 3, cons: 2, sources: 0}},
  {id: '1.2', data: {kind: 'claim', ref: '§1.2', stance: 'con', text: 'Fare money is steady income; without it, service hinges on a budget fight every year.', votes: [4, 9, 11, 5, 2], comments: 18, pros: 2, cons: 4, sources: 0}},
  {id: '1.2.1', data: {kind: 'claim', ref: '§1.2.1', stance: 'con', text: 'On most large networks, fares already cover well under half of operating costs.', votes: [0, 2, 5, 9, 11], comments: 5, pros: 1, cons: 0, sources: 2}}
];
export const links = [['1.1', '1'], ['1.2', '1'], ['1.2.1', '1.2']];

// ---- the look -------------------------------------------------------------------------------
const K = 0.1;                        // scene units per pixel of the mockup
const px = value => value * K;
const SANS = 'system-ui, sans-serif';
const SERIF = 'serif';
const MONO = 'monospace';
const CREAM = '#fffdf8';
const MUTED = '#8a8476';
const STANCE = {pro: {color: '#2f7d4f', chip: '#e2efe6'}, con: {color: '#b5402f', chip: '#f6e1dc'}};
const BUBBLE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.6 -0.6 14.2 12.7"><path d="M1.5 0 h10 a1.5 1.5 0 0 1 1.5 1.5 v6 a1.5 1.5 0 0 1 -1.5 1.5 h-6 l-3 2.5 v-2.5 h-1 a1.5 1.5 0 0 1 -1.5 -1.5 v-6 a1.5 1.5 0 0 1 1.5 -1.5 z" fill="none" stroke="#000" stroke-width="1.2"/></svg>';
const DOCUMENT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="2.9 0.4 9.7 12.2"><path d="M3.5 1 h5.5 l3 3 v8 h-8.5 z" fill="none" stroke="#000" stroke-width="1.1" stroke-linejoin="round"/><path d="M5.5 6 h5 M5.5 8.5 h5" stroke="#000" stroke-width="1"/></svg>';
const DOWN = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 7"><path d="M0 0 L4 7 L8 0 Z"/></svg>';

// Words in lines of at most `width` letters; at most `most` lines, the last cut with an ellipsis
function wrap(words, width, most) {
  let lines = [];
  for (let word of words.split(' ')) {
    let last = lines[lines.length - 1];
    if (last !== undefined && (last + ' ' + word).length <= width) lines[lines.length - 1] = last + ' ' + word;
    else lines.push(word);
  }
  if (lines.length > most) lines = lines.slice(0, most - 1).concat(lines[most - 1] + '…');
  return lines;
}

// A text with letter spacing: one text per letter, in a row on their baseline
const spaced = (string, options, spacing) => stack('right', Array.from(string).map(c => text(c, options)), {gap: spacing, align: 'baseline'});

// An icon and its number, the number's baseline the pair's
const count = (icon, value, color, gap, align) => stack('right', [icon, text(value, {size: px(10.5), weight: 400, font: SANS, color, minPixels: [5.5, 6.5]})], {gap: px(gap), align});

export function look(node) {
  let d = node.data;
  let thesis = d.kind === 'thesis';
  let stance = STANCE[d.stance];
  let w = thesis ? 300 : 230;
  let lines = wrap(d.text, thesis ? 34 : 29, 5);
  let [lineHeight, first, size] = thesis ? [20, 50, 15] : [18, 48, 13.5];
  let divider = first + (lines.length - 1) * lineHeight + 14;
  let h = divider + (thesis ? 32 : 34);

  let card = shape('box', {size: [px(w), px(h)], corner: px(6), color: CREAM});
  // A soft shadow: two see-through boxes under the card (no blur)
  pin(shape('box', {size: [px(w + 1), px(h + 1)], corner: px(6.5), color: '#3a30201a', layer: -1}), card, 'center', {offset: [0, -px(1.5)]});
  pin(shape('box', {size: [px(w + 3), px(h + 3)], corner: px(7.5), color: '#3a30200d', layer: -1}), card, 'center', {offset: [0, -px(1.5)]});

  let top, ref;
  if (thesis) {
    // The header band: round corners on top, square at the bottom (a box and a rect over its lower half)
    pin(shape('box', {size: [px(w), px(24)], corner: px(6), color: '#2b2a28'}), card, 'inside-top');
    pin(shape('rect', {size: [px(w), px(12)], color: '#2b2a28'}), card, 'inside-top', {offset: [0, -px(12)]});
    top = spaced('THESIS', {size: px(10), weight: 700, font: SANS, color: CREAM}, px(1.6));
    pin(top, card, 'inside-left', {axis: 'x', gap: px(16)});
    pin(top, card, [0, 1], {axis: 'y', anchor: 'baseline', offset: [0, -px(16)]});
    ref = text(d.ref, {size: px(10), weight: 400, font: MONO, color: '#bdb6a8'});
  } else {
    // The stance strip, clipped by the card's round corners: a box of the card's corners, its
    // right half under a cream rect
    pin(shape('box', {size: [px(12), px(h)], corner: px(6), color: stance.color}), card, 'inside-left');
    pin(shape('rect', {size: [px(8), px(h)], color: CREAM}), card, 'inside-left', {gap: px(5)});
    top = spaced(d.stance.toUpperCase(), {size: px(9.5), weight: 700, font: SANS, color: stance.color}, px(0.8));
    let chip = around(shape('box', {size: [px(34), px(15)], corner: px(3), color: stance.chip}), top);
    pin(chip, card, 'inside-top-left', {offset: [px(16), -px(10)]});
    if (d.sources > 0) {
      let hint = stack('right', [
        picture(DOCUMENT, {size: [px(9.7), px(12.2)], color: '#9a9384'}),
        text(`${d.sources} source${d.sources > 1 ? 's' : ''}`, {size: px(10), weight: 400, font: SANS, color: '#9a9384'})
      ], {gap: px(3.5)});
      pin(hint, chip, 'right', {gap: px(11)});
    }
    ref = text(d.ref, {size: px(10), weight: 400, font: MONO, color: '#9a9384'});
  }
  pin(ref, card, 'inside-right', {axis: 'x', gap: px(thesis ? 16 : 12)});
  pin(ref, top, 'baseline', {axis: 'y'});

  // The claim, one text per line
  let texts = lines.map(line => text(line, {size: px(size), weight: thesis ? 700 : 400, font: SERIF, color: thesis ? '#1f1d1a' : '#23211d'}));
  let block = stack('down', texts, {gap: px(lineHeight - 1.2 * size), align: 'start'});
  pin(block, card, 'inside-left', {axis: 'x', gap: px(16)});
  pin(block, card, [0, 1], {axis: 'y', anchor: 'baseline', offset: [0, -px(first)]});

  let rule = shape('rect', {size: [px(thesis ? w - 32 : w - 28), px(1)], color: thesis ? '#e4ddcf' : '#ebe5d8'});
  pin(rule, card, 'inside-left', {axis: 'x', gap: px(16)});
  pin(rule, texts[texts.length - 1], 'baseline', {axis: 'y', anchor: 'center', offset: [0, -px(14)]});

  // The footer: the histogram and the votes on the left, the counts on the right, on one baseline
  let most = Math.max(1, ...d.votes);
  let barColor = thesis ? '#5b5850' : stance.color;
  let bars = d.votes.map(v => shape('rect', {size: [px(5), px(Math.max(0.5, 14 * v / most))], color: barColor}));
  let votes = text(`${d.votes.reduce((a, b) => a + b, 0)} votes`, {size: px(10.5), weight: 400, font: SANS, color: MUTED});
  let left = stack('right', [stack('right', bars, {gap: px(2), align: 'end'}), votes], {gap: px(7), align: 'baseline'});
  pin(left, card, 'inside-left', {axis: 'x', gap: px(16)});
  pin(left, rule, [0.5, 0.5], {axis: 'y', anchor: 'baseline', offset: [0, -px(21)]});

  let counts = stack('right', [
    count(picture(BUBBLE, {size: [px(14.2), px(12.7)], color: MUTED, minPixels: [7, 8]}), d.comments, MUTED, 3.4, 'center'),
    count(shape('triangle', {size: [px(8), px(7)], color: STANCE.pro.color, minPixels: [4.5, 5]}), d.pros, STANCE.pro.color, 3, 'baseline'),
    count(picture(DOWN, {size: [px(8), px(7)], color: STANCE.con.color, minPixels: [4.5, 5]}), d.cons, STANCE.con.color, 3, 'baseline')
  ], {gap: px(9), align: 'baseline'});
  pin(counts, card, 'inside-right', {axis: 'x', gap: px(18)});
  pin(counts, rule, [0.5, 0.5], {axis: 'y', anchor: 'baseline', offset: [0, -px(21)]});

  // The outline over all of it, so the strip and the band don't cover it
  pin(shape('box', {size: [px(w), px(h)], corner: px(6), color: 0, stroke: {width: px(thesis ? 1.5 : 1), color: thesis ? '#2b2a28' : '#d6cfbf'}}), card, 'center');
  return card;
}

// A link takes the color of the child's stance (the claim it starts from)
const byId = new Map(nodes.map(node => [node.id, node.data]));
const stanceColor = link => parseInt((STANCE[byId.get(link.fromId).stance] || STANCE.pro).color.slice(1) + 'ff', 16);

export const options = {
  theme: 'light',
  background: '#f3efe6',
  linkArrow: true,
  springLength: 6,
  margin: 5,
  view: {linkColor: stanceColor, linkWidth: 2, linkArrowSize: 10}
};
