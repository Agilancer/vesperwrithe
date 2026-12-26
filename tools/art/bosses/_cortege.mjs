// The Last Procession, made again: the six who carry, and what they carry (tools/art/bosses/procession_19.mjs bakes it; the king who gets out of it is
// _king.mjs). Skipped by tools/bake_packs.mjs.
//
// WHO THEY ARE: a king died, and would not stay dead, and it was thought best to put him a long way down. Six men took him up on their shoulders and set off. They
// have worn the pall thin, they have worn a path in the floor, they have worn out themselves; nobody told them to stop. The one in front is tall and swings the
// censer; the one in the middle is too short, and when the others straighten up his feet come off the ground; the one behind is old, and leans on the bier as
// much as he carries it. Inside, the king knocks.
//
// HOW IT IS MADE: each man, and the bier, is a picture of his own, and the fight puts them together (src/bosses/procession.js): so each keeps his own step, and any one of them can be
// knocked out from under it. Solid masses (_solid.mjs), lit once. Space: x right, y down, z toward the eye, the floor at y = 0, facing +x.
import { sheet } from './_seer_cloth.mjs';
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { LIGHT, OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';

export const W = 420, H = 320, OX = 210, OY = 280;
export const Pic = stage(W, H, OX, OY), num = (c) => (typeof c === 'number' ? c : C(c));
const { sin, cos, abs, max, min, PI, hypot, floor, round, atan2 } = Math;
const { ENV: EN, PHOBOS: PH, BOSSES_2: B2, FOES_GARRISON: GA, FOLK: FK, ARMS: AR } = PAL;
export const CLOAK = GA.tails, BONE = B2.ossein, OAK = GA.hide, GOLD = EN.gold, IRON = EN.iron, PALL = PAL.BOSSES_4.velCloak, CUSH = EN.carpet, WAX = [EN.limeH[0], EN.limeH[1], ...EN.wax], FIRE = EN.flame, SHOE = AR.horn, ROPE = AR.ash, BRASS = EN.bronze, INK = OUTLINE, NIGHT = [INK, FK.black[1], FK.black[2]];
const CC = [0.1, 0.24, 0.42, 0.62, 0.84], CB = [0.08, 0.2, 0.34, 0.5, 0.68, 0.86, 1.02], CO = [0.12, 0.28, 0.46, 0.66, 0.9], CG = [0.12, 0.3, 0.52, 0.76, 0.98], CP = [0.06, 0.16, 0.3, 0.5, 0.74, 1.0], CI = [0.14, 0.3, 0.5, 0.74, 0.96];

// ---------------------------------------------------------------- a man of the six
// t: which (0 the tall one before, 1 the short one, 2 the old one, 3 any of the three on the far side); hip [x, height] in a man of plain height's pixels; lean, bow (his head); yaw; fN fF: a foot [x, lift, slope];
// hN hF: a hand [x, height, z] in true pixels, or null (it hangs); br: breath; down: he is on the floor (nothing is cut at his hem)
export const TYPES = [{ s: 1.14, beard: 0, k: 1 }, { s: 0.84, beard: 0, k: 1.1 }, { s: 1.03, beard: 1, k: 1 }, { s: 1.04, beard: 0, k: 1 }];
export const MAN = { w: 'man', t: 0, hip: [0, 29], lean: 6, bow: 14, yaw: 32, fN: [4, 0, 0], fF: [-4, 0, 0], hN: null, hF: null, br: 0, roll: 0, far: 0, hood: 0 };
export function solveMan(p) {
  const T = TYPES[p.t], s = T.s, o = [p.hip[0], -p.hip[1] * s, 0], pel = frameOf(o, p.yaw, p.lean * 0.4, [0, 0, 0], p.roll), che = frameOf(pel.at(0, 9 * s, 0), p.yaw, p.lean, [0, 0, 0], p.roll), nk = che.at(1.5, 13 * s, 0), head = frameOf(V.add(nk, che.at(3.2, 4.4 + 0 * s, 0), 1).map((v, i) => v - che.o[i]), p.yaw + 20 + (p.ht || 0), p.lean * 0.5 + p.bow, [0, 0, 0], p.roll);
  const leg = (f, z) => { const top = pel.at(0, -1, z), a = [f[0] * 1, -(3.6 + f[1]), z * 1.1 + (f[3] || 0)], q = ik3(top, a, 14.4 * s, 13.6 * s, [1, -0.1, 0.1]); return { top, knee: q.mid, ank: q.end, sl: f[2] || 0 }; };
  const arm = (h, z) => { const top = che.at(0.6, 10 * s, z), g = h ? [h[0], -h[1], h[2] ?? z] : [top[0] + 3, top[1] + 19 * s, top[2] + (z > 0 ? 2 : -2)], q = ik3(top, g, 10.4 * s, 10.8 * s, [-0.5, 0.9, z > 0 ? 0.5 : -0.5]); return { top, elb: q.mid, wr: q.end }; };
  return { p, T, s, pel, che, nk, head, lN: leg(p.fN, 4), lF: leg(p.fF, -4), aN: arm(p.hN, 8.4), aF: arm(p.hF, -8.4) };
}
export function man(p) {
  const S = solveMan(p), { s, pel, che, head, T } = S, G = [], dv = p.far ? -0.2 : 0, add = (name, solids, R, cuts, o = {}) => G.push({ name, solids, eps: 0.5, ao: 0.4, cast: 0.14, ...o, mat: o.mat || ((q, n, v) => ({ R, v: v + dv + (o.dv || 0), cuts })) });
  const cloth = (d = 0) => (q, n, v) => ({ R: CLOAK, v: v + dv + d, cuts: CC });
  // his feet, which are bone by now, in what is left of his shoes
  for (const [l, f] of [[S.lF, 1], [S.lN, 0]]) { const F = frameOf(l.ank, p.yaw * 0.7, l.sl); add('shoe' + f, [ell(F.at(2, -1.2, 0), [4.9, 2.2, 2.6], F, 0), ell(F.at(-1.4, -0.4, 0), [2.6, 2.6, 2.4], F, 1)], SHOE, CO, { dv: f ? -0.08 : 0.1, keep: p.down ? undefined : (x, y) => y < 0 }); add('shin' + f, [cone(F.at(0, 1, 0), V.mix(l.ank, l.knee, 0.6), 1.5, 1.7, 0)], BONE, CB, { dv: f ? -0.16 : 0 }); }
  // the robe: narrow, girt with a rope, hanging off his knees in long folds
  const mid = V.mix(S.lN.ank, S.lF.ank), up = (p.t === 1 ? 3 : 5.4) + min(p.fN[1], p.fF[1]) * 0.9, tall = pel.o[1] - mid[1];
  const hem = V.add(V.mix(pel.o, mid, 0.9), [-0.8, 0, 0]), R = [cone(pel.at(0, 0), che.at(0, 8 * s), 5.6 * T.k, 6.2 * T.k, 0), cone(pel.at(0, 1), hem, 5.8 * T.k, 7.4 * T.k, 3)]; for (const l of [S.lN, S.lF]) R.push(cone(V.mix(l.top, pel.o, 0.5), l.knee, 5, 4.6, 5), cone(l.knee, V.add(V.mix(l.knee, l.ank, 0.88), [-1.6, 0, 0]), 4.6, 4.8, 5));
  const ax = pel.o; void tall; const gore = (q) => { const k = clamp((q[1] - ax[1]) / 26); return atan2(q[2] - lerp(ax[2], mid[2], k), q[0] - lerp(ax[0], hem[0], k)); };
  add('robe', R, CLOAK, CC, { selfSeam: 3, bump: (x, y, z) => { const t = clamp((y - ax[1]) / 20); return -1.2 * t * sin(gore([x, y, z]) * 6 + p.t) - 0.4 * t; }, keep: p.down ? undefined : (x, y) => y < -up + 1.5 * sin(x * 0.9 + p.t * 2) + 0.8 * sin(x * 2.3), mat: (q, n, v) => { const [f, u, r] = pel.inv(q); if (abs(u - 2) < 1.1) return { R: ROPE, v: v + dv + 0.06, cuts: CO }; const w = sin((u < 1 ? gore(q) : atan2(r, f)) * 6 + p.t), l = 0.34 + v * 0.44; return { R: CLOAK, v: l + dv + (w > 0.72 ? -0.26 : w < -0.5 ? 0.15 : 0), cuts: CC }; } });
  if (!p.far) add('ropend', [cone(pel.at(5, 1.6, 4), V.add(pel.at(5.6, 1.6, 4.6), [0, 10 * s, 0.6]), 0.9, 1.1, 0)], ROPE, CO, { dv: 0.1 });
  // an arm: the sleeve falls back off it, and it is bone from there
  const arm = (a, f) => { const w = V.mix(a.elb, a.wr, 0.45), d = V.unit(V.sub(a.wr, a.elb)); add('sleeve' + f, [cone(a.top, a.elb, 3.4, 3.5, 0), cone(a.elb, w, 3.4, 3.9, 2), cone(V.add(a.elb, [0, 1, 0]), V.add(w, [-0.6, 3.6, 0]), 2, 2.4, 3)], CLOAK, CC, { mat: cloth(f ? -0.12 : 0.05) }); add('fore' + f, [cone(w, a.wr, 1.4, 1.3, 0)], BONE, CB, { dv: f ? -0.12 : 0.04 }); const F = frameOf(a.wr, 0, 0); add('hand' + f, p.grip === 0 ? [cone(a.wr, V.add(a.wr, d, 4.6), 2, 1.3, 0)] : [ell(V.add(a.wr, d, 0.6), [2.5, 2.3, 2], F, 0), ell(V.add(a.wr, [2.1, -0.6, 0.6]), [1.5, 1.9, 1.6], F, 0)], BONE, CB, { dv: f ? -0.1 : 0.14 }); };
  arm(S.aF, 1);
  const cp = che.at(0, 10 * s, 0); add('cape', [ell(cp, [6.4, 5, 9.4], che, 0), cone(che.at(-0.6, 5 * s), cp, 7.2, 5.4, 4)], CLOAK, CC, { bump: (x, y, z) => -0.6 * sin(atan2(z - cp[2], x - cp[0]) * 8) * clamp((y - cp[1] + 2) / 5), keep: (x, y, z) => { const [f, u, r] = che.inv([x, y, z]); return u > 3.6 * s + 1.2 * sin(atan2(r, f) * 5); }, mat: cloth(0.06) });
  // his cowl, deep, with its long tail down behind; and in it what there is of his face
  const h = head, H0 = [ell(h.at(-0.8, 1.2, 0), [5.6, 6, 5.3], h, 0), ell(h.at(1.4, 3.2, 0), [4.8, 3.8, 4.4], h, 2), ell(h.at(-3.4, 4.6, 0), [3.6, 2.8, 3], h, 2), cone(h.at(-1.2, -3, 0), che.at(-0.6, 12 * s), 4.9, 5.4, 3)];
  add('hood', H0, CLOAK, CC, { holes: [ell(h.at(5.8, -1.8, 0), [5, 6.2, 4.4], h, 0)], mat: cloth(0.08), selfSeam: 2.2 });
  { const a = h.at(-5.4, 5, 0), b = V.add(V.add(a, che.F, -3), [0, 3, 0.6]); add('tail', [cone(a, b, 2.2, 1.7, 0), cone(b, V.add(b, [-1.4, 11 * s, 1]), 1.7, 1, 0.8)], CLOAK, CC, { mat: cloth(-0.02) }); }
  add('skull', [ell(h.at(1.4, 0.8, 0), [4.2, 4.2, 3.7], h, 0), cone(h.at(4.6, 1.2, 0), h.at(6.7, -1.5, 0), 1.1, 1.1, 0.4), cone(h.at(2.8, -3, 0), h.at(4.8, -4.7, 0), 2.3, 1.7, 0.8)], BONE, CB, { ao: 0.1, cast: 0, noShadow: true, mat: (q, n, v) => { const [f, u, r] = h.inv(q); if (u > 2.8) return { R: NIGHT, v, i: 0, fix: 1 }; if (abs(u - 0.7) < 1.1 && abs(r) > 0.7 && abs(r) < 3.2 && f > 1.4 && f < 5.6) return { R: NIGHT, v, i: 0, fix: 1 }; if (abs(u + 3.5) < 0.5 && f > 3.4) return { R: NIGHT, v, i: 0, fix: 1 }; return { R: BONE, v: v + dv, i: (u > 1.7 ? 4 : f > 5 ? 6 : n[0] > 0.2 ? 6 : 5) - (p.far ? 2 : 0), fix: 1 }; } });
  if (T.beard) add('beard', [cone(h.at(4, -4.6, 0), V.add(h.at(4.4, -5, 0.6), [0.6, 6, 0.6]), 2.4, 2, 0), cone(V.add(h.at(4.4, -5, 0.6), [0.6, 6, 0.6]), V.add(h.at(4.4, -5, 0.6), [-0.8, 13, 0.8]), 2, 0.7, 1)].map((c) => (S.aN.wr[1] < S.che.at(0, 8, 0)[1] ? { ...c, c: V.add(c.c, [0, 0, 11]), a: c.a && V.add(c.a, [0, 0, 11]) } : c)), AR.ray, CG, { dv: 0.02 });
  arm(S.aN, 0);
  return { S, G };
}

// ---------------------------------------------------------------- the bier
// tilt: its fore end down; h: how high its poles are; lid: how far the head of the lid is up, degrees; pall: 1 it is on; sway: how far the pall's hem hangs from plumb, + forward; crown: 1; open: 1 the lid is off him; up: stood on end
export const BIER = { w: 'bier', tilt: 0, h: 44, lid: 0, pall: 1, sway: 0, crown: 1, open: 0, yaw: 13, x: 0, stubs: 1, crook: 1, arm: null, up: 0, at: 0 };
export const LONG = { a: -72, b: 72, w: 17, u0: 4, uf: 28, uh: 34, lh: 9 };   // (they have him the wrong way round: head first, which is never done. The head end is the taller)
const topAt = (f) => lerp(LONG.uf, LONG.uh, (f - LONG.a) / (LONG.b - LONG.a));
const slab = (c, [f0, f1], [u0, u1], [r0, r1], e = 0.4) => box(c.at((f0 + f1) / 2, (u0 + u1) / 2, (r0 + r1) / 2), [(f1 - f0) / 2, (u1 - u0) / 2, (r1 - r0) / 2], c, e, 0);
const half = (c, o, n) => { const F = V.unit(V.cross(n, abs(V.dot(n, c.N)) > 0.9 ? c.F : c.N)), N = V.cross(F, n); return box(V.add(o, n, 60), [160, 60, 160], { F, U: n, N }, 0.2, 0); };   // (all that lies beyond a plane)
const dirOf = (c, f, u, r) => V.unit(V.add(V.add(V.mul(c.F, f), c.U, u), c.N, r));
export const crownS = (c, f, u, k = 1) => { const O = [], n = 8, at = (a, r, h) => c.at(f + cos(a) * r * k, u + h * k, sin(a) * r * 0.86 * k); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI + 0.2, b = ((i + 1) / n) * 2 * PI + 0.2; O.push(cone(at(a, 8, 1.6), at(b, 8, 1.6), 2 * k, 2 * k, 0.4), cone(at(a, 8.4, 3), at(a, 9.8, i % 2 ? 9 : 13), 2 * k, 0.7, 0.8)); O.push(ell(at(a, 10, i % 2 ? 9.6 : 14), [1.5, 1.5, 1.5], c, 0)); } return O; };
export function bier(p) {
  const c = frameOf([p.x, -p.h, 0], p.yaw, p.tilt), G = [], L = LONG, mk = {}, add = (name, solids, R, cuts, o = {}) => G.push({ name, solids, eps: 0.5, ao: 0.4, cast: 0.16, ...o, mat: o.mat || ((q, n, v) => ({ R, v: v + (o.dv || 0), cuts })) });
  const oak = (row) => (q, n, v) => { const [f, u, r] = c.inv(q), s = V.dot(n, c.N) > 0.5; const g = s ? noise(f * 0.09, u * 0.9, 3) - 0.5 : noise(r * 0.5, u * 0.5, 4) - 0.5; return { R: OAK, v: v + g * 0.2 + (row || 0), cuts: CO }; };
  // the two poles it goes on, a ram's head at the end of each; the bed between them
  for (const s of [-1, 1]) { add('pole' + s, [cone(c.at(-90, 0, 18 * s), c.at(88, 0, 18 * s), 2.6, 2.6, 0)], OAK, CO, { dv: s > 0 ? 0.1 : -0.14 }); const z = 18 * s; mk['ram' + (s > 0 ? 'N' : 'F')] = c.at(89, 1, z); add('butt' + s, [ell(c.at(-91, 0, z), [3.4, 3.6, 3.4], c, 0)], BRASS, CB, { dv: s > 0 ? 0.05 : -0.16 }); }
  add('bed', [slab(c, [L.a - 4, L.b + 4], [1.4, 4.4], [-L.w - 1.6, L.w + 1.6])], OAK, CO, { dv: 0.02 });
  // the crook at the fore end of it, that the censer hangs from
  if (p.crook) { const A = c.at(78, 3, 6), Q = [A, c.at(79, 34, 6), c.at(81, 52, 6), c.at(87, 59, 6), c.at(94, 57, 6), c.at(97, 51, 6)], O = []; for (let i = 0; i < 5; i++) O.push(cone(Q[i], Q[i + 1], 1.7, i > 3 ? 1.2 : 1.7, 0.4)); O.push(ell(c.at(79, 24, 6), [2.8, 2.2, 2.8], c, 0)); add('crook', O, BRASS, CB, { dv: 0.1 }); mk.hook = Q[5]; }
  // the chest: oak, bound with iron, and round the side of it, cut in the wood and gilt, a row of small men weeping
  const lid = p.lid, wallCut = half(c, c.at(L.a, L.uf, 0), dirOf(c, -(L.uh - L.uf) / (L.b - L.a), 1, 0));
  const side = (q, n, v) => { const [f, u, r] = c.inv(q), s = V.dot(n, c.N) > 0.5, fr = V.dot(n, c.F) > 0.5, t = topAt(f); if (!s && !fr) return oak()(q, n, v); const x = s ? f - L.a : r + L.w, len = s ? L.b - L.a : 2 * L.w;
    if (u > t - 2.6) return { R: GOLD, v: v - 0.14 + (u < t - 1.6 ? -0.2 : 0.04), cuts: CG }; if (u < 7.4) return { R: OAK, v: v - 0.08 + (u > 6.4 ? -0.2 : 0), cuts: CO };
    for (const b of s ? [2, 48.4, 95, 141.6] : [1.6, 32.4]) if (abs(x - b) < 2.4) return { R: IRON, v: v + 0.1 + (abs(x - b) > 1.6 ? -0.16 : 0), cuts: CI, ...(abs(x - b) < 0.8 && ((u + 40) % 6) < 1.4 ? { i: 5, fix: 1 } : {}) };
    const P = 23.2, k = ((x - 2) % P + P) % P - P / 2, y = u - 8.6, hh = t - 13; if (len < 60 && abs(x - L.w) > 11) return oak()(q, n, v); const kk = len < 60 ? x - L.w : k, w = 6.4, arc = y < hh - 4 ? abs(kk) < w : hypot(kk, (y - hh + 4) * 0.9) < w;
    if (arc) { const m = abs(kk) < 2 + (y < hh * 0.55 ? 1.4 : 0) && y < hh * 0.6, hd = hypot(kk - 0.6, y - hh * 0.72) < 2.4; if (m || hd) return { R: GOLD, v, i: kk > 0.4 ? 3 : 2, fix: 1 }; return { R: OAK, v, i: 0, fix: 1 }; } if (y < hh + 1 && (y < hh - 4 ? abs(kk) < w + 1.1 : hypot(kk, (y - hh + 4) * 0.9) < w + 1.1)) return { R: GOLD, v, i: 1, fix: 1 };
    return oak(0.04)(q, n, v); };
  add('chest', [slab(c, [L.a, L.b], [L.u0, L.uh + 4], [-L.w, L.w], 1)], OAK, CO, { holes: [wallCut, ...(p.open ? [slab(c, [L.a + 3, L.b - 3], [8, 60], [-L.w + 3, L.w - 3])] : [])], mat: side });
  if (p.open) { mk.bed = c.at(0, 12, 0); lights(p, c, add, mk, 0); return { c, G, mk }; }
  // the lid: hipped, on its hinges at the foot of him, behind
  const X = L.b - L.a, l = frameOf(c.at(L.a, L.uf, 0), p.yaw, p.tilt - (L.uh - L.uf) / X / rad - lid);
  if (lid > 0.6) add('dark', [slab(c, [L.a + 8, L.b - 1.4], [L.uf - 6, L.uh + 1 + lid * 0.8], [-L.w + 1, L.w - 1.6])], NIGHT, [9, 9], { mat: () => ({ R: NIGHT, i: 0 }), noShadow: true });
  if (p.lidOn !== 0) lidS(l, add, X); mk.lidHead = l.at(X - 4, 4); mk.gap = c.at(L.b - 16, L.uh, L.w);
  if (p.pall) pallS(l, p, add, X);
  if (p.crown === 1) { const u = L.lh + 1; add('cushion', [box(l.at(X - 34, u + 1.6, 0), [11, 3.2, 10], l, 2.6, 0)], CUSH, CP, { dv: 0.06 }); for (const s of [-1, 1]) add('tass' + s, [ell(l.at(X - 34 + 11 * s, u + 1.4, 9), [1.6, 1.8, 1.6], l, 0)], GOLD, CG); mk.crown = l.at(X - 34, u + 5); }
  if (p.stubs) lights(p, l, add, mk, 1, X);
  if (p.arm) armS(p, c, l, add, mk);
  if (p.crown === 2) mk.crown = l.at(X - 20, L.lh + 5); if (p.crown === 3) mk.crown = l.at(X - 5, L.lh + 7); if (p.crown === 4) mk.crown = c.at(L.b + 3, 21); mk.top = c.at(L.b + 3, 21);
  return { c, l, G, mk };
}
// the lid by itself, in its own space: from f = 0 (the head) to X
export function lidS(l, add, X, o = {}) {
  const L = LONG, w = L.w + 2, h = L.lh, cutS = [half(l, l.at(0, 3, w), dirOf(l, 0, 9, h - 3)), half(l, l.at(0, 3, -w), dirOf(l, 0, 9, -(h - 3))), half(l, l.at(X + 2, 3, 0), dirOf(l, h - 3, 10, 0)), half(l, l.at(-2, 3, 0), dirOf(l, -(h - 3), 10, 0))];
  add('lid', [slab(l, [-2, X + 2], [0, h], [-w, w])], OAK, CO, { holes: cutS, mat: (q, n, v) => { const [f, u, r] = l.inv(q), a = abs(r), dn = V.dot(n, l.U);
    if (dn < -0.6 && u < 1.2) { for (const b of [14, 72, 130]) if (abs(f - b) < 4) return { R: OAK, v: v + 0.3 + (abs(f - b) > 3 ? -0.34 : abs(a - 9) < 1 && abs(f - b) < 1 ? -0.4 : 0), cuts: CO }; if (a > w - 2.4 || f < 1 || f > X - 1) return { R: GOLD, v: v + 0.1, cuts: CG }; const p5 = ((r + 60) % 6.6); return { R: OAK, v: v + 0.12 + (p5 < 0.9 ? -0.34 : 0) + (noise(f * 0.07, floor((r + 60) / 6.6) * 3.1, 5) - 0.5) * 0.4, cuts: CO }; }   // (the under side of it: bare boards, and three battens across, and nobody was meant to see them)
    if (u < 2.8) return { R: GOLD, v: v - 0.1 + (u < 1 ? -0.16 : 0), cuts: CG }; for (const b of [2, 48.4, 95, 141.6]) if (abs(f - b) < 2.6 && !(o.face && b < 50 && b > 40)) return { R: IRON, v: v + 0.06 + (abs(f - b) > 1.8 ? -0.14 : 0), cuts: CI };
    if (o.face) { if (a > 10.4 && a < 11.8 && f > 6 && f < X - 6) return { R: GOLD, v: v - 0.06, cuts: CG }; const d = FACE[floor((f - 20) / 1)]?.[floor(r + 8.5)]; if (d && d !== '.') return { R: GOLD, v, i: d === 'g' ? 3 : d === 'h' ? 4 : 1, fix: 1 }; if (f > 58 && f < 88 && a < 6.4) return a > 5.2 || f < 59.4 || f > 86.6 ? { R: GOLD, v, i: 2, fix: 1 } : { R: OAK, v, i: (f % 4 < 1.4 && a < 3.6 + (floor(f / 4) % 3)) ? 5 : 1, fix: 1 }; }
    return { R: OAK, v: v + (noise(f * 0.09, r * 0.8 + u, 5) - 0.5) * 0.22 + (o.face ? -0.12 : 0.02), cuts: CO }; } });
}
// what is on the face of it, gilt: his crown; and under that a plate with his name
const FACE = ['........g........', '.......ghg.......', '..g.....g.....g..', '.ghg...ggo...ghg.', '..g...gggo....g..', '.ggo..gggoo..ggo.', '.gggo.gggoo.gggo.', '..ggggggggoggoo..', '..gggggggggggoo..', '..ooooooooooooo..', '..gghgggghggggo..', '..ooooooooooooo..'];
// the pall over it: purple gone thin, a gold fringe in swags, a crown worked in the middle
const PF = [20, 122];
// the pall when it is stood on end: hung over its head like a cloak, down its back, round its near side, and out on the floor behind. a: how far up it is, degrees
function shawl(Q, l, a, X) {
  const M = 40, N = 40, D = [], LEN = 128, w = LONG.w + 2.4, h = LONG.lh + 1.4, K = []; for (let i = 0; i <= M; i++) { const s = i / M; K.push(s < 0.5 ? [h + 0.6 * sin(s * 40), -w + (w * 2 + 1) * (s / 0.5)] : [h - (s - 0.5) / 0.5 * 25, w + 1.6 + 1.1 * sin(s * 46)]); }
  for (let i = 0; i <= M; i++) { const [u, r] = K[i], s = i / M, col = [], g = max(0, s - 0.5) * 2, top = l.at(X + 1.5 - 3 * abs(s - 0.4), u, r), d = a <= 88 ? V.mul(l.F, -1) : [0, 1, 0]; let q = [...top]; for (let j = 0; j <= N; j++) { const t = j / N; col.push([q[0] - t * 5 * (1 - g) + g * t * 5 + sin(s * 30 + t * 2) * 1.4 * t, min(-0.6 - s * 1.2, q[1]), q[2] + sin(s * 26) * 1.2 * t]); const st = (LEN * (1 - 0.13 * g)) / N; if (q[1] < -1.2) q = V.add(q, d, st); else q = [q[0] - st, q[1], q[2]]; } D.push(col); }
  sheet(Q, 'shawl', D, (s, v) => { if (s.v > 0.965 || s.u > 0.955) return { R: GOLD, v: v - 0.06 + (floor((s.v > 0.965 ? s.u * 70 : s.v * 90)) % 2 ? -0.16 : 0.02), cuts: CG }; if (s.v < 0.02) return { R: GOLD, v, cuts: CG }; const k = sin(s.u * 44 + s.v * 1.4) + 0.5 * sin(s.u * 19 + 1); return { R: PALL, v: v + 0.02 + 0.13 * k, cuts: CP }; }, { W, H, OX, OY, ao: 0.3 });
}
function pallS(l, p, add, X) {
  const L = LONG, w = L.w + 2.6, h = L.lh + 1.2, wav = (f, u) => sin(f * 0.36 + u * 0.04) * 0.9 + sin(f * 0.17 + 1) * 0.6, hemAt = (f) => -15 - 3.4 * abs(sin((f - PF[0]) / (PF[1] - PF[0]) * PI * 4)), dy = (y) => clamp(y / 16);
  const top = (f, r, v) => (abs(f - PF[0]) < 2 || abs(f - PF[1]) < 2 ? { R: GOLD, v: v - 0.04, cuts: CG } : { R: PALL, v: v + 0.06 + wav(f, r) * 0.05, cuts: CP });
  add('pall', [slab(l, PF, [1, h], [-w, w]), slab(l, [PF[0] - 8, PF[1] + 8], [-22, 3.8], [w - 1, w + 1.4], 0.8)], PALL, CP, { holes: [half(l, l.at(0, 3.6, w + 0.6), dirOf(l, 0, 9, L.lh - 3)), half(l, l.at(0, 3.6, -w), dirOf(l, 0, 9, -(L.lh - 3)))], bump: (x, y, z) => { const [f, u, r] = l.inv([x, y, z]), t = dy(3 - u); if (u > 3 || r < w - 1.6) return 0.5 * wav(f, r); return -(1.5 * sin(f * 0.42 - t * p.sway * 0.4) + 0.7 * sin(f * 0.19 + 2)) * (0.25 + t); }, keep: (x, y, z) => { const [f, u, r] = l.inv([x, y, z]); if (u > 0.6 && r < w - 0.6) return f > PF[0] && f < PF[1]; const t = dy(3 - u), g = f - p.sway * t * t; return g > PF[0] && g < PF[1] && u > hemAt(g) + abs(p.sway) * 0.12 * t; }, mat: (q, n, v) => { const [f, u, r] = l.inv(q); if (u > 2.6 && u < 4.8 && r > w - 4 && f > PF[0] + 2 && f < PF[1] - 2) return { R: PALL, v: v + 0.26 + 0.1 * sin(f * 0.42), cuts: CP }; if (u >= 4.8 || r < w - 2) return top(f, r, v); const t = dy(3 - u), g = f - p.sway * t * t, e = u - hemAt(g); if (e < 3) return { R: GOLD, v: v - 0.06 + (((g % 2) + 2) % 2 < 0.8 ? -0.2 : 0.02), cuts: CG }; if (e < 4) return { R: PALL, v, i: 1 }; if (g < PF[0] + 2 || g > PF[1] - 2) return { R: GOLD, v: v - 0.1, cuts: CG };
    const d = DEV[floor(1.5 - u + 1)]?.[floor(g - 71 + 8)]; if (d === 'g') return { R: GOLD, v, i: 3, fix: 1 }; if (d === 'o') return { R: GOLD, v, i: 1, fix: 1 }; return { R: PALL, v: v + 0.03, cuts: CP }; } });
}
const DEV = ['................', '..g..g....g..g..'.slice(0, 16), '..gg.gg..gg.gg..', '..ggggggggggggo.', '..ggggggggggggo.', '...ooooooooooo..', '...gggggggggg...'];
// four lights at its corners, burnt down as far as they have come; the flames are drawn live, at `wick`
function lights(p, l, add, mk, on, X = LONG.b - LONG.a) { if (!on) return; const w = LONG.w - 3; mk.wick = []; for (const [f, r, h] of [[8, -w, 13], [X - 7, -w, 10], [8, w, 9], [X - 7, w, 14]].slice(0, p.lit ?? 4)) { add('cup' + f + r, [cone(l.at(f, 5, r), l.at(f, 8.6, r), 2, 3.2, 0)], BRASS, CB, { dv: r > 0 ? 0.08 : -0.08 }); add('wax' + f + r, [cone(l.at(f, 8, r), l.at(f, 8 + h, r), 2.2, 1.9, 0), cone(l.at(f + 1.6, 8 + h * 0.8, r + 1), l.at(f + 1.9, 8 + h * 0.3, r + 1.1), 0.9, 0.7, 0.5)], WAX, CI, { dv: r > 0 ? 0.12 : -0.06 }); mk.wick.push(l.at(f, 9.4 + h, r)); } }

// ---------------------------------------------------------------- set by hand
const CROWN = ['...........y...........', '..........yhy..........', '...y.......g.......o...', '..yhy.....ggo.....ogo..', '...g......ggo......o...', 'y..go....gggoo....go..o', 'yg.ggo...gggoo...ggo.oo', '.gggggo.ggggooo.gggoooo', '.gghggggggggooogggooood', '..gggggggggggooogooood.', '..ddddddddddddddddddd..', '..gRrgyyBbgggggRrooood.', '..gRRggggBBggggoRRoood.', '...dddddddddddddddddd..'];
const CROWNC = { y: GOLD[4], h: GOLD[5], g: GOLD[3], o: GOLD[2], d: GOLD[0], R: PH.blood[2], r: PH.blood[4], B: EN.glass[2], b: EN.glass[4] };
const RAM = ['...hhhh.......', '..hHHHHh......', '.hHh..hHh.bb..', '.hH.hhh.HbbbB.', '.hH.hHh.HbkbbB', '..hHhhHhHbbbbbB', '...hHHHh.bbbbkB', '....hhh...bbbB.', '...........BB..'];
const RAMC = { h: GOLD[3], H: GOLD[1], b: BRASS[5], B: BRASS[3], k: INK };
export const stamp = (L, x, y, M, K, d = 0) => M.forEach((l, j) => [...l].forEach((c, i) => { if (c === '.') return; const X = round(x) + i, Y = round(y) + j; if (X >= 0 && Y >= 0 && X < L.w && Y < L.h) L.d[Y * L.w + X] = num(d ? K[c] === INK ? INK : dark(K[c]) : K[c]); }));
const dark = (c) => { for (const R of [GOLD, BRASS]) { const i = R.indexOf(c); if (i >= 0) return R[max(0, i - 2)]; } return c; };
const CUTC = num(FK.skinP[1]);
export const cutHand = (L, Q, C) => { for (const c of C) for (let i = 0; i + 1 < c.length; i++) { const [a, b] = [c[i], c[i + 1]], n = max(1, Math.ceil(hypot(b[0] - a[0], b[1] - a[1]))); for (let j = 0; j <= n; j++) { const t = j / n, x = floor(lerp(a[0], b[0], t)) + OX, y = floor(lerp(a[1], b[1], t)) + OY, k = y * W + x; if (x > 0 && y > 0 && x < W && y < H && Q.g[k] && Q.z[k] < lerp(a[2], b[2], t) + 4.6 && L.d[k]) L.d[k] = CUTC; } } };
export const crownAt = (L, x, y) => stamp(L, x + OX - 11, y + OY - 13, CROWN, CROWNC);

// ---------------------------------------------------------------- painted
const STEP = () => stepUp([CLOAK, BONE, OAK, GOLD, PALL, IRON, BRASS, CUSH, WAX]);
export const finish = (G, o = {}) => { const Q = new Pic().cast(G); if (o.sheets) o.sheets(Q); Q.shade().tidy(2).seams(o.seam ?? 1.6); const L = new Img(W, H); if (o.before) o.before(L, Q); Q.bake(L); if (!o.dim) rim(L, STEP()); if (o.hand) o.hand(L, Q); if (o.cut !== undefined) for (let k = (OY + o.cut) * W; k < L.d.length; k++) L.d[k] = 0; settle(L, o.keep); L.outline(OUTLINE); if (o.cut !== undefined) for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0; for (const [pts, w, T] of o.smear || []) sweep(L, pts, w, T || TRAIL); return { L, Q }; };
// the way a thing came: thin at its beginning, w at its head, hard tones, only where the picture is empty; pts [x, height]
const TRAIL = [GOLD[2], GOLD[3], GOLD[4], GOLD[5]];
function sweep(L, P, w, T) { const n = P.length - 1, D = new Map(), m = 200, g = (j) => P[clamp(j, 0, n)]; for (let i = 0; i <= m; i++) { const t = i / m, k = min(n - 1, floor(t * n)), u = t * n - k, [a, b, c, d] = [g(k - 1), g(k), g(k + 1), g(k + 2)], q = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u), x = q(0), y = -q(1), R = w / 2 * t ** 0.8 * min(1, (1 - t) * 10 + 0.5); for (let b2 = -4; b2 <= 4; b2++) for (let a2 = -4; a2 <= 4; a2++) if (hypot(a2, b2) <= max(0.5, R)) D.set((floor(y + OY) + b2) * W + floor(x + OX) + a2, t > 0.74 ? 3 : t > 0.48 ? 2 : t > 0.2 ? 1 : 0); } for (const [k, i] of D) if (k >= 0 && k < OY * W && !L.d[k]) L.d[k] = num(T[i]); }
const at2 = (q) => [round(q[0]), round(q[1])];
let armS = () => {};
export const useArm = (f) => { armS = f; };
export function paint(p) {
  if (p.w === 'man') { const { G, S } = man(p), { L } = finish(G, { cut: 0, dim: p.far }); return { layers: { body: L }, at: { head: at2(S.head.o), hand: at2(S.aN.wr), sh: at2(S.che.at(0, 12 * S.s)) } }; }
  if (p.w === 'bier') { const { G, mk, l } = bier(p), { L } = finish(G, { seam: 1.4, smear: p.smear, sheets: p.up ? (Q) => shawl(Q, l, p.up, LONG.b - LONG.a) : undefined, before: (L) => stamp(L, mk.ramF[0] + OX - 8, mk.ramF[1] + OY - 5, RAM, RAMC, 1), hand: (L, Q) => { stamp(L, mk.ramN[0] + OX - 8, mk.ramN[1] + OY - 5, RAM, RAMC); if (mk.cuts) cutHand(L, Q, mk.cuts); if (mk.crown) crownAt(L, ...mk.crown); } }), at = {}; for (const [k, q] of Object.entries(mk)) if (k === 'wick') q.forEach((w, i) => { at['wick' + i] = at2(w); }); else if (k !== 'cuts') at[k] = at2(q); return { layers: { body: L }, at }; }
}
void min; void hash; void PH;
