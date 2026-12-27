// The Iron Ward's halberdier: the heaviest of them, dark steel under a pointed bascinet with a gilt cross on its face, a great left shoulder
// built up plate on plate, a torn grey cape; and a pole-hammer as long as he is.
import { Img, guard, V3, PAL, M, GD, STEEL, HIDE, clamp, lerp, step, lum, metal, nq, HEADS, FG, haft, flatOf, board, off, strand, S, DARK, GREY, VOID, cuirass, FAULD, gorget, RAG, GAUNT, plates, make, blow, march, backOf, dart, arc, crest, flat, ribbon, breath, guards, dead } from './_harness.mjs';
const { add } = V3;
HEADS.ironhalberd = { rise: 4, px: `
  .........T...........
  ........CTD..........
  .......BCTED.........
  ......ABCDTED........
  .....ABCDDDTED.......
  ....ABCDDDDDTEDC.....
  ...ABCCDDDDDDTEDDC...
  ...ABCCDDCTTTTTTTTT..
  ...ABCCDCTt########..
  ...ABCCDCtDEEETEEEED.
  ...ABBCDCCDDDDTDDEEED
  ...AABCCCCD#D#TD#DDC.
  ....ABBCCBCD#DTD#DC..
  ....AABBCCBBCDTDDC...
  .....AAABBBBBCCBB....
  .......AAAAAABB......` };
const LOOK = { id: 'ironhalberd', skin: PAL.HERO.skin, hat: [DARK[0], DARK[1], DARK[2], DARK[3], DARK[5]], trim: [GD[4], GD[2]], ink: { '#': VOID } };
export const AT = 35;
export const hammer = (c, h, U, p) => { const W = flatOf(U, p.wr || 0), at = (P) => P.map(([a, b]) => [a + AT, b]); haft(c, h, U, -(p.foot || 27), AT + 3, 1.2, M.brown, { wrap: [[-3, 3, M.hide], [AT - 10, AT - 8.4, M.gold]] });
  haft(c, h, U, AT - 8, AT - 3, 1.5, S.bright);                                                                                                       // the langets
  board(c, h, U, W, at([[-2.2, 0.6], [-1.6, 5], [-3.6, 5.4], [-3.6, 10.4], [3.6, 10.4], [3.6, 5.4], [1.6, 5], [2.2, 0.6]]), (a, b) => { const q = a - AT; return b > 9.3 ? STEEL[5] : b > 5.3 && b < 6.3 ? STEEL[1] : b < 5.3 ? STEEL[q > 0 ? 3 : 2] : q > 1.6 ? STEEL[5] : q > -1.6 ? STEEL[4] : STEEL[2]; });
  board(c, h, U, W, at([[2, 0], [2.2, -3.4], [-0.4, -8.8], [-1.2, -3.8], [-2, 0]]), (a, b) => STEEL[a - AT > 0.3 ? 5 : 3], { lift: 0.4 });
  board(c, h, U, W, at([[2, -1.5], [4.6, -1.7], [11.6, 0], [4.6, 1.7], [2, 1.5]]), (a, b) => (b > 0.2 || a - AT > 9 ? STEEL[5] : STEEL[3]), { lift: 0.3 }); haft(c, h, U, AT - 2.8, AT + 2.8, 1.8, M.gold); };
const IRON = PAL.PHOBOS.plate, shot = (c, q, r = 4.1) => c.V.ball(q, r, (e) => IRON[clamp(step(lum(e), [-0.2, 0.2, 0.56, 0.9]) + 1, 1, 5)], FG.small + 80);
const pouch = (c) => { if (c.p.ball) { shot(c, [c.p.ball[0], -c.p.ball[1], c.p.ball[2] ?? 9]); return; } if (c.p.ball === 0 || (c.p.lean || 0) > 60) return; const a = c.g.at(0.6, -3.6, 6.4, c.g.yawP); shot(c, [a[0], a[1] + 1.6, a[2]], 2.9); c.V.tube([[a[0], a[1] - 2, a[2]], [a[0], a[1] + 0.4, a[2] + 2.4]], [1, 2.2], (e) => HIDE[lum(e) > 0.4 ? 4 : 2], FG.small + 81); };
// the great shoulder's own work: two lames over the dome of it, each with a dark lap and a lit lip, and a gilt band at its edge
const GREAT = (q, M) => { const t = q.q; if (Math.abs(t - 0.32) < 0.045 || Math.abs(t - 0.56) < 0.045) return M[1]; if ((t > 0.365 && t < 0.43) || (t > 0.605 && t < 0.67)) return M[lum(nq(q)) > 0.3 ? 5 : 4]; if (t > 0.74 && t < 0.84) return GD[lum(nq(q)) > 0.35 ? 4 : 3]; return metal(M, nq(q), 0); };
export const RIG = guard({ id: 'ironhalberd', head: LOOK, neck: 2.9, neckS: S.dark, weapon: hammer, wlen: AT + 11, trunk: cuirass(S.dark, [GD[1], GD[2], GD[4]]), build: { torso: 17.4, shr: 9.4, cw: 1.1, cd: 1.12, ww: 1, wd: 1.02, leg: 1.1, arm: 1.06, foot: 1.1 },
  ...plates(DARK, GD, PAL.PHOBOS.black, { legG: 0.98, armG: 1, pauld: { n: 2, r: 5.8 } , pauldF: { r: 8, farK: 1, n: 2, up: 3.8, out: 3.6, len: 3, paint: GREAT } }),
  cloth: [RAG(S.grey, { len: 23 }), FAULD(S.dark, [GD[1], GD[2], GD[4]], { len: 9.4 })],
  over: (c) => { pouch(c); gorget(S.dark, { T: [GD[1], GD[2], GD[4]] })(c);  },
  stand: { hip: [0, 32.8], lean: 3, curl: 3, yaw: 48, hyaw: 42, pn: [-1, 0.35, 0.3], hn: [9, 31, 12], w: 160, both: 11, fn: [8.4, 0, 0], ff: [-7.8, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
// (the great shoulder let down, where it would come up before his visor)
const LOWER = { up: -1.6, out: 3 };
const SHLD = P({ gsh: LOWER, pn: [-0.6, 0.75, 0.45], hip: [-4, 31], lean: 0, curl: -3, yaw: 64, hyaw: 44, hn: [-13, 50, 13], w: 212, both: -12, fn: [11, 2, -14], ff: [-8.6, 0, 0], ha: 0 });
const LAID = P({ hip: [-4, 27.8], lean: 12, curl: 5, yaw: 86, hyaw: 46, hn: [-13, 30, 11], w: -90, both: -13, fn: [11.6, 1.2, -8], ff: [-11, 0, 0], ha: -6 }), LEVEL = P({ gsh: LOWER, hip: [-7, 28.4], lean: -4, curl: -1, yaw: 66, hyaw: 44, hn: [-15, 42, 12], w: 89, both: 15, pn: [-0.5, 0.8, 0.4], fn: [10, 1.4, -10], ff: [-15, 0, 0], ha: 2 });
const TRAIL = P({ hip: [-3, 22], lean: 26, curl: 12, yaw: 78, hyaw: 40, hn: [-9, 21, 13], w: -66, wz: 34, wr: 180, both: -13, fn: [12, 0, 0], ff: [-14, 1, 30], ha: 6 }), HAFT = P({ hip: [-4, 31], lean: -5, curl: -2, yaw: 40, hyaw: 40, hn: [4, 40, 13], w: 176, both: -14, fn: [10.4, 1.4, -10], ff: [-10, 0, 0], ha: 2 });
// new. The iron shot set on the flags before his toe, and the hammer hung up behind him over it like a mallet
const BALL = [21, 4.4, 9], SET = P({ hip: [-2, 26], lean: 36, curl: 14, yaw: 50, hyaw: 34, hn: [-3, 34, 12], w: 196, hf: [17, 8, 4], handF: 'open', ball: [20, 5, 9], fn: [9, 0, 0], ff: [-10, 0, 0], ha: 18 });
const ADDRESS = P({ hip: [-3, 30], lean: 24, curl: 10, yaw: 34, hyaw: 32, hn: [6, 32, 13], w: 28, both: -11, ball: BALL, fn: [8, 0, 0], ff: [-10, 0, 0], ha: 24 });
const PUTT = P({ hip: [-4, 29.4], lean: 20, curl: 8, yaw: 84, hyaw: 40, hn: [-15, 34, 11], w: -112, wz: 34, foot: 12, both: -12, ball: BALL, pn: [-0.6, 0.4, 0.7], fn: [9.6, 0, 0], ff: [-10, 0, 0], ha: 20 });
// new. The great shoulder: all of it put before him, and his helm drawn in behind it
const SHLDR = { hip: [-2, 27], lean: 17, curl: 13, yaw: 94, hyaw: 42, hn: [-15, 36, 10], w: 178, foot: 36, hf: [5, 27, 3], handF: 'fist', fn: [11.4, 0, 0], ff: [-12, 0, 0], ha: 20, hy: -1 };
export const POSES = { IDLE: P(), PUTT, SHOULDER: P(SHLDR) };
const W8 = march(P, { adv: 5, dur: 5, h: 31, x0: 10, turn: 5, hipTurn: 5, lift: [5, 6, 3], each: (i, { b, late, s }) => ({ lean: 6, curl: 4, hn: [14 + s * 0.8, 29 + late * 1.4, 12], w: 168 + late * 3 + s * 2, ha: -b * 1.4, hy: late * 0.8 }) }).frames.map((q) => [5, q.p, { go: 5 }]);
export const CLIPS = {
  // the butt of it stands on the flags by his heel, and he leans on it
  idle: breath((d, l) => P({ hip: [-d * 0.6, 32 - d * 0.9], curl: 3 + d * 1.6, hn: [15 + l * 0.6, 29 - l * 1.2, 12], w: 170 - l * 2, foot: (28 - l * 1.2) / Math.cos((10 + l * 2) * Math.PI / 180), ha: d * 3 })),
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  // up over his shoulder, and down
  attack: { keys: blow(P, { tell: SHLD, dur: { held: 20, first: 14, over: 12 }, coil: { hip: [-5, 30], hn: [-13, 50, 13], w: 220 }, pre: P({ gsh: LOWER, hip: [1, 31.6], lean: 4, yaw: 44, hyaw: 44, hn: [6, 55, 12], w: 172, both: -12, fn: [17, 4, -14], ff: [-10, 0, 0] }), live: [[P({ hip: [6, 29], lean: 17, curl: 2, yaw: -6, hyaw: 42, hn: [30, 43, 9], w: 106, both: -12, fn: [22, 0, 0], ff: [-15, 1, 18], ha: -6 }), { hit: { s0: 12, from: 0.6 }, sm: arc({ s1: 44, from: 0.35 }) }], [P({ hip: [7, 26.4], lean: 27, curl: 6, yaw: -10, hyaw: 40, hn: [30, 28, 9], w: 74, both: -12, fn: [22, 0, 0], ff: [-15, 1.4, 24], ha: -8 }), { hit: { s0: 10, from: 0.4 }, sm: arc({ s1: 44, th: 2, back: 2, from: 0.55 }) }]],
    over: P({ hip: [6, 25.8], lean: 28, curl: 8, yaw: 0, hyaw: 38, hn: [25, 24, 10], w: 64, both: -12, fn: [22, 0, 0], ff: [-15, 1, 20], ha: -2 }), overX: { ev: 'fell', pt: [60, 0] }, home: [P({ hip: [3, 29], lean: 13, yaw: 24, hn: [15, 27, 12], w: 108, both: -11, fn: [15, 1.6, -8], ff: [-13, 0, 0] })] }) },
  reap: { keys: blow(P, { tell: LAID, dur: { held: 19 }, coil: { yaw: 92, hip: [-5, 26.6], hn: [-14, 29, 10] }, pre: P({ hip: [0, 27.4], lean: 15, curl: 4, yaw: 54, hyaw: 44, hn: [2, 26, 17], w: -20, wz: 46, both: -12, fn: [17, 3, -12], ff: [-12, 0, 0] }), live: [[P({ hip: [6, 26.6], lean: 22, curl: 4, yaw: 0, hyaw: 42, hn: [28, 25, 12], w: 80, wz: 6, both: -12, fn: [22, 0, 0], ff: [-15, 1, 20], ha: -6 }), { hit: [30, -32, 42, 25], sm: ribbon([[-8, 9], [14, 6], [38, 6], [56, 9], [70, 17]], -7) }], [P({ hip: [6.4, 27], lean: 19, curl: 3, yaw: -20, hyaw: 42, hn: [30, 30, 6], w: 93, wz: -8, both: -12, fn: [22, 0, 0], ff: [-15, 1, 20], ha: -4 }), { hit: [31, -40, 43, 18], sm: ribbon([[18, 22], [38, 19], [58, 20], [76, 27]], -6) }]],
    over: P({ hip: [5, 28], lean: 13, curl: 3, yaw: -22, hyaw: 40, hn: [24, 34, 3], w: 108, wz: -26, both: -12, fn: [22, 0, 0], ff: [-15, 0.6, 14] }), home: [P({ hip: [2, 30], lean: 8, yaw: 14, hn: [15, 33, 9], w: 132, both: -11, fn: [15, 1.6, -8], ff: [-12, 0, 0] })] }) },
  impale: { keys: blow(P, { tell: LEVEL, pre: P({ gsh: LOWER, hip: [0, 30.6], lean: 8, yaw: 46, hyaw: 44, hn: [0, 42, 12], w: 88, both: 13, fn: [17, 3, -12], ff: [-10, 0, 0] }), live: [[P({ hip: [7, 28.2], lean: 21, curl: 2, yaw: 2, hyaw: 42, hn: [29, 39, 8], w: 90, both: 6, fn: [22, 0, 0], ff: [-15, 1, 18], ha: -8 }), { hit: [33, -48, 43, 17] }], [P({ hip: [7.8, 27.8], lean: 24, curl: 3, yaw: -4, hyaw: 42, hn: [31, 38.4, 8], w: 90, both: 5, fn: [22, 0, 0], ff: [-15, 1.4, 24], ha: -10 }), { hit: [34, -47, 43, 17], sm: dart(22, 3.6) }]],
    over: P({ hip: [6, 28.2], lean: 18, curl: 4, yaw: 12, hn: [23, 34, 10], w: 92, both: 8, fn: [22, 0, 0], ff: [-15, 1, 16], ha: -4 }) }) },
  rising: { keys: blow(P, { tell: TRAIL, dur: { held: 17 }, coil: { hip: [-4, 21], hn: [-10, 20.6, 13] }, pre: P({ hip: [0, 24.6], lean: 23, curl: 7, yaw: 48, hyaw: 40, hn: [6, 24, 16], w: 20, wz: 24, wr: 180, both: -12, fn: [17, 3, -12], ff: [-14, 1, 24] }), live: [[P({ hip: [5, 28], lean: 14, curl: 1, yaw: 6, hyaw: 42, hn: [28, 36, 11], w: 98, wr: 180, both: -12, fn: [21, 0, 0], ff: [-14, 1, 18], ha: 0 }), { hit: { s0: 10, from: 0.6 }, sm: crest({ s1: 45 }) }], [P({ hip: [5.4, 33], lean: -6, curl: -5, yaw: 18, hyaw: 42, hn: [24, 48, 11], w: 142, wr: 180, both: -12, fn: [21, 0, 0], ff: [-14, 1.4, 22], ha: 10 }), { hit: { s0: 8, from: 0.35 }, sm: crest({ s1: 45, th: 2 }) }]],
    over: P({ hip: [4, 33], lean: -9, curl: -4, yaw: 32, hn: [14, 52, 12], w: 166, wr: 180, both: -12, fn: [21, 0, 0], ff: [-14, 0.6, 14], ha: 10 }) }) },
  check: { keys: blow(P, { tell: HAFT, dur: { coil: 3, held: 19, over: 5, found: 6, home: 9 }, live: [[P({ hip: [4.6, 30], lean: 13, curl: 2, yaw: 6, hyaw: 40, hn: [16, 42, 10], w: 224, both: -13, fn: [15, 0, 0], ff: [-11, 1, 18], ha: -6 }), { hit: [3, -42, 24, 16] }]], over: P({ hip: [4, 30], lean: 10, yaw: 14, hn: [14, 38, 11], w: 212, both: -13, fn: [15, 0, 0], ff: [-11, 0.6, 12] }) }) },
  // new. A shot off his belt, set down, looked at; and driven along the flags
  putt: { keys: [[6, P({ gsh: LOWER, hip: [-1, 31.6], lean: 6, yaw: 60, hn: [1, 34, 12], w: 176, hf: [2, 26, 9], handF: 'open', ball: 0, ha: 14 }), {}], [10, SET, { ev: 'ball', pt: [21, 0] }], [9, ADDRESS, {}], ...blow(P, { tell: PUTT, star: 'heavy', at: [21, 6], dur: { in: 5, coil: 5, held: 24, first: 14, over: 12, found: 9, home: 7 }, into: P({ ...ADDRESS, hip: [-3.4, 29.6], hn: [-3, 29, 14], w: -44, wz: 30, foot: 12, yaw: 58 }), coil: { hip: [-4.6, 28.8], hn: [-16, 35, 10], w: -120 }, pre: P({ hip: [-1, 28.6], lean: 24, curl: 10, yaw: 44, hyaw: 36, hn: [2, 27, 14], w: -14, foot: 12, both: -12, ball: BALL, fn: [10, 0, 0], ff: [-11, 0, 0], ha: 18 }),
    live: [[P({ hip: [2, 28.6], lean: 20, curl: 8, yaw: 20, hyaw: 38, hn: [15, 30, 13], w: 36, both: -12, ball: 0, fn: [11, 0, 0], ff: [-13, 1.4, 20], ha: 10 }), { hit: [18, -15, 30, 15], ev: 'putt', pt: [36, -4], sm: ribbon([[-24, 13], [-12, 8], [4, 4.6], [20, 4.4], [36, 9]], -6) }], [P({ hip: [4, 30.6], lean: 8, curl: 2, yaw: 0, hyaw: 42, hn: [25, 42, 9], w: 116, both: -12, ball: 0, fn: [12, 0, 0], ff: [-13, 2, 34], ha: 2 }), {}, 6]],
    over: P({ hip: [4, 32], lean: -2, curl: -2, yaw: 8, hyaw: 44, hn: [20, 54, 9], w: 158, both: -12, ball: 0, fn: [12, 0, 0], ff: [-12, 2.4, 40], ha: 0 }), home: [P({ hip: [2, 31.6], lean: 3, hn: [14, 42, 11], w: 164, both: -8, ball: 0, ff: [-10, 0, 0] }), P({ hip: [0.4, 32.2], hn: [10, 32, 12], ball: 0 })] })] },
  // new. A light blow glances off the great shoulder
  ...guards(P, SHLDR, { at: [11, 0], into: P({ hip: [-1, 30], lean: 9, curl: 7, yaw: 70, hn: [-2, 28, 13], w: 200, foot: 28, hf: [8, 28, 0], handF: 'fist', fn: [9.6, 1.4, -6], ff: [-10.6, 0, 0], ha: 12 }), out: P({ hip: [-1, 30], lean: 6, curl: 5, yaw: 60, hn: [-2, 30, 13], w: 184, foot: 30, hf: [8, 28, 0], handF: 'fist', fn: [10, 1.2, -4], ff: [-10.6, 0, 0], ha: 6 }), hit: { hip: [-6, 26.6], lean: 6, ha: 26, hn: [-18, 36, 10], w: 184 }, hit2: { hip: [-4, 26.8], lean: 12, ha: 23, hn: [-16.4, 36, 10], w: 181 } }),
  hurt: { keys: [[4, P({ hip: [-5, 31], lean: -16, curl: -9, yaw: 62, hyaw: 32, hn: [10, 36, 13], w: 182, hf: [15, 47, -8], handF: 'open', fn: [8, 5, -24], ff: [-9, 0, 0], ha: -18 }), {}], [5, P({ hip: [-6, 29], lean: -8, curl: 0, yaw: 56, hyaw: 34, hn: [11, 30, 13], w: 124, hf: [12, 40, -8], handF: 'open', fn: [6, 0, 0], ff: [-13, 0, 0], ha: -4 }), {}], [4, P({ hip: [-2, 30.4], lean: 9, curl: 7, hn: [8, 28, 12], w: 146, fn: [8.8, 0, 0], ff: [-10, 0, 0], ha: 7 }), {}]] },
  // killed: he stands a moment on nothing, stiff as a post, and goes over backward all of a piece, the hammer after him
  death: { keys: [[5, P({ hip: [-4, 31], lean: -18, curl: -9, yaw: 58, hyaw: 32, hn: [8, 36, 13], w: 176, hf: [12, 46, -8], handF: 'open', fn: [9, 5, -24], ff: [-8, 0, 0], ha: -18 }), {}], [12, P(dead({ hip: [-2, 32], lean: -3, curl: 0, yaw: 50, hyaw: 38, hn: [3, 24, 14], hf: [9, 24, -8], fn: [4, 0, 0], ff: [-6, 0, 0], ha: -4, floorW: [14, 29, 168, 6] })), {}], [6, P(dead({ hip: [-8, 30], lean: -24, curl: 0, yaw: 52, hyaw: 40, hn: [-9, 26, 14], hf: [2, 30, -9], fn: [5, 2.4, -26], ff: [-5, 2, -20], ha: -4, floorW: [15, 28, 142, 6] })), {}], [4, P(dead({ hip: [-14, 18], lean: -56, curl: 0, yaw: 56, hyaw: 42, hn: [-26, 26, 14], hf: [-14, 34, -9], fn: [7, 4, -52], ff: [-2, 3, -46], ha: 0, floorW: [17, 18, 116, 6] })), {}],
    [5, P(dead({ hip: [-17, 7], lean: -88, curl: 0, yaw: 58, hn: [-26, 9, 16], hf: [-40, 14, -12], fn: [6, 0, 0], ff: [0, 0, 0], legs: { n: [[-2, 8, 8], [13, 9, 8], -80], f: [[-3, 7, -4], [11, 8, -5], -72] }, floorW: [20, 6, 96, 9] })), { ev: 'heap', pt: [-24, 0] }], [30, P(dead({ hip: [-17, 6.6], lean: -89, curl: 0, yaw: 58, hn: [-20, 3, 16], hf: [-40, 3, -14], fn: [6, 0, 0], ff: [0, 0, 0], legs: { n: [[-2, 5.4, 8], [13, 4, 8], -74], f: [[-3, 5.4, -3], [11, 4, -5], -58] }, floorW: [20, 3, 92, 9] })), {}]] },
};
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS, () => ({ shot: Array.from({ length: 8 }, (_, i) => shotPic(i)) }));
// the shot as it rolls: a dent and a seam go round it, the light on it stays where it is
function shotPic(i) { const R = 4.9, im = new Img(11, 11), a = (i / 8) * Math.PI * 2; for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) { const X = x - 5, Y = y - 5, r = Math.hypot(X, Y); if (r > R) continue; const l = (X * 0.5 - Y * 0.8) / R, u = X * Math.cos(a) + Y * Math.sin(a), v = -X * Math.sin(a) + Y * Math.cos(a); let k = l > 0.7 ? 6 : l > 0.36 ? 5 : l > -0.1 ? 4 : l > -0.5 ? 3 : 2; if (Math.abs(v) < 0.7) k = Math.max(1, k - 2); if (Math.hypot(u - 2.4, v - 2.2) < 1.3) k = 1; im.px(x, y, IRON[k]); } im.outline(PAL.INK); return { img: im, ox: 6, oy: 6 }; }
