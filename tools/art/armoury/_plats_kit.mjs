// Shared bits for the Armoury's ledge kinds (plats.mjs and its parts).
export * from '../plats/_kit.mjs';
import { Img, fin, hash, idx, E, Z, HP } from '../plats/_kit.mjs';
// the role of tile t in a run of n: s (alone), w, e (ends), c (middle of an odd run of 3+), m (any other)
export const roleOf = (t, n) => (n === 1 ? 's' : t === 0 ? 'w' : t === n - 1 ? 'e' : n >= 3 && n % 2 && t === (n - 1) / 2 ? 'c' : 'm');
// a kind from a painter fn(img, n, W, T) where T(f) calls f(x0, role, t) for every tile; the outline leaves the top row clean
export const mk = (k, title, h, OL, fn, o = {}) => ({ k, title, h, ...o, run(n) { const W = n * 16, img = new Img(W, h);
  fn(img, n, W, (f) => { for (let t = 0; t < n; t++) f(t * 16, roleOf(t, n), t); }); return fin(img, OL); } });
export const fillR = (img, x0, x1, y0, tones, R) => tones.forEach((t, j) => { for (let x = x0; x < x1; x++) img.px(x, y0 + j, idx(R, t)); });
export const vline = (img, x, y0, y1, R, t) => { for (let y = y0; y < y1; y++) img.px(x, y, idx(R, t)); };
export { Img, hash, idx, E, Z, HP };
// the lit walking line: a bright top row, a darker step under it, a notch or rivet every 8 px (lx 3 and 11)
export const topLine = (img, W, R, hi, mid, notch) => { for (let x = 0; x < W; x++) { img.px(x, 0, idx(R, hi)); img.px(x, 1, idx(R, x % 8 === 3 ? notch : mid)); } };
