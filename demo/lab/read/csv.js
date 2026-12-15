// Tables of nodes and links, as Gephi reads and writes them: a table of nodes has an Id column
// (and Label, and any others); a table of links has Source and Target columns (and Type:
// Directed or Undirected, Weight, Label, and any others). Column names are matched in any case.
// The separator is a comma, a semicolon or a tab: whichever the header has most of.
import {valueOf} from './values.js';

export function readTable(text) {
  text = text.replace(/^\uFEFF/, '');
  const rows = parseRows(text, separatorOf(text));
  if (!rows.length) throw new Error('CSV: the file is empty');
  const columns = rows[0].map(name => name.trim());
  const records = [];
  for (let r = 1; r < rows.length; ++r) {
    const row = rows[r];
    if (row.length === 1 && row[0].trim() === '') continue;
    const record = {};
    columns.forEach((column, c) => {
      const value = valueOf(row[c]);
      if (value !== undefined && column) record[column] = value;
    });
    records.push(record);
  }
  return {columns, records};
}

// What a table holds: {nodes} for a table of nodes, {links} for a table of links
export function readCsv(text) {
  const {columns, records} = readTable(text);
  const find = name => columns.find(column => column.toLowerCase() === name);
  const source = find('source'), target = find('target');
  if (source && target) {
    const type = find('type');
    const links = records.filter(record => record[source] !== undefined && record[target] !== undefined).map(record => {
      const data = {};
      for (const column of columns) {
        if (column === source || column === target || column === type || record[column] === undefined) continue;
        data[column.toLowerCase() === 'weight' ? 'weight' : column.toLowerCase() === 'label' ? 'label' : column] = record[column];
      }
      if (type && /^undirected$/i.test(String(record[type]))) data.directed = false;
      return {from: String(record[source]), to: String(record[target]), data};
    });
    return {links, attributes: {link: columns.filter(c => c !== source && c !== target && c !== type)}};
  }
  const id = find('id');
  if (!id) throw new Error(`CSV: a table of nodes needs an Id column, a table of links Source and Target columns. This one has ${columns.map(c => JSON.stringify(c)).join(', ')}`);
  const nodes = records.filter(record => record[id] !== undefined).map(record => {
    const data = {};
    for (const column of columns) {
      if (column === id || record[column] === undefined) continue;
      data[column.toLowerCase() === 'label' ? 'label' : column] = record[column];
    }
    return {id: String(record[id]), data};
  });
  return {nodes, attributes: {node: columns.filter(c => c !== id).map(c => (c.toLowerCase() === 'label' ? 'label' : c))}};
}

function separatorOf(text) {
  const header = text.slice(0, text.search(/\r?\n|$/));
  const outside = header.replace(/"[^"]*"/g, '');
  const counts = [',', ';', '\t'].map(separator => [separator, outside.split(separator).length - 1]);
  counts.sort((a, b) => b[1] - a[1]);
  return counts[0][1] > 0 ? counts[0][0] : ',';
}

// RFC 4180: quoted fields may hold separators, line breaks and "" for a quote
function parseRows(text, separator) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; ++i) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i += 1; } else quoted = false;
      } else field += c;
    } else if (c === '"' && field === '') {
      quoted = true;
    } else if (c === separator) {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else field += c;
  }
  if (quoted) throw new Error('CSV: a quoted field is not closed');
  if (field !== '' || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}
