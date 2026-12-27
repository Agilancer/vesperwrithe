// The Rime Prior: a tall hood of ice for a helm and a slit of light in it, harness the colour of a glacier, a cape like the night over one, and a staff with
// three long icicles for a head. They come off when he swings it hard enough; and then he kneels, and they grow again.
import { guard, V3, PAL, M, clamp, lerp, step, lum, mat, HEADS, SKIRT, CAPE, fold, FG, haft, flatOf, board, VOID, cuirass, gorget, metal, nq, plates, make, march, backOf, breath, guards, VK, GA, VS, VP } from './_men.mjs'; import { Img } from '../../../px.mjs'; import { wisp, pall, starred, pointOf, lull } from '../soldiery/_wisp.mjs'; import { drills, between, onBack } from './_drill.mjs';
const { add } = V3, IC = PAL.ENV.ice, FR = GA.frost, PO = [IC[0], IC[1], IC[2], IC[3], IC[4], IC[5]], MP = mat(PO, 3, [0.18, 0.62, 0.94]), LI = [VP[1], VP[2], VP[3], VP[4], VP[5]], T = [LI[0], LI[1], LI[3]], NB = GA.nightblue, WI = mat(NB, 1, [0.12, 0.56, 0.95]), CP = mat([NB[0], NB[0], NB[1], NB[2], NB[3]], 1, [-0.1, 0.42, 0.86]), HA = PAL.BOSSES_3.shade, rad = Math.PI / 180;
HEADS.frostprior = { rise: 7, px: `
  .........CE...........
  ........BCED..........
  ........BCED..........
  .......BBCEDD.........
  .......BBCTEDD........
  ......ABBCTEDDD.......
  ......ABBCCTEDDD......
  .....AABBCCTEDDDD.....
  .....AABBCCTTEDDDD....
  ....AAABBCCCTEDDDDD...
  ....AAABBCCCTTEDDDD...
  ....AABBBCtTTTTTTTTT..
  ....AABBCtTuvvwwwwww..
  ....AABBCtTuv#######..
  ....AABBCtTuv###FGG#..
  .....AABBCtTuvwwwwww..
  .....AABBCtTuuvvwww...
  ......AABBCtTuuvww....
  .......AABBCtTTTT.....
  ........########......` };
const LOOK = { id: 'frostprior', skin: PAL.HERO.skin, hat: [IC[1], IC[2], IC[3], IC[4], IC[5]], trim: [LI[3], LI[1]], ink: { '#': VOID, u: IC[4], v: IC[5], w: IC[6], F: FR[4], G: FR[5] } };
// ice: a long kite with a lit side and a dark one and a spine between; from [a, b] on the board, l long, w broad at a fifth of it, at deg from the line
const kite = (c, h, U, W, a, b, deg, l, w, o = {}) => { const C = Math.cos(deg * rad), S = Math.sin(deg * rad), at = (x, y) => [a + x * C - y * S, b + x * S + y * C], R = o.R || [FR[2], FR[3], FR[4], FR[5]], lit = (W[0] - W[1]) * C - (U[0] - U[1]) * S > 0 ? 1 : -1;
  board(c, h, U, W, [at(0, -w * 0.6), at(l * 0.22, -w), at(l * 0.62, -w * 0.62), at(l, 0), at(l * 0.55, w * 0.55), at(l * 0.2, w), at(0, w * 0.6)], (p, q) => { const X = (p - a) * C + (q - b) * S, Y = (-(p - a) * S + (q - b) * C) * lit, e = w * (1 - Math.max(0, X / l - 0.2) * 1.24); if (Math.abs(Y - 0.2) < 0.6 && X > l * 0.12) return R[3]; if (Y > 0) return X > l * 0.82 ? R[3] : R[2]; return Y < -e + 1.1 ? R[0] : R[1]; }, { edge: 0.45, lift: o.lift ?? 0, g: o.g }); };
// the staff: a socket of white metal with a stone in it, and what grows out of that. p.ice: how much of the three there is, [middle, upper, lower] 0..1
const AT = 33, ICE = [[0, 0, 28, 3.6], [-1.6, -19, 22, 3], [-1.6, 19, 22, 3]];
export const icestaff = (c, h, U, p) => { const g = FG.prop, W = flatOf(U, p.wr || 0), K = p.ice || [1, 1, 1];
  haft(c, h, U, -(p.foot || 22), AT - 2, 1.5, (v, d) => HA[clamp(4 + step(v, [0.2, 0.62]) + (d || 0), 3, 6)], { wrap: [[-(p.foot || 22), -(p.foot || 22) + 3, mat(LI, 2)], [-4, 4, M.hide], [11, 13, mat(LI, 2)]] });
  ICE.forEach(([a, dg, l, w], i) => { const k = K[i]; kite(c, h, U, W, AT + a + 2, dg * 0.12, dg, k > 0.12 ? l * k : 4, k > 0.12 ? w * Math.min(1, 0.5 + k / 2) : 2.4, { lift: i ? 0 : 0.6 }); });
  board(c, h, U, W, [[AT - 5, -1.8], [AT - 1, -4.4], [AT + 5, -6.2], [AT + 3.6, 0], [AT + 5, 6.2], [AT - 1, 4.4], [AT - 5, 1.8]], (a, b) => (b < -1 ? IC[5] : b < 2 ? IC[4] : IC[3]), { edge: 0.6, lift: 1.2 });
  const q = add(h, U, AT); c.V.ball([q[0], q[1], q[2] + 2], 3.1, (n) => { const d = Math.hypot(n.nx, n.ny); return d < 0.36 ? FR[5] : lum(n) > 0.5 ? LI[4] : lum(n) > 0.1 ? LI[2] : LI[1]; }, g); };
// what he stands behind: a fan of it out of the flags. p.wall 0..1, p.crack: with a break in it
const FAN = [[-2, -20, 38, 4], [4, -7, 56, 4.8], [10, 5, 62, 5.2], [15, 16, 50, 4.6], [19, 30, 34, 4], [6, -1, 34, 4.4], [13, 11, 36, 4.4]];
const fan = (c) => { const k = c.p.wall; if (!k) return; const x0 = c.p.wx ?? 30; FAN.forEach(([x, dg, l, w], i) => { const a = dg * rad, U = [Math.sin(a), -Math.cos(a), 0], W = [Math.cos(a), Math.sin(a), 0]; kite(c, [x0 + x, 1, i > 4 ? 26 : 22 + i * 0.2], U, W, 0, 0, 0, l * k * (i % 2 && k < 1 ? 0.8 : 1), w, { g: FG.small, R: i > 4 ? [FR[2], FR[3], FR[4], FR[5]] : [FR[1], FR[2], FR[3], FR[4]] }); }); };
const HEM = [0, 0, 0, IC[4], IC[5]], PALL = pall(CP, [2.2, IC[5], IC[4]]);
export const RIG = guard({ id: 'frostprior', k: VK, head: LOOK, neck: 2.6, headU: 1.6, headF: 0.4, neckS: MP, weapon: icestaff, wlen: AT + 22, frame: [420, 300, 160, 246], trunk: cuirass(MP, T), build: { torso: 17, shr: 8.4, cw: 1.02, cd: 1.04, ww: 0.92, leg: 1.06, arm: 1.03, foot: 1.04 }, keep: [FR[4], FR[5], VOID],
  ...plates(PO, LI.concat(LI[4]), PAL.PHOBOS.black, { trimLegs: true, legG: 0.95, armG: 0.96, pauld: { n: 3, r: 5.8, up: 0.2, out: 1.2, len: 2.7 }, tassets: false }), gripF: 1,
  cloth: [CAPE('cape', { a0: 90, a1: 236, rs: 9.2, len: 40, flare: 3, behind: 9, paint: ((F) => (q) => (q.edge < 0.34 && q.t > 0.06 ? IC[q.t > 0.5 ? 3 : 2] : F(q)))(fold(CP, { both: 1, pl: 1.9, hem: [2.2, HEM] })) }),
    SKIRT('skirt', { a0: -150, a1: 150, n: 12, kn: 6, bias: 3, u: 2.8, rf: 6, rs: 7.2, len: 23, flare: 0.9, rag: (a) => { const t = (a * 5.5) % 1; return Math.abs(t - 0.5) * 10; }, paint: fold(WI, { pl: 1.7, dv: 0.1, hem: [1.2, HEM] }) })],
  over: (c) => { gorget(MP, { T })(c); }, after: (c) => { fan(c); PALL(c); },
  stand: { hip: [0, 33], lean: 2, curl: 2, yaw: 42, hyaw: 40, hn: [13, 28, 13], w: 128, both: 13, wr: 0, pn: [-1, 0.35, 0.3], fn: [8, 0, 0], ff: [-7.4, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
const TIP = [AT + 29, 0], AIR = [FR[2], FR[3], FR[5]], D = drills(P, { at: TIP, R: AIR, bite: 0, go: 3, held: 1.35 }, RIG);
// new. Hail: the middle one off at your breast in the first swing, the other two along the flags in the second
const H1 = { hip: [-5, 29], lean: 2, curl: 0, yaw: 80, hyaw: 46, hn: [-14, 42, 11], w: -112, fn: [12, 1.2, -8], ff: [-11, 0, 0], ha: -2 }, H2 = { hip: [-3, 25.6], lean: 15, curl: 5, yaw: 78, hyaw: 44, hn: [-12, 29, 11], w: -58, fn: [16, 0, 0], ff: [-12, 0, 0], ha: -6, ice: [0, 1, 1] }, TWO = [0, 1, 1], NONE = [0, 0, 0], LAST = [0, 0, 1];
const GROW = { hip: [-3, 19], lean: 16, curl: 9, yaw: 40, hyaw: 38, hn: [21, 37, 13], w: 14, both: 10, foot: 14, fn: [10, 0, 0], ff: [-18, 1, 62], ha: 16 };
const SET = { hip: [-6, 25], lean: 8, curl: 6, yaw: 44, hyaw: 40, hn: [11, 37, 14], w: 30, both: 10, foot: 4, fn: [9, 0, 0], ff: [-16, 1, 26], ha: 0, wall: 1 };
export const POSES = { IDLE: P() };
const W8 = march(P, { adv: 4, dur: 4, h: 31.8, x0: 8.8, turn: 6, hipTurn: 5, lift: [4.6, 5.6, 2.8], each: (i, { b, late, s }) => ({ lean: 5, curl: 3, hn: [13 - s * 0.9, 27.4 + late * 1.1, 13], w: 128 + late * 2 + s, ha: -b, hy: late * 0.6 }) }).frames.map((q) => [5, q.p, { go: 4.8 }]);
export const CLIPS = {
  idle: breath((d, l) => P({ hip: [-d * 0.5, 32.8 - d], curl: 2 + d * 1.4, hn: [13 + l * 0.3, 27.8 - l, 13], w: 128 - l * 2, ha: d * 2 })),
  walk: { loop: 1, raw: W8 }, back: backOf(W8), ...between(P, { both: 13 }),
  vault: D.vault(), gouge: D.gouge(), verdict: D.verdict(),
  hail: { keys: [[7, P({ hip: [-2, 31], lean: 4, yaw: 58, hn: [2, 38, 14], w: 200, fn: [9, 0, 0], ff: [-9, 0, 0] }), {}], [16, P(H1), { tell: ['glint', 22], at: pointOf(RIG, P(H1), TIP) }], [7, P({ ...H1, hip: [-6, 28.6], hn: [-15, 42, 11] }), {}], [3, P({ hip: [0, 30], lean: 8, yaw: 50, hyaw: 44, hn: [3, 41, 17], w: -40, wz: 60, fn: [17, 3, -12], ff: [-11, 0, 0] }), {}], [4, P({ hip: [4, 29], lean: 12, curl: 1, yaw: 4, hyaw: 42, hn: [27, 41, 12], w: 88, fn: [19, 0, 0], ff: [-12, 1, 18], ha: -4, ice: TWO }), { ev: 'high', pt: [70, 48] }], [7, P({ hip: [4, 29.4], lean: 9, curl: 2, yaw: -16, hyaw: 40, hn: [24, 44, 3], w: 116, wz: -20, fn: [19, 0, 0], ff: [-11, 0.6, 12], ice: TWO }), {}],
    [6, P({ hip: [0, 28.6], lean: 9, curl: 3, yaw: 48, hn: [8, 36, 15], w: 20, fn: [18, 0, 0], ff: [-12, 0, 0], ice: TWO }), {}], [16, P(H2), { tell: ['glint', 20], at: pointOf(RIG, P(H2), [AT + 22, 7]) }], [3, P({ hip: [1, 26.4], lean: 18, curl: 4, yaw: 54, hyaw: 44, hn: [3, 25, 17], w: -16, wz: 46, fn: [18, 0, 0], ff: [-12, 0, 0], ice: TWO }), {}], [4, P({ hip: [6, 25.6], lean: 24, curl: 4, yaw: 2, hyaw: 42, hn: [28, 24, 12], w: 70, fn: [20, 0, 0], ff: [-13, 1, 20], ha: -8, ice: LAST }), { ev: 'low', pt: [68, 10] }], [4, P({ hip: [6, 25.6], lean: 23, curl: 4, yaw: -4, hyaw: 42, hn: [27, 22.4, 9], w: 66, wz: -6, fn: [20, 0, 0], ff: [-13, 1, 20], ha: -6, ice: LAST }), {}], [5, P({ hip: [6.6, 25], lean: 26, curl: 5, yaw: -10, hyaw: 42, hn: [30, 22, 8], w: 70, wz: -8, fn: [20, 0, 0], ff: [-13, 1, 22], ha: -8, ice: NONE }), { ev: 'low', pt: [68, 10] }],
    [9, P({ hip: [6, 26.4], lean: 20, curl: 4, yaw: -14, hyaw: 40, hn: [27, 30, 5], w: 92, wz: -14, fn: [20, 0, 0], ff: [-12, 0.6, 14], ice: NONE }), {}]] },
  // nothing on his staff but the socket of it: he kneels and holds it to the stone, and they come again
  spent: { keys: [[8, P({ ...GROW, hip: [0, 24], hn: [18, 38, 13], w: 40, foot: 4, ff: [-15, 1, 34], ice: NONE }), {}], ...[[0.15, 0, 0], [0.35, 0.2, 0], [0.55, 0.4, 0.25], [0.8, 0.65, 0.5], [1, 0.9, 0.8]].map((ice, i) => [10, P({ ...GROW, hip: [-3, 19 - (i % 2) * 0.7], hn: [21 + i * 0.4, 31 + i * 0.5, 13], w: 20 + i * 7.6, ice }), i % 2 ? {} : { ev: 'grow', pt: [22, 8] }]), [8, P({ hip: [0, 30], lean: 8, curl: 4, hn: [16, 38, 13], w: 100 }), {}]] },
  // new. He knocks on the flags with it, and there is a hedge of ice stood up between you
  ...guards(P, SET, { at: [34, 0], into: P({ hip: [-3, 29], lean: 6, curl: 5, hn: [12, 42, 14], w: 36, both: 10, foot: 5, fn: [9, 0, 0], ff: [-12, 0, 8], ha: 2, wall: 0.55 }), hit: { hip: [-9, 24.4], lean: 2, hn: [8, 37, 14], ha: 6, wx: 28 }, hit2: { hip: [-7, 24.6], lean: 6, hn: [9, 37, 14], ha: 2, wx: 29 } }),
  // killed: back over his heels, and the frost goes out of it; he lies like something out of a crypt, and there are no icicles on his staff
  death: { keys: [[5, P({ hip: [-4, 31], lean: -18, curl: -9, yaw: 60, hyaw: 32, hn: [9, 42, 14], w: 150, both: undefined, hf: [15, 48, -8], handF: 'open', fn: [10, 5, -24], ff: [-8, 0, 0], ha: -20 }), {}], [9, P({ hip: [-6, 26], lean: -8, curl: 2, yaw: 50, hyaw: 34, hn: [10, 32, 14], w: 168, both: -8, fn: [11, 0, 0], ff: [-13, 0, 14], ha: 6 }), { ev: 'crack', pt: [14, 70] }], [6, P({ hip: [-10, 21], lean: -24, curl: -4, yaw: 54, hyaw: 32, hn: [6, 32, 15], w: 176, both: undefined, hf: [6, 44, -9], handF: 'open', fn: [10, 0, 0], ff: [-14, 0, 24], ha: -8, ice: [0.4, 0.6, 0] }), {}],
    ...onBack(P, { x: -14, all: { ice: [0, 0.3, 0], hold: 'up' }, w: [[6, 34, 118, 14], [-2, 5, 91, 18], [-2, 4.4, 90, 18]], hn: [-24, 4, 16], hf: [-32, 12, -12], pall: { z: -7, pl: 10, dx: -4, top: [[-46, 6], [-28, 7.4], [-10, 7]], low: [[-52, 1], [-28, 1], [-8, 1]] } })] },
};
starred(RIG, CLIPS, TIP); lull(CLIPS.vault, { 7: 0.8, 8: 0.8, 9: 0.5 });
// what flies: a splinter as long as a forearm, laid at any of sixteen angles; and the three keys of one going to bits
const splinter = (deg, l = 9.5, w = 2.9) => { const n = 24, im = new Img(n, n), C = Math.cos(deg), S = Math.sin(deg); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const X = x - 11.5, Y = y - 11.5, a = X * C + Y * S, b = -X * S + Y * C, e = a > 0 ? w * (1 - a / (l + 1.5)) : w * (1 + a / l); if (e <= 0 || Math.abs(b) > e) continue; const up = b * (C > 0 ? 1 : -1) < 0; im.px(x, y, Math.abs(b) < 0.55 ? FR[5] : up ? FR[4] : FR[3]); } return im; };
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS, () => ({ shard: Array.from({ length: 16 }, (_, i) => ({ img: splinter((i / 16) * Math.PI * 2).outline(PAL.INK ?? '#140d1f'), ox: 12, oy: 12 })) }));
