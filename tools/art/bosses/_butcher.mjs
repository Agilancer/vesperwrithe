// The Larder Butcher, made again: the figure (tools/art/bosses/undercroft.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: he keeps the larder under the great hall, and he has kept it so long that nobody remembers engaging him. A hill of a man with no
// neck to speak of: the head sits down in the shoulders like a pudding in a dish. Forearms like his own hams; a great front in a butcher's
// striped shirt with the sleeves torn off it, and a hide apron over that, crossed and tied behind; a red cloth at his throat; a cook's tall
// cap, which he believes in; small eyes a long way in, a nose that has been hit with a door, a moustache he waxes, a row of bottom teeth.
// What he carries is a cleaver the size of a shield, and a meat hook on a chain. At half his life he throws the hook away and draws the
// other cleaver from the back of his apron. He eats at his work.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs). Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. A part's own
// space is [f, u, r]. His own px are the larder's.
import { C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim, hand } from './_figure.mjs';

export const W = 760, H = 520, OX = 370, OY = 470;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round } = Math;
const FD = PAL.FOES_DEAD_RAW, FG = PAL.FOES_GARRISON_RAW, B1 = PAL.BOSSES_1, EN = PAL.ENV, PH = PAL.PHOBOS;
export const SKIN = B1.meat, NAVY = FG.nightblue, LINEN = PAL.ARMS.linen, HIDE = FG.hide, HOSE = PH.hose, BOOT = PAL.HERO.leather, CAP = PAL.ARMS.ivory, TASH = FG.black, BRASS = FG.brass, STEEL = [...FG.steel], WOOD = EN.wood, RED = PH.blood, INKY = FG.black, FLAME = EN.flame, HAM = FD.skinR, BONE = FD.bone, STRAP = PH.leather;
const CS = [0.08, 0.24, 0.46, 0.7, 0.92], CN = [0.14, 0.34, 0.6, 0.86], CL = [0.12, 0.3, 0.54, 0.8], CH = [0.12, 0.28, 0.46, 0.68, 0.9], CK = [0.1, 0.24, 0.42, 0.62, 0.84], CB = [0.12, 0.28, 0.46, 0.66, 0.85, 0.96], CW = [0.12, 0.32, 0.56, 0.82], CT = [0.1, 0.26, 0.44, 0.64, 0.82, 0.95];

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw, lean, bend (how much further his shoulders tip than his loins), twist; hy hd hr: his face's turn, dip and roll, its own and not
// his back's; breath; belly [forward, up]: how his front has been thrown; jaw; look; ang: his brows; puff: his cheeks full
// fN fF: the feet [x, lift, z]; tN tF: toes turned out; kN kF: the foot tipped (toes down); knee: how far the knees are thrown out
// hN hF: his wrists [x, height, z]; eN eF: where the elbows go; cN cF: how far shut; pN dN pF dF: a palm, a hand's own way
// have, haveF: what is in the hand (cleaver steel hook ham rib bone cask); wa, wc, wr and va, vc, vr: which way it points (90 up), swung to the eye, turned round its own length
// cap: on his head; crush: how far down over his eyes; knives: at his belt; stl: the steel hung there; spare: the other cleaver in the back of his apron; links: a string of sausages round his neck
// sag, hs, cp, sw: what hangs, dragged back (the apron; cap and moustache; the neckcloth; the steel and the links)
export const BASE = { hip: [-6, 72], yaw: 32, lean: 4, bend: 10, twist: 4, hy: -6, hd: 4, hr: 0, breath: 0, belly: [0, 0], fN: [20, 0, 17], fF: [-20, 0, -15], tN: 14, tF: -24, kN: 0, kF: 0, knee: 0.35,
  hN: [46, 78, 40], hF: [-30, 62, -36], eN: [-0.8, -0.5, 1], eF: [-0.9, 0, -1], cN: 1, cF: 1, pN: null, dN: null, pF: null, dF: null,
  have: 'cleaver', haveF: 'hook', wa: 34, wc: 14, wr: 0, va: -90, vc: 0, vr: 0, cap: 1, crush: 0, knives: 1, stl: 1, spare: 1, links: 0, jaw: 0, look: 0.6, ang: 0.4, puff: 0, sag: 0, hs: 0, cp: 0, sw: 0 };
export const P = (o) => ({ ...BASE, ...o });
const UPA = 42, FOA = 40, THI = 36, SHI = 34, AH = 12, HS = 1.36, SH = 44;
export const REACH = 60;   // how far the end of the cleaver is from the fist that holds it

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], p.zz || 0], p.yaw, p.lean), ch = frameOf(pel.at(0, 6, 0), p.yaw + p.twist, p.lean + p.bend);
  const hf = frameOf(ch.at(15, 50, 0), p.yaw + p.twist * 0.5 + p.hy, p.hd, [0, 0, 0], p.hr), hd = { ...hf, at: (f, u, r = 0) => hf.at(f * HS, u * HS, r * HS), inv: (q) => V.mul(hf.inv(q), 1 / HS) };
  const b = p.breath * 0.7, sN = ch.at(-3, SH + b, 33), sF = ch.at(-3, SH + b, -33), arm = (top, w, e) => { const k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)) }; }, hw = (h) => [h[0], -h[1], h[2]];
  const way = (a0, s0, r0) => { const a = a0 * rad, s = s0 * rad, u = [cos(a) * cos(s), -sin(a), cos(a) * sin(s)]; let n = V.add([0, 0, 1], u, -u[2]); if (V.len(n) < 0.1) n = [0, 1, 0]; n = V.unit(n); const m = V.unit(V.cross(u, n)), r = r0 * rad, N = V.unit(V.add(V.mul(n, cos(r)), m, sin(r))); return { d: u, N, E: V.unit(V.cross(N, u)) }; };   // (E: the side that leads when he brings it down before him)
  const leg = (f, s, t, k) => { const top = pel.at(-1, -4, s * 14), an = [f[0], -(AH + f[1]), f[2]], q = ik3(top, an, THI, SHI, [1, 0.1, s * p.knee]); return { top, kn: q.mid, an: q.end, fr: frameOf(q.end, p.yaw + t, k) }; };
  return { p, pel, ch, hd, arm, sN, sF, aN: arm(sN, hw(p.hN), p.eN), aF: arm(sF, hw(p.hF), p.eF), wN: way(p.wa, p.wc, p.wr), wF: way(p.va, p.vc, p.vr), lN: leg(p.fN, 1, p.tN, p.kN), lF: leg(p.fF, -1, p.tF, p.kF) };
}

// ---------------------------------------------------------------- what each is made of
// the light on a thing as if it faced the way m and not the way n it was found to (what is stitched of many pieces is lit as the one sheet it is)
const turned = (v, n, m, k = 1) => v + 0.62 * k * (max(-0.35, V.dot(m, LIGHT)) - max(-0.35, V.dot(n, LIGHT)));
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k, mod = (a, b) => ((a % b) + b) % b;
export const plain = (R, cuts, dv = 0, sp = 0) => (q, n, v) => ({ R, v: v + dv + (sp ? glint(n, 20) * sp : 0), cuts });
export const brass = (dv = 0) => (q, n, v) => ({ R: BRASS, v: v * 0.86 + dv + 0.02 + glint(n, 12) * 0.36, cuts: CB });
const flesh = (dv = 0, sd = 1) => (q, n, v) => ({ R: SKIN, v: v * 1.0 + dv + 0.05 + (noise(q[0] * 0.08 + q[2] * 0.05, q[1] * 0.08, sd) - 0.5) * 0.08, cuts: CS });
const hide = (dv = 0, sd = 1) => (q, n, v) => ({ R: HIDE, v: v * 1.02 + dv + (noise(q[0] * 0.035 + q[2] * 0.03, q[1] * 0.022, sd) - 0.5) * 0.12, cuts: CH });
const hang = (A, B, n, r0, r1, k = 5) => Array.from({ length: n }, (_, i) => { const c = cone(A(i), B(i), typeof r0 === 'function' ? r0(i) : r0, typeof r1 === 'function' ? r1(i) : r1, k); c.i = i; return c; });
const nearest = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; };
const along = (c, q) => V.dot(V.sub(q, c.a), c.d) / c.l2;
export const ringOf = (o, A, B, r, w, n = 18, r2 = r) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r2 * sin(g)); const c = cone(q(a), q(b), w, w, 0); c.i = i; return c; });
const axes = (d) => { const x = V.unit(V.cross(d, abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])); return [x, V.unit(V.cross(x, d))]; };
const fat = (q, d) => (q.t === 0 ? { ...q, ra: q.ra + d, rb: q.rb + d, rc: q.rc + d, R: q.R + d } : { ...q, ra: q.ra + d, rb: q.rb + d, R: q.R + d });

// ---------------------------------------------------------------- the trunk: the shirt, and the apron over it
const BIB = (u) => (u > 36 ? 13 - (u - 36) * 0.2 : u > 10 ? 13 + (36 - u) * 0.62 : 29.5 + (10 - u) * 0.1);   // how wide the apron is at a height of his chest
function trunk(S, add) {
  const { ch, pel, p } = S, b = p.breath, c = (f, u, r = 0) => ch.at(f, u, r), [bx, by] = p.belly;
  const G = [ell(c(14 + bx * 0.6, 9 + by, 0), [36 + b + bx * 0.4, 28, 36 + b * 0.6], ch, 0), ell(c(0, 34 + by * 0.3), [26 + b, 21, 31 + b], ch, 14), ell(c(-10, 42), [21, 17, 30], ch, 12), ell(c(-9, 12), [23, 24, 29], ch, 14), cone(c(-6, 49, -20), c(-6, 49, 20), 11, 11, 10)];
  add('shirt', G, (q, n, v) => { const [f, u, r] = ch.inv(q), y = u - by * 0.6 + abs(r) * 0.05 - f * 0.04, k = mod(y, 11.6);
    if (f < 6 && abs(abs(r) - 5 - (u - 6) * 0.5) < 3.4 && u > 4 && r > -30) { const e = abs(r) - 5 - (u - 6) * 0.5; return { ...hide(0.06, 3)(q, n, v), d: abs(e) > 2.6 ? -2 : 0 }; }   // the straps, crossed on his back
    if (f < 16 && f > 2 && abs(abs(r) - 21) < 3.2 && u > 40) return { ...hide(0.06, 3)(q, n, v), d: abs(abs(r) - 21) > 2.4 ? -2 : 0 };
    return k < 5.4 ? { R: NAVY, v: v * 0.88 + 0.19, cuts: CN } : { R: LINEN, v: v * 0.8 + 0.21, cuts: CL }; }, { selfSeam: 4, cast: 0.1 });
  apron(S, add, G);
  // the belt, the knives in it, the steel on its hook
  { const o = pel.at(3, 4), B = ringOf(o, pel.F, pel.N, 31.4, 3, 26, 32.6); add('belt', B, (q, n, v) => { const [f, u, r] = pel.inv(q); void f; return { R: STRAP, v: v * 0.86 + 0.03, cuts: CK, d: abs(u - 4) < 0.7 ? -1 : mod(Math.atan2(r, f) / rad, 14) < 2.6 ? 1 : 0 }; }, { eps: 0.4 }); }
  const g = (p.sw - 78 * clamp((46 - p.hip[1]) / 24)) * rad, dn = V.unit([sin(g), cos(g), 0.05]);
  if (p.knives) { const o = pel.at(-10, 6, 33), fr = { F: V.unit(V.cross(dn, [0, 0, 1])), U: V.mul(dn, -1), N: [0, 0, 1] }; add('pouch', [box(V.add(o, dn, 11), [9, 11, 3.4], fr, 1.6, 0)], (q, n, v) => { const e = V.sub(q, o), t = V.dot(e, dn), s = V.dot(e, fr.F); return { ...hide(0.04, 6)(q, n, v), d: t < 2.4 || abs(abs(s) - 3) < 0.7 || t > 19.6 ? -2 : 0 }; }, { eps: 0.4 });
    for (const [i, s, l] of [[0, -5.6, 9], [1, 0, 11], [2, 5.4, 8]]) add('knife' + i, [cone(V.add(V.add(o, fr.F, s), dn, 0), V.add(V.add(o, fr.F, s * 1.14), dn, -l), 2.2, 2.6, 0)], (q, n, v) => { const t = -V.dot(V.sub(q, o), dn); return t < 2.4 ? { R: STEEL, v: v + 0.1, cuts: CB } : { R: i === 1 ? WOOD : BONE, v: v * 0.95 + 0.04, cuts: CK, d: abs(t - l + 2.4) < 0.6 ? -1 : 0 }; }, { eps: 0.4 }); }
  if (p.stl) { const o = pel.at(12, 3, 36); steel(add, V.add(o, dn, 9), dn, 'B', 0.86); }
  if (p.spare) { const d = V.unit(V.add(V.add(V.mul(ch.U, -1), ch.F, -0.3), ch.N, 0.24)), N = V.unit(V.add(ch.F, d, -V.dot(ch.F, d))); cleaver(add, c(-35, 41, 2), d, V.unit(V.cross(N, d)), N, {}, 'S', 0.94); const o = V.add(c(-35, 41, 2), d, 13), [X, Y] = axes(d); add('frog', [...ringOf(o, X, Y, 6, 2, 12), cone(V.add(o, d, -2), c(-26, 22, 12), 2.4, 2.4, 0), cone(V.add(o, d, 2), c(-24, 14, 12), 2.4, 2.4, 0)], plain(STRAP, CK, 0.06), { eps: 0.4 }); }
}
function apron(S, add, G) {
  const { ch, pel, p } = S, c = (f, u, r = 0) => ch.at(f, u, r), w = hide(0.05, 4);
  add('bib', G.map((q) => fat(q, 2.6)), (q, n, v) => { const [f, u, r] = ch.inv(q), e = BIB(u) - abs(r); void f; if (e < 2.4 || u > 43.6) return { ...w(q, n, v), d: e < 0.9 || u > 45.4 ? -1 : 1 }; if (e < 3.6 || (u > 42 && u <= 43.6)) return { ...w(q, n, v), d: -2 };
    // two old creases across the front of it, and what has been wiped there
    const cr = abs(u - 16 - 3 * sin(r * 0.09) - r * 0.1) < 0.8 && r > -16 && r < 24, c2 = abs(u - 2 + r * 0.12) < 0.8 && r > -6; const st = noise(r * 0.09, u * 0.08, 17); if (st > 0.71 && u < 24) return { R: HIDE, v: v * 0.6, cuts: CH, d: -1 }; return { ...w(q, n, v), d: cr || c2 ? -1 : 0 }; },
    { keep: (x, y, z) => { const [f, u, r] = ch.inv([x, y, z]); return f > 2 && abs(r) < BIB(u) && u < 46.4 && u > -12; }, selfSeam: 4 });
  for (const s of [1, -1]) add('stud' + s, [ell(c(23, 42.5, s * 9), [2.4, 2.4, 2.4], ch, 0)], brass(0.14), { eps: 0.4 });
  // the skirt of it: stiff hide in a few broad folds, split up the near side, to below his knees; a knee coming forward takes it along
  const N = 13, A0 = -92, A1 = 84, ang = (i) => (A0 + ((A1 - A0) * i) / (N - 1)) * rad, L = 46, O = pel.at(3, 0), F = [cos(p.yaw * rad), 0, sin(p.yaw * rad)], R = [-F[2], 0, F[0]], odd = (i) => (i % 3 === 1 ? 1 : 0), is = Array.from({ length: N }, (_, i) => i), D = (a) => V.add(V.mul(F, cos(a)), R, sin(a));
  const A = is.map((i) => pel.at(3 + cos(ang(i)) * 31, 3, sin(ang(i)) * 32)), B = is.map((i) => { const a = ang(i), f = cos(a), r = sin(a), k = 1 - odd(i) * 0.1; return [O[0] + F[0] * f * 33 * k + R[0] * r * 33 * k - p.sag * (0.7 + 0.4 * (1 - abs(f))), min(-7, O[1] + L - 3 * abs(r) - abs(p.sag) * 0.2), O[2] + F[2] * f * 33 * k + R[2] * r * 33 * k]; });
  const over = (A, B, a, m) => { let go = 0; for (const l of [S.lN, S.lF]) { const k = l.kn[1] > B[1] ? V.mix(l.top, l.kn, clamp((B[1] - l.top[1]) / ((l.kn[1] - l.top[1]) || 1))) : l.kn, t = clamp((k[1] - A[1]) / ((B[1] - A[1]) || 1), 0.45, 1); go = max(go, (V.dot(V.sub(k, V.mix(A, B, t)), D(a)) + m) / t); } return min(go, 38); };
  const g = B.map((b, i) => max(0, over(A[i], b, ang(i), 15 - odd(i) * 3))); for (let k = 0; k < 4; k++) for (let i = 0; i < N; i++) g[i] = max(g[i], 0.48 * ((g[i - 1] ?? g[i]) + (g[i + 1] ?? g[i]))); const E = B.map((b, i) => (g[i] > 0 ? V.add(V.add(b, D(ang(i)), g[i]), [0, -1, 0], g[i] * 0.2) : b));
  const T = hang((i) => A[i], (i) => E[i], N, 4.6, 5.4, 6), w2 = hide(0.03, 7), web = []; for (let i = 0; i < N - 1; i++) for (const t of [0.4, 0.62, 0.82, 1]) web.push(cone(V.mix(A[i], E[i], t), V.mix(A[i + 1], E[i + 1], t), t === 1 ? 5.3 : 4.4, t === 1 ? 5.3 : 4.4, t === 1 ? 2 : 5));
  add('skirt', [...T, ...web], (q, n, v) => { const k = nearest(T, q), t = along(k, q), e = V.sub(q, V.add(O, [0, 1, 0], 24)), inn = V.dot(n, e) < -3; if (inn) return { R: HIDE, v: v * 0.5, cuts: CH, d: -1 }; const m = V.unit(V.add(V.unit([e[0], 0, e[2]]), [0, 1, 0], 0.1)), f = [2, 6, 10].reduce((b, j) => { const c = T[j], s = V.dot(V.sub(q, V.add(c.a, c.d, along(c, q))), V.unit(V.cross(c.d, D(ang(j))))), w = 1.4 + 4.6 * clamp(t); return max(b, t > 0.16 && abs(s) < w ? (s > 0 ? 2 : 1) : 0); }, 0), v2 = turned(v, n, m, 0.86) - (f === 1 ? 0.2 : 0) + (f === 2 ? 0.05 : 0);
    if (t > 1) return { ...w2(q, n, v2), d: 1 }; if (t > 0.955) return { ...w2(q, n, v2), d: -2 };
    // a pocket on the front of it with a cloth in it
    if (k.i >= 7 && k.i <= 9 && t > 0.2 && t < 0.52) { const s = V.dot(V.sub(q, V.add(k.a, k.d, t)), R) + (k.i - 8) * 8; if (abs(s) < 10) return { ...hide(0.08, 9)(q, n, turned(v, n, m, 0.86)), d: abs(s) > 9 || t > 0.5 || t < 0.235 ? -2 : 0 }; }
    return w2(q, n, v2); }, { selfSeam: 2.6 });
  // the bow it is tied in behind him, and its two ends
  { const o = pel.at(-29, 6, 4), g2 = p.sw * 0.7 * rad, d = V.unit([sin(g2) - 0.12, cos(g2), 0]), T2 = [cone(o, V.add(o, d, 24), 1.6, 2, 0), cone(o, V.add(V.add(o, d, 19), pel.N, 6), 1.6, 2, 0), ell(V.add(o, pel.N, 6), [2.4, 3.6, 5.4], pel, 1), ell(V.add(o, pel.N, -5), [2.4, 3.6, 5], pel, 1)]; add('tie', T2, hide(0.12, 8), { eps: 0.4 }); }
}

// ---------------------------------------------------------------- the legs: short, thick, and planted
function legs(S, l, far, add) {
  const nm = far ? 'F' : 'N', dv = far ? -0.12 : 0, d1 = V.unit(V.sub(l.kn, l.top)), d2 = V.unit(V.sub(l.an, l.kn)), fr = l.fr, [X, Y] = axes(d2);
  add('breech' + nm, [cone(l.top, V.add(l.kn, d1, -3), 18, 14.4, 0), cone(V.add(l.kn, d1, -5), V.add(l.kn, d2, 8), 14.4, 13, 5), ell(V.add(l.kn, d2, 11), [12.6, 6, 12.6], { F: X, U: V.mul(d2, -1), N: Y }, 3)], (q, n, v) => { const t = V.dot(V.sub(q, l.kn), d1), s = V.dot(V.sub(q, l.kn), fr.N); return { R: HOSE, v: v * 1.02 + dv + 0.05 + (noise(t * 0.09, q[2] * 0.1 + q[0] * 0.05, far ? 5 : 6) - 0.5) * 0.14, cuts: CW, d: [-14, -5, 7].some((j) => abs(t - j - s * 0.22) < 0.9) ? -1 : 0 }; });
  add('shaft' + nm, [cone(V.add(l.kn, d2, 15), V.add(l.an, d2, -3), 11.4, 9.6, 0)], (q, n, v) => { const t = V.dot(V.sub(q, l.kn), d2); return { R: BOOT, v: v * 0.96 + dv + 0.04 + glint(n, 10) * 0.12, cuts: CW, d: abs(t - 23 - V.dot(V.sub(q, l.kn), fr.F) * 0.16) < 0.8 ? -1 : 0 }; }, { eps: 0.5 });
  add('top' + nm, ringOf(V.add(l.kn, d2, 15.6), X, Y, 11, 2.8, 16), (q, n, v) => ({ R: BOOT, v: v + dv + 0.1, cuts: CW }), { eps: 0.4 });
  const a = (f, u, r = 0) => fr.at(f, u, r); add('boot' + nm, [ell(a(-3, -3), [11, 8.4, 9], fr, 0), cone(a(2, -4), a(15, -5.6), 8.4, 7, 5), ell(a(18, -5.4), [8, 6.6, 7.8], fr, 4)], (q, n, v) => { const [f, u] = fr.inv(q); if (u < -8.6) return { R: BOOT, v: 0, i: u < -10.6 ? 0 : f < -4 || f > 3 ? 1 : 0, fix: 1 }; return { R: BOOT, v: v * 0.96 + dv + 0.04 + glint(n, 14) * 0.3, cuts: CW, d: abs(f - 9 + u * 0.3) < 0.8 && u > -6 ? -1 : 0 }; }, { eps: 0.5, selfSeam: 2, keep: (x, y, z) => fr.inv([x, y, z])[1] > -AH + 0.4 });
}

// ---------------------------------------------------------------- the arms: bare from the shoulder, and he is proud of them
function arms(S, a, far, add, c, N, dirH, on) {
  const nm = far ? 'F' : 'N', dv = far ? -0.13 : 0, k = far ? 0.96 : 1, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, bs = V.unit(V.sub(d1, d2)), [X, Y] = axes(d2), w = flesh(dv, far ? 5 : 6), at = (t) => V.add(a.top, d1, t), up = V.mul(bs, -1), fold = V.dot(d1, d2) < -0.25, bq = V.unit(V.add(bs, d2, -V.dot(bs, d2))), bl = V.unit(V.cross(d2, [0, 0, 1]));   // (fold: the arm shut on itself, its elbow a point with the skin drawn over it, and the two muscles of the forearm running down from it)
  add('arm' + nm, [ell(a.top, [16.4 * k, 17 * k, 14.6 * k], S.ch, 0), cone(at(8), at(26), 14.4 * k, 12.4 * k, 6), ell(V.add(at(26), up, 5), [11.6 * k, 10.4 * k, 11 * k], { F: d1, U: up, N: V.unit(V.cross(d1, up)) }, 5), cone(at(26), V.add(a.el, d1, -1), 11 * k, 9.4 * k, 5), cone(V.add(a.el, d2, 0), V.add(a.el, d2, 11), 10 * k, 13.6 * k, 4), cone(V.add(a.el, d2, 11), V.add(a.wr, d2, -2), 13.6 * k, 7.8 * k, 4), ...(fold ? [cone(V.add(a.el, bs, 1), V.add(V.add(a.el, bs, 8.5), bq, 3), 8 * k, 5.4 * k, 3)] : [])], (q, n, v) => { const t1 = V.dot(V.sub(q, a.top), d1), s = V.dot(V.sub(q, a.el), bs), t2 = V.dot(V.sub(q, a.el), d2), m = w(q, n, v);
    if (t2 > 25 && t2 < 34.5) { const g = Math.atan2(V.dot(V.sub(q, a.el), X), V.dot(V.sub(q, a.el), Y)); return { R: STRAP, v: v * 0.96 + dv + 0.06, cuts: CK, d: t2 < 26.4 || t2 > 33.2 ? -2 : hypot((mod(g * 1.4, 1) - 0.5) * 9, t2 - 29.8) < 1.5 ? 2 : 0 }; }
    if (fold) { const l = V.dot(V.sub(q, a.el), bl), r = hypot(l, t2 + 3); if (t2 > 2 && t2 < 23 && abs(l + 1.5 - t2 * 0.16 - (t2 - 12) * (t2 - 12) * 0.02) < 0.8) return { ...m, d: -1, fix: 1 }; if (abs(r - 7.6) < 0.7 && t2 > -1) return { ...m, d: -1, fix: 1 }; if (r < 5) return { ...m, v: m.v + 0.1 }; return m; }
    if (abs(t1 - UPA + 1 + s * 0.5) < 0.9 && s < 6 && t2 < 8) return { ...m, d: -1 }; if (t1 > 14 && t1 < 34 && t2 < 0 && abs(s - 5.6 + (t1 - 24) * (t1 - 24) * 0.03) < 0.8) return { ...m, d: -1 }; if (t2 > 6 && t2 < 22 && abs(s - 3 + t2 * 0.3) < 0.8) return { ...m, d: -1 }; return m; }, { selfSeam: 4 });
  // what is left of his sleeve: the stripe over the round of the shoulder, torn off all the way about
  { const L0 = V.unit(V.add(d1, V.sub(a.el, a.top), 0)), sl = [ell(a.top, [18.2 * k, 18.6 * k, 16.6 * k], S.ch, 0), cone(at(4), at(18), 17 * k, 15.6 * k, 6)]; add('torn' + nm, sl, (q, n, v0) => { const v = v0 - (far ? 0.2 : 0); const t = V.dot(V.sub(q, a.top), L0), e = edge(q) - t; if (e < 1.6) return { R: LINEN, v: v * 0.84 + dv + 0.2, cuts: CL, d: 1 }; return mod(t + 60, 11) < 5.2 ? { R: NAVY, v: v * 0.9 + dv + 0.12, cuts: CN } : { R: LINEN, v: v * 0.84 + dv + 0.13, cuts: CL }; }, { eps: 0.5, selfSeam: 3, keep: (x, y, z) => V.dot(V.sub([x, y, z], a.top), L0) < edge([x, y, z]) });
    function edge(q) { const e = V.sub(q, a.top), g = Math.atan2(V.dot(e, X), V.dot(e, Y)); return 11 + 3.4 * abs(mod(g * 1.75 + 0.3, 1) * 2 - 1) + 2.4 * abs(mod(g * 0.8 + 0.6, 1) * 2 - 1); } }
  const D = dirH || V.unit(V.add(d2, N, 0.16)), Nn = V.unit(V.add(N, D, -V.dot(N, D)));
  const O = V.add(a.wr, D, on ? -1 : c > 0.8 ? -3 : 0), Xh = V.unit(V.cross(D, Nn)), fl = flesh(dv + 0.05, 9);
  add('hand' + nm, hand(O, D, Nn, c, 1.36 * k, { thin: 1.22 }), (q, n, v) => { const e = V.sub(q, O), t = V.dot(e, D) / (1.36 * k), s = V.dot(e, Xh) / (1.36 * k), m = fl(q, n, v); return t > 7.4 && c > 0.6 && abs(s) < 5.4 && abs(mod(s + 1.5, 3) - 1.5) > 1.06 ? { ...m, d: -2 } : t > 8.6 && t < 11.6 && c > 0.6 && abs(s) < 6 ? { ...m, v: m.v + 0.12 } : m; }, { eps: 0.4, selfSeam: 1.2, ao: 0.6 });
}

// ---------------------------------------------------------------- the head
function head(S, add, mk) {
  const h = S.hd, p = S.p, a = (f, u, r = 0) => h.at(f, u, r), E = (c, r, k = 0, fr = h) => ell(c, r.map((q) => q * HS), fr, k * HS), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS), sk = flesh(0, 3), pf = p.puff, jr = p.jaw * rad, J = (f, u, r = 0) => { const x = f - 1, y = u - 1; return a(1 + x * cos(jr) + y * sin(jr), 1 - x * sin(jr) + y * cos(jr), r); }, sw = p.hs;
  const eye = (r) => { let b = 9; for (const s of [5.6, -5]) b = min(b, hypot((r[2] - s) / 2.7, (r[1] - 8.2) / 1.7)); return b; };
  // the skull, its brow hung over the eyes, cheeks, and the neck he has not got
  add('skull', [E(a(0, 9), [11.6, 11.4, 10.6]), K(a(9.6, 11 - p.ang * 1.2, -5.6), a(9.6, 11 - p.ang * 1.2, 5.6), 2.8, 2.8, 2.4), E(a(6.6, 2.4, 6.4 + pf), [5 + pf, 5 + pf * 0.7, 4 + pf], 3), E(a(6.6, 2.4, -6.4 - pf), [5 + pf, 5 + pf * 0.7, 4 + pf], 3), K(a(-6, 6, 0), S.ch.at(-2, 50), 11.6, 15, 6), E(a(3, -3), [9, 6, 9], 5)], (q, n, v) => { const z = h.inv(q), m = eye(z), s = sk(q, n, v); if (z[0] > 5 && m < 1) return m < 0.44 && p.look > 0.12 ? { R: FLAME, v: 0, i: p.look > 0.5 ? 4 : 3, fix: 1 } : { R: SKIN, v: 0, i: 0, fix: 1 }; if (z[1] > 9.6 && z[1] < 12.4 - p.ang && z[0] > 9 && abs(z[2]) > 2 && abs(z[2]) < 9) return { R: TASH, v: 0, i: z[1] > 11 ? 3 : 2, fix: 1 }; if (z[1] < 0 && z[0] > -4 && mod(z[0] * 0.9 + z[1] * 1.3, 3) < 1) return { ...s, d: -1 }; return { ...s, d: abs(z[1] - 6 - z[0] * 0.05) < 0.6 && z[0] > 6 && abs(z[2]) > 3 && abs(z[2]) < 8 ? -1 : 0 }; });
  add('ear', [E(a(-2, 6, 11), [3.6, 4.6, 2.2]), E(a(-1, 3.4, 11), [2.4, 2.4, 2], 1)], (q, n, v) => { const z = h.inv(q); return { ...sk(q, n, v + 0.05), d: hypot((z[0] + 1.6) / 1.6, (z[1] - 6) / 2.2) < 1 ? -2 : 0 }; }, { eps: 0.4 });
  // the mouth, the two bottom teeth, the jaw
  add('gob', [E(a(7.6, -2.4), [5.4, 3.6, 5.4]), E(J(8, -4), [5, 2.6, 5], 2)], () => ({ R: SKIN, v: 0, i: 0, fix: 1 }), { eps: 0.4, noShadow: true });
  add('jaw', [E(J(6.4, -6.4), [7.4, 3.6, 8], 0), E(J(1, -6), [8, 5, 9], 4), E(J(-1, -9.4), [9, 5, 9.6], 4), E(J(11.4, -6), [2.6, 2.6, 3.4], 2)], (q, n, v) => { const z = h.inv(q); return { ...sk(q, n, v), d: mod(z[0] * 0.9 + z[1] * 1.3, 3) < 1 && z[1] > -11 ? -1 : 0 }; }, { selfSeam: 3 });
  add('teeth', [K(J(12.2, -3.4, -4), J(12.2, -3.4, 4), 1, 1)], (q) => ({ R: CAP, v: 0, i: mod(h.inv(q)[2] * HS, 3.4) < 0.7 ? 1 : 3, fix: 1 }), { eps: 0.3 });
  // the nose, broken twice, and the brush under it
  add('nose', [K(a(10.4, 8.4), a(13.4, 5.6, 0.4), 2.2, 2.8, 0), E(a(14.2, 3.8), [3.8, 3.2, 3.6], 1.5), E(a(12.4, 3.2, 3), [2.2, 2, 1.7], 1), E(a(12.4, 3.2, -3), [2.2, 2, 1.7], 1)], (q, n, v) => ({ R: SKIN, v: v * 0.98 + 0.12, cuts: CS }), { eps: 0.4 });
  { const T = [], Q = [[13, 1.4, 0.7, 2.1], [12.9, -1.5, 4, 2.7], [10.8, -3.3, 7.8, 2.5], [7.6, -3, 10.6, 1.9], [5, -0.6, 12.2, 1.3], [4.4, 2.8, 12, 0.6]], R = (i, s) => V.add(a(Q[i][0], Q[i][1], Q[i][2] * s), [-sw * 0.06 * i, 0, 0]); for (const s of [1, -1]) for (let i = 0; i < 5; i++) { const x = cone(R(i, s), R(i + 1, s), Q[i][3] * HS, Q[i + 1][3] * HS, i ? 1.2 : 0.4); x.i = i; T.push(x); }
    add('tash', T, (q, n, v) => { const c = nearest(T, q), t = clamp(along(c, q)), u = h.inv(q)[1] - lerp(Q[c.i][1], Q[c.i + 1][1], t); return { R: TASH, v: v * 0.96 + 0.05, cuts: CT, d: mod(u * 1.36 + c.i * 0.5 + t * 0.5, 2.9) < 0.9 && c.i < 4 ? -1 : 0 }; }, { eps: 0.5, selfSeam: 1.3 }); }
  if (p.cap) cap(add, h, p, mk); mk.head = a(0, 9); mk.eye = a(10, 8.2, 5.6); mk.mouth = a(13, -3); mk.crown = a(-2, p.cap ? 38 - p.crush * 14 : 20); mk.neck = S.ch.at(10, 50);
}
// the cook's cap: a band, and the pleats that stand up out of it and lean over with their own weight. h: the head it is on
export function cap(add, h, p, mk = {}, nm = '') {
  const cr = p.crush || 0, a = (f, u, r = 0) => h.at(f - 1, u - cr * 9, r), sw = p.hs || 0, F = V.unit(V.sub(a(1, 0), a(0, 0))), N = V.unit(V.sub(a(0, 0, 1), a(0, 0)));
  add('capband' + nm, [...ringOf(a(-1, 15.4), F, N, 11.4 * HS, 2.6 * HS, 20, 10.8 * HS), ...ringOf(a(-1.4, 18.4), F, N, 11.4 * HS, 2.6 * HS, 20, 10.8 * HS)], (q, n, v) => ({ R: CAP, v: v * 0.9 + 0.03, cuts: CW, d: h.inv(q)[1] + cr * 9 < 14.2 ? -1 : 0 }), { eps: 0.5 });
  const n = 15, hi = 21 * (1 - cr * 0.62), G = (g, u, k) => V.add(a(-1.8 - u * 0.12 + cos(g) * 10.2 * k, 19 + u, sin(g) * 9.8 * k), [-sw * 0.03 * u, abs(sw) * 0.004 * u, 0]), T = []; for (let i = 0; i < n; i++) { const g = (i / n) * 2 * PI, top = hi * (0.8 + 0.1 * hash(i, 6)) - (cos(g) < -0.2 ? 2.4 : 0); for (const [m, e, r0, r1] of [[G(g, 0, 1), G(g, top * 0.55, 1.1), 2.6, 3], [G(g, top * 0.55, 1.1), G(g, top, 1.24), 3, 4.2]]) { const c = cone(m, e, r0 * HS, r1 * HS, 1.6 * HS); c.i = i; T.push(c); } }
  const mid = ell(G(0, hi * 0.45, 0), [10.4 * HS, 11 * HS * (1 - cr * 0.5), 10 * HS], h, 1.6 * HS), top = ell(G(0, hi * 0.86, 0), [12.6 * HS, 5.6 * HS, 12 * HS], h, 2.6 * HS), o = a(-1.8, 19), Uh = V.unit(V.sub(a(0, 1), a(0, 0)));
  add('cap' + nm, [mid, ...T, top], (q, n2, v) => { const e = V.sub(q, o), t = V.dot(e, Uh) / HS, g = Math.atan2(V.dot(e, N), V.dot(e, F)) / (2 * PI), f = mod(g * n + 0.5, 1), i = mod(floor(g * n + 0.5), n), rd = V.sub(e, V.mul(Uh, V.dot(e, Uh))), m = V.unit(V.add(V.unit(rd), Uh, t > hi * 0.8 ? 0.8 : 0.05)), lit = -n2[1] > 0.62 && t > hi * 0.7; if (lit) return { R: CAP, v: 0, i: f < 0.16 && t < hi * 1.02 ? 2 : 3 + (n2[0] + n2[2] > 0.3 ? 1 : 0), fix: 1 };
    const ln = t < hi * (0.62 + 0.16 * hash(i, 9)) && t > 0.6 && f < 0.17, w = turned(v, n2, m, 0.75) * 0.94 + 0.05 + (f - 0.5) * 0.1 - (t < 1.6 ? 0.16 : 0); if (ln) return { R: CAP, v: w, i: max(0, CW.filter((x) => w > x).length - 1), fix: 1 }; return { R: CAP, v: w, cuts: CW }; }, { eps: 0.6, selfSeam: 1.6 }); mk.cap = a(-4, 22);
}
// the red cloth at his throat; and the sausages, when he has them
function throat(S, add) {
  const { ch, p } = S, o = ch.at(9, 48), U = V.unit(V.add(ch.U, ch.F, 0.5)), X = V.unit(V.add(ch.F, U, -V.dot(ch.F, U))); void U; add('cloth', [...ringOf(o, X, ch.N, 17, 4.4, 20, 20), ...ringOf(V.add(o, U, 4), X, ch.N, 15, 4, 20, 18)], (q, n, v) => ({ R: RED, v: v * 0.96 + 0.05, cuts: CH, d: abs(mod(Math.atan2(V.dot(V.sub(q, o), ch.N), V.dot(V.sub(q, o), X)) * 2.6 + V.dot(V.sub(q, o), U) * 0.1, 1) - 0.5) < 0.09 ? -1 : 0 }), { eps: 0.5 });
  const k = ch.at(29, 41, 7), d = V.unit([-p.cp * 0.03, 1, 0.1]); add('knot', [ell(k, [4, 3.6, 4.4], ch, 0), cone(k, V.add(V.add(k, d, 13), ch.N, 5), 2.6, 3.6, 1), cone(k, V.add(V.add(k, d, 11), ch.N, -4), 2.6, 3.4, 1)], (q, n, v) => ({ R: RED, v: v + 0.06, cuts: CH }), { eps: 0.4 });
  if (p.links) { const g = p.sw * rad, B = [], Lk = []; const path = (t) => (t < 0.62 ? ch.at(cos((t / 0.62) * PI * 1.5 - 2.6) * 24 + 8, 47 - 6 * sin((t / 0.62) * PI), sin((t / 0.62) * PI * 1.5 - 2.6) * 27) : V.add(ch.at(33, 40, 16), [sin(g), cos(g), 0.1], ((t - 0.62) / 0.38) * 44)); for (let i = 0; i < 9; i++) { const x = path((i + 0.14) / 9), y = path((i + 0.86) / 9), c = cone(x, y, 4.6, 4.6, 0); c.i = i; Lk.push(c); B.push(c); } add('links', Lk, (q, n, v) => { const c = nearest(Lk, q), t = along(c, q); return { R: HAM, v: v * 0.92 + glint(n, 14) * 0.26 + (t < 0.05 || t > 0.95 ? -0.3 : 0), cuts: CS }; }, { eps: 0.4, selfSeam: 1.4 }); void B; }
}

// ---------------------------------------------------------------- what he uses
// a cleaver: O the middle of the fist, d along it, E toward the edge, N out of its flat
export function cleaver(add, O, d, E, N, mk = {}, nm = '', k = 1) {
  const at = (t, s = 0, n = 0) => V.add(V.add(V.add(O, d, t * k), E, s * k), N, n * k), fr = { F: d, U: E, N }, loc = (q) => { const e = V.sub(q, O); return [V.dot(e, d) / k, V.dot(e, E) / k, V.dot(e, N) / k]; };
  add('grip' + nm, [cone(at(-13), at(15), 3.6 * k, 3 * k, 0), ell(at(-14), [3.4 * k, 4.4 * k, 3.4 * k], fr, 1)], (q, n, v) => { const [t, s] = loc(q); return hypot(mod(t + 2, 8) - 4, s) < 1.3 ? brass(0.14)(q, n, v) : { R: WOOD, v: v + 0.06, cuts: CK }; }, { eps: 0.4 });
  add('tang' + nm, [cone(at(14), at(20), 3.4 * k, 4.4 * k, 0)], plain(STEEL, CB, 0, 0.3), { eps: 0.4 });
  const dl = nm === 'S' ? 2 : 0, T0 = 18, T1 = REACH, S0 = -9, S1 = 23, top = (t) => S0 + (t < 24 ? (24 - t) * 0.6 : 0), edge = (t) => S1 - (t < 24 ? (24 - t) * 1.5 : 0) + 1.4 * sin(((t - T0) / (T1 - T0)) * PI);
  add('blade' + nm, [box(at((T0 + T1) / 2, (S0 + S1) / 2 + 0.6), [((T1 - T0) / 2) * k, ((S1 - S0) / 2 + 1.6) * k, 2.4 * k], fr, 0.7, 0)], (q, n, v) => { const [t, s] = loc(q), e = edge(t) - s, dk = (v < 0.2 ? 1 : 0) + dl; if (hypot(t - T1 + 7, s - S0 - 7) < 4.4) return { R: STEEL, v: 0, i: s < S0 + 7 ? 1 : 5 - dk, fix: 1 };
    if (e < 1.5) return { R: STEEL, v: 0, i: dl ? 4 : 6, fix: 1 }; if (e < 7 - 0.6 * sin(t * 0.5)) { const rd = noise(t * 0.14, 3, 8); return rd > 0.62 && e > 2.4 ? { R: RED, v: 0, i: (e > 5 ? 1 : 2) - (dl ? 1 : 0), fix: 1 } : { R: STEEL, v: 0, i: 5 - dk, fix: 1 }; }
    if (s < S0 + 2.4) return { R: STEEL, v: 0, i: 5 - dk, fix: 1 }; if (T1 - t < 1.6) return { R: STEEL, v: 0, i: 5 - dk, fix: 1 };
    const g = mod(t * 0.86 + s * 0.6, 23); return { R: STEEL, v: 0, i: (g < 5 ? 4 : g < 6.6 ? 5 : 3) - dk - (noise(t * 0.1, s * 0.12, 31) > 0.68 && !dl ? 1 : 0), fix: 1 }; }, { eps: 0.4, keep: (x, y, z) => { const [t, s] = loc([x, y, z]); return s > top(t) && s < edge(t) && !(hypot(t - T1 + 7, s - S0 - 7) < 2.7) && !(abs(t - 34) < 1.5 && s > S1 - 2) && t < T1 - max(0, S0 + 3 - s) * 0.7; } });
  mk['tip' + nm] = at(T1, S1 - 4); mk['mid' + nm] = at(36, 8); mk['top' + nm] = at(T1, 0);
}
// the steel he hones it on: O its guard, d the way it points
export function steel(add, O, d, nm = '', k = 1, mk = {}) {
  const at = (t) => V.add(O, d, t * k); add('sgrip' + nm, [cone(at(-13), at(-1), 3 * k, 2.4 * k, 0), ell(at(-14.6), [2.6 * k, 2.6 * k, 2.6 * k], { F: d, U: axes(d)[0], N: axes(d)[1] }, 1)], (q, n, v) => ({ R: INKY, v: v + 0.02, cuts: CB }), { eps: 0.4 }); add('sguard' + nm, ringOf(at(0), axes(d)[0], axes(d)[1], 3.4 * k, 1.5 * k, 10), brass(0.12), { eps: 0.4 });
  add('srod' + nm, [cone(at(1), at(36), 2 * k, 1.5 * k, 0)], (q, n, v) => ({ R: STEEL, v: v * 0.9 + glint(n, 8) * 0.4, cuts: CB }), { eps: 0.4 }); mk['steel' + nm] = at(36);
}
// the meat hook on a short run of its chain, hung from the fist: O the fist, d the way it hangs
export function hook(add, O, d, nm = '', mk = {}, run = 19) {
  const X = V.unit(V.cross(d, [0, 0, 1])), at = (t, s = 0) => V.add(V.add(O, d, t), X, s), T = []; for (let i = 0; i * 4.6 < run; i++) T.push(...(i % 2 ? [cone(at(i * 4.6 - 0.6), at(i * 4.6 + 4.6), 1.5, 1.5, 0)] : ringOf(at(i * 4.6 + 2), d, X, 3.6, 1.1, 8, 2.8))); add('links' + nm, T, plain(STEEL, CB, -0.02, 0.2), { eps: 0.4, selfSeam: 0.8 });
  const o = run + 12, R = 10.4, arc = Array.from({ length: 11 }, (_, i) => { const g = (-58 + i * 23) * rad, h = (-58 + (i + 1) * 23) * rad, r = (j) => 2.7 - j * 0.13; return cone(at(o + 9 + R * sin(g), R * cos(g)), at(o + 9 + R * sin(h), R * cos(h)), r(i), r(i + 1), 0); });
  add('hook' + nm, [cone(at(run - 1), at(o), 2.7, 2.7, 0), ...arc, cone(at(o), arc[0].a, 2.7, 2.7, 0)], (q, n, v) => ({ R: STEEL, v: v * 0.92 + glint(n, 10) * 0.4, cuts: CB }), { eps: 0.4 }); add('eye' + nm, ringOf(at(run), d, X, 4, 1.6, 10), plain(STEEL, CB, 0.06, 0.2), { eps: 0.4 }); mk['hook' + nm] = at(o + 9 + R);
}
// a ham by its bone: O the fist round the bone, d the way the meat of it lies; e: how much of it he has eaten (0 to 1)
export function ham(add, O, d, nm = '', e = 0, mk = {}, k = 1) {
  const [X, Y] = axes(d), at = (t, s = 0, n = 0) => V.add(V.add(V.add(O, d, t * k), X, s * k), Y, n * k), fr = { F: d, U: X, N: Y }, n0 = (e * 4) | 0, B = [[46, -8, 8], [40, 9, 9], [30, -10, 10], [28, 7, 9]].slice(0, n0).map(([t, s, r]) => ell(at(t, s, 4), [r * k, r * k, 14 * k], fr, 0));
  add('hbone' + nm, [cone(at(-9), at(14), 2.8 * k, 3 * k, 0), ell(at(-10, 2.6), [3.6 * k, 3.2 * k, 3.4 * k], fr, 1), ell(at(-10, -2.6), [3.6 * k, 3.2 * k, 3.4 * k], fr, 1), ...(n0 > 1 ? [cone(at(10), at(41), 3 * k, 3.4 * k, 0), ell(at(43, 3), [4.4 * k, 4 * k, 4 * k], fr, 1), ell(at(43, -3), [4.4 * k, 4 * k, 4 * k], fr, 1)] : [])], plain(BONE, CK, 0.06), { eps: 0.4 });
  if (e < 1) add('ham' + nm, [cone(at(10), at(20), 5 * k, 10 * k, 0), ell(at(31), [18 * k, 14 * k, 13 * k], fr, 6)], (q, n, v) => { const z = V.sub(q, O), t = V.dot(z, d) / k, s = V.dot(z, X) / k, m = V.dot(z, Y) / k; if (B.some((b) => dist(b, ...q) < 1.2)) return { R: SKIN, v: v + 0.16, cuts: CS, d: mod(t + s * 2, 5) < 1.2 ? 1 : 0 }; if (t > 43) { const g = hypot(s, m); return { R: g < 3.4 ? BONE : SKIN, v: v + (g < 3.4 ? 0.2 : 0.14), cuts: g < 3.4 ? CK : CS, d: g < 3.4 ? 0 : g > 9 ? 1 : 0 }; } const net = abs(mod(t * 0.8 + s * 0.7, 9) - 4.5) < 0.6 || abs(mod(t * 0.8 - s * 0.7, 9) - 4.5) < 0.6; return { R: HAM, v: v * 0.96 + 0.02 + glint(n, 10) * 0.2, cuts: CS, d: net ? -1 : 0 }; }, { eps: 0.6, holes: B });
  mk['ham' + nm] = at(30);
}
// a small cask, its ends to the eye and away: O its middle, d the way its staves run, turn: how far it has rolled
export function cask(add, O, d, turn = 0, nm = '', k = 1) {
  const [X, Y] = axes(d), at = (t) => V.add(O, d, t * k), g0 = turn * rad, loc = (q) => { const e = V.sub(q, O), x = V.dot(e, X), y = V.dot(e, Y); return [V.dot(e, d) / k, mod(Math.atan2(y, x) + g0, 2 * PI), hypot(x, y) / k]; };
  add('staves' + nm, [cone(at(-13), at(0), 14.6 * k, 17.4 * k, 0), cone(at(0), at(13), 17.4 * k, 14.6 * k, 6)], (q, n, v) => { const [t, g, r] = loc(q), hp = [-11, -5.6, 5.6, 11].some((j) => abs(t - j) < 1.7); if (abs(t) > 12.6) { const x = r * cos(g), y = r * sin(g); if (r > 12.6) return { R: STEEL, v: v * 0.8, cuts: CB }; if (hypot(x - 7.4, y - 1) < 2.2) return { R: WOOD, v: 0, i: 0, fix: 1 }; return mod(x + 20.6, 6) < 1.1 ? { R: WOOD, v: 0, i: 1, fix: 1 } : { R: WOOD, v: v * 0.94 + 0.08, cuts: CK, d: r > 11.4 ? -1 : 0 }; } if (hp) return { R: STEEL, v: v * 0.8 + glint(n, 8) * 0.34, cuts: CB }; return { R: WOOD, v: v + 0.06, cuts: CK, d: mod(g * 3.2, 1) < 0.1 ? -2 : mod(floor(g * 3.2) * 0.37, 1) > 0.6 ? -1 : 0 }; }, { eps: 0.5, holes: [1, -1].map((s) => box(at(s * 29), [15 * k, 30 * k, 30 * k], { F: d, U: X, N: Y }, 0, 0)) });
}

// ---------------------------------------------------------------- all of him
export const STEP = stepUp([SKIN, NAVY, LINEN, HIDE, HOSE, BOOT, CAP, TASH, BRASS, WOOD, RED, HAM, STRAP]);
const free = (d) => V.unit([d[0], -d[1], d[2]]), HELD = { cleaver: 1, steel: 1, hook: 1, ham: 1, rib: 1, bone: 1 };
export function build(p) {
  const S = solve(p), mk = {}, G = [], add = (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });
  trunk(S, add); legs(S, S.lF, true, add); legs(S, S.lN, false, add);
  // a hand shut on something that runs along d: the way its knuckles go, and its palm
  const hold = (a, d, far0) => { const x = V.cross(d, a.d), n0 = V.unit(V.len(x) < 0.2 ? [0, 0, 1] : x); let n = V.unit(V.cross(d, n0)); if (V.dot(n, a.d) < 0) n = V.mul(n, -1); let D = n; if (abs(d[2]) < 0.6) { const q = V.unit([-d[1], d[0], 0]); D = V.unit(V.add(V.mul(q, V.dot(q, a.d) < 0 ? -1 : 1), n, 0.35)); } const m = V.unit(V.cross(d, D)); return { D, N: (m[2] > 0) === far0 ? m : V.mul(m, -1) }; };
  for (const [w, a, wy, far, c, pp, dd] of [[p.haveF, S.aF, S.wF, true, p.cF, p.pF, p.dF], [p.have, S.aN, S.wN, false, p.cN, p.pN, p.dN]]) {
    const on = HELD[w] && !(w === 'hook' && p.vc === null), h = on && !dd ? hold(a, wy.d, far) : null, D = h ? h.D : dd ? free(dd) : null, N = pp ? free(pp) : h ? h.N : V.unit([-0.4, 0.3, far ? 1 : -1]), nm = far ? 'F' : 'N'; arms(S, a, far, add, c, N, D, on); const D1 = D || a.d, o = V.add(V.add(a.wr, D1, 11), N, 4.4); mk[far ? 'handF' : 'hand'] = o;
    if (w === 'cleaver') cleaver(add, o, wy.d, wy.E, wy.N, mk, far ? 'F' : ''); if (w === 'steel') steel(add, V.add(o, wy.d, 6), wy.d, nm, 1, mk); if (w === 'hook') hook(add, V.add(o, wy.d, 3), wy.d, nm, mk); if (w === 'ham') ham(add, o, wy.d, nm, p.eat || 0, mk); if (w === 'bone') ham(add, o, wy.d, nm, 1, mk);
  }
  throat(S, add); head(S, add, mk); if (p.cask) { cask(add, [p.cask[0], -p.cask[1], p.cask[2]], [0.18, 0, 1], p.cask[3] || 0); mk.cask = [p.cask[0], -p.cask[1], 0]; }
  mk.hip = S.pel.at(0, 0); mk.chest = S.ch.at(8, 30); mk.footN = S.lN.an; mk.footF = S.lF.an; return { S, G, mk };
}
function crumbs(L, k = 110) { const { w, d } = L, seen = new Uint8Array(d.length), st = []; for (let i = 0; i < d.length; i++) { if (!d[i] || seen[i]) continue; const c = [i]; seen[i] = 1; st.push(i); while (st.length) { const j = st.pop(), x = j % w; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const q = j + dy * w + dx; if (q < 0 || q >= d.length || x + dx < 0 || x + dx >= w || seen[q] || !d[q]) continue; seen[q] = 1; c.push(q); st.push(q); } } if (c.length < k) for (const j of c) d[j] = 0; } }
// where the blade has been: broadest a third of the way back, frayed into three behind. Q: [x, height] ...
function sweep(L, Q, w0, from) {
  const n = Q.length - 1, at = (t) => { const f = min(n - 1e-6, max(0, t) * n), i = floor(f), u = f - i, a = Q[max(0, i - 1)], b = Q[i], c = Q[i + 1], d = Q[min(n, i + 2)]; return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
  const m = at(0.5), a0 = at(0), a1 = at(1), sg = (a1[0] - a0[0]) * (m[1] - a0[1]) - (a1[1] - a0[1]) * (m[0] - a0[0]) > 0 ? -1 : 1, TN = [STEEL[6], STEEL[5], STEEL[4]].map(num), ST = [[0.16, 0, 0.17], [0.52, 0.17, 0.2], [0.86, 0.08, 0.15]];
  for (let i = 0; i <= 2400; i++) { const t = i / 2400; if (t < from) continue; const [x, h] = at(t), [x2, h2] = at(min(1, t + 0.004)), [x3, h3] = at(t - 0.004), l = hypot(x2 - x3, h2 - h3) || 1, nx = (-(h2 - h3) / l) * sg, ny = ((x2 - x3) / l) * sg, g = (t - from) / (1 - from), w = w0 * (g < 0.66 ? 0.3 + 0.7 * sin((g / 0.66) * PI * 0.5) : max(0.12, cos(((g - 0.66) / 0.34) * PI * 0.47)));
    for (let s = 0; s <= w; s += 0.5) { const k = s / w; if (!ST.some(([c, a, r]) => abs(k - c) < r * min(1.15, (g - a) * 4.2) && g > a)) continue; const X = OX + round(x + nx * s), Y = OY - round(h + ny * s); if (X >= 0 && Y >= 0 && X < L.w && Y <= OY && !L.d[Y * L.w + X]) L.d[Y * L.w + X] = TN[k < 0.24 ? 0 : k < 0.6 ? 1 : 2]; } }
}
const num = (c) => (typeof c === 'number' ? c : C(c)); export const KEEP = new Set([STEEL[6], STEEL[5], INKY[0], FLAME[4], FLAME[3], CAP[4]].map(num));
export function paint(p) {
  const { G, mk } = build(p), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); clipBelow(L, OY + 1); F.finish(); settle(L, KEEP); crumbs(L);
  for (const [s, k, w] of [[p.smear, 'tip', p.smw], [p.smearF, 'tipF', p.smw]]) if (s) sweep(L, [...s.slice(0, -1), mk[k] ? [mk[k][0], -mk[k][1]] : s[s.length - 1]], w ?? 13, p.tail ?? 0.25);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [round(q[0]), round(q[1])]; return { layers: { body: L }, at };
}
void lerp;
