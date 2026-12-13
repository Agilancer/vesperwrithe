// Shorthands for the Armoury's scenery: a part-map prop in a few lines.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, E, Z, HP } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, E, Z, HP };
export const Wd = E.wood, I = E.iron, St = E.stone, S = HP.steel, CP = E.carpet, G = E.gold, Lt = HP.leather, Hm = Z.helm, Rg = Z.ragB, Ea = E.earth, W = E.wax, FL = E.flame, Pl = Z.plate, Rp = Z.ragB, Hy = Z.rag, WA = E.water, DP = E.deep, BR = E.bronze;
export const OL = St[0];
export const done = (img) => outline(img, OL);
export const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const flat = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
// a part-map prop: fn(sh) draws the silhouette parts, parts renders them; ex(img, sh) paints details after; then the outline
export function mk(w, h, fn, parts, ex) { const img = new Img(w, h), sh = new Shape(w, h); fn(sh); render(img, sh, parts); if (ex) ex(img, sh); return done(img); }
export const mail = (x, y) => (y % 3 === 0 && (x + Math.floor(y / 3)) % 3 !== 0 ? -1 : 0);
// a pole (vertical) from y0 to y1 at x, w wide, lit east
export const pole = (img, x, y0, y1, R = Wd, b = 3, w = 2) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) img.px(x + i, y, idx(R, b + (i === w - 1 ? 1 : i === 0 && w > 1 ? -1 : 0))); };
// a ring of little rivets / studs at points
export const studs = (img, pts, R = I, b = 4) => { for (const [x, y] of pts) { img.px(x, y, idx(R, b)); img.px(x + 1, y + 1, idx(R, b - 2)); } };
