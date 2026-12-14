// Sales deal card: logo tile with company and deal title, a hot flame, the amount with a stage
// chip, the win-probability bar with its value, and a footer with the owner and the deal's age.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

// ---- sample data ---------------------------------------------------------------------------
export const nodes = [
  {id: 'corvid-pilot', data: {company: 'Corvid Labs', monogram: 'CL', brandColor: '#1f2937', title: 'Pilot · 20 seats', amount: 9800, currency: 'USD', stage: 'Closed won', probability: 1.0, owner: {name: 'Jen K.', initials: 'JK', color: '#6366f1'}, daysInStage: null, closedOn: 'Mar 3', hot: false}},
  {id: 'corvid-expansion', data: {company: 'Corvid Labs', monogram: 'CL', brandColor: '#1f2937', title: 'Enterprise expansion', amount: 48000, currency: 'USD', stage: 'Negotiation', probability: 0.70, owner: {name: 'Jen K.', initials: 'JK', color: '#6366f1'}, daysInStage: 12, closedOn: null, hot: false}},
  {id: 'bluefin-rollout', data: {company: 'Bluefin Health', monogram: 'BH', brandColor: '#0ea5e9', title: 'Clinic network rollout', amount: 126500, currency: 'USD', stage: 'Proposal', probability: 0.45, owner: {name: 'Ana R.', initials: 'AR', color: '#f43f5e'}, daysInStage: 34, closedOn: null, hot: true}}
];
export const links = [['corvid-pilot', 'corvid-expansion'], ['corvid-pilot', 'bluefin-rollout']];

// ---- the look ------------------------------------------------------------------------------
const px = v => v * 0.1;
const hex = (c, alpha = 'ff') => parseInt(c.slice(1) + alpha, 16);
const WHITE = 0xffffffff;
const STAGES = {
  'Proposal': {chip: '#f0ebff', bar: '#7c5cff'},
  'Negotiation': {chip: '#fff4db', bar: '#f59f00'},
  'Closed won': {chip: '#e6fcf5', bar: '#12b886'},
  'Closed lost': {chip: '#fff0f0', bar: '#c92a2a'}
};
const clock = color => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 12 12" fill="none" stroke="${color}" stroke-width="1.3" stroke-linecap="round"><circle r="5"/><path d="M0,-2.6 V0 L1.8,1.4"/></svg>`;
const TICK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="147 109.4 10.5 8.6"><path d="M148,114 L151,117 L156.5,110.5" fill="none" stroke="#0b8a63" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FLAME = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="200.5 12.5 17 21.5"><path d="M209,13 C214,18 217,21 217,26 C217,30.5 213.5,33.5 209,33.5 C204.5,33.5 201,30.5 201,26.5 C201,23.5 203,21.5 204.5,20 C204.5,23 206,24.5 207.5,24.5 C207,21 207.5,16.5 209,13 Z" fill="#ff6b35"/><path d="M209,25 C211.5,27 212.5,28.5 212.5,30 C212.5,32 211,33.5 209,33.5 C207,33.5 205.5,32 205.5,30.2 C205.5,28.5 207,26.5 209,25 Z" fill="#ffc94d"/></svg>';
const words = (value, size, weight = 400) => text(value, {size: px(size), weight});

// A row of the card: as wide as the space between the 14px margins, in the card's white, so
// one mark can be pinned to its left end and another to its right end
const row = height => shape('rect', {size: [px(202), px(height)], color: WHITE});
// Things one under another, each `gap` pixels under the one before
const column = (first, ...rest) => rest.reduce((all, [mark, gap]) => stack('down', [all, mark], {gap: px(gap)}), first);

export function look(node) {
  let d = node.data;
  let stage = STAGES[d.stage];
  // The port is the card's outline (nodeColor); the white card lies on it. Square corners: a
  // 'box' would round them by a quarter of 128px, and the white rows would poke out of them
  let port = shape('rect', {size: [px(230), px(128)]});
  let card = pin(shape('rect', {size: [px(228), px(126)], color: WHITE}), port, 'center');

  let head = row(30);
  let logo = pin(around(shape('box', {size: px(30), color: hex(d.brandColor)}), words(d.monogram, 12, 800)), head, 'inside-left');
  let names = stack('down', [words(d.company, 13, 700), words(d.title, 11.5)], {gap: px(0.84), align: 'start'});
  stack('right', [logo, names], {gap: px(10)});
  if (d.hot) pin(picture(FLAME, {size: [px(17), px(21.5)]}), port, 'inside-top-right', {gap: px(12.5)});

  let money = row(24);
  pin(words('$' + d.amount.toLocaleString('en-US'), 20, 800), money, 'inside-left');
  pin(around(shape('pill', {color: hex(stage.chip)}), words(d.stage, 10.5, 700), [px(9), px(2.7)]), money, 'inside-right');

  let chance = row(12.6);
  let track = pin(shape('pill', {size: [px(162), px(6)], color: hex('#e8ecf2')}), chance, 'inside-left');
  pin(shape('pill', {size: [px(162 * d.probability), px(6)], color: hex(stage.bar)}), track, 'inside-left');
  pin(words(Math.round(d.probability * 100) + '%', 10.5, 700), chance, 'inside-right');

  let divider = shape('rect', {size: [px(228), px(1)], color: hex('#edf0f5')});

  let foot = row(18);
  let avatar = around(shape('disc', {size: px(18), color: hex(d.owner.color)}), words(d.owner.initials, 8.5, 700));
  pin(stack('right', [avatar, words(d.owner.name, 10.5)], {gap: px(5)}), foot, 'inside-left');
  let stale = d.daysInStage > 30;
  let age = d.closedOn
    ? stack('right', [picture(TICK, {size: [px(10.5), px(8.6)]}), words('Won ' + d.closedOn, 10.5)], {gap: px(6)})
    : stack('right', [picture(clock(stale ? '#d64545' : '#8a94a6'), {size: px(12)}), words(d.daysInStage + ' d in stage', 10.5, stale ? 700 : 400)], {gap: px(5)});
  pin(age, foot, 'inside-right');

  pin(column(head, [money, 8.8], [chance, 3.9], [divider, 7.2], [foot, 3.5]), card, 'inside-top', {gap: px(13)});
  return port;
}

export const options = {
  theme: 'light',
  background: '#eef1f6',
  nodeColor: () => hex('#dde3ec'),
  linkColor: hex('#8a94a6'),
  linkArrow: true,
  springLength: 14
};
