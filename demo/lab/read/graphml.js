// GraphML, as yEd, Gephi, NetworkX, igraph and Cytoscape write it. A <key> declares an
// attribute (attr.name, attr.type, a <default>), and a node's or an edge's <data key> gives its
// value. A node that holds a <graph> is a group: the nodes inside get `parent`, its id. An edge's
// sourceport and targetport become the link's `fromPort` and `toPort`.
//
// yEd keeps a node's label and place in its own markup: a NodeLabel gives `label` and a Geometry
// gives `x` and `y` (the middle of the node; y grows down).
import {parseXml, childrenNamed, childNamed, findNamed} from './xml.js';
import {typedValue} from './values.js';

export function readGraphml(text) {
  const root = typeof text === 'string' ? parseXml(text) : text;
  if (root.local !== 'graphml') throw new Error(`GraphML: the file starts with <${root.name}>, not <graphml>`);
  const keys = new Map();
  for (const key of childrenNamed(root, 'key')) {
    const attributes = key.attributes;
    const fallback = childNamed(key, 'default');
    keys.set(attributes.id, {
      name: attributes['attr.name'] || attributes.id,
      type: attributes['attr.type'],
      for: attributes.for || 'all',
      graphics: !attributes['attr.name'] && !!attributes['yfiles.type'],
      fallback: fallback ? typedValue(fallback.text, attributes['attr.type']) : undefined
    });
  }
  const graph = childNamed(root, 'graph');
  if (!graph) throw new Error('GraphML: the file has no <graph>');
  const directed = graph.attributes.edgedefault !== 'undirected';
  const nodes = [], links = [];

  const dataOf = (element, kind) => {
    const data = {};
    for (const item of childrenNamed(element, 'data')) {
      const key = keys.get(item.attributes.key) || {name: item.attributes.key};
      if (item.children.length) {
        graphicsInto(data, item, kind);
        continue;
      }
      const value = typedValue(item.text, key.type);
      if (value !== undefined && value !== '') data[key.name] = value;
    }
    keys.forEach(key => {
      if (key.fallback !== undefined && (key.for === kind || key.for === 'all') && data[key.name] === undefined) data[key.name] = key.fallback;
    });
    return data;
  };

  const walk = (element, parent) => {
    for (const child of element.children) {
      if (child.local === 'node') {
        const data = dataOf(child, 'node');
        if (parent !== undefined) data.parent = parent;
        const id = child.attributes.id;
        if (id === undefined) throw new Error('GraphML: a <node> has no id');
        nodes.push({id, data});
        const inner = childNamed(child, 'graph');
        if (inner) walk(inner, id);
      } else if (child.local === 'edge') {
        const {source, target, sourceport, targetport} = child.attributes;
        if (source === undefined || target === undefined) throw new Error('GraphML: an <edge> needs a source and a target');
        const data = dataOf(child, 'edge');
        if (sourceport) data.fromPort = sourceport;
        if (targetport) data.toPort = targetport;
        if (child.attributes.directed !== undefined && (child.attributes.directed === 'true') !== directed) data.directed = child.attributes.directed === 'true';
        links.push({from: source, to: target, data});
      } else if (child.local === 'hyperedge') {
        throw new Error('GraphML: hyperedges (links of more than two nodes) are not read');
      }
    }
  };
  walk(graph, undefined);
  const title = graphTitle(graph, keys);
  return {nodes, links, directed, title, format: 'GraphML'};
}

// yEd's label, place and color
function graphicsInto(data, item, kind) {
  const label = findNamed(item, kind === 'edge' ? 'EdgeLabel' : 'NodeLabel');
  if (label && label.text.trim() && data.label === undefined) data.label = label.text.trim();
  const geometry = kind === 'node' && findNamed(item, 'Geometry');
  if (geometry) {
    const {x, y, width, height} = geometry.attributes;
    if (x !== undefined && y !== undefined) {
      data.x = Number(x) + Number(width || 0) / 2;
      data.y = Number(y) + Number(height || 0) / 2;
    }
  }
  const fill = kind === 'node' && findNamed(item, 'Fill');
  if (fill && fill.attributes.color && data.color === undefined) data.color = fill.attributes.color;
}

function graphTitle(graph, keys) {
  for (const item of childrenNamed(graph, 'data')) {
    const key = keys.get(item.attributes.key);
    if (key && /^(name|title|label)$/i.test(key.name) && item.text.trim()) return item.text.trim();
  }
  return undefined;
}
