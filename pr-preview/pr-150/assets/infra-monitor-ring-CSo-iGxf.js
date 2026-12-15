// Service health node: a pictogram in a disc, a CPU arc on a track around it, an alert badge on
// the ring, a red halo when critical, the host and a metrics line under it. Links carry their
// traffic as width and a pill label, and turn red when they error.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'lb-edge-01', data: {host: 'lb-edge-01', kind: 'load-balancer', cpu: 0.34, p95: '12 ms', alerts: 0, health: 'ok'}},
  {id: 'api-gw-02', data: {host: 'api-gw-02', kind: 'gateway', cpu: 0.78, p95: '88 ms', alerts: 1, health: 'warning'}},
  {id: 'orders-svc', data: {host: 'orders-svc', kind: 'service', cpu: 0.96, p95: '1.2 s', alerts: 3, health: 'critical'}},
  {id: 'pg-primary', data: {host: 'pg-primary', kind: 'database', cpu: 0.52, p95: '6 ms', alerts: 0, health: 'ok'}}
];
export const links = [
  ['lb-edge-01', 'api-gw-02', {rps: 2400, errorRate: 0.002}],
  ['api-gw-02', 'orders-svc', {rps: 1100, errorRate: 0.041}],
  ['api-gw-02', 'pg-primary', {rps: 300, errorRate: 0.0}],
  ['orders-svc', 'pg-primary', {rps: 900, errorRate: 0.001}]
];

// The mockup's pixels, 4 to a scene unit
const S = 4;
const u = v => v / S;
const BG = '#0e141b';
const SANS = 'system-ui, sans-serif';
const MONO = 'ui-monospace, monospace';
const HEALTH = {ok: '#3fb950', warning: '#d29922', critical: '#f85149'};

// Line pictograms in a 22 x 22 box around the middle (drawn in one color by the picture mark)
const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11 -11 22 22" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const ICONS = {
  'load-balancer': svg('<path d="M0,-5 V-1 M0,-1 L-8,5 M0,-1 V5 M0,-1 L8,5"/><g fill="#000" stroke="none"><circle cx="0" cy="-8" r="3.2"/><circle cx="-8" cy="7.5" r="2.6"/><circle cx="0" cy="7.5" r="2.6"/><circle cx="8" cy="7.5" r="2.6"/></g>'),
  gateway: svg('<path d="M-9,-9 V9 M9,-9 V9 M-5,0 H5 M2,-3.5 L5.5,0 L2,3.5"/>'),
  service: svg('<path d="M0,-10 L10,-5 L0,0 L-10,-5 Z"/><path d="M-10,-0.5 L0,4.5 L10,-0.5"/><path d="M-10,4 L0,9 L10,4"/>'),
  database: svg('<ellipse cx="0" cy="-7" rx="9" ry="3.5"/><path d="M-9,-7 V7 A9,3.5 0 0 0 9,7 V-7 M-9,0 A9,3.5 0 0 0 9,0"/>')
};

export function look(node) {
  let d = node.data;
  let critical = d.health === 'critical';
  let health = HEALTH[d.health];
  // A clear port: links stop just outside the CPU ring, or outside the halo of a critical node
  let port = shape('disc', {size: u(critical ? 94 : 80), color: 0, name: 'port'});
  if (critical) {
    pin(shape('disc', {size: u(92), color: '#f851491a', name: 'glow'}), port);
    pin(shape('disc', {size: u(83.5), color: 0, stroke: {width: u(1.5), color: '#f8514973'}, name: 'halo ring'}), port);
  }
  pin(shape('disc', {size: u(71), color: 0, stroke: {width: u(5), color: critical ? '#3a1f22' : '#223142'}, name: 'track'}), port);
  pin(shape('disc', {size: u(71), color: 0, stroke: {width: u(5), color: health}, sweep: [0, 360 * d.cpu], name: 'cpu'}), port);
  let core = shape('disc', {size: u(53), color: critical ? '#2b1a1d' : '#18232f', stroke: {width: u(1), color: critical ? '#5c2b2a' : '#2b3a4a'}, name: 'core'});
  pin(core, port);
  pin(picture(ICONS[d.kind], {size: u(22), color: critical ? '#ffd7d4' : '#cfd8e3'}), core);
  if (d.alerts > 0) {
    let badge = around(shape('disc', {size: u(22), color: health, stroke: {width: u(2), color: BG}, name: 'badge'}),
      text(String(d.alerts), {size: u(11), weight: 700, font: SANS, color: d.health === 'warning' ? BG : '#ffffff'}));
    pin(badge, port, 'center', {offset: [u(24), u(24)]});
  }
  // The host and its latency under the port, on a plate of the page's color: links run under
  // a node's other marks, so one that comes from below goes under the words, not through them.
  // (The arc already shows the CPU)
  let host = text(d.host, {size: u(12), weight: 600, font: MONO, color: '#e6edf3'});
  let metrics = text(`p95 ${d.p95}`, {size: u(10.5), font: SANS, color: critical ? '#ff7b72' : '#8b98a9'});
  let label = around(shape('box', {color: BG, corner: u(4), name: 'plate'}), stack('down', [host, metrics], {gap: u(1)}), [u(4), u(2)]);
  pin(label, port, 'bottom');
  return port;
}

const erring = link => link.data.errorRate > 0.01;
// 1.5 px at 300 rps up to 4 px at 2.4k, by the square root of the traffic
const widthOf = link => 1.5 + 2.5 * (Math.sqrt(link.data.rps) - Math.sqrt(300)) / (Math.sqrt(2400) - Math.sqrt(300));
const rate = n => (n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : String(n));

// The traffic in a pill on the middle (drawn over the line, so it covers it evenly at any
// angle), and a head in its own color at the target
export function linkLook(link) {
  let bad = erring(link);
  let label = `${rate(link.data.rps)} rps` + (bad ? ` · ${(link.data.errorRate * 100).toFixed(1)}% 5xx` : '');
  let pill = around(shape('pill', {color: '#16202b', stroke: {width: u(1), color: bad ? '#5c2b2a' : '#2b3a4a'}, name: 'traffic'}),
    text(label, {size: u(10), font: SANS, color: bad ? '#ff8a80' : '#8b98a9'}), [u(5), u(1.5)]);
  let head = shape('diamond', {size: [u(18), u(7)], sweep: [0, 180], color: bad ? '#c4524e' : '#5b7a99', name: 'head'});
  return [
    pill,
    {mark: head, at: 1, offset: [-u(9), 0], turn: true}
  ];
}

export const options = {
  theme: 'dark',
  background: BG,
  linkColor: link => (erring(link) ? 0x8a3a38ff : 0x3b5068ff),
  linkArrow: 'none',
  springLength: 24,
  margin: 3,
  view: {linkWidth: link => ({scene: u(widthOf(link))})}
};
