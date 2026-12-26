// The Wisdom Fly, remade: a wisdom tooth with the wings of a fly. A great creamy grinder, its four hills and the dark between them, a bad place low down in front that it speaks and spits out of, two green
// eyes, two crooked roots still red at the ends that it carries like legs; feelers on its crown, and four glass wings, long blue ones and short rosy ones.
import { ball, egg, bar, rope, box, join, cut, clay, STUFF, PAL, INK, bakeTable, casts, stage, S, TAU, lerp, clamp, frame3, turn3, go } from '../small/_dead.mjs';
import { hinge, sheet, pane, learn } from './_sails.mjs';
const { FOES_DEAD: FD, ENV: E, PHOBOS: P0, BOSSES_1: B1 } = PAL, BN = FD.bone, MT = B1.meat, IC = E.ice, NE = P0.necro, K0 = INK, RM = [BN, MT, IC, NE];
learn(BN, MT, IC, NE);
export const K = { w: 9, h: 24, back: -90, low: 60 };
const PINK = [BN[0], BN[1], BN[2], MT[4], MT[5], BN[4]];
// p: h the middle of its crown over the floor; x; yaw; pt nod; roll; wf, wn, [fore, hind] pairs of lifts [near fore, near hind, far fore, far hind]; sw swept back; hang; rt [near, far] each root [forward, out] how it is kicked; mo its bad place open 0..1; ey 0 shut 1 2, ex, ez where the eyes look; an the feelers; nw no wings; lies
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 32, T = frame3([p.x || 0, -(p.h ?? 17), 0], [yaw, p.pt ?? -4, p.roll || 0]), mo = p.mo ?? 0.15, W = p.w || [30, -10, 36, -4];
  const glass = (s, root, len, w, lift, sw, R, flex) => { const [A] = hinge(T, root, s, [{ len, lift, sw, hang: p.hang ?? 62 }], turn3([p.wy ?? 72, (p.pt ?? -4) * 0.4])), L = sheet(st); pane(L, A, { len, w, flex, far: s < 0, R }); return L; };
  const far = () => { if (p.nw) return; glass(-1, [2, 1, -5], 17, 5.4, W[3], 10, PINK, 2).under(); glass(-1, [2, -4, -5], 25, 6, W[2], -4, IC, 3).under(); };
  // the roots: one before the other, bent as a wisdom tooth's are, and red where they were pulled
  const root = (i) => { const [k, o] = (p.rt || [[0, 0], [0, 0]])[i], tl = (p.roll || 0) + (p.pt ?? -4) * 0.8, A = T.p([i ? -4.4 : 4.2, 3.6, i ? -1 : 1]), a = ((i ? 104 : 80) - k + tl) / 57.3, b = ((i ? 72 : 110) - k * 1.7 + o + tl) / 57.3, J = [A[0] + Math.cos(a) * 7.4, A[1] + S(a) * 7.4, A[2]], B = [J[0] + Math.cos(b) * 7, J[1] + S(b) * 7, J[2]];
    c.body({ f: rope([A, J, B], [3.3, 1.9, 0.8]), at: [0, 0, 0], mid: J, r: 12.6, R: BN, d: i ? -1 : 0, lo: i ? 1 : 2, cap: i ? 3 : 4, th: STUFF.bone, id: i ? 2 : 4, ramps: RM, tone: ({ x, y }) => { const t = ((x - J[0]) * (B[0] - J[0]) + (y - J[1]) * (B[1] - J[1])) / 49; return t > 0.42 ? { R: MT, d: i ? 0 : 1, th: STUFF.wet } : t > 0.2 ? { R: MT, d: 2, lo: 3 } : 0; } }); };
  root(1); root(0);
  // the crown: four hills with dark valleys between, white as far as its neck
  const pit = (x, y, z) => (z > 2 ? Math.hypot((x - 2.2) / (1.5 + mo * 1.7), (y - 3) / (0.9 + mo * 2.3)) : 9);
  const crown = c.body({ f: cut(0.5, join(1.2, box([0, 0.8, 0], [7.4, 4.4, 6], 3.2), egg([0, 4, 0], [6.2, 2.6, 5]), ...[[4.5, 3.2, 0], [-4.3, 3.2, 0.5], [4.5, -3, -0.9], [-4.3, -3, -0.7]].map(([x, z, y]) => egg([x, -4 + y, z], [3.5, 3.5, 3.2]))), bar([0.1, -9, 9], [0.1, -8, -9], 2.4, 2), bar([-9, -8.4, 0.2], [9, -8.4, 0.2], 1.6, 1.6), ...(mo > 0.3 ? [egg([2.2, 3, 6.4], [1 + mo * 1.6, 0.6 + mo * 2.2, 2.4])] : [])), at: T.at, M: T.M, mid: [0, -0.6, 0], r: 12, R: BN, d: 0, lo: 1, th: STUFF.bone, id: 6, ramps: RM, tone: ({ x, y, z }) => { const q = pit(x, y, z); if (q < 0.6) return mo > 0.5 && q < 0.42 ? { c: NE[mo > 0.8 && q < 0.25 ? 5 : 3] } : { c: MT[0] }; if (q < 1) return { c: MT[1] }; if (y > 4.6 + S(x * 0.8) * 0.7) return -2; if (Math.abs(x - 0.1) < 0.8 && y < -1.6 - Math.abs(z) * 0.1 && y > -7) return -2; return Math.abs(x - 0.1) < 1.6 && y < -3 ? -1 : 0; } });
  // the eyes: two holes, and a green light far down in each
  const ex = p.ex || 0, ez = p.ez || 0; for (const [i, [x, z]] of [[-3.4, 5.6], [3.9, 5.4]].entries()) c.dot(crown, [x, -0.9, z], p.ey === 0 ? [[-1, 0, BN[1]], [0, 1, K0], [1, 1, K0], [2, 0, BN[1]]] : [[0, -1, K0], [1, -1, K0], [i ? -1 : 2, -1, K0], [-1, 0, K0], [2, 0, K0], [-1, 1, K0], [2, 1, K0], [0, 2, K0], [1, 2, K0], [0, 0, NE[3]], [1, 0, NE[p.ey > 1 ? 5 : 4]], [0, 1, NE[2]], [1, 1, NE[3]], ...(p.ey > 1 ? [[0, 0, NE[4]], [1, 1, NE[4]]] : [[ex > 0 ? 1 : 0, ez > 0 ? 1 : 0, NE[1]]])], 8, [6]);
  const { box: b } = c.bake(); if (!p.nw) { glass(1, [-6.4, 1.4, 4], 17, 5.4, W[1], 10, PINK, 2).under(); glass(1, [-6, -3, 4], 25, 6, W[0], -4, IC, 3).under(); } far();
  return { lies: p.lies, body: p.body || [(p.x || 0) - 9, Math.max(b[1], -(p.h ?? 17) - 8), 19, 24], keep: (k) => NE.includes(k) };
};
export const buzz = (i, o = {}) => { const u = [58, 22, -14, 22][i % 4], d = [0, 1, 0, -1][i % 4]; return { h: 17 + [0, 0.6, 1, 0.6][i % 4], w: [u, u - 38 - d * 8, u + 4, u - 32 - d * 8], rt: [[S(i * 0.8) * 7, 0], [S(i * 0.8 + 1.4) * 7, 0]], an: S(i * 0.8) * 0.5, ...o }; };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [3, buzz(i)]) },
  cast: { keys: [[5, buzz(1)], [20, { h: 19, pt: -15, yaw: 40, w: [72, 40, 76, 44], rt: [[34, -20], [20, -26]], mo: 1.1, ey: 2 }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {} });
void [ball, stage, clamp, TAU, go];
