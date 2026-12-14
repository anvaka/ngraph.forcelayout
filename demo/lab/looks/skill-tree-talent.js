// Talent tree node: a pointy-top hex medallion with a frame and an inner line, a pictogram, rank
// pips, a glow when maxed, a dashed ring and a learn badge when available, a lock badge, spikes
// and a double frame on a keystone, a name plate and a rank line under it.
// Scale: 1 scene unit = 4 px of the mockup.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'kindle', data: {name: 'Kindle', school: 'fire', icon: 'flame', rank: 5, maxRank: 5, state: 'maxed', keystone: false, requirement: null}},
  {id: 'living-bomb', data: {name: 'Living Bomb', school: 'fire', icon: 'bomb', rank: 2, maxRank: 5, state: 'learning', keystone: false, requirement: null}},
  {id: 'ember-ward', data: {name: 'Ember Ward', school: 'fire', icon: 'shield-flame', rank: 0, maxRank: 3, state: 'available', keystone: false, requirement: null}},
  {id: 'combustion', data: {name: 'Combustion', school: 'fire', icon: 'starburst', rank: 0, maxRank: 1, state: 'locked', keystone: true, requirement: 'requires Living Bomb 5/5'}}
];
export const links = [['kindle', 'living-bomb'], ['kindle', 'ember-ward'], ['living-bomb', 'combustion'], ['ember-ward', 'combustion']];

const px = v => v / 4;
// One color for the page (the mockup's is a radial gradient from #211b35 to #0c0a12)
const BACKGROUND = '#18132a';
const CAP = 0.7;
// How far a stroke of half width w moves a hexagon's corners: w / cos 30°
const K = 2 / Math.sqrt(3);
const SCHOOLS = {
  fire: {frame: '#ff7a3d', inner: '#6e3420', glyph: ['#ff5a1f', '#ffc46b'], pip: '#ffb070', text: '#ffd0a8', rank: '#ff9a5c'},
  frost: {frame: '#4fc3f7', inner: '#1d4a63', glyph: ['#2a8bd6', '#c6f0ff'], pip: '#8fdcff', text: '#cdeeff', rank: '#7fd3ff'}
};
const FILL = {fill: '#1a1527', light: '#2d2345', plate: 0.5, empty: '#6e5a78'};
const STATES = {
  maxed: {...FILL, frame: '#f2c14e', inner: '#8a6a1f', glyph: ['#ff8a2a', '#fff0c2'], pip: '#ffd66b', text: '#ffe3a3', rank: '#f2c14e', plate: 0.55},
  available: {...FILL, frame: '#a99cc9', inner: '#4a4166', glyph: '#d9cff0', pip: '#d9cff0', empty: '#8b7fae', text: '#e4dcf5', rank: '#ffd166'},
  locked: {frame: '#3d3656', inner: '#2a2540', glyph: '#4b4563', pip: '#4b4563', empty: '#3d3656', text: '#7d7697', rank: '#8a8299', fill: '#15121e', light: '#1b1828', plate: 1}
};
const styleOf = d => STATES[d.state] || {...FILL, ...SCHOOLS[d.school]};

export function look(node) {
  let d = node.data;
  let s = styleOf(d);
  let R = px(d.keystone ? 54 : 42);

  // Under the medallion (made before it): the glow of a maxed talent, three bands fading out;
  // the dashed ring of one that can be learned
  let under = [];
  if (d.state === 'maxed') {
    for (let [out, share] of [[11, 0.05], [9, 0.11], [7, 0.19], [5, 0.29], [3.5, 0.4]]) under.push(hex(R + px(out), mix(BACKGROUND, '#ffb347', share)));
  }
  // The port: the outer frame, a 3 px stroke (a hexagon in the frame's color, the fill over it)
  let port = hex(R + px(1.5) * K, s.frame);
  under.forEach(mark => pin(mark, port));
  if (d.state === 'available') dashedHexagon(port, R + px(7), mix(BACKGROUND, '#ffd166', 0.85));
  hex(R - px(1.5) * K, s.fill, port);
  if (d.keystone) ring(port, px(47), px(1.5), s.frame, s.fill);
  ring(port, px(d.keystone ? 42 : 36), px(1), s.inner, s.fill);
  // The fill's light from the upper middle (a radial gradient in the mockup)
  for (let size of [46, 34, 22]) pin(shape('disc', {size: px(size), color: s.light + '38'}), port, 'center', {offset: [0, px(8)]});

  // The pictogram, a little above the middle
  pin(picture(glyph(d.icon, s.glyph), {size: px(d.keystone ? 50 : 40)}), port, 'center', {offset: [0, px(d.keystone ? 3 : 5)]});

  // Rank pips, 8 px apart, 25 px under the middle
  if (d.maxRank > 1 && d.maxRank <= 5) {
    for (let i = 0; i < d.maxRank; ++i) {
      let at = {offset: [px((i - (d.maxRank - 1) / 2) * 8), -px(25)]};
      if (i < d.rank) pin(shape('diamond', {size: px(6), color: s.pip}), port, 'center', at);
      else {
        pin(shape('diamond', {size: px(7.4), color: s.empty}), port, 'center', at);
        pin(shape('diamond', {size: px(4.6), color: s.fill}), port, 'center', at);
      }
    }
  }

  // A keystone's spikes, out of every corner but the bottom one
  if (d.keystone) {
    for (let angle of [90, 30, -30, 150, -150]) {
      let [ux, uy] = [Math.cos(angle * Math.PI / 180), Math.sin(angle * Math.PI / 180)];
      bar(port, [ux * px(57), uy * px(57)], [ux * px(65), uy * px(65)], px(3), s.frame);
    }
  }

  // Badges: learn on the upper right corner, lock on the bottom corner
  if (d.state === 'available') {
    let dot = shape('disc', {size: px(17), color: '#ffd166'});
    pin(shape('pill', {size: [px(11.4), px(2.4)], color: '#2a1f0a'}), dot);
    pin(shape('pill', {size: [px(2.4), px(11.4)], color: '#2a1f0a'}), dot);
    pin(around(shape('disc', {size: px(21), color: '#0c0a12'}), dot), port, 'center', {offset: [R * Math.sqrt(3) / 2, R / 2]});
  }
  if (d.state === 'locked') {
    let disc = around(shape('disc', {size: px(20.5), color: '#1a1726'}), picture(LOCK, {size: px(12)}));
    pin(around(shape('disc', {size: px(23.5), color: '#5a5470'}), disc), port, 'center', {offset: [0, -R]});
  }

  // The name plate, its top 9 px under the bottom corner (18 for a keystone), the rank or the
  // requirement under it
  let name = text(spaced(d.name.toUpperCase()), {size: px(11), font: 'serif', weight: 400, color: s.text});
  let fill = around(shape('box', {corner: px(2.5), color: '#0b0912'}), name, [px(9.5), px(2.4)]);
  let plate = around(shape('box', {corner: px(3.5), color: mix(BACKGROUND, s.frame, s.plate)}), fill, px(1));
  let line = d.state === 'locked' && d.requirement
    ? text(d.requirement, {size: px(10.5), font: 'serif', weight: 'italic 400', color: s.rank})
    : text(`${d.rank}/${d.maxRank}${d.state === 'maxed' ? ' · MAX' : d.state === 'available' ? ' · learn' : ''}`, {size: px(10), font: 'monospace', weight: 400, color: s.rank});
  // A box of the background under the line keeps links off its letters (the mockup's halo); over
  // the bare background the letters would get the theme's navy halo instead
  stack('down', [plate, around(shape('box', {corner: px(2), color: BACKGROUND}), line, [px(2), 0])], {gap: px(4)});
  pin(plate, port, 'center', {anchor: 'top', offset: [0, -R - px(d.keystone ? 18 : 9) + px(0.5)]});
  return port;
}

// A pointy-top hexagon of circumradius r: a band across its middle and two diamonds, the upper
// and lower halves of which are its points. Returns the band; with `at`, centred on that mark
function hex(r, color, at) {
  let w = r * Math.sqrt(3);
  let band = shape('rect', {size: [w, r], color});
  pin(shape('diamond', {size: [w, r], color}), band, 'center', {offset: [0, r / 2]});
  pin(shape('diamond', {size: [w, r], color}), band, 'center', {offset: [0, -r / 2]});
  if (at) pin(band, at);
  return band;
}

// A hexagonal line of circumradius r and `width`: a hexagon in its color, a smaller one in the fill
function ring(at, r, width, color, fill) {
  hex(r + width / 2 * K, color, at);
  hex(r - width / 2 * K, fill, at);
}

// A bar from a to b (from the middle of `at`), `width` wide with round ends: discs one after
// another (a shape can't be turned)
function bar(at, a, b, width, color) {
  let length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let count = Math.max(1, Math.ceil(length / (width / 4)));
  for (let i = 0; i <= count; ++i) {
    let t = i / count;
    pin(shape('disc', {size: width, color}), at, 'center', {offset: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]});
  }
}

// A dashed pointy-top hexagon of circumradius r: 4 px dashes, 4 px gaps, 1.5 px wide
function dashedHexagon(at, r, color) {
  let dash = px(4), gap = px(4), width = px(1.5);
  let corners = [90, 30, -30, -90, -150, 150].map(a => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)]);
  corners.forEach((a, i) => {
    let b = corners[(i + 1) % 6];
    let length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let count = Math.floor((length + gap) / (dash + gap));
    let start = (length - (count * (dash + gap) - gap)) / 2;
    let along = t => [a[0] + (b[0] - a[0]) * t / length, a[1] + (b[1] - a[1]) * t / length];
    for (let k = 0; k < count; ++k) {
      let t = start + k * (dash + gap);
      if (Math.abs(b[0] - a[0]) < 1e-9) pin(shape('rect', {size: [width, dash], color}), at, 'center', {offset: along(t + dash / 2)});
      else bar(at, along(t + width / 2), along(t + dash - width / 2), width, color);
    }
  });
}

// Letter spacing: a hair space between the letters
function spaced(value) {
  return Array.from(value).join(' ');
}

// `a` mixed with `b`: share 0 is a, 1 is b
function mix(a, b, share) {
  let channels = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  let [x, y] = [channels(a), channels(b)];
  return '#' + x.map((c, i) => Math.round(c + (y[i] - c) * share).toString(16).padStart(2, '0')).join('');
}

// Pictograms (the mockup's), in their state's paint: a gradient [bottom, top] or one color
const FLAME = 'M0 -16 C2 -9 9 -6 10 2 C11 10 6 15 0 15 C-6 15 -11 10 -10 3 C-9.5 -2 -6.5 -4 -5 -9 C-3 -6 -2.5 -3 -2 -1 C1 -4 1 -10 0 -16 Z';
const CORE = 'M0.5 0 C3 3 5 6 4.5 9.5 C4 12.5 2 14 0 14 C-2.5 14 -4.5 12 -4.3 9.5 C-4 7 -1.5 5.5 0.5 0 Z';
const STAR = 'M0 -17 L2.87 -6.93 L8.49 -8.49 L6.93 -2.87 L17 0 L6.93 2.87 L8.49 8.49 L2.87 6.93 L0 17 L-2.87 6.93 L-8.49 8.49 L-6.93 2.87 L-17 0 L-6.93 -2.87 L-8.49 -8.49 L-2.87 -6.93 Z';
const LOCK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -7 12 14"><path d="M-2.9 -1 V-3.6 A2.9 2.9 0 0 1 2.9 -3.6 V-1" fill="none" stroke="#9a92b4" stroke-width="1.6"/><rect x="-4.6" y="-1.2" width="9.2" height="7" rx="1.2" fill="#9a92b4"/></svg>';

function glyph(icon, paint) {
  let lit = Array.isArray(paint);
  let fill = lit ? 'url(#g)' : paint;
  let one = color => lit ? color : paint;
  let defs = lit ? `<defs><linearGradient id="g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${paint[0]}"/><stop offset="1" stop-color="${paint[1]}"/></linearGradient></defs>` : '';
  let parts = {
    flame: `<path d="${FLAME}" fill="${fill}"/>` + (lit ? `<path d="${CORE}" fill="#fff4d6"/>` : ''),
    bomb: `<circle cx="-2" cy="3" r="10.5" fill="${fill}"/>` +
      (lit ? '<path d="M-8.5 -1 A7.5 7.5 0 0 1 -3 -5.5" fill="none" stroke="#ffe0b8" stroke-width="1.6" stroke-linecap="round"/>' : '') +
      `<rect x="2.5" y="-9.5" width="7" height="6" rx="1" fill="${one('#ff9a5c')}" transform="rotate(40 6 -6.5)"/>` +
      `<path d="M8 -9 Q10.5 -14 14.5 -13" fill="none" stroke="${one('#ffc27a')}" stroke-width="1.6" stroke-linecap="round"/>` +
      `<path d="M15 -18 L16.2 -14.2 L20 -13 L16.2 -11.8 L15 -8 L13.8 -11.8 L10 -13 L13.8 -14.2 Z" fill="${one('#fff1d6')}"/>`,
    'shield-flame': `<path d="M0 -15 L12 -10 V-1 C12 7 7 12.5 0 16 C-7 12.5 -12 7 -12 -1 V-10 Z" fill="#2a2340" stroke="${lit ? paint[1] : paint}" stroke-width="2" stroke-linejoin="round"/><g transform="translate(0 1.5) scale(0.48)"><path d="${FLAME}" fill="${fill}"/></g>`,
    starburst: `<path d="${STAR}" fill="${fill}"/><circle r="4.5" fill="#1b1828"/>`
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 40 40">${defs}${parts[icon]}</svg>`;
}

// A link takes the state of the talent it unlocks: active, open or locked
const byId = new Map(nodes.map(n => [n.id, n.data]));
const linkColor = link => {
  let d = byId.get(link.toId);
  return d.state === 'locked' ? 0x3d3656ff : d.rank > 0 ? 0xff8a3dff : 0x7d71a0ff;
};

export const options = {
  theme: 'dark',
  background: BACKGROUND,
  linkColor,
  linkArrow: false,
  springLength: 30,
  margin: 2,
  view: {linkWidth: 3}
};
