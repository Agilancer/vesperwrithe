// Dukes' Row painter kit (PAR builder), shared by the background objects (`_bgobj_*.mjs`) and the parallax strips (`_parallax_kit.mjs` re-exports it), so a
// landmark is drawn ONE way wherever it stands (a mansion front, a pleached lime, a clipped hound, the dovecote, the belvedere).
// Everything is a FLAT stage flat seen square at Straker's scale (64 px): doorways 72 x 42 inside the jambs (parallax 56+), mansion storeys 96..110, windows
// 22..28 x 30..44, balustrades 34..38, hung things clear 88. The district is OSTENTATION gone a little to seed: honey-ochre STUCCO (lampstone) with PAINTED quoins
// (flat paint, flaking, no relief) and gilt fillets at the string courses; VERMICULATED rustication on the ground storeys (worm-tracked block faces between deep
// V-joints); creamH dressings (architraves, cornices, keystones); grey-and-gold livery; gilded wrought iron with spear finials UP; clipped yew and box (dark green,
// the clipping marks in short paired dashes, the moon on the upper-right crown); pleached limes (bare stems, a boxed hedge on stilts); warm narrow garden brick.
// Light: the MOON, upper right, cold (a cool rim on what meets the sky, picked per material); warmth only in a few dim lit panes (glassG 0..1) behind plum curtains.
// Master ramps only (ENV, ZOMBIE). Outline ink: ENV.hall[0].
import { Img, hash as H0, vnoise, bayer, mix } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, bayer, vnoise, mix };
// ONE WIND for the district: from the right (the dovecote's and the coach house's vanes point into it), so smoke and free branches lean LEFT everywhere
export const WIND = -1;
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const Ls = E.lampstone, Cr = E.creamH, Lm = E.limeH, St = E.stone, Gd = E.gold, Ir = E.iron, Lf = E.leaf, Gr = E.grass, Bk = E.bark, Wd = E.wood;
export const Fs = E.firestone, Pl = E.carpetPool, Gv = E.glassV, GG = E.glassG, Sk = E.sky, Cd = E.cloud, Dp = E.deep, Mo = E.moon, Hl = E.hall, Wt = E.water;
export const Mi = E.mist, Ea = E.earth, Fc = Z.fleshC, Bn = Z.bone, Dt = Z.dirt, Hr = Z.hair;
// clipped yew (night): the leaf ramp under two grass steps; box is the grass ramp itself
// dressings (cornices, architraves, balusters, urns): creamH over a shadowed cream and the honey darks; STUCCO: honey with earth half-steps for weathering
export const DR = [E.lampstone[1], E.lampstone[2], E.bark[4], E.creamH[0], E.creamH[1], E.creamH[2]], STU = [E.lampstone[1], E.lampstone[2], E.earth[4], E.lampstone[3], E.earth[5], E.lampstone[4], E.lampstone[5]];
export const YEW = [Lf[0], Lf[1], Lf[2], Lf[3], Gr[3], Gr[4]], BOX = [Lf[1], Gr[1], Gr[2], Gr[3], Gr[4], Gr[5]];
const WH = new Map(); // (filled below)
// step a colour up (+) or down (-) its own ramp
for (const R of [STU, DR, Ls, Cr, Lm, St, Gd, Ir, YEW, BOX, Lf, Gr, Bk, Wd, Fs, Pl, Gv, GG, Sk, Cd, Dp, Mo, Hl, Wt, Mi, Ea, Fc, Bn, Dt, Hr]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };
export const OL = Hl[0];

// periodic value noise over the 512 wrap of a strip (scale must divide 512); harmless on a plain canvas
export const PW = 512;
export const pn = (x, scale, seed = 0, y = 0) => { const n = PW / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = H0(((xi % n) + n) % n, y, seed), b = H0((((xi + 1) % n) + n) % n, y, seed); return a + (b - a) * s; };
// periodic 2D value noise (x wraps at 512, y free)
export const pn2 = (x, y, sx, sy, seed = 0) => { const y0 = Math.floor(y / sy), fy = y / sy - y0, s = fy * fy * (3 - 2 * fy); return pn(x, sx, seed, y0) * (1 - s) + pn(x, sx, seed, y0 + 1) * s; };

// a canvas whose writes may wrap left-right (strips); `flames` collects burning-flame points, `L` late passes (lit panes painted after the fog)
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.flames = []; this.L = []; }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = ((x % this.w) + this.w) % this.w; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = ((x % this.w) + this.w) % this.w; return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, f ? c(x + i, y + j) : c); return this; }
  hline(x0, x1, y, c) { if (x1 < x0) [x0, x1] = [x1, x0]; for (let x = x0; x <= x1; x++) this.px(x, y, c); return this; }
  vline(x, y0, y1, c) { if (y1 < y0) [y0, y1] = [y1, y0]; for (let y = y0; y <= y1; y++) this.px(x, y, c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.px(x, y, f ? c(x, y) : c); } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) { const r = fn(c, x, y); if (r) this.px(x, y, r); } } }
}
export const shade = (T, x0, y0, x1, y1, d = 1) => T.map(x0, y0, x1, y1, (c) => lit(c, -d));
// the shadow a projecting member (cornice, string course, sill, hood) casts on the wall under it: the moon is upper right, so it falls down and to the LEFT;
// a band h deep from x0 - h to x1 - 2, darkening wall and dressing a step (never glass or gilt)
const NOSH = new Set(); export const noShadow = (R) => R.forEach((c) => NOSH.add(c)); [E.gold, E.glassG, E.sky, E.deep, E.carpetPool, E.iron, E.hall].forEach(noShadow);
export function castShadow(T, x0, x1, y, h = 3) { for (let j = 0; j < h; j++) for (let x = x0 - h + j; x < x1 - 2 - j; x++) { const c = T.get(x, y + j); if (c >>> 24 && !NOSH.has(c)) T.px(x, y + j, lit(c, -1)); } }

// ---- masks (for clipped shapes, domes, statues) -----------------------------------------------------------------------------------------------------------------------
export class Mask {
  constructor(w, h, wrap = false) { this.w = w; this.h = h; this.wrap = wrap; this.m = new Uint8Array(w * h); }
  _i(x, y) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = ((x % this.w) + this.w) % this.w; return x >= 0 && y >= 0 && x < this.w && y < this.h ? y * this.w + x : -1; }
  set(x, y, v = 1) { const i = this._i(x, y); if (i >= 0) this.m[i] = v; }
  get(x, y) { const i = this._i(x, y); return i >= 0 ? this.m[i] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); return this; }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } return this; }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } return this; }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } return this; }
  ring(cx, cy, r0, r1, v = 1, a0 = -Math.PI, a1 = Math.PI) { for (let y = Math.floor(cy - r1); y <= Math.ceil(cy + r1); y++) for (let x = Math.floor(cx - r1); x <= Math.ceil(cx + r1); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx); if (d >= r0 && d < r1 && a >= a0 && a <= a1) this.set(x, y, v); } return this; }
  line(x0, y0, x1, y1, v = 1) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) + 1; for (let i = 0; i <= n; i++) { const t = i / n; this.set(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), v); } return this; }
  cat(x0, y0, x1, y1, sag, v = 1, w = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); for (let i = 0; i <= n; i++) { const t = i / n; for (let j = 0; j < w; j++) this.set(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t + 4 * sag * t * (1 - t)) + j, v); } return this; }
}

// ---- CLIPPED GREENERY: one shader for every yew, box, hound, peacock, cone and hedge --------------------------------------------------------------------------------------
// Paints the mask's value `v` cells with a clipped-leaf surface: the moon (upper right) on the crown and right flank (2 and 1 steps up), the under-left in shadow,
// the clipping marks as short paired dashes on a staggered 4 x 3 lattice (a lit dash over a dark one: a clipped tuft), never single specks; o.rough lets a few
// unclipped sprigs stand out of the top edge (neglect). R = YEW (default) or BOX.
export function clipped(T, M, x0, y0, x1, y1, o = {}) { const R = o.R ?? YEW, b = o.b ?? 2.6, v = o.v ?? 1, sd = o.seed ?? 3, ins = (x, y) => M.get(x, y) === v;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!ins(x, y)) continue;
    let ul = 0; for (let k = 1; k <= 4; k++) { if (!ins(x + k, y - k)) break; ul = k; } let sh = 0; for (let k = 1; k <= 3; k++) { if (!ins(x - k, y + k)) break; sh = k; }
    let t = b + (ul === 0 ? 2.1 : ul === 1 ? 1.2 : ul <= 3 ? 0.5 : 0) - (sh === 0 ? 1.2 : sh === 1 ? 0.6 : 0);
    if (!ins(x, y - 1)) t = Math.max(t, b + 1.4);
    const gy = Math.floor(y / 3), gx = Math.floor((x + (gy & 1) * 2) / 4), lx = (x + (gy & 1) * 2) - gx * 4, ly = y - gy * 3, h = hash(gx, gy, sd);
    // inside: broad lumps of growth (a soft low-frequency swell), then single leaves caught by the moon on a jittered scatter, never in rows: a lit leaf with
    // its shadow under-left, in three shapes
    if (ul > 1 && sh > 0) { const mm = o.mass ?? 16, nm = pn2(x, y, mm, mm * 0.5, sd + 5), nu = pn2(x + 1, y - 2, mm, mm * 0.5, sd + 5); t += nm < 0.2 ? (nu >= 0.2 ? -0.9 : -0.5) : 0;
      const gy = Math.floor(y / 4), gx = Math.floor((x + (gy % 3) * 2) / 5), hc = hash(gx, gy, sd);
      if (hc > (o.marks ?? 0.35)) { const jx = gx * 5 - (gy % 3) * 2 + 1 + Math.floor(hash(gx, gy, sd + 1) * 3), jy = gy * 4 + Math.floor(hash(gx, gy, sd + 2) * 2), dx = x - jx, dy = y - jy, sh3 = Math.floor(hash(gx, gy, sd + 3) * 3);
        if (dx === 0 && dy === 0) t += 0.9; else if (sh3 === 0 && dx === 1 && dy === 0) t += 0.5; else if (sh3 === 1 && dx === 1 && dy === -1) t += 0.6; else if ((dx === 0 || (sh3 === 2 && dx === -1)) && dy === 1) t -= 0.8; } }
    T.px(x, y, at(R, t)); }
  if (o.rough) for (let x = x0; x < x1; x++) { let top = -1; for (let y = y0; y < y1; y++) if (ins(x, y)) { top = y; break; } if (top < 0 || hash(x >> 1, 7, sd) > o.rough) continue; const hgt = 2 + Math.floor(hash(x, 8, sd) * 3); for (let j = 1; j <= hgt; j++) T.px(x + (j > 2 ? 1 : 0), top - j, at(R, b + (j === hgt ? 1 : 0))); } }
// shapes (into a mask): a cone on its base line, a ball, a three-tier spiral, a squat drum, a sitting hound, a peacock; each returns nothing
export const shapes = {
  cone(M, cx, yb, w, h, v = 1) { M.poly([[cx - w / 2, yb], [cx - w * 0.14, yb - h + w * 0.1], [cx, yb - h], [cx + w * 0.14, yb - h + w * 0.1], [cx + w / 2, yb]], v); M.ell(cx, yb - 2, w / 2, 3, v); },
  ball(M, cx, cy, r, v = 1) { M.ell(cx, cy, r, r * 0.94, v); },
  // a spiral: a cone cut by a helical groove into a corkscrew of `turns` bands; the groove is open (cut to the stem)
  spiral(M, cx, yb, w, h, turns = 4, v = 1) { for (let y = Math.floor(yb - h); y < yb; y++) { const q = (yb - y) / h, hw = (w / 2) * (1 - q * 0.86) + 1; for (let x = Math.floor(cx - hw); x <= cx + hw; x++) { const u = (x + 0.5 - cx) / hw; if (Math.abs(u) > 1) continue; const ph = q * turns + Math.asin(cl(u, -1, 1)) / Math.PI * 0.5; if (((ph % 1) + 1) % 1 < 0.17 && q > 0.04 && q < 0.95) continue; M.set(x, y, v); } } },
  // a hound sejant (sitting, head up, facing right) clipped in yew, s = its height in px over yb
  hound(M, cx, yb, s, v = 1, dir = 1) { const k = s / 60, X = (dx) => cx + dir * dx * k, Y = (dy) => yb - dy * k, P = (pts) => M.poly(pts.map(([a, b]) => [X(a), Y(b)]), v);
    M.ell(X(-8), Y(14), 15 * k, 14 * k, v); P([[-20, 2], [-2, 2], [6, 30], [14, 44], [4, 46], [-10, 28]]); M.ell(X(6), Y(33), 9 * k, 13 * k, v);
    P([[2, 40], [12, 40], [16, 52], [8, 54]]); M.ell(X(12), Y(53), 7 * k, 6 * k, v); P([[14, 56], [26, 52], [27, 48], [16, 47]]); P([[6, 58], [10, 62], [11, 54]]);
    P([[6, 0], [12, 0], [12, 30], [6, 30]]); P([[14, 0], [19, 0], [17, 28], [12, 28]]); P([[-22, 4], [-30, 6], [-33, 14], [-29, 12], [-24, 8]]); M.rect(X(-21), Y(2), X(20) + dir, Y(0), v); },
  // a hound at full stretch (the Duke's hunt along a hedge top): long low body, deep chest, the head thrust forward, fore legs reaching, hind legs driving back to
  // the hedge it grows out of, the tail up; s = its height over yb
  houndRun(M, cx, yb, s, v = 1, dir = 1) { const k = s / 30, X = (dx) => cx + dir * dx * k, Y = (dy) => yb - dy * k, P = (pts) => M.poly(pts.map(([a, b]) => [X(a), Y(b)]), v), S = (a, b, c, d, w) => M.seg(X(a), Y(b), X(c), Y(d), Math.max(2, w * k), v);
    M.ell(X(-2), Y(15), 15 * k, 6 * k, v); M.ell(X(9), Y(15), 8 * k, 7.5 * k, v); P([[12, 18], [20, 23], [27, 23], [31, 20], [29, 18], [23, 18], [16, 12]]); P([[20, 23], [18, 27], [23, 24]]);
    S(11, 10, 22, 4, 3.2); S(9, 9, 18, 1, 3); S(-12, 12, -22, 3, 3.4); S(-9, 11, -16, 0, 3); S(-15, 17, -23, 25, 2.6); },
  // a hound standing and baying (head and muzzle thrown up, tail up), four square legs; s = its height over yb
  houndStand(M, cx, yb, s, v = 1, dir = 1) { const k = s / 40, X = (dx) => cx + dir * dx * k, Y = (dy) => yb - dy * k, P = (pts) => M.poly(pts.map(([a, b]) => [X(a), Y(b)]), v), S = (a, b, c, d, w) => M.seg(X(a), Y(b), X(c), Y(d), Math.max(2, w * k), v);
    M.ell(X(0), Y(19), 12 * k, 5.5 * k, v); M.ell(X(9), Y(19), 6.5 * k, 7 * k, v); M.ell(X(-9), Y(19), 6 * k, 6.5 * k, v);
    S(10, 14, 11, 1, 3.8); S(5, 14, 6, 1, 3.4); S(-10, 14, -12, 1, 4); S(-5, 14, -5, 1, 3.4); M.rect(X(-14), Y(2), X(14) + dir, Y(0), v);
    P([[8, 23], [14, 33], [20, 32], [16, 19]]); M.ell(X(17), Y(33), 5 * k, 4 * k, v); P([[19, 35], [27, 36], [27, 32], [20, 30]]); M.ell(X(14), Y(31), 2.4 * k, 3.4 * k, v);
    S(-14, 22, -20, 30, 2.4); S(-20, 30, -18, 36, 2); },
  // a stag leaping (the quarry): the body arched, neck and head up, stubby clipped tines (yew will not hold thin antlers), the fore legs tucked, one hind leg
  // still on the hedge it springs from
  stag(M, cx, yb, s, v = 1, dir = 1) { const k = s / 50, X = (dx) => cx + dir * dx * k, Y = (dy) => yb - dy * k, P = (pts) => M.poly(pts.map(([a, b]) => [X(a), Y(b)]), v), S = (a, b, c, d, w) => M.seg(X(a), Y(b), X(c), Y(d), Math.max(2, w * k), v);
    M.ell(X(0), Y(22), 16 * k, 7.5 * k, v); P([[9, 24], [15, 34], [21, 37], [24, 34], [18, 28], [13, 19]]); M.ell(X(22), Y(35), 4.5 * k, 3.2 * k, v); P([[24, 36], [30, 34], [29, 32], [24, 33]]);
    S(20, 38, 16, 48, 3); S(17, 44, 11, 47, 2.6); S(22, 38, 25, 48, 3); S(24, 44, 29, 46, 2.6); S(16, 47, 14, 51, 2.2); S(25, 47, 27, 51, 2.2);
    S(11, 18, 18, 12, 3.2); S(18, 12, 14, 8, 2.8); S(8, 17, 14, 10, 3); S(-12, 19, -24, 10, 3.4); S(-10, 18, -15, 0, 3.4); S(-15, 26, -19, 29, 3); },
  // a peacock on a ball: the body an egg, a slim neck and head with a three-tuft crest, the train falling behind to the ball in a long clipped sweep
  peacock(M, cx, yb, s, v = 1, dir = 1) { const k = s / 60, X = (dx) => cx + dir * dx * k, Y = (dy) => yb - dy * k, P = (pts) => M.poly(pts.map(([a, b]) => [X(a), Y(b)]), v);
    M.ell(X(0), Y(9), 11 * k, 9 * k, v); M.ell(X(2), Y(27), 10 * k, 8 * k, v); P([[4, 30], [10, 30], [12, 46], [8, 47], [5, 36]]); M.ell(X(10), Y(48), 3.6 * k, 3.4 * k, v); P([[12, 47], [17, 46], [12, 45]]);
    for (const [a, b] of [[8, 54], [10, 56], [12, 55]]) M.seg(X(10), Y(50), X(a), Y(b), Math.max(1, k * 1.4), v);
    P([[-6, 30], [-24, 24], [-34, 14], [-36, 6], [-30, 10], [-20, 16], [-4, 20]]); },
};
// a hedge in a mask: a flat-clipped box, optionally an arched niche cut into its face (v2 = the niche's value) or a scalloped top
export function hedgeMask(M, x0, x1, yb, h, o = {}) { const v = o.v ?? 1; M.rect(x0, yb - h, x1, yb, v); if (o.niche) { const [cx, w, nh] = o.niche; for (let y = yb - nh; y < yb; y++) for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { const r = w / 2, dy = (yb - nh + r) - y; if (dy > 0 && Math.hypot(x + 0.5 - cx, dy) > r) continue; M.set(x, y, o.v2 ?? 2); } } }

// ---- STUCCO and its dressings --------------------------------------------------------------------------------------------------------------------------------------------
// honey render: flat, with broad hard-edged weathering (a darker blotch where water sat, a cleaner patch where it was made good), sparse 2..3 px grime pairs low down,
// damp rising from the foot in a ragged tide (o.damp px), and rain streaks under whatever is passed in o.drips [[x0, x1, y]] (the sills and cornices)
export function stucco(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 1, b = o.b ?? 3, R = o.R ?? STU, ox = o.ox ?? 0, damp = o.damp ?? 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { let t = b; const n = pn2(x + ox, y, 64, 24, sd), m = pn2(x + ox, y, 16, 8, sd + 5);
    if (n > 0.84 && m > 0.52) t -= 1; else if (n < 0.1 && m < 0.4) t += 1;
    if (damp && y > y1 - damp - Math.round(pn(x + ox, 16, sd + 2) * damp * 0.6)) t -= y > y1 - 3 ? 2 : 1;
    if ((y - y0) > (y1 - y0) * 0.6 && hash((x + ox) >> 1, y >> 1, sd + 9) > 0.992 && (x & 1) === 0 && (y & 1) === 0) { for (const [i, j] of [[0, 0], [1, 0], [0, 1]]) T.px(x + i, y + j, at(R, t - 1)); continue; }
    T.px(x, y, at(R, t)); }
  for (const [a, c, y] of o.drips ?? []) streaks(T, a, c, y, Math.min(y1, y + (o.dripLen ?? 26)), { R, b, seed: sd + a }); }
// rain streaks down a wall from a line: a few 2-px wide stains a step darker, tapering and broken
export function streaks(T, x0, x1, y0, y1, o = {}) { const sd = o.seed ?? 4, L = y1 - y0, fam = (c) => { const w = WH.get(c); return w && (w[0] === STU || w[0] === Ls); };
  const runs = [[x0 + 1, 0.9 + 0.1 * hash(x0, 1, sd)], [x1 - 3, 0.55 + 0.4 * hash(x1, 2, sd)]]; if (hash(x0, 3, sd) > 0.45) runs.push([Math.round((x0 + x1) / 2 + (hash(x0, 4, sd) - 0.5) * (x1 - x0) * 0.5), 0.35 + 0.3 * hash(x0, 5, sd)]);
  for (const [x, q] of runs) { const len = Math.round(L * q); for (let y = y0; y < y0 + len; y++) { const w = y < y0 + len * 0.5 ? 2 : 1; for (let i = 0; i < w; i++) { const c = T.get(x + i, y); if (c >>> 24 && fam(c)) T.px(x + i, y, lit(c, -1)); } } } }
// painted quoins at a corner: long and short blocks laid alternately from the corner (side +1: the corner is at x and they run right; -1: run left), FLAT paint
// (creamH) with a painted joint line in the stucco's own dark, faded and flaking off in clusters where the render shows through; no relief, no moon rim
export function quoins(T, x, y0, y1, o = {}) { const s = o.side ?? 1, qh = o.qh ?? 11, L = o.long ?? 18, S = o.short ?? 11, sd = o.seed ?? 6, ref = o.ref ?? y1, R = o.R ?? Cr, b = o.b ?? 0.2;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / qh), ry = qh - 1 - (d - row * qh), len = row & 1 ? S : L;
    for (let i = 0; i < len; i++) { const xx = x + s * i; if (ry === qh - 1) { T.px(xx, y, lit(T.get(xx, y), -1)); continue; } if (i === len - 1) { T.px(xx, y, lit(T.get(xx, y), -1)); continue; }
      const fl = vnoise((xx + row * 13) / 3, y / 2.5, sd) > (o.flake ?? 0.74); if (fl) continue; T.px(xx, y, at(R, b + (ry === 0 ? 0.6 : 0))); } } }
// VERMICULATED rustication: blocks `ch` tall and o.bl long breaking joint, deep V-joints (the upper chamfer lit, the lower dark, the groove the darkest), the faces
// worm-tracked: the contour lines of a slow noise cut 1 px grooves that meander and close round raised islands (a worm-eaten look, not a pattern)
export function vermic(T, x0, y0, x1, y1, o = {}) { const ch = o.ch ?? 16, bl = o.bl ?? 34, sd = o.seed ?? 2, ref = o.ref ?? y1, R = o.R ?? Ls, b = o.b ?? 3, ox = o.ox ?? 0, K = o.k ?? 5, plain = o.plain;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / ch), ry = ch - 1 - (d - row * ch), off = (row & 1) * Math.round(bl / 2) + (o.boff ?? 0);
    for (let x = x0; x < x1; x++) { const u = x - x0 + off + ox, k = Math.floor(u / bl), lu = u - k * bl, hv = hash(k, row, sd); let t = b + (hv < 0.25 ? -0.35 : hv > 0.8 ? 0.3 : 0);
      if (ry === ch - 1 || lu === bl - 1) t = b - 2.2; else if (ry === 0) t = b + 1.2; else if (ry === ch - 2) t = b - 1.1; else if (lu === bl - 2) t = b + 0.9; else if (lu === 0) t = b - 1;
      else if (!plain && ry > 1 && ry < ch - 3 && lu > 1 && lu < bl - 3) { const n = vnoise((u + k * 41) / K, (y + row * 17) / (K * 0.8), sd + 3) * 0.65 + vnoise((u + k * 41) / (K * 0.5), (y + row * 17) / (K * 0.4), sd + 4) * 0.35; if (Math.abs(n - 0.5) < (o.worm ?? 0.075)) t -= 1.05; else if (n > 0.5 && Math.abs(n - 0.58) < 0.03) t += 0.5; }
      T.px(x, y, at(R, t)); } } }
// a moulded band (string course, cornice) between x0 and x1 at top y: profile = rows from the top, each { t (tone over b), g (gilt fillet), d (modillions/dentils:
// [pitch, width]) }; the band projects `ov` px past both ends; returns the y under it
export const PROFILES = {
  string: [{ t: 1.4 }, { t: 0.6 }, { t: 0.3 }, { g: 1 }, { t: -1.6 }],
  cornice: [{ t: 1.6 }, { t: 1 }, { t: 0.4 }, { t: 0.4 }, { g: 1 }, { t: -1.8 }, { d: [9, 4], t: 0.2 }, { d: [9, 4], t: 0 }, { d: [9, 4], t: -0.2 }, { t: -1 }, { t: -0.4 }],
  dentil: [{ t: 1.5 }, { t: 0.7 }, { t: 0.3 }, { g: 1 }, { t: -1.7 }, { d: [4, 2], t: 0.2 }, { d: [4, 2], t: 0 }, { t: -0.9 }],
  plain: [{ t: 1.4 }, { t: 0.5 }, { t: 0.1 }, { t: -1.4 }],
  sill: [{ t: 1.4 }, { t: 0.3 }, { t: -1.3 }],
};
export function band(T, x0, x1, y, prof = 'string', o = {}) { const P = typeof prof === 'string' ? PROFILES[prof] : prof, R = o.R ?? DR, b = o.b ?? 3, ov = o.ov ?? 2, sd = o.seed ?? 8;
  P.forEach((r, j) => { const yy = y + j, xa = x0 - ov, xb = x1 + ov; for (let x = xa; x < xb; x++) { let c;
      if (r.g) c = o.gilt === false ? at(R, b - 0.6) : vnoise(x / 5, yy, sd) > 0.78 ? Gd[1] : (x % 11 === 3 ? Gd[3] : Gd[2]);
      else if (r.d) { const [p, w] = r.d, lx = (((x - xa) % p) + p) % p; c = lx < w ? at(R, b + r.t + (lx === w - 1 ? 0.8 : lx === 0 ? -0.6 : 0)) : at(R, b - 2); }
      else c = at(R, b + r.t + (x >= xb - 1 ? 0.6 : x === xa ? -0.6 : 0));
      T.px(x, yy, c); } }); if (o.shadow !== false) castShadow(T, x0 - ov, x1 + ov, y + P.length, o.sh ?? ({ cornice: 5, dentil: 3, string: 2, plain: 2, sill: 2 }[prof] ?? 2)); return y + P.length; }

// ---- openings ------------------------------------------------------------------------------------------------------------------------------------------------------------------
// a glazed sash: o.lit (a dim lamp somewhere inside: glassG 0..1, the plum curtains drawn to the sides, a gilt tie-back) or dark (night glass with the sky's
// reflection in the upper panes and the moon's glint in one); glazing bars in a 3-wide grid with a heavier meeting rail
export function glass(T, x0, y0, w, h, o = {}) { if (o.lit && T.L && T.late && !o.relaid) T.L.push((TT) => glass(TT, x0, y0, w, h, { ...o, relaid: true, dim: o.dim || T.late === 'dim' }));
  const nx = o.nx ?? 3, ny = o.ny ?? (h > 30 ? 4 : 3), sd = o.seed ?? 1, bar = o.bar ?? (o.lit ? Ls[1] : DR[2]);
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const q = (y - y0) / h, u = (x - x0) / w; let c;
    if (o.lit) { const core = 1 - Math.abs(u - 0.55) * 1.6 - Math.abs(q - 0.7) * 0.9; c = core > 0.55 ? GG[1] : core > 0.15 ? GG[0] : Hl[1]; if (o.dim) c = core > 0.6 ? GG[0] : Hl[1]; }
    else c = q < 0.35 ? (u > 0.5 ? Sk[3] : Sk[2]) : q < 0.5 && hash(x >> 2, 3, sd) > 0.6 ? Sk[2] : Dp[1];
    T.px(x, y, c); }
  if (o.lit && o.curtains !== false) { const cw = Math.max(2, Math.round(w * 0.2)); for (const [cx0, dir] of [[x0, 1], [x0 + w - cw, -1]]) for (let y = y0; y < y0 + h; y++) { const q = (y - y0) / h, ww = Math.round(cw * (q > 0.55 ? 1 + (q - 0.55) * 0.9 : 1)); for (let i = 0; i < ww; i++) { const xx = dir > 0 ? cx0 + i : x0 + w - 1 - i, f = (i + (y >> 3)) % 3; T.px(xx, y, at(Pl, f === 0 ? 0.6 : f === 1 ? 1.5 : 1)); } if (Math.abs(q - 0.58) < 0.03) T.px(dir > 0 ? cx0 + ww - 1 : x0 + w - ww, y, Gd[2]); } }
  for (let i = 1; i < nx; i++) T.vline(x0 + Math.round(i * w / nx) - (i === 1 && w % nx ? 0 : 0), y0, y0 + h - 1, bar);
  for (let j = 1; j < ny; j++) { const yy = y0 + Math.round(j * h / ny); T.hline(x0, x0 + w - 1, yy, bar); if (j === ny >> 1 && ny > 2) T.hline(x0, x0 + w - 1, yy + 1, lit(bar, -1)); }
  if (!o.lit) { const gx = x0 + Math.round(w * 2 / 3) + 1, gy = y0 + 2; T.rect(gx, gy, 2, 2, Cd[3]); T.px(gx + 2, gy, Cd[2]); } }
// a window: architrave of creamH round the glazing, a sill on two blocky consoles, a head: 'key' (keystone), 'tri' (a small pediment on consoles), 'seg' (a
// segmental hood), 'hood' (a flat cornice), 'arch' (a round head with voussoirs and a keystone); o.balc = a gilt-collared iron balconette over the lower third
export function sash(T, cx, y0, w = 24, h = 36, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, y1 = y0 + h, R = o.R ?? DR, b = o.b ?? 3, A = o.arch ?? 3, head = o.head ?? 'key';
  if (head === 'arch') { const r = w / 2 + A, yc = y0 + w / 2; for (let y = Math.floor(yc - r - 1); y < yc; y++) for (let x = x0 - A; x < x1 + A; x++) { const dd = Math.hypot(x + 0.5 - cx, y + 0.5 - yc); if (dd > r || dd < w / 2) continue; const a = Math.atan2(yc - y - 0.5, x + 0.5 - cx), vk = Math.floor((a / Math.PI) * 9); let t = b + (x > cx ? 0.5 : 0) + (dd > r - 1 ? 0.6 : 0); if (Math.abs(((a / Math.PI) * 9) - Math.round((a / Math.PI) * 9)) < 0.12) t = b - 1.4; if (vk === 4) t += 0.5; T.px(x, y, at(R, t)); } }
  for (let y = (head === 'arch' ? y0 + Math.round(w / 2) : y0 - A); y < y1; y++) for (let x = x0 - A; x < x1 + A; x++) { if (x >= x0 && x < x1 && y >= y0) continue; T.px(x, y, at(R, b + (x >= x1 ? 0.7 : x === x0 - A ? -0.6 : 0) + (y === y0 - A ? 0.8 : 0))); }
  if (head === 'arch') { glass(T, x0, y0 + Math.round(w / 2), w, h - Math.round(w / 2), o); const r = w / 2, yc = y0 + r; for (let y = y0; y < yc; y++) for (let x = x0; x < x1; x++) if (Math.hypot(x + 0.5 - cx, y + 0.5 - yc) < r) T.px(x, y, o.lit ? (Math.abs(x + 0.5 - cx) < 3 ? GG[0] : Hl[1]) : Sk[2]); for (let i = -2; i <= 2; i++) { const a = Math.PI * (0.5 + i * 0.2); T.px(cx + Math.cos(a) * r * 0.6 - 0.5, yc - Math.sin(a) * r * 0.6, o.lit ? Ls[1] : DR[2]); } }
  else glass(T, x0, y0, w, h, o);
  // sill and consoles
  for (let y = y1; y < y1 + 3; y++) for (let x = x0 - A - 2; x < x1 + A + 2; x++) T.px(x, y, at(R, b + (y === y1 ? 1.2 : y === y1 + 2 ? -1.2 : 0.2) + (x >= x1 + A + 1 ? 0.5 : 0)));
  for (const kx of [x0 - A, x1 + A - 4]) for (let y = y1 + 3; y < y1 + 7; y++) for (let x = kx; x < kx + 4 - (y - y1 - 3 > 1 ? 1 : 0); x++) T.px(x + (y - y1 - 3 > 1 && x === kx ? 1 : 0), y, at(R, b + (x === kx + 3 ? 0.6 : -0.3) - (y === y1 + 6 ? 0.8 : 0)));
  if (head === 'key' || head === 'arch') { const ky = head === 'arch' ? y0 - A - 2 : y0 - A - 2, kh = head === 'arch' ? 7 : 6; T.poly([[cx - 4, ky], [cx + 4, ky], [cx + 3, ky + kh], [cx - 3, ky + kh]], (x, y) => at(R, b + (x >= cx + 1 ? 0.9 : 0.2) + (y === ky ? 0.6 : 0))); if (o.gilt) T.rect(cx - 1, ky + 2, 2, 2, Gd[2]); }
  else if (head === 'tri') { const yb = y0 - A, rise = Math.round((w + 2 * A + 6) * 0.22); band(T, x0 - A, x1 + A, yb - 3, 'sill', { R, b, ov: 2 }); pedimentTri(T, x0 - A - 2, x1 + A + 2, yb - 3, rise, { R, b, lean: true }); }
  else if (head === 'seg') { const yb = y0 - A, ww = w + 2 * A + 4, r = (ww * ww / 4 + 64) / 16; band(T, x0 - A, x1 + A, yb - 3, 'sill', { R, b, ov: 2 }); for (let y = yb - 12; y < yb - 3; y++) for (let x = x0 - A - 2; x < x1 + A + 2; x++) { const dd = Math.hypot(x + 0.5 - cx, y + 0.5 - (yb - 3 - 8 + r)); if (dd > r || y >= yb - 3) continue; T.px(x, y, at(R, b + (dd > r - 1.5 ? 1.1 : dd > r - 3 ? 0.3 : -0.8) + (x > cx + ww * 0.3 ? 0.3 : 0))); } }
  else if (head === 'hood') band(T, x0 - A, x1 + A, y0 - A - 5, 'plain', { R, b, ov: 3 });
  castShadow(T, x0 - A - 2, x1 + A + 2, y1 + 7, 2);
  if (o.balc) railing(T, x0 - A - 2, x1 + A + 2, y1 + 1, 12, { pitch: 4, finial: false, top: true, collars: true });
  return { x0, x1, y0, y1 }; }
// a doorway FRAME round a dark opening exactly w x h (default 42 x 72) inside its jambs; never a leaf. kind 'aedicule' (pilasters with gilt capitals, an
// entablature and a pediment over a fanlight), 'gibbs' (a rusticated block surround with a great keystone), 'arch' (a round head with radiating voussoirs over a
// fanlight), 'plain' (architrave and hood). The fanlight is glazed above a transom; the opening goes down to yb. Returns { x0, x1, top }.
export function doorway(T, cx, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, x0 = Math.round(cx - w / 2), x1 = x0 + w, top = yb - h, R = o.R ?? DR, b = o.b ?? 3, kind = o.kind ?? 'aedicule', fan = o.fan ?? (kind === 'arch' || kind === 'aedicule' ? Math.round(w / 2) : 0);
  for (let y = top; y < yb; y++) for (let x = x0; x < x1; x++) { const q = (y - top) / h; T.px(x, y, at(Dp, (q < 0.12 ? 0 : q > 0.9 ? 1.6 : 1) + (x < x0 + 4 ? -0.6 : 0))); }
  if (o.dimLit) for (let y = top + Math.round(h * 0.45); y < yb - 1; y++) for (let x = x0 + Math.round(w * 0.45); x < x1 - 4; x++) if (((x + y) & 1) === 0 || y > yb - 12) T.px(x, y, Hl[1]);
  T.rect(x0, top - 2, w, 2, at(R, b - 0.4));
  if (fan) { const r = w / 2, yc = top - 2; for (let y = yc - r; y < yc; y++) for (let x = x0; x < x1; x++) { const dd = Math.hypot(x + 0.5 - cx, y + 0.5 - yc); if (dd >= r) continue; const a = Math.atan2(yc - y - 0.5, x + 0.5 - cx); let c = dd < 4 ? Gd[1] : o.fanLit ? (dd < r * 0.6 ? GG[0] : Hl[1]) : (dd < r * 0.5 ? Sk[2] : Dp[1]); if (Math.abs(((a / Math.PI) * 8) - Math.round((a / Math.PI) * 8)) * dd < 0.6 && dd > 3) c = Gd[1]; if (Math.abs(dd - r * 0.62) < 0.5) c = Gd[1]; T.px(x, y, c); } }
  const J = o.j ?? 5, fy = top - 2 - fan;
  if (kind === 'gibbs') { for (let y = fy - 2; y < yb; y++) { const d = yb - 1 - y, row = Math.floor(d / 9), long = row & 1; for (const [xa, s] of [[x0 - 1, -1], [x1, 1]]) { const len = long ? 11 : 7; for (let i = 0; i < len; i++) { const xx = xa + s * i, ry = d - row * 9; T.px(xx, y, at(R, b + (ry === 8 ? 1 : ry === 0 ? -1.4 : 0) + (s > 0 && i === len - 1 ? 0.5 : s < 0 && i === len - 1 ? -0.6 : 0))); } } }
    if (fan) for (let y = fy - 9; y < top - 2; y++) for (let x = x0 - 8; x < x1 + 8; x++) { const dd = Math.hypot(x + 0.5 - cx, y + 0.5 - (top - 2)); if (dd < w / 2 || dd > w / 2 + 8) continue; const a = Math.atan2(top - 2 - y - 0.5, x + 0.5 - cx), s = (a / Math.PI) * 7; let t = b + (dd > w / 2 + 7 ? 0.8 : 0) + (x > cx ? 0.4 : 0); if (Math.abs(s - Math.round(s)) < 0.1) t = b - 1.4; T.px(x, y, at(R, t)); }
    T.poly([[cx - 6, fy - 12], [cx + 6, fy - 12], [cx + 4, fy + 4], [cx - 4, fy + 4]], (x, y) => at(R, b + (x >= cx + 1 ? 1 : 0.3) + (y === fy - 12 ? 0.6 : 0))); T.rect(cx - 1, fy - 6, 3, 3, Gd[2]); }
  else { for (const [xa, s] of [[x0 - J, 0], [x1, 1]]) for (let y = fy; y < yb; y++) for (let i = 0; i < J; i++) T.px(xa + i, y, at(R, b + (i === J - 1 ? 0.8 : i === 0 ? -0.7 : 0.1)));
    if (fan) for (let y = fy - 4; y < top - 2; y++) for (let x = x0 - J; x < x1 + J; x++) { const dd = Math.hypot(x + 0.5 - cx, y + 0.5 - (top - 2)); if (dd < w / 2 || dd > w / 2 + J) continue; T.px(x, y, at(R, b + (dd > w / 2 + J - 1 ? 0.9 : 0.1) + (x > cx ? 0.4 : 0))); } }
  if (kind === 'aedicule') { const P = 7, px0 = x0 - J - P - 1, px1 = x1 + J + 1, ty = fy - (fan ? 8 : 4);
    for (const xa of [px0, px1]) { for (let y = ty; y < yb; y++) for (let i = 0; i < P; i++) T.px(xa + i, y, at(R, b - 0.2 + (i === P - 1 ? 0.9 : i === 0 ? -0.8 : i === 2 || i === 4 ? -0.5 : 0.2))); T.rect(xa - 1, yb - 5, P + 2, 5, at(R, b)); T.hline(xa - 1, xa + P, yb - 5, at(R, b + 1)); T.rect(xa - 1, ty, P + 2, 3, Gd[1]); T.hline(xa - 1, xa + P, ty, Gd[2]); T.px(xa + P, ty + 1, Gd[2]); }
    const ey = band(T, px0 - 1, px1 + P + 1, ty - 9, 'dentil', { R, b, ov: 2 }); pedimentTri(T, px0 - 4, px1 + P + 4, ty - 9, Math.round((px1 + P - px0 + 8) * 0.2), { R, b, cart: o.cart ?? true }); void ey; }
  else if (kind === 'plain') band(T, x0 - J - 2, x1 + J + 2, fy - 6, 'string', { R, b, ov: 2 });
  else if (kind === 'arch') { T.poly([[cx - 4, fy - 7], [cx + 4, fy - 7], [cx + 3, fy + 2], [cx - 3, fy + 2]], (x, y) => at(R, b + (x >= cx + 1 ? 1 : 0.3))); }
  if (o.steps) for (let k = 0; k < o.steps; k++) for (const s of [-1, 1]) { const sx = s < 0 ? x0 - J - 9 - (kind === 'aedicule' ? 8 : 0) - k * 7 : x1 + J + (kind === 'aedicule' ? 8 : 0) + k * 7, sy = yb - (o.steps - k) * 5; for (let y = sy; y < yb; y++) for (let x = sx; x < sx + 9; x++) T.px(x, y, at(R, b + (y === sy ? 1 : y === sy + 4 ? -0.8 : 0) + (s > 0 && x === sx + 8 ? 0.4 : 0))); }
  return { x0, x1, top: fy }; }
// a triangular pediment with its raking cornices (lit along the slope), the tympanum a step under the wall, an optional gilt cartouche (an oval shield in scrolls)
// or an oeil-de-boeuf (a round dark window in a moulded ring)
export function pedimentTri(T, x0, x1, yb, rise, o = {}) { const R = o.R ?? DR, b = o.b ?? 3, cx = (x0 + x1) / 2, hw = (x1 - x0) / 2, th = o.th ?? Math.max(3, Math.round(rise * 0.18)) + 1;
  for (let y = Math.floor(yb - rise); y < yb; y++) for (let x = x0; x < x1; x++) { const top = yb - rise * (1 - Math.abs(x + 0.5 - cx) / hw); if (y + 0.5 < top) continue; const d = y + 0.5 - top; let c;
    if (d < 1.2) c = at(R, b + (x > cx ? 1.6 : 1.1)); else if (d < th - 1) c = at(R, b + (x > cx ? 0.6 : 0.1)); else if (d < th) c = at(R, b - 1.6); else c = at(o.TR ?? Ls, (o.tb ?? 2.4) + (x > cx + hw * 0.5 ? 0.3 : 0)); T.px(x, y, c); }
  T.hline(x0 + 2, x1 - 3, yb - 1, at(R, b - 1));
  const my = Math.round(yb - rise * 0.42);
  if (o.oeil) { const r = Math.max(3, Math.round(rise * 0.24)); for (let y = my - r - 2; y <= my + r + 2; y++) for (let x = Math.floor(cx - r - 2); x <= cx + r + 2; x++) { const dd = Math.hypot(x + 0.5 - cx, y + 0.5 - my); if (dd < r) T.px(x, y, o.lit ? (dd < r * 0.5 ? GG[0] : Hl[1]) : (y < my - 1 ? Sk[2] : Dp[1])); else if (dd < r + 2) T.px(x, y, at(R, b + (x > cx ? 0.8 : -0.2) + (dd > r + 1 ? 0.3 : 0))); } }
  else if (o.cart && rise >= 14) cartouche(T, cx, my, Math.max(4, Math.round(rise * 0.26))); }
// a gilt cartouche: an oval shield with a dull plum field, scroll ears, a little crest; dulled gilt with one glint
export function cartouche(T, cx, cy, r) { const rx = Math.round(r * 0.8), ry = r; for (let y = -ry - 1; y <= ry + 1; y++) for (let x = -rx - 1; x <= rx + 1; x++) { const q = (x + 0.5) * (x + 0.5) / ((rx + 1) * (rx + 1)) + (y + 0.5) * (y + 0.5) / ((ry + 1) * (ry + 1)); if (q > 1) continue; const inner = (x + 0.5) * (x + 0.5) / (rx * rx * 0.5) + (y + 0.5) * (y + 0.5) / (ry * ry * 0.55) < 1; T.px(cx + x, cy + y, inner ? at(Pl, 1.4 + (x > 0 ? 0.4 : 0)) : x > 0 && y < 0 ? Gd[3] : Gd[2]); }
  for (const s of [-1, 1]) { T.rect(cx + s * (rx + 2) - (s < 0 ? 1 : 0), cy - 1, 2, 3, Gd[s > 0 ? 2 : 1]); T.px(cx + s * (rx + 3), cy + 2, Gd[1]); } T.rect(cx - 1, cy - ry - 3, 3, 2, Gd[2]); T.px(cx + 1, cy - ry - 3, Gd[3]); }

// ---- iron and stone furniture -------------------------------------------------------------------------------------------------------------------------------------------------
// gilded wrought iron: square bars on `pitch`, top and bottom rails, SPEAR FINIALS pointing UP with gilt tips, gilt collars on the bars at mid height, standards
// every o.std with a scroll stay; foot at yb, h tall (finials included); o.top = a flat rail cap instead of spears (a balconette)
export function railing(T, x0, x1, yb, h, o = {}) { const p = o.pitch ?? 5, rt = yb - h + (o.finial === false ? 1 : 5), rb = yb - 3, R = Ir;
  for (let x = x0; x < x1; x += p) { for (let y = rt; y < yb; y++) { T.px(x, y, R[2]); if (o.thick) T.px(x + 1, y, R[1]); }
    if (o.finial !== false) { T.rect(x - 1, rt - 2, 3, 2, Gd[1]); T.px(x, rt - 3, Gd[2]); T.px(x, rt - 4, Gd[2]); T.px(x + 1, rt - 2, Gd[2]); }
    if (o.collars !== false) { const cy = Math.round((rt + rb) / 2) + 1; T.rect(x - 1, cy, 3, 2, Gd[1]); T.px(x + 1, cy, Gd[2]); } }
  for (const yy of [rt + (o.finial === false ? 0 : 1), rb]) { T.hline(x0 - 1, x1, yy, R[3]); T.hline(x0 - 1, x1, yy + 1, R[1]); }
  if (o.std) for (let x = x0 + o.std; x < x1 - 4; x += o.std) { for (let y = rt - 4; y < yb; y++) { T.px(x, y, R[2]); T.px(x + 1, y, R[3]); } if (o.knob) { T.rect(x - 1, rt - 6, 4, 2, R[3]); T.px(x + 1, rt - 6, R[4]); } else { T.rect(x - 1, rt - 7, 4, 3, Gd[2]); T.px(x + 1, rt - 8, Gd[3]); } for (let k = 0; k < 7; k++) { T.px(x - 2 - k, rt + 2 + Math.round(k * 0.9), R[2]); } } }
// a balustrade (h 34..38 at life size): plinth, vase balusters turned (banded across, dark left, lit right), a moulded rail; dies every `n` balusters that may
// carry o.urns ('urn' | 'ball' | 'pine'); returns the die centres
export function balustrade(T, x0, x1, yb, o = {}) { const h = o.h ?? 36, R = o.R ?? DR, b = o.b ?? 3, pitch = o.pitch ?? 8, bw = o.bw ?? 6, n = o.n ?? 6, dw = o.dw ?? 12, ph = Math.round(h * 0.16), rh = Math.round(h * 0.18), sd = o.seed ?? 5;
  const by0 = yb - h + rh, by1 = yb - ph, bh = by1 - by0, dies = [];
  for (let y = yb - ph; y < yb; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(R, b + (y === yb - ph ? 1.1 : y === yb - 1 ? -0.8 : 0) + (pn(x, 32, sd) > 0.72 ? -0.4 : 0)));
  const prof = (q) => q < 0.1 ? 0.55 : q < 0.2 ? 0.34 : q < 0.32 ? 0.42 : q < 0.6 ? 0.42 + (q - 0.32) * 1.9 : q < 0.82 ? 0.95 - (q - 0.6) * 0.5 : q < 0.9 ? 0.6 : 0.85;
  let x = x0 + 3, i = 0; for (; x + dw <= x1 - 3; i++) { if (i % (n + 1) === 0) { dies.push(x + dw / 2); for (let y = yb - h; y < yb; y++) for (let k = 0; k < dw; k++) T.px(x + k, y, at(R, b + (k === dw - 1 ? 0.8 : k === 0 ? -0.8 : 0.1))); x += dw + 2; continue; }
    const cx = x + bw / 2; for (let y = by0; y < by1; y++) { const q = (y - by0) / bh, hw = (bw / 2) * prof(q); for (let xx = Math.floor(cx - hw); xx < Math.ceil(cx + hw); xx++) { const u = (xx + 0.5 - cx) / hw; T.px(xx, y, at(R, b + (u > 0.45 ? 0.9 : u > -0.1 ? 0.1 : -0.9))); } } x += pitch; }
  for (let y = yb - h; y < by0; y++) for (let x2 = x0 - 2; x2 < x1 + 2; x2++) { const j = y - (yb - h); T.px(x2, y, at(R, b + (j === 0 ? 1.5 : j === 1 ? 0.7 : j === rh - 1 ? -1.4 : 0.2) + (x2 >= x1 + 1 ? 0.5 : 0))); }
  for (const dx of dies) { const k = o.urns; if (!k) continue; if (k === 'urn') urn(T, dx, yb - h, o.uh ?? 18, { R, b }); else if (k === 'ball') ballFinial(T, dx, yb - h, o.uh ?? 8, { R, b }); else if (k === 'pine') pineapple(T, dx, yb - h, o.uh ?? 14, { R, b }); }
  return dies; }
// a stone ball finial on a short neck (or gilt with o.gilt)
export function ballFinial(T, cx, yb, h = 8, o = {}) { const R = o.gilt ? Gd : o.R ?? DR, b = o.gilt ? 1.6 : o.b ?? 3, r = Math.round(h * 0.42); T.rect(cx - r, yb - 2, 2 * r, 2, at(R, b - 0.5)); T.rect(cx - 1, yb - 4, 3, 2, at(R, b));
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const dd = Math.hypot(x + 0.5, y + 0.5); if (dd > r) continue; const l = ((x + 0.5) - (y + 0.5)) / r; T.px(cx + x, yb - 4 - r + y, at(R, b + (l > 0.7 ? 1.4 : l > 0.1 ? 0.6 : l < -0.8 ? -1 : 0))); } }
// a stone pineapple finial: an egg of lozenge scales (the joints a step dark on both diagonals), a crown of leaves (stiff blades) on top, a moulded foot
export function pineapple(T, cx, yb, h = 14, o = {}) { const R = o.gilt ? Gd : o.R ?? DR, b = o.gilt ? 1.5 : o.b ?? 3, bh = Math.round(h * 0.56), r = Math.max(3, Math.round(h * 0.22)), y1 = yb - 3, y0 = y1 - bh;
  T.rect(cx - r - 1, yb - 3, 2 * r + 3, 3, at(R, b - 0.6)); T.hline(cx - r - 1, cx + r + 1, yb - 3, at(R, b + 0.7));
  for (let y = y0; y < y1; y++) { const q = (y - y0) / bh, hw = r * Math.pow(Math.sin(Math.PI * (0.06 + q * 0.84)), 0.7) + 0.6; for (let x = Math.floor(cx - hw); x < cx + hw; x++) { const u = (x + 0.5 - cx) / hw, d1 = (((x - cx) + (y - y0)) % 4 + 4) % 4, d2 = (((cx - x) + (y - y0)) % 4 + 4) % 4; let t = b + (u > 0.35 ? 0.9 : u < -0.45 ? -0.9 : 0); if (d1 === 0 || d2 === 0) t -= 1; else if (d1 === 1 && u > -0.2) t += 0.4; T.px(x, y, at(R, t)); } }
  const lh = Math.max(4, h - bh - 3), L = o.gilt ? Gd : o.leafR ?? R; for (const [ang, len] of [[0, lh], [-0.42, lh - 1], [0.42, lh - 1], [-0.9, lh - 3], [0.9, lh - 3]]) for (let j = 0; j < len; j++) { const x = Math.round(cx + Math.sin(ang) * j), y = Math.round(y0 - 1 - Math.cos(ang) * j); T.px(x, y, at(L, b + (ang > 0 ? 0.8 : ang < 0 ? -0.3 : 0.4))); if (j < len * 0.5) T.px(x + (ang >= 0 ? 1 : -1), y, at(L, b + (ang >= 0 ? 0.3 : -0.6))); } }
// a stone urn (campana): a moulded foot and stem, the bowl flaring to a lipped rim with a gadrooned lower body, two scrolled handles; banded across (left dark,
// right lit); o.plant = a clipped box ball or trailing ivy-free greenery standing in it
// a stone URN: by default the parapet kind, an egg-bodied vase gadrooned below its waist, a lid and a knob (never a flame: a lone flame reads as a candle);
// o.kind 'campana' for the open bell that holds a plant
export function urn(T, cx, yb, h = 18, o = {}) { const R = o.R ?? DR, b = o.b ?? 3, camp = o.kind === 'campana' || o.plant, w = Math.round(h * (camp ? 0.78 : 0.66));
  const profC = (q) => q > 0.9 ? 0.42 : q > 0.8 ? 0.26 : q > 0.72 ? 0.18 : q > 0.66 ? 0.34 : q > 0.42 ? 0.34 + (0.66 - q) * 0.9 : q > 0.12 ? 0.56 + (0.42 - q) * 1.05 : q > 0.06 ? 0.9 : 1;
  const profV = (q) => { q = 1 - q; if (q < 0.08) return 0.62; if (q < 0.14) return 0.34; if (q < 0.19) return 0.5; if (q < 0.62) return 0.55 + 0.45 * Math.sin(Math.PI * (q - 0.19) / 0.43); if (q < 0.67) return 0.46; if (q < 0.73) return 0.64; if (q < 0.87) { const s = (q - 0.73) / 0.14; return 0.58 * Math.sqrt(1 - s * s) + 0.06; } const s = (q - 0.87) / 0.13; return 0.1 + 0.2 * Math.sin(Math.PI * Math.min(1, s * 1.1)); };
  for (let y = yb - h; y < yb; y++) { const qq = (y - (yb - h)) / h, hw = Math.max(0.6, (w / 2) * (camp ? profC(1 - (yb - y - 0.5) / h) : profV(qq))); for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; let t = b + (u > 0.5 ? 1 : u > 0 ? 0.3 : u < -0.6 ? -0.9 : -0.2);
      if (camp) { if (qq < 0.07) t += 0.5; else if (qq > 0.36 && qq < 0.56 && (((x - cx) & 1) === 0)) t -= 0.6; } else { const qb = 1 - qq; if (qb > 0.19 && qb < 0.38 && (((x - cx) & 1) === 0) && Math.abs(u) < 0.8) t -= 0.6; if (qb > 0.67 && qb < 0.73) t += 0.4; if (qb >= 0.08 && qb < 0.14) t -= 0.5; } T.px(x, y, at(R, t)); } }
  if (!camp) { for (const s of [-1, 1]) { const hx = Math.round(cx + s * (w / 2 + 0.5)) - (s < 0 ? 1 : 0), hy = yb - Math.round(h * 0.6); T.px(hx, hy, at(R, b + (s > 0 ? 0.8 : -0.4))); T.px(hx, hy + 1, at(R, b + (s > 0 ? 0.4 : -0.7))); T.px(hx - s, hy + 2, at(R, b - 0.6)); } return; }
  for (const s of [-1, 1]) { const hx = cx + s * (w / 2 + 1), hy = yb - h + Math.round(h * 0.18); T.px(hx, hy, at(R, b + (s > 0 ? 0.8 : -0.4))); T.px(hx, hy + 1, at(R, b + (s > 0 ? 0.4 : -0.6))); T.px(hx - s, hy + 3, at(R, b - 0.3)); T.px(hx, hy + 2, at(R, b - 0.2)); }
  if (o.plant) { const pr = Math.round(w * 0.42), M = new Mask(T.w, T.h, T.wrap); M.ell(cx, yb - h - pr + 2, pr + 1, pr, 1); clipped(T, M, Math.floor(cx - pr - 2), yb - h - 2 * pr - 2, Math.ceil(cx + pr + 3), yb - h + 2, { R: BOX, b: 1.6, seed: cx }); } }
// a Versailles box: a square planter of boards between corner posts with ball finials, painted livery grey with gilt bands, on four short feet; returns its top y
export function tub(T, cx, yb, w = 22, h = 20, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, y0 = yb - h, R = o.R ?? St, b = o.b ?? 2.7;
  for (let y = y0; y < yb - 2; y++) for (let x = x0; x < x1; x++) { const lx = x - x0, post = lx < 3 || lx >= w - 3; let t = b + (post ? (lx === w - 1 || lx === 2 ? 0.6 : lx === 0 ? -0.8 : 0.3) : ((lx - 3) % 4 === 0 ? -0.8 : 0)) + (y === y0 ? 1 : 0); T.px(x, y, at(R, t)); }
  for (const gy of [y0 + 3, yb - 6]) for (let x = x0 + 3; x < x1 - 3; x++) T.px(x, gy, x % 5 === 0 ? Gd[2] : Gd[1]);
  for (const fx of [x0, x1 - 3]) { T.rect(fx, yb - 2, 3, 2, at(R, b - 1)); T.rect(fx, y0 - 3, 3, 2, Gd[1]); T.px(fx + 2, y0 - 3, Gd[2]); T.px(fx + 1, y0 - 4, Gd[2]); }
  for (let x = x0 + 3; x < x1 - 3; x++) T.px(x, y0 - 1, Ea[1]); return y0 - 1; }

// ---- garden brick and espaliers -----------------------------------------------------------------------------------------------------------------------------------------
// warm narrow garden brick (thin bricks 10 x 3 in English garden-wall bond, lime joints a step dark, a sun-warmed bloom on some): o.R = Fc (default) or Fs
// the district's brick ramp: a dull red body (firestone 3), its moonlit face dulled toward fleshC (cold light takes the colour out), lime joints a step dark
export const BRK = [Fs[1], Fs[2], Fc[1], Fs[3], Fc[2], Fc[3]];
export function brick(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? BRK, b = o.b ?? 3, sd = o.seed ?? 3, ref = o.ref ?? y1, ox = o.ox ?? 0, bh = 4, bl = 11;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / bh), ry = d - row * bh, hdr = row % 4 === 3, len = hdr ? 6 : bl, off = hdr ? 2 : (row & 1) * 5;
    for (let x = x0; x < x1; x++) { const u = x + ox + off, k = Math.floor(u / len), lu = u - k * len, hv = hash(k, row, sd); let t = b + (hv < 0.2 ? -0.6 : hv > 0.84 ? 0.6 : 0);
      if (ry === 0 || lu === len - 1) t = b - 1; else if (ry === bh - 1) t += 0.4; T.px(x, y, at(R, t)); } } }
// a coping on a garden wall: a weathered stone roll over a drip course; the roll lit by the moon
export function coping(T, x0, x1, y, o = {}) { const R = o.R ?? DR, b = o.b ?? 3; for (let j = 0; j < 6; j++) for (let x = x0 - 2; x < x1 + 2; x++) T.px(x, y + j, at(R, b + (j === 0 ? 1.4 : j === 1 ? 0.8 : j === 4 ? -0.6 : j === 5 ? -1.4 : 0.1) + (x >= x1 + 1 ? 0.5 : 0))); return y + 6; }
// an ESPALIER pear trained as a candelabrum: a stem to the first tier, then o.tiers horizontal arms each turned up into an upright (a U-candelabrum), nailed to the wall
// with little lead tabs; sparse small leaves along the wood in pairs, a few small pears (a dull green-cream, never gold)
export function espalier(T, cx, yb, h, w, o = {}) { const sd = o.seed ?? 3, tiers = o.tiers ?? 3, y0 = yb - h, t0 = yb - Math.round(h * 0.28), arm = (x0, y0_, x1, y1_) => { for (let y = Math.min(y0_, y1_); y <= Math.max(y0_, y1_); y++) for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) { T.px(x, y, at(Bk, 3 + (y === Math.min(y0_, y1_) ? 0.6 : 0))); } };
  for (let y = t0; y < yb; y++) { T.px(cx, y, Bk[3]); T.px(cx + 1, y, Bk[4]); T.px(cx - 1, y, Bk[2]); }
  for (let i = 0; i < tiers; i++) { const ty = t0 - Math.round(i * (t0 - y0 - 8) / tiers), reach = Math.round((w / 2) * (1 - i * 0.12)); arm(cx - reach, ty, cx + reach, ty + 1); for (const s of [-1, 1]) { const ux = cx + s * reach; arm(ux, y0 + 4, ux + (s > 0 ? 1 : 0), ty); } }
  for (let y = y0 + 4; y < t0; y++) { T.px(cx, y, Bk[3]); T.px(cx + 1, y, Bk[4]); }
  // leaves in pairs and a few pears, placed along the wood
  for (let y = y0; y < yb; y += 3) for (let x = cx - w / 2 - 2; x <= cx + w / 2 + 2; x += 3) { const c = T.get(x, y); if (!(c === Bk[3] || c === Bk[4])) continue; const hh = hash(x, y, sd); if (hh > 0.62) continue; const s = hh > 0.31 ? 1 : -1; T.px(x + s, y - 1, Gr[2]); T.px(x + 2 * s, y - 1, Gr[3]); T.px(x + s, y, Gr[1]);
    if (hh < 0.07) { T.px(x - s, y + 1, Gr[4]); T.px(x - s, y + 2, Cr[1]); T.px(x - s - 1, y + 2, Gr[3]); T.px(x - s, y + 3, Gr[2]); } } }

// ---- trees -------------------------------------------------------------------------------------------------------------------------------------------------------------------
// a PLEACHED LIME: a clean grey-brown stem to the stilt height, the trained branches running out flat at the canopy's foot, and the canopy a flat-clipped box
// (`ch` tall) that joins its neighbours into one hedge on stilts; call limeStem for each tree, then limeBox for the run
export function limeStem(T, cx, yb, top, o = {}) { const w = o.w ?? 5, fh = o.flare ?? 0, fw = o.flareW ?? 4; for (let y = top; y < yb; y++) { const flare = fh ? (y > yb - fh ? Math.round(fw * ((y - (yb - fh)) / fh) ** 2) : 0) : y > yb - 5 ? (yb - y < 2 ? 2 : 1) : 0; for (let x = Math.round(cx - w / 2) - flare; x < Math.round(cx + w / 2) + flare; x++) { const u = (x + 0.5 - cx) / (w / 2 + flare); T.px(x, y, at(Bk, 2.4 + (u > 0.35 ? 1.2 : u < -0.4 ? -0.8 : 0.2) + (((y + (x * 3)) % 13) < 2 && u > -0.3 && u < 0.3 ? -0.8 : 0))); } }
  for (const s of [-1, 1]) for (let i = 0; i < (o.reach ?? 20); i++) { const yy = top + (i > 8 ? 0 : Math.round(3 - i * 0.35)); T.px(cx + s * (w / 2 + i), yy, Bk[2 + (i & 1)]); T.px(cx + s * (w / 2 + i), yy + 1, Bk[1]); } }
export function limeBox(T, x0, x1, ytop, ch, o = {}) { const M = new Mask(T.w, T.h, T.wrap), sd = o.seed ?? 9; for (let x = x0; x < x1; x++) { const lip = Math.round(pn(x, 8, sd) * 2), top = ytop + (hash(x >> 3, 1, sd) > 0.9 ? 1 : 0); M.rect(x, top, x + 1, ytop + ch - lip, 1); }
  if (o.clusters) return leafClusters(T, M, x0 - 1, ytop - 3, x1 + 1, ytop + ch + 2, { R: o.R ?? BOX, b: o.b ?? 1.8, seed: sd, cell: o.cell, tiers: o.tiers });
  clipped(T, M, x0 - 1, ytop - 4, x1 + 1, ytop + ch + 2, { R: o.R ?? BOX, b: o.b ?? 1.8, seed: sd, rough: o.rough ?? 0.06 }); }
// LEAF CLUSTERS over a mask (a pleached lime's box seen near): a dark ground of leaf-shade with the trained branches showing in it every o.tiers px, then clumps of
// leaves 4..5 px wide and 3..4 tall laid on a jittered grid from the bottom up, each lit on its upper right and casting a 1 px shadow under-left onto the clumps
// below; the top row lifts a step (the moon on the crown), the bottom row sinks one; clumps on the edge break the outline by a pixel or two
export function leafClusters(T, M, x0, y0, x1, y1, o = {}) { const R = o.R ?? BOX, b = o.b ?? 1.8, sd = o.seed ?? 9, cw = o.cell?.[0] ?? 5, chh = o.cell?.[1] ?? 4, tiers = o.tiers ?? 14;
  let mt = 1e9, mb = -1; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (M.get(x, y)) { mt = Math.min(mt, y); mb = Math.max(mb, y); }
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!M.get(x, y)) continue; const fromB = mb - y; const tr = fromB > 2 && y - mt > 4; T.px(x, y, tr && fromB % tiers === 0 ? Bk[2] : tr && fromB % tiers === tiers - 1 ? Bk[1] : at(R, b - 1.2)); }
  const C = []; for (let gy = Math.floor(y0 / chh) - 1; gy <= Math.ceil(y1 / chh); gy++) for (let gx = Math.floor(x0 / cw) - 1; gx <= Math.ceil(x1 / cw); gx++) { const off = (gy & 1) * Math.floor(cw / 2), x = gx * cw + off + Math.floor(hash(gx, gy, sd) * (cw - 1)), y = gy * chh + Math.floor(hash(gx, gy, sd + 1) * (chh - 1));
    if (!M.get(x, y) || hash(gx, gy, sd + 2) < 0.08) continue; C.push([x, M.get(x, y - chh) ? y : y - 1, 2 + (hash(gx, gy, sd + 3) > 0.5 ? 0.5 : 0), 1.5 + (hash(gx, gy, sd + 4) > 0.6 ? 0.5 : 0)]); }
  C.sort((p, q) => q[1] - p[1]);
  const inE = (x, y, c, dx = 0, dy = 0) => { const u = (x + 0.5 - c[0] - 0.5 - dx) / c[2], v = (y + 0.5 - c[1] - 0.5 - dy) / c[3]; return u * u + v * v <= 1; };
  const near = (x, y) => M.get(x, y) || M.get(x - 1, y) || M.get(x + 1, y) || M.get(x, y + 1) || M.get(x, y + 2);
  for (const c of C) { const X0 = Math.floor(c[0] - c[2] - 2), X1 = Math.ceil(c[0] + c[2] + 2), Y0 = Math.floor(c[1] - c[3] - 2), Y1 = Math.ceil(c[1] + c[3] + 2), row = (c[1] - mt) / Math.max(1, mb - mt);
    const lobe = pn2(c[0], c[1], 32, 16, sd + 7), base = b + (c[1] - mt < chh ? 0.9 : row > 0.82 ? -0.7 : 0) + (lobe > 0.6 ? 0.6 : lobe < 0.32 ? -0.6 : 0);
    for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) { if (!near(x, y)) continue; if (!inE(x, y, c) && inE(x, y, c, -1, 1) && M.get(x, y)) T.px(x, y, at(R, b - 1.4)); }
    for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) { if (!near(x, y) || !inE(x, y, c)) continue; const u = (x + 0.5 - c[0] - 0.5) / c[2], v = (y + 0.5 - c[1] - 0.5) / c[3]; T.px(x, y, at(R, base + (u - v > 0.7 ? 1 : u - v < -0.6 ? -0.7 : 0.1))); } } }
// a free lime or chestnut crown (unclipped, for far rows): a cloud of rounded lobes over a short trunk, lit upper right; returns the mask
export function crown(T, cx, yb, h, w, o = {}) { const M = new Mask(T.w, T.h, T.wrap), sd = o.seed ?? 4, top = yb - h, tr = Math.round(h * 0.3);
  const ln = (o.lean ?? 1) * WIND * w * 0.16; for (let i = 0; i < 9; i++) { const a = hash(i, 1, sd), b2 = hash(i, 2, sd), rx = w * (0.18 + 0.12 * hash(i, 3, sd)), cy = top + rx + b2 * (h - tr - 2 * rx); M.ell(cx + (a - 0.5) * w * 0.7 + ln * (1 - (cy - top) / (h - tr)), cy, rx, rx * 0.9, 1); }
  M.ell(cx, top + (h - tr) * 0.55, w * 0.38, (h - tr) * 0.42, 1);
  for (let y = yb - tr - 4; y < yb; y++) for (let x = cx - 2; x < cx + 2; x++) T.px(x, y, at(Bk, 2 + (x === cx + 1 ? 1 : x === cx - 2 ? -1 : 0)));
  clipped(T, M, Math.floor(cx - w), top - 2, Math.ceil(cx + w), yb, { R: o.R ?? YEW, b: o.b ?? 2.2, seed: sd }); return M; }

// ---- water --------------------------------------------------------------------------------------------------------------------------------------------------------------------
// still water lying level in a basin between x0..x1 at yW: one cool sheen row, darker under; a falling sheet or thread from (x, y0) to y1: two cool tones in
// vertical strands, the lit strand on the right, broken with gaps, a little white water where it meets the surface
export function waterLevel(T, x0, x1, yW, depth = 3) { for (let x = x0; x < x1; x++) { T.px(x, yW, pn(x, 8, 3) > 0.45 ? Mi[2] : Mi[1]); for (let j = 1; j < depth; j++) T.px(x, yW + j, j === 1 ? Wt[3] : Wt[2]); } }
export function fall(T, x0, w, y0, y1, o = {}) { const sd = o.seed ?? 2; for (let x = x0; x < x0 + w; x++) { const u = (x - x0) / Math.max(1, w - 1), on = w <= 2 || hash(x, 1, sd) > 0.25; if (!on) continue;
    for (let y = y0; y < y1; y++) { if (hash(x, Math.floor((y + x * 7) / 5), sd) > 0.86) continue; T.px(x, y, u > 0.6 ? Mi[2] : (x + (y >> 2)) % 3 === 0 ? Mi[1] : Wt[3]); } }
  for (let x = x0 - 2; x < x0 + w + 2; x++) { T.px(x, y1 - 1, Mi[2]); if (hash(x, 4, sd) > 0.5) T.px(x, y1 - 2, Mi[1]); } }

// ---- composition -----------------------------------------------------------------------------------------------------------------------------------------------------------------
// the moon's rim on what meets the sky (tops and right faces of the silhouette in a box), picked per material (honey -> lime grey, yew -> lit green, iron -> steel...)
const RIM = new Map(); for (const c of [...Ls, ...Cr, ...Lm]) RIM.set(c, [Lm[1], Lm[0]]); for (const c of [...YEW, ...BOX]) RIM.set(c, [Gr[4], Gr[3]]); for (const c of Ir) RIM.set(c, [Ir[4], Ir[3]]); for (const c of Gd) RIM.set(c, [Gd[3], Gd[2]]); for (const c of St) RIM.set(c, [St[5], St[4]]); for (const c of [...Fc, ...Fs]) RIM.set(c, [Fc[3], Fc[2]]); for (const c of [...Bk, ...Wd]) RIM.set(c, [Wd[3], Wd[2]]); for (const c of [...DR, ...STU]) RIM.set(c, [Lm[1], Lm[0]]);
export function sheen(T, x0, y0, x1, y1, o = {}) { const out = []; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const r = RIM.get(c); if (!r) continue;
    if (!T.a(x, y - 1) && T.a(x, y + 1)) out.push([x, y, r[0]]); else if (!T.a(x + 1, y) && T.a(x - 1, y) && T.a(x, y - 1)) out.push([x, y, o.right === false ? c : r[1]]); } for (const [x, y, c] of out) T.px(x, y, c); }
// make a background object: paint on a W x H canvas, rim it, crop, outline in hall[0], keep it at least 100 x 100 with the foot at the bottom centre
export function mk(W, H, fn, o = {}) { const T = new Cv(W, H); fn(T, W, H); if (o.sheen !== false) sheen(T, 0, 0, W, H); const b = T.bounds(), c = T.crop(b.x - 1, b.y - 1, b.w + 2, b.h + 2); outline(c, OL);
  let f = T.flames.map(([x, y]) => [x - b.x + 1, y - b.y + 1]), out = c; const mw = Math.max(c.w, 100), mh = Math.max(c.h, 100);
  if (mw > c.w || mh > c.h) { out = new Img(mw, mh); const ox = (mw - c.w) >> 1, oy = mh - c.h; out.blit(c, ox, oy); f = f.map(([x, y]) => [x + ox, y + oy]); }
  return f.length ? { img: out, flames: f } : out; }

// ---- THE MANSION FRONT: one construction for Duke Ormolu's house (drb_ormolu_mansion), the bay front (drb_bay_window) and the strips' rows ----------------------------------
// A stage flat: a vermiculated (or bossaged) ground storey with round-headed windows and a gibbs doorway, a string course with its gilt fillet, a stucco piano
// nobile (pedimented windows, balconettes, painted quoins, optional giant pilasters with gilt capitals), an optional attic, the modillion cornice, a balustrade with
// urns on its dies, a pediment over the centre bays, chimney stacks standing behind. o = { x0, w, yb, bays, st: [ground, nobile, attic?], door: bay | -1, lit: ['b,s'],
// heads: per nobile bay, order: true, ped: [from, to], crown: 'balustrade' | 'cornice', chim: [dx...], win: [w, h], dw, dh, seed, b (stucco tone), rust: 'vermic' | 'boss' }
export function pilaster(T, x, y0, y1, w = 8, o = {}) { const R = o.R ?? DR, b = o.b ?? 3;
  for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(R, b + (i === w - 1 ? 0.9 : i === 0 ? -0.8 : (i === 2 || i === w - 3) && y > y0 + 6 && y < y1 - 6 ? -0.6 : 0.1)));
  for (let y = y1 - 5; y < y1; y++) for (let i = -1; i < w + 1; i++) T.px(x + i, y, at(R, b + (y === y1 - 5 ? 1 : y === y1 - 1 ? -0.8 : 0.2) + (i === w ? 0.5 : 0)));
  // the gilt capital: a necking ring, two rows of acanthus clusters, the volutes curling out at the top corners, the abacus
  for (let i = -1; i < w + 1; i++) { T.px(x + i, y0, at(R, b + 1)); T.px(x + i, y0 + 1, at(R, b - 0.6)); }
  for (let j = 2; j < 8; j++) for (let i = 0; i < w; i++) { const lf = ((i + (j > 4 ? 1 : 0)) % 3), c = j === 7 ? Gd[1] : lf === 0 ? Gd[1] : lf === 1 ? Gd[2] : i >= w - 2 ? Gd[3] : Gd[2]; T.px(x + i, y0 + j, j > 4 && (i === 0 || i === w - 1) ? Gd[1] : c); }
  for (const s of [-1, 1]) { const vx = s < 0 ? x - 1 : x + w; T.px(vx, y0 + 2, Gd[s > 0 ? 3 : 2]); T.px(vx, y0 + 3, Gd[1]); }
  T.hline(x - 1, x + w, y0 + 8, at(R, b - 1)); }
export function chimney(T, cx, yb, w = 14, h = 30, o = {}) { const x0 = Math.round(cx - w / 2), R = o.R ?? Ls, b = o.b ?? 2.8; stucco(T, x0, yb - h, x0 + w, yb, { R, b, seed: cx, ox: cx * 7 }); for (let y = yb - h; y < yb; y++) { T.px(x0 + w - 1, y, at(R, b + 0.8)); T.px(x0, y, at(R, b - 0.8)); }
  band(T, x0, x0 + w, yb - h - 4, [{ t: 1.3 }, { t: 0.4 }, { t: 0 }, { t: -1.3 }], { R: DR, b: 2.9, ov: 2 });
  const n = Math.max(1, Math.round(w / 7)); for (let i = 0; i < n; i++) { const px = x0 + Math.round((i + 0.5) * w / n), ph = 6 + (i & 1) * 2; for (let y = yb - h - 4 - ph; y < yb - h - 4; y++) for (let x = px - 2; x < px + 2; x++) T.px(x, y, at(Fc, 1.6 + (x === px + 1 ? 1 : x === px - 2 ? -0.8 : 0) + (y === yb - h - 4 - ph ? 0.6 : 0))); } }
export function mansion(T, o) { const { x0, w, yb } = o, x1 = x0 + w, nb = o.bays ?? 5, bw = w / nb, st = o.st ?? [96, 104, 56], sd = o.seed ?? 1, b = o.b ?? 3, rust = o.rust ?? 'vermic';
  const bx = (i) => Math.round(x0 + bw * (i + 0.5)), door = o.door ?? (nb >> 1), lit = new Set(o.lit ?? []), [ww, wh] = o.win ?? [24, 36], dw = o.dw ?? 42, dh = o.dh ?? 72;
  const yG = yb - st[0], yN = yG - 5 - st[1], yA = st[2] ? yN - 5 - st[2] : yN, drips = [];
  // ground storey: rustication, round-headed windows let into it, the doorway
  if (rust === 'vermic') vermic(T, x0, yG, x1, yb, { ch: o.ch ?? 16, bl: o.bl ?? 34, seed: sd, b: b - 0.2, ox: o.ox ?? 0 }); else vermic(T, x0, yG, x1, yb, { ch: o.ch ?? 12, bl: o.bl ?? 40, seed: sd, b: b - 0.2, plain: true, ox: o.ox ?? 0 });
  for (let i = 0; i < nb; i++) { if (i === door) continue; if ((o.blind ?? []).includes(i)) continue; const y0 = yb - Math.round(st[0] * 0.44) - wh; sash(T, bx(i), y0, ww, wh, { head: 'arch', lit: lit.has(`${i},0`), seed: sd + i, gilt: true }); }
  if (door >= 0) doorway(T, bx(door), yb, { kind: o.doorKind ?? 'gibbs', w: dw, h: dh, fan: 0, steps: o.steps ?? 0, dimLit: o.doorLit });
  // string course, piano nobile
  band(T, x0, x1, yG - 5, 'string', { ov: 2, seed: sd });
  stucco(T, x0, yN, x1, yG - 5, { b, seed: sd + 1, ox: o.ox ?? 0, drips: [] });
  if (o.quoins !== false) { quoins(T, x0, yA, yG - 5, { side: 1, seed: sd + 2 }); quoins(T, x1 - 1, yA, yG - 5, { side: -1, seed: sd + 3 }); }
  if (o.order) for (let i = 0; i <= nb; i++) { if (i === 0 || i === nb) continue; if (o.order === 'centre' && !(i === (o.ped?.[0] ?? 1) || i === (o.ped?.[1] ?? nb - 1) + 1)) continue; pilaster(T, Math.round(x0 + bw * i) - 4, yA + (st[2] ? 0 : 2), yG - 5, 8, { b: 2.8 }); }
  const heads = o.heads ?? ['tri', 'seg', 'tri', 'seg', 'tri', 'seg', 'tri'];
  for (let i = 0; i < nb; i++) { const sill = yG - 5 - Math.round(st[1] * 0.38), y0 = sill - (o.nh ?? wh + 4); const r = sash(T, bx(i), y0, ww, o.nh ?? wh + 4, { head: heads[i % heads.length], lit: lit.has(`${i},1`), balc: (o.balc ?? []).includes(i), seed: sd + 10 + i }); drips.push([r.x0 - 2, r.x1 + 2, r.y1 + 7]); }
  if (st[2]) { band(T, x0, x1, yN - 5, 'string', { ov: 1, gilt: false, seed: sd + 4 }); stucco(T, x0, yA, x1, yN - 5, { b: b - 0.15, seed: sd + 5, ox: o.ox ?? 0 }); if (o.quoins !== false) { quoins(T, x0, yA, yN - 5, { side: 1, seed: sd + 6, ref: yG - 5 }); quoins(T, x1 - 1, yA, yN - 5, { side: -1, seed: sd + 7, ref: yG - 5 }); }
    for (let i = 0; i < nb; i++) { const ah = Math.min(22, st[2] - 18), y0 = yA + Math.round((st[2] - ah) / 2) - 2; sash(T, bx(i), y0, ww - 4, ah, { head: 'none', lit: lit.has(`${i},2`), nx: 2, ny: 2, seed: sd + 20 + i, arch: 2 }); }
    if (o.order) for (let i = 1; i < nb; i++) { if (o.order === 'centre' && !(i === (o.ped?.[0] ?? 1) || i === (o.ped?.[1] ?? nb - 1) + 1)) continue; pilaster(T, Math.round(x0 + bw * i) - 4, yA, yN - 5, 8, { b: 2.8 }); } }
  for (const [a, c, y] of drips) streaks(T, a, c, y, Math.min(yG - 6, y + 22), { seed: sd + a, dens: 0.35 });
  // cornice and crown
  const yC = band(T, x0, x1, yA - 11, 'cornice', { ov: 4, seed: sd + 8 });
  let top = yA - 11; void yC;
  if (o.chim) for (const [dx, ch, cw] of o.chim) chimney(T, x0 + dx, top - (o.crown === 'balustrade' ? 2 : 0), cw ?? 16, ch ?? 40, { b: b - 0.4 });
  if (o.crown !== 'cornice') { balustrade(T, x0 - 2, x1 + 2, top, { h: o.bh ?? 30, n: o.bn ?? 5, urns: o.urns ?? 'urn', uh: o.uh ?? 16, seed: sd }); top -= (o.bh ?? 30) + (o.uh ?? 16); }
  if (o.ped) { const [a, c] = o.ped, px0 = Math.round(x0 + bw * a) - 6, px1 = Math.round(x0 + bw * (c + 1)) + 6, rise = Math.round((px1 - px0) * 0.2), pb = yA - 11;
    for (let y = pb - (o.crown !== 'cornice' ? (o.bh ?? 30) : 0); y < pb; y++) for (let x = px0; x < px1; x++) T.px(x, y, at(Ls, b - 0.3));
    const pyb = pb - (o.crown !== 'cornice' ? (o.bh ?? 30) - 4 : 0); band(T, px0, px1, pyb - 11, 'cornice', { ov: 4, seed: sd + 9 }); pedimentTri(T, px0 - 6, px1 + 6, pyb - 11, rise, { oeil: o.oeil, cart: !o.oeil, lit: o.oeilLit });
    if (o.akroter !== false) { urn(T, Math.round((px0 + px1) / 2), pyb - 11 - rise + 2, 14, {}); ballFinial(T, px0 - 4, pyb - 11, 9, {}); ballFinial(T, px1 + 4, pyb - 11, 9, {}); } }
  return { yG, yN, yA, top, bx }; }
// a BOW front (a full-height curved bay): drawn as a drum seen square, its value banded across the width (lit right of centre, dark at the left edge), the
// windows and the rustication joints narrowing toward both edges; o = { cx, r (half width), yb, st: [g, n], lit, balc }
export function bow(T, o) { const { cx, r, yb } = o, st = o.st ?? [96, 104], yG = yb - st[0], yN = yG - 5 - st[1], sd = o.seed ?? 3, b = o.b ?? 3;
  const tone = (x) => { const u = (x + 0.5 - cx) / r; return u > 0.84 ? 0 : u > 0.18 ? 1 : u > -0.3 ? 0 : u > -0.72 ? -1 : -2; };
  // ground: bossaged courses whose vertical joints sit at equal angles (so they crowd toward the edges)
  for (let y = yG; y < yb; y++) { const d = yb - 1 - y, row = Math.floor(d / 12), ry = 11 - (d - row * 12); for (let x = cx - r; x < cx + r; x++) { const u = (x + 0.5 - cx) / r, a = Math.asin(cl(u, -1, 1)), k = (a / Math.PI) * 10 + (row & 1) * 0.5, lk = k - Math.floor(k); let t = b - 0.2; if (ry === 11) t = b - 2.2; else if (ry === 0) t += 1.1; else if (ry === 10) t -= 1; else if (lk < 0.09) t = b - 2; T.px(x, y, at(Ls, t)); } }
  band(T, cx - r, cx + r, yG - 5, 'string', { ov: 2, seed: sd }); stucco(T, cx - r, yN, cx + r, yG - 5, { b, seed: sd + 1 }); 
  for (const a of o.angles ?? [-0.75, 0, 0.75]) { const wx = cx + Math.sin(a) * (r - 8), sc = Math.cos(a), ww = Math.max(10, Math.round(24 * sc)), wh = o.wh ?? 40;
    sash(T, wx, yG - 5 - 40 - wh, ww, wh, { head: a === 0 ? 'tri' : 'hood', lit: (o.lit ?? []).includes(a), nx: sc > 0.8 ? 3 : 2, balc: false, seed: sd + Math.round(a * 10) });
    sash(T, wx, yb - 42 - 34, ww, 34, { head: 'key', lit: (o.litG ?? []).includes(a), nx: sc > 0.8 ? 3 : 2, seed: sd + 5 + Math.round(a * 10) }); }
  if (o.balc) { const by = yG - 5; for (let y = by - 2; y < by + 4; y++) for (let x = cx - r - 4; x < cx + r + 4; x++) T.px(x, y, at(DR, 3.1 + (y === by - 2 ? 1 : y === by + 3 ? -1.2 : 0))); for (const kx of [cx - r + 6, cx - 10, cx + 8, cx + r - 10]) for (let y = by + 4; y < by + 14; y++) for (let x = kx; x < kx + 5 - Math.floor((y - by - 4) / 3); x++) T.px(x, y, at(DR, 2.9 + (x === kx ? -0.6 : 0.3))); railing(T, cx - r - 4, cx + r + 4, by - 2, 20, { pitch: 4, finial: false, collars: true, std: 24, knob: true }); }
  band(T, cx - r, cx + r, yN - 11, 'cornice', { ov: 4, seed: sd + 2 });
  // the whole bow banded across its width as a drum (stucco and dressings alike; glass and gilt keep their own values)
  T.map(cx - r - 4, yN - 11, cx + r + 4, yb, (c, x) => { if (NOSH.has(c)) return c; const tt = tone(Math.max(cx - r, Math.min(cx + r - 1, x))); return tt ? lit(c, tt) : c; });
  return { yG, yN, top: yN - 11, tone }; }

// a CANTED bay (three faces of a half-octagon seen square-on): a front face fw wide between two narrow side faces sw wide, each face painted in its own tone (the
// right face turned to the moon a step up, the left a step down; nothing laid over it after), each with its own windows; its own plinth (2 px lit bevel, 1 px
// dark lip) projecting at the foot, a string course and a cornice that break forward round it with returns at both ends, the arrises a lit or dark line
export function cantedBay(T, o) { const { cx, yb } = o, fw = o.fw ?? 76, sw = o.sw ?? 22, st = o.st ?? [96, 104], yG = yb - st[0], yN = yG - 5 - st[1], sd = o.seed ?? 3, b = o.b ?? 3, plH = 8;
  const xL = Math.round(cx - fw / 2 - sw), xa = Math.round(cx - fw / 2), xb = Math.round(cx + fw / 2), xR = xb + sw, F = [[xL, xa, -1], [xa, xb, 0], [xb, xR, 1]], yC = yN - 13;
  for (const [x0, x1, d] of F) { vermic(T, x0, yG, x1, yb - plH, { ch: 12, bl: d ? 11 : 30, seed: sd + d, b: 2.8 + (d < 0 ? -0.7 : d * 0.5), plain: true, ref: yb - plH, boff: d ? 3 : 0 });
    stucco(T, x0, yC + PROFILES.cornice.length, x1, yG - 5, { b: b + 1.2 * d, seed: sd + 1, ox: x0 * 3 });
    // the plinth: a plain projecting course
    for (let y = yb - plH; y < yb; y++) for (let x = x0 - (d < 0 ? 3 : 0); x < x1 + (d > 0 ? 3 : 0); x++) { const j = y - (yb - plH), end = (d < 0 && x < x0) || (d > 0 && x >= x1); T.px(x, y, at(Ls, 2.6 + (d < 0 ? -0.8 : d * 0.4) + (j < 2 ? 1.2 - j * 0.4 : j === 2 ? -1.2 : 0) + (end ? d * 0.6 - (d < 0 ? 0.4 : 0) : 0))); }
    band(T, x0, x1, yG - 5, 'string', { b: b + (d < 0 ? -0.7 : d * 0.3), ov: 0, seed: sd, shadow: false });
    band(T, x0, x1, yC, 'cornice', { b: b + (d < 0 ? -0.7 : d * 0.3), ov: 0, seed: sd + 2, shadow: false }); }
  // the returns of the string course and cornice at the bay's ends (the left one in shade, the right one lit), then their shadows
  for (const [x, d] of [[xL - 3, -1], [xR, 1]]) { band(T, x, x + 3, yG - 5, 'string', { b: b + d * 1.4, ov: 0, gilt: false, shadow: false }); band(T, x - (d < 0 ? 1 : 0), x + 3 + (d > 0 ? 1 : 0), yC, 'cornice', { b: b + d * 1.4, ov: 0, gilt: false, shadow: false }); }
  castShadow(T, xL - 3, xR + 3, yG, 2); castShadow(T, xL - 4, xR + 4, yC + PROFILES.cornice.length, 5);
  // the windows: the front a full sash on each storey, the side faces a narrow light each, foreshortened (two panes across)
  const lt = o.lit ?? {}, ww = o.ww ?? 24, sww = Math.max(8, sw - 10);
  for (const [x0, x1, d] of F) { const wx = (x0 + x1) / 2, w = d ? sww : ww, A = d ? 2 : 3, k = d < 0 ? 'L' : d > 0 ? 'R' : 'F', bb = b + (d < 0 ? -0.6 : d * 0.3);
    sash(T, wx, yG - 5 - 40 - 40, w, 40, { head: d ? 'hood' : 'tri', lit: lt[k + 'n'], nx: d ? 2 : 3, arch: A, b: bb, balc: !d && o.balc, seed: sd + 7 + d });
    sash(T, wx, yb - plH - 34 - 8, w, 34, { head: d ? 'hood' : 'key', lit: lt[k + 'g'], nx: d ? 2 : 3, arch: A, b: bb, seed: sd + 9 + d }); }
  // the arrises: the shaded face's last column a step darker, the lit face's first a step lighter (glass and gilt kept)
  for (let y = yC + 2; y < yb; y++) { for (const [x, dd] of [[xa - 1, -1], [xb, 1]]) { const c = T.get(x, y); if (c >>> 24 && !NOSH.has(c)) T.px(x, y, lit(c, dd)); } }
  return { xL, xR, yG, yN, top: yC, plH }; }

// ---- stairs, newels, the coronet, moss ----------------------------------------------------------------------------------------------------------------------------------------
// a straight stair flight seen side-on against the wall: n steps of `rise` x `go` rising from its foot (fx at yb) toward dir (+1 right), solid masonry under the
// treads (bossaged flank), each nosing lit, a raking gilt-collared iron rail along its outer edge; returns the top tread's end x
export function flight(T, fx, yb, n, rise, go, dir = 1, o = {}) { const R = o.R ?? DR, b = o.b ?? 3, L = n * go, xs = (k) => fx + dir * k * go;
  for (let i = 0; i < L + (o.tail ?? 0); i++) { const x = fx + dir * i, k = Math.min(n - 1, Math.floor(i / go)), top = yb - (k + 1) * rise, li = i - k * go;
    for (let y = top; y < yb; y++) { const d = y - top; let t = b + (d === 0 ? 1.3 : d === 1 ? 0.4 : 0) - 0.4; if (d > 1 && (y - yb + 999) % 8 === 0) t = b - 1.6; if (d > 1 && ((x + (Math.floor((yb - y) / 8) & 1) * 9) % 18) === 0) t = b - 1.5; if (d === 0 && li === (dir > 0 ? 0 : go - 1)) t = b + 0.6; T.px(x, y, at(R, t)); } }
  // the rail: bars from each tread, a raking handrail, gilt collars
  const hr = o.rail ?? 26; for (let k = 0; k < n; k++) for (const off of [2, 7]) { const x = xs(k) + dir * off, top = yb - (k + 1) * rise; if (off >= go) continue; for (let y = top - hr + 3; y < top; y++) T.px(x, y, Ir[2]); T.rect(x - 1, top - Math.round(hr * 0.45), 2, 2, Gd[1]); }
  for (let i = 0; i <= L; i++) { const x = fx + dir * i, y = Math.round(yb - hr - (i / go) * rise + 2); T.px(x, y - 1, Ir[3]); T.px(x, y, Ir[1]); }
  return fx + dir * L; }
// a stone newel pedestal at a stair foot with a pineapple finial
export function newel(T, cx, yb, h = 22, o = {}) { for (let y = yb - h; y < yb; y++) for (let x = cx - 5; x < cx + 5; x++) T.px(x, y, at(DR, 2.8 + (x === cx + 4 ? 0.8 : x === cx - 5 ? -0.8 : 0) + (y === yb - h ? 1 : 0) + (y === yb - h + 2 ? -1 : 0))); pineapple(T, cx, yb - h, o.ph ?? 14, {}); }
// a ducal coronet in gilt: a jewelled band, five strawberry leaves standing on it (the middle and the two outer tallest), a plum cap showing between
export function coronet(T, cx, yb, hw = 9) { for (let x = cx - hw; x <= cx + hw; x++) { T.px(x, yb, Gd[1]); T.px(x, yb - 1, (x - cx) % 3 === 0 ? Gd[3] : Gd[2]); T.px(x, yb - 2, Gd[2]); }
  for (let x = cx - hw + 2; x <= cx + hw - 2; x++) T.px(x, yb - 3, Pl[1]); for (let x = cx - hw + 3; x <= cx + hw - 3; x++) T.px(x, yb - 4, Pl[2]);
  for (const [dx, h] of [[-hw, 4], [-Math.round(hw / 2), 3], [0, 5], [Math.round(hw / 2), 3], [hw, 4]]) for (let j = 0; j < h; j++) { const w = j === h - 1 ? 0 : 1; for (let i = -w; i <= w; i++) T.px(cx + dx + i, yb - 3 - j, i > 0 || dx > 0 ? Gd[3] : Gd[2]); } }
// moss settled in the gilt and on the copings: small clusters of 2..3 px along the top edges of what is painted in a box
export function moss(T, x0, y0, x1, y1, dens = 0.06, sd = 7) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!T.a(x, y) || T.a(x, y - 1)) continue; if (hash(x >> 2, y, sd) > dens) continue; if ((x & 3) !== 0) continue; T.px(x, y, Gr[3]); T.px(x + 1, y, Gr[2]); T.px(x + 1, y - 1, Gr[3]); if (hash(x, y, sd + 1) > 0.5) T.px(x + 2, y, Gr[2]); } }


// ---- the lion-mask spout, domes, columns, scalloped basins ------------------------------------------------------------------------------------------------------------------
// a gilt LION MASK (a garden spout, never a human face): a ring of mane locks, the brow, two dark eyes under it, the muzzle, an open mouth with the pipe; dulled
// gilt (1..2), the moonlit locks on the upper right a step up; returns the mouth point (where the water leaves)
export function lionMask(T, cx, cy, s = 10, o = {}) { const R = o.R ?? Gd, b = o.b ?? 1.6, M = new Mask(T.w, T.h, T.wrap);
  for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, rr = s * (0.92 + (k & 1) * 0.12); M.ell(cx + Math.cos(a) * rr * 0.78, cy + Math.sin(a) * rr * 0.86, s * 0.3, s * 0.3, 1); }
  M.ell(cx, cy, s * 0.82, s * 0.9, 1); M.ell(cx, cy + s * 0.05, s * 0.52, s * 0.62, 2);
  for (let y = Math.floor(cy - s * 1.4); y <= cy + s * 1.4; y++) for (let x = Math.floor(cx - s * 1.3); x <= cx + s * 1.3; x++) { const v = M.get(x, y); if (!v) continue; const u = (x + 0.5 - cx) / s, w = (y + 0.5 - cy) / s;
    let t = b + (v === 1 ? (u - w > 0.5 ? 1 : u - w < -0.8 ? -0.8 : 0) + ((Math.floor(Math.atan2(w, u) * 2.2) & 1) ? -0.5 : 0) : (u > 0.15 ? 0.7 : u < -0.3 ? -0.5 : 0.1)); T.px(x, y, at(R, t)); }
  const ey = Math.round(cy - s * 0.22); for (const ex of [Math.round(cx - s * 0.26) - 1, Math.round(cx + s * 0.26)]) { T.rect(ex, ey, 2, 2, at(R, b - 1.4)); T.px(ex, ey - 1, at(R, b + 0.8)); T.px(ex + 1, ey - 1, at(R, b + 0.8)); }
  T.hline(Math.round(cx - s * 0.4), Math.round(cx + s * 0.4), ey - 2, at(R, b + 1)); T.rect(Math.round(cx - s * 0.12), Math.round(cy + s * 0.05), Math.max(2, Math.round(s * 0.26)), 2, at(R, b - 0.6));
  const my = Math.round(cy + s * 0.38), mw = Math.max(2, Math.round(s * 0.3)); T.rect(Math.round(cx - mw / 2), my, mw, 3, Dp[0]); T.hline(Math.round(cx - mw / 2) - 1, Math.round(cx + mw / 2), my - 1, at(R, b + 0.6)); T.rect(cx - 1, my + 1, 2, 2, Ir[2]);
  return [cx, my + 3]; }
// a RIVER-GOD mask (the lion's partner on a grotto wall): an oval face under a wreath of swept-back locks, a heavy brow, a long beard of three wavy locks and a
// drooping moustache round the open mouth the water comes from; returns [x, y] under the mouth
export function godMask(T, cx, cy, s = 10, o = {}) { const R = o.R ?? Gd, b = o.b ?? 1.6, M = new Mask(T.w, T.h, T.wrap);
  for (let k = 0; k < 9; k++) { const a = Math.PI * (1.05 + k * 0.11), rr = s * 0.78; M.ell(cx + Math.cos(a) * rr, cy - s * 0.1 + Math.sin(a) * rr * 0.9, s * 0.26, s * 0.34, 1); }
  for (const sx of [-1, 1]) M.ell(cx + sx * s * 0.62, cy + s * 0.25, s * 0.22, s * 0.5, 1);
  for (const [dx, l] of [[-0.3, 1.25], [0, 1.55], [0.3, 1.25]]) M.ell(cx + dx * s, cy + s * 0.55 + l * s * 0.4, s * 0.2, l * s * 0.48, 1);
  M.ell(cx, cy, s * 0.5, s * 0.6, 2); M.ell(cx, cy + s * 0.48, s * 0.42, s * 0.16, 1);
  const x0 = Math.floor(cx - s * 1.2), x1 = Math.ceil(cx + s * 1.2), y0 = Math.floor(cy - s * 1.4), y1 = Math.ceil(cy + s * 1.9);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = M.get(x, y); if (!v) continue; const u = (x + 0.5 - cx) / s, w = (y + 0.5 - cy) / s;
    let t = b + (u > 0.25 ? 0.7 : u < -0.3 ? -0.6 : 0.1);
    if (v === 1) { const groove = (Math.floor((x - cx + Math.sin(y * 0.55) * 1.6 + 60) / 3) % 2 === 0) && w > 0.5; if (groove) t -= 0.6; if (!M.get(x + 1, y - 1)) t += 0.6; if (!M.get(x - 1, y + 1)) t -= 0.6; }
    T.px(x, y, at(R, t)); }
  const ey = Math.round(cy - s * 0.15); T.hline(Math.round(cx - s * 0.42), Math.round(cx + s * 0.42), ey - 2, at(R, b + 1)); T.hline(Math.round(cx - s * 0.42), Math.round(cx + s * 0.42), ey - 1, at(R, b - 0.8));
  for (const ex of [Math.round(cx - s * 0.24) - 1, Math.round(cx + s * 0.24)]) T.rect(ex, ey, 2, 2, at(R, b - 1.4));
  T.rect(cx, ey + 1, 2, Math.max(3, Math.round(s * 0.3)), at(R, b + 0.8)); T.px(cx - 1, ey + Math.round(s * 0.3), at(R, b - 0.8));
  const my = Math.round(cy + s * 0.36); T.rect(cx - 1, my, 3, 3, Dp[0]); T.hline(cx - 2, cx + 2, my - 1, at(R, b + 0.8)); T.rect(cx, my + 1, 1, 2, Ir[2]);
  return [cx, my + 3]; }
// a dome (lead, or stone) seen square: a half ellipse banded across its width (lit right of centre), ribs that crowd to both edges, a moonlit crown
export function dome(T, cx, yb, r, h, o = {}) { const R = o.R ?? Ir, b = o.b ?? 2.2, ribs = o.ribs ?? 8, RR = o.ribR ?? Gd;
  for (let y = Math.floor(yb - h); y < yb; y++) for (let x = Math.floor(cx - r); x < cx + r; x++) { const u = (x + 0.5 - cx) / r, v = (yb - y - 0.5) / h; if (u * u + v * v > 1) continue; const a = Math.asin(cl(u / Math.sqrt(Math.max(1e-6, 1 - v * v)), -1, 1)), k = (a / Math.PI + 0.5) * ribs;
    let t = b + (u > 0.84 ? 0 : u > 0.15 ? 1 : u > -0.35 ? 0 : u > -0.75 ? -0.7 : -1.2) + (v > 0.86 ? 0.5 : 0); let c = at(R, t); if (Math.abs(k - Math.round(k)) * r * Math.cos(a) < 0.55 && v < 0.93) c = at(RR, (o.ribB ?? 1.4) + (u > 0.15 ? 0.6 : 0)); T.px(x, y, c); } }
// a column shaft (round, seen square): banded across, a base of two tori and a plinth, a capital (gilt Ionic volutes or a stone Tuscan echinus)
export function column(T, cx, yb, h, w = 10, o = {}) { const R = o.R ?? DR, b = o.b ?? 3, x0 = Math.round(cx - w / 2);
  for (let y = yb - h + 6; y < yb - 5; y++) { const q = (yb - y) / h, ww = w - (q > 0.66 ? 1 : 0), xa = Math.round(cx - ww / 2); for (let x = xa; x < xa + ww; x++) { const u = (x + 0.5 - cx) / (ww / 2); T.px(x, y, at(R, b + (u > 0.75 ? 0.2 : u > 0.1 ? 1 : u > -0.4 ? 0 : -1))); } }
  for (let y = yb - 5; y < yb; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) T.px(x, y, at(R, b + (y === yb - 5 || y === yb - 3 ? 1 : 0) + (x >= x0 + w ? 0.5 : x < x0 - 1 ? -0.6 : 0) - (y === yb - 1 ? 0.8 : 0)));
  const ct = yb - h; for (let y = ct; y < ct + 6; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) T.px(x, y, y === ct ? at(R, b + 1.2) : y < ct + 2 ? at(R, b) : o.gilt ? (x < x0 || x >= x0 + w - 1 ? Gd[2] : Gd[1]) : at(R, b + (x > cx ? 0.6 : -0.3)));
  if (o.gilt) for (const s of [-1, 1]) { const vx = s < 0 ? x0 - 2 : x0 + w + 1; T.px(vx, ct + 3, Gd[3]); T.px(vx, ct + 4, Gd[2]); } }
// a scalloped basin seen side-on: a moulded lip, the bowl tapering to its stem in hard bands, the lower edge of the lip scalloped; the water lies level 1 px under
// the rim (its sheen row only, since we look at it square); returns the rim y
export function basin(T, cx, y, w, h, o = {}) { const R = o.R ?? DR, b = o.b ?? 3, hw = w / 2;
  for (let yy = y; yy < y + h; yy++) { const q = (yy - y) / h, ww = hw * (1 - Math.pow(q, 1.6) * 0.72); for (let x = Math.floor(cx - ww); x < cx + ww; x++) { const u = (x + 0.5 - cx) / ww; let t = b + (u > 0.5 ? 0.8 : u > -0.2 ? 0 : -0.8) - (q > 0.7 ? 0.5 : 0); if (yy < y + 3) t = b + (yy === y ? 1.3 : 0.4) + (u > 0.6 ? 0.4 : 0); else if (yy === y + 3) t = b - 1.2;
    else if (Math.abs(((x - cx) / 6) - Math.round((x - cx) / 6)) < 0.12 && q < 0.85) t -= 0.9; T.px(x, yy, at(R, t)); } }
  for (let x = Math.floor(cx - hw); x < cx + hw; x++) { const k = ((x - cx + 600) % 6); if (k === 1 || k === 2 || k === 3) T.px(x, y + 3, at(R, b - 0.4)); }
  if (o.water !== false) for (let x = Math.floor(cx - hw + 3); x < cx + hw - 3; x++) { T.px(x, y + 1, pn(x, 8, 3) > 0.45 ? Mi[2] : Mi[1]); T.px(x, y + 2, Wt[3]); }
  return y; }
// CARVED stone (a statue, a mask): paints mask cells by part value with its own { R, b }: the moon on upper-right edges (+1.4), lower-left edges in shadow (-1),
// and a separation line in the part's darkest step where it meets a different part on its shadow (lower-left) side only
export function carve(T, M, x0, y0, x1, y1, parts) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const v = M.get(x, y); if (!v) continue; const P = parts[v] ?? parts[1]; if (!P) continue;
    let ul = 0; for (let k = 1; k <= 3; k++) { if (M.get(x + k, y - k) === 0) break; ul = k; } let sh = 0; for (let k = 1; k <= 2; k++) { if (M.get(x - k, y + k) === 0) break; sh = k; }
    let t = P.b + (ul === 0 ? 1.4 : ul === 1 ? 0.6 : 0) - (sh === 0 ? 1 : 0); if (!M.get(x, y - 1)) t = Math.max(t, P.b + 1);
    const nb = M.get(x - 1, y), nd = M.get(x, y + 1); if ((nb && nb !== v && (parts[nb]?.z ?? 0) > (P.z ?? 0)) || (nd && nd !== v && (parts[nd]?.z ?? 0) > (P.z ?? 0))) t = P.b - 1.6;
    if (P.fold && (x * 7 + y * 3) % P.fold === 0 && ul > 1 && sh > 0) t -= 0.7;
    T.px(x, y, at(P.R, t)); } }

// ---- the DOVECOTE, one design for the bgobj (drb_dovecote) and the far silhouette (par_sil_dovecote_vane) -------------------------------------------------------------
// a round drum of garden brick r 54 x 150 on a stone plinth, two stone rat courses, three tiers of ledged holes under a dentil eave, a lead OGEE cap 56 high with
// rolls, an open glover (the pigeons' lantern) 22 high, its own little ogee, a gilt ball and the gilt DOVE VANE (a dove flying over an arrow, compass arms)
export const DOVE = { r: 54, plinth: 10, drum: 150, rats: [82, 100], eave: 8, cap: 56, glR: 12, glover: 22, cap2: 14, ball: 5, vane: 34 };
export const ogeeW = (q) => 1 - q * q * (3 - 2 * q);
// the heights of each stage over yb (scaled), shared by both painters
export function doveStages(yb, s = 1) { const D = DOVE, Rd = (v) => Math.round(v * s); const p = yb - Rd(D.plinth), d = p - Rd(D.drum), e = d - Rd(D.eave), c = e - Rd(D.cap), g = c - Rd(D.glover), c2 = g - Rd(D.cap2), b = c2 - Rd(D.ball), v = b - Rd(D.vane);
  return { p, d, e, c, g, c2, b, v, r: D.r * s, glR: D.glR * s }; }
// the vane drawn through a setter (tone 0 shade, 1 body, 2 lit, 3 glint) so the bgobj paints it gilt and a silhouette paints it in its own values; foot = top of the ball
const DOVE_BIRD = ['......##..........', '.......##.........', '........###.......', '.........###......', '..........###..###', '###......#########', '.##############...', '..###########.....', '....##....#.......'];
export function vaneDraw(set, cx, foot, s = 1) { const h = Math.round(DOVE.vane * s); for (let y = foot - h; y < foot; y++) { set(cx, y, 1); set(cx + 1, y, 2); }
  { const by = foot - Math.round(h * 0.42); set(cx - 1, by, 1); set(cx + 2, by, 2); set(cx - 1, by + 1, 0); set(cx + 2, by + 1, 1); }
  const ty = foot - h, al = Math.round(15 * s); for (let x = cx - al; x <= cx + al; x++) set(x, ty, x > cx ? 2 : 1); for (let k = 1; k <= Math.max(2, Math.round(3 * s)); k++) { set(cx + al - k, ty - k, 2); set(cx + al - k, ty + k, 1); }
  for (let k = 0; k < Math.max(2, Math.round(4 * s)); k++) { set(cx - al + k, ty - 1 - (k & 1), 1); set(cx - al + k, ty + 1 + (k & 1), 0); }
  if (s >= 0.8) DOVE_BIRD.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') set(cx - 9 + i, ty - DOVE_BIRD.length + j, j < 5 && i > 9 ? 3 : j < 5 ? 2 : j > 6 ? 0 : 1); });
  else for (let i = -3; i <= 3; i++) { set(cx + i, ty - 2, i > 0 ? 2 : 1); if (Math.abs(i) < 2) set(cx + i, ty - 3, 2); } }

// TUFA: the grotto's rough lining (vermiculate lumps lit upper right, a few shells set in it); o.b darkens it where it lies deep in shade
export function tufa(T, x0, y0, x1, y1, inside, sd = 6, o = {}) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!inside(x, y)) continue; const n = vnoise(x / 5, y / 4, sd), m = vnoise((x + 3) / 5, (y - 3) / 4, sd); T.px(x, y, at(Ls, (o.b ?? 1.2) + (n > 0.62 ? 1 : n < 0.3 ? -0.6 : 0.3) + (m < n - 0.12 ? 0.6 : 0))); }
  if (o.shells) for (let i = 0; i < 14; i++) { const x = Math.floor(x0 + 4 + hash(i, 1, sd) * (x1 - x0 - 8)), y = Math.floor(y0 + 6 + hash(i, 2, sd) * (y1 - y0 - 10)); if (!inside(x, y) || !inside(x + 4, y + 3)) continue; for (let k = 0; k < 5; k++) T.px(x + k, y + 2 - (k === 2 ? 2 : k === 1 || k === 3 ? 1 : 0), (o.b ?? 1.2) < 1 ? (k < 3 ? Ls[3] : Bn[0]) : Bn[k < 3 ? 1 : 2]); T.hline(x + 1, x + 3, y + 3, (o.b ?? 1.2) < 1 ? Ls[1] : Bn[0]); T.px(x + 2, y + 1, Bn[0]); } }

// a falling THREAD of water from a lip (y0) to the water below (y1): w0 px wide at the lip, tapering as it falls, the moon down its right edge (a brighter
// glint in short runs, never dots), the left edge a step darker, breaking into short runs only in its last fifth; a low splash where it lands
export function stream(T, x, y0, y1, w0 = 3, o = {}) { const sd = o.seed ?? 3, L = Math.max(1, y1 - y0);
  const sp = o.spread ?? 0; T.hline(x - Math.floor(w0 / 2) - 1, x + Math.ceil(w0 / 2), y0 - 1, Mi[2]);
  for (let y = y0; y < y1; y++) { const t = (y - y0) / L, w = Math.max(1, Math.round(w0 * (1 - 0.6 * t))), xc = x + Math.round(sp * Math.sqrt(Math.min(1, t * 2.2))), xl = xc - Math.floor((w - 1) / 2);
    if (t > 0.8 && hash(x, y >> 1, sd) > 0.55) continue;
    for (let i = 0; i < w; i++) { let c = w > 1 && i === 0 ? Mi[1] : Mi[2]; if (i === w - 1 && w > 1 && hash(x, (y + x) >> 2, sd + 1) > 0.62) c = Cd[4]; T.px(xl + i, y, c); } }
  x += sp; if (o.splash !== false) { T.hline(x - 2, x + 2, y1 - 1, Mi[1]); T.hline(x - 1, x + 1, y1 - 2, Mi[2]); T.px(x + 2, y1 - 2, Mi[1]); for (const s of [-1, 1]) { const dx = x + s * 4; T.px(dx, y1 - 4, Mi[2]); T.px(dx + s, y1 - 4, Mi[1]); } } }

// the CLOCK TURRET of the coach house (one design for drb_coach_house and par_coach_yard): a stucco base with a plum dial and gilt ticks, an open lantern,
// a little lead dome and the gilt vane, a running horse over the arrow (pointing into the wind, from the right); tb = the ridge it stands on
export function clockTurret(T, ax, tb, sd = 41) { const tw = 34, tx = ax - tw / 2, th = 30; stucco(T, tx, tb - th, tx + tw, tb, { b: 2.9, seed: sd + 6 }); for (let y = tb - th; y < tb; y++) { T.px(tx + tw - 1, y, at(STU, 4)); T.px(tx, y, at(STU, 2)); } band(T, tx, tx + tw, tb - th - 5, 'plain', { ov: 3 });
    const dy = tb - th / 2 - 1, r = 10; for (let y = dy - r - 2; y <= dy + r + 2; y++) for (let x = ax - r - 2; x <= ax + r + 2; x++) { const d = Math.hypot(x + 0.5 - ax, y + 0.5 - dy); if (d < r) T.px(x, y, Pl[1]); else if (d < r + 2) T.px(x, y, d > r + 1 ? Gd[1] : Gd[2]); }
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; T.px(Math.round(ax + Math.cos(a) * (r - 2) - 0.5), Math.round(dy + Math.sin(a) * (r - 2) - 0.5), k % 3 === 0 ? Gd[3] : Gd[1]); }
    for (let t = 0; t < 6; t++) T.px(ax, dy - t, Gd[2]); for (let t = 0; t < 5; t++) T.px(ax + t, dy + Math.round(t * 0.4), Gd[2]);
    const lb = tb - th - 5, lw = 26, lx = ax - lw / 2, lh = 22; for (let y = lb - lh; y < lb; y++) for (let x = lx; x < lx + lw; x++) { const col = x - lx < 4 || x - lx >= lw - 4 || (x - lx >= 11 && x - lx < 15); T.px(x, y, col ? at(DR, 3 + (x - lx === lw - 1 || x - lx === 14 ? 0.8 : 0)) : y < lb - lh + 6 ? Dp[0] : Dp[1]); }
    for (const ex of [lx + 4, lx + 15]) for (let y = lb - lh; y < lb - lh + 5; y++) for (let x = ex; x < ex + 7; x++) { const d = Math.hypot(x + 0.5 - (ex + 3.5), (lb - lh + 5) - y); if (d > 3.5) T.px(x, y, at(DR, 3)); }
    band(T, lx, lx + lw, lb - lh - 4, 'sill', { ov: 2 });
    const dr = 12, dcy = lb - lh - 4; for (let y = dcy - dr; y < dcy; y++) for (let x = ax - dr; x < ax + dr; x++) { const u = (x + 0.5 - ax) / dr, v = (dcy - y - 0.5) / dr; if (u * u + v * v > 1) continue; T.px(x, y, at(Ir, 2 + (u > 0.35 ? 1 : u < -0.45 ? -0.8 : 0.2) + (v > 0.85 ? 0.5 : 0))); }
    const vy = dcy - dr; for (let y = vy - 5; y < vy; y++) T.px(ax, y, Ir[3]); T.hline(ax - 11, ax + 10, vy - 5, Gd[1]); T.px(ax + 11, vy - 5, Gd[2]); T.px(ax + 10, vy - 6, Gd[2]); T.px(ax + 10, vy - 4, Gd[2]); T.rect(ax - 12, vy - 7, 2, 5, Gd[1]); for (let y = vy - 9; y < vy - 6; y++) T.px(ax, y, Ir[3]);
    const M = new Mask(T.w, T.h, T.wrap), hx = ax - 1, hy = vy - 13; M.ell(hx, hy, 7, 3); M.poly([[hx + 4, hy - 2], [hx + 8, hy - 7], [hx + 11, hy - 7], [hx + 12, hy - 5], [hx + 9, hy - 4], [hx + 7, hy]]); M.poly([[hx + 9, hy - 8], [hx + 10, hy - 10], [hx + 10, hy - 7]]);
    M.seg(hx + 5, hy + 2, hx + 11, hy + 1, 2); M.seg(hx + 4, hy + 2, hx + 9, hy + 5, 1.6); M.seg(hx - 5, hy + 2, hx - 11, hy + 5, 2); M.seg(hx - 4, hy + 2, hx - 9, hy + 6, 1.6); M.poly([[hx - 6, hy - 2], [hx - 13, hy - 1], [hx - 15, hy + 2], [hx - 11, hy + 1], [hx - 6, hy + 1]]);
    for (let y = vy - 26; y < vy - 6; y++) for (let x = ax - 18; x < ax + 16; x++) if (M.get(x, y)) T.px(x, y, !M.get(x, y - 1) || !M.get(x + 1, y) ? Gd[3] : M.get(x, y + 1) ? Gd[2] : Gd[1]); }

// an ORANGERY BAY (one design for drb_orangery and par_orangery): a tall round-headed sash ww x wh over the sill line ys, the glass dark with an orange tree
// in its Versailles box behind it (the fruit a dull firestone, never gold), glazing bars and a radial head, voussoirs with a keystone, a stone sill; o.glimmer
// leaves a dim warm glow low in the glass (a stove lit inside)
export function orangeryBay(T, cx, ys, ww, wh, sd = 81, o = {}) { const wy = ys - 4 - wh;
    // the glass first: dark, the tree in its box behind it, then the bars and the sky in the upper panes
    for (let y = wy; y < ys - 4; y++) for (let x = cx - ww / 2; x < cx + ww / 2; x++) { const yc = wy + ww / 2; if (y < yc && Math.hypot(x + 0.5 - cx, y + 0.5 - yc) > ww / 2) continue; T.px(x, y, at(Dp, y > ys - 30 ? 1.4 : 0.9)); }
    const tb = ys - 6, tt = tub(T, cx, tb, 20, 18, { b: 2.4 }); for (let y = tt - 30; y < tt; y++) T.px(cx, y, Bk[2]); const Mt = new Mask(T.w, T.h, T.wrap); Mt.ell(cx, tt - 42, 13, 14); clipped(T, Mt, cx - 15, tt - 58, cx + 15, tt - 26, { R: BOX, b: 1.2, seed: cx });
    for (let k = 0; k < 6; k++) { const ox = cx - 9 + Math.floor(hash(k, cx, sd) * 18), oy = tt - 52 + Math.floor(hash(k, cx + 1, sd) * 20); if (Mt.get(ox, oy) && Mt.get(ox + 1, oy + 1)) { T.px(ox, oy, Fs[4]); T.px(ox + 1, oy, Fs[3]); T.px(ox, oy + 1, Fs[3]); T.px(ox + 1, oy + 1, Fs[2]); } }
    if (o.glimmer) for (let y = tb - 16; y < tb; y++) for (let x = cx - 12; x < cx + 12; x++) if (((x + y) & 1) === 0 && T.get(x, y) === at(Dp, 1.4)) T.px(x, y, Hl[2]);
    T.map(cx - ww / 2, wy, cx + ww / 2, ys - 4, (c, x, y) => { const yc = wy + ww / 2; if (y < yc && Math.hypot(x + 0.5 - cx, y + 0.5 - yc) > ww / 2) return 0; return lit(c, -1); });
    for (let y = wy; y < wy + 30; y++) for (let x = cx - ww / 2; x < cx + ww / 2; x++) { const yc = wy + ww / 2; if (y < yc && Math.hypot(x + 0.5 - cx, y + 0.5 - yc) > ww / 2) continue; if ((Math.floor((x - cx + 17) / 7) + Math.floor((y - wy) / 10)) % 3 === 0 && x > cx) T.px(x, y, Sk[2]); }
    for (let k = 1; k < 5; k++) T.vline(cx - ww / 2 + Math.round(k * ww / 5), wy + (k === 1 || k === 4 ? 6 : 1), ys - 5, DR[1]); for (let y = wy + ww / 2; y < ys - 4; y += 11) T.hline(cx - ww / 2, cx + ww / 2 - 1, y, DR[1]);
    for (let k = 0; k < 20; k++) { const a = Math.PI * k / 19; T.px(Math.round(cx + Math.cos(a) * (ww / 2 - 6)), Math.round(wy + ww / 2 - Math.sin(a) * (ww / 2 - 6)), DR[1]); }
    // the arch's voussoirs and keystone in the rustication, the sill
    for (let y = wy - 8; y < wy + ww / 2; y++) for (let x = cx - ww / 2 - 7; x < cx + ww / 2 + 7; x++) { const yc = wy + ww / 2, d = Math.hypot(x + 0.5 - cx, y + 0.5 - yc); if (d < ww / 2 || d > ww / 2 + 6) continue; const a = Math.atan2(yc - y, x + 0.5 - cx), s = (a / Math.PI) * 9; T.px(x, y, at(DR, 3 + (d > ww / 2 + 5 ? 0.8 : 0) + (x > cx ? 0.3 : -0.2) + (Math.abs(s - Math.round(s)) < 0.13 ? -1.6 : 0))); }
    T.poly([[cx - 4, wy - 10], [cx + 4, wy - 10], [cx + 3, wy - 2], [cx - 3, wy - 2]], (x, y) => at(DR, 3 + (x > cx ? 0.9 : 0.2) + (y === wy - 10 ? 0.6 : 0)));
    for (let x = cx - ww / 2 - 4; x < cx + ww / 2 + 4; x++) { T.px(x, ys - 4, at(DR, 4)); T.px(x, ys - 3, at(DR, 3)); T.px(x, ys - 2, at(DR, 1.6)); } }

// THE BELVEDERE's numbers (one design for drb_belvedere and par_sil_belvedere): the mound, the stylobate steps [half width, height], the columns' height and
// radius, the entablature, the dome, the lantern, its little dome and the pineapple
export const BELV = { mr: 140, mh: 44, stylo: [[74, 5], [69, 5], [64, 5]], ch: 76, colR: 58, ent: 12, entW: 66, domeR: 64, domeH: 46, lanW: 7, lanH: 14, cap: [8, 6], pine: 16 };
