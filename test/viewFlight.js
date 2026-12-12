var test = require('tap').test;

// The camera's way between two places (modules/view/flight.js): no camera and no page
var flight = import('../modules/view/flight.js');

function near(t, found, wanted, message, within) {
  t.ok(Math.abs(found - wanted) < (within || 1e-6), message + ' (' + found + ' for ' + wanted + ')');
}

// The widest view on the way, and whether the share of the way only grows
function walk(way, steps) {
  var widest = 0, last = 0, grows = true;
  for (var i = 0; i <= steps; i++) {
    var at = way.at(i / steps);
    widest = Math.max(widest, at.width);
    if (at.share < last - 1e-12) grows = false;
    last = at.share;
  }
  return {widest: widest, grows: grows};
}

test('a flight starts and ends where it was asked to', function (t) {
  return flight.then(function (m) {
    [[0, 100, 100], [0, 100, 5], [3, 100, 100], [250, 100, 100], [5000, 100, 30], [5000, 20, 400], [1e7, 3, 3]].forEach(function (c) {
      var way = m.createFlight(c[0], c[1], c[2]);
      t.same(way.at(0), {share: 0, width: c[1]}, 'from the first view');
      t.same(way.at(1), {share: 1, width: c[2]}, 'to the second');
      t.ok(way.length >= 0 && isFinite(way.length), 'its length is a number');
      t.ok(walk(way, 200).grows, 'and it never goes back');
    });
  });
});

test('places that are close: a zoom at an even pace', function (t) {
  return flight.then(function (m) {
    var way = m.createFlight(0, 100, 25);
    near(t, way.at(0.5).width, 50, 'half way in time is half way in zoom');
    near(t, way.at(0.25).width / way.at(0).width, way.at(0.75).width / way.at(0.5).width, 'the same share every quarter');
    near(t, way.length, Math.log(4) / m.RHO, 'as long as the zoom is large');
    near(t, m.createFlight(0, 25, 100).length, way.length, 'out as in');
    t.equal(m.createFlight(0, 100, 100).length, 0, 'nothing to do: no length');
    var slide = m.createFlight(0.5, 100, 100);
    near(t, slide.at(0.3).share, 0.3, 'a little way is a straight slide');
    near(t, walk(slide, 50).widest, 100, 'that shows no more on the way');
  });
});

test('places a screen apart: the camera hardly moves out', function (t) {
  return flight.then(function (m) {
    var way = m.createFlight(30, 100, 100);
    t.ok(walk(way, 200).widest < 105, 'a third of a screen: within a twentieth');
    var screen = m.createFlight(100, 100, 100);
    var widest = walk(screen, 200).widest;
    t.ok(widest > 130 && widest < 150, 'a whole screen: it shows about 1.4 times more on the way (' + widest + ')');
    near(t, screen.at(0.5).share, 0.5, 'and is half way there at half time');
  });
});

test('places many screens apart: out until both show, across, and in', function (t) {
  return flight.then(function (m) {
    var way = m.createFlight(3600, 100, 100);
    var middle = way.at(0.5);
    near(t, middle.share, 0.5, 'the middle of the way is the middle of the distance');
    t.ok(middle.width > 3000 && middle.width < 4200, 'where the camera shows about as much as the two are apart (' + middle.width + ')');
    near(t, walk(way, 400).widest, middle.width, 'which is the most it shows', 1);
    t.ok(way.at(0.1).share < 0.01, 'it moves out before it goes across');
    t.ok(way.at(0.9).share > 0.99, 'and comes in when it is there');
    near(t, way.at(0.2).width, way.at(0.8).width, 'in as it went out', 1e-6 * middle.width);
    t.ok(way.length > m.createFlight(360, 100, 100).length, 'a longer way is longer');
    t.ok(way.length < 8, 'but not by much: ten times as far is a few zooms more');
  });
});

test('a flight to a closer view comes in further than it went out', function (t) {
  return flight.then(function (m) {
    var way = m.createFlight(2000, 400, 20);
    var found = walk(way, 400);
    t.ok(found.widest > 1500, 'out until both show (' + found.widest + ')');
    t.ok(found.grows);
    var back = m.createFlight(2000, 20, 400);
    near(t, back.length, way.length, 'the way back is as long');
    near(t, back.at(0.3).width, way.at(0.7).width, 'and is the same way', 1e-6 * found.widest);
    near(t, back.at(0.3).share, 1 - way.at(0.7).share, 'in the other direction');
  });
});

test('a flight without a size goes nowhere', function (t) {
  return flight.then(function (m) {
    t.same(m.createFlight(10, 0, 5).at(0.5), {share: 1, width: 5});
    t.equal(m.createFlight(10, NaN, 5).length, 0);
  });
});
