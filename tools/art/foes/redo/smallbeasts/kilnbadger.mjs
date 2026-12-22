// The Kiln Badger: a digger baked hard. A great wedge of a head in white glaze, the black stripe through the eye, the lip lifted off the
// fangs and the kiln's own red in its throat; behind it one long back in big slabs of grey-brown clay, a little higher at the shoulder
// than at the rump, plain haunches, thick forelegs on long pale claws. The slabs have a chipped edge and a dark seam under them, and
// along three of the seams the fire shows. Every slab is set where it lies at rest and carried by its bone, never bent.
import { Pad, C, INK, clamp, lerp, part, bone2 } from './_pad.mjs'; import * as PAL from '../../../palette.mjs'; import { clip, mix, foot } from './_clips.mjs';
const CLAY = [PAL.ENV.earth[1], PAL.ENV.earth[3], PAL.ENV.bark[4], PAL.ZOMBIE.gambeson[1], PAL.FOES_ELEMENTS.crow[4], PAL.FOES_BEASTS.rat[5]], BLACK = PAL.PHOBOS.black, SLIP = PAL.FOES_BEASTS.crow, GLAZE = PAL.PHOBOS.bone, HOT = PAL.FOES_BEASTS.ember, FL = PAL.ENV.flame, CLAW = PAL.ARMS.ivory, MAW = PAL.PHOBOS.ember;
const W = 148, H = 104, OX = 62, OY = 90;
// pel, che, hd: how far hips, chest and head are carried from where they stand [x, up] and turned (deg, fore end down); jaw: open beyond its rest;
// feet: how far on, how high; vent: how high each of the four burns; blow: which way; glow: how hot the cracks are, 0..1
export const IDLE = { pel: [0, 0, 0], che: [0, 0, 0], hd: [0, 0, 5], jaw: 3, hN: [0, 0], hF: [0, 0], aN: [0, 0], aF: [0, 0], vent: [6, 11, 5, 8], blow: -2, glow: 0.5, ear: 0 };
export const TELL = { ...IDLE, pel: [-2, -2, 4], che: [-4, 1, -10], hd: [-3, 3, -17], jaw: 31, aN: [1, 0], aF: [1, 0], vent: [11, 17, 12, 15], blow: -4, glow: 1, ear: 1 };
const REST = { pel: [-22, -16], che: [6, -20], hd: [12, -21], jaw: [3, 6.4] };
// the slabs, corner by corner (x, height), each with its bone and its planes: a tone for every place on it
const PLATES = [
  ['pel', (x, h) => (h > 19.4 + (x + 28) * 0.2 ? 4 : 3), [[-35.6, 13], [-35.4, 18.6], [-33.6, 21.4], [-31.6, 21.6], [-29.6, 24], [-23.6, 25.4], [-20.6, 20.2], [-23.4, 15.4], [-30, 12.6]]],
  ['mid', (x, h) => (h > 23.4 + (x + 12) * 0.16 ? 4 : 3), [[-21.6, 25.8], [-15, 27.6], [-13.4, 27], [-11.4, 28.4], [-5.2, 29.6], [-7.4, 22], [-11, 17.4], [-18.6, 19.6]]],
  ['che', (x, h) => (h > 26 - (x - 6) * 0.1 ? 5 : h > 22 ? 4 : 3), [[-2.8, 30], [2, 31.4], [3.4, 30.8], [6, 32], [11, 31], [15.6, 27], [18, 21], [13.4, 17.6], [4.6, 16.4], [-4.8, 21.6]]],
  ['mid', (x, h) => (h > 14 + (x + 14) * 0.2 ? 3 : 2), [[-18.4, 17.8], [-11.4, 15.6], [-8.8, 11.8], [-10.8, 7.4], [-17, 7.6], [-20, 12.4]]],
  ['che', (x, h) => (h > 14 - x * 0.1 ? 3 : 2), [[-8.8, 17], [-5.4, 20], [4.4, 15], [5, 9.6], [0.6, 7.4], [-7.4, 7.6], [-6.6, 11.8]]],
];
// a crack in the floor, its light and the stones it lifts, for something coming up under it: w wide, hot 0..3, up: how far its lips are thrown
function crackAt(D, w, hot, up, seed = 0) {
  const P = [[-w, 1], [-w * 0.72, 3 + (seed & 1)], [-w * 0.45, 1], [-w * 0.2, 4], [w * 0.1, 1.6], [w * 0.4, 4 - (seed & 1)], [w * 0.68, 1], [w, 2.4]].map(([x, y]) => [x, y]); const C2 = HOT[Math.min(5, 2 + hot)], C1 = HOT[Math.min(4, 1 + hot)];
  D.line(P.map(([x, y]) => [x, y + 1]), INK); D.line(P, C1); if (hot > 0) D.line(P.slice(1, -1).map(([x, y]) => [x, y - 1]), C2); if (hot > 1) D.line(P.slice(2, -2), HOT[5]);
  if (hot > 1) for (const [x, l] of [[-w * 0.45, 4], [w * 0.4, 5]]) D.line([[x, 4], [x + (x > 0 ? 2 : -2), 4 + l]], C1);
  if (up > 1 && hot > 1) for (const [x, k] of [[-w * 0.56, 1], [-w * 0.04, 1.5], [w * 0.5, 1.15]]) D.flame(x, 1, up * k * 1.7 + 1, 4 + k, k > 1.2 ? 1 : -1, PAL.ENV.flame);   // the kiln's breath, coming up through it
  // broken flags, tipped up off the light
  const ST = PAL.PHOBOS.ash; if (up > 0) for (const [x, r, k] of [[-w * 0.8, 1, 0.7], [-w * 0.3, -1, 1], [w * 0.24, 1, 0.9], [w * 0.74, -1, 0.6]]) { const y = -up * k, q = 3.4 + (k > 0.8 ? 1 : 0); D.poly([[x - q, y + r * 1.2], [x - q + 1, y - 2.4 + r * 1.2], [x + q, y - 2.4 - r * 1.2], [x + q - 0.6, y - r * 1.2]], ({ n, d }) => ST[n > 0.4 && d < 1.2 ? 5 : n < -0.4 && d < 1.2 ? 2 : 4], { line: INK, keep: 1 }); D.line([[x - q + 1, y + r * 1.2 + 0.8], [x + q - 1, y - r * 1.2 + 0.8]], HOT[Math.min(5, 1 + hot)]); }
}
// clods thrown up: [x, y, big]
const clods = (D, L) => { for (const [x, y, b] of L) D.set(b ? [' ab ', 'abbc', 'bbcc', ' cc '] : ['ab', 'bc'], { a: CLAY[4], b: CLAY[3], c: CLAY[2] }, x, y); };
export function draw(p0 = {}) {
  const p = { ...IDLE, ...p0 }, rx = p.x || 0, sink = p.sink || 0, dead = p.dead || 0, D = Object.assign(new Pad(W, H, OX + rx, OY + sink), { strict: true }), on = (n, q = p[n]) => part(REST[n], [REST[n][0] + q[0], REST[n][1] - q[1]], q[2]), pel = on('pel'), che = on('che'), m = [0, 1, 2].map((i) => (p.pel[i] + p.che[i]) / 2), mid = part([-10, -18], [-10 + m[0], -18 - m[1]], m[2]);
  const nk = che(...REST.hd), hd = part([0, 0], [nk[0] + p.hd[0], nk[1] - p.hd[1]], p.hd[2]), jr = hd(...REST.jaw), jaw = part(REST.jaw, jr, p.hd[2] + p.jaw), B = { pel, che, mid }, to = (f, A) => A.map(([x, h]) => f(x, -h));
  // back from the picture to where a point lies at rest, so that a plate's planes ride with it
  const undo = (f) => { const [a, b] = f(0, 0), c = Math.cos(f.deg * Math.PI / 180), s = Math.sin(f.deg * Math.PI / 180); return (x, y) => [(x - a) * c + (y - b) * s, -(-(x - a) * s + (y - b) * c)]; };
  const plate = (f, A, tone, R = CLAY, o = {}) => { const U = undo(f); return D.poly(to(f, A), ({ x, y, d, n }) => R[clamp((typeof tone === 'function' ? tone(...U(x, y)) : tone) + (d < 1.05 ? (n > 0.5 ? 1 : n < -0.25 ? -1 : 0) : 0), 1, R.length - 1)], o); };
  // fire along a seam: the seam's dark, two or three wide, and one thread of it lit, hottest where the seam is deepest
  const seam = (A, cut = 0.16) => { const n = A.length - 1, Q = A.map(([f, x, h]) => f(x, -h)); D.tube(Q, () => 1.25, () => CLAY[0], { straight: 1, on: 1 }); D.line(Q, (t) => (t < cut || t > 1 - cut ? 0 : p.glow < 0.05 ? 0 : HOT[clamp((Math.abs(t - 0.5) < 0.2 ? 4 : 3) + (p.glow > 0.8 ? 1 : p.glow < 0.2 ? -2 : p.glow < 0.4 ? -1 : 0), 1, 5)]), { on: 1 }); };
  const leg = (rootF, root, l1, l2, side, foot, fx, far, hind) => {
    const a = rootF(...root), f = [fx + foot[0], -3 - foot[1]], k = bone2(a, f, l1, l2, side), R = far ? BLACK : CLAY, T = far ? [0, 1, 2] : [1, 2, 3], seg = (P, r) => D.tube(P, r, ({ s }) => R[T[s > 0.4 ? 2 : s > -0.35 ? 1 : 0]], { straight: 1, line: INK });
    if (hind && !far) { const kn = pel(-18.4 + foot[0] * 0.35, -8 - foot[1] * 0.4), h = [f[0] - 3, f[1] + 0.6]; D.poly([pel(-30.6, -11.6), pel(-29, -7), [h[0] - 1.6, h[1] - 3], [h[0] + 3, h[1] - 1], kn, pel(-20, -12)], INK); seg([kn, h], [2.9, 2.3]); } else if (hind) { seg([a, k], [5.4, 4]); seg([k, f], [3.2, 3]); } else { seg([a, k], [5.6, 4.8]); seg([[lerp(k[0], f[0], 0.2), lerp(k[1], f[1], 0.2)], f], [4.8, 4]); }
    const x = Math.round(f[0]), y = Math.round(-foot[1]), w = hind ? 0 : 1; D.poly([[x - 4 - w, y - 3], [x - 2, y - 4.6 - w], [x + 3, y - 4.6 - w], [x + 5 + w, y - 2.6], [x + 5 + w, y], [x - 4 - w, y]], ({ x: X, y: Y, d, n }) => R[clamp(T[1] + (Y - y < -3 && X > x - 1 ? 1 : 0) + (n < -0.3 && d < 1 ? -1 : 0), 0, 5)], { line: INK });
    const c = far ? { a: CLAW[1], b: CLAW[1], c: CLAW[0], i: INK } : { a: CLAW[4], b: CLAW[3], c: CLAW[2], i: INK };
    if (hind) D.set(['iiiii ', 'bbbaai', 'iibbaa'], c, x + 3, y - 3); else D.set(['iiiii       ', 'bbaaaiii    ', 'iibbaaaaii  ', 'bbiiiibaaaii', 'bbaaaaiiibaa', 'iiibbaaaiiaa'], c, x + 4, y - 6);
  };
  leg(pel, [-25, -11], 5.6, 6, -1, p.hF, -33, 1, 1); leg(che, [13, -13], 6, 6, 1, p.aF, 20, 1, 0);
  plate(pel, [[-32, 17], [-36.6, 16], [-40, 11.4], [-37, 11.8], [-36.6, 9.4], [-31, 11.6]], 2, CLAY, { line: INK });   // the tail, a stub
  D.poly([...to(pel, [[-31, 9], [-34.6, 13], [-34, 18], [-29, 22.6], [-23, 24.2]]), ...to(mid, [[-15, 26.6], [-6, 28.4]]), ...to(che, [[2, 30], [10, 30], [15, 26], [17, 21], [15, 13], [9, 8], [0, 7]]), ...to(mid, [[-10, 7]]), ...to(pel, [[-20, 7.6]])], CLAY[0], { line: INK });   // the seams' own dark
  // the vents: stub chimneys of blue slip along the spine, their mouths alight, no two flames alike
  p.vent.forEach((v, i) => { const [g, x, h, t] = [[pel, -29, 23, 5], [mid, -18.6, 26, 6], [mid, -9.4, 28, 5], [che, 0, 30, 6]][i], tip = dead ? [-16, 11, -9, 17][i] * dead : 0, f = tip ? ((q, z) => { const [bx, by] = g(x, -h), v = part([bx, by], [bx, by], tip), r = g(q, z); return v(r[0], r[1]); }) : g, a = f(x - 1.4, -h - t + 1); if (v >= 2) D.flame(a[0], a[1], v, v > 10 ? 6.2 : v > 6 ? 5 : 4.2, p.blow, FL); D.poly([f(x - 3.4, -h + 1.6), f(x - 3.4, -h - t + 2), f(x - 4.2, -h - t), f(x + 1.8, -h - t - 0.4), f(x + 1.4, -h - t + 2), f(x + 3, -h + 1.6)], ({ d, n }) => SLIP[n > 0.3 && d < 1.3 ? 5 : n < -0.2 && d < 1.2 ? 2 : 4], { line: INK, keep: 1 }); D.line([f(x - 3.4, -h - t + 0.4), f(x + 1, -h - t + 0.2)], v >= 2 ? HOT[4] : v > 0 ? HOT[2] : SLIP[1]); });
  for (const [b, tone, A] of PLATES) plate(B[b], A, tone);
  seam([[mid, -3.8, 30], [mid, -6.4, 22], [mid, -10, 17], [mid, -7.4, 11.8], [mid, -9.4, 7.6]], 0.12); seam([[pel, -22.4, 25.6], [pel, -19.8, 20], [pel, -23, 14.6]], 0.14);
  // the near hind leg: a thigh that runs down and forward to the knee, the dark behind the knee, and the lower leg back from it to the heel
  leg(pel, [-24, -10], 5.6, 6.4, -1, p.hN, -23, 0, 1); { const d = p.hN[0] * 0.35, u = p.hN[1] * 0.4; plate(pel, [[-32.2, 12.4], [-31.8, 15.6], [-29.2, 18], [-24.6, 18.8], [-20, 17.6], [-16 + d * 0.5, 13.6 + u * 0.5], [-14.6 + d, 9 + u], [-16.2 + d, 6.4 + u], [-20 + d, 7 + u], [-24 + d * 0.5, 9.6 + u * 0.5], [-28.6, 10.8]], (x, h) => (h > 11.4 - (x + 24) * 0.3 ? 3 : 2), CLAY, { line: INK }); }
  // the shoulder and the near foreleg
  leg(che, [8, -13], 6, 6, 1, p.aN, 7, 0, 0); plate(che, [[1.6, 11], [2, 17.6], [6, 21.4], [13, 20.6], [17, 16.4], [15.6, 11], [12, 8.4], [5, 8.6]], (x, h) => (h > 15.6 + (x - 8) * 0.1 ? 4 : h > 11 ? 3 : 2), CLAY, { line: INK });
  seam([[che, 1, 12], [che, 1.2, 18], [che, 5.4, 22.2], [che, 12.6, 21.6]], 0.2);
  // ---- the head
  const M = (A) => A.map((a) => hd(a[0], -a[1])), J = (A) => A.map((a) => jaw(a[0], -a[1]));
  if (dead) D.poly(M([[0, -3], [27, -2], [29, -4.4], [26, -7], [17, -7.8], [5, -7.6], [0, -6]]), ({ d, n }) => CLAY[n > 0.3 && d < 1.2 ? 3 : n < -0.3 && d < 1.2 ? 1 : 2], { line: INK });
  else D.poly(J([[0, -5], [5, -8], [13, -7.6], [20, -6.4], [27, -5.6], [28.6, -7.4], [26, -10], [17, -12.4], [6, -12.8], [0, -10]]), ({ d, n }) => CLAY[n > 0.3 && d < 1.2 ? 3 : n < -0.3 && d < 1.2 ? 1 : 2], { line: INK });
  if (!dead) { const [gx, gy] = hd(9, 6.4); D.poly([hd(4, 6), hd(14, 4.6), hd(27, 2.4), hd(lerp(27, 21, clamp(p.jaw / 24)), lerp(4.6, 7, clamp(p.jaw / 24))), jaw(26.6, 6), jaw(18, 7), jaw(5, 8.4)], ({ x, y }) => { const q = Math.hypot(x - gx, y - gy); if (p.glow < 0.05) return MAW[1]; return q < 3.4 ? HOT[4] : q < 6 ? HOT[3] : q < 10 ? MAW[4] : MAW[3]; }, { line: INK, keep: 1 }); D.line([jaw(12, 7), jaw(19, 6.2), jaw(25.4, 5.6)], MAW[2]); }
  D.poly(M([[-3, -6], [-3.8, 3], [-1, 8.8], [4, 11.8], [9.6, 12.2], [14, 10.8], [16.6, 7.6], [22, 5], [28, 2.8], [31, 0.4], [31, -3], [28.8, -5], [25.6, -3.8], ...(dead ? [[20.6, -3.8], [15, -4.8], [9, -5.8], [2, -5.8]] : [[20.6, -3.6], [15, -5.6], [10.4, -8.8], [3, -10]])]), ({ d, n }) => GLAZE[d < 1.1 ? (n > 0.3 ? 5 : n < -0.2 ? 2 : 4) : d < 2.4 && n < -0.3 ? 3 : 5], { line: INK });
  D.poly(M([[-4, 4.4], [3, 6.6], [9.6, 6.8], [15.6, 4.4], [22, 1.6], [28, 0.2], [26.6, -1.4], [20, -1.2], [14, -1.4], [8, -1], [2, -2.6], [-4, -2.6]]), ({ d, n }) => BLACK[n > 0.35 && d < 1.1 ? 2 : 1], { on: 1 });
  // the eye, a coal under a heavy brow
  if (dead) { const q = hd(13, -2.2).map(Math.round); D.set(['s    ', ' s  s', '  ss '], { s: BLACK[5] }, q[0] - 2, q[1] - 1, { spare: 1 }); }
  else { const q = hd(13, -2.2).map(Math.round); D.set(p.hd[2] < -8 ? ['kkkk ', 'yykkk', 'oyyk ', ' oo  '] : ['kkk   ', 'yykkk ', 'oyyykk', ' coo  '], p.glow < 0.05 ? { k: INK, y: BLACK[4], o: BLACK[3], c: BLACK[3] } : { k: INK, y: HOT[5], o: HOT[4], c: HOT[3] }, q[0] - 2, q[1] - 2, { spare: 1 }); D.line(M([[8, 6.6], [12, 5.8], [16.6, 2.6]]), GLAZE[2], { on: 1 }); }
  { const q = hd(30, -1).map(Math.round); D.set(['iiii', 'iddi', 'iiii', ' ii '], { i: INK, d: BLACK[5], b: BLACK[3], c: BLACK[4] }, q[0] - 1, q[1] - 2); }
  // the shoulder laid over the back of the mask, round as the neck under it; the glaze runs on over the nape, and hangs in tufts at the cheek
  { const lo = dead ? -5 : -8.6; D.poly([...to(che, [[5.4, 32], [2.4, 26], [2.6, 18], [5.6, 11.4]]), ...M([[2.4, lo], [0.4, lo + 4], [0, 1.6], [0.8, 6.4], [3, 10.4]])], ({ d, n }) => CLAY[d < 1.1 ? (n > 0.3 ? 5 : n < -0.2 ? 2 : 4) : d < 2.6 && n < 0 ? 3 : 4], { line: INK });
    D.poly([...M([[8, 12.2], [2.6, 11.4], [0, 9.8]]), ...to(che, [[4.4, 31.4], [2.6, 32.4], [5, 34]]), ...M([[1.6, 13.2]])], ({ d, n }) => GLAZE[n < -0.1 && d < 1.2 ? 3 : 5], { keep: 1 });
    for (const [x, h, l] of dead ? [[2, -1.4, 4], [3, -4, 4.4]] : [[1, -1.6, 4], [2, -4.8, 5], [4.4, -7.6, 4.6]]) D.poly(M([[x + 2, h + 1.8], [x - l, h - 1.6], [x + 2.4, h - 1.6]]), ({ d, n }) => GLAZE[n < -0.1 ? 3 : 4], { line: 0 }); }
  if (dead) D.poly(M([[1, 9.4], [-6, 9.6], [-8, 8.2], [-6, 6.6], [1, 6.4]]), ({ d, n }) => (n > -0.1 && d < 1.2 ? GLAZE[4] : BLACK[3]), { line: INK, keep: 1 });
  else { const a = p.ear * 1.4; D.poly(M([[-2.6, 7.4], [-4.4 - a, 10.4], [-3.4 - a, 13.6 - a], [0, 14.6 - a], [3, 13], [3.4, 9.6]]), ({ d, n }) => (n > -0.1 && d < 1.2 ? GLAZE[4] : BLACK[3]), { line: INK, keep: 1 }); }
  // the fangs: two above, two below, and the small teeth between
  if (dead) { const a = hd(26, 2.6).map(Math.round); D.set(['gww', 'gww', ' gw'], { w: GLAZE[5], g: GLAZE[3] }, a[0] - 2, a[1] - 1, { spare: 1 }); }
  else { const T = { w: GLAZE[5], g: GLAZE[3], i: INK }, a = hd(26, 2.6).map(Math.round), b = hd(20.6, 2.6).map(Math.round), c = hd(16, 4.4).map(Math.round), d = jaw(24, 6).map(Math.round), e = jaw(18.4, 7).map(Math.round); D.set(['iw ', 'gw '], T, e[0] - 1, e[1] - 2, { spare: 1 }); D.set([' w ', 'iwi', 'gwi', 'gww'], T, d[0] - 1, d[1] - 3, { spare: 1 }); D.set(['gwwi', 'gwwi', 'igwi', ' gw ', ' iw '], T, a[0] - 2, a[1] - 1, { spare: 1 }); D.set(['gwi', 'gwi', ' w '], T, b[0] - 1, b[1] - 1, { spare: 1 }); D.set(['gw', 'iw'], T, c[0] - 1, c[1] - 1, { spare: 1 }); }
  D.OX = OX; D.OY = OY; if (p.crack || sink) { for (let i = OY * W; i < W * H; i++) { D.L.d[i] = 0; } }
  if (p.crack) crackAt(D, ...p.crack); if (p.clods) clods(D, p.clods);
  return D.done(!p.crack);
}

// ---------------------------------------------------------------- its clips: everything it does goes through the shoulders first; the head comes after, and the vents lean back from the way it goes
// where the end of its nose is
const snout = (p) => { const nk = part(REST.che, [REST.che[0] + p.che[0], REST.che[1] - p.che[1]], p.che[2])(...REST.hd); return part([0, 0], [nk[0] + p.hd[0], nk[1] - p.hd[1]], p.hd[2])(31, 1)[0]; };
const body = (p) => { const x = p.x || 0, up = Math.max(p.pel[1], p.che[1]), x0 = x + Math.min(p.pel[0], 0) - 30; return [x0, -31 - up + (p.sink || 0), x + snout(p) - 3 - x0, 31 + up - (p.sink || 0)]; };
const c = (keys, o) => clip(draw, IDLE, body, keys, o);
// 24 px a round; near hind, near fore, far hind, far fore, each on the floor for five keys of eight
const step = (i) => { const u = i / 8, f = (d, mid, r) => { const [x, y] = foot(u + d, 0.625, 15, 3.4); return [mid + x - r, y]; }, drop = (d) => { const v = (u + d) % 1; return v < 0.13 ? -1.8 : v < 0.26 ? -1 : 0.4; }, che = Math.min(drop(0.25), drop(0.75)), pel = Math.min(drop(0), drop(0.5));
  return { hN: f(0, -25, -23), aN: f(0.25, 11, 7), hF: f(0.5, -29, -33), aF: f(0.75, 15, 20), che: [Math.sin(u * Math.PI * 4) * 0.8, che, che < -1.5 ? 3 : 0], pel: [0, pel, pel < -1.5 ? -2 : 0], hd: [0.6, che < -1.5 ? 1 : che < 0 ? -0.6 : 0, 5 + (che < -1.5 ? -3 : che < 0 ? 3 : 0)], vent: [6 + (i & 1), 10 - (i & 1) * 2, 6, 8 + (i & 1)], blow: -4 }; };
const UPR = { pel: [-3, -3, -10], che: [-6, 10, -28], hd: [-2, 5, -10], jaw: 6, aN: [9, 24], aF: [6, 30], vent: [8, 13, 9, 11], blow: -5, glow: 1, ear: 1 }, DIVE = { pel: [1, 3, 8], che: [5, -7, 20], hd: [1, -4, 22], jaw: 0, aN: [9, -1], aF: [3, -1], vent: [5, 8, 6, 7], blow: -5, glow: 1, ear: 1 };
const TUCK = { pel: [2, -1, -4], che: [-5, -4, 8], hd: [-7, -4, 20], jaw: 0, aN: [-2, 0], aF: [-5, 0], hN: [2, 0], hF: [2, 0], ear: 1 };
const DOWN = { dead: 1, pel: [0, -5.4, -2], che: [1, -8.4, 3], hd: [3, -4.8, 4], jaw: 0, hN: [1, 0], hF: [-1, 0], aN: [-9, 0], aF: [-5, 0], blow: -1 };
export const clips = () => ({
  idle: c([[10, {}], [9, { che: [0, 0.6, 0], vent: [8, 9, 7, 7], blow: -1 }], [9, { che: [0, 1, -1], hd: [0, 1, 4], jaw: 4, vent: [7, 11, 5, 9], blow: -3, glow: 0.7 }], [9, { che: [0, 1, -1], hd: [0, 1, 4], jaw: 5, vent: [5, 9, 8, 8], blow: -2, glow: 0.7, ear: 1 }], [9, { che: [0, 0.6, 0], hd: [0, 0, 5], jaw: 4, vent: [7, 12, 6, 7], blow: -1 }], [9, { vent: [6, 10, 7, 9], blow: -3 }]], { loop: true }),
  walk: c(Array.from({ length: 8 }, (_, i) => [3, step(i)]), { loop: true }),
  // the bite: back on its haunches, the jaws come open as far as they go, the vents roar; then all of it is thrown forward on the one forefoot
  attack: c([[4, { ...mix(IDLE, TELL, 0.35) }], [4, { ...mix(IDLE, TELL, 0.8) }], [13, TELL], [7, { ...TELL, pel: [-4, -3, 6], che: [-6, 0, -13], hd: [-3, 3, -20], jaw: 35, vent: [13, 19, 14, 17], aN: [2, 2] }],
    [3, { pel: [1, 0, 2], che: [2, 1, -6], hd: [2, 1, -10], jaw: 33, aN: [6, 6], aF: [1, 0], vent: [8, 12, 8, 9], blow: -9, glow: 1, ear: 1 }], [2, { pel: [4, 0, 2], che: [7, -1, 2], hd: [4, -1, 2], jaw: 26, aN: [12, 3], aF: [2, 0], vent: [6, 9, 6, 7], blow: -10, glow: 1, ear: 1 }], [2, { pel: [5, -1, 3], che: [8, -3, 6], hd: [5, -2, 8], jaw: 9, aN: [12, 0], aF: [2, 0], vent: [5, 7, 5, 6], blow: -8, glow: 0.7, ear: 1 }], [4, { pel: [5, 0, 5], che: [8, -5, 8], hd: [4, -3, 10], jaw: 0, aN: [12, 0], aF: [2, 0], vent: [4, 6, 4, 5], blow: -3, ear: 1 }],
    [7, { pel: [4, -1, 3], che: [6, -4, 5], hd: [3, -2, 10], jaw: 2, aN: [12, 0], aF: [2, 0], vent: [4, 6, 4, 5], blow: -1 }], [6, { pel: [2, 0, 1], che: [3, -2, 2], hd: [2, -1, 8], jaw: 6, aN: [9, 2], aF: [1, 0], vent: [5, 7, 5, 6] }], [6, { che: [1, 0, 0], hd: [0, 0, 6], jaw: 4, aN: [2, 1] }], [4, {}]],
    { tell: [2, 'glint', 14, [30, -30]], hit: { 5: [14, -30, 37, 24], 6: [14, -28, 40, 24], 7: [14, -24, 36, 20] }, ev: { 7: 'stamp' }, pt: { 7: [22, 0] } }),
  // down: it stands up on its hind legs, both paws over its head; the claws go in, and it goes in after them
  dig: c([[5, { ...mix(IDLE, UPR, 0.5) }], [15, UPR], [6, { ...UPR, che: [-7, 11, -31], hd: [-2, 6, -13], jaw: 12, aN: [8, 28], aF: [5, 34], vent: [10, 16, 11, 14] }], [2, { ...mix(UPR, DIVE, 0.6) }], [4, { ...DIVE, sink: 4, clods: [[24, -9, 1], [31, -5], [-6, -7]] }], [4, { ...DIVE, sink: 13, clods: [[28, -17, 1], [35, -10], [-10, -14, 1], [6, -20]] }], [4, { ...DIVE, pel: [2, 5, 12], sink: 23, clods: [[33, -15, 1], [38, -4], [-16, -12, 1], [2, -25]] }], [4, { ...DIVE, pel: [2, 5, 12], sink: 33, clods: [[36, -5, 1], [-22, -4, 1], [12, -16]] }]],
    { tell: [1, 'glint', 14, [14, -42]], ev: { 4: 'stamp', 5: 'dirt', 6: 'dirt', 7: 'trail' }, pt: { 4: [16, 0], 5: [16, 0], 6: [0, 0], 7: [0, 0] } }),
  // and up: the floor splits where it is going to be, brighter and wider for as long as a man needs to walk off it
  rise: { frames: [], dur: [], body: [] },
  // its back turned: the head tucked between the forelegs, the plates closed up, the vents blown out behind it at whoever stands there
  brace: c([[5, { ...mix(IDLE, TUCK, 0.6), vent: [9, 13, 9, 10], blow: -6 }], [10, { ...TUCK, vent: [13, 16, 12, 12], blow: -9, glow: 1 }], ...[0, 1, 2, 3].map((i) => [9, { ...TUCK, pel: [2, -1 + (i & 1) * 0.6, -4], vent: [[19, 22, 18, 15], [17, 24, 16, 17], [20, 21, 19, 14], [18, 23, 16, 16]][i], blow: [-13, -11, -14, -12][i], glow: 1 }]), [7, { ...TUCK, vent: [5, 6, 4, 4], blow: -3, glow: 0.3 }], [9, { ...mix(TUCK, IDLE, 0.6), vent: [3, 4, 3, 3], blow: -1, glow: 0.3 }]], {}),
  hurt: c([[5, { pel: [-2, -2, 0], che: [-5, 3, -10], hd: [-3, 2, -16], jaw: 24, aN: [2, 4], aF: [0, 2], vent: [3, 5, 3, 4], blow: 5, glow: 1, ear: 1 }], [5, { pel: [-3, -2, 2], che: [-4, -2, 0], hd: [-2, 0, 12], jaw: 8, vent: [3, 4, 3, 3], blow: 2, glow: 0.3, ear: 1 }], [5, { pel: [-1, 0, 0], che: [-2, -1, 0], hd: [-1, 0, 8], vent: [5, 7, 4, 5], blow: 0 }]], {}),
  // the fire goes up through every seam and it comes down where it stood, all of it: chin on the floor, and what was alight in it goes out
  death: c([[5, { ...UPR, che: [-4, 4, -14], hd: [-2, 2, -18], jaw: 34, aN: [2, 4], aF: [0, 3], vent: [17, 23, 18, 20], blow: 0 }], [4, { pel: [-1, -3, 0], che: [-1, -4, 4], hd: [0, -2, 6], jaw: 26, vent: [8, 11, 7, 9], blow: 3, glow: 1, ear: 1 }],
    [3, { pel: [-1, -4, 1], che: [0, -7, 5], hd: [2, -4, 11], jaw: 14, aN: [-3, 0], vent: [6, 9, 5, 7], blow: 3, glow: 1, ear: 1 }], [4, { ...DOWN, pel: [0, -6, 0], che: [1, -9, 4], hd: [3, -4.6, 5], glow: 1, vent: [5, 8, 5, 6], blow: 2 }], [5, { ...DOWN, glow: 0.8, vent: [3, 5, 3, 4] }], [6, { ...DOWN, glow: 0.35, vent: [2, 3, 0.5, 2] }], [7, { ...DOWN, glow: 0.1, vent: [0.5, 0.5, 0.5, 0.5] }], [26, { ...DOWN, glow: 0, vent: [0, 0, 0, 0] }]], { ev: { 2: 'crash', 3: 'fell' } }),
  jump: c([[3, { pel: [-1, -4, 0], che: [-2, -4, 0], hd: [-1, -2, 6], vent: [5, 8, 5, 6] }], [3, { pel: [0, 3, -8], che: [2, 7, -12], hd: [1, 4, -8], aN: [6, 11], aF: [0, 10], hN: [-3, 0], hF: [-2, 1], vent: [5, 8, 5, 6], blow: -7 }], [3, { pel: [0, 9, 8], che: [1, 3, 8], hd: [1, 0, 10], aN: [4, 2], aF: [0, 3], hN: [0, 9], hF: [0, 9], vent: [7, 12, 8, 10], blow: -4 }]], {}),
  land: c([[4, { pel: [0, -3, 4], che: [1, -7, 6], hd: [2, -4, 12], vent: [3, 5, 3, 4], blow: 3 }], [4, { pel: [0, -2, 2], che: [0, -4, 2], hd: [1, -2, 8], vent: [5, 7, 5, 6] }], [3, { che: [0, -1, 0] }]], { ev: { 0: 'stamp' } }),
});
export const bakeKind = () => {
  const out = clips(), seam = (w, hot, up, k) => { const D = Object.assign(new Pad(64, 32, 32, 18), { strict: true }); crackAt(D, w, hot, up, k); const f = D.done(false); return f; };
  const mouth = { jaw: 34, glow: 1, ear: 1, blow: 4 }, UP1 = { pel: [0, 0, -30], che: [0, 6, -34], hd: [-2, 5, -22], aN: [4, 16], aF: [-2, 18], ...mouth }, UP2 = { pel: [0, 2, -20], che: [0, 8, -26], hd: [-2, 6, -18], aN: [5, 15], aF: [-2, 17], ...mouth };
  const K = [[3, { ...UP1, sink: 18, vent: [6, 10, 7, 9], crack: [26, 3, 3, 0], clods: [[-30, -13, 1], [31, -16, 1], [-20, -26], [24, -29]] }], [3, { ...UP2, sink: 5, vent: [10, 16, 12, 14], crack: [27, 3, 2, 1], clods: [[-38, -23, 1], [40, -27, 1], [-28, -37], [32, -40]] }], [4, { ...UP2, sink: 0, vent: [12, 19, 13, 16], crack: [26, 2, 1, 0], clods: [[-44, -19, 1], [47, -22, 1], [-33, -34], [38, -37]] }],
    [4, { pel: [0, -3, 2], che: [2, -6, 6], hd: [2, -4, 12], jaw: 8, ear: 1, vent: [4, 6, 4, 5], blow: 3, glow: 0.7, crack: [24, 1, 1, 1], clods: [[-46, -5, 1], [50, -5, 1]] }], [9, { pel: [0, -2, 1], che: [1, -4, 3], hd: [1, -2, 12], jaw: 6, vent: [4, 6, 5, 5], blow: 0, crack: [20, 0, 0, 0] }], [8, { che: [0, -2, 0], hd: [0, -1, 10], jaw: 5, vent: [5, 8, 5, 6] }], [5, {}]];
  const up = c(K, {}), warn = [[14, 0, 0, 0], [18, 1, 1, 1], [22, 2, 2, 0], [25, 3, 3, 1], [27, 3, 4.6, 0]].map((a) => seam(...a));
  out.rise = { frames: [...warn, ...up.frames], dur: [7, 7, 6, 6, 5, ...up.dur], body: [...warn.map(() => [-10, -4, 20, 4]), ...up.body], hit: { 5: [-20, -32, 44, 32], 6: [-18, -49, 48, 49], 7: [-18, -50, 50, 50] }, tell: [0, 'heavy', 28, [0, -8]], ev: { 0: 'split', 3: 'split', 5: 'burst', 8: 'stamp' }, pt: { 5: [0, 0], 8: [10, 0] } };
  out.under = { frames: [seam(8, 0, 0, 0), seam(10, 1, 0, 1)], dur: [6, 6], loop: true, body: [[-6, -3, 12, 3], [-6, -3, 12, 3]] };
  return { clips: out, shots: { trace: [seam(9, 2, 1, 0), seam(9, 1, 0, 0), seam(8, 1, 0, 0), seam(8, 0, 0, 0), seam(7, 0, 0, 0)] } };
};
