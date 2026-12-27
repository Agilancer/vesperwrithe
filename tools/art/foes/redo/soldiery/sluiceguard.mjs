// The Sluice Guard: a river man in harness. A hog-faced bascinet with a gilt eye slit and a green feather, a forest tabard, waxed boots over his
// greaves, a short green cape; and a bill as long as he can carry, which he goes over ditches on.
import { guard, V3, PAL, M, GD, STEEL, HIDE, clamp, lerp, step, lum, HEADS, SKIRT, PLUME, fold, FG, haft, flatOf, board, off, smooth, strand, S, DARK, FOREST, VOID, gorget, RAG, TAB, GAUNT, plates, make, blow, march, backOf, arc, breath, guards, dead } from './_harness.mjs';
const { add } = V3, SN = PAL.PHOBOS.bone;
HEADS.sluiceguard = { rise: 3, fold: -1, px: `
  .........CD..........
  .......BCDEDC........
  ......BCDEEDDC.......
  .....BCDEEDDDDC......
  ....ABCDEDDDDDDC.....
  ...ABCCDDDDDDDDDC....
  ...ABCCDDCTTTTTTTT...
  ...ABCCDCTt#######...
  ...ABCCDCtDEEEEEEED..
  ...ABBCCCCDDDEEEEEEED
  ...AABCCDCC#DD#DDDEEE
  ....ABBCCBCD#DD#DDDC.
  ....AABBCCBBCCDDCC...
  .....AAABBCCBBBB.....
  .......AAAAABB.......` };
const LOOK = { id: 'sluiceguard', skin: PAL.HERO.skin, hat: [DARK[0], DARK[1], DARK[2], DARK[4], DARK[5]], trim: [GD[4], GD[2]], ink: { '#': VOID } };
export const AT = 37;
const EDGE = smooth([[-7, 5.6], [-3, 7.8], [3, 7.6], [8, 5.6], [13, 1.6]]);
// (slide: how far his hands have gone up it: what is under them is no longer over them)
export const bill = (c, h, U, p) => { const W = flatOf(U, p.wr || 0), A = AT - (p.slide || 0), at = (P) => P.map(([a, b]) => [a + A, b]); haft(c, h, U, -(p.foot || 25), A + 1, 1.2, M.brown, { wrap: [[-3, 3, M.hide], [-(p.foot || 25), -(p.foot || 25) + 3, S.bright]] });
  board(c, h, U, W, at([[-7, 0.8], ...EDGE, [20, -0.4], [12, -2], [2, -1.8], [-7, -0.8]]), (a, b) => { const e = off(EDGE, a - A, b), q = a - A; if (q > 13) return b > -1 ? STEEL[5] : STEEL[3]; return e < 1.2 ? STEEL[5] : e < 2.3 ? STEEL[4] : b < 0 ? STEEL[2] : STEEL[3]; });
  board(c, h, U, W, at([[-2.4, -1], [-0.6, -5.6], [-3.6, -7.6], [-0.4, -7.2], [2.4, -4.6], [2.6, -1]]), (a) => STEEL[a - A > 0 ? 4 : 2], { lift: 0.4 }); haft(c, h, U, A - 9, A - 6, 1.7, M.gold); };
const plate = S.dark, green = S.forest;
const trunk = ({ u, s, as, full, v }) => { if (u < 1.6) return green(v, -1); if (u < 3.9) return as < 1.7 ? GD[u > 2.7 ? 5 : 3] : M.hide(v, u > 3 ? 1 : 0); if (u > 16) return plate(v, -1); if (as > full * 0.29) return plate(v, -1); if (u > 15) return SN[v > 0.4 ? 5 : 3]; const f = (as * 0.55) % 1.6; return green(v, u < 8 && f < 0.5 ? -1 : 0); };
export const RIG = guard({ id: 'sluiceguard', head: LOOK, neck: 2.6, neckS: plate, weapon: bill, wlen: AT + 20, trunk, build: { shr: 8.3, foot: 1.04 },
  ...plates(DARK, null, PAL.PHOBOS.black, { tassets: false, pauld: { n: 2, r: 5.2 } }),
  cloth: [RAG(green, { len: 24, dv: -0.3 }), ...TAB(green, SN, { len: 16 }), PLUME({ id: 'plume', root: [9, 1], a0: -48, curl: -84, len: 19, ramp: FOREST, stiff: 0.7, up: 1, w: [1, 2, 1.9, 1.4, 0.5] })],
  over: (c) => { gorget(plate)(c);  },
  stand: { hip: [0, 32.8], lean: 2, curl: 2, yaw: 46, hyaw: 42, pn: [-1, 0.35, 0.3], hn: [8, 31, 12], w: 158, both: 11, fn: [7.4, 0, 0], ff: [-7, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
const SHLD = P({ pn: [-0.6, 0.75, 0.45], hip: [-4, 31.6], lean: -4, curl: -3, yaw: 62, hyaw: 44, hn: [-12, 52, 13], w: 216, both: -12, fn: [11, 2, -14], ff: [-8.6, 0, 0], ha: 1 });
// new. The butt of the bill set on the flags a stride before him, both hands high on it, his weight thrown back; and over he goes. fly: a key of
// it, d what he has come on by since the butt was set at x = 34 (he goes 5.4 px a tick: ./../../../../../src/foes/redo/sluiceguard.js)
const V_ = 5.4, FOOT = 34, pole = (hx, hh, d) => { const bx = FOOT - d, L = Math.min(56, Math.hypot(hx - bx, hh)); return { hn: [hx, hh, 5], w: 180 - Math.atan2(hx - bx, hh) * 180 / Math.PI, foot: L, slide: clamp(L - 27, 0, 26), wr: 0 }; };
const PLANT = P({ hip: [-9, 24.6], lean: -9, curl: 2, yaw: 50, hyaw: 40, ...pole(6, 42, 0), both: 8, pn: [-0.4, 0.5, 0.6], fn: [4, 0, 0], ff: [-17, 0, 0], ha: 7 });
const fly = (t, hip, lean, hand, n, f, o = {}) => P({ hip, lean, curl: 2, yaw: 42, hyaw: 38, ...pole(hand[0], hand[1], t * V_), both: 8, fn: n, ff: f, ...o });
// new. The bill sent round before him, hand to hand
const MILL = (i, o) => P({ hip: [-3, 30.4 - (i % 4) * 0.25], lean: 4, curl: 3, yaw: 30, hyaw: 38, hn: [17, 35, 10], w: 20 + i * 45, both: 5 * (i % 4 < 2 ? 1 : -1), foot: 27, wz: 0, fn: [9, 0, 0], ff: [-11, 0, 0], ha: 3, ...o });
// (what it leaves: two crescents, one off the blade and one off the butt, broad at the steel and gone a fifth of the way round)
const disc = (rig, fr, i) => (F) => { const D = F.img.d, w = F.w, p = fr[i].p, cx = p.hn[0] + F.ox, cy = -p.hn[1] + F.oy, seen = new Set(); for (const [half, R, th] of [[0, 50, 5], [180, 28, 4]]) for (let j = 0; j < 150; j++) { const a = ((90 - p.w + half - 3 - j * 0.5) * Math.PI) / 180, t = th * (1 - j / 150) ** 0.7; for (let r = 0; r <= t; r += 0.5) { const x = Math.round(cx + Math.cos(a) * (R - r)), y = Math.round(cy + Math.sin(a) * (R - r)), k = y * w + x; if (x < 0 || y < 0 || x >= w || y >= F.h || y - F.oy > -2 || (D[k] && !seen.has(k)) || seen.has(k)) continue; seen.add(k); D[k] = STEEL[r < 1 && j < 90 ? 5 : r < 2.4 && j < 120 ? 4 : 2] ?? STEEL[4]; } } };
export const POSES = { IDLE: P(), PLANT, MILL: MILL(1) };
const W8 = march(P, { adv: 5, dur: 7, h: 31.4, x0: 9.4, turn: 6, hipTurn: 5, lift: [4.8, 5.8, 2.8], each: (i, { b, late, s }) => ({ lean: 5, curl: 4, hn: [8 + s * 0.6, 30.4 + late * 1.1, 12], w: 158 + late * 2 + s * 1.6, ha: -b * 1.2, hy: late * 0.6 }) }).frames.map((q) => [7, q.p, { go: 5 }]);
export const CLIPS = {
  idle: breath((d, l) => P({ hip: [-d * 0.5, 32.8 - d], curl: 2 + d * 1.5, hn: [8 + l * 0.5, 31 - l * 1.1, 12], w: 158 - l * 2, foot: (29.6 - l * 1.1) / Math.cos((22 + l * 2) * Math.PI / 180), ha: d * 2 }), 9),
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  attack: { keys: blow(P, { tell: SHLD, dur: { held: 19, over: 10, found: 7 }, pre: P({ hip: [1, 32], lean: 3, yaw: 44, hyaw: 44, hn: [6, 56, 12], w: 174, both: -12, fn: [17, 4, -14], ff: [-10, 0, 0] }), live: [[P({ hip: [6, 29.6], lean: 16, curl: 2, yaw: -6, hyaw: 42, hn: [28, 45, 9], w: 108, both: -12, fn: [21, 0, 0], ff: [-14, 1, 18], ha: -6 }), { hit: { s0: 2, from: 0.6 }, sm: arc({ s1: 52, from: 0.35 }) }], [P({ hip: [7, 27], lean: 25, curl: 6, yaw: -8, hyaw: 40, hn: [28, 31, 9], w: 78, both: -12, fn: [21, 0, 0], ff: [-14, 1.4, 24], ha: -8 }), { hit: { s0: 2, from: 0.4 }, sm: arc({ s1: 52, th: 2, back: 2, from: 0.55 }), ev: 'fell', pt: [70, 0] }]],
    over: P({ hip: [6, 26.4], lean: 26, curl: 8, yaw: 0, hyaw: 38, hn: [24, 26, 10], w: 68, both: -12, fn: [21, 0, 0], ff: [-14, 1, 20], ha: 0 }), home: [P({ hip: [3, 29.6], lean: 12, yaw: 24, hn: [14, 29, 12], w: 112, both: -11, fn: [15, 1.6, -8], ff: [-12, 0, 0] })] }) },
  vault: { keys: [[6, P({ hip: [-2, 32], lean: 1, yaw: 46, hn: [6, 40, 12], w: 176, both: -8, fn: [7, 0, 0], ff: [-9, 0, 0] }), {}], [5, P({ hip: [-5, 29], lean: -2, yaw: 46, hn: [7, 46, 12], w: 150, both: 8, fn: [6, 0, 0], ff: [-13, 0, 0] }), {}], [13, PLANT, { tell: ['heavy', 24], at: [34, 5], ev: 'set', pt: [34, 0] }], [11, P({ ...PLANT, hip: [-10, 23.4], curl: 4, ha: 9, ...pole(5.4, 41, 0) }), {}],
    [4, fly(0, [-1, 34], 6, [12, 48], [8, 2, -20], [-12, 1.6, 34], { ha: 2 }), { ev: 'off', pt: [-8, 0] }], [4, fly(4, [-1, 42], -10, [9, 54], [15, 20, 10], [-4, 14, 36], { ha: 0 }), {}], [4, fly(8, [-3, 48], -34, [2, 57], [27, 33, -42], [23, 46, -58], { ha: 4 }), { hit: [6, -56, 28, 20] }], [4, fly(12, [-3, 49], -46, [-6, 58], [32, 39, -68], [31, 54, -88], { ha: 8 }), { hit: [8, -58, 34, 20] }], [4, fly(16, [-1, 45], -38, [-8, 56], [31, 33, -64], [32, 47, -82], { ha: 8 }), { hit: [8, -56, 34, 18] }],
    [3, fly(20, [2, 36], -16, [-2, 46], [17, 14, -30], [10, 9, -24], { ha: 8 }), {}], [7, P({ hip: [0, 18], lean: 27, curl: 14, yaw: 36, hyaw: 36, hn: [-2, 23, 14], w: 66, both: 13, foot: 27, fn: [13, 0, 0], ff: [-13, 1, 40], ha: 16 }), { ev: 'land', pt: [46, 0] }], [15, P({ hip: [0, 19], lean: 25, curl: 15, yaw: 36, hyaw: 36, hn: [-1, 22.6, 14], w: 66, both: 13, foot: 27, fn: [13, 0, 0], ff: [-13, 1, 38], ha: 22 }), {}], [7, P({ hip: [0, 27], lean: 10, curl: 7, hn: [7, 27, 13], w: 104, both: 11, fn: [10, 0, 0], ff: [-10, 0, 0], ha: 8 }), {}], [5, P({ hip: [0, 32], lean: 4, hn: [8, 30, 12], w: 170 }), {}]] },
  // a mill wheel of it: a light blow is struck aside by the haft
  guardin: { keys: [[4, P({ hip: [-1.6, 31.4], lean: 3, yaw: 38, hn: [13, 34, 11], w: 128, both: 8, fn: [8.4, 1, -4], ff: [-9, 0, 0] }), {}], [3, MILL(0, { w: 74 }), { ev: 'whirl', pt: [17, 34] }]] },
  guard: { loop: 1, keys: Array.from({ length: 8 }, (_, i) => [3, MILL(-i), i % 4 === 0 ? { ev: 'whirl', pt: [17, 34], sm: disc } : { sm: disc }]) },
  guardhit: { keys: [[3, P({ hip: [-6, 29.6], lean: -4, curl: 2, yaw: 36, hyaw: 36, hn: [13, 38, 11], w: 146, both: 9, foot: 27, fn: [7, 1.6, -8], ff: [-12, 0, 0], ha: 6 }), {}], [5, P({ hip: [-4.6, 30], lean: 0, curl: 3, yaw: 34, hyaw: 36, hn: [15, 36, 11], w: 96, both: 7, foot: 27, fn: [8, 0, 0], ff: [-11.6, 0, 0], ha: 5 }), {}]] },
  guardout: { keys: [[4, P({ hip: [-2, 31], lean: 4, yaw: 36, hn: [14, 33, 11], w: 120, both: 9, fn: [8.4, 0, 0], ff: [-10, 0, 0] }), {}], [4, P({ hip: [-0.8, 32], lean: 3, w: 150 }), {}]] },
  hurt: { keys: [[4, P({ hip: [-4, 31.6], lean: -17, curl: -9, yaw: 62, hyaw: 32, hn: [8, 37, 13], w: 184, hf: [15, 47, -8], handF: 'open', fn: [8, 5, -24], ff: [-9, 0, 0], ha: -18 }), {}], [5, P({ hip: [-5, 29.6], lean: -7, curl: 0, yaw: 54, hyaw: 34, hn: [9, 31, 13], w: 128, hf: [13, 40, -8], handF: 'open', fn: [6, 0, 0], ff: [-12, 0, 0], ha: -4 }), {}], [4, P({ hip: [-2, 31], lean: 9, curl: 7, hn: [8, 28, 12], w: 146, fn: [8, 0, 0], ff: [-9.6, 0, 0], ha: 8 }), {}]] },
  // killed: he goes down the haft of his own bill hand under hand, and hangs from it a moment on his knees; it comes over, and he with it
  death: { keys: [[4, P({ hip: [-4, 31.6], lean: -17, curl: -10, yaw: 60, hyaw: 32, hn: [7, 38, 13], w: 180, hf: [14, 46, -8], handF: 'open', fn: [9, 5, -24], ff: [-8, 0, 0], ha: -18 }), {}], [8, P({ hip: [-3, 24], lean: 18, curl: 12, yaw: 44, hyaw: 32, hn: [12, 42, 12], w: 180, both: -9, foot: 41, fn: [6, 0, 0], ff: [-13, 1, 40], ha: 18 }), { ev: 'set', pt: [12, 0] }], [10, P({ hip: [-5, 15], lean: 22, curl: 18, yaw: 44, hyaw: 32, hn: [12, 33, 12], w: 178, both: -8, foot: 32, fn: [-13, 1, 62], ff: [-18, 1, 64], ha: 30 }), { ev: 'knee', pt: [0, 0] }], [5, P({ hip: [-3, 12], lean: 46, curl: 14, yaw: 46, hyaw: 34, hn: [22, 25, 12], w: 142, both: -7, foot: 30, fn: [-19, 1, 70], ff: [-22, 1, 70], ha: 22 }), {}],
    [4, P(dead({ hip: [-6, 7], lean: 82, curl: 4, yaw: 62, hyaw: 48, hn: [36, 6, 13], hf: [34, 5, -6], handN: 'fist', legs: { n: [[-7, 5, 5], [-20, 4, 6], 160], f: [[-20, 4.4, -6], [-33, 3.2, -8], 172] }, fn: [0, 0, 0], ff: [0, 0, 0], ha: 6, floorW: [37, 5, 92, 9] })), { ev: 'heap', pt: [14, 0] }], [30, P(dead({ hip: [-6, 6.4], lean: 87, curl: 2, yaw: 64, hyaw: 50, hn: [36, 3, 13], hf: [34, 3, -6], handN: 'fist', legs: { n: [[-7, 5, 5], [-20, 3.4, 6], 160], f: [[-20, 4.4, -6], [-33, 3.2, -8], 172] }, fn: [0, 0, 0], ff: [0, 0, 0], ha: 4, floorW: [37, 3.4, 90, 9] })), {}]] },
};
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS);
