// The Starless Seer, made again: the figure (tools/art/bosses/observatory.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the astronomer of Velscour's court, and the reason there are no stars over his dome: he took them down one by one and sewed them into the lining of
// his cloak. He looked so long for what lies in the dark between them that it looked back, and came to stay: on his shoulders, where a head should be, there
// is an eclipse, a black ball with the light of what it hides standing out round it. The one bright bead on its rim is all he has for an eye. A great white
// cloak with the night inside; the dark-red coat and the gold of his master's court; long legs in ivory hose; and he walks on the air as another man walks on
// a stair, a star alight under each sole. He fights with his telescope: shut, as long as his arm; run out, longer than he is. At half his life the stars
// in the lining go out, what is behind his face burns red, and the night begins to climb the cloak from the hem.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs), and a cloth that hangs on them (_seer_cloth.mjs). Space: x right, y down, z toward the eye, the
// floor at y = 0, facing +x. A part's own space is [f, u, r]: ahead, up, out to his near side.
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim, hand } from './_figure.mjs';

import { crumbs } from './_abbess.mjs';
import { veeAt } from '../heraldry.mjs';
import { sheet, fine, wave, FOLDS } from './_seer_cloth.mjs';

export const W = 560, H = 330, OX = 260, OY = 290;
const INKN = C('#140d1f') | 0;
const Pic = stage(W, H, OX, OY), DIM = { W, H, OX, OY }, { sin, cos, abs, max, min, PI, hypot, floor, round, atan2 } = Math;
const FG = PAL.FOES_GARRISON_RAW, FD = PAL.FOES_DEAD_RAW, B2 = PAL.BOSSES_2, EN = PAL.ENV, PH = PAL.PHOBOS;
export const WHITE = FG.linen, NIGHT = EN.sky, COAT = FG.wine, GOLD = EN.gold, BRASS = FG.brass, HOSE = B2.vellum, SKIN = FD.skin, SHOE = PH.black, HIDE = EN.carpet, ICE = EN.ice, MOON = EN.moon, STAR = PH.spark, FIRE = EN.flame, RED = EN.glassR;
const CC = [0.14, 0.34, 0.58, 0.84], CW = [0.13, 0.3, 0.54, 0.8], CB = [0.12, 0.26, 0.42, 0.6, 0.78, 0.93], CG = [0.14, 0.32, 0.54, 0.76, 0.94], CH = [0.06, 0.16, 0.3, 0.48, 0.66, 0.88], CS = [0.1, 0.28, 0.5, 0.74];

// ---------------------------------------------------------------- the pose
// hip [x, height] (he stands `BASE.fN[1]` off the floor); yaw, lean, bend (how much further his breast tips than his loins), twist; breath
// fN fF: the feet [x, lift, z]; tN tF toes turned out; kN kF the foot tipped, toes down; sN sF: the star under each sole (0 none, 1, 2)
// the telescope: G the place on its barrel that all is measured from [x, height, z]; wa how far up its thin end points (0 ahead, 90 up, 180 behind), wc how far
//   round to the eye; ext how far it is run out (0 to 1); gN gF how far along the barrel his hands are; null: off it; lens 0 dark, 1 alight, 2 ablaze; tel 0: he has none
// hN hF: a hand that has hold of nothing [x, height, z]; eN eF where the elbows go; cN cF how far shut; dN pN dF pF its way and its palm's
// the cloak: hold 1: his near hand has its edge, holdF: his far one; back: its near edge is thrown back over the shoulder
//   shut: both edges drawn together before him; wind: and wound about him, the hem farther round than the throat; spin: flung out and round; low: a floor it lies on [0: none]
// the head: bx [x, up] where it has got to off its place; cor what stands round it (0 nothing, 1 calm, 2 flaring); eye where on its rim the bead is, in degrees
//   (0 ahead, 90 up); es how big (0 to 3); slip how far the black has slid off what it hides; nb 1: it is not there
// the collar: tuck 1: folded up about the head like a bud; droop: gone soft
// two: the second half of him; ph: where the light round his head is in its flicker; stars: how many of the lining's are left (0 to 1); soak: how far the night has climbed
export const BASE = { hip: [-4, 88], yaw: 38, lean: 1, bend: -5, twist: 0, breath: 0, fN: [-13, 8, 12], fF: [13, 16, -10], tN: 14, tF: -14, kN: 6, kF: 4, sN: 1, sF: 1, knee: 0.3,
  G: [32, 92, -18], wa: -66, wc: -62, ext: 0.4, gN: null, gF: 0, hN: [20, 104, 22], hF: null, eN: [-0.3, -1, 0.6], eF: [-0.4, -1, -0.5], cN: 0.9, cF: 1, dN: [0.9, 0.3, -0.3], pN: [-0.3, -0.2, -0.9], dF: null, pF: null, lens: 1, tel: 1,
  hold: 1, holdF: 0, back: 0, backF: 0, shut: 0, wind: 0, spin: 0, tuck: 0, droop: 0, low: null, lap: 0, bx: [0, 0], cor: 1, eye: 20, es: 1, slip: 0, nb: 0, two: 0, ph: 0, stars: 1, soak: 0, cl: null };
export const P = (o) => ({ ...BASE, ...o });
export const UPA = 33, FOA = 31, THI = 39, SHI = 37, AH = 7, SH = 38, HB = 58, BALL = 10.5, HK = 0.8, TUBE = [-33, 22], DRAW = 28;
export const NOSE = (e) => TUBE[1] + 3 * (3 + DRAW * e) - 3 + 6;   // how far from the grip its thin end is

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean), ch = frameOf(pel.at(0, 5, 0), p.yaw + p.twist, p.lean + p.bend), b = p.breath * 0.7, hw = (h) => [h[0], -h[1], h[2]];
  const sN = ch.at(-1, SH + b, 16), sF = ch.at(-1, SH + b, -16), a = p.wa * rad, s = p.wc * rad, d = [cos(a) * cos(s), -sin(a), cos(a) * sin(s)], G = hw(p.G);
  const arm = (top, g, h, e, far) => { const side = [e[0], -e[1], e[2]]; let w = hw(h), D = null, N = null; if (g !== null && g !== undefined) { const on = V.add(G, d, g); N = [0, 0, far ? 1 : -1]; N = V.unit(V.add(N, d, -V.dot(N, d))); D = V.unit(V.cross(d, N)); if (V.dot(D, V.sub(on, top)) < 0) D = V.mul(D, -1); D = V.unit(V.add(D, d, 0.24 * Math.sign(V.dot(d, V.sub(on, top)) || 1))); w = V.add(V.add(on, D, -7 * HK), N, -(5.6 + 2.2)); } const k = ik3(top, w, UPA, FOA, side); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)), D, N, off: V.len(V.sub(k.end, w)), far }; };
  const leg = (f, s2, t, k) => { const top = pel.at(-1, -3, s2 * 7.5), an = [f[0], -(AH + f[1]), f[2]], q = ik3(top, an, THI, SHI, [1, 0.1, s2 * p.knee]); return { top, kn: q.mid, an: q.end, fr: frameOf(q.end, p.yaw * 0.7 + t, k), off: V.len(V.sub(q.end, an)) }; };
  const hd = ch.at(3, HB + b, 0), S = { p, SH: SH + b, pel, ch, sN, sF, d, G, hd: [hd[0] + p.bx[0], hd[1] - p.bx[1], hd[2] + 4], aN: arm(sN, p.gN, p.hN || [20, 90, 24], p.eN, 0), aF: arm(sF, p.gF, p.hF || [30, 90, -24], p.eF, 1), lN: leg(p.fN, 1, p.tN, p.kN), lF: leg(p.fF, -1, p.tF, p.kF) }; return S;
}
// what the cloak lies on, and what has hold of it
const limb = (a, r) => [cone(a.top, a.el, r, r * 0.8, 0), cone(a.el, V.add(a.wr, a.d, 3), r * 0.8, r * 0.8, 0)];
export const bodies = (S, wide = 0) => { const { ch, pel } = S; return [ell(ch.at(0, 28), [10, 15, 15.5], ch, 0), cone(ch.at(-1, 22), pel.at(0, 0), 10.5, 10.5, 0), cone(ch.at(-1, S.SH - 2, 12), ch.at(-1, S.SH - 2, -12), 6.5, 6.5, 0), cone(pel.at(0, -2), pel.at(0, -30), 13, 17, 0), ...limb(S.aN, wide || 6.6), ...limb(S.aF, 6.6), cone(S.lN.top, S.lN.kn, 8, 6.5, 0), cone(S.lN.kn, S.lN.an, 6.5, 5, 0), cone(S.lF.top, S.lF.kn, 8, 6.5, 0), cone(S.lF.kn, S.lF.an, 6.5, 5, 0)]; };
export const pins = (S, p) => { const O = []; if (p.hold) { const q = V.add(S.aN.wr, S.aN.d, 5); O.push([0, 5, q, 0.9 * p.hold], [1, 5, V.add(q, [0, 0, 2]), 0.3 * p.hold]); } if (p.holdF) { const q = V.add(S.aF.wr, S.aF.d, 5); O.push([16, 5, q, 0.9 * p.holdF]); }
  if (p.shut) for (let j = 2; j < 11; j++) for (const s of [1, -1]) { const u = S.SH - 2 - j * 9.6, a = p.wind * max(0, j - 1) * 11 * rad, R = 15 + j * 0.9 + 2 * p.wind + s * 1.2, c = R * cos(a) + s * 3 * sin(a), n = R * sin(a) - s * 3 * cos(a), o = u > 0 ? S.ch.at(c, u, n) : V.add(S.pel.at(c, 0, n), [0, -u - 6, 0]); O.push([s > 0 ? 0 : 16, j, s > 0 ? V.add(o, [0, 0, 3]) : o, 0.75 * p.shut]); }
  const hang = (g, j, R) => { const u = S.SH - 3 - j * 9.9, c = R * cos(g * rad), n = R * sin(g * rad); return u > 2 ? S.ch.at(c, u, n) : V.add(S.pel.at(c, 0, n), [0, 5 - u, 0]); };
  if (p.wind) { const k = S.lF.kn; O.push([13, 6, V.add(k, [7, -5, 4]), 0.6 * p.wind], [13, 8, V.add(k, [5, 19, 6]), 0.4 * p.wind]); }   // (and over the knee that is bent under it)
  if (p.lap) O.push([0, 4, S.ch.at(6, 8, 21), 0.5 * p.lap], [0, 7, [p.hip[0] + 12, -19, 31], 0.55 * p.lap], [0, 9, [p.hip[0] + 13, -5, 34], 0.5 * p.lap], [2, 9, [p.hip[0] - 8, -3, 35], 0.4 * p.lap]);   // (on one knee: it falls over the leg that is down)
  if (p.backF) for (let i = 0; i < 5; i++) for (const [j, k] of [[2, 0.5], [5, 0.5], [8, 0.3]]) O.push([16 - i, j, hang(-134 - i * 3.2, j, (i % 2 ? 21 : 16) + j * 0.5), k * p.backF]);
  if (p.back) for (let i = 0; i < 6; i++) for (const [j, k] of [[2, 0.5], [4, 0.6], [6, 0.45], [8, 0.3]]) O.push([i, j, hang(134 + i * 3.2, j, (i % 2 ? 21 : 16) + j * 0.5 + (5 - i) * j * 0.34), k * p.back]); return O; };

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
const gilt = (dv = 0) => (q, n, v) => ({ R: GOLD, v: v * 0.84 + dv + glint(n, 14) * 0.34, cuts: CG });
const brass = (dv = 0) => (q, n, v) => ({ R: BRASS, v: v * 0.82 + dv + glint(n, 12) * 0.4, cuts: CB });
const coat = (dv = 0, sd = 1) => (q, n, v) => ({ R: COAT, v: v * 1.02 + dv + (noise(q[0] * 0.06 + q[2] * 0.05, q[1] * 0.05, sd) - 0.5) * 0.1, cuts: CC });
const nearest = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; };
const ringOf = (o, A, B, r, w, n = 16, r2 = r) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r2 * sin(g)); return cone(q(a), q(b), w, w, 0); });

// ---------------------------------------------------------------- the coat: a court coat to the thigh, laced with gold down the front, belted
function trunk(S, add, mk) {
  const { ch, pel, p } = S, T = [ell(ch.at(0.5, 28), [9.6, 13.5, 13.8], ch, 0), cone(ch.at(0, 20), ch.at(0, 5), 10, 8.2, 6), cone(ch.at(-1, SH - 2, 11), ch.at(-1, SH - 2, -11), 6, 6, 4)];
  const front = (q, F) => { const [f, u, r] = F.inv(q); return { f, u, r }; };
  add('coat', T, (q, n, v) => { const { f, u, r } = front(q, ch), a = abs(r); if (f > 2 && a < 6.2) { if (a > 4.4) return { R: GOLD, v: v * 0.9 + 0.12, cuts: CG }; const b = ((u + 40) % 6.4); return a < 1.7 && b < 3.2 ? { R: GOLD, v: 0, i: b > 1.4 && r < 0.6 ? 4 : 3, fix: 1 } : { R: COAT, v: v - 0.16, cuts: CC }; } return { ...coat(0, 3)(q, n, v), d: f > 0 && a > 7 && abs(a - 9.4 + u * 0.05) < 0.7 && u < 30 ? -1 : 0 }; });
  // its skirts: cut away in front, in four broad pleats a side, a gold guard along the hem
  const SK = [], at = (g, u, k) => pel.at(k * 9.8 * cos(g), u, k * 11.4 * sin(g)); for (let i = 0; i < 18; i++) { const g = (i / 18) * 2 * PI, kn = abs(cos(g)) > 0.3 && cos(g) > 0 ? 0 : 1, ex = (sin(g) > 0 ? S.lN : S.lF), lap = p.lap * clamp(1.6 - p.lean / 28, 0, 1), over = lap > 0.3 && sin(g) < 0.35 && cos(g) > -0.2, sway = V.mul(V.sub(ex.kn, ex.top), 0.34 * (1 - lap));
    let e = V.add(V.add(at(g, -31 - 7 * lap, 1.3 + 0.14 * (i % 2) + lap * (cos(g) < 0.1 ? -0.1 : 0.55 + 0.5 * (i % 2))), [sway[0], 0, sway[2] * 0.4]), [0, kn, 0]); if (over) { const f = S.lF, u = V.unit(V.sub(f.kn, f.top)), w = clamp((sin(g) + 1) / 1.35, 0, 1); e = V.add(V.add(f.top, u, 27 - 7 * w), [0, -7 + 15 * w * w, -4 + 17 * w]); } if (lap && e[1] > -3) e = [e[0] + (e[1] + 3) * 0.7 * cos(g), -3, e[2]];
    const c = cone(at(g, 3, 0.86), e, 3.4, 3.1 + 0.9 * lap, 3); c.i = i; SK.push(c); }
  add('skirts', SK, (q, n, v) => { const c = nearest(SK, q), t = V.dot(V.sub(q, c.a), c.d) / c.l2, g = c.i / 18; if (t > 1.0) return { R: GOLD, v: v * 0.84 + 0.14, cuts: CG }; return { ...coat(c.i % 2 ? -0.05 : 0.03, 5)(q, n, v), d: t > 0.9 && t < 0.95 ? -1 : 0 }; void g; }, { selfSeam: 1.8 });
  add('belt', ringOf(pel.at(0, 5), pel.F, pel.N, 9.4, 2.1, 16, 10), gilt(-0.04)); add('buckle', [box(pel.at(11.4, 5, 1), [1.4, 3.4, 3.6], pel, 1)], gilt(0.12));
  mk.chest = ch.at(10, 26); mk.hip = pel.at(0, 0); mk.belt = pel.at(8, 2, 9);
}
// ---------------------------------------------------------------- his legs: long, in ivory hose, gartered under the knee; black court shoes drawn out to a point
function leg(S, l, far, add, mk) {
  const nm = far ? 'F' : 'N', dv = far ? -0.12 : 0, up = V.unit(V.sub(l.top, l.kn)), dn = V.unit(V.sub(l.an, l.kn)), in0 = V.add(up, dn, 1), bk = V.unit(V.add(in0, dn, -V.dot(in0, dn))), kc = V.add(l.kn, V.unit(in0), -1.3);
  add('leg' + nm, [cone(V.add(l.top, up, -6), V.add(l.kn, up, 6), 6.3, 4.2, 0), ell(kc, [4.3, 4.7, 4.3], frameOf(l.kn, S.p.yaw, 0), 2), cone(V.add(l.kn, dn, 4), V.add(l.kn, dn, 9), 3.5, 3.7, 3), ell(V.add(V.add(l.kn, dn, 13), bk, 1.7), [3.9, 7.6, 3.9], { F: bk, U: V.mul(dn, -1), N: V.unit(V.cross(bk, dn)) }, 3), cone(V.add(l.kn, dn, 10), V.add(l.an, dn, -1), 3.4, 2.1, 4)], (q, n, v) => { const t = V.dot(V.sub(q, l.kn), dn), b = V.dot(V.sub(q, l.kn), bk), th = V.dot(V.sub(q, l.kn), up) > t; if (th) return { R: HOSE, v: v * 0.98 + dv + 0.04, cuts: CH }; return t > 5.2 && t < 7.8 ? { R: GOLD, v: v * 0.9 + 0.1, cuts: CG } : { R: HOSE, v: v * 0.96 + dv + 0.03 + (abs(t) < 3 && b < -2 ? 0.12 : 0) - (t > 8 && t < 21 && b < -1.4 ? 0.06 : 0), cuts: CH, d: abs(t - 3.4) < 0.7 && b < 1 ? -1 : t > 18 && t < 19.4 && b > 1 ? -1 : 0 }; }, { eps: 0.45 });
  const f = l.fr, a = (x, u, r = 0) => f.at(x, u, r);
  add('shoe' + nm, [cone(a(-2.6, -2.6), a(8, -4.2), 3.7, 2.7, 3), cone(a(7, -4.4), a(16.5, -5.2), 2.5, 1.0, 2.4), cone(a(16.5, -5.2), a(20.2, -3.6), 1.1, 0.9, 1), cone(a(20.2, -3.6), a(20.8, -0.4), 0.9, 0.8, 1), cone(a(20.8, -0.4), a(18.6, 1), 0.8, 0.9, 1), cone(a(-3.4, -5.6), a(1, -5.8), 1.5, 1.3, 1), cone(a(-1, 1), a(0, -2), 3.2, 3.5, 2)], (q, n, v) => { const [x, u] = f.inv(q); return x > 17.4 && u > -1 ? { R: GOLD, v: 0, i: 3, fix: 1 } : x > 4.4 && x < 17 && n[1] < -0.72 ? { R: SHOE, v: 0, i: far ? 4 : 5, fix: 1 } : u > 0.4 && u < 2.6 ? { R: GOLD, v: v * 0.9 + 0.12, cuts: CG } : x > 1.6 && x < 5 && u > -2.6 ? { R: GOLD, v: 0, i: x < 3.4 ? 4 : 2, fix: 1 } : { R: SHOE, v: v * 1.05 + dv + glint(n, 10) * 0.3, cuts: CB }; }, { eps: 0.4 });
  mk['foot' + nm] = a(6, -7);
}
// is his near arm under the cloak, its hand holding the edge to?
const wrapped = (p) => p.shut > 0.4 || p.spin > 0.3 ? true : p.hold && !p.back && p.hN && p.gN === null && p.hN[0] > -6;
// ---------------------------------------------------------------- his arms: a close sleeve, a stiff gold cuff turned back, a long old hand with a ring on it
function arm(S, a, add, mk) {
  const p = S.p, far = a.far, under = !far && wrapped(p), nm = far ? 'F' : 'N', dv = far ? -0.08 : 0.02, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, c = (far ? p.cF : p.cN), hold = (far ? p.gF : p.gN) !== null && (far ? p.gF : p.gN) !== undefined, mid = V.mix(a.top, a.wr, UPA / (UPA + FOA)), bw = V.sub(a.el, mid), out = V.len(bw) > 0.6 ? V.unit(bw) : V.unit(V.cross(d1, [0, 0, 1])), ep = V.add(a.el, out, min(2.4, V.len(bw) * 0.3));
  add('sleeve' + nm, under ? [cone(V.add(a.top, d1, 5), a.el, 3.4, 4, 2), cone(a.el, V.add(a.wr, d2, -3), 4, 3.5, 2)] : [ell(V.add(a.top, d1, 1), [7, 6.8, 6.8], S.ch, 0), cone(V.add(a.top, d1, 4), V.add(a.el, d1, -5), 5.9, 4.5, 3), cone(V.add(a.el, d1, -6), ep, 4.5, 3.3, 3), cone(ep, V.add(a.el, d2, 7), 3.3, 4.7, 3), cone(V.add(a.el, d2, 6), V.add(a.wr, d2, -3), 4.7, 3.1, 3)], (q, n, v) => { const w = V.sub(q, a.el), t = V.dot(w, d1), t2 = V.dot(w, d2), b = V.dot(w, out), m = coat(dv, far ? 8 : 9)(q, n, v), top = V.dot(V.sub(q, a.top), d1); if (under) return m; if (top > 6.2 && top < 7.5) return { R: GOLD, v: v * 0.8 + 0.06, cuts: CG }; const up1 = t < 1 && t2 < 2, s = up1 ? -t : t2; return { ...m, v: m.v + (b > 2.2 && s < 4 ? 0.12 : 0) - (b < -1.5 && s < 8 ? 0.1 : 0), d: top > 7.4 && top < 8.8 ? -1 : b < 1.6 && s > 1.2 && s < 13 && abs(((s + b * 0.9 + 40) % 4.4) - 2.2) < 0.55 ? -1 : 0 }; }, { eps: 0.45 });
  const o = V.add(a.wr, d2, -4.4), k0 = V.add(o, d2, -6); add('cuff' + nm, [cone(k0, o, 4.3, 5.4, 1)], (q, n, v) => { const t = V.dot(V.sub(q, k0), d2); return t > 7.6 || (t > 1 && t < 3) ? { R: GOLD, v: v * 0.86 + 0.14, cuts: CG } : { R: WHITE, v: v * 0.9 + 0.08, cuts: CW }; }, { eps: 0.4 });
  let D, N; if (hold) { D = a.D; N = a.N; } else { const f = (h) => V.unit([h[0], -h[1], h[2]]); D = f((far ? p.dF : p.dN) || [d2[0], -d2[1], d2[2]]); N = f((far ? p.pF : p.pN) || [0, -1, 0]); N = V.unit(V.add(N, D, -V.dot(N, D))); }
  add('hand' + nm, [cone(V.add(a.wr, d2, -3), V.add(a.wr, D, 2), 2.7, 2.8, 1), ...hand(a.wr, D, N, hold ? 0.6 : c, HK, { thin: 0.94, long: hold ? 1.3 : 1.12 })], (q, n, v) => ({ R: SKIN, v: v * 0.98 + dv + 0.08, cuts: CS }), { eps: 0.35, selfSeam: 0.9 });
  mk['hand' + nm] = V.add(a.wr, D, 8);
}
// ---------------------------------------------------------------- the telescope: a barrel in dark leather, three brass draws that run out of it, the great glass at its other end
export function scope(add, G, d, p, mk) {
  const at = (s) => V.add(G, d, s), e = clamp(p.ext), [b0, b1] = TUBE, x = V.unit(V.cross(d, abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), y = V.cross(x, d), fr = { F: d, U: y, N: x };
  add('barrel', [cone(at(b0 - 6), at(b1 + 6), 5.1, 5.1, 0)], (q, n, v) => { const s = V.dot(V.sub(q, G), d), w = V.dot(V.sub(q, G), y), o = (s + 0.5 * w + 90) % 7; return s < b0 + 5 || s > b1 - 4 || abs(s - 11) < 1.1 || abs(s + 14) < 1.1 ? brass(0.02)(q, n, v) : { R: HIDE, v: v * 1.04 + glint(n, 10) * 0.42, cuts: [0.16, 0.38, 0.7, 1.3], d: o < 1 && abs(s) > 3 ? -1 : 0 }; }, { eps: 0.4, keep: (x2, y2, z2) => { const s = V.dot(V.sub([x2, y2, z2], G), d); return s > b0 && s < b1; } });
  let s = b1; const R = [3.9, 3, 2.2]; for (let i = 0; i < 3; i++) { const l = 3 + DRAW * e, a = s, b = s + l; add('draw' + i, [cone(at(a - 3), at(b), R[i], R[i], 0)], (q, n, v) => { const t = V.dot(V.sub(q, G), d); return { ...brass(t > b - 2.4 ? 0.16 : -0.02 + i * 0.03)(q, n, v), d: t < a + 1.2 && e > 0.1 ? -2 : 0 }; }, { eps: 0.35, ao: 0, cast: 0, keep: (x2, y2, z2) => V.dot(V.sub([x2, y2, z2], G), d) < b }); s = b; }
  add('cup', [cone(at(s - 1), at(s + 6), 2, 5, 0)], brass(0.1), { eps: 0.4, ao: 0, cast: 0, keep: (x2, y2, z2) => V.dot(V.sub([x2, y2, z2], G), d) < s + 5 });
  add('bell', [cone(at(b0 + 7), at(b0 - 5), 6.4, 6.6, 0), ...ringOf(at(b0 - 5.5), x, y, 6.6, 1.5, 14), ...ringOf(at(b0 + 6), x, y, 6.3, 1.3, 14)], brass(0.04), { eps: 0.4, ao: 0.2, cast: 0, holes: [cone(at(b0 - 5.6), at(b0 - 9), 6.2, 6.2, 0)] });
  const L = p.lens, go = at(b0 - 5.4); add('glass', [ell(go, [1.6, 7, 7], fr, 0)], (q) => { const u = V.dot(V.sub(q, go), y), w = V.dot(V.sub(q, go), x), r = hypot(u, w); if (p.two && L) return { R: FIRE, v: 0, i: L > 1 ? (r < 4.6 ? 4 : 3) : r < 3 ? 3 : r < 5 ? 2 : 1, fix: 1 }; return L > 1 ? { R: STAR, v: 0, i: r < 4.6 ? 4 : 3, fix: 1 } : { R: ICE, v: 0, i: !L ? 1 : u > 1.4 && w < 0 ? 6 : r < 4 ? 4 : 3, fix: 1 }; }, { eps: 0.4, noShadow: true });
  mk.lens = at(b0 - 6); mk.nose = at(s + 5); mk.grip = G;
}
// ---------------------------------------------------------------- the collar: a sunburst, as goldsmiths make them to stand behind a holy thing: straight rays of stiffened linen folded sharp down the
// middle, one side lit and the other not, long and short by turns; and gilt ones behind, showing between. It stands a little more toward the eye than he does, so that all its rays are seen.
function collar(S, Q) {
  const p = S.p, a0 = p.yaw + p.twist, fr = frameOf(S.ch.o, a0 + 30 * cos(a0 * rad) * (sin(a0 * rad) < 0 ? -1 : 1), (p.lean + p.bend) * 0.8), m = 14, bare = p.nb ? 1 : 0;
  const fan = (K, off, size, gilt, out, cut) => { const n = K * 16, G = [], half = (108 - 62 * p.tuck + 6 * bare) * rad, sc = (u) => { const t = u * K + off, i = floor(t), f = abs(t - i - 0.5) * 2; return (i % 2 ? 0.8 : 1) * (1 - f) + cut * f; };
    for (let a = 0; a <= n; a++) { const u = a / n, g = half * (1 - 2 * u), c = cos(g), s = sin(g), tall = (32 - 8 * (abs(g) / half) ** 1.6) * size + 2 * bare, C2 = []; for (let b = 0; b <= m; b++) { const t = b / m, k = t * sc(u), l = tall * k; C2.push(fr.at(-8 + 7 * abs(s) - out - (3 + 5 * bare + 9 * p.droop) * k * k, S.SH + 2 + 8 * max(0, c) + l * c - 9 * p.droop * k * k, (9 + 2 * abs(s)) * s + l * s * (1 - 0.35 * p.tuck))); } G.push(C2); }
    return sheet(Q, 'collar', G, (s) => { const t = s.u * K + off, h = t - floor(t) - 0.5, f = abs(h) * 2, lit = (h > 0) === (s.u < 0.5 + 0.12) ? 1 : 0, dark = s.in ? 0 : 1; if (gilt) return { R: GOLD, v: 0, i: clamp((s.v < 0.36 ? 1 : 2) + lit * (s.v > 0.5 ? 2 : 1) - dark, 0, 5), fix: 1 };
      if (s.v > 0.9 && f < 0.75) return { R: GOLD, v: 0, i: 3 + lit - dark, fix: 1 }; return { R: WHITE, v: 0, i: clamp((s.v < 0.24 ? 0 : s.v < 0.4 ? 1 : 2) + lit * (s.v > 0.4 ? 2 : 1) - dark - (f > 0.9 && s.v < 0.8 ? 1 : 0), 0, 4), fix: 1 }; }, { ...DIM, flip: true, selfSeam: 3 }); };
  fan(9, 0.5, 0.98, 1, 1.8, 0.34); fan(9, 0, 0.94, 0, 0, 0.4);
}
function yokeOf(S, add) { const { ch } = S, R = []; for (let i = 0; i < 24; i++) { const q = (g) => ch.at(11 * cos(g) - 2, S.SH + 2.6 - 6.5 * max(0, cos(g)) ** 1.5, 13.5 * sin(g)), g = (i / 24) * 2 * PI, h = ((i + 1) / 24) * 2 * PI, c = cone(q(g), q(h), 2.1, 2.1, 0); c.i = i; R.push(c); } add('yoke', R, (q, n, v) => ({ R: GOLD, v: 0, i: nearest(R, q).i % 2 ? (n[1] < 0.1 ? 4 : 3) : n[1] < 0.1 ? 3 : 2, fix: 1 }), { eps: 0.4 }); }   // a chain of office, link and link

// ---------------------------------------------------------------- the night in the lining: stars sewn on by hand, some of them joined
const ST = [], JOIN = []; { const put = (u, v, k) => ST.push([u, v, k]) - 1;
  const A = [[0.3, 0.3, 1], [0.35, 0.4, 2], [0.41, 0.36, 1], [0.46, 0.47, 3], [0.52, 0.42, 1], [0.58, 0.52, 2]].map((q) => put(...q)); for (let i = 0; i < 5; i++) JOIN.push([A[i], A[i + 1]]);
  const B = [[0.62, 0.68, 2], [0.68, 0.6, 1], [0.75, 0.66, 3], [0.7, 0.77, 1]].map((q) => put(...q)); JOIN.push([B[0], B[1]], [B[1], B[2]], [B[2], B[3]], [B[3], B[0]]); const D = [[0.36, 0.72, 3], [0.43, 0.8, 1], [0.5, 0.73, 2], [0.55, 0.85, 1]].map((q) => put(...q)); JOIN.push([D[0], D[1]], [D[1], D[2]], [D[2], D[3]]);
  const E = [[0.8, 0.4, 2], [0.86, 0.5, 1], [0.9, 0.42, 2], [0.84, 0.8, 3], [0.92, 0.72, 1]].map((q) => put(...q)); JOIN.push([E[0], E[1]], [E[1], E[2]], [E[3], E[4]]); const F = [[0.06, 0.4, 2], [0.12, 0.52, 1], [0.08, 0.68, 3], [0.16, 0.78, 1], [0.2, 0.6, 2], [0.24, 0.88, 2]].map((q) => put(...q)); JOIN.push([F[0], F[1]], [F[1], F[2]], [F[2], F[3]], [F[1], F[4]]); }
{ for (let i = 0; i < 26; i++) ST.push([0.04 + 0.92 * hash(i, 3, 1), 0.22 + 0.68 * hash(i, 5, 2), i % 5 === 0 ? 2 : 1]); }
const DOT = { 1: [[0, 0, 4], [1, 0, 3], [0, 1, 3], [1, 1, 2]], 2: [[0, 0, 4], [-1, 0, 3], [1, 0, 3], [0, -1, 3], [0, 1, 3]], 3: [[0, 0, 4], [-1, 0, 4], [1, 0, 4], [0, -1, 4], [0, 1, 4], [-2, 0, 2], [2, 0, 2], [0, -2, 2], [0, 2, 2], [0, -3, 1], [0, 3, 1]] };
const num = (c) => (typeof c === 'number' ? c : C(c));
function sewn(L, Q, D, sh, p) {
  const UU = D.length - 1, VV = D[0].length - 1, at = (u, v) => { const a = u * UU, b = v * VV, i = min(UU - 1, floor(a)), j = min(VV - 1, floor(b)), s = a - i, t = b - j; return V.mix(V.mix(D[i][j], D[i + 1][j], s), V.mix(D[i][j + 1], D[i + 1][j + 1], s), t); };
  const ok = (x, y, z) => { const k = y * W + x; if (x < 0 || y < 0 || x >= W || y >= H || Q.g[k] !== sh.id) return -1; const s = sh.under.get(k); return s && s.in && abs(s.z - z) < 5 ? k : -1; }, spot = (q) => [floor(q[0] + OX), floor(q[1] + OY), q[2]], n = round(ST.length * p.stars);
  const R = p.two ? [RED[1], RED[2], RED[3], RED[4], FIRE[4]] : STAR; if (!p.two) for (const [a, b] of JOIN) { if (a >= n || b >= n) continue; const A = ST[a], B = ST[b]; for (let i = 2; i < 40; i++) { const t = i / 41, [x, y, z] = spot(at(lerp(A[0], B[0], t), lerp(A[1], B[1], t))), k = ok(x, y, z); if (k >= 0) L.d[k] = num(NIGHT[6]); } }
  ST.forEach(([u, v, m], i) => { if (i >= n) return; const big = [3, 8, 11, 17].includes(i); if (p.two && !big && (i * 7) % 10 > 5) return; const [x, y, z] = spot(at(u, v)); if (ok(x, y, z) < 0) return; for (const [dx, dy, c] of DOT[p.two ? (big ? 3 : 1) : m]) { const k = ok(x + dx, y + dy, z); if (k >= 0) L.d[k] = num(R[p.two && !big ? max(1, c - 2) : c]); } });   // (from half his life most are out, or going; four burn red)
}
// ---------------------------------------------------------------- his head: a black ball, what it hides standing out round it, and the one bright bead
const SPIKE = [[0.1, 11], [0.62, 6], [1.0, 13], [1.5, 7], [1.95, 10], [2.5, 15], [2.98, 8], [3.4, 12], [3.95, 7], [4.4, 10], [4.95, 6], [5.4, 13], [5.86, 7]];
const PLUME = []; { let a = 0.1; for (let c = 0; c < 8; c++) { const m = 2 + ((c * 5) % 3), way = c % 3 === 1 ? -1 : 1; for (let i = 0; i < m; i++) PLUME.push({ a: a + i * 0.17, l: (i === (c % m) ? 0.98 : 0.36 + 0.34 * hash(c, i, 6)) * (0.7 + 0.42 * hash(c, 9, 2)), w: 0.13 + 0.07 * hash(i, c, 3), c: way * (0.26 + 0.34 * hash(c, i, 8)) }); a += m * 0.17 + 0.2 + 0.26 * hash(c, 4, 4); } const k = (2 * PI) / a; for (const q of PLUME) q.a *= k; }
function plumes(put, cx, cy, r0, ph, big) {
  const N = Math.ceil(r0 * 2.1 * big) + 2; for (let y = -N; y <= N; y++) for (let x = -N; x <= N; x++) { const r = hypot(x, y); if (r < r0 - 1) continue; const g = atan2(-y, x), t0 = r - r0; let heat = t0 < r0 * 0.05 + 1.1 ? 1 : t0 < r0 * 0.1 + 1.4 + 1.2 * sin(g * 5 + ph) ? 0.7 : 0;
    PLUME.forEach((q, i) => { const l = r0 * q.l * big * (0.84 + 0.3 * hash(i, ph, 5)), t = t0 / l; if (t >= 1 || t < 0) return; const c = q.a + q.c * t ** 1.5 + 0.05 * sin(ph * 2.1 + i), d = abs(((g - c) % (2 * PI) + 3 * PI) % (2 * PI) - PI) * r, w = max(0.62, r0 * q.w * (1 - t) ** 1.15); if (d < w) heat = max(heat, 0.16 + 0.62 * (1 - t) ** 1.2 + 0.26 * (1 - d / w) * (1 - t * 0.6)); });
    if (heat > 0) put(cx + x, cy + y, heat > 0.86 ? FIRE[4] : heat > 0.6 ? FIRE[3] : heat > 0.36 ? FIRE[2] : FIRE[1]); }
}
export function eclipse(L, x0, y0, z, Q, p, r0 = BALL, D = { W, H, OX, OY }) {
  const { W, H, OX, OY } = D, z0 = r0 / BALL;
  const o = p.two ? [FIRE[4], FIRE[3], FIRE[2], FIRE[1]] : [MOON[3], GOLD[5], MOON[2], MOON[1], MOON[0]], put = (x, y, c, lift = 0) => { const X = round(x), Y = round(y), k = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= H || (Q && Q.g[k] && Q.z[k] > z + lift)) return; L.d[k] = num(c); };
  const cx = x0 + OX, cy = y0 + OY, flare = (p.cor > 1 ? 1.5 : 1) * z0, N = Math.ceil(r0 + 22 * flare);
  if (p.cor && !p.nb && r0 > BALL + 1) plumes(put, cx, cy, r0, p.ph | 0, p.cor > 1 ? 1.3 : 1);
  else if (p.cor && !p.nb) for (let y = -N; y <= N; y++) for (let x = -N; x <= N; x++) { const r = hypot(x, y); if (r < r0 - 1) continue; const a = (atan2(-y, x) + 2 * PI) % (2 * PI); let len = 2.2; for (let i = 0; i < SPIKE.length; i++) { const [g, l0] = SPIKE[i], l = l0 * flare * (0.72 + 0.5 * hash(i, (p.ph | 0) % 4 + (p.two ? 9 : 0))) * (p.two && i % 2 ? 1.25 : 1), d = abs(((a - g + 3 * PI) % (2 * PI)) - PI) * r, w = 3 * z0 * max(0, 1 - (r - r0) / l) ** 1.5; if (d < max(w, r - r0 < l ? 0.62 : 0)) len = max(len, r - r0 + 0.5); } const t = r - r0; if (t < len) put(cx + x, cy + y, t < 1.7 * z0 ? o[0] : t < 3 * z0 ? o[1] : t < 5.4 * z0 ? o[2] : t < 9 * z0 ? o[3] : o[4] ?? o[3]); }
  if (p.nb) { if (p.nb < 2) for (const [dx, dy, c] of DOT[3]) put(cx + dx, cy + dy, (p.two ? [RED[1], RED[2], RED[3], RED[4], FIRE[4]] : STAR)[c]); return; }
  const M = Math.ceil(r0) + 1, sx = -p.slip * 6, sy = p.slip * 3.4; if (p.slip > 0.05) for (let y = -M; y <= M; y++) for (let x = -M; x <= M; x++) if (hypot(x, y) < r0) put(cx + x, cy + y, hypot(x, y) < r0 - 1.5 ? '#ffffff' : FIRE[4]);
  for (let y = -M; y <= M; y++) for (let x = -M; x <= M; x++) { const r = hypot(x, y); if (r >= r0 + 0.2) continue; const lx = hypot(x - 1.8, y + 2); put(cx + x + sx, cy + y + sy, !p.cor ? (hypot(x - 3.4, y + 4) < 2.5 ? (x - y > 8 ? '#f8fbff' : NIGHT[7]) : r > r0 - 1.4 ? NIGHT[x - y > 3 ? 7 : x - y > -7 ? 6 : 5] : r > r0 - 3 && y - x > 2 ? NIGHT[3] : hypot(x - 3, y + 3) < 6 ? NIGHT[2] : NIGHT[1]) : lx > r0 + 1.2 ? (p.two ? RED[0] : NIGHT[3]) : NIGHT[0]); }
  if (p.es && p.cor) { const a = p.eye * rad, x = cx + sx + cos(a) * r0, y = cy + sy - sin(a) * r0, c = p.two ? [RED[3], FIRE[3], '#ffffff'] : [STAR[2], STAR[3], '#ffffff'], n = [0, 2, 5, 8][p.es]; for (let i = -n - 2; i <= n + 2; i++) { if (abs(i) <= n + 2) put(x + i, y, abs(i) > n ? c[0] : c[1], 9); if (abs(i) <= n) put(x, y + i, abs(i) > n - 1 ? c[0] : c[1], 9); } for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) put(x + i, y + j, c[2], 9); if (p.es > 2) for (const [i, j] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) put(x + i, y + j, c[2], 9); }
}

// ---------------------------------------------------------------- all of him
export function build(p) {
  const S = solve(p), G = [], mk = {}, add = (name, solids, mat, o = {}) => G.push({ name, solids, mat, ...o });
  trunk(S, add, mk); leg(S, S.lN, 0, add, mk); leg(S, S.lF, 1, add, mk); arm(S, S.aN, add, mk); arm(S, S.aF, add, mk); yokeOf(S, add); if (p.nb) add('hollow', [ell(S.ch.at(-1, S.SH + 3), [7.5, 2.6, 8.5], S.ch, 0)], (q) => ({ R: NIGHT, v: 0, i: S.ch.inv(q)[1] > S.SH + 4.4 ? 1 : 0, fix: 1 }), { eps: 0.3, noShadow: true }); if (p.tel) scope(add, S.G, S.d, p, mk);
  mk.head = S.hd; mk.neck = S.ch.at(2, S.SH + 6); mk.morse = S.ch.at(11, S.SH - 4); return { S, G, mk };
}
const STEP = stepUp([COAT, HOSE, SKIN, SHOE, HIDE, BRASS]); export const KEEP = new Set([...STAR, ...GOLD.slice(2), ...MOON, ...FIRE.slice(1), ...RED.slice(2)].map(num));
export const LINE = (u, v) => 0.36 + 0.2 * noise(u * 5, 3, 5) + (Math.acos(clamp(wave(u, v), -1, 1)) / PI) ** 1.15 * (0.22 + 0.44 * noise(u * 8.5, 7, 9));   // (the night climbs in the valleys of the folds first)
// a smear: along the way the thing has come, laid behind the figure; it swells toward the thing and closes on it to a point, bright at its outer edge
function swoosh(L, pts, tones, w0, from, swell = 1.3) {
  const n = pts.length - 1, at = (t) => { const f = min(n - 1e-6, max(0, t) * n), i = Math.floor(f), u = f - i, a = pts[max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[min(n, i + 2)]; return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
  const T = new Map(), m = at(0.5), a0 = at(0), a1 = at(1), sg = ((a1[0] - a0[0]) * (m[1] - a0[1]) - (a1[1] - a0[1]) * (m[0] - a0[0])) > 0 ? -1 : 1;
  for (let i = 0; i <= 2400; i++) { const t = i / 2400, [x, h] = at(t), [x2, h2] = at(min(1, t + 0.004)), [x3, h3] = at(t - 0.004), l = hypot(x2 - x3, h2 - h3) || 1, nx = (-(h2 - h3) / l) * sg, ny = ((x2 - x3) / l) * sg, w = w0 * (t < 0.8 ? (t / 0.8) ** swell : Math.sqrt(max(0, 1 - ((t - 0.8) / 0.2) ** 2))); for (let q = 0; q <= w; q += 0.5) { const k = q / w0; if (t < from + k * 0.5) continue; const X = Math.round(OX + x + nx * q), Y = Math.round(OY - h - ny * q); if (X < 0 || Y < 0 || X >= L.w || Y >= L.h) continue; const j = Y * L.w + X, c = k < 0.26 ? 0 : k < 0.6 ? 1 : 2; if (!T.has(j) || T.get(j) > c) T.set(j, c); } }
  for (const [j, c] of T) if (!L.d[j]) L.d[j] = num(tones[c]);
}
export function paint(p) {
  const { S, G, mk } = build(p), Q = new Pic().cast(G); let D = null, sh = null; collar(S, Q);
  if (p.cl) { const lit = p.two, sk = p.soak; D = fine(p.cl, bodies(S)); sh = sheet(Q, 'cloak', D, (s, v, n0, q) => {
    const f = wave(s.u, s.v) * min(1, 0.72 + s.v), hem = s.v > 0.955 || s.u < 0.012 || s.u > 0.988, hem2 = s.v > 0.915 && s.v < 0.932; if (hem || (hem2 && !s.in)) return { R: GOLD, v: v * 0.86 + 0.1, cuts: CG };
    const drape = wrapped(p) && !p.spin && s.v < 0.42;   // (over his shoulders: folds that run out from under the collar, and none of the lining)
    if (s.in && !drape && s.v < 0.3 && s.u > 0.22 && s.u < 0.96) return { R: WHITE, v: 0, i: 1 };   // (the turn of it at the back of his shoulders)
    if (s.in && !drape) return { R: NIGHT, v: 0, i: clamp((v > 0.58 ? 4 : v > 0.3 ? 3 : 2) - (f > 0.7 ? 1 : 0) + (lit && f < -0.8 ? 1 : 0), 1, 5) };
    const up = sk ? s.v - (1.02 - sk * LINE(s.u, s.v)) : -1; if (up > 0) return { R: NIGHT, v: 0, i: f > 0.62 ? (v > 0.42 ? 5 : 4) : f < -0.5 ? (v > 0.5 ? 2 : 1) : v > 0.36 ? 3 : 2 };
    const top = s.v < 0.4 && !p.spin && !p.shut, r = drape ? hypot(q[0] - mk.neck[0], q[1] - mk.neck[1]) : 0, y = drape ? sin(atan2(q[1] - mk.neck[1], q[0] - mk.neck[0]) * 10 + r * 0.07 + 0.4) * min(1, r / 12) + (s.v > 0.34 ? (s.v - 0.34) * 8 : 0) : top ? sin(s.u * PI * 34 + s.v * 5 + 0.6) + (s.v > 0.3 ? (s.v - 0.3) * 6 : 0) : 0, w = drape ? max(0.56, v * 0.5 + 0.34) * (s.v > 0.34 ? 1 - (s.v - 0.34) * 1.2 : 1) + (y < -0.42 ? -0.16 : y > 0.6 ? 0.2 : 0) : top ? max(0.42, v * 0.9 + 0.1) + (y < -0.72 ? -0.34 : y < -0.3 ? -0.16 : y > 0.55 ? 0.18 : 0) : v * 1.02 - 0.03 + (f < -0.62 ? -0.2 : f > 0.75 ? 0.1 : 0) - (up > -0.035 ? 0.24 : 0); return { R: WHITE, v: f < 0.3 && !top ? min(w, 0.78) : w, cuts: CW }; }, { ...DIM, selfSeam: 3, over: wrapped(p) ? new Set(Q.groups.map((g, i) => (g && /^(sleeveN|skirts|coat|legN|legF|belt|yoke|barrel|draw\d|cup|bell|glass)$/.test(g.name) ? i : -1))) : null }); }
  Q.shade(); if (sh) sh.flat(); Q.tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP);
  if (mk.morse) { const cx = round(mk.morse[0]) + OX, cy = round(mk.morse[1]) + OY, z = mk.morse[2] + 3, at = veeAt(7, cx, cy - 3); for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const r = hypot(x, y), k = (cy + y) * W + cx + x; if (r > 6.3 || Q.z[k] > z) continue; const c = at(cx + x, cy + y); L.d[k] = num(r > 5.3 ? NIGHT[0] : r > 4.2 ? GOLD[x + y < 0 ? 4 : 2] : c ? GOLD[c === '+' ? 5 : 4] : EN.carpet[2]); } }
  F.finish(); settle(L, KEEP); if (sh) { if (wrapped(p)) darn(L, Q, /^(sleeve[NF]|skirts|coat|belt|yoke|barrel|bell|hand[NF])$/, 60, p.shut > 0.4 ? 0.5 : 1.2); darn(L, Q, /^leg[NF]$/, 420); if (p.lap) darn(L, Q, /^(skirts|coat|belt|buckle|leg[NF])$/, 44, 0.8); } crumbs(L, 40); if (sh && (p.two || p.soak)) cool(L, Q); if (sh) sewn(L, Q, D, sh, p); eclipse(L, S.hd[0], S.hd[1], S.hd[2] + (sin((p.yaw + p.twist) * rad) < 0 ? -16 : 9), Q, p); clipBelow(L, OY + 1);
  for (const [l, s] of [[S.lN, p.sN], [S.lF, p.sF]]) if (s) sole(L, l.fr.at(6, -7.6), s, p.two);
  if (p.smear) for (const [pts, w, from, swell] of p.smear) swoosh(L, pts, p.two ? [FIRE[4], FIRE[2], FIRE[1]] : [STAR[4], STAR[2], STAR[1]], w, from ?? 0.3, swell);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [round(q[0]), round(q[1])]; return { layers: { body: L }, at };
}
// no chip of what he wears under it shows through the cloth: a small island of sleeve or coat with the cloak all about it takes the cloak's own tone from beside it
const tone = (c) => ((c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255)) / 3;
function darn(L, Q, re, most, few = 1.2) {
  const id = Q.groups.findIndex((g) => g && g.name === 'cloak'), un = new Set(Q.groups.map((g, i) => (g && re.test(g.name) ? i : -1))), seen = new Uint8Array(W * H);
  for (let i = W; i < W * H - W; i++) { if (seen[i] || !un.has(Q.g[i]) || !(L.d[i] >>> 24)) continue; const P = [i]; seen[i] = 1; let c = 0, o = 0; for (let n = 0; n < P.length; n++) for (const j of [P[n] - 1, P[n] + 1, P[n] - W, P[n] + W]) { if (un.has(Q.g[j]) && L.d[j] >>> 24) { if (!seen[j]) { seen[j] = 1; P.push(j); } } else if (Q.g[j] === id) c++; else o++; }
    if (P.length > most || c < o * (P.length < 24 ? few : 3)) continue; const by = new Map(); if (most < 100) for (const j of P) for (let d = 1; d < 5; d++) for (const k of [j - d, j + d, j - d * W, j + d * W]) if (Q.g[k] === id && L.d[k] !== INKN) by.set(L.d[k], (by.get(L.d[k]) || 0) + 1);
    const most1 = [...by].sort((x, y) => y[1] - x[1])[0];   // (a small one takes the tone there is most of about it: never a seam's)
    for (const j of P) { let to = most1 ? most1[0] : null; if (most > 100) for (let k = j; k > W && !to; k -= W) if (Q.g[k] === id && L.d[k] !== INKN) to = L.d[k];   // (a knee: the folds come down over it from above)
      for (let d = 1; d < 22 && !to; d++) for (const k of [j - d, j + d, j - d * W, j + d * W]) if (Q.g[k] === id && L.d[k] !== INKN) { to = L.d[k]; break; } if (to) L.d[j] = to; }
    if (most1) for (const j of P) for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { const k = j + y * W + x; if (Q.g[k] === id && tone(L.d[k]) < tone(most1[0]) - 40 && L.d[k] >>> 24) L.d[k] = most1[0]; } }   // (and the seam that was drawn round it goes)
}
// the night of the cloak against a dark wall: a cool edge down the side that is turned from the light
function cool(L, Q) { const id = Q.groups.findIndex((g) => g && g.name === 'cloak'), dark = new Set(NIGHT.slice(1, 5).map(num)); for (let y = 1; y < H - 1; y++) for (let x = 3; x < W - 3; x++) { const k = y * W + x; if (Q.g[k] !== id || !dark.has(L.d[k] >>> 0) && !dark.has(L.d[k])) continue; if (L.d[k - 1] === INKN && !(L.d[k - 2] >>> 24) && L.d[k + 1] >>> 24) L.d[k] = num(NIGHT[6]); } }
// the star he treads on
function sole(L, q, s, two) { const cx = round(q[0]) + OX, cy = round(q[1]) + OY, R = two ? [RED[2], RED[3], FIRE[3], FIRE[4]] : STAR, put = (x, y, c) => { const k = y * W + x; if (x >= 0 && x < W && y >= 0 && y < H && !(L.d[k] >>> 24)) L.d[k] = num(R[c]); }, n = s > 1 ? 13 : 9; for (let i = -n; i <= n; i++) { put(cx + i, cy + 1, abs(i) > n - 3 ? 0 : abs(i) > 4 ? 1 : 3); if (abs(i) <= n - 6) put(cx + i, cy + 2, abs(i) > 2 ? 0 : 2); if (abs(i) < 2) put(cx + i, cy + 3, 0); if (abs(i) <= n - 6) put(cx + i, cy, 1); } }
void Img; void FOLDS;
