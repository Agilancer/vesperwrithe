// The Wardwright's movements, keyed on the figure of _wright.mjs. Skipped by tools/bake_packs.mjs.
// A clip is a list of keys, [pose, ticks, pictures on the way to it, how it is eased, its name]; the pictures between two keys are made
// here (a name in place of a pose: that same picture again), and the names go into the atlas (`key`), so that the fight counts from
// names and never from numbers. The hem of his robe, the ends of his sash, his sleeves and the plumb line are never keyed: `swing` runs
// them through every clip as what they are, cloth on a spring and a weight on a string, off what he really does.
import { P, solve, LEG } from './_wright.mjs';
const { sin, cos, max, min, PI, round } = Math, rad = PI / 180;
const EASE = { '': (t) => t, in: (t) => t * t, out: (t) => 1 - (1 - t) * (1 - t), io: (t) => t * t * (3 - 2 * t) }, STEPS = /^(two|hood|chain|plans|crack|smear|div|pb|gem|gN|gF|hN|hF|pN|dN|pF|dF)$/;
const mv = (x, y, t) => (typeof x === 'number' && typeof y === 'number' ? +(x + (y - x) * t).toFixed(2) : Array.isArray(x) && Array.isArray(y) && x.length === y.length ? x.map((v, i) => mv(v, y[i], t)) : y ?? null);
// a hand on its way from one thing to another goes there through the air
const HAND = [['gN', 'hN', 'aN'], ['gF', 'hF', 'aF']], mix = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = STEPS.test(k) ? b[k] : mv(a[k], b[k], t); for (const k of ['pN', 'dN', 'pF', 'dF']) o[k] = a[k] && b[k] ? mv(a[k], b[k], t) : b[k];
  for (const [g, h, w] of HAND) { const A = a[g] && a.div, B = b[g] && b.div; if (A && B && a[g][1] === b[g][1]) o[g] = mv(a[g], b[g], t); else if (A || B || a[h] || b[h]) { const at = (p) => { const q = solve(p)[w].wr; return [q[0], -q[1], q[2]]; }; o[g] = null; o[h] = mv(at(a), at(b), t); } } return o; };
export function clip(L, o = {}) {
  const d = [], p = [], key = {}, same = {}; let was = null;
  for (let [q, T, n = 1, ease = '', name] of L) { if (typeof q === 'string') { same[p.length] = key[q]; q = p[key[q]]; } for (let i = 1; i <= n; i++) { p.push(was && i < n ? { ...mix(was, q, EASE[ease](i / n)), smear: null } : q); d.push(max(1, round((T * i) / n) - round((T * (i - 1)) / n))); } was = q; if (name) key[name] = p.length - 1; }
  const c = swing({ d, p, key, loop: !!o.loop }, o.v || 0); for (const i in same) c.p[i] = c.p[same[i]]; return c;
}
// v: how fast the ground goes by under him in this clip (px a tick)
function swing(c, v = 0) {
  const X = c.p.map((p) => { const S = solve(p); return [S.pel.at(0, 0)[0], S.aN.wr[0]]; }), n = c.p.length; let s = 0, sv = 0, a = 0, av = 0, px = X[0][0], pt = X[0][1], pvt = v;
  for (let r = 0; r < (c.loop ? 5 : 1); r++) for (let i = 0; i < n; i++) { const nx = X[(i + 1) % n], end = !c.loop && i === n - 1, D = c.d[i];
    for (let k = 0; k < D; k++) { const t = end ? 0 : k / D, x = X[i][0] + (nx[0] - X[i][0]) * t, tx = X[i][1] + (nx[1] - X[i][1]) * t, vx = v + max(-9, min(9, x - px)), vt = v + max(-9, min(9, tx - pt)), acc = vt - pvt; px = x; pt = tx; pvt = vt;
      sv += (vx * 6.4 - s) * 0.045 - sv * 0.12; s += sv; av += -sin(a) * 0.05 - av * 0.05 - acc * 0.018 * cos(a); a += av; if (k === 0) c.p[i] = { ...c.p[i], sag: +max(-26, min(26, s)).toFixed(1), sw: +max(-40, min(40, a / rad)).toFixed(1) }; } }
  return c;
}
const half = (a, b, t = 0.5) => ({ ...mix(a, b, t), smear: null });

// ---------------------------------------------------------------- the Magister
// at rest: the compasses shut and set down before him, his far hand on them; the near one lies open at his side; he rides a little on the air
const FL = LEG + 1, I = P({ H: [52, FL, -18], hN: [-20, 121, 40], eN: [-0.4, -1, 0.6], cN: 0.2 }), I1 = P({ ...I, hip: [-5, 139], hov: 17, breath: 2, hd: 8, hN: [-20, 117, 40], ph: 1.4 }), I2 = P({ ...I, hip: [-3, 145], hov: 23, hN: [-18, 125, 41], ph: 2.6 });
// going: the compasses lifted clear, himself leant on the air
const G = P({ ...I, lean: 9, bend: 3, hd: 1, hip: [-6, 144], hov: 24, H: [50, FL + 14, -18], sa: 94, hN: [-34, 128, 40], toe: 62 }), G1 = P({ ...G, hip: [-6, 147], hov: 27, H: [50, FL + 17, -18], hN: [-36, 133, 40], ph: 2.2 });
// the shears: the pair of them taken up level, opened at the man; and shut
const OP = 14.5, LIFT = P({ ...I, hip: [-16, 136], hov: 14, lean: -4, bend: 6, hd: 6, twist: 10, hy: -12, H: [20, 146, -6], sa: 128, op: 5, gN: [-8, 0], gF: [36, 0], hN: null, eN: [-1, -0.2, 0.7], eF: [0.2, -1, -0.5] });
const SHEAR = P({ ...LIFT, hip: [-20, 126], hov: 5, lean: 12, bend: 16, hd: -10, twist: 6, hy: -8, H: [18, 86, -4], sa: 167, op: OP, gN: [-10, 0], gF: [30, 1], gem: 2, eN: [-1, 0.2, 0.8], eF: [0.1, -1, -0.4] }), SHEAR2 = P({ ...SHEAR, hip: [-26, 124], H: [10, 87, -4], op: OP + 2.5, hd: -14, lean: 8 });
// (shut, the points are in the stone, and stay where they are while he works at them)
const inFloor = (x, y) => ({ H: [x, y, -4], sa: 180 - Math.atan2(y + 3, Math.sqrt(LEG * LEG - (y + 3) ** 2)) / rad }), SNAP = P({ ...SHEAR, hip: [-6, 120], hov: 3, lean: 22, bend: 18, hd: -22, ...inFloor(40, 80), op: 1.4, gF: [30, 0], smear: 'snip' }), BIT = P({ ...SNAP, smear: null, gem: 1 }), TUG = P({ ...BIT, hip: [-13, 126], lean: 12, bend: 14, hd: -10, ...inFloor(40 + Math.sqrt(LEG * LEG - 83 * 83) - Math.sqrt(LEG * LEG - 97 * 97), 94) });
// striding: his hands on the head of them, a point down, and the other brought round past it. k: how far through the step
const SP = 16, SH = LEG * cos(SP * rad) + 0.6; export const PACE = 2 * LEG * sin(SP * rad);
const SETUP = P({ ...I, hip: [-6, 158], hov: 36, H: [48, SH, -6], sa: 90, op: SP, gN: [-9, 0], gF: [6, 0], hN: null, eN: [-0.6, -0.7, 0.9], eF: [0, -0.8, -0.8], hd: 12, bend: 8, gem: 2 });
const pace = (k) => P({ ...SETUP, sr: 180 * k, sa: 90 - 7 * sin(k * PI), cs: 90, H: [48, SH + 3 * sin(k * PI), -6], yaw: 32 + 16 * sin(k * 2 * PI), hip: [-6 + 4 * sin(k * 2 * PI), 158 + 5 * sin(k * PI)], hov: 36 + 5 * sin(k * PI), lean: 2 + 4 * sin(k * PI), hr: 5 * sin(k * 2 * PI), hy: -4 - 10 * sin(k * 2 * PI), ph: k * 6 });
const STICK = P({ ...SETUP, hip: [-12, 144], hov: 22, lean: 12, bend: 16, hd: 4, gem: 1 }), STICK2 = P({ ...STICK, hip: [-24, 146], hov: 24, lean: 2, bend: 12, hd: 0, H: [46, SH, -6] });
// and round: a point down under him, the other struck out; he goes with it bodily, facing the way he goes. f: how far round (degrees)
const RP = 17.6, RH = LEG * cos(RP * rad) + 0.6; export const RADIUS = 2 * LEG * sin(RP * rad);
const about = (f, o = {}) => { const g = f * rad, h = [cos(g) * RADIUS / 2, sin(g) * RADIUS / 2], T = [-sin(g), cos(g)], N = [-T[1], T[0]], B = 30, at = (s, u) => [N[0] * s * 0.9 - T[0] * 0.4, u, N[1] * s * 0.9 - T[1] * 0.4]; return P({ ...I, yaw: 90 + f, twist: 0, hy: 0, hip: [h[0] - T[0] * B, 168], zz: h[1] - T[1] * B, hov: 46, lean: 6 * T[0], bend: 6, hd: 10, H: [h[0], RH, h[1]], sa: 90, cs: 0, op: RP, sr: -f, gN: [-14, 0], gF: [0, 0], hN: null, eN: at(1, -0.5), eF: at(-1, -0.6), gem: 2, fan: 0.45, ph: f * 0.05, ...o }); };
// a line: the plumb-bob held out at the end of his arm and looked past; and the hand comes down
const CORD = P({ ...I, hip: [-10, 143], lean: -4, bend: 4, hd: 2, hN: [68, 214, 34], cN: 0.9, pb: 1, dN: [1, 0.2, 0.2], pN: [0, -1, 0.3], eN: [-0.2, -1, 0.5], gem: 1 }), CORD2 = P({ ...CORD, hip: [-14, 143], lean: -7, hd: -4, hN: [64, 222, 34], gem: 2 }), PLUCK = P({ ...I, hip: [2, 140], lean: 9, bend: 10, hd: 0, hN: [70, 132, 38], cN: 0.05, dN: [1, -0.5, 0.2], pN: [0.3, -1, 0.3], eN: [-0.4, -0.7, 0.8], gem: 2 }), AFTER = P({ ...PLUCK, hip: [-4, 141], lean: 4, bend: 8, hN: [46, 124, 40], gem: 1 });
// a cell: his forefinger goes up one side of it, along the top, down the other; and the fist shut on it. The far hand leans the compasses out of the way
const dr = (x, y, o = {}) => P({ ...I, H: [64, FL * 0.94, -32], sa: 71, gF: [26, 0], hN: [x, y, 40], cN: 0.45, dN: [0.7, 0.6, 0.2], pN: [-0.3, -0.6, 0.7], eN: [-0.4, -1, 0.5], hd: 4, gem: 2, ...o });
const D0 = dr(52, 138, { hip: [-4, 139], lean: 5, bend: 8 }), D1 = dr(46, 246, { hip: [-6, 145], lean: -3, bend: 0, hd: -8 }), D2 = dr(82, 240, { hip: [2, 144], lean: 5, bend: 2, hd: -6 }), D3 = dr(84, 136, { hip: [4, 139], lean: 9, bend: 10, hd: 6 }), FIST = dr(50, 190, { hip: [-6, 143], lean: -2, cN: 1, dN: [0.2, 1, 0.2], pN: [-1, 0, 0.3] });
// shut in: the compasses hugged to him, his head down behind his arms
const SHUT0 = P({ ...I, H: [46, FL + 6, 6], sa: 84, gN: [34, 0], gF: [10, 0], hN: null, eN: [-0.2, -0.9, 0.9], eF: [0.3, -0.7, -0.9], bend: 12, hd: 16, hip: [-8, 140], yaw: 44, gem: 2, look: 0.6 }), SHUT1 = P({ ...SHUT0, hip: [-9, 136], hov: 14, bend: 18, hd: 22, look: 0.3 });
const BURST = P({ ...I, yaw: 60, hip: [-6, 152], hov: 34, H: [58, FL + 34, -30], sa: 78, gF: [20, 0], hN: [-88, 250, 34], cN: 0, dN: [-0.5, 1, 0.2], pN: [-0.4, 0.3, 1], eN: [-0.9, -1, 0.3], lean: -10, bend: -6, hd: -14, gem: 2, fan: 0.6 });
// his ward broken in on him; and spent: hung on his own compasses
const FLUNG = P({ ...I, hip: [-24, 136], hov: 14, lean: -18, bend: -6, hd: -12, H: [44, FL + 8, -26], sa: 72, gF: [24, 0], hN: [-112, 220, 42], cN: 0, dN: [-0.6, 0.9, 0.3], pN: [0.3, 0.3, 1], eN: [-0.9, -1, 0.3], ang: -1, gem: 0, look: 1.3, fan: 0.4 });
const HANG = P({ ...I, hip: [-22, 120], hov: 4, lean: 14, bend: 24, hd: 18, H: [72, FL - 1, -6], sa: 84, gN: [34, 0], gF: [14, 0], hN: null, eN: [-0.5, -0.8, 0.8], eF: [0, -0.8, -0.8], ang: -1, gem: 0, look: 0.35 }), HANG1 = P({ ...HANG, hip: [-23, 116], hov: 2, bend: 30, hd: 24, breath: 3, look: 0.15 });
const REEL = P({ ...I, hip: [-20, 138], hov: 16, lean: -13, bend: 0, hd: -8, H: [44, FL + 4, -20], sa: 80, hN: [-46, 160, 44], cN: 0, dN: [-0.6, 0.2, 0.4], ang: -1, look: 0.4, gem: 0 });
// about: he comes round with his face to the eye; at `half` he is the other way about
const turns = (R, o = {}) => { const F = P({ ...R, yaw: 90, twist: 0, hy: 0, hip: [0, R.hip[1] + 26], hov: R.hov + 24, H: [0, R.H[1] + 6, 44], sa: 90, sr: 90, gF: [14, 0], eF: [-1, -0.4, 0.4], hN: [-34, 150, 0], eN: [-1, -0.6, 0.2], ...o.mid }), A = P({ ...half(R, F, 0.45), hy: 14, ...o.a }), B = P({ ...half(R, F, 0.8), hy: 6, ...o.b }); return clip([[A, 4, 1, '', 'a'], [B, 3, 1, '', 'b'], [F, 4, 1, '', 'half'], ['b', 3], ['a', 4]]); };
// when he is found: at work, bent to a small circle, his back half to the door; he finishes it before he looks up
const small = (f, o = {}) => P({ ...I, hip: [-16, 124], hov: 4, lean: 18, bend: 28, hd: 22, H: [78 + 9 * cos(f * rad), LEG * cos(6 * rad), -6], sa: 88, op: 6, sr: f, gN: [30, 0], gF: [12, 0], hN: null, eN: [-0.5, -0.8, 0.8], eF: [0, -0.8, -0.8], look: 0.25, ...o });
const LOOKUP = P({ ...small(360), hd: -4, look: 1, bend: 24 }), RISE = P({ ...I, hip: [-6, 150], hov: 30, H: [54, FL + 20, -18], hd: -4, hN: [-30, 150, 44], cN: 0, eN: [-1, -0.6, 0.6], gem: 2, look: 1.2 });

const paces = (T, n = 8) => { const p = [], d = []; for (let i = 0; i < n; i++) { p.push(pace(i / n)); d.push(i ? T : T + 4); } return swing({ p, d, key: {}, loop: true }, PACE / (T * n + 4)); };
const rounds = (T, X = {}) => { const L = [[half(P({ ...I, ...X }), about(0, X), 0.5), 6, 1], [about(0, X), 8, 1, 'out', 'open'], [about(0, { ...X, bend: 10, hd: 16, hov: 40, hip: [about(0).hip[0], 162] }), 16, 1, '', 'held']]; for (let f = 24; f < 360; f += 24) L.push([about(f, X), T, 1, '', f === 24 ? 'go' : f === 192 ? 'mid' : undefined]); L.push([about(360, { ...X, bend: 12, hd: 14 }), 10, 1, '', 'done'], [half(about(0, X), P({ ...I, ...X }), 0.5), 7, 1, '', 'shut']); return clip(L); };
export const CLIPS = {
  idle: clip([[I, 13, 1], [half(I, I1), 9], [I1, 13, 1], [half(I1, I, 0.6), 9], [half(I, I2, 0.8), 13], [half(I2, I, 0.6), 9]], { loop: 1 }),
  glide: clip([[G, 10, 1], [half(G, G1), 8], [G1, 10, 1], [half(G1, G), 8]], { loop: 1, v: 1.5 }),
  turn: turns(I),
  snip: clip([[LIFT, 9, 2, 'out'], [SHEAR, 11, 2, 'out', 'open'], [SHEAR2, 16, 1, '', 'held'], [half(SHEAR2, SNAP, 0.6), 2, 1], [SNAP, 4, 1, '', 'hit'], [BIT, 14, 1, '', 'stuck'], [TUG, 8, 1, '', 'tug'], ['stuck', 7], ['tug', 8], [LIFT, 8, 1, '', 'free'], [I, 8, 1]]),
  setup: clip([[half(I, SETUP), 7, 1], [SETUP, 20, 1, '', 'held']]), stride: paces(2),
  stick: clip([[STICK, 9, 1, '', 'stuck'], [STICK2, 9, 1, '', 'tug'], ['stuck', 7], ['tug', 9], ['stuck', 7], ['tug', 8], [half(STICK2, I), 7, 1], [I, 7, 1]]),
  round: rounds(2),
  rule: clip([[half(I, CORD, 0.6), 7, 1], [CORD, 13, 1, '', 'up'], [CORD2, 20, 1, '', 'held'], [half(CORD2, PLUCK, 0.6), 2, 1], [PLUCK, 9, 1, '', 'pluck'], [AFTER, 12, 1, '', 'after'], [I, 10, 1]]),
  cell: clip([[D0, 10, 2, 'out', 's0'], [half(D0, D1), 6, 1], [D1, 8, 1, '', 's1'], [half(D1, D2), 6, 1], [D2, 8, 1, '', 's2'], [half(D2, D3), 6, 1], [D3, 10, 1, '', 's3'], [FIST, 12, 1, 'in', 'fist'], [half(FIST, I), 8, 1, '', 'after'], [I, 8, 1]]),
  ward: clip([[half(I, SHUT0), 6, 1], [SHUT0, 8, 1, '', 'in'], [SHUT1, 9, 1, '', 'w0'], [half(SHUT1, SHUT0), 9, 1, '', 'w1']]), burst: clip([[BURST, 14, 1, '', 'burst'], [half(BURST, HANG, 0.6), 7, 1], [HANG, 8, 1]]),
  broken: clip([[FLUNG, 14, 1, '', 'hit'], [half(FLUNG, HANG, 0.55), 6, 1], [HANG, 10, 1]]),
  spent: clip([[HANG, 12, 1], [half(HANG, HANG1), 7], [HANG1, 12, 1], [half(HANG, HANG1), 7]], { loop: 1 }),
  up: clip([[half(HANG, I, 0.5), 8, 1], [I, 8, 1]]),
  reel: clip([[REEL, 12, 1, '', 'hit'], [half(REEL, I, 0.5), 7, 1], [I, 6, 1]]),
  intro: clip([[small(0), 9, 1, '', 'work'], ...[60, 120, 180, 240, 300].map((f) => [small(f), 7, 1]), [small(360), 14, 1], [LOOKUP, 22, 1, '', 'look'], [half(LOOKUP, RISE), 9, 1], [RISE, 18, 1, '', 'rise'], [I, 12, 1]]),
};
void max;

// ---------------------------------------------------------------- the old man
const X2 = { two: 1, hood: 0, chain: 0, crack: 1 }, two = (p, o = {}) => ({ ...p, ...X2, ...o });
// nothing is for show now: higher off the floor, his head out before him, the near hand up and crooked
const J = two(I, { hip: [-8, 152], hov: 30, lean: 6, bend: 12, hd: -10, H: [62, FL + 6, -22], sa: 84, hN: [24, 178, 52], cN: 0.42, dN: [0.75, 0.7, 0.2], pN: [-0.3, 0.5, 0.8], eN: [-0.9, -0.8, 0.5], ang: 1 }), J1 = P({ ...J, hip: [-9, 149], hov: 27, bend: 15, hd: -13, breath: 2, hN: [26, 172, 52], jaw: 6, ph: 1.4 }), J2 = P({ ...J, hip: [-7, 155], hov: 33, hN: [23, 184, 52], cN: 0.6, ph: 2.6 });
const K = two(G, { hip: [-10, 154], hov: 34, lean: 16, bend: 8, hd: -14, H: [60, FL + 20, -22], sa: 84, hN: [-40, 150, 44], cN: 0.4, jaw: 8 }), K1 = P({ ...K, hip: [-10, 158], hov: 38, H: [60, FL + 24, -22], hN: [-42, 156, 44], ph: 2.2 });
// the eye: his hand to his temple, his head put back; and out of his brow
const AIM = two(I, { hip: [-14, 152], hov: 30, lean: -8, bend: 0, hd: 4, H: [44, FL + 10, -30], sa: 98, hN: [10, 236, 36], cN: 0.6, dN: [0.2, 1, 0.1], pN: [-0.6, 0.2, 0.6], eN: [0.2, -0.7, 0.9], brow: 1, gem: 2 }), AIM2 = P({ ...AIM, hip: [-18, 150], lean: -11, hd: 8, brow: 2 }), RAY = two(I, { hip: [-4, 150], hov: 28, lean: 9, bend: 8, hd: 6, H: [58, FL + 2, -30], sa: 82, hN: [-26, 176, 44], cN: 0, dN: [-0.5, -0.3, 0.6], pN: [-0.2, -0.6, 0.8], eN: [-1, -0.2, 0.4], brow: 2, gem: 2, jaw: 14 }), RAY1 = P({ ...RAY, hip: [-7, 151], lean: 7, jaw: 20 }), DIM = P({ ...RAY, brow: 0, jaw: 8, hd: 20, bend: 16, gem: 0, hN: [16, 214, 40], cN: 0.7, dN: [0.3, 0.9, 0.2], pN: [-0.7, 0, 0.5], eN: [0, -0.8, 0.8] });
// at half his life: the hand flies to the porcelain; it goes from under it; the hood with it; and he looks
const FACE = P({ ...I, hip: [-18, 138], hov: 16, lean: -6, bend: 12, hd: 14, hN: [30, 208, 34], cN: 0.35, dN: [0.1, 1, 0], pN: [-1, 0, 0.4], eN: [0.3, -0.8, 0.8], crack: 0.35, ang: -1, H: [46, FL + 4, -24], sa: 84, look: 0.5, gem: 0 }), FACE1 = P({ ...FACE, crack: 0.7, bend: 18, hd: 20, hip: [-20, 134], hr: 6 }), FACE2 = P({ ...FACE, crack: 1, hr: -6, hd: 10, bend: 14 });
const OFF = two(BURST, { hip: [-12, 134], hov: 12, hd: -18, jaw: 26, brow: 0, yaw: 48, gem: 2, H: [58, FL + 14, -30], hN: [-80, 236, 34], eN: [-0.9, -1, 0.3] }), OPENS = P({ ...OFF, brow: 1, hd: -8, jaw: 10, lean: 0, bend: 6, hip: [-14, 130], hov: 10, hN: [-78, 222, 38] }), WIDE = P({ ...OPENS, brow: 2, hd: -12, jaw: 24, lean: 14, bend: 18, hip: [-16, 128], hov: 8, H: [66, FL + 6, -28], hN: [-66, 206, 46] });
// the end: down on the floor for the first time. A last circle; it will not close; the compasses go from him, and he bows over it
const KN = two(I, { hip: [-14, 66], hov: 0, lean: 8, bend: 14, hd: 8, ang: -1, gem: 0, brow: 0.6, toe: 0 }), D_A = two(FLUNG, { hip: [-18, 146], hov: 24, jaw: 24, brow: 2, H: [48, FL + 10, -26] }), D_B = two(HANG, { hip: [-14, 116], hov: 0, jaw: 10, brow: 1 });
const dro = (f, o = {}) => P({ ...KN, H: [62 + 14 * cos(f * rad), LEG * cos(9 * rad), 4], sa: 90, op: 9, sr: f, gN: [40, 0], gF: [58, 0], hN: null, lean: 14, bend: 18, hd: 10, eN: [-0.7, -0.6, 0.8], eF: [-0.1, -0.7, -0.8], ...o });
const SLIP = P({ ...dro(230), sa: 72, H: [70, 162, 4], op: 5, hd: 2, jaw: 8 }), GONE = P({ ...KN, div: 0, gN: null, gF: null, hN: [56, 70, 34], hF: [60, 74, -20], cN: 0.1, cF: 0.1, dN: [1, -0.1, 0.1], pN: [0, 1, 0.2], eN: [-0.6, -0.8, 0.7], eF: [-0.2, -0.8, -0.7], lean: 16, bend: 20, hd: 26 }), BOW = P({ ...GONE, flat: 0.5, hip: [-18, 58], lean: 40, bend: 34, hd: 22, hN: [74, 9, 34], hF: [80, 8, -20], dN: [1, 0, 0.1], dF: [1, 0, -0.1], pN: [0, -1, 0], pF: [0, -1, 0], brow: 0.3, eN: [-0.4, 0.4, 0.9], eF: [-0.2, 0.4, -0.9] }), REST = P({ ...BOW, plans: 0, flat: 1, hip: [-22, 50], lean: 50, bend: 38, hd: 20, hN: [76, 6, 38], hF: [84, 6, -22], brow: 0 });
export const CLIPS2 = {
  idle: clip([[J, 10, 1], [half(J, J1), 7], [J1, 10, 1], [half(J1, J, 0.6), 7], [half(J, J2, 0.8), 10], [half(J2, J, 0.6), 7]], { loop: 1 }),
  glide: clip([[K, 8, 1], [half(K, K1), 6], [K1, 8, 1], [half(K1, K), 6]], { loop: 1, v: 2 }),
  turn: turns(J, { mid: { hN: [-40, 166, 10] } }),
  snip: clip([[two(LIFT), 7, 2, 'out'], [two(SHEAR), 9, 2, 'out', 'open'], [two(SHEAR2, { jaw: 8 }), 14, 1, '', 'held'], [half(two(SHEAR2), two(SNAP), 0.6), 2, 1], [two(SNAP, { jaw: 20 }), 4, 1, '', 'hit'], [two(BIT, { jaw: 10 }), 12, 1, '', 'stuck'], [two(TUG, { jaw: 16 }), 8, 1, '', 'tug'], ['stuck', 6], ['tug', 7], [two(LIFT), 7, 1, '', 'free'], [J, 8, 1]]),
  setup: clip([[half(J, two(SETUP)), 6, 1], [two(SETUP, { jaw: 8 }), 16, 1, '', 'held']]), stride: ((c) => ({ ...c, p: c.p.map((q) => two(q, { jaw: 8 })) }))(paces(1.75 | 0 || 1)),
  stick: clip([[two(STICK, { jaw: 12 }), 9, 1, '', 'stuck'], [two(STICK2, { jaw: 20 }), 9, 1, '', 'tug'], ['stuck', 7], ['tug', 9], ['stuck', 7], ['tug', 8], [half(two(STICK2), J), 7, 1], [J, 7, 1]]),
  round: rounds(2, { ...X2, jaw: 6 }),
  rule: clip([[half(J, two(CORD), 0.6), 6, 1], [two(CORD), 11, 1, '', 'up'], [two(CORD2), 21, 1, '', 'held'], [half(two(CORD2), two(PLUCK), 0.6), 2, 1], [two(PLUCK, { jaw: 18 }), 9, 1, '', 'pluck'], [two(AFTER, { jaw: 6 }), 11, 1, '', 'after'], [J, 9, 1]]),
  cell: clip([[two(D0), 8, 2, 'out', 's0'], [half(two(D0), two(D1)), 5, 1], [two(D1), 7, 1, '', 's1'], [half(two(D1), two(D2)), 5, 1], [two(D2), 7, 1, '', 's2'], [half(two(D2), two(D3)), 5, 1], [two(D3), 9, 1, '', 's3'], [two(FIST, { jaw: 20 }), 12, 1, 'in', 'fist'], [half(two(FIST), J), 8, 1, '', 'after'], [J, 8, 1]]),
  eye: clip([[half(J, AIM, 0.6), 7, 1], [AIM, 12, 1, '', 'aim'], [AIM2, 14, 1, '', 'held'], [half(AIM2, RAY), 2, 1], [RAY, 4, 1, '', 'ray'], [RAY1, 4, 1, '', 'ray1'], ['ray', 4], ['ray1', 4], [DIM, 16, 1, '', 'dim'], [half(DIM, J), 8, 1], [J, 8, 1]]),
  ward: clip([[half(J, two(SHUT0)), 5, 1], [two(SHUT0), 7, 1, '', 'in'], [two(SHUT1), 8, 1, '', 'w0'], [half(two(SHUT1), two(SHUT0)), 8, 1, '', 'w1']]), burst: clip([[two(BURST, { jaw: 26 }), 14, 1, '', 'burst'], [half(two(BURST), two(HANG), 0.6), 7, 1], [two(HANG), 8, 1]]),
  broken: clip([[two(FLUNG, { jaw: 22 }), 14, 1, '', 'hit'], [half(two(FLUNG), two(HANG), 0.55), 6, 1], [two(HANG, { jaw: 10 }), 10, 1]]),
  spent: clip([[two(HANG, { jaw: 8 }), 12, 1], [half(two(HANG), two(HANG1)), 7], [two(HANG1, { jaw: 14 }), 12, 1], [half(two(HANG), two(HANG1)), 7]], { loop: 1 }),
  up: clip([[half(two(HANG), J, 0.5), 7, 1], [J, 8, 1]]),
  reel: clip([[two(REEL, { jaw: 20 }), 11, 1, '', 'hit'], [half(two(REEL), J, 0.5), 7, 1], [J, 6, 1]]),
  crack: clip([[REEL, 9, 1, '', 'hit'], [half(REEL, FACE), 5, 1], [FACE, 16, 1, '', 'hand'], [FACE1, 5, 1, '', 'c1'], [FACE2, 5, 1], ['c1', 5], [FACE2, 5, 1, '', 'c2'], ['c1', 4], ['c2', 8], [OFF, 24, 1, '', 'off'], [OPENS, 16, 1, '', 'opens'], [WIDE, 22, 1, '', 'wide'], [half(WIDE, J), 9, 1], [J, 9, 1]]),
  death: clip([[D_A, 16, 1, '', 'hit'], [half(D_A, D_B, 0.6), 8, 1], [D_B, 10, 1, '', 'down'], [half(D_B, KN, 0.7), 7, 1], [dro(0), 12, 1, '', 'kneel'], ...[40, 80, 120, 160, 200].map((f, i) => [dro(f), 9 + i * 2, 1, '', i ? undefined : 'draw']), [dro(230, { hd: 4 }), 16, 1, '', 'stop'], [SLIP, 8, 1, '', 'slip'], [GONE, 20, 1, '', 'gone'], [half(GONE, BOW, 0.5), 9, 1], [BOW, 14, 1, '', 'bow'], [REST, 20, 1, '', 'rest']]),
};
