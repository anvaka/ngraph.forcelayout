// Talent tree node: a pointy-top hex medallion in the colors of its state (locked, available,
// learning, maxed), a pictogram, rank pips, a learn or a lock badge, a name plate and a rank line.
// Keystones are larger, with a double frame and spikes. Links run between the medallions'
// vertices (not the bottom one, over the name plate, nor one with a badge), styled by the state
// of the talent they unlock, with a chevron in the middle.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'kindle', data: {name: 'Kindle', school: 'fire', icon: 'flame', rank: 5, maxRank: 5, state: 'maxed', keystone: false, requirement: null}},
  {id: 'living-bomb', data: {name: 'Living Bomb', school: 'fire', icon: 'bomb', rank: 2, maxRank: 5, state: 'learning', keystone: false, requirement: null}},
  {id: 'ember-ward', data: {name: 'Ember Ward', school: 'fire', icon: 'shield-flame', rank: 0, maxRank: 3, state: 'available', keystone: false, requirement: null}},
  {id: 'combustion', data: {name: 'Combustion', school: 'fire', icon: 'starburst', rank: 0, maxRank: 1, state: 'locked', keystone: true, requirement: 'requires Living Bomb 5/5'}}
];
const stateOf = id => nodes.find(node => node.id === id).data.state;
// A link takes the state of the talent it unlocks
export const links = [['kindle', 'living-bomb'], ['kindle', 'ember-ward'], ['living-bomb', 'combustion'], ['ember-ward', 'combustion']]
  .map(([from, to]) => [from, to, {state: stateOf(to)}]);

// The mockup's pixels, 4 to a scene unit
const S = 4;
const u = v => v / S;
const BG = '#0c0a12';
const FILL = '#211a33';   // the medallion's radial gradient #2d2345 to #15111f, flat
const SCHOOLS = {
  fire: {frame: '#ff7a3d', inner: '#6e3420', glyph: ['#ff5a1f', '#ffc46b'], pip: '#ffb070', text: '#ffd0a8', rank: '#ff9a5c'},
  frost: {frame: '#4fc3f7', inner: '#1d4a63', glyph: ['#2a8bd6', '#c6f0ff'], pip: '#8fdcff', text: '#cdeeff', rank: '#7fd3ff'}
};
const STATES = {
  maxed: {frame: '#f2c14e', inner: '#8a6a1f', glyph: ['#ff8a2a', '#fff0c2'], pip: '#ffd66b', text: '#ffe3a3', rank: '#f2c14e'},
  available: {frame: '#a99cc9', inner: '#4a4166', glyph: '#d9cff0', empty: '#8b7fae', text: '#e4dcf5', rank: '#ffd166'},
  locked: {frame: '#3d3656', inner: '#2a2540', glyph: '#4b4563', text: '#7d7697', rank: '#8a8299', fill: '#16131f'}
};
const paletteOf = d => ({fill: FILL, empty: '#6e5a78', ...(STATES[d.state] || SCHOOLS[d.school])});

// The pictograms, in a 42 x 42 box around the middle; a lit one has a gradient and highlights
const FLAME = 'M0 -16 C2 -9 9 -6 10 2 C11 10 6 15 0 15 C-6 15 -11 10 -10 3 C-9.5 -2 -6.5 -4 -5 -9 C-3 -6 -2.5 -3 -2 -1 C1 -4 1 -10 0 -16 Z';
const GLYPHS = {
  flame: (p, lit) => `<path d="${FLAME}" fill="${p}"/>` + (lit ? '<path d="M0.5 0 C3 3 5 6 4.5 9.5 C4 12.5 2 14 0 14 C-2.5 14 -4.5 12 -4.3 9.5 C-4 7 -1.5 5.5 0.5 0 Z" fill="#fff4d6"/>' : ''),
  bomb: (p, lit) => `<circle cx="-2" cy="3" r="10.5" fill="${p}"/>` +
    (lit ? '<path d="M-8.5 -1 A7.5 7.5 0 0 1 -3 -5.5" fill="none" stroke="#ffe0b8" stroke-width="1.6" stroke-linecap="round"/>' : '') +
    `<rect x="2.5" y="-9.5" width="7" height="6" rx="1" fill="${lit ? '#ff9a5c' : p}" transform="rotate(40 6 -6.5)"/>` +
    `<path d="M8 -9 Q10.5 -14 14.5 -13" fill="none" stroke="${lit ? '#ffc27a' : p}" stroke-width="1.6" stroke-linecap="round"/>` +
    `<path d="M15 -18 L16.2 -14.2 L20 -13 L16.2 -11.8 L15 -8 L13.8 -11.8 L10 -13 L13.8 -14.2 Z" fill="${lit ? '#fff1d6' : p}"/>`,
  'shield-flame': p => `<path d="M0 -15 L12 -10 V-1 C12 7 7 12.5 0 16 C-7 12.5 -12 7 -12 -1 V-10 Z" fill="#2a2340" stroke="${p}" stroke-width="2" stroke-linejoin="round"/><path d="${FLAME}" fill="${p}" transform="translate(0 1.5) scale(0.48)"/>`,
  starburst: p => `<path d="M0 -17 L2.87 -6.93 L8.49 -8.49 L6.93 -2.87 L17 0 L6.93 2.87 L8.49 8.49 L2.87 6.93 L0 17 L-2.87 6.93 L-8.49 8.49 L-6.93 2.87 L-17 0 L-6.93 -2.87 L-8.49 -8.49 L-2.87 -6.93 Z" fill="${p}"/><circle r="4.5" fill="#1b1828"/>`
};
function glyphOf(icon, paint) {
  let lit = Array.isArray(paint);
  let defs = lit ? `<defs><linearGradient id="g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${paint[0]}"/><stop offset="1" stop-color="${paint[1]}"/></linearGradient></defs>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-21 -21 42 42">${defs}${GLYPHS[icon](lit ? 'url(#g)' : paint, lit)}</svg>`;
}
const PADLOCK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -7 12 13"><path d="M-2.9 -1 V-3.6 A2.9 2.9 0 0 1 2.9 -3.6 V-1" fill="none" stroke="#000" stroke-width="1.6"/><rect x="-4.6" y="-1.2" width="9.2" height="7" rx="1.2"/></svg>';
// The dashed hexagon of a talent that can be learned (an outline no shape can draw: see the report)
const corners = r => [0, 60, 120, 180, 240, 300].map(a => `${(r * Math.sin(a * Math.PI / 180)).toFixed(2)},${(-r * Math.cos(a * Math.PI / 180)).toFixed(2)}`).join(' ');
const LEARN_RING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-51 -51 102 102"><polygon points="${corners(49)}" fill="none" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.85"/></svg>`;

// A filled hexagon with points at the top and bottom, circumradius r, its middle on `at`: the
// shapes have its points at the sides, so it is a band with a triangle on top and half a diamond
// under it. Opaque pieces overlap a little, so no seam shows between them.
function hexagon(at, r, color, name) {
  let w = Math.sqrt(3) * r;
  let lap = color.length > 7 ? 0 : u(0.3);
  let band = shape('rect', {size: [w, r + 2 * lap], color, name});
  pin(band, at);
  pin(shape('triangle', {size: [w, r / 2], color, name: name + ' top'}), band, 'top', {gap: -lap});
  pin(shape('diamond', {size: [w, r], color, sweep: [90, 270], name: name + ' bottom'}), band, [0.5, 0], {offset: [0, lap]});
}
// An outline `width` wide centred on the hexagon of circumradius r: a hexagon in its color and
// one in the fill inside it (a line w wide moves the corners by w / cos 30°)
function hexLine(at, r, width, color, fill, name) {
  let corner = width / Math.sqrt(3);
  hexagon(at, u(r + corner), color, name);
  hexagon(at, u(r - corner), fill, name + ' fill');
}

export function look(node) {
  let d = node.data;
  let p = paletteOf(d);
  let R = d.keystone ? 54 : 42;
  // A clear port in the middle, and clear ends of no size on the frame's outer vertices: a link
  // takes the nearest pair. Not the bottom vertex, over the name plate and the lock badge, nor
  // the upper right one where an available talent's learn badge sits
  let port = shape('disc', {size: u(2), color: 0, name: 'port'});
  let tip = R + 3 / Math.sqrt(3);
  for (let a of [0, 60, 120, 240, 300]) {
    if (a === 60 && d.state === 'available') continue;
    let angle = a * Math.PI / 180;
    pin(shape('rect', {size: 0, color: 0, end: 'vertex', name: 'vertex ' + a}), port, 'center', {offset: [u(tip * Math.sin(angle)), u(tip * Math.cos(angle))]});
  }
  if (d.state === 'maxed') {
    [[52, '#ffb34714'], [48, '#ffb3472e'], [45, '#ffb3474d']].forEach(([r, color], i) => hexagon(port, u(r), color, 'glow ' + i));
  }
  if (d.state === 'available') pin(picture(LEARN_RING, {size: u(102), name: 'learn ring'}), port);
  if (d.keystone) {
    // Spikes out of every corner but the bottom one: short arcs of a ring 8 px wide
    for (let a of [0, 60, 120, 240, 300]) {
      pin(shape('disc', {size: u(130), color: 0, stroke: {width: u(8), color: p.frame}, sweep: [a - 1.4, a + 1.4], name: 'spike ' + a}), port);
    }
  }
  hexLine(port, R, 3, p.frame, p.fill, 'frame');
  if (d.keystone) hexLine(port, 47, 1.5, p.frame, p.fill, 'second frame');
  hexLine(port, d.keystone ? 42 : 36, 1, p.inner, p.fill, 'inner frame');

  let glyph = d.keystone ? 1.25 : 1;
  pin(picture(glyphOf(d.icon, p.glyph), {size: u(42 * glyph), name: d.icon}), port, 'center', {offset: [0, u(d.keystone ? 3 : 5)]});
  if (d.maxRank > 1 && d.maxRank <= 5) {
    let pips = Array.from({length: d.maxRank}, (_, i) => (i < d.rank ?
      shape('diamond', {size: u(6), color: p.pip, name: 'pip ' + i}) :
      shape('diamond', {size: u(6), color: 0, stroke: {width: u(1), color: p.empty}, name: 'pip ' + i})));
    pin(stack('right', pips, {gap: u(2)}), port, 'center', {offset: [0, -u(25)]});
  }
  if (d.state === 'available') {
    let badge = shape('disc', {size: u(21), color: '#ffd166', stroke: {width: u(2), color: BG}, name: 'learn badge'});
    pin(badge, port, 'center', {offset: [u(36.4), u(21)]});
    pin(shape('pill', {size: [u(11.4), u(2.4)], color: '#2a1f0a', name: 'plus'}), badge);
    pin(shape('pill', {size: [u(2.4), u(11.4)], color: '#2a1f0a', name: 'plus stem'}), badge);
  }
  if (d.state === 'locked') {
    let badge = shape('disc', {size: u(23.5), color: '#1a1726', stroke: {width: u(1.5), color: '#5a5470'}, name: 'lock badge'});
    pin(badge, port, 'center', {offset: [0, -u(R)]});
    pin(picture(PADLOCK, {size: [u(12), u(13)], color: '#9a92b4', name: 'padlock'}), badge);
  }

  // Letter spacing of 1.4 px, as hair spaces between the letters
  let name = text(Array.from(d.name.toUpperCase()).join(' '), {size: u(11), font: 'serif', color: p.text});
  let plate = around(shape('box', {corner: u(3), color: '#0b0912eb', stroke: {width: u(1), color: p.frame + '80'}, name: 'plate'}), name, [u(10), u(2.4)]);
  pin(plate, port, 'center', {anchor: 'top', offset: [0, -u(R + (d.keystone ? 18 : 9))]});
  let line = d.state === 'locked' ?
    text(d.requirement, {size: u(10.5), font: 'serif', weight: 'italic 400', color: p.rank}) :
    // (the rank alone: the gold frame and full pips say maxed, the + badge and the dashed ring learnable)
    text(`${d.rank}/${d.maxRank}`, {size: u(10), font: 'ui-monospace, monospace', color: p.rank});
  pin(line, plate, 'bottom', {anchor: 'baseline', offset: [0, -u(14)]});
  return port;
}

const LINKS = {
  active: {color: 0xff8a3dff, width: 5, chevron: '#fff1d6', stroke: 2.4},
  open: {color: 0x7d71a0ff, width: 3, chevron: '#c9bfe6', stroke: 2.2},
  // (the lock badge's stroke: below the open links' colour, so the order of states still reads,
  // but a keystone's two prerequisites show on the dark page)
  locked: {color: 0x5a5470ff, width: 2.5, dash: [6, 5]}
};
const kindOf = link => (link.data.state === 'locked' ? 'locked' : link.data.state === 'available' ? 'open' : 'active');

// One chevron in the middle, pointing at the talent the link unlocks: the right half of a
// diamond's outline. Its stroke lies inside the outline, so the diamond is the chevron's path
// (8 long, 12 high) grown by half the stroke: the tip 2 px further, the back 1.5 px higher
export function linkLook(link) {
  let style = LINKS[kindOf(link)];
  if (!style.chevron) return null;
  let chevron = shape('diamond', {size: [u(20), u(15)], sweep: [0, 180], color: 0, stroke: {width: u(style.stroke), color: style.chevron}, name: 'chevron'});
  return {mark: chevron, offset: [-u(5), 0], turn: true};
}

export const options = {
  // Prerequisites above what they unlock
  flow: 'down',
  theme: 'dark',
  // The page's radial gradient (#211b35 in the middle to #0c0a12), as one color
  background: '#17132a',
  linkColor: link => LINKS[kindOf(link)].color,
  linkArrow: 'none',
  springLength: 40,
  margin: 4,
  view: {
    linkWidth: link => ({scene: u(LINKS[kindOf(link)].width)}),
    linkDash: link => (LINKS[kindOf(link)].dash ? {scene: LINKS[kindOf(link)].dash.map(u)} : null),
    linkEnd: () => 'vertex'
  },
  marks: {halo: '#0c0a12e6'}
};
