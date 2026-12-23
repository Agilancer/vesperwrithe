// Velscour, the Larger: the second of his five forms (docs/VELSCOUR.md). A thing on four limbs as big as a wagon, half ram,
// half bat: a cage of ribs with a furnace in it, forearms like a digger's, a ridge of black glass burst out along the spine,
// wings, a tail; the breastplate that no longer goes round him hangs from one strap, and his cloak is a rag at his throat.
// The face is still his, stretched to fit; the crown is not. tools/art/bosses/spire.mjs bakes it. Skipped by tools/bake_packs.mjs.
// Space: x right, y down, z toward the eye, feet on y = 0, facing +x.
import { clamp, lerp } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim, smear } from './_figure.mjs';
import { face, swathe, stuff, glint, glow, curl, glassy, SKIN, CLOAK, VIO, HAIR, HORN, GOLD, FL, RED, FLESH, GLASS } from './_velscour.mjs';
const { sin, cos, abs, hypot, max, min, PI } = Math;
export const W = 620, H = 400, OX = 300, OY = 372;
const Pic = stage(W, H, OX, OY), IRN = PAL.BOSSES_4.sable;

// ---------------------------------------------------------------- the pose
// ch, hp: the ribcage's middle and the pelvis [x, height]; yaw; roll of the trunk; nk: the head from the cage's fore end
// [x, up]; hd, hy the head's pitch and turn; mood, jaw, hot; hN, hF: the hands [x, height, z]; cN, cF how far shut; dN, dF
// the way they point; fN, fF: the hind feet [x, lift]; tail: [[x, height] ...] from the pelvis; wN, wF: a wing as the Dark
// Lord's; heat: the furnace; breath
export const BASE = { ch: [30, 124], hp: [-64, 96], yaw: 24, nk: [54, 2], hd: 6, hy: -6, hr: 0, mood: 'hard', jaw: 6, hot: 0, hN: [72, 30, 46], hF: [102, 30, -34], cN: 0.3, cF: 0.3, dN: [0.8, -0.35, 0.5], dF: [0.9, -0.35, 0.35], fN: [-66, 0], fF: [-38, 0], tail: [[-34, 6], [-72, -14], [-104, -44], [-134, -40], [-150, -14]], wN: null, wF: null, heat: 0.4, breath: 0, legs: 1, tw: 0, stuck: 0 };
export const P = (o) => ({ ...BASE, ...o });
export const WING = { foldN: { w: [-36, 58], t: [[-120, 44], [-128, 6], [-104, -24], [-66, -34]] }, foldF: { w: [-10, 66], t: [[-78, 78], [-96, 44], [-80, 12], [-46, -8]] } };
const HIDE = PAL.BOSSES_4.velArmour, TUSK = PAL.BOSSES_4.velHair;
// his hide: near black, violet in the light, the muscle under it wet; and where it has split, the pale of him
const flesh = (o = {}) => (q, n, v) => { if (o.pale) return pale(o)(q, n, v); const a = noise(q[0] * 0.05 + 4, q[1] * 0.05 + q[2] * 0.03, 11), s = o.line ? o.line(q, n) : 0, h = noise(q[0] * 0.22 + q[1] * 0.1, q[1] * 0.07 - q[0] * 0.05, 31) > 0.78 ? -1 : 0; return { R: HIDE, v: v * 0.92 + (a - 0.5) * 0.16 + glint(n, 10) * 0.42 + (o.dv || 0) - 0.02, cuts: [0.16, 0.34, 0.54, 0.76, 0.98], d: s || h, fix: !!s }; };
const pale = (o = {}) => (q, n, v) => { const a = noise(q[0] * 0.05 + 4, q[1] * 0.05 + q[2] * 0.03, 11), s = o.line ? o.line(q, n) : 0, vein = abs(noise(q[0] * 0.06, q[1] * 0.05 + q[2] * 0.05, 12) - 0.5) < 0.014 ? -1 : 0; return { R: FLESH, v: v * 0.96 + (a - 0.5) * 0.14 + glint(n, 14) * 0.12 + (o.dv || 0), cuts: [0.12, 0.27, 0.45, 0.64, 0.86], d: s || vein, fix: !!(s || vein) }; };

function solve(p) {
  const cb = [p.ch[0], -p.ch[1], 0], pb = [p.hp[0], -p.hp[1], 0], d = V.unit(V.sub(cb, pb)), pitch = -Math.asin(clamp(-d[1], -1, 1)) / rad, tilt = Math.atan2(-(cb[1] - pb[1]), cb[0] - pb[0]) / rad, C = frameOf(cb, p.yaw + p.tw, -tilt), B = frameOf(pb, p.yaw * 0.8, -tilt * 0.6); void pitch;
  const nb = C.at(40, 16, 0), hc = [nb[0] + p.nk[0], nb[1] - p.nk[1], nb[2] + 8], hf = frameOf(hc, p.yaw + p.hy, p.hd, [0, 0, 0], p.hr);
  const arm = (s, h) => { const top = C.at(24, 4, 38 * s), k = ik3(top, [h[0], -h[1], h[2]], 66, 62, [-1, 0.1, 0.9 * s]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)) }; };
  const leg = (s, f) => { const top = B.at(-4, -4, 24 * s), hock = [f[0] - 16, -f[1] - 32, 30 * s + 4], k = ik3(top, hock, 56, 48, [1, -0.2, 0.4 * s]); return { top, knee: k.mid, hock: k.end, foot: [f[0], -f[1] - 6, 30 * s + 6] }; };
  return { p, C, B, nb, hf, aN: arm(1, p.hN), aF: arm(-1, p.hF), lN: leg(1, p.fN), lF: leg(-1, p.fF) };
}
function limbs(S, add) {
  const { p, C, B } = S;
  for (const [n, l, far] of [['F', S.lF, 1], ['N', S.lN, 0]]) { const dv = far ? -0.14 : 0, dt = V.unit(V.sub(l.knee, l.top)), dh = V.unit(V.sub(l.foot, l.hock));
    add('thigh' + n, [cone(V.add(l.top, dt, 2), V.add(l.knee, dt, -6), 26, 13, 0), ell(V.add(l.top, dt, 18), [22, 24, 18], B, 8), cone(V.add(l.top, [-10, 4, 0]), V.add(l.knee, [-10, -4, 0]), 14, 7, 6)], flesh({ dv }));
    add('shank' + n, [cone(l.knee, l.hock, 12.5, 7.4, 0), cone(V.add(l.knee, [-6, 4, 0]), V.mix(l.knee, l.hock, 0.6), 10, 5, 5)], flesh({ dv: dv + 0.02 }));
    add('meta' + n, [cone(l.hock, l.foot, 7.6, 7, 0), cone(l.hock, V.add(l.hock, [-9, -7, 0]), 4, 1, 3)], flesh({ dv: dv - 0.02 }));
    add('paw' + n, [-1, 0, 1].flatMap((i) => [cone(l.foot, V.add(l.foot, [17 - abs(i) * 3, 1, i * 8]), 6.4, 4.4, 3)]), flesh({ dv }), { keep: (x, y) => y < 0.3 }); add('claw' + n, [-1, 0, 1].map((i) => cone(V.add(l.foot, [17 - abs(i) * 3, 0, i * 8]), V.add(l.foot, [31 - abs(i) * 4, 5, i * 9]), 3.8, 0.4, 0)), stuff(TUSK, { sp: 0.4, dv: dv - 0.04 }), { eps: 0.5, keep: (x, y) => y < 0.3 }); void dh; }
  for (const [n, a, far, c, D0] of [['F', S.aF, 1, p.cF, p.dF], ['N', S.aN, 0, p.cN, p.dN]]) { const dv = far ? -0.14 : 0, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d;
    add('upper' + n, [ell(a.top, [25, 27, 21], C, 0), cone(V.add(a.top, d1, 8), V.add(a.el, d1, -6), 19, 12, 9), cone(V.add(V.add(a.top, d1, 18), [6, 2, 0]), V.add(V.add(a.el, d1, -18), [5, 0, 0]), 12, 8, 6)], flesh({ dv }));
    add('elbow' + n, [ell(a.el, [12, 12, 12], C, 0), cone(a.el, V.add(V.add(a.el, d1, 10), d2, -17), 8, 0.8, 5)], flesh({ dv: dv + 0.03 }));
    // the forearm: a digger's; what is left of the vambrace is a ring of gold sunk in it
    add('fore' + n, [cone(V.add(a.el, d2, 4), V.add(a.wr, d2, -4), 14.5, 9.6, 0), cone(V.add(V.add(a.el, d2, 10), [0, -3, 0]), V.add(a.el, d2, 36), 13, 9, 7)], (q, n2, v) => { const t = V.dot(V.sub(q, a.el), d2); return t > 45 && t < 53 ? stuff(GOLD, { sp: 0.3, dv })(q, n2, v) : flesh({ dv: dv + 0.02 })(q, n2, v); });
    talon(add, n, V.add(a.wr, d2, 2), V.unit([D0[0], -D0[1], D0[2]]), c, 1.5, dv); }
}
// a forepaw: four fingers fanned from the wrist and a thumb, each arched over its knuckle, each ending in a claw like a sickle
function talon(add, n, w, D, c, k, dv) { const flat = V.unit([D[0], 0, D[2] || 0.01]), low = V.unit(V.cross(V.cross(D, [0, 1, 0]), D)), dn = low[1] >= 0 ? low : V.mul(low, -1), X = V.unit(V.cross(D, dn)), O = [ell(V.add(w, D, 5 * k), [10 * k, 6 * k, 9 * k], { F: D, U: dn, N: X }, 3)], CL = []; void flat;
  for (let i = 0; i < 5; i++) { const th = i === 4, a = (th ? -78 : [-34, -11, 12, 35][i]) * rad * (1 - c * 0.45), L = th ? 0.74 : [0.94, 1.08, 1.04, 0.9][i], d = V.add(V.mul(D, cos(a)), X, sin(a)), b = V.add(w, d, 8 * k), kn = V.add(V.add(b, d, 12 * k * L * (1 - c * 0.2)), dn, (-5 + c * 9) * k), t = V.add(V.add(kn, d, 11 * k * L * (1 - c * 1.2)), dn, (7 + c * 6) * k), c1 = V.add(V.add(t, d, 8 * k * (1 - c * 1.9)), dn, 2.6 * k), c2 = V.add(V.add(c1, d, 5 * k * (1 - c * 2.6)), dn, 7 * k); O.push(cone(b, kn, 4.6 * k, 3.9 * k, 2), cone(kn, t, 3.9 * k, 2.7 * k, 0)); CL.push(cone(t, c1, 2.5 * k, 1.9 * k, 0), cone(c1, c2, 1.9 * k, 0.2, 0)); }
  add('hand' + n, O, flesh({ dv: dv + 0.06 }), { eps: 0.7, selfSeam: 3, ao: 0.6, keep: (x, y) => y < 0.4 }); add('claws' + n, CL, stuff(TUSK, { sp: 0.5, w: 10, dv: dv - 0.02 }), { eps: 0.6, keep: (x, y) => y < 0.4 }); }
function trunk(S, add) {
  const { p, C, B, nb, hf } = S, b = p.breath * 3, K = V.mix(C.o, B.o, 0.52);
  // the cage: skin drawn over ribs, and between the ribs, low down, what burns in there
  const heat = (q) => { const [f, u, r] = C.inv(q); if (u > 6 || f < -44 || f > 40 || r < 0) return 0; const t = ((f + u * 0.34 + 400) % 13), gap = t < 5.4 ? 1 - abs(t - 2.7) / 2.7 : 0; return gap * clamp((8 - u) / 16) * clamp((40 - abs(f + 4)) / 16) * p.heat * 1.7; };
  add('cage', [ell(C.at(4, 0), [50 + b, 42 + b, 38 + b], C, 0), ell(C.at(26, 14), [32, 32, 34], C, 12), cone(C.at(-20, -10), K, 34, 27, 14), cone(C.at(30, 22, -26), C.at(30, 22, 26), 20, 20, 10)], (q, n, v) => { const h = heat(q); if (h > 0.16) return { R: FL, v, i: h > 1.1 ? 4 : h > 0.8 ? 3 : h > 0.5 ? 2 : h > 0.3 ? 1 : 0, fix: 1 }; const [f, u, r] = C.inv(q), t = ((f + u * 0.34 + 400) % 13); return flesh({ line: () => (r > 0 && u < 14 && u > -34 && f > -46 && f < 34 && t > 11.6 ? -1 : 0), dv: r > 0 && u < 14 && t > 7 && t < 10 ? 0.07 : 0, pale: u < 10 + noise(f * 0.09, r * 0.09, 3) * 16 && f < 40 })(q, n, v); }, { ao: 0.6 });
  add('loin', [cone(K, B.at(4, 2), 25, 23, 0), ell(B.at(0, 0), [29, 26, 26], B, 10), cone(B.at(-14, 12), B.at(-26, 6), 14, 9, 8)], (q, n, v) => { const [f, u] = B.inv(q); return flesh({ line: () => ((f + 400) % 15 < 1.1 ? -1 : 0), pale: u < -4 + noise(f * 0.09, 2, 3) * 12 && f > 8 })(q, n, v); });
  shag(S, add);
  // the spine come through as black glass: blades of it from the nape to the tail
  const sp = [C.at(36, 40), C.at(14, 44 + b), C.at(-10, 42 + b), V.add(K, [0, -28, 0]), B.at(10, 27), B.at(-12, 24)];
  add('ridge', sp.flatMap((a, i) => [0, 1, 2].map((j) => { const L = [58, 72, 66, 50, 38, 26][i] * [1, 0.7, 0.55][j], z = [0, 9, -9][j], back = -0.55 - i * 0.06; return cone(V.add(a, [j * -4, 7, z]), V.add(a, [L * back + j * 5, -L, z * 1.7]), [7, 5.4, 5][j], 0.4, 1); })), glassy({ lit: 0.16, size: 9, dv: 0.04 }), { eps: 0.5, selfSeam: 2 });
  // the tail
  if (p.tail) { const o = B.at(-24, 6), T = curl((x, y, z) => [o[0] + x, o[1] - y, z], [[0, 0, 0, 12], ...p.tail.map(([x, y], i) => [x, y, -4 - i * 3, [9, 7, 5.4, 4, 2.6][i]])], 16, 1, 2); add('tail', T, flesh({ dv: -0.04 })); add('tspine', T.filter((_, i) => i % 2 === 0 && i < T.length - 2).map((c, i) => cone(V.add(c.a, [0, -c.ra * 0.5, 0]), V.add(c.a, [-9, -c.ra - 13 + i, 0]), 3.4, 0.3, 0)), glassy({ lit: 0.2, size: 8, dv: 0.04 }), { eps: 0.5 }); const e = p.tail[p.tail.length - 1], e0 = p.tail[p.tail.length - 2], d = V.unit([e[0] - e0[0], -(e[1] - e0[1]), 0]), t = [o[0] + e[0], o[1] - e[1], -16], X = [-d[1], d[0], 0]; add('spade', [cone(V.add(t, d, -4), V.add(t, d, 26), 6, 0.4, 0), cone(t, V.add(V.add(t, X, 14), d, -7), 5, 0.4, 2), cone(t, V.add(V.add(t, X, -14), d, -7), 5, 0.4, 2)], glassy({ lit: 0.2, size: 8 }), { eps: 0.5 }); }
  // the neck and the mane on it
  const hb = V.add(hf.o, V.add(V.mul(hf.F, -14), hf.U, -8)); add('neck', [cone(C.at(30, 10), nb, 30, 24, 0), cone(nb, hb, 23, 16, 8), cone(V.add(nb, [4, 12, 6]), V.add(hb, [2, 10, 4]), 8, 5, 5)], flesh({ dv: -0.03, line: (q) => { const d = V.dot(V.sub(q, nb), V.unit(V.sub(hb, nb))); return (d + 200) % 10 < 1 ? -1 : 0; } }));
  // what he used to wear: the breastplate on one strap, his cloak a rag at the throat
  const pl = frameOf(C.at(44, -10, 20), p.yaw + 20, 12 - p.hd * 0.1); add('oldplate', [ell(pl.at(0, 0), [5, 15, 13], pl, 0), cone(pl.at(3, 12), pl.at(2, -14), 2.4, 1.6, 2)], (q, n, v) => { const [, u, r] = pl.inv(q); return hypot(u / 14, r / 12) > 0.86 ? stuff(GOLD, { sp: 0.3 })(q, n, v) : stuff(IRN, { sp: 0.6, w: 9, dv: 0.03 })(q, n, v); }, { eps: 0.5 }); add('strap', [cone(pl.at(1, 14, 4), C.at(34, 34, 22), 2, 2, 0)], stuff(PAL.PHOBOS.leather, {}), { eps: 0.5 });
  const rg = []; for (let i = 0; i < 7; i++) { const a = lerp(-0.5, 2.5, i / 6), o = V.add(nb, [cos(a) * 18, 4 + sin(a) * 6, 12 + sin(a) * 14]), L = 26 + (i % 3) * 9; rg.push(cone(o, V.add(o, [2 - i * 1.4, L * 0.6, 3]), 7, 5.6, 5), cone(V.add(o, [2 - i * 1.4, L * 0.6, 3]), V.add(o, [-i * 1.6, L, 2]), 5.6, 1.2, 4)); } add('rag', rg, (q, n, v) => stuff(CLOAK, { sp: 0.14, dv: -0.02 })(q, n, v), { eps: 0.8, selfSeam: 4 });
}
// the shag: a hump of it over the shoulders and down the spine, off the elbows and the hocks; sheaves, not strands
function shag(S, add) { const { p, C, B, nb } = S, O = [], t3 = (o, d, L, w, bow = 0) => { const m = V.add(V.add(o, d, L * 0.5), [0, -bow, 0]); O.push(cone(o, m, w * 0.55, w * 0.86, 1), cone(m, V.add(o, d, L), w * 0.86, 0.3, 1)); };
  const put = (f, u, r, L, w, dn = 0) => t3(C.at(f, u, r), V.unit(V.add(V.mul(C.F, -1), C.U, dn)), L, w, -3);
  for (let i = 0; i < 7; i++) { const f = 48 - i * 12, k = 1 - i * 0.07; put(f, 48 - abs(i - 2) * 3, -10, 46 * k, 11 * k, 0.12); put(f - 4, 44 - abs(i - 2) * 3, 12, 44 * k, 11 * k, -0.1); put(f + 4, 42 - abs(i - 2) * 2.4, 36 - i * 3, 44 * k, 11 * k, -0.42); if (i < 4) put(f - 4, 32 - i * 3, 54 - i * 3, 38 * k, 10 * k, -0.7); }
  for (let i = 0; i < 6; i++) t3(V.add(nb, [6 + i * 4, -14 + i * 3, 18 - i * 6]), V.unit([-0.7, 0.75, 0.1]), 34 - i * 2, 7.4);
  for (const a of [S.aN, S.aF]) for (let i = 0; i < 4; i++) t3(V.add(V.add(a.el, a.d, i * 9 - 6), [-7, 0, 4]), V.unit(V.add(V.mul(a.d, 0.9), [-0.7, 0.1, 0.1])), 30 - i * 3, 7.4);
  for (const l of [S.lN, S.lF]) t3(V.add(l.hock, [-4, -6, 2]), V.unit([-0.6, 0.8, 0]), 20, 6);
  void p; void B; add('shag', O, stuff(HAIR, { sp: 0.62, w: 7, k: 1.06, dv: 0.03, line: (q) => (noise(q[0] * 0.13 + q[1] * 0.3, q[1] * 0.1 - q[0] * 0.24, 33) > 0.68 ? -1 : 0) }), { eps: 0.8, selfSeam: 3.4, ao: 0.62 }); }
function wing(S, add, far, plots) {
  const { p, C } = S, w = far ? p.wF : p.wN; if (!w) return; const root = C.at(8, 38, far ? -16 : 16), z = w.z ?? (far ? -70 : -44), X = root[0], Y = root[1], at = ([x, h]) => [X + x, Y - h], wr = at(w.w), T = w.t.map(at), dv = far ? -0.12 : 0;
  add('warm' + far, [cone([X, Y, z + 4], [wr[0], wr[1], z + 4], 9, 5.4, 0), ell([wr[0], wr[1], z + 4], [7, 7, 7], C, 2), cone([wr[0], wr[1], z + 4], [wr[0] + 5, wr[1] - 24, z + 4], 4.4, 0.4, 2)], flesh({ dv }));
  add('wbone' + far, T.map((t) => { const m = [(wr[0] + t[0]) / 2 + (t[1] - wr[1]) * 0.07, (wr[1] + t[1]) / 2 - 4]; return [cone([wr[0], wr[1], z + 3], [m[0], m[1], z + 3], 4, 2.8, 0), cone([m[0], m[1], z + 3], [t[0], t[1], z + 3], 2.8, 0.5, 0)]; }).flat(), flesh({ dv: dv - 0.03 }), { eps: 0.5 });
  const foot = [X + (w.hem ?? -20), Y + (w.low ?? 26)], E = [...T, foot], pts = [[X, Y], wr, T[0]]; for (let i = 0; i + 1 < E.length; i++) for (let j = 1; j <= 7; j++) { const t = j / 7, u = 4 * t * (1 - t) * 0.19, x = lerp(E[i][0], E[i + 1][0], t), y = lerp(E[i][1], E[i + 1][1], t); pts.push([x + (wr[0] - x) * u, y + (wr[1] - y) * u]); }
  const bones = [[wr, [X, Y]], ...T.map((t) => [wr, t]), [[X, Y], foot]], seg = (x, y, [a, b]) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)); return [hypot(x - a[0] - dx * t, y - a[1] - dy * t), (x - a[0]) * dy - (y - a[1]) * dx]; }, R = PAL.BOSSES_4.velCloak;
  plots.push(['web' + far, pts, z, (x, y) => { let d1 = 1e9, d2 = 1e9, s = 1; for (const q of bones) { const [d, k] = seg(x, y, q); if (d < d1) { d2 = d1; d1 = d; s = Math.sign(k); } else if (d < d2) d2 = d; } if (noise(x * 0.09, y * 0.09, 21) > 0.86) return null; const m = d1 / (d1 + d2 + 0.01), v = 0.1 + m * 0.8 + noise(x * 0.04, y * 0.04, 4) * 0.34 + (s > 0 ? 0.1 : 0) + dv, vein = abs(noise(x * 0.05, y * 0.05, 8) - 0.5) < 0.016 ? -1 : 0; return [R, clamp(Math.floor(v * 5.4) + vein, 0, 4)]; }]);
}
const STEP = stepUp([SKIN, FLESH, HIDE, HAIR, IRN, CLOAK, GOLD, HORN, RED]);
export function paint(p) {
  const S = solve(p), G = [], plots = [], add = (name, solids, mat, x = {}) => { if (solids.length) G.push({ name, solids, mat, ...x }); };
  const F = face(add, S.hf, 2.75, { mood: p.mood, jaw: p.jaw, fang: 1.5, horn: 1.1, hair: 1.05, blow: p.blow ?? 26, hot: p.hot, crown: 0.62, tip: 2, veins: 1, dv: 0.02 });
  limbs(S, add); trunk(S, add); wing(S, add, 1, plots); wing(S, add, 0, plots);
  const pic = new Pic().cast(G); for (const q of plots) pic.plot(...q); pic.shade0 = pic.shade; const keepR = pic.R.slice(), keepI = pic.i.slice(), flat = pic.groups.map((g) => g && g.flat); void keepR; void keepI; void flat;
  const f = new Frame(W, H, OX, OY); lit(pic); pic.tidy(2).seams(3); pic.bake(f.img); settle(f.img, new Set()); clipBelow(f.img, OY + 1); rim(f.img, STEP);
  if (p.swathe) swathe(f.img, p.swathe, p.swatheR || 14, OX, OY); if (p.smear) smear(f.img, p.smear, [VIO[1], VIO[3], VIO[5]], OX, OY, p.smearR || 9);
  f.finish(); const r2 = (v) => v.slice(0, 2).map(Math.round), h = (a, D) => r2(V.add(a.wr, V.unit([D[0], -D[1], D[2]]), 40));
  return { layers: { body: f.img }, at: { mouth: r2(F.mouth), eye: r2(F.eyes[0]), top: r2(F.top), hN: h(S.aN, p.dN), hF: h(S.aF, p.dF), heart: r2(S.C.at(4, -14, 30)) } };
}
// (the cloth is set by hand and is not lit again: the lamp goes over everything else)
function lit(pic) { const ids = []; pic.groups.forEach((g, i) => { if (g && !g.flat) ids.push(i); }); const G = pic.groups, all = G.slice(); pic.groups = G.map((g) => (g && g.flat ? { ...g, solids: [], noShadow: true, b: { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 }, mat: null } : g)); const R = pic.R.slice(), I = pic.i.slice(), id = pic.g.slice(); for (let k = 0; k < id.length; k++) if (id[k] && G[id[k]].flat) pic.g[k] = 0; pic.shade(); for (let k = 0; k < id.length; k++) if (id[k] && G[id[k]].flat) { pic.g[k] = id[k]; pic.R[k] = R[k]; pic.i[k] = I[k]; } pic.groups = all; }
void box; void glow; void HAIR; void GLASS; void max; void min; void PI;
