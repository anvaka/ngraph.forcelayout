// Service health node: a pictogram in a disc, a CPU arc on a track around it, an alert badge on
// the ring, the host and its metrics under it (infra-monitor-ring)
import {shape, text, picture, around, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'lb-edge-01', data: {host: 'lb-edge-01', kind: 'load-balancer', cpu: 0.34, p95: '12 ms', alerts: 0, health: 'ok'}},
  {id: 'api-gw-02', data: {host: 'api-gw-02', kind: 'gateway', cpu: 0.78, p95: '88 ms', alerts: 1, health: 'warning'}},
  {id: 'orders-svc', data: {host: 'orders-svc', kind: 'service', cpu: 0.96, p95: '1.2 s', alerts: 3, health: 'critical'}},
  {id: 'pg-primary', data: {host: 'pg-primary', kind: 'database', cpu: 0.52, p95: '6 ms', alerts: 0, health: 'ok'}}
];
export const links = [['lb-edge-01', 'api-gw-02'], ['api-gw-02', 'orders-svc'], ['api-gw-02', 'pg-primary'], ['orders-svc', 'pg-primary']];
const linkData = {
  'lb-edge-01->api-gw-02': {rps: 2400, errorRate: 0.002},
  'api-gw-02->orders-svc': {rps: 1100, errorRate: 0.041},
  'api-gw-02->pg-primary': {rps: 300, errorRate: 0.0},
  'orders-svc->pg-primary': {rps: 900, errorRate: 0.001}
};

const BACKGROUND = '#0e141b';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const HEALTH = {ok: '#3fb950', warning: '#d29922', critical: '#f85149'};
// Scene units per pixel of the design: the CPU ring (71 px) is about 18 units across
const px = value => value * 0.25;

// Line pictograms, drawn in black and given their color by the picture mark
const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 24 24" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const ICONS = {
  'load-balancer': svg('<path d="M0,-5 V-1 M0,-1 L-8,5 M0,-1 V5 M0,-1 L8,5"/><g fill="#000" stroke="none"><circle cy="-8" r="3.2"/><circle cx="-8" cy="7.5" r="2.6"/><circle cy="7.5" r="2.6"/><circle cx="8" cy="7.5" r="2.6"/></g>'),
  gateway: svg('<path d="M-9,-9 V9 M9,-9 V9 M-5,0 H5 M2,-3.5 L5.5,0 L2,3.5"/>'),
  service: svg('<path d="M0,-10 L10,-5 L0,0 L-10,-5 Z"/><path d="M-10,-0.5 L0,4.5 L10,-0.5"/><path d="M-10,4 L0,9 L10,4"/>'),
  database: svg('<ellipse cy="-7" rx="9" ry="3.5"/><path d="M-9,-7 V7 A9,3.5 0 0 0 9,7 V-7 M-9,0 A9,3.5 0 0 0 9,0"/>')
};

// A ring of radius r (the middle of its line) and `width`, drawn as a clear disc's stroke
const ring = (r, width, color, sweep) => shape('disc', {size: px(2 * r + width), color: 0, stroke: {width: px(width), color}, sweep});

export function look(node) {
  let {host, kind, cpu, p95, alerts, health} = node.data;
  let critical = health === 'critical';
  let hue = HEALTH[health];
  // The port is clear: links end just outside the CPU ring (outside the halo when critical)
  let port = shape('disc', {size: px(critical ? 94 : 80), color: 0, name: 'port'});
  let center = mark => pin(mark, port, 'center');
  if (critical) {
    center(shape('disc', {size: px(92), color: '#f851491a', name: 'halo'}));
    center(ring(41, 1.5, '#f8514973'));
  }
  let track = center(ring(33, 5, critical ? '#3a1f22' : '#223142'));
  // The CPU arc, clockwise from twelve, with round caps: a dot at each end
  let sweep = 360 * cpu;
  center(ring(33, 5, hue, [0, sweep]));
  for (let angle of [0, sweep]) {
    let a = angle * Math.PI / 180;
    pin(shape('disc', {size: px(5), color: hue}), port, 'center', {offset: [px(33 * Math.sin(a)), px(33 * Math.cos(a))]});
  }
  let core = shape('disc', {size: px(53), color: critical ? '#2b1a1d' : '#18232f', stroke: {width: px(1), color: critical ? '#5c2b2a' : '#2b3a4a'}});
  center(around(core, picture(ICONS[kind], {size: px(24), color: critical ? '#ffd7d4' : '#cfd8e3'})));
  if (alerts > 0) {
    let number = text(alerts, {size: px(11), weight: 700, color: critical ? '#ffffff' : '#0e141b'});
    let badge = around(shape('disc', {size: px(20), color: hue, stroke: {width: px(2), color: BACKGROUND}}), number);
    pin(badge, track, 'top-right', {gap: px(-1.1)});
  }
  // Two lines under it, by their baselines
  let name = text(host, {size: px(12), font: MONO, weight: 600, color: '#e6edf3'});
  pin(name, port, 'center', {anchor: 'baseline', offset: [0, -px(critical ? 58 : 54)]});
  let metrics = text(`p95 ${p95} · ${Math.round(cpu * 100)}% CPU`, {size: px(10.5), weight: 400, color: critical ? '#ff7b72' : '#8b98a9'});
  pin(metrics, name, 'baseline', {offset: [0, -px(15)]});
  return port;
}

export const options = {
  theme: 'dark',
  background: BACKGROUND,
  linkColor: link => (linkData[`${link.fromId}->${link.toId}`].errorRate > 0.01 ? 0x8a3a38ff : 0x3b5068ff),
  linkArrow: true,
  springLength: 30,
  margin: 4,
  view: {linkWidth: 2.5}
};
