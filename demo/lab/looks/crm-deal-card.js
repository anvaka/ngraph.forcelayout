// Sales deal card: logo tile, company and deal, big amount, stage chip, win-probability bar, and
// a footer with the owner and the deal's age. One design pixel is 0.1 scene units.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

const S = 0.1;
const FONT = 'system-ui, sans-serif';
const STAGES = {
  'Proposal': {chip: '#f0ebff', ink: '#5f3dc4', bar: '#7c5cff'},
  'Negotiation': {chip: '#fff4db', ink: '#b26a00', bar: '#f59f00'},
  'Closed won': {chip: '#e6fcf5', ink: '#0b8a63', bar: '#12b886'},
  'Closed lost': {chip: '#fff0f0', ink: '#c92a2a', bar: '#c92a2a'}
};
const FLAME = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="201 13 16 20.5"><path d="M209,13 C214,18 217,21 217,26 C217,30.5 213.5,33.5 209,33.5 C204.5,33.5 201,30.5 201,26.5 C201,23.5 203,21.5 204.5,20 C204.5,23 206,24.5 207.5,24.5 C207,21 207.5,16.5 209,13 Z" fill="#ff6b35"/><path d="M209,25 C211.5,27 212.5,28.5 212.5,30 C212.5,32 211,33.5 209,33.5 C207,33.5 205.5,32 205.5,30.2 C205.5,28.5 207,26.5 209,25 Z" fill="#ffc94d"/></svg>';
const CLOCK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5.7 -5.7 11.4 11.4" fill="none" stroke="#000" stroke-width="1.3" stroke-linecap="round"><circle r="5"/><path d="M0-2.6V0L1.8 1.4"/></svg>';
const TICK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="147 109.5 10.5 8.5" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M148,114 L151,117 L156.5,110.5"/></svg>';

export const nodes = [
  {id: 'corvid-pilot', data: {company: 'Corvid Labs', monogram: 'CL', brandColor: '#1f2937', title: 'Pilot · 20 seats', amount: 9800, currency: 'USD', stage: 'Closed won', probability: 1.0, owner: {name: 'Jen K.', initials: 'JK', color: '#6366f1'}, daysInStage: null, closedOn: 'Mar 3', hot: false}},
  {id: 'corvid-expansion', data: {company: 'Corvid Labs', monogram: 'CL', brandColor: '#1f2937', title: 'Enterprise expansion', amount: 48000, currency: 'USD', stage: 'Negotiation', probability: 0.70, owner: {name: 'Jen K.', initials: 'JK', color: '#6366f1'}, daysInStage: 12, closedOn: null, hot: false}},
  {id: 'bluefin-rollout', data: {company: 'Bluefin Health', monogram: 'BH', brandColor: '#0ea5e9', title: 'Clinic network rollout', amount: 126500, currency: 'USD', stage: 'Proposal', probability: 0.45, owner: {name: 'Ana R.', initials: 'AR', color: '#f43f5e'}, daysInStage: 34, closedOn: null, hot: true}}
];
export const links = [['corvid-pilot', 'corvid-expansion'], ['corvid-pilot', 'bluefin-rollout']];

const words = (value, size, weight, color) => text(value, {size: size * S, font: FONT, weight, color});

export function look(node) {
  let {company, monogram, brandColor, title, amount, currency, stage, probability, owner, daysInStage, closedOn, hot} = node.data;
  let W = 230, H = 128, sw = 1;
  let colors = STAGES[stage];
  // A soft shadow: see-through boxes made before the port, so they are drawn under it
  let shadows = [[6, 0x05], [3, 0x07], [1, 0x0a]].map(([grow, alpha]) =>
    [shape('box', {size: [(W + grow) * S, (H + grow) * S], corner: (10 + grow / 2) * S, color: 0x1e253300 + alpha}), grow]);
  // The port is the card's outline; its white face goes over it, inset (a shape has no stroke)
  let port = shape('box', {size: [(W + sw) * S, (H + sw) * S], corner: (10 + sw / 2) * S, color: '#dde3ec'});
  shadows.forEach(([mark]) => pin(mark, port, 'center', {offset: [0, -0.22]}));
  // Design pixels from the card's top-left, y down
  let put = (mark, x, y, anchor = 'top-left') =>
    pin(mark, port, 'inside-top-left', {anchor, offset: [(x + sw / 2) * S, -(y + sw / 2) * S]});
  // Its capitals stand in the middle of a text's box
  let atBaseline = (mark, x, baseline, size, anchor = 'left') => put(mark, x, baseline - 0.35 * size, anchor);
  put(shape('box', {size: [(W - sw) * S, (H - sw) * S], corner: (10 - sw / 2) * S, color: '#ffffff'}), sw / 2, sw / 2);

  let tile = put(shape('box', {size: 30 * S, corner: 7 * S, color: brandColor}), 14, 14);
  pin(words(monogram, 12, 800, '#ffffff'), tile, 'center');
  atBaseline(words(company, 13, 700, '#1e2533'), 54, 26, 13);
  atBaseline(words(title, 11.5, 400, '#5b6577'), 54, 41, 11.5);
  if (hot) put(picture(FLAME, {size: [1.6, 2.05]}), 209, 23.25, 'center');

  let money = new Intl.NumberFormat('en-US', {style: 'currency', currency, maximumFractionDigits: 0}).format(amount);
  atBaseline(words(money, 20, 800, '#1e2533'), 14, 72, 20);
  let chip = around(shape('pill', {color: colors.chip}), words(stage, 10.5, 700, colors.ink), [0.9, 0.27]);
  put(chip, 216, 57, 'top-right');

  put(shape('pill', {size: [162 * S, 6 * S], color: '#e8ecf2'}), 14, 84);
  put(shape('pill', {size: [Math.max(6, probability * 162) * S, 6 * S], color: colors.bar}), 14, 84);
  atBaseline(words(Math.round(probability * 100) + '%', 10.5, 700, '#5b6577'), 216, 91, 10.5, 'right');

  put(shape('rect', {size: [W * S, 0.1], color: '#edf0f5'}), 0, 100.5);
  let avatar = put(shape('disc', {size: 18 * S, color: owner.color}), 23, 114, 'center');
  pin(words(owner.initials, 8.5, 700, '#ffffff'), avatar, 'center');
  atBaseline(words(owner.name, 10.5, 400, '#5b6577'), 37, 118, 10.5);

  // Won deals: a green tick; open ones: a clock, red and bold when the deal is stale
  let won = stage === 'Closed won', stale = !won && daysInStage > 30;
  let ink = won ? '#0b8a63' : stale ? '#d64545' : '#5b6577';
  let sign = picture(won ? TICK : CLOCK, {size: won ? [1.05, 0.85] : 1.14, color: won ? '#0b8a63' : stale ? '#d64545' : '#8a94a6'});
  let age = words(won ? 'Won ' + closedOn : daysInStage + ' d in stage', 10.5, stale ? 700 : 400, ink);
  atBaseline(stack('right', [sign, age], {gap: 0.6}), 216, 118, 10.5, 'right');
  return port;
}

export const options = {
  theme: 'light',
  background: '#eef1f6',
  linkColor: 0x8a94a6ff,
  linkArrow: true,
  springLength: 14,
  view: {linkWidth: 1.5, linkArrowSize: 8}
};
