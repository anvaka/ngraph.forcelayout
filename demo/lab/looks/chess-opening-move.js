// Chess opening explorer: a move card with a header in the mover's colour, the figurine move,
// an ECO chip, a win/draw/loss bar, the games and the engine's eval; a star badge for a move in
// the repertoire and a ring around the current position (chess-opening-move)
import {shape, text, picture, around, stack, pin, textSize} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'bb5', data: {move_number: 3, side: 'white', san: 'Bb5', piece: 'B', to_square: 'b5', annotation: '', eco: 'C60', family: 'Ruy Lopez', variation: 'Spanish Game', games: 118420, white_pct: 37, draw_pct: 39, black_pct: 24, eval: 0.28, repertoire: false, current: true}},
  {id: 'a6', data: {move_number: 3, side: 'black', san: 'a6', piece: '', to_square: 'a6', annotation: '', eco: 'C70', family: 'Ruy Lopez', variation: 'Morphy Defence', games: 84910, share_pct: 72, white_pct: 37, draw_pct: 40, black_pct: 23, eval: 0.31, repertoire: true, current: false}},
  {id: 'nf6', data: {move_number: 3, side: 'black', san: 'Nf6', piece: 'N', to_square: 'f6', annotation: '', eco: 'C65', family: 'Ruy Lopez', variation: 'Berlin Defence', games: 24310, share_pct: 21, white_pct: 31, draw_pct: 51, black_pct: 18, eval: 0.19, repertoire: false, current: false}},
  {id: 'f5', data: {move_number: 3, side: 'black', san: 'f5', piece: '', to_square: 'f5', annotation: '?!', eco: 'C63', family: 'Ruy Lopez', variation: 'Schliemann Defence', games: 2140, share_pct: 2, white_pct: 45, draw_pct: 24, black_pct: 31, eval: 0.94, repertoire: false, current: false}}
];
export const links = [['bb5', 'a6'], ['bb5', 'nf6'], ['bb5', 'f5']];

const BACKGROUND = '#2a231e';
const SERIF = '"Times New Roman", Times, serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
// Scene units per pixel of the design: a card (190 px) is 19 units wide
const px = value => value * 0.1;

// The header in the colours of the side that moved
const SIDES = {
  white: {fill: '#fffdf8', ink: '#1e1a16', muted: '#8a7f70', note: '#c0392b'},
  black: {fill: '#1e1a16', ink: '#f6f0e4', muted: '#a89c8a', note: '#ff8a7a'}
};
// Figurines in a 20 x 22 drawing: solid in the ink, details cut out in the header's fill
const FIGURINES = {
  B: (ink, cut) => `<path d="M3.5,22 L16.5,22 L16.5,20 L14.2,20 C15.4,18.4 15.6,16.4 15,14.6 C14.2,11.6 12.2,8.4 10,5.6 C7.8,8.4 5.8,11.6 5,14.6 C4.4,16.4 4.6,18.4 5.8,20 L3.5,20 Z" fill="${ink}"/><circle cx="10" cy="3.6" r="1.8" fill="${ink}"/><line x1="11.8" y1="10" x2="9.2" y2="13.4" stroke="${cut}" stroke-width="1.4" stroke-linecap="round"/><rect x="6" y="17" width="8" height="1.3" fill="${cut}"/>`,
  N: (ink, cut) => `<path d="M4,22 L17,22 L17,19.5 L15.8,19.5 C16.6,14 16.4,8 12.6,4.2 L12.2,1.5 L10.4,3.4 C8.6,3.6 6.8,4.8 5.6,6.6 L2.6,11 C2.2,11.8 2.6,12.8 3.6,13 L5,13.2 C6,12.2 7.4,11.6 8.8,11.6 C8.2,14.4 6.8,16.8 5.6,19.5 L4,19.5 Z" fill="${ink}"/><circle cx="8.8" cy="7.4" r="1" fill="${cut}"/>`
};
const figurine = (piece, side) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 22">${FIGURINES[piece](side.ink, side.fill)}</svg>`;
const STAR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -6.4 14 14"><path d="M0,-6.5 L1.59,-2.18 L6.18,-2.01 L2.57,0.83 L3.82,5.26 L0,2.7 L-3.82,5.26 L-2.57,0.83 L-6.18,-2.01 L-1.59,-2.18 Z" fill="#fff"/></svg>';

// Letters spaced apart (the text mark has no letter spacing): hair spaces between them
const spaced = value => Array.from(value.toUpperCase()).join(' ');
// The value, cut with an ellipsis to fit `width` px
function fitted(value, width, options) {
  if (textSize(value, options)[0] <= px(width)) return value;
  while (value && textSize(value + '…', options)[0] > px(width)) value = value.slice(0, -1);
  return value + '…';
}
const signed = value => (value > 0 ? '+' : value < 0 ? '−' : '') + Math.abs(value).toFixed(2);

export function look(node) {
  let d = node.data;
  let side = SIDES[d.side];
  let card = shape('box', {size: [px(190), px(118)], corner: px(7), color: '#f3ede1', name: 'card'});
  // The current position: links leave from the ring around it
  let port = d.current ? shape('box', {size: [px(204), px(132)], corner: px(12), color: 0, stroke: {width: px(2), color: '#efe6d2'}, name: 'current ring'}) : card;
  if (port !== card) pin(card, port, 'center');
  // x px from the card's left, its baseline y px under the card's top
  let write = (mark, x, y) => {
    pin(mark, card, 'inside-left', {gap: px(x), axis: 'x'});
    pin(mark, card, [0, 1], {anchor: 'baseline', offset: [0, -px(y)], axis: 'y'});
    return mark;
  };

  // The header: rounded at the top like the card, square at the bottom, a line under it
  let header = pin(shape('box', {size: [px(190), px(32)], corner: px(7), color: side.fill}), card, 'inside-top');
  pin(shape('rect', {size: [px(190), px(16)], color: side.fill}), header, 'inside-bottom');
  pin(shape('rect', {size: [px(190), px(1)], color: '#d3c8b4'}), header, [0.5, 0]);
  let move = [text(d.side === 'white' ? `${d.move_number}. ` : `${d.move_number}…`, {size: px(13), font: SERIF, weight: 400, color: side.muted})];
  if (FIGURINES[d.piece]) move.push(picture(figurine(d.piece, side), {size: [px(16.4), px(18)]}));
  move.push(text(FIGURINES[d.piece] ? d.to_square : d.san, {size: px(20), font: SERIF, weight: 700, color: side.ink}));
  let row = stack('right', move, {align: 'baseline', gap: px(1.5)});
  if (d.annotation) row = stack('right', [row, text(d.annotation, {size: px(15), font: SERIF, weight: 700, color: side.note})], {align: 'baseline', gap: px(4)});
  write(row, 12, 22.5);
  let eco = around(shape('box', {size: [px(37), px(16)], corner: px(3), color: 0, stroke: {width: px(1), color: side.muted}}),
    text(d.eco, {size: px(10), font: MONO, weight: 700, color: side.muted}));
  pin(eco, card, 'inside-top-right', {gap: px(8), offset: [-px(3), 0]});

  // The body: the opening, the bar, the games and the eval
  write(text(spaced(d.family), {size: px(9), weight: 700, color: '#8a7f70'}), 12, 48);
  let italic = {size: px(14), font: SERIF, weight: 'italic 400'};
  write(text(fitted(d.variation, 166, italic), {...italic, color: '#2a231e'}), 12, 65);
  let segments = [[d.white_pct, '#ffffff', '#2a231e'], [d.draw_pct, '#a39a8b', '#ffffff'], [d.black_pct, '#2a231e', '#f3ede1']].map(([share, fill, ink]) => {
    let width = 166 * share / 100;
    let segment = shape('rect', {size: [px(width), px(14)], color: fill});
    if (width >= 22) pin(text(`${share}%`, {size: px(9.5), weight: 700, color: ink}), segment, 'center');
    return segment;
  });
  let bar = pin(stack('right', segments), card, 'inside-top-left', {gap: px(12), offset: [0, -px(62)]});
  pin(shape('rect', {size: [px(167), px(15)], color: 0, stroke: {width: px(1), color: '#b9ad97'}}), bar, 'center');
  write(text(`${d.games.toLocaleString('en-US')} games`, {size: px(10.5), weight: 400, color: '#6b6156'}), 12, 107);
  let good = d.eval >= 0;
  let evaluation = around(shape('pill', {size: [px(45), px(16)], color: good ? '#ffffff' : '#2a231e', stroke: {width: px(1), color: '#b9ad97'}}),
    text(signed(d.eval), {size: px(10.5), font: MONO, weight: 700, color: good ? '#2a231e' : '#f3ede1'}));
  pin(evaluation, card, 'inside-bottom-right', {gap: px(6), offset: [-px(5), 0]});
  // The card's line, over the header
  pin(shape('box', {size: [px(190), px(118)], corner: px(7), color: 0, stroke: {width: px(1), color: '#cbbfa8'}}), card, 'center');
  if (d.repertoire) {
    let star = around(shape('disc', {size: px(25.5), color: '#e0a526', stroke: {width: px(2.5), color: BACKGROUND}}), picture(STAR, {size: px(14)}));
    pin(star, card, [1, 1]);
  }
  return port;
}

export const options = {
  theme: 'dark',
  background: BACKGROUND,
  linkColor: 0x9c8d77ff,
  linkArrow: true,
  springLength: 20,
  margin: 3,
  view: {linkWidth: 2.5, linkArrowSize: 10}
};
