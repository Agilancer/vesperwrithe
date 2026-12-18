// The Foundry painter kit (the PAR builder's): the background landmarks `fob_` and, re-exported by `_parallax_kit.mjs`, the parallax strips, so ONE landmark has
// ONE design wherever it stands (the bell, the bell frame, the travelling crane, the reverberatory furnace, the stack, the loam mill, the tuning lathe, the
// bell kiln are the same builders in both).
// The place (docs/briefs/art-foundry.md): the castle's BELL FOUNDRY. Pale buff FIREBRICK glazed brown-black by heat (runs and vitreous drips), casting pits lined
// with LOAM, moulds swept by strickle boards on spindles, travelling cranes of OAK trussed with IRON rods, crucible ladles, a pattern shop, a tuning lathe, heaps
// of moulding SAND, BRONZE in pigs, scrap and bells (old ones furred with verdigris). Heat is LOCAL: molten bronze only in a ladle, a runner or a furnace mouth
// (bgobj flag it in `flames`); the halls are dim, moonlight from high louvred vents UPPER RIGHT (tops +2, right faces +1, left faces and feet -1), hard bands.
// Outline ink ENV.bronze[0], selective. Master ramps only (ENV / ZOMBIE). Everything flat and side-on; nothing rotated or scaled as a bitmap. One wind: every
// plume of smoke drifts LEFT (the wind is from the right).
import { Img, hash as H0, bayer, mix } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, bayer, mix, outline, E, Z };
export const W = 512;
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const pmod = (x, n) => ((Math.floor(x) % n) + n) % n;
// a hash that repeats every 512 px across (strips wrap): use it for anything keyed on a pixel's x
export const hx = (x, y = 0, s = 0) => H0(pmod(x, W), Math.floor(y), s);
// periodic value noise, cells sx x sy (sx divides 512, so the field wraps left-right)
export const pn = (x, y, sx, sy, sd = 0) => { const n = Math.round(W / sx), fx = x / sx, fy = y / sy, xi = Math.floor(fx), yi = Math.floor(fy), u = fx - xi, v = fy - yi, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  const h = (i, j) => H0(((i % n) + n) % n, j, sd), a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1); return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv; };
// three-scale field: macro 128, meso 32, micro 8 (wraps)
export const pf = (x, y, sd = 0) => pn(x, y, 128, 96, sd) * 0.55 + pn(x, y, 32, 24, sd + 3) * 0.3 + pn(x, y, 8, 8, sd + 7) * 0.15;

export const Dp = E.deep, St = E.stone, Lp = E.lampstone, Hl = E.hall, Mo = E.moon, Mi = E.mist, Wd = E.wood, Ir = E.iron, Bz = E.bronze, Fl = E.flame,
  Fs = E.firestone, Ea = E.earth, Vg = E.verdigris, Sk = E.sky, Cd = E.cloud, Ch = E.creamH, Bk = E.bark, Cp = E.carpet, Wt = E.water, Mb = E.marble;
export const Gb = Z.gambeson, Dt = Z.dirt, Rb = Z.ragB, Ru = Z.rust, Fc = Z.fleshC, Rg = Z.rag;
export const OL = Bz[0];
// the wing's working ramps (each entry a master colour; lumas in the comment):
export const FB = [Dp[1], Rb[0], Rb[1], Ch[0], Rb[2], Ch[1], Gb[2], Ch[2]];        // buff FIREBRICK held down     17 27 49 69 76 109 130 152 (olive shade .. buff arris)
export const TB = [Dp[1], Rb[0], Lp[2], Lp[3], Lp[3], Lp[4], Gb[2], Lp[5]];        // a TOASTED brick (same values) 17 27 44 68 68 97 130 129
export const FG = [Dp[1], Rb[0], Gb[0], Hl[3], Gb[1], Hl[4], Gb[2], Hl[5]];        // firebrick GREYED by smoke    17 27 46 54 84 76 130 104
export const GZ = [Dp[0], Fs[0], Fs[1], Hl[2], Fs[2], Lp[3]];                       // heat GLAZE, brown-black      10 13 24 37 39 68
export const SH = [Dp[3], Dp[4], Dp[5], St[4], St[5]];                              // the glaze's cold SHEEN       39 55 75 83 114
export const LO = [Dp[0], Dt[0], Dt[1], Dt[2], Ea[4], Dt[3], Dt[4]];                // LOAM                         10 16 31 48 55 72 102
export const ML = [Dp[0], Ea[2], Gb[0], Ea[4], Gb[1], Gb[2]];                      // dried MOULD LOAM (grey, matte) 10 28 46 55 84 130
export const SA = [Dp[0], Ea[1], Ea[3], Ea[5], Lp[4]];                              // moulding SAND               10 19 40 76 97
export const BZ = Bz;                                                             // BRONZE                       15 30 49 76 107 144 190
export const VG = [Bz[1], Vg[0], Vg[1], Vg[2]];                                    // VERDIGRIS                    30 38 60 91
export const IR = Ir;                                                             // IRON                         11 25 42 69 107 161
export const OK = Wd;                                                             // OAK                          16 29 46 69 100 138
export const SO = [Dp[0], Dp[1], Dp[2], Ea[1], Ea[2]];                              // SOOT                         10 17 27 19 28
const ALL = [FB, TB, FG, GZ, ML, SH, LO, SA, BZ, VG, IR, OK, Dp, St, Lp, Hl, Mo, Mi, Fl, Fs, Ea, Vg, Sk, Cd, Ch, Bk, Gb, Dt, Rb, Ru, Fc, Rg, Cp, Wt, Mb], WH = new Map();
for (const R of ALL) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
// step a colour along its own (first registered) ramp: a hard band of shade, never noise
// the ramp a master colour was first registered on, and its index there
export const rampOf = (c) => WH.get(c);
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };
export const L = (c) => 0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255);

// ---- canvas: writes may wrap left-right (parallax strips); `flames` = flame cores (bgobj); `mask` clips every write -----------------------------------------
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.flames = []; this.L = []; this.mask = null; this.soft = new Set(); }
  X(x) { x = Math.floor(x); return this.wrap ? ((x % this.w) + this.w) % this.w : x; }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (!c) return this; if (this.mask && !this.mask(x, y)) return this; x = this.X(x); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = this.X(x); y = Math.floor(y); return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  del(x, y) { x = this.X(x); y = Math.floor(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = 0; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, f ? c(x + i, y + j) : c); return this; }
  hline(x0, x1, y, c) { if (x1 < x0) [x0, x1] = [x1, x0]; for (let x = x0; x <= x1; x++) this.px(x, y, typeof c === 'function' ? c(x, y) : c); return this; }
  vline(x, y0, y1, c) { if (y1 < y0) [y0, y1] = [y1, y0]; for (let y = y0; y <= y1; y++) this.px(x, y, typeof c === 'function' ? c(x, y) : c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) { const col = f ? c(x, y) : c; if (col) this.px(x, y, col); } } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = Math.floor(y0); y < y1; y++) for (let x = Math.floor(x0); x < x1; x++) { const c = this.get(x, y); if (c >>> 24) { const n = fn(c, x, y); if (n) this.px(x, y, n); } } }
  clip(inside, fn) { const m = this.mask; this.mask = m ? (x, y) => m(x, y) && inside(x, y) : inside; fn(); this.mask = m; }
  // a thick line rasterised at its own angle: each step stamps a w-wide square; c(x, y, t) may colour it
  seg(x0, y0, x1, y1, w, c) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5) + 1, f = typeof c === 'function'; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) { const px = Math.round(x - w / 2 + j), py = Math.round(y - w / 2 + k); this.px(px, py, f ? c(px, py, t) : c); } } return this; }
}
export const shade = (T, x0, y0, x1, y1, d = 1) => T.map(x0, y0, x1, y1, (c) => lit(c, -d));
// darken what is painted inside a polygon (a cast shadow), by d steps
export function shadowPoly(T, pts, d = 1) { const B = new Cv(T.w, T.h, T.wrap); B.poly(pts, 0xff000000); for (let y = 0; y < T.h; y++) for (let x = 0; x < T.w; x++) if (B.d[y * T.w + x] && T.d[y * T.w + x] >>> 24) T.d[y * T.w + x] = lit(T.d[y * T.w + x], -d); }

// ---- a bgobj: paint on a canvas, crop to what was painted, outline it in the bronze ink (selective), keep the flames -------------------------------------------
export function mk(w, h, fn, o = {}) { const T = new Cv(w, h); fn(T, w, h); const b = T.bounds(); const c = T.crop(b.x - 1, b.y - 1, b.w + 2, b.h + 1); if (o.outline !== false) outline(c, OL, T.soft.size ? { only: (x, y) => !T.soft.has((y + b.y - 1) * T.w + x + b.x - 1) } : {});
  // the foot is the lowest opaque row (the outline does not run under the foot)
  const f = T.flames.map(([x, y]) => [x - b.x + 1, y - b.y + 1]); return f.length ? { img: c, flames: f } : c; }

// ---- shading primitives -------------------------------------------------------------------------------------------------------------------------------------
// a block lit from the upper right: top row +lt, right column +1, left column and bottom row -1; fn(x, y) may add to the index
export function block(T, x0, y0, x1, y1, R, b, o = {}) { const lt = o.lt ?? 1.5; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { let t = b + (o.fn ? o.fn(x, y) : 0);
    if (y === y0 && o.top !== false) t += lt; else if (x === x1 - 1 && o.right !== false) t += 1; else if ((x === x0 && o.left !== false) || (y === y1 - 1 && o.bot !== false)) t -= 1; T.px(x, y, at(R, t)); } }
// oak: a horizontal member with grain along it (long broken streaks), checks (dark splits), a lit top arris and a dark underside
export function beam(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? OK, b = o.b ?? 2.6, sd = o.seed ?? 3, h = y1 - y0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const j = y - y0; let t = b;
    if (j === 0) t += o.lt ?? 1.6; else if (j === h - 1) t -= 1.1; else if (h > 4 && j === h - 2) t -= 0.4;
    if (j > 0 && j < h - 1) { const g = hash(Math.floor((x + hash(y, 0, sd) * 40) / (9 + hash(y, 1, sd) * 14)), y, sd + 1); if (g > 0.72) t -= 0.6; else if (g < 0.1) t += 0.5; }
    T.px(x, y, at(R, t)); }
  if (h >= 4 && o.checks !== false) for (let i = 0, n = Math.floor((x1 - x0) / 22); i < n; i++) { const cx = x0 + Math.floor(hash(i, 2, sd) * (x1 - x0 - 12)), cy = y0 + 1 + Math.floor(hash(i, 3, sd) * (h - 2)), len = 5 + Math.floor(hash(i, 4, sd) * 9);
    for (let k = 0; k < len; k++) T.px(cx + k, cy, at(R, b - 1.6)); if (cy - 1 > y0) T.px(cx + 1, cy - 1, at(R, b + 0.6)); }
  if (o.end) { const ex = o.end === 'r' ? x1 - 1 : x0; for (let y = y0; y < y1; y++) T.px(ex, y, at(R, b + (o.end === 'r' ? 0.8 : -1.2))); } }
// oak: a vertical member, grain up and down, lit right face, dark left
export function post(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? OK, b = o.b ?? 2.4, sd = o.seed ?? 5, w = x1 - x0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = x - x0; let t = b; if (i === w - 1) t += 1; else if (w > 3 && i === w - 2) t += 0.5; else if (i === 0) t -= 1;
    if (i > 0 && i < w - 1) { const g = hash(x, Math.floor((y + hash(x, 0, sd) * 40) / (10 + hash(x, 1, sd) * 14)), sd + 1); if (g > 0.74) t -= 0.6; else if (g < 0.08) t += 0.5; } T.px(x, y, at(R, t)); }
  if (o.top !== false) for (let x = x0; x < x1; x++) T.px(x, y0, at(R, b + 1.4));
  if (w >= 4) for (let i = 0, n = Math.floor((y1 - y0) / 26); i < n; i++) { const cy = y0 + 4 + Math.floor(hash(i, 2, sd) * (y1 - y0 - 14)), cx = x0 + 1 + Math.floor(hash(i, 3, sd) * (w - 2)), len = 5 + Math.floor(hash(i, 4, sd) * 8); for (let k = 0; k < len; k++) T.px(cx, cy + k, at(R, b - 1.6)); } }
// a timber strut rasterised at its own angle (w thick): the upper face lit, the lower dark, grain along it
export function strut(T, xa, ya, xb, yb, w = 4, o = {}) { const R = o.R ?? OK, b = o.b ?? 2.4, dx = xb - xa, dy = yb - ya, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len, sd = o.seed ?? 7;
  // n points to the side whose y is smaller (the upper face) when ny < 0
  const up = ny < 0 || (ny === 0 && nx > 0) ? 1 : -1;
  const x0 = Math.floor(Math.min(xa, xb) - w), x1 = Math.ceil(Math.max(xa, xb) + w), y0 = Math.floor(Math.min(ya, yb) - w), y1 = Math.ceil(Math.max(ya, yb) + w);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const px = x + 0.5 - xa, py = y + 0.5 - ya, s = (px * dx + py * dy) / len, d = (px * nx + py * ny) * up; if (s < 0 || s > len || Math.abs(d) > w / 2) continue;
    let t = b; if (d > w / 2 - 1) t += o.lt ?? 1.3; else if (d < -w / 2 + 1) t -= 1; else if (hash(Math.floor(s / 11), Math.round(d * 2), sd) > 0.75) t -= 0.5; T.px(x, y, at(R, t)); } }
// an iron rod or tie (1..2 px), lit on its upper side
export function rod(T, xa, ya, xb, yb, o = {}) { const R = o.R ?? IR, b = o.b ?? 2, w = o.w ?? 1, n = Math.ceil(Math.hypot(xb - xa, yb - ya) * 1.5) + 1;
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(xa + (xb - xa) * t), y = Math.round(ya + (yb - ya) * t); T.px(x, y, at(R, b + (w > 1 ? 1 : 0.4))); if (w > 1) T.px(x, y + 1, at(R, b - 0.6)); } }
// a nut or bolt head (2 x 2), lit corner up right
export function bolt(T, x, y, o = {}) { const R = o.R ?? IR, b = o.b ?? 2.2; T.px(x, y, at(R, b)); T.px(x + 1, y, at(R, b + 1.4)); T.px(x, y + 1, at(R, b - 1)); T.px(x + 1, y + 1, at(R, b)); }
// an iron strap across a member (vertical band w wide), with a bolt
export function strap(T, x, y0, y1, o = {}) { const R = o.R ?? IR, b = o.b ?? 2, w = o.w ?? 3; for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(R, b + (i === w - 1 ? 1 : i === 0 ? -0.6 : 0) + (y === y0 ? 1 : 0))); if (o.bolt !== false && y1 - y0 > 5) T.px(x + (w >> 1), y0 + ((y1 - y0) >> 1), at(R, b + 2)); }
// a chain hung straight (links alternate face and edge: 3 px per link)
export function chainV(T, x, y0, y1, o = {}) { const R = o.R ?? IR, b = o.b ?? 2; for (let y = y0, k = 0; y < y1; y += 3, k++) { if (k & 1) { T.px(x, y, at(R, b + 1)); T.px(x, y + 1, at(R, b)); T.px(x, y + 2, at(R, b - 1)); } else { T.px(x - 1, y, at(R, b)); T.px(x + 1, y, at(R, b + 1)); T.px(x - 1, y + 1, at(R, b - 1)); T.px(x + 1, y + 1, at(R, b + 0.5)); T.px(x, y + 2, at(R, b - 1)); T.px(x - 1, y + 2, at(R, b - 1)); T.px(x + 1, y + 2, at(R, b)); } } }
// a rope or chain in a sagging span
export function cord(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? IR, b = o.b ?? 2, sag = o.sag ?? 0, n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.6) + 1; let px = -1e9, py = 0;
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t + 4 * sag * t * (1 - t)); if (x === px && y === py) continue; px = x; py = y; T.px(x, y, at(R, b + ((i >> 1) & 1 ? 0.6 : -0.4))); } }

// ---- materials ------------------------------------------------------------------------------------------------------------------------------------------
// FIREBRICK in 8 px courses (the castle's norm), running bond of uneven lengths, buff faces held down, recessed dark joints, arrises chipped in clusters.
// MACRO: o.grey(x, y) 0..1 greys the brick toward the smoke family; o.soot(x, y) darkens; o.glaze(x, y) > 0.5 makes a glazed course (brown-black, cold sheen).
// MESO: brick by brick value (a few burnt-dark headers, a few paler new ones in a rebuilt patch o.patch [x0, y0, x1, y1]). MICRO: 2..3 px chips and spalls.
// the joints of one course: brick lengths drawn from lens; on a wrapping canvas (wrapW) the lengths are fitted to sum to the strip's width exactly, so the
// course closes on itself; otherwise anchored at org and run to xEnd
const RE = new Map();
export function rowEdges(row, sd, lens, wrapW, org, xEnd) { const key = `${row}|${sd}|${lens}|${wrapW}|${org}`; let e = RE.get(key); if (e && (wrapW || e[e.length - 1] > xEnd)) return e; e = [];
  if (wrapW) { const sh = Math.floor(hash(row, 3, sd) * 24); let x = -sh, k = 0; while (x < wrapW - sh) { e.push(x); x += lens[Math.floor(hash(row, k, sd + 9) * lens.length)]; k++; }
    // fit: stretch the last brick to close the course (if it got too long, split it)
    const last = e[e.length - 1], rest = wrapW - sh - last; if (rest > lens[lens.length - 1] + 4) e.push(last + Math.round(rest / 2)); e.push(wrapW - sh); const out = e.map((v) => v); out.push(out[1] + wrapW); out.unshift(out[out.length - 3] - wrapW);
    // edges in [0, w): shift so every brick is described from its own start; a brick spanning 0 is reported from its negative start
    e = out; }
  else { let x = org - 60 + Math.floor(hash(row, 3, sd) * 40), k = 0; while (x < xEnd + 40) { e.push(x); x += lens[Math.floor(hash(row, k, sd + 9) * lens.length)]; k++; } e.push(x); }
  RE.set(key, e); return e; }
export function firebrick(T, x0, y0, x1, y1, o = {}) { const ch = o.ch ?? 8, sd = o.seed ?? 1, ref = o.ref ?? y1, b = o.b ?? 3, ox = o.ox ?? 0;
  const lens = o.lens ?? [16, 18, 20, 22, 26];
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / ch), ry = d - row * ch;   // ry 0 = the joint under the course
    const edges = rowEdges(row, sd, lens, T.wrap ? T.w : 0, o.org ?? 0, x1 + ox);
    for (let x = x0; x < x1; x++) { const xx = T.wrap ? pmod(x + ox, T.w) : x + ox; let e = 0, lo = 0, hi = edges.length - 2; while (lo <= hi) { const m = (lo + hi) >> 1; if (edges[m] <= xx) { e = m; lo = m + 1; } else hi = m - 1; }
      const bx0 = edges[e], lx = xx - bx0, bw = edges[e + 1] - bx0, bk = T.wrap ? pmod(bx0, T.w) : bx0, id = hash(bk, row, sd + 2);
      const inPatch = o.patch && x >= o.patch[0] && x < o.patch[2] && y >= o.patch[1] && y < o.patch[3];
      const gl = o.glaze ? o.glaze(x, y) : 0, gr = o.grey ? o.grey(x, y) : 0, so = o.soot ? o.soot(x, y) : 0, mac = (pf(x, y, sd + 13) - 0.5) * 0.9;
      const R = gr + (hash(bk, row, sd + 5) - 0.5) * 0.25 > 0.55 ? FG : id < 0.2 + (o.toast ?? 0) ? TB : (o.base ?? FB);
      let t = b + mac + (id > 0.9 ? 0.4 : 0) + (inPatch ? 0.6 : 0) - so * 1.5;
      if (ry === 0 || lx === 0) { T.px(x, y, at(FB, Math.min(b - 0.9, t - (o.jd ?? 1)))); continue; }                       // the thin fireclay joint, recessed
      const proud = hash(bk, row, sd + 7) > 0.6; if (ry === ch - 1 && proud && lx > 1) t += 0.8;                   // a proud brick's lit top arris
      if (lx === bw - 1 && proud) t += 0.4;
      const cx = hash(bk, row, sd + 11); if (cx > 0.8 && ry >= ch - 3 && lx >= 2 + Math.floor(cx * 8) && lx < 5 + Math.floor(cx * 8)) t -= 1.3;   // a chipped arris
      if (cx < 0.1 && ry <= 3 && ry >= 1 && lx > bw - 5) t -= 1.1;
      if (gl > 0.5) { const sheen = ry === ch - 1 || (lx > bw - 4 && ry > ch - 4); T.px(x, y, sheen && hash(bk, row, sd + 4) > 0.4 ? SH[1] : at(GZ, 2.6 + (gl - 0.5) * 2 - (lx === 1 ? 0.6 : 0))); continue; }
      T.px(x, y, at(R, t)); } } }
// heat-GLAZE runs over a wall: from a source band (y0) the fused glaze runs down in tongues of uneven length; each tongue ends in a fat vitreous drip with a
// cold sheen dot; the run's own right edge catches a 1 px sheen (light from the upper right)
export function glazeRuns(T, x0, x1, y0, o = {}) { const sd = o.seed ?? 3, maxL = o.len ?? 40, dens = o.dens ?? 0.5;
  for (let x = x0; x < x1; x++) { const n = pn(x, 0, 8, 1, sd) * 0.6 + pn(x, 0, 32, 1, sd + 1) * 0.4; if (n < 1 - dens) continue; const len = Math.round(maxL * ((n - (1 - dens)) / dens) * (0.5 + hash(x >> 2, 0, sd + 2) * 0.5));
    for (let j = 0; j < len; j++) { const y = y0 + j; if (!T.a(x, y)) continue; const edgeR = pn(x + 1, 0, 8, 1, sd) * 0.6 + pn(x + 1, 0, 32, 1, sd + 1) * 0.4 < 1 - dens; T.px(x, y, at(GZ, (j < 3 ? 3.2 : 2.3) + (edgeR ? 0.9 : 0))); if (edgeR && j > 2 && j % 9 === 4) T.px(x, y, SH[1]); }
    // the drip at a tongue's end (where the neighbours are shorter)
    if (len > 6 && hash(x, 7, sd) > 0.7) { const y = y0 + len; T.px(x, y, at(GZ, 2.4)); T.px(x - 1, y, at(GZ, 2)); T.px(x, y + 1, at(GZ, 1.4)); T.px(x, y - 1, SH[0]); } } }
// a soot fan rising from an opening (cx, y) up and out: darkens in hard steps, broken by the courses
export function sootFan(T, cx, y, w, h, o = {}) { const sd = o.seed ?? 5; for (let j = 0; j < h; j++) { const q = j / h, hw = w / 2 * (0.5 + q * 0.9); for (let x = Math.floor(cx - hw); x <= cx + hw; x++) { const e = Math.abs(x + 0.5 - cx) / hw, v = (1 - q) * (1 - e * e) * 1.8 + (pn(x, y - j, 8, 8, sd) - 0.5) * 0.8; if (v < 0.35) continue; const c = T.get(x, y - j); if (c >>> 24) T.px(x, y - j, lit(c, v > 1.1 ? -2 : -1)); } } }
// LOAM: plaster over brick, smoothed with a board: long horizontal sweep marks, shrinkage cracks in a net of short runs, a darker damp foot
export function loam(T, x0, y0, x1, y1, o = {}) { const b = o.b ?? 3.4, sd = o.seed ?? 9, LR = o.R ?? LO;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { let t = b + (pf(x, y, sd) - 0.5) * 1.6; const sw = pn(x, y, 64, 3, sd + 4); if (sw > 0.72) t += 0.5; else if (sw < 0.2) t -= 0.4; if (o.damp && y > y1 - o.damp) t -= 0.8 + (hash(x >> 2, y >> 1, sd) > 0.6 ? 0.4 : 0); T.px(x, y, at(LR, t)); }
  // shrinkage cracks: short angled runs joining into cells
  const n = Math.floor((x1 - x0) * (y1 - y0) / (o.crackArea ?? 900)); for (let i = 0; i < n; i++) { let x = x0 + hash(i, 1, sd) * (x1 - x0), y = y0 + hash(i, 2, sd) * (y1 - y0), a = hash(i, 3, sd) * 6.283; const len = 5 + hash(i, 4, sd) * 10;
    for (let k = 0; k < len; k++) { x += Math.cos(a); y += Math.sin(a) * 0.7; a += (hash(i, k, sd + 6) - 0.5) * 0.9; if (x < x0 || x >= x1 || y < y0 || y >= y1) break; T.px(x, y, at(LR, b - 2)); if (k % 3 === 0) T.px(x, y + 1, at(LR, b + 0.8)); } } }
// moulding SAND in a heap: a ridge whose slope sits at the angle of repose, a lit crest, layered value, lumps; returns the top line
export function sandHeap(T, cx, yb, w, h, o = {}) { const R = o.R ?? SA, b = o.b ?? 2.3, sd = o.seed ?? 6, hw = w / 2, tops = [];
  for (let x = Math.floor(cx - hw); x <= cx + hw; x++) { const u = (x + 0.5 - cx) / hw, prof = Math.max(0, 1 - Math.abs(u) ** (o.pow ?? 1.25)), top = Math.round(yb - h * prof - (pn(x, 0, 8, 1, sd) - 0.5) * 3 * prof); tops.push([x, top]);
    for (let y = top; y < yb; y++) { const d = y - top; let t = b + (d === 0 ? 1.4 : d === 1 ? 0.7 : 0) + (u > 0.15 ? 0.5 : u < -0.4 ? -0.6 : 0) - (y > yb - 3 ? 0.6 : 0); if (d > 2 && pn(x, y, 8, 4, sd + 2) > 0.74) t -= 0.7; T.px(x, y, at(R, t)); } }
  return tops; }

// ---- the BELL: one profile for every bell in the wing (church bell proportions: mouth D = 1.25 h, crown plate 0.42 D, a concave waist, the sound bow
// flaring to the lip), turned in hard bands lit from the upper right; mouldings at the shoulder, an inscription band of worn strokes (never letters), a
// double fillet at the waist, two lines on the sound bow. o.kind: 'bronze' (dull new metal) | 'old' (verdigris run down from the shoulder) | 'cope' (the
// mould's loam shell over it, iron bands, lifting ears) | 'core' (the brick-and-loam core) | 'pattern' (a loam false bell). o.inv: mouth up (on the lathe).
// o.crack: x offset of a crack from the lip; o.broken: [u0, u1, depth] a piece broken out of the sound bow. o.canons: the crown's loops. Returns the geometry.
export const bellF = (t) => t < 0.08 ? 0.42 + 0.08 * Math.sqrt(t / 0.08) : t < 0.62 ? 0.5 + 0.075 * ((t - 0.08) / 0.54) ** 1.8 : t < 0.93 ? 0.575 + 0.41 * ((t - 0.62) / 0.31) ** 2.1 : 0.985 + (t - 0.93) * 0.2;
export function bell(T, cx, yb, h, o = {}) { const kind = o.kind ?? 'bronze', D = o.D ?? h * 1.25, inv = !!o.inv, sd = o.seed ?? 4, metal = kind === 'bronze' || kind === 'old' || kind === 'weathered';
  const R = metal ? BZ : kind === 'wood' ? OK : kind === 'pattern' ? LO : ML, b = o.b ?? (kind === 'wood' ? 2.6 : kind === 'cope' ? 2.8 : kind === 'core' ? 2.9 : kind === 'pattern' ? 3.5 : 2.5);
  const top = yb - h, hwAt = (t) => (D / 2) * bellF(cl(t, 0, 1)) + (o.grow ?? 0);
  const rowT = (y) => { const t = (y + 0.5 - top) / h; return inv ? 1 - t : t; };
  const mould = [0.085, 0.24, 0.6, 0.64, 0.86, 0.895];
  for (let y = top; y < yb; y++) { const t = rowT(y), hw = hwAt(t), slope = (hwAt(t + 0.02) - hwAt(t - 0.02)) / (0.04 * h);
    for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; if (Math.abs(u) > 1) continue;
      let v = u > 0.9 ? 0.6 : u > 0.38 ? 1.6 : u > -0.1 ? 0.6 : u > -0.62 ? -0.3 : u > -0.93 ? -1.1 : -0.6;
      if (u > -0.4) v += cl(slope, 0, 2.2) * 0.45;                                                        // where the profile flares out it faces the light
      if (t < 0.035) v += 1.2;                                                                              // the crown plate's top
      if (metal && u > 0.48 && u < 0.74 && ((t > 0.03 && t < 0.075) || (t > 0.8 && t < 0.86))) v += 0.9;   // two glints: the shoulder and the sound bow
      let c = at(R, b + v);
      for (const m of mould) { const my = top + (inv ? 1 - m : m) * h; if (Math.abs(y + 0.5 - my) < 0.5) c = at(R, b + v + 0.9); else if (Math.abs(y + 0.5 - (my + (inv ? -1 : 1))) < 0.5) c = at(R, b + v - 1.1); }
      // the inscription band: worn strokes in word-like clusters, never letters
      if (t > 0.125 && t < 0.205 && kind !== 'core' && kind !== 'cope' && kind !== 'wood' && Math.abs(u) < 0.84) { const xx = x - cx + 300, wd = Math.floor(xx / 11); if (hash(wd, 1, sd) > 0.3 && xx % 11 < 8 && hash(xx >> 1, Math.floor(t * 50), sd) > 0.58) c = at(R, b + v + (hash(xx, 7, sd) > 0.5 ? 0.7 : -0.7)); }
      if (kind === 'old') { // verdigris: a crust under the shoulder and below each moulding, run down in uneven streaks where rain went; bare bronze shows through
        const st = pn(x * 2, 0, 16, 1, sd) * 0.55 + hash(x >> 1, 0, sd + 1) * 0.45, runs = [[0.09, 0.1 + st * 0.55], [0.64, 0.66 + st * 0.18]]; let pat = false;
        for (const [a0, a1] of runs) if (t > a0 && t < a1) pat = true; if (pf(x * 2, y * 2, sd + 3) > 0.6 && t > 0.08) pat = true; if (pf(x * 3, y * 3, sd + 9) < 0.28) pat = false;
        if (pat && Math.abs(u) < 0.97) c = at(VG, 1.2 + (u > 0.38 ? 1 : u < -0.6 ? -0.5 : 0.3) + (t < 0.035 ? 1 : 0)); }
      if (kind === 'weathered') { // verdigris RUN in streaks DOWN (as the bell now stands) from under its bands, each its own length, narrowing to a pixel; broken crusts under the bands; bronze between
        const xo = x - Math.round(cx) + 400, g = Math.floor(xo / 3), o3 = xo % 3, w2 = hash(g, 3, sd) > 0.5 ? 2 : 1, dn = inv ? -1 : 1;
        let streak = false, pool = false;
        for (const [i, s0] of (inv ? [0.855, 0.595] : [0.095, 0.65]).entries()) { const L0 = (0.07 + hash(g, 1 + i * 5, sd) * (i ? 0.16 : 0.3)), d = (t - s0) * dn;
          if (hash(g, i * 7, sd) > (i ? 0.72 : 0.58) && d > 0 && d < L0 && (o3 === 0 || (o3 < w2 && d < L0 * 0.5))) streak = true; }
        for (const m of (inv ? [0.86, 0.6, 0.24] : [0.085, 0.24, 0.64])) { const d = (t - m) * dn; if (d > 0.004 && d < 0.016 + pn(x, 0, 12, 1, sd) * 0.014 && hash(Math.floor(xo / 4), 9, sd + Math.round(m * 100)) > 0.3) pool = true; }
        if ((streak || pool) && Math.abs(u) < 0.97) c = at(VG, 1.2 + (u > 0.38 ? 0.9 : u < -0.6 ? -0.6 : 0.2)); }
      if (kind === 'core') { // a smooth skin of dried loam; where it has flaked, the brick courses of the dome show through
        const fl = pf(x * 2, y * 2, sd + 5) > 0.66; if (fl) { const ry = Math.floor((yb - y) / 4); c = (yb - y) % 4 === 0 ? at(FB, 1.2) : at(hash(Math.floor((x + ry * 5) / 7), ry, sd) > 0.6 ? TB : FB, 2.4 + v * 0.6); } else if (pn(x, y, 8, 3, sd) > 0.8) c = at(R, b + v + 0.6); }
      if (kind === 'wood') { if ((Math.floor(y - top) % 6) === 5) c = at(R, b + v - 1.2); else if (hash(Math.floor(x / 3), Math.floor((y - top) / 6), sd) > 0.82) c = at(R, b + v - 0.5); }
      if (kind === 'cope' || kind === 'pattern') { if (pf(x * 2, y * 2, sd) > 0.62) c = at(R, b + v - 0.6); }
      T.px(x, y, c); } }
  // the lip: a turned band (the only bright new metal) on a bronze bell
  const ly = inv ? top + 1 : yb - 2; if (kind === 'bronze' && o.turned) for (let x = Math.floor(cx - hwAt(0.99)) + 1; x < cx + hwAt(0.99) - 1; x++) { const u = (x + 0.5 - cx) / hwAt(0.99); T.px(x, ly, at(BZ, u > 0.3 ? 5 : u > -0.4 ? 4 : 3)); }
  // the canons: a central loop (the argent) and a loop to either side a step behind, side-on
  if (o.canons !== false && metal) { const dir = inv ? 1 : -1, y0 = inv ? yb : top, th = Math.max(2, Math.round(h * 0.04));
    const loop = (lx, ro, hh, bb) => { const ri = ro - th, cy = hh - ro; for (let j = 0; j < hh; j++) for (let x = Math.floor(lx - ro); x <= lx + ro; x++) { const ax = Math.abs(x + 0.5 - lx), q = j + 0.5;
        const inO = q <= cy ? ax <= ro : Math.hypot(ax, q - cy) <= ro, inI = q <= cy ? ax < ri : Math.hypot(ax, q - cy) < ri; if (!inO || inI) continue; const u = (x + 0.5 - lx) / ro;
        T.px(x, y0 + dir * (j + 1) + (inv ? -1 : 0), at(R, bb + (u > 0.25 ? 1.4 : u < -0.35 ? -0.8 : 0.4) + (q > hh - th ? 0.8 : 0))); } };
    const s = Math.max(4, Math.round(h * 0.13)); loop(cx - D * 0.11, Math.max(2.5, D * 0.055), Math.round(s * 0.78), b - 0.6); loop(cx + D * 0.11, Math.max(2.5, D * 0.055), Math.round(s * 0.78), b - 0.3); loop(cx, Math.max(3, D * 0.075), s, b); }
  // a crack from the lip up: jagged dark, the lit lip of each step to its right
  if (o.crack != null) { let x = cx + o.crack, y = inv ? top : yb - 1; const len = Math.round(h * (o.crackLen ?? 0.55)); for (let k = 0; k < len; k++) { T.px(x, y, at(R, 0.4)); if (T.a(x + 1, y)) T.px(x + 1, y, at(R, b + 1.6)); y += inv ? 1 : -1; if (hash(k, 1, sd) > 0.62) x += hash(k, 2, sd) > 0.5 ? 1 : -1; } }
  // a piece broken out of the sound bow: gone (alpha) at the lip, the wall's thickness lit along the break, the dark inside of the bell behind
  if (o.broken) { const [u0, u1, dep] = o.broken, x0 = cx + u0 * D / 2, x1 = cx + u1 * D / 2, yl = inv ? top : yb;
    for (let x = Math.floor(x0); x < x1; x++) { const q = (x + 0.5 - x0) / (x1 - x0), dd = Math.round(h * dep * Math.sin(q * Math.PI) ** 0.7 * (0.75 + hash(x >> 1, 3, sd) * 0.25)); for (let j = 0; j < dd; j++) { const y = inv ? yl + j : yl - 1 - j; if (j < 2 && q > 0.08 && q < 0.92) T.del(x, y); else if (j < dd - 2) T.px(x, y, at(BZ, 0.6)); else T.px(x, y, at(R, b + 1.8)); } } }
  return { top, D, hw: hwAt, cx, yb, h }; }
// the cope's loam shell over a bell form: the profile grown by g px, iron bands, two lifting ears and a pouring cup at the crown
export function cope(T, cx, yb, h, o = {}) { const g = o.g ?? Math.max(3, Math.round(h * 0.08)), D = h * 1.25; const geo = bell(T, cx, yb, h + g, { kind: 'cope', D: D + g * 2, canons: false, seed: o.seed, b: o.b });
  const top = yb - h - g; for (const t of o.bands ?? [0.3, 0.62, 0.88]) { const y = Math.round(top + t * (h + g)), hw = geo.hw(t); for (let x = Math.floor(cx - hw) - 1; x <= cx + hw; x++) { const u = (x + 0.5 - cx) / hw; T.px(x, y, at(IR, u > 0.4 ? 3.2 : u > -0.4 ? 2.4 : 1.4)); T.px(x, y + 1, at(IR, u > 0.4 ? 2.2 : 1.2)); } }
  for (const s of [-1, 1]) { const ex = cx + s * (geo.hw(0.15) + 1), ey = top + Math.round((h + g) * 0.12); for (let j = -3; j <= 3; j++) for (let i = 0; i < 4; i++) { const x = ex + s * i, r = Math.hypot(i - 1.5, j); if (r > 3.2 || r < 1.4) continue; T.px(x, ey + j, at(IR, 2 + (j < 0 ? 1 : 0))); } }
  // the pouring cup and riser at the crown
  block(T, cx - 5, top - 6, cx + 5, top + 1, LO, (o.b ?? 3.3) - 0.2); T.rect(cx - 2, top - 5, 4, 2, at(LO, 0.6)); block(T, cx + 7, top - 4, cx + 10, top + 1, LO, (o.b ?? 3.3) - 0.4);
  return geo; }

// ---- the HEADSTOCK and STRAPS a bell hangs from: an oak stock across the crown, iron straps down over the canons, bolted; gudgeons at the ends ---------------
export function headstock(T, cx, yTop, w, o = {}) { const h = o.h ?? 8; beam(T, cx - w / 2, yTop, cx + w / 2, yTop + h, { b: o.b ?? 2.4, seed: o.seed ?? 31 });
  for (const s of [-1, 1]) { const x = Math.round(cx + s * (w / 2 - 6)) - 1; strap(T, x, yTop - 1, yTop + h + (o.drop ?? 6), { b: 1.8 }); }
  for (const s of [-1, 1]) { const gx = Math.round(cx + s * (w / 2 + 1)); T.rect(gx - 1, yTop + 2, 3, 3, at(IR, 2)); T.px(gx + 1, yTop + 2, at(IR, 4)); } }

// ---- the BELL FRAME: oak sills on a stone plinth, posts tenoned into them, the cap beam the bell's gudgeons bear on, long raking braces pegged at both ends,
// iron dogs at the joints. Side-on: the posts at x0 and x1, the bell hung between.
export function bellFrame(T, x0, x1, yb, yCap, o = {}) { const pw = o.pw ?? 11, b = o.b ?? 2.4, sd = o.seed ?? 21;
  // the sill and its plinth
  if (o.plinth !== false) block(T, x0 - 10, yb - 6, x1 + 10, yb, FB, (o.pb ?? 2.6), { fn: (x, y) => ((x - x0) % 23 === 0 ? -1.6 : 0) });
  beam(T, x0 - 8, yb - 12, x1 + 8, yb - 6, { b: b - 0.2, seed: sd });
  for (const px of [x0, x1 - pw]) post(T, px, yCap + 6, px + pw, yb - 12, { b, seed: sd + px });
  beam(T, x0 - 6, yCap, x1 + 6, yCap + 8, { b: b + 0.2, seed: sd + 3 });
  // the raking braces from the sill to the posts, and the knee braces under the cap
  const kb = Math.min(26, (x1 - x0) * 0.18);
  strut(T, x0 - 6, yb - 12, x0 + pw / 2, yb - 12 - (yb - yCap) * 0.45, 5, { b: b - 0.3, seed: sd + 5 }); strut(T, x1 + 6, yb - 12, x1 - pw / 2, yb - 12 - (yb - yCap) * 0.45, 5, { b: b - 0.3, seed: sd + 6 });
  strut(T, x0 + pw, yCap + 8 + kb, x0 + pw + kb, yCap + 8, 4, { b, seed: sd + 7 }); strut(T, x1 - pw, yCap + 8 + kb, x1 - pw - kb, yCap + 8, 4, { b, seed: sd + 8 });
  // iron dogs and pegs at the joints
  for (const px of [x0, x1 - pw]) { bolt(T, px + 2, yCap + 2); bolt(T, px + pw - 4, yCap + 2); bolt(T, px + 2, yb - 10); }
  return { yCap }; }

// ---- a high louvred VENT in a wall: a firebrick arch head, iron louvre blades sloping down outward, the moon's cold between them (light from upper right) -----
export function vent(T, cx, y0, w, h, o = {}) { const hw = w / 2, sp = o.sp ?? 4;
  for (let y = y0; y < y0 + h; y++) for (let x = Math.floor(cx - hw); x < cx + hw; x++) { const dy = y0 + hw * 0.6 - y; if (dy > 0 && Math.hypot(x + 0.5 - cx, dy) > hw) continue; const j = (y - y0) % sp, cold = o.night ?? Mi[0];
    T.px(x, y, j === 0 ? at(IR, 2.6) : j === 1 ? at(IR, 1.4) : j === sp - 1 && x > cx - hw * 0.3 ? cold : at(Dp, 1)); }
  // the arch ring and sill
  for (let a = 0; a <= 32; a++) { const th = Math.PI * a / 32, x = Math.round(cx + Math.cos(th) * (hw + 1)), y = Math.round(y0 + hw * 0.6 - Math.sin(th) * (hw + 1)); T.px(x, y, at(FB, a < 12 ? 4.5 : 3)); T.px(x, y - 1, at(FB, 2.6)); }
  block(T, Math.round(cx - hw - 2), y0 + h, Math.round(cx + hw + 2), y0 + h + 3, FB, 3.2); }

// ---- masonry pieces ---------------------------------------------------------------------------------------------------------------------------------------
// a firebrick PIER (x0..x1, y0..yb): the courses, a lit right arris, a dark left one, a chamfered plinth and an impost band of bricks on edge at o.imp
export function pier(T, x0, x1, y0, yb, o = {}) { const b = o.b ?? 2.8; firebrick(T, x0, y0, x1, yb, { b, seed: o.seed ?? x0, ref: yb, lens: o.lens ?? [10, 12, 14], soot: o.soot, grey: o.grey, glaze: o.glaze });
  for (let y = y0; y < yb; y++) { T.px(x1 - 1, y, at(FB, b + 1.4 - ((yb - y) % 8 === 0 ? 1.4 : 0))); T.px(x0, y, at(FB, b - 1.2)); }
  if (o.plinth !== false) { block(T, x0 - 2, yb - 10, x1 + 2, yb, FB, b - 0.3, { lt: 1 }); for (let x = x0 - 2; x < x1 + 2; x += 6) T.px(x, yb - 5, at(FB, b - 1.6)); }
  if (o.imp) { block(T, x0 - 3, o.imp, x1 + 3, o.imp + 5, FB, b + 0.4, { lt: 1.2 }); for (let x = x0 - 3; x < x1 + 3; x += 4) T.vline(x, o.imp + 1, o.imp + 4, at(FB, b - 1)); } }
// a round or segmental ARCH of firebrick voussoirs (radial joints, rings of bricks on edge), springing at ys, opening half-width hw, ring thickness th;
// o.seg: rise as a fraction of the half-width (1 = round); the opening below the arch is left to the caller
export function archRing(T, cx, ys, hw, th = 8, o = {}) { const rise = (o.seg ?? 1) * hw, R0 = (hw * hw + rise * rise) / (2 * rise), cy = ys - rise + R0, b = o.b ?? 3, n = Math.max(7, Math.round(Math.PI * (R0 + th / 2) / 5));
  const a0 = Math.asin(cl(hw / R0, -1, 1)), x0 = Math.floor(cx - hw - th - 2), x1 = Math.ceil(cx + hw + th + 2), y0 = Math.floor(cy - R0 - th - 1);
  for (let y = y0; y <= ys + 1; y++) for (let x = x0; x <= x1; x++) { const dx = x + 0.5 - cx, dy = cy - (y + 0.5), r = Math.hypot(dx, dy); if (r < R0 || r > R0 + th) continue; const ang = Math.atan2(dx, dy); if (Math.abs(ang) > a0 + 0.02) continue;
    const k = (ang + a0) / (2 * a0) * n, kf = k - Math.floor(k); let t = b + (dx > hw * 0.2 ? 0.6 : dx < -hw * 0.5 ? -0.6 : 0) + (r > R0 + th - 1 ? 0.8 : r < R0 + 1 ? -0.6 : 0) + (hash(Math.floor(k), 1, o.seed ?? 3) > 0.8 ? -0.6 : 0);
    if (kf < 1.2 / ((R0 + th / 2) * 2 * a0 / n)) t = b - 1.6; if (o.glaze && dy > rise * 0.4 && hash(Math.floor(k), 2, o.seed ?? 3) > 0.4) { T.px(x, y, at(GZ, 2.6 + (r > R0 + th - 1 ? 1 : 0))); continue; } T.px(x, y, at(FB, t)); }
  return { R0, cy, a0 }; }
// the dark of an opening: an arched hole (round head) filled by fill(x, y) or a flat deep tone; returns a test function
export function hole(T, cx, ys, hw, yb, fill, o = {}) { const rise = (o.seg ?? 1) * hw, R0 = (hw * hw + rise * rise) / (2 * rise), cy = ys - rise + R0; const inside = (x, y) => { const dx = x + 0.5 - cx; if (Math.abs(dx) > hw || y >= yb) return false; if (y >= ys) return true; return Math.hypot(dx, cy - (y + 0.5)) <= R0 && y >= ys - rise; };
  for (let y = Math.floor(ys - rise); y < yb; y++) for (let x = Math.floor(cx - hw); x <= cx + hw; x++) if (inside(x, y)) T.px(x, y, typeof fill === 'function' ? fill(x, y) : fill ?? Dp[0]); return inside; }

// ---- IRON on masonry --------------------------------------------------------------------------------------------------------------------------------------
// a BUCKSTAY: a vertical cast-iron I-section (5 px: flange, web, flange) bolted up a furnace's side; its right flange lit
export function buckstay(T, x, y0, yb, o = {}) { const b = o.b ?? 2; for (let y = y0; y < yb; y++) { T.px(x, y, at(IR, b - 0.6)); T.px(x + 1, y, at(IR, b - 1.2)); T.px(x + 2, y, at(IR, b - 0.4)); T.px(x + 3, y, at(IR, b + 0.6)); T.px(x + 4, y, at(IR, b + 1.4)); }
  for (let x2 = x - 1; x2 < x + 6; x2++) { T.px(x2, y0, at(IR, b + 1.6)); T.px(x2, y0 + 1, at(IR, b)); } for (const yy of o.bolts ?? []) bolt(T, x + 1, yy, { b: b + 0.4 }); }
// an IRON DOOR in a cast frame (w x h): plate with a lap band, hinge straps to the left, a latch bar, a peep sight (lit if o.peep is 'hot'), rivets
export function ironDoor(T, x, y, w, h, o = {}) { const b = o.b ?? 2; block(T, x - 2, y - 2, x + w + 2, y + h + 2, IR, b - 0.6, { lt: 1.2 });
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (i === w - 1 ? 0.8 : i === 0 ? -0.6 : 0) + (j === 0 ? 1 : 0) + (pf(x + i, y + j, 41) - 0.5) * 0.8; if (j === (h >> 1)) t -= 1; if (j === (h >> 1) + 1) t += 0.6; T.px(x + i, y + j, at(IR, t)); }
  for (const yy of [y + 2, y + h - 4]) { for (let i = -3; i < w * 0.6; i++) T.px(x + i, yy, at(IR, b + 1)); for (let i = -3; i < w * 0.6; i++) T.px(x + i, yy + 1, at(IR, b - 0.8)); }
  for (const [i, j] of [[1, 1], [w - 2, 1], [1, h - 2], [w - 2, h - 2]]) T.px(x + i, y + j, at(IR, b + 1.6));
  if (o.peep) { const px = x + Math.round(w * 0.62), py = y + Math.round(h * 0.28); T.rect(px, py, 3, 2, o.peep === 'hot' ? Fl[1] : Dp[0]); if (o.peep === 'hot') { T.px(px + 1, py, Fl[2]); T.flames.push([px + 1, py]); } T.hline(px - 1, px + 3, py - 1, at(IR, b + 1.2)); }
  // the soot fan the door's heat has drawn up the brick above it
  if (o.soot !== false) sootFan(T, x + w / 2, y - 3, w + 6, o.sootH ?? 18, { seed: x }); }
// a pulley wheel seen face on (r), spoked, on its pin; a chain over it
export function pulley(T, cx, cy, r, o = {}) { const b = o.b ?? 2; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r) continue; let t = b; if (d > r - 1.5) t += x + y < 0 ? -0.6 : 0.8; else if (d > r - 2.5) t -= 1.4; else if (d < 1.6) t += 1.2; else if (Math.abs(x) < 1 || Math.abs(y) < 1) t += 0.2; else t = -1;
    if (t >= 0) T.px(cx + x, cy + y, at(IR, t)); } }
// a counterweight block on a chain (iron, w x h)
export function weight(T, cx, y, w, h, o = {}) { block(T, Math.round(cx - w / 2), y, Math.round(cx + w / 2), y + h, IR, o.b ?? 1.8, { lt: 1.4 }); T.px(Math.round(cx), y - 1, at(IR, 2.6)); }

// ---- the REVERBERATORY FURNACE, side elevation: a long low firebrick body (the FIREBOX at the left end, taller, with the fire door and the ash pit; the
// HEARTH in the middle under a roof that falls toward the flue, so the flame is thrown down on the bath; the FLUE at the right end, out to the stack);
// cast-iron BUCKSTAYS bolted up its side at the corners and either side of each working door, tied over the top by rods with nuts; each working door lifted
// by a chain over a pulley on a beam carried by its two buckstays, to a counterweight; a tap hole with a clay plug and a cast runner spout low on the hearth.
// o.hot: the first working door is lifted a crack on the bright bath (a flames point); o.cold: no glow anywhere (being relined). Returns { x1, roofY }.
export function furnace(T, x0, yb, o = {}) { const Lf = o.L ?? 250, hb = o.h ?? 74, fx = o.fire ?? 62, x1 = x0 + Lf, b = o.b ?? 2.5, sd = o.seed ?? 51;
  const roofY = (x) => { if (x < x0 + fx) return yb - hb - 10; const q = cl((x - x0 - fx) / (Lf - fx), 0, 1); return Math.round(yb - hb + q * q * 14); };
  const glz = (xx, y) => (y > yb - 34 && y < yb - 10 && pn(xx, 0, 16, 1, sd) > 0.45 ? 0.9 : 0), soot = (xx, y) => cl(1 - (y - roofY(xx)) / 26, 0, 1) * 0.6;
  for (let x = x0; x < x1; x++) { const top = roofY(x); firebrick(T, x, top + 4, x + 1, yb - 8, { b, seed: sd, ref: yb, soot, glaze: glz });
    for (let y = top; y < top + 4; y++) T.px(x, y, at(FB, b + (y === top ? 1.5 : 0.2) - ((x - x0) % 4 === 0 ? 1.2 : 0))); }
  // the step where the firebox's crown meets the hearth roof
  for (let y = roofY(x0) ; y < roofY(x0 + fx); y++) T.px(x0 + fx, y, at(FB, b + 1.3));
  block(T, x0 - 4, yb - 8, x1 + 2, yb, FB, b - 0.8, { lt: 1 }); for (let x = x0 - 4; x < x1; x += 9 + (x % 3)) T.vline(x, yb - 7, yb - 1, at(FB, b - 2));
  // the firebox: fire door, the ash-pit arch under it, the ends of the grate bars between
  const fd = x0 + Math.round(fx / 2) - 11; ironDoor(T, fd, yb - hb - 2, 22, 20, { peep: o.cold ? 'dark' : 'hot', sootH: 16 });
  hole(T, fd + 11, yb - 17, 9, yb - 8, (x, y) => at(Dp, y > yb - 12 ? 1 : 0)); archRing(T, fd + 11, yb - 17, 9, 4, { b: b - 0.2, seg: 0.7 });
  for (let x = fd + 2; x < fd + 21; x += 3) { T.px(x, yb - 31, at(IR, 2.6)); T.px(x, yb - 30, at(IR, 1)); }
  // the working doors, their lifting gear, the soot and glaze each has drawn on the brick
  const doors = o.doors ?? [x0 + fx + 30, x0 + fx + Math.round((Lf - fx) * 0.58)], dyy = yb - 46;
  const bs = [x0 - 2, x0 + fx - 4, x1 - 6]; doors.forEach((dx, i) => { bs.push(dx - 8, dx + 28); });
  doors.forEach((dx, i) => { const lift = o.hot && !o.cold && i === 0 ? 6 : 0, dy = dyy, beamY = roofY(dx) - 22;
    if (lift) { for (let y = dy + 18 - lift; y < dy + 18; y++) for (let x = dx + 1; x < dx + 23; x++) T.px(x, y, at(Fl, y > dy + 15 ? 2 : (x & 3) === 0 ? 2 : 1)); T.flames.push([dx + 12, dy + 16]); }
    ironDoor(T, dx, dy - lift, 24, 18 - lift, { soot: false }); sootFan(T, dx + 12, dy - 4 - lift, 30, 16, { seed: dx });
    // the beam over the door, carried by the two buckstays that flank it; the pulley; the chain down to the door and the counterweight's
    for (let x = dx - 10; x < dx + 35; x++) { T.px(x, beamY, at(IR, 3)); T.px(x, beamY + 1, at(IR, 1.8)); T.px(x, beamY + 2, at(IR, 0.8)); }
    const px = dx + 12; pulley(T, px + 3, beamY + 4, 4); chainV(T, px, beamY + 7, dy - lift - 1); const wy = beamY + 22 + i * 5 + lift; chainV(T, px + 7, beamY + 7, wy); weight(T, px + 7, wy, 6, 11);
    T.rect(px - 1, dy - lift - 2, 3, 2, at(IR, 3)); });
  // the tap hole: a clay plug in a cast frame, a runner spout
  const tx = x0 + Math.round(fx + (Lf - fx) * 0.82); T.rect(tx - 4, yb - 20, 9, 8, at(IR, 1.6)); T.rect(tx - 2, yb - 18, 5, 4, at(LO, 3.2)); T.px(tx + 1, yb - 18, at(LO, 4.4));
  for (let i = 0; i < 12; i++) { T.px(tx + 5 + i, yb - 15 + (i >> 2), at(IR, 2.8)); T.px(tx + 5 + i, yb - 14 + (i >> 2), at(IR, 1.2)); }
  // buckstays and the tie-rods over the top
  bs.sort((a, c) => a - c); for (const x of bs) { const tall = doors.some((d) => x === d - 8 || x === d + 28); buckstay(T, x, (tall ? roofY(x + 2) - 22 : roofY(x + 2) - 7), yb - 8, { bolts: [yb - 26, roofY(x + 2) + 8] }); }
  for (let x = bs[0]; x < bs[bs.length - 1] + 5; x++) { const y = roofY(x) - 5; T.px(x, y, at(IR, 2.6)); T.px(x, y + 1, at(IR, 0.8)); }
  for (const x of bs) { const y = roofY(x + 2) - 6; T.rect(x + 1, y - 1, 3, 4, at(IR, 2)); T.px(x + 3, y - 1, at(IR, 3.6)); }
  // the flue: an arched brick conduit out of the far end at the roof, to the stack (o.flue = its length)
  if (o.flue) { const fy = roofY(x1 - 1); for (let x = x1; x < x1 + o.flue; x++) { firebrick(T, x, fy - 2, x + 1, fy + 22, { b: b - 0.2, seed: sd + 2, ref: fy + 22, soot: () => 0.3 }); T.px(x, fy - 3, at(FB, b + 1.4)); T.px(x, fy + 22, at(FB, b - 1.4)); } }
  return { x1, roofY }; }

// ---- the STACK: a square firebrick chimney on a plinth with a cleaning door, gently tapering, banded every ~34 px by iron straps bolted at the arrises,
// a corbelled crown that flares like a bell's lip (the wing's one ornament on it), a lightning rod. o.smoke: a plume drifting LEFT (the one wind).
export function stack(T, cx, yb, h, o = {}) { const w0 = o.w ?? 34, w1 = Math.round(w0 * 0.78), b = o.b ?? 2.6, sd = o.seed ?? 61, ytop = yb - h;
  const hwAt = (y) => (w0 + (w1 - w0) * ((yb - y) / h)) / 2;
  // the plinth
  block(T, Math.round(cx - w0 / 2 - 5), yb - 18, Math.round(cx + w0 / 2 + 5), yb, FB, b - 0.4, { lt: 1.2 }); block(T, Math.round(cx - w0 / 2 - 3), yb - 22, Math.round(cx + w0 / 2 + 3), yb - 18, FB, b + 0.4);
  // the shaft
  for (let y = ytop + 14; y < yb - 22; y++) { const hw = hwAt(y), xa = Math.round(cx - hw), xb = Math.round(cx + hw); firebrick(T, xa, y, xb, y + 1, { b, seed: sd, ref: yb, ox: -Math.round(cx), ch: o.ch ?? 8, lens: o.lens ?? [12, 14, 16], soot: (x, yy) => cl(1 - (yy - ytop) / 90, 0, 1) * 0.7 });
    T.px(xb - 1, y, at(FB, b + 1.3)); T.px(xb - 2, y, at(FB, b + 0.5)); T.px(xa, y, at(FB, b - 1.4)); }
  // iron bands
  for (let y = yb - 52; y > ytop + 24; y -= 34 + Math.round(hash(y, 1, sd) * 6)) { const hw = hwAt(y); for (let x = Math.round(cx - hw) - 1; x <= Math.round(cx + hw); x++) { T.px(x, y, at(IR, 2.6 + (x > cx ? 0.6 : -0.4))); T.px(x, y + 1, at(IR, 1.2)); } T.px(Math.round(cx + hw) - 2, y, at(IR, 4)); T.px(Math.round(cx - hw) + 1, y, at(IR, 3)); }
  // the crown: three corbelled courses stepping out, then a flared cap and its lip
  const hw = hwAt(ytop + 14); for (let k = 0; k < 3; k++) block(T, Math.round(cx - hw - k * 2), ytop + 14 - (k + 1) * 4, Math.round(cx + hw + k * 2), ytop + 14 - k * 4, FB, b + 0.3 - (k === 2 ? 0.6 : 0), { lt: 1.1 });
  for (let j = 0; j < 4; j++) { const ww = hw + 6 - j * 0.8; for (let x = Math.round(cx - ww); x < cx + ww; x++) T.px(x, ytop - j + 2, at(FB, b + (j === 3 ? 1.2 : 0) - (x < cx - ww * 0.5 ? 0.8 : 0))); }
  for (let x = Math.round(cx - hw - 2); x < cx + hw + 2; x++) T.px(x, ytop + 2, at(SO, 1));
  // the lightning rod and its strap
  T.vline(Math.round(cx + hw + 3), ytop - 14, yb - 22, at(IR, 2.2)); T.px(Math.round(cx + hw + 3), ytop - 15, at(IR, 3.6));
  // the cleaning door
  if (o.door !== false) ironDoor(T, Math.round(cx - 6), yb - 17, 12, 13, { soot: false, b: 1.6 });
  if (o.inlet) { const iy = o.inlet; hole(T, Math.round(cx - w0 / 2) + 6, iy, 6, iy + 14, Dp[0]); archRing(T, Math.round(cx - w0 / 2) + 6, iy, 6, 3, { b: b - 0.3 }); }
  if (o.smoke) plume(T, cx, ytop - 2, o.smoke); return { ytop, hwAt }; }
// ---- the GREAT STACK: a ROUND shaft of buff firebrick tapering up from a square pedestal; its courses run round it (the joints close up toward the
// edges as the shaft turns away), light from the upper right on the curve; iron hoops at irregular pitch, each a shallow arc (seen from below), one
// doubled where the shaft was mended; a corbelled crown of four oversailing courses under a cap with its soot lip; the lightning rod; o.smoke a plume
export const BF = [Dp[1], Fc[0], Fc[1], Ch[0], Fc[2], Ch[1], Fc[3], Ch[2]];          // BUFF firebrick (fleshC shade, creamH lit) 17 27 55 69 89 109 130 152
export function roundStack(T, cx, yb, h, o = {}) { const r0 = o.r ?? 20, r1 = Math.round(r0 * 0.68), b = o.b ?? 3, sd = o.seed ?? 5, ytop = yb - h, cr = ytop + 18;
  const rAt = (y) => r0 + (r1 - r0) * (yb - y) / h;
  const course = (x, y, r, k0, soot) => { const u = (x + 0.5 - cx) / r; if (Math.abs(u) > 1) return; const a = Math.asin(u), lam = Math.cos(a - 0.8), row = Math.floor((yb - y) / 4);
    const s0 = a * r + (row & 1) * 4.5, s1 = Math.asin(cl((x - 0.5 - cx) / r, -1, 1)) * r + (row & 1) * 4.5, joint = Math.floor(s0 / 9) !== Math.floor(s1 / 9);
    let t = k0 - 1.4 + lam * 2.2 + (hash(Math.floor(s0 / 9), row, sd) - 0.5) * 0.7 - soot; if ((yb - y) % 4 === 0 || joint) t -= 1.1; if (u > 0.9) t += 0.6; if (u < -0.9) t -= 0.6;
    T.px(x, y, at(BF, t)); };
  for (let y = cr; y < yb; y++) { const r = rAt(y), soot = cl(1 - (y - cr) / 70, 0, 1) * 1.1; for (let x = Math.floor(cx - r); x < Math.ceil(cx + r); x++) course(x, y, r, b, soot); }
  // the hoops: irregular pitch; each a 2 px band, its middle a pixel higher than its ends; a strap bolt on the lit side; one doubled
  let y = yb - 26 - Math.round(hash(1, 1, sd) * 8), k = 0; while (y > cr + 14) { const r = rAt(y), dbl = k === 2;
    for (let x = Math.floor(cx - r) - 1; x <= Math.ceil(cx + r); x++) { const u = cl((x + 0.5 - cx) / r, -1, 1), yy = y - Math.round((1 - u * u) * 1.6); T.px(x, yy, at(IR, 2.6 + (u > 0.2 ? 0.8 : u < -0.5 ? -0.8 : 0))); T.px(x, yy + 1, at(IR, 1.2));
      if (dbl) { T.px(x, yy - 4, at(IR, 2.2 + (u > 0.2 ? 0.8 : -0.4))); T.px(x, yy - 3, at(IR, 1)); } }
    T.px(Math.round(cx + r * 0.62), y - 2, at(IR, 4)); y -= 24 + Math.round(hash(k, 3, sd) * 22); k++; }
  // the crown: four courses oversailing a pixel or two each, then the cap and its lip
  const rc = rAt(cr); for (let j = 0; j < 4; j++) { const r = rc + [1, 2, 4, 5][j]; for (let yy = cr - (j + 1) * 3; yy < cr - j * 3; yy++) for (let x = Math.floor(cx - r); x < Math.ceil(cx + r); x++) course(x, yy, r, b + 0.4, 0.6 + j * 0.15);
    for (let x = Math.floor(cx - r); x < Math.ceil(cx + r); x++) T.px(x, cr - j * 3 - 1, at(BF, b - 2)); }
  const rt = rc + 6; for (let yy = cr - 16; yy < cr - 12; yy++) for (let x = Math.floor(cx - rt); x < Math.ceil(cx + rt); x++) { const u = (x + 0.5 - cx) / rt; T.px(x, yy, at(IR, (yy === cr - 16 ? 2.8 : 1.8) + (u > 0.3 ? 0.8 : u < -0.5 ? -0.6 : 0))); }
  for (let x = Math.floor(cx - rt) + 2; x < cx + rt - 2; x++) T.px(x, cr - 17, at(SO, 1));
  // the lightning rod on its saddles
  const lx = Math.round(cx + rAt(yb - 40) + 2); for (let yy = cr - 30; yy < yb - 8; yy++) T.px(Math.round(cx + rAt(yy) + 2), yy, at(IR, 2.2)); T.px(Math.round(cx + rt - 1), cr - 31, at(IR, 3.6));
  if (o.smoke) plume(T, cx, cr - 18, o.smoke); return { ytop: cr - 17, rAt, cr }; }

// a PLUME of smoke from the mouth (cx, y): ONE column that rises, is bent over LEFT by the one wind, widens as it goes and tears apart toward its end
// into rags that drift on; flat tones (the lit upper-right edge, the body, a darker underside), and dither only in its outer margin. Each plume is its
// own shape: o.len (how far left), o.rise, o.w (at the mouth), o.w1 (at the end), o.bend (how long it climbs before the wind takes it), o.tear (where
// it begins to tear, 0..1), o.lobe (how billowed its upper edge), o.seed. o.col(kind, s) gives a strip's flat values ('lit' | 'body' | 'under');
// otherwise the ramp o.R from tone o.b, a step fainter along its length. Its pixels are marked soft (no ink outline round smoke).
export function plume(T, cx, y, o = {}) { const len = o.len ?? 120, rise = o.rise ?? 50, w0 = o.w ?? 8, w1 = o.w1 ?? w0 * 3, sd = o.seed ?? 7, bend = o.bend ?? 1.8, tear = o.tear ?? 0.5, lobe = o.lobe ?? 1,
    R = o.R ?? [Dp[1], Dp[2], Dp[3], Cd[2], Cd[3]], b = o.b ?? 2, col = o.col ?? ((k) => at(R, b + (k === 'lit' ? 1 : k === 'under' ? -0.8 : k === 'tail' ? -1 : 0)));
  // the centre line: up out of the mouth, then over to the left; a slow meander of its own
  const N = Math.ceil((len + rise) * 1.5), C = []; for (let i = 0; i <= N; i++) { const q = i / N, mx = (pn(q * 300, 0, 96, 1, sd) - 0.5) * 10 * q;
    C.push([cx - len * q ** bend + mx * 0.3, y - rise * (1 - (1 - q) ** 2.1) + mx, q]); }
  const tan = C.map((c, i) => { const a = C[Math.max(0, i - 2)], d = C[Math.min(N, i + 2)], l = Math.hypot(d[0] - a[0], d[1] - a[1]) || 1; return [(d[0] - a[0]) / l, (d[1] - a[1]) / l]; });
  const A = [0]; for (let i = 1; i <= N; i++) A.push(A[i - 1] + Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]));
  const hw = (q) => (w0 + (w1 - w0) * q ** 0.75) / 2;
  // its billows: the upper edge rounded out in lobes, each its own length (about the column's width, more or less), the lower edge in shallower ones
  const UP = new Float32Array(N + 1), DN = new Float32Array(N + 1);
  for (const [arr, amp, s0, base] of [[UP, 0.5 * lobe, sd + 1, 0.78], [DN, 0.18, sd + 2, 0.82]]) { let a0 = 0, k = 0, i = 0;
    while (i <= N) { const h0 = hw(C[i][2]), L0 = Math.max(5, (0.55 + hash(k, 1, s0) * 1.1) * 2 * h0), am = amp * (0.6 + hash(k, 2, s0) * 0.8);
      while (i <= N && A[i] < a0 + L0) { const f = (A[i] - a0) / L0, sh = Math.sqrt(Math.max(0, 1 - (2 * f - 1) ** 2)); arr[i] = hw(C[i][2]) * (base + am * sh * Math.min(1, C[i][2] * 6)); i++; }
      a0 += L0; k++; } }
  const qe = tear + (1 - tear) * 0.6, nr = 1 + (hash(1, 9, sd) > 0.45 ? 1 : 0), rags = []; for (let j = 0; j < nr; j++) { const span = (1 - qe) / nr, qa = qe + 0.015 + j * span; rags.push([qa, qa + span * (0.82 + hash(j, 8, sd) * 0.15), 0.34 - j * 0.08, (hash(j, 7, sd) - 0.45) * 0.5]); }
  const x0 = Math.floor(cx - len - w1 * 1.4 - 12), x1 = Math.ceil(cx + w1 + 12), y0 = Math.floor(y - rise - w1 * 1.6 - 12), y1 = Math.ceil(y + w0 + 4), BW = x1 - x0, BH = y1 - y0;
  const M = new Int16Array(BW * BH).fill(-1), V = new Float32Array(BW * BH);
  for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) { const px = xx + 0.5, py = yy + 0.5; let bi = -1, bd = 1e9;
    for (let i = 0; i <= N; i += 2) { const d = (px - C[i][0]) ** 2 + (py - C[i][1]) ** 2; if (d < bd) { bd = d; bi = i; } }
    for (let i = Math.max(0, bi - 2); i <= Math.min(N, bi + 2); i++) { const d = (px - C[i][0]) ** 2 + (py - C[i][1]) ** 2; if (d < bd) { bd = d; bi = i; } }
    const [qx, qy, q] = C[bi], [tx, ty] = tan[bi], ax = (px - qx) * tx + (py - qy) * ty, v = (px - qx) * -ty + (py - qy) * tx;   // v > 0: the upper-right side
    if ((bi === 0 && ax < -0.5) || (bi === N && ax > 0.5)) continue; const nk = q < qe && q > qe - 0.1 ? 0.35 + 0.65 * (qe - q) / 0.1 : 1; if (v > UP[bi] * nk || -v > DN[bi] * nk) continue;
    const vn = v > 0 ? v / UP[bi] : -v / DN[bi];
    // it tears: ragged cuts across it part the end into rags, and it is eaten in from its edges; never holed in its middle
    // (past o.tear its underside is eaten back and its end goes ragged; beyond the end only its rags drift on: each a lens drawn out along the flow)
    const al = A[bi]; if (q > qe) { let inRag = false; for (const [qa, qb, wf, off] of rags) if (q >= qa && q <= qb) { const f = (q - qa) / (qb - qa), half = hw(q) * wf * Math.sin(Math.PI * f) ** 0.6, d = v - off * hw(q);
        if (d < half * (1 + 0.35 * (pn(al, 0, 10, 1, sd + 7) - 0.5)) && -d < half * 0.8) inRag = true; } if (!inRag) continue; }
    else if (q > tear) { const g = (q - tear) / (qe - tear); if (-v > DN[bi] * (1 - 0.55 * g * pn(al, 0, 12, 1, sd + 4))) continue; }
    M[(yy - y0) * BW + xx - x0] = bi; V[(yy - y0) * BW + xx - x0] = v > 0 ? vn : -vn; }
  // no crumbs: drop what has too few neighbours (twice), then every rag under 16 px, so every piece is a body of smoke
  const has = (x, y) => x >= 0 && y >= 0 && x < BW && y < BH && M[y * BW + x] >= 0;
  for (let pass = 0; pass < 2; pass++) { const kill = []; for (let yy = 0; yy < BH; yy++) for (let xx = 0; xx < BW; xx++) { if (!has(xx, yy)) continue; let n = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if ((i || j) && has(xx + i, yy + j)) n++; if (n < 4) kill.push(yy * BW + xx); } for (const k of kill) M[k] = -1; }
  { const seen = new Uint8Array(BW * BH); for (let k0 = 0; k0 < BW * BH; k0++) { if (M[k0] < 0 || seen[k0]) continue; const st = [k0], part = []; seen[k0] = 1;
      while (st.length) { const k = st.pop(); part.push(k); const xx = k % BW, yy = (k / BW) | 0; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x2 = xx + i, y2 = yy + j; if (x2 < 0 || y2 < 0 || x2 >= BW || y2 >= BH) continue; const k2 = y2 * BW + x2; if (M[k2] >= 0 && !seen[k2]) { seen[k2] = 1; st.push(k2); } } }
      if (part.length < 30) for (const k of part) M[k] = -1; } }
  // the tones: a SOLID edge all round (never an every-other-pixel outline): the upper-right edge lit 2 px deep along its billows, the rest of the edge
  // a darker tint, the body one flat tone. Only the thinning tail (the frayed end and its rags) is dithered: where it begins, a checker of the body and
  // the tail's fainter tone; then the tail's tone alone. The air round the smoke takes no ink outline.
  const qt = qe - 0.02;
  for (let yy = 0; yy < BH; yy++) for (let xx = 0; xx < BW; xx++) { const i = M[yy * BW + xx]; if (i < 0) continue; const q = C[i][2], X = xx + x0, Y = yy + y0, v = V[yy * BW + xx];
    let e1 = false, e2 = false; for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) if (!has(xx + k, yy + j)) e1 = true;
    if (!e1) for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) if (Math.abs(j) + Math.abs(k) <= 2 && !has(xx + k, yy + j)) e2 = true;
    for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) T.soft.add((Y + j) * T.w + X + k);
    if (q > qt) { const f = (q - qt) / (1 - qt); T.px(X, Y, col(f < 0.22 && ((X + Y) & 1) ? (v > 0.15 && e1 ? 'lit' : 'body') : 'tail', q)); continue; }
    T.px(X, Y, col(v > 0.15 && (e1 || e2) ? 'lit' : e1 || v < -0.4 ? 'under' : 'body', q)); } }

// ---- a crucible LADLE: a riveted iron bowl lined with fireclay, its lip and pouring spout, a bail over it to a hook, a geared tipping wheel on the trunnion
// (a hand wheel and worm), and the bronze in it (only here is it bright: flames). o.empty: a cold ladle.
export function ladle(T, cx, yb, o = {}) { const w = o.w ?? 26, h = o.h ?? 22, b = o.b ?? 2, top = yb - h;
  for (let y = top; y < yb; y++) { const q = (y - top) / h, hw = w / 2 * (1 - 0.28 * q * q); for (let x = Math.floor(cx - hw); x < cx + hw; x++) { const u = (x + 0.5 - cx) / hw; let t = b + (u > 0.45 ? 1.2 : u > -0.2 ? 0.4 : u < -0.7 ? -0.8 : 0); if ((y - top) % 7 === 3) t -= 0.7; if ((y - top) % 7 === 2 && Math.abs(u) < 0.9 && ((x - cx + 50) % 5 === 0)) t += 1.6; T.px(x, y, at(IR, t)); } }
  // the lip (fireclay lining showing) and the spout to the left
  for (let x = Math.round(cx - w / 2) - 1; x <= cx + w / 2; x++) { T.px(x, top - 1, at(FB, 3.2)); T.px(x, top, at(FB, 2)); }
  for (let i = 0; i < 5; i++) T.px(Math.round(cx - w / 2) - 2 - i, top - 1 - (i >> 1), at(FB, 2.6));
  if (!o.empty) { for (let x = Math.round(cx - w / 2) + 1; x < cx + w / 2 - 1; x++) { T.px(x, top - 2, at(Fl, (x & 3) === 1 ? 3 : 2)); T.px(x, top - 1, at(Fl, 1)); } T.flames.push([Math.round(cx), top - 2]); }
  // trunnions, the bail up to the hook, the tipping wheel on the right trunnion
  const ty = top + Math.round(h * 0.3); for (const s of [-1, 1]) { const x = Math.round(cx + s * (w / 2 + 1)); T.rect(x - 1, ty - 1, 3, 3, at(IR, 2.4)); T.px(x + 1, ty - 1, at(IR, 4)); }
  const by = top - (o.bail ?? 20); rod(T, cx - w / 2 - 1, ty, cx - 2, by, { w: 2, b: 2 }); rod(T, cx + w / 2 + 1, ty, cx + 2, by, { w: 2, b: 2.4 }); T.rect(Math.round(cx) - 2, by - 3, 5, 4, at(IR, 2.4)); T.px(Math.round(cx) + 1, by - 3, at(IR, 4));
  if (o.wheel !== false) { pulley(T, Math.round(cx + w / 2 + 6), ty + 2, 5, { b: 2.2 }); for (let i = 0; i < 6; i++) T.px(Math.round(cx + w / 2 + 6) + 5 + i, ty + 2, at(IR, 2.6)); }
  return { top, by }; }

// ---- the TRAVELLING CRANE: the bridge spanning x0..x1 at y (two deep oak beams side by side, seen as one, trussed under by iron rods over two queen
// posts), end carriages with flanged wheels on the runway rails, the CRAB on top (a frame on four wheels carrying the winch: a drum, a spur wheel and its
// pinion, crank handles and a pawl), the chain fall from the drum to a hook block at hookY (with the load o.load(T, x, y) hung from it)
export function craneBridge(T, x0, x1, y, o = {}) { const bh = o.bh ?? 10, b = o.b ?? 2.5, sd = o.seed ?? 71, span = x1 - x0, dip = o.dip ?? Math.max(10, Math.round(span * 0.08));
  // end carriages on the rails
  for (const ex of [x0 - 4, x1 - 20]) { block(T, ex, y - 2, ex + 24, y + bh + 4, OK, b - 0.4, { lt: 1.2 }); for (const wx of [ex + 5, ex + 19]) { pulley(T, wx, y + bh + 5, 4, { b: 2.2 }); } T.hline(ex - 2, ex + 26, y + bh + 10, at(IR, 3)); T.hline(ex - 2, ex + 26, y + bh + 11, at(IR, 1.4)); }
  beam(T, x0 + 8, y, x1 - 8, y + bh, { b, seed: sd, lt: 1.6 });
  // the truss under it: rods from the beam ends down round two queen posts
  const qa = x0 + Math.round(span * 0.32), qb = x1 - Math.round(span * 0.32), yd = y + bh + dip;
  for (const qx of [qa, qb]) post(T, qx - 2, y + bh, qx + 2, yd, { b: b - 0.3, top: false, seed: qx });
  rod(T, x0 + 14, y + bh - 2, qa, yd, { w: 2, b: 1.8 }); rod(T, qa, yd, qb, yd, { w: 2, b: 1.8 }); rod(T, qb, yd, x1 - 14, y + bh - 2, { w: 2, b: 1.8 });
  for (const qx of [qa, qb]) { T.rect(qx - 2, yd - 1, 5, 3, at(IR, 2.2)); T.px(qx + 2, yd - 1, at(IR, 3.6)); }
  for (let x = x0 + 12; x < x1 - 12; x += 36 + Math.round(hash(x, 2, sd) * 8)) strap(T, x, y, y + bh, { w: 2, b: 1.6 });
  const cxr = o.crab ?? Math.round((x0 + x1) / 2), r = crab(T, cxr, y, { hookY: o.hookY ?? y + 80, b, load: o.load, falls: o.falls });
  return { cxr, ...r }; }
// the CRAB: a frame on four wheels on the beam whose top is at y, carrying the winch (a drum with the chain wound on it, a spur wheel with fine teeth and
// four spokes, its pinion above to the right on the crank shaft, the crank handle, the pawl dropped on the spur wheel), the chain fall to a hook block
export function crab(T, cxr, y, o = {}) { const b = o.b ?? 2.5, cw = 34, cy = y - 16;
  block(T, cxr - cw / 2, cy + 8, cxr + cw / 2, cy + 13, OK, b + 0.2); for (const wx of [cxr - cw / 2 + 5, cxr + cw / 2 - 6]) pulley(T, wx, cy + 15, 3, { b: 2.4 });
  for (const sx of [cxr - cw / 2 + 2, cxr + cw / 2 - 5]) block(T, sx, cy - 6, sx + 3, cy + 8, IR, 1.8);
  for (let yy = cy - 4; yy < cy + 5; yy++) for (let x = cxr - 10; x < cxr + 6; x++) { const v = (yy - (cy - 4)) / 9; T.px(x, yy, at(IR, (v < 0.3 ? 3 : v < 0.7 ? 2.2 : 1.2) - ((x - cxr) % 3 === 0 ? 0.6 : 0))); }
  const gx = cxr + 9, gy = cy, gr = 8; for (let yy = -gr - 1; yy <= gr + 1; yy++) for (let xx = -gr - 1; xx <= gr + 1; xx++) { const d = Math.hypot(xx + 0.5, yy + 0.5), a = Math.atan2(yy, xx); let t = -9;
      if (d <= gr - 1 && d > gr - 2.5) t = 2; else if (d > gr - 1 && d <= gr + 0.2 + (Math.cos(a * 16) > 0.2 ? 1 : 0)) t = 1.6 + (xx + yy > 0 ? 0.8 : -0.4); else if (d < 2) t = 3; else if (d < gr - 2.5 && (Math.abs(xx + 0.5) < 1 || Math.abs(yy + 0.5) < 1)) t = 2.2; if (t > -9) T.px(gx + xx, gy + yy, at(IR, t)); }
  const px = gx + 9, py = gy - 7; for (let yy = -3; yy <= 3; yy++) for (let xx = -3; xx <= 3; xx++) { const d = Math.hypot(xx + 0.5, yy + 0.5); if (d > 3.2 + ((xx + yy) & 1 ? 0.6 : 0)) continue; T.px(px + xx, py + yy, at(IR, d < 1.5 ? 3.4 : 2.2)); }
  rod(T, px, py, px + 6, py - 6, { w: 2, b: 2.4 }); T.rect(px + 6, py - 8, 2, 4, at(OK, 3.6)); rod(T, gx - 6, gy - gr - 3, gx - 1, gy - gr + 1, { b: 3 });
  const hy = o.hookY ?? y + 80, hx2 = cxr - 4; if (o.falls !== false) { chainV(T, hx2 - 3, cy + 5, hy - 8); chainV(T, hx2 + 3, cy + 5, hy - 8); }
  block(T, hx2 - 5, hy - 9, hx2 + 6, hy - 1, IR, 2, { lt: 1.4 }); pulley(T, hx2 + 0, hy - 5, 3, { b: 2.6 });
  for (const [dx, dy] of [[0, 0], [0, 1], [0, 2], [0, 3], [1, 4], [2, 5], [3, 5], [4, 4], [5, 3], [5, 2]]) { T.px(hx2 + dx - 1, hy + dy, at(IR, 2.6)); T.px(hx2 + dx, hy + dy, at(IR, dx > 2 ? 3.4 : 1.6)); }
  if (o.load) o.load(T, hx2 + 1, hy + 4);
  return { hookX: hx2 + 1, hookY: hy + 4 }; }
// a runway beam seen END ON on its corbel (a stepped firebrick corbel out of a pier, an oak beam end with the iron rail on it)
export function runwayEnd(T, x, y, o = {}) { const b = o.b ?? 2.6, s = o.side ?? 1; for (let k = 0; k < 3; k++) block(T, x - 7 - k * 2 * (s < 0 ? 1 : 0), y + 10 + k * 5, x + 7 + (s > 0 ? -k * 2 : 0), y + 15 + k * 5, FB, b + 0.2 - k * 0.3, { lt: 1 });
  block(T, x - 6, y, x + 6, y + 10, OK, b - 0.2, { lt: 1.4 }); for (let i = 0; i < 3; i++) T.px(x - 4 + i * 3, y + 3 + i, at(OK, b - 1.4)); T.rect(x - 3, y - 3, 6, 3, at(IR, 2.4)); T.hline(x - 3, x + 2, y - 3, at(IR, 3.6)); }

// ---- TIMBER walls and the pattern-maker's work -------------------------------------------------------------------------------------------------------------
// upright oak BOARDS of uneven widths (fitted to the strip on a wrapping canvas), grain along each, a dark gap at each joint, the right arris lit; battens
// across at o.battens with two nails per board
export function boards(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 5, b = o.b ?? 2.2, R = o.R ?? OK, e = rowEdges(o.row ?? 1, sd, o.lens ?? [6, 7, 8, 9, 11], T.wrap ? T.w : 0, x0, x1);
  for (let x = x0; x < x1; x++) { const xx = T.wrap ? pmod(x, T.w) : x; let i = 0; while (i + 1 < e.length && e[i + 1] <= xx) i++; const bx = e[i], lx = xx - bx, bw = e[i + 1] - bx, bk = T.wrap ? pmod(bx, T.w) : bx, tone = (hash(bk, 1, sd) - 0.5) * 0.9;
    for (let y = y0; y < y1; y++) { let t = b + tone + (pf(x, y, sd) - 0.5) * 0.6; if (lx === 0) t = b - 1.8; else if (lx === bw - 1) t += 0.6; else if (hash(x, Math.floor((y + hash(x, 0, sd) * 50) / (8 + hash(x, 2, sd) * 12)), sd + 1) > 0.8) t -= 0.6;
      if (o.foot && y > y1 - o.foot) t -= 0.8; T.px(x, y, at(R, t)); } }
  for (const by of o.battens ?? []) { beam(T, x0, by, x1, by + 5, { b: b + 0.1, seed: by, checks: false }); for (let i = 0; i + 1 < e.length; i++) if (e[i] + 2 >= x0 && e[i] + 2 < x1) T.px(e[i] + 2, by + 2, at(IR, 3)); } }
// a STRICKLE BOARD: a plank whose right edge is cut to the bell's outer profile (h tall), a peg hole at its head
export function strickleBoard(T, x, yb, h, o = {}) { const k = o.k ?? h * 0.22; for (let y = yb - h; y < yb; y++) { const t = (y - (yb - h)) / h, w = 4 + Math.round(bellF(t) * k); for (let xx = x; xx < x + w; xx++) T.px(xx, y, at(OK, (o.b ?? 2.7) + (xx === x + w - 1 ? 1.1 : xx === x ? -1 : 0) + (hash(xx, Math.floor(y / 9), 3) > 0.85 ? -0.5 : 0))); } T.rect(x + 1, yb - h + 3, 2, 2, Dp[0]); }

// ---- the TUNING LATHE: a cast-iron pedestal, the geared turntable at belt height, the bell clamped on it mouth UP, a column of two cast uprights at the
// right with the cross rail and saddle, the tool bar down into the bell to the cutter at its inner lip, hand wheels; the drive pulley and belt off the pedestal
export function lathe(T, cx, yb, o = {}) { const h = o.h ?? 46, tbl = o.table ?? 32, b = o.b ?? 2.2, g0 = bellF(1) * h * 0.625;
  // the pedestal: a battered cast foot with a recessed panel and bolts
  T.poly([[cx - 30, yb], [cx - 22, yb - tbl + 6], [cx + 22, yb - tbl + 6], [cx + 30, yb]], (x, y) => at(IR, b + (x > cx + 14 ? 0.8 : x < cx - 18 ? -0.6 : 0) + (y === yb - tbl + 6 ? 1.2 : 0)));
  for (let y = yb - tbl + 11; y < yb - 4; y++) { T.px(cx - 14, y, at(IR, b - 1)); T.px(cx + 13, y, at(IR, b + 1)); } T.hline(cx - 14, cx + 13, yb - tbl + 10, at(IR, b - 1)); T.hline(cx - 14, cx + 13, yb - 4, at(IR, b + 0.8));
  for (const bx of [cx - 26, cx + 24]) bolt(T, bx, yb - 3);
  // the turntable: a thick disc seen edge on, its rim cut in fine teeth, a chuck block on it
  for (let y = yb - tbl; y < yb - tbl + 6; y++) for (let x = Math.round(cx - g0 - 4); x < cx + g0 + 4; x++) { const tooth = y > yb - tbl + 2 && (x & 1); T.px(x, y, at(IR, b + (y === yb - tbl ? 1.6 : tooth ? 0.8 : -0.4) + (x > cx + g0 ? 0.5 : 0))); }
  block(T, cx - 8, yb - tbl - 4, cx + 8, yb - tbl, IR, b + 0.3);
  const g = bell(T, cx, yb - tbl - 4, h, { inv: true, canons: false, kind: o.kind ?? 'bronze', seed: o.seed ?? 5, b: o.bb ?? 2.1 });
  // the turned band at the lip (bright new metal only where the cutter has been)
  for (let x = Math.round(cx - g.hw(1)) + 1; x < cx + g.hw(1) - 1; x++) T.px(x, yb - tbl - 4 - h, at(BZ, (x - cx) / g.hw(1) > 0.2 ? 5 : 4));
  // clamp dogs from the table up to the bell's shoulder
  for (const s of [-1, 1]) { const ax = Math.round(cx + s * (g0 + 2)); rod(T, ax, yb - tbl, Math.round(cx + s * (g.hw(0.25) + 1)), yb - tbl - 4 - Math.round(h * 0.28), { w: 2, b: 2.4 }); }
  // the column, cross rail and saddle, the tool bar into the bell
  const colX = Math.round(cx + g0 + 12), top = yb - tbl - h - 40; for (const ux of [colX, colX + 7]) post(T, ux, top, ux + 4, yb, { R: IR, b: b + 0.2 }); block(T, colX - 4, yb - 6, colX + 15, yb, IR, b);
  const ry = yb - tbl - h - 18; block(T, Math.round(cx - g0 * 0.6), ry, colX + 11, ry + 6, IR, b + 0.2, { lt: 1.4 }); const sx = Math.round(cx + g0 * 0.42); block(T, sx - 6, ry - 3, sx + 6, ry + 10, IR, b + 0.4, { lt: 1.4 });
  post(T, sx - 1, ry + 10, sx + 2, yb - tbl - 4 - Math.round(h * 0.55), { R: IR, b: b + 0.6 }); T.rect(sx - 3, yb - tbl - 4 - Math.round(h * 0.55), 4, 3, at(IR, 4)); pulley(T, sx + 9, ry + 2, 4, { b: 2.4 }); pulley(T, colX + 5, ry - 8, 3, { b: 2.4 });
  // the drive pulley off the pedestal and its belt up (o.belt: the y it rises to)
  if (o.drive === 'wheel') { handDrive(T, cx, yb, colX, tbl, b); return { colX, ry, top }; }
  pulley(T, cx + 26, yb - 14, 6, { b: 2.2 }); if (o.belt != null) for (let y = o.belt; y < yb - 14; y++) { T.px(cx + 20, y, at(K_RL, 2)); T.px(cx + 21, y, at(K_RL, 3)); T.px(cx + 31, y, at(K_RL, 2)); T.px(cx + 32, y, at(K_RL, 3)); }
  return { colX, ry, top }; }
// the HAND DRIVE of a lathe: the pedestal's panel open on a pair of bevel gears (the spindle's wheel flat, the driving wheel upright), the shaft out
// along the floor through a bearing to a great spoked hand wheel on a cast standard, its crank handle at the upper right
function handDrive(T, cx, yb, colX, tbl, b) { const gy = yb - tbl + 14;
  T.rect(cx - 13, yb - tbl + 11, 26, tbl - 15, at(Dp, 1));
  for (let j = 0; j < 5; j++) for (let x = cx - 11 + j; x < cx + 9 - j; x++) T.px(x, gy + j, at(IR, 2.6 + (j === 0 ? 0.8 : 0) - j * 0.2 + (x > cx + 2 ? 0.6 : 0) - ((x + (j === 4 ? 1 : 0)) % 2 === 0 && j === 4 ? 1.2 : 0)));
  for (let y = gy - 6; y < gy; y++) { T.px(cx - 1, y, at(IR, 2.4)); T.px(cx, y, at(IR, 3.2)); }
  const sy = gy + 9; for (let j = 0; j < 6; j++) for (let k = 0; k < 4 - (j === 0 || j === 5 ? 1 : 0); k++) T.px(cx + 4 + k, sy - 3 + j, at(IR, 2.4 + (k === 0 && (j & 1) ? -1.2 : 0) + (j < 2 ? 0.8 : 0)));
  const wx = colX + 44, r = 17, wy = yb - r - 9;
  for (let x = cx + 8; x < wx; x++) { T.px(x, sy - 1, at(IR, 3)); T.px(x, sy, at(IR, 1.6)); } block(T, colX + 18, sy - 4, colX + 24, yb, IR, b, { lt: 1.3 });
  // the standard: two cast legs splayed to the hub bearing, a foot plate
  for (const s2 of [-1, 1]) rod(T, wx + s2 * 12, yb - 1, wx + s2 * 2, wy + 2, { w: 3, b: s2 > 0 ? 2.6 : 2 }); block(T, wx - 15, yb - 3, wx + 16, yb, IR, b - 0.3);
  // the wheel: rim 3 px, six spokes, the hub; the crank handle on the rim
  for (let y = wy - r - 1; y <= wy + r + 1; y++) for (let x = wx - r - 1; x <= wx + r + 1; x++) { const dx = x + 0.5 - wx, dy = y + 0.5 - wy, d = Math.hypot(dx, dy); if (d > r || d < r - 3) continue; T.px(x, y, at(IR, 2.2 + (dx + dy * -1 > 6 ? 1.2 : dx - dy < -8 ? -0.8 : 0) + (d > r - 1 ? 0.4 : 0))); }
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.3; rod(T, wx + Math.cos(a) * 3, wy + Math.sin(a) * 3, wx + Math.cos(a) * (r - 2), wy + Math.sin(a) * (r - 2), { w: 2, b: 2.2 + Math.cos(a - 0.8) * 0.6 }); }
  block(T, wx - 3, wy - 3, wx + 4, wy + 4, IR, 2.8, { lt: 1.4 }); const ha = -0.7, hx = Math.round(wx + Math.cos(ha) * (r - 1)), hy = Math.round(wy + Math.sin(ha) * (r - 1));
  rod(T, hx, hy, hx + 4, hy - 4, { w: 2, b: 2.6 }); block(T, hx + 3, hy - 9, hx + 6, hy - 3, OK, 3, { lt: 1.4 }); }
const K_RL = Rg; // belting: leather (ZOMBIE.rag)
// a LINE SHAFT along y on hangers from a beam above: the shaft (2 px), drums of several sizes, each hanger an iron bracket bolted to the beam
export function lineShaft(T, x0, x1, y, o = {}) { beam(T, x0, y - 16, x1, y - 10, { b: o.b ?? 2.2, seed: 17 }); for (const hx2 of o.hangers ?? []) { rod(T, hx2 - 3, y - 10, hx2, y, { w: 2, b: 2 }); rod(T, hx2 + 3, y - 10, hx2, y, { w: 2, b: 2.4 }); T.rect(hx2 - 2, y - 2, 5, 5, at(IR, 2.2)); }
  for (let x = x0; x < x1; x++) { T.px(x, y, at(IR, 3)); T.px(x, y + 1, at(IR, 1.4)); }
  for (const [dx, w, h] of o.drums ?? []) block(T, dx - w / 2, y - h / 2, dx + w / 2, y + h / 2 + 1, IR, 2, { lt: 1.4 }); }

// ---- SCRAP and BRONZE: pig ingots stacked in a crib, the heap of broken bells, the drop-weight BELL BREAKER ---------------------------------------------------
// a bronze PIG seen side on (18 x 6: a bar with a rounded top, the cast mark at its middle) or end on (6 x 6)
export function pig(T, x, y, end = false, o = {}) { const w = end ? 6 : 18, b = o.b ?? 1.9, R = o.R ?? BZ, sd = (o.seed ?? 3) + x * 7 + y;
  // a dull cast bar (no shine): its top the open face of the mould, rough, pitted in 2 px pocks; the sprue a broken stub at one end; end on, a rough face
  for (let j = 0; j < 6; j++) for (let i = 0; i < w; i++) { if (j === 0 && (i === 0 || i === w - 1)) continue; let t = b + (j === 0 ? 0.6 : j === 5 ? -0.9 : 0) + (i === w - 1 ? 0.4 : i === 0 ? -0.5 : 0);
    if (!end && j < 2 && hash(Math.floor(i / 2), 0, sd) > 0.62) t -= 0.9; if (end && j > 0 && j < 5 && i > 0 && i < 5 && hash(i >> 1, j >> 1, sd) > 0.4) t -= 0.8; T.px(x + i, y + j, at(R, t)); }
  if (!end) { const sx = hash(1, 1, sd) > 0.5 ? x + 2 : x + 13; T.px(sx, y - 1, at(R, b - 0.3)); T.px(sx + 1, y - 1, at(R, b + 0.4)); T.px(sx + 2, y - 1, at(R, b - 0.6)); } }
export function pigCrib(T, x, yb, n, rows, o = {}) { for (let r = 0; r < rows; r++) { const end = r & 1, y = yb - 6 * (r + 1), inset = Math.floor(hash(r, 2, o.seed ?? 4) * 3); if (end) { for (let i = 0; i < n * 3; i++) if (hash(i, r, o.seed ?? 4) > 0.06) pig(T, x + inset + i * 7, y, true, o); } else for (let i = 0; i < n; i++) if (hash(i, r + 9, o.seed ?? 4) > 0.06) pig(T, x + inset + i * 19, y, false, o); } }
// a HEAP of scrap built of its pieces, back to front: sherds of bell wall (curved plates, their outer face lit, the old ones furred), broken-off crowns
// with their canons, dull pigs, clappers (an iron shank, the ball, the flight); the dark between them is the heap's voids; its skyline is the pieces'
// own edges. o.bell: a cracked bell sunk in it.
export function scrapHeap(T, cx, yb, w, h, o = {}) { const sd = o.seed ?? 8, hw = w / 2;
  const top = (x) => { const u = (x + 0.5 - cx) / hw; if (Math.abs(u) >= 1) return yb; return Math.round(yb - h * (1 - Math.abs(u) ** 1.5) - (pn(x, 0, 12, 1, sd) - 0.5) * 5 * (1 - Math.abs(u))); };
  for (let x = Math.floor(cx - hw * 0.96); x < cx + hw * 0.96; x++) for (let y = top(x) + 3; y < yb; y++) T.px(x, y, at(SO, pn(x, y, 8, 6, sd + 1) > 0.5 ? 2 : 1));
  const P = [], n = Math.round(w * h / 64); for (let i = 0; i < n; i++) { const u = (hash(i, 1, sd) * 2 - 1) * 0.95, x = Math.round(cx + u * hw), t0 = top(x), y = Math.round(t0 + 2 + hash(i, 2, sd) * (yb - t0 - 2)); P.push([x, y, hash(i, 3, sd), i]); }
  P.sort((a, b2) => a[1] - b2[1]);
  T.clip((x, y) => y >= top(x) - 3 && y < yb, () => { for (const [x, y, k, i] of P) { const h1 = hash(i, 4, sd), h2 = hash(i, 5, sd);
    if (k < 0.42) { // a sherd: a curved plate of bell wall 4 px thick lying at an angle
      const r = 8 + Math.floor(h1 * 9), a0 = Math.PI * (1.05 + h2 * 0.9), sp = 0.6 + hash(i, 6, sd) * 0.7, old = hash(i, 7, sd) > 0.45;
      for (let kk = 0; kk <= 30; kk++) { const a = a0 + sp * (kk / 30); for (let th = 0; th < 4; th++) { const rr = r - th, px2 = Math.round(x + Math.cos(a) * rr), py = Math.round(y + Math.sin(a) * rr * 0.7), end = kk < 2 || kk > 28;
        T.px(px2, py, end ? at(BZ, 1) : old && th < 2 ? at(VG, 1.2 + (th === 0 ? 0.8 : 0)) : at(BZ, 1.8 + (th === 0 ? 0.8 : th === 3 ? -0.8 : 0))); } } }
    else if (k < 0.48) { // a crown broken off its bell: the shoulder's dome, its canons, the broken edge dark under it
      const hb = 32 + Math.floor(h1 * 16); T.clip((xx, yy) => yy < y + Math.round(hb * 0.12), () => bell(T, x, y + Math.round(hb * 0.62), hb, { kind: h2 > 0.3 ? 'weathered' : 'bronze', seed: i + 3, b: 1.6, canons: h2 > 0.55 }));
      const hw2 = Math.round(hb * 1.25 * 0.26); for (let xx = x - hw2; xx < x + hw2; xx++) T.px(xx, y + Math.round(hb * 0.12) - (hash(xx, 1, sd) > 0.6 ? 1 : 0), at(BZ, 0.8)); }
    else if (k < 0.72) pig(T, x - 9, y - 3, h1 > 0.7, { seed: i, b: 1.6 });
    else { // a clapper: the shank, the ball, the flight below it, lying at a slant
      const L0 = 18 + Math.floor(h1 * 12), a = (h2 - 0.5) * 0.9 + (hash(i, 8, sd) > 0.5 ? Math.PI : 0), ex = x + Math.cos(a) * L0, ey = y + Math.sin(a) * L0 * 0.6;
      T.seg(x, y, ex, ey, 2, (px2, py) => at(IR, 2.2 + (py < y + (ey - y) * ((px2 - x) / ((ex - x) || 1)) ? 0.8 : 0)));
      const bx = x + Math.cos(a) * L0 * 0.72, by = y + Math.sin(a) * L0 * 0.72 * 0.6; for (let yy = -4; yy <= 4; yy++) for (let xx = -4; xx <= 4; xx++) { const d = Math.hypot(xx + 0.5, yy + 0.5); if (d > 3.8) continue; T.px(Math.round(bx + xx), Math.round(by + yy), at(IR, 2.2 + (xx - yy > 2 ? 1.2 : xx - yy < -3 ? -0.8 : 0))); } } } });
  if (o.bell) bell(T, Math.round(cx + w * 0.12), yb - 2, o.bell, { kind: 'old', crack: 4, seed: sd + 1, b: 2, broken: [-0.6, -0.15, 0.3] }); }
// the BELL BREAKER: a tripod of three poles (two spread in the view, the third raking behind), a block at the head, the drop weight (an iron pear) hoisted on
// its rope, the rope run down to a windlass on the near leg; under it a condemned bell on a bed of sand
export function breaker(T, cx, yb, h, o = {}) { const sp = h * 0.42; strut(T, cx + 10, yb, cx + 1, yb - h + 4, 4, { b: 1.8, seed: 2 }); strut(T, cx - sp, yb, cx - 1, yb - h + 2, 5, { b: 2.3, seed: 3 }); strut(T, cx + sp, yb, cx + 1, yb - h + 2, 5, { b: 2.5, seed: 4 });
  block(T, cx - 5, yb - h - 3, cx + 6, yb - h + 6, IR, 2.2); pulley(T, cx, yb - h + 9, 4, { b: 2.4 });
  const wy = yb - Math.round(h * (o.lift ?? 0.55)); chainV(T, cx - 3, yb - h + 12, wy - 10);
  for (let y = wy - 10; y < wy + 12; y++) { const q = (y - (wy - 10)) / 22, hw = q < 0.3 ? 2 + q * 12 : 5.6 + Math.sin((q - 0.3) / 0.7 * Math.PI) * 3.6; for (let x = Math.round(cx - 3 - hw); x < cx - 3 + hw; x++) { const u = (x + 0.5 - (cx - 3)) / hw; T.px(x, y, at(IR, 1.8 + (u > 0.35 ? 1.2 : u < -0.5 ? -0.6 : 0.2) + (y === wy - 10 ? 1 : 0))); } }
  // the hauling rope from the block down the far leg to the windlass
  const wx = Math.round(cx + sp * 0.55), wyy = yb - Math.round(h * 0.28); cord(T, cx + 4, yb - h + 9, wx, wyy, { R: Rg, b: 3 }); block(T, wx - 6, wyy - 4, wx + 6, wyy + 4, OK, 2.4); rod(T, wx + 6, wyy, wx + 11, wyy - 5, { w: 2, b: 2.6 });
  sandHeap(T, cx - 3, yb, Math.round(sp * 1.3), 5, { seed: 3, pow: 0.6 }); bell(T, cx - 3, yb - 3, o.bell ?? 30, { kind: 'old', crack: 3, seed: 9, b: 1.9 }); }

// ---- the CORE OVEN: a long low firebrick oven under an iron-plate roof, its iron doors hung on rollers from a rail (each a different size), a bogie of loam
// cores on rails in the floor run in under them, a flue pipe off the roof
export function coreOven(T, x0, x1, yb, o = {}) { const h = o.h ?? 64, b = o.b ?? 2.3, sd = o.seed ?? 91;
  firebrick(T, x0, yb - h, x1, yb, { b, seed: sd, ref: yb, toast: 0.3, soot: (x, y) => cl(1 - (y - (yb - h)) / 20, 0, 1) * 0.6 });
  for (let x = x0 - 4; x < x1 + 4; x++) for (let y = yb - h - 5; y < yb - h; y++) T.px(x, y, at(IR, y === yb - h - 5 ? 3 : 1.6 - (((x - x0) % 31) === 0 ? 0.8 : 0)));
  for (let x = x0 + 8; x < x1 - 6; x += 31) bolt(T, x, yb - h - 3);
  // the door rail on brackets, and the doors (o.doors: [x, w, h, open])
  const ry = yb - h + 8; for (let x = x0 + 2; x < x1 - 2; x++) { T.px(x, ry, at(IR, 3)); T.px(x, ry + 1, at(IR, 1.2)); }
  for (const [dx, w, dh, open] of o.doors ?? []) { hole(T, dx + w / 2, yb - dh + 6, w / 2 - 2, yb - 2, (x, y) => at(Dp, y > yb - 8 ? 1 : 0), { seg: 0.3 }); archRing(T, dx + w / 2, yb - dh + 6, w / 2 - 2, 4, { b: b + 0.2, seg: 0.3, glaze: true });
    const ox = open ? dx + w + 4 : dx; ironDoor(T, ox, ry + 6, w, Math.min(dh, yb - ry - 10), { soot: !open, b: 1.9 }); for (const px of [ox + 4, ox + w - 5]) pulley(T, px, ry + 2, 2, { b: 2.6 }); }
  if (o.flue) { const fx = o.flue; for (let y = yb - h - 46; y < yb - h - 5; y++) for (let x = fx - 4; x < fx + 4; x++) T.px(x, y, at(IR, (x === fx + 3 ? 2.6 : x === fx - 4 ? 0.8 : 1.6) - ((y - yb) % 14 === 0 ? 0.8 : 0))); } }
// a BOGIE of cores on rails: an iron flat on four small wheels, two or three loam cores standing on it
export function bogie(T, cx, yb, o = {}) { const w = o.w ?? 50; for (let x = cx - w / 2 - 10; x < cx + w / 2 + 10; x++) { T.px(x, yb - 1, at(IR, 2.8)); } block(T, cx - w / 2, yb - 10, cx + w / 2, yb - 5, IR, 2, { lt: 1.4 }); for (const wx of [cx - w / 2 + 6, cx + w / 2 - 6]) pulley(T, wx, yb - 4, 3, { b: 2.2 });
  (o.cores ?? [[-12, 22], [12, 28]]).forEach(([dx, hh], i) => bell(T, cx + dx, yb - 10, hh, { kind: 'core', seed: 30 + i, b: 2.6 })); }

// ---- the BELFRY under construction: a stone stage built in squared rubble with quoins, the oak frame going up on it (sills, posts, a cap, braces; some
// members still missing), scaffold poles lashed with ledgers and putlogs, a gin pole guyed at its head hoisting a bell up the face
export function belfry(T, cx, yb, o = {}) { const w = o.w ?? 120, sh = o.stage ?? 100, fh = o.frame ?? 90, x0 = Math.round(cx - w / 2), x1 = x0 + w, b = o.b ?? 2.3, sd = o.seed ?? 13;
  // the stone stage: squared rubble courses of uneven height, quoins long and short at the arrises, a string course, an arched opening (frame only)
  let y = yb, row = 0; while (y > yb - sh) { const chh = 6 + Math.floor(hash(row, 1, sd) * 5); for (let yy = y - chh; yy < y; yy++) { if (yy < yb - sh) break; let xx = x0, k = 0; while (xx < x1) { const bw = 9 + Math.floor(hash(k, row, sd) * 14), xe = Math.min(xx + bw, x1); for (let x = xx; x < xe; x++) { const ry = y - 1 - yy; let t = b + (hash(k, row, sd + 3) - 0.5) * 0.8 + (ry === chh - 1 ? 0.8 : 0); if (x === xx || ry === 0) t = b - 1.6; T.px(x, yy, at(St, t)); } xx = xe; k++; } } y -= chh; row++; }
  for (let r = 0; r * 8 < sh; r++) { const qw = r & 1 ? 8 : 14; block(T, x0, yb - (r + 1) * 8, x0 + qw, yb - r * 8, St, b + 0.4, { lt: 1 }); block(T, x1 - qw, yb - (r + 1) * 8, x1, yb - r * 8, St, b + 0.9, { lt: 1 }); }
  block(T, x0 - 3, yb - sh, x1 + 3, yb - sh + 5, St, b + 1, { lt: 1.2 }); hole(T, cx, yb - 56, 22, yb, Dp[0]); archRing(T, cx, yb - 56, 22, 7, { b: b + 0.2 }); for (const s of [-1, 1]) for (let k = 0; k < 7; k++) T.px(Math.round(cx + s * 24) - (s < 0 ? 1 : 0), yb - 56 - 0, at(St, b));
  // the oak frame on the stage: sill, three posts (the middle one not yet raised: lying on the stage), the cap on two, braces
  // the frame: sill, the two end posts up, the cap across both, a mid rail; braces in the top corners (the left one pegged, the right one only propped
  // while its mortice is cut); the middle post not raised yet, lying on the sill
  const ys = yb - sh; beam(T, x0 + 4, ys - 7, x1 - 4, ys, { b: b - 0.1, seed: sd }); for (const px of [x0 + 8, x1 - 18]) post(T, px, ys - fh, px + 10, ys - 7, { b, seed: px });
  beam(T, x0 + 2, ys - fh - 8, x1 - 2, ys - fh, { b: b + 0.1, seed: sd + 2 }); beam(T, x0 + 18, ys - Math.round(fh * 0.45), x1 - 18, ys - Math.round(fh * 0.45) + 6, { b: b - 0.2, seed: sd + 3 });
  strut(T, x0 + 18, ys - fh + 26, x0 + 42, ys - fh, 5, { b, seed: 4 }); strut(T, x1 - 18, ys - fh + 26, x1 - 42, ys - fh, 5, { b: b + 0.3, seed: 5 });
  beam(T, Math.round(cx - 30), ys - 13, Math.round(cx + 30), ys - 7, { b: b - 0.3, seed: 7 });
  // scaffold: standards at the left face, ledgers, putlogs into the wall, lashings
  for (const sx of [x0 - 22, x0 - 6]) for (let yy = yb; yy > ys - fh - 30; yy--) { T.px(sx, yy, at(OK, 2.4)); T.px(sx + 1, yy, at(OK, 3.2)); }
  for (let ly = yb - 30; ly > ys - fh - 20; ly -= 34) { for (let x = x0 - 26; x < x0 + 2; x++) { T.px(x, ly, at(OK, 3)); T.px(x, ly + 1, at(OK, 1.8)); } for (const sx of [x0 - 22, x0 - 6]) T.rect(sx - 1, ly - 1, 4, 3, at(Rg, 3)); }
  // the gin pole up the right face, guyed, its block and fall hoisting a bell
  const gx = x1 + 14; for (let yy = yb; yy > ys - fh - 50; yy--) { T.px(gx, yy, at(OK, 2.3)); T.px(gx + 1, yy, at(OK, 3)); } cord(T, gx, ys - fh - 48, gx + 60, yb, { R: Rg, b: 2.6 }); cord(T, gx, ys - fh - 48, x1 - 10, ys - fh - 8, { R: Rg, b: 2.6 });
  block(T, gx - 8, ys - fh - 46, gx + 2, ys - fh - 38, IR, 2.2); const bt = o.bellAt ?? (ys - 30); cord(T, gx - 4, ys - fh - 38, gx - 4, bt - 6, { R: Rg, b: 3 }); bell(T, gx - 4, bt + (o.bell ?? 34), o.bell ?? 34, { kind: 'bronze', seed: 21, b: 2 }); cord(T, gx + 2, ys - fh - 38, gx + 30, yb - 2, { R: Rg, b: 2.4 });
  return { ys }; }

// ---- the LOAM MILL: a pan mill. A brick plinth, the iron pan (a low drum seen side on, its flanged rim lit), the two iron rollers standing in it (the near one
// face on: a solid disc, its rim and hub; the far one half hidden), their axle through the king shaft, the king shaft up to the crown wheel (a bevel wheel seen
// edge on, its teeth on its underside) meshing with the pinion on the line shaft, the frame that carries the top bearing; loam heaped in the pan
export function panMill(T, cx, yb, o = {}) { const pw = o.w ?? 96, b = o.b ?? 2.2, R0 = o.r ?? 15, ph = 18, top = yb - 10 - ph;
  block(T, cx - pw / 2 - 6, yb - 10, cx + pw / 2 + 6, yb, FB, 2.3, { lt: 1.2 }); for (let x = cx - pw / 2 - 4; x < cx + pw / 2 + 6; x += 13) T.vline(x, yb - 9, yb - 1, at(FB, 1));
  // the far roller (behind the shaft), the loam in the pan, the pan's back rim
  const disc = (dx, dy, r, bb) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r) continue; let t = bb + (x + y > r * 0.4 ? 0.8 : x + y < -r * 0.8 ? -0.7 : 0); if (d > r - 2) t += (x - y > 0 ? 1 : -0.4); else if (d < 3) t = bb + 1.6; else if (d < 4) t = bb - 1; T.px(dx + x, dy + y, at(IR, t)); } };
  disc(cx + 20, top - R0 + 6, R0 - 2, b - 0.6);
  // the king shaft, the crown wheel and the frame
  const fy = top - R0 * 2 - 40; post(T, cx - 2, fy, cx + 3, top + 2, { R: IR, b: b + 0.6 }); for (let x = cx - 24; x < cx + 24; x++) { T.px(x, fy + 14, at(IR, 3)); T.px(x, fy + 15, at(IR, 2)); T.px(x, fy + 16, at(IR, (x & 1) ? 2.6 : 1)); T.px(x, fy + 17, at(IR, (x & 1) ? 1.6 : 0.6)); }
  for (const px of [cx - pw / 2 + 4, cx + pw / 2 - 12]) post(T, px, fy - 6, px + 8, yb - 10, { b, seed: px }); beam(T, cx - pw / 2, fy - 12, cx + pw / 2, fy - 4, { b: b + 0.2 }); block(T, cx - 6, fy - 4, cx + 7, fy + 2, IR, 2.2);
  // the pinion on the line shaft (o.shaft: draw the shaft across), meshing on the crown wheel's teeth
  const py = fy + 8; for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const d = Math.hypot(x + 0.5, y + 0.5), a = Math.atan2(y, x); if (d > 5 + (Math.cos(a * 10) > 0.3 ? 1.2 : 0)) continue; T.px(cx + 30 + x, py + y, at(IR, d < 2 ? 3.4 : d > 5 ? 2.6 : 1.8)); }
  if (o.shaft) { for (let x = cx + 30; x < cx + pw; x++) { T.px(x, py, at(IR, 3)); T.px(x, py + 1, at(IR, 1.4)); } }
  // the pan: back rim, the loam heaped, the front band with its flange and ribs
  for (let x = Math.round(cx - pw / 2); x < cx + pw / 2; x++) { const lt = top + 2 - Math.round(3 * Math.sin((x - cx + pw / 2) / pw * Math.PI) + pn(x, 0, 8, 1, 4) * 2); for (let y = lt; y < top + 4; y++) T.px(x, y, at(LO, 3.2 + (y === lt ? 1.2 : 0) + (pn(x, y, 8, 4, 3) > 0.7 ? -0.6 : 0))); }
  for (let y = top + 3; y < yb - 10; y++) for (let x = Math.round(cx - pw / 2) - 2; x < cx + pw / 2 + 2; x++) { const u = (x + 0.5 - cx) / (pw / 2 + 2); let t = b + (u > 0.55 ? 1.1 : u > 0 ? 0.5 : u < -0.6 ? -0.7 : 0); if (y === top + 3) t += 1.4; if (y === top + 4) t -= 0.8; if ((Math.round(x - cx + 400) % 16) === 0 && y > top + 5) t -= 0.8; T.px(x, y, at(IR, t)); }
  // the near roller, face on, standing in the pan; the axle stub through its hub to the shaft
  disc(cx - 22, top - R0 + 8, R0, b); for (let x = cx - 22; x < cx; x++) { T.px(x, top - R0 + 8, at(IR, 3)); T.px(x, top - R0 + 9, at(IR, 1.4)); }
  return { top, fy }; }

// ---- a BELL KILN (an annealing kiln): a firebrick hovel whose profile is a bell, banded with iron, a firing mouth at its foot, a short neck at its crown
export function kiln(T, cx, yb, h, o = {}) { const D = h * (o.wf ?? 0.86), b = o.b ?? 2.3, dh = 0.24, prof = (t) => { if (t < dh) { const u = (dh - t) / dh; return 0.36 * Math.sqrt(Math.max(0, 1 - u * u)); } const q = (t - dh) / (1 - dh); return 0.36 - 0.03 * Math.sin(q * Math.PI * 0.9) + (q > 0.7 ? ((q - 0.7) / 0.3) ** 2 * 0.14 : 0); };
  for (let y = yb - h; y < yb; y++) { const t = (y + 0.5 - (yb - h)) / h, hw = D * prof(t); if (hw < 1) continue; firebrick(T, Math.round(cx - hw), y, Math.round(cx + hw), y + 1, { b, seed: o.seed ?? 3, ref: yb, ch: 6, lens: [8, 10, 12], soot: () => cl(1 - t * 2, 0, 1) * 0.7 });
    const xr = Math.round(cx + hw) - 1; T.px(xr, y, at(FB, b + 1.4)); T.px(xr - 1, y, at(FB, b + 0.6)); T.px(Math.round(cx - hw), y, at(FB, b - 1.4)); }
  // iron bands round the body (the hoops that hold a kiln together against its heat)
  for (const t of [0.34, 0.56, 0.78]) { const y = Math.round(yb - h + t * h), hw = D * prof(t); for (let x = Math.round(cx - hw) - 1; x <= cx + hw; x++) { T.px(x, y, at(IR, x > cx ? 3 : 1.8)); T.px(x, y + 1, at(IR, 1)); } }
  // the neck out of the dome's crown, its cap
  block(T, Math.round(cx - D * 0.07), yb - h - 12, Math.round(cx + D * 0.07), yb - h + 3, FB, b + 0.2, { lt: 1.4 }); block(T, Math.round(cx - D * 0.1), yb - h - 15, Math.round(cx + D * 0.1), yb - h - 11, FB, b + 0.8);
  // two firing mouths at the foot, unlike
  for (const [dx, hw] of [[-0.18, 7], [0.2, 5]]) { const mx = Math.round(cx + dx * D); hole(T, mx, yb - hw * 2, hw, yb, Dp[0]); archRing(T, mx, yb - hw * 2, hw, 3, { b: b + 0.2, glaze: true }); }
  if (o.smoke) plume(T, cx, yb - h - 16, o.smoke); }
