var test = require('tap').test;

// What two fingers on the view mean (modules/view/twoFingers.js): no camera and no page
var twoFingers = import('../modules/view/twoFingers.js');

var OPTIONS = {rotateArc: 25};

// Moves both fingers in `steps` equal moves and adds up what the view does
function run(touch, from, to, steps, canTurn) {
  var sum = {panX: 0, panY: 0, zoom: 1, turn: 0};
  for (var i = 1; i <= steps; i++) {
    var k = i / steps;
    var step = touch.move(
      from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k,
      from[2] + (to[2] - from[2]) * k, from[3] + (to[3] - from[3]) * k, canTurn !== false);
    sum.panX += step.panX;
    sum.panY += step.panY;
    sum.zoom /= 1 - step.zoom;
    sum.turn += step.turn;
    sum.last = step;
  }
  return sum;
}

function near(t, found, wanted, message, within) {
  t.ok(Math.abs(found - wanted) < (within || 1e-6), message + ' (' + found + ' for ' + wanted + ')');
}

test('two fingers pan from their first move', function (t) {
  return twoFingers.then(function (m) {
    var touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var first = touch.move(103, 301, 203, 301, true);
    t.same([first.panX, first.panY], [3, 1], 'the first move pans already');
    var pan = run(touch, [103, 301, 203, 301], [160, 240, 260, 240], 10);
    near(t, pan.panX + 3, 60, 'the view goes as far as the fingers, sideways');
    near(t, pan.panY + 1, -60, 'and up');
    t.equal(pan.zoom, 1, 'fingers that keep their distance do not zoom');
    t.equal(pan.turn, 0, 'and do not turn');
    t.notOk(touch.zooms() || touch.turns());
    near(t, pan.last.cx, 210, 'the centre is between the fingers');
    near(t, pan.last.cy, 240, 'up and down too');
    t.end();
  });
});

test('two fingers zoom once they clearly pinch', function (t) {
  return twoFingers.then(function (m) {
    // 100 pixels apart: a tenth of a doubling is 7.2 pixels
    var edge = 100 * (Math.pow(2, m.ZOOM_START) - 1);
    var touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var little = run(touch, [100, 300, 200, 300], [98, 300, 202, 300], 4);
    t.equal(little.zoom, 1, 'fingers that drift 4 pixels apart while they carry the view do not zoom it');
    t.notOk(touch.zooms());
    var more = run(touch, [98, 300, 202, 300], [50, 300, 250, 300], 48);
    t.ok(touch.zooms(), 'fingers that spread do');
    // what they spread before the zoom began is left out: nothing jumps
    t.ok(more.zoom < 2 && more.zoom > 200 / (100 + edge + 2), 'from where the zoom began (' + more.zoom + ')');
    var on = run(touch, [50, 300, 250, 300], [0, 300, 300, 300], 10);
    near(t, on.zoom, 1.5, 'then the view grows exactly as the fingers spread');
    near(t, on.panX, 0, 'and stays where it is');

    touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var closing = run(touch, [100, 300, 200, 300], [125, 300, 175, 300], 25);
    t.ok(touch.zooms(), 'fingers that close zoom out');
    t.ok(closing.zoom < 0.56 && closing.zoom >= 0.5, 'by about as much as they closed (' + closing.zoom + ')');
    t.end();
  });
});

test('two fingers twist the view once they clearly twist', function (t) {
  return twoFingers.then(function (m) {
    // Fingers 100 pixels apart: 25 pixels of arc are half a radian
    var touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var angle = 0, turn = 0, firstAt = null;
    for (var i = 1; i <= 80; i++) {
      angle = i * 0.01;
      var step = touch.move(150 - 50 * Math.cos(angle), 300 - 50 * Math.sin(angle), 150 + 50 * Math.cos(angle), 300 + 50 * Math.sin(angle), true);
      if (step.turn && firstAt === null) firstAt = angle;
      turn += step.turn;
    }
    t.ok(touch.turns(), 'the fingers twisted');
    near(t, firstAt, 0.52, 'after 25 pixels of arc', 0.011);
    near(t, turn, 0.8 - 0.51, 'then the view turns as the fingers do, clockwise for a clockwise twist', 0.011);
    t.notOk(touch.zooms(), 'a twist is no pinch');

    // The other way round
    touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var back = 0;
    for (var j = 1; j <= 80; j++) {
      var a = -j * 0.01;
      back += touch.move(150 - 50 * Math.cos(a), 300 - 50 * Math.sin(a), 150 + 50 * Math.cos(a), 300 + 50 * Math.sin(a), true).turn;
    }
    near(t, back, -(0.8 - 0.51), 'a twist the other way turns the other way', 0.011);

    // A pinch twists a little: the view stays level
    touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var pinch = run(touch, [100, 300, 200, 300], [60, 292, 240, 308], 20);
    t.equal(pinch.turn, 0, 'the little twist of a pinch does not turn the view');
    t.notOk(touch.turns());

    // A view that may not turn
    touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var held = run(touch, [100, 300, 200, 300], [150, 250, 150, 350], 20, false);
    t.equal(held.turn, 0, 'no turn where the view does not allow it');
    t.notOk(touch.turns());
    t.end();
  });
});

test('one touch may pan, zoom and twist', function (t) {
  return twoFingers.then(function (m) {
    var touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    // the fingers go 80 to the right, spread to twice their distance and turn a quarter
    var sum = {panX: 0, zoom: 1, turn: 0};
    for (var i = 1; i <= 100; i++) {
      var k = i / 100, angle = k * Math.PI / 2, half = 50 * (1 + k), cx = 150 + 80 * k;
      var step = touch.move(cx - half * Math.cos(angle), 300 - half * Math.sin(angle), cx + half * Math.cos(angle), 300 + half * Math.sin(angle), true);
      sum.panX += step.panX;
      sum.zoom /= 1 - step.zoom;
      sum.turn += step.turn;
    }
    t.ok(touch.zooms() && touch.turns(), 'all at once');
    near(t, sum.panX, 80, 'it pans as far as the centre went');
    t.ok(sum.zoom > 1.8 && sum.zoom < 2, 'zooms by what they spread after the zoom began (' + sum.zoom + ')');
    t.ok(sum.turn > 1.1 && sum.turn < Math.PI / 2, 'and turns by what they twisted after the twist began (' + sum.turn + ')');
    t.end();
  });
});
