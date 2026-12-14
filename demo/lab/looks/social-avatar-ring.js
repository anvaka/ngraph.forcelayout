// Social profile: a round photo sized by followers, a story ring split into one arc per story
// (or one full ring when live), a LIVE tag, the name with a verified mark, the handle and a
// followers chip under it.
import {shape, text, picture, stack, pin, around} from 'ngraph.forcelayout.view';

// ---- sample data ---------------------------------------------------------------------------
// The spec describes the photos; these are the portraits of the mockup (100 x 100, centred on 0)
const face = (back, body, skin, neck, hair = '', extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100"><defs><clipPath id="c"><circle r="50"/></clipPath></defs><g clip-path="url(#c)"><circle r="50" fill="${back}"/>${hair.startsWith('back:') ? hair.slice(5) : ''}<path d="M-40,50 C-38,22 -20,14 0,14 C20,14 38,22 40,50 Z" fill="${body}"/><rect x="-7" y="2" width="14" height="16" fill="${neck}"/><ellipse cx="0" cy="-10" rx="16" ry="19" fill="${skin}"/>${hair.startsWith('back:') ? '' : hair}${extra}</g></svg>`;
const PHOTOS = {
  amara: face('#ffd9a0', '#2a9d8f', '#8d5524', '#7a4a1f', 'back:<circle cx="0" cy="-18" r="27" fill="#2b1d14"/>'),
  mei: face('#f7d1dc', '#1d3557', '#f3d1b0', '#e2b994', 'back:<path d="M-23,-10 C-23,-42 23,-42 23,-10 V12 H-23 Z" fill="#1b1b1b"/>', '<path d="M-17,-15 C-15,-33 15,-33 17,-15 C9,-23 -9,-23 -17,-15 Z" fill="#1b1b1b"/>'),
  leo: face('#cde3f7', '#3a4a5e', '#f1c6a4', '#dba98a', '<path d="M-17,-14 C-18,-34 18,-34 17,-14 C12,-24 -10,-26 -17,-14 Z" fill="#7a4a2a"/>'),
  jonas: face('#e1e7d5', '#6b8f71', '#e8b48f', '#d29e7a', '<path d="M-17,-16 C-16,-32 16,-32 17,-16 C10,-24 -10,-24 -17,-16 Z" fill="#9a9a9a"/>', '<g fill="none" stroke="#2d2d2d" stroke-width="2.4"><circle cx="-7" cy="-10" r="5"/><circle cx="7" cy="-10" r="5"/><path d="M-2,-10 H2"/></g>')
};

export const nodes = [
  {id: 'amara', data: {name: 'Amara Okafor', handle: '@amaracodes', followers: 128000, followersText: '128K followers', verified: true, photo: PHOTOS.amara, stories: [{seen: false}, {seen: false}, {seen: true}], live: false}},
  {id: 'mei', data: {name: 'Mei Tanaka', handle: '@meitanaka', followers: 56900, followersText: '56.9K followers', verified: true, photo: PHOTOS.mei, stories: [], live: true}},
  {id: 'leo', data: {name: 'Leo Brandt', handle: '@leobuilds', followers: 4213, followersText: '4,213 followers', verified: false, photo: PHOTOS.leo, stories: [{seen: true}], live: false}},
  {id: 'jonas', data: {name: 'Jonas Weber', handle: '@jweber', followers: 812, followersText: '812 followers', verified: false, photo: PHOTOS.jonas, stories: [], live: false}}
];
export const links = [['amara', 'mei'], ['leo', 'amara'], ['jonas', 'mei'], ['leo', 'jonas']];
const LINKS = {
  'amara->mei': {mutual: true, interactions: 140},
  'leo->amara': {mutual: false, interactions: 12},
  'jonas->mei': {mutual: false, interactions: 9},
  'leo->jonas': {mutual: true, interactions: 61}
};

// ---- the look ------------------------------------------------------------------------------
const px = v => v * 0.1;
const hex = (c, alpha = 'ff') => parseInt(c.slice(1) + alpha, 16);
const GRADIENT = r => `<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="${-r}" y1="${r}" x2="${r}" y2="${-r}"><stop offset="0" stop-color="#f58529"/><stop offset="0.5" stop-color="#dd2a7b"/><stop offset="1" stop-color="#8134af"/></linearGradient>`;
const VERIFIED = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7.6 -7.6 15.2 15.2"><path d="M0.00,-7.00 L1.55,-5.80 L3.50,-6.06 L4.24,-4.24 L6.06,-3.50 L5.80,-1.55 L7.00,0.00 L5.80,1.55 L6.06,3.50 L4.24,4.24 L3.50,6.06 L1.55,5.80 L0.00,7.00 L-1.55,5.80 L-3.50,6.06 L-4.24,4.24 L-6.06,3.50 L-5.80,1.55 L-7.00,0.00 L-5.80,-1.55 L-6.06,-3.50 L-4.24,-4.24 L-3.50,-6.06 L-1.55,-5.80 Z" fill="#1d9bf0" stroke="#1d9bf0" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3,0.2 L-0.8,2.4 L3.2,-2" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// The tag's plate is a picture: a shape would be drawn under the photo and the ring
const LIVE_PLATE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 19"><rect x="2" y="2" width="34" height="15" rx="3.5" fill="#e1306c" stroke="#fff" stroke-width="2"/></svg>';

// The story ring as a picture: one arc per story (10 degree gaps, from 12 o'clock, clockwise),
// unseen ones in one gradient across the whole ring, seen ones grey; or one full ring when live
function storyRing(radius, width, stories, live) {
  let half = radius + width / 2;
  let arcs;
  if (live || stories.length === 1) {
    let color = live || !stories[0].seen ? 'url(#g)' : '#c7c9d1';
    arcs = `<circle r="${radius}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
  } else {
    let step = 360 / stories.length;
    let at = degrees => [radius * Math.sin(degrees * Math.PI / 180), -radius * Math.cos(degrees * Math.PI / 180)].map(v => v.toFixed(2)).join(',');
    arcs = stories.map((story, i) => {
      let from = i * step + 5, to = (i + 1) * step - 5;
      return `<path d="M${at(from)} A${radius},${radius} 0 ${to - from > 180 ? 1 : 0} 1 ${at(to)}" fill="none" stroke="${story.seen ? '#c7c9d1' : 'url(#g)'}" stroke-width="${width}" stroke-linecap="round"/>`;
    }).join('');
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-half} ${-half} ${2 * half} ${2 * half}"><defs>${GRADIENT(radius)}</defs>${arcs}</svg>`;
}

// A text's box is centred on its capitals: the gap between boxes whose baselines are `baseline`
// apart (with `above` 0: from an edge to a text whose baseline is `baseline` under it)
const gapUnder = (above, size, baseline) => baseline - 0.96 * size - 0.24 * above;

export function look(node) {
  let d = node.data;
  let r = Math.min(36, Math.max(18, 1.5 + 6.4 * Math.log10(d.followers)));
  let ringed = d.live || d.stories.length > 0;
  let width = d.live || d.stories.some(story => !story.seen) ? 3.5 : 2.5;
  let outer = ringed ? r + 5 + width / 2 : r;
  // The port is the disc links stop at, 4px outside the ring; it has the background's color
  let port = shape('disc', {size: px(2 * (outer + 4))});
  // The lowest of the ring (or the photo's outline) and the LIVE tag: the name goes under it
  let lowest = ringed
    ? pin(picture(storyRing(r + 5, width, d.stories, d.live), {size: px(2 * outer)}), port, 'center')
    : pin(shape('disc', {size: px(2 * r + 1), color: hex('#e3e5ea')}), port, 'center');
  let photo = pin(picture(d.photo, {size: px(2 * r)}), port, 'center');
  if (d.live) {
    let plate = picture(LIVE_PLATE, {size: [px(38), px(19)]});
    pin(text('LIVE', {size: px(9), weight: 800, ink: 'light'}), plate, 'center');
    // Its middle on the ring, 5px under the photo's bottom
    lowest = pin(plate, photo, 'bottom', {gap: -px(9.5 - 5)});
  }

  let name = text(d.name, {size: px(13), weight: 700});
  let nameRow = d.verified ? stack('right', [name, picture(VERIFIED, {size: px(15.2)})], {gap: px(4)}) : name;
  let handle = text(d.handle, {size: px(11), weight: 400});
  let chip = around(shape('pill', {color: hex('#eff3f4')}), text(d.followersText, {size: px(10), weight: 600}), [px(8), px(2)]);
  let lines = stack('down', [stack('down', [nameRow, handle], {gap: px(gapUnder(13, 11, 15))}), chip], {gap: px(6 - 0.24 * 11)});
  // The name's baseline 17px under it
  pin(lines, lowest, 'bottom', {gap: px(gapUnder(0, 13, 17))});
  return port;
}

const linkOf = link => LINKS[`${link.fromId}->${link.toId}`] || {};
export const options = {
  theme: 'light',
  background: '#ffffff',
  nodeColor: () => 0xffffffff,
  linkColor: hex('#cfd9de'),
  linkArrow: link => (linkOf(link).mutual ? 'none' : 'to'),
  springLength: 16
};
