// The Row Warden's movements, keyed on the figure of _warden.mjs. Skipped by tools/bake_packs.mjs.
// A clip is a list of keys, [pose, ticks, pictures on the way to it, how it is eased, its name]; the pictures between two keys are
// made here, and the names go into the atlas (`key`), so that the fight counts from names and never from numbers.
// The coat's skirts and the lantern are not keyed at all: `swing` runs both through every clip as what they are, a weight of
// cloth on a spring and a lamp on a ring, off what his hips and the head of the crook really do.
// All of it is in the world's own heights: in a grave his soles are far below nought and his hips are at the brim.
import { P, solve } from './_warden.mjs';
import { V } from './_solid.mjs';
const { sin, cos, max, min, PI, round } = Math, rad = PI / 180;
const EASE = { '': (t) => t, in: (t) => t * t, out: (t) => 1 - (1 - t) * (1 - t), io: (t) => t * t * (3 - 2 * t) }, STEPS = /^(lead|lamp|lit|two|spade|load|flat|deep|smear|sw|tail|eye|mud|half|rip|hot)$/;
const mix = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; o[k] = STEPS.test(k) ? y : typeof x === 'number' && typeof y === 'number' ? +(x + (y - x) * t).toFixed(2) : Array.isArray(x) && Array.isArray(y) && x.length === y.length ? x.map((v, i) => +(v + (y[i] - v) * t).toFixed(2)) : y ?? null; } return o; };
export function clip(L, o = {}) {
  const d = [], p = [], key = {}; let was = null;
  for (const [q, T, n = 1, ease = '', name] of L) { for (let i = 1; i <= n; i++) { p.push(was && i < n ? { ...mix(was, q, EASE[ease](i / n)), smear: null } : q); d.push(max(1, round((T * i) / n) - round((T * (i - 1)) / n))); } was = q; if (name) key[name] = p.length - 1; }
  return swing({ d, p, key, loop: !!o.loop }, o.v || 0);
}
// v: how fast the ground goes by under him in this clip (px a tick)
function swing(c, v = 0) {
  const X = c.p.map((p) => { const S = solve(p), a = (90 + p.pa) * rad, u = V.unit([cos(a), -sin(a), -0.05]); return [S.pel.at(0, 0)[0], V.add(S.ch.at(-22, 16, -8), u, 126)[0]]; }), n = c.p.length; let s = -v * 0, sv = 0, a = 0, av = 0, px = X[0][0], pt = X[0][1], pvt = v;
  for (let r = 0; r < (c.loop ? 5 : 1); r++) for (let i = 0; i < n; i++) { const nx = X[(i + 1) % n], end = !c.loop && i === n - 1, D = c.d[i];
    for (let k = 0; k < D; k++) { const t = end ? 0 : k / D, x = X[i][0] + (nx[0] - X[i][0]) * t, tx = X[i][1] + (nx[1] - X[i][1]) * t, vx = v + max(-9, min(9, x - px)), vt = v + max(-9, min(9, tx - pt)), acc = vt - pvt; px = x; pt = tx; pvt = vt;
      sv += (vx * 5.2 - s) * 0.045 - sv * 0.13; s += sv; av += -sin(a) * 0.03 - av * 0.05 - acc * 0.013 * cos(a); a += av; if (k === 0) { c.p[i] = { ...c.p[i], sag: +max(-30, min(30, s)).toFixed(1), ls: +max(-34, min(34, (a / rad) * -1)).toFixed(1) }; } } }
  return c;
}

// ---------------------------------------------------------------- the sexton
// at rest: both hands on the head of the spade, his weight on it, the lantern behind him
const I = P({}), I1 = P({ hip: [-12, 128], bend: 34, breath: 2, g: [56, 138, 10], hd: -21 }), BIG = { lead: 'N', l: 62, d: 44 };
const HEFT = P({ ...BIG, g: [48, 142, 26], sa: -46, hip: [-16, 127], bend: 28 });
// (over his head and down behind it: his arms are up beside the hood and never before his face, and the blade hangs at his back, where all of it is seen)
const UP = P({ ...BIG, lead: 'N', l: 62, d: 34, g: [-14, 236, 22], sa: 150, hip: [-14, 126], lean: 2, bend: 22, twist: 4, hd: -20, fN: [-38, 0], fF: [26, 0], eN: [-0.5, 0.9, 0.7], eF: [0.6, 0.9, -0.8] }), UP2 = P({ ...UP, g: [-24, 226, 24], sa: 190, hip: [-22, 122], lean: -3, bend: 24, hd: -18 });
const DOWN = P({ ...BIG, g: [74, 206, 12], sa: 34, hip: [-4, 120], lean: 12, bend: 24, fN: [-38, 0], fF: [30, 0] });
const ARC = [[-80, 300], [-24, 340], [60, 326], [130, 262], [166, 170], [168, 84], [150, 10]];
const HIT = P({ ...BIG, g: [80, 82, 16], sa: -46, hip: [6, 105], lean: 22, bend: 40, hd: -30, fN: [-42, 0], fF: [34, 0], tN: -16, smear: ARC, sw: 20 });
const IN = P({ ...HIT, smear: null, g: [80, 80, 16] }), LEV = P({ ...HIT, smear: null, g: [70, 66, 16], sa: -34, hip: [-4, 106], lean: 18, bend: 38 });
const WIND = P({ ...BIG, g: [-10, 104, 36], sa: -7, cs: 172, flat: 1, hip: [-22, 114], yaw: 30, twist: 26, hy: -30, lean: 12, bend: 32, hd: -26, fN: [-42, 0], fF: [26, 0], eN: [-0.9, 0.1, 0.5], eF: [0.5, -0.8, 0.5] });
const MID = P({ ...BIG, g: [42, 90, 58], sa: -12, cs: 72, flat: 1, hip: [-6, 112], twist: 6, hy: -10, lean: 18, bend: 36, hd: -30, fN: [-42, 0], fF: [30, 0], smear: [[-120, 84], [-60, 66], [10, 55], [70, 52]], sw: 20 });
const SLAP = P({ ...BIG, g: [84, 82, 22], sa: -13, cs: 8, flat: 1, hip: [6, 108], twist: -12, hy: 10, lean: 18, bend: 36, hd: -30, fN: [-42, 0], fF: [34, 0], tN: -14, smear: [[-60, 66], [10, 52], [90, 46], [150, 48], [186, 55]], sw: 25 }), SLAP2 = P({ ...SLAP, smear: null, cs: -26, g: [82, 88, 4], twist: -20 });
// a shovelful: the point set in, the boot on the tread, in it goes, back on the haft, and up and over
const SET = P({ ...BIG, l: 74, d: 40, g: [74, 124, 22], sa: -94, hip: [-6, 128], bend: 34, fN: [-26, 0], fF: [22, 0] }), TREAD = P({ ...SET, fN: [62, 58], hip: [4, 132], kN: [1, 0.3], bend: 26 }), PUSH = P({ ...SET, g: [78, 84, 22], sa: -88, fN: [68, 22], hip: [18, 112], bend: 38, kN: [1, 0.3] });
const PRY = P({ ...BIG, g: [58, 66, 24], sa: -32, hip: [-12, 104], lean: 12, bend: 44, hd: -34, fN: [-30, 0], fF: [34, 0] }), LIFT = P({ ...PRY, load: 1, g: [54, 84, 26], sa: -12, hip: [-16, 108] }), HEAVE = P({ ...BIG, g: [66, 164, 24], sa: 48, hip: [0, 124], lean: 2, bend: 18, twist: 10, hd: -16, fN: [-34, 0], fF: [34, 0], tN: -12, load: 0, smear: [[150, 40], [172, 80], [174, 140], [154, 200], [130, 236]], sw: 11 }), OVER = P({ ...HEAVE, smear: null, g: [50, 186, 22], sa: 84, hip: [2, 127], lean: -2 });
// the crook drawn off his shoulder and swung out before him, the lantern at the end of it over the ground: whoever is under it sees
const ONE = { lead: 'N', d: 0, g: [58, 138, 26] }, REACH = P({ ...ONE, hF: [-20, 226, -30], cF: 0.8, lean: 2, bend: 24, hd: -22 }), TAKE = P({ ...ONE, pa: -14, ps: 0.5, pb: 0.6, hF: [24, 214, -30], lean: 4, bend: 26 }), HOLD = P({ ...ONE, pa: -52, ps: 1, pb: 1, hF: [66, 188, -34], lean: 4, bend: 26, hd: -24, hip: [-10, 130] }), CALL = P({ ...HOLD, lit: 1, pa: -56, hd: -30, hip: [-8, 131] });
// down in a grave: his belt is at the brim of it. D: a pose as if he stood on the ground, let down so far
const DP = 112, D = (o, z = DP) => { const q = P(o), dn = (v) => v && [v[0], v[1] - z, ...v.slice(2)]; return { ...q, hip: dn(q.hip), fN: dn(q.fN), fF: dn(q.fF), g: dn(q.g), hN: dn(q.hN), hF: dn(q.hF), deep: 1 }; };
export const down = (b = {}) => ({
  in: [D({ ...b, ...BIG, l: 92, d: 24, g: [62, 170, 24], sa: 42, hip: [2, 124], fN: [-26, 0], fF: [20, 4], bend: 22 }, 30), D({ ...b, ...BIG, l: 98, d: 18, g: [74, 134, 24], sa: -16, hip: [0, 112], bend: 34, hd: -30 })],
  dig: [D({ ...b, ...BIG, l: 104, d: 13, g: [76, 114, 22], sa: -80, hip: [2, 118], lean: 16, bend: 40, hd: -34 }), D({ ...b, ...BIG, l: 100, d: 17, g: [74, 120, 24], sa: -58, hip: [-6, 116], lean: 14, bend: 42, hd: -34, load: 1 }), D({ ...b, ...BIG, g: [58, 178, 24], sa: 44, hip: [0, 128], lean: 2, bend: 20, hd: -18, smear: [[122, 40], [150, 78], [152, 116], [132, 160]], sw: 10 }), D({ ...b, ...BIG, g: [44, 192, 22], sa: 78, hip: [0, 129], lean: 0, bend: 18, hd: -20 })],
  // the edge has come in on him: he hangs by his arms on the spade laid across the mouth of it
caught: [[118, 8, 32, -22, 0, 14], [112, 12, 40, -8, -6, 4], [124, 2, 26, -32, 8, 22]].map(([h, lean, bend, hd, hy, jaw], i) => D({ ...b, lead: 'F', l: 40, d: 62, g: [84, 134, 8], sa: 3 - i, hip: [-14, h + 4], lean, bend, hd, hy, hr: [0, 5, -4][i], jaw: b.two ? jaw : 0, eF: [0.5, -0.4, -1], eN: [-0.5, -0.2, 1] }, 128)),
});
const G1 = down(), POST = { l: 104, d: 13, lead: 'F', sa: -87, eN: [-0.8, -0.5, 0.8], eF: [-0.2, -0.9, -0.6] }, UPOUT = (b) => [P({ ...b, ...POST, deep: 1, g: [60, 138, 12], hip: [2, 44], fN: [-24, -74], fF: [40, 0], tF: 8, lean: 10, bend: 40, hd: -34, kF: [1, 0.6] }), P({ ...b, ...POST, deep: 1, g: [60, 138, 12], hip: [8, 94], fN: [-22, -24], fF: [40, 0], lean: 12, bend: 38, hd: -32, kF: [1, 0.4] }), P({ ...b, ...POST, g: [59, 138, 11], hip: [-2, 120], fN: [-10, 14], fF: [28, 0], tN: -20, lean: 9, bend: 35, hd: -24 })];
const U1 = UPOUT({});
// his walk: the spade on his near shoulder, that hand low on the haft of it, the other arm swinging; long, slow, from the hip
const WALK = 12, LEN = 63;
export const STEP = (LEN * 2) / WALK;
const foot = (t) => { t = ((t % 1) + 1) % 1; if (t < 0.5) { const k = t / 0.5; return [LEN / 2 - LEN * k, 0, k < 0.12 ? 12 : k > 0.8 ? -(k - 0.8) * 90 : 0]; } const k = (t - 0.5) / 0.5; return [-LEN / 2 + LEN * (k * k * (3 - 2 * k)), sin(k * PI) * 15 + 1, -24 + 40 * k]; };
const stroll = (f) => Array.from({ length: WALK }, (_, i) => { const t = i / WALK, a = foot(t + 0.04), b = foot(t + 0.54), s = cos(t * 2 * PI); return P({ fN: [a[0] - 4, a[1]], tN: a[2], fF: [b[0] + 4, b[1]], tF: b[2], hip: [-4 - 2 * sin(t * 4 * PI), 126 - 3.4 * cos(t * 4 * PI)], twist: 4 - 8 * s, ...f(s, t) }); });
const W1 = stroll((s, t) => ({ lean: 8, bend: 29 + 1.5 * cos(t * 4 * PI), lead: 'N', g: [36, 150 - 2 * cos(t * 4 * PI), 32], sa: 148 + 2 * sin(t * 4 * PI), l: 66, d: 0, hF: [18 + 30 * s, 98 + 6 * s * s, -34], cF: 0.35, eF: [-0.6, -0.8, -0.5] }));
export const CLIPS = {
  idle: clip([[I, 14, 1], [I1, 14, 2, 'io'], [I1, 8, 1], [I, 14, 2, 'io']], { loop: 1 }),
  walk: { ...swing({ d: Array(WALK).fill(6), p: W1, key: {}, loop: true }, STEP / 6) },
  chop: clip([[HEFT, 8, 2, 'io'], [P({ ...HEFT, lead: 'F', d: 40, g: [62, 196, 10], sa: 62, hip: [-16, 128], bend: 20 }), 5, 1], [UP, 8, 2, 'out', 'up'], [UP2, 12, 2, 'io', 'held'], [DOWN, 2, 1], [HIT, 4, 1, '', 'hit'], [IN, 16, 1, '', 'stuck'], [LEV, 14, 2, 'io', 'pry'], [IN, 6, 1], [LEV, 8, 1, '', 'free'], [HEFT, 9, 2, 'io'], [I, 7, 2, 'io']]),
  slap: clip([[HEFT, 6, 1], [WIND, 14, 3, 'out', 'back'], [P({ ...WIND, hip: [-26, 112], twist: 31, cs: 180 }), 14, 1, '', 'held'], [MID, 2, 1], [SLAP, 4, 1, '', 'hit'], [SLAP2, 12, 1, '', 'past'], [HEFT, 12, 2, 'io'], [I, 7, 1, 'io']]),
  fling: clip([[SET, 7, 1], [TREAD, 9, 2, 'io', 'tread'], [PUSH, 7, 1, '', 'in'], [PRY, 7, 1], [LIFT, 12, 1, '', 'lift'], [HEAVE, 4, 1, '', 'throw'], [OVER, 12, 1], [HEFT, 10, 2, 'io'], [I, 6, 1]]),
  call: clip([[REACH, 9, 2, 'io'], [TAKE, 6, 1, '', 'take'], [HOLD, 12, 2, 'io', 'up'], [CALL, 34, 2, '', 'green'], [HOLD, 6, 1], [TAKE, 7, 1], [REACH, 6, 1], [I, 7, 2, 'io']]),
  sink: clip([[PUSH, 7, 1, '', 'cut'], [LIFT, 5, 1], [HEAVE, 4, 1, '', 'toss'], [OVER, 5, 1], [G1.in[0], 9, 2, 'in'], [G1.in[1], 7, 1, '', 'in'], [G1.dig[0], 6, 1]]),
  dig: clip([[G1.dig[0], 11, 1, '', 'stab'], [G1.dig[1], 13, 2, 'io', 'load'], [G1.dig[2], 4, 1, '', 'throw'], [G1.dig[3], 10, 1], [G1.dig[0], 10, 2, 'io']], { loop: 1 }),
  caught: clip([[G1.caught[1], 7, 1, '', 'hit'], [G1.caught[0], 12, 2, 'io', 'hang'], [G1.caught[2], 11, 1, '', 'pull'], [G1.caught[1], 11, 1, '', 'slip']]),
  climb: clip([[G1.in[1], 6, 1], [U1[0], 9, 1, '', 'lip'], [U1[1], 7, 1], [U1[2], 7, 1, '', 'out'], [I, 10, 2, 'io']]),
};
// half his life gone: the crook comes over his head so hard that the lantern leaves it. It breaks on the ground before him, and what
// was in it goes where it likes
const HAFTED = { lead: 'N', d: 0, g: [56, 138, 10], l: 107, sa: -88 }, REACHED = P({ ...HAFTED, hF: [-20, 226, -30], cF: 0.8, lean: 2, bend: 24, hd: -22 });
// (from here on the spade stands by itself, where he has let go of it: both his hands are wanted)
const FREE = { ...HAFTED, eF: [-0.2, -0.6, -1] }, JERK = P({ ...FREE, pa: 8, ps: 0.5, pb: 1, pg: 40, hF: [0, 236, -26], hN: [-22, 214, 26], cN: 1, eN: [-0.6, 0.6, 0.8], eF: [0.5, 0.9, -0.8], hip: [-20, 124], lean: -4, bend: 20, hd: -22, fN: [-38, 0], fF: [26, 0] }), JERK2 = P({ ...JERK, pa: 26, hF: [-8, 232, -26], hN: [-34, 204, 26], hip: [-25, 121], lean: -7 });
const THROWN = P({ ...FREE, pa: -46, ps: 1, pb: 1, pg: 26, hF: [66, 226, -20], hN: [44, 214, 26], hip: [-6, 120], lean: 8, bend: 24, hd: -24, fN: [-38, 0], fF: [32, 0], eN: [-0.5, 0.9, 0.8], eF: [0.6, 0.6, -1] });
const BROKE = P({ ...THROWN, lamp: 3, pa: -122, hF: [84, 104, -14], hN: [66, 116, 26], hip: [4, 104], lean: 20, bend: 40, hd: -32, fN: [-42, 0], fF: [34, 0], tN: -14, eN: [-0.6, -0.5, 1], eF: [0.2, -0.8, -1], hot: 1, smear: [[-40, 330], [40, 330], [110, 290], [158, 220], [178, 130], [174, 24]], sw: 20 }), BROKE2 = P({ ...BROKE, smear: null, hip: [2, 105], bend: 41 });
const SEE = P({ ...HAFTED, lamp: 0, hip: [-14, 120], lean: 10, bend: 38, hd: -20, hN: [46, 116, 34], hF: [62, 122, -24], cN: 0.2, cF: 0.2, eN: [-0.7, -0.7, 0.8], eF: [-0.1, -0.8, -1], pN: [-0.7, 0.3, 0.3], pF: [-0.7, 0.3, 0.3] });
const LETGO = P({ ...SEE, hip: [-4, 110], lean: 16, bend: 42, hd: -30, hN: [62, 106, 30], hF: [80, 102, -22], fN: [-38, 0], fF: [30, 0] });
// it has him by the face: his hands go to the wrappings, and pull; the light comes out from under them
const CLUTCH = P({ ...SEE, lit: 1, hip: [-22, 121], lean: 2, bend: 27, hd: -6, hN: [24, 190, 32], hF: [42, 194, -20], cN: 0.9, cF: 0.9, eN: [-0.4, -1, 0.9], eF: [0.6, -0.8, -1] }), CLUTCH2 = P({ ...CLUTCH, hip: [-24, 118], bend: 32, hd: 2, hN: [22, 180, 32], hF: [40, 184, -20] });
const PULL = P({ ...CLUTCH, half: 1, rip: 1, jaw: 14, hip: [-18, 122], lean: 0, bend: 24, hd: -20, hN: [22, 160, 52], hF: [76, 186, -30], cN: 1, cF: 1 }), TEAR = P({ ...PULL, jaw: 26, hip: [-15, 124], lean: -2, bend: 20, hd: -30, hN: [0, 124, 66], hF: [92, 186, -40] });
const B2 = { two: 1, lamp: 0, lit: 1 }, BARE = P({ ...HAFTED, ...B2, rip: 2, hip: [-18, 124], lean: -8, bend: 10, hd: -34, jaw: 30, fN: [-40, 0], fF: [28, 0], hN: [-44, 112, 66], hF: [84, 158, -40], cN: 1, cF: 1, eN: [-1, 0, 0.4], fan: 0.5 }), BARE2 = P({ ...BARE, rip: 0, hip: [-20, 126], lean: -12, hd: -40, jaw: 34, hN: [-54, 118, 64], hF: [86, 170, -40], cN: 0.1, cF: 0.1, pN: [0.5, -0.2, 0.9], pF: [-0.6, 0.6, 0.4], fan: 0.7 });
Object.assign(CLIPS, {
  smash: clip([[REACHED, 8, 2, 'io'], [JERK, 9, 2, 'io', 'back'], [JERK2, 12, 1, '', 'held'], [THROWN, 3, 1], [BROKE, 5, 1, '', 'cast'], [BROKE2, 14, 1, '', 'broke'], [LETGO, 6, 1, '', 'dark'], [SEE, 9, 1], [CLUTCH, 8, 2, 'io', 'lit'], [CLUTCH2, 16, 1, '', 'bow'], [PULL, 7, 1, '', 'pull'], [TEAR, 9, 1, '', 'tear'], [BARE, 6, 1, '', 'bare'], [BARE2, 40, 1, '', 'howl'], [P({ ...HAFTED, ...B2, lead: 'F', d: 13, hip: [-12, 124], bend: 34, hd: -30, fN: [-34, 0], fF: [24, 0], jaw: 8 }), 9, 1, '', 'end'], [P({ ...B2, ...BIG, g: [54, 116, 22], sa: -46, hip: [-10, 121], lean: 11, bend: 36, hd: -34, fN: [-34, 0], fF: [24, 0], jaw: 4 }), 6, 1]]),
});

// ---------------------------------------------------------------- the skull
// nothing leans now. He goes low, both hands on the spade and the blade never still
const R = P({ ...B2, ...BIG, g: [50, 106, 24], sa: -22, hip: [-10, 118], lean: 12, bend: 38, hd: -36, fN: [-34, 0], fF: [24, 0], jaw: 4 }), R1 = P({ ...R, g: [50, 102, 24], sa: -18, hip: [-10, 116], bend: 41, hd: -38, jaw: 15, breath: 2 }), R2 = P({ ...R, sa: -25, hip: [-11, 119], jaw: 0 });
const two = (p, o = {}) => ({ ...p, ...B2, ...o }), by = (p, x) => { const m = (v) => v && [v[0] + x, ...v.slice(1)]; return { ...p, hip: m(p.hip), fN: m(p.fN), fF: m(p.fF), g: m(p.g), hN: m(p.hN), hF: m(p.hF), smear: p.smear }; };
const SW = { fN: [34, 0], fF: [-36, 0], tN: 0, tF: 0 }, H2 = { jaw: 24 };
const PAST = two(SLAP2, { jaw: 20 }), LOWB = P({ ...B2, ...BIG, g: [-20, 48, 40], sa: -15, cs: 180, flat: 1, hip: [-26, 88], yaw: 30, twist: 24, hy: -28, lean: 24, bend: 34, hd: -36, fN: [-50, 0], fF: [28, 0], tN: 0, eN: [-0.9, 0.3, 0.6], eF: [0.4, -0.6, 0.6], jaw: 6 }), LOWH = P({ ...LOWB, g: [-26, 48, 40], hip: [-32, 86], twist: 30, jaw: 20 }), LOWM = P({ ...LOWB, g: [36, 42, 60], sa: -8, cs: 78, twist: 6, hy: -10, hip: [-12, 92], jaw: 24, smear: [[-150, 14], [-96, 7], [-44, 5], [6, 5], [44, 8]], sw: 13 }), LOWE = P({ ...LOWB, g: [84, 46, 20], sa: -17, cs: 6, twist: -12, hy: 10, hip: [2, 96], lean: 24, bend: 40, hd: -40, fN: [-46, 0], fF: [36, 0], tN: -16, jaw: 24, eN: [-1, -0.35, 0.5], eF: [-0.4, -0.9, -0.6], smear: [[-50, 6], [20, 4], [90, 4], [150, 6], [184, 12]], sw: 20 });
const PLUNGE = P({ ...B2, lead: 'F', l: 88, d: 18, g: [62, 158, 14], sa: -84, hip: [-14, 130], lean: -4, bend: 16, hd: -20, fN: [-24, 0], fF: [20, 0], tN: -22, tF: -18, jaw: 26, eN: [-0.7, -0.9, 0.7], eF: [0.2, -0.7, -1] }), DRIVE = P({ ...PLUNGE, g: [46, 104, 14], sa: -88, hip: [-6, 100], lean: 12, bend: 40, hd: -34, tN: 0, tF: 0, jaw: 6 });
const gone = (z, o = {}) => D({ ...DRIVE, g: [40, 122, 22], hip: [-4, 116], bend: 32, hd: -40, fN: [-14, 0], fF: [12, 0], ...o }, z);
const RISE = (z, o = {}) => D({ ...B2, ...BIG, lead: 'F', d: 36, g: [16, 262, -10], sa: 86, hip: [-6, 129], lean: -2, bend: 6, hd: -26, fN: [-14, 0], fF: [12, 0], jaw: 30, eF: [-0.6, 0.2, -1], eN: [-0.3, 0.1, 1], ...o }, z);
const N2 = down(B2), V2 = UPOUT(B2);
const W2 = stroll((s, t) => ({ ...B2, hip: [-8 - 2 * sin(t * 4 * PI), 119 - 3.4 * cos(t * 4 * PI)], lean: 14, bend: 36 + 2 * cos(t * 4 * PI), hd: -38, twist: -14 - 6 * s, hy: 14, lead: 'N', g: [-14, 82 - 2 * cos(t * 4 * PI), 40], sa: 225.5 + cos(t * 4 * PI), l: 58, d: 0, eN: [-0.8, 0, 0.8], hF: [48 + 20 * s, 108 + 8 * s * s, -30], cF: 0.4, eF: [-0.4, -0.9, -0.5], jaw: 6 + 6 * sin(t * 4 * PI) }));
const X = { ...B2, spade: 0 };
// one leap between the two of them: down on his haunches as the blade comes out, up with his knees under him and the coat out behind, and the spade
// goes over his head on the way; he lands under it
const CROUCH = P({ ...B2, ...BIG, g: [48, 74, 22], sa: -20, hip: [-14, 86], lean: 24, bend: 36, hd: -38, fN: [-36, 0], fF: [24, 0], jaw: 10 });
const AIR = P({ ...B2, ...BIG, g: [62, 158, 26], sa: 34, hip: [6, 146], lean: 14, bend: 24, hd: -28, fN: [-46, 18], fF: [2, 26], tN: -40, tF: -30, fan: 0.5, jaw: 26, kF: [1, 0.5] }), AIR2 = P({ ...UP, ...B2, g: [-4, 262, 22], sa: 128, hip: [4, 158], lean: 4, bend: 22, hd: -24, fN: [-26, 46], fF: [32, 56], tN: -30, tF: 6, fan: 0.9, jaw: 30, kN: [1, 0.5], kF: [1, 0.7] }), AIR3 = P({ ...UP2, ...B2, g: [-20, 246, 24], sa: 178, hip: [-6, 142], lean: 0, bend: 22, fN: [-30, 20], fF: [36, 26], tN: 8, tF: 18, fan: 1, jaw: 28, kF: [1, 0.4] });
const LAND = P({ ...UP2, ...B2, g: [-26, 196, 26], sa: 196, hip: [-20, 98], lean: 6, bend: 28, hd: -28, fN: [-44, 0], fF: [32, 0], fan: 0.7, jaw: 14 });
export const CLIPS2 = {
  idle: clip([[R, 9, 1], [R1, 9, 2, 'io'], [R2, 9, 2, 'io'], [R, 5, 1]], { loop: 1 }),
  walk: swing({ d: Array(WALK).fill(5), p: W2, key: {}, loop: true }, STEP / 5),
  // twice, with a step between them. (From `step` on he stands LEAP nearer: the fight moves him that far as that picture comes)
  chop: clip([[two(UP, H2), 11, 2, 'out', 'up'], [two(UP2, H2), 12, 1, '', 'held'], [two(DOWN), 2, 1], [two(HIT, H2), 4, 1, '', 'hit'], [two(IN), 10, 1, '', 'stuck'], [CROUCH, 6, 1, '', 'free1'], [AIR, 5, 1, '', 'step'], [AIR2, 6, 1], [AIR3, 5, 1], [LAND, 6, 1, '', 'up2'], [two(UP2, H2), 14, 1, '', 'held2'], [two(DOWN), 2, 1], [two(HIT, H2), 4, 1, '', 'hit2'], [two(IN), 14, 1, '', 'stuck2'], [two(LEV), 14, 2, 'io'], [two(IN), 5, 1], [two(LEV), 7, 1, '', 'free'], [R, 12, 2, 'io']]),
  // out at the height of his head, and home along the ground
  slap: clip([[two(WIND, H2), 12, 2, 'out', 'back'], [two({ ...WIND, hip: [-26, 112], twist: 31, cs: 180 }, H2), 12, 1, '', 'held'], [two(MID), 2, 1], [two(SLAP, H2), 4, 1, '', 'hit'], [PAST, 7, 1, '', 'past'], [two(MID, { smear: null }), 4, 1], [LOWB, 9, 2, 'out', 'low'], [LOWH, 12, 1, '', 'held2'], [LOWM, 2, 1], [LOWE, 4, 1, '', 'hit2'], [P({ ...LOWE, smear: null, cs: -14, jaw: 8 }), 13, 1, '', 'home'], [R, 10, 2, 'io']]),
  fling: clip([[two(SET), 6, 1], [two(TREAD), 6, 1, '', 'tread'], [two(PUSH), 6, 1, '', 'in'], [two(PRY), 5, 1], [two(LIFT, { load: 1 }), 9, 1, '', 'lift'], [two(HEAVE, H2), 4, 1, '', 'throw'], [two(OVER), 7, 1], [two(PRY), 9, 2, 'io', 'again'], [two(LIFT, { load: 1 }), 9, 1], [two(HEAVE, H2), 4, 1, '', 'throw2'], [two(OVER), 10, 1], [R, 9, 2, 'io']]),
  under: clip([[PLUNGE, 12, 2, 'out', 'up'], [DRIVE, 6, 1, '', 'in'], [gone(40), 4, 1], [gone(120, { jaw: 30 }), 4, 1, '', 'neck'], [gone(210), 4, 1, '', 'gone']]),
  burst: clip([[RISE(190), 3, 1, '', 'tip'], [RISE(112), 4, 1, '', 'out'], [RISE(120, { jaw: 10, bend: 14 }), 7, 1], [D({ ...B2, ...BIG, g: [58, 206, 14], sa: 38, hip: [-8, 122], lean: 6, bend: 22, hd: -24, jaw: 18, fN: [-14, 0], fF: [12, 0] }, 124), 4, 1], [N2.caught[1], 8, 1, '', 'hang'], [N2.caught[0], 12, 2, 'io'], [N2.caught[2], 11, 1, '', 'pull'], [N2.caught[1], 11, 1, '', 'slip']]),
  call: clip([[P({ ...BARE, rip: 0, spade: 1, ...ONE, hN: null, cN: 1, hF: [70, 196, -40], d: 0 }), 10, 2, 'out', 'up'], [P({ ...BARE2, spade: 1, ...ONE, hN: null, cN: 1, hF: [76, 208, -40], d: 0 }), 30, 1, '', 'green'], [R, 12, 2, 'io']]),
  sink: clip([[two(PUSH), 6, 1, '', 'cut'], [two(LIFT, { load: 1 }), 4, 1], [two(HEAVE, H2), 4, 1, '', 'toss'], [two(OVER), 4, 1], [N2.in[0], 9, 2, 'in'], [N2.in[1], 7, 1, '', 'in'], [N2.dig[0], 6, 1]]),
  dig: clip([[N2.dig[0], 9, 1, '', 'stab'], [N2.dig[1], 11, 2, 'io', 'load'], [N2.dig[2], 4, 1, '', 'throw'], [N2.dig[3], 9, 1], [N2.dig[0], 9, 2, 'io']], { loop: 1 }),
  caught: clip([[N2.caught[1], 7, 1, '', 'hit'], [N2.caught[0], 12, 2, 'io', 'hang'], [N2.caught[2], 11, 1, '', 'pull'], [N2.caught[1], 11, 1, '', 'slip']]),
  climb: clip([[N2.in[1], 5, 1], [V2[0], 8, 1, '', 'lip'], [V2[1], 6, 1], [V2[2], 6, 1, '', 'out'], [R, 7, 2, 'io']]),
  // the spade is left standing in the ground; the light gutters; they have him by the coat, and he goes down among them
  death: clip([[P({ ...X, hip: [-18, 122], lean: -14, bend: 6, hd: -34, jaw: 34, fN: [-34, 0], fF: [22, 0], hN: [-30, 176, 60], hF: [66, 188, -40], cN: 0.1, cF: 0.1, pN: [0.5, 0.6, 0.6], pF: [-0.6, 0.6, 0.4], fan: 0.4 }), 10, 1, '', 'struck'], [P({ ...X, hip: [-10, 112], lean: 12, bend: 38, hd: -20, jaw: 12, fN: [-34, 0], fF: [22, 0], hN: [30, 118, 50], hF: [48, 124, -30], cN: 0.3, cF: 0.3 }), 26, 2, 'io', 'sway'],
    [D({ ...X, hip: [-6, 116], lean: 6, bend: 26, hd: -34, jaw: 26, fN: [-20, 0], fF: [16, 0], hN: [-44, 170, 56], hF: [70, 176, -36], cN: 0.1, cF: 0.1, pN: [0.5, 0.6, 0.6] }, 46), 12, 2, 'in', 'drop'], [D({ ...X, hip: [-6, 120], lean: 8, bend: 28, hd: -36, jaw: 30, hN: [-40, 128, 56], hF: [74, 126, -30], cN: 0.5, cF: 0.5, pN: [0, 1, 0.2], pF: [0, 1, 0.2] }, 118), 22, 2, 'out', 'held'],
    [D({ ...X, hip: [-6, 124], lean: 2, bend: 20, hd: -40, jaw: 34, hN: [-34, 158, 50], hF: [70, 160, -30], cN: 0.3, cF: 0.3 }, 150), 18, 2, 'io', 'pull'], [D({ ...X, eye: 0, hip: [-6, 126], lean: 0, bend: 12, hd: -46, jaw: 34, hF: [50, 176, -40], hN: [34, 262, 34], cN: 0.1, cF: 0.4, pN: [0.3, 0.3, 0.9], eN: [-0.6, -0.2, 1] }, 206), 20, 2, 'io', 'arm'], [D({ ...X, eye: 0, hip: [-6, 126], lean: 0, bend: 12, hd: -46, jaw: 34, hF: [50, 176, -40], hN: [34, 262, 34], cN: 1, cF: 0.4, pN: [0.3, 0.3, 0.9], eN: [-0.6, -0.2, 1] }, 232), 14, 1, '', 'fist'], [D({ ...X, eye: 0, hip: [-6, 126], lean: 0, bend: 12, hd: -46, hF: [50, 176, -40], hN: [36, 262, 34], cN: 0.8, pN: [0.3, 0.3, 0.9], eN: [-0.6, -0.2, 1] }, 256), 6, 1], [D({ ...X, eye: 0, hip: [-6, 100], hN: [-10, 120, 50], hF: [40, 150, -20] }, 330), 10, 1, '', 'gone']]),
};
export const LEAP = 62; void round; void by; void SW;
