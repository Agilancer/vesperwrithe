// Alchemist's Laboratory extras kit: the bronze / verdigris / soot / reagent-glass shorthands every _extras_ part reaches for.
import { Img, Shape, render, outline, idx, hash, block, cylTone, E, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, cylTone, E, lerp };
export const BZ = E.bronze, VG = E.verdigris, IR = E.iron, DP = E.deep, ER = E.earth, HL = E.hall, ST = E.stone, MB = E.marble, IC = E.ice,
  GL = E.glass, GG = E.glassG, GV = E.glassV, GN = E.grass, WX = E.wax, GD = E.gold, FL = E.flame, OK = E.wood, CP = E.carpet;
export const OL = IR[0];
export const done = (img, o) => outline(img, OL, o);
export const Item = (k, title, at, fn, layer = 'back') => ({ k, title, at, layer, paint: fn });
export const D = (k, title, at, w, h, fn) => ({ k, title, at, layer: 'back', paint: () => { const img = new Img(w, h); fn(img); return img; } });
// irregular blob: fn(x, y, d, u, v), d 0 at the heart to 1 at the ragged edge
export function blob(img, cx, cy, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy - ry - 2); y <= Math.ceil(cy + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// a jagged crack from (x0,y0) to (x1,y1): steps of about `seg` px, wandering by `wob`
export function crack(img, x0, y0, x1, y1, seed, c, o = {}) {
  const seg = o.seg ?? 3, wob = o.wob ?? 2, n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / seg)); let px = x0, py = y0; const pts = [[x0, y0]];
  for (let i = 1; i <= n; i++) { const t = i / n, nx = lerp(x0, x1, t) + (i < n ? (hash(i, seed, 1) - 0.5) * 2 * wob : 0), ny = lerp(y0, y1, t) + (i < n ? (hash(i, seed, 2) - 0.5) * 2 * wob : 0); img.line(Math.round(px), Math.round(py), Math.round(nx), Math.round(ny), c); px = nx; py = ny; pts.push([nx, ny]); }
  return pts; }
// a round drop of liquid: dark rim, body, a glint on the upper right
export function drop(img, cx, cy, r, R, b) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.0, y + 0.0); if (d > r + 0.4) continue; img.px(cx + x, cy + y, idx(R, b + (d > r - 0.6 ? -1 : 0) + (x > 0 && y < 0 && d < r - 0.4 ? 1 : 0))); } }
// rows of characters painted with a palette map ('.' is clear)
export const plot = (img, rows, x, y, pal) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (pal[r[i]] !== undefined) img.px(x + i, y + j, pal[r[i]]); });
export const blit = (dst, src, dx = 0, dy = 0) => { for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) if (src.a(x, y)) dst.px(x + dx, y + dy, src.get(x, y)); };
export const mirror = (img) => { const o = new Img(img.w, img.h); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) o.px(img.w - 1 - x, y, img.get(x, y)); return o; };
// bronze rivet: a bright cap with a dark underside
export const rivet = (img, x, y, R = BZ, b = 5) => { img.px(x, y, R[b + 1] ?? R[b]); img.px(x + 1, y, R[b - 1]); img.px(x, y + 1, R[b - 2]); img.px(x + 1, y + 1, R[b - 3] ?? R[1]); };
export const P = (R, b, mode = 'cyl', o = {}) => ({ R, b, mode, ...o });
export const mk = (w, h, fn, parts, ex, ol = true) => { const img = new Img(w, h), sh = new Shape(w, h); fn(sh); render(img, sh, parts); if (ex) ex(img, sh); return ol ? done(img) : img; };
