var test = require('tap').test;
var createGraph = require('ngraph.graph');
var createLayout = require('..');

// The shapes of nodes in modules/view: the parts that run without WebGL or a page
var math = import('../modules/view/math.js');
var pick = import('../modules/view/pick.js');
var positions = import('../modules/view/positions.js');
var shapes = import('../modules/view/shapes.js');
var text = import('../modules/view/names/text.js');
var picture = import('../modules/view/picture/index.js');

// A camera 100 units above the origin, looking down, on an 800 x 600 canvas: the plane z = 0
// shows 3 CSS pixels per unit, and the origin is at (400, 300). `flip` mirrors the view in y.
function topDown(m, flip) {
  var front = 0.01, aspect = 800 / 600;
  var projection = new Float64Array(16);
  projection[0] = 1 / aspect; projection[5] = 1; projection[10] = -1; projection[11] = -1; projection[14] = -2 * front;
  var view = identity();
  if (flip) view[5] = -1;
  view[14] = -100;
  return m.createProjector().set(projection, view, identity(), 800, 600);
}

function identity() {
  var out = new Float64Array(16);
  out[0] = out[5] = out[10] = out[15] = 1;
  return out;
}

// One node at the origin, `width` by `height`, of the kind `kind`
function one(projector, width, height, kind, D) {
  return {
    pos: new Float64Array(D === 3 ? [0, 0, 0] : [0, 0]), D: D || 2, count: 1,
    sizes: new Float32Array([Math.hypot(width, height)]), maxSize: Math.hypot(width, height),
    shapes: new Float32Array([width, height]), kinds: new Float32Array([kind]), projector: projector
  };
}

function near(t, found, wanted, message) {
  t.ok(Math.abs(found - wanted) < 1e-6, message + ' (' + found + ' for ' + wanted + ')');
}

test('a shape is a name, and the size says whether it is a dot or has sides', function (t) {
  return shapes.then(function (m) {
    var K = m.KINDS;
    t.equal(m.kindOf(undefined, false), K.disc, 'a number alone is a disc');
    t.equal(m.kindOf(undefined, true), K.box, 'a pair alone is a box');
    t.equal(m.kindOf('no such shape', true), K.box, 'a name that is not known changes nothing');
    t.equal(m.kindOf('disc', true), K.ellipse, 'a disc with a width and a height is an ellipse');
    t.equal(m.kindOf('ellipse', false), K.disc, 'and an ellipse of one size is a disc');
    t.equal(m.kindOf('pill', true), K.disc, 'a pill is a disc that is wider than high');
    t.equal(m.kindOf('circle', false), K.disc);
    t.equal(m.kindOf('square', false), K.rect);
    t.equal(m.kindOf('rhombus', true), K.diamond);
    t.equal(m.kindOf('toString', true), K.box, 'only its own names');
    m.SHAPES.forEach(function (name) {
      t.ok(K[name] !== undefined, name + ' has a kind');
      t.equal(m.shapeName(m.kindOf(name, true), true), name === 'disc' ? 'ellipse' : name, name + ' keeps its name');
    });
    t.equal(m.shapeName(K.disc, false), 'disc');
    t.equal(m.cornerRadius(K.disc, 4, 1, 0.25), 1, 'a pill: corners of half its height');
    t.equal(m.cornerRadius(K.box, 4, 1, 0.25), 0.5, 'a box: a share of its shorter side');
    t.equal(m.cornerRadius(K.box, 4, 1, 3), 1, 'never more than half of it');
    t.equal(m.cornerRadius(K.diamond, 4, 1, 0.25), 0);
    t.end();
  });
});

test('the distance to the border of each shape', function (t) {
  return shapes.then(function (m) {
    var K = m.KINDS, d = m.shapeDistance;
    // Every shape: its middle is inside, a far point is outside, and it is the same on both sides
    m.SHAPES.forEach(function (name) {
      var kind = m.kindOf(name, true);
      t.ok(d(kind, 0, 0, 4, 2, 0) < 0, name + ': the middle is inside');
      t.ok(d(kind, 40, 0, 4, 2, 0) > 30, name + ': far away is outside');
      near(t, d(kind, -1.5, 0.5, 4, 2, 0), d(kind, 1.5, 0.5, 4, 2, 0), name + ': the same on its left and right');
      // The distance grows by 1 a unit farther out, where the border is straight ahead
      near(t, d(kind, 0, -7, 4, 2, 0) - d(kind, 0, -6, 4, 2, 0), 1, name + ': a unit is a unit');
    });

    near(t, d(K.disc, 3, 4, 2, 2, 2), 3, 'a disc: the distance to its circle');
    near(t, d(K.disc, 5, 0, 4, 1, 1), 1, 'a pill: from its round end');
    near(t, d(K.rect, 7, 6, 4, 2, 0), 5, 'a rectangle: from its corner');
    t.ok(d(K.box, 3.9, 1.9, 4, 2, 1) > 0, 'a round corner leaves the box\'s corner outside');
    t.ok(d(K.rect, 3.9, 1.9, 4, 2, 0) < 0, 'a square one does not');

    near(t, d(K.ellipse, 4, 0, 4, 2), 0, 'an ellipse: its ends are on it');
    near(t, d(K.ellipse, 0, -2, 4, 2), 0);
    near(t, d(K.ellipse, 0, 5, 3, 3), 2, 'and it is exact for a circle');
    t.ok(d(K.ellipse, 3.5, 1.7, 4, 2) > 0, 'the corner of its box is outside');

    near(t, d(K.diamond, 4, 0, 4, 2), 0, 'a diamond: its points are on it');
    near(t, d(K.diamond, 0, 2, 4, 2), 0);
    near(t, d(K.diamond, 2, 1, 4, 2), 0, 'and so is the middle of a side');
    near(t, d(K.diamond, 6, 0, 4, 2), 2, 'from a point');
    t.ok(d(K.diamond, 3, 1.5, 4, 2) > 0, 'the corner of its box is outside');

    near(t, d(K.hexagon, 4, 0, 4, 2), 0, 'a hexagon: a point at each side');
    near(t, d(K.hexagon, 1, 2, 4, 2), 0, 'a flat top');
    near(t, d(K.hexagon, 0, 5, 4, 2), 3);
    near(t, d(K.hexagon, 0, 0, 4, 2), -2, 'its middle is its height from the top');
    t.ok(d(K.hexagon, 3.5, 1.8, 4, 2) > 0 && d(K.hexagon, 2, 1.8, 4, 2) < 0, 'narrower near its top');

    near(t, d(K.triangle, 0, 2, 4, 2), 0, 'a triangle: its top');
    near(t, d(K.triangle, 4, -2, 4, 2), 0, 'and the ends of its base');
    near(t, d(K.triangle, 0, -5, 4, 2), 3, 'under its base');
    t.ok(d(K.triangle, 3, -1.5, 4, 2) < 0, 'wide at the bottom');
    t.ok(d(K.triangle, 3, 1.5, 4, 2) > 0, 'narrow at the top');

    // Corners of a picture: on the border, each of them
    [K.diamond, K.hexagon, K.triangle].forEach(function (kind) {
      var points = m.shapePoints(kind, 10, 20, 4, 2);
      for (var i = 0; i < points.length; i += 2) {
        // A picture's y runs down
        near(t, d(kind, points[i] - 10, 20 - points[i + 1], 4, 2), 0, 'a corner is on the border');
      }
    });
    t.equal(m.shapePoints(K.box, 0, 0, 4, 2), null, 'a box has no points: a picture has rectangles');
    t.end();
  });
});

test('collectNodes reads the shape of each node', function (t) {
  return positions.then(function (m) {
    var graph = createGraph();
    graph.addNode('dot', {size: 3});
    graph.addNode('gem', {size: 3, shape: 'diamond'});
    graph.addNode('box', {size: [8, 6]});
    graph.addNode('egg', {size: [8, 6], shape: 'ellipse'});
    graph.addNode('hex', {size: [8, 6], shape: 'hexagon'});
    var layout = createLayout(graph);
    var row = function (id) { return layout.getBody(id).index; };
    var sizeOf = function (node) { return node.data.size; };
    var plain = m.collectNodes(graph, layout, null, sizeOf, 1);
    t.same([plain.kinds[row('dot')], plain.kinds[row('gem')], plain.kinds[row('box')], plain.kinds[row('egg')]], [0, 0, 1, 1],
      'without shapes: discs and boxes');

    var nodes = m.collectNodes(graph, layout, null, sizeOf, 1, function (node) { return node.data.shape; });
    t.same([nodes.kinds[row('dot')], nodes.kinds[row('gem')], nodes.kinds[row('box')], nodes.kinds[row('egg')], nodes.kinds[row('hex')]],
      [0, 4, 1, 3, 5], 'a kind for each node');
    t.same([nodes.shapes[2 * row('gem')], nodes.shapes[2 * row('gem') + 1]], [3, 0], 'a dot stays a dot, whatever its shape');
    t.equal(nodes.boxed, 3, 'three nodes have sides');
    t.equal(nodes.cornered, 1, 'and one dot is not a disc');
    t.equal(plain.cornered, 0);
    t.equal(plain.corners[row('box')], 0.25, 'boxes have the default corners');
    var own = m.collectNodes(graph, layout, null, sizeOf, 1, null, function (node) { return node.id === 'box' ? 0.1 : 0.9; });
    near(t, own.corners[row('box')], 0.1, 'or their own share', 1e-6);
    t.equal(own.corners[row('egg')], 0.5, 'which is at most a half');
    t.end();
  });
});

test('a node with sides is picked by its outline', function (t) {
  return Promise.all([math, pick, shapes]).then(function (mods) {
    var m = mods[0], pickNode = mods[1].pickNode, K = mods[2].KINDS;
    var projector = topDown(m);
    // 40 x 20 units: 120 x 60 pixels around (400, 300). The corner of that box, 10 pixels in:
    var cornerX = 400 + 50, cornerY = 300 - 20;

    var hit = pickNode(one(projector, 40, 20, K.rect), cornerX, cornerY, 0);
    t.ok(hit && hit.inside, 'a rectangle has its corner');
    [K.ellipse, K.diamond, K.hexagon, K.triangle].forEach(function (kind) {
      t.equal(pickNode(one(projector, 40, 20, kind), cornerX, cornerY, 0), null, 'kind ' + kind + ' does not');
      var middle = pickNode(one(projector, 40, 20, kind), 400, 300, 0);
      t.ok(middle && middle.inside, 'kind ' + kind + ' has its middle');
      var reached = pickNode(one(projector, 40, 20, kind), cornerX, cornerY, 40);
      t.ok(reached && !reached.inside && reached.distance > 0, 'and is within reach from the corner');
    });

    var diamond = pickNode(one(projector, 40, 20, K.diamond), 400 + 70, 300, 20);
    near(t, diamond.distance, 10, 'the reach is measured from a diamond\'s point');
    t.equal(diamond.radius, 30, 'half its shorter side');

    // A triangle points up: above its middle it is narrow, below it is wide
    var triangle = one(projector, 40, 20, K.triangle);
    t.equal(pickNode(triangle, 400 + 40, 300 - 20, 0), null, 'up and to the side: outside');
    t.ok(pickNode(triangle, 400 + 40, 300 + 20, 0), 'down and to the side: inside');
    // In a view that mirrors the scene it still points up on the screen, as it is drawn
    var mirrored = one(topDown(m, true), 40, 20, K.triangle);
    t.equal(pickNode(mirrored, 400 + 40, 300 - 20, 0), null, 'mirrored: still narrow at the top');
    t.ok(pickNode(mirrored, 400 + 40, 300 + 20, 0), 'and wide at the bottom');
    // With depth: as it shows from straight ahead
    var deep = one(projector, 40, 20, K.triangle, 3);
    t.equal(pickNode(deep, 400 + 40, 300 - 20, 0), null, '3D: narrow at the top');
    t.ok(pickNode(deep, 400 + 40, 300 + 20, 0), '3D: wide at the bottom');

    // A box with round corners, when the view says how round
    var round = one(projector, 40, 20, K.box);
    round.corners = [0.5];
    t.equal(pickNode(round, 400 + 59, 300 - 29, 0), null, 'a round corner is not the box');
    round.corners = [0];
    t.ok(pickNode(round, 400 + 59, 300 - 29, 0), 'a square one is');
    t.end();
  });
});

test('a name gets the part of a shape that has room for it', function (t) {
  return Promise.all([text, shapes]).then(function (mods) {
    var m = mods[0], K = mods[1].KINDS;
    var box = m.nameBox('Marylebone', 4);
    t.same(m.nameBox('Marylebone', 4, {shape: 'box'}), box, 'a box is the default');
    t.same(m.nameBox('Marylebone', 4, {shape: 'pill'}), box, 'a pill takes no more');
    var measure = m.measureFor(m.FONT, m.WEIGHT);
    ['ellipse', 'diamond', 'hexagon', 'triangle'].forEach(function (name) {
      var own = m.nameBox('Marylebone', 4, {shape: name});
      t.ok(own[0] > box[0] && own[1] > box[1], name + ': a larger box for the same name');
      var room = m.roomFor(mods[1].kindOf(name, true), own[0], own[1]);
      near(t, room.width, box[0], name + ': the room is the box of the name');
      near(t, room.height, box[1], name + ': and as high');
      var fit = m.fitText('Marylebone', room.width, room.height, measure);
      t.ok(Math.abs(fit.letters - 4) < 1e-3, name + ': the letters are as high as asked');
    });
    t.equal(m.roomFor(K.box, 10, 4).lift, 0, 'in the middle of a box');
    t.ok(m.roomFor(K.triangle, 10, 4).lift < 0, 'in the wide lower half of a triangle');
    t.end();
  });
});

test('picture: every shape, and its name', function (t) {
  return Promise.all([picture, text]).then(function (mods) {
    var m = mods[0], nameBox = mods[1].nameBox;
    var graph = createGraph();
    ['box', 'pill', 'rect', 'ellipse', 'diamond', 'hexagon', 'triangle'].forEach(function (shape, i) {
      graph.addNode(shape, {label: shape, shape: shape});
      if (i) graph.addLink('box', shape);
    });
    graph.addNode('dot');
    graph.addNode('gem', {dot: 'diamond'});
    graph.addNode('tile', {dot: 'box'});
    graph.addLink('dot', 'gem');
    graph.addLink('gem', 'tile');
    graph.addLink('tile', 'box');
    var layout = createLayout(graph);
    for (var i = 0; i < 200; ++i) layout.step();
    var size = function (node) { return node.data && node.data.label ? nameBox(node.data.label, 4, {shape: node.data.shape}) : 3; };
    var shape = function (node) { return node.data && (node.data.shape || node.data.dot); };
    var made = m.createPicture(graph, layout, {width: 800, height: 600, nodeSize: size, nodeShape: shape});
    var by = {};
    made.nodes.forEach(function (node) { by[node.node.id] = node; });

    t.equal(by.box.shape, 'box');
    t.equal(by.pill.shape, 'pill');
    near(t, by.pill.corner, by.pill.height / 2, 'a pill: corners of half its height');
    t.equal(by.rect.corner, 0, 'a rectangle: square corners');
    t.equal(by.ellipse.shape, 'ellipse');
    t.equal(by.diamond.points.length, 8, 'a diamond: four corners');
    t.equal(by.hexagon.points.length, 12);
    t.equal(by.triangle.points.length, 6);
    t.equal(by.dot.shape, undefined, 'a plain dot is a disc, as before');
    t.ok(by.dot.radius > 0 && by.dot.width === undefined);
    t.equal(by.gem.shape, 'diamond', 'a dot can be a diamond');
    t.ok(by.gem.radius > 0 && by.gem.points.length === 8);
    t.equal(by.tile.shape, 'box');

    t.equal(made.names.length, 7, 'a name in each node that has sides');
    made.names.forEach(function (name) {
      t.ok(Math.abs(name.size / made.names[0].size - 1) < 0.01, name.text + ': letters as high as in a box');
      var node = by[name.node.id];
      if (name.text === 'triangle') t.ok(name.y > node.y + 0.5 * name.size, 'low in the triangle');
      else t.ok(Math.abs(name.y - node.y) < name.size, name.text + ': in the middle');
    });

    var svg = m.pictureToSVG(made);
    t.equal((svg.match(/<polygon /g) || []).length, 4, 'three shapes with corners, and the dot that is a diamond');
    t.equal((svg.match(/<ellipse /g) || []).length, 1);
    t.equal((svg.match(/<rect /g) || []).length, 5, 'the background, box, pill, rect and the dot that is a box');
    t.equal((svg.match(/<circle /g) || []).length, 1, 'one disc');
    t.match(svg, /<polygon points="[-\d. ]+"\/>/);
    t.end();
  });
});
