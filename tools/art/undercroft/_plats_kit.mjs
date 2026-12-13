// Shared bits for the Undercroft's ledge kinds (a copy of the Keep's, plus a few cellar helpers at the foot).
export * from '../plats/_kit.mjs';
import { Img, fin, hash, idx, E, Z, HP } from '../plats/_kit.mjs';
// the role of tile t in a run of n: s (alone), w, e (ends), c (middle of an odd run of 3+), m (any other)
export const roleOf = (t, n) => (n === 1 ? 's' : t === 0 ? 'w' : t === n - 1 ? 'e' : n >= 3 && n % 2 && t === (n - 1) / 2 ? 'c' : 'm');
// a kind from a painter fn(img, n, W, T) where T(f) calls f(x0, role, t) for every tile; the outline leaves the top row clean
export const mk = (k, title, h, OL, fn, o = {}) => ({ k, title, h, ...o, run(n) { const W = n * 16, img = new Img(W, h);
  fn(img, n, W, (f) => { for (let t = 0; t < n; t++) f(t * 16, roleOf(t, n), t); }); return fin(img, OL); } });
export const fillR = (img, x0, x1, y0, tones, R) => tones.forEach((t, j) => { for (let x = x0; x < x1; x++) img.px(x, y0 + j, idx(R, t)); });
export const vfill = (img, x, y0, y1, tones, R) => tones.forEach((t, i) => { for (let y = y0; y < y1; y++) img.px(x + i, y, idx(R, t)); });
// character grid stamped with img.px; '.' leaves the pixel alone
export const gl = (img, x, y, rows, pal) => { rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) img.px(x + i, y + j, c); } }); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
// a lit slab: the walking row is the brightest, one step darker under it
export const jt = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : 0);
export { Img, hash, idx, E, Z, HP };

// ---- the Undercroft's additions
export const eyes = (img, W, y = 1) => { for (const x of [2, W - 6]) { rc(img, x, y, 4, 3, E.iron[3]); img.px(x + 1, y, E.iron[5]); img.px(x + 2, y, E.iron[5]); img.px(x + 1, y + 1, E.iron[0]); img.px(x + 2, y + 1, E.iron[0]); img.px(x, y + 2, E.iron[1]); img.px(x + 3, y + 2, E.iron[2]); } };
// a bevelled block: lit top row, lit east column, shaded foot and west
export const bev = (img, x, y, w, h, R, b, o = {}) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 1; else if (j === h - 1) t -= o.lo ?? 1; if (i === w - 1) t += o.e ?? 1; else if (i === 0) t -= o.w ?? 0; if (o.t) t += o.t(i, j); img.px(x + i, y + j, idx(R, t)); } };
export const WOODTOP = [5, 4, 4, 3, 2];
export const woodJ = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : 0);
