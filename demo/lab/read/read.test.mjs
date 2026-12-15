// node --test lab/read/ (from demo/)
import test from 'node:test';
import assert from 'node:assert/strict';
import {readGraph, formatOf} from './index.js';
import {parseXml} from './xml.js';

const read = (text, name = '') => readGraph([{name, text}]);
const ids = model => model.nodes.map(node => node.id);
const ends = model => model.links.map(link => link.from + '>' + link.to);

test('CSV: a table of links and a table of nodes, as Gephi writes them', () => {
  const model = readGraph([
    {name: 'edges.csv', text: 'Source,Target,Type,Weight\na,b,Directed,2\nb,c,Undirected,1.5\n'},
    {name: 'nodes.csv', text: 'Id,Label,year,"note, quoted"\na,Alpha,1999,"x, ""y"""\nb,Beta,2001,\n'}
  ]);
  assert.deepEqual(ids(model), ['a', 'b', 'c']);
  assert.deepEqual(ends(model), ['a>b', 'b>c']);
  assert.deepEqual(model.nodes[0].data, {label: 'Alpha', year: 1999, 'note, quoted': 'x, "y"'});
  assert.deepEqual(model.links[0].data, {weight: 2});
  assert.deepEqual(model.links[1].data, {weight: 1.5, directed: false});
  assert.deepEqual(model.attributes.node, ['label', 'year', 'note, quoted']);
  assert.equal(model.directed, true);
});

test('CSV: semicolons and tabs, CRLF and a byte order mark', () => {
  assert.deepEqual(ends(read('﻿source;target\r\n1;2\r\n2;3', 'x.csv')), ['1>2', '2>3']);
  assert.deepEqual(ends(read('Source\tTarget\nx\ty\n', 'x.tsv')), ['x>y']);
  assert.throws(() => read('name,age\nbob,3', 'x.csv'), /needs an Id column/);
});

test('JSON: NetworkX node_link_data, with links or edges', () => {
  const model = read(JSON.stringify({directed: false, multigraph: false, graph: {name: 'G'}, nodes: [{id: 1, club: 'Mr. Hi'}, {id: 2, club: 'Officer'}], edges: [{source: 1, target: 2, weight: 4}]}));
  assert.deepEqual(ids(model), ['1', '2']);
  assert.deepEqual(model.nodes[0].data, {club: 'Mr. Hi'});
  assert.deepEqual(model.links[0], {from: '1', to: '2', data: {weight: 4}});
  assert.equal(model.directed, false);
  assert.equal(model.title, 'G');
  assert.equal(model.format, 'NetworkX JSON');
});

test('JSON: d3, where links name nodes by index and value is the weight', () => {
  const model = read(JSON.stringify({nodes: [{name: 'Myriel', group: 1}, {name: 'Napoleon', group: 1}], links: [{source: 1, target: 0, value: 1}]}));
  assert.deepEqual(ids(model), ['Myriel', 'Napoleon']);
  assert.deepEqual(model.links[0], {from: 'Napoleon', to: 'Myriel', data: {weight: 1}});
  assert.deepEqual(model.nodes[0].data, {name: 'Myriel', group: 1});
  assert.throws(() => read(JSON.stringify({nodes: [{name: 'a'}], links: [{source: 0, target: 5}]})), /points at node 5/);
});

test('JSON: graphology, Cytoscape.js and ngraph', () => {
  const g = read(JSON.stringify({options: {type: 'undirected'}, attributes: {name: 'K'}, nodes: [{key: 'a', attributes: {size: 3}}, {key: 'b'}], edges: [{source: 'a', target: 'b', attributes: {w: 1}}]}));
  assert.deepEqual(ends(g), ['a>b']);
  assert.deepEqual(g.nodes[0].data, {size: 3});
  assert.equal(g.directed, false);
  assert.equal(g.format, 'graphology JSON');
  const c = read(JSON.stringify({elements: {nodes: [{data: {id: 'p', name: 'Parent'}}, {data: {id: 'k', parent: 'p'}, position: {x: 4, y: 5}}], edges: [{data: {id: 'e', source: 'p', target: 'k', label: 'has'}}]}}));
  assert.deepEqual(ends(c), ['p>k']);
  assert.deepEqual(c.nodes[1].data, {parent: 'p', x: 4, y: 5});
  assert.deepEqual(c.links[0].data, {label: 'has'});
  const flat = read(JSON.stringify([{group: 'nodes', data: {id: 'a'}}, {group: 'edges', data: {source: 'a', target: 'b'}}]));
  assert.deepEqual(ids(flat), ['a', 'b']);
  const n = read(JSON.stringify({nodes: [{id: 'a', data: {x: 1}}, {id: 'b', data: 5}], links: [{fromId: 'a', toId: 'b', data: 'knows'}]}));
  assert.deepEqual(n.nodes[1].data, {value: 5});
  assert.deepEqual(n.links[0].data, {value: 'knows'});
});

test('JSON: an npm package-lock.json is the tree a project installs', () => {
  const lock = {
    name: 'app', version: '1.0.0', lockfileVersion: 3,
    packages: {
      '': {name: 'app', version: '1.0.0', dependencies: {a: '^1.0.0', '@s/b': '~2.0.0'}, devDependencies: {tool: '1'}},
      'node_modules/a': {version: '1.2.0', license: 'MIT', dependencies: {c: '^3.0.0'}},
      'node_modules/a/node_modules/c': {version: '3.1.0', license: 'ISC'},
      'node_modules/@s/b': {version: '2.0.1', license: 'Apache-2.0', dependencies: {c: '^4.0.0', a: '^1.0.0'}, optionalDependencies: {gone: '1'}},
      'node_modules/c': {version: '4.0.0', license: 'MIT'},
      'node_modules/tool': {version: '1.0.0', dev: true}
    }
  };
  const model = read(JSON.stringify(lock), 'package-lock.json');
  assert.deepEqual(ids(model).sort(), ['@s/b@2.0.1', 'a@1.2.0', 'app@1.0.0', 'c@3.1.0', 'c@4.0.0']);
  assert.deepEqual(ends(model).sort(), ['@s/b@2.0.1>a@1.2.0', '@s/b@2.0.1>c@4.0.0', 'a@1.2.0>c@3.1.0', 'app@1.0.0>@s/b@2.0.1', 'app@1.0.0>a@1.2.0']);
  assert.deepEqual(model.nodes.find(node => node.id === '@s/b@2.0.1').data, {name: '@s/b', version: '2.0.1', license: 'Apache-2.0'});
  assert.equal(model.links.find(link => link.to === 'c@4.0.0').data.range, '^4.0.0');
  assert.throws(() => read(JSON.stringify({lockfileVersion: 1, dependencies: {}})), /npm 7 and later/);
});

test('GraphML: keys with types and defaults, nested graphs, ports and yEd labels', () => {
  const text = `<?xml version="1.0" encoding="UTF-8"?>
<!-- a comment -->
<graphml xmlns="http://graphml.graphdrawing.org/xmlns" xmlns:y="http://www.yworks.com/xml/graphml">
  <key id="d0" for="node" attr.name="color" attr.type="string"><default>yellow</default></key>
  <key id="d1" for="edge" attr.name="weight" attr.type="double"/>
  <key id="d2" for="node" yfiles.type="nodegraphics"/>
  <key id="d3" for="node" attr.name="ok" attr.type="boolean"/>
  <graph id="G" edgedefault="undirected">
    <node id="n0"><data key="d0">green &amp; blue</data><data key="d3">true</data></node>
    <node id="n1"><data key="d2"><y:ShapeNode><y:Geometry x="10" y="20" width="30" height="10"/><y:NodeLabel>Hello <![CDATA[world]]></y:NodeLabel></y:ShapeNode></data></node>
    <node id="g"><graph id="g:" edgedefault="undirected"><node id="g::n2"/></graph></node>
    <edge source="n0" target="n1" sourceport="east" directed="true"><data key="d1">1.5</data></edge>
    <edge source="n1" target="g::n2"/>
  </graph>
</graphml>`;
  const model = read(text, 'x.graphml');
  assert.deepEqual(ids(model), ['n0', 'n1', 'g', 'g::n2']);
  assert.deepEqual(model.nodes[0].data, {color: 'green & blue', ok: true});
  assert.deepEqual(model.nodes[1].data, {label: 'Hello world', x: 25, y: 25, color: 'yellow'});
  assert.equal(model.nodes[3].data.parent, 'g');
  assert.deepEqual(model.links[0].data, {weight: 1.5, fromPort: 'east', directed: true});
  assert.equal(model.directed, false);
  assert.equal(formatOf('graph.xml', text), 'graphml');
  assert.deepEqual(ids(read(text, 'graph.xml')), ids(model));
});

test('GEXF: attributes by title, viz, nested nodes and edge types', () => {
  const text = `<?xml version="1.0" encoding="UTF-8"?>
<gexf xmlns="http://gexf.net/1.3" xmlns:viz="http://gexf.net/1.3/viz" version="1.3">
  <meta><description>Two papers</description></meta>
  <graph defaultedgetype="directed">
    <attributes class="node"><attribute id="0" title="year" type="integer"/><attribute id="1" title="field" type="string"><default>math</default></attribute></attributes>
    <attributes class="edge"><attribute id="0" title="kind" type="string"/></attributes>
    <nodes>
      <node id="a" label="Paper A"><attvalues><attvalue for="0" value="1998"/><attvalue for="1" value="physics"/></attvalues><viz:color r="255" g="0" b="16"/><viz:position x="1.5" y="-2" z="0"/><viz:size value="7"/></node>
      <node id="b" label="Paper B"><nodes><node id="b1" label="Part"/></nodes></node>
    </nodes>
    <edges><edge id="0" source="a" target="b" weight="2" type="undirected"><attvalues><attvalue for="0" value="cites"/></attvalues></edge></edges>
  </graph>
</gexf>`;
  const model = read(text);
  assert.deepEqual(ids(model), ['a', 'b', 'b1']);
  assert.deepEqual(model.nodes[0].data, {label: 'Paper A', year: 1998, field: 'physics', color: '#ff0010', x: 1.5, y: -2, size: 7});
  assert.deepEqual(model.nodes[1].data, {label: 'Paper B', field: 'math'});
  assert.equal(model.nodes[2].data.parent, 'b');
  assert.deepEqual(model.links[0].data, {weight: 2, directed: false, kind: 'cites'});
  assert.equal(model.title, 'Two papers');
});

test('DOT: defaults in scope, subgraphs, ports, chains, positions', () => {
  const model = read(`digraph deps {
    node [shape=box, color="gray"];
    "lib/a.js" [label="a.js\\nlib", lines=120];
    "lib/a.js":out -> b -> c [label="uses"];
    subgraph cluster_ui { label="UI"; node [color=blue]; d; e [pos="3,4!"]; }
    d -> {b c}
  }`);
  assert.deepEqual(ids(model), ['lib/a.js', 'b', 'c', 'd', 'e']);
  assert.deepEqual(model.nodes[0].data, {shape: 'box', color: 'gray', label: 'a.js lib', lines: 120});
  assert.deepEqual(model.links.map(link => [link.from, link.to, link.data]), [
    ['lib/a.js', 'b', {label: 'uses', fromPort: 'out'}],
    ['b', 'c', {label: 'uses'}],
    ['d', 'b', {}],
    ['d', 'c', {}]
  ]);
  assert.deepEqual(model.nodes[3].data, {shape: 'box', color: 'blue', subgraph: 'cluster_ui'});
  assert.equal(model.nodes[4].data.x, 3);
  assert.equal(model.title, 'deps');
  assert.equal(read('graph { a -- b }').directed, false);
  assert.throws(() => read('digraph { a -> }'), /^Error: DOT, line 1/);
});

test('formats by extension, then by the first characters', () => {
  assert.equal(formatOf('a.gv', ''), 'dot');
  assert.equal(formatOf('', '  {"nodes": []}'), 'json');
  assert.equal(formatOf('', 'strict digraph {}'), 'dot');
  assert.equal(formatOf('', '<gexf version="1.3">'), 'gexf');
  assert.equal(formatOf('', 'Source,Target'), 'csv');
  assert.throws(() => readGraph([{name: 'a.dot', text: 'graph {a--b}'}, {name: 'b.dot', text: 'graph {c--d}'}]), /one graph at a time/);
});

test('XML: errors name their line', () => {
  assert.throws(() => parseXml('<a>\n<b></a>'), /line 2: <\/a> closes <b>/);
  assert.throws(() => parseXml('<a x=1/>'), /quoted value/);
  assert.equal(parseXml('<!DOCTYPE x [<!ENTITY y "z">]><r a=\'&#x41;&lt;\'/>').attributes.a, 'A<');
});
