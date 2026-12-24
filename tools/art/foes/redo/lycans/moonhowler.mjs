// The Moonhowler, made again (24 December 2026). The eldest of the Gallowswood's werewolves, on the engine the Lycan and the Whelp are
// made on (_beast.mjs, _anim.mjs): a head taller than the Lycan and half as heavy again, all of it before the loins. A coat that is
// all but black; a mantle of moon-silver hair from the brow to the middle of the back, a silver beard down the keel, a silver
// tip to the tail; one pale eye with an old scar through it, a bite out of the ear; and on his near wrist the manacle
// somebody once thought would hold him, with nine links of its chain still on it. The chain is run as a chain (`rope`): it drags behind him,
// rings when he stops, and he has learned to hit people with it.
import { V, C, clamp, lerp, hash, rad, frameOf, axes, ik3, crv, scaled, skinAt, ell, cone, Pic, rim, settle, ink, claws, INK } from './_beast.mjs';
import { mix, pose, springs, clamp2 } from './_anim.mjs';
import { planes, MAW, NOSE, CLAW } from './lycan.mjs';
import * as PAL from '../../../palette.mjs';
const { FOES_BEASTS: BE, ENV } = PAL;
export const COAT = [...BE.hound.slice(0, 4), BE.wolf[3], BE.wolf[4]], MANE = [BE.crow[2], BE.chain[2], BE.chain[3], BE.chain[4], ENV.moon[1], ENV.moon[2]], CLAWF = [BE.wolf[2], BE.wolf[4], BE.wolf[5], BE.wolf[6]];
const IRON = [ENV.iron[1], ENV.iron[2], ENV.iron[3], ENV.iron[4], ENV.iron[5], BE.mercury[4]], SCAR = [BE.tusk[0], BE.tusk[1]], EYE = [ENV.gold[2], ENV.gold[4], ENV.gold[5]], GREY = [BE.wolf[2], BE.wolf[3], BE.chain[3], BE.chain[4], ENV.moon[1]];
const CUT = [0.0, 0.22, 0.5, 0.78, 0.98, 1.14];         // coat: ink, night, plum-black (most of him), dusk, moonlit, the hard edge

// b: the pelvis [x, height]; yaw: how far he is turned to the eye, cy: the chest more than the hips; pp, cp: how far hips and
// chest lean forward; nk: the neck above level; hd: the face below level; hy, hr: its turn and tilt; jaw: open; ear: laid back;
// fN fF: [x of the ball of the foot, lift, slope of the long foot]; aN aF: the wrist from the shoulder [forward, up, out], hN hF: the hand's
// own slope below level, and how far the fingers are spread and curled; tl: the tail [slope at the root, bend, bend of the tip]
// gN gF (in place of aN aF): the hand set on the ground, [x of the wrist, lift]. ch: the chain laid by hand, points from the ring of the cuff.
// All of it in the Lycan's measure: Z makes it his
const Z = 1.12;
const W = 300, H = 196, OX = 150, OY = 176, L1 = 20 * Z, L2 = 20.6 * Z, F1 = 17 * Z, F2 = 17 * Z, F3 = 13 * Z, HS = 1.3;

export function solve(p) {
  const at = (v) => [v[0] * Z, v[1] * Z], b = at(p.b), hip = [b[0], -b[1], 0], pel = frameOf(hip, p.yaw, p.pp), waist = pel.at(0.5, 7.4, 0), che = frameOf(waist, p.yaw + p.cy, p.cp, [-1.6, -17, 0]);
  const nb = che.at(7, 13, 0), neck = frameOf(nb, p.yaw + p.cy + p.ny, -p.nk), poll = neck.at(12, 1), head = scaled(frameOf(poll, p.yaw + p.cy + p.ny + p.hy, p.hd, [0, 0, 0], p.hr), HS);
  const jaw = scaled(frameOf(head.at(5, -4), p.yaw + p.cy + p.ny + p.hy, p.hd + p.jaw, [5 * HS, -4 * HS, 0], p.hr), HS);
  const cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad), S = { p, pel, che, neck, poll, head, jaw, waist };
  const leg = (f, s) => { const top = pel.at(1, -1, 7.6 * s), z = 7.6 * s * cy + (f[0] - p.b[0]) * Z * sy * 0.35, ball = [f[0] * Z, -2.9 - f[1] * Z, z], ho = V.add(ball, [-Math.cos(f[2] * rad) * F3 * cy, -Math.sin(f[2] * rad) * F3, -Math.cos(f[2] * rad) * F3 * sy * 0.4]), k = ik3(top, ho, F1, F2, [1, 0.1, sy * 0.6 + s * 0.12]);
    return { top, knee: k.mid, hock: k.end, ball, s, toe: f[3] || 0 }; };
  const arm = (a, h, s, g) => { const top = che.at(3.4, 8.6 - (s < 0 ? p.sh || 0 : 0), 13.4 * s - (s < 0 ? (p.sh || 0) * -0.3 : 0)), w = g ? [g[0] * Z, -5.2 - g[1] * Z, top[2] * 0.6 + 4 * s + (g[2] || 0) * Z] : V.add(top, [a[0] * Z, -a[1] * Z, a[2] * Z]), k = ik3(top, w, L1, L2, a[3] ? [a[3], a[4], a[5] ?? 0.3 * s] : [-0.8, 0.5, 0.35 * s]); return { top, elb: k.mid, wri: k.end, h, s }; };
  S.fN = leg(p.fN, 1); S.fF = leg(p.fF, -1); S.aN = arm(p.aN, p.hN, 1, p.gN); S.aF = arm(p.aF, p.hF, -1, p.gF);
  // the manacle: a hand above the wrist; the ring of it hangs to the under side
  { const { elb, wri } = S.aN, d = V.unit(V.sub(wri, elb)), g = V.unit(V.add([-0.35, 1, 0.25], d, -V.dot([-0.35, 1, 0.25], d))), m = V.mix(elb, wri, 0.83); S.cuff = { a: V.mix(elb, wri, 0.68), b: V.mix(elb, wri, 0.96), d, ring: V.add(m, g, 6.6) }; }
  return S;
}

function trunk(S) {
  const { pel, che, neck, p } = S, b = p.br, O = [];
  const E = (fr, f, u, r, rs, k, o) => O.push(ell(fr.at(f, u, r), rs, fr, k, o));
  E(che, 0, 0, 0, [15.4 + b, 18, 14.6 + b], 0); E(che, 9.6, -1, 0, [10 + b, 14.6, 9.4], 4);                        // the cage, a barrel; its keel before it
  O.push(cone(che.at(-3, -12), pel.at(0, 2), 9.8, 8.4, 6));                                                      // the loins, drawn in
  E(pel, -1, 0, 0, [9, 9.4, 9.4], 4);                                                                           // the croup
  E(che, -7, 10.4, 0, [12, 10.6, 12.6], 5); E(che, -9, 0, 6.4, [7.4, 13, 6.6], 3);                                  // the hump of the withers, higher than his head; the flat muscle of the back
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
  for (const [r, a] of [[-3.4, 5], [-1.1, 6.6], [1.4, 6.8], [3.8, 5.4]]) { O.push(cone(f.at(1.5, 0.8, r), f.at(a - 1, -0.3, r * 1.2), 2.5, 2.4, 0.5)); N.push([f.at(a + 0.6, 0.4, r * 1.24), f.at(a + 3.8, -2, r * 1.3)]); }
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
function ear(S, far) { const h = S.head, k = HS / 1.12, s = far ? -1 : 1, e = S.p.ear, f = far ? 4 : -0.6, a = h.at(f + 0.6, 4.4, 5 * s), b = h.at(f - 2 - e * 4, 10 - e * 3.4, 6.6 * s), c = h.at(f - 4 - e * 8, far ? 14.6 - e * 9 : 16 - e * 9, 7 * s); return { O: [cone(a, b, 4.6 * k, 3.4 * k, 0), cone(b, c, 3.4 * k, 0.6, 1)], cut: far ? null : [ell(V.add(V.mix(b, c, 0.32), h.F, -3.4 * k), [2.5, 2.3, 9], h, 0)], a, b, c }; }   // (the near one has a bite out of its back edge)
// the tail: a brush, thin at the root, thick past the middle, gone to a silver point
function tailRun(S, n = 11) { const [r, b, t] = S.p.tl, k = S.p.tw || 1, P = [], q = S.pel.at(-7, 3, 0); let x = q[0], y = q[1], a = 180 - r + 20 * k; for (let i = 0; i < n; i++) { P.push([x, k < 1 ? Math.min(y, -1 - tailW(i / (n - 1)) * k) : Math.min(y, -4), q[2] - 1 - i * 0.7]); const st = 4.9; x += Math.cos(a * rad) * st; y -= Math.sin(a * rad) * st; a += i < 5 ? (b - 20 * k) / 5 : t / 5; } return P; }
const tailW = (t) => (t < 0.62 ? 5 + 3.9 * Math.pow(Math.sin((t / 0.62) * Math.PI / 2), 1.4) : 8.9 * Math.pow(Math.max(0, 1 - (t - 0.62) / 0.385), 0.86));
function brush(L, Q, S, tp) {
  const { W, OX, OY } = Q, n = tp.length - 1, N = 90, k = S.p.tw || 1, C0 = [], lie = (t) => { const q = crv(tp, t * n), a = crv(tp, clamp(t - 0.03) * n), b = crv(tp, clamp(t + 0.03) * n), d = V.unit([b[0] - a[0], b[1] - a[1], 0]), u = -d[0] > 0 ? [-d[1], d[0]] : [d[1], -d[0]]; return { q, d, u: u[1] < 0 ? u : [-u[0], -u[1]] }; };   // u: up off the back of it
  for (let i = 0; i <= N; i++) C0.push(lie(i / N)); const xs = C0.map((c) => c.q[0] + OX), ys = C0.map((c) => c.q[1] + OY), free = (j) => !Q.g[j] || Q.g[j] === -1 && Q.z[j] < -30;
  for (let Y = Math.max(0, Math.floor(Math.min(...ys) - 11)); Y <= Math.min(OY - 1, Math.max(...ys) + 11); Y++) for (let X = Math.max(0, Math.floor(Math.min(...xs) - 11)); X <= Math.min(W - 1, Math.max(...xs) + 11); X++) {
    const j = Y * W + X; if (!free(j)) continue; let m = 1e9, b = 0; for (let i = 0; i <= N; i++) { const d = (X + 0.5 - xs[i]) ** 2 + (Y + 0.5 - ys[i]) ** 2; if (d < m) { m = d; b = i; } }
    const t = b / N, c = C0[b], w = tailW(t) * k, dx = X + 0.5 - xs[b], dy = Y + 0.5 - ys[b], s = (dx * c.u[0] + dy * c.u[1]) / (w || 1); if (Math.abs(s) > 1 || Math.sqrt(m) > w + 0.6) continue;
    // the light along the top, the body of it, the shadow under: each breaks into the next in points that lie down the tail; the last third silver
    const L0 = t * 49, pt = (len, ph) => 1 - (((L0 + ph + s * 3) % len) + len) % len / len, tip = t > 0.66 + 0.1 * s - 0.16 * pt(6, 1); let i = s > 0.3 + 0.42 * pt(13, 2) ? 4 : s > -0.52 + 0.4 * pt(11, 6) ? 3 : 2; if (t < 0.12) i--;
    if ([1, -1, W, -W].some((o) => Q.g[j + o] > 0)) i = k < 1 ? 0 : 1;   // where it goes in behind the haunch
    L.d[j] = tip ? MANE[clamp(i, 1, 4)] : COAT[i]; Q.g[j] = -1; Q.z[j] = -31;
  }
  const hang = (t, s, tilt, l, w, b, o) => { const c = lie(t), e = tailW(t) * k; Q.lock(L, [c.q[0] + c.u[0] * s * e, c.q[1] + c.u[1] * s * e, -33 - (s > 0 ? 2 : 0)], c.d[0] - c.u[0] * tilt, c.d[1] - c.u[1] * tilt, l * (k < 1 ? 0.7 : 1), w * (k < 1 ? 0.7 : 1), COAT, b, { root: 0, up: 3.2, noLine: true, ...o }); };
  for (const [t, l, w, b] of [[0.2, 10, 5.6, 2], [0.38, 12, 6.2, 2], [0.52, 11, 5.6, 2]]) hang(t, -0.62, 0.62, l, w, b);
  for (const [t, l, w, b] of [[0.3, 10, 4.8, 3], [0.54, 9, 4.8, 3]]) hang(t, 0.62, -0.38, l, w, b);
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
  // the manacle: a band of two rims with a worn face between them
  { const { a, b, d } = S.cuff, len = V.len(V.sub(b, a)); add('cuff', [cone(a, b, 7.1, 6.3, 0)], { R: IRON, cuts: [0.02, 0.2, 0.42, 0.66, 0.9], eps: 0.4, ao: 0.3, facet: limb({ t: 1, d }), hard: 0.35, keep: (P) => { const t = V.dot(V.sub(P, a), d); return t > -0.4 && t < len + 0.4; }, mat: (P) => { const t = V.dot(V.sub(P, a), d); return { dv: t < 1.5 || t > len - 1.6 ? 0.2 : t < 2.6 || t > len - 2.6 ? -0.3 : -0.05 }; } }); }
  add('jaw', jawSolids(S.jaw), { dv: -0.1, eps: 0.5 });
  if (p.jaw > 2) add('gullet', [cone(V.mix(h.at(8, -5), S.jaw.at(8, -5)), V.mix(h.at(21, -4.4), S.jaw.at(21, -5.6)), 2.8 + p.jaw * 0.06, 1.5 + p.jaw * 0.06, 0)], { R: MAW, cuts: [0.3, 0.52, 0.8], noShadow: true, noSeam: true });
  add('head', skull(h), { facet: h, hard: 0.6, eps: 0.5, selfSeam: 3, mat: (P, n, v) => { const [a, b] = h.inv(P); if (a > 25.8 && b > -1.4) return { R: NOSE, v: v + 0.06, cuts: [0.34, 0.6, 0.9] }; return { dv: a > 11 && b > 1.3 ? 0.24 : a > 12.5 && b > 0.6 ? 0.06 : a > 12 && b < -1 ? 0.16 : b < -2 && a > 3 ? 0.08 : b > 3 && a > 5 ? 0.12 : 0 }; } });
  for (const far of [1, 0]) { const e = ear(S, far); add('ear' + far, e.O, { dv: far ? -0.2 : 0.06, eps: 0.5, ao: 0.3, holes: e.cut }); h['ear' + far] = e; }
  const Q = new Pic(W, H, OX, OY).cast(G).shade().broad(1, 1).tidy(2).seams(1.6); const L = Q.bake();
  coat(L, Q, S, tp); face(L, Q, S); if (p.chain) links(L, Q, p.chain, S);
  rim(L, BE.crow[4], { floor: OY, max: 240, keep: Q.keep });
  for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0;
  settle(L, Q.keep); ink(L); for (const m of p.smear || []) (m.broad ? arc : claws)(L, Q, m);
  return { F: { img: L, ox: OX, oy: OY }, S, Q };
}
// what a fist or a chain leaves on the air: one broad crescent, pale and hard along its outer edge at the head of it, dim and thin behind
function arc(L, Q, { pts, w = 12, R, tail = 0.12, out = 1 }) {
  const { W, OX, OY } = Q, m = pts.length - 1, N = 80, S = [], was = L.d.slice(); for (let i = 0; i <= N; i++) { const q = crv(pts, (i / N) * m); S.push([q[0] + OX, q[1] + OY]); }
  const xs = S.map((q) => q[0]), ys = S.map((q) => q[1]);
  for (let Y = Math.max(0, Math.floor(Math.min(...ys) - w)); Y <= Math.min(OY - 1, Math.max(...ys) + w); Y++) for (let X = Math.max(0, Math.floor(Math.min(...xs) - w)); X <= Math.min(W - 1, Math.max(...xs) + w); X++) {
    const k = Y * W + X; if (was[k]) continue; let d0 = 1e9, b = 0; for (let i = 0; i <= N; i++) { const d = (X + 0.5 - S[i][0]) ** 2 + (Y + 0.5 - S[i][1]) ** 2; if (d < d0) { d0 = d; b = i; } }
    const t = b / N; if (t < tail || b === N) continue; const a = S[Math.max(0, b - 2)], c = S[Math.min(N, b + 2)], dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1, s = (((X + 0.5 - S[b][0]) * dy - (Y + 0.5 - S[b][1]) * dx) / l) * out, u = (t - tail) / (1 - tail), half = w * Math.pow(u, 0.75);
    if (s > 0.6 || s < -half) continue; const q = -s / Math.max(1, half); L.d[k] = R[u > 0.42 && q < 0.26 ? 3 : u > 0.2 && q < 0.62 ? 2 : 1]; }   // the path is its outer edge; it thickens inward
}
// ---------------------------------------------------------------- the long hair
function coat(L, Q, S, tp) {
  const { che, neck, head: h, pel, p, jaw } = S, J = (i, k) => hash(i, k, 7) - 0.5, wd = p.wind || 0, hk = p.hack || 0, grp = (n) => Q.groups.find((g) => g && g.name === n), tr = grp('trunk'), set = [];
  const lit = (n) => { const l = n[0] * 0.48 - n[1] * 0.62 + n[2] * 0.62; return l > 0.8 ? 1 : l > 0.2 ? 0 : -1; };
  // on the skin of a group, out from c toward d: the lock lies along `flow` as the skin lets it
  const lay = (g, c, d, flow, len, w, R, base, o = {}) => { const { s, n } = skinAt(g, c, d); if (n[2] < (o.back ?? -0.25)) return; const f = V.unit(V.add(V.add(flow, n, -V.dot(flow, n) * 0.8), n, o.lift ?? 0.12)); set.push({ P: s, d: f, len, w, R, b: base + (o.flat ? 0 : lit(n)), o }); };
  const free = (P, d, len, w, R, base, o = {}) => set.push({ P, d: V.unit(d), len, w, R, b: base, o });
  brush(L, Q, S, tp);
  const back = V.mul(neck.F, -1), down = [0, 1, 0], up = che.U, near = che.N;
  // the mantle: from between the ears down the crest, over the hump and the top of the shoulder, long, laid like slates
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const t = 4 + j * 38 + (i & 1) * 18, c = neck.at(9 - i * 9.4, 0), dr = V.add(V.mul(neck.U, Math.cos(t * rad)), neck.N, Math.sin(t * rad)); if (p.yaw > 60 && !j && i < 2) continue; lay(tr, c, dr, V.add(V.mul(back, 1.6 - j * 0.45), down, 0.3 + j * 0.44), 24 + J(i, j) * 7 - j * 1.5, 11.6 - hk, MANE, j ? 2 : 3, { up: 7 - j, line: 2 - (j > 1 ? 1 : 0), lift: (j ? 0.12 : 0.34) + hk * (j ? 0.5 : 1.1) }); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const t = 4 + j * 30 + (i & 1) * 14, c = che.at(-3, 11 - i * 7.6), dr = V.add(V.mul(che.F, -Math.cos(t * rad)), near, Math.sin(t * rad)); if (j === 2 && i > 0 || j === 1 && i > 2 || p.yaw > 60 && !j && i < 2) continue; lay(tr, c, dr, V.add(V.add(V.mul(up, -1), che.F, -0.55 - wd * 0.6), down, 0.3), 23 + J(i, j + 9) * 8 - i * 1.8 + hk * 2, 10.6 - hk - i * 0.7, MANE, 3 - (i > 2 || j ? 1 : 0), { up: 4, line: 2, back: -0.7, lift: (j ? 0.15 : 0.6) + hk * (j ? 0.5 : 1) }); }
  // the beard: off the jaw and the throat, and down the keel to a point
  for (let i = 0; i < 4; i++) { const c = V.mix(jaw.at(11, -8.4, 1.6), neck.at(4, -9, 3), i / 3); free(V.add(c, [0, -1, 3]), V.add(V.mul(che.F, -0.35 - wd * 0.6 + (i & 1 ? 0.2 : 0)), down), 12 + (i % 3) * 4, 7.4, MANE, 3 - (i > 1 ? 1 : 0), { up: 3, line: 2 }); }
  for (let i = 0; i < 4; i++) lay(tr, che.at(7, 8 - i * 6), V.add(che.F, near, i & 1 ? 0.6 : 0.2), V.add(V.mul(che.F, 0.1 - wd * 0.4), down), 15 - i * 2.4, 8 - i * 0.7, i > 1 ? COAT : MANE, i > 1 ? 3 : 2, { up: 1, line: i > 1 ? 1 : 1 });
  // the ruff of the cheek, over the root of the mane
  for (const [a, b, l, tilt] of [[3.4, -6, 14, 0.95], [0.8, -1.6, 15, 0.45], [0.2, 3.4, 12, p.yaw > 60 ? 0.9 : 0.02]]) free(h.at(a, b, 6.8), V.add(V.mul(h.F, -1), down, tilt), l, 8, MANE, a > 3 ? 2 : 3, { up: 6, line: 2 });
  for (const q of set.sort((a, b) => b.P[1] - a.P[1])) if (!(p.yaw > 60 && q.d[1] < -Math.abs(q.d[0]) * 0.5)) Q.lock(L, q.P, q.d[0], q.d[1], q.len, q.w, q.R, clamp(q.b, 1, q.R.length - 2), { curl: J(Math.round(q.P[0]), Math.round(q.P[1])) * 0.7, ...q.o });
  // the limbs: feathers at the elbow, down the back of the forearm, behind the thigh, at the hock
  const tufts = (T) => { for (const [P, d, l, w, b, o] of T) Q.lock(L, P, d[0], d[1], l, w, COAT, b, { up: 1.5, ...(o || {}) }); }, bk = V.mul(pel.F, -1);
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) { const d = V.unit(V.sub(a.wri, a.elb)), o = V.unit(V.sub(a.elb, V.mix(a.top, a.wri))), s = far ? 1 : 2; tufts([[V.add(V.add(a.elb, o, 3), d, 9), V.add(d, o, 0.55), 8, 5, s], [V.add(V.add(a.elb, o, 3.8), d, 3.8), V.add(d, o, 0.7), 10, 5.6, s], [V.add(a.elb, o, 3), V.add(d, o, 1), 10, 6, s + (far ? 0 : 1)]]); }
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { const d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.ball, l.hock)), s = far ? 1 : 2, q = (t, o) => V.add(V.mix(l.top, l.knee, t), bk, o); if (!far) tufts([[q(0.8, 5.6), V.add(d1, bk, 0.5), 9, 6.6, 1], [q(0.5, 8.4), V.add(d1, bk, 0.5), 10, 7, 2], [q(0.18, 8.6), V.add(d1, bk, 0.5), 11, 7.6, 2]]); tufts([[V.add(l.hock, bk, 1.8), V.add(d2, bk, 0.8), 7, 4.2, s]]); }
  // claws, last of all
  Q.keep ??= new Set(); for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) for (const [a, b] of l.nail) Q.spike(L, [a, V.add(V.mix(a, b), [0, -0.3, 0]), b], 2.2, far ? CLAWF : CLAW, { base: 2, up: 3, noLine: true });
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) for (const q of a.hand.N) Q.spike(L, q, 3.1, far ? CLAWF : CLAW, { base: 2, up: 3 });
}
function face(L, Q, S) {
  const h = S.head, j = S.jaw, keep = (Q.keep ??= new Set()), px = (X, Y, c) => { const k = Y * W + X; L.d[k] = c; keep.add(k); if (!Q.g[k]) Q.g[k] = -1; };
  const run = (pts, c) => { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.ceil(Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) * 1.5) || 1; for (let t = 0; t <= n; t++) px(...Q.at(V.mix(a, b, t / n)), c); } };
  if (!S.p.shut) for (const [a, b, r, dx, dy, l, w, i] of [[5.4, -4.6, 6.4, -1, 0.8, 7, 3.4, 2], [8.4, -5.6, 5.6, -1, 0.9, 6, 3, 2], [8.6, 5.2, 4.4, -1, -0.12, 7, 2.8, 3]]) { const f = V.add(V.mul(h.F, -dx * -1), [0, 1, 0], dy); Q.lock(L, h.at(a, b, r), f[0], f[1], l, w, GREY, i, { up: 3, root: 0, noLine: true }); }
  { const c = j.at(18, -7.2, 1.6); Q.lock(L, c, -h.F[0] * 0.7 - 0.1, 1, 6.4, 3.6, GREY, 1, { up: 3, root: 0, noLine: true }); }
  // the lip: lifted off the teeth, a dark fold turned up at the corner
  run([h.at(9.4, -7.4, 5), h.at(10.4, -6.2, 4.6), h.at(14, -5.6, 4), h.at(18, -4.6, 3.4), h.at(22, -3.8, 2.6), h.at(25.6, -4.4, 2)], INK);
  const tooth = (P, rows) => { const [X, Y] = Q.at(P); rows.forEach((r, y) => r.forEach(([x, i]) => px(X + x, Y + y, CLAW[i]))); };
  for (const [a, b] of S.p.shut ? [] : [[12.6, -6.8], [15, -6.4], [17.4, -5.8]]) tooth(h.at(a, b, 3.4), [[[0, 3], [1, 2]], [[0, 2]]]);
  tooth(h.at(20.8, -5, 3), [[[0, 3], [1, 2]], [[0, 3], [1, 2]], [[0, 3], [1, 2]], [[0, 3]], [[0, 2]]]);
  if (!S.p.shut) { tooth(j.at(22.4, -4.6, 2), [[[0, 3]], [[0, 3]], [[0, 3], [1, 2]], [[0, 3], [1, 2]]]); tooth(j.at(16, -5, 2.6), [[[0, 3]], [[0, 2]]]); tooth(j.at(18.6, -5, 2.6), [[[0, 3]]]); }
  run([h.at(18, 1.8, 2.6), h.at(19.4, -1.2, 3.2)], COAT[1]); run([h.at(21.4, 1.2, 2.2), h.at(22.6, -1.4, 2.8)], COAT[1]);       // the wrinkles over the nose
  if (S.p.yaw > 60) { const [X, Y] = Q.at(h.at(11.6, 0.8, -5.2)); px(X, Y, EYE[2]); px(X + 1, Y, EYE[1]); }   // seen from before: the other eye
  // the eye, as pale as what he howls at, under a heavy brow; and the old scar down through it
  const [ex, ey] = Q.at(h.at(11.6, 0.8, 5.2)), put = (T) => { for (const [i, q, c] of T) px(ex + i, ey + q, c); };
  if (S.p.shut) { put([[-3, 0, COAT[0]], [-2, 1, COAT[0]], [-1, 1, COAT[0]], [0, 1, COAT[0]], [1, 1, COAT[0]], [2, 0, COAT[0]], [-2, 0, COAT[3]], [-1, 0, COAT[4]], [1, 0, COAT[3]], [-3, -1, COAT[4]], [-2, -1, COAT[4]], [-1, -1, COAT[4]]]); }
  else put([[-4, 0, COAT[1]], [-3, 0, COAT[0]], [-2, 0, EYE[0]], [-1, 0, EYE[2]], [0, 0, EYE[2]], [1, 0, EYE[1]], [2, 0, COAT[0]], [-3, -1, COAT[0]], [-2, -1, COAT[0]], [-1, -1, COAT[0]], [0, -1, COAT[0]], [1, -1, COAT[0]], [2, 1, COAT[0]], [3, 1, COAT[1]], [-1, 1, EYE[1]], [0, 1, EYE[0]], [1, 1, COAT[0]], [-2, 1, COAT[0]], [-4, -2, COAT[4]], [-3, -2, COAT[5]], [-2, -2, COAT[5]], [-1, -2, COAT[5]], [0, -2, COAT[4]], [-5, -3, COAT[4]], [-4, -3, COAT[5]], [-3, -3, COAT[4]]]);
  put([[2, -4, SCAR[1]], [2, -3, SCAR[1]], [1, -2, SCAR[1]], [1, -1, SCAR[0]], [0, 2, SCAR[1]], [-1, 3, SCAR[1]], [-1, 4, SCAR[1]], [-2, 5, SCAR[0]]]);
}
// the chain: P its joints from the cuff out, a link to each span, turn about: one seen flat (a ring), one on its edge. Hard pixels, lit from above
function links(L, Q, P, S) {
  const z = S.aN.wri[2] + 5, keep = Q.keep, body = new Map(), up = LIGHTUP;
  for (let i = 0; i + 1 < P.length; i++) { const [a, b] = [P[i], P[i + 1]], cx = (a[0] + b[0]) / 2 + OX, cy = (a[1] + b[1]) / 2 + OY, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, c = (b[0] - a[0]) / l, s = (b[1] - a[1]) / l, flat = !(i & 1), ru = flat ? 3.7 : 3.1, rv = flat ? 2.6 : 1.15;
    for (let Y = Math.floor(cy - 5); Y <= cy + 5; Y++) for (let X = Math.floor(cx - 5); X <= cx + 5; X++) { if (X < 0 || Y < 0 || X >= W || Y >= OY) continue; const dx = X + 0.5 - cx, dy = Y + 0.5 - cy, u = dx * c + dy * s, v = -dx * s + dy * c; if ((u / ru) ** 2 + (v / rv) ** 2 > 1 || (flat && (u / 1.9) ** 2 + (v / 0.85) ** 2 < 1)) continue; const g = (dx * up[0] + dy * up[1]) / (flat ? 3 : 2); body.set(Y * W + X, IRON[g > 0.3 ? 5 : g > -0.35 ? 4 : 3]); } }
  const free = (k) => !Q.g[k] || Q.z[k] < z;
  for (const k of body.keys()) for (const j of [k + 1, k - 1, k + W, k - W]) if (!body.has(j) && L.d[j] && free(j)) { L.d[j] = INK; keep.add(j); }
  for (const [k, c] of body) if (free(k)) { L.d[k] = c; keep.add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = z; } }
}
const SMEAR = [COAT[3], BE.crow[4], BE.chain[4], ENV.moon[2]];
const LIGHTUP = [0.5, -0.86];

// ---------------------------------------------------------------- the chain, run as a chain
// nodes from the ring of the cuff; get(t): where that ring is at tick t (the root's going added). It falls, it drags on the floor, it is nine links long
const NODES = 10, LINK = 4.9;
export function rope(get, N, runs, marks, settleFirst) {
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
// Slower than the Lycan and with more behind it: the head carried under the hump, the shoulders going round like a miller's, the near hand
// dragging nine links. x and y in the Lycan's measure (Z); ticks in play
export const IDLE = { b: [-14, 37.6], yaw: 27, cy: 6, pp: 9, cp: 33, nk: 9, ny: -6, hd: 13, hy: -8, hr: 0, jaw: 9, ear: 0.2, br: 0.3,
  fN: [-23, 0, 58], fF: [15, 0, 52], aN: [11, -32, 9], aF: [25, -21, -3], hN: [66, 1, 0.55], hF: [22, 1.1, 0.4], tl: [-22, -30, -34], wind: 0 };
const I = IDLE, P = (o, b = I) => ({ ...b, ...o });
const SPR = { K: { w: [0.04, 0.2], r: [0.08, 0.4], q: [0.05, 0.22], s: [0.045, 0.2] },
  hang: (n, o, v) => { const dr = n.tl[0] - o.tl[0], up = n.b[1] - o.b[1], dc = n.cp - o.cp + (n.nk - o.nk) * -0.3; return { w: [clamp2(v * 0.17, -0.9, 1), dc * 0.012], r: [n.tl[0] + clamp2(Math.abs(v) * 7, 0, 26) - n.pp * 0.1], q: [n.tl[1] + clamp2(v * 5, -8, 26), dr * 0.5 + clamp2(up, -1.2, 1.2) * 1.2], s: [n.tl[2] + clamp2(v * 6, -8, 30), dr * 0.8 + clamp2(up, -1.2, 1.2) * 1.6] }; },
  put: (p, s) => ({ ...p, wind: (p.wind || 0) + s.w, tl: [s.r, clamp2(s.q, -90, 80), clamp2(s.s, -110, 90)] }) };
const SPEED = 0.484, RUN = 2.5;   // (0.542 and 2.8 px a tick)
function prowl(n = 14, d = 8) {
  const st = SPEED * d, K = []; for (let j = 0; j < n; j++) {
    const a = (j / n) * 2 * Math.PI, foot = (ph, x0) => { const q = ((j / n + ph) % 1) * n; if (q < 8) return [x0 + (3.5 - q) * st, 0, q < 1 ? 48 : 52 + q * 3.4, 0]; const t = (q - 7) / 7, u = t * t * (3 - 2 * t); return [x0 + mix(-3.5, 3.5, u) * st, Math.sin(Math.min(1, t) * Math.PI) * 6, mix(84, 48, t), mix(34, -8, t)]; };
    const s = Math.cos(a), lo = Math.cos(2 * a);   // he comes down on each foot and it is felt in his head
    K.push([d, P({ b: [-14 + Math.sin(2 * a) * 0.9, 36.4 - lo * 1.8], yaw: 26 + s * 7, cy: 5 - s * 14, pp: 11, cp: 37 + Math.sin(2 * a) * 2.6, nk: 5 - Math.sin(2 * a - 0.8) * 4, hd: 14 + Math.sin(2 * a - 0.8) * 3, jaw: 8, ear: 0.25, br: 0.4 + lo * 0.4,
      fN: foot(0, -2), fF: foot(0.5, 3), aN: [9 - s * 12, -32 - s * 1.4, 9], aF: [17 + s * 13, -27 + s * 3, -3], hN: [66 - s * 24, 0.9, 0.55], hF: [42 + s * 24, 0.9, 0.5], tl: [-24, -28 + s * 7, -30 - s * 0 - Math.sin(a) * 14] }), st]);
  } return K;
}
function gallop(n = 8, d = 3) {
  const st = RUN * d, K = [], leg = (j, k, x0, held, back, fore, up) => { const q = (j - k + n) % n; if (q < held) return [x0 - q * st, 0, 0, q]; const t = (q - held + 1) / (n - held + 1), u = t * t * (3 - 2 * t), e = x0 - (held - 1) * st; return [mix(e - back, x0 + fore, u), Math.sin(t * Math.PI) * up, 0, held + t]; };
  const Y = [30, 29, 31, 33.4, 33.4, 32, 31, 31], CP = [70, 66, 66, 72, 80, 86, 86, 78], PP = [44, 50, 60, 70, 72, 66, 54, 42], NK = [12, 16, 14, 6, 0, -2, 2, 8];
  for (let j = 0; j < n; j++) { const hN = leg(j, 0, -20, 3, 8, 2, 12), hF = leg(j, 1, -14, 3, 8, 2, 13), aN = leg(j, 4, 17, 3, 9, 4, 11), aF = leg(j, 5, 22, 3, 9, 4, 12), sl = (h) => (h[3] < 1 ? 46 : h[3] < 2 ? 62 : h[3] < 3 ? 82 : mix(112, 40, h[3] - 3)), hs = (h) => (h[3] < 1 ? [4, 1.2, 0.1] : h[3] < 2 ? [8, 1.1, 0.12] : h[3] < 3 ? [46, 0.9, 0.2] : [mix(100, -8, h[3] - 3), 0.7, mix(0.8, 0.2, h[3] - 3)]);
    K.push([d, P({ b: [-32, Y[j]], yaw: 20, cy: 2, pp: PP[j], cp: CP[j], nk: NK[j], hd: 15, jaw: 17, ear: 0.8, br: j > 1 && j < 5 ? 1.4 : 0.2, fN: [hN[0], hN[1], sl(hN), hN[3] >= 3 ? 40 : 0], fF: [hF[0], hF[1], sl(hF), hF[3] >= 3 ? 40 : 0], gN: [aN[0], aN[1]], gF: [aF[0], aF[1]], hN: hs(aN), hF: hs(aF), tl: [-15, -6, 4] }), st]); }
  return K;
}
const CR = P({ b: [-20, 26], yaw: 24, cy: 4, pp: 30, cp: 58, nk: -4, hd: 8, jaw: 16, ear: 0.7, br: 0.8, fN: [-26, 0, 44], fF: [2, 0, 40], gN: [11, 0], gF: [22, 0], hN: [8, 1.3, 0.14], hF: [6, 1.3, 0.14], tl: [-8, -30, -50] });
const DOWN = P({ b: [-20, 23], yaw: 24, cy: 4, pp: 40, cp: 72, nk: -10, hd: 18, jaw: 8, ear: 0.5, br: 0.2, fN: [-27, 0, 40], fF: [0, 0, 36], gN: [17, 0], gF: [28, 0], hN: [4, 1.4, 0.1], hF: [4, 1.4, 0.1], tl: [-24, -20, -30] });
// the hammer: his two fists locked together over his head, and himself behind them
const HIGH = P({ b: [-12, 43.4], yaw: 25, cy: 10, pp: -4, cp: 0, nk: 26, ny: -10, hd: 26, jaw: 30, ear: 0.8, br: 1.6, fN: [-24, 0, 72], fF: [10, 0, 68], aN: [-3, 35, 2, -0.5, 0.2, 0.9], aF: [2, 36, 6, 0.7, 0.4], hN: [-100, 0.4, 1.5, 0, 0, 1.06], hF: [-92, 0.4, 1.5, 0, 0, 1.06], tl: [-40, -20, -40], ch: [[0, 0], [-11, -3], [-19, 6], [-21, 20]] });
const STRUCK = P({ b: [-12, 27], yaw: 20, cy: 0, pp: 40, cp: 64, nk: 14, hd: 16, jaw: 30, ear: 1, br: 0, fN: [-28, 0, 62], fF: [3, 0, 44], gN: [40, 0.6, -2], gF: [42, 1, 5], hN: [26, 0.4, 1.5], hF: [26, 0.4, 1.5], tl: [-2, -10, -20], wind: 0 });
// the chain drawn out behind him, all nine links of it off the floor; he looks at you over the shoulder it will come round
const DRAWN = P({ b: [-18, 31.6], yaw: 36, cy: 22, pp: 6, cp: 24, nk: 0, ny: -24, hd: 12, hy: -14, jaw: 26, ear: 0.9, br: 1.2, fN: [-27, 0, 50], fF: [15, 0, 60], aN: [-31, -8, 9, -0.2, 0.9, 0.5], aF: [27, -12, -3], hN: [196, 0.5, 1.3], hF: [-14, 1.5, 0.4], tl: [-42, -8, 10], ch: [[0, 0], [-14, 3], [-28, 11], [-38, 21]] });
const SWEPT = P({ b: [-9, 29], yaw: 16, cy: -20, pp: 26, cp: 52, nk: 2, hd: 20, jaw: 22, ear: 1, br: 0, fN: [-27, 0, 80], fF: [18, 0, 44], aN: [33, -22, -1, -0.2, 0.9], aF: [2, -30, -6], hN: [24, 0.5, 1.3], hF: [66, 0.9, 0.5], tl: [-10, -8, -10] });
const GUARD = P({ b: [-20, 34], yaw: 27, cy: 2, pp: 6, cp: 15, nk: 56, ny: 8, hd: 34, hy: 20, jaw: 9, ear: 0.9, br: 1, fN: [-30, 0, 58], fF: [9, 0, 52], aN: [23, 11, 9, 1, 0.75, 0.2], aF: [12, -20, -6, -0.5, 0.8], hN: [-88, 0.2, 1.7], hF: [-30, 0.3, 1.6], tl: [-12, -26, -30], hack: 0.8, ch: [[0, 0], [7, 9], [9, 21], [8, 36]] });
const LIE = P({ shut: 1, b: [-30, 11], yaw: 16, cy: 2, pp: 88, cp: 88, nk: 72, ny: -4, hd: 4, hy: -6, hr: 6, jaw: 1, ear: 0.9, br: -0.8, fN: [-52, 0, 12], fF: [-40, 0, 16], aN: [17, -30, 6, -0.3, -0.55, 0.9], gN: [-6, -1, 16], gF: [-16, -1], hN: [6, 1, 0.2], hF: [2, 1, 0.3], tw: 0.78, tl: [2, 0, 0] });
const CLIPS = {
  idle: { loop: 1, keys: () => [[10, P({})], [9, P({ b: [-14, 38.2], br: 0.9, cp: 32, nk: 10, aN: [11, -32.4, 9], tl: [-20, -34, -42] })], [10, P({ b: [-13.6, 38.7], br: 1.5, cp: 30.4, nk: 12, hd: 14, jaw: 6, aN: [10.4, -33, 9], aF: [24, -22, -3], hF: [27, 1.2, 0.34], tl: [-17, -32, -30] })], [10, P({ b: [-13.8, 38.5], br: 1.2, cp: 31, nk: 11, jaw: 5, ear: 0.6, aN: [10.6, -32.6, 9], hF: [25, 1.25, 0.3], tl: [-18, -26, -14] })], [9, P({ b: [-14.2, 37.8], br: 0.6, cp: 32.4, nk: 9, jaw: 7, ear: 0.2, tl: [-22, -24, -16] })], [10, P({ b: [-14.4, 37.2], br: 0.1, cp: 34, nk: 7, jaw: 11, hN: [69, 1, 0.6], tl: [-25, -28, -30] })]] },
  move: { loop: 1, speed: 0.542, keys: () => prowl() },
  run: { loop: 1, speed: 2.8, keys: () => gallop() },
  attack: { keys: () => [[5, P({ b: [-15, 33], cp: 42, nk: -4, hd: 22, aN: [14, -28, 6], aF: [20, -26, -2], hN: [60, 0.6, 1.2], hF: [50, 0.6, 1.2], ear: 0.6 })], [6, P({ b: [-13, 38], cp: 18, nk: 14, hd: 20, jaw: 18, ear: 0.7, br: 1, fN: [-23, 0, 64], fF: [11, 0, 60], aN: [18, 17, 4, 0.2, 1, 0.8], aF: [21, 18, 4, 0.6, 0.9], hN: [-70, 0.4, 1.5], hF: [-66, 0.4, 1.5], tl: [-32, -20, -30] })], [9, HIGH], [9, P({ b: [-12.8, 44], cp: -4, nk: 28, jaw: 34, br: 2, aN: [-7, 34.6, 2, -0.5, 0.2, 0.9], aF: [-2, 35.6, 6, 0.7, 0.4], hN: [-110, 0.4, 1.5, 0, 0, 1.06], hF: [-104, 0.4, 1.5, 0, 0, 1.06], tl: [-44, -18, -20], ch: [[0, 0], [-4, 12], [-6, 26], [-6, 42]] }, HIGH)],
    [3, P({ b: [-10, 38], yaw: 21, cy: 0, pp: 18, cp: 32, nk: 4, hd: 26, jaw: 38, ear: 1, br: 0.6, fN: [-26, 0, 76], fF: [5, 0, 58], aN: [25, 27, 2, 0.2, 1], aF: [28, 25, 4, 0.2, 1], hN: [-20, 0.4, 1.5], hF: [-16, 0.4, 1.5], tl: [-10, 0, 0] }), 0, { sm: [['aF', 0, 13, undefined, 22, [4, 2], 1]] }], [5, P({ jaw: 38, b: [-9, 26], cp: 70, nk: 10, hd: 20 }, STRUCK), 0, { sm: [['aF', 0, 25, undefined, 31, [5, 5], 1]] }], [5, STRUCK],
    [10, P({ b: [-12.6, 27.6], cp: 63, nk: 8, hd: 20, jaw: 18, br: 1.4, tl: [-20, -12, -14] }, STRUCK)], [8, P({ b: [-13, 28], cp: 62, nk: 2, hd: 22, jaw: 13, br: 0.7, ear: 0.7, tl: [-22, -20, -30] }, STRUCK)],
    [6, P({ b: [-14, 31], pp: 24, cp: 52, nk: 0, hd: 18, jaw: 10, fN: [-25, 0, 58], fF: [10, 0, 48], aN: [14, -30, 8], aF: [27, -26, -3], hN: [60, 0.8, 0.9], hF: [44, 0.9, 0.8], tl: [-20, -28, -36] })], [6, mix2(P({ b: [-14, 35], cp: 40, fF: [13, 0, 52] }), I, 0.5)]], hit: { 4: [4, -112, 52, 54], 5: [8, -62, 60, 62] }, ev: { 5: 'slam' } },
  // new: the chain, low, from behind him to as far as it goes before him
  lash: { keys: () => [[5, mix2(I, P({ ch: undefined }, DRAWN), 0.45)], [6, P({ b: [-17, 32.4], aN: [-28, -13, 10, -0.2, 0.9, 0.5], ch: [[0, 0], [-10, 9], [-21, 20], [-32, 31]] }, DRAWN)], [8, DRAWN], [8, P({ b: [-19, 31], cy: 25, jaw: 30, br: 1.6, aN: [-32, -5, 9, -0.2, 0.9, 0.5], ch: [[0, 0], [-15, 1], [-30, 6], [-42, 14]], tl: [-40, -12, 0] }, DRAWN)], [6, P({ b: [-19.4, 30.6], cy: 26, jaw: 32, br: 1.8, aN: [-32.4, -4, 9, -0.2, 0.9, 0.5], ch: [[0, 0], [-15, 0], [-30, 3], [-43, 9]], tl: [-38, -14, -8] }, DRAWN)],
    [3, P({ b: [-13, 31], yaw: 24, cy: 0, pp: 18, cp: 40, nk: 2, hd: 18, jaw: 34, ear: 1, br: 0.6, fN: [-27, 0, 66], fF: [18, 0, 48], aN: [4, -36, 7, -0.6, 0.5], aF: [14, -26, -5], hN: [96, 0.5, 1.3], hF: [36, 1, 0.5], tl: [-4, -4, 0], ch: [[0, 0], [-15, 8], [-30, 11], [-44, 9]] })],
    [3, P({ ch: [[0, 0], [12, 13], [26, 17], [43, 15]] }, SWEPT), 0, { mark: { pts: [[-34, -9], [0, -4], [34, -3], [72, -6]], w: 9, tail: 0.1, out: -1 } }], [4, P({ b: [-8.4, 28.6], cy: -24, aN: [34, -20, -2, -0.2, 0.9], ch: [[0, 0], [15, 10], [30, 13], [45, 9]] }, SWEPT), 0, { mark: { pts: [[4, -4], [36, -2.6], [68, -5], [94, -14]], w: 7, tail: 0.1, out: -1 } }], [4, P({ b: [-8.4, 28.8], cy: -26, aN: [33, -19, -3, -0.2, 0.9], ch: [[0, 0], [14, 8], [28, 9], [40, -2]], jaw: 16 }, SWEPT)],
    [6, P({ b: [-9, 29.6], cy: -22, cp: 50, aN: [29, -25, 0, -0.3, 0.9], jaw: 12, tl: [-18, -16, -20], ch: [[0, 0], [11, 14], [24, 18], [38, 17]] }, SWEPT)], [7, P({ b: [-11, 32], yaw: 21, cy: -10, pp: 16, cp: 44, nk: 4, fN: [-24, 0, 66], fF: [16, 0, 50], aN: [18, -31, 5], aF: [16, -25, -4], hN: [60, 0.6, 1], hF: [40, 1, 0.45], tl: [-22, -24, -34] })], [7, mix2(P({ b: [-13, 35.4], cy: -2, cp: 37, aN: [10, -33, 9] }), I, 0.6)]], hit: { 6: [12, -26, 80, 26], 7: [16, -24, 84, 24] }, ev: { 5: 'swing' } },
  howl: { keys: () => { const H = P({ b: [-14, 41], yaw: 32, cy: 6, pp: -6, cp: -2, nk: 50, ny: -4, hd: -52, hy: 0, jaw: 26, ear: 1, br: 1.8, fN: [-24, 0, 66], fF: [14, 0, 60], aN: [-15, -28, 13, -0.6, 0.2], aF: [30, -5, -7, -0.3, 0.9], hN: [80, 1.7, 0.3], hF: [2, 1.7, 0.3], tl: [-16, -34, -40] });
    return [[6, P({ b: [-15, 35], cp: 44, nk: -6, hd: 28, jaw: 4, br: 0.8, ear: 0.5, aN: [8, -33, 8] })], [12, P({ b: [-15, 33.6], cp: 50, nk: -14, hd: 38, jaw: 3, br: 1.6, ear: 0.6, aN: [5, -33, 8], aF: [16, -28, -4], hF: [56, 0.8, 0.9], tl: [-28, -36, -40] })], [8, P({ hack: 1, b: [-14, 38.6], cp: 18, nk: 26, hd: -14, jaw: 14, aN: [-6, -31, 11, -0.7, 0.3], aF: [24, -22, -6] }, H)], [10, P({ jaw: 30, nk: 52, hd: -56 }, H)], [10, P({ jaw: 27, br: 1.2, nk: 51, hd: -53, hr: 3 }, H)], [10, P({ jaw: 31, br: 0.8, nk: 53, hd: -56, hN: [76, 1.9, 0.24], hF: [10, 1.9, 0.24] }, H)], [10, P({ jaw: 23, br: 0.3, nk: 46, hd: -44, cp: 4 }, H)], [10, P({ b: [-14, 38.4], cp: 20, nk: 24, hd: -4, jaw: 12, ear: 0.4, aN: [2, -33, 10] })]]; }, ev: { 3: 'howl' } },
  crouch: { keys: () => [[5, mix2(I, CR, 0.55)], [5, P({ b: [-20, 27] }, CR)], [6, CR]] },
  lurk: { loop: 1, keys: () => [[8, CR], [8, P({ b: [-21, 25.4], br: 1.3, jaw: 13, nk: -3, tl: [-4, -36, -66] }, CR)], [8, P({ b: [-21.4, 25], br: 1, jaw: 12, nk: -2, ear: 1, tl: [-2, -24, -20] }, CR)], [8, P({ b: [-20.4, 25.6], br: 0.4, jaw: 15, nk: -4, tl: [-6, -20, -18] }, CR)]] },
  air: { loop: 1, spring: { from: 2.6 }, keys: () => [[6, P({ b: [-23, 40], yaw: 20, cy: 2, pp: 34, cp: 46, nk: 12, hd: 6, jaw: 30, ear: 1, br: 1, fN: [-48, 8, 92, 30], fF: [-36, 14, 92, 30], aN: [14, -20, 8, -0.7, 0.6], aF: [25, 18, -4], hN: [22, 1.7, 0.4], hF: [-34, 1.6, 0.4], tl: [-30, -4, 0] }), 13], [6, P({ b: [-28, 40], yaw: 20, cy: 0, pp: 44, cp: 58, nk: 4, hd: 8, jaw: 36, ear: 1, br: 0.8, fN: [-46, 15, 90, 34], fF: [-34, 19, 88, 34], aN: [26, -14, 7, -0.6, 0.8], aF: [33, 10, -4], hN: [4, 1.8, 0.36], hF: [-14, 1.7, 0.36], tl: [-24, -4, 0] }), 13], [6, P({ b: [-30, 38], yaw: 20, cy: -2, pp: 48, cp: 66, nk: 0, hd: 10, jaw: 38, ear: 1, br: 0.6, fN: [-36, 13, 78, 24], fF: [-22, 16, 74, 20], aN: [33, -16, 6, -0.5, 0.9], aF: [37, -2, -4], hN: [10, 1.8, 0.32], hF: [8, 1.7, 0.32], tl: [-14, 0, 6] }), 13], [6, P({ b: [-29, 34], yaw: 20, cy: -2, pp: 46, cp: 66, nk: 0, hd: 12, jaw: 34, ear: 1, br: 0.4, fN: [-24, 6, 58, 6], fF: [-8, 8, 54, 4], aN: [33, -22, 6, -0.5, 0.8], aF: [36, -12, -4], hN: [26, 1.8, 0.3], hF: [28, 1.7, 0.3], tl: [-6, 4, 14] }), 13]], hit: { 0: [-4, -72, 58, 58], 1: [-4, -72, 62, 60], 2: [-4, -66, 62, 58], 3: [-4, -62, 60, 58] } },
  pland: { spring: { from: 2 }, keys: () => [[4, P({ b: [-19, 21], cp: 80, nk: -16, hd: 28 }, DOWN)], [5, DOWN], [4, P({ b: [-18, 26], pp: 30, cp: 58, nk: -4, gN: undefined, gF: undefined, aN: [12, -30, 6], aF: [23, -28, -4], hN: [60, 1, 0.4], hF: [44, 1, 0.4], fN: [-25, 0, 48], fF: [4, 0, 42] }, DOWN)], [5, mix2(P({ b: [-15, 33], pp: 15, cp: 42, fN: [-23, 0, 56], fF: [10, 0, 48] }), I, 0.4)]] },
  jump: { keys: () => [[6, P({ b: [-18, 27], pp: 24, cp: 48, nk: 0, fN: [-24, 0, 42], fF: [6, 0, 40], aN: [-8, -28, 7, -0.9, 0.3], aF: [2, -30, -5, -0.9, 0.3], hN: [100, 1, 0.5], hF: [90, 1, 0.5], ear: 0.6 })], [6, P({ b: [-16, 42], pp: 10, cp: 28, nk: 16, fN: [-32, 7, 96, 34], fF: [-16, 12, 90, 34], aN: [12, -22, 7, -0.7, 0.6], aF: [23, 8, -4], hN: [22, 1.4, 0.4], hF: [-16, 1.4, 0.4], ear: 0.8, tl: [-44, 0, 10] })], [6, P({ b: [-16, 36], pp: 16, cp: 36, nk: 6, fN: [-22, 9, 58, 14], fF: [2, 11, 56, 10], aN: [17, -22, 8, -0.6, 0.8], aF: [29, 0, -4], hN: [14, 1.5, 0.35], hF: [0, 1.5, 0.35], ear: 0.6, tl: [-4, -10, 10] })]] },
  land: { keys: () => [[4, P({ b: [-17, 27], pp: 22, cp: 46, nk: -4, hd: 20, fN: [-23, 0, 44], fF: [8, 0, 42], aN: [14, -29, 8], aF: [26, -26, -4], hN: [40, 1.3, 0.3], hF: [36, 1.3, 0.3] })], [6, P({ b: [-15, 33], pp: 13, cp: 38, nk: 5, fN: [-22, 0, 52], fF: [13, 0, 48], aN: [14, -31, 8] })]] },
  hurt: { keys: () => [[4, P({ hack: 1, b: [-20, 37], cp: -1, pp: -4, cy: -8, nk: 28, hd: -8, hr: 9, jaw: 30, ear: 1, br: 1, aN: [22, -18, 9, -0.4, 0.9], aF: [31, -4, -5], hN: [6, 1.6, 0.3], hF: [-10, 1.5, 0.3], tl: [-6, -10, -10] }), -3], [5, P({ b: [-19, 33.6], cp: 22, pp: 8, cy: -4, nk: 12, hd: 10, hr: 5, jaw: 22, ear: 1, br: 0, fN: [-24, 0, 52], fF: [10, 0, 50], aN: [18, -27, 9], aF: [29, -15, -5], hN: [40, 1.4, 0.4], tl: [-14, -20, -20] }), -2], [4, P({ b: [-17, 33.4], cp: 40, pp: 11, nk: -3, hd: 22, jaw: 12, ear: 0.9, br: 0, fN: [-23, 0, 54], fF: [12, 0, 50], aN: [14, -31, 9] })], [5, mix2(P({ b: [-15, 35.6], cp: 38, nk: 4 }), I, 0.5)]] },
  // he goes on to one knee, holds himself off the ground with the chained hand, looks up once more at what he howled at, and lies down
  death: { hold: 1, keys: () => [[4, P({ hack: 1, b: [-17, 37], cp: 6, pp: 0, nk: 36, hd: -14, hr: 8, jaw: 34, ear: 1, br: 1, aN: [22, -18, 9, -0.4, 0.9], aF: [31, -6, -6], hN: [0, 1.7, 0.3], hF: [-14, 1.6, 0.3], tl: [-4, -10, -10] }), -3], [5, P({ b: [-20, 33], cp: 22, pp: 4, nk: 10, hd: 16, hr: 8, jaw: 22, ear: 0.9, br: 0.2, fN: [-29, 0, 46], fF: [8, 0, 46], aN: [12, -32, 9], aF: [22, -26, -6], hN: [66, 1.1, 0.5], hF: [50, 1.1, 0.5], tl: [-32, -22, -26] })],
    [6, P({ b: [-22, 21], cp: 52, pp: 20, nk: -14, hd: 36, hr: 6, jaw: 12, ear: 0.8, br: 0, fN: [-40, 0, 14], fF: [4, 0, 40], gN: [14, 0, 4], aF: [10, -30, -6], hN: [6, 1.3, 0.16], hF: [70, 0.8, 0.8], tl: [-14, -16, -24] })], [9, P({ b: [-22.6, 20.4], cp: 54, pp: 21, nk: -12, hd: 34, hr: 6, jaw: 9, ear: 0.7, br: 0.9, fN: [-40, 0, 14], fF: [4, 0, 40], gN: [14, 0, 4], aF: [9, -30, -6], hN: [6, 1.3, 0.16], hF: [72, 0.8, 0.8], tl: [-10, -20, -34] })],
    [7, P({ b: [-22, 21.4], cp: 40, pp: 16, nk: 34, hd: -30, hr: 2, jaw: 16, ear: 0.9, br: 1.3, fN: [-40, 0, 14], fF: [4, 0, 40], gN: [13, 0, 4], aF: [6, -31, -6], hN: [6, 1.3, 0.16], hF: [74, 0.9, 0.7], tl: [-14, -14, -20] })], [12, P({ b: [-22.2, 21], cp: 38, pp: 16, nk: 42, hd: -40, hr: 2, jaw: 12, ear: 0.9, br: 0.6, fN: [-40, 0, 14], fF: [4, 0, 40], gN: [13, 0, 4], aF: [5, -31, -6], hN: [6, 1.3, 0.16], hF: [76, 0.9, 0.7], tl: [-12, -10, -12] })],
    [5, P({ b: [-22, 16.6], cp: 62, pp: 40, nk: -8, hd: 30, hr: 8, jaw: 10, ear: 0.9, br: 0, fN: [-44, 0, 12], fF: [-10, 0, 20], gN: [16, 0, 6], gF: [24, 0], hN: [10, 1.2, 0.2], hF: [8, 1.2, 0.2], tl: [4, -16, -24] })], [5, P({ b: [-26, 13.6], pp: 70, cp: 80, nk: 20, hd: 18, hr: 8, jaw: 13, fN: [-48, 0, 12], fF: [-32, 0, 14], gN: [17, 0, 8], gF: [20, 0], tw: 0.88, tl: [-10, -4, -6] }, LIE)], [5, P({ b: [-30, 10.2], cp: 90, nk: 62, jaw: 11, hd: 9, tw: 0.8 }, LIE)], [6, P({ b: [-30, 11.8], cp: 86, nk: 76, hd: 1, jaw: 8 }, LIE)], [30, LIE]] },
  // new: the iron between him and it
  guardin: { keys: () => [[4, P({ b: [-17, 35.6], cp: 24, pp: 8, nk: 30, hd: 22, hy: 4, aN: [21, -14, 8, 0.3, 1, 0.3], aF: [16, -23, -5], hN: [-20, 0.4, 1.4], hF: [10, 0.6, 1], hack: 0.4, tl: [-16, -28, -32] }, I)], [4, P({ b: [-20, 35], hack: 0.6, nk: 50, aN: [24, 4, 9, 0.8, 0.8, 0.2], hN: [-74, 0.2, 1.7] }, GUARD)]] },
  guard: { loop: 1, keys: () => [[7, GUARD], [7, P({ b: [-20.4, 34.6], br: 1.5, cp: 13.6, nk: 57, tl: [-10, -30, -44], ch: [[0, 0], [6, 10], [8, 22], [10, 36]] }, GUARD)], [7, P({ b: [-20.6, 34.4], br: 1.8, cp: 13, nk: 58, jaw: 11, hack: 0.7, tl: [-9, -22, -16], ch: [[0, 0], [5, 10], [6, 23], [7, 37]] }, GUARD)], [7, P({ b: [-20.2, 34.8], br: 1.2, nk: 57, tl: [-12, -18, -14], ch: [[0, 0], [6, 10], [7, 22], [5, 37]] }, GUARD)]] },
  guardhit: { keys: () => [[4, P({ b: [-24, 32.6], cp: 6, pp: 0, nk: 62, hd: 38, jaw: 3, hr: 6, aN: [25, 9, 9, 1, 0.75, 0.2], tl: [-18, -34, -44], ch: [[0, 0], [12, 3], [22, 10], [27, 23]] }, GUARD), -2], [5, P({ b: [-22.4, 33.4], cp: 10, nk: 59, hd: 36, jaw: 6, aN: [24, 10, 9, 1, 0.75, 0.2], ch: [[0, 0], [9, 7], [13, 19], [11, 34]] }, GUARD)]] },
  guardout: { keys: () => [[5, P({ b: [-17.4, 35.4], cp: 25, pp: 8, nk: 26, hd: 20, hy: 0, aN: [21, -16, 8, 0.2, 1, 0.3], aF: [18, -22, -4], hN: [0, 0.6, 1.1], hF: [16, 0.8, 0.8], tl: [-18, -26, -30] }, I)], [5, P({ b: [-15, 37], cp: 31, nk: 14, aN: [14, -28, 9], hN: [50, 0.9, 0.7], hF: [24, 1, 0.5] }, I)]] },
  turn: { spring: { from: -1.6, start: { w: -0.9, s: 40 } }, keys: () => [[5, P({ sh: 13, b: [-7, 36], yaw: 74, cy: 14, cp: 26, ny: 0, hy: -10, nk: 6, fN: [-10, 0, 62], fF: [6, 0, 58], aN: [0, -33, 9], aF: [8, -31, -6], hN: [74, 1, 0.55], hF: [66, 1, 0.5], tl: [-24, -10, 10] })], [5, P({ b: [-10, 37], yaw: 48, cy: 10, cp: 29, ny: -2, hy: -8, fN: [-17, 0, 60], fF: [12, 0, 56], aN: [6, -32, 9], aF: [17, -26, -4], hN: [68, 1, 0.55], hF: [40, 1, 0.45], tl: [-22, -20, -14] })]] },
};
// two poses mixed; a hand on the ground in only one of them goes there through the air
function free(p) { if (!p.gN && !p.gF) return p; const S = solve(p), o = { ...p }; for (const [g, h] of [['gN', 'aN'], ['gF', 'aF']]) if (p[g]) { const d = V.sub(S[h].wri, S[h].top); o[h] = [d[0] / Z, -d[1] / Z, d[2] / Z, -0.7, 0.6]; delete o[g]; } return o; }
function mix2(a, b, t) { if (t <= 0) return a; if (t >= 1) return b; if (!!a.gN !== !!b.gN || !!a.gF !== !!b.gF) { a = free(a); b = free(b); } const o = pose(a, b, t); for (const h of ['aN', 'aF']) if (o[h] && o[h].some((v) => v === undefined)) o[h] = (a[h].length >= b[h].length ? a[h] : b[h]).map((v, i) => mix(a[h][i] ?? [0, 0, 0, -0.8, 0.5][i], b[h][i] ?? [0, 0, 0, -0.8, 0.5][i], t)); if (!a.ch !== !b.ch) delete o.ch; return o; }
// what can be struck of him, from the pose: the trunk and the head, down to the floor he stands on
function bodyOf(S, p) {
  const c = S.che.at(0, 0), q = S.pel.at(0, 0), m = S.head.at(24, 0), e = S.head.at(4, 7), x0 = Math.min(q[0] - 9, c[0] - 14), x1 = Math.max(q[0] + 9, c[0] + 16, m[0]), y0 = Math.min(c[1] - 17, e[1], m[1] - 3), up = Math.min(p.fN[1], p.fF[1]) * Z;
  return [x0, y0, x1 - x0, -up - y0].map(Math.round);
}
const tips = (S, a) => { const h = hand(S[a], S, a === 'aF' ? 1 : 0).N; return [h[0][2], h[1][2], h[2][2], h[3][2]]; };
// a chain laid by hand: its points sampled a link apart
function laid(ch, ring) { const pts = ch.map(([x, y]) => [x * Z, y * Z]), D = []; for (let i = 0; i <= 120; i++) D.push(crv(pts, (i / 120) * (pts.length - 1))); const out = [[ring[0], ring[1]]]; let last = D[0]; for (const q of D) if (out.length < NODES && Math.hypot(q[0] - last[0], q[1] - last[1]) >= LINK) { out.push([ring[0] + q[0], Math.min(-2.9, ring[1] + q[1])]); last = q; }
  while (out.length < NODES) { const a = out[out.length - 2], b = out[out.length - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out.push([b[0] + (b[0] - a[0]) / l * LINK, Math.min(-2.9, b[1] + (b[1] - a[1]) / l * LINK)]); } return out; }
export function clipOf(name) {
  const c = CLIPS[name], src = c.keys(), P2 = springs(src, { loop: !!c.loop, ...SPR, ...(c.spring || {}) }), n = src.length, out = { frames: [], dur: src.map((k) => k[0]), loop: !!c.loop, body: [], ...(c.speed ? { speed: c.speed } : {}), ...(c.ev ? { ev: c.ev } : {}) };
  // the ring of the cuff, tick by tick, and the chain that hangs from it
  const at = []; let N = 0; for (let j = 0; j < n; j++) { at[j] = N + src[j][0] / 2; N += src[j][0]; }
  const ringAt = (u) => { let j = 0; while (j < n - 1 && at[j + 1] <= u) j++; const loop = !!c.loop; let a = P2[j], b = P2[j], t = 0; if (u < at[0]) { if (loop) { a = P2[n - 1]; b = P2[0]; t = (u + N - at[n - 1]) / (N - at[n - 1] + at[0]); } } else if (j === n - 1) { if (loop) { b = P2[0]; t = (u - at[n - 1]) / (N - at[n - 1] + at[0]); } } else { b = P2[j + 1]; t = (u - at[j]) / (at[j + 1] - at[j]); } return solve(mix2(a, b, t)).cuff.ring; };
  const goes = (u) => { let a = 0; for (const [d, , x = 0] of src) { if (u < a + d) return x * Z / d; a += d; } return 0; };
  const RG = Array.from({ length: N }, (_, u) => ringAt(u + 0.5)), marks = new Set(at.map((v) => Math.floor(v))), R = rope((t) => (t < 0 ? { p: solve(P2[0]).cuff.ring, dx: 0 } : { p: RG[t], dx: goes(t) }), N, c.loop ? Math.ceil(240 / N) + 1 : 1, marks, !c.loop);
  src.forEach(([, , , o], j) => { let p = P2[j]; const ch = p.ch ? laid(p.ch, solve(p).cuff.ring) : R.get(Math.floor(at[j]));
    if (o && o.sm) { const L = []; for (const [a, t0, bow = 0, from, w = 3, end = [0, 0], broad] of o.sm) { const T = []; for (let i = 0; i <= 10; i++) { const h = tips(solve(mix2(P2[j - 1], p, t0 + (1 - t0) * (i / 10))), a), cc = V.mul(h.reduce((u, v) => V.add(u, v), [0, 0, 0]), 0.25); T.push(cc); } const [A, B] = [T[0], T[10]], d = V.unit([B[0] - A[0], B[1] - A[1], 0]); L.push({ pts: T.map((q, i) => { const k = Math.sin((i / 10) * Math.PI) * bow; return [q[0] + d[1] * k + end[0] * i / 10, q[1] - d[0] * k + end[1] * i / 10]; }), w, from, broad, R: SMEAR }); } p = { ...p, smear: L }; if (process.env.TIPS) console.log(name, j, L.map((q) => q.pts.map((v) => v.slice(0, 2).map(Math.round).join(',')).join(' '))); }
    if (o && o.mark) p = { ...p, smear: [{ ...o.mark, broad: 1, R: SMEAR }] };
    const d = draw({ ...p, chain: ch }); out.frames.push(d.F); out.body.push(bodyOf(d.S, p)); if (process.env.TIPS) console.log(name, j, 'body', out.body[j].join(','), 'ring', d.S.cuff.ring.slice(0, 2).map(Math.round).join(','), 'end', ch[ch.length - 1].map(Math.round).join(',')); });
  if (c.hit) out.hit = c.hit; return out;
}
export const NAMES = Object.keys(CLIPS);
export function bakeKind() { const only = process.env.CLIPS && process.env.CLIPS.split(','), clips = {}; for (const n of NAMES) if (!only || only.includes(n)) clips[n] = clipOf(n); return { clips, shots: {} }; }
