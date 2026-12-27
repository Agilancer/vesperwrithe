// The Ossuary Guard: a man in other men's bones. A great skull for a helm with a green spark in the eye of it, a red plume laid back off its
// crown, a breastplate of ribs, a lesser skull on his shoulder, a grave-linen tabard hemmed in red; and a spear whose haft is a backbone, threaded on a red cord.
import { guard, V3, PAL, M, GD, RED, STEEL, HIDE, clamp, lerp, step, lum, mat, HEADS, SKIRT, PLUME, fold, FG, haft, flatOf, board, off, smooth, strand, S, BONE, VOID, FAULD, gorget, RAG, TAB, GAUNT, grid, plates, make, ribbon, blow, march, backOf, dart, breath, guards, dead } from './_harness.mjs';
const { add, sub, unit } = V3, GLOW = PAL.PHOBOS.necro;
HEADS.boneguard = { rise: 4, fold: -1, px: `
  .......BCCCCC......
  .....BCDEEEEDDC....
  ....BCDEEEEEDDDDC..
  ...BCDEEEEDDDDDDDC.
  ...BCDEEDDDDDDDDDD.
  ...BCDDDDDDDDDDDDDC
  ...ABCDDDCCBBBDDBBB
  ...ABCDDCB####DD###
  ...AABCDDB#GG#DD#G#
  ....ABCCDCC##CDDD#.
  ....AABBCCDDDDD#DD.
  .....A##BCCDDDDDDD.
  ......A#BE#E#E#E#..
  .......BCD#D#D#D...
  .......ABCCDDDDC...
  ........AABBCCB....` };
const LOOK = { id: 'boneguard', skin: PAL.HERO.skin, hat: [BONE[0], BONE[1], BONE[2], BONE[4], BONE[5]], ink: { '#': VOID, g: GLOW[3], G: GLOW[5] } };
export const LEN = 42;
// a link of the haft: a knuckle of bone with a dark join either side of it
const LINK = 3.6;
const point = (c, o, U, W) => { const at = (P) => P.map(([a, b]) => [a, b]); haft(c, o, U, -1.6, 2, 1.7, M.gold); board(c, o, U, W, at([[1.4, -1], [4, -3], [7, -2.6], [15, 0], [7, 2.6], [4, 3], [1.4, 1]]), (a, b) => (Math.abs(b) < 0.5 && a < 11 ? STEEL[2] : b > 0 ? STEEL[a > 8 ? 5 : 4] : STEEL[3])); };
export const spine = (c, h, U, p) => { const W = flatOf(U, p.wr || 0), V = c.V; if (p.lash) { const Q = strand(p.lash.map(([x, y, z]) => [x, -y, z ?? 9]), 6), L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const at = (s) => { let i = 1; while (i < L.length - 1 && L[i] < s) i++; const t = clamp((s - L[i - 1]) / ((L[i] - L[i - 1]) || 1)); return [0, 1, 2].map((k) => lerp(Q[i - 1][k], Q[i][k], t)); }, T = L.at(-1); V.tube(Q, Q.map(() => 0.6), () => RED[3], FG.prop); const n = Math.round(T / (LINK * 1.6)); for (let i = 1; i < n; i++) { const a = at((i - 0.32) * T / n), b = at((i + 0.32) * T / n); V.tube([a, add(a, sub(b, a), 0.5), b], [1.1, 1.9, 1.1], (q) => S.bone(lum(q)), FG.prop + 100 + (i & 1)); } const e = at(T), d = at(T - 4); const u = unit(sub(e, d)); point(c, e, u, flatOf(u)); return; }
  V.tube([add(h, U, -20), add(h, U, LEN)], [1.35, 1.35], (q) => { const s = (q.q * (LEN + 20)) % 4; return BONE[s < 1 ? 1 : s < 2.4 ? 5 : 4]; }, FG.small, { flat0: true, flat1: true }); point(c, add(h, U, LEN), U, W); };
const GAP = PAL.PHOBOS.black[1];
// ribs: pale hoops round a dark hollow, closed on a breastbone
const trunk = ({ u, s, as, full, v }) => { if (u < 1.6) return S.bone(v, -2); if (u < 3.9) return as < 1.7 ? GD[u > 2.7 ? 5 : 3] : M.hide(v, u > 3 ? 1 : 0); if (u > 15.6) return S.bone(v, -1); if (as < 1.1) return BONE[v > 0.3 ? 4 : 3]; const w = ((u + as * 0.3 + 0.6) % 2.9 + 2.9) % 2.9; return w < 1.3 ? GAP : BONE[as > full * 0.3 ? 2 : v > 0.1 ? 4 : 3]; };
const PLATE = [BONE[0], BONE[0], BONE[1], BONE[2], BONE[3], BONE[4]], SKUL = ['..kkkkk...', '.kcddddk..', 'kcddddddk.', 'kcdddddddk', 'kcdkkdkkdk', 'kbckgdkgdk', '.kbcdkddk.', '..kkckdkk.', '..kcdcdck.', '...kkkkk..'];
const lesser = (c) => { const A = c.g.armN, q = add(A.sh, [0.6, -1.4, 6]); const T = { b: BONE[2], c: BONE[3], d: BONE[5], k: VOID, g: GLOW[4] }; const im = pinIm(T); c.V.sprite(im, Math.round(q[0] - 5), Math.round(q[1] - 4), A.sh[2] + 7, FG.small); };
let SK; const pinIm = (T) => (SK ??= grid(SKUL, T));
// the breastplate's ribs sprung out and shut before him like a gate (p.cage: how far, 0 to 1): the far ones dark, the near ones lit
const cage = (c) => { const k = c.p.cage; if (!k) return; const g = c.g, at = (u, a, z) => { const q = g.at(u, 0, 0); return [q[0] + a, q[1], z]; };
  for (const [near, z] of [[0, -3], [1, 10]]) for (let i = 0; i < 6; i++) { const u = 14.6 - i * (k < 0.9 && k > 0.6 ? 2.3 : 2.9), o = (17.5 + [0, 2.4, 3.6, 3.6, 2.8, 1][i]) * k, y = [2.2, 1.4, 0.4, -0.4, -1.2, -2][i], a = at(u, -3 + near * 1.5, z), q = strand([a, [a[0] + o * 0.45, a[1] - y * 0.5 - 1.6 + near * 0.6, z + near * 2], [a[0] + o * 0.86, a[1] - y - 0.6 + near, z + near], [a[0] + o, a[1] - y + 1.6, 4 + near * 3]], 4);
    c.V.tube(q, q.map((_, j) => lerp(1.5, 1.1, j / (q.length - 1))), (e) => (near ? BONE[clamp(step(lum(e), [0, 0.42, 0.8]) + 3, 2, 6)] : BONE[lum(e) > 0.5 ? 2 : 1]), FG.small + 60 + near * 10 + i); } };
const L = PAL.ARMS.linen, CL = mat(PAL.ARMS.ray, 1, [0.1, 0.6, 0.94]), linen = (v, d = 0) => CL(v, d);
export const RIG = guard({ id: 'boneguard', head: LOOK, neck: 2.4, neckS: S.bone, weapon: spine, wlen: LEN + 15, trunk, keep: [GLOW[3], GLOW[5], GAP], build: { shr: 8.3, cw: 1.02, ww: 0.8, foot: 1.02 },
  ...plates(PLATE, null, PAL.PHOBOS.black, { tassets: false, mailArms: true, mailLegs: true, pauld: { n: 1, r: 5 }, armM: [BONE[0], BONE[0], BONE[0], BONE[1], BONE[2], BONE[3]] }),
  cloth: [RAG(linen, { len: 24, dv: -0.36, hem: RED }), ...TAB(linen, RED, { len: 17 }), PLUME({ id: 'plume', root: [8, 0.2], a0: -30, curl: -118, len: 25, ramp: RED, stiff: 0.6, w: [1.4, 2.8, 2.6, 2, 0.7] })],
  over: (c) => { gorget(S.bone)(c); lesser(c); cage(c); },
  stand: { hip: [0, 33], lean: 2, curl: 2, yaw: 54, hyaw: 42, pn: [-1, 0.3, 0.1], hn: [-6, 29, 13], w: 80, both: 17, fn: [7, 0, 0], ff: [-7, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
const COUCH = P({ hip: [-6, 28.6], lean: -3, curl: 0, yaw: 66, hyaw: 44, hn: [-13, 37, 13], w: 90, both: 14, pn: [-0.5, 0.8, 0.4], fn: [10, 1.4, -10], ff: [-14, 0, 0], ha: 2 });
// new. The cord let go: his spear comes down in a chain of knuckles on the flags. Then all of it goes back behind him; and out, level
const LS = { hf: [11, 30, -7], handF: 'open' }, SLACK = P({ ...LS, hip: [-3, 31], lean: -3, curl: -1, yaw: 58, hyaw: 40, hn: [6, 41, 13], w: 90, lash: [[7, 40], [11, 32], [13, 18], [16, 6], [24, 2.4], [33, 2.2], [42, 2.2]], fn: [9, 0, 0], ff: [-9, 0, 0], ha: 6 });
const DR = { ...LS, curl: 3, hyaw: 43, w: -60, hf: [16, 35, -4], fn: [10.6, 0.8, -4], ff: [-10.6, 0, 0], ha: -3 };
// dust off the flags where the head of it was dragged: a low puff and two crumbs
const scuff = (x) => (F) => { for (const [X, Y, n, t] of [[0, 1, 6, 2], [1, 2, 4, 3], [2, 3, 2, 3], [9, 1, 3, 2], [10, 2, 2, 3], [14, 1, 2, 2]]) for (let i = 0; i < n; i++) { const p = Math.round(F.ox + x + X + i), q = F.oy - Y - 1; const k = q * F.w + p; if (!F.img.d[k]) F.img.d[k] = PAL.PHOBOS.grey[t]; } };
const DRAG = P({ ...LS, hip: [-5, 28.6], lean: 6, curl: 4, yaw: 84, hyaw: 44, hn: [-15, 33, 11], w: -90, hf: [16, 35, -4], lash: [[-16, 32], [-23, 26], [-30, 13], [-40, 4], [-52, 2.4], [-62, 2.2], [-70, 2.2]], fn: [11, 1.4, -8], ff: [-11, 0, 0], ha: -4 });
const CAGE = { hip: [-3, 28.4], lean: 7, curl: 6, yaw: 26, hyaw: 36, hn: [-8, 30, 13], w: 184, hf: [4, 27, -8], cage: 1, fn: [9, 0, 0], ff: [-11, 0, 0], ha: 12 };
export const POSES = { IDLE: P(), SLACK, CAGE: P(CAGE) };
const W8 = march(P, { adv: 5, dur: 7, h: 31.6, x0: 9, turn: 6, hipTurn: 5, lift: [4.4, 5.4, 2.6], each: (i, { b, late, s }) => ({ lean: 5, curl: 4, hn: [-5 - s * 0.8, 29.4 + late * 1, 13], w: 82 + s * 1.5 - late, ha: -b * 1.2, hy: late * 0.5 }) }).frames.map((q) => [7, q.p, { go: 5 }]);
export const CLIPS = {
  idle: breath((d, l) => P({ hip: [-d * 0.5, 33 - d], curl: 2 + d * 1.5, hn: [-6 + l * 0.5, 29 - l * 1.1, 13], w: 80 - l * 1.4, ha: d * 2 }), 9),
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  // couched at his side, and run out
  attack: { keys: blow(P, { tell: COUCH, dur: { held: 18, over: 8, found: 8 }, pre: P({ hip: [0, 30.8], lean: 8, yaw: 44, hyaw: 44, hn: [2, 38, 12], w: 90, both: 14, fn: [17, 3, -12], ff: [-10, 0, 0] }), live: [[P({ hip: [7, 28.6], lean: 20, curl: 2, yaw: 2, hyaw: 42, hn: [25, 38, 9], w: 89, both: 7, fn: [22, 0, 0], ff: [-15, 1, 18], ha: -8 }), { hit: [14, -45, 66, 11] }], [P({ hip: [7.8, 28.2], lean: 23, curl: 3, yaw: -4, hyaw: 42, hn: [28, 37.6, 9], w: 89, both: 5, fn: [22, 0, 0], ff: [-15, 1.4, 24], ha: -10 }), { hit: [14, -45, 69, 11], sm: dart(24, 3.4) }]],
    over: P({ hip: [6, 28.4], lean: 18, curl: 4, yaw: 12, hn: [20, 32, 11], w: 84, both: 9, fn: [22, 0, 0], ff: [-15, 1, 16], ha: -2 }) }) },
  lash: { keys: [[6, P({ hip: [-1, 32.6], lean: 0, yaw: 48, hn: [4, 40, 13], w: 92, both: 10, fn: [8, 0, 0], ff: [-8, 0, 0] }), {}], [4, P({ ...LS, hip: [-2, 32], lean: -2, yaw: 54, hn: [5, 42, 13], w: 90, lash: [[7, 41], [16, 40], [26, 34], [34, 24], [41, 14], [48, 8]], fn: [9, 0, 0], ff: [-9, 0, 0] }), {}], [12, SLACK, { ev: 'slack', pt: [30, 0] }], [5, P({ ...LS, hip: [-4, 30], lean: 2, curl: 1, yaw: 72, hyaw: 42, hn: [-6, 40, 13], w: 0, hf: [15, 35, -5], lash: [[-6, 39], [-6, 28], [-2, 14], [6, 4], [16, 2.2], [26, 2.2], [35, 2.2]], fn: [10, 0, 0], ff: [-10, 0, 0] }), {}],
    [4, P({ ...DR, hip: [-4.6, 29.2], lean: 4, yaw: 80, hn: [-13, 35, 12], lash: [[-13, 34], [-18, 24], [-23, 11], [-24, 3.6], [-16, 2.2], [-8, 2.2], [1, 2.2]], fx: scuff(12) }), {}], [3, P({ ...DR, hip: [-4.8, 28.8], lean: 5, yaw: 83, hn: [-14.6, 34, 11], lash: [[-15, 33], [-23, 24], [-31, 10], [-35, 3], [-34, 2.2], [-38, 2.2], [-46, 2.2]], fx: scuff(-24) }), {}],
    [14, DRAG, { tell: ['heavy', 26], at: [-15, 34] }], [12, P({ ...DRAG, hip: [-5.6, 27.8], curl: 5.4, ha: -2 }), {}], [4, P({ ...LS, hip: [0, 30], lean: 5, curl: 2, yaw: 46, hyaw: 44, hn: [-3, 53, 14], w: 0, hf: [13, 34, -6], lash: [[-4, 53], [-14, 56], [-26, 54], [-38, 47], [-48, 38], [-55, 29]], fn: [17, 3.6, -12], ff: [-10, 0, 0], ha: -4 }), {}],
    [3, P({ ...LS, hip: [5, 28.8], lean: 16, curl: 2, yaw: 6, hyaw: 42, hn: [25, 43, 10], w: 90, hf: [-4, 34, -11], lash: [[25, 43], [35, 50], [45, 53], [53, 49], [56, 42], [52, 37]], fn: [20, 0, 0], ff: [-13, 1, 18], ha: -6 }), { hit: [22, -54, 36, 16], sm: ribbon([[4, 58], [16, 60], [30, 59], [44, 58], [55, 54], [60, 45], [56, 36]], 5) }], [4, P({ ...LS, hip: [6, 28.4], lean: 20, curl: 3, yaw: 0, hyaw: 42, hn: [27, 41, 9], w: 90, hf: [-8, 36, -12], lash: [[27, 41], [42, 44.6], [58, 42.6], [72, 40.4], [87, 42]], fn: [20, 0, 0], ff: [-14, 1.4, 24], ha: -8 }), { hit: [24, -50, 82, 14], ev: 'crack', pt: [100, 42], sm: ribbon([[46, 50.4], [62, 48.4], [74, 46.6], [91, 47]], 3.8) }],
    [5, P({ ...LS, hip: [6, 28], lean: 21, curl: 5, yaw: 6, hyaw: 40, hn: [27, 36, 10], w: 90, hf: [-4, 33, -10], lash: [[27, 35], [38, 30], [52, 22], [66, 12], [80, 5], [90, 2.4]], fn: [20, 0, 0], ff: [-14, 1, 20], ha: -2 }), {}], [16, P({ ...LS, hip: [5, 27.6], lean: 20, curl: 8, yaw: 14, hyaw: 38, hn: [24, 30, 11], w: 90, hf: [2, 30, -8], lash: [[25, 29], [31, 20], [36, 8], [44, 2.4], [58, 2.2], [70, 2.2], [78, 2.2]], fn: [20, 0, 0], ff: [-14, 0.6, 14], ha: 10 }), {}],
    [5, P({ ...LS, hip: [2, 30], lean: 7, curl: 3, yaw: 40, hn: [10, 39, 13], w: 90, hf: [9, 33, -6], lash: [[11, 39], [20, 36], [30, 28], [39, 18], [48, 12]], fn: [15, 1.6, -8], ff: [-12, 0, 0], ha: 2 }), {}], [7, P({ hip: [0.6, 32], lean: 3, hn: [7, 34, 13], w: 84, both: 12, ff: [-9, 0, 0] }), { ev: 'link', pt: [30, 34] }], [5, P(), {}]] },
  // new. His breastplate opens at the bone and shuts its ribs in front of him
  ...guards(P, CAGE, { at: [9, 30], into: P({ hip: [-1.6, 31], lean: 2, curl: 2, yaw: 34, hn: [0, 30, 13], w: 130, hf: [6, 29, -7], cage: 0.45, fn: [8.4, 1, -4], ff: [-9, 0, 0], ha: 4 }), hit: { hip: [-6.4, 28], lean: 0, cage: 0.8, ha: 18 }, hit2: { hip: [-4.6, 28.2], lean: 4, cage: 0.92, ha: 14 }, each: (i) => ({ cage: i & 1 ? 0.74 : 1 }) }),
  hurt: { keys: [[4, P({ hip: [-4, 32], lean: -18, curl: -10, yaw: 60, hyaw: 32, hn: [1, 38, 13], w: 58, hf: [16, 47, -8], handF: 'open', fn: [8, 5, -24], ff: [-9, 0, 0], ha: -18 }), {}], [5, P({ hip: [-5, 30], lean: -6, curl: 0, yaw: 54, hyaw: 34, hn: [2, 29, 13], w: 66, hf: [13, 38, -8], handF: 'open', fn: [6, 0, 0], ff: [-12, 0, 0], ha: -2 }), {}], [4, P({ hip: [-2, 31.4], lean: 9, curl: 7, hn: [4, 26, 13], w: 80, fn: [8, 0, 0], ff: [-9.6, 0, 0], ha: 8 }), {}]] },
  // killed: the red cord parts, his spear goes to knuckles; he looks at what is left of it, kneels, and bows down over it
  death: { keys: [[5, P({ hip: [-4, 31.4], lean: -18, curl: -10, yaw: 58, hyaw: 32, hn: [4, 42, 13], w: 90, hf: [15, 45, -8], handF: 'open', lash: [[5, 42], [14, 44], [24, 40], [32, 30], [40, 20], [48, 14]], fn: [9, 5, -24], ff: [-8, 0, 0], ha: -18 }), {}], [7, P({ hip: [-3, 29], lean: 6, curl: 12, yaw: 48, hyaw: 32, hn: [10, 34, 13], w: 90, hf: [13, 29, -7], handF: 'open', lash: [[11, 33], [13, 22], [14, 10], [20, 3], [32, 2.2], [44, 2.2]], fn: [7, 0, 0], ff: [-11, 1, 24], ha: 22 }), { ev: 'slack', pt: [30, 0] }], [9, P(dead({ hip: [-6, 16], lean: 14, curl: 20, yaw: 44, hyaw: 32, hn: [12, 20, 13], hf: [14, 19, -6], handN: 'fist', lash: [[13, 19], [15, 10], [18, 3], [28, 2.2], [42, 2.2], [54, 2.2]], wn: 1, fn: [-13, 1, 62], ff: [-19, 1, 64], ha: 28 })), { ev: 'knee', pt: [0, 0] }],
    [5, P(dead({ hip: [-10, 13], lean: 50, curl: 26, yaw: 46, hyaw: 38, hn: [20, 6, 13], hf: [22, 6, -5], handN: 'fist', wn: 1, lash: [[21, 5], [28, 2.4], [38, 2.2], [50, 2.2], [62, 2.2]], fn: [-22, 1, 72], ff: [-26, 1, 72], ha: 24 })), {}], [5, P(dead({ hip: [-13, 11], lean: 80, curl: 28, yaw: 50, hyaw: 40, hn: [28, 3, 13], hf: [22, 3, -7], hold: 0, lash: [[32, 2.4], [40, 2.2], [50, 2.2], [62, 2.2], [70, 2.2]], wn: 1, handN: 'fist', fn: [-26, 1, 76], ff: [-30, 1, 76], ha: 14 })), { ev: 'heap', pt: [18, 0] }], [30, P(dead({ hip: [-14, 10.4], lean: 84, curl: 28, yaw: 50, hyaw: 40, hn: [28, 2.6, 13], hf: [22, 3, -7], lash: [[32, 2.4], [40, 2.2], [50, 2.2], [62, 2.2], [70, 2.2]], wn: 1, handN: 'fist', fn: [-26, 1, 78], ff: [-30, 1, 78], ha: 14 })), {}]] },
};
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS);
