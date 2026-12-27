// The Iron Ward's swordsman: a close helm with a gilt brow, a yellow plume laid back off it, dark steel from the neck to the toes, a torn
// grey cape; a straight broad sword, and a kite shield with his general's gatehouse on it.
import { guard, V3, PAL, M, GD, STEEL, HIDE, clamp, lerp, step, lum, HEADS, PLUME, FG, haft, flatOf, board, off, strand, S, DARK, GREY, VOID, cuirass, FAULD, gorget, RAG, GAUNT, plates, make, blow, march, backOf, dart, arc, crest, flat, breath, guards, dead } from './_harness.mjs';
import { shield } from '../../panoply/body.mjs';
const { add } = V3, YEL = [PAL.PHOBOS.ochre[1], PAL.PHOBOS.ochre[2], PAL.PHOBOS.ochre[3], PAL.PHOBOS.ochre[4], PAL.PHOBOS.ochre[5], GD[5]];
HEADS.ironsword = { rise: 2, px: `
  .......BCDDDC.......
  .....ABCDEEDDDC.....
  ....ABCDEEDDDDDDC...
  ....ABCDDDDDDDDDDC..
  ...ABCCDDDDDDDDDDD..
  ...ABCCDCTTTTTTTTTT.
  ...ABCCCTt########T.
  ...ABCCCtCEEEEEEEEED
  ...ABBCCtCDDDDDDDEEC
  ...ABBCCtBC#DD#DDDC.
  ....ABBCCtBC#DD#DC..
  ....AABBCCBBCCDDC...
  .....AAABBCCBBBC....
  .......AAAABBBA.....` };
const LOOK = { id: 'ironsword', skin: PAL.HERO.skin, hat: [DARK[0], DARK[1], DARK[2], DARK[3], DARK[5]], trim: [GD[4], GD[2]], ink: { '#': VOID } };
const S0 = 3.4, LEN = 32;
export const sword = (c, h, U, p) => { const W = flatOf(U, p.wr || 0); if (p.half) { h = add(h, U, p.half); }
  board(c, h, U, W, [[S0, -2.1], [S0 + 20, -1.9], [S0 + LEN - 6, -1.6], [S0 + LEN, 0], [S0 + LEN - 6, 1.6], [S0 + 20, 1.9], [S0, 2.1]], (a, b) => (Math.abs(b) < 0.55 && a < S0 + LEN - 9 ? STEEL[2] : b > 1 ? STEEL[5] : b > 0 ? STEEL[4] : b < -1.2 ? STEEL[2] : STEEL[3]));
  haft(c, h, U, -4.2, S0 - 0.6, 1.1, M.hide); const g = add(h, U, S0 - 0.6), T = (q) => M.gold(lum(q) + 0.1); c.V.tube([add(g, W, -5), add(g, W, 5)], [1.25, 1.25], T, FG.prop); c.V.ball(add(g, W, 5), 1.5, T, FG.prop); c.V.ball(add(g, W, -5), 1.5, T, FG.prop); c.V.ball(add(h, U, -5.2), 1.8, T, FG.prop); };
// the gatehouse, five courses of it: two towers and a door
const GATE = ['g.g.g.g', 'ggggggg', 'ggkkkgg', 'ggkkkgg', 'ggkkkgg', 'gdkkkgd'], HW = (a) => (a > -1 ? 8 : 8 * Math.sqrt(Math.max(0, 1 - ((-1 - a) / 13.6) ** 1.7)));
const FIELD = [DARK[2], DARK[4], DARK[5], DARK[6]];
const KITE = { top: 11, foot: -14.4, hw: HW, w: 8, curve: 2.4, yaw: 48, tilt: 0, out: 4, rise: -1, rim: [GD[0], GD[1], GD[2], GD[3], GD[4], GD[4]], rimR: 1, face(a, b, e, n, at) { if (e < 1.3) return GD[1]; const r = GATE[Math.round(4.6 - a)], q = r && r[Math.round(at.x + 3)]; if (q === 'g') return GD[at.x < 0 ? 4 : 3]; if (q === 'd') return GD[2]; if (q === 'k') return VOID; return FIELD[clamp(step(lum(n), [0.2, 0.55, 0.9]) + (b < -4 ? 1 : 0), 1, 3) - (b > 4.6 ? 1 : 0)]; } };
// (his shield arm thrown back behind him, the shield is laid over the cape)
export const kite = (c, A) => { if (c.p.slung) return; const h = A.hand; shield(c, A, { ...KITE, ...(h[0] < 4 && !c.p.lying ? { at: [h[0], h[1], 6] } : {}), ...(c.p.sh || {}) }); };
const mark = (s, u) => (s > 3 && s < 6.4 && u > 9.6 && u < 12.8 && Math.abs(s - 4.7) + Math.abs(u - 11.2) < 1.7 ? GD[4] : 0);
export const RIG = guard({ id: 'ironsword', head: LOOK, neck: 2.8, neckS: S.dark, weapon: sword, shield: kite, wlen: S0 + LEN, trunk: cuirass(S.dark, [GD[1], GD[2], GD[4]], { mark }), build: { shr: 8.9, cw: 1.06, cd: 1.06, ww: 0.94, leg: 1.04, foot: 1.05 },
  ...plates(DARK, GD, PAL.PHOBOS.black, { pauld: { n: 2 } }), gripF: 1,
  cloth: [RAG(S.grey, { len: 23 }), FAULD(S.dark, [GD[1], GD[2], GD[4]]), PLUME({ id: 'plume', root: [6, 0.4], a0: -28, curl: -132, len: 24, ramp: YEL, stiff: 0.6, w: [1.4, 2.7, 2.6, 2, 0.7] })],
  before: (c) => { if (c.p.slung) { const a0 = c.g.at(9, -13, 6, 44), at = [a0[0], a0[1], 9]; shield(c, c.g.armF, { ...KITE, yaw: 132, tilt: (c.p.lean || 0) * 0.8, at, out: 0 }); } },
  over: (c) => { gorget(S.dark, { T: [GD[1], GD[2], GD[4]] })(c);  },
  stand: { hip: [0, 32.8], lean: 3, curl: 3, yaw: 44, hyaw: 42, pn: [-1, 0.35, 0.3], hn: [10, 31, 13], w: 142, hf: [15.4, 30, -3], fn: [8, 0, 0], ff: [-7.4, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
const HIGH = P({ hip: [-4, 31.4], lean: -8, curl: -4, yaw: 62, hyaw: 44, hn: [-12, 57, 12], w: 218, hf: [18, 33, -2], sh: { yaw: 54 }, pn: [-0.5, 0.6, 0.6], fn: [10, 3, -16], ff: [-9, 0, 0], ha: 2 });
const WIDE = P({ hip: [-4, 28.4], lean: 11, curl: 5, yaw: 84, hyaw: 44, hn: [-15, 26, 8], w: -84, hf: [20, 35, 3], sh: { yaw: 20, tilt: -10 }, fn: [11, 1.2, -8], ff: [-10.6, 0, 0], ha: -4 });
const LEVEL = P({ hip: [-5, 29.4], lean: -3, curl: 0, yaw: 66, hyaw: 44, hn: [-13, 41, 13], w: 90, hf: [17, 31, 0], sh: { yaw: 50 }, pn: [-0.6, 0.9, 0.3], fn: [10.6, 1.4, -10], ff: [-11, 0, 0], ha: 1 });
const LOW = P({ hip: [-5, 24.6], lean: 38, curl: 13, yaw: 40, hyaw: 32, hn: [-7, 17, 13], w: -64, hf: [19, 25, 0], sh: { tilt: 14, yaw: 46 }, fn: [9, 0, 0], ff: [-14, 0.6, 16], ha: 20 });
const DRAWN = P({ hip: [-7, 28.6], lean: 12, curl: 8, yaw: 14, hyaw: 36, hn: [-14, 27, 13], w: 214, hf: [6, 35, 3], sh: { tilt: -12, yaw: 62, out: 3 }, fn: [6, 0, 0], ff: [-14, 0.6, 14], ha: 4 });
// the murder stroke: the sword turned about, both gauntlets on the blade of it, its hilt up behind his helm for a hammer
const HF = { half: -25, slung: 1 }, TURN = P({ ...HF, hip: [-3, 32], lean: 2, curl: 3, yaw: 46, hyaw: 40, hn: [5, 36, 13], w: -8, both: -9, fn: [9, 0, 0], ff: [-8.6, 0, 0], ha: 12 });
const MURDER = P({ ...HF, hip: [-4.6, 30.6], lean: -9, curl: -5, yaw: 64, hyaw: 44, hn: [-15, 62, 1], w: 50, both: -10, pn: [-1, 0, 0.1], fn: [11, 2.4, -14], ff: [-9, 0, 0], ha: 0 });
const KNEEL = { hip: [-5, 16.4], lean: 13, curl: 9, yaw: 42, hyaw: 34, hn: [3, 35, 12], w: 112, hf: [15, 18.6, -1], sh: { yaw: 50, tilt: -3, out: 5 }, fn: [12, 0, 0], ff: [-18, 1, 60], ha: 6 };
export const POSES = { IDLE: P(), MURDER, KNEEL: P(KNEEL) };
const W8 = march(P, { adv: 5, dur: 5, h: 30.8, x0: 10, turn: 7, hipTurn: 5, lift: [4.6, 5.6, 2.8], each: (i, { b, late, s }) => ({ lean: 6, curl: 4, hn: [10 - s * 1.4, 29.4 + late * 1.1, 13], w: 142 - s * 3 + late * 2, hf: [15.6 + s * 0.6, 28.6 + late * 0.9, -3], ha: -b * 1.2, hy: late * 0.5 }) }).frames.map((q) => [5, q.p, { go: 5 }]);
const OVER = { yaw: 12, tilt: -52, out: 1, rise: 2 };   // the shield half over his shoulder, its rim to us
const back = { yaw: 40, out: 2, rise: 0, tilt: -88 };
// (coming home from a blow, he has the shield before him again first of all)
const cut = (o) => { const K = blow(P, o), k = K[K.length - 2]; k[1] = { ...k[1], hf: [13.6, 31.6, -3], sh: {} }; return K; };
export const CLIPS = {
  idle: breath((d, l, i) => P({ hip: [-d * 0.5, 32 - d], curl: 3 + d * 1.4, hn: [10 + l * 0.5, 30 - l * 1.2, 13], w: 142 + l * 5, hf: [15.4, 29.4 - l * 1, -3], ha: d * 2 - 1, hyaw: 42 + (i === 3 || i === 4 ? 7 : 0) })),
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  // up behind his helm, and down over the rim of the shield
  attack: { keys: cut({ tell: HIGH, dur: { held: 20 }, pre: P({ hip: [1, 31.6], lean: 4, yaw: 42, hyaw: 44, hn: [8, 58, 11], w: 172, hf: [16, 31, -4], fn: [17, 4, -14], ff: [-10, 0, 0] }), live: [[P({ hip: [6, 29.4], lean: 16, curl: 2, yaw: 2, hyaw: 42, hn: [28, 45, 9], w: 112, hf: [-4, 37, -12], sh: { yaw: 30 }, fn: [21, 0, 0], ff: [-13, 1, 18], ha: -6 }), { hit: { s0: 10, from: 0.62 }, sm: arc({ s1: 34, from: 0.3 }) }], [P({ hip: [7, 27], lean: 24, curl: 5, yaw: -6, hyaw: 40, hn: [29, 30, 9], w: 78, hf: [-5, 34, -12], sh: { yaw: 28 }, fn: [21, 0, 0], ff: [-14, 1.4, 24], ha: -8 }), { hit: { s0: 8, from: 0.4 }, sm: arc({ s1: 34, th: 2, back: 2, from: 0.55 }) }]],
    over: P({ hip: [6, 26.6], lean: 25, curl: 7, yaw: 2, hyaw: 38, hn: [25, 22, 10], w: 66, hf: [-4, 34, -12], fn: [21, 0, 0], ff: [-14, 1, 20], ha: -2 }) }) },
  // from behind his back, level, the shield thrown wide of it
  reap: { keys: cut({ tell: WIDE, dur: { held: 19 }, pre: P({ hip: [0, 27.4], lean: 14, curl: 4, yaw: 52, hyaw: 44, hn: [4, 25, 17], w: -10, wz: 44, hf: [12, 33, -4], sh: { yaw: 14 }, fn: [17, 3, -12], ff: [-12, 0, 0] }), live: [[P({ hip: [6, 27], lean: 20, curl: 4, yaw: 0, hyaw: 42, hn: [27, 24, 12], w: 80, hf: [2, 31, -10], sh: { yaw: 24 }, fn: [21, 0, 0], ff: [-14, 1, 20], ha: -6 }), { hit: [24, -31, 38, 18], sm: flat({ x0: -20, x1: 61, y: 19, ry: 9 }) }], [P({ hip: [6.4, 27.4], lean: 17, curl: 3, yaw: -18, hyaw: 42, hn: [28, 30, 6], w: 94, wz: -8, hf: [-6, 36, -12], sh: { yaw: 24 }, fn: [21, 0, 0], ff: [-14, 1, 20], ha: -4 }), { hit: [24, -38, 39, 12], sm: flat({ x0: 22, x1: 63, y: 30, ry: 4, th: 2, t0: 120 }) }]],
    over: P({ hip: [5, 28.4], lean: 12, curl: 3, yaw: -20, hyaw: 40, hn: [22, 34, 3], w: 108, wz: -26, hf: [-5, 36, -12], fn: [21, 0, 0], ff: [-14, 0.6, 14] }) }) },
  // level at his cheek, over the rim
  impale: { keys: cut({ tell: LEVEL, pre: P({ hip: [0, 30.4], lean: 8, yaw: 46, hyaw: 44, hn: [0, 41, 13], w: 91, hf: [17, 31, -4], fn: [17, 3, -12], ff: [-10, 0, 0] }), live: [[P({ hip: [7, 28.4], lean: 20, yaw: -6, hyaw: 42, hn: [30, 39.4, 8], w: 90, hf: [-3, 37, -12], fn: [22, 0, 0], ff: [-14, 1, 18], ha: -8 }), { hit: [27, -45, 38, 10], sm: dart(26, 3.6) }], [P({ hip: [7.8, 28], lean: 23, yaw: -10, hyaw: 42, hn: [31.4, 39, 8], w: 90, hf: [-4, 36, -12], fn: [22, 0, 0], ff: [-14, 1.4, 24], ha: -10 }), { hit: [28, -44, 38, 10], sm: dart(16, 3) }]],
    over: P({ hip: [6, 28.6], lean: 17, curl: 3, yaw: 12, hn: [22, 34, 10], w: 96, hf: [-2, 36, -12], fn: [22, 0, 0], ff: [-14, 1, 16], ha: -4 }) }) },
  // bowed right down behind the shield, the point trailing; and up
  rising: { keys: cut({ tell: LOW, dur: { held: 17 }, pre: P({ hip: [0, 26.4], lean: 22, curl: 7, yaw: 40, hyaw: 40, hn: [8, 20, 15], w: 24, wz: 22, wr: 180, hf: [14, 27, -4], fn: [17, 3, -12], ff: [-13, 1, 24] }), live: [[P({ hip: [5, 28.6], lean: 13, curl: 1, yaw: 6, hyaw: 42, hn: [28, 34, 11], w: 98, wr: 180, hf: [-4, 35, -12], fn: [20, 0, 0], ff: [-13, 1, 18] }), { hit: { s0: 8, from: 0.55 }, sm: crest({ s1: 36 }) }], [P({ hip: [5.4, 33], lean: -6, curl: -5, yaw: 18, hyaw: 42, hn: [23, 53, 11], w: 146, wr: 180, hf: [-5, 36, -12], fn: [20, 0, 0], ff: [-13, 1.4, 22], ha: 10 }), { hit: { s0: 6, from: 0.3 }, sm: crest({ s1: 36, th: 2 }) }]],
    over: P({ hip: [4, 33], lean: -8, curl: -4, yaw: 32, hn: [13, 55, 12], w: 170, wr: 180, hf: [-4, 36, -12], fn: [20, 0, 0], ff: [-13, 0.6, 14], ha: 10 }) }) },
  // the boss of the shield, off his shoulder
  check: { keys: blow(P, { tell: DRAWN, dur: { coil: 3, held: 19, over: 5, found: 6, home: 9 }, at: [16, 36], live: [[P({ hip: [4.6, 30], lean: 15, curl: 2, yaw: -4, hyaw: 40, hn: [-6, 27, 12], w: 206, hf: [21, 38, 0], sh: { tilt: 8, yaw: 40, out: 2 }, fn: [15, 0, 0], ff: [-12, 1, 20], ha: -6 }), { hit: [4, -50, 25, 26] }]], over: P({ hip: [4, 30.4], lean: 11, yaw: 8, hn: [0, 28, 12], w: 190, hf: [20, 35, -1], sh: { tilt: 4 }, fn: [15, 0, 0], ff: [-12, 0.6, 12] }) }) },
  // new. The murder stroke: the shield goes round onto his back, the sword end for end; and its hilt comes down like a hammer
  murder: { keys: [[4, P({ hip: [-1, 32], lean: 4, yaw: 40, hn: [10, 33, 13], w: 118, hf: [3, 44, 9], sh: OVER, fn: [8.6, 0, 0], ff: [-8, 0, 0], ha: 4 }), {}], [4, P({ hip: [-1, 32], lean: 3, yaw: 48, hn: [9, 37, 13], w: 92, hf: [4, 41, -5], handF: 'open', slung: 1, fn: [8.6, 0, 0], ff: [-8, 0, 0] }), {}], [7, TURN, { ev: 'turn' }], ...blow(P, { tell: MURDER, star: 'heavy', at: [-33, 80], dur: { in: 5, held: 24, first: 14, over: 16, found: 9, home: 8 }, into: P({ ...HF, hip: [-3.6, 31.6], lean: -2, yaw: 56, hyaw: 42, hn: [-5, 54, 4], w: 20, both: -10, fn: [9, 0, 0], ff: [-9, 0, 0] }), pre: P({ ...HF, hip: [2, 32], lean: 4, yaw: 40, hyaw: 44, hn: [7, 58, 12], w: -14, both: -10, fn: [17, 4, -14], ff: [-10, 0, 0] }),
    live: [[P({ ...HF, hip: [7, 29], lean: 19, curl: 3, yaw: 2, hyaw: 42, hn: [28, 46, 10], w: -72, both: -10, fn: [22, 0, 0], ff: [-14, 1, 18], ha: -6 }), { hit: { s0: -14, s1: -31, from: 0.6 }, sm: arc({ s1: -29, from: 0.25 }) }], [P({ ...HF, hip: [8, 25.6], lean: 31, curl: 8, yaw: -8, hyaw: 40, hn: [31, 23, 10], w: -122, both: -10, fn: [22, 0, 0], ff: [-15, 2, 30], ha: -8 }), { hit: { s0: -10, s1: -31, from: 0.35 }, sm: arc({ s1: -29, th: 2, back: 2, from: 0.5 }), ev: 'fell', pt: [56, 0] }]],
    over: P({ ...HF, hip: [7.4, 24.6], lean: 34, curl: 11, yaw: 0, hyaw: 38, hn: [30, 21, 11], w: -124, both: -10, fn: [22, 0, 0], ff: [-15, 1.6, 26], ha: 6 }), home: [P({ hip: [3, 29], lean: 16, curl: 5, yaw: 26, hn: [15, 31, 12], w: 60, hf: [6, 33, -4], handF: 'open', slung: 1, fn: [15, 1.6, -8], ff: [-12, 0, 0], ha: 6 }), P({ hip: [1, 31.6], lean: 6, hn: [11, 30, 13], w: 130, hf: [13, 31, -3] })] }).flatMap((k, i, A) => (i === A.length - 1 ? [[4, P({ hip: [2, 30.6], lean: 10, curl: 3, yaw: 36, hn: [12, 31, 12], w: 96, hf: [3, 43, 9], sh: OVER, fn: [12, 1, -5], ff: [-10, 0, 0], ha: 5 }), {}], k] : [k]))] },
  // a blow rung off the shield as he stands
  block: { keys: [[4, P({ hip: [-3.4, 31], lean: -3, yaw: 40, hn: [5, 30, 13], w: 160, hf: [13, 37, -1], sh: { tilt: -8, yaw: 46 }, fn: [7, 1.4, -8], ff: [-10, 0, 0], ha: 6 }), {}], [6, P({ hip: [-2, 31.8], lean: 2, hn: [8, 30, 13], w: 152, hf: [14.6, 34, -2], sh: { tilt: -4 }, ff: [-9, 0, 0] }), {}], [6, P({ hip: [-0.8, 32.2], hf: [15, 31.6, -3] }), {}]] },
  // new. Down on one knee, and the shield's foot set on the flags before him
  ...guards(P, KNEEL, { at: [18, 0], into: P({ hip: [-3, 25], lean: 9, curl: 6, hn: [6, 32, 12], w: 126, hf: [16, 24, -2], fn: [10, 1.4, -6], ff: [-13, 1, 30] }), hit: { hip: [-8, 16], lean: 3, hf: [11, 20, 0], sh: { yaw: 54, tilt: -12, out: 5 }, w: 126, ha: 12 }, hit2: { hip: [-6.4, 16.2], lean: 8, hf: [13.4, 19, 0], sh: { yaw: 52, tilt: -7, out: 5 }, w: 118, ha: 8 } }),
  hurt: { keys: [[4, P({ hip: [-4, 31], lean: -17, curl: -9, yaw: 62, hyaw: 32, hn: [-2, 41, 13], w: 176, hf: [19, 40, -4], sh: { tilt: 14, yaw: 40 }, fn: [9, 4, -22], ff: [-9, 0, 0], ha: -16 }), {}], [5, P({ hip: [-5, 29], lean: -6, curl: 0, yaw: 54, hyaw: 34, hn: [1, 32, 13], w: 168, hf: [17, 32, -3], sh: { tilt: 8 }, fn: [7, 0, 0], ff: [-12, 0, 0], ha: -4 }), {}], [4, P({ hip: [-2, 31], lean: 8, curl: 6, hn: [7, 28, 13], w: 150, fn: [8.4, 0, 0], ff: [-9.6, 0, 0], ha: 7 }), {}]] },
  // killed: his knees go, the shield under him; he hangs on the rim of it, and it lets him down on his face
  death: { keys: [[4, P({ hip: [-4, 30.6], lean: -19, curl: -10, yaw: 60, hyaw: 32, hn: [-3, 44, 13], w: 190, hf: [18, 38, -4], sh: { tilt: 16 }, fn: [10, 5, -24], ff: [-8, 0, 0], ha: -18 }), {}], [6, P(dead({ hip: [-4, 21], lean: 12, curl: 16, yaw: 44, hyaw: 32, hn: [6, 20, 13], hf: [15, 21, -3], sh: { yaw: 46, tilt: 6 }, fn: [4, 0, 0], ff: [-14, 1, 46], ha: 20, floorW: [-8, 13, 118, 8] })), {}], [9, P(dead({ hip: [-5, 15.4], lean: 22, curl: 20, yaw: 40, hyaw: 32, hn: [12, 16, 12], hf: [17, 17.4, -3], sh: { yaw: 46, tilt: 12 }, fn: [-12, 1, 62], ff: [-18, 1, 64], ha: 28, floorW: [-16, 5, 96, 10] })), { ev: 'knee', pt: [0, 0] }], [4, P(dead({ hip: [-6, 12], lean: 50, curl: 16, yaw: 46, hyaw: 36, hn: [22, 10, 12], hf: [22, 12, -3], sh: { yaw: 44, tilt: 46, out: 3 }, fn: [-22, 1, 70], ff: [-22, 1, 68], ha: 20, floorW: [-16, 5, 90, 10] })), {}],
    [4, P(dead({ hip: [-7, 7], lean: 84, curl: 4, yaw: 62, hyaw: 48, hn: [27, 3, 14], hf: [20, 6, -4], sh: { yaw: 40, tilt: 86, out: 1, at: [21, -5, -4] }, legs: { n: [[-9, 4.6, 4], [-22, 3.4, 5], 160], f: [[-22, 4.4, -8], [-36, 3.2, -10], 172] }, fn: [-34, 1, 76], ff: [-22, 0, 4], ha: 10, floorW: [-16, 5, 90, 10] })), { ev: 'heap', pt: [14, 0] }], [30, P(dead({ hip: [-7, 6.4], lean: 87, curl: 2, yaw: 64, hyaw: 50, hn: [27, 3, 14], hf: [20, 5, -4], sh: { yaw: 40, tilt: 88, out: 1, at: [21, -4.4, -4] }, legs: { n: [[-9, 4.6, 4], [-22, 3.4, 5], 160], f: [[-22, 4.4, -8], [-36, 3.2, -10], 172] }, fn: [-34, 1, 76], ff: [-22, 0, 4], ha: 8, floorW: [-16, 5, 90, 10] })), {}]] },
};
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS);
