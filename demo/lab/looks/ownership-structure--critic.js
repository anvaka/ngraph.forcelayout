// Critic copy of ownership-structure.js: the stake pill's draw order changed first; since then
// both take the same elbow routes and plain-case header and chip.
// Ownership structure chart: the kind of legal person by shape, jurisdiction flags, UBO and PEP
// marks, stakes on the links. One design pixel is 0.1 scene units.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

const S = 0.1;
const u = px => px * S;
const BG = '#fbf8f1';
const INK = '#1d2433';
const GREY = '#6b7280';
const CONTROL = '#6a4fc0';
const CIRCULAR = '#c27a0e';
const SANS = 'system-ui, -apple-system, "Segoe UI", sans-serif';
const MONO = 'ui-monospace, Menlo, Consolas, monospace';

export const nodes = [
  {id: 'elena', data: {kind: 'individual', name: 'Elena Varga', country: 'HU', detail: 'born 1971', ubo: true, effective: 0.62, pep: true}},
  {id: 'trust', data: {kind: 'trust', name: 'Hartwell Family Trust', country: 'JE', detail: 'discretionary'}},
  {id: 'holdco', data: {kind: 'company', name: 'Varga Holdings S.à r.l.', country: 'LU', regNo: 'RCS B214553', detail: 'Luxembourg'}},
  {id: 'alder', data: {kind: 'partnership', name: 'Alder Capital C.V.', country: 'NL', detail: 'Amsterdam · LP'}},
  {id: 'target', data: {kind: 'company', name: 'Nordlicht Logistik GmbH', country: 'DE', regNo: 'HRB 118422', detail: 'Hamburg', subject: true, risk: 'medium'}}
];
export const links = [
  ['elena', 'trust', {kind: 'control', role: 'settlor & protector'}],
  ['elena', 'alder', {kind: 'control', role: 'director of GP'}],
  ['trust', 'holdco', {kind: 'shares', shares: 1}],
  ['holdco', 'target', {kind: 'shares', shares: 0.62, votes: 0.75}],
  ['alder', 'target', {kind: 'shares', shares: 0.38, votes: 0.25}],
  ['target', 'holdco', {kind: 'shares', shares: 0.04, circular: true}]
];

// Flags drawn from stripes (Jersey: a red saltire on white), with a thin outline
const STRIPES = {HU: ['#ce2939', '#ffffff', '#477050'], LU: ['#ed2939', '#ffffff', '#00a1de'], NL: ['#ae1c28', '#ffffff', '#21468b'], DE: ['#000000', '#dd0000', '#ffce00']};
function flag(code, w, h) {
  let body = STRIPES[code]
    ? STRIPES[code].map((c, i) => `<rect y="${i * h / 3}" width="${w}" height="${h / 3 + 0.05}" fill="${c}"/>`).join('')
    : `<rect width="${w}" height="${h}" fill="#fff"/><path d="M0,0 L${w},${h} M${w},0 L0,${h}" stroke="#df112d" stroke-width="2.6"/>`;
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}<rect x="0.4" y="0.4" width="${w - 0.8}" height="${h - 0.8}" fill="none" stroke="#000" stroke-opacity="0.25" stroke-width="0.8"/></svg>`;
  return picture(svg, {size: [u(w), u(h)], name: `flag ${code}`});
}
const PERSON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-33 -33 66 66"><clipPath id="c"><circle r="33"/></clipPath><g clip-path="url(#c)" fill="#5b6577"><circle cy="-9" r="10"/><path d="M-21,30 C-21,8 -10,4 0,4 C10,4 21,8 21,30 Z"/></g></svg>';
const STAR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -7 14 14"><path d="M0,-7L1.85,-2.55L6.66,-2.16L3,0.97L4.11,5.66L0,3.15L-4.11,5.66L-3,0.97L-6.66,-2.16L-1.85,-2.55Z" fill="#fff"/></svg>';

const label = (value, size, options = {}) => text(value, {size: u(size), font: SANS, weight: 400, color: GREY, ...options});
const chip = (value, fill, ink) => around(shape('pill', {size: [0, u(18)], color: fill}), label(value, 10.5, {weight: 700, color: ink}), [u(6.5), 0]);

// `mark`'s left edge `left` into `box`, its baseline `baseline` above `box`'s middle
function at(mark, box, left, baseline) {
  pin(mark, box, 'inside-left', {axis: 'x', gap: left});
  pin(mark, box, 'center', {axis: 'y', anchor: 'baseline', offset: [0, baseline]});
  return mark;
}

function individual(d) {
  let circle = shape('disc', {size: u(70), color: '#ffffff', stroke: {width: u(2), color: INK}});
  pin(picture(PERSON, {size: u(66), name: 'person'}), circle, 'center');
  if (d.ubo) {
    let medal = shape('disc', {size: u(26.5), color: '#c8962b', stroke: {width: u(2.5), color: BG}});
    pin(picture(STAR, {size: u(14)}), medal, 'center');
    pin(medal, circle, 'top-right');
  }
  // Beside the circle on its left, right-aligned 16 px from the outline: the right side and
  // the bottom stay free for links
  let name = label(d.name, 16, {weight: 700, color: INK});
  let detail = stack('right', [label(`${d.country} · ${d.detail}`, 11.5), flag(d.country, 21, 14)], {gap: u(6)});
  let chips = [];
  if (d.pep) chips.push(chip('PEP', '#7b3fa0', '#ffffff'));
  if (d.ubo) chips.push(chip(`UBO ${Math.round(d.effective * 100)}%`, '#c8962b', '#ffffff'));
  let row = stack('right', chips, {gap: u(6)});
  [[name, 16, 14], [detail, 19, -6]].forEach(([mark, gap, baseline]) => {
    pin(mark, circle, 'left', {axis: 'x', gap: u(gap)});
    pin(mark, circle, 'center', {axis: 'y', anchor: 'baseline', offset: [0, u(baseline)]});
  });
  if (chips.length) {
    pin(row, circle, 'left', {axis: 'x', gap: u(16)});
    pin(row, circle, 'center', {axis: 'y', anchor: 'top', offset: [0, -u(16)]});
  }
  return circle;
}

function trust(d) {
  let ellipse = shape('ellipse', {size: [u(210), u(78)], color: '#ffffff', stroke: {width: u(2), color: INK}});
  let name = label(d.name, 14, {weight: 700, color: INK});
  pin(name, ellipse, 'center', {anchor: 'baseline', offset: [0, u(2)]});
  let detail = stack('right', [flag(d.country, 18, 12), label(`${d.country} · ${d.detail}`, 11.5)], {gap: u(6)});
  pin(detail, ellipse, 'center', {axis: 'x'});
  pin(detail, name, 'baseline', {axis: 'y', anchor: 'baseline', offset: [0, -u(19)]});
  return ellipse;
}

function partnership(d) {
  let triangle = shape('triangle', {size: [u(236), u(120)], color: '#ffffff', stroke: {width: u(2), color: INK}});
  pin(flag(d.country, 24, 16), triangle, 'inside-top', {gap: u(50)});
  let name = label(d.name, 14, {weight: 700, color: INK});
  pin(name, triangle, [0.5, 0], {anchor: 'baseline', offset: [0, u(28)]});
  pin(label(`${d.country} · ${d.detail}`, 11.5), name, 'baseline', {anchor: 'baseline', offset: [0, -u(17)]});
  return triangle;
}

function company(d) {
  let subject = d.subject;
  let [w, h] = subject ? [263, 103] : [222, 76];
  let box = shape('box', {size: [u(w), u(h)], corner: u(4), color: '#ffffff', stroke: {width: u(subject ? 3 : 2), color: INK}});
  let body = box;
  if (subject) {
    // The dark header (rounded at the top as the box is), its title and the risk chip; the rest
    // of the card is the body
    let header = shape('box', {size: [u(w), u(25.5)], corner: u(4), color: INK});
    pin(header, box, 'inside-top');
    pin(shape('rect', {size: [u(w), u(8)], color: INK}), header, 'inside-bottom');
    at(label('KYC subject', 11, {weight: 700, color: '#ffffff'}), header, u(11.5), -u(4.5));
    let risk = {low: '#6fbf73', medium: '#f0b43c', high: '#e0533d'}[d.risk];
    let level = d.risk[0].toUpperCase() + d.risk.slice(1);
    pin(chip(`${level} risk`, risk, INK), box, 'inside-top-right', {offset: [-u(9.5), -u(4.5)]});
    body = shape('rect', {size: [u(w), u(h - 25.5)], color: 0});
    pin(body, box, 'inside-bottom');
  }
  let column = stack('down', [flag(d.country, 26, 17), text(d.country, {size: u(10.5), font: MONO, weight: 700, color: GREY})], {gap: u(3)});
  pin(column, body, 'inside-left', {gap: u(13)});
  let name = at(label(d.name, subject ? 15 : 14, {weight: 700, color: INK}), body, u(51), u(3));
  let registration = stack('right', [text(d.regNo, {size: u(11), font: MONO, weight: 400, color: GREY}), label(`· ${d.detail}`, 11.5)], {gap: u(5), align: 'baseline'});
  pin(registration, name, 'inside-left', {axis: 'x'});
  pin(registration, name, 'baseline', {axis: 'y', anchor: 'baseline', offset: [0, -u(18)]});
  return box;
}

const LOOKS = {individual, trust, company, partnership};

// Where links end: owners' links leave the bottom (a person's also the free right side);
// owned entities have a port on the top per stake, evenly spaced, and each stake takes the one
// nearest its owner (one name for all of them: so links don't cross); a stake that
// closes a loop leaves the side of the lower entity and comes into the bottom of the upper one,
// 60 px left of its middle
function ends(node, port) {
  let point = (where, end) => pin(shape('rect', {size: u(1), color: 0, end, name: end}), port, where);
  point([0.5, 0], 'out');
  if (node.data.kind === 'individual') point([1, 0.5], 'out');
  let owners = links.filter(([, to, d]) => to === node.id && !d.circular);
  let spread = node.data.kind === 'company';
  owners.forEach((owner, i) => point([spread ? (i + 1) / (owners.length + 1) : 0.5, 1], 'in'));
  if (links.some(([from, , d]) => from === node.id && d.circular)) {
    point([0, 0.5], 'side');
    point([1, 0.5], 'side');
  }
  if (links.some(([, to, d]) => to === node.id && d.circular)) point([0.5 - 60 / (port.size[0] / S), 0], 'back');
}

export function look(node) {
  let port = LOOKS[node.data.kind](node.data);
  ends(node, port);
  return port;
}

// A stake: the share in the line's colour, and the votes (or 'circular') in a white segment
function stake(d, color) {
  let first = `${Math.round(d.shares * 100)}%`;
  let second = d.circular ? 'circular' : d.votes !== undefined && d.votes !== d.shares ? `${Math.round(d.votes * 100)}% votes` : null;
  let w1 = u(8 * first.length + 16), h = u(22);
  let whole = null, w2 = 0;
  if (second) {
    w2 = u(6.4 * second.length + 14);
    whole = shape('pill', {size: [w1 + w2, h], color: '#ffffff', stroke: {width: u(1.4), color}});
  }
  let left = shape('pill', {size: [w1, h], color});
  // (critic: the square end is made before the share's text, so it is drawn under it)
  let square = whole ? shape('rect', {size: [h / 2, h], color}) : null;
  pin(text(first, {size: u(13), font: MONO, weight: 700, color: '#ffffff'}), left, 'center');
  if (!whole) return left;
  pin(left, whole, 'inside-left');
  pin(square, left, 'inside-right');
  pin(label(second, 11, {weight: 600, color}), whole, [(w1 + w2 / 2) / (w1 + w2), 0.5]);
  return whole;
}

export function linkLook(link) {
  let d = link.data;
  if (d.kind === 'shares') return {mark: stake(d, d.circular ? CIRCULAR : INK), at: 0.5};
  // The role along the link, 9 px off it: a level label beside a link of any direction would
  // need its offset from its near edge, not its middle
  let role = label(d.role, 12, {weight: 'italic 500', color: CONTROL});
  return {mark: role, at: 0.5, offset: [0, u(9) + role.size[1] / 2], turn: 'readable'};
}

const rgba = hex => parseInt(hex.slice(1) + 'ff', 16) >>> 0;
const width = d => (d.kind === 'control' ? 1.6 : 1 + 3 * d.shares);

export const options = {
  // Owners above what they own; a circular holding points back up
  flow: {direction: 'down', link: link => (link.data.circular ? -1 : 1)},
  theme: 'light',
  background: BG,
  linkArrow: 'to',
  linkColor: link => rgba(link.data.kind === 'control' ? CONTROL : link.data.circular ? CIRCULAR : INK),
  springLength: 10,
  view: {
    // Orthogonal routes with 6 px bends: each end faces out of its side of the shape (see ends())
    linkPath: 'elbow',
    linkCorner: {scene: u(6)},
    linkWidth: link => ({scene: u(width(link.data))}),
    linkDash: link => (link.data.kind === 'control' ? {scene: [u(6), u(4)]} : null),
    linkArrowSize: link => ({scene: u(link.data.kind === 'control' ? 10 : 9 + 1.2 * width(link.data))}),
    linkEnd: (link, side) => {
      if (side === 'from') return link.data.circular ? 'side' : 'out';
      return link.data.circular ? 'back' : 'in';
    }
  }
};
