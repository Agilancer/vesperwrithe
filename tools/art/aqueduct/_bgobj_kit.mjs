// Kit for the Aqueduct's large background objects: a bounded canvas (Ob) that the parallax kit's painters also work on,
// stone, plank and iron boxes, banded water in a box, racks and chains. Master ramps only, light upper right.
import { Img } from '../px.mjs';
import { outline } from '../deco/_brush.mjs';
import { ENV as E } from '../palette.mjs';
import { at, hash, vn, lit, ashlar, moss, lime, weep, tide, archHole, thread, band, bolt, rust, timber, cylV, cylH, slab, lineT, ringT, reed, flangeH, flangeV, shade, pool, St, Dp, Ic, Wt, Mi, Gl, Gr, Lf, Wx, Mb, Ir, Wd, Bk, Bz, Vd, Fl, Mo, Rs, Ea, Sk, Cl } from './_parallax_kit.mjs';
export { at, hash, vn, lit, ashlar, moss, lime, weep, tide, archHole, thread, band, bolt, rust, timber, cylV, cylH, slab, lineT, ringT, reed, flangeH, flangeV, shade, pool, St, Dp, Ic, Wt, Mi, Gl, Gr, Lf, Wx, Mb, Ir, Wd, Bk, Bz, Vd, Fl, Mo, Rs, Ea, Sk, Cl, Img, E };

export class Ob extends Img {
  map(x0, y0, x1, y1, fn) { for (let y = Math.max(0, y0 | 0); y < Math.min(this.h, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x < Math.min(this.w, x1 | 0); x++) { const c = this.d[y * this.w + x]; if (c >>> 24) this.d[y * this.w + x] = fn(c, x, y); } }
}
export const fin = (img) => outline(img, E.deep[0]);
// ashlar block in courses with a lit top and right edge, shaded left and foot
export function stoneR(T, x0, y0, x1, y1, b = 3.2, o = {}) {
  ashlar(T, x0, y0, x1, y1, b, { bw: o.bw || 24, bh: o.bh || 12, seed: o.seed || 4, vary: 1 });
  for (let x = x0; x < x1; x++) { T.px(x, y0, at(St, b + 2)); T.px(x, y1 - 1, at(St, b - 2)); } for (let y = y0; y < y1; y++) { T.px(x1 - 1, y, at(St, b + 1.2)); T.px(x0, y, at(St, b - 1.2)); } }
// oak planks in a box: o.hz horizontal boards; black with wet, joints dark, a lit edge
export function plankR(T, x0, y0, x1, y1, b = 2.2, o = {}) { const pw = o.pw || 10, sd = o.seed || 3;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const a = o.hz ? y - y0 : x - x0, c = o.hz ? x - x0 : y - y0, k = Math.floor(a / pw), r = a % pw; let t = b + (hash(k, sd, 4) < 0.2 ? -0.5 : hash(k, sd, 5) > 0.8 ? 0.5 : 0);
    if (r === 0) t = b - 1.6; else if (r === pw - 1) t = b - 0.8; else if (r === 1) t += 0.6; else if (hash(Math.floor(c / 7), k, sd) < 0.12) t -= 0.7;
    T.px(x, y, at(Wd, t)); }
  for (let x = x0; x < x1; x++) { T.px(x, y0, at(Wd, b + 1.6)); T.px(x, y1 - 1, at(Wd, b - 1.4)); } for (let y = y0; y < y1; y++) T.px(x1 - 1, y, at(Wd, b + 0.8)); }
// banded water in a box
export function waterR(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 5, L = y1 - y0; let y = y0, k = 0;
  while (y < y1) { const bh = 2 + Math.floor(hash(k, 2, sd) * 3), d = (y - y0) / Math.max(1, L), top = k === 0; const base = top ? 3.4 : 2.6 - d * 1.2 + (hash(k, 4, sd) < 0.4 ? 0.7 : 0);
    for (let j = 0; j < bh && y + j < y1; j++) for (let x = x0; x < x1; x++) T.px(x, y + j, at(Ic, base + (j === 0 && !top ? 0.4 : j === bh - 1 ? -0.4 : 0)));
    const seg = 8 + Math.floor(hash(k, 6, sd) * 14), ph = Math.floor(hash(k, 8, sd) * seg);
    for (let x = x0; x < x1; x++) { const u = Math.floor((x + ph) / seg); if (hash(u, k, sd + 3) < (top ? 0.55 : 0.3 - d * 0.15) && (x + ph) % seg < seg * 0.5) T.px(x, y, at(Ic, top ? 5 : 4.2 - d * 1.6)); }
    y += bh; k++; } }
// an iron rack bar with teeth on one side
export function rack(T, x, y0, y1, dir = 1, b = 3) { for (let y = y0; y < y1; y++) { T.px(x, y, at(Ir, b - 0.6)); T.px(x + 1, y, at(Ir, b + 0.6)); T.px(x + 2, y, at(Ir, b + 1.4)); if (y % 4 === 0) { T.px(x + (dir > 0 ? 3 : -1), y, at(Ir, b + 0.8)); T.px(x + (dir > 0 ? 4 : -2), y, at(Ir, b)); } } }
// a hanging chain
export function chainT(T, x, y0, y1, b = 3) { for (let y = y0; y < y1; y++) { const k = Math.floor((y - y0) / 3) % 2; if ((y - y0) % 3 < 2) { T.px(x, y, at(Ir, b + (k ? 0.4 : -0.4))); T.px(x + (k ? 1 : -1), y, at(Ir, b + 1.2)); } } }
// a spoked wheel on a hub (side-on), felloe and iron tyre
export function wheelR(T, cx, cy, r, o = {}) { const n = o.n || 12, ph = o.ph ?? 0.2, sp = o.sp ?? 4;
  for (let i = 0; i < n; i++) { const a = ph + i * Math.PI * 2 / n; lineT(T, cx, cy, cx + Math.cos(a) * (r - 4), cy + Math.sin(a) * (r - 4), sp, o.R || Wd, o.b ?? 2.4, { grain: 1 }); }
  ringT(T, cx, cy, r - 9, r - 4, o.R || Wd, (o.b ?? 2.4) + 0.2, { grain: 1 }); ringT(T, cx, cy, r - 4, r, o.R || Wd, o.b ?? 2.4); if (o.tyre !== false) ringT(T, cx, cy, r - 0.5, r + 1.5, Ir, 3);
  ringT(T, cx, cy, 0, o.hub ?? 9, o.R || Wd, (o.b ?? 2.4) + 0.4); ringT(T, cx, cy, (o.hub ?? 9) - 3, o.hub ?? 9, Ir, 3.2); ringT(T, cx, cy, 0, 4, Ir, 4); }
// moss, lime and weed helpers named for objects: weed fronds growing up from y
export function weedUp(T, x, yb, h, sd = 1) { for (let j = 0; j < h; j++) { const sw = Math.round(Math.sin(j * 0.3 + sd) * 2); T.px(x + sw, yb - j, at(Lf, 1 + j / h * 2)); T.px(x + sw + 1, yb - j, at(Gr, 1 + j / h * 1.4)); } }

// a stone basin round banded water: side walls (o.l, o.r) and a front lip along the foot, so the water sits in something
export function basin(T, x0, x1, ytop, o = {}) { const F = T.h - 1, lip = o.lip ?? 9;
  waterR(T, x0, ytop, x1, F - lip + 1, { seed: o.seed ?? 5 });
  if (o.l !== false) stoneR(T, x0 - 10, ytop - 8, x0 + 2, T.h, 3.0, { seed: 31, bh: 8, bw: 12 });
  if (o.r !== false) stoneR(T, x1 - 2, ytop - 8, x1 + 10, T.h, 3.3, { seed: 32, bh: 8, bw: 12 });
  for (let y = F - lip + 1; y <= F; y++) for (let x = x0 - (o.l !== false ? 10 : 0); x < x1 + (o.r !== false ? 10 : 0); x++) T.px(x, y, at(St, y === F - lip + 1 ? 5.4 : y === F ? 1.4 : 3.4 + (x % 28 === 0 ? -1.4 : 0) + (x > x1 - 14 ? 0.5 : 0))); }
