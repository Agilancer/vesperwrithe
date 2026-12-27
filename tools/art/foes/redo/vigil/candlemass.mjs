// Candlemas: a chapel's plate of white porcelain, gilt at every edge, under a kettle hat with three candles burning on it; wine-red below, a little
// gold lamp at his hip, and a censer on a staff that he carries as the cross is carried, and swings as nothing in a church is.
import { guard, V3, PAL, M, GD, clamp, lerp, step, lum, mat, HEADS, SKIRT, CAPE, fold, FG, haft, flatOf, S, VOID, cuirass, gorget, metal, nq, plates, make, march, backOf, breath, guards, dead, grid, VK, VP, BE, PH } from './_men.mjs'; import { wisp, pall, starred, pointOf } from '../soldiery/_wisp.mjs'; import { drills, between, onFace, MEDAL, disc, lathe } from './_drill.mjs';
const { add } = V3, PO = [VP[0], VP[1], VP[2], VP[3], VP[4], VP[5]], MP = mat(PO, 3, [0.18, 0.62, 0.94]), G5 = [GD[1], GD[2], GD[3], GD[4], GD[5]], T = [GD[1], GD[2], GD[4]], EM = BE.ember, CR0 = PAL.ARMS.crimson, WI = mat(CR0, 1, [0.1, 0.5, 0.94]), CP = mat(CR0, 0, [0.12, 0.74, 1.1]), NV = PAL.BOSSES_3.blued, WAX = [BE.grot[5], BE.grot[6], BE.grot[7]];
HEADS.candlemass = { rise: 9, px: `
  .........uvw..........
  .........uvw..........
  .........uvw..........
  .........uvw..........
  .........uvw..........
  .........uvw..........
  .........uvw..........
  ...vw....uvw.....vw...
  ...vw....uvw.....vw...
  ...vw....uvw.....vw...
  ...vw..ABuvwDEC..vw...
  ...vw.ABCDDEEEEC.vw...
  ..tTTTBCCDDDEEEDTTTt..
  ..tTTTTTTTTTTTTTTTTt..
  ....ttAABBBBCCCCCt....
  .....ABCDDDDDDEEE.....
  .....ABCDTTTTTTTTT....
  .....ABCDT###FG###....
  .....ABCDDTTTTTTTE....
  .....ABBCDDDDTDEEE....
  .....AABBCCCDTDDDE....
  ......AAABBBCTCCD.....
  .......tttttTTTT......
  ........######........` };
const LOOK = { id: 'candlemass', skin: PAL.HERO.skin, hat: [VP[1], VP[2], VP[3], VP[4], VP[5]], trim: [GD[4], GD[2]], ink: { '#': VOID, u: WAX[0], v: WAX[1], w: WAX[2], F: EM[3], G: EM[4] } };
// the three flames: p.lit how many still burn (the near one goes first, then the far, then the tall one), p.fl which way they lean, p.flare how high
const FLAME = [['..y..', '.yy..', '.yWy.', 'oyWyo', 'oyWyo', '.oyo.'], ['..y..', '..yy.', '.yWy.', 'oyWyo', 'oyWyo', '.oyo.'], ['...y.', '..yy.', '.yyW.', 'oyWyo', 'oyWWo', 'oyWyo', '.oyo.']], TALL = [['..y..', '..y..', '.yyy.', '.yWy.', 'oyWyo', 'oyWWo', 'oyWWo', 'oyWyo', '.oyo.'], ['...y.', '..yy.', '..yy.', '.yWy.', 'oyWyo', 'oyWWo', 'oyWWo', 'oyWyo', '.oyo.']], FC = { o: EM[3], y: EM[4], W: EM[5] }, REEK = [['.a.', 'a..', 'ab.', '.b.'], ['a..', '.a.', '.b.', 'b..']], RC = { a: PH.grey[4], b: PH.grey[3] };
const WICK = [[10.5, -8.6], [18, -3.6], [4, -3.6]];   // the tall one, the one before him, the one behind
const candles = (c) => { const p = c.p, h = c.head, n = p.lit ?? 3; if (!h) return; for (let i = 0; i < 3; i++) { const [q, r] = WICK[i], [x, y] = h.pt(q, r); if (i < n) { const im = grid((p.flare ? TALL : FLAME)[((p.fl || 0) + i) % (p.flare ? 2 : 3)], FC); c.V.sprite(im, Math.round(x - 2.5), Math.round(y - im.h + 1), 9, FG.small); } else if (p.reek === i || p.reek === 9) { const im = grid(REEK[(p.fl || 0) % 2], RC); c.V.sprite(im, Math.round(x - 1.5), Math.round(y - im.h - 1), 9, FG.small); } } };
// the censer: a gilt lantern on a staff, its fire seen through its ribs. p.heat 0..1
const AT = 36, CR = [[-8, 1.7], [-7, 3.2], [-5.6, 3.2], [-5.2, 4.4], [-2.6, 6.6], [-0.6, 7.6], [0.8, 7.6], [2.6, 7], [6, 5.6], [8.6, 3.4], [9.4, 3.4], [10.4, 1.6], [11.6, 1.4], [12.6, 2.6], [14, 2.6], [15.2, 0.6]];
export const censer = (c, h, U, p) => { const heat = p.cold ? 0 : p.heat ?? 0.5, F = heat <= 0 ? [VOID, GD[0]] : [EM[clamp(Math.round(1 + heat * 2), 0, 5)], EM[clamp(Math.round(2.4 + heat * 2.6), 1, 5)]];
  haft(c, h, U, -(p.foot || 22), AT - 7, 1.5, (v, d) => NV[clamp(2 + step(v, [0.2, 0.66]) + (d || 0), 1, 5)], { wrap: [[-(p.foot || 22), -(p.foot || 22) + 3, M.gold], [-4, 4, M.hide], [12, 14, M.gold], [AT - 12, AT - 9, M.gold]] });
  lathe(c, h, U, CR.map(([a, r]) => [AT + a * 1.15, r * 1.18]), (v, a0, t) => { const a = (a0 - AT) / 1.15, g = (d = 0) => GD[clamp(1 + step(v, [0.02, 0.34, 0.62, 0.86]) + d, 0, 5)]; if (a > -0.9 && a < 1) return g(1); if (a >= 1 && a < 8.4) { const w = Math.abs(t), rib = w < 0.14 || (w > 0.56 && w < 0.74) || w > 0.95 || (a > 4.4 && a < 5.2); return rib ? g() : F[a < 3.4 && w < 0.6 ? 1 : 0]; } if (a > -4.6 && a < -1.4 && Math.abs(t) > 0.34 && Math.abs(t) < 0.5) return g(-1); return g(); }, FG.prop, 1); };
// what comes down with it in the last stroke of compline: light, low along the flags both ways, in tongues. t: 0 as it lands, 1 as it goes
const TONGUE = [[-60, 3], [-53, 4], [-45, 4.4], [-39, 6], [-31, 5], [-24, 8], [-15, 7], [-8, 11], [1, 9], [9, 12], [16, 7], [23, 9.4], [31, 5.4], [38, 7], [46, 4.6], [52, 5], [59, 3]];
const RING = (x0, k, t) => () => (Q) => { const put = (X, y, c) => { const u = Math.round(x0 + X) + Q.ox, v = Q.oy - 1 - y; if (u < 0 || v < 0 || u >= Q.w || (Q.img.d[v * Q.w + u] && Math.abs(X) < 22)) return; Q.img.d[v * Q.w + u] = c; };
  for (const [a, h0] of TONGUE) { const X = a * k, d = Math.min(1, Math.abs(a) / 60), h = Math.round(t ? h0 * (0.34 + 0.4 * d) + (d > 0.5 ? 1 : 0) : h0), w = 2.4 + h0 * 0.34, s = Math.sign(a) || 1; for (let y = 0; y < h; y++) { const q = y / h, half = w * (1 - q) ** 0.8, cx = X + s * q * q * (2 + h * 0.4); for (let x = Math.ceil(cx - half); x <= cx + half; x++) put(x, y, q < 0.26 ? EM[5] : q < 0.62 && Math.abs(x - cx) < half * 0.7 ? EM[4] : EM[3]); } } if (!t) for (let X = -50; X <= 50; X++) put(X, 0, EM[5]); else for (let X = -56; X <= 56; X++) put(X, 0, EM[4]); };
const DARK = mat([VOID, VP[0], VP[0], VP[1], VP[1], VP[2]], 1, [0.3, 0.8, 1.1]), DOME = (q, R) => { const t = q.q, v = nq(q); if (t < 0.3) return metal(R, v, -1); if (Math.abs(t - 0.4) < 0.045) return R[1]; if (t > 0.445 && t < 0.52) return GD[lum(v) > 0.3 ? 4 : 2]; if (t > 0.84) return GD[lum(v) > 0.4 ? 5 : lum(v) > 0 ? 3 : 2]; return metal(R, v, 0); };
const HEM = [0, 0, 0, GD[2], GD[4]], PALL = pall(CP, [2.2, GD[4], GD[2]]);
export const RIG = guard({ id: 'candlemass', k: VK, head: LOOK, neck: 3, headU: 3.4, headF: 1.4, neckS: DARK, weapon: censer, wlen: AT + 6, frame: [400, 290, 160, 236], trunk: cuirass(MP, T), build: { torso: 17.2, shr: 9.4, cw: 1.1, cd: 1.1, ww: 0.98, leg: 1.06, arm: 1.06, foot: 1.06 }, keep: [...EM],
  ...plates(PO, [GD[1], GD[2], GD[2], GD[3], GD[4], GD[5]], PH.black, { trimLegs: true, legG: 0.96, armG: 1, pauld: { n: 2, r: 6.6, up: -0.8, out: 1.4, paint: DOME }, tassets: false }), gripF: 1,
  cloth: [CAPE('cape', { a0: 90, a1: 240, rs: 9.6, len: 37, flare: 2.4, behind: 8, paint: fold(CP, { both: 1, pl: 1.7, hem: [2.2, HEM] }) }),
    SKIRT('skirt', { a0: -150, a1: 150, n: 12, kn: 6, bias: 3, u: 2.8, rf: 6.2, rs: 7.6, len: 22, flare: 0.9, rag: (a) => { const t = (a * 5.5) % 1; return Math.abs(t - 0.5) * 9; }, paint: fold(WI, { pl: 1.7, dv: 0.1, hem: [1.4, HEM] }) }),
    MEDAL('lamp', { at: [3.4, -4.6, 7.6], len: 7, link: [GD[1], GD[3]], end: disc(G5, [EM[1], EM[3]], 4.2) })],
  over: (c) => { gorget(DARK, { T })(c); }, after: (c) => { candles(c); PALL(c); },
  stand: { hip: [0, 33], lean: 2, curl: 2, yaw: 42, hyaw: 40, hn: [13, 27, 13], w: 146, both: 13, wr: 0, pn: [-1, 0.35, 0.3], fn: [8, 0, 0], ff: [-7.4, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
const TIP = [AT + 15, 0], AIR = [GD[2], GD[4], GD[5]], D = drills(P, { at: TIP, R: AIR, bite: 0, go: 5, tw: { 'crush.tell': { w: 246, hn: [-14, 47, 13] }, 'crush.coil': { w: 253, hn: [-14.6, 46.4, 13] } } }, RIG);
// new. Compline: the mace set up before him, and his candles going out; at the third it comes down
const PRAY = (o = {}) => P({ hip: [-2, 33], lean: -3, curl: -1, yaw: 40, hyaw: 40, hn: [11, 46, 14], w: 178, both: -11, fn: [9, 0, 0], ff: [-8, 0, 0], ha: 2, ...o });
const KNEEL = { hip: [-4, 17], lean: 8, curl: 8, yaw: 40, hyaw: 38, hn: [15, 33, 13], w: 180, both: -11, fn: [9, 0, 0], ff: [-19, 1, 62], ha: 8, hy: 3, flare: 1, heat: 0.9 };
export const POSES = { IDLE: P(), PRAY: PRAY() };
const W8 = march(P, { adv: 4, dur: 4, h: 31.8, x0: 8.8, turn: 6, hipTurn: 5, lift: [4.6, 5.6, 2.8], each: (i, { b, late, s }) => ({ lean: 5, curl: 3, hn: [13 - s * 0.9, 26.4 + late * 1.1, 13], w: 146 + late * 2 + s, ha: -b, hy: late * 0.6 }) }).frames.map((q) => [5, q.p, { go: 4.8 }]);
const SLAM = { hip: [6, 25], lean: 26, curl: 7, yaw: 24, hyaw: 38, hn: [27, 22.6, 10], w: 64, both: -12, fn: [21, 0, 0], ff: [-14, 1, 26], ha: 0, lit: 0 };
export const CLIPS = {
  idle: breath((d, l) => P({ hip: [-d * 0.5, 32.8 - d], curl: 2 + d * 1.4, hn: [13 + l * 0.3, 26.8 - l, 13], w: 146 - l * 2, ha: d * 2, heat: 0.4 + d * 0.3 })),
  walk: { loop: 1, raw: W8 }, back: backOf(W8), ...between(P, { both: 13 }),
  crush: D.crush(), toll: D.toll(), hook: D.hook(),
  compline: { keys: [[7, P({ hip: [-1, 32], lean: 0, yaw: 44, hn: [13, 40, 13], w: 164 }), {}], [12, PRAY({ hip: [-2, 32], hn: [11, 44, 14] }), { tell: ['heavy', 38] }], [11, PRAY({ hn: [10, 49, 14], lit: 2, reek: 2 }), { ev: 'snuff', pt: [-6, 98] }], [11, PRAY({ hip: [-3, 33.4], lean: -6, hn: [12, 53, 14], w: 182, lit: 1, reek: 1, ha: 4 }), { ev: 'snuff', pt: [10, 98] }], [5, PRAY({ hip: [-4, 33.6], lean: -9, curl: -3, hn: [13, 58, 14], w: 190, lit: 0, reek: 0, ha: 6 }), { ev: 'snuff', pt: [2, 108] }],
    [3, P({ hip: [3, 31], lean: 8, yaw: 24, hyaw: 42, hn: [20, 56, 12], w: 146, both: -12, fn: [18, 4, -14], ff: [-11, 0, 0], lit: 0 }), { go: 4 }], [4, P({ ...SLAM, heat: 1 }), { go: 5, hit: [-24, -12, 124, 12], sm: RING(38, 1, 0), ev: 'ring', pt: [46, 0] }], [4, P({ ...SLAM, hip: [6, 24.6], heat: 0.8 }), { hit: [-28, -8, 132, 8], sm: RING(38, 1.08, 1) }], [9, P({ ...SLAM, hip: [5.6, 24.4], lean: 28, heat: 0.4, reek: 9 }), {}]] },
  // his own light is out: he leans on the staff of it, and the candles come up again, one, two, three
  spent: { keys: [[7, P({ hip: [4, 26], lean: 20, curl: 8, hn: [22, 28, 12], w: 60, fn: [17, 0, 0], ff: [-13, 1, 20], lit: 0, heat: 0.2, ha: 12 }), {}], ...[0, 0, 1, 1, 2, 3].map((n, i) => { const q = i % 2; return [9, P({ hip: [1, 21.6 - q], lean: 27 + q * 2, curl: 14 + q * 2, yaw: 40, hyaw: 36, hn: [22, 22.6 - q, 12], w: 63, both: -13, fn: [17, 0, 0], ff: [-12, 1, 44], ha: 24 - i * 2, lit: n, reek: n ? undefined : 9, heat: 0.1 + n * 0.12 }), n && [0, 0, 1, 1, 2, 3][i - 1] !== n ? { ev: 'light', pt: [6, 92] } : {}]; }), [7, P({ hip: [0, 31], lean: 8, curl: 4, hn: [15, 36, 13], w: 162 }), {}]] },
  // new. Down on one knee, the mace on end before him, and his candles burning as high as they will
  ...guards(P, KNEEL, { at: [15, 0], into: P({ hip: [-2, 27], lean: 6, curl: 5, hn: [15, 38, 13], w: 172, fn: [9, 0, 0], ff: [-14, 1, 34], ha: 4, hy: 2 }), hit: { hip: [-9, 16.4], lean: 0, hn: [11, 32, 13], w: 184, ha: 4, heat: 1 }, hit2: { hip: [-7, 16.6], lean: 4, hn: [13, 32.6, 13], w: 182, ha: 8 } }),
  // killed: on his knees at the staff of it; they go out; and he lies as they lie on the tombs, with it down the length of him
  death: { keys: [[5, P({ hip: [-4, 31], lean: -18, curl: -9, yaw: 60, hyaw: 32, hn: [9, 44, 14], w: 166, both: undefined, hf: [15, 48, -8], handF: 'open', fn: [10, 5, -24], ff: [-8, 0, 0], ha: -20, lit: 3 }), {}], [9, P({ ...KNEEL, flare: 0, lean: 14, curl: 12, ha: 20, lit: 2, reek: 2, heat: 0.4 }), { ev: 'knee', pt: [0, 0] }], [10, P({ ...KNEEL, flare: 0, lean: 18, curl: 14, ha: 24, hn: [14, 31, 13], lit: 1, reek: 1, heat: 0.2 }), { ev: 'snuff', pt: [16, 70] }],
    ...onFace(P, { x: -15, all: { lit: 0, cold: 1 }, b: { hy: 4 }, c: { hy: 4 }, w: [[20, 26, 40, 14], [30, 6, 85, 14], [33, 5, 85, 14]], hn: [22, 3, 15], pall: { z: 19, pl: 10, dx: 5, side: 1, top: [[-34, 5], [-24, 8], [-11, 11], [0, 11]], low: [[-34, 1], [-12, 3], [0, 6]] } })] },
};
starred(RIG, CLIPS, TIP);
for (const [n, C] of Object.entries(CLIPS)) { const K = C.keys || C.raw; if (K) K.forEach((q, i) => { if (q[1].fl === undefined) q[1].fl = i; }); }
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS);
