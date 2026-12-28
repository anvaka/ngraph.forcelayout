var test = require('tap').test;
var createGraph = require('ngraph.graph');
var createLayout = require('..');

// modules/view/picture draws without WebGL or a page
var picture = import('../modules/view/picture/index.js');

// Two groups of three, joined by one link; positions as given
function twoGroups() {
  var graph = createGraph();
  var at = {
    a: {x: 0, y: 0}, b: {x: 10, y: 0}, c: {x: 5, y: 8},
    x: {x: 40, y: 0}, y: {x: 50, y: 0}, z: {x: 45, y: 8}
  };
  ['a', 'b', 'c'].forEach(function (id) { graph.addNode(id, {group: 'left', label: 'Left ' + id}); });
  ['x', 'y', 'z'].forEach(function (id) { graph.addNode(id, {group: 'right'}); });
  [['a', 'b'], ['b', 'c'], ['c', 'a'], ['x', 'y'], ['y', 'z'], ['z', 'x'], ['b', 'x']].forEach(function (pair) {
    graph.addLink(pair[0], pair[1]);
  });
  return {graph: graph, positionOf: function (node) { return at[node.id]; }, at: at};
}

test('picture: nodes, links and colors as the style module gives them, fitted to the picture', function (t) {
  return picture.then(function (m) {
    var g = twoGroups();
    var p = m.createPicture(g.graph, g.positionOf, {width: 600, height: 300});
    t.equal(p.width, 600);
    t.equal(p.background, '#0e1624');
    t.equal(p.theme, 'dark');
    t.equal(p.nodes.length, 6);
    t.equal(p.links.length, 7);
    t.equal(p.labels.length, 0, 'no labels unless asked');

    var byId = {};
    p.nodes.forEach(function (n) { byId[n.node.id] = n; });
    t.equal(byId.a.color, '#3987e5', 'the first color of the palette');
    t.equal(byId.x.color, '#e66700', 'and the second');
    t.ok(byId.a.x < byId.b.x && byId.b.x < byId.x.x, 'x runs to the right');
    t.ok(byId.c.y < byId.a.y, 'y runs up');
    p.nodes.forEach(function (n) {
      t.ok(n.x - n.radius >= 23.9 && n.x + n.radius <= 576.1 && n.y - n.radius >= 23.9 && n.y + n.radius <= 276.1,
        n.node.id + ' is inside the padding, disc and all');
    });
    t.ok(byId.b.radius > byId.a.radius, 'more links, a bigger disc');
    // The drawing is 50 wide and 8 tall: the width decides the scale
    var k = (byId.y.x - byId.a.x) / 50;
    t.ok(k > 10 && k < 11.1, 'scaled to the width');
    t.ok(Math.abs((byId.a.y - byId.c.y) - 8 * k) < 1e-6, 'one scale for both axes');

    var inside = p.links.filter(function (l) { return l.link.fromId === 'a' && l.link.toId === 'b'; })[0];
    var across = p.links.filter(function (l) { return l.link.fromId === 'b' && l.link.toId === 'x'; })[0];
    t.equal(inside.color, '#3987e5', 'a link inside a group takes its color');
    t.equal(across.color, '#ffffff', 'a link between groups is neutral');
    t.ok(across.opacity < inside.opacity, 'and fainter');
    t.ok(inside.opacity > 0.3, 'a few links are drawn bright');
    // (from border to border: the link leaves a's disc toward b, and reaches b's)
    var length = Math.hypot(byId.b.x - byId.a.x, byId.b.y - byId.a.y);
    t.ok(Math.abs(Math.hypot(inside.x1 - byId.a.x, inside.y1 - byId.a.y) - byId.a.radius) < 1e-6, 'a link starts at its node\'s border');
    t.ok(Math.abs(Math.hypot(inside.x2 - inside.x1, inside.y2 - inside.y1) - (length - byId.a.radius - byId.b.radius)) < 1e-6, 'and ends at the other\'s');
  });
});

test('picture: a light background, a see-through one, own colors and sizes', function (t) {
  return picture.then(function (m) {
    var g = twoGroups();
    var plain = createGraph();
    plain.addLink('a', 'b');
    plain.addLink('b', 'c');
    var light = m.createPicture(plain, g.positionOf, {style: {background: '#ffffff'}});
    t.equal(light.theme, 'light');
    t.equal(light.nodes[0].color, '#0b7a8a', 'the light look’s node color');
    t.equal(light.links[0].color, '#1b2433', 'and dark links');

    var clear = m.createPicture(g.graph, g.positionOf, {background: false});
    t.equal(clear.background, null);
    t.notOk(/<rect/.test(m.pictureToSVG(clear)), 'no background in the SVG');

    var own = m.createPicture(g.graph, g.positionOf, {
      nodeColor: function (node) { return node.id === 'a' ? 0xff000080 : 0x00ff00ff; },
      linkColor: 0x11223344,
      nodeSize: function (node) { return node.id === 'a' ? 4 : 1; },
      style: {minSize: 0, room: 0}
    });
    var a = own.nodes.filter(function (n) { return n.node.id === 'a'; })[0];
    var b = own.nodes.filter(function (n) { return n.node.id === 'b'; })[0];
    t.equal(a.color, '#ff0000');
    t.ok(Math.abs(a.opacity - 128 / 255) < 1e-9);
    t.ok(Math.abs(a.radius / b.radius - 4) < 1e-6, 'sizes are in the layout’s units');
    t.equal(own.links[0].color, '#112233');
    t.ok(Math.abs(own.links[0].opacity - 0x44 / 255) < 1e-9);

    // a size for every node, as the view takes it too: a number, or [width, height]
    var fixed = {fit: false, project: function (x, y) { return {x: 100 + 10 * x, y: 100 + 10 * y, scale: 10}; }, style: {minSize: 0, room: 0}};
    var same = m.createPicture(g.graph, g.positionOf, Object.assign({nodeSize: 2}, fixed));
    t.ok(same.nodes.length === 6 && same.nodes.every(function (n) { return Math.abs(n.radius - 10) < 1e-6; }), 'one size for all nodes: 2 units, 20 pixels across');
    var boxes = m.createPicture(g.graph, g.positionOf, Object.assign({nodeSize: [4, 2]}, fixed));
    t.ok(boxes.nodes.every(function (n) { return Math.abs(n.width - 40) < 1e-6 && Math.abs(n.height - 20) < 1e-6; }), 'one box for all nodes');

    t.throws(function () { m.createPicture(g.graph, g.positionOf, {width: 0}); }, /width and a height/);
    t.throws(function () { m.createPicture(g.graph, g.positionOf, {style: {background: 'nope'}}); }, /color for its background/);
  });
});

test('picture: labels by importance, beside their nodes, without overlap', function (t) {
  return picture.then(function (m) {
    var g = twoGroups();
    var p = m.createPicture(g.graph, g.positionOf, {width: 900, height: 400, labels: true});
    t.equal(p.labels.length, 6, 'room for all six');
    t.ok(p.labels[0].node.id === 'b' || p.labels[0].node.id === 'x', 'a node with the most links first');
    t.ok(p.labels[0].size > p.labels[5].size, 'and in bigger text');
    var texts = p.labels.map(function (l) { return l.text; }).sort();
    t.same(texts, ['Left a', 'Left b', 'Left c', 'x', 'y', 'z'], 'data.label, or the id');
    t.equal(p.labels[0].color, '#e6ebf2', 'the theme’s text');
    t.equal(p.labels[0].halo, '#0e1624', 'on a halo of the background');
    t.ok(p.font, 'the font goes with the picture');
    for (var i = 0; i < p.labels.length; ++i) {
      var a = p.labels[i].box;
      t.ok(a.x >= 0 && a.y >= 0 && a.x + a.width <= 900 && a.y + a.height <= 400, 'inside the picture');
      for (var j = i + 1; j < p.labels.length; ++j) {
        var b = p.labels[j].box;
        t.notOk(a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height, 'labels keep apart');
      }
    }

    var few = m.createPicture(g.graph, g.positionOf, {labels: {max: 2, text: function (node) { return node.id === 'b' ? '' : 'N' + node.id; }}});
    t.equal(few.labels.length, 2);
    t.notOk(few.labels.some(function (l) { return l.node.id === 'b'; }), 'no label for an empty text');

    var measured = [];
    m.createPicture(g.graph, g.positionOf, {labels: true, measure: function (text, font) { measured.push(font); return 50; }});
    t.match(measured[0], /^\d+ \d+px /, 'measure gets a CSS font');
    t.ok(m.estimateWidth('Wide Words', '600 16px sans-serif') > m.estimateWidth('ill', '400 12px sans-serif') * 5);
    t.equal(m.estimateWidth('日本', '400 10px sans-serif'), 20, 'wide characters are about a square each');
  });
});

test('picture: a camera’s projection, with what falls outside left out', function (t) {
  return picture.then(function (m) {
    var g = twoGroups();
    // 10 pixels a unit, the left group in the picture and the right one outside it
    var project = function (x, y) { return {x: 50 + 10 * x, y: 150 - 10 * y, scale: 10}; };
    var p = m.createPicture(g.graph, g.positionOf, {width: 200, height: 200, fit: false, project: project});
    t.same(p.nodes.map(function (n) { return n.node.id; }), ['a', 'b', 'c']);
    t.equal(p.nodes[0].x, 50);
    t.equal(p.nodes[0].y, 150);
    t.equal(p.links.length, 4, 'the link that leaves the picture stays, links wholly outside go');

    // Behind the camera: no place in the picture
    var half = m.createPicture(g.graph, g.positionOf, {project: function (x, y) { return x > 20 ? null : {x: x, y: y, scale: 1}; }});
    t.equal(half.nodes.length, 3);
    t.equal(half.links.length, 3);

    // Depth: what is nearer is drawn later
    var deep = m.createPicture(g.graph, function (node) { return {x: g.at[node.id].x, y: g.at[node.id].y, z: node.id === 'a' ? 5 : 1}; }, {
      project: function (x, y, z) { return {x: x, y: y, scale: z}; }
    });
    t.equal(deep.nodes[deep.nodes.length - 1].node.id, 'a');

    var empty = m.createPicture(createGraph(), g.positionOf);
    t.same([empty.nodes.length, empty.links.length, empty.labels.length], [0, 0, 0]);
    t.match(m.pictureToSVG(empty), /^<svg [^>]+>\n<rect [^>]+>\n<\/svg>\n$/);
    var one = createGraph();
    one.addNode('only');
    var single = m.createPicture(one, function () { return {x: 3, y: 4}; }, {width: 100, height: 60});
    t.same([single.nodes[0].x, single.nodes[0].y], [50, 30], 'one node sits in the middle');
  });
});

test('picture: toSVG writes a layout as SVG', function (t) {
  return picture.then(function (m) {
    var graph = createGraph();
    graph.addNode('Tom & <Jerry>', {group: 'cats'});
    graph.addNode('Spike', {group: 'dogs'});
    graph.addNode('Tyke', {group: 'dogs'});
    graph.addLink('Tom & <Jerry>', 'Spike');
    graph.addLink('Spike', 'Tyke');
    var layout = createLayout(graph);
    for (var i = 0; i < 50; ++i) layout.step();
    var svg = m.toSVG(graph, layout, {width: 400, height: 300, labels: true});
    t.match(svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="400" height="300" viewBox="0 0 400 300">/);
    t.equal(svg.match(/<circle /g).length, 3);
    t.equal(svg.match(/<path /g).length, 2);
    t.equal(svg.match(/<text /g).length, 3);
    t.match(svg, />Tom &amp; &lt;Jerry&gt;<\/text>/, 'text is escaped');
    t.match(svg, /paint-order="stroke"/, 'labels have a halo');
    t.match(svg, /<rect width="100%" height="100%" fill="#0e1624"\/>/);
    t.notOk(/NaN|undefined|Infinity/.test(svg));
    t.match(svg, /<\/svg>\n$/);
    var titled = m.pictureToSVG(m.createPicture(graph, layout), {title: 'Cats & dogs', precision: 0});
    t.match(titled, /<title>Cats &amp; dogs<\/title>/);
    t.notOk(/cx="\d+\.\d/.test(titled), 'precision 0: whole pixels');
    layout.dispose();
  });
});
