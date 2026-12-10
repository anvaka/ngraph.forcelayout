// The camera's angles, and the way back to how a flat drawing is seen. The map controls keep
// their angles to themselves and only turn by a difference, so the angles are read from where
// the camera is. No DOM and no WebGL here: camera.js applies the results.

/**
 * The angles of w-gl's `view` ({position, center, cameraWorld}): `theta` is the tilt from
 * straight above, `phi` the turn about the vertical axis, within one full turn.
 */
export function cameraAngles(view) {
  let p = view.position, c = view.center, m = view.cameraWorld;
  let z = p[2] - c[2];
  let r = Math.hypot(p[0] - c[0], p[1] - c[1], z) || 1;
  // The camera never rolls, so its right-hand side stays level and tells the turn at any tilt:
  // from straight above too, where the position can't
  return {theta: Math.acos(Math.max(-1, Math.min(1, z / r))), phi: Math.atan2(-m[0], m[1])};
}

/** The turn {phi, theta} that takes a camera at the angles `now` to the angles `then`, the short way round */
export function turnTo(now, then) {
  let phi = (then.phi - now.phi) % (2 * Math.PI);
  if (phi > Math.PI) phi -= 2 * Math.PI;
  if (phi <= -Math.PI) phi += 2 * Math.PI;
  return {phi, theta: then.theta - now.theta};
}

/**
 * Where a camera at `position` that looks at `center` sees the plane z = 0: {x, y, scale}, the
 * point of the plane in the middle of its view and how many times farther that is than `center`.
 * Null when the camera doesn't look at the plane.
 */
export function onPlane(position, center) {
  let t = position[2] / (position[2] - center[2]);
  if (!(t > 0) || !Number.isFinite(t)) return null;
  return {
    x: position[0] + t * (center[0] - position[0]),
    y: position[1] + t * (center[1] - position[1]),
    scale: t
  };
}
