// A Petri net: places with tokens (dice dots, or a count), immediate bars and timed boxes with
// a green halo when enabled, weighted arcs, an inhibitor arc with a circle head. Two arcs
// between the same pair bow apart. 1 scene unit = 4 px.
import {shape, text, around, stack, pin} from 'ngraph.forcelayout.view';

const u = px => px * 0.25;
const BG = '#fbfaf6';
const INK = '#23262b';
const RUST = '#b5452b';
const MONO = 'ui-monospace, Menlo, monospace';

export const nodes = [
  {id: 't_fill', data: {kind: 'transition', name: 'fill', timing: 'immediate', enabled: false}},
  {id: 'p_buffer', data: {kind: 'place', name: 'buffer', tokens: 4}},
  {id: 't_pack', data: {kind: 'transition', name: 'pack', timing: 'timed', rate: '0.5/s', enabled: true}},
  {id: 'p_boxes', data: {kind: 'place', name: 'boxes', tokens: 12}},
  {id: 'p_packer', data: {kind: 'place', name: 'packer idle', tokens: 1}}
];

export const links = [
  ['t_fill', 'p_buffer', {kind: 'normal', weight: 1}],
  ['p_buffer', 't_fill', {kind: 'inhibitor', weight: 4, blocking: true}],
  ['p_buffer', 't_pack', {kind: 'normal', weight: 2}],
  ['p_packer', 't_pack', {kind: 'normal', weight: 1}],
  ['t_pack', 'p_packer', {kind: 'normal', weight: 1}],
  ['t_pack', 'p_boxes', {kind: 'normal', weight: 1}]
];

// Dice patterns, px from the middle (y up)
const DICE = {
  1: [[0, 0]],
  2: [[-6, 0], [6, 0]],
  3: [[0, 6.5], [-6, -3.5], [6, -3.5]],
  4: [[-6, 6], [6, 6], [-6, -6], [6, -6]],
  5: [[-7.5, 7.5], [7.5, 7.5], [0, 0], [-7.5, -7.5], [7.5, -7.5]]
};

function place(d) {
  let circle = shape('disc', {size: u(64), color: '#ffffff', stroke: {width: u(2), color: INK}});
  if (DICE[d.tokens]) {
    for (let [x, y] of DICE[d.tokens]) pin(shape('disc', {size: u(11), color: INK}), circle, 'center', {offset: [u(x), u(y)]});
  } else if (d.tokens > 5) {
    pin(text(d.tokens, {size: u(24), weight: 700, font: 'Georgia, serif', color: INK}), circle, 'center');
  }
  // The name beside the circle on its right, centred on it: the spec's place for it when an arc
  // takes the upper right, where arcs from a transition above come in
  pin(text(d.name, {size: u(17), weight: 'italic 400', font: 'Georgia, serif', color: INK}), circle, 'right', {gap: u(6)});
  return circle;
}

function transition(d) {
  let timed = d.timing === 'timed';
  let color = d.enabled ? (timed ? '#1f7a4a' : INK) : '#a3a8b0';
  let body = timed
    ? shape('rect', {size: [u(22), u(64)], color: '#ffffff', stroke: {width: u(2.4), color}})
    : shape('rect', {size: [u(12), u(64)], color});
  let top = body;
  if (d.enabled) {
    top = shape('box', {size: [u(timed ? 40 : 30), u(82)], corner: u(8), color: '#2f9e6229', layer: -1});
    pin(top, body, 'center');
  }
  let lines = [text(d.name, {size: u(14), weight: 700, font: MONO, color: d.enabled ? '#1f7a4a' : '#6b7079'})];
  if (d.rate) lines.push(text(`λ = ${d.rate}`, {size: u(11.5), weight: 400, font: MONO, color: '#6b7079'}));
  pin(stack('down', lines), top, 'top', {gap: u(6)});
  transitionEnds(body);
  return body;
}

// Where arcs meet a transition: the middle of a long side or of the bottom end, not the top end,
// where the name and rate are (the arc takes the one nearest its place). Of a pair that bows
// apart, each takes its own side of that middle, 14 px out on a long side and 6 px on the end:
// the side it bows to, its left, which on a side is clockwise from the middle for the arc in
// and counterclockwise for the arc out. Clear ends of no size, at points of the body's box
// (shares of its width and height, y up)
function transitionEnds(body) {
  let along = u(14) / body.size[1], across = u(6) / body.size[0];
  let sides = [
    {middle: [0, 0.5], clockwise: [0, 0.5 + along]},
    {middle: [1, 0.5], clockwise: [1, 0.5 - along]},
    {middle: [0.5, 0], clockwise: [0.5 - across, 0]}
  ];
  for (let {middle, clockwise} of sides) {
    let counter = [2 * middle[0] - clockwise[0], 2 * middle[1] - clockwise[1]];
    [['arc', middle], ['arc in', clockwise], ['arc out', counter]].forEach(([end, point]) => pin(shape('rect', {size: 0, color: 0, end}), body, point));
  }
}

export function look(node) {
  return node.data.kind === 'place' ? place(node.data) : transition(node.data);
}

// Arcs: two between the same pair bow apart (each to its own left)
const paired = link => links.some(([from, to]) => from === link.toId && to === link.fromId);
const kindOf = id => nodes.find(node => node.id === id).data.kind;
const colorOf = link => (link.data.kind === 'inhibitor' && link.data.blocking ? RUST : INK);

export function linkLook(link) {
  let d = link.data;
  let color = colorOf(link);
  let marks = [];
  if (d.kind === 'inhibitor') {
    // A hollow circle that touches the transition
    let circle = shape('disc', {size: u(10), color: BG, stroke: {width: u(1.8), color}});
    marks.push({mark: circle, at: 1, clear: true, turn: true});
  }
  if (d.weight !== 1) {
    // The weight, upright, 4 px off the arc to its left (the outer side of a bow, and above a
    // straight arc that runs left to right), a little toward its place: an arc joins a place and
    // a transition, and the transition has its name and rate stacked over it
    let fromPlace = kindOf(link.fromId) === 'place';
    marks.push({mark: text(d.weight, {size: u(13), weight: 600, color}), at: fromPlace ? 0.35 : 0.65, offset: [0, u(4)], clear: true});
  }
  return marks;
}

export const options = {
  // Tokens run left to right. A place with arcs both ways to one transition is a side condition
  // (the packer's loop), and an inhibitor arc is control, not flow: neither takes a direction
  flow: {direction: 'right', link: link => (link.data.kind === 'inhibitor' || links.some(([from, to, data]) => from === link.toId && to === link.fromId && data.kind === 'normal') ? 0 : 1)},
  theme: 'light',
  background: BG,
  linkColor: link => (colorOf(link) === RUST ? 0xb5452bff : 0x23262bff),
  linkArrow: link => (link.data.kind === 'inhibitor' ? 'none' : 'to'),
  springLength: 28,
  view: {
    linkWidth: link => ({scene: u(link.data.kind === 'inhibitor' ? 1.8 : 1.6)}),
    linkArrowSize: {scene: u(10)},
    linkPath: link => (paired(link) ? [[0.5, 0.14]] : null),
    // (a place's end is its circle, aimed at its middle; a transition's, one of its ends above)
    linkEnd: (link, side) => {
      let id = side === 'from' ? link.fromId : link.toId;
      if (kindOf(id) !== 'transition') return null;
      return paired(link) ? (side === 'to' ? 'arc in' : 'arc out') : 'arc';
    }
  }
};
