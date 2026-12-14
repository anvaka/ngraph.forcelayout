// Social profile: a round photo, a story ring cut into one arc per story, a LIVE tag, the name
// with a verified mark after it, the handle and a followers chip
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

// ---- sample data (the design's spec) ---------------------------------------------------------
const face = (bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100"><clipPath id="c"><circle r="50"/></clipPath><g clip-path="url(#c)"><circle r="50" fill="${bg}"/>${body}</g></svg>`;
const torso = color => `<path d="M-40,50 C-38,22 -20,14 0,14 C20,14 38,22 40,50 Z" fill="${color}"/>`;
const PHOTOS = {
  amara: face('#ffd9a0', '<circle cx="0" cy="-18" r="27" fill="#2b1d14"/>' + torso('#2a9d8f') + '<rect x="-7" y="2" width="14" height="16" fill="#7a4a1f"/><ellipse cx="0" cy="-10" rx="16" ry="19" fill="#8d5524"/>'),
  mei: face('#f7d1dc', '<path d="M-23,-10 C-23,-42 23,-42 23,-10 V12 H-23 Z" fill="#1b1b1b"/>' + torso('#1d3557') + '<rect x="-7" y="2" width="14" height="16" fill="#e2b994"/><ellipse cx="0" cy="-10" rx="16" ry="19" fill="#f3d1b0"/><path d="M-17,-15 C-15,-33 15,-33 17,-15 C9,-23 -9,-23 -17,-15 Z" fill="#1b1b1b"/>'),
  leo: face('#cde3f7', torso('#3a4a5e') + '<rect x="-7" y="2" width="14" height="16" fill="#dba98a"/><ellipse cx="0" cy="-10" rx="16" ry="19" fill="#f1c6a4"/><path d="M-17,-14 C-18,-34 18,-34 17,-14 C12,-24 -10,-26 -17,-14 Z" fill="#7a4a2a"/>'),
  jonas: face('#e1e7d5', torso('#6b8f71') + '<rect x="-7" y="2" width="14" height="16" fill="#d29e7a"/><ellipse cx="0" cy="-10" rx="16" ry="19" fill="#e8b48f"/><path d="M-17,-16 C-16,-32 16,-32 17,-16 C10,-24 -10,-24 -17,-16 Z" fill="#9a9a9a"/><g fill="none" stroke="#2d2d2d" stroke-width="2.4"><circle cx="-7" cy="-10" r="5"/><circle cx="7" cy="-10" r="5"/><path d="M-2,-10 H2"/></g>')
};

export const nodes = [
  {id: 'amara', data: {name: 'Amara Okafor', handle: '@amaracodes', followers: 128000, followersText: '128K followers', verified: true, photo: PHOTOS.amara, stories: [{seen: false}, {seen: false}, {seen: true}], live: false}},
  {id: 'mei', data: {name: 'Mei Tanaka', handle: '@meitanaka', followers: 56900, followersText: '56.9K followers', verified: true, photo: PHOTOS.mei, stories: [], live: true}},
  {id: 'leo', data: {name: 'Leo Brandt', handle: '@leobuilds', followers: 4213, followersText: '4,213 followers', verified: false, photo: PHOTOS.leo, stories: [{seen: true}], live: false}},
  {id: 'jonas', data: {name: 'Jonas Weber', handle: '@jweber', followers: 812, followersText: '812 followers', verified: false, photo: PHOTOS.jonas, stories: [], live: false}}
];
export const links = [['amara', 'mei'], ['leo', 'amara'], ['jonas', 'mei'], ['leo', 'jonas']];
const MUTUAL = new Set(['amara->mei', 'leo->jonas']);

// ---- the look -------------------------------------------------------------------------------
const K = 0.25;                       // scene units per pixel of the mockup
const px = value => value * K;
const FONT = 'system-ui, sans-serif';
const SEEN = '#c7c9d1';
const VERIFIED = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7.6 -7.6 15.2 15.2"><path d="M0.00,-7.00 L1.55,-5.80 L3.50,-6.06 L4.24,-4.24 L6.06,-3.50 L5.80,-1.55 L7.00,0.00 L5.80,1.55 L6.06,3.50 L4.24,4.24 L3.50,6.06 L1.55,5.80 L0.00,7.00 L-1.55,5.80 L-3.50,6.06 L-4.24,4.24 L-6.06,3.50 L-5.80,1.55 L-7.00,0.00 L-5.80,-1.55 L-6.06,-3.50 L-4.24,-4.24 L-3.50,-6.06 L-1.55,-5.80 Z" fill="#1d9bf0" stroke="#1d9bf0" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3,0.2 L-0.8,2.4 L3.2,-2" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// The story gradient (#f58529 -> #dd2a7b -> #8134af, lower left to upper right) at an angle
const STOPS = [[0xf5, 0x85, 0x29], [0xdd, 0x2a, 0x7b], [0x81, 0x34, 0xaf]];
function storyColor(degrees) {
  let a = degrees * Math.PI / 180;
  let t = 0.5 + 0.345 * (Math.sin(a) + Math.cos(a)) / Math.SQRT2;
  let [from, to, f] = t < 0.5 ? [STOPS[0], STOPS[1], t * 2] : [STOPS[1], STOPS[2], t * 2 - 1];
  let rgb = from.map((c, i) => Math.round(c + (to[i] - c) * f));
  return `rgb(${rgb.join(',')})`;
}

// An arc of the ring from `a` to `b` degrees: in pieces when it takes the gradient, with round caps
function arc(port, size, width, a, b, seen, full) {
  let pieces = seen ? 1 : Math.ceil((b - a) / 6);
  let first;
  for (let i = 0; i < pieces; ++i) {
    let from = a + (b - a) * i / pieces, to = a + (b - a) * (i + 1) / pieces;
    let color = seen ? SEEN : storyColor((from + to) / 2);
    let piece = shape('disc', {size, color: 0, stroke: {width, color}, sweep: [from, Math.min(to + 0.8, b)]});
    pin(piece, port, 'center');
    first = first || piece;
  }
  if (!full) {
    let middle = (size - width) / (2 * size);
    for (let angle of [a, b]) {
      let r = angle * Math.PI / 180;
      let cap = shape('disc', {size: width, color: seen ? SEEN : storyColor(angle)});
      pin(cap, first, [0.5 + middle * Math.sin(r), 0.5 + middle * Math.cos(r)]);
    }
  }
  return first;
}

export function look(node) {
  let d = node.data;
  let radius = Math.min(36, Math.max(18, 1.5 + 6.4 * Math.log10(d.followers)));
  let stories = d.stories || [];
  let hasRing = d.live || stories.length > 0;
  let width = d.live || stories.some(s => !s.seen) ? 3.5 : 2.5;
  let outer = hasRing ? radius + 5 + width / 2 : radius;

  // The port: a disc of the background's color 4px outside the ring, so links stop there
  let port = shape('disc', {size: px(2 * (outer + 4)), color: '#ffffff'});
  let photo = pin(picture(d.photo, {size: px(2 * radius)}), port, 'center');
  let edge = photo;
  if (!hasRing) {
    pin(shape('disc', {size: px(2 * radius + 1), color: 0, stroke: {width: px(1), color: '#e3e5ea'}}), port, 'center');
  } else if (d.live || stories.length === 1) {
    edge = arc(port, px(2 * outer), px(width), 0, 360, !d.live && stories[0].seen, true);
  } else {
    let step = 360 / stories.length;
    stories.forEach((story, i) => {
      let ring = arc(port, px(2 * outer), px(width), 5 + i * step, 5 + i * step + step - 10, story.seen, false);
      if (i === 0) edge = ring;
    });
  }
  if (d.live) {
    let tag = shape('box', {size: [px(36), px(17)], corner: px(4.5), color: '#e1306c', stroke: {width: px(2), color: '#ffffff'}});
    around(tag, text('LIVE', {size: px(9), weight: 800, font: FONT, color: '#ffffff'}));
    edge = pin(tag, port, 'center', {offset: [0, -px(35)]});
  }

  let name = text(d.name, {size: px(13), weight: 700, font: FONT, color: '#0f1419'});
  let row = d.verified ? stack('right', [name, picture(VERIFIED, {size: px(15.2)})], {gap: px(3.4)}) : name;
  pin(row, edge, 'bottom', {anchor: 'baseline', gap: px(17)});

  let handle = text(d.handle, {size: px(11), weight: 400, font: FONT, color: '#536471'});
  pin(handle, name, 'baseline', {axis: 'y', offset: [0, -px(15)]});
  pin(handle, port, 'center', {axis: 'x'});

  let chipText = text(d.followersText, {size: px(10), weight: 600, font: FONT, color: '#536471'});
  let chip = around(shape('pill', {color: '#eff3f4'}), chipText, [px(8), px(2)]);
  pin(chip, handle, 'baseline', {anchor: 'top', offset: [0, -px(6)]});
  return port;
}

export const options = {
  theme: 'light',
  background: '#ffffff',
  linkColor: 0xcfd9deff,
  springLength: 45,
  margin: 4,
  view: {
    linkWidth: 2,
    linkArrowSize: 8,
    linkArrow: link => (MUTUAL.has(`${link.fromId}->${link.toId}`) ? 'none' : 'to')
  }
};
