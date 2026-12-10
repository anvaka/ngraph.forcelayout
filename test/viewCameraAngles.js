var test = require('tap').test;

// The camera's angles read from where it is (modules/view/cameraAngles.js): no camera and no page
var cameraAngles = import('../modules/view/cameraAngles.js');

function cross(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

function unit(v) {
  var length = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / length, v[1] / length, v[2] / length];
}

function spherical(r, theta, phi) {
  return [r * Math.sin(theta) * Math.cos(phi), r * Math.sin(theta) * Math.sin(phi), r * Math.cos(theta)];
}

// The view as w-gl's map controls leave it for a camera `r` away from `center` at these angles:
// the position on a sphere, and the matrix of a camera that looks at the centre with its up
// along the sphere (the first column is the camera's right-hand side)
function viewAt(center, r, theta, phi) {
  var offset = spherical(r, theta, phi);
  var position = [center[0] + offset[0], center[1] + offset[1], center[2] + offset[2]];
  var upR = Math.hypot(r, 1);
  var upEnd = spherical(upR, theta - Math.acos(r / upR), phi);
  var up = [upEnd[0] - offset[0], upEnd[1] - offset[1], upEnd[2] - offset[2]];
  var back = unit(offset);
  var right = unit(cross(up, back));
  var top = cross(back, right);
  return {
    position: position,
    center: center,
    cameraWorld: [right[0], right[1], right[2], 0, top[0], top[1], top[2], 0, back[0], back[1], back[2], 0, position[0], position[1], position[2], 1]
  };
}

function near(t, found, wanted, message) {
  t.ok(Math.abs(found - wanted) < 1e-9, message + ' (' + found + ' for ' + wanted + ')');
}

test('cameraAngles reads the tilt and the turn of the camera', function (t) {
  return cameraAngles.then(function (m) {
    var cases = [[0.6, 0.5], [1.2, -2.5], [Math.PI / 2, 3], [2.4, -0.3], [0.01, 1.1]];
    cases.forEach(function (c) {
      var found = m.cameraAngles(viewAt([3, -4, 7], 50, c[0], c[1]));
      near(t, found.theta, c[0], 'tilt ' + c[0]);
      near(t, found.phi, c[1], 'turn ' + c[1] + ' at tilt ' + c[0]);
    });
    t.end();
  });
});

test('cameraAngles reads the turn from straight above, where the position has none', function (t) {
  return cameraAngles.then(function (m) {
    [-Math.PI / 2, 0, 0.7, 2.9, -3].forEach(function (phi) {
      var found = m.cameraAngles(viewAt([0, 0, 0], 100, 0, phi));
      near(t, found.theta, 0, 'no tilt');
      near(t, found.phi, phi, 'turn ' + phi);
    });
    // the view of a 2D drawing as it starts: x to the right, y up
    var level = viewAt([0, 0, 0], 100, 0, -Math.PI / 2);
    near(t, level.cameraWorld[0], 1, 'the right-hand side of a level view is +x');
    near(t, level.cameraWorld[5], 1, 'and its top is +y');
    t.end();
  });
});

test('turnTo goes back the short way round', function (t) {
  return cameraAngles.then(function (m) {
    var back = m.turnTo({theta: 0.9, phi: 0.3}, {theta: 0, phi: -0.2});
    near(t, back.theta, -0.9, 'the tilt is taken back');
    near(t, back.phi, -0.5, 'and the turn');
    near(t, m.turnTo({theta: 0, phi: 3}, {theta: 0, phi: -3}).phi, 2 * Math.PI - 6, 'across the seam of the turn, not all the way round');
    near(t, m.turnTo({theta: 0, phi: -3}, {theta: 0, phi: 3}).phi, 6 - 2 * Math.PI, 'and the other way');
    near(t, m.turnTo({theta: 0.2, phi: 1}, {theta: 0.2, phi: 1}).phi, 0, 'nothing to turn');
    // the angles add up: a camera turned by what turnTo says reads as `then`
    var now = {theta: 1.1, phi: 2.8}, then = {theta: 0, phi: -2.9};
    var turn = m.turnTo(now, then);
    var after = m.cameraAngles(viewAt([0, 0, 0], 10, now.theta + turn.theta, now.phi + turn.phi));
    near(t, after.theta, then.theta, 'turned to the tilt');
    near(t, after.phi, then.phi, 'turned to the turn');
    t.end();
  });
});

test('onPlane finds the point of the drawing in the middle of the view', function (t) {
  return cameraAngles.then(function (m) {
    // straight above a pivot that hangs 20 over the plane: the plane is 1.25 times farther
    var above = m.onPlane([5, 6, 100], [5, 6, 20]);
    t.same([above.x, above.y], [5, 6], 'straight under the camera');
    near(t, above.scale, 1.25, 'farther than the pivot');
    // a pivot under the plane: the plane is nearer
    var under = m.onPlane([0, 0, 100], [0, 0, -100]);
    near(t, under.scale, 0.5, 'nearer than the pivot');
    // a leaning camera: the point lies on the line from the camera through the pivot
    var lean = m.onPlane([0, -30, 40], [0, -15, 20]);
    t.same([lean.x, lean.y], [0, 0], 'where the line of sight meets the plane');
    near(t, lean.scale, 2, 'twice as far');
    near(t, m.onPlane([1, 2, 50], [3, 4, 0]).scale, 1, 'a pivot on the plane stays');
    t.equal(m.onPlane([0, 0, 10], [0, 5, 10]), null, 'a camera that looks along the plane sees no point of it');
    t.equal(m.onPlane([0, 0, 10], [0, 0, 20]), null, 'nor one that looks away from it');
    t.end();
  });
});
