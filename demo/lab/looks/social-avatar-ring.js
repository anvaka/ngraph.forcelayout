// Social profile: a round photo, a story ring cut into one arc per story (unseen arcs in the
// story gradient, seen ones grey), a LIVE tag, the name with a verified mark after it, the
// handle and a followers chip. Scale: 1 scene unit = 5 px of the mockup.
import {shape, text, picture, around, pin, group} from 'ngraph.forcelayout.view';

const PX = 1 / 5;

// Portraits (the mockup's illustrations): a 100 x 100 drawing clipped to a circle
const portrait = parts => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100"><defs><clipPath id="c"><circle r="50"/></clipPath></defs><g clip-path="url(#c)">${parts}</g></svg>`;
const body = (skin, neck, shirt) => `<path d="M-40,50 C-38,22 -20,14 0,14 C20,14 38,22 40,50 Z" fill="${shirt}"/><rect x="-7" y="2" width="14" height="16" fill="${neck}"/><ellipse cx="0" cy="-10" rx="16" ry="19" fill="${skin}"/>`;
const PHOTOS = {
  amara: portrait('<circle r="50" fill="#ffd9a0"/><circle cx="0" cy="-18" r="27" fill="#2b1d14"/>' + body('#8d5524', '#7a4a1f', '#2a9d8f')),
  mei: portrait('<circle r="50" fill="#f7d1dc"/><path d="M-23,-10 C-23,-42 23,-42 23,-10 V12 H-23 Z" fill="#1b1b1b"/>' + body('#f3d1b0', '#e2b994', '#1d3557') + '<path d="M-17,-15 C-15,-33 15,-33 17,-15 C9,-23 -9,-23 -17,-15 Z" fill="#1b1b1b"/>'),
  leo: portrait('<circle r="50" fill="#cde3f7"/>' + body('#f1c6a4', '#dba98a', '#3a4a5e') + '<path d="M-17,-14 C-18,-34 18,-34 17,-14 C12,-24 -10,-26 -17,-14 Z" fill="#7a4a2a"/>'),
  jonas: portrait('<circle r="50" fill="#e1e7d5"/>' + body('#e8b48f', '#d29e7a', '#6b8f71') + '<path d="M-17,-16 C-16,-32 16,-32 17,-16 C10,-24 -10,-24 -17,-16 Z" fill="#9a9a9a"/><g fill="none" stroke="#2d2d2d" stroke-width="2.4"><circle cx="-7" cy="-10" r="5"/><circle cx="7" cy="-10" r="5"/><path d="M-2,-10 H2"/></g>')
};

const VERIFIED = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 16 16"><path d="M0.00,-7.00 L1.55,-5.80 L3.50,-6.06 L4.24,-4.24 L6.06,-3.50 L5.80,-1.55 L7.00,0.00 L5.80,1.55 L6.06,3.50 L4.24,4.24 L3.50,6.06 L1.55,5.80 L0.00,7.00 L-1.55,5.80 L-3.50,6.06 L-4.24,4.24 L-6.06,3.50 L-5.80,1.55 L-7.00,0.00 L-5.80,-1.55 L-6.06,-3.50 L-4.24,-4.24 L-3.50,-6.06 L-1.55,-5.80 Z" fill="#1d9bf0" stroke="#1d9bf0" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3,0.2 L-0.8,2.4 L3.2,-2" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export const nodes = [
  {id: 'amara', data: {name: 'Amara Okafor', handle: '@amaracodes', followers: 128000, followersText: '128K followers', verified: true, photo: PHOTOS.amara, stories: [{seen: false}, {seen: false}, {seen: true}], live: false}},
  {id: 'mei', data: {name: 'Mei Tanaka', handle: '@meitanaka', followers: 56900, followersText: '56.9K followers', verified: true, photo: PHOTOS.mei, stories: [], live: true}},
  {id: 'leo', data: {name: 'Leo Brandt', handle: '@leobuilds', followers: 4213, followersText: '4,213 followers', verified: false, photo: PHOTOS.leo, stories: [{seen: true}], live: false}},
  {id: 'jonas', data: {name: 'Jonas Weber', handle: '@jweber', followers: 812, followersText: '812 followers', verified: false, photo: PHOTOS.jonas, stories: [], live: false}}
];

export const links = [
  ['amara', 'mei', {mutual: true, interactions: 140}],
  ['leo', 'amara', {mutual: false, interactions: 12}],
  ['jonas', 'mei', {mutual: false, interactions: 9}],
  ['leo', 'jonas', {mutual: true, interactions: 61}]
];

// The story gradient, lower left to upper right across the whole ring, at a point (px from the
// node's middle, y up): one colour per piece of arc, as shapes have no gradient
const STOPS = [[0xf5, 0x85, 0x29], [0xdd, 0x2a, 0x7b], [0x81, 0x34, 0xaf]];
function storyColor(x, y) {
  let t = Math.min(1, Math.max(0, (x + y + 80) / 160)) * 2;
  let i = Math.min(1, Math.floor(t)), f = t - i;
  let rgb = STOPS[i].map((c, k) => Math.round(c + (STOPS[i + 1][k] - c) * f));
  return '#' + rgb.map(c => c.toString(16).padStart(2, '0')).join('');
}

// An arc of the ring from `from` to `to` degrees (clockwise from the top), `width` px wide, its
// middle line `radius` px from the node's middle, with round caps; in `color`, or in the
// gradient (null): then it is cut into pieces of a few degrees, each of one colour
function arc(port, radius, width, from, to, color, caps) {
  let size = 2 * (radius + width / 2) * PX;
  let at = degrees => [radius * Math.sin(degrees * Math.PI / 180), radius * Math.cos(degrees * Math.PI / 180)];
  let paint = degrees => color || storyColor(...at(degrees));
  let step = color ? to - from : 5;
  for (let a = from; a < to; a += step) {
    let b = Math.min(to, a + step);
    // (a little over the next piece, so no seam shows; the angles wrap, the caps cover the ends)
    let piece = shape('disc', {size, color: 0, stroke: {width: width * PX, color: paint((a + b) / 2)}, sweep: [a, b + 0.6]});
    pin(piece, port, 'center');
  }
  if (!caps) return;
  for (let end of [from, to]) {
    let [x, y] = at(end);
    pin(shape('disc', {size: width * PX, color: paint(end)}), port, 'center', {offset: [x * PX, y * PX]});
  }
}

export function look(node) {
  let {name, handle, followers, followersText, verified, photo, stories, live} = node.data;
  let r = Math.min(36, Math.max(18, 1.5 + 6.4 * Math.log10(followers)));
  let ringed = live || stories.length > 0;
  let allSeen = stories.length > 0 && stories.every(story => story.seen);
  let width = allSeen ? 2.5 : 3.5;
  let outer = ringed ? r + 5 + width / 2 : r + 0.5;
  // A clear port at the outer edge of the ring (or of the photo): links stop 4 px from it
  let port = shape('disc', {size: 2 * outer * PX, color: 0});
  // ...at one of the clear ends of no size on its upper half, every 30° from the left through the
  // top to the right, the nearest the other node: a link meets the ring beside or above the
  // photo, near where it points at the middle, and never crosses the name, handle and chip under it
  for (let a = -90; a <= 90; a += 30) {
    let angle = a * Math.PI / 180;
    pin(shape('rect', {size: 0, color: 0, end: 'ring'}), port, 'center', {offset: [outer * Math.sin(angle) * PX, outer * Math.cos(angle) * PX]});
  }
  pin(picture(photo, {size: 2 * r * PX}), port, 'center');
  if (!ringed) pin(shape('disc', {size: 2 * (r + 0.5) * PX, color: 0, stroke: {width: PX, color: '#e3e5ea'}}), port, 'center');
  if (live) arc(port, r + 5, width, 0, 360, null, false);
  else if (stories.length === 1) arc(port, r + 5, width, 0, 360, stories[0].seen ? '#c7c9d1' : null, false);
  else {
    let span = 360 / stories.length;
    stories.forEach((story, i) => arc(port, r + 5, width, 5 + i * span, 5 + i * span + span - 10, story.seen ? '#c7c9d1' : null, true));
  }
  let above = port;
  if (live) {
    let tag = around(shape('box', {color: '#e1306c', corner: 4.5 * PX, stroke: {width: 2 * PX, color: '#ffffff'}, size: [36 * PX, 17 * PX]}),
      text('LIVE', {size: 9 * PX, weight: 800, color: '#ffffff'}), 0);
    pin(tag, port, 'center', {offset: [0, -35 * PX]});
    above = group(port, tag);
  }
  // The name, and the verified mark 4 px after it: centred together under the node
  let title = text(name, {size: 13 * PX, weight: 700, color: '#0f1419'});
  let row = title;
  if (verified) {
    let mark = picture(VERIFIED, {size: 16 * PX});
    pin(mark, title, 'right', {gap: 3.6 * PX, axis: 'x'});
    pin(mark, title, 'baseline', {anchor: 'center', offset: [0, 4.5 * PX], axis: 'y'});
    row = group(title, mark);
  }
  pin(row, above, 'bottom', {anchor: 'baseline', gap: 17 * PX});
  let at = text(handle, {size: 11 * PX, weight: 400, color: '#536471'});
  pin(at, title, 'baseline', {anchor: 'baseline', offset: [0, -15 * PX], axis: 'y'});
  pin(at, port, 'center', {axis: 'x'});
  let chip = around(shape('pill', {color: '#eff3f4'}), text(followersText, {size: 10 * PX, weight: 600, color: '#536471'}), [8 * PX, 2 * PX]);
  pin(chip, at, 'baseline', {anchor: 'top', offset: [0, -6 * PX], axis: 'y'});
  pin(chip, port, 'center', {axis: 'x'});
  return port;
}

export const options = {
  theme: 'light',
  background: '#ffffff',
  // A one-way follow, the direction the graph is about, darker than a mutual one, its head too
  linkColor: link => (link.data.mutual ? 0xcfd9deff : 0x8b98a5ff),
  linkArrow: link => (link.data.mutual ? 'none' : 'to'),
  springLength: 40,
  margin: 3,
  view: {
    linkWidth: link => ({scene: Math.min(2.5, Math.max(1.5, 0.5 + 0.93 * Math.log10(link.data.interactions))) * PX}),
    linkArrowSize: {scene: 10 * PX},
    linkGap: {scene: 4 * PX},
    linkEnd: () => 'ring'
  }
};
