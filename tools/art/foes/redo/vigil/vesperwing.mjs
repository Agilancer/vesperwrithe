// The Vesperwing: a hunting bird of a knight. A beaked helm with a crest of long quills laid back off it, blue steel edged in gold, a
// crimson cape and skirts, and in either hand a broad bowed blade.
import { INK } from '../../../palette.mjs'; import { guard, V3, PAL, M, GD, STEEL, HIDE, clamp, lerp, step, lum, mat, HEADS, PLUME, SKIRT, CAPE, fold, FG, haft, flatOf, S, VOID, cuirass, FAULD, gorget, plates, make, blow, march, backOf, dart, arc, flat, breath, guards, dead, VK, VS, VP, VR, bowed, arcF, both, QUILL } from './_men.mjs'; import { wisp, pall, starred, lull } from '../soldiery/_wisp.mjs';
const { add } = V3, BLUE = [VS[0], VS[1], VS[2], VS[3], VS[4], VS[5], VS[6]], MB = mat(BLUE, 3, [0.2, 0.7, 0.96]), T = [GD[1], GD[2], GD[4]];
const CR = [VR[0], VR[1], VR[2], VR[3], VR[4]], RD = mat(CR, 2, [0.16, 0.66, 0.96]), GH = [GD[0], GD[1], GD[2], GD[3], GD[4], GD[5]];
HEADS.vesperwing = { rise: 2, dx: 1, px: `
  ........CDDDDC..........
  ......BCDDEEEEDC........
  .....BCDDEEEEEEDD.......
  ....BBCDDEEEEEEEDD......
  ....BCCDDDDEEEEEEDC.....
  ....BCCCDDDDDTTTTTTTY...
  ....ACCCCTTTT#####oYYY..
  ....ACCCTt#####**#oyYYY.
  ....ABCCTt########oyyYYY
  ....ABCCCTTt#BBCC#ooyyYY
  .....ABCCCCCBBCCCB#o#oyY
  .....ABBCCCCBBCCCB....oy
  ......ABBCCCTBBCCB....o.
  .......AABBCCTTTB.......
  ........AAABB...........` };
HEADS.vesperasleep = { rise: 2, dx: 1, px: `
  ........CDDDDC..........
  ......BCDDEEEEDC........
  .....BCDDEEEEEEDD.......
  ....BBCDDEEEEEEEDD......
  ....BCCDDDDEEEEEEDC.....
  ....BCCCDDDDDTTTTTTTY...
  ....ACCCCTTTTDDDDDoYYY..
  ....ACCCTtDDTTTTTDoyYYY.
  ....ABCCTtCCDDDDDCoyyYYY
  ....ABCCCTTtCBBCCBooyyYY
  .....ABCCCCCBBCCCB#o#oyY
  .....ABBCCCCBBCCCB....oy
  ......ABBCCCTBBCCB....o.
  .......AABBCCTTTB.......
  ........AAABB...........` };
const LOOK = { id: 'vesperwing', skin: PAL.HERO.skin, hat: [VS[1], VS[2], VS[3], VS[4], VS[5]], trim: [GD[4], GD[2]], ink: { Y: GD[4], y: GD[3], o: GD[1], '#': VOID, '*': PAL.FOES_GARRISON.frost ? PAL.FOES_GARRISON.frost[5] : VS[6] } };
// the blade: straight from the hilt, then broad, its back cut away to a point
const L1 = 36, WING = { L0: 3.6, L1, bow: (a) => -((Math.max(0, a - 12) / 24) ** 2) * 3.4, w: (a) => { const t = clamp((a - 3.6) / (L1 - 3.6)); return [-1.6 - 0.6 * t, t < 0.68 ? lerp(2, 5, t / 0.68) : lerp(5, -1.9, ((t - 0.68) / 0.32) ** 1.7)]; }, R: [VS[6], VS[5], VS[4], VS[3]], mark: (a, e, t, w) => (a > 6 && a < 24 && Math.abs(t - w * 0.42) < 0.55 ? VS[3] : 0) };
export const wing = (c, h, U, wr, g, lying) => { if (c.p.mantle) bowed(c, [h[0], h[1], h[2] - 1.2], U, wr, { ...WING, g, mark: 0, L1: L1 - 1.5, w: (a) => { const [p, q] = WING.w(Math.min(a, L1)); return [p - 0.9, q + 0.9]; }, R: [INK, INK, INK, INK] }); bowed(c, h, U, wr, { ...WING, g, ...(c.p.mantle && g === FG.propF ? { R: [VS[5], VS[4], VS[3], VS[2]] } : {}) }); const W = flatOf(U, wr), q = add(h, U, 3.2), G = (z) => M.gold(lum(z) + 0.1); haft(c, h, U, -4, 3, 1.15, M.hide, { g });
  if (lying) { c.V.ball(add(h, U, -4.8), 1.6, G, g); c.V.ball(q, 1.7, G, g); return; }
  c.V.tube([add(add(q, W, -5.4), U, 1.2), q, add(add(q, W, 5.4), U, -0.8)], [1.2, 1.5, 1.2], G, g); c.V.ball(add(add(q, W, -5.6), U, 1.4), 1.7, G, g); c.V.ball(add(add(q, W, 5.6), U, -0.9), 1.7, G, g); c.V.ball(add(h, U, -4.8), 2, G, g); };
const near = (c, h, U, p) => wing(c, h, U, p.wr || 0, FG.prop, p.lying), far = (c, A) => { const p = c.p; if (p.wf === undefined || p.wf === null) return; const w = p.wf * Math.PI / 180; wing(c, A.hand, [Math.sin(w), Math.cos(w), 0], p.wrf || 0, FG.propF); };
// new. His cape drawn round him, as a hawk sleeps: threads from his shoulders all the way about, that come in again at the hem
const MANTLE = SKIRT('mantle', { when: (p) => !!p.mantle, a0: -170, a1: 178, n: 18, kn: 8, u: 15.4, rf: 8.6, rs: 11.4, len: 38, flare: 0.15, g: 0.7, paint: fold(RD, { pl: 1.9, dv: 0.04, hem: [2.2, GH] }) });
const QR = [VP[1], VP[2], VP[4], VS[2], VS[3]];
const TIPW = [36, -5.4], NW = { at: TIPW }, FW = { at: TIPW, far: true }, both2 = (a, b) => (...q) => { const f = a(...q), g = b(...q); return (F, c) => { f(F, c); g(F, c); }; };
const PALL = pall(RD, [2.4, GH[4], GH[2]]);
export const RIG = guard({ id: 'vesperwing', k: VK, head: LOOK, bare: { ...LOOK, id: 'vesperasleep' }, neck: 3.2, headU: 3.2, headF: 0.6, neckS: MB, weapon: near, shield: far, wlen: L1 / VK, frame: [380, 270, 160, 220], trunk: cuirass(MB, T), build: { shr: 8.4, cw: 1.0, cd: 1.0, ww: 0.84, leg: 1, foot: 1 },
  ...plates(BLUE, GD, PAL.PHOBOS.black, { pauld: { n: 2, r: 5.2 }, trimLegs: true, tassets: false }), gripF: 1,
  cloth: [CAPE('cape', { a0: 88, a1: 246, rs: 9.4, len: 45, flare: 2.4, behind: 9, paint: fold(RD, { both: 1, dv: -0.3, pl: 1.6, hem: [2.4, GH] }) }), ...[QUILL('q1', -134, 23, QR, { z: -4 }), QUILL('q2', -114, 29, QR, { z: -2 }), QUILL('q3', -94, 34, QR, { z: 0 }), QUILL('q4', -76, 31, QR, { z: 2, root: [7.4, 3.2] })].map((q) => Object.assign(q, { when: () => true })),
    MANTLE, SKIRT('skirt', { when: (p) => !p.mantle, a0: -150, a1: 150, n: 12, kn: 6, u: 2.8, rf: 5.6, rs: 7, len: 21, flare: 0.8, rag: (a) => { const t = (a * 6.5) % 1; return Math.abs(t - 0.5) * 7; }, paint: fold(RD, { pl: 1.8, dv: 0.08, hem: [1.6, GH] }) })],
  over: (c) => { gorget(MB, { T })(c); }, after: (c) => { PALL(c); if (c.p.floorF) { const [x, h, a, z = -6] = c.p.floorF, r = a * Math.PI / 180; wing(c, [x, -h, z], [Math.sin(r), Math.cos(r), 0], 0, FG.propF, 1); } },
  stand: { hip: [0, 33.2], lean: 1, curl: 2, yaw: 40, hyaw: 40, hn: [15, 33, 12], w: 78, wf: 158, hf: [16, 40, 0], pn: [-1, 0.35, 0.3], fn: [8, 0, 0], ff: [-7.4, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
// his cape over his back and his legs, when he is down on his face
const OVER = { z: 19, pl: 11, dx: 5, side: 1, top: [[-32, 5.4], [-22, 8.4], [-10, 11.4], [2, 12.4], [12, 12]], low: [[-32, 1], [-14, 2.4], [2, 4], [12, 6]] };
const HOP = 44 / VK;   // how far back his two heels go
const OUTF = { hf: [-6, 41, -12], wf: 250 };   // the far blade laid back, as a wing is
const BACK = P({ pn: [-0.6, 0.75, 0.45], hip: [-4, 31], lean: -5, curl: -2, yaw: 62, hyaw: 44, hn: [-8, 53, 13], w: 222, hf: [19, 40, -2], wf: 104, fn: [11, 2, -14], ff: [-9, 0, 0], ha: 1 });
const COIL = P({ hip: [4, 27], lean: 16, curl: 3, yaw: 8, hyaw: 42, hn: [20, 25, 10], w: 52, hf: [-13, 33, -10], wf: -62, fn: [17, 0, 0], ff: [-14, 1, 20], ha: -8 });
const DEEP = P({ hip: [-4, 20], lean: 26, curl: 6, yaw: 44, hyaw: 40, hn: [-10, 38, 14], w: 262, hf: [-6, 46, -10], wf: 238, fn: [9, 0, 0], ff: [-14, 1, 30], ha: -16 });
const LEVEL = P({ hip: [-6, 28], lean: 2, curl: 0, yaw: 60, hyaw: 44, hn: [-11, 34, 13], w: 92, hf: [17, 42, -2], wf: 140, fn: [13, 2, -14], ff: [-11, 0, 0] });
// new. The stoop: down on his haunches, his blades and his cape laid back; and off, flat, at the height of a man's breast
const PERCH = (o = {}) => P({ hip: [-6, 14], lean: 52, curl: 4, yaw: 48, hyaw: 42, hn: [-8, 40, 16], w: 212, hf: [29, 43, -9], wf: 164, fn: [7, 0, 0], ff: [-15, 1, 40], ha: -44, ...o });
const GLIDE = (i, o = {}) => { const q = Math.sin(i * 1.3); return P({ air: true, hip: [-12, 40 + q * 0.8], lean: 82, curl: -6, yaw: 40, hyaw: 40, hn: [22, 34 - q, 18], w: 96 + q * 3, hf: [2, 57 + q, -14], wf: 248 - q * 5, fn: [-46, 39, 96], ff: [-50, 43, 98], ha: -14, hold: 'up', pall: { z: -5, pl: 10, dx: -8, top: [[-60, 70 + q * 4], [-50, 72 + q * 3], [-36, 71 + q * 1.4], [-20, 67], [-4, 60]], end: [[-51, 66 + q * 3], [-65, 60 + q * 5], [-51, 58 + q * 3]], low: [[-57, 50 + q * 4], [-44, 50 + q], [-4, 47]] }, ...o }); };
const TIRED = (o = {}) => P({ hip: [1, 22], lean: 36, curl: 14, yaw: 40, hyaw: 36, hn: [21, 17, 12], w: 20, hf: [14, 21, -5], wf: 8, fn: [12, 0, 0], ff: [-12, 0, 14], ha: 24, ...o });
// new. The sleeping hawk: his cape about him and his two blades crossed on it
const ROOST = { hip: [-3, 27], lean: 4, curl: 5, yaw: 40, hyaw: 38, hn: [9, 23, 17], w: 126, hf: [28, 24, 10], wf: 187, bare: 1, mantle: 1, fn: [6, 0, 0], ff: [-7, 0, 0], ha: 7 };
export const POSES = { IDLE: P(), BACK, COIL, DEEP, PERCH: PERCH(), GLIDE: GLIDE(0), ROOST: P(ROOST) };
const W8 = march(P, { adv: 4, dur: 4, h: 32, x0: 8.6, turn: 6, hipTurn: 5, lift: [4.6, 5.6, 2.8], each: (i, { b, late, s }) => ({ lean: 5, curl: 3, hn: [14 - s * 1.2, 31.6 + late * 0.9, 13], w: 74 + late * 3, hf: [15 + s * 1.2, 38.6 + late * 0.8, -1], wf: 156 - late * 3, ha: -b, hy: late * 0.5 }) }).frames.map((q) => [4, q.p, { go: 4.8 }]);
export const CLIPS = {
  idle: breath((d, l, i) => P({ hip: [-d * 0.5, 33 - d], curl: 2 + d * 1.4, hn: [15 + l * 0.4, 32.6 - l, 12], hf: [16, 39.8 - l * 0.8, 0], w: 78 - l * 3, wf: 158 + l * 3, ha: d * 2 - 1, hyaw: 40 + (i === 3 ? 8 : 0) })),
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  jump: { keys: [[6, P({ hip: [-1, 23], lean: 16, curl: 8, hn: [4, 30, 14], w: 20, ...OUTF, fn: [9, 0, 0], ff: [-10, 0, 14], ha: 0 }), {}], [8, P({ air: true, hip: [0, 34], lean: 6, curl: 0, hn: [14, 48, 12], w: 130, hf: [12, 52, -4], wf: 170, fn: [10, 9, 8], ff: [-8, 4, 46], ha: -6 }), {}], [8, P({ air: true, hip: [0, 34], lean: -2, curl: 3, hn: [-4, 48, 14], w: 236, hf: [4, 52, -8], wf: 220, fn: [10, 4, -10], ff: [-7, 7, 20], ha: 6 }), {}]] },
  land: { keys: [[4, P({ hip: [0, 23], lean: 18, curl: 8, hn: [15, 26, 13], w: 62, hf: [14, 32, -2], wf: 130, fn: [10, 0, 0], ff: [-10, 0, 10], ha: 10 }), {}], [6, P({ hip: [0, 29.4], lean: 7, hn: [15, 30, 13], w: 72 }), {}]] },
  // the one down across him; held; and the other up after it
  cross: { keys: [[5, P({ hip: [-2, 32], lean: -1, yaw: 50, hn: [4, 46, 13], w: 160, hf: [17, 40, -1], wf: 130 }), {}], [5, P({ ...BACK, hip: [-4.6, 30], w: 228 }), {}], [12, BACK, { tell: ['glint', 15] }], [3, P({ hip: [1, 31.6], lean: 3, yaw: 42, hyaw: 44, hn: [6, 58, 12], w: 176, hf: [12, 38, -5], wf: 90, fn: [17, 4, -14], ff: [-10, 0, 0] }), {}],
    [3, P({ hip: [5, 30], lean: 14, curl: 1, yaw: 4, hyaw: 42, hn: [28, 45, 9], w: 112, hf: [0, 34, -10], wf: 40, fn: [20, 0, 0], ff: [-13, 1, 18], ha: -6 }), { go: 6, hit: { s0: -10, from: 0.55 }, sm: wisp(NW) }], [3, P({ hip: [6, 28], lean: 19, curl: 3, yaw: -2, hyaw: 40, hn: [28, 30, 9], w: 74, hf: [-4, 30, -10], wf: 6, fn: [20, 0, 0], ff: [-13, 1.4, 22], ha: -8 }), { go: 5, hit: { s0: -10, from: 0.4 }, sm: wisp({ ...NW, from: 0.05 }) }],
    [5, P({ ...COIL, hip: [5, 27.4] }), { ev: 'again', pt: [0, 0] }], [11, COIL, { tell: ['glint', 13], at: [-40, 22] }], [3, P({ hip: [5, 28], lean: 14, curl: 3, yaw: 28, hyaw: 42, hn: [16, 27, 11], w: 60, hf: [10, 25, -5], wf: 34, fn: [18, 1, -4], ff: [-14, 1, 20], ha: -6 }), {}],
    [3, P({ hip: [7, 30], lean: 11, yaw: 58, hyaw: 42, hn: [4, 28, 13], w: 30, hf: [28, 38, 0], wf: 100, fn: [20, 0, 0], ff: [-13, 1, 20] }), { go: 4, hit: { far: true, s0: -10, from: 0.5 }, sm: wisp(FW) }], [4, P({ hip: [7, 33], lean: -3, curl: -3, yaw: 66, hyaw: 42, hn: [-1, 30, 13], w: 14, hf: [25, 55, 0], wf: 146, fn: [20, 0, 0], ff: [-13, 1.4, 22], ha: 8 }), { go: 4, hit: { far: true, s0: -10, from: 0.3 }, sm: wisp({ ...FW, from: 0.15 }) }],
    [8, P({ hip: [6, 33], lean: -5, curl: -3, yaw: 62, hn: [1, 30, 13], w: 20, hf: [19, 58, 0], wf: 166, fn: [20, 0, 0], ff: [-13, 0.6, 14], ha: 8 }), {}], [7, P({ hip: [3, 32], lean: 1, yaw: 50, hn: [9, 32, 13], w: 50, hf: [18, 47, 0], wf: 162, fn: [15, 1.6, -8], ff: [-11, 0, 0] }), {}], [5, P({ hip: [1, 32.6], lean: 1 }), {}]] },
  // down on his heels with both blades back; and over, with both of them before him
  vault: { keys: [[5, P({ hip: [-2, 28], lean: 12, curl: 4, yaw: 44, hn: [6, 34, 14], w: 20, hf: [8, 42, -5], wf: 230, fn: [8, 0, 0], ff: [-10, 0, 10], ha: -4 }), {}], [6, P({ ...DEEP, hip: [-5, 18.6] }), {}], [18, DEEP, { tell: ['heavy', 21] }], [3, P({ hip: [0, 30], lean: 24, yaw: 42, hyaw: 40, hn: [2, 46, 14], w: 236, hf: [4, 52, -8], wf: 216, fn: [10, 2, 10], ff: [-14, 2, 44], ha: -14 }), {}],
    [4, P({ air: true, hip: [2, 47], lean: 10, curl: -3, yaw: 40, hyaw: 40, hn: [4, 72, 13], w: 206, hf: [6, 74, -5], wf: 190, fn: [12, 26, 6], ff: [-8, 24, 60], ha: 4 }), { go: 13 }], [4, P({ air: true, hip: [4, 45], lean: 16, curl: 2, yaw: 34, hyaw: 40, hn: [14, 70, 12], w: 168, hf: [16, 70, -4], wf: 158, fn: [18, 24, -6], ff: [-6, 22, 50], ha: 8 }), { go: 12 }],
    [3, P({ hip: [6, 28], lean: 24, curl: 5, yaw: 20, hyaw: 40, hn: [30, 46, 11], w: 100, hf: [30, 47, -2], wf: 104, fn: [19, 0, 0], ff: [-13, 1, 24], ha: -4 }), { go: 7, hit: [10, -66, 64, 34], sm: wisp({ ...NW, th: 4, gap: 1.2 }), ev: 'fell', pt: [30, 0] }], [4, P({ hip: [7, 23], lean: 32, curl: 8, yaw: 14, hyaw: 38, hn: [31, 25, 11], w: 70, hf: [30, 29, -2], wf: 76, fn: [19, 0, 0], ff: [-14, 1.4, 30], ha: 0 }), { hit: [12, -54, 61, 34], sm: wisp({ ...NW, th: 4, gap: 1.2, from: 0.05 }) }],
    [9, P({ hip: [6, 22], lean: 33, curl: 11, yaw: 20, hyaw: 36, hn: [28, 21, 12], w: 62, hf: [25, 26, -3], wf: 74, fn: [19, 0, 0], ff: [-14, 1, 26], ha: 12 }), {}], [7, P({ hip: [3, 29], lean: 14, curl: 6, yaw: 30, hn: [20, 28, 13], w: 70, hf: [18, 36, -1], wf: 120, fn: [14, 1.6, -8], ff: [-11, 0, 8], ha: 6 }), {}], [5, P({ hip: [1, 32], lean: 3 }), {}]] },
  // at his hip, level; and all his weight behind it
  riposte: { keys: [[5, P({ hip: [-3, 31], lean: 0, yaw: 50, hn: [4, 33, 13], w: 88, hf: [17, 41, -1], wf: 150 }), {}], [5, P({ ...LEVEL, hip: [-7, 27] }), {}], [13, LEVEL, { tell: ['glint', 16] }], [3, P({ hip: [0, 28.6], lean: 8, yaw: 44, hyaw: 44, hn: [0, 34, 13], w: 91, hf: [14, 42, -4], wf: 170, fn: [18, 3, -12], ff: [-12, 0, 0] }), {}],
    [3, P({ hip: [8, 26], lean: 20, yaw: -6, hyaw: 42, hn: [30, 34, 9], w: 90, ...OUTF, fn: [24, 0, 0], ff: [-16, 1, 20], ha: -8 }), { go: 5, hit: [40, -47, 36, 12], sm: dart(20, 4) }], [5, P({ hip: [9, 25.4], lean: 22, yaw: -10, hyaw: 42, hn: [31, 33.4, 9], w: 90, ...OUTF, fn: [24, 0, 0], ff: [-16, 1.4, 24], ha: -10 }), { go: 4, hit: [41, -46, 36, 12], sm: dart(12, 3) }],
    [8, P({ hip: [7, 26.6], lean: 17, curl: 3, yaw: 8, hn: [25, 29, 11], w: 78, hf: [-4, 38, -11], wf: 236, fn: [24, 0, 0], ff: [-16, 1, 18], ha: -4 }), {}], [7, P({ hip: [3, 30.6], lean: 7, yaw: 28, hn: [18, 31, 12], w: 76, hf: [8, 40, -4], wf: 190, fn: [15, 1.6, -8], ff: [-12, 0, 0] }), {}], [5, P({ hip: [1, 32.4], lean: 2 }), {}]] },
  // back out of the way of it, over his heels
  shy: { keys: [[2, P({ hip: [-2, 27], lean: 14, curl: 5, hn: [14, 30, 13], w: 60, ...OUTF, fn: [7, 0, 0], ff: [-8, 0, 8], ha: 2 }), {}], [3, P({ air: true, hip: [-6, 34], lean: -13, curl: -2, yaw: 46, hn: [18, 40, 12], w: 96, hf: [16, 46, -2], wf: 128, fn: [10, 9, -26], ff: [-9, 3, 20], ha: -4 }), { go: -15 }], [3, P({ air: true, hip: [-6, 37], lean: -9, curl: 2, yaw: 46, hn: [19, 42, 12], w: 100, hf: [17, 48, -2], wf: 134, fn: [8, 12, -20], ff: [-11, 8, 10], ha: 0 }), { go: -15 }], [3, P({ air: true, hip: [-3, 34], lean: 2, curl: 5, hn: [18, 38, 12], w: 90, hf: [16, 44, -2], wf: 142, fn: [8, 5, -8], ff: [-12, 3, 0], ha: 2 }), { go: -14 }], [5, P({ hip: [-1, 25], lean: 18, curl: 9, hn: [16, 27, 13], w: 72, hf: [16, 34, -1], wf: 146, fn: [10 - HOP, 0, 0], ff: [-11 - HOP, 0, 8], ha: 6 }), { ev: 'set', pt: [0, 0] }], [5, P({ hip: [0, 30.6], lean: 6, fn: [8 - HOP, 0, 0], ff: [-7.4 - HOP, 0, 0] }), {}]] },
  stoop: { keys: [[6, P({ hip: [-3, 27], lean: 16, curl: 6, yaw: 46, hn: [0, 32, 14], w: 320, hf: [6, 42, -8], wf: 226, fn: [7, 0, 0], ff: [-11, 0, 14], ha: -6 }), {}], [5, PERCH({ hip: [-7, 12.8], w: 218, wf: 170 }), {}], [14, PERCH(), { tell: ['heavy', 26], at: [22, 40] }], [12, PERCH({ hip: [-7, 13.2], lean: 54, hn: [-8.6, 39, 16], hf: [28.4, 42, -9], w: 215, wf: 167 }), {}], [3, P({ hip: [2, 26], lean: 62, curl: -2, yaw: 42, hyaw: 40, hn: [6, 30, 19], w: 274, hf: [8, 44, -12], wf: 252, fn: [2, 0, 20], ff: [-22, 1, 56], ha: -46 }), { go: 6, ev: 'off', pt: [-14, 0] }]] },
  glide: { loop: 1, keys: [0, 1, 2, 3].map((i) => [4, GLIDE(i), { go: 22, hit: [-6, -64, 64, 25] }]) },
  spent: { keys: [[4, P({ hip: [2, 27], lean: 30, curl: 4, yaw: 30, hyaw: 40, hn: [24, 34, 12], w: 60, hf: [24, 44, -4], wf: 100, fn: [16, 3, -20], ff: [-6, 4, 30], ha: -8 }), { ev: 'land', pt: [14, 0] }], [6, TIRED({ hip: [6, 19], lean: 44, fn: [17, 0, 0] }), {}], ...[0, 1, 2, 3].map((i) => [10, TIRED({ hip: [1, 22 + (i % 2) * 1.6], lean: 36 - (i % 2) * 4, ha: 24 - (i % 2) * 6 }), i % 2 ? {} : { ev: 'pant' }]), [7, P({ hip: [0, 29], lean: 14, curl: 7, hn: [17, 27, 13], w: 50, hf: [15, 32, -2], wf: 110, ha: 8 }), {}]] },
  // asleep on its perch, for all you can do to it
  ...guards(P, ROOST, { at: [6, 0], into: P({ hip: [-1, 30], lean: 3, curl: 3, hn: [13, 28, 15], w: 122, hf: [21, 32, 6], wf: 196, mantle: 1, ha: 2 }), hit: { hip: [-8, 26], lean: -5, ha: 2, hn: [3, 24, 17], hf: [23, 25, 10], w: 120, wf: 181 }, hit2: { hip: [-6, 26.6], lean: 0, ha: 5 } }),
  hurt: { keys: [[4, P({ hip: [-4, 31.6], lean: -18, curl: -9, yaw: 62, hyaw: 32, hn: [2, 44, 14], w: 170, hf: [15, 49, -8], wf: 148, fn: [9, 5, -24], ff: [-9, 0, 0], ha: -18 }), {}], [5, P({ hip: [-5, 29.6], lean: -7, curl: 0, yaw: 54, hyaw: 34, hn: [6, 34, 14], w: 120, hf: [14, 40, -6], wf: 130, fn: [7, 0, 0], ff: [-12, 0, 0], ha: -4 }), {}], [4, P({ hip: [-2, 31], lean: 8, curl: 6, hn: [13, 30, 13], w: 78, fn: [8, 0, 0], ff: [-9.6, 0, 0], ha: 8 }), {}]] },
  // killed: both wings out, once, as if there were still air under them
  death: { keys: [[5, P({ hip: [-4, 31], lean: -19, curl: -10, yaw: 60, hyaw: 32, hn: [0, 48, 14], w: 180, hf: [15, 48, -8], wf: 150, fn: [10, 5, -24], ff: [-8, 0, 0], ha: -20 }), {}], [7, P({ hip: [-4, 17], lean: 14, curl: 12, yaw: 40, hyaw: 34, hn: [15, 18, 13], w: 40, hf: [14, 22, -5], wf: 40, fn: [8, 0, 0], ff: [-18, 1, 62], ha: 22 }), { ev: 'knee', pt: [0, 0] }], [12, P({ hip: [-4, 18], lean: -8, curl: -6, yaw: 24, hyaw: 36, hn: [-13, 41, 16], w: 236, hf: [21, 45, -10], wf: 132, fn: [8, 0, 0], ff: [-18, 1, 62], ha: -22 }), {}],
    [5, P(dead({ hip: [-4, 13], lean: 44, curl: 12, yaw: 44, hyaw: 36, hn: [20, 16, 15], hf: [20, 18, -9], wf: null, fn: [-16, 1, 66], ff: [-20, 1, 66], ha: 14, floorW: [6, 13, 58, 15], floorF: [30, 16, 100, -8] })), {}], [4, P(dead({ hip: [-6, 7], lean: 82, curl: 4, yaw: 40, hyaw: 48, hn: [-2, 6, 15], hf: [38, 5, -9], wf: null, legs: { n: [[-8, 4.8, 5], [-21, 3.6, 6], 160], f: [[-21, 4.4, -7], [-35, 3.2, -9], 172] }, fn: [0, 0, 0], ff: [0, 0, 0], ha: 8, floorW: [46, 4, 88, 18], floorF: [14, 10, 62, -12] })), { ev: 'heap', pt: [14, 0] }],
    [34, P(dead({ hip: [-6, 6.4], lean: 87, curl: 2, yaw: 34, hyaw: 50, hn: [-3, 3, 15], hf: [38, 4, -9], wf: null, legs: { n: [[-8, 4.6, 5], [-21, 3.4, 6], 160], f: [[-21, 4.4, -7], [-35, 3.2, -9], 172] }, fn: [0, 0, 0], ff: [0, 0, 0], ha: 6, pall: OVER, floorW: [50, 3, 90, 18], floorF: [14, 9, 66, -12] })), {}]] },
};
starred(RIG, CLIPS, TIPW); lull(CLIPS.vault, { 6: 0.8, 7: 0.8, 8: 0.5 });
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS);
