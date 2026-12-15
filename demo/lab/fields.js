// Looks read fields; files have attributes. A look names the fields it reads:
//
//   export const fields = {
//     name: {about: 'the package name', also: ['label', 'title'], required: true},
//     group: {about: 'what colors the card', also: ['community'], kind: 'category'},
//     facts: {about: 'more values', many: 3}
//   };
//
// and each field takes the attribute of the same name, else the first of its `also` names that
// the nodes have (in any case), unless the visitor picked another attribute (or none). A field
// with `many` takes the attributes no other field took, in the file's order, those that read as
// short values and are not about the drawing (x, y, color...), up to that many. A file fits a
// look when every `required` field finds an attribute. `fallback: 'id'` fills a field with the
// node's id when no attribute does.
//
// The graph the lab draws holds the looks' fields: node.data[field] is the value of the
// attribute that the field took (for a `many` field, a list of [attribute, value]). The lab adds
// `color` (from the look's category field, if it has one: see main.js) and `degree` ({in, out}).

// Attributes that tell how a file was drawn, not what its nodes are
const DRAWING = new Set(['x', 'y', 'z', 'pos', 'color', 'fillcolor', 'fontcolor', 'size', 'shape', 'style', 'width', 'height', 'thickness', 'parent', 'subgraph', 'fontsize', 'fontname', 'penwidth', 'viz', 'r', 'g', 'b']);
export const RESERVED = ['color', 'degree'];

// What each attribute of the nodes holds: how many nodes have it, how many distinct values, and
// whether its values are short (a median of at most 24 characters)
export function describe(items, names) {
  return names.map(name => {
    const lengths = [];
    const distinct = new Set();
    let numbers = 0;
    for (const item of items) {
      const value = item.data[name];
      if (value === undefined || value === null || value === '') continue;
      if (typeof value === 'number') numbers += 1;
      lengths.push(String(value).length);
      if (distinct.size < 1000) distinct.add(value);
    }
    lengths.sort((a, b) => a - b);
    const median = lengths.length ? lengths[lengths.length >> 1] : 0;
    return {name, count: lengths.length, distinct: distinct.size, numeric: numbers === lengths.length && numbers > 0, short: median <= 24};
  });
}

export function matchFields(fields, described, picked = {}) {
  const byLower = new Map(described.map(a => [a.name.toLowerCase(), a.name]));
  const used = new Set();
  const match = {};
  for (const [field, spec] of Object.entries(fields)) {
    if (spec.many) continue;
    if (Object.hasOwn(picked, field)) {
      match[field] = picked[field] || null;
      if (match[field]) used.add(match[field]);
      continue;
    }
    const found = [field, ...(spec.also || [])].map(name => byLower.get(name.toLowerCase())).find(name => name !== undefined && !used.has(name));
    match[field] = found === undefined ? null : found;
    if (found !== undefined) used.add(found);
  }
  for (const [field, spec] of Object.entries(fields)) {
    if (!spec.many) continue;
    if (Object.hasOwn(picked, field)) {
      match[field] = (picked[field] || []).slice(0, spec.many);
      continue;
    }
    match[field] = described.filter(a => !used.has(a.name) && a.short && !DRAWING.has(a.name.toLowerCase())).slice(0, spec.many).map(a => a.name);
  }
  return match;
}

// The required fields that found no attribute
export function missing(fields, match) {
  return Object.entries(fields).filter(([field, spec]) => spec.required && !match[field]).map(([field]) => field);
}

// A node's (or a link's) data as the look reads it
export function fieldsOf(fields, match, item) {
  const data = {};
  for (const [field, spec] of Object.entries(fields)) {
    const taken = match[field];
    if (spec.many) {
      data[field] = taken.map(name => [name, item.data[name]]).filter(([, value]) => value !== undefined && value !== '');
    } else if (taken) {
      data[field] = item.data[taken];
    } else if (spec.fallback === 'id') {
      data[field] = item.id;
    }
  }
  return data;
}

// A value as a card shows it: numbers grouped by thousands, at most four significant digits
export function shown(value) {
  if (typeof value === 'number') {
    if (Number.isInteger(value)) return value.toLocaleString('en-US');
    return Number(value.toPrecision(4)).toLocaleString('en-US', {maximumFractionDigits: 4});
  }
  if (typeof value === 'boolean') return value ? 'yes' : 'no';
  return String(value);
}

// A number of bytes, as npm and file browsers write it
export function bytes(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '';
  if (value < 1000) return `${value} B`;
  const units = ['kB', 'MB', 'GB'];
  let i = -1;
  do {
    value /= 1000;
    i += 1;
  } while (value >= 1000 && i < units.length - 1);
  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[i]}`;
}
