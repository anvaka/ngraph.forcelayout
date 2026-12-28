var test = require('tap').test;
var createGraph = require('ngraph.graph');
var bends = import('../modules/routes/bends.js');
var patterns = import('../modules/routes/router/patterns.js');
var routes = import('../modules/routes/index.js');
var viewShapes = import('../modules/view/shapes.js');

function box(id, x, y, width, height, shape) {
  return {id: id, x: x, y: y, width: width, height: height, shape: shape || 'rect'};
}

// How deep the line a → points → b runs inside a node (sampled; below 0: it keeps off it)
function deepest(points, node) {
  var most = -Infinity;
  for (var i = 1; i < points.length; ++i) {
    for (var s = 0; s <= 200; ++s) {
      var x = points[i - 1][0] + (points[i][0] - points[i - 1][0]) * s / 200 - node.x;
      var y = points[i - 1][1] + (points[i][1] - points[i - 1][1]) * s / 200 - node.y;
      most = Math.max(most, node.shape === 'disc' ? node.width / 2 - Math.hypot(x, y) : Math.min(node.width / 2 - Math.abs(x), node.height / 2 - Math.abs(y)));
    }
  }
  return most;
}

test('only the links under a node bend, and they keep off it', function (t) {
  return bends.then(function (m) {
    ['rect', 'disc'].forEach(function (shape) {
      var nodes = [box('a', 0, 0, 2, 2), box('b', 20, 0, 2, 2), box('in the way', 10, 0.5, 4, 4, shape), box('c', 0, 20, 2, 2)];
      var found = m.findBends(nodes, [{id: 'ab', from: 'a', to: 'b'}, {id: 'ac', from: 'a', to: 'c'}, {id: 'loop', from: 'a', to: 'a'}, {id: 'gone', from: 'a', to: 'nowhere'}]);
      t.same(Array.from(found.bends.keys()), ['ab'], shape + ': the others stay straight');
      t.same(found.left, []);
      var way = found.bends.get('ab');
      t.ok(deepest([[0, way[0][1]]].concat(way, [[20, way[way.length - 1][1]]]), nodes[2]) < 0, 'it keeps off the node');
      t.ok(way.every(function (p) { return p[1] < 0; }), 'on the side where the way is shorter');
    });
  });
});

test('a way around one node keeps off the next one too', function (t) {
  return bends.then(function (m) {
    // the shorter way around the first (below) is shut by the second
    var nodes = [box('a', 0, 0, 2, 2), box('b', 30, 0, 2, 2), box('one', 15, 0.5, 4, 4), box('two', 15, -4, 4, 4)];
    var way = m.findBends(nodes, [{id: 'ab', from: 'a', to: 'b'}]).bends.get('ab');
    t.ok(way, 'it is bent');
    var line = [[0, 0]].concat(way, [[30, 0]]);
    t.ok(deepest(line, nodes[2]) < 0 && deepest(line, nodes[3]) < 0, 'clear of both');
  });
});

test('links around one corner are spread apart', function (t) {
  return bends.then(function (m) {
    var nodes = [box('wall', 0, 0, 4, 20)], links = [];
    for (var i = 0; i < 3; ++i) {
      nodes.push(box('l' + i, -15, 6 + 3 * i, 2, 2), box('r' + i, 15, 6 + 3 * i, 2, 2));
      links.push({id: i, from: 'l' + i, to: 'r' + i});
    }
    var found = m.findBends(nodes, links);
    var tops = Array.from(found.bends.values()).map(function (way) { return Math.max.apply(null, way.map(function (p) { return p[1]; })); });
    t.ok(tops.length >= 2, 'more than one goes around');
    tops.sort(function (p, q) { return p - q; });
    for (var k = 1; k < tops.length; ++k) t.ok(tops[k] - tops[k - 1] > 0.1, 'each on its own line');
  });
});

test('a link with no good way around is left straight, and said so', function (t) {
  return bends.then(function (m) {
    var nodes = [box('a', 0, 0, 2, 2), box('b', 6, 0, 2, 2), box('wall', 3, 0, 1, 100)];
    var found = m.findBends(nodes, [{id: 'ab', from: 'a', to: 'b'}]);
    t.equal(found.bends.size, 0);
    t.same(found.left, ['ab']);
    t.same(m.findBends([], []).left, [], 'nothing to do in an empty scene');
  });
});

test('bendLinks draws the bends, again when a node moves, and gives the links back', function (t) {
  return Promise.all([bends, viewShapes]).then(function (loaded) {
    var m = loaded[0], S = loaded[1];
    var graph = createGraph();
    var ab = graph.addLink('a', 'b'), bc = graph.addLink('b', 'c');
    var place = {a: {x: 0, y: 0}, b: {x: 20, y: 0}, c: {x: 10, y: 0.5}};
    var nodes = [], hook, drawings = [], events = [];
    graph.forEachNode(function (n) { nodes.push(n); });
    var api = m.bendLinks.attach({
      graph: graph,
      layout: {getNodePosition: function (id) { return place[id]; }},
      nodeShapes: function () { return {nodes: nodes, shapes: [4, 0, 4, 0, 4, 0], kinds: nodes.map(function () { return S.KINDS.disc; })}; },
      linkEndShapes: function () { return null; },
      onFrame: function (fn) { hook = fn; },
      emit: function (name, e) { events.push([name, e]); },
      view: {getDrawing: function () { return {linkPath: 'curve', linkCorner: 4}; }, setDrawing: function (d) { drawings.push(d); }}
    });
    t.ok(api.through(ab) && drawings[0].linkPath(ab).through, 'the link under c is bent');
    t.equal(drawings[0].linkPath(bc), 'curve', 'the other is drawn as before');
    t.equal(events[0][0], 'routes');
    t.same([events[0][1].bent, events[0][1].left, events[0][1].links], [1, 0, 2]);
    place.c = {x: 10, y: 30};
    hook({positions: true});
    return new Promise(function (resolve) { setTimeout(resolve, 100); }).then(function () {
      t.equal(api.through(ab), null, 'c moved away: straight again');
      api.dispose();
      t.same(drawings[drawings.length - 1], {linkPath: 'curve', linkCorner: 4});
      var count = drawings.length;
      hook({positions: true});
      return new Promise(function (resolve) { setTimeout(resolve, 50); }).then(function () { t.equal(drawings.length, count, 'and it stops'); });
    });
  });
});

test('patterns: a straight line slides past a node in its way', function (t) {
  return patterns.then(function (m) {
    var nodes = [box('a', 0, 0, 10, 2), box('b', 0, 20, 10, 2), box('c', 1, 10, 4, 2)];
    var line = m.findPatterns({tables: nodes, links: [{id: 'l', from: {table: 'a'}, to: {table: 'b'}}]}).lines.get('l');
    t.equal(line.length, 2, 'straight');
    t.ok(line[0][0] < -1.3, 'beside the node');
  });
});

test('patterns: a line does not squeeze into a corner where another shape fits', function (t) {
  return patterns.then(function (m) {
    var nodes = [box('a', 0, 0, 10, 2), box('b', 9.9, 10, 10, 2)];
    var line = m.findPatterns({tables: nodes, links: [{id: 'l', from: {table: 'a'}, to: {table: 'b'}}]}).lines.get('l');
    t.ok(line.length > 2, 'it turns');
  });
});

test('patterns: lines nearly on one track are spread, two opposite ones too', function (t) {
  return routes.then(function (m) {
    var nodes = [box('a', 0, 0, 10, 2), box('b', 0.2, 20, 10, 2)];
    var result = m.route({tables: nodes, links: [{id: 'down', from: {table: 'a'}, to: {table: 'b'}}, {id: 'up', from: {table: 'b'}, to: {table: 'a'}}]}, {patterns: true});
    t.ok(Math.abs(result.lines.down[0][0] - result.lines.up[0][0]) >= 0.4 - 1e-6, 'apart');
  });
});
