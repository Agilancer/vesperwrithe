// The Iron Ward's standard-bearer: dark plate, a sharp close helm with a gilt spike, great round shoulders rimmed in gold, his general's
// ochre on his back and before him; and the standard itself, a lance with a gold pennon on it, and the gatehouse on that.
import { guard, V3, PAL, M, GD, STEEL, HIDE, clamp, lerp, step, lum, mat, HEADS, PLUME, SKIRT, CAPE, fold, FG, haft, flatOf, board, strand, S, DARK, VOID, cuirass, FAULD, gorget, TAB, RAG, plates, make, blow, march, backOf, dart, arc, crest, flat, ribbon, breath, guards, dead } from '../soldiery/_harness.mjs'; import { wisp, pall, lull } from '../soldiery/_wisp.mjs';
import { sheet } from '../../panoply/body.mjs'; import { Forge } from '../../panoply/vol.mjs'; import { INK } from '../../../palette.mjs';
const { add } = V3, OC = PAL.PHOBOS.ochre, YE = mat(OC, 3, [0.16, 0.66, 0.96]), T = [GD[1], GD[2], GD[4]], PEN = [GD[0], GD[1], GD[2], GD[3], GD[4], GD[5]];
HEADS.standardbearer = { rise: 6, px: `
  .........T...........
  .........T...........
  ........TT...........
  ........Tt...........
  .......TTTt..........
  .......BDDC..........
  .....ABCDEEDC........
  ....ABCCDEEEDDC......
  ....ABCDDDEEEDDDC....
  ...ABCCDDDDEEEDDDD...
  ...ABCCDCTTTTTTTTTT..
  ...ABCCCTt########T..
  ...ABCCCtCDDDDDDDDEE.
  ...ABBCCtCCD#D#D#DE..
  ....ABBCtBCD#D#D#D...
  ....AABCCtBBCCCDD....
  .....AAABBttttt......` };
const LOOK = { id: 'standardbearer', skin: PAL.HERO.skin, hat: [DARK[1], DARK[2], DARK[3], DARK[4], DARK[5]], trim: [GD[4], GD[2]], ink: { '#': VOID } };
const TIP = 50, BUTT = -28, F0 = 17, F1 = 40;
// (slide: how far his near hand has gone up it)
export const lance = (c, h0, U, p) => { const h = p.slide ? add(h0, U, -p.slide) : h0, W = flatOf(U, p.wr || 0), G = (q) => M.gold(lum(q) + 0.1); haft(c, h, U, BUTT, TIP - 9, 1.15, M.brown, { wrap: [[-3, 4, (v, d) => M.hide(v, d)]] }); c.V.ball(add(h, U, BUTT), 1.6, G, FG.prop);
  board(c, h, U, W, [[TIP - 9.6, -0.8], [TIP - 6.6, -2.7], [TIP, 0], [TIP - 6.6, 2.7], [TIP - 9.6, 0.8]], (a, b) => (b < 0 ? STEEL[5] : STEEL[3])); c.V.tube([add(h, U, TIP - 11.4), add(h, U, TIP - 9)], [2, 1.5], G, FG.prop, { flat0: true }); c.V.ball(add(h, U, F0 - 1.4), 1.7, G, FG.prop); };
// the gatehouse: two towers and a door
const GATE = ['g.g.g.g', 'ggggggg', 'ggggggg', 'gg...gg', 'gg...gg', 'gg...gg'];
// the pennon: threads made fast along the lance, that hang from it, whichever way it is held; it is board-stiff with paint, and off a lance
// that stands on end it stands out a little
const POLE = (p, hand, U) => { if (!p.floorW) return { a: hand, U, s: p.slide || 0, d: p.deep || 0 }; const [x, h, a, z = 6] = p.floorW, r = a * Math.PI / 180; return { a: [x, -h, z + 1], U: [Math.sin(r), Math.cos(r), 0], s: 0 }; };
const PENNON = { id: 'pennon', kn: 8, body: false, g: 0.5, flare: 0.1, damp: 0.86, stiff: () => 0.16, when: (p) => p.wn !== null || !!p.floorW, pins: (g) => { const q = POLE(g.p, g.armN.hand, g.U); return Array.from({ length: 8 }, (_, j) => ({ p: add(q.a, q.U, lerp(F0, F1, j / 7) - q.s), out: [0.4, 0, 0], len: q.d || lerp(16, 21, j / 7) })); },
  rest(g, j, k) { const q = POLE(g.p, g.armN.hand, g.U), b = add(q.a, q.U, lerp(F0, F1, j / 7) - q.s), h = Math.abs(q.U[0]), n = Math.abs(q.U[1]) * (1 - h) * (g.p.rear ? -1 : 1), l = Math.hypot(n, 0.42 * (1 - h) + h), t = (k / 7) * (q.d || lerp(16, 21, j / 7)) / l; return [b[0] + n * t, Math.min(-1, b[1] + (0.42 * (1 - h) + h) * t), b[2] + 0.4 * k / 7]; },
  draw(c, N) { const Q = sheet(N, 3, 3), rows = Q.length, cols = Q[0].length, m = Q[Math.floor(rows * 0.44)][Math.floor(cols / 2)], mx = Math.round(m[0]) + 0.5, my = Math.round(m[1]) + 0.5; c.V.mesh(Q, (q) => { const t = q.i / (rows - 1), a = q.j / (cols - 1), v = lum(q), r = GATE[Math.round(q.y - my) + 3], g = r && r[Math.round(q.x - mx) + 3]; const end = 1 - 0.2 * (1 - Math.abs(a - 0.5) * 2); if (t > end) return 0; if (t > end - 0.1 || a < 0.07 || a > 0.93) return OC[2]; if (g === 'g') return OC[0]; const f = Math.min(Math.abs(a - 0.27 - 0.05 * t), Math.abs(a - 0.72 + 0.04 * t)), l = Math.abs(a - 0.4 + 0.02 * t); if (t > 0.1 && f < 0.07) return PEN[clamp(step(v, [0.1, 0.5, 0.9]) + (f < 0.026 ? 0 : 1), 1, 5)]; return PEN[clamp(step(v, [0.1, 0.5, 0.9]) + 2 + (l < 0.05 && t > 0.1 ? 1 : 0), 1, 5)]; }, FG.skirt, { flip: true }); } };
// his plume; and as it falls down his nape, under the lance of it, when he has that over his head
const FEATHER = (id, o) => PLUME({ id, root: [6, 3], a0: -52, curl: -100, len: 26, ramp: [OC[0], OC[1], OC[2], OC[3], OC[4], OC[5]], stiff: 0.6, w: [1.4, 2.9, 2.8, 2, 0.7], ...o });
const NAPE = [Object.assign(FEATHER('plume'), { when: (p) => !p.nape }), Object.assign(FEATHER('plumelow', { root: [4, 9], a0: -142, curl: -44, len: 22, stiff: 0.5 }), { when: (p) => !!p.nape })];
const PALL = pall(YE, [1.8, GD[4], GD[2]]);
export const RIG = guard({ id: 'standardbearer', head: LOOK, neck: 2.8, headU: 0.8, neckS: S.dark, weapon: lance, wlen: TIP, frame: [340, 250, 150, 206], trunk: cuirass(S.dark, T), build: { shr: 8.8, cw: 1.06, cd: 1.06, ww: 0.94, leg: 1.02, foot: 1.05 },
  ...plates(DARK, GD, PAL.PHOBOS.black, { pauld: { n: 3, r: 6.6, len: 2.8 } }),
  cloth: [CAPE('cape', { a0: 90, a1: 240, rs: 9, len: 33, flare: 1.7, behind: 7.4, paint: fold(YE, { both: 1, dv: -0.2, pl: 1.8, hem: [1.6, PEN] }) }), FAULD(S.dark, T), ...TAB(YE, PEN, { len: 17, back: 13 }), ...NAPE, PENNON],
  over: (c) => gorget(S.dark, { T })(c), after: (c) => PALL(c),
  stand: { hip: [0, 32.8], lean: 1, curl: 2, yaw: 40, hyaw: 42, hn: [16, 37, 12], w: 146, both: -10, pn: [-1, 0.35, 0.3], fn: [8, 0, 0], ff: [-7.4, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
const OVERB = { z: 13, pl: 9, dx: 4, side: 1, top: [[-28, 5], [-18, 8.4], [-5, 11.4], [8, 12]], low: [[-28, 1], [-6, 3], [8, 5]] };   // his cape over his back
const HEAD = { at: [49, 0] };
const COUCH = P({ hip: [-5, 29.4], lean: 3, curl: 0, yaw: 58, hyaw: 44, hn: [-9, 39, 13], w: 93, both: 14, fn: [12, 2, -14], ff: [-10, 0, 0], ha: 1 });
const WIDE = P({ hip: [-4, 28], lean: 6, curl: 2, yaw: 74, hyaw: 46, hn: [-12, 32, 14], w: 262, wz: 0, both: -10, fn: [11, 1.6, -12], ff: [-10, 0, 0], ha: -2 });
const OVER = P({ nape: 1, pn: [-0.6, 0.75, 0.45], hip: [-4, 32], lean: -7, curl: -2, yaw: 56, hyaw: 40, hn: [-8, 67, 13], w: 100, both: 14, fn: [11, 3, -16], ff: [-9, 0, 0], ha: 4 });
const LOW = P({ hip: [-3, 25.4], lean: 20, curl: 6, yaw: 50, hyaw: 40, hn: [-6, 27, 14], w: 66, wr: 180, both: 13, fn: [11, 1.6, -10], ff: [-11, 0, 0], ha: -8 });
// new. The standard itself, thrown: up over his shoulder with its point at the vault, and his empty hand put out to where it is to go
const CAST = (o = {}) => P({ nape: 1, pn: [-0.6, 0.75, 0.45], hip: [-8, 29], lean: -17, curl: -5, yaw: 50, hyaw: 40, hn: [-14, 63, 13], w: 114, both: undefined, hf: [22, 36, -7], handF: 'open', fn: [15, 7, -26], ff: [-11, 0, 0], ha: 6, ...o });
const NIL = { wn: null, both: undefined, handN: 'open', handF: 'open' };
const BARE = (o = {}) => P({ ...NIL, hip: [0, 32], lean: 3, curl: 3, yaw: 36, hn: [8, 27, 13], hf: [13, 31, -6], ha: 2, ...o });
// new. The lance held level before his face, and all the gatehouse hangs down from it between you
const DRAPE = { nape: 1, hip: [-6, 26.4], lean: 10, curl: 8, yaw: 46, hyaw: 40, hn: [-6, 66, 13], w: 91, both: 24, slide: 8, deep: 36, fn: [10, 0, 0], ff: [-12, 0, 0], ha: 4 };
// the lance on end, its foot on the flags
const STAVE = { slide: 14, w: 178 };
export const POSES = { IDLE: P(), COUCH, CAST: CAST(), DRAPE: P(DRAPE) };
const W8 = march(P, { adv: 5, dur: 7, h: 31.4, x0: 9.4, turn: 6, hipTurn: 5, lift: [4.8, 5.8, 2.8], each: (i, { b, late, s }) => ({ lean: 4, curl: 3, hn: [15 + s * 0.6, 36 + late * 1.1, 12], slide: -11, w: 151 + late * 2 + s * 1.4, both: -10, ha: -b * 1.2, hy: late * 0.6 }) }).frames.map((q) => [7, q.p, { go: 5 }]);
const B8 = march(P, { adv: 6, dur: 5, h: 30.6, x0: 10.4, turn: 9, hipTurn: 6, lift: [5.6, 7, 3], each: (i, { b, late, s }) => ({ ...NIL, handN: 'fist', handF: 'fist', lean: 13, curl: 6, hn: [6 - s * 9, 29 + late * 1.6 + Math.max(0, -s) * 4, 13], hf: [8 + s * 9, 30 + late * 1.6 + Math.max(0, s) * 4, -8], ha: -4 - b, hy: late * 0.6 }) }).frames.map((q) => [5, q.p, { go: 6 }]);
const HURT = [[4, { hip: [-4, 31.6], lean: -17, curl: -9, yaw: 36, hyaw: 32, hn: [7, 41, 13], w: 176, hf: [16, 25, -10], handF: 'open', both: undefined, fn: [8, 5, -24], ff: [-9, 0, 0], ha: -18 }], [5, { hip: [-5, 29.6], lean: -7, curl: 0, yaw: 54, hyaw: 34, hn: [9, 34, 13], w: 130, hf: [12, 27, -10], handF: 'open', both: undefined, fn: [6, 0, 0], ff: [-12, 0, 0], ha: -4 }], [4, { hip: [-2, 31], lean: 9, curl: 7, hn: [12, 32, 12], w: 140, fn: [8, 0, 0], ff: [-9.6, 0, 0], ha: 8 }]];
const FACE = { legs: { n: [[-8, 4.8, 5], [-21, 3.6, 6], 160], f: [[-21, 4.4, -7], [-35, 3.2, -9], 172] }, fn: [0, 0, 0], ff: [0, 0, 0] };
// killed: down the pole of it on to his knees, and it is the last thing to fall: over him, like a flag on a coffin
const FALL = (w) => { const L = (o) => (w ? { hn: o.hn, floorW: o.f } : { hn: [o.hn[0] - 4, Math.max(3, o.hn[1] - 16), o.hn[2]] }), D = (o) => P(dead(o)); return [[5, P({ ...HURT[0][1], ...(w ? {} : NIL) }), {}], ...(w ? [[9, P({ hip: [-4, 22], lean: 16, curl: 12, yaw: 44, hyaw: 32, hn: [15, 40, 12], ...STAVE, both: -10, fn: [6, 0, 0], ff: [-13, 1, 40], ha: 18 }), { ev: 'set', pt: [15, 0] }], [12, P({ hip: [-6, 14.6], lean: 20, curl: 16, yaw: 44, hyaw: 32, hn: [14, 32, 12], ...STAVE, slide: 6, both: -8, fn: [-13, 1, 62], ff: [-18, 1, 64], ha: 28 }), { ev: 'knee', pt: [0, 0] }]] : [[9, D({ hip: [-4, 22], lean: 14, curl: 12, yaw: 44, hyaw: 32, hn: [12, 22, 12], hf: [16, 24, -5], fn: [6, 0, 0], ff: [-13, 1, 40], ha: 18 }), {}], [12, D({ hip: [-6, 14.6], lean: 20, curl: 16, yaw: 44, hyaw: 32, hn: [12, 14, 12], hf: [14, 15, -5], fn: [-13, 1, 62], ff: [-18, 1, 64], ha: 28 }), { ev: 'knee', pt: [0, 0] }]]),
  [5, D({ hip: [-5, 12], lean: 46, curl: 14, yaw: 46, hyaw: 34, hf: [20, 13, -4], fn: [-19, 1, 70], ff: [-22, 1, 70], ha: 20, ...L({ hn: [22, 20, 12], f: [15, 30, 176, 11] }) }), {}], [5, D({ hip: [-6, 7], lean: 82, curl: 4, yaw: 40, hyaw: 48, hf: [24, 5, -5], ha: 8, ...FACE, ...L({ hn: [30, 5, 14], f: [18, 22, 200, 14] }) }), { ev: 'heap', pt: [14, 0] }], ...(w ? [[4, D({ hip: [-6, 6.4], lean: 87, curl: 2, yaw: 34, hyaw: 50, hn: [30, 3, 14], hf: [24, 4, -5], ha: 6, pall: OVERB, ...FACE, floorW: [20, 16, 236, 14] }), {}]] : []), [34, D({ hip: [-6, 6.4], lean: 87, curl: 2, yaw: 34, hyaw: 50, hf: [24, 4, -5], ha: 6, pall: OVERB, ...FACE, ...L({ hn: [30, 3, 14], f: [24, 10.6, 262, 14] }) }), w ? { ev: 'set', pt: [-30, 0] } : {}]]; };
export const CLIPS = {
  idle: breath((d, l, i) => P({ hip: [-d * 0.5, 32.6 - d], curl: 2 + d * 1.4, hn: [16 + l * 0.3, 37 - l, 12], slide: -11, w: 150 + l * 4.4, ha: d * 2 - 1 }), 9),
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  jump: { keys: [[6, P({ hip: [-1, 24], lean: 14, curl: 8, hn: [15, 28, 13], w: 130, fn: [9, 0, 0], ff: [-10, 0, 14], ha: 4 }), {}], [8, P({ air: true, hip: [0, 34], lean: 3, curl: 0, hn: [14, 40, 13], w: 158, fn: [10, 9, 8], ff: [-8, 4, 46], ha: -4 }), {}], [8, P({ air: true, hip: [0, 34], lean: -3, curl: 3, hn: [14, 42, 13], w: 136, fn: [10, 4, -10], ff: [-7, 7, 20], ha: 6 }), {}]] },
  land: { keys: [[4, P({ hip: [0, 24], lean: 16, curl: 8, hn: [16, 27, 13], w: 134, fn: [10, 0, 0], ff: [-10, 0, 10], ha: 10 }), {}], [6, P({ hip: [0, 29.4], lean: 7, hn: [16, 33, 12], w: 142 }), {}]] },
  // couched, and driven home with both hands
  attack: { keys: blow(P, { tell: COUCH, dur: { held: 20 }, pre: P({ hip: [0, 30], lean: 9, yaw: 46, hyaw: 44, hn: [0, 40, 13], w: 92, both: 14, fn: [17, 3, -12], ff: [-10, 0, 0] }), live: [[P({ hip: [7, 28.4], lean: 19, yaw: -2, hyaw: 42, hn: [26, 41.6, 10], w: 90.5, both: 12, fn: [22, 0, 0], ff: [-14, 1, 18], ha: -8 }), { hit: [36, -47, 41, 9], sm: dart(26, 3.6) }], [P({ hip: [8, 28], lean: 22, yaw: -6, hyaw: 42, hn: [28, 41, 10], w: 90.5, both: 12, fn: [22, 0, 0], ff: [-14, 1.4, 24], ha: -10 }), { hit: [37, -46, 42, 9], sm: dart(16, 3) }]],
    over: P({ hip: [6, 28.6], lean: 16, curl: 3, yaw: 14, hn: [18, 37, 12], w: 100, both: 12, fn: [22, 0, 0], ff: [-14, 1, 16], ha: -4 }) }) },
  // from behind him, level: the pennon streams after it
  reap: { keys: blow(P, { tell: WIDE, dur: { held: 20 }, pre: P({ hip: [0, 28], lean: 12, curl: 4, yaw: 52, hyaw: 44, hn: [6, 29, 17], w: 10, wz: 40, both: -10, fn: [17, 3, -12], ff: [-12, 0, 0] }), live: [[P({ hip: [6, 28], lean: 18, curl: 4, yaw: 2, hyaw: 42, hn: [24, 30, 13], w: 82, both: -10, fn: [21, 0, 0], ff: [-14, 1, 20], ha: -6 }), { hit: [30, -39, 45, 22], sm: wisp(HEAD) }], [P({ hip: [6.4, 28.4], lean: 15, curl: 3, yaw: -14, hyaw: 42, hn: [24, 35, 8], w: 96, wz: -10, both: -10, fn: [21, 0, 0], ff: [-14, 1, 20], ha: -4 }), { hit: [30, -45, 45, 14], sm: wisp({ ...HEAD, from: 0.1 }) }]],
    over: P({ hip: [5, 29], lean: 11, curl: 3, yaw: -10, hn: [20, 38, 8], w: 118, both: -10, fn: [21, 0, 0], ff: [-14, 0.6, 14] }) }) },
  // from over his head, down
  impale: { keys: blow(P, { tell: OVER, dur: { held: 20 }, pre: P({ nape: 1, hip: [1, 32.4], lean: 4, yaw: 42, hyaw: 44, hn: [4, 66, 12], w: 98, both: 14, fn: [17, 4, -14], ff: [-10, 0, 0] }), live: [[P({ hip: [7, 29], lean: 20, curl: 2, yaw: 0, hyaw: 42, hn: [24, 49, 10], w: 80, both: 12, fn: [22, 0, 0], ff: [-14, 1, 18], ha: -6 }), { hit: [38, -50, 36, 14], sm: dart(26, 3.6) }], [P({ hip: [8, 27.6], lean: 26, curl: 4, yaw: -4, hyaw: 40, hn: [27, 42, 10], w: 74, both: 12, fn: [22, 0, 0], ff: [-14, 1.4, 24], ha: -8 }), { hit: [38, -42, 38, 16], sm: dart(16, 3) }]],
    over: P({ hip: [7, 27.4], lean: 25, curl: 6, yaw: 4, hn: [24, 36, 11], w: 68, both: 12, fn: [22, 0, 0], ff: [-14, 1, 20], ha: -2 }) }) },
  rising: { keys: blow(P, { tell: LOW, dur: { held: 17 }, pre: P({ hip: [0, 27], lean: 18, curl: 5, yaw: 40, hyaw: 40, hn: [4, 26, 14], w: 60, wr: 180, both: 13, fn: [16, 3, -12], ff: [-12, 1, 22] }), live: [[P({ hip: [5, 29.6], lean: 10, yaw: 8, hyaw: 42, hn: [22, 34, 12], w: 100, wr: 180, both: 12, fn: [20, 0, 0], ff: [-13, 1, 18] }), { hit: { s0: 16, from: 0.5 }, sm: wisp(HEAD) }], [P({ hip: [5.4, 33.4], lean: -5, curl: -4, yaw: 18, hyaw: 42, hn: [19, 47, 12], w: 142, wr: 180, both: 12, fn: [20, 0, 0], ff: [-13, 1.4, 22], ha: 10 }), { hit: { s0: 14, from: 0.3 }, sm: wisp({ ...HEAD, from: 0.1 }) }]],
    over: P({ hip: [4, 33.2], lean: -7, curl: -4, yaw: 32, hn: [13, 47, 12], w: 164, wr: 180, both: 12, fn: [20, 0, 0], ff: [-13, 0.6, 14], ha: 10 }) }) },
  // the pole of it, off his chest
  check: { keys: blow(P, { tell: P({ rear: 1, hip: [-7, 28.6], lean: -10, curl: 2, yaw: 76, hyaw: 46, hn: [-13, 32, 14], w: 183, both: 15, slide: 2, fn: [12, 3, -18], ff: [-10, 0, 0], ha: 6 }), dur: { coil: 3, held: 18, over: 5, found: 6, home: 9 }, at: [12, 44], pre: P({ hip: [2, 29], lean: 6, curl: 2, yaw: 44, hyaw: 42, hn: [4, 32, 13], w: 180, both: 15, slide: 2, fn: [18, 3, -12], ff: [-11, 0, 0], ha: 0 }), live: [[P({ hip: [10, 27.6], lean: 19, curl: 2, yaw: 16, hyaw: 40, hn: [32, 32, 9], w: 180, both: 14, slide: 2, fn: [21, 0, 0], ff: [-14, 1, 22], ha: -8 }), { hit: [8, -58, 30, 36] }]], over: P({ hip: [8, 28.4], lean: 14, yaw: 24, hn: [27, 32, 10], w: 177, both: 14, slide: 2, fn: [21, 0, 0], ff: [-14, 0.6, 14] }) }) },
  // the standard planted, and his fist up over it: whoever is his fights the harder for it
  rally: { keys: [[6, P({ hip: [-1, 32.4], lean: 0, curl: 0, yaw: 42, hn: [15, 46, 12], w: 172, both: -10, slide: 3, fn: [8, 0, 0], ff: [-8, 0, 0], ha: -4 }), {}], [12, P({ hip: [-2, 33.4], lean: -6, curl: -3, yaw: 44, hyaw: 42, hn: [15, 57, 11], ...STAVE, both: -10, slide: 10, fn: [10, 5, -14], ff: [-9, 0, 0], ha: 10 }), { tell: ['glint', 16] }], [4, P({ hip: [0, 27], lean: 12, curl: 7, yaw: 40, hyaw: 40, hn: [17, 40, 12], ...STAVE, both: -10, fn: [13, 0, 0], ff: [-10, 0, 10], ha: 12 }), { ev: 'plant', pt: [17, 0] }],
    [24, P({ hip: [-1, 33], lean: -7, curl: -4, yaw: 36, hyaw: 40, hn: [15, 41.6, 12], ...STAVE, both: undefined, hf: [9, 68, -7], handF: 'fist', fn: [9, 0, 0], ff: [-9, 0, 0], ha: 16 }), { ev: 'call', pt: [15, 60] }], [8, P({ hip: [0, 32.6], lean: 0, yaw: 40, hn: [15, 40, 12], w: 168, both: -9, slide: 4 }), {}]] },
  hurl: { keys: [[7, P({ hip: [-2, 32], lean: -2, yaw: 50, hyaw: 42, hn: [3, 56, 13], w: 140, both: undefined, hf: [16, 40, -4], handF: 'open', fn: [9, 0, 0], ff: [-8, 0, 0] }), {}], [6, CAST({ hip: [-6, 30], lean: -11, fn: [13, 3, -14] }), {}], [15, CAST(), { tell: ['heavy', 28] }], [10, CAST({ hip: [-8.6, 28], lean: -19, hn: [-15, 62, 13], w: 113, hf: [23, 35, -7] }), {}], [3, P({ nape: 1, pn: [-0.4, 0.8, 0.4], hip: [2, 31], lean: 4, yaw: 40, hyaw: 40, hn: [4, 68, 12], w: 112, both: undefined, hf: [16, 40, -8], handF: 'open', fn: [20, 5, -18], ff: [-11, 0, 0], ha: 6 }), {}],
    [5, P({ ...NIL, hip: [8, 28.6], lean: 24, curl: 3, yaw: -14, hyaw: 40, hn: [33, 50, 7], hf: [-10, 36, -12], fn: [23, 0, 0], ff: [-13, 3, 38], ha: 2 }), { ev: 'hurl', pt: [39, 82] }], [9, P({ ...NIL, hip: [10, 26], lean: 34, curl: 8, yaw: -20, hyaw: 40, hn: [32, 30, 6], hf: [-8, 40, -12], fn: [23, 0, 0], ff: [-10, 6, 60], ha: 0 }), {}], [9, BARE({ hip: [5, 30.4], lean: 12, curl: 5, yaw: 10, hn: [20, 28, 11], hf: [6, 32, -8], fn: [20, 0, 0], ff: [-6, 2, 20] }), {}], [6, BARE(), {}]] },
  // without it: he looks to where it went, and he goes for it
  bareidle: breath((d, l) => BARE({ hip: [-d * 0.5, 32 - d], hn: [8 + l * 0.4, 27 - l, 13], hf: [13, 31 - l, -6], curl: 3 + d * 1.4 })),
  barewalk: { loop: 1, raw: B8 },
  pluck: { keys: [[5, BARE({ hip: [2, 26], lean: 26, curl: 10, hn: [19, 34, 11], hf: [17, 26, 4], fn: [12, 0, 0], ff: [-9, 0, 12], ha: 10 }), { ev: 'grip' }], [5, P({ hip: [-3, 24], lean: 8, curl: 8, yaw: 44, hn: [15, 36, 12], w: 24, both: 12, fn: [12, 0, 0], ff: [-11, 0, 0], ha: 12 }), { ev: 'pull', pt: [34, 0] }], [5, P({ hip: [-3, 31], lean: -8, curl: -3, yaw: 48, hn: [12, 46, 12], w: 70, both: 10, fn: [11, 3, -16], ff: [-9, 0, 0], ha: 2 }), {}], [6, P({ hip: [-1, 32], lean: 0, hn: [15, 41, 12], w: 116 }), {}]] },
  // behind the gatehouse
  ...guards(P, DRAPE, { at: [10, 0], into: P({ hip: [-3, 30], lean: 5, curl: 4, yaw: 44, hn: [2, 56, 13], w: 112, both: 20, slide: 6, deep: 28, fn: [9, 1.4, -6], ff: [-10, 0, 0] }), hit: { hip: [-10, 25.4], lean: 2, hn: [-12, 65, 13], w: 95, ha: 10 }, hit2: { hip: [-8, 26], lean: 7, hn: [-9, 65.6, 13], w: 92, ha: 7 } }),
  hurt: { keys: HURT.map(([d, p]) => [d, P(p), {}]) }, barehurt: { keys: HURT.map(([d, p]) => [d, P({ ...p, ...NIL }), {}]) },
  death: { keys: FALL(1) }, baredeath: { keys: FALL(0) },
};
// the standard in the air, at each of sixteen angles, its pennon laid back along it; and as it stands in the floor
const still = (w, h, at, U, hang) => { const V = new Forge(w, h, at[0], at[1]), c = { V, p: {}, G: () => FG.skirt }; V.ox = at[0]; V.oy = at[1]; V.clear(); return { V, c, draw: (o) => { lance(c, o, U, {}); PENNON.draw(c, Array.from({ length: 8 }, (_, j) => { const s = lerp(F0, F1, j / 7), p = add(o, U, s); return Array.from({ length: 8 }, (_, k) => { const d = hang(j / 7, k / 7, p); return [p[0] + d[0], p[1] + d[1], 2]; }); })); const R = V.resolve(0.5); R.img.outline(INK); return { img: R.img, ox: at[0], oy: at[1] }; } }; };
const flown = (i) => { const a = (i / 16) * 2 * Math.PI, U = [Math.cos(a), Math.sin(a), 0], n = Math.cos(a) >= -0.01 ? [-U[1], U[0]] : [U[1], -U[0]]; return still(150, 150, [75, 75], U, (j, k) => { const l = lerp(16, 21, j) * k, w = Math.sin(k * 5 + j * 2) * 1.2 * k; return [-U[0] * l * 0.74 + n[0] * (l * 0.62 + w), -U[1] * l * 0.74 + n[1] * (l * 0.62 + w)]; }).draw([-U[0] * 38, -U[1] * 38, 0]); };
const stood = (i) => { const r = ((26 + [-5, 4, -2, 0][i]) * Math.PI) / 180, U = [Math.sin(r), Math.cos(r), 0], s = still(130, 100, [90, 84], U, (j, k, p) => { const w = Math.sin(k * 5 + i * 2) * [2.4, 1.6, 0.9, 0.5][i] * k, f = lerp(30, 9, j) * Math.PI / 180, l = lerp(20, 21, j) * k; return [-Math.cos(f) * l, Math.min(-p[1] - 2, Math.sin(f) * l + w)]; }); const f = s.draw([-U[0] * (TIP - 5), -U[1] * (TIP - 5), 0]); for (let y = f.oy; y < f.img.h; y++) for (let x = 0; x < f.img.w; x++) f.img.d[y * f.img.w + x] = 0; return f; };
for (const [c, n] of [['hurl', [1, 2, 3, 4]], ['impale', [1, 2, 3]], ['guardin', [1]], ['guard', [0, 1, 2, 3]], ['guardhit', [0, 1]]]) lull(CLIPS[c], Object.fromEntries(n.map((i) => [i, 1])), ['plumelow']);
lull(CLIPS.check, { 1: 0.6, 2: 0.9, 3: 1 }, ['pennon']);
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS, () => ({ lance: Array.from({ length: 16 }, (_, i) => flown(i)), stood: [0, 1, 2, 3].map(stood) }));
