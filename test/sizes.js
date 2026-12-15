var test = require('tap').test;
var createGraph = require('ngraph.graph');
var createLayout = require('..');

// modules/sizes is an ES module: import() loads it on every Node version CI runs (require
// loads ES modules only since Node 22.12)
var sizes = import('../modules/sizes/index.js').then(function (m) { return m.default; });

// Two nodes and a link, `from` and `to` are their positions
function pairLayout(from, to, settings) {
  var graph = createGraph();
  graph.addLink('a', 'b');
  // Without gravity nothing but the spring moves the two
  var layout = createLayout(graph, Object.assign({ gravity: 0 }, settings));
  layout.setNodePosition.apply(layout, ['a'].concat(from));
  layout.setNodePosition.apply(layout, ['b'].concat(to));
  return layout;
}

function settle(layout, most) {
  var steps = 0;
  while (!layout.step() && steps < (most || 5000)) steps++;
  return steps;
}

function distance(layout, dimensions) {
  var a = layout.getNodePosition('a'), b = layout.getNodePosition('b');
  var sum = 0;
  ['x', 'y', 'z'].slice(0, dimensions || 2).forEach(function (axis) { sum += (a[axis] - b[axis]) * (a[axis] - b[axis]); });
  return Math.sqrt(sum);
}

// `count` nodes at random positions in a square of `side`, with sizes from `sizeOf(i, random)`.
// Every third node is linked to the one before it.
function crowd(count, side, sizeOf, settings) {
  var random = require('ngraph.random').random(11);
  var graph = createGraph();
  var all = [];
  for (var i = 0; i < count; ++i) {
    graph.addNode(i);
    all.push(sizeOf(i, random));
    if (i % 3 === 2) graph.addLink(i, i - 1);
  }
  var layout = createLayout(graph, settings);
  var D = layout.simulator.store.D;
  for (i = 0; i < count; ++i) {
    var at = [i];
    for (var k = 0; k < D; ++k) at.push(random.nextDouble() * side);
    layout.setNodePosition.apply(layout, at);
  }
  return { layout: layout, graph: graph, size: function (node) { return all[node.id]; } };
}

// Pairs of nodes that are closer than the margin, counted over all pairs with no grid: two
// discs by their distance, anything else as boxes
function overlapsOf(layout, margin) {
  var store = layout.simulator.store, D = store.D, n = store.n;
  var pos = store.pos, half = store.sizeHalf, round = store.sizeRound;
  var count = 0;
  for (var i = 0; i < n; ++i) {
    for (var j = i + 1; j < n; ++j) {
      var apart = false, r = 0;
      for (var k = 0; k < D; ++k) {
        var d = Math.abs(pos[i * D + k] - pos[j * D + k]);
        r += d * d;
        if (d >= half[i * D + k] + half[j * D + k] + margin) apart = true;
      }
      if (round[i] && round[j]) apart = Math.sqrt(r) >= half[i * D] + half[j * D] + margin;
      if (!apart) count++;
    }
  }
  return count;
}

test('a spring is as long as the part of the link that shows', function (t) {
  return sizes.then(function (addSizes) {
    // Two discs with radii 3 and 2: their centers settle 10 + 3 + 2 apart
    var discs = pairLayout([0, 0], [1, 0]);
    addSizes(discs, { size: function (node) { return node.id === 'a' ? 6 : 4; }, spread: false });
    settle(discs);
    t.ok(Math.abs(distance(discs) - 15) < 0.01, 'discs: ' + distance(discs));

    // Two boxes 8 wide and 2 high. Next to each other the link leaves them 4 from their
    // centers, on top of each other 1 from their centers
    var box = function () { return [8, 2]; };
    var beside = pairLayout([0, 0], [1, 0]);
    addSizes(beside, { size: box, spread: false });
    settle(beside);
    t.ok(Math.abs(distance(beside) - 18) < 0.01, 'boxes side by side: ' + distance(beside));
    var stacked = pairLayout([0, 0], [0, 1]);
    addSizes(stacked, { size: box, spread: false });
    settle(stacked);
    t.ok(Math.abs(distance(stacked) - 12) < 0.01, 'boxes on top of each other: ' + distance(stacked));

    // Along a diagonal of 45 degrees the link leaves a box of 8 by 2 through its long side,
    // sqrt(2) from the center
    var diagonal = pairLayout([0, 0], [1, 1]);
    addSizes(diagonal, { size: box, spread: false });
    settle(diagonal);
    t.ok(Math.abs(distance(diagonal) - (10 + 2 * Math.SQRT2)) < 0.01, 'boxes on a diagonal: ' + distance(diagonal));

    // A node without a size is a point, and the link's own length still counts
    var point = pairLayout([0, 0], [1, 0]);
    point.getSpring('a', 'b').length = 20;
    addSizes(point, { size: function (node) { return node.id === 'a' ? 6 : undefined; }, spread: false });
    settle(point);
    t.ok(Math.abs(distance(point) - 23) < 0.01, 'a disc and a point, link of 20: ' + distance(point));

    // In space a box has three sides
    var space = pairLayout([0, 0, 0], [0, 0, 1], { dimensions: 3 });
    addSizes(space, { size: function () { return [2, 4, 6]; }, spread: false });
    settle(space);
    t.ok(Math.abs(distance(space, 3) - 16) < 0.01, 'boxes in space: ' + distance(space, 3));
  });
});

test('a larger node pushes harder', function (t) {
  return sizes.then(function (addSizes) {
    var graph = createGraph();
    graph.addLink('a', 'b');
    graph.addLink('a', 'c');
    var layout = createLayout(graph);
    var added = addSizes(layout, { size: function (node) { return node.id === 'a' ? 10 : node.id === 'b' ? [30, 10] : 0; } });
    layout.step();
    var store = layout.simulator.store;
    var charge = function (id) { return store.sizeCharge[layout.getBody(id).index]; };
    var mass = function (id) { return layout.getBody(id).mass; };
    // The springs of a node that is as wide as a spring is long are twice as long
    t.ok(Math.abs(charge('a') - mass('a') * Math.pow(2, 1.5)) < 1e-9, 'a disc of 10');
    // A box counts with the mean of its sides
    t.ok(Math.abs(charge('b') - mass('b') * Math.pow(3, 1.5)) < 1e-9, 'a box of 30 by 10');
    t.equal(charge('c'), mass('c'), 'a point pushes as before');
    t.equal(layout.simulator.settings.repulsionCharge, 'sizeCharge');

    added.dispose();
    t.equal(layout.simulator.settings.repulsionCharge, 'mass', 'the charge is the mass again');
    t.same(layout.simulator.stages(), ['clear', 'repulsion', 'drag', 'springs', 'integrate'], 'the stock stages are back');
    t.notOk(store.has('sizeHalf'), 'the columns are gone');
  });
});

test('the push is the same as a formula and over levels', function (t) {
  return sizes.then(function (addSizes) {
    [2, 3].forEach(function (dimensions) {
      var forces = ['grid', 'levels'].map(function (pairs) {
        // Discs and boxes of about the same size, crowded, but not so much that a node has more
        // partners than the push over levels takes
        var made = crowd(300, dimensions === 2 ? 150 : 60, function (i, random) {
          var side = 4 + 3 * random.nextDouble();
          if (i % 2) return side;
          return dimensions === 2 ? [side, side / 2] : [side, side / 2, side * 0.8];
        }, { dimensions: dimensions });
        var added = addSizes(made.layout, { size: made.size, pairs: pairs, spread: false, separate: false });
        t.equal(added.pairs(), pairs);
        made.layout.step();
        var store = made.layout.simulator.store;
        return { force: Array.from(store.force), overlaps: added.overlaps(), layout: made.layout };
      });
      t.ok(forces[0].overlaps > 100, 'the nodes are crowded: ' + forces[0].overlaps + ' pairs overlap');
      var worst = 0;
      forces[0].force.forEach(function (f, at) { worst = Math.max(worst, Math.abs(f - forces[1].force[at]) / (1 + Math.abs(f))); });
      t.ok(worst < 1e-9, dimensions + 'D forces differ by ' + worst);
    });
  });
});

test('the push picks its form by the sizes', function (t) {
  return sizes.then(function (addSizes) {
    var made = crowd(50, 100, function () { return 5; });
    var big = false;
    var added = addSizes(made.layout, { size: function (node) { return big && node.id === 7 ? 40 : 5; } });
    t.equal(added.pairs(), 'grid', 'nodes of one size: a pair formula');
    big = true;
    added.refresh();
    t.equal(added.pairs(), 'levels', 'one node is eight times larger: levels');
    t.ok(made.layout.simulator.stages().indexOf('sizePush') >= 0);
    var described = made.layout.simulator.program().stages.filter(function (stage) { return stage.name === 'sizePush'; })[0];
    t.equal(described.shape, 'pair', 'to other engines the push is still a pair formula');
    big = false;
    added.refresh();
    t.equal(added.pairs(), 'grid');

    var none = addSizes(crowd(10, 100, function () { return 5; }).layout, { size: function () { return 5; }, stiffness: 0 });
    t.equal(none.pairs(), null, 'no push with a stiffness of 0');
    t.throws(function () { addSizes(made.layout, { size: function () { return 5; }, pairs: 'tree' }); }, /auto, grid or levels/);
  });
});

test('levels find every pair that overlaps, whatever the sizes', function (t) {
  return sizes.then(function (addSizes) {
    [2, 3].forEach(function (dimensions) {
      // Sizes from 0.05 to 50, and one node that is larger than all others together
      var made = crowd(400, 120, function (i, random) {
        if (i === 0) return 400;
        var side = 0.05 * Math.pow(1000, random.nextDouble());
        if (i % 3 === 0) return side;
        return dimensions === 2 ? [side * 3, side] : [side * 3, side, side * 2];
      }, { dimensions: dimensions });
      var added = addSizes(made.layout, { size: made.size, margin: 0.5, spread: false, separate: false });
      var expected = overlapsOf(made.layout, 0.5);
      t.ok(expected > 400, 'many pairs overlap: ' + expected);
      t.equal(added.overlaps(), expected, dimensions + 'D');
    });

    // A few nodes that are far larger than very many small ones: the small ones look up
    var hubs = crowd(600, 300, function (i) { return i < 3 ? 2000 : [1, 0.5]; });
    var found = addSizes(hubs.layout, { size: hubs.size, margin: 0, spread: false, separate: false });
    t.equal(found.overlaps(), overlapsOf(hubs.layout, 0), 'three huge nodes');

    // Points keep the margin too
    var points = crowd(300, 20, function () { return undefined; });
    var close = addSizes(points.layout, { size: points.size, margin: 1, spread: false, separate: false });
    t.equal(close.overlaps(), overlapsOf(points.layout, 1), 'points');
    t.ok(close.overlaps() > 0);
    // Without a margin points touch nothing
    var apart = addSizes(crowd(30, 1, function () { return 0; }).layout, { size: function () { return 0; }, margin: 0, spread: false });
    t.equal(apart.overlaps(), 0);
    t.same(apart.separate(), { sweeps: 0, overlaps: 0 });
  });
});

test('separate() leaves no two nodes closer than the margin', function (t) {
  return sizes.then(function (addSizes) {
    [2, 3].forEach(function (dimensions) {
      var made = crowd(300, 80, function (i, random) {
        var side = 2 + 12 * random.nextDouble();
        if (i % 2) return side;
        return dimensions === 2 ? [side * 2, side / 2] : [side * 2, side / 2, side];
      }, { dimensions: dimensions });
      var added = addSizes(made.layout, { size: made.size, margin: 1.5, spread: false, separate: false });
      t.ok(overlapsOf(made.layout, 1.5) > 300, 'crowded');
      var result = added.separate();
      t.equal(result.overlaps, 0, dimensions + 'D after ' + result.sweeps + ' sweeps');
      t.equal(overlapsOf(made.layout, 1.5), 0, 'no pair is closer than the margin');
      t.equal(added.overlaps(), 0);
      t.same(added.separate(), { sweeps: 0, overlaps: 0 }, 'nothing is left to do');
    });
  });
});

test('separate() keeps the order of a row of names, and needs few sweeps for it', function (t) {
  return sizes.then(function (addSizes) {
    // 500 boxes of 30 by 60 in a row, 10 apart: each overlaps two neighbors on both sides, and
    // the shortest way apart is along the row. Pair by pair, room in the middle of the row would
    // take thousands of sweeps.
    var graph = createGraph();
    for (var i = 0; i < 500; ++i) graph.addNode(i);
    var layout = createLayout(graph);
    for (i = 0; i < 500; ++i) layout.setNodePosition(i, i * 10, (i % 2) * 0.01);
    var added = addSizes(layout, { size: function () { return [30, 60]; }, margin: 2, spread: false, separate: false });
    var result = added.separate();
    t.equal(result.overlaps, 0);
    t.ok(result.sweeps <= 16, 'sweeps: ' + result.sweeps);
    t.equal(overlapsOf(layout, 2), 0);
    for (i = 1; i < 500; ++i) {
      if (layout.getNodePosition(i).x > layout.getNodePosition(i - 1).x) continue;
      t.fail('node ' + i + ' is no longer after node ' + (i - 1));
      break;
    }
    // The row is about as long as the names need
    var length = layout.getNodePosition(499).x - layout.getNodePosition(0).x;
    t.ok(length > 499 * 32 * 0.99 && length < 499 * 32 * 1.6, 'the row is ' + length + ' long');

    // Discs on one spot come apart too
    var spot = createGraph();
    for (i = 0; i < 20; ++i) spot.addNode(i);
    var onSpot = createLayout(spot);
    for (i = 0; i < 20; ++i) onSpot.setNodePosition(i, 5, 5);
    var discs = addSizes(onSpot, { size: function () { return 4; }, spread: false, separate: false });
    t.equal(discs.separate().overlaps, 0);
    t.equal(overlapsOf(onSpot, 1), 0);
  });
});

test('separate() leaves pinned nodes where they are', function (t) {
  return sizes.then(function (addSizes) {
    var made = crowd(60, 30, function () { return [6, 4]; });
    var layout = made.layout;
    var pinned = [0, 1, 2, 3].map(function (id) { return made.graph.getNode(id); });
    // Two pinned nodes on one spot, and two more among the others
    layout.setNodePosition(0, 10, 10);
    layout.setNodePosition(1, 10, 10);
    layout.setNodePosition(2, 25, 25);
    layout.setNodePosition(3, 2, 28);
    pinned.forEach(function (node) { layout.pinNode(node, true); });
    var before = pinned.map(function (node) { var p = layout.getNodePosition(node.id); return [p.x, p.y]; });
    var added = addSizes(layout, { size: made.size, spread: false, separate: false });
    var result = added.separate();
    t.equal(result.overlaps, 1, 'only the two pinned nodes on one spot still overlap');
    t.equal(overlapsOf(layout, 1), 1);
    pinned.forEach(function (node, at) {
      var p = layout.getNodePosition(node.id);
      t.same([p.x, p.y], before[at], 'pinned node ' + node.id + ' stayed');
    });
    // With too few sweeps it says how many pairs are left
    var short = crowd(200, 20, function () { return [6, 4]; });
    var left = addSizes(short.layout, { size: short.size, spread: false, separate: false }).separate({ maxSweeps: 2 });
    t.equal(left.sweeps, 2);
    t.equal(left.overlaps, overlapsOf(short.layout, 1));
    t.ok(left.overlaps > 0);
  });
});

test('nodes that are closer together than their sizes allow are spread out', function (t) {
  return sizes.then(function (addSizes) {
    // 100 boxes of 10 by 10 in a square of 20
    var made = crowd(100, 20, function () { return [10, 10]; });
    var layout = made.layout;
    layout.pinNode(made.graph.getNode(5), true);
    var pin = Object.assign({}, layout.getNodePosition(5));
    var widthOf = function () {
      var left = Infinity, right = -Infinity;
      for (var i = 0; i < 100; ++i) {
        left = Math.min(left, layout.getNodePosition(i).x);
        right = Math.max(right, layout.getNodePosition(i).x);
      }
      return right - left;
    };
    var width = widthOf();
    var added = addSizes(layout, { size: made.size, margin: 0, separate: false });
    var grew = widthOf() / width;
    // The nodes take 100 * 100; twice that is a square of 141
    t.ok(grew > 5 && grew < 9, 'the layout is ' + grew + ' times wider');
    t.same(Object.assign({}, layout.getNodePosition(5)), pin, 'the pinned node stayed');
    // The pinned node did not move with the others, so the room is not exactly what it was meant to be
    t.ok(Math.abs(added.spread() - 1) < 0.05, 'they have room now');

    // Nodes on one spot cannot be spread: the layout parts them
    var graph = createGraph();
    graph.addLink(1, 2);
    var spot = createLayout(graph);
    spot.setNodePosition(1, 3, 3);
    spot.setNodePosition(2, 3, 3);
    t.equal(addSizes(spot, { size: function () { return 5; } }).spread(), 1);
    var one = createGraph();
    one.addNode(1);
    t.equal(addSizes(createLayout(one), { size: function () { return 5; } }).spread(), 1, 'one node has room');
  });
});

test('a layout with sizes settles without overlaps and keeps its shape', function (t) {
  return sizes.then(function (addSizes) {
    // A ring of 30 nodes with names of different lengths, and a hub in the middle of it
    var graph = createGraph();
    for (var i = 0; i < 30; ++i) {
      graph.addLink(i, (i + 1) % 30);
      graph.addLink(i, 'hub');
    }
    var layout = createLayout(graph);
    var size = function (node) { return node.id === 'hub' ? 30 : node.id === 'late' ? [12, 6] : [12 + (node.id % 5) * 6, 6]; };
    var added = addSizes(layout, { size: size, margin: 2 });
    t.equal(added.pairs(), 'levels');
    var steps = settle(layout);
    t.ok(steps < 5000, 'settled after ' + steps + ' steps');
    t.equal(added.overlaps(), 0, 'no overlaps when the layout has settled');
    t.equal(overlapsOf(layout, 2), 0);
    // The hub is inside of the ring: no node of the ring is far closer to it than the others
    var hub = layout.getNodePosition('hub');
    var radii = [];
    for (i = 0; i < 30; ++i) radii.push(Math.hypot(layout.getNodePosition(i).x - hub.x, layout.getNodePosition(i).y - hub.y));
    t.ok(Math.min.apply(null, radii) > 15, 'the ring is around the hub: ' + Math.min.apply(null, radii));

    // A node that is added later gets its size
    graph.addLink('hub', 'late');
    layout.step();
    var store = layout.simulator.store;
    t.equal(store.sizeHalf[layout.getBody('late').index * 2], 6, 'the new node is 12 wide');
    t.equal(store.sizeRound[layout.getBody('hub').index], 1);

    // With `separate: false` the layout leaves what overlaps to the caller
    var crowded = crowd(80, 10, function () { return [8, 8]; }, { gravity: 0, springCoefficient: 0 });
    var manual = addSizes(crowded.layout, { size: crowded.size, stiffness: 0, spread: false, separate: false });
    for (i = 0; i < 20; ++i) crowded.layout.step();
    t.ok(manual.overlaps() > 0, 'nothing moved them apart');
  });
});

test('nodes that touch several others come to rest', function (t) {
  return sizes.then(function (addSizes) {
    // Three dense groups of 20 names: every node touches a few others, and many springs pull
    // them together. How far a node moves per step, between steps 500 and 600.
    var moving = function (stiffness) {
      var random = require('ngraph.random').random(5);
      var graph = createGraph();
      for (var i = 0; i < 60; ++i) graph.addNode(i);
      for (i = 0; i < 60; ++i) {
        for (var j = i + 1; j < 60; ++j) {
          var together = Math.floor(i / 20) === Math.floor(j / 20);
          if (random.nextDouble() < (together ? 0.5 : 0.01)) graph.addLink(i, j);
        }
      }
      var layout = createLayout(graph);
      addSizes(layout, { size: function () { return [14, 5]; }, stiffness: stiffness, separate: false });
      var store = layout.simulator.store;
      var before = null;
      var moved = 0;
      for (var step = 0; step < 600; ++step) {
        layout.step();
        if (step < 500) continue;
        if (before) {
          for (var row = 0; row < store.n; ++row) {
            moved += Math.hypot(store.pos[2 * row] - before[2 * row], store.pos[2 * row + 1] - before[2 * row + 1]);
          }
        }
        before = Array.from(store.pos);
      }
      return moved / (99 * store.n);
    };
    var soft = moving(undefined);
    var stiff = moving(10);
    t.ok(soft < 0.1, 'a node moves ' + soft.toFixed(4) + ' of a unit per step');
    t.ok(stiff > 4 * soft, 'ten times stiffer, the nodes shake: ' + stiff.toFixed(4) + ' per step');
  });
});

// A disc of `diameter` with a box under it (a name), from the node's position: [lowest x,
// lowest y, highest x, highest y]. The name is `wide` across and `high` tall, `gap` below the disc
function discAndName(diameter, wide, high, gap) {
  var r = diameter / 2, w = Math.max(r, wide / 2);
  return [-w, -r - gap - high, w, r];
}

// Pairs of rooms that are closer than the margin, over all pairs: rooms are boxes
function roomOverlapsOf(layout, roomOf, margin) {
  var count = 0;
  var ids = [];
  layout.graph.forEachNode(function (node) { ids.push(node); });
  for (var i = 0; i < ids.length; ++i) {
    for (var j = i + 1; j < ids.length; ++j) {
      var a = layout.getNodePosition(ids[i].id), b = layout.getNodePosition(ids[j].id);
      var ra = roomOf(ids[i]), rb = roomOf(ids[j]);
      var apart = a.x + ra[2] + margin <= b.x + rb[0] || b.x + rb[2] + margin <= a.x + ra[0] ||
        a.y + ra[3] + margin <= b.y + rb[1] || b.y + rb[3] + margin <= a.y + ra[1];
      if (!apart) count++;
    }
  }
  return count;
}

test('a room off the middle of a node keeps others out, and links still end at the node', function (t) {
  return sizes.then(function (addSizes) {
    // Two discs 4 across, one above the other: the discs are 6 apart and don't touch, but the
    // name under the upper one, 10 wide and 3 high, covers the lower disc
    var layout = pairLayout([0, 0], [0, 6]);
    var room = function () { return discAndName(4, 10, 3, 1); };
    var added = addSizes(layout, { size: function () { return 4; }, room: room, margin: 1, spread: false, separate: false });
    var store = layout.simulator.store;
    t.same(Array.from(store.roomHalf.subarray(0, 2)), [5, 4], 'half of the room: 10 by 8');
    t.same(Array.from(store.roomShift.subarray(0, 2)), [0, -2], 'the middle of the room is under the disc');
    t.equal(store.sizeRound[0], 1, 'the node itself is still a disc');
    t.equal(added.overlaps(), 1, 'the name of the upper node covers the lower node');
    var result = added.separate();
    t.equal(result.overlaps, 0);
    t.equal(added.overlaps(), 0);
    t.equal(roomOverlapsOf(layout, room, 1), 0, 'the rooms are apart');
    var a = layout.getNodePosition('a'), b = layout.getNodePosition('b');
    // The upper room reaches 6 below its node, the lower one 2 above its own, and the margin is 1
    t.ok(Math.abs(b.y - a.y) >= 9 - 1e-6, 'the upper node is above the name of the other: ' + (b.y - a.y));

    // The push runs along the line between the middles of the rooms, also over levels
    ['grid', 'levels'].forEach(function (pairs) {
      var close = pairLayout([0, 0], [0.5, 6]);
      addSizes(close, { size: function () { return 4; }, room: room, pairs: pairs, springs: false, charge: false, spread: false, separate: false });
      close.simulator.store.force.fill(0);
      close.step();
      var s = close.simulator.store;
      t.ok(s.pos[3] - s.pos[1] > 6, pairs + ': the nodes moved apart along y: ' + (s.pos[3] - s.pos[1]));
    });

    // Springs still run from border to border of the discs: a link of length 10 between two
    // nodes whose rooms are wide puts the discs 4 + 10 apart, side by side
    var springy = pairLayout([0, 0], [30, 0], { springLength: 10 });
    addSizes(springy, { size: function () { return 4; }, room: function () { return discAndName(4, 6, 3, 1); }, charge: false, spread: false });
    settle(springy);
    t.ok(Math.abs(distance(springy) - 14) < 0.1, 'the spring is the part of the link between the discs: ' + distance(springy).toFixed(3));
  });
});

test('a layout with rooms settles without overlaps, and nodes without a room keep their size', function (t) {
  return sizes.then(function (addSizes) {
    var graph = createGraph();
    for (var i = 0; i < 30; ++i) {
      graph.addLink(i, (i + 1) % 30);
      graph.addLink(i, 'hub');
    }
    var layout = createLayout(graph);
    var roomOf = function (node) { return node.id === 'hub' ? null : discAndName(6, 8 + (node.id % 4) * 6, 3, 1); };
    var added = addSizes(layout, { size: function () { return 6; }, room: roomOf, margin: 1 });
    var steps = settle(layout);
    t.ok(steps < 5000, 'settled after ' + steps + ' steps');
    t.equal(added.overlaps(), 0, 'no rooms overlap');
    var boxOf = function (node) { return roomOf(node) || [-3, -3, 3, 3]; };
    t.equal(roomOverlapsOf(layout, boxOf, 1), 0);
    var store = layout.simulator.store;
    var hub = layout.getBody('hub').index;
    t.equal(store.roomRound[hub], 1, 'the hub has no room of its own: it is its disc');
    t.equal(store.roomHalf[2 * hub], 3);

    var fresh = function () { return pairLayout([0, 0], [10, 0]); };
    t.throws(function () { addSizes(fresh(), { size: function () { return 6; }, room: 5 }); }, /room should be a function/);
    t.throws(function () { addSizes(fresh(), { size: function () { return 6; }, room: function () { return [0, 0, 1]; } }); }, /lowest coordinates/);
    t.throws(function () { addSizes(fresh(), { size: function () { return 6; }, room: function () { return [1, 0, 0, 1]; } }); }, /lowest to its highest/);
  });
});

// What the WebGPU planner says about these stages is in modules/gpu/test/sizes.js: loading the
// GPU module here would count its files in the coverage of this run.

test('turn() stands a drawing up in a frame of its shape', function (t) {
  return sizes.then(function (addSizes) {
    // Three tables in a row: wide boxes, each with its name above it (a room off its middle)
    var graph = createGraph();
    graph.addLink(1, 2);
    graph.addLink(2, 3);
    var layout = createLayout(graph, { springLength: 10 });
    var s = addSizes(layout, { size: function () { return [18, 10]; }, room: function () { return [-9, -5, 9, 9]; }, margin: 2 });
    [[-40, -10], [0, 0], [40, 10]].forEach(function (p, i) { layout.setNodePosition(i + 1, p[0], p[1]); });
    settle(layout);
    // How many pixels a unit takes when the boxes are fitted into a frame
    var scaleIn = function (width, height) {
      var left = Infinity, right = -Infinity, low = Infinity, high = -Infinity;
      graph.forEachNode(function (node) {
        var p = layout.getNodePosition(node.id);
        left = Math.min(left, p.x - 9); right = Math.max(right, p.x + 9);
        low = Math.min(low, p.y - 5); high = Math.max(high, p.y + 9);
      });
      return Math.min(width / (right - left), height / (high - low));
    };
    // First it lies down along a wide screen, then it stands up on a phone
    s.turn(900 / 640);
    t.equal(s.turn([900, 640]), 0, 'a drawing that was turned to a frame stays in it');
    var before = scaleIn(390, 792);
    var angle = s.turn([390, 792]);
    t.ok(Math.abs(angle) > 0.3, 'on a phone held upright it turns: ' + (angle * 180 / Math.PI).toFixed(0) + ' degrees');
    t.ok(scaleIn(390, 792) > 1.5 * before, 'and shows larger: ' + before.toFixed(1) + ' to ' + scaleIn(390, 792).toFixed(1) + ' px a unit');
    t.equal(s.overlaps(), 0, 'no boxes overlap after it');
    t.equal(s.turn([390, 792]), 0, 'turned once, it stays');
    t.ok(layout.step(), 'the springs and the repulsion did not change: the layout is still settled');

    layout.pinNode(graph.getNode(1), true);
    t.equal(s.turn([792, 390]), 0, 'a pinned node holds it');
    t.throws(function () { s.turn(0); }, /shape of the frame/);
    t.throws(function () { s.turn([390]); }, /shape of the frame/);

    var deep = createGraph();
    deep.addLink(1, 2);
    var layout3 = createLayout(deep, { dimensions: 3 });
    t.equal(addSizes(layout3, { size: function () { return 2; } }).turn(0.5), 0, 'in 3D the camera turns, not the layout');
  });
});

test('pack() brings the parts of a graph together, each whole', function (t) {
  return sizes.then(function (addSizes) {
    // A chain, a pair and two lone nodes, a long way apart, as a force layout leaves them
    var graph = createGraph();
    graph.addLink(1, 2);
    graph.addLink(2, 3);
    graph.addLink(4, 5);
    graph.addNode(6);
    graph.addNode(7);
    var layout = createLayout(graph, { springLength: 10 });
    var s = addSizes(layout, { size: function () { return [8, 4]; }, margin: 1, separate: false });
    var start = { 1: [0, 0], 2: [20, 0], 3: [40, 0], 4: [500, 300], 5: [500, 320], 6: [-400, 900], 7: [800, -700] };
    Object.keys(start).forEach(function (id) { layout.setNodePosition(Number(id), start[id][0], start[id][1]); });
    var parts = [[1, 2, 3], [4, 5], [6], [7]];
    var at = function (id) { var p = layout.getNodePosition(id); return [p.x, p.y]; };
    var boxOf = function (part) {
      var box = [Infinity, Infinity, -Infinity, -Infinity];
      part.forEach(function (id) {
        var p = at(id);
        box = [Math.min(box[0], p[0] - 4), Math.min(box[1], p[1] - 2), Math.max(box[2], p[0] + 4), Math.max(box[3], p[1] + 2)];
      });
      return box;
    };
    var all = function () { return boxOf([1, 2, 3, 4, 5, 6, 7]); };

    t.equal(s.pack([900, 640]), 4, 'four parts');
    var box = all();
    t.ok(box[2] - box[0] < 120 && box[3] - box[1] < 80, 'they are close now: ' + (box[2] - box[0]).toFixed(0) + ' by ' + (box[3] - box[1]).toFixed(0));
    t.ok((box[2] - box[0]) / (box[3] - box[1]) > 1, 'and wider than tall, as the frame is');
    parts.forEach(function (part) {
      var dx = at(part[0])[0] - start[part[0]][0], dy = at(part[0])[1] - start[part[0]][1];
      t.ok(part.every(function (id) { return Math.abs(at(id)[0] - start[id][0] - dx) < 1e-9 && Math.abs(at(id)[1] - start[id][1] - dy) < 1e-9; }), 'part ' + part.join('-') + ' moved whole');
    });
    var apart = true;
    for (var i = 0; i < parts.length; i++) {
      for (var j = i + 1; j < parts.length; j++) {
        var a = boxOf(parts[i]), b = boxOf(parts[j]);
        var gapX = Math.max(b[0] - a[2], a[0] - b[2]), gapY = Math.max(b[1] - a[3], a[1] - b[3]);
        if (Math.max(gapX, gapY) < 10 - 1e-9) apart = false;
      }
    }
    t.ok(apart, 'every two parts are at least the spring length apart');
    t.equal(s.overlaps(), 0, 'nothing overlaps');
    var tall = s.pack([390, 792]);
    box = all();
    t.ok(tall === 4 && (box[3] - box[1]) > (box[2] - box[0]), 'for a phone held upright they stand in a column');
    t.equal(s.pack(1, { gap: 2 }), 4, 'a gap of its own');

    graph.removeNode(6);
    graph.removeNode(7);
    graph.addLink(3, 4);
    // (the layout reads a change of the graph when it steps)
    layout.step();
    t.equal(s.pack(), 0, 'one part: nothing moves');
    graph.addNode(8);
    layout.step();
    layout.pinNode(graph.getNode(1), true);
    t.equal(s.pack(), 0, 'a pinned node holds the parts where they are');
    t.throws(function () { s.pack(0); }, /shape of the frame/);
    t.throws(function () { s.pack(1, { gap: -1 }); }, /gap between the parts/);
    var deep = createGraph();
    deep.addNode(1);
    deep.addNode(2);
    t.equal(addSizes(createLayout(deep, { dimensions: 3 }), { size: function () { return 2; } }).pack(), 0, 'not in 3D');
  });
});

test('sizes are checked', function (t) {
  return sizes.then(function (addSizes) {
    var layoutOf = function () {
      var graph = createGraph();
      graph.addLink(1, 2);
      return createLayout(graph);
    };
    t.throws(function () { addSizes(layoutOf()); }, /size\(node\) function/);
    t.throws(function () { addSizes(layoutOf(), { size: function () { return 5; }, margin: -1 }); }, /margin/);
    t.throws(function () { addSizes(layoutOf(), { size: function () { return -5; } }); }, /number, or an array/);
    t.throws(function () { addSizes(layoutOf(), { size: function () { return 'big'; } }); }, /number, or an array/);
    t.throws(function () { addSizes(layoutOf(), { size: function () { return [5, 5, 5]; } }); }, /2 sides, not 3/);
    t.throws(function () { addSizes(layoutOf(), { size: function () { return [5, -1]; } }); }, /not negative/);
    // A size without end is refused too: it used to run the layout out of memory
    t.throws(function () { addSizes(layoutOf(), { size: function () { return Infinity; } }); }, /finite number, or an array/);
    t.throws(function () { addSizes(layoutOf(), { size: function () { return [5, Infinity]; } }); }, /finite number/);
    t.throws(function () { addSizes(layoutOf(), { size: function () { return 5; }, margin: Infinity }); }, /margin/);

    // The parts can be left out one by one
    var bare = layoutOf();
    addSizes(bare, { size: function () { return 5; }, springs: false, charge: false, stiffness: 0 });
    t.same(bare.simulator.stages(), ['clear', 'repulsion', 'drag', 'springs', 'integrate']);
    t.equal(bare.simulator.settings.repulsionCharge, 'mass');
  });
});
