// Shared bits for the Oubliette's ledge kinds.
export * from '../plats/_kit.mjs';
import { Img, fin, hash, idx, E, Z, HP } from '../plats/_kit.mjs';
export const roleOf = (t, n) => (n === 1 ? 's' : t === 0 ? 'w' : t === n - 1 ? 'e' : n >= 3 && n % 2 && t === (n - 1) / 2 ? 'c' : 'm');
// a kind from fn(img, n, W, T); T(f) calls f(x0, role, t) for every tile; the outline leaves the top row clean
export const mk = (k, title, h, OL, fn, o = {}) => ({ k, title, h, ...o, run(n) { const W = n * 16, img = new Img(W, h); fn(img, n, W, (f) => { for (let t = 0; t < n; t++) f(t * 16, roleOf(t, n), t); }); return fin(img, OL); } });
export const fillR = (img, x0, x1, y0, tones, R) => tones.forEach((t, j) => { for (let x = x0; x < x1; x++) img.px(x, y0 + j, idx(R, t)); });
// a filled rect of a ramp tone, lit top row / lit east / dark west and foot
export const bx = (img, x, y, w, h, R, b, o = {}) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 1; else if (j === h - 1) t -= o.lo ?? 1; if (i === w - 1) t += 1; else if (i === 0) t -= 1; img.px(x + i, y + j, idx(R, t)); } };
export const topRow = (img, W, R, hi, mid, mark) => { for (let x = 0; x < W; x++) { img.px(x, 0, idx(R, hi)); img.px(x, 1, idx(R, mark && mark(x) ? mid - 1 : mid)); } };
export { Img, hash, idx, E, Z, HP };
