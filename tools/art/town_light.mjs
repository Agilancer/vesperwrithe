// Bellmourn's light. Everything in the town is built as a relief (tools/art/woods_works.mjs: stones, timbers, slates and
// folds laid as surfaces with a height and a slope) and lit here by two lights at once: the one moon, cold, from the upper
// right; and every lamp, lit window and fire near it, warm, from where it hangs, so lamplight rakes over a wall's stones and
// leaves the side of each that is turned away to the night. All in hard steps on the master ramps.
//
//   const K = new Town(P, x, y, w, h);   a piece of the room P whose corner is (x, y); K's own px from here on
//   K.stones(...); K.timber(...); K.glass(...); K.put();   lit and laid on P.back (or put('tiles'), put('front'))
import { ENV as E, FOLK as F, ARMS as A } from './palette.mjs';
import { Work, Img, hash, rng, clamp, vnoise, lerp, tidy, moss } from './woods_works.mjs';
import { LX, LY, LZ } from './woods_forge.mjs';
export { Img, hash, rng, clamp, vnoise, lerp, E, F, A, moss };
const { max, min, floor, ceil, round, sqrt, hypot, abs, atan2, cos, sin } = Math;

// ---------------------------------------------------------------- ramps, dark to light, the moon's end last
export const ST = E.stone, OAK = [...E.wood], IR = E.iron, BZ = E.bronze, GD = E.gold;
export const LIME = [ST[2], E.limeH[0], A.linen[1], E.limeH[1], A.linen[2], E.limeH[2]], CREAM = [F.cream[0], E.creamH[0], F.cream[1], E.creamH[1], F.cream[2], E.creamH[2]];
export const SLATE = [...F.slate, IR[4], ST[6]], CLAY = [...F.apron], MOSS = [E.grass[0], F.olive[1], F.olive[2], F.olive[3], F.olive[4]], GR = E.grass;
const LS = E.lampstone, FS = E.firestone, WOODL = [E.wood[1], E.wood[2], E.wood[3], E.wood[4], E.wood[5], LS[6]], LIMEL = [E.creamH[0], F.cream[1], E.creamH[1], F.cream[2], E.creamH[2], E.creamH[3]];
// each ramp by lamplight, and by a fire: step for step
const LAMP = new Map([[ST, LS], [OAK, WOODL], [LIME, LIMEL], [CREAM, LIMEL], [SLATE, LS.slice(0, 7)], [IR, [IR[0], IR[1], IR[2], BZ[3], BZ[4], BZ[5]]]]);
const FIRE = new Map([[ST, FS], [E.hall, FS], [OAK, [FS[1], FS[2], FS[3], FS[4], FS[5], FS[6]]], [LIME, [FS[1], FS[2], FS[3], FS[4], FS[5], FS[6]]], [CREAM, [FS[1], FS[2], FS[3], FS[4], FS[5], FS[6]]], [SLATE, FS.slice(0, 7)], [IR, FS.slice(0, 6)], [CLAY, FS.slice(1, 7)]]);
const DIM = new Map([[ST, [ST[0], E.hall[1], E.hall[2], E.hall[3], ST[4], ST[5], ST[6], ST[7]]]]);   // stone at the far edge of a fire's light: neither the night's blue nor the lamp's brown
const COLD = new Map([[ST, [...ST.slice(0, 3), E.pool[3], E.pool[4], E.pool[5], E.pool[6], E.pool[7]]]]);
const CDIM = new Map();   // and at the far edge of a cold one
export const inLamp = (R) => LAMP.get(R) || R, warms = (R, lamp, fire, dim) => { LAMP.set(R, lamp); if (fire) FIRE.set(R, fire); if (dim) DIM.set(R, dim); return R; }, colds = (R, cold, dim) => { COLD.set(R, cold); if (dim) CDIM.set(R, dim); return R; };   // a ramp's own steps by lamplight and by a fire

// ---------------------------------------------------------------- the town's stuffs
export const M = {
  stone: { R: ST, b: 2.6, amp: 2.7, tex: 'stone' }, dressed: { R: ST, b: 3.1, amp: 2.8, tex: 'cloth', rim: ST[6] }, dark: { R: ST, b: 1.5, amp: 2, tex: 'stone' },
  mossy: { R: ST, b: 2.6, amp: 2.7, tex: 'stone', over: [{ R: MOSS, b: 1.9, cut: 1.2, up: 0.62, sc: 11, low: 0.1 }] },
  oak: { R: OAK, b: 1.9, amp: 2, tex: 'wood', rim: OAK[4] }, oakD: { R: OAK, b: 1.3, amp: 1.7, tex: 'wood' }, plank: { R: OAK, b: 2.3, amp: 2.1, tex: 'wood' }, pale: { R: OAK, b: 2.9, amp: 2.2, tex: 'wood', rim: OAK[5] },
  lime: { R: LIME, b: 2.05, amp: 2.2, tex: 'daub' }, cream: { R: CREAM, b: 1.9, amp: 2.2, tex: 'daub' },
  slate: { R: SLATE, b: 2.7, amp: 2.8, tex: 'cloth', rim: SLATE[6], over: [{ R: MOSS, b: 1.8, cut: 1.16, up: 0.55, sc: 12 }] }, clay: { R: CLAY, b: 2.2, amp: 2.6, tex: 'cloth', rim: CLAY[5], over: [{ R: MOSS, b: 1.7, cut: 1.2, up: 0.5, sc: 11 }] },
  iron: { R: IR, b: 2.2, amp: 3, tex: 'iron', rim: IR[5] }, bronze: { R: BZ, b: 2.8, amp: 3.4, tex: 'iron', rim: BZ[6] }, gilt: { R: GD, b: 2, amp: 2.4, tex: 'none', rim: GD[4] },
  pot: { R: CLAY, b: 2.5, amp: 3, tex: 'iron', rim: CLAY[5] }, brick: { R: E.hall, b: 1.9, amp: 2.4, tex: 'stone' }, void: { R: [ST[0], ST[0], ST[1]], b: 0.2, amp: 0.5, tex: 'none' }, sack: { R: [A.linen[0], A.ash[1], A.ash[2], A.ash[3], A.ash[4]], b: 1.7, amp: 2.6, tex: 'cloth' },
};
const dyes = new Map(); export const cloth = (R, o = {}) => { const k = R; if (!dyes.has(k)) dyes.set(k, { R, b: o.b ?? R.length * 0.45, amp: o.amp ?? 2.4, tex: 'cloth' }); return dyes.get(k); };
const stills = new Map(); export const still = (mt) => { if (!stills.has(mt)) stills.set(mt, { ...mt, tex: 'none', still: 1 }); return stills.get(mt); };   // cut mouldings: no grain and no shadows thrown across them, so their lines run whole
const steps = new Map(); export const stepped = (mt) => { if (!steps.has(mt)) steps.set(mt, { ...still(mt), steps: 1 }); return steps.get(mt); };   // (and a lamp tells on them block by block)
export const painted = (R) => { const k = 'p' + R.join(); if (!dyes.has(k)) dyes.set(k, { R, b: R.length * 0.42, amp: 2, tex: 'wood' }); return dyes.get(k); };
const TEX = { none: () => 0, ashlar: (x, y, u, v, s) => (vnoise(x / 17, y / 12, s) - 0.5) * 0.75 + (vnoise(x / 5, y / 3.6, s + 1) - 0.5) * 0.45, stone: (x, y, u, v, s) => (vnoise(x / 13, y / 10, s) - 0.5) * 1.3 + (vnoise(x / 4.5, y / 3.2, s + 1) - 0.5) * 0.7 - (vnoise(x / 2.3, y / 1.7, s + 2) > 0.88 ? 0.9 : 0),
  wood: (x, y, u, v, s) => (vnoise(u / 17, v / 1.3, s) - 0.5) * 1.6 + (vnoise(u / 40, v / 5, s + 1) - 0.5) * 0.7 - (vnoise(u / 22, floor(v / 2.6) * 7.3, s + 2) > 0.74 && abs(((v % 2.6) + 2.6) % 2.6 - 1.2) < 0.55 ? 1.1 : 0), iron: (x, y, u, v, s) => (vnoise(x / 6, y / 6, s) - 0.5) * 0.9, straw: (x, y, u, v, s) => (vnoise(u / 9, v / 0.95, s) - 0.5) * 2.7,
  cloth: (x, y, u, v, s) => (vnoise(x / 9, y / 7, s) - 0.5) * 0.8, daub: (x, y, u, v, s) => (vnoise(x / 26, y / 15, s) - 0.5) * 1.5 + (vnoise(x / 7, y / 5, s + 1) - 0.5) * 0.9,
  wash: (x, y, u, v, s) => (vnoise(x / 58, y / 34, s + 1) - 0.5) * 0.2 };

// a scrap of lamplight that something in front has cut off from the rest of its pool goes back to the dark
function scraps(I, cold, close) { const { w, h } = I, seen = new Uint8Array(w * h), Q = new Int32Array(w * h); for (let s = 0; s < w * h; s++) { if (!cold[s] || seen[s]) continue; let n = 1, keep = false; Q[0] = s; seen[s] = 1; for (let i = 0; i < n; i++) { const q = Q[i], x = q % w, y = (q / w) | 0; if (close && close[q]) keep = true; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b, k = Y * w + X; if (X >= 0 && Y >= 0 && X < w && Y < h && cold[k] && !seen[k]) { seen[k] = 1; Q[n++] = k; } } } if (!keep && n < 2600) for (let i = 0; i < n; i++) I.d[Q[i]] = cold[Q[i]]; } }
export class Town extends Work {
  constructor(P, x, y, w, h) { super(ceil(w), ceil(h)); this.P = P; this.ox = round(x); this.oy = round(y); this.sd = 1 + (abs(this.ox * 7 + this.oy * 3) % 997); this.lum = new Map(); this.after = []; }
  // what shines or shows through and is not lit from without: glass, a flame, the dark beyond an arch. c(x, y) its colour
  glow(inside, [x0, y0, x1, y1], c, z = -5) { for (let y = max(0, floor(y0)); y <= min(this.h - 1, y1); y++) for (let x = max(0, floor(x0)); x <= min(this.w - 1, x1); x++) { if (!inside(x, y)) continue; const q = y * this.w + x; this.z[q] = z; this.nx[q] = this.ny[q] = 0; this.m[q] = this.mat(M.void); this.lum.set(q, c(x, y)); } return this; }
  field(b, inside, zf, mt, o) { if (this.P.byStone && !this.mx) { this.mx = new Float32Array(this.w * this.h).fill(-1); this.my = new Float32Array(this.w * this.h); } const w = this.w, l = this.lum;   // (byStone: where the middle of each stone is, for the lamps)
    if (!l.size) return super.field(b, inside, zf, mt, o); super.field(b, inside, zf, mt, o); const v = this.mats.indexOf(M.void); for (let y = max(0, floor(b[1])); y <= min(this.h - 1, ceil(b[3])); y++) for (let x = max(0, floor(b[0])); x <= min(w - 1, ceil(b[2])); x++) { const q = y * w + x; if (l.has(q) && this.m[q] !== v) l.delete(q); } return this; }
  // (in the city a shade laid over a wall is kept apart from the stones' own tones: a lamp picks its stones out by those)
  tint(fn) { if (!this.P.city) return super.tint(fn); if (!this.ti) this.ti = new Float32Array(this.w * this.h); const { ti, m, z, w, h } = this; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x; if (m[q]) ti[q] += fn(x, y, z[q]) || 0; } return this; }
  // lit by the moon (o.moon its share: 1 under the sky, 0 within doors) and by the room's lamps. o.box: that piece of it alone
  // (o.lamps: by other lamps than the room's), handed back as a picture of the box
  shine(o = {}) { const { w, h, z, m, ox, oy, P, ti } = this, [bx0, by0, bx1, by1] = o.box || [0, 0, w, h], I = new Img(bx1 - bx0, by1 - by0), moon = o.moon ?? P.moon ?? 1, at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h || !m[y * w + x] ? -1e6 : z[y * w + x]), lamps = (o.lamps || P.lamps || []).filter((l) => l.x + l.r > ox + bx0 && l.x - l.r < ox + bx1 && l.y + l.r > oy + by0 && l.y - l.r < oy + by1);
    let cold = null, close = null;   // (what a washed wall is without its lamps, where they light it, and which of that is beside the lamp itself)
    for (let y = by0; y < by1; y++) for (let x = bx0; x < bx1; x++) { const q = y * w + x; if (!m[q] || this.lum.has(q)) continue; const sky = typeof moon === 'function' ? moon(x + ox, y + oy) : moon, mt = this.mats[m[q]], Z = z[q], nx = this.nx[q], ny = this.ny[q], nz = sqrt(max(0, 1 - nx * nx - ny * ny)), gr = this.t[q] + (ti ? ti[q] : 0) + TEX[mt.tex || 'none'](x + ox, y + oy, this.u[q], this.v[q], this.s[q]);
      let t = mt.b - (1 - sky) * 0.9 + mt.amp * sky * (nx * LX + ny * LY + nz * LZ - LZ) + gr, sh = 0; if (sky && !mt.still) for (let k = 1; k < 15; k++) if (at(round(x + k * 0.72), round(y - k * 0.72)) > Z + k * 0.85 + 0.9) { sh = 1; break; } if (sh) t = min(t - 1.25, mt.b + 0.2); if (P.beam) t += P.beam(x + ox, y + oy);   // (P.beam: moonlight through a window, the dusk under a ceiling)
      const up = at(x, y - 1), rt = at(x + 1, y), dn = at(x, y + 1), lf = at(x - 1, y), out = -5e5; if (!mt.still) { if (Z - up > 1.1 || Z - rt > 1.1) t += sh ? 0.2 : 0.8 * max(0.4, sky); if (Z - dn > 1.1 || Z - lf > 1.1) t -= 0.6; }
      let R = mt.R, warm = 0, key = 0, wt = 0, wd = 1e9; const washed = mt.tex === 'wash', t0 = t; for (const l of lamps) { if (l.in && (y + oy < l.in[0] || y + oy >= l.in[1])) continue; const dx = l.x - ox - x, dy = l.y - oy - y, dz = (l.z ?? 14) - Z, d = hypot(dx, dy, dz); if (d >= l.r) continue; const f = (1 - d / l.r) ** (l.rake ? 1.9 : 1.35), dot = (nx * dx + ny * dy + nz * dz) / (d + 0.01); let c = (l.k ?? 1) * f * (l.rake ? 0.16 + 1.15 * max(0, dot) : mt.facing ? 1.9 * max(0, dot - 0.34) : 0.3 + 1.1 * max(0, dot)); if (c < 0.05) continue; if (this.mx && this.mx[q] >= 0) { const e = hypot(l.x - ox - this.mx[q], l.y - oy - this.my[q], dz); c *= lerp(1, min(2.4, ((max(0, 1 - e / l.r) / (1 - d / l.r)) ** 1.35) * ((0.3 + (1.1 * max(1, dz)) / e) / (0.3 + (1.1 * max(1, dz)) / d))), 0.95); }   // (a stone takes the light its own middle has: the rings of it end on the joints)
        const n = washed || mt.open ? 0 : min(P.city ? 30 : 14, floor(hypot(dx, dy) / 2)); for (let k = 1; k <= n; k++) { const s = (k * 2) / hypot(dx, dy); if (at(round(x + dx * s), round(y + dy * s)) > Z + dz * s + 1.4) { c *= 0.3; break; } } if (mt.tex === 'wash') { const a = atan2(dy, dx); c *= 0.62 + 0.54 * vnoise(cos(a) * 1.5 + 40, sin(a) * 1.5 + 40 + l.x, 733) + 0.3 * vnoise(cos(a) * 5 + 90, sin(a) * 5 + 40 + l.x, 734); } warm += c; if (c > wt) { wt = c; key = l.key || 1; wd = hypot(dx, dy); } } if (this.ground !== undefined && y > this.ground) warm *= max(0, 1 - (y - this.ground) / 4);
      for (const v of mt.over || []) { const n = vnoise((x + ox) / v.sc, (y + oy) / (v.sc * 0.8), 700) + (vnoise((x + ox) / 2.6, (y + oy) / 2.2, 701) - 0.5) * 0.3 - ny * v.up + (v.low ? max(0, 1 - (P.FLY - oy - y) / 40) * v.low * 4 : 0); if (n > v.cut) { R = v.R; t = t - mt.b + v.b + (n > v.cut + 0.12 ? 0.3 : -0.4); break; } }
      if (P.city && warm && (mt.tex === 'stone' || mt.tex === 'ashlar')) { const id = this.t[q]; warm += id <= -0.9 ? -0.24 : (hash(floor(id * 997), 3, 8) - 0.5) * 0.3 * min(1, 0.35 + warm * 2); if (warm > 0.09 && warm < 0.36) { if (warm > 0.2) R = (key === 3 && CDIM.get(R)) || DIM.get(R) || R; t += warm > 0.2 ? 0.75 : 0.5; } warm = warm < 0.36 ? 0 : warm < 0.54 ? 0.3 : warm < 0.8 ? 0.55 : 1; }   // (the city's stones take a fire one by one, and keep their joints cold: at the edge of its light a stone is only paler, then dusky, then warm in three steps)
      else if (mt.steps && warm) { if (warm > 0.2 && warm < 0.46) { R = (key === 3 ? CDIM : DIM).get(R) || R; t += 0.4; } warm = warm < 0.46 ? 0 : warm < 0.8 ? 0.55 : 1; }   // (stacked bones: whole ones; at the edge of the light only paler, then in two tones)
      else if (P.city && warm && !mt.facing && !mt.board && (mt.tex !== 'none' || mt.open) && mt.tex !== 'iron' && mt.tex !== 'wash') warm += (vnoise((x + ox) / (mt.tex === 'wood' ? 5 : mt.open ? 4 : 15), (y + oy) / (mt.tex === 'wood' ? 21 : mt.open ? 9 : 11), 733) - 0.5) * (mt.open ? 0.5 : 0.3) * min(1, warm * 4);   // (boards and plaster: the edge of the light breaks along the grain, never a ruled ring; a washed wall has no grain, so there each lamp's ring only swells and pinches with the way round it, no post cuts it, and it stays whole; a stuff with `board` takes it a plank at a time, by the plank's own middle: perch.mjs planks)
      if (warm > (key === 2 ? 0.3 : 0.16)) { const W = (key === 2 ? FIRE : key === 3 ? COLD : LAMP).get(R); warm = min(warm, 1.15); t = lerp(t, mt.b + gr * (washed ? 0.4 : 0.9), min(0.8, warm)) + warm * (key === 2 ? 1.7 : 2) - 0.35; if (W) R = W; if (washed) { (cold ||= new Uint32Array(I.w * I.h))[(y - by0) * I.w + x - bx0] = mt.R[clamp(round(t0), 0, mt.R.length - 1)]; if (wd < 26) (close ||= new Uint8Array(I.w * I.h))[(y - by0) * I.w + x - bx0] = 1; if (key === 3 && R.length === 7) t = wd < 9 ? 6 : min(t, 5); } }
      let c = R[clamp(round(t), 0, R.length - 1)]; if (o.line !== false) { if ((dn < out && y < h - 1) || lf < out) c = R[0]; else if (mt.rim && !sh && sky && R === mt.R && (up < out ? y + oy > 0 && hash((x + ox) >> 2, (y + oy) >> 2, 3) < 0.8 : rt < out && hash(3, floor((y + oy + ((x + ox) >> 3) * 5) / 5), 9) < 0.45)) c = mt.rim; } I.px(x - bx0, y - by0, c); }
    if (cold) scraps(I, cold, close);
    if (o.box) return tidy(I);
    const T = o.tidy === false ? I : tidy(I); for (const [q, c] of this.lum) T.d[q] = c; for (const f of this.after) f(T, ox, oy); return T; }
  put(layer = 'back', o) { const I = this.shine(o); this.P[layer].blit(I, this.ox, this.oy); return I; }
}
