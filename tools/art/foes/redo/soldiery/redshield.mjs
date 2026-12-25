// The shield-bearer of the red line: a barbute with an open face under a flat red brush, a bright breastplate over red, a strapped leather skirt, a
// pavise as tall as his chest and thighs, red with his lord's V on it, and a short broad blade over the rim of it.
import { guard, V3, PAL, M, GD, RED, STEEL, HIDE, GLOVE, clamp, step, lum, HEADS, SKIRT, CAPE, fold, drawRings, FG, haft, flatOf, board, crest, flat, faces } from './_guard.mjs';
import { shield, VEE } from '../../panoply/body.mjs';
const { add } = V3, R = RED;
HEADS.redshield = { rise: 5, fold: -2, px: `
  .....2444442.....
  ...244355545442..
  ..24333433434433.
  ..233BBCCCCCB332.
  .233BCDEEDDDDCB3.
  .23BCDEEDDDDDDCB.
  .23BCDEDDDDDDDDCB
  .22BCDEDDDDDDDDCB
  .2TTTTTTTTTTTTTTT
  .2.BCDDDDCtsrrrr.
  .2.BCDDDDCtsmweL.
  ...BCDDDDCtamllLl
  ...BCDDDDCtsmmll.
  ...BCDDDDCtasNMl.
  ...BCDDDCCBtsmm..
  ...ABCDDCCBBtDDB.
  ....ABBBBBAAABB..
  .....AAAAA.......` };
const LOOK = { id: 'redshield', skin: [PAL.FOLK.skinD[1], PAL.FOLK.skinD[2], PAL.FOLK.skinD[4], PAL.FOLK.skinD[5], PAL.HERO.skin[2]], hair: RED, hat: STEEL.slice(1), trim: [GD[4], GD[2]], brow: PAL.FOLK.black[0] };
const G6 = [GD[0], GD[1], GD[3], GD[3], GD[4], GD[4]], V11 = VEE(11, G6, 0), V7 = VEE(7, G6, 0), LYING = (b) => 0.028 * b * b - 0.643 * b - 1.6, BR = [STEEL[0], STEEL[1], STEEL[2], STEEL[3], STEEL[3], STEEL[4], STEEL[5]];   // (LYING: how far down the screen a point of the board is, lying at yaw 40)
// the board is a stiff thing: while he stands or walks it goes by whole pixels, never at a tilt too small to be drawn
const whole = (c, A) => { const s = c.p.sh || {}; if (Math.abs(s.tilt || 0) > 5.5) return {}; const h = A.hand; return { tilt: 0, at: [Math.round((s.at || h)[0]), Math.round((s.at || h)[1]), (s.at || h)[2]] }; };
const pavise = (c, A) => shield(c, A, { top: 20, foot: -21, hw: (a) => (a > 17 ? 8.4 - (a - 17) * 0.5 : a < -18 ? 8.4 - (-18 - a) * 0.7 : 8.4), w: 8.4, curve: 2.6, yaw: 54, tilt: 0, out: 4, rise: -2, rim: BR, rimR: 0.9, ...(c.p.sh || {}), ...whole(c, A), face(a, b, e, n, at) {
    const d = Math.hypot(a - 11, b); if (d < 3.6) return BR[d < 1.7 && b < 1 ? 6 : b + (11 - a) > 2.6 ? 2 : b + (11 - a) > 0 ? 4 : 5]; if (d < 4.5) return R[0]; if (e < 1.3) return R[0];
    // the mark, and the red between its strokes always dark: the streak of light down the field stops for it. Lying (tilt -90) he bears a smaller, set along the board
    const lie = c.p.sh && c.p.sh.tilt < -80, Vv = lie ? V7 : V11, x = lie ? LYING(b) : at.x, y = (lie ? 1 : 4) - a, v = lie || at.w > 9 ? Vv(x, y) : 0; if (v) return v; if (Math.abs(a + 16.2) < 0.75) return GD[2];
    const top = y > -0.6 && y < (lie ? 7 : 11); if (top && [1, 2, 3, 4, 5].some((d) => Vv(x - d, y)) && [1, 2, 3, 4, 5].some((d) => Vv(x + d, y))) return R[2]; return R[Math.abs(b) < 1.4 && !top ? 4 : b > 4.6 ? 2 : 3]; } });
const short = (c, h0, U, p) => { const h = p.behind ? add(h0, [0, 0, 1], -26) : h0, W = flatOf(U, p.wr || 0); board(c, h, U, W, [[2.6, -2.4], [12, -2.7], [21, -3], [29.6, 0], [21, 3], [12, 2.7], [2.6, 2.4]], (a, b) => { const e = (a > 21 ? 3 * (1 - (a - 21) / 8.6) : 2.7) - Math.abs(b); return e < 1 ? STEEL[5] : Math.abs(b) < 0.5 ? STEEL[2] : STEEL[b > 0 ? 4 : 3]; });
  haft(c, h, U, -3.6, 2, 1.05, M.hide); const g = add(h, U, 2.2); c.V.tube([add(g, W, -3.8), add(g, W, 3.8)], [1.15, 1.15], (q) => M.gold(lum(q) + 0.1), FG.prop); c.V.ball(add(h, U, -4.6), 1.5, (q) => M.gold(lum(q) + 0.1), FG.prop); };
const trunk = ({ u, s, as, full, v }) => { if (u < 1.6) return M.hide(v, 0); if (u < 4) return as < 1.6 ? GD[u > 2.8 ? 5 : 3] : M.brown(v, u > 3 ? 0 : -1); if (u > 16) return M.red(v, 0); if (as > full * 0.29) return M.steel(v, -1); if (u > 14.8) return GD[v > 0.4 ? 4 : 2]; if (Math.abs(u - 8.4 + as * 0.3) < 0.45) return STEEL[1]; return M.steel(v + (s < 0 ? 0.08 : -0.1), u < 8 ? -1 : 0); };
// the skirt of his harness: straps of leather, a stud on the end of each
const STRAP = (q) => { const f = ((q.jj * 1.2) % 1 + 1) % 1; if (q.back) return M.wine(q.v, -1); if (q.end < 3) return f > 0.2 && f < 0.75 && q.end > 0.6 ? GD[q.end > 1.6 ? 4 : 3] : M.red(q.v, -1); return f < 0.24 ? RED[1] : M.brown(q.v + 0.1, f < 0.5 ? 1 : 0); };
export const RIG = guard({ id: 'redshield', head: LOOK, neck: 2.7, weapon: short, shield: pavise, wlen: 27, trunk, build: { shr: 8.6, ww: 0.92 },
  legs: { R: M.wine, boot: M.steel, kind: 'greave' }, arm: { S: M.red, kind: 'full', cuff: M.steel, cuff0: 0.24, cop: M.steel, plate: M.steel, plateK: 0.9, lames: 1, plateTrim: GD, hand: GLOVE },
  cloth: [CAPE('cape', { a0: 96, a1: 232, len: 21, paint: fold(M.wine, { both: 1, dv: -0.34, pl: 2.2, hem: [1.2, GD] }) }), SKIRT('coat', { a0: -140, a1: 130, n: 10, kn: 4, u: 2.6, rf: 5.4, rs: 6.8, len: 12, flare: 0.5, paint: STRAP })],
  over: (c) => drawRings(c.V, c.gf, [[15, 5.2, 6.8, 0.4], [16.8, 4.6, 5.6, 0.2], [18.4, 3.8, 4.4, 0]], (q) => M.steel(q.v, -1), FG.collar, { bias: 3 }),
  stand: { hip: [0, 33], lean: 5, curl: 3, yaw: 38, hyaw: 38, hn: [13, 39.6, -3], w: 156, hf: [19, 31, -3], fn: [8.4, 0, 0], ff: [-8.4, 0, 0] } });
export const P = RIG.P;
export const POSES = { IDLE: P(), ATTACK: P({ pn: [-0.6, 0.75, 0.45], hip: [-9, 27], lean: 6, curl: 10, yaw: 46, hn: [-18, 24, 12], w: 242, hf: [9, 31, 2], sh: { tilt: -20, yaw: 56, out: 5 }, fn: [8.6, 2, -14], ff: [-14.6, 0, 0], ha: 2 }) };

// ---------------------------------------------------------------------------------------------- what he does
import { blow, march, backOf, dart, maker } from './_clips.mjs';
const T = POSES.ATTACK;
const OVER = P({ hip: [-5, 33], lean: -11, curl: -4, yaw: 62, hyaw: 42, hn: [-9, 69, 10], w: 93, hf: [15, 28.6, 0], pn: [-0.7, 0.5, 0.5], sh: { yaw: 42, tilt: -8 }, fn: [9, 5, -18], ff: [-9, 0, 0], ha: 2 }), WIDE = P({ hip: [-4, 28], lean: 12, curl: 5, yaw: 84, hyaw: 44, hn: [-16, 29, 8], w: -84, hf: [20, 36, 4], sh: { yaw: 14, tilt: -14, out: 3 }, fn: [11, 1.2, -8], ff: [-11, 0, 0], ha: -4 });
const DIP = P({ hip: [-6, 25], lean: 44, curl: 14, yaw: 38, hyaw: 32, hn: [-4, 17, 13], w: 58, hf: [20, 24, 1], sh: { tilt: 16, yaw: 40, out: 4 }, fn: [9, 0, 0], ff: [-15, 0.6, 16], ha: 22 }), ELBOW = P({ hip: [-9, 28], lean: 18, curl: 9, yaw: 16, hyaw: 36, hn: [-13, 28, 13], w: 226, hf: [5, 35, 3], sh: { tilt: 26, yaw: 66, out: 3 }, fn: [6, 0, 0], ff: [-17, 0.6, 16], ha: 4 });
// the shove after two blows caught: the pavise drawn hard in and turned edge-on, all of him folded behind it
const DRAWN = P({ hip: [-7, 25], lean: 16, curl: 12, yaw: 20, hyaw: 36, hn: [-15, 26, 13], w: -72, hf: [8, 28, 4], sh: { tilt: 6, yaw: 44, out: 5, rise: -5 }, fn: [9, 0, 0], ff: [-14, 1, 22], ha: 8 });
// the great one: the pavise swung up over his helm in both hands, to be planted
const ALOFT = P({ hip: [-2, 32.4], lean: -9, curl: -6, yaw: 40, hyaw: 40, hn: [-13, 32, 13], w: -40, hf: [9, 62, -2], sh: { tilt: -16, yaw: 58, out: 3, rise: 5 }, pn: [-0.5, 0.6, 0.6], fn: [10, 2.6, -16], ff: [-9.6, 0, 0], ha: -4 });
export const WALL = P({ hip: [-4, 22.4], lean: 14, curl: 9, yaw: 36, hyaw: 34, hn: [11, 34, -4], w: 148, hf: [15, 23.4, -1], sh: { yaw: 44, rise: -1.6, out: 5 }, fn: [9, 0, 0], ff: [-14, 1, 26], ha: 0 });
const CAUGHT = { hip: [0, 30], lean: 8, curl: 5, hf: [16, 34, -2], sh: { yaw: 44, out: 5 }, w: 160, hn: [3, 36, 12] };
const W8 = march(P, { adv: 3, dur: 3, h: 30, x0: 7, turn: 3, hipTurn: 3, lift: [2.6, 3, 1.6], each: (i, { late, s }) => ({ lean: 9, curl: 5, hn: [12 + s * 0.5, 37 + late * 0.8, -3], w: 154 + late * 2, hf: [18, 28.6 + late * 0.8, -3], sh: { tilt: 2 + late }, hy: late * 0.5 }) }).frames.map((q) => [3, q.p, { go: 3 }]);
// down on his back: the pavise flat upon him from breast to knee, his greaves and his feet out past the foot of it
const LAID = { tilt: -90, yaw: 40, out: 2, rise: 0 }, BACK = { n: [[1, 5, 8], [16.4, 3.8, 9], -76], f: [[0, 6, -3], [13, 3.8, -5], -60] };
const fl = (o) => P({ wn: null, handN: 'open', handF: 'open', ...o });
export const CLIPS = {
  // he settles behind it: it sinks to his shins, he looks over the rim, and hitches it up again
  idle: { loop: 1, keys: [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 2 * Math.PI, d = (1 - Math.cos(a)) / 2, l = (1 - Math.cos(a - 0.9)) / 2; return [8, P({ hip: [0, 31.6 - d * 1.1], curl: 3 + d * 1.6, hn: [13, 38.6 - l * 1.5, -3], w: 156 + l * 4, hf: [19, 30 - l * 2, -3], sh: { tilt: l * 2 }, hy: d * 0.8 }), {}]; }) },
  walk: { loop: 1, raw: W8 }, back: backOf(W8, 0.35),
  // the bash: out from behind it, all his weight in the boss
  attack: { keys: blow(P, { tell: T, star: 'heavy', dur: { held: 25, over: 9, found: 6, home: 5 }, coil: { hip: [-9.6, 26], hf: [8, 31, 2] }, pre: P({ hip: [-2, 27], lean: 12, curl: 7, yaw: 36, hn: [-13, 26, 12], w: 236, hf: [14, 31, 0], sh: { tilt: -6, yaw: 54, out: 5 }, fn: [15, 3, -14], ff: [-13, 0, 0] }), live: [[P({ hip: [7, 27], lean: 24, curl: 3, yaw: 12, hyaw: 40, hn: [-6, 28, 13], w: 232, hf: [30, 32, -4], sh: { tilt: 7, yaw: 42, out: 5 }, fn: [21, 0, 0], ff: [-15, 1, 22], ha: -6 }), { hit: [6, -46, 31, 37], ev: 'shake' }, 4], [P({ hip: [8, 26.4], lean: 27, curl: 4, yaw: 6, hyaw: 40, hn: [-6, 27, 13], w: 228, hf: [32, 31, -4], sh: { tilt: 11, yaw: 40, out: 5 }, fn: [21, 0, 0], ff: [-15, 1.4, 28], ha: -8 }), { hit: [6, -44, 33, 37] }, 4]],
    over: P({ hip: [6, 27], lean: 21, curl: 6, yaw: 16, hn: [-2, 28, 13], w: 210, hf: [26, 28, -3], sh: { tilt: 9, yaw: 46 }, fn: [21, 0, 0], ff: [-15, 0.6, 16], ha: -2 }) }) },
  // over the rim
  impale: { keys: blow(P, { tell: OVER, star: 'heavy', dur: { held: 26 }, pre: P({ hip: [1, 30], lean: 10, yaw: 34, hyaw: 42, hn: [5, 52, 10], w: 97, hf: [17, 29, -2], sh: { yaw: 52 }, fn: [16, 3, -12], ff: [-10.4, 0, 0] }), live: [[P({ hip: [7, 28.4], lean: 21, yaw: -8, hyaw: 40, hn: [31, 41, 6], w: 92, hf: [13, 26, -8], sh: { yaw: 58 }, fn: [21, 0, 0], ff: [-14, 1, 18], ha: -8 }), { hit: [26, -44, 31, 9], sm: dart(28) }], [P({ hip: [7.6, 28], lean: 23, yaw: -12, hyaw: 40, hn: [32, 40.4, 6], w: 91, hf: [12, 26, -8], sh: { yaw: 58 }, fn: [21, 0, 0], ff: [-14, 1.4, 24], ha: -10 }), { hit: [27, -44, 31, 9], sm: dart(17, 3.2) }]],
    over: P({ hip: [6, 28.4], lean: 16, curl: 3, yaw: 8, hn: [24, 38, 7], w: 100, hf: [15, 26, -6], fn: [21, 0, 0], ff: [-14, 1, 16], ha: -4 }) }) },
  // the pavise swung aside, and the blade round from behind him
  reap: { keys: blow(P, { tell: WIDE, star: 'heavy', dur: { held: 29 }, coil: { yaw: 90, hip: [-5, 27], hn: [-17, 28, 6] }, pre: P({ hip: [0, 27.4], lean: 15, curl: 4, yaw: 56, hyaw: 44, hn: [-3, 24, 17], w: -24, wz: 40, hf: [18, 32, 0], sh: { yaw: 40 }, fn: [17, 3, -12], ff: [-11, 0, 0] }), live: [[P({ hip: [5, 27], lean: 20, curl: 4, yaw: 10, hyaw: 42, hn: [27, 25, 12], w: 78, wz: 8, hf: [6, 27, -8], sh: { yaw: 62 }, fn: [21, 0, 0], ff: [-14, 1, 18], ha: -6 }), { hit: [24, -31, 30, 17], sm: flat({ x0: -14, x1: 54, y: 21, ry: 8 }) }], [P({ hip: [5.4, 27.4], lean: 17, curl: 3, yaw: -14, hyaw: 42, hn: [28, 31, 6], w: 92, wz: -10, hf: [4, 28, -9], sh: { yaw: 64 }, fn: [21, 0, 0], ff: [-14, 1, 18], ha: -4 }), { hit: [24, -38, 31, 11], sm: flat({ x0: 20, x1: 55, y: 30, ry: 3, th: 2, t0: 120 }) }]],
    over: P({ hip: [4, 28.4], lean: 12, curl: 3, yaw: -16, hyaw: 40, hn: [22, 35, 3], w: 112, wz: -20, hf: [7, 28, -8], sh: { yaw: 60 }, fn: [21, 0, 0], ff: [-14, 0.6, 12] }) }) },
  // bowed over it, then the rim heaved up under a jaw and the blade after
  rising: { keys: blow(P, { tell: DIP, star: 'heavy', dur: { held: 27 }, pre: P({ hip: [1, 24.6], lean: 24, curl: 9, yaw: 36, hyaw: 36, hn: [12, 22, 12], w: 60, hf: [18, 23, -1], sh: { tilt: 30, yaw: 52 }, fn: [16, 2.6, -12], ff: [-14, 1, 24] }), live: [[P({ hip: [4.6, 28.6], lean: 12, yaw: 12, hyaw: 42, hn: [27, 37, 10], w: 101, hf: [10, 30, -6], sh: { tilt: -4, yaw: 58 }, fn: [20, 0, 0], ff: [-13, 1, 18], ha: 0 }), { hit: [23, -48, 31, 13], sm: crest({ s1: 28 }) }], [P({ hip: [5, 33], lean: -5, curl: -5, yaw: 22, hyaw: 42, hn: [23, 50, 10], w: 146, hf: [8, 33, -6], sh: { tilt: -14, yaw: 58 }, fn: [20, 0, 0], ff: [-13, 1.4, 22], ha: 10 }), { hit: [21, -73, 28, 26], sm: crest({ s1: 28, th: 2 }) }]],
    over: P({ hip: [3.6, 33], lean: -6, curl: -3, yaw: 32, hn: [14, 52, 10], w: 168, hf: [11, 32, -5], sh: { tilt: -10 }, fn: [20, 0, 0], ff: [-13, 0.6, 14], ha: 8 }) }) },
  // too near for the blade: the edge of the pavise, short, off the elbow
  check: { keys: blow(P, { tell: ELBOW, star: 'heavy', dur: { coil: 3, held: 29, over: 5, found: 6, home: 9 }, live: [[P({ hip: [4.6, 29.6], lean: 15, curl: 3, yaw: 2, hyaw: 40, hn: [-3, 32, 13], w: 200, hf: [19, 34, -4], sh: { tilt: -8, yaw: 60, out: 3 }, fn: [15, 0, 0], ff: [-11, 1, 18], ha: -4 }), { hit: [3, -42, 22, 16] }]], over: P({ hip: [4, 29.6], lean: 12, yaw: 14, hn: [2, 33, 12], w: 188, hf: [18, 32, -3], fn: [15, 0, 0], ff: [-11, 0.6, 12] }) }) },
  // a blow caught on the march
  block: { keys: [[5, P({ ...CAUGHT, hip: [-3.6, 29.4], lean: -1, curl: 3, hf: [12, 34.6, -1], sh: { yaw: 46, out: 5, tilt: -9 }, ha: 4 }), {}], [7, P({ ...CAUGHT, hip: [-1.6, 30], lean: 5, sh: { yaw: 45, out: 5, tilt: -3 } }), {}], [5, P({ ...CAUGHT, hip: [-0.6, 30.8], hf: [18, 31, -3], sh: { yaw: 52, out: 4 }, hn: [9, 38, 4] }), {}]] },
  // two caught, and he gives them back
  gbreak: { keys: [[5, P({ ...CAUGHT, hip: [-3, 27.6], lean: 12, curl: 8, yaw: 28, hf: [10, 33, 3], sh: { yaw: 44, out: 5, tilt: 6, rise: -4 }, hn: [-10, 30, 13], w: -90 }), {}], [14, P({ ...DRAWN, hip: [-6, 26], curl: 10, hf: [8.4, 28.6, 4], sh: { tilt: 6, yaw: 44, out: 5, rise: -5 } }), {}], [18, DRAWN, { tell: ['heavy', 30], at: [14, 48] }], [12, P({ ...DRAWN, hip: [-7.6, 24.2], curl: 14, hf: [7.4, 27.6, 4], sh: { tilt: 6, yaw: 44, out: 5, rise: -5 } }), {}], [4, P({ hip: [6, 27.6], lean: 22, curl: 4, yaw: 0, hyaw: 40, hn: [-5, 30, 13], w: 214, hf: [29, 33, -5], sh: { tilt: 0, yaw: 40, out: 5 }, fn: [20, 0, 0], ff: [-15, 1, 22], ha: -6 }), { hit: [6, -46, 30, 37], ev: 'shake' }], [4, P({ hip: [7.4, 27], lean: 26, curl: 5, yaw: -4, hyaw: 40, hn: [-6, 29, 13], w: 212, hf: [31, 32.4, -5], sh: { tilt: 5, yaw: 40, out: 5 }, fn: [20, 0, 0], ff: [-15, 1.4, 26], ha: -8 }), { hit: [6, -44, 32, 37] }], [9, P({ hip: [6, 27.4], lean: 20, curl: 6, yaw: 12, hn: [0, 30, 12], w: 196, hf: [25, 30, -4], sh: { tilt: 4, yaw: 44 }, fn: [20, 0, 0], ff: [-15, 0.6, 16] }), {}], [9, P({ hip: [2, 29.6], lean: 12, curl: 5, yaw: 28, hn: [8, 35, 5], w: 172, hf: [21, 30, -3], fn: [14, 1.6, -8], ff: [-12, 0, 0] }), {}]] },
  // new: up over his helm with it, down on its foot in the flags, and all of him against the back of it
  plant: { keys: blow(P, { tell: ALOFT, star: 'heavy', at: [16, 84], dur: { in: 6, held: 27, over: 9, found: 8, home: 6 }, into: P({ hip: [-1, 31.4], lean: 0, yaw: 38, hn: [6, 46, 11], w: 180, hf: [15, 46, -2], sh: { tilt: -6, yaw: 56 } }), coil: { hip: [-3, 32], lean: -12, hf: [7, 63, -2] }, pre: P({ behind: 1, hip: [2, 31], lean: 6, yaw: 34, hyaw: 40, hn: [12, 50, 11], w: 176, hf: [19, 52, -2], sh: { tilt: 4, yaw: 54, out: 4 }, fn: [16, 4, -14], ff: [-11, 0, 0] }), live: [[P({ behind: 1, hip: [4, 23], lean: 28, curl: 9, yaw: 24, hyaw: 36, hn: [10, 29, 11], w: 170, hf: [27, 23, -2], sh: { tilt: 3, yaw: 42, out: 5, rise: -1.6 }, fn: [18, 0, 0], ff: [-15, 1, 26], ha: 4 }), { hit: [14, -26, 26, 26], ev: 'plant', pt: [31, 0] }, 5], [P({ hip: [7.4, 26], lean: 27, curl: 4, yaw: 4, hyaw: 40, hn: [-3, 28, 13], w: 206, hf: [33, 27, -4], sh: { tilt: 9, yaw: 38, out: 5 }, fn: [18, 0, 0], ff: [-17, 1.4, 28], ha: -6 }), { hit: [12, -44, 32, 36], ev: 'shove' }, 5]],
    over: P({ hip: [6, 26.6], lean: 22, curl: 7, yaw: 14, hn: [2, 29, 12], w: 196, hf: [27, 26, -3], sh: { tilt: 6, yaw: 46 }, fn: [18, 0, 0], ff: [-16, 0.6, 18] }) }) },
  // new: the wall. Its foot goes down on the flags and he goes down behind it
  guardin: { keys: [[4, P({ hip: [-2, 28], lean: 9, curl: 6, hn: [4, 35, 9], w: 152, hf: [17, 29, -2], sh: { yaw: 48 }, ff: [-11, 1.4, 14] }), {}], [4, P({ ...WALL, hip: [-4, 21.4], curl: 11 }), { ev: 'set', pt: [20, 0] }]] },
  guard: { loop: 1, keys: [0, 1, 2, 3].map((i) => [7, P({ ...WALL, hip: [-4, 22.4 - [0, 0.5, 0.8, 0.4][i]], curl: 9 + [0, 1.2, 1.8, 0.8][i], w: 148 + [0, 2, 3, 1][i] }), {}]) },
  guardhit: { keys: [[3, P({ ...WALL, hip: [-6.4, 22], lean: 8, hf: [13, 23.6, -1], sh: { yaw: 45, rise: -1.6, out: 5, tilt: -6 }, ha: 6 }), {}], [5, P({ ...WALL, hip: [-5, 22], lean: 12, hf: [14.4, 23.4, -1], sh: { yaw: 44, rise: -1.6, out: 5, tilt: -2 }, ha: 3 }), {}]] },
  guardout: { keys: [[4, P({ hip: [-3, 27], lean: 10, curl: 6, hn: [4, 34, 9], w: 152, hf: [17, 27, -2], sh: { yaw: 48 }, ff: [-12.4, 1.6, 16] }), {}], [4, P({ hip: [-1, 30.6], lean: 7, hn: [10, 37.6, 2], w: 156, hf: [18.6, 29.6, -3] }), {}]] },
  // struck: driven back a step, the pavise knocked wide and his knees gone
  hurt: { keys: [[4, P({ hip: [-6, 28.6], lean: -11, curl: -6, yaw: 26, hyaw: 30, hn: [-11, 40, 13], w: 238, hf: [18, 42, 2], sh: { tilt: -30, yaw: 40, out: 4 }, fn: [8, 2.4, -16], ff: [-13, 0, 0], ha: -12, eye: 1 }), {}], [5, P({ hip: [-6.6, 25.6], lean: 10, curl: 9, yaw: 30, hyaw: 32, hn: [2, 32, 12], w: 176, hf: [17, 30, 0], sh: { tilt: -12, yaw: 48 }, fn: [6, 0, 0], ff: [-14, 0, 0], ha: 12 }), {}], [4, P({ hip: [-2.6, 29], lean: 11, curl: 7, hn: [9, 36, 4], w: 162, hf: [18.4, 28, -2], fn: [8.4, 0, 0], ff: [-11, 0, 0], ha: 8 }), {}]] },
  // killed: back over his heels, down on his back with a knee up, and the pavise comes down across his shins
  death: { keys: [[4, P({ hip: [-6, 29], lean: -16, curl: -9, yaw: 30, hyaw: 30, hn: [-13, 41, 13], w: 240, hf: [18, 42, 2], sh: { tilt: -28, yaw: 40 }, fn: [9, 4, -22], ff: [-12, 0, 0], ha: -16, eye: 1 }), {}], [5, fl({ hip: [-10, 22], lean: -20, curl: -8, yaw: 34, hyaw: 30, hn: [-16, 40, 12], hf: [6, 36, -6], sh: { at: [17, -23, -3], tilt: -6, yaw: 50 }, fn: [9, 5, -30], ff: [-9, 0, 0], ha: -10, eye: 2, floorW: [-22, 26, 230, 9] }), {}], [5, fl({ hip: [-14, 10], lean: -28, curl: -2, yaw: 36, hyaw: 30, hn: [-26, 20, 12], hf: [-4, 26, -8], sh: { at: [17, -21, -3], tilt: -24, yaw: 52 }, fn: [10, 1, -30], ff: [2, 0, 0], ha: 2, eye: 3, floorW: [-34, 9, 262, 10] }), { ev: 'sit', pt: [-14, 0] }], [4, fl({ hip: [-15, 7], lean: -64, curl: -4, yaw: 38, hyaw: 30, hn: [-37, 9, 12], hf: [-22, 16, -10], sh: { at: [18, -16, -3], tilt: -48, yaw: 54 }, fn: [12, 1, -60], ff: [0, 0, 0], ha: -6, eye: 4, floorW: [-39, 6, 274, 12] }), {}],
    [4, fl({ hip: [-15.4, 6.2], lean: -87, curl: -3, yaw: 38, hyaw: 30, hn: [-38, 2.6, 13], hf: [-37, 3, -10], sh: { ...LAID, at: [-3, -13, 14] }, legs: BACK, fn: [13, 1, -76], ff: [8, 1, -70], ha: -4, eye: 4, floorW: [-46, 5, 277, 13] }), { ev: 'heap', pt: [-20, 0] }], [5, fl({ hip: [-15.4, 6.8], lean: -84, curl: -7, yaw: 38, hyaw: 30, hn: [-38, 3, 13], hf: [-37, 3, -10], sh: { ...LAID, at: [-3, -12, 14] }, legs: BACK, fn: [13, 1.4, -74], ff: [8, 1, -70], ha: 2, eye: 4, floorW: [-46, 5, 277, 13] }), {}], [28, fl({ hip: [-15.4, 6.2], lean: -87, curl: -4, yaw: 38, hyaw: 30, hn: [-38, 2.6, 13], hf: [-37, 3, -10], sh: { ...LAID, at: [-3, -11.4, 14] }, legs: BACK, fn: [13, 1, -76], ff: [8, 1, -70], ha: 1, eye: 4, floorW: [-46, 5, 277, 13] }), {}]] },
};
export const { cooked, ALL, clipOf, bakeKind } = maker(RIG, faces(CLIPS));
