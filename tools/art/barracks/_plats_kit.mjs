// Barracks Ward ledge kit: the Keep's plats kit (mk, slab, fillR, rc ...) plus the ward's own materials, drawn on a 16 px period so any run lays seamlessly:
// scrubbed slate stone (English / running / stack bond), lime-wash, pale deal, brick, slate-hung, iron straps and eye plates.
// The walking row (y 0) is always quiet stone, deal, brick-red-brown, slate or straw; nothing under a ledge ends in a spike (square blunt ends, beam ends, rope tails).
// Light from the upper right: the top row and the east edge of a raised thing are lit.
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, rc, idx, hash, E, Z } from '../keep/_plats_kit.mjs';
import { SLATE, LIME, DEAL, OLDDEAL, BRICK, MORT, SLT, STR, GRV } from './_surfaces_kit.mjs';
export { SLATE, LIME, DEAL, OLDDEAL, BRICK, MORT, SLT, STR, GRV };
export const S = SLATE, D = DEAL, O = OLDDEAL, L = LIME, BR = BRICK, I = E.iron, GR = E.grass, ROPE = [Z.ragB[0], Z.ragB[1], Z.ragB[2], Z.ragB[3], Z.rag[4]];
export const OLS = SLATE[0], OLW = E.bark[1], OLB = E.earth[0], OLI = E.iron[0], OLR = Z.ragB[0], OLG = E.leaf[0];
export const TOP = [5, 4, 3, 3, 2];                       // a stone walking slab: lit row, then down
export const jts = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -1 : 0);
// erase where fn(x, y) is true (to shape a silhouette before the outline)
export function cut(img, fn) { for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (fn(x, y)) img.d[y * img.w + x] = 0; }
// masonry over rows y0..y1 on a 16 px period: bond 'run' (16 long, odd courses 8 along), 'eng' (stretcher course 16, header course 8), 'stack'; courses ch high
export function masonry(img, W, y0, y1, o = {}) {
  const R = o.R || S, b = o.b ?? 2, bond = o.bond || 'run', ch = o.ch || 8, sd = o.seed || 5;
  for (let y = y0; y < y1; y++) { const c = Math.floor((y - y0) / ch), j = (y - y0) % ch, hdr = bond === 'eng' && c % 2 === 1, bw = hdr ? 8 : 16, off = bond === 'run' ? (c % 2) * 8 : 0;
    for (let x = 0; x < W; x++) { const xi = (x + off) % bw, hh = hash(Math.floor((x + off) / bw), c, sd);
      let t = b + (hh < 0.18 ? -1 : hh > 0.86 ? 1 : 0);
      if (j === ch - 1 || xi === 0) t = (o.M ? null : 0); else { if (j === 0) t += 1; else if (j === ch - 2 && ch > 5) t -= 1; if (xi === bw - 1) t += 1; }
      if (o.t && t !== null) t += o.t(x, y);
      img.px(x, y, t === null ? idx(o.M, o.mt ?? 1) : idx(R, t)); } }
}
// horizontal boards over x0..x1, rows y0..y1, each board `bh` high, end joints on a 16 period shifted per board; seam row dark, top row lit
export function boardsH(img, x0, x1, y0, y1, R = D, b = 3, o = {}) {
  const bh = o.bh || 5, sd = o.seed || 3;
  for (let y = y0; y < y1; y++) { const c = Math.floor((y - y0) / bh), j = (y - y0) % bh, sh = (c * 7) % 16, bb = o.dt ? (hash(c, 1, sd) > 0.64 ? b + 1 : b) : b;
    for (let x = x0; x < x1; x++) { const g = hash(Math.floor((x + sh) / 6), y, sd); let t = bb + (g < 0.12 ? -1 : 0) + (j === 0 ? 1 : j === bh - 1 ? -2 : 0);
      if ((x + sh) % 16 === 0 && j > 0) t = bb - 2; if (o.t) t += o.t(x, y); img.px(x, y, idx(R, t)); } }
}
// a timber upright w wide from y0 to y1 (light on the right, a dark west edge)
export function postV(img, x, y0, y1, w = 4, R = D, b = 3) { for (let i = 0; i < w; i++) for (let y = y0; y < y1; y++) img.px(x + i, y, idx(R, i === 0 ? b - 2 : i === w - 1 ? b + 1 : b)); }
// an iron plate (w x h): dark west and foot, lit top and east, a bolt head
export function plate(img, x, y, w, h, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, R[(i === 0 || j === h - 1) ? 1 : (j === 0 || i === w - 1) ? 4 : 3]); }
export function bolt(img, x, y, R = I, b = 4) { img.px(x, y, idx(R, b - 1)); img.px(x + 1, y, idx(R, b + 1)); }
// the eye plates a chain runs into: a plate 4 x 4 with a ring through it at each end of the run
export function eyes(img, W, y = 1) { for (const x of [2, W - 6]) { plate(img, x, y, 4, 4); img.px(x + 1, y + 1, I[0]); img.px(x + 2, y + 1, I[0]); img.px(x + 1, y + 2, I[0]); img.px(x + 2, y + 2, I[5]); } }
// a strap of iron along a row
export function strapH(img, x0, x1, y, h = 2, b = 3) { for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) img.px(x, y + j, idx(I, b + (j === 0 ? 1 : j === h - 1 ? -1 : 0))); }
// a rope of 3 px cords from (x0, y0) running down to y1 with a blunt tail
export function ropeV(img, x, y0, y1, w = 2) { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) img.px(x + i, y, idx(ROPE, ((y >> 1) % 2) + (i === w - 1 ? 2 : 1))); }
// a hung-deck's flat run of straight stepped diagonal (a knee brace): from (x0, y0) to (x1, y1), t thick
export function brace(img, x0, y0, x1, y1, t = 3, R = O, b = 3) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); for (let k = 0; k < t; k++) img.px(x + k, y, idx(R, b + (k === t - 1 ? 1 : k === 0 ? -1 : 0))); } }
export const C = (k, t, h, OL, fn) => mk(k, t, h, OL, fn, { chain: true });
export { mk, slab, fillR, rc, idx, hash, E, Z };
