// Shared bits for the Keep's ledge kinds (plats.mjs and its parts).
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
