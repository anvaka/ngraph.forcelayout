// Draws a table as schema diagrams do. Its name is over a rule, and each column has a row with
// the column's name on the left and its type on the right. Primary key columns are
// underlined, as relational notation writes them. A row that a foreign key joins has an end on
// each side, so a reference leaves its column and reaches the column it points at, from
// whichever side faces the other table.
import {shape, text, textSize, stack, pin, around} from 'ngraph.forcelayout.view';

export const INK = '#1f2328';
export const MUTED = '#59636e';
export const PAPER = '#ffffff';
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

// Sizes are in scene units. A column's name is 1 high, and a table is at least 12 wide.
const SIZE = 1;
const TITLE = 1.15;
const PAD = 0.9;
const ROW = 1.8;
const GAP = 2;
const LEAST = 12;
const LONGEST_TYPE = 18;

const NAME = {size: SIZE, font: FONT, weight: 400, color: INK};
const KEY = {...NAME, weight: 600};
const TYPE = {size: SIZE * 0.9, font: FONT, weight: 400, color: MUTED};
const HEAD = {size: TITLE, font: FONT, weight: 700, color: INK};
const SCHEMA = {...HEAD, weight: 400, color: MUTED};
const NOTE = {...TYPE, weight: 'italic 400'};

const short = (value, most) => (value.length > most ? value.slice(0, most - 1) + '…' : value);

// node.data is a table from readSchema(), with `joined`, the names of the columns that foreign
// keys join. Those columns get ends.
export function tableLook(node) {
  const {name, schema, columns, partitions, joined, qualified, virtual} = node.data;
  const types = columns.map(column => short(column.type, LONGEST_TYPE));
  // Under the columns, in italics: what kind of table it is when it is not a plain one
  const notes = [];
  if (virtual) notes.push(`${virtual} virtual table`);
  if (partitions.length) notes.push(`${partitions.length} ${partitions.length === 1 ? 'partition' : 'partitions'}`);
  const width = Math.max(LEAST,
    ...notes.map(note => PAD * 2 + textSize(note, NOTE)[0]),
    PAD * 2 + textSize(name, HEAD)[0] + (qualified && schema ? textSize(schema + '.', SCHEMA)[0] : 0),
    ...columns.map((column, i) => PAD * 2 + textSize(column.name, column.primary ? KEY : NAME)[0] + GAP + textSize(types[i], TYPE)[0]));

  // The head is made before the title. A mark made before the first mark that the port is around
  // is drawn under the port's paper, and the title has to show.
  const head = shape('rect', {size: [width, ROW * 1.25], color: 0});
  const title = qualified && schema
    ? stack('right', [text(schema + '.', SCHEMA), text(name, HEAD)], {align: 'baseline'})
    : text(name, HEAD);
  pin(title, head, 'inside-left', {gap: PAD});
  const rule = shape('rect', {size: [width, 0.08], color: INK});

  const rows = columns.map((column, i) => {
    const row = shape('rect', {size: [width, ROW], color: 0});
    const words = text(column.name, column.primary ? KEY : NAME);
    pin(words, row, 'inside-left', {gap: PAD});
    if (column.primary) {
      // The underline sits a little under the line the letters stand on.
      pin(shape('rect', {size: [textSize(column.name, KEY)[0], 0.07], color: INK, fadeWith: words}), words, 'baseline', {anchor: 'top', offset: [0, -0.18]});
    }
    pin(text(types[i], TYPE), row, 'inside-right', {gap: PAD});
    if (joined.has(column.name)) {
      // A link ends on a line along the row's side, short of its edges: where it meets a row
      // straight, and lines that reach one row stay apart
      for (const side of ['left', 'right']) {
        pin(shape('rect', {size: [0, ROW - 0.6], color: 0, end: column.name}), row, side, {anchor: 'center'});
      }
    }
    return row;
  });
  const parts = [head, rule, ...rows];
  for (const note of notes) {
    const more = shape('rect', {size: [width, ROW], color: 0});
    pin(text(note, NOTE), more, 'inside-left', {gap: PAD});
    parts.push(more);
  }
  const port = shape('box', {color: PAPER, corner: 0.3, stroke: {width: 0.1, color: INK}});
  return around(port, stack('down', parts), [0, 0.2]);
}

// How a foreign key's ends look, in crow's foot notation as schema tools draw it. At the row of
// the key, how many rows may point at one row: many (a crow's foot, its toes in the row) or, for a
// key that is unique, one (a bar). At the row it points at, how many rows each row points at:
// exactly one (two bars), or none or one (a bar and a circle) when the key may be null.
const LINE = {width: 0.12, color: INK};
const bar = (at, along) => ({mark: shape('rect', {size: [0.12, 1.2], color: INK}), at, offset: [along, 0], turn: true});
const ring = (at, along) => ({mark: shape('disc', {size: 0.75, color: PAPER, stroke: LINE}), at, offset: [along, 0], turn: true});

export function keyLook(link) {
  const {one, optional} = link.data;
  const many = () => ({mark: shape('diamond', {size: [1.6, 1.2], color: 0, stroke: LINE, sweep: [0, 180]}), at: 0, turn: true});
  return [one ? bar(0, 0.6) : many(), bar(1, -0.6), optional ? ring(1, -1.35) : bar(1, -1)];
}
