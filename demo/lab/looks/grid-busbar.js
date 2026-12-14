// Power grid single-line diagram: busbars with breaker ports on both faces, a generator (a disc
// with a sine wave) and a transformer (two windings), each with its name, a reading and a bar.
// Lines to equipment outside the excerpt belong to the busbar: they fade out (in steps) and end
// with the far end's name. Scale: 1 px of the mockup = 0.05 unit.
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'wf_hollins', data: {kind: 'generator', name: 'WF-HOLLINS', source: 'Wind', output_mw: 84, capacity_mw: 120, nominal_kv: 132}},
  {id: 'nfd_132_a', data: {kind: 'busbar', name: 'NFD-132-A', nominal_kv: 132, voltage_kv: 133.8, pu: 1.01, energized: true, alarms: 0,
    ports: [
      {to: 'wf_hollins', side: 'top', breaker: 'closed'},
      {to: 'L-214 ASHBY', side: 'top', breaker: 'open', outside_excerpt: true},
      {to: 'L-219 KELSO', side: 'bottom', breaker: 'closed', outside_excerpt: true, flow_mw: 23},
      {to: 't2', side: 'bottom', breaker: 'closed'}
    ]}},
  {id: 't2', data: {kind: 'transformer', name: 'T2', hv_kv: 132, lv_kv: 33, rating_mva: 60, loading_pct: 78}},
  {id: 'nfd_33_b', data: {kind: 'busbar', name: 'NFD-33-B', nominal_kv: 33, voltage_kv: 33.4, pu: 1.01, energized: true, alarms: 1,
    ports: [
      {to: 't2', side: 'top', breaker: 'closed'},
      {to: 'F1 MILL RD', side: 'bottom', breaker: 'closed', outside_excerpt: true, flow_mw: 34},
      {to: 'F2 QUARRY', side: 'bottom', breaker: 'tripped', outside_excerpt: true, flow_mw: 0},
      {to: 'F3 STATION RD', side: 'bottom', breaker: 'closed', outside_excerpt: true, flow_mw: 27}
    ]}}
];
export const links = [['wf_hollins', 'nfd_132_a'], ['nfd_132_a', 't2'], ['t2', 'nfd_33_b']];
const linkKv = {'wf_hollins->nfd_132_a': 132, 'nfd_132_a->t2': 132, 't2->nfd_33_b': 33};

const px = 0.05;
const MONO = 'ui-monospace, Menlo, monospace';
const BG = '#0b1116', DEAD = '#4a5561', AMBER = '#ffb020', MUTED = '#8b98a5', WHITE = '#e6edf3';
const VOLTS = {400: '#ff5a5f', 275: '#c084fc', 132: '#3fa7ff', 33: '#36d399', 11: '#f5c542'};
const TINTS = {132: '#9fd2ff', 33: '#9cf0cc'};
const SPACING = 100;
const sine = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13 -10 26 20"><path d="M-12,0 C-9,-10 -4,-10 0,0 S9,10 12,0" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/></svg>';
const chevron = down => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5.4 -3.15 10.8 6.3"><path d="${down ? 'M-4.5,-2.25 L0,2.25 L4.5,-2.25' : 'M-4.5,2.25 L0,-2.25 L4.5,2.25'}" fill="none" stroke="#000" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`;

const mono = (value, size, weight, color) => text(value, {size: size * px, font: MONO, weight, color});
const alpha = share => Math.round(share * 255).toString(16).padStart(2, '0');

// Left-aligned with `above`, its baseline `drop` px under the baseline of `above`
function under(mark, above, drop) {
  pin(mark, above, 'inside-left', {axis: 'x'});
  pin(mark, above, 'baseline', {offset: [0, -drop * px], axis: 'y'});
}

// The name, a reading and a bar to the right of a symbol (the generator's and the transformer's)
function readout(symbol, gap, level, dy, name, detail, share, fill, percent) {
  let title = mono(name, 12, 700, WHITE);
  pin(title, symbol, 'right', {gap: gap * px, axis: 'x'});
  pin(title, level, 'center', {anchor: 'baseline', offset: [0, dy * px], axis: 'y'});
  let line = mono(detail, 9.5, 400, MUTED);
  under(line, title, 14);
  let track = shape('pill', {size: [80 * px, 4 * px], color: '#1e2a35'});
  pin(track, line, 'inside-left', {axis: 'x'});
  pin(track, line, 'baseline', {anchor: 'top', offset: [0, -6 * px], axis: 'y'});
  pin(shape('pill', {size: [80 * px * Math.min(share, 1), 4 * px], color: fill}), track, 'inside-left');
  if (percent) pin(mono(percent, 9.5, 700, fill), track, 'right', {gap: 6 * px});
}

function generator(d) {
  let color = VOLTS[d.nominal_kv];
  let disc = shape('disc', {size: 36 * px, color: BG, stroke: {width: 2 * px, color}});
  pin(picture(sine, {size: [26 * px, 20 * px], color}), disc, 'center');
  readout(disc, 10, disc, 4, d.name, `${d.source} · ${d.output_mw} / ${d.capacity_mw} MW`, d.output_mw / d.capacity_mw, color);
  return disc;
}

function transformer(d) {
  let hv = VOLTS[d.hv_kv];
  // A pill of the background's color under the windings hides the links that run to its middle
  let body = shape('pill', {size: [28 * px, 46 * px], color: BG});
  let upper = shape('disc', {size: 28 * px, color: 0, stroke: {width: 2 * px, color: hv}});
  pin(upper, body, 'inside-top');
  pin(shape('disc', {size: 28 * px, color: 0, stroke: {width: 2 * px, color: VOLTS[d.lv_kv]}}), body, 'inside-bottom');
  let load = d.loading_pct;
  let fill = load > 100 ? '#ff5a5f' : load >= 75 ? AMBER : hv;
  readout(body, 12, upper, -4, d.name, `${d.hv_kv}/${d.lv_kv} kV · ${d.rating_mva} MVA`, load / 100, fill, load + '%');
  return body;
}

// A port on a face of the bar, `x` px from its left end: a stub, the breaker, its tag; to
// equipment outside the excerpt, a line that fades out, the flow on it and the far end's name
function breakerPort(bar, length, port, x, color, kv) {
  let up = port.side === 'top';
  let stub = shape('rect', {size: [2 * px, 12 * px], color});
  pin(stub, bar, [x / length, up ? 1 : 0], {anchor: up ? 'bottom' : 'top'});
  let closed = port.breaker === 'closed', tripped = port.breaker === 'tripped';
  let breaker = shape('rect', closed ? {size: 10 * px, color}
    : {size: 10 * px, color: BG, stroke: {width: (tripped ? 1.8 : 1.6) * px, color: tripped ? AMBER : color}});
  pin(breaker, stub, up ? 'top' : 'bottom');
  if (!closed) {
    let tag = mono(tripped ? 'TRIP' : 'OPEN', 8.5, 700, tripped ? AMBER : MUTED);
    pin(tag, breaker, 'right', {gap: 5 * px, axis: 'x'});
    pin(tag, breaker, 'baseline', {offset: [0, 1.5 * px], axis: 'y'});
  }
  if (!port.outside_excerpt) return;
  // The line fades out over 50 px in eight steps (a shape has no gradient); behind an open
  // breaker it is dead
  let live = closed ? color : DEAD;
  let fade = [0, 1, 2, 3, 4, 5, 6, 7].map(i => shape('rect', {size: [2 * px, 6.25 * px], color: live + alpha(0.95 - 0.12 * i)}));
  stack(up ? 'up' : 'down', [breaker, ...fade]);
  if (closed && port.flow_mw > 0) {
    // The chevron halfway along, pointing away from the bar
    let flow = picture(chevron(!up), {size: [10.8 * px, 6.3 * px], color: TINTS[kv]});
    pin(flow, fade[3], [0.5, up ? 1 : 0]);
    pin(mono(port.flow_mw + ' MW', 9.5, 400, MUTED), flow, 'right', {gap: 4.5 * px});
  }
  pin(mono(port.to.replace(' ', ' · '), 10, 700, tripped ? '#5f6b77' : MUTED), fade[7], up ? 'top' : 'bottom', {gap: 6 * px});
}

function busbar(d) {
  let color = d.energized ? VOLTS[d.nominal_kv] : DEAD;
  let length = Math.max(120, 55 + SPACING * (d.ports.length - 1) + 60);
  let alarm = d.alarms > 0;
  let halo = shape('box', {size: [(length + 8) * px, 14 * px], corner: 3 * px, color: alarm ? AMBER + '1a' : color + '1f',
    stroke: alarm ? {width: px, color: AMBER + 'bf', dash: [4 * px, 3 * px]} : null});
  let bar = shape('box', {size: [length * px, 6 * px], corner: px, color});
  pin(bar, halo, 'center');
  let name = mono(d.name, 12, 700, WHITE);
  pin(name, bar, 'left', {gap: 15 * px, axis: 'x'});
  pin(name, bar, 'baseline', {axis: 'y'});
  let reading = mono(`${d.voltage_kv} kV · ${d.pu} pu`, 10, 400, color);
  pin(reading, name, 'inside-right', {axis: 'x'});
  pin(reading, name, 'baseline', {offset: [0, -14 * px], axis: 'y'});
  if (alarm) {
    let warning = shape('triangle', {size: [17 * px, 14.5 * px], color: AMBER});
    pin(warning, name, 'left', {gap: 8 * px});
    pin(mono('!', 10, 800, BG), warning, 'center', {offset: [0, -1.5 * px]});
  }
  d.ports.forEach((port, i) => breakerPort(bar, length, port, 55 + SPACING * i, color, d.nominal_kv));
  return halo;
}

const LOOKS = {generator, transformer, busbar};
export const look = node => LOOKS[node.data.kind](node.data);

export const options = {
  theme: 'dark',
  background: '#0b1116',
  linkArrow: false,
  springLength: 5,
  margin: 1,
  marks: {minPixels: 3, fullPixels: 4},
  view: {linkColor: link => (linkKv[link.fromId + '->' + link.toId] === 33 ? 0x36d399ff : 0x3fa7ffff), linkWidth: 2}
};
