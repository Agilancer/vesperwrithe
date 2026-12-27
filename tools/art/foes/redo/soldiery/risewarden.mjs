// The Rise Warden, of the mages' tower: a beaked helm of blue steel in a gilt crown, a blue plume, a royal tabard hemmed in silver over blue
// plate, a round shield slung on his back; and a crossbow with two bows on the one stock, a bolt over a bolt.
import { guard, V3, PAL, M, GD, STEEL, HIDE, WD, clamp, lerp, step, lum, HEADS, SKIRT, PLUME, fold, FG, haft, flatOf, board, off, strand, S, FROST, ROYAL, VOID, gorget, RAG, TAB, GAUNT, plates, make, about, march, backOf, breath, dead } from './_harness.mjs';
const { add, sub, unit } = V3, SIL = PAL.ARMS.silver;
HEADS.risewarden = { rise: 4, fold: -1, px: `
  .......BCDDC........
  .....J.CDEDJDC.J....
  ....TT.TTEDTTT.TT...
  ....TTTTTTTTTTTTTT..
  ....ttttttttttttttt.
  ...ABCDEDDDDDDDDDDC.
  ...ABCDDDDDEEEEEEEDD
  ...ABCCDCB#########D
  ...ABCCDBDEEEEEEEEED
  ...ABBCCBCDDDDDDDEC.
  ...ABBCCBCD#DD#DDC..
  ....ABBCCBCD#DDDC...
  ....AABBCCBBCCCC....
  .....AAABBCCBBB.....
  .......AAAABBB......` };
const LOOK = { id: 'risewarden', skin: PAL.HERO.skin, hat: FROST.slice(1), trim: [GD[4], GD[3]], jewel: [GD[5], GD[4]], ink: { '#': VOID } };
const N0 = 14;
// two bows on one stock: p.a, p.b: is the upper, the lower string still on its nut (1) or let go (0)
export const twin = (c, h0, U, p) => { const h = p.lying ? h0 : [Math.round(h0[0]), Math.round(h0[1]), h0[2]], W = flatOf(U, 0), at = (a, b, z = 0) => { const v = add(add(h, U, a), W, b); return [v[0], v[1], v[2] + z]; }, wd = (q, i = 0) => WD[clamp(step(lum(q), [0.1, 0.6]) + 2 + i, 0, 5)];
  c.V.tube([at(-10, 2.2), at(-5, 0.8), at(1, 0)], [2.3, 1.8, 1.7], (q) => wd(q), FG.prop, { flat0: true }); c.V.tube([at(0, 0), at(N0 + 2, 0)], [1.8, 1.7], (q) => (q.q > 0.08 && q.q < 0.3 ? S.blue(lum(q)) : wd(q)), FG.prop, { flat0: true, flat1: true });
  [[-3, p.a ?? 1, 0], [2.6, p.b ?? 1, -4]].forEach(([b0, sp, back], n) => { const X = N0 + back + 1, dx = 3.4 + sp * 3.6, dy = 8.4 - sp * 1.4; for (const s of [1, -1]) { const T = [at(X, b0, s * 0.6), at(X - 0.2, b0 + s * 3.4, s * 2.4), at(X - dx * 0.42, b0 + s * dy * 0.72, s * 4.4), at(X - dx, b0 + s * dy, s * 6)]; c.V.tube(strand(T, 3), strand(T, 3).map((_, i, A) => 1.1 - 0.5 * (i / (A.length - 1))), (q) => STEEL[clamp(step(lum(q), [0.1, 0.5, 0.92]) + 1, 0, 4)], FG.prop + 60 + n); c.V.tube([T[3], at(sp ? 3 : X - 4, b0, s * 0.3)], [0.5, 0.5], () => SIL[2], FG.prop + 62); }
    if (sp) { c.V.tube([at(4, b0), at(X + 2.4, b0)], [0.75, 0.75], () => PAL.PHOBOS.bone[4], FG.prop + 63); board(c, h, U, W, [[X + 2, b0 - 1.7], [X + 7.4, b0], [X + 2, b0 + 1.7]], (a, b) => STEEL[b > b0 ? 5 : 4], { g: FG.prop + 63, lift: 0.5 }); } }); };
// the shield on his back: round, blue, a silver boss and rim. p.slung: how it lies (deg it is turned to us)
const slung = (c) => { if (c.p.shed) return; const k = c.p.sl || 0, g = c.g, q0 = g.at(8.6, 0, 0), up = unit(g.upAt(10)), o = [q0[0] - 9 - k * 3.4 + up[0], q0[1] + (k ? 0 : 1), 3 + k * 8], n = unit([-1 + k * 0.1, -0.1, 0.62 + k * 0.75]), w = unit(V3.cross(n, up)), R = 10.4 + k * 1.2, N = 7, rows = Array.from({ length: N }, (_, i) => Array.from({ length: 29 }, (_, j) => { const r = (i / (N - 1)) * R, a = (j / 28) * Math.PI * 2, d = 3 * (1 - (r / R) ** 2); return [0, 1, 2].map((m) => o[m] + up[m] * Math.cos(a) * r + w[m] * Math.sin(a) * r + n[m] * d); }));
  c.V.mesh(rows, (q) => { const r = (q.i / (N - 1)) * R, a = (q.j / 28) * 4; if (r > R - 1.7) return S_(SIL, lum(q)); if (r > R - 2.6) return ROYAL[0]; if (r < 2.6) return S_(SIL, lum(q) + 0.2); if (r < 3.5) return ROYAL[0]; return Math.floor(a) % 2 ? S_(SIL, lum(q) - 0.25) : S.royal(lum(q), 0); }, FG.back + 40); };
const S_ = (R, v) => R[clamp(step(v, [0.1, 0.5, 0.85]) + 1, 0, 4)];
const blue = S.royal, plate = S.blue, SILT = [SIL[1], SIL[2], SIL[4]];
const trunk = ({ u, s, as, full, v }) => { if (u < 1.6) return blue(v, -1); if (u < 3.9) return as < 1.7 ? SIL[u > 2.7 ? 4 : 2] : M.hide(v, u > 3 ? 1 : 0); if (u > 16) return plate(v, -1); if (as > full * 0.27) return plate(v, -1); if (as > full * 0.235) return SIL[v > 0.4 ? 4 : 2]; if (u > 14.9) return SIL[v > 0.4 ? 4 : 2]; const f = (as * 0.55) % 1.6; return blue(v, u < 8 && f < 0.5 ? -1 : 0); };
export const RIG = about(guard({ id: 'risewarden', head: LOOK, neck: 2.6, neckS: plate, weapon: twin, wlen: 22, trunk, build: { shr: 8.2, foot: 1.02 },
  ...plates(FROST, SIL, PAL.PHOBOS.black, { tassets: false, pauld: { n: 2, r: 5.2 } }),
  cloth: [RAG(blue, { len: 25, dv: -0.3, hem: SIL }), ...TAB(blue, SIL[4], { len: 16 }), PLUME({ id: 'plume', root: [9, -0.6], a0: -36, curl: -116, len: 24, ramp: ROYAL, stiff: 0.6, w: [1.4, 2.7, 2.6, 2, 0.7] })],
  over: (c) => { slung(c); gorget(plate, { T: SILT })(c);  },
  stand: { hip: [0, 32.8], lean: 2, curl: 2, yaw: 48, hyaw: 42, pn: [-1, 0.1, 0.2], hn: [9, 32, 12], w: 88, both: 9, fn: [7, 0, 0], ff: [-6.6, 0, 0] } }));
export const P = RIG.P;

import { shaft } from './_clips.mjs';
// ---------------------------------------------------------------------------------------------- what he does
// the stock at his cheek; and down on one knee with it. a, b: is the upper string on its nut, the lower
const UP = (o) => P({ hip: [-1, 33], lean: -2, curl: 2, yaw: 40, hyaw: 40, pn: [-0.3, -1, 0.5], hn: [11, 47, 10], w: 91, both: 9, fn: [10, 0, 0], ff: [-10, 0, 0], ha: 5, ...o });
const KNEE = (o) => P({ hip: [-5, 15.6], lean: 26, curl: 10, yaw: 44, hyaw: 38, pn: [-0.4, -0.6, 0.7], hn: [13, 15, 12], w: 84, both: 9, fn: [12, 0, 0], ff: [-19, 1, 60], ha: -2, ...o });
const CRANK = (k, o) => P({ hip: [-2, 30 - k * 2], lean: 14 + k * 6, curl: 12, yaw: 46, hyaw: 36, hn: [7, 27, 12], w: 58, hf: [15 - k * 9, 33 - k * 3, 4], handF: 'fist', fn: [9, 0, 0], ff: [-10, 0, 0], ha: 20 + k * 3, ...o });
const BACK = { about: 1, sl: 1, hip: [-2, 27], lean: 22, curl: 16, yaw: 66, hyaw: 40, hn: [10, 25, 12], w: 128, both: 8, fn: [9, 0, 0], ff: [-10, 0, 0], ha: 16 };
export const POSES = { IDLE: P(), HIGH: UP(), LOW: KNEE({ a: 0 }), BACK: P(BACK) };
const W8 = march(P, { adv: 5, dur: 7, h: 31.4, x0: 9, turn: 5, hipTurn: 5, lift: [4.4, 5.4, 2.6], each: (i, { b, late, s }) => ({ lean: 4, curl: 4, hn: [9 - s * 0.6, 31.4 + late * 1, 12], w: 90 + s * 1.4 - late, ha: -b * 1.2, hy: late * 0.5 }) }).frames.map((q) => [7, q.p, { go: 5 }]);
const wind = (o) => [[6, CRANK(0, o), {}], [6, CRANK(1, o), { ev: 'nut', pt: [12, 28] }], [5, CRANK(0.1, o), {}], [7, CRANK(1, { ...o, hip: [-2, 27.4] }), { ev: 'nut', pt: [12, 28] }]];
const HOME = P({ hip: [-0.6, 32], lean: 4, curl: 5, hn: [8, 30, 12], w: 82, ha: 7 });
export const CLIPS = {
  idle: breath((d, l, i) => P({ hip: [-d * 0.5, 32.8 - d], curl: 2 + d * 1.5, hn: [9 + l * 0.4, 32 - l * 1.1, 12], w: 88 - l * 2, ha: d * 2, hyaw: 42 + (i > 2 ? 6 : 0) }), 9),
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  // the upper bow alone, from the cheek; and he winds it again
  attack: { keys: [[6, UP({ hip: [-0.6, 32.6], lean: 1, hn: [10, 41, 11], w: 98 }), {}], [5, UP({ hip: [-1.6, 32.4], lean: -4, hn: [10, 47.6, 10], w: 94 }), {}], [12, UP(), { tell: ['glint', 20], at: [33, 50] }], [8, UP({ hip: [-1.4, 32.4], curl: 3, ha: 6 }), {}], [3, UP({ a: 0, hip: [-2, 32.8], lean: -7, hn: [8.4, 48.6, 10], w: 97, ha: 0 }), { ev: 'bolt', pt: [32, 50] }], [9, UP({ a: 0, lean: -4, hn: [10, 47, 10], w: 93, ha: 2 }), {}], ...wind({ a: 0 }), [6, HOME, {}]] },
  // new. Both of them: one at the height of his face, then down on his knee as it flies, and one along the flags
  brace: { keys: [[6, UP({ hip: [-0.6, 31.6], lean: 3, hn: [11, 39, 11], w: 100 }), {}], [6, UP({ hip: [-2, 30.6], lean: -7, curl: 4, yaw: 52, hn: [7, 50, 10], w: 96, fn: [13, 2.4, -14], ff: [-11, 0, 0], ha: 3 }), {}], [14, UP({ hip: [-2, 31], lean: -5, curl: 4, yaw: 46, hn: [10, 49, 10], w: 91, fn: [14, 0, 0], ff: [-12, 0, 0] }), { tell: ['heavy', 24], at: [33, 51] }], [10, UP({ hip: [-2.4, 30.2], lean: -5, curl: 5, yaw: 46, hn: [10, 48.6, 10], w: 91, fn: [14, 0, 0], ff: [-12, 0, 0], ha: 6 }), {}],
    [3, UP({ a: 0, hip: [-3, 30.8], lean: -9, curl: 3, hn: [8, 50, 10], w: 96, fn: [14, 0, 0], ff: [-12, 0, 0], ha: 0 }), { ev: 'high', pt: [32, 46] }], [5, P({ a: 0, hip: [-4, 24], lean: 12, curl: 8, yaw: 44, hyaw: 38, hn: [12, 32, 11], w: 88, both: 9, fn: [13, 0, 0], ff: [-15, 1, 34], ha: 2 }), {}], [8, KNEE({ a: 0 }), { tell: ['glint', 18], at: [36, 12], ev: 'knee', pt: [-12, 0] }], [10, KNEE({ a: 0, hip: [-5, 15], curl: 11.4 }), {}],
    [3, KNEE({ a: 0, b: 0, hip: [-6.4, 15.6], lean: 22, hn: [10.6, 16, 12], w: 88, ha: -6 }), { ev: 'low', pt: [34, 6] }], [12, KNEE({ a: 0, b: 0, lean: 25 }), {}], [6, P({ a: 0, b: 0, hip: [-3, 23], lean: 16, curl: 10, hn: [10, 25, 12], w: 72, fn: [12, 0, 0], ff: [-14, 1, 34], ha: 12 }), {}], ...wind({ a: 0, b: 0 }), [6, HOME, {}]] },
  // new. He gives you his back, and what is on it
  guardin: { keys: [[4, P({ hip: [-1, 31], lean: 6, curl: 6, yaw: 74, sl: 0.4, hyaw: 40, hn: [6, 29, 12], w: 110, ha: 10 }), {}], [4, P({ ...BACK, hip: [-2, 26], lean: 24 }), { ev: 'set', pt: [8, 0] }]] },
  guard: { loop: 1, keys: [0, 0.6, 0.9, 0.5].map((d, i) => [7, P({ ...BACK, hip: [-2, 27 - d], hn: [10, 25 - d, 12], ha: 16 + (i === 2 ? 3 : 0) }), {}]) },
  guardhit: { keys: [[3, P({ ...BACK, hip: [3, 26], lean: 33, hn: [14, 22, 12], fn: [13, 0, 0], ha: 20 }), {}], [6, P({ ...BACK, hip: [0, 26.4], lean: 27, hn: [12, 24, 12], fn: [11, 0, 0], ha: 18 }), {}]] },
  guardout: { keys: [[4, P({ hip: [-1, 30], lean: 9, curl: 8, yaw: 76, sl: 0.4, hyaw: 40, hn: [6, 28, 12], w: 112, ha: 12 }), {}], [4, P({ hip: [-0.8, 32], lean: 3 }), {}]] },
  hurt: { keys: [[4, P({ hip: [-4, 32], lean: -17, curl: -10, yaw: 62, hyaw: 32, hn: [6, 40, 13], w: 124, both: undefined, hf: [16, 46, -8], handF: 'open', fn: [8, 5, -24], ff: [-9, 0, 0], ha: -18 }), {}], [5, P({ hip: [-5, 30], lean: -6, yaw: 54, hyaw: 34, hn: [6, 32, 13], w: 108, both: undefined, hf: [14, 37, -8], handF: 'open', fn: [6, 0, 0], ff: [-12, 0, 0], ha: -2 }), {}], [4, P({ hip: [-2, 31.2], lean: 9, curl: 7, hn: [8, 29, 12], w: 84, ff: [-9.6, 0, 0], ha: 8 }), {}]] },
  // killed: he sits down against the shield on his back, and it holds him up; the bow goes off by itself, at nothing
  death: { keys: [[4, P({ hip: [-4, 31.6], lean: -18, curl: -10, yaw: 60, hyaw: 32, hn: [6, 42, 13], w: 130, hf: [15, 46, -8], both: undefined, handF: 'open', fn: [9, 5, -24], ff: [-8, 0, 0], ha: -18 }), {}], [6, P({ hip: [-7, 24], lean: -6, curl: 8, yaw: 52, hyaw: 32, hn: [6, 30, 13], w: 104, both: undefined, hf: [10, 26, -7], handF: 'open', fn: [8, 0, 0], ff: [-6, 0, 0], ha: 14 }), {}], [5, P(dead({ hip: [-13, 12], lean: -16, curl: 8, yaw: 50, hyaw: 34, hn: [2, 16, 13], hf: [4, 18, -7], fn: [11, 1, -16], ff: [5, 0, 0], ha: 10, wn: 1, w: 80 })), { ev: 'off', pt: [20, 14] }],
    [5, P(dead({ hip: [-16, 5.4], lean: -25, curl: 6, yaw: 50, hyaw: 34, hn: [-14, 5, 14], hf: [-2, 9, -8], a: 0, b: 0, legs: { n: [[-3, 14, 7], [8, 3, 8], -8], f: [[-1, 7, -4], [14, 4, -5], -20] }, fn: [0, 0, 0], ff: [0, 0, 0], ha: 16, floorW: [10, 6, 84, 14] })), { ev: 'heap', pt: [-18, 0] }], [6, P(dead({ hip: [-16, 5.4], lean: -22, curl: 16, yaw: 50, hyaw: 34, hn: [-14, 3, 14], hf: [-3, 7, -8], a: 0, b: 0, legs: { n: [[-3, 12, 7], [10, 3, 8], -14], f: [[-1, 6, -4], [14, 4, -5], -24] }, fn: [0, 0, 0], ff: [0, 0, 0], ha: 28, floorW: [12, 5, 88, 14] })), {}], [28, P(dead({ hip: [-16, 5.2], lean: -21, curl: 20, yaw: 50, hyaw: 34, hn: [-14, 3, 14], hf: [-3, 6, -8], a: 0, b: 0, legs: { n: [[-3, 11, 7], [10, 3, 8], -16], f: [[-1, 6, -4], [14, 4, -5], -26] }, fn: [0, 0, 0], ff: [0, 0, 0], ha: 32, floorW: [12, 5, 88, 14] })), {}]] },
};
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS, () => ({ bolt: shaft(13, { wood: [PAL.PHOBOS.bone[4], PAL.PHOBOS.bone[3]], head: [STEEL[3], STEEL[5]], fl: [ROYAL[3], ROYAL[5]], vane: 3.4 }) }));
