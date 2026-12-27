// The Duellist Duke: gilt from his crown to his toes, a ruff like a plate for his head, a violet plume and half a violet cape; a rapier in
// one hand and a dagger in the other, and time for nobody.
import { guard, V3, PAL, M, GD, STEEL, HIDE, clamp, lerp, step, lum, mat, HEADS, PLUME, SKIRT, CAPE, fold, FG, haft, flatOf, board, strand, S, VOID, cuirass, gorget, plates, make, blow, march, backOf, dart, arc, crest, flat, ribbon, breath, guards, dead, drawRings } from '../soldiery/_harness.mjs'; import { wisp, pall } from '../soldiery/_wisp.mjs';
import { Img } from '../../../px.mjs';
const { add } = V3, PV = [PAL.PHOBOS.violet[0], PAL.PHOBOS.violet[1], PAL.PHOBOS.violet[2], PAL.PHOBOS.violet[3], PAL.PHOBOS.violet[4], PAL.PHOBOS.violet[5]], VL = mat(PV, 3, [0.16, 0.66, 0.96]), GOLD = [GD[0], GD[1], GD[2], GD[3], GD[4], GD[5]], MG = mat(GOLD, 3, [0.16, 0.62, 0.93]), LIN = [...PAL.ARMS.linen, PAL.PHOBOS.plate[6]], T = [PV[1], PV[2], PV[4]];
HEADS.duellistduke = { rise: 5, px: `
  ....E.....E.....D....
  ....ED.B.DED.B.DC....
  ....EDBBBDEDBBBDC....
  ....EDAAADEDAAADC....
  ....EED#ADEDA#DDC....
  ....EEEDDDEDDDDCC....
  ....DEJEDDEJDDJCC....
  .....qqqqqqqqqqq.....
  ....BCDDDEEEEEDDD....
  ...ABCDDDDEEEEEDD....
  ...ABCCDDDDEEEDDDD...
  ...ABCCTTT########...
  ...ABCCCDDTTT####T...
  ...ABCCCCDDDDDDDEDD..
  ....ABCCCCDB#B#BEDD..
  ....ABBCCCDDB#B#ED...
  .....AABCCCDDDDDD....
  .......AABBCCCC......
  .......qqqqqqqq......` };
HEADS.dukebare = { rise: 0, px: `
  ......CDDDDDDD......
  ....BCDDDEEEEDDD.....
  ...ABCDDDDEEEEEDD....
  ...ABCCDDDDEEEDDDD...
  ...ABCCTTT########...
  ...ABCCCDDTTT####T...
  ...ABCCCCDDDDDDDEDD..
  ....ABCCCCDB#B#BEDD..
  ....ABBCCCDDB#B#ED...
  .....AABCCCDDDDDD....
  .......AABBCCCC......
  .......qqqqqqqq......` };
const LOOK = { id: 'duellistduke', skin: PAL.HERO.skin, hat: [GD[1], GD[2], GD[3], GD[4], GD[5]], trim: [GD[1], GD[1]], jewel: [PV[5], PV[3]], ink: { '#': VOID, q: GD[0] } };
const LR = 40, SI = PAL.ARMS.silver;
export const rapier = (c, h, U, p) => { const W = flatOf(U, p.wr || 0), G = (q) => M.gold(lum(q) + 0.1); board(c, h, U, W, [[4, -1.1], [LR - 9, -0.8], [LR, -0.45], [LR, 0.45], [LR - 9, 0.8], [4, 1.1]], (a, b) => (b < 0 ? STEEL[5] : STEEL[3]), { edge: 0.2 });
  haft(c, h, U, -4, 2.4, 1, M.hide); c.V.tube([add(h, U, 2), add(h, U, 4.6)], p.lying ? [2, 1.6] : [3.6, 2.4], (q) => (q.q < 0.2 ? GD[1] : G(q)), FG.prop, { flat0: true, flat1: true }); const q = add(h, U, 2.4), J = p.lying ? 1.6 : 5.2, B = [0, 0, -4]; if (p.hilt) { c.V.tube([add(add(q, W, -J - 1), B), add(add(q, W, J + 1), B)], [1.7, 1.7], () => PV[0], FG.prop); c.V.tube([add(add(h, U, 2.4), B), add(add(h, U, 4.8), B)], [4, 3], () => PV[0], FG.prop); } c.V.tube([add(q, W, -J), add(q, W, J)], [0.9, 0.9], G, FG.prop); if (!p.lying) c.V.tube([add(q, W, 3.6), add(add(h, W, 3.8), U, -1), add(add(h, W, 1), U, -4)], [0.8, 0.8, 0.8], G, FG.prop); c.V.ball(add(h, U, -4.8), 1.6, G, FG.prop); };
export const dagger = (c, h, U) => { const W = flatOf(U, 0), G = (q) => M.gold(lum(q) + 0.1), g = FG.propF; board(c, h, U, W, [[3, -1.3], [11, -1], [15.5, 0], [11, 1], [3, 1.3]], (a, b) => (b < 0 ? STEEL[5] : STEEL[3]), { g, edge: 0.2 }); haft(c, h, U, -3.2, 2.2, 1, M.hide, { g }); const q = add(h, U, 2.4); c.V.tube([add(add(q, W, -4.2), U, 1.6), q, add(add(q, W, 4.2), U, 1.6)], [0.9, 1.1, 0.9], G, g); c.V.ball(add(h, U, -3.8), 1.4, G, g); };
const far = (c, A) => { const p = c.p; if (p.wf === undefined || p.wf === null) return; const w = p.wf * Math.PI / 180; dagger(c, A.hand, [Math.sin(w), Math.cos(w), 0]); };
// his crown when it is not on him: [x, up, how far it has turned over, how deep it lies]. It goes end over end: on its foot, its mouth to you, on its points
const UP = ['5.....5.....4', '54.2.454.2.43', '5422245422243', '5411145411143', '5540145410443', '5554445444433', '45p5445p44p33', '.35554444432.', '..223333222..'], TONE = { 0: PV[0], 1: GD[1], 2: GD[2], 3: GD[3], 4: GD[4], 5: GD[5], p: PV[4] };
const crownPic = (k) => { if (k % 2 === 0) { const im = new Img(13, 9); UP.forEach((r, y) => [...r].forEach((t, x) => TONE[t] && im.px(x, k === 2 ? 8 - y : y, TONE[t]))); return im; }
  const im = new Img(15, 15); for (let y = 0; y < 15; y++) for (let x = 0; x < 15; x++) { const X = x - 7, Y = y - 7, r = Math.hypot(X, Y), b = ((Math.atan2(Y, X) / (2 * Math.PI)) * 6 + (k === 3 ? 0.5 : 0) + 12.25) % 1, l = (X - Y) / (r * 1.42 || 1); if (r > 5 + 2.4 * Math.abs(1 - 2 * b)) continue; im.px(x, y, r < 3.4 ? PV[0] : r < 4.1 ? GD[l < -0.2 ? 3 : 1] : r < 4.6 && Math.abs(b - 0.5) < 0.12 ? PV[4] : GD[l > 0.4 ? 5 : l > -0.3 ? 4 : l > -0.8 ? 3 : 2]); } return im; };
const CROWN = (c) => { const q = c.p.crown; if (!q) return; const [x, h, a, z = 14] = q, k = ((Math.round(a / 90) % 4) + 4) % 4, im = crownPic(k); c.V.sprite(im, Math.round(x - im.w / 2), Math.round(-h - (k % 2 ? 10 : 8)), z, FG.small ?? FG.head); };
// the ruff: two rows of set pleats, lit above and blue below
const RUFF = (c) => drawRings(c.V, c.gf, [[15.6, 4.6, 5.8, 0.8], [16.6, 7.4, 8.6, 1], [18.4, 8, 9.4, 1.2], [20.2, 7.2, 8.4, 1.2], [20.6, 4.4, 5, 1]], (q) => { const e = ((q.a + 360) / 17) % 1, i = q.i < 1 ? 2 : q.i < 2 ? 4 : 5; return LIN[clamp(i - (e < 0.34 ? 2 : 0) + (q.v > 0.8 && e > 0.5 ? 1 : 0), 0, LIN.length - 1)]; }, FG.collar, { bias: 8 });
const FEATHER = PLUME({ id: 'plume', root: [5.6, 1.6], a0: -34, curl: -120, len: 27, ramp: PV, stiff: 0.6, w: [1.4, 2.7, 2.6, 2, 0.7] }); FEATHER.when = () => true;
const PALL = pall(VL, [1.8, GD[4], GD[2]]);
export const RIG = guard({ id: 'duellistduke', head: LOOK, bare: { ...LOOK, id: 'dukebare' }, after: (c) => { CROWN(c); PALL(c); }, neck: 2.8, headU: 1.6, neckS: MG, weapon: rapier, shield: far, wlen: LR, trunk: cuirass(MG, T, { mark: (s, u) => (Math.abs(s) < 1.6 && u > 11.4 && u < 14 ? PV[4] : u > 2.4 && u < 5 ? (Math.abs(s) < 1.7 ? GD[4] : PAL.HERO.leather[u > 4 ? 2 : 1]) : 0) }), build: { shr: 7.6, cw: 0.94, cd: 0.98, ww: 0.8, leg: 0.96, foot: 0.96, torso: 16.8 },
  ...plates(GOLD, [GD[0], GD[1], GD[1], GD[1], GD[2], GD[2]], PAL.PHOBOS.black, { trimLegs: true, pauld: { n: 2, r: 6, len: 2.8, up: -0.8, out: 1.2 }, legG: 0.84, armG: 0.84, tassets: false }), gripF: 1,
  cloth: [CAPE('cape', { a0: 92, a1: 244, len: 37, flare: 4, behind: 8, paint: fold(VL, { both: 1, dv: -0.1, pl: 1.8, hem: [1.6, GOLD] }) }), FEATHER,
    SKIRT('skirt', { a0: -150, a1: 150, n: 11, kn: 5, u: 2.8, rf: 5.4, rs: 6.8, len: 11.5, flare: 0.9, paint: fold(VL, { pl: 1.8, dv: 0.1, hem: [1.4, GOLD] }) })],
  over: (c) => RUFF(c),
  stand: { hip: [-1, 29], lean: -1, curl: 1, yaw: 56, hyaw: 40, hn: [16, 36, 14], w: 94, wf: 76, hf: [9, 30, -4], pn: [-1, 0.35, 0.3], fn: [14, 0, -8], ff: [-13, 0, 14] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
// what a thrust leaves: a sliver over the steel, a px at its point and nothing behind
const pierce = (len, th) => (rig, fr, i) => { const p = fr[i].p, g = rig.solve(p), H = g.armN.hand, U = g.U, N = [-U[1], U[0]], a = [], b = [], n = 20; for (let j = 0; j <= n; j++) { const t = j / n, s = LR + 3 - len * (1 - t), w = Math.max(0.5, th * Math.min(1, t * 1.6) * Math.min(1, (1 - t) * 2.6)) / 2, c = [H[0] + U[0] * s, H[1] + U[1] * s]; a.push([c[0] - N[0] * w, c[1] - N[1] * w]); b.push([c[0] + N[0] * w, c[1] + N[1] * w]); } return [{ a, b, R: [STEEL[4], STEEL[5], PAL.PHOBOS.plate[6]], pow: 0.6 }]; };
const EDGE = { at: [39, 0], th: 1.5 };
const OVER = { z: 19, pl: 9, dx: 4, side: 1, top: [[-27, 5], [-17, 8], [-5, 10.4], [7, 10.8]], low: [[-27, 1], [-6, 3], [7, 5]] };   // his half a cape, over him
const BACKF = { hf: [-12, 40, -12], wf: 262 };   // the dagger hand flung out behind him, for the length of a lunge
const DRAWN = P({ hip: [-5, 29.6], lean: -5, curl: -1, yaw: 62, hyaw: 44, hn: [-11, 36, 22], w: 92, hilt: 1, hf: [17, 30, -4], wf: 80, fn: [12, 2, -14], ff: [-10, 0, 0], ha: 1 });
const HIGH = P({ pn: [-0.6, 0.75, 0.45], hip: [-3.4, 31.4], lean: -4, curl: -2, yaw: 58, hyaw: 44, hn: [-17, 67, 14], w: 212, hf: [16, 34, -4], wf: 78, fn: [11, 2, -14], ff: [-8.6, 0, 0], ha: 1 });
const LOW = P({ hip: [-3, 25.4], lean: 20, curl: 6, yaw: 52, hyaw: 40, hn: [-3, 22, 14], w: 14, wr: 180, hf: [15, 30, -4], wf: 84, fn: [11, 1.6, -10], ff: [-11, 0, 0], ha: -8 });
// new. The point of the rapier up through his own crown: it goes up, and he has been and come back before it is down. T0: it leaves his head at 66 px
const up = (t) => 66 + 3.2 * t - 0.0555 * t * t;   // how high it is t ticks after
const AIM = (o = {}) => P({ hip: [-7, 27.6], lean: -9, curl: -1, yaw: 66, hyaw: 46, hn: [-12, 36, 22], w: 92, hilt: 1, hf: [18, 29, -4], wf: 100, fn: [14, 3, -18], ff: [-12, 0, 0], ha: 2, bare: 1, ...o });
const LONG = (o = {}) => P({ hip: [13, 20.4], lean: 22, curl: 0, yaw: -14, hyaw: 42, hn: [37, 38, 7], w: 91, ...BACKF, fn: [31, 0, 0], ff: [-22, 1.4, 26], ha: -12, bare: 1, ...o });
// new. The salute: one leg put out before him, his crowned head bent, his dagger hand behind his back, and the rapier straight up before his face
const BOW = { pn: [-0.7, -0.6, 0.4], hip: [-9, 25.4], lean: 24, curl: 9, yaw: 40, hyaw: 38, hn: [27, 34, 12], w: 176, hf: [-9, 26, -10], wf: 268, fn: [15, 0, 0], ff: [-12, 0, 0], ha: 12 };
export const POSES = { IDLE: P(), AIM: AIM({ crown: [2, 100, 30] }), LONG: LONG(), BOW: P(BOW) };
const W8 = march(P, { adv: 5, dur: 5, h: 29.6, x0: 12, turn: 5, hipTurn: 5, lift: [4.8, 5.6, 2.8], each: (i, { b, late, s }) => ({ lean: 2, curl: 2, hn: [15 - s * 0.8, 35.6 + late * 0.9, 14], w: 96 + late * 2, hf: [8 + s * 1.6, 29.6 + late * 0.8, -3], wf: 68 - s * 4, ha: -b, hy: late * 0.5 }) }).frames.map((q) => [5, q.p, { go: 5 }]);
export const CLIPS = {
  idle: breath((d, l, i) => P({ hip: [-1 - d * 0.6, 29 - d * 1.4], curl: 1 + d * 1.2, hn: [16 + l * 0.6, 36.4 - l * 1.6, 14], hf: [9, 30.4 - l * 1.2, -4], w: 94 - l * 4, wf: 76 - l * 4, ha: d * 2 - 2 })),
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  jump: { keys: [[6, P({ hip: [-1, 24], lean: 14, curl: 8, hn: [15, 28, 12], w: 104, fn: [9, 0, 0], ff: [-10, 0, 14], ha: 4 }), {}], [8, P({ air: true, hip: [0, 34], lean: 3, curl: 0, hn: [16, 42, 11], w: 70, hf: [-6, 42, -8], wf: 230, fn: [10, 9, 8], ff: [-8, 4, 46], ha: -4 }), {}], [8, P({ air: true, hip: [0, 34], lean: -3, curl: 3, hn: [15, 46, 11], w: 110, hf: [-4, 46, -8], wf: 210, fn: [10, 4, -10], ff: [-7, 7, 20], ha: 6 }), {}]] },
  land: { keys: [[4, P({ hip: [0, 24], lean: 16, curl: 8, hn: [16, 27, 12], w: 84, hf: [2, 26, -6], fn: [10, 0, 0], ff: [-10, 0, 10], ha: 10 }), {}], [6, P({ hip: [0, 29.4], lean: 7, hn: [16, 36, 11], w: 90 }), {}]] },
  // the long lunge: drawn back to the ear, the point on you all the while; and all of him behind it
  impale: { keys: blow(P, { tell: DRAWN, dur: { held: 19, in: 4, coil: 4 }, pre: P({ hip: [2, 29], lean: 6, yaw: 40, hyaw: 44, hn: [4, 42, 12], w: 91, hf: [2, 40, -8], wf: 150, fn: [18, 3, -14], ff: [-12, 0, 0] }), live: [[P({ hip: [9, 25.4], lean: 16, yaw: -8, hyaw: 42, hn: [33, 38.6, 8], w: 90, ...BACKF, fn: [25, 0, 0], ff: [-17, 1, 20], ha: -8 }), { hit: [30, -43, 42, 8], sm: pierce(26, 3.6) }], [P({ hip: [10, 24.8], lean: 18, yaw: -12, hyaw: 42, hn: [35, 38, 8], w: 90, ...BACKF, fn: [25, 0, 0], ff: [-17, 1.4, 24], ha: -10 }), { hit: [30, -42, 44, 8], sm: pierce(16, 3) }]],
    over: P({ hip: [8, 26], lean: 13, curl: 2, yaw: 8, hn: [27, 34, 10], w: 96, hf: [-8, 36, -10], wf: 220, fn: [25, 0, 0], ff: [-17, 1, 18], ha: -4 }), home: [P({ hip: [3, 30.4], lean: 6, hn: [20, 38, 10], w: 94, hf: [2, 34, -6], wf: 130, fn: [16, 1.6, -8], ff: [-12, 0, 0] })] }) },
  // a wrist cut, from over the crown
  attack: { keys: blow(P, { tell: HIGH, dur: { held: 16, in: 4, coil: 4 }, pre: P({ hip: [1, 32], lean: 3, yaw: 42, hyaw: 44, hn: [9, 58, 12], w: 168, hf: [8, 36, -6], wf: 100, fn: [16, 4, -14], ff: [-10, 0, 0] }), live: [[P({ hip: [5.6, 30], lean: 13, curl: 1, yaw: 2, hyaw: 42, hn: [28, 46, 9], w: 112, ...BACKF, fn: [20, 0, 0], ff: [-13, 1, 18], ha: -6 }), { hit: { s0: 8, from: 0.55 }, sm: wisp(EDGE) }], [P({ hip: [6.4, 28.4], lean: 18, curl: 3, yaw: -4, hyaw: 40, hn: [29, 34, 9], w: 80, ...BACKF, fn: [20, 0, 0], ff: [-14, 1.4, 22], ha: -8 }), { hit: { s0: 8, from: 0.4 }, sm: wisp({ ...EDGE, from: 0.05 }) }]],
    over: P({ hip: [6, 28], lean: 18, curl: 5, yaw: 4, hn: [25, 28, 10], w: 68, hf: [-6, 36, -10], wf: 230, fn: [20, 0, 0], ff: [-14, 1, 18], ha: -4 }) }) },
  rising: { keys: blow(P, { tell: LOW, dur: { held: 15, in: 4, coil: 4 }, pre: P({ hip: [0, 27], lean: 18, curl: 5, yaw: 40, hyaw: 40, hn: [9, 22, 14], w: 34, wr: 180, hf: [8, 32, -6], wf: 90, fn: [16, 3, -12], ff: [-12, 1, 22] }), live: [[P({ hip: [5, 29.6], lean: 10, yaw: 6, hyaw: 42, hn: [28, 36, 10], w: 100, wr: 180, ...BACKF, fn: [19, 0, 0], ff: [-12, 1, 18] }), { hit: { s0: 8, from: 0.5 }, sm: wisp(EDGE) }], [P({ hip: [5.4, 33.6], lean: -5, curl: -4, yaw: 16, hyaw: 42, hn: [23, 55, 10], w: 146, wr: 180, ...BACKF, fn: [19, 0, 0], ff: [-12, 1.4, 22], ha: 10 }), { hit: { s0: 6, from: 0.3 }, sm: wisp({ ...EDGE, from: 0.1 }) }]],
    over: P({ hip: [4, 33.4], lean: -7, curl: -4, yaw: 32, hn: [13, 57, 11], w: 172, wr: 180, hf: [-6, 40, -10], wf: 230, fn: [19, 0, 0], ff: [-12, 0.6, 14], ha: 10 }) }) },
  // too near for that: the dagger, short
  check: { keys: blow(P, { tell: P({ hip: [-3, 30.4], lean: -2, yaw: 12, hyaw: 42, hn: [18, 50, 9], w: 196, hf: [-9, 36, -8], wf: 88, fn: [9, 0, 0], ff: [-9, 0, 0] }), dur: { coil: 3, held: 18, over: 5, found: 6, home: 9 }, at: [6, 40], live: [[P({ hip: [4.6, 30], lean: 14, curl: 2, yaw: 74, hyaw: 40, hn: [2, 52, 13], w: 214, hf: [26, 37, 0], wf: 88, fn: [15, 0, 0], ff: [-12, 1, 20], ha: -6 }), { hit: [4, -46, 38, 18], sm: ribbon([[8, 33], [18, 34], [29, 35]], 4) }]], over: P({ hip: [4, 30.4], lean: 10, yaw: 60, hn: [6, 48, 12], w: 196, hf: [20, 35, -1], wf: 80, fn: [15, 0, 0], ff: [-12, 0.6, 12] }) }) },
  // yours turned on the forte; and his is on its way
  parry: { keys: [[2, P({ hip: [-1, 32], lean: -1, yaw: 44, hn: [16, 40, 11], w: 124, hf: [9, 36, -4], wf: 100 }), {}], [10, P({ hip: [-3.4, 31], lean: -5, curl: -1, yaw: 48, hyaw: 42, hn: [17, 37, 12], w: 158, hf: [15, 47, -2], wf: 118, fn: [9, 0, 0], ff: [-10, 0, 0], ha: 3 }), { tell: ['glint', 13] }], [3, P({ hip: [-2, 30.6], lean: 2, yaw: 46, hyaw: 44, hn: [9, 41, 12], w: 96, hf: [8, 40, -6], wf: 130, fn: [12, 2, -10], ff: [-10, 0, 0] }), {}]] },
  riposte: { keys: [[3, P({ hip: [7, 28], lean: 12, yaw: 0, hyaw: 42, hn: [28, 41, 9], w: 91, ...BACKF, fn: [21, 1, -6], ff: [-14, 0, 8], ha: -6 }), {}], [3, P({ hip: [8.6, 26.6], lean: 16, yaw: -10, hyaw: 42, hn: [34, 40.6, 8], w: 90, ...BACKF, fn: [23, 0, 0], ff: [-15, 1, 20], ha: -8 }), { hit: [29, -45, 43, 8], sm: pierce(26, 3.6) }], [6, P({ hip: [8.6, 26.8], lean: 15, yaw: -8, hyaw: 42, hn: [33, 40, 8], w: 91, ...BACKF, fn: [23, 0, 0], ff: [-15, 0.6, 16], ha: -7 }), {}], [6, P({ hip: [3, 31], lean: 6, hn: [20, 39, 10], w: 96, hf: [0, 35, -6], wf: 140, fn: [15, 1.4, -8], ff: [-11, 0, 0] }), {}]] },
  crown: { keys: [[6, P({ hip: [-1, 33], lean: -1, yaw: 46, hn: [13, 47, 11], w: 178, hf: [9, 33, -3], ha: -2 }), {}], [6, P({ hip: [-2.4, 32], lean: -3, curl: 0, yaw: 42, hyaw: 40, hn: [22, 44, 11], w: 216, hf: [10, 34, -3], wf: 66, fn: [9, 0, 0], ff: [-8, 0, 0], ha: 8, bare: 1, crown: [1, 65, -4] }), {}],
    [3, P({ hip: [-1, 33.4], lean: -2, yaw: 40, hyaw: 40, hn: [20, 56, 11], w: 200, hf: [10, 34, -3], wf: 66, fn: [9, 0, 0], ff: [-8, 0, 0], ha: 12, bare: 1, crown: [4, up(3), 24] }), { ev: 'toss', pt: [4, 70] }], [4, P({ hip: [-4, 31], lean: -5, yaw: 54, hyaw: 44, hn: [6, 53, 12], w: 140, hf: [15, 38, -4], wf: 104, fn: [11, 3, -16], ff: [-10, 0, 0], ha: 8, bare: 1, crown: [4, up(5), 50] }), {}],
    [5, AIM({ crown: [4, up(10), 96] }), { tell: ['heavy', 21] }], [5, AIM({ hn: [-12.4, 35.8, 22], crown: [4, up(15), 146] }), {}], [5, AIM({ hip: [-7.4, 27.2], crown: [4, up(20), 196] }), {}], [3, AIM({ hip: [-7.4, 27], hn: [-13, 35.6, 22], crown: [4, up(24), 236] }), {}],
    [3, P({ hip: [4, 27], lean: 8, yaw: 36, hyaw: 44, hn: [8, 41, 12], w: 91, hf: [0, 42, -8], wf: 170, fn: [23, 4, -16], ff: [-15, 0, 0], bare: 1, crown: [4, up(27), 266] }), {}],
    [3, LONG({ crown: [-10, up(30), 296] }), { go: 14, hit: [12, -44, 62, 9], sm: pierce(30, 4), ev: 'home' }], [5, LONG({ hip: [14, 20], hn: [38, 37.6, 7], crown: [-10, up(34), 336] }), { hit: [13, -43, 63, 9], sm: pierce(16, 3) }], [7, LONG({ hip: [13, 20.6], crown: [-10, up(40), 382], ha: 0 }), {}],
    [6, P({ hip: [4, 28], lean: 8, yaw: 20, hyaw: 40, hn: [24, 36, 10], w: 96, hf: [-2, 38, -8], wf: 190, fn: [20, 2, -10], ff: [-14, 0, 0], bare: 1, ha: 6, crown: [-4, up(46), 404] }), { go: -7 }], [4, P({ hip: [0, 32], lean: 0, yaw: 38, hyaw: 40, hn: [18, 39, 10], w: 96, hf: [6, 35, -5], wf: 110, bare: 1, ha: 12, fn: [10, 0, 0], ff: [-7, 0, 0], crown: [2, up(53), 386] }), { go: -7 }],
    [4, P({ hip: [0, 31.4], lean: 1, curl: 2, hn: [17, 38, 10], w: 90, bare: 1, ha: 4, crown: [2.6, 63, 14] }), { ev: 'crowned', pt: [2, 64] }], [12, P({ hip: [0, 32.6], lean: -1, hn: [17, 40, 10], w: 94, ha: -2 }), {}], [6, P({ hip: [0, 33], lean: 0, hn: [15, 42, 11], w: 150, hf: [9, 58, 2], wf: 190 }), {}]] },
  // and what is swung at him meets the flat of it
  ...guards(P, BOW, { at: [15, 0], into: P({ hip: [-3, 30], lean: 10, curl: 4, yaw: 40, hn: [23, 40, 12], w: 150, hf: [4, 30, -8], wf: 170, fn: [14, 1, -6], ff: [-11, 0, 0], ha: 4 }), hit: { hip: [-12, 23.6], lean: 26, curl: 13, hn: [21, 32, 12], w: 188, ha: 16 }, hit2: { hip: [-10.4, 24.6], lean: 25, curl: 11, hn: [24.6, 33, 12], w: 181, ha: 14 } }),
  hurt: { keys: [[4, P({ hip: [-4, 31.6], lean: -18, curl: -9, yaw: 62, hyaw: 32, hn: [7, 50, 13], w: 146, hf: [14, 46, -8], wf: 150, fn: [9, 5, -24], ff: [-9, 0, 0], ha: -18 }), {}], [5, P({ hip: [-5, 29.6], lean: -7, curl: 0, yaw: 54, hyaw: 34, hn: [9, 38, 13], w: 118, hf: [12, 38, -8], wf: 110, fn: [7, 0, 0], ff: [-12, 0, 0], ha: -4 }), {}], [4, P({ hip: [-2, 31], lean: 8, curl: 6, hn: [13, 34, 12], w: 96, fn: [8, 0, 0], ff: [-9.6, 0, 0], ha: 8 }), {}]] },
  // killed: down on his knee on the point of it; a last salute; and it is then that the crown comes off
  death: { keys: [[5, P({ hip: [-4, 31], lean: -19, curl: -10, yaw: 60, hyaw: 32, hn: [6, 52, 13], w: 150, hf: [15, 45, -8], wf: 140, fn: [10, 5, -24], ff: [-8, 0, 0], ha: -20 }), {}], [8, P({ hip: [-4, 16], lean: 18, curl: 14, yaw: 40, hyaw: 34, hn: [17, 35, 11], w: 6, hf: [11, 21, -3], wf: null, handF: 'open', fn: [8, 0, 0], ff: [-18, 1, 62], ha: 22 }), { ev: 'knee', pt: [0, 0] }], [14, P({ hip: [-4, 16.6], lean: 2, curl: 2, yaw: 40, hyaw: 38, hn: [13, 34, 11], w: 177, hf: [9, 20, -3], wf: null, handF: 'open', fn: [8, 0, 0], ff: [-18, 1, 62], ha: 2 }), {}],
    [5, P(dead({ hip: [-4, 13], lean: 42, curl: 14, yaw: 44, hyaw: 36, hn: [24, 18, 12], hf: [18, 15, -4], wf: null, fn: [-16, 1, 66], ff: [-20, 1, 66], ha: 26, bare: 1, crown: [34, 34, 62], floorW: [22, 12, 78, 10] })), {}], [4, P(dead({ hip: [-6, 7], lean: 82, curl: 4, yaw: 62, hyaw: 48, hn: [28, 4, 14], hf: [22, 5, -5], wf: null, legs: { n: [[-8, 4.8, 5], [-21, 3.6, 6], 160], f: [[-21, 4.4, -7], [-35, 3.2, -9], 172] }, fn: [0, 0, 0], ff: [0, 0, 0], ha: 8, bare: 1, crown: [46, 14, 150], floorW: [26, 4, 90, 12] })), { ev: 'heap', pt: [14, 0] }],
    [6, P(dead({ hip: [-6, 6.4], lean: 87, curl: 2, yaw: 64, hyaw: 50, hn: [28, 3, 14], hf: [22, 4, -5], wf: null, legs: { n: [[-8, 4.6, 5], [-21, 3.4, 6], 160], f: [[-21, 4.4, -7], [-35, 3.2, -9], 172] }, fn: [0, 0, 0], ff: [0, 0, 0], ha: 6, pall: OVER, bare: 1, crown: [54, 6.4, 90], floorW: [26, 3.6, 90, 12] })), {}], [30, P(dead({ hip: [-6, 6.4], lean: 87, curl: 2, yaw: 64, hyaw: 50, hn: [28, 3, 14], hf: [22, 4, -5], wf: null, legs: { n: [[-8, 4.6, 5], [-21, 3.4, 6], 160], f: [[-21, 4.4, -7], [-35, 3.2, -9], 172] }, fn: [0, 0, 0], ff: [0, 0, 0], ha: 6, pall: OVER, bare: 1, crown: [58, 1.4, 0], floorW: [26, 3.6, 90, 12] })), {}]] },
};
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS);
