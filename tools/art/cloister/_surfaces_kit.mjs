// The Cloister's surface kit: the Keep's torus kit plus periodic fields (marble veining, clouds), leaves, and block overlays.
// Everything wraps: fields are sums of cosines with whole-number frequencies over 64 px.
export * from '../keep/_surfaces_kit.mjs';
import { Img, hash, idx, P, Gt, M, shift, E, masonry, rect, sd } from '../keep/_surfaces_kit.mjs';

// a smooth periodic field in about [-1, 1]; dir (radians) biases the waves to run across it (veins run along dir)
export function mkField(seed, o = {}) {
  const n = o.n ?? 4, mf = o.maxf ?? 3, T = [];
  for (let k = 0; k < n; k++) {
    let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mf), fy = Math.round((hash(k, 2, seed) * 2 - 1) * mf);
    if (o.dir !== undefined) { const L = Math.max(1, Math.round(hash(k, 6, seed) * mf + 0.5)); fx = Math.round(Math.cos(o.dir + Math.PI / 2) * L * (hash(k, 7, seed) < 0.5 ? 1 : -1) * (0.6 + hash(k, 8, seed) * 0.8)); fy = Math.round(Math.sin(o.dir + Math.PI / 2) * L * (hash(k, 7, seed) < 0.5 ? 1 : -1) * (0.6 + hash(k, 8, seed) * 0.8)); }
    if (!fx && !fy) fx = 1;
    T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.35 * (Math.abs(fx) + Math.abs(fy)))]);
  }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos((6.2832 * (fx * x + fy * y)) / 64 + ph); return s / norm; };
}
// a 1 px isoline of F at level l (4-connected crossing): the thin wandering vein
export const iso = (F, x, y, l = 0) => (F(x, y) > l) !== (F(x + 1, y) > l) || (F(x, y) > l) !== (F(x, y + 1) > l);
// a warped field: F(x + k*W1, y + k*W2)
export const warp = (F, W1, W2, k) => (x, y) => F(x + k * W1(x, y), y + k * W2(x, y));

// visit every face pixel of the blocks that masonry() returned: fn(x, y, i, j, w, h, bx, by) (face w-1 by h-1; coordinates wrap)
export function over(im, blocks, fn) {
  for (const [bx, by, w, h] of blocks) for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) fn(bx + i, by + j, i, j, w - 1, h - 1, bx, by);
}
export const setT = (im, x, y, R, t) => P(im, x, y, idx(R, t));

// an ivy leaf (3 wide, 3 high, point down-left), lit at the upper right; R = leaf / grass ramp
export function leaf(im, x, y, R, b, f = 0) {
  const rows = f ? ['.xx', 'xxx', 'xx.'] : ['xx.', 'xxx', '.xx'];
  rows.forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === 'x') P(im, x + i, y + j, idx(R, b + (j === 0 && i === (f ? 2 : 1) ? 1 : j === 2 ? -1 : 0))); });
}
// a 4 x 3 leaf, bigger
export function leaf4(im, x, y, R, b) {
  const rows = ['.xxx', 'xxxx', '.xx.']; rows.forEach((r, j) => { for (let i = 0; i < 4; i++) if (r[i] === 'x') P(im, x + i, y + j, idx(R, b + (j === 0 && i === 3 ? 2 : j === 0 ? 1 : j === 2 ? -1 : 0))); });
}
// a hanging / climbing stem: 1 px, from (x, y) n steps in direction (dx, dy), wavering
export function stem(im, x, y, n, dx, dy, c, seed = 1) {
  let cx = x, cy = y; for (let k = 0; k < n; k++) { P(im, cx, cy, c); const r = hash(k, seed, 9); if (dx && (k % 3 === 2)) cy += r < 0.5 ? 0 : dy; else cx += 0; cx += dx; if (!dx || k % 2) cy += dy; }
}
// a round pebble / cobble blob: w x h ellipse lit upper right in ramp R around tone b
export function pebble(im, x, y, w, h, R, b, o = {}) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1; if (u * u + v * v > 1.05) continue;
    const l = u * 0.5 - v * 0.7; P(im, x + i, y + j, idx(R, b + (u * u + v * v > 0.6 ? -1 : l > 0.35 ? 1 : l < -0.4 ? -1 : 0) + (o.d || 0)));
  }
}
// the hard-banded sphere helper for a boss
export { Img, hash, idx, P, Gt, M, shift, E, masonry, rect };

// Shade a mask into relief. fn(x, y) -> bool on the torus (it must wrap itself). Light is upper right:
// raised: top and east edges lit, west and foot dark; recessed (cut in): west jamb and sill lit, soffit and east jamb dark.
export function relief(im, fn, R, base, o = {}) {
  const raised = o.raised !== false, hi = o.hi ?? 2, lo = o.lo ?? 2, w = o.w ?? 1;
  const m = new Uint8Array(64 * 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) m[y * 64 + x] = fn(x, y) ? 1 : 0;
  const g = (x, y) => m[M(y) * 64 + M(x)];
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
    if (!g(x, y)) continue;
    let lit = false, dark = false;
    for (let k = 1; k <= w; k++) {
      const up = !g(x, y - k), rt = !g(x + k, y), dn = !g(x, y + k), lf = !g(x - k, y);
      if (raised ? (up || rt) : (lf || dn)) lit = true; if (raised ? (dn || lf) : (up || rt)) dark = true;
    }
    let t = base + (o.t ? o.t(x, y) : 0); if (lit && !dark) t += hi; else if (dark && !lit) t -= lo; else if (lit && dark) t += 0;
    P(im, x, y, idx(R, t));
  }
}
// distance-based circle / pointed-arch masks on the torus
export const circ = (cx, cy, r) => (x, y) => { const dx = sd(x - cx), dy = sd(y - cy); return dx * dx + dy * dy <= r * r; };
export const anyOf = (...fs) => (x, y) => fs.some((f) => f(x, y));
