// The halberdier of the red line: the big one, a hired man in slashed and puffed sleeves and breeches of red and gold, a black breastplate, a
// high-combed morion and a great ginger beard; and the halberd.
import { guard, V3, PAL, M, GD, RED, STEEL, HIDE, clamp, lum, mat, HEADS, SKIRT, fold, drawRings, FG, haft, flatOf, board, off, smooth, arc, crest, flat, laid, faces } from './_guard.mjs';
const { add } = V3, CU = PAL.ARMS.copper;
HEADS.redhalberd = { rise: 6, fold: -1, dx: 1, px: `
  .......DEEEDC......
  .....CDEDDDDEDC....
  ....CDDCAAAACDDC...
  ....DDABBCCBBADD...
  ....DABCDDDDCBAD...
  E...ABCDEEDDDCBA...E
  DE.TTTTTTTTTTTTTT.ED
  .DDCCCCCCCCCCCCCCCD.
  ..AABBBBBBBBBBBBBA..
  ......1223mmmrrrr..
  ......1122mmmmweL..
  ......1122ssmmllLl.
  ......11uvvmVVVv...
  .......UuvVuV##V...
  .......UuvVvuVVu...
  .......UUuvVvVVvu..
  ........UuvvVvvu...
  ........UUuvvVvu...
  .........UUuvvu....
  ..........UUuu.....` };
const LOOK = { id: 'redhalberd', skin: PAL.HERO.skin, hair: CU, beard: [CU[0], CU[1], CU[2], CU[3]], hat: STEEL.slice(1), trim: [GD[4], GD[3]], brow: CU[1] };
export const AT = 34;
const EDGE = smooth([[-8.4, 9.4], [-4, 12], [0.6, 12.8], [5, 12], [8.4, 9.4]]);
const halberd = (c, h, U, p) => { const W = flatOf(U, p.wr || 0), at = (P) => P.map(([a, b]) => [a + AT, b]); haft(c, h, U, -(p.foot || 26), AT + 3, 1.15, M.brown, { wrap: [[-3, 3, M.hide], [AT - 9, AT - 7.4, M.gold]] });
  board(c, h, U, W, at([[-2.6, 0.8], [-4.4, 5], ...EDGE, [4.4, 5], [2.6, 0.8]]), (a, b) => { const e = off(EDGE, a - AT, b); return e < 1.3 ? STEEL[5] : e < 2.7 ? STEEL[4] : e < 3.5 ? STEEL[1] : STEEL[a - AT > -1.4 ? 3 : 2]; });
  board(c, h, U, W, at([[1.8, 0], [2.4, -3], [0.6, -6.4], [-3.4, -8.8], [-1, -4.4], [-1.8, 0]]), (a) => STEEL[a - AT > 0.2 ? 5 : 3], { lift: 0.4 }); board(c, h, U, W, at([[2, -1.5], [6, -1.8], [17, 0], [6, 1.8], [2, 1.5]]), (a, b) => (b > 0.3 || a - AT > 13 ? STEEL[5] : STEEL[3]), { lift: 0.3 }); haft(c, h, U, AT - 2.6, AT + 2.8, 1.75, M.gold); };
const trunk = ({ u, as, full, v, s }) => { if (u < 1.8) return M.wine(v, -1); if (u < 4) return as < 1.6 ? GD[u > 2.8 ? 5 : 3] : M.cream(v, u > 3 ? 0 : -1); if (as > full * 0.3) return M.dull(v, -1); if (u > 14.8) return GD[v > 0.4 ? 4 : 2]; if (as < 0.6) return GD[v > 0.5 ? 4 : 3]; return M.dull(v + (s < 0 ? 0.1 : 0), u < 7.4 ? -1 : 0); };
const Y = mat(GD, 3, [0.3, 0.7, 0.99]);
export const RIG = guard({ id: 'redhalberd', head: LOOK, neck: 2.8, weapon: halberd, wlen: AT + 14, trunk, build: { torso: 17.4, shr: 9, ww: 1, wd: 1.04, belly: 1.1, cw: 1.06, foot: 1.06 },
  legs: { R: M.cream, boot: M.brown, kind: 'shoe', slop: { S: [M.red, Y], band: M.gold } }, arm: { S: M.red, S2: Y, kind: 'puff', F: M.red, band: M.gold, cuff: M.black, cuff0: 0.34, trim: GD, hand: PAL.HERO.skin },
  cloth: [SKIRT('lap', { a0: -120, a1: 120, n: 8, kn: 4, u: 2.6, rf: 5.8, rs: 7.2, len: 6.5, flare: 0.7, paint: fold(M.dull, { hem: [1.2, GD], pl: 1.6 }) })],
  over: (c) => drawRings(c.V, c.gf, [[15.4, 5, 6.6, 0.4], [17, 4.4, 5.2, 0.2], [18.4, 3.6, 4.4, 0]], (q) => (q.back ? 0 : M.dull(q.v, q.i > 1.3 ? 0 : -1)), FG.collar, { bias: 4 }),
  stand: { hip: [0, 33], lean: 2, curl: 2, yaw: 48, hyaw: 42, pn: [-1, 0.35, 0.3], hn: [6, 30, 12], w: 154, both: 11, fn: [8.4, 0, 0], ff: [-7.4, 0, 0] } });
export const P = RIG.P;
export const POSES = { IDLE: P(), ATTACK: P({ pn: [-0.6, 0.75, 0.45], hip: [-4, 31], lean: 2, curl: -3, yaw: 64, hyaw: 44, hn: [-14, 49, 13], w: 214, both: -12, fn: [11, 2, -14], ff: [-8.6, 0, 0], ha: 0 }) };

// ---------------------------------------------------------------------------------------------- what he does
import { blow, march, backOf, dart, maker } from './_clips.mjs';
const T = POSES.ATTACK;
const LAID = P({ hip: [-4, 27.6], lean: 12, curl: 5, yaw: 88, hyaw: 46, hn: [-13, 30, 11], w: -92, wr: 30, both: -13, fn: [11.6, 1.2, -8], ff: [-11, 0, 0], ha: -6 }), LEVEL = P({ hip: [-7, 28], lean: -5, curl: -1, yaw: 68, hyaw: 44, hn: [-15, 43, 12], w: 88, both: 15, pn: [-0.5, 0.8, 0.4], fn: [10, 1.4, -10], ff: [-15, 0, 0], ha: 2 });
const TRAIL = P({ hip: [-3, 21.6], lean: 26, curl: 12, yaw: 78, hyaw: 40, hn: [-9, 20, 13], w: -66, wr: 180, both: -13, fn: [12, 0, 0], ff: [-14, 1, 30], ha: 6 }), HAFT = P({ hip: [-4, 31], lean: -5, curl: -2, yaw: 40, hyaw: 40, hn: [4, 40, 13], w: 176, both: -14, fn: [10.4, 1.4, -10], ff: [-10, 0, 0], ha: 2 });
// the beak set to the flags before his toes, both hands high on the haft
const HOOK = P({ hip: [-5, 32], lean: 1, curl: 3, yaw: 50, hyaw: 36, hn: [16, 46, 13], w: 16, wr: 180, both: -9, pn: [-0.4, 0.7, 0.6], fn: [9, 0, 0], ff: [-11, 0, 0], ha: 14 });
export const BAR = P({ hip: [-4, 28.4], lean: 4, curl: 3, yaw: 44, hyaw: 38, hn: [19, 36, 11], w: 200, both: 12, fn: [11, 0, 0], ff: [-13, 0, 0], ha: 2 });
const W8 = march(P, { adv: 5, dur: 5, h: 30.9, x0: 10, turn: 5, hipTurn: 5, lift: [5, 6, 3], each: (i, { b, late, s }) => ({ lean: 5, curl: 3, hn: [6 + s * 0.8, 28.4 + late * 1.4, 12], w: 154 + late * 3 + s * 2, ha: -b * 1.4, hy: late * 0.8 }) }).frames.map((q) => [5, q.p, { go: 5 }]);
const fl = (o) => P({ wn: null, handN: 'open', handF: 'open', ...o });
// dead: over on his side, one knee left up, and his cape come down over his back and his hip, spread on the flags behind
const FLAT = { hip: [-9, 6.4], lean: 87, curl: 2, yaw: 74, hyaw: 54, hn: [21, 3, 14], hf: [19, 3, 4], fn: [-39, 1, 76], ff: [-22, 0, 4], ha: 8, eye: 4, floorW: [22, 1.4, 90, -10], legs: { n: [[-9, 5, 3], [-22, 3.4, 4], 158], f: [[-24, 4.4, -9], [-37, 3.2, -14], 172] } };
const OVERHIM = (h, up) => Array.from({ length: 8 }, (_, j) => Array.from({ length: 7 }, (_, i) => { const t = 1 - j / 7, u = i / 6; return [10 - i * 4.9 + Math.sin(j * 1.9 + i) * 0.7 - t * u * 3, -Math.max(1, (h + up * (1 - u) - u * 3.4) * (1 - 0.82 * t ** 2.2) + Math.sin(j * 2.3 + i * 0.8) * 0.8), -7 + t * 21]; }));
export const CLIPS = {
  // a heavy thing to hold up: the head of it leans out, and he brings it back
  idle: { loop: 1, keys: [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 2 * Math.PI, d = (1 - Math.cos(a)) / 2, l = (1 - Math.cos(a - 0.9)) / 2; return [8, P({ hip: [-d * 0.6, 31.9 - d * 0.9], curl: 2 + d * 1.6, hn: [6 + l * 0.6, 29 - l * 1.2, 12], w: 154 - l * 5, foot: (28.4 - l * 1.2) / Math.cos((26 + l * 5) * Math.PI / 180), ha: d * 3 }), {}]; }) },
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  // the great chop, down from behind his head
  attack: { keys: blow(P, { tell: T, dur: { held: 20, first: 14, over: 14 }, coil: { hip: [-5, 30], hn: [-14, 49, 13], w: 220 }, pre: P({ hip: [1, 31.6], lean: 4, yaw: 44, hyaw: 44, hn: [6, 55, 12], w: 172, both: -12, fn: [17, 4, -14], ff: [-10, 0, 0] }), live: [[P({ hip: [6, 29], lean: 17, curl: 2, yaw: -6, hyaw: 42, hn: [30, 42, 9], w: 104, both: -12, fn: [22, 0, 0], ff: [-15, 1, 18], ha: -6 }), { hit: [33, -61, 44, 25], sm: arc({ s1: 44, from: 0.35 }) }], [P({ hip: [7, 26.4], lean: 26, curl: 5, yaw: -10, hyaw: 40, hn: [30, 28, 9], w: 78, both: -12, fn: [22, 0, 0], ff: [-15, 1.4, 24], ha: -8 }), { hit: [33, -36, 43, 29], sm: arc({ s1: 44, th: 2, back: 2, from: 0.55 }) }]],
    over: P({ hip: [6, 25.8], lean: 27, curl: 8, yaw: 0, hyaw: 38, hn: [25, 21, 10], w: 68, both: -12, fn: [22, 0, 0], ff: [-15, 1, 20], ha: -2 }), overX: { ev: 'chop', pt: [57, 0] }, home: [P({ hip: [3, 29], lean: 13, yaw: 24, hn: [15, 26, 12], w: 106, both: -11, fn: [15, 1.6, -8], ff: [-13, 0, 0] })] }) },
  // laid out level behind him, and round
  reap: { keys: blow(P, { tell: LAID, dur: { held: 19 }, coil: { yaw: 94, hip: [-5, 26.6], hn: [-14, 29, 10] }, pre: P({ hip: [0, 27.4], lean: 15, curl: 4, yaw: 54, hyaw: 44, hn: [2, 26, 17], w: -20, wz: 46, both: -12, fn: [17, 3, -12], ff: [-12, 0, 0] }), live: [[P({ hip: [6, 26.6], lean: 22, curl: 4, yaw: 0, hyaw: 42, hn: [28, 25, 12], w: 78, wz: 6, wr: 30, both: -12, fn: [22, 0, 0], ff: [-15, 1, 20], ha: -6 }), { hit: [31, -29, 44, 25], sm: flat({ x0: -22, x1: 75, y: 18, ry: 11 }) }], [P({ hip: [6.4, 27], lean: 19, curl: 3, yaw: -20, hyaw: 42, hn: [30, 30, 6], w: 92, wz: -8, wr: 30, both: -12, fn: [22, 0, 0], ff: [-15, 1, 20], ha: -4 }), { hit: [32, -38, 45, 18], sm: flat({ x0: 28, x1: 77, y: 30, ry: 4, th: 2, t0: 120 }) }]],
    over: P({ hip: [5, 28], lean: 13, curl: 3, yaw: -22, hyaw: 40, hn: [24, 34, 3], w: 108, wz: -26, both: -12, fn: [22, 0, 0], ff: [-15, 0.6, 14] }), home: [P({ hip: [2, 30], lean: 8, yaw: 14, hn: [15, 33, 9], w: 132, both: -11, fn: [15, 1.6, -8], ff: [-12, 0, 0] })] }) },
  // the spike, levelled from the cheek
  impale: { keys: blow(P, { tell: LEVEL, pre: P({ hip: [0, 30.6], lean: 8, yaw: 46, hyaw: 44, hn: [0, 42, 12], w: 88, both: 13, fn: [17, 3, -12], ff: [-10, 0, 0] }), live: [[P({ hip: [7, 28.2], lean: 21, curl: 2, yaw: 2, hyaw: 42, hn: [29, 38, 8], w: 90, both: 6, fn: [22, 0, 0], ff: [-15, 1, 18], ha: -8 }), { hit: [34, -46, 45, 15] }], [P({ hip: [7.8, 27.8], lean: 24, curl: 3, yaw: -4, hyaw: 42, hn: [31, 37.4, 8], w: 90, both: 5, fn: [22, 0, 0], ff: [-15, 1.4, 24], ha: -10 }), { hit: [35, -45, 45, 15], sm: dart(26, 3.6) }]],
    over: P({ hip: [6, 28.2], lean: 18, curl: 4, yaw: 12, hn: [23, 34, 10], w: 92, both: 8, fn: [22, 0, 0], ff: [-15, 1, 16], ha: -4 }) }) },
  // the head dragged up off the ground behind him, under and over
  rising: { keys: blow(P, { tell: TRAIL, dur: { held: 17 }, coil: { hip: [-4, 20.8], hn: [-10, 19.6, 13] }, pre: P({ hip: [0, 24.6], lean: 23, curl: 7, yaw: 48, hyaw: 40, hn: [6, 24, 16], w: 20, wz: 24, wr: 180, both: -12, fn: [17, 3, -12], ff: [-14, 1, 24] }), live: [[P({ hip: [5, 28], lean: 14, curl: 1, yaw: 6, hyaw: 42, hn: [28, 36, 11], w: 98, wr: 180, both: -12, fn: [21, 0, 0], ff: [-14, 1, 18], ha: 0 }), { hit: [31, -54, 45, 19], sm: crest({ s1: 50 }) }], [P({ hip: [5.4, 33], lean: -6, curl: -5, yaw: 18, hyaw: 42, hn: [24, 48, 11], w: 140, wr: 180, both: -12, fn: [21, 0, 0], ff: [-14, 1.4, 22], ha: 10 }), { hit: [27, -86, 40, 40], sm: crest({ s1: 50, th: 2 }) }]],
    over: P({ hip: [4, 33], lean: -9, curl: -4, yaw: 32, hn: [14, 52, 12], w: 166, wr: 180, both: -12, fn: [21, 0, 0], ff: [-14, 0.6, 14], ha: 10 }) }) },
  // too near for the axe: the butt of it, up into him
  check: { keys: blow(P, { tell: HAFT, dur: { coil: 3, held: 19, over: 5, found: 6, home: 9 }, live: [[P({ hip: [4.6, 30], lean: 13, curl: 2, yaw: 6, hyaw: 40, hn: [16, 42, 10], w: 224, both: -13, fn: [15, 0, 0], ff: [-11, 1, 18], ha: -6 }), { hit: [3, -42, 24, 16] }]], over: P({ hip: [4, 30], lean: 10, yaw: 14, hn: [14, 38, 11], w: 212, both: -13, fn: [15, 0, 0], ff: [-11, 0.6, 12] }) }) },
  // new: the beak skates out along the flags for an ankle, and is snatched home
  hook: { keys: blow(P, { tell: HOOK, star: 'glint', at: [22, 10], dur: { in: 6, held: 22, over: 7, found: 8, home: 6 }, into: P({ hip: [-2, 32], lean: 3, yaw: 48, hn: [8, 44, 14], w: 96, wr: 180, both: -12 }), coil: { hn: [15, 47.4, 13], w: 14, hip: [-5.6, 32] }, pre: P({ hip: [0, 28], lean: 18, curl: 6, yaw: 36, hyaw: 38, hn: [14, 36, 13], w: 44, wr: 180, both: -12, fn: [15, 3, -12], ff: [-12, 0, 0] }), live: [[P({ hip: [5, 23.4], lean: 34, curl: 9, yaw: -2, hyaw: 38, hn: [28, 15, 11], w: 81, both: -12, fn: [20, 0, 0], ff: [-17, 1, 28], ha: -8 }), { hit: [30, -14, 42, 14], sm: flat({ x0: 22, x1: 74, y: 3.4, ry: 2.6, th: 2, t0: 150, t1: 14 }) }, 4], [P({ hip: [4.4, 23.8], lean: 31, curl: 9, yaw: 4, hyaw: 38, hn: [25, 15, 11], w: 80, both: -12, fn: [20, 0, 0], ff: [-17, 1, 26], ha: -6 }), { hit: [28, -14, 41, 14] }, 4]],
    over: P({ hip: [-3, 26.4], lean: 6, curl: 6, yaw: 46, hyaw: 38, hn: [2, 26, 13], w: 68, wr: 180, both: -12, fn: [18, 2, -14], ff: [-16, 0, 0], ha: 4 }), overX: { ev: 'jerk' }, home: [P({ hip: [-2, 29], lean: 5, yaw: 46, hn: [4, 28, 12], w: 104, both: -11, fn: [13, 0, 0], ff: [-13, 1.4, 10] })] }) },
  // new: the haft held across him; it will take one blow
  guardin: { keys: [[3, P({ hip: [-2, 30], lean: 3, yaw: 46, hn: [10, 28, 12], w: 182, both: 12, ff: [-10.6, 1.4, 8] }), {}], [4, P({ ...BAR, hip: [-4.6, 27.6], w: 212 }), { ev: 'set', pt: [27, 0] }]] },
  guard: { loop: 1, keys: [0, 1, 2, 3].map((i) => [7, P({ ...BAR, hip: [-4, 28.4 - [0, 0.6, 0.9, 0.5][i]], hn: [19, 36 - [0, 0.6, 1, 0.6][i], 11], w: 200 - [0, 1.4, 2.4, 1][i] }), {}]) },
  guardhit: { keys: [[3, P({ ...BAR, hip: [-7, 27.6], lean: -5, hn: [11, 38, 11], w: 216, ha: 8 }), {}], [6, P({ ...BAR, hip: [-5.4, 28], lean: 1, hn: [13.4, 37.4, 11], w: 211, ha: 5 }), {}]] },
  guardout: { keys: [[4, P({ hip: [-2.4, 30], lean: 3, hn: [10, 28, 12], w: 184, both: 12, ff: [-11.4, 1.4, 10] }), {}], [4, P({ hip: [-0.8, 31.4], lean: 3, hn: [7, 28.6, 12], w: 162 }), {}]] },
  // struck: doubled over the haft, the head of it swinging down past him
  hurt: { keys: [[4, P({ hip: [-5, 31], lean: -17, curl: -9, yaw: 62, hyaw: 32, hn: [10, 36, 13], w: 182, hf: [15, 47, -8], handF: 'open', fn: [8, 5, -24], ff: [-9, 0, 0], ha: -18, eye: 1 }), {}], [5, P({ hip: [-6, 29], lean: -8, curl: 0, yaw: 56, hyaw: 34, hn: [11, 30, 13], w: 120, hf: [12, 40, -8], handF: 'open', fn: [6, 0, 0], ff: [-13, 0, 0], ha: -4 }), {}], [4, P({ hip: [-2, 30.4], lean: 9, curl: 7, hn: [7, 27, 12], w: 140, fn: [8.8, 0, 0], ff: [-10, 0, 0], ha: 7 }), {}]] },
  // killed: down the haft hand under hand to his knees, and over on his side, curled about the blow
  death: { keys: [[4, P({ hip: [-4, 29], lean: 20, curl: 16, yaw: 50, hyaw: 30, hn: [10, 30, 13], w: 170, both: 11, fn: [8, 0, 0], ff: [-10, 2, 14], ha: 20, eye: 1 }), {}], [6, P({ hip: [-4, 22], lean: 16, curl: 16, yaw: 46, hyaw: 30, hn: [14, 32, 12], w: 176, both: 10, fn: [3, 0, 0], ff: [-14, 1, 44], ha: 20, eye: 2 }), {}], [8, P({ hip: [-5, 16], lean: 18, curl: 20, yaw: 44, hyaw: 30, hn: [15, 26, 12], w: 174, both: 10, fn: [-13, 1, 62], ff: [-18, 1, 64], ha: 26, eye: 2 }), { ev: 'knee', pt: [0, 0] }], [4, fl({ hip: [-6, 14], lean: 34, curl: 22, yaw: 50, hyaw: 34, hn: [12, 16, 13], hf: [14, 13, 4], fn: [-13, 1, 64], ff: [-18, 1, 66], ha: 24, eye: 3, floorW: [20, 18, 128, -4] }), {}],
    [4, fl({ hip: [-8, 10], lean: 62, curl: 14, yaw: 62, hyaw: 40, hn: [20, 8, 13], hf: [23, 7, 2], fn: [-24, 1, 72], ff: [-22, 1, 70], ha: 18, eye: 4, floorW: [22, 8, 104, -8] }), {}], [4, fl({ ...FLAT, hip: [-9, 6.4], ha: 4 }), { ev: 'heap', pt: [10, 0] }], [5, fl({ ...FLAT, hip: [-9, 7], curl: 5, ha: 10 }), {}], [28, fl(FLAT), {}]], after: (a) => { for (const [i, h] of [[4, 21], [5, 16], [6, 15.4], [7, 15]]) a.frames[i].p = { ...a.frames[i].p, cloth: { ...a.frames[i].p.cloth, cape: OVERHIM(h, i === 4 ? 8 : 0) } }; } },
};
export const { cooked, ALL, clipOf, bakeKind } = maker(RIG, faces(CLIPS));
