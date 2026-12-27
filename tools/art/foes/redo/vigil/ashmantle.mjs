// The Ash Mantle: a foundry's stove that somebody put a man in. Soot-grey plate edged in hot iron, a pot of a helm with a chimney on it and three
// lit slits for a face, a red apron, a mantle burnt at its hem; and a coal-hammer, one face of which is never cold.
import { guard, V3, PAL, M, GD, STEEL, HIDE, clamp, lerp, step, lum, mat, HEADS, SKIRT, CAPE, fold, FG, haft, flatOf, board, S, VOID, cuirass, gorget, metal, nq, plates, make, march, backOf, breath, guards, dead, grid, headAt, VK, BE, PH } from './_men.mjs'; import { wisp, pall, starred, pointOf } from '../soldiery/_wisp.mjs'; import { drills, between, onFace, afoot, sparks } from './_drill.mjs'; import { Img } from '../../../px.mjs';
const { add } = V3, AS = PH.grey, MA = mat(AS, 3, [0.2, 0.7, 0.96]), EM = BE.ember, HOT = [EM[1], EM[2], EM[3]], TR = [AS[1], EM[1], EM[1], EM[2], EM[3], EM[4]], RD = mat(PH.blood, 2, [0.14, 0.66, 0.96]), CH = [PH.grey[0], PH.grey[1], PH.grey[2], PH.grey[3], PH.grey[4]], SOOT = mat(CH, 1, [0.16, 0.66, 0.96]), IR = [PH.plate[0], PH.grey[1], PH.grey[2], PH.plate[2], PH.plate[3], PH.plate[4]];
const POT = (a, b, c) => `
  .......tTTTT..........
  .......#####..........
  .......ABDEC..........
  .......ABDEC..........
  ......ABCDEDC.........
  .....ABCCDEEDC........
  ...ABBCCDDDEEEDC......
  ..tttTTTTTTTTTTTTT....
  ...ABBCCDDDDDDDEEC....
  ...ABCCDDDttttttttt...
  ...ABCCDDDt########...
  ...ABCCDDDt${a}...
  ...ABCCDDDt########...
  ...ABCCDDDt${b}...
  ...ABCCDDDt########...
  ...ABBCCDDt${c}...
  ...ABBCCDDt########...
  ...AABBCCDDttttttt....
  ....tttTTTTTTTTTT.....
  .....AABBBCCCBB.......`;
HEADS.ashmantle = { rise: 7, px: POT('FGGHHHHG', 'FGGHHHHG', 'FFGGHHGG') }; HEADS.ashcold = { rise: 7, px: POT('#ff#f#ff', 'f##ff##f', '##f#ff##') };
const LOOK = { id: 'ashmantle', skin: PAL.HERO.skin, hat: [AS[1], AS[2], AS[3], AS[4], AS[5]], trim: [EM[2], EM[1]], ink: { '#': VOID, F: EM[2], G: EM[3], H: EM[4], f: EM[0] } }, COLD = { ...LOOK, id: 'ashcold' };
// his shoulders: a dome in two laps, each with a lit lip, and a hot edge to it
const DOME = (q, R) => { const t = q.q, l = lum(nq(q)); if (Math.abs(t - 0.34) < 0.05 || Math.abs(t - 0.6) < 0.05) return R[1]; if ((t > 0.39 && t < 0.46) || (t > 0.65 && t < 0.72)) return R[l > 0.3 ? 5 : 3]; if (t > 0.8) return EM[l > 0.3 ? 2 : 1]; return metal(R, nq(q), 0); };
// the hammer: b ahead of the haft is its hot face, behind it the peen. p.heat 0..1: how hot
const AT = 34, HL = 11, HB = 9;
export const hammer = (c, h0, U, p) => { const h = p.slide ? [0, 1, 2].map((i) => h0[i] + U[i] * p.slide) : h0, W = flatOf(U, p.wr || 0), g = FG.prop, heat = p.cold ? 0 : p.heat ?? 0.5; haft(c, h, U, -(p.foot || 20), AT + 7, 1.35, M.brown, { wrap: [[-3, 3, M.hide], [AT - 9, AT - 7, S.dark]] });
  board(c, h, U, W, [[AT - 6, -HB], [AT - 6.6, 3], [AT - 6.6, HL + 2], [AT + 6.6, HL + 2], [AT + 6.6, 3], [AT + 6, -HB], [AT + 3.6, -HB - 3.4], [AT - 3.6, -HB - 3.4]], (a, b) => { const q = a - AT, e = b - (HL + 2), v = q / 6.6;
    if (b > HL - 2.4) return heat <= 0 ? IR[e > -1.2 ? 2 : 1] : EM[clamp(Math.round((e > -1.3 ? 3 : 2) + (heat - 0.5) * 3 + (v > 0.2 ? 0.4 : -0.3)), 1, 5)];
    if (b > HL - 3.6) return IR[0]; if (Math.abs(b - 3) < 0.7 || Math.abs(b + 5) < 0.7) return IR[1]; if (Math.abs(b - 4.4) < 0.7 || Math.abs(b + 3.6) < 0.7) return IR[v > 0 ? 5 : 4]; if (b < -HB) return IR[v > 0 ? 4 : 2];
    return IR[v > 0.62 ? 5 : v > -0.2 ? 3 : v > -0.74 ? 2 : 1]; }, { lift: 1.7 }); };
// what comes out of his chimney: one breath of it, narrow at the pot, going up and back and rolling over on itself as it goes
const PC = [AS[2], AS[3], AS[4], AS[5]], REEK = (ph, wd, n) => { const W = 40, H = 40, X = 32, Y = 37, B = [[X - 1, Y - 1, 1.9], [X - 1.6, Y - 2.6 - ph, 2.1]], im = new Img(W, H); for (let i = -2; i < 8; i++) { const s = (i + ph) / 7.4; if (s < 0) continue; if (s > 1) break; const r = (1.7 + s * 3.4) * (i % 2 ? 1.24 : 0.84) * (s > 0.84 ? 0.76 : 1); B.push([X - 1 - s * (6 + 9 * wd) - Math.sin(s * 5.6) * 2.4 + (i % 2 ? 1 : -1) * s * 1.6, Y - 1 - s * 21 * (n > 1 ? 1.2 : 1), r]); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let hit = null; for (let i = B.length - 1; i >= 0; i--) { const [bx, by, r] = B[i]; if (Math.hypot(x + 0.5 - bx, y + 0.5 - by) <= r) { hit = [(x + 0.5 - bx) / r, (y + 0.5 - by) / r]; break; } } if (!hit) continue; const v = hit[0] * 0.62 - hit[1] * 0.78; im.px(x, y, PC[v > 0.62 ? 3 : v > 0.05 ? 2 : v > -0.6 ? 1 : 0]); } return { im, X, Y }; };
const smoke = (c) => { const p = c.p, h = c.head, n = p.smk ?? 1; if (!h || !n || h.turn > 80 || h.turn < -80) return; const [x, y] = h.pt(9.5, -1), q = REEK(((p.puff || 0) % 3) / 3 * 2, p.wind ?? 1, n); c.V.sprite(q.im, Math.round(x - q.X), Math.round(y - q.Y), 4, FG.back); };
const HEM = [EM[1], EM[2]], PALL = pall(SOOT, [2.2, EM[2], EM[1]]);
export const RIG = guard({ id: 'ashmantle', k: VK, head: LOOK, bare: COLD, neck: 3.4, headU: 2.6, headF: 0.4, neckS: S.dark, weapon: hammer, wlen: AT + 5, frame: [400, 280, 160, 230], trunk: cuirass(MA, [AS[1], EM[1], EM[2]]), build: { torso: 17.4, shr: 9.6, cw: 1.14, cd: 1.14, ww: 1.02, wd: 1.04, leg: 1.12, arm: 1.1, foot: 1.14 }, keep: [...EM],
  ...plates(AS, TR, PH.black, { legG: 1, armG: 1.04, pauld: { n: 2, r: 7, paint: DOME }, tassets: false }), gripF: 1,
  cloth: [CAPE('cape', { a0: 88, a1: 244, rs: 10, len: 38, flare: 3, behind: 8, rag: (a) => { const t = (a * 5.4) % 1; return Math.abs(t - 0.5) * 9 * (0.6 + 0.4 * Math.sin(a * 17)); }, paint: fold(SOOT, { both: 1, pl: 1.7, hem: [2.2, [0, 0, 0, HEM[0], HEM[1]]] }) }),
    SKIRT('skirt', { a0: -150, a1: 150, n: 12, kn: 6, bias: 4.6, u: 2.8, rf: 6.4, rs: 7.8, len: 22, flare: 0.8, rag: (a) => { const t = (a * 5.5) % 1; return Math.abs(t - 0.5) * 6; }, paint: fold(RD, { pl: 1.8, dv: 0.08, hem: [1.6, [0, 0, 0, EM[1], EM[2]]] }) })],
  over: (c) => { gorget(MA, { T: [AS[1], EM[1], EM[2]] })(c); }, after: (c) => { smoke(c); PALL(c); },
  stand: { hip: [0, 32.4], lean: 5, curl: 4, yaw: 42, hyaw: 40, hn: [12, 27, 13], w: 128, both: 13, wr: 0, pn: [-1, 0.35, 0.3], fn: [8.4, 0, 0], ff: [-8, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
const TIP = [(AT + 1) * VK, HL * VK], AIR = [EM[1], EM[2], EM[3]], D = drills(P, { at: TIP, R: AIR, bite: 0, go: 5, tw: { 'crush.tell': { w: 246, hn: [-14, 47, 13] }, 'crush.coil': { w: 253, hn: [-14.6, 46.4, 13] } } }, RIG);
const LOW = P({ hip: [0, 26], lean: 40, curl: 15, yaw: 66, hyaw: 40, hn: [-10, 26, 9], w: -71.5, slide: 18, foot: 23, wz: 6, wr: 180, both: undefined, hf: [23, 13, -7], handF: 'fist', fn: [15, 0, 0], ff: [-17, 2, 32], ha: -14, heat: 1 }), HOTS = [EM[2], EM[3], EM[5]];
const BLOCK = { hip: [-4, 25], lean: 11, curl: 9, yaw: 46, hyaw: 42, hn: [13, 22, 13], w: 161, both: 14, fn: [9, 0, 0], ff: [-12, 0, 0], ha: 10, hy: -1, heat: 0.7 };
export const POSES = { IDLE: P() };
const W8 = march(P, { adv: 4, dur: 4, h: 31, x0: 9, turn: 6, hipTurn: 5, lift: [4.6, 5.6, 2.8], each: (i, { b, late, s }) => ({ lean: 8, curl: 5, hn: [12 - s * 1.2, 26 + late * 1.2, 13], w: 128 + late * 3, ha: -b * 1.4, hy: late * 0.7 }) }).frames.map((q) => [5, q.p, { go: 4.8 }]);
export const CLIPS = {
  idle: breath((d, l) => P({ hip: [-d * 0.5, 32.2 - d], curl: 4 + d * 1.6, hn: [12 + l * 0.4, 26.6 - l * 1.1, 13], w: 128 - l * 3, ha: d * 2, heat: 0.4 + d * 0.3 })),
  walk: { loop: 1, raw: W8 }, back: backOf(W8), ...between(P, { both: 13 }),
  crush: D.crush(), verdict: D.verdict(), toll: D.toll(),
  // new. The hot face of it let down on the flags behind him; and he runs, and it throws sparks all the way; and up with it
  drag: { keys: afoot([[6, P({ hip: [-1, 29], lean: 10, curl: 5, yaw: 60, hn: [2, 26, 14], w: 6, wr: 180, both: -12, heat: 0.5 }), {}], [5, P({ ...LOW, hip: [-3, 27], lean: 30, hn: [-12, 25, 10], w: -70, slide: 10, foot: 15, hf: [19, 20, -7] }), {}], [15, LOW, { tell: ['heavy', 27], at: [-66, 5] }], [12, P({ ...LOW, hip: [-1.6, 25], w: -73.5, heat: 1.3, ha: -10 }), {}],
    ...[[14, 0, 0, -14, 2, 34], [-3, 6, 20, 6, 0, 0], [-13, 2, 34, 15, 0, 0], [8, 0, 0, -4, 6, 20]].map(([a, b, c, d, e, g], i) => [4, P({ ...LOW, hip: [2, 26 + (i % 2) * 1.6], lean: 42, curl: 13, hf: [16 - (i % 2) * 14, 26 - (i % 2) * 6, -8], hn: [-8, 26 + (i % 2) * 1.4, 9], w: i % 2 ? -69.5 : -71.5, fn: [a, b, c], ff: [d, e, g], heat: 1.2 - (i % 2) * 0.4, ha: 0, wind: 2.2 }), { go: 14, sm: sparks(-64, 1, HOTS, i, { n: 9, far: 34 }), ...(i % 2 ? {} : { ev: 'scrape', pt: [-66, 0] }) }]),
    [3, P({ hip: [1, 25], lean: 26, curl: 8, yaw: 46, hyaw: 40, hn: [7, 27, 16], w: 16, wz: 24, wr: 180, both: -12, fn: [15, 3, -12], ff: [-14, 1, 24], heat: 1.1, wind: 2 }), { go: 9, hit: [2, -34, 30, 34], sm: sparks(22, 1, HOTS, 7, { far: 44, up: 10 }) }], [3, P({ hip: [4, 28], lean: 13, curl: 1, yaw: 6, hyaw: 42, hn: [28, 36, 11], w: 98, wr: 180, both: -12, fn: [20, 0, 0], ff: [-16, 1, 18], heat: 1 }), { go: 6, hit: [4, -48, 61, 36], sm: wisp({ at: TIP, R: AIR, th: 2 }) }],
    [5, P({ hip: [4, 33], lean: -7, curl: -5, yaw: 18, hyaw: 42, hn: [24, 48, 11], w: 144, wr: 180, both: -12, fn: [18, 0, 0], ff: [-18, 1.4, 22], ha: 8, heat: 0.9 }), { go: 2, hit: [4, -82, 62, 46], sm: wisp({ at: TIP, R: AIR, th: 2 }) }], [9, P({ hip: [2, 33], lean: -11, curl: -5, yaw: 34, hn: [12, 53, 12], w: 172, wr: 180, both: -12, fn: [18, 0, 0], ff: [-17, 0.6, 14], ha: 10, heat: 0.6 }), {}]]) },
  // he has run himself out of breath: both hands on the haft of it, its head on the floor, and all of it going up his chimney
  spent: { keys: [[7, P({ hip: [4, 28], lean: 12, curl: 8, yaw: 40, hn: [18, 40, 12], w: 60, wr: 0, both: -11, fn: [18, 0, 0], ff: [-16, 1, 18], ha: 14, heat: 0.4 }), { ev: 'thud', pt: [50, 0] }], ...[0, 1, 2, 3, 4, 5].map((i) => { const q = Math.sin((i / 3) * Math.PI); return [9, P({ hip: [4, 25.4 - q], lean: 26 + q * 3, curl: 13 + q * 2, yaw: 40, hyaw: 36, hn: [20, 33.6 - q * 1.6, 12], w: 40, wr: 0, both: -11, fn: [18, 0, 0], ff: [-12, 1, 30], ha: 22 + q * 3, heat: 0.12, wind: 0.5, smk: 2 }), {}]; }), [8, P({ hip: [3, 30], lean: 10, curl: 6, hn: [15, 32, 12], w: 92, both: 11, fn: [15, 1.4, -8], ff: [-9, 0, 0], heat: 0.3 }), {}]] },
  // new. The head of it stood up before his face, and he goes down behind that
  ...guards(P, BLOCK, { at: [12, 0], into: P({ hip: [-2, 29], lean: 8, curl: 6, hn: [14, 26, 13], w: 146, both: 13, heat: 0.6 }), hit: { hip: [-9, 25.6], lean: 4, hn: [8, 24, 13], w: 167, ha: 6, heat: 1.3 }, hit2: { hip: [-7, 25.6], lean: 8, hn: [11, 23.6, 13], w: 164, ha: 8, heat: 1 }, each: (i) => ({ heat: 0.6 + (i % 2) * 0.2 }) }),
  // killed: his fire goes out first, and he stands there looking for it; then down on his knees, and on his face
  death: { keys: [[5, P({ hip: [-4, 31], lean: -18, curl: -9, yaw: 60, hyaw: 32, hn: [6, 34, 14], w: 150, both: undefined, hf: [15, 48, -8], handF: 'open', fn: [10, 5, -24], ff: [-8, 0, 0], ha: -20, heat: 1 }), {}], [12, P({ bare: 1, hip: [-3, 28], lean: 12, curl: 14, yaw: 40, hyaw: 34, hn: [12, 22, 13], w: 70, both: undefined, hf: [13, 26, 3], handF: 'open', fn: [8, 0, 0], ff: [-9, 0, 0], ha: 26, heat: 0.3, smk: 1 }), { ev: 'out', pt: [10, 70] }], [12, P({ bare: 1, smk: 0, wn: null, handN: 'open', handF: 'open', hip: [-4, 16.6], lean: 6, curl: 10, yaw: 40, hyaw: 36, hn: [8, 13, 14], hf: [14, 14, -6], fn: [8, 0, 0], ff: [-18, 1, 62], ha: 20, floorW: [22, 6, 86, 16], cold: 1 }), { ev: 'knee', pt: [0, 0] }],
    ...onFace(P, { all: { bare: 1, smk: 0, cold: 1 }, w: [[28, 6, 88, 14], [40, 6, 90, 14]], hn: [30, 3, 15], pall: { z: 19, pl: 10, dx: 5, side: 1, top: [[-30, 5], [-20, 9], [-7, 13], [6, 14.4]], low: [[-30, 1], [-8, 3], [6, 6]] } })] },
};
starred(RIG, CLIPS, TIP);
// (his smoke goes on through everything he does)
for (const [n, c] of Object.entries(CLIPS)) { const K = c.keys || c.raw, L = c.loop; K.forEach((q, i) => { if (q[1].puff === undefined) q[1].puff = L ? (i / K.length) * 3 : i * 0.42; if (q[1].smk === undefined) q[1].smk = 1; if (n === 'walk' || n === 'back') q[1].wind = 1.5; }); }
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS);
