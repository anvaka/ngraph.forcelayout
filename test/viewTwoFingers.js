var test = require('tap').test;

// What two fingers on the view mean (modules/view/twoFingers.js): no camera and no page
var twoFingers = import('../modules/view/twoFingers.js');

var OPTIONS = {rotateArc: 16, tiltSpeed: 0.4};
var ALL = {turn: true, tilt: true}, FLAT = {turn: false, tilt: false};

// Moves both fingers in `steps` equal moves and adds up what the view does
function run(touch, from, to, steps, can) {
  var sum = {panX: 0, panY: 0, zoom: 1, turn: 0, tilt: 0};
  for (var i = 1; i <= steps; i++) {
    var k = i / steps;
    var step = touch.move(
      from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k,
      from[2] + (to[2] - from[2]) * k, from[3] + (to[3] - from[3]) * k, can || ALL);
    sum.panX += step.panX;
    sum.panY += step.panY;
    sum.zoom /= 1 - step.zoom;
    sum.turn += step.turn;
    sum.tilt += step.tilt;
    sum.last = step;
  }
  return sum;
}

function near(t, found, wanted, message, within) {
  t.ok(Math.abs(found - wanted) < (within || 1e-6), message + ' (' + found + ' for ' + wanted + ')');
}

test('two fingers pinch and pan from their first move', function (t) {
  return twoFingers.then(function (m) {
    var start = [100, 300, 200, 300];
    var touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var pinch = run(touch, start, [50, 300, 250, 300], 10);
    near(t, pinch.zoom, 2, 'fingers twice as far apart show the view twice as large');
    near(t, pinch.panX, 0, 'and it stays where it is');
    t.equal(pinch.tilt, 0);
    t.equal(pinch.turn, 0);
    t.notOk(touch.tilts() || touch.turns(), 'a pinch is neither a tilt nor a turn');
    near(t, pinch.last.cx, 150, 'the zoom is about the fingers\' centre');

    touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var pan = run(touch, start, [160, 310, 260, 310], 10);
    near(t, pan.panX, 60, 'fingers that go sideways pan');
    near(t, pan.panY, 10);
    near(t, pan.zoom, 1, 'and do not zoom');
    t.notOk(touch.tilts(), 'a move sideways is no tilt');
    t.end();
  });
});

test('two fingers that go up or down together tilt', function (t) {
  return twoFingers.then(function (m) {
    var touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var up = run(touch, [100, 300, 200, 300], [102, 200, 203, 198], 50);
    t.ok(touch.tilts(), 'both went up');
    near(t, up.panX, 0, 'the pan they made on the way is taken back', 1e-9);
    near(t, up.panY, 0, 'up and down too', 1e-9);
    near(t, up.zoom, 1, 'nothing zooms while they tilt', 0.03);
    // 101 pixels, less the first moves in which the tilt was found
    t.ok(up.tilt > 0.55 && up.tilt < 101 * 0.4 * Math.PI / 180 + 1e-9, 'fingers that go up tip the view over, 0.4 degrees a pixel (' + up.tilt + ')');
    var back = run(touch, [102, 200, 203, 198], [102, 250, 203, 248], 10);
    near(t, back.tilt, -50 * 0.4 * Math.PI / 180, 'and fingers that come down stand it up again');
    var aside = run(touch, [102, 250, 203, 248], [150, 250, 251, 248], 10);
    t.equal(aside.panX, 0, 'once they tilt they do not pan');
    t.equal(aside.tilt, 0);

    // One above the other tilts as well: what matters is that they go the same way
    touch = m.createTwoFingers(OPTIONS, 150, 200, 150, 320);
    run(touch, [150, 200, 150, 320], [150, 170, 150, 290], 6);
    t.ok(touch.tilts(), 'fingers one above the other');

    // The tilt starts after TILT_START pixels each, not before
    touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    run(touch, [100, 300, 200, 300], [100, 300 - m.TILT_START + 1, 200, 300 - m.TILT_START + 1], 3);
    t.notOk(touch.tilts(), 'not before both went far enough');
    run(touch, [100, 300 - m.TILT_START + 1, 200, 300 - m.TILT_START + 1], [100, 288, 200, 288], 1);
    t.ok(touch.tilts(), 'then it does');
    t.end();
  });
});

test('what is not a tilt', function (t) {
  return twoFingers.then(function (m) {
    var start = [100, 300, 200, 300];
    var touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    run(touch, start, [100, 260, 200, 260], 8, FLAT);
    t.notOk(touch.tilts(), 'a view that does not turn (2D) pans up and down');
    near(t, run(m.createTwoFingers(OPTIONS, 100, 300, 200, 300), start, [100, 260, 200, 260], 8, FLAT).panY, -40, 'by as much as the fingers went');

    touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    run(touch, start, [140, 260, 240, 260], 8);
    t.notOk(touch.tilts(), 'a move that is as much sideways as up');

    touch = m.createTwoFingers(OPTIONS, 150, 200, 150, 320);
    run(touch, [150, 200, 150, 320], [150, 160, 150, 360], 8);
    t.notOk(touch.tilts(), 'fingers that go opposite ways pinch');

    touch = m.createTwoFingers(OPTIONS, 150, 200, 150, 320);
    run(touch, [150, 200, 150, 320], [150, 188, 150, 250], 8);
    t.notOk(touch.tilts(), 'one finger that goes much farther than the other pinches');

    touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    run(touch, start, [100, 300, 200, 240], 8);
    t.notOk(touch.tilts(), 'one finger alone');
    t.end();
  });
});

test('a twist turns, and a touch may turn and tilt', function (t) {
  return twoFingers.then(function (m) {
    // Fingers 100 pixels apart: 16 pixels of arc are 0.32 radians
    var touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var angle = 0, turn = 0, firstAt = null;
    for (var i = 1; i <= 60; i++) {
      angle = i * 0.01;
      var step = touch.move(150 - 50 * Math.cos(angle), 300 - 50 * Math.sin(angle), 150 + 50 * Math.cos(angle), 300 + 50 * Math.sin(angle), ALL);
      if (step.turn && firstAt === null) firstAt = angle;
      turn += step.turn;
    }
    t.ok(touch.turns(), 'the fingers twisted');
    near(t, firstAt, 0.33, 'after 16 pixels of arc', 0.011);
    near(t, turn, 0.6 - 0.32, 'then the view turns as the fingers do', 0.011);
    t.notOk(touch.tilts(), 'a twist is no tilt');

    // ...and from where the twist left them, both go up: the same touch tilts
    var ax = 150 - 50 * Math.cos(angle), ay = 300 - 50 * Math.sin(angle), bx = 150 + 50 * Math.cos(angle), by = 300 + 50 * Math.sin(angle);
    var up = run(touch, [ax, ay, bx, by], [ax, ay - 60, bx, by - 60], 12);
    t.ok(touch.tilts(), 'fingers that twisted may tilt, without leaving the screen');
    t.ok(up.tilt > 0.2, 'and the view tips over (' + up.tilt + ')');
    var both = run(touch, [ax, ay - 60, bx, by - 60], [ax + 10, ay - 90, bx - 10, by - 70], 10);
    t.ok(both.turn !== 0 && both.tilt > 0, 'while they tilt, a twist still turns');

    // A view that tilts but may not be twisted
    touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var held = run(touch, [100, 300, 200, 300], [110, 250, 190, 350], 20, {turn: false, tilt: true});
    t.equal(held.turn, 0, 'no turn where the view does not allow it');
    t.notOk(touch.turns());

    // A pinch twists a little: under the arc it does not turn
    touch = m.createTwoFingers(OPTIONS, 100, 300, 200, 300);
    var pinch = run(touch, [100, 300, 200, 300], [60, 295, 240, 305], 10);
    t.equal(pinch.turn, 0, 'the little that a pinch twists turns nothing');
    t.ok(pinch.zoom > 1.7, 'it zooms');

    // After a pinch a tilt may begin
    var then = run(touch, [60, 295, 240, 305], [60, 255, 240, 265], 8);
    t.ok(touch.tilts(), 'a tilt after a pinch, in one touch');
    t.ok(then.tilt > 0);
    t.end();
  });
});
