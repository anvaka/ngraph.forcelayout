// The camera's way from one place to another: how far along it is, and how much it shows, at
// every moment of the glide. It knows nothing about a camera, so it can be tried without a page
// (test/viewFlight.js); the fit module flies its camera along it.
//
// Between two places that are close, the way is straight: the camera slides over and changes how
// much it shows as it goes. Between two that are many screens apart a straight slide shows a
// streak, and then a place nobody saw the camera arrive at. So the camera moves out first, until
// both places show, goes across, and comes in: the visitor sees where the new place is from the
// old one. This is the path of van Wijk and Nuij ("Smooth and efficient zooming and panning",
// 2003): of all the ways from one view to the other, the one along which what shows changes at an
// even pace, with a pan of one screen counted as much as a zoom of e^RHO.
//
// Lengths are in the units of the scene: `apart` is how far the two places are from each other,
// `from` and `to` how wide a stretch of the scene shows at each (the same side of the canvas at
// both).

/** How a zoom weighs against a pan: more of it, and the camera moves out sooner and farther */
export const RHO = Math.SQRT2;
// Places nearer to each other than this share of what shows: the way is a zoom, with a slide
const NEAR = 0.01;

/**
 * The way between two places `apart` from each other, from a view that shows `from` of the scene
 * to one that shows `to`.
 *
 * Returns {length, at(t)}. `length` says how much changes on the way: 1 is a pan of about one
 * screen, or a zoom of e^RHO (4.1 times), so a glide can take longer the farther it goes. `at(t)`,
 * with t from 0 to 1 at an even pace along the way, returns {share, width}: the share of the
 * distance covered, and how much shows there.
 */
export function createFlight(apart, from, to) {
  if (!(from > 0) || !(to > 0)) return {length: 0, at: () => ({share: 1, width: to})};
  if (!(apart > NEAR * Math.min(from, to))) {
    let grow = Math.log(to / from);
    return {
      length: Math.abs(grow) / RHO,
      at: t => (t >= 1 ? {share: 1, width: to} : t <= 0 ? {share: 0, width: from} : {share: t, width: from * Math.exp(grow * t)})
    };
  }
  let rho2 = RHO * RHO, rho4 = rho2 * rho2;
  let b0 = (to * to - from * from + rho4 * apart * apart) / (2 * from * rho2 * apart);
  let b1 = (to * to - from * from - rho4 * apart * apart) / (2 * to * rho2 * apart);
  // (ln(sqrt(b * b + 1) - b), without the loss of digits where b is large)
  let r0 = -Math.asinh(b0), r1 = -Math.asinh(b1);
  let length = (r1 - r0) / RHO;
  let cosh0 = Math.cosh(r0), sinh0 = Math.sinh(r0);
  return {
    length,
    at(t) {
      if (t <= 0) return {share: 0, width: from};
      if (t >= 1) return {share: 1, width: to};
      let x = RHO * t * length + r0;
      let along = from / rho2 * (cosh0 * Math.tanh(x) - sinh0);
      return {share: Math.max(0, Math.min(1, along / apart)), width: from * cosh0 / Math.cosh(x)};
    }
  };
}
