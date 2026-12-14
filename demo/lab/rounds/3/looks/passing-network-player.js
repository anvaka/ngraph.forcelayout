// Passing network player: a kit disc sized by touches with the shirt number, a rating chip on
// its lower right, the captain's armband on its left, a gold ring for the player of the match,
// and a line above with the name, the position and the match events. 1 scene unit = 2 px.
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

const BACKGROUND = '#0d1b14';
const px = value => value / 2;

const BALL = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6.5 -6.5 13 13"><circle r="5.5" fill="#fff" stroke="#0d1b14" stroke-width="1.5"/><path d="M0 -2.2 L2.1 -0.7 L1.3 1.8 L-1.3 1.8 L-2.1 -0.7 Z" fill="#14231b"/><path d="M0 -2.2 V-5 M2.1 -0.7 L4.8 -1.6 M1.3 1.8 L3 4.2 M-1.3 1.8 L-3 4.2 M-2.1 -0.7 L-4.8 -1.6" stroke="#14231b" stroke-width="0.9"/></svg>';
const card = fill => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5.5 -6.5 11 13"><rect x="-3.75" y="-5.25" width="7.5" height="10.5" rx="1.2" fill="${fill}" stroke="#0d1b14" stroke-width="1" transform="rotate(10)"/></svg>`;
const arrow = (fill, turn) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5.5 -6 11 12"><path d="M-2 -5.5 H2 V0 H5 L0 5.5 L-5 0 H-2 Z" fill="${fill}" stroke="#0d1b14" stroke-width="1" transform="rotate(${turn})"/></svg>`;
const EVENTS = {
  goal: {source: BALL, size: [13, 13]},
  yellow: {source: card('#f5d000'), size: [11, 13]},
  red: {source: card('#e5484d'), size: [11, 13]},
  subOff: {source: arrow('#ff5a5f', 0), size: [11, 12]},
  subOn: {source: arrow('#3ecf8e', 180), size: [11, 12]}
};

export const nodes = [
  {id: 'okafor', data: {name: 'Okafor', number: 4, position: 'CB', touches: 72, rating: 7.1, captain: false, playerOfMatch: false, events: [], kitColor: '#d7263d'}},
  {id: 'moreau', data: {name: 'Moreau', number: 8, position: 'CM', touches: 88, rating: 7.6, captain: true, playerOfMatch: false, events: [], kitColor: '#d7263d'}},
  {id: 'tanaka', data: {name: 'Tanaka', number: 10, position: 'AM', touches: 61, rating: 8.6, captain: false, playerOfMatch: true, events: [{type: 'goal', minute: 52}], kitColor: '#d7263d'}},
  {id: 'lindqvist', data: {name: 'Lindqvist', number: 7, position: 'RW', touches: 44, rating: 6.4, captain: false, playerOfMatch: false, events: [{type: 'yellow', minute: 34}, {type: 'subOff', minute: 68}], kitColor: '#d7263d'}}
];
const PASSES = {
  'okafor->moreau': 24, 'moreau->okafor': 11, 'moreau->tanaka': 17, 'tanaka->moreau': 9,
  'moreau->lindqvist': 12, 'lindqvist->moreau': 5, 'tanaka->lindqvist': 8, 'lindqvist->tanaka': 6
};
export const links = Object.keys(PASSES).map(key => key.split('->'));

function ratingColors(rating) {
  if (rating >= 8) return ['#2f80ed', '#ffffff'];
  if (rating >= 7) return ['#27ae60', '#ffffff'];
  if (rating >= 6) return ['#e0b829', '#1d1a05'];
  return ['#eb5757', '#ffffff'];
}

export function look(node) {
  let d = node.data;
  let r = 6 + 2.1 * Math.sqrt(d.touches);
  // A clear port 4.5 px past the disc: the lanes start and end there
  let port = shape('disc', {size: px(2 * (r + 4.5)), color: 0});
  if (d.playerOfMatch) pin(shape('disc', {size: px(2 * (r + 5.5)), color: 0, stroke: {width: px(2), color: '#f5c542'}}), port, 'center');
  // The kit, its 2 px white edge centred on the radius (a stroke is inside the outline)
  let kit = shape('disc', {size: px(2 * (r + 1)), color: d.kitColor, stroke: {width: px(2), color: '#ffffff'}});
  pin(kit, port, 'center');
  pin(text(d.number, {size: px(0.78 * r), weight: 800, ink: 'auto'}), kit, 'center');

  // The rating chip over the lower right of the disc, cut out of it by a stroke of the background
  let [fill, ink] = ratingColors(d.rating);
  let chip = shape('box', {size: [px(27.5), px(16.5)], corner: px(4.75), color: fill, stroke: {width: px(1.5), color: BACKGROUND}});
  pin(chip, kit, 'center', {offset: [px(0.78 * r), px(-0.72 * r)]});
  pin(text(d.rating.toFixed(1), {size: px(10), weight: 700, color: ink}), chip, 'center');
  if (d.captain) {
    let band = shape('box', {size: [px(15.5), px(14.5)], corner: px(3.25), color: '#f5c542', stroke: {width: px(1.5), color: BACKGROUND}});
    pin(band, kit, 'left', {anchor: 'center'});
    pin(text('C', {size: px(9.5), weight: 800, color: '#1d1a05'}), band, 'center');
  }

  // The line above: name, position, then each event's pictogram and minute, on one baseline
  let name = text(d.name, {size: px(12.5), weight: 650, color: '#ffffff'});
  let line = stack('right', [name, text(d.position, {size: px(9.5), color: '#8fb09b'})], {gap: px(4), align: 'baseline'});
  let events = d.events.map(event => {
    let kind = EVENTS[event.type];
    let sign = picture(kind.source, {size: kind.size.map(px)});
    return stack('right', [sign, text(`${event.minute}'`, {size: px(9.5), color: '#cfe0d4'})], {gap: px(2)});
  });
  if (events.length) line = stack('right', [line, stack('right', events, {gap: px(4), align: 'baseline'})], {gap: px(6), align: 'baseline'});
  pin(line, kit, 'top', {anchor: 'baseline', gap: px(8)});
  return port;
}

// Lanes: #f4f7f2, more opaque with more passes
const laneColor = link => {
  let passes = PASSES[`${link.fromId}->${link.toId}`] || 0;
  let alpha = Math.min(0.95, 0.4 + 0.022 * passes);
  return (0xf4f7f200 | Math.round(alpha * 255)) >>> 0;
};

export const options = {
  theme: 'dark',
  background: BACKGROUND,
  linkColor: laneColor,
  linkArrow: true,
  springLength: 30,
  view: {linkWidth: 8, linkArrowSize: 16}
};
