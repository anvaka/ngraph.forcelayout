// Org chart person card: avatar (photo, initials or vacancy), presence dot, three lines of text,
// a department stripe on the left and a reports badge straddling the bottom edge.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

// ---- sample data ---------------------------------------------------------------------------
// The spec only describes Dana's photo; this is the portrait of the mockup, as an SVG
const PORTRAIT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 16 40 40"><defs><clipPath id="c"><circle cx="34" cy="36" r="20"/></clipPath></defs><g clip-path="url(#c)"><rect x="14" y="16" width="40" height="40" fill="#c9d6ea"/><path d="M17,58 C18,47 25,44 34,44 C43,44 50,47 51,58 Z" fill="#33415c"/><rect x="30.5" y="38" width="7" height="8" fill="#d9a882"/><ellipse cx="34" cy="32" rx="7.5" ry="8.5" fill="#e6b994"/><path d="M26,31 C26,23 31,21 35,21 C40,21 43,25 42.5,31 C41,27 37,26 33,27 C30,28 28,29 26,31 Z" fill="#4a3426"/></g></svg>';

export const nodes = [
  {id: 'dana', data: {name: 'Dana Whitfield', title: 'Chief Executive Officer', department: 'Executive', location: 'Seattle', photo: PORTRAIT, initials: 'DW', presence: 'available', directReports: 3, expanded: true, selected: false, vacant: false}},
  {id: 'rahul', data: {name: 'Rahul Mehta', title: 'VP of Engineering', department: 'Engineering', location: 'Austin', photo: null, initials: 'RM', presence: 'away', directReports: 42, expanded: false, selected: true, vacant: false}},
  {id: 'sofia', data: {name: 'Sofia Alvarez', title: 'VP of Marketing', department: 'Marketing', location: 'Lisbon', photo: null, initials: 'SA', presence: 'busy', directReports: 18, expanded: false, selected: false, vacant: false}},
  {id: 'vp-sales', data: {name: null, title: 'VP of Sales', department: 'Sales', location: null, photo: null, initials: null, presence: null, directReports: 0, expanded: false, selected: false, vacant: true, candidatesInInterview: 3}}
];
export const links = [['dana', 'rahul'], ['dana', 'sofia'], ['dana', 'vp-sales']];

// ---- the look ------------------------------------------------------------------------------
const px = v => v * 0.1;                               // scene units per pixel of the mockup
const hex = (c, alpha = 'ff') => parseInt(c.slice(1) + alpha, 16);
const DEPT = {
  Executive: {stripe: '#6554c0', tint: '#efeaff'},
  Engineering: {stripe: '#0065ff', tint: '#deebff'},
  Marketing: {stripe: '#ff8b00', tint: '#fff0db'},
  Sales: {stripe: '#00a3bf', tint: '#e6fcff'}
};
const PRESENCE = {available: '#36b37e', away: '#ffab00', busy: '#de350b'};
const VACANT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 16 40 40" fill="none" stroke="#97a0af"><circle cx="34" cy="36" r="19" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="34" cy="30" r="5.5" stroke-width="1.6"/><path d="M24,47 C25,40 29,38 34,38 C39,38 43,40 44,47" stroke-width="1.6" stroke-linecap="round"/></svg>';
const chevron = up => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 10 6"><path d="${up ? 'M0,4 L4,0 L8,4' : 'M0,0 L4,4 L8,0'}" fill="none" stroke="#42526e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// A dot with a white ring: a picture, because shapes are drawn under pictures (the photo)
const dot = color => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14"><circle cx="7" cy="7" r="6" fill="${color}" stroke="#fff" stroke-width="2"/></svg>`;

// Lines of text, left-aligned. A text's box is centred on its capitals, so the gap between two
// boxes whose baselines are `baseline` apart is worked out from their font sizes
const gapUnder = (above, size, baseline) => baseline - 0.96 * size - 0.24 * above;
const column = (first, ...rest) => rest.reduce((all, [mark, gap]) => stack('down', [all, mark], {gap: px(gap), align: 'start'}), first);
const words = (value, size, weight = 400) => text(value, {size: px(size), weight});

function avatar(d) {
  if (d.vacant) return picture(VACANT, {size: px(40)});
  if (d.photo) {
    let rim = shape('disc', {size: px(41), color: 0xffffffff});
    pin(picture(d.photo, {size: px(40)}), rim, 'center');
    return rim;
  }
  return around(shape('disc', {size: px(40), color: hex(DEPT[d.department].tint)}), text(d.initials, {size: px(14), weight: 700}));
}

function reportsBadge(d) {
  let content = stack('right', [picture(chevron(d.expanded), {size: [px(10), px(6)]}), text(d.directReports, {size: px(11), weight: 600})], {gap: px(3)});
  let inner = around(shape('pill', {color: 0xffffffff}), content, [px(8), px(1.4)]);
  return around(shape('pill', {color: hex('#c1c7d0')}), inner, px(1));
}

export function look(node) {
  let d = node.data;
  let border = d.selected ? 2 : d.vacant ? 1.5 : 1;
  // The port is the card's outline: the view draws it in nodeColor, every other mark lies on it
  let port = shape('box', {size: [px(220), px(80)]});
  if (d.selected) pin(shape('box', {size: [px(228), px(88)], color: hex('#4c9aff', '4d')}), port, 'center');
  let face = [px(220 - 2 * border), px(80 - 2 * border)];
  let card = shape('box', {size: d.vacant ? face : [face[0] - px(4), face[1]], color: hex(d.vacant ? '#fafbfc' : '#ffffff')});
  // Shapes are drawn in the order the relations reach them from the port: the stripe, then the
  // card over it, then what is pinned after them
  if (!d.vacant) pin(shape('box', {size: face, color: hex(DEPT[d.department].stripe)}), port, 'center');
  // The stripe is what the white card leaves of it: 4px on the left
  pin(card, port, d.vacant ? 'center' : 'inside-right', {gap: px(border)});

  let head = avatar(d);
  pin(head, port, 'inside-left', {gap: px(14)});
  if (d.presence) pin(picture(dot(PRESENCE[d.presence]), {size: px(14)}), head, 'bottom-right');

  let lines = d.vacant
    ? column(words(d.title, 14, 600),
      [words('Open role', 12, 'italic 400'), gapUnder(14, 12, 17)],
      [around(shape('pill', {size: [px(96), px(14)], color: hex('#e6fcff')}), words(`${d.candidatesInInterview} IN INTERVIEW`, 9.5, 600)), 4.12])
    : column(words(d.name, 14, 600),
      [words(d.title, 12), gapUnder(14, 12, 17)],
      [words(`${d.department} · ${d.location}`, 10.5), gapUnder(12, 10.5, 17)]);
  stack('right', [head, lines], {gap: px(10), align: 'start'});

  if (d.directReports > 0) pin(reportsBadge(d), port, 'bottom', {gap: -px(9)});
  return port;
}

export const options = {
  theme: 'light',
  background: '#f4f5f7',
  nodeColor: node => hex(node.data.selected ? '#4c9aff' : node.data.vacant ? '#97a0af' : '#dfe1e6'),
  linkColor: hex('#a5adba'),
  linkArrow: false,
  springLength: 14
};
