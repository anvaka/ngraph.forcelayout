// plan() verdicts for the sizes module (modules/sizes) without a device: its springs between
// borders, its charges and its push are formulas that WebGPU runs, whatever the sizes are. On
// the CPU the push finds its pairs over levels of sizes when they differ; that is the CPU's
// way to run the same formula, and no reason to leave the GPU.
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

test('sizes that differ a lot run too: the levels are only how the CPU finds the pairs', () => {
  const { plan, sizes } = planOf(200, 100, i => (i % 50 ? 6 : 60));
  assert.equal(sizes.pairs(), 'levels');
  assert.ok(plan.runs, plan.reasons.join('; '));
  const push = plan.stages.find(stage => stage.stage === 'sizePush');
  assert.ok(push && push.runs, 'the push is a pair formula to the GPU');
});

test('the push over one grid can be asked for, and runs', () => {
  const { plan, sizes } = planOf(200, 100, i => (i % 50 ? 6 : 60), { pairs: 'grid' });
  assert.equal(sizes.pairs(), 'grid');
  assert.ok(plan.runs, plan.reasons.join('; '));
});

test('rooms off the middle of the nodes run too: the push adds into the forces itself', () => {
  // Discs 6 across with a name under each, 14 wide and 3 high, 1 below the disc
  const room = () => [-7, -7, 7, 3];
  const { plan } = planOf(200, 100, () => 6, { room });
  assert.ok(plan.runs, plan.reasons.join('; '));
  const push = plan.stages.find(stage => stage.stage === 'sizePush');
  assert.ok(push && push.runs, 'the push between rooms is a pair formula to the GPU');
});
