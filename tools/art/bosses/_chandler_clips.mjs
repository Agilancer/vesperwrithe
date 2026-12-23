// The Burnt Chandler's motions: every pose of every clip, keyed on the figure of _chandler.mjs (its header says what each
// number is). A clip is { d: ticks a frame, p: poses, loop, bare: the tallow is gone from him in it }. The ticks the fight
// reads are written beside them (src/bosses/cinder.js). Skipped by tools/bake_packs.mjs.
import { P, BASE, GROW, solve } from './_chandler.mjs';
const { sin, cos, PI, asin, max, abs } = Math, DEG = 180 / PI, BOWL = 162;
// the fall of the ladle that sets its bowl h px off the stones, from a hand at height y (t: where on the shaft that hand is)
const fall = (y, h, t = 0) => asin((y - h) / (BOWL - t)) * DEG;
// the way the bowl came from pose a to pose b, for a smear: [x, height] in the picture's own px
const came = (a, b, t0 = 0.12) => { const Q = []; for (let i = 0; i <= 6; i++) { const t = t0 + (1 - t0) * (i / 6), k = {}; for (const n of ['hip', 'g']) k[n] = b[n].map((v, j) => a[n][j] + (v - a[n][j]) * t); for (const n of ['la', 'ls', 'lean', 'bend', 'twist', 'tN', 'tF']) k[n] = a[n] + (b[n] - a[n]) * t; const s = solve({ ...b, ...k }); Q.push([s.bc[0] * GROW, -s.bc[1] * GROW, s.u[0], -s.u[1]]); } return Q; };
const swept = (a, b, t0) => ({ ...b, smear: came(a, b, t0) });

// ---------------------------------------------------------------- standing, walking
const IDLE = [0, 1, 2, 3].map((k) => { const s = sin((k / 4) * PI * 2), c = cos((k / 4) * PI * 2), y = 88 + s * 1.4; return P({ hip: [0, 104 + s * 1.2], breath: 0.4 + s * 0.8, bend: 22 - s * 1.4, hd: -30 + c * 1.6, g: [20, y, 34], la: fall(y, 23) }); });
// (the last step home, that most of his blows end on)
const HOME = P({ full: 0.7, hip: [2, 101], lean: 17, bend: 23, hd: -29, fN: [-28, 5, 10], g: [22, 86, 34], la: fall(86, 24) });

// twelve frames, five px a frame on the screen: a planted foot goes back as fast as he goes forward for seven of them, then
// it is dragged through. He goes like an old man under a load: he sinks on each foot, and the bowl swings after him
const W5 = 5 / GROW;
function step(ph) {
  ph = ((ph % 12) + 12) % 12;
  if (ph <= 7) return [15.5 - W5 * ph, ph > 5.5 ? (ph - 5.5) * 3 : 0, ph < 0.9 ? -9 : ph > 5.2 ? (ph - 5.2) * 14 : 0];
  const s = (ph - 7) / 5, e = s * s * (3 - 2 * s); return [15.5 - W5 * 7 + W5 * 7 * e, 4.5 + 7 * sin(s * PI) - 4.5 * s, 25 * (1 - s) - 9 * s];
}
const WALK = Array.from({ length: 12 }, (_, i) => { const n = step(i), f = step(i + 6), a = (i / 12) * PI * 2, sw = cos(a), up = -cos(a * 2 - 0.4), y = 90 + up * 2.6 + sw * 4;
  return P({ hip: [1 + sin(a * 2) * 1.2, 100.5 + up * 3], lean: 18 - up * 2, bend: 25 - up * 2.4, twist: 6 - sw * 10, hy: -14 + sw * 8, hd: -33 + up * 4, hr: sw * 4, breath: 0.5 + up * 0.8, fN: [n[0] - 7, n[1], n[2]], fF: [f[0] + 6, f[1], f[2]],
    g: [21 - sw * 9, y, 34], la: fall(y, 36 + sin(a * 2 + 0.6) * 7), ls: 5 + sw * 5, sag: 5 + sin(a * 2) * 7 }); });

// ---------------------------------------------------------------- the Fling: the bowl carried round behind him, low, and held
// there while it glows; then heaved round and up, and what is in it goes
const F0 = { fN: [-34, 0, 0], fF: [26, 0, 0], tN: 50, tF: 2, eN: [-1, 0, 0.7], eF: [-0.4, -0.2, -1] };
const FL2 = P({ ...F0, hip: [-8, 96], lean: 12, bend: 20, twist: 30, hy: -40, hd: -28, g: [-40, 92, 46], la: 10, ls: 152, hot: 0.7 });
const FL5 = P({ ...F0, hip: [2, 97], lean: 17, bend: 20, twist: 10, hy: -20, hd: -28, jaw: 14, fF: [32, 5, -8], g: [16, 88, 62], la: 4, ls: 66, hot: 1, sag: -8 });
const FLING = [
  P({ hip: [-3, 101], lean: 14, bend: 22, twist: 12, hy: -20, fN: [-30, 3, 8], g: [10, 92, 42], la: 12, ls: 22, tN: 12, tF: 34 }),
  P({ ...F0, hip: [-5, 98], lean: 13, bend: 21, twist: 20, hy: -30, g: [-8, 92, 56], la: 8, ls: 84, tN: 36, tF: 12, hot: 0.3 }),
  FL2,
  P({ ...F0, hip: [-12, 91], lean: 13, bend: 22, twist: 36, hy: -46, hd: -30, g: [-50, 86, 40], la: 16, ls: 166, hot: 1 }),
  P({ ...F0, hip: [-14, 88], lean: 13, bend: 24, twist: 40, hy: -50, hd: -32, jaw: 12, g: [-54, 80, 38], la: 18, ls: 170, hot: 1 }),
  FL5,
  P({ ...F0, hip: [8, 101], lean: 18, bend: 14, twist: -8, hy: -8, hd: -30, jaw: 18, fF: [36, 0, 0], g: [58, 124, 40], la: -22, ls: 24, hot: 0.8, sag: -12 }),
  P({ ...F0, hip: [12, 103], lean: 16, bend: 8, twist: -20, hy: 4, hd: -26, jaw: 18, fN: [-34, 5, 22], fF: [36, 0, 0], g: [62, 156, 30], la: -48, ls: 6, full: 0, sag: -10, eN: [-0.6, -0.6, 0.7] }),
  P({ ...F0, hip: [10, 100], lean: 18, bend: 14, twist: -16, hy: 0, hd: -26, jaw: 8, fN: [-34, 3, 16], fF: [36, 0, 0], g: [58, 142, 32], la: -36, ls: 4, full: 0, sag: 4, eN: [-0.6, -0.6, 0.7] }),
  P({ hip: [5, 101], lean: 17, bend: 21, twist: -4, hy: -8, hd: -28, fN: [-32, 0, 0], fF: [28, 5, -8], g: [36, 104, 36], la: 4, tN: 22, tF: 30, full: 0 }),
  HOME,
];
FLING[6] = swept(FL5, FLING[6], 0.2);

// ---------------------------------------------------------------- the Smash: over his head and back; then the whole weight of it
// down before him on its iron belly, and there it beds
const S0 = { fN: [-32, 0, 0], fF: [30, 0, 0], eN: [0.9, 0.4, 0.7], eF: [0.9, 0.2, -0.8], tN: -34, tF: 0 };
const BACK = { eN: [-0.6, 0.6, 1], eF: [0.9, 0.6, -0.8], tN: -34, tF: -4 };
const SM4 = P({ ...S0, ...BACK, hip: [-10, 102], lean: -6, bend: -6, twist: 8, hy: -18, hd: -4, jaw: 16, g: [-8, 226, 42], la: -206, ls: 6, hot: 0.5 });
const SM5 = P({ ...S0, hip: [2, 103], lean: 8, bend: 4, twist: 2, hy: -10, hd: -22, jaw: 20, fF: [38, 8, -10], g: [46, 214, 26], la: -96, lr: 80, hot: 0.5, sag: -8, tN: -34, tF: 0 });
const SM6 = P({ ...S0, hip: [6, 95], lean: 22, bend: 18, twist: -6, hy: -4, hd: -34, jaw: 20, fN: [-38, 3, 18], fF: [38, 0, 0], g: [70, 160, 28], la: -26, lr: 40, hot: 0.5, sag: -16, tN: -20, tF: 16 });
const SMASH = [
  P({ hip: [-2, 95], lean: 20, bend: 28, hd: -32, fN: [-30, 0, 0], g: [18, 80, 36], la: fall(80, 26) }),
  P({ ...S0, hip: [-5, 102], lean: 8, bend: 12, twist: 8, hy: -18, hd: -22, g: [36, 138, 36], la: -46, tN: -14, tF: 22, eN: [-0.8, 0.5, 0.8], eF: [0.4, 0.4, -1] }),
  P({ ...S0, eN: [0.5, 1, 0.5], hip: [-7, 104], lean: 0, bend: 0, twist: 8, hy: -18, hd: -12, g: [34, 212, 30], la: -128, lr: 60 }),
  P({ ...S0, ...BACK, hip: [-9, 103], lean: -5, bend: -4, twist: 8, hy: -18, hd: -7, jaw: 10, g: [0, 226, 40], la: -186, ls: 4, hot: 0.4 }),
  SM4, swept(SM4, SM5, 0.42), swept(SM5, SM6, 0.16),
  P({ ...S0, fire: 1, hip: [2, 77], lean: 36, bend: 34, twist: -8, hy: -4, hd: -50, jaw: 14, fN: [-42, 5, 26], fF: [36, 0, 0], g: [52, 60, 28], la: fall(60, 22), full: 0, sag: -14, eN: [-0.6, 0.8, 0.9], eF: [0.2, 0.7, -1], tN: 0, tF: 38 }),
  P({ ...S0, hip: [1, 75], lean: 36, bend: 36, twist: -8, hy: -4, hd: -48, jaw: 6, fN: [-42, 3, 18], fF: [36, 0, 0], g: [51, 57, 28], la: fall(57, 21), full: 0, eN: [-0.6, 0.8, 0.9], eF: [0.2, 0.7, -1], tN: 0, tF: 38 }),
  P({ ...S0, hip: [-16, 76], lean: 20, bend: 24, twist: 4, hy: -14, hd: -26, jaw: 12, fN: [-42, 0, 0], fF: [36, 0, -12], g: [54, 74, 30], la: fall(74, 21), full: 0, eN: [-0.8, 0.5, 0.9], eF: [0.2, 0.7, -1], tN: 0, tF: 38 }),
  P({ hip: [0, 92], lean: 22, bend: 26, twist: 0, hy: -10, hd: -32, fN: [-38, 0, 0], fF: [28, 6, -9], g: [36, 78, 34], la: fall(78, 30), full: 0 }),
  HOME,
];

// ---------------------------------------------------------------- the Snuffer: the bowl turned over and held out above a man's
// head at the full reach of it, as one snuffs a candle; and clapped down over him, the old man on one knee behind it
const N0 = { fN: [-32, 0, 0], fF: [38, 0, 0], lr: 180, full: 0, tN: 4, tF: 44, eN: [-0.8, 0.5, 0.8], eF: [0.3, 0.6, -1] };
const SN3 = P({ ...N0, hip: [2, 104], lean: 8, bend: 10, twist: -2, hy: -8, hd: -10, jaw: 12, g: [40, 166, 30], la: -28 });
const SN4 = P({ ...N0, hip: [12, 84], lean: 26, bend: 24, twist: -4, hy: -6, hd: -40, jaw: 16, fN: [-36, 3, 20], g: [66, 88, 30], la: -2, sag: -14 });
const SNUFF = [
  P({ hip: [-2, 101], lean: 14, bend: 20, twist: 4, fN: [-30, 0, 0], fF: [32, 8, -8], g: [26, 112, 34], la: -6, lr: 70, full: 0, eN: [-0.8, 0.5, 0.8], eF: [0.3, 0.6, -1] }),
  P({ ...N0, hip: [5, 102], lean: 14, bend: 15, twist: -2, hy: -8, hd: -24, g: [48, 128, 30], la: -14, lr: 150 }),
  P({ ...N0, hip: [6, 101], lean: 15, bend: 16, twist: -4, hy: -6, hd: -26, jaw: 6, g: [52, 129, 30], la: -14 }),
  SN3, swept(SN3, SN4, 0.05),
  P({ ...N0, hip: [10, 47], lean: 38, bend: 34, twist: -4, hy: -6, hd: -52, jaw: 10, fN: [-50, 7, 42], fF: [46, 0, 0], g: [62, 30, 46], la: fall(30, 6), sag: -14 }),
  P({ ...N0, hip: [9, 45], lean: 38, bend: 38, twist: -4, hy: -6, hd: -54, jaw: 4, fN: [-50, 7, 42], fF: [46, 0, 0], g: [60, 26, 46], la: fall(26, 5) }),
  P({ ...N0, hip: [4, 80], lean: 24, bend: 26, twist: 0, hy: -10, hd: -34, fN: [-42, 2, 14], fF: [40, 0, 0], g: [46, 84, 34], la: 12, lr: 110 }),
  HOME,
];

// he comes on with it held out so, the bowl upside down over a man's head: eight frames, seven and a half px each. The legs are
// the walk's; the arms hold and what they hold dips with every step
const STALK = Array.from({ length: 8 }, (_, i) => { const q = i * 1.5, n = step(q), f = step(q + 6), a = (i / 8) * PI * 2, sw = cos(a), up = -cos(a * 2 - 0.4);
  return P({ ...N0, hip: [3 + sin(a * 2) * 1.2, 99 + up * 3], lean: 15 - up * 1.6, bend: 16 - up * 2, twist: -2 - sw * 6, hy: -8 + sw * 5, hd: -26 + up * 3, jaw: 6 + up * 5, breath: 0.5 + up * 0.8, fN: [n[0] - 7, n[1], n[2]], fF: [f[0] + 6, f[1], f[2]], g: [51 - sw * 2, 129 + up * 4, 30], la: -14 + sin(a * 2 + 0.9) * 2.4, sag: sin(a * 2) * 6 }); });

// ---------------------------------------------------------------- the Cast: a ladleful tipped over his own head, and he stands
// in it while it sets
const C0 = { fN: [-24, 0, 0], fF: [24, 0, 0], tN: 96, tF: 128, eN: [0.3, -0.9, 0.8], eF: [0.5, -0.6, -1] };
const CAST = [
  P({ ...C0, hip: [-1, 100], lean: 14, bend: 22, hd: -30, g: [64, 138, 36], la: -52, tN: 66, tF: 98, hot: 0.4 }),
  P({ ...C0, hip: [-3, 97], lean: 6, bend: 14, hd: -26, jaw: 12, g: [80, 214, 30], la: -150, hot: 0.4 }),
  P({ ...C0, hip: [-3, 94], lean: 8, bend: 20, hd: -38, jaw: 6, g: [80, 208, 30], la: -154, lr: 176, full: 0, cast: 0.5 }),
  P({ ...C0, hip: [-2, 95], lean: 10, bend: 20, hd: -22, g: [12, 96, 4], la: -38, lr: 40, full: 0, tN: 0, tF: 30, eN: [-0.6, 0.1, -0.2], cast: 1 }),
];

// ---------------------------------------------------------------- the Flare: the ladle stood on its tail like a sceptre, his
// head thrown back, and the crown on it blazing up
const R0 = { fN: [-26, 0, 0], fF: [26, 0, 0], tN: 52, tF: 80, eN: [-0.9, 0, 0.8] };
const FLARE = [
  P({ ...R0, hip: [-1, 102], lean: 12, bend: 20, hd: -28, g: [38, 104, 38], la: -44, tN: 26, tF: 60 }),
  P({ ...R0, hip: [-2, 100], lean: 12, bend: 26, hd: -20, g: [60, 58, 34], la: -88, tN: 50, tF: 80, eF: [0, -1, -0.5] }),
  P({ ...R0, hip: [0, 106], lean: -2, bend: -5, twist: 0, hy: -10, hd: 32, jaw: 28, breath: 1.4, g: [58, 58, 34], la: -92, tN: 56, tF: 88, eF: [-0.2, 0.6, -1], sag: 4 }),
  P({ ...R0, hip: [-1, 105], lean: -4, bend: -7, twist: 0, hy: -10, hd: 36, jaw: 32, breath: 1.8, g: [58, 58, 34], la: -92, tN: 54, tF: 86, eF: [-0.2, 0.6, -1], sag: 6 }),
];
// (the shaft stands where it stands, its tail on the stones, and each hand goes to it as far as it can reach)
for (const p of FLARE.slice(1)) { const a = p.la * PI / 180, on = (t, o) => [p.g[0] + cos(a) * t + o, p.g[1] - sin(a) * t, p.g[2] + (o ? 7 : -5)]; p.hN = on(p.tN, 7); p.hF = on(p.tF, 0); }

// ---------------------------------------------------------------- the Spill: he folds up on himself, seething; and lets it go
const L0 = { fN: [-30, 0, 0], fF: [28, 0, 0] };
const SPILL = [
  P({ ...L0, fN: [-36, 3, 20], fF: [34, 0, 0], hip: [-10, 62], lean: 34, bend: 50, twist: 8, hd: -44, jaw: 4, g: [34, 46, 38], la: fall(46, 22, 30), tN: 30, tF: 56, breath: -0.6, boil: 0.2 }),
  P({ ...L0, fN: [-36, 3, 20], fF: [34, 0, 0], hip: [-11, 60], lean: 35, bend: 52, twist: 9, hd: -42, hr: 3, jaw: 9, g: [33, 44, 39], la: fall(44, 22, 30), tN: 30, tF: 56, breath: 0.4, boil: 0.62 }),
  P({ ...L0, hip: [-3, 101], lean: 4, bend: 2, twist: 10, hy: -20, hd: 4, jaw: 26, breath: 1.8, fF: [30, 0, 0], g: [30, 104, 44], la: 26, tN: 30, hF: [62, 128, -44], eF: [0.2, 0.2, -1], cF: 0.1, sag: -16 }),
];

// ---------------------------------------------------------------- struck: the shell burst off him, or his own ash over his head
const REEL = [
  P({ hip: [-12, 99], lean: -8, bend: -10, twist: 16, hy: -14, hd: 8, hr: -5, jaw: 24, fN: [-38, 0, 0], fF: [22, 7, -14], g: [-4, 130, 44], la: -8, ls: 14, tN: 20, hF: [54, 176, -24], eF: [0.3, 0.6, -1], cF: 0.1, sag: 14, full: 0 }),
  P({ hip: [-14, 97], lean: -5, bend: -5, twist: 18, hy: -10, hd: 14, hr: 4, jaw: 14, fN: [-38, 0, 0], fF: [22, 3, -6], g: [-8, 124, 46], la: -2, ls: 14, tN: 20, hF: [58, 160, -26], eF: [0.3, 0.4, -1], cF: 0.25, sag: -6, full: 0 }),
];
const K0 = { full: 0, dark: 1, ash: 1, fN: [-54, 7, 42], fF: [30, 0, 0], tN: 0, tF: 34 };
const DARK = [
  P({ ...K0, hip: [-8, 48], lean: 24, bend: 36, twist: 8, hy: -10, hd: -24, jaw: 12, g: [40, 40, 36], la: fall(40, 16) }),
  P({ ...K0, hip: [-9, 46], lean: 26, bend: 39, twist: 8, hy: -10, hd: -20, jaw: 7, hr: -3, g: [40, 36, 36], la: fall(36, 16) }),
];

// ---------------------------------------------------------------- half his life: the tallow slides off him, and what stands up
// out of it has the fire showing
const MELT = [
  REEL[0],
  P({ hip: [-10, 90], lean: 16, bend: 32, twist: 10, hd: -16, jaw: 14, fN: [-38, 0, 0], fF: [22, 0, 0], g: [10, 82, 40], la: fall(82, 24), melt: 0.25, full: 0 }),
  P({ hip: [-9, 86], lean: 20, bend: 38, twist: 8, hd: -14, jaw: 8, fN: [-38, 0, 0], fF: [22, 0, 0], g: [14, 74, 38], la: fall(74, 24), melt: 0.55, full: 0 }),
  P({ hip: [-8, 88], lean: 18, bend: 34, twist: 8, hd: -20, jaw: 16, fN: [-38, 0, 0], fF: [22, 0, 0], g: [14, 78, 38], la: fall(78, 24), melt: 0.85, full: 0 }),
  P({ hip: [-7, 94], lean: 12, bend: 24, twist: 9, hd: -20, jaw: 20, fN: [-38, 0, 0], fF: [22, 0, 0], g: [12, 86, 40], la: fall(86, 24), melt: 0.99, full: 0 }),
  P({ hip: [-6, 100], lean: 6, bend: 10, twist: 11, hy: -17, hd: -8, jaw: 26, breath: 1, fN: [-36, 0, 0], fF: [25, 0, 0], g: [2, 98, 44], la: fall(98, 40), ls: 6, tN: 8, melt: 0.996, full: 0 }),
  P({ hip: [-4, 105], lean: 0, bend: -4, twist: 14, hy: -20, hd: 6, jaw: 30, breath: 2, fN: [-34, 0, 0], fF: [28, 0, 0], g: [-10, 112, 48], la: 30, ls: 14, tN: 20, hF: [66, 132, -46], eF: [0.2, 0.1, -1], cF: 0.1, melt: 1, full: 0 }),
];

// ---------------------------------------------------------------- how he ends: struck back; his knees go; he hangs on the ladle
// like a man on a staff, slides down it, and lies along it with the fire going out of him
const D0 = { full: 0, melt: 1 };
const DEATH = [
  P({ ...D0, hip: [-12, 98], lean: -10, bend: -12, twist: 16, hy: -14, hd: 10, hr: -5, jaw: 28, fN: [-38, 0, 0], fF: [22, 7, -14], g: [-2, 128, 44], la: -4, ls: 12, tN: 20, hF: [56, 172, -24], eF: [0.3, 0.6, -1], cF: 0.1 }),
  P({ ...D0, hip: [-8, 80], lean: 14, bend: 26, twist: 8, hd: -20, jaw: 18, fN: [-38, 2, 14], fF: [30, 0, 0], g: [54, 58, 34], la: -84, hN: [58, 120, 34], hF: [56, 98, 14], eF: [0, 0.6, -1] }),
  P({ ...D0, hip: [-6, 50], lean: 18, bend: 30, twist: 6, hd: -14, jaw: 12, fN: [-62, 8, 58], fF: [28, 0, 0], g: [60, 58, 34], la: -82, hN: [65, 100, 34], hF: [63, 80, 14], eF: [0, 0.8, -1] }),
  P({ ...D0, hip: [-10, 42], lean: 26, bend: 44, twist: 6, hd: 0, jaw: 8, fN: [-66, 8, 62], fF: [-54, 8, 62], g: [64, 54, 32], la: -70, hN: [72, 76, 32], hF: [67, 58, 12], eF: [0, 0.8, -1], dark: 0 }),
  P({ ...D0, hip: [-12, 34], lean: 58, bend: 26, twist: 2, hy: -6, hd: -36, jaw: 12, fN: [-74, 8, 66], fF: [-62, 8, 66], g: [58, 36, 30], la: -32, hN: [82, 40, 30], hF: [76, 30, 6], eF: [0.2, 0.9, -1] }),
  P({ ...D0, hip: [-16, 14], lean: 80, bend: 6, twist: 4, hy: 4, hd: -58, jaw: 10, fN: [-108, 3, 80], fF: [-96, 3, 80], g: [66, 5, 6], la: 0, hN: [18, 9, 58], hF: [98, 7, -4], eF: [0.2, 0.9, -1], eN: [-0.4, 0.8, 1], cN: 0.4 }),
  P({ ...D0, hip: [-16, 13], lean: 82, bend: 5, twist: 4, hy: 4, hd: -52, jaw: 7, fN: [-108, 3, 80], fF: [-96, 3, 80], g: [66, 5, 6], la: 0, hN: [16, 6, 58], hF: [98, 7, -4], eF: [0.2, 0.9, -1], eN: [-0.4, 0.8, 1], cN: 0.4, dark: 1 }),
];

export const CLIPS = {
  idle: { d: [12, 10, 12, 10], p: IDLE, loop: true },
  walk: { d: Array(12).fill(7), p: WALK, loop: true },
  fling: { d: [5, 5, 4, 8, 8, 4, 4, 4, 6, 8, 6], p: FLING },          // away at the seventh frame, tick 34 + 4
  smash: { d: [5, 5, 4, 8, 8, 4, 4, 5, 10, 8, 8, 6], p: SMASH },      // down at the eighth, tick 38
  snuff: { d: [6, 6, 18, 8, 3, 5, 16, 8, 6], p: SNUFF },              // down at the sixth, tick 41
  stalk: { d: Array(8).fill(6), p: STALK, loop: true },              // (the bowl over a man's head, and on he comes)
  cast: { d: [8, 8, 8, 60], p: CAST },                                // set at the fourth, tick 24
  flare: { d: [10, 12, 20, 20], p: FLARE },
  spill: { d: [4, 4, 26], p: SPILL },
  reel: { d: [10, 14], p: REEL },
  dark: { d: [14, 14], p: DARK, loop: true },
  melt: { d: [10, 12, 12, 10, 8, 8, 22], p: MELT },
  death: { d: [10, 12, 12, 12, 8, 30, 60], p: DEATH, bare: true },
};
void BASE; void max; void abs;
