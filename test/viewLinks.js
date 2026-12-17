var test = require('tap').test;

// How links look in modules/view (links.js), and the options the view checks (options.js)
var links = import('../modules/view/links.js');
var options = import('../modules/view/options.js');

test('a length is CSS pixels or scene units, and a dash is a pair of them', function (t) {
  return links.then(function (m) {
    t.equal(m.lengthOf(2, 'w'), 2, 'pixels as they are');
    t.equal(m.lengthOf({scene: 0.5}, 'w'), -0.5, 'scene units negative');
    [-1, NaN, Infinity, '2', {scene: -1}, {scene: 1, px: 2}, [1], null].forEach(function (value) {
      t.throws(function () { m.lengthOf(value, 'linkWidth'); }, /linkWidth is a number of CSS pixels or \{scene: n\}/, JSON.stringify(value) + ' is not a length');
    });
    t.same(m.dashOf(null, 'd'), [0, 0], 'null is a solid line');
    t.same(m.dashOf([4, 2], 'd'), [4, 2]);
    t.same(m.dashOf({scene: [1, 0.5]}, 'd'), [-1, -0.5]);
    t.throws(function () { m.dashOf([0, 2], 'linkDash'); }, /on above 0/);
    t.throws(function () { m.dashOf(4, 'linkDash'); }, /linkDash is \[on, off\]/);
    t.equal(m.pixelsOf(2, 10, 2), 4, 'a CSS pixel is pixelRatio pixels');
    t.equal(m.pixelsOf(-2, 10, 2), 20, 'a scene unit is as many pixels as the zoom makes it');
    t.end();
  });
});

test('one look for every link, or a look per link from functions', function (t) {
  return links.then(function (m) {
    var fixed = m.linkLook({linkWidth: 2, linkArrowSize: {scene: 3}, linkDash: [4, 2]});
    t.same(Array.from(fixed.constant), [2, -3, 4, 2], 'four numbers for all of them');
    t.equal(fixed.of, null);
    t.same(Array.from(m.linkLook({}).constant), [1, 0, 0, 0], 'a solid line a pixel wide with the default head');
    var perLink = m.linkLook({linkWidth: function (link) { return {scene: link.data}; }, linkDash: function (link) { return link.data > 1 ? [3, 3] : null; }});
    t.equal(perLink.constant, null);
    var out = new Float32Array(8);
    perLink.of({data: 2, fromId: 'a', toId: 'b'}, out, 0);
    perLink.of({data: 1, fromId: 'b', toId: 'c'}, out, 4);
    t.same(Array.from(out), [-2, 0, 3, 3, -1, 0, 0, 0], 'each link writes its own');
    t.throws(function () { perLink.of({data: 'wide', fromId: 'a', toId: 'b'}, out, 0); }, /linkWidth of link a → b is a number of CSS pixels/, 'a wrong value names its link');
    t.throws(function () { m.linkLook({linkWidth: '2px'}); }, /linkWidth is a number/);
    t.equal(m.gapOf(undefined), 0);
    t.equal(m.gapOf({scene: 1}), -1);
    t.end();
  });
});

// A point of the cubic from (0, 0) to (1, 0) with inner control points `path` (pathOf())
function cubicAt(path, u) {
  var s = 1 - u;
  return [3 * s * s * u * path[0] + 3 * s * u * u * path[2] + u * u * u, 3 * s * s * u * path[1] + 3 * s * u * u * path[3]];
}

test('a link runs through the points of its path', function (t) {
  return links.then(function (m) {
    t.same(m.pathOf(null), m.STRAIGHT, 'no path: straight');
    t.same(m.pathOf([]), m.STRAIGHT);
    var one = m.pathOf([[0.5, 0.2]]);
    var middle = cubicAt(one, 0.5);
    t.ok(Math.abs(middle[0] - 0.5) < 1e-9 && Math.abs(middle[1] - 0.2) < 1e-9, 'through one point, where its share is');
    t.ok(Math.abs(one[1] - one[3]) < 1e-12 && one[1] > 0, 'an arc to the left');
    var aside = m.pathOf([[0.3, -0.1]]);
    var at = cubicAt(aside, 0.3);
    t.ok(Math.abs(at[0] - 0.3) < 1e-9 && Math.abs(at[1] + 0.1) < 1e-9, 'a point not in the middle, to the right');
    var two = m.pathOf([[0.25, 0.1], [0.75, -0.1]]);
    var p1 = cubicAt(two, 0.25), p2 = cubicAt(two, 0.75);
    t.ok(Math.abs(p1[0] - 0.25) + Math.abs(p1[1] - 0.1) + Math.abs(p2[0] - 0.75) + Math.abs(p2[1] + 0.1) < 1e-9, 'an S through two points');
    t.ok(m.isStraight(new Float32Array(m.pathOf([[0.4, 0]])), 0), 'a point on the line keeps it straight');
    t.throws(function () { m.pathOf([[1.2, 0]]); }, /linkPath is null \(straight\), 'curve', 'elbow', \{through: \[\[x, y\], \.\.\.\]\} \(points of the scene it runs through\), or one or two points the link runs through/, 'along is inside the link');
    t.throws(function () { m.pathOf([[0.7, 0], [0.3, 0.1]]); }, /in order/, 'two points in order');
    t.throws(function () { m.pathOf([[0.2, 0], [0.4, 0], [0.6, 0]]); }, /one or two points/, 'no more than two');
    t.throws(function () { m.pathOf(0.3); }, /not number 0.3|Not 0.3/);

    var all = m.linkPaths([[0.5, 0.1]]);
    t.ok(all.constant && all.curved && !all.of, 'one path for every link');
    t.notOk(m.linkPaths(null).curved, 'straight links do not bend');
    var each = m.linkPaths(function (link) { return link.data; });
    var out = new Float32Array(8);
    each.of({fromId: 'a', toId: 'b', data: null}, out, 0);
    each.of({fromId: 'b', toId: 'c', data: [[0.5, 0.2]]}, out, 4);
    t.same(Array.from(out.subarray(0, 4)), Array.from(new Float32Array(m.STRAIGHT)), 'a straight link');
    t.ok(out[5] > 0, 'and one that bends');
    t.throws(function () { each.of({fromId: 'c', toId: 'd', data: [[2, 0]]}, out, 0); }, /linkPath of link c → d is null/, 'the error names the link');

    // Paths that follow the ways the ends face: a code where a path of points has 1/3
    t.same(m.pathOf('curve'), [m.ROUTES.curve, 0, 0, 0], 'a curve');
    t.same(m.pathOf('elbow'), [m.ROUTES.elbow, m.CORNER, 0, 0], 'an elbow, with corners of 6 pixels');
    t.ok(m.ROUTES.curve < 0 && m.ROUTES.elbow < 0 && m.pathOf([[0.3, 0.1], [0.6, 0.2]])[0] > 0, 'never a path of points');
    t.notOk(m.isStraight(new Float32Array(m.pathOf('curve')), 0), 'neither is straight');
    t.notOk(m.isStraight(new Float32Array(m.pathOf('elbow')), 0));
    var elbows = m.linkPaths('elbow', {scene: 2});
    t.ok(elbows.curved, 'links that bend');
    t.same(Array.from(elbows.constant), [m.ROUTES.elbow, -2, 0, 0], 'linkCorner in scene units, as lengths are');
    t.same(Array.from(m.linkPaths('elbow', 0).constant), [m.ROUTES.elbow, 0, 0, 0], 'or 0: sharp');
    var some = m.linkPaths(function (link) { return link.data; }, 3);
    some.of({fromId: 'a', toId: 'b', data: 'elbow'}, out, 0);
    t.same(Array.from(out.subarray(0, 4)), [m.ROUTES.elbow, 3, 0, 0], 'per link too');
    t.throws(function () { m.linkPaths('elbow', -1); }, /linkCorner is a number of CSS pixels or \{scene: n\}/);
    t.throws(function () { m.pathOf('arc'); }, /'curve', 'elbow'/);
    t.end();
  });
});

test('a link runs through points of the scene that a router gives', function (t) {
  return links.then(function (m) {
    var points = [];
    var path = m.pathOf({through: [[1, 2], [3, 4, 5]]}, 'linkPath', 4, points);
    t.same(path, [m.ROUTES.through, 4, 0, 2], 'a code, the corner, where its points start and how many');
    t.same(points, [1, 2, 0, -1, 3, 4, 5, -1], 'four numbers a point: x, y, z (0 when not given), and -1: its corner is linkCorner');
    var next = m.pathOf({through: [[6, 7]]}, 'linkPath', 4, points);
    var sharp = [];
    m.pathOf({through: [[1, 2], [3, 4], [5, 6]], corners: [0, null, 0.25]}, 'linkPath', 4, sharp);
    t.same([sharp[3], sharp[7], sharp[11]], [0, -1, 0.25], 'a route may give each corner its radius (scene units; null: linkCorner)');
    t.throws(() => m.pathOf({through: [[1, 2]], corners: [-1]}), /corners is the radius of the corner at each point/, 'a radius below 0 is an error that says what corners takes');
    t.same(next, [m.ROUTES.through, 4, 2, 1], 'the next link\'s points come after');
    t.ok(m.ROUTES.through < 0 && m.ROUTES.through !== m.ROUTES.curve && m.ROUTES.through !== m.ROUTES.elbow, 'a code of its own, below 0 as the routes are');
    t.notOk(m.isStraight(new Float32Array(path), 0), 'it is not straight');
    t.ok(m.isRouted(new Float32Array(path)) && m.isThroughAny(new Float32Array(path)), 'it is routed, and through points');
    t.notOk(m.isThroughAny(new Float32Array(m.pathOf('elbow'))), 'an elbow is not');
    t.same(m.pathOf({through: []}, 'linkPath', 4, []), [m.ROUTES.through, 4, 0, 0], 'no points: from end to end');
    var long = [];
    for (var i = 0; i < m.MOST_THROUGH + 3; ++i) long.push([i, i]);
    t.equal(m.pathOf({through: long}, 'linkPath', 4, [])[3], m.MOST_THROUGH, 'the first MOST_THROUGH points are kept');
    [[[1]], [[1, 2, 3, 4]], [[1, NaN]], 'a', [null]].forEach(function (bad) {
      t.throws(function () { m.pathOf({through: bad}, 'linkPath of link a → b', 4, []); }, /linkPath of link a → b\.through is a list of points of the scene, \[x, y\] or \[x, y, z\]/, JSON.stringify(bad) + ' is not a list of points');
    });

    var routes = {ab: [[1, 0], [1, 2]], bc: [[5, 5]]};
    var each = m.linkPaths(function (link) { return routes[link.id] ? {through: routes[link.id]} : 'elbow'; }, {scene: 0.5});
    var out = new Float32Array(16);
    var ab = {id: 'ab', fromId: 'a', toId: 'b'}, bc = {id: 'bc', fromId: 'b', toId: 'c'}, cd = {id: 'cd', fromId: 'c', toId: 'd'};
    each.of(ab, out, 0);
    each.of(bc, out, 4);
    each.of(cd, out, 8);
    t.same(Array.from(out.subarray(0, 8)), [m.ROUTES.through, -0.5, 0, 2, m.ROUTES.through, -0.5, 2, 1], 'each link its own points, corners of linkCorner');
    t.same(Array.from(out.subarray(8, 12)), [m.ROUTES.elbow, -0.5, 0, 0], 'and the others as they are');
    t.same(each.through, [1, 0, 0, -1, 1, 2, 0, -1, 5, 5, 0, -1], 'the points of all of them');
    each.of(ab, out, 12);
    t.same(Array.from(out.subarray(12, 16)), Array.from(out.subarray(0, 4)), 'a link written again (the links drawn on top) shares its points');
    t.equal(each.through.length, 12, 'and adds none');
    t.throws(function () { m.linkPaths({through: [[1, 2]]}); }, /linkPath \{through: points\} is a route of one link: give it as link => \{through: points\}/, 'one route for all links makes no sense');
    t.end();
  });
});

test('the view checks its options when they are given', function (t) {
  return options.then(function (m) {
    var graph = {}, layout = {};
    t.doesNotThrow(function () {
      m.checkOptions({graph: graph, layout: layout, linkWidth: function () { return 2; }, linkArrow: 'none', linkArrowSize: 9, linkDash: null, nodeShape: 'circle', nodeCorner: 0.5, fog: 1, input: false, occlusion: true, nodeColor: 0x90f8fcff}, m.VIEW_OPTIONS, 'createView()');
    }, 'what the view takes');
    t.throws(function () { m.checkOptions({graph: graph, linkColour: 0xff0000ff}, m.VIEW_OPTIONS, 'createView()'); }, /createView\(\) has no option linkColour. Its options: graph, layout/, 'a name it does not know');
    t.throws(function () { m.checkOptions({linkWidth: '2px'}, m.VIEW_OPTIONS, 'createView()'); }, /createView\(\): linkWidth is a width: CSS pixels, \{scene: n\}, or link => one of those, not '2px'/);
    t.throws(function () { m.checkOptions({linkArrow: 'up'}, m.VIEW_OPTIONS, 'createView()'); }, /linkArrow is true, 'to', 'from', 'both', 'none'/);
    t.throws(function () { m.checkOptions({nodeShape: 'star'}, m.VIEW_OPTIONS, 'createView()'); }, /nodeShape is one of disc, pill/);
    t.throws(function () { m.checkOptions({nodeColor: '#fff'}, m.VIEW_OPTIONS, 'createView()'); }, /nodeColor is 0xRRGGBBAA/);
    t.throws(function () { m.checkOptions({blend: 'screen'}, m.VIEW_OPTIONS, 'createView()'); }, /blend is 'normal' or 'add'/);
    t.throws(function () { m.checkOptions({graph: graph}, m.DRAWING_OPTIONS, 'setDrawing()'); }, /setDrawing\(\) has no option graph/);
    t.doesNotThrow(function () { m.checkOptions({linkEnd: null}, m.DRAWING_OPTIONS, 'setDrawing()'); }, 'linkEnd: null ends links at their nodes again');
    t.throws(function () { m.checkOptions({linkEnd: 'left'}, m.DRAWING_OPTIONS, 'setDrawing()'); }, /linkEnd is \(link, side\) => the name of an end/, 'linkEnd is a function of the link');
    t.doesNotThrow(function () { m.checkOptions({linkPath: [[0.5, 0.2]]}, m.DRAWING_OPTIONS, 'setDrawing()'); });
    t.throws(function () { m.checkOptions({linkPath: 'curved'}, m.DRAWING_OPTIONS, 'setDrawing()'); }, /linkPath is null \(straight\), one or two points \[along, across\]/);
    t.throws(function () { m.checkOptions({linkPath: {through: [[1, 2]]}}, m.DRAWING_OPTIONS, 'setDrawing()'); }, /or link => one of those or \{through: \[\[x, y\], \.\.\.\]\}/, 'a route is a link\'s own');
    t.end();
  });
});
