// GEXF, Gephi's own format (1.1 to 1.3). <attributes class="node"> declares attributes (id,
// title, type, a default) and a node's <attvalues> give their values, named by title. A node's
// label is `label`; Gephi's viz extension gives `color` ('#rrggbb'), `size`, and `x` and `y`
// (y grows up). A node inside another node's <nodes>, or with a pid, gets `parent`. An edge has
// `weight` and `label` when the file gives them; type="undirected" on an edge of a directed
// graph (or the other way) gives the link `directed`.
import {parseXml, childrenNamed, childNamed} from './xml.js';
import {typedValue} from './values.js';

export function readGexf(text) {
  const root = typeof text === 'string' ? parseXml(text) : text;
  if (root.local !== 'gexf') throw new Error(`GEXF: the file starts with <${root.name}>, not <gexf>`);
  const graph = childNamed(root, 'graph');
  if (!graph) throw new Error('GEXF: the file has no <graph>');
  const directed = graph.attributes.defaultedgetype !== 'undirected';
  const declared = {node: new Map(), edge: new Map()};
  for (const list of childrenNamed(graph, 'attributes')) {
    const kind = list.attributes.class === 'edge' ? 'edge' : 'node';
    for (const attribute of childrenNamed(list, 'attribute')) {
      const fallback = childNamed(attribute, 'default');
      declared[kind].set(attribute.attributes.id, {
        title: attribute.attributes.title || attribute.attributes.id,
        type: attribute.attributes.type,
        fallback: fallback ? typedValue(fallback.text, attribute.attributes.type) : undefined
      });
    }
  }
  const valuesInto = (data, element, kind) => {
    const values = childNamed(element, 'attvalues');
    for (const value of values ? childrenNamed(values, 'attvalue') : []) {
      const id = value.attributes.for !== undefined ? value.attributes.for : value.attributes.id;
      const attribute = declared[kind].get(id) || {title: id};
      const typed = typedValue(value.attributes.value, attribute.type);
      if (typed !== undefined && typed !== '') data[attribute.title] = typed;
    }
    declared[kind].forEach(attribute => {
      if (attribute.fallback !== undefined && data[attribute.title] === undefined) data[attribute.title] = attribute.fallback;
    });
  };

  const nodes = [];
  const walk = (list, parent) => {
    for (const node of childrenNamed(list, 'node')) {
      const id = node.attributes.id;
      if (id === undefined) throw new Error('GEXF: a <node> has no id');
      const data = {};
      if (node.attributes.label !== undefined) data.label = node.attributes.label;
      valuesInto(data, node, 'node');
      vizInto(data, node);
      const pid = node.attributes.pid !== undefined ? node.attributes.pid : parent;
      if (pid !== undefined) data.parent = pid;
      nodes.push({id, data});
      const inner = childNamed(node, 'nodes');
      if (inner) walk(inner, id);
    }
  };
  const nodeList = childNamed(graph, 'nodes');
  if (nodeList) walk(nodeList, undefined);

  const links = [];
  const edgeList = childNamed(graph, 'edges');
  for (const edge of edgeList ? childrenNamed(edgeList, 'edge') : []) {
    const {source, target, type, label, weight} = edge.attributes;
    if (source === undefined || target === undefined) throw new Error('GEXF: an <edge> needs a source and a target');
    const data = {};
    if (label !== undefined) data.label = label;
    if (weight !== undefined && Number.isFinite(Number(weight))) data.weight = Number(weight);
    if (type && (type !== 'undirected') !== directed) data.directed = type !== 'undirected';
    valuesInto(data, edge, 'edge');
    vizInto(data, edge);
    links.push({from: source, to: target, data});
  }
  const meta = childNamed(root, 'meta');
  const description = meta && childNamed(meta, 'description');
  return {nodes, links, directed, title: description ? description.text.trim() : undefined, format: 'GEXF'};
}

function vizInto(data, element) {
  for (const child of element.children) {
    const a = child.attributes;
    if (child.local === 'color' && data.color === undefined) {
      if (a.hex) data.color = a.hex;
      else if (a.r !== undefined) data.color = '#' + [a.r, a.g, a.b].map(c => Number(c).toString(16).padStart(2, '0')).join('');
    } else if (child.local === 'position' && a.x !== undefined && data.x === undefined) {
      data.x = Number(a.x);
      data.y = Number(a.y);
    } else if (child.local === 'size' && a.value !== undefined && data.size === undefined) {
      data.size = Number(a.value);
    } else if (child.local === 'thickness' && a.value !== undefined && data.thickness === undefined) {
      data.thickness = Number(a.value);
    }
  }
}
