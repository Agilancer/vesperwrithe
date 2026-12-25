// The Gorehide, made again (24 December 2026). The big red werewolf in a harness, on the engine the Lycan and the Moonhowler are made on
// (_beast.mjs, _anim.mjs). Somebody once put him to a cart: an iron collar with six links of the chain still on it, a breast strap and a
// girth, a wide leather guard on each forearm, and a trace torn through behind. He hauls for nobody now. Leaner than the Moonhowler in the
// loins and heavier in the arms, stands up straighter, and cannot keep still: a fast breath, both hands open before him.
import { V, C, clamp, lerp, hash, rad, frameOf, axes, ik3, crv, scaled, skinAt, ell, cone, Pic, rim, settle, ink, claws, INK } from './_beast.mjs';
import { mix, pose, springs, clamp2 } from './_anim.mjs';
import { planes, MAW, NOSE, CLAW } from './lycan.mjs';
import * as PAL from '../../../palette.mjs';
const { FOES_BEASTS: BE, ENV } = PAL;
const COAT = [...BE.vamp.slice(0, 6)], MANE = [BE.vamp[0], BE.vamp[1], BE.vamp[2], BE.vamp[3], BE.vamp[4], BE.vamp[5]], BIB = [BE.boar[1], BE.boar[2], BE.boar[3], BE.boar[4], BE.boar[5], BE.cat[5]], CLAWF = [BE.wolf[2], BE.wolf[4], BE.wolf[5], BE.wolf[6]];
const IRON = [ENV.iron[0], ENV.iron[2], ENV.iron[3], ENV.iron[4], ENV.iron[5], BE.mercury[4]], EYE = [BE.ember[2], BE.ember[3], BE.ember[4]], HIDE = [BE.thorn[0], BE.bear[1], ENV.wood[2], ENV.wood[3], ENV.wood[4], ENV.wood[5]];
const CUT = [0.02, 0.24, 0.5, 0.84, 1.06];         // coat: ink, wine, dark blood, red (most of him), lit, the hard edge

// b: the pelvis [x, height]; yaw: how far he is turned to the eye, cy: the chest more than the hips; pp, cp: how far hips and
// chest lean forward; nk: the neck above level; hd: the face below level; hy, hr: its turn and tilt; jaw: open; ear: laid back;
// fN fF: [x of the ball of the foot, lift, slope of the long foot]; aN aF: the wrist from the shoulder [forward, up, out], hN hF: the hand's
// own slope below level, and how far the fingers are spread and curled; tl: the tail [slope at the root, bend, bend of the tip]
// gN gF (in place of aN aF): the hand set on the ground, [x of the wrist, lift]. ch: the chain laid by hand, points from the ring of the cuff.
// All of it in the Lycan's measure: Z makes it his
const Z = 1.08;
const W = 300, H = 196, OX = 150, OY = 176, L1 = 20 * Z, L2 = 20.6 * Z, F1 = 17 * Z, F2 = 17 * Z, F3 = 13 * Z, HS = 1.24;

export function solve(p) {
  const at = (v) => [v[0] * Z, v[1] * Z], b = at(p.b), hip = [b[0], -b[1], 0], pel = frameOf(hip, p.yaw, p.pp), waist = pel.at(0.5, 7.4, 0), che = frameOf(waist, p.yaw + p.cy, p.cp, [-1.6, -17, 0]);
  const nb = che.at(7, 13, 0), neck = frameOf(nb, p.yaw + p.cy + p.ny, -p.nk), poll = neck.at(12, 1), head = scaled(frameOf(poll, p.yaw + p.cy + p.ny + p.hy, p.hd, [0, 0, 0], p.hr), HS);
  const jaw = scaled(frameOf(head.at(5, -4), p.yaw + p.cy + p.ny + p.hy, p.hd + p.jaw, [5 * HS, -4 * HS, 0], p.hr), HS);
  const cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad), S = { p, pel, che, neck, poll, head, jaw, waist };
  const leg = (f, s) => { const top = pel.at(1, -1, 7.6 * s), z = 7.6 * s * cy + (f[0] - p.b[0]) * Z * sy * 0.35, ball = [f[0] * Z, -2.9 - f[1] * Z, z], ho = V.add(ball, [-Math.cos(f[2] * rad) * F3 * cy, -Math.sin(f[2] * rad) * F3, -Math.cos(f[2] * rad) * F3 * sy * 0.4]), k = ik3(top, ho, F1, F2, [1, 0.1, sy * 0.6 + s * 0.12]);
    return { top, knee: k.mid, hock: k.end, ball, s, toe: f[3] || 0 }; };
  const arm = (a, h, s, g) => { const top = che.at(3.4, 8.6 - (s < 0 ? p.sh || 0 : 0), 13.4 * s - (s < 0 ? (p.sh || 0) * -0.3 : 0)), w = g ? [g[0] * Z, -5.2 - g[1] * Z, top[2] * 0.6 + 4 * s + (g[2] || 0) * Z] : V.add(top, [a[0] * Z, -a[1] * Z, a[2] * Z]), k = ik3(top, w, L1, L2, a[3] ? [a[3], a[4], a[5] ?? 0.3 * s] : [-0.8, 0.5, 0.35 * s]); return { top, elb: k.mid, wri: k.end, h, s }; };
  S.fN = leg(p.fN, 1); S.fF = leg(p.fF, -1); S.aN = arm(p.aN, p.hN, 1, p.gN); S.aF = arm(p.aF, p.hF, -1, p.gF);
  // what the harness hangs from: the ring of the collar under his throat, and the buckle on his flank the torn trace is sewn to
  S.ring = neck.at(0.6, -13, 5); S.tug = pel.at(-1, 9.4, 9.6);
  return S;
}

function trunk(S) {
  const { pel, che, neck, p } = S, b = p.br, O = [];
  const E = (fr, f, u, r, rs, k, o) => O.push(ell(fr.at(f, u, r), rs, fr, k, o));
  E(che, 0, 0, 0, [14.6 + b, 18, 14 + b], 0); E(che, 9, 0, 0, [9 + b, 14.6, 9.6], 4);                              // the cage; the keel before it
  O.push(cone(che.at(-1.6, -12), pel.at(0.6, 2), 8.2, 7.4, 6));                                                    // the loins, starved in
  E(pel, -1, 0, 0, [9, 9.4, 9.4], 4);                                                                           // the croup
  E(che, -5, 9.4, 0, [10.6, 9.6, 12.6], 5); E(che, -8.4, 0, 6.4, [7, 13, 6.6], 3);                                  // the withers; the flat muscle of the back
  for (const s of [1, -1]) { E(che, 2.4, 8 - (s < 0 ? p.sh || 0 : 0), 12.4 * s, [9.4, 10.4, 7.6], 2.5); E(che, 9.4, 4, 7 * s, [7.2, 8.6, 6], 2); }     // the shoulders, a man's head each; the two slabs of the breast
  O.push(cone(che.at(1, 10), neck.at(8, 0), 13, 9.2, 5)); O.push(cone(che.at(10, 8), neck.at(9, -4), 8.4, 6, 4));      // the neck, a bull's
  return O;
}
function leg(l, S, far) {
  const k = (far ? 1.05 : 1.06) * Z, th = far ? 1.09 : 1, fw = S.pel.F, bk = V.mul(fw, -1), O = [], d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.hock, l.knee)), d3 = V.unit(V.sub(l.ball, l.hock));
  let sg = 0; const C2 = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk, { sg }));
  if (!far) C2(V.add(V.mix(l.top, l.knee, 0.3), fw, 2.6), V.add(V.mix(l.top, l.knee, 0.62), fw, 1.8), 7.2, 5.4, 0);   // the great muscle before the thigh
  C2(V.add(l.top, bk, 1), V.add(l.knee, d1, -4), 8.8 * th, 5 * th, far ? 0 : 3); C2(V.add(l.top, bk, 4.4), V.add(V.add(l.knee, bk, 4), d1, -3), 6.6 * th, 4.2 * th, 2);     // the thigh in its two masses
  C2(V.add(l.knee, d1, -3), V.add(l.knee, d2, 2), 5.1, 4.5, 2);                                                  // the stifle
  sg = 1; C2(l.knee, V.add(l.hock, d2, -3), 4.7, 2.8, 2.5); C2(V.add(V.add(l.knee, d2, 3), bk, 1.7), V.add(l.hock, d2, -6), 3.9, 2.1, 2);             // the gaskin
  C2(V.add(l.hock, bk, 0.8), V.add(l.hock, bk, 0.6), 3, 3, 1.6);                                                   // the point of the hock
  sg = 2; C2(l.hock, V.add(l.ball, d3, -1), 2.7, 3.3, 1.5);                                                               // the long foot
  return O;
}
function paw(l, S, far) {
  const f = scaled(frameOf(l.ball, S.p.yaw * 0.8, l.toe), 1.16), O = [], N = []; O.push(ell(f.at(0.5, 0.6, 0), [5.8, 3.9, 5.8], f, 0));
  for (const [r, a] of [[-3.4, 5], [-1.1, 6.6], [1.4, 6.8], [3.8, 5.4]]) { O.push(cone(f.at(1.5, 0.8, r), f.at(a - 1, -0.3, r * 1.2), 2.5, 2.4, 0.5)); if (r !== -1.1) N.push([f.at(a + 0.6, 0.4, r * 1.24), f.at(a + 3.8, -2, r * 1.3)]); }
  return { O, N };
}
function arm(a, S, far) {
  const k = far ? 1.18 : 1.27, O = [], d1 = V.unit(V.sub(a.elb, a.top)), d2 = V.unit(V.sub(a.wri, a.elb)), ob = V.unit(V.sub(V.mix(a.top, a.wri), a.elb)), o = V.mul(ob, -1);
  let sg = 0; const C2 = (p, q, r, s, kk) => O.push(cone(p, q, r * k, s * k, kk, { sg }));
  O.push(ell(V.add(a.top, d1, 1), [9, 9.6, 8], S.che, 0, { sg })); C2(V.add(a.top, d1, 3), V.add(a.elb, d1, -3), 6.4, 4.7, 3); C2(V.add(V.add(a.top, d1, 7), ob, 2.8), V.add(V.add(a.elb, d1, -5), ob, 1.8), 4.2, 3.2, 1.6);   // the ball of the shoulder, the upper arm, its flexor
  sg = 1; C2(V.add(a.elb, d1, -2), V.add(a.elb, d2, 2), 4.8, 5.2, 2); C2(V.add(a.elb, d2, 2), V.add(a.wri, d2, -2), 6.1, 3.7, 2.5); C2(V.add(V.add(a.elb, d2, 1), o, 1.8), V.add(V.add(a.elb, d2, 13), o, 0.9), 4.6, 2.8, 1.6);  // the forearm, thicker than the arm above it
  return O;
}
// the hand: a broad back, four fingers of two joints and a thumb, each with its claw. h = [slope below level, spread, curl, roll, turn, how near the eye]
function hand(a, S, far) {
  const [sl, sp, cu] = a.h, z = (a.h[5] || 1) * 1.2, f = frameOf(a.wri, S.p.yaw * 0.7 + (a.h[4] || 0), sl, [0, 0, 0], a.h[3] || 0), O = [], N = [];
  O.push(cone(a.wri, f.at(3, 0, 0), 4.8, 4.4 * z, 0)); O.push(ell(f.at(5.4 * z, 0, 0), [5.6 * z, 3.6 * z, 6.4 * z], f, 1.5));
  for (const [r, l, u, el] of [[-5.2, 0.92, 0.4, 13], [-1.8, 1.1, 0.6, 3], [1.8, 1.1, 0.4, -7], [5.2, 0.92, 0, -18]]) {
    const y = r * 6 * sp, c1 = cu * 34 + el * sp * -0.8, c2 = cu * 80 + el * sp * -0.8, D = (ang) => { const c = Math.cos(ang * rad), s = Math.sin(ang * rad), q = Math.sin(y * rad); return V.unit(f.dirOf(c, -s, q)); };
    const k0 = f.at(8.2 * z, u, r * z), k1 = V.add(k0, D(c1 - 10), 5 * l * z), k2 = V.add(k1, D(c2), 3.8 * l * z), k3 = V.add(k2, D(c2 + 10), 3.4 * z), k4 = V.add(k3, D(c2 + 40), 3.9 * z);
    O.push(cone(k0, k1, 2.4 * z, 2.1 * z, 0.6)); O.push(cone(k1, k2, 2.1 * z, 1.75 * z, 0.3)); N.push([k2, k3, k4]);
  }
  { const k0 = f.at(2 * z, -1.4 * z, 3.8 * z * a.s), k1 = f.at(5 * z, -4.6 * z, 5.4 * z * a.s), k2 = f.at(8 * z, -7 * z, 5.6 * z * a.s); O.push(cone(k0, k1, 2.7, 2.1, 0.6)); N.push([k1, V.mix(k1, k2, 0.7), V.add(k2, f.U, -1.6)]); }
  return { O, N, f };
}
// the head, along the face from the poll (a), up off the brow line (b), out to the near side (r): a longer, deeper muzzle than the Lycan's, the brow a shelf
function skull(h) {
  const k0 = h.k, O = [], E = (a, b, r, rs, k, o) => O.push(ell(h.at(a, b, r), V.mul(rs, k0), h, k, o)), T = (a, b, ra, rb, k, o) => O.push(cone(h.at(...a), h.at(...b), ra * k0, rb * k0, k, o));
  E(4.2, 0.2, 0, [8.2, 7, 7], 0); T([-3, -1, 0], [4, 0, 0], 7.6, 7, 3);                                           // the brain-case, run back into the neck
  T([11, 0.2, 0], [26, -1, 0], 4.2, 2.5, 1.4); E(26.8, 0.2, 0, [2, 1.8, 2.1], 0.5);                                   // the bridge of the nose, the nose itself
  for (const s of [1, -1]) { E(9.4, 3.7, 3.9 * s, [5.8, 2.1, 2.8], 0.6, { v: 0.1 }); E(6, -3, 5.4 * s, [6, 4.6, 3], 1.6); T([12, -2.4, 2.8 * s], [25.4, -2.7, 1.6 * s], 3.1, 2.1, 1); }   // the shelf of the brow, the cheek, the lip
  return O;
}
const jawSolids = (j) => { const k = j.k; return [cone(j.at(5, -6.6, 3), j.at(22.4, -6.8, 1), 2.8 * k, 2 * k, 0), cone(j.at(5, -6.6, -3), j.at(22.4, -6.8, -1), 2.8 * k, 2 * k, 2), cone(j.at(1, -5, 0), j.at(9, -7, 0), 4.6 * k, 3 * k, 2)]; };
function ear(S, far) { const h = S.head, k = HS / 1.12, s = far ? -1 : 1, e = Math.min(S.p.ear, S.p.flat ? 1 : 0.5), f = far ? 4 : -0.6, a = h.at(f + 0.6, 4.4, 5 * s), b = h.at(f - 2 - e * 4, 10 - e * 3.4, 6.6 * s), c = h.at(f - 3.4 - e * 8, far ? 17 - e * 10 : 19 - e * 10, 7 * s); return { O: [cone(a, b, 4.6 * k, 3.4 * k, 0), cone(b, c, 3.4 * k, 0.6, 1)], cut: null, a, b, c }; }
// the tail: a brush, thin at the root, thick past the middle, gone to a tan point
function tailRun(S, n = 11) { const [r, b, t] = S.p.tl, k = S.p.tw || 1, P = [], q = S.pel.at(-7, 3, 0); let x = q[0], y = q[1], a = 180 - r + 20 * k; for (let i = 0; i < n; i++) { P.push([x, k < 1 ? Math.min(y, -1 - tailW(i / (n - 1)) * k) : Math.min(y, -4), q[2] - 1 - i * 0.7]); const st = 4.9; x += Math.cos(a * rad) * st; y -= Math.sin(a * rad) * st; a += i < 5 ? (b - 20 * k) / 5 : t / 5; } return P; }
const tailW = (t) => (t < 0.62 ? 5 + 3.9 * Math.pow(Math.sin((t / 0.62) * Math.PI / 2), 1.4) : 8.9 * Math.pow(Math.max(0, 1 - (t - 0.62) / 0.385), 0.86));
function brush(L, Q, S, tp) {
  const { W, OX, OY } = Q, n = tp.length - 1, N = 90, k = S.p.tw || 1, C0 = [], lie = (t) => { const q = crv(tp, t * n), a = crv(tp, clamp(t - 0.03) * n), b = crv(tp, clamp(t + 0.03) * n), d = V.unit([b[0] - a[0], b[1] - a[1], 0]), u = -d[0] > 0 ? [-d[1], d[0]] : [d[1], -d[0]]; return { q, d, u: u[1] < 0 ? u : [-u[0], -u[1]] }; };   // u: up off the back of it
  for (let i = 0; i <= N; i++) C0.push(lie(i / N)); const xs = C0.map((c) => c.q[0] + OX), ys = C0.map((c) => c.q[1] + OY), free = (j) => !Q.g[j] || Q.g[j] === -1 && Q.z[j] < -30;
  for (let Y = Math.max(0, Math.floor(Math.min(...ys) - 11)); Y <= Math.min(OY - 1, Math.max(...ys) + 11); Y++) for (let X = Math.max(0, Math.floor(Math.min(...xs) - 11)); X <= Math.min(W - 1, Math.max(...xs) + 11); X++) {
    const j = Y * W + X; if (!free(j)) continue; let m = 1e9, b = 0; for (let i = 0; i <= N; i++) { const d = (X + 0.5 - xs[i]) ** 2 + (Y + 0.5 - ys[i]) ** 2; if (d < m) { m = d; b = i; } }
    const t = b / N, c = C0[b], w = tailW(t) * k, dx = X + 0.5 - xs[b], dy = Y + 0.5 - ys[b], s = (dx * c.u[0] + dy * c.u[1]) / (w || 1); if (Math.abs(s) > 1 || Math.sqrt(m) > w + 0.6) continue;
    // the light along the top, the body of it, the shadow under: each breaks into the next in points that lie down the tail; the last third the colour of his breast
    const L0 = t * 49, pt = (len, ph) => 1 - (((L0 + ph + s * 3) % len) + len) % len / len, tip = t > 0.78 + 0.08 * s - 0.34 * pt(8, 1) * (s > -0.6 ? 1 : 0.5); let i = s > 0.3 + 0.42 * pt(13, 2) ? 4 : s > -0.52 + 0.4 * pt(11, 6) ? 3 : 2; if (t < 0.12) i--;
    if ([1, -1, W, -W].some((o) => Q.g[j + o] > 0)) i = k < 1 ? 0 : 1;   // where it goes in behind the haunch
    L.d[j] = tip ? BIB[clamp(i, 1, 4)] : COAT[i]; Q.g[j] = -1; Q.z[j] = -31;
  }
  const hang = (t, s, tilt, l, w, b, o) => { const c = lie(t), e = tailW(t) * k; Q.lock(L, [c.q[0] + c.u[0] * s * e, c.q[1] + c.u[1] * s * e, -33 - (s > 0 ? 2 : 0)], c.d[0] - c.u[0] * tilt, c.d[1] - c.u[1] * tilt, l * (k < 1 ? 0.7 : 1), w * (k < 1 ? 0.7 : 1), COAT, b, { root: 0, up: 3.2, noLine: true, ...o }); };
  for (const [t, l, w, b] of [[0.2, 10, 5.6, 2], [0.38, 12, 6.2, 2], [0.52, 11, 5.6, 2]]) hang(t, -0.62, 0.62, l, w, b);
  for (const [t, l, w, b] of [[0.3, 10, 4.8, 3], [0.54, 9, 4.8, 3]]) hang(t, 0.62, -0.38, l, w, b);
  hang(0.7, 0.55, -0.42, 11, 4.6, 3); hang(0.72, -0.5, 0.5, 11, 5, 2);
}

export function draw(p) {
  const S = solve(p), h = S.head, G = [], add = (name, solids, o = {}) => G.push({ name, solids, R: COAT, cuts: CUT, ...o }), limb = (q) => axes([0, 0, 0], V.unit(V.cross([0, 0, 1], V.unit(q.t === 1 ? q.d : [0, 1, 0]))), V.mul(V.unit(q.t === 1 ? q.d : [0, 1, 0]), -1), [0, 0, 1]);
  const fc = (P, q) => (q.t === 1 ? limb(q) : S.che), SH = [12, 4, 0.085], FAR = -0.2;
  const tp = tailRun(S);
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { const w = paw(l, S, far), dv = far ? FAR : 0;
    add('leg' + far, leg(l, S, far), { dv: dv + (far ? 0 : 0.03), facet: fc, hard: 0.6, cast: far ? 0.17 : 0.06, ao: 0.46, ...(far ? {} : { mat: planes([[l.top, l.knee], [l.knee, l.hock], [l.hock, l.ball]], { under: 5, dark: 1 }) }) }); add('paw' + far, w.O, { dv: dv + (far ? 0 : 0.04), eps: 0.5, ao: 0.4 }); l.nail = w.N; }
  add('trunk', trunk(S), { facet: () => S.che, hard: 0.5, fur: SH, selfSeam: 4, cast: 0.1, ao: 0.42, mat: (P) => { const c = S.che.inv(P); return { dv: (c[0] > 8 && c[1] < 10 ? 0.05 : 0) - (c[0] < -6 ? 0.07 : 0) }; } });
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) { const w = hand(a, S, far), dv = far ? FAR + 0.05 : 0.02; a.hand = w;
    add('arm' + far, arm(a, S, far), { dv, facet: fc, hard: 0.45, ...(far ? { fur: SH } : { mat: planes([[a.top, a.elb], [a.elb, a.wri]], { len: 10, dark: 1 }) }) }); add('hand' + far, w.O, { dv: dv + 0.02, eps: 0.5, ao: 0.42, selfSeam: 1.4 }); }
  // the guards on his forearms: a sleeve of thick hide, a rolled edge at each end and two straps round it
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) { const d = V.unit(V.sub(a.wri, a.elb)), p0 = V.mix(a.elb, a.wri, 0.42), p1 = V.mix(a.elb, a.wri, 0.95), len = V.len(V.sub(p1, p0)); add('guard' + far, [cone(p0, p1, 7.6, 6, 0)], { R: HIDE, cuts: [0.04, 0.24, 0.46, 0.7, 0.96], dv: far ? -0.12 : 0.06, eps: 0.4, ao: 0.3, facet: limb({ t: 1, d }), hard: 0.4,
    keep: (P) => { const t = V.dot(V.sub(P, p0), d); return t > -0.4 && t < len + 0.4; }, mat: (P) => { const t = V.dot(V.sub(P, p0), d); return { dv: t < 1.7 || t > len - 1.7 ? 0.2 : t < 2.8 || t > len - 2.8 ? -0.3 : Math.abs(t - len * 0.5) < 1.1 ? -0.34 : 0 }; } }); }
  add('jaw', jawSolids(S.jaw), { dv: -0.1, eps: 0.5 });
  if (p.jaw > 2) add('gullet', [cone(V.mix(h.at(8, -5), S.jaw.at(8, -5)), V.mix(h.at(21, -4.4), S.jaw.at(21, -5.6)), 2.8 + p.jaw * 0.06, 1.5 + p.jaw * 0.06, 0)], { R: MAW, cuts: [0.3, 0.52, 0.8], noShadow: true, noSeam: true });
  add('head', skull(h), { facet: h, hard: 0.6, eps: 0.5, selfSeam: 3, mat: (P, n, v) => { const [a, b] = h.inv(P); if (a > 25.8 && b > -1.4) return { R: NOSE, v: v + 0.06, cuts: [0.34, 0.6, 0.9] }; return { dv: a > 11 && b > 1.3 ? 0.24 : a > 12.5 && b > 0.6 ? 0.06 : a > 12 && b < -1 ? 0.16 : b < -2 && a > 3 ? 0.08 : b > 3 && a > 5 ? 0.12 : 0 }; } });
  for (const far of [1, 0]) { const e = ear(S, far); add('ear' + far, e.O, { dv: far ? -0.2 : 0.06, eps: 0.5, ao: 0.3, holes: e.cut }); h['ear' + far] = e; }
  const Q = new Pic(W, H, OX, OY).cast(G).shade().broad(1, 1).tidy(2).seams(1.6); const L = Q.bake();
  coat(L, Q, S, tp); harness(L, Q, S, p.trace); face(L, Q, S); if (p.chain) links(L, Q, p.chain, S);
  rim(L, BE.batSkin[3], { floor: OY, max: 240, keep: Q.keep });
  for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0;
  settle(L, Q.keep); ink(L); for (const m of p.smear || []) claws(L, Q, m);
  return { F: { img: L, ox: OX, oy: OY }, S, Q };
}
// ---------------------------------------------------------------- the long hair
function coat(L, Q, S, tp) {
  const { che, neck, head: h, pel, p, jaw } = S, J = (i, k) => hash(i, k, 7) - 0.5, wd = p.wind || 0, hk = p.hack || 0, grp = (n) => Q.groups.find((g) => g && g.name === n), tr = grp('trunk'), set = [], lo = Math.max(clamp((p.ear - 0.5) / 0.35), clamp((4 - p.nk) / 8));   // lo: ears back or neck down, no lock may stand up where an ear was
  const lit = (n) => { const l = n[0] * 0.48 - n[1] * 0.62 + n[2] * 0.62; return l > 0.8 ? 1 : l > 0.2 ? 0 : -1; };
  // on the skin of a group, out from c toward d: the lock lies along `flow` as the skin lets it
  const lay = (g, c, d, flow, len, w, R, base, o = {}) => { const { s, n } = skinAt(g, c, d); if (n[2] < (o.back ?? -0.25)) return; const f = V.unit(V.add(V.add(flow, n, -V.dot(flow, n) * 0.8), n, o.lift ?? 0.12)); set.push({ P: s, d: f, len, w, R, b: base + (o.flat ? 0 : lit(n)), o }); };
  const free = (P, d, len, w, R, base, o = {}) => set.push({ P, d: V.unit(d), len, w, R, b: base, o });
  brush(L, Q, S, tp);
  const back = V.mul(neck.F, -1), down = [0, 1, 0], up = che.U, near = che.N;
  // the hackles: from between the ears down the crest and over the withers: short thick wedges that stand up off him, no two alike
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const t = 4 + j * 38 + (i & 1) * 18, c = neck.at(10 - i * 7.6, 0), dr = V.add(V.mul(neck.U, Math.cos(t * rad)), neck.N, Math.sin(t * rad)); if (p.yaw > 60 && !j && i < 2) continue; lay(tr, c, dr, V.add(V.mul(back, 1.5 - j * 0.3), down, 0.1 + j * 0.5), (15 + J(i, j) * 9 - j * 1.4) * (i < 2 ? 0.68 : 1 - (j ? 0 : lo * 0.42)), 8.6 - hk, MANE, j || i < 2 || lo > 0.5 ? 2 : 3, { up: i < 2 ? 3 : 7 - j, line: 1, flat: i < 2 || lo > 0.5, lift: (j ? 0.2 : i < 2 ? 0.22 : 0.75 - lo * 0.5) + hk * (j ? 0.5 : i < 2 ? 0.3 : 0.9) }); }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const t = 4 + j * 30 + (i & 1) * 14, c = che.at(-3, 12 - i * 6.6), dr = V.add(V.mul(che.F, -Math.cos(t * rad)), near, Math.sin(t * rad)); if (j === 2 && i > 0 || j === 1 && i > 2 || p.yaw > 60 && !j && i < 2) continue; lay(tr, c, dr, V.add(V.add(V.mul(up, -1), che.F, -0.75 - wd * 0.6), down, 0.2), 15 + J(i, j + 9) * 9 - i + hk * 2, 8.4 - hk - i * 0.5, MANE, 3 - (i > 2 || j || !i || (i === 1 && lo > 0.5) ? 1 : 0), { up: 4, line: 1, back: -0.7, flat: !i || (i === 1 && lo > 0.5), lift: (j ? 0.2 : i > 1 ? 0.85 : i ? 0.85 - lo * 0.45 : 0.45) + hk * (j ? 0.5 : 0.8) }); }
  // the breast: short dark tufts from the throat to the keel
  for (let i = 0; i < 5; i++) lay(tr, che.at(7, 8 - i * 5), V.add(che.F, near, i & 1 ? 0.6 : 0.2), V.add(V.mul(che.F, 0.1 - wd * 0.4), down), 11 - i * 1.2, 7 - i * 0.5, COAT, 2, { up: 1, line: 1, flat: 1 });
  // the ruff of the cheek, over the root of the hackles
  for (const [a, b, l, tilt] of [[3.4, -6, 10, 0.95], [0.8, -1.6, 11, 0.45], [0.2, 3.4, 9, p.yaw > 60 ? 0.9 : 0.02]]) free(h.at(a, b, 6.8), V.add(V.mul(h.F, -1), down, tilt), l, 6.6, MANE, 3, { up: 6, line: 1 });
  for (const q of set.sort((a, b) => b.P[1] - a.P[1])) if (!(p.yaw > 60 && q.d[1] < -Math.abs(q.d[0]) * 0.5)) Q.lock(L, q.P, q.d[0], q.d[1], q.len, q.w, q.R, clamp(q.b, 1, q.R.length - 2), { curl: J(Math.round(q.P[0]), Math.round(q.P[1])) * 0.7, ...q.o });
  // the limbs: feathers at the elbow, down the back of the forearm, behind the thigh, at the hock
  const tufts = (T) => { for (const [P, d, l, w, b, o] of T) Q.lock(L, P, d[0], d[1], l, w, COAT, b, { up: 1.5, ...(o || {}) }); }, bk = V.mul(pel.F, -1);
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) { const d = V.unit(V.sub(a.wri, a.elb)), o = V.unit(V.sub(a.elb, V.mix(a.top, a.wri))), s = far ? 1 : 2; tufts([[V.add(V.add(a.elb, o, 3), d, 9), V.add(d, o, 0.55), 8, 5, s], [V.add(V.add(a.elb, o, 3.8), d, 3.8), V.add(d, o, 0.7), 10, 5.6, s], [V.add(a.elb, o, 3), V.add(d, o, 1), 10, 6, s + (far ? 0 : 1)]]); }
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { const d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.ball, l.hock)), s = far ? 1 : 2, q = (t, o) => V.add(V.mix(l.top, l.knee, t), bk, o); if (!far) tufts([[q(0.8, 5.6), V.add(d1, bk, 0.5), 9, 6.6, 1], [q(0.5, 8.4), V.add(d1, bk, 0.5), 10, 7, 2], [q(0.18, 8.6), V.add(d1, bk, 0.5), 11, 7.6, 2]]); tufts([[V.add(l.hock, bk, 1.8), V.add(d2, bk, 0.8), 7, 4.2, s]]); }
  // the back of the near upper arm: one dark line of the coat, so that it stands off his ribs
  { const a = S.aN, d = V.unit(V.sub(a.elb, a.top)), n = [d[1], -d[0]], m = n[0] < 0 ? n : [-n[0], -n[1]], l = V.len(V.sub(a.elb, a.top)); for (let i = 5; i < l - 1; i += 0.5) { const r = 1.27 * mix(6.6, 5, i / l) + 0.6, X = Math.floor(a.top[0] + d[0] * i + m[0] * r + Q.OX), Y = Math.floor(a.top[1] + d[1] * i + m[1] * r + Q.OY), k = Y * Q.W + X, g = Q.g[k] > 0 && Q.groups[Q.g[k]].name; if (g === 'trunk' || g === 'arm0') L.d[k] = COAT[1]; } }
  // claws, last of all
  Q.keep ??= new Set(); for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) for (const [a, b] of l.nail) Q.spike(L, [a, V.add(V.mix(a, b), [0, -0.3, 0]), b], 2.4, far ? [CLAWF[1], CLAWF[1], CLAWF[2], CLAWF[2]] : [CLAW[1], CLAW[1], CLAW[3], CLAW[3]], { base: 2, up: 3, noLine: true });
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) for (const q of a.hand.N) { const [X, Y] = Q.at(q[0]), k = Y * W + X, g = Q.g[k] > 0 && Q.groups[Q.g[k]].name; if (g && g !== 'hand' + far && Q.z[k] > q[0][2] + 1.5) continue; Q.spike(L, q, 3.1, far ? CLAWF : CLAW, { base: 2, up: 3 }); }
}
function face(L, Q, S) {
  const h = S.head, j = S.jaw, keep = (Q.keep ??= new Set()), zc = h.at(14, -2, 0)[2] + 1, px = (X, Y, c) => { const k = Y * W + X, g = Q.g[k] > 0 && Q.groups[Q.g[k]]; if (g && !/^(head|jaw|gullet|ear)/.test(g.name) && Q.z[k] > zc) return; L.d[k] = c; keep.add(k); if (!Q.g[k]) Q.g[k] = -1; };
  const run = (pts, c) => { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.ceil(Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) * 1.5) || 1; for (let t = 0; t <= n; t++) px(...Q.at(V.mix(a, b, t / n)), c); } };
  // the lip: lifted off the teeth, a dark fold turned up at the corner
  run([h.at(9.4, -7.4, 5), h.at(10.4, -6.2, 4.6), h.at(14, -5.6, 4), h.at(18, -4.6, 3.4), h.at(22, -3.8, 2.6), h.at(25.6, -4.4, 2)], INK);
  const tooth = (P, rows) => { const [X, Y] = Q.at(P); rows.forEach((r, y) => r.forEach(([x, i]) => px(X + x, Y + y, CLAW[i]))); };
  for (const [a, b] of S.p.shut ? [] : [[12.6, -6.8], [15, -6.4], [17.4, -5.8]]) tooth(h.at(a, b, 3.4), [[[0, 3], [1, 2]], [[0, 2]]]);
  tooth(h.at(20.8, -5, 3), [[[0, 3], [1, 2]], [[0, 3], [1, 2]], [[0, 3], [1, 2]], [[0, 3]], [[0, 2]]]);
  if (!S.p.shut) { tooth(j.at(22.4, -4.6, 2), [[[0, 3]], [[0, 3]], [[0, 3], [1, 2]], [[0, 3], [1, 2]]]); tooth(j.at(16, -5, 2.6), [[[0, 3]], [[0, 2]]]); tooth(j.at(18.6, -5, 2.6), [[[0, 3]]]); }
  run([h.at(18, 1.8, 2.6), h.at(19.4, -1.2, 3.2)], COAT[1]); run([h.at(21.4, 1.2, 2.2), h.at(22.6, -1.4, 2.8)], COAT[1]);       // the wrinkles over the nose
  if (S.p.yaw > 60) { const [X, Y] = Q.at(h.at(11.6, 0.8, -5.2)); px(X, Y, EYE[2]); px(X + 1, Y, EYE[1]); }   // seen from before: the other eye
  // the eye, a coal under a heavy brow
  const [ex, ey] = Q.at(h.at(11.6, 0.8, 5.2)), put = (T) => { for (const [i, q, c] of T) px(ex + i, ey + q, c); };
  if (S.p.shut) put([[-3, 0, COAT[0]], [-2, 1, COAT[0]], [-1, 1, COAT[0]], [0, 1, COAT[0]], [1, 1, COAT[0]], [2, 0, COAT[0]], [-2, 0, COAT[3]], [-1, 0, COAT[4]], [1, 0, COAT[3]], [-3, -1, COAT[4]], [-2, -1, COAT[4]], [-1, -1, COAT[4]]]);
  else put([[-4, 0, COAT[1]], [-3, 0, COAT[0]], [-2, 0, EYE[0]], [-1, 0, EYE[2]], [0, 0, EYE[2]], [1, 0, EYE[1]], [2, 0, COAT[0]], [-3, -1, COAT[0]], [-2, -1, COAT[0]], [-1, -1, COAT[0]], [0, -1, COAT[0]], [1, -1, COAT[0]], [2, 1, COAT[0]], [3, 1, COAT[1]], [-1, 1, EYE[1]], [0, 1, EYE[0]], [1, 1, COAT[0]], [-2, 1, COAT[0]], [-4, -2, COAT[4]], [-3, -2, COAT[5]], [-2, -2, COAT[5]], [-1, -2, COAT[5]], [0, -2, COAT[4]], [-5, -3, COAT[4]], [-4, -3, COAT[5]], [-3, -3, COAT[4]]]);
}
// ---------------------------------------------------------------- the harness: bands laid on the skin of him. A band goes round a centre in a
// plane (u, v) and stands on whatever of him it finds there; only what faces the eye is drawn, and an arm or a head before it hides it
function band(L, Q, tr, c, u, v, a0, a1, w, R, o = {}) {
  const P = []; for (let i = 0; i <= 26; i++) { const a = (a0 + (a1 - a0) * i / 26) * rad, { s, n } = skinAt(tr, c, V.add(V.mul(u, Math.cos(a)), v, Math.sin(a))); P.push({ p: V.add(s, n, o.off ?? 1.6), n }); }
  tape(L, Q, P.map((q) => q.p), P.map((q) => q.n[2] > -0.12), w, R, o); return P;
}
// a flat strap through points: its upper edge lit, its lower in shadow, a stitch of dark where it is long enough to need one
function tape(L, Q, P, vis, w, R, o = {}) {
  const { W, H, OX, OY } = Q, n = P.length - 1, N = n * 4, S = [], on = [], keep = (Q.keep ??= new Set()), body = new Map(); for (let i = 0; i <= N; i++) { S.push(crv(P, i / 4)); on.push(!vis || vis[Math.round(i / 4)]); }
  const xs = S.map((q) => q[0] + OX), ys = S.map((q) => q[1] + OY), r = w / 2;
  for (let Y = Math.max(0, Math.floor(Math.min(...ys) - r)); Y <= Math.min(OY - 1, Math.max(...ys) + r); Y++) for (let X = Math.max(0, Math.floor(Math.min(...xs) - r)); X <= Math.min(W - 1, Math.max(...xs) + r); X++) {
    let m = 1e9, b = 0; for (let i = 0; i <= N; i++) { if (!on[i]) continue; const d = (X + 0.5 - xs[i]) ** 2 + (Y + 0.5 - ys[i]) ** 2; if (d < m) { m = d; b = i; } } if (Math.sqrt(m) > r) continue;
    const A = S[Math.max(0, b - 1)], B = S[Math.min(N, b + 1)], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, t = ((X + 0.5 - xs[b]) * -dy + (Y + 0.5 - ys[b]) * dx) / l, lit = (-dy * LIGHTUP[0] + dx * LIGHTUP[1]) / l * t / r;
    body.set(Y * W + X, [lit > 0.34 ? 1 : lit < -0.4 ? -1 : 0, S[b][2]]); }
  const z = o.up ?? 3.4, free = (k, q) => !Q.g[k] || Q.z[k] < q + z;
  for (const [k, [, q]] of body) for (const j of [k + W, k - W, k + 1, k - 1]) if (!body.has(j) && L.d[j] && free(j, q) && !keep.has(j) && (j === k + W || o.line)) L.d[j] = R[0];
  for (const [k, [d, q]] of body) if (free(k, q)) { L.d[k] = R[clamp((o.base ?? 3) + d, 0, R.length - 1)]; keep.add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = q; } }
}
// a ring or a buckle of iron, r px from its middle, seen flat
function ring(L, Q, p, r, z = 4) { const { W, OX, OY } = Q, cx = Math.floor(p[0] + OX), cy = Math.floor(p[1] + OY); for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i, j), k = (cy + j) * W + cx + i; if (d > r + 0.9 || (Q.g[k] && Q.z[k] > p[2] + z)) continue; L.d[k] = d > r + 0.3 ? INK : d < r - 0.8 ? HIDE[1] : IRON[j < 0 ? 5 : i > 0 && j > 0 ? 3 : 4]; (Q.keep ??= new Set()).add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = p[2]; } } }
// a chain wound round him: links of one length laid along the skin, those behind him left out
function wound(L, Q, tr, c, u, v, S) {
  const A = []; for (let i = 0; i <= 90; i++) { const a = (-190 + 380 * i / 90) * rad, { s, n } = skinAt(tr, c, V.add(V.mul(u, Math.cos(a)), v, Math.sin(a))); A.push([V.add(s, n, 2.4), n]); }
  let run = []; const lay = () => { if (run.length > 3) links(L, Q, run, S, null, 9); run = []; };
  let last = null; for (const [q, n] of A) { if (n[2] < -0.05) { lay(); last = null; continue; } if (!last || Math.hypot(q[0] - last[0], q[1] - last[1]) >= 4.7) { run.push(q); last = q; } } lay();
}
function harness(L, Q, S, trace) {
  const { che, neck, pel } = S, tr = Q.groups.find((g) => g && g.name === 'trunk'), nn = V.unit(V.add(neck.F, che.U));
  if (trace) tape(L, Q, trace.map((q) => [q[0], q[1], S.tug[2] + 1]), null, 3.4, HIDE, { base: 3, up: 2, line: 1 });   // the torn trace
  band(L, Q, tr, pel.at(0.4, 6), pel.F, pel.N, -150, 150, 4.2, HIDE);                                                  // the belly band
  band(L, Q, tr, che.at(0, -10.4), che.F, che.N, -150, 150, 4.6, HIDE);                                                 // the girth, behind the arms
  band(L, Q, tr, che.at(2, 2), che.F, V.mul(che.U, -1), -8, 74, 4.6, HIDE, { off: 2 });                               // the breast strap, collar to girth
  wound(L, Q, tr, neck.at(-1.6, 0.2), neck.U, neck.N, S);                                                                 // the chain round his neck
  ring(L, Q, S.tug, 2, 6); ring(L, Q, S.ring, 3, 9);
}
// the chain: P its joints from the cuff out, a link to each span, turn about: one seen flat (a ring), one on its edge. Hard pixels, lit from above
function links(L, Q, P, S, z = S.ring[2] + 4, up1 = 3) {
  const keep = Q.keep, body = new Set(), LK = [], up = LIGHTUP;
  for (let i = 0; i + 1 < P.length; i++) { const [a, b] = [P[i], P[i + 1]], cx = (a[0] + b[0]) / 2 + OX, cy = (a[1] + b[1]) / 2 + OY, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, c = (b[0] - a[0]) / l, s = (b[1] - a[1]) / l, flat = !(i & 1), ru = flat ? 3.7 : 3.1, rv = flat ? 2.6 : 1.15, one = new Map(); LK.push({ b: one, z: z ?? (a[2] + b[2]) / 2 + up1 });
    for (let Y = Math.floor(cy - 5); Y <= cy + 5; Y++) for (let X = Math.floor(cx - 5); X <= cx + 5; X++) { if (X < 0 || Y < 0 || X >= W || Y >= OY) continue; const dx = X + 0.5 - cx, dy = Y + 0.5 - cy, u = dx * c + dy * s, v = -dx * s + dy * c; if ((u / ru) ** 2 + (v / rv) ** 2 > 1 || (flat && (u / 1.9) ** 2 + (v / 0.85) ** 2 < 1)) continue; const g = (dx * up[0] + dy * up[1]) / (flat ? 3 : 2); one.set(Y * W + X, IRON[g > 0.3 ? 5 : g > -0.35 ? 4 : 3]); body.add(Y * W + X); } }
  const FREE = (q) => (k) => !Q.g[k] || Q.z[k] < q || body.has(k) && keep.has(k), shows = ({ b, z: q }) => { const free = FREE(q); let n = 0; for (const k of b.keys()) if (free(k)) n++; return n >= b.size * 0.66; };
  const SEEN = LK.map(shows); SEEN.forEach((v, i) => { if (!v) return; let a = i, c = i; while (SEEN[a - 1]) a--; while (SEEN[c + 1]) c++; LK[i].run = c - a + 1; });   // a link or two by themselves are not a chain
  for (const { b, z: q, run = 0 } of LK) {
    if (run < 3) continue; const free = FREE(q);
    for (const k of b.keys()) for (const j of [k + 1, k - 1, k + W, k - W]) if (!body.has(j) && L.d[j] && free(j)) { L.d[j] = INK; keep.add(j); }
    for (const [k, c] of b) if (free(k)) { L.d[k] = c; keep.add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = q; } }
  }
}
const SMEAR = [COAT[3], COAT[4], BE.slag[5], BE.slag[6]];
const LIGHTUP = [0.5, -0.86];

// ---------------------------------------------------------------- the chain, run as a chain
// get(t): where the thing it hangs from is at tick t (the root's going added). It falls, it swings, it drags on the floor
function rope(get, N, runs, marks, settleFirst, NODES, LINK) {
  let P = null, O = null, was = null; const out = new Map(), S = 4;
  const tick = (p, dx) => { if (!P) { P = Array.from({ length: NODES }, (_, i) => [p[0] - i * 1.5, Math.min(-2.9, p[1] + i * LINK)]); O = P.map((q) => [...q]); was = p; }
    for (let sub = 1; sub <= S; sub++) { const h = [mix(was[0], p[0], sub / S), mix(was[1], p[1], sub / S)];
      for (let i = 1; i < NODES; i++) { const q = P[i], o = O[i], low = q[1] > -3.5, vx = (q[0] - o[0]) * (low ? 0.8 : 0.99), vy = (q[1] - o[1]) * 0.99; O[i] = [q[0], q[1]]; P[i] = [q[0] + vx, q[1] + vy + 0.03]; }
      for (let i = 0; i < NODES; i++) { P[i][0] -= dx / S; O[i][0] -= dx / S; }   // the root goes on, so the floor goes back
      for (let k = 0; k < 20; k++) { P[0] = [...h]; for (let i = 0; i + 1 < NODES; i++) { const a = P[i], b = P[i + 1], ex = b[0] - a[0], ey = b[1] - a[1], l = Math.hypot(ex, ey) || 0.01, d = (l - LINK) / l, wa = i ? 0.5 : 0, wb = i ? 0.5 : 1; a[0] += ex * d * wa; a[1] += ey * d * wa; b[0] -= ex * d * wb; b[1] -= ey * d * wb; } for (let i = 1; i < NODES; i++) if (P[i][1] > -2.9) P[i][1] = -2.9; }
    } was = p; };
  if (settleFirst) for (let t = 0; t < 90; t++) { const g = get(-1); tick(g.p, 0); }
  for (let r = 0; r < runs; r++) for (let t = 0; t < N; t++) { const { p, dx } = get(t); tick(p, dx); if (r === runs - 1 && marks.has(t)) out.set(t, P.map((q) => [...q])); }
  return out;
}

// ---------------------------------------------------------------- how he moves
// Quick and loose where the Moonhowler is slow: he breathes from the shoulders, his hands never close, he leads with his chest. x and y in
// the Lycan's measure (Z); ticks in play
export const IDLE = { b: [-13, 38.4], yaw: 29, cy: 8, pp: 5, cp: 25, nk: 13, ny: -6, hd: 14, hy: -8, hr: 0, jaw: 12, ear: 0.12, br: 0.3,
  fN: [-22, 0, 58], fF: [12.4, 0, 47], aN: [23, -26, 10], aF: [30, -11, -4], hN: [24, 1.4, 0.4], hF: [-4, 1.4, 0.4], tl: [-30, -42, 44], wind: 0 };
const I = IDLE, P = (o, b = I) => ({ ...b, ...o });
const SPR = { K: { w: [0.04, 0.2], r: [0.08, 0.4], q: [0.05, 0.22], s: [0.045, 0.2] },
  hang: (n, o, v) => { const dr = n.tl[0] - o.tl[0], up = n.b[1] - o.b[1], dc = n.cp - o.cp + (n.nk - o.nk) * -0.3; return { w: [clamp2(v * 0.17, -0.9, 1), dc * 0.012], r: [n.tl[0] + clamp2(Math.abs(v) * 7, 0, 26) - n.pp * 0.1], q: [n.tl[1] + clamp2(v * 5, -8, 26), dr * 0.5 + clamp2(up, -1.2, 1.2) * 1.2], s: [n.tl[2] + clamp2(v * 6, -8, 30), dr * 0.8 + clamp2(up, -1.2, 1.2) * 1.6] }; },
  put: (p, s) => ({ ...p, wind: (p.wind || 0) + s.w, tl: [s.r, clamp2(s.q, -90, 80), clamp2(s.s, -110, 90)] }) };
const SPEED = 0.74, RUN = 2.6;
function prowl(n = 12, d = 6) {
  const st = SPEED * d, K = []; for (let j = 0; j < n; j++) {
    const a = (j / n) * 2 * Math.PI, foot = (ph, x0) => { const q = ((j / n + ph) % 1) * n; if (q < 7) return [x0 + (3 - q) * st, 0, q < 1 ? 48 : 52 + q * 4, 0]; const t = (q - 6) / 6, u = t * t * (3 - 2 * t); return [x0 + mix(-3, 3, u) * st, Math.sin(Math.min(1, t) * Math.PI) * 7, mix(84, 48, t), mix(34, -8, t)]; };
    const s = Math.cos(a), lo = Math.cos(2 * a);   // the shoulders roll the other way from the hips, and the hands with them
    K.push([d, P({ b: [-13 + Math.sin(2 * a) * 0.8, 36.6 - lo * 1.7], yaw: 28 + s * 8, cy: 8 - s * 17, pp: 9, cp: 30 + Math.sin(2 * a) * 2.4, nk: 10 - Math.sin(2 * a - 0.8) * 3.6, hd: 15 + Math.sin(2 * a - 0.8) * 3, jaw: 13, ear: 0.25, br: 0.4 + lo * 0.4,
      fN: foot(0, -2), fF: foot(0.5, 3), aN: [20 - s * 10, -27 - s * 1.6, 10], aF: [24 + s * 10, -15 + s * 4, -4], hN: [30 - s * 18, 1.3, 0.42], hF: [8 + s * 16, 1.3, 0.42], tl: [-28, -34 + s * 8, 26 - Math.sin(a) * 14] }), st]);
  } return K;
}
function gallop(n = 8, d = 3) {
  const st = RUN * d, K = [], leg = (j, k, x0, held, back, fore, up) => { const q = (j - k + n) % n; if (q < held) return [x0 - q * st, 0, 0, q]; const t = (q - held + 1) / (n - held + 1), u = t * t * (3 - 2 * t), e = x0 - (held - 1) * st; return [mix(e - back, x0 + fore, u), Math.sin(t * Math.PI) * up, 0, held + t]; };
  const Y = [30, 29, 31, 33.4, 33.4, 32, 31, 31], CP = [70, 66, 66, 72, 80, 86, 86, 78], PP = [44, 50, 60, 70, 72, 66, 54, 42], NK = [12, 16, 14, 6, 0, -2, 2, 8];
  for (let j = 0; j < n; j++) { const hN = leg(j, 0, -20, 3, 8, 2, 12), hF = leg(j, 1, -14, 3, 8, 2, 13), aN = leg(j, 4, 17, 3, 9, 4, 11), aF = leg(j, 5, 22, 3, 9, 4, 12), sl = (h) => (h[3] < 1 ? 46 : h[3] < 2 ? 62 : h[3] < 3 ? 82 : mix(112, 40, h[3] - 3)), hs = (h) => (h[3] < 1 ? [4, 1.2, 0.1] : h[3] < 2 ? [8, 1.1, 0.12] : h[3] < 3 ? [46, 0.9, 0.2] : [mix(100, -8, h[3] - 3), 0.7, mix(0.8, 0.2, h[3] - 3)]);
    K.push([d, P({ b: [-32, Y[j]], yaw: 20, cy: 2, pp: PP[j], cp: CP[j], nk: NK[j], hd: 15, jaw: 20, ear: 0.8, br: j > 1 && j < 5 ? 1.4 : 0.2, fN: [hN[0], hN[1], sl(hN), hN[3] >= 3 ? 40 : 0], fF: [hF[0], hF[1], sl(hF), hF[3] >= 3 ? 40 : 0], gN: [aN[0], aN[1]], gF: [aF[0], aF[1]], hN: hs(aN), hF: hs(aF), tl: [-15, -6, 4] }), st]); }
  return K;
}
const CR = P({ b: [-20, 26], yaw: 24, cy: 4, pp: 30, cp: 58, nk: -4, hd: 8, jaw: 18, ear: 0.7, br: 0.8, fN: [-26, 0, 44], fF: [2, 0, 40], gN: [11, 0], gF: [22, 0], hN: [8, 1.3, 0.14], hF: [6, 1.3, 0.14], tl: [-8, -30, -50] });
const DOWN = P({ b: [-20, 23], yaw: 24, cy: 4, pp: 40, cp: 72, nk: -10, hd: 18, jaw: 8, ear: 0.5, br: 0.2, fN: [-27, 0, 40], fF: [0, 0, 36], gN: [17, 0], gF: [28, 0], hN: [4, 1.4, 0.1], hF: [4, 1.4, 0.1], tl: [-24, -20, -30] });
// the three cuts of the frenzy: the near hand drawn back over the shoulder and brought across at a man's head; the far hand from below; both
const BACK1 = P({ b: [-17, 36], yaw: 40, cy: 26, pp: 2, cp: 10, nk: 14, ny: -26, hd: 16, hy: -16, jaw: 24, ear: 0.8, br: 1.4, fN: [-25, 0, 54], fF: [13, 0, 58], aN: [-16, 16, 12, -0.9, 0.1, 0.4], aF: [27, -14, -4], hN: [-150, 1.5, 0.5], hF: [-6, 1.5, 0.4], tl: [-40, -10, -10] });
const CUT1 = P({ b: [-7, 33.6], yaw: 16, cy: -16, pp: 18, cp: 38, nk: 2, hd: 20, jaw: 30, ear: 1, br: 0.4, fN: [-24, 0, 76], fF: [17, 0, 46], aN: [38, -13, -2, -0.2, 0.9], aF: [4, -28, -6], hN: [22, 1.7, 0.34], hF: [70, 1, 0.5], tl: [-10, -8, -10] });
const BACK2 = P({ b: [-9, 30.4], yaw: 14, cy: -20, pp: 24, cp: 48, nk: 4, hd: 16, jaw: 24, ear: 0.9, br: 0.6, fN: [-24, 0, 66], fF: [16, 0, 46], aN: [26, -22, 0, -0.3, 0.9], aF: [-42, 3, 2, -0.5, 0.5], hN: [40, 1.4, 0.5], hF: [172, 1.7, 0.2], tl: [-4, -30, -40] });
const CUT2 = P({ b: [-8, 38], yaw: 34, cy: 20, pp: 4, cp: 14, nk: 18, ny: -18, hd: 10, hy: -10, jaw: 32, ear: 1, br: 1, fN: [-24, 0, 70], fF: [16, 0, 50], aN: [6, -30, 12], aF: [33, 18, 2, -0.1, 1], hN: [80, 1.2, 0.5], hF: [-64, 1.7, 0.32], tl: [-34, 0, 0] });
const HIGH = P({ b: [-13, 43], yaw: 25, cy: 10, pp: -4, cp: 0, nk: 24, ny: -10, hd: 26, jaw: 34, ear: 0.8, br: 1.6, fN: [-24, 0, 72], fF: [10, 0, 68], aN: [-1, 34, 7, -0.5, 0.2, 0.9], aF: [10, 35, -5, 0.7, 0.4], hN: [-96, 1.4, 0.5], hF: [-78, 1.4, 0.5], tl: [-40, -20, -40] });
const STRUCK = P({ b: [-11, 26], yaw: 20, cy: 0, pp: 40, cp: 66, nk: 12, hd: 16, jaw: 30, ear: 1, br: 0, fN: [-28, 0, 62], fF: [3, 0, 44], gN: [36, 0, 2], gF: [45, 0, -2], hN: [6, 1.6, 0.16], hF: [4, 1.6, 0.16], tl: [-2, -10, -20], wind: 0 });
// the haul: down on three limbs with his shoulder to it, as he was once made to stand to a load; and then he goes
const SET = P({ b: [-25, 27], yaw: 26, cy: 10, pp: 40, cp: 68, nk: -14, ny: -4, hd: 4, jaw: 16, ear: 1, br: 1.2, fN: [-38, 0, 62], fF: [-8, 0, 40], gN: [8, 0, 2], aF: [4, -26, -8, -0.9, 0.2], hN: [4, 1.5, 0.1], hF: [90, 0.8, 0.8], tl: [-30, 0, 0] });
const SPENT = P({ b: [-16, 28], yaw: 26, cy: 4, pp: 28, cp: 60, nk: -16, hd: 34, jaw: 24, ear: 0.5, br: 1.8, fN: [-25, 0, 46], fF: [8, 0, 42], gN: [17, 0, 2], aF: [16, -28, -6], hN: [4, 1.3, 0.14], hF: [66, 0.9, 0.7], tl: [-6, -34, -50] });
// goaded: shoulders up round his ears, arms down and wide, every hair on end: hit me
const GOAD = P({ b: [-17, 36.6], yaw: 50, cy: 4, pp: -2, cp: 0, nk: 24, ny: -16, hd: -10, jaw: 34, ear: 0.2, br: 2, fN: [-28, 0, 56], fF: [12, 0, 50], aN: [-22, -20, 14, -0.7, -0.4, 0.9], aF: [34, -8, -14, 0.3, -0.9], hN: [96, 1.9, 0.14], hF: [-26, 1.9, 0.14], tl: [-40, -16, 6], hack: 1 });
const THUMP = P({ b: [-17.6, 35.6], cp: 6, hd: 2, nk: 16, jaw: 18, br: 1.2, aN: [15, -15, 16, -0.4, -0.7, 0.9], hN: [-30, 0.5, 1.5] }, GOAD);
const LIE = P({ shut: 1, b: [-30, 11], yaw: 16, cy: 2, pp: 88, cp: 88, nk: 72, ny: -4, hd: 4, hy: -6, hr: 6, jaw: 1, ear: 0.9, br: -0.8, fN: [-52, 0, 12], fF: [-40, 0, 16], aN: [17, -30, 6, -0.3, -0.55, 0.9], gN: [-6, -1, 16], gF: [-16, -1], hN: [6, 1, 0.2], hF: [2, 1, 0.3], tw: 0.78, tl: [2, 0, 0] });
const CLIPS = {
  idle: { loop: 1, keys: () => [[6, P({})], [6, P({ b: [-13, 39.2], br: 1.2, cp: 23.6, nk: 15, aN: [16.6, -21.6, 10], aF: [29, -10.6, -4], tl: [-22, -30, -36] })], [7, P({ b: [-12.8, 39.8], br: 1.9, cp: 22.4, nk: 17, hd: 13, jaw: 9, aN: [16.4, -21, 10], aF: [28.8, -10, -4], hN: [20, 1.6, 0.32], hF: [-8, 1.6, 0.32], tl: [-20, -28, -20] })], [6, P({ b: [-13, 39.2], br: 1.2, cp: 24, nk: 15, jaw: 15, hN: [22, 1.5, 0.36], tl: [-22, -20, -8] })], [6, P({ b: [-13.2, 38], br: 0.2, cp: 26, nk: 12, jaw: 18, tl: [-25, -18, -12] })], [7, P({ b: [-13.4, 37.4], br: -0.2, cp: 27, nk: 10, hd: 15, jaw: 17, aN: [17.4, -24, 10], aF: [29, -13, -4], hN: [28, 1.3, 0.46], hF: [0, 1.3, 0.46], tl: [-26, -22, -20] })]] },
  move: { loop: 1, speed: 0.8, keys: () => prowl() },
  run: { loop: 1, speed: 2.8, keys: () => gallop() },
  // one hand, over and across
  attack: { keys: () => [[5, P({ aN: [-23, 1, 13, -0.9, 0.1, 0.6], hN: [-176, 1.4, 0.4] }, mix2(I, BACK1, 0.5))], [7, BACK1], [8, P({ b: [-18, 35.4], cy: 29, br: 1.9, jaw: 28, aN: [-18, 17, 12, -0.9, 0.1, 0.4], tl: [-42, -14, -20] }, BACK1)], [4, P({ jaw: 34, b: [-6.4, 33.2] }, CUT1), 0, { sm: [['aN', 0.05, 16, undefined, 4, [2, 0]]] }], [5, CUT1], [8, P({ b: [-9, 32.6], cy: -14, aN: [31, -19, -1, -0.2, 0.9], hN: [44, 1.4, 0.5], jaw: 18, tl: [-18, -14, -20] }, CUT1)], [7, mix2(P({ b: [-11, 35], cy: -4, cp: 34, aN: [22, -25, 6], aF: [18, -22, -5] }), I, 0.4)]], hit: { 3: [10, -76, 66, 54] } },
  // a snap of the jaws, his weight behind it
  bite: { keys: () => [[6, P({ b: [-20, 33], pp: 14, cp: 36, nk: 40, hd: 22, jaw: 6, ear: 0.7, br: 1.2, fN: [-26, 0, 48], fF: [10, 0, 48], aN: [6, -28, 12, -0.9, 0.2], aF: [16, -24, -8], hN: [60, 1.4, 0.5], hF: [40, 1.4, 0.5] })], [8, P({ b: [-21, 32], pp: 16, cp: 34, nk: 48, hd: 24, jaw: 42, ear: 1, br: 1.8, fN: [-26, 0, 46], fF: [10, 0, 48], aN: [4, -28, 13, -0.9, 0.2], aF: [14, -24, -9], hN: [66, 1.5, 0.5], hF: [46, 1.5, 0.5] })], [4, P({ b: [-6, 31], pp: 30, cp: 60, nk: -6, hd: 10, jaw: 30, ear: 1, br: 0.4, fN: [-24, 0, 78], fF: [17, 0, 44], aN: [-4, -28, 12, -0.9, 0.2], aF: [4, -26, -9], hN: [100, 1.4, 0.5], hF: [90, 1.4, 0.5], tl: [-4, 0, 0] })], [6, P({ b: [-5.6, 30.6], pp: 30, cp: 62, nk: -10, hd: 14, jaw: 2, ear: 1, br: 0.2, fN: [-24, 0, 78], fF: [17, 0, 44], aN: [2, -30, 11], aF: [10, -28, -8], hN: [84, 1.2, 0.5], hF: [70, 1.2, 0.5], tl: [-8, -4, -4] })], [7, mix2(P({ b: [-11, 34], pp: 14, cp: 42, nk: 0, hd: 20, jaw: 8 }), I, 0.3)]], hit: { 2: [14, -62, 46, 36], 3: [14, -58, 46, 36] } },
  // up from the floor at a man who goes over his head
  upclaw: { keys: () => [[4, mix2(I, BACK2, 0.6)], [8, BACK2], [4, CUT2, 0, { sm: [['aF', 0.4, -16, undefined, 4, [2, 0]]] }], [6, P({ b: [-9, 39], aF: [30, 22, 1, -0.1, 1], hF: [-78, 1.6, 0.4], jaw: 28 }, CUT2)], [7, mix2(CUT2, I, 0.55)]], hit: { 2: [14, -112, 56, 104] } },
  // the frenzy: across at the head, up from below, and both hands down. Then he has nothing left
  frenzy: { keys: () => [[5, P({ aN: [-23, 1, 13, -0.9, 0.1, 0.6], hN: [-176, 1.4, 0.4] }, mix2(I, BACK1, 0.55))], [8, BACK1], [9, P({ b: [-18, 35.4], cy: 29, br: 1.9, jaw: 30, aN: [-18, 17, 12, -0.9, 0.1, 0.4], tl: [-42, -14, -20] }, BACK1)], [4, P({ jaw: 34, b: [-6.4, 33.2] }, CUT1), 4, { sm: [['aN', 0.05, 16, undefined, 4, [2, 0]]] }], [6, mix2(CUT1, BACK2, 0.5), 2], [12, BACK2], [4, CUT2, 5, { sm: [['aF', 0.4, -16, undefined, 4, [2, 0]]] }], [5, P({ b: [-9, 39], aF: [30, 22, 1, -0.1, 1], hF: [-78, 1.6, 0.4], jaw: 28 }, CUT2)], [6, mix2(CUT2, HIGH, 0.7)], [12, HIGH], [3, P({ b: [-9, 37], yaw: 21, cy: 0, pp: 18, cp: 32, nk: 4, hd: 24, jaw: 40, ear: 1, br: 0.6, fN: [-26, 0, 76], fF: [5, 0, 58], aN: [25, 24, 6, 0.2, 1], aF: [32, 21, -3, 0.2, 1], hN: [-14, 1.6, 0.3], hF: [-6, 1.6, 0.3], tl: [-10, 0, 0] }), 3], [5, P({ jaw: 38, b: [-9, 25.4], cp: 70 }, STRUCK), 0, { sm: [['aF', 0, 8, undefined, 4, [2, 0]], ['aN', 0, 8, undefined, 3, [2, 0]]] }], [6, STRUCK], [10, SPENT], [10, P({ b: [-16, 27], br: 0, cp: 62, jaw: 14, tl: [-4, -30, -30] }, SPENT)], [10, SPENT], [8, mix2(P({ b: [-15, 33], pp: 15, cp: 42, fF: [11, 0, 48] }), I, 0.35)]],
    hit: { 3: [10, -76, 66, 54], 6: [14, -108, 56, 100], 10: [20, -104, 58, 46], 11: [24, -72, 58, 72] } },
  // new: the haul. He sets his shoulder, and goes
  set: { keys: () => [[5, mix2(I, SET, 0.5)], [6, P({ fN: [-31, 0, 56], b: [-23, 27.4] }, SET)], [6, P({ b: [-24, 26], fN: [-36, 6, 84, 24], cp: 74, br: 1.8, jaw: 12, tl: [-34, 4, 10] }, SET)], [9, P({ b: [-29, 24], cp: 78, nk: -20, hd: 12, br: 2, fN: [-45, 0, 66], jaw: 26, tl: [-30, -4, 0] }, SET)]] },
  charge: { loop: 1, speed: 4.2, keys: () => gallop(8, 2).map(([d, p]) => [d, { ...p, cp: p.cp - 4, nk: -14, hd: 2, jaw: 26, ear: 1, tl: [-10, 0, 0] }, 4.2 * d / Z]), hit: Object.fromEntries(Array.from({ length: 8 }, (_, j) => [j, [4, -46, 38, 42]])) },
  skid: { spring: { from: 3 }, keys: () => [[6, P({ b: [-25, 26], yaw: 34, cy: 12, pp: -8, cp: 6, nk: 16, hd: 14, jaw: 20, ear: 1, br: 0.6, fN: [-2, 0, 26], fF: [21, 0, 24], aN: [-20, -20, 16, -0.9, 0.2], aF: [28, 4, -8], hN: [80, 1.6, 0.3], hF: [30, 1.6, 0.3], tl: [-30, 10, 20] }), 10], [7, P({ b: [-20, 29], yaw: 32, cy: 10, pp: 12, cp: 34, nk: 6, hd: 16, jaw: 16, ear: 0.7, br: 0.8, fN: [-17, 0, 46], fF: [17, 0, 40], aN: [2, -30, 13], aF: [20, -20, -7], hN: [60, 1.5, 0.35], hF: [20, 1.5, 0.35], tl: [-24, -10, -10] }), 3], [7, mix2(P({ b: [-15, 34], cp: 32 }), I, 0.4)]] },
  // the wall was nearer than he thought: sat down on his haunches, his head going round
  daze: { loop: 1, keys: () => { const D = P({ shut: 1, flat: 1, b: [-20, 20], yaw: 38, cy: 2, pp: -8, cp: 2, nk: 10, hd: 24, jaw: 26, ear: 1, br: 0.4, fN: [-4, 0, 16], fF: [16, 0, 16], aN: [11, -33, 11, -0.9, 0.1, 0.5], aF: [16, -31, -5], hN: [78, 0.9, 0.5], hF: [70, 0.9, 0.5], tl: [4, -14, -14] });
    return [[9, P({ hr: 18, cp: 5, hd: 28, hy: 4 }, D)], [8, P({ hr: 7, cp: 9, hd: 38, b: [-20.4, 19.6], jaw: 20 }, D)], [9, P({ hr: -15, cp: 3, hd: 30, hy: -6, br: 1 }, D)], [8, P({ hr: -4, cp: -4, hd: 10, nk: 18, br: 1.4, jaw: 30 }, D)]]; } },
  howl: { keys: () => { const H = P({ b: [-14, 39.4], yaw: 32, cy: 6, pp: -5, cp: 0, nk: 48, ny: -4, hd: -48, hy: 0, jaw: 30, ear: 1, br: 1.8, hack: 1, fN: [-26, 0, 60], fF: [15, 0, 54], aN: [-10, -26, 16, -0.8, 0.2, 0.8], aF: [30, -14, -12, -0.3, 0.9], hN: [70, 1.9, 0.3], hF: [16, 1.9, 0.3], tl: [-20, -34, -36] });
    return [[6, P({ b: [-16, 34], cp: 42, nk: -4, hd: 28, jaw: 4, br: 1.4, ear: 0.6 })], [9, P({ b: [-17, 32.6], cp: 46, nk: -10, hd: 34, jaw: 3, br: 1.9, ear: 0.7, aN: [8, -27, 12], tl: [-34, -36, -40] })], [6, H], [8, P({ b: [-14.6, 38.8], jaw: 27, nk: 45, hr: 4 }, H)], [8, P({ b: [-14, 39.4], jaw: 32, nk: 49, hr: -3 }, H)], [8, P({ b: [-14.4, 38.4], jaw: 22, nk: 43, hd: -40, br: 0.8 }, H)], [8, mix2(P({ b: [-14, 37] }), I, 0.5)]]; }, },
  crouch: { keys: () => [[5, mix2(I, CR, 0.55)], [5, P({ b: [-20, 27] }, CR)], [6, CR]] },
  lurk: { loop: 1, keys: () => [[8, CR], [8, P({ b: [-21, 25.4], br: 1.3, jaw: 13, nk: -3, tl: [-4, -36, -66] }, CR)], [8, P({ b: [-21.4, 25], br: 1, jaw: 12, nk: -2, ear: 1, tl: [-2, -24, -20] }, CR)], [8, P({ b: [-20.4, 25.6], br: 0.4, jaw: 15, nk: -4, tl: [-6, -20, -18] }, CR)]] },
  air: { loop: 1, spring: { from: 2.6 }, keys: () => [[6, P({ b: [-23, 40], yaw: 20, cy: 2, pp: 34, cp: 46, nk: 12, hd: 6, jaw: 30, ear: 1, br: 1, fN: [-48, 8, 92, 30], fF: [-36, 14, 92, 30], aN: [15, 18, 9, -0.7, 0.6], aF: [27, 20, -4], hN: [-28, 1.7, 0.4], hF: [-38, 1.6, 0.4], tl: [-30, -4, 0] }), 13], [6, P({ b: [-28, 40], yaw: 20, cy: 0, pp: 44, cp: 58, nk: 4, hd: 8, jaw: 36, ear: 1, br: 0.8, fN: [-46, 15, 90, 34], fF: [-34, 19, 88, 34], aN: [24, 14, 8, -0.6, 0.8], aF: [34, 13, -4], hN: [-12, 1.8, 0.36], hF: [-18, 1.7, 0.36], tl: [-24, -4, 0] }), 13], [6, P({ b: [-30, 38], yaw: 20, cy: -2, pp: 48, cp: 66, nk: 0, hd: 10, jaw: 38, ear: 1, br: 0.6, fN: [-36, 13, 78, 24], fF: [-22, 16, 74, 20], aN: [33, -8, 7, -0.5, 0.9], aF: [38, 1, -4], hN: [8, 1.8, 0.32], hF: [6, 1.7, 0.32], tl: [-14, 0, 6] }), 13], [6, P({ b: [-29, 34], yaw: 20, cy: -2, pp: 46, cp: 66, nk: 0, hd: 12, jaw: 34, ear: 1, br: 0.4, fN: [-24, 6, 58, 6], fF: [-8, 8, 54, 4], aN: [34, -18, 7, -0.5, 0.8], aF: [37, -10, -4], hN: [26, 1.8, 0.3], hF: [26, 1.7, 0.3], tl: [-6, 4, 14] }), 13]], hit: { 0: [2, -70, 48, 50], 1: [2, -70, 52, 52], 2: [2, -64, 52, 52], 3: [2, -60, 50, 54] } },
  pland: { spring: { from: 2 }, keys: () => [[4, P({ b: [-19, 21], cp: 80, nk: -16, hd: 28 }, DOWN)], [5, DOWN], [4, P({ b: [-18, 26], pp: 30, cp: 58, nk: -4, gN: undefined, gF: undefined, aN: [12, -30, 6], aF: [23, -28, -4], hN: [60, 1, 0.4], hF: [44, 1, 0.4], fN: [-25, 0, 48], fF: [4, 0, 42] }, DOWN)], [5, mix2(P({ b: [-15, 33], pp: 15, cp: 42, fN: [-23, 0, 56], fF: [10, 0, 48] }), I, 0.4)]] },
  jump: { keys: () => [[6, P({ b: [-18, 27], pp: 24, cp: 48, nk: 0, fN: [-24, 0, 42], fF: [6, 0, 40], aN: [-8, -28, 9, -0.9, 0.3], aF: [2, -30, -5, -0.9, 0.3], hN: [100, 1, 0.5], hF: [90, 1, 0.5], ear: 0.6 })], [6, P({ b: [-16, 42], pp: 10, cp: 28, nk: 16, fN: [-32, 7, 96, 34], fF: [-16, 12, 90, 34], aN: [13, 14, 10, -0.7, 0.6], aF: [23, 12, -4], hN: [-44, 1.4, 0.4], hF: [-26, 1.4, 0.4], ear: 0.8, tl: [-44, 0, 10] })], [6, P({ b: [-16, 36], pp: 16, cp: 36, nk: 6, fN: [-22, 9, 58, 14], fF: [2, 11, 56, 10], aN: [19, -14, 10, -0.6, 0.8], aF: [29, 0, -4], hN: [6, 1.5, 0.35], hF: [0, 1.5, 0.35], ear: 0.6, tl: [-4, -10, 10] })]] },
  land: { keys: () => [[4, P({ b: [-17, 27], pp: 22, cp: 46, nk: -4, hd: 20, fN: [-23, 0, 44], fF: [8, 0, 42], aN: [14, -29, 10], aF: [26, -26, -4], hN: [40, 1.3, 0.3], hF: [36, 1.3, 0.3] })], [6, P({ b: [-15, 33], pp: 13, cp: 36, nk: 5, fN: [-22, 0, 52], fF: [13, 0, 48], aN: [16, -27, 10] })]] },
  hurt: { keys: () => [[4, P({ hack: 1, flat: 1, b: [-20, 37], cp: -4, pp: -4, cy: -8, nk: 28, hd: -8, hr: 9, jaw: 32, ear: 1, br: 1, aN: [22, -10, 11, -0.4, 0.9], aF: [31, 2, -7], hN: [-10, 1.7, 0.3], hF: [-24, 1.6, 0.3], tl: [-6, -10, -10] }), -3], [5, P({ b: [-19, 33.6], cp: 18, pp: 8, cy: -4, nk: 12, hd: 10, hr: 5, jaw: 22, ear: 1, br: 0, fN: [-24, 0, 52], fF: [10, 0, 50], aN: [18, -22, 11], aF: [29, -13, -5], hN: [30, 1.5, 0.4], tl: [-14, -20, -20] }), -2], [4, P({ b: [-17, 33.4], cp: 36, pp: 11, nk: -3, hd: 22, jaw: 12, ear: 0.9, br: 0, fN: [-23, 0, 54], fF: [12, 0, 50], aN: [15, -27, 10] })], [5, mix2(P({ b: [-15, 35.6], cp: 33, nk: 4 }), I, 0.5)]] },
  // flung off somebody's back
  reel: { loop: 1, keys: () => [[6, P({ hack: 1, b: [-18, 34], cp: -30, pp: -34, cy: -6, nk: 30, hd: -10, hr: 8, jaw: 34, ear: 1, br: 1, fN: [4, 16, 20], fF: [18, 22, 20], aN: [20, 10, 12, -0.4, 0.9], aF: [27, 20, -7], hN: [-40, 1.7, 0.3], hF: [-60, 1.6, 0.3], tl: [-10, 10, 20] }), 5], [6, P({ hack: 1, b: [-18, 34], cp: -38, pp: -42, cy: 4, nk: 24, hd: -4, hr: -8, jaw: 26, ear: 1, br: 0.4, fN: [8, 22, 0], fF: [20, 15, 10], aN: [12, 18, 12, -0.4, 0.9], aF: [29, 10, -7], hN: [-70, 1.7, 0.3], hF: [-30, 1.6, 0.3], tl: [-20, 20, 30] }), 5]] },
  // he spends the last of it on his feet: one more swing at nothing, down on both hands, and over
  death: { hold: 1, keys: () => [[4, P({ hack: 1, flat: 1, b: [-18, 37], cp: -2, pp: -2, nk: 34, hd: -14, hr: 8, jaw: 36, ear: 1, br: 1, aN: [22, -8, 11, -0.4, 0.9], aF: [31, 2, -7], hN: [-10, 1.7, 0.3], hF: [-24, 1.6, 0.3], tl: [-4, -10, -10] }), -3], [6, P({ b: [-20, 34], cp: 14, pp: 4, nk: 14, hd: 10, hr: 8, jaw: 22, ear: 0.9, br: 0.2, fN: [-28, 0, 46], fF: [8, 0, 46], aN: [10, -24, 12], aF: [20, -20, -7], hN: [60, 1.1, 0.5], hF: [40, 1.1, 0.5], tl: [-32, -22, -26] })],
    [5, P({ b: [-14, 33], yaw: 18, cy: -14, cp: 34, pp: 16, nk: 0, hd: 26, hr: 10, jaw: 18, ear: 0.9, br: 0, fN: [-26, 0, 60], fF: [14, 0, 44], aN: [30, -20, 0, -0.2, 0.9], aF: [4, -30, -7], hN: [40, 1.2, 0.5], hF: [80, 0.8, 0.7], tl: [-20, -10, -10] })], [6, P({ b: [-20, 22], cp: 60, pp: 26, nk: -14, hd: 36, hr: 6, jaw: 12, ear: 0.8, br: 0, fN: [-38, 0, 14], fF: [0, 0, 36], gN: [18, 0, 4], gF: [30, 0, -4], hN: [6, 1.3, 0.16], hF: [6, 1.3, 0.16], tl: [-14, -16, -24] })],
    [10, P({ b: [-20.6, 21.4], cp: 62, pp: 27, nk: -16, hd: 38, hr: 6, jaw: 16, ear: 0.7, br: 1.3, fN: [-38, 0, 14], fF: [0, 0, 36], gN: [18, 0, 4], gF: [30, 0, -4], hN: [6, 1.3, 0.16], hF: [6, 1.3, 0.16], tl: [-10, -20, -34] })], [9, P({ b: [-21, 20.6], cp: 64, pp: 28, nk: -20, hd: 42, hr: 8, jaw: 9, ear: 0.6, br: 0, fN: [-38, 0, 14], fF: [0, 0, 36], gN: [18, 0, 4], gF: [30, 0, -4], hN: [6, 1.3, 0.16], hF: [6, 1.3, 0.16], tl: [-6, -20, -24] })],
    [5, P({ b: [-22, 16.6], cp: 66, pp: 44, nk: -8, hd: 30, hr: 8, jaw: 10, ear: 0.9, br: 0, fN: [-44, 0, 12], fF: [-10, 0, 20], gN: [16, 0, 6], gF: [24, 0], hN: [10, 1.2, 0.2], hF: [8, 1.2, 0.2], tl: [4, -16, -24] })], [5, P({ b: [-26, 13.6], pp: 70, cp: 80, nk: 20, hd: 18, hr: 8, jaw: 13, fN: [-48, 0, 12], fF: [-32, 0, 14], gN: [17, 0, 8], gF: [20, 0], tw: 0.88, tl: [-10, -4, -6] }, LIE)], [5, P({ b: [-30, 10.2], cp: 90, nk: 62, jaw: 11, hd: 9, tw: 0.8 }, LIE)], [6, P({ b: [-30, 11.8], cp: 86, nk: 76, hd: 1, jaw: 8 }, LIE)], [30, LIE]] },
  // new: he dares you to
  goadin: { keys: () => [[4, mix2(I, GOAD, 0.55)], [5, P({ b: [-18, 31.6], br: 2 }, GOAD)]] },
  goad: { loop: 1, keys: () => [[9, GOAD], [5, P({ b: [-17, 37], aN: [6, -20, 24, -0.9, -0.3, 0.9], hN: [10, 0.6, 1.4], jaw: 26 }, GOAD)], [4, THUMP], [5, P({ aN: [11, -16, 19, -0.4, -0.7, 0.9], jaw: 24, br: 1.8 }, THUMP)], [4, THUMP], [7, P({ b: [-17, 37.2], br: 2.2, jaw: 38, hd: -14 }, GOAD)]] },
  goadhit: { keys: () => [[4, P({ b: [-20, 35], cp: -8, nk: 28, hd: 0, hr: 10, jaw: 20, br: 0.4 }, GOAD), -1], [5, P({ b: [-14, 35], cp: 14, nk: 8, hd: -4, jaw: 46, br: 2, hr: -3 }, GOAD)]] },
  turn: { spring: { from: -1.6, start: { w: -0.9, s: 40 } }, keys: () => [[4, P({ sh: 13, b: [-7, 36.6], yaw: 74, cy: 14, cp: 22, ny: 0, hy: -10, nk: 10, fN: [-10, 0, 62], fF: [6, 0, 58], aN: [4, -27, 11], aF: [12, -24, -7], hN: [54, 1.2, 0.5], hF: [46, 1.2, 0.5], tl: [-24, -10, 10] })], [5, P({ b: [-10, 37.6], yaw: 48, cy: 10, cp: 24, ny: -2, hy: -8, fN: [-17, 0, 60], fF: [12, 0, 56], aN: [11, -25, 10], aF: [22, -17, -5], hN: [38, 1.3, 0.5], hF: [20, 1.3, 0.45], tl: [-22, -20, -14] })]] },
};
// two poses mixed; a hand on the ground in only one of them goes there through the air
function free(p) { if (!p.gN && !p.gF) return p; const S = solve(p), o = { ...p }; for (const [g, h] of [['gN', 'aN'], ['gF', 'aF']]) if (p[g]) { const d = V.sub(S[h].wri, S[h].top); o[h] = [d[0] / Z, -d[1] / Z, d[2] / Z, -0.7, 0.6]; delete o[g]; } return o; }
function mix2(a, b, t) { if (t <= 0) return a; if (t >= 1) return b; if (!!a.gN !== !!b.gN || !!a.gF !== !!b.gF) { a = free(a); b = free(b); } const o = pose(a, b, t); for (const h of ['aN', 'aF']) if (o[h] && o[h].some((v) => v === undefined)) o[h] = (a[h].length >= b[h].length ? a[h] : b[h]).map((v, i) => mix(a[h][i] ?? [0, 0, 0, -0.8, 0.5][i], b[h][i] ?? [0, 0, 0, -0.8, 0.5][i], t)); return o; }
// what can be struck of him, from the pose: the trunk and the head, down to the floor he stands on
function bodyOf(S, p) {
  const c = S.che.at(0, 0), q = S.pel.at(0, 0), m = S.head.at(24, 0), e = S.head.at(4, 7), x0 = Math.min(q[0] - 9, c[0] - 14), x1 = Math.max(q[0] + 9, c[0] + 16, m[0]), y0 = Math.min(c[1] - 17, e[1], m[1] - 3), up = Math.min(p.fN[1], p.fF[1]) * Z;
  return [x0, y0, x1 - x0, -up - y0].map(Math.round);
}
const tips = (S, a) => { const h = hand(S[a], S, a === 'aF' ? 1 : 0).N; return [h[0][2], h[1][2], h[2][2], h[3][2]]; };
export function clipOf(name) {
  const c = CLIPS[name], src = c.keys(), P2 = springs(src, { loop: !!c.loop, ...SPR, ...(c.spring || {}) }), n = src.length, out = { frames: [], dur: src.map((k) => k[0]), loop: !!c.loop, body: [], ...(c.speed ? { speed: c.speed } : {}), ...(c.ev ? { ev: c.ev } : {}) };
  // what the chain and the trace hang from, tick by tick
  const at = []; let N = 0; for (let j = 0; j < n; j++) { at[j] = N + src[j][0] / 2; N += src[j][0]; }
  const poseAt = (u) => { let j = 0; while (j < n - 1 && at[j + 1] <= u) j++; const loop = !!c.loop, wrap = N - at[n - 1] + at[0]; if (u < at[0]) return loop ? solve(mix2(P2[n - 1], P2[0], (u + N - at[n - 1]) / wrap)) : solve(P2[0]); if (j === n - 1) return loop ? solve(mix2(P2[n - 1], P2[0], (u - at[n - 1]) / wrap)) : solve(P2[n - 1]); return solve(mix2(P2[j], P2[j + 1], (u - at[j]) / (at[j + 1] - at[j]))); };
  const goes = (u) => { let a = 0; for (const [d, , x = 0] of src) { if (u < a + d) return x * Z / d; a += d; } return 0; };
  const SS = Array.from({ length: N }, (_, u) => poseAt(u + 0.5)), marks = new Set(at.map((v) => Math.floor(v))), first = solve(P2[0]);
  const run = (k, nodes, link) => rope((t) => (t < 0 ? { p: first[k], dx: 0 } : { p: SS[t][k], dx: goes(t) }), N, c.loop ? Math.ceil(240 / N) + 1 : 1, marks, !c.loop, nodes, link), CH = run('ring', 7, 4.9), TR = run('tug', 6, 4.4);
  src.forEach(([, , , o], j) => { let p = P2[j]; const m = Math.floor(at[j]);
    if (o && o.sm) { const L = []; for (const [a, t0, bow = 0, from, w = 3, end = [0, 0]] of o.sm) { const T = []; for (let i = 0; i <= 10; i++) { const h = tips(solve(mix2(P2[j - 1], p, t0 + (1 - t0) * (i / 10))), a), cc = V.mul(h.reduce((u, v) => V.add(u, v), [0, 0, 0]), 0.25); T.push(cc); } const [A, B] = [T[0], T[10]], d = V.unit([B[0] - A[0], B[1] - A[1], 0]); L.push({ pts: T.map((q, i) => { const k = Math.sin((i / 10) * Math.PI) * bow; return [q[0] + d[1] * k + end[0] * i / 10, q[1] - d[0] * k + end[1] * i / 10]; }), w, from, R: SMEAR }); } p = { ...p, smear: L }; if (process.env.TIPS) console.log(name, j, L.map((q) => q.pts.map((v) => v.slice(0, 2).map(Math.round).join(',')).join(' '))); }
    const d = draw({ ...p, chain: CH.get(m), trace: TR.get(m) }); out.frames.push(d.F); out.body.push(bodyOf(d.S, p)); if (process.env.TIPS) console.log(name, j, 'body', out.body[j].join(','), 'near', tips(d.S, 'aN')[1].slice(0, 2).map(Math.round).join(','), 'far', tips(d.S, 'aF')[1].slice(0, 2).map(Math.round).join(','), 'nose', d.S.head.at(26, 0).slice(0, 2).map(Math.round).join(',')); });
  if (c.hit) out.hit = c.hit; return out;
}
export const NAMES = Object.keys(CLIPS);
export function bakeKind() { const only = process.env.CLIPS && process.env.CLIPS.split(','), clips = {}; for (const n of NAMES) if (!only || only.includes(n)) clips[n] = clipOf(n); return { clips, shots: {} }; }
