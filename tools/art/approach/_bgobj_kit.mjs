// The Castle Approach painter kit (PAR builder), shared by the background objects (`bgobj.mjs`) and the parallax strips (`_parallax_kit.mjs` re-exports it).
// The road up Velscour's crag: COLUMNAR BASALT (tall six-sided prisms seen side-on: a dark left facet, a front, a moonlit right facet, cup-shaped cross-joints), CYCLOPEAN
// retaining work (huge unmortared many-sided blocks fitted tight: a Voronoi of straight-edged cells, a warmer violet-grey than the basalt, lit top and right arrises),
// black rock-faced gate-stone, trilithon gates (monolith jambs, a lintel and a corbelled RELIEVING TRIANGLE with the flame-horn relief), blood-red banners and pavises with
// the FLAME HORNS in black, blackened iron, wind-bent black thorn, bronze bells (the castle's device), a storm sky and a cold moon upper right. Warmth only at braziers and
// guard lanterns (dim, `flames` where a flame burns). Outline ink Dp[0]. Everything flat and side-on; nothing rotated or scaled as a bitmap.
import { Img, hash as H0, vnoise, bayer, mix } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, bayer, vnoise, mix };
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const Dp = E.deep, St = E.stone, Sk = E.sky, Cd = E.cloud, Mo = E.moon, Ir = E.iron, Bk = E.bark, Lf = E.leaf, Wd = E.wood, Cp = E.carpet, Bl = E.blood, Br = E.bronze,
  Fl = E.flame, Mi = E.mist, Wt = E.water, Lp = E.lampstone, Ea = E.earth, Gl = E.glass, Gb = Z.gambeson, Bn = Z.bone, Mb = E.marble;
// basalt: deep blue-violet, moonlit prism edges; cyclopean: a warmer violet-grey (plum darks, a warm grey in the light)
export const BS = [Dp[0], Dp[1], Dp[2], St[2], St[3], St[4], St[5], St[6]];
// gate-stone: BLACK rock-faced blocks (the deep ramp): margins 1, boss faces 2, the boss's lit top-right edge 4..5, its cast shadow 0
export const GS = [Dp[0], Dp[1], Dp[2], Dp[3], Dp[4], Dp[5]];
export const CY = [Lp[0], Lp[1], Gb[0], Bn[0], Gb[1], Gb[2]];
const WH = new Map(); for (const R of [BS, GS, CY, Dp, St, Cd, Sk, Ir, Bk, Wd, Cp, Bl, Br, Fl, Mi, Wt, Lf, Ea, Mo, Gl, Mb]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };

// ---- the canvas: an Img whose x may wrap (parallax); `flames` = flame cores, `doors` = openings painted, `L` = lights laid after the fog ----------------------------------
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.flames = []; this.doors = []; this.L = []; }
  X(x) { x = Math.floor(x); return this.wrap ? ((x % this.w) + this.w) % this.w : x; }
  px(x, y, c) { x = this.X(x); y = Math.floor(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = this.X(x); y = Math.floor(y); return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, f ? c(x + i, y + j) : c); return this; }
  hline(x0, x1, y, c) { if (x1 < x0) [x0, x1] = [x1, x0]; for (let x = x0; x <= x1; x++) this.px(x, y, c); return this; }
  vline(x, y0, y1, c) { if (y1 < y0) [y0, y1] = [y1, y0]; for (let y = y0; y <= y1; y++) this.px(x, y, c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) { const col = f ? c(x, y) : c; if (col) this.px(x, y, col); } } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) { const r = fn(c, x, y); if (r) this.px(x, y, r); } } }
  // a thick line rasterised at its own angle (a beam, a branch, a strut): each step stamps a w-wide square; shade(t, side) may colour it
  seg(x0, y0, x1, y1, w, c) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5) + 1, f = typeof c === 'function'; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) { const px = Math.round(x - w / 2 + j), py = Math.round(y - w / 2 + k); this.px(px, py, f ? c(px, py, j, k, t) : c); } } return this; }
}
export const shade = (T, x0, y0, x1, y1, d = 1) => T.map(x0, y0, x1, y1, (c) => lit(c, -d));
// moon rim: top and right edges of what is painted in a box (the moon is upper right)
export function rim(T, x0, y0, x1, y1, o = {}) { const top = o.top ?? St[4], rt = o.right ?? St[3], src = new Uint32Array(T.d), A = (x, y) => { x = T.X(x); return x >= 0 && y >= 0 && x < T.w && y < T.h ? src[y * T.w + x] >>> 24 : 0; };
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!A(x, y)) continue; if (!A(x, y - 1)) T.px(x, y, top); else if (!A(x + 1, y)) T.px(x, y, rt); } }

// ---- COLUMNAR BASALT ----------------------------------------------------------------------------------------------------------------------------------------------
// prisms 10..18 wide standing side by side from yb up to top(i, x) (a skyline of broken column heads), each with a dark left facet, a front and a lit right facet (the moon
// catches the arris on some), cup-shaped cross-joints at random heights with a lit lip under each, a chipped corner here and there. lean(x, y) bends them (a fan).
// o.period: lay the columns on a ring of that width (parallax); o.t shifts the whole value (depth); o.R the ramp (BS).
export function basalt(T, x0, y0, x1, yb, o = {}) { const sd = o.seed ?? 1, R = o.R ?? BS, t0 = 3 + (o.t ?? 0), wmin = o.wmin ?? 10, wmax = o.wmax ?? 18, lean = o.lean, top = o.top;
  const cols = []; let x = o.period ? 0 : x0 - 40; const xend = o.period ? o.period : x1 + 40; let i = 0;
  while (x < xend) { let w = wmin + Math.floor(hash(i, 1, sd) * (wmax - wmin + 1)); if (o.period && xend - (x + w) < wmin) w = xend - x; cols.push({ x, w, i, rec: hash(i, 6, sd) > 0.78, lf: Math.max(2, Math.round(w * (0.18 + hash(i, 2, sd) * 0.22))), rf: Math.max(2, Math.round(w * (0.16 + hash(i, 3, sd) * 0.2))), tv: (hash(i, 4, sd) - 0.5) * 0.9, arris: hash(i, 5, sd) > 0.45 }); x += w; i++; }
  const find = (s) => { if (o.period) s = ((s % o.period) + o.period) % o.period; let lo = 0, hi = cols.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (cols[m].x <= s) lo = m; else hi = m - 1; } return cols[lo]; };
  const per = o.period, mzs = o.mz ?? 44, nx = per ? Math.max(1, Math.round(per / mzs)) : 0, mzx = per ? per / nx : mzs, hz = (i, j) => hash(nx ? ((i % nx) + nx) % nx : i, j, sd + 20);
  const macro = (x, y) => { const fx = x / mzx, fy = y / (mzs * 0.8), xi = Math.floor(fx), yi = Math.floor(fy), u = fx - xi, w = fy - yi, a = hz(xi, yi) + (hz(xi + 1, yi) - hz(xi, yi)) * u, b = hz(xi, yi + 1) + (hz(xi + 1, yi + 1) - hz(xi, yi + 1)) * u, m = a + (b - a) * w; return m > 0.62 ? 1 : m < 0.36 ? -1 : 0; };
  const jointsOf = (c) => { if (c.J) return c.J; const J = []; let y = yb - (6 + Math.floor(hash(c.i, 9, sd) * 30)); let k = 0; while (y > y0 - 60) { J.push(y); y -= (o.jmin ?? 8) + Math.floor(hash(c.i, 10 + k, sd) * ((o.jmax ?? 24) - (o.jmin ?? 8))); k++; } return (c.J = J); };
  const ph = per ? 3 + Math.floor(hash(7, 7, sd) * 5) : 0;   // no column joint falls on the strip's wrap
  for (let y = y0; y < yb; y++) for (let x = x0; x < x1; x++) { const s = x - ph - (lean ? lean(x, y) : 0), c = find(Math.floor(s)), lx = Math.floor(s) - c.x - (o.period ? 0 : 0); const lxx = ((lx % (o.period || 1e9)) + (o.period || 1e9)) % (o.period || 1e9);
    if (o.mask && !o.mask(x, y)) continue; const tp = top ? top(c.i, x, c) : y0; if (y < tp) continue; const J = jointsOf(c); let jt = 0, jd = 99;
    const dip = lxx > c.w * 0.3 && lxx < c.w * 0.7 ? 1 : 0; let seg = 0; for (const jy of J) { const dy = y - (jy + dip); if (dy >= -2 && dy <= 2 && Math.abs(dy) < Math.abs(jd)) jd = dy; if (y < jy + dip) seg++; }
    const zone = o.macro === false ? 0 : macro(x, y), hol = seg > 0 && seg < J.length && hash(c.i, seg, sd + 12) > (o.hollow ?? 0.95);
    let v = t0 + c.tv * 0.6 - (c.rec ? 0.9 : 0) + (hash(c.i, seg, sd + 8) - 0.5) * 0.8 + zone * 0.9 + (o.vol ? o.vol(x, y, c) : 0); if (lxx === 0 || (c.rec && lxx === 1)) { T.px(x, y, R[0]); continue; }
    if (hol) { T.px(x, y, jd === 1 || jd === 2 ? at(R, t0 - 0.6) : at(R, t0 - 2.4 + (lxx >= c.w - 2 ? 0.5 : 0))); continue; }   // a segment fallen out: a dark socket
    if (o.soft) { if (lxx < c.lf && c.arris) v -= 0.9; else if (lxx >= c.w - c.rf) v += zone < 0 ? 0.3 : 0.8; }
    else if (zone < 0) { if (lxx < c.lf) v -= 0.6; else if (lxx >= c.w - c.rf) v += 0.5; }
    else { if (lxx < c.lf) v -= 1.1; else if (lxx >= c.w - c.rf) v += 0.9; if (c.arris && zone > 0 && lxx === c.w - c.rf) v += 1; if (lxx === c.lf) v -= 0.3; }
    if (jd === 0) { T.px(x, y, o.soft ? at(R, v - 1.4) : R[0]); continue; } if (jd === 1) v += zone < 0 ? 0.5 : o.soft ? 0.7 : 1.1; else if (jd === -1 && !o.soft) v -= 0.7;
    if (y - tp < 2) v = lxx >= c.w - c.rf ? t0 + 3 : t0 + 2; if (y === tp && (lxx === 1)) continue;
    // a chipped corner: the top right of some segments lost a triangle (a darker hollow)
    for (const jy of J) { const dy = y - jy; if (dy > 1 && dy < 6 && lxx >= c.w - 6 + dy && hash(c.i, jy, sd + 4) > 0.72) v = t0 - 1.6; }
    T.px(x, y, at(R, v)); } return cols; }

// ---- CYCLOPEAN MASONRY ----------------------------------------------------------------------------------------------------------------------------------------------
// huge unmortared blocks of five to seven sides fitted tight: a jittered hex-grid Voronoi (straight edges), 1 px joints in ink, the top arris lit two steps, the right arris
// one, the foot and left side one down; per-block tone and a weathered patch (a cluster, not noise). o.sz block width, o.szy height, o.period wraps (parallax).
export function cycloIds(x0, y0, x1, y1, o = {}) { const sz0 = o.sz ?? 30, szy = o.szy ?? Math.round(sz0 * 0.72), sd = o.seed ?? 1, jit = o.jit ?? 0.36, ref = o.ref ?? y1;
  const n = o.period ? Math.max(1, Math.round(o.period / sz0)) : 0, sz = o.period ? o.period / n : sz0, w = x1 - x0 + 4, h = y1 - y0 + 4, id = new Int32Array(w * h);
  const site = (i, j) => { const ii = n ? ((i % n) + n) % n : i; return [(i + 0.5 + (j & 1) * 0.5 + (hash(ii, j, sd) - 0.5) * 2 * jit) * sz, ref - (j + 0.5 + (hash(ii, j, sd + 1) - 0.5) * 2 * jit * 0.8) * szy, ii, j]; };
  for (let y = y0 - 2; y < y1 + 2; y++) for (let x = x0 - 2; x < x1 + 2; x++) { const gi = Math.floor(x / sz), gj = Math.floor((ref - y) / szy); let best = 1e9, bid = 0;
    for (let j = gj - 1; j <= gj + 1; j++) for (let i = gi - 2; i <= gi + 1; i++) { const [sx, sy, ii] = site(i, j), d = ((x + 0.5 - sx) / (o.ax ?? 1)) ** 2 + (y + 0.5 - sy) ** 2; if (d < best) { best = d; bid = j * 4096 + ii + 1; } }
    id[(y - y0 + 2) * w + (x - x0 + 2)] = bid; }
  return { get: (x, y) => (x < x0 - 2 || y < y0 - 2 || x >= x1 + 2 || y >= y1 + 2 ? -1 : id[(y - y0 + 2) * w + (x - x0 + 2)]) }; }
export function cyclo(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? CY, sd = o.seed ?? 1, base = o.base ?? 2.4, I = cycloIds(x0, y0, x1, y1, o), mask = o.mask;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (mask && !mask(x, y)) continue; const id = I.get(x, y); if (I.get(x + 1, y) !== id || I.get(x, y + 1) !== id) { T.px(x, y, o.joint ?? Dp[0]); continue; }
    const bh = hash(id, 3, sd); let v = base + (bh < 0.22 ? -0.7 : bh > 0.8 ? 0.5 : 0) + (o.vol ? o.vol(x, y) : 0);
    if (I.get(x, y - 1) !== id) v += 1.7; else if (I.get(x, y - 2) !== id) v += 0.9; else if (I.get(x + 2, y) !== id) v += 0.8; else if (I.get(x, y + 2) !== id || I.get(x - 1, y) !== id) v -= 0.8;
    if (o.patch && vnoise(x / 7 + bh * 20, y / 5, sd + 3) > o.patch) v -= 0.8;   // a weathered patch (only where asked: stains need a cause)
    if (o.lichen && vnoise(x / 9, y / 2.5, sd + 9) > 0.8 && I.get(x, y - 3) === id) { T.px(x, y, at(o.lichen, 1 + (hash(x >> 2, y, 2) > 0.5 ? 1 : 0))); continue; }
    T.px(x, y, at(R, v)); } return I; }

// ---- BLACK ROCK-FACED GATE-STONE -------------------------------------------------------------------------------------------------------------------------------------
// courses of unequal height (16..24) of black basalt blocks, each with a 2 px tooled margin round a rough projecting boss (lit top right, shadow under), uneven joints
export function rockface(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 1, ref = o.ref ?? y1, R = o.R && o.R !== BS ? o.R : GS, t0 = (o.t ?? 2.4) - 0.3; let yy = ref, row = 0; const rows = [], alt = o.ch === undefined || o.alt;
  // courses alternating 12 and 20 (unless a fixed course height is asked), stones of uneven length per course; each a projecting rough BOSS inside a tooled margin:
  // the boss lit along its top and right edges (the moon, upper right), its face in two values split by a ragged line, its shadow cast on the margin below and left
  const ph = Math.floor(hash(0, 9, sd) * 2); while (yy > y0 - 40) { const ch = alt ? ((row + ph) & 1 ? 20 : 12) : o.ch + Math.floor(hash(row, 1, sd) * 9) - 4; rows.push([yy - ch, yy, row]); yy -= ch; row++; }
  for (const [ra, rb, r] of rows) { const tall = rb - ra >= 18, bw0 = (o.bw ?? 40) * (alt ? (tall ? 1.1 : 0.7) : 1), P = o.period, ph = P ? Math.floor(hash(r, 2, sd) * bw0) : 0; let xx = P ? ph : x0 - Math.floor(hash(r, 2, sd) * 30), k = 0; const xe = P ? P + ph : x1;
    while (xx < xe) { let bw = Math.max(8, Math.round(bw0 + (hash(r, k + 3, sd) - 0.5) * bw0 * 0.7)); if (P && xe - (xx + bw) < bw0 * 0.5) bw = xe - xx; const bx0 = xx, bx1 = xx + bw, tv = (hash(r, k + 40, sd) - 0.5) * 0.5, bh = rb - ra, m = o.m ?? (bh >= 18 ? 3 : 2);
      const jl = (j) => Math.floor(hash(r * 7 + k, j, sd + 5) * 2), split = 0.35 + hash(r, k + 70, sd) * 0.3;
      for (let y = Math.max(ra, y0); y < Math.min(rb, y1); y++) for (let x = P ? bx0 : Math.max(bx0, x0); x < (P ? bx1 : Math.min(bx1, x1)); x++) { if (o.mask && !o.mask(x, y)) continue; const lx = x - bx0, ly = y - ra; let v;
        if (lx === 0 || ly === 0) { T.px(x, y, Dp[0]); continue; }
        const bl = m + jl(ly), br = bw - m - 1 - jl(ly + 50), bt = m + jl(lx + 100), bb = bh - m - 1 - jl(lx + 150);
        if (lx < bl || lx > br || ly < bt || ly > bb) { v = t0 - 0.9 + tv; if ((ly > bb && ly <= bb + 1) || (lx < bl && lx >= bl - 1)) v = t0 - 2; }   // the margin; the boss's cast shadow
        else { const u = (lx - bl) / Math.max(1, br - bl), w = (ly - bt) / Math.max(1, bb - bt); v = t0 + tv + (u - w > split - 0.5 ? 0.5 : 0); if (ly === bt) v = t0 + 2.2; else if (lx === br) v = t0 + 1.6; else if (ly === bt + 1 && u > 0.3) v = t0 + 1.2; }
        T.px(x, y, at(R, v)); } xx = bx1; k++; } } }

// a damp STREAK washed down from a coping (the one stain with a cause): 2..3 px wide, tapering, one step darker on the stone under it
export function drip(T, x, y, len) { for (let j = 0; j < len; j++) { const w = j < len * 0.5 ? 3 : 2, ox = j > len * 0.6 && (x & 1) ? 1 : 0; for (let i = 0; i < w; i++) { const c = T.get(x + i + ox, y + j); if (c >>> 24 && c !== Dp[0]) T.px(x + i + ox, y + j, lit(c, -1)); } } }
// a FLAT GABLE END seen square (never a roof plane): the triangle in one value, a verge of coping stones along both slopes (its outer edge lit, the right slope more,
// joints every ~10 px), kneelers at the eaves, an apex stone
export function gable(T, x0, x1, ye, h, o = {}) { const R = o.R ?? CY, v0 = o.t ?? 2.1, mx = (x0 + x1) / 2, hw = (x1 - x0) / 2, vw = o.verge ?? 3;
  T.poly([[x0, ye], [mx, ye - h], [x1, ye]], at(R, v0));
  for (let y = Math.round(ye - h); y < ye; y++) { const q = (y - (ye - h)) / h, xl = Math.round(mx - hw * q), xr = Math.round(mx + hw * q), jt = Math.floor((y - (ye - h)) / 7) % 2;
    for (let i = 0; i < vw; i++) { T.px(xl + i, y, i === 0 ? at(R, v0 + 1.4) : at(R, v0 + 0.6 - (jt && i === vw - 1 ? 0.6 : 0))); T.px(xr - i, y, i === 0 ? at(R, v0 + 2.4) : at(R, v0 + 1.1 - (jt && i === vw - 1 ? 0.6 : 0))); }
    if ((y - Math.round(ye - h)) % 7 === 6) { T.px(xl + 1, y, Dp[0]); T.px(xr - 1, y, Dp[0]); } }
  for (const [kx, s2] of [[x0 - 1, -1], [x1 - 4, 1]]) { T.rect(kx, ye - 4, 5, 4, at(R, v0 + 0.5)); T.hline(kx, kx + 4, ye - 4, at(R, v0 + (s2 > 0 ? 2.4 : 1.4))); T.hline(kx, kx + 4, ye - 1, Dp[0]); }
  T.rect(Math.round(mx) - 2, Math.round(ye - h) - 3, 5, 4, at(R, v0 + 0.7)); T.hline(Math.round(mx) - 2, Math.round(mx) + 2, Math.round(ye - h) - 3, at(R, v0 + 2.2)); }
// a DRUM seen square: courses alternating 12 and 20 of black rock-faced blocks whose joints fall at equal angles round the drum (so the blocks narrow toward both
// edges), the value banded across the width (shadow left, the lit band right of centre, a falloff at the right limb)
export const drumBand = (s) => (s < -0.78 ? -1.5 : s < -0.42 ? -0.9 : s < -0.05 ? -0.3 : s < 0.38 ? 0.3 : s < 0.74 ? 0.9 : 0.4);
export function drumWall(T, cx, w, y0, y1, o = {}) { const sd = o.seed ?? 3, R = o.R ?? GS, t0 = o.t ?? 2, hw = w / 2, dA = o.dA ?? 0.5; let y = y1, r = 0;
  while (y > y0) { const ch = r & 1 ? 12 : 20, ya = Math.max(y0, y - ch), ph = (r & 1) * dA * 0.5 + hash(r, 1, sd) * 0.1;
    for (let yy = ya; yy < y; yy++) for (let x = Math.ceil(cx - hw); x < cx + hw; x++) { const sx = (x + 0.5 - cx) / hw; if (Math.abs(sx) >= 1) continue; const th = Math.asin(sx), k = Math.floor((th + Math.PI / 2 + ph) / dA), kt = (th + Math.PI / 2 + ph) / dA - k, ly = yy - ya;
      const thN = Math.asin(Math.min(1, (x + 1.5 - cx) / hw)), kN = Math.floor((thN + Math.PI / 2 + ph) / dA); let v = t0 + drumBand(sx) + (hash(r, k, sd) - 0.5) * 0.4;
      if (ly === 0 || kN !== k && x + 1 < cx + hw) { T.px(x, yy, Dp[0]); continue; }
      const m = ch >= 18 ? 3 : 2; if (ly < m || ly >= ch - m || kt < 0.12 || kt > 0.88) v -= 0.8; else { if (ly === m) v += 1.6; else if (kt > 0.8) v += 0.9; if (ly === ch - m - 1) v -= 0.6; }
      T.px(x, yy, at(R, v)); } y = ya; r++; } }
// a CONE cap banded like the drum under it (never split at its axis): slate courses every 6, the eave overhang ov
export function cone(T, cx, yb, hw, h, o = {}) { const R = o.R ?? BS, t0 = o.t ?? 2.4; for (let y = Math.round(yb - h); y < yb; y++) { const q = (y - (yb - h)) / h, w = hw * q; for (let x = Math.round(cx - w); x < cx + w; x++) { const sx = (x + 0.5 - cx) / Math.max(1, w);
      let v = t0 + drumBand(sx) * 1.1 - ((yb - y) % 6 === 0 ? 0.6 : 0); if (x === Math.round(cx - w)) v = 0; T.px(x, y, at(R, v)); } } }

// ---- small iron and cloth ---------------------------------------------------------------------------------------------------------------------------------------------
// iron spikes pointing UP along a coping (pitch 5..7), each 2 wide with a lit right edge and a point
export function spikes(T, x0, x1, y, o = {}) { const p = o.pitch ?? 6, h = o.h ?? 8; for (let x = x0 + 1; x < x1 - 1; x += p) { const hh = h - (hash(x, 1, 7) > 0.8 ? 2 : 0); for (let j = 0; j < hh; j++) { T.px(x, y - 1 - j, Ir[j > hh - 2 ? (o.dull ? 2 : 3) : 1]); if (j < hh - 2) T.px(x + 1, y - 1 - j, Ir[j > hh - 4 ? (o.dull ? 2 : 3) : (o.dull ? 1 : 2)]); } } }
// the FLAME HORNS: two horns rising from a boss, curving out and up, their outer edges licked into flame. s 0 = 7 px, 1 = 11 px, 2 = 15 px, 3 = 21 px wide
const FH = [
  ['X.X...X.X', '.X.....X.', 'XX.....XX', 'XX.....XX', '.XX...XX.', '..XXXXX..', '...XXX...'],
  ['X..X...X..X', '.XX.....XX.', '.X.......X.', 'XX.......XX', 'XX.......XX', 'XXX.....XXX', '.XXX...XXX.', '..XXXXXXX..', '....XXX....'],
  ['.X..X.....X..X.', 'X.XX.......XX.X', '.XX.........XX.', '.XX.........XX.', 'XXX.........XXX', 'XXX.........XXX', 'XXXX.......XXXX', '.XXXX.....XXXX.', '..XXXXX.XXXXX..', '....XXXXXXX....', '......XXX......'],
  ['.X...X.........X...X.', 'X.X.XX.........XX.X.X', '.XX.X...........X.XX.', '.XXX.............XXX.', 'XXXX.............XXXX', 'XXXX.............XXXX', 'XXXX.............XXXX', 'XXXXX...........XXXXX', '.XXXXX.........XXXXX.', '.XXXXXX.......XXXXXX.', '..XXXXXXX...XXXXXXX..', '...XXXXXXXXXXXXXXX...', '.....XXXXXXXXXXX.....', '........XXXXX........'],
];
export function horns(T, cx, y, s = 1, c = Dp[0], hi = null) { const g = FH[s], w = g[0].length, x0 = Math.round(cx - (w - 1) / 2); g.forEach((row, j) => { for (let i = 0; i < w; i++) if (row[i] === 'X') { const lit = hi && (row[i + 1] !== 'X') && i > w / 2; T.px(x0 + i, y + j, lit ? hi : c); } }); return g.length; }
// a hanging banner (gonfalon) from a rod at y, x0..x0+w, h long: folds in three tones (the lit side of each crest on the right), a tail ('swallow' | 'point' | 'fringe'),
// the flame horns in black near the top; o.sway pushes the lower half aside (wind); o.dull drops the reds a step (the back layer)
export function banner(T, x0, y, w, h, o = {}) { const R = o.R ?? Cp, d = o.dull ?? 0, tail = o.tail ?? 'swallow', sd = o.seed ?? 3, nf = o.folds ?? Math.max(2, Math.round(w / 7)), sway = o.sway ?? 0;
  for (let j = 0; j < h; j++) { const q = j / h, dx = Math.round(sway * q * q), tl = tail === 'swallow' ? Math.max(0, (q - 0.82) / 0.18) : tail === 'point' ? Math.max(0, (q - 0.78) / 0.22) : 0;
    for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; if (tail === 'swallow' && Math.abs(u - 0.5) < tl * 0.5) continue; if (tail === 'point' && Math.abs(u - 0.5) > 0.5 - tl * 0.5) continue;
      const f = Math.sin(u * nf * Math.PI * 2 + sd + q * 0.8), g = Math.cos(u * nf * Math.PI * 2 + sd + q * 0.8); let v = 2.2 - d + (f > 0.55 ? 0.9 : f < -0.55 ? -0.9 : 0) + (g < -0.6 && f > 0 ? 0.6 : 0) + (i === w - 1 ? 0.4 : 0) - (i === 0 ? 0.6 : 0);
      if (tail === 'fringe' && j >= h - 4) v = ((i >> 1) & 1) ? (j >= h - 2 ? -9 : 1.2 - d) : 1.2 - d; if (v === -9) continue; T.px(x0 + i + dx, y + j, at(R, v)); } }
  if (o.device !== false && w >= 7) { const s = w >= 26 ? 3 : w >= 18 ? 2 : w >= 13 ? 1 : 0, yy = y + Math.round(h * (o.devY ?? 0.18)); horns(T, x0 + (w - 1) / 2 + Math.round(sway * 0.03), yy, s, Dp[0]); }
  // the rod: blackened iron with knobs, lit on top
  if (o.rod !== false) { T.hline(x0 - 2, x0 + w + 1, y - 1, Ir[2]); T.hline(x0 - 2, x0 + w + 1, y - 2, Ir[3]); T.rect(x0 - 4, y - 3, 2, 3, Ir[2]); T.rect(x0 + w + 2, y - 3, 2, 3, Ir[3]); } }
// a banner streaming in the wind from a pole at (x, y): length len to the side `dir` (-1 left, 1 right), h deep at the hoist narrowing to a swallowtail, waves growing along it
export function streamer(T, x, y, len, h, o = {}) { const dir = o.dir ?? -1, R = o.R ?? Cp, d = o.dull ?? 0, sd = o.seed ?? 1, amp = o.amp ?? 4, wl = o.wl ?? 30, fall = o.fall ?? 0.12;
  const off = (i) => amp * (i / len) * Math.sin(i / wl * Math.PI * 2 + sd) + fall * i, slope = (i) => off(i + 1) - off(i);
  for (let i = 0; i < len; i++) { const q = i / len, hh = h * (1 - q * 0.35), notch = q > 0.85 ? (q - 0.85) / 0.15 * hh * 0.5 : 0, cy = y + off(i), sl = slope(i);
    for (let j = 0; j < hh; j++) { if (notch && Math.abs(j - hh / 2) < notch) continue; const v = 2.2 - d + (sl < -0.12 ? 0.9 : sl > 0.12 ? -0.9 : 0) + (j === 0 ? 0.5 : 0) - (j >= hh - 1 ? 0.6 : 0); T.px(x + dir * i, Math.round(cy + j), at(R, v)); } }
  if (o.device !== false && h >= 9) horns(T, x + dir * Math.round(h * 0.9), Math.round(y + off(Math.round(h * 0.9)) + 1), h >= 16 ? 1 : 0, Dp[0]); }
// a timber pole with iron bands, a spear finial pointing UP (or the flame horns in iron), from y0 (the finial's foot) to yb
export function pole(T, x, y0, yb, o = {}) { const w = o.w ?? 4, R = o.R ?? Bk; for (let y = y0; y < yb; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(R, i === 0 ? 0.6 : i === w - 1 ? 3.4 : 2));
  for (let y = y0 + 10; y < yb - 6; y += o.band ?? 26) { T.hline(x - 1, x + w, y, Ir[2]); T.hline(x - 1, x + w, y + 1, Ir[1]); T.px(x + w, y, Ir[3]); }
  if (o.finial === 'horns') horns(T, x + (w - 1) / 2, y0 - 7, 0, Ir[1], Ir[3]); else if (o.finial !== false) { const cx = x + (w >> 1); for (let j = 0; j < 9; j++) { const hw = j < 6 ? Math.floor(j / 2.2) : 2 - (j - 6); for (let i = -hw; i <= hw; i++) T.px(cx + i - (w & 1 ? 0 : 0), y0 - 9 + j, i > 0 ? Ir[4] : Ir[2]); } T.hline(cx - 2, cx + 2, y0 - 1, Ir[2]); } }
// a PAVISE planted on its foot: a tall shield with rounded shoulders and a raised central ridge, painted blood red with the black flame horns, its prop leg behind on the left
export function pavise(T, cx, yb, o = {}) { const h = o.h ?? 46, w = o.w ?? 26, d = o.dull ?? 0, x0 = Math.round(cx - w / 2), y0 = yb - h, R = o.R ?? Cp;
  if (o.prop !== false) T.seg(x0 - 6, yb - 1, x0 + 6, y0 + 12, 2, Bk[1]);
  for (let y = y0; y < yb - 3; y++) for (let x = x0; x < x0 + w; x++) { const lx = x - x0, ly = y - y0; if (ly < 4 && (lx < 4 - ly || lx > w - 5 + ly)) continue; const u = lx / (w - 1), ridge = Math.abs(lx - (w - 1) / 2) < 1.6;
    let v = 2.1 - d + (u > 0.55 ? 0.5 : u < 0.2 ? -0.6 : 0); if (lx === 0 || lx === w - 1 || ly === 0) { T.px(x, y, lx === w - 1 ? Ir[2] : Ir[1]); continue; }
    if (ridge) v = lx >= (w - 1) / 2 ? 3.1 - d : 1.2 - d; if (o.worn && vnoise(x / 3, y / 3, o.seed ?? 2) > 0.72) v -= 1; T.px(x, y, at(R, v)); }
  horns(T, cx, y0 + Math.round(h * 0.2), w >= 24 ? 1 : 0, Dp[0]); for (const fx of [x0 + 3, x0 + w - 5]) T.rect(fx, yb - 3, 2, 3, Ir[1]); }
// a bronze bell seen square: crown, shoulder, waist and flared lip, shaded round (left dark, right lit); hung from (cx, y0), h tall
export function bell(T, cx, y0, h, o = {}) { const R = o.R ?? Br, d = o.dull ?? 0, wmax = h * 0.92;
  T.rect(Math.round(cx - 2), y0, 4, 3, at(R, 2 - d)); for (let j = 3; j < h; j++) { const q = (j - 3) / (h - 3), hw = (q < 0.12 ? 0.32 + q * 1.3 : q < 0.8 ? 0.48 + (q - 0.12) * 0.22 : 0.63 + (q - 0.8) * 0.9) * wmax / 2 * 1.02;
    for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; let v = 2.4 - d + (u > 0.35 ? 1.2 : u > -0.1 ? 0.4 : u < -0.6 ? -1 : -0.3) + (j > h - 3 ? -0.5 : 0); if (j === h - 4 || j === Math.round(h * 0.38)) v -= 0.8; T.px(x, y0 + j, at(R, v)); } } }
// a horn lantern: an iron cap and base, four dim horn panes (warm), hung by a ring at (cx, y0)
export function lantern(T, cx, y0, o = {}) { const w = o.w ?? 7, h = o.h ?? 10, x0 = Math.round(cx - w / 2); T.px(cx, y0, Ir[2]); T.rect(x0, y0 + 1, w, 2, Ir[2]); T.hline(x0 + 1, x0 + w - 1, y0 + 1, Ir[3]);
  for (let y = y0 + 3; y < y0 + h - 2; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, x === x0 || x === x0 + w - 1 || x === x0 + (w >> 1) ? Ir[1] : at(Wd, (o.lit ?? 3.2) + (y > y0 + 5 ? 0.6 : 0))); T.rect(x0, y0 + h - 2, w, 2, Ir[2]); if (o.flame !== false && o.flames) o.flames.push([x0 + (w >> 1) - 1, y0 + 5]); }

// ---- WIND-BENT BLACK THORN -----------------------------------------------------------------------------------------------------------------------------------------
// a flag-form tree: a leaning trunk that tapers, limbs that curve downwind (o.wind -1: to the left) and up at their ends, forks to twigs; each limb is stamped round discs
// shaded by the moon (upper right lit, lower left dark); thorns are 2 px spurs on the thinner limbs. o.len trunk length, o.w trunk width, o.depth forks.
export function thorn(T, x, yb, o = {}) { const sd = o.seed ?? 1, wind = o.wind ?? -1, R = o.R ?? Bk, depth = o.depth ?? 3, lift = o.lift ?? 0; let n = 0;   // lift: a step up for a painter that darkens after
  const disc = (cx, cy, r, a = Math.PI / 2) => { const rr = Math.max(0.5, r); for (let py = Math.floor(cy - rr); py <= cy + rr; py++) for (let px = Math.floor(cx - rr); px <= cx + rr; px++) { const dx = px + 0.5 - cx, dy = py + 0.5 - cy; if (dx * dx + dy * dy > rr * rr + 0.25) continue; const l = rr < 1.1 ? 0 : (dx * 0.7 - dy * 0.7) / rr;
    let v = l > 0.3 ? 2.7 : l < -0.35 ? 0.7 : 1.6; if (rr >= 2.6 && o.ridges !== false) { const off = dx * Math.sin(a) + dy * Math.cos(a); if (((Math.floor(off + rr + 0.5) % 3) + 3) % 3 === 0) v -= 0.9; } T.px(px, py, at(R, v + lift)); } };
  const limb = (x0, y0, ang, len, w0, w1, lv, bend) => { n++; const steps = Math.ceil(len * 1.4); let x1 = x0, y1 = y0, a = ang; const pts = [];
    for (let i = 0; i <= steps; i++) { const t = i / steps; pts.push([x1, y1, w0 + (w1 - w0) * t, a]); a += bend / steps; x1 += Math.cos(a) * len / steps; y1 -= Math.sin(a) * len / steps; }
    for (const [px, py, w, aa] of pts) disc(px, py, w / 2, aa);
    if (w1 < 2.6) for (let t = 0.25; t < 0.9; t += 0.22 + hash(n, t * 9, sd) * 0.12) { const p = pts[Math.floor(t * steps)], sg = hash(n, t * 31, sd) > 0.5 ? 1 : -1, na = p[3] + sg * 0.9, r = p[2] / 2; T.px(Math.round(p[0] + Math.cos(na) * (r + 1)), Math.round(p[1] - Math.sin(na) * (r + 1)), R[1]); T.px(Math.round(p[0] + Math.cos(na) * (r + 2)), Math.round(p[1] - Math.sin(na) * (r + 2)), R[1]); }
    if (lv >= depth || w1 < 1) return; const kids = lv === 0 ? (o.limbs ?? 4) : lv === 1 ? 3 : 2;
    for (let k = 0; k < kids; k++) { const t = lv === 0 ? 0.38 + 0.6 * (k + hash(n, k, sd) * 0.5) / kids : 0.45 + 0.5 * (k + hash(n, k, sd) * 0.6) / kids, p = pts[Math.min(steps, Math.floor(t * steps))], r = hash(n, k + 3, sd);
      let a2 = lv === 0 ? 1.7 + r * 1.15 : p[3] + (r - 0.5) * 1.1 + 0.18; if (lv > 0) a2 = Math.min(3.05, Math.max(1.2, a2)); if (wind > 0) a2 = Math.PI - a2;
      const L2 = (lv === 0 ? len * 0.8 : len * 0.6) * (0.6 + hash(n, k + 5, sd) * 0.5), wk = Math.max(0.9, p[2] * (lv === 0 ? 0.6 : 0.62)); limb(p[0], p[1], a2, L2, wk, Math.max(0.8, wk * 0.45), lv + 1, (wind < 0 ? 0.35 : -0.35) * hash(n, k + 7, sd)); }
    if (lv === 0 && kids) { const p = pts[steps]; limb(p[0], p[1], p[3] + (wind < 0 ? 0.25 : -0.25), len * 0.5, p[2], Math.max(0.8, p[2] * 0.4), lv + 1, 0.2 * (wind < 0 ? 1 : -1)); } };
  limb(x, yb, Math.PI / 2 + (wind < 0 ? 0.22 : -0.22) * (o.lean ?? 1), o.len ?? 44, o.w ?? 7, (o.w ?? 7) * 0.5, 0, (wind < 0 ? 0.42 : -0.42) * (o.lean ?? 1)); }

// ---- GATES AND OPENINGS (frames only, never a leaf) ------------------------------------------------------------------------------------------------------------------
const opening = (T, x0, y0, x1, y1, topFn, o = {}) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (topFn && y < topFn(x)) continue; T.px(x, y, at(Dp, (o.v ?? 0.8) + (y - y0) / (y1 - y0) * 0.8 - (x < x0 + 4 ? 0.6 : 0) - (y < y0 + 5 ? 0.4 : 0))); } };
// a monolith (a single great stone, rock-faced), x0..x1 by y0..y1: lit top and right arris, a few tool scars
export function mono(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? CY, b = o.t ?? 2.5, sd = o.seed ?? 1; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { let v = b + (y < y0 + 2 ? 1.6 : 0) + (x >= x1 - 2 ? 0.8 : 0) + (x === x0 ? -0.8 : 0) + (y >= y1 - 2 ? -0.8 : 0);
    T.px(x, y, at(R, v)); } T.hline(x0, x1 - 1, y1 - 1, Dp[0]); T.vline(x0, y0, y1 - 1, Dp[0]); }
// a TRILITHON gate: two monolith jambs, a great lintel, over it a corbelled RELIEVING TRIANGLE filled by a relief slab with the flame horns (the Approach's own gate).
// The opening is w x h inside the jambs with its foot on yb; records it in T.doors.
export function trilithon(T, cx, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, J = o.j ?? 10, LH = o.lh ?? 14, R = o.R ?? CY, ox0 = Math.round(cx - w / 2), ox1 = ox0 + w, top = yb - h; T.doors.push({ cx, yb, w, h, x0: ox0, x1: ox1, y0: top, kind: 'trilithon' });
  mono(T, ox0 - J, top, ox0, yb, { R, seed: 3 }); mono(T, ox1, top, ox1 + J, yb, { R, seed: 4 }); mono(T, ox0 - J - 6, top - LH, ox1 + J + 6, top, { R, seed: 5, t: 2.7 });
  if (o.tri !== false) { const th = o.th ?? Math.round(w * 0.55), tb = top - LH; T.poly([[ox0 - 2, tb], [cx, tb - th], [ox1 + 2, tb]], (x, y) => { const q = (tb - y) / th; return at(R, 1.4 + (x > cx + 2 ? 0.5 : 0) + (vnoise(x / 4, y / 4, 7) > 0.66 ? -0.7 : 0)); });
    for (let y = tb - th; y < tb; y++) { const q = (y - (tb - th)) / th, hwb = (ox1 - ox0 + 4) / 2, xl = Math.round(cx - hwb * q), xr = Math.round(cx + hwb * q); T.px(xl, y, Dp[0]); T.px(xr, y, at(R, 4)); T.px(xr - 1, y, Dp[0]); }
    horns(T, cx, tb - Math.round(th * 0.62), th >= 26 ? 2 : th >= 18 ? 1 : 0, Dp[0], at(R, 4)); }
  opening(T, ox0, top, ox1, yb, null, o); for (let y = top; y < yb; y++) T.px(ox1 - 1, y, Dp[2]); }
// a black rock-faced VOUSSOIR arch round a w x h opening (a gate passage): jambs of rock-faced blocks, a round head of wedge voussoirs with a keystone
export function voussoir(T, cx, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, J = o.j ?? 9, R = o.R ?? GS, rw = o.ring ?? 9, hw = w / 2, spring = yb - h + hw, ox0 = Math.round(cx - hw), ox1 = ox0 + w; T.doors.push({ cx, yb, w, h, x0: ox0, x1: ox1, y0: yb - h, kind: 'voussoir' });
  rockface(T, ox0 - J, spring, ox0, yb, { R, ch: 14, bw: J, seed: 11, t: o.t ?? 2.6 }); rockface(T, ox1, spring, ox1 + J, yb, { R, ch: 16, bw: J, seed: 12, t: o.t ?? 2.6 });
  const nv = o.nv ?? 9; for (let y = spring - hw - rw - 1; y <= spring; y++) for (let x = ox0 - rw; x < ox1 + rw; x++) { const dx = x + 0.5 - cx, dy = spring - y + 0.5, r = Math.hypot(dx, dy); if (dy < 0 || r < hw || r > hw + rw) continue;
    const a = Math.atan2(dy, dx), k = Math.floor(a / Math.PI * nv), ka = a / Math.PI * nv - k, key = k === (nv >> 1); let v = (o.t ?? 2.6) + (key ? 0.8 : 0) + (r > hw + rw - 2 ? 0.9 : 0) + (dx > 0 ? 0.4 : -0.2);
    if (ka < 0.12 || r < hw + 1) { T.px(x, y, Dp[0]); continue; } if (vnoise(x / 4, y / 4, 13) > 0.7) v -= 0.9; T.px(x, y, at(R, v)); }
  opening(T, ox0, yb - h, ox1, yb, (x) => { const dx = x + 0.5 - cx; return Math.abs(dx) >= hw ? yb - h : spring - Math.sqrt(hw * hw - dx * dx); }, o); }
// a CORBELLED arch (courses stepping in to meet at a point, the Cyclopean way): an opening w x h whose upper part closes in steps of `st`
export function corbelArch(T, cx, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, R = o.R ?? CY, st = o.st ?? 6, hw = w / 2, ox0 = Math.round(cx - hw), ox1 = ox0 + w, sp = yb - h + Math.round(hw * 1.1); T.doors.push({ cx, yb, w, h, x0: ox0, x1: ox1, y0: yb - h, kind: 'corbel' });
  const topAt = (x) => { const dx = Math.abs(x + 0.5 - cx); const steps = Math.floor((hw - dx) / (hw / Math.max(1, Math.round((sp - (yb - h)) / st)))); return Math.max(yb - h, sp - steps * st); };
  opening(T, ox0, yb - h, ox1, yb, topAt, o); for (let x = ox0; x < ox1; x++) { const t = topAt(x); if (t > yb - h) { T.px(x, t - 1, at(R, 4)); T.px(x, t - 2, Dp[0]); } } }

// ---- terrain ------------------------------------------------------------------------------------------------------------------------------------------------------------
// scree: an apron of angular fallen rock fragments along prof(x) (the top line), small Voronoi blocks with hard lit tops
export function scree(T, x0, x1, yb, prof, o = {}) { const sd = o.seed ?? 4; cyclo(T, x0, Math.min(...Array.from({ length: x1 - x0 }, (_, i) => prof(x0 + i))), x1, yb, { R: o.R ?? BS, sz: o.sz ?? 9, szy: o.szy ?? 6, seed: sd, base: o.t ?? 2.2, jit: 0.45, period: o.period, mask: (x, y) => y >= prof(x), patch: 0.85 }); }
// the switchback road's edge seen side-on: a coping of big blocks on top of a wall (a parapet), lit along its top
export function coping(T, x0, x1, y, h = 6, o = {}) { const R = o.R ?? CY, sd = o.seed ?? 2; let x = x0, k = 0; while (x < x1) { const bw = (o.bw ?? 22) + Math.floor(hash(k, 1, sd) * 14) - 6, xe = Math.min(x + bw, x1);
    if (o.streak !== false && k % 3 === 1 && hash(k, 2, sd) > 0.3) drip(T, x + Math.floor(hash(k, 3, sd) * Math.max(1, xe - x - 4)), y + h, 8 + Math.floor(hash(k, 4, sd) * 12)); for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < xe; xx++) T.px(xx, yy, xx === x ? Dp[0] : at(R, (yy === y ? 4 : yy === y + 1 ? 3.2 : yy === y + h - 1 ? 1.4 : 2.5) + (xx >= xe - 2 ? 0.5 : 0))); x = xe; k++; } }

// ---- road furniture ---------------------------------------------------------------------------------------------------------------------------------------------------------
// a parapet on a retaining wall: a low wall of small cyclopean blocks x0..x1 standing on y (its foot), h tall, with a coping of long stones on top
export function parapet(T, x0, x1, y, h = 14, o = {}) { cyclo(T, x0, y - h + 5, x1, y, { sz: o.sz ?? 14, szy: 8, seed: o.seed ?? 5, base: (o.base ?? 2.2), period: o.period, ref: y }); coping(T, x0 - 1, x1 + 1, y - h, 5, { seed: (o.seed ?? 5) + 1, bw: 18 }); }
// a blind RELIEVING ARCH set in cyclopean work: a ring of long wedge voussoirs (rw deep) over a span w springing at ys, its infill set back in small dark blocks
export function reliefArch(T, cx, ys, w, o = {}) { const hw = w / 2, rw = o.rw ?? 10, R = o.R ?? CY, nv = o.nv ?? 7, pointed = o.pointed;
  const inner = (x, y) => { const dx = x + 0.5 - cx, dy = ys - y; if (dy < 0) return Math.abs(dx) < hw; if (pointed) { const r = w * 0.8, ox = dx < 0 ? cx - hw + r : cx + hw - r; return Math.hypot(x + 0.5 - ox, dy) < r && Math.abs(dx) < hw; } return Math.hypot(dx, dy) < hw; };
  cyclo(T, Math.round(cx - hw), Math.round(ys - hw - 2), Math.round(cx + hw), o.yb ?? ys + 40, { sz: 11, szy: 7, seed: (o.seed ?? 3) + 50, base: (o.base ?? 2.2) - 1.1, mask: (x, y) => inner(x, y), period: o.period });
  // the ring: opaque voussoirs (one value each, the key a step up), radial joints in ink, the intrados and the EXTRADOS cut in ink (the wall's cells end there), the
  // outer course of each voussoir lit toward the moon; IMPOSTS (projecting slabs) at the springing on both sides
  for (let y = Math.round(ys - hw - rw - (pointed ? hw * 0.5 : 0)) - 1; y < ys; y++) for (let x = Math.round(cx - hw - rw) - 1; x < cx + hw + rw + 1; x++) { if (inner(x, y)) continue; const dx = x + 0.5 - cx, dy = ys - y + 0.5;
    let r = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (pointed) { const rr = w * 0.8, ox = dx < 0 ? -hw + rr : hw - rr; r = Math.hypot(dx - ox, dy) - (rr - hw); a = Math.atan2(dy, dx); }
    if (r > hw + rw + 1) continue; if (r > hw + rw - 0.2 || r < hw + 1) { T.px(x, y, Dp[0]); continue; } const k = Math.floor(a / Math.PI * nv), ka = a / Math.PI * nv - k, key = k === (nv >> 1);
    if (ka < 0.09) { T.px(x, y, Dp[0]); continue; } let v = (o.base ?? 2.2) + 0.5 + (key ? 0.5 : 0) + (hash(k, 3, o.seed ?? 3) - 0.5) * 0.4; if (r > hw + rw - 2.2) v += dx > 0 ? 1.3 : 0.7; else if (ka > 0.86 && dx > 0) v += 0.5; else if (ka < 0.2) v -= 0.4;
    T.px(x, y, at(R, v)); }
  for (const sg of [-1, 1]) { const xa = Math.round(sg < 0 ? cx - hw - rw - 3 : cx + hw - 2), xb = Math.round(sg < 0 ? cx - hw + 2 : cx + hw + rw + 3); for (let y = ys; y < ys + 5; y++) for (let x = xa; x < xb; x++) T.px(x, y, y === ys ? at(R, 4.2) : y === ys + 4 ? Dp[0] : x === xa ? Dp[0] : at(R, (o.base ?? 2.2) + 0.6 + (x >= xb - 2 ? 0.6 : 0))); } }
// an iron fire basket on a tripod: the basket (ribs) with its foot at yb, coals only (the flame is the engine's / a far dim cluster after the fog)
export function tripod(T, cx, yb, h = 40, o = {}) { for (const dx of [-8, 0, 8]) T.seg(cx + dx * 0.25, yb - h + 6, cx + dx, yb - 1, 2, dx > 0 ? Ir[3] : Ir[1]); for (let j = 0; j < 9; j++) { const hw = 6 - Math.floor(j / 3); for (let i = -hw; i <= hw; i++) T.px(cx + i, yb - h + j, (i + j) % 3 === 0 ? Dp[0] : at(Ir, 1.5 + (i > 0 ? 1 : 0))); } T.hline(cx - 7, cx + 7, yb - h, Ir[3]); }
// an empty GIBBET: an upright post, an arm braced from it, a chain and a hooped cage (empty) whose foot is at cageY; the post's foot at yb
export function gibbet(T, x, yb, h = 120, o = {}) { const dir = o.dir ?? 1, arm = o.arm ?? 34, cw = o.cw ?? 14, ch = o.ch ?? 26, ya = yb - h, R = o.R ?? Bk;
  for (let y = ya; y < yb; y++) for (let i = 0; i < 5; i++) T.px(x + i, y, at(R, i === 0 ? 0.6 : i >= 3 ? 2.8 : 1.8)); for (let i = -2; i < arm; i++) for (let j = 0; j < 4; j++) T.px(x + 2 + dir * i, ya + 2 + j, at(R, j === 0 ? 3 : j === 3 ? 0.8 : 1.8));
  T.seg(x + 2 + dir * 2, ya + 26, x + 2 + dir * 18, ya + 6, 2, R[1]); const hx = x + 2 + dir * (arm - 4); for (let y = ya + 6; y < ya + 6 + (o.chain ?? 14); y += 3) { T.rect(hx - 1, y, 2, 2, Ir[2]); T.px(hx, y + 2, Ir[1]); }
  const cy0 = ya + 6 + (o.chain ?? 14), cx0 = hx - cw / 2; for (let y = cy0; y < cy0 + ch; y++) { const q = (y - cy0) / ch, dome = q < 0.2 ? Math.sqrt(1 - ((0.2 - q) / 0.2) ** 2) : 1, hw = cw / 2 * dome;
    for (let x = Math.round(hx - hw); x < Math.round(hx + hw); x++) { const bar = Math.abs(x - hx) >= hw - 1 || (Math.round(x - cx0) % 4 === 0); const hoop = (y - cy0) % 9 === 0 || y === cy0 + ch - 1; if (bar || hoop) T.px(x, y, (x > hx) ? Ir[3] : Ir[2]); } } T.rect(hx - 1, cy0 - 2, 2, 2, Ir[3]); }

// ---- an object: paint on a canvas, crop to its bounds, add the dark outline, pad to at least 100 x 100 (empty; the foot stays bottom centre) -------------------------------
export function mk(W, H, fn, o = {}) { const T = new Cv(W, H); fn(T, W, H); const b = T.bounds(), c = T.crop(b.x - 1, b.y - 1, b.w + 2, b.h + 2); outline(c, Dp[0]);
  let f = T.flames.map(([x, y]) => [x - b.x + 1, y - b.y + 1]), out = c; const mw = Math.max(c.w, o.minW ?? 100), mh = Math.max(c.h, o.minH ?? 100);
  if (mw > c.w || mh > c.h) { out = new Img(mw, mh); const ox = (mw - c.w) >> 1, oy = mh - c.h; out.blit(c, ox, oy); f = f.map(([x, y]) => [x + ox, y + oy]); }
  return f.length ? { img: out, flames: f } : out; }
