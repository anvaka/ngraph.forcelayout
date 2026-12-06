// A glyph as a distance field: every texel holds how far it is from the glyph's outline, so the
// glyph can be drawn sharp at any size from one small image (the shader draws where the distance
// passes the outline's value). The distances are exact Euclidean ones, found in two passes of the
// transform of Felzenszwalb and Huttenlocher, as in Mapbox's TinySDF.

const FAR = 1e20;

/**
 * `alpha`: the glyph's coverage, `width` x `height` bytes (0 outside, 255 inside). Returns as
 * many bytes: 127.5 on the outline, more inside and less outside, reaching 255 and 0 at
 * `radius` texels from it.
 */
export function distanceField(alpha, width, height, radius, out = new Uint8ClampedArray(width * height)) {
  let size = width * height;
  // Squared distances to the nearest texel inside the glyph, and to the nearest one outside
  let outer = new Float64Array(size), inner = new Float64Array(size);
  for (let i = 0; i < size; ++i) {
    let a = alpha[i] / 255;
    if (a <= 0) {
      outer[i] = FAR;
    } else if (a >= 1) {
      inner[i] = FAR;
    } else {
      // A texel the outline crosses: how far its middle is from the outline
      let d = 0.5 - a;
      outer[i] = d > 0 ? d * d : 0;
      inner[i] = d < 0 ? d * d : 0;
    }
  }
  let longest = Math.max(width, height);
  let f = new Float64Array(longest), z = new Float64Array(longest + 1), v = new Uint16Array(longest);
  transform(outer, width, height, f, v, z);
  transform(inner, width, height, f, v, z);
  for (let i = 0; i < size; ++i) {
    let d = Math.sqrt(outer[i]) - Math.sqrt(inner[i]);
    out[i] = Math.round(255 * (0.5 - d / (2 * radius)));
  }
  return out;
}

// The squared distance transform of a grid: along every column, then along every row
function transform(grid, width, height, f, v, z) {
  for (let x = 0; x < width; ++x) transform1d(grid, x, width, height, f, v, z);
  for (let y = 0; y < height; ++y) transform1d(grid, y * width, 1, width, f, v, z);
}

// One line of it: the lower envelope of the parabolas that stand on the line's values
function transform1d(grid, offset, stride, length, f, v, z) {
  v[0] = 0;
  z[0] = -FAR;
  z[1] = FAR;
  f[0] = grid[offset];
  for (let q = 1, k = 0, s = 0; q < length; ++q) {
    f[q] = grid[offset + q * stride];
    let q2 = q * q;
    do {
      let r = v[k];
      s = (f[q] - f[r] + q2 - r * r) / (q - r) / 2;
    } while (s <= z[k] && --k > -1);
    k += 1;
    v[k] = q;
    z[k] = s;
    z[k + 1] = FAR;
  }
  for (let q = 0, k = 0; q < length; ++q) {
    while (z[k + 1] < q) k += 1;
    let r = v[k];
    let qr = q - r;
    grid[offset + q * stride] = f[r] + qr * qr;
  }
}
