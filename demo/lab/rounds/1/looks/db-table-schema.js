// Database table: a header bar, one row per column, ports on the rows that take part in a link.
// Scale: 1 scene unit = 10 px of the mockup.
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

export const nodes = [
  {id: 'public.users', data: {schema: 'public', table: 'users', rowCount: '12.4k', selected: false,
    columns: [
      {name: 'id', type: 'uuid', pk: true, fk: false, nullable: false},
      {name: 'email', type: 'citext', pk: false, fk: false, nullable: false},
      {name: 'display_name', type: 'text', pk: false, fk: false, nullable: true},
      {name: 'created_at', type: 'timestamptz', pk: false, fk: false, nullable: false}
    ]}},
  {id: 'public.orders', data: {schema: 'public', table: 'orders', rowCount: '98.1k', selected: true, highlightedColumn: 'user_id',
    columns: [
      {name: 'id', type: 'bigint', pk: true, fk: false, nullable: false},
      {name: 'user_id', type: 'uuid', pk: false, fk: true, nullable: false},
      {name: 'status', type: 'order_status', pk: false, fk: false, nullable: false},
      {name: 'total_cents', type: 'integer', pk: false, fk: false, nullable: false},
      {name: 'placed_at', type: 'timestamptz', pk: false, fk: false, nullable: true}
    ]}},
  {id: 'billing.invoices', data: {schema: 'billing', table: 'invoices', rowCount: '1.9k', selected: false,
    columns: [
      {name: 'id', type: 'bigint', pk: true, fk: false, nullable: false},
      {name: 'order_id', type: 'bigint', pk: false, fk: true, nullable: false},
      {name: 'amount_cents', type: 'integer', pk: false, fk: false, nullable: false},
      {name: 'issued_at', type: 'timestamptz', pk: false, fk: false, nullable: false}
    ]}}
];
export const links = [['public.users', 'public.orders'], ['public.orders', 'billing.invoices']];
const linkData = {
  'public.users->public.orders': {fromColumn: 'id', toColumn: 'user_id'},
  'public.orders->billing.invoices': {fromColumn: 'id', toColumn: 'order_id'}
};

const MONO = 'ui-monospace, Menlo, monospace';
const W = 22;
const HEADER = {public: 0x3b5bdbff, billing: 0xb8730fff};
const keyIcon = color => `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="9" viewBox="-8.5 -4.5 17 9" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round"><circle cx="-4" cy="0" r="3.3"/><path d="M-0.7,0 H7 M4.5,0 V3 M7,0 V2.4"/></svg>`;
const PK = keyIcon('#f5c542'), FK = keyIcon('#7aa2ff');

// Which columns of a table take part in a link, and on which side their port is
function portsOf(id) {
  let ports = {};
  for (let [key, link] of Object.entries(linkData)) {
    let [from, to] = key.split('->');
    if (from === id) ports[link.fromColumn] = 'right';
    if (to === id) ports[link.toColumn] = 'left';
  }
  return ports;
}

function header(data) {
  let bar = shape('rect', {size: [W, 3.4], color: HEADER[data.schema]});
  let name = stack('right', [
    text(data.schema + '.', {size: 1.3, font: MONO, weight: 400}),
    text(data.table, {size: 1.3, font: MONO, weight: 700})
  ]);
  pin(name, bar, 'inside-left', {gap: 1.2});
  let count = text(data.rowCount, {size: 1.0, weight: 600, ink: 'light'});
  let chip = around(shape('pill', {size: [4.2, 1.6], color: 0xffffff33}), count);
  pin(chip, bar, 'inside-right', {gap: 1.0});
  return bar;
}

function row(column, highlighted, port) {
  let bar = shape('rect', {size: [W, 2.1], color: highlighted ? 0x263252ff : 0x1f2229ff});
  pin(text(column.name, {size: 1.2, font: MONO, weight: column.pk ? 700 : 400}), bar, 'inside-left', {gap: 3.2});
  pin(text(column.type + (column.nullable ? '?' : ''), {size: 1.1, font: MONO, weight: 400}), bar, 'inside-right', {gap: 1.2});
  if (column.pk || column.fk) pin(picture(column.pk ? PK : FK, {size: [1.7, 0.9]}), bar, 'inside-left', {gap: 0.95});
  if (port) {
    let ring = around(shape('disc', {color: 0x7aa2ffff}), shape('disc', {size: 0.6, color: 0x16181dff}), 0.2);
    // Its middle on the table's outer edge (the row is 0.1 inside it)
    pin(ring, bar, port, {gap: -0.4});
  }
  return bar;
}

export function look(node) {
  let data = node.data;
  let ports = portsOf(node.id);
  let rows = stack('down', data.columns.map(c => row(c, c.name === data.highlightedColumn, ports[c.name])), {gap: 0.1});
  let body = stack('down', [header(data), rows]);
  // The dividers are the fill showing between the rows; the port is the outline around it
  let fill = around(shape('rect', {color: 0x2a2e38ff}), body);
  return around(shape('rect'), fill, data.selected ? 0.15 : 0.1);
}

export const options = {
  theme: 'dark',
  background: '#16181d',
  nodeColor: node => (node.data.selected ? 0x7aa2ffff : 0x333846ff),
  linkColor: 0x7aa2ffff,
  linkArrow: false,
  springLength: 14,
  margin: 4
};
