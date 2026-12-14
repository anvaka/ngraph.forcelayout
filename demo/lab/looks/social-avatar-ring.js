// Social profile: a round photo sized by followers, a story ring split per story (or one live
// ring), a LIVE tag, the name with a verified mark, the handle and a followers chip. Sizes are
// the mockup's pixels times S.
import {shape, text, picture, around, pin, stack, group} from 'ngraph.forcelayout.view';

// The portraits of the mockup (in the data a photo is an image; here, illustrations of one)
const face = (bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100"><clipPath id="c"><circle r="50"/></clipPath><g clip-path="url(#c)"><circle r="50" fill="${bg}"/>${body}</g></svg>`;
const shoulders = c => `<path d="M-40,50 C-38,22 -20,14 0,14 C20,14 38,22 40,50 Z" fill="${c}"/>`;
const neckHead = (neck, head) => `<rect x="-7" y="2" width="14" height="16" fill="${neck}"/><ellipse cx="0" cy="-10" rx="16" ry="19" fill="${head}"/>`;

export const nodes = [
  {id: 'amara', data: {name: 'Amara Okafor', handle: '@amaracodes', followers: 128000, followersText: '128K followers', verified: true, stories: [{seen: false}, {seen: false}, {seen: true}], live: false,
    photo: face('#ffd9a0', '<circle cx="0" cy="-18" r="27" fill="#2b1d14"/>' + shoulders('#2a9d8f') + neckHead('#7a4a1f', '#8d5524'))}},
  {id: 'mei', data: {name: 'Mei Tanaka', handle: '@meitanaka', followers: 56900, followersText: '56.9K followers', verified: true, stories: [], live: true,
    photo: face('#f7d1dc', '<path d="M-23,-10 C-23,-42 23,-42 23,-10 V12 H-23 Z" fill="#1b1b1b"/>' + shoulders('#1d3557') + neckHead('#e2b994', '#f3d1b0') + '<path d="M-17,-15 C-15,-33 15,-33 17,-15 C9,-23 -9,-23 -17,-15 Z" fill="#1b1b1b"/>')}},
  {id: 'leo', data: {name: 'Leo Brandt', handle: '@leobuilds', followers: 4213, followersText: '4,213 followers', verified: false, stories: [{seen: true}], live: false,
    photo: face('#cde3f7', shoulders('#3a4a5e') + neckHead('#dba98a', '#f1c6a4') + '<path d="M-17,-14 C-18,-34 18,-34 17,-14 C12,-24 -10,-26 -17,-14 Z" fill="#7a4a2a"/>')}},
  {id: 'jonas', data: {name: 'Jonas Weber', handle: '@jweber', followers: 812, followersText: '812 followers', verified: false, stories: [], live: false,
    photo: face('#e1e7d5', shoulders('#6b8f71') + neckHead('#d29e7a', '#e8b48f') + '<path d="M-17,-16 C-16,-32 16,-32 17,-16 C10,-24 -10,-24 -17,-16 Z" fill="#9a9a9a"/><g fill="none" stroke="#2d2d2d" stroke-width="2.4"><circle cx="-7" cy="-10" r="5"/><circle cx="7" cy="-10" r="5"/><path d="M-2,-10 H2"/></g>')}}
];
export const links = [['amara', 'mei'], ['leo', 'amara'], ['jonas', 'mei'], ['leo', 'jonas']];
const MUTUAL = new Set(['amara->mei', 'leo->jonas']);

const S = 0.25;
const VERIFIED = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 16 16"><path d="M0,-7 L1.55,-5.8 L3.5,-6.06 L4.24,-4.24 L6.06,-3.5 L5.8,-1.55 L7,0 L5.8,1.55 L6.06,3.5 L4.24,4.24 L3.5,6.06 L1.55,5.8 L0,7 L-1.55,5.8 L-3.5,6.06 L-4.24,4.24 L-6.06,3.5 L-5.8,1.55 L-7,0 L-5.8,-1.55 L-6.06,-3.5 L-4.24,-4.24 L-3.5,-6.06 L-1.55,-5.8 Z" fill="#1d9bf0" stroke="#1d9bf0" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3,0.2 L-0.8,2.4 L3.2,-2" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// The story ring as a picture: one arc per story (10 degree gaps, clockwise from 12 o'clock),
// one gradient across the whole ring for the unseen ones. Shapes have no stroke, arc or gradient
function ringOf(r, stories, live) {
  let R = r + 5, width = !live && stories.every(s => s.seen) ? 2.5 : 3.5, half = R + width / 2;
  let paint = seen => (seen ? '#c7c9d1' : 'url(#g)');
  let at = a => `${(R * Math.sin(a * Math.PI / 180)).toFixed(2)},${(-R * Math.cos(a * Math.PI / 180)).toFixed(2)}`;
  let n = stories.length, step = 360 / n;
  let arcs = live || n === 1 ? `<circle r="${R}" stroke="${paint(!live && stories[0].seen)}"/>`
    : stories.map((s, i) => `<path d="M${at(i * step + 5)} A${R},${R} 0 ${step - 10 > 180 ? 1 : 0} 1 ${at((i + 1) * step - 5)}" stroke="${paint(s.seen)}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-half} ${-half} ${2 * half} ${2 * half}"><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="${-R}" y1="${R}" x2="${R}" y2="${-R}"><stop offset="0" stop-color="#f58529"/><stop offset=".5" stop-color="#dd2a7b"/><stop offset="1" stop-color="#8134af"/></linearGradient><g fill="none" stroke-width="${width}" stroke-linecap="round">${arcs}</g></svg>`;
}

export function look(node) {
  let {name, handle, followers, followersText, verified, stories, live, photo} = node.data;
  let r = Math.min(36, Math.max(18, 1.5 + 6.4 * Math.log10(followers)));
  let ringed = live || stories.length > 0;
  // The port: a white halo where links stop, 4px outside the ring (or the photo)
  let port = shape('disc', {size: 2 * (ringed ? r + 10.75 : r + 4.5) * S, color: '#ffffff'});
  let seen = [];
  if (ringed) seen.push(pin(picture(ringOf(r, stories, live), {size: 2 * (r + 6.75) * S}), port));
  else pin(shape('disc', {size: (2 * r + 2) * S, color: '#e3e5ea'}), port);
  seen.unshift(pin(picture(photo, {size: 2 * r * S}), port));
  if (live) {
    let tag = around(shape('box', {color: '#e1306c', corner: 3.5 * S}),
      text('LIVE', {size: 9 * S, weight: 800, color: '#ffffff'}), [7.5 * S, 2.1 * S]);
    let outline = around(shape('box', {color: '#ffffff', corner: 5.5 * S}), tag, 2 * S);
    seen.push(pin(outline, port, 'center', {offset: [0, -(r + 5) * S]}));
  }
  let title = text(name, {size: 13 * S, weight: 700, color: '#0f1419'});
  let row = stack('right', verified ? [title, picture(VERIFIED, {size: 16 * S})] : [title], {gap: 3 * S});
  let at = text(handle, {size: 11 * S, color: '#536471'});
  let chip = around(shape('pill', {color: '#eff3f4'}),
    text(followersText, {size: 10 * S, weight: 600, color: '#536471'}), [8 * S, 2 * S]);
  let lines = stack('down', [row, at], {gap: 1.3 * S});
  pin(stack('down', [lines, chip], {gap: 3.4 * S}), group(seen), 'bottom', {gap: 4.5 * S});
  return port;
}

export const options = {
  theme: 'light',
  background: '#ffffff',
  linkColor: 0xcfd9deff,
  linkArrow: link => (MUTUAL.has(`${link.fromId}->${link.toId}`) ? 'none' : 'to'),
  springLength: 45,
  margin: 3,
  view: {linkWidth: 2, linkArrowSize: 8}
};
