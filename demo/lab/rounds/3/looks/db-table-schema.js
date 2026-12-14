// Database table: a header bar (schema colour, dim schema prefix, bold table name, row-count
// chip), then one row per column (key pictogram, name, type right-aligned, '?' when nullable),
// and a port circle on the rows that take part in a link. Scale: 1 px of the mockup = 0.1 unit.
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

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

const px = 0.1;
const MONO = 'ui-monospace, Menlo, monospace';
const HEADER = {public: '#3b5bdb', billing: '#b8730f'};
const key = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8.5 -4.5 17 9"><g fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round"><circle cx="-4" r="3.3"/><path d="M-0.7,0 H7 M4.5,0 V3 M7,0 V2.4"/></g></svg>';

// Which side of a table each column's port is on: the referenced column (the link's start) on
// the right, the referencing one on the left (the look runs before the layout, so it can't know
// which side faces the other table)
function portSides(id) {
  let sides = {};
  links.forEach(([from, to]) => {
    let data = linkData[from + '->' + to];
    if (from === id) sides[data.fromColumn] = 1;
    if (to === id) sides[data.toColumn] = 0;
  });
  return sides;
}

export function look(node) {
  let {schema, table, rowCount, selected, highlightedColumn, columns} = node.data;
  let width = 220 * px, height = (34 + 22 * columns.length) * px;
  let body = shape('box', {size: [width, height], color: '#1f2229', corner: 6 * px});

  // The header: round top corners (a box), square bottom ones (a rect over its lower half)
  let header = shape('box', {size: [width, 34 * px], corner: 6 * px, color: HEADER[schema]});
  pin(header, body, 'inside-top');
  pin(shape('rect', {size: [width, 17 * px], color: HEADER[schema]}), header, 'inside-bottom');
  let title = stack('right', [
    text(schema + '.', {size: 13 * px, font: MONO, weight: 400, color: '#ffffffa6'}),
    text(table, {size: 13 * px, font: MONO, weight: 700, color: '#ffffff'})
  ], {align: 'baseline'});
  pin(title, header, 'inside-left', {gap: 12 * px});
  let chip = shape('pill', {size: [42 * px, 16 * px], color: '#ffffff33'});
  pin(chip, header, 'inside-right', {gap: 10 * px});
  pin(text(rowCount, {size: 10 * px, weight: 600, color: '#ffffff'}), chip, 'center');

  // The rows, one per column
  let sides = portSides(node.id);
  let rows = columns.map((column, i) => {
    let row = shape('rect', {size: [width, 22 * px], color: column.name === highlightedColumn ? '#263252' : 0});
    if (i < columns.length - 1) pin(shape('rect', {size: [width, px], color: '#2a2e38'}), row, [0.5, 0]);
    if (column.pk || column.fk) {
      pin(picture(key, {size: [1.7, 0.9], color: column.pk ? '#f5c542' : '#7aa2ff'}), row, 'inside-left', {gap: 9.5 * px});
    }
    pin(text(column.name, {size: 12 * px, font: MONO, weight: column.pk ? 700 : 400, color: '#e6e8ee'}), row, 'inside-left', {gap: 32 * px});
    let type = [text(column.type, {size: 11 * px, font: MONO, weight: 400, color: '#8a93a6'})];
    if (column.nullable) type.push(text('?', {size: 11 * px, font: MONO, weight: 400, color: '#c0841a'}));
    pin(stack('right', type, {align: 'baseline'}), row, 'inside-right', {gap: 12 * px});
    if (column.name in sides) {
      let port = shape('disc', {size: 10 * px, color: '#16181d', stroke: {width: 2 * px, color: '#7aa2ff'}});
      pin(port, row, [sides[column.name], 0.5]);
    }
    return row;
  });
  pin(stack('down', rows), header, 'bottom');

  // The outline over everything, so the selected table's blue goes round its header too
  let frame = shape('box', {size: [width, height], color: 0, corner: 6 * px,
    stroke: selected ? {width: 1.5 * px, color: '#7aa2ff'} : {width: px, color: '#333846'}});
  pin(frame, body, 'center');
  return body;
}

export const options = {
  theme: 'dark',
  background: '#16181d',
  linkArrow: false,
  springLength: 14,
  view: {linkColor: 0x7aa2ffff, linkWidth: 1.5}
};
