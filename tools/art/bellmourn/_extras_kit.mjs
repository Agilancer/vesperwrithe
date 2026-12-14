// Bellmourn's extras kit: lime plaster, oak, ashlar, slate, iron; dusk blue shade, lamplight small. One light, upper right.
import { Img, Shape, render, outline, idx, hash, block, flame, E, Z, up, dn, cylTone } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, flame, E, Z, up, dn, cylTone };
export const ST = E.stone, HL = E.hall, DP = E.deep, GR = E.grass, LF = E.leaf, WD = E.wood, BK = E.bark, IR = E.iron, EA = E.earth,
  FL = E.flame, GD = E.gold, GL = E.glass, SK = E.sky, WX = E.wax, MB = E.marble, CL = E.cloud, CP = E.carpet, BZ = E.bronze, MS = E.mist;
export const OL = ST[0];
export const done = (img, o) => outline(img, OL, o);
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
// an item: a w x h picture painted by fn(img) (which may return { img, flames })
export const D = (k, title, at, w, h, fn, layer = 'back') => ({ k, title, at, layer, paint: () => { const img = new Img(w, h); const r = fn(img); return r || img; } });
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
// paint only where something already is
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const lineC = (img, x0, y0, x1, y1, c, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); } };
// irregular blob: fn(x, y, d, u, v), d 0 at the heart to 1 at the ragged edge
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// a vertical run of width w from y0 for len rows; tone(j, i, len) picks the colour (0 = skip)
export function runV(img, x, y0, len, w, tone, wob = 0, seed = 1) { let ox = 0;
  for (let j = 0; j < len; j++) { if (wob && j > 2 && hash(j >> 1, seed, 7) > 0.74) ox += hash(j, seed, 2) > 0.5 ? 1 : -1; ox = Math.max(-wob, Math.min(wob, ox));
    for (let i = 0; i < w; i++) { const c = tone(j, i, len); if (c) img.px(x + ox + i, y0 + j, c); } } }
// oak: a timber of w x h (vertical when vert), lit top/right edge, shaded bottom/left, grain streaks along it
export function oak(img, x, y, w, h, o = {}) { const b = o.b ?? 3, seed = o.seed ?? 1, vert = o.vert ?? h > w;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += 1; else if (j === h - 1) t -= 1; if (i === w - 1) t += (vert ? 1 : 0); else if (i === 0) t -= (vert ? 1 : 0);
    if (!vert && i === w - 1) t += 0; img.px(x + i, y + j, idx(WD, t)); }
  const n = Math.round(w * h / 22);
  for (let k = 0; k < n; k++) { const L = 3 + Math.floor(hash(k, seed, 3) * 6);
    if (vert) { const gx = 1 + Math.floor(hash(k, seed, 1) * Math.max(1, w - 2)), gy = Math.floor(hash(k, seed, 2) * Math.max(1, h - L)); for (let i = 0; i < L; i++) img.px(x + gx, y + gy + i, idx(WD, b - 1)); }
    else { const gy = 1 + Math.floor(hash(k, seed, 2) * Math.max(1, h - 2)), gx = Math.floor(hash(k, seed, 1) * Math.max(1, w - L)); for (let i = 0; i < L; i++) img.px(x + gx + i, y + gy, idx(WD, b - 1)); } }
  return img; }
// a peg head (dark ring, lit dot)
export const peg = (img, x, y, b = 2) => { img.px(x, y, idx(WD, b + 2)); img.px(x + 1, y, idx(WD, b - 1)); img.px(x, y + 1, idx(WD, b - 1)); img.px(x + 1, y + 1, idx(WD, b - 2)); };
// ashlar in courses of ch, blocks bw..bw+6 long; lit top edge, dark joint under and at the left of each block
export function ashlar(img, x, y, w, h, o = {}) { const ch = o.ch ?? 10, b = o.b ?? 4, seed = o.seed ?? 1, bw = o.bw ?? 14, R = o.R || ST;
  for (let c = 0, yy = 0; yy < h; c++, yy += ch) { const hh = Math.min(ch, h - yy); let xx = -Math.floor(hash(c, seed) * bw);
    while (xx < w) { const ww = bw + Math.floor(hash(c + xx, seed, 4) * 7), r = hash(xx, c, seed), tone = b + (r > 0.72 ? 1 : r < 0.25 ? -1 : 0);
      for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const X = xx + i; if (X < 0 || X >= w) continue; let t = tone;
        if (j === hh - 1 || i === 0) t = b - 2; else if (j === 0) t = tone + 1; else if (i === ww - 1) t = tone - 1; img.px(x + X, y + yy + j, idx(R, t)); }
      xx += ww; } } return img; }
// lichen / moss cap along the lit top of what is drawn in x0..x1
export function mossCap(img, x0, x1, seed = 1, rows = 2, dens = 0.8) {
  for (let x = x0; x <= x1; x++) { if (hash(x >> 1, seed, 5) > dens) continue; let y = 0; while (y < img.h && !img.a(x, y)) y++; if (y >= img.h) continue;
    const r = rows + (hash(x >> 2, seed, 9) > 0.6 ? 1 : 0); for (let j = 0; j < r; j++) if (img.a(x, y + j)) img.px(x, y + j, j === 0 ? GR[4] : GR[3]); } }
