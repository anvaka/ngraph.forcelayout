// Service health node: pictogram in a disc, CPU arc, alert badge, two-line label below
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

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

// One pixel of the mockup in scene units
const S = 0.25;
const BG = '#0e141b';
// The background under a critical node's glow (#f85149 at 10% over BG)
const GLOW_BG = '#251a20';
const HEALTH = {ok: '#3fb950', warning: '#d29922', critical: '#f85149'};
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const SANS = 'system-ui, sans-serif';

const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 24 24" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const PICTOGRAMS = {
  'load-balancer': svg('<path d="M0,-5 V-1 M0,-1 L-8,5 M0,-1 V5 M0,-1 L8,5"/><g fill="#000" stroke="none"><circle cx="0" cy="-8" r="3.2"/><circle cx="-8" cy="7.5" r="2.6"/><circle cx="0" cy="7.5" r="2.6"/><circle cx="8" cy="7.5" r="2.6"/></g>'),
  gateway: svg('<path d="M-9,-9 V9 M9,-9 V9 M-5,0 H5 M2,-3.5 L5.5,0 L2,3.5"/>'),
  service: svg('<path d="M0,-10 L10,-5 L0,0 L-10,-5 Z"/><path d="M-10,-0.5 L0,4.5 L10,-0.5"/><path d="M-10,4 L0,9 L10,4"/>'),
  database: svg('<ellipse cx="0" cy="-7" rx="9" ry="3.5"/><path d="M-9,-7 V7 A9,3.5 0 0 0 9,7 V-7 M-9,0 A9,3.5 0 0 0 9,0"/>')
};

// The CPU arc: a partial ring of radius 33, 5 wide, from 12 o'clock clockwise. Its box has 2
// units of room around the ring: a picture that touches its edges bleeds into the next pictures
const arcOf = (cpu, color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-37.5 -37.5 75 75"><circle r="33" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(cpu * 2 * Math.PI * 33).toFixed(2)} 300" transform="rotate(-90)"/></svg>`;

export function look(node) {
  let {host, kind, cpu, p95, alerts, health} = node.data;
  let critical = health === 'critical';
  let under = critical ? GLOW_BG : BG;
  // Links stop just outside the CPU ring, or outside the halo
  let port = shape('disc', {size: 2 * (critical ? 47 : 40) * S, color: '#00000000'});
  // Concentric discs, from the largest: each one drawn over the one before
  let disc = (radius, color) => pin(shape('disc', {size: 2 * radius * S, color}), port, 'center');
  if (critical) {
    disc(46, '#f851491a');                 // glow
    disc(41.75, '#f8514973');              // thin ring, 1.5 wide...
    disc(40.25, under);                    // ...cut out of a disc
  }
  disc(35.5, critical ? '#3a1f22' : '#223142');   // CPU track
  disc(30.5, under);
  pin(picture(arcOf(cpu, HEALTH[health]), {size: 75 * S}), port, 'center');
  disc(26.5, critical ? '#5c2b2a' : '#2b3a4a');   // core disc's outline
  disc(25.5, critical ? '#2b1a1d' : '#18232f');   // and its fill
  pin(picture(PICTOGRAMS[kind], {size: 24 * S, color: critical ? '#ffd7d4' : '#cfd8e3'}), port, 'center');

  if (alerts > 0) {
    let number = text(alerts, {size: 11 * S, font: SANS, weight: 700, color: critical ? '#ffffff' : BG});
    let badge = around(shape('disc', {size: 20 * S, color: BG}), around(shape('disc', {size: 18 * S, color: HEALTH[health]}), number));
    pin(badge, port, 'center', {offset: [24 * S, 24 * S]});
  }

  // Host on a baseline 54 below the middle (58 with the halo), metrics 15 lower
  let name = text(host, {size: 12 * S, font: MONO, weight: 600, color: '#e6edf3'});
  let metrics = text(`p95 ${p95} · ${Math.round(cpu * 100)}% CPU`, {size: 10.5 * S, font: SANS, color: critical ? '#ff7b72' : '#8b98a9'});
  let baseline = critical ? 58 : 54;
  pin(name, port, 'center', {offset: [0, -(baseline - 0.36 * 12) * S]});
  // Capitals are centred on a text's middle: baseline to baseline is 15
  stack('down', [name, metrics], {gap: (15 - 0.36 * 12 + 0.36 * 10.5 - 0.6 * 12 - 0.6 * 10.5) * S});
  return port;
}

const linkOf = link => linkData[`${link.fromId}->${link.toId}`] || {};

export const options = {
  theme: 'dark',
  background: BG,
  linkColor: link => (linkOf(link).errorRate > 0.01 ? 0x8a3a38ff : 0x3b5068ff),
  linkArrow: true,
  springLength: 30,
  margin: 3,
  // linkWidth is in device pixels, the arrow's size in CSS pixels
  view: {linkWidth: 2.5 * (globalThis.devicePixelRatio || 1), linkArrowSize: 9}
};
