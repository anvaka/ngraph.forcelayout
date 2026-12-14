// Sales deal card: logo tile, company and deal, amount with the stage chip, a win-probability
// bar, and a footer with the owner and the deal's age. 1 scene unit = 10 px of the mockup.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

const px = value => value / 10;
const STAGES = {
  'Proposal': {chip: '#f0ebff', ink: '#5f3dc4', bar: '#7c5cff'},
  'Negotiation': {chip: '#fff4db', ink: '#b26a00', bar: '#f59f00'},
  'Closed won': {chip: '#e6fcf5', ink: '#0b8a63', bar: '#12b886'},
  'Closed lost': {chip: '#fff0f0', ink: '#c92a2a', bar: '#c92a2a'}
};
const FLAME = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="201 13 16 21"><path d="M209,13 C214,18 217,21 217,26 C217,30.5 213.5,33.5 209,33.5 C204.5,33.5 201,30.5 201,26.5 C201,23.5 203,21.5 204.5,20 C204.5,23 206,24.5 207.5,24.5 C207,21 207.5,16.5 209,13 Z" fill="#ff6b35"/><path d="M209,25 C211.5,27 212.5,28.5 212.5,30 C212.5,32 211,33.5 209,33.5 C207,33.5 205.5,32 205.5,30.2 C205.5,28.5 207,26.5 209,25 Z" fill="#ffc94d"/></svg>';
const CLOCK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 12 12" fill="none" stroke="#000" stroke-width="1.3" stroke-linecap="round"><circle r="5"/><path d="M0,-2.6 V0 L1.8,1.4"/></svg>';
const TICK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="146 108 12 12" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M148,114 L151,117 L156.5,110.5"/></svg>';

export const nodes = [
  {id: 'corvid-pilot', data: {company: 'Corvid Labs', monogram: 'CL', brandColor: '#1f2937', title: 'Pilot · 20 seats', amount: 9800, currency: 'USD', stage: 'Closed won', probability: 1.0, owner: {name: 'Jen K.', initials: 'JK', color: '#6366f1'}, daysInStage: null, closedOn: 'Mar 3', hot: false}},
  {id: 'corvid-expansion', data: {company: 'Corvid Labs', monogram: 'CL', brandColor: '#1f2937', title: 'Enterprise expansion', amount: 48000, currency: 'USD', stage: 'Negotiation', probability: 0.70, owner: {name: 'Jen K.', initials: 'JK', color: '#6366f1'}, daysInStage: 12, closedOn: null, hot: false}},
  {id: 'bluefin-rollout', data: {company: 'Bluefin Health', monogram: 'BH', brandColor: '#0ea5e9', title: 'Clinic network rollout', amount: 126500, currency: 'USD', stage: 'Proposal', probability: 0.45, owner: {name: 'Ana R.', initials: 'AR', color: '#f43f5e'}, daysInStage: 34, closedOn: null, hot: true}}
];
export const links = [['corvid-pilot', 'corvid-expansion'], ['corvid-pilot', 'bluefin-rollout']];

// A text in system-ui, `size` in px of the mockup
const label = (value, size, color, weight = 400) => text(value, {size: px(size), weight, color});

export function look(node) {
  let d = node.data;
  let stage = STAGES[d.stage] || STAGES.Proposal;
  let card = shape('box', {size: [px(230), px(128)], corner: px(10), color: '#ffffff', stroke: {width: px(1), color: '#dde3ec'}});
  // A soft shadow, 2 px down: two see-through boxes under the card
  [[234, 132, '#1e253309'], [231, 130, '#1e25330d']].forEach(([w, h, color]) => {
    pin(shape('box', {size: [px(w), px(h)], corner: px(12), color, layer: -1}), card, 'center', {offset: [0, px(-2)]});
  });

  // Header: the logo tile, the company and the deal's title beside it, the flame at the right
  let tile = shape('box', {size: px(30), corner: px(7), color: d.brandColor});
  pin(tile, card, 'inside-top-left', {gap: px(14)});
  pin(label(d.monogram, 12, '#ffffff', 800), tile, 'center');
  let company = label(d.company, 13, '#1e2533', 700);
  let heading = stack('down', [company, label(d.title, 11.5, '#5b6577')], {align: 'start', gap: px(0.84)});
  pin(heading, tile, 'right', {gap: px(10)});
  if (d.hot) pin(picture(FLAME, {size: [px(16), px(21)]}), card, 'inside-top-right', {gap: px(13)});

  // The amount under the tile, the stage chip right-aligned on its line
  let amount = label('$' + d.amount.toLocaleString('en-US'), 20, '#1e2533', 800);
  stack('down', [tile, amount], {align: 'start', gap: px(8.8)});
  let chip = around(shape('pill', {color: stage.chip}), label(d.stage, 10.5, stage.ink, 700), [px(9), px(2.7)]);
  pin(chip, card, 'inside-right', {gap: px(14), axis: 'x'});
  pin(chip, amount, 'center', {axis: 'y', offset: [0, px(-1.2)]});

  // The probability bar under the amount, its value right-aligned beside it
  let track = shape('box', {size: [px(162), px(6)], corner: px(3), color: '#e8ecf2'});
  stack('down', [amount, track], {align: 'start', gap: px(7.2)});
  pin(shape('box', {size: [px(162 * d.probability), px(6)], corner: px(3), color: stage.bar}), track, 'inside-left');
  let percent = label(Math.round(d.probability * 100) + '%', 10.5, '#5b6577', 700);
  pin(percent, card, 'inside-right', {gap: px(14), axis: 'x'});
  pin(percent, track, 'center', {axis: 'y'});

  // The footer under a divider: the owner at the left, the deal's age (or its win) at the right
  pin(shape('rect', {size: [px(229), px(1)], color: '#edf0f5'}), card, 'inside-bottom', {gap: px(26.5)});
  let avatar = shape('disc', {size: px(18), color: d.owner.color});
  pin(avatar, card, 'inside-left', {gap: px(14), axis: 'x'});
  pin(avatar, card, 'inside-bottom', {gap: px(5), axis: 'y'});
  pin(label(d.owner.initials, 8.5, '#ffffff', 700), avatar, 'center');
  stack('right', [avatar, label(d.owner.name, 10.5, '#5b6577')], {gap: px(5)});
  let won = d.closedOn && d.stage === 'Closed won';
  let stale = !won && d.daysInStage > 30;
  let ink = won ? '#0b8a63' : stale ? '#d64545' : '#5b6577';
  let sign = picture(won ? TICK : CLOCK, {size: px(12), color: won ? '#0b8a63' : stale ? '#d64545' : '#8a94a6'});
  let age = label(won ? `Won ${d.closedOn}` : `${d.daysInStage} d in stage`, 10.5, ink, stale ? 700 : 400);
  let footer = stack('right', [sign, age], {gap: px(3)});
  pin(footer, card, 'inside-right', {gap: px(14), axis: 'x'});
  pin(footer, avatar, 'center', {axis: 'y'});
  return card;
}

export const options = {
  theme: 'light',
  background: '#eef1f6',
  linkColor: 0x8a94a6ff,
  linkArrow: true,
  springLength: 12,
  margin: 4,
  view: {linkWidth: 1.5, linkArrowSize: 8}
};
