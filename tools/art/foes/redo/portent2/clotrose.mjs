import { ball, egg, bar, rope, join, cut, slab, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul } from '../small/_dead.mjs';
import { neck, leaf, bed, blade, poses, sheet, learn, aimed, round } from './_stalk.mjs';
const { ENV: E, FOES_BEASTS: FB, PHOBOS: P } = PAL, RD = P.blood, LF = FB.leaf, BO = P.bone, FV = FB.violet, AM = FB.ember, K0 = INK, RM = [RD, LF, BO, FV, AM]; learn(...RM);
export const K = { w: 14, h: 45, back: -60, low: 0, canvas: { w: 280, h: 160, ox: 100, oy: 136 } };
const Q = poses(36, 9), G = Math.PI / 180;
const BED = [[-12, 3, -6, 150, 18, 3.4, -2], [-4, 4, -7, 108, 18, 3.4, -2], [6, 4, -7, 62, 18, 3.4, -2], [12, 3, -6, 26, 17, 3.2, -2], [-12, 2, 2, 168, 17, 3.4, -1], [12, 2, 2, 12, 17, 3.4, -1], [-9, 3, 5, 140, 16, 3.6, 0], [-2, 3, 7, 104, 13, 3.6, 0], [5, 3, 7, 66, 14, 3.6, 0], [10, 3, 5, 32, 15, 3.4, 0], [-6, 1, 9, 162, 16, 3.2, 0], [7, 1, 9, 16, 16, 3.2, 0]];
// a petal: a shallow cup with its lip turned back; x out of the flower, y away from the middle
const petal = (L, W, th = 1.1) => (x, y, z) => { const v = -y / L, w = W * Math.sqrt(Math.max(0.02, 1 - (v * 1.7 - 0.95) ** 2 * 0.92)), k = -1.5 + (z / W) ** 2 * 2.4 - (v > 0.72 ? (v - 0.72) * 9 : 0) + (v < 0.4 ? (0.4 - v) * 2 : 0), dx = Math.abs(x - k) - th * 0.5, dz = Math.abs(z) - w, dy = Math.max(-v, v - 1) * L; return Math.max(dx, dz, dy) * 0.7; };
// p: hx hy b1 b2; pt yaw; jw its jaws 0..1; bl how far it is in bloom: 0 as it stands, 1 thrown wide, -1 shut to a bud; dr its petals droop; ey
export const paint = (st, fr, p) => {
  const c = clay(st), ph = p.ph || 0, jw = p.jw ?? 0.2, bl = p.bl || 0, ey = p.ey ?? 1, T = frame3([p.hx, -p.hy, 0], [p.yaw ?? 30, p.pt || 0, p.ro || 0]);
  {
    c.body({ f: join(1.5, egg([0, 0.6, 0], [17, 4.4, 11]), egg([-2, -3, 0], [8, 4, 7])), at: [0, -1, 0], mid: [0, 0, 0], r: 20, R: LF, d: -2, lo: 0, cap: 2, id: 40, ramps: RM });
    bed(c, { set: BED, sw: p.sw ?? 2, ph, R: LF, rib: LF[5], m: 0.45, ramps: RM });
  }
  const N = neck(c, p, { A: p.A || [-3, -7, 0], n: 14, r: (t) => lerp(4.4, 3.4, t), R: LF, d: -1, lo: 0, cap: 4, id: 10, ramps: RM, tone: (t, s) => (Math.abs(s - 0.3) < 0.16 ? { R: RD, d: 1 } : 0) });
  for (const [t, s] of [[0.2, -1], [0.34, 1], [0.46, -1], [0.58, 1], [0.68, -1]]) { const q = N(t), a = (q.a + 90 * -s - 24 * s) * G; c.body({ f: bar([q.p[0] - Math.cos(a) * -2.6, q.p[1] + S(a) * 2.6, 1], [q.p[0] + Math.cos(a) * 7.4, q.p[1] + S(a) * 7.4, 1.6], 1.5, 0.3), at: [0, 0, 0], mid: [q.p[0], q.p[1], 1], r: 9, R: LF, d: 1, lo: 1, id: 50, ramps: RM }); }
  // the flower: green sepals, a ring of dark petals, a ring of lit ones; and out of the heart of it a pair of jaws
  const wide = bl > 0 ? bl : 0, shut = bl < 0 ? -bl : 0, dr = p.dr || 0;
  const row = (n, o, L, W, tilt, x, R, d, id) => { for (let i = 0; i < n; i++) { const a = ((i + o) / n) * 360, up = Math.cos(a * G), M = mul(T.M, mul(turn3([0, 0, a]), turn3([0, tilt + S(ph + i) * 2 + dr * up * -40, 0]))), l = L * (1 + (i % 2) * 0.09); c.body({ f: petal(l, W), at: T.p([x, 0, 0]), M, mid: [0, -l * 0.5, 0], r: l * 0.62 + W * 0.5 + 1, R, d: d + (up < -0.5 ? -1 : 0), lo: 0, cap: 5, id: id + i, ramps: RM, tone: ({ y, z }) => { const v = -y / l; return v > 0.86 ? 2 : v > 0.76 ? 1 : v < 0.4 ? -2 : Math.abs(z) < 0.6 && v < 0.66 ? -1 : 0; } }); } };
  if (shut < 0.9) {
    if (wide < 0.5) row(5, 0.5, 14 + wide * 5 - shut * 3, 3.8, lerp(lerp(-40, -14, wide), 10, shut), -7 - wide * 6, LF, 0, 70);
    row(7, 0, 19 + wide * 7 - shut * 5, 7.4 + wide, lerp(lerp(-24, -12, wide), 36, shut), -5, FV, 0, 80);
    row(6, 0.5, 17.4 + wide * 5 + shut * 5, 7.6, lerp(lerp(-10, 8, wide), 62, shut), -2.4, RD, 0, 90);
  } else {
    // shut to a bud: three petals wound one about another, and its sepals round the foot of it
    const B = { at: [p.hx, -p.hy + 7, 0], M: turn3([0, p.bt || 0, 0]) };
    c.body({ f: join(2.4, egg([0, -9, 0], [11, 10.4, 10]), egg([0.6, -18, 0], [7.6, 9, 7]), bar([1, -24, 0], [2.6, -31, 0], 3.2, 0.5)), at: B.at, M: B.M, mid: [0, -14, 0], r: 21, R: RD, d: 0, lo: 0, cap: 5, th: STUFF.skin, id: 100, ramps: RM, tone: ({ x, y, z }) => { const u = (Math.atan2(z, x) / TAU) * 2 - y * 0.052 + 9, f = u % 1; return f < 0.09 ? -3 : f < 0.24 ? 2 : f > 0.8 ? -1 : 0; } });
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.5, X = Math.cos(a), Y = S(a); c.body({ f: rope([[X * 4, 0, Y * 4], [X * 10.6, -4, Y * 10], [X * 12.2, -10, Y * 11.4], [X * 11.6, -14, Y * 11], [X * 14.6, -18, Y * 13]], [3, 3.6, 2.8, 1.8, 0.4]), at: B.at, M: B.M, mid: [X * 8, -8, Y * 8], r: 14, R: LF, d: Y > 0 ? 0 : -2, lo: 0, cap: Y > 0 ? 5 : 2, id: 70 + i, ramps: RM }); }
  }
  if (shut < 0.7) {
    const U = T.on([0, -jw * 20, 0], [-2, 0, 0]), J = T.on([0, 6 + jw * 34, 0], [-2, 1.4, 0]);
    const hb = c.body({ f: join(1.2, egg([3, -2.4, 0], [8.4, 6, 7]), egg([10, -0.6, 0], [7.4, 4.4, 5.2]), bar([5, -7, 3.6], [11, -4.2, 4], 1.6, 0.8), bar([5, -7, -3.6], [11, -4.2, -4], 1.6, 0.8)), at: U.at, M: U.M, mid: [6, -2, 0], r: 16, R: RD, d: 0, lo: 1, cap: 5, th: STUFF.wet, id: 12, ramps: RM, tone: ({ x, y, z }) => (y > 1.6 ? -2 : Math.abs(((x * 0.32 + Math.abs(z) * 0.22 + 9) % 1) - 0.5) < 0.09 && y < -1 ? -1 : 0) });
    c.body({ f: join(1, egg([6, 1.6, 0], [10.4, 3.4, 5.6]), egg([1, 1, 0], [5, 4, 5.6])), at: J.at, M: J.M, mid: [6, 1, 0], r: 14, R: RD, d: -1, lo: 0, cap: 4, id: 14, ramps: RM, tone: ({ y }) => (y < -0.8 ? -1 : 0) });
    if (jw > 0.3) c.body({ f: egg([1 + wide * 2, 0.4 + wide * 2, 0], [5 + wide * 2, 3.4 + jw * 3 + wide * 2, 4 + wide * 3]), at: T.at, M: T.M, mid: [2, 1, 0], r: 14, R: P.black, d: -3, lo: 0, cap: 0, id: 13, ramps: RM });
    const big = wide > 0.5; for (const s of [1, -1]) for (let i = 0; i < 5; i++) { if (big && i % 2) continue; const x = 5 + i * 2.5, z = s * (4.6 - Math.max(0, i - 2) * 1); c.body({ f: bar([x, 0.6, z], [x + 0.4, 4 + (i % 2) * 1.4 + (big ? 2.6 : 0), z * 0.96], big ? 1.5 : 0.95, 0.3), at: U.at, M: U.M, mid: [x, 2, z], r: 5, R: BO, d: s > 0 ? 1 : -1, lo: 1, id: 15, ramps: RM }); if (i < 4) c.body({ f: bar([x + 1.2, 0, z * 0.94], [x + 1.4, -2.6 - (i % 2) - (big ? 2.6 : 0), z * 0.9], big ? 1.4 : 0.85, 0.3), at: J.at, M: J.M, mid: [x, -1, z], r: 5, R: BO, d: s > 0 ? 0 : -2, lo: 1, id: 16, ramps: RM }); }
    c.dot(hb, [6.8, -4, 6], ey === 0 ? [[-2, 0, K0], [-1, 1, K0], [0, 1, K0], [1, 1, K0], [2, 0, K0]] : [[-2, -1, K0], [-1, -1, K0], [0, 0, K0], [1, 0, K0], [2, 1, K0], [-2, 0, K0], [-1, 0, AM[4]], [0, 1, AM[4]], [-1, 1, AM[3]], [1, 1, AM[3]], [-1, 2, K0], [0, 2, K0], [1, 2, K0], [-2, 1, K0], ...(ey > 1 ? [[0, 0, AM[5]], [-1, 0, AM[5]], [0, -1, K0], [1, 0, AM[4]], [2, 0, K0], [1, -1, K0]] : [])], 9, [12]);
  }
  // what it has its mouth full of
  if (p.st) [[13, 3, 4, -20, 10], [16, 5, 0, 24, -30], [11, 6, -3, 50, 20], [17, 2.4, -2, -40, 0]].forEach(([x, y, z, a, l], i) => { const o = p.st[i % p.st.length]; c.body({ f: egg([0, 0, 0], [5.4, 1.5, 3.8]), at: T.p([x + o, y + o * 0.5, z]), M: mul(T.M, turn3([26, a, l])), mid: [0, 0, 0], r: 6.4, R: RD, d: 1, lo: 2, cap: 5, id: 104 + i, ramps: RM, tone: ({ x: u }) => (Math.abs(u) > 4 ? 1 : 0) }); });
  // a petal or two that have come away
  for (const [x, y, z, a, l] of p.pe || []) c.body({ f: egg([0, 0, 0], [4.2, 1.2, 3.2]), at: [x, y, z], M: turn3([20, a, l || 0]), mid: [0, 0, 0], r: 5, R: RD, d: 0, lo: 1, cap: 4, id: 110, ramps: RM });
  c.bake(); void [ball, rope, cut, slab, E, TAU, clamp, go, leaf, blade, sheet, aimed, round, Q];
  return { lies: p.lies, body: p.body || [Math.min(-13, p.hx - 22), -Math.max(26, p.hy + 12), Math.max(24, p.hx - Math.min(-13, p.hx - 22) + 14), Math.max(26, p.hy + 12)], keep: (k) => AM.includes(k) || BO.includes(k) };
};
const { float, coil, lunge } = Q, Z = { b1: [-16, -8], b2: [-16, 6] };
const WIDE = (i, o = {}) => ({ hx: 2 - i * 0.7, hy: 39 + (i & 1), b1: [-14, -10], b2: [-14, 6], pt: -7, yaw: 56, jw: 1.25 + (i & 1) * 0.15, bl: 0.86 + (i & 1) * 0.14, ey: 2, ph: i * 1.3, sw: 7, ...o });
const BUD = (o = {}) => ({ hx: 1, hy: 23, b1: [-10, -4], b2: [-3, 10], bl: -1, ph: 1, body: [-13, -46, 28, 46], ...o });
const CHOKE = (i, o = {}) => { const q = [0, 1, 0.2, 0, 1, 0.3][i]; return { hx: 17 - q * 3, hy: 25 + q * 6, b1: [-12, -26], b2: [-17, -14], pt: 30 - q * 24, jw: 0.42 + q * 0.2, bl: -0.1, dr: 0.8, ey: q > 0.9 ? 2 : 0, ph: i, st: [q * 1.4, q * 2.4, q], pe: [[[40, -22, 6, 20, 10], [44, -30, 6, -30, 20], [48, -26, 6, 40, -10], [47, -17, 6, 0, 30], [44, -9, 6, -30, 0], [43, -2, 6, 6, 0]][i]], ...o }; };
const DEAD = (o = {}) => ({ lies: 1, hx: 27, hy: 14, b1: [2, -26], b2: [-14, -6], pt: 8, ro: -20, jw: 0.26, dr: 1.2, ey: 0, sw: 0, body: [-14, -20, 54, 20], pe: [[-22, -1.6, 10, 8], [44, -1.6, 9, -6], [50, -1.4, 4, 10], [18, -1.6, 14, 4]], ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, float(i, { ...Z, bl: S(i * 0.785) * 0.12, jw: [0.16, 0.16, 0.2, 0.26, 0.3, 0.26, 0.2, 0.16][i] })]) },
  cast: { tell: [2, 'heavy', 11, [22, -30]], sfx: { 0: 'growl', 3: 'swing', 4: 'smash' }, hit: { 4: [12, -36, 66, 18], 5: [12, -36, 66, 18] }, keys: [[5, coil(0.4, Z)], [5, { hx: 4, hy: 31, b1: [-18, -4], b2: [-18, 4], pt: -8, jw: 0.6 }], [15, { hx: 0, hy: 27, b1: [-18, 0], b2: [-20, 4], pt: -14, jw: 1, ey: 2, bl: 0.3 }], [3, lunge(0.35, 62, { jw: 1, ey: 2 })], [4, lunge(1, 62, { jw: 0.8, ey: 2, bl: -0.25 })], [4, lunge(1, 64, { jw: 0, hy: 27, bl: -0.25 })], [5, lunge(0.6, 62)], [6, lunge(0.2, 60)], [8, float(3, Z)]] },
  // out of its reach: it throws its head up and lobs a clot of itself
  spit: { tell: [1, 'glint', 14, [6, -56]], sfx: { 0: 'gasp', 2: 'squelch' }, keys: [[6, { hx: 6, hy: 33, b1: [-16, -6], b2: [-16, 6], pt: 14, jw: 0, bl: -0.3 }], [19, { hx: -2, hy: 34, b1: [-16, -4], b2: [-14, 14], pt: -48, jw: 0.1, bl: -0.4, ey: 2 }], [4, { hx: 12, hy: 42, b1: [-14, -16], b2: [-16, 4], pt: -20, jw: 1, bl: 0.4, ey: 2, cast: ['toss', 28, 46] }], [15, { hx: 13, hy: 39, b1: [-14, -14], b2: [-16, 2], pt: -4, jw: 0.6, bl: 0.2 }], [11, float(2, Z)]] },
  // new: thrown wide open, it breathes in, and everything goes to it; and its jaws come together
  breathe: { tell: [1, 'heavy', 50, [12, -48]], sfx: { 0: 'gasp', 3: 'whine', 6: 'whine' }, keys: [[6, { hx: 4, hy: 36, b1: [-15, -8], b2: [-14, 6], pt: 4, jw: 0.2, bl: 0.2, yaw: -30 }], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [6, WIDE(i)])] },
  snap: { sfx: { 0: 'smash' }, hit: { 1: [4, -44, 50, 40] }, keys: [[2, { hx: 14, hy: 38, b1: [-12, -14], b2: [-18, 0], pt: 6, jw: 1, bl: 0.4, ey: 2 }], [5, { hx: 37, hy: 31, b1: [-2, -26], b2: [-22, -8], pt: 12, jw: 0, bl: -0.5, ey: 2 }], [6, { hx: 32, hy: 29, b1: [-4, -26], b2: [-22, -10], pt: 18, jw: 0, bl: -0.3, ey: 1 }]] },
  // it has bitten off its own petals, and cannot get them down
  choke: { loop: true, sfx: { 1: 'gasp', 4: 'gasp' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [6, CHOKE(i)]) },
  guard: { sfx: { 0: 'step' }, keys: [[4, { hx: 3, hy: 30, b1: [-13, -6], b2: [-8, 12], pt: -52, bl: -0.66, jw: 0 }], [14, BUD()], [14, BUD({ hy: 22, bt: 2, ph: 2 })], [5, { hx: 4, hy: 32, b1: [-14, -6], b2: [-9, 10], pt: -42, bl: -0.62, jw: 0 }]] },
  jolt: { sfx: { 0: 'knock' }, keys: [[4, BUD({ hx: -5, hy: 21, bt: -17 })], [5, BUD({ hx: 3, bt: 9, ph: 2 })], [4, { hx: 4, hy: 32, b1: [-14, -6], b2: [-9, 10], pt: -42, bl: -0.62, jw: 0 }]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[5, { hx: -3, hy: 38, b1: [-14, -6], b2: [-12, 14], pt: -36, jw: 1, bl: 0.5, ey: 0, ph: 1, pe: [[22, -40, 8, 30, 20]] }], [6, { hx: 8, hy: 32, b1: [-16, -8], b2: [-16, 2], pt: 16, jw: 0.3, bl: -0.2, ey: 0, ph: 2, pe: [[26, -26, 8, -20, 20]] }]] },
  // its petals fall, one after another, and then its head
  death: { sfx: { 0: 'squeal', 3: 'squelch', 4: 'thud' }, keys: [[6, { hx: -4, hy: 41, b1: [-12, -8], b2: [-10, 18], pt: -56, jw: 1, bl: 0.9, ey: 0, pe: [[-20, -44, 6, 20, 10], [18, -52, 6, -20, 20]] }], [6, { hx: 4, hy: 39, b1: [-14, -12], b2: [-16, 2], pt: 0, jw: 0.8, bl: 0.4, dr: 0.6, ey: 0, ph: 1, pe: [[-22, -28, 8, -20, 10], [24, -38, 8, 30, 20], [34, -48, 4, 0]] }], [5, { hx: 18, hy: 26, b1: [-8, -28], b2: [-16, -12], pt: 34, jw: 0.6, dr: 1, ey: 0, ph: 2, pe: [[-22, -12, 9, 20, 10], [36, -20, 9, -20, 10], [44, -30, 4, 20]] }], [5, DEAD({ hy: 14, b1: [0, -30], jw: 0.4 })], [6, DEAD({ hy: 16, pt: 2 })], [40, DEAD()]] },
};
// a clot of it: a wet red drop with a torn petal behind
const clot = aimed('clot', 2, (L, q, i) => { L.poly([q(-9, i ? 2 : -2), q(-3, -2.4), q(-1, 2.4)], RD[2]); round(L, q, 1, 0, 3, RD[2]); round(L, q, 1.6, -0.4, 2, RD[3]); const [x, y] = q(1, 0); L.dot([x + 1, y - 2], RD[5]); L.dot([x + 2, y - 2], RD[5]); L.dot([x + 1, y - 1], RD[4]); });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { clot } });
