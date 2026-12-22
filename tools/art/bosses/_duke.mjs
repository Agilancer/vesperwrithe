// The Chain Duke, made again: the figure (tools/art/bosses/chainmarket.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the lord of the Chainmarket, who takes the castle's tithe out of every trade in Phobos, link by link. A
// gaunt old giant, seven heads tall and a little stooped by what he wears: black iron like a strong-room door, the
// tithe-chains crossed on his breast under a gold padlock, an iron coronet of V points, a mantle of blood-red velvet
// with a wolf at its collar. A collector of debts, not a knight: his face is bare, his keys hang at his belt, and what
// he fights with is the chain itself, wound round his arm (the length that flies is drawn by the game from his fist).
//
// HOW HE IS MADE: a skeleton in three dimensions with solid masses on it (_solid.mjs), lit once by the house lamp, each
// pixel one step of one master ramp; then links, lock, keys, eyes and engraving set on him at places fixed to the body.
// The mantle and its fur are a layer of their own (what differs with them on), so that he can tear them off.
//
// Space: x right, y down, z toward the eye, feet on y = 0, facing +x. A part's own space is [f, u, r]: forward, up, and
// out to his near side.
import { Img, C, clamp, lerp, hash, grid } from '../px.mjs';
import { Frame, LIGHT, OUTLINE, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';

const { ENV, HERO, PHOBOS, ZOMBIE, PHOBOS_B2 } = PAL;
export const W = 440, H = 330, OX = 200, OY = 306;
const Pic = stage(W, H, OX, OY), INK0 = OUTLINE;

// ---------------------------------------------------------------- the ramps, all master ramps
export const IRON = [...ENV.iron, HERO.steel[3]], RED = PHOBOS.blood, GOLD = ENV.gold, SKIN = ZOMBIE.fleshB, FUR = PHOBOS_B2.fur;
const HAIR = ZOMBIE.helm.slice(0, 5), BEARD = ZOMBIE.helm.slice(1), FL = ENV.flame, HIDE = PHOBOS.leather, CLOTH = PHOBOS.black;
export const CUT_IRON = [0.15, 0.36, 0.57, 0.76, 0.89, 0.975], CUT_RED = [0.16, 0.36, 0.6, 0.83, 0.97], CUT_SKIN = [0.12, 0.3, 0.52, 0.76], CUT_FUR = [0.12, 0.3, 0.5, 0.68, 0.84, 0.95], CUT_HAIR = [0.16, 0.38, 0.62, 0.84];

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw: how far he is turned to the eye; lean: hips to breast forward; bend: the breast over the hips;
// twist: the shoulders turned to the eye over the hips; hy, hd, hr: the head's turn, nod and tilt; jaw; feet [x, lift,
// toe droop]; hands [x, height, z] of the wrist, eN / eF which way the elbow goes; cN / cF how far the fingers are shut;
// mant [hem back, hem lift]
export const BASE = { hip: [0, 104], yaw: 34, lean: 2, bend: 9, twist: 6, hy: -14, hd: 2, hr: 0, jaw: 0, fN: [-20, 0, 0], fF: [19, 0, 0], hN: [-37, 80, 36], hF: [38, 88, -16], eN: [-1, 0.2, 0.5], eF: [-0.6, 0.4, -1], cN: 1, cF: 0.55, bN: 0, bF: 0, mant: [0, 0], breath: 0 };
export const P = (o) => ({ ...BASE, ...o });
const UP = 42, FO = 38, TH = 50.5, SH = 47.5, ANK = 10, HS = 1.16;   // HS: the head's own build

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean), ch = frameOf(pel.at(-1, 19, 0), p.yaw + p.twist, p.lean + p.bend);
  const hf = frameOf(ch.at(9, 57, 0), p.yaw + p.twist + p.hy, p.lean + p.bend * 0.6 + p.hd, [0, 0, 0], p.hr), hd = { ...hf, at: (f, u, r = 0) => hf.at(f * HS, u * HS, r * HS), inv: (q) => V.mul(hf.inv(q), 1 / HS) };
  const cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad), knee = [cy, -0.1, sy * 0.6];
  const leg = (r, f) => { const top = pel.at(0, -3, r), a = [f[0] - 3, -f[1] - ANK, r * cy * 1.15], k = ik3(top, a, TH, SH, knee); return { top, knee: k.mid, ank: k.end, toe: f[2] || 0 }; };
  const arm = (r, h, e, b) => { const top = ch.at(-1, 43 + (h[1] > 165 ? 4 : 0), r), k = ik3(top, [h[0], -h[1], h[2]], UP, FO, [e[0], -e[1], e[2]]), d = V.unit(V.sub(k.end, k.mid)); return { top, el: k.mid, wr: k.end, d, b }; };
  return { p, pel, ch, hd, lN: leg(9.5, p.fN), lF: leg(-9.5, p.fF), aN: arm(29, p.hN, p.eN, p.bN), aF: arm(-29, p.hF, p.eF, p.bF) };
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]);
// black iron: dull in the flat, one hard glint where it turns to the lamp
export const iron = (o = {}) => (q, n, v) => { const s = Math.max(0, V.dot(n, HV)) ** 34, m = o.line ? o.line(q, n) : 0; return { R: IRON, v: v * 0.92 + s * (o.sp ?? 0.2) + (o.dv || 0), cuts: CUT_IRON, d: m || 0, fix: !!m }; };
export const plain = (R, cuts, dv = 0) => (q, n, v) => ({ R, v: v + dv, cuts });
const along = (a, b, q) => { const d = V.sub(b, a); return V.dot(V.sub(q, a), d) / V.dot(d, d); };

// ---------------------------------------------------------------- the masses
function legGroups(S, l, far, add) {
  const k = far ? 0.95 : 1, dv = far ? -0.09 : 0, nm = far ? 'F' : 'N', dn = V.unit(V.sub(l.ank, l.knee)), up = V.unit(V.sub(l.top, l.knee)), fw = V.unit([S.pel.F[0], 0, S.pel.F[2]]);
  // the thigh in its cuisse, the greave with the calf behind the bone; the lames are cut across both
  const lame = (a, b, at) => (q) => { const t = along(a, b, q); for (const c of at) { const e = (t - c) * V.len(V.sub(b, a)); if (e > -0.7 && e < 0.7) return -2; if (e >= 0.7 && e < 1.8) return 1; } return 0; };
  add('thigh' + nm, [cone(l.top, V.add(l.knee, up, 6), 11.5 * k, 7.6 * k, 0)], iron({ dv, line: lame(l.top, l.knee, [0.55, 0.72]) }));
  add('shin' + nm, [cone(V.add(l.knee, dn, 5), V.add(l.ank, dn, -2), 7 * k, 4.8 * k, 0), cone(V.add(V.add(l.knee, dn, 9), fw, -3), V.add(V.add(l.knee, dn, 24), fw, -1.5), 5.6 * k, 3.6 * k, 4), cone(V.add(V.add(l.knee, dn, 6), fw, 4.4), V.add(V.add(l.ank, dn, -4), fw, 2.6), 2.2, 1.6, 2)], (q, n, v) => { const t = along(l.knee, l.ank, q), m = lame(l.knee, l.ank, [0.88])(q); return iron({ dv: dv + 0.07, line: () => m || (t > 0.2 && t < 0.86 && Math.abs(V.dot(V.sub(q, V.mix(l.knee, l.ank, t)), S.pel.N) - 1.2) < 0.7 ? 1 : 0) })(q, n, v); });
  // the poleyn: a cop over the knee, drawn out to a point, and its wing
  const kf = frameOf(l.knee, S.p.yaw, Math.atan2(dn[0], dn[1]) / rad * 0.5);
  add('knee' + nm, [ell(kf.at(1.5, 0, 0), [8.4 * k, 8.2 * k, 8 * k], kf, 0), cone(kf.at(6, 0.5, 0), kf.at(12, 2.4, 0), 4.4, 1, 3), ell(kf.at(-1, 0, 6.5), [6.4, 7.4, 2.4], kf, 1.5)], iron({ dv: dv + 0.03 }));
  // the sabaton: heel, instep, a long toe in lames, turned with the foot
  const a = -l.toe * rad, ft = (f, u) => { const F = [S.pel.F[0], 0, S.pel.F[2]], c = Math.cos(a), s = Math.sin(a), g = f * c - u * s, h = f * s + u * c; return V.add([l.ank[0] + F[0] * g, l.ank[1] - h, l.ank[2] + F[2] * g], [0, 0, 0]); };
  add('foot' + nm, [cone(l.ank, ft(-1, -4), 6 * k, 6 * k, 3), cone(ft(-6, -5.4), ft(7, -5.2), 4.4, 4.6, 3), cone(ft(3, -3), ft(15, -6.6), 5, 3.2, 3), cone(ft(14, -6.8), ft(24, -8.4), 3.1, 1.3, 2)], iron({ dv: dv + 0.02, line: (q) => { const f = V.dot(V.sub(q, l.ank), fw); for (const c of [6, 11, 16]) if (Math.abs(f - c) < 0.6) return -1; return 0; } }), { keep: (x, y) => y < 0.2 + Math.max(0, 0) });
}
// a hand in an iron glove: the wrist w, the way it points D, the way the palm looks N; c: how far the fingers are shut
function handGroup(w, D, N, c, far, add) {
  const X = V.unit(V.cross(D, N)), at = (d, s, n) => V.add(V.add(V.add(w, D, d), X, s), N, n), k = far ? 0.94 : 1, dv = far ? -0.03 : 0.16, O = [];
  const fr = { F: D, U: X, N };
  O.push(box(at(6, 0, 0), [6 * k, 5.6 * k, 3 * k], fr, 2, 2));
  for (let i = 0; i < 4; i++) { const s = (i - 1.5) * 3 * k, L = [6.2, 7, 6.6, 5.2][i] * k, a1 = (12 + 76 * c) * rad, a2 = (22 + 165 * c) * rad, b = at(11, s, 0.4), d1 = V.add(V.mul(D, Math.cos(a1)), N, Math.sin(a1)), d2 = V.add(V.mul(D, Math.cos(a2)), N, Math.sin(a2)), m = V.add(b, d1, L), e = V.add(m, d2, L * 0.86); O.push(cone(b, m, 2.1 * k, 1.9 * k, 0)); O.push(cone(m, e, 1.9 * k, 1.4 * k, 0)); }
  { const b = at(3.5, -5, 1.4), m = V.add(V.add(b, D, 4.6), N, 3.4 + c * 1.6), e = V.add(V.add(m, D, 3.6 - c), X, 2.2 + c * 3.4); O.push(cone(b, m, 2.6 * k, 2.2 * k, 0)); O.push(cone(m, V.add(e, N, 0.8), 2.1 * k, 1.5 * k, 0)); }
  const m = iron({ dv }); add('hand' + (far ? 'F' : 'N'), O, (q, n, v) => { const r = m(q, n, v); r.v = Math.min(r.v, 0.85); return r; }, { eps: 0.45, selfSeam: 1.1, ao: 0.62 });
}
function armGroups(S, a, far, add, c, palm) {
  const G3 = (nm2, name, at) => { const g = S.G.find((q) => q.name === name + nm2), m = g.mat; g.mat = (q, n, v) => (at(q) ? { R: GOLD, v: v - (far ? 0.14 : 0.04), cuts: [0.18, 0.4, 0.64, 0.86, 1.1], fix: 1 } : m(q, n, v)); };
  const k = far ? 0.95 : 1, dv = far ? -0.09 : 0, nm = far ? 'F' : 'N', d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, s = far ? -1 : 1;
  const ring = (o, d, at) => (q) => { const t = V.dot(V.sub(q, o), d); for (const c2 of at) { if (t > c2 - 0.7 && t < c2 + 0.6) return -2; if (t >= c2 + 0.6 && t < c2 + 1.8) return 1; } return 0; };
  add('upper' + nm, [cone(a.top, a.el, 8.6 * k, 6.4 * k, 0)], iron({ dv, line: ring(a.top, d1, [22, 29]) }));
  // the vambrace, swelling to the cuff that flares over the wrist
  add('fore' + nm, [cone(V.add(a.el, d2, 5), V.add(a.wr, d2, -10), 6.2 * k, 5.6 * k, 0), cone(V.add(a.el, d2, 9), V.add(a.el, d2, 18), 6.8 * k, 5.8 * k, 3)], iron({ dv, line: ring(a.el, d2, [9]) }));
  add('cuff' + nm, [cone(V.add(a.wr, d2, -13), V.add(a.wr, d2, 0), 8.2 * k, 5.4 * k, 0)], iron({ dv: dv + 0.02, line: ring(a.wr, d2, [-10]) }), { keep: (x, y, z) => { const t = V.dot(V.sub([x, y, z], a.wr), d2); return t > -14 && t < 2; } }); G3(nm, 'cuff', (q) => { const t = V.dot(V.sub(q, a.wr), d2); return t < -12.4; });
  // the couter: a cop with a beak behind it
  const back = V.unit(V.sub(V.mul(d1, 1), d2)), ef = { F: back, U: V.unit(V.add(d1, d2)), N: V.unit(V.cross(back, V.unit(V.add(d1, d2)))) }, bk = V.len(V.sub(d1, d2)) < 0.12 ? V.mul(S.ch.F, -1) : back;
  add('elbow' + nm, [ell(a.el, [7.6 * k, 8 * k, 7.6 * k], ef, 0), cone(V.add(a.el, bk, 4), V.add(a.el, bk, 11.5), 4.2, 0.9, 2)], iron({ dv: dv + 0.03 }));
  // the pauldron: three lames lapping down off the shoulder, the topmost turned up at its edge
  // (it goes half the way with the arm, so that a raised arm lifts it; each lame is a whole dome under the one above it)
  const ch = S.ch, up = V.unit(V.add(V.mul(ch.U, 0.9), d1, -0.75)), sn = V.unit(V.cross(ch.F, up)), sfr = { F: V.unit(V.cross(up, sn)), U: up, N: sn }, sf = { ...sfr, at: (f, u, r) => V.add(V.add(V.add(a.top, sfr.F, f), up, u), sn, r), inv: (q) => { const d = V.sub(q, a.top); return [V.dot(d, sfr.F), V.dot(d, up), V.dot(d, sn)]; } }, lf = { F: V.unit(V.cross(d1, sn)), U: V.mul(d1, -1), N: V.unit(V.cross(V.unit(V.cross(d1, sn)), V.mul(d1, -1))) };
  const cop = (name, t0, r, end, dv2, x = {}) => add(name + nm, [ell(V.add(a.top, d1, t0), r, lf, 0)], iron({ dv: dv + dv2, line: (q) => { const t = V.dot(V.sub(q, a.top), d1); return t > end - 1.2 ? -2 : t > end - 2.8 ? 1 : 0; } }), { keep: (X, Y, Z) => V.dot(V.sub([X, Y, Z], a.top), d1) < end, ...x });
  add('pauld' + nm, [ell(sf.at(0, 2.4, 0), [12.6, 10.6, 11.8], sfr, 0)], iron({ dv: dv + 0.02, line: (q) => { const [f, u] = sf.inv(q), e = u + 0.02 * f * f; return Math.abs(e + 2.6) < 0.7 ? -2 : e > -2 && e < -0.6 ? 1 : 0; } }), { keep: (X, Y, Z) => sf.inv([X, Y, Z])[1] > -4.2 });
  cop('pauld2', 5, [10.9, 10.6, 10.5], 11.8, -0.01); cop('pauld3', 10.5, [9.7, 10, 9.3], 17.8, -0.03); G3(nm, 'pauld3', (q) => V.dot(V.sub(q, a.top), d1) > 16.4);
  // the hand, in line with the forearm but for its own bend
  const N0 = V.unit(palm), D = V.unit(V.add(V.mul(d2, Math.cos(a.b * rad)), N0, Math.sin(a.b * rad))), N = V.unit(V.add(N0, D, -V.dot(N0, D))); a.D = D; a.N = N; a.grip = V.add(V.add(a.wr, D, 11), N, 4);
  handGroup(a.wr, D, N, c, far, add);
}
function trunk(S, add) {
  const { ch, pel } = S, b = S.p.breath, c = (f, u, r) => ch.at(f, u, r);
  // the cuirass: a high narrow breast with a keel down it, drawn in hard at the waist; flutes run up from the keel
  const flute = (q) => { const [f, u, r] = ch.inv(q); if (f < 2) return 0; if (Math.abs(r) < 0.8 && u > -2 && u < 42) return 1; if (r > 0.8 && r < 2 && u < 42) return -1; for (const s of [6, 11.5, 17]) { const w = s * (0.52 + clamp(u / 44) * 0.62), e = Math.abs(r) - w; if (u > 0 && u < 36 && Math.abs(e) < 0.55) return -1; if (u > 0 && u < 36 && e > 0.55 && e < 1.5) return 1; } return 0; };
  const plate = iron({ line: flute, sp: 0.32 }), backL = (q) => { const [f, u, r] = ch.inv(q); void f; return Math.abs(r) < 0.9 && u > 4 && u < 46 ? 1 : [12, 21, 30].some((h) => Math.abs(u - h - Math.abs(r) * 0.25) < 0.6) ? -2 : [12, 21, 30].some((h) => Math.abs(u - h - 1.4 - Math.abs(r) * 0.25) < 0.7) ? 1 : 0; }, spine = iron({ line: backL, dv: 0.15 });
  add('breast', [ell(c(1, 30, 0), [15 + b, 21, 23.5 + b], ch, 0), ell(c(5, 27, 0), [13 + b, 16, 15], ch, 6), cone(c(0, 14, 0), c(0, 0, 0), 14, 13.5, 8), cone(c(15, 34, 0), c(13, 4, 0), 2.6, 1.8, 5)], (q, n, v) => (ch.inv(q)[0] < -2 ? spine : plate)(q, n, v), { keep: (x, y, z) => ch.inv([x, y, z])[1] > -3 });
  // the gorget, a stand of three rings round the neck
  add('gorget', [cone(c(3, 45, 0), c(6, 57, 0), 13.5, 8.8, 0)], iron({ line: (q) => { const u = ch.inv(q)[1]; return Math.abs(u - 49.5) < 0.6 || Math.abs(u - 53.5) < 0.6 ? -2 : 0; } }), { keep: (x, y, z) => { const u = ch.inv([x, y, z])[1]; return u > 41 && u < 58.5; } });
  // the belt, and the fauld in three lames under it
  add('belt', [ell(pel.at(0, 13.5, 0), [15.5, 8, 17], pel, 0)], (q, n, v) => { const u = pel.inv(q)[1]; return { R: u > 15.4 || u < 11 ? GOLD : HIDE, v: v + (u > 15.4 || u < 11 ? -0.08 : 0.04), cuts: [0.18, 0.4, 0.62, 0.82, 0.95], fix: 1 }; }, { keep: (x, y, z) => { const u = pel.inv([x, y, z])[1]; return u > 9.6 && u < 16.8; } });
  for (let i = 0; i < 3; i++) add('fauld' + i, [cone(pel.at(0, 9 - i * 5, 0), pel.at(0, 2 - i * 5, 0), 15.6 + i * 1.5, 18 + i * 1.5, 0)], (q, n, v) => { const u = pel.inv(q)[1] - (3.6 - i * 5), low = S.p.lean > 20; return i === 2 && u < 1.3 && !low ? { R: GOLD, v: v - 0.06, cuts: [0.2, 0.44, 0.7, 0.95, 1.2], fix: 1 } : iron({ dv: low ? 0.1 : -0.16, line: () => (u < 1 ? -1 : low && u > 3.6 ? 1 : 0) })(q, n, v); }, { keep: (x, y, z) => { const u = pel.inv([x, y, z])[1]; return u > 3.6 - i * 5 && u < 11 - i * 5; } });
}
// the skirt of mail, to the knee, in folds that follow the thighs
function skirt(S, add) {
  const { pel, lN, lF } = S, O = [], N = 9;
  for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2 + 0.35, cf = Math.cos(a), sr = Math.sin(a), w = (sr + 1) / 2;
    const top = pel.at(cf * 10.5, -4, sr * 12.5), kn = V.mix(lF.knee, lN.knee, w), hipm = V.mix(lF.top, lN.top, w), dir = V.sub(kn, hipm);
    const bot = V.add(V.add(hipm, dir, 0.98), [pel.F[0] * cf * 11.5 + pel.N[0] * sr * 6.5, 0, pel.F[2] * cf * 11.5 + pel.N[2] * sr * 6.5]), d = V.sub(bot, top);
    const c = cone(top, V.add(bot, V.unit(d), 7), 5.4, 7.2, 7); c.from = top; c.way = d; c.way2 = V.dot(d, d); O.push(c); }
  // how far down the cloth a point is (1 the hem), between the two pleats it lies on; and how near the gap between them
  const down = (q) => { let a = 1e9, b = 1e9, A = null, B = null; for (const c of O) { const d = dist(c, q[0], q[1], q[2]); if (d < a) { b = a; B = A; a = d; A = c; } else if (d < b) { b = d; B = c; } } const t = (c) => V.dot(V.sub(q, c.from), c.way) / c.way2, wa = 1 / (Math.max(0, a) + 1.6), wb = 1 / (Math.max(0, b) + 1.6); return [(t(A) * wa + t(B) * wb) / (wa + wb), b - a, V.len(A.way)]; };
  add('skirt', O, (q, n, v) => { const x = Math.floor(q[0]), y = Math.floor(q[1]), k = (x + (y >> 1) * 2 + 400) % 4, row = y & 1, [t, gap, len] = down(q), e = (1 - t) * len, deep = clamp((t - 0.3) / 0.7) * (S.p.lean > 60 ? 0.35 : 1);
    if (e < 1.5) return { R: IRON, v, i: gap < 1.4 ? 2 : 4, fix: 1 }; if (e < 2.6) return { R: IRON, v, i: 1, fix: 1 };
    if (gap < deep * 2.6) return { R: IRON, v, i: gap < deep * 1.2 ? 0 : 1, fix: 1 };
    return { R: IRON, v: v - 0.05 + (gap > 5 ? 0.05 : 0), cuts: CUT_IRON, d: row ? (k < 2 ? -1 : 0) : k === 3 ? 1 : 0, fix: 1 }; }, { keep: (x, y, z) => down([x, y, z])[0] < 1, noShadow: true });
}
// the mantle: folds hung from a line round his shoulders, falling behind him to the calves; hem [back, lift]
const FOLDS = 13;
export function mantlePts(S) {
  const { ch, p } = S, out = [], [bk, lf] = p.mant, floor = -9 - lf, base = S.pel.o;
  for (let i = 0; i < FOLDS; i++) { const t = i / (FOLDS - 1), a = lerp(-108, 108, t) * rad, c = Math.cos(a), s = Math.sin(a), z = i & 1 ? 1 : 0;
    const top = ch.at(-c * 12 - 1, 47 - Math.abs(s) * 4, s * 25), sh = ch.at(-c * (17 + z * 2) - 1, 34 - Math.abs(s) * 4, s * (31 + z * 1.5));
    const hF = -c * (30 + z * 5) - 4 - bk, hR = s * (33 + z * 3), cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad);
    const hem = [base[0] + hF * cy - hR * sy, floor - (i % 3 === 1 ? 2.4 : 0) - Math.max(0, bk) * 0.26 * (0.7 + 0.3 * c) - (1 - c) * 5, hF * sy + hR * cy];
    const m1 = V.mix(sh, hem, 0.42), sag = bk * 0.16; out.push([top, sh, [m1[0] + sag, m1[1] + Math.abs(bk) * 0.03, m1[2]], hem]); }
  return out;
}
function mantle(S, add) {
  const F = mantlePts(S), O = [], tag = [];
  F.forEach((q, i) => { const z = i & 1; [[0, 1, 4.4, 5.2], [1, 2, 5.2, z ? 5.8 : 4.2], [2, 3, z ? 5.8 : 4.2, z ? 6.6 : 4]].forEach(([a, b, ra, rb]) => { const c = cone(q[a], q[b], ra, rb, 5.5); c.last = b === 3; c.hem = q[3]; O.push(c); tag.push(i); }); });
  add('mantle', O, (q, n, v) => { let b = 1e9, w = null; for (const c of O) { const d = dist(c, q[0], q[1], q[2]); if (d < b) { b = d; w = c; } } const e = w.last ? w.hem[1] + w.rb * 0.3 - q[1] : 99;
    if (e < 3.4) return { R: GOLD, v: v * 0.95 - 0.02, cuts: [0.2, 0.42, 0.68, 0.9, 1.2], fix: 1 }; if (e < 4.6) return { R: RED, v, i: 0, fix: 1 }; if (e < 6.4) return { R: GOLD, v: v * 0.9 - 0.1, cuts: [0.24, 0.5, 0.8, 1.2, 1.3], fix: 1 };
    return { R: RED, v: v * 1.04 - 0.02, cuts: CUT_RED }; }, { keep: (x, y, z) => { let b = 1e9, w = null; for (const c of O) if (c.last) { const d = dist(c, x, y, z); if (d < b) { b = d; w = c; } } return !w || y < w.hem[1] + w.rb * 0.3; }, ao: 0.62, cast: 0, soft: 1 });
}
// the wolf at his collar: a roll round the shoulders, and locks standing out of it like shingles
function collar(S, add) {
  const { ch } = S, O = [], ring = (a, r = 0, up = 0) => { const c = Math.cos(a), s = Math.sin(a), sh = Math.abs(s); return ch.at(-c * (15 + r) + 2, 50 + up - sh * sh * 4 + (c < 0 ? c * 7 : 0), s * (27 + r * 1.15)); };
  const A0 = -152 * rad, A1 = 152 * rad; for (let i = 0; i < 20; i++) O.push(cone(ring(lerp(A0, A1, i / 20)), ring(lerp(A0, A1, (i + 1) / 20)), 7.4, 7.4, 3));
  add('fur', O, plain(FUR, CUT_FUR, -0.12), { ao: 0.5 });
  for (const [row, r0, r1, u0, u1, n] of [[0, 4, 12, -3, -14, 26], [1, 4, 11, 1.5, -6, 24], [2, 1, 7, 5.5, 3, 22]]) { const L = []; for (let i = 0; i <= n; i++) { const j = hash(i, row, 7) - 0.5, a = lerp(A0, A1, (i + j * 0.5) / n), a2 = a + (hash(i, row, 3) - 0.35) * 0.22; L.push(cone(ring(a, r0, u0), ring(a2, r1 + j * 3, u1 + j * 4), 4, 0.6, 0)); } add('lock' + row, L, plain(FUR, CUT_FUR, 0.03 + row * 0.05), { eps: 0.5, selfSeam: 1.2, ao: 0.6 }); }
}
function head(S, add) {
  const h = S.hd, p = S.p, j = p.jaw, a = (f, u, r = 0) => h.at(f, u, r), jq = frameOf(a(0, 2, 0), S.p.yaw + S.p.twist + p.hy, p.lean + p.bend * 0.6 + p.hd + j, [0, 0, 0], p.hr), jf = { ...jq, at: (f, u, r = 0) => jq.at(f * HS, (u - 2) * HS, r * HS) }, J = jf.at;
  const E = (c, r, fr, k = 0) => ell(c, r.map((q) => q * HS), fr, k * HS), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS);
  add('neck', [K(a(-3, -12, 0), a(-1, 2, 0), 5.6, 5.6)], plain(SKIN, CUT_SKIN, -0.14));
  // a long skull, the brow overhanging, cheekbones over hollow cheeks, a nose with a hook in it, a long chin
  add('face', [E(a(-1.5, 12), [11, 11, 8.6], h), E(a(4.2, 4), [6, 9.4, 5.8], h, 4), K(a(8.8, 9.4, -4.2), a(8.8, 9.4, 4.2), 2.2, 2.2, 1.6), K(a(6.2, 4.2, 4.9), a(0.5, 5.4, 7.4), 2.2, 1.8, 1.4), K(a(6.2, 4.2, -4.9), a(0.5, 5.4, -7.4), 2.2, 1.8, 1.4),
    K(a(9.8, 9.6, 0), a(15.2, 3.6, 0), 1.2, 1.5, 1), K(a(15.2, 3.6, 0), a(14.6, -0.6, 0), 1.5, 0.9, 0.5), K(a(13.6, 2, 1.6), a(11.4, 2.6, 2), 1.2, 1, 0.6), E(a(9.6, 0, 0), [2.2, 1.6, 2.8], h, 1), E(a(-2.4, 5.4, 8.2), [2.2, 3.8, 1.5], h, 0.6)], plain(SKIN, CUT_SKIN, 0.06), { eps: 0.5, ao: 0.6, selfSeam: 3 });
  add('jaw', [K(J(0, 0, 5.2), J(8.6, -7, 1.8), 3.2, 2.7), K(J(0, 0, -5.2), J(8.6, -7, -1.8), 3.2, 2.7, 2), E(J(7.6, -3), [3.6, 3.4, 4], jq, 2), E(J(9.2, -7.4), [3, 2.7, 3], jq, 1.5)], plain(SKIN, CUT_SKIN, 0.03), { eps: 0.5 });
  // the hair, lank and thin, from under the coronet to the shoulders: each lock by itself. The beard in two long forks,
  // the moustache drooping into it, all of it whiter than the hair
  const lk = (Q, pts, w) => { for (let i = 0; i + 1 < pts.length; i++) Q.push(K(pts[i], pts[i + 1], w[i], w[i + 1], i ? 0.8 : 0)); };
  for (const row of [0, 1]) { const Q = []; for (let i = 0; i < 9; i++) { const t = (i + row * 0.5) / 8.5, an = lerp(66, 200, t) * rad, c = Math.cos(an), s = Math.sin(an), o = hash(i, 4 + row, 1) * 5, b = (hash(i, row, 8) - 0.5) * 2; lk(Q, [a(c * 8.6 - 2.4, 17, s * 7.8), a(c * 9.6 - 3.6 + b * 0.5, 7, s * (9 - row * 0.6)), a(c * 9.6 - 6 + b, -5 - o * 0.4, s * (10.4 - row)), a(c * 9 - 8.4 + b * 2, -15 - o + row * 5, s * (11 - row))], [1.9, 2.3, 2, 0.5]); } add('hair' + row, Q, (q, n, v) => { const [f, u, r] = h.inv(q), t = (Math.atan2(r, f + 2.4) * 5.2 + Math.sin(u * 0.16 + row) * 0.35 + 40) % 1; return { R: HAIR, v: v - (row ? 0.16 : 0.02), cuts: CUT_HAIR, d: t < 0.24 ? -1 : t > 0.52 && t < 0.7 ? 1 : 0, fix: 1 }; }, { eps: 0.4, selfSeam: 1 }); }
  const br = []; for (const s of [-1, 1]) { lk(br, [J(2, -2, s * 5.8), J(6, -8.4, s * 4.4), J(9, -16, s * 4), J(9.6 + s * 0.6, -27, s * 5.4)], [2, 2.9, 2.6, 0.5]); lk(br, [J(9, -8, s * 1.6), J(11, -15, s * 2.4), J(11.6 + s, -24, s * 4)], [2.4, 2.3, 0.5]); lk(br, [J(4, -6, s * 5.6), J(6, -13, s * 5.6), J(6, -20, s * 6.6)], [1.9, 1.9, 0.5]); }
  add('beard', br, plain(BEARD, CUT_HAIR, 0.02), { eps: 0.4, selfSeam: 1.1 });
  const mo = []; for (const s of [-1, 1]) lk(mo, [a(11.6, -0.4, s * 0.8), a(10, -1.6, s * 3.6), J(7, -7.4, s * 5.6)], [1.4, 1.5, 0.5]); add('tache', mo, plain(BEARD, CUT_HAIR, 0.12), { eps: 0.4 });
  // the coronet: a hoop of black iron with a gilt lip, and the V points standing round it, each a blade of plate
  const R0 = (an, o = 0, u = 0) => a(Math.cos(an) * (11.6 + o) - 1.6, 17.6 + Math.cos(an) * 1.4 + u, Math.sin(an) * (9.6 + o));
  const hoop = []; for (let i = 0; i < 16; i++) hoop.push(K(R0((i / 16) * Math.PI * 2), R0(((i + 1) / 16) * Math.PI * 2), 2.4, 2.4, 1));
  add('hoop', hoop, (q, n, v) => { const [f, u] = h.inv(q), e = u - 17.6 - (f + 1.6) * 0.12; return e < -0.9 ? { R: GOLD, v: v + 0.08, cuts: [0.14, 0.34, 0.56, 0.78, 0.94], fix: 1 } : { R: IRON, v: v - 0.02, cuts: CUT_IRON, fix: 1 }; }, { eps: 0.5 });
  for (const back of [1, 0]) for (let i = 0; i < 8; i++) { const an = ((i + 0.25) / 8) * Math.PI * 2, z = h.N[2] * Math.sin(an) * 9.6 + h.F[2] * Math.cos(an) * 11.6, bk = z < -1 ? 1 : 0; if (bk !== back) continue; const tall = i & 1 ? 11 : 17, b0 = R0(an, 0.4, 1), t = R0(an, 2.6, tall), l = R0(an - 0.3, 0.2, 1), r = R0(an + 0.3, 0.2, 1);
    add('point' + i, [K(l, t, 1.7, 0.45), K(r, t, 1.7, 0.45, 0.8), K(b0, t, 2, 0.5, 1)], (q, n, v) => { const u = h.inv(q)[1] - 18.6; return !bk && u > tall - 5.4 ? { R: GOLD, v: v + 0.18, cuts: [0.1, 0.26, 0.46, 0.68, 0.9], fix: 1 } : iron({ dv: bk ? -0.24 : 0.06 })(q, n, v); }, { eps: 0.4, selfSeam: 4 }); }
}

// ---------------------------------------------------------------- all of him
export function build(p, o = {}) {
  const S = solve(p), G = (S.G = []), add = (name, solids, mat, x = {}) => G.push({ name, solids, mat, ...x });
  legGroups(S, S.lF, true, add); legGroups(S, S.lN, false, add); trunk(S, add); skirt(S, add);
  const back = V.mul(S.ch.F, -1); void back;
  armGroups(S, S.aF, true, add, p.cF, p.pF || V.add(V.mul(S.ch.N, 1), S.ch.F, 0.2)); armGroups(S, S.aN, false, add, p.cN, p.pN || V.add(V.mul(S.ch.N, -1), S.ch.F, 0.55));
  head(S, add); const M = []; if (o.mantle !== false) { const ma = (name, solids, mat, x = {}) => M.push({ name, solids, mat, cape: 1, ...x }); mantle(S, ma); collar(S, ma); }
  return { S, G, M };
}

// ---------------------------------------------------------------- what is set on him by hand
const px = (L, x, y, c) => L.px(Math.round(x), Math.round(y), typeof c === 'number' ? c : C(c));
// one link: a ring seen flat, or on its edge
export function link(T, x, y, u, face, R, o = {}) {
  const n = [-u[1], u[0]], l = o.l ?? 5, r = o.r ?? 3.4;
  for (let j = Math.floor(y - l - 3); j <= y + l + 3; j++) for (let i = Math.floor(x - l - 3); i <= x + l + 3; i++) { const dx = i + 0.5 - x, dy = j + 0.5 - y, a = dx * u[0] + dy * u[1], b = dx * n[0] + dy * n[1];
    if (face) { const c = clamp(a, -(l - r), l - r), d = Math.hypot(a - c, b); if (d > r + 0.3 || d < r - 1.8) continue; const m = d || 1, v = (((a - c) * u[0] + b * n[0]) * LIGHT[0] + ((a - c) * u[1] + b * n[1]) * LIGHT[1]) / m; T.px(i, j, R[v > 0.3 ? 5 : v > -0.3 ? 4 : 2]); }
    else { const e = clamp(a, -(l - 0.8), l - 0.8); if (Math.hypot(a - e, b) > 1.5) continue; const v = b * (n[0] * LIGHT[0] + n[1] * LIGHT[1]); T.px(i, j, R[v > 0.4 ? 5 : v > -0.5 ? 3 : 2]); } }
}
const LINKS = [IRON[1], IRON[2], IRON[3], IRON[4], IRON[5], IRON[6]];
// a chain laid over him through points of his body: only what the eye sees of it, each link with its own ink line
export function chainOn(L, Q, pts, o = {}) {
  const P2 = pts.map((q) => [q[0] + OX, q[1] + OY, q[2]]), cum = [0]; for (let i = 0; i + 1 < P2.length; i++) cum.push(cum[i] + Math.hypot(P2[i + 1][0] - P2[i][0], P2[i + 1][1] - P2[i][1]));
  const len = cum[cum.length - 1], pitch = o.pitch ?? 6, n = Math.max(1, Math.round(len / pitch)), at = (d) => { let i = 0; while (i < P2.length - 2 && cum[i + 1] < d) i++; const t = clamp((d - cum[i]) / (cum[i + 1] - cum[i] || 1)); return V.mix(P2[i], P2[i + 1], t); };
  for (const f of [1, 0]) for (let i = 0; i < n; i++) { if ((i & 1) !== f) continue; const a = at((i / n) * len), b = at(((i + 1) / n) * len), m = V.mix(a, b), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; if (o.see !== false && !Q.seen([m[0] - OX, m[1] - OY, m[2]], o.slack ?? 5)) continue;
    const T = new Img(W, H); link(T, m[0], m[1], [(b[0] - a[0]) / d, (b[1] - a[1]) / d], !f, o.R || LINKS, { l: f ? 4 : 4.6, r: 3 }); const S = T.crop(0, 0, W, H); S.outline(INK0); for (let k = 0; k < S.d.length; k++) if (S.d[k] && L.d[k]) L.d[k] = S.d[k]; else if (T.d[k]) L.d[k] = T.d[k]; }
}
const GP = { '#': INK0, a: GOLD[1], b: GOLD[2], c: GOLD[3], d: GOLD[4], e: GOLD[5], k: IRON[0], i: IRON[3], j: IRON[4], l: IRON[5], m: IRON[6], n: IRON[2] };
const LOCK = grid(['....#####....', '...#lmmlj#...', '..#mj###ji#..', '..#l#...#i#..', '..#l#...#i#..', '.###########.', '#dedddccccbb#', '#edccccccbba#', '#dccc###cbba#', '#dcc#####bba#', '#dccc###cbba#', '#dcccc#ccbba#', '#cccc###cbaa#', '#ccccccbbbaa#', '.#bbbbbbaaa#.', '..#########..'], GP);
const KEYS = grid(['..#cb#..', '..#cb#..', '.#cddb#.', '#dc##cb#', '#c#..#b#', '#c#..#a#', '#cb##ba#', '.#cbba#.', '..#cb#..', '..#db#..', '..#db#..', '..#db#..', '..#db###', '..#dbcb#', '..#db###', '..#dbcb#', '..#cbca#', '...#####'], GP);
const SEAL = grid(['..#rs#...', '..#rs#...', '.#rrss#..', '#ttuutr#.', '#tuvvus#.', '#tuv.vrs#', '#suvvurs#', '#rssssrr#', '.#rrrrr#.', '..#s#r#..', '..#s#r#..', '..#r#r#..', '...#.#...'].map((q) => q.replace('.vrs', 'vvrs')), { '#': INK0, r: RED[2], s: RED[3], t: RED[4], u: RED[5], v: RED[1] });
function stamp(L, G2, q, o = [0, 0]) { const x0 = Math.round(q[0] + OX + o[0]), y0 = Math.round(q[1] + OY + o[1]); L.blit(G2, x0, y0); }
function marks(L, Q, S) {
  const { ch, pel, hd } = S, skin = (f0, u, r) => { let f = 26; for (; f > -10; f -= 0.5) { const q = ch.at(f, u, r), X = Math.floor(q[0] + OX), Y = Math.floor(q[1] + OY); void X; void Y; if (dist(S.br[0], ...q) < 0.4 || dist(S.br[1], ...q) < 0.4 || dist(S.br[2], ...q) < 0.4) return ch.at(f + 1.4, u, r); } return ch.at(f0, u, r); };
  // the tithe-chains crossed on his breast, and the padlock where they meet
  const run = (a, b, n = 8) => Array.from({ length: n + 1 }, (_, i) => skin(8, lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)));
  chainOn(L, Q, run([43, -17], [4, 14]), { slack: 10 }); chainOn(L, Q, run([43, 19], [4, -13]), { slack: 10 });
  const m = skin(8, 23, 0.5); if (Q.seen(m, 9)) stamp(L, LOCK, m, [-6, -9]);
  // the ring of keys at his belt
  const k = pel.at(14, 10, 8), z = pel.at(17, 10, -3); if (Q.seen(k, 14)) stamp(L, KEYS, k, [-4, -2]); if (Q.seen(z, 14)) stamp(L, SEAL, z, [-2, -1]);
  // the tithe-chain wound up his arm from the fist: three turns over the vambrace, and the end that goes into his hand
  const aN = S.aN, d = aN.d, e1 = V.unit(V.cross(d, [0, 0, 1])), e2 = V.unit(V.cross(d, e1)), coil = []; for (let i = 0; i <= 44; i++) { const t = i / 44, w = S.p.coil || 0, an = t * Math.PI * (7 + 4 * w) + 0.6, r = lerp(8.4, 9.2, t) + w * 1.6; coil.push(V.add(V.add(V.add(aN.el, d, lerp(9 - 3 * w, 27 + 8 * w, t)), e1, Math.cos(an) * r), e2, Math.sin(an) * r)); }
  chainOn(L, Q, coil, { slack: 2.6, pitch: 5.4 });
  // the face: the socket under the brow, the coal in it, the nostril, the mouth
  const e = (f, u, r) => hd.at(f, u, r), dot = (q, dx, dy, c) => { const X = Math.floor(q[0] + OX) + dx, Y = Math.floor(q[1] + OY) + dy, id = Q.has(X, Y) && Q.g[Y * W + X]; if (id && /face|jaw/.test(Q.groups[id].name)) L.px(X, Y, c); };
  const near = e(9.6, 6.8, 3.9), farE = e(10.4, 6.8, -3.4);
  // (four rows deep: the brow's shade, the coal in it, and the bruise under)
  for (let x = -3; x <= 2; x++) { dot(near, x, -2, SKIN[1]); dot(near, x, -1, SKIN[0]); dot(near, x, 0, SKIN[0]); if (x < 2) dot(near, x, 1, SKIN[0]); if (x > -3 && x < 1) dot(near, x, 2, SKIN[1]); }
  if (!S.p.shut) { dot(near, 0, 0, FL[3]); dot(near, 1, 0, FL[4]); dot(near, 0, -1, FL[1]); dot(near, -1, 0, FL[1]); }
  for (let x = -1; x <= 1; x++) { dot(farE, x, -1, SKIN[0]); dot(farE, x, 0, SKIN[0]); } if (!S.p.shut) { dot(farE, 0, 0, FL[3]); dot(farE, 1, 0, FL[2]); }
  // the cheek fallen in under the bone
  const ck = e(5.6, 0.4, 5.6); for (let y = -1; y <= 3; y++) for (let x = -2; x <= 1; x++) { if ((y === -1 && x > 0) || (y === 3 && x < 0) || (y > 1 && x === -2)) continue; dot(ck, x, y, SKIN[y < 1 && x < 1 ? 1 : 2]); }
  const mo = e(11, -2.4, 1.6); if (S.p.jaw < 6) for (let x = -3; x <= 1; x++) dot(mo, x, 0, SKIN[0]);
}
function settle(L, keep) { for (let t = 0; t < 4; t++) { const S = L.d.slice(); let n = 0; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x, c0 = S[k]; if (!c0 || (keep && keep.has(k))) continue; const cn = new Map(); let same = 0; for (let j = -1; j <= 1 && !same; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const c = S[k + j * W + i]; if (c === c0) { same = 1; break; } if (c) cn.set(c, (cn.get(c) || 0) + 1); } if (same) continue; let b = 0, m = 0; for (const [c, q] of cn) if (q > m) { m = q; b = c; } if (b && (((x + y + t) & 1) === 0 || t > 1)) { L.d[k] = b; n++; } } if (!n) break; } return L; }
// the moon along the top of him: iron, velvet and fur take one step more where nothing stands over them
const STEP = new Map(); for (const R of [IRON, RED, FUR, HAIR]) R.forEach((c, i) => STEP.set(typeof c === 'number' ? c : C(c), R[Math.min(R.length - 1, i + 1)]));
function rim(L) { const S = L.d.slice(); for (let y = 2; y < H; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (!S[k] || S[k - W] || S[k - 2 * W]) continue; const c = STEP.get(S[k]); if (c) L.d[k] = typeof c === 'number' ? c : C(c); } }

// the way a fist came: a crescent five px at its thickest, dying to nothing, three hard tones, only where he is not
function smear(L, pts) {
  const at = (t) => { const f = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i, a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)], q = (n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * u + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * u * u + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * u * u * u); return [q(0), q(1)]; };
  const T = new Img(W, H); for (let i = 0; i <= 500; i++) { const t = i / 500, [x, h] = at(t), r = 2.6 * t * Math.min(1, (1 - t) * 9 + 0.3), c = t > 0.72 ? IRON[6] : t > 0.4 ? IRON[5] : IRON[4]; if (r < 0.5) continue; for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) if (a * a + b * b <= r * r) T.px(Math.round(OX + x + a), Math.round(OY - h + b), c); }
  for (let k = 0; k < T.d.length; k++) if (T.d[k] && !L.d[k]) L.d[k] = T.d[k];
}
// the mantle hangs behind the arm that has the chain: whatever is under it, that arm is seen
function outside(M, B) { for (let k = 0; k < B.g.length; k++) { const id = B.g[k]; if (!id || M.g[k] === id || !/^(upper|elbow|fore|cuff|hand)N$/.test(B.groups[id].name) || M.groups[M.g[k]].name !== 'mantle') continue; for (const c of ['z', 'g', 'nx', 'ny', 'nz']) M[c][k] = B[c][k]; } }
// two px of light down the front of each greave, so that he stands off the iron behind him
const TOP = new Set([IRON[IRON.length - 2], IRON[IRON.length - 1]].map((c) => (typeof c === 'number' ? c : C(c))));
function shins(L, Q) { const S = L.d.slice(), hit = (k, n) => { let c = S[k]; for (let i = 0; i < n; i++) { const u = STEP.get(c); if (u && !TOP.has(c)) c = typeof u === 'number' ? u : C(u); } L.d[k] = c; }; for (let y = 1; y < H; y++) for (let x = 2; x < W - 1; x++) { const k = y * W + x; if (!S[k] || S[k + 1] || !Q.g[k] || !/^(shin|knee)/.test(Q.groups[Q.g[k]].name)) continue; hit(k, 2); if (S[k - 1]) hit(k - 1, 1); } }
// one picture of him: the body bare, and (with the mantle on) what differs
export function paint(p, o = {}) {
  const B = build(p, o), S = B.S; S.br = B.G.find((g) => g.name === 'breast').solids; const Q0 = new Pic().cast(B.G);
  const done = (Q, marksOn) => { Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); if (marksOn) marks(L, Q, S); rim(L); shins(L, Q); clipBelow(L, OY + 1); F.finish(); settle(L); return F; };
  const QM = B.M.length ? Q0.copy().cast(B.M) : null; if (QM) outside(QM, Q0); const body = done(Q0, true), full = QM ? done(QM, true) : null; let cape = null;
  if (full) { cape = new Img(W, H); for (let k = 0; k < full.img.d.length; k++) if (full.img.d[k] && full.img.d[k] !== body.img.d[k]) cape.d[k] = full.img.d[k]; }
  if (cape) { const seen = new Uint8Array(W * H), D = cape.d; for (let k = 0; k < D.length; k++) { if (!D[k] || seen[k]) continue; const c = [k]; seen[k] = 1; for (let i = 0; i < c.length; i++) for (const o2 of [1, -1, W, -W]) { const j = c[i] + o2; if (D[j] && !seen[j]) { seen[j] = 1; c.push(j); } } if (c.length < 18) for (const i of c) { D[i] = 0; full.img.d[i] = body.img.d[i]; } } }
  if (p.smear) for (const F of full ? [body, full] : [body]) smear(F.img, p.smear);
  return { S, body, full: full || body, cape, eye: S.hd.at(9.6, 6.8, 3.9) };
}
export const POSES = {
  idle: P({}),
  lash: P({ hip: [-9, 93], yaw: 34, lean: -7, bend: -9, twist: 16, hy: -26, hd: 10, fN: [-34, 0, 0], fF: [22, 0, 0], hN: [-66, 206, 6], eN: [-0.6, -0.5, 0.7], hF: [52, 132, -10], eF: [0.2, -0.8, -0.8], cF: 0.15, bF: 10, mant: [16, 0], pN: [1, 0.1, 0.4], pF: [0.3, 1, 0.4] }),
};
