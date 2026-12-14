// The Aqueduct's extras kit: wet grey-blue stone, moss, lime, rust, black oak; water as flat bands. One light, upper right.
import { Img, Shape, render, outline, idx, hash, block, cylTone, flame, E, Z, up, dn } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, cylTone, flame, E, Z, up, dn };
export const ST = E.stone, DP = E.deep, GR = E.grass, LF = E.leaf, WA = E.water, GL = E.glass, MS = E.mist, IC = E.ice, WX = E.wax,
  MB = E.marble, WD = E.wood, BK = E.bark, IR = E.iron, RS = Z.rust, BZ = E.bronze, VG = E.verdigris, EA = E.earth, DT = Z.dirt, FL = E.flame;
export const OL = ST[0];
export const done = (img, o) => outline(img, OL, o);
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const fl = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
// part-map prop with outline
export function mk(w, h, fn, parts, ex, o) { const img = new Img(w, h), sh = new Shape(w, h); fn(sh); render(img, sh, parts); if (ex) ex(img, sh); return done(img, o); }
// an item: decal or piece drawn by fn(img) into a fresh w x h
export const D = (k, title, at, w, h, fn, layer = 'back') => ({ k, title, at, layer, paint: () => { const img = new Img(w, h); const r = fn(img); return r || img; } });
// irregular blob: fn(x, y, d, u, v), d 0 at the heart to 1 at the ragged edge
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// a vertical run of width w from y0 for len rows; tone(j, i) picks the colour
export function runV(img, x, y0, len, w, tone, wob = 0, seed = 1) { let ox = 0;
  for (let j = 0; j < len; j++) { if (wob && j > 3 && hash(j >> 2, seed, 7) > 0.78) ox += hash(j, seed, 2) > 0.5 ? 1 : -1; ox = Math.max(-wob, Math.min(wob, ox)); for (let i = 0; i < w; i++) { const c = tone(j, i, len); if (c) img.px(x + ox + i, y0 + j, c); } } }
// a ragged horizontal band row run: draws a w-long run at (x, y) with colour c
export const run = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
// a bead of water, 2 px tall
export const bead = (img, x, y) => { img.px(x, y, IC[5]); img.px(x, y + 1, IC[3]); };
// moss cap along the lit top of what is drawn in x0..x1
export function mossCap(img, x0, x1, seed = 1, rows = 2, dens = 0.8) {
  for (let x = x0; x <= x1; x++) { if (hash(x >> 1, seed, 5) > dens) continue; let y = 0; while (y < img.h && !img.a(x, y)) y++; if (y >= img.h) continue;
    const r = rows + (hash(x >> 2, seed, 9) > 0.6 ? 1 : 0); for (let j = 0; j < r; j++) if (img.a(x, y + j)) img.px(x, y + j, j === 0 ? GR[4] : j === r - 1 && r > 2 ? GR[2] : GR[3]); } }
// ashlar in courses of ch px, blocks 11..19 long, lit top edge, dark joint
export function ashlar(img, x, y, w, h, o = {}) { const ch = o.ch ?? 8, b = o.b ?? 3, seed = o.seed ?? 1;
  for (let c = 0, yy = 0; yy < h; c++, yy += ch) { const hh = Math.min(ch, h - yy); let xx = -Math.floor(hash(c, seed) * 14);
    while (xx < w) { const ww = 11 + Math.floor(hash(c + xx, seed, 4) * 9), tone = b + (hash(xx, c, seed) > 0.7 ? 1 : hash(xx, c, seed) < 0.25 ? -1 : 0);
      for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const X = xx + i; if (X < 0 || X >= w) continue; let t = tone; if (j === hh - 1 || i === 0) t = b - 2; else if (j === 0) t = tone + 1; else if (i === ww - 1) t = tone - 1; img.px(x + X, y + yy + j, idx(o.R || ST, t)); }
      xx += ww; } } return img; }
export const grain = (img, x0, y0, x1, y1, seed, c, R = 1) => { for (let k = 0; k < (x1 - x0 + 1) * (y1 - y0 + 1) / 14; k++) { const x = x0 + Math.floor(hash(k, seed, 1) * (x1 - x0 + 1)), y = y0 + Math.floor(hash(k, seed, 2) * (y1 - y0 + 1)), n = 3 + Math.floor(hash(k, seed, 3) * 7); for (let i = 0; i < n; i++) if (img.a(x, y + i) && y + i <= y1) img.px(x, y + i, c); } };
