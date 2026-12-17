var test = require('tap').test;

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
