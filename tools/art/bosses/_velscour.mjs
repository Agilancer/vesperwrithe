// Velscour: what all his forms have in common (docs/VELSCOUR.md). His FACE, the face of his projection at the drawbridge
// (tools/art/packs/gatescene.mjs) in the round and at any size: long and gaunt, the nose a blade, the jaw heavy, a crown of
// points with a stone at the brow, two ringed horns that sweep back and up and come forward over it, black hair to the
// shoulder with a lock before the ear. However big he makes himself, it is always that face. And his STUFFS: the pale skin,
// the hair, the horn, the gold, the cloak, the black glass, the fire of it, the red of a mouth.
// Built on the solids engine (_solid.mjs). Skipped by tools/bake_packs.mjs (the leading underscore).
import { C, clamp, lerp } from '../px.mjs';
import { LIGHT } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, rad } from './_solid.mjs';
import { crack, noise } from './_figure.mjs';

const { sin, cos, abs, hypot, max, min, PI, atan2 } = Math;
export const SKIN = PAL.BOSSES_4.velSkin, ARM = PAL.BOSSES_4.velArmour, CLOAK = PAL.BOSSES_4.velCloak, VIO = PAL.BOSSES_4.violetFire, GLASS = PAL.BOSSES_4.obsidian, HAIR = PAL.PHOBOS.black, HORN = PAL.BOSSES_4.blackPlate, GOLD = PAL.ENV.gold, FL = PAL.ENV.flame, RED = PAL.ARMS.crimson, TOOTH = PAL.ARMS.ivory, FLESH = PAL.ZOMBIE.fleshB, LINE = PAL.PHOBOS.blood, SCAR = PAL.FOES_BEASTS.batSkin;
const cuts = (R, a = 0.12, b = 0.94) => R.slice(1).map((_, i) => a + (b - a) * Math.pow(i / Math.max(1, R.length - 2), 0.92));
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]); export const glint = (n, k) => max(0, V.dot(n, HV)) ** k;
const K_ = new Map(); const cutOf = (R) => { let c = K_.get(R); if (!c) K_.set(R, (c = cuts(R))); return c; };
// a stuff: its ramp, how wet it looks, how much darker it is laid, and what is drawn on it (fn(q, n, v) -> steps down or up)
export const stuff = (R, o = {}) => (q, n, v) => { const l = o.line ? o.line(q, n, v) : 0; return { R, v: v * (o.k ?? 1) + (o.dv || 0) + (o.sp ? glint(n, o.w || 24) * o.sp : 0), cuts: o.cuts || cutOf(R), d: l || 0, fix: !!l }; };
export const glow = (R, i) => (q, n, v) => ({ R, v, i: typeof i === 'function' ? i(q, n, v) : i, fix: 1 });
// black glass: planes, a hard light on their edges, the violet deep in it
export const glassy = (o = {}) => (q, n, v) => { const [d, id] = crack(q[0] * 0.9 + q[2] * 0.5, q[1] * 0.9 - q[2] * 0.3, o.size ?? 11, o.seed ?? 5), g = glint(n, 14); if (d < 0.7) return { R: GLASS, v, i: id > 0.5 ? 5 : 1, fix: 1 }; if (o.lit && id < o.lit) return { R: VIO, v, i: id < o.lit * 0.4 ? 2 : id < o.lit * 0.75 ? 1 : 0, fix: 1 }; return { R: GLASS, v: v * 0.8 + (id - 0.5) * 0.34 + g * 0.5 + (o.dv || 0), cuts: cutOf(GLASS) }; };

export const MOODS = {   // inner brow drop, outer brow, how far the lids stand open, the mouth's corners
  calm: { in: 0.2, out: 0.4, lid: 0.5, m: 0.2 }, hard: { in: -1.2, out: 1, lid: 0.62, m: -0.8 }, rage: { in: -2.2, out: 2.2, lid: 1, m: -1.4 }, wide: { in: 1.4, out: 1.2, lid: 1.35, m: 0 }, hurt: { in: 1.9, out: -1.1, lid: 0.7, m: -1.7 }, glad: { in: -0.8, out: 1.8, lid: 0.8, m: 1.6 }, shut: { in: 0.2, out: 0, lid: 0, m: -0.3 } };

// The head. fr: its axes (frameOf), the origin where skull and jaw hinge meet; k: px to a unit (chin to crown is 25 units).
// add(name, solids, mat, extra). o: jaw 0..34 degrees, mood, yaw etc. of fr for the jaw's own turning; crown 0..1 its
// size; horn 0..1.6; hair 0..1.6 its length, blow (degrees it is carried back); fang; hot: fire in the throat; gore: skin's own
// marks; weep: glass runs from the eyes; bare: no hair; eyes: the ramp they burn in
// nose [ridge f, u, tip f, u, girth], ridge: how heavy the brow, lidk: how wide the eye, chin [f, u, size]: one of him apart from another
export function face(add, fr, k, o = {}) {
  const M0 = MOODS[o.mood || 'calm'], M = o.lidk ? { ...M0, lid: M0.lid * o.lidk } : M0, NS = o.nose || [12.2, -0.6, 15.6, -3.9, 1], RG = o.ridge || 1, CH = o.chin || [9, -12, 1], P = o.pre || '', at = (f, u, r = 0) => fr.at(f * k, u * k, r * k), inv = (q) => V.mul(fr.inv(q), 1 / k), K = (a, b, ra, rb, s = 0) => cone(a, b, ra * k, rb * k, s * k), E = (c, r, s = 0, f = fr) => ell(c, r.map((q) => q * k), f, s * k);
  const ja = (o.jaw || 0) * rad, hinge = [-1.6, -1.2], J = (f, u, r = 0) => { const a = f - hinge[0], b = u - hinge[1]; return at(hinge[0] + a * cos(ja) + b * sin(ja), hinge[1] - a * sin(ja) + b * cos(ja), r); }, big = k > 2.2, ex = (e) => ({ eps: max(0.35, k * 0.16) * (e || 1), ao: 0.6, selfSeam: max(2.4, k * 1.1) }), R = o.skin || SKIN, dv = o.dv || 0;
  // the skin of it: lines of the brow, the bag under the eye, the furrow from nose to mouth; at size, veins
  const lines = (q) => { const [f, u, r] = inv(q), a = abs(r); if (!big) return 0;
    if (f > 3 && a < 5.2 && u > 5 && u < 8.4) { const w = (u + sin(r * 0.9) * 0.24 + 40) % 1.25; if (w < 1.3 / k) return -1; }
    { const d = abs(hypot((f - 8.6) * 0.8, (a - 3.7)) - 3.2); if (u < 0.6 && u > -2.6 && d < 0.75 / k && f > 5) return -1; }
    { const t = clamp((-3.6 - u) / 4.4), x = lerp(2.2, 4.2, t); if (u < -3.4 && u > -8.2 && abs(a - x) < 0.8 / k && f > 5.4) return -2; }
    if (o.veins) { const n = abs(noise(f * 0.34 + r * 0.2, u * 0.34 + 7, 3) - 0.5); if (n < 0.022 * o.veins && u > -1) return -1; } return 0; };
  const skin = stuff(R, { sp: 0.1, w: 16, dv, line: (q) => lines(q) }), brow = (s) => [at(9.3, 3.5 + M.in, 0.9 * s), at(7.9, 3.7 + M.out, 5.5 * s)];
  const holes = [1, -1].map((s) => E(at(9, 1.1, 3.6 * s), [3.6, 1.2 + M.lid * 1.2, 2.5])), skull = [E(at(-2.4, 4.6), [10.6, 9.6, 8.3]), E(at(3.6, -1.2), [6.4, 8.8, 6], 3), K(at(6.4, 7), at(7, 3), 3.4, 3, 2),
    ...[1, -1].flatMap((s) => [K(...brow(s), 1.5 * RG, 1.2 * RG, 1.2), K(at(7.2, -1.5, 5), at(-0.6, 0.6, 7.7), 1.7, 1.5, 1.6), K(at(5.6, -6.6, 3.4 * s), at(6.8, -2, 4.2 * s), 1.2, 1, 2), K(at(0.8, -1.4, 6.4 * s), at(0.8, -5.8, 5.6 * s), 1.6, 1.2, 1.6)]),
    K(at(8.4, 3.2), at(NS[0], NS[1]), 1.3 * NS[4], 1.25 * NS[4], 1.2), K(at(NS[0], NS[1]), at(NS[2], NS[3]), 1.25 * NS[4], 0.62 * NS[4], 0.8), K(at(NS[2] - 0.4, NS[3] - 0.1), at(9.4, -4.8), 0.7 * NS[4], 1.3, 0.8), ...[1, -1].map((s) => E(at(10.6, -4.1, 1.5 * s * NS[4]), [1.9, 1.2 * NS[4], 1.1 * NS[4]], 0.8)), K(at(8.7, -6.4, -2.6), at(8.7, -6.4, 2.6), 1.15, 1.15, 1.2), K(at(9.6, -6.2, -0.6), at(9.6, -6.2, 0.6), 1, 1, 1)];
  add(P + 'skull', skull, skin, { holes: [...holes, ...[1, -1].map((s) => E(at(3.6, -5.6, 7.4 * s), [3.2, 3.6, 1.9])), ...[1, -1].map((s) => E(at(11.4, -5.1, 1.2 * s), [0.9, 0.6, 0.6]))], ...ex() });
  if (o.ears !== 0) for (const s of [1, -1]) add(P + 'ear' + s, [K(at(-2, 0.2, 8), at(-6.4, 6.2, 10), 1.9, 0.35), E(at(-2.4, 0.4, 8.2 * s ? 8.2 : 0), [1.4, 2.4, 1])].map((q) => q).slice(0, 1).map(() => K(at(-2, 0.2, 8 * s), at(-6.6, 6.4, 10 * s), 1.9, 0.35)), skin, ex());
  // the eyes: coals set deep, a lid over each by his temper; shut, a line
  const EY = o.eyes || FL; for (const s of [1, -1]) { if (M.lid > 0) add(P + 'eye' + s, [E(at(7.3, 1, 3.7 * s), [2.1, 0.7 + M.lid * 1.1, 2.1])], glow(EY, (q) => { const [f, u, r] = inv(q), d = hypot((abs(r) - 3.5) / 1.5, (u - 1) / (0.4 + M.lid * 0.7)); void f; return clamp((d < 0.5 ? EY.length - 1 : d < 0.95 ? EY.length - 2 : EY.length - 3), 0, EY.length - 1); }), { noShadow: true, eps: 0.4 });
    else add(P + 'eye' + s, [E(at(7.2, 0.9, 3.7 * s), [2.4, 1.7, 2.3])], (q, n, v) => { const u = inv(q)[1]; return { R, v: v - 0.04 + dv, cuts: cutOf(R), d: abs(u - 0.4) < 0.5 / k + 0.12 ? -3 : 0, fix: 1 }; }, { eps: 0.4 }); }
  // the brows are hair, and say what he feels
  if (k > 1.3) add(P + 'brows', [1, -1].map((s) => { const [a, b] = brow(s), l = [0.5, 1.3, 0]; return K(V.add(a, V.add(V.mul(fr.F, l[0] * k), fr.U, l[1] * k)), V.add(b, V.add(V.mul(fr.F, 0.2 * k), fr.U, 1.5 * k)), 0.95, 0.45); }), stuff(HAIR, { dv: -0.1 }), { eps: 0.4 });
  // the jaw: its own bone, hung at the hinge; the lip; the teeth, longer as he grows
  const mc = M.m; add(P + 'jaw', [...[1, -1].flatMap((s) => [K(J(-1.4, -1.6, 6.2 * s), J(-0.6, -7.8, 5.9 * s), 1.7, 1.8, 0), K(J(-0.6, -7.8, 5.9 * s), J(7.8, -12.2, 2.4 * s), 1.8, 1.7, 1), K(J(0.6, -6.4, 5 * s), J(6.6, -9.4, 3.2 * s), 1.7, 1.4, 2)]), E(J(CH[0], CH[1], 0), [2.3 * CH[2], 2.2 * CH[2], 2.7 * CH[2]], 1.8), K(J(8.9, -8.9, -2.4), J(8.9, -8.9, 2.4), 0.85, 0.85, 1), K(J(8.6, -9.4, 0), J(8.9, -11.4, 0), 1.7, 1.4, 1.2), E(J(3.6, -10.8, 0), [5.6, 1.7, 4.6], 2)], skin, { ...ex(), ao: 0.66 });
  void mc; const th = o.fang ?? 0, open = (o.jaw || 0) > 5;
  if (open) { add(P + 'maw', [E(at(2.4 - o.jaw * 0.03, -7.4 - o.jaw * 0.09), [4.6, 1 + o.jaw * 0.13, 3.9])], (q, n, v) => { const [f, u, r] = inv(q); if (o.hot) { const h = 1.1 - hypot((u + 8) / (3 + o.jaw * 0.2), r / 4) + noise(u * 0.8, r * 0.8, 2) * 0.4 + o.hot * 0.4; return { R: FL, v, i: h > 1.3 ? 4 : h > 1 ? 3 : h > 0.7 ? 2 : 1, fix: 1 }; } void f; return { R: RED, v: v * 0.6, i: u < -7.6 - o.jaw * 0.1 ? 1 : 0, fix: 1 }; }, { noShadow: true, eps: 0.4 });
    const T = []; for (let i = 0; i < 8; i++) { const t = (i - 3.5) / 3.5, r = t * 3.3, f = 9.1 - t * t * 2.4, up = (i === 1 || i === 6 ? 2.2 + th * 1.8 : 1.4 + th * 0.5), lo = (i === 1 || i === 6 ? 1.9 + th * 1.5 : 1.2 + th * 0.5); T.push(K(at(f, -6.9, r), at(f + 0.2, -6.9 - up, r), 0.62, 0.22)); T.push(K(J(f, -8.7, r * 0.96), J(f + 0.2, -8.7 + lo, r * 0.96), 0.6, 0.22)); } add(P + 'teeth', T, stuff(TOOTH, { dv: 0.06 }), { eps: 0.35, selfSeam: 1 });
    if (big && !o.hot) add(P + 'tongue', [K(J(1, -9.4), J(6, -9.6), 1.5, 1.2), K(J(6, -9.6), J(8.4, -8.6 + (o.lick || 0), 0.2), 1.2, 0.8, 1)], stuff(RED, { dv: -0.05, sp: 0.2 }), { eps: 0.5 }); }
  else if (big) add(P + 'mouth', [K(at(9.5, -7.55 + mc * 0.1, 0), at(7.8, -7.5 + mc * 0.55, 3.4), 0.3, 0.26), K(at(9.5, -7.55 + mc * 0.1, 0), at(7.8, -7.5 + mc * 0.55, -3.4), 0.3, 0.26)], glow(R, 0), { eps: 0.4, noShadow: true });
  if (o.weep) for (const s of [1, -1]) add(P + 'tear' + s, [K(at(9, -0.4, 3.9 * s), at(8.3, -4.4, 4.5 * s), 0.55, 0.7), K(at(8.3, -4.4, 4.5 * s), at(7.8, -8 - o.weep * 2, 4.5 * s), 0.7, 0.95)], glassy({ size: 6, lit: 0.3 }), { eps: 0.4 });
  hairAnd(add, fr, k, o, at, inv, K, E, P, ex);
  return { at, inv, J, mouth: at(11, -8 - (o.jaw || 0) * 0.08), eyes: [at(9.4, 1, 3.6), at(9.4, 1, -3.6)], top: at(0, 15) };
}
// a curve through points [f, u, r, radius], in n round-ended lengths
export const curl = (at, pts, n, k, s = 0) => { const g = (t) => { const f = t * (pts.length - 1), i = min(pts.length - 2, Math.floor(f)), u = f - i, q = (j) => pts[clamp(j, 0, pts.length - 1)], cr = (d) => { const [a, b, c, e] = [q(i - 1)[d], q(i)[d], q(i + 1)[d], q(i + 2)[d]]; return 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - e) * u * u + (3 * b - a - 3 * c + e) * u * u * u); }; return [cr(0), cr(1), cr(2), max(0.05, cr(3))]; }, O = []; let a = g(0); for (let i = 1; i <= n; i++) { const b = g(i / n), c = cone(at(a[0], a[1], a[2]), at(b[0], b[1], b[2]), a[3] * k, b[3] * k, s * k); c.t0 = (i - 1) / n; O.push(c); a = b; } return O; };
function hairAnd(add, fr, k, o, at, inv, K, E, P, ex) {
  const big = k > 2.2, hr = o.hair ?? 1, bl = (o.blow || 0) * rad, hk = o.horn ?? 1, ck = o.crown ?? 1;
  // the hair: drawn back from the brow under the crown, heavy sheaves of it to the shoulder, a lock before each ear
  if (hr) { const S = [], down = (f, u, r, L, w, d = 0) => { const q = [f, u, r], p = (t, x) => [f + x - sin(bl) * L * t * (0.7 + 0.3 * t), u - cos(bl) * L * t, r * (1 + 0.05 * sin(t * 3)) + d], A = [q, p(0.3, -0.8), p(0.62, -0.3), p(0.86, -0.9), p(1, 0.2)], ww = [w, w * 1.08, w, w * 0.72, w * 0.2]; return [0, 1, 2, 3].map((i) => K(at(...A[i]), at(...A[i + 1]), ww[i], ww[i + 1], 0.9)); };
    for (const s of [1, -1]) { for (let i = 0; i < 6; i++) { const t = i / 5, f = lerp(-3.4, -11.6, t), r = lerp(8.4, 1.4, t * t); S.push(...down(f, 7 - t, r * s, (27 - (i % 3) * 2.6) * hr, 2.4)); } S.push(...down(1.4, 7.6, 7.7 * s, (20 + (s > 0 ? 1.4 : 0)) * hr, 1.35, 0.5 * s)); }
    S.push(E(at(-3.4, 8.4), [10, 6.4, 8.6], 1.5)); const str = (q, n) => { const [f, u, r] = inv(q); void n; const a = atan2(r, f + 3) * 9 + sin(u * 0.24) * 0.5, w = ((a * (big ? 1.1 : 0.7)) % 2 + 2) % 2; return w < (big ? 0.42 : 0.5) ? -1 : 0; };
    add(P + 'hair', S, stuff(HAIR, { sp: 0.5, w: 9, line: str, k: 1.05 }), { ...ex(), ao: 0.7, keep: (x, y, z) => { const [f, u] = inv([x, y, z]); return !(f > 2.6 && u > 3 && u < 9.6 && f < 12 && abs(inv([x, y, z])[2]) < 6.6); } }); }
  // the crown: a hoop, tall points, the stone. It has never been made to fit him any bigger
  if (ck) { const R0 = (a, d = 0, u = 0) => at(cos(a) * (9.9 * ck + d) - 2.2 + (o.tip || 0), 9.7 + cos(a) * -0.7 + u, sin(a) * (8.9 * ck + d)), H = [], n = 20; for (let i = 0; i < n; i++) for (const u of [0, 1.7]) H.push(K(R0((i / n) * 2 * PI, 0, u), R0(((i + 1) / n) * 2 * PI, 0, u), 1.05, 1.05, 0.5));
    const gold = (q, n, v) => { const u = inv(q)[1]; return { R: GOLD, v: v * 0.92 + glint(n, 18) * 0.3, cuts: cutOf(GOLD), d: big && abs(u - 10.5 + inv(q)[0] * 0.07) < 0.24 ? -1 : 0 }; }; add(P + 'hoop', H, gold, { eps: max(0.4, k * 0.14) });
    const N = 10, T = []; for (let i = 0; i < N; i++) { const a = ((i + 0.5) / N) * 2 * PI, h = (i % 2 ? 4.4 : 7.4) * (0.8 + 0.2 * ck), b = R0(a, 0, 2.2); T.push(K(b, R0(a, 0.7, 2.2 + h), 1.5, 0.18, 0)); T.push(E(R0(a, 0.6, 2.4), [1.5, 1.2, 1.5], 0.4)); } add(P + 'points', T, gold, { eps: max(0.35, k * 0.12), selfSeam: 2.4 });
    add(P + 'stone', [E(R0(0, 1.1, 1), [1.2, 1.9, 1.6])], (q, n, v) => ({ R: o.eyes || FL, v: v * 0.8 + 0.2 + glint(n, 10) * 0.5, cuts: [0.1, 0.24, 0.42, 0.62, 0.86] }), { eps: 0.4 }); }
  // the horns: out from behind the crown, back, up, over and forward; ringed all the way
  if (hk) for (const s of [1, -1]) { const h = curl(at, [[-5, 8.4, 6 * s, 3.4], [-12.4, 12, 8.4 * s, 3.5], [-18, 21, 10 * s, 3.1], [-17.4, 31.6, 10.4 * s, 2.5], [-9.6, 39.4, 9.6 * s, 1.8], [0.6, 41.6, 8 * s, 1], [8.4, 39.8, 6.4 * s, 0.25]].map(([f, u, r, w]) => [-5 + (f + 5) * hk, 8.4 + (u - 8.4) * hk, r * (0.8 + 0.2 * hk), w * (0.6 + 0.4 * hk)]), big ? 26 : 16, k, 0);
    const own = (q) => { let b = 1e9, t = 0; for (const c of h) { const p = V.sub(q, c.a), w = clamp(V.dot(p, c.d) / c.l2), d = hypot(p[0] - c.d[0] * w, p[1] - c.d[1] * w, p[2] - c.d[2] * w); if (d < b) { b = d; t = c.t0 + w / h.length; } } return t; };
    add(P + 'horn' + s, h, stuff(HORN, { sp: 0.3, w: 14, k: 1.05, dv: 0.02, line: (q) => { const t = own(q) * 24, w = t - Math.floor(t); return t < 21 && w < (big ? 0.2 : 0.3) ? -2 : t < 21 && w < (big ? 0.36 : 0) ? 1 : 0; } }), { eps: max(0.4, k * 0.16), selfSeam: 4 }); }
}
void box; void frameOf; void C; void VIO; void LINE; void SCAR; void FLESH; void CLOAK; void ARM;
// A great hand (the bigger forms'): a soft palm, a pad under the thumb, four fingers of three bones and a thumb, a nail like
// a shovel or a claw on each. w: the wrist; D: the way the fingers go; N: the way the palm looks; c: 0 open .. 1 a fist;
// k: px to a unit (a palm is 11 across). fan: how far they are spread; fat: their girth. Gives [flesh solids, nail solids].
export function great(w, D, N, c, k, o = {}) {
  const X = V.unit(V.cross(D, N)), at = (d, s, n) => V.add(V.add(V.add(w, D, d * k), X, s * k), N, n * k), fr = { F: D, U: X, N }, f = o.fat ?? 1, fan = o.fan ?? 0.12, O = [ell(at(5.6, 0, 0), [7 * k, 6.4 * k, 3.4 * k], fr, 2), ell(at(4.4, -3.6, 1.4), [4.6 * k, 3 * k, 3 * k], fr, 3), ell(at(4.4, 3.4, 1), [5 * k, 3 * k, 2.8 * k], fr, 3)], NL = [], ro = (a, b, t) => V.unit(V.add(V.mul(a, cos(t)), b, sin(t)));
  const digit = (b, d, L, r, a, nail) => { let p = b, t = a[0]; const J = [p]; for (let j = 0; j < 3; j++) { const q = V.add(p, ro(d, N, t), L * [0.42, 0.33, 0.27][j]); O.push(cone(p, q, r * [1.06, 0.96, 0.88][j], r * [0.98, 0.9, 0.72][j], j ? 0.6 : 2)); p = q; J.push(p); t += a[j + 1] || 0; } const e = ro(d, N, a[0] + a[1] + (a[2] || 0)), up = V.unit(V.add(V.mul(N, -1), e, V.dot(N, e))); NL.push(cone(V.add(V.add(p, e, -r * 0.5), up, r * 0.45), V.add(V.add(p, e, nail * k), up, -r * 0.1), r * 0.66, 0.25, 0)); return J; };
  for (let i = 0; i < 4; i++) { const s = (i - 1.5) * 3.05, L = [11.4, 13, 12.4, 9.8][i] * k * (o.long ?? 1), d = V.unit(V.add(D, X, (i - 1.5) * fan * 2 * (1 - c))); digit(at(10.6 - abs(i - 1.4) * 0.7, s, 0.2 - c * 0.4), d, L, 1.72 * k * f, [0.1 + 1.36 * c, 0.16 + 1.5 * c, 0.1 + 1.1 * c], o.nail ?? 3); }
  digit(at(3.4, -5, 1.4), V.unit(V.add(V.mul(D, 0.6 + c * 0.3), X, -0.9 + c * 0.7)), 9.6 * k * (o.long ?? 1), 1.95 * k * f, [0.3 + 0.7 * c, 0.2 + 0.4 * c, 0.2], (o.nail ?? 3) * 0.8);
  return [O, NL];
}

// The way a great hand or a fist came, in front of the arm that swung it: a swathe as wide as the thing itself (R px either
// side of its line), nothing at the tail, combed into long streaks that open out the older they are; hard tones, the
// lightest at the hand. pts: [[x, height] ...], tail to hand, ending at the hand's near edge
export function swathe(L, pts, R, OX, OY, tones = [VIO[1], VIO[2], VIO[3], VIO[4], VIO[5]]) {
  const at = (t) => { const f = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i, q = (j) => pts[clamp(j, 0, pts.length - 1)], [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; return [0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * u + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * u * u + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * u * u * u)); };
  let len = 0; for (let i = 1; i < pts.length; i++) len += hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); const N = Math.ceil(len * 2), num = (c) => (typeof c === 'number' ? c : C(c)), T = tones.map(num);
  for (let i = 0; i <= N; i++) { const t = i / N, [x, h] = at(t), [x2, h2] = at(Math.min(1, t + 0.01)), [x1, h1] = at(Math.max(0, t - 0.01)), l = hypot(x2 - x1, h2 - h1) || 1, nx = -(h2 - h1) / l, nh = (x2 - x1) / l, w = R * Math.min(1, (t * 1.25) ** 1.5) * Math.min(1, Math.sqrt((1 - t) * 6 + 0.02));
    for (let k = -w; k <= w; k += 0.5) { const a = k / R, lane = Math.round((a + 1) * R / 3.2), die = ((lane * 37 + 11) % 17) / 17 * 0.62 * (0.5 + abs(a) * 0.5) + (lane % 3 === 1 ? 0.1 : 0); if (t < die) continue; const g = clamp((t - die) / (1 - die)), e = g * T.length * (1 - abs(a) * 0.3), c = T[clamp(Math.floor(e), 0, T.length - 1)], X = Math.round(OX + x + nx * k), Y = Math.round(OY - h - nh * k); if (X >= 0 && Y >= 0 && X < L.w && Y < L.h) L.d[Y * L.w + X] = c; } }
}
// A made thing turned over in the plane of the picture (it is the solid that is turned, and looked at again; never the
// bitmap): groups, how far (degrees, clockwise), about which point. What is drawn on it goes round with it
export function turned(G, deg, [px, py]) {
  const c = cos(deg * rad), s = sin(deg * rad), P = (p) => [px + (p[0] - px) * c - (p[1] - py) * s, py + (p[0] - px) * s + (p[1] - py) * c, p[2]], Q = (p) => [px + (p[0] - px) * c + (p[1] - py) * s, py - (p[0] - px) * s + (p[1] - py) * c, p[2]], R = (v) => [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]];
  const one = (q) => ({ ...q, c: P(q.c), ...(q.a ? { a: P(q.a), d: R(q.d) } : { A: R(q.A), B: R(q.B), D: R(q.D) }) });
  return G.map((g) => ({ ...g, solids: g.solids.map(one), ...(g.holes ? { holes: g.holes.map(one) } : {}), ...(g.keep ? { keep: (x, y, z) => g.keep(...Q([x, y, z])) } : {}), ...(g.bump ? { bump: (x, y, z) => g.bump(...Q([x, y, z])) } : {}), mat: (p, n, v) => g.mat(Q(p), n, v) }));
}

// his cup: c the bottom of its bowl, d which way its mouth looks, wine: is there any in it. What he drinks from is what he throws
export function goblet(c, d, wine) {
  const U = V.unit(d), f0 = V.cross(U, [0, 0, 1]), F = V.unit(V.dot(f0, f0) < 0.01 ? [1, 0, 0] : f0), fr = { F, U, N: V.cross(F, U) }, at = (t) => V.add(c, U, t), up = (q) => V.dot(V.sub(q, c), U), g = (dv) => stuff(GOLD, { dv });
  return [
    { name: 'cupb', solids: [ell(at(15), [12, 17, 12], fr)], keep: (x, y, z) => up([x, y, z]) < 17, mat: (q, n, v) => { const t = up(q); return g(t > 5.5 && t < 8.5 ? -0.08 : 0.13)(q, n, v); }, eps: 0.4 },
    { name: 'cupr', solids: [ell(at(17), [12.8, 1.7, 12.8], fr)], mat: g(0.2), eps: 0.4 },
    { name: 'cupw', solids: [ell(at(17.6), [9.8, 1.5, 9.8], fr)], mat: (q, n, v) => ({ ...stuff(RED, { dv: wine ? 0.05 : -0.3 })(q, n, v) }), eps: 0.4 },
    { name: 'cups', solids: [cone(at(-13), at(0), 2.2, 2.6, 1), ell(at(-6), [4, 2.6, 4], fr), ell(at(-14), [8.6, 2.2, 8.6], fr)], mat: g(0.1), eps: 0.4 },
  ];
}
