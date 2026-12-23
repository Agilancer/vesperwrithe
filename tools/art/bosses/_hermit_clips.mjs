// The Slough Hermit's movements, keyed on the figure of _hermit.mjs. Skipped by tools/bake_packs.mjs.
// A clip is a list of keys, [pose, ticks, pictures on the way to it, how it is eased, its name]; the pictures between are made
// here (a name in place of a pose: that same picture again), and the names go into the atlas (`key`), so that the fight counts from names and never from numbers.
// Its lamp, the weed that hangs from it and its long feelers are never keyed: `swing` runs them through every clip as what they
// are, off what its stern and its face really do.
import { P, solve } from './_hermit.mjs';
const { sin, cos, max, min, PI, round } = Math, rad = PI / 180;
const EASE = { '': (t) => t, in: (t) => t * t, out: (t) => 1 - (1 - t) * (1 - t), io: (t) => t * t * (3 - 2 * t) }, STEPS = /^(house|lit|lg|only|smear|cl|deep|chain)$/;
const mv = (x, y, t) => (typeof x === 'number' && typeof y === 'number' ? +(x + (y - x) * t).toFixed(2) : Array.isArray(x) && Array.isArray(y) && x.length === y.length ? x.map((v, i) => mv(v, y[i], t)) : y ?? null);
const mix = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = STEPS.test(k) ? b[k] : mv(a[k], b[k], t); return o; };
export function clip(L, o = {}) {
  const d = [], p = [], key = {}, same = {}; let was = null;
  for (let [q, T, n = 1, ease = '', name] of L) { if (typeof q === 'string') { same[p.length] = key[q]; q = p[key[q]]; } for (let i = 1; i <= n; i++) { p.push(was && i < n ? { ...mix(was, q, EASE[ease](i / n)), smear: null } : q); d.push(max(1, round((T * i) / n) - round((T * (i - 1)) / n))); } was = q; if (name) key[name] = p.length - 1; }
  const c = swing({ d, p, key, loop: !!o.loop }, o.v || 0); for (const i in same) c.p[i] = c.p[same[i]]; return c;
}
// v: how fast the ground goes by under it in this clip (px a tick)
function swing(c, v = 0) {
  const X = c.p.map((p) => { const S = solve(p), a = p.house === 2 ? S.h.at(-100, 0) : S.h.at(-176, 100), f = S.B.at(44, 4), k = (p.spin || 0) * rad; return [a[0] * cos(k) - a[2] * sin(k), f[0] * cos(k) - f[2] * sin(k), f[1]]; }), n = c.p.length; let s = 0, sv = 0, a = 0, av = 0, l = 0, lv = 0, px = X[0][0], pf = X[0][1], ph = X[0][2], pvt = v;
  for (let r = 0; r < (c.loop ? 5 : 1); r++) for (let i = 0; i < n; i++) { const nx = X[(i + 1) % n], end = !c.loop && i === n - 1, D = c.d[i];
    for (let k = 0; k < D; k++) { const t = end ? 0 : k / D, x = X[i][0] + (nx[0] - X[i][0]) * t, f = X[i][1] + (nx[1] - X[i][1]) * t, h = X[i][2] + (nx[2] - X[i][2]) * t, vx = v + max(-9, min(9, x - px)), vf = v + max(-9, min(9, f - pf)), vh = max(-9, min(9, h - ph)), acc = vx - pvt; px = x; pf = f; ph = h; pvt = vx;
      sv += (vx * 4 - s) * 0.05 - sv * 0.13; s += sv; lv += (vf * 0.12 - vh * 0.1 - l) * 0.06 - lv * 0.16; l += lv; av += -sin(a) * 0.034 - av * 0.055 - acc * 0.016 * cos(a); a += av; if (k === 0) c.p[i] = { ...c.p[i], sw: +max(-26, min(26, s)).toFixed(1), al: +max(-0.7, min(0.8, l)).toFixed(2), ls: +max(-40, min(40, (a / rad) * -1)).toFixed(1) }; } }
  return c;
}

const half = (a, b, t = 0.5) => ({ ...mix(a, b, t), smear: null });
// a loop of a few keys, each with the picture between it and the next
const loopy = (L, D) => L.flatMap((p, i) => [[p, D], [half(p, L[(i + 1) % L.length]), D]]);
// the turn: it goes round on its own feet away from the eye, its house coming by behind it, and at `half` it is the other way about
const turns = (R, o = {}) => clip([...[-38, -80, -122].map((d, i) => [{ ...R, spin: d, smear: null, b: [R.b[0] - 16, R.b[1] + 5], gN: [R.gN[0] - 22, R.gN[1] + 14, R.gN[2]], f: R.f.map(([x, l], j) => [x * 0.8, (i + j) % 2 ? 11 : 0]), ...o }, i === 1 ? 4 : 3, 1, '', ['a', 'b', 'half'][i]]), ['b', 4], ['a', 3]]);

// ---------------------------------------------------------------- the two of it: in the barge, and in the bell
const HB = { house: 2, hp: 26, hr: 0, hx: -2, hh: 4 };
// at rest, its great claw laid out before it on the boards
const rest = (h) => [P({ ...h }), P({ ...h, b: [62, 70.4], mx: 1.6, eN: [18, 16], eF: [2, -8], gN: [136, 48.6, 62], gF: [150, 79, -14], oF: 0.42, an: 22 }), P({ ...h, b: [61, 69.4], mx: -1, eN: [16, 20], eF: [0, -14], gN: [135.6, 48, 62], gF: [150, 80, -14], oF: 0.24, oN: 0.27, an: 25 }), P({ ...h, b: [61.6, 70.8], mx: 1, eN: [10, 12], eF: [8, -14], gN: [136, 49.2, 62], gF: [150, 79, -14], oF: 0.32, an: 23 })];
// its walk: four pointed feet, two on the ground while two come forward, high-kneed; the claws carried off the boards
const LEN = 58, WALK = 8; export const STEP = LEN / 0.56 / WALK;
const foot = (t) => { t = ((t % 1) + 1) % 1; if (t < 0.56) return [LEN / 2 - (LEN * t) / 0.56, 0]; const k = (t - 0.56) / 0.44; return [-LEN / 2 + LEN * (k * k * (3 - 2 * k)), sin(k * PI) * 22 + 1]; };
const F0 = [106, -6, 132, 22], go = (h, n, o = {}) => Array.from({ length: n }, (_, i) => { const t = i / n, f = F0.map((x, j) => { const q = foot(t + [0, 0.5, 0.5, 0][j] + (j === 1 || j === 3 ? 0.06 : 0)); return [x - 2 + q[0] * (o.k || 1), q[1] * (o.up || 1)]; }), c = cos(t * 4 * PI), s = sin(t * 2 * PI); return P({ ...h, b: [62 + 1.5 * s, 73 - 2.6 * c], bp: 8 + 1.6 * sin(t * 4 * PI), hp: (h.hp ?? 15) + 1.6 * sin(t * 4 * PI + 0.8), hr: (h.hr ?? 9) + 3.4 * s, gN: [134 + 5 * s, 62 - 3 * c, 60], aN: -16 + 3 * s, oN: 0.16, gF: [148 - 5 * s, 86 - 3 * c, -14], aF: -18, eN: [14 + 3 * c, 14], eF: [6 - 3 * c, -12], mx: s * 1.4, f, ...(o.f ? o.f(t, s, c) : {}) }); });

// ---------------------------------------------------------------- what it does in either house
const wide = [[124, 0], [-22, 0], [146, 0], [8, 0]];
export const moves = (h) => {
  const R = P(h), Q = (o) => P({ ...h, ...o }), hp0 = h.hp ?? 15;
  // the thrust: low, the great claw drawn back beside its face and gaping; then all of it goes in after the claw
  const T0 = Q({ b: [34, 60], bp: -2, hp: hp0 - 6, gN: [84, 66, 66], aN: -4, sN: 10, oN: 0.95, kN: [-0.8, 0.5, 0.7], gF: [122, 64, -30], aF: -30, f: wide, eN: [26, 10], eF: [20, -10], an: 40 }), T0b = { ...T0, b: [30, 58], gN: [78, 65, 66], oN: 1.05 };
  const T1 = Q({ b: [70, 58], bp: 6, hp: hp0, gN: [146, 48, 58], aN: -7, sN: 4, oN: 0.9, kN: [0, 0.5, 1], gF: [142, 62, -32], aF: -16, f: wide, smear: null, an: 10 }), T2 = Q({ b: [98, 54], bp: 10, hp: hp0 + 5, gN: [208, 25, 40], aN: -2, sN: 0, oN: 0.4, kN: [0, 0.4, 1], gF: [168, 52, -34], aF: -4, kF: [0.2, -1, -0.2], f: wide, eN: [30, 8], eF: [24, -8], an: 4 }), T3 = { ...T2, smear: null, oN: 0, b: [96, 53], gN: [204, 25, 40] };
  // the slam: up on its hind feet with its house propped behind it, both claws over its head
  const S0 = Q({ b: [44, 56], bp: 14, hp: hp0 - 4, gN: [118, 40, 64], aN: -28, oN: 0.1, gF: [124, 46, -24], aF: -40, f: wide }), S1 = Q({ b: [44, 104], bp: -40, hp: h.house === 2 ? 0 : -8, hh: -4, gN: [78, 188, 52], aN: 78, sN: 10, oN: 0.6, kN: [-0.4, 0.8, 0.8], gF: [116, 182, -24], aF: 64, oF: 0.6, f: [[104, 34], [-20, 0], [128, 42], [8, 0]], eN: [30, 14], eF: [26, -14], an: 50 }), S1b = { ...S1, b: [42, 106], gN: [72, 191, 52], aN: 84, gF: [112, 186, -24] };
  const S2 = Q({ b: [64, 88], bp: -10, hp: hp0 - 8, gN: [150, 148, 54], aN: 20, oN: 0.3, gF: [152, 140, -20], aF: 14, f: [[124, 10], [-20, 0], [144, 12], [8, 0]] }), S3 = Q({ b: [84, 56], bp: 24, hp: hp0 + 14, hh: 6, gN: [168, 36, 52], aN: -24, oN: 0, gF: [172, 34, -14], aF: -26, oF: 0, kF: [0, 1, 0], f: wide, eN: [34, 10], eF: [28, -10], smear: [{ q: [[96, 296], [170, 262], [226, 196], [258, 116], [268, 46]], w: 18, from: 0.3 }] }), S4 = { ...S3, smear: null, b: [82, 57], hp: hp0 + 8 }, S5 = { ...S4, b: [66, 60], bp: 14, hp: hp0 + 2, eN: [2, 26], eF: [-6, -22], ey: 1.2 }, S6 = { ...S4, b: [72, 66], bp: 4, hp: hp0 };
  // the grab: up along its own claw, to whoever has got above it
  const G0 = Q({ b: [48, 58], bp: 2, hp: hp0 - 6, gN: [100, 48, 66], aN: -30, oN: 0.1, f: wide, an: 34 }), G1 = Q({ b: [42, 60], bp: -10, hp: hp0 - 8, hh: 0, gN: [92, 96, 56], aN: 78, sN: 10, oN: 1.0, kN: [-0.6, -0.6, 1], gF: [128, 60, -26], aF: -10, f: wide, eN: [-10, 14], eF: [-16, -12], an: 60 }), G1b = { ...G1, b: [38, 56], gN: [86, 88, 56], aN: 82, oN: 1.12 };
  const G2 = Q({ b: [74, 108], bp: -36, hp: hp0 - 14, hh: -2, gN: [152, 178, 36], aN: 56, oN: 0.9, kN: [0.6, 0.2, 1], gF: [146, 106, -26], aF: 24, f: wide, eN: [-4, 12], eF: [-10, -12], smear: [{ q: [[84, 118], [104, 176], [140, 226], [186, 250]], w: 14, from: 0.2 }] }), G3 = { ...G2, smear: null, oN: 0, gN: [153, 175, 36], aN: 52 };
  return { R, Q, T0, T0b, T1, T2, T3, S0, S1, S1b, S2, S3, S4, S5, S6, G0, G1, G1b, G2, G3 };
};
const A = moves({}), B = moves(HB), I1 = rest({}), I2 = rest(HB);
const thrust = (M) => clip([[M.T0, 12, 2, 'out', 'back'], [M.T0b, 19, 1, '', 'held'], [M.T1, 2, 1], [M.T2, 4, 1, '', 'hit'], [M.T3, 9, 1, '', 'shut'], [M.R, 14, 3, 'io']]);
const grab = (M) => clip([[M.G0, 6, 1, '', 'low'], [M.G1, 9, 2, 'out', 'up'], [M.G1b, 13, 1, '', 'held'], [M.G2, 4, 1, '', 'hit'], [M.G3, 11, 1, '', 'shut'], [M.R, 14, 2, 'io']]);
const slam = (M) => clip([[M.S0, 6, 1, '', 'low'], [M.S1, 10, 2, 'out', 'up'], [M.S1b, 15, 1, '', 'held'], [M.S2, 3, 1], [M.S3, 4, 1, '', 'hit'], [M.S4, 9, 1, '', 'in'], [M.S5, 9, 1, '', 'pull'], ['in', 9], ['pull', 9, 1, '', 'pull2'], [M.S6, 6, 1, '', 'free'], [M.R, 10, 2, 'io']]);

// ---------------------------------------------------------------- only in the barge
// the round: up as high as its legs go, and the barge comes right round it, over the head of anyone who has crouched
const W0 = A.Q({ b: [50, 60], bp: 12, hp: 10, gN: [104, 44, 58], aN: -50, oN: 0, gF: [116, 52, -26], aF: -56, oF: 0, f: [[96, 0], [-14, 0], [116, 0], [10, 0]] }), W1 = A.Q({ b: [40, 100], bp: 18, hp: 27, hr: 2, gN: [84, 66, 56], aN: -66, oN: 0, kN: [0.6, 0.6, 1], gF: [98, 72, -24], aF: -70, oF: 0, f: [[78, 0], [-20, 0], [92, 0], [-2, 0]], eN: [30, 14], eF: [24, -14] }), W1b = { ...W1, b: [38, 102], hp: 29, spin: 12 };
const spun = (d, i) => ({ ...W1, spin: d, hp: 7, hr: 0, hh: 10, b: [36, 82], f: W1.f.map(([x, l], j) => [x * 0.9, (i + j) % 2 ? 9 : 0]), smear: null });
const W2 = A.Q({ b: [44, 72], bp: 12, hp: 18, gN: [116, 40, 60], aN: -40, oN: 0.3, gF: [126, 50, -20], aF: -50, oF: 0.5, f: wide, eN: [-14, 34], eF: [26, -30], ey: 1.25 }), W3 = { ...W2, b: [52, 68], eN: [24, 6], eF: [-14, -34], hr: 4 };
// shut in: it goes back into the barge with the great claw for a door. The eyes come out over the top of the claw to see who is there
const U0 = A.Q({ b: [36, 64], bp: 4, hx: 26, hh: 2, hp: 10, hr: 6, gN: [86, 62, 52], aN: 30, oN: 0, kN: [-0.4, 0.2, 1], gF: [100, 66, -20], aF: 40, oF: 0, f: [[88, 0], [2, 0], [96, 0], [20, 0]], ey: 0.6 }), U1 = A.Q({ b: [-14, 62], bp: 0, hx: 82, hh: 0, hp: 1, hr: 5, lg: 0, gN: [60, 22, 66], aN: 66, sN: 34, rN: 20, oN: 0, kN: [-1, -0.8, 0.8], gF: [42, 40, -26], aF: 84, oF: 0, kF: [-1, 0, -0.4], ey: 0, an: 50 }), U2 = { ...U1, b: [12, 65], hx: 56, ey: 2.1, eN: [4, 12], eF: [-4, -10] }, U3 = { ...U2, b: [18, 66], hx: 50, ey: 2.2, eN: [30, 14], eF: [20, -8] }, U4 = { ...U1, b: [-11, 63], hx: 80, hp: 2, hr: 3 };
// startled: it has come right out in front, its claws anyhow and its eyes crossed
const D0 = A.Q({ b: [58, 66], bp: -14, hp: 8, gN: [128, 118, 62], aN: 60, oN: 0.9, kN: [0.5, 0.2, 1], gF: [140, 124, -20], aF: 70, oF: 0.9, f: wide, ey: 1.5, eN: [-20, 30], eF: [40, -30], an: 60 }), D1 = A.Q({ b: [66, 48], bp: 16, hp: 14, gN: [140, 24, 66], aN: -8, oN: 0.7, gF: [150, 26, -8], aF: -8, oF: 0.7, f: [[136, 0], [-30, 0], [158, 0], [0, 0]], ey: 1.2, eN: [44, 30], eF: [-20, -30], an: 0 }), D2 = { ...D1, b: [66, 50], eN: [-14, 34], eF: [46, -26], oN: 0.5, oF: 0.85, an: 6 };
// and at half its life the barge goes to pieces on its back
const K0 = A.Q({ b: [70, 66], bp: 20, hp: 22, hr: 16, gN: [140, 40, 60], aN: -30, f: wide, eN: [-10, 26], eF: [-14, -26], ey: 1.4 }), K1 = { ...K0, b: [66, 74], bp: -6, hp: 6, hr: -6, gN: [136, 70, 60], aN: 10, oN: 0.8, gF: [150, 100, -14], aF: 40, oF: 0.8 };
const BARE = { house: 0 }, tl = (k = 0, up = 0) => [[-6, 84 + up], [-38, 74 + up + k], [-34, 40 + up + k], [-2, 36 + up + k * 0.5]];
const N0 = P({ ...BARE, b: [92, 60], bp: 18, tl: [[34, 88], [-4, 110], [-34, 96], [-44, 70]], gN: [168, 40, 60], aN: 20, oN: 1, gF: [178, 60, -14], aF: 40, oF: 1, f: [[150, 0], [24, 0], [170, 0], [50, 0]], ey: 1.6, eN: [-24, 34], eF: [-20, -34], an: 60 }), N1 = P({ ...BARE, b: [70, 64], bp: 4, tl: tl(0), gN: [136, 70, 60], aN: 30, oN: 0.6, gF: [146, 90, -14], aF: 40, oF: 0.6, ey: 1.6, eN: [-34, 10], eF: [-40, -10], an: 40 });
// it runs, its great claw out before it and the other one waving over its head
const RUN = go({ ...BARE }, 6, { k: 1.15, up: 1.3, f: (t, s, c) => ({ tl: tl(5 * c, 4 * s), b: [66 + 2 * s, 74 - 4 * c], bp: -10, gN: [132 + 7 * s, 66 + 5 * c, 62], aN: -2 + 9 * s, oN: 0.7 + 0.3 * c, kN: [0.3, 0.3, 1], gF: [116 - 8 * s, 134 - 6 * c, -28], aF: 82 - 12 * s, oF: 0.7 - 0.3 * c, ey: 1.5, eN: [-30, 14 + 6 * c], eF: [-36, -14 + 6 * c], an: 40 }) });
const BK = [P({ ...BARE, b: [70, 70], bp: 14, tl: [[8, 92], [-26, 82], [-52, 58], [-58, 34]], gN: [134, 56, 62], aN: -10, oN: 0.4, gF: [146, 80, -14], f: wide, ey: 1.3, eN: [-30, 20], eF: [-36, -20] }), P({ ...BARE, b: [66, 64], bp: 20, tl: [[6, 82], [-22, 62], [-46, 42], [-50, 28]], gN: [130, 44, 62], aN: -20, oN: 0.3, gF: [144, 60, -14], f: wide, ey: 1.3, eN: [-36, 24], eF: [-40, -20] })];

// ---------------------------------------------------------------- only in the bell
// into it: the tail goes up in at the mouth, it heaves, and the chain comes down with it
const DN = [P({ ...HB, b: [66, 64], bp: 20, hb: [-50, 30, 0, 90], tl: [[6, 82], [-24, 58], [-46, 36]], gN: [130, 44, 62], aN: -20, oN: 0.3, gF: [144, 60, -14], f: wide, ey: 1.2, eN: [-36, 24], eF: [-40, -20] }), P({ ...HB, b: [74, 58], bp: 26, hb: [-34, 48, 0, 106], tl: [[12, 80], [-14, 68]], gN: [140, 34, 62], aN: -30, oN: 0, gF: [150, 44, -14], aF: -40, f: wide, ey: 0.8, eN: [20, 24], eF: [16, -20] }), P({ ...HB, b: [56, 84], bp: -20, hp: 4, hh: 0, gN: [112, 140, 58], aN: 70, oN: 1, kN: [0.4, 0, 1], gF: [128, 146, -20], aF: 70, oF: 1, f: wide, ey: 1.3, eN: [6, 20], eF: [2, -20], an: 60 })];
// the toll: the bell on the end of its tail, up, over, and down on its crown in front
const Z0 = P({ ...HB, b: [54, 60], bp: 10, hb: [-26, 66, 0, 176], tl: [[20, 78], [-6, 74]], gN: [120, 36, 66], aN: -34, oN: 0, gF: [132, 42, -22], aF: -40, oF: 0, f: wide }), Z1 = P({ ...HB, b: [62, 58], bp: 20, hb: [-20, 192, 0, 112], tl: [[8, 108], [-24, 146]], gN: [128, 34, 66], aN: -36, oN: 0, gF: [140, 40, -22], aF: -40, oF: 0, f: wide, eN: [30, 12], eF: [24, -12] }), Z1b = { ...Z1, hb: [-30, 195, 0, 118], tl: [[4, 110], [-30, 149]] };
const Z2 = P({ ...HB, b: [64, 60], bp: 18, hb: [78, 244, 0, 48], tl: [[14, 124], [20, 200]], gN: [126, 36, 66], aN: -36, oN: 0, gF: [138, 42, -22], aF: -40, oF: 0, f: wide }), Z3 = { ...Z2, hb: [164, 196, 0, 0], tl: [[24, 142], [84, 208]] };
const Z4 = P({ ...HB, b: [66, 56], bp: 16, hb: [196, 90, -6, -46], tl: [[34, 142], [122, 168]], gN: [114, 38, 70], aN: -50, oN: 0, gF: [122, 44, -30], aF: -50, oF: 0, f: wide, eN: [34, 12], eF: [30, -12], smear: [{ q: [[70, 344], [174, 332], [256, 280], [294, 204], [300, 128], [288, 64]], w: 22, from: 0.34 }] }), Z5 = { ...Z4, smear: null, hb: [198, 88, -6, -42], eN: [-16, 30], eF: [44, -30], ey: 1.3 }, Z6 = { ...Z5, hb: [195, 91, -6, -49], eN: [40, -6], eF: [-10, -34] };
const Z7 = P({ ...HB, b: [58, 66], bp: 6, hb: [96, 216, 0, 40], tl: [[14, 132], [40, 194]], gN: [122, 40, 66], aN: -40, oN: 0, gF: [136, 48, -22], aF: -40, oF: 0, f: wide });
// under the bell: it is let down over the whole of it. Struck, it rings
const under = (x, h, a, o = {}) => P({ ...HB, b: [0, 42], bp: 0, yaw: 40, lg: 0, cl: 0, hb: [x, h, 0, a], tl: null, chain: 0, ey: 0, ...o });
const V0 = P({ ...HB, b: [40, 52], bp: 0, hb: [-12, 150, 0, 116], tl: [[2, 84], [-16, 112]], gN: [92, 40, 60], aN: 40, oN: 0, kN: [-0.4, 0.2, 1], gF: [100, 46, -24], aF: 44, oF: 0, f: [[80, 0], [-6, 0], [92, 0], [8, 0]], ey: 0.5 }), V1 = under(0, 3, 90), V2 = under(-3, 5, 93.5), V3 = under(3, 5, 86.5), V4 = under(-6, 16, 97, { ey: 1.1, b: [18, 22], eN: [40, 20], eF: [44, -10] });
const V5 = P({ ...HB, b: [6, 44], bp: 0, yaw: 40, lg: 0, hb: [-2, 40, -14, 92], tl: null, chain: 0, gN: [96, 30, 44], aN: -4, sN: 0, oN: 0.7, kN: [0, 0.6, 1], gF: [-88, 30, 24], aF: 184, sF: 0, oF: 0.8, kF: [0, 0.8, 1], ey: 0.8, eN: [30, 20], eF: [30, -14] }), V6 = { ...V5, gN: [100, 28, 44], oN: 0, gF: [-94, 28, 24], oF: 0, hb: [-2, 34, -14, 90] };
const VM = P({ ...HB, b: [22, 46], bp: 0, yaw: 36, hb: [-7, 72, 0, 104], tl: [[0, 62], [-7, 88]], gN: [68, 30, 54], aN: 30, oN: 0, kN: [-0.4, 0.2, 1], gF: [74, 34, -24], aF: 34, oF: 0, f: [[54, 0], [-8, 0], [62, 0], [4, 0]], ey: 0.2 }), V6b = { ...V6, b: [-14, 38], gN: [74, 24, 40], gF: [-74, 26, 24], ey: 0, hb: [-1, 30, -10, 90] }, V5a = { ...V5, gN: [70, 28, 44], oN: 0.3, gF: [-62, 28, 24], oF: 0.3, hb: [-4, 36, -8, 95] };
const Y0 = P({ ...HB, b: [60, 50], bp: 14, hb: [-10, 88, 0, 128], tl: [[22, 72], [6, 84]], gN: [138, 24, 66], aN: -8, oN: 0.7, gF: [150, 26, -8], aF: -8, oF: 0.7, f: [[136, 0], [-30, 0], [158, 0], [0, 0]], ey: 1.3, eN: [44, 30], eF: [-20, -30], an: 0 }), Y1 = { ...Y0, b: [60, 52], hb: [-14, 90, 0, 134], eN: [-14, 34], eF: [46, -26], oN: 0.5, oF: 0.85, an: 6 };
// the end of it: the bell splits, its legs go, and it draws itself in for the last time and leaves its claw on the step
const E0 = P({ ...HB, b: [50, 92], bp: -34, hp: 2, gN: [92, 160, 58], aN: 70, oN: 1, kN: [0.2, 0.2, 1], gF: [118, 160, -20], aF: 60, oF: 1, f: [[110, 20], [-20, 0], [132, 26], [8, 0]], ey: 1.6, eN: [-20, 30], eF: [-26, -30], an: 60, crack: 0.25 }), E1 = P({ ...HB, b: [62, 74], bp: 6, hp: 28, gN: [134, 62, 62], aN: -20, oN: 0.6, gF: [148, 84, -14], aF: -10, oF: 0.5, ey: 1.3, eN: [30, 30], eF: [-10, -30], crack: 0.6 });
const E2 = P({ ...HB, b: [66, 44], bp: 12, hb: [26, 54, 0, 168], tl: [[34, 50], [30, 52]], gN: [142, 24, 64], aN: -6, oN: 0.5, gF: [154, 26, -8], aF: -8, oF: 0.5, f: [[142, 0], [-36, 0], [164, 0], [-6, 0]], ey: 0.9, eN: [60, 34], eF: [56, -30], an: 0, crack: 1 }), E3 = P({ ...HB, b: [40, 40], bp: 6, hb: [38, 60, 0, 195], tl: [[20, 48], [28, 52]], lg: 0, gN: [112, 24, 58], aN: -4, oN: 0.35, gF: [120, 30, -10], aF: -8, oF: 0.4, ey: 0.5, eN: [60, 20], eF: [60, -20], an: -46, crack: 1 }), E4 = P({ ...HB, b: [0, 44], bp: 0, hb: [44, 60, 0, 195], tl: null, lg: 0, gN: [86, 22, 48], aN: -3, oN: 0.22, kN: [0, 0.6, 1], gF: [66, 30, -14], aF: 0, oF: 0.1, ey: 0, an: -74, crack: 1 });

export const CLIPS = {
  idle: clip(loopy(I1, 8), { loop: 1 }),
  walk: clip(go({}, WALK).map((p) => [p, 6]), { loop: 1, v: STEP / 6 }), thrust: thrust(A), slam: slam(A), grab: grab(A),
  shut: clip([[U0, 8, 1, '', 'in'], [U1, 8, 1, '', 'shut'], [U4, 40, 1, '', 'hold']]), knock: clip([[U4, 4, 1], [U1, 8, 1]]), open: clip([[U0, 7, 1, '', 'out'], [A.R, 9, 1]]),
};
const SWING = clip([[W0, 7, 1, '', 'low'], [W1, 12, 2, 'out', 'up'], [W1b, 14, 1, '', 'held'], [spun(-34, 0), 3, 1, '', 'go'], [spun(-78, 1), 3, 1], [spun(-122, 0), 3, 1], [spun(-166, 1), 3, 1, '', 'front'], [spun(-200, 0), 3, 1], [spun(-240, 1), 3, 1], [spun(-284, 0), 3, 1], [spun(-326, 1), 3, 1, '', 'home'], [W2, 12, 1, '', 'dizzy'], [W3, 14, 1, '', 'dizzy2'], [A.R, 14, 2, 'io']]);
// out of the barge, one way or another (these go with the loose pieces)
export const CLIPS3 = {
  peep: clip([[U1, 4, 1], [U2, 26, 1, '', 'out'], [U3, 26, 1, '', 'look'], [U1, 5, 1, '', 'back']]),
  daze: clip([[D0, 12, 2, 'out', 'up'], [D1, 10, 1, '', 'down'], [half(D1, D2), 5, 1, '', 'mid'], [D2, 9, 1, '', 'two'], ['mid', 5], ['down', 9], ['mid', 5], ['two', 9, 1, '', 'last'], [A.R, 14, 2, 'io']]),
  break: clip([[half(A.R, K0), 4], [K0, 6, 1, '', 'struck'], [half(K0, K1, 0.4), 3, 1, '', 'on'], [half(K0, K1, 0.8), 3, 1, '', 'near'], [K1, 5, 1, '', 'crack'], ['near', 3], ['on', 3], ['struck', 5, 1, '', 'crack2'], ['on', 3], ['near', 3], ['crack', 4], [N0, 10, 1, '', 'burst'], [N1, 12, 2, 'io', 'bare']]),
  run: clip(RUN.map((p) => [p, 4]), { loop: 1, v: 5 }), back: clip([[half(RUN[0], BK[0], 0.4), 3], [half(RUN[0], BK[0], 0.75), 3], [BK[0], 6, 1, '', 'tail'], [BK[1], 10, 2, 'io', 'up']]), turnbare: turns(N1, { an: 60 }), turn: turns(A.R), swing: SWING,
};
export const CLIPS2 = {
  idle: clip(loopy(I2, 7), { loop: 1 }),
  walk: clip(go(HB, WALK).map((p) => [p, 5]), { loop: 1, v: STEP / 5 }), thrust: thrust(B), slam: slam(B), grab: grab(B),
  don: clip([[DN[0], 8, 1, '', 'in'], [DN[1], 14, 2, 'io', 'heave'], [DN[2], 16, 2, 'out', 'up'], [B.R, 12, 2, 'io']]),
  toll: clip([[Z0, 7, 1, '', 'low'], [Z1, 11, 2, 'out', 'up'], [Z1b, 24, 1, '', 'held'], [Z2, 3, 1], [Z3, 2, 1], [Z4, 4, 1, '', 'hit'], [Z5, 8, 1, '', 'ring'], [Z6, 8, 1, '', 'turn'], ['ring', 9], ['turn', 10, 1, '', 'ring2'], [Z7, 9, 2, 'io', 'free'], [B.R, 10, 2, 'io']]),
  shut: clip([[V0, 7, 1, '', 'up'], [VM, 4], [V1, 5, 1, '', 'shut'], [V1, 40, 1, '', 'hold']]), knock: clip([[V2, 4, 1, '', 'ring'], [V3, 4, 1], ['ring', 4], [V1, 6, 1]]),
  claws: clip([[V4, 25, 2, 'out', 'peep'], [V5a, 2], [V5, 4, 1, '', 'hit'], [V6, 13, 1, '', 'snap'], [V6b, 4], [V1, 5], [VM, 4], [V0, 6, 1, '', 'lift'], [B.R, 12, 2, 'io']]), lift: clip([[VM, 5], [V0, 7], [B.R, 12, 2, 'io']]),
  daze: clip([[VM, 3], [V0, 5, 1, '', 'up'], [Y0, 10, 1, '', 'down'], [half(Y0, Y1), 5, 1, '', 'mid'], [Y1, 9, 1, '', 'two'], ['mid', 5], ['down', 9], ['mid', 5], ['two', 9, 1, '', 'last'], [B.R, 14, 2, 'io']]), turn: turns(B.R),
  death: clip([[E0, 12, 2, 'out', 'struck'], [E1, 24, 2, 'io', 'sway'], [E2, 12, 1, 'in', 'drop'], [E3, 30, 2, 'io', 'creep'], [E4, 30, 2, 'io', 'in'], [{ ...E4, gN: [88, 20, 48], oN: 0.3 }, 12, 1, '', 'last']]),
};
