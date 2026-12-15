// Power grid single-line diagram: busbars with breaker ports, a generator and a transformer.
// One design pixel is 0.1 scene units.
import {shape, text, picture, around, stack, pin, textSize} from 'ngraph.forcelayout.view';

const S = 0.1;
const u = px => px * S;
const BG = '#0b1116';
const MONO = 'monospace';
const VOLT = {400: '#ff5a5f', 275: '#c084fc', 132: '#3fa7ff', 33: '#36d399', 11: '#f5c542'};
const DEAD = '#4a5561';
const AMBER = '#ffb020';

export const nodes = [
  {id: 'wf_hollins', data: {kind: 'generator', name: 'WF-HOLLINS', source: 'Wind', output_mw: 84, capacity_mw: 120, nominal_kv: 132}},
  {id: 'nfd_132_a', data: {kind: 'busbar', name: 'NFD-132-A', nominal_kv: 132, voltage_kv: 133.8, pu: 1.01, energized: true, alarms: 0, ports: [
    {to: 'wf_hollins', side: 'top', breaker: 'closed'},
    {to: 'L-214 ASHBY', side: 'top', breaker: 'open', outside_excerpt: true},
    {to: 'L-219 KELSO', side: 'bottom', breaker: 'closed', outside_excerpt: true, flow_mw: 23},
    {to: 't2', side: 'bottom', breaker: 'closed'}
  ]}},
  {id: 't2', data: {kind: 'transformer', name: 'T2', hv_kv: 132, lv_kv: 33, rating_mva: 60, loading_pct: 78}},
  {id: 'nfd_33_b', data: {kind: 'busbar', name: 'NFD-33-B', nominal_kv: 33, voltage_kv: 33.4, pu: 1.01, energized: true, alarms: 1, ports: [
    {to: 't2', side: 'top', breaker: 'closed'},
    {to: 'F1 MILL RD', side: 'bottom', breaker: 'closed', outside_excerpt: true, flow_mw: 34},
    {to: 'F2 QUARRY', side: 'bottom', breaker: 'tripped', outside_excerpt: true, flow_mw: 0},
    {to: 'F3 STATION RD', side: 'bottom', breaker: 'closed', outside_excerpt: true, flow_mw: 27}
  ]}}
];
export const links = [
  ['wf_hollins', 'nfd_132_a', {flow_mw: 84, kv: 132}],
  ['nfd_132_a', 't2', {flow_mw: 61, kv: 132}],
  ['t2', 'nfd_33_b', {flow_mw: 61, kv: 33}]
];
const byId = Object.fromEntries(nodes.map(n => [n.id, n]));

// A colour halfway to white: the chevrons' tint
function lighter(hex) {
  let mix = i => Math.round((parseInt(hex.slice(i, i + 2), 16) + 255) / 2).toString(16).padStart(2, '0');
  return '#' + mix(1) + mix(3) + mix(5);
}
// A chevron 9 px wide, its point toward +x (turned with a link), 'down' or 'up'
function chevron(color, way = 'right') {
  let path = {right: 'M0.9,0.9 L5.4,5.4 L0.9,9.9', down: 'M0.9,0.9 L5.4,5.4 L9.9,0.9', up: 'M0.9,5.4 L5.4,0.9 L9.9,5.4'}[way];
  let [w, h] = way === 'right' ? [6.3, 10.8] : [10.8, 6.3];
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><path d="${path}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return picture(svg, {size: [u(w), u(h)]});
}
const sine = color => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13 -11 26 22"><path d="M-12,0 C-9,-10 -4,-10 0,0 S9,10 12,0" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/></svg>`;

// `mark`'s left edge under `above`'s, its baseline `drop` scene units under `above`'s
function under(mark, above, drop) {
  pin(mark, above, 'inside-left', {axis: 'x'});
  pin(mark, above, 'baseline', {axis: 'y', anchor: 'baseline', offset: [0, -drop]});
  return mark;
}

// A name, its ratings one to a line and a level bar right of a symbol: the generator's and the
// transformer's
function readout(symbol, gap, baseline, title, lines, share, fill, percent) {
  let name = text(title, {size: u(12), font: MONO, weight: 700, color: '#e6edf3'});
  pin(name, symbol, 'right', {axis: 'x', gap});
  pin(name, symbol, 'center', {axis: 'y', anchor: 'baseline', offset: [0, baseline]});
  let last = name;
  lines.forEach((line, i) => { last = under(text(line, {size: u(9.5), font: MONO, weight: 400, color: '#8b98a5'}), last, u(i ? 12 : 14)); });
  let track = shape('box', {size: [u(80), u(4)], corner: u(2), color: '#1e2a35'});
  pin(track, last, 'inside-left', {axis: 'x'});
  pin(track, last, 'baseline', {axis: 'y', anchor: 'top', offset: [0, -u(6)]});
  pin(shape('box', {size: [u(80) * Math.min(share, 1), u(4)], corner: u(2), color: fill}), track, 'inside-left');
  if (percent) pin(text(percent, {size: u(9.5), font: MONO, weight: 700, color: fill}), track, 'right', {gap: u(6)});
}

// A point where a line meets a symbol: a clear end of no size, at a point of its outline
const terminal = (name, symbol, where) => pin(shape('rect', {size: 0, color: 0, end: name}), symbol, where);

// (The sine and the name say it is a wind farm.) Its line leaves from the top or the bottom
function generator(d) {
  let color = VOLT[d.nominal_kv];
  let disc = shape('disc', {size: u(38), color: BG, stroke: {width: u(2), color}});
  pin(picture(sine(color), {size: [u(26), u(22)]}), disc, 'center');
  readout(disc, u(9), u(4), d.name, [`${d.output_mw} / ${d.capacity_mw} MW`], d.output_mw / d.capacity_mw, color);
  terminal('line', disc, [0.5, 1]);
  terminal('line', disc, [0.5, 0]);
  return disc;
}

// Two windings; the high voltage line meets the top of the upper one, the low voltage line the
// bottom of the lower one
function transformer(d) {
  let hv = shape('disc', {size: u(30), color: 0, stroke: {width: u(2), color: VOLT[d.hv_kv]}});
  let lv = shape('disc', {size: u(30), color: 0, stroke: {width: u(2), color: VOLT[d.lv_kv]}});
  pin(lv, hv, 'center', {offset: [0, -u(18)]});
  let port = around(shape('rect', {color: 0}), [hv, lv]);
  terminal('hv', hv, [0.5, 1]);
  terminal('lv', lv, [0.5, 0]);
  let load = d.loading_pct;
  let fill = load < 75 ? VOLT[d.hv_kv] : load <= 100 ? AMBER : VOLT[400];
  readout(hv, u(11), -u(4), d.name, [`${d.hv_kv}/${d.lv_kv} kV`, `${d.rating_mva} MVA`], load / 100, fill, `${load}%`);
  return port;
}

const SPACING = 90;   // design pixels between ports
const FADE = 55;      // how long a line to equipment outside the excerpt is before it fades out

function busbar(d) {
  let color = d.energized ? VOLT[d.nominal_kv] : DEAD;
  // Where each port is along the bar (design pixels): SPACING apart, or more where the names of
  // two neighbours on the same face would touch
  let xs = [55];
  for (let i = 1; i < d.ports.length; ++i) {
    let [a, b] = [d.ports[i - 1], d.ports[i]];
    let room = a.side === b.side ? (farName(a) + farName(b)) / 2 + 16 : 0;
    xs.push(xs[i - 1] + Math.max(SPACING, room));
  }
  let length = Math.max(120, xs[xs.length - 1] + 60);
  let bar = shape('rect', {size: [u(length), u(6)], corner: u(1), color});
  let alarm = d.alarms > 0;
  let halo = shape('box', {
    size: [u(length + 8), u(14)], corner: u(3), layer: -1,
    color: alarm ? AMBER + '1a' : color + '1f',
    stroke: alarm ? {width: u(1), color: AMBER + 'bf', dash: [u(4), u(3)]} : null
  });
  pin(halo, bar, 'center');

  let name = text(d.name, {size: u(12), font: MONO, weight: 700, color: '#e6edf3'});
  pin(name, bar, 'left', {axis: 'x', gap: u(15)});
  pin(name, bar, 'center', {axis: 'y', anchor: 'baseline', offset: [0, -u(3)]});
  // The voltage and its per-unit value, one to a line under the name
  let reading = stack('down', [`${d.voltage_kv} kV`, `${d.pu.toFixed(2)} pu`].map(value => text(value, {size: u(10), font: MONO, weight: 400, color})), {align: 'end', gap: -u(2)});
  pin(reading, name, 'inside-right', {axis: 'x'});
  pin(reading, name, 'baseline', {axis: 'y', anchor: 'baseline', offset: [0, -u(14)]});
  if (alarm) {
    let warning = shape('triangle', {size: [u(17), u(14.5)], color: AMBER});
    pin(shape('rect', {size: [u(1.7), u(4.8)], color: BG}), warning, 'center', {offset: [0, u(0.2)]});
    pin(shape('disc', {size: u(1.9), color: BG}), warning, 'center', {offset: [0, -u(4.85)]});
    pin(warning, name, 'left', {axis: 'x', gap: u(8)});
    pin(warning, name, 'baseline', {axis: 'y', anchor: 'center', offset: [0, u(5)]});
  }

  d.ports.forEach((port, i) => {
    let up = port.side === 'top';
    let along = xs[i] / length;
    let stub = shape('rect', {size: [u(2), u(12)], color});
    pin(stub, bar, [along, up ? 1 : 0], {anchor: up ? 'bottom' : 'top'});
    let shut = port.breaker === 'closed';
    let breaker = shape('rect', {
      size: u(10), color: shut ? color : BG,
      stroke: shut ? null : {width: u(port.breaker === 'open' ? 1.6 : 1.8), color: port.breaker === 'open' ? color : AMBER},
      end: port.outside_excerpt ? null : port.to
    });
    pin(breaker, stub, up ? 'top' : 'bottom');
    if (!shut) {
      let tag = text(port.breaker === 'open' ? 'OPEN' : 'TRIP', {size: u(8.5), font: MONO, weight: 700, color: port.breaker === 'open' ? '#8b98a5' : AMBER});
      pin(tag, breaker, 'right', {axis: 'x', gap: u(5)});
      pin(tag, breaker, [0.5, 0], {axis: 'y', anchor: 'baseline', offset: [0, u(1.5)]});
    }
    if (port.outside_excerpt) outside(port, breaker, up, shut && d.energized ? color : DEAD);
  });
  return bar;
}

const NAME = {size: u(10), font: MONO, weight: 700};
const nameOf = port => port.to;
// How wide the far end's name of a port is, in design pixels (0: the port's link is in the graph)
const farName = port => (port.outside_excerpt ? textSize(nameOf(port), NAME)[0] / S : 0);

// A line to equipment outside the excerpt: it fades out (in steps: a shape has one colour),
// with the flow on it and the far end's name past it
function outside(port, breaker, up, color) {
  let steps = 8;
  let pieces = Array.from({length: steps}, (_, i) => shape('rect', {
    size: [u(2), u(FADE / steps)],
    color: color + Math.round(255 * (1 - (i + 0.5) / steps)).toString(16).padStart(2, '0')
  }));
  let line = stack(up ? 'up' : 'down', pieces);
  pin(line, breaker, up ? 'top' : 'bottom');
  let dead = port.breaker === 'tripped';
  let label = text(nameOf(port), {...NAME, color: dead ? '#5f6b77' : '#8b98a5'});
  pin(label, line, up ? 'top' : 'bottom', {gap: u(up ? 3 : 10)});
  if (port.flow_mw > 0) {
    let mark = chevron(lighter(color), up ? 'up' : 'down');
    pin(mark, line, up ? 'inside-bottom' : 'inside-top', {gap: u(22)});
    let mw = text(`${port.flow_mw} MW`, {size: u(9.5), font: MONO, weight: 400, color: '#8b98a5'});
    pin(mw, mark, 'right', {gap: u(4.5)});
  }
}

export function look(node) {
  let d = node.data;
  if (d.kind === 'generator') return generator(d);
  if (d.kind === 'transformer') return transformer(d);
  return busbar(d);
}

// The flow: a chevron on the middle of the line, toward where the power goes, and the MW
// reading beside it
export function linkLook(link) {
  let d = link.data;
  let mw = `${d.flow_mw} MW`;
  let width = textSize(mw, {size: u(9.5), font: MONO})[0];
  return [
    {mark: chevron(lighter(VOLT[d.kv])), at: 0.5, turn: true},
    {mark: text(mw, {size: u(9.5), font: MONO, weight: 400, color: '#8b98a5'}), at: 0.5, offset: [0, u(9) + width / 2]}
  ];
}

const rgba = hex => parseInt(hex.slice(1) + 'ff', 16) >>> 0;

export const options = {
  // Power flows down the diagram: generation, the bus, the transformer, the lower voltage
  flow: 'down',
  theme: 'dark',
  background: BG,
  linkArrow: 'none',
  linkColor: link => rgba(VOLT[link.data.kv]),
  springLength: 8,
  view: {
    linkWidth: {scene: u(2)},
    // Lines run in vertical and horizontal pieces with square corners, as a single-line
    // diagram draws them
    linkPath: 'elbow',
    linkCorner: 0,
    // At a busbar a link ends at its breaker (named by the other node), at a transformer at the
    // terminal of its voltage, at a generator at its terminal
    linkEnd: (link, side) => {
      let d = byId[side === 'from' ? link.fromId : link.toId].data;
      if (d.kind === 'busbar') return side === 'from' ? link.toId : link.fromId;
      if (d.kind === 'transformer') return link.data.kv === d.hv_kv ? 'hv' : 'lv';
      return 'line';
    }
  }
};
