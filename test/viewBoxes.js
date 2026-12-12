var test = require('tap').test;
var createGraph = require('ngraph.graph');
var createLayout = require('..');

// Nodes as boxes in modules/view: the parts that run without WebGL or a page
var math = import('../modules/view/math.js');
var pick = import('../modules/view/pick.js');
var positions = import('../modules/view/positions.js');
var text = import('../modules/view/names/text.js');
var sdf = import('../modules/view/names/sdf.js');
var picture = import('../modules/view/picture/index.js');
var sizesModule = import('../modules/sizes/index.js');

// A camera 100 units above the origin, looking down, on an 800 x 600 canvas: the plane z = 0
// shows 3 CSS pixels per unit, and the origin is at (400, 300). `turn` turns the view about z.
function topDown(m, turn) {
  var near = 0.01, aspect = 800 / 600;
  var projection = new Float64Array(16);
  projection[0] = 1 / aspect; projection[5] = 1; projection[10] = -1; projection[11] = -1; projection[14] = -2 * near;
  var view = identity();
  if (turn) {
    view[0] = Math.cos(turn); view[1] = Math.sin(turn);
    view[4] = -Math.sin(turn); view[5] = Math.cos(turn);
  }
  view[14] = -100;
  return m.createProjector().set(projection, view, identity(), 800, 600);
}

function identity() {
  var out = new Float64Array(16);
  out[0] = out[5] = out[10] = out[15] = 1;
  return out;
}

// `shapes`: per node a diameter, or [width, height]
function state(projector, pos, D, shapes) {
  var sizes = new Float32Array(shapes.length), flat = new Float32Array(2 * shapes.length), maxSize = 0;
  shapes.forEach(function (shape, i) {
    if (Array.isArray(shape)) {
      flat[2 * i] = shape[0];
      flat[2 * i + 1] = shape[1];
      sizes[i] = Math.hypot(shape[0], shape[1]);
    } else {
      flat[2 * i] = shape;
      sizes[i] = shape;
    }
    maxSize = Math.max(maxSize, sizes[i]);
  });
  return {pos: new Float64Array(pos), D: D, count: shapes.length, sizes: sizes, shapes: flat, maxSize: maxSize, projector: projector};
}

test('collectNodes reads a number as a disc and [width, height] as a box', function (t) {
  return positions.then(function (m) {
    var graph = createGraph();
    graph.addNode('disc', {size: 3});
    graph.addNode('box', {size: [8, 6]});
    graph.addNode('typed', {size: new Float32Array([4, 2])});
    graph.addNode('flat', {size: [5, 0]});
    graph.addNode('none', {size: -1});
    var layout = createLayout(graph);
    var row = function (id) { return layout.getBody(id).index; };
    var nodes = m.collectNodes(graph, layout, null, function (node) { return node.data.size; }, 1);
    var shape = function (id) { return [nodes.shapes[2 * row(id)], nodes.shapes[2 * row(id) + 1]]; };

    t.same(shape('disc'), [3, 0], 'a disc: its diameter and 0');
    t.same(shape('box'), [8, 6], 'a box: its sides');
    t.same(shape('typed'), [4, 2], 'a typed array is a box too');
    t.equal(nodes.sizes[row('disc')], 3);
    t.equal(nodes.sizes[row('box')], 10, 'among discs a box counts as the circle around it');
    t.same(shape('flat'), [0, 0], 'a box without a height is not drawn');
    t.same(shape('none'), [0, 0], 'nor is a size below 0');
    t.equal(nodes.boxed, 2, 'two boxes');
    t.equal(nodes.maxSize, 10);
    t.same(nodes.extent, {x: 4, y: 3}, 'the farthest any node reaches from its middle');
    t.ok(m.isBox([1, 2]) && !m.isBox(3) && !m.isBox(undefined));
    layout.dispose();
  });
});

test('pickNode: a box is picked inside its sides, and the reach is from its border', function (t) {
  return Promise.all([math, pick]).then(function (mods) {
    var p = topDown(mods[0]);
    // A box 20 x 4 units (60 x 12 px) at the origin, and a disc of diameter 2 at x = 30 (90 px)
    var s = state(p, [0, 0, 30, 0], 2, [[20, 4], 2]);
    var hit = mods[1].pickNode(s, 400 + 28, 300 + 5, 8);
    t.equal(hit.row, 0);
    t.ok(hit.inside, 'near its end, far from its middle: inside the box');
    t.equal(hit.distance, 0);
    t.ok(Math.abs(hit.radius - 6) < 1e-6, 'radius: half its shorter side');
    t.ok(Math.abs(hit.x - 400) < 1e-6 && Math.abs(hit.y - 300) < 1e-6, 'where its middle is');

    hit = mods[1].pickNode(s, 400, 300 - 6 - 5, 8);
    t.equal(hit.row, 0, '5 px above its top is within reach');
    t.notOk(hit.inside);
    t.ok(Math.abs(hit.distance - 5) < 1e-6, 'measured from the border');
    t.equal(mods[1].pickNode(s, 400, 300 - 6 - 9, 8), null, '9 px above is out of reach');

    hit = mods[1].pickNode(s, 400 + 30 + 3, 300 + 6 + 4, 8);
    t.ok(Math.abs(hit.distance - 5) < 1e-6, 'off a corner: the distance to the corner');

    // 57 px between the box's end (430) and the disc's edge (487): the nearer border wins
    t.equal(mods[1].pickNode(s, 450, 300, 45).row, 0);
    t.equal(mods[1].pickNode(s, 470, 300, 45).row, 1);

    // A disc among boxes is picked as a disc
    hit = mods[1].pickNode(s, 490, 300, 8);
    t.equal(hit.row, 1);
    t.ok(hit.inside);
  });
});

test('pickNode: boxes in a turned view, with depth, and at their smallest', function (t) {
  return Promise.all([math, pick]).then(function (mods) {
    // The view turned a quarter: the box's long side runs down the screen
    var turned = topDown(mods[0], Math.PI / 2);
    var s = state(turned, [0, 0], 2, [[20, 4]]);
    t.ok(mods[1].pickNode(s, 400 + 5, 300 + 28, 0), 'inside, along the turned box');
    t.equal(mods[1].pickNode(s, 400 + 28, 300 + 5, 0), null, 'outside, where the box would be in a level view');

    // In 3D every node is projected: the box is taken as it shows from straight ahead
    var p = topDown(mods[0]);
    var s3 = state(p, [0, 0, 0, 0, 0, 50], 3, [[20, 4], [20, 4]]);
    var hit = mods[1].pickNode(s3, 400 + 28, 300 + 5, 8);
    t.ok(hit && hit.inside, 'inside a box in 3D');
    t.equal(hit.row, 1, 'the nearer of two that cover the point');
    t.equal(hit.covers, 2);

    // A box smaller than the smallest drawn size is that size on each side
    var tiny = state(p, [0, 0], 2, [[0.2, 0.1]]);
    tiny.minPixels = 6;
    hit = mods[1].pickNode(tiny, 400 + 2.5, 300 + 2.5, 0);
    t.ok(hit && hit.inside, 'as drawn: 6 px each way');
    t.equal(mods[1].pickNode(tiny, 400 + 4, 300, 0), null);
    var half = mods[1].boxHalf(tiny, 0, 3, {x: 0, y: 0});
    t.same(half, {x: 3, y: 3});
  });
});

test('nodesInRect counts boxes that touch the selection', function (t) {
  return Promise.all([math, pick]).then(function (mods) {
    var p = topDown(mods[0]);
    // A box 60 x 12 px at (400, 300) and a disc of radius 3 px at (490, 300)
    var s = state(p, [0, 0, 30, 0], 2, [[20, 4], 2]);
    t.same(mods[1].nodesInRect(s, 425, 304, 440, 330), [0], 'over the box\'s end');
    t.same(mods[1].nodesInRect(s, 432, 250, 480, 350), [], 'between the two');
    t.same(mods[1].nodesInRect(s, 300, 307, 500, 350), [], 'under the box');
    t.same(mods[1].nodesInRect(s, 428, 250, 488, 350), [0, 1], 'both');
  });
});

test('a name is as wide as its parts, and its box has room around it', function (t) {
  return text.then(function (m) {
    t.same(m.graphemes('abc'), ['a', 'b', 'c']);
    t.equal(m.graphemes('éa').length, 2, 'a letter keeps its accent');
    t.equal(m.graphemes('').length, 0);

    var measure = m.measureFor();
    t.equal(measure, m.measureFor(), 'one per font and weight');
    t.notOk(measure.measured, 'no canvas here: widths are estimates');
    t.ok(measure.advance('m') > measure.advance('a') && measure.advance('a') > measure.advance('i'), 'wide, usual and narrow letters');
    t.ok(measure.advance('A') > measure.advance('a'), 'capitals are wider');
    t.equal(measure.advance('好'), 1, 'a CJK character takes an em');
    t.ok(measure.advance(' ') > 0);

    var width = m.textWidth('Paris');
    t.ok(Math.abs(width - ['P', 'a', 'r', 'i', 's'].reduce(function (sum, c) { return sum + measure.advance(c); }, 0)) < 1e-9);
    var box = m.nameBox('Paris', 4);
    t.ok(Math.abs(box[0] - (width + 2 * m.PAD) * 4) < 1e-9, 'the name and room at each end');
    t.ok(Math.abs(box[1] - m.LINE * 4) < 1e-9, 'a line high');
    t.same(m.nameBox('Paris'), [width + 2 * m.PAD, m.LINE], 'letters 1 high by default');
    t.same(m.nameBox('', 2, {pad: 1, line: 2}), [4, 4], 'an empty name: the room alone');
    t.ok(m.nameBox('Paris', 4, {weight: 700, font: 'serif'})[0] > 0);
  });
});

test('fitText: letters as high as the box allows, lower when the name is too wide', function (t) {
  return text.then(function (m) {
    var measure = m.measureFor();
    var box = m.nameBox('Paris', 4);
    var fit = m.fitText('Paris', box[0], box[1], measure);
    t.ok(Math.abs(fit.letters - 4) < 1e-6, 'a box of nameBox() fits its name at the letters it was made for');
    t.same(fit.parts, ['P', 'a', 'r', 'i', 's']);
    t.equal(fit.advances.length, 5);
    t.ok(Math.abs(fit.total - m.textWidth('Paris')) < 1e-6);

    var narrow = m.fitText('Paris', box[0] / 2, box[1], measure);
    t.ok(Math.abs(narrow.letters - 2) < 1e-6, 'half as wide: letters half as high');
    var tall = m.fitText('Paris', box[0], box[1] * 3, measure);
    t.ok(Math.abs(tall.letters - 4) < 1e-6, 'a higher box: the width still limits the letters');
    var wide = m.fitText('Paris', box[0] * 3, box[1], measure);
    t.ok(Math.abs(wide.letters - 4) < 1e-6, 'a wider box: the height does');

    t.equal(m.fitText('', 10, 10, measure).letters, 0, 'nothing to write');
    t.equal(m.fitText('Paris', 0, 10, measure).letters, 0, 'no room');
    t.ok(Math.abs(m.fitText('Paris', 10, 6, measure, {pad: 0, line: 1}).letters - Math.min(6, 10 / fit.total)) < 1e-6, 'own pad and line');
  });
});

test('distanceField holds the distance to a glyph\'s outline', function (t) {
  return sdf.then(function (m) {
    // A 3 x 3 square in the middle of a 9 x 9 image
    var w = 9, h = 9, alpha = new Uint8Array(w * h);
    for (var y = 3; y < 6; ++y) for (var x = 3; x < 6; ++x) alpha[y * w + x] = 255;
    var field = m.distanceField(alpha, w, h, 4);
    var at = function (column, row) { return field[row * w + column]; };
    t.equal(field.length, 81);
    t.ok(at(4, 4) > at(3, 4) && at(3, 4) > 128, 'inside: above one half, more in the middle');
    t.ok(at(2, 4) < 127 && at(1, 4) < at(2, 4) && at(0, 4) < at(1, 4), 'outside: below one half, less farther out');
    t.equal(at(2, 4), Math.round(255 * (0.5 - 1 / 8)), 'one texel out: an eighth of the range below one half');
    t.equal(at(3, 4), Math.round(255 * (0.5 + 1 / 8)), 'one texel in: an eighth above');
    t.equal(at(0, 0), 0, 'farther than the radius: 0');
    t.equal(at(2, 4), at(4, 2), 'the same in both directions');
    t.equal(at(2, 2), at(6, 6), 'and at opposite corners');

    // A texel the outline crosses is on the outline
    var soft = new Uint8Array([0, 0, 128, 255, 255]);
    var line = m.distanceField(soft, 5, 1, 2);
    t.ok(Math.abs(line[2] - 128) <= 1, 'half covered: one half');
    t.ok(line[1] < line[2] && line[2] < line[3]);

    t.equal(m.distanceField(new Uint8Array(4), 2, 2, 4)[0], 0, 'an empty image is all outside');
    t.equal(m.distanceField(new Uint8Array([255, 255, 255, 255]), 2, 2, 4)[0], 255, 'a full one all inside');
    var out = new Uint8ClampedArray(4);
    t.equal(m.distanceField(new Uint8Array(4), 2, 2, 4, out), out, 'into the array it is given');
  });
});

test('picture: boxes with their names, in a frame that holds them', function (t) {
  return Promise.all([picture, text, sizesModule]).then(function (mods) {
    var m = mods[0], nameBox = mods[1].nameBox, addSizes = mods[2].default;
    var graph = createGraph();
    graph.addNode('a', {label: 'Alice'});
    graph.addNode('b', {label: 'Bob & <Carol>'});
    graph.addNode('c', {label: 'Dave'});
    graph.addNode('dot');
    graph.addLink('a', 'b');
    graph.addLink('b', 'c');
    graph.addLink('c', 'dot');
    var layout = createLayout(graph);
    // One function gives the sizes to the layout and to the picture
    var size = function (node) { return node.data ? nameBox(node.data.label, 4) : 3; };
    var sizes = addSizes(layout, {size: size, margin: 1});
    for (var i = 0; i < 400; ++i) layout.step();
    sizes.separate();

    var made = m.createPicture(graph, layout, {width: 600, height: 400, nodeSize: size, labels: true});
    var boxes = made.nodes.filter(function (node) { return node.width !== undefined; });
    var discs = made.nodes.filter(function (node) { return node.radius !== undefined; });
    t.equal(boxes.length, 3, 'three boxes');
    t.equal(discs.length, 1, 'and a disc');
    boxes.forEach(function (box) {
      t.ok(box.x - box.width / 2 >= 23.9 && box.x + box.width / 2 <= 576.1 && box.y - box.height / 2 >= 23.9 && box.y + box.height / 2 <= 376.1,
        'inside the frame, with its padding');
      t.ok(Math.abs(box.corner - 0.25 * box.height) < 1e-6, 'corners a quarter of the shorter side');
    });
    for (var a = 0; a < boxes.length; ++a) {
      for (var b = a + 1; b < boxes.length; ++b) {
        var apartX = Math.abs(boxes[a].x - boxes[b].x) - (boxes[a].width + boxes[b].width) / 2;
        var apartY = Math.abs(boxes[a].y - boxes[b].y) - (boxes[a].height + boxes[b].height) / 2;
        t.ok(apartX > 0 || apartY > 0, 'the layout knew the same sizes: no two boxes overlap');
      }
    }
    t.same(made.names.map(function (name) { return name.text; }).sort(), ['Alice', 'Bob & <Carol>', 'Dave']);
    made.names.forEach(function (name) {
      var box = boxes.filter(function (candidate) { return candidate.node === name.node; })[0];
      t.ok(Math.abs(name.x - box.x) < 1e-6, 'in the middle of its box');
      t.ok(name.y > box.y && name.y < box.y + box.height / 2, 'its baseline under the middle');
      t.ok(Math.abs(name.size - box.height / 1.6) < 1e-6, 'letters as high as the box allows');
      t.equal(name.color, '#0e1624', 'dark ink on a light node');
    });
    t.same(made.labels.map(function (label) { return label.text; }), ['dot'], 'a label only for the node that has no name in it');

    var svg = m.pictureToSVG(made);
    t.equal(svg.match(/<rect x=/g).length, 3);
    t.equal(svg.match(/<circle /g).length, 1);
    t.match(svg, /text-anchor="middle"/);
    t.match(svg, />Bob &amp; &lt;Carol&gt;<\/text>/, 'names are escaped');
    t.notOk(/NaN|undefined|Infinity/.test(svg));

    var plain = m.createPicture(graph, layout, {nodeSize: size, names: false});
    t.equal(plain.names.length, 0, 'names: false leaves the boxes empty');
    var own = m.createPicture(graph, layout, {
      nodeSize: size, nodeColor: 0x202020ff, nodeCorner: 0,
      names: {text: function (node) { return node.id === 'a' ? '' : node.id.toUpperCase(); }, weight: 700}
    });
    t.same(own.names.map(function (name) { return name.text; }).sort(), ['B', 'C'], 'own text; none for an empty one');
    t.equal(own.names[0].color, '#ffffff', 'light ink on a dark node');
    t.equal(own.names[0].weight, 700);
    t.equal(own.nodes.filter(function (node) { return node.width !== undefined; })[0].corner, 0, 'square corners');
    t.match(m.pictureToSVG(own), /font-weight="700"/);
    layout.dispose();
  });
});

test('labels: the nodes that are large on the screen, for labels to keep clear of', function (t) {
  return import('../modules/view/labels/rules.js').then(function (m) {
    // Three nodes: a box of 20 by 30 units, a disc of 10, a box off the canvas. A unit is 4 pixels
    var screen = {
      x: [100, 300, -200], y: [100, 100, 100],
      // (a node's size is the circle around it: the diagonal of a box)
      sizes: [Math.hypot(20, 30), 10, Math.hypot(20, 30)],
      radius: [2 * Math.hypot(20, 30), 20, 2 * Math.hypot(20, 30)],
      width: 400, height: 300
    };
    var shapes = [20, 30, 10, 0, 20, 30];
    t.same(Array.from(m.sidesOn(screen, shapes, 0)).map(Math.round), [80, 120], 'a box: its sides in pixels');
    t.same(Array.from(m.sidesOn(screen, shapes, 1)).map(Math.round), [40, 40], 'a disc: its diameter both ways');
    t.same(m.largeNodes(screen, shapes, 50).map(Math.round), [61, 41, 78, 118], 'the box that shows, a pixel inside its border');
    t.equal(m.largeNodes(screen, shapes, 30).length, 8, 'and the disc, when 30 pixels count as large');
    t.same(m.largeNodes(screen, shapes, 200), [], 'none is that large');
    t.same(Array.from(m.sidesOn({radius: [5]}, [10, 0], 0)), [0, 0], 'no sizes: no sides');
    t.equal(m.labelSettings().clear, 0, 'off unless asked for');
    t.equal(m.labelSettings().upTo, 0);
  });
});
