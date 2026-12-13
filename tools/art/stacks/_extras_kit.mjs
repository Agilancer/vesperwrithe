// Long Library extras kit: ink, paper, dust and the oak/brass shorthands every extras part reaches for.
import { Img, Shape, render, outline, idx, hash, block, cylTone, E, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, cylTone, E, lerp };
export const OK = E.wood, BZ = E.bronze, GD = E.gold, WX = E.wax, IR = E.iron, SK = E.sky, DP = E.deep, ER = E.earth, HL = E.hall, CP = E.carpet, GR = E.grass, ST = E.stone, GL = E.glass, FL = E.flame, VG = E.verdigris;
export const OL = OK[0], BL = BZ[0];
export const done = (img, o) => outline(img, OL, o);
export const Item = (k, title, at, fn, layer = 'back') => ({ k, title, at, layer, paint: fn });
export const D = (k, title, at, w, h, fn, layer = 'back') => ({ k, title, at, layer, paint: () => { const img = new Img(w, h); fn(img); return img; } });
// irregular blob: fn(x, y, d, u, v), d 0 at the heart to 1 at the ragged edge
export function blob(img, cx, cy, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy - ry - 2); y <= Math.ceil(cy + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// ink: blue-black, a glossy light rim on the upper right, never a warm red
export function inkBlob(img, cx, cy, rx, ry, seed, rag = 0.35) {
  blob(img, cx, cy, rx, ry, seed, (x, y, d, u, v) => { let t = d > 0.84 ? 1 : d > 0.55 ? 2 : 3; if (d > 0.7 && d <= 0.88 && v < 0.1 && u > -0.2) t = 6; else if (d > 0.45 && d <= 0.7 && u > 0.1 && v < -0.2) t = 5; else if (d > 0.94) t = 0; img.px(x, y, SK[t]); }, rag); }
// a sheet of paper: polygon, cream, a shaded left and lower edge, and ruled text lines (dashes) inside
export function paper(img, pts, o = {}) {
  const t = o.t ?? 2; img.poly(pts, (x, y) => WX[t]);
  let x0 = 99, x1 = 0, y0 = 99, y1 = 0; for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const A = (x, y) => img.a(x, y);
  if (o.lines !== false) for (let y = Math.ceil(y0) + 2; y < y1 - 1; y += 2) { let x = Math.ceil(x0) + 2; while (x < x1 - 2) { const w = 2 + ((hash(x, y, o.seed ?? 1) * 4) | 0); for (let i = 0; i < w; i++) if (A(x + i, y) && A(x + i + 1, y) && A(x + i, y - 1)) img.px(x + i, y, o.ink ?? OK[1]); x += w + 1 + ((hash(x, y, 7) * 2) | 0); } }
  for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0); x <= x1; x++) if (A(x, y)) { if (!A(x - 1, y)) img.px(x, y, WX[1]); if (!A(x, y + 1)) img.px(x, y, WX[0]); if (!A(x, y - 1) && A(x, y)) img.px(x, y, WX[2]); } }
