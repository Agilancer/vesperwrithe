// The Gallowswood's extras kit: bark, split timber, moss, leaf-mould, black peat, moon-cold stone, iron. One light, upper right (the moon).
import { Img, Shape, render, outline, idx, hash, block, cylTone, flame, E, Z, up, dn } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, cylTone, flame, E, Z, up, dn };
export const ST = E.stone, DP = E.deep, GR = E.grass, LF = E.leaf, WD = E.wood, BK = E.bark, IR = E.iron, EA = E.earth, FL = E.flame, GD = E.gold,
  GL = E.glass, SK = E.sky, WX = E.wax, CL = E.cloud, MS = E.mist, WA = E.water, VG = E.verdigris, AS = ST.slice(1), CH = BK, RP = WD, MN = E.moon;
export const OL = LF[0];
export const done = (img, o) => outline(img, OL, o);
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
// an item: w x h picture painted by fn(img) (which may return { img, flames })
export const D = (k, title, at, w, h, fn, layer = 'back') => ({ k, title, at, layer, paint: () => { const img = new Img(w, h); const r = fn(img); return r || img; } });
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const lineC = (img, x0, y0, x1, y1, c, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); } };
// irregular blob: fn(x, y, d, u, v), d 0 at the heart to 1 at the ragged edge
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// a leaf: len px long, two rows, lit row over a darker one
export const leafBit = (img, x, y, len, lit, dark) => { for (let i = 0; i < len; i++) { img.px(x + i, y, lit); img.px(x + i + (i === len - 1 ? 0 : 1), y + 1, dark); } img.px(x + len - 1, y + 1, dark); };
// litter of leaf bits over a mask(x, y): rows two apart, bits 3..5 long; sets = [[lit, dark], ...]
export function litter(img, x0, y0, x1, y1, mask, seed, sets, minL = 3, maxL = 5) {
  for (let y = y0, r = 0; y <= y1; y += 2, r++) { let x = x0 - Math.floor(hash(r, seed, 1) * 4);
    while (x <= x1) { const L = minL + Math.floor(hash(x, y, seed) * (maxL - minL + 1)), s = sets[Math.floor(hash(x + 7, y, seed + 2) * sets.length)];
      let ok = true; for (let i = 0; i < L + 1; i++) if (!mask(x + i, y) || !mask(x + i, y + 1)) { ok = false; break; }
      if (ok) leafBit(img, x, y, L, s[0], s[1]); x += L + (hash(x, y, seed + 5) > 0.5 ? 0 : 1); } } }
// a horizontal round log: d thick, w long, lit on top, dark below; wraps its own grain. R ramp, b base tone
export function hlog(img, x, y, w, d, R, b, seed = 1) {
  for (let j = 0; j < d; j++) { const v = (j + 0.5) / d, t = b + (v < 0.18 ? 2 : v < 0.4 ? 1 : v < 0.68 ? 0 : v < 0.88 ? -1 : -2); for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, t)); }
  const n = Math.max(2, Math.round(w * d / 40));
  for (let k = 0; k < n; k++) { const gy = 1 + Math.floor(hash(k, seed, 2) * (d - 2)), L = 4 + Math.floor(hash(k, seed, 3) * 8), gx = Math.floor(hash(k, seed, 1) * Math.max(1, w - L)); for (let i = 0; i < L; i++) over(img, x + gx + i, y + gy, idx(R, b - 1 + (gy < d * 0.4 ? 1 : 0))); }
  return img; }
// the sawn or split end of a log seen head on: rings in wood tones
export function endGrain(img, cx, cy0, r, seed = 1, b = 3) {
  for (let y = Math.floor(cy0 - r); y <= Math.ceil(cy0 + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const u = (x + 0.5 - cx), v = (y + 0.5 - cy0), d = Math.hypot(u, v); if (d > r) continue;
    const ring = Math.floor(d / 2); let t = b + (ring % 2 ? -1 : 0); if (d > r - 1.2) t = b - 2; else if (d < 1.5) t = b - 2; else if (u + -v > r * 0.9) t += 1; img.px(x, y, idx(WD, t)); }
  const a = hash(seed, 3, 3) * 6.28; for (let k = 1; k < r; k++) over(img, Math.round(cx + Math.cos(a) * k), Math.round(cy0 + Math.sin(a) * k), WD[1]); }
// a vertical timber: w wide, lit right edge, dark left, bark-ridged if bark
export function vpost(img, x, y, w, h, R, b, seed = 1, wob = 0) {
  let ox = 0; for (let j = 0; j < h; j++) { if (wob && hash(j >> 2, seed, 4) > 0.8) ox = Math.max(-wob, Math.min(wob, ox + (hash(j, seed, 5) > 0.5 ? 1 : -1)));
    for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; img.px(x + ox + i, y + j, idx(R, b + cylTone(u))); } }
  return img; }
// vertical grain / bark fissures along a region (only where something is)
export function fissures(img, x0, y0, x1, y1, seed, c, per = 14, minL = 5, maxL = 14) { const A = (x1 - x0 + 1) * (y1 - y0 + 1);
  for (let k = 0; k < A / per; k++) { const x = x0 + Math.floor(hash(k, seed, 1) * (x1 - x0 + 1)), y = y0 + Math.floor(hash(k, seed, 2) * (y1 - y0 + 1)), L = minL + Math.floor(hash(k, seed, 3) * (maxL - minL + 1)); let dx = 0;
    for (let i = 0; i < L && y + i <= y1; i++) { if (hash(k, i >> 2, seed) > 0.8) dx += hash(k, i, 9) > 0.5 ? 1 : -1; over(img, x + dx, y + i, c); } } }
// moss cap along the lit top of what is drawn in x0..x1
export function mossCap(img, x0, x1, seed = 1, rows = 2, dens = 0.8) {
  for (let x = x0; x <= x1; x++) { if (hash(x >> 1, seed, 5) > dens) continue; let y = 0; while (y < img.h && !img.a(x, y)) y++; if (y >= img.h) continue;
    const r = rows + (hash(x >> 2, seed, 9) > 0.6 ? 1 : 0); for (let j = 0; j < r; j++) if (img.a(x, y + j)) img.px(x, y + j, j === 0 ? GR[4] : GR[3]); } }
// a stroke of width 1 with a shadow row under, for thin things lying on the ground
export const lie = (img, x0, y0, x1, y1, c, sh) => { lineC(img, x0, y0 + 1, x1, y1 + 1, sh); lineC(img, x0, y0, x1, y1, c); };
