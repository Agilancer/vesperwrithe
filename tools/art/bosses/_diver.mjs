// The Bell Diver: the figure (tools/art/bosses/procession_38.mjs bakes him). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: when the river took the lower town it took seven bells. The diver went down for them, one at a time, with a bell over his own head for the air that was in it, and three men at the
// top to haul. He had six of them up. For the seventh the rope was too short, by a fathom, and he untied it. There was something down there that had been ringing that bell for years, for
// company, and nobody had ever answered. The three men hauled up what had hold of the rope, and were pleased with the weight of it. They are at the windlass yet.
// It is wearing him because he was civil to it, and it goes on with the work that he showed it: it collects bells. It thinks that everything ought to have one on.
// At half his life the glass goes, and one sees who has been looking out of it.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs), every bell a turned sheet (_seer_cloth.mjs), arms of the other sort as chains of cones along a curve, the eyes set by hand.
// Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. A part's own space is [f, u, r]: ahead, up, out to his near side.
import { Img, clamp, lerp } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim, hand } from './_figure.mjs';
import { sheet } from './_seer_cloth.mjs';

export const W = 460, H = 300, OX = 210, OY = 250;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round, atan2 } = Math;
const B2 = PAL.BOSSES_2, B3 = PAL.BOSSES_3, EN = PAL.ENV, AR = PAL.ARMS, PH = PAL.PHOBOS, FK = PAL.FOLK;
export const num = (c) => (typeof c === 'number' ? c : parseInt('ff' + c.slice(5, 7) + c.slice(3, 5) + c.slice(1, 3), 16) >>> 0);
export const SUIT = B3.hide, HIDE = PH.leather, BRZ = EN.bronze, JADE = AR.jade, COP = AR.copper, ROPE = PH.rope, LEAD = FK.slate, IRON = EN.iron, RED = AR.crimson, PINK = B2.homun, GOLD = EN.gold, WATER = B2.blind, OAK = EN.wood, LAMP = EN.flame, GLOVE = FK.apron, DARK = B2.hide;
export const CB = [0.13, 0.28, 0.44, 0.6, 0.76, 0.93], C6 = [0.14, 0.3, 0.48, 0.66, 0.86], C5 = [0.16, 0.36, 0.58, 0.82], CI = [0.14, 0.32, 0.54, 0.76, 0.94], CR = [0.18, 0.38, 0.6, 0.84];
export const mod = (a, n) => ((a % n) + n) % n;

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw; lean (his loins, fore +), bend (how much further his back goes), twist; hy hd hr: the bell's turn, nod and roll; breath
// fN fF: the feet [x, lift, z]; tN tF toes turned out; kN kF the foot tipped (toes down); hN hF: his hands [x, height, z]; eN eF where the elbows go; cN cF how far shut; dN nN dF nF the way a hand points, its palm looks
// an: the anchor, { h: 'N' | 'F' (whose hand it is in) or o: [x, height, z], a: degrees up from ahead that its shank points (its ring end), z: out to the eye, at: how far of it is below the hand, r: rolled about its own shank }
// hb: the bell he carries: 'back', or { o: [x, height, z] of its lip's middle, a: tipped fore, r: tipped to the side }, or { h: 'N' | 'F', a } hung from that hand, or { t: 0, a } from the end of that arm; hc: another; hl: a little one, rung { h | t, a }; sw: how the little bells at his belt swing, degrees
// gl: what is behind the glass: 0 dark water, 1 a pair of lights far back, 2 an eye come up to it; wl: how far the water in it slops [fore]; puff: how far he is blown up (0..1); flat: how far he is emptied (0..1)
// two: it has come out. ar: its arms, each { r: 'N' | 'F' | 'a' | 'b' | 'c' | 'leg' (whence), to: [x, height, z], out: [..] the way it sets out, in: [..] the way it comes to its end, w: thick, c: how far its end is curled, s: which way }
// cr: how far the glass is cracked (0..3); hatAt: its bell, off its head: { o | t, a, r }; empty: nobody in the suit; oct: { at: [x, height], t: tipped fore, r: rolled, q: squashed 0..1 }: it is out of the suit, and that is where it is (suit: and the suit is there too)
// ey: its eyes ('' open, 'shut', 'wide', 'half', 'cross'); hat: how far the bell is tipped back on it, and how high it sits [degrees, px]
export const BASE = { hip: [0, 57], yaw: 34, lean: 2, bend: 4, twist: 0, hy: 14, hd: 3, hr: 0, breath: 0, fN: [-10, 0, 14], fF: [18, 0, -12], tN: 12, tF: -6, kN: 0, kF: 0,
  hN: [36, 74, 34], hF: [42, 88, -6], eN: [-0.5, -1, 0.5], eF: [-0.7, -0.6, -0.6], cN: 0.8, cF: 0.8, dN: null, nN: null, dF: null, nF: null,
  an: { h: 'N', a: 96, z: 4, at: 44, r: 40 }, hb: 'back', sw: 0, gl: 1, wl: 0, puff: 0, flat: 0, cr: 0, two: 0, empty: 0, suit: 0, oct: null, hatAt: null, hc: null, hl: null, ar: null, ey: '', hat: [16, 13] };
export const UPA = 27, FOA = 26, THI = 27, SHI = 25, AH = 10;
export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean), ch = frameOf(pel.at(0, 15, 0), p.yaw + p.twist, p.lean + p.bend), b = p.breath * 0.8 + p.puff * 13, hd = frameOf(ch.at(1.5, 25 + b * 0.5, 0), p.yaw + p.twist * 0.6 + p.hy, p.hd, [0, 0, 0], p.hr);
  const sN = ch.at(-1, 13 + b * 0.5, 21 + b), sF = ch.at(-1, 13 + b * 0.5, -21 - b), arm = (top, h, e) => { const w = [h[0], -h[1], h[2]], k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)), off: V.len(V.sub(k.end, w)) }; };
  const leg = (f, s, t, k) => { const top = pel.at(0, -3, s * 11), an = [f[0], -(AH + f[1]), f[2]], q = ik3(top, an, THI, SHI, [1, 0.1, s * 0.4]); return { top, kn: q.mid, an: q.end, fr: frameOf(q.end, p.yaw + t, k) }; };
  if (p.oct) { const o = p.oct; return { p, pel, ch, nk: hd, hd: frameOf([o.at[0], -o.at[1], o.at[2] || 0], o.y ?? p.yaw, o.t || 0, [0, 0, 0], o.r || 0), sN, sF, aN: arm(sN, p.hN, p.eN), aF: arm(sF, p.hF, p.eF), lN: leg(p.fN, 1, p.tN, p.kN), lF: leg(p.fF, -1, p.tF, p.kF) }; }
  return { p, pel, ch, hd, nk: hd, sN, sF, aN: arm(sN, p.hN, p.eN), aF: arm(sF, p.hF, p.eF), lN: leg(p.fN, 1, p.tN, p.kN), lF: leg(p.fF, -1, p.tF, p.kF) };
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([-0.42, -0.62, 1.6]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
export const iron = (dv = 0, sp = 0.26) => (q, n, v) => ({ R: IRON, v: v * 0.86 + dv + glint(n, 22) * sp, cuts: CI });
const copper = (dv = 0, sp = 0.4) => (q, n, v) => ({ R: COP, v: v * 0.9 + dv + glint(n, 14) * sp, cuts: C5 });
const edged = (dv, sp) => (q, n, v) => { const m = iron(dv, sp)(q, n, v); return V.dot(n, EDGE) > 0.8 ? { ...m, v: 1, cuts: CI } : m; }, EDGE = V.unit([-0.66, -0.72, 0.12]);
const canvas = (dv = 0) => (q, n, v) => ({ R: SUIT, v: v + dv, cuts: C6 });

// ---------------------------------------------------------------- a bell: a turned sheet. fr: its own space, [0, 0, 0] the middle of its lip; R the radius there, HH how high; k: which of them it is (what is on its band)
const PROF = [[0, 1], [0.03, 1.02], [0.08, 0.95], [0.16, 0.85], [0.28, 0.75], [0.44, 0.67], [0.6, 0.62], [0.74, 0.585], [0.84, 0.53], [0.92, 0.42], [0.975, 0.24], [1, 0.02]];
const prof = (t) => { let i = 0; while (i < PROF.length - 2 && t > PROF[i + 1][0]) i++; const [a, b] = [PROF[i], PROF[i + 1]]; return lerp(a[1], b[1], clamp((t - a[0]) / (b[0] - a[0]))); };
export function bell(Q, name, fr, R, HH, o, cv) {
  const NG = 64, NT = 26, D = []; for (let a = 0; a <= NG; a++) { const g = a / NG * 2 * PI, C = []; for (let b = 0; b <= NT; b++) { const t = 1 - b / NT, r = R * prof(t); C.push(fr.at(cos(g) * r, t * HH, sin(g) * r)); } D.push(C); }
  const sd = o.sd || 1, green = o.green ?? 1; return sheet(Q, name, D, (s, l, n) => { const t = 1 - s.v, h = t * HH, g = s.u * 2 * PI, a = mod(g / (2 * PI), 1); if (s.in) return { R: o.gold ? BRZ : JADE, v: l * 0.3 - 0.06, cuts: o.gold ? CB : C5 }; if (o.gold) return { R: GOLD, v: l * 0.94 + (t < 0.1 ? 0.12 : t < 0.2 ? -0.24 : 0) + glint(n, 9) * 0.3, cuts: CI };
    const run = noise(a * 26, h * 0.05, sd) * 0.72 + noise(a * 60, h * 0.2, sd + 4) * 0.28, wet = green * (t < 0.12 ? 0.16 : t > 0.84 ? 0.22 : 0.02) + run, v = l + 0.02 + glint(n, 9) * 0.3;
    if (t < 0.045) return { R: BRZ, v: v + 0.16, cuts: CB }; if (abs(t - 0.135) < 0.018 || abs(t - 0.72) < 0.016 || abs(t - 0.58) < 0.014) return { R: BRZ, v: v + 0.2, cuts: CB }; if (abs(t - 0.1) < 0.018 || abs(t - 0.685) < 0.016 || abs(t - 0.755) < 0.012) return { R: JADE, v: v - 0.4, cuts: C5 };
    if (t > 0.6 && t < 0.67 && R > 14) { const w = a * 2 * PI * R * 0.62, c = floor(w / 3.4), f = mod(w, 3.4), b = (t - 0.6) / 0.07; if (f > 0.7 && f < 2.5 && (f < 1.4 || (b > 0.6 && mod(c * 7 + sd, 5) < 3) || (b < 0.4 && mod(c * 5 + sd, 4) < 2))) return { R: JADE, v: v - 0.44, cuts: C5 }; }   // (somebody's name, cast in it)
    const rub = wet > 0.86 ? 1 : 0; if (rub) return { R: BRZ, v: v - 0.04, cuts: CB }; return { R: JADE, v: l * 0.98 + 0.02 + glint(n, 9) * 0.22 - (wet > 0.7 ? 0.16 : wet < 0.3 ? -0.1 : 0), cuts: C5 }; }, { ...cv, cast: 0.12, selfSeam: 9 });
}
// the loops on the top of one, that it hangs by
export function canons(add, name, fr, HH, k = 1) { const O = [], q = (f, u, r) => fr.at(f * k, HH + u * k, r * k); O.push(cone(q(0, -1, 0), q(0, 5, 0), 2.6 * k, 2.4 * k, 0)); for (const s of [-1, 1]) { const P = [[2, 0], [7, 2], [7.4, 6], [3, 8.4], [0, 8.6]]; for (let i = 0; i + 1 < P.length; i++) O.push(cone(q(s * P[i][0], P[i][1], 0), q(s * P[i + 1][0], P[i + 1][1], 0), 1.7 * k, 1.7 * k, 1)); }
  add(name, O, (p, n, v) => ({ R: BRZ, v: v + 0.0 + glint(n, 12) * 0.3, cuts: CB }), { eps: 0.4 }); }

// ---------------------------------------------------------------- an arm of the other sort: along a curve, thick at the root, with a pale side to it and cups on that
const bez = (a, b, c, d, t) => { const u = 1 - t; return [0, 1, 2].map((i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); };
export function curve(A, B, dA, dB, curl, side, n = 16, st = 5.2) {
  const L = V.len(V.sub(B, A)), P = []; for (let i = 0; i <= n; i++) P.push(bez(A, V.add(A, V.unit(dA), L * 0.44), V.add(B, V.unit(dB), -L * 0.4), B, i / n));
  if (curl) { let q = B, d = V.unit(dB), step = st; const ax = V.unit(V.cross(d, side)), turn = 30 * rad; for (let i = 0; i < round(11 * curl); i++) { const c = cos(turn * (1 + i * 0.05)), s = sin(turn * (1 + i * 0.05)), k = V.cross(ax, d); d = V.unit(V.add(V.mul(d, c), k, s)); step *= 0.95; q = V.add(q, d, step); P.push(q); } }
  return P;
}
export function tentacle(add, name, P, w, side, o = {}) {
  const n = P.length - 1, O = [], S = [0]; for (let i = 0; i < n; i++) S.push(S[i] + V.len(V.sub(P[i + 1], P[i]))); const T = S[n], rr = (s) => lerp(w, 1.3, clamp(s / T) ** 0.7); for (let i = 0; i < n; i++) O.push(cone(P[i], P[i + 1], rr(S[i]), rr(S[i + 1]), 2));
  const dv = o.dv || 0; add(name, O, (q, nn, v) => { let b = 1e9, s = 0, T0 = null; for (let i = 0; i < n; i++) { const d = V.sub(P[i + 1], P[i]), t = clamp(V.dot(V.sub(q, P[i]), d) / (V.dot(d, d) || 1)), e = V.len(V.sub(q, V.add(P[i], d, t))); if (e < b) { b = e; s = S[i] + t * V.len(d); T0 = d; } }
    const Td = V.unit(T0), sd = V.unit(V.sub(side, V.mul(Td, V.dot(side, Td)))), m = V.dot(nn, sd), r = rr(s); if (m > 0.3) { const pit = max(3.4, r * 1.05), f = mod(s, pit) / pit - 0.5, c = hypot(f * pit, (m - 0.86) * r * 1.6); return c < r * 0.3 + 0.5 ? { R: PINK, v: v + dv - (c < 0.9 && r > 3 ? 0.4 : -0.24), cuts: C6 } : { R: PINK, v: v * 0.8 + dv - 0.04, cuts: C6 }; }
    const spot = noise(s * 0.17 + (o.sd || 0) * 9, m * 2.2 + 5, 3 + (o.sd || 0)); return { R: RED, v: v + dv + 0.04 + glint(nn, 10) * 0.34 - (spot > 0.66 ? 0.2 : 0), cuts: C5 }; }, { eps: 0.5, selfSeam: 3, ...o.g });
}

// ---------------------------------------------------------------- the anchor: a ring, a wooden stock across, a shank, two arms with a fluke on each. o: where on the shank it is held, D: the way its ring end points
export function anchorAt(add, o, D, at, roll, k = 1) {
  const z0 = abs(D[2]) > 0.94 ? [1, 0, 0] : [0, 0, 1], a = V.unit(V.sub(z0, V.mul(D, V.dot(z0, D)))), b = V.cross(D, a), X = V.add(V.mul(b, cos(roll * rad)), a, sin(roll * rad)), Y = V.cross(D, X), q = (d, x, y = 0) => V.add(V.add(V.add(o, D, (d - at) * k), X, x * k), Y, y * k), L = 66;
  add('shank', [cone(q(0, 0), q(L, 0), 3.1 * k, 2.3 * k, 0)], edged(0.16, 0.5)); const F = []; for (const s of [-1, 1]) { const P = [[0, 0], [-0.6, 7], [2.6, 14], [8.6, 20], [15, 23.4]]; for (let i = 0; i + 1 < P.length; i++) F.push(cone(q(P[i][0], s * P[i][1]), q(P[i + 1][0], s * P[i + 1][1]), (3.7 - i * 0.4) * k, (3.4 - i * 0.4) * k, 1)); }
  F.push(cone(q(-4, 0), q(2, 0), 2.6 * k, 4 * k, 2)); add('crownA', F, edged(0.16, 0.5)); const pal = []; for (const s of [-1, 1]) { const c = q(12.4, s * 19.6), e = V.unit(V.add(V.mul(D, 0.72), X, -s * 0.7)); pal.push(box(V.add(c, e, 1), [1.5 * k, 6.4 * k, 5.6 * k], { F: V.unit(V.cross(e, Y)), U: e, N: Y }, 0.8, 0)); } add('flukes', pal, edged(0.26, 0.7));
  add('stock', [cone(q(L - 9, 0, -17), q(L - 9, 0, 17), 2.8 * k, 2.8 * k, 0), ell(q(L - 9, 0, 0), [4.2 * k, 4.2 * k, 4.2 * k], frameOf([0, 0, 0], 0, 0), 2)], (p, n, v) => { const y = V.dot(V.sub(p, o), Y); return abs(abs(y) - 12.6 * k) < 1.2 ? { R: IRON, v: v + 0.1, cuts: CI } : { R: OAK, v: v + 0.1, cuts: C6 }; });
  const R = []; for (let i = 0; i < 12; i++) { const t0 = i / 12 * 2 * PI, t1 = (i + 1) / 12 * 2 * PI, f = (t) => V.add(V.add(q(L + 4, 0), D, cos(t) * 4.6 * k), X, sin(t) * 4.6 * k); R.push(cone(f(t0), f(t1), 1.4 * k, 1.4 * k, 0)); } add('aring', R, iron(0.16, 0.6), { eps: 0.35 }); return { ring: q(L + 8, 0), foot: q(-6, 0), tipA: q(18, 26), tipB: q(18, -26) };
}

// ---------------------------------------------------------------- his legs: canvas, tied at the ankle, and boots with lead under them
function legs(S, add) {
  const { p } = S; for (const [L, id, far] of [[S.lF, 'F', 1], [S.lN, 'N', 0]]) { const dv = far ? -0.17 : 0.02, f = L.fr, g = 1 + p.puff * 0.34 - p.flat * 0.5, lg = p.two && far; if (p.flat > 0.9) continue;
    const an = lg ? V.mix(L.kn, L.an, 0.5) : L.an; add('leg' + id, [cone(L.top, L.kn, 13 * g, 10.6 * g, 0), ell(V.add(L.kn, [0, 2.6, 0]), [11.6 * g, 8.6 * g, 11.4 * g], f, 4), cone(L.kn, an, 10.4 * g, (lg ? 9.4 : 8) * g, 3)], (q, n, v) => { const d = V.sub(q, L.kn), s = mod(d[1] * 0.9 + d[0] * 0.34, 7.4), pt = hypot(d[0] - 7, d[1] + 1) < 6 && !far; const e = hypot(d[0] - 7, d[1] + 1), dn = V.dot(d, V.unit(V.sub(L.an, L.kn))), wet = dn > SHI - 15.5 + 3 * noise(q[0] * 0.14 + q[2] * 0.1, 3, 5), edge = abs(dn - (SHI - 15 + 3 * noise(q[0] * 0.14 + q[2] * 0.1, 3, 5))) < 0.8; if (pt) return { R: HIDE, v: v + dv + 0.1 - (e > 4.9 && mod(atan2(d[1] + 1, d[0] - 7) * 3, 1) < 0.5 ? 0.3 : 0), cuts: C6 }; if (edge) return { R: B3.nettle, v: v + dv, cuts: C6 }; return { R: wet ? B3.nettle : SUIT, v: v + dv - (s < 1.6 && abs(d[1]) < 16 ? 0.2 : 0) - (wet ? 0.1 : 0) - (abs(d[2] - 4 - d[1] * 0.1) < 0.7 && n[2] > 0.7 && !far ? 0.22 : 0), cuts: C6 }; }, { selfSeam: 4 });
    if (lg) continue; add('tie' + id, [cone(f.at(-0.4, 4.6), f.at(0.4, 9.4), 8.6, 8.4, 0)], (q, n, v) => ({ R: ROPE, v: v + dv + (mod(f.inv(q)[1] + f.inv(q)[0] * 0.2, 2.4) < 0.9 ? -0.3 : 0.12), cuts: CR }), { eps: 0.4 });
    add('boot' + id, [ell(f.at(0, 0.5), [9.4, 7, 8.4], f, 0), ell(f.at(10, -1.6), [10, 6.4, 8.6], f, 4), box(f.at(5.6, -7.4), [15.6, 2.8, 8.8], f, 1.2, 0)], (q, n, v) => { const [a, u, r] = f.inv(q); if (u < -4.8) return { R: LEAD, v: v + dv + 0.14 + (mod(a + 40, 6) < 0.9 ? -0.3 : 0), cuts: CR }; if (a > 11) return { ...copper(dv, 0.5)(q, n, v), d: hypot(u - 0.4, abs(r) - 5) < 1.1 ? 1 : 0 }; if (abs(a - 6) < 1.7) return { R: ROPE, v: v + dv + 0.08, cuts: CR }; return { R: HIDE, v: v + dv + 0.06, cuts: C6 }; }, { selfSeam: 4 }); }
}
// ---------------------------------------------------------------- the trunk of him: canvas, a copper yoke, a lead heart before, a belt with what he has found on it
function body(S, add, mk) {
  const { ch, pel, p } = S, b = p.breath * 0.5 + p.puff * 19, c = (f, u, r = 0) => ch.at(f, u, r), fl = 1 - p.flat * 0.55;
  add('trunk', [ell(pel.at(-1, 1 + p.puff * 5), [16.4 + b, 13 * fl + b * 0.86, 18.4 + b], pel, 0), ell(c(-0.5, 5), [17.6 + b, 16 * fl + b * 0.6, 20.6 + b], ch, 8)], (q, n, v) => { const [f, u, r] = ch.inv(q), s = abs(abs(r) - 9) < 0.8 && f > 0, w = mod(u * 1 + abs(r) * 0.3 + 60, 8.4); { const hr = f > -4 ? min(abs(u - 6 - r * 0.62), abs(u - 6 + r * 0.62)) : 99; if (hr < 1.7 && u < 16 && u > -8) return { R: ROPE, v: v + 0.16 + (mod(r * 0.9 + u * 0.4 + 40, 2.6) < 0.9 ? -0.3 : 0.06), cuts: CR }; if (hr < 3 && u < 16 && u > -8) return { R: SUIT, v: v - 0.24, cuts: C6 }; } if (s) return { R: SUIT, v: v - 0.26, cuts: C6 }; return { R: SUIT, v: v - (w < 1.8 && u < 2 ? 0.2 * (1 - p.puff) : 0) - clamp((-u - 6) / 30) * 0.1, cuts: C6 }; }, { selfSeam: 4 });
  // the yoke: beaten copper, bolted down
  add('yoke', [ell(c(0.4, 17.6 + b * 0.3), [17 + b * 0.5, 9, 21.6 + b * 0.6], ch, 0), cone(c(1, 22 + b * 0.5), c(1, 25 + b * 0.5), 15, 14.4, 2)], (q, n, v) => { const [f, u, r] = ch.inv(q), a = atan2(r, f), m = copper(0.02, 0.5)(q, n, v); if ((p.empty || p.oct) && u > 20.6 && hypot((f - 1) / 15, r / 15) < 1.02) return hypot((f - 1) / 12, r / 12.4) < 1 ? { R: DARK, v: v * 0.3, cuts: C5 } : { R: GOLD, v: v * 0.9, cuts: CI }; const e = u - 12.6 - b * 0.2; if (e < 1.8 && e > -9) { const k = mod(a * 14 / PI, 1) - 0.5; return hypot(k * 5.6, e - 0.4) < 1.2 ? { R: GOLD, v: v + 0.2, cuts: CI } : { ...m, d: -1 }; } return m; }, { selfSeam: 3 });
  // a lead heart on two cords
  { const f = frameOf(c(17.6 + b, 3.4, 3), p.yaw + p.twist, p.lean + p.bend - 4), O = [ell(f.at(0, 2.6, -3.8), [2.8, 5.4, 5.4], f, 0), ell(f.at(0, 2.6, 3.8), [2.8, 5.4, 5.4], f, 2), cone(f.at(0, 0.6), f.at(0, -6.6), 5.2, 1.6, 4)]; add('cords', [cone(c(15 + b, 17, -4), f.at(0, 5, -4.4), 1.2, 1.2, 0), cone(c(14 + b, 17, 10), f.at(0, 5, 4.4), 1.2, 1.2, 0)], (q, n, v) => ({ R: ROPE, v: v + 0.1, cuts: CR }), { eps: 0.4 }); add('heart', O, (q, n, v) => { const [, u, r] = f.inv(q); return { R: LEAD, v: v * 1.05 + 0.16 + glint(n, 8) * 0.3 - (abs(r) < 0.7 && u < 3 && u > -3 ? 0.3 : 0), cuts: CR }; }, { eps: 0.4 }); }
  // the belt, and three small bells on it
  add('belt', [ell(pel.at(-0.4, 3), [17.8 + b, 3.6, 19.8 + b], pel, 0)], (q, n, v) => { const [f, u, r] = pel.inv(q); return f > 14 && abs(r) < 4 ? { R: GOLD, v: v + (abs(r) < 1.6 && abs(u - 3) < 1.4 ? -0.4 : 0.06), cuts: CI } : { R: HIDE, v: v + 0.04, cuts: C6 }; }, { eps: 0.4 });
  { const O = []; for (const [f, u, r, k] of [[-2, 25, 15, 2.6], [2, 24.4, 18, 2.2], [-6, 24, 18, 2], [-3, 22, 21, 2.4], [1, 27, 12, 1.8]]) O.push(cone(c(f, u, r), c(f * 1.06, u + 2.4, r * 1.08), k, k * 0.62, 0)); add('barnacles', O, (q, n, v) => ({ R: AR.ivory, v: v - 0.02 + (n[1] < -0.72 ? -0.42 : 0), cuts: CR }), { eps: 0.35, selfSeam: 1.2 }); }
  { const O = [], hang = (f, u, r, l, sd) => { let q = c(f, u, r); for (let i = 0; i < 5; i++) { const e = V.add(q, [sin(sd + i * 1.3) * 1.5 + (p.sw || 0) * 0.05 * i, l / 5, 0.3]); O.push(cone(q, e, 2 - i * 0.24, 1.8 - i * 0.26, 0)); q = e; } }; hang(9, 13, 19, 24, 1); hang(3, 12, 21, 16, 3); hang(15, 12, 9, 13, 5); add('weed', O, (q, n, v) => ({ R: B3.nettle, v: v + 0.08, cuts: C6 }), { eps: 0.35, noShadow: true }); }
  mk.chest = c(12, 8); mk.belt = [pel.at(15, 1, 14 + b), pel.at(1, -1, 20.6 + b), pel.at(-14, 1, 17 + b)];
}
const little = (Q, S, mk) => { const { p } = S; mk.belt.forEach((o, i) => { const a = (p.sw || 0) * (1 - i * 0.24), fr = frameOf(V.add(o, [sin(a * rad) * 13, 13 * cos(a * rad), 1]), 0, 0, [0, 0, 0], 0); fr.U = V.unit([-sin(a * rad), -cos(a * rad), 0]); fr.F = [cos(a * rad), -sin(a * rad), 0]; const f2 = { ...fr, at: (f, u, r = 0) => V.add(V.add(V.add(fr.o, fr.F, f), fr.U, u), [0, 0, 1], r) }; bell(Q, 'little' + i, f2, [6, 7, 5.6][i], [9.4, 11, 8.6][i], { sd: i + 4, gold: 1 }, { W, H, OX, OY }); }); };

// ---------------------------------------------------------------- the suit with nobody in it, let fall: a heap of canvas no higher than a man's knee, the collar lying open on top, a sleeve over the front, one boot on its side.
// p.heap: how far down it has gone (0..1); p.slv: how far the near sleeve is stretched out ahead along the floor
function slump(S, add, mk) {
  const { p } = S, X = p.hip[0], up = (1 - p.heap) * 26, c = (x, h, z = 0) => [X + x, -h, z], fl = frameOf([0, 0, 0], 0, 0), k = p.slv || 0, crease = (dv = 0) => (q, n, v) => { const a = (q[0] - X) * 0.1, b = q[1] * 0.16, w = noise(a + q[2] * 0.03, b + 7, 4), w2 = noise(a * 0.7 + 9, b * 1.6 + q[2] * 0.06, 12), f = abs(w - 0.5) < 0.035 || abs(w2 - 0.52) < 0.03; return { R: SUIT, v: v + dv + (f ? -0.34 : 0) + (w > 0.66 ? 0.1 : 0), cuts: C6 }; };
  add('pile', [ell(c(-2, 7 + up * 0.3), [25, 9 + up * 0.4, 19], fl, 0), ell(c(-9, 14 + up * 0.7), [15, 8 + up * 0.3, 14], fl, 7), ell(c(9, 13 + up * 0.7), [15, 7 + up * 0.3, 13], fl, 7), ell(c(-19, 5), [10, 6, 13], fl, 5)], crease(0.02), { selfSeam: 4 });
  add('trouser', [cone(c(-14, 8, 12), c(-23, 6, 20), 8, 6.6, 3)], (q, n, v) => ({ R: q[0] - X < -22 ? B3.nettle : SUIT, v: v - 0.02, cuts: C6 }), { selfSeam: 4 });
  { const f = frameOf(c(-23, 9.4, 26), 164, -5, [0, 0, 0], -8); add('bootN', [ell(f.at(0, 0.5), [8.4, 6.6, 7.6], f, 0), ell(f.at(8.6, -1.6), [8.4, 5.6, 7.6], f, 4), box(f.at(4.6, -6.6), [13, 2.6, 7.8], f, 1.2, 0), cone(f.at(-1, 3), f.at(-1.6, 8.6), 7.2, 7.4, 0)], (q, n, v) => { const [a, u, r] = f.inv(q); if (u < -4.2) return { R: LEAD, v: v + 0.14 + (mod(a + 40, 6) < 0.9 ? -0.3 : 0), cuts: CR }; if (u > 8 && hypot(a + 1.6, r) < 5.6) return { R: DARK, v: 0, i: 0, fix: 1 }; if (u > 6.4) return { R: HIDE, v: v + 0.3, cuts: C6 }; if (a > 9.4) return copper(0, 0.5)(q, n, v); if (abs(a - 5) < 1.5) return { R: ROPE, v: v + 0.08, cuts: CR }; return { R: HIDE, v: v + 0.1, cuts: C6 }; }, { selfSeam: 4 }); }
  // the collar: a copper hoop with bolts round it, tipped a little to the eye: one looks down into it, and there is nothing
  { const y = 20 + up, t = 32 * rad, O = [], N = 22, e = (a, r, d = 0) => c(1 + cos(a) * r, y + sin(a) * r * -sin(t) + d * cos(t), sin(a) * r * cos(t) + d * sin(t) + 3); for (let i = 0; i < N; i++) O.push(cone(e(i / N * 2 * PI, 14.6), e((i + 1) / N * 2 * PI, 14.6), 2.4, 2.4, 0)); add('collarIn', [ell(e(0, 0, -1.6), [13.6, 2.2, 13.6], { F: [1, 0, 0], U: [0, -cos(t), sin(t)], N: [0, sin(t), cos(t)] }, 0)], (q) => ({ R: DARK, v: 0, i: q[2] > 8 ? 1 : 0, fix: 1 })); add('yoke', [cone(e(0, 0, -4.6), e(0, 0, -1.6), 19, 16, 0), ...O], (q, n, v) => { const d = V.sub(q, e(0, 0, 0)), a = atan2(d[2], d[0]), b = mod(a * 7 / PI, 1); return b < 0.28 && V.len(d) > 14 && n[1] < 0 ? { R: GOLD, v: v + 0.2, cuts: CI } : copper(0.04, 0.5)(q, n, v); }, { selfSeam: 3, holes: [cone(e(0, 0, -1), e(0, 0, 9), 12.6, 12.6, 0)] }); }
  // the near sleeve: over the front of the heap, or out along the floor to whoever has the end of it
  { const t = k > 0.9 ? 1 : 0, A = t ? c(9, 15, 15) : c(4, 5, 22), B = V.mix(c(27, 3.8, 27), c(26, 6, 27), k), D = V.mix(c(9, 3.8, 41), c(42, 5.4, 34), k), u = V.unit(V.sub(D, B)), w = V.unit(V.cross(u, [0, 1, 0]));
    if (t) { add('sleeveN', [cone(A, B, 8, 6.4, 3), cone(B, D, 6.4, 5.4, 3)], crease(0.06), { selfSeam: 4 }); add('cuffN', [cone(V.add(D, u, -1), V.add(D, u, 4), 6.2, 6.6, 0)], (q, n, v) => (V.dot(V.sub(q, D), u) > 3.6 && V.len(V.sub(V.sub(q, D), V.mul(u, V.dot(V.sub(q, D), u)))) < 4.6 ? { R: DARK, v: 0, i: 0, fix: 1 } : { R: COP, v: v + 0.1, cuts: C5 }), { eps: 0.4 }); }
    else { const fr = { F: u, U: [0, -1, 0], N: w }, bx = (a, b, h) => { const d = V.sub(b, a), f = V.unit(d); return box(V.mix(a, b, 0.5), [V.len(d) / 2 + 3, 3.6, h], { F: f, U: [0, -1, 0], N: V.unit(V.cross(f, [0, 1, 0])) }, 2.4, 0); }; add('sleeveB', [bx(A, B, 7)], crease(0.02)); add('sleeveN', [bx(B, V.add(D, u, -1), 6.6)], crease(0.1)); add('cuffN', [box(V.add(D, u, 2), [2.8, 3.7, 7.2], fr, 1.6, 0)], (q, n, v) => { const d = V.sub(q, D), a = V.dot(d, u); return a > 3.6 && abs(d[1]) < 1.1 && abs(V.dot(d, w)) < 5.6 ? { R: DARK, v: 0, i: 0, fix: 1 } : { R: COP, v: v + (d[1] < 0 ? 0.14 : -0.16), cuts: C5 }; }, { eps: 0.4 }); } mk.cuff = V.add(D, u, 3); }
  // the lead heart, slid down the front
  { const f = frameOf(c(3, 9, 22), 74, -28), O = [ell(f.at(0, 2.6, -3.6), [2.6, 5, 5], f, 0), ell(f.at(0, 2.6, 3.6), [2.6, 5, 5], f, 2), cone(f.at(0, 0.6), f.at(0, -6), 4.8, 1.6, 4)]; add('heart', O, (q, n, v) => ({ R: LEAD, v: v + 0.14 + glint(n, 8) * 0.3, cuts: CR }), { eps: 0.4 }); }
  mk.chest = c(0, 12); mk.belt = [];
}
// ---------------------------------------------------------------- his arms: canvas, lashed at the wrist, and a great glove
const frameF = (d) => { const N = V.unit(V.cross(d, abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), U = V.cross(N, d); return { F: d, U, N }; };
function arm(S, A, id, far, add, mk) {
  const { p, ch } = S, dv = far ? -0.15 : 0.03, g = 1 + p.puff * 0.36, D = p['d' + id] ? V.unit([p['d' + id][0], -p['d' + id][1], p['d' + id][2] || 0]) : A.d, Q = p['n' + id] ? V.unit([p['n' + id][0], -p['n' + id][1], p['n' + id][2] || 0]) : V.unit(V.cross(D, V.unit(V.cross([0, 0, 1], D)))), N = V.unit(V.sub(Q, V.mul(D, V.dot(Q, D))));
  const el = A.el, ud = V.unit(V.sub(el, A.top)), inn = V.unit(V.add(V.unit(V.sub(A.top, el)), A.d)), sl = (q, n, v) => { const d = V.sub(q, el), a = V.dot(d, A.d), t = V.len(d), k = V.dot(V.unit(d), inn), e = V.len(V.sub(d, V.add(V.mul(inn, -6.5), [0, 0, 5]))); if (e < 5.4) return { R: HIDE, v: v + dv + 0.14 - (e > 4.3 ? 0.28 : 0), cuts: C6 };
    if (!p.puff) { const u = a > 0 ? a : V.dot(d, V.mul(ud, -1)); if (u < 18 && k > -0.4) for (const [g0, lim, fan] of [[2.4, 0.5, 1.2], [6.2, -0.4, 4.4], [11.6, 0.24, 7.6]]) if (k > lim) { const e2 = u - (1 - k) * fan - g0; if (abs(e2) < 0.9) return { R: SUIT, v: v + dv - 0.24, cuts: C6 }; if (e2 > 0 && e2 < 2.6) return { R: SUIT, v: v + dv + 0.16, cuts: C6 }; } } return { R: SUIT, v: v + dv, cuts: C6 }; }; void ch;
  const mid = V.mix(el, A.wr, 0.5); add('sleeve' + id, [ell(A.top, [11.8 * g, 11.2 * g, 11 * g], ch, 0), cone(V.mix(A.top, el, 0.1), V.mix(A.top, el, 0.86), 11 * g, 7.4 * g, 3), ell(el, [7.6 * g, 7.2 * g, 7.6 * g], frameOf(el, 0, 0), 1.6), ...(p.two ? [cone(el, V.add(el, A.d, 8), 7, 8.4, 2)] : [cone(el, mid, 6.8 * g, 9.8 * g, 2), cone(mid, V.mix(el, A.wr, 0.84), 9.8 * g, 7 * g, 2)])], sl, { selfSeam: 4, holes: p.two ? [box(V.add(el, A.d, 24.4), [13, 18, 18], frameF(A.d), 0.4, 0)] : [] });
  if (p.two) { const C = V.add(el, A.d, 11.6), fr = frameF(A.d), O = [], at = (a, r0, d = 0) => V.add(V.add(V.add(C, fr.F, d), fr.U, cos(a) * r0), fr.N, sin(a) * r0); for (let i = 0; i < 20; i++) for (const d of [-1.3, 1.3]) O.push(cone(at(i / 10 * PI, 8.8, d), at((i + 1) / 10 * PI, 8.8, d), 1.9, 1.9, 1)); add('cuffIn' + id, [ell(at(0, 0, -0.6), [1.6, 8.4, 8.4], fr, 0)], () => ({ R: DARK, v: 0, i: 0, fix: 1 })); add('cuff' + id, O, (q, n, v) => { const a = V.dot(V.sub(q, C), A.d); return { R: COP, v: v + dv + (a > 1.5 ? 0.3 : a < -1.9 ? -0.3 : -0.06), cuts: C5 }; }, { eps: 0.4 }); }
  const c0 = p.two ? 0.3 : 0.8, c1 = p.two ? 0.44 : 0.98; if (!p.two) add('cuff' + id, [cone(V.mix(el, A.wr, c0), V.mix(el, A.wr, c1), p.two ? 10 : 8.8, p.two ? 10.4 : 9.4, 0)], (q, n, v) => { const a = V.dot(V.sub(q, V.mix(el, A.wr, c0)), A.d); return { R: COP, v: v + dv + 0.04 - (a > 1.4 && a < 2.4 ? 0.34 : 0), cuts: C5 }; }, { eps: 0.4 });
  mk['el' + id] = el; mk['wr' + id] = A.wr; if (p.two) { mk['hand' + id] = A.wr; return; }
  const c = p['c' + id]; add('hand' + id, hand(A.wr, D, N, c, 1.06, { thin: 1.26, long: 0.88 }), (q, n, v) => ({ R: GLOVE, v: v + dv + 0.22, cuts: C6 }), { eps: 0.4, selfSeam: 1.3 }); mk['hand' + id] = V.add(V.add(A.wr, D, 9.6), N, 3.4);
}
// ---------------------------------------------------------------- the bell he has on: a glass in the front of it, and a wheel to let the air out by
const RB = 29, HB = 48;
const toOf = (p, i) => { const q = p.ar[i].to; return [q[0], -q[1], q[2] || 0]; };
function helm(S, add, mk) {
  const { p } = S, h = p.two ? hatFrame(S) : S.hd; canons(add, 'canons', h, HB - 1, 1.06); mk.crown = h.at(0, HB + 9); mk.hose = h.at(-15, 27);
  const c = h.at(23.6, 22.4), n = V.unit(V.add(V.mul(h.F, 0.985), h.U, -0.1)), X = V.unit(V.cross(n, h.U)), Y = V.cross(X, n), O = [], q = (r, a, d = 0) => V.add(V.add(V.add(c, n, d), X, cos(a) * r), Y, sin(a) * r); for (let i = 0; i < 26; i++) O.push(cone(q(11.6, i / 26 * 2 * PI, 0.4), q(11.6, (i + 1) / 26 * 2 * PI, 0.4), 2.5, 2.5, 0)); mk.glass = V.add(c, n, 3);
  add('socket', [cone(V.add(c, n, -13), V.add(c, n, -1), 13, 13, 0)], (e, m, v) => ({ R: BRZ, v: v - 0.1, cuts: CB }), { holes: [box(V.add(c, n, 7.4), [7.4, 16, 16], { F: n, U: Y, N: X }, 0.4, 0)] });
  add('rimG', O, (e, m, v) => { const d = V.sub(e, c), a = atan2(V.dot(d, Y), V.dot(d, X)), k = mod(a * 5 / PI + 0.3, 1); return k < 0.26 ? { R: GOLD, v: v + 0.3, cuts: CI } : { R: GOLD, v: v * 0.86 - 0.12 + glint(m, 12) * 0.3, cuts: CI }; }, { eps: 0.4 });
  add('glass', [ell(V.add(c, n, -0.4), [2.4, 10.6, 10.6], { F: n, U: Y, N: X }, 0)], (e) => { const d = V.sub(e, c), x = V.dot(d, X) * -1, y = V.dot(d, Y), r = hypot(x, y); if (p.two) { if (p.peek && r < 8.6) { const u = hypot(x, y + 0.4); if (u < 5.6) { if (p.peek === 2 && y > 0.8) return { R: RED, v: 0, i: y > 2 ? 3 : 1, fix: 1 }; if (abs(y + 0.4) < 1.2 && abs(x) < 3.2) return { R: B2.ink, v: 0, i: 0, fix: 1 }; return { R: GOLD, v: 0, i: x - y > 4.6 ? 6 : u > 4.6 ? 3 : 4, fix: 1 }; } return { R: RED, v: 0, i: u < 6.8 ? 0 : 2, fix: 1 }; } const g = atan2(y, x), m = mod(g * 4.6 / PI + 0.2, 1), sh = [3.4, 0.6, 4.6, 1.2, 0.4, 3, 0.8, 5, 1][floor(mod(g * 4.6 / PI + 0.2, 9))]; return r > 10 - sh * (1 - abs(m - 0.5) * 2) ? { R: WATER, v: 0, i: m < 0.5 ? 4 : 3, fix: 1 } : { R: DARK, v: 0, i: r > 7 && y > 3 ? 1 : 0, fix: 1 }; }
    const lvl = 5.4 + x * 0.05 * p.wl + sin(x * 0.7 + p.wl) * 0.7; if (y > lvl + 0.6) return { R: B2.nightcoat, v: 0, i: y > lvl + 3 ? 0 : 1, fix: 1 }; if (y > lvl - 0.7) return { R: WATER, v: 0, i: 3, fix: 1 };
    if (p.cr) { const T = [[-1.1, 0.4, 9], [0.5, -0.3, 8], [2.2, 0.35, 10], [3.6, -0.4, 9], [4.6, 0.3, 7]].slice(0, p.cr * 2 - 1); for (const [a, k, l] of T) { const g = r * k * 0.16 + sin(r * 1.7 + a * 3) * 0.12; if (r > 1 && r < l * (0.5 + p.cr * 0.2) && abs(mod(atan2(y - 1, x + 1) - a - g + PI, 2 * PI) - PI) * r < 0.62) return { R: B2.plate, v: 0, i: 6, fix: 1 }; } }
    if (p.gl === 2) { const u = hypot(x * 0.92, (y + 1.4) * 1.1); if (u < 6.4) { if (abs(y + 1.4) < 1.3 && abs(x) < 4.2) return { R: B2.ink, v: 0, i: 0, fix: 1 }; return { R: GOLD, v: 0, i: u > 5.3 ? 1 : u > 3.6 ? 3 : 4, fix: 1 }; } return { R: RED, v: 0, i: u < 7.6 ? 1 : 2, fix: 1 }; }
    if (p.gl === 1) for (const [a, b, s] of [[-3.6, -1, 1.7], [4.4, -0.4, 1.5]]) { const u = hypot(x - a, y - b); if (u < s) return { R: GOLD, v: 0, i: u < 0.9 ? 4 : 2, fix: 1 }; }
    const sh = (x + y * 0.9) * 0.7; if (sh < -6.6 && r > 7.4) return { R: WATER, v: 0, i: 3, fix: 1 }; if (abs(sh - 3.6) < 0.7 && y > -4 && r < 8.6) return { R: WATER, v: 0, i: 2, fix: 1 }; return { R: WATER, v: 0, i: r > 8.4 ? 0 : y < -5 ? 0 : 1, fix: 1 }; }, { eps: 0.4 });
  // the wheel on the side of it, and the pipe that comes to the back
  { const w = h.at(-2, 15, 23.4), O2 = [], e = (a, r) => V.add(V.add(w, h.F, cos(a) * r), h.U, sin(a) * r); for (let i = 0; i < 10; i++) O2.push(cone(e(i / 10 * 2 * PI, 4.4), e((i + 1) / 10 * 2 * PI, 4.4), 1.1, 1.1, 0)); O2.push(cone(e(0, 4), e(PI, 4), 0.9, 0.9, 0), cone(e(PI / 2, 4), e(-PI / 2, 4), 0.9, 0.9, 0), cone(w, V.add(w, h.N, -6), 1.8, 1.8, 0)); add('wheel', O2, (q2, n2, v) => ({ R: RED, v: v + 0.16, cuts: C5 }), { eps: 0.3 }); }
  add('pipe', [cone(h.at(-12, 26, 6), h.at(-22, 27, 8), 3.6, 3.2, 0), cone(h.at(-20, 27, 8), h.at(-24, 21, 8), 3.2, 3, 2)], copper(-0.02, 0.4), { eps: 0.4 });
}
const hatFrame = (S) => { const { p, hd } = S, h = p.hatAt; if (h && h !== 'off') { const o = h.t !== undefined ? toOf(p, h.t) : [h.o[0], -h.o[1], h.o[2] || 0], f = frameOf(o, h.y ?? 30, h.a || 0, [0, 0, 0], h.r || 0); return h.t !== undefined ? frameOf(f.at(0, -HB - 5, 0), h.y ?? 30, h.a || 0, [0, 0, 0], h.r || 0) : f; } return frameOf(hd.at(-5 - p.hat[0] * 0.1, p.hat[1] + 4), p.yaw + p.twist * 0.6 + p.hy, p.hd - p.hat[0], [0, 0, 0], p.hr); };

// ---------------------------------------------------------------- who has been looking out of it
const EYN = 17.4, EYU = 14.4;
function beast(S, add, mk) {
  const { p, hd } = S, c = (f, u, r = 0) => hd.at(f, u, r); if (p.peek) { mk.head = c(12, 10); return; } const o = p.oct && (p.hatAt ? 1 : 0), q0 = p.oct ? p.oct.q || 0 : 0, k = 1 - q0 * 0.4, skin = (sd = 7) => (q, n, v) => { const [f, u, r] = hd.inv(q), sp = noise(f * 0.2 + 9, u * 0.2 + r * 0.16, sd), w = noise(f * 0.34 + 3, u * 0.34 + r * 0.3, sd + 5); return { R: RED, v: v + 0.06 + glint(n, 9) * 0.4 - (sp > 0.64 ? 0.18 : 0) + (w > 0.8 ? 0.2 : 0), cuts: C5 }; };
  add('mantle', [ell(c(-3 - (o ? 3 : 0), (15 + min(18, p.hat[1]) * 0.7 + (o ? 7 : 0)) * (1 - q0 * 0.5)), [(17 + (o ? 2 : 0)) * (1 + q0 * 0.3), (20 + (o ? 4 : 0)) * (1 - q0 * 0.45), (17.6 + (o ? 2 : 0)) * (1 + q0 * 0.3)], hd, 0), ell(c(1, 6 * k), [14.6, 9, 16.6], hd, 6), ell(c(5, EYU * k, EYN), [7, 7.4, 6.4], hd, 5), ell(c(11, EYU * k, -EYN + 1.6), [6.6, 7.2, 6.2], hd, 5)], skin(), { selfSeam: 6 });
  // (the web: between the arms, that begin straight from under its eyes)
  if (!p.oct) { const O = []; for (const [a, l, w, dn] of [[-62, 25, 6.4, 11], [-20, 25, 6, 9], [24, 25, 6, 9], [66, 26, 6.6, 12], [112, 24, 6, 9]]) { const f = cos(a * rad), z = sin(a * rad), A = c(f * 9, 5, z * 10), B = c(f * l * 0.72, 0.5, z * l * 0.78), D = c(f * l, -dn * 0.7, z * l), E = c(f * (l + 3.6), -dn * 0.7 + 2.6, z * (l + 3.4)); O.push(cone(A, B, w + 1.6, w - 0.6, 3), cone(B, D, w - 0.6, 3, 1.6), cone(D, E, 3, 1.7, 1)); } O.push(ell(c(1, 1.6), [19, 4.6, 21], hd, 5)); add('web', O, (q, n, v) => { const [f, u, r] = hd.inv(q), a = mod(atan2(r, f) / rad + 20 + 360, 43) - 21.5, rr = hypot(f, r); if (rr > 15 && abs(a) > 15 && u < 1.6) return { R: PINK, v: v - 0.02, cuts: C6 }; return skin(4)(q, n, v); }, { selfSeam: 4 }); }
  mk.eyN = c(10, EYU * k + 0.4, EYN + 4); mk.eyF = c(16, EYU * k + 0.4, -EYN - 1); mk.head = c(12, 10);
}
const p0 = (S) => !!S.p.hatAt;   // (its bell off, that arm of it comes up by the collar)
const ROOT = (S, r) => { const { ch, pel } = S; return r === 'N' ? V.mix(S.aN.el, S.aN.wr, 0.1) : r === 'F' ? V.mix(S.aF.el, S.aF.wr, 0.1) : r === 'a' ? ch.at(9, 21, 19) : r === 'b' ? ch.at(10, 23, -8) : r === 'c' ? ch.at(-10, 23, 10) : r === 'p' ? (p0(S) ? ch.at(11, 22, 4) : hatFrame(S).at(12, 18)) : r === 'leg' ? V.mix(S.lF.kn, S.lF.an, 0.3) : r[0] === 'o' ? S.hd.at(cos(r[1] * PI / 4) * 9, 1, sin(r[1] * PI / 4) * 11) : pel.at(0, 0, 0); };
function arms8(S, add, mk) { (S.p.ar || []).forEach((q, i) => { if (S.p.peek && !q.w2) return; const A = ROOT(S, q.r), B = [q.to[0], -q.to[1], q.to[2] || 0], fix = (d) => [d[0], -d[1], d[2] || 0], sd = V.unit(fix(q.s || [0.3, -1, 0.2])), P = curve(A, B, fix(q.out), fix(q.in), q.c ?? 0.6, sd, 16, q.k || 5.2); tentacle(add, 'arm_' + i, P, q.w || 7.4, sd, { sd: i, dv: q.dv ?? (/^(F|b|leg)$/.test(q.r) ? -0.1 : 0.02) }); mk['tip' + i] = P[P.length - 1]; mk['to' + i] = B; mk['hand' + i] = B; }); }
// its eyes, set by hand, 11 by 9: a lid, gold, and a bar across
const EY = {
  '': ['....RRRRR....', '..RRrrrrrRR..', '.RrrkkkkkrrR.', 'RrkkYYYyykkrR', 'RrkYYYyyyokrr', 'rkYkkkkkkkokr', 'rkYkkkkkkkokr', 'rrkYyyyyookrr', '.rkkyyookkrr.', '..rrkkkkkrr..', '....rrrrr....'],
  half: ['....RRRRR....', '..RRRRRRRRR..', '.RRRRRRRRRRR.', 'RRRRrrrrrRRRR', 'RrrrrrrrrrrrR', 'rkkkkkkkkkkkr', 'rkYkkkkkkkokr', 'rrkYyyyyookrr', '.rkkyyookkrr.', '..rrkkkkkrr..', '....rrrrr....'],
  shut: ['....RRRRR....', '..RRRRRRRRR..', '.RRRRRRRRRRR.', 'RRRRRRRRRRRRR', 'RRRrrrrrrrRRR', 'RrrrrrrrrrrrR', 'rkrrrrrrrrrkr', 'rkkrrrrrrrkkr', '.rkkkrrrkkkr.', '..rrkkkkkrr..', '....rrrrr....'],
  wide: ['...kkkkkkk...', '..kYYYYYyyk..', '.kYYYYYYyyok.', 'kYYYYYYYyyyok', 'kYYYYYYyyyyok', 'kYYkkkkkkyyok', 'kYYkkkkkkyyok', 'kYYYYyyyyyook', '.kYYyyyyyook.', '..kyyyyoook..', '...kkkkkkk...'],
  cross: ['....RRRRR....', '..RRrrrrrRR..', '.RrrrrrrrrrR.', 'RkkkrrrrrkkkR', 'RrrkkkrkkkrrR', 'rrrrrkkkrrrrr', 'rrrkkkrkkkrrr', 'rkkkrrrrrkkkr', '.rrrrrrrrrrr.', '..rrrrrrrrr..', '....rrrrr....'] };
const EC = { R: RED[3], r: RED[2], k: B2.ink[0], Y: GOLD[4], y: GOLD[3], o: GOLD[2] };
export const stamp = (L, x, y, M, K, ok) => M.forEach((l, j) => [...l].forEach((c, i) => { if (c === '.') return; const X = round(x) + i, Y = round(y) + j; if (X >= 0 && Y >= 0 && X < L.w && Y < L.h && (!ok || ok(X, Y))) L.d[Y * L.w + X] = num(K[c] || '#ff00ff'); }));
const eyesAt = (S, mk) => (L, Q) => { if (!S.p.two || !mk.eyN) return; for (const [o, far] of [[mk.eyF, 1], [mk.eyN, 0]]) { const M = EY[S.p.ey] || EY['']; stamp(L, o[0] + OX - 6, o[1] + OY - 6, far ? M.map((l) => l.slice(0, 5) + l.slice(7) + '..') : M, EC, (X, Y) => { const k = Y * W + X, g = Q.groups[Q.g[k]]; return g && g.name === 'mantle' ? true : !Q.g[k] || Q.z[k] < o[2] - 3; }); } };

// ---------------------------------------------------------------- painted
const STEP = stepUp([SUIT, HIDE, BRZ, JADE, COP, ROPE, LEAD, IRON, RED, OAK]), TRAIL = [B2.plate[3], B2.plate[4], B2.plate[5], B2.plate[6]];
export const spl = (P, t) => { const n = P.length - 1, i = clamp(floor(t), 0, n - 1), k = t - i, g = (j) => P[clamp(j, 0, n)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return [0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k * k + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k * k * k)); };
const STREAK = [[-0.5, 0.42, 1, 1], [-0.16, 0.1, 0.94, 2], [0.18, 0.3, 1, 2], [0.5, 0.56, 0.9, 1]];
function sweep(L, P, w, T, over) {
  const n = P.length - 1; STREAK.forEach(([o, a, b, th], m) => { const N = 420; for (let i = 0; i <= N; i++) { const k = i / N, t = a + (b - a) * k, q = spl(P, t * n), q2 = spl(P, min(1, t + 0.01) * n), q1 = spl(P, max(0, t - 0.01) * n), tx = q2[0] - q1[0], ty = q2[1] - q1[1], l = hypot(tx, ty) || 1, c = T[k < 0.4 ? 0 : k < 0.72 ? 1 : 2 + (m & 1)], h = k > 0.36 && k < 0.95 ? th : 1, X0 = floor(q[0] - ty / l * o * w) + OX, Y0 = floor(-(q[1] + tx / l * o * w)) + OY;
    for (let d = 0; d < h; d++) { const X = X0 + (abs(ty) > abs(tx) ? d : 0), Y = Y0 + (abs(ty) > abs(tx) ? 0 : d), z = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= OY || (!over && L.d[z])) continue; L.d[z] = num(c); } } });
}
// a hard crescent: its bright edge along the path, thickest two thirds of the way, nothing at either end. w: how thick; side: which way it is thick
function crescent(L, P, w, side) { const n = P.length - 1, N = 900, T = TRAIL; for (let i = 0; i <= N; i++) { const t = i / N, q = spl(P, t * n), q2 = spl(P, min(1, t + 0.01) * n), q1 = spl(P, max(0, t - 0.01) * n), tx = q2[0] - q1[0], ty = q2[1] - q1[1], l = hypot(tx, ty) || 1, h = w * sin(PI * t ** 1.7) ** 0.8; for (let d = 0; d < h; d += 0.6) { const X = round(q[0] - ty / l * d * side) + OX, Y = round(-(q[1] + tx / l * d * side)) + OY, u = d / h, z = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= OY || L.d[z]) continue; if (u > 0.55 && ((i >> 4) + round(d)) % 5 === 0) continue; L.d[z] = num(T[u < 0.22 ? 3 : u < 0.5 ? 2 : u < 0.78 ? 1 : 0]); } } }
const hung = (mk, h, k) => { const at = h.t !== undefined ? mk['to' + h.t] : mk['hand' + h.h], f = frameOf(at, h.y ?? 34, h.a || 0, [0, 0, 0], h.r || 0); return frameOf(f.at(0, -k, 0), h.y ?? 34, h.a || 0, [0, 0, 0], h.r || 0); };
export function diver(p) {
  const S = solve(p), G = [], mk = {}, add = (name, solids, mat, o = {}) => G.push({ name, solids, mat, eps: 0.5, ao: 0.44, cast: 0.16, ...o }), man = !p.oct || p.suit;
  if (man && p.heap) slump(S, add, mk); else if (man) { legs(S, add); body(S, add, mk); arm(S, S.aF, 'F', 1, add, mk); arm(S, S.aN, 'N', 0, add, mk); } if (p.two && !p.empty) { beast(S, add, mk); arms8(S, add, mk); } if (p.hatAt !== 'off') helm(S, add, mk);
  if (p.an) { const o = p.an.o ? [p.an.o[0], -p.an.o[1], p.an.o[2] || 0] : p.an.t !== undefined ? mk['to' + p.an.t] : mk['hand' + p.an.h], a = p.an.a * rad, z = (p.an.z || 0) * rad, D = V.unit([cos(a) * cos(z), -sin(a) * cos(z), sin(z)]), m = anchorAt(add, o, D, p.an.at ?? 44, p.an.r ?? 40); mk.anRing = m.ring; mk.anFoot = m.foot; mk.anA = m.tipA; mk.anB = m.tipB; }
  const fr1 = (h) => (h.o ? frameOf([h.o[0], -h.o[1], h.o[2] || 0], h.y ?? 34, h.a || 0, [0, 0, 0], h.r || 0) : hung(mk, h, 48)), hb = p.hb === 'back' ? (man ? frameOf(S.ch.at(-19 - p.puff * 9, -13, 2), p.yaw + p.twist, p.lean + p.bend + 10) : null) : p.hb ? fr1(p.hb) : null, hc = p.hc ? fr1(p.hc) : null, hl = p.hl ? hung(mk, p.hl, 15) : null;
  if (hb) canons(add, 'canonsB', hb, 43, 0.9); if (hc) canons(add, 'canonsC', hc, 43, 0.9); if (hl) canons(add, 'canonsL', hl, 13, 0.36); if (hb) mk.bell = hb.at(0, 0, 0); if (hc) mk.bellC = hc.at(0, 0, 0);
  return { S, G, mk, sheets: (Q) => { const cv = { W, H, OX, OY }; if (p.hatAt !== 'off') bell(Q, 'helm', p.two ? hatFrame(S) : S.hd, RB, HB, { sd: 1 }, cv); if (hb) bell(Q, 'carried', hb, 24, 44, { sd: 8, green: 0.6 }, cv); if (hc) bell(Q, 'other', hc, 24, 44, { sd: 11, green: 0.6 }, cv); if (hl) bell(Q, 'rung', hl, 8, 13, { sd: 3, gold: 1 }, cv); if (man && p.flat < 0.9) little(Q, S, mk); }, post: (L, Q) => { if (!p.empty) eyesAt(S, mk)(L, Q); } };
}
// where a thing is in a pose, with nothing painted
export const tipOf = (p) => diver({ ...BASE, ...p }).mk;
export function finish(B, o = {}) {
  const Q = new Pic().cast(B.G); B.sheets(Q); Q.shade().tidy(2).seams(1.8); const L = new Img(W, H); Q.bake(L); rim(L, STEP); for (let k = OY * W; k < L.d.length; k++) L.d[k] = 0; settle(L); B.post(L, Q); L.outline(OUTLINE); for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0; for (const [pts, w, T, over, side] of o.smear || []) if (side) crescent(L, pts, w, side); else sweep(L, pts, w, T || TRAIL, over); return { L, Q };
}
export const KEYS = ['handN', 'handF', 'crown', 'hose', 'glass', 'chest', 'head', 'anRing', 'anFoot', 'anA', 'anB', 'bell', 'bellC', 'tip0', 'tip1', 'tip2', 'tip3'];
export function paint(p) { const B = diver({ ...BASE, ...p }), { L } = finish(B, { smear: p.smear }), at = {}; for (const k of KEYS) if (B.mk[k]) at[k] = [round(B.mk[k][0]), round(B.mk[k][1])]; return { layers: { body: L }, at }; }
