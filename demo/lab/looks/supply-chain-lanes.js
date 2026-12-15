// Supply chain lanes: facility cards (a type tile, the name, the role, a days-of-cover meter or a
// port metric, a count badge, an alert chip), and curved transport lanes colored by status with
// a dock dot at the source, a mode badge and a transit label in the middle, and live shipments
// with a flag on a leader.
import {shape, text, picture, around, stack, pin, textSize} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'szx', data: {type: 'supplier', name: 'Shenzhen Plant 2', country: 'CN', role: 'Supplier', coverDays: 18, targetDays: 14, safetyDays: 7}},
  // (the alert names what is wrong; the card's amber metric says how much)
  {id: 'rtm', data: {type: 'port', name: 'Port of Rotterdam', country: 'NL', role: 'Port of entry', berthWaitDays: 3.1, alert: 'Congestion'}},
  {id: 'vnl', data: {type: 'dc', name: 'Venlo DC', country: 'NL', role: 'Distribution centre', coverDays: 6, targetDays: 10, safetyDays: 4}},
  {id: 'ber', data: {type: 'retail', name: 'Berlin stores', country: 'DE', role: 'Retail cluster', coverDays: 3, targetDays: 7, safetyDays: 4, count: 38}}
];
export const links = [
  ['szx', 'rtm', {mode: 'sea', transitDays: 30, volume: 120, unit: 'TEU/wk', status: 'on time', shipment: {ref: 'MSKU 4471', progress: 0.25, eta: '18 Mar', lateDays: 0}}],
  ['szx', 'vnl', {mode: 'air', transitDays: 3, volume: 4, unit: 't/wk', status: 'on time'}],
  ['rtm', 'vnl', {mode: 'rail', transitDays: 2, volume: 80, unit: 'TEU/wk', status: 'at risk', shipment: {ref: 'TX 2290', progress: 0.7, eta: '12 Mar', lateDays: 3}}],
  ['vnl', 'ber', {mode: 'road', transitDays: 1, volume: 180, unit: 'pal/wk', status: 'on time'}],
  ['ber', 'vnl', {mode: 'road', transitDays: 2, volume: 12, unit: 'pal/wk', status: 'on time', returns: true}]
];

// The mockup's pixels, 8 to a scene unit
const S = 8;
const u = v => v / S;
const BG = '#0e1822';
const INK = '#e8eef4';
const MUTED = '#8ea3b6';
const MONO = 'ui-monospace, Menlo, monospace';
const TYPES = {supplier: '#8a6cf0', port: '#2f9fc4', dc: '#2fa57a', retail: '#d0619f'};

const icon = (box, width, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-box} ${-box} ${2 * box} ${2 * box}" fill="none" stroke="#000" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"><path d="${body}"/></svg>`;
const FACILITIES = {
  supplier: icon(18, 2, 'M-16,14 V-2 L-8,-8 V-2 L0,-8 V-2 L8,-8 V-2 H9 V-15 H15 V14 Z M-11,6 H-6 M-1,6 H4'),
  port: icon(18, 2, 'M0,-11 m-3.5,0 a3.5,3.5 0 1,0 7,0 a3.5,3.5 0 1,0 -7,0 M0,-7.5 V14 M-8,-3 H8 M-14,3 Q-13,14 0,14 Q13,14 14,3 M-14,3 L-16,6 M14,3 L16,6'),
  dc: icon(18, 2, 'M-16,14 V-4 L0,-14 L16,-4 V14 Z M-8,14 V1 H8 V14 M-8,5.5 H8 M-8,9.5 H8'),
  retail: icon(18, 2, 'M-16,-12 H16 V-5 Q12,-1 8,-5 Q4,-1 0,-5 Q-4,-1 -8,-5 Q-12,-1 -16,-5 Z M-14,-3 V14 H14 V-3 M-4,14 V5 H4 V14')
};
const MODES = {
  sea: icon(11, 1.6, 'M-8,1 H8 L5,6 H-5 Z M-4,1 V-5 H3 V1 M0,-5 V-8'),
  air: icon(11, 1.6, 'M0,-8 V8 M-8,1.5 L0,-2.5 L8,1.5 M-3.5,7.5 L0,5.5 L3.5,7.5'),
  rail: icon(11, 1.6, 'M-5,-9 H5 Q7,-9 7,-7 V4 Q7,6 5,6 H-5 Q-7,6 -7,4 V-7 Q-7,-9 -5,-9 Z M-7,-3 H7 M-3.5,2 h0.1 M3.4,2 h0.1 M-4,6 L-6.5,10 M4,6 L6.5,10'),
  road: icon(11, 1.6, 'M-9,-5 H2 V5 H-9 Z M2,-1 H6 L9,2 V5 H2 M-5,7.5 m-1.8,0 a1.8,1.8 0 1,0 3.6,0 a1.8,1.8 0 1,0 -3.6,0 M5,7.5 m-1.8,0 a1.8,1.8 0 1,0 3.6,0 a1.8,1.8 0 1,0 -3.6,0')
};

// A shape that holds a text, or hangs off one (a chip, a flag, a badge, a leader, a stem), drops
// out with that text instead of staying as an empty box: the marks module fades a text between 5
// and 7 px of font size, and a shape by its longer side, so the shape takes those thresholds at
// the zoom the text reaches them. `length` is the shape's longer side, `size` the text's font
// size, both in scene units
const TEXT_FADE = [5, 7];
const fadesWith = (length, size) => ({minPixels: TEXT_FADE.map(px => px * length / size)});

// Places a mark's left edge `left` px in from the card's left, and its baseline `down` px under the card's top
function place(mark, card, left, down) {
  pin(mark, card, 'inside-left', {axis: 'x', gap: u(left)});
  pin(mark, card, [0, 1], {axis: 'y', anchor: 'baseline', offset: [0, -u(down)]});
}

export function look(node) {
  let d = node.data;
  let card = shape('box', {size: [u(232), u(80)], corner: u(10), color: '#16232f', name: 'card',
    stroke: d.alert ? {width: u(2), color: '#f2a33a'} : {width: u(1.2), color: '#2b3d4f'}});
  let tile = shape('box', {size: u(52), corner: u(9), color: TYPES[d.type], name: 'tile'});
  pin(tile, card, 'inside-left', {gap: u(12)});
  pin(picture(FACILITIES[d.type], {size: u(36), color: '#ffffff', name: d.type}), tile);
  place(text(d.name, {size: u(14.5), weight: 650, color: INK}), card, 78, 29);
  place(text(`${d.role} · ${d.country}`, {size: u(11.5), color: MUTED}), card, 78, 46);

  if (d.coverDays !== undefined) {
    let color = d.coverDays >= d.targetDays ? '#3cc68a' : d.coverDays >= d.safetyDays ? '#f2a33a' : '#ff5d5d';
    let days = Array.from({length: 15}, (_, i) => shape('box', {size: [u(6), u(9)], corner: u(1), color: i < d.coverDays ? color : '#25384a', name: 'day ' + (i + 1)}));
    let meter = stack('right', days, {gap: u(2)});
    pin(meter, card, [0, 1], {anchor: [0, 1], offset: [u(78), -u(55)]});
    pin(shape('rect', {size: [u(1.6), u(15)], color: INK, name: 'target'}), days[d.targetDays - 1], 'right', {gap: u(0.2)});
    stack('right', [meter, text(`${d.coverDays}d`, {size: u(12), weight: 700, font: MONO, color})], {gap: u(8), align: 'baseline'});
  } else if (d.berthWaitDays !== undefined) {
    place(text(`berth wait ${d.berthWaitDays} d`, {size: u(12), weight: 700, font: MONO, color: d.alert ? '#f2a33a' : MUTED}), card, 78, 65);
  }

  if (d.count) {
    let font = {size: u(11), weight: 800, font: MONO};
    let size = Math.max(u(26.5), textSize(String(d.count), font)[0]);
    let badge = around(shape('disc', {size: u(26.5), color: INK, stroke: {width: u(2.5), color: BG}, name: 'count', ...fadesWith(size, font.size)}),
      text(String(d.count), {...font, color: BG}));
    pin(badge, tile, [1, 1]);
  }
  if (d.alert) {
    // (the amber outline of the card stays at any zoom, so the alert still shows when the chip is gone)
    let font = {size: u(11.5), weight: 700};
    let width = u(13 + 7 + 2 * 9) + textSize(d.alert, font)[0];
    let warning = stack('right', [shape('triangle', {size: [u(13), u(11)], color: BG, name: 'warning', ...fadesWith(u(13), font.size)}),
      text(d.alert, {...font, color: BG})], {gap: u(7)});
    let chip = around(shape('pill', {size: [0, u(22)], color: '#f2a33a', name: 'alert', ...fadesWith(width, font.size)}), warning, [u(9), 0]);
    let stem = shape('rect', {size: [u(2), u(8)], color: '#f2a33a', name: 'stem', ...fadesWith(u(8), font.size)});
    pin(stem, card, [0, 1], {anchor: 'bottom', offset: [u(30), 0]});
    pin(chip, card, 'inside-left', {axis: 'x', gap: u(12)});
    pin(chip, stem, 'top', {axis: 'y'});
  }
  return card;
}

const STATUS = {'on time': '#4fb3d9', 'at risk': '#f2a33a', disrupted: '#ff5d5d'};
const laneColor = d => (d.returns ? MUTED : STATUS[d.status]);
const PALLETS = {'TEU/wk': 10, 't/wk': 2, 'pal/wk': 1};
const laneWidth = d => (d.returns ? 1.6 : Math.min(7, Math.max(1.5, 1.2 + Math.sqrt(d.volume * PALLETS[d.unit]) / 6)));
// Every lane bows to its left, so two lanes between the same pair bow apart
const BOW = 0.2;
const hex = color => parseInt(color.slice(1) + 'ff', 16) >>> 0;
const widest = lines => Math.max(...lines.map(([value, options]) => textSize(value, options)[0]));

export function linkLook(link) {
  let d = link.data;
  let lane = laneColor(d);
  let items = [];
  let dot = Math.max(3.2, 0.75 * laneWidth(d));
  items.push({mark: shape('disc', {size: u(2 * dot + 1.5), color: lane, stroke: {width: u(1.5), color: BG}, name: 'dock'}), at: 0});

  // The mode badge in the middle, slid along when a shipment is there; the transit label beside it, on the outer side of the bow
  let ship = d.shipment;
  let at = ship && Math.abs(ship.progress - 0.5) < 0.15 ? (ship.progress < 0.5 ? 0.65 : 0.35) : 0.5;
  items.push({mark: around(shape('disc', {size: u(28), color: BG, stroke: {width: u(2), color: lane}, name: 'mode'}), picture(MODES[d.mode], {size: u(22), color: lane})), at});
  let lines = [
    [`${d.transitDays} d`, {size: u(13), weight: 700, font: MONO, color: d.returns ? MUTED : INK}],
    [`${d.returns ? 'returns · ' : ''}${d.volume} ${d.unit}`, {size: u(11), color: MUTED}]
  ];
  let label = stack('down', lines.map(([value, options]) => text(value, options)), {align: 'start', gap: u(0.3)});
  items.push({mark: label, at, offset: [0, u(14 + 8) + widest(lines) / 2]});

  if (ship) {
    let late = ship.lateDays > 0;
    let edge = late ? '#ff5d5d' : lane;
    // The container on the lane, and the flag at the end of a level leader to its right. (A
    // leader across the lane to the inner side of the bow leaves the level flag apart from it
    // on a slanted lane: an offset moves a mark's middle, see the report)
    let box = shape('box', {size: [u(17.5), u(12.5)], corner: u(2.5), color: INK, stroke: {width: u(1.5), color: BG}, name: 'container'});
    pin(stack('right', [0, 1, 2].map(i => shape('rect', {size: [u(1.2), u(6)], color: BG, name: 'rib ' + i})), {gap: u(2.8)}), box);
    let font = {size: u(11), weight: 700, font: MONO};
    let value = late ? `${ship.ref} · +${ship.lateDays} d late` : `${ship.ref} · ETA ${ship.eta}`;
    let leader = shape('rect', {size: [u(24), u(1.2)], color: edge, name: 'leader', ...fadesWith(u(24), font.size)});
    pin(leader, box, 'right');
    let words = text(value, {...font, color: late ? '#ffffff' : INK});
    let flag = shape('box', {corner: u(4), color: late ? '#ff5d5d' : '#16232f', stroke: {width: u(1.2), color: edge}, name: 'flag', ...fadesWith(textSize(value, font)[0] + u(20), font.size)});
    pin(around(flag, words, [u(10), u(4.4)]), leader, 'right');
    items.push({mark: box, at: ship.progress});
  }
  return items;
}

export const options = {
  // Goods run from supplier to store; returns point back
  flow: {direction: 'right', link: link => (link.data.returns ? -1 : 1)},
  theme: 'dark',
  background: BG,
  linkColor: link => hex(laneColor(link.data)),
  linkArrow: 'to',
  springLength: 30,
  margin: 5,
  view: {
    linkWidth: link => ({scene: u(laneWidth(link.data))}),
    linkArrowSize: link => ({scene: u(8 + laneWidth(link.data))}),
    linkDash: link => (link.data.returns ? {scene: [u(2), u(5)]} : null),
    linkPath: [[0.5, BOW]]
  }
};
