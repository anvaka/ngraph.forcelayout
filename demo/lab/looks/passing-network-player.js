// Passing network: a kit disc sized by touches with the shirt number, a rating chip, captain's
// armband, player-of-the-match ring, and a label line of name, position and match events.
// Passes are directed lanes, as wide and as opaque as their count. One scene unit is 2.5 px.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

const BG = '#0d1b14';
const P = px => px / 2.5;
const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

export const nodes = [
  {id: 'okafor', data: {name: 'Okafor', number: 4, position: 'CB', touches: 72, rating: 7.1, captain: false, playerOfMatch: false, events: [], kitColor: '#d7263d'}},
  {id: 'moreau', data: {name: 'Moreau', number: 8, position: 'CM', touches: 88, rating: 7.6, captain: true, playerOfMatch: false, events: [], kitColor: '#d7263d'}},
  {id: 'tanaka', data: {name: 'Tanaka', number: 10, position: 'AM', touches: 61, rating: 8.6, captain: false, playerOfMatch: true, events: [{type: 'goal', minute: 52}], kitColor: '#d7263d'}},
  {id: 'lindqvist', data: {name: 'Lindqvist', number: 7, position: 'RW', touches: 44, rating: 6.4, captain: false, playerOfMatch: false, events: [{type: 'yellow', minute: 34}, {type: 'subOff', minute: 68}], kitColor: '#d7263d'}}
];

const passes = {
  'okafor->moreau': 24, 'moreau->okafor': 11, 'moreau->tanaka': 17, 'tanaka->moreau': 9,
  'moreau->lindqvist': 12, 'lindqvist->moreau': 5, 'tanaka->lindqvist': 8, 'lindqvist->tanaka': 6
};
// Pairs with fewer than 3 passes are not drawn
export const links = Object.entries(passes).filter(([, n]) => n >= 3).map(([key, n]) => [...key.split('->'), {passes: n}]);

// ---- pictograms of match events -------------------------------------------------------------
const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${body}</svg>`;
const card = fill => svg('-5 -6 10 12', `<rect x="-3.75" y="-5.25" width="7.5" height="10.5" rx="1.2" fill="${fill}" stroke="${BG}" stroke-width="1" transform="rotate(10)"/>`);
const arrow = (fill, turn) => svg('-5.5 -6 11 12', `<path transform="rotate(${turn})" d="M-2 -5.5 H2 V0 H5 L0 5.5 L-5 0 H-2 Z" fill="${fill}" stroke="${BG}" stroke-width="1"/>`);
const EVENTS = {
  goal: [svg('-6.25 -6.25 12.5 12.5', `<circle r="5.5" fill="#fff" stroke="${BG}" stroke-width="1.5"/><path d="M0 -2.2 L2.1 -0.7 L1.3 1.8 L-1.3 1.8 L-2.1 -0.7 Z" fill="#14231b"/><path d="M0 -2.2 V-5 M2.1 -0.7 L4.8 -1.6 M1.3 1.8 L3 4.2 M-1.3 1.8 L-3 4.2 M-2.1 -0.7 L-4.8 -1.6" stroke="#14231b" stroke-width="0.9"/>`), [12.5, 12.5]],
  yellow: [card('#f5d000'), [10, 12]],
  red: [card('#e5484d'), [10, 12]],
  subOff: [arrow('#ff5a5f', 0), [11, 12]],
  subOn: [arrow('#3ecf8e', 180), [11, 12]]
};

const band = rating => (rating >= 8 ? '#2f80ed' : rating >= 7 ? '#27ae60' : rating >= 6 ? '#e0b829' : '#eb5757');

// ---- look ---------------------------------------------------------------------------------
export function look(node) {
  let d = node.data;
  let r = 6 + 2.1 * Math.sqrt(d.touches);
  // The ring of the player of the match, under the disc, 4.5 px out from its edge
  if (d.playerOfMatch) var ring = shape('disc', {size: P(2 * (r + 5.5)), color: 0, stroke: {width: P(2), color: '#f5c542'}});
  let benched = d.events.some(e => e.type === 'subOn');
  let disc = shape('disc', {size: P(2 * (r + 1)), color: d.kitColor, stroke: {width: P(2), color: '#ffffff', dash: benched ? [P(4), P(3)] : null}});
  if (ring) pin(ring, disc, 'center');
  pin(text(d.number, {size: P(0.78 * r), weight: 800, font: FONT}), disc, 'center');

  // The rating chip, cut out of the lower right of the disc
  let yellow = band(d.rating) === '#e0b829';
  let chip = around(shape('box', {size: [P(27.5), P(16.5)], corner: P(4.75), color: band(d.rating), stroke: {width: P(1.5), color: BG}}),
    text(d.rating.toFixed(1), {size: P(10), weight: 700, font: FONT, color: yellow ? '#1d1a05' : '#ffffff'}), 0);
  pin(chip, disc, 'center', {offset: [P(0.78 * r), P(-0.72 * r)]});

  if (d.captain) {
    let band = around(shape('box', {size: [P(15.5), P(14.5)], corner: P(3.25), color: '#f5c542', stroke: {width: P(1.5), color: BG}}),
      text('C', {size: P(9.5), weight: 800, font: FONT, color: '#1d1a05'}), 0);
    pin(band, disc, [0, 0.5]);
  }

  // Name, position, then each event's pictogram and minute, on one line over the disc
  let who = stack('right', [
    text(d.name, {size: P(12.5), weight: 650, font: FONT, color: '#ffffff'}),
    text(d.position, {size: P(9.5), weight: 400, font: FONT, color: '#8fb09b'})
  ], {gap: P(4), align: 'baseline'});
  let events = d.events.map(event => {
    let [source, size] = EVENTS[event.type];
    let minute = text(`${event.minute}'`, {size: P(9.5), weight: 400, font: FONT, color: '#cfe0d4'});
    return stack('right', [picture(source, {size: size.map(P)}), minute], {gap: P(1.5)});
  });
  let line = events.length ? stack('right', [who, stack('right', events, {gap: P(5), align: 'baseline'})], {gap: P(6), align: 'baseline'}) : who;
  pin(line, disc, 'top', {anchor: 'baseline', gap: P(8)});
  return disc;
}

// Width and opacity grow with the passes; heads as the design has them (a head is 3/4 as wide)
const widthOf = link => 1 + 0.3 * link.data.passes;

export const options = {
  theme: 'dark',
  background: BG,
  linkColor: link => (0xf4f7f200 | Math.round(255 * Math.min(0.95, 0.4 + 0.022 * link.data.passes))) >>> 0,
  linkArrow: true,
  springLength: 45,
  margin: 4,
  view: {
    linkWidth: link => ({scene: P(widthOf(link))}),
    linkArrowSize: link => ({scene: P(5 + 0.9 * widthOf(link))}),
    linkGap: {scene: P(4.5)},
    // The two directions of a pair as lanes side by side: each bows a little to its right
    linkPath: [[0.5, -0.05]]
  }
};
