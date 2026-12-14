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
