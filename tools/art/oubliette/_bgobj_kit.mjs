// Kit for the Oubliette's large background objects: the parallax kit's painters work on any Img, plus a non-wrapping map for light,
// a masonry block with form shading, and the dark outline that closes every piece.
import { Img, bayer } from '../px.mjs';
import { outline } from '../deco/_brush.mjs';
export * from './_parallax_kit.mjs';
import { at, lit, warm, cool, masonry, Dp, St, Wd, Ir, Fl, hash } from './_parallax_kit.mjs';
export class Ix extends Img {
  map(x0, y0, x1, y1, fn) { for (let y = Math.max(0, y0 | 0); y < Math.min(this.h, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x < Math.min(this.w, x1 | 0); x++) { const c = this.d[y * this.w + x]; if (c >>> 24) this.d[y * this.w + x] = fn(c, x, y); } }
  poly(pts, c) { return super.poly(pts, c); }
}
export const gl = (I, cx, cy, rx, ry, steps = 3, o = {}) => { const f = o.cool ? cool : warm; if (!o.cool) { rx = Math.min(rx, 26); ry = Math.min(ry, 30); } I.map(cx - rx, cy - ry, cx + rx + 1, cy + ry + 1, (c, x, y) => { let d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (o.under && y > cy) d *= 1 + ((y - cy) / ry) * 0.35; if (d >= 1) return c; const t = (1 - d) * steps + (bayer(x, y) - 0.5) * 0.9, k = Math.floor(t + 0.001); return k <= 0 ? c : f(c, Math.min(steps, k)); }); };
// a block of dressed stone, 8 px courses, dark left / lit right, a lit top lip
export function blk(I, x0, y0, w, h, base = 2.4, seed = 1, o = {}) { masonry(I, x0, y0, x0 + w, y0 + h, o.R || St, base, { bh: o.bh ?? 8, wmin: o.wmin ?? 14, wmax: o.wmax ?? 26, seed, vary: 1 });
  I.map(x0, y0, x0 + w, y0 + h, (c, x, y) => { const u = (x - x0 + 0.5) / w; return u < 0.12 ? lit(c, -1) : u > 0.88 ? lit(c, 1) : c; }); for (let x = 0; x < w; x++) I.px(x0 + x, y0, at(o.R || St, base + 2)); }
export const shadeI = (I, x0, y0, x1, y1, d = 1) => I.map(x0, y0, x1, y1, (c) => lit(c, -d));
export const fin = (I) => { outline(I, Dp[0]); return I; };
export { Img, outline };
