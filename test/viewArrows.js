var test = require('tap').test;
var createGraph = require('ngraph.graph');
var createLayout = require('..');

// Arrow heads on links in modules/view: the parts that run without WebGL or a page
var arrows = import('../modules/view/arrows.js');
var shapes = import('../modules/view/shapes.js');
var positions = import('../modules/view/positions.js');
var picture = import('../modules/view/picture/index.js');

function near(t, found, wanted, message, within) {
  t.ok(Math.abs(found - wanted) < (within || 1e-3), message + ' (' + found + ' for ' + wanted + ')');
}

test('linkArrow says which end of a link has a head', function (t) {
  return arrows.then(function (m) {
    var A = m.ARROWS;
    t.equal(m.arrowCode(true), A.to, 'true: where the link points');
    t.equal(m.arrowCode('to'), A.to);
    t.equal(m.arrowCode('from'), A.from);
    t.equal(m.arrowCode('both'), A.both);
    t.equal(A.both, A.to | A.from, 'both ends are the two ends');
    [false, undefined, null, 0, 1, 'none', 'toString', 'sideways', {}].forEach(function (value) {
      t.equal(m.arrowCode(value), 0, String(value) + ' is no head');
    });

    t.equal(m.arrowOf(undefined), null, 'without linkArrow no link is asked');
    t.equal(m.arrowOf(false), null);
    t.equal(m.arrowOf('nowhere'), null);
    t.equal(m.arrowOf(true)({}), A.to, 'one value is for every link');
    var byLink = m.arrowOf(function (link) { return link.data; });
    t.equal(byLink({data: 'both'}), A.both, 'a function is asked for each link');
    t.equal(byLink({data: undefined}), 0);
    t.end();
  });
});

test('a head has its size in pixels, and a short link has none', function (t) {
  return arrows.then(function (m) {
    t.equal(m.headSize(undefined, 2), 9, 'the default');
    t.equal(m.headSize(undefined, 5), 20, 'four widths of a wide link');
    t.equal(m.headSize(14, 2), 14, 'the size that was asked for');
    t.equal(m.headSize(0, 2), 9, 'a size of 0 is none');

    t.equal(m.headLength(10, 100, 2), 10, 'a long link: the whole head');
    t.equal(m.headLength(10, 12, 2), 6, 'never more than half of what shows of the link');
    t.equal(m.headLength(10, 6, 2), 0, 'a head no wider than the line is left out');
    t.ok(m.HEAD_WIDTH * 4 > 2.5 && m.headLength(10, 8, 2) === 4, 'the first head that is wider than the line');
    t.end();
  });
});

test('the border of every shape is where its distance is 0', function (t) {
  return shapes.then(function (m) {
    var K = m.KINDS;
    near(t, m.borderAlong(K.disc, 1, 0, 3, 3, 3), 3, 'a disc: its radius');
    near(t, m.borderAlong(K.disc, -2, 2, 3, 3, 3), 3, 'in any direction, of any length');
    near(t, m.borderAlong(K.rect, 1, 0, 4, 2, 0), 4, 'a rectangle: half its width');
    near(t, m.borderAlong(K.rect, 0, -1, 4, 2, 0), 2, 'half its height');
    near(t, m.borderAlong(K.rect, 4, 2, 4, 2, 0), Math.hypot(4, 2), 'its corner');
    t.ok(m.borderAlong(K.box, 4, 2, 4, 2, 1) < Math.hypot(4, 2) - 0.3, 'a round corner is nearer');
    near(t, m.borderAlong(K.diamond, 1, 0, 4, 2, 0), 4, 'a diamond: its point');
    near(t, m.borderAlong(K.diamond, 2, 1, 4, 2, 0), Math.hypot(2, 1), 'the middle of its side');
    near(t, m.borderAlong(K.ellipse, 0, 1, 4, 2, 0), 2, 'an ellipse');
    near(t, m.borderAlong(K.hexagon, 0, 1, 4, 2, 0), 2, 'a hexagon: its flat top');
    near(t, m.borderAlong(K.triangle, 0, 1, 4, 2, 0), 2, 'a triangle: its top');
    near(t, m.borderAlong(K.triangle, 0, -1, 4, 2, 0), 2, 'and its base');
    t.ok(m.borderAlong(K.triangle, 1, 0, 4, 2, 0) < 2.1, 'narrow at the height of its middle');

    // Whatever the shape and the direction: the point found is on the border
    m.SHAPES.forEach(function (name) {
      var kind = m.kindOf(name, true), radius = m.cornerRadius(kind, 5, 2, 0.25);
      for (var angle = 0; angle < 6.28; angle += 0.37) {
        var dx = Math.cos(angle), dy = Math.sin(angle);
        var reach = m.borderAlong(kind, dx, dy, 5, 2, radius);
        near(t, m.shapeDistance(kind, dx * reach, dy * reach, 5, 2, radius), 0, name + ' at ' + angle.toFixed(2), 1e-3);
      }
    });

    t.equal(m.borderAlong(K.disc, 0, 0, 3, 3, 3), 0, 'no direction: the middle');
    t.equal(m.borderAlong(K.rect, 1, 0, 0, 0, 0), 0, 'a node without a size ends at its middle');
    t.ok(/borderAlong/.test(m.BORDER_ALONG), 'the shader has the same search');
    t.end();
  });
});

test('a link is cut at the borders of the nodes it points at', function (t) {
  return Promise.all([arrows, shapes]).then(function (loaded) {
    var m = loaded[0], K = loaded[1].KINDS, A = m.ARROWS;
    var disc = {x: 0, y: 0, kind: K.disc, hx: 5, hy: 5, corner: 0.25};
    var box = {x: 100, y: 0, kind: K.rect, hx: 10, hy: 4, corner: 0.25};

    var plain = m.cutLink(disc, box, 0, 10, 2);
    t.same([plain.x1, plain.y1, plain.x2, plain.y2, plain.heads.length], [0, 0, 100, 0, 0], 'no head: from middle to middle');

    var to = m.cutLink(disc, box, A.to, 10, 2);
    near(t, to.x1, 5, 'it starts at the border of its first node');
    t.equal(to.heads.length, 1);
    near(t, to.heads[0][0], 90, 'the tip is on the box\'s border');
    near(t, to.x2, 80, 'the line stops where the head begins');
    near(t, to.heads[0][3] - to.heads[0][5], m.HEAD_WIDTH * 10, 'the head is three quarters as wide as long');
    near(t, to.heads[0][2], 80, 'its base is square to the link');

    var from = m.cutLink(disc, box, A.from, 10, 2);
    near(t, from.heads[0][0], 5, 'a head at the start is on the first node\'s border');
    near(t, from.x1, 15);
    near(t, from.x2, 90, 'and the line ends at the other border');

    var both = m.cutLink(disc, box, A.both, 10, 2);
    t.equal(both.heads.length, 2);
    near(t, both.x1, 15);
    near(t, both.x2, 80);

    // Along a diagonal the picture's y runs down and the shape's up: a triangle's top is up
    var triangle = {x: 0, y: 0, kind: K.triangle, hx: 10, hy: 10, corner: 0};
    var above = m.cutLink({x: 0, y: -100, kind: K.disc, hx: 1, hy: 1, corner: 0}, triangle, A.to, 10, 2);
    near(t, above.heads[0][1], -10, 'from above a head meets the triangle\'s top');
    var beside = m.cutLink({x: 100, y: -5, kind: K.disc, hx: 1, hy: 1, corner: 0}, {x: 0, y: -5, kind: K.triangle, hx: 10, hy: 10, corner: 0}, A.to, 10, 2);
    near(t, beside.heads[0][0], 5, 'and at the height of its middle, its narrow side');

    var close = m.cutLink(disc, {x: 30, y: 0, kind: K.rect, hx: 10, hy: 4, corner: 0}, A.to, 10, 2);
    near(t, close.x2 + 7.5, 20, 'a short link has a head of half its length');
    var touching = m.cutLink(disc, {x: 21, y: 0, kind: K.rect, hx: 10, hy: 4, corner: 0}, A.to, 10, 2);
    t.equal(touching.heads.length, 0, 'a link too short for a head is a line to the border');
    near(t, touching.x2, 11);
    t.equal(m.cutLink(disc, {x: 12, y: 0, kind: K.rect, hx: 10, hy: 4, corner: 0}, A.both, 10, 2), null, 'nodes that overlap leave nothing of the link');
    t.equal(m.cutLink(disc, disc, A.to, 10, 2), null, 'and so do two nodes on one spot');
    t.ok(/linkEnds/.test(m.LINK_ENDS), 'the shader has the same rules');
    t.end();
  });
});

test('links are collected with their heads', function (t) {
  return Promise.all([positions, arrows]).then(function (loaded) {
    var m = loaded[0], A = loaded[1];
    var graph = createGraph();
    graph.addLink('a', 'b', 'to');
    graph.addLink('b', 'c');
    graph.addLink('c', 'a', 'both');
    var layout = createLayout(graph);

    var plain = m.collectEdges(graph, layout, null, 0xffffffff);
    t.equal(plain.arrows, null, 'without arrows there is no buffer for them');
    t.equal(plain.heads, 0);

    var built = m.collectEdges(graph, layout, null, 0xffffffff, A.arrowOf(function (link) { return link.data; }));
    t.same(Array.from(built.arrows), [A.ARROWS.to, 0, A.ARROWS.both]);
    t.equal(built.heads, 3, 'a head at each end of some link');
    t.equal(m.collectEdges(graph, layout, null, 0xffffffff, A.arrowOf(true)).heads, 1, 'only where the links point');
    t.equal(m.collectEdges(graph, layout, null, 0xffffffff, A.arrowOf(function () { return 0; })).heads, 0, 'a function may give no link a head');
    t.end();
  });
});

test('a picture has the heads, and the SVG draws them', function (t) {
  return picture.then(function (m) {
    var graph = createGraph();
    graph.addNode('a', {size: 10});
    graph.addNode('b', {size: 10});
    graph.addNode('c', {size: 10});
    graph.addLink('a', 'b');
    graph.addLink('b', 'c');
    var place = {a: {x: 0, y: 0}, b: {x: 100, y: 0}, c: {x: 100, y: 100}};
    var options = {
      width: 300, height: 300, fit: false, project: function (x, y) { return {x: x + 50, y: y + 50, scale: 1}; },
      nodeSize: function (node) { return node.id === 'c' ? [40, 20] : node.data.size; },
      nodeShape: function (node) { return node.id === 'c' ? 'rect' : 'disc'; },
      style: {minSize: 0, room: 0, linkWidth: 2}, linkColor: 0x808080ff
    };
    var positionOf = function (node) { return place[node.id]; };

    var plain = m.createPicture(graph, positionOf, options);
    t.equal(plain.links[0].heads, undefined, 'without linkArrow a link is a line');
    t.equal(plain.links[0].x2, 150);
    t.notOk(/polygon/.test(m.pictureToSVG(plain)));

    var drawn = m.createPicture(graph, positionOf, Object.assign({linkArrow: true}, options));
    var first = drawn.links[0], second = drawn.links[1];
    near(t, first.x1, 55, 'a link starts at its first node\'s border');
    near(t, first.heads[0][0], 145, 'and its head ends at the disc it points at');
    near(t, first.x2, 136, 'nine pixels before it');
    near(t, second.heads[0][1], 140, 'a box is met at its side');
    var svg = m.pictureToSVG(drawn);
    t.equal(svg.match(/<polygon /g).length, 2, 'a triangle for each head');
    t.ok(/<g fill="#808080" stroke="none">/.test(svg), 'filled with the link\'s color');

    var sized = m.createPicture(graph, positionOf, Object.assign({linkArrow: 'both', linkArrowSize: 20}, options));
    t.equal(sized.links[0].heads.length, 2);
    near(t, sized.links[0].x1, 75, 'a head of the size that was asked for');
    var some = m.createPicture(graph, positionOf, Object.assign({linkArrow: function (link) { return link.toId === 'c' && 'from'; }}, options));
    t.equal(some.links[0].heads, undefined, 'a function chooses the links');
    near(t, some.links[1].heads[0][1], 55, 'and the end');

    // Nodes that overlap leave nothing of the link between them
    place.b = {x: 8, y: 0};
    var crowded = m.createPicture(graph, positionOf, Object.assign({linkArrow: 'both'}, options));
    t.equal(crowded.links.length, 1, 'the link between two nodes that overlap is not drawn');
    t.end();
  });
});
