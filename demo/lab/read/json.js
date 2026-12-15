// Graphs in JSON, in the shapes that tools write:
//   NetworkX's node_link_data: {directed, graph, nodes: [{id, ...}], links or edges: [{source, target, ...}]}
//   d3's: {nodes: [{id or name, ...}], links: [{source, target, value}]}, where source and
//     target may be the indexes of nodes that have no id
//   graphology's: {options: {type}, nodes: [{key, attributes}], edges: [{source, target, attributes, undirected}]}
//   Cytoscape.js's: {elements: [{data: {id}}, {data: {source, target}}]} or {elements: {nodes, edges}}
//   ngraph's (ngraph.tojson): {nodes: [{id, data}], links: [{fromId, toId, data}]}
//   npm's package-lock.json: see lockfile.js
import {readLockfile} from './lockfile.js';

export function readJson(value) {
  if (value && typeof value === 'object' && value.lockfileVersion !== undefined) return readLockfile(value);
  if (Array.isArray(value) || (value && value.elements)) return cytoscape(value);
  if (!value || !Array.isArray(value.nodes)) {
    throw new Error('JSON: a graph has a list of nodes ("nodes", or Cytoscape\'s "elements"), and this file has none');
  }
  const edges = value.links || value.edges || [];
  if (!Array.isArray(edges)) throw new Error('JSON: "links" (or "edges") is a list');
  const sample = value.nodes[0] || {};
  if (sample.key !== undefined && (sample.attributes !== undefined || edges.every(e => e.attributes !== undefined || e.source !== undefined))) return graphology(value);
  if (edges.length && edges[0].fromId !== undefined) return ngraph(value);
  return nodeLink(value, edges);
}

function nodeLink(value, edges) {
  const byIndex = value.nodes.every(node => node.id === undefined);
  const nodes = value.nodes.map((node, i) => {
    const data = {...node};
    delete data.id;
    // (d3 writes its simulation's state into the nodes: their positions stay)
    if (data.vx !== undefined) for (const key of ['index', 'vx', 'vy', 'fx', 'fy']) delete data[key];
    const id = byIndex ? (node.name !== undefined ? node.name : i) : node.id;
    return {id: String(id), data};
  });
  const endOf = end => {
    if (end && typeof end === 'object') end = end.id !== undefined ? end.id : end.index;
    if (byIndex && typeof end === 'number') {
      if (!nodes[end]) throw new Error(`JSON: a link points at node ${end}, and there are ${nodes.length}`);
      return nodes[end].id;
    }
    return String(end);
  };
  const links = edges.map(edge => {
    const data = {...edge};
    delete data.source;
    delete data.target;
    if (data.value !== undefined && data.weight === undefined) {
      data.weight = data.value;
      delete data.value;
    }
    return {from: endOf(edge.source), to: endOf(edge.target), data};
  });
  const title = value.graph && (value.graph.name || value.graph.title);
  return {nodes, links, directed: value.directed, title, format: value.graph !== undefined || value.directed !== undefined ? 'NetworkX JSON' : 'd3 JSON', meta: value.graph};
}

function graphology(value) {
  const nodes = value.nodes.map(node => ({id: String(node.key), data: {...(node.attributes || {})}}));
  const type = value.options && value.options.type;
  const links = (value.edges || []).map(edge => {
    const data = {...(edge.attributes || {})};
    if (edge.undirected) data.directed = false;
    return {from: String(edge.source), to: String(edge.target), data};
  });
  const attributes = value.attributes || {};
  return {nodes, links, directed: type === 'directed', title: attributes.name || attributes.title, format: 'graphology JSON', meta: attributes};
}

function ngraph(value) {
  const wrap = data => (data && typeof data === 'object' ? {...data} : data === undefined ? {} : {value: data});
  const nodes = value.nodes.map(node => ({id: String(node.id), data: wrap(node.data)}));
  const links = value.links.map(link => ({from: String(link.fromId), to: String(link.toId), data: wrap(link.data)}));
  return {nodes, links, format: 'ngraph JSON'};
}

function cytoscape(value) {
  let elements = Array.isArray(value) ? value : value.elements;
  if (!Array.isArray(elements)) elements = [...(elements.nodes || []), ...(elements.edges || [])];
  const nodes = [], links = [];
  for (const element of elements) {
    const data = {...(element.data || {})};
    const isEdge = element.group === 'edges' || (element.group !== 'nodes' && data.source !== undefined && data.target !== undefined);
    if (isEdge) {
      const from = String(data.source), to = String(data.target);
      delete data.source;
      delete data.target;
      delete data.id;
      links.push({from, to, data});
    } else {
      if (data.id === undefined) throw new Error('JSON: a Cytoscape node has no data.id');
      const id = String(data.id);
      delete data.id;
      if (element.position && data.x === undefined) {
        data.x = element.position.x;
        data.y = element.position.y;
      }
      nodes.push({id, data});
    }
  }
  const title = !Array.isArray(value) && value.data && (value.data.name || value.data.title);
  return {nodes, links, title, format: 'Cytoscape JSON'};
}
