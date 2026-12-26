// The Gaoler of the Oubliette, made again: the figure (tools/art/bosses/oubliette.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the keeper of the pit, grown huge down there and bent by the vault over him, and pale as what grows in a cellar. He was put down there himself once:
// the irons are still on his wrists and his ankles, with a hand's length of chain on each. A leather hood with two slits of fire in it; a pot stove for a belly,
// hooped, with a cell's door in the front of it, barred and hinged and padlocked, and the fire behind the bars; a tarred apron; every key of the place on a ring at
// his hip; and strapped on the hump of his back, over his own head, a little cage with a candle in it and a rat, which is all the company he has. A great iron
// lantern on a chain in his far hand, held out before him (the fight draws it: it swings); in the near one a meat hook, on the chain of that wrist.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs). Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. A part's own space is
// [f, u, r]: ahead, up, out to his near side. His loins stand up straight, his back is bent double over them and his head hangs out before it: it is never the top of him.
import { C, clamp, lerp } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim, hand } from './_figure.mjs';
import { crumbs } from './_abbess.mjs';

export const W = 600, H = 400, OX = 290, OY = 340;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round, atan2, sqrt } = Math;
const FG = PAL.FOES_GARRISON_RAW, B2 = PAL.BOSSES_2, B3 = PAL.BOSSES_3, B4 = PAL.BOSSES_4, EN = PAL.ENV, PH = PAL.PHOBOS;
export const SKIN = B2.vellum, HOOD = PH.leather, TAR = B4.sable, IRON = EN.iron, STEEL = B2.plate, HOSE = PH.char, STRAP = FG.hide, GOLD = EN.gold, FIRE = EN.flame, HEAT = PH.ember, COAL = EN.firestone, RUST = PAL.HERO.rust, SOOT = B3.soot, WAX = EN.wax, FUR = PH.rag, STRAW = PH.rope;
const C7 = [0.1, 0.23, 0.38, 0.56, 0.78, 0.97], CI = [0.14, 0.32, 0.54, 0.76, 0.94], CH = [0.12, 0.28, 0.46, 0.68, 0.9], CT = [0.16, 0.34, 0.54, 0.74, 0.92];

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw, lean (his loins), bend (how much further his back is bent over), twist; hy hd hr: his face's turn, dip and roll; jaw 0 .. 1; breath
// fN fF: the feet [x, lift, z]; tN tF toes turned out; kN kF the foot tipped (toes down); knee: how far the knees are thrown out
// hN hF: his hands [x, height, z]; eN eF where the elbows go; cN cF how far shut; dN pN dF pF: the way a hand points and its palm looks (left out: on along the arm)
// fire 0 out, 1 burning, 2 roaring; door: the stove's door, degrees open; hot: 0, or 1 when the iron about the fire runs red; ph: where the fire is in its flicker
// hook: the meat hook: 1 in his near fist, 2 hanging off that wrist by its chain, 3 hung on his belt, 0 thrown; ha: how it hangs, degrees off plumb; cage: the little one on his back (1; 2 its door burst and nobody in it); lit: its candle
// pk the peak of the hood, sw the keys, cw the chain off his cuffs, sag the apron: how far each is behind him, never keyed (`swing` in _gaoler_clips.mjs)
// cr: how the cage on his back rocks, degrees; coal: 1, a fistful of coals in his far hand
// jam: a gibbet stuck over his head like a bucket, 0 or how far down it is (1: on his shoulders); bar: a gibbet before him, [x, how far off the floor, how far it leans]; kr: the keys are in his near hand
export const BASE = { hip: [-10, 71], yaw: 40, lean: 4, bend: 48, twist: 0, hy: 8, hd: 14, hr: 0, jaw: 0, breath: 0, fN: [-24, 0, 20], fF: [22, 0, -16], tN: 8, tF: -22, kN: 0, kF: 0, knee: 0.5,
  hN: [-4, 41, 62], hF: [84, 94, -30], eN: [-1, 0.1, 0.5], eF: [0.1, -1, -0.4], cN: 1, cF: 1, dN: null, pN: null, dF: null, pF: null,
  fire: 1, door: 0, hot: 0, ph: 0, hook: 1, ha: 0, cage: 1, lit: 1, pk: 0, sw: 0, cw: 0, sag: 0, jam: 0, bar: null, kr: 0, look: 1, cr: 0, coal: 0 };
export const P = (o) => ({ ...BASE, ...o });
export const UPA = 46, FOA = 47, THI = 42, SHI = 40, AH = 11, HK = 1.44;
const mod = (a, b) => ((a % b) + b) % b;

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean), bl = frameOf(pel.at(0, 4, 0), p.yaw + p.twist * 0.3, p.lean + p.bend * 0.14), ch = frameOf(bl.at(-7, 24, 0), p.yaw + p.twist, p.lean + p.bend);
  const hd = frameOf(ch.at(20, 45, 0), p.yaw + p.twist * 0.5 + p.hy, p.hd, [0, 0, 0], p.hr), b = p.breath * 0.7, sN = ch.at(3 + b * 0.4, 23 + b, 37), sF = ch.at(3 + b * 0.4, 23 + b, -37);
  const arm = (top, h, e, far) => { const w = [h[0], -h[1], h[2]], k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)), off: V.len(V.sub(k.end, w)), far }; };
  const leg = (f, s2, t, k) => { const top = pel.at(-1, -5, s2 * 16), an = [f[0], -(AH + f[1]), f[2]], q = ik3(top, an, THI, SHI, [1, 0.1, s2 * p.knee]); return { top, kn: q.mid, an: q.end, fr: frameOf(q.end, p.yaw + t, k), off: V.len(V.sub(q.end, an)) }; };
  return { p, pel, bl, ch, hd, sN, sF, aN: arm(sN, p.hN, p.eN, 0), aF: arm(sF, p.hF, p.eF, 1), lN: leg(p.fN, 1, p.tN, p.kN), lF: leg(p.fF, -1, p.tF, p.kF) };
}

// ---------------------------------------------------------------- what each is made of
const turned = (v, n, m, k = 1) => v + 0.62 * k * (max(-0.35, V.dot(m, LIGHT)) - max(-0.35, V.dot(n, LIGHT)));
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
const axes = (d) => { const x = V.unit(V.cross(d, abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])); return [x, V.unit(V.cross(x, d))]; };
const nearest = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; };
const along = (c, q) => V.dot(V.sub(q, c.a), c.d) / c.l2;
const ringOf = (o, A, B, r, w, n = 18, r2 = r, k = 0) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r2 * sin(g)); const c = cone(q(a), q(b), w, w, k); c.i = i; return c; });
// old iron: dull, a hard light where it is turned to the lamp, rust in broad stains
export const iron = (dv = 0, sp = 0.26, sd = 1, rust = 0.62) => (q, n, v) => { const k = noise(q[0] * 0.09 + q[2] * 0.07, q[1] * 0.075, sd + 40); return k > rust && v < 0.58 && v > 0.18 ? { R: RUST, v, cuts: [0.42, 0.9] } : { R: IRON, v: v * 0.84 + dv - 0.04 + glint(n, 22) * sp + (noise(q[0] * 0.06 + q[2] * 0.05, q[1] * 0.06, sd) - 0.5) * 0.1, cuts: CI }; };
const flesh = (dv = 0, sd = 1) => (q, n, v) => ({ R: SKIN, v: v * 0.94 + dv + 0.13 * (-0.62 * n[0] - 0.86 * n[1]) - 0.05 * n[2] + 0.02 + (noise(q[0] * 0.07 + q[2] * 0.05, q[1] * 0.07, sd) - 0.5) * 0.07, cuts: C7 });
const hide = (R, dv = 0, sd = 1, cuts = CH) => (q, n, v) => ({ R, v: v * 1.02 + dv + (noise(q[0] * 0.05 + q[2] * 0.04, q[1] * 0.04, sd) - 0.5) * 0.14 + glint(n, 10) * 0.08, cuts });

// ---------------------------------------------------------------- the stove he has for a belly, and the cell's door in it
const BU = 8, BA = [30, 28, 31], front = (u, r) => 3 + BA[0] * sqrt(max(0.05, 1 - ((u - BU) / BA[1]) ** 2 - (r / BA[2]) ** 2));
const DR = { u0: -10, u1: 22, w: 16.4 }, arch = (r) => DR.u1 - 5.4 * (1 - sqrt(max(0, 1 - (r / DR.w) ** 2)));
function stove(S, add, mk) {
  const { bl, p } = S, c = (f, u, r = 0) => bl.at(f, u, r), b = p.breath * 0.4, w = iron(-0.02, 0.3, 2);
  add('pot', [ell(c(3, BU), [BA[0] + b, BA[1], BA[2] + b], bl, 0)], (q, n, v) => { const [f, u, r] = bl.inv(q); if (f > 4 && hypot(f - 14, u - 6, r) < 21) return { R: COAL, v: v + 0.1, cuts: [0.1, 0.24, 0.4, 0.6, 0.8] };
    if (p.hot && f > -8) { const k0 = hypot(max(0, abs(r) - DR.w), max(0, DR.u0 - u, u - DR.u1)), k = k0 + (noise(u * 0.16, r * 0.16 + f * 0.1, 21) - 0.5) * 3; if (glint(n, 30) > 0.62) return { R: IRON, v: 0, i: 5, fix: 1 }; if (k < 15) return { R: HEAT, v: 0, i: max(0, (k < 2.6 ? 4 : k < 6 ? 3 : k < 10.5 ? 2 : 1) - (v < 0.3 ? 1 : 0)), fix: 1 }; }   // from half his life the iron runs red about the door, and duller the farther out
    return w(q, n, v); }, { holes: [box(c(26, 6), [21, 15.4, DR.w - 1], bl, 1)], selfSeam: 4, cast: 0.14 });
  // two hoops round it, studded; the lower is his belt
  for (const [i, u, wd] of [[0, 27, 2.6], [1, -11, 3.6]]) { const k = sqrt(max(0.1, 1 - ((u - BU) / BA[1]) ** 2)); add('hoop' + i, ringOf(c(3, u), bl.F, bl.N, BA[0] * k + 1.6, wd, 26, BA[2] * k + 1.6, 1), (q, n, v) => { const [f, u2, r] = bl.inv(q), a = atan2(r, f - 3) / rad, g = mod(a + 8, 24) - 12, y = u2 - u; if (hypot(g * 0.46, y) < 1.7) return { R: IRON, v: 0, i: y > -0.4 ? 5 : 2 }; return { ...iron(0.06, 0.4, 3, 0.7)(q, n, v), d: y < -wd + 1 ? -2 : 0 }; }, { eps: 0.5 }); }
  // the frame of the door, riveted on
  const at = (r, u, o = 0) => c(front(u, r) + o, u, r), pts = [[-DR.w, DR.u0], [-DR.w, 6], [-DR.w, arch(DR.w)], [-10, arch(10)], [-4, arch(4)], [4, arch(4)], [10, arch(10)], [DR.w, arch(DR.w)], [DR.w, 6], [DR.w, DR.u0], [0, DR.u0 - 0.5], [-DR.w, DR.u0]];
  add('rivets', [-8, 2, 12, 21].flatMap((u) => [1, -1].map((s) => ell(at(s * (DR.w + 7.4 - abs(u - 6) * 0.1), u, 0.3), [1.9, 1.9, 1.9], bl, 0))), (q, n, v) => ({ R: p.hot ? HEAT : IRON, v: 0, i: v > 0.42 ? (p.hot ? 4 : 5) : 1, fix: 1 }), { eps: 0.4 });
  add('frame', pts.slice(1).map((q, i) => cone(at(...pts[i], 0.6), at(...q, 0.6), 2.5, 2.5, 0.6)), (q, n, v) => { const [, u, r] = bl.inv(q); return p.hot && !(abs(mod(u + 6, 9) - 4.5) < 1 && abs(r) > 13.4) ? { R: HEAT, v: 0, i: v > 0.5 ? 4 : 3, fix: 1 } : abs(mod(u + 6, 9) - 4.5) < 1 && abs(r) > 13.4 ? { R: IRON, v: 0, i: 5 } : iron(p.hot ? -0.02 : 0.12, 0.42, 4, 0.72)(q, n, v); }, { eps: 0.5 });
  // the fire behind it: tongues with a white foot, over coals
  add('fire', [box(c(21, 6), [8, 16, DR.w + 1], bl, 1)], (q) => { const [, u, r] = bl.inv(q); if (!p.fire) { const k = noise(r * 0.3, u * 0.3, 7); return { R: u < 0 && k > 0.52 ? HEAT : SOOT, v: 0, i: u < 0 && k > 0.52 ? (k > 0.66 && p.ember ? 3 : 1) : k > 0.6 && u < 3 ? 1 : 0, fix: 1 }; }
    const hi = p.fire > 1 ? 1.5 : p.hot ? 1.3 : 1, x = r + 2 * sin(u * 0.3 + p.ph * 2.1), tg = 0.5 + 0.5 * cos(x * 0.72 + p.ph * 1.3) + 0.4 * cos(x * 0.37 - p.ph * 1.9), t = (u + 11) / ((19 + tg * 11) * hi); if (u < -6.5 && noise(r * 0.4, u * 0.5 + p.ph * 0.2, 9) > 0.62) return { R: HEAT, v: 0, i: 2, fix: 1 }; const i = t < (p.fire > 1 ? 0.4 : 0.2) ? 4 : t < 0.62 ? 3 : t < 1.06 ? 2 : t < 1.36 ? 1 : t < 1.9 ? 0 : -1; return i < 0 ? { R: COAL, v: 0, i: 2, fix: 1 } : { R: FIRE, v: 0, i, fix: 1 }; }, { noShadow: true, eps: 0.4 });
  // the door: five bars and two straps, hung on his near side, a padlock on the far; `door` is how far it stands open
  const g = p.door * rad, hin = [front(6, DR.w) + 2.4, DR.w - 0.6], DF = V.add(V.mul(bl.N, -cos(g)), bl.F, sin(g)), DN = V.add(V.mul(bl.F, cos(g)), bl.N, sin(g)), LW = 31.4, bow = (s) => 7 * sin((s / LW) * PI) * 0.86, dr = (s, u, o = 0) => V.add(V.add(c(hin[0], u, hin[1]), DF, s), DN, bow(s) + o), red = p.hot || p.fire > 1;
  const bars = [5.6, 12.4, 19.2, 26].map((s) => cone(dr(s, DR.u0 + 1), dr(s, arch(s - LW / 2) - 0.5), 1, 1, 0)), sash = (u) => { const O = []; for (let i = 0; i < 5; i++) O.push(cone(dr(i * LW / 5, u, 0.9), dr((i + 1) * LW / 5, u, 0.9), 1.15, 1.15, 0)); return O; };
  add('bars', [...bars, ...sash(8), ...sash(-3)], (q, n, v) => { const [, u] = bl.inv(q); return red && u < 4 ? { R: HEAT, v: 0, i: v > 0.5 ? 2 : 1, fix: 1 } : { R: IRON, v: 0, i: p.fire ? (n[0] > 0.55 && v > 0.5 ? 3 : 1) : v > 0.5 ? 4 : 2, fix: 1 }; }, { eps: 0.35, noShadow: true });
  add('lock', [box(dr(LW - 0.5, 5, 3), [3.4, 4, 2], { F: DF, U: bl.U, N: DN }, 1), ...ringOf(dr(LW - 0.5, 9.4, 3), DF, bl.U, 2.5, 0.9, 10)], (q, n, v) => { const e = V.sub(q, dr(LW - 0.5, 5, 3)), s = V.dot(e, DF), u = V.dot(e, bl.U); return abs(s) < 0.9 && u > -2 && u < 1.4 ? { R: GOLD, v: 0, i: 0, fix: 1 } : { R: GOLD, v: v * 0.95 + glint(n, 12) * 0.3, cuts: [0.16, 0.34, 0.58, 0.82, 0.98] }; }, { eps: 0.35 });
  add('hinges', [-3, 14].map((u) => cone(dr(-1, u - 2.4, 0), dr(-1, u + 2.4, 0), 2.2, 2.2, 0)), iron(0.1, 0.5, 8), { eps: 0.4 });
  mk.gr = at(0, 5); mk.sill = at(0, DR.u0 - 2); mk.hip = S.pel.at(0, 0); mk.latch = dr(LW, 5, 3);
}

// ---------------------------------------------------------------- his back: a hump like a hill, the straps over it, and the cowl of the hood laid over his shoulders
const BACKC = [-9, 14], BACK = [25, 29, 35];
function back(S, add, mk) {
  const { ch, bl, p } = S, b = p.breath, c = (f, u, r = 0) => ch.at(f, u, r);
  const T = [ell(c(...BACKC), [BACK[0] + b, BACK[1], BACK[2] + b], ch, 0), ell(c(9, 12), [19, 25, 30], ch, 8), cone(c(-2, 25, -30), c(-2, 25, 30), 17, 17, 8), ell(bl.at(-6, 14), [22, 24, 28], bl, 9)], w = flesh(0.02, 3);
  add('back', T, (q, n, v) => { const [f, u, r] = ch.inv(q), m = w(q, n, v);
    // the knuckles of his spine, and his shoulder blades under the skin
    if (f < -14 && abs(r) < 4.6 && u > -14 && u < 26) { const k = mod(u + 3, 9) - 4.5, d = hypot(k, r * 0.9); if (d < 2.6) return { ...m, d: 1 }; if (d < 3.9 && k < 0) return { ...m, d: -1 }; }
    if (f < -4) { const e = abs(r) - 15 - (u - 8) * 0.28; if (u > -4 && u < 24 && abs(e) < 1.1) return { ...m, d: -1 }; if (u > -4 && u < 24 && e > 1 && e < 2.6) return { ...m, d: 1 }; }
    if (f < 6 && u < 0 && abs(mod(u + abs(r) * 0.25, 9) - 4.5) < 0.8 && abs(r) > 14 && u > -22) return { ...m, d: -1 };   // (ribs)
    return m; }, { selfSeam: 4 });
  // two straps over his shoulders, down his flanks to the belt
  const R = (g, r) => { const cg = cos(g * rad), sg = sin(g * rad); return c(BACKC[0] + (BACK[0] + 1.6) * cg * sqrt(max(0.05, 1 - (r / 37) ** 2)), BACKC[1] + (BACK[1] + 1.4) * sg * sqrt(max(0.05, 1 - (r / 37) ** 2)), r); };
  for (const s of [1, -1]) { const L = []; for (let i = 0; i < 12; i++) L.push(R(24 + i * 17, s * (21 + 2 * sin(i)))); add('strap' + s, L.slice(1).map((q, i) => cone(L[i], q, 3.2, 3.2, 1)), (q, n, v) => { const [f, u, r] = ch.inv(q), a = atan2(u - BACKC[1], f - BACKC[0]) / rad, e = abs(abs(r) - 21); return abs(mod(a, 13) - 6.5) < 1.3 && e < 1.2 ? { R: IRON, v: 0, i: 4 } : { ...hide(STRAP, 0.02, 9)(q, n, v), d: e > 2.1 ? -1 : 0 }; }, { eps: 0.5 }); }
  mk.chest = c(12, 14); mk.hump = c(-34, 12);
}
// the hood: a skull under leather. A brow, two slits with the fire in them, a jaw that pushes the hide out and a mouth cut in it and laced; the seam goes up over the crown and
// out along the peak, which hangs down behind him
const HS = 0.92;   // (his skull against the numbers below: it is a small head for the size of him)
function head(S, add, mk) {
  const h = S.hd, { ch, p } = S, a = (f, u, r = 0) => h.at(f * HS, u * HS, r * HS), inv = (q) => V.mul(h.inv(q), 1 / HS), E = (c, r, k) => ell(c, V.mul(r, HS), h, k), K = (x, y, ra, rb, k) => cone(x, y, ra * HS, rb * HS, k), J = p.jaw * 26 * rad, ja = (f, u, r = 0) => a(-2 + (f + 2) * cos(J) + (u + 3) * sin(J), -3 + (u + 3) * cos(J) - (f + 2) * sin(J), r), lea = hide(HOOD, 0.1, 11), lit = p.look > 0.1, brow = (r) => 5.4 + abs(r) * 0.42;
  // a slit: a dark socket under the brow, and the fire in it, brightest toward the nose
  const eyes = (f, u, r) => { const ar = abs(r); if (f < 3 || ar < 1.6 || ar > 11.4) return null; const b = brow(r), y = b - u, hg = 4.4 - abs(ar - 5.4) * 0.4; if (y < 0 || y > hg + 2.6 - abs(ar - 6) * 0.3) return null; if (y < 1.2 || y > hg || ar < 2.6 || ar > 10 || !lit) return { R: HOOD, v: 0, i: 0, fix: 1 }; return { R: FIRE, v: 0, i: p.look > 1.4 ? (y < 2.2 ? 3 : 4) : y < 2.2 ? 2 : ar < 7.4 ? 4 : 3, fix: 1 }; };
  add('hood', [E(a(-2, 5), [14, 14.4, 12.6], 0), E(a(3, 1), [11, 9, 10.6], 5), K(a(8.4, 8.4, -6), a(8.4, 8.4, 6), 5, 5, 4), E(a(-4, -5), [11, 11, 12], 6)], (q, n, v) => { const [f, u, r] = inv(q), e = eyes(f, u, r); if (e) return e; const m = lea(q, n, v);
    { const b = brow(r), y = b - u, ar = abs(r); if (f > 3 && ar > 0.8 && ar < 12.6 && y > -1.6 && y < 8.4 - abs(ar - 6) * 0.3) return { ...m, d: y < 5 && ar < 11.4 ? -1 : 2 }; }   // the cut edge of the eyeholes, standing up
    { const g = f + 0.6 + (u - 2) * 0.16, y = mod(u + 20, 4.4); if (r > 3 && u < 13 && u > -9 && abs(g) < 2.5) return y < 1.35 ? { R: SKIN, v: 0, i: v > 0.42 ? 5 : 3, fix: 1 } : abs(g) < 0.8 ? { ...m, d: -3 } : m; }   // two hides, cobbled together down the side of it
    if (f > 1 && u < 0 && u > -9 && r < 0 && abs(abs(r) - 8.4 - (u + 2) * 0.3) < 0.9) return { ...m, d: -2 }; if (f < 0 && abs(mod(u - f * 0.5, 12) - 6) < 0.8 && u > -7) return { ...m, d: -1 }; return m; }, { selfSeam: 3.4 });
  // the seam of it, a welt over the crown from the brow to the peak, cobbled across; the brow, a roll of the hide; the bone of the nose under it
  { const L = [[13.6, 8.4], [10.6, 14], [4, 18.4], [-4, 19], [-11, 15.6]].map(([f, u]) => a(f, u)); add('welt', L.slice(1).map((q, i) => K(L[i], q, 2, 2, 0.5)), (q, n, v) => { const [f, u] = inv(q), g = atan2(u - 5, f + 2) / rad, k = mod(g + 4, 17); return k < 7 ? { R: SKIN, v: 0, i: v > 0.4 ? 5 : 4, fix: 1 } : { ...lea(q, n, v - 0.06), d: k < 9 || k > 15 ? -2 : -1 }; }, { eps: 0.4 }); }
  add('brow', [-1, 1].map((s) => K(a(14.4, brow(1) + 1.6, s * 0.6), a(8.4, brow(10) + 1.8, s * 10.6), 2.6, 2.1, 1)), (q, n, v) => ({ ...lea(q, n, v + 0.12), d: inv(q)[1] < brow(inv(q)[2]) ? -2 : 0 }), { eps: 0.4 });
  add('nose', [K(a(13.6, 4.4), a(16.6, -2.4), 2, 3, 1)], (q, n, v) => lea(q, n, v + 0.08), { eps: 0.4 });
  // the jaw, a big one, thrust out, on a hinge
  add('jaw', [E(ja(7.6, -10.4), [9, 5.8, 8.6], 0), K(ja(8.4, -11.4, -5), ja(8.4, -11.4, 5), 5.6, 5.6, 3), K(ja(-3, -6, -9.6), ja(7, -11, -6), 4.6, 4.8, 3), K(ja(-3, -6, 9.6), ja(7, -11, 6), 4.6, 4.8, 3)], (q, n, v) => { const m = lea(q, n, v + 0.03), [f, u, r] = inv(q); void f; return abs(r) < 0.8 && u < -9 - p.jaw * 5 ? { ...m, d: -2 } : m; }, { eps: 0.5 });
  // the mouth: a gash along the top of the jaw, dark, or with the light of the stove up his throat when it drops; the lacing across it
  { const my = -5.4 - p.jaw * 3, mh = 2.2 + p.jaw * 4.4; add('mouth', [E(a(8.8 - p.jaw * 1.4, my), [8.4, mh, 8.6], 0)], (q) => { const [f, u, r] = inv(q), k = hypot((u - my + mh * 0.25) / mh, r / 9.4, (f - 15) / 30); const w = (u - my) / mh; return p.jaw > 0.3 && p.fire && k < 0.8 && w < -0.12 ? { R: FIRE, v: 0, i: w < -0.46 && abs(r) < 5 ? 1 : 0, fix: 1 } : k > (p.jaw > 0.3 ? 0.86 : 0.62) ? { R: SKIN, v: 0, i: u > my ? 1 : 3, fix: 1 } : { R: HOOD, v: 0, i: 0, fix: 1 }; }, { eps: 0.4, noShadow: true });
    if (p.jaw > 0.3) add('teeth', [-5, -1.6, 2.2, 5.6].map((r, i) => K(ja(14 - abs(r) * 0.4, -7.2, r), ja(14.6 - abs(r) * 0.4, -3.6 + (i & 1), r), 1.5, 0.9, 0)), (q, n, v) => ({ R: WAX, v: v + 0.1, cuts: [0.3, 0.7] }), { eps: 0.35 }); }
  add('lace', [-6, -2, 2, 6].map((r) => K(a(16.8 - abs(r) * 0.42, -2.4, r), ja(17.4 - abs(r) * 0.5, -9.4, r * 0.94 + 0.8), 0.8, 0.8, 0)), (q, n, v) => ({ R: STRAW, v: 0, i: v > 0.4 ? 5 : 4, fix: 1 }), { eps: 0.35, noShadow: true });
  // the cord that ties it on, round under the jaw and up behind, its two ends hanging
  { const A = V.unit(V.add(V.mul(h.U, 0.9), h.F, -0.5)), o = a(-5.4, -5), kn = V.add(V.add(o, A, -9 * HS), h.N, 13.4 * HS); add('cord', ringOf(o, A, h.N, 15.2 * HS, 1.5, 22, 14.2 * HS), (q, n, v) => ({ R: SKIN, v: 0, i: mod(V.dot(V.sub(q, o), A) * 0.9 + V.dot(V.sub(q, o), h.N) * 0.5, 4) < 1.4 ? 1 : v > 0.4 ? 4 : 3, fix: 1 }), { eps: 0.4 });
    add('cordend', [ell(kn, [2.6, 2.6, 2], h, 0), cone(kn, V.add(kn, [-0.24, 1, 0.1], 11), 1.1, 1, 0), cone(kn, V.add(kn, [0.5, 1, 0.1], 7.4), 1.1, 1, 0)], (q, n, v) => ({ R: SKIN, v: 0, i: v > 0.4 ? 4 : 2, fix: 1 }), { eps: 0.4 }); }
  // the peak, down behind his neck, lagging
  { const g = p.pk * rad, d0 = V.unit(V.add(V.add(V.mul(h.F, -0.55), h.U, 1), h.N, 0.35)), dn = V.unit(V.add(V.add([-sin(g), cos(g), 0], h.N, 0.55), h.F, -0.42)), q0 = a(-7, 13, 1), q1 = V.add(q0, d0, 9), q2 = V.add(q1, V.unit(V.mix(d0, dn, 0.6)), 9), q3 = V.add(q2, V.unit(V.mix(d0, dn, 0.9)), 10), q4 = V.add(q3, dn, 8); add('peak', [K(q0, q1, 10, 7.4, 4), K(q1, q2, 7.4, 5.2, 3), K(q2, q3, 5.2, 3.4, 2), K(q3, q4, 3.4, 1.6, 1)], (q, n, v) => { const e = V.dot(V.sub(q, q0), d0); return { ...lea(q, n, v), d: abs(mod(e, 8) - 4) < 0.8 ? -1 : 0 }; }, { eps: 0.5, selfSeam: 3 }); mk.peak = q4; }
  // the neck, and the cowl: laid over the head of the hump and both shoulders, its hem cut in dags
  add('neck', [cone(ch.at(8, 30), a(-5, -3), 15, 10.4, 0)], hide(HOOD, -0.2, 12));
  const NK = [12, 44], hem = (f, u, r) => 31 - 4.6 * abs(mod(atan2(r, NK[0] - f) * 4.4 + 0.5, 2) - 1) - hypot(f - NK[0], u - NK[1], r * 0.92);   // (how far within its edge)
  add('cowl', [ell(ch.at(...BACKC), [BACK[0] + 2.4, BACK[1] + 2.4, BACK[2] + 2.4], ch, 0), cone(ch.at(-2, 25, -31), ch.at(-2, 25, 31), 19, 19, 8), ell(ch.at(9, 14), [21, 27, 32], ch, 8)], (q, n, v) => { const [f, u, r] = ch.inv(q), e = hem(f, u, r), m = lea(q, n, v - 0.12); if (e < 1.4) return { ...m, d: 1 }; if (e < 2.7) return { ...m, d: -2 }; if (abs(mod(atan2(r, NK[0] - f) * 2.2 + 0.25, 1) - 0.5) < 0.03) return { ...m, d: -1 }; return m; }, { eps: 0.6, selfSeam: 4, keep: (x, y, z) => hem(...ch.inv([x, y, z])) > 0 });
  mk.head = a(0, 3); mk.eye = a(14, 4, 5); mk.mouth = a(16, -7); mk.crown = a(-2, 19); mk.neck = ch.at(8, 40);
}

// ---------------------------------------------------------------- his arms: as thick as a man
export function paw(w, D, N, c, k) {
  const X = V.unit(V.cross(D, N)), at = (d, s, n = 0) => V.add(V.add(V.add(w, D, d * k), X, s * k), N, n * k), O = [box(at(6.4, 0), [6.4 * k, 6.6 * k, 3.4 * k], { F: D, U: X, N }, 2.4 * k, 2)];
  const fin = (b, side, L, bend, ra) => { const dir = (g) => V.unit(V.add(V.add(V.mul(D, cos(side) * cos(g)), X, sin(side) * cos(g)), N, sin(g))), m = V.add(b, dir(bend * 0.4), L * 0.52 * k), e = V.add(m, dir(bend), L * 0.48 * k); O.push(cone(b, m, ra * k, ra * 0.94 * k, 0.6), cone(m, e, ra * 0.94 * k, ra * 0.62 * k, 0)); };
  for (let i = 0; i < 4; i++) fin(at(11.4 - abs(i - 1.4) * 0.5, (i - 1.5) * 3.7), (i - 1.5) * 13 * rad, [10, 11.6, 11, 8.6][i], (18 + 110 * c) * rad, 2.05); fin(at(4, -5.6, 1), -58 * rad, 10, (20 + 50 * c) * rad, 2.3); return O;
}
// a few links hung from o, `g` degrees behind plumb
function links(o, g, n, r = 2.7) { const O = [], dn = V.unit([-sin(g * rad), cos(g * rad), 0]), X = [cos(g * rad), sin(g * rad), 0]; for (let i = 0; i < n; i++) { const c = V.add(o, dn, 3 + i * 5.4); O.push(...(i & 1 ? [cone(V.add(c, dn, -2.8), V.add(c, dn, 2.8), 1.25, 1.25, 0)] : ringOf(c, dn, X, 3.7, 1.05, 10, r))); } return O; }
function arm(S, a, add, mk) {
  const { p } = S, far = a.far, nm = far ? 'F' : 'N', dv = far ? -0.12 : 0.02, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, bs = V.unit(V.add(V.sub(d1, d2), [0, 0.001, 0])), up = V.mul(bs, -1), [X, Y] = axes(d2), w = flesh(dv, far ? 5 : 6), at = (t) => V.add(a.top, d1, t), b1 = V.unit(V.add(V.add(bs, d1, -V.dot(bs, d1)), [0, 0.001, 0])), u1 = V.mul(b1, -1), fr1 = { F: d1, U: u1, N: V.unit(V.cross(d1, u1)) }, k = far ? 0.97 : 1;
  add('arm' + nm, [ell(a.top, [16, 16.6, 15], S.ch, 0), cone(at(3), at(19), 14.6 * k, 9.6 * k, 5), cone(at(8), at(26), 12 * k, 10.4 * k, 6), ell(V.add(at(23), u1, 3), [13 * k, 8.4 * k, 9.6 * k], fr1, 5), ell(V.add(at(21), b1, 4), [14, 8.2 * k, 9.2 * k], fr1, 4), cone(at(27), a.el, 10 * k, 9.6 * k, 4), cone(a.el, V.add(a.el, d2, 11), 9.8 * k, 12.2 * k, 4), cone(V.add(a.el, d2, 11), V.add(a.wr, d2, -2), 12.2 * k, 7.6 * k, 4), cone(V.add(a.el, bs, 3), V.add(V.add(a.el, bs, 8.6), d2, -1.5), 6 * k, 2.8 * k, 3)], (q, n, v) => {
    const t1 = V.dot(V.sub(q, a.top), d1), e = V.sub(q, a.el), s = V.dot(e, bs), t2 = V.dot(e, d2), m = w(q, n, v); if (abs(t1 - UPA + 1 + s * 0.5) < 0.9 && s < 6 && t2 < 8) return { ...m, d: -1 }; if (t1 > 13 && t1 < 36 && t2 < 0 && abs(s - 7.4 + (t1 - 25) * (t1 - 25) * 0.026) < 0.9) return { ...m, d: -1 };
    if (!far && t1 > 12 && t1 < 37 && t2 < 0) { const z = V.unit(V.cross(d1, [0, 0, 1])), x = V.dot(e, z) + 1, y = mod(t1 - 13, 12); if (y < 7 && abs(x) < 7.4 && mod(x + 7.4, 4.7) < 1.2) return { ...m, d: -3, fix: 1 }; }   // (how long he was down here himself, before he was given the keys: cuts side by side, and never a stroke laid across them)
    if (t2 > 4 && t2 < 24 && abs(s - 5 + t2 * 0.34) < 0.8) return { ...m, d: -1 }; { const g = V.dot(e, X), z = V.dot(e, Y); if (t2 > 10 && t2 < 34 && abs(g * 0.6 + z * 0.3 - 3 * sin(t2 * 0.24)) < 0.7 && s > -4) return { ...m, d: -1 }; } return m; }, { selfSeam: 4 });
  // the iron on his wrist, hinged and hasped, with a hand's length of chain
  const g0 = V.add(a.wr, d2, -13), g1 = V.add(a.wr, d2, -2.6); add('cuff' + nm, [cone(g0, g1, 11.2 * k, 10 * k, 0), ...ringOf(g0, X, Y, 11 * k, 1.7, 16), ...ringOf(g1, X, Y, 9.8 * k, 1.7, 16)], (q, n, v) => { const t = V.dot(V.sub(q, g0), d2), g = atan2(V.dot(V.sub(q, a.el), X), V.dot(V.sub(q, a.el), Y)) / rad; if (abs(t - 5.2) < 1.7 && abs(mod(g + 10, 45) - 22) < 6) return { R: IRON, v: 0, i: v > 0.4 ? 5 : 3, fix: 1 }; return { ...iron(0.12 + dv, 0.44, 21, 0.68)(q, n, v), d: abs(t - 1.6) < 0.7 || abs(t - 8.8) < 0.7 ? -2 : 0 }; }, { eps: 0.45 });
  { const o = V.add(V.add(a.wr, d2, -8), [0, 1, 0], 9), own = !far && p.hook === 2; add('stub' + nm, links(o, p.cw * (far ? 0.8 : 1), own ? 5 : !far && p.hook === 1 ? 2 : 4), iron(0.2 + dv, 0.5, 22, 0.8), { eps: 0.4 }); if (own) { const g = p.cw * rad; hookIn(add, V.add(o, [-sin(g), cos(g), 0], 31), p.cw * 1.15, mk); } }
  const flip = (q) => q && V.unit([q[0], -q[1], q[2]]), D = flip(p['d' + nm]) || d2, pal = flip(p['p' + nm]) || V.unit(V.cross([0, 0, 1], D)), Nn = V.unit(V.add(pal, D, -V.dot(pal, D))), c = p['c' + nm], O = V.add(a.wr, D, -0.6), Xh = V.unit(V.cross(D, Nn)), open = c < 0.5;
  add('hand' + nm, open ? paw(O, D, Nn, c, HK * k) : hand(O, D, Nn, c, HK * k, { thin: 1.24 }), (q, n, v) => { if (open) return flesh(0.08 + dv, 26)(q, n, v); const e = V.sub(q, O), t = V.dot(e, D) / (HK * k), s = V.dot(e, Xh) / (HK * k), kn = t > 7.4 && c > 0.6 && abs(s) < 5.6, cut = kn && abs(Xh[2]) < 0.5 && abs(mod(s + 1.5, 3) - 1.5) > 1, m = flesh(0.1 + dv, 26)(q, n, v); return cut ? { ...m, d: -2 } : t > 8.6 && t < 11.8 && kn ? { ...m, v: m.v + 0.14 } : m; }, { eps: 0.4, selfSeam: 1.2, ao: 0.6 });
  mk['hand' + nm] = V.add(V.add(a.wr, D, 9 * HK), Nn, 3);
  if (far && p.coal) add('fire', [ell(V.add(mk.handF, Nn, 4), [8.6, 7.4, 8], S.bl, 0), ell(V.add(V.add(mk.handF, Nn, 6), D, -7), [5.6, 5, 5], S.bl, 1), ell(V.add(V.add(mk.handF, Nn, 5), D, 8), [5, 4.6, 5], S.bl, 1)], (q, n, v) => { const k = noise(q[0] * 0.24, q[1] * 0.26, 17); return { R: FIRE, v: 0, i: k > 0.6 ? 1 : v > 0.6 ? 5 : v > 0.36 ? 4 : 3, fix: 1 }; }, { eps: 0.4, noShadow: true });   // a fistful of what he burns
  if (!far && p.hook === 1) hookIn(add, mk.handN, p.ha, mk); if (!far && p.hook === 3) hookIn(add, S.bl.at(8, -11, 33), p.sw * 0.7, mk);
}
// the meat hook, hanging from his fist by its eye: a shank, a bend, a point
export function hookOf(o, ang, z = 0) { const g = ang * rad, dn = V.unit([-sin(g), cos(g), 0]), X = V.unit([cos(g), sin(g), z]), q = (t, s) => V.add(V.add(o, dn, t), X, s), L = [q(3, 0), q(14, 0)]; for (let i = 0; i <= 9; i++) { const b = (180 - i * 25) * rad; L.push(q(18 - 9.4 * sin(b + PI) * 1.02, 9 + 9.4 * cos(b))); } return [...ringOf(q(0, 0), dn, X, 3, 1.3, 10), ...L.slice(1).map((e, i) => cone(L[i], e, i > 8 ? 2.4 - (i - 8) * 0.7 : 2.4, i > 7 ? max(0.5, 2.4 - (i - 7) * 0.7) : 2.4, 0.4))]; }
function hookIn(add, o, ang, mk) { add('hook', hookOf(o, ang), (q, n, v) => ({ R: STEEL, v: v * 0.95 + 0.04 + glint(n, 12) * 0.4, cuts: [0.1, 0.24, 0.42, 0.6, 0.78, 0.94] }), { eps: 0.35 }); mk.tip = V.add(o, [0, 1, 0], 20); }

// ---------------------------------------------------------------- below the belt
function legs(S, l, far, add) {
  const nm = far ? 'F' : 'N', dv = far ? -0.2 : 0, d1 = V.unit(V.sub(l.kn, l.top)), d2 = V.unit(V.sub(l.an, l.kn)), fr = l.fr, [X, Y] = axes(d2), a = (f, u, r = 0) => fr.at(f, u, r), rag = (g) => 13 + 5 * abs(mod(g * 3.2 + (far ? 1 : 0), 2) - 1);
  add('breech' + nm, [cone(l.top, V.add(l.kn, d1, -3), 18.4, 14, 0), cone(V.add(l.kn, d1, -4), V.add(l.kn, d2, 20), 13.6, 12.6, 5)], (q, n, v) => { const t = V.dot(V.sub(q, l.kn), d1), s = V.dot(V.sub(q, l.kn), fr.N), e = V.sub(q, l.kn), t2 = V.dot(e, d2), g = atan2(V.dot(e, X), V.dot(e, Y)), m = { R: HOSE, v: v * 1.05 + dv + 0.16 + (noise(t * 0.09, q[2] * 0.1 + q[0] * 0.05, far ? 5 : 6) - 0.5) * 0.16, cuts: CH }; if (t2 > rag(g) - 1.6) return { ...m, d: 1 }; if (hypot(t + 12, s - 4) < 6.4 && !far) return { ...m, R: STRAP, d: hypot(t + 12, s - 4) > 5.2 ? -1 : 0 }; return { ...m, d: [-20, -7, 5].some((j) => abs(t - j - s * 0.24) < 0.9) ? -1 : 0 }; }, { keep: (x, y, z) => { const e = V.sub([x, y, z], l.kn), t = V.dot(e, d2); return t < 4 || t < rag(atan2(V.dot(e, X), V.dot(e, Y))); } });
  add('shin' + nm, [cone(V.add(l.kn, d2, 4), V.add(l.kn, d2, 16), 11, 12, 0), cone(V.add(l.kn, d2, 16), V.add(l.an, d2, -2), 12, 7.6, 4)], (q, n, v) => { const t = V.dot(V.sub(q, l.kn), d2), s = V.dot(V.sub(q, l.kn), fr.F), m = flesh(dv, 31)(q, n, v); return abs(s - 4.5 + t * 0.12) < 0.8 && t > 16 ? { ...m, d: -1 } : m; });
  // the iron on his ankle, with two links to it
  const g0 = V.add(l.an, d2, -11), g1 = V.add(l.an, d2, -4); add('gyve' + nm, [cone(g0, g1, 10.6, 10.2, 0), ...ringOf(g0, X, Y, 10.4, 1.7, 14), ...ringOf(g1, X, Y, 10, 1.7, 14)], (q, n, v) => ({ ...iron(0.12 + dv, 0.44, 33, 0.66)(q, n, v), d: abs(V.dot(V.sub(q, g0), d2) - 3.4) < 1 ? -1 : 0 }), { eps: 0.45 });
  // his foot, bare: a heel, a high instep, five toes
  const toes = Array.from({ length: 5 }, (_, i) => { const r = (far ? 1 : 1) * (6.2 - i * 3.2), f = [16.4, 17.4, 16.6, 15, 12.6][far ? i : 4 - i]; return cone(a(f - 6, -6.6, r), a(f, -8, r * 1.12), i === (far ? 0 : 4) ? 3 : 2.5, i === (far ? 0 : 4) ? 2.8 : 2.2, 0.8); });
  add('foot' + nm, [ell(a(-5, -5), [7.4, 6.6, 6.8], fr, 0), cone(a(-2, 0), a(9, -6), 7.4, 5, 5), cone(a(2, -5.4, 3), a(11, -7, 4.4), 5.4, 4, 4), cone(a(2, -5.4, -3), a(11, -7, -4.4), 5.4, 4, 4), ...toes], (q, n, v) => { const [f, u, r] = fr.inv(q), m = flesh(dv + 0.03, 34)(q, n, v); const nail = f > (far ? 14 : 14) - abs(r) * 0.2 && u > -7 && n[1] < -0.2; return nail ? { ...m, d: 1 } : { ...m, d: abs(u + 6.4) < 0.7 && f < -2 ? -1 : 0 }; }, { eps: 0.45, selfSeam: 1.4, keep: (x, y, z) => fr.inv([x, y, z])[1] > -AH + 0.2 });
}
// the apron: tarred hide, stiff, from the belt to his shins, in broad folds; a knee that comes forward takes it along. And the keys
function apron(S, add, mk) {
  const { pel, bl, p } = S, N = 9, A0 = -62, A1 = 50, ang = (i) => (A0 + ((A1 - A0) * i) / (N - 1)) * rad, L = 40, O = pel.at(2, 0), F = [cos(p.yaw * rad), 0, sin(p.yaw * rad)], R = [-F[2], 0, F[0]], inn0 = [0, 0.5, 1, 0, 0, 1, 0, 0.8, 0], is = Array.from({ length: N }, (_, i) => i), D = (a) => V.add(V.mul(F, cos(a)), R, sin(a));
  const A = is.map((i) => bl.at(4 + cos(ang(i)) * 25, -13, sin(ang(i)) * 27)), hm = [0, 3, -2, 2, 5, 1, 3, -3, 1], B = is.map((i) => { const a = ang(i), f = cos(a), r = sin(a), k = 1 - inn0[i] * 0.2; return [O[0] + F[0] * f * 28 * k + R[0] * r * 29 * k - p.sag * (0.7 + 0.4 * (1 - abs(f))), min(-5, O[1] + L + hm[i] - abs(p.sag) * 0.2), O[2] + F[2] * f * 28 * k + R[2] * r * 29 * k]; });
  const over = (A, B, a, m) => { let go = 0; for (const l of [S.lN, S.lF]) { const k = l.kn[1] > B[1] ? V.mix(l.top, l.kn, clamp((B[1] - l.top[1]) / ((l.kn[1] - l.top[1]) || 1))) : l.kn, t = clamp((k[1] - A[1]) / ((B[1] - A[1]) || 1), 0.45, 1), z = V.dot(V.sub(k, V.mix(A, B, t)), V.cross([0, 1, 0], D(a))); if (abs(z) > 24) continue; go = max(go, (V.dot(V.sub(k, V.mix(A, B, t)), D(a)) + m) / t); } return min(go, 22 + 18 * clamp(D(a)[2] * 1.6, 0, 1)); };
  const g = B.map((b, i) => max(0, over(A[i], b, ang(i), 2 + 16 * clamp(D(ang(i))[2] * 1.5, 0, 1) - inn0[i] * 3))); for (let k = 0; k < 3; k++) for (let i = 0; i < N; i++) g[i] = max(g[i], 0.46 * ((g[i - 1] ?? g[i]) + (g[i + 1] ?? g[i]))); const E = B.map((b, i) => (g[i] > 0 ? V.add(V.add(b, D(ang(i)), g[i]), [0, -1, 0], g[i] * 0.2) : b));
  const T = is.map((i) => { const c = cone(A[i], E[i], 4, 3.6, 4); c.i = i; return c; }), w = hide(TAR, -0.08, 7, CT), web = []; for (let i = 0; i < N - 1; i++) for (const t of [0.3, 0.5, 0.68, 0.84, 1]) web.push(cone(V.mix(A[i], E[i], t), V.mix(A[i + 1], E[i + 1], t), t === 1 ? 3 : 3.4, t === 1 ? 3 : 3.4, t === 1 ? 1.5 : 4));
  const side = (q, k, t) => { const c = V.add(k.a, k.d, clamp(t)), n = V.sub(T[min(N - 1, k.i + 1)].a, T[max(0, k.i - 1)].a), m = V.unit([n[0], 0, n[2]]); return V.dot(V.sub(q, c), m); };
  add('apron', [...T, ...web], (q, n, v) => { const k = nearest(T, q), t = along(k, q), e = V.sub(q, V.add(O, [0, 1, 0], 20)), inn = V.dot(n, e) < -3; if (inn) return { R: TAR, v: v * 0.4, cuts: CT, d: -1 }; const flat = V.unit(V.add(V.unit([e[0], 0, e[2]]), [0, 1, 0], 0.1)), m = V.unit(V.add(flat, n, 0.45)), v2 = turned(v, n, m, 1), s = side(q, k, t), edge = (k.i === 0 && s < 1) || (k.i === N - 1 && s > -1), x = k.i + s / 9;
    if (edge) return { ...w(q, n, v2), d: 1 }; if (t > 0.965) return { ...w(q, n, v2), d: 1 };
    { const px = abs(x - 5.4) * 9, py = abs(t - 0.62) * 40; if (px < 8 && py < 7) { const on = px > 6.4 || py > 5.4; return { R: STRAP, v: v2 + 0.12, cuts: CH, d: on ? (mod(q[1] + q[0], 4) < 1.6 ? 1 : -2) : 0 }; } }   // (a patch, cobbled on)
    if (inn0[k.i] > 0.7 && t > 0.2 && abs(s) < 1 + 1.4 * t) return { ...w(q, n, v2 - 0.14), d: -1 }; return w(q, n, v2); }, { selfSeam: 2.6 });
  mk.hem = E[4];
  // every key of the place, at his near hip on a ring as big as a plate, swinging
  const o = p.kr ? V.add(V.add(S.aN.wr, S.aN.d, 11), [0, 1, 0], 4) : bl.at(-4, -12, 32), g2 = p.sw * rad, dn = V.unit([-sin(g2), cos(g2), 0.06]), X = V.unit(V.cross(dn, [0, 0, 1])), q0 = (t, s, z = 0) => V.add(V.add(V.add(o, dn, t), X, s), [0, 0, 1], z);
  add('keyring', [...ringOf(q0(10, 0), dn, X, 8.4, 1.5, 16), cone(q0(-2, 0), q0(3, 0), 2.2, 2, 0)], iron(0.24, 0.5, 35, 0.9), { eps: 0.35 });
  [[-58, 19, 1], [-26, 23, 0], [2, 21, 1], [30, 24, 1], [60, 18, 0]].forEach(([a, l, gold], i) => { const an = a * rad, r = q0(10 + 8.4 * cos(an), -8.4 * sin(an), i & 1 ? 1.4 : -1), d = V.unit(V.add(V.mul(dn, cos(an * 0.5)), X, -sin(an * 0.5))), x = V.unit(V.cross(d, [0, 0, 1])), at = (t, s) => V.add(V.add(r, d, t), x, s), R = gold ? GOLD : IRON; key(add, 'key' + i, at, d, x, l, R); });
  mk.keys = q0(24, 0);
}
export function key(add, nm, at, d, x, l, R) { add(nm, [...ringOf(at(3, 0), d, x, 3.2, 1, 10), cone(at(6.4, 0), at(l, 0), 1.1, 1.1, 0), cone(at(l - 5, 0), at(l - 5, 4.4), 0.9, 0.9, 0), cone(at(l - 1, 0), at(l - 1, 5), 1.05, 1.05, 0)], (q, n, v) => ({ R, v: v * 0.95 + 0.14 + glint(n, 12) * 0.4, cuts: R.length > 5 ? [0.14, 0.3, 0.5, 0.72, 0.94] : [0.2, 0.4, 0.6, 0.85] }), { eps: 0.35 }); }

// ---------------------------------------------------------------- cages: the ones of the place, and the little one on his back
// o the middle of its floor, fr its axes (U up), r its half width, h its height to the ring; what: { bars, w (how thick), open (its door swung), n hoops }
export function gibbet(o, fr, r, h, { bars = 8, w = 1.5, dome = 0.3, hoops = [0, 0.36, 0.7], ry = r } = {}) {
  const at = (f, u, s) => V.add(V.add(V.add(o, fr.F, f), fr.U, u), fr.N, s), O = [], y1 = h * (1 - dome), ring = (u, k = 1, ww = w) => ringOf(at(0, u, 0), fr.F, fr.N, r * k, ww, 22, ry * k);
  hoops.forEach((t, i) => O.push(...ring(h * t, 1, i ? w * 1.15 : w * 1.7)));
  for (let i = 0; i < bars; i++) { const a = ((i + 0.5) / bars) * 2 * PI, c = cos(a) * r, s = sin(a) * ry; O.push(cone(at(c, 0, s), at(c, y1, s), w, w, 0)); let was = at(c, y1, s); for (const [k, t] of [[0.86, 0.42], [0.56, 0.76], [0.16, 0.98]]) { const q = at(c * k, y1 + (h - y1) * t, s * k); O.push(cone(was, q, w, w * 0.92, 0)); was = q; } }
  O.push(ell(at(0, h, 0), [r * 0.2, w * 1.4, r * 0.2], fr, 0), ...ringOf(at(0, h + w * 3, 0), fr.U, fr.F, w * 2.4, w * 0.9, 12)); return O;
}
function pack(S, add, mk) {
  const { ch, p } = S, o0 = ch.at(BACKC[0] - BACK[0] - 1.5, 5), U = V.unit(V.add(V.add(V.mul(ch.F, -1), [0, -1, 0], 0.55), [sin(p.cr * rad), 0, 0], -1)), F0 = V.unit(V.add(ch.U, U, -V.dot(ch.U, U))), N0 = V.unit(V.cross(F0, U)), N = N0[2] < 0 ? V.mul(N0, -1) : N0, fr = { F: F0, U, N }, at = (f, u, r) => V.add(V.add(V.add(o0, F0, f), U, u), N, r), R = 17, Hh = 38;
  add('floorc', [cone(at(0, -2, 0), at(0, 0.4, 0), R, R, 0)], (q, n, v) => ({ R: STRAP, v: v + 0.04, cuts: CH }));
  if (p.cage < 2) { // the rat: a hunched back, a head, an ear, an eye, a tail out through the bars
    const z = 13; add('rat', [ell(at(9.6, 5, z), [5, 4.6, 3.4], fr, 0), cone(at(12.6, 6.6, z - 1), at(17.6, 5.4, z - 1), 3, 1.1, 1.6), ell(at(12, 10.2, z + 0.6), [2.1, 2.5, 1], fr, 0)], (q, n, v) => { const e = V.sub(q, at(14.6, 7.2, z + 2)); return hypot(e[0], e[1]) < 0.8 ? { R: FIRE, v: 0, i: 3, fix: 1 } : { R: FUR, v: v * 0.9 + 0.62, cuts: CH }; }, { eps: 0.4 });
    add('tail', [cone(at(2, 3, z), at(1, -1, z + 6), 1.2, 1.1, 0), cone(at(1, -1, z + 6), at(3, -9, z + 7), 1.1, 1, 0), cone(at(3, -9, z + 7), at(6.4, -11, z + 7), 1, 0.8, 0)], (q, n, v) => ({ R: SKIN, v: v + 0.1, cuts: C7 }), { eps: 0.4 }); }
  const cd = at(-3.4, 1, 15), cu = V.unit(V.add(U, [0, -1, 0], 1.2)), cp = (t) => V.add(cd, cu, t);   // the candle, upright in the middle of what is seen
  add('stub', [cone(cp(0), cp(10), 2.8, 2.5, 0)], (q, n, v) => ({ R: WAX, v: v + 0.3, cuts: [0.3, 0.7] }), { eps: 0.4 });
  if (p.lit) add('wick', [cone(cp(13), V.add(cp(20 + sin(p.ph * 2) * 1.2), [-p.cw * 0.04, 0, 0]), 2.9, 0.7, 0)], (q) => { const u = V.dot(V.sub(q, cp(13)), cu); return { R: FIRE, v: 0, i: u < 1.6 ? 5 : u < 4.6 ? 4 : 3, fix: 1 }; }, { eps: 0.35, noShadow: true });
  add('gloom', [cone(at(0, 2, 0), at(0, 24, 0), R - 2.4, R - 2.4, 0), ell(at(0, 25, 0), [R - 2.6, 9, R - 2.6], fr, 0)], (q) => { const e = V.sub(q, cp(16)), l = hypot(e[0], e[1]); return p.lit ? { R: COAL, v: 0, i: l < 6 ? 4 : l < 8.6 ? 2 : 0, fix: 1 } : { R: SOOT, v: 0, i: 0, fix: 1 }; }, { eps: 0.5, noShadow: true, through: 1, keep: (x, y, z) => V.dot(V.sub([x, y, z], o0), N) < -4 || true });
  add('cage', gibbet(o0, fr, R, Hh, { bars: 8, w: 1.06, dome: 0.32, hoops: [0, 0.68] }), (q, n, v) => { const [, u] = [0, V.dot(V.sub(q, o0), U)]; return u < 2.6 ? { R: IRON, v: 0, i: v > 0.62 ? 5 : v > 0.36 ? 3 : 1, fix: 1 } : { R: IRON, v: 0, i: v > 0.56 ? 5 : v > 0.3 ? 4 : 3, fix: 1 }; }, { eps: 0.3, noShadow: true });
  mk.lamp = at(-3, 19, 0); mk.top = at(0, Hh, 0);
}

export const CAGE = { r: 21, h: 78 };   // the cages of the place: a man stands up in one
export const caging = (dv = 0) => (q, n, v) => iron(0.16 + dv, 0.5, 61, 0.7)(q, n, v);
// one of them before him, or down over his own head
function caged(S, add) {
  const { p, hd } = S;
  if (p.bar) { const [x, up, a] = p.bar, g = a * rad, fr = { F: [cos(g), sin(g), 0], U: [sin(g), -cos(g), 0], N: [0, 0, 1] }, o = [x, -2 - up, 20]; add('gate', gibbet(o, fr, CAGE.r, CAGE.h, { bars: 9, w: 1.5 }), caging(0.04), { eps: 0.4, noShadow: true }); add('plate', [ell(o, [CAGE.r - 1, 2.4, CAGE.r - 1], fr, 0)], caging(-0.1), { eps: 0.4, noShadow: true }); }
  if (p.jam) { const fr = frameOf(hd.at(0, 0), p.yaw, p.hd * 0.6 - 6, [0, 0, 0], p.hr * 1.3), o = fr.at(1, -30 + (1 - p.jam) * 44); add('gate', gibbet(o, fr, 23, 58, { bars: 9, w: 1.3, dome: 0.3, hoops: [0, 0.46, 0.7] }), caging(0.1), { eps: 0.4, noShadow: true }); }
}

// ---------------------------------------------------------------- the lantern: as big as a man's trunk, six sides of horn in an iron frame, a spike under it. o its ring, d the way it hangs from there
// lit: 0 dark, 1 burning; how: 0 whole, 1 what is left of it (the frame, a red wick, oil afire on the iron)
export const LANT = { ring: 0, cap: 7, top: 15, foot: 36, tip: 42 };
export function lantern(add, o, d, lit = 1, how = 0, ph = 0) {
  const X = V.unit([d[1], -d[0], 0]), N = V.unit(V.cross(d, X)), fr = { F: X, U: V.mul(d, -1), N: N[2] < 0 ? V.mul(N, -1) : N }, at = (t, s, n = 0) => V.add(V.add(V.add(o, d, t), X, s), fr.N, n), hex = (r, t, k = 0) => Array.from({ length: 6 }, (_, i) => { const a = (i * 60 + 12 + k) * rad; return at(t, r * cos(a), r * sin(a)); }), I = iron(0.12, 0.42, 51, 0.72), loop = (P, w) => P.map((q, i) => cone(q, P[(i + 1) % 6], w, w, 0));
  add('lring', ringOf(at(2, 0), d, X, 4, 1.4, 12), I, { eps: 0.4 });
  const T = hex(12, LANT.top), B = hex(11, LANT.foot - 3); add('lcap', [cone(at(LANT.cap, 0), at(LANT.top - 1, 0), 3.4, 11.6, 0), ...loop(T, 1.9)], (q, n, v) => { const t = V.dot(V.sub(q, o), d); return { ...I(q, n, v), d: abs(t - 10.5) < 0.7 ? -2 : 0 }; }, { eps: 0.45, keep: (x, y, z) => V.dot(V.sub([x, y, z], o), d) < LANT.top + 2.2 });
  add('lfoot', [ell(at(LANT.foot - 1, 0), [11, 3.6, 11], fr, 0), ...loop(B, 1.9), cone(at(LANT.foot + 1, 0), at(LANT.tip, 0), 6, 1, 2)], I, { eps: 0.45 });
  const posts = how ? [0, 1, 3, 4] : [0, 1, 2, 3, 4, 5]; add('lposts', posts.map((i) => (how && i === 4 ? cone(B[i], V.mix(B[i], T[i], 0.5), 1.5, 0.9, 0) : how && i === 1 ? cone(T[i], V.add(V.mix(B[i], T[i], 0.5), fr.N, 4), 1.5, 1, 0) : cone(T[i], B[i], 1.1, 1.1, 0))), I, { eps: 0.4, noShadow: true });
  if (!how) add('horn', [cone(at(LANT.top + 1, 0), at(LANT.foot - 3, 0), 10.2, 9.8, 0)], (q) => { const e = V.sub(q, o), t = V.dot(e, d), s = V.dot(e, X); if (!lit) return { R: WAX, v: 0, i: abs(s) < 3 ? 1 : 0, fix: 1 }; const y = (t - 27) / 9, x = s / 5.4, k = hypot(x, y - 0.12 * sin(ph * 2)); return { R: FIRE, v: 0, i: k < 0.62 ? 5 : k < 1.1 ? 4 : k < 1.8 ? 3 : 2, fix: 1 }; }, { eps: 0.4, noShadow: true, keep: (x, y, z) => { const t = V.dot(V.sub([x, y, z], o), d); return t > LANT.top && t < LANT.foot - 2; } });
  else { const fl = (s, n, l, r, w) => cone(at(LANT.foot - 4, s, n), at(LANT.foot - 4 - l, s + w, n), r, 0.8, 0), k = (ph & 1) * 3; add('lwick', [fl(0, 3, 13 - k, 4.6, 1 - k * 0.6), fl(-6, 0, 8 + k, 3.2, -1), fl(6, 0, 7 + k * 0.6, 3, 1.4)], (q) => { const t = LANT.foot - 3 - V.dot(V.sub(q, o), d); return { R: FIRE, v: 0, i: t < 2.4 ? 4 : t < 6 ? 3 : t < 10 ? 2 : 1, fix: 1 }; }, { eps: 0.4, noShadow: true }); }
  return at(27, 0);
}
export function chainOf(add, nm, a, b) { const d = V.unit(V.sub(b, a)), L = V.len(V.sub(b, a)), n = max(1, round(L / 5.6)), X = V.unit([d[1], -d[0], 0]), O = []; for (let i = 0; i < n; i++) { const c = V.add(a, d, (i + 0.5) * L / n); O.push(...(i & 1 ? [cone(V.add(c, d, -2.6), V.add(c, d, 2.6), 1.3, 1.3, 0)] : ringOf(c, d, X, 3.8, 1.1, 10, 2.6))); } add(nm, O, iron(0.2, 0.5, 52, 0.85), { eps: 0.4 }); }

// ---------------------------------------------------------------- a picture of him
// what his own fire does to whatever of him stands near it and looks its way, in the shade: the dark of it goes red
function warm(mat, fb, k) { return (q, n, v) => { const m = mat(q, n, v); if (m.fix || !k) return m; const e = V.sub(fb, q), l = V.len(e); if (l > 44 * k) return m; const w = V.dot(n, e) / (l || 1) * (1 - l / (52 * k)); return w > 0.42 && v < 0.5 ? { R: HEAT, v: 0, i: w > 0.62 ? 4 : 3, fix: 0 } : w > 0.24 && v < 0.4 ? { R: HEAT, v: 0, i: 2 } : m; }; }
export function build(p) {
  const S = solve(p), G = [], mk = {}, fb = S.bl.at(36, 5), add = (name, solids, mat, o = {}) => { G.push({ name, solids, mat: /^(fire|wick|bars|mouth)$/.test(name) ? mat : warm(mat, fb, p.fire ? (p.fire > 1 ? 1.25 : 0.95) : 0), ...o }); };
  back(S, add, mk); stove(S, add, mk); head(S, add, mk); legs(S, S.lN, 0, add); legs(S, S.lF, 1, add); apron(S, add, mk); arm(S, S.aN, add, mk); arm(S, S.aF, add, mk); if (p.cage) pack(S, add, mk); if (p.bar || p.jam) caged(S, add);
  if (p.lan) { const o = V.add(mk.handF, [0, 1, 0], p.lan), d = [0, 1, 0]; chainOf(add, 'chain', mk.handF, o); lantern(add, o, d); }   // (for a still: in the fight it is drawn live)
  return { S, G, mk };
}
const num = (c) => (typeof c === 'number' ? c : C(c)), STEP = stepUp([IRON, SKIN, HOOD, TAR, HOSE, STRAP]); export const KEEP = new Set([...FIRE.slice(1), ...GOLD.slice(3), IRON[5]].map(num));
export function paint(p) {
  const { G, mk } = build(p), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); clipBelow(L, OY + 1); F.finish(); settle(L, KEEP); crumbs(L, 60);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [round(q[0]), round(q[1])]; return { layers: { body: L }, at };
}
void lerp; void floor;
