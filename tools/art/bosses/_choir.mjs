// The Homunculus Choir, made again: the vessel (tools/art/bosses/lab.mjs bakes it; its legs and all that is not it are in _choir_kit.mjs). Skipped by
// tools/bake_packs.mjs.
//
// WHAT IT IS: the alchemist made three little men in glass and nobody would ever let them out, so somebody taught them to sing. A choir in a bottle that
// walks: a great onion of green glass, lit from within, held in a bronze setting like a stone in a ring; three choristers afloat in it in red gowns and
// starched white ruffs. The BASS, all jowl and brow, with a frog's mouth; the TENOR, long and lean, a waxed moustache and one curl, his eyes shut for the
// beauty of it; the SOPRANO, a mite, mostly eyes. Over the neck of the glass an organ in little: a gilt case, a crest of seven tin pipes, a brass horn on a
// jointed neck before it and a pair of leather bellows behind. Under it a pan of coals. AT HALF ITS LIFE the glass cracks and the liquor runs down past
// their chins: now they can really be heard.
//
// HOW IT IS MADE: solid masses (_solid.mjs). The three are painted by themselves, sunk in the liquor, and seen through the glass, which is one more solid in
// the picture, so that the setting and the horn stand before it. What swings (the pan, the liquor, the three themselves) takes its lean from p.ck, which
// _choir_clips.mjs works out a tick at a time; none of it is keyed.
//
// Space: x right, y down, z toward the eye; the belly's middle is [0, 0]; it faces +x. The legs are the game's own puppet (THIGH, SHIN, HIPS).
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
import { veeAt } from '../heraldry.mjs';

export const W = 350, H = 300, OX = 152, OY = 182, RB = 47, RV = 43;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, atan2, asin, sqrt } = Math;
const E = PAL.ENV, B2 = PAL.BOSSES_2, num = (c) => (typeof c === 'number' ? c : C(c));
export const BRASS = PAL.BOSSES_3.brass, BRONZE = E.bronze, TIN = PAL.BOSSES_3.steel || E.iron, GOLD = E.gold, IRON = E.iron, RED = E.carpet, LEA = PAL.PHOBOS.leather, WOOD = E.wood, FIRE = E.flame;
export const LQ = B2.liquor, SKIN = B2.homun, GLASS = B2.vessel, LINEN = [B2.ink[2], ...PAL.BOSSES_1.wimple], PAGE = B2.vellum, INKB = B2.ink;
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
const CUT = { 4: [0.2, 0.45, 0.74], 5: [0.14, 0.34, 0.58, 0.84], 6: [0.12, 0.28, 0.46, 0.66, 0.88], 7: [0.1, 0.23, 0.38, 0.55, 0.73, 0.92], 8: [0.08, 0.2, 0.33, 0.47, 0.62, 0.78, 0.94] };
// a metal: dark in its core, a hard light along its shoulder, a little light back up its far edge
export const metal = (R, dv = 0, sp = 0.42, mark) => (q, n, v) => { const m = mark && mark(q, n, v); if (m) return m; return { R, v: v * 0.86 + dv + glint(n, 16) * sp + (n[0] > 0.7 && n[2] < 0.62 ? 0.13 : 0), cuts: CUT[R.length] }; };
export const stuff = (R, dv = 0, sd = 1, worn = 0.1) => (q, n, v) => ({ R, v: v + dv + (noise(q[0] * 0.06 + q[2] * 0.05, q[1] * 0.05, sd) - 0.5) * worn, cuts: CUT[R.length] });
const ringOf = (o, A, B, r, w, n = 20) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r * sin(g)); return cone(q(a), q(b), w, w, 0); });
const tube = (Q, r0, r1, k = 3) => Q.slice(1).map((q, i) => cone(Q[i], q, lerp(r0, r1, i / (Q.length - 1)), lerp(r0, r1, (i + 1) / (Q.length - 1)), k));

// ---------------------------------------------------------------- the pose
// tilt: how far the vessel is rocked forward (deg); horn: its three joints (deg, 0 ahead, 90 up), hk how hot it is kindled (0 1 2); bw how full the bellows
// (0 shut, 1 full); lvl where the liquor stands (px under the middle, so up is minus); glow 0..2; ph the swirl; bub how it bubbles; steam: which pipes speak
// B T S, the three: { x, y (px off their places), a (lean), r (roll), m (mouth 0..1), e (eyes: 0 shut 1 open 2 lit 3 crossed), h (hands: 0 the book, 1 thrown up, 2 clapped to
// the ears, 3 hanging, 4 on the heart), hy (turned) }; cur the curtain (0 up, 1 down); cr the glass cracked; ember 0 1 2; ck { pan, sl, lx, ly: what swings }
export const REST = { pan: 0, sl: 0, lx: 0, ly: 0 };
const one = (o = {}) => ({ x: 0, y: 0, a: 0, r: 0, m: 0, e: 1, h: 0, hy: 0, ...o });
export const BASE = { tilt: 0, horn: [62, 18, -4], hk: 0, bw: 0.35, lvl: -25, glow: 0, ph: 0, bub: 0.4, steam: 0, B: one(), T: one({ e: 0, h: 4 }), S: one({ m: 0.3 }), cur: 0, cr: 0, ember: 1, tw: 0, ck: REST };
export const P = (o) => ({ ...BASE, ...o, B: { ...BASE.B, ...o.B }, T: { ...BASE.T, ...o.T }, S: { ...BASE.S, ...o.S } });
// (the organ turns on the neck like a turret: tw 0 its side to the eye, 1 its face. The setting under it is the same from either side)
const YAW = 26;
export const setting = (p) => frameOf([0, 0, 0], 0, p.tilt * (1 - p.tw * 0.9));
export function frame(p) { const A = setting(p), a = lerp(YAW, 90, p.tw) * rad, U = A.U, F = V.add(V.mul(A.F, cos(a)), A.N, sin(a)), N = V.add(V.mul(A.N, cos(a)), A.F, -sin(a)); return { o: [0, 0, 0], F, U, N, at: (f, u = 0, r = 0) => V.add(V.add(V.mul(F, f), U, u), N, r), inv: (q) => [V.dot(q, F), V.dot(q, U), V.dot(q, N)] }; }

// ---------------------------------------------------------------- the three
const SIZE = { B: { at: [-20, 0, 4], s: [13, 11.6, 12.4], g: [13, 27] }, T: { at: [3, 14, -10], s: [8.4, 12.6, 8.8], g: [9, 30] }, S: { at: [23, -5, 9], s: [10.4, 9.6, 10.2], g: [8, 19] } };
const HY = { B: 58, T: 62, S: 60 }, TOTEM = { B: [0, 1, 0], T: [0, 17, -12], S: [0, -15, 16] };   // (as the vessel comes round they are one above another, and the picture is the same from either side)
function singer(add, k, o, B, p) {
  const Z = SIZE[k], tw = p.tw, zt = Z.at.map((q, i) => lerp(q, TOTEM[k][i], tw)), hf0 = B.at(zt[0] + o.x + p.ck.lx * (k === 'S' ? 1.2 : 0.8), zt[1] - o.y + p.ck.ly, zt[2]), [ha, hb, hc] = Z.s;
  const h = frameOf(hf0, lerp(HY[k], 90, tw) + o.hy, -o.a, [0, 0, 0], o.r + p.ck.sl * 0.5), t = frameOf(h.at(-1, -hb * 0.72, 0), lerp(HY[k] - 6, 90, tw) + o.hy * 0.5, -p.ck.lx * 2.2 + (o.l || 0), [0, 0, 0], p.ck.sl * 0.8), m = clamp(o.m);
  // the head: what each of them is
  const eyeAt = { B: [2.2, 5, 2.1], T: [1.6, 3.6, 1.8], S: [0.4, 4.7, 3.5] }[k], skull = [];
  if (k === 'B') skull.push(ell(h.at(-1, 1.5), [12, 10.4, 11], h, 6), ell(h.at(2, -5.5), [12, 7.6 + m * 1.4, 13], h, 6), ell(h.at(8.6, 4.4), [3.4, 2, 7.6], h, 3), cone(h.at(11.4, 0.6), h.at(13.6, -1), 2.2, 2.8, 2));
  if (k === 'T') skull.push(ell(h.at(-1, 3), [8.4, 11.6, 8.4], h, 5), ell(h.at(2.4, -7), [6, 6 + m * 1.4, 5.6], h, 5), cone(h.at(7, 0.6), h.at(10.8, -3), 1.7, 2.2, 2), ell(h.at(5.4, 4.6), [2.6, 1.5, 5.4], h, 3));
  if (k === 'S') skull.push(ell(h.at(-0.6, 1.2), [10.4, 9.4, 10.2], h, 5), ell(h.at(2, -5.4), [7.4, 5 + m, 7], h, 5), cone(h.at(9.4, -1.6), h.at(10.8, -2.2), 1.2, 1.4, 2));
  for (const s of [-1, 1]) skull.push(ell(h.at(-2, -1, s * (hc - 0.4)), [2.6, 3.6, 1.8], h, 2));
  const mw = { B: 9.4, T: 3.4, S: 2.9 }[k], my = { B: -6.4 - m * 1.6, T: -8 - m, S: -4.7 - m * 0.4 }[k], mh = { B: 0.55 + m * 5.6, T: 0.55 + m * 4.4, S: 0.7 + m * 3.4 }[k], mf = { B: 12.6, T: 7.2, S: 8.4 }[k];
  const face = (q, n, v) => {
    const [f, u, r] = h.inv(q), T = { R: SKIN, v: v + (k === 'T' ? 0.2 : 0.1) + (u > hb * 0.5 ? 0.05 : 0), cuts: CUT[6] }; if (f < 0.5) return T;
    // the mouth: open on the dark, a tongue in it, a lip over it
    const a = r / (mw * (k === 'S' ? 0.7 + m * 0.5 : 1)), b = (u - my + (m < 0.3 && k === 'B' ? abs(r) * 0.16 : 0)) / mh, q2 = m < 0.3 ? (abs(a) < 1 && abs(b) < 1 ? 0.5 : 2) : a * a + b * b; if (q2 < 1 && f > 2) return m > 0.3 && b < -0.2 && abs(a) < 0.62 ? { R: RED, v: 0, i: b < -0.62 ? 3 : 4, fix: 1 } : k === 'B' && m > 0.3 && b > 0.45 && abs(r - 2) < 1.7 ? { R: LINEN, v: 0, i: 5, fix: 1 } : { R: k === 'S' && m < 0.6 ? RED : SKIN, v: 0, i: k === 'S' && m < 0.6 ? 2 : 0, fix: 1 };
    for (const s of [-1, 1]) { const dr = r - s * eyeAt[1], du = u - eyeAt[0], er = eyeAt[2], d = hypot(dr, du * (k === 'S' ? 0.92 : 1.1));
      if (o.e === 0) { if (abs(du + 0.24 * dr * dr / er) < 0.75 && abs(dr) < er + (k === 'S' ? -0.5 : 0.9)) return { R: SKIN, v: 0, i: 0, fix: 1 }; if (d < er + 0.8) return { R: SKIN, v: 0, i: du > 0 ? 3 : 4, fix: 1 }; continue; }
      if (o.e === 3) { if (d < er + 1.1) { const x = abs(abs(dr) - abs(du)); return x < 0.95 ? { R: SKIN, v: 0, i: 0, fix: 1 } : { R: SKIN, v: 0, i: 4, fix: 1 }; } continue; }
      if (d < er) { if (o.e === 2) return { R: GOLD, v: 0, i: d < er * 0.55 ? 5 : 4, fix: 1 }; const px = dr - (k === 'S' ? 0.5 : 0.6), py = du + 0.2, pd = hypot(px, py); if (k === 'S' && hypot(dr + 1.1, du - 1.3) < 0.95) return { R: LINEN, v: 0, i: 5, fix: 1 }; return pd < (k === 'S' ? 2.9 : 1.05) ? { R: INKB, v: 0, i: k === 'S' && pd > 1.5 && py < 0.2 ? 3 : 0, fix: 1 } : { R: LINEN, v: 0, i: k === 'S' ? 4 : 5, fix: 1 }; }
      if (d < er + 1 && k !== 'S') return { R: SKIN, v: 0, i: du > 0 ? 1 : 2, fix: 1 }; if (k === 'S' && d < er + 0.7) return { R: SKIN, v: 0, i: du > 1.5 ? 1 : 3, fix: 1 }; }
    if (k === 'B' && u > 4.6 && u < 7.2 && abs(abs(r) - 5.4) < 3.6 && f > 4) return { R: LINEN, v: 0, i: u > 6 ? 3 : 2, fix: 1 };   // (his brows)
    if (k === 'S' && abs(u + 3.2) < 1.1 && abs(abs(r) - 6.6) < 1.5) return { R: SKIN, v: 0, i: 3, fix: 1 };   // (a pink cheek)
    if (k === 'B' && abs(u - (-3.4)) < 0.7 && abs(abs(r) - 10) < 2.4) return { R: SKIN, v: 0, i: 2, fix: 1 };
    return T;
  };
  add(k + 'head', skull, face, { eps: 0.5, ao: 0.42, cast: 0.1 });
  if (k === 'T') add('curl', tube([h.at(-1, 13.8, -1), h.at(2, 17.4, 0), h.at(6.4, 17.4, 2), h.at(8.4, 14.2, 3), h.at(7.6, 11.6, 2.4), h.at(6, 12.6, 1.4)], 1.7, 0.9, 1), stuff(LEA.slice(0, 5), 0.02), { eps: 0.4 });
  if (k === 'T') { const y = my + mh + 1.7; for (const s of [-1, 1]) add('tash' + s, tube([h.at(8.6, y + 0.4, s * 0.8), h.at(8.4, y - 0.5, s * 3.4), h.at(6.8, y - 0.4, s * 6.4), h.at(5.6, y + 1.8, s * 8.6), h.at(5.4, y + 4, s * 8.4)], 1.5, 0.8, 1), stuff(LEA.slice(0, 4), -0.2), { eps: 0.4 }); }
  if (k === 'B') for (const s of [-1, 1]) add('tuft' + s, [ell(h.at(-3.5, 3, s * 10.4), [3.4, 4.6, 2.6], h, 1)], stuff(LINEN, -0.12), { eps: 0.4 });
  if (k === 'S') { const c = (f, u, r2, q) => ell(h.at(f, u, r2), [q, q, q], h, 0.8); add('curls', [c(-4, 9, 0, 4.4), c(1.6, 10.2, -3, 3.4), c(2, 10, 3.2, 3.4), c(-1, 7.6, 7.4, 3.8), c(-1, 7.6, -7.4, 3.8), c(-3, 3, 10, 3.4), c(-3, 3, -10, 3.4), c(-3.6, -1.6, 10.4, 2.8), c(-3.6, -1.6, -10.4, 2.8), c(0, 13.4, 0.6, 2.4)], stuff(GOLD, 0.02, 4, 0.2), { eps: 0.4, ao: 0.4 }); }
  // the ruff, pleated; the gown, in folds, its hem hanging free
  const [gw, gl] = Z.g, rw = k === 'B' ? 14 : k === 'T' ? 10.6 : 11, rf = (q) => { const [f, , r] = t.inv(q), a = atan2(r, f); return (((a + PI) / (2 * PI)) * (k === 'B' ? 20 : 16)) % 1; };
  add(k + 'ruff', [ell(t.at(0.5, -1.2), [rw, 3.4, rw - 0.6], t, 1)], (q, n, v) => { const g = rf(q); return { R: LINEN, v: v + 0.16 + (g < 0.3 ? -0.36 : g > 0.75 ? 0.08 : 0), cuts: CUT[6] }; }, { eps: 0.4, ao: 0.3 });
  const hem = t.at(-p.ck.lx * 1.4 - 1, -gl, 0), sw = V.sub(hem, t.at(0, -gl, 0)), at = (f, u, r) => V.add(t.at(f, u, r), sw, clamp(-u / gl) ** 1.5);
  add(k + 'gown', [ell(at(0, -8, 0), [gw * 0.74, 7, gw * 0.74], t, 5), cone(at(0, -9, 0), at(0, -gl + 3, 0), gw * 0.64, gw * 1.06, 4)], (q, n, v) => { const [f, u, r] = t.inv(q), a = atan2(r, f) * 4.4 + u * 0.03, fo = sin(a) + 0.35 * sin(a * 2.1 + 1); if (-u > gl - 2.2) return { R: GOLD, v: v * 0.8 + 0.02, cuts: CUT[6] }; if (abs(r) < 1 && f > 0) return { R: RED, v: 0, i: floor(-u) % 5 === 0 ? 5 : 1, fix: 1 }; return { R: RED.slice(0, 5), v: v + 0.12 + fo * 0.09, cuts: [0.14, 0.34, 0.56, 0.8] }; }, { eps: 0.5, ao: 0.4, cast: 0.12, keep: (x, y, z) => t.inv([x, y, z])[1] > -gl - 1.2 });
  for (const s of [-1, 1]) { const sf = o.st === null || o.st === undefined ? 0 : 4.6 * sin(o.st * 2 * PI + (s > 0 ? PI : 0)), sl = o.st === null || o.st === undefined ? 0 : 3 * max(0, cos(o.st * 2 * PI + (s > 0 ? PI : 0))); add(k + 'foot' + s, [ell(at(1.6 + sf, -gl - 4.4 + sl, s * gw * 0.42), [3.4, 1.9, 2], t, 1), cone(at(sf * 0.4, -gl, s * gw * 0.4), at(0.4 + sf, -gl - 4 + sl, s * gw * 0.42), 1.6, 1.5, 1)], stuff(SKIN, 0.02), { eps: 0.4 }); }
  // the arms in their sleeves, and what the hands are at
  const sh = (s) => at(0.5, -5.5, s * gw * 0.72), Q = { 0: (s) => at(gw + 5, -12, s * 4.4), 1: (s) => at(gw * 0.5 + 2, 5 + hb * 0.5, s * (gw + 7)), 2: (s) => h.at(1, -1, s * (hc + 2.6)), 3: (s) => at(gw * 0.4, -gl + 3, s * (gw + 1)), 4: (s) => (s < 0 ? at(gw + 7, 1, -gw - 3) : at(gw * 0.86, -9.5, 1)) }[o.h];
  for (const s of [-1, 1]) { const a = sh(s), w = Q(s), e = V.add(V.mix(a, w, 0.5), [-1, 3.4, s * 2.5]), d = V.unit(V.sub(w, e)); add(k + 'arm' + s, [cone(a, e, 3.1, 3.4, 2), cone(e, V.add(w, d, -1.6), 3.2, 4, 2)], (q, n, v) => (V.dot(V.sub(q, w), d) > -2.6 ? { R: LINEN, v: v + 0.1, cuts: CUT[6] } : { R: RED.slice(0, 5), v: v + 0.14, cuts: [0.14, 0.34, 0.56, 0.8] }), { eps: 0.4, ao: 0.36 });
    add(k + 'hand' + s, [ell(V.add(w, d, 0.8), [2.8, 2.4, 2.2], h, 1), cone(V.add(w, d, 1), V.add(w, d, 4), 1.7, 1.2, 1)], stuff(SKIN, 0.12), { eps: 0.4, ao: 0.3 }); }
  if (o.h === 0) { const b = frameOf(at(gw + 7, -10, 0), lerp(HY[k] - 6, 90, tw) + o.hy * 0.5, 34), pg = (s) => box(b.at(0, 0, s * 4.6), [0.7, 5.4, 4.6], b, 0.4, 0); add(k + 'book', [pg(-1), pg(1)], (q, n, v) => { const [f, u, r] = b.inv(q); if (f > 0.2) return { R: RED, v: v - 0.02, cuts: CUT[6] }; const l = (u + 20) % 2.6; return abs(r) < 0.7 ? { R: PAGE, v: 0, i: 3, fix: 1 } : l < 0.95 && abs(r) < 7.4 && abs(u) < 4 ? { R: PAGE, v: 0, i: 2, fix: 1 } : { R: PAGE, v: v + 0.3, cuts: CUT[7] }; }, { eps: 0.3 }); }
  return h;
}

// ---------------------------------------------------------------- inside the glass: the dark back of it, the liquor, the three, and the curtain
const surf = (p) => (x) => p.lvl + sin(p.ck.sl * rad) * x + sin(x * 0.21 + p.ph * 2 * PI) * (0.7 + p.bub) + (p.bub > 1 ? (0.4 - abs(sin(x * 0.27 + sin(x * 0.11 + p.ph * 4 * PI)))) * (p.bub - 1) * 5 : 0);
export function inside(p, B, mk) {
  const I = new Img(W, H), G = [], add = (name, solids, mat, o = {}) => G.push({ name, solids: solids.filter(Boolean), mat, ...o }), lv = surf(p), lb = (x) => lv(-x * 0.7) - 6.5;
  const depthOf = (x, y) => { const s = hypot(x / RB, y / RV); return s; };
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) { const x = X + 0.5 - OX, y = Y + 0.5 - OY, d = depthOf(x, y); if (d > 1.08) { if (y < -30 && abs(x) < 22) I.d[Y * W + X] = num(GLASS[1]); continue; } let c; const f = lv(x), b = lb(x);
    if (y < b) c = d > 0.86 ? GLASS[1] : GLASS[0]; else if (y < f) c = y < b + 1.2 ? LQ[5] : LQ[4];
    else { const k = noise(x * 0.055 + 0.3 * cos(p.ph * 2 * PI), y * 0.075 + 0.3 * sin(p.ph * 2 * PI), 3) + noise(x * 0.11 - 0.2 * sin(p.ph * 2 * PI), y * 0.13, 9) * 0.4, hot = p.glow * 0.16, v = 0.86 - d * d * 0.66 + (k - 0.7) * 0.34 + hot - clamp((y - 8) / 50) * 0.3; const i = v > 0.86 ? 5 : v > 0.66 ? 4 : v > 0.4 ? 3 : v > 0.16 ? 2 : 1; c = LQ[min(i, p.glow > 1.5 ? 5 : 4)]; }
    I.d[Y * W + X] = num(c); }
  if (p.cur < 0.98) for (const k of ['T', 'B', 'S']) mk[k] = singer(add, k, p[k], B, p);
  const Q = new Pic().cast(G); Q.shade().tidy(1).seams(1.2);
  const dim = new Map(); for (const R of [SKIN, RED, LINEN, PAGE, GOLD, LEA]) R.forEach((c, i) => dim.set(num(c), num(R[max(0, i - 1)])));
  for (let k = 0; k < Q.g.length; k++) if (Q.g[k]) { const x = (k % W) + 0.5 - OX, y = floor(k / W) + 0.5 - OY; let c = num(Q.R[k][Q.i[k]]); const nm = Q.groups[Q.g[k]].name; if (y > lv(x) && (nm === 'Tgown' || nm === 'Tfoot1' || nm === 'Tfoot-1')) c = dim.get(c) ?? c; const e = noise(x * 0.09 + 0.3 * sin(p.ph * 2 * PI), y * 0.09, 21), low = y - (27 + e * 8); if (low > 0) c = num(LQ[low > 5 ? 1 : 2]); I.d[k] = c; }
  // the line the liquor makes on the near side of the glass, and what is rising in it
  for (let x = -RB; x < RB; x++) { const X = x + OX, y = Math.round(lv(x + 0.5)); if (depthOf(x + 0.5, y) > 0.97) continue; const k = (y + OY) * W + X, q = Q.g[k]; if (p.bub > 1.3) { if (!q) I.d[k] = num(LQ[6]); continue; } if (!q || (x & 7) < 5) I.d[k] = num(LQ[6]); if (!q) I.d[k + W] = num(LQ[5]); }
  const n = Math.round(5 + p.bub * 7); for (let i = 0; i < n; i++) { const t = (hash(i, 3, 5) + p.ph * (1 + (i % 2))) % 1, x = Math.round((hash(i, 1, 7) - 0.5) * 70 + sin(p.ph * 2 * PI + i) * 1.5), y = Math.round(lerp(34, lv(x) + 3, t)); if (depthOf(x, y) > 0.88) continue; const r = hash(i, 5, 1) > 0.6 ? 2 : 1, s = (a, b, c) => { const k = (y + b + OY) * W + x + a + OX; if (!Q.g[k]) I.d[k] = num(c); }; if (Q.g[(y + OY) * W + x + OX] || Q.g[(y + 1 + OY) * W + x + 1 + OX]) continue; if (r === 2) { for (const [a, b] of [[0, -1], [1, -1], [-1, 0], [2, 0], [-1, 1], [2, 1], [0, 2], [1, 2]]) s(a, b, a < 1 && b < 1 ? LQ[6] : LQ[4]); s(0, 0, LQ[6]); } else { s(0, 0, LQ[6]); s(1, 0, LQ[5]); s(0, 1, LQ[5]); s(1, 1, LQ[4]); } }
  // the curtain: red plush let down before them, a gold fringe, and whose choir it is
  if (p.cur > 0) { const y1 = lerp(-RV - 6, RV + 8, p.cur), vee = veeAt(18, 0, Math.round(y1 - 58)); for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) { const x = X + 0.5 - OX, y = Y + 0.5 - OY; if (depthOf(x, y) > 1.05) continue; const lon = asin(clamp(x / (RB + 1), -1, 1)), wob = sin(lon * 17 + 1), e = y1 + (sin(lon * 17 + 1) > 0 ? 1.2 : 0) - abs(lon) * 3; if (y > e) continue; const vq = vee(floor(x), floor(y)); let c; if (vq && p.cur > 0.6) c = GOLD[vq === '+' ? 5 : vq === '-' ? 3 : 4]; else if (y > e - 4) c = floor(X) % 2 ? GOLD[3] : GOLD[1]; else if (y > e - 6.5) c = GOLD[4]; else { const l = wob * 0.32 + 0.5 - lon * 0.22 - (y + RV) * 0.0018; c = RED[l > 0.8 ? 4 : l > 0.52 ? 3 : l > 0.26 ? 2 : 1]; } I.d[Y * W + X] = num(c); } }
  return I;
}

// ---------------------------------------------------------------- the whole of it
const STAR = [[-6, 24], [[-6, 24], [-18, 28], [-25, 23], [-34, 24]], [[-6, 24], [-10, 34], [-6, 40]], [[-6, 24], [5, 31], [14, 29], [22, 33]], [[-6, 24], [-3, 12], [-7, 3], [-2, -8], [-6, -20]], [[-3, 12], [8, 15], [13, 8], [27, 12], [36, 6]], [[-7, 3], [-17, 7], [-23, 1], [-36, 3]], [[13, 8], [15, -3], [11, -12]]];
export function build(p) {
  const G = [], mk = {}, add = (name, solids, mat, o = {}) => { G.push({ name, solids: solids.filter(Boolean), mat, ...o }); }, B = frame(p), at = B.at, N = B.N, A = setting(p), aA = A.at, In = inside(p, A, mk);
  // the glass: what is in it, seen through it; its own edge, the window of the laboratory on its shoulder, the coals' light under it
  const crack = new Map(); if (p.cr) { for (const L of STAR.slice(1)) for (let i = 1; i < L.length; i++) { const n = Math.ceil(hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])) * 2; for (let t = 0; t <= n; t++) { const x = Math.round(lerp(L[i - 1][0], L[i][0], t / n) + OX), y = Math.round(OY - lerp(L[i - 1][1], L[i][1], t / n)); crack.set(y * W + x, 1); } } for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (abs(a) + abs(b) < 3) crack.set((OY - STAR[0][1] + a) * W + STAR[0][0] + OX + b, 2); }
  add('glass', [ell([0, 0, 0], [RB, RV, RB], A, 12), cone(aA(0, 34), aA(0, 53), 15, 12, 12)], (q, n) => {
    const X = floor(q[0] + OX), Y = floor(q[1] + OY), k = Y * W + X, z = n[2], lon = atan2(n[0], n[2]), lat = asin(clamp(-n[1], -1, 1)), up = q[1] < -RV + 3; let c = In.d[k] || num(GLASS[1]);
    const lit = n[0] < 0 && n[1] < 0.35;
    if (z < 0.2) c = num(GLASS[lit ? 4 : n[0] > 0.6 ? 3 : 2]); else if (z < 0.34) c = num(lit ? GLASS[3] : GLASS[1]);
    if (up) c = num(GLASS[z < 0.3 ? (lit ? 4 : 2) : lon < -0.35 && lon > -0.75 ? 5 : lon < -0.1 && lon > -0.9 ? 3 : 1]);
    if (!up && lon > -1.02 && lon < -0.42 && lat > 0.4 + (lon + 1) * 0.1 && lat < 0.86) { const m = abs(lon + 0.72) < 0.04 || abs(lat - 0.63) < 0.028; if (!m) c = num(lat > 0.63 ? GLASS[5] : lon < -0.72 ? GLASS[5] : GLASS[4]); }
    if (!up && lon > 0.98 && lon < 1.05 && lat > -0.3 && lat < 0.5) c = num(GLASS[lat > 0.1 ? 4 : 3]);
    if (lat < -0.92 && lat > -1.12 && abs(lon) < 1.2 && p.ember) c = num(FIRE[p.ember > 1 ? 2 : 1]);
    if (crack.has(k)) c = num(GLASS[lit || crack.get(k) > 1 ? 5 : 4]); else if (crack.has(k - W)) c = num(GLASS[1]);
    return { R: [c], i: 0, v: 0.5, fix: 1 }; }, { eps: 1, cast: 0, ao: 0, noShadow: true });
  if (p.part === 'wreck') { G.length = 0; for (let i = 0; i < 11; i++) { const a = (i / 11) * 2 * PI + 0.3, h = 9 + 13 * hash(i, 7, 3), c = aA(35 * cos(a), -22, 35 * sin(a)), t = aA((39 + 3 * hash(i, 2, 2)) * cos(a), -22 + h, 39 * sin(a)); add('tooth' + i, [cone(c, t, 5.4, 0.7, 0)], (q, n, v) => ({ R: GLASS, v: 0, i: n[0] < -0.3 ? 5 : n[0] < 0.25 ? 3 : 2, fix: 1 }), { eps: 0.3 }); } }
  // the setting: a bronze ring with a gilt bead, four prongs over the shoulder of the glass, a cup under it; Velscour's seal on the near side
  const cu = -26, cr = 38.5, sc = aA(0, cu - 1, cr + 3.5), sf = frameOf(sc, 90, 0);
  add('collar', [...ringOf(aA(0, cu + 1.6), A.F, A.N, cr, 4.6, 34), ...ringOf(aA(0, cu - 3), A.F, A.N, cr - 0.6, 4.2, 34)], (q, n, v) => { const [f, u, r] = A.inv(q), t = ((atan2(r, f) / (2 * PI)) * 36 + 36) % 1, y = u - cu, sd = n[0] < -0.5 ? 1 : n[0] > 0.55 ? -1 : 0, hi = n[0] > 0.86 ? 1 : 0; let i = y > 5 ? 3 : y > 3.4 ? 5 : y > 2.2 ? 1 : y > 0.6 ? 4 : y > -2.6 ? 3 : y > -3.8 ? 1 : y > -5.4 ? 4 : 2;
    if (y < 1.4 && y > -2.4 && abs(t - 0.5) < 0.2) i = y > -0.2 ? 6 : 4; return { R: BRASS, v: 0, i: clamp(i + (i > 1 ? sd + hi : 0), 0, 6), fix: 1 }; }, { eps: 0.5, ao: 0.2, selfSeam: 4 });
  add('under', ringOf(aA(0, cu - 10), A.F, A.N, cr - 8, 4, 26), metal(BRONZE, 0.02, 0.4), { eps: 0.5 });
  add('cup', [ell(aA(0, -36.5), [24, 7.4, 24], A, 4), cone(aA(0, -40), aA(0, -44), 11, 8, 3)], metal(BRONZE, 0.04, 0.36), { eps: 0.6 });
  for (const [i, az] of [[0, 17], [1, 163], [2, -58], [3, -122]]) { const c = cos((az * PI) / 180), s = sin((az * PI) / 180), on = (la, h) => { const k = la * rad; return aA((RB + h) * cos(k) * c, (RV + h) * sin(k), (RB + h) * cos(k) * s); }, Q = [-36, -23, -10, 3, 14].map((la, j) => on(la, 2.2 - j * 0.1)); add('prong' + i, [...tube(Q, 5.4, 2.3, 2), ell(on(18, 2.4), [3.6, 3.6, 3.6], A, 1)], metal(BRASS, i > 1 ? -0.16 : 0.02, 0.44), { eps: 0.4, ao: 0.4 }); }
  add('seal', [ell(sc, [2.6, 9.4, 9.4], sf, 0)], (q, n, v) => { const [, u, r] = sf.inv(q), d = hypot(u, r), g = veeAt(9, 0, -4)(floor(-r + 0.5) * 1, floor(-u)); if (d > 7.4) return { R: GOLD, v: v * 0.86 + 0.1 + glint(n, 10) * 0.3, cuts: CUT[6] }; if (g) return { R: GOLD, v: 0, i: g === '+' ? 5 : g === '-' ? 3 : 4, fix: 1 }; return { R: RED, v: 0, i: d > 6.4 ? 1 : u > 2 && r < 1 ? 3 : 2, fix: 1 }; }, { eps: 0.4, ao: 0.1 });
  // the organ over the neck: its case, and the crest of pipes, the longest behind
  add('neck', [...ringOf(at(0, 46), B.F, N, 13.5, 2.8, 16), ...ringOf(at(0, 53), B.F, N, 12.5, 3.4, 16)], metal(BRASS, 0, 0.44), { eps: 0.4 });
  const cs = B; add('case', [box(at(0, 62), [25, 7.4, 11], cs, 1.4, 0), box(at(0, 69.4), [27.5, 2, 13], cs, 0.8, 0), box(at(0, 55.4), [22, 2, 12], cs, 0.8, 0)], (q, n, v) => { const [f, u, r] = cs.inv(q); if (u > 67.4 || u < 57.2) return { R: GOLD, v: v * 0.84 + 0.06 + glint(n, 12) * 0.3, cuts: CUT[6] }; if (r > 9.6) { const k = ((f + 25) % 10) - 5, y = u - 62; if (abs(k) < 3.6 && abs(y) < 3.8) return (abs(k) + abs(y) * 0.9 < 2.4 ? { R: GOLD, v: 0, i: abs(k) + abs(y) < 1.4 ? 5 : 3, fix: 1 } : { R: RED, v: 0, i: y > 2.6 ? 1 : 2, fix: 1 }); } return { R: WOOD, v: v * 0.9 + 0.12, cuts: CUT[6] }; }, { eps: 0.4, ao: 0.42 });
  const LEN = [38, 36, 32, 28, 24, 20, 16]; LEN.forEach((L, i) => { const f0 = lerp(-21, 19, i / 6), z0 = i & 1 ? 5 : -4, r = lerp(4.9, 3.1, i / 6), le = lerp(-13, 7, i / 6) * rad, D = V.unit(V.add(V.mul(B.U, cos(le)), B.F, sin(le))), b = at(f0, 70, z0), broke = p.cr && (i === 2 || i === 5), K = broke ? L * 0.62 : L, top = V.add(b, D, K), S = V.unit(V.cross(D, [0, 0, 1])), dent = broke ? V.add(top, S, -4) : top; void dent;
    add('pipe' + i, [cone(b, V.add(b, D, 4), 1.8, r, 1), cone(V.add(b, D, 4), top, r, r, 0)], (q, n, v) => { const h = V.dot(V.sub(q, b), D), sd = V.dot(V.sub(q, b), S); if (h > K - 1 && n[2] < 0.86 && V.dot(n, D) > 0.35) return { R: TIN, v: 0, i: 0, fix: 1 }; if (h > 14 && h < 19 && L > 21 && abs(sd) < r * 0.62) return h < 17 ? { R: TIN, v: 0, i: 0, fix: 1 } : { R: GOLD, v: 0, i: 4, fix: 1 }; if (abs(h - (K - 3.4)) < 1.2 || abs(h - 5) < 1) return { R: GOLD, v: v * 0.9 + 0.08 + glint(n, 10) * 0.2, cuts: CUT[6] }; const a = sd / r; return { R: TIN, v: 0, i: broke && h > K - 6 ? 2 : a < -0.72 ? 3 : a < -0.2 ? 5 : a < 0.05 ? 6 : a < 0.42 ? 4 : a < 0.78 ? 2 : 3, fix: 1 }; }, { eps: 0.4, keep: (x, y, z) => V.dot(V.sub([x, y, z], b), D) < K - (broke ? 2.2 * sin((x + z) * 1.4) : 0), ao: 0.2, cast: 0.05 }); mk['p' + i] = top; });
  add('rail', [cone(at(-24, 81, 11), at(20, 79, 11), 1.3, 1.3, 0)], metal(GOLD, 0.06, 0.4), { eps: 0.3 });
  // the bellows behind: two boards and the leather between them, hinged on the setting
  const loose = p.part === 'organ', hg = loose ? at(-25, 63) : at(-49, -4), bw = clamp(p.bw), A0 = loose ? 150 : 70, op = 12 + bw * 92, nF = 11, ray = (a) => { const k = a * rad; return V.unit(V.add(V.mul(B.F, cos(k)), B.U, sin(k))); };
  for (let i = 0; i <= nF; i++) { const a = A0 + 4 + (op * i) / nF, D = ray(a), bd = i === 0 || i === nF, L = bd ? 31 : i & 1 ? 26.5 : 29.5, fr = { F: D, U: ray(a + 90), N }; add('fold' + i, [box(V.add(hg, D, L), [L, bd ? 1.9 : 1.7, bd ? 14 : i & 1 ? 11 : 13], fr, 0.9, 0)], bd ? (q, n, v) => { const w = V.sub(q, hg), s = V.dot(w, D); return abs(((s + 60) % 11) - 5.5) < 1.2 && abs(V.dot(w, N)) > 9.5 ? { R: GOLD, v: 0, i: 4, fix: 1 } : { R: WOOD, v: v + 0.16, cuts: CUT[6] }; } : (q, n, v) => ({ R: RED.slice(0, 5), v: v * 0.9 + (i & 1 ? -0.16 : 0.1), cuts: [0.16, 0.36, 0.6, 0.86] }), { eps: 0.4, ao: 0.3, cast: 0.05 }); }
  add('hinge', [ell(hg, [4.4, 4.4, 12], B, 0)], metal(BRASS, -0.02, 0.4), { eps: 0.4 }); mk.bellows = V.add(hg, ray(A0 + 4 + op), 44); mk.nozzle = at(-26, 62);
  // the horn: out of the case, over its three joints, to a bell as wide as a bucket
  const hp = [at(20, 62, 0)], dv = (a) => { const k = (a - p.tilt) * rad; return V.unit(V.add(V.mul(B.F, cos(k)), [0, -1, 0], sin(k))); }, [a1, a2, a3] = p.horn; hp.push(V.add(hp[0], dv(a1), 20)); hp.push(V.add(hp[1], dv(a2), 22)); hp.push(V.add(hp[2], dv(a3), 14)); const D = dv(a3), S1 = V.unit(V.cross(D, [0, 0, 1])), Bp = (k) => V.add(hp[3], D, k), lip = 25;
  const sm = (a, b, c, n = 4) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return V.add(V.add(V.mul(a, (1 - t) * (1 - t)), b, 2 * t * (1 - t)), c, t * t); }), m1 = V.mix(hp[0], hp[1]), m2 = V.mix(hp[1], hp[2]), m3 = V.mix(hp[2], hp[3]), pathH = [hp[0], ...sm(m1, hp[1], m2), ...sm(m2, hp[2], m3), Bp(-2)];
  add('neckpipe', tube(pathH, 4.2, 5, 2), metal(BRASS, 0.02, 0.5), { eps: 0.5 });
  for (const [q, d, r] of [[m1, dv(a1), 6.2], [m2, dv(a2), 6.2], [hp[3], D, 6.6]]) { const e1 = V.unit(V.cross(d, [0, 0, 1])), e2 = V.cross(d, e1); add('joint', ringOf(q, e1, e2, r - 2, 2.3, 10), metal(GOLD, 0.04, 0.42), { eps: 0.4 }); }
  for (let i = 0; i < 3; i++) { const q = V.add(m2, dv(a2), (i - 1) * 7.2 + 1), u = V.unit(V.add([0, -1, 0], dv(a2), dv(a2)[1])), up = i === p.steam - 1 ? -2.4 : 0; add('valve' + i, [cone(V.add(q, u, 3), V.add(q, u, 7.6), 2.3, 2.3, 0)], metal(TIN, 0.04, 0.4), { eps: 0.4 }); add('stem' + i, [cone(V.add(q, u, 9), V.add(q, u, 11.6 + up), 1, 1, 0), ell(V.add(q, u, 13.4 + up), [2.5, 1.4, 2.5], { F: dv(a2), U: u, N: [0, 0, 1] }, 0)], metal(GOLD, 0.14, 0.4), { eps: 0.3, ao: 0.2 }); }
  const prof = [[0, 5], [6, 6], [11, 7.8], [16, 11], [20, 14.6], [lip, 19.5]], inner = (q) => { const w = V.sub(q, hp[3]), k = V.dot(w, D); return [k, V.len(V.add(w, D, -k))]; };
  add('bell', prof.slice(1).map(([k, r], i) => cone(Bp(prof[i][0]), Bp(k), prof[i][1], r, 2)), (q, n, v) => { const [k, rr] = inner(q), rn = V.unit(V.sub(V.sub(q, hp[3]), V.mul(D, k))), inn = V.dot(n, rn) < 0.1 && k > 4; if (inn) { const deep = (lip - k) / lip; if (p.hk) return { R: FIRE, v: 0, i: clamp(Math.round((p.hk > 1 ? 1.4 : 0.4) + deep * 3.4), 0, 4), fix: 1 }; return { R: BRASS, v: 0, i: clamp((deep > 0.46 ? 0 : deep > 0.24 ? 1 : 2) + (V.dot(rn, [0, 1, 0]) > 0.3 && deep < 0.46 ? 1 : 0), 0, 6), fix: 1 }; } if (k > 8 && k < 9.4) return { R: BRASS, v: 0, i: 1, fix: 1 }; return { R: BRASS, v: v * 0.86 + 0.02 + glint(n, 12) * 0.46 + (n[0] > 0.7 ? 0.1 : 0), cuts: CUT[7] }; }, { eps: 0.4, holes: prof.slice(1).map(([k, r], i) => cone(Bp(prof[i][0]), Bp(k), max(0.5, prof[i][1] - 2.6), r - 2.2, 0)), keep: (x, y, z) => V.dot(V.sub([x, y, z], hp[3]), D) < lip, through: true, selfSeam: 9, ao: 0.3 });
  const L2 = V.cross(D, S1); add('lip', ringOf(Bp(lip - 0.6), S1, L2, 18.6, 1.7, 26), metal(GOLD, 0.08, 0.5), { eps: 0.3 }); mk.mouth = Bp(lip + 2); mk.horn = Bp(8);
  // the pan of coals, on its three chains, swinging a beat behind
  const pf = frameOf(aA(0, -44), 0, p.ck.pan), po = pf.at(0, -10), hot = p.ember; for (const g of [30, 150, 270]) { const e = pf.at(13 * cos(g * rad), -7, 13 * sin(g * rad)), a = aA(8 * cos(g * rad), -41, 8 * sin(g * rad)); add('chain' + g, [cone(a, e, 1.1, 1.1, 0)], (q, n, v) => ({ R: IRON, v: v + (floor(q[1] / 2) & 1 ? 0.2 : -0.1), cuts: CUT[6] }), { eps: 0.3 }); }
  add('pan', [ell(po, [15, 8, 15], pf, 0), ...ringOf(pf.at(0, -7), pf.F, pf.N, 14.4, 1.7, 18), cone(pf.at(0, -16.6), pf.at(0, -20.5), 3.4, 1.3, 2)], metal(BRONZE, 0.06, 0.4), { eps: 0.4, keep: (x, y, z) => pf.inv([x, y, z])[1] < -6 });
  add('coals', Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, r = 2.6 * sqrt(i) * 1.25; return ell(pf.at(r * cos(a), -6.8 + (hash(i, 2, 2) - 0.3) * 2.4, r * sin(a)), [3.7, 3, 3.6], pf, 1); }), (q, n, v) => { const t = noise(q[0] * 0.3 + cos(p.ph * 2 * PI), q[2] * 0.3 + sin(p.ph * 2 * PI), 5) + v * 0.5; return hot === 0 ? { R: IRON, v, cuts: CUT[6] } : { R: FIRE, v: 0, i: clamp(floor(t * (hot > 1 ? 4.6 : 3.4) - 0.3), 0, 4), fix: 1 }; }, { eps: 0.4, noShadow: true }); mk.pan = pf.at(0, -6);
  mk.Bm = mk.B?.at(12, -6); mk.Tm = mk.T?.at(8, -7); mk.Sm = mk.S?.at(9, -6); for (const k of ['B', 'T', 'S']) delete mk[k]; mk.crack = [STAR[0][0], -STAR[0][1], 0]; return { G, mk };
}
export const STEP = stepUp([BRASS, BRONZE, TIN, GOLD, WOOD, RED, LINEN, IRON]);
export const KEEP = new Set([...FIRE.slice(1), GOLD[4], GOLD[5], GLASS[5], GLASS[4], ...LQ.slice(4), ...LINEN.slice(3), INKB[0], SKIN[0]].map(num));
const ORGAN = /^(neck|case|pipe|rail|fold|hinge|neckpipe|joint|valve|stem|bell|lip)/;
// one of the three out of the glass, feet at [0, 0]: o as in the pose (l: leaning from the feet, deg), st how far through a stride (null: standing)
export function soloist(k, o, st = null) { const G = [], Z = SIZE[k], up = Z.s[1] * 0.72 + Z.g[1] + 6.3, add = (name, solids, mat, x = {}) => G.push({ name, solids: solids.filter(Boolean), mat, ...x }), l = (o.l || 0) * rad, len = Z.g[1] + 6, B = frameOf([-Z.at[0] + sin(l) * len, -(up - Z.at[1]) + (1 - cos(l)) * len, 0], 0, 0); singer(add, k, one({ ...o, st }), B, P({ ck: { pan: 0, sl: 0, lx: 0, ly: 0 }, ph: 0 })); return G; }
export function paint(p) {
  const { G, mk } = build(p); if (p.part) for (let i = G.length - 1; i >= 0; i--) if ((p.part === 'organ') !== ORGAN.test(G[i].name)) G.splice(i, 1); const Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); F.finish(); settle(L, KEEP);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [Math.round(q[0]), Math.round(q[1])]; return { layers: { body: L }, at };
}
