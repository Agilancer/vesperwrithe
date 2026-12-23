// The Burnt Chandler, made again: the figure (tools/art/bosses/cinder.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the chandler who would not leave his shop when the quarter burned, and came out of the fire grown into his
// own tallow. A stooped giant: under it all a gaunt burnt man, black and cracked, with the fire still in his ribs, in what
// is left of his leather apron, his dipped tapers at his belt; over it the tallow that ran down on him and set, a hump of
// it on his shoulders with candle stubs still burning there, runnels down his arms and shins, a beard of icicles, and a
// face like a man's face seen under poured wax. On his brow an iron pricket crown, the kind that candles are stuck on.
// In both hands the long iron ladle of his trade.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs). Three layers: the burnt man (body), the tallow on him (wax_,
// which goes at half his life), and both with the ladle in his hands, which is part of each. Whatever is molten hangs
// plumb: a drip falls straight down whichever way he leans.
//
// Space: x right, y down, z toward the eye, feet on y = 0, facing +x. A part's own space is [f, u, r].
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, OUTLINE, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { hand, crack, noise, skinOf, settle, stepUp, rim, layerOf } from './_figure.mjs';

export const W = 700, H = 530, OX = 310, OY = 498;
const Pic = stage(W, H, OX, OY), FL = PAL.ENV.flame, IRON = [...PAL.ENV.iron, PAL.HERO.steel[3]], BZ = PAL.ENV.bronze, CHAR = PAL.PHOBOS.char, HIDE = PAL.PHOBOS.leather, BONE = PAL.ARMS.ivory, WAX = PAL.ARMS.ivory, ASH = PAL.PHOBOS.ash;
const CUT_CHAR = [0.08, 0.2, 0.36, 0.56, 0.8], CUT_WAX = [0.16, 0.36, 0.63, 0.92], CUT_BONE = [0.2, 0.42, 0.68, 0.96], CUT_IRON = [0.15, 0.36, 0.57, 0.76, 0.89, 0.975], CUT_HIDE = [0.1, 0.26, 0.46, 0.68, 0.88], CUT_BZ = [0.12, 0.28, 0.44, 0.62, 0.8, 0.93];

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw, lean, bend, twist, hy, hd, hr, jaw as the Duke's; fN, fF feet [x, lift, toe]; g: where the near hand
// has the ladle [x, height, z]; la: the ladle's fall in degrees (0 level, 90 straight down, -90 up); ls: how far it swings to
// the eye; lr: the bowl tipped toward the eye (180 mouth down); tN, tF: where on the shaft each hand is, px along it toward the bowl; hN / hF: a hand that has let go; full: tallow in
// the bowl; hot: how it glows; sag: the drips dragged back by his going; dark: his fire is out; melt: 0 to 1, the tallow sliding off
export const BASE = { hip: [0, 104], yaw: 32, lean: 15, bend: 22, twist: 6, hy: -14, hd: -30, hr: 0, jaw: 4, fN: [-26, 0, 0], fF: [24, 0, 0], g: [20, 88, 34], la: 24, ls: 4, lr: 26, tN: 0, tF: 38, eN: [-1, 0.1, 0.5], eF: [-0.5, 0.6, -1], cN: 1, cF: 1, full: 1, hot: 0, sag: 0, dark: 0, melt: 0, breath: 0, cast: 0 };
export const P = (o) => ({ ...BASE, ...o });
const UP = 47, FO = 44, TH = 56, SH = 52, ANK = 9, HS = 1.2, TAIL = 46, NECK = 140;

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean * 0.6), ch = frameOf(pel.at(-1, 20, 0), p.yaw + p.twist, p.lean + p.bend);
  const hf = frameOf(ch.at(12, 55, 0), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd, [0, 0, 0], p.hr), hd = { ...hf, at: (f, u, r = 0) => hf.at(f * HS, u * HS, r * HS), inv: (q) => V.mul(hf.inv(q), 1 / HS) };
  const cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad), knee = [cy, -0.1, sy * 0.7];
  const leg = (r, f) => { const top = pel.at(0, -3, r), k = ik3(top, [f[0] - 3, -f[1] - ANK, r * cy * 1.3], TH, SH, knee); return { top, knee: k.mid, ank: k.end, toe: f[2] || 0 }; };
  const sN = ch.at(2, 40, 27), sF = ch.at(2, 40, -27), a = p.la * rad, s = p.ls * rad, u = [Math.cos(a) * Math.cos(s), Math.sin(a), Math.cos(a) * Math.sin(s)];
  const dN = [p.eN[0], -p.eN[1], p.eN[2]], dF = [p.eF[0], -p.eF[1], p.eF[2]];
  let g0 = V.add([p.g[0], -p.g[1], p.g[2]], u, p.hN ? 0 : -p.tN);   // (g0: the shaft's own nought; with a hand let go, g is the shaft's place itself)
  for (let i = 0; i < 12; i++) { if (!p.hN) g0 = V.add(ik3(sN, V.add(g0, u, p.tN), UP, FO, dN).end, u, -p.tN); if (!p.hF) g0 = V.add(ik3(sF, V.add(g0, u, p.tF), UP, FO, dF).end, u, -p.tF); }
  const gN = V.add(g0, u, p.tN), g1 = V.add(g0, u, p.tF), hw = (h) => [h[0], -h[1], h[2]];
  const arm = (top, w, e) => { const k = ik3(top, w, UP, FO, e); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)) }; };
  // the ladle's own axes: along it, the way its mouth looks, across
  let L1 = V.unit(V.cross([0, 0, 1], u)); if (L1[1] > 0 && Math.abs(p.la) <= 90) L1 = V.mul(L1, -1); let L2 = V.unit(V.cross(u, L1)); if (L2[2] < 0) L2 = V.mul(L2, -1); const c = Math.cos(p.lr * rad), n = Math.sin(p.lr * rad), LU = V.add(V.mul(L1, c), L2, n), LN = V.unit(V.cross(u, LU));
  const bc = V.add(g0, u, NECK + 22);
  return { p, pel, ch, hd, lN: leg(11, p.fN), lF: leg(-11, p.fF), aN: arm(sN, p.hN ? hw(p.hN) : gN, dN), aF: arm(sF, p.hF ? hw(p.hF) : g1, dF), g0, g1, u, LU, LN, bc };
}

// ---------------------------------------------------------------- what each is made of
const MOON = V.unit([LIGHT[0] * 1.5, LIGHT[1] * 1.5, LIGHT[2] * 0.8]), HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => Math.max(0, V.dot(n, HV)) ** k;
const iron = (o = {}) => (q, n, v) => { const m = o.line ? o.line(q, n) : 0; return { R: IRON, v: v * 0.86 + glint(n, 30) * (o.sp ?? 0.16) + (o.dv || 0), cuts: CUT_IRON, d: m || 0, fix: !!m }; };
const plain = (R, cuts, dv = 0) => (q, n, v) => ({ R, v: v + dv, cuts });
// burnt flesh: charcoal broken into plates, each a little lighter or darker than the next, the fire in the cracks between
const burnt = (S, sk, o = {}) => (q, n, v) => { const [a, w] = sk(q), [d, id] = crack(a * (o.run ?? 0.8), w, o.size ?? 12, o.seed ?? 1), wide = (0.3 + noise(a * 0.09 + 5, w * 0.16, o.seed ?? 1) * 1.1) * (S.p.dark ? o.dead ?? 0.5 : 1), heat = o.heat ? o.heat(q) : 0.24;
  if (d < wide) { const h = heat + noise(a * 0.12, w * 0.12, o.seed ?? 1) * 0.5 - 0.2; if (!S.p.dark && h > 0.36 && v > 0.1) return { R: FL, v, i: h > 0.86 ? 2 : 1, fix: 1 }; return { R: CHAR, v, i: 0, fix: 1 }; }
  if (S.p.ash && n[1] < -0.1 && noise(q[0] * 0.16, q[2] * 0.16 + q[1] * 0.1, 3) - n[1] * 0.5 > 0.72) return { R: ASH, v: v * 0.9, cuts: CUT_WAX };
  return { R: CHAR, v: v + (id - 0.5) * 0.16 + (o.dv || 0) + glint(n, 18) * 0.12, cuts: CUT_CHAR }; };
// tallow: soft and pale, a wet light on it, going down to plum where it is thick and turned away; what is low on a drip is clearer
const wax = (dv = 0, o = {}) => (q, n, v) => (o.S?.p.ash && noise(q[0] * 0.13, q[2] * 0.13 + q[1] * 0.07, 3) * 0.7 - n[1] * 0.75 > 0.62 ? { R: ASH, v: v * 0.86, cuts: CUT_WAX } : { R: WAX, v: v * 0.94 + glint(n, 30) * 0.24 + dv + (o.v ? o.v(q) : 0), cuts: CUT_WAX });

// ---------------------------------------------------------------- the burnt man
function legs(S, l, far, add) {
  const nm = far ? 'F' : 'N', k = far ? 0.96 : 1, dv = far ? -0.12 : 0, dn = V.unit(V.sub(l.ank, l.knee)), dt = V.unit(V.sub(l.knee, l.top)), fw = V.unit([S.pel.F[0], 0, S.pel.F[2]]), A = (o, d, t, f) => V.add(V.add(o, d, t), fw, f), sd = far ? 5 : 2;
  add('thigh' + nm, [cone(l.top, A(l.knee, dt, -6, -1), 11 * k, 7 * k, 0), cone(A(l.top, dt, 8, 5), A(l.knee, dt, -12, 3.4), 6.6 * k, 4 * k, 5)], burnt(S, skinOf(l.top, l.knee, 9), { run: 0.3, seed: sd, dv }));
  add('knee' + nm, [ell(A(l.knee, dt, 0, 1.6), [7.4 * k, 7.6 * k, 7.2 * k], S.pel, 0), cone(A(l.knee, dn, -3, 5), A(l.knee, dn, 6, 4), 4.4 * k, 3.4 * k, 3)], burnt(S, skinOf(l.top, l.knee, 9), { seed: sd + 1, dv: dv + 0.06, size: 9 }));
  // a shin like a poker, the calf shrunk to a cord behind it
  add('shin' + nm, [cone(A(l.knee, dn, 3, 1.5), A(l.ank, dn, -2, 1), 6 * k, 4.2 * k, 0), cone(A(l.knee, dn, 8, -4.4), A(l.knee, dn, 26, -3), 5 * k, 2.6 * k, 4)], burnt(S, skinOf(l.knee, l.ank, 7), { run: 0.3, seed: sd + 2, dv }));
  const a = -l.toe * rad, ft = (f, u, r = 0) => { const c = Math.cos(a), s = Math.sin(a), g = f * c - u * s, h = f * s + u * c; return [l.ank[0] + fw[0] * g - fw[2] * r, l.ank[1] - h, l.ank[2] + fw[2] * g + fw[0] * r]; };
  add('foot' + nm, [cone(l.ank, ft(-4, -4.6), 5.4 * k, 4.6 * k, 3), cone(ft(0, -3), ft(13, -6), 5 * k, 3.4 * k, 3), ...[-3.6, 0, 3.6].map((r) => cone(ft(12, -6, r * 0.8), ft(20 - Math.abs(r) * 0.5, -7, r * 1.3), 2.5, 1.7, 1.2))], burnt(S, skinOf(ft(-6, 0), ft(20, 0), 6), { seed: sd + 3, dv, heat: () => 0.2 }), { keep: (x, y) => y < 0.3 });
}
function arms(S, a, far, add, c, N) {
  const nm = far ? 'F' : 'N', k = far ? 0.95 : 1, dv = far ? -0.12 : 0, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, sd = far ? 11 : 15;
  add('upper' + nm, [ell(a.top, [10 * k, 10 * k, 10 * k], S.ch, 0), cone(V.add(a.top, d1, 4), V.add(a.el, d1, -4), 7.6 * k, 5 * k, 4)], burnt(S, skinOf(a.top, a.el, 7), { run: 0.3, seed: sd, dv }));
  add('elbow' + nm, [ell(a.el, [6 * k, 6 * k, 6 * k], S.ch, 0), cone(a.el, V.add(a.el, V.unit(V.sub(d1, d2)), 5), 4, 2, 2)], burnt(S, skinOf(a.top, a.el, 7), { seed: sd + 1, dv: dv + 0.05, size: 8 }));
  add('fore' + nm, [cone(V.add(a.el, d2, 3), V.add(a.wr, d2, -2), 5.6 * k, 3.7 * k, 0), cone(V.add(a.el, d2, 8), V.add(a.el, d2, 22), 6 * k, 4 * k, 4)], burnt(S, skinOf(a.el, a.wr, 6), { run: 0.3, size: 10, seed: sd + 2, dv, heat: () => 0.3 }));
  // a hand that has the ladle: its palm on the shaft, its fingers round it
  let D = V.unit(V.add(d2, N, 0.25)), Nn = V.unit(V.add(N, D, -V.dot(N, D))); void V;
  add('hand' + nm, hand(V.add(a.wr, D, -7), D, Nn, c, 1.12 * k, { long: 1.1 }), burnt(S, skinOf(a.el, a.wr, 6), { seed: sd + 3, dv: dv + 0.1, heat: () => 0.1, size: 14 }), { eps: 0.45, selfSeam: 1.1, ao: 0.6 });
}
function trunk(S, add) {
  const { ch, pel, p } = S, b = p.breath, c = (f, u, r = 0) => ch.at(f, u, r), lit = !p.dark;
  // the fire in him, and the ribs like the bars of a grate before it
  add('fire', [ell(c(1, 27), [13 + b, 20, 17 + b], ch, 0)], (q, n, v) => { const [f, u, r] = ch.inv(q), h = 1 - Math.hypot((u - 22) / 22, r / 18) + noise(u * 0.22, r * 0.22, 3) * 0.5; return lit ? { R: FL, v, i: h > 1.05 ? 4 : h > 0.8 ? 3 : h > 0.52 ? 2 : h > 0.2 ? 1 : 0, fix: 1 } : { R: CHAR, v, i: h > 0.8 ? 1 : 0, fix: 1 }; }, { noShadow: true });
  const O = []; for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const u0 = 45 - i * 6.6, w = (19.5 - Math.abs(i - 1.6) * 1.5 + b), Q = []; for (let j = 0; j <= 5; j++) { const t = (j / 5) * 168 * rad; Q.push(c(-Math.cos(t) * (15.5 + b) - 0.5 + (j === 5 ? -1 : 0), u0 - Math.sin(t * 0.6) * 7 + (j === 5 ? 1.5 : 0), s * Math.sin(t) * w)); } for (let j = 0; j < 5; j++) O.push(cone(Q[j], Q[j + 1], 2.3, j === 4 ? 1.8 : 2.3, 0.8)); }
  add('ribs', O, burnt(S, (q) => { const [f, u, r] = ch.inv(q); return [Math.atan2(r, f) * 18, u]; }, { run: 0.34, seed: 21, dv: 0.14, heat: () => 0.1, size: 15, dead: 0.2 }), { eps: 0.5, selfSeam: 3, noShadow: true });
  add('spine', [cone(c(-14, 50), c(-13, 8), 6, 5.4, 0), cone(c(14, 44), c(15, 18), 3.4, 2, 1), cone(c(2, 45, -25), c(2, 45, 25), 6.4, 6.4, 4), ell(c(-6, 40), [13, 13, 21], ch, 5)], burnt(S, (q) => { const [f, u, r] = ch.inv(q); return [r, u]; }, { run: 0.2, seed: 25, size: 17, dv: 0.04, dead: 0.25 }));
  add('waist', [cone(c(-3, 12), pel.at(-2, 8), 9.6, 11.4, 4), ell(pel.at(0, 4), [13, 10, 15.5], pel, 5)], burnt(S, (q) => { const [f, u, r] = ch.inv(q); return [Math.atan2(r, f) * 12, u]; }, { run: 0.3, seed: 27, dead: 0.3 }));
}
// the apron: a bib burnt off at the breast, its skirt to the shins over his thighs, the hem eaten by the fire
function apron(S, add) {
  const { pel, lN, lF } = S, O = [], N = 9;
  for (let i = 0; i < N; i++) { const a = lerp(-98, 104, i / (N - 1)) * rad, cf = Math.cos(a), sr = Math.sin(a), w0 = clamp((sr + 1) / 2), w = clamp((w0 - 0.5) * 1.7 + 0.5), mid0 = Math.max(0, 1 - Math.abs(w0 - 0.44) * 4.4), apart = Math.min(1, V.len(V.sub(lN.knee, lF.knee)) / 60), dip = mid0 * (3 + apart * 9), top = pel.at(cf * 11.5, 11, sr * 14.5), kn = V.mix(lF.knee, lN.knee, w), hp = V.mix(lF.top, lN.top, w);
    const mid = V.add(V.mix(hp, kn, 0.92), [pel.F[0] * (cf * 11 - dip) + pel.N[0] * sr * 6, 0, pel.F[2] * (cf * 11 - dip) + pel.N[2] * sr * 6]), low = [mid[0] - S.p.sag * 0.5 - 1.5 - dip * 0.4, Math.min(-14, mid[1] + 27 + (i % 3) * 3 - mid0 * apart * 15), mid[2]];
    for (const [A, B, ra, rb, q] of [[top, mid, 4.6, 5, 0], [mid, low, 5, 4.6, 1]]) { const c = cone(A, B, ra, rb, 3.4); c.i = i; c.low = q; c.end = low; c.fold = mid0; O.push(c); } }
  const own = (q) => { let b = 1e9, w = null; for (const c of O) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; };
  const hem = (q, w) => w.end[1] - 3 - noise(q[0] * 0.21 + w.i, q[2] * 0.2, 9) * 13 - q[1];
  add('apron', O, (q, n, v) => { const w = own(q), e = hem(q, w), t = (q[1] - pel.o[1]); if (e < 1.3) return S.p.dark ? { R: CHAR, v, i: 0, fix: 1 } : { R: FL, v, i: noise(q[0] * 0.3, q[2] * 0.3, 4) > 0.55 ? 2 : 0, fix: 1 }; if (e < 4 + noise(q[0] * 0.15, q[1] * 0.1, 2) * 9) return { R: CHAR, v: v + 0.04, cuts: CUT_CHAR };
    return { R: HIDE, v: v + 0.06 - w.fold * clamp((t + 6) / 40) * 0.2 + (noise(q[0] * 0.09, q[1] * 0.09, 6) - 0.5) * 0.12 - Math.max(0, t) * 0.0006, cuts: CUT_HIDE }; }, { keep: (x, y, z) => hem([x, y, z], own([x, y, z])) > 0, ao: 0.6 });
  add('belt', [ell(pel.at(0, 13.6), [14.6, 7, 17], pel, 0)], (q, n, v) => { const u = pel.inv(q)[1]; return { R: HIDE, v: v + 0.16, cuts: CUT_HIDE, d: u > 16 || u < 11.4 ? -1 : 0, fix: 1 }; }, { keep: (x, y, z) => { const u = pel.inv([x, y, z])[1]; return u > 10 && u < 17.4; } });
  add('buckle', [box(pel.at(15, 13.6, 2), [2.4, 5, 5.4], pel, 1, 0)], (q, n, v) => { const [, u, r] = pel.inv(q); return { R: BZ, v: v + 0.1, cuts: CUT_BZ, d: Math.abs(u - 13.6) < 2 && Math.abs(r - 2) < 2.4 ? -3 : 0, fix: 1 }; });
  // his tapers, dipped in pairs and slung by their wicks over the belt: plumb, whichever way he leans
  const T = [], Wk = []; [[9, 16.5, 0], [4.5, 18.5, 1], [0, 20, 2], [-4.5, 20, 3], [-9, 18.5, 4]].forEach(([f, r, i]) => { const o = pel.at(f, 11, r), L = [27, 33, 30, 35, 28][i], s = -S.p.sag * 0.35; const a = [o[0] + s * 0.2, o[1] + 5, o[2] + 2], b = [o[0] + s, o[1] + 5 + L, o[2] + 2]; Wk.push(cone(o, a, 0.8, 0.8, 0)); T.push(cone(a, b, 1.7, 3, 0)); });
  add('wicks', Wk, plain(CHAR, CUT_CHAR, 0.2), { eps: 0.4 }); add('tapers', T, wax(-0.06), { eps: 0.4, selfSeam: 0.8 });
}
// the skull, bare and burning: what is under the wax
function skull(S, add) {
  const h = S.hd, p = S.p, a = (f, u, r = 0) => h.at(f, u, r), jq = frameOf(a(0, 2), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd + p.jaw, [0, 0, 0], p.hr), J = (f, u, r = 0) => jq.at(f * HS, (u - 2) * HS, r * HS);
  const K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS), E = (c, r, k = 0, fr = h) => ell(c, r.map((q) => q * HS), fr, k * HS), sooty = (q, n, v) => { const [f, u, r] = h.inv(q), s = noise(f * 0.3 + 9, u * 0.3 + r * 0.2, 5) + (u - 8) * 0.045; if (s > 0.74) return { R: CHAR, v: v + 0.12, cuts: CUT_CHAR }; return { R: BONE, v: v * 0.94 - 0.03 + glint(n, 20) * 0.08, cuts: CUT_BONE }; };
  add('neck', [K(a(-8, -13), a(-3, 2), 5, 4.8), K(a(-1, -13, 3), a(1, 1, 4), 1.8, 1.6, 1)], burnt(S, (q) => { const [f, u, r] = h.inv(q); return [r, u]; }, { seed: 31, size: 8 }));
  const holes = [E(a(9.6, 6.4, 4.3), [4, 3.4, 3.2]), E(a(9.6, 6.4, -4.3), [4, 3.4, 3.2]), E(a(13, 1.2, 0), [3, 2.6, 1.5]), E(a(3, -1.4, 8.4), [4, 2.2, 2.4])];
  add('skull', [E(a(-2, 11.5), [11.6, 10.4, 9]), E(a(5.4, 3.4), [6.4, 7.6, 5.8], 3), K(a(8.6, 9.8, -5), a(8.6, 9.8, 5), 2.3, 2.3, 1.6), K(a(7.4, 2.8, 5.6), a(-1, 4.4, 8), 1.8, 1.4, 1), K(a(7.4, 2.8, -5.6), a(-1, 4.4, -8), 1.8, 1.4, 1), K(a(9.6, 6.6), a(12, 3.6), 1.1, 1.3, 1), E(a(9.4, -3), [2.8, 2.2, 3.8], 1.4)], sooty, { holes, eps: 0.5, ao: 0.7, selfSeam: 2.4 });
  const coal = (r, i0) => add('coal' + r, [E(a(7.4, 6.2, r), [2.4, 2.2, 2.2])], (q, n, v) => ({ R: p.dark ? CHAR : FL, v, i: p.dark ? 1 : i0, fix: 1 }), { noShadow: true, eps: 0.4 }); coal(4.1, 3); coal(-4.1, 2);
  add('jaw', [K(J(-0.6, 1, 6.6), J(1.4, -7, 5.8), 2, 2), K(J(1.4, -7, 5.8), J(9.6, -9.4, 1.6), 2.2, 2.1, 0.8), K(J(-0.6, 1, -6.6), J(1.4, -7, -5.8), 2, 2), K(J(1.4, -7, -5.8), J(9.6, -9.4, -1.6), 2.2, 2.1, 0.8), K(J(9.6, -9.4, -1.6), J(9.6, -9.4, 1.6), 2.3, 2.3, 0.8)], sooty, { eps: 0.45, ao: 0.6 });
  const tt = [], tb = []; for (let i = 0; i < 6; i++) { const t = (i - 2.5) / 2.5, r = t * 3.6, f = 11.6 - t * t * 2.6; tt.push(K(a(f, -4, r), a(f + 0.2, -6.4, r), 0.95, 0.7)); tb.push(K(J(f - 1, -7.6, r), J(f - 0.8, -5.6, r), 0.95, 0.7)); }
  add('teeth', [...tt, ...tb], plain(BONE, CUT_BONE, 0.02), { eps: 0.35, selfSeam: 0.5 });
}
// the pricket crown: a hoop of black iron, and round it the spikes that candles are stuck on, their drip-pans under them
function crown(S, add, mk) {
  const h = S.hd, a = (f, u, r = 0) => h.at(f, u, r), R0 = (an, o = 0, u = 0) => a(Math.cos(an) * (12.4 + o) - 2, 16.4 + Math.cos(an) * 1.4 + u, Math.sin(an) * (10.6 + o)), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k), hoop = []; for (let i = 0; i < 18; i++) hoop.push(K(R0((i / 18) * Math.PI * 2), R0(((i + 1) / 18) * Math.PI * 2), 2.2, 2.2, 1));
  add('hoop', hoop, (q, n, v) => { const [f, u] = h.inv(q), e = u - 16.4 - (f + 2) * 0.11; return e < -0.8 || e > 1.5 ? { R: BZ, v: v + 0.06, cuts: CUT_BZ, fix: 1 } : { R: IRON, v: v - 0.02, cuts: CUT_IRON, fix: 1 }; }, { eps: 0.5 });
  for (let i = 0; i < 7; i++) { const an = ((i + 0.5) / 7) * Math.PI * 2, tall = i & 1 ? 11 : 15, b0 = R0(an, 1.4, 1), t = R0(an, 3.6, tall), m = R0(an, 2.2, 5), bk = h.N[2] * Math.sin(an) + h.F[2] * Math.cos(an) < -0.2;
    add('spike' + i, [K(b0, t, 1.5, 0.35), ell(m, [3.4 * HS, 1.1 * HS, 3.4 * HS], h, 0)], (q, n, v) => { const u = h.inv(q)[1]; return u < 24 && u > 19.6 ? { R: BZ, v: v + (bk ? -0.12 : 0.08), cuts: CUT_BZ } : iron({ dv: bk ? -0.2 : 0.08 })(q, n, v); }, { eps: 0.4, selfSeam: 3 }); }
  mk.skull = a(0, 19);
}

// ---------------------------------------------------------------- the ladle
function ladle(S, add, mk) {
  const { g0, u, LU, LN, bc, p } = S, fr = { F: u, U: LU, N: LN }, at = (t, h = 0, r = 0) => V.add(V.add(V.add(g0, u, t), LU, h), LN, r), T = (q) => V.dot(V.sub(q, g0), u);
  const wrap = (q) => { const t = T(q); return Math.abs(t) < 13 || Math.abs(t - 38) < 13; };
  add('shaft', [cone(at(-TAIL), at(NECK), 3.4, 3, 0)], (q, n, v) => { const t = T(q); if (wrap(q)) return { R: HIDE, v: v + 0.1, cuts: CUT_HIDE, d: ((Math.floor(t * 0.5) % 2) + 2) % 2 ? -1 : 0, fix: 1 }; const e = ((t + 200) % 34); return iron({ sp: 0.3, dv: 0.06, line: () => (e < 1.2 ? -2 : e < 2.4 ? 1 : 0) })(q, n, v); }, { eps: 0.5 });
  // the ring it hangs by at its tail
  const rg = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, b = ((i + 1) / 10) * Math.PI * 2, r = 6; rg.push(cone(at(-TAIL - 6 + Math.cos(a) * r, Math.sin(a) * r), at(-TAIL - 6 + Math.cos(b) * r, Math.sin(b) * r), 1.7, 1.7, 0)); } add('ring', rg, iron({ dv: 0.04 }), { eps: 0.5 });
  // the bowl: beaten iron, a bronze lip with a spout drawn out of it, a fork of two straps down its side
  const ci = V.sub(bc, [0, 0, 0]), inn = (q) => { const d = V.sub(q, ci); return [V.dot(d, u), V.dot(d, LU), V.dot(d, LN)]; }, oc = V.add(ci, LU, 2);
  add('bowl', [ell(ci, [25, 23, 24], fr, 0), cone(V.add(ci, u, 18), V.add(V.add(ci, u, 31), LU, 3), 7, 4, 4)], (q, n, v) => { const [f, h, r] = inn(q), up = V.dot(n, LU) > 0.3 && Math.hypot(f, r) < 23; if (up) return { R: IRON, v: v - 0.2, cuts: CUT_IRON }; const [d, id] = crack(Math.atan2(r, f) * 22, h * 1.1, 13, 41), lit = Math.max(0, V.dot(n, MOON)) ** 9, st = Math.abs(r) < 3.4 && f < 0; if (st) return { R: BZ, v: v - 0.04, cuts: CUT_BZ, d: Math.abs(r) > 2.4 ? -1 : 0 }; return { R: IRON, v: v * 0.8 + lit * 0.34 + (id - 0.5) * 0.09, cuts: CUT_IRON, d: d < 0.45 && id > 0.4 && lit < 0.3 ? -1 : 0 }; }, { holes: [ell(oc, [21.6, 21, 20.6], fr, 0), cone(V.add(V.add(ci, u, 16), LU, 3), V.add(V.add(ci, u, 34), LU, 6), 5, 3, 0)], keep: (x, y, z) => inn([x, y, z])[1] < 3 + Math.max(0, inn([x, y, z])[0] - 20) * 0.2 });
  const lip = []; for (let i = 0; i < 20; i++) { const f = (t) => { const a = (t / 20) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), o = c > 0.86 ? (c - 0.86) * 46 : 0; return V.add(V.add(V.add(ci, u, c * 23.6 + o), LU, 3 + o * 0.25), LN, s * 22.6); }; lip.push(cone(f(i), f(i + 1), 2.1, 2.1, 0.6)); } add('lip', lip, (q, n, v) => ({ R: BZ, v: v + 0.1 + glint(n, 20) * 0.2, cuts: CUT_BZ }), { eps: 0.5 });
  add('fork', [cone(at(NECK - 8), at(NECK + 1), 4.2, 5, 0), cone(at(NECK - 2, 0, 0), V.add(V.add(ci, u, -22), LU, -6), 3.4, 2.6, 2)], (q, n, v) => { const t = T(q); return { R: BZ, v, cuts: CUT_BZ, d: Math.abs(t - NECK + 5) < 0.8 ? -2 : 0 }; }, { eps: 0.5 });
  if (p.full) add('tallow', [ell(V.add(ci, LU, -3 - (1 - p.full) * 11), [20.4 - (1 - p.full) * 5, 4, 19.6 - (1 - p.full) * 5], fr, 0)], (q, n, v) => { const [f, , r] = inn(q), h = p.hot * 1.2 - Math.hypot(f, r) / 24 + noise(f * 0.2, r * 0.2, 6) * 0.4; return h > 0.25 && p.hot ? { R: FL, v, i: h > 0.9 ? 4 : h > 0.55 ? 3 : 2, fix: 1 } : { R: WAX, v: v + 0.16, cuts: CUT_WAX }; });
  // empty: the hollow of it, dark under the near lip and lighter where the light gets down to it, a skin of tallow left
  else add('hollow', [ell(V.add(ci, LU, -3), [20.8, 4, 20], fr, 0)], (q, n, v) => { const [f, , r] = inn(q), d = V.sub(q, ci), g = V.dot(d, V.unit(LIGHT)) / 21, w = noise(f * 0.16 + 3, r * 0.16, 12) + Math.hypot(f, r) / 60; return w > 0.86 ? { R: WAX, v: 0.36 - g * 0.3, cuts: CUT_WAX } : { R: IRON, v: 0.3 - g * 0.34, cuts: CUT_IRON }; });
  mk.bowl = V.add(ci, LU, 0); mk.lip = V.add(V.add(ci, u, 33), LU, 4);
}

// ---------------------------------------------------------------- the tallow on him
const LUMP = (x, y, z) => (noise(x * 0.13 + z * 0.09, y * 0.06, 8) - 0.5) * 3.2;
const SEED = (i, k) => hash(i, k, 77), sin1 = (t) => Math.sin(t * Math.PI);
function tallow(S, add, mk) {
  const { ch, hd, p } = S, O = [], m = p.melt, last = clamp((m - 0.88) * 9) + clamp((m - 0.99) * 200) * 0.62, hc = V.add(ch.at(-9, 40 - m * 62), [-6 * last, 46 * last, 0]), RF = 26, RU = 22, RR = 34, sag = (L) => -p.sag * L * 0.02, drop = (o, L, r, out = O, e = 1.5) => { if (L < 3) return; const x = sag(L); const a = [o[0] + x * 0.4, o[1] + L * 0.55, o[2]], b = [o[0] + x, o[1] + L, o[2]]; out.push(cone(o, a, r, r * 0.62, 3)); out.push(cone(a, b, r * 0.62, r * 0.5, 1.5)); out.push(cone(b, [b[0], b[1] + 1.5, b[2]], r * 0.74 * e / 1.5, r * 0.6 * e / 1.5, 2)); };
  const on = (pol, az, o = 0) => { const s = Math.sin(pol * rad), c = Math.cos(pol * rad); return V.add(V.add(V.add(hc, ch.F, s * Math.cos(az * rad) * (RF + o)), [ch.U[0] * 0.75, ch.U[1] * 0.75 - 0.25, ch.U[2] * 0.75], c * (RU + o)), ch.N, s * Math.sin(az * rad) * (RR + o)); };
  // the hump: it ran down over his shoulders and set, one flow over another
const low = (q) => V.add(q, [-6 * last, 46 * last, 0]);
  O.push(ell(hc, [RF, RU, RR], ch, 0), ell(low(ch.at(-2, 46 - m * 62, 24)), [14, 12, 12], ch, 8), ell(low(ch.at(-2, 46 - m * 62, -24)), [14, 12, 12], ch, 8), ell(low(ch.at(-20, 26 - m * 54)), [14, 20, 24], ch, 8));
  if (m < 0.7) O.push(cone(ch.at(4, 50 - m * 62), hd.at(-7, 3), 12, 8.5, 8));
  for (let i = 0; i < 22; i++) { const az = -178 + i * 16.4 + (SEED(i, 1) - 0.5) * 12, p0 = 28 + SEED(i, 2) * 26, p1 = 88 + SEED(i, 3) * 26, r = 3.2 + SEED(i, 4) * 2.4, front = Math.abs(((az + 540) % 360) - 180) < 46; let a = on(p0, az, 2); for (let j = 1; j <= 4; j++) { const b = on(lerp(p0, front ? 74 : p1, j / 4), az + (SEED(i, j + 9) - 0.5) * 7, 2.6); O.push(cone(a, b, r * 0.72, r * 0.95, 1.6)); a = b; } drop(a, front ? 6 + SEED(i, 5) * 9 : 10 + SEED(i, 5) * 40, r); }
  if (p.boil) for (let i = 0; i < 13; i++) { const t = (SEED(i, 63) + p.boil) % 1, r = 3.4 + 5.6 * sin1(t); O.push(ell(on(14 + SEED(i, 64) * 74, -40 + i * 31, r * 0.35), [r, r, r], ch, 1.2)); }
  const nape = hd.at(-3, 6);
  add('wax', O, wax(-0.03, { S, v: (q) => -0.2 * clamp(1.5 - V.len(V.sub(q, nape)) / 30) }), { ao: 0.72, selfSeam: 2.6, bump: LUMP });
  // what ran down his arms, and hangs from them
  for (const [nm, A, far] of [['N', S.aN, 0], ['F', S.aF, 1]]) { if (m > 0.8) continue; const Q = [], d1 = V.sub(A.el, A.top), d2 = V.sub(A.wr, A.el), sl = m * 0.5; if (m < 0.5) Q.push(cone(V.add(A.top, d1, 0.05 + sl), V.add(A.top, d1, 0.5 + sl), 10.4, 7, 3), cone(V.add(A.el, d2, 0.1), V.add(A.el, d2, 0.4), 6.8, 5.4, 3));
    if (m < 0.4) for (const [o, d, r, n, seed] of [[A.top, d1, 7, 6, 70], [A.el, d2, 5, 5, 80]]) { const f = V.unit(V.cross(d, [0, 0, 1])), g2 = V.unit(V.cross(d, f)); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + SEED(i, seed), R = V.add(V.mul(f, Math.cos(a) * r), g2, Math.sin(a) * r), t = 0.5 + SEED(i, seed + 1) * 0.42; Q.push(cone(V.add(V.add(o, d, 0.12), R, 1), V.add(V.add(o, d, t), R, 0.9), 3, 2.2, 1.4), ell(V.add(V.add(o, d, t), R, 0.95), [2.9, 2.9, 2.9], S.ch, 1)); } }
    [0.2, 0.42, 0.62].forEach((t, i) => drop(V.add(V.add(A.top, d1, t), [0, 5, 0]), 8 + SEED(i, 21 + far) * 20, 3.4, Q)); [0.16, 0.34, 0.5].forEach((t, i) => drop(V.add(V.add(A.el, d2, t), [0, 3, 0]), 7 + SEED(i, 31 + far) * 18, 2.8, Q)); add('sleeve' + nm, Q, wax(far ? -0.16 : -0.04, { S }), { ao: 0.7, selfSeam: 2.4 }); }
  if (m > 0.1) { const Q = []; for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, R = m * (34 + SEED(i, 51) * 16); Q.push(ell([S.pel.o[0] - 2 + Math.cos(a) * R, 0, Math.sin(a) * R * 0.6], [16 + m * 14, 4 + m * (6 + SEED(i, 52) * 9), 16 + m * 10], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 6)); } add('heap', Q, wax(0), { keep: (x, y) => y < 0.3, bump: LUMP }); }
  // and set round his shins and feet
  for (const [nm, l, far] of [['N', S.lN, 0], ['F', S.lF, 1]]) { const Q = [], d = V.sub(l.ank, l.knee), fw = S.pel.F; Q.push(cone(V.add(l.knee, d, 0.86), V.add(l.ank, d, 0), 4.6, 6.8, 3), ell(V.add([l.ank[0], l.ank[1] + 3, l.ank[2]], fw, 2), [12, 5.4, 9], { F: [fw[0], 0, fw[2]], U: [0, -1, 0], N: S.pel.N }, 5));
    for (let i = 0; i < 7; i++) { const a = -120 + i * 51, o = V.add(V.add(V.add(l.knee, d, 0.16 + SEED(i, 41) * 0.62), fw, Math.cos(a * rad) * 5), S.pel.N, Math.sin(a * rad) * 5), e = V.add(V.add(V.add(l.ank, d, -0.02), fw, Math.cos(a * rad) * 6.4), S.pel.N, Math.sin(a * rad) * 6.4); Q.push(cone(o, e, 1.3 + SEED(i, 43) * 0.6, 2.7, 1)); } add('boot' + nm, Q, wax(far ? -0.2 : -0.08), { keep: (x, y) => y < 0.3, selfSeam: 3 }); }
  // the candles stuck on his hump, burnt down by turns
  const cs = [[8, 200, 5.2, 17], [40, 168, 4.6, 24], [46, 92, 5, 13], [30, 50, 4.2, 19], [62, 128, 4, 10]]; cs.forEach(([pol, az, r, L], i) => { if (m > 0.2 + i * 0.14) { const o = on(pol, az, -2); mk['c' + i] = [o[0], o[1] - 4, o[2]]; return; } const o = on(pol, az, -2), e = [o[0], o[1] - L - 2, o[2]]; const Q = [cone(o, e, r, r * 0.92, 2.5), cone([o[0], o[1] + 1, o[2]], [o[0], o[1] - 2, o[2]], r + 2.6, r + 0.8, 4)]; for (let j = 0; j < 3; j++) { const a = (j * 120 + 40 * i) * rad, x = Math.cos(a) * r * 0.86, z = Math.sin(a) * r * 0.86; Q.push(cone([e[0] + x, e[1] + 1, e[2] + z], [o[0] + x, e[1] + 4 + SEED(i, j) * L * 0.6, o[2] + z], 1.3, 1.8, 1)); }
    add('candle' + i, Q, (q, n, v) => { const t = q[1] - e[1]; return { R: WAX, v: v + 0.06 + (t < 7 && !p.dark ? 0.16 : 0), cuts: CUT_WAX }; }, { selfSeam: 2, keep: (x, y) => y > e[1] - 0.5 }); add('cwick' + i, [cone([e[0], e[1] + 1, e[2]], [e[0] + 0.6, e[1] - 4, e[2]], 0.9, 0.7, 0)], plain(CHAR, CUT_CHAR, 0.1), { eps: 0.4 }); mk['c' + i] = [e[0] + 0.5, e[1] - 4, e[2]]; });
}
// the Cast: a ladleful over his own head, and set: a great candle with a man in it, his head out at the top of it like the
// wick. cast 0 to 1: how far down it has run
function shell(S, add) {
  const { pel, p } = S, k = p.cast, set = k > 0.9, X = pel.o[0] + 10, TOP = -146, bot = set ? 0 : lerp(TOP, 0, k), O = [], R = 43, at = (a, y, o = 0) => { const t = clamp((y - TOP) / -TOP), r = R + t * 3 + o; return [X + Math.cos(a) * r, y, 4 + Math.sin(a) * r]; };
  O.push(cone([X, TOP + 10, 4], [X, set ? 2 : bot - 6, 4], R - 1, R + 2, 6)); if (set) O.push(ell([X, 0, 4], [R + 17, 8, R + 6], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 9));
  if (set) for (const s of [-1, 1]) O.push(ell([X - 4, TOP - 1, 4 + s * 22], [30, 11, 18], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 6));   // (closed over his shoulders)
  // the guttered rim, and what ran over it
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; O.push(ell(at(a, TOP + 3 + SEED(i, 95) * 7, -4), [9, 7 + SEED(i, 96) * 5, 9], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 4)); }
  for (let i = 0; i < 19; i++) { const a = (i / 19) * Math.PI * 2 + SEED(i, 90) * 0.24, y0 = TOP + 4, y1 = set ? lerp(TOP + 40, -4, SEED(i, 92) ** 0.7) : Math.min(-8, bot - 14 + SEED(i, 92) * 46), r = 2.8 + SEED(i, 93) * 2.6; let q = at(a, y0); for (let j = 1; j <= 4; j++) { const n = at(a, lerp(y0, y1, j / 4)); O.push(cone(q, n, r * 0.8, r, 1.4)); q = n; } O.push(ell(q, [r * 1.4, r * 1.8, r * 1.4], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 1.2)); }
  if (!set) { const b = S.bc, t = S.hd.at(-4, 20); O.push(cone([b[0], b[1] - 6, b[2] - 4], [lerp(b[0], t[0], 0.5), lerp(b[1], t[1], 0.5), b[2] - 6], 13, 7, 4), cone([lerp(b[0], t[0], 0.5), lerp(b[1], t[1], 0.5), b[2] - 6], [t[0], t[1] + 8, t[2]], 7, 15, 5), cone([t[0], t[1] + 4, t[2]], [X, TOP + 8, 8], 15, 24, 8)); }
  add('shell', O, wax(0.04), { ao: 0.76, selfSeam: 3, keep: (x, y) => y < 0.3 && (!set || y > TOP - 13) });
}
// his face as the wax left it: a man's face under a poured sheet, the brow slid down over one eye, the jowls gone to icicles
export function face(S, add0, mk) {
  // (sliding off him: the whole of it goes straight down past the bare skull, and is longer the further it has gone)
  const off = Math.max(0, S.p.melt - 0.3) * 74 + (clamp((S.p.melt - 0.88) * 9) + clamp((S.p.melt - 0.99) * 200) * 0.6) * 54, dn = (q) => (q.t === 1 ? cone([q.a[0], q.a[1] + off, q.a[2]], [q.a[0] + q.d[0], q.a[1] + q.d[1] + off * 1.2, q.a[2] + q.d[2]], q.ra, q.rb, q.k) : { ...q, c: [q.c[0], q.c[1] + off, q.c[2]] }), add = (n, Q, mat, x = {}) => (!off ? add0(n, Q, mat, x) : /great|gwick|eye|maw|strings/.test(n) ? 0 : add0(n, Q.map(dn), (q, nn, v) => mat([q[0], q[1] - off, q[2]], nn, v), { ...x, holes: x.holes && x.holes.map(dn), keep: undefined }));
  const h = S.hd, p = S.p, a = (f, u, r = 0) => h.at(f, u, r), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS), E = (c, r, k = 0) => ell(c, r.map((q) => q * HS), h, k * HS), j = p.jaw * 0.09;
  const eyeH = E(a(11.6, 6.2, 5.4), [4.8, 3.4, 3.9]), eyeF = E(a(12.6, 6.4, -5), [3, 1.4, 3]), mouth = E(a(12, -6.2 - j, 2.6), [5.8, 2.9 + j, 7]), dark = (q) => Math.min(dist(eyeH, ...q), dist(mouth, ...q), dist(eyeF, ...q)) < 0.3, w0 = wax(0.05, { S });
  add('face', [E(a(-2, 11), [12.8, 11.2, 10.2]), E(a(5.2, 3), [7, 9, 6.8], 4),
    K(a(8.4, 11.8, 8), a(12.8, 9.8, 1), 2.9, 3, 2), K(a(11.8, 10, 0), a(8.8, 7, -7), 2.6, 3.2, 2),   // the brow, slid down over his far eye
    K(a(11.6, 9.4, 0.4), a(16, 2.4, 1), 1.5, 2.1, 1.2), K(a(16, 2.4, 1), a(16.4, -2.6, 1.2), 1.9, 0.8, 0.8),   // his nose, and the drip on the end of it
    K(a(12, 2.2, 5), a(3, 3.6, 8.8), 2.8, 2, 1.6), K(a(10, 3, -6.6), a(3, 4.4, -8.6), 2, 1.6, 1.6), K(a(12.8, -2, -3.4), a(12.2, -2.2, 5), 2.2, 2, 1.6), K(a(10.8, -10 - j * 2, -3), a(10.8, -10 - j * 2, 4.8), 2.4, 2.4, 1.6), K(a(3, 2, 7.6), a(5, -7, 5.8), 2.4, 2.2, 2), K(a(3, 2, -7.6), a(5, -7, -5.8), 2.4, 2.2, 2)], (q, n, v) => (dark(q) ? { R: WAX, v, i: 0, fix: 1 } : w0(q, n, v)), { holes: [eyeH, eyeF, mouth], eps: 0.5, ao: 0.74, selfSeam: 2 });
  // the fire in him, seen in his mouth, and the tallow strung across it like teeth
  add('maw', [E(a(8, -6 - j, 1.5), [4.6, 3 + j, 5.6])], (q, n, v) => { const [, u] = h.inv(q), t = (u + 6 + j) / (3 + j); return { R: p.dark ? CHAR : FL, v, i: p.dark ? 0 : t > 0.35 ? 1 : t > -0.25 ? 2 : 3, fix: 1 }; }, { noShadow: true, eps: 0.4 });
  add('strings', [[13.2, 1], [11, 5.8]].map(([f, r], i) => K(a(f, -2.6, r), a(f - 0.4, -8.6 - j * 2, r + 0.2), 0.9, 0.5, 0.4)), wax(-0.12), { eps: 0.4 });
  add('eye', [E(a(9.8, 5.9, 5.6), [2.3, 2.2, 2.6])], (q, n, v) => { const [, u, r] = h.inv(q), k = Math.hypot((u - 6.2) / 2.2, (r - 6) / 2.6); return { R: p.dark ? CHAR : FL, v, i: p.dark ? 1 : k < 0.42 ? 5 : k < 0.72 ? 3 : 2, fix: 1 }; }, { noShadow: true, eps: 0.4 });
  // the jowls gone to icicles: each by itself, the longest off his chin
  const B = []; [[-6, 4.6, 12], [-5, 7.4, 17], [-3, 9.6, 21], [-0.6, 11, 29], [1.8, 11.4, 24], [4, 10.6, 33], [5.8, 8.6, 19], [6.8, 6, 24], [7.2, 3.2, 13]].forEach(([r, f, L]) => { const o = a(f, -10 - j * 2 + (Math.abs(r) > 5 ? 1.6 : 0), r), x = -p.sag * L * 0.02, l = L * 0.92, m = [o[0] + x * 0.4, o[1] + l * 0.45, o[2]], e = [o[0] + x, o[1] + l, o[2]]; B.push(cone(o, m, 2.6, 1.5, 0.7), cone(m, e, 1.5, 0.7, 0.5)); });
  add('beard', B, wax(-0.04), { eps: 0.45, selfSeam: 0.8, ao: 0.66 });
  // the great candle in the crown, and the wax that has run from it over the hoop
  const top = a(-2, 17), w = [top[0] - 0.5, top[1] - 17, top[2]], Q = [cone(top, w, 7, 6, 2)]; for (let i = 0; i < 9; i++) { const t = ((i + 0.3) / 9) * Math.PI * 2, o = [w[0] + Math.cos(t) * 5.6, w[1] + 1, w[2] + Math.sin(t) * 5.6], L = 8 + SEED(i, 61) * 22; Q.push(cone(o, [o[0] + Math.cos(t) * 2, o[1] + L * 0.6, o[2] + Math.sin(t) * 2], 1.7, 2.1, 1.6), cone([o[0] + Math.cos(t) * 2, o[1] + L * 0.6, o[2] + Math.sin(t) * 2], [o[0] + Math.cos(t) * 5, o[1] + L, o[2] + Math.sin(t) * 5], 2.1, 1.5, 1.6)); }
  add('great', Q, (q, n, v) => ({ R: WAX, v: v + 0.06 + (q[1] - w[1] < 9 && !p.dark ? 0.16 : 0), cuts: CUT_WAX }), { selfSeam: 2, keep: (x, y) => y > w[1] - 0.5 }); add('gwick', [cone([w[0], w[1] + 1, w[2]], [w[0] + 1, w[1] - 5, w[2]], 1.2, 0.9, 0)], plain(CHAR, CUT_CHAR, 0.1), { eps: 0.4 }); mk.wick = [w[0] + 1, w[1] - 5, w[2]];
}

// ---------------------------------------------------------------- all of him
const STEP = stepUp([CHAR, IRON, HIDE, WAX.slice(0, 5)]);
export function build(p) {
  const S = solve(p), mk = {}, mkr = (T) => (name, solids, mat, x = {}) => T.push({ name, solids, mat, ...x }), G = [], M = [], X = [], g = mkr(G), m = mkr(M), x = mkr(X);
  legs(S, S.lF, true, g); legs(S, S.lN, false, g); trunk(S, g); apron(S, g); skull(S, g); crown(S, x, mk);
  const palm = (n) => V.unit(V.add(V.mul(V.cross(S.u, V.unit(V.sub(S.g0, S.ch.o))), 0), [0, 0.35, n])); arms(S, S.aF, true, g, p.cF, p.pF || palm(1)); arms(S, S.aN, false, g, p.cN, p.pN || palm(-1)); if (p.ladle !== 0) ladle(S, x, mk);
  if (p.melt < 1) { tallow(S, m, mk); face(S, m, mk); if (p.cast) shell(S, m); }
  return { S, G, M, X, mk };
}
// he is modelled at a handy size and grown: every mass, and the space its stuff is laid in
export const GROW = 1.17;
const big = (T, k = GROW) => T.map((g) => { const S2 = (q) => (q.t === 1 ? cone(V.mul(q.a, k), V.mul(V.add(q.a, q.d), k), q.ra * k, q.rb * k, q.k * k) : { ...q, c: V.mul(q.c, k), ra: q.ra * k, rb: q.rb * k, rc: q.rc * k, k: q.k * k, R: q.R * k, ...(q.e ? { e: q.e * k } : {}) }), s = (q) => V.mul(q, 1 / k), o = { ...g, solids: g.solids.map(S2), mat: (q, n, v) => g.mat(s(q), n, v) }; if (g.holes) o.holes = g.holes.map(S2); if (g.keep) o.keep = (x, y, z) => g.keep(x / k, y / k, z / k); if (g.bump) o.bump = (x, y, z) => g.bump(x / k, y / k, z / k) * k; return o; });
// what a swung bowl leaves in the air behind it: as broad as the bowl where it is, thinning to nothing the way it came. Q: [x, height, ux, uh], the bowl's middle and the way the shaft points, oldest first
function crescent(L, Q, tones) {
  const T = new Img(L.w, L.h), n = Q.length - 1, at = (t) => { const f = Math.min(n - 1e-6, t * n), i = Math.floor(f), u = f - i, a = Q[Math.max(0, i - 1)], b = Q[i], c = Q[i + 1], d = Q[Math.min(n, i + 2)]; return [0, 1, 2, 3].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); }, OUT = 25 * GROW;
  // (only the last of its way: some ninety px of it, one filled shape, its outer edge the longest)
  let from = 1; for (let len = 0, i = 1399, p = at(1); i > 0 && len < 92; i--) { const q = at(i / 1400); len += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; from = i / 1400; }
  for (let i = 0; i <= 900; i++) { const u = i / 900, [x, h, ux, uh] = at(from + (1 - from) * u), w = 47 * GROW * Math.pow(u, 0.9);
    for (let s = 0; s <= w; s += 0.5) { const k = s / (47 * GROW), o = OUT - s * 1; if (u < 0.86 * Math.pow(k, 0.62) + 0.05 * Math.sin(k * 19)) continue; const e = k + (1 - u) * 0.3, c = tones[e < 0.16 ? 0 : e < 0.42 ? 1 : e < 0.74 ? 2 : 3]; T.px(Math.round(OX + x + ux * o), Math.round(OY - h - uh * o), typeof c === 'number' ? c : C(c)); } }
  for (let k = 0; k < T.d.length; k++) if (T.d[k] && !L.d[k]) L.d[k] = T.d[k];
}
export function paint(p) {
  const B0 = build(p), { S } = B0, G = big(B0.G), M = big(B0.M), X = big(B0.X), mk = {}; for (const [k, q] of Object.entries(B0.mk)) mk[k] = V.mul(q, GROW);
  const done = (Q) => { Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); clipBelow(L, OY + 1); F.finish(); settle(L, KEEP); return L; };
  const base = new Pic().cast(G).cast(X), body = done(base.copy()), full = done(new Pic().cast(p.melt > 0.3 ? G : G.filter((g) => !/^(skull|coal|jaw|teeth)/.test(g.name))).cast(M).cast(X));
  if (p.smear) for (const L of [body, full]) crescent(L, p.smear, (p.hot || p.fire) ? [WAX[4], FL[4], FL[3], FL[2]] : [WAX[4], WAX[3], WAX[2], WAX[1]]);
  void S; void OUTLINE; const at = {}; for (const [k, q] of Object.entries(mk)) at[k] = [Math.round(q[0]), Math.round(q[1])]; return { layers: { body, wax: layerOf(full, body) , full }, at };
}
const KEEP = new Set(FL.slice(2).map((c) => (typeof c === 'number' ? c : C(c)))); void Img;
export const POSES = { idle: P({}) };
export { wax, iron, plain, WAX, IRON, CHAR, FL, CUT_WAX, CUT_IRON, CUT_CHAR, LUMP };
