// DOT, Graphviz's language, as Bazel, Go, pprof, terraform graph, madge and many more write it.
// A node's attributes (label, shape, color, ...) become its data, with the defaults of
// `node [...]` statements in scope; a link's likewise. A node first named inside a subgraph gets
// `subgraph`, the subgraph's id (a cluster_ is a group in Graphviz). A port (a:p1) on a link's end
// becomes its `fromPort` or `toPort`. `pos="x,y"` gives `x` and `y`. An HTML label is kept as
// its markup.
import parseDot from 'dotparser';
import {valueOf} from './values.js';

export function readDot(text) {
  let graphs;
  try {
    graphs = parseDot(text);
  } catch (error) {
    const where = error.location ? `, line ${error.location.start.line}` : '';
    throw new Error(`DOT${where}: ${error.message}`, {cause: error});
  }
  const graph = graphs[0];
  if (!graph) throw new Error('DOT: the file has no graph');
  const nodes = new Map();
  const links = [];
  const directed = graph.type === 'digraph';

  const addNode = (id, attributes, scope) => {
    let node = nodes.get(id);
    if (!node) {
      node = {id, data: {...scope.node}};
      if (scope.subgraph !== undefined) node.data.subgraph = scope.subgraph;
      nodes.set(id, node);
    }
    Object.assign(node.data, attributes);
    positionOf(node.data);
    return node;
  };
  // The ends a statement names: a node, or every node of a subgraph
  const endsOf = (item, scope) => {
    if (item.type === 'node_id') {
      addNode(String(item.id), {}, scope);
      return [{id: String(item.id), port: item.port && item.port.id}];
    }
    if (item.type === 'subgraph') return walk(item, scope).map(id => ({id}));
    return [];
  };
  // The ids of the nodes a list of statements names
  const walk = (block, outer) => {
    const scope = {node: {...outer.node}, edge: {...outer.edge}, subgraph: block === graph ? undefined : (block.id !== undefined ? String(block.id) : outer.subgraph)};
    const named = [];
    for (const statement of block.children || []) {
      if (statement.type === 'attr_stmt') {
        if (statement.target === 'node') Object.assign(scope.node, attributesOf(statement.attr_list));
        else if (statement.target === 'edge') Object.assign(scope.edge, attributesOf(statement.attr_list));
      } else if (statement.type === 'node_stmt') {
        const id = String(statement.node_id.id);
        addNode(id, attributesOf(statement.attr_list), scope);
        named.push(id);
      } else if (statement.type === 'edge_stmt') {
        const data = {...scope.edge, ...attributesOf(statement.attr_list)};
        let previous = endsOf(statement.edge_list[0], scope);
        named.push(...previous.map(end => end.id));
        for (let i = 1; i < statement.edge_list.length; ++i) {
          const next = endsOf(statement.edge_list[i], scope);
          named.push(...next.map(end => end.id));
          for (const from of previous) {
            for (const to of next) {
              const linkData = {...data};
              if (from.port) linkData.fromPort = from.port;
              if (to.port) linkData.toPort = to.port;
              links.push({from: from.id, to: to.id, data: linkData});
            }
          }
          previous = next;
        }
      } else if (statement.type === 'subgraph') {
        named.push(...walk(statement, scope));
      }
    }
    return named;
  };
  walk(graph, {node: {}, edge: {}});
  const title = graph.id !== undefined ? String(graph.id) : undefined;
  return {nodes: [...nodes.values()], links, directed, title, format: 'DOT'};
}

function attributesOf(list) {
  const data = {};
  for (const attribute of list || []) {
    if (attribute.type !== 'attr' || attribute.id === undefined) continue;
    const eq = attribute.eq;
    let value = eq && typeof eq === 'object' ? eq.value : valueOf(eq);
    // (Graphviz's line breaks in a label: \n, \l and \r)
    if (attribute.id === 'label' && typeof value === 'string' && !(eq && eq.html)) value = value.replace(/\\[nlr]/g, ' ').trim();
    data[attribute.id] = value;
  }
  return data;
}

// pos="x,y" or "x,y!" (Graphviz's points, y grows up)
function positionOf(data) {
  if (typeof data.pos !== 'string') return;
  const match = data.pos.match(/^\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)/);
  if (!match) return;
  data.x = Number(match[1]);
  data.y = Number(match[2]);
}
