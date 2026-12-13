// The Chapel's surface kit: a torus of any size S (64, 128), master ramps, relief shading with the light upper right,
// periodic fields, lancet / lily / roundel masks. Everything wraps; nothing is rotated as a bitmap (masks are tested per pixel).
import { Img, hash } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
import { idx } from '../env.mjs';
export { Img, hash, idx, E, Z, HP };
export const MB = E.marble, ST = E.stone, HL = E.hall, DP = E.deep, WD = E.wood, IR = E.iron, CP = E.carpet, GD = E.gold, BZ = E.bronze;
export const GL = E.glass, GRd = E.glassR, GG = E.glassG, WX = E.wax, EA = E.earth, POOL = E.pool, SK = E.sky, VG = E.verdigris, GRS = E.grass, LF = E.leaf, BN = Z.bone;

export class Tx {
  constructor(S, R, t = 3) { this.S = S; this.im = new Img(S, S); if (R) this.im.d.fill(idx(R, t)); }
  w(v) { const S = this.S; return ((Math.floor(v) % S) + S) % S; }
  p(x, y, c) { this.im.d[this.w(y) * this.S + this.w(x)] = c; }
  g(x, y) { return this.im.d[this.w(y) * this.S + this.w(x)]; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.p(x + i, y + j, typeof c === 'function' ? c(i, j) : c); }
  paint(fn) { const S = this.S; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const c = fn(x, y); if (c !== null && c !== undefined) this.im.d[y * S + x] = c; } return this; }
  glyph(x, y, rows, pal) { rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) this.p(x + i, y + j, c); } }); }
  line(x0, y0, x1, y1, c) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy; for (;;) { this.p(x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const q of pts) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.p(x, y, typeof c === 'function' ? c(x, y) : c); } }
  img() { return this.im; }
}
export const sd = (a, S) => { a = ((a % S) + S) % S; return a > S / 2 ? a - S : a; };       // toroidal signed distance
export const fr = (v, n) => { const m = ((v % n) + n) % n; return m; };

// a periodic field in about [-1, 1] (cosines with whole frequencies over S); dir biases the waves to run across it
export function fld(S, seed, o = {}) {
  const n = o.n ?? 4, mf = o.maxf ?? 3, T = [];
  for (let k = 0; k < n; k++) {
    let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mf), fy = Math.round((hash(k, 2, seed) * 2 - 1) * mf);
    if (o.dir !== undefined) { const L = Math.max(1, Math.round(hash(k, 6, seed) * mf + 0.5)), sg = hash(k, 7, seed) < 0.5 ? 1 : -1; fx = Math.round(Math.cos(o.dir + Math.PI / 2) * L * sg); fy = Math.round(Math.sin(o.dir + Math.PI / 2) * L * sg); }
    if (!fx && !fy) fx = 1;
    T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.35 * (Math.abs(fx) + Math.abs(fy)))]);
  }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos((6.2832 * (fx * x + fy * y)) / S + ph); return s / norm; };
}

// course plan: n courses of height h, widths lo..hi summing to S, no joint within gap of the course below (wraps)
export function plan(S, n, h, lo, hi, seed, gap = 6) {
  const joints = (ws, off) => { const s = []; let x = off; for (const w of ws) { s.push(((x % S) + S) % S); x += w; } return s; };
  const near = (a, b) => a.some((p) => b.some((q) => { const d = Math.abs(p - q); return Math.min(d, S - d) < gap; }));
  const rows = []; let prev = null;
  for (let k = 0; k < n; k++) { let best = null;
    for (let t = 0; t < 500; t++) { const ws = []; let s = 0, j = 0; while (s < S) { const left = S - s; let w = lo + Math.floor(hash(k, t * 31 + j, seed) * (hi - lo + 1)); if (w > left) w = left; if (left - w > 0 && left - w < lo) w = left; ws.push(w); s += w; j++; }
      const off = Math.floor(hash(k, t * 17 + 5, seed + 1) * S), jn = joints(ws, off); if (prev && near(jn, prev)) continue; if (k === n - 1 && near(jn, joints(rows[0][1], rows[0][2]))) continue; best = [ws, off]; break; }
    if (!best) best = [[S / 2, S / 2], Math.floor(hash(k, 0, seed) * S)];
    rows.push([h, best[0], best[1]]); prev = joints(best[0], best[1]); }
  return rows;
}
// lay masonry from a plan: calls face(x, y, i, j, w, h, b) per face pixel (block b = [x0, y0, w, h, n]); joints are filled with jc
export function lay(tx, rows, o) {
  const blocks = []; let y0 = 0;
  for (const [h, ws, off] of rows) { let x0 = off; for (const w of ws) { blocks.push([x0, y0, w, h, blocks.length]); x0 += w; } y0 += h; }
  for (const b of blocks) { const [x, y, w, h] = b; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const joint = j === h - 1 || i === w - 1; tx.p(x + i, y + j, joint ? o.joint(x + i, y + j, i, j, b) : o.face(x + i, y + j, i, j, w - 1, h - 1, b)); } }
  return blocks;
}
// bevelled-relief shading of a mask on the torus: raised: lit top / east, dark foot / west. fn(x, y) -> tone offset or null (not part)
export function relief(tx, mask, R, base, o = {}) {
  const S = tx.S, raised = o.raised !== false, hi = o.hi ?? 2, lo = o.lo ?? 2, wd = o.w ?? 1;
  const m = new Uint8Array(S * S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) m[y * S + x] = mask(x, y) ? 1 : 0;
  const g = (x, y) => m[tx.w(y) * S + tx.w(x)];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    if (!g(x, y)) continue; let lit = false, dark = false;
    for (let k = 1; k <= wd; k++) { const up = !g(x, y - k), rt = !g(x + k, y), dn = !g(x, y + k), lf = !g(x - k, y); if (raised ? (up || rt) : (lf || dn)) lit = true; if (raised ? (dn || lf) : (up || rt)) dark = true; }
    let t = typeof base === 'function' ? base(x, y) : base; if (lit && !dark) t += hi; else if (dark && !lit) t -= lo;
    tx.p(x, y, idx(R, t));
  }
}
// masks
export const inLancet = (x, y, cx, sy, hw) => { const dy = y - sy; if (dy >= 0) return Math.abs(x - cx) <= hw; return Math.hypot(x - (cx + hw), dy) <= 2 * hw + 0.3 && Math.hypot(x - (cx - hw), dy) <= 2 * hw + 0.3; };
export const inOgee = (x, y, cx, sy, hw, rise) => { const dy = sy - y; if (dy <= 0) return Math.abs(x - cx) <= hw; const half = hw * Math.max(0, 1 - Math.pow(dy / rise, 1.7)); return dy <= rise && Math.abs(x - cx) <= half + (dy < rise * 0.45 ? 0 : 0); };
export const inEll = (x, y, cx, cy, rx, ry) => ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1;
export const lens = (x, y, cx, cy, len, wd, ang) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, c = Math.cos(ang), s = Math.sin(ang), u = dx * c + dy * s, v = -dx * s + dy * c; if (u < 0 || u > len) return false; return Math.abs(v) <= wd * Math.pow(Math.sin((Math.PI * u) / len), 0.8); };
// a lily (the Madonna lily, three petals up, a bud, a stem): mask at base (cx, cy), size k (petal length 12k)
export const lilyMask = (cx, cy, k = 1, flip = 1) => (x, y) => { const a = -Math.PI / 2, by = cy - 8 * k;
  return lens(x, y, cx, by, 14 * k, 3 * k, a) || lens(x, y, cx, by + 1, 12 * k, 2.8 * k, a - flip * 1.0) || lens(x, y, cx, by + 1, 12 * k, 2.8 * k, a + flip * 1.0)
    || inEll(x, y, cx, by + 1, 2.2 * k, 2 * k) || (Math.abs(x + 0.5 - cx) < 0.9 * k + 0.3 && y > by && y < cy + 10 * k)
    || lens(x, y, cx, cy + 4 * k, 11 * k, 2.2 * k, -a * 0 + flip * 0.55 + 0.1) || lens(x, y, cx, cy + 9 * k, 11 * k, 2.2 * k, Math.PI - flip * 0.55 - 0.1)
    || lens(x, y, cx + flip * 6 * k, cy + 2 * k, 8 * k, 1.8 * k, a + flip * 0.2); };
// an eight pointed star (five pointed for 5) painted as a mask, radius r
export const inStar = (x, y, cx, cy, r, n = 5, ratio = 0.45) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) return false; const a = Math.atan2(dy, dx) + Math.PI / 2, t = ((a % (6.2832 / n)) + 6.2832 / n) % (6.2832 / n) / (6.2832 / n), f = Math.abs(t - 0.5) * 2; return d <= r * (ratio + (1 - ratio) * (1 - f) ** 1.2); };
export const lit = (c) => c;
// shade a flat tone by a vertical-cylinder or ball: u in 0..1 across, lit at the right
export const rnd = (u) => (u < 0.15 ? -2 : u < 0.35 ? 0 : u < 0.6 ? 2 : u < 0.8 ? 1 : -1);
export const mk = (S, R, t) => new Tx(S, R, t);

// The picture repeats, so where it is cut is free: if the cut falls on a joint, roll it to the calmest seam.
const dd = (a, b) => Math.abs((a & 255) - (b & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255));
export function settle(im) {
  const S = im.w, W = (v) => ((v % S) + S) % S;
  const col = (x0, x1) => { let s = 0; for (let y = 0; y < S; y++) s += dd(im.d[y * S + W(x0)], im.d[y * S + W(x1)]); return s / S; };
  const row = (y0, y1) => { let s = 0; for (let x = 0; x < S; x++) s += dd(im.d[W(y0) * S + x], im.d[W(y1) * S + x]); return s / S; };
  let tx = 0, ty = 0; for (let x = 0; x < S - 1; x++) tx += col(x, x + 1); for (let y = 0; y < S - 1; y++) ty += row(y, y + 1);
  let rx = 0, ry = 0;
  if (col(S - 1, 0) > (tx / (S - 1)) * 1.4 + 6) { let b = 1e9; for (let s = 0; s < S; s++) { const c = col(s - 1, s); if (c < b) { b = c; rx = s; } } }
  if (row(S - 1, 0) > (ty / (S - 1)) * 1.4 + 6) { let b = 1e9; for (let s = 0; s < S; s++) { const c = row(s - 1, s); if (c < b) { b = c; ry = s; } } }
  if (!rx && !ry) return im;
  const out = new Img(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) out.d[y * S + x] = im.d[W(y + ry) * S + W(x + rx)];
  return out;
}
export const rolled = (items) => items.map((it) => ({ ...it, paint() { const r = it.paint(); return settle(r.img || r); } }));
