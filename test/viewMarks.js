var test = require('tap').test;

// The marks of modules/view (marks/compose.js): a node made of a shape, texts and pictures,
// placed by relations. These parts run without WebGL or a page
var compose = import('../modules/view/marks/compose.js');

function near(t, actual, expected, message, within) {
  t.ok(Math.abs(actual - expected) < (within || 1e-9), (message || '') + ' (' + actual + ' for ' + expected + ')');
}

function markOf(laid, name) {
  return laid.marks.find(function (mark) { return mark.name === name; });
}

test('marks: a disc around an icon is round and holds it in its middle, and a name pinned under it', function (t) {
  return compose.then(function (m) {
    var icon = m.picture('icon.svg', {size: [6, 4], name: 'icon'});
    var disc = m.around(m.shape('disc'), icon, 1.5);
    var name = m.text('Homes flood', {size: 2, name: 'name'});
    m.pin(name, disc, 'bottom', {gap: 0.5});
    var laid = m.layOut(disc);
    t.same(laid.port.size, [9, 9], 'as wide as the longer side of the icon and its pad, and as high');
    near(t, markOf(laid, 'icon').x, 0, 'the icon is in the middle');
    near(t, markOf(laid, 'icon').y, 0);
    var text = markOf(laid, 'name');
    near(t, text.x, 0, 'the name is centered under the disc');
    near(t, text.y + text.height / 2, -4.5 - 0.5, 'its top is the gap below the disc');
    near(t, laid.room[1], text.y - text.height / 2, 'the room reaches down to the bottom of the name');
    near(t, laid.room[3], 4.5, 'and up to the top of the disc');
    near(t, laid.room[2], Math.max(4.5, text.width / 2), 'as wide as the wider of the two');
    t.end();
  });
});

test('marks: a stack puts marks one after another, lined up as asked', function (t) {
  return compose.then(function (m) {
    var a = m.shape('box', {size: [4, 2], name: 'a'});
    var b = m.shape('box', {size: [2, 6], name: 'b'});
    var c = m.shape('box', {size: [3, 1], name: 'c'});
    var pill = m.around(m.shape('pill'), m.stack('right', [a, b, c], {gap: 1}), [2, 0.5]);
    var laid = m.layOut(pill);
    t.same(laid.port.size, [4 + 1 + 2 + 1 + 3 + 4, 6 + 1], 'the pill holds the row and its pad');
    var xa = markOf(laid, 'a').x, xb = markOf(laid, 'b').x, xc = markOf(laid, 'c').x;
    near(t, xb - xa, 2 + 1 + 1, 'b is the gap after a');
    near(t, xc - xb, 1 + 1 + 1.5, 'c is the gap after b');
    near(t, markOf(laid, 'a').y, markOf(laid, 'c').y, 'centered across');
    near(t, (xa - 2 + xc + 1.5) / 2, 0, 'the row is in the middle of the pill');

    var top = m.shape('rect', {size: [6, 2], name: 'top'});
    var under = m.shape('rect', {size: [2, 2], name: 'under'});
    var box = m.around(m.shape('box'), m.stack('down', [top, under], {gap: 0.5, align: 'start'}), 1);
    var column = m.layOut(box);
    near(t, markOf(column, 'top').x - 3, markOf(column, 'under').x - 1, 'left edges line up');
    near(t, markOf(column, 'top').y - markOf(column, 'under').y, 1 + 0.5 + 1, 'the second is under the first');

    // Lines closer than their boxes, as tight leading has them
    var first = m.text('one', {size: 2, name: 'first'}), second = m.text('two', {size: 2, name: 'second'});
    var tight = m.layOut(m.around(m.shape('box'), m.stack('down', [first, second], {gap: -0.4}), 0));
    near(t, markOf(tight, 'first').y - markOf(tight, 'second').y, first.size[1] - 0.4, 'a gap below 0 overlaps them');
    near(t, tight.port.size[1], 2 * first.size[1] - 0.4, 'and the box holds the two as they overlap');
    t.throws(function () { m.stack('down', [m.text('a')], {gap: NaN}); }, /the gap of a stack is a finite number, not NaN/);
    t.end();
  });
});

test('marks: pin() puts a mark at a side, on a corner of an outline, or inside', function (t) {
  return compose.then(function (m) {
    var disc = m.shape('disc', {size: 10});
    var badge = m.around(m.shape('disc', {color: 0xff0000ff, name: 'badge'}), m.text('3', {size: 1}), 0.2);
    m.pin(badge, disc, 'top-right');
    var tag = m.shape('rect', {size: [4, 1], name: 'tag'});
    m.pin(tag, disc, 'right', {gap: 1});
    var laid = m.layOut(disc);
    var b = markOf(laid, 'badge');
    // (borderAlong() finds the border by halving the way to it)
    near(t, Math.hypot(b.x, b.y), 5, 'the badge sits on the circle, not on the corner of its box', 1e-4);
    near(t, b.x, b.y, 'up and to the right');
    near(t, markOf(laid, 'tag').x, 5 + 1 + 2, 'right of the disc, the gap away');
    near(t, markOf(laid, 'tag').y, 0, 'in the middle of that side');

    var card = m.shape('rect', {size: [10, 6]});
    var corner = m.shape('rect', {size: [2, 2], name: 'corner'});
    m.pin(corner, card, 'inside-top-left', {gap: 0.5});
    var inside = markOf(m.layOut(card), 'corner');
    near(t, inside.x, -5 + 0.5 + 1, 'inside, the gap from the left edge');
    near(t, inside.y, 3 - 0.5 - 1, 'and from the top');
    t.end();
  });
});

test('marks: relations may be made in any order, and two looks compose', function (t) {
  return compose.then(function (m) {
    // The name is pinned to the disc before anything sizes the disc
    var disc = m.shape('disc');
    m.pin(m.shape('rect', {size: [8, 2], name: 'name'}), disc, 'bottom', {gap: 1});
    m.around(disc, m.picture('x', {size: 4}), 1);
    var laid = m.layOut(disc);
    near(t, markOf(laid, 'name').y, -3 - 1 - 1, 'the pin waited for the size of the disc');

    // A look made by one function, and a badge added by another
    var look = function () {
      var port = m.around(m.shape('box'), m.shape('rect', {size: [6, 3]}), 1);
      m.pin(m.shape('rect', {size: [6, 1], name: 'caption'}), port, 'bottom');
      return port;
    };
    var withBadge = function (inner) {
      return function () {
        var port = inner();
        m.pin(m.around(m.shape('disc', {name: 'badge'}), m.shape('rect', {size: 1}), 0.5), port, 'top-right');
        return port;
      };
    };
    var both = m.layOut(withBadge(look)());
    t.ok(markOf(both, 'caption') && markOf(both, 'badge'), 'the marks of both are the node\'s');
    t.end();
  });
});

test('marks: a coordinate set twice, a circle and a shape that nothing sizes are errors that name them', function (t) {
  return compose.then(function (m) {
    var a = m.text('a', {name: 'a'});
    var disc = m.shape('disc', {size: 2});
    m.pin(a, disc, 'top');
    t.throws(function () { m.pin(a, disc, 'bottom'); }, /a: its x is set by pin\(a, disc, top\) and by pin\(a, disc, bottom\)/);

    var inside = m.text('b', {name: 'b'});
    m.around(m.shape('box'), inside, 1);
    t.throws(function () { m.pin(inside, disc, 'top'); }, /b: its x is set by around\(box, b\) and by pin\(b, disc, top\)/,
      'what is in a shape moves with it: pin the shape');

    var p = m.shape('rect', {size: 1, name: 'p'});
    var q = m.shape('rect', {size: 1, name: 'q'});
    m.pin(p, q, 'top');
    m.pin(q, p, 'top');
    t.throws(function () { m.layOut(p); }, /places .* against a mark that is placed against it/);

    t.throws(function () { m.layOut(m.shape('box')); }, /box has no size/);
    t.throws(function () { m.pin(m.text('c'), disc, 'north'); }, /not north/);
    t.throws(function () { m.layOut(m.text('d')); }, /port is the shape its links end at/);
    t.throws(function () { m.shape('star'); }, /Unknown shape star/);
    t.throws(function () { m.stack('across', [m.text('e')]); }, /down, up, right or left/);
    t.end();
  });
});

test('marks: nodeMarks() lays out each node once, and gives the layout and the view the same node', function (t) {
  return compose.then(function (m) {
    var calls = 0;
    var marks = m.nodeMarks(function (node) {
      calls += 1;
      var port = m.around(m.shape('disc'), m.picture('x', {size: node.data.side}), 1);
      m.pin(m.shape('rect', {size: [12, 2]}), port, 'bottom', {gap: 1});
      return port;
    });
    var node = {id: 'a', data: {side: 4}};
    t.same(marks.size(node), [6, 6]);
    t.equal(marks.shape(node), 'pill', 'a disc with a width and a height is drawn as a pill, a circle here');
    t.same(marks.room(node), [-6, -6, 6, 3], 'the room is around the disc and the mark under it');
    marks.of(node);
    t.equal(calls, 1, 'laid out once');
    node.data.side = 8;
    marks.refresh(node);
    t.same(marks.size(node), [10, 10], 'and again after refresh()');
    t.equal(calls, 2);
    t.throws(function () { m.nodeMarks(5); }, /look\(node\)/);
    t.end();
  });
});

test('marks: a look that fails throws from of(), and the layout and the view get a dot for its node', function (t) {
  return compose.then(function (m) {
    var calls = 0;
    var marks = m.nodeMarks(function (node) {
      calls += 1;
      if (node.data.bad) throw new Error('no data for it');
      return m.shape('box', {size: [4, 2], end: 'side'});
    });
    var bad = {id: 'b', data: {bad: true}};
    var logged = [];
    var log = console.error;
    console.error = function (error) { logged.push(error.message); };
    try {
      t.throws(function () { marks.of(bad); }, /^Node b: no data for it$/, 'of() names the node');
      t.same(marks.size(bad), [1, 1], "the layout's size is a dot's");
      t.equal(marks.shape(bad), 'pill');
      t.same(marks.room(bad), [-0.5, -0.5, 0.5, 0.5]);
      t.equal(marks.color(bad), undefined, "the view's color");
      t.same(marks.end(bad, 'side'), [], 'its links end at the node itself');
      t.throws(function () { marks.of(bad); }, /^Node b: no data for it$/, 'and of() still throws');
    } finally {
      console.error = log;
    }
    t.same(logged, ['Node b: no data for it'], 'the error goes to the console once');
    t.equal(calls, 1, 'the look that failed is not run again');
    bad.data.bad = false;
    marks.refresh(bad);
    t.same(marks.size(bad), [4, 2], 'refresh() runs it again');

    var links = m.linkMarks(function (link) {
      if (link.data.bad) throw new Error('nothing to show');
      return m.text('ok');
    });
    var link = {fromId: 'a', toId: 'b', data: {bad: true}};
    t.throws(function () { links.of(link); }, /^Link a → b: nothing to show$/);
    link.data.bad = false;
    t.throws(function () { links.of(link); }, /nothing to show/, 'a link look that failed stays failed');
    links.refresh(link);
    t.equal(links.of(link).length, 1, 'until it is refreshed');
    t.end();
  });
});

function names(laid) {
  return laid.marks.map(function (mark) { return mark.name; });
}

test('marks: a mark pinned to a group or a stack that holds the port belongs to the node', function (t) {
  return compose.then(function (m) {
    var port = m.shape('diamond', {size: [25, 15]});
    m.pin(m.shape('disc', {size: 3, name: 'dot'}), m.group(port), 'top-left');
    t.same(names(m.layOut(port)), ['dot'], 'pinned to a group of the port');

    var body = m.shape('rect', {size: [10, 4]});
    var column = m.stack('down', [body, m.text('first', {name: 'first'})]);
    m.pin(m.text('note', {name: 'note'}), column, 'right', {gap: 1});
    t.same(names(m.layOut(body)), ['first', 'note'], 'pinned to a stack that nothing places');
    t.end();
  });
});

test('marks: marks are drawn in the order they were made, a shape under what it is around', function (t) {
  return compose.then(function (m) {
    var port = m.shape('rect');
    m.pin(m.shape('disc', {size: 2, name: 'badge'}), port, 'top-right');
    m.around(port, m.shape('rect', {size: [10, 4], name: 'fill'}), 1);
    t.same(names(m.layOut(port)), ['badge', 'fill'], 'the badge was made first: under the fill, whatever order the relations ran in');

    var card = m.shape('box', {size: [10, 6]});
    var a = m.shape('rect', {size: 2, name: 'a'});
    m.pin(a, card, 'top-left');
    m.pin(m.shape('rect', {size: 1, name: 'b'}), a, 'top');
    m.pin(m.shape('rect', {size: 1, name: 'c'}), card, 'bottom');
    t.same(names(m.layOut(card)), ['a', 'b', 'c'], 'one order for marks of any kind');

    var icon = m.picture('x', {size: 4, name: 'icon'});
    var ring = m.around(m.shape('disc'), icon, 1);
    var glow = m.shape('disc', {size: 2, name: 'glow'});
    m.pin(glow, ring, 'center');
    var laid = m.layOut(ring);
    t.same(names(laid), ['icon', 'glow'], 'the ring is made after the icon it holds, and drawn under it');
    t.equal(laid.under, 0, 'so nothing is under the port');

    var halo = m.shape('disc', {size: 14, name: 'halo'});
    var dot = m.shape('disc', {size: 10});
    m.pin(halo, dot);
    m.pin(m.text('x', {name: 'x'}), dot, 'bottom');
    var under = m.layOut(dot);
    t.same(names(under), ['halo', 'x']);
    t.equal(under.under, 1, 'a mark made before the port is drawn under it');
    t.end();
  });
});

test('marks: an empty stack or group is an empty point, so lists of data may be empty', function (t) {
  return compose.then(function (m) {
    var port = m.shape('box', {size: [10, 4]});
    var rows = m.stack('down', []);
    m.pin(rows, port, 'bottom', {gap: 1});
    m.pin(m.text('after', {name: 'after'}), rows, 'bottom');
    var laid = m.layOut(port);
    t.same(names(laid), ['after'], 'nothing is drawn for it');
    near(t, markOf(laid, 'after').y + markOf(laid, 'after').height / 2, -2 - 1, 'and what follows it starts where it is');
    var empty = m.around(m.shape('pill', {name: 'chip'}), [], 1);
    t.same(m.layOut(empty).port.size, [2, 2], 'a shape around nothing is its pad');
    t.end();
  });
});

test('marks: colors are numbers or CSS, a text takes a color instead of an ink, wrong options are errors', function (t) {
  return compose.then(function (m) {
    t.equal(m.shape('disc', {color: '#ff0000'}).color, 0xff0000ff, '#rrggbb is opaque');
    t.equal(m.shape('disc', {color: '#f008'}).color, 0xff000088, '#rgba');
    t.equal(m.shape('disc', {color: 'rgba(0, 128, 255, 0.5)'}).color, 0x0080ff80, 'rgba()');
    t.equal(m.shape('disc', {color: 0x11223344}).color, 0x11223344, 'a number as it is');
    t.throws(function () { m.shape('disc', {color: 'not a color'}); }, /not a color/);
    var label = m.text('hi', {color: '#336699'});
    t.equal(label.color, 0x336699ff, 'a text in a color of its own');
    t.throws(function () { m.text('hi', {color: '#000', ink: 'dark'}); }, /a color or an ink, not both/);
    t.throws(function () { m.text('hi', {colour: '#000'}); }, /text\(\) has no option colour. Its options: size, font, weight, color, ink, halo, layer, minPixels, fadeWith, name/);
    t.throws(function () { m.pin(m.text('a'), m.shape('disc', {size: 1}), 'top', {offest: [1, 0]}); }, /pin\(\) has no option offest/);
    t.throws(function () { m.picture('x', {tint: 'red'}); }, /For a color of your own, give color/);
    t.equal(m.picture('x', {color: '#fff'}).color, 0xffffffff, 'a picture in one color');
    t.end();
  });
});

test('marks: pin() takes the point of the mark that goes on the spot, an offset, a point of the box, one axis', function (t) {
  return compose.then(function (m) {
    var card = m.shape('rect', {size: [20, 10]});
    m.pin(m.shape('rect', {size: [4, 2], name: 'tab'}), card, 'top-left', {anchor: 'bottom-left', offset: [1, 0]});
    m.pin(m.shape('rect', {size: 2, name: 'mark'}), card, [0.75, 0]);
    var label = m.shape('rect', {size: [6, 1], name: 'label'});
    var icon = m.shape('rect', {size: 3, name: 'icon'});
    m.pin(icon, card, 'inside-left', {gap: 1});
    m.pin(label, icon, 'right', {axis: 'y'});
    m.pin(label, card, 'inside-right', {axis: 'x'});
    var laid = m.layOut(card);
    var tab = markOf(laid, 'tab');
    // (borderAlong() finds the corner by halving the way to it)
    near(t, tab.x - 2, -10 + 1, 'its lower left corner on the card\'s upper left one, moved right by the offset', 1e-4);
    near(t, tab.y - 1, 5, 'standing on the card', 1e-4);
    near(t, markOf(laid, 'mark').x, 5, 'three quarters of the way across');
    near(t, markOf(laid, 'mark').y, -5, 'on the bottom edge');
    near(t, markOf(laid, 'label').y, markOf(laid, 'icon').y, 'y from the icon');
    near(t, markOf(laid, 'label').x + 3, 10, 'x from the card');
    t.throws(function () { m.pin(m.text('a'), card, 'top', {axis: 'z'}); }, /'x' or 'y', not z/);
    t.end();
  });
});

test('marks: a box has a corner of its own, which pins and the view use', function (t) {
  return compose.then(function (m) {
    var card = m.shape('box', {size: [20, 10], corner: 2});
    m.pin(m.shape('disc', {size: 1, name: 'dot'}), card, 'top-right');
    m.pin(m.shape('box', {size: [4, 2], name: 'plain'}), card, 'bottom');
    var laid = m.layOut(card);
    t.equal(laid.port.radius, 2, 'the port keeps its radius');
    var dot = markOf(laid, 'dot');
    var gap = Math.hypot(dot.x - 8, dot.y - 3);
    near(t, gap, 2, 'a corner pin sits on the rounded corner', 1e-3);
    t.equal(markOf(laid, 'plain').radius, 0.5, 'a box without one: a quarter of its shorter side');
    t.equal(m.shape('rect', {corner: 1}).kind, 'box', 'a rect with a corner is a box');
    t.throws(function () { m.shape('disc', {corner: 1}); }, /only a box/);

    var marks = m.nodeMarks(function () { return m.shape('box', {size: [20, 10], corner: 2, color: '#123456'}); });
    near(t, marks.corner({id: 1}), 0.2, 'the view takes it as a share of the shorter side');
    t.equal(marks.color({id: 1}), 0x123456ff, 'and the port\'s color');
    var clear = m.nodeMarks(function () { return m.shape('box', {size: 1, color: 0}); });
    t.equal(clear.color({id: 1}) & 255, 0, 'a clear port stays clear (0 would be the view\'s color)');
    t.equal(m.nodeMarks(function () { return m.shape('disc', {size: 1}); }).color({id: 1}), undefined, 'no color: the view\'s');
    t.end();
  });
});

test('marks: nodeMarks() names a mark that does not reach the port, or that belongs to another node', function (t) {
  return compose.then(function (m) {
    var lost = m.nodeMarks(function () {
      m.text('stray', {name: 'stray'});
      return m.shape('disc', {size: 1});
    });
    t.throws(function () { lost.of({id: 'n1'}); }, /Node n1: stray was made but not tied to the port/);

    var shared = m.text('shared', {name: 'shared'});
    var reused = m.nodeMarks(function () {
      var port = m.shape('disc', {size: 1});
      m.pin(shared, port, 'bottom');
      return port;
    });
    t.throws(function () { reused.of({id: 'n2'}); }, /shared was made outside the look\(\) that lays it out, and a mark belongs to one node or link/);
    t.throws(function () { m.nodeMarks(function () { throw new Error('boom'); }).of({id: 'n3'}); }, /Node n3: boom/);
    t.end();
  });
});

test('marks: layers come before the order marks were made in, and around() keeps its outline under its content in a layer', function (t) {
  return compose.then(function (m) {
    var card = m.shape('box', {size: [10, 4], name: 'card'});
    var badge = m.around(m.shape('pill', {name: 'badge'}), m.text('3', {name: 'count'}), 0.3);
    m.pin(badge, card, 'top-right');
    // made last, drawn first: a shadow added to a look that was made already
    var shadow = m.shape('box', {size: [10, 4], color: '#0004', layer: -1, name: 'shadow'});
    m.pin(shadow, card, 'center', {offset: [0.3, -0.3]});
    var glow = m.shape('disc', {size: 1, layer: 1, name: 'glow'});
    m.pin(glow, card, 'bottom');
    var laid = m.layOut(card);
    t.same(laid.marks.map(function (mark) { return mark.name; }), ['shadow', 'badge', 'count', 'glow'], 'by layer, then as made');
    t.equal(laid.under, 1, 'the shadow is under the port');
    t.throws(function () { m.shape('disc', {layer: 'top'}); }, /layer is a finite number/);
    t.end();
  });
});

test('marks: texts of any size stand on one baseline, and a mark can be pinned to a baseline', function (t) {
  return compose.then(function (m) {
    var port = m.shape('box', {size: [10, 4]});
    var big = m.text('Big', {size: 3, name: 'big'});
    var small = m.text('small', {size: 1, name: 'small'});
    var icon = m.picture('i.svg', {size: 1, name: 'icon'});
    m.pin(m.stack('right', [big, small, icon], {gap: 0.5, align: 'baseline'}), port, 'top');
    var rule = m.shape('rect', {size: [3, 0.1], name: 'rule'});
    m.pin(rule, big, 'baseline', {anchor: 'top', offset: [0, -0.2]});
    var laid = m.layOut(port);
    var b = markOf(laid, 'big'), s = markOf(laid, 'small'), i = markOf(laid, 'icon'), r = markOf(laid, 'rule');
    near(t, s.baseline, b.baseline, 'the small text stands where the big one does');
    near(t, i.y - i.height / 2, b.baseline, 'a picture stands on it with its bottom');
    near(t, r.y + r.height / 2, b.baseline - 0.2, 'the rule hangs from it');
    t.ok(b.baseline < b.y, 'a baseline is under the middle of its text');
    t.same(m.textSize('Big', {size: 3}), [b.width, b.height], 'textSize() measures what text() makes');
    var style = {size: 3, color: '#123456', halo: false, layer: 1, minPixels: 4};
    t.same(m.textSize('Big', style), [b.width, b.height], 'with the same options as text(), paint and all');
    t.throws(function () { m.textSize('Big', {colour: 'red'}); }, /textSize\(\) has no option colour/);
    t.throws(function () { m.stack('down', [m.text('a')], {align: 'baseline'}); }, /only a row/);
    t.end();
  });
});

test('marks: a shape takes a stroke, a dash and a sweep; a text a halo and a size to fade at', function (t) {
  return compose.then(function (m) {
    var port = m.shape('disc', {size: 4, color: 0, stroke: {width: 0.4, dash: [1, 0.5]}, name: 'ring'});
    var gauge = m.shape('disc', {size: 6, color: '#0000', stroke: {width: 0.5, color: '#e42313'}, sweep: [0, 270], name: 'gauge'});
    m.pin(gauge, port, 'center');
    m.pin(m.text('42%', {halo: false, minPixels: 10, name: 'value'}), port, 'bottom');
    var laid = m.layOut(port);
    t.same(laid.port.stroke, {width: 0.4, color: null, dash: [1, 0.5]}, "the port's stroke, in the node's color");
    var g = markOf(laid, 'gauge');
    t.same(g.stroke, {width: 0.5, color: 0xe42313ff, dash: null});
    t.same(g.sweep, [0, 270]);
    t.equal(g.color, 0);
    var v = markOf(laid, 'value');
    t.equal(v.halo, false);
    t.same(v.minPixels, [10, 14], 'a number fades in up to 1.4 times it');
    t.throws(function () { m.shape('disc', {stroke: {color: 'red'}}); }, /needs a width/);
    t.throws(function () { m.shape('disc', {stroke: {width: 1, dash: [0, 1]}}); }, /on above 0/);
    t.throws(function () { m.shape('disc', {stroke: {width: 1, colour: 'red'}}); }, /stroke has no option colour/);
    t.throws(function () { m.shape('disc', {sweep: [90]}); }, /sweep is \[from, to\]/);
    t.throws(function () { m.layOut(m.shape('disc', {size: 1, sweep: [0, 90]})); }, /the port, which the view draws whole/);
    t.throws(function () { m.text('x', {halo: 'none'}); }, /halo is true or false/);
    t.end();
  });
});

test('marks: a chip fades with its text', function (t) {
  return compose.then(function (m) {
    var port = m.shape('disc', {size: 4});
    var words = m.text('late', {size: 2, name: 'words'});
    var chip = m.around(m.shape('pill', {color: '#f2a33a', name: 'chip', fadeWith: words}), words, [1, 0.5]);
    var stem = m.shape('rect', {size: [0.5, 2], name: 'stem', fadeWith: chip});
    var count = m.text('3', {size: 1, minPixels: 8, name: 'count'});
    m.pin(chip, port, 'top');
    m.pin(stem, chip, 'bottom');
    m.pin(m.around(m.shape('disc', {name: 'badge', fadeWith: count}), count, 0.5), port, 'right');
    var laid = m.layOut(port);
    var c = markOf(laid, 'chip');
    t.same(c.fadeWith, {type: 'text', minPixels: null, scale: c.width / 2}, "the chip fades as its text does, at its own size: the module's thresholds times its longer side over the font size");
    var s = markOf(laid, 'stem');
    t.same(s.fadeWith.type, 'text', 'a stem that fades with the chip fades with its text');
    t.ok(Math.abs(s.fadeWith.scale - 2 / 2) < 1e-9, 'scaled by its own longer side');
    t.same(markOf(laid, 'badge').fadeWith.minPixels, [8, 11.2], "a text's own minPixels are followed too");
    t.equal(markOf(laid, 'words').fadeWith, null, 'a text fades by itself');
    t.throws(function () { m.shape('rect', {size: 1, minPixels: 3, fadeWith: m.text('x')}); }, /has minPixels and fadeWith/);
    t.throws(function () { m.shape('rect', {size: 1, fadeWith: m.group(m.text('x'))}); }, /fades with a text, a shape or a picture/);
    t.throws(function () { m.shape('rect', {size: 1, fadeWith: 'words'}); }, /fadeWith is string words, not a mark/);
    t.end();
  });
});

test('marks: the font size most of the text has', function (t) {
  return compose.then(function (m) {
    var card = m.shape('rect', {size: [20, 6]});
    m.pin(m.text('public.orders', {size: 2, name: 'title'}), card, 'inside-top');
    m.pin(m.text('user_id uuid status', {size: 1, name: 'rows'}), card, 'center');
    m.pin(m.text('98.1k', {size: 0.5, name: 'badge'}), card, 'inside-right');
    m.pin(m.text('only up close, a long footnote', {size: 0.2, minPixels: 20, name: 'note'}), card, 'bottom');
    var laid = m.layOut(card);
    t.equal(m.mostTextSize([laid]), 1, "half of the characters are in texts this large or larger: the rows, not the badge's digits");
    t.equal(m.mostTextSize([m.layOut(m.shape('disc', {size: 2}))]), 0, 'none without texts');
    t.end();
  });
});

test('marks: a shape that nothing sizes is named', function (t) {
  return compose.then(function (m) {
    var port = m.shape('disc', {size: 2});
    m.pin(m.shape('box', {name: 'header'}), port, 'top');
    t.throws(function () { m.layOut(port); }, /header has no size: give it one, or put it around\(\) something/);
    t.end();
  });
});

test('marks: a size given to around() is the least, and what is pinned to the shape sees the size it grows to', function (t) {
  return compose.then(function (m) {
    var port = m.shape('box', {size: [10, 4]});
    var badge = m.around(m.shape('pill', {size: [3, 2], name: 'badge'}), m.text('12 moderate', {size: 1, name: 'count'}), [0.4, 0.2]);
    m.pin(badge, port, 'top-right');
    var dot = m.around(m.shape('disc', {size: 3, name: 'dot'}), m.text('7', {size: 1, name: 'seven'}));
    m.pin(dot, port, 'left');
    var tag = m.shape('box', {size: [0.5, 0.5], name: 'tag'});
    m.pin(tag, badge, 'right');
    var laid = m.layOut(port);
    var b = markOf(laid, 'badge'), count = markOf(laid, 'count');
    near(t, b.width, count.width + 0.8, 'the badge grows to hold its count');
    near(t, b.height, 2, 'and keeps the height it was given, which is more than its content needs');
    near(t, markOf(laid, 'tag').x - markOf(laid, 'tag').width / 2, b.x + b.width / 2, 'a mark pinned to it sees its final size');
    t.equal(markOf(laid, 'dot').width, 3, 'a disc keeps a size larger than its content');
    t.end();
  });
});

test('marks: errors name the relation, a size not known yet, and two relations of one name', function (t) {
  return compose.then(function (m) {
    var port = m.shape('disc', {size: 2});
    t.throws(function () { m.pin(m.text('x'), undefined); }, /pin\(\)'s target is undefined, not a mark/);
    t.throws(function () { m.stack('down', [m.text('a'), null]); }, /stack\(\)'s mark 2 is null, not a mark/);
    t.throws(function () { m.around(m.shape('pill'), 'label'); }, /around\(\)'s content is string label, not a mark/);
    var chip = m.around(m.shape('pill', {name: 'chip'}), m.text('3/5'));
    t.throws(function () { return chip.size[0]; }, /chip is sized by around\(chip, text "3\/5"\), which runs when the node is laid out: measure its content with textSize\(\)/);
    t.same(m.text('ab', {size: 2}).size, m.textSize('ab', {size: 2}), "a text's size is known when it is made");
    t.same(port.size, [2, 2]);
    var word = m.text('x');
    m.around(m.shape('box', {name: 'box'}), word);
    t.throws(function () { m.around(m.shape('box', {name: 'box'}), word); }, /set by two relations, both around\(box, text "x"\).*Give the marks names/);
    t.end();
  });
});

test('marks: shapes that links end at, by their end name, and several of one name', function (t) {
  return compose.then(function (m) {
    var marks = m.nodeMarks(function (node) {
      if (node.data.plain) return m.shape('disc', {size: 2});
      var row = m.shape('rect', {size: [10, 2], name: 'row'});
      m.pin(m.shape('disc', {size: 1, end: 'id', name: 'left'}), row, 'left', {gap: -0.5});
      m.pin(m.shape('disc', {size: 1, end: 'id', name: 'right'}), row, 'right', {gap: -0.5});
      m.pin(m.shape('box', {size: [2, 1], corner: 0.25, end: 'out', name: 'tab'}), row, 'bottom');
      return row;
    });
    var node = {id: 't', data: {}};
    var ids = marks.end(node, 'id');
    t.same(ids.map(function (end) { return [end.name, end.x, end.y, end.width, end.height, end.kind]; }),
      [['left', -5, 0, 1, 1, 'disc'], ['right', 5, 0, 1, 1, 'disc']], 'both shapes of the name, from the middle of the port');
    var tab = marks.end(node, 'out')[0];
    t.same([tab.x, tab.y, tab.radius], [0, -1.5, 0.25], 'under the row (y points up), and a box has its corner radius');
    t.same(ids.map(function (end) { return end.facing; }), [[-1, 0], [1, 0]], 'an end faces out of the side of the port it is on');
    t.same(tab.facing, [0, -1], 'one under it faces down');
    t.same(m.facingOf(0, 0, 5, 1), [0, 0], 'one in the middle faces no way');
    t.same(m.facingOf(4, 0.9, 5, 1), [0, 1], 'one near a corner faces out of the side it is nearer');
    t.throws(function () { marks.end(node, 'name'); }, /Node t has no end name. Its ends: id, out/, 'a name it does not have lists those it has');
    t.throws(function () { marks.end({id: 'p', data: {plain: true}}, 'id'); }, /Node p has no end id. None of its shapes has an end name \(shape\(kind, \{end: name\}\)\)/);
    t.throws(function () { m.shape('disc', {end: 3}); }, /end is the name links know this shape by, a string, not 3/);
    t.equal(m.shape('disc', {end: null}).end, null, 'null: not an end');
    t.end();
  });
});

test('marks: marks on links are laid out from the middle of the mark given, and say where they go', function (t) {
  return compose.then(function (m) {
    var link = {fromId: 'a', toId: 'b', data: {label: 'owns'}};
    var calls = 0;
    var links = m.linkMarks(function (l) {
      calls += 1;
      var label = m.around(m.shape('box', {color: '#fff', name: 'box'}), m.text(l.data.label, {size: 1, name: 'label'}), 0.5);
      var badge = m.shape('disc', {size: 1, name: 'badge'});
      m.pin(badge, label, 'right', {gap: 0.2});
      return [label, {mark: m.text('N', {name: 'n'}), at: 0, offset: [1, 0.8], turn: 'readable'}];
    });
    var placed = links.of(link);
    t.equal(placed.length, 2);
    t.same([placed[0].at, placed[0].offset, placed[0].turn], [0.5, [0, 0], false], 'a mark alone: in the middle, level');
    t.same(placed[0].marks.map(function (mark) { return mark.name; }), ['box', 'label', 'badge'], 'the mark given is drawn as the others are, in the order they were made');
    t.equal(placed[0].marks[0].x, 0, "from the given mark's middle");
    t.equal(placed[0].marks[0].y, 0);
    t.ok(placed[0].marks[2].x > placed[0].marks[0].width / 2, 'the badge to its right');
    t.same([placed[1].at, placed[1].offset, placed[1].turn], [0, [1, 0.8], 'readable']);
    t.same([placed[0].clear, placed[0].side, placed[0].straight], [false, 'left', false], 'offsets from the middle, across to the left, on the path');
    var placedOther = m.linkMarks(function () {
      return {mark: m.text('Yes', {name: 'yes'}), at: 0, offset: [2, 0.4], clear: true, side: 'up', straight: true};
    }).of(link)[0];
    t.same([placedOther.clear, placedOther.side, placedOther.straight], [true, 'up', true], 'or from its edge, up, on the line between the nodes');
    t.equal(placedOther.room.length, 4, 'the box the shaders clear the gap by');
    links.of(link);
    t.equal(calls, 1, 'laid out once per link');
    links.refresh(link);
    links.of(link);
    t.equal(calls, 2, 'and again after refresh()');

    var grouped = m.linkMarks(function () {
      var a = m.shape('rect', {size: [2, 1], name: 'a'});
      var b = m.shape('rect', {size: [2, 1], name: 'b'});
      m.stack('right', [a, b]);
      return m.group(a, b);
    }).of(link)[0];
    t.same(grouped.marks.map(function (mark) { return mark.x; }), [-1, 1], "a group's marks from the middle of the box around them");
    t.same(grouped.room, [-2, -0.5, 2, 0.5]);

    t.same(m.linkMarks(function () { return null; }).of(link), [], 'no marks on a link');
    t.throws(function () { m.linkMarks(function () { return {mark: m.text('x'), at: 2}; }).of(link); }, /Link a → b: What the link look gave: at is a share of the link, from 0 \(its from node\) to 1/);
    t.throws(function () { m.linkMarks(function () { return {mark: m.text('x'), turn: 'up'}; }).of(link); }, /turn is false, true or 'readable'/);
    t.throws(function () { m.linkMarks(function () { return {mark: m.text('x'), offset: 1}; }).of(link); }, /offset is \[along, across\]/);
    t.throws(function () { m.linkMarks(function () { return {mark: m.text('x'), size: 1}; }).of(link); }, /has no option size. Its options: mark, at, offset, turn, clear, side, straight/);
    t.throws(function () { m.linkMarks(function () { return [m.text('x'), 5]; }).of(link); }, /The link look's item 2 is number 5: a mark, or \{mark, at, offset, turn, clear, side, straight\}/);
    t.throws(function () { m.linkMarks(function () { return {mark: m.text('x'), clear: 1}; }).of(link); }, /clear is true \(the offset is a gap from the mark's edge\) or false/);
    t.throws(function () { m.linkMarks(function () { return {mark: m.text('x'), side: 'right'}; }).of(link); }, /side is 'left' \(of the way the link runs\) or 'up'/);
    t.throws(function () { m.linkMarks(function () { return {mark: m.text('x'), straight: 'yes'}; }).of(link); }, /straight is true \(on the straight line between the link's nodes\) or false/);
    t.throws(function () { m.linkMarks(function () { m.text('lost', {name: 'lost'}); return m.text('kept'); }).of(link); }, /lost was made but not given/);
    t.throws(function () { m.linkMarks(function () { return m.shape('disc', {size: 1, end: 'x'}); }).of(link); }, /is on a link: an end name is for the shapes of a node/);
    t.throws(function () { m.linkMarks(5); }, /linkMarks\(\) needs a function look\(link\)/);
    t.end();
  });
});

test("marks: a port's stroke goes over the marks inside the port and under a badge on its border", function (t) {
  return compose.then(function (m) {
    var card = m.shape('box', {size: [12, 6], stroke: {width: 0.2}, name: 'card'});
    var header = m.shape('rect', {size: [12, 2], color: '#226', name: 'header'});
    m.pin(header, card, 'inside-top');
    var badge = m.shape('disc', {size: 1.5, color: '#e42313', name: 'badge'});
    m.pin(badge, card, 'top-right');
    var title = m.text('Orders', {name: 'title'});
    m.pin(title, header, 'center');
    var below = m.text('caption', {name: 'below'});
    m.pin(below, card, 'bottom', {gap: 0.5});
    var laid = m.layOut(card);
    t.same(laid.marks.map(function (mark) { return mark.name; }), ['header', 'title', 'badge', 'below'], 'inside first, then what crosses or lies outside');
    t.equal(laid.framed, 2, 'the stroke goes after the header and its title');
    var ring = m.shape('disc', {size: 6, stroke: {width: 0.3}});
    var rim = m.shape('disc', {size: 1.2, color: '#0a0', name: 'rim'});
    m.pin(rim, ring, 'top-right');
    var inner = m.shape('disc', {size: 1.2, color: '#0a0', name: 'inner'});
    m.pin(inner, ring, 'center');
    var round = m.layOut(ring);
    t.same(round.marks.map(function (mark) { return mark.name; }), ['inner', 'rim'], "a badge on a disc's rim is not inside it, though its box is");
    t.equal(round.framed, 1);
    var plain = m.shape('box', {size: [4, 2]});
    m.pin(m.shape('disc', {size: 1, name: 'b'}), plain, 'top-right');
    m.pin(m.shape('rect', {size: [4, 1], name: 'h'}), plain, 'inside-top');
    t.same(m.layOut(plain).marks.map(function (mark) { return mark.name; }), ['b', 'h'], 'without a stroke the order is the order they were made in');
    t.end();
  });
});
