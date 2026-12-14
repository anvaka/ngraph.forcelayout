// Org chart person card: avatar (photo or initials), presence dot, three lines of text, a
// department stripe, a reports badge on the bottom edge, a selection halo, and a vacancy card.
// Scale: 1 scene unit = 10 px of the mockup.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'dana', data: {name: 'Dana Whitfield', title: 'Chief Executive Officer', department: 'Executive', location: 'Seattle', photo: 'portrait (drawn as a stylised head and shoulders in the mockup)', initials: 'DW', presence: 'available', directReports: 3, expanded: true, selected: false, vacant: false}},
  {id: 'rahul', data: {name: 'Rahul Mehta', title: 'VP of Engineering', department: 'Engineering', location: 'Austin', photo: null, initials: 'RM', presence: 'away', directReports: 42, expanded: false, selected: true, vacant: false}},
  {id: 'sofia', data: {name: 'Sofia Alvarez', title: 'VP of Marketing', department: 'Marketing', location: 'Lisbon', photo: null, initials: 'SA', presence: 'busy', directReports: 18, expanded: false, selected: false, vacant: false}},
  {id: 'vp-sales', data: {name: null, title: 'VP of Sales', department: 'Sales', location: null, photo: null, initials: null, presence: null, directReports: 0, expanded: false, selected: false, vacant: true, candidatesInInterview: 3}}
];
export const links = [['dana', 'rahul'], ['dana', 'sofia'], ['dana', 'vp-sales']];

const px = v => v / 10;
const W = px(220), H = px(80), R = px(8);
const DEPT = {
  Executive: {stripe: '#6554c0', tint: '#efeaff', ink: '#403294'},
  Engineering: {stripe: '#0065ff', tint: '#deebff', ink: '#0747a6'},
  Marketing: {stripe: '#ff8b00', tint: '#fff0db', ink: '#b65c00'},
  Sales: {stripe: '#00a3bf', tint: '#e6fcff', ink: '#00708a'}
};
const PRESENCE = {available: '#36b37e', away: '#ffab00', busy: '#de350b'};

// Pictures: the photo, the vacancy pictogram and the chevrons
const PORTRAIT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 16 40 40"><defs><clipPath id="c"><circle cx="34" cy="36" r="20"/></clipPath></defs><g clip-path="url(#c)"><rect x="14" y="16" width="40" height="40" fill="#c9d6ea"/><path d="M17,58 C18,47 25,44 34,44 C43,44 50,47 51,58 Z" fill="#33415c"/><rect x="30.5" y="38" width="7" height="8" fill="#d9a882"/><ellipse cx="34" cy="32" rx="7.5" ry="8.5" fill="#e6b994"/><path d="M26,31 C26,23 31,21 35,21 C40,21 43,25 42.5,31 C41,27 37,26 33,27 C30,28 28,29 26,31 Z" fill="#4a3426"/></g></svg>';
const VACANT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 16 40 40" fill="none" stroke="#97a0af"><circle cx="34" cy="36" r="19" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="34" cy="30" r="5.5" stroke-width="1.6"/><path d="M24,47 C25,40 29,38 34,38 C39,38 43,40 44,47" stroke-width="1.6" stroke-linecap="round"/></svg>';
const chevron = up => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 6"><path d="${up ? 'M1,5 L5,1 L9,5' : 'M1,1 L5,5 L9,1'}" fill="none" stroke="#42526e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function look(node) {
  let d = node.data;
  let dept = DEPT[d.department];
  // Under the card (made before it): the selection halo (a 4 px stroke at 30%, 1 to 5 px out),
  // or the shadow
  let under = d.selected ? shape('box', {size: [W + px(10), H + px(10)], corner: px(13), color: '#4c9aff4d'})
    : d.vacant ? null : shape('box', {size: [W + px(2), H + px(2)], corner: px(9), color: '#091e4222'});
  // The port: the card's stroke (2 px blue when selected, 1 px grey), the fill over it
  let s = d.selected ? px(2) : px(1);
  let card = shape('box', {size: [W + s, H + s], corner: R + s / 2, color: d.selected ? '#4c9aff' : d.vacant ? '#fafbfc' : '#dfe1e6'});
  if (under) pin(under, card, 'center', {offset: [0, d.selected ? 0 : -px(1.5)]});
  if (d.vacant) {
    dashedOutline(card, '#97a0af');
  } else {
    // The department stripe: the card in its color, the white card over it 4 px to the right
    pin(shape('box', {size: [W - s, H - s], corner: R - s / 2, color: dept.stripe}), card);
    pin(shape('box', {size: [W - s - px(4), H - s], corner: R - s / 2, color: '#ffffff'}), card, 'center', {offset: [px(2), 0]});
  }

  // The avatar, its middle 34 px from the card's left
  let avatar;
  if (d.vacant) avatar = picture(VACANT, {size: px(40)});
  else if (d.photo) avatar = around(shape('disc', {size: px(41), color: '#ffffff'}), picture(PORTRAIT, {size: px(40)}));
  else avatar = around(shape('disc', {size: px(40), color: dept.tint}), text(d.initials, {size: px(14), weight: 700, color: dept.ink}));
  pin(avatar, card, 'center', {offset: [px(34 - 110), 0]});
  if (d.presence) {
    let dot = around(shape('disc', {size: px(14), color: '#ffffff'}), shape('disc', {size: px(10), color: PRESENCE[d.presence]}));
    pin(dot, avatar, 'bottom-right');
  }

  // Three lines from x = 64 px, baselines at 32, 49 and 66 px from the top
  let name = text(d.vacant ? d.title : d.name, {size: px(14), weight: 600, color: d.vacant ? '#5e6c84' : '#172b4d'});
  let second = d.vacant
    ? text('Open role', {size: px(12), weight: 'italic 400', color: '#7a869a'})
    : text(d.title, {size: px(12), weight: 400, color: '#5e6c84'});
  let third = d.vacant
    ? around(shape('pill', {size: [px(96), px(14)], color: '#e6fcff'}), text(`${d.candidatesInInterview} IN INTERVIEW`, {size: px(9.5), weight: 600, color: '#00708a'}))
    : text(`${d.department} · ${d.location}`, {size: px(10.5), weight: 400, color: '#8993a4'});
  pin(name, card, 'center', {anchor: 'left', offset: [px(64 - 110), px(40 - 27)]});
  stack('down', [name, second], {gap: px(2.1), align: 'start'});
  stack('down', [second, third], {gap: px(d.vacant ? 4 : 4), align: 'start'});

  // The reports badge, straddling the bottom edge
  if (d.directReports > 0) {
    let row = stack('right', [picture(chevron(d.expanded), {size: [px(10), px(6)]}), text(d.directReports, {size: px(11), weight: 600, color: '#42526e'})], {gap: px(3)});
    let fill = around(shape('pill', {color: '#ffffff'}), row, [px(9), px(1.9)]);
    pin(around(shape('pill', {color: '#c1c7d0'}), fill, px(1)), card, [0.5, 0]);
  }
  return card;
}

// A dashed outline: 5 px dashes, 4 px gaps, 1.5 px wide, on the card's straight sides, and dots
// on its round corners
function dashedOutline(card, color) {
  let w = px(1.5), dash = px(5), period = px(9);
  let along = (length, put) => {
    let count = Math.floor((length + period - dash) / period);
    let start = -(count * period - (period - dash)) / 2;
    for (let i = 0; i < count; ++i) put(start + i * period + dash / 2);
  };
  let dashAt = (size, x, y) => pin(shape('rect', {size, color}), card, 'center', {offset: [x, y]});
  along(W - 2 * R, x => { dashAt([dash, w], x, H / 2); dashAt([dash, w], x, -H / 2); });
  along(H - 2 * R, y => { dashAt([w, dash], W / 2, y); dashAt([w, dash], -W / 2, y); });
  for (let sx of [-1, 1]) for (let sy of [-1, 1]) {
    let cx = sx * (W / 2 - R), cy = sy * (H / 2 - R);
    let a = Math.PI / 4;
    pin(shape('disc', {size: w * 1.4, color}), card, 'center', {offset: [cx + sx * R * Math.cos(a), cy + sy * R * Math.sin(a)]});
  }
}

export const options = {
  theme: 'light',
  background: '#f4f5f7',
  linkColor: 0xa5adbaff,
  linkArrow: false,
  springLength: 12,
  margin: 2.5,
  view: {linkWidth: 1.5}
};
