var test = require('tap').test;
var createGraph = require('ngraph.graph');
var createLayout = require('..');

// Arrow heads on links in modules/view: the parts that run without WebGL or a page
var arrows = import('../modules/view/arrows.js');
var shapes = import('../modules/view/shapes.js');
var positions = import('../modules/view/positions.js');
var picture = import('../modules/view/picture/index.js');
var links = import('../modules/view/links.js');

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
    [false, undefined, null, 0, 'none'].forEach(function (value) {
      t.equal(m.arrowCode(value), 0, String(value) + ' is no head');
    });
    [1, 'toString', 'sideways', {}].forEach(function (value) {
      t.throws(function () { m.arrowCode(value); }, /linkArrow is true, 'to', 'from', 'both', or 'none'/, String(value) + ' is an error that says what it takes');
    });

    t.equal(m.arrowOf(undefined), null, 'without linkArrow no link is asked');
    t.equal(m.arrowOf(false), null);
    t.throws(function () { m.arrowOf('nowhere'); }, /not 'nowhere'/);
    t.equal(m.arrowOf(true)({}), A.to, 'one value is for every link');
    var byLink = m.arrowOf(function (link) { return link.data; });
    t.equal(byLink({data: 'both'}), A.both, 'a function is asked for each link');
    t.equal(byLink({data: undefined}), 0);
    t.throws(function () { byLink({data: 'up', fromId: 'a', toId: 'b'}); }, /linkArrow of link a → b is true/, 'a wrong value names its link');
    t.end();
  });
});

test('a head has its size in pixels, and a short link has none', function (t) {
  return Promise.all([arrows, links]).then(function (loaded) {
    var m = loaded[0], l = loaded[1];
    t.equal(l.headPixels(0, 2, 1), 9, 'the default');
    t.equal(l.headPixels(0, 5, 1), 20, 'four widths of a wide link');
    t.equal(l.headPixels(14, 2, 1), 14, 'the size that was asked for');
    t.equal(l.headPixels(0, 2, 1, 2), 18, 'CSS pixels, so twice as many on a 2x screen');
    t.equal(l.headPixels(l.lengthOf({scene: 3}), 2, 10), 30, 'scene units, as many pixels as the zoom makes them');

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
    // A box with round corners is found in closed form: the distance there is 0, in every direction
    [[K.disc, 3, 3, 3], [K.disc, 6, 2, 2], [K.box, 5, 3, 1], [K.rect, 4, 2, 0]].forEach(function (shape) {
      for (var a = 0; a < 2 * Math.PI; a += 0.13) {
        var reach = m.borderAlong(shape[0], Math.cos(a), Math.sin(a), shape[1], shape[2], shape[3]);
        var off = m.shapeDistance(shape[0], Math.cos(a) * reach, Math.sin(a) * reach, shape[1], shape[2], shape[3]);
        if (Math.abs(off) > 1e-9) t.fail('kind ' + shape[0] + ' at ' + a.toFixed(2) + ': ' + off);
      }
    });
    t.pass('boxes, pills and circles: on the border in every direction');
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

test('a link that bends leaves each node the way it bends, and its head points that way', function (t) {
  return Promise.all([arrows, shapes, links]).then(function (loaded) {
    var m = loaded[0], K = loaded[1].KINDS, A = m.ARROWS;
    var a = {x: 0, y: 0, kind: K.disc, hx: 5, hy: 5, corner: 0.25};
    var b = {x: 100, y: 0, kind: K.disc, hx: 5, hy: 5, corner: 0.25};
    // An arc to the scene's left: up in the scene, so up the picture too (its y runs down)
    var path = loaded[2].pathOf([[0.5, 0.2]]);
    var plain = m.cutLink(a, b, 0, 10, 2, 0, path);
    near(t, Math.hypot(plain.x1, plain.y1), 5, 'it starts on the border of a');
    near(t, Math.hypot(plain.x2 - 100, plain.y2), 5, 'and ends on the border of b');
    t.ok(plain.y1 < 0 && plain.y2 < 0, 'both ends on the side it bends to');
    t.equal(plain.curve.length, 4, 'a cubic');
    t.ok(plain.curve[1] < -10, 'that bends up the picture');
    near(t, plain.y1 / plain.x1, plain.curve[1] / plain.curve[0], 'it leaves a the way the curve does', 1e-6);
    var straight = m.cutLink(a, b, 0, 10, 2, 0, loaded[2].STRAIGHT);
    t.notOk(straight.curve, 'a straight path is a line');
    var headed = m.cutLink(a, b, A.to, 10, 2, 0, path);
    t.equal(headed.heads.length, 1);
    var tip = headed.heads[0];
    near(t, Math.hypot(tip[0] - 100, tip[1]), 5, 'the tip touches the border');
    var base = [(tip[2] + tip[4]) / 2, (tip[3] + tip[5]) / 2];
    near(t, Math.hypot(base[0] - tip[0], base[1] - tip[1]), 10, 'as long as asked', 0.05);
    // Where the curve bends hard near its end, pixels into t by the speed at the end is off:
    // the head is measured and moved (fitHead(), fitHeads in the shaders)
    var tight = m.cutLink(a, {x: 30, y: 0, kind: K.disc, hx: 5, hy: 5, corner: 0.25}, A.to, 10, 2, 0, loaded[2].pathOf([[0.5, 0.6]]));
    var bent = tight.heads[0];
    near(t, Math.hypot((bent[2] + bent[4]) / 2 - bent[0], (bent[3] + bent[5]) / 2 - bent[1]), 10, 'and on a curve that bends hard into its node', 0.1);
    // Curves that turn into their node at the last moment, as a link into a table's row does when
    // the other table is above: two steps of a secant made these heads 22, 4 and 15.5 long
    [[[0.8, -1], [0.99, 0]], [[0.8, 1], [0.95, 0]], [[0.8, 1], [0.9, 0.3]]].forEach(function (bends) {
      var hooked = m.cutLink(a, b, A.to, 10, 2, 0, loaded[2].pathOf(bends)).heads[0];
      near(t, Math.hypot((hooked[2] + hooked[4]) / 2 - hooked[0], (hooked[3] + hooked[5]) / 2 - hooked[1]), 10, 'and on one that turns into its node at the last moment (' + JSON.stringify(bends) + ')', 0.2);
    });
    t.ok(/fitHeads/.test(m.LINK_ENDS), 'the shaders measure their heads too');
    near(t, Math.hypot(headed.x2 - base[0], headed.y2 - base[1]), 0, 'the line stops at its base');
    t.ok(base[1] < tip[1], 'it comes down onto b, as the arc does');
    t.equal(m.cutLink(a, {x: 6, y: 0, kind: K.disc, hx: 5, hy: 5, corner: 0.25}, 0, 10, 2, 0, path), null, 'nodes that overlap show no curve');
    t.end();
  });
});

test('an elbow runs in right angles from the way its start faces to the way it comes in', function (t) {
  return arrows.then(function (m) {
    // Its points, and that each piece runs along an axis
    var check = function (route, message) {
      var p = route.points;
      for (var i = 1; i < p.length; ++i) {
        t.ok(Math.abs(p[i][0] - p[i - 1][0]) < 1e-9 || Math.abs(p[i][1] - p[i - 1][1]) < 1e-9, message + ': piece ' + i + ' runs along an axis');
      }
      near(t, route.at(0)[0], 0, message + ': it starts where it leaves');
      var end = route.at(route.long);
      near(t, Math.hypot(end[0] - p[p.length - 1][0], end[1] - p[p.length - 1][1]), 0, message + ': and ends at its end');
      return p;
    };
    var across = check(m.elbowRoute([10, 4], [1, 0], [1, 0], 1, 2), 'across');
    t.same(across, [[0, 0], [5, 0], [5, 4], [10, 4]], 'out halfway, over, and on: links between the same two rows share the bend');
    var around = check(m.elbowRoute([2, 6], [1, 0], [-1, 0], 1, 3), 'around');
    t.same(around, [[0, 0], [5, 0], [5, 6], [2, 6]], 'two ends that face the same way: out past both, and back in');
    var behind = check(m.elbowRoute([-10, 6], [1, 0], [1, 0], 1, 2), 'behind');
    t.same(behind, [[0, 0], [2, 0], [2, 3], [-12, 3], [-12, 6], [-10, 6]], 'an end behind the start: out, over halfway, back past it, and in');
    var turn = check(m.elbowRoute([5, 5], [1, 0], [0, 1], 1, 2), 'turn');
    t.same(turn, [[0, 0], [5, 0], [5, 5]], 'one corner when the ways allow it');
    var under = check(m.elbowRoute([5, -5], [1, 0], [0, 1], 1, 2), 'under');
    t.same(under, [[0, 0], [2.5, 0], [2.5, -7], [5, -7], [5, -5]], 'or it goes past the end to come in the way it faces');
    var down = check(m.elbowRoute([4, 10], [0, 1], [0, 1], 1, 2), 'down');
    t.same(down, [[0, 0], [0, 5], [4, 5], [4, 10]], 'the same when it leaves along y');

    // Round corners: a quadratic in the corner of each right angle, no rounder than the pieces allow
    t.equal(across.length, 4);
    var bus = m.elbowRoute([10, 4], [1, 0], [1, 0], 1, 2);
    t.equal(bus.corners.length, 2);
    near(t, bus.long, 5 - 1 + 4 - 2 + 5 - 1 + 2 * 1.6232, 'as long as its pieces and its corners', 1e-3);
    var mid = bus.at(bus.corners[0].from + (bus.corners[0].to - bus.corners[0].from) / 2);
    near(t, Math.hypot(mid[0] - 4.75, mid[1] - 0.25), 0, 'the middle of a corner is halfway from its point to the middle of its ends', 1e-9);
    var tight = m.elbowRoute([10, 1], [1, 0], [1, 0], 5, 2);
    near(t, tight.corners[0].to - tight.corners[0].from, 0.5 * 1.6232, 'a corner no bigger than half the piece between two corners', 1e-3);
    var sharp = m.elbowRoute([10, 4], [1, 0], [1, 0], 0, 2);
    near(t, sharp.long, 14, 'a radius of 0: sharp corners');
    t.end();
  });
});

test('a link through points runs from border to border through them, with round corners', function (t) {
  return Promise.all([arrows, shapes, links]).then(function (loaded) {
    var m = loaded[0], K = loaded[1].KINDS, A = m.ARROWS, L = loaded[2];
    var a = {x: 0, y: 0, kind: K.rect, hx: 10, hy: 5, corner: 0};
    var b = {x: 100, y: 40, kind: K.rect, hx: 10, hy: 5, corner: 0};
    var path = L.pathOf({through: [[30, 0], [30, 40]]}, 'linkPath', 4, []);
    var cut = m.cutLink(a, b, 0, 10, 2, 0, path, 4, [[30, 0], [30, 40]]);
    t.same([cut.x1, cut.y1, cut.x2, cut.y2], [10, 0, 90, 40], 'it leaves its from node toward the first point, and comes to its to node from the last');
    var corners = cut.route.filter(function (piece) { return piece[0] === 'Q'; });
    t.same(corners.map(function (piece) { return [piece[1], piece[2]]; }), [[30, 0], [30, 40]], 'turning at each point');
    near(t, corners[0][3], 30, 'round: each corner ends a radius past its point', 1e-9);
    near(t, corners[0][4], 4, '', 1e-9);
    var headed = m.cutLink(a, b, A.to, 10, 2, 0, path, 4, [[30, 0], [30, 40]]);
    t.same([headed.heads[0][0], headed.heads[0][1]], [90, 40], 'a head touches the border');
    near(t, headed.x2, 80, 'the line stops at its base');
    var none = m.cutLink(a, b, 0, 10, 2, 0, L.pathOf({through: []}, 'linkPath', 4, []), 4, []);
    near(t, Math.hypot(none.x2 - none.x1, none.y2 - none.y1), Math.hypot(100, 40) - 2 * 10 * Math.hypot(100, 40) / 100, 'no points: straight from border to border', 1e-6);
    var route = m.roundRoute([[0, 0], [10, 0], [10, 4], [20, 4]], 1, function (p) { return p; });
    var bus = m.elbowRoute([20, 4], [1, 0], [1, 0], 1, 2);
    near(t, route.long, bus.long, 'the same route as an elbow through the same points', 1e-9);
    var sharp = m.roundRoute([[0, 0], [10, 0, 0], [10, 4, -1], [20, 4]], 1, function (p) { return p; });
    // (a right angle of radius 1 is 1.6232 long, where the sharp one goes 2)
    near(t, sharp.long - route.long, 2 - 1.6232, 'a corner may ask its own radius: 0 is sharp, the other keeps the link\'s', 1e-9);
    near(t, sharp.corners[0].to - sharp.corners[0].from, 0, 'a sharp corner takes no length of its own', 1e-9);
    t.ok(/void throughRoute\(vec3 origin, vec3 depth, vec2 q, float first, float count, float radius\)/.test(m.LINK_SPAN) && /elbowShape\(radius\);/.test(m.LINK_SPAN), 'the shaders build it as they build an elbow');
    t.end();
  });
});

test('a curve or an elbow leaves and enters its nodes along the way the link mostly runs', function (t) {
  return Promise.all([arrows, shapes, links]).then(function (loaded) {
    var m = loaded[0], K = loaded[1].KINDS, A = m.ARROWS, L = loaded[2];
    // Two boxes, the second right of the first and lower in the picture (y down)
    var a = {x: 0, y: 0, kind: K.rect, hx: 10, hy: 5, corner: 0.25};
    var b = {x: 100, y: 40, kind: K.rect, hx: 10, hy: 5, corner: 0.25};
    var elbow = m.cutLink(a, b, 0, 10, 2, 0, L.pathOf('elbow'), 4);
    t.same([elbow.x1, elbow.y1, elbow.x2, elbow.y2], [10, 0, 90, 40], 'from the middle of the side of one to that of the other');
    t.ok(elbow.route.some(function (piece) { return piece[0] === 'Q'; }), 'with round corners');
    near(t, elbow.route[0][1], 46, 'the first corner starts its radius before the bend halfway');
    var headed = m.cutLink(a, b, A.to, 10, 2, 0, L.pathOf('elbow'), 4);
    t.same([headed.heads[0][0], headed.heads[0][1]], [90, 40], 'a head touches the border');
    near(t, headed.heads[0][3] + headed.heads[0][5], 80, 'and comes in level, as the last piece runs');
    near(t, headed.x2, 80, 'the line stops at its base');
    var tall = m.cutLink(a, {x: 30, y: 100, kind: K.rect, hx: 10, hy: 5, corner: 0.25}, 0, 10, 2, 0, L.pathOf('elbow'), 4);
    t.same([tall.x1, tall.y1, tall.x2, tall.y2], [0, 5, 30, 95], 'a link that runs mostly down leaves the bottom and comes in at the top');
    var curve = m.cutLink(a, b, 0, 10, 2, 0, L.pathOf('curve'));
    t.same([curve.x1, curve.y1, curve.x2, curve.y2], [10, 0, 90, 40], 'a curve leaves and enters at the same points');
    t.same([curve.curve[1], curve.curve[3]], [0, 40], 'level, the way the ends face');
    t.same([curve.curve[0], curve.curve[2]], [50, 50], 'half as far as the other end lies along that way: an S that never overshoots its ends');
    var close = m.cutLink(a, {x: 30, y: 0, kind: K.rect, hx: 10, hy: 5, corner: 0.25}, 0, 10, 2, 0, L.pathOf('curve'));
    t.same([close.curve[0], close.curve[2]], [22, 8], 'and at least 12 pixels, so the way it leaves shows');
    t.ok(/q1 = q0 \+ way0 \* curveReach\(gone, face0, least\)/.test(m.LINK_SPAN) && /q2 = q3 \+ way1 \* curveReach\(-gone, face1, least\)/.test(m.LINK_SPAN), 'the shaders reach out the same way');
    t.ok(/pastDrawing\(at\.xy \+ curveReach\(run, face, stub\)/.test(m.LINK_SPAN), 'and the choice of ends measures that reach');
    t.end();
  });
});

test('a link is cut at the borders of the nodes it points at', function (t) {
  return Promise.all([arrows, shapes]).then(function (loaded) {
    var m = loaded[0], K = loaded[1].KINDS, A = m.ARROWS;
    var disc = {x: 0, y: 0, kind: K.disc, hx: 5, hy: 5, corner: 0.25};
    var box = {x: 100, y: 0, kind: K.rect, hx: 10, hy: 4, corner: 0.25};

    var plain = m.cutLink(disc, box, 0, 10, 2);
    near(t, plain.x1, 5, 'no head: from border to border too');
    near(t, plain.x2, 90, 'to the border of the box');
    t.same([plain.y1, plain.y2, plain.heads.length], [0, 0, 0]);
    var apart = m.cutLink(disc, box, 0, 10, 2, 3);
    near(t, apart.x1, 8, 'a gap leaves room at each end');
    near(t, apart.x2, 87, 'both of them');
    t.equal(m.cutLink(disc, {x: 12, y: 0, kind: K.rect, hx: 10, hy: 4, corner: 0}, 0, 10, 2), null, 'nodes that overlap show no link');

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
    // Which of a node's ends a link takes is up to the shaders (pictures join nodes): a few pairs
    // are all tried, and a link that goes around its nodes stays inside the drawing's box
    t.ok(/pairs <= 16\.0/.test(m.LINK_SPAN), 'up to 16 pairs of ends are all tried');
    t.ok(/end0 = onEndLine\(from\.xyz, end0/.test(m.LINK_SPAN), 'an end that is a line is its point nearest the other end');
    t.ok(/pastDrawing\(at\.xy/.test(m.LINK_SPAN) && /uniform vec4 drawing/.test(m.LINK_SPAN), 'a pair that reaches past the drawing costs more');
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
    t.same(plain.links[0].heads, [], 'without linkArrow a link is a line');
    t.equal(plain.links[0].x2, 145, 'that ends at the border too');
    var spaced = m.createPicture(graph, positionOf, Object.assign({linkGap: 3, linkDash: [4, 2], linkWidth: function (link) { return link.toId === 'c' ? {scene: 3} : 1; }}, options));
    t.equal(spaced.links[0].x2, 142, 'a gap at each end');
    t.same([spaced.links[0].width, spaced.links[1].width], [1, 3], 'widths per link, in pixels or scene units');
    t.ok(/stroke-width="3" stroke-dasharray="4 2"/.test(m.pictureToSVG(spaced)), 'the SVG has the widths and the dashes');
    var bent = m.createPicture(graph, positionOf, Object.assign({linkPath: function (link) { return link.toId === 'b' ? [[0.5, 0.25]] : null; }}, options));
    t.ok(bent.links[0].curve && !bent.links[1].curve, 'a link that bends has a curve, a straight one has none');
    t.ok(/<path d="M[^"]*C[^"]*"\/>/.test(m.pictureToSVG(bent)) && /<path d="M[^"]*L[^"]*"\/>/.test(m.pictureToSVG(bent)), 'the SVG draws a cubic and a line');
    t.notOk(/polygon/.test(m.pictureToSVG(plain)));
    var aside = function (node) { return node.id === 'c' ? {x: 160, y: 100} : place[node.id]; };
    var elbows = m.createPicture(graph, aside, Object.assign({linkPath: 'elbow', linkCorner: 8}, options));
    t.ok(elbows.links[1].route && /<path d="M[^"]*Q[^"]*"\/>/.test(m.pictureToSVG(elbows)), 'an elbow is lines and corners');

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
    t.same(some.links[0].heads, [], 'a function chooses the links');
    near(t, some.links[1].heads[0][1], 55, 'and the end');

    // Nodes that overlap leave nothing of the link between them
    place.b = {x: 8, y: 0};
    var crowded = m.createPicture(graph, positionOf, Object.assign({linkArrow: 'both'}, options));
    t.equal(crowded.links.length, 1, 'the link between two nodes that overlap is not drawn');
    t.end();
  });
});

test('a level or upright line crosses every shape where its distance is 0', function (t) {
  return shapes.then(function (m) {
    var K = m.KINDS;
    t.same(m.borderAcross(K.rect, 0, 1, 4, 2, 0), [-4, 4], 'a level line across a rectangle: its sides');
    t.same(m.borderAcross(K.rect, 1, 3, 4, 2, 0), [-2, 2], 'an upright one: its bottom and top');
    t.equal(m.borderAcross(K.rect, 0, 2.5, 4, 2, 0), null, 'a line past it misses it');
    var span = m.borderAcross(K.disc, 0, 2, 3, 3, 3);
    near(t, span[1], Math.sqrt(5), 'a disc: where the circle is', 1e-9);
    m.SHAPES.forEach(function (name) {
      var kind = m.kindOf(name, true), radius = m.cornerRadius(kind, 5, 2, 0.25);
      [[0, -1.5], [0, 0.3], [0, 1.9], [1, -4.5], [1, 0], [1, 2.2]].forEach(function (line) {
        var found = m.borderAcross(kind, line[0], line[1], 5, 2, radius);
        if (!found) return t.fail(name + ': a line through it misses it');
        found.forEach(function (at) {
          var x = line[0] === 0 ? at : line[1], y = line[0] === 0 ? line[1] : at;
          near(t, m.shapeDistance(kind, x, y, 5, 2, radius), 0, name + ' across ' + line.join(' at '), 1e-3);
        });
      });
    });
    near(t, m.borderAcross(K.triangle, 1, 0, 4, 2, 0)[1], 2, 'a triangle\'s apex is over its middle', 1e-3);
    t.ok(/vec2 borderAcross\(float kind, float axis, float u, vec3 shape\)/.test(m.BORDER_ACROSS), 'the shader has it too');
    t.end();
  });
});

test('a route that comes straight from beside a node, or over or under it, meets it straight', function (t) {
  return Promise.all([arrows, shapes, links]).then(function (loaded) {
    var m = loaded[0], K = loaded[1].KINDS, L = loaded[2];
    // In the picture's terms: y down
    var disc = {x: 0, y: 0, kind: K.disc, hx: 10, hy: 10, corner: 0};
    var level = m.straightOn(disc, [30, 6]);
    near(t, level[0], 8, 'level with a disc: on the near side at the point\'s height', 1e-6);
    t.equal(level[1], 6);
    var under = m.straightOn(disc, [-6, 30]);
    t.same([under[0], Math.round(under[1] * 1e6) / 1e6], [-6, 8], 'under it: on its bottom at the point\'s x');
    t.equal(m.straightOn(disc, [30, 30]), null, 'beside a corner of its box, neither: as any link');
    var triangle = {x: 0, y: 0, kind: K.triangle, hx: 10, hy: 10, corner: 0};
    near(t, m.straightOn(triangle, [0, -30])[1], -10, 'over a triangle: its apex', 1e-3);
    near(t, m.straightOn(triangle, [-30, 5])[0], -7.5, 'beside it: its slanted side', 1e-3);

    var box = {x: 100, y: 0, kind: K.rect, hx: 10, hy: 5, corner: 0};
    var through = [[30, 3], [70, 3], [70, 2]];
    var cut = m.cutLink(disc, box, 0, 10, 2, 0, L.pathOf({through: through}, 'linkPath', 4, []), 4, through);
    near(t, cut.y1, 3, 'a route leaves a node level with its first point', 1e-9);
    near(t, cut.x1, Math.sqrt(91), 'on its outline', 1e-6);
    t.same([cut.x2, cut.y2], [90, 2], 'and comes into the other level with its last');

    // A loop: out of the disc's right side, round, into its top
    var loop = [[20, 3], [20, -20], [-3, -20]];
    var round = m.cutLink(disc, disc, 0, 10, 2, 0, L.pathOf({through: loop}, 'linkPath', 4, []), 4, loop);
    near(t, round.x1, Math.sqrt(91), 'a loop leaves its node', 1e-6);
    t.same([round.x2, Math.round(round.y2 * 1e6) / 1e6], [-3, -Math.round(Math.sqrt(91) * 1e6) / 1e6], 'and comes back to it by another side');
    t.ok(/bool straightOn\(float row, vec4 position, vec2 p, out vec2 at\)/.test(m.LINK_SPAN) && /straightOn\(rows\.x, from, toFirst, meet\)/.test(m.LINK_SPAN), 'the shaders meet a node the same way');
    t.end();
  });
});

test('a picture draws a loop that has a route, and no other', function (t) {
  return picture.then(function (m) {
    var graph = createGraph();
    graph.addNode('a', {size: 20});
    graph.addNode('b', {size: 20});
    graph.addLink('a', 'a', {route: true});
    graph.addLink('b', 'b', {route: false});
    var place = {a: {x: 0, y: 0}, b: {x: 100, y: 0}};
    var options = {
      width: 300, height: 300, fit: false, project: function (x, y) { return {x: x + 50, y: y + 50, scale: 1}; },
      style: {minSize: 0, room: 0}, linkColor: 0x808080ff, nodeSize: function (n) { return n.data.size; },
      // (this projection keeps the scene's y as the picture's: out of a's right side, round past
      // its bottom, into it)
      linkPath: function (link) { return link.data.route ? {through: [[20, 3], [20, 30], [-3, 30]]} : null; }
    };
    var drawn = m.createPicture(graph, function (n) { return place[n.id]; }, options);
    t.equal(drawn.links.length, 1, 'one link drawn');
    var loop = drawn.links[0];
    t.equal(loop.link.fromId, 'a', 'the loop with a route');
    near(t, loop.x1, 50 + Math.sqrt(91), 'from its node\'s outline', 1e-6);
    near(t, loop.y2, 50 + Math.sqrt(91), 'back to it', 1e-6);
    t.end();
  });
});
