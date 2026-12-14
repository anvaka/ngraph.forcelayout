// Org chart person card: avatar (photo or initials) with a presence dot, three lines of text, a
// department stripe, a reports badge on the bottom edge, a selection halo, a dashed vacancy.
// Scale: 1 scene unit = 10 px of the design.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'dana', data: {name: 'Dana Whitfield', title: 'Chief Executive Officer', department: 'Executive', location: 'Seattle', photo: 'portrait', initials: 'DW', presence: 'available', directReports: 3, expanded: true, selected: false, vacant: false}},
  {id: 'rahul', data: {name: 'Rahul Mehta', title: 'VP of Engineering', department: 'Engineering', location: 'Austin', photo: null, initials: 'RM', presence: 'away', directReports: 42, expanded: false, selected: true, vacant: false}},
  {id: 'sofia', data: {name: 'Sofia Alvarez', title: 'VP of Marketing', department: 'Marketing', location: 'Lisbon', photo: null, initials: 'SA', presence: 'busy', directReports: 18, expanded: false, selected: false, vacant: false}},
  {id: 'vp-sales', data: {name: null, title: 'VP of Sales', department: 'Sales', location: null, photo: null, initials: null, presence: null, directReports: 0, expanded: false, selected: false, vacant: true, candidatesInInterview: 3}}
];
export const links = [['dana', 'rahul'], ['dana', 'sofia'], ['dana', 'vp-sales']];

// The stylised portrait of the mockup, clipped to its circle (a photo stands in for it)
const PORTRAIT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 16 40 40"><defs><clipPath id="c"><circle cx="34" cy="36" r="20"/></clipPath></defs><g clip-path="url(#c)"><rect x="14" y="16" width="40" height="40" fill="#c9d6ea"/><path d="M17,58 C18,47 25,44 34,44 C43,44 50,47 51,58 Z" fill="#33415c"/><rect x="30.5" y="38" width="7" height="8" fill="#d9a882"/><ellipse cx="34" cy="32" rx="7.5" ry="8.5" fill="#e6b994"/><path d="M26,31 C26,23 31,21 35,21 C40,21 43,25 42.5,31 C41,27 37,26 33,27 C30,28 28,29 26,31 Z" fill="#4a3426"/></g></svg>';
const PERSON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="22 23 24 26" fill="none" stroke="#97a0af" stroke-width="1.6" stroke-linecap="round"><circle cx="34" cy="30" r="5.5"/><path d="M24,47 C25,40 29,38 34,38 C39,38 43,40 44,47"/></svg>';
const chevron = points => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.8 -0.8 9.6 5.6" fill="none" stroke="#42526e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${points}"/></svg>`;
const UP = chevron('M0,4 L4,0 L8,4');
const DOWN = chevron('M0,0 L4,4 L8,0');

const DEPARTMENTS = {
  Executive: {stripe: '#6554c0', tint: '#efeaff', ink: '#403294'},
  Engineering: {stripe: '#0065ff', tint: '#deebff', ink: '#0747a6'},
  Marketing: {stripe: '#ff8b00', tint: '#fff0db', ink: '#b65c00'},
  Sales: {stripe: '#00a3bf', tint: '#e6fcff', ink: '#00708a'}
};
const PRESENCE = {available: '#36b37e', away: '#ffab00', busy: '#de350b'};
const W = 22, H = 8, R = 0.8, STRIPE = 0.5;

// A mark with its left edge `left` and its baseline (its middle, for a shape: its top) `down`
// from the card's top-left corner
function at(mark, card, left, down, anchor = 'baseline') {
  pin(mark, card, [0, 0.5], {anchor: 'left', axis: 'x', offset: [left, 0]});
  pin(mark, card, [0, 1], {anchor, axis: 'y', offset: [0, -down]});
  return mark;
}

export function look(node) {
  let d = node.data;
  let dept = DEPARTMENTS[d.department];
  let edge = d.selected ? {width: 0.2, color: '#4c9aff'} : {width: 0.1, color: '#dfe1e6'};
  // The port is the card. A filled card is in the stripe's color, with a white face over all
  // but its left edge: the stripe is what shows of the port
  let card = d.vacant
    ? shape('box', {size: [W, H], corner: R, color: '#fafbfc', stroke: {width: 0.15, color: '#97a0af', dash: [0.5, 0.4]}})
    : shape('box', {size: [W, H], corner: R, color: dept.stripe});
  if (!d.vacant) {
    pin(shape('box', {size: [W, H], corner: R, color: '#091e4224', layer: -1}), card, 'center', {offset: [0, -0.15]});
    pin(shape('box', {size: [W - STRIPE, H], corner: R, color: '#ffffff'}), card, 'inside-right');
    pin(shape('box', {size: [W, H], corner: R, color: 0, stroke: edge}), card, 'center');
  }
  if (d.selected) {
    pin(shape('box', {size: [W + 1, H + 1], corner: R + 0.5, color: 0, stroke: {width: 0.4, color: '#4c9aff4d'}}), card, 'center');
  }

  let avatar;
  if (d.vacant) {
    avatar = shape('disc', {size: 3.95, color: 0, stroke: {width: 0.15, color: '#97a0af', dash: [0.4, 0.3]}});
    pin(picture(PERSON, {size: [2.4, 2.6]}), avatar, 'center');
  } else if (d.photo) {
    avatar = shape('disc', {size: 4, color: '#c9d6ea'});
    pin(picture(PORTRAIT, {size: 4}), avatar, 'center');
    pin(shape('disc', {size: 4, color: 0, stroke: {width: 0.1, color: '#ffffff'}}), avatar, 'center');
  } else {
    avatar = shape('disc', {size: 4, color: dept.tint});
    pin(text(d.initials, {size: 1.4, weight: 700, color: dept.ink}), avatar, 'center');
  }
  pin(avatar, card, [0, 0.5], {offset: [3.4, 0]});
  if (PRESENCE[d.presence]) {
    pin(shape('disc', {size: 1.2, color: PRESENCE[d.presence], stroke: {width: 0.2, color: '#ffffff'}}), avatar, 'bottom-right');
  }

  at(text(d.vacant ? d.title : d.name, {size: 1.4, weight: 600, color: d.vacant ? '#5e6c84' : '#172b4d'}), card, 6.4, 3.2);
  at(text(d.vacant ? 'Open role' : d.title, {size: 1.2, weight: d.vacant ? 'italic 400' : 400, color: d.vacant ? '#7a869a' : '#5e6c84'}), card, 6.4, 4.9);
  if (!d.vacant) at(text(`${d.department} · ${d.location}`, {size: 1.05, weight: 400, color: '#8993a4'}), card, 6.4, 6.6);
  if (d.vacant && d.candidatesInInterview) {
    let chip = shape('pill', {size: [9.6, 1.4], color: '#e6fcff'});
    pin(text(`${d.candidatesInInterview} IN INTERVIEW`, {size: 0.95, weight: 600, color: '#00708a'}), chip, 'center');
    at(chip, card, 6.4, 5.6, 'top');
  }

  if (d.directReports > 0) {
    let row = stack('right', [
      picture(d.expanded ? UP : DOWN, {size: [0.96, 0.56]}),
      text(d.directReports, {size: 1.1, weight: 600, color: '#42526e'})
    ], {gap: 0.3});
    let badge = around(shape('pill', {color: '#ffffff', stroke: {width: 0.1, color: '#c1c7d0'}}), row, [0.85, 0.24]);
    pin(badge, card, 'bottom', {anchor: 'center'});
  }
  return card;
}

export const options = {
  theme: 'light',
  background: '#f4f5f7',
  linkColor: 0xa5adbaff,
  linkArrow: false,
  springLength: 14,
  margin: 2,
  view: {linkWidth: 1.5}
};
