// Cloister extras kit: crack walkers, irregular blobs, ivy, webs and the marble shorthands every extras part reaches for.
import { Img, Shape, render, outline, idx, hash, block, cylTone, E, flame, leaf as brushLeaf } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, cylTone, E, flame };
export const M = E.marble, BZ = E.bronze, VG = E.verdigris, GR = E.grass, LV = E.leaf, WT = E.water, SK = E.sky, IR = E.iron, CP = E.carpet, HL = E.hall, WD = E.wood, WX = E.wax;
export const done = (img, o) => outline(img, M[0], o);
export const lerp = (a, b, t) => a + (b - a) * t;
// a wandering hairline crack (dark line, a lit lip on its lower-left); branches fork off now and then
export function crack(img, x, y, ang, len, seed, o = {}) {
  const d = o.dark ?? M[1], lip = o.lip ?? M[5], br = o.br ?? 0.05, wob = o.wob ?? 0.9; let fx = x, fy = y, a = ang; const pts = [];
  for (let s = 0; s < len; s++) { a += (hash(s, seed, 7) - 0.5) * wob + (ang - a) * 0.22; fx += Math.cos(a); fy += Math.sin(a); const X = Math.round(fx), Y = Math.round(fy);
    if (!img.in(X, Y)) break; pts.push([X, Y]); img.px(X, Y, d); if (pts.length > 1) { const [px, py] = pts[pts.length - 2]; if (px !== X && py !== Y) img.px(X, py, d); }
    if (s > 3 && s < len - 6 && hash(s, seed, 11) < br && (o.depth ?? 0) < 2) crack(img, X, Y, a + (hash(s, seed, 5) > 0.5 ? 0.9 : -0.9), Math.floor(len * 0.4), seed + s, { ...o, depth: (o.depth ?? 0) + 1, br: 0 }); }
  for (const [X, Y] of pts) if (hash(X, Y, seed + 3) < 0.6) { if (!img.a(X - 1, Y)) img.px(X - 1, Y, lip); else if (!img.a(X, Y + 1)) img.px(X, Y + 1, lip); }
  return pts; }
// an irregular blob: calls fn(x, y, d, u, v) for pixels inside, d = 0 at the heart to 1 at the ragged edge
export function blob(img, cx, cy, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy - ry - 2); y <= Math.ceil(cy + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// an ivy leaf, 3 x 3, point toward dir ('u','d','l','r'); t is the base tone of the grass ramp
export function ivyLeaf(img, x, y, dir = 'u', t = 4, big = true) {
  const L = [GR[t - 1], GR[t], GR[Math.min(5, t + 1)]];
  if (!big) { img.px(x, y, L[1]); img.px(x + 1, y, L[2]); img.px(x, y + 1, L[0]); img.px(x + 1, y + 1, L[1]); return; }
  const map = { u: [[1, 0, 2], [0, 1, 1], [1, 1, 2], [2, 1, 0], [1, 2, 0]], d: [[1, 2, 1], [0, 1, 1], [1, 1, 2], [2, 1, 0], [1, 0, 0]],
    l: [[0, 1, 1], [1, 0, 2], [1, 1, 1], [1, 2, 0], [2, 1, 0]], r: [[2, 1, 2], [1, 0, 2], [1, 1, 1], [1, 2, 0], [0, 1, 0]] }[dir];
  for (const [i, j, k] of map) img.px(x + i - 1, y + j - 1, L[k]); }
// an ivy stem along points, leaves along it on alternating sides; returns nothing. pts [[x,y],...] smoothed linearly
export function ivyRun(img, pts, seed, o = {}) {
  const every = o.every ?? 5, dirs = o.dirs ?? ['l', 'r']; let c = 0;
  for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
    for (let s = 0; s < n; s++) { const x = Math.round(lerp(x0, x1, s / n)), y = Math.round(lerp(y0, y1, s / n)); img.px(x, y, GR[1 + ((x + y) & 1 ? 1 : 0)]); c++;
      if (c % every === 0) { const side = (c / every) & 1, dr = dirs[side], off = side ? 2 : -2; ivyLeaf(img, x + off, y, o.pt?.[side] ?? dr, 3 + Math.floor(hash(c, seed, 4) * 2.4)); img.px(x + (side ? 1 : -1), y, GR[1]); } } } }
// cobweb in the top-left corner of a w x h picture; gaps skips some bridges (a torn web)
export function web(w, h, o = {}) {
  const img = new Img(w, h), R = o.R ?? [M[5], M[6]], n = o.rays ?? 5, rad = o.rad ?? Math.min(w, h) - 1, seed = o.seed ?? 1;
  const ang = (k) => (k / (n - 1)) * (Math.PI / 2) , P = (k, r) => [Math.round(Math.cos(ang(k)) * r), Math.round(Math.sin(ang(k)) * r)];
  for (let k = 0; k < n; k++) { const r = k === 0 || k === n - 1 ? rad : rad * (0.78 + hash(k, seed) * 0.22), [x, y] = P(k, r); img.line(0, 0, x, y, R[0]); }
  for (let r = 5; r <= rad; r += Math.round(rad / 5)) for (let k = 0; k + 1 < n; k++) { if (o.gaps && hash(k, r, seed) < o.gaps) continue; const a = P(k, r), b = P(k + 1, r), mx = Math.round((a[0] + b[0]) / 2 * 0.9), my = Math.round((a[1] + b[1]) / 2 * 0.9);
    img.line(a[0], a[1], mx, my, R[1]); img.line(mx, my, b[0], b[1], R[1]); }
  return img; }
// a tiny bloom with a spiral: r 2 disc of the carpet ramp, lit upper right
export function rose(img, x, y, b = 3) { for (const [i, j, t] of [[-1, -2, 0], [0, -2, 1], [1, -2, 0], [-2, -1, -1], [-1, -1, 1], [0, -1, 2], [1, -1, 2], [2, -1, 0], [-2, 0, -1], [-1, 0, 0], [0, 0, -1], [1, 0, 1], [2, 0, 1], [-1, 1, -1], [0, 1, 0], [1, 1, 0]]) img.px(x + i, y + j, idx(CP, b + t)); }
export const RC = (R, t) => R[Math.max(0, Math.min(R.length - 1, t))];
// part-map prop: fn(sh) draws the silhouette parts, `parts` renders them, ex(img, sh) paints details, then the marble-dark outline
export function mk(w, h, fn, parts, ex, noOutline) { const img = new Img(w, h), sh = new Shape(w, h); fn(sh); render(img, sh, parts); if (ex) ex(img, sh); return noOutline ? img : done(img); }
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o }), fl = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
export const Item = (k, title, at, fn, layer = 'back') => ({ k, title, at, layer, paint: fn });
// a pointed (lancet) arch region: span s from x0, springline ys, radius r (>= s/2): is (x, y) inside it (above the springline too)?
export function inLancet(x, y, x0, s, ys, r) { if (x < x0 || x >= x0 + s) return false; if (y >= ys) return true; const px = x + 0.5, py = y + 0.5, half = x0 + s / 2;
  return px <= half ? Math.hypot(px - (x0 + r), py - ys) < r : Math.hypot(px - (x0 + s - r), py - ys) < r; }

// one step darker for every bronze and gold pixel (keeps the outline tone): bright yellow bodies read as pickups
export function dimBronze(img) { const m = new Map(); for (const R of [BZ, E.gold]) for (let i = 2; i < R.length; i++) m.set(R[i], R[i - 1]); return img.recolor((c) => m.get(c) ?? c); }
