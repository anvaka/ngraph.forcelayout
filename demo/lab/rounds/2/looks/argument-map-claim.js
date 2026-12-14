// Argument map claim card: stance strip, stance chip, serif claim text, vote histogram and
// discussion counts; the thesis has a dark header band. One design pixel is 0.1 scene units.
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

const S = 0.1;
const SANS = 'system-ui, sans-serif';
const MONO = 'ui-monospace, Menlo, monospace';
const SERIF = 'serif';
const PAPER = '#fffdf8';
const STANCE = {pro: {color: '#2f7d4f', chip: '#e2efe6'}, con: {color: '#b5402f', chip: '#f6e1dc'}};
const BUBBLE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="419.4 124.4 14.2 12.7"><path d="M421.5 125 h10 a1.5 1.5 0 0 1 1.5 1.5 v6 a1.5 1.5 0 0 1 -1.5 1.5 h-6 l-3 2.5 v-2.5 h-1 a1.5 1.5 0 0 1 -1.5 -1.5 v-6 a1.5 1.5 0 0 1 1.5 -1.5 z" fill="none" stroke="#000" stroke-width="1.2"/></svg>';
const DOCUMENT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="2.9 0.4 9.7 12.2" fill="none" stroke="#000"><path d="M3.5 1 h5.5 l3 3 v8 h-8.5 z" stroke-width="1.1" stroke-linejoin="round"/><path d="M5.5 6 h5 M5.5 8.5 h5"/></svg>';
// Shapes have a triangle that points up only
const DOWN = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 7"><path d="M0 0L4 7L8 0Z"/></svg>';

export const nodes = [
  {id: '1', data: {kind: 'thesis', ref: '§1', stance: null, text: 'Cities should make public transit free at the point of use.', votes: [3, 4, 8, 14, 12], comments: 23, pros: 14, cons: 11, sources: 0}},
  {id: '1.1', data: {kind: 'claim', ref: '§1.1', stance: 'pro', text: 'Without fares, buses board through every door, so stops get shorter and the whole route runs faster.', votes: [1, 2, 6, 15, 10], comments: 12, pros: 3, cons: 2, sources: 0}},
  {id: '1.2', data: {kind: 'claim', ref: '§1.2', stance: 'con', text: 'Fare money is steady income; without it, service hinges on a budget fight every year.', votes: [4, 9, 11, 5, 2], comments: 18, pros: 2, cons: 4, sources: 0}},
  {id: '1.2.1', data: {kind: 'claim', ref: '§1.2.1', stance: 'con', text: 'On most large networks, fares already cover well under half of operating costs.', votes: [0, 2, 5, 9, 11], comments: 5, pros: 1, cons: 0, sources: 2}}
];
export const links = [['1.1', '1'], ['1.2', '1'], ['1.2.1', '1.2']];

// A text is one line: the claim is wrapped here, at a number of characters, as the design says
function wrap(value, width, most = 5) {
  let lines = [], line = '';
  for (let word of value.split(' ')) {
    if (line && (line + ' ' + word).length > width) {
      lines.push(line);
      line = word;
    } else line = line ? line + ' ' + word : word;
  }
  if (line) lines.push(line);
  if (lines.length > most) lines = lines.slice(0, most - 1).concat(lines[most - 1] + '…');
  return lines;
}

const words = (value, size, options) => text(value, {size: size * S, font: SANS, weight: 400, ...options});
// A text has no letter spacing: a row of letters, `spacing` px apart
const spaced = (value, size, spacing, options) => stack('right', Array.from(value).map(letter => words(letter, size, options)), {gap: spacing * S});

export function look(node) {
  let {kind, ref, stance, text: claim, votes, comments, pros, cons, sources} = node.data;
  let thesis = kind === 'thesis';
  let W = thesis ? 300 : 230, em = thesis ? 15 : 13.5, lead = thesis ? 20 : 18, first = thesis ? 50 : 48;
  let lines = wrap(claim, thesis ? 34 : 29);
  let divider = first + lead * (lines.length - 1) + 14;
  let H = divider + (thesis ? 32 : 34);
  let sw = thesis ? 1.5 : 1;
  let color = thesis ? '#5b5850' : STANCE[stance].color;

  // The shadow is made before the port, so it is drawn under it; the port is the outline, and
  // the paper goes over it, inset (a shape has no stroke)
  let shadow = shape('box', {size: [(W + 2) * S, (H + 2) * S], corner: 0.7, color: '#3a302018'});
  let port = shape('box', {size: [(W + sw) * S, (H + sw) * S], corner: (6 + sw / 2) * S, color: thesis ? '#2b2a28' : '#d6cfbf'});
  pin(shadow, port, 'center', {offset: [0, -0.15]});
  // Design pixels from the card's top-left, y down
  let put = (mark, x, y, anchor = 'top-left') =>
    pin(mark, port, 'inside-top-left', {anchor, offset: [(x + sw / 2) * S, -(y + sw / 2) * S]});
  // Its capitals stand in the middle of a text's box
  let atBaseline = (mark, x, baseline, size, anchor = 'left') => put(mark, x, baseline - 0.35 * size, anchor);
  put(shape('box', {size: [(W - sw) * S, (H - sw) * S], corner: (6 - sw / 2) * S, color: PAPER}), sw / 2, sw / 2);

  if (thesis) {
    // The header band: round top corners, square bottom ones
    put(shape('box', {size: [W * S, 2.4], corner: 0.6, color: '#2b2a28'}), 0, 0);
    put(shape('rect', {size: [W * S, 1.2], color: '#2b2a28'}), 0, 12);
    atBaseline(spaced('THESIS', 10, 1.6, {weight: 700, color: PAPER}), 16, 16, 10);
    atBaseline(words(ref, 10, {font: MONO, color: '#bdb6a8'}), W - 16, 16, 10, 'right');
  } else {
    // The strip, clipped by the card's round corners: a round box, and paper over its right part
    put(shape('box', {size: [1.2, H * S], corner: 0.6, color}), 0, 0);
    put(shape('rect', {size: [0.9, (H - sw) * S], color: PAPER}), 5, sw / 2);   // past the box's edge: no seam
    let chip = put(shape('box', {size: [3.4, 1.5], corner: 0.3, color: STANCE[stance].chip}), 16, 10);
    pin(spaced(stance.toUpperCase(), 9.5, 0.8, {weight: 700, color}), chip, 'center');
    if (sources > 0) {
      let hint = stack('right', [picture(DOCUMENT, {size: [0.97, 1.22], color: '#9a9384'}), words(sources + ' sources', 10, {color: '#9a9384'})], {gap: 0.35});
      pin(hint, chip, 'right', {gap: 1.1});
    }
    atBaseline(words(ref, 10, {font: MONO, color: '#9a9384'}), W - 12, 21, 10, 'right');
  }

  lines.forEach((line, i) => atBaseline(
    text(line, {size: em * S, font: SERIF, weight: thesis ? 700 : 400, color: thesis ? '#1f1d1a' : '#23211d'}), 16, first + lead * i, em));
  put(shape('rect', {size: [(W - 28) * S, 0.1], color: thesis ? '#e4ddcf' : '#ebe5d8'}), 16, divider - 0.5);

  // The footer: the histogram of votes, its total, and the discussion counts on the right
  let most = Math.max(...votes, 1);
  let bars = votes.map(count => shape('rect', {size: [0.5, Math.max(0.5, 14 * count / most) * S], color}));
  put(stack('right', bars, {gap: 0.2, align: 'end'}), 16, divider + 22, 'bottom-left');
  let total = votes.reduce((sum, count) => sum + count, 0);
  atBaseline(words(total + ' votes', 10.5, {color: '#8a8476'}), 56, divider + 21, 10.5);
  let counts = stack('right', [
    stack('right', [picture(BUBBLE, {size: [1.42, 1.27], color: '#8a8476'}), words(comments, 10.5, {color: '#8a8476'})], {gap: 0.35}),
    stack('right', [shape('triangle', {size: [0.8, 0.7], color: '#2f7d4f'}), words(pros, 10.5, {color: '#2f7d4f'})], {gap: 0.3}),
    stack('right', [picture(DOWN, {size: [0.8, 0.7], color: '#b5402f'}), words(cons, 10.5, {color: '#b5402f'})], {gap: 0.3})
  ], {gap: 1.0});
  atBaseline(counts, W - 18, divider + 21, 10.5, 'right');
  return port;
}

const stanceOf = Object.fromEntries(nodes.map(node => [node.id, node.data.stance]));
const LINK = {pro: 0x2f7d4fff, con: 0xb5402fff};

export const options = {
  theme: 'light',
  background: '#f3efe6',
  linkColor: link => LINK[stanceOf[link.fromId]] || 0x5b5850ff,
  linkArrow: true,
  springLength: 6,
  view: {linkWidth: 2, linkArrowSize: 10},
  // The footer's 10 px texts and 7 px triangles are small: draw them from fewer pixels on
  marks: {minPixels: 3, fullPixels: 4, pictureMinPixels: 3, pictureFullPixels: 4}
};
