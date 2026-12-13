// Cloister bgobj kit: the Keep's mk / puff (a rounded form from a silhouette, lit upper right) on top of the cloister strip kit.
import { mk, puff, P, Ee, bar } from '../keep/_bgobj_kit.mjs';
import * as K from './_parallax_kit.mjs';
export * from './_parallax_kit.mjs';
export { mk, puff, P, Ee, bar };
const { at, Mb, E } = K;
export const fillP = (T, pred, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pred(x, y)) { const c = fn(x, y); if (c) T.px(x, y, c); } };
// a marble block lit upper right with a joint every c rows
export function slab(T, x, y, w, h, b, c = 0) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (i === 0 ? -1 : i >= w - 2 ? 0.8 : 0); if (j === 0) t = b + 1.6; if (j === h - 1) t = b - 1.4; else if (c && j % c === c - 1) t = b - 0.9; T.px(x + i, y + j, at(Mb, t)); } }
// a vase from a half-width profile (top to bottom), lit on the right; gadroon ribs optional
export function vase(T, cx, y0, prof, b, R = Mb, rib = 0) { prof.forEach((hw, j) => { for (let i = -hw; i <= hw; i++) T.px(cx + i, y0 + j, at(R, b + (i > hw * 0.3 ? 1 : i < -hw * 0.4 ? -1 : 0) + (rib && Math.abs(i) % rib === 0 && j > 3 && j < prof.length - 4 ? -0.6 : 0) + (j === 0 ? 0.5 : 0))); }); }
export function pediment(T, cx, y0, y1, hw, b) { T.poly([[cx - hw, y1], [cx, y0], [cx + hw, y1]], (x, y) => at(Mb, b + (x > cx ? 0.5 : -0.3))); for (let i = 0; i <= hw; i++) { const yy = Math.round(y0 + i * (y1 - y0) / hw); T.px(cx + i, yy, at(Mb, b + 2)); T.px(cx - i, yy, at(Mb, b + 1.2)); T.px(cx + i, yy + 1, at(Mb, b + 1)); T.px(cx - i, yy + 1, at(Mb, b - 1)); } }
export function steps(T, cx, FL, w, n, rise, b) { for (let k = 0; k < n; k++) slab(T, cx - w / 2 - k * 4, FL - (k + 1) * rise + 0, w + k * 8, rise, b - k * 0.1); }
export function carve(T, pred, x0, y0, x1, y1, base) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!pred(x, y)) continue; let t = base - 1.2; if (!pred(x, y - 1) || !pred(x + 1, y)) t = base - 2.4; else if (!pred(x - 1, y) || !pred(x, y + 1)) t = base + 0.6; T.px(x, y, at(Mb, t)); } }
export const col = (T, cx, y0, y1, w, b, cap = 8, base = 8) => K.shaft(T, cx, y0, y1, w, Mb, b, { cap, base });
