// The Chime Splitter: brown harness out of a clockmaker's shop, a gear for a crest that never stops turning, a pendulum behind his shoulder, and an axe
// with the clock still in it. He strikes the quarters with it, and then the hour.
import { guard, V3, PAL, M, GD, clamp, lerp, step, lum, mat, HEADS, SKIRT, fold, FG, haft, flatOf, board, VOID, cuirass, gorget, metal, nq, plates, make, march, backOf, breath, guards, VK, GA, VS, VP, VR, BE } from './_men.mjs'; import { Img } from '../../../px.mjs'; import { wisp, pall, starred, pointOf, lull } from '../soldiery/_wisp.mjs'; import { drills, between, onFace, MEDAL, disc } from './_drill.mjs';
const PO = [GA.burnish[0], GA.burnish[1], GA.burnish[2], GA.burnish[3], GA.burnish[4], GA.burnish[5]], MP = mat(PO, 3, [0.16, 0.6, 0.94]), G5 = [GD[1], GD[2], GD[3], GD[4], GD[5]], T = [GD[1], GD[2], GD[4]], EM = BE.ember, WI = mat(VR, 1, [0.14, 0.58, 0.95]), NV = PAL.BOSSES_3.blued, rad = Math.PI / 180;
HEADS.chimesplitter = { rise: 0, px: `
  .......BCCCDDD........
  .....BCCDDDDEEEE......
  ....BCCDDDDDDEEEE.....
  ...ABCCCDDDDDDEEEE....
  ...ABBCCDDDDDDDEEEE...
  ...ABBCCTTTTTTTTTTTT..
  ...ABBCCT########FG#..
  ...ABBCCTTTTTTTTTTTT..
  ...AABBCCDDDEEEEEEEE..
  ...AABBCCD#D#E#E#EE...
  ....AABBCD#D#D#D#D....
  .....AABBCCCDDDDD.....
  ......tttTTTTTTT......
  ........#######.......` };
const LOOK = { id: 'chimesplitter', skin: PAL.HERO.skin, hat: [PO[1], PO[2], PO[3], PO[4], PO[5]], trim: [GD[4], GD[2]], ink: { '#': VOID, F: EM[3], G: EM[5] } };
// the crest of him: a gear, p.gear how far round in teeth. r to the root of the teeth
const N = 13, gear = (turn, r = 7.4) => { const n = 10, w = n * 2 + 1, im = new Img(w, w); for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) { const X = x - n, Y = y - n, d = Math.hypot(X, Y), a = Math.atan2(Y, X), l = d ? (X - Y) / 1.42 / d : 0, tooth = Math.cos(a * N - turn * Math.PI * 2); if (d > r + 0.4 && (d > r + 2.7 || tooth < 0.12)) continue; const k = Math.cos(a * 4 - (turn * Math.PI * 8) / N); im.px(x, y, d < 1.3 ? VOID : d < 2.7 ? GD[l > 0 ? 5 : 3] : d < 5.3 ? (k > 0.72 ? GD[3] : GD[l > 0.1 ? 1 : 0]) : d > r + 0.4 ? GD[l > 0.3 ? 5 : l > -0.4 ? 3 : 2] : d < 6.2 ? GD[2] : GD[l > 0.35 ? 5 : l > -0.3 ? 4 : 3]); } return im; };
const crest = (c) => { const h = c.head; if (!h) return; const [x, y] = h.pt(9.6, -7.2), im = gear(c.p.gear || 0); c.V.sprite(im, Math.round(x - 10.5), Math.round(y - 10.5), -6, FG.small); };
// the axe: a dial on the end of a haft, a moon of a blade on the one side of it (the side that leads), a spike on the other and one over. p.hr, p.mn: its hands, in degrees
const AT = 40, MR = 15, MB = 2.6, moon = (() => { const o = [], i = [], C = Math.cos(80 * rad); for (let k = 0; k <= 16; k++) { const t = (-80 + k * 10) * rad, c = Math.cos(t); o.push([AT + Math.sin(t) * MR, MB + c * 13.4]); i.push([AT + Math.sin(t) * MR, MB + C * 13.4 + (c - C) * 2.6]); } return [...o, ...i.reverse()]; })();
const spike = (a, b, dx, dy) => [[a - dy * 2, b + dx * 2], [a + dx * 7, b + dy * 7], [a + dy * 2, b - dx * 2]];
export const dialaxe = (c, h, U, p) => { const g = FG.prop, W = flatOf(U, p.wr || 0), at = (a, b) => [0, 1, 2].map((i) => h[i] + U[i] * a + W[i] * b);
  haft(c, h, U, -(p.foot || 20), AT - 6, 1.5, (v, d) => NV[clamp(2 + step(v, [0.2, 0.66]) + (d || 0), 1, 5)], { wrap: [[-(p.foot || 20), -(p.foot || 20) + 3, M.gold], [-4, 4, M.hide], [11, 13, M.gold], [AT - 13, AT - 10, M.gold]] });
  for (const S of [spike(AT + 7, 0, 1, 0), spike(AT, -7, 0, -1)]) board(c, h, U, W, S, (a, b) => (a - AT + b < 0 ? VS[3] : VS[5]), { edge: 0.4 });
  board(c, h, U, W, moon, (a, b) => { const x = (a - AT) / MR, y = (b - MB) / 13.4, e = (1 - Math.hypot(x, y)) * 13; return e < 1.2 ? VS[6] : e < 2.9 ? VS[5] : b < MB + 5.4 + Math.abs(x) * -2 ? VS[2] : x > -0.1 ? VS[4] : VS[3]; }, { edge: 0.5 });
  board(c, h, U, W, [[AT - 4.4, 5], [AT + 4.4, 5], [AT + 3, 9.4], [AT + 4.6, 11.4], [AT - 4.6, 11.4], [AT - 3, 9.4]], (a, b) => (b > 10.4 ? GD[2] : a - AT > 1.4 ? VS[5] : a - AT > -2 ? VS[4] : VS[2]), { edge: 0.4, lift: 0.8 });
  const hand = (deg, l) => (a, b) => { const X = Math.cos(deg * rad), Y = Math.sin(deg * rad), t = (a - AT) * X + b * Y, s = Math.abs(-(a - AT) * Y + b * X); return t > -0.6 && t < l && s < 0.72; }, H1 = hand(p.hr ?? 130, 3.6), H2 = hand(p.mn ?? 0, 5), lx = W[1] < 0 ? -1 : 1, up = U[1];
  const R = Array.from({ length: 20 }, (_, i) => [AT + Math.cos(i * 18 * rad) * 8.2, Math.sin(i * 18 * rad) * 8.2]);
  board(c, h, U, W, R, (a, b) => { const X = a - AT, d = Math.hypot(X, b), [sx, sy] = [U[0] * X + W[0] * b, U[1] * X + W[1] * b], l = d ? (sx - sy) / 1.42 / d : 0; if (d > 5.9) return GD[l > 0.4 ? 5 : l > -0.35 ? 3 : 1]; if (d > 5.2) return GD[l > 0 ? 2 : 1]; if (d < 1.1) return GD[2]; if (H1(a, b) || H2(a, b)) return VOID; if (d > 3.9 && (Math.abs(X) < 0.6 || Math.abs(b) < 0.6)) return PO[2]; return l < -0.3 && d > 3 ? VP[4] : VP[5]; }, { edge: 0.5, lift: 1.6 }); };
const DOME = (q, R) => { const t = q.q, v = nq(q); if (Math.abs(t - 0.4) < 0.045) return R[1]; if (t > 0.84) return GD[lum(v) > 0.4 ? 4 : lum(v) > 0 ? 3 : 2]; return metal(R, v, 0); };
const HEM = [0, 0, 0, GD[2], GD[4]], PALL = pall(WI, [1.8, GD[4], GD[2]]);
export const RIG = guard({ id: 'chimesplitter', k: VK, head: LOOK, neck: 2.4, headU: 1.4, headF: 0.4, neckS: MP, weapon: dialaxe, wlen: AT + 8, frame: [400, 290, 160, 236], trunk: cuirass(MP, T), build: { torso: 16.4, shr: 8.4, cw: 1, cd: 1.02, ww: 0.9, leg: 1.02, arm: 1.02, foot: 1.04 }, keep: [...EM, VOID, ...GD],
  ...plates(PO, [GD[1], GD[2], GD[2], GD[3], GD[4], GD[5]], PAL.PHOBOS.black, { trimLegs: true, legG: 0.94, armG: 0.96, pauld: { n: 2, r: 5.8, up: 0.4, out: 1.2, paint: DOME }, tassets: false }), gripF: 1,
  cloth: [SKIRT('skirt', { a0: -150, a1: 150, n: 12, kn: 6, bias: 3, u: 2.8, rf: 5.8, rs: 7, len: 22, flare: 0.9, rag: (a) => { const t = (a * 5.5) % 1; return Math.abs(t - 0.5) * 10; }, paint: fold(WI, { pl: 1.7, dv: 0.1, hem: [1.3, HEM] }) }),
    MEDAL('bob', { at: [13, -9.4, 5.6], len: 17, link: [GD[1], GD[3]], end: disc(G5, [EM[1], EM[3]], 4.4) })],
  over: (c) => { gorget(MP, { T })(c); }, after: (c) => { crest(c); PALL(c); },
  stand: { hip: [0, 33], lean: 2, curl: 2, yaw: 42, hyaw: 40, hn: [14, 32, 13], w: 116, both: 13, wr: 0, pn: [-1, 0.35, 0.3], fn: [8, 0, 0], ff: [-7.4, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
const TIP = [AT + 7, 13], AIR = [VS[3], VS[5], VS[6]], D = drills(P, { at: TIP, R: AIR, bite: 0, go: 4, held: 1.25, tw: { 'vault.tell': { w: 226 } } }, RIG);
// new. Tock: the axe hung from his two fists like the bob of the clock it came out of; out, and home, and then all the way over
const HANG = (w, o = {}) => P({ hip: [-1, 32], lean: 7, curl: 2, yaw: 34, hyaw: 42, hn: [19, 47, 13], w, both: 14, foot: 5, fn: [11, 0, 0], ff: [-10, 0, 0], ha: -4, ...o });
const CK = D.crush().keys, CI = CK.findIndex((q) => q[2]?.hit) - 1, LOWB = [2, -30, 58, 30], T1 = HANG(-62, { hip: [-4, 31], lean: 3, yaw: 48, hn: [14, 46, 14] }), T2 = HANG(-104, { hip: [-5, 31], lean: -2, curl: -2, yaw: 62, hyaw: 44, hn: [2, 43.4, 14], fn: [13, 2, -12] });
const SET = { hip: [-5, 25], lean: 9, curl: 7, yaw: 46, hyaw: 40, hn: [1, 17, 14], w: 146, both: 19, foot: 12, pn: [-1, 0.2, 0.4], fn: [11, 0, 0], ff: [-15, 1, 26], ha: 2 };
export const POSES = { IDLE: P() };
const W8 = march(P, { adv: 4, dur: 4, h: 31.8, x0: 8.8, turn: 6, hipTurn: 5, lift: [4.6, 5.6, 2.8], each: (i, { b, late, s }) => ({ lean: 5, curl: 3, hn: [14 - s * 0.9, 31.4 + late * 1.1, 13], w: 116 + late * 2 + s, ha: -b, hy: late * 0.6 }) }).frames.map((q) => [5, q.p, { go: 4.8 }]);
export const CLIPS = {
  idle: breath((d, l) => P({ hip: [-d * 0.5, 32.8 - d], curl: 2 + d * 1.4, hn: [14 + l * 0.3, 31.8 - l, 13], w: 116 - l * 2, ha: d * 2 })),
  walk: { loop: 1, raw: W8 }, back: backOf(W8), ...between(P, { both: 13 }),
  rake: D.rake(), vault: D.vault(), reap: D.reap(),
  tock: { keys: [[7, HANG(-20), {}], [16, T1, { tell: ['glint', 18], at: pointOf(RIG, T1, TIP) }], [3, HANG(-14, { yaw: 38 }), {}], [3, HANG(30, { hip: [2, 32], hn: [21, 46, 13], lean: 9 }), { hit: LOWB, sm: wisp({ at: TIP, R: AIR, th: 2.4 }), ev: 'tick', pt: [40, 0] }], [4, HANG(58, { hip: [2, 32], hn: [22, 47, 12], lean: 8, yaw: 26 }), { hit: [10, -44, 58, 40], sm: wisp({ at: TIP, R: AIR, th: 2 }) }], [11, HANG(66, { hip: [1, 32.4], hn: [21, 47, 12], yaw: 26 }), {}], [3, HANG(40, { hn: [20, 46, 13] }), { hit: [28, -36, 32, 34], ev: 'again', pt: [0, 0] }], [4, HANG(-8, { hip: [-1, 31.6], hn: [18, 46, 13] }), { hit: [-3, -30, 45, 30], sm: wisp({ at: TIP, R: AIR, th: 2.4 }), ev: 'tick', pt: [30, 0] }], [4, HANG(-60, { hip: [-3, 31], hn: [12, 46, 14], yaw: 50 }), {}], [16, T2, { tell: ['heavy', 22], at: pointOf(RIG, T2, TIP) }], [3, CK[CI][1], { ...CK[CI][2], ev: 'again', pt: [0, 0] }], ...CK.slice(CI + 1)] },
  // run down: he leans on it, and the gear on his head goes round by a tooth at a time
  spent: { keys: [[8, P({ hip: [2, 28], lean: 18, curl: 8, hn: [20, 30, 12], w: 76, fn: [13, 0, 0], ff: [-12, 1, 16], ha: 10 }), {}], ...[0, 1, 2, 3].map((i) => [12, P({ hip: [1, 28 - (i % 2)], lean: 18 + (i % 2) * 2, curl: 11, yaw: 40, hyaw: 36, hn: [18, 40.6 - (i % 2) * 0.4, 13], w: 23, both: 14, foot: 5, fn: [11, 0, 0], ff: [-13, 1, 16], ha: 18 }), i % 2 ? { ev: 'tick', pt: [0, 90] } : {}]), [7, P({ hip: [0, 31], lean: 8, curl: 4, hn: [18, 40, 13], w: 60 }), {}]] },
  // new. The clock stood on end on the flags before him, with the blade of it to you; and while anybody is beating on it, it is stopped
  ...guards(P, SET, { at: [16, 0], into: P({ hip: [-2, 29], lean: 6, curl: 5, hn: [9, 26, 14], w: 130, both: 4, fn: [9, 0, 0], ff: [-12, 0, 8], ha: 4 }), hit: { hip: [-10, 24], lean: 0, hn: [-5, 17, 14], w: 152, ha: 6 }, hit2: { hip: [-7, 24.4], lean: 5, hn: [-1, 17, 14], w: 148, ha: 4 } }),
  // killed: he goes down to his knees round it, the gear turns once more, and he goes down on his face
  death: { keys: [[5, P({ hip: [-4, 31], lean: -18, curl: -9, yaw: 60, hyaw: 32, hn: [9, 42, 14], w: 140, both: undefined, hf: [15, 48, -8], handF: 'open', fn: [10, 5, -24], ff: [-8, 0, 0], ha: -20 }), {}], [8, P({ hip: [-4, 19], lean: 14, curl: 10, yaw: 42, hyaw: 38, hn: [24, 21, 13], w: 180, both: 12, foot: 23, fn: [9, 0, 0], ff: [-19, 1, 62], ha: 16 }), { ev: 'knee', pt: [0, 0] }], [12, P({ hip: [-5, 14], lean: 22, curl: 14, yaw: 42, hyaw: 36, hn: [25, 21, 13], w: 180, both: 8, foot: 23, fn: [-14, 1, 66], ff: [-19, 1, 66], ha: 24 }), { ev: 'tick', pt: [10, 70] }],
    ...onFace(P, { x: -14, w: [[38, 22, 60, 12], [40, 8, 90, 16], [40, 7.6, 91, 16]], hn: [22, 3, 15], pall: { z: 19, pl: 9, dx: 4, side: 1, top: [[-32, 5], [-22, 8], [-12, 10], [-4, 10]], low: [[-32, 1], [-12, 2], [-4, 5]] } })] },
};
starred(RIG, CLIPS, TIP); lull(CLIPS.vault, { 7: 0.8, 8: 0.8, 9: 0.5 });
// the gear goes round by a whole number of teeth in what goes round; faster when he is about it; and not at all when it is stopped
for (const [n, C] of Object.entries(CLIPS)) { const K = C.keys || C.raw; if (!K) continue; let t = 0; K.forEach((q, i) => { if (q[1].gear === undefined) q[1].gear = /^guard|^death/.test(n) ? Math.min(i, 2) * 0.34 : C.loop ? (i * Math.max(1, Math.round(K.length / 3))) / K.length : t; t += Math.min(0.42, 0.06 * q[0]); }); }
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS);
