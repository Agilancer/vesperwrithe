// The spearman of the red line: a broad kettle hat over a hood of mail, a brown moustache, his lord's surcoat to the knee with the
// V on its breast, a long ash spear with a pennon under its head.
import { step, guard, V3, PAL, M, GD, RED, STEEL, HIDE, GLOVE, MAIL, clamp, lum, HEADS, SKIRT, PENNON, fold, drawRings, FG, pin, haft, flatOf, board, VEE7, VGOLD, crest, flat, laid, faces } from './_guard.mjs';
const { add } = V3;
HEADS.redspear = { rise: 2, px: `
  ......BCDDCB.....
  .....BCDEDDCB....
  ....BCDEEDDDCB...
  ....ABBBBBBBBA...
  .BCDDEEEEDDDDDCB.
  AABBBBBBBBBBBBBBA
  ....TTTTTasmrrrr.
  ....tTtTtasmweL..
  ....TTTTTaslllLl.
  ....tTtTtas2344..
  ....TTTTTs23NM4..
  ....tTtTtTsmjm2..
  .....TTTTTTsmm...
  .....tTtTtTt.....
  ......TTTTT......` };
const LOOK = { id: 'redspear', skin: PAL.HERO.skin, hair: PAL.HERO.hair, hat: STEEL.slice(1), trim: [STEEL[3], STEEL[2]], brow: PAL.HERO.hair[1] };
export const LONG = 52;
// the flag of it when it is out of his hand: hanging under it as it falls (p.fall), and then a heap of cloth over it on the flags
const flagDown = (c, h, U, p) => { const s = 24, o = add(h, U, s), y = (a, k) => add([o[0] + a, o[1], o[2] + 1], [0, 1, 0], k); c.V.tube(p.fall ? [y(1, 1), y(0, 5), y(2, 9)] : [y(0, -1.2), y(4, -2.4), y(9, -0.4)], p.fall ? [3.6, 3.2, 2.2] : [1.6, 2.4, 1.2], (q) => RED[clamp(step(lum(q), [0.1, 0.5, 0.85]) + 1, 0, 5)], c.G('flag'), { flat0: true }); };
// p.gs: how far his fists have slid up the haft towards its head
const S0 = 38, spear = (c, h0, U, p) => { const W = flatOf(U, p.wr || 0), h = add(add(h0, U, -(p.gs || 0)), [0, 0, 1], -(p.behind || 0)); haft(c, h, U, -26, S0 + 1, 1.1, M.brown, { wrap: [[-4, 3, M.hide], [-26, -24, M.steel]] });
  haft(c, h, U, S0 - 3, S0 + 1.4, 1.5, M.gold); board(c, h, U, W, [[0, -1], [2, -2.2], [4.4, -3], [8, -2.3], [14, 0], [8, 2.3], [4.4, 3], [2, 2.2], [0, 1]].map(([a, b]) => [a + S0 + 0.6, b]), (a, b) => { const x = a - S0 - 0.6, y = Math.abs(b), e = (x < 4.4 ? 1 + x * 0.46 : 3 * (1 - (x - 4.4) / 9.6)) - y; return x > 11 || e < 0.9 ? STEEL[5] : y < 0.5 ? STEEL[2] : STEEL[b < 0 ? 4 : 3]; }, { lift: 0.5 }); if (p.wn === null) flagDown(c, h, U, p); };
const trunk = ({ u, s, as, v }) => { if (u < 1.8) return M.red(v, -1); if (u < 4) return as < 1.6 ? GD[u > 2.8 ? 5 : 3] : M.hide(v, u > 3 ? 1 : 0); const f = as > 3 && as < 3.9 && u < 10 ? -1 : 0; return M.red(v + 0.06, f); };
export const RIG = guard({ id: 'redspear', head: LOOK, neck: 0, weapon: spear, wlen: LONG, trunk, build: { torso: 17, shr: 8 },
  legs: { R: M.hose, boot: M.brown, kind: 'tall' }, arm: { kind: 'mail', hand: GLOVE, cuff: M.brown, cuff0: 0.42, cop: M.steel },
  cloth: [SKIRT('coat', { a0: -150, a1: 140, n: 10, kn: 6, u: 2.6, rf: 5.2, rs: 6.8, len: 17.5, flare: 0.5, paint: fold(M.red, { hem: [1.4, GD], pl: 2.2, off: 0.5 }) }), PENNON({ at: 35.4, len: 13, wide: 8, R: RED, taper: 1.3 })],
  over: (c) => { pin(c, 9.4, 180, VEE7, VGOLD); drawRings(c.V, c.gf, [[13.2, 5.8, 9.4, 0.2], [14.8, 5.6, 8.6, 0.2], [16.6, 4.6, 6, 0.2], [18.6, 3.6, 4.2, 0]], (q) => (q.back ? 0 : q.i < 0.4 ? STEEL[1] : MAIL(q.i * 3, q.v)), FG.collar, { bias: 5 }); },
  stand: { hip: [0, 33], lean: 3, curl: 2, yaw: 48, hyaw: 42, pn: [-1, 0.35, 0.3], hn: [1, 30.6, 12], w: 114, both: 13, fn: [8, 0, 0], ff: [-7, 0, 0] } });
export const P = RIG.P;
export const POSES = { IDLE: P(), ATTACK: P({ pn: [-0.6, 0.75, 0.45], hip: [-5, 30], lean: -3, curl: 2, yaw: 62, hn: [-15, 34, 12], w: 92, both: 17, gs: 8, fn: [11, 1.4, -10], ff: [-10, 0, 0], ha: 2 }) };

// ---------------------------------------------------------------------------------------------- what he does
import { blow, march, backOf, mx, dart, maker } from './_clips.mjs';
const T = POSES.ATTACK, LOWT = P({ hip: [-1, 29], lean: 19, curl: 8, yaw: 66, hyaw: 36, hn: [-3, 49, 13], w: 58, both: 14, pn: [-0.4, 0.9, 0.3], fn: [9.4, 0, 0], ff: [-14, 1.2, 20], ha: 8 });
const UPT = P({ hip: [-3, 23.4], lean: 34, curl: 12, yaw: 50, hyaw: 32, hn: [-1, 13, 13], w: 84, both: 14, fn: [13, 0, 0], ff: [-15, 1.4, 34], ha: 20 }), CHK = P({ hip: [-7, 28.4], lean: -13, curl: -4, yaw: 30, hyaw: 40, hn: [0, 27, 11], w: 157, both: 13, fn: [9, 0, -8], ff: [-16, 0, 0], ha: 8 });
const BUTT = P({ behind: 24, hip: [1, 33.6], lean: -5, curl: -4, yaw: 58, hyaw: 44, hn: [-7, 68, 12], w: 268, both: -13, gs: 10, pn: [-0.5, 0.6, 0.6], fn: [6, 1.2, -8], ff: [-6.4, 0, 0], ha: 6 });
export const BRACE = P({ hip: [-5, 24.4], lean: 6, curl: 5, yaw: 46, hyaw: 36, hn: [-5, 15.6, 11], w: 131, both: 15, gs: -3, fn: [13, 0, 0], ff: [-18, 0, 0], ha: 8 });
const st = [9.8, 0, 0], W8 = march(P, { adv: 4, dur: 4, h: 31.8, x0: 8, turn: 6, hipTurn: 5, lift: [4, 4.8, 2.4], each: (i, { b, late, s }) => ({ lean: 6, curl: 3, hn: [1.4 + s * 0.6, 29.4 + late * 0.8, 12], w: 113 + late * 1.8, ha: -b, hy: late * 0.4 }) }).frames.map((q) => [4, q.p, { go: 4 }]);
// dead: one leg straight out, the other knee up behind it, his toes in the air
const BACK = { n: [[2.4, 5, 8], [17, 3.8, 8], -74], f: [[-1.6, 13, -3], [10.6, 3.8, -5], -62] };
// his tabard lies down over his hip and his thigh
const OVERHIP = (h) => Array.from({ length: 8 }, (_, j) => Array.from({ length: 7 }, (_, i) => { const t = j / 7, u = i / 6; return [-16.5 + u * 16 + t * u * 1.6, -(h - u * 1.6) + t * (6.4 + u * 1.6) + Math.sin(i * 1.7 + j * 1.3) * 0.4, 6 + t * 9]; }));
export const CLIPS = {
  // his weight goes from foot to foot, and the point with it; once a turn he looks along the haft
  idle: { loop: 1, keys: [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 2 * Math.PI, d = (1 - Math.cos(a)) / 2, l = (1 - Math.cos(a - 0.9)) / 2; return [8, P({ hip: [d * 0.6, 31.8 - d * 0.9], curl: 3 + d * 1.4, hn: [1 + d * 0.4, 29.6 - l * 1.3, 12], w: 114 - l * 2.2, ha: d * 2, hyaw: 42 - (i === 3 || i === 4 ? 8 : 0) }), {}]; }) },
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  attack: { keys: blow(P, { tell: T, pre: P({ hip: [0, 30.4], lean: 8, yaw: 42, hn: [-3, 35, 12], w: 91, both: 14, gs: 5, fn: [17, 3, -12], ff: [-10, 0, 0] }), live: [[P({ hip: [6.4, 28.4], lean: 21, curl: 2, yaw: 4, hyaw: 42, hn: [25, 38.4, 8], w: 90, both: 6, fn: [22, 0, 0], ff: [-15, 1, 18], ha: -8 }), { hit: [34, -43, 45, 9], sm: dart(44) }], [P({ hip: [7.6, 27.8], lean: 24, curl: 3, yaw: 0, hyaw: 42, hn: [28, 37.6, 8], w: 90, both: 5, fn: [22, 0, 0], ff: [-15, 1.4, 24], ha: -10 }), { hit: [35, -42, 47, 9], sm: dart(26, 3.4) }]],
    over: P({ hip: [6, 28.2], lean: 18, curl: 4, yaw: 14, hn: [20, 34, 10], w: 86, both: 8, fn: [22, 0, 0], ff: [-15, 1, 16], ha: -4 }) }) },
  // overhand, down at the shins, and the point ripped level out of it
  reap: { keys: blow(P, { tell: LOWT, dur: { held: 19 }, pre: P({ hip: [1, 31], lean: 14, curl: 4, yaw: 40, hn: [4, 46, 12], w: 60, both: 11, fn: [17, 3, -12], ff: [-10, 0, 0] }), live: [[P({ hip: [5.4, 27], lean: 28, curl: 8, yaw: 16, hyaw: 40, hn: [21, 33, 10], w: 64, both: 8, fn: [21, 0, 0], ff: [-14, 1, 16], ha: -6 }), { hit: [31, -26, 41, 21], sm: dart(30, 3.4) }], [P({ hip: [6, 27.4], lean: 22, curl: 6, yaw: 8, hyaw: 40, hn: [25, 35, 9], w: 83, both: 7, fn: [21, 0, 0], ff: [-14, 1, 16], ha: -4 }), { hit: [32, -35, 46, 12] }]],
    over: P({ hip: [4.6, 28.6], lean: 14, curl: 5, yaw: 20, hn: [17, 36, 10], w: 98, both: 9, fn: [21, 0, 0], ff: [-14, 0.6, 12], ha: 0 }) }) },
  // up from his knee, the point whipped at the throat and on over it: for a man in the air
  rising: { keys: blow(P, { tell: UPT, dur: { held: 17 }, pre: P({ hip: [0, 25], lean: 18, curl: 6, yaw: 40, hn: [6, 22, 12], w: 88, both: 12, fn: [16, 2.6, -12], ff: [-13, 1, 26] }), live: [[P({ hip: [4, 28.6], lean: 10, yaw: 14, hn: [21, 32, 10], w: 104, both: 8, fn: [20, 0, 0], ff: [-13, 1, 18], ha: 0 }), { hit: [31, -48, 43, 13], sm: crest() }], [P({ hip: [4.6, 33], lean: -5, curl: -4, yaw: 22, hn: [22, 48, 10], w: 134, both: 7, fn: [20, 0, 0], ff: [-13, 1.4, 22], ha: 8 }), { hit: [27, -84, 36, 35], sm: crest({ th: 2 }) }]],
    over: P({ hip: [3.4, 33], lean: -6, curl: -3, yaw: 32, hn: [15, 48, 11], w: 146, both: 9, fn: [20, 0, 0], ff: [-13, 0.6, 14], ha: 8 }) }) },
  // too near for the point: the haft, upright, in the chest
  check: { keys: blow(P, { tell: CHK, dur: { coil: 3, held: 19, over: 5, found: 6, home: 9 }, live: [[P({ hip: [4.6, 30], lean: 13, curl: 2, yaw: 10, hyaw: 40, hn: [20, 29, 10], w: 166, both: 13, fn: [15, 0, 0], ff: [-11, 1, 18], ha: -6 }), { hit: [3, -42, 22, 16] }]], over: P({ hip: [4, 30], lean: 10, yaw: 16, hn: [18, 28, 10], w: 164, both: 13, fn: [15, 0, 0], ff: [-11, 0.6, 12] }) }), after: (a) => { const q = a.frames[1].p.cloth; for (const i of [2, 3]) if (q) a.frames[i].p = { ...a.frames[i].p, cloth: { ...a.frames[i].p.cloth, pennon: q.pennon } }; } },
  // sunk with the point cocked at him, then off his feet and the spear driven up through his fists
  hopthrust: { keys: [[6, P({ hip: [-1, 27], lean: 10, curl: 6, yaw: 48, hn: [-1, 24, 12], w: 126, both: 14, ff: [-10, 0, 0] }), {}], [21, P({ hip: [-9, 19], lean: 2, curl: 8, yaw: 56, hyaw: 30, hn: [-10, 20, 12], w: 146, both: 15, fn: [6, 0, 0], ff: [-14, 1.4, 34], ha: -16 }), { tell: ['glint', 20] }], [4, P({ hip: [1, 34], lean: 6, yaw: 40, hn: [4, 40, 12], w: 150, both: 12, air: 1, fn: [8, 5, 22], ff: [-6, 4, 44] }), { ev: 'hop' }], [4, P({ hip: [2, 34], lean: -2, curl: -4, yaw: 26, hn: [11, 52, 11], w: 156, both: 9, air: 1, fn: [9, 10, 10], ff: [-7, 6, 48], ha: -8 }), { hit: [18, -102, 17, 45] }], [6, P({ hip: [2, 34], lean: -2, curl: -3, yaw: 24, hn: [13, 52, 11], w: 152, both: 8, air: 1, fn: [9, 11, 6], ff: [-8, 7, 44], ha: -8 }), { hit: [19, -98, 20, 43] }], [5, P({ hip: [1, 34], lean: 6, yaw: 40, hn: [6, 36, 12], w: 116, both: 13, air: 1, fn: [8, 5, -4], ff: [-7, 5, 26] }), {}]] },
  // new: the haft goes up over his hat, butt first, held level; then it comes down and round, along the ground
  butt: { keys: blow(P, { tell: BUTT, at: [32, 58], dur: { held: 21 }, into: P({ hip: [-1, 31.6], lean: 0, yaw: 52, hn: [0, 45, 13], w: 190, both: 10, gs: 4 }), pre: P({ hip: [1, 29], lean: 10, curl: 4, yaw: 42, hn: [6, 44, 14], w: 278, both: -11, gs: 14, fn: [16, 3, -12], ff: [-10, 0, 0] }), live: [[P({ hip: [4.6, 26], lean: 24, curl: 9, yaw: 16, hyaw: 38, hn: [17, 21, 13], w: 251, both: -9, gs: 17, fn: [20, 0, 0], ff: [-14, 1, 18], ha: -6 }), { hit: [14, -21, 46, 19], sm: flat({ x0: -6, x1: 60, y: 9, ry: 7 }) }], [P({ hip: [5, 26.6], lean: 20, curl: 8, yaw: 2, hyaw: 40, hn: [17, 23, 9], w: 256, wz: 24, both: -9, gs: 17, fn: [20, 0, 0], ff: [-14, 1, 18], ha: -4 }), { hit: [14, -23, 42, 19] }]],
    over: P({ hip: [4, 28], lean: 14, curl: 6, yaw: 10, hn: [14, 27, 9], w: 238, wz: 30, both: -9, gs: 14, fn: [20, 0, 0], ff: [-14, 0.6, 12] }), home: [P({ hip: [1.4, 30.4], lean: 7, yaw: 34, hn: [7, 31, 11], w: 176, both: 11, gs: 5, fn: [15, 1.6, -8], ff: [-11, 0, 0] })] }) },
  // new: the butt under his heel and the point held where a man would run onto it
  guardin: { keys: [[3, P({ hip: [-2, 29], lean: 8, curl: 4, yaw: 46, hn: [-2, 24, 12], w: 122, both: 14, fn: [12, 1.6, -10], ff: [-12, 1, 10] }), {}], [4, P({ ...BRACE, hip: [-6, 23.2], w: 133 }), { ev: 'set', pt: [-19, 0] }]] },
  guard: { loop: 1, keys: [0, 1, 2, 3].map((i) => [7, P({ ...BRACE, hip: [-5, 24.4 - [0, 0.6, 0.9, 0.5][i]], curl: 5 + [0, 1, 1.6, 0.8][i], w: 131 - [0, 0.6, 1.2, 0.6][i] }), {}]) },
  guardhit: { keys: [[3, P({ ...BRACE, hip: [-7.4, 24], lean: -1, curl: 2, hn: [-7, 16, 11], w: 139, ha: 12 }), {}], [5, P({ ...BRACE, hip: [-6, 24], lean: 4, hn: [-6, 15.6, 11], w: 134, ha: 10 }), {}]] },
  guardout: { keys: [[4, P({ hip: [-3, 28], lean: 7, curl: 4, yaw: 46, hn: [-2, 22, 12], w: 124, both: 14, fn: [12.4, 0, 0], ff: [-13, 2, 14] }), {}], [4, P({ hip: [-1, 31], lean: 5, hn: [0, 27.6, 12], w: 118, fn: [10.4, 1, -6], ff: [-9, 0, 0] }), {}]] },
  // struck: bent back over the haft he catches himself on
  hurt: { keys: [[4, P({ hip: [-3.4, 30.6], lean: -16, curl: -9, yaw: 64, hyaw: 30, hn: [3, 38, 13], w: 168, both: 11, fn: [11, 3.4, -20], ff: [-9, 0, 0], ha: -16, eye: 1 }), {}], [5, P({ hip: [-4, 28.6], lean: -7, curl: -4, yaw: 58, hyaw: 34, hn: [2, 32, 13], w: 176, both: 12, fn: [10, 1, -6], ff: [-10.6, 0, 0], ha: -4 }), {}], [4, P({ hip: [-1.6, 30.6], lean: 9, curl: 6, hn: [1.4, 28, 12], w: 134, fn: [10, 0, 0], ff: [-9.6, 0, 0], ha: 9 }), {}]] },
  // killed: his legs go from under him; he sits, and goes over flat on his back, his spear across him
  death: { keys: [[4, P({ hip: [-4, 31], lean: -20, curl: -11, yaw: 64, hyaw: 30, hn: [2, 40, 13], w: 164, both: 11, fn: [11, 5, -26], ff: [-9, 0, 0], ha: -20, eye: 1 }), {}], [5, P({ hip: [-8, 22], lean: -10, curl: 4, yaw: 50, wn: null, hn: [6, 32, 13], hf: [14, 30, -8], handF: 'open', fn: [9, 3, -24], ff: [-3, 0, 0], ha: 6, eye: 2, fall: 1, floorW: [6, 34, 128, 9] }), {}], [5, P({ hip: [-11, 8.4], lean: -8, curl: 14, yaw: 44, wn: null, hn: [-2, 14, 13], hf: [8, 16, -8], handF: 'open', fn: [15, 1, -40], ff: [11, 1, -36], ha: 18, eye: 3, fall: 1, floorW: [4, 20, 108, 10] }), { ev: 'sit', pt: [-11, 0] }], [5, P({ hip: [-12, 7.4], lean: -36, curl: 6, yaw: 42, wn: null, hn: [-20, 12, 13], hf: [-2, 20, -10], handF: 'open', fn: [16, 1, -58], ff: [12, 1, -60], ha: 12, eye: 3, fall: 1, floorW: [2, 12, 95, -14] }), {}], [4, P({ hip: [-13, 6.8], lean: -68, curl: -4, yaw: 40, wn: null, hn: [-32, 9, 13], hf: [-22, 12, -11], handF: 'open', fn: [16, 1, -72], ff: [13, 1, -70], ha: -8, eye: 4, floorW: [2, 7.5, 88, -14] }), {}], [4, P({ hip: [-13.4, 6.2], lean: -87, curl: -3, yaw: 38, wn: null, hn: [-34, 2.6, 13], hf: [-38, 3, -10], handF: 'open', fn: [16, 1, -76], ff: [13, 1, -70], ha: -4, eye: 4, floorW: [2, 1.4, 90, -16], legs: BACK }), { ev: 'heap', pt: [-28, 0] }], [5, P({ hip: [-13.4, 6.8], lean: -84, curl: -7, yaw: 38, wn: null, hn: [-34, 3, 13], hf: [-38, 3, -10], handF: 'open', fn: [16, 1.6, -72], ff: [13, 1, -66], ha: 3, eye: 4, floorW: [2, 1.4, 90, -16], legs: BACK }), {}], [28, P({ hip: [-13.4, 6.2], lean: -87, curl: -4, yaw: 38, wn: null, hn: [-34, 2.6, 13], hf: [-38, 3, -10], handF: 'open', fn: [16, 1, -76], ff: [13, 1, -70], ha: 2, eye: 4, floorW: [2, 1.4, 90, -16], legs: BACK }), {}]], after: (a) => { for (const [i, h] of [[5, 14.4], [6, 13.8], [7, 13.4]]) a.frames[i].p = { ...a.frames[i].p, cloth: { ...a.frames[i].p.cloth, tails: OVERHIP(h) } }; } },
};
export const { cooked, ALL, clipOf, bakeKind } = maker(RIG, faces(CLIPS));
