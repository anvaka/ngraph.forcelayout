var test = require('tap').test;
var createGraph = require('ngraph.graph');

// modules/routes is an ES module: import() loads it on every Node version CI runs
var routes = import('../modules/routes/index.js');

// Four tables (x, y their middles, y down) and the keys between their rows: two keys of `orders`
// and `items` point at customers.id (one optional), one at products.id
function shop() {
  var table = function (id, x, y, rows) {
    return {id: id, x: x, y: y, width: 10, height: 2 * rows.length + 2, rows: rows.map(function (name, i) { return {name: name, y: y - rows.length + 2 + 2 * i}; })};
  };
  return {
    tables: [
      table('customers', 0, 0, ['id', 'name']),
      table('orders', 30, -10, ['id', 'customer_id', 'product_id']),
      table('items', 30, 12, ['id', 'customer_id', 'note_id']),
      table('products', 60, 0, ['id', 'title'])
    ],
    links: [
      {id: 'a', from: {table: 'orders', row: 'customer_id'}, to: {table: 'customers', row: 'id'}},
      {id: 'b', from: {table: 'items', row: 'customer_id'}, to: {table: 'customers', row: 'id'}},
      {id: 'c', from: {table: 'orders', row: 'product_id'}, to: {table: 'products', row: 'id'}},
      {id: 'd', from: {table: 'items', row: 'note_id'}, to: {table: 'customers', row: 'id'}, optional: true}
    ]
  };
}

function rowOf(scene, end) {
  var table = scene.tables.find(function (t) { return t.id === end.table; });
  return {table: table, y: table.rows.find(function (r) { return r.name === end.row; }).y};
}

test('a link runs in right angles from its row to the row of its key, around the tables', function (t) {
  return routes.then(function (m) {
    var scene = shop();
    var result = m.route(scene);
    t.same(Object.keys(result.lines).sort(), ['a', 'b', 'c', 'd'], 'every link has a line');
    t.ok(result.radius > 0, 'and a radius for its corners');
    scene.links.forEach(function (link) {
      var line = result.lines[link.id];
      [[line[0], link.from], [line[line.length - 1], link.to]].forEach(function (pair) {
        var row = rowOf(scene, pair[1]);
        var side = Math.abs(Math.abs(pair[0][0] - row.table.x) - row.table.width / 2);
        t.ok(side < 1e-9 && Math.abs(pair[0][1] - row.y) <= 0.6, link.id + ' ends on its row, at a side of its table');
      });
      for (var i = 0; i + 1 < line.length; ++i) {
        var p = line[i], q = line[i + 1];
        t.ok(Math.abs(p[0] - q[0]) < 1e-9 || Math.abs(p[1] - q[1]) < 1e-9, link.id + ': piece ' + i + ' is level or upright');
        scene.tables.forEach(function (box) {
          // (the middle of a piece: in no table)
          var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
          var inside = Math.abs(mx - box.x) < box.width / 2 - 1e-6 && Math.abs(my - box.y) < box.height / 2 - 1e-6;
          if (inside) t.fail(link.id + ': piece ' + i + ' runs through ' + box.id);
        });
      }
      for (var k = 1; k + 1 < line.length; ++k) t.ok(line[k][2] >= 0, link.id + ': corner ' + k + ' has its radius');
    });
    t.ok(result.junctions.length >= 1, 'the two required keys that point at customers.id join one line, with a dot');
    result.junctions.forEach(function (j) {
      t.same(j.links.slice().sort(), ['a', 'b'], 'a dot names the links that meet there; the optional key has its own line');
    });
    t.ok(/^M/.test(JSON.stringify(result.routes.a[0][0])) || result.routes.a[0][0] === 'M', 'and an SVG path of each');
  });
});

test('routes do not depend on the order of the tables and links', function (t) {
  return routes.then(function (m) {
    var scene = shop();
    var mixed = {tables: scene.tables.slice().reverse(), links: [scene.links[2], scene.links[0], scene.links[3], scene.links[1]]};
    t.same(m.route(mixed).lines, m.route(scene).lines, 'the same lines');
  });
});

test('a router routes again from its last routes as a table moves', function (t) {
  return routes.then(function (m) {
    var router = m.createRouter();
    var scene = shop();
    var first = router(scene);
    t.ok(first.memo && !Object.keys(first).includes('memo'), 'a result keeps what the next call needs, out of JSON');
    var moved = shop();
    moved.tables[3].y += 3;
    moved.tables[3].rows.forEach(function (row) { row.y += 3; });
    var next = router(moved, {previous: first});
    // (a kept line settles against its old place: it may drift a little, less than 0.1)
    var drift = Math.max.apply(null, next.lines.b.map(function (p, i) { return Math.hypot(p[0] - first.lines.b[i][0], p[1] - first.lines.b[i][1]); }));
    t.ok(next.lines.b.length === first.lines.b.length && drift < 0.1, 'a link far from the moved table keeps its line');
    t.notSame(next.lines.c, first.lines.c, 'the link to the moved table follows it');
    t.same(m.route(moved).lines.c[0], next.lines.c[0], 'from the same row');
  });
});

test('a row may say how far off its middle a link may leave it', function (t) {
  return routes.then(function (m) {
    var scene = shop();
    scene.tables.forEach(function (table) { table.rows.forEach(function (row) { row.band = 0; }); });
    var result = m.route(scene);
    scene.links.forEach(function (link) {
      var line = result.lines[link.id];
      t.equal(line[0][1], rowOf(scene, link.from).y, link.id + ' leaves the middle of its row');
      t.equal(line[line.length - 1][1], rowOf(scene, link.to).y, 'and comes to the middle of the other');
    });
  });
});

test('what the router can not use is left out, and it never throws', function (t) {
  return routes.then(function (m) {
    t.same(m.route(null).lines, {}, 'no scene: no lines');
    t.same(m.route({tables: [{id: 'a', x: NaN, y: 0, width: 1, height: 1, rows: []}], links: [null]}).lines, {}, 'a table with no place, a link that is not one');
    var scene = shop();
    scene.links.push({id: 'e', from: {table: 'orders', row: 'nowhere'}, to: {table: 'customers', row: 'id'}});
    t.notOk('e' in m.route(scene).lines, 'a link from a row that is not there gets no line');
  });
});

// Nodes of any shape (the view's shapes.js): a table with a `shape` and a `corner` radius, and no
// rows. Links between nodes end anywhere on their outlines (free ends)
var viewShapes = import('../modules/view/shapes.js');

function node(id, x, y, width, height, shape, corner) {
  return {id: id, x: x, y: y, width: width, height: height, rows: [], shape: shape, corner: corner};
}

// How far a point (y down) is outside a node's outline: below 0 inside
function outside(S, table, x, y) {
  var kind = S.KINDS[S.ALIASES[table.shape] || table.shape || 'rect'];
  var hx = table.width / 2, hy = table.height / 2;
  var radius = kind === S.KINDS.disc ? Math.min(hx, hy) : kind === S.KINDS.box ? table.corner || 0 : 0;
  return S.shapeDistance(kind, x - table.x, table.y - y, hx, hy, radius);
}

// The least of that along a line, every piece sampled
function deepest(S, table, line) {
  var least = Infinity;
  for (var i = 0; i + 1 < line.length; ++i) {
    for (var k = 0; k <= 40; ++k) {
      least = Math.min(least, outside(S, table, line[i][0] + (line[i + 1][0] - line[i][0]) * k / 40, line[i][1] + (line[i + 1][1] - line[i][1]) * k / 40));
    }
  }
  return least;
}

function rightAngles(t, line, name) {
  for (var i = 0; i + 1 < line.length; ++i) {
    var p = line[i], q = line[i + 1];
    if (!(Math.abs(p[0] - q[0]) < 1e-9 || Math.abs(p[1] - q[1]) < 1e-9)) return t.fail(name + ': piece ' + i + ' is neither level nor upright');
  }
  t.pass(name + ': every piece is level or upright');
}

test('every shape is in the way by its outline, and a line ends on the outline', function (t) {
  return Promise.all([routes, viewShapes]).then(function (loaded) {
    var m = loaded[0], S = loaded[1];
    S.SHAPES.forEach(function (shape) {
      var scene = {
        tables: [node('a', -10, 0, 2, 2, 'disc'), node('o', 0, 0, 8, 6, shape, 1), node('b', 10, 0, 2, 2, 'disc')],
        links: [{id: 'ab', from: {table: 'a'}, to: {table: 'b'}}]
      };
      var line = m.route(scene).lines.ab;
      t.ok(deepest(S, scene.tables[1], line) > 1, shape + ': the line goes round it, clear of its outline');
      t.ok(Math.abs(outside(S, scene.tables[0], line[0][0], line[0][1])) < 1e-6, shape + ': it leaves the disc on its outline');
      t.ok(Math.abs(outside(S, scene.tables[2], line[line.length - 1][0], line[line.length - 1][1])) < 1e-6, 'and comes to the other on its outline');
      rightAngles(t, line, shape);
    });
  });
});

test('a step just inside a node is dearer than one deep under a table', function (t) {
  return Promise.all([import('../modules/routes/router/grid.js'), import('../modules/routes/router/outline.js')]).then(function (loaded) {
    var G = loaded[0], O = loaded[1];
    var grid = G.createGrid();
    var profiles = new Map();
    // A disc one unit across (one or two cells of the grid) and a wide table far from it
    var disc = O.outlineOf(node('d', 0.3, 0.3, 1, 1), O.kindNamed('disc'), 0, profiles);
    var table = O.outlineOf(node('t', 30.1, 0.1, 12, 12), O.kindNamed('rect'), 0, profiles);
    grid.reset([disc, table]);
    var price = function (x, y) { return grid.base[2 * grid.cell(Math.round(x / G.PITCH), Math.round(y / G.PITCH))]; };
    t.equal(price(0, 0), G.COST.table + G.COST.rim, 'a cell inside a small disc is all rim: a line across it reads as a link into it');
    t.equal(price(30, 0), G.COST.table, 'deep under a wide table a step costs what it did');
    t.equal(price(24.6, 0), G.COST.table + G.COST.rim, 'the table\'s cells within a pitch inside its side (0.5 in) are its rim');
    t.ok(G.COST.table + G.COST.rim > 4 * G.COST.bend + 2 * G.COST.touch, 'clipping a node costs more than four bends and a step on its border each side');
  });
});

test('the corners of a disc\'s box are open room', function (t) {
  return Promise.all([routes, viewShapes]).then(function (loaded) {
    var m = loaded[0], S = loaded[1];
    // A line from above the disc's top left to its left: the way round the outside is walled off
    var scene = function (shape) {
      return {
        tables: [node('a', -4.4, -12, 2, 2, 'disc'), node('o', 0, 0, 10, 10, shape), node('b', -12, -4.4, 2, 2, 'disc'), node('w', -12, -12, 6, 6, 'rect')],
        links: [{id: 'ab', from: {table: 'a'}, to: {table: 'b'}}]
      };
    };
    var inBox = function (line) { return line.some(function (p) { return Math.abs(p[0]) < 5 && Math.abs(p[1]) < 5; }); };
    var round = scene('disc'), square = scene('rect');
    var line = m.route(round).lines.ab;
    t.ok(inBox(line) && deepest(S, round.tables[1], line) > 0.5, 'past a disc a line turns within its box, clear of the disc');
    t.notOk(inBox(m.route(square).lines.ab), 'past a box of the same size it may not');
  });
});

test('a row may be on any side: a line leaves it straight out', function (t) {
  return routes.then(function (m) {
    var scene = {
      tables: [
        {id: 'a', x: 0, y: 0, width: 8, height: 4, rows: [{name: 'out', x: 1, sides: ['bottom']}]},
        {id: 'b', x: 3, y: 14, width: 8, height: 4, rows: [{name: 'in', x: -1, sides: ['top']}]},
        {id: 'c', x: 20, y: 7, width: 6, height: 6, rows: [{name: 'any', x: 20, y: 7, sides: ['left', 'right', 'top', 'bottom']}]}
      ],
      links: [
        {id: 'ab', from: {table: 'a', row: 'out'}, to: {table: 'b', row: 'in'}},
        {id: 'ca', from: {table: 'c', row: 'any', side: 'top'}, to: {table: 'a', row: 'out'}}
      ]
    };
    var result = m.route(scene);
    var line = result.lines.ab, last = line[line.length - 1];
    t.ok(Math.abs(line[0][1] - 2) < 1e-9 && Math.abs(line[0][0] - 1) <= 0.6, 'it leaves the bottom of its table, at the row\'s place');
    t.ok(Math.abs(line[0][0] - line[1][0]) < 1e-9 && line[1][1] > line[0][1], 'straight down');
    t.ok(Math.abs(last[1] - 12) < 1e-9 && Math.abs(last[0] + 1) <= 0.6, 'and comes to the top of the other');
    t.ok(Math.abs(line[line.length - 2][0] - last[0]) < 1e-9 && line[line.length - 2][1] < last[1], 'straight down into it');
    rightAngles(t, line, 'ab');
    var up = result.lines.ca;
    t.ok(Math.abs(up[0][1] - 4) < 1e-9 && up[1][1] < up[0][1], 'a link end may name the side it leaves by');
  });
});

test('a link end with no row ends where the router finds best, on any side, its ends spread', function (t) {
  return Promise.all([routes, viewShapes]).then(function (loaded) {
    var m = loaded[0], S = loaded[1];
    var hub = node('hub', 0, 0, 5, 5, 'disc');
    var scene = {tables: [hub], links: []};
    for (var i = 0; i < 12; ++i) {
      var angle = 2 * Math.PI * i / 12 + 0.2;
      scene.tables.push(node('n' + i, Math.cos(angle) * 16, Math.sin(angle) * 12, 2, 2, 'disc'));
      scene.links.push({id: 'l' + i, from: {table: 'hub'}, to: {table: 'n' + i}});
    }
    var result = m.route(scene);
    var sides = {};
    scene.links.forEach(function (link) {
      var line = result.lines[link.id];
      t.ok(Math.abs(outside(S, hub, line[0][0], line[0][1])) < 1e-6, link.id + ' leaves the hub on its outline');
      rightAngles(t, line, link.id);
      // the way the first piece goes: out of the hub, one of the four ways
      var dx = line[1][0] - line[0][0], dy = line[1][1] - line[0][1];
      var side = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'top' : 'bottom');
      t.ok(outside(S, hub, line[1][0], line[1][1]) > outside(S, hub, line[0][0], line[0][1]), link.id + ': out of it');
      (sides[side] = sides[side] || []).push(line[0]);
    });
    t.same(Object.keys(sides).sort(), ['bottom', 'left', 'right', 'top'], 'twelve links leave the hub by all four sides');
    Object.keys(sides).forEach(function (side) {
      var places = sides[side].map(function (p) { return side === 'left' || side === 'right' ? p[1] : p[0]; }).sort(function (a, b) { return a - b; });
      for (var k = 1; k < places.length; ++k) t.ok(places[k] - places[k - 1] > 0.5, side + ': ends apart along the side');
    });
  });
});

test('a routing past its deadline is given up: the router returns null, and routes again after', function (t) {
  return routes.then(function (m) {
    var scene = {
      tables: [node('a', 0, 0, 4, 4, 'box'), node('b', 20, 3, 4, 4, 'box'), node('c', 10, 20, 4, 4, 'disc')],
      links: [{id: 'ab', from: {table: 'a'}, to: {table: 'b'}}, {id: 'bc', from: {table: 'b'}, to: {table: 'c'}}]
    };
    var router = m.createRouter();
    t.equal(router(scene, {deadline: performance.now() - 1}), null, 'a deadline that has passed: given up');
    var result = router(scene, {deadline: performance.now() + 60000});
    t.ok(result && result.routes.ab && result.routes.bc, 'one far enough: routed');
    t.same(router(scene).lines, result.lines, 'and the same as with none, after a routing given up');
  });
});

// Whether two lines (points [x, y, ...]) cross: a run of one crosses a run of the other
function linesCross(p, q) {
  function cross(a, b, c, d) {
    var den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
    if (Math.abs(den) < 1e-12) return false;
    var s = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den;
    var u = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / den;
    return s > 1e-9 && s < 1 - 1e-9 && u > 1e-9 && u < 1 - 1e-9;
  }
  for (var i = 0; i + 1 < p.length; ++i) for (var j = 0; j + 1 < q.length; ++j) if (cross(p[i], p[i + 1], q[j], q[j + 1])) return true;
  return false;
}

test('patterns first: a link a line, an L or a Z fits takes it, the rest are searched around what is in the way', function (t) {
  return routes.then(function (m) {
    var scene = {
      tables: [node('a', 0, 0, 4, 2, 'box'), node('b', 20, 12, 4, 2, 'box'), node('d', 0, 24, 4, 2, 'box'), node('e', 0, 12, 6, 6, 'box')],
      links: [{id: 'ab', from: {table: 'a'}, to: {table: 'b'}}, {id: 'ad', from: {table: 'a'}, to: {table: 'd'}}]
    };
    var result = m.route(scene, {patterns: true});
    t.equal(result.stats.patterns, 1, 'one link by a pattern');
    t.equal(result.stats.searched, 1, 'one searched');
    t.same(result.unrouted, []);
    var ab = result.lines.ab;
    t.equal(ab.length, 3, 'an L: two ends and one corner');
    t.ok(Math.abs(ab[0][0] - 2) < 1e-6 && Math.abs(ab[0][1]) < 1e-6, 'it leaves a by its side, from the middle');
    t.ok(Math.abs(ab[2][0] - 20) < 1e-6 && Math.abs(ab[2][1] - 11) < 1e-6, 'and comes into b by its top');
    var inE = result.lines.ad.some(function (p, i, all) {
      if (i === 0) return false;
      var q = all[i - 1];
      for (var k = 0; k <= 10; ++k) {
        var x = q[0] + (p[0] - q[0]) * k / 10, y = q[1] + (p[1] - q[1]) * k / 10;
        if (Math.abs(x) < 3 && Math.abs(y - 12) < 3) return true;
      }
      return false;
    });
    t.notOk(inE, 'the searched link goes around the node in its way');
    t.ok(result.routes.ab && result.routes.ad, 'both have paths');
  });
});

test('patterns first: lines that leave a node the same way are spread across its side, in an order that does not cross', function (t) {
  return routes.then(function (m) {
    var scene = {
      tables: [node('a', 0, 0, 4, 4, 'box'), node('b1', 10, 8, 2, 2, 'box'), node('b2', 20, 8, 2, 2, 'box')],
      links: [{id: 'near', from: {table: 'a'}, to: {table: 'b1'}}, {id: 'far', from: {table: 'a'}, to: {table: 'b2'}}]
    };
    var result = m.route(scene, {patterns: true});
    var near = result.lines.near, far = result.lines.far;
    t.ok(Math.abs(near[0][1] - far[0][1]) > 0.1, 'they leave a apart');
    t.ok(near[0][1] > far[0][1], 'the one that turns toward b1 first is on that side');
    t.ok(Math.abs(near[0][1]) <= 0.8 * 2 + 1e-9 && Math.abs(far[0][1]) <= 0.8 * 2 + 1e-9, 'both on a\'s side');
    t.notOk(linesCross(near, far), 'and they do not cross');
  });
});

test('patterns first: lines into one node on one track stay one line, with a dot where one joins it', function (t) {
  return routes.then(function (m) {
    var scene = {
      tables: [node('b', 0, 8, 4, 2, 'box'), node('a1', -10, 0, 4, 2, 'box'), node('a2', -20, 4, 4, 2, 'box')],
      links: [{id: 'one', from: {table: 'a1'}, to: {table: 'b'}}, {id: 'two', from: {table: 'a2'}, to: {table: 'b'}}]
    };
    var result = m.route(scene, {patterns: true});
    var one = result.lines.one, two = result.lines.two;
    t.ok(Math.abs(one[one.length - 1][0] - two[two.length - 1][0]) < 1e-6, 'they come into b at one place');
    t.equal(result.junctions.length, 1, 'one dot');
    t.ok(Math.abs(result.junctions[0].x) < 1e-6 && Math.abs(result.junctions[0].y - 4) < 1e-6, 'where the second joins');
  });
});

test('patterns first: past the deadline the search stops, and a call with that result goes on where it stopped', function (t) {
  return routes.then(function (m) {
    var scene = {
      tables: [node('a', 0, 0, 4, 2, 'box'), node('b', 20, 12, 4, 2, 'box'), node('d', 0, 24, 4, 2, 'box'), node('e', 0, 12, 6, 6, 'box')],
      links: [{id: 'ab', from: {table: 'a'}, to: {table: 'b'}}, {id: 'ad', from: {table: 'a'}, to: {table: 'd'}}]
    };
    var router = m.createRouter();
    var first = router(scene, {patterns: true, deadline: performance.now() - 1});
    t.ok(first.late, 'late');
    t.ok(first.lines.ab, 'the pattern is there all the same');
    t.same(first.unrouted, ['ad'], 'the link to search waits');
    t.equal(first.stats.waiting, 1);
    var second = router(scene, {patterns: true, previous: first});
    t.notOk(second.late, 'the next call searches it');
    t.ok(second.lines.ad, 'and routes it');
    var third = router(scene, {patterns: true, previous: second, deadline: performance.now() - 1});
    t.notOk(third.late, 'with nothing moved, a call past its deadline keeps what was searched');
    t.same(third.lines.ad, second.lines.ad);
    t.equal(third.stats.fresh, 0, 'without searching again');
  });
});

test('a large node with no named end has hundreds of places a link may leave from, and routes', function (t) {
  return routes.then(function (m) {
    // a box 60 wide has a hundred tracks on each side: more starts than a byte can count
    var scene = {
      tables: [node('a', 0, 0, 60, 60, 'box'), node('b', 80, 3, 4, 4, 'box')],
      links: [{id: 'out', from: {table: 'a'}, to: {table: 'b'}}, {id: 'in', from: {table: 'b'}, to: {table: 'a'}}]
    };
    var result = m.route(scene);
    t.same(result.unrouted, [], 'no link is left out');
    t.ok(result.routes.out && result.routes.in, 'both ways are routed');
  });
});

test('a loop leaves its node by one side and comes back by another; links between one pair each get a line', function (t) {
  return Promise.all([routes, viewShapes]).then(function (loaded) {
    var m = loaded[0], S = loaded[1];
    var a = node('a', 0, 0, 4, 4, 'disc'), b = node('b', 14, 0, 6, 4, 'box', 0.5);
    var scene = {
      tables: [a, b],
      links: [
        {id: 'aa', from: {table: 'a'}, to: {table: 'a'}},
        {id: 'bb', from: {table: 'b'}, to: {table: 'b'}},
        {id: 'ab1', from: {table: 'a'}, to: {table: 'b'}},
        {id: 'ab2', from: {table: 'a'}, to: {table: 'b'}},
        {id: 'ba', from: {table: 'b'}, to: {table: 'a'}}
      ]
    };
    var result = m.route(scene);
    t.same(Object.keys(result.lines).sort(), ['aa', 'ab1', 'ab2', 'ba', 'bb'], 'every link has a line');
    [['aa', a], ['bb', b]].forEach(function (pair) {
      var line = result.lines[pair[0]], last = line.length - 1;
      t.ok(line.length >= 4, pair[0] + ' goes out and comes back');
      t.ok(Math.abs(outside(S, pair[1], line[0][0], line[0][1])) < 1e-6 && Math.abs(outside(S, pair[1], line[last][0], line[last][1])) < 1e-6, 'from the outline to the outline');
      var level = function (p, q) { return Math.abs(p[1] - q[1]) < 1e-9; };
      t.not(level(line[0], line[1]), level(line[last - 1], line[last]), 'by two sides that meet at a corner of the node');
      t.ok(deepest(S, pair[1], line.slice(1, -1)) > 0.5, 'and between, clear of the node');
      rightAngles(t, line, pair[0]);
    });
    t.notSame(result.lines.ab1, result.lines.ab2, 'two links between one pair of nodes take two lines');
  });
});

test('a link from a row to its own node is a loop too, and so is a link from a row back to it', function (t) {
  return Promise.all([routes, viewShapes]).then(function (loaded) {
    var m = loaded[0], S = loaded[1];
    var a = {id: 'a', x: 0, y: 0, width: 4, height: 4, shape: 'disc', rows: [{name: 'r', y: 0}, {name: 'top', x: 0, sides: ['top']}]};
    var scene = {
      tables: [a],
      links: [
        {id: 'row to node', from: {table: 'a', row: 'r'}, to: {table: 'a'}},
        {id: 'node to row', from: {table: 'a'}, to: {table: 'a', row: 'r'}},
        {id: 'top to top', from: {table: 'a', row: 'top'}, to: {table: 'a', row: 'top'}}
      ]
    };
    var result = m.route(scene);
    t.same(result.unrouted, [], 'every one is routed');
    scene.links.forEach(function (link) {
      var line = result.lines[link.id], last = line.length - 1;
      t.ok(Math.abs(outside(S, a, line[0][0], line[0][1])) < 1e-6 && Math.abs(outside(S, a, line[last][0], line[last][1])) < 1e-6, link.id + ': from the outline to the outline');
      t.ok(deepest(S, a, line.slice(1, -1)) > 0.5, link.id + ': clear of the node between');
      rightAngles(t, line, link.id);
    });
    var top = result.lines['top to top'];
    t.ok(top[0][1] < 0 && top[top.length - 1][1] < 0 && top[1][1] < top[0][1], 'a row with one side leaves it and comes back to it beside itself');
    t.ok(Math.abs(top[0][0] - top[top.length - 1][0]) > 0.5, 'its two ends apart');
  });
});

test('a row\'s ends stay on the part of its side that faces that way', function (t) {
  return Promise.all([routes, viewShapes]).then(function (loaded) {
    var m = loaded[0], S = loaded[1];
    // a row near a disc's edge, crowded: the ends may not slide off the disc's top
    var a = {id: 'a', x: 0, y: 0, width: 3, height: 3, shape: 'disc', rows: [{name: 'top', x: -0.7, sides: ['top']}]};
    var scene = {tables: [a], links: []};
    for (var i = 0; i < 4; ++i) {
      scene.tables.push(node('n' + i, -12 + 8 * i, -12, 2, 2, 'disc'));
      scene.links.push({id: 'l' + i, from: {table: 'n' + i}, to: {table: 'a', row: 'top'}, kind: i});
    }
    var result = m.route(scene);
    scene.links.forEach(function (link) {
      var line = result.lines[link.id], end = line[line.length - 1];
      t.ok(Math.abs(outside(S, a, end[0], end[1])) < 1e-6, link.id + ' ends on the disc');
      t.ok(Math.abs(end[0]) <= 1.5 * Math.SQRT1_2 + 1e-6, 'on the part of it that faces up');
    });
  });
});

test('an end in front of another end\'s side is still routed', function (t) {
  return routes.then(function (m) {
    // the bottom of a pill above the corner of a box: the stub down from the pill runs in front
    // of the box's top, where the box's own end would leave
    var scene = {
      tables: [
        {id: 'box', x: 10.88, y: 25.99, width: 3.17, height: 4.59, rows: []},
        {id: 'pill', x: 8.59, y: 20.4, width: 3.66, height: 2.15, shape: 'pill', rows: [{name: 'bottom', x: 8.59, sides: ['bottom']}]}
      ],
      links: [{id: 'l', from: {table: 'box'}, to: {table: 'pill', row: 'bottom'}}]
    };
    var result = m.route(scene);
    t.same(result.unrouted, [], 'it has a route');
    rightAngles(t, result.lines.l, 'l');
  });
});

test('random scenes of every shape route the same in any order, with no link left out', function (t) {
  return routes.then(function (m) {
    var seed = 1;
    var random = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    var shapes = ['rect', 'box', 'disc', 'pill', 'ellipse', 'diamond', 'hexagon', 'triangle'];
    for (var k = 0; k < 8; ++k) {
      var tables = [], links = [];
      var count = 4 + Math.floor(random() * 6);
      for (var i = 0; i < count; ++i) {
        var shape = shapes[Math.floor(random() * shapes.length)], width = 2 + random() * 5;
        var table = {id: 't' + i, x: random() * 40, y: random() * 30, width: width, height: shape === 'disc' ? width : 2 + random() * 4, shape: shape, corner: shape === 'box' ? random() : undefined, rows: []};
        if (random() < 0.4) table.rows.push({name: 'top', x: table.x + (random() - 0.5) * width * 0.6, sides: ['top']}, {name: 'r', y: table.y});
        tables.push(table);
      }
      for (var j = 0; j < count * 1.5; ++j) {
        var a = tables[Math.floor(random() * count)], b = random() < 0.15 ? a : tables[Math.floor(random() * count)];
        var endOf = function (one) { return one.rows.length && random() < 0.5 ? {table: one.id, row: one.rows[Math.floor(random() * 2)].name} : {table: one.id}; };
        links.push({id: 'l' + j, from: endOf(a), to: endOf(b), kind: random() < 0.5 ? 'x' : 'y'});
      }
      var one = m.route({tables: tables, links: links});
      var two = m.route({tables: tables.slice().reverse(), links: links.slice().reverse()});
      t.same(one.unrouted, [], 'scene ' + k + ': every link is routed');
      var sorted = function (lines) { return Object.keys(lines).sort().map(function (id) { return [id, lines[id]]; }); };
      t.same(sorted(two.lines), sorted(one.lines), 'scene ' + k + ': the same lines in any order');
    }
  });
});

test('nodes of any shape route the same in any order', function (t) {
  return routes.then(function (m) {
    var scene = {
      tables: [node('a', 0, 0, 4, 4, 'disc'), node('b', 12, 3, 5, 3, 'hexagon'), node('c', 5, 12, 5, 4, 'triangle'), node('d', -9, 9, 5, 3, 'box', 0.6)].concat(shop().tables.map(function (table) {
        return Object.assign({}, table, {x: table.x + 30});
      })),
      links: [
        {id: 'ab', from: {table: 'a'}, to: {table: 'b'}}, {id: 'ac', from: {table: 'a'}, to: {table: 'c'}}, {id: 'cb', from: {table: 'c'}, to: {table: 'b'}},
        {id: 'aa', from: {table: 'a'}, to: {table: 'a'}}, {id: 'da', from: {table: 'd'}, to: {table: 'a'}}, {id: 'da2', from: {table: 'd'}, to: {table: 'a'}},
        {id: 'bk', from: {table: 'b'}, to: {table: 'customers', row: 'id'}}
      ]
    };
    var mixed = {tables: scene.tables.slice().reverse(), links: scene.links.slice().reverse()};
    var one = m.route(scene), two = m.route(mixed);
    t.same(two.lines, one.lines, 'the same lines');
    t.same(two.junctions, one.junctions, 'and dots');
    t.equal(Object.keys(one.lines).length, scene.links.length, 'a row of a table and a node with no rows may be linked');
  });
});

test('a shape, a corner or a side that is not one leaves out what has it', function (t) {
  return routes.then(function (m) {
    var scene = {
      tables: [
        node('a', 0, 0, 4, 4, 'disc'), node('blob', 10, 0, 4, 4, 'blob'), node('c', 20, 0, 4, 4, 'box', 'round'),
        {id: 'd', x: 0, y: 10, width: 6, height: 4, rows: [{name: 'up', sides: ['top']}, {name: 'odd', y: 10, sides: ['left', 'up']}, {name: 'fine', y: 10}]}
      ],
      links: [
        {id: 'blob', from: {table: 'a'}, to: {table: 'blob'}},
        {id: 'corner', from: {table: 'a'}, to: {table: 'c'}},
        {id: 'no place', from: {table: 'a'}, to: {table: 'd', row: 'up'}},
        {id: 'no side', from: {table: 'a'}, to: {table: 'd', row: 'odd'}},
        {id: 'wrong side', from: {table: 'a'}, to: {table: 'd', row: 'fine', side: 'top'}},
        {id: 'fine', from: {table: 'a'}, to: {table: 'd', row: 'fine', side: 'left'}}
      ]
    };
    var result = m.route(scene);
    t.same(Object.keys(result.lines), ['fine'], 'only the link between ends that are there has a line');
    t.same(result.unrouted, [], 'and every link the router took was routed');
  });
});

// routeLinks with what it asks of a view: the nodes as drawn, their places, the ends of links
function fakeView(graph, place, shapeOf, endShapes) {
  var hooks = [], listeners = {}, drawings = [], events = [];
  var nodes = [];
  graph.forEachNode(function (n) { nodes.push(n); });
  var ctx = {
    gl: {},
    addLayer: function () {},
    requestFrame: function () {},
    onFrame: function (fn) { hooks.push(fn); },
    on: function (name, fn) { listeners[name] = fn; },
    emit: function (name, fields) { events.push([name, fields]); return {defaultPrevented: false}; },
    graph: graph,
    layout: {getNodePosition: function (id) { return place[id]; }},
    nodeShapes: function () {
      var shapes = [], kinds = [], corners = [];
      nodes.forEach(function (n) { var s = shapeOf(n); shapes.push(s.width, s.height); kinds.push(s.kind); corners.push(s.corner || 0); });
      return {nodes: nodes, shapes: shapes, kinds: kinds, corners: corners};
    },
    linkEndShapes: endShapes,
    view: {setDrawing: function (d) { drawings.push(d); }, getDrawing: function () { return {linkPath: 'elbow', linkCorner: 4}; }}
  };
  return {ctx: ctx, hooks: hooks, listeners: listeners, drawings: drawings, events: events};
}

test('routeLinks: a first routing too slow to finish while nodes may move is given up, and done once they keep still', function (t) {
  return Promise.all([routes, viewShapes]).then(function (loaded) {
    var m = loaded[0], S = loaded[1];
    // a grid of 10 × 10 discs linked to their neighbours: 180 links, a few hundred ms to route
    var graph = createGraph(), place = {};
    for (var i = 0; i < 10; ++i) {
      for (var j = 0; j < 10; ++j) {
        var id = i + '_' + j;
        place[id] = {x: i * 6, y: j * 6};
        if (i) graph.addLink((i - 1) + '_' + j, id);
        if (j) graph.addLink(i + '_' + (j - 1), id);
      }
    }
    var fake = fakeView(graph, place, function () { return {width: 2, height: 0, kind: S.KINDS.disc}; }, function () { return null; });
    var started = Date.now();
    var api = m.routeLinks.attach(fake.ctx, {most: 200});
    t.equal(fake.events.length, 0, 'the first routing is given up: the page is not held');
    t.ok(Date.now() - started < 2000, 'and attaching took little time');
    return new Promise(function (resolve) {
      (function check() {
        if (fake.events.length || Date.now() - started > 20000) return resolve();
        setTimeout(check, 50);
      })();
    }).then(function () {
      t.equal(fake.events.length, 1, 'once the nodes kept still, it routed');
      t.equal(fake.events[0] && fake.events[0][1].routed, graph.getLinksCount(), 'every link');
      api.dispose();
    });
  });
});

test('routeLinks routes every link of a view: free ends, named ends on any side, loops', function (t) {
  return Promise.all([routes, viewShapes]).then(function (loaded) {
    var m = loaded[0], S = loaded[1];
    var graph = createGraph({multigraph: true});
    ['a', 'b', 'c'].forEach(function (id) { graph.addNode(id); });
    var ab = graph.addLink('a', 'b'), bc = graph.addLink('b', 'c', {from: 'out'}), cc = graph.addLink('c', 'c');
    // (the view's y runs up)
    var place = {a: {x: 0, y: 0}, b: {x: 14, y: 0}, c: {x: 14, y: -14}};
    var fake = fakeView(graph, place, function (n) {
      return n.id === 'b' ? {width: 6, height: 4, kind: S.KINDS.box, corner: 0.1} : {width: 4, height: 0, kind: S.KINDS.disc};
    }, function (link, side) {
      // b's end 'out': a line along its bottom, facing down
      return side === 'from' && link.data && link.data.from === 'out' ? [{x: 1, y: -2, width: 2, height: 0, facing: [0, -1]}] : null;
    });
    var api = m.routeLinks.attach(fake.ctx, {otherwise: 'curve'});
    var drawing = fake.drawings[fake.drawings.length - 1];
    [ab, bc, cc].forEach(function (link) { t.ok(api.through(link) && drawing.linkPath(link).through, 'link ' + link.fromId + link.toId + ' is routed'); });
    t.same(fake.events[0][1].routed, 3, 'the routes event says how many');
    var first = api.through(bc)[0];
    t.ok(Math.abs(first[0] - 15) <= 1 && first[1] < -2, 'a named end that faces down: the line leaves the bottom of its node, at the end\'s place');
    t.ok(api.through(cc).length >= 3, 'a loop goes round');
    t.ok(drawing.linkCorner.scene > 0, 'with round corners');

    place.c = {x: 20, y: -14};
    fake.hooks.forEach(function (fn) { fn({positions: true}); });
    return new Promise(function (resolve) { setTimeout(resolve, 50); }).then(function () {
      t.equal(fake.events.length, 2, 'a node that moves is routed again');
      t.notSame(api.through(bc), [first], 'its links follow it');

      var few = fakeView(graph, place, function () { return {width: 2, height: 0, kind: S.KINDS.disc}; }, function () { return null; });
      var none = m.routeLinks.attach(few.ctx, {most: 2, otherwise: 'curve'});
      t.same([few.events[0][1].routed, few.events[0][1].skipped], [0, 3], 'more links than `most`: none is routed');
      t.equal(none.through(ab), null);
      t.equal(few.drawings[0].linkPath(ab), 'curve', 'they are drawn as `otherwise`');
      api.dispose();
      t.same(fake.drawings[fake.drawings.length - 1], {linkPath: 'elbow', linkCorner: 4}, 'gone, it gives the links back the paths they had');
      none.dispose();
    });
  });
});
