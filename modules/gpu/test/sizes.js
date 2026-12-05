// plan() verdicts for the sizes module (modules/sizes) without a device: its springs between
// borders, its charges and its push over one grid are formulas that WebGPU runs; its push over
// levels of sizes is a JavaScript stage, and the plan says so.
//
//   node modules/gpu/test/sizes.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { gpuCapabilities } from '../index.js';
import addSizes from '../../sizes/index.js';

const require = createRequire(import.meta.url);
const createLayout = require('../../../index.js');
const createGraph = require('ngraph.graph');
const createRandom = require('ngraph.random').random;

// `count` nodes at random positions in a square of `side`, every third linked to the one
// before it, with sizes from `sizeOf(i)`
function planOf(count, side, sizeOf, options) {
  const random = createRandom(11);
  const graph = createGraph();
  for (let i = 0; i < count; ++i) {
    graph.addNode(i);
    if (i % 3 === 2) graph.addLink(i, i - 1);
  }
  const layout = createLayout(graph);
  for (let i = 0; i < count; ++i) layout.setNodePosition(i, random.nextDouble() * side, random.nextDouble() * side);
  const sizes = addSizes(layout, Object.assign({ size: node => sizeOf(node.id) }, options));
  return { plan: layout.simulator.plan(gpuCapabilities()), sizes };
}

test('sizes that are about the same run on WebGPU', () => {
  const { plan, sizes } = planOf(200, 100, i => (i % 2 ? 6 : [7, 5]));
  assert.equal(sizes.pairs(), 'grid');
  assert.ok(plan.runs, plan.reasons.join('; '));
});

test('sizes that differ a lot do not: the push over levels is JavaScript', () => {
  const { plan, sizes } = planOf(200, 100, i => (i % 50 ? 6 : 60));
  assert.equal(sizes.pairs(), 'levels');
  assert.equal(plan.runs, false);
  assert.ok(plan.reasons.some(reason => /sizePush/.test(reason)), plan.reasons.join('; '));
});

test('the push over one grid can be asked for, and runs', () => {
  const { plan, sizes } = planOf(200, 100, i => (i % 50 ? 6 : 60), { pairs: 'grid' });
  assert.equal(sizes.pairs(), 'grid');
  assert.ok(plan.runs, plan.reasons.join('; '));
});
