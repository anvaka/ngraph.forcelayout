// Database table: a header bar with the schema colour, one row per column, key pictograms and
// a port on the rows that take part in a link. One design pixel is 0.1 scene units.
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

const S = 0.1;
const MONO = 'ui-monospace, Menlo, monospace';
const SANS = 'system-ui, sans-serif';
const HEADER = {public: '#3b5bdb', billing: '#b8730f'};
const KEY = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8.6 -4.6 17.2 9.2" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round"><circle cx="-4" r="3.3"/><path d="M-0.7 0H7M4.5 0V3M7 0V2.4"/></svg>';

export const nodes = [
  {id: 'public.users', data: {schema: 'public', table: 'users', rowCount: '12.4k', selected: false, columns: [
    {name: 'id', type: 'uuid', pk: true, fk: false, nullable: false},
    {name: 'email', type: 'citext', pk: false, fk: false, nullable: false},
    {name: 'display_name', type: 'text', pk: false, fk: false, nullable: true},
    {name: 'created_at', type: 'timestamptz', pk: false, fk: false, nullable: false}
  ]}},
  {id: 'public.orders', data: {schema: 'public', table: 'orders', rowCount: '98.1k', selected: true, highlightedColumn: 'user_id', columns: [
    {name: 'id', type: 'bigint', pk: true, fk: false, nullable: false},
    {name: 'user_id', type: 'uuid', pk: false, fk: true, nullable: false},
    {name: 'status', type: 'order_status', pk: false, fk: false, nullable: false},
    {name: 'total_cents', type: 'integer', pk: false, fk: false, nullable: false},
    {name: 'placed_at', type: 'timestamptz', pk: false, fk: false, nullable: true}
  ]}},
  {id: 'billing.invoices', data: {schema: 'billing', table: 'invoices', rowCount: '1.9k', selected: false, columns: [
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

// The columns that take part in a link get a port: the referenced one on the right edge, the
// referencing one on the left (the look can't know where the other table will be)
const portSide = {};
for (let [from, to] of links) {
  let {fromColumn, toColumn} = linkData[from + '->' + to];
  portSide[from + '.' + fromColumn] = 'right';
  portSide[to + '.' + toColumn] = 'left';
}

export function look(node) {
  let {schema, table, rowCount, selected, highlightedColumn, columns} = node.data;
  let W = 220, H = 34 + 22 * columns.length, sw = selected ? 1.5 : 1;
  // The port is the outline (a shape has no stroke): the body's fill goes over it, inset
  let port = shape('box', {size: [(W + sw) * S, (H + sw) * S], corner: (6 + sw / 2) * S, color: selected ? '#7aa2ff' : '#333846'});
  // Design pixels from the body's top-left, y down
  let put = (mark, x, y, anchor = 'top-left') =>
    pin(mark, port, 'inside-top-left', {anchor, offset: [(x + sw / 2) * S, -(y + sw / 2) * S]});
  let rect = (x, y, w, h, color, corner) =>
    put(shape(corner ? 'box' : 'rect', corner ? {size: [w * S, h * S], color, corner: corner * S} : {size: [w * S, h * S], color}), x, y);
  // A text whose baseline is at y: its capitals stand in the middle of its box
  let words = (value, size, options) => text(value, {size: size * S, ...options});
  let atBaseline = (mark, x, baseline, size, anchor = 'left') => put(mark, x, baseline - 0.35 * size, anchor);

  rect(sw / 2, sw / 2, W - sw, H - sw, '#1f2229', 6 - sw / 2);
  // The header: round top corners, square bottom ones
  rect(0, 0, W, 34, HEADER[schema], 6);
  rect(0, 28, W, 6, HEADER[schema]);
  let title = stack('right', [
    words(schema + '.', 13, {font: MONO, weight: 400, color: '#ffffffa6'}),
    words(table, 13, {font: MONO, weight: 700, color: '#ffffff'})
  ]);
  atBaseline(title, 12, 22, 13);
  let chip = put(shape('pill', {size: [42 * S, 16 * S], color: '#ffffff33'}), W - 10, 17, 'right');
  pin(words(rowCount, 10, {font: SANS, weight: 600, color: '#ffffff'}), chip, 'center');

  columns.forEach((column, i) => {
    let top = 34 + 22 * i, middle = top + 11;
    if (column.name === highlightedColumn) rect(sw / 2, top, W - sw, 22, '#263252');
    if (i > 0) rect(0, top - 0.5, W, 1, '#2a2e38');
    if (column.pk || column.fk) {
      put(picture(KEY, {size: [1.72, 0.92], color: column.pk ? '#f5c542' : '#7aa2ff'}), 18, middle, 'center');
    }
    atBaseline(words(column.name, 12, {font: MONO, weight: column.pk ? 700 : 400, color: '#e6e8ee'}), 32, middle + 4, 12);
    let type = [words(column.type, 11, {font: MONO, weight: 400, color: '#8a93a6'})];
    if (column.nullable) type.push(words('?', 11, {font: MONO, weight: 400, color: '#c0841a'}));
    atBaseline(stack('right', type), 208, middle + 4, 11, 'right');
    let side = portSide[node.id + '.' + column.name];
    if (side) {
      let ring = put(shape('disc', {size: 10 * S, color: '#7aa2ff'}), side === 'right' ? W : 0, middle, 'center');
      pin(shape('disc', {size: 6 * S, color: '#16181d'}), ring, 'center');
    }
  });
  return port;
}

export const options = {
  theme: 'dark',
  background: '#16181d',
  linkColor: 0x7aa2ffff,
  linkArrow: false,
  springLength: 14,
  view: {linkWidth: 1.5}
};
