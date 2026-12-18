// The Ossuary Catacombs painter kit (the PAR builder's: background objects `osb_` and, re-exported by `_parallax_kit.mjs`, the parallax strips), so ONE landmark has ONE
// design wherever it stands (the bone chandelier, the coat of arms in bone, the bell-cote, the arcosolium, the loculus, the lucernarium shaft are the same builders in both).
// The place (docs/briefs/art-ossuary.md): galleries CUT BY PICK in soft golden-brown TUFA (diagonal pick grooves in 8 px lifts, soft rounded arrises, lapilli), walls
// pierced by tiers of LOCULI sealed with terracotta tiles or worn lettered slabs (many broken open), ARCOSOLIA at the turnings, soot-black lamp niches; deeper in, the
// monks' BONE ARCHITECTURE: courses of long-bone knuckle ends banded with rows of skulls (a skull is a building unit, never loose ornament, never lit eyes), vertebra
// garlands, bone chandeliers, the castle's arms laid in bone with the BELL at its heart. Faded, flaking frescoes of vines and doves. UNDERGROUND: no sky, no moon disc;
// the only moonlight is the thin cold shafts dropping from the lucernaria (a shaft always shows its mouth in the vault), the only warmth the clay oil lamps' wicks.
// Bone is HELD DOWN: plum hollows, a grey-mauve body, ivory only on lit edges. Light from the UPPER RIGHT (tops +2, right faces +1, left faces and feet -1), hard bands.
// Outline ink ZOMBIE.dirt[0], selective. Master ramps only (ENV / ZOMBIE). Everything flat and side-on; nothing rotated or scaled as a bitmap.
import { Img, hash as H0, vnoise, bayer, mix } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, bayer, vnoise, mix };
export const W = 512;
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
// a texture hash that repeats every 512 px across (so a strip wraps): use it for anything keyed on a pixel's x
export const hx = (x, y = 0, s = 0) => H0(((Math.floor(x) % W) + W) % W, Math.floor(y), s);
// periodic value noise: cells sx x sy (sx must divide 512, so the field wraps left-right)
export const pn = (x, y, sx, sy, sd = 0) => { const n = Math.round(W / sx), fx = x / sx, fy = y / sy, xi = Math.floor(fx), yi = Math.floor(fy), u = fx - xi, v = fy - yi, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  const h = (i, j) => H0(((i % n) + n) % n, j, sd), a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1); return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv; };

export const Dp = E.deep, St = E.stone, Lp = E.lampstone, Lm = E.limeH, Hl = E.hall, Mo = E.moon, Mi = E.mist, Wd = E.wood, Ir = E.iron, Bz = E.bronze, Fl = E.flame,
  Cp = E.carpet, Fs = E.firestone, Mb = E.marble, Wt = E.water, Po = E.pool, Ea = E.earth, Vg = E.verdigris;
export const Fc = Z.fleshC, Dt = Z.dirt, Bn = Z.bone, Gb = Z.gambeson, Rb = Z.ragB, Ru = Z.rust, Bt = Z.boot, Fb = Z.fleshB;
export const OL = Dt[0];
// the wing's own working ramps (every entry a master colour):
export const TU = [Dt[0], Dt[1], Lp[2], Fc[1], Lp[3], Lp[4], Lp[5], Lp[6]];          // golden-brown TUFA      16 31 44 55 68 97 128 164
export const BN = [Dp[0], Hl[1], Hl[2], Hl[3], Lm[0], Gb[1], Gb[2], Gb[3]];          // BONE held down          9 24 36 53 62 84 130 176 (plum hollows .. ivory edge)
export const Ch = E.creamH;
export const BW = [Dp[0], Hl[1], Hl[2], Hl[3], Ch[0], Ch[1], Gb[2], Gb[3]];               // BONE WALLING (the chapel's coursing) 10 24 37 54 69 109 130 176: plum hollows, warm shafts, ivory crowns
export const PL = [Dt[1], Ea[3], Lm[0], Gb[1], Lm[1], Gb[2]];                        // lime PLASTER, aged      31 40 62 84 105 130
export const TL = [Fs[1], Fs[2], Ru[1], Ru[2], Ru[3]];                               // loculus TILES          24 38 55 88 123
export const OS = [Dp[1], Ea[2], Ea[3], Lm[0], Gb[1], Lm[1], Lm[2]];                 // grey LIMESTONE         16 27 40 62 84 105 152 (ossuaries, altar slabs)
export const PP = [Dp[1], Ea[2], Ea[3], Lm[0], Lm[1], Gb[2], Mb[4], Mb[5]];          // PEPERINO 17 28 40 62 106 130 | 118 152: the cold only for lit edges; peperino() warms its body
export const SO = [Dp[0], Dp[1], Ea[1], Hl[1], Dt[1]];                               // SOOT (lamp licks)
const ALL = [TU, BN, PL, Ch, TL, OS, Dp, St, Lp, Lm, Hl, Mo, Mi, Wd, Ir, Bz, Fl, Cp, Fs, Mb, Wt, Po, Ea, Vg, Fc, Dt, Bn, Gb, Rb, Ru, Bt, Fb], WH = new Map();
for (const R of ALL) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
// step a colour along its own (first registered) ramp: a hard band of shade, never noise
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };
export const L = (c) => 0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255);

// ---- canvas: writes may wrap left-right (parallax strips); `flames` = flame cores (bgobj), `L` = lights laid after a layer's fog; `mask` clips every write ---------------
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.flames = []; this.L = []; this.mask = null; }
  X(x) { x = Math.floor(x); return this.wrap ? ((x % this.w) + this.w) % this.w : x; }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (this.mask && !this.mask(x, y)) return this; x = this.X(x); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = this.X(x); y = Math.floor(y); return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, f ? c(x + i, y + j) : c); return this; }
  hline(x0, x1, y, c) { if (x1 < x0) [x0, x1] = [x1, x0]; for (let x = x0; x <= x1; x++) this.px(x, y, c); return this; }
  vline(x, y0, y1, c) { if (y1 < y0) [y0, y1] = [y1, y0]; for (let y = y0; y <= y1; y++) this.px(x, y, c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) { const col = f ? c(x, y) : c; if (col) this.px(x, y, col); } } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) { const n = fn(c, x, y); if (n) this.px(x, y, n); } } }
  clip(inside, fn) { const m = this.mask; this.mask = m ? (x, y) => m(x, y) && inside(x, y) : inside; fn(); this.mask = m; }
  // a thick line rasterised at its own angle: each step stamps a w-wide square; c(x, y, t) may colour it
  seg(x0, y0, x1, y1, w, c) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5) + 1, f = typeof c === 'function'; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) { const px = Math.round(x - w / 2 + j), py = Math.round(y - w / 2 + k); this.px(px, py, f ? c(px, py, t) : c); } } return this; }
}
export const shade = (T, x0, y0, x1, y1, d = -1) => T.map(x0, y0, x1, y1, (c) => lit(c, d));

// =================================================================================================================================================================
// MATERIALS
// =================================================================================================================================================================
// ---- TUFA, cut by pick: a warm base laid in long soft BEDS (the tuff's layering, hard-edged, low contrast), vesicles (2 px pores) and pumice lapilli, the pick's SCARS
// in 8 px LIFTS (only some lifts keep their tooling; in a lift every scar leans the same way, 4..6 px long, a lit left wall and a dark right wall, spaced 9..16 px,
// never a uniform hatch), damp darkening the foot. o.b base index on TU, o.ref the floor the lifts count up from, o.mask clip, o.picks 0..1.5 tooling density
export function tufa(T, x0, y0, x1, y1, o = {}) { const b = o.b ?? 3, sd = o.seed ?? 1, ref = o.ref ?? y1, R = o.R ?? TU, damp = o.damp ?? 0, picks = o.picks ?? 1, M = (x, y) => !o.mask || o.mask(x, y);
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!M(x, y)) continue;
    const m = pn(x, y + Math.round(3 * pn(x, 0, 64, 1, sd + 2)), 64, 9, sd) * 0.7 + pn(x, y, 16, 5, sd + 5) * 0.3; let v = b + (m > 0.78 ? 0.7 : m < 0.28 ? -0.8 : 0);
    const lx = Math.floor(x / 8), ly = Math.floor(y / 5), lh = hx(lx * 8, ly, sd + 21); if (lh > 0.86) { const ox = Math.floor(hx(lx * 8, ly, sd + 22) * 6), oy = Math.floor(hx(lx * 8, ly, sd + 23) * 3), ix = x - lx * 8 - ox, iy = y - ly * 5 - oy;
      if (ix >= 0 && ix < 2 && iy === 0) v += lh > 0.95 ? 1 : -1.6; else if (lh <= 0.95 && ix >= 0 && ix < 2 && iy === 1) v += 0.6; }
    if (damp && y >= ref - damp + Math.floor(pn(x, 0, 16, 1, sd + 31) * 6)) v -= 0.8;
    T.px(x, y, at(R, v)); }
  if (picks <= 0) return;
  for (let r = 0; ; r++) { const top = ref - (r + 1) * 8; if (top + 8 <= y0) break; if (top >= y1) continue; if (hash(r, 2, sd) > 0.55 * picks + 0.12) continue;
    const s = 0.45 + hash(r, 3, sd) * 0.6, dir = hash(r, 4, sd) > 0.3 ? 1 : -1; let x = Math.floor(hash(r, 5, sd) * 12), i = 0;
    while (x < W) { const len = 4 + Math.floor(hash(i, r, sd + 6) * 3), st = Math.floor(hash(i, r, sd + 7) * 3), cv = (hash(i, r, sd + 8) - 0.5) * 0.25;
      if (hash(i, r, sd + 9) < 0.72 && pn(x, top, 64, 8, sd + 10) > 0.3) for (let k = Math.floor((x0 - x) / W) - 1; k <= Math.ceil((x1 - x) / W); k++) { const bx = x + k * W;
        for (let j = 0; j < len; j++) { const px = bx + Math.round(dir * j * (s + cv * j)), py = top + st + j; if (py < y0 || py >= y1 || px < x0 - 1 || px >= x1 + 1) continue;
          if (M(px + 1, py) && px + 1 >= x0 && px + 1 < x1) { const c = T.get(px + 1, py); if (c >>> 24) T.px(px + 1, py, lit(c, -1)); } if (j > 0 && j < len - 1 && M(px, py) && px >= x0 && px < x1) { const c = T.get(px, py); if (c >>> 24) T.px(px, py, lit(c, 1)); } } }
      x += 9 + Math.floor(hash(i, r, sd + 11) * 8); i++; } } }

// ---- a cut opening in the rock or the wall: the hole filled by o.fill(x, y, e) (e: 'soffit' top row, 'reveal' left inner face, 'sill' bottom row, 'in'), and its SOFT
// rounded arris round it (2 px: a lintel's underside arris dark, a sill's lip lit, a left jamb's arris lit, a right one dark). inside(x, y) says which pixels are hole.
export function cut(T, inside, bx0, by0, bx1, by1, o = {}) { const H = (x, y) => x >= bx0 && x < bx1 && y >= by0 && y < by1 && inside(x, y), rv = o.reveal ?? 2, R = o.R ?? TU, b = o.b ?? 3, soft = o.soft ?? 2;
  const ring = []; for (let y = by0 - soft; y < by1 + soft; y++) for (let x = bx0 - soft; x < bx1 + soft; x++) { if (H(x, y)) continue; let d = 0;
    if (H(x, y + 1)) d = -1; else if (H(x, y - 1)) d = 1; else if (H(x + 1, y)) d = 1; else if (H(x - 1, y)) d = -1;
    else if (soft > 1) { if (H(x, y + 2) && hx(x, y, 7) > 0.35) d = -1; else if (H(x + 2, y) && hx(x, y, 8) > 0.5) d = 1; }
    if (d) ring.push([x, y, d]); }
  if (o.arris !== false) for (const [x, y, d] of ring) { const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, d)); }
  for (let y = by0; y < by1; y++) for (let x = bx0; x < bx1; x++) { if (!H(x, y)) continue; let e = 'in';
    if (!H(x, y - 1) || !H(x, y - 2)) e = 'soffit'; else if (!H(x, y + 1)) e = 'sill'; else { for (let k = 1; k <= rv; k++) if (!H(x - k, y)) { e = 'reveal'; break; } }
    const c = o.fill ? o.fill(x, y, e) : e === 'soffit' ? Dp[0] : e === 'reveal' ? at(R, b - 2) : e === 'sill' ? at(R, b - 1) : (hx(x >> 2, y >> 2, 3) > 0.7 ? Dt[0] : Dp[0]); if (c) T.px(x, y, c); } }
// hole shapes
export const rectHole = (x0, y0, w, h, cr = 1) => (x, y) => { if (x < x0 || x >= x0 + w || y < y0 || y >= y0 + h) return false; const ix = Math.min(x - x0, x0 + w - 1 - x), iy = Math.min(y - y0, y0 + h - 1 - y); return !(ix + iy < cr); };
export const archHole = (cx, ys, hw, yb, kind = 'round') => (x, y) => { const dx = Math.abs(x + 0.5 - cx); if (dx > hw || y >= yb) return false; if (y >= ys) return true; const dy = ys - (y + 0.5);
  if (kind === 'round') return dx * dx + dy * dy <= hw * hw; if (kind === 'segment') { const R = hw * 1.6, c = R - hw * 0.62; return dx * dx + (dy + c) ** 2 <= R * R; } if (kind === 'flat') return false; return true; };

// ---- BONE: one long-bone knuckle END seen end-on (w x h, 3..6 px): a rounded head, the lit crown top-right, the dark hollow foot; kinds: 'knob' (a round head),
// 'cond' (two condyles with the notch between), 'flat' (a sawn end). v shifts the value (soot, distance, depth).
export function boneEnd(T, x, y, w, h, o = {}) { const sd = o.seed ?? 1, k = o.kind ?? (hash(x, y, sd) < 0.3 ? 'knob' : hash(x, y, sd) < 0.75 ? 'cond' : 'flat'), v = o.v ?? 0, R = o.R ?? BN;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const corner = (i === 0 || i === w - 1) && (j === 0 || j === h - 1); if (corner && (k !== 'flat' || j === 0)) continue;
    if (k === 'knob' && w >= 5 && ((i === 1 || i === w - 2) && j === 0)) continue;
    let t = 4 + v; if (j === 0) t += 1; if (i === w - 1 || (i === w - 2 && j === 0)) t += 1; if (i === 0) t -= 1; if (j === h - 1) t -= 1;
    if (k === 'cond' && w >= 5 && j === 0 && i === (w >> 1)) t -= 1;
    if (o.glint !== false && j === 0 && i >= w - 3 && i < w - 1 && hash(x, y, sd + 3) > 0.7) t = 6 + Math.min(0, v);
    T.px(x + i, y + j, at(R, t)); } }
// BONE-END COURSING: courses ch tall counted up from ref, knuckle ends 4..6 wide packed with 1 px plum gaps, each course offset; o.skulls = every n courses a skull band;
// o.v value shift, o.soot (0..1) darkens patches (lamp smoke), o.period closes each course on the wrap
export function boneWall(T, x0, y0, x1, y1, o = {}) { const ch = o.ch ?? 5, sd = o.seed ?? 3, ref = o.ref ?? y1, v = o.v ?? 0, gap = BN[1 + Math.min(0, Math.round(v))], per = o.period;
  T.clip((x, y) => x >= x0 && x < x1 && y >= y0 && y < y1 && (!o.mask || o.mask(x, y)), () => { T.rect(x0, y0, x1 - x0, y1 - y0, (x, y) => (hx(x >> 1, y >> 1, sd) > 0.8 ? BN[0] : gap));
    for (let r = 0; ; r++) { const cb = ref - r * ch, ct = cb - ch; if (cb <= y0) break; if (ct >= y1) continue;
      if (o.skulls && r % o.skulls === o.skulls - 1) { skullBand(T, x0, x1, ct - 3, { s: o.ss ?? 'm', v, seed: sd + r, period: per }); r++; continue; }
      let x = x0 - Math.floor(hash(r, 1, sd) * 6), i = 0; const end = per ? x + per : x1 + 6;
      while (x < end) { let w = 4 + Math.floor(hash(i, r, sd + 7) * 2.4); if (per && end - (x + w + 1) < 4) w = end - x - 1; const sv = v - (o.soot && pn(x, ct, 32, 16, sd + 9) < o.soot ? 1 : 0) + (hash(i, r, sd + 8) > 0.88 ? 0.6 : hash(i, r, sd + 8) < 0.1 ? -0.7 : 0);
        boneEnd(T, x, ct + (hash(i, r, sd + 5) > 0.85 ? 1 : 0), w, ch - 1 - (hash(i, r, sd + 5) > 0.85 ? 1 : 0), { seed: sd, v: sv }); x += w + 1; i++; } } }); }
// ---- SKULLS, a building unit: front-on, no jaw, the sockets the darkest hollow (never lit), lit on the crown's upper right; grids by size and turn
const SK = { m: ['..33445..', '.3333454.', '233333444', '233333344', '211331143', '211321133', '.2331333.', '..23133..', '..34343..'],
  mt: ['..3344...', '.3333445.', '23333344.', '23333334.', '11331133.', '11321133.', '2331333..', '.231333..', '.34343...'],
  s: ['.33445.', '3333344', '2113114', '2113113', '.23133.', '..343..'], st: ['.3344..', '333344.', '113114.', '113113.', '23133..', '.343...'],
  l: ['...33444...', '..3333445..', '.333333454.', '23333333444', '23333333344', '21113311143', '21113211133', '.233313333.', '..2331333..', '...23133...', '...343434..'] };
export const skullW = (s) => SK[s][0].length, skullH = (s) => SK[s].length;
export function skull(T, x, y, s = 'm', o = {}) { const g = SK[s], v = o.v ?? 0, R = o.R ?? BN; for (let j = 0; j < Math.min(g.length, o.rows ?? 99); j++) for (let i = 0; i < g[j].length; i++) { const ch = g[j][i]; if (ch === '.') continue; const n = +ch;
  T.px(x + i, y + j, n === 1 ? (o.hollow ?? R[1]) : at(R, n + 1 + v - (n === 5 && v < 0 ? 0 : 0))); } }
// a band of skulls packed side by side (sizes and turns varied, a 1 px plum gap, a dark packing behind), top at y; o.s 'm' | 's' | 'l'
export function skullBand(T, x0, x1, y, o = {}) { const s = o.s ?? 'm', sd = o.seed ?? 5, v = o.v ?? 0, w = skullW(s), h = skullH(s), per = o.period;
  const RR = o.R ?? BN; T.rect(x0, y, x1 - x0, h + 1, (x, yy) => (yy === y + h ? RR[0] : RR[1]));
  const len = per ?? (x1 - x0), n = Math.max(1, Math.round(len / (w + 1))), p = len / n;
  for (let i = 0; i < n; i++) { const xx = Math.round(x0 + i * p), k = hash(i, 3, sd), turn = k > 0.72 && SK[s + 't'], jy = hash(i, 4, sd) > 0.7 ? 1 : 0, sv = v + (hash(i, 5, sd) > 0.85 ? -1 : hash(i, 5, sd) < 0.12 ? 0.6 : 0);
    if (!per && xx + w > x1) break; skull(T, xx + (turn ? 1 : 0), y + jy, turn ? s + 't' : s, { v: sv, R: o.R }); } }
// a long bone seen side-on at any angle: a 2 px shaft between knobbed ends (3..4 px), lit along its upper side; rasterised on its own line
export function longBone(T, xa, ya, xb, yb, o = {}) { const v = o.v ?? 0, R = o.R ?? BN, len = Math.hypot(xb - xa, yb - ya), nx = -(yb - ya) / len, ny = (xb - xa) / len, up = ny > 0 ? -1 : 1, kn = o.knob ?? 2;
  const n = Math.ceil(len * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = xa + (xb - xa) * t, y = ya + (yb - ya) * t, e = Math.min(t * len, (1 - t) * len), hw = e < kn ? 1.6 : e < kn + 1.2 ? 1.1 : 0.8;
    for (let s = -hw; s <= hw + 0.01; s += 0.5) { const px = Math.round(x + nx * s), py = Math.round(y + ny * s), side = s * up; T.px(px, py, at(R, 4 + v + (side > 0.4 ? 1 : side < -0.6 ? -1 : 0) + (e < 1 && side > 0 ? 0.6 : 0))); } } }
// a stack of long bones laid side-on in rows (a plinth, a dado): each row th tall, bones of length bl with knobbed ends, joints staggered
export function boneStack(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? BN, th = o.th ?? 4, bl = o.bl ?? 16, sd = o.seed ?? 11, v = o.v ?? 0;
  T.clip((x, y) => x >= x0 && x < x1 && y >= y0 && y < y1, () => { T.rect(x0, y0, x1 - x0, y1 - y0, R[1]);
    for (let y = y1 - th, r = 0; y > y0 - th; y -= th, r++) { let x = x0 - Math.floor(hash(r, 1, sd) * bl); while (x < x1) { const l = bl - 3 + Math.floor(hash(x, r, sd) * 6);
      for (let i = 0; i < l; i++) { const e = Math.min(i, l - 1 - i), knob = e < 2; for (let j = 0; j < th - 1; j++) { if (!knob && (j === 0 || j === th - 2) && th > 3) { if (j === 0) T.px(x + i, y + j, R[1]); continue; } if (knob && e === 0 && (j === 0 || j === th - 2)) continue;
        T.px(x + i, y + j, at(R, 4 + v + (j <= (knob ? 0 : 1) ? 1 : 0) - (j === th - 2 ? 1 : 0) + (knob && e === 0 && i > 0 ? 0.5 : 0))); } } x += l + 1; } } }); }
// a vertebra garland: a swag of small bones from (xa, ya) to (xb, yb) sagging `sag`; each vertebra a 3 x 3 cluster with its spine, a 1 px gap; o.pend hangs a short bone
// tail at the low point (tapered to one tail, never a figure)
export function garland(T, xa, ya, xb, yb, sag, o = {}) { const v = (o.v ?? 0) + 0.6, len = Math.hypot(xb - xa, yb - ya), n = Math.max(2, Math.round(len / 4)); let low = null;
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(xa + (xb - xa) * t), y = Math.round(ya + (yb - ya) * t + sag * 4 * t * (1 - t)); T.rect(x - 1, y - 1, 3, 3, at(BN, 4 + v)); T.px(x + 1, y - 1, at(BN, 5 + v)); T.px(x - 1, y + 1, at(BN, 3 + v)); T.px(x, y - 2, at(BN, 4 + v)); if (!low || y > low[1]) low = [x, y]; }
  if (o.pend && low) { const [x, y] = low; longBone(T, x, y + 2, x, y + 2 + o.pend, { v, knob: 1.5 }); } }

// ---- TILES and SLABS of the loculi; the LOCULUS itself -----------------------------------------------------------------------------------------------------------
// tiles stood on edge across an opening (x0, y0, w, h): mortar joints, a lit top, one or two cracked or chipped; o.gone = indices of tiles broken out
function tiles(T, x0, y0, w, h, o = {}) { const n = Math.max(2, Math.round(w / (o.tw ?? 12))), sd = o.seed ?? 1, v = o.v ?? 0;
  for (let i = 0; i < n; i++) { const a = x0 + Math.round(i * w / n), b = x0 + Math.round((i + 1) * w / n) - 1; if (o.gone && o.gone.includes(i)) continue; const crack = hash(i, 2, sd) > 0.72, cx = a + 2 + Math.floor(hash(i, 3, sd) * Math.max(1, b - a - 4));
    const tv = hash(i, 4, sd) > 0.55 ? -0.6 : 0, ck = hash(i, 6, sd) > 0.5 ? 0.5 : -0.4;
    for (let y = y0; y < y0 + h; y++) for (let x = a; x < b; x++) { let t = 1.3 + v + tv; if (y === y0) t += 1.2; else if (x === b - 1) t += 0.6; if (x === a) t -= 0.7; if (y === y0 + h - 1) t -= 0.8;
      if (crack && x === cx + Math.round((y - y0) * ck) && y > y0 + 1 && y < y0 + h - 2) t = 0; T.px(x, y, at(TL, t)); }
    if (hash(i, 7, sd) > 0.55) { const my = y0 + 2 + Math.floor(hash(i, 8, sd) * (h - 4)); T.rect(b - 1, my, 2, 2, at(PL, 1 + v)); }
    T.vline(b, y0, y0 + h - 1, at(PL, 0.6 + v)); if (hash(i, 5, sd) > 0.7) { T.rect(b - 3, y0, 3, 2, Dp[0]); T.px(b - 2, y0 + 2, Dp[0]); } } }
// a marble slab with worn lettering (strokes, never legible) and an incised palm or dove-and-branch sign; o.broken knocks a corner off
function slab(T, x0, y0, w, h, o = {}) { const sd = o.seed ?? 1, v = o.v ?? 0;
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { let t = 2.6 + v; if (y === y0) t += 1; if (x === x0 + w - 1) t += 0.6; if (x === x0) t -= 0.6; if (y === y0 + h - 1) t -= 0.8; if (pn(x, y, 16, 8, sd) > 0.66) t -= 0.7; T.px(x, y, at(OS, t)); }
  const rows = h >= 12 ? 2 : 1; for (let r = 0; r < rows; r++) { const y = y0 + 3 + r * 5; let x = x0 + 4; while (x < x0 + w - 6) { const l = 2 + Math.floor(hash(x, y, sd) * 3); if (hash(x, y, sd + 1) > 0.3) for (let i = 0; i < l; i++) { T.px(x + i, y, at(OS, 1.4 + v)); if (i === 0 && hash(x, y, sd + 2) > 0.5) T.px(x + i, y + 1, at(OS, 1.4 + v)); } x += l + 2 + Math.floor(hash(x, y, sd + 3) * 2); } }
  if (o.sign && w > 20) { const sx = x0 + w - 7, sy = y0 + 2; T.vline(sx, sy, sy + h - 5, at(OS, 1.4 + v)); for (let k = 0; k < 3; k++) { T.px(sx - 1 - (k & 1), sy + 1 + k * 2, at(OS, 1.4 + v)); T.px(sx + 1 + (k & 1), sy + 1 + k * 2, at(OS, 1.4 + v)); } }
  if (o.broken) { const bx = x0 + w - 1, by = y0 + h - 1; for (let j = 0; j < 5; j++) for (let i = 0; i < 6 - j; i++) T.px(bx - i, by - j, Dp[0]); } }
// a LOCULUS cut in the tufa at (x, y), w x h: kind 'tiles' | 'slab' | 'open' | 'broken'; bones show dull in an open one
export function loculus(T, x, y, w, h, o = {}) { const kind = o.kind ?? 'tiles', sd = o.seed ?? (x * 7 + y), b = o.b ?? 3, v = o.v ?? 0;
  cut(T, rectHole(x, y, w, h, 1), x, y, x + w, y + h, { b, R: o.R ?? TU, fill: kind === 'open' || kind === 'broken' ? null : () => Dp[0] });
  if (kind === 'tiles') tiles(T, x + 1, y + 1, w - 2, h - 1, { seed: sd, v, tw: o.tw });
  else if (kind === 'slab') slab(T, x + 1, y + 1, w - 2, h - 1, { seed: sd, v: v + 0.5, sign: hash(sd, 1, 3) > 0.5, broken: o.broken ?? hash(sd, 2, 3) > 0.7 });
  else { const yb = y + h - 1; // the dead within: a low heap of long-bone ends, a dull skull now and then; a stub of the broken seal at one side
    const nb = 2 + Math.floor(hash(sd, 6, 1) * 2); for (let i = 0; i < nb; i++) { const bl = Math.min(w - 8, 12 + Math.floor(hash(i, 7, sd) * 8)), bx = x + 3 + Math.floor(hash(i, 8, sd) * Math.max(1, w - 6 - bl)), by = yb - 2 - (i === nb - 1 && nb > 2 ? 2 : 0) - (i % 2), tilt = hash(i, 9, sd) > 0.6 ? 1 : 0; longBone(T, bx, by, bx + bl, by - tilt, { v: v - 2 - (i % 2) * 0.5, knob: 1.5 }); }
    if (h >= 12 && hash(sd, 4, 1) > 0.4) skull(T, x + Math.floor(w * (0.55 + hash(sd, 5, 1) * 0.3)) - 3, yb - 7, 's', { v: v - 2 });
    if (kind === 'broken') tiles(T, x + 1, y + 1, Math.max(8, Math.round((w - 2) * 0.45)), h - 1, { seed: sd, v, tw: o.tw ?? 12, gone: [] }); } }
// tiers of loculi along a wall (x0..x1, from yTop down to yBot): each tier cut a little out of true, an adult's niche 36..56 long, a child's short and low, a
// double (bisomus) now and then, rock left uncut here and there; kinds by hash (fewer broken open up high, where the robbers' ladders did not reach)
export function loculi(T, x0, x1, yTop, yBot, o = {}) { const lh = o.h ?? 18, gap = o.gap ?? 5, sd = o.seed ?? 3, rows = Math.max(1, Math.floor((yBot - yTop + gap) / (lh + gap)));
  for (let r = 0; r < rows; r++) { const y = yTop + r * (lh + gap), op = (o.open ?? 0.22) * (0.5 + r / rows); let x = x0 + Math.floor(hash(r, 1, sd) * 10), i = 0;
    while (x < x1 - 16) { const k0 = hash(i, r, sd + 6), child = k0 < (o.child ?? 0.05) && !o.noChild, dbl = k0 > 0.94; let w = child ? 22 + Math.floor(hash(i, r, sd + 1) * 6) : (o.wmin ?? 40) + Math.floor(hash(i, r, sd + 1) * ((o.wmax ?? 60) - (o.wmin ?? 40))); if (dbl) w = Math.round(w * 1.4);
      if (x + w > x1) { if (x1 - x < 18) break; w = x1 - x; } const k = hash(i, r, sd + 2), kind = k < op ? 'open' : k < op + 0.12 ? 'broken' : k < 0.72 ? 'tiles' : 'slab', hh = child ? Math.max(9, lh - 6) : lh - (hash(i, r, sd + 4) > 0.75 ? 2 : 0);
      if (hash(i, r, sd + 7) > 0.08) loculus(T, x, y + (child ? lh - hh : 0), w, hh, { kind, seed: sd * 31 + r * 7 + i, b: o.b ?? 3, v: o.v ?? 0 });
      x += w + (o.sep ?? 6) + Math.floor(hash(i, r, sd + 5) * 8); i++; } } }

// ---- PLASTER and FRESCO --------------------------------------------------------------------------------------------------------------------------------------------
// a plaster coat over a box, flaking: where it holds, a lime field; where it has fallen, the tufa shows; the broken edge has a 1 px lit lip on its upper-right sides
// and a shadow on its lower-left; returns has(x, y) (where the plaster still holds) for the painter to lay pigment on
export function plaster(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 4, keep = o.keep ?? 0.3, b = o.b ?? 3, has = (x, y) => { if (x < x0 || x >= x1 || y < y0 || y >= y1) return false; const e = Math.min(x - x0, x1 - 1 - x, y - y0), dmp = Math.max(0, (y - (y1 - 26)) / 26);
  return (pn(x, y, 64, 32, sd) * 0.8 + pn(x, y, 4, 3, sd + 1) * 0.2) > keep + (e < 7 ? (7 - e) / 7 * 0.32 : 0) + 0.5 * dmp; };
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!has(x, y)) continue; let t = b + (pn(x, y, 8, 6, sd + 3) > 0.7 ? -0.6 : 0);
    if (!has(x + 1, y) || !has(x, y - 1)) t += 1; else if (!has(x - 1, y) || !has(x, y + 1)) t -= 1; T.px(x, y, at(o.R ?? PL, t)); }
  for (let y = y0; y < y1 + 1; y++) for (let x = x0 - 1; x < x1; x++) { if (has(x, y)) continue; if (has(x + 1, y - 1) && has(x, y - 1)) { const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, -1)); } }
  return has; }
// a vine scroll painted on plaster: a sinuous stem along y with leaves in 3 px clusters and small grape bunches (faded pigments), only where has(x, y)
export function vine(T, x0, x1, y, amp, has, o = {}) { const sd = o.seed ?? 2, f = o.fade ?? 0, put = (x, yy, c) => { if (has(x, yy)) T.px(x, yy, c); };
  for (let x = x0; x < x1; x++) { const yy = Math.round(y + amp * Math.sin((x - x0) / (o.per ?? 14) * Math.PI)); put(x, yy, at(Rb, 2 - f)); put(x, yy + 1, at(Rb, 1 - f));
    if ((x - x0) % 7 === 3) { const s = Math.sin((x - x0) / (o.per ?? 14) * Math.PI) > 0 ? -1 : 1, lx = x + 1, ly = yy + s * 2; for (const [i, j, t] of [[0, 0, 3], [1, 0, 3], [2, 0, 2], [0, s, 2], [1, s, 2], [1, 2 * s, 1], [-1, s, 1]]) put(lx + i, ly + j, at(Rb, t - f)); }
    if ((x - x0) % 21 === 10 && hash(x, 2, sd) > 0.3) { for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [-1, 1]]) put(x + i, yy + 3 + j, at(Cp, (i + j) % 2 ? 1 : 2 - f)); } } }
// a dove painted side-on (8 x 6), facing left or right, an olive sprig in its beak; pale but faded, on plaster
export function dove(T, x, y, dir = 1, has = () => true, o = {}) { const g = ['...33...', '..3443..', '1344444.', '.2344432', '..22233.', '...2.2..'], f = o.fade ?? 0;
  for (let j = 0; j < g.length; j++) for (let i = 0; i < 8; i++) { const ch = g[j][i]; if (ch === '.') continue; const xx = dir > 0 ? x + i : x + 7 - i; if (!has(xx, y + j)) continue; T.px(xx, y + j, ch === '1' ? Rb[1] : at(PL, +ch - f)); }
  const bx = dir > 0 ? x - 1 : x + 8; if (has(bx, y + 2)) { T.px(bx, y + 2, Rb[2]); T.px(bx - dir, y + 3, Rb[3]); } }
// a painted frame line on plaster (red ochre faded), only where the plaster holds
export function frameLine(T, x0, y0, x1, y1, has, c = Cp[2]) { for (let x = x0; x <= x1; x++) for (const y of [y0, y1]) if (has(x, y)) T.px(x, y, c); for (let y = y0; y <= y1; y++) for (const x of [x0, x1]) if (has(x, y)) T.px(x, y, c); }
// pilgrims' graffiti scratched through to the pale coat: short strokes in 2..5 px runs (names never legible), small crosses and a chi-rho now and then
export function graffiti(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 7, n = o.n ?? Math.round((x1 - x0) * (y1 - y0) / 140), R = o.R ?? PL, b = o.b ?? 3;
  for (let i = 0; i < n; i++) { const x = x0 + Math.floor(hash(i, 1, sd) * (x1 - x0 - 6)), y = y0 + Math.floor(hash(i, 2, sd) * (y1 - y0 - 6)), k = hash(i, 3, sd);
    if (k < 0.16) { T.vline(x + 2, y, y + 5, at(R, b)); T.hline(x, x + 4, y + 2, at(R, b)); }
    else { const l = 3 + Math.floor(hash(i, 4, sd) * 9); for (let j = 0; j < l; j++) { if (hash(i, j, sd + 5) > 0.82) continue; T.px(x + j, y + (hash(i, j, sd + 6) > 0.7 ? 1 : 0), at(R, b)); if (hash(i, j, sd + 7) > 0.6) T.px(x + j, y - 1, at(R, b - 0.6)); } } } }

// ---- LIGHT: the lamp niche and its soot, the lucernarium shaft ------------------------------------------------------------------------------------------------------
// a soot lick: smoke stain darkening what is there above (cx, yBase), widest at its foot, rising in 2 px streaks of uneven length
export function soot(T, cx, yBase, w, h, sd = 1) { for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { const u = Math.abs(x + 0.5 - cx) / (w / 2), k = hash((x - Math.floor(cx)) >> 1, 1, sd), len = h * Math.pow(1 - u, 0.7) * (0.35 + 0.65 * k) * (u > 0.6 ? 0.5 : 1);
  for (let y = yBase; y > yBase - len; y--) { const c = T.get(x, y), q = (yBase - y) / Math.max(1, len); if (!(c >>> 24)) continue; if (q > 0.7 && hash(x, y >> 1, sd + 2) > 0.5) continue; T.px(x, y, lit(c, q < 0.4 && u < 0.5 ? -2 : -1)); } } }
// a small arched lamp niche (w x h) cut in the rock, sooted above; o.lamp puts a clay lamp on its sill, o.lit its flame (a flame core for bgobj via T.flames)
export function lampNiche(T, cx, yb, o = {}) { const w = o.w ?? 8, h = o.h ?? 10, hw = w / 2, b = o.b ?? 3;
  soot(T, cx, yb - h + 2, w + 6, (o.sh ?? 16), cx);
  cut(T, archHole(cx, yb - h + hw, hw, yb), Math.floor(cx - hw - 1), yb - h - 1, Math.ceil(cx + hw + 1), yb, { b, R: o.R ?? TU, reveal: 1, soft: 1, fill: (x, y, e) => e === 'sill' ? at(TU, b - 1) : (y < yb - h + 3 ? SO[0] : Dp[0]) });
  if (o.lamp !== false) lamp(T, Math.round(cx), yb - 1, o); }
// a clay oil lamp side-on: a flat body with a nozzle to the right and a ring handle to the left; the flame only at the wick (2 px), dim
export function lamp(T, x, yb, o = {}) { T.rect(x - 3, yb - 2, 6, 2, Bt[2]); T.rect(x - 2, yb - 3, 4, 1, Bt[3]); T.px(x + 1, yb - 3, Bt[4]); T.rect(x + 3, yb - 2, 2, 1, Bt[3]); T.px(x - 4, yb - 3, Bt[1]); T.px(x - 4, yb - 2, Bt[1]); T.hline(x - 3, x + 2, yb - 1, Bt[1]);
  if (o.lit !== false) { const f = o.dim ? [Fl[0], Fl[1]] : [Fl[1], Fl[2]]; T.px(x + 4, yb - 3, f[1]); T.px(x + 4, yb - 4, f[0]); if (!o.dim) T.px(x + 4, yb - 5, Fl[0]); T.flames.push([x + 4, yb - 4]); } }
// the moon's SHAFT from a lucernarium: from its mouth (xm, ym) a few THIN RAYS (1..2 px) and a sparse haze between them fall toward the lower left (the moon is upper
// right), cold; each lifts what is there one step toward the cool greys (two at the core near the mouth), thinning as it falls (the dust takes it); 2 px dust motes
export function shaft(T, xm, ym, yEnd, w, o = {}) { const sl = o.slant ?? 0.22, k0 = o.k ?? 1, cache = new Map(), sd = o.seed ?? 3, len = Math.max(1, yEnd - ym);
  const lift = (c, n) => { const key = c * 4 + n; let r = cache.get(key); if (r !== undefined) return r; const l = L(c), tl = Math.min(100, l + 11 * n + 3); let best = 1e9; r = c; for (const q of COLD) { const d = Math.abs(L(q) - tl) * 3 + Math.abs(((q >> 16) & 255) - (q & 255) - 12) * 0.8; if (d < best) { best = d; r = q; } } cache.set(key, r); return r; };
  // TWO HARD BANDS: a narrow core (two steps up) inside the beam (one step up), both slanting down-left from the mouth; dither only along the bands' edges and where
  // the core runs out (two thirds down) and the beam dies on the floor
  for (let y = ym; y < yEnd; y++) { const q = (y - ym) / len, cx = xm - (y - ym) * sl, hw = w / 2 * (1 + q * 0.3), cw = hw * 0.42, coreEnd = 0.62, fade = q > 0.8 ? (q - 0.8) / 0.2 : 0;
    for (let x = Math.floor(cx - hw - 1); x <= cx + hw + 1; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const dx = x + 0.5 - cx, d = Math.abs(dx - hw * 0.12); let n = d < cw && q < coreEnd && k0 >= 0.6 ? 2 : Math.abs(dx) < hw ? 1 : 0;
      if (n === 2 && d > cw - 1 && bayer(x, y) > 0.5) n = 1; if (n === 2 && q > coreEnd - 0.12 && bayer(x, y) < (q - coreEnd + 0.12) / 0.12) n = 1;
      if (n === 1 && Math.abs(dx) > hw - 1.5 && bayer(x, y) > 0.5) n = 0; if (n && fade && bayer(x + 1, y) < fade) n--; if (n > 0) T.px(x, y, lift(c, n)); } }
  // dust in the beam: 2 px clusters, never single pixels
  for (let i = 0; i < (o.motes ?? 7); i++) { const y = ym + 6 + Math.floor(hash(i, 1, sd) * len * 0.75), q = (y - ym) / len, xx = Math.round(xm - (y - ym) * sl + (hash(i, 2, sd) - 0.5) * w * (1 + q * 0.3) * 0.7), two = hash(i, 3, sd) > 0.5;
    for (const [i2, j2] of two ? [[0, 0], [1, 0]] : [[0, 0], [0, 1]]) { const c = T.get(xx + i2, y + j2); if (c >>> 24) T.px(xx + i2, y + j2, lift(c, 2)); } } }
const COLD = [Dp[1], Dp[2], Dp[3], Dp[4], Dp[5], St[2], St[3], St[4], Mi[0], Mi[1], Mb[1], Mb[2], Mb[3], Mb[4], Fb[0], Fb[1], Lm[0], Hl[3]];
// the lucernarium's MOUTH in a vault (cx, y): a square shaft cut up through the rock, its far walls catching the moon, a grate of iron bars across it
export function lucMouth(T, cx, yTop, yb, w, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w;
  for (let y = yTop; y < yb; y++) for (let x = x0; x < x1; x++) { const q = (y - yTop) / (yb - yTop), e = (x - x0) / w; T.px(x, y, q < 0.3 ? (e > 0.55 ? Mb[4] : Mb[3]) : q < 0.6 ? (e > 0.6 ? Mb[3] : Mb[2]) : (e < 0.3 ? Dp[2] : Mb[1])); }
  for (let x = x0; x < x1; x++) { T.px(x, yb, Dp[0]); } for (let y = yTop; y <= yb; y++) { T.px(x0 - 1, y, at(TU, 2)); T.px(x1, y, at(TU, 4)); }
  if (o.grate !== false) { for (let x = x0 + 2; x < x1 - 1; x += 4) T.vline(x, yTop + 2, yb - 1, Ir[1]); T.hline(x0, x1 - 1, Math.round(yTop + (yb - yTop) * 0.45), Ir[2]); } }

// ---- WATER, level: a sheen row under the lip, broken reflections of what stands over it, dark body ---------------------------------------------------------------------
export function water(T, x0, x1, yw, yb, o = {}) { const sd = o.seed ?? 5; for (let y = yw; y < yb; y++) for (let x = x0; x < x1; x++) { const d = y - yw; let c;
  if (d === 0) c = pn(x, 0, 16, 1, sd) > 0.45 ? Po[3] : Wt[2]; else if (d < 3 && pn(x, d, 8, 1, sd + 1) > 0.62) c = Po[2]; else { const refl = T.get(x, yw - 1 - d * 2), rl = refl >>> 24 ? L(refl) : 0; c = rl > 60 && pn(x, y, 8, 2, sd + 2) > 0.5 ? Po[1] : d < 6 ? Wt[1] : Wt[0]; }
  T.px(x, y, c); } }

// ---- SHORING: square timber posts, a cap beam, knee braces, wedges (grain along the length) ------------------------------------------------------------------------
export function post(T, x, y0, yb, w = 6, o = {}) { const v = o.v ?? 0; for (let y = y0; y < yb; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(Wd, 2 + v + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + (i === 2 && hash(x, y >> 3, 3) > 0.6 ? -0.7 : 0) + (y < y0 + 1 ? 1 : 0)));
  if (o.split) T.vline(x + 2, y0 + 8, y0 + 20, Wd[0]); }
export function beam(T, x0, x1, y, h = 6, o = {}) { const v = o.v ?? 0; for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) T.px(x, y + j, at(Wd, 2 + v + (j === 0 ? 1.2 : j === h - 1 ? -1 : 0) + (j === 2 && pn(x, y, 8, 1, 4) > 0.7 ? -0.7 : 0)));
  for (const x of [x0, x1 - 1]) for (let j = 0; j < h; j++) T.px(x, y + j, at(Wd, 1 + v)); }
export function brace(T, xa, ya, xb, yb, w = 3, v = 0) { T.seg(xa, ya, xb, yb, w, (x, y, t) => at(Wd, 2 + v + (hash(x, y, 2) > 0.75 ? -0.6 : 0))); T.seg(xa + 1, ya - 1, xb + 1, yb - 1, 1, at(Wd, 3 + v)); }

// ---- RUBBLE: a heap of fallen tufa blocks (cells with lit upper-right faces and dark joints) under a mound profile ----------------------------------------------------
export function rubble(T, cx, yb, w, h, o = {}) { const sd = o.seed ?? 9, cs = o.cs ?? 7, b = o.b ?? 3, R = o.R ?? TU;
  const top = (x) => { const u = (x + 0.5 - cx) / (w / 2); return Math.abs(u) >= 1 ? 1e9 : yb - Math.round(h * Math.pow(1 - u * u, 0.7) * (0.85 + 0.25 * pn(x, 0, 8, 1, sd))); };
  for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { const t = top(x); for (let y = t; y < yb; y++) { const gx = Math.floor(x / cs), gy = Math.floor(y / cs); let best = 1e9, sec = 1e9, bc = null;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const ax = gx + i, ay = gy + j, px = (ax + hx(ax * cs, ay, sd)) * cs, py = (ay + hx(ax * cs, ay, sd + 1)) * cs, dd = (x - px) ** 2 + (y - py) ** 2 * 1.4; if (dd < best) { sec = best; best = dd; bc = [px, py, ax, ay]; } else if (dd < sec) sec = dd; }
    const edge = Math.sqrt(sec) - Math.sqrt(best); let v = b + (hx(bc[2] * cs, bc[3], sd + 2) > 0.6 ? 0.6 : 0) - (y - t > h * 0.6 ? 0.8 : 0); if (edge < 1.1) v = b - 2; else if (y - bc[1] < -cs * 0.2 || x - bc[0] > cs * 0.25) v += 1; if (y === t) v = Math.max(v, b + 1);
    T.px(x, y, at(R, v)); } } }

// ---- A FALL OF CUT BLOCKS: the vault's squared tufa lying where it fell, on a heap at the ANGLE OF REPOSE (straight flanks, a narrow crest): SCREE of 2..4 px chips in
// a darker matrix with voids between, and on it BLOCKS 16..24 long and 8..14 tall, tumbled in rows (each tilted a little, lit top and right faces, the pick's marks on
// some faces, a dark void under each overhang); the nearer rows at the foot are laid last. o.R the ramp, o.b the face index, o.crest the crest's share of the width
export function blockHeap(T, cx, yb, w, h, o = {}) { const sd = o.seed ?? 9, R = o.R ?? TU, b = o.b ?? 3, hw = w / 2, crest = hw * (o.crest ?? 0.14), M = (x, y) => !o.mask || o.mask(x, y), skew = o.skew ?? (hash(sd, 1, 3) - 0.5) * 0.3;
  // the profile: straight flanks at the angle of repose from a narrow crest, a fan of scree spreading at the toe, a lump where a big block lies under the surface
  const top = (x) => { const u = (x + 0.5 - cx) / hw - skew, a = Math.abs(u) * hw; if (a >= hw * 1.12) return 1e9; let y = h * Math.max(0, (hw - a) / (hw - crest)); if (a > hw * 0.86) y = Math.max(y, 3 * (1.12 - a / hw) / 0.26); y = Math.min(h, y);
    y += 5 * Math.max(0, 1 - Math.abs(u - 0.35) * 5) + 3 * (pn(x, 0, 16, 1, sd) - 0.5); return yb - Math.max(1, Math.round(y)); };
  const x0 = Math.floor(cx - hw * 1.2), x1 = Math.ceil(cx + hw * 1.2);
  for (let x = x0; x < x1; x++) { const t0 = top(x); for (let y = t0; y < yb; y++) { if (!M(x, y)) continue; const cy = Math.floor(y / 3), sh = Math.floor(hx(cy * 7, 1, sd) * 4), cxx = Math.floor((x + sh) / 4), k = hx(cxx * 4, cy, sd + 1), cw = 2 + Math.floor(hx(cxx * 4, cy, sd + 2) * 2), ix = x + sh - cxx * 4, iy = y - cy * 3;
      let t = b - 1.4 + (pn(x, y, 16, 8, sd + 3) > 0.6 ? 0.4 : 0); if (k > 0.38 && ix < cw && iy < 2) t = b - 0.4 + (iy === 0 ? 0.8 : 0) + (ix === cw - 1 ? 0.4 : 0) + (k > 0.85 ? 0.6 : 0); else if (k < 0.14 && iy < 2) t = 0;
      if (y === t0) t = Math.max(t, b + 0.2); T.px(x, y, at(R, t - (y > yb - 3 ? 0.6 : 0))); } }
  // the BLOCKS, dropped at random and kept where they rest on the heap without crowding: the higher drawn first, the lower (nearer) over them; on the flanks they lie
  // tilted down the slope
  const occ = new Set(), placed = []; for (let i = 0; i < (o.n ?? Math.round(w * h / 260)); i++) { const bw = 15 + Math.floor(hash(i, 1, sd + 4) * 10), bh = 8 + Math.floor(hash(i, 2, sd + 4) * 6), bx = Math.round(cx - hw + hash(i, 3, sd + 4) * (w - bw));
      const t0 = Math.min(top(bx + 2), top(bx + bw - 3)), by = t0 - Math.floor(bh * 0.35) + Math.floor(Math.pow(hash(i, 4, sd + 4), 1.6) * Math.max(0, yb - t0 - bh)); if (by + bh > yb + 1) continue;
      const u = (bx + bw / 2 - cx) / hw - skew, slope = Math.abs(u) > 0.15 ? Math.sign(u) * Math.min(5, bw * 0.55 * (h / (hw - crest))) : 0, tilt = Math.round(slope * 0.6 + (hash(i, 5, sd + 4) - 0.5) * 4);
      let clash = 0; for (let k = 0; k < bw; k += 3) for (let j = 0; j < bh; j += 3) if (occ.has((bx + k >> 2) + ',' + (by + j >> 2))) clash++; if (clash > 2) continue;
      for (let k = 0; k < bw; k += 3) for (let j = 0; j < bh; j += 3) occ.add((bx + k >> 2) + ',' + (by + j >> 2)); placed.push([bx, by, bw, bh, tilt, i]); }
  placed.sort((p, q) => p[1] - q[1]);
  for (const [bx, by, bw, bh, tilt, i] of placed) { const sv = (hash(i, 6, sd) - 0.5) * 1.2, marks = hash(i, 7, sd) > 0.45, chip = hash(i, 8, sd) > 0.7;
    for (let k = 0; k < bw; k++) { const ty = by + Math.round(tilt * k / bw); for (let j = 0; j < bh; j++) { if ((k === 0 || k === bw - 1) && (j === 0 || j === bh - 1)) continue; if (chip && k > bw - 5 && j < 4 - (bw - 1 - k)) continue; const X = bx + k, Y = ty + j; if (!M(X, Y)) continue;
        let t = b + sv; if (j === 0) t += 1.4; else if (j === 1) t += 0.6; else if (k >= bw - 2) t += 0.6; else if (k === 0) t -= 0.8; if (j === bh - 1) t -= 1.2;
        if (marks && j > 1 && j < bh - 2 && k > 1 && k < bw - 3) { const q = (k + j + Math.floor(hash(i, 9, sd) * 5)) % 6; if (q === 0) t -= 0.9; else if (q === 1) t += 0.4; }
        T.px(X, Y, at(R, t)); } const vy = ty + bh; if (vy < yb && hash(k >> 2, i, sd + 11) > 0.3 && M(bx + k, vy)) { T.px(bx + k, vy, Dp[0]); if (vy + 1 < yb && hash(k >> 2, i, sd + 12) > 0.55) T.px(bx + k, vy + 1, Dp[0]); } } }
  return top; }
// a NEEDLE BEAM carrying a broken edge of the vault: a heavy timber laid under the edge (its end bearing on the rock just short of the break, packed with folding wedges),
// held up by RAKING SHORES running down and back to SOLE PLATES on the floor, each shore's foot cleated and wedged; dir 1 = the break is to the right of the beam
export function needleShore(T, xBreak, yb, yFloor, len, o = {}) { const dir = o.dir ?? 1, hgt = o.h ?? 7, xa = xBreak - dir * len, x0 = Math.min(xa, xBreak - dir * 3), x1 = Math.max(xa, xBreak - dir * 3);
  // folding wedges driven between the beam and the rock over it
  for (let k = 0; k < 3; k++) { const wx = x0 + 4 + k * Math.round((x1 - x0 - 16) / 2); for (let i = 0; i < 9; i++) { T.px(wx + i, yb - 2, at(Wd, 3 - (i === 8 ? 1 : 0))); T.px(wx + i + 2, yb - 1, at(Wd, 2 + (i === 0 ? -1 : 0))); } T.px(wx, yb - 3, at(Wd, 2)); }
  beam(T, x0, x1, yb, hgt); for (let j = 0; j < hgt; j++) T.px(dir > 0 ? x1 - 1 : x0, yb + j, at(Wd, 3.4));
  for (const [f, foot] of o.shores ?? [[0.86, 0.55], [0.22, 0.95]]) { const sx = Math.round(xBreak - dir * len * (1 - f)), fx = Math.round(sx - dir * (yFloor - yb) * foot), w = o.w ?? 6;
    brace(T, fx, yFloor - 4, sx, yb + hgt + 1, w); for (let j = 0; j < 5; j++) for (let i = -4; i <= 4; i++) T.px(sx + i, yb + hgt + j, at(Wd, 2 + (j === 0 ? 1 : 0) - (Math.abs(i) === 4 ? 1 : 0)));
    const p0 = Math.min(fx, fx - dir * 4) - 10, p1 = Math.max(fx, fx - dir * 4) + 12; for (let x = p0; x < p1; x++) for (let y = yFloor - 3; y < yFloor; y++) T.px(x, y, at(Wd, 2 + (y === yFloor - 3 ? 1.2 : 0) - (x === p0 ? 1 : 0) + (x === p1 - 1 ? 0.6 : 0)));
    const cx = fx + dir * 5; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) T.px(cx + (dir > 0 ? i : -i), yFloor - 7 + j, at(Wd, 2.6 - (i === 3 ? 1 : 0)));
    for (let j = 0; j < 3; j++) for (let i = 0; i <= j; i++) T.px(fx - dir * (5 + i), yFloor - 6 + j, at(Wd, 3.4 - (i === j ? 0.8 : 0))); } }

// ---- ARCHITECTURE cut in the rock ---------------------------------------------------------------------------------------------------------------------------------
// a gallery mouth: a tall rock-cut opening (round, segmental or flat-headed) w x h; its depth shows: o.deep(T, ...) paints the far wall inside (dimmer), else darkness
export function mouth(T, cx, yb, w, h, o = {}) { const hw = w / 2, kind = o.kind ?? 'round', ys = kind === 'round' ? yb - h + hw : kind === 'segment' ? yb - h + Math.round(hw * 0.62) : yb - h, b = o.b ?? 3;
  const inside = archHole(cx, ys, hw, yb, kind === 'flat' ? 'square' : kind), x0 = Math.floor(cx - hw), x1 = Math.ceil(cx + hw);
  if (o.deep) { const B = new Cv(x1 - x0, h + 2); o.deep(B, x1 - x0, h + 2); cut(T, inside, x0, yb - h - 1, x1, yb, { b, fill: (x, y, e) => { const c = B.get(x - x0, y - (yb - h - 1)); return e === 'soffit' ? Dp[0] : e === 'reveal' ? at(TU, b - 2) : (c >>> 24 ? c : Dp[0]); } }); }
  else cut(T, inside, x0, yb - h - 1, x1, yb, { b });
  return { x0, x1, ys }; }
// a kantharos (the two-handled cup the vine grows from) painted in ochre, foot at (cx, yb)
export function kantharos(T, cx, yb, has = () => true) { const g = ['3.33333.3', '3.32223.3', '.3.322.3.', '...323...', '....3....', '...333...'];
  for (let j = 0; j < g.length; j++) for (let i = 0; i < 9; i++) { const ch = g[j][i]; if (ch === '.') continue; const x = cx - 4 + i, y = yb - g.length + j; if (has(x, y)) T.px(x, y, at(Rb, +ch - (i < 4 ? 0.6 : 0))); } }
// an ARCOSOLIUM: an arched tomb niche cut over a rock-cut chest (the trough), closed by a lit mensa slab; THREE choices make each one its own:
//   o.arch  'round' (a semicircle) | 'segment' (a low segmental arch, wider than tall)
//   o.lun   the lunette: 'doves' (kantharos, two doves, a vine) | 'orant' (a veiled woman praying, hands raised, two trees) | 'shepherd' (the Good Shepherd with the lamb
//           on his shoulders, a sheep at either foot) | 'peacocks' (two peacocks at a globe) | 'daniel' (Daniel praying between two lions) | 'lost' (the plaster gone but a
//           band of the frame and the red sinopia under-drawing) | 'smashed' (the back wall broken through into the tomb behind: bones and a skull in the hole)
//   o.chest the trough's front: 'strigil' (a marble front of S-fluted strigils, each flute a 3 px band, either side of a tabula) | 'tabula' (a marble slab with a
//           tabula ansata, worn letters and a chi-rho) | 'painted' (the rock front plastered and painted as false marble in red frames)
// defaults come from the seed, so any two arcosolia differ. Returns the lunette's has(x, y) and the arch's crown.
export function arcosolium(T, cx, yb, w, h, o = {}) { const hw = w / 2, chH = o.chest ?? 26, yc = yb - chH, sd = o.seed ?? 5, b = o.b ?? 3, v = o.v ?? 0, R = o.R ?? TU;
  const LUN = ['doves', 'orant', 'shepherd', 'peacocks', 'lost', 'smashed'], CH = ['strigil', 'tabula', 'painted'];
  const arch = o.arch ?? (hash(sd, 1, 41) > 0.5 ? 'segment' : 'round'), lun = o.lun ?? LUN[Math.floor(hash(sd, 2, 41) * LUN.length)], front = o.front ?? CH[Math.floor(hash(sd, 3, 41) * CH.length)];
  const rise = arch === 'round' ? hw : Math.round(hw * 0.3), ys = yb - h + rise, yTop = yb - h, Rc = arch === 'round' ? hw : (hw * hw + rise * rise) / (2 * rise), cyc = yTop + Rc;
  const hole = (x, y) => { const dx = Math.abs(x + 0.5 - cx); if (dx > hw || y >= yc || y < yTop) return false; if (y >= ys) return true; return dx * dx + (cyc - y - 0.5) ** 2 <= Rc * Rc; };
  // the incised archivolt: a 2 px groove 3 px outside the arch (dark, its upper lip lit on the right half)
  for (let a = 0; a <= 180; a += 0.5) { const ar = a * Math.PI / 180, r = Rc + 3, x = Math.round(cx + Math.cos(ar) * r), y = Math.round(cyc - Math.sin(ar) * r); if (y > ys + 0.5) continue; const c = T.get(x, y); if (c >>> 24) { T.px(x, y, lit(c, -1)); const c2 = T.get(x + 1, y - 1); if (a < 90 && c2 >>> 24) T.px(x + 1, y - 1, lit(c2, 1)); } }
  cut(T, hole, Math.floor(cx - hw), yTop - 1, Math.ceil(cx + hw), yc, { b, R, fill: (x, y, e) => { const d = Math.hypot(x + 0.5 - cx, Math.max(0, cyc - y)); return e === 'soffit' || (y < ys && d > Rc - 4) ? at(R, b - 2) : e === 'reveal' ? at(R, b - 1) : e === 'sill' ? at(R, b + 1) : at(R, b - 2 + (pn(x, y, 8, 8, sd) > 0.6 ? 1 : 0)); } });
  const fy0 = yTop + 3, fy1 = yc - 2, inL = (x, y) => hole(x, y) && hole(x - 3, y) && hole(x + 3, y) && hole(x, y - 3) && y < fy1;
  const flake = o.flake ?? 0.2, has = (x, y) => inL(x, y) && (pn(x, y, 32, 20, sd + 2) * 0.82 + pn(x, y, 4, 3, sd + 3) * 0.18) > flake + Math.max(0, (y - (yc - 7)) / 8) + (lun === 'lost' ? 0.42 : 0) - (lun !== 'lost' && Math.abs(x + 0.5 - cx) < hw * 0.62 && y > yc - 34 ? 0.14 : 0);
  if (lun === 'smashed') { // the back wall broken through: a ragged hole into the tomb behind, a step deeper; the dead inside; the plaster left only round its rim
    const hx0 = cx + (hash(sd, 5, 41) - 0.5) * hw * 0.4, hy0 = (ys + fy1) / 2 + 2, hr = hw * 0.62, inH = (x, y) => { const a = Math.atan2(y + 0.5 - hy0, x + 0.5 - hx0), rr = hr * (0.74 + 0.3 * hash(Math.round((a + 4) * 3), 1, sd)) * (y > hy0 ? 1.4 : 0.8); return Math.hypot(x + 0.5 - hx0, (y + 0.5 - hy0) * 1.2) < rr && inL(x, y); };
    for (let y = fy0; y < fy1; y++) for (let x = Math.floor(cx - hw); x < cx + hw; x++) if (has(x, y) && !inH(x, y)) T.px(x, y, at(PL, 1.7 + v + (!has(x, y - 1) || !has(x + 1, y) ? 1 : 0) - (!has(x, y + 1) || !has(x - 1, y) ? 0.8 : 0)));
    cut(T, inH, Math.floor(cx - hw), fy0, Math.ceil(cx + hw), fy1 + 1, { b: b - 1, R, fill: (x, y, e) => e === 'soffit' ? Dp[0] : e === 'reveal' ? at(R, b - 2) : y > fy1 - 3 ? at(R, 1) : Dp[0] });
    for (let i = 0; i < 4; i++) { const by = fy1 - 2 - i * 2, bx = Math.round(hx0 - hr * 0.6 + hash(i, 6, sd) * 6); if (inH(bx, by) && inH(bx + 12, by)) longBone(T, bx, by, bx + 12 + Math.floor(hash(i, 7, sd) * 6), by - Math.floor(hash(i, 8, sd) * 3), { v: v - 2.2 + (i % 2) * 0.4, knob: 1.5 }); }
    if (inH(Math.round(hx0) + 2, fy1 - 10)) skull(T, Math.round(hx0) - 2, fy1 - 12, 's', { v: v - 1.6 });
    for (let i = 0; i < 6; i++) { const x = Math.round(cx - hw + 6 + hash(i, 9, sd) * (w - 14)), y = yc - 1; T.rect(x, y - 1, 2 + (i & 1), 2, at(R, b - (i % 3 === 0 ? 1 : 0))); T.px(x + 1, y - 1, at(R, b + 1)); } }
  else { for (let y = fy0; y < fy1; y++) for (let x = Math.floor(cx - hw); x < cx + hw; x++) if (has(x, y)) T.px(x, y, at(PL, 1.7 + v + (y === fy0 || !has(x, y - 1) || !has(x + 1, y) ? 1 : 0) - (!has(x, y + 1) || !has(x - 1, y) ? 0.8 : 0)));
    // the painted border band following the arch (red ochre), where the plaster holds
    for (let a = 2; a <= 178; a += 0.6) { const ar = a * Math.PI / 180, r = Rc - 5, x = Math.round(cx + Math.cos(ar) * r), y = Math.round(cyc - Math.sin(ar) * r); if (y < fy1 && has(x, y)) T.px(x, y, lun === 'lost' ? Cp[1] : Rb[1]); }
    const gy = fy1 - 5, room = gy - fy0;
    if (lun === 'doves') { const rv = Rc - 9, arc = (t) => { const ar = (160 - t * 140) * Math.PI / 180; return [cx + Math.cos(ar) * rv, cyc + 2 - Math.sin(ar) * rv]; };
      if (hw >= 26) { bigKantharos(T, Math.round(cx), gy - 1, has); bigDove(T, Math.round(cx - 27), gy - 11, 1, has); bigDove(T, Math.round(cx + 13), gy - 11, -1, has); } else { kantharos(T, Math.round(cx), gy, has); dove(T, Math.round(cx - 15), gy - 7, 1, has); dove(T, Math.round(cx + 7), gy - 7, -1, has); }
      if (room > 26) pathVine(T, arc, has, { seed: sd, n: 220 }); }
    else if (lun === 'orant') { figure(T, ORANT, Math.round(cx), gy, 1, has); for (const s of [-1, 1]) tree(T, Math.round(cx + s * hw * 0.62), gy, Math.min(16, room - 6), has, sd + s); }
    else if (lun === 'daniel') { figure(T, ORANT, Math.round(cx), gy, 1, has, { nude: true }); sprite(T, LION, Math.round(cx - 11 - LION[0].length), gy - LION.length + 1, 1, has); sprite(T, LION, Math.round(cx + 11), gy - LION.length + 1, -1, has); }
    else if (lun === 'shepherd') { figure(T, SHEPHERD, Math.round(cx), gy, 1, has); sprite(T, SHEEP, Math.round(cx - 22), gy - SHEEP.length + 1, 1, has); sprite(T, SHEEP, Math.round(cx + 13), gy - SHEEP.length + 1, -1, has);
      if (hw > 30) for (const s of [-1, 1]) tree(T, Math.round(cx + s * hw * 0.72), gy, Math.min(14, room - 8), has, sd + 3 * s); }
    else if (lun === 'peacocks') { const gx = Math.round(cx); for (let j = 0; j < 6; j++) for (let i = -3; i <= 3; i++) { if ((j === 0 || j === 5) && Math.abs(i) === 3) continue; if (has(gx + i, gy - 6 + j)) T.px(gx + i, gy - 6 + j, at(Vg, i > 0 && j < 3 ? 2 : j === 5 ? 0 : 1)); } if (has(gx, gy - 7)) T.px(gx, gy - 7, Rb[2]);
      sprite(T, PEACOCK, gx - 4 - PEACOCK[0].length, gy - PEACOCK.length + 1, 1, has); sprite(T, PEACOCK, gx + 5, gy - PEACOCK.length + 1, -1, has);
      for (let x = Math.floor(cx - hw); x < cx + hw; x++) if (has(x, gy + 1) && (x & 3) !== 1) T.px(x, gy + 1, Vg[0]); }
    else if (lun === 'lost') { // the sinopia: the painter's red under-drawing left on the rock where the plaster is gone: a figure's outline and a garland, in broken runs
      for (let t = 0; t <= 1; t += 0.01) { const x = Math.round(cx - hw * 0.5 + t * hw), y = Math.round(fy0 + room * 0.3 - Math.sin(t * Math.PI) * room * 0.18); if (inL(x, y) && !has(x, y) && pn(t * 64, 0, 8, 1, sd) > 0.5) T.px(x, y, Cp[1]); }
      for (const s of [-1, 1]) for (let y = gy - Math.round(room * 0.42); y < gy - 2; y++) { const q = (y - gy + room * 0.42) / (room * 0.42), x = Math.round(cx + s * (3 + q * 5)); if (inL(x, y) && !has(x, y) && hash(y >> 2, 3 + s, sd) > 0.3) T.px(x, y, Cp[1]); } } }
  // the mensa: the slab closing the trough, its front edge lit, a step proud of the rock
  for (let x = Math.round(cx - hw) - 1; x < cx + hw + 1; x++) { T.px(x, yc, at(OS, 4.4 + v)); T.px(x, yc + 1, at(OS, 3 + v)); T.px(x, yc + 2, at(OS, 1.4 + v)); }
  const px0 = Math.round(cx - hw + 3), px1 = Math.round(cx + hw - 3), py0 = yc + 3, py1 = yb - 2;
  if (front === 'strigil') sarcFront(T, px0, py0, px1 - px0, py1 - py0, { seed: sd, v: v - 0.4 });
  else if (front === 'tabula') tabulaFront(T, px0, py0, px1 - px0, py1 - py0, { seed: sd, v: v - 0.4 });
  else paintedFront(T, px0, py0, px1 - px0, py1 - py0, { seed: sd, v, R, b });
  return { yTop, ys, yc, has, arch, lun, front }; }
// a sarcophagus FRONT (marble): the lid's edge lit, STRIGILS either side of a central tabula: each flute a 3 px S-BAND (a dark groove, its mid wall, its lit ridge) that
// sweeps from upright at the top across the middle to upright at the foot, mirrored about the tabula; corner pilasters; worn letters on the tabula
export function sarcFront(T, x0, y0, w, h, o = {}) { const v = o.v ?? 0, sd = o.seed ?? 1, SR = o.R ?? OS, tw = Math.max(10, Math.round(w * 0.28)), tx0 = x0 + Math.round((w - tw) / 2), tx1 = tx0 + tw, pil = w > 50 ? 4 : 3;
  const A = Math.min(5, Math.max(2.5, (h - 4) * 0.22)), P = 4;
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { let t = 3 + v; if (y === y0) t += 1.2; if (x === x0 + w - 1) t += 0.5; if (x === x0) t -= 0.7; if (y === y0 + h - 1) t -= 1;
    const inT = x >= tx0 && x < tx1 && y > y0 + 2 && y < y0 + h - 2, inP = x < x0 + pil || x >= x0 + w - pil;
    if (!inT && !inP && y > y0 + 2 && y < y0 + h - 2) { const q = (y - y0 - 3) / Math.max(1, h - 6), side = x < tx0 ? 1 : -1, off = side * A * Math.sin((q - 0.5) * Math.PI), u = (((x - (side > 0 ? x0 : x0 + w) + Math.round(off)) % P) + P) % P;
      if (u === 0) t -= 1.4; else if (u === 1) t -= 0.5; else if (u === 2) t += 0.7; }
    if (inP && x === x0 + pil - 1) t -= 0.8; if (inP && x === x0 + w - pil) t += 0.6;
    if (inT && (x === tx0 || y === y0 + 3)) t -= 1; if (inT && (x === tx1 - 1 || y === y0 + h - 3)) t += 0.5; T.px(x, y, at(SR, t)); }
  for (let r = 0; r < 2 && y0 + 7 + r * 4 < y0 + h - 3; r++) { let x = tx0 + 3; while (x < tx1 - 3) { const l = 1 + Math.floor(hash(x, r, sd) * 3); if (hash(x, r, sd + 1) > 0.3) T.hline(x, x + l - 1, y0 + 7 + r * 4, at(SR, 1.3 + v)); x += l + 2; } } }
// a marble slab front with a TABULA ANSATA (a lettered panel with dovetail ears), a chi-rho or a palm cut beside it, the slab cracked across
export function tabulaFront(T, x0, y0, w, h, o = {}) { const v = o.v ?? 0, sd = o.seed ?? 1, SR = o.R ?? OS, tw = Math.round(w * 0.5), tx0 = x0 + Math.round((w - tw) / 2) + (hash(sd, 1, 9) > 0.5 ? 6 : -6), ty0 = y0 + 4, ty1 = y0 + h - 4;
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { let t = 3.2 + v + (pn(x, y, 16, 8, sd) > 0.68 ? -0.5 : 0); if (y === y0) t += 1.2; if (x === x0 + w - 1) t += 0.5; if (x === x0) t -= 0.7; if (y === y0 + h - 1) t -= 1; T.px(x, y, at(SR, t)); }
  for (let y = ty0; y < ty1; y++) for (let x = tx0; x < tx0 + tw; x++) { const e = x === tx0 || y === ty0 ? -1.2 : x === tx0 + tw - 1 || y === ty1 - 1 ? 0.6 : 0; if (e) T.px(x, y, at(SR, 3.2 + v + e)); }
  for (const s of [-1, 1]) { const ex = s < 0 ? tx0 - 1 : tx0 + tw, my = (ty0 + ty1) >> 1; for (let j = -3; j <= 3; j++) { const d = 3 - Math.abs(j); for (let i = 0; i <= d; i++) T.px(ex + s * i, my + j, at(SR, (i === d ? (s > 0 ? 3.8 : 2) : 2.4) + v)); } }
  for (let r = 0, y = ty0 + 3; y < ty1 - 2; y += 4, r++) { let x = tx0 + 3; while (x < tx0 + tw - 4) { const l = 2 + Math.floor(hash(x, r, sd + 2) * 4); if (hash(x, r, sd + 3) > 0.25) for (let i = 0; i < l; i++) { T.px(x + i, y, at(SR, 1.4 + v)); if (hash(x + i, r, sd + 4) > 0.7) T.px(x + i, y - 1, at(SR, 1.4 + v)); } x += l + 2; } }
  const sx = tx0 < x0 + w / 2 ? x0 + w - 9 : x0 + 6, sy = y0 + Math.round(h / 2) - 4; if (sx > x0 + 3 && sx + 4 < x0 + w) { T.vline(sx + 2, sy, sy + 8, at(SR, 1.4 + v)); T.hline(sx, sx + 4, sy + 3, at(SR, 1.4 + v)); T.px(sx + 3, sy, at(SR, 1.4 + v)); T.px(sx + 3, sy + 1, at(SR, 1.4 + v)); }
  let cx = x0 + Math.floor(w * 0.7); for (let y = y0 + 1; y < y0 + h - 1; y++) { T.px(cx, y, at(SR, 1 + v)); if (hash(y, 1, sd + 5) > 0.6) cx += hash(y, 2, sd + 5) > 0.5 ? 1 : -1; } }
// the trough's rock front plastered and PAINTED as false marble: red frames round panels, a few crude veins, flaking to the rock
export function paintedFront(T, x0, y0, w, h, o = {}) { const sd = o.seed ?? 1, v = o.v ?? 0, R = o.R ?? TU, b = o.b ?? 3;
  const has = (x, y) => (pn(x, y, 16, 8, sd + 7) * 0.8 + pn(x, y, 4, 3, sd + 8) * 0.2) > 0.24 + Math.max(0, (y - (y0 + h - 6)) / 8);
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, has(x, y) ? at(PL, 2 + v + (!has(x, y - 1) || !has(x + 1, y) ? 0.8 : 0) - (!has(x - 1, y) ? 0.8 : 0)) : at(R, b - 1 + (y === y0 ? 1 : 0)));
  const n = w > 50 ? 3 : 2, pw = Math.floor((w - 4) / n); for (let k = 0; k < n; k++) { const a = x0 + 2 + k * pw, c = a + pw - 3; frameLine(T, a, y0 + 2, c, y0 + h - 3, has, Cp[2]);
    let vx = a + 3 + Math.floor(hash(k, 1, sd) * (pw - 8)); for (let y = y0 + 4; y < y0 + h - 4; y++) { if (has(vx, y)) T.px(vx, y, Cp[1]); if (hash(y, k, sd + 2) > 0.55) vx += hash(y, k, sd + 3) > 0.5 ? 1 : -1; vx = Math.max(a + 2, Math.min(c - 2, vx)); } } }
// ---- FRESCO FIGURES for the lunettes, front-on at the painters' own size: an orant (a veiled woman praying, hands raised), the Good Shepherd (the lamb over his
// shoulders), and the beasts (a peacock, a lion, a sheep) side-on; faded pigments on plaster: h hair/veil, f flesh, r tunic, k clavi, o ochre, w wool, d dark
const ORANT = ['.........hhh.........', '........hhhhh........', '.ff.....hfffh.....ff.', '.ff....hhfffhh....ff.', '.fF....hhfFfhh....Ff.', '.rr....hhhfhhh....rr.', '.Rrr....hhhhh....rrL.', '.Rrrr..rrrrrrr..rrrL.', '..Rrrrrrrrrrrrrrrrr..', '...RrrrrrkrkrrrrrL...', '.....RrrrkrkrrrL.....', '.....RrrrkrkrrrL.....', '.....RrrrkrkrrrrL....', '....RrrrrkrkrrrrL....', '....RrrrrkrkrrrrL....', '....RrrrrkrkrrrrrL...', '...RRrrrrkrkrrrrrL...', '...RRrrrrkrkrrrrrL...', '..RRRrrrrkrkrrrrrLL..', '..RRrrrrrkrkrrrrrrL..', '..ddddddddddddddddd..', '......ff.....ff......'];
const SHEPHERD = ['..........hhh........', '.........hhhhh.......', '...wwwww.hfffh.ww....', '.dwwwwwwwhfffhwwwwd..', 'ddwWwwwwwWhfhWwwwwdd.', '.d..WWwwwwhhhwwwwW.d.', '.......WWwfffwWW.....', '......ooffoooffoo....', '......oooooooooooP...', '.....OoooooooooooP...', '.....OoooddddddooP...', '.....OoooooooooooP...', '.....OOoooooooooPP...', '......OOoooooooPP....', '.......ff.....ff.....', '.......ff.....ff.....', '.......dd.....dd.....', '.......dd.....dd.....', '......ddd....ddd.....'];
const SHEEP = ['..wwwwww..', 'dwwwwwwwwW', 'ddwwwwwwwW', '.dwwwwwwW.', '..d.d.d.d.'];
const PEACOCK = ['....................k.k.', '.....................k..', '....................vvv.', '...................vvVvb', '...................vvv..', '..................vvv...', '.................vvvv...', '..........ttt...vvvvv...', '.......tttttttvvVVVvv...', '.....tttettttvvVVVVvv...', '...tttetttettvvvvvvv....', '.ttetttettttttvvvvv.....', 'tttttetttetttt..d.d.....', '.ttettttettt....d.d.....', '...ttttttt.....dd.dd....'];
const LION = ['...OOO................', '..OOOOOO..............', '.OOOoOOOO.............', 'OOOdoooOO.............', 'OOoooooOOoooooooooo...', '.OOooooOoooooooooooo..', '..OOoooooooooooooooo.o', '...ooooooooooooooooo..o', '...oo.oo.......oo.oo..o', '...oo.oo.......oo.oo...', '..ooo.ooo.....ooo.ooo..'];
function figure(T, g, cx, yb, dir, has, o = {}) { sprite(T, g, cx - (g[0].length >> 1), yb - g.length + 1, dir, has, o); }
function sprite(T, g, x, y, dir, has, o = {}) { const W0 = g[0].length, H0 = g.length, on = (i, j) => i >= 0 && j >= 0 && i < W0 && j < H0 && g[j][i] !== '.';
  const C = { h: Rb[1], f: at(PL, 4), F: at(PL, 3), r: o.nude ? at(PL, 4) : Cp[2], R: o.nude ? at(PL, 3) : Cp[1], L: o.nude ? at(PL, 5) : Cp[3], k: o.nude ? at(PL, 3) : Cp[1], o: Rb[2], O: Rb[1], P: Rb[3], w: at(PL, 5), W: at(PL, 4), d: Rb[0], v: Vg[2], V: Mi[2], t: Vg[1], e: Mi[2], b: Rb[3], k2: Vg[2] };
  const put = (i, j, c) => { const xx = dir > 0 ? x + i : x + W0 - 1 - i; if (has(xx, y + j)) T.px(xx, y + j, c); };
  // the contour first: a faded red-brown line round the figure (the painter's quick outline), then the figure
  for (let j = -1; j <= H0; j++) for (let i = -1; i <= W0; i++) if (!on(i, j) && (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1))) put(i, j, o.line ?? Rb[1]);
  for (let j = 0; j < H0; j++) for (let i = 0; i < W0; i++) { const ch = g[j][i]; if (ch === '.') continue; let c = ch === 'k' && g === PEACOCK ? C.k2 : C[ch];
    if (dir < 0 && (ch === 'L' || ch === 'R' || ch === 'P' || ch === 'O') && g !== LION) c = C[{ L: 'R', R: 'L', P: 'O', O: 'P' }[ch]]; put(i, j, c); } }
// a slim painted tree (a stem, three tiers of green leaf clusters), foot at (cx, yb), h tall
function tree(T, cx, yb, h, has, sd = 1) { if (h < 8) return; for (let y = yb - h + 3; y <= yb; y++) if (has(cx, y)) T.px(cx, y, at(Rb, 1.4));
  for (let k = 0; k < 3; k++) { const y = yb - h + 2 + k * Math.round(h / 4), hw = 2 + k; for (let i = -hw; i <= hw; i++) { if (has(cx + i, y)) T.px(cx + i, y, at(Vg, k === 0 || i > 0 ? 2 : 1)); if (Math.abs(i) < hw && has(cx + i, y - 1)) T.px(cx + i, y - 1, at(Vg, 1 + (i > 0 ? 1 : 0))); } } }

// ---- STAIRS cut in the rock: a flight cut slantwise INTO the wall, rising from (x0, yb) to the right (dir 1) or left (-1): the cut's back wall a step darker than the
// face, its soffit a dark arris (headroom o.head), lit tread tops, darker risers; the wall face under the flight is left as it was
export function flight(T, x0, yb, yTop, o = {}) { const rise = o.rise ?? 7, run = o.run ?? 10, n = Math.ceil((yb - yTop) / rise), dir = o.dir ?? 1, b = o.b ?? 3, R = o.R ?? TU, head = o.head ?? 0;
  if (head) { for (let s = -1; s < n + 1; s++) { const xs = dir > 0 ? x0 + s * run : x0 - (s + 1) * run, ty = yb - Math.max(0, Math.min(n, s + 1)) * rise; for (let x = xs; x < xs + run; x++) { const fx = dir > 0 ? (x - x0) / run : (x0 - x) / run, sy = yb - Math.max(0, Math.min(n, fx)) * rise - head; for (let y = Math.round(sy); y < ty; y++) { const d = y - sy; T.px(x, y, at(R, d < 1 ? b - 2 : d < 3 ? b - 1.6 : b - 1 - (pn(x, y, 8, 8, 9) > 0.7 ? 0.6 : 0))); } } } }
  for (let s = 0; s < n; s++) { const xs = dir > 0 ? x0 + s * run : x0 - (s + 1) * run, ty = yb - (s + 1) * rise; for (let x = xs; x < xs + run; x++) for (let y = ty; y < ty + rise; y++) { const d = y - ty; let t = b - 1; if (d === 0) t = b + 2 + (hx(x >> 2, s, 5) > 0.75 ? -0.7 : 0); else if (d === 1) t = b + 0.6; else t = b - ((dir > 0 ? x === xs : x === xs + run - 1) ? 1.6 : 0.4); T.px(x, y, at(R, t)); } }
  return n; }

// ---- BRONZE BELL side-on: canon loop, crown, a waisted body flaring to a thick lip with a sound-bow ridge; lit right, dark left; the clapper just under the lip
export function bell(T, cx, y0, h = 16, o = {}) { const w = Math.round(h * (o.wr ?? 0.95)), b = o.b ?? 2.4, R = o.R ?? Bz;
  T.rect(Math.round(cx - 2), y0, 4, 2, R[1]); T.px(Math.round(cx), y0, R[3]);
  for (let j = 0; j < h; j++) { const q = j / (h - 1), hw = (w / 2) * (0.5 + 0.12 * Math.sin(q * Math.PI * 0.9) + (q > 0.6 ? Math.pow((q - 0.6) / 0.4, 2) * 0.42 : 0) + q * 0.05), yy = y0 + 2 + j;
    for (let x = Math.round(cx - hw); x < cx + hw; x++) { const u = (x + 0.5 - cx) / hw; let t = b + (u > 0.4 ? 1 : u > 0.1 ? 0.4 : u < -0.6 ? -1.2 : -0.3); if (j === 0) t += 0.8; if (q > 0.84 && q < 0.92) t += 0.7; if (j === h - 1) t -= 0.6; T.px(x, yy, at(R, t)); } }
  T.rect(Math.round(cx - 1), y0 + 2 + h, 3, 2, Ir[1]); }

// =================================================================================================================================================================
// THE CATACOMBS' LANDMARKS: one builder each, used by the bgobj pieces AND the parallax strips (one landmark, one design). (x0 | cx, yb) = where it stands.
// =================================================================================================================================================================
// the BONE CHANDELIER, side-on (never a top-down ring): its chain to the vault, a crown of a small skull band, a stem of stacked vertebrae, three pairs of long-bone arms
// (the near pair longest, lit; the far ones shorter, darker) rising in S-curves to clay lamp cups, vertebra festoons between the arm ends, a knuckled boss under the hub.
// s scales the drawing (0.6 far .. 1 near); o.lit lights the cups (flame cores in T.flames)
export function chandelier(T, cx, yHang, yHub, s = 1, o = {}) { const v = o.v ?? 0, span = Math.round(30 * s * (o.w ?? 1)), lit = o.lit ?? true;
  // the chain to the vault
  for (let y = yHang; y < yHub - Math.round(16 * s); y++) { const k = (y - yHang) % 4; T.px(cx, y, k === 3 ? Ir[0] : Ir[2]); if (k === 1) { T.px(cx - 1, y, Ir[1]); T.px(cx + 1, y, Ir[3]); } }
  // the hub: crown band of small skulls, stacked vertebrae, the boss
  const crownY = yHub - Math.round(16 * s), cw = Math.round(22 * s); skullBand(T, cx - (cw >> 1), cx + (cw >> 1), crownY, { s: 's', v: v - 0.5, seed: 9 });
  T.hline(cx - (cw >> 1) - 1, cx + (cw >> 1), crownY - 1, at(BN, 5 + v)); T.hline(cx - (cw >> 1) - 1, cx + (cw >> 1), crownY + 7, at(BN, 3 + v));
  for (let y = crownY + 8; y < yHub + Math.round(8 * s); y += 3) { const hw = Math.round(3 * s + (y - crownY) * 0.08); T.rect(cx - hw, y, hw * 2 + 1, 2, at(BN, 4 + v)); T.px(cx + hw, y, at(BN, 5 + v)); T.hline(cx - hw, cx + hw, y + 2, at(BN, 1)); }
  const boss = yHub + Math.round(8 * s); T.rect(cx - 3, boss, 7, 4, at(BN, 4 + v)); T.rect(cx - 2, boss + 4, 5, 2, at(BN, 3 + v)); T.px(cx + 2, boss, at(BN, 6 + v)); T.px(cx - 3, boss + 3, at(BN, 2));
  // arms: pairs (back to front), each an S-curve of long bone from the hub to a cup
  const pairs = [[0.45, -2, 0.55], [0.75, -1, 0.75], [1, 0, 1]], cups = [];
  for (const [f, dv, rise] of pairs) for (const side of [-1, 1]) { const ex = cx + side * Math.round(span * f), ey = yHub - Math.round(10 * s * rise), mx = cx + side * Math.round(span * f * 0.55), my = yHub + Math.round(6 * s);
    let px = cx + side * 2, py = yHub; const n = 6; for (let i = 1; i <= n; i++) { const t = i / n, x = Math.round((1 - t) * (1 - t) * (cx + side * 2) + 2 * (1 - t) * t * mx + t * t * ex), y = Math.round((1 - t) * (1 - t) * yHub + 2 * (1 - t) * t * my + t * t * ey); longBone(T, px, py, x, y, { v: v + dv, knob: i === n ? 2 : 0.5 }); px = x; py = y; }
    cups.push([ex, ey, dv]); }
  // festoons between neighbouring front cups and under the hub
  const front = cups.filter((c) => c[2] === 0); if (front.length === 2) { garland(T, front[0][0], front[0][1] + 3, cx - 3, boss + 2, Math.round(5 * s), { v: v - 0.5 }); garland(T, cx + 3, boss + 2, front[1][0], front[1][1] + 3, Math.round(5 * s), { v: v - 0.5 }); }
  // the cups: a clay bowl on each arm end, flame at the wick
  for (const [x, y, dv] of cups) { T.rect(x - 2, y - 2, 5, 2, at(Bt, 2 + dv * 0.5)); T.px(x + 2, y - 2, Bt[3]); T.hline(x - 1, x + 1, y, Bt[1]);
    if (lit) { T.px(x, y - 3, dv < -1 ? Fl[0] : Fl[2]); T.px(x, y - 4, dv < -1 ? Fl[0] : Fl[1]); if (dv === 0) T.px(x, y - 5, Fl[0]); T.flames.push([x, y - 4]); } }
  return { crownY, boss }; }

// THE CASTLE'S ARMS LAID IN BONE: a heater shield bordered by a chain of vertebrae, the field of small knuckle ends, the BELL at its heart laid in long bones (rows of
// side-on bones following the bell's profile) with a knuckle for its clapper; a crest band of skulls over it; w = the shield's width
export function boneArms(T, cx, y0, w, o = {}) { const v = o.v ?? 0, h = Math.round(w * 1.18), hw = w / 2;
  const half = (y) => { const q = (y - y0) / h; return q < 0.55 ? hw : hw * Math.sqrt(Math.max(0, 1 - ((q - 0.55) / 0.45) ** 2)) ** 0.9; };
  const inS = (x, y) => y >= y0 && y < y0 + h && Math.abs(x + 0.5 - cx) <= half(y);
  boneWall(T, Math.floor(cx - hw), y0, Math.ceil(cx + hw), y0 + h, { ch: 5, v: v - 0.8, seed: 41, mask: inS });
  // the bell: a WAISTED bell 20..24 tall in lighter bone, its crown loop, rounded shoulder, waist, flared sound-bow and lip, the clapper hanging under the mouth
  const bh = Math.max(20, Math.min(24, Math.round(h * 0.32))), bt = y0 + Math.round(h * 0.22), bw = Math.round(bh * 0.95);
  const prof = (q) => (bw / 2) * (q < 0.12 ? 0.42 + q * 2.4 : 0.66 - 0.08 * Math.sin((q - 0.12) / 0.5 * Math.PI) + (q > 0.6 ? Math.pow((q - 0.6) / 0.4, 1.6) * 0.36 : 0));
  for (let y = bt - 5; y < bt + bh + 5; y++) for (let x = Math.round(cx - bw); x < cx + bw; x++) { const q = (y - bt) / bh, inB = q >= 0 && q <= 1 && Math.abs(x + 0.5 - cx) <= prof(q) + 1; if (inB) T.px(x, y, BN[0]); }
  for (let y = bt; y < bt + bh; y++) { const q = (y - bt) / (bh - 1), hw = prof(q); for (let x = Math.round(cx - hw); x < cx + hw; x++) { const u = (x + 0.5 - cx) / hw; let t = 5.4 + v + (u > 0.45 ? 0.8 : u < -0.55 ? -1 : u < -0.1 ? -0.4 : 0);
      if (y === bt) t += 0.6; if (q > 0.78 && q < 0.86) t += 0.6; if (q >= 0.86 && q < 0.93) t -= 0.8; if (y === bt + bh - 1) t = 4 + v + (u > 0.3 ? 0.8 : 0); T.px(x, y, at(BW, t)); } }
  for (let j = 0; j < 4; j++) for (let i = -2; i <= 2; i++) { if ((j === 0 || j === 3) && Math.abs(i) === 2) continue; if (j > 0 && j < 3 && Math.abs(i) < 1) { T.px(cx + i, bt - 4 + j, BN[0]); continue; } T.px(cx + i, bt - 4 + j, at(BW, 5 + v + (i > 0 ? 0.8 : 0))); }
  for (let j = 0; j < 4; j++) for (let i = -1; i <= 1; i++) T.px(cx + i, bt + bh + j, at(BW, 5 + v + (i > 0 ? 0.8 : i < 0 ? -1 : 0) - (j === 3 ? 0.6 : 0))); T.px(cx, bt + bh - 1, BN[0]);
  // the border: a chain of vertebrae following the shield's edge
  const edge = []; for (let y = y0; y < y0 + h; y += 3) edge.push([cx - half(y) - 1, y]); edge.push([cx, y0 + h + 1]); for (let y = y0 + h - 1; y >= y0; y -= 3) edge.push([cx + half(y) + 1, y]);
  for (const [x, y] of edge) { T.rect(Math.round(x) - 1, y - 1, 3, 3, at(BN, 4 + v)); T.px(Math.round(x) + 1, y - 1, at(BN, 5 + v)); T.px(Math.round(x) - 1, y + 1, at(BN, 2 + v)); }
  for (let x = Math.round(cx - hw - 2); x <= cx + hw + 2; x += 3) { T.rect(x - 1, y0 - 2, 3, 3, at(BN, 4 + v)); T.px(x + 1, y0 - 2, at(BN, 5 + v)); }
  // the crest: a short band of skulls on a ledge of stacked bones
  const cw = Math.round(w * 0.7); boneStack(T, Math.round(cx - cw / 2), y0 - 8, Math.round(cx + cw / 2), y0 - 3, { th: 5, bl: 12, v: v - 0.3 }); skullBand(T, Math.round(cx - cw / 2), Math.round(cx + cw / 2), y0 - 18, { s: 'm', v: v - 0.2, seed: 77 });
  return { h, bt, bh }; }

// a BONE BELL-COTE: two piers of bone-end coursing on a plinth of stacked long bones, a lintel of skulls, a low gable of long bones laid radially, the bronze bell hung
// on a timber headstock between the piers; w overall, h to the gable's apex
export function bellcote(T, cx, yb, w, h, o = {}) { const v = o.v ?? 0, pw = Math.round(w * 0.24), x0 = Math.round(cx - w / 2), x1 = x0 + w, lint = yb - Math.round(h * 0.72), plinth = Math.round(h * 0.12);
  boneStack(T, x0 - 2, yb - plinth, x1 + 2, yb, { th: 5, bl: 16, v: v - 0.6, R: BW });
  for (const px of [x0, x1 - pw]) { boneCoursesV1(T, px, lint, px + pw, yb - plinth, { v: v - 0.2, seed: px, ref: yb - plinth, phase: px & 1 }); T.vline(px + pw - 1, lint, yb - plinth - 1, at(BN, 5 + v)); T.vline(px, lint, yb - plinth - 1, at(BN, 2 + v)); }
  skullBand(T, x0 - 2, x1 + 2, lint - 10, { s: 'm', v: v - 0.2, seed: 13, R: BW }); T.hline(x0 - 3, x1 + 2, lint - 11, at(BN, 5 + v));
  // the gable: long bones laid radially from the apex down to the lintel, a ridge of knuckles
  // the gable: one flat plum field under two raking RAFTERS of long bone (each two bones end to end) meeting under a skull finial
  const ay = yb - h + 10, gl = lint - 11, gw = w / 2 + 4; for (let y = ay; y < gl; y++) { const hw = gw * (y - ay) / (gl - ay); for (let x = Math.round(cx - hw); x < cx + hw; x++) T.px(x, y, at(BN, 2 + v)); }
  for (const sg of [-1, 1]) { const mx = cx + sg * gw * 0.5, my = (ay + gl) / 2; longBone(T, cx + sg, ay + 1, mx, my, { v: v + (sg > 0 ? 0.6 : 0), knob: 2, R: BW }); longBone(T, mx + sg * 2, my + 1, cx + sg * (gw + 2), gl + 1, { v: v + (sg > 0 ? 0.6 : 0), knob: 2, R: BW }); }
  skull(T, Math.round(cx) - 4, ay - 9, 'm', { v, R: BW });
  // the bell on its headstock in the opening
  const ow = w - 2 * pw, hy = lint + 4; T.rect(x0 + pw - 2, hy, ow + 4, 4, (x, y) => at(Wd, y === hy ? 3 : 1.6)); const bh = Math.min(Math.round(ow * 0.62), Math.round((yb - plinth - hy) * 0.55));
  bell(T, cx, hy + 4, bh, { b: 2.2 + v }); return { lint, hy }; }

// an OSSUARY: a lidded limestone bone-box side-on (w x h), its lid a low gable with corner acroteria, a front panel with an incised name (worn strokes) or a rosette
export function ossuary(T, x0, yb, w, h, o = {}) { const v = o.v ?? 0, sd = o.seed ?? x0, lh = Math.max(4, Math.round(h * 0.3)), by = yb - h + lh, off = o.lidOff ?? 0;
  for (let y = by; y < yb; y++) for (let x = x0; x < x0 + w; x++) { let t = 3 + v; if (y === by) t += 1; if (x === x0 + w - 1) t += 0.7; if (x === x0) t -= 0.8; if (y === yb - 1) t -= 1; if (pn(x, y, 8, 8, sd) > 0.7) t -= 0.5; T.px(x, y, at(OS, t)); }
  T.hline(x0 + 2, x0 + w - 3, by + 2, at(OS, 2 + v)); T.hline(x0 + 2, x0 + w - 3, yb - 3, at(OS, 2 + v)); T.vline(x0 + 2, by + 2, yb - 3, at(OS, 2 + v)); T.vline(x0 + w - 3, by + 2, yb - 3, at(OS, 4 + v));
  if (hash(sd, 1, 2) > 0.5 && h >= 12) { const rx = x0 + Math.round(w / 2), ry = by + Math.round((yb - by) / 2); for (let a = 0; a < 8; a++) { const ex = Math.round(rx + Math.cos(a * Math.PI / 4) * 2.6), ey = Math.round(ry + Math.sin(a * Math.PI / 4) * 2.6); T.px(ex, ey, at(OS, a < 4 ? 2 + v : 4 + v)); } T.px(rx, ry, at(OS, 2 + v)); }
  else { let x = x0 + 4; const y = by + Math.round((yb - by) / 2) - 1; while (x < x0 + w - 5) { const l = 1 + Math.floor(hash(x, 2, sd) * 3); T.hline(x, x + l - 1, y, at(OS, 1.5 + v)); x += l + 2; } }
  const lx0 = x0 - 1 + off, lx1 = x0 + w + 1 + off; for (let y = yb - h; y < by; y++) { const q = (y - (yb - h)) / lh; for (let x = lx0; x < lx1; x++) { const u = Math.abs(x + 0.5 - (lx0 + lx1) / 2) / ((lx1 - lx0) / 2); if (q < 0.34 && u > 0.82 + q * 0.5) continue;
      let t = 3.2 + v; if (y === yb - h || (q < 0.34 && u > 0.7 + q * 0.5)) t += 1; if (y === by - 2) t += 0.6; if (y === by - 1) t -= 1.3; if (x === lx0) t -= 0.8; if (x === lx1 - 1) t += 0.4; T.px(x, y, at(OS, t)); } } }

// a SARCOPHAGUS on LIONS' FEET: a marble chest with a lid (ridge, corner acroteria), strigil front with a tabula, standing on four paws side-on (two seen)
export function lionSarc(T0, cx, yb, w, h, o = {}) { const T = new Cv(T0.w, T0.h), SR = o.R ?? PP, v = o.v ?? 0, x0 = Math.round(cx - w / 2), x1 = x0 + w, ph = Math.round(h * 0.2), lid = Math.round(h * 0.2), cy0 = yb - h + lid, cy1 = yb - ph;
  sarcFront(T, x0, cy0, w, cy1 - cy0, { v, seed: 7, R: SR });
  for (let y = yb - h; y < cy0; y++) { const q = (y - (yb - h)) / lid; for (let x = x0 - 3; x < x1 + 3; x++) { const u = Math.abs(x + 0.5 - cx) / (w / 2 + 3); if (q < 0.5 && u > 0.12 + q * 1.8 && !(x < x0 + 6 || x >= x1 - 6)) continue; let t = 3.4 + v; if (y === yb - h || q < 0.15) t += 1; if (y === cy0 - 1) t -= 1.3; if (x === x0 - 3) t -= 0.8; if (x === x1 + 2) t += 0.5; T.px(x, y, at(SR, t)); } }
  for (const fx of [x0 + 3, x1 - 11]) { // a lion's paw front-on: the leg, the pad's hump, three toes on the floor with dark clefts between, lit right
    for (let y = cy1; y < yb; y++) { const d = yb - y; let a0, a1; if (d > 7) { a0 = fx + 1; a1 = fx + 7; } else if (d > 3) { a0 = fx - (d === 7 ? 0 : 1); a1 = fx + 8 + (d === 7 ? 0 : 1); } else { a0 = fx - 1; a1 = fx + 9; }
      for (let x = a0; x < a1; x++) { let t = 3 + v + (x >= a1 - 2 ? 0.8 : x === a0 ? -0.8 : 0) + (d === 7 || (d > 7 && y === cy1) ? 0.6 : 0); if (d <= 3 && (x === fx + 2 || x === fx + 5)) t = 1 + v; if (d <= 3 && d >= 1 && (x === fx + 1 || x === fx + 4 || x === fx + 7) && d === 3) t += 0.6; if (d === 1) t -= 0.8; if (d === 0) t = 1; T.px(x, y, at(SR, t)); } } }
  T.hline(x0 + 14, x1 - 15, cy1, at(SR, 1 + v)); 
  // PEPERINO: warm grey stone peppered with dark grains (2 px, never single); the cold of the moon only along its upper and right-hand edges
  for (let y = 0; y < T.h; y++) for (let x = 0; x < T.w; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const out = (a, b2) => !(T.get(a, b2) >>> 24);
    if (out(x, y - 1) || out(x + 1, y)) { T0.px(x, y, at(SR, 6)); continue; }
    if ((x & 1) === 0 && hash(x >> 1, y, 77) > 0.97 && !out(x + 2, y) && !out(x + 1, y - 1)) { T0.px(x, y, at(SR, 1)); T0.px(x + 1, y, at(SR, 1)); x++; continue; }
    T0.px(x, y, c); } peperino(T0, x0 - 4, yb - h - 1, x1 + 4, yb); }
// PEPERINO's warmth: its grey body mottled with warm brown grains in 2..4 px flecks (never single pixels), so the stone reads warm grey, not the slate's blue
export function peperino(T, x0, y0, x1, y1) { const g = PP[3]; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (T.get(x, y) === g && pn(x, y, 4, 3, 78) > 0.56) T.px(x, y, Ch[0]); }

// a rock-cut STAIR rising up a shaft wall in switchback flights, each cut into the wall (its headroom a darker recess) and ending on a landing slab carried by a
// corbel; flat (side-on), on the wall of a shaft x0..x1, from yb up to yTop
export function shaftStair(T, x0, x1, yb, yTop, o = {}) { const rise = 7, run = 9, fh = o.fh ?? 56, b = o.b ?? 3, head = o.head ?? 40; let y = yb, dir = 1, k = 0;
  while (y - fh > yTop) { const n = Math.floor(fh / rise), len = n * run, xs = dir > 0 ? x0 + 4 : x1 - 4; flight(T, xs, y, y - n * rise, { rise, run, dir, b, head });
    const ly = y - n * rise, lx = dir > 0 ? xs + len : xs - len - 16; for (let x = lx; x < lx + 16; x++) { T.px(x, ly, at(TU, b + 2)); T.px(x, ly + 1, at(TU, b + 0.6)); T.px(x, ly + 2, at(TU, b - 1)); for (let yy = ly - head; yy < ly; yy++) T.px(x, yy, at(TU, b - 1 - (yy === ly - head ? 1 : 0))); }
    for (let j = 0; j < 7; j++) for (let x = lx + 2 + j; x < lx + 14 - j; x++) T.px(x, ly + 3 + j, at(TU, (j === 0 ? b : b - 1) + (x === lx + 13 - j ? 0.6 : 0)));
    y = ly; dir = -dir; k++; } }
// an ARCH OF BONE: long bones laid RADIALLY as voussoirs (shafts on the radius, knuckles out), over a plum bed, from springing to springing (ys) round cx;
// an extrados ring of knuckle ends; a skull at the crown in the keystone's place (a building unit). r = the intrados radius, t = the ring's depth
export function boneArch(T, cx, ys, r, t = 12, o = {}) { const v = o.v ?? 0, R0 = r, R1 = r + t, RR = o.R ?? BN;
  for (let y = Math.floor(ys - R1 - 4); y <= ys; y++) for (let x = Math.floor(cx - R1 - 4); x <= cx + R1 + 4; x++) { const d = Math.hypot(x + 0.5 - cx, ys - y - 0.5); if (d >= R0 && d <= R1 + 3 && y <= ys) T.px(x, y, RR[1]); }
  const n = Math.max(6, Math.round(Math.PI * (R0 + t / 2) / 3.2)); for (let i = 0; i <= n; i++) { const a = Math.PI * i / n, ca = Math.cos(a), sa = Math.sin(a); if (o.key !== false && Math.abs(i - n / 2) < 1.6) continue;
    longBone(T, cx + ca * (R0 + 1), ys - sa * (R0 + 1), cx + ca * (R1 - 1), ys - sa * (R1 - 1), { v: v + (ca > 0.3 ? 0.3 : ca < -0.5 ? -0.5 : 0) + (hash(i, 1, 7) > 0.8 ? -0.6 : 0), knob: 1.5, R: RR }); }
  const m = Math.round(Math.PI * (R1 + 2) / 4.5); for (let i = 0; i <= m; i++) { const a = Math.PI * i / m, x = Math.round(cx + Math.cos(a) * (R1 + 1.5)) - 2, y = Math.round(ys - Math.sin(a) * (R1 + 1.5)) - 2; boneEnd(T, x, y, 4, 4, { kind: 'knob', v: v - 0.4, seed: i, R: RR }); }
  if (o.key !== false) skull(T, Math.round(cx) - 4, Math.round(ys - R1 + 1), 'm', { v, R: RR }); }
// a PIER clad in bone: knuckle-end courses, a capital of one skull band under a lit ledge of stacked bone, a base of long bones laid side-on; lit right edge
export function bonePier(T, x0, x1, yTop, yb, o = {}) { const v = o.v ?? 0, cap = o.cap ?? yTop + 14, base = Math.min(yb - 4, yb - (o.base ?? 14)), R = o.R ?? BN;
  if (o.courses) boneCourses(T, x0, cap + 10, x1, base, { v, seed: o.seed ?? x0, ref: base, R, phase: 1 }); else boneWall(T, x0, cap + 10, x1, base, { ch: 6, v, seed: o.seed ?? x0, ref: base, soot: o.soot });
  if (cap > yTop) { if (o.courses) boneCourses(T, x0, yTop, x1, cap, { v: v - 0.3, seed: (o.seed ?? x0) + 1, ref: cap, R }); else boneWall(T, x0, yTop, x1, cap, { ch: 6, v: v - 0.3, seed: (o.seed ?? x0) + 1, ref: cap }); }
  skullBand(T, x0 - 2, x1 + 2, cap, { s: 'm', v, seed: (o.seed ?? x0) + 3, R }); boneStack(T, x0 - 3, cap - 4, x1 + 3, cap, { th: 4, bl: 14, v: v + 0.3, R });
  boneStack(T, x0 - 3, base, x1 + 3, yb, { th: 4, bl: 16, v: v - 0.4, seed: (o.seed ?? x0) + 5, R });
  for (let y = cap + 10; y < base; y++) { const c = T.get(x1 - 1, y); if (c >>> 24) T.px(x1 - 1, y, lit(c, 1)); const c0 = T.get(x0, y); if (c0 >>> 24) T.px(x0, y, lit(c0, -1)); } }
// THE CHAPEL'S BONE COURSING: 8 px courses counted up from ref, alternating a course of long-bone SHAFTS laid lengthwise (two rows, knuckled ends, lit along the top)
// with a course of PAIRED ENDS (the two condyles of a long bone end-on: ivory crowns, a plum hollow between); o.bands = course numbers (from ref) that hold a skull
// band instead (at most one in 96 px of height); o.phase swaps which kind comes first; o.period closes each course on the wrap
function shaftBone(T, x, y, l, v, R) { for (let i = 0; i < l; i++) { const e = Math.min(i, l - 1 - i); if (e < 3) { for (let j = 0; j < 4; j++) { if (e === 0 && (j === 0 || j === 3)) continue; T.px(x + i, y + j, at(R, (j === 0 ? 5.6 : j === 1 ? 5 : j === 2 ? 4 : 3) + v + (i === l - 1 && j < 2 ? 0.5 : 0))); } }
  else { T.px(x + i, y + 1, at(R, 5 + v)); T.px(x + i, y + 2, at(R, 4 + v)); T.px(x + i, y + 3, R[1]); } } }
function pairEnd(T, x, y, w, v, R) { if (w >= 7) { for (const [a, lt] of [[0, 0], [4, 1]]) for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) { if ((j === 0 || j === 6) && i !== 1) continue; T.px(x + a + i, y + 1 + j, at(R, (j === 0 ? 5.6 + lt : j === 1 ? 5 + lt * 0.6 : j === 6 ? 3 : 4 + (i === 2 && lt ? 0.8 : 0) - (i === 0 && !lt ? 0.6 : 0)) + v)); }
    for (let j = 1; j < 7; j++) T.px(x + 3, y + 1 + j, at(R, j < 3 ? 3 : 2)); }
  else { for (let j = 0; j < 6; j++) for (let i = 0; i < w; i++) { if ((j === 0 || j === 5) && (i === 0 || i === w - 1)) continue; T.px(x + i, y + 1 + j, at(R, (j === 0 ? 5.8 : j === 1 ? 5 : j === 5 ? 3 : 4) + (i === w - 1 && j > 0 && j < 5 ? 0.8 : 0) + v)); } } }
export function boneCoursesV1(T, x0, y0, x1, y1, o = {}) { const ch = 8, sd = o.seed ?? 3, ref = o.ref ?? y1, v = o.v ?? 0, per = o.period, R = o.R ?? BW, bands = o.bands ?? [];
  T.clip((x, y) => x >= x0 && x < x1 && y >= y0 && y < y1 && (!o.mask || o.mask(x, y)), () => { T.rect(x0, y0, x1 - x0, y1 - y0, R[2]);
    for (let r = 0; ; r++) { const cb = ref - r * ch, ct = cb - ch; if (cb <= y0) break; if (ct >= y1) continue;
      if (bands.includes(r)) { T.rect(x0, ct - 2, x1 - x0, 10, R[1]); skullBand(T, x0, x1, ct - 2, { s: 'm', v: v - 0.4, seed: sd + r, period: per, R }); continue; }
      const sv = (i, k) => v + (o.soot && pn(x0 + i * 9, ct, 32, 16, sd + 9) < o.soot ? -1 : 0) + (hash(i, r * 3 + k, sd + 8) > 0.9 ? -0.8 : 0);
      if ((r + (o.phase ?? 0)) % 2 === 0) { for (const row of [0, 4]) { let x = x0 - Math.floor(hash(r, row, sd) * 24), i = 0; const end = per ? x + per : x1 + 30;
          while (x < end - 6) { let l = 16 + Math.floor(hash(i, r * 2 + row, sd) * 14); if (per && end - (x + l + 1) < 10) l = end - x - 1; shaftBone(T, x, ct + row, l, sv(i, row), R); x += l + 1; i++; } } }
      else { let x = x0 - Math.floor(hash(r, 9, sd) * 8), i = 0; const end = per ? x + per : x1 + 8;
        while (x < end - 2) { let w = hash(i, r, sd + 2) < 0.72 ? 7 : 5; if (per && end - x - 1 < w) w = end - x - 1; if (w >= 3) pairEnd(T, x, ct, w, sv(i, 2), R); x += w + 1; i++; } } } }); }

// a LONG BONE laid lengthwise in a course (l long, 7 tall): two knobbed HEADS (each two condyles with a plum notch at the outer end, a neck), a 3 px shaft lit along its
// top; br = -1 | 1 snaps the left | right end off (the shaft runs on and ends in a ragged split); v value shift
function courseBone(T, x, y, l, v, R, br = 0) { const HEAD = [[1, 5], [0, 6], [0, 6], [1, 5], [2, 4]];
  for (let i = 0; i < l; i++) { const eL = i, eR = l - 1 - i, right = eR < eL, e = Math.min(eL, eR), snap = br && ((br > 0 && right) || (br < 0 && !right));
    let r0, r1; if (snap) { if (e === 0) [r0, r1] = [3, 3]; else if (e === 1) [r0, r1] = [2, 3]; else [r0, r1] = [2, 4]; } else if (e < 4) [r0, r1] = HEAD[e]; else [r0, r1] = [2, 4];
    for (let j = r0; j <= r1; j++) { if (!snap && e === 0 && j === 3) { T.px(x + i, y + j, R[1]); continue; }
      let t; if (!snap && e < 4) t = (j === r0 ? 5.6 : j === r0 + 1 ? 5 : j === r1 ? 3 : 4) + (right ? 0.5 : e === 0 ? -0.6 : 0); else t = (j === 2 ? 5 : j === 3 ? 4 : 3) + (snap && e < 2 ? 0.6 : 0);
      T.px(x + i, y + j, at(R, t + v)); } } }
// a PAIRED END: the two condyles of a long bone seen end-on (w 7..9: two rounded knobs either side of a plum notch, the ivory crown on each knob's top right), or a single
// rounded head (w 4..5: a humerus or a broken shaft); 6 tall from y + jy
function condyles(T, x, y, w, v, R) { const knobs = w >= 7 ? [[0, (w - 1) >> 1], [((w - 1) >> 1) + 1, w - 1 - ((w - 1) >> 1)]] : [[0, w]];
  knobs.forEach(([a, kw], k) => { for (let j = 0; j < 6; j++) for (let i = 0; i < kw; i++) { if ((j === 0 || j === 5) && (i === 0 || i === kw - 1) && kw > 2) continue;
      let t = j === 0 ? 5.6 : j === 1 ? 5 : j === 5 ? 3 : 4; if (i === kw - 1 && j > 0 && j < 5) t += 0.6; if (i === 0 && j > 1) t -= 0.6; if (k === 1) t += 0.3; T.px(x + a + i, y + j, at(R, t + v)); } });
  if (knobs.length === 2) { const nx = x + knobs[0][1]; for (let j = 1; j < 6; j++) T.px(nx, y + j, R[1]); T.px(nx, y, at(R, 3 + v)); } }
export function boneCourses(T, x0, y0, x1, y1, o = {}) { const ch = 8, sd = o.seed ?? 3, ref = o.ref ?? y1, v = o.v ?? 0, per = o.period, R = o.R ?? BW, bands = o.bands ?? [];
  T.clip((x, y) => x >= x0 && x < x1 && y >= y0 && y < y1 && (!o.mask || o.mask(x, y)), () => { T.rect(x0, y0, x1 - x0, y1 - y0, R[1]);
    for (let r = 0; ; r++) { const cb = ref - r * ch, ct = cb - ch; if (cb <= y0) break; if (ct >= y1) continue;
      if (bands.includes(r)) { T.rect(x0, ct - 2, x1 - x0, 10, R[1]); skullBand(T, x0, x1, ct - 2, { s: 'm', v: v - 0.4, seed: sd + r, period: per, R }); continue; }
      // soot and depth: a patch of smoke darkens a run of bones; a VOID where bones have fallen out of the face (gaps come in clusters, never evenly)
      const sv = (x, i, k) => v + (o.soot && pn(x, ct, 32, 16, sd + 9) < o.soot ? -1 : 0) + (hash(i, r * 3 + k, sd + 8) > 0.9 ? -0.8 : hash(i, r * 3 + k, sd + 8) < 0.06 ? 0.5 : 0);
      const gone = (x, i) => pn(x, ct, 64, 8, sd + 13) > 0.72 && hash(i, r, sd + 14) > 0.35;
      const hole = (x, w) => { for (let j = 0; j < 7; j++) for (let i = 0; i < w; i++) T.px(x + i, ct + j, j === 0 || i === 0 ? R[1] : R[0]); };
      if ((r + (o.phase ?? 0)) % 2 === 0) { let x = x0 - Math.floor(hash(r, 3, sd) * 18), i = 0; const end = per ? x + per : x1 + 20;
        while (x < end - 4) { let l = 16 + Math.floor(hash(i, r * 2, sd) * 3), br = 0; const k = hash(i, r * 2, sd + 4); if (k > 0.86) { l = 9 + Math.floor(hash(i, r, sd + 5) * 5); br = hash(i, r, sd + 6) > 0.5 ? 1 : -1; }
          if (per && end - (x + l + 1) < 9) l = Math.max(4, end - x - 1); if (gone(x, i)) hole(x, l); else courseBone(T, x, ct, l, sv(x, i, 0), R, br); x += l + 1 + (hash(i, r, sd + 7) > 0.85 ? 1 : 0); i++; } }
      else { let x = x0 - Math.floor(hash(r, 9, sd) * 8), i = 0; const end = per ? x + per : x1 + 10;
        while (x < end - 2) { const k = hash(i, r, sd + 2); let w = k < 0.5 ? 7 : k < 0.72 ? 8 : k < 0.86 ? 9 : 5; if (per && end - x - 1 < w) w = end - x - 1;
          if (w >= 3) { if (gone(x, i)) hole(x, w); else condyles(T, x, ct + (hash(i, r, sd + 3) > 0.8 ? 1 : 0), w, sv(x, i, 2), R); } x += w + 1 + (hash(i, r, sd + 11) > 0.88 ? 1 : 0); i++; } } } }); }
// ---- an object: paint on a canvas, crop to its bounds, add the tinted outline, pad to at least 100 x 100 (the foot stays bottom centre) ---------------------------
// THE CRYPT GRADE of a background object: it stands behind the play, so its brightest tenth stays under Straker's lit parts (luma ~90). Each colour goes to the master
// colour nearest a compressed value (darks kept, mids and lights pulled down) and nearest its own hue; flames keep their heat. One table, the same for every piece.
const NSET = [...new Set([Dp, St, Lp, Lm, Hl, Mi, Wd, Ir, Bz, Fs, Mb, Wt, Po, Ea, Vg, Fc, Dt, Bn, Gb, Rb, Ru, Bt, Fb, Ch.slice(0, 3)].flat())], NL = new Map();
export function grade(c, k = 0.5, knee = 48) { if (!(c >>> 24)) return c; const w = WH.get(c); if (w && (w[0] === Fl || w[0] === Cp)) return c; const key = c + ':' + k + ':' + knee; let r = NL.get(key); if (r !== undefined) return r;
  const l = L(c), tl = l < knee ? l : knee + (l - knee) * k, cr = (c & 255) - l, cb = ((c >> 16) & 255) - l; let bd = 1e9; r = c;
  for (const q of NSET) { const ql = L(q), dd = 3 * (ql - tl) ** 2 + ((q & 255) - ql - cr * 0.85) ** 2 + (((q >> 16) & 255) - ql - cb * 0.85) ** 2; if (dd < bd) { bd = dd; r = q; } }
  NL.set(key, r); return r; }
export function mk(Wd0, Hd0, fn, o = {}) { const T = new Cv(Wd0, Hd0); fn(T, Wd0, Hd0); if (o.grade !== false) for (let i = 0; i < T.d.length; i++) T.d[i] = grade(T.d[i], o.k ?? 0.5, o.knee ?? 48);
  const b = T.bounds(), c = T.crop(b.x - 1, b.y - 1, b.w + 2, b.h + 2); if (o.outline !== false) outline(c, OL);
  let f = T.flames.map(([x, y]) => [x - b.x + 1, y - b.y + 1]), out = c; const mw = Math.max(c.w, o.minW ?? 100), mh = Math.max(c.h, o.minH ?? 100);
  if (mw > c.w || mh > c.h) { out = new Img(mw, mh); const ox = (mw - c.w) >> 1, oy = mh - c.h; out.blit(c, ox, oy); f = f.map(([x, y]) => [x + ox, y + oy]); }
  return f.length ? { img: out, flames: f } : out; }

// ---- FRESCO FIGURES at the painters' own size (drawn, never scaled): a kantharos (the cup of life) and doves facing it, vines on any path; only where has(x, y)
export function bigKantharos(T, cx, yb, has = () => true, o = {}) { const R = o.R ?? Rb, put = (x, y, t) => { if (has(x, y)) T.px(x, y, at(R, t)); }, y0 = yb - 14;
  for (let x = cx - 8; x <= cx + 8; x++) put(x, y0, x > cx + 3 ? 3.4 : 3);
  for (let j = 1; j <= 6; j++) { const hw = 8 - Math.round(j * j / 9); for (let x = cx - hw; x <= cx + hw; x++) put(x, y0 + j, x < cx - hw + 2 ? 1.4 : x > cx + hw - 3 ? 3 : 2.2 + (j === 2 && x > cx - 4 && x < cx + 4 ? 0.8 : 0)); }
  for (const s of [-1, 1]) { for (const [i, j] of [[9, 0], [10, 0], [11, 1], [11, 2], [11, 3], [10, 4], [9, 5]]) put(cx + s * i, y0 + j, s > 0 ? 2.6 : 1.6); }
  for (let j = 7; j <= 10; j++) for (let x = cx - 1; x <= cx + 1; x++) put(x, y0 + j, x > cx ? 2.6 : 1.6);
  for (let j = 11; j <= 13; j++) { const hw = j === 11 ? 3 : j === 12 ? 5 : 6; for (let x = cx - hw; x <= cx + hw; x++) put(x, y0 + j, j === 13 ? 1.2 : x > cx + 1 ? 2.8 : 2); } }
const DOVE = ['..........33...', '.........3413..', '.........34442R', '..2222..344432.', '.24444334444...', '244444444444...', '.1123444443....', '....112221.....', '.....1..1......'];
export function bigDove(T, x, y, dir = 1, has = () => true, o = {}) { const f = o.fade ?? 0;
  for (let j = 0; j < DOVE.length; j++) for (let i = 0; i < 15; i++) { const ch = DOVE[j][i]; if (ch === '.') continue; const xx = dir > 0 ? x + i : x + 14 - i; if (!has(xx, y + j)) continue;
    T.px(xx, y + j, ch === 'R' ? Rb[2] : ch === '1' ? Rb[1] : at(PL, +ch + 0.7 - f)); } }
// a vine along a path f(t) -> [x, y] (t 0..1): a 2 px stem, leaves in 3 px clusters every ~7 px alternating sides, a small grape bunch now and then
export function pathVine(T, f, has, o = {}) { const sd = o.seed ?? 2, n = o.n ?? 200, put = (x, y, c) => { if (has(x, y)) T.px(x, y, c); }; let acc = 0, side = 1, [px0, py0] = f(0);
  for (let i = 1; i <= n; i++) { const [x, y] = f(i / n), dx = x - px0, dy = y - py0, d = Math.hypot(dx, dy) || 1, xr = Math.round(x), yr = Math.round(y); put(xr, yr, at(Rb, 2)); put(xr, yr + 1, at(Rb, 1)); acc += d;
    if (acc > 7) { acc = 0; side = -side; const nx = -dy / d * side, ny = dx / d * side, lx = Math.round(x + nx * 3), ly = Math.round(y + ny * 3);
      for (const [a, b, t] of [[0, 0, 3], [1, 0, 3], [0, 1, 2], [1, 1, 2], [-1, 0, 2], [0, -1, 3]]) put(lx + a, ly + b, at(Rb, t));
      if (hash(i, 7, sd) > 0.72) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [-1, 1]]) put(Math.round(x - nx * 3) + a, Math.round(y - ny * 3) + 1 + b, at(Cp, (a + b) % 2 ? 1 : 2)); }
    px0 = x; py0 = y; } }

// ---- TRIM a wall-backed piece to its PICK-DRESSED REVEAL: keep what feat(x, y) marks, then a band of dressed tufa 6..10 px wide round it (lit right, dark left, a
// mid top), its outer edge irregular and a step darker where it meets the rough rock; ALPHA beyond, so the room's own wall shows round it. o.floor keeps the foot row.
export function trim(T, feat, o = {}) { const Wd0 = T.w, Hd0 = T.h, rw = o.w ?? 8, sd = o.seed ?? 1, b = o.b ?? 3, INF = 1e9, d = new Float32Array(Wd0 * Hd0).fill(INF);
  for (let y = 0; y < Hd0; y++) for (let x = 0; x < Wd0; x++) if ((T.d[y * Wd0 + x] >>> 24) && feat(x, y)) d[y * Wd0 + x] = 0;
  const I = (x, y) => y * Wd0 + x;
  for (let y = 0; y < Hd0; y++) for (let x = 0; x < Wd0; x++) { let v = d[I(x, y)]; if (x > 0) v = Math.min(v, d[I(x - 1, y)] + 1); if (y > 0) { v = Math.min(v, d[I(x, y - 1)] + 1); if (x > 0) v = Math.min(v, d[I(x - 1, y - 1)] + 1.41); if (x < Wd0 - 1) v = Math.min(v, d[I(x + 1, y - 1)] + 1.41); } d[I(x, y)] = v; }
  for (let y = Hd0 - 1; y >= 0; y--) for (let x = Wd0 - 1; x >= 0; x--) { let v = d[I(x, y)]; if (x < Wd0 - 1) v = Math.min(v, d[I(x + 1, y)] + 1); if (y < Hd0 - 1) { v = Math.min(v, d[I(x, y + 1)] + 1); if (x < Wd0 - 1) v = Math.min(v, d[I(x + 1, y + 1)] + 1.41); if (x > 0) v = Math.min(v, d[I(x - 1, y + 1)] + 1.41); } d[I(x, y)] = v; }
  const D = (x, y) => (x < 0 || y < 0 || x >= Wd0 || y >= Hd0 ? INF : d[I(x, y)]), lim = (x, y) => rw + 3.2 * (pn(x, y, 16, 16, sd) - 0.5) * 2 + 1.2 * (pn(x, y, 4, 4, sd + 1) - 0.5);
  for (let y = 0; y < Hd0; y++) for (let x = 0; x < Wd0; x++) { const dd = d[I(x, y)]; if (dd === 0) continue; if (!(T.d[I(x, y)] >>> 24)) continue; const lm = lim(x, y);
    if (dd > lm && !(o.floor && y >= Hd0 - (o.floor))) { T.d[I(x, y)] = 0; continue; } if (dd > lm) continue;
    const gx = D(x + 1, y) - D(x - 1, y), gy = D(x, y + 1) - D(x, y - 1); let t = b + (gx > 0.6 ? 0.9 : gx < -0.6 ? -0.9 : 0) + (gy < -0.6 && Math.abs(gx) < 0.6 ? 0.4 : 0);
    // pick marks: short strokes down and to the right in staggered rows, a lit lip on each; sparse, never a hatch
    const cy = Math.floor(y / 5), ox = (cy % 2) * 3, cx = Math.floor((x + ox) / 7), u = (x + ox) - cx * 7, v = y - cy * 5;
    if (hash(cx, cy, sd + 3) > 0.42) { const k = Math.floor(hash(cx, cy, sd + 4) * 2); if (v >= 1 && v <= 3 && u === v + k) t -= 1; else if (v >= 1 && v <= 3 && u === v + k + 1) t += 0.6; }
    if (dd > lm - 1.3) t = b - 1.4 - (gy > 0.6 ? 0.4 : 0); T.px(x, y, at(TU, t)); } }

// ---- shared with the landmarks: the fresco figures at the painters' own size
export { figure, sprite, tree, ORANT, SHEPHERD, SHEEP, PEACOCK, LION };
// a WREATH of laurel round a chi-rho, painted (Vg leaves in 2 px pairs, the monogram in red earth), only where has(x, y)
export function wreath(T, cx, cy, r, has = () => true) { const put = (x, y, c) => { if (has(x, y)) T.px(x, y, c); };
  for (let a = 0; a < 360; a += 360 / Math.round(2 * Math.PI * r / 3)) { const ar = a * Math.PI / 180, x = Math.round(cx + Math.cos(ar) * r), y = Math.round(cy - Math.sin(ar) * r); put(x, y, at(Vg, Math.sin(ar) > 0 ? 2 : 1)); put(x + (Math.cos(ar) > 0 ? 1 : -1), y, at(Vg, 1)); }
  for (let j = -r + 3; j <= r - 3; j++) { put(cx, cy + j, at(Rb, 2)); const d = Math.round(j * 0.8); put(cx + d, cy + j, at(Rb, 1.4)); put(cx - d, cy + j, at(Rb, 1.4)); }
  for (const [i, j] of [[1, -r + 3], [2, -r + 4], [2, -r + 5], [1, -r + 6]]) put(cx + i, cy + j, at(Rb, 2)); }
// the RAGGED EDGE of a wall laid in courses against the rock: each course (ch px, counted up from ref) stops at its own place either side, the top bitten in
// irregular lifts: a mask for trim(), so a coursed wall comes out cut into the room's rock, never a ruled rectangle
export function courseEdge(x0, y0, x1, y1, o = {}) { const ch = o.ch ?? 8, ref = o.ref ?? y1, sd = o.seed ?? 1, a = o.amp ?? 8, a0 = o.top ?? 5;
  return (x, y) => { if (y >= y1) return x >= x0 && x < x1; const c = Math.floor((ref - y) / ch), l = x0 + Math.round(hash(c, 1, sd) * a + 3 * pn(0, y, 1, 48, sd)), r = x1 - Math.round(hash(c, 2, sd) * a + 3 * pn(0, y, 1, 52, sd + 1)), t = y0 + Math.round(hash(Math.floor(x / 7), 3, sd) * a0);
    return x >= l && x < r && y >= t; }; }
// a rock-cut STAIR up a shaft wall in switchback flights: every step a real block (a 2 px lit tread with its nosing, the riser shaded where it faces down a flight
// that climbs right and lit where it climbs left), the flight's solid stone under the steps with its soffit parallel to the pitch and its shadow on the wall
// under it; a landing slab on a tapered corbel at each turn. The flights run x0+land .. x1-land, the landings outside them
export function rockStair(T, x0, x1, yb, yTop, o = {}) { const rise = o.rise ?? 8, b = o.b ?? 3, th = o.th ?? 10, R = o.R ?? TU, lw = o.land ?? 16, fh = o.fh ?? 56, n = Math.floor(fh / rise), xs = x0 + lw, len = x1 - lw - xs, run = len / n;
  const P = (x, y, t) => T.px(x, y, at(R, t)); let y = yb, dir = 1;
  while (y - n * rise > yTop) {
    for (let x = xs; x < xs + len; x++) { const g = dir > 0 ? x - xs : xs + len - 1 - x, s = Math.min(n - 1, Math.floor(g / run)), ex = g - Math.round(s * run), top = y - (s + 1) * rise, soff = Math.min(y - 1, Math.round(y - g / run * rise + th - rise));
      for (let yy = top; yy <= soff; yy++) { const d = yy - top; let t = b - 0.5 + (pn(x, yy, 8, 8, 3) > 0.68 ? -0.4 : 0);
        if (d === 0) t = b + 2 + (ex === (dir > 0 ? Math.round(run) - 1 : 0) ? 0 : 0); else if (d === 1) t = b + 1; else if (ex === 0 && d < rise) t = dir > 0 ? b - 1.5 : b + 0.6; else if (yy >= soff - 1) t = b - 1.6;
        P(x, yy, t); }
      for (let k = 1; k <= 3; k++) { const yy = soff + k, c = T.get(x, yy); if (c >>> 24 && (k < 3 || bayer(x, yy) < 0.5)) T.px(x, yy, lit(c, -1)); } }
    const ly = y - n * rise, lx = dir > 0 ? xs + len : x0; for (let x = lx; x < lx + lw; x++) { P(x, ly, b + 2); P(x, ly + 1, b + 1); for (let yy = ly + 2; yy < ly + 5; yy++) P(x, yy, yy === ly + 4 ? b - 1.6 : b - 0.5); }
    for (let j = 0; j < 7; j++) for (let x = lx + 2 + j; x < lx + lw - 2 - j; x++) P(x, ly + 5 + j, j === 6 || x === lx + 2 + j ? b - 1.6 : x === lx + lw - 3 - j ? b + 0.6 : b - 0.7);
    y = ly; dir = -dir; } }
// a PILE of skulls as the monks laid it: rows of skulls with a course of bone ends under each but the first, each row a skull narrower; the skulls slumped a
// pixel, turned or jawless, in three values; one now and then gone from its row and fallen at the foot. n0 skulls in the bottom row (10 px apart)
export function skullPile(T, cx, yb, n0, o = {}) { const sd = o.seed ?? 1, R = o.R ?? BN; let y = yb, n = n0, r = 0;
  let drift = 0; while (n > 0) { drift += (hash(r, 6, sd) - 0.5) * 6; const w = n * 10, x0 = Math.round(cx - w / 2 + drift + (hash(r, 5, sd) - 0.5) * 3);
    if (r > 0) { for (let x = x0 - 1; x < x0 + w + 1; x++) for (let yy = y - 4; yy < y; yy++) T.px(x, yy, R[1]); for (let x = x0, i = 0; x + 5 <= x0 + w; i++) { const ew = 5 + (i % 3 === 0 ? 1 : 0); boneEnd(T, x, y - 4, ew, 4, { seed: sd + i * 7 + r, kind: hash(i, r, sd + 9) > 0.4 ? 'cond' : 'knob', v: -1 + hash(i, r, sd + 1) * 0.8, R }); x += ew + 1; } y -= 4; }
    for (let x = x0 - 1; x < x0 + w + 1; x++) for (let yy = y - 9; yy < y; yy++) T.px(x, yy, R[1]);
    for (let i = 0; i < n; i++) { const h = hash(i, r, sd + 2); if (r > 0 && n > 2 && h < 0.09) continue;
      const kind = h < 0.32 ? 'mt' : 'm', v = [-1, -0.4, 0.3][Math.floor(hash(i, r, sd + 3) * 3)], dy = hash(i, r, sd + 4) > 0.68 ? 1 : 0, jaw = hash(i, r, sd + 5) > 0.38;
      skull(T, x0 + i * 10 + (kind === 'mt' ? 1 : 0), y - 9 + dy, kind, { v, R, rows: jaw ? 9 - dy : 7 }); }
    y -= 9; n -= n > 4 && hash(r, 7, sd) > 0.72 ? 2 : 1; r++; }
  for (const [dx, k, v] of o.fallen ?? [[-n0 * 5 - 12, 'mt', -0.7], [n0 * 5 + 3, 'm', -0.2], [n0 * 5 + 13, 's', -0.9]]) skull(T, Math.round(cx + dx), yb - (k === 's' ? 6 : 8), k, { v, R, rows: k === 's' ? 6 : 7 }); }

