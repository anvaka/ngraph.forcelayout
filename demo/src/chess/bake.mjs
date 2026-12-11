// Computes the layout of the chess openings map ahead of time, so the page shows the map at
// once and every visitor sees the same one:
//
//   node demo/src/chess/bake.mjs
//
// It runs the layout the page would run (shape.js) until it is stable and writes where each
// opening ended up to demo/public/graphs/data/chess-openings.layout.json. Run it again after
// the openings or shape.js change. Without the file the page runs the layout itself.
import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import addSizes from '../../../modules/sizes/index.js';
import placeNodes from '../../../modules/pivot/index.js';
import {createMapLayout} from './shape.js';

const require = createRequire(import.meta.url);
const createGraph = require('ngraph.graph');
const createLayout = require('../../../index.js');

const data = fileURLToPath(new URL('../../public/graphs/data/', import.meta.url));
const doc = JSON.parse(readFileSync(data + 'chess-openings.json', 'utf8'));
// Steps at most: a layout that is not stable by then is written as it is, with a warning
const MOST = 30000;

let graph = createGraph();
let idAt = doc.fields.indexOf('id');
let ids = doc.nodes.map((row, index) => {
  let fields = {};
  doc.fields.forEach((field, k) => { if (k !== idAt && row[k] !== null) fields[field] = row[k]; });
  let id = idAt < 0 ? index : row[idAt];
  graph.addNode(id, fields);
  return id;
});
for (let i = 0; i + 1 < doc.links.length; i += 2) graph.addLink(ids[doc.links[i]], ids[doc.links[i + 1]]);

let layout = createMapLayout(graph, {createLayout, placeNodes, addSizes});
let steps = 0, stable = false, start = Date.now();
while (!stable && steps < MOST) {
  stable = layout.step();
  steps += 1;
}
if (!stable) console.warn(`Not stable after ${MOST} steps: written as it is.`);

// A tenth of a layout unit is less than a pixel at any zoom that shows a board
let positions = [];
ids.forEach(id => {
  let at = layout.getNodePosition(id);
  positions.push(Math.round(at.x * 10) / 10, Math.round(at.y * 10) / 10);
});
let box = layout.getGraphRect();
writeFileSync(data + 'chess-openings.layout.json', JSON.stringify({
  about: 'Where each opening of chess-openings.json is on the map, x then y, in the order of its nodes. Written by demo/src/chess/bake.mjs.',
  nodes: ids.length,
  positions
}) + '\n');
console.log(`${ids.length} openings, ${steps} steps, ${((Date.now() - start) / 1000).toFixed(1)} s; the map is ` +
  `${Math.round(box.max_x - box.min_x)} by ${Math.round(box.max_y - box.min_y)} units.`);
