var test = require('tap').test;

// How far the camera may go from the drawing (modules/view/limits.js)
var limits = import('../modules/view/limits.js');

var FOV = Math.PI / 4;
// Pixels a unit of the scene takes 100 away, on a canvas 600 high
var SCALE = 300 / Math.tan(FOV / 2) / 100;

// A camera `r` above (x, y) on the plane, looking straight down at an 800 x 600 canvas
function above(x, y, r) {
  return {center: [x, y, 0], r: r, right: [1, 0, 0], up: [0, 1, 0], back: [0, 0, 1], width: 800, height: 600, fov: FOV};
}

var FULL = {x: 0, y: 0, width: 800, height: 600};

function near(t, found, wanted, message) {
  t.ok(Math.abs(found - wanted) < 1e-6, message + ' (' + found + ' for ' + wanted + ')');
}

test('where the drawing shows', function (t) {
  return limits.then(function (m) {
    var shown = m.drawingOnScreen(above(0, 0, 100), {box: [-10, -5, 0, 10, 5, 0], smallest: 1});
    near(t, shown.width, 20 * SCALE, 'as wide as its box, in pixels');
    near(t, shown.height, 10 * SCALE, 'and as high');
    near(t, shown.x + shown.width / 2, 400, 'in the middle of the canvas');
    near(t, shown.y + shown.height / 2, 300, 'up and down too');
    near(t, shown.smallest, SCALE, 'the smallest node, in pixels');
    near(t, shown.depth, 100, 'its middle is as far as the camera is from the plane');

    var aside = m.drawingOnScreen(above(-10, 0, 100), {box: [-10, -5, 0, 10, 5, 0], smallest: 1});
    near(t, aside.x + aside.width / 2, 400 + 10 * SCALE, 'a camera to the left sees it to the right');
    var higher = m.drawingOnScreen(above(0, -10, 100), {box: [-10, -5, 0, 10, 5, 0], smallest: 1});
    near(t, higher.y + higher.height / 2, 300 - 10 * SCALE, 'a camera below sees it higher up');

    var ball = m.drawingOnScreen(above(0, 0, 100), {box: [-3, -4, 0, 3, 4, 0], round: true, smallest: 1});
    near(t, ball.width, 10 * SCALE, 'a drawing with depth is the ball around its box');
    near(t, ball.height, ball.width, 'which is round');

    t.equal(m.drawingOnScreen(above(0, 0, 100), {box: [-10, -10, 50, 10, 10, 150], smallest: 1}), null, 'part of it behind the camera: no answer');
    var inside = m.drawingOnScreen(above(0, 0, 100), {box: [-80, -80, -80, 80, 80, 80], round: true, smallest: 1});
    t.ok(inside.inside, 'a camera inside the ball is all inside the drawing');
    near(t, inside.smallest, SCALE, 'and still knows how large the smallest node shows');
    t.same(m.outOfReach(inside, FULL), [0, 0], 'the drawing is all around it: in reach');
    var around = m.zoomRoom(inside, FULL);
    t.ok(around.farther === Infinity && Math.abs(around.closer - 800 / SCALE) < 1e-9, 'it may move out, and in until the smallest node fills what shows');
    t.equal(m.drawingOnScreen(above(0, 0, 100), {box: [0, 0, 0, 0, 0, 0], smallest: 0}).smallest, 0, 'nodes without a size show no smallest');
  });
});

test('how far the picture may still grow and shrink', function (t) {
  return limits.then(function (m) {
    var room = m.zoomRoom({x: 0, y: 0, width: 800, height: 400, smallest: 8}, FULL);
    near(t, room.farther, 2, 'a drawing that fills what shows may shrink to half');
    near(t, room.closer, 100, 'and grow until the smallest node is as large as what shows');

    room = m.zoomRoom({x: 0, y: 0, width: 1600, height: 1200, smallest: 8}, FULL);
    near(t, room.farther, 4, 'one twice as large as what shows may shrink four times');

    room = m.zoomRoom({x: 0, y: 0, width: 200, height: 150, smallest: 900}, FULL);
    t.equal(room.farther, 1, 'one at a quarter of the size stays as it is: the limit is passed');
    t.equal(room.closer, 1, 'and a node larger than what shows stays as large');

    room = m.zoomRoom({x: 0, y: 0, width: 400, height: 300, smallest: 8}, FULL);
    t.equal(room.farther, 1, 'one at half the size of the canvas may not shrink');
    room = m.zoomRoom({x: 0, y: 0, width: 400, height: 300, smallest: 8}, {x: 0, y: 0, width: 400, height: 300});
    near(t, room.farther, 2, 'unless half the canvas is all that shows: what shows is the free part');

    room = m.zoomRoom({x: 0, y: 0, width: 0, height: 0, smallest: 0}, FULL);
    t.ok(room.farther === Infinity && room.closer === Infinity, 'a drawing of no size has no limits');
  });
});

test('how far the drawing is out of reach', function (t) {
  return limits.then(function (m) {
    t.same(m.outOfReach({x: 300, y: 250, width: 200, height: 100}, FULL), [0, 0], 'in the middle: in reach');
    t.same(m.outOfReach({x: 750, y: 250, width: 200, height: 100}, FULL), [50, 0], 'a small drawing is in reach while its middle shows');
    t.same(m.outOfReach({x: -200, y: -150, width: 200, height: 100}, FULL), [-100, -100], 'off the top left corner');
    t.same(m.outOfReach({x: -500, y: 0, width: 2000, height: 600}, FULL), [0, 0], 'a large drawing is in reach while it covers the middle of what shows');
    t.same(m.outOfReach({x: 500, y: 0, width: 2000, height: 600}, FULL), [100, 0], 'and out once its middle is too far');
    t.same(m.outOfReach({x: 300, y: 250, width: 200, height: 100}, {x: 0, y: 0, width: 400, height: 600}), [0, 0],
      'measured against the free part of the canvas');
    t.same(m.outOfReach({x: 500, y: 250, width: 200, height: 100}, {x: 0, y: 0, width: 400, height: 600}), [200, 0],
      'which is smaller than the canvas');
  });
});

test('a move takes the drawing no farther out than it was', function (t) {
  return limits.then(function (m) {
    t.same(m.pullBack([100, 0], [0, 0]), [100, 0], 'a move out of reach is taken back');
    t.same(m.pullBack([100, -20], [40, 0]), [60, -20], 'as far as it went past where it was');
    t.same(m.pullBack([100, 0], [150, 0]), [0, 0], 'a move back toward the drawing is not');
    t.same(m.pullBack([-50, 0], [30, 0]), [-50, 0], 'one that crosses to the other side is taken back to the limit there');
    t.same(m.pullBack([0, 0], [80, 80]), [0, 0], 'in reach: nothing to take back');
  });
});
