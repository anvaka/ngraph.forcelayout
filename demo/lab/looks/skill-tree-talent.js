// Talent tree node: a hex medallion framed by its state, rank pips, a glow when maxed, a dashed
// ring and a learn badge when available, a lock and spikes on a locked keystone, a name plate
// and a rank line under it (skill-tree-talent)
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'kindle', data: {name: 'Kindle', school: 'fire', icon: 'flame', rank: 5, maxRank: 5, state: 'maxed', keystone: false, requirement: null}},
  {id: 'living-bomb', data: {name: 'Living Bomb', school: 'fire', icon: 'bomb', rank: 2, maxRank: 5, state: 'learning', keystone: false, requirement: null}},
  {id: 'ember-ward', data: {name: 'Ember Ward', school: 'fire', icon: 'shield-flame', rank: 0, maxRank: 3, state: 'available', keystone: false, requirement: null}},
  {id: 'combustion', data: {name: 'Combustion', school: 'fire', icon: 'starburst', rank: 0, maxRank: 1, state: 'locked', keystone: true, requirement: 'requires Living Bomb 5/5'}}
];
export const links = [['kindle', 'living-bomb'], ['kindle', 'ember-ward'], ['living-bomb', 'combustion'], ['ember-ward', 'combustion']];

const BACKGROUND = '#16121f';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const SERIF = '"Times New Roman", Times, serif';
// Scene units per pixel of the design: a medallion (84 px) is 21 units across
const px = value => value * 0.25;

const SCHOOLS = {
  fire: {frame: '#ff7a3d', inner: '#6e3420', glyph: ['#ff5a1f', '#ffc46b'], pip: '#ffb070', text: '#ffd0a8', rank: '#ff9a5c'},
  frost: {frame: '#4fc3f7', inner: '#1d4a63', glyph: ['#2a8bd6', '#c6f0ff'], pip: '#8fdcff', text: '#cdeeff', rank: '#7fd3ff'}
};
const STATES = {
  maxed: {frame: '#f2c14e', inner: '#8a6a1f', glyph: ['#ff8a2a', '#fff0c2'], pip: '#ffd66b', text: '#ffe3a3', rank: '#f2c14e'},
  available: {frame: '#a99cc9', inner: '#4a4166', glyph: '#d9cff0', pip: '#ffd166', empty: '#8b7fae', text: '#e4dcf5', rank: '#ffd166'},
  locked: {frame: '#3d3656', inner: '#2a2540', glyph: '#4b4563', fill: '#16131f', text: '#7d7697', rank: '#8a8299'}
};
const paletteOf = ({state, school}) => ({fill: '#211a33', empty: '#6e5a78', ...(STATES[state] || SCHOOLS[school])});

// Pictograms in a 40 x 40 box around 0, 0, lit by a gradient (two colors) or flat (one)
const FLAME = 'M0 -16 C2 -9 9 -6 10 2 C11 10 6 15 0 15 C-6 15 -11 10 -10 3 C-9.5 -2 -6.5 -4 -5 -9 C-3 -6 -2.5 -3 -2 -1 C1 -4 1 -10 0 -16 Z';
const ICONS = {
  flame: (fill, lit) => `<path d="${FLAME}" fill="${fill}"/>` + (lit ? '<path d="M0.5 0 C3 3 5 6 4.5 9.5 C4 12.5 2 14 0 14 C-2.5 14 -4.5 12 -4.3 9.5 C-4 7 -1.5 5.5 0.5 0 Z" fill="#fff4d6"/>' : ''),
  bomb: (fill, lit) => `<circle cx="-2" cy="3" r="10.5" fill="${fill}"/>` +
    (lit ? '<path d="M-8.5 -1 A7.5 7.5 0 0 1 -3 -5.5" fill="none" stroke="#ffe0b8" stroke-width="1.6" stroke-linecap="round"/>' : '') +
    `<rect x="2.5" y="-9.5" width="7" height="6" rx="1" fill="${lit ? '#ff9a5c' : fill}" transform="rotate(40 6 -6.5)"/>` +
    `<path d="M8 -9 Q10.5 -14 14.5 -13" fill="none" stroke="${lit ? '#ffc27a' : fill}" stroke-width="1.6" stroke-linecap="round"/>` +
    `<path d="M15 -18 L16.2 -14.2 L20 -13 L16.2 -11.8 L15 -8 L13.8 -11.8 L10 -13 L13.8 -14.2 Z" fill="${lit ? '#fff1d6' : fill}"/>`,
  'shield-flame': fill => `<path d="M0 -15 L12 -10 V-1 C12 7 7 12.5 0 16 C-7 12.5 -12 7 -12 -1 V-10 Z" fill="#2a2340" stroke="${fill}" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="${FLAME}" fill="${fill}" transform="translate(0 1.5) scale(0.48)"/>`,
  starburst: fill => `<path d="M0 -17 L2.87 -6.93 L8.49 -8.49 L6.93 -2.87 L17 0 L6.93 2.87 L8.49 8.49 L2.87 6.93 L0 17 L-2.87 6.93 L-8.49 8.49 L-6.93 2.87 L-17 0 L-6.93 -2.87 L-8.49 -8.49 L-2.87 -6.93 Z" fill="${fill}"/><circle r="4.5" fill="#1b1828"/>`
};
function iconOf(name, glyph) {
  let lit = Array.isArray(glyph);
  let defs = lit ? `<defs><linearGradient id="g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${glyph[0]}"/><stop offset="1" stop-color="${glyph[1]}"/></linearGradient></defs>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 40 40">${defs}${ICONS[name](lit ? 'url(#g)' : glyph, lit)}</svg>`;
}
const LOCK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -7.5 10 15"><path d="M-2.9 -1 V-3.6 A2.9 2.9 0 0 1 2.9 -3.6 V-1" fill="none" stroke="#000" stroke-width="1.6"/><rect x="-4.6" y="-1.2" width="9.2" height="7" rx="1.2"/></svg>';

// A hexagon of circumradius r (its points at the left and right: the view has no other)
const hexagon = (r, options) => shape('hexagon', {size: [px(2 * r), px(Math.sqrt(3) * r)], ...options});
// Its line `width` wide, centered on the circumradius r as an SVG stroke is
const outline = (r, width, color, dash) => hexagon(r + width / Math.sqrt(3), {color: 0, stroke: {width: px(width), color, dash: dash && dash.map(px)}});
// Letters spaced apart (the text mark has no letter spacing): hair spaces between them
const spaced = value => Array.from(value.toUpperCase()).join(' ');

export function look(node) {
  let d = node.data;
  let p = paletteOf(d);
  let r = d.keystone ? 54 : 42;
  let center = mark => pin(mark, port, 'center');
  // The glow of a maxed talent, three fading lines outside the frame, under the medallion
  let glow = d.state === 'maxed' ? ['#ffb3474d', '#ffb3472e', '#ffb34714'].map((color, k) => hexagon(r + 1.7 + 3.5 * (k + 1), {color: 0, stroke: {width: px(3.5), color}})) : [];
  let port = hexagon(r + 3 / Math.sqrt(3), {color: p.fill, stroke: {width: px(3), color: p.frame}, name: 'medallion'});
  glow.forEach(center);
  if (d.keystone) {
    center(outline(47, 1.5, p.frame));
    center(outline(42, 1, p.inner));
    // A spike out of every corner: a narrow sweep of a ring from 57 to 65 px
    for (let angle = 30; angle < 360; angle += 60) {
      center(shape('disc', {size: px(130), color: 0, stroke: {width: px(8), color: p.frame}, sweep: [angle - 1.4, angle + 1.4]}));
    }
  } else {
    center(outline(36, 1, p.inner));
  }
  if (d.state === 'available') center(outline(49, 1.5, '#ffd166d9', [4, 4]));
  pin(picture(iconOf(d.icon, p.glyph), {size: px(d.keystone ? 50 : 40)}), port, 'center', {offset: [0, px(d.keystone ? 3 : 5)]});
  // Rank pips, filled up to the rank (none for a 1-rank talent, or above 5)
  if (d.maxRank > 1 && d.maxRank <= 5) {
    let pips = [];
    for (let i = 0; i < d.maxRank; ++i) {
      pips.push(i < d.rank ? shape('diamond', {size: px(6), color: p.pip}) : shape('diamond', {size: px(6), color: 0, stroke: {width: px(1), color: p.empty}}));
    }
    pin(stack('right', pips, {gap: px(2)}), port, 'center', {offset: [0, -px(25)]});
  }
  if (d.state === 'available') {
    // The learn badge on the upper right corner
    let bar = shape('pill', {size: [px(11.4), px(2.4)], color: '#2a1f0a'});
    pin(shape('pill', {size: [px(2.4), px(11.4)], color: '#2a1f0a'}), bar, 'center');
    pin(around(shape('disc', {size: px(21), color: '#ffd166', stroke: {width: px(2), color: BACKGROUND}}), bar), port, [0.75, 1]);
  }
  if (d.state === 'locked') {
    let lock = around(shape('disc', {size: px(23.5), color: '#1a1726', stroke: {width: px(1.5), color: '#5a5470'}}), picture(LOCK, {size: [px(10), px(15)], color: '#9a92b4'}));
    pin(lock, port, [0.5, 0]);
  }
  // The name plate, and the rank (or the requirement) 14 px under it
  let name = text(spaced(d.name), {size: px(11), font: SERIF, weight: 400, color: p.text});
  let plate = around(shape('box', {corner: px(3), color: '#0b0912eb', stroke: {width: px(1), color: p.frame + '80'}}), name, [px(10), px(2.4)]);
  pin(plate, port, 'bottom', {gap: px(d.keystone ? 18 : 9)});
  let more = d.state === 'locked' ?
    text(d.requirement, {size: px(10.5), font: SERIF, weight: 'italic 400', color: p.rank}) :
    text(`${d.rank}/${d.maxRank}` + (d.state === 'maxed' ? ' · MAX' : d.state === 'available' ? ' · learn' : ''), {size: px(10), font: MONO, weight: 400, color: p.rank});
  pin(more, plate, 'bottom', {gap: px(14), anchor: 'baseline'});
  return port;
}

const linkColors = {maxed: 0xff8a3dff, learning: 0xff8a3dff, available: 0x7d71a0ff, locked: 0x3d3656ff};
const stateOf = Object.fromEntries(nodes.map(node => [node.id, node.data.state]));

export const options = {
  theme: 'dark',
  background: BACKGROUND,
  // The link takes the state of the talent it unlocks
  linkColor: link => linkColors[stateOf[link.toId]],
  linkArrow: false,
  springLength: 25,
  margin: 4,
  view: {linkWidth: 3}
};
