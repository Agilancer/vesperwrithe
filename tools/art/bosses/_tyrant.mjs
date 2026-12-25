// The Forge Tyrant, made again: the figure (tools/art/bosses/foundry.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the hearth that got up. The great furnace in the middle of his hall is an iron face in a crown with a fire in its mouth, and it is his face:
// the founder cast it on himself the same day. A smith as big as a chimney, cased from the hips to the collar in a walking furnace: a firebox for a belly
// with iron fangs hung over the fire, bellows on his back for lungs, a bronze bell cut to go over his near shoulder, and between all that his own two arms,
// bare and baked. One hand is gloved in hide; the other he feeds the fire with, so that one is iron. A hide apron with his master's V burnt into it in
// gold. A sledge. At half his life the fangs go, the crown takes light and the iron about the fire runs red.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs). Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. A part's own
// space is [f, u, r]: ahead, up, out to his near side.
import { C, clamp, lerp } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim, hand } from './_figure.mjs';
import { crescent } from './_warden.mjs';
import { crumbs } from './_abbess.mjs';
import { veeAt } from '../heraldry.mjs';

export const W = 660, H = 420, OX = 320, OY = 360;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round, atan2, sqrt } = Math;
const FD = PAL.FOES_DEAD_RAW, FG = PAL.FOES_GARRISON_RAW, B2 = PAL.BOSSES_2, B3 = PAL.BOSSES_3, EN = PAL.ENV, PH = PAL.PHOBOS;
export const IRON = B2.plate, SKIN = FD.skinR, HIDE = B2.oxblood, GLOVE = PH.leather, HOSE = PH.char, BELL = EN.bronze, BRASS = B3.brass, WOOD = EN.wood, FIRE = EN.flame, HEAT = PH.ember, GOLD = EN.gold, GREEN = EN.verdigris, SOOT = B3.soot, COAL = EN.firestone;
const CI = [0.13, 0.3, 0.5, 0.7, 0.86, 0.97], CS = [0.1, 0.26, 0.48, 0.72, 0.94], CH = [0.16, 0.36, 0.6, 0.86], CK = [0.12, 0.28, 0.46, 0.66, 0.86], CB = [0.1, 0.24, 0.42, 0.6, 0.78, 0.93], CW = [0.12, 0.28, 0.46, 0.66, 0.86];

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw, lean, bend (how much further his shoulders tip than his loins), twist; hy hd hr: his face's turn, dip and roll; breath
// fN fF: the feet [x, lift, z]; tN tF: toes turned out; kN kF: the foot tipped (toes down); knee: how far the knees are thrown out
// the sledge: G the place on its haft that all is measured from [x, height, z]; wa how far up it points (0 ahead, 90 up, 180 behind him), wc how far round
//   to the eye, wr its head rolled (0: it falls on its face; 90: it goes round on it). gN gF: how far along the haft from there his hands are; null: off it
// hN hF: a hand that has hold of nothing [x, height, z]; eN eF where the elbows go; cN cF how far shut; dN pN dF pF its way and its palm's
// bel: the bellows, degrees open; fire 0 out, 1 burning, 2 roaring; fangs; hot: 0 cold iron, 1 run red round the fire; ph: where the fire is in its flicker
// ham: 0 he has no sledge, 1 as it is, 2 its head white-hot; ingot: a billet in his far hand; sag: the apron dragged back; sw: the tongs at his belt
export const BASE = { hip: [-6, 90], yaw: 40, lean: 5, bend: 15, twist: 2, hy: -6, hd: 8, hr: 0, breath: 0, fN: [-22, 0, 20], fF: [26, 0, -16], tN: 10, tF: -20, kN: 0, kF: 0, knee: 0.4,
  G: [-50, 71, 42], wa: 219, wc: 0, wr: 0, gN: 0, gF: null, hN: null, hF: [56, 100, -34], eN: [-0.62, -0.1, 0.8], eF: [-0.5, -0.9, -0.5], cN: 1, cF: 0.55, dN: null, pN: null, dF: [0.7, -0.6, 0.2], pF: [-0.6, 0.4, 0.6],
  bel: 30, fire: 1, fangs: 1, hot: 0, ph: 0, ham: 1, ingot: 0, sag: 0, sw: 0, look: 1 };
export const P = (o) => ({ ...BASE, ...o });
export const UPA = 49, FOA = 46, THI = 46, SHI = 43, AH = 13, HT = 86, BUTT = -40, HK = 1.24;
const mod = (a, b) => ((a % b) + b) % b;

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], p.zz || 0], p.yaw, p.lean), ch = frameOf(pel.at(0, 8, 0), p.yaw + p.twist, p.lean + p.bend);
  const hd = frameOf(ch.at(20, 62, 0), p.yaw + p.twist * 0.5 + p.hy, p.hd, [0, 0, 0], p.hr), b = p.breath * 0.8, sN = ch.at(-2, 45 + b, 38), sF = ch.at(-2, 45 + b, -38), hw = (h) => [h[0], -h[1], h[2]];
  const a = p.wa * rad, s = p.wc * rad, d = [cos(a) * cos(s), -sin(a), cos(a) * sin(s)], E0 = [sin(a) * cos(s), cos(a), sin(a) * sin(s)], E1 = [sin(s), 0, -cos(s)], r = p.wr * rad, E = V.unit(V.add(V.mul(E0, cos(r)), E1, sin(r))), N = V.unit(V.cross(d, E)), G = hw(p.G);
  // an arm to a grip on the haft: the wrist stands off it by the depth of a fist, back along the forearm; to a point in the air: straight to it
  const arm = (top, g, h, e, far) => { const side = [e[0], -e[1], e[2]]; let w, D = null, on = null; if (g !== null && g !== undefined) { on = V.add(G, d, g); D = V.unit(V.sub(on, top)); for (let i = 0; i < 4; i++) { D = V.unit(V.add(D, d, -V.dot(D, d))); w = V.add(on, D, -8.4 * HK); const k = ik3(top, w, UPA, FOA, side); D = V.unit(V.sub(k.end, k.mid)); } D = V.unit(V.add(D, d, -V.dot(D, d))); w = V.add(on, D, -8.4 * HK); } else w = hw(h); const k = ik3(top, w, UPA, FOA, side); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)), D, on, off: V.len(V.sub(k.end, w)), far }; };
  const leg = (f, s2, t, k) => { const top = pel.at(-1, -4, s2 * 17), an = [f[0], -(AH + f[1]), f[2]], q = ik3(top, an, THI, SHI, [1, 0.1, s2 * p.knee]); return { top, kn: q.mid, an: q.end, fr: frameOf(q.end, p.yaw + t, k), off: V.len(V.sub(q.end, an)) }; };
  return { p, pel, ch, hd, sN, sF, d, E, N, G, aN: arm(sN, p.gN, p.hN || [30, 60, 40], p.eN, 0), aF: arm(sF, p.gF, p.hF || [30, 60, -40], p.eF, 1), lN: leg(p.fN, 1, p.tN, p.kN), lF: leg(p.fF, -1, p.tF, p.kF) };
}

// ---------------------------------------------------------------- what each is made of
const turned = (v, n, m, k = 1) => v + 0.62 * k * (max(-0.35, V.dot(m, LIGHT)) - max(-0.35, V.dot(n, LIGHT)));
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
const axes = (d) => { const x = V.unit(V.cross(d, abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])); return [x, V.unit(V.cross(x, d))]; };
const nearest = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; };
const along = (c, q) => V.dot(V.sub(q, c.a), c.d) / c.l2;
const ringOf = (o, A, B, r, w, n = 18, r2 = r, k = 0) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r2 * sin(g)); const c = cone(q(a), q(b), w, w, k); c.i = i; return c; });
// cast iron: dull, with a hard light on what is turned to the lamp; soot in it, broad
const iron = (dv = 0, sp = 0.3, sd = 1) => (q, n, v) => ({ R: IRON, v: v * 0.86 + dv + glint(n, 16) * sp + (noise(q[0] * 0.06 + q[2] * 0.05, q[1] * 0.06, sd) - 0.5) * 0.1, cuts: CI });
const flesh = (dv = 0, sd = 1) => (q, n, v) => ({ R: SKIN, v: v * 0.98 + dv + (noise(q[0] * 0.07 + q[2] * 0.05, q[1] * 0.07, sd) - 0.5) * 0.08, cuts: CS });
const hide = (dv = 0, sd = 1) => (q, n, v) => ({ R: HIDE, v: v * 1.02 + dv + (noise(q[0] * 0.04 + q[2] * 0.03, q[1] * 0.025, sd) - 0.5) * 0.12, cuts: CH });
const brass = (dv = 0) => (q, n, v) => ({ R: BRASS, v: v * 0.84 + dv + glint(n, 12) * 0.34, cuts: CB });
const plain = (R, cuts, dv = 0, sp = 0) => (q, n, v) => ({ R, v: v + dv + (sp ? glint(n, 18) * sp : 0), cuts });

// ---------------------------------------------------------------- the furnace he goes about in
// where the front of it is at a height and a side
const BU = 14, BA = [33, 31, 34], front = (u, r) => 4 + BA[0] * sqrt(max(0.05, 1 - ((u - BU) / BA[1]) ** 2 - (r / BA[2]) ** 2));
const MOUTH = { u0: 0, u1: 27, w: 17 }, arch = (r) => MOUTH.u1 - 10 * (1 - sqrt(max(0, 1 - (r / MOUTH.w) ** 2)));
function trunk(S, add, mk) {
  const { ch, p } = S, b = p.breath, c = (f, u, r = 0) => ch.at(f, u, r);
  const G = [ell(c(4, BU), [BA[0] + b * 0.4, BA[1], BA[2] + b * 0.4], ch, 0), ell(c(-1, 38), [26 + b, 22, 36 + b], ch, 13), cone(c(-4, 49 + b * 0.6, -25), c(-4, 49 + b * 0.6, 25), 13.5, 13.5, 10)], w = iron(0.02, 0.34, 2);
  const holes = [box(c(26, 8), [22, 9, MOUTH.w - 1], ch, 1), ell(c(26, 16), [24, 10.5, MOUTH.w - 1], ch)];
  add('case', G, (q, n, v) => { const [f, u, r] = ch.inv(q), m = w(q, n, v), a = atan2(r, f + 2) / rad; if (f > 6 && hypot(f - 14, u - 10, r) < 22) return { R: COAL, v: v + 0.12, cuts: [0.1, 0.24, 0.4, 0.6, 0.8] };   // (the brick it is lined with)
    // plates: a seam up each side of the mouth, one up his flank, soot run down from every rivet of the upper hoop
    const e = abs(r) - (21 + (u - 14) * 0.1); if (f > 4 && abs(e) < 0.8 && u < 33) return { ...m, d: -2 }; if (f > 4 && e > 0 && e < 2 && u < 33) return { ...m, d: 1 };
    if (abs(mod(a, 60) - 30) < 1.2 && f < 6 && u < 33) return { ...m, d: -2 }; const k = mod(a + 6, 20) - 10; if (u < 31 && u > 31 - 13 * noise(floor((a + 6) / 20) * 3.1, 2, 5) - 5 && abs(k) < 2.4) return { ...m, d: -1 };
    if (u > 47 && abs(r) < 14) return { ...m, d: -1 }; return m; }, { holes, selfSeam: 4, cast: 0.14 });
  // the hoops round him, riveted; the lower is his belt
  for (const [i, u, ra, rc, wd] of [[0, 33.5, 27.4, 35.6, 3.4], [1, -7, 26, 28.6, 4.2]]) add('hoop' + i, ringOf(c(i ? 3 : 0.6, u), ch.F, ch.N, ra + b * 0.6, wd, 28, rc + b * 0.6, 1), (q, n, v) => { const [f, u2, r] = ch.inv(q), a = atan2(r / rc, f / ra) / rad, k = mod(a + 6, 20) - 10, m = iron(i ? 0.1 : -0.04, 0.4, 3)(q, n, v), y = u2 - u; if (hypot(k * ra * rad, y - 0.2) < 1.9) return i ? { ...brass(0.2)(q, n, v), d: y < -0.9 ? -2 : 0 } : { ...m, d: y < -0.6 ? -2 : 1 };   // (brass studs on the belt; plain iron on the upper hoop)
    return { ...m, d: y < -wd + 1.1 ? -2 : 0 }; }, { eps: 0.5 });
  // the mouth: a moulding round it, the lip it is raked out over, the fangs
  const at = (r, u, o = 0) => c(front(u, r) + o, u, r), pts = [[-MOUTH.w, 0], [-MOUTH.w, 9]]; for (let i = -7; i <= 7; i++) { const r = (i / 7.6) * MOUTH.w; pts.push([r, arch(r)]); } pts.push([MOUTH.w, 9], [MOUTH.w, 0]);
  add('mould', pts.slice(1).map((q, i) => cone(at(...pts[i], 0.6), at(...q, 0.6), 3, 3, 1)), (q, n, v) => iron(p.hot ? -0.06 : 0.16, p.hot ? 0.16 : 0.44, 4)(q, n, v), { eps: 0.5 });
  add('lip', [box(c(front(-2, 0) - 1, -2.6), [6.4, 2.8, MOUTH.w + 3.4], ch, 1, 0)], (q, n, v) => { const [, u, r] = ch.inv(q); return { ...iron(0.14, 0.4, 5)(q, n, v), d: u < -4 ? -1 : abs(mod(r + 4, 8) - 4) < 0.7 && u < -1 ? -1 : 0 }; }, { eps: 0.4 });
  const T = p.fangs ? [-12, -4.2, 4.2, 12].map((r, i) => cone(at(r, arch(r) - 1.5, 0), at(r * 1.01, [13, 9.6, 11.4, 12.4][i], 0.6), 2.7, 0.7, 0)) : [[-9.5, 40], [-2.4, 7], [4.4, 40], [11, 5]].map(([r, l]) => (l > 20 ? cone(at(r, arch(r) - 1, 0), at(r, -1, 0.6), 1.6, 1.6, 0) : cone(at(r, arch(r) - 1, 0), at(r + 0.6, arch(r) - 1 - l, 1.6), 1.7, 1.3, 0)));   // (what is left of them: two bars, and two snapped)
  add('fangs', T, (q, n, v) => ({ ...iron(p.fangs ? 0.12 : -0.04, p.fangs ? 0.5 : 0.2, 6)(q, n, v), d: 0 }), { eps: 0.4, noShadow: true });
  // the fire in it: tongues with a white foot, over a bed of coals
  add('fire', [box(c(21, 11), [10, 17, MOUTH.w + 1], ch, 1)], (q) => { const [, u, r] = ch.inv(q); if (!p.fire) { const k = noise(r * 0.3, u * 0.3, 7); return { R: u < 7 && k > 0.55 ? HEAT : SOOT, v: 0, i: u < 7 && k > 0.55 ? (k > 0.68 ? 2 : 1) : k > 0.6 && u < 9 ? 1 : 0, fix: 1 }; }
    const hi = p.fire > 1 ? 1.45 : p.hot ? 1.34 : 1, x = r + 2 * sin(u * 0.3 + p.ph * 2.1), tg = 0.5 + 0.5 * cos(x * 0.72 + p.ph * 1.3) + 0.4 * cos(x * 0.37 - p.ph * 1.9), t = (u + 3) / ((17 + tg * 10) * hi); if (u < 3.4 && noise(r * 0.4, u * 0.5 + p.ph * 0.2, 9) > 0.62) return { R: HEAT, v: 0, i: 2, fix: 1 }; const i = t < 0.34 ? 4 : t < 0.62 ? 3 : t < 0.9 ? 2 : t < 1.18 ? 1 : t < 1.6 ? 0 : -1; return i < 0 ? { R: COAL, v: 0, i: 1, fix: 1 } : { R: FIRE, v: 0, i: i, fix: 1 }; }, { noShadow: true, eps: 0.4 });
  mk.gr = at(0, 12); mk.sill = at(0, -2); mk.chest = c(10, 38); mk.hip = S.pel.at(0, 0);
  // his neck, what there is of it, and the hide collar the mask sits down in
  add('neck', [cone(c(6, 48), S.hd.at(-3, 2), 14, 11, 0)], flesh(-0.08, 3)); { const o = c(8, 53), U = V.unit(V.add(ch.U, ch.F, 0.42)), X = V.unit(V.add(ch.F, U, -V.dot(ch.F, U))); add('collar', ringOf(o, X, ch.N, 16.4, 4.6, 20, 18), (q, n, v) => { const e = V.sub(q, o), a = atan2(V.dot(e, ch.N), V.dot(e, X)) / rad; return { ...hide(0.08, 4)(q, n, v), d: abs(mod(a, 24) - 12) < 1.6 ? -1 : 0 }; }, { eps: 0.5 }); }
}

// ---------------------------------------------------------------- his lungs: two boards and the hide between them, hinged at the small of his back
function bellows(S, add, mk) {
  const { ch, p } = S, L = 62, O = ch.at(-28, -4), way = (t) => V.add(V.mul(ch.U, cos(t * rad)), ch.F, -sin(t * rad)), wide = (s) => 5 + 17 * sin(min(1, s * 1.16) * PI * 0.5), K = 6, t0 = 3, t1 = 3 + p.bel;
  const leaf = (t, w, r, l = 1) => { const d = way(t), A = []; for (const x of [-1, -0.5, 0, 0.5, 1]) { const e = l * (1 - 0.16 * x * x); A.push(cone(V.add(V.add(O, d, 5), ch.N, x * w * 0.3), V.add(V.add(O, d, L * e * 0.6), ch.N, x * w * wide(0.6) / 22), r * 0.7, r, 1.5), cone(V.add(V.add(O, d, L * e * 0.6), ch.N, x * w * wide(0.6) / 22), V.add(V.add(O, d, L * e), ch.N, x * w * 0.86), r, r, 1.5)); } return A; };
  const loc = (q) => { const e = V.sub(q, O), u = V.dot(e, ch.U), f = V.dot(e, ch.F); return [hypot(u, f), atan2(-f, u) / rad, V.dot(e, ch.N)]; }, ribs = []; for (let k = 0; k <= K * 2; k++) { const t = lerp(t0 + 1.5, t1 - 1.5, k / (K * 2)), hill = k % 2 ? 1 : 0; ribs.push(...leaf(t, hill ? 20 : 16.4, max(2, (p.bel * rad * L * 0.7) / (K * 4.2)), hill ? 0.98 : 0.9)); }
  add('bag', ribs, (q, n, v) => { const [s, t] = loc(q), g = ((t - t0 - 1.5) / max(1, t1 - t0 - 3)) * K, f = mod(g, 1), w = turned(v, n, V.unit(V.add(ch.N, n, 0.5)), 0.9) + 0.05 + (f > 0.5 ? 0.1 : -0.1); return { ...hide(0, 8)(q, n, w), d: min(f, 1 - f) * s * (p.bel / K) * rad < 0.8 ? -2 : 0 }; }, { eps: 0.6, selfSeam: 5 });
  for (const [nm, t, dv] of [['in', t0, -0.06], ['out', t1, 0.05]]) add('board' + nm, leaf(t, 21.5, 2.6), (q, n, v) => { const [s, , r] = loc(q), e = min(L - s, 21 * wide(s / L) / 22 - abs(r)); const g = abs(mod(r + 40, 9) - 4.5) < 0.6; return hypot(mod(s, 9) - 4.5, e - 4) < 1.5 && s > 14 ? brass(0.25)(q, n, v) : { R: WOOD, v: v * 0.96 + 0.05 + dv, cuts: CW, d: g ? -1 : 0 }; }, { eps: 0.5 });
  // the handle it was worked by, when there was somebody else to do it; and the pipe into him
  { const d = way(t1), e = V.add(O, d, L); add('grip', [cone(V.add(e, d, -4), V.add(e, d, 9), 2.6, 2.2, 0), cone(V.add(V.add(e, d, 9), ch.N, -7), V.add(V.add(e, d, 9), ch.N, 7), 2.4, 2.4, 0)], iron(0.1, 0.4, 9), { eps: 0.4 }); mk.lung = V.add(O, d, L * 0.7); }
  add('pipe', [cone(V.add(O, ch.U, 6), V.add(O, ch.U, -6), 7, 6, 0), cone(V.add(O, ch.U, -5), ch.at(-12, -9, 12), 5.4, 5, 3)], (q, n, v) => ({ ...brass(0.02)(q, n, v), d: abs(V.dot(V.sub(q, O), ch.U) - 2) < 1 ? -2 : 0 }), { eps: 0.4 });
}

// ---------------------------------------------------------------- his face: the furnace's
function head(S, add, mk) {
  const h = S.hd, p = S.p, a = (f, u, r = 0) => h.at(f, u, r), w = iron(0.06, 0.4, 11), lit = p.look > 0.1, brow = (r) => 6.6 + abs(r) * 0.52, lipU = (r) => 0.4 - r * r * 0.034;
  add('helm', [ell(a(-1, 7), [13.4, 13, 12.6], h, 0), cone(a(5, 3, -5.4), a(4, -6, -4.6), 9, 8, 5), cone(a(5, 3, 5.4), a(4, -6, 4.6), 9, 8, 5), ell(a(-3, -4), [10, 8, 10.6], h, 5)], (q, n, v) => {
    const [f, u, r] = h.inv(q), m = w(q, n, v), ar = abs(r), b = brow(r); if (f < 2) return { ...m, d: abs(f + 1.4) < 0.7 || abs(u - 1) < 0.6 ? -2 : 0 };
    if (ar > 2 && ar < 11 && u < b - 0.6 && u > b - 5.6 + (ar < 3.6 ? 1.4 : 0) + max(0, ar - 8.4) * 0.7) { if (!lit) return { R: IRON, v: 0, i: 0, fix: 1 }; const e = b - u; if (e < 1.7 || ar < 2.7) return { R: IRON, v: 0, i: 0, fix: 1 }; return { R: FIRE, v: 0, i: p.hot || p.look > 1.4 ? (e < 2.7 ? 2 : e < 4.6 ? 4 : 3) : e < 2.7 ? 1 : e < 4.4 ? 3 : 2, fix: 1 }; }
    const y = lipU(r) - u; if (ar < 9.4 && y > 1 && y < 10.4 - ar * 0.12) { const k = mod(r + 2.1, 4.2), fang = k < 2.1 && y < 7.6 - ar * 0.2 - abs(k - 1.05) * 1.6; if (fang) return { R: IRON, v: 0, i: y > 5 ? 3 : 5, fix: 1 }; if (!p.fire) return { R: HEAT, v: 0, i: y > 6 ? 1 : 0, fix: 1 }; return { R: FIRE, v: 0, i: y < 4.4 ? 0 : y < 6.4 ? 1 : y < 8.4 ? 2 : 3, fix: 1 }; }
    return { ...m, d: ar > 9.6 && ar < 10.6 && u < 0 && u > -9 ? -2 : 0 }; }, { selfSeam: 4 });
  // the brow, hung low over the eyes and swept up; the guard down the nose; the lip over the fangs; a strap of iron up each jaw, riveted
  for (const s of [1, -1]) { add('brow' + s, [cone(a(13.6, brow(1) + 1, s * 1), a(11.6, brow(6.4) + 1.2, s * 6.4), 2.5, 2.7, 0), cone(a(11.6, brow(6.4) + 1.2, s * 6.4), a(4.6, brow(12.4) + 1.6, s * 12.6), 2.7, 2.2, 0)], (q, n, v) => ({ ...iron(0.2, 0.5, 12)(q, n, v), d: h.inv(q)[1] < brow(h.inv(q)[2]) - 0.2 ? -2 : 0 }), { eps: 0.4 });
    add('jaw' + s, [box(a(3.6, -5, s * 11.2), [2.6, 8, 1.6], h, 0.8)], (q, n, v) => { const [, u] = h.inv(q); return abs(mod(u, 5) - 2.5) < 0.9 && u < 1 ? { ...brass(0.1)(q, n, v) } : iron(0.12, 0.4, 13)(q, n, v); }, { eps: 0.4 }); }
  add('guard', [cone(a(12, 17), a(15.4, 8), 2, 2.5, 0), cone(a(15.4, 8), a(17, 1.6), 2.5, 3.2, 0)], (q, n, v) => iron(0.22, 0.5, 14)(q, n, v), { eps: 0.4 });
  { const T = []; for (let i = -4; i < 4; i++) { const g = (r) => a(sqrt(max(0, 1 - (r / 14) ** 2)) * 11.5 + 2.6, lipU(r), r); T.push(cone(g(i * 2.4), g((i + 1) * 2.4), 1.7, 1.7, 0)); } add('lipiron', T, iron(0.2, 0.4, 15), { eps: 0.4 }); }
  add('chin', [cone(a(11, -10.6, -5), a(11, -10.6, 5), 2.6, 2.6, 0), cone(a(11, -10.6, 5), a(2, -9, 10), 2.6, 2.4, 0), cone(a(11, -10.6, -5), a(2, -9, -10), 2.6, 2.4, 0)], (q, n, v) => iron(0.1, 0.4, 16)(q, n, v), { eps: 0.4 });
  // the crown, cast in one with it: a hoop and nine points, the tallest over the nose
  const T = [], C0 = (g, u, k = 1) => a(-1 + cos(g) * 13 * k, u, sin(g) * 12.6 * k); for (let i = 0; i < 9; i++) { const g = ((i / 9) * 360) * rad, l = i === 0 ? 19 : i % 2 ? 9.5 : 13.5, c = cone(C0(g, 15), C0(g, 17 + l, 1.12), i ? 3.7 : 4.2, 0.5, 0); c.i = i; T.push(c); }
  add('points', T, (q, n, v) => { const c = nearest(T, q), t = along(c, q); if (p.hot && t < 0.34 + 0.1 * (c.i % 2)) return { R: t < 0.12 ? FIRE : HEAT, v: 0, i: t < 0.12 ? 2 : t < 0.24 ? 4 : 2, fix: 1 }; return iron(0.12, 0.5, 17)(q, n, v); }, { eps: 0.4 });
  add('band', ringOf(a(-1, 15.4), h.F, h.N, 13, 2.7, 22, 12.6), (q, n, v) => { const [f, u, r] = h.inv(q), g = atan2(r, f) / rad; return hypot((mod(g + 20, 40) - 20) * 0.22, u - 15.4) < 1.6 ? { R: BRASS, v: 0, i: u > 15.8 ? 5 : 3, fix: 1 } : { ...iron(0.14, 0.4, 18)(q, n, v), d: u < 13.8 ? -2 : 0 }; }, { eps: 0.4 });
  add('flue', [cone(a(-1, 12), a(-1, 15), 10, 10, 0)], () => (p.hot ? { R: FIRE, v: 0, i: 3, fix: 1 } : { R: SOOT, v: 0, i: 0, fix: 1 }), { eps: 0.4, noShadow: true });
  mk.head = a(0, 4); mk.eye = a(12, 6, 6); mk.mouth = a(14, -5); mk.crown = a(-1, 20); mk.neck = S.ch.at(10, 50);
}

// ---------------------------------------------------------------- his arms
// an open hand: a broad palm and four fingers and a thumb that stand apart. w the wrist, D its way, N the way the palm looks, c how far they are crooked
function paw(w, D, N, c, k) {
  const X = V.unit(V.cross(D, N)), at = (d, s, n = 0) => V.add(V.add(V.add(w, D, d * k), X, s * k), N, n * k), O = [box(at(6.4, 0), [6.4 * k, 6.6 * k, 3.4 * k], { F: D, U: X, N }, 2.4 * k, 2)];
  const fin = (b, side, L, bend, ra) => { const dir = (g) => V.unit(V.add(V.add(V.mul(D, cos(side) * cos(g)), X, sin(side) * cos(g)), N, sin(g))), m = V.add(b, dir(bend * 0.4), L * 0.52 * k), e = V.add(m, dir(bend), L * 0.48 * k); O.push(cone(b, m, ra * k, ra * 0.94 * k, 0.6), cone(m, e, ra * 0.94 * k, ra * 0.62 * k, 0)); };
  for (let i = 0; i < 4; i++) fin(at(11.4 - abs(i - 1.4) * 0.5, (i - 1.5) * 3.7), (i - 1.5) * 13 * rad, [10, 11.6, 11, 8.6][i], (18 + 110 * c) * rad, 2.05); fin(at(4, -5.6, 1), -58 * rad, 10, (20 + 50 * c) * rad, 2.3); return O;
}
const bellWay = (S) => { const d1 = V.unit(V.sub(S.aN.el, S.aN.top)); return V.unit(V.add(V.add(d1, [0, 1, 0], 0.45 * clamp(d1[1] + 0.35)), S.ch.N, 0.22)); };
function arm(S, a, add, mk) {
  const { p, d, N } = S, far = a.far, nm = far ? 'F' : 'N', dv = far ? -0.1 : 0.02, k = far ? 0.96 : 1, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, bs = V.unit(V.sub(d1, d2)), up = V.mul(bs, -1), [X, Y] = axes(d2), w = flesh(dv, far ? 5 : 6), BA0 = bellWay(S), at = (t) => V.add(a.top, d1, t), fr1 = { F: d1, U: up, N: V.unit(V.cross(d1, up)) };
  // the round of the shoulder; the upper arm with its two muscles; the elbow; the forearm swelling below it
  add('arm' + nm, [ell(a.top, far ? [15.4, 16.4, 14] : [11, 11, 11], S.ch, 0), cone(at(8), at(27), far ? 11.4 : 12.6, far ? 10.6 : 11, 6), ell(V.add(at(24), up, far ? 2 : 3.4), [12.4 * k, 8.8 * k, 10 * k], fr1, 5), ell(V.add(at(far ? 25 : 22), bs, far ? 1.6 : 4), [far ? 11 : 15, 8.6 * k, 9.6 * k], fr1, 4), cone(at(28), a.el, 9.8 * k, 8.8 * k, 4), cone(a.el, V.add(a.el, d2, 11), 9 * k, 12.6 * k, 4), cone(V.add(a.el, d2, 11), V.add(a.wr, d2, -2), 12.6 * k, 8 * k, 4)], (q, n, v) => {
    const t1 = V.dot(V.sub(q, a.top), d1), e = V.sub(q, a.el), s = V.dot(e, bs), t2 = V.dot(e, d2), m = w(q, n, v); if (abs(t1 - UPA + 1 + s * 0.5) < 0.9 && s < 6 && t2 < 8) return { ...m, d: -1 }; if (t1 > 13 && t1 < 36 && t2 < 0 && abs(s - 7 + (t1 - 25) * (t1 - 25) * 0.026) < 0.9) return { ...m, d: -1 }; if (t2 > 3 && t2 < 19 && abs(s - 4 + t2 * 0.32) < 0.8) return { ...m, d: -1 }; return m; }, { selfSeam: 4, ...(far ? {} : { through: 1, keep: (x, y, z) => { const e = V.sub([x, y, z], a.top), t = V.dot(e, BA0); const w = V.len(V.add(e, BA0, -t)); return t > 24 || w < (t > 15 ? 19.5 : 14.6); } }) });
  if (far) add('pad', [ell(V.add(a.top, d1, 1), [18, 18.6, 16], S.ch, 0), cone(at(2), at(15), 17, 15.4, 4)], (q, n, v) => { const t = V.dot(V.sub(q, a.top), d1); return { ...iron(-0.14, 0.2, 25)(q, n, v), d: abs(t - 7) < 0.7 || abs(t + 3) < 0.7 ? -1 : t > 15.2 ? 1 : 0 }; }, { keep: (x, y, z) => V.dot(V.sub([x, y, z], a.top), d1) < 17, eps: 0.5 });
  // the glove, to half way up the forearm: hide on the one, three plates of iron on the other
  const g0 = V.add(a.el, d2, 17), g1 = V.add(a.wr, d2, far ? 1 : -4), Lg = V.len(V.sub(g1, g0));
  add('cuff' + nm, [cone(g0, g1, 13.2 * k, 8 * k, 0), ...ringOf(V.add(g0, d2, 0.6), X, Y, 13.2 * k, 2.4, 16)], (q, n, v) => { const t = V.dot(V.sub(q, g0), d2), g = atan2(V.dot(V.sub(q, a.el), X), V.dot(V.sub(q, a.el), Y)); if (far) { const r = mod(t, Lg / 3); return { ...iron(0.03 + (r / Lg) * 0.3, 0.4, 21)(q, n, v), d: t < 2.4 ? 1 : r < 1.2 ? -3 : 0 }; } if (t < 2.6) return { R: GLOVE, v: v + 0.14, cuts: CK }; if (abs(t - 4) < 0.8) return { R: GLOVE, v: v - 0.1, cuts: CK, d: -1 }; if (t > 13 && t < 18) return { ...hide(0.1, 22)(q, n, v), d: t < 14 || t > 17 ? -1 : 0 }; return { R: GLOVE, v: v + 0.03 + (noise(t * 0.2, g * 2, 23) - 0.5) * 0.14, cuts: CK }; }, { eps: 0.5 });
  const flip = (q) => q && V.unit([q[0], -q[1], q[2]]), D = a.D || flip(p['d' + nm]) || d2, pal = a.D ? V.unit(V.cross(d, D)) : flip(p['p' + nm]) || V.unit(V.cross([0, 0, 1], D)), Nn = V.unit(V.add(pal, D, -V.dot(pal, D))), c = p['c' + nm], O = V.add(a.wr, D, -0.6), Xh = V.unit(V.cross(D, Nn));
  const open = !a.D && c < 0.5; add('hand' + nm, open ? paw(O, D, Nn, c, HK * k) : hand(O, D, Nn, c, HK * k, { thin: 1.24 }), (q, n, v) => { if (open) return far ? iron(0.1, 0.4, 24)(q, n, v) : flesh(0.1, 26)(q, n, v); const e = V.sub(q, O), t = V.dot(e, D) / (HK * k), s = V.dot(e, Xh) / (HK * k), kn = t > 7.4 && c > 0.6 && abs(s) < 5.6; const cut = kn && abs(s) < 5.6 && abs(mod(s + 1.5, 3) - 1.5) > 1.04, top = t > 8.6 && t < 11.8 && kn, m = far ? iron(0.08, 0.4, 24)(q, n, v) : flesh(0.12, 26)(q, n, v); return cut ? { ...m, d: -2 } : top ? { ...m, v: m.v + 0.14 } : m; }, { eps: 0.4, selfSeam: 1.2, ao: 0.6 });
  mk['hand' + nm] = a.on || V.add(a.wr, D, 9); void N;
  if (far && p.ingot) billet(add, V.add(a.wr, D, 25), D, Xh, Nn, p.ingot);
}
// a billet fresh out of the fire: long axis A
function billet(add, o, A, B, Cc, k) { const fr = { F: A, U: B, N: Cc }; add('billet', [box(o, [13, 4.6, 5], fr, 1)], (q) => { const e = V.sub(q, o), a = abs(V.dot(e, A)) / 13, b = V.dot(e, B) / 4.6; void k; return { R: FIRE, v: 0, i: a > 0.88 ? 2 : b < -0.5 ? 2 : b > 0.5 || a > 0.7 ? 3 : 4, fix: 1 }; }, { eps: 0.4, noShadow: true }); }
// the bell over his near shoulder: it was cast whole, and he cut the side out of it to get his arm through
function bell(S, add) {
  const a = S.aN, { ch, p } = S, A = bellWay(S), at = (t) => V.add(a.top, A, t), [X, Y] = axes(A), fr = { F: A, U: X, N: Y };
add('bell', [ell(at(-7), [11, 16.4, 16.4], fr, 0), cone(at(-7), at(5), 16.2, 17.2, 4), cone(at(5), at(13), 17, 20.4, 3), cone(at(13), at(17), 20.4, 24, 2), ...ringOf(at(17), X, Y, 22.6, 2.8, 26), cone(V.add(at(-17), ch.F, -4), V.add(at(-23), ch.F, -3), 2, 2, 0), cone(V.add(at(-17), ch.F, 4), V.add(at(-23), ch.F, 3), 2, 2, 0), cone(V.add(at(-23), ch.F, -3), V.add(at(-23), ch.F, 3), 2.2, 2.2, 0)], (q, n, v) => { const e = V.sub(q, a.top), t = V.dot(e, A), g = atan2(V.dot(e, X), V.dot(e, Y)), m = { R: BELL, v: v * 0.92 + 0.02 + glint(n, 10) * 0.4, cuts: CB };
    const crk = p.hot && t > -6 && t < 18 && abs(mod(g - atan2(X[2], Y[2]) - 0.3 + 0.12 * sin(t * 0.8) + PI, 2 * PI) - PI) * 20 < 1; if (crk) return { R: FIRE, v: 0, i: t > 6 ? 3 : 2, fix: 1 }; if (hypot(V.dot(e, X), V.dot(e, Y)) < 19 && t > 11) return { R: BELL, v: 0, i: 0, fix: 1 };
    if (abs(t + 6.4) < 1.15) return { ...m, d: -2 }; if (glint(n, 46) > 0.62 && t > -5 && t < 6.4) return { R: BELL, v: 0, i: BELL.length - 1, fix: 1 };
    { const j = mod(g * 21 + 5, 17) - 8.5, id = floor((g * 21 + 5) / 17), l = 5 + 5 * noise(id * 2.7, 4, 27), w = 3.4 - max(0, t - 7) * 0.3; if (t > 6.4 && t < 7 + l && abs(j + 0.8 * sin(t * 0.5 + id)) < w) return { R: GREEN, v: v * 0.7 + (t < 8.8 ? -0.1 : 0.04), cuts: [0.3, 0.6, 0.9] }; } if (abs(t - 7.6) < 1.15) return { ...m, d: -2 }; return { ...m, d: t > 15 ? 1 : 0 }; }, { eps: 0.5, holes: [cone(at(22), at(44), 18.4, 26)] });
}

// ---------------------------------------------------------------- below the belt
function legs(S, l, far, add) {
  const nm = far ? 'F' : 'N', dv = far ? -0.24 : 0, d1 = V.unit(V.sub(l.kn, l.top)), d2 = V.unit(V.sub(l.an, l.kn)), fr = l.fr, [X, Y] = axes(d2), a = (f, u, r = 0) => fr.at(f, u, r);
  add('breech' + nm, [cone(l.top, V.add(l.kn, d1, -3), 17.6, 13, 0), cone(V.add(l.kn, d1, -4), V.add(l.kn, d2, 8), 13, 12.4, 5), ell(V.add(l.kn, d2, 11), [12, 6, 12], { F: X, U: V.mul(d2, -1), N: Y }, 3)], (q, n, v) => { const t = V.dot(V.sub(q, l.kn), d1), s = V.dot(V.sub(q, l.kn), fr.N); return { R: HOSE, v: v * 1.05 + dv + 0.14 + (noise(t * 0.09, q[2] * 0.1 + q[0] * 0.05, far ? 5 : 6) - 0.5) * 0.14, cuts: CK, d: [-14, -5, 7].some((j) => abs(t - j - s * 0.22) < 0.9) ? -1 : 0 }; });
  // the boot: hide from under the knee to the sole, all one piece, two straps round it, and a cap of iron on the toe
  add('shaft' + nm, [cone(V.add(l.kn, d2, 14), V.add(l.an, d2, -2), 12, 10, 0), ...ringOf(V.add(l.kn, d2, 14.6), X, Y, 11.6, 2.4, 16)], (q, n, v) => { const e = V.sub(q, l.kn), t = V.dot(e, d2), f = V.dot(n, fr.F); void f; const m = { R: GLOVE, v: v * 1.05 + dv + 0.12 + (noise(t * 0.12, q[2] * 0.12 + q[0] * 0.06, 30) - 0.5) * 0.12, cuts: CK }; return t < 16.6 ? { ...m, v: m.v + 0.14 } : abs(t - 24) < 1.7 || abs(t - 32) < 1.7 ? { R: SOOT, v: v + dv + 0.2, cuts: [0.2, 0.45, 0.7] } : m; }, { eps: 0.5 });
  add('boot' + nm, [box(a(-6, -7.6), [7, 5.2, 8.6], fr, 2.4, 2), ell(a(-2, -1), [10.4, 9, 9.4], fr, 4), cone(a(2, -3.4), a(12, -5.8), 8.6, 7, 5), cone(a(12, -6.2), a(18.6, -7), 7.2, 6.2, 5)], (q, n, v) => { const [f, u, r] = fr.inv(q); if (u < -10) return { R: SOOT, v: 0, i: u < -11.6 || (f < 3 && f > -1) ? 0 : 2, fix: 1 }; { const e = f - 17.6 - 0.05 * r * r + (u + 7) * 0.34; if (e > 0) return { ...iron(dv * 0.7 - 0.08, 0.26, 32)(q, n, v), d: e < 1.1 ? -2 : 0 }; } void r; return { R: GLOVE, v: v * 1.05 + dv + 0.12, cuts: CK, d: abs(f - 3 + u * 0.4) < 1.5 && u > -7 ? -1 : 0 }; }, { eps: 0.5, selfSeam: 2, keep: (x, y, z) => fr.inv([x, y, z])[1] > -AH + 0.4 });
}
// the apron: ox-hide as thick as a thumb, in broad folds, split up his near side; a knee that comes forward takes it along
function apron(S, add, mk) {
  const { pel, p } = S, N = 12, A0 = -76, A1 = 66, ang = (i) => (A0 + ((A1 - A0) * i) / (N - 1)) * rad, L = 50, O = pel.at(3, 2), F = [cos(p.yaw * rad), 0, sin(p.yaw * rad)], R = [-F[2], 0, F[0]], inn0 = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0.8, 0], is = Array.from({ length: N }, (_, i) => i), D = (a) => V.add(V.mul(F, cos(a)), R, sin(a));
  const A = is.map((i) => pel.at(3 + cos(ang(i)) * 25, 3, sin(ang(i)) * 28)), B = is.map((i) => { const a = ang(i), f = cos(a), r = sin(a), k = 1 - inn0[i] * 0.24; return [O[0] + F[0] * f * 27 * k + R[0] * r * 29 * k - p.sag * (0.7 + 0.4 * (1 - abs(f))), min(-6, O[1] + L + 3 * f - 4 * abs(r) - abs(p.sag) * 0.2), O[2] + F[2] * f * 27 * k + R[2] * r * 29 * k]; });
  const over = (A, B, a, m) => { let go = 0; for (const l of [S.lN, S.lF]) { const k = l.kn[1] > B[1] ? V.mix(l.top, l.kn, clamp((B[1] - l.top[1]) / ((l.kn[1] - l.top[1]) || 1))) : l.kn, t = clamp((k[1] - A[1]) / ((B[1] - A[1]) || 1), 0.45, 1), z = V.dot(V.sub(k, V.mix(A, B, t)), V.cross([0, 1, 0], D(a))); if (abs(z) > 24) continue; go = max(go, (V.dot(V.sub(k, V.mix(A, B, t)), D(a)) + m) / t); } return min(go, 9 + 31 * clamp(D(a)[2] * 1.6, 0, 1)); };
  const g = B.map((b, i) => max(0, over(A[i], b, ang(i), 1 + 17 * clamp(D(ang(i))[2] * 1.5, 0, 1) - inn0[i] * 3))); for (let k = 0; k < 3; k++) for (let i = 0; i < N; i++) g[i] = max(g[i], 0.46 * ((g[i - 1] ?? g[i]) + (g[i + 1] ?? g[i]))); const E = B.map((b, i) => (g[i] > 0 ? V.add(V.add(b, D(ang(i)), g[i]), [0, -1, 0], g[i] * 0.2) : b));
  const T = is.map((i) => { const c = cone(A[i], E[i], 4, 3.8, 4); c.i = i; return c; }), w = hide(0.06, 7), web = []; for (let i = 0; i < N - 1; i++) for (const t of [0.3, 0.5, 0.68, 0.84, 1]) web.push(cone(V.mix(A[i], E[i], t), V.mix(A[i + 1], E[i + 1], t), t === 1 ? 3.7 : 3.4, t === 1 ? 3.7 : 3.4, t === 1 ? 1.5 : 4));
  const side = (q, k, t) => { const c = V.add(k.a, k.d, clamp(t)), n = V.sub(T[min(N - 1, k.i + 1)].a, T[max(0, k.i - 1)].a), m = V.unit([n[0], 0, n[2]]); return V.dot(V.sub(q, c), m); };
  add('apron', [...T, ...web], (q, n, v) => { const k = nearest(T, q), t = along(k, q), e = V.sub(q, V.add(O, [0, 1, 0], 24)), inn = V.dot(n, e) < -3; if (inn) return { R: HIDE, v: v * 0.4, cuts: CH, d: -1 }; const flat = V.unit(V.add(V.unit([e[0], 0, e[2]]), [0, 1, 0], 0.1)), m = V.unit(V.add(flat, n, 0.45)), v2 = turned(v, n, m, 1), s = side(q, k, t), edge = (k.i === 0 && s < 1) || (k.i === N - 1 && s > -1);
    const burn = 0.985 - 0.07 * noise(k.i * 0.9 + 0.3 + s * 0.1, 1, 33); if (p.hot && t > burn && t < burn + 0.035) return { R: FIRE, v: 0, i: 2, fix: 1 }; if (t > burn + (p.hot ? 0.035 : 0)) return { R: SOOT, v: v2 + 0.1, cuts: [0.3, 0.6, 0.85] }; if (t > burn - 0.04) return { ...w(q, n, v2), d: -1 }; if (edge) return { R: GLOVE, v: v2 + 0.12, cuts: CK };
    if (inn0[k.i] && t > 0.24 && abs(s) < 1 + 1.6 * t) return { ...w(q, n, v2 - 0.12), d: -1 }; return w(q, n, v2); }, { selfSeam: 2.6 });
  // the tongs at his near hip, on a ring, swinging
  { const o = pel.at(-6, 2, 31), g2 = p.sw * rad, dn = V.unit([sin(g2), cos(g2), 0.08]), X = V.unit(V.cross(dn, [0, 0, 1])), q0 = (t, s) => V.add(V.add(o, dn, t), X, s); add('tongs', [...ringOf(q0(3, 0), dn, X, 3.6, 1.3, 10), cone(q0(6, 0.6), q0(27, 3.4), 1.7, 1.7, 0), cone(q0(6, -0.6), q0(27, -3.4), 1.7, 1.7, 0), cone(q0(27, 3.4), q0(33, -4), 2, 2, 0), cone(q0(27, -3.4), q0(33, 4), 2, 2, 0), cone(q0(33, -4), q0(41, -1.4), 2, 1.4, 0), cone(q0(33, 4), q0(41, 1.4), 2, 1.4, 0), ell(q0(30, 0), [2.8, 2.8, 2.8], pel, 0)], iron(0.2, 0.4, 34), { eps: 0.4 }); }
  const mid = V.mix(V.mix(A[6], E[6], 0.5), V.mix(A[7], E[7], 0.5), 0.3); mk.vee = mid; mk.hem = E[6];
}

// ---------------------------------------------------------------- the sledge
// O the place on the haft all is measured from, d along it, E the way its face looks, N out of its flat
export function sledge(add, O, d, E, N, mk = {}, how = 1) {
  const at = (t, s = 0, n = 0) => V.add(V.add(V.add(O, d, t), E, s), N, n), fr = { F: d, U: E, N }, loc = (q) => { const e = V.sub(q, O); return [V.dot(e, d), V.dot(e, E), V.dot(e, N)]; }, hot = how > 1;
  add('haft', [cone(at(BUTT), at(HT - 8), 3.7, 3.3, 0), ell(at(BUTT), [3, 4.8, 4.8], fr, 1)], (q, n, v) => { const [t] = loc(q); if (t < BUTT + 4) return { ...iron(0.12, 0.4, 41)(q, n, v), d: t > BUTT + 3 ? -2 : 0 }; if (t < 17) { const k = mod(t, 5); return { R: GLOVE, v: v + 0.12, cuts: CK, d: k < 1.1 ? -1 : 0 }; } if (hot && t > HT - 26) return { R: HEAT, v: v * 0.7 + 0.1 + (t - HT + 26) * 0.012, cuts: CK }; return { R: WOOD, v: v + 0.08 + (noise(t * 0.05, 1, 42) - 0.5) * 0.2, cuts: CW }; }, { eps: 0.4 });
  add('socket', [box(at(HT - 15), [6, 6.4, 6], fr, 1.4), ...[-20, -26].map((t) => ell(at(HT + t), [1.6, 5, 5], fr, 0))], (q, n, v) => ({ ...brass(0.04)(q, n, v), d: abs(loc(q)[0] - HT + 18) < 0.7 ? -2 : 0 }), { eps: 0.4 });
  // the head: a block with its corners off, waisted, a band of bronze about the middle of it, a face at each end beaten bright
  add('maul', [box(at(HT), [11, 14, 10.4], fr, 2.4), box(at(HT, 17), [13.4, 7, 12.6], fr, 2.6), box(at(HT, -17), [13.4, 7, 12.6], fr, 2.6)], (q, n, v) => { const [t, s, r] = loc(q), as = abs(s), x = abs(t - HT), face = abs(V.dot(n, E)) > 0.8 && as > 20, ed = max(x / 13.4, abs(r) / 12.6), ds = hypot((t - HT) * 0.95, r), lo = N[1] * r + d[1] * (t - HT) > 0; if (face) { const i = ed > 0.84 ? (lo ? 3 : 6) : ds < 7.2 ? (ds > 5.8 ? (lo ? 6 : 3) : 4) : 5; return hot ? { R: FIRE, v: 0, i: [0, 0, 0, 2, 3, 4, 4][i], fix: 1 } : { R: IRON, v: 0, i }; } if (hot) { const k = as + noise(t * 0.2, s * 0.2, 43) * 6 + (v - 0.5) * 9; return as < 6 ? { R: HEAT, v, cuts: CK } : { R: FIRE, v: 0, i: k > 25 ? 4 : k > 19 ? 3 : k > 12 ? 2 : k > 7 ? 1 : 0, fix: 1 }; }
    if (as < 5.4) return { R: BELL, v: v * 0.92 + 0.04 + glint(n, 10) * 0.4, cuts: CB, d: as > 4.2 ? -2 : 0 }; const m = iron(0.1, 0.4, 44)(q, n, v); if (as > 22.6) return { ...m, v: m.v + 0.24 }; if (abs(as - 10.6) < 0.7) return { ...m, d: -2 }; if (as > 11.6 && (x > 11.4 || abs(r) > 11)) return { ...m, d: 1 }; return m; }, { eps: 0.5, selfSeam: 3 });
  mk.top = at(HT); mk.face = at(HT, 24); mk.butt = at(BUTT);
}

// ---------------------------------------------------------------- a picture of him
// what his own fire does to whatever of him stands near it and looks its way, in the shade: the dark of it goes red
function warm(mat, fb, k) { return (q, n, v) => { const m = mat(q, n, v); if (m.fix || !k) return m; const e = V.sub(fb, q), l = V.len(e); if (l > 46 * k) return m; const w = V.dot(n, e) / (l || 1) * (1 - l / (54 * k)); return w > 0.42 && v < 0.5 ? { R: HEAT, v: 0, i: w > 0.62 ? 3 : 2, fix: 0 } : w > 0.24 && v < 0.4 ? { R: HEAT, v: 0, i: 1 } : m; }; }
// and the iron itself, when it runs red: by how near the fire it is
function red(mat, fb, k, ch) { return (q, n, v) => { const m = mat(q, n, v); if (m.fix || m.R !== IRON || !k) return m; const [f, u, r] = ch.inv(q), l = V.len(V.sub(q, fb)) / k, wd = 21 + (u - 14) * 0.1, front = f > 4 && abs(r) < wd && u < 32, sh = (v - 0.5) * 7; if (front) { if (m.d === -2) return { R: SOOT, v: 0, i: 0, fix: 1 }; const i = l - sh < 20 ? 4 : l - sh < 24.5 ? 3 : 2; return { R: HEAT, v: 0, i: k > 0.7 ? i : i - 1 }; } return l < 36 && k > 0.7 ? { ...m, d: (m.d || 0) - 1 } : m; }; }
export function build(p) {
  const S = solve(p), G = [], mk = {}, fb = S.ch.at(34, 11), add = (name, solids, mat, o = {}) => { let m = /^(fire|billet|flue)$/.test(name) ? mat : warm(mat, fb, p.fire ? (p.fire > 1 ? 1.2 : 0.9) : 0); if ((p.hot || p.glow) && /^(case|hoop)/.test(name)) m = red(m, fb, p.hot || p.glow, S.ch); G.push({ name, solids, mat: m, ...o }); };
  trunk(S, add, mk); bellows(S, add, mk); head(S, add, mk); legs(S, S.lN, 0, add); legs(S, S.lF, 1, add); apron(S, add, mk); arm(S, S.aN, add, mk); arm(S, S.aF, add, mk); bell(S, add);
  if (p.ham) sledge(add, S.G, S.d, S.E, S.N, mk, p.ham);
  return { S, G, mk };
}
const num = (c) => (typeof c === 'number' ? c : C(c)), STEP = stepUp([IRON, SKIN, HIDE, GLOVE, HOSE, BELL, WOOD]); export const KEEP = new Set([...FIRE.slice(2), ...GOLD.slice(2)].map(num));
export function paint(p) {
  const { G, mk } = build(p), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP);
  // the mark burnt into the apron: always the same pixels, and only where the apron is what is seen
  if (mk.vee) { const id = G.findIndex((g) => g.name === 'apron') + 1, cx = round(mk.vee[0] + OX + (p.vx || 0)), top = round(mk.vee[1] + OY - 8), at = veeAt(15, cx, top); for (let y = top - 1; y < top + 18; y++) for (let x = cx - 12; x <= cx + 12; x++) { const c = at(x, y), k = y * W + x; if (c && Q.g[k] === id) L.d[k] = num(GOLD[c === '+' ? 4 : c === '#' ? 3 : 2]); } }
  clipBelow(L, OY + 1); F.finish(); settle(L, KEEP); crumbs(L, 60); // the stroke behind the sledge: behind him, or (`over`) across the front of him, under nothing but the sledge itself
  if (p.smear) { const T = p.over ? new Frame(W, H, OX, OY).img : L, own = new Set(G.map((g, i) => (/^(haft|socket|maul)$/.test(g.name) ? i + 1 : -1)));
    for (const [Q2, w, from] of p.smear) { if (!(p.ham > 1) && w > 8) crescent(T, Q2, [IRON[6], IRON[6], IRON[6]], w * 0.34, 0.68, OX, OY); crescent(T, Q2, p.ham > 1 ? [FIRE[4], FIRE[3], FIRE[1]] : [IRON[5], IRON[4], IRON[3]], w, from ?? p.tail ?? 0.3, OX, OY); }
    if (p.over) for (let k = 0; k < T.d.length; k++) if (T.d[k] >>> 24 && !own.has(Q.g[k])) L.d[k] = T.d[k]; }
  clipBelow(L, OY + 1);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [round(q[0]), round(q[1])]; return { layers: { body: L }, at };
}
