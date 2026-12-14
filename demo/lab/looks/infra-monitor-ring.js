// Service health node: a pictogram in a disc, a CPU arc on a track around it, an alert badge on
// the ring, a halo when critical, the host and a line of metrics under it.
import {shape, text, picture, around, pin, stack} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'lb-edge-01', data: {host: 'lb-edge-01', kind: 'load-balancer', cpu: 0.34, p95: '12 ms', alerts: 0, health: 'ok'}},
  {id: 'api-gw-02', data: {host: 'api-gw-02', kind: 'gateway', cpu: 0.78, p95: '88 ms', alerts: 1, health: 'warning'}},
  {id: 'orders-svc', data: {host: 'orders-svc', kind: 'service', cpu: 0.96, p95: '1.2 s', alerts: 3, health: 'critical'}},
  {id: 'pg-primary', data: {host: 'pg-primary', kind: 'database', cpu: 0.52, p95: '6 ms', alerts: 0, health: 'ok'}}
];
export const links = [['lb-edge-01', 'api-gw-02'], ['api-gw-02', 'orders-svc'], ['api-gw-02', 'pg-primary'], ['orders-svc', 'pg-primary']];
const ERRORING = new Set(['api-gw-02->orders-svc']);

// The design is in pixels; a scene unit is 4 of them
const px = v => v / 4;
const BG = 0x0e141bff;
// #f85149 at 10% over the background, and at 45% over that
const GLOW = 0x261a20ff;
const GLOW_RING = 0x843332ff;
const HEALTH = {ok: '#3fb950', warning: '#d29922', critical: '#f85149'};
const MONO = 'ui-monospace, Menlo, monospace';

const svg = (body, color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -11.5 23 23" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const PICTOGRAM = {
  'load-balancer': c => svg(`<path d="M0,-5 V-1 M0,-1 L-8,5 M0,-1 V5 M0,-1 L8,5"/><g fill="${c}" stroke="none"><circle cy="-8" r="3.2"/><circle cx="-8" cy="7.5" r="2.6"/><circle cy="7.5" r="2.6"/><circle cx="8" cy="7.5" r="2.6"/></g>`, c),
  gateway: c => svg('<path d="M-9,-9 V9 M9,-9 V9 M-5,0 H5 M2,-3.5 L5.5,0 L2,3.5"/>', c),
  service: c => svg('<path d="M0,-10 L10,-5 L0,0 L-10,-5 Z"/><path d="M-10,-0.5 L0,4.5 L10,-0.5"/><path d="M-10,4 L0,9 L10,4"/>', c),
  database: c => svg('<ellipse cy="-7" rx="9" ry="3.5"/><path d="M-9,-7 V7 A9,3.5 0 0 0 9,7 V-7 M-9,0 A9,3.5 0 0 0 9,0"/>', c)
};

// The CPU arc (a small chart): from 12 o'clock, clockwise, in a 72px box around the middle. A
// picture is drawn over every shape, so it leaves a hole where the badge sits on the ring
function cpuArc(cpu, color, badge) {
  let draw = (context, width) => {
    let k = width / 72;
    context.lineWidth = 5 * k;
    context.lineCap = 'round';
    context.strokeStyle = color;
    context.beginPath();
    context.arc(36 * k, 36 * k, 33 * k, -Math.PI / 2, -Math.PI / 2 + cpu * 2 * Math.PI);
    context.stroke();
    if (badge) {
      context.globalCompositeOperation = 'destination-out';
      context.beginPath();
      context.arc(60 * k, 12 * k, 10 * k, 0, 2 * Math.PI);
      context.fill();
      context.globalCompositeOperation = 'source-over';
    }
  };
  return draw;
}

export function look(node) {
  let {host, kind, cpu, p95, alerts, health} = node.data;
  let critical = health === 'critical';
  // The port: links stop at 40px (47 on a critical node, outside its halo). Its color, the
  // background's or the glow's, is the view's nodeColor (below)
  let port = shape('disc', {size: px(critical ? 92 : 80)});
  // Rings are discs over discs: each is drawn over the ones pinned before it
  let disc = (diameter, color) => pin(shape('disc', {size: px(diameter), color}), port, 'center');
  if (critical) {
    disc(83.5, GLOW_RING);
    disc(80.5, GLOW);
  }
  let track = disc(71, critical ? 0x3a1f22ff : 0x223142ff);
  disc(61, critical ? GLOW : BG);
  disc(53, critical ? 0x5c2b2aff : 0x2b3a4aff);
  disc(51, critical ? 0x2b1a1dff : 0x18232fff);
  pin(picture(cpuArc(cpu, HEALTH[health], alerts > 0), {size: px(72)}), port, 'center');
  pin(picture(PICTOGRAM[kind](critical ? '#ffd7d4' : '#cfd8e3'), {size: px(23)}), port, 'center');
  if (alerts > 0) {
    // Centred on the ring at 1:30 (24px right and up): a 2px outline of the background's color
    let outline = pin(shape('disc', {size: px(20), color: BG}), track, 'top-right', {gap: px(24 - 35.5 / Math.SQRT2)});
    let fill = parseInt(HEALTH[health].slice(1), 16) * 256 + 255;
    let badge = around(shape('disc', {size: px(16), color: fill}), text(alerts, {size: px(11), weight: 700}));
    pin(badge, outline, 'center');
  }
  let name = text(host, {size: px(12), font: MONO, weight: 600});
  let metrics = text(`p95 ${p95} · ${Math.round(cpu * 100)}% CPU`, {size: px(10.5), weight: 400});
  // The host's baseline 54px under the middle (58 with the halo), the metrics 15px lower
  pin(name, track, 'bottom', {gap: px(critical ? 11 : 7)});
  stack('down', [name, metrics], {gap: px(1.9)});
  return port;
}

export const options = {
  theme: 'dark',
  background: '#0e141b',
  nodeColor: node => (node.data.health === 'critical' ? GLOW : BG),
  linkColor: link => (ERRORING.has(`${link.fromId}->${link.toId}`) ? 0x8a3a38ff : 0x3b5068ff),
  linkArrow: true,
  springLength: 45
};
