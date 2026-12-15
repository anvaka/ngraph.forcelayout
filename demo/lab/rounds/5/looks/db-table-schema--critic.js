// Critic copy of db-table-schema.js: ports drawn as link marks, end shapes clear points.
// Database table: a header bar with schema.table and a row count chip, one row per column with
// its key pictogram, name and type, and a port on the rows that links join. Links run from port
// to port and end in crow's-foot cardinality marks.
// Scale: 1 scene unit = 10 px of the design (a table is 22 units wide).
import {shape, text, picture, stack, pin} from 'ngraph.forcelayout.view';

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
export const links = [
  ['public.users', 'public.orders', {fromColumn: 'id', toColumn: 'user_id', fromCardinality: 'exactly one', toCardinality: 'one or many'}],
  ['public.orders', 'billing.invoices', {fromColumn: 'id', toColumn: 'order_id', fromCardinality: 'exactly one', toCardinality: 'zero or many'}]
];

const BACKGROUND = '#16181d', BLUE = '#7aa2ff';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const WIDTH = 22, HEADER = 3.4, ROW = 2.2;
const HEADERS = {public: '#3b5bdb', billing: '#b8730f'};
const key = color => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8.5 -4.5 17 9" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round"><circle cx="-4" r="3.3"/><path d="M-0.7,0 H7 M4.5,0 V3 M7,0 V2.4"/></svg>`;
const KEYS = {pk: key('#f5c542'), fk: key(BLUE)};

// The columns of a table that links join (they get ports)
const joined = id => new Set(links.flatMap(([from, to, data]) => [from === id && data.fromColumn, to === id && data.toColumn]).filter(Boolean));

export function look(node) {
  let {schema, table, rowCount, selected, highlightedColumn, columns} = node.data;
  let body = shape('box', {
    size: [WIDTH, HEADER + ROW * columns.length], corner: 0.6, color: '#1f2229',
    stroke: selected ? {width: 0.15, color: BLUE} : {width: 0.1, color: '#333846'}
  });
  // The header: rounded on top with the body, square below
  let fill = HEADERS[schema] || '#5c6370';
  let header = shape('box', {size: [WIDTH, HEADER], corner: 0.6, color: fill});
  pin(header, body, 'inside-top');
  pin(shape('rect', {size: [WIDTH, HEADER / 2], color: fill}), header, 'inside-bottom');
  let title = stack('right', [
    text(schema + '.', {size: 1.3, font: MONO, weight: 400, color: '#ffffffa6'}),
    text(table, {size: 1.3, font: MONO, weight: 700, color: '#ffffff'})
  ], {align: 'baseline'});
  pin(title, header, 'inside-left', {gap: 1.2});
  let chip = shape('pill', {size: [4.2, 1.6], color: '#ffffff33'});
  pin(text(rowCount, {size: 1, weight: 600, color: '#ffffff'}), chip, 'center');
  pin(chip, header, 'inside-right', {gap: 1});
  let ports = joined(node.id);
  let rows = columns.map((column, i) => columnRow(column, i, column.name === highlightedColumn, ports.has(column.name)));
  pin(stack('down', rows), header, 'bottom');
  return body;
}

function columnRow(column, i, highlighted, joined) {
  let row = shape('rect', {size: [WIDTH, ROW], color: highlighted ? '#263252' : 0});
  if (i > 0) pin(shape('rect', {size: [WIDTH, 0.1], color: '#2a2e38'}), row, 'top', {anchor: 'center'});
  let pictogram = column.pk ? KEYS.pk : column.fk ? KEYS.fk : null;
  if (pictogram) pin(picture(pictogram, {size: [1.7, 0.9]}), row, [1.8 / WIDTH, 0.5]);
  pin(text(column.name, {size: 1.2, font: MONO, weight: column.pk ? 700 : 400, color: '#e6e8ee'}), row, [3.2 / WIDTH, 0.5], {anchor: 'left'});
  let type = [text(column.type, {size: 1.1, font: MONO, weight: 400, color: '#8a93a6'})];
  if (column.nullable) type.push(text('?', {size: 1.1, font: MONO, weight: 400, color: '#c0841a'}));
  pin(stack('right', type, {align: 'baseline'}), row, [20.8 / WIDTH, 0.5], {anchor: 'right'});
  if (joined) {
    // A port on each side: a link ends at the one nearer its other table
    for (let side of ['left', 'right']) {
      // (critic: the end is a clear point; the visible port is a link mark, so only a used side shows one)
      pin(shape('rect', {size: 0, color: 0, end: column.name}), row, side, {anchor: 'center'});
    }
  }
  return row;
}

// Crow's-foot marks at one end of a link (at 0: its from end, 1: its to end), from the port out
export function linkLook(link) {
  let {fromCardinality, toCardinality} = link.data;
  let port = at => ({mark: shape('disc', {size: 0.8, color: BACKGROUND, stroke: {width: 0.2, color: BLUE}}), at});
  return [...cardinality(fromCardinality, 0), ...cardinality(toCardinality, 1), port(0), port(1)];
}

function cardinality(kind, at) {
  let out = at ? -1 : 1;   // along the link, away from the port
  let R = 0.4;   // (critic: offsets now from the port's middle)
  let bar = (from, height) => ({mark: shape('rect', {size: [0.15, height], color: BLUE}), at, offset: [out * (from + R), 0], turn: true});
  // Two toes that spread into the port: the half of a diamond that points away from it
  let foot = () => ({mark: shape('diamond', {size: [1.6, 1], color: 0, stroke: {width: 0.15, color: BLUE}, sweep: at ? [180, 360] : [0, 180]}), at, offset: [out * R, 0], turn: true});
  let ring = from => ({mark: shape('disc', {size: 0.7, color: BACKGROUND, stroke: {width: 0.15, color: BLUE}}), at, offset: [out * (from + R), 0], turn: true});
  if (kind === 'exactly one') return [bar(0.4, 1.2), bar(0.8, 1.2)];
  if (kind === 'zero or one') return [bar(0.4, 1.2), ring(1.0)];
  if (kind === 'one or many') return [foot(), bar(1.2, 1)];
  if (kind === 'zero or many') return [foot(), ring(1.3)];
  return [];
}

export const options = {
  theme: 'dark',
  background: BACKGROUND,
  linkColor: 0x7aa2ffff,
  linkArrow: 'none',
  // A reference runs from the table it points at to the table that holds it, left to right, as
  // the links leave the rows' sides
  flow: 'right',
  springLength: 14,
  margin: 3,
  view: {
    linkWidth: {scene: 0.15},
    // The ends sit on the rows' left and right sides and face out of them, so a link leaves and
    // enters level and its marks at 0 and 1 lie level too
    linkPath: 'curve',
    linkEnd: (link, side) => link.data[side === 'from' ? 'fromColumn' : 'toColumn']
  }
};
