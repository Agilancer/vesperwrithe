// The Chain Duke's motions: every pose of every clip, keyed on the figure of _duke.mjs (its header says what each number
// is). A clip is { d: ticks a frame, p: poses, loop, bare: he has no mantle on in it }. The ticks the fight reads are
// written beside them (src/bosses/chainmarket.js).
import { P } from './_duke.mjs';
const { sin, cos, PI } = Math;

// ---------------------------------------------------------------- standing, walking
const breathe = (k) => { const s = sin((k / 5) * PI * 2), c = cos((k / 5) * PI * 2); return P({ hip: [0, 104 + s * 0.9], breath: 0.5 + s * 0.7, bend: 9 - s * 1.2, hd: 2 + c * 1.6, hN: [-37 + c * 0.6, 80 + s * 1.3, 36], hF: [38, 88 + s * 1.6, -16], mant: [c * 1.6, 0] }); };
const IDLE = Array.from({ length: 5 }, (_, k) => breathe(k));
// (the last step home, that most of his blows end on: the back foot is on its way in)
const HOME = P({ hip: [-1, 101], lean: 3, bend: 11, twist: 3, hy: -12, hd: 1, fN: [-28, 7, 13], fF: [19, 0, 0], hN: [-15, 78, 36], eN: [-0.9, 0.1, 0.7], hF: [28, 88, -17], cF: 0.6, mant: [1, 0] });

// twelve frames, five px a frame: a planted foot goes back five px a frame for seven of them, so it stands still on the
// stones; then it swings through. His chain arm hangs heavy, the free one swings.
function step(ph) {
  ph = ((ph % 12) + 12) % 12;
  if (ph <= 7) return [18 - 5 * ph, ph > 5.5 ? (ph - 5.5) * 3.4 : 0, ph < 0.9 ? -12 : ph > 5.2 ? (ph - 5.2) * 15 : 0];
  const s = (ph - 7) / 5, e = s * s * (3 - 2 * s); return [-17 + 35 * e, 5 + 8 * sin(s * PI) - 5 * s, 27 * (1 - s) - 12 * s];
}
const WALK = Array.from({ length: 12 }, (_, i) => { const n = step(i), f = step(i + 6), a = (i / 12) * PI * 2, sw = cos(a), up = -cos(a * 2);
  return P({ yaw: 27, hip: [1, 101.5 + up * 1.7], lean: 4, bend: 10 + up * 1, twist: 6 - sw * 7, hy: -14 + sw * 5, hd: 1 - up * 1.2, hr: sw * 1.5, fN: [n[0] - 6, n[1], n[2]], fF: [f[0] + 5, f[1], f[2]],
    hN: [-30 - sw * 13, 81 + Math.abs(sw) * 2.5, 36], hF: [31 + sw * 15, 92 + Math.max(0, sw) * 8, -16], mant: [9 + sin(a * 2 - 0.8) * 4, 1 + Math.max(0, sin(a * 2)) * 1.5] }); });

// he wakes: chin on his breast, then the eyes, then the whole of him; the free hand names the debtor
const WAKE = [
  P({ hip: [-1, 101], bend: 17, hd: 24, hN: [-33, 76, 36], hF: [30, 82, -14] }),
  P({ hip: [-1, 103], bend: 12, hd: 9, hN: [-36, 79, 36], hF: [40, 96, -14], cF: 0.4 }),
  P({ hip: [1, 105], lean: 3, bend: 3, twist: 1, hd: -3, jaw: 7, hN: [-40, 82, 36], hF: [74, 151, -10], eF: [0.1, -1, -0.6], cF: 0.62, bF: -4, pF: [0, 1, 0.3], mant: [3, 0] }),
  P({ hip: [1, 104], lean: 4, bend: 5, twist: 1, hd: 0, jaw: 2, hN: [-39, 81, 36], hF: [72, 147, -10], eF: [0.1, -1, -0.6], cF: 0.62, bF: -2, pF: [0, 1, 0.3], mant: [1, 0] }),
  P({ hip: [1, 104], lean: 3, bend: 8, twist: 4, hy: -8, hd: 2, hN: [-38, 80, 36], hF: [58, 114, -14], eF: [-0.2, -0.6, -0.9], cF: 0.6, mant: [0, 0] }),
];

// ---------------------------------------------------------------- the Lash: over the top and down in front of him
const L0 = { fN: [-34, 0, 0], fF: [22, 0, 0], eN: [-0.6, -0.5, 0.7], eF: [0.2, -0.8, -0.8], cF: 0.15, bF: 10, pN: [1, 0.1, 0.4], pF: [0.3, 1, 0.4] };
const LASH = [
  P({ ...L0, hip: [-4, 100], lean: -2, bend: 3, twist: 12, hy: -20, hd: 5, fN: [-28, 3, 10], hN: [-40, 206, 24], eN: [-1, -0.1, 0.6], hF: [44, 112, -12], mant: [8, 0] }),
  P({ ...L0, hip: [-7, 96], lean: -5, bend: -5, twist: 15, hy: -24, hd: 8, hN: [-70, 182, 12], hF: [50, 126, -10], mant: [12, 0] }),
  P({ ...L0, hip: [-9, 93], yaw: 34, lean: -7, bend: -9, twist: 16, hy: -26, hd: 10, hN: [-66, 206, 6], hF: [52, 132, -10], mant: [16, 0] }),
  P({ ...L0, hip: [-11, 91], lean: -9, bend: -10, twist: 18, hy: -28, hd: 12, jaw: 5, hN: [-70, 202, 6], hF: [54, 135, -10], mant: [14, 0] }),
  P({ ...L0, hip: [0, 98], lean: 3, bend: 2, twist: 0, hy: -14, hd: 4, jaw: 10, fF: [30, 7, -10], hN: [-4, 240, 10], eN: [-0.8, 0.3, 0.6], hF: [40, 104, -16], mant: [22, 2], pN: [1, -0.6, 0.3] }),
  P({ ...L0, hip: [9, 94], lean: 13, bend: 13, twist: -12, hy: -4, hd: -8, jaw: 12, fF: [38, 0, 0], hN: [66, 204, 12], eN: [-0.2, 0.9, 0.6], hF: [4, 90, -20], eF: [-0.8, 0.2, -1], cF: 0.6, mant: [30, 6], pN: [0.6, -1, 0.2] }),
  P({ ...L0, hip: [13, 85], lean: 19, bend: 22, twist: -20, hy: 4, hd: -18, jaw: 6, fN: [-34, 4, 22], fF: [40, 0, 0], hN: [88, 98, 20], eN: [-0.1, -1, 0.7], hF: [-26, 96, -20], eF: [-0.9, 0.4, -0.8], cF: 0.7, mant: [24, 12], pN: [0.2, -1, 0.3] }),
  P({ ...L0, hip: [12, 87], lean: 17, bend: 20, twist: -16, hy: 2, hd: -14, fN: [-34, 3, 18], fF: [40, 0, 0], hN: [78, 82, 26], eN: [-0.2, -1, 0.8], hF: [-20, 90, -20], eF: [-0.9, 0.4, -0.8], cF: 0.7, mant: [10, 4], pN: [0, -1, 0.4] }),
  P({ hip: [6, 92], lean: 12, bend: 17, twist: -9, hy: -4, hd: -8, fN: [-34, 0, 0], fF: [31, 7, -9], hN: [44, 78, 32], eN: [-0.6, -0.7, 0.9], hF: [2, 88, -19], eF: [-0.8, 0.4, -0.9], cF: 0.6, mant: [4, 0], pN: [0, -1, 0.5] }),
  P({ hip: [2, 97], lean: 7, bend: 13, twist: -2, hy: -9, hd: -3, fN: [-34, 1, 8], fF: [19, 0, 0], hN: [12, 77, 36], eN: [-0.8, -0.3, 0.9], hF: [18, 88, -18], cF: 0.6, mant: [2, 0], pN: [0, -1, 0.5] }),
  HOME,
];

// ---------------------------------------------------------------- the Hook: whirled out behind him, hurled, hauled in
// (nineteen ticks a turn, as the hook goes round: src/bosses/chainmarket.js `spin.a`)
const SPIN = Array.from({ length: 4 }, (_, k) => { const a = (k / 4) * PI * 2, c = cos(a - 1), s = sin(a - 1); return P({ hip: [-5 + s * 1.4, 98 - c * 0.8], lean: -5, bend: 3 + s * 2, twist: 24 + c * 3, hy: -34, hd: 3, fN: [-34, 0, 0], fF: [24, 0, 0], hN: [-98 + c * 5, 158 - s * 5, 26], eN: [-0.2, -1, 0.6], hF: [66, 134, -10], eF: [0.2, -0.9, -0.7], cF: 0.3, bF: -6, pF: [0.2, 1, 0.3], pN: [0.3, 0.8, 0.5], mant: [6 + s * 2.4, 0] }); });
const HURL = [
  P({ hip: [3, 99], lean: 8, bend: 8, twist: -4, hy: -12, hd: -4, jaw: 14, fN: [-32, 0, 0], fF: [36, 6, -10], hN: [-34, 212, 26], eN: [-1, -0.2, 0.6], hF: [26, 104, -18], pN: [1, -0.4, 0.2], mant: [18, 2] }),
  P({ hip: [13, 91], lean: 17, bend: 12, twist: -8, hy: -8, hd: -15, jaw: 18, fN: [-38, 5, 26], fF: [42, 0, 0], hN: [94, 131, 26], eN: [-0.1, -1, 0.6], hF: [-30, 106, -20], eF: [-0.9, 0.2, -0.8], cF: 0.7, pN: [0.4, -1, 0.2], mant: [28, 8] }),
  P({ hip: [12, 92], lean: 15, bend: 11, twist: -7, hy: -8, hd: -13, jaw: 5, fN: [-38, 4, 20], fF: [42, 0, 0], hN: [91, 128, 26], eN: [-0.1, -1, 0.6], hF: [-28, 100, -20], eF: [-0.9, 0.2, -0.8], cF: 0.7, pN: [0.4, -1, 0.2], mant: [10, 2] }),
];
// between the lunge and the haul: the chain comes up hard and stops him
const BITE = [P({ hip: [4, 93], lean: 5, bend: 7, twist: -5, hy: -9, hd: -5, jaw: 8, fN: [-37, 2, 10], fF: [38, 0, 0], hN: [78, 130, 22], eN: [-0.2, 0.4, 0.7], hF: [2, 112, -14], eF: [-0.7, 0.4, -0.9], cF: 0.9, pN: [0.2, 0.4, 0.4], mant: [7, 1] })];
const HAUL = [
  P({ hip: [-4, 95], lean: -6, bend: 2, twist: -2, hy: -10, hd: 3, fN: [-34, 0, 0], fF: [32, 0, -8], hN: [58, 128, 14], eN: [-0.4, 0.9, 0.6], hF: [30, 118, -8], cF: 1, pN: [0, 1, 0.4], pF: [0, 1, 0.4], mant: [4, 0] }),
  P({ hip: [-11, 91], lean: -14, bend: -2, twist: 12, hy: -20, hd: 11, jaw: 4, fN: [-34, 0, 0], fF: [32, 0, -10], hN: [16, 122, 30], eN: [-0.9, 0.3, 0.7], hF: [56, 128, -12], cF: 1, pN: [0, 1, 0.4], pF: [0, 1, 0.4], mant: [-3, 0] }),
  P({ hip: [-13, 90], lean: -17, bend: -4, twist: 20, hy: -26, hd: 14, jaw: 6, fN: [-34, 0, 0], fF: [32, 0, -10], hN: [-14, 114, 34], eN: [-1, 0.2, 0.6], hF: [48, 126, -12], cF: 1, pN: [0, 1, 0.4], pF: [0, 1, 0.4], mant: [-6, 0] }),
  P({ hip: [-8, 93], lean: -10, bend: 0, twist: 8, hy: -16, hd: 8, fN: [-34, 0, 0], fF: [32, 0, -8], hN: [24, 126, 26], eN: [-0.7, 0.6, 0.7], hF: [22, 116, -8], cF: 1, pN: [0, 1, 0.4], pF: [0, 1, 0.4], mant: [0, 0] }),
];

// ---------------------------------------------------------------- the Fall: both fists up, both fists down
const UPF = { eN: [0.9, 0.2, 0.6], eF: [0.9, 0.2, -0.8], cF: 1, pN: [1, 0.2, -0.3], pF: [1, 0.2, 0.3] };
const SLAM = [
  P({ hip: [-3, 93], lean: 9, bend: 20, twist: 4, hd: -4, fN: [-26, 5, 11], fF: [19, 0, 0], hN: [10, 104, 36], hF: [38, 106, -12], cF: 1, mant: [4, 0] }),
  P({ ...UPF, hip: [-4, 103], lean: -5, bend: -6, twist: 4, hd: 2, fN: [-32, 0, 0], fF: [24, 6, -9], hN: [-48, 194, 28], eN: [-1, -0.2, 0.6], hF: [52, 206, -16], jaw: 6, mant: [8, 0] }),
  P({ ...UPF, hip: [-8, 102], lean: -10, bend: -13, twist: 4, hd: 10, fN: [-32, 0, 0], fF: [27, 0, 0], hN: [-62, 228, 18], eN: [-0.8, -0.3, 0.7], hF: [26, 244, -18], jaw: 10, mant: [14, 0] }),
  P({ ...UPF, hip: [-9, 100], lean: -11, bend: -15, twist: 4, hd: 12, fN: [-32, 0, 0], fF: [27, 0, 0], hN: [-66, 224, 18], eN: [-0.8, -0.3, 0.7], hF: [22, 241, -18], jaw: 13, mant: [12, 0] }),
  P({ hip: [12, 72], lean: 30, bend: 36, twist: 2, hy: -10, hd: -34, jaw: 12, fN: [-36, 0, 0], fF: [36, 0, 0], hN: [84, 13, 24], eN: [-0.3, 0.8, 1], hF: [92, 18, -10], eF: [0.2, 0.9, -1], cF: 1, pN: [-0.4, 1, 0], pF: [-0.4, 1, 0], mant: [38, 34], smear: [[34, 246], [74, 226], [108, 180], [120, 126], [116, 74], [104, 36]] }),
  P({ hip: [12, 68], lean: 32, bend: 38, twist: 2, hy: -10, hd: -30, jaw: 4, fN: [-36, 0, 0], fF: [36, 0, 0], hN: [84, 12, 24], eN: [-0.4, 0.8, 1], hF: [92, 16, -10], eF: [0.1, 0.9, -1], cF: 1, pN: [-0.4, 1, 0], pF: [-0.4, 1, 0], mant: [18, 10] }),
  P({ hip: [8, 82], lean: 22, bend: 28, twist: 4, hy: -10, hd: -20, fN: [-36, 1, 7], fF: [29, 7, -9], hN: [54, 56, 30], eN: [-0.6, 0.6, 1], hF: [66, 62, -14], cF: 0.9, mant: [6, 0] }),
  P({ hip: [4, 93], lean: 12, bend: 19, twist: 4, hy: -11, hd: -9, fN: [-36, 3, 12], fF: [20, 0, 0], hN: [22, 70, 34], eN: [-0.8, 0.4, 0.9], hF: [46, 78, -16], cF: 0.7, mant: [3, 0] }),
  HOME,
];

// ---------------------------------------------------------------- the Toll Bar: sunk in a long lunge, the chain drawn out
// low behind him and cracked out dead level across the way
const B0 = { fN: [-50, 0, 0], fF: [34, 0, 0], eN: [-0.6, 0.1, 1], eF: [0.1, -1, -0.6], cF: 0.2, bF: 4, pF: [0.2, 1, 0.3], pN: [0.3, 1, 0.3] };
const BAR = [
  P({ hip: [-6, 94], lean: 6, bend: 8, twist: 18, hy: -26, hd: -2, fN: [-40, 3, 12], fF: [28, 0, 0], hN: [-46, 208, 26], eN: [-1, -0.2, 0.6], hF: [52, 122, -12], eF: [0.1, -1, -0.6], cF: 0.3, pF: [0.2, 1, 0.3], mant: [6, 0] }),
  P({ ...B0, hip: [-12, 80], lean: 12, bend: 8, twist: 26, hy: -34, hd: -6, hN: [-94, 82, 26], hF: [68, 116, -10], mant: [10, 4] }),
  P({ ...B0, hip: [-15, 76], lean: 12, bend: 8, twist: 30, hy: -38, hd: -6, jaw: 5, hN: [-101, 80, 24], hF: [70, 114, -10], mant: [6, 4] }),
  P({ ...B0, hip: [4, 74], lean: 22, bend: 14, twist: 0, hy: -14, hd: -18, jaw: 12, fF: [46, 5, -8], hN: [10, 63, 40], eN: [-0.8, 0.6, 0.8], hF: [20, 92, -20], cF: 0.6, mant: [26, 12] }),
  P({ ...B0, hip: [12, 69], lean: 27, bend: 17, twist: -12, hy: -2, hd: -24, jaw: 14, fN: [-51, 3, 18], fF: [54, 3, -5], hN: [62, 60, 34], eN: [-0.5, 1, 0.8], hF: [-8, 90, -22], eF: [-0.7, -0.4, -1], cF: 0.6, pN: [0.6, -0.6, 0.6], mant: [30, 20] }),
  P({ ...B0, hip: [17, 66], lean: 30, bend: 18, twist: -22, hy: 6, hd: -28, jaw: 14, fN: [-52, 5, 30], fF: [56, 0, 0], hN: [101, 51, 16], eN: [-0.2, 1, 0.6], hF: [-34, 84, -20], eF: [-0.9, -0.2, -0.9], cF: 0.6, pN: [0.2, -1, 0.4], mant: [30, 24] }),
  P({ ...B0, hip: [16, 67], lean: 29, bend: 18, twist: -20, hy: 5, hd: -26, jaw: 5, fN: [-52, 4, 24], fF: [56, 0, 0], hN: [100, 49, 16], eN: [-0.2, 1, 0.6], hF: [-32, 78, -20], eF: [-0.9, -0.2, -0.9], cF: 0.6, pN: [0.2, -1, 0.4], mant: [12, 12] }),
  P({ ...B0, hip: [9, 78], lean: 20, bend: 17, twist: -10, hy: 0, hd: -16, fN: [-52, 1, 8], fF: [42, 8, -10], hN: [66, 54, 28], eN: [-0.4, 0.9, 0.8], hF: [-14, 82, -20], eF: [-0.9, 0, -0.9], cF: 0.6, mant: [6, 3] }),
  P({ hip: [0, 90], lean: 11, bend: 14, twist: -2, hy: -8, hd: -7, fN: [-51, 3, 14], fF: [21, 0, 0], hN: [26, 66, 36], eN: [-0.7, 0.6, 0.8], hF: [10, 84, -18], cF: 0.6, mant: [3, 1] }),
  HOME,
];
// (and, at half his life, the second bar: the chain lies where it fell, he sinks over it with both fists on it, and
// throws himself back to haul it up taut at the ankles)
const H0 = { fN: [-52, 0, 0], fF: [56, 0, 0], cF: 1, pN: [-0.3, -1, 0.3], pF: [-0.3, -1, -0.3] };
const BAR2 = [
  P({ ...H0, hip: [15, 62], lean: 34, bend: 22, twist: -12, hy: 2, hd: -30, jaw: 6, fN: [-52, 3, 20], hN: [98, 26, 22], eN: [-0.3, 1, 0.8], hF: [40, 50, -18], eF: [0, 0.6, -1] }),
  P({ ...H0, hip: [14, 50], lean: 46, bend: 28, twist: -2, hy: 0, hd: -44, jaw: 4, fN: [-54, 6, 36], hN: [92, 13, 24], eN: [-0.5, 0.8, 1], hF: [70, 15, -8], eF: [-0.3, 0.8, -1] }),
  P({ ...H0, hip: [0, 42], lean: 28, bend: 16, twist: 4, hy: -8, hd: -30, jaw: 18, fF: [56, 0, -6], hN: [66, 12, 28], eN: [-0.9, 0.6, 1], hF: [84, 14, -8], eF: [0.2, 0.8, -1] }),
  P({ ...H0, hip: [-19, 37], lean: 13, bend: 9, twist: 12, hy: -14, hd: -12, jaw: 14, fF: [56, 0, -10], hN: [36, 11, 32], eN: [-1, 0.5, 1], hF: [58, 13, -8], eF: [0.3, 0.8, -1] }),
  P({ ...H0, hip: [-12, 66], lean: 7, bend: 12, twist: 10, hy: -12, hd: -4, jaw: 4, fF: [42, 8, -10], hN: [10, 56, 36], eN: [-0.9, 0.4, 0.9], hF: [38, 66, -14], cF: 0.8 }),
  P({ hip: [-6, 88], lean: 4, bend: 12, twist: 8, hy: -12, hd: -1, fN: [-51, 2, 12], fF: [21, 0, 0], hN: [-14, 70, 36], hF: [36, 78, -16], cF: 0.7 }),
  P({ hip: [-3, 98], lean: 3, bend: 11, twist: 6, hy: -13, hd: 1, fN: [-34, 8, 15], fF: [19, 0, 0], hN: [-28, 77, 36], hF: [37, 85, -16], cF: 0.6 }),
];

// ---------------------------------------------------------------- the Curtain: the arm put out level before him, for the
// chain to hang from down to the stones (the chain itself is live); and that arm beaten aside
const CU = { eN: [-0.2, -1, 0.5], cF: 0.8, pN: [0, 1, 0.4], pF: [0.3, 1, 0], bF: 4, coil: -0.4 };
const COIL = [
  P({ hip: [-4, 97], lean: 2, bend: 12, twist: -2, hy: -8, hd: 4, fN: [-29, 6, 12], fF: [19, 0, 0], hN: [30, 104, 44], eN: [-0.7, -0.8, 0.8], hF: [30, 92, -14], cF: 0.8, mant: [4, 0] }),
  P({ ...CU, hip: [-9, 92], lean: -2, bend: 10, twist: -16, hy: 4, hd: 3, jaw: 6, fN: [-38, 0, 0], fF: [23, 5, -8], hN: [74, 138, 30], hF: [-30, 100, -22], eF: [-1, -0.4, -0.5], mant: [6, 2] }),
];
const GUARD = [
  P({ ...CU, hip: [-10, 90], lean: -1, bend: 12, twist: -16, hy: 4, hd: 3, fN: [-38, 0, 0], fF: [27, 0, 0], hN: [75, 131, 30], hF: [-32, 98, -22], eF: [-1, -0.4, -0.5], mant: [0, 0] }),
  P({ ...CU, hip: [-11, 89], lean: -2, bend: 13, twist: -16, hy: 4, hd: 4, breath: 0.6, fN: [-38, 0, 0], fF: [27, 0, 0], hN: [73, 129, 30], hF: [-33, 96, -22], eF: [-1, -0.4, -0.5], mant: [1, 0] }),
];
const REEL = [
  P({ hip: [-14, 95], lean: -15, bend: -14, twist: 16, hy: -10, hd: -12, hr: -4, jaw: 18, fN: [-40, 0, 0], fF: [22, 8, -16], hN: [-82, 168, 30], eN: [-0.6, -0.6, 0.8], hF: [54, 158, -14], eF: [0.2, -0.8, -0.8], cN: 0.7, cF: 0.1, mant: [-10, 0] }),
  P({ hip: [-18, 88], lean: -10, bend: 2, twist: 14, hy: -10, hd: 12, hr: -5, jaw: 9, fN: [-46, 0, 0], fF: [19, 0, 0], hN: [-68, 104, 34], eN: [-0.8, 0.2, 0.8], hF: [30, 100, -10], cF: 0.3, mant: [6, 0] }),
  P({ hip: [-16, 86], lean: -4, bend: 20, twist: 10, hy: -12, hd: 20, hr: -4, jaw: 6, fN: [-46, 0, 0], fF: [19, 0, 0], hN: [-58, 78, 36], hF: [12, 84, -6], cF: 0.6, mant: [2, 0] }),
  P({ hip: [-11, 92], lean: 0, bend: 15, twist: 8, hy: -13, hd: 11, hr: -2, jaw: 2, fN: [-37, 8, 14], fF: [19, 0, 0], hN: [-50, 79, 36], hF: [22, 86, -10], cF: 0.6, mant: [1, 0] }),
  HOME,
];

// ---------------------------------------------------------------- the mantle torn off
const ROAR = [
  P({ hip: [-2, 97], lean: 6, bend: 22, twist: 4, hd: 10, fN: [-28, 0, 0], fF: [26, 0, 0], hN: [16, 146, 36], eN: [-0.6, -1, 0.9], hF: [40, 148, -10], eF: [0.4, -1, -0.8], cF: 1, pN: [-1, 0, 0], pF: [-1, 0, 0] }),
  P({ hip: [-3, 92], lean: 9, bend: 30, twist: 4, hd: 18, jaw: 4, fN: [-30, 0, 0], fF: [28, 0, 0], hN: [20, 136, 36], eN: [-0.6, -1, 0.9], hF: [46, 138, -10], eF: [0.4, -1, -0.8], cF: 1, pN: [-1, 0, 0], pF: [-1, 0, 0], mant: [2, 0] }),
  P({ hip: [-4, 104], lean: -8, bend: -8, twist: 12, hd: -6, jaw: 20, fN: [-32, 0, 0], fF: [30, 0, 0], hN: [-66, 192, 30], eN: [-0.6, 0.2, 0.9], hF: [76, 186, -16], eF: [0.6, 0.4, -0.9], cF: 0.4 }),
  P({ hip: [-5, 99], lean: -8, bend: -15, twist: 14, hy: -20, hd: -16, jaw: 30, fN: [-34, 0, 0], fF: [32, 0, 0], hN: [-72, 132, 36], eN: [-0.8, 0.2, 0.7], hF: [72, 136, -14], eF: [0.8, 0.3, -0.7], cF: 0.5, breath: 1.2 }),
  P({ hip: [-2, 95], lean: 4, bend: 14, twist: 8, hd: 2, jaw: 10, fN: [-32, 0, 0], fF: [30, 0, 0], hN: [-52, 88, 38], hF: [54, 92, -16], cF: 0.7 }),
  P({ hip: [-1, 100], lean: 4, bend: 12, twist: 7, hd: 0, fN: [-24, 6, 11], fF: [21, 0, 0], hN: [-43, 82, 37], hF: [46, 88, -16], cF: 0.7 }),
];

// ---------------------------------------------------------------- how he ends: struck back, down on one knee, a hand on the
// stones, and on his face
const DEATH = [
  P({ hip: [-10, 99], lean: -13, bend: -12, twist: 14, hd: -14, hr: -4, jaw: 22, fN: [-32, 0, 0], fF: [18, 6, -14], hN: [-58, 168, 34], eN: [-0.7, -0.2, 0.8], hF: [60, 160, -14], eF: [0.3, -0.8, -0.8], cN: 0.5, cF: 0.1 }),
  P({ hip: [-10, 92], lean: -2, bend: 16, twist: 6, hd: 12, jaw: 10, fN: [-36, 0, 0], fF: [18, 0, 0], hN: [-44, 82, 36], hF: [24, 121, 20], eF: [0.6, -0.8, -0.4], cF: 0.6, pF: [-1, 0, 0.3] }),
  P({ hip: [-4, 74], lean: 6, bend: 22, twist: 4, hd: 16, jaw: 8, fN: [-42, 2, 10], fF: [24, 0, 0], hN: [-40, 58, 38], hF: [32, 97, 20], eF: [0.6, -0.8, -0.4], cF: 0.7, pF: [-1, 0, 0.3] }),
  P({ hip: [-6, 57], lean: 8, bend: 26, twist: 4, hd: 20, jaw: 6, fN: [-60, 6, 64], fF: [27, 0, 0], hN: [-38, 38, 38], hF: [33, 77, 18], eF: [0.6, -0.8, -0.4], cF: 0.7, pF: [-1, 0, 0.3] }),
  P({ hip: [-4, 55], lean: 20, bend: 30, twist: 2, hd: 14, jaw: 5, fN: [-60, 6, 64], fF: [28, 0, 0], hN: [4, 36, 38], eN: [-0.6, 0.4, 1], hF: [48, 76, -8], cF: 0.4 }),
  P({ hip: [0, 53], lean: 34, bend: 34, twist: 0, hd: 6, jaw: 8, fN: [-60, 6, 64], fF: [30, 0, 0], hN: [48, 20, 36], eN: [-0.5, 0.6, 1], hF: [76, 10, -8], eF: [0.2, 0.8, -1], cF: 0.1, bF: 70, pF: [0, 1, 0] }),
  P({ hip: [6, 40], lean: 54, bend: 24, twist: -2, hd: 8, jaw: 8, fN: [-66, 6, 90], fF: [22, 8, 20], hN: [66, 14, 40], eN: [-0.4, 0.6, 1], hF: [98, 10, -14], eF: [0.2, 0.8, -1], cF: 0.1, bF: 70, pF: [0, 1, 0] }),
  P({ hip: [8, 34], lean: 63, bend: 16, twist: -3, hy: -10, hd: -4, jaw: 8, fN: [-73, 5, 115], fF: [-12, 12, 78], hN: [56, 12, 50], eN: [-0.6, 0.6, 1], hF: [112, 10, -19], eF: [0.2, 0.8, -1], cF: 0.1, bF: 45, pF: [0, 1, 0] }),
  P({ hip: [10, 28], lean: 72, bend: 8, twist: -4, hy: -20, hd: -16, jaw: 8, fN: [-80, 4, 140], fF: [-48, 10, 130], hN: [44, 11, 58], eN: [-0.9, 0.5, 1], hF: [126, 10, -24], eF: [0.1, 0.8, -1], cF: 0.1, bF: 20, pF: [0, 1, 0] }),
  P({ hip: [12, 20], lean: 84, bend: -3, twist: -4, hy: -44, hd: -22, hr: 8, jaw: 8, fN: [-84, -3, 160], fF: [-76, -2, 160], hN: [36, 10, 62], eN: [-0.9, 0.4, 1], hF: [138, 9, -26], eF: [0, 0.6, -1], cN: 0.6, cF: 0.3, pN: [0, 1, 0], pF: [0, 1, 0] }),
  P({ hip: [12, 18], lean: 85, bend: -4, twist: -4, hy: -52, hd: -20, hr: 12, jaw: 5, shut: 1, fN: [-84, -5, 168], fF: [-76, -4, 168], hN: [36, 9, 62], eN: [-0.9, 0.3, 1], hF: [138, 8, -26], eF: [0, 0.5, -1], cN: 0.4, cF: 0.3, pN: [0, 1, 0], pF: [0, 1, 0] }),
];

// (the hook back in his fist: he comes up out of the haul)
const GATHER = [
  P({ hip: [-5, 96], lean: -4, bend: 5, twist: 6, hy: -14, hd: 4, fN: [-34, 0, 0], fF: [25, 7, -9], hN: [4, 104, 34], eN: [-0.9, 0.2, 0.8], hF: [32, 104, -14], cF: 0.8, pN: [0, 1, 0.4], pF: [-0.3, 0.8, 0.4], mant: [1, 0] }),
  HOME,
];
// (and out of the Curtain: the arm sinks as the folds fall from it)
const LOWER = [
  P({ hip: [-8, 93], lean: 1, bend: 13, twist: -11, hy: 0, hd: 4, fN: [-38, 0, 0], fF: [22, 6, -8], hN: [52, 106, 34], eN: [-0.4, -1, 0.6], hF: [-10, 94, -20], eF: [-0.9, 0, -0.7], cF: 0.7, pN: [0, 1, 0.4], mant: [2, 0] }),
  P({ hip: [-5, 98], lean: 2, bend: 12, twist: -5, hy: -5, hd: 3, fN: [-38, 1, 6], fF: [19, 0, 0], hN: [16, 86, 38], eN: [-0.8, -0.6, 0.8], hF: [10, 90, -18], eF: [-0.9, 0.2, -0.9], cF: 0.6, mant: [2, 0] }),
  HOME,
];

export const CLIPS = {
  idle: { d: [12, 11, 12, 12, 11], p: IDLE, loop: true },
  walk: { d: Array(12).fill(6), p: WALK, loop: true },          // five px every six ticks
  wake: { d: [20, 8, 12, 6, 40], p: WAKE },
  lash: { d: [7, 7, 10, 10, 4, 4, 8, 10, 6, 6, 6], p: LASH },         // over at 34 (frame 4), down at 42 (frame 6)
  spin: { d: [5, 5, 5, 4], p: SPIN, loop: true },
  hurl: { d: [3, 6, 40], p: HURL },
  bite: { d: [5], p: BITE },
  haul: { d: [6, 6, 8, 6], p: HAUL, loop: true },
  gather: { d: [6, 6], p: GATHER },
  slam: { d: [6, 8, 9, 9, 3, 12, 7, 7, 6], p: SLAM },             // down at 32 (frame 4)
  bar: { d: [8, 10, 20, 2, 2, 7, 15, 6, 6, 6], p: BAR },         // let go at 38 (frame 3), the arm through at 40, level at 42
  bar2: { d: [7, 23, 3, 17, 7, 6, 6], p: BAR2, bare: true },     // hauled up at 30 (frame 2)
  coil: { d: [6, 6], p: COIL },
  guard: { d: [14, 14], p: GUARD, loop: true },
  lower: { d: [6, 6, 6], p: LOWER },
  reel: { d: [6, 14, 26, 7, 30], p: REEL },
  roar: { d: [6, 8, 6, 30, 12, 10], p: ROAR, off: 2 },               // the mantle goes at 14 (frame 2)
  death: { d: [10, 14, 16, 16, 14, 16, 6, 5, 7, 8, 60], p: DEATH, bare: true },   // the knee at 40, the hand at 70, his face at 104
};
