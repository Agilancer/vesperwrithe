// The Wisdom Fly, remade: a wisdom tooth with the wings of a fly. A great creamy grinder, its four hills and the dark between them, a bad place low down in front that it speaks and spits out of, two green
// eyes, two crooked roots still red at the ends that it carries like legs; feelers on its crown, and four glass wings, long blue ones and short rosy ones.
import { ball, egg, bar, rope, box, join, cut, clay, STUFF, PAL, INK, bakeTable, casts, stage, S, TAU, lerp, clamp, frame3, turn3, go } from '../small/_dead.mjs';
import { hinge, sheet, pane, learn, aimed, round } from './_sails.mjs';
const { FOES_DEAD: FD, ENV: E, PHOBOS: P0, BOSSES_1: B1 } = PAL, BN = FD.bone, MT = B1.meat, IC = E.ice, NE = P0.necro, K0 = INK, RM = [BN, MT, IC, NE];
learn(BN, MT, IC, NE);
export const K = { w: 9, h: 24, back: -90, low: 60 };
const STN = E.stone; learn(STN);
const PINK = [BN[0], BN[1], BN[2], BN[2], BN[3], BN[4]];
// p: h the middle of its crown over the floor; x; yaw; pt nod; roll; wf, wn, [fore, hind] pairs of lifts [near fore, near hind, far fore, far hind]; sw swept back; hang; rt [near, far] each root [forward, out] how it is kicked; mo its bad place open 0..1; ey 0 shut 1 2, ex, ez where the eyes look; an the feelers; nw no wings; lies
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? -26, T = frame3([p.x || 0, -(p.h ?? 17), 0], [yaw, p.pt ?? -4, p.roll || 0]), mo = p.mo ?? 0.15, W = p.w || [30, -10, 36, -4];
  const glass = (s, r0, len, w, lift, sw, R, flex) => { const root = p.inv ? [-r0[0], -r0[1], r0[2]] : r0, [A] = hinge(T, root, s, [{ len, lift, sw, hang: p.hang ?? 62 }], turn3([p.wy ?? 72, p.wp ?? (p.pt ?? -4) * 0.4])), L = sheet(st); pane(L, A, { len, w, flex, far: s < 0, R }); return L; };
  const ws = p.ws || 0, far = () => { if (p.nw) return; if (p.cross) return; glass(-1, [2, 1, -5], 17, 5.4, W[3], 10 + ws, PINK, 2).under(); glass(-1, [2, -4, -5], 25, 6, W[2], -4 + ws, IC, 3).under(); };
  // the roots: one before the other, bent as a wisdom tooth's are, and red where they were pulled
  const tips = []; const root = (i) => { const [k, o] = (p.rt || [[0, 0], [0, 0]])[i], tl = (p.roll || 0) + (p.pt ?? -4), A = T.p([i ? -4.4 : 4.2, 3.6, i ? -1 : 1]), a = ((i ? 112 : 70) - k + tl) / 57.3, b = ((i ? 88 : 98) - k * 1.7 + o + tl) / 57.3, J = [A[0] + Math.cos(a) * 7.4, A[1] + S(a) * 7.4, A[2]], B = [J[0] + Math.cos(b) * 7, J[1] + S(b) * 7, J[2]]; tips.push(B);
    c.body({ f: rope([A, J, B], [3.3, 1.9, 0.8]), at: [0, 0, 0], mid: J, r: 12.6, R: BN, d: i ? -1 : 0, lo: i ? 1 : 2, cap: i ? 3 : 4, th: STUFF.bone, id: i ? 2 : 4, ramps: RM, tone: ({ x, y }) => { const t = ((x - J[0]) * (B[0] - J[0]) + (y - J[1]) * (B[1] - J[1])) / 49; return t > 0.42 ? { R: MT, d: i ? 0 : 1, th: STUFF.wet } : t > 0.2 ? { R: MT, d: 2, lo: 3 } : 0; } }); };
  root(1); root(0);
  // the crown: four hills with dark valleys between, white as far as its neck
  const pit = (x, y, z) => (z > 2 ? Math.hypot((x - 0.2) / (2.3 + mo * 1.3), (y - 3) / (0.9 + mo * 2.3)) : 9);
  const crown = c.body({ f: cut(0.5, join(1.2, box([0, 0.8, 0], [7.4, 4.4, 6], 3.2), egg([0, 4, 0], [6.2, 2.6, 5]), ...[[4.5, 3.2, 0], [-4.3, 3.2, 0.5], [4.5, -3, -0.9], [-4.3, -3, -0.7]].map(([x, z, y]) => egg([x, -4 + y, z], [3.5, 3.5, 3.2]))), bar([0.1, -9, 9], [0.1, -8, -9], 2.4, 2), bar([-9, -8.4, 0.2], [9, -8.4, 0.2], 1.6, 1.6), ...(mo > 0.3 ? [egg([0.2, 3, 6.4], [1.6 + mo * 1.3, 0.6 + mo * 2.2, 2.4])] : [])), at: T.at, M: T.M, mid: [0, -0.6, 0], r: 12, R: BN, d: 0, lo: 1, th: STUFF.bone, id: 6, ramps: RM, tone: ({ x, y, z }) => { const q = pit(x, y, z); if (q < 0.6) return p.gl && q < 0.42 ? { c: NE[mo > 0.8 && q < 0.25 ? 5 : 3] } : { c: MT[0] }; if (q < 1) return { c: MT[1] }; if (y > 4.6 + S(x * 0.8) * 0.7) return -2; if (p.dead && z > 0 && Math.abs(x + 1 - Math.abs(((y + 20) % 4) - 2) * 0.9) < 0.6) return { c: BN[0] }; return Math.abs(x - 0.1) < 1.2 && y < -5 ? -2 : 0; } });
  // the eyes: two holes, and a green light far down in each
  const ex = p.ex || 0, ez = p.ez || 0; void ez; for (const [i, [x, z]] of [[-3.4, 5.6], [3.9, 5.4]].entries()) c.dot(crown, [x, -0.9, z], p.ey === 0 ? [[-1, 0, BN[1]], [0, 1, K0], [1, 1, K0], [2, 0, BN[1]]] : [[-1, -1, K0], [0, -1, K0], [1, -1, K0], [2, -1, K0], [i ? 3 : -2, -2, BN[1]], [i ? 2 : -1, -2, BN[1]], [i ? -1 : 2, 0, K0], [i ? 2 : -1, 0, K0], [0, 0, NE[p.ey > 1 ? 5 : 4]], [1, 0, NE[p.ey > 1 ? 5 : 4]], [0, 1, NE[3]], [1, 1, NE[3]], [-1, 1, BN[1]], [2, 1, BN[1]], [ex > 0 ? 1 : 0, 0, p.ey > 1 ? NE[5] : NE[2]], [0, 2, BN[1]], [1, 2, BN[1]]], 8, [6]);
  const { box: b } = c.bake(); if (!p.nw && !p.cross) { glass(1, [-6.4, 1.4, 4], 17, 5.4, W[1], 10 + ws, PINK, 2).under(); glass(1, [-6, -3, 4], 25, 6, W[0], -4 + ws, IC, 3).under(); } far();
  // both long wings shut across its mouth, with the shut lids over them
  if (p.cross) for (const s of [-1, 1]) { const L = sheet(st), a = 0.34, u = [-s * Math.cos(a), S(a), 0], v = [s * S(a) * -1, -Math.cos(a), 0], C = T.p([0, 0, 0]), o = [C[0] + s * 11, C[1] + 0.6, 0]; pane(L, { o, u, v: v.map((k) => -k), n: [0, 0, 1], len: 24 }, { len: 24, w: 5, flex: 0, far: s < 0, R: IC }); L.over(2); }
  // the tracks of its two roots as it falls; and the lip of the floor it has broken
  if (p.fall) { const L = sheet(st); for (const [x, y] of tips) { L.line([[x, y - 3], [x, y - 9]], BN[4]); L.line([[x, y - 9], [x, y - 16]], BN[2]); } L.under(); }
  if (p.lip) { const L = sheet(st), X = p.x || 0; for (const [P, a] of [[[[-15, 0], [-13, -3], [-8, -4], [-6, 0]], 0], [[[6, 0], [8, -5], [12, -3], [16, 0]], 1], [[[-7, 0], [-5, -3], [-1, -2], [0, 0]], 1], [[[0, 0], [2, -3], [6, -2], [7, 0]], 0]]) { L.poly(P.map(([x, y]) => [x + X, y]), STN[3 + a]); L.line([[P[0][0] + X, P[0][1] - 1], [P[1][0] + X, P[1][1]], [P[2][0] + X, P[2][1]]], STN[5 + a]); } L.over(2); }
  return { lies: p.lies, body: p.body || [(p.x || 0) - 9, Math.max(b[1], -(p.h ?? 17) - 8), 19, 24], keep: (k) => NE.includes(k) };
};
export const buzz = (i, o = {}) => { const u = [36, 16, -14, 16][i % 4], d = [0, 1, 0, -1][i % 4]; return { h: 17 + [0, 0.6, 1, 0.6][i % 4], w: [u, u - 38 - d * 8, u + 4, u - 32 - d * 8], rt: [[S(i * 0.8) * 7, 0], [S(i * 0.8 + 1.4) * 7, 0]], an: S(i * 0.8) * 0.5, ...o }; };
// turned over, its roots in the air and its hills down
const OVER = (o = {}) => ({ inv: 1, wp: 0, pt: 180, h: 13, yaw: 26, ey: 2, mo: 0.2, rt: [[0, 0], [0, 0]], ...o });
const tired = (i) => { const a = S((i / 4) * TAU), b = S((i / 4) * TAU + 1.9); return OVER({ h: 5.4, lies: 1, lip: 1, x: a * 0.8, yaw: 26 + a * 5, w: [-8 + (i & 1) * 9, -26 - (i & 1) * 6, -2 + (i & 1) * 7, -20 - (i & 1) * 6], hang: 40, rt: [[a * 26, a * 20], [b * 26, -b * 20]], ey: 1, ex: a, mo: 0.6, body: [-10, -30, 21, 30] }); };
// shut: roots drawn up under it, lids down, wings laid flat down its back; nothing left out but enamel
const SHUT = (o = {}) => ({ h: 14, pt: 8, yaw: -20, cross: 1, w: [-62, -74, -56, -70], hang: 20, wy: 60, rt: [[-52, -70], [34, 64]], ey: 0, mo: 0, body: [-12, -26, 25, 26], ...o });
const LAID = (o = {}) => ({ lies: 1, h: 7.8, pt: 98, wp: 0, yaw: -14, w: [6, -10, 4, -8], hang: 48, rt: [[12, 0], [-14, 0]], ey: 0, mo: 0.8, dead: 1, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [3, buzz(i)]) },
  walk: { loop: true, speed: 0, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [2, buzz(i, { pt: 12, rt: [[-22 + S(i * 0.8) * 5, 0], [-26 + S(i * 0.8 + 1) * 5, 0]] })]) },
  // it sits back in the air with its roots out before it, and what is bad in it comes up green
  cast: { tell: [1, 'glint', 29, [6, -15]], sfx: { 0: 'creak', 2: 'squelch' }, keys: [[5, buzz(1)], [29, { h: 19, pt: -32, yaw: -44, wp: 4, wy: 40, ws: 34, w: [8, -20, 20, -8], hang: 40, rt: [[-34, -8], [-44, 0]], mo: 1.5, gl: 1, ey: 2 }], [5, { h: 16, pt: 14, yaw: -36, w: [6, -30, 12, -24], rt: [[-30, 10], [-34, 10]], mo: 1.2, gl: 1, ey: 2, cast: ['spit', 7, 12] }], [9, { h: 16, pt: 10, w: [-20, -50, -14, -44], rt: [[-16, 0], [-20, 0]], mo: 0.6, ey: 1 }], [16, buzz(3)]] },
  // new: right over him it turns over, hills down; and comes down on them
  upend: { tell: [2, 'heavy', 34, [0, -8]], sfx: { 0: 'creak', 2: 'tick' }, keys: [[5, { h: 17, pt: 60, wp: 0, yaw: -10, w: [60, 20, 66, 26], rt: [[10, 0], [10, 0]], ey: 2 }], [5, { h: 16, pt: 122, wp: 0, inv: 1, yaw: 10, w: [20, -20, 26, -14], rt: [[-10, 0], [-10, 0]], ey: 2 }], ...[0, 1, 2, 3].map((i) => [[9, 9, 9, 7][i], i === 3 ? OVER({ h: 21, w: [84, 76, 90, 82], hang: 24, rt: [[8, 30], [-8, -30]], mo: 1 }) : OVER({ h: 15 + (i & 1), yaw: 26 + [6, -6, 6, -6][i], w: [[64, 30][i & 1], [38, 4][i & 1], [70, 36][i & 1], [44, 10][i & 1]], rt: [[8, 30], [-8, -30]], mo: 0.9 })])] },
  drop: { loop: true, sfx: {}, hit: { 0: [-10, -22, 21, 24], 1: [-10, -22, 21, 24] }, keys: [0, 1].map((i) => [3, OVER({ h: 11, fall: 1, yaw: 24 + i * 6, w: [82, 74, 88, 80], hang: 24, rt: [[4, 10], [-4, -10]] })]) },
  gnash: { sfx: { 0: 'grind', 2: 'grind' }, keys: [0, 1, 2, 3].map((i) => [4, OVER({ h: [6.4, 5, 5, 5][i], lies: 1, lip: 1, x: [-1, 1, -1, 0][i], yaw: [10, 44, 14, 34][i], w: [[84, 76, 90, 82], [10, -20, 16, -14], [-14, -40, -8, -34], [4, -20, 10, -14]][i], hang: 30, rt: [[-14 + i * 6, 0], [14 - i * 6, 0]] })]) },
  // it is in as far as its neck, and its roots wave about in the air for something to hold
  spent: { loop: true, sfx: { 0: 'creak' }, keys: [0, 1, 2, 3].map((i) => [7, tired(i)]) },
  wrest: { sfx: { 0: 'step' }, keys: [[5, OVER({ h: 14, pt: 140, yaw: 10, w: [50, 10, 56, 16], rt: [[-20, 0], [20, 0]] })], [5, { h: 19, pt: 70, wp: 0, yaw: -10, w: [-20, -50, -14, -44], ey: 2 }], [5, { h: 18, pt: 16, w: [40, 0, 46, 6], ey: 1 }]] },
  guard: { sfx: { 0: 'tick' }, keys: [[4, { h: 16, pt: 6, w: [-20, -50, -14, -44], rt: [[-30, -30], [16, 30]], ey: 1, mo: 0 }], [14, SHUT()], [14, SHUT({ h: 13.4 })], [5, buzz(3)]] },
  jolt: { sfx: { 0: 'clank' }, keys: [[4, SHUT({ x: -4, pt: -8, h: 14, body: [-16, -26, 25, 26] })], [5, SHUT({ x: -2, pt: 22, body: [-14, -26, 25, 26] })], [4, buzz(3)]] },
  hurt: { sfx: { 0: 'creak' }, keys: [[4, { x: -4, h: 18, pt: -34, wp: 0, w: [80, -40, 20, 70], rt: [[44, 0], [30, 20]], ey: 0, mo: 1.2 }], [6, { x: -2, h: 16, pt: 18, wp: 0, w: [-10, -50, 50, 10], rt: [[-20, 20], [-30, 0]], ey: 0, mo: 0.8 }]] },
  // drawn: it goes over, and lies on its side with its roots out, and it is only a tooth
  death: { sfx: { 0: 'creak', 3: 'clank' }, keys: [[5, { x: -2, h: 19, pt: -50, wp: 0, w: [84, -30, 30, 60], rt: [[50, 0], [30, 20]], ey: 0, mo: 1.3 }], [6, { h: 16, pt: 30, wp: 0, w: [60, 80, 66, 86], rt: [[-10, 0], [-30, 0]], ey: 0, mo: 1 }], [4, { h: 13, pt: 66, wp: 0, w: [50, 70, 56, 76], rt: [[0, 0], [-20, 0]], ey: 0, mo: 1 }], [5, LAID({ h: 10, pt: 112, w: [36, 24, 50, 38] })], [6, LAID({ h: 7.6, pt: 90, w: [10, -4, 12, 0] })], [40, LAID()]] },
};
// a splinter off its own crown, green on the broken side
const chip = aimed('chip', 2, (L, q, i) => { const P = i ? [[-4, -2], [0, -4], [5, 0], [1, 3], [-3, 3]] : [[-3, -3], [3, -3], [5, 1], [0, 4], [-4, 1]]; L.poly(P.map(([u, v]) => q(u, v)), BN[4]); L.poly([q(-3, 0), q(1, 0), q(4, 1), q(0, 3.6), q(-3.6, 1.6)], NE[3]); L.poly([q(-2, 1.4), q(1, 1.2), q(0, 3)], NE[4]); L.dot(q(0, -2), BN[5]); L.poly([q(-4, 0), q(-9, i ? 1.6 : -1.2), q(-4, 2)], NE[2]); });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { chip } });
void [ball, stage, clamp, TAU, go, lerp, round];
