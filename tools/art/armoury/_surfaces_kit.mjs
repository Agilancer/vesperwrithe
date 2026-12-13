// Private helpers for the Armoury surfaces: painting on a 64 x 64 torus (everything wraps), shaded boxes, rivets, grain.
import { Img, hash } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
import { idx } from '../env.mjs';
export { Tex, courses, bond, coursedP, cells, weather, paint, vary3 } from '../tiles.mjs';
export { idx, hash, Img, E, Z, HP };
export const ST = E.stone, HL = E.hall, WD = E.wood, IR = E.iron, EA = E.earth, CP = E.carpet, GD = E.gold, SL = HP.steel, BN = Z.bone, LE = HP.leather, RU = HP.rust, DP = E.deep, FL = E.flame, BZ = E.bronze;

export const M = (v) => ((Math.round(v) % 64) + 64) % 64;
export const P = (im, x, y, c) => { im.d[M(y) * 64 + M(x)] = c; };
export const Gt = (im, x, y) => im.d[M(y) * 64 + M(x)];
export const rect = (im, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
export const canvas = (R, t) => { const im = new Img(64, 64); im.d.fill(idx(R, t)); return im; };
// a shaded block: lit top row (hi), lit east column (e), shaded foot (lo) and west (w)
export function box(im, x, y, w, h, R, b, o = {}) {
  const hi = o.hi ?? 1, lo = o.lo ?? 1, e = o.e ?? 0, wt = o.w ?? 0;
  rect(im, x, y, w, h, (i, j) => { let t = b; if (j === 0) t += hi; else if (j === h - 1) t -= lo; if (i === w - 1) t += e; else if (i === 0) t -= wt; if (o.t) t += o.t(i, j); return idx(R, t); });
}
// grain: n streaks inside the box, each a straight run (a cluster, not a speckle)
export function streaks(im, x, y, w, h, R, b, seed, n, o = {}) {
  const v = o.v ?? false, len = o.len ?? [4, 10], dt = o.dt ?? [-1, 1];
  for (let k = 0; k < n; k++) {
    const L = len[0] + Math.floor(hash(k, 1, seed) * (len[1] - len[0] + 1)), lx = Math.floor(hash(k, 2, seed) * w), ly = Math.floor(hash(k, 3, seed) * h), t = b + (hash(k, 4, seed) < 0.5 ? dt[0] : dt[1]);
    for (let s = 0; s < L; s++) { const xx = v ? lx : lx + s, yy = v ? ly + s : ly; if (xx < w && yy < h) P(im, x + xx, y + yy, idx(R, t)); }
  }
}
// a 2 x 2 rivet head, lit at the top right, with the dark under it
export function rv(im, x, y, R = IR, o = {}) {
  P(im, x, y, R[3]); P(im, x + 1, y, R[o.hi ?? 4]); P(im, x, y + 1, R[1]); P(im, x + 1, y + 1, R[2]);
  if (o.shadow !== false) { P(im, x, y + 2, R[0]); P(im, x - 1, y + 1, R[0]); }
}
// a blob of tone (clusters, never single pixels): rows like 'xxx|xxxx|.xx'
export function blob(im, x, y, rows, c) { rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'x') P(im, x + i, y + j, c); }); }
export const glyph = (im, x, y, rows, pal) => { rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) P(im, x + i, y + j, c); } }); };
// toroidal distance
export const td = (a, b) => { let d = Math.abs(a - b) % 64; return d > 32 ? 64 - d : d; };

// The texture repeats, so where it is cut is free: if the cut falls on a joint or a cornice, roll the picture to the calmest seam.
const dd = (a, b) => Math.abs((a & 255) - (b & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255));
export function settle(im) {
  const col = (x0, x1) => { let s = 0; for (let y = 0; y < 64; y++) s += dd(im.d[y * 64 + M(x0)], im.d[y * 64 + M(x1)]); return s / 64; };
  const row = (y0, y1) => { let s = 0; for (let x = 0; x < 64; x++) s += dd(im.d[M(y0) * 64 + x], im.d[M(y1) * 64 + x]); return s / 64; };
  let tx = 0, ty = 0; for (let x = 0; x < 63; x++) tx += col(x, x + 1); for (let y = 0; y < 63; y++) ty += row(y, y + 1);
  let rx = 0, ry = 0;
  if (col(63, 0) > (tx / 63) * 1.6 + 8) { let b = 1e9; for (let s = 0; s < 64; s++) { const c = col(s - 1, s); if (c < b) { b = c; rx = s; } } }
  if (row(63, 0) > (ty / 63) * 1.6 + 8) { let b = 1e9; for (let s = 0; s < 64; s++) { const c = row(s - 1, s); if (c < b) { b = c; ry = s; } } }
  if (!rx && !ry) return im;
  const out = new Img(64, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) out.d[y * 64 + x] = im.d[M(y + ry) * 64 + M(x + rx)];
  return out;
}
