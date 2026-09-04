/**
 * Organic blob SVG path generator using FBM noise.
 * Used by HeroPortrait for the signature cursor reveal interaction.
 */

function valueNoise(x, y) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function smoothNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const dx = x - ix;
  const dy = y - iy;
  const a = valueNoise(ix, iy);
  const b = valueNoise(ix + 1, iy);
  const c = valueNoise(ix, iy + 1);
  const d = valueNoise(ix + 1, iy + 1);
  const ux = dx * dx * (3 - 2 * dx);
  const uy = dy * dy * (3 - 2 * dy);
  return a * (1 - ux) * (1 - uy) + b * ux * (1 - uy) + c * (1 - ux) * uy + d * ux * uy;
}

function fbmNoise(x, y, octaves) {
  octaves = octaves || 4;
  let value = 0;
  let amplitude = 0.5;
  let frequency = 1;
  for (let i = 0; i < octaves; i++) {
    value += amplitude * smoothNoise(x * frequency, y * frequency);
    amplitude *= 0.5;
    frequency *= 2;
  }
  return value;
}

/**
 * Generate an organic blob SVG path.
 * @param {number} cx  - center x (px)
 * @param {number} cy  - center y (px)
 * @param {number} r   - base radius (px)
 * @param {number} t   - time in ms for animation
 * @returns {string} SVG path data
 */
export function generateBlobPath(cx, cy, r, t) {
  t = t || 0;
  const points = 12;
  const coords = [];

  for (let i = 0; i <= points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const noiseX = fbmNoise(
      Math.cos(angle) * 2 + t * 0.001,
      Math.sin(angle) * 2 + t * 0.0007,
      4
    );
    const noiseY = fbmNoise(
      Math.cos(angle) * 1.5 + t * 0.0009,
      Math.sin(angle) * 1.5 + t * 0.0011,
      4
    );
    const radius = r + (noiseX + noiseY - 1) * r * 0.3;
    coords.push([
      cx + radius * Math.cos(angle),
      cy + radius * Math.sin(angle),
    ]);
  }

  // Catmull-Rom → cubic Bézier for smooth closed curve
  const toPath = (pts) => {
    if (pts.length < 4) return '';
    let d = `M ${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[(i - 1 + pts.length) % pts.length];
      const p1 = pts[i];
      const p2 = pts[(i + 1) % pts.length];
      const p3 = pts[(i + 2) % pts.length];
      const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
      const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
      const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
      const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
    }
    return d + ' Z';
  };

  return toPath(coords);
}

export default generateBlobPath;
