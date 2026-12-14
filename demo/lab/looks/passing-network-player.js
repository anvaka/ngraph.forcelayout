// Passing network player: kit disc sized by touches, shirt number, rating chip, captain and
// match-event marks
import {shape, text, picture, around, stack, pin, group} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'okafor', data: {name: 'Okafor', number: 4, position: 'CB', touches: 72, rating: 7.1, captain: false, playerOfMatch: false, events: [], kitColor: '#d7263d'}},
  {id: 'moreau', data: {name: 'Moreau', number: 8, position: 'CM', touches: 88, rating: 7.6, captain: true, playerOfMatch: false, events: [], kitColor: '#d7263d'}},
  {id: 'tanaka', data: {name: 'Tanaka', number: 10, position: 'AM', touches: 61, rating: 8.6, captain: false, playerOfMatch: true, events: [{type: 'goal', minute: 52}], kitColor: '#d7263d'}},
  {id: 'lindqvist', data: {name: 'Lindqvist', number: 7, position: 'RW', touches: 44, rating: 6.4, captain: false, playerOfMatch: false, events: [{type: 'yellow', minute: 34}, {type: 'subOff', minute: 68}], kitColor: '#d7263d'}}
];
export const links = [
  ['okafor', 'moreau'], ['moreau', 'okafor'],
  ['moreau', 'tanaka'], ['tanaka', 'moreau'],
  ['moreau', 'lindqvist'], ['lindqvist', 'moreau'],
  ['tanaka', 'lindqvist'], ['lindqvist', 'tanaka']
];
const passes = {
  'okafor->moreau': 24, 'moreau->okafor': 11,
  'moreau->tanaka': 17, 'tanaka->moreau': 9,
  'moreau->lindqvist': 12, 'lindqvist->moreau': 5,
  'tanaka->lindqvist': 8, 'lindqvist->tanaka': 6
};

// One pixel of the mockup in scene units
const S = 0.4;
const BG = '#0d1b14';
const SANS = 'system-ui, sans-serif';
const CLEAR = '#00000000';
const GOLD = '#f5c542';

// Rating bands: fill and text
const bandOf = rating => (rating >= 8 ? ['#2f80ed', '#ffffff'] : rating >= 7 ? ['#27ae60', '#ffffff'] : rating >= 6 ? ['#e0b829', '#1d1a05'] : ['#eb5757', '#ffffff']);

// Event pictograms, each with a unit of room around it (a picture that touches the edges of its
// box bleeds into its neighbours in the atlas)
const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-box} ${-box} ${2 * box} ${2 * box}">${body}</svg>`;
const card = color => svg(7, `<rect x="-3.75" y="-5.25" width="7.5" height="10.5" rx="1.2" fill="${color}" stroke="${BG}" stroke-width="1" transform="rotate(10)"/>`);
const arrow = (color, turn) => svg(6.5, `<path d="M-2 -5.5 H2 V0 H5 L0 5.5 L-5 0 H-2 Z" fill="${color}" stroke="${BG}" stroke-width="1" transform="rotate(${turn})"/>`);
const EVENTS = {
  goal: svg(6.5, `<circle r="5.5" fill="#ffffff" stroke="${BG}" stroke-width="1.5"/><path d="M0 -2.2 L2.1 -0.7 L1.3 1.8 L-1.3 1.8 L-2.1 -0.7 Z" fill="#14231b"/><path d="M0 -2.2 V-5 M2.1 -0.7 L4.8 -1.6 M1.3 1.8 L3 4.2 M-1.3 1.8 L-3 4.2 M-2.1 -0.7 L-4.8 -1.6" stroke="#14231b" stroke-width="0.9"/>`),
  yellow: card('#f5d000'),
  red: card('#e5484d'),
  subOff: arrow('#ff5a5f', 0),
  subOn: arrow('#3ecf8e', 180)
};
const BOXES = {goal: 13, yellow: 14, red: 14, subOff: 13, subOn: 13};

// A box with a 1.5 outline in the background's color, around a text
function chip(size, corner, fill, label) {
  let inner = around(shape('box', {size: [(size[0] - 1.5) * S, (size[1] - 1.5) * S], corner: (corner - 0.75) * S, color: fill}), label);
  return around(shape('box', {size: [(size[0] + 1.5) * S, (size[1] + 1.5) * S], corner: (corner + 0.75) * S, color: BG}), inner);
}

export function look(node) {
  let {name, number, position, touches, rating, captain, playerOfMatch, events, kitColor} = node.data;
  let r = 6 + 2.1 * Math.sqrt(touches);
  // Links end 5 px outside the disc
  let port = shape('disc', {size: 2 * (r + 5) * S, color: CLEAR});
  let disc = (radius, color) => pin(shape('disc', {size: 2 * radius * S, color}), port, 'center');
  if (playerOfMatch) {
    disc(r + 5.5, GOLD);          // a ring 2 wide, 4.5 out of the disc...
    disc(r + 3.5, BG);            // ...cut out of a disc
  }
  let rim = disc(r + 1, '#ffffff');
  disc(r - 1, kitColor);
  pin(text(number, {size: 0.78 * r * S, font: SANS, weight: 800, color: '#ffffff'}), port, 'center');

  let [fill, ink] = bandOf(rating);
  let ratingChip = chip([26, 15], 4, fill, text(rating.toFixed(1), {size: 10 * S, font: SANS, weight: 700, color: ink}));
  pin(ratingChip, port, 'center', {offset: [0.78 * r * S, -0.72 * r * S]});
  if (captain) {
    let band = chip([14, 13], 2.5, GOLD, text('C', {size: 9.5 * S, font: SANS, weight: 800, color: '#1d1a05'}));
    pin(band, port, 'center', {offset: [-(r + 1) * S, 0]});
  }

  // The name, the position and the events on one line, its baseline 9 above the disc
  // Capitals are centred on a text's middle, so the position goes beside the name on its baseline:
  // its middle is 0.36 of the difference of their sizes lower
  let title = text(name, {size: 12.5 * S, font: SANS, weight: 650, color: '#ffffff'});
  let role = text(position, {size: 9.5 * S, font: SANS, color: '#8fb09b'});
  pin(role, title, 'right', {gap: 4 * S, offset: [0, -0.36 * (12.5 - 9.5) * S]});
  let head = group(title, role);
  let groups = events.map(event => stack('right', [
    picture(EVENTS[event.type], {size: BOXES[event.type] * S}),
    text(`${event.minute}'`, {size: 9.5 * S, font: SANS, color: '#cfe0d4'})
  ], {gap: 1 * S}));
  let line = groups.length ? stack('right', [head, stack('right', groups, {gap: 6 * S})], {gap: 5 * S}) : head;
  // (the name's box reaches 0.24 of its size under its baseline; the rim is 1 out of the disc)
  pin(line, rim, 'top', {gap: (9 - 0.24 * 12.5 - 1) * S});
  return port;
}

const passesOf = link => passes[`${link.fromId}->${link.toId}`] || 0;

export const options = {
  theme: 'dark',
  background: BG,
  // #f4f7f2 at 0.4 + 0.022 a pass (at most 0.95); pairs under 3 passes are not drawn
  linkColor: link => {
    let n = passesOf(link);
    let alpha = n < 3 ? 0 : Math.min(0.95, 0.4 + 0.022 * n);
    return (0xf4f7f200 | Math.round(alpha * 255)) >>> 0;
  },
  linkArrow: true,
  springLength: 40,
  margin: 3,
  // One width for every link (the mockup's go from 2.5 to 8.2 by passes); linkWidth is in device
  // pixels, the arrow's size in CSS pixels
  // pixels. A head is 3/4 as wide as long: 12 long makes it 9 wide, as the mockup's (width + 5)
  view: {linkWidth: 4.5 * (globalThis.devicePixelRatio || 1), linkArrowSize: 12}
};
