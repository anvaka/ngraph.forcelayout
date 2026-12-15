// Chess opening explorer: a move card with a header in the mover's colour, the figurine move,
// an ECO chip, the opening's name, a win/draw/loss bar and the engine's eval. One design pixel
// is 0.1 scene units.
import {shape, text, picture, around, stack, pin, textSize} from 'ngraph.forcelayout.view';

const S = 0.1;
const u = px => px * S;
const BG = '#2a231e';
const SERIF = 'serif';
const SANS = 'system-ui, sans-serif';
const MONO = 'monospace';

export const nodes = [
  {id: 'bb5', data: {move_number: 3, side: 'white', san: 'Bb5', piece: 'B', to_square: 'b5', annotation: '', eco: 'C60', family: 'Ruy Lopez', variation: 'Spanish Game', games: 118420, white_pct: 37, draw_pct: 39, black_pct: 24, eval: 0.28, repertoire: false, current: true}},
  {id: 'a6', data: {move_number: 3, side: 'black', san: 'a6', piece: '', to_square: 'a6', annotation: '', eco: 'C70', family: 'Ruy Lopez', variation: 'Morphy Defence', games: 84910, share_pct: 72, white_pct: 37, draw_pct: 40, black_pct: 23, eval: 0.31, repertoire: true, current: false}},
  {id: 'nf6', data: {move_number: 3, side: 'black', san: 'Nf6', piece: 'N', to_square: 'f6', annotation: '', eco: 'C65', family: 'Ruy Lopez', variation: 'Berlin Defence', games: 24310, share_pct: 21, white_pct: 31, draw_pct: 51, black_pct: 18, eval: 0.19, repertoire: false, current: false}},
  {id: 'f5', data: {move_number: 3, side: 'black', san: 'f5', piece: '', to_square: 'f5', annotation: '?!', eco: 'C63', family: 'Ruy Lopez', variation: 'Schliemann Defence', games: 2140, share_pct: 2, white_pct: 45, draw_pct: 24, black_pct: 31, eval: 0.94, repertoire: false, current: false}}
];
// A link carries the share of games that play its move (the child's share_pct)
export const links = [['bb5', 'a6'], ['bb5', 'nf6'], ['bb5', 'f5']]
  .map(([from, to]) => [from, to, {share: nodes.find(n => n.id === to).data.share_pct}]);

// The opening's name as explorers write it, 'Ruy Lopez: Morphy Defence', but without the family
// under a move of the same family: the tree names it once, where it starts
const parentOf = new Map(links.map(([from, to]) => [to, nodes.find(n => n.id === from)]));
function openingName(node) {
  let d = node.data, parent = parentOf.get(node.id);
  return parent && parent.data.family === d.family ? d.variation : `${d.family}: ${d.variation}`;
}

const HEADER = {
  white: {fill: '#fffdf8', ink: '#1e1a16', muted: '#8a7f70', note: '#c0392b'},
  black: {fill: '#1e1a16', ink: '#f6f0e4', muted: '#a89c8a', note: '#ff8a7a'}
};

// Figurines from the design (a 20 x 22 drawing): solid in the ink, details cut out in the fill
const FIGURINES = {
  B: (ink, fill) => `<path d="M3.5,22 L16.5,22 L16.5,20 L14.2,20 C15.4,18.4 15.6,16.4 15,14.6 C14.2,11.6 12.2,8.4 10,5.6 C7.8,8.4 5.8,11.6 5,14.6 C4.4,16.4 4.6,18.4 5.8,20 L3.5,20 Z" fill="${ink}"/><circle cx="10" cy="3.6" r="1.8" fill="${ink}"/><line x1="11.8" y1="10" x2="9.2" y2="13.4" stroke="${fill}" stroke-width="1.4" stroke-linecap="round"/><rect x="6" y="17" width="8" height="1.3" fill="${fill}"/>`,
  N: (ink, fill) => `<path d="M4,22 L17,22 L17,19.5 L15.8,19.5 C16.6,14 16.4,8 12.6,4.2 L12.2,1.5 L10.4,3.4 C8.6,3.6 6.8,4.8 5.6,6.6 L2.6,11 C2.2,11.8 2.6,12.8 3.6,13 L5,13.2 C6,12.2 7.4,11.6 8.8,11.6 C8.2,14.4 6.8,16.8 5.6,19.5 L4,19.5 Z" fill="${ink}"/><circle cx="8.8" cy="7.4" r="1" fill="${fill}"/>`
};
const GLYPHS = {K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞'};
const STAR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6.5 -6.5 13 13"><path d="M0,-6.5 L1.59,-2.18 L6.18,-2.01 L2.57,0.83 L3.82,5.26 L0,2.7 L-3.82,5.26 L-2.57,0.83 L-6.18,-2.01 L-1.59,-2.18 Z" fill="#fff"/></svg>';

function figurine(piece, colors) {
  if (!piece) return [];
  let draw = FIGURINES[piece];
  if (!draw) return [text(GLYPHS[piece] || piece, {size: u(18), font: SERIF, color: colors.ink})];
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 22">${draw(colors.ink, colors.fill)}</svg>`;
  return [picture(svg, {size: [u(16.4), u(18)]})];
}

// A text cut to `width` scene units, with an ellipsis
function fit(value, options, width) {
  if (textSize(value, options)[0] <= width) return value;
  let cut = value;
  while (cut.length > 1 && textSize(cut + '…', options)[0] > width) cut = cut.slice(0, -1);
  return cut.trimEnd() + '…';
}

// Places `mark` with its left edge `left` and its baseline `baseline` scene units into the card
function at(mark, card, left, baseline) {
  pin(mark, card, 'inside-left', {axis: 'x', gap: left});
  pin(mark, card, [0, 1], {axis: 'y', anchor: 'baseline', offset: [0, -baseline]});
}

function evalText(value) {
  if (Math.abs(value) < 0.005) return '0.00';
  return (value > 0 ? '+' : '−') + Math.abs(value).toFixed(2);
}

export function look(node) {
  let d = node.data;
  let colors = HEADER[d.side];
  let card = shape('box', {size: [u(190), u(105)], corner: u(7), color: '#f3ede1', stroke: {width: u(1), color: '#cbbfa8'}});
  let port = card;
  if (d.current) {
    port = shape('box', {size: [u(204), u(119)], corner: u(12), color: 0, stroke: {width: u(2), color: '#efe6d2'}});
    pin(card, port, 'center');
  }

  // The header: a box rounded like the card, squared at its bottom by a rect, and a divider
  let header = shape('box', {size: [u(190), u(32)], corner: u(7), color: colors.fill});
  pin(header, card, 'inside-top');
  pin(shape('rect', {size: [u(190), u(10)], color: colors.fill}), header, 'inside-bottom');
  pin(shape('rect', {size: [u(190), u(1)], color: '#d3c8b4'}), header, 'bottom', {gap: -u(0.5)});

  let number = text(`${d.move_number}${d.side === 'white' ? '.' : '…'}`, {size: u(13), font: SERIF, weight: 400, color: colors.muted});
  let move = [number, ...figurine(d.piece, colors), text(d.to_square, {size: u(20), font: SERIF, weight: 700, color: colors.ink})];
  if (d.annotation) move.push(text(d.annotation, {size: u(15), font: SERIF, weight: 700, color: colors.note}));
  at(stack('right', move, {gap: u(4), align: 'baseline'}), card, u(12), u(22));

  let eco = around(shape('box', {size: [u(36), u(15)], corner: u(3), color: 0, stroke: {width: u(1), color: colors.muted}}),
    text(d.eco, {size: u(10), font: MONO, weight: 700, color: colors.muted}));
  pin(eco, card, 'inside-top-right', {offset: [-u(11.5), -u(8.5)]});

  let italic = {size: u(14), font: SERIF, weight: 'italic 400'};
  at(text(fit(openingName(node), italic, u(166)), {...italic, color: '#2a231e'}), card, u(12), u(52));

  // Win / draw / loss: three segments, their shares in the ones wide enough, one outline
  let total = d.white_pct + d.draw_pct + d.black_pct;
  let parts = [[d.white_pct, '#ffffff', '#2a231e'], [d.draw_pct, '#a39a8b', '#ffffff'], [d.black_pct, '#2a231e', '#f3ede1']];
  let segments = parts.map(([pct, fill, ink]) => {
    let segment = shape('rect', {size: [u(166) * pct / total, u(14)], color: fill});
    if (u(166) * pct / total >= u(22)) pin(text(`${pct}%`, {size: u(9.5), font: SANS, weight: 700, color: ink}), segment, 'center');
    return segment;
  });
  let bar = stack('right', segments);
  pin(bar, card, 'inside-top-left', {offset: [u(12), -u(61)]});
  pin(shape('rect', {size: [u(166), u(14)], color: 0, stroke: {width: u(1), color: '#b9ad97'}}), bar, 'center');

  at(text(`${d.games.toLocaleString('en-US')} games`, {size: u(10.5), font: SANS, weight: 400, color: '#6b6156', minPixels: 5}), card, u(12), u(94));
  let positive = d.eval >= 0;
  let evalChip = around(shape('pill', {size: [u(44), u(15)], color: positive ? '#ffffff' : '#2a231e', stroke: {width: u(1), color: '#b9ad97'}}),
    text(evalText(d.eval), {size: u(10.5), font: MONO, weight: 700, color: positive ? '#2a231e' : '#f3ede1'}));
  pin(evalChip, card, 'inside-top-right', {offset: [-u(11.5), -u(83.5)]});

  if (d.repertoire) {
    let badge = shape('disc', {size: u(25.5), color: '#e0a526', stroke: {width: u(2.5), color: BG}});
    pin(picture(STAR, {size: u(13)}), badge, 'center', {offset: [0, -u(0.6)]});
    pin(badge, card, [1, 1]);
  }

  // Links leave the middle of a side of the port (the ring when there is one) and come into the
  // middle of a side of the card: the design's bottom and top in a tree that grows down; here
  // the side that faces the other node, since the force layout has no down
  for (let point of [[0.5, 0], [0.5, 1], [0, 0.5], [1, 0.5]]) {
    pin(shape('rect', {size: u(0.5), color: 0, end: 'out'}), port, point);
    pin(shape('rect', {size: u(0.5), color: 0, end: 'in'}), card, point);
  }
  return port;
}

// The share of games on the middle of the link
export function linkLook(link) {
  let label = text(`${link.data.share}%`, {size: u(10.5), font: SANS, weight: 700, color: '#e8dcc6'});
  return {mark: around(shape('pill', {size: [u(36), u(18)], color: BG, stroke: {width: u(1), color: '#9c8d77'}}), label), at: 0.5};
}

export const options = {
  theme: 'dark',
  background: BG,
  linkColor: 0x9c8d77ff,
  linkArrow: 'to',
  springLength: 10,
  view: {
    linkWidth: link => ({scene: u(1.2 + 7 * link.data.share / 100)}),
    linkArrowSize: {scene: u(13)},
    linkEnd: (link, side) => (side === 'from' ? 'out' : 'in'),
    linkPath: 'curve'
  }
};
