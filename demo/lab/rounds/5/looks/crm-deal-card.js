// Sales deal card: logo tile, company and deal title, big amount with a stage chip, a
// win-probability bar, owner and age in the footer; a flame on hot deals. Links run side to
// side, with the relation in a pill. Scale: 1 scene unit = 10 px of the mockup.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

const PX = 1 / 10;
const W = 230, H = 128;
const FONT = 'system-ui, -apple-system, sans-serif';

const STAGES = {
  'Proposal': {chip: '#f0ebff', ink: '#5f3dc4', bar: '#7c5cff'},
  'Negotiation': {chip: '#fff4db', ink: '#b26a00', bar: '#f59f00'},
  'Closed won': {chip: '#e6fcf5', ink: '#0b8a63', bar: '#12b886'},
  'Closed lost': {chip: '#fff0f0', ink: '#c92a2a', bar: '#c92a2a'}
};

const FLAME = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="201 13 16 21"><path d="M209,13 C214,18 217,21 217,26 C217,30.5 213.5,33.5 209,33.5 C204.5,33.5 201,30.5 201,26.5 C201,23.5 203,21.5 204.5,20 C204.5,23 206,24.5 207.5,24.5 C207,21 207.5,16.5 209,13 Z" fill="#ff6b35"/><path d="M209,25 C211.5,27 212.5,28.5 212.5,30 C212.5,32 211,33.5 209,33.5 C207,33.5 205.5,32 205.5,30.2 C205.5,28.5 207,26.5 209,25 Z" fill="#ffc94d"/></svg>';
const clock = color => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 12 12"><g fill="none" stroke="${color}" stroke-width="1.3" stroke-linecap="round"><circle r="5"/><path d="M0,-2.6 V0 L1.8,1.4"/></g></svg>`;
const TICK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M1.2,5 L4.2,8 L9.2,2" fill="none" stroke="#0b8a63" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export const nodes = [
  {id: 'corvid-pilot', data: {company: 'Corvid Labs', monogram: 'CL', brandColor: '#1f2937', title: 'Pilot · 20 seats', amount: 9800, currency: 'USD', stage: 'Closed won', probability: 1.0, owner: {name: 'Jen K.', initials: 'JK', color: '#6366f1'}, daysInStage: null, closedOn: 'Mar 3', hot: false}},
  {id: 'corvid-expansion', data: {company: 'Corvid Labs', monogram: 'CL', brandColor: '#1f2937', title: 'Enterprise expansion', amount: 48000, currency: 'USD', stage: 'Negotiation', probability: 0.70, owner: {name: 'Jen K.', initials: 'JK', color: '#6366f1'}, daysInStage: 12, closedOn: null, hot: false}},
  {id: 'bluefin-rollout', data: {company: 'Bluefin Health', monogram: 'BH', brandColor: '#0ea5e9', title: 'Clinic network rollout', amount: 126500, currency: 'USD', stage: 'Proposal', probability: 0.45, owner: {name: 'Ana R.', initials: 'AR', color: '#f43f5e'}, daysInStage: 34, closedOn: null, hot: true}}
];

export const links = [
  ['corvid-pilot', 'corvid-expansion', {relation: 'upsell'}],
  ['corvid-pilot', 'bluefin-rollout', {relation: 'referral'}]
];

const label = (value, size, weight, color) => text(value, {size: size * PX, weight, color, font: FONT});

// Puts a mark's left (or right) edge at x and its baseline (or top) at y, px from the card's
// top left corner, as the mockup measures them
function at(mark, card, x, y, {right = false, top = false} = {}) {
  pin(mark, card, [x / W, 0.5], {anchor: [right ? 1 : 0, 0.5], axis: 'x'});
  pin(mark, card, [0.5, 1 - y / H], {anchor: top ? [0.5, 1] : 'baseline', axis: 'y'});
  return mark;
}

// A soft shadow under a box: a few see-through boxes, each a little larger (no blur)
function shadow(card, size, corner, dy) {
  [[0.3, '#1e253306'], [0.12, '#1e25330a'], [0, '#1e25330c']].forEach(([grow, color]) => {
    let blur = shape('box', {size: [size[0] + 2 * grow, size[1] + 2 * grow], corner: corner + grow, color, layer: -1});
    pin(blur, card, 'center', {offset: [0, -dy]});
  });
}

export function look(node) {
  let d = node.data;
  let stage = STAGES[d.stage];
  let card = shape('box', {size: [W * PX, H * PX], corner: 10 * PX, color: '#ffffff', stroke: {width: PX, color: '#dde3ec'}});
  shadow(card, [W * PX, H * PX], 10 * PX, 2 * PX);
  // Where links end: a link comes in at the middle of the side that faces the other card, and
  // leaves from anywhere along the straight part of a side (a line end), at the point nearest
  // the card it goes to, so links that leave one side spread along it. (The design wants right
  // edge to left edge, but the layout may stack the cards, and a straight link between side
  // edges then runs under them)
  for (let side of ['right', 'left', 'top', 'bottom']) {
    let upright = side === 'right' || side === 'left';
    let edge = upright ? [0, (H - 20) * PX] : [(W - 20) * PX, 0];
    pin(shape('rect', {size: edge, color: 0, end: 'out'}), card, side, {gap: -0.2});
    pin(shape('disc', {size: 0.2, color: 0, end: 'in'}), card, side, {gap: -0.2});
  }
  // Header: the logo tile, the company and the deal's title
  let tile = around(shape('box', {size: [3, 3], corner: 0.7, color: d.brandColor}), label(d.monogram, 12, 800, '#ffffff'), 0);
  pin(tile, card, 'inside-top-left', {gap: 1.4});
  at(label(d.company, 13, 700, '#1e2533'), card, 54, 26);
  at(label(d.title, 11.5, 400, '#5b6577'), card, 54, 41);
  if (d.hot) pin(picture(FLAME, {size: [1.6, 2.1]}), card, 'inside-top-right', {gap: 1.3});
  // The amount and the stage
  at(label('$' + d.amount.toLocaleString('en-US'), 20, 800, '#1e2533'), card, 14, 72);
  let chip = around(shape('pill', {color: stage.chip}), label(d.stage, 10.5, 700, stage.ink), [0.9, 0.27]);
  at(chip, card, 216, 57, {right: true, top: true});
  // The win probability
  let track = at(shape('box', {size: [16.2, 0.6], corner: 0.3, color: '#e8ecf2'}), card, 14, 84, {top: true});
  if (d.probability > 0) pin(shape('box', {size: [Math.max(0.6, 16.2 * d.probability), 0.6], corner: 0.3, color: stage.bar}), track, 'inside-left');
  at(label(Math.round(d.probability * 100) + '%', 10.5, 700, '#5b6577'), card, 216, 91, {right: true});
  // Footer: the owner, and how long the deal has been in its stage (or when it was won)
  pin(shape('rect', {size: [W * PX, PX], color: '#edf0f5'}), card, [0.5, 1 - 101 / H]);
  let avatar = around(shape('disc', {size: 1.8, color: d.owner.color}), label(d.owner.initials, 8.5, 700, '#ffffff'), 0);
  pin(avatar, card, [23 / W, 1 - 114 / H]);
  at(label(d.owner.name, 10.5, 400, '#5b6577'), card, 37, 118);
  let stale = d.daysInStage > 30;
  let age = d.closedOn ? [picture(TICK, {size: 1.0}), label('Won ' + d.closedOn, 10.5, 400, '#0b8a63')]
    : [picture(clock(stale ? '#d64545' : '#8a94a6'), {size: 1.2}), label(d.daysInStage + ' d in stage', 10.5, stale ? 700 : 400, stale ? '#d64545' : '#5b6577')];
  at(stack('right', age, {gap: 0.6}), card, 216, 118, {right: true});
  return card;
}

export function linkLook(link) {
  let name = text(link.data.relation, {size: 1.0, weight: 600, color: '#5b6577', font: FONT});
  return around(shape('pill', {color: '#ffffff', stroke: {width: PX, color: '#d5dbe5'}}), name, [0.75, 0.2]);
}

export const options = {
  theme: 'light',
  background: '#eef1f6',
  linkColor: 0x8a94a6ff,
  linkArrow: 'to',
  springLength: 12,
  margin: 4,
  view: {
    linkWidth: {scene: 1.5 * PX},
    // (in CSS pixels: a head keeps its size at any zoom, so which deal a link points at shows on
    // a phone too)
    linkArrowSize: 10,
    linkEnd: (link, side) => (side === 'from' ? 'out' : 'in'),
    linkPath: 'curve'
  }
};
