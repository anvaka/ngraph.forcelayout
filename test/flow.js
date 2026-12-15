var test = require('tap').test;
var createGraph = require('ngraph.graph');
var createLayout = require('..');

// modules/flow and modules/sizes are ES modules: import() loads them on every Node version CI runs
var flow = import('../modules/flow/index.js').then(function (m) { return m.default; });
var sizes = import('../modules/sizes/index.js').then(function (m) { return m.default; });

var TREE = [[1, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8], [4, 9], [6, 10], [6, 11]];

function treeLayout(extra) {
  var graph = createGraph();
  TREE.forEach(function (pair) { graph.addLink(pair[0], pair[1]); });
  if (extra) extra(graph);
  return createLayout(graph, { springLength: 10 });
}

function settle(layout) {
  var steps = 0;
  while (!layout.step() && steps < 3000) steps++;
  return steps;
}

// The cosine between each link (from its from node to its to node) and `way`, times the sign
// that `weight(link)` gives
function cosines(layout, way, weight) {
  var out = [];
  layout.graph.forEachLink(function (link) {
    var a = layout.getNodePosition(link.fromId);
    var b = layout.getNodePosition(link.toId);
    var dx = b.x - a.x, dy = b.y - a.y;
    out.push((dx * way[0] + dy * way[1]) / Math.hypot(dx, dy) * (weight ? weight(link) : 1));
  });
  return out;
}

function mean(values) {
  return values.reduce(function (sum, v) { return sum + v; }, 0) / values.length;
}

test('links of a tree point the way of the flow', function (t) {
  return flow.then(function (addFlow) {
    var free = treeLayout();
    settle(free);
    var before = mean(cosines(free, [0, -1]));

    var layout = treeLayout();
    addFlow(layout, { direction: 'down' });
    t.ok(settle(layout) < 3000, 'the layout settles');
    var down = cosines(layout, [0, -1]);
    t.ok(mean(down) > 0.75, 'links point down on average: ' + mean(down).toFixed(2) + ' (without the flow ' + before.toFixed(2) + ')');
    t.ok(Math.min.apply(null, down) > 0.3, 'no link points sideways or up');

    // the children of one node spread out side by side, not in a column under it
    var box = layout.getGraphRect();
    t.ok((box.max_x - box.min_x) / (box.max_y - box.min_y) > 0.5, 'the tree is not a column');
  });
});

test('a flow to the right, to the long side of a screen that was turned', function (t) {
  return flow.then(function (addFlow) {
    var layout = treeLayout();
    var f = addFlow(layout, { direction: 'down' });
    settle(layout);
    f.setDirection('right');
    t.notOk(layout.step(), 'a settled layout runs again when the flow turns');
    settle(layout);
    t.ok(mean(cosines(layout, [1, 0])) > 0.75, 'links point right');
  });
});

test('a link may point the other way or not follow the flow', function (t) {
  return flow.then(function (addFlow) {
    // a loop back from a leaf to the root, as a flowchart's 'no' goes back
    var layout = treeLayout(function (graph) { graph.addLink(11, 1, { back: true }); });
    var weight = function (link) { return link.data && link.data.back ? -1 : 1; };
    addFlow(layout, { direction: 'down', link: weight });
    settle(layout);
    var all = cosines(layout, [0, -1], weight);
    t.ok(mean(all) > 0.6, 'the tree points down, its loop up: ' + mean(all).toFixed(2));

    var other = treeLayout(function (graph) { graph.addLink(11, 1, { back: true }); });
    addFlow(other, { link: function (link) { return !(link.data && link.data.back); } });
    settle(other);
    var tree = cosines(other, [0, -1]).slice(0, TREE.length);
    t.ok(mean(tree) > 0.6, 'false leaves a link out: the rest point down');
  });
});

test('a link that closes a cycle points back by itself', function (t) {
  return flow.then(function (addFlow) {
    // The same loop from a leaf to the root, with nothing said about it
    var layout = treeLayout(function (graph) { graph.addLink(11, 1); });
    var f = addFlow(layout, { direction: 'down' });
    var closing = f.closing();
    t.equal(closing.length, 1, 'one link closes a cycle');
    t.equal(closing[0].fromId + '>' + closing[0].toId, '11>1', 'the loop back to the root');
    settle(layout);
    var back = function (link) { return closing.indexOf(link) >= 0 ? -1 : 1; };
    var all = cosines(layout, [0, -1], back);
    t.ok(mean(all) > 0.6, 'the tree points down, its loop up: ' + mean(all).toFixed(2));

    // A link added later is found when the graph changes (the next step tells the simulator)
    layout.graph.addLink(10, 2);
    layout.step();
    t.same(f.closing().map(function (link) { return link.fromId + '>' + link.toId; }).sort(), ['10>2', '11>1'], 'and so is a link added later');

    // 'free' lets such a link run any way, 'keep' leaves it pulling against its cycle
    var weights = function (cycles) {
      var other = treeLayout(function (graph) { graph.addLink(11, 1); });
      addFlow(other, { cycles: cycles });
      var store = other.simulator.springStore, row = -1;
      other.graph.forEachLink(function (link) { if (link.fromId === 11) row = other.getSpring(link).index; });
      return store.flowWeight[row];
    };
    t.equal(weights('back'), -1);
    t.equal(weights('free'), 0);
    t.equal(weights('keep'), 1);

    // Without a cycle nothing closes one, though a node is reached two ways
    t.same(addFlow(treeLayout(function (graph) { graph.addLink(2, 7); })).closing(), [], 'two ways to a node are not a cycle');
  });
});

test('the flow works with sizes', function (t) {
  return Promise.all([flow, sizes]).then(function (modules) {
    var layout = treeLayout();
    var s = modules[1](layout, { size: function () { return [12, 5]; }, margin: 2 });
    modules[0](layout, { direction: 'right' });
    settle(layout);
    t.ok(mean(cosines(layout, [1, 0])) > 0.7, 'links point right');
    t.equal(s.overlaps(), 0, 'and no two nodes overlap');
  });
});

test('dispose takes the force out', function (t) {
  return flow.then(function (addFlow) {
    var layout = treeLayout();
    var f = addFlow(layout);
    f.dispose();
    t.notOk(layout.simulator.program().stages.some(function (stage) { return stage.name === 'flow'; }), 'no flow stage');
    settle(layout);
    t.end();
  });
});

test('wrong options say what they take', function (t) {
  return flow.then(function (addFlow) {
    t.throws(function () { addFlow(treeLayout(), { direction: 'north' }); }, /direction is 'down', 'up', 'right', 'left' or a vector/);
    t.throws(function () { addFlow(treeLayout(), { direction: [0, 0] }); }, /not 0/);
    t.throws(function () { addFlow(treeLayout(), { lean: 90 }); }, /less than 90/);
    t.throws(function () { addFlow(treeLayout(), { strength: -1 }); }, /strength is a number/);
    t.throws(function () { addFlow(treeLayout(), { link: 1 }); }, /link is a function/);
    t.throws(function () { addFlow(treeLayout(), { link: function () { return 2; } }); }, /gives 1, 0 or -1/);
    t.throws(function () { addFlow(treeLayout(), { cycles: 'up' }); }, /cycles is 'back', 'free' or 'keep'/);
  });
});
