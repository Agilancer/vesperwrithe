// The swordsman of the red line: a burgonet with its peak up and his own face under it, a long red plume laid back off the comb,
// a bright breastplate over blood red, a sash, a curved sword with a gilt guard.
import { guard, V3, PAL, M, GD, RED, STEEL, HIDE, GLOVE, clamp, lerp, step, lum, HEADS, SKIRT, CAPE, PLUME, fold, drawRings, FG, pin, haft, flatOf, board, off, smooth, strand, cres, round, BACK, faces } from './_guard.mjs';
const { add } = V3, F = PAL.FOLK;
HEADS.redsword = { rise: 2, px: `
  .......BCCCB.....
  .....BCDEEDDCB...
  ....BCDEEDDDDCB..
  ...BCDEEDDDDDCB..
  ...BCDEDDDDDDDCB.
  ..TTTTTTTTTTTTTTt
  ..BCDDCB1smmrrrr.
  ..BCDDCB1smmweL..
  ..BCDDCB2asmllLl.
  ..BCCCBBBaUmvv...
  .BCCCB.BBaUuNMv..
  .ABBB...BBuuuuv..
  .........aUUuu...
  .........asmms...` };
const LOOK = { id: 'redsword', skin: PAL.HERO.skin, hair: PAL.HERO.hair, beard: [...PAL.HERO.stubble, PAL.HERO.stubble[2]], hat: STEEL.slice(1), trim: [GD[4], GD[3]], brow: PAL.HERO.hair[0], lip: PAL.HERO.stubble[1] };
// the sword: broad towards its point, its back clipped to it. a: along it from the guard, b: + the edge
const S0 = 3, BK = smooth([[0, -1.5], [8, -1.5], [16, -1.9], [23, -3.3], [28, -5.6], [32, -8.6]]), ED = smooth([[32, -8.6], [30.4, -3.8], [26.6, 0.2], [21, 2.2], [13, 2.4], [6, 2], [0, 1.6]]);
const sabre = (c, h, U, p) => { const W = flatOf(U, p.wr || 0), IN = p.sheath ? 7 : 1e9;                                              // p.sheath: a hand's breadth of it is out of the scabbard, no more
  board(c, h, U, W, [...BK, ...ED.slice(1)].map(([a, b]) => [a + S0, b]), (a0, b) => { const a = a0 - S0; if (a > IN) return 0; const e = off(ED, a, b), s = off(BK, a, b); return e < 1.2 ? STEEL[5] : s < 0.9 ? STEEL[a > 20 ? 4 : 2] : STEEL[e < 2.5 ? 4 : 3]; });
  haft(c, h, U, -3.6, S0 - 0.4, 1.05, M.hide); const g = add(h, U, S0 - 0.8), T = (q) => M.gold(lum(q) + 0.1);
  c.V.tube(strand([add(add(g, W, -3.6), U, 1.2), add(g, W, -2), add(g, W, 2), add(add(g, W, 4.2), U, -1.2)], 3), Array(10).fill(1.15), T, FG.prop); c.V.ball(add(h, U, -4.6), 1.5, T, FG.prop); };
const scabbard = (c) => { const g = c.g; let a, b; if (c.p.sheath) { a = add(add(g.armN.hand, g.U, 9.4), [0, 0, -1.5]); b = add(add(g.armN.hand, g.U, 37), [0, 0, -1.5]); } else { a = g.at(2.6, 1.5, 7.2, g.yawP); b = add(a, [-12, 13, 1]); }
  c.V.tube([a, b], [1.7, 1.1], (q) => (q.q > 0.9 || (c.p.sheath && q.q < 0.08) ? GD[q.s < 0 ? 4 : 3] : HIDE[q.s < -0.1 ? 4 : 2]), FG.back, { flat0: true }); };
// his breastplate: a keel, a waist, one roll at the neck; under the belt his red coat
const trunk = ({ u, s, as, full, v }) => { if (u < 1.6) return M.red(v, -1); if (u < 4.2) return as < 1.5 ? GD[u > 2.8 ? 5 : 3] : M.hide(v, u > 3 ? 1 : 0); if (u > 16) return M.red(v, 0);
  if (as > full * 0.27 && as < full * 0.27 + 0.9) return HIDE[3]; if (as > full * 0.29) return M.steel(v, -1); if (u > 14.8) return GD[v > 0.4 ? 4 : 2]; const lap = 8 - as * 0.5; if (Math.abs(u - lap) < 0.45) return STEEL[1]; return M.steel(v + (s < 0 ? 0.08 : -0.12), u < lap ? -1 : 0); };
const L_ = (R) => ({ hem: [1.3, GD], pl: 2, off: 0.6 });
export const RIG = guard({ id: 'redsword', head: LOOK, neck: 2.6, weapon: sabre, wlen: 34, trunk,
  legs: { R: M.wine, boot: M.steel, kind: 'greave' }, arm: { S: M.red, kind: 'full', hand: GLOVE, cuff: M.steel, cuff0: 0.3, cop: M.steel, plate: M.steel, plateK: 0.86, lames: 0, trim: null },
  cloth: [CAPE('cape', { a0: 92, a1: 236, len: (a) => 27 - Math.abs(a - 170) * 0.03, paint: fold(M.wine, { both: 1, dv: -0.34, pl: 2, hem: [1.2, GD] }) }),
    SKIRT('coat', { a0: -128, a1: 118, n: 9, kn: 5, u: 2.6, rf: 5.2, rs: 6.6, len: 13.5, flare: 0.62, paint: fold(M.red, L_()) }),
    SKIRT('sash', { a0: 8, a1: 40, n: 3, kn: 6, u: 3, rf: 6.2, rs: 7.2, len: 17, flare: 0.1, group: FG.apron, bias: 2.2, paint: (q) => (q.end < 1.4 ? GD[4] : M.cream(q.v, q.back ? -1 : 0)) }),
    PLUME({ id: 'plume', root: [6.5, -1.4], a0: -34, curl: -128, len: 27, ramp: RED, stiff: 0.55, up: 0 })],
  before: scabbard,
  over: (c) => drawRings(c.V, c.gf, [[15, 5.2, 6.8, 0.4], [16.8, 4.6, 5.6, 0.2], [18.2, 3.6, 4.2, 0]], (q) => (q.back ? 0 : M.steel(q.v, q.i > 1.3 ? 0 : -1)), FG.collar, { bias: 5 }),
  stand: { hip: [0, 33.2], lean: 1, curl: 2, yaw: 42, pn: [-1, 0.4, 0.3], hn: [12, 29, 12], w: 100, hf: [7, 32, -8], fn: [7.4, 0, 0], ff: [-6.6, 0, 0] } });
export const P = RIG.P;
export const POSES = { IDLE: P(), ATTACK: P({ hip: [-4.6, 30], lean: -2, curl: 0, yaw: 64, hyaw: 46, hn: [-13, 30, 14], w: 91, hf: [20, 40, -2], handF: 'open', pn: [-0.7, 0.9, 0.2], fn: [11, 1.4, -10], ff: [-10, 0, 0], ha: 0 }) };

// ---------------------------------------------------------------------------------------------- what he does
import { arc, flat, dart, crest, blow, march, backOf, maker } from './_clips.mjs';
const T = POSES.ATTACK, TIP = { s1: 35, e1: -8 };
const REAP = P({ hip: [-4, 28.4], lean: 10, curl: 5, yaw: 86, hyaw: 44, hn: [-14, 25, 9], w: -86, hf: [12, 34, 8], fn: [11.6, 1.2, -8], ff: [-10, 0, 0], ha: -6 }), HIGH = P({ hip: [-1, 33.4], lean: -12, curl: -5, yaw: 40, hyaw: 40, hn: [-15, 60, 4], w: 212, hf: [15, 47, -6], handF: 'open', pn: [-0.4, 0.8, 0.5], fn: [9, 8, -22], ff: [-5, 0, 0], ha: 6 });
const SCRAPE = P({ hip: [-4, 28.6], lean: 42, curl: 12, yaw: 34, hyaw: 32, hn: [15, 20, 13], w: 58, hf: [-6, 34, -12], fn: [6, 0, 0], ff: [-12, 0, 0], ha: 24 }), POMMEL = P({ hip: [-6, 25.6], lean: 34, curl: 10, yaw: 60, hyaw: 40, hn: [8, 33, 14], w: 240, wz: -8, hf: [11, 27, -5], fn: [8, 0, 0], ff: [-16, 1, 24], ha: 6 });
// the blade home in its scabbard but for a hand's breadth, his fist on the grip, his other on the mouth of it
const SHEATHED = P({ hip: [-6, 17.6], lean: 34, curl: 12, yaw: 74, hyaw: 36, hn: [-1, 25, 14], w: -92, sheath: 1, hf: [-10, 24, 11], fn: [11, 0, 0], ff: [-19, 1, 40], ha: 8 });
// a hanging guard: the grip at his brow, the blade slanted down before him
export const PARRY = P({ hip: [-3, 30], lean: 1, curl: 2, yaw: 36, hyaw: 36, hn: [15, 49, 10], w: 24, hf: [-3, 30, -10], fn: [9.6, 0, 0], ff: [-11, 0, 0], ha: 4, pn: [-0.2, 0.9, 0.4] });
const W8 = march(P, { adv: 5, dur: 5, h: 31, x0: 10, turn: 9, hipTurn: 6, lift: [4.6, 5.6, 2.8], each: (i, { b, late, s }) => ({ lean: 4, curl: 3, hn: [12 - s * 2.4, 27 + late * 1.1, 12], w: 98 - s * 5 + late * 2, hf: [6 + s * 6, 29.4 + late * 0.6, -8], ha: -b * 1.2, hy: late * 0.4 }) }).frames.map((q) => [5, q.p, { go: 5 }]);
const DEAD = { hip: [-11, 6.4], lean: -89, curl: 0, yaw: 58, wn: null, handN: 'open', handF: 'open', hn: [-12, 3, 16], hf: [-34, 3, -14], floorW: [24, 5, 80, 12], fn: [6, 0, 0], ff: [0, 0, 0], legs: { n: [[-6, 5, 8], [9, 3.8, 8], -74], f: [[-7, 15, -3], [3, 3.8, -5], -20] }, eye: 4 };
export const CLIPS = {
  // loose at the wrist: the blade is let sink and turned up again
  idle: { loop: 1, keys: [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 2 * Math.PI, d = (1 - Math.cos(a)) / 2, l = (1 - Math.cos(a - 0.9)) / 2; return [8, P({ hip: [-d * 0.5, 31.8 - d], curl: 3 + d * 1.2, hn: [13 + l * 0.6, 28 - l * 1.4, 12], w: 104 + l * 9 - 4, hf: [8 - d * 0.5, 30 - d * 0.8, -8], ha: d * 2 - 1, hyaw: 40 + (i === 2 || i === 3 ? 8 : 0) }), {}]; }) },
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  impale: { keys: blow(P, { tell: T, pre: P({ hip: [0, 30], lean: 8, yaw: 44, hyaw: 44, hn: [0, 41, 14], w: 92, hf: [18, 38, -4], handF: 'open', fn: [17, 3, -12], ff: [-10, 0, 0] }), live: [[P({ hip: [7.4, 28], lean: 21, yaw: -10, hyaw: 40, hn: [31.4, 39, 7], w: 90, hf: [-10, 42, -14], handF: 'open', fn: [23, 0, 0], ff: [-15, 1, 18], ha: -8 }), { hit: [27, -43, 37, 9], sm: dart(34) }], [P({ hip: [8, 27.6], lean: 23, yaw: -14, hyaw: 40, hn: [33, 38.6, 7], w: 90, hf: [-12, 41, -14], handF: 'open', fn: [23, 0, 0], ff: [-15, 1.4, 24], ha: -10 }), { hit: [28, -42, 38, 9], sm: dart(20, 3.2) }]],
    over: P({ hip: [6, 28.2], lean: 17, curl: 3, yaw: 8, hn: [25, 33, 9], w: 84, hf: [-4, 36, -12], fn: [23, 0, 0], ff: [-15, 1, 16], ha: -4 }) }) },
  // from behind his back, all the way round, at the thigh and then the waist
  reap: { keys: blow(P, { tell: REAP, dur: { held: 19 }, coil: { yaw: 92, hip: [-5, 27.2], hn: [-15, 24, 7] }, pre: P({ hip: [0, 27.6], lean: 14, curl: 4, yaw: 60, hyaw: 44, hn: [-3, 22, 17], w: -30, wz: 40, hf: [4, 32, -6], fn: [17, 3, -12], ff: [-11, 0, 0] }), live: [[P({ hip: [4.6, 27.2], lean: 18, curl: 4, yaw: 14, hyaw: 42, hn: [25, 24, 13], w: 78, wz: 8, hf: [-7, 32, -12], fn: [21, 0, 0], ff: [-14, 1, 18], ha: -6 }), { hit: [24, -28, 36, 18], sm: round({ x0: -20, x1: 61, y: 21, ry: 9 }) }], [P({ hip: [5, 27.6], lean: 15, curl: 3, yaw: -14, hyaw: 42, hn: [26.4, 29, 6], w: 90, wz: -10, hf: [-10, 34, -14], fn: [21, 0, 0], ff: [-14, 1, 18], ha: -4 }), { hit: [25, -35, 37, 11], sm: round({ x0: 2, x1: 62, y: 27, ry: 5, w: 9, t0: 90 }) }]],
    over: P({ hip: [4, 28.6], lean: 10, curl: 2, yaw: -20, hyaw: 40, hn: [21, 34, 2], w: 112, wz: -30, hf: [-8, 33, -14], fn: [21, 0, 0], ff: [-14, 0.6, 12] }) }) },
  // down from over his plumes
  attack: { keys: blow(P, { tell: HIGH, dur: { held: 17 }, coil: { hn: [-16, 59, 4], w: 219, hip: [-2, 33] }, into: P({ hip: [-1.4, 31.6], lean: -1, yaw: 50, hn: [6, 46, 13], w: 160, hf: [12, 38, -6] }), pre: P({ hip: [1, 32], lean: 2, yaw: 46, hyaw: 42, hn: [3, 65, 11], w: 176, hf: [10, 38, -8], fn: [16, 4, -14], ff: [-10, 0, 0] }), live: [[P({ hip: [5, 29.6], lean: 14, curl: 2, yaw: 18, hyaw: 42, hn: [25, 47, 10], w: 100, hf: [-4, 34, -12], fn: [21, 0, 0], ff: [-14, 1, 18], ha: -6 }), { hit: [26, -57, 35, 19], sm: cres({ from: 0.3 }) }], [P({ hip: [6, 27.4], lean: 23, curl: 5, yaw: 6, hyaw: 42, hn: [25, 30, 10], w: 68, hf: [-7, 30, -12], fn: [21, 0, 0], ff: [-14, 1, 20], ha: -8 }), { hit: [27, -35, 33, 21], sm: cres({ from: 0.1, slim: 7 }) }]],
    over: P({ hip: [5.4, 26.6], lean: 25, curl: 7, yaw: 10, hyaw: 40, hn: [20, 22, 11], w: 58, hf: [-5, 28, -12], fn: [21, 0, 0], ff: [-14, 1, 18], ha: -4 }) }) },
  // the point dragged off the flags and up under the chin
  rising: { keys: blow(P, { tell: SCRAPE, dur: { held: 17 }, pre: P({ hip: [1, 25.4], lean: 24, curl: 7, yaw: 34, hyaw: 36, hn: [15, 22, 13], w: 66, hf: [-9, 34, -11], fn: [16, 2.6, -12], ff: [-13, 1, 24] }), live: [[P({ hip: [4, 28.6], lean: 11, yaw: 16, hyaw: 42, hn: [25, 36, 11], w: 101, hf: [-9, 32, -12], fn: [20, 0, 0], ff: [-13, 1, 18], ha: 0 }), { hit: [24, -49, 36, 14], sm: cres({ from: 0.1 }) }], [P({ hip: [4.6, 33], lean: -6, curl: -5, yaw: 26, hyaw: 42, hn: [22, 50, 11], w: 143, hf: [-10, 30, -12], fn: [20, 0, 0], ff: [-13, 1.4, 22], ha: 10 }), { hit: [21, -78, 36, 32], sm: cres({ in: 26 }) }]],
    over: P({ hip: [3.4, 33], lean: -8, curl: -4, yaw: 36, hn: [14, 53, 12], w: 170, hf: [-8, 30, -11], fn: [20, 0, 0], ff: [-13, 0.6, 14], ha: 10 }), home: [P({ hip: [1.6, 32], lean: 0, yaw: 40, hn: [15, 40, 12], w: 134, hf: [0, 31, -10], fn: [16, 1.6, -8], ff: [-11, 0, 0], ha: 4 })] }) },
  // too near for the edge: the pommel, in the face
  check: { keys: blow(P, { tell: POMMEL, dur: { coil: 3, held: 19, over: 5, found: 6, home: 9 }, live: [[P({ hip: [5, 30.2], lean: 15, curl: 2, yaw: 4, hyaw: 40, hn: [21, 38, 9], w: 206, wz: -42, hf: [-6, 36, -12], fn: [15, 0, 0], ff: [-11, 1, 18], ha: -6 }), { hit: [3, -42, 23, 16] }]], over: P({ hip: [4, 30], lean: 11, yaw: 12, hn: [18, 34, 10], w: 196, wz: -34, hf: [-3, 34, -10], fn: [15, 0, 0], ff: [-11, 0.6, 12] }) }) },
  // new: he puts the sword up, and waits with his hand on it; then it is out, long and low
  draw: { keys: blow(P, { tell: SHEATHED, star: 'glint', at: [2, 27], dur: { in: 6, held: 22, over: 8, found: 8, home: 6 }, into: P({ hip: [-1, 28], lean: 14, curl: 6, yaw: 60, hn: [9, 34, 16], w: -30, hf: [4, 26, 8], ff: [-10.6, 0, 0] }), pre: P({ hip: [0, 24], lean: 24, curl: 8, yaw: 54, hyaw: 40, hn: [12, 24, 16], w: 20, wz: 30, hf: [0, 26, -4], fn: [18, 3, -12], ff: [-13, 0, 0] }), live: [[P({ hip: [6.4, 23.6], lean: 26, curl: 5, yaw: 2, hyaw: 44, hn: [29, 21, 12], w: 82, hf: [-11, 32, -14], handF: 'open', fn: [24, 0, 0], ff: [-17, 1, 26], ha: -8 }), { hit: [18, -25, 46, 23], sm: round({ x0: -12, x1: 65, y: 17, ry: 9 }) }], [P({ hip: [7, 24], lean: 22, curl: 3, yaw: -20, hyaw: 44, hn: [30, 26, 3], w: 95, wz: -14, hf: [-13, 34, -15], handF: 'open', fn: [24, 0, 0], ff: [-17, 1, 26], ha: -6 }), { hit: [22, -30, 40, 16], sm: round({ x0: 6, x1: 66, y: 24, ry: 5, w: 9, t0: 90 }) }]],
    over: P({ hip: [6, 25], lean: 16, curl: 2, yaw: -26, hyaw: 42, hn: [23, 33, 0], w: 118, wz: -30, hf: [-11, 34, -15], fn: [24, 0, 0], ff: [-17, 0.6, 20] }), home: [P({ hip: [2, 28.6], lean: 9, yaw: 14, hn: [16, 31, 8], w: 112, hf: [2, 31, -10], fn: [18, 2.4, -12], ff: [-13, 0, 0] })] }) },
  guardin: { keys: [[3, P({ hip: [-1.6, 30.6], lean: 3, yaw: 40, hn: [14, 41, 12], w: 62, hf: [2, 30, -9], ff: [-10, 1.4, 8] }), {}], [3, P({ ...PARRY, hip: [-3.6, 29.4], hn: [15, 50, 10], w: 20 }), {}]] },
  guard: { loop: 1, keys: [0, 1, 2, 3].map((i) => [7, P({ ...PARRY, hip: [-3, 30 - [0, 0.6, 0.9, 0.5][i]], hn: [15, 49 - [0, 0.6, 1.2, 0.8][i], 10], w: 24 + [0, 2, 3, 1][i] }), {}]) },
  guardhit: { keys: [[3, P({ ...PARRY, hip: [-5.4, 29.4], lean: -5, hn: [10, 48, 11], w: 6, ha: 8 }), {}], [5, P({ ...PARRY, hip: [-4, 29.8], lean: -1, hn: [13, 49, 10], w: 17, ha: 5 }), {}]] },
  guardout: { keys: [[4, P({ hip: [-1.6, 31], lean: 3, hn: [14, 40, 12], w: 66, hf: [2, 30, -9], ff: [-10, 1.4, 8] }), {}], [4, P({ hip: [-0.4, 31.6], lean: 5, hn: [13.6, 32, 12], w: 92 }), {}]] },
  // struck: spun half round by it, the sword arm thrown out behind him
  hurt: { keys: [[4, P({ hip: [-3, 30.4], lean: -4, curl: -4, yaw: 94, hyaw: 74, hn: [-17, 35, 10], w: -118, hf: [14, 34, 6], handF: 'open', fn: [9, 3, -16], ff: [-9, 0, 0], ha: -8, eye: 1 }), {}], [5, P({ hip: [-4, 28.8], lean: 12, curl: 8, yaw: 80, hyaw: 60, hn: [-10, 26, 12], w: -70, hf: [12, 26, 4], handF: 'open', fn: [8, 0, 0], ff: [-11, 0, 0], ha: 14 }), {}], [4, P({ hip: [-1.6, 30.4], lean: 9, curl: 5, yaw: 56, hn: [6, 24, 14], w: 44, hf: [9, 28, -4], fn: [9.4, 0, 0], ff: [-10, 0, 0], ha: 6 }), {}]] },
  // killed: folded over the blow, down on his knees with the point in the flags; the hand slips off the grip, and he goes over on his back
  death: { keys: [[4, P({ hip: [-4, 30], lean: 24, curl: 16, yaw: 52, hn: [9, 27, 14], w: 60, hf: [7, 28, -2], ff: [-9, 0, 0], ha: 16, eye: 1 }), {}], [6, P({ hip: [-4, 25], lean: 14, curl: 12, yaw: 46, hn: [14, 31, 13], w: 14, hf: [6, 25, -4], fn: [4, 0, 0], ff: [-13, 1, 40], ha: 16, eye: 1 }), {}], [8, P({ hip: [-5, 16.8], lean: 9, curl: 12, yaw: 42, hn: [14, 29, 13], w: 10, hf: [6, 20, -5], fn: [-14, 1, 62], ff: [-19, 1, 64], ha: 20, eye: 3 }), { ev: 'knee', pt: [0, 0] }],
    [4, P({ hip: [-8, 13], lean: -24, curl: -8, yaw: 50, wn: null, handN: 'open', hn: [8, 24, 12], hf: [2, 18, -8], floorW: [19, 14, 44, 12], fn: [-4, 0, 0], ff: [-14, 1, 50], ha: -10, eye: 3 }), {}], [4, P({ hip: [-10, 8], lean: -58, curl: -6, yaw: 54, wn: null, handN: 'open', handF: 'open', hn: [-6, 20, 14], hf: [-22, 20, -6], floorW: [22, 7, 68, 12], fn: [6, 0, 0], ff: [0, 0, 0], ha: -6, eye: 3 }), {}],
    [4, P({ ...DEAD, hip: [-11, 6.8] }), { ev: 'heap', pt: [-26, 0] }], [5, P({ ...DEAD, hip: [-11, 7.6], lean: -84, hn: [-10, 8, 15] }), {}], [28, P(DEAD), {}]] },
};
export const { cooked, ALL, clipOf, bakeKind } = maker(RIG, faces(CLIPS));
