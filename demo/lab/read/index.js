// Reads graph files into one model, whatever their format:
//   {nodes: [{id, data}], links: [{from, to, data}], directed, title, format,
//    attributes: {node: [names], link: [names]}}
// `attributes` lists the names that the nodes' (and the links') data use, in the order the file
// first gives them. A node that only a link names is added without data. A graph is directed when
// its file says so (DOT's digraph, GraphML's and GEXF's default, NetworkX's flag, a lockfile;
// Gephi's CSV links are directed unless their Type says otherwise).
//
// The formats: CSV or TSV (Gephi's tables: give the table of nodes and the table of links
// together), JSON (NetworkX, d3, graphology, Cytoscape.js, ngraph, npm's package-lock.json),
// GraphML, GEXF and DOT. The format is told by the file's extension, else by its first characters.
import {readCsv} from './csv.js';
import {readJson} from './json.js';
import {readGraphml} from './graphml.js';
import {readGexf} from './gexf.js';
import {readDot} from './dot.js';
import {parseXml} from './xml.js';

export const FORMATS = 'CSV, JSON, GraphML, GEXF, DOT, package-lock.json';
export const EXTENSIONS = '.csv,.tsv,.txt,.json,.graphml,.xml,.gexf,.dot,.gv';

// files: [{name, text}]
export function readGraph(files) {
  if (!files.length) throw new Error('No file to read');
  const tables = [], graphs = [];
  for (const file of files) {
    const format = formatOf(file.name || '', file.text);
    try {
      if (format === 'csv') tables.push(readCsv(file.text));
      else graphs.push(readOne(format, file.text));
    } catch (error) {
      throw new Error(files.length > 1 ? `${file.name}: ${error.message}` : error.message, {cause: error});
    }
  }
  if (graphs.length + (tables.length ? 1 : 0) > 1) {
    throw new Error('Give one graph at a time: a CSV table of nodes may come with a table of links, but other files come alone');
  }
  const model = graphs.length ? graphs[0] : fromTables(tables);
  return complete(model);
}

export function formatOf(name, text) {
  const extension = (name.match(/\.(\w+)$/) || [])[1];
  const byExtension = {csv: 'csv', tsv: 'csv', json: 'json', graphml: 'graphml', gexf: 'gexf', dot: 'dot', gv: 'dot'};
  if (extension && byExtension[extension.toLowerCase()]) return byExtension[extension.toLowerCase()];
  const start = text.replace(/^\uFEFF/, '').trimStart();
  if (start[0] === '{' || start[0] === '[') return 'json';
  if (start[0] === '<') {
    const head = start.slice(0, 2000);
    if (/<graphml[\s>]/.test(head)) return 'graphml';
    if (/<gexf[\s>]/.test(head)) return 'gexf';
    return 'xml';
  }
  if (/^(strict\s+)?(di)?graph[\s{"]/i.test(start) || /^\/\/|^\/\*|^#/.test(start)) return 'dot';
  return 'csv';
}

function readOne(format, text) {
  if (format === 'json') {
    let value;
    try {
      value = JSON.parse(text);
    } catch (error) {
      throw new Error(`JSON: ${error.message}`, {cause: error});
    }
    return readJson(value);
  }
  if (format === 'graphml') return readGraphml(text);
  if (format === 'gexf') return readGexf(text);
  if (format === 'dot') return readDot(text);
  // An .xml file: GraphML or GEXF by its root
  const root = parseXml(text);
  if (root.local === 'graphml') return readGraphml(root);
  if (root.local === 'gexf') return readGexf(root);
  throw new Error(`XML: <${root.name}> is not a graph format read here (${FORMATS})`);
}

function fromTables(tables) {
  const nodes = [], links = [];
  const attributes = {node: [], link: []};
  for (const table of tables) {
    if (table.nodes) {
      nodes.push(...table.nodes);
      attributes.node.push(...table.attributes.node);
    } else {
      links.push(...table.links);
      attributes.link.push(...table.attributes.link);
    }
  }
  if (!links.length && !nodes.length) throw new Error('CSV: the tables have no rows');
  // (Gephi's links are directed unless their Type says otherwise)
  return {nodes, links, directed: true, format: tables.length > 1 ? 'CSV tables' : 'CSV table', attributes};
}

// Nodes that only links name, the attributes in order, and no two nodes with one id
function complete(model) {
  const byId = new Map();
  for (const node of model.nodes) {
    const old = byId.get(node.id);
    if (old) Object.assign(old.data, node.data);
    else byId.set(node.id, {id: node.id, data: node.data || {}});
  }
  for (const link of model.links) {
    for (const id of [link.from, link.to]) if (!byId.has(id)) byId.set(id, {id, data: {}});
  }
  const nodes = [...byId.values()];
  return {
    ...model,
    nodes,
    links: model.links.map(link => ({from: link.from, to: link.to, data: link.data || {}})),
    // (directed only when the file says so: d3's and Cytoscape's JSON don't)
    directed: model.directed === true,
    attributes: {node: namesOf(nodes, model.attributes && model.attributes.node), link: namesOf(model.links, model.attributes && model.attributes.link)}
  };
}

function namesOf(items, given) {
  const names = new Set(given || []);
  for (const item of items) for (const name in item.data || {}) names.add(name);
  // (only names that some item has)
  return [...names].filter(name => items.some(item => item.data && item.data[name] !== undefined));
}
