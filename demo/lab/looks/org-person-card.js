// Org chart person cards: a department stripe, an avatar (photo or initials) with a presence
// dot, three lines of text, a reports badge on the bottom border, a selection halo; a vacancy
// is dashed with an outlined pictogram. 1 scene unit = 10 px.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

const u = px => px * 0.1;
const BG = '#f4f5f7';

export const nodes = [
  {id: 'dana', data: {name: 'Dana Whitfield', title: 'Chief Executive Officer', department: 'Executive', location: 'Seattle', photo: 'portrait', initials: 'DW', presence: 'available', directReports: 3, expanded: true, selected: false, vacant: false}},
  {id: 'rahul', data: {name: 'Rahul Mehta', title: 'VP of Engineering', department: 'Engineering', location: 'Austin', photo: null, initials: 'RM', presence: 'away', directReports: 42, expanded: false, selected: true, vacant: false}},
  {id: 'sofia', data: {name: 'Sofia Alvarez', title: 'VP of Marketing', department: 'Marketing', location: 'Lisbon', photo: null, initials: 'SA', presence: 'busy', directReports: 18, expanded: false, selected: false, vacant: false}},
  {id: 'vp-sales', data: {name: null, title: 'VP of Sales', department: 'Sales', location: null, photo: null, initials: null, presence: null, directReports: 0, expanded: false, selected: false, vacant: true, candidatesInInterview: 3}}
];

export const links = [['dana', 'rahul'], ['dana', 'sofia'], ['dana', 'vp-sales']];

const DEPARTMENTS = {
  Executive: {stripe: '#6554c0', tint: '#efeaff', shade: '#403294'},
  Engineering: {stripe: '#0065ff', tint: '#deebff', shade: '#0747a6'},
  Marketing: {stripe: '#ff8b00', tint: '#fff0db', shade: '#b65c00'},
  Sales: {stripe: '#00a3bf', tint: '#e6fcff', shade: '#00708a'}
};
const PRESENCE = {available: '#36b37e', away: '#ffab00', busy: '#de350b'};

// The stylised portrait of the mockup, as a photo would be: clipped to its circle
const portrait = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 16 40 40"><defs><clipPath id="c"><circle cx="34" cy="36" r="20"/></clipPath></defs><g clip-path="url(#c)"><rect x="14" y="16" width="40" height="40" fill="#c9d6ea"/><path d="M17,58 C18,47 25,44 34,44 C43,44 50,47 51,58 Z" fill="#33415c"/><rect x="30.5" y="38" width="7" height="8" fill="#d9a882"/><ellipse cx="34" cy="32" rx="7.5" ry="8.5" fill="#e6b994"/><path d="M26,31 C26,23 31,21 35,21 C40,21 43,25 42.5,31 C41,27 37,26 33,27 C30,28 28,29 26,31 Z" fill="#4a3426"/></g></svg>';
const person = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 16 40 40"><circle cx="34" cy="30" r="5.5" fill="none" stroke="#97a0af" stroke-width="1.6"/><path d="M24,47 C25,40 29,38 34,38 C39,38 43,40 44,47" fill="none" stroke="#97a0af" stroke-width="1.6" stroke-linecap="round"/></svg>';
const chevron = up => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 10 6"><path d="${up ? 'M0,4 L4,0 L8,4' : 'M0,0 L4,4 L8,0'}" fill="none" stroke="#42526e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// A point of the card `x` px from its left and `y` px from its top
const at = (x, y) => [x / 220, 1 - y / 80];

// A text whose left edge is 64 px in and whose baseline is `baseline` px from the card's top
function line(card, words, baseline) {
  pin(words, card, 'inside-left', {axis: 'x', gap: u(64)});
  pin(words, card, at(0, baseline), {anchor: 'baseline', axis: 'y'});
  return words;
}

function avatar(card, d, dept) {
  let circle;
  if (d.vacant) {
    circle = shape('disc', {size: u(38), color: 0, stroke: {width: u(1.5), color: '#97a0af', dash: [u(4), u(3)]}});
    pin(circle, card, at(34, 40));
    pin(picture(person, {size: u(40)}), circle, 'center');
    return;
  }
  if (d.photo) {
    pin(picture(portrait, {size: u(40)}), card, at(34, 40));
    circle = shape('disc', {size: u(41), color: 0, stroke: {width: u(1), color: '#ffffff'}});
    pin(circle, card, at(34, 40));
  } else {
    circle = shape('disc', {size: u(40), color: dept.tint});
    pin(circle, card, at(34, 40));
    pin(text(d.initials, {size: u(14), weight: 700, color: dept.shade}), circle, 'center');
  }
  if (d.presence) {
    pin(shape('disc', {size: u(12), color: PRESENCE[d.presence], stroke: {width: u(2), color: '#ffffff'}}), circle, 'bottom-right');
  }
}

export function look(node) {
  let d = node.data;
  let dept = DEPARTMENTS[d.department];
  let stroke = d.vacant ? {width: u(1.5), color: '#97a0af', dash: [u(5), u(4)]}
    : d.selected ? {width: u(2), color: '#4c9aff'} : {width: u(1), color: '#dfe1e6'};
  let card = shape('box', {size: [u(220), u(80)], corner: u(8), color: d.vacant ? '#fafbfc' : '#ffffff', stroke});
  if (!d.vacant) {
    // The shadow, under the card
    pin(shape('box', {size: [u(220), u(80)], corner: u(8), color: '#091e4224', layer: -1}), card, 'center', {offset: [0, -u(1.5)]});
    // The stripe, clipped by the card's corners: a box as round as the card, 16 px wide, its
    // part past 4 px covered by the card's white (wider than the stripe, so their smoothed
    // edges don't meet)
    pin(shape('box', {size: [u(16), u(80)], corner: u(8), color: dept.stripe}), card, 'inside-left');
    pin(shape('rect', {size: [u(16), u(78)], color: '#ffffff'}), card, 'inside-left', {gap: u(4)});
  }
  if (d.selected) {
    // (a stroke is inside its outline: this one runs from the card's edge to 4 px out)
    pin(shape('box', {size: [u(228), u(88)], corner: u(12), color: 0, stroke: {width: u(4), color: '#4c9aff4d'}, layer: -1}), card, 'center');
  }
  avatar(card, d, dept);

  if (d.vacant) {
    line(card, text(d.title, {size: u(14), weight: 600, color: '#5e6c84'}), 32);
    line(card, text('Open role', {size: u(12), weight: 'italic 400', color: '#7a869a'}), 49);
    let chip = around(shape('pill', {size: [u(96), u(14)], color: '#e6fcff'}),
      text(`${d.candidatesInInterview} IN INTERVIEW`, {size: u(9.5), weight: 600, color: '#00708a'}));
    pin(chip, card, at(64, 56), {anchor: 'top-left'});
  } else {
    line(card, text(d.name, {size: u(14), weight: 600, color: '#172b4d'}), 32);
    line(card, text(d.title, {size: u(12), weight: 400, color: '#5e6c84'}), 49);
    line(card, text(`${d.department} · ${d.location}`, {size: u(10.5), weight: 400, color: '#8993a4'}), 66);
  }

  // The reports badge, on the middle of the bottom edge; links leave from under it
  let bottom = card;
  if (d.directReports > 0) {
    let content = stack('right', [picture(chevron(d.expanded), {size: [u(10), u(6)]}), text(d.directReports, {size: u(11), weight: 600, color: '#42526e'})], {gap: u(3)});
    bottom = around(shape('pill', {color: '#ffffff', stroke: {width: u(1), color: '#c1c7d0'}}), content, [u(9), u(2.4)]);
    pin(bottom, card, [0.5, 0]);
  }
  pin(shape('rect', {size: u(1), color: 0, end: 'out'}), bottom, [0.5, 0]);
  pin(shape('rect', {size: u(1), color: 0, end: 'in'}), card, [0.5, 1]);
  return card;
}

export const options = {
  // Reports under their manager
  flow: 'down',
  theme: 'light',
  background: BG,
  linkColor: 0xa5adbaff,
  linkArrow: 'none',
  springLength: 20,
  view: {
    linkWidth: {scene: u(1.5)},
    linkEnd: (link, side) => (side === 'from' ? 'out' : 'in'),
    // An org chart's lines: down from the manager, across, and down into each report, with
    // square corners
    linkPath: 'elbow',
    linkCorner: 0
  }
};
