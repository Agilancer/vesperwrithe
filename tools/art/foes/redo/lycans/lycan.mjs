// The Gallowswood Lycan, made again (22 December 2026). The same beast: a big grey-violet wolf on his hind legs, half as
// tall again as Straker, slate-blue mane and beard, pale brow, amber eye, a long tail, great clawed hands. Now an animal:
// a deep keel of a chest hung from a high crest, loins a man could span, a wolf's own hind leg (stifle forward, hock back
// and off the ground, up on his toes), the forearm thick with hair to a wrist and a hand that is all knuckle and claw.
import { V, C, clamp, lerp, hash, rad, frameOf, axes, ik3, crv, scaled, skinAt, ell, cone, Pic, rim, settle, ink, claws, INK } from './_beast.mjs';
import { mix, pose, springs, clamp2 } from './_anim.mjs';
import * as PAL from '../../../palette.mjs';
const { FOES_BEASTS: BE, FOES_DEAD: DE } = PAL;
export const COAT = BE.wolf, MANE = [BE.crow[1], BE.crow[2], BE.crow[3], BE.crow[4], BE.crow[5], BE.chain[4]], CLAW = [BE.wolf[3], BE.tusk[1], BE.tusk[2], BE.tusk[3]], CLAWF = [BE.wolf[2], BE.wolf[4], BE.wolf[5], BE.wolf[6]];
export const MAW = [BE.petal[0], BE.petal[1], BE.petal[2], BE.petal[3]], NOSE = [BE.sting[0], BE.sting[1], BE.wolf[1], BE.wolf[2]], EYE = BE.ember;
const CUT = [0.03, 0.19, 0.35, 0.52, 0.7, 0.83];          // coat: ink, night, dusk, slate-violet, grey-violet (most of him), pale, moonlit
const CUTM = [0.1, 0.3, 0.56, 0.82, 1.2];

// b: the pelvis [x, height]; yaw: how far he is turned to the eye, cy: the chest more than the hips; pp, cp: how far hips and
// chest lean forward; nk: the neck above level; hd: the face below level; hy, hr: its turn and tilt; jaw: open; ear: laid back;
// fN fF: [x of the ball of the foot, lift, slope of the long foot]; aN aF: the wrist from the shoulder [forward, up, out], hN hF: the hand's
// own slope below level, and how far the fingers are spread and curled; tl: the tail [slope at the root, bend, bend of the tip]
// gN gF (in place of aN aF): the hand set on the ground, [x of the wrist, lift]
export const IDLE = { b: [-12, 38.6], yaw: 26, cy: 6, pp: 5, cp: 24, nk: 18, ny: -6, hd: 14, hy: -8, hr: 0, jaw: 13, ear: 0.15, br: 0.3,
  fN: [-19, 0, 60], fF: [14, 0, 54], aN: [17, -30, 6], aF: [27, -18, -3], hN: [44, 1, 0.4], hF: [16, 1, 0.32], tl: [-22, -32, -34], wind: 0 };
// the claw drawn back behind the shoulder: sunk on his haunches, the breast thrown open to the man, the other hand out before him
export const RAKE = { ...IDLE, b: [-15, 33], yaw: 30, cy: 14, pp: 2, cp: 14, nk: 2, ny: -14, hd: 10, hy: -12, jaw: 34, ear: 0.7, br: 1.2,
  fN: [-21, 0, 52], fF: [17, 0, 62], aN: [-27, 7, 5, -0.6, 0.7], aF: [25, -17, -2], hN: [-112, 1.7, 0.42, 45, 0, 1.18], hF: [-6, 1.5, 0.45], tl: [-34, -30, -60], wind: 0.3 };
const W = 224, H = 164, OX = 106, OY = 146, L1 = 20, L2 = 19, F1 = 17, F2 = 17, F3 = 13, HS = 1.12;

export function solve(p) {
  const hip = [p.b[0], -p.b[1], 0], pel = frameOf(hip, p.yaw, p.pp), waist = pel.at(0.5, 7, 0), che = frameOf(waist, p.yaw + p.cy, p.cp, [-1, -15, 0]);
  const nb = che.at(5, 12, 0), neck = frameOf(nb, p.yaw + p.cy + p.ny, -p.nk), poll = neck.at(11, 1.5), head = scaled(frameOf(poll, p.yaw + p.cy + p.ny + p.hy, p.hd, [0, 0, 0], p.hr), HS);
  const jaw = scaled(frameOf(head.at(5, -4), p.yaw + p.cy + p.ny + p.hy, p.hd + p.jaw, [5 * HS, -4 * HS, 0], p.hr), HS);
  const cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad), S = { p, pel, che, neck, poll, head, jaw, waist };
  const leg = (f, s) => { const top = pel.at(1, -1, 6.5 * s), z = 6.5 * s * cy + (f[0] - p.b[0]) * sy * 0.35, ball = [f[0], -2.6 - f[1], z], ho = V.add(ball, [-Math.cos(f[2] * rad) * F3 * cy, -Math.sin(f[2] * rad) * F3, -Math.cos(f[2] * rad) * F3 * sy * 0.4]), k = ik3(top, ho, F1, F2, [1, 0.1, sy * 0.6 + s * 0.12]);
    return { top, knee: k.mid, hock: k.end, ball, s, toe: f[3] || 0 }; };
  const arm = (a, h, s, g) => { const top = che.at(3, 7.5 - (s < 0 ? p.sh || 0 : 0), 11.5 * s - (s < 0 ? (p.sh || 0) * -0.3 : 0)), w = g ? [g[0], -4.4 - g[1], top[2] * 0.6 + 4 * s + (g[2] || 0)] : V.add(top, [a[0], -a[1], a[2]]), k = ik3(top, w, L1, L2, a[3] ? [a[3], a[4], a[5] ?? 0.3 * s] : [-0.8, 0.5, 0.35 * s]); return { top, elb: k.mid, wri: k.end, h, s }; };
  S.fN = leg(p.fN, 1); S.fF = leg(p.fF, -1); S.aN = arm(p.aN, p.hN, 1, p.gN); S.aF = arm(p.aF, p.hF, -1, p.gF);
  return S;
}

function trunk(S) {
  const { pel, che, neck, p } = S, b = p.br, O = [], dn = V.mul(che.U, -1);
  const E = (fr, f, u, r, rs, k, o) => O.push(ell(fr.at(f, u, r), rs, fr, k, o));
  E(che, 0, 0, 0, [13.5 + b, 16, 12.5 + b], 0); E(che, 8, -1, 0, [9 + b, 13, 8], 4);                              // the cage, and its keel before it
  O.push(cone(che.at(-3, -11), pel.at(0, 2), 8.6, 7.6, 6));                                                      // the loins
  E(pel, -1, 0, 0, [8.4, 8.6, 8.6], 4);                                                                         // the croup
  E(che, -6, 8, 0, [9.5, 9, 10], 5); E(che, -8, 0, 5.5, [6.5, 11, 5.5], 3);                                      // the withers; the great flat muscle of the back
  for (const s of [1, -1]) { E(che, 2, 7 - (s < 0 ? p.sh || 0 : 0), 10.5 * s, [7.4, 8.4, 6], 2.5); E(che, 8, 3.5, 6 * s, [6, 7, 5], 2); }       // the shoulders, the two slabs of the breast
  O.push(cone(che.at(1, 9), neck.at(8, 0), 11, 7.6, 5)); O.push(cone(che.at(9, 7), neck.at(9, -3.5), 7, 5, 4));     // the neck
  E(che, 7, -13, 4, [4, 4, 4], 3);
  return O;
}
const along = (a, b, t) => V.mix(a, b, t);
function leg(l, S, far) {
  const k = far ? 1.05 : 1.06, th = far ? 1.09 : 1, fw = S.pel.F, bk = V.mul(fw, -1), O = [], n = S.pel.N, d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.hock, l.knee)), d3 = V.unit(V.sub(l.ball, l.hock));
  let sg = 0; const C2 = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk, { sg }));
  if (!far) C2(V.add(V.mix(l.top, l.knee, 0.3), fw, 2.4), V.add(V.mix(l.top, l.knee, 0.62), fw, 1.6), 7, 5.2, 0);   // the great muscle before the thigh: widest a third of the way down, drawn in to the knee
  C2(V.add(l.top, bk, 1), V.add(l.knee, d1, -4), 8.6 * th, 4.9 * th, far ? 0 : 3); C2(V.add(l.top, bk, 4), V.add(V.add(l.knee, bk, 3.6), d1, -3), 6.4 * th, 4 * th, 2);     // the thigh in its two masses
  C2(V.add(l.knee, d1, -3), V.add(l.knee, d2, 2), 5, 4.4, 2);                                                    // the stifle
  sg = 1; C2(l.knee, V.add(l.hock, d2, -3), 4.6, 2.7, 2.5); C2(V.add(V.add(l.knee, d2, 3), bk, 1.6), V.add(l.hock, d2, -6), 3.8, 2, 2);               // the gaskin
  C2(V.add(l.hock, bk, 0.8), V.add(l.hock, bk, 0.6), 2.9, 2.9, 1.6);                                               // the point of the hock
  sg = 2; C2(l.hock, V.add(l.ball, d3, -1), 2.5, 3, 1.5);                                                                // the long foot
  return O;
}
// the toes: four, the near ones seen; a knuckle, a pad, a claw
function paw(l, S, far) {
  const f = frameOf(l.ball, S.p.yaw * 0.8, l.toe), O = [], N = []; O.push(ell(f.at(0.5, 0.6, 0), [5, 3.4, 5], f, 0));
  for (const [r, a] of [[-3.4, 5], [-1.1, 6.6], [1.4, 6.8], [3.8, 5.4]]) { O.push(cone(f.at(1.5, 0.8, r), f.at(a - 1, -0.3, r * 1.2), 2.2, 2.1, 0.5)); N.push([f.at(a + 0.6, 0.4, r * 1.24), f.at(a + 3.6, -2.1, r * 1.3)]); }
  return { O, N };
}
function arm(a, S, far) {
  const k = far ? 1.06 : 1.14, O = [], d1 = V.unit(V.sub(a.elb, a.top)), d2 = V.unit(V.sub(a.wri, a.elb)), ob = V.unit(V.sub(V.mix(a.top, a.wri), a.elb)), o = V.mul(ob, -1);
  let sg = 0; const C2 = (p, q, r, s, kk) => O.push(cone(p, q, r * k, s * k, kk, { sg }));
  O.push(ell(V.add(a.top, d1, 1), [7, 7.8, 6.6], S.che, 0, { sg })); C2(V.add(a.top, d1, 3), V.add(a.elb, d1, -3), 6, 4.4, 3); C2(V.add(V.add(a.top, d1, 6), ob, 2.4), V.add(V.add(a.elb, d1, -5), ob, 1.6), 3.6, 3, 1.6);   // the ball of the shoulder, the upper arm, its flexor
  sg = 1; C2(V.add(a.elb, d1, -2), V.add(a.elb, d2, 2), 4.4, 4.6, 2); C2(V.add(a.elb, d2, 2), V.add(a.wri, d2, -2), 5.2, 3.2, 2.5); C2(V.add(V.add(a.elb, d2, 1), o, 1.6), V.add(V.add(a.elb, d2, 11), o, 0.8), 3.8, 2.4, 1.6);  // the forearm, thick at the elbow
  return O;
}
// a limb of his cut in three planes: one lit down the side to the lamp, one that is most of it, one in shadow behind; the coat of the one
// comes over the next in a few points of fur. bones: [[a, b], ...], a solid's sg says which it lies on
export function planes(bones, o = {}) {
  const B = bones.map(([a, b]) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; let f = [d[1], -d[0]]; if (f[0] * 0.48 - f[1] * 0.62 < 0) f = [-f[0], -f[1]]; return { a, d, f, l }; });
  return (P, n, v, q) => { const g = q.sg || 0, { a, d, f } = B[g], al = (P[0] - a[0]) * d[0] + (P[1] - a[1]) * d[1], s = n[0] * f[0] + n[1] * f[1], pt = (len, ph) => 1 - ((((al + ph) % len) + len) % len) / len;
    let i = s > (o.lit ?? 0.42) - 0.42 * pt(o.len ?? 10, 3 + g * 4) ? 5 : s > -0.16 - 0.44 * pt((o.len ?? 10) + 1, g * 5) ? 4 : s > -0.8 ? 3 : 2; if (g === 1 && al < (o.under ?? 0) + s * 2) i -= 1; if (v < 0.16) i -= 1; if (v < -0.02) i -= 1; return { i: clamp(Math.min(i, o.top ? o.top(g, al, s) : 6) - (o.dark || 0), 1, 6) }; };
}
// the hand: a broad back, four fingers of two joints and a thumb, each with its claw. h = [slope below level, spread, curl, roll, turn]
function hand(a, S, far) {
  const [sl, sp, cu] = a.h, z = a.h[5] || 1, f = frameOf(a.wri, S.p.yaw * 0.7 + (a.h[4] || 0), sl, [0, 0, 0], a.h[3] || 0), O = [], N = [];
  O.push(cone(a.wri, f.at(3, 0, 0), 4, 4.4 * z, 0)); O.push(ell(f.at(5.4, 0, 0), [5.6 * z, 3.5 * z, 6.4 * z], f, 1.5));
  for (const [i, r, l, u, el] of [[0, -5.2, 0.92, 0.4, 13], [1, -1.8, 1.1, 0.6, 3], [2, 1.8, 1.1, 0.4, -7], [3, 5.2, 0.92, 0, -18]]) {
    const y = r * 6 * sp, c1 = cu * 34 + el * sp * -0.8, c2 = cu * 80 + el * sp * -0.8, D = (ang) => { const c = Math.cos(ang * rad), s = Math.sin(ang * rad), q = Math.sin(y * rad); return V.unit(f.dirOf(c, -s, q)); };
    const k0 = f.at(7.6 * z, u, r * z), k1 = V.add(k0, D(c1 - 10), 5 * l * z), k2 = V.add(k1, D(c2), 3.8 * l * z), k3 = V.add(k2, D(c2 + 10), 3.2 * z), k4 = V.add(k3, D(c2 + 40), 3.8 * z);
    O.push(cone(k0, k1, 2.3 * z, 2 * z, 0.6)); O.push(cone(k1, k2, 2 * z, 1.7 * z, 0.3)); N.push([k2, k3, k4]);
  }
  { const k0 = f.at(2, -1.4, 3.8 * a.s), k1 = f.at(5, -4.6, 5.4 * a.s), k2 = f.at(8, -7, 5.6 * a.s); O.push(cone(k0, k1, 2.2, 1.8, 0.6)); N.push([k1, V.mix(k1, k2, 0.7), V.add(k2, f.U, -1.6)]); }
  return { O, N, f };
}
// the head, along the face from the poll (a), up off the brow line (b), out to the near side (r)
export function skull(h) {
  const k0 = h.k, O = [], E = (a, b, r, rs, k, o) => O.push(ell(h.at(a, b, r), V.mul(rs, k0), h, k, o)), T = (a, b, ra, rb, k, o) => O.push(cone(h.at(...a), h.at(...b), ra * k0, rb * k0, k, o));
  E(4.5, 0.2, 0, [8.4, 7, 7.2], 0); T([-3, -1, 0], [4, 0, 0], 7.4, 7, 3);                                          // the brain-case, run back into the neck
  T([11, 0, 0], [25, -1.5, 0], 4, 2, 1.4); E(25.6, -0.3, 0, [1.9, 1.5, 1.9], 0.5);                                     // the bridge of the nose, the nose itself
  for (const s of [1, -1]) { E(9.4, 3.7, 3.9 * s, [5.4, 1.9, 2.6], 0.6, { v: 0.1 }); E(6, -3, 5.6 * s, [6, 4.4, 3], 1.6); T([12, -2.4, 2.8 * s], [24.2, -3, 1.4 * s], 2.9, 1.7, 1); }   // the shelf of the brow, the cheek, the lip
  return O;
}
const jawSolids = (j) => { const k = j.k; return [cone(j.at(5, -6.6, 3), j.at(21.5, -6.6, 1), 2.6 * k, 1.7 * k, 0), cone(j.at(5, -6.6, -3), j.at(21.5, -6.6, -1), 2.6 * k, 1.7 * k, 2), cone(j.at(1, -5, 0), j.at(9, -7, 0), 4.4 * k, 2.6 * k, 2)]; };
function ear(S, far) { const h = S.head, s = far ? -1 : 1, e = S.p.ear, f = far ? 4 : -0.6, a = h.at(f + 0.6, 4.4, 5 * s), b = h.at(f - 2 - e * 4, 10 - e * 3.4, 6.6 * s), c = h.at(f - 4 - e * 8, far ? 15.4 - e * 9 : 17.6 - e * 9, 7 * s); return { O: [cone(a, b, 4.6, 3.3, 0), cone(b, c, 3.3, 0.5, 1)], a, b, c }; }
// the tail: a brush, thin at the root, thick past the middle, gone to a pale point
export function tailRun(S, n = 11) { const [r, b, t] = S.p.tl, k = S.p.tw || 1, P = [], q = S.pel.at(-6, 3, 0); let x = q[0], y = q[1], a = 180 - r + 20 * k; for (let i = 0; i < n; i++) { P.push([x, k < 1 ? Math.min(y, -1 - tailW(i / (n - 1)) * k) : y, q[2] - 1 - i * 0.7]); const st = 4.7; x += Math.cos(a * rad) * st; y -= Math.sin(a * rad) * st * 1; a += i < 5 ? (b - 20 * k) / 5 : t / 5; } return P; }
// half as wide as it is there: 10 px at the root, 17 at two thirds, and in to a point
const tailW = (t) => (t < 0.62 ? 4.8 + 3.7 * Math.pow(Math.sin((t / 0.62) * Math.PI / 2), 1.4) : 8.5 * Math.pow(Math.max(0, 1 - (t - 0.62) / 0.385), 0.86));
function brush(L, Q, S, tp) {
  const { W, OX, OY } = Q, n = tp.length - 1, N = 90, k = S.p.tw || 1, C0 = [], lie = (t) => { const q = crv(tp, t * n), a = crv(tp, clamp(t - 0.03) * n), b = crv(tp, clamp(t + 0.03) * n), d = V.unit([b[0] - a[0], b[1] - a[1], 0]), u = -d[0] > 0 ? [-d[1], d[0]] : [d[1], -d[0]]; return { q, d, u: u[1] < 0 ? u : [-u[0], -u[1]] }; };   // u: up off the back of it
  for (let i = 0; i <= N; i++) C0.push(lie(i / N)); const xs = C0.map((c) => c.q[0] + OX), ys = C0.map((c) => c.q[1] + OY), free = (j) => !Q.g[j] || Q.g[j] === -1 && Q.z[j] < -30;
  for (let Y = Math.max(0, Math.floor(Math.min(...ys) - 11)); Y <= Math.min(OY - 1, Math.max(...ys) + 11); Y++) for (let X = Math.max(0, Math.floor(Math.min(...xs) - 11)); X <= Math.min(W - 1, Math.max(...xs) + 11); X++) {
    const j = Y * W + X; if (!free(j)) continue; let m = 1e9, b = 0; for (let i = 0; i <= N; i++) { const d = (X + 0.5 - xs[i]) ** 2 + (Y + 0.5 - ys[i]) ** 2; if (d < m) { m = d; b = i; } }
    const t = b / N, c = C0[b], w = tailW(t) * k, dx = X + 0.5 - xs[b], dy = Y + 0.5 - ys[b], s = (dx * c.u[0] + dy * c.u[1]) / (w || 1); if (Math.abs(s) > 1 || Math.sqrt(m) > w + 0.6) continue;
    // the light along the top, the body of it, the shadow under: each breaks into the next in points that lie down the tail
    const L0 = t * 47, pt = (len, ph) => 1 - (((L0 + ph + s * 3) % len) + len) % len / len, tip = t > 0.7 + 0.07 * s - 0.05 * pt(6, 1); let i = s > 0.3 + 0.42 * pt(13, 2) ? 5 : s > -0.52 + 0.4 * pt(11, 6) ? 4 : s > -0.86 ? 3 : 2; if (tip) i = Math.min(6, i + (i < 5 ? 1 : 1)); else if (t < 0.12) i--;
    if ([1, -1, W, -W].some((o) => Q.g[j + o] > 0)) i = k < 1 ? 0 : 2;   // where it goes in behind the haunch
    L.d[j] = COAT[i]; Q.g[j] = -1; Q.z[j] = -31;
  }
  // the locks that break its under edge, and one or two on its back
  const hang = (t, s, tilt, l, w, b, o) => { const c = lie(t), e = tailW(t) * k; Q.lock(L, [c.q[0] + c.u[0] * s * e, c.q[1] + c.u[1] * s * e, -33 - (s > 0 ? 2 : 0)], c.d[0] - c.u[0] * tilt, c.d[1] - c.u[1] * tilt, l * (k < 1 ? 0.7 : 1), w * (k < 1 ? 0.7 : 1), COAT, b, { root: 0, up: 3.2, ...o }); };
  for (const [t, l, w, b] of [[0.2, 9, 5.4, 3], [0.38, 11, 6, 3], [0.54, 10, 5.4, 3]]) hang(t, -0.62, 0.62, l, w, b, { noLine: true });
  for (const [t, l, w, b] of [[0.3, 9, 4.6, 4], [0.56, 9, 4.6, 5]]) hang(t, 0.62, -0.38, l, w, b, { noLine: true });
}

export function draw(p) {
  const S = solve(p), h = S.head, G = [], add = (name, solids, o = {}) => G.push({ name, solids, R: COAT, cuts: CUT, ...o }), limb = (q) => axes([0, 0, 0], V.unit(V.cross([0, 0, 1], V.unit(q.t === 1 ? q.d : [0, 1, 0]))), V.mul(V.unit(q.t === 1 ? q.d : [0, 1, 0]), -1), [0, 0, 1]);
  const fc = (P, q) => (q.t === 1 ? limb(q) : S.che), SH = [11, 3.7, 0.085], FAR = -0.2;
  const tp = tailRun(S);
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { const w = paw(l, S, far), dv = far ? FAR : 0;
    add('leg' + far, leg(l, S, far), { dv: dv + (far ? 0 : 0.03), facet: fc, hard: 0.6, cast: far ? 0.17 : 0.06, ao: 0.46, ...(far ? {} : { mat: planes([[l.top, l.knee], [l.knee, l.hock], [l.hock, l.ball]], { under: 5 }) }) }); add('paw' + far, w.O, { dv: dv + (far ? 0 : 0.04), eps: 0.5, ao: 0.4 }); l.nail = w.N; }
  add('trunk', trunk(S), { facet: (P, q) => S.che, hard: 0.5, fur: SH, selfSeam: 4, cast: 0.1, ao: 0.42, mat: (P, n, v, q) => { const c = S.che.inv(P); return { dv: (c[0] > 7 && c[1] < 9 ? 0.05 : 0) - (c[0] < -6 ? 0.07 : 0) }; } });
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) { const w = hand(a, S, far), dv = far ? FAR + 0.03 : 0.02; a.hand = w;
    add('arm' + far, arm(a, S, far), { dv, facet: fc, hard: 0.45, ...(far ? { fur: SH } : { mat: planes([[a.top, a.elb], [a.elb, a.wri]], { len: 9 }) }) }); add('hand' + far, w.O, { dv: dv + 0.02, eps: 0.5, ao: 0.42, selfSeam: 1.4 });  }
  add('jaw', jawSolids(S.jaw), { dv: -0.1, eps: 0.5 });
  if (p.jaw > 2) add('gullet', [cone(V.mix(h.at(8, -5), S.jaw.at(8, -5)), V.mix(h.at(20, -4.4), S.jaw.at(20, -5.4)), 2.4 + p.jaw * 0.05, 1.3 + p.jaw * 0.05, 0)], { R: MAW, cuts: [0.3, 0.52, 0.8], noShadow: true, noSeam: true });
  add('head', skull(h), { facet: h, hard: 0.6, eps: 0.5, selfSeam: 3, mat: (P, n, v) => { const [a, b, r] = h.inv(P); if (a > 24.8 && b > -1.7) return { R: NOSE, v: v + 0.06, cuts: [0.34, 0.6, 0.9] }; return { dv: a > 12.5 && b > 0.4 ? -0.18 : a > 12 && b < -1.2 ? 0.16 : b < -2 && a > 3 ? 0.04 : b > 3 && a > 5 ? 0.03 : -0.08 }; } });
  for (const far of [1, 0]) { const e = ear(S, far); add('ear' + far, e.O, { dv: far ? -0.2 : -0.02, eps: 0.5, ao: 0.3 }); h['ear' + far] = e; }
  const Q = new Pic(W, H, OX, OY).cast(G).shade().broad(1, 1).tidy(2).seams(1.6); const L = Q.bake();
  coat(L, Q, S, tp); face(L, Q, S);
  rim(L, BE.crow[4], { floor: OY, max: 240 });
  for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0;
  settle(L, Q.keep); ink(L); for (const m of p.smear || []) claws(L, Q, m);
  return { F: { img: L, ox: OX, oy: OY }, S, Q };
}
// ---------------------------------------------------------------- the long hair
function coat(L, Q, S, tp) {
  const { che, neck, head: h, pel, p, jaw } = S, J = (i, k) => hash(i, k, 7) - 0.5, wd = p.wind, hk = p.hack || 0, grp = (n) => Q.groups.find((g) => g && g.name === n), tr = grp('trunk'), set = [];
  const lit = (n) => { const l = n[0] * 0.48 - n[1] * 0.62 + n[2] * 0.62; return l > 0.8 ? 1 : l > 0.3 ? 0 : -1; };
  // on the skin of a group, out from c toward d: the lock lies along `flow` as the skin lets it
  const lay = (g, c, d, flow, len, w, R, base, o = {}) => { const { s, n } = skinAt(g, c, d); if (n[2] < (o.back ?? -0.25)) return; const f = V.unit(V.add(V.add(flow, n, -V.dot(flow, n) * 0.8), n, o.lift ?? 0.12)); set.push({ P: s, d: f, len, w, R, b: base + (o.flat ? 0 : lit(n)), o }); };
  const free = (P, d, len, w, R, base, o = {}) => set.push({ P, d: V.unit(d), len, w, R, b: base, o });
  brush(L, Q, S, tp);
  const back = V.mul(neck.F, -1), down = [0, 1, 0], up = che.U, near = che.N, fall = (a) => V.unit(V.add(V.mul(che.F, -a - wd), down, 1));
  // the mantle: from between the ears down the crest, over the withers and the top of the shoulder
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const t = 6 + j * 29 + (i & 1) * 14, c = neck.at(9 - i * 6.4, 0), dr = V.add(V.mul(neck.U, Math.cos(t * rad)), neck.N, Math.sin(t * rad)); if (j === 3 && i > 2) continue; lay(tr, c, dr, V.add(V.mul(back, 1.5 - j * 0.35), down, 0.35 + j * 0.3), 15 + J(i, j) * 4 - j, 7.6 - hk, MANE, 3, { up: 7 - j, lift: (j ? 0.12 : 0.3) + hk * (j ? 0.5 : 1.1) }); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const t = 4 + j * 30 + (i & 1) * 13, c = che.at(-2, 9 - i * 5.4), dr = V.add(V.mul(che.F, -Math.cos(t * rad)), near, Math.sin(t * rad)); if (j === 2 && i > 1) continue; lay(tr, c, dr, V.add(V.add(V.mul(up, -1), che.F, -0.5 - wd * 0.6), down, 0.3), 14 + J(i, j + 9) * 4 + hk * 2, 7.4 - hk, MANE, 3, { up: 4, back: -0.7, lift: (j ? 0.15 : 0.55) + hk * (j ? 0.5 : 1) }); }
  // the beard: off the jaw and the throat, and down the keel
  for (let i = 0; i < 5; i++) { const c = V.mix(jaw.at(11, -8, 1.6), neck.at(4, -8, 3), i / 4); free(V.add(c, [0, -1, 3]), V.add(V.mul(che.F, -0.35 - wd * 0.6 + (i & 1 ? 0.2 : 0)), down), 9 + (i % 3) * 2.4, 5.4, MANE, 4 - (i & 1), { up: 3 }); }
  for (let i = 0; i < 4; i++) lay(tr, che.at(6, 7 - i * 5), V.add(che.F, near, i & 1 ? 0.55 : 0.15), V.add(V.mul(che.F, 0.1 - wd * 0.4), down), 10.5 - i, 5.4, MANE, 3, { up: 1 });
  // the ruff of the cheek, paler, over the root of the mane
  for (const [a, b, l, tilt] of [[3.6, -6.4, 9, 0.95], [1.6, -3.4, 10, 0.6], [0.2, 0.2, 10, 0.25], [0.4, 3.4, 8.5, -0.02]]) free(h.at(a, b, 6.8), V.add(V.mul(h.F, -1), down, tilt), l, 5.4, COAT, a > 3 ? 4 : 5, { up: 6 });
  for (const q of set.sort((a, b) => b.P[1] - a.P[1])) Q.lock(L, q.P, q.d[0], q.d[1], q.len, q.w, q.R, clamp(q.b, 1, q.R.length - 2), { curl: J(Math.round(q.P[0]), Math.round(q.P[1])) * 0.7, ...q.o });
  // the limbs: feathers at the elbow, down the back of the forearm, behind the thigh, at the hock
  const tufts = (T) => { for (const [P, d, l, w, b, o] of T) Q.lock(L, P, d[0], d[1], l, w, COAT, b, { up: 1.5, ...(o || {}) }); }, bk = V.mul(pel.F, -1);
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) { const d = V.unit(V.sub(a.wri, a.elb)), o = V.unit(V.add(V.sub(a.elb, V.mix(a.top, a.wri)), d, 0)), s = far ? 2 : 3; tufts([[V.add(V.add(a.elb, o, 2.6), d, 8), V.add(d, o, 0.55), 7, 4.4, s], [V.add(V.add(a.elb, o, 3.2), d, 3.4), V.add(d, o, 0.7), 8, 4.8, s], [V.add(a.elb, o, 2.4), V.add(d, o, 1), 8, 5, s + (far ? 0 : 1)]]); }
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { const d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.ball, l.hock)), s = far ? 2 : 3, q = (t, o) => V.add(V.mix(l.top, l.knee, t), bk, o); if (!far) tufts([[q(0.8, 5), V.add(d1, bk, 0.5), 8, 6, 2], [q(0.5, 7.4), V.add(d1, bk, 0.5), 9, 6.4, 3], [q(0.18, 7.6), V.add(d1, bk, 0.5), 10, 7, 3]]); tufts([[V.add(l.hock, bk, 1.6), V.add(d2, bk, 0.8), 6, 3.8, s]]); }
  // claws, last of all
  Q.keep ??= new Set(); for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) for (const [a, b] of l.nail) Q.spike(L, [a, V.add(V.mix(a, b), [0, -0.3, 0]), b], 2, far ? CLAWF : CLAW, { base: 2, up: 3, noLine: true });
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) for (const q of a.hand.N) Q.spike(L, q, 2.8, far ? CLAWF : CLAW, { base: 2, up: 3 });
}
function face(L, Q, S) {
  const h = S.head, j = S.jaw, keep = (Q.keep ??= new Set()), px = (X, Y, c) => { const k = Y * W + X; L.d[k] = c; keep.add(k); if (!Q.g[k]) Q.g[k] = -1; };
  const run = (pts, c) => { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.ceil(Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) * 1.5) || 1; for (let t = 0; t <= n; t++) px(...Q.at(V.mix(a, b, t / n)), c); } };
  // the lip: lifted off the teeth, a dark fold turned up at the corner
  run([h.at(9.4, -7.4, 5), h.at(10.4, -6.2, 4.6), h.at(14, -5.6, 4), h.at(18, -4.2, 3.4), h.at(21, -3.2, 2.6), h.at(24.4, -4.2, 2)], INK);
  const tooth = (P, rows) => { const [X, Y] = Q.at(P); rows.forEach((r, y) => r.forEach(([x, i]) => px(X + x, Y + y, CLAW[i]))); };
  for (const [a, b] of [[13, -6.6], [15.2, -6.2], [17.4, -5.4]]) tooth(h.at(a, b, 3.4), [[[0, 3]], [[0, 2]]]);
  tooth(h.at(20.2, -4.4, 3), [[[0, 3], [1, 2]], [[0, 3], [1, 2]], [[0, 3]], [[0, 2]]]);
  tooth(j.at(21.4, -4.2, 2), [[[0, 3]], [[0, 3]], [[0, 3], [1, 2]]].map((r) => r)); tooth(j.at(16, -4.8, 2.6), [[[0, 3]]]); tooth(j.at(18.2, -4.8, 2.6), [[[0, 2]]]);
  // the wrinkles over the nose
  run([h.at(17.4, 1.4, 2.6), h.at(18.6, -1.2, 3.2)], COAT[2]); run([h.at(20.4, 0.8, 2.2), h.at(21.4, -1.4, 2.8)], COAT[2]);
  if (S.p.yaw > 60) { const [X, Y] = Q.at(h.at(11.6, 0.8, -5.2)); px(X, Y, EYE[5]); px(X + 1, Y, EYE[3]); }   // seen from before: the other eye
  // the eye: a slit of amber under a heavy brow
  const [ex, ey] = Q.at(h.at(11.6, 0.8, 5.2)); if (S.p.shut) { for (const [i, q, c] of [[-3, 0, 0], [-2, 1, 0], [-1, 1, 0], [0, 1, 0], [1, 1, 0], [2, 0, 0], [-2, 0, 4], [-1, 0, 5], [0, 0, 5], [1, 0, 4], [-3, -1, 5], [-2, -1, 6], [-1, -1, 6], [0, -1, 5]]) px(ex + i, ey + q, COAT[c]); return; } for (const [i, q, c] of [[-3, 0, COAT[1]], [-2, 0, EYE[2]], [-1, 0, EYE[3]], [0, 0, EYE[5]], [1, 0, EYE[3]], [2, 0, COAT[0]], [-3, -1, COAT[0]], [-2, -1, COAT[0]], [-1, -1, COAT[0]], [0, -1, COAT[0]], [1, -1, COAT[0]], [2, 1, COAT[0]], [3, 1, COAT[1]], [-1, 1, EYE[2]], [0, 1, EYE[3]], [1, 1, COAT[1]], [-2, 1, COAT[1]], [-3, -2, COAT[6]], [-2, -2, COAT[6]], [-1, -2, COAT[6]], [0, -2, COAT[5]], [-4, -2, COAT[5]], [-5, -3, COAT[6]], [-4, -3, COAT[6]], [-3, -3, COAT[6]], [-2, -3, COAT[5]]]) px(ex + i, ey + q, c);
}

// ---------------------------------------------------------------- how he moves
const I = IDLE, P = (o, b = I) => ({ ...b, ...o });
const SPR = { K: { w: [0.05, 0.2], r: [0.09, 0.4], q: [0.055, 0.22], s: [0.05, 0.2] },
  hang: (n, o, v) => { const dr = n.tl[0] - o.tl[0], up = n.b[1] - o.b[1], dc = n.cp - o.cp + (n.nk - o.nk) * -0.3; return { w: [clamp2(v * 0.17, -0.9, 1), dc * 0.012], r: [n.tl[0] + clamp2(Math.abs(v) * 7, 0, 26) - n.pp * 0.1], q: [n.tl[1] + clamp2(v * 5, -8, 26), dr * 0.5 + clamp2(up, -1.2, 1.2) * 1.2], s: [n.tl[2] + clamp2(v * 6, -8, 30), dr * 0.8 + clamp2(up, -1.2, 1.2) * 1.6] }; },
  put: (p, s) => ({ ...p, wind: (p.wind || 0) + s.w, tl: [s.r, clamp2(s.q, -90, 80), clamp2(s.s, -110, 90)] }) };
const SPEED = 0.417, RUN = 2.6;
// the prowl: upright on his toes, a slow long step, the shoulders rolling against the hips
function prowl(n = 14, d = 8) {
  const st = SPEED * d, K = []; for (let j = 0; j < n; j++) {
    const a = (j / n) * 2 * Math.PI, foot = (ph, x0) => { const q = ((j / n + ph) % 1) * n; if (q < 8) return [x0 + (3.5 - q) * st, 0, q < 1 ? 48 : 52 + q * 3.4, 0]; const t = (q - 7) / 7, u = t * t * (3 - 2 * t); return [x0 + mix(-3.5, 3.5, u) * st, Math.sin(Math.min(1, t) * Math.PI) * 7, mix(84, 48, t), mix(34, -8, t)]; };
    const s = Math.cos(a), lo = Math.cos(2 * a);
    K.push([d, P({ b: [-13 + Math.sin(2 * a) * 0.8, 37 - lo * 1.3], yaw: 25 + s * 5, cy: 5 - s * 10, pp: 9, cp: 30 + Math.sin(2 * a) * 2.4, nk: 12 - Math.sin(2 * a - 0.8) * 3, hd: 15 + Math.sin(2 * a - 0.8) * 2, jaw: 11, ear: 0.2, br: 0.4 + lo * 0.4,
      fN: foot(0, -1), fF: foot(0.5, 3), aN: [14 - s * 11, -30 - s * 1.5, 6], aF: [17 + s * 11, -26 + s * 3, -3], hN: [58 - s * 26, 0.9, 0.45], hF: [38 + s * 24, 0.9, 0.42], tl: [-24, -30 + s * 7, -30 - Math.sin(a) * 14] }), st]);
  } return K;
}
// the hunt, down on his hands: hinds under him, the long back opens, the hands reach and pull the ground by
function gallop(n = 8, d = 3) {
  const st = RUN * d, K = [], leg = (j, k, x0, held, back, fore, up) => { const q = (j - k + n) % n; if (q < held) return [x0 - q * st, 0, 0, q]; const t = (q - held + 1) / (n - held + 1), u = t * t * (3 - 2 * t), e = x0 - (held - 1) * st; return [mix(e - back, x0 + fore, u), Math.sin(t * Math.PI) * up, 0, held + t]; };
  const Y = [30, 29.5, 31, 33, 33, 32, 31.5, 31.5], CP = [70, 66, 66, 72, 80, 86, 86, 78], PP = [44, 50, 60, 70, 72, 66, 54, 42], NK = [14, 18, 16, 8, 2, 0, 4, 10];
  for (let j = 0; j < n; j++) { const hN = leg(j, 0, -19, 3, 8, 2, 13), hF = leg(j, 1, -13, 3, 8, 2, 14), aN = leg(j, 4, 15, 3, 9, 4, 12), aF = leg(j, 5, 20, 3, 9, 4, 13), sl = (h) => (h[3] < 1 ? 46 : h[3] < 2 ? 62 : h[3] < 3 ? 82 : mix(112, 40, h[3] - 3)), hs = (h) => (h[3] < 1 ? [4, 1.2, 0.1] : h[3] < 2 ? [8, 1.1, 0.12] : h[3] < 3 ? [46, 0.9, 0.2] : [mix(100, -8, h[3] - 3), 0.7, mix(0.8, 0.2, h[3] - 3)]);
    K.push([d, P({ b: [-31, Y[j]], yaw: 20, cy: 2, pp: PP[j], cp: CP[j], nk: NK[j], hd: 15, jaw: 17, ear: 0.8, br: j > 1 && j < 5 ? 1.4 : 0.2, fN: [hN[0], hN[1], sl(hN), hN[3] >= 3 ? 40 : 0], fF: [hF[0], hF[1], sl(hF), hF[3] >= 3 ? 40 : 0], gN: [aN[0], aN[1]], gF: [aF[0], aF[1]], hN: hs(aN), hF: hs(aF), tl: [-15, -6, 4] }), st]); }
  return K;
}
const CR = P({ b: [-19, 26], yaw: 24, cy: 4, pp: 30, cp: 56, nk: 0, hd: 8, jaw: 16, ear: 0.7, br: 0.8, fN: [-24, 0, 44], fF: [2, 0, 40], gN: [10, 0], gF: [20, 0], hN: [8, 1.3, 0.14], hF: [6, 1.3, 0.14], tl: [-8, -30, -50] });
const DOWN = P({ b: [-19, 23], yaw: 24, cy: 4, pp: 40, cp: 70, nk: -8, hd: 16, jaw: 8, ear: 0.5, br: 0.2, fN: [-25, 0, 40], fF: [0, 0, 36], gN: [15, 0], gF: [25, 0], hN: [4, 1.4, 0.1], hF: [4, 1.4, 0.1], tl: [-30, -20, -30] });
const TALL = P({ b: [-10, 44], yaw: 24, cy: 8, pp: -2, cp: 4, nk: 34, ny: -8, hd: 34, jaw: 34, ear: 0.8, br: 1.6, fN: [-20, 0, 74], fF: [10, 0, 72], aN: [1, 34, 7, -0.6, 0.3], aF: [14, 33, -6, 0.4, 0.4], hN: [-66, 1.8, 0.5, 20, 0, 1.12], hF: [-48, 1.8, 0.5, 0, 0, 1.05], tl: [-40, -24, -40] });
const SLAMD = P({ b: [-10, 27], yaw: 20, cy: 0, pp: 44, cp: 74, nk: -16, hd: 26, jaw: 26, ear: 1, br: 0, fN: [-24, 0, 62], fF: [4, 0, 44], gN: [36, 0], gF: [42, 0], hN: [6, 1.7, 0.12, 0, 0, 1.12], hF: [6, 1.7, 0.12, 0, 0, 1.05], tl: [-2, -10, -20], wind: 0 });
const GUARD = P({ b: [-27, 29], yaw: 27, cy: 6, pp: 44, cp: 62, nk: -17, ny: -10, hd: 6, hy: -8, jaw: 9, ear: 1, br: 0.6, fN: [-34, 0, 52], fF: [-14, 0, 46], gN: [6, 0], gF: [17, 0], hN: [6, 1.4, 0.12], hF: [6, 1.4, 0.12], tl: [6, -20, -30], hack: 1 });
const LIE = P({ shut: 1, b: [-29, 10.4], yaw: 16, cy: 2, pp: 88, cp: 88, nk: 74, ny: -4, hd: 4, hy: -6, hr: 6, jaw: 6, ear: 0.9, br: -0.6, fN: [-50, 0, 12], fF: [-38, 0, 16], aN: [17, -30, 6, -0.3, -0.55, 0.9], gN: [18, -1, 12], gF: [2, -1], hN: [6, 1, 0.2], hF: [2, 1, 0.3], tw: 0.46, tl: [6, 0, 0] });
const CLIPS = {
  idle: { loop: 1, keys: () => [[9, P({})], [8, P({ b: [-12, 39.2], br: 0.9, cp: 23, nk: 19, aN: [17, -30.6, 6], tl: [-20, -36, -42] })], [9, P({ b: [-11.6, 39.6], br: 1.4, cp: 21.6, nk: 21, hd: 15, jaw: 10, aN: [16, -31.4, 6], aF: [26, -19, -3], hF: [20, 1.1, 0.26], tl: [-17, -34, -30] })], [9, P({ b: [-11.8, 39.4], br: 1.2, cp: 22, nk: 20, jaw: 9, ear: 0.55, aN: [16, -31, 6], hF: [18, 1.15, 0.24], tl: [-18, -26, -14] })], [8, P({ b: [-12.2, 38.8], br: 0.6, cp: 23.4, nk: 18, jaw: 11, ear: 0.1, tl: [-22, -24, -16] })], [9, P({ b: [-12.4, 38.2], br: 0.1, cp: 24.8, nk: 16, jaw: 14, hN: [47, 1, 0.46], tl: [-25, -28, -30] })]] },
  move: { loop: 1, speed: SPEED, keys: () => prowl() },
  run: { loop: 1, speed: RUN, keys: () => gallop() },
  attack: { keys: () => { const R2 = P({ b: [-16.5, 32], cp: 11, aN: [-29, 9, 5, -0.6, 0.7], hN: [-116, 1.8, 0.4, 45, 0, 1.18], jaw: 37, tl: [-30, -26, -50], wind: 0 }, RAKE);
    return [[4, P({ aN: [-15, -25, 9, -0.9, 0.1], hN: [84, 1.3, 0.5] }, mix2(I, RAKE, 0.45))], [4, P({ b: [-14.4, 33.8], wind: 0 }, RAKE)], [8, P({ wind: 0 }, RAKE)], [6, R2],
      [3, P({ b: [-9, 37], yaw: 24, cy: -4, pp: 8, cp: 20, nk: 14, hd: 20, jaw: 38, ear: 1, br: 0.4, fN: [-21, 0, 70], fF: [17, 0, 50], aN: [21, 26, 4, -0.2, 0.9], aF: [14, -28, -4], hN: [-22, 1.7, 0.36, 10, 0, 1.18], hF: [40, 1, 0.4], tl: [-10, -20, -20] }), 0, { sm: [['aN', 0.3]] }],
      [4, P({ b: [-6, 34], yaw: 20, cy: -16, pp: 16, cp: 30, nk: 14, hd: 20, jaw: 28, ear: 1, br: 0, fN: [-21, 0, 78], fF: [17, 0, 46], aN: [32, -18, 3, -0.2, 0.9], aF: [6, -30, -6], hN: [40, 1.6, 0.36, 0, 0, 1.18], hF: [60, 0.9, 0.5], tl: [-14, -10, -10] }), 0, { sm: [['aN', 0, 8]] }],
      [4, P({ b: [-4, 31.5], yaw: 17, cy: -24, pp: 22, cp: 42, nk: 8, hd: 19, jaw: 16, ear: 0.9, br: 0, fN: [-21, 0, 78], fF: [17, 0, 44], aN: [24, -31, 0, -0.4, 0.9], aF: [3, -29, -6], hN: [86, 1.2, 0.4, 0, 0, 1.14], hF: [64, 0.9, 0.5], tl: [-20, -14, -20] }), 0, { sm: [['aN', 0, 4]] }],
      [6, P({ b: [-4, 31], yaw: 18, cy: -22, pp: 20, cp: 44, nk: 2, hd: 17, jaw: 12, ear: 0.8, fN: [-21, 0, 74], fF: [17, 0, 46], aN: [8, -36, 2, -0.6, 0.7], aF: [4, -28, -5], hN: [84, 1, 0.45, 0, 0, 1.08], hF: [56, 0.9, 0.5], tl: [-24, -20, -30] })],
      [6, P({ b: [-8, 34], yaw: 22, cy: -8, pp: 13, cp: 34, nk: 10, fN: [-20, 0, 66], fF: [16, 0, 50], aN: [11, -33, 4], aF: [16, -24, -4], hN: [64, 1, 0.42], hF: [34, 1, 0.4] })], [6, mix2(P({ b: [-9, 36], cy: 0, cp: 28, fF: [15, 0, 52] }), I, 0.6)]]; }, hit: { 4: [8, -98, 40, 44], 5: [6, -66, 54, 60], 6: [6, -46, 44, 43] } },
  bite: { keys: () => { const D = P({ b: [-22, 31], yaw: 27, cy: 8, pp: 22, cp: 50, nk: 12, ny: -8, hd: 6, hy: -6, jaw: 36, ear: 1, br: 1.4, fN: [-25, 0, 46], fF: [9, 0, 50], aN: [-7, -28, 7, -0.9, 0.2], aF: [4, -30, -5, -0.9, 0.2], hN: [104, 1.2, 0.7], hF: [90, 1.1, 0.7], tl: [2, -26, -40] });
    return [[6, mix2(I, D, 0.5)], [6, P({ jaw: 30, b: [-21, 31.6] }, D)], [8, D],
      [3, P({ b: [-7, 29.4], yaw: 18, cy: 0, pp: 44, cp: 74, nk: 3, hd: 6, hy: -2, jaw: 44, ear: 1, br: 0, fN: [-24, 0, 84], fF: [15, 0, 42], aN: [-12, -26, 6, -0.9, 0.2], aF: [6, -28, -6], hN: [110, 1, 0.6], hF: [80, 1, 0.5], tl: [-8, 0, 0] })],
      [3, P({ b: [-4, 28.6], yaw: 16, cy: 0, pp: 47, cp: 78, nk: 4, hd: 10, hy: 0, jaw: 3, ear: 1, br: 0, fN: [-24, 0, 90], fF: [15, 0, 40], aN: [-10, -26, 6, -0.9, 0.2], aF: [8, -28, -6], hN: [108, 1, 0.6], hF: [76, 1, 0.5], tl: [-12, 6, 10] })],
      [4, P({ b: [-5, 28.6], yaw: 16, cy: 0, pp: 47, cp: 79, nk: 2, ny: 6, hd: 17, hy: 6, hr: 12, jaw: 2, ear: 1, br: 0, fN: [-24, 0, 88], fF: [15, 0, 40], aN: [-6, -27, 6, -0.9, 0.2], aF: [8, -28, -6], hN: [100, 1, 0.6], hF: [76, 1, 0.5], tl: [-20, 2, 10] })],
      [5, P({ b: [-7, 29.4], yaw: 19, cy: 1, pp: 38, cp: 66, nk: 6, hd: 14, jaw: 5, ear: 0.7, fN: [-23, 0, 76], fF: [15, 0, 44], aN: [2, -29, 6], aF: [12, -28, -5], hN: [84, 1, 0.5], hF: [62, 1, 0.45], tl: [-26, -10, -10] })],
      [6, P({ b: [-7, 33], pp: 22, cp: 46, nk: 10, jaw: 8, fN: [-20, 0, 68], fF: [16, 0, 48], aN: [10, -30, 6], aF: [20, -24, -4], hN: [62, 1, 0.45], hF: [40, 1, 0.4] })], [7, mix2(P({ b: [-9, 36], cp: 32, fF: [15, 0, 52] }), I, 0.6)]]; }, hit: { 3: [14, -52, 48, 34], 4: [14, -50, 50, 34], 5: [14, -48, 50, 35] } },
  howl: { keys: () => { const H = P({ b: [-12, 40], yaw: 30, cy: 4, pp: -4, cp: 4, nk: 54, ny: -4, hd: -52, hy: 0, jaw: 24, ear: 1, br: 1.6, aN: [-2, -36, 8, -0.8, 0.3], aF: [14, -33, -5], hN: [66, 1.5, 0.3], hF: [54, 1.5, 0.3], tl: [-52, -6, 20] });
    return [[6, P({ b: [-13, 36], cp: 36, nk: 0, hd: 26, jaw: 4, br: 0.8, ear: 0.5, aN: [12, -31, 6] })], [6, P({ b: [-13, 35], cp: 40, nk: -8, hd: 34, jaw: 3, br: 1.4, ear: 0.6, aN: [8, -32, 6], tl: [-30, -36, -40] })], [6, P({ b: [-12, 38], cp: 18, nk: 30, hd: -14, jaw: 14 }, H)], [10, P({ jaw: 28, nk: 56, hd: -56 }, H)], [10, P({ jaw: 25, br: 1.1, nk: 55, hd: -53, hr: 3 }, H)], [10, P({ jaw: 29, br: 0.8, nk: 57, hd: -56, hN: [62, 1.7, 0.24] }, H)], [10, P({ jaw: 22, br: 0.3, nk: 50, hd: -44, cp: 8 }, H)], [10, P({ b: [-12, 39], cp: 18, nk: 30, hd: -4, jaw: 12, ear: 0.4, aN: [8, -32, 6] })]]; }, ev: { 3: 'howl' } },
  crouch: { keys: () => [[5, mix2(I, CR, 0.55)], [5, P({ b: [-19, 27] }, CR)], [6, CR]] },
  lurk: { loop: 1, keys: () => [[8, CR], [8, P({ b: [-20, 25.4], br: 1.3, jaw: 13, nk: 1, tl: [-4, -36, -66] }, CR)], [8, P({ b: [-20.4, 25], br: 1, jaw: 12, nk: 2, ear: 1, tl: [-2, -24, -20] }, CR)], [8, P({ b: [-19.4, 25.6], br: 0.4, jaw: 15, nk: 0, tl: [-6, -20, -18] }, CR)]] },
  air: { loop: 1, spring: { from: 2.6 }, keys: () => [[6, P({ b: [-22, 40], yaw: 20, cy: 2, pp: 34, cp: 46, nk: 16, hd: 6, jaw: 30, ear: 1, br: 1, fN: [-46, 8, 92, 30], fF: [-34, 14, 92, 30], aN: [14, -22, 7, -0.7, 0.6], aF: [24, 18, -4], hN: [22, 1.7, 0.4, 0, 0, 1.12], hF: [-34, 1.6, 0.4], tl: [-30, -4, 0] }), 15], [6, P({ b: [-27, 40], yaw: 20, cy: 0, pp: 44, cp: 58, nk: 8, hd: 8, jaw: 36, ear: 1, br: 0.8, fN: [-44, 15, 90, 34], fF: [-32, 19, 88, 34], aN: [25, -21, 6, -0.6, 0.8], aF: [32, 8, -4], hN: [12, 1.8, 0.36, 0, 0, 1.12], hF: [-12, 1.7, 0.36], tl: [-24, -4, 0] }), 15], [6, P({ b: [-29, 38], yaw: 20, cy: -2, pp: 48, cp: 66, nk: 4, hd: 10, jaw: 38, ear: 1, br: 0.6, fN: [-34, 13, 78, 24], fF: [-20, 16, 74, 20], aN: [31, -21, 5, -0.5, 0.9], aF: [36, -3, -4], hN: [12, 1.8, 0.32, 0, 0, 1.12], hF: [10, 1.7, 0.32], tl: [-14, 0, 6] }), 15], [6, P({ b: [-28, 34], yaw: 20, cy: -2, pp: 46, cp: 66, nk: 4, hd: 12, jaw: 34, ear: 1, br: 0.4, fN: [-22, 6, 58, 6], fF: [-6, 8, 54, 4], aN: [31, -24, 5, -0.5, 0.8], aF: [35, -13, -4], hN: [26, 1.8, 0.3, 0, 0, 1.12], hF: [28, 1.7, 0.3], tl: [-6, 4, 14] }), 15]], hit: { 0: [-3, -66, 46, 52], 1: [-3, -66, 54, 52], 2: [-3, -60, 54, 50], 3: [-3, -56, 52, 50] } },
  pland: { spring: { from: 2 }, keys: () => [[4, P({ b: [-18, 21], cp: 78, nk: -14, hd: 26 }, DOWN)], [5, DOWN], [4, P({ b: [-17, 26], pp: 30, cp: 56, nk: 0, gN: undefined, gF: undefined, aN: [12, -30, 6], aF: [22, -28, -4], hN: [60, 1, 0.4], hF: [44, 1, 0.4], fN: [-23, 0, 48], fF: [4, 0, 42] }, DOWN)], [5, mix2(P({ b: [-14, 33], pp: 14, cp: 38, fN: [-21, 0, 56], fF: [9, 0, 48] }), I, 0.4)]] },
  jump: { keys: () => [[6, P({ b: [-17, 27], pp: 24, cp: 46, nk: 4, fN: [-22, 0, 42], fF: [6, 0, 40], aN: [-8, -28, 7, -0.9, 0.3], aF: [2, -30, -5, -0.9, 0.3], hN: [100, 1, 0.5], hF: [90, 1, 0.5], ear: 0.6 })], [6, P({ b: [-15, 42], pp: 10, cp: 26, nk: 20, fN: [-30, 7, 96, 34], fF: [-14, 12, 90, 34], aN: [12, -22, 7, -0.7, 0.6], aF: [22, 8, -4], hN: [22, 1.4, 0.4], hF: [-16, 1.4, 0.4], ear: 0.8, tl: [-44, 0, 10] })], [6, P({ b: [-15, 36], pp: 16, cp: 34, nk: 10, fN: [-20, 9, 58, 14], fF: [2, 11, 56, 10], aN: [17, -22, 8, -0.6, 0.8], aF: [28, 0, -4], hN: [14, 1.5, 0.35], hF: [0, 1.5, 0.35], ear: 0.6, tl: [-4, -10, 10] })]] },
  land: { keys: () => [[4, P({ b: [-16, 27], pp: 22, cp: 44, nk: 0, hd: 18, fN: [-21, 0, 44], fF: [8, 0, 42], aN: [14, -29, 8], aF: [25, -26, -4], hN: [40, 1.3, 0.3], hF: [36, 1.3, 0.3] })], [6, P({ b: [-14, 33], pp: 13, cp: 34, nk: 9, fN: [-20, 0, 52], fF: [12, 0, 48], aN: [15, -30, 7] })]] },
  dash: { spring: { from: 4 }, keys: () => [[4, P({ b: [-42, 29], yaw: 16, cy: 0, pp: 62, cp: 78, nk: 10, hd: 8, jaw: 28, ear: 1, br: 1, fN: [-62, 0, 104, 30], fF: [-54, 0, 98, 24], aN: [27, -20, 5, -0.6, 0.8], aF: [34, -6, -5], hN: [6, 1.6, 0.3, 0, 0, 1.12], hF: [2, 1.5, 0.3], tl: [-26, 0, 0] }), 22], [6, P({ b: [-48, 31], yaw: 16, cy: 0, pp: 70, cp: 86, nk: 14, hd: 6, jaw: 34, ear: 1, br: 1.4, fN: [-76, 9, 112, 40], fF: [-68, 13, 108, 40], aN: [34, -18, 5, -0.4, 0.9], aF: [37, -5, -5], hN: [6, 1.7, 0.26, 0, 0, 1.12], hF: [4, 1.6, 0.26], tl: [-24, 2, 2] }), 28], [6, P({ b: [-47, 31], yaw: 17, cy: 0, pp: 64, cp: 84, nk: 12, hd: 8, jaw: 36, ear: 1, br: 0.8, fN: [-64, 12, 92, 34], fF: [-52, 15, 88, 34], aN: [33, -22, 5, -0.5, 0.8], aF: [36, -14, -5], hN: [20, 1.7, 0.26, 0, 0, 1.12], hF: [22, 1.6, 0.26], tl: [-18, 4, 6] }), 21], [8, P({ b: [-40, 28], yaw: 18, cy: 1, pp: 50, cp: 78, nk: 4, hd: 12, jaw: 26, ear: 1, br: 0.2, fN: [-44, 5, 62, 10], fF: [-30, 7, 60, 10], gN: [4, 0], gF: [14, 0], hN: [8, 1.5, 0.16], hF: [8, 1.5, 0.16], tl: [-10, 4, 10] }), 17]] },
  upclaw: { keys: () => { const U = P({ b: [-13, 25], yaw: 28, cy: 12, pp: 16, cp: 22, nk: 52, ny: -8, hd: -34, hy: -4, jaw: 22, ear: 0.8, br: 1.2, fN: [-20, 0, 42], fF: [9, 0, 40], aN: [-20, -19, 7, -0.8, 0.1], aF: [20, -20, -3], hN: [110, 1.6, 0.6, 0, 0, 1.12], hF: [20, 1.2, 0.35], tl: [-20, -30, -40] });
    return [[6, mix2(I, U, 0.6)], [6, U], [3, P({ b: [-14, 38], yaw: 22, cy: -4, pp: 4, cp: 10, nk: 58, hd: -40, jaw: 34, ear: 1, br: 1, fN: [-20, 0, 78], fF: [4, 2, 78], aN: [33, 2, 5, -0.2, 0.9], aF: [2, -34, -4], hN: [-64, 1.6, 0.3, 0, 0, 1.18], hF: [84, 1, 0.5], tl: [-50, 0, 0] }), 0, { sm: [['aN', 0.5, -5]] }],
      [4, P({ b: [-12, 44], yaw: 20, cy: -10, pp: -2, cp: 2, nk: 60, hd: -44, jaw: 38, ear: 1, br: 1, fN: [-22, 5, 98, 36], fF: [-8, 10, 92, 36], aN: [9, 34, 4, 0.2, 0.9], aF: [-4, -35, -5], hN: [-80, 1.8, 0.24, 0, 0, 1.18], hF: [96, 1, 0.5], tl: [-60, 10, 10] }), 0, { sm: [['aN', 0, -9]] }],
      [4, P({ b: [-13, 44], yaw: 22, cy: -12, pp: -2, cp: 0, nk: 52, hd: -34, jaw: 30, ear: 1, br: 0.8, fN: [-26, 7, 96, 36], fF: [-10, 12, 90, 36], aN: [-4, 35, 4, 0.3, 0.9], aF: [2, -34, -5], hN: [-104, 1.6, 0.3, 0, 0, 1.14], hF: [90, 1, 0.5], tl: [-6, 6, 8] }), 0 ],
      [5, P({ b: [-14, 43], cp: 8, pp: 2, nk: 38, hd: -16, jaw: 22, ear: 0.9, br: 0.6, fN: [-24, 9, 84, 28], fF: [-6, 13, 78, 26], aN: [25, -8, 8, -0.4, 0.9], aF: [14, -28, -5], hN: [-8, 1.6, 0.34, 0, 0, 1.12], hF: [60, 1.2, 0.4], tl: [24, -4, 0] })],
      [5, P({ b: [-14, 39], cp: 20, pp: 8, nk: 22, hd: 0, jaw: 14, fN: [-20, 9, 64, 16], fF: [2, 12, 60, 14], aN: [22, -20, 8, -0.5, 0.9], aF: [25, -12, -4], hN: [14, 1.5, 0.36], tl: [40, -8, -6] })],
      [6, P({ b: [-14.6, 36], cp: 28, pp: 12, nk: 12, hd: 10, jaw: 12, ear: 0.6, fN: [-21, 5, 52, 4], fF: [7, 7, 50, 4], aN: [18, -23, 8, -0.6, 0.8], aF: [27, -14, -4], hN: [30, 1.4, 0.36], hF: [14, 1.3, 0.36], tl: [36, -20, -10] })]]; }, hit: { 2: [-6, -92, 46, 62], 3: [-8, -112, 38, 72] } },
  hurt: { keys: () => [[3, P({ b: [-15, 38], cp: 6, pp: 0, nk: 40, hd: -14, hr: 8, jaw: 32, ear: 1, br: 1, aN: [24, -20, 8, -0.4, 0.9], aF: [32, -8, -5], hN: [6, 1.6, 0.3], hF: [-10, 1.5, 0.3], tl: [-6, -10, -10] }), -4], [4, P({ b: [-18, 34], cp: 16, pp: 8, nk: 24, hd: 4, hr: 5, jaw: 24, ear: 1, br: 0, fN: [-22, 0, 52], fF: [9, 0, 50], aN: [22, -26, 8], aF: [29, -16, -5], hN: [34, 1.4, 0.36], tl: [-14, -20, -20] }), -3], [4, P({ b: [-16, 34], cp: 34, pp: 10, nk: 0, hd: 22, jaw: 12, ear: 0.9, br: 0, fN: [-21, 0, 54], fF: [11, 0, 50], aN: [18, -30, 7] })], [5, mix2(P({ b: [-14, 36], cp: 30, nk: 8 }), I, 0.5)]] },
  death: { hold: 1, keys: () => [[4, P({ b: [-15, 38], cp: 4, pp: 0, nk: 48, hd: -22, hr: 8, jaw: 36, ear: 1, br: 1, aN: [22, -18, 9, -0.4, 0.9], aF: [31, -6, -6], hN: [0, 1.7, 0.3], hF: [-14, 1.6, 0.3], tl: [-4, -10, -10] }), -3], [5, P({ b: [-19, 36], cp: 0, pp: -6, nk: 44, hd: -10, hr: 12, jaw: 30, ear: 1, br: 0.4, fN: [-26, 0, 54], fF: [8, 0, 50], aN: [12, -30, 9], aF: [22, -24, -6], hN: [40, 1.3, 0.4], hF: [30, 1.3, 0.4], tl: [-30, -20, -20] }), -2], [5, P({ b: [-17, 31], cp: 18, pp: 6, nk: 14, hd: 20, hr: 10, jaw: 20, ear: 0.9, br: 0, fN: [-26, 0, 46], fF: [7, 0, 40], aN: [10, -33, 8], aF: [18, -31, -6], hN: [74, 1, 0.5], hF: [70, 1, 0.5], tl: [-36, -24, -30] })],
    [5, P({ b: [-18, 22], cp: 36, pp: 14, nk: -4, hd: 34, hr: 8, jaw: 14, ear: 0.8, br: 0, fN: [-28, 0, 24], fF: [0, 0, 26], aN: [16, -34, 8], aF: [22, -33, -6], hN: [80, 1, 0.5], hF: [76, 1, 0.5], tl: [-26, -10, -20] })], [5, P({ b: [-20, 16], cp: 62, pp: 40, nk: -14, hd: 34, hr: 8, jaw: 10, ear: 0.9, br: 0, fN: [-38, 0, 14], fF: [-14, 0, 16], gN: [10, 0], gF: [24, 0], hN: [10, 1.2, 0.2], hF: [8, 1.2, 0.2], tl: [4, -20, -30] })], [5, P({ b: [-25, 13.4], pp: 70, cp: 80, nk: 20, hd: 18, hr: 8, jaw: 14, fN: [-46, 0, 12], fF: [-30, 0, 14], gN: [16, 0, 6], gF: [22, 0], tw: 0.7, tl: [-10, -4, -6] }, LIE)], [5, P({ b: [-29, 9.6], cp: 90, nk: 62, jaw: 12, hd: 9, tw: 0.5 }, LIE)], [6, P({ b: [-29, 11.2], cp: 86, nk: 78, hd: 1, jaw: 8 }, LIE)], [30, LIE]] },
  // new: up to his whole height, both hands over him; and both down
  slam: { keys: () => [[5, P({ b: [-14, 33], cp: 34, nk: 2, hd: 20, aN: [6, -32, 7], aF: [16, -30, -4], hN: [70, 1.2, 0.5], hF: [60, 1.2, 0.5], ear: 0.6 })], [6, P({ b: [-11, 40], cp: 14, nk: 24, hd: 18, jaw: 22, ear: 0.7, br: 1, fN: [-20, 0, 66], fF: [11, 0, 62], aN: [-20, 14, 9, -0.8, 0.4], aF: [27, 20, -6, 0.3, 0.9], hN: [-104, 1.5, 0.5, 20, 0, 1.1], hF: [-52, 1.5, 0.5], tl: [-34, -20, -30] })], [9, TALL], [9, P({ b: [-10.6, 44.6], cp: 1, nk: 36, jaw: 37, br: 2, aN: [-2, 34.6, 8, -0.6, 0.3], aF: [12, 34, -7, 0.4, 0.4], hN: [-72, 1.9, 0.42, 20, 0, 1.12], tl: [-44, -18, -20] }, TALL)], [9, P({ b: [-11, 44], cp: -2, nk: 37, hd: 36, jaw: 40, br: 1.8, aN: [-5, 34, 8, -0.6, 0.3], aF: [9, 34.6, -7, 0.4, 0.4], hN: [-78, 1.9, 0.38, 20, 0, 1.12], hF: [-58, 1.9, 0.42, 0, 0, 1.05], tl: [-40, -26, -46] }, TALL)],
    [3, P({ b: [-9, 39], yaw: 20, cy: 0, pp: 18, cp: 32, nk: 6, hd: 26, jaw: 42, ear: 1, br: 0.6, fN: [-22, 0, 78], fF: [6, 0, 60], aN: [24, 29, 5, 0.2, 1], aF: [30, 24, -6, 0.2, 1], hN: [-14, 1.7, 0.3, 0, 0, 1.12], hF: [-6, 1.7, 0.3, 0, 0, 1.05], tl: [-10, 0, 0] }), 0, { sm: [['aN', 0.15, 6, undefined, 3, [11, 8]]] }], [4, P({ jaw: 38, b: [-9, 26], cp: 78, nk: -18, hd: 30 }, SLAMD), 0, { sm: [['aN', 0, 17, undefined, 3, [4, -4]]] }], [5, SLAMD],
    [10, P({ b: [-11, 27.4], cp: 72, nk: -14, hd: 28, jaw: 18, br: 1, tl: [-20, -10, -10] }, SLAMD)], [11, P({ b: [-11.6, 28], cp: 70, nk: -12, hd: 26, jaw: 13, br: 1.8, ear: 0.8, tl: [-24, -14, -20] }, SLAMD)], [10, P({ b: [-11.2, 27.2], cp: 73, nk: -15, hd: 29, jaw: 17, br: 0.6, ear: 0.7, tl: [-22, -20, -30] }, SLAMD)], [9, P({ b: [-11, 27.6], cp: 71, nk: -10, hd: 22, jaw: 12, br: 1.2, ear: 0.5, tl: [-20, -24, -34] }, SLAMD)],
    [6, P({ b: [-12, 30], pp: 26, cp: 52, nk: 2, hd: 18, jaw: 10, fN: [-21, 0, 56], fF: [8, 0, 48], aN: [16, -31, 6], aF: [27, -28, -4], hN: [58, 1.1, 0.4], hF: [48, 1.1, 0.4], tl: [-20, -28, -36] })], [6, mix2(P({ b: [-12, 35], cp: 36, fF: [12, 0, 52] }), I, 0.5)]], hit: { 5: [6, -108, 48, 50], 6: [6, -58, 60, 58] }, ev: { 6: 'slam' } },
  guardin: { keys: () => [[4, mix2(I, GUARD, 0.5)], [4, P({ b: [-26, 30], hack: 0.7 }, GUARD)]] },
  guard: { loop: 1, keys: () => [[7, GUARD], [7, P({ b: [-27.4, 28.4], br: 1.2, cp: 63, nk: -16, jaw: 11, tl: [8, -26, -44] }, GUARD)], [7, P({ b: [-27.6, 28.2], br: 1.5, cp: 63.4, nk: -15, jaw: 12, hack: 0.9, tl: [9, -18, -14] }, GUARD)], [7, P({ b: [-27.2, 28.8], br: 0.9, nk: -17, jaw: 10, tl: [6, -14, -12] }, GUARD)]] },
  guardhit: { keys: () => [[4, P({ b: [-30, 26.6], cp: 66, pp: 48, nk: -22, hd: 14, jaw: 4, hr: 6, wind: -0.5 }, GUARD), -2], [5, P({ b: [-28.4, 28], cp: 63, nk: -18, hd: 8, jaw: 8, hr: 2 }, GUARD)]] },
  guardout: { keys: () => [[5, mix2(GUARD, I, 0.35)], [5, mix2(GUARD, I, 0.8)]] },
  // the turn on the spot, seen past his breast: the coat comes after
  turn: { spring: { from: -1.6, start: { w: -0.9, s: 40 } }, keys: () => [[4, P({ sh: 8, b: [-6, 37], yaw: 74, cy: 14, cp: 20, ny: 0, hy: -10, fN: [-9, 0, 62], fF: [6, 0, 58], aN: [2, -31, 8], aF: [8, -30, -6], hN: [70, 1, 0.5], hF: [66, 1, 0.5], tl: [-24, -10, 10] })], [4, P({ b: [-9, 38], yaw: 48, cy: 10, cp: 22, ny: -2, hy: -8, fN: [-15, 0, 60], fF: [11, 0, 56], aN: [10, -31, 7], aF: [18, -25, -4], hN: [58, 1, 0.45], hF: [40, 1, 0.4], tl: [-22, -20, -14] })]] },
};
// two poses mixed; a hand on the ground in only one of them goes there through the air
function free(p) { if (!p.gN && !p.gF) return p; const S = solve(p), o = { ...p }; for (const [g, h] of [['gN', 'aN'], ['gF', 'aF']]) if (p[g]) { const d = V.sub(S[h].wri, S[h].top); o[h] = [d[0], -d[1], d[2], -0.7, 0.6]; delete o[g]; } return o; }
function mix2(a, b, t) { if (t <= 0) return a; if (t >= 1) return b; if (!!a.gN !== !!b.gN || !!a.gF !== !!b.gF) { a = free(a); b = free(b); } const o = pose(a, b, t); for (const h of ['aN', 'aF']) if (o[h] && o[h].some((v) => v === undefined)) o[h] = (a[h].length >= b[h].length ? a[h] : b[h]).map((v, i) => mix(a[h][i] ?? [0, 0, 0, -0.8, 0.5][i], b[h][i] ?? [0, 0, 0, -0.8, 0.5][i], t)); return o; }
// what can be struck of him, from the pose: the trunk and the head, down to the floor he stands on
export function bodyOf(S, p) {
  const c = S.che.at(0, 0), q = S.pel.at(0, 0), m = S.head.at(24, 0), e = S.head.at(4, 7), x0 = Math.min(q[0] - 8, c[0] - 12), x1 = Math.max(q[0] + 8, c[0] + 14, m[0]), y0 = Math.min(c[1] - 14, e[1], m[1] - 3), up = Math.min(p.fN[1], p.fF[1]);
  return [x0, y0, x1 - x0, -up - y0].map(Math.round);
}
const tips = (S, a) => { const h = hand(S[a], S, a === 'aF' ? 1 : 0).N; return [h[0][2], h[1][2], h[2][2], h[3][2]]; };
export function clipOf(name) {
  const c = CLIPS[name], src = c.keys(), P2 = springs(src, { loop: !!c.loop, ...SPR, ...(c.spring || {}) }), out = { frames: [], dur: src.map((k) => k[0]), loop: !!c.loop, body: [], ...(c.speed ? { speed: c.speed } : {}), ...(c.ev ? { ev: c.ev } : {}) };
  if (c.hold) P2[P2.length - 1] = { ...P2[P2.length - 1] };
  src.forEach(([, , , o], j) => { let p = P2[j]; if (o && o.sm) { const L = []; for (const [a, t0, bow = 0, from, w = 3, end = [0, 0]] of o.sm) { const T = []; for (let i = 0; i <= 10; i++) { const h = tips(solve(mix2(P2[j - 1], p, t0 + (1 - t0) * (i / 10))), a), c = V.mul(h.reduce((u, v) => V.add(u, v), [0, 0, 0]), 0.25); T.push(c); } const [A, B] = [T[0], T[10]], d = V.unit([B[0] - A[0], B[1] - A[1], 0]); L.push({ pts: T.map((q, i) => { const k = Math.sin((i / 10) * Math.PI) * bow; return [q[0] + d[1] * k + end[0] * i / 10, q[1] - d[0] * k + end[1] * i / 10]; }), w, from, R: [COAT[3], CLAW[1], CLAW[2], CLAW[3]] }); } p = { ...p, smear: L }; if (process.env.TIPS) console.log(name, j, L.map((q) => q.pts.map((v) => v.slice(0, 2).map(Math.round).join(',')).join(' '))); }
    const d = draw(p); out.frames.push(d.F); out.body.push(bodyOf(d.S, p)); });
  if (c.hit) out.hit = c.hit; return out;
}
export const NAMES = Object.keys(CLIPS);
export function bakeKind() { const clips = {}; for (const n of NAMES) clips[n] = clipOf(n); return { clips, shots: {} }; }
