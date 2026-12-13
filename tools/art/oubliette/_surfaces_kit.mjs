// Private helpers for the Oubliette surfaces: painting on a 64 x 64 torus (everything wraps), coursed layouts that never
// stack their joints, shaded blocks, periodic noise, runnels. Imports only the stable core (px, palette, env, tiles).
import { Img, hash } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
import { idx } from '../env.mjs';
export { Tex, courses, bond, coursedP, cells, weather, paint, vary3 } from '../tiles.mjs';
export { idx, hash, Img, E, Z, HP };
export const ST = E.stone, DP = E.deep, IR = E.iron, GR = E.grass, WD = E.wood, EA = E.earth, HL = E.hall, BN = Z.bone, MI = E.mist, WA = E.water, RU = HP.rust, BK = E.bark, DT = Z.dirt, RG = Z.ragB, LE = HP.leather, FL = E.flame;

export const M = (v) => ((Math.round(v) % 64) + 64) % 64;
export const P = (im, x, y, c) => { im.d[M(y) * 64 + M(x)] = c; };
export const Gt = (im, x, y) => im.d[M(y) * 64 + M(x)];
export const rect = (im, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
export const hl = (im, x, y, w, c) => { for (let i = 0; i < w; i++) P(im, x + i, y, c); };
export const vl = (im, x, y, h, c) => { for (let j = 0; j < h; j++) P(im, x, y + j, c); };
export const canvas = (R, t) => { const im = new Img(64, 64); im.d.fill(idx(R, t)); return im; };
export const lerp = (a, b, t) => a + (b - a) * t;
// a wrapped Bresenham line
export function line(im, x0, y0, x1, y1, c) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
  for (;;) { P(im, x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}
// a blob of tone from rows like 'xxx|xxxx|.xx' ('.' leaves the pixel alone)
export function blob(im, x, y, rows, c) { rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'x') P(im, x + i, y + j, typeof c === 'function' ? c(i, j) : c); }); }
export const glyph = (im, x, y, rows, pal) => { rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) P(im, x + i, y + j, c); } }); };
// toroidal distance
export const td = (a, b) => { const d = Math.abs(a - b) % 64; return d > 32 ? 64 - d : d; };
export const wrapd = (a, b) => { let d = ((a - b) % 64 + 64) % 64; return d > 32 ? d - 64 : d; };

// periodic value noise: cx x cy cells over the 64 x 64 torus
export function pn(x, y, cx, cy, seed) {
  const gx = (x / 64) * cx, gy = (y / 64) * cy, i = Math.floor(gx), j = Math.floor(gy), fx = gx - i, fy = gy - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const h = (a, b) => hash(((a % cx) + cx) % cx, ((b % cy) + cy) % cy, seed);
  return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v);
}
export const fb = (x, y, seed, c = 4) => 0.55 * pn(x, y, c, c, seed) + 0.3 * pn(x, y, c * 2, c * 2, seed + 1) + 0.15 * pn(x, y, c * 4, c * 4, seed + 2);
// a seeded random stream
export const rnd = (seed) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// --- coursed layouts ---------------------------------------------------------------------------------------------------------
// widths between lo and hi that add up to 64
export function splitW(r, lo, hi, total = 64) {
  for (let n = 0; n < 600; n++) { const out = []; let s = 0; while (total - s > hi) { const w = lo + Math.floor(r() * (hi - lo + 1)); out.push(w); s += w; } const last = total - s; if (last >= lo && last <= hi) { out.push(last); return out; } }
  const k = Math.max(1, Math.round(total / ((lo + hi) / 2))); return Array.from({ length: k }, (_, i) => Math.round((total * (i + 1)) / k) - Math.round((total * i) / k));
}
// rows of [height, [widths], offset] for courses of the given heights; no joint falls within `gap` of a joint in the course above
export function genRows(seed, hs, lo, hi, gap = 5) {
  const r = rnd(seed), rows = []; let prev = null;
  for (const h of hs) {
    let best = null, bestScore = -1;
    for (let t = 0; t < 80; t++) {
      const ws = splitW(r, lo, hi), off = Math.floor(r() * 64), js = []; let x = off; for (const w of ws) { js.push(x % 64); x += w; }
      let score = 99; if (prev) for (const a of js) for (const b of prev) score = Math.min(score, td(a, b));
      if (score > bestScore) { bestScore = score; best = [h, ws, off]; if (score >= gap) break; }
    }
    rows.push(best); prev = []; let x = best[2]; for (const w of best[1]) { prev.push(x % 64); x += w; }
  }
  // the last course must not stack on the first
  return rows;
}
// the blocks of a layout: { x, y, w, h, r, i }
export function layout(rows) {
  const out = []; let y0 = 0, n = 0;
  rows.forEach(([h, ws, off], r) => { let x0 = off || 0; ws.forEach((w, i) => { out.push({ x: x0, y: y0, w, h, r, i, id: n++ }); x0 += w; }); y0 += h; });
  return out;
}
// a shaded block on the torus: lit top rows, lit east column, shaded foot and west; the last row and column are its joint.
// o: hi (tone of the top row over base), hi2 (second row), e, w, lo, J (joint tone, absolute index), R, jr (joint ramp), t(i,j) extra tone, mortarH/W thickness
export function blk(im, b, R, base, o = {}) {
  const mh = o.mh ?? 1, mw = o.mw ?? 1, hi = o.hi ?? 2, hi2 = o.hi2 ?? 1, e = o.e ?? 1, w = o.w ?? 1, lo = o.lo ?? 1;
  const fw = b.w - mw, fh = b.h - mh, JR = o.jr || R;
  for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) {
    if (j >= fh || i >= fw) { P(im, b.x + i, b.y + j, idx(JR, o.J ?? 1)); continue; }
    let t = base; if (j === 0) t += hi; else if (j === 1 && fh >= 6) t += hi2; else if (j === fh - 1) t -= lo;
    if (i === fw - 1 && j > 0) t += e; else if (i === 0 && j > 0) t -= w;
    if (o.t) t += o.t(i, j, b);
    P(im, b.x + i, b.y + j, idx(R, t));
  }
}
// the face rectangle of a block (without its joint)
export const face = (b, mw = 1, mh = 1) => ({ x: b.x, y: b.y, w: b.w - mw, h: b.h - mh });
// a drip / runnel: from (x, y) downwards `len` px: a dark core with a lit side and a bead at the end
export function runnel(im, x, y, len, dark, lit, bead, o = {}) {
  let cx = x; const wob = o.wob ?? 0.3, r = rnd(Math.floor(x * 131 + y * 17 + len));
  for (let j = 0; j < len; j++) {
    if (j > 2 && r() < wob) cx += r() < 0.5 ? -1 : 1;
    P(im, cx, y + j, dark); if (lit !== null && ((j + 1) % 6 < 3)) P(im, cx + 1, y + j, lit);
  }
  if (bead !== null && bead !== undefined) { P(im, cx, y + len, bead); P(im, cx, y + len + 1, bead); }
}
// the texture repeats, so where it is cut is free: if the cut falls on a joint or a cornice, roll the picture to the calmest seam.
const dd = (a, b) => Math.abs((a & 255) - (b & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255));
export function settle(im) {
  const col = (x0, x1) => { let s = 0; for (let y = 0; y < 64; y++) s += dd(im.d[y * 64 + M(x0)], im.d[y * 64 + M(x1)]); return s / 64; };
  const row = (y0, y1) => { let s = 0; for (let x = 0; x < 64; x++) s += dd(im.d[M(y0) * 64 + x], im.d[M(y1) * 64 + x]); return s / 64; };
  let tx = 0, ty = 0; for (let x = 0; x < 63; x++) tx += col(x, x + 1); for (let y = 0; y < 63; y++) ty += row(y, y + 1);
  let rx = 0, ry = 0;
  if (col(63, 0) > (tx / 63) * 1.6 + 8) { let b = 1e9; for (let s = 0; s < 64; s++) { const c = col(s - 1, s); if (c < b) { b = c; rx = s; } } }
  if (row(63, 0) > (ty / 63) * 1.6 + 8) { let b = 1e9; for (let s = 0; s < 64; s++) { const c = row(s - 1, s); if (c < b) { b = c; ry = s; } } }
  if (!rx && !ry) return im;
  const out = new Img(64, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) out.d[y * 64 + x] = im.d[M(y + ry) * 64 + M(x + rx)];
  return out;
}
// a hairline crack: a walk along (dx,dy) that sidesteps now and then
export function crack(im, x, y, len, c, seed, o = {}) {
  const r = rnd(seed), dx = o.dx ?? 0, dy = o.dy ?? 1; let cx = x, cy = y;
  for (let k = 0; k < len; k++) { P(im, cx, cy, c); cx += dx; cy += dy; if (r() < (o.side ?? 0.35)) { if (dy && !dx) cx += r() < 0.5 ? -1 : 1; else if (dx && !dy) cy += r() < 0.5 ? -1 : 1; else if (r() < 0.5) cx -= dx; else cy -= dy; } }
}
