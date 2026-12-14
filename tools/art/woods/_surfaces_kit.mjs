// The Gallowswood's surface kit: painting on a square torus (64, 128 or 256) so every piece is seamless.
// Built on the Aqueduct's torus helpers (P, rect, field, split ...); the woods add round things lit from the upper right:
// `tube` (a root, withy, rope or branch at any angle, shaded as a cylinder), `dome` (a moss cushion, a stone, a log end),
// `wave1` (a smooth periodic curve), `leafAt`, and `moonRim` helpers. Master ramps only.
export * from '../aqueduct/_surfaces_kit.mjs';
import { P, G, wrap, idx, hash, rng, E } from '../aqueduct/_surfaces_kit.mjs';
export const SK = E.sky, CL = E.cloud, HL = E.hall;
export const TAU = Math.PI * 2;
export const clampv = (v, a, b) => (v < a ? a : v > b ? b : v);

// a smooth periodic 1D curve on length S (whole-number frequencies), roughly in [-1, 1]
export function wave1(seed, S, n = 3, mf = 3) {
  const T = []; for (let k = 0; k < n; k++) T.push([1 + Math.floor(hash(k, 1, seed) * mf), hash(k, 2, seed) * TAU, 1 / (1 + 0.6 * k)]);
  const norm = T.reduce((s, t) => s + t[2], 0);
  return (x) => { let s = 0; for (const [f, ph, a] of T) s += a * Math.sin((TAU * f * x) / S + ph); return s / norm; };
}
// a thick segment shaded as a cylinder, light from the upper right. o.cap: round the ends. o.f(x, y, u, t, tone) may change the tone.
export function tube(im, x0, y0, x1, y1, w, R, b, o = {}) {
  const hw = w / 2, dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 1, L = Math.sqrt(L2), nx = -dy / L, ny = dx / L, k = o.k ?? 2.5;
  for (let y = Math.floor(Math.min(y0, y1) - hw - 1); y <= Math.ceil(Math.max(y0, y1) + hw + 1); y++) for (let x = Math.floor(Math.min(x0, x1) - hw - 1); x <= Math.ceil(Math.max(x0, x1) + hw + 1); x++) {
    const px = x + 0.5 - x0, py = y + 0.5 - y0; let t = (px * dx + py * dy) / L2; if ((t < 0 || t > 1) && !o.cap) continue; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const sx = px - dx * t, sy = py - dy * t, d = Math.hypot(sx, sy); if (d > hw) continue;
    const u = (sx * nx + sy * ny) / hw, z = Math.sqrt(Math.max(0, 1 - u * u)), br = nx * u * 0.6 - ny * u * 0.6 + z * 0.5;
    let tone = b + (br - 0.4) * k; if (o.f) { const v = o.f(x, y, u, t, tone); if (v === null) continue; tone = v; }
    P(im, x, y, idx(R, tone));
  }
}
// a polyline of tubes
export function tubes(im, pts, w, R, b, o = {}) { for (let i = 0; i + 1 < pts.length; i++) tube(im, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], typeof w === 'function' ? w(i / (pts.length - 1)) : w, R, b, { cap: true, ...o }); }
// an ellipse shaded as a dome (moss cushion, stone, log end): f(l, z, i, j) may return a colour; else a ramp tone.
export function dome(im, cx, cy, rx, ry, R, b, o = {}) {
  const k = o.k ?? 2.6;
  for (let y = Math.floor(cy - ry - 1); y <= Math.ceil(cy + ry + 1); y++) for (let x = Math.floor(cx - rx - 1); x <= Math.ceil(cx + rx + 1); x++) {
    const nx = (x + 0.5 - cx) / rx, ny = (y + 0.5 - cy) / ry, r2 = nx * nx + ny * ny; if (r2 > 1) continue;
    const z = Math.sqrt(1 - r2), br = nx * 0.6 - ny * 0.6 + z * 0.5; let t = b + (br - 0.4) * k;
    if (o.f) { const v = o.f(x, y, nx, ny, t); if (v === null) continue; if (typeof v === 'number' && v > 255) { P(im, x, y, v); continue; } t = v; }
    P(im, x, y, idx(R, t));
  }
}
// a filled irregular blob: radius r(angle); returns nothing, calls f(x, y, d) with d the radius fraction for every inside pixel
export function blob(im, cx, cy, r, seed, f, o = {}) {
  const ph = hash(seed, 1, 9) * TAU, a2 = 0.16 + 0.1 * hash(seed, 2, 9), a3 = 0.08 + 0.08 * hash(seed, 3, 9), sq = o.sq ?? 1, R = r * 1.5;
  for (let y = Math.floor(cy - R); y <= Math.ceil(cy + R); y++) for (let x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++) {
    const dx = x + 0.5 - cx, dy = (y + 0.5 - cy) / sq, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), rr = r * (1 + a2 * Math.sin(2 * a + ph) + a3 * Math.sin(3 * a + ph * 2));
    if (d <= rr) f(x, y, d / rr);
  }
}
// a small leaf lying flat (2 to 4 px): a tone-lit lozenge in a ramp, pointing along `dir` (0 right, 1 up-right, 2 up ...)
export function leafAt(im, x, y, R, b, dir = 0, len = 4) {
  const w = len, h = Math.max(2, len >> 1);
  const horiz = dir % 4 === 0 || dir % 4 === 2;
  if (horiz) { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) { if ((j === 0 || j === h - 1) && (i === 0 || i === w - 1)) continue; P(im, x + i, y + j, idx(R, b + (j === 0 ? 0.8 : j === h - 1 ? -0.8 : 0) + (i > w / 2 ? 0.4 : 0))); } }
  else { for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) { if ((i === 0 || i === h - 1) && (j === 0 || j === w - 1)) continue; P(im, x + i, y + j, idx(R, b + (i === h - 1 ? 0.8 : i === 0 ? -0.8 : 0) + (j < w / 2 ? 0.4 : 0))); } }
}
// emboss a height function h(x, y) with light from the upper right: tone offset in about [-1, 1]
export const emboss = (h, x, y) => clampv((h(x - 1, y + 1) - h(x + 1, y - 1)) * 1.1, -1.4, 1.4);
// grouped speckle: marks in 2 to 4 px runs (never a lone pixel). cond(i) decides per mark; paints a w x h box.
export function marks(im, S, seed, n, w, h, c, o = {}) {
  for (let k = 0; k < n; k++) { const x = Math.floor(hash(k, 1, seed) * S), y = Math.floor(hash(k, 2, seed) * S), ww = w + Math.floor(hash(k, 3, seed) * (o.dw ?? 2)), hh = h + (o.dh ? Math.floor(hash(k, 4, seed) * o.dh) : 0);
    for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) P(im, x + i, y + j, typeof c === 'function' ? c(k, i, j) : c); }
}
export { P, G, wrap, idx, hash, rng };
// jittered-grid cells on the torus (a Voronoi map): per pixel the nearest site's id, the gap d2 - d1 (small on a cell edge, in scaled px),
// d1, and the pixel's offset (ox, oy) from its site. ax, ay stretch the metric (ay < 1 makes tall cells).
export function cells(S, nx, ny, seed, ax = 1, ay = 1, jit = 0.85) {
  const N = S * S, id = new Int32Array(N), e = new Float32Array(N), d1a = new Float32Array(N), ox = new Float32Array(N), oy = new Float32Array(N), cw = S / nx, ch = S / ny;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let b1 = 1e9, b2 = 1e9, bi = 0, bx = 0, by = 0; const gx0 = Math.floor(x / cw), gy0 = Math.floor(y / ch);
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const gx = gx0 + i, gy = gy0 + j, wx = ((gx % nx) + nx) % nx, wy = ((gy % ny) + ny) % ny;
      const px = (gx + 0.5 + (hash(wx, wy, seed) - 0.5) * jit) * cw, py = (gy + 0.5 + (hash(wx, wy, seed + 7) - 0.5) * jit) * ch, dx = x + 0.5 - px, dy = y + 0.5 - py, d = Math.hypot(dx * ax, dy * ay);
      if (d < b1) { b2 = b1; b1 = d; bi = wy * nx + wx; bx = dx; by = dy; } else if (d < b2) b2 = d; }
    const k = y * S + x; id[k] = bi; e[k] = b2 - b1; d1a[k] = b1; ox[k] = bx; oy[k] = by;
  }
  return { id, e, d1: d1a, ox, oy, S };
}
