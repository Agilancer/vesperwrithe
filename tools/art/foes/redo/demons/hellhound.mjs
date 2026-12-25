// The Hellhound, remade: a mastiff of the pit, all chest and neck, hide like a cooled lava-flow with the heat still showing in its cracks, two short horns laid back over its ears, and for a mane
// a fire that has never gone out. The fire says what it is about to do: it lies low when the hound does, streams when it runs, and stands up tall round it when it means to be let alone.
import { STUFF, PAL, INK, bakeTable, casts, S, TAU, clay, egg, ball, bar, rope, slab, join, lerp, clamp, turn3, mul, go } from '../small/_small.mjs';
import { dog, hair, trot } from '../small/_dog.mjs';
import { jet, comet } from './_pit.mjs';
const { FOES_ELEMENTS: EL, FOES_BEASTS: BS } = PAL, HO = EL.hell, HF = EL.hellfire, HN = PAL.PHOBOS.bone, PT = BS.petal, TK = BS.tusk, EM = BS.ember, LV = [EM[0], EM[1], EM[2], EM[3], EM[4], EM[5]];
export const K = { w: 12, h: 30, back: -90, fore: 60 };
const COAT = [0.06, 0.22, 0.44, 0.68, 0.92], X0 = [12, -14], HK = 1.12;
// the cracks: three long ones down the ribs and one round the haunch, each a line that forks; g how hot they are, 0..2
const seg = (x, y, [ax, ay, bx, by]) => { const dx = bx - ax, dy = by - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)); return Math.hypot(x - ax - dx * t, y - ay - dy * t); };
const LINES = [[7, -4.6, 4.4, -1.4], [4.4, -1.4, 6, 2.2], [6, 2.2, 3.4, 5.6], [4.4, -1.4, 0.6, 0.2], [0.6, 0.2, -1.2, 3.6], [-2.6, -5.6, -4.2, -1.6], [-4.2, -1.6, -8, -0.4], [-4.2, -1.6, -3.4, 2]], HAUNCH = [[-2, -16.4, -5, -13], [-5, -13, -3.4, -9.4]];
const crack = (x, y, z, g, Q = LINES) => (z < -1 ? 0 : Q.some((l) => seg(x, y, l) < 0.62) ? (g > 1 ? 4 : g > 0 ? 3 : 1) : g > 1 && Q.some((l) => seg(x, y, l) < 1.5) ? 2 : 0);
// a tongue of fire: rooted at a, l long, leaning toward ang (degrees: 90 straight up, 180 straight back), its tip curling; all of it bright at the root and dark at the tip
const flame = (c, at, l, ang, w, ph, id, d = 0) => { const a = ang / 57.3, b = a + S(ph) * 0.35 - 0.24, m = [at[0] + Math.cos(a) * l * 0.5, at[1] - S(a) * l * 0.5, at[2]], e = [m[0] + Math.cos(b) * l * 0.56, m[1] - S(b) * l * 0.56, at[2]];
  c.body({ f: rope([at, m, e], [w, w * 0.78, 0.35]), at: [0, 0, 0], mid: m, r: l * 0.62 + w + 1, R: HF, d, lo: 1, id, ao: 0, shade: 0, tone: ({ x, y }) => { const t = Math.hypot(x - at[0], y - at[1]) / l; return { c: HF[t < 0.3 ? 5 : t < 0.52 ? 4 : t < 0.8 ? 3 : 2] }; } }); };
const D = {
  R: HO, th: COAT, h: 21.4, cx: 7, back: 9.4, hk: HK, neck: 7.6, jaw: [0.8, 2.6, 0], tl: [-10, 7, 0.6], hz: 4.8, fz: 4.4, sw: 4.6, paw: 2.2, meta: 6.6, past: 3, clawn: 1,
  hind: [9, 8.8], hr: [5, 3, 1.9], fore: [7.8, 8], fr: [3.9, 2.8, 1.95], claw: TK,
  tail: { n: 7, l: 2.9, r: (t) => lerp(1.7, 0.8, t), tip: (c, P) => { const A = P[P.length - 1], B = P[P.length - 3], a = Math.atan2(-(A[1] - B[1]), A[0] - B[0]) * 57.3; flame(c, [lerp(A[0], B[0], 0.4), lerp(A[1], B[1], 0.4), A[2] + 1], 9, a + 8, 1.9, (TW.w || 0) + 1, 46); flame(c, [A[0], A[1], A[2] + 0.6], 6, a - 22, 1.2, (TW.w || 0) + 3, 47); } },
  leg: ({ x, y, z, nx, ny }, i, s) => (s > 0 && ny < -0.5 ? 1 : 0),
  trunk(c, { T, B, L, N, p }) {
    const o = { at: T.at, M: T.M, R: HO, th: COAT, lo: 0 }, nl = (q) => { const d = q.map((v, i) => v - T.at[i]), M = T.M; return [0, 1, 2].map((j) => M[0][j] * d[0] + M[1][j] * d[1] + M[2][j] * d[2]); }, NE = nl(N.p([L - 0.4, 0.6, 0])), pel = nl(B.p([-9, -0.4, 0])), rmp = nl(B.p([-12.6, 0.8, 0])), lo = nl(B.p([0, 0, 0]));
    c.body({ ...o, f: join(1.8, egg([0.6, 0.8, 0], [9.4, 8.8, 6.4], [0, 6, 0]), egg([5.4, -1.6, 0], [5.6, 7.2, 5.8]), egg([1.4, -6, 0], [5.6, 3.2, 3.4]), bar([-5, -1.6, 0], lo, 5.6, 4.7), bar(lo, pel, 4.7, 5.4), egg(rmp, [4.4, 4.8, 4.8]), bar([5.6, -3, 0], NE, 6.2, 4.8)), mid: [-4, -1, 0], r: 32, id: 10, tone: ({ x, y, z, ny, nz }) => { const e = Math.hypot((x - 9.4) / 3.4, (y - 2.6) / 4.4); if (TW.g > 1 && e < 1) return { c: LV[e < 0.42 ? 5 : e < 0.74 ? 4 : 3] }; const k = nz > -0.2 ? crack(x, y, z, TW.g) : 0; if (k) return { c: LV[k] }; return ny < -0.55 ? Math.max(1, hair(-x + y * 0.7, y, 5, 1.6, 0.2)) : hair(-x + y * 0.7, y + x * 0.2, 5, 1.6, 0.18); } });
    // the mane: tongues of fire from the poll to the croup, leaned back by a (degrees off upright), hk how tall
    const h = p.hk ?? 1, a = p.ma ?? 40, roots = [[...N.p([L * 0.92, -3.6, 0]), 0.86], [...N.p([L * 0.36, -5, 0]), 1.12], [...T.p([5, -8.4, 0]), 1.3], [...T.p([0.6, -9, 0]), 1.16], [...T.p([-4, -7.4, 0]), 0.92], [...B.p([-3.2, -4.8, 0]), 0.74], [...B.p([-8.4, -5, 0]), 0.6]];
    for (const [i, [x, y, z, k]] of roots.entries()) { const l = 10.4 * k * h * (1 + S(TW.w * 1.7 + i * 2.1) * 0.14); if (l < 2) continue; flame(c, [x + 1.2, y + 1.6, z - 1.6], l * 0.82, 90 + a - 10 + S(TW.w + i) * 7, 2.6, TW.w + i * 1.3 + 1, 14 + (i & 1), -1); flame(c, [x - 1, y + 1.6, z + 1.2], l, 90 + a + S(TW.w + i * 1.7) * 7, 2.9, TW.w + i * 1.9, 16 + (i & 1)); }
    // the mane thrown forward before its face, a shield of six tongues fanned about the brow; sh how far
    if (p.sh) for (const [i, [x, y, a9, l]] of [[0.4, -4, 74, 17], [2.4, -3.4, 50, 21], [4, -2, 27, 23], [4.6, 0.6, 5, 22], [3.6, 3, -17, 19], [1.6, 5, -40, 14]].entries()) { const q = N.p([L + x, y, 0]); flame(c, [q[0], q[1], q[2] - 7 + (i & 1)], l * p.sh * (1 + S(TW.w * 1.7 + i * 2.3) * 0.1), a9 + S(TW.w + i) * 5, 3.4, TW.w + i * 1.3, 70 + i); }
  },
  head(c, { H, J, p }) {
    TW.m = go(H.M, [5 * HK, 2.9 * HK, 0], H.at); TW.n = go(H.M, [12.4 * HK, 0, 0], H.at); const jw = p.jw || 0, o = { at: H.at, M: H.M, k: HK, R: HO, th: COAT, lo: 1 }, hp = (q) => H.p(q.map((v) => v * HK)), hot = TW.g > 1;
    for (const s of [-1, 1]) if (s < 0) horn(c, H, s);
    // the underjaw, and the furnace over it
    const jb = c.body({ at: J.at, M: J.M, k: HK, R: HO, th: COAT, lo: 0, d: -1, f: join(0.6, bar([-1.2, 0.2, 0], [4, 1.4, 0], 2.7, 2.2), bar([4, 1.4, 0], [8.6, 0.8, 0], 2.2, 1.7)), mid: [4, 1, 0], r: 8, id: 28, tone: ({ y, x }) => (y < 0.2 && x > 1.4 ? { c: hot ? LV[2] : PT[2] } : 0) });
    if (jw > 0.2) c.body({ at: H.at, M: H.M, k: HK, f: bar([0.6, 1.8, 0], [5.4, 2.6 + jw * 2.4, 0], 1.9, 1.2), mid: [4, 2, 0], r: 6, R: PT, id: 27, d: 0, tone: ({ x }) => ({ c: hot ? LV[x < 3 ? 5 : 4] : x < 2.6 ? LV[3] : LV[1] }) });
    const h = c.body({ ...o, f: join(1.1, egg([0, -0.8, 0], [4.9, 4.4, 4.5]), egg([-1.4, 1.2, 0], [3.6, 3.8, 4]), bar([3.4, -0.2, 0], [8.8, 0.8, 0], 3.3, 2.6), bar([2.6, -3, 2.3], [4.8, -2.2, 2.1], 1.2, 0.9)), mid: [3.4, 0, 0], r: 10, id: 30, tone: ({ x, y, z, ny, nz }) => (y > 2.3 && x > 2.6 ? { c: PT[1] } : x > 4.6 && x < 8 && y > -1.4 && y < 0.6 && Math.abs(((x + y * 0.5 + 20) % 1.9) - 0.9) < 0.42 && nz > 0.4 ? -1 : 0) });
    c.body({ at: H.at, M: H.M, k: HK, f: ball([10.8, -0.4, 0], 1.6), mid: [10.8, 0, 0], r: 3, R: HO, d: -2, lo: 0, th: STUFF.wet, id: 31 });
    for (const [x, l] of [[9.4, 3], [7.4, 1], [5.8, 2], [4.2, 1]]) c.dot(h, [x, 2.4, 1.6], Array.from({ length: l }, (_, i) => [0, i + 1, i ? TK[2] : TK[3]]), 9);
    if (jw > 0.15) for (const [x, l] of [[8, 2], [5, 1]]) c.dot(jb, [x, -0.6, 1.4], Array.from({ length: l }, (_, i) => [0, -i, i ? TK[3] : TK[2]]), 9);
    c.dot(h, p.rl ? [3, -1, 3] : [3.6, -1.4, 3], p.ey === 0 ? [[-1, 0, INK], [0, 0, INK], [1, 0, INK]] : [[-1, -1, INK], [0, -1, INK], [1, -1, INK], [-1, 0, INK], [0, 0, EM[5]], [1, 0, EM[4]], [2, 0, INK], [0, 1, HO[1]], [1, 1, HO[1]]], 6, [30]);
    { const er = p.er || 0, a = lerp(18, 74, er); c.body({ at: hp([-2, -2.8, 3.4]), k: HK, M: mul(H.M, turn3([18, -a, 8])), f: slab([[-1.9, 1.2], [-1, -2.6], [0.2, -5], [1.4, -2.2], [1.8, 1.2]], 0.9, 0.6), mid: [0, -1.6, 0], r: 5, R: HO, d: 0, lo: 1, th: COAT, id: 32 }); }
    horn(c, H, 1);
  },
};
const horn = (c, H, s) => c.body({ f: rope([[-0.6, -3.6, s * 2.6], [-3.6, -6.2, s * 4], [-7.4, -6.8, s * 4.8], [-10.4, -9, s * 4.8]].map((q) => q.map((v) => v * HK)), [2, 1.7, 1.2, 0.3]), at: H.at, M: H.M, mid: [-5.4, -6.6, s * 4], r: 9, R: HN, d: s < 0 ? -2 : 0, lo: s < 0 ? 0 : 1, th: STUFF.bone, id: s < 0 ? 9 : 33, tone: ({ x }) => (((-x + 40) % 3) < 0.8 ? -1 : 0) });
const MAW = new Set([PT[1], PT[2], ...LV]);
const TW = { w: 0, g: 1 };   // the key's own fire: w its flicker, g how hot the cracks are
export const paint = (st, f, p) => { TW.w = p.w || 0; TW.g = p.g ?? 1; const c = clay(st), X = p.x || 0; dog(c, p, D);
  for (const [i, [x, u, l, a, z]] of (p.low || []).entries()) flame(c, [X + x, -u, z ?? 13], l, a, 1.9, TW.w + i * 1.7, 74 + i);
  for (const [i, [x, u, l, a]] of (p.trail || []).entries()) flame(c, [X + x, -u, 4 - i], l, a, 2.2, TW.w + i * 1.7, 76 + (i & 3));
  const { box: b } = c.bake(); 
  // when it charges, the fire goes before it: a bow of it over its brow and under its breast, meeting ahead of its teeth
  const n = p.bow; return { after: p.jet ? jet(st, [TW.m[0] + p.jet[0], -TW.m[1] - 1, ...p.jet.slice(1)], p.ph || 0, HF, 0, MAW) : n ? comet(st, [TW.n[0] + 5, -TW.n[1], 64, 21], n * 1.9, HF) : undefined, lies: p.lies, body: p.body || [X - 20, Math.max(b[1], -36), 42, Math.min(36, Math.max(18, b[3]))], keep: (v) => v === EM[5] || v === EM[4] || v === TK[3] || v === TK[2] || HF.indexOf(v) > 1 };
};
const feet = (a, b, y = 0) => (i, s) => [(i ? b : a) + (s < 0 ? (i ? 5 : 3.6) : i ? -1.6 : -1), y];
const stand = (o = {}) => ({ h: 21.4, nod: 0, nk: [0, 22, 0], hd: [0, 12, 0], jw: 0.24, f: feet(X0[0], X0[1]), ...o });
const RUN = [
  { h: 21, nod: -4, ar: 1.4, hb: 14, f: (i, s) => (i ? [-5 + s * 2, -1, 52] : [9 + s * 3, -8, 20]), nk: [0, 24, 0] },
  { h: 22, nod: -8, ar: 0.6, hb: 4, f: (i, s) => (i ? [-11 + s * 2, 0, 66] : [17 + s * 3, -10, 14]), nk: [0, 22, 1] },
  { h: 23, nod: -4, ar: -0.8, hb: -8, f: (i, s) => (i ? [-22 + s * 2, 0, 100] : [23 + s * 3, -8, 20]), nk: [0, 14, 2] },
  { h: 23, nod: 2, ar: -1.2, hb: -12, f: (i, s) => (i ? [-29 + s * 2, -6, 130] : [24 + s * 3, -4, 40]), nk: [0, 8, 2.2] },
  { h: 22, nod: 5, ar: -0.6, hb: -6, f: (i, s) => (i ? [-27 + s * 2, -10, 120] : [19 + s * 4, 0, 74]), nk: [0, 8, 1.4] },
  { h: 21, nod: 6, ar: 0.4, hb: 4, f: (i, s) => (i ? [-18 + s * 2, -10, 84] : [11 + s * 4, 0, 96]), nk: [0, 14, 0.6] },
  { h: 20.4, nod: 4, ar: 1.4, hb: 14, f: (i, s) => (i ? [-9 + s * 2, -7, 56] : [3 + s * 4, -1, 120]), nk: [0, 20, 0] },
  { h: 20.4, nod: 0, ar: 2, hb: 18, f: (i, s) => (i ? [-3 + s * 2, -4, 46] : [2 + s * 4, -6, 100]), nk: [0, 24, 0] }].map((k, i) => ({ hd: [0, 6 - (i % 3), 0], jw: 0.6, er: 0.9, ma: 72, hk: 1.05, w: i * 1.2, tl: [[10, 2, 1], [12, 1, 1], [16, -2, 1], [18, -3, 1], [16, -2, 1], [12, 0, 1], [8, 2, 1], [6, 3, 1]][i], ...k }));
const crouch = (o = {}) => stand({ h: 14.4, nod: 5, hb: -8, ar: 0.6, nk: [0, 6, 0], hd: [0, 4, 0], jw: 0.7, er: 1, tl: [12, 6, 0.4], f: feet(16, -12), hk: 0.55, ma: 62, ...o });
// planted, its head drawn back and up, the fire coming up through it from the breast
const fill = (i, o = {}) => stand({ x: -2 - i * 0.5, h: 20.6, nod: -8 - i * 1.6, nk: [0, 40 + i * 6, -1 - i * 0.4], hd: [0, -4 - i * 5, 0], jw: 0.1 + (i & 1) * 0.1, er: 1, g: 2, hk: 1.1 + i * 0.16, ma: 24, w: i * 1.7, tl: [-34, 3, 1], f: feet(15, -13), ...o });
const blow = (i, o = {}) => stand({ x: 1 - i * 0.5, h: 18.4, nod: 7, nk: [0, 6 + (i & 1), 1.6], hd: [0, 16, 0], jw: 1, er: 1, g: 2, hk: 0.8, ma: 70, w: 5 + i * 1.6, tl: [6, 3, 1], f: feet(17, -15), ...o });
const sitf = (a, b) => (i, s) => (i ? [b + (s < 0 ? 5 : -1.6), 0, 34] : [a + (s < 0 ? 3.6 : -1), 0]), SIT = (o = {}) => stand({ x: -3, h: 20.6, nod: -24, hb: -14, ar: 0.6, nk: [0, 16, -1], hd: [0, 34, 0], jw: 0, er: 0.9, hk: 0.5, ma: 50, g: 1, tl: [14, 5, 1], f: sitf(12, -6), ...o });
const DOWN = (i, s) => (i ? (s > 0 ? [-1, 0, 12, 12] : [-22, -4, 130]) : s > 0 ? [27, 0, 10, 11] : [23, -4, 16]);   // on its side: the near forepaw out before it under the chin, the near hind leg folded, hock and paw on the floor
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [[8, 8, 8, 8, 8, 8][i], stand([{}, { h: 21 }, { h: 20.7, jw: 0.4 }, { h: 20.9, jw: 0.44 }, { h: 21.2, hd: [0, 8, 0], jw: 0.34 }, { h: 21.4, hd: [0, 9, 0] }].map((o, j) => ({ ...o, w: j * 1.5, tl: [-10 + S(j) * 5, 7, 0.6] }))[i])]) },
  walk: { loop: true, speed: 0.6, sfx: { 0: 'step', 4: 'step' }, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [6, stand({ h: 21.2 - (i % 4 === 0 ? 0.7 : i % 4 === 2 ? -0.4 : 0), nk: [0, 14 + S((i / 4) * TAU) * 2, 0], hd: [0, 10, 0], f: trot(i / 8, 7.5, 4.4, [12, -14]), tl: [-8 + S((i / 8) * TAU) * 5, 6, 0.8], w: i * 1.3, ma: 50 })]) },
  run: { loop: true, speed: 2.4, keys: RUN.map((k) => [3, stand(k)]) },
  jump: { keys: [[6, crouch({ jw: 0.2 })], [6, stand({ ...RUN[1], nod: -20, h: 23, f: (i, s) => (i ? [-22 + s * 2, -3, 96] : [16 + s * 3, -15, 10]) })], [6, stand({ ...RUN[4], nod: 14, h: 24, f: (i, s) => (i ? [-26 + s * 2, -15, 110] : [19 + s * 3, -5, 60]) })]] },
  land: { sfx: { 0: 'land' }, keys: [[4, stand({ h: 14.6, nod: 12, hb: -10, ar: 1, nk: [0, 10, 0], er: 0.6, tl: [14, -3, 1], hk: 1.3, ma: 20 })], [8, stand({ h: 18.6, nod: 5, tl: [4, 2, 1], hk: 1.1, w: 2 })]] },
  // the fire gets up along its back and it paws the floor; and then it comes, burning
  bristle: { tell: [0, 'heavy', 28, [22, -46, 12, 12]], sfx: { 0: 'groan', 2: 'hiss' }, keys: [[7, stand({ x: -1, h: 19, nod: 7, nk: [0, 2, 0], hd: [0, 16, 0], jw: 0.6, er: 1, hk: 1.3, ma: 20, g: 2 })], ...[0, 1, 2].map((i) => [7, stand({ x: -3 - i, h: 17.4 - i * 0.4, nod: 9, hb: -8, nk: [0, -2, -1], hd: [0, 18, 0], jw: 0.8, er: 1, hk: 1.6 + i * 0.16, ma: 12 + (i & 1) * 8, g: 2, w: 2 + i * 1.7, tl: [-30, 4, 1], f: (k, s) => (k ? [-12 + (s < 0 ? 5 : -1.6), 0] : s > 0 ? [[14, -5, 40], [9, -1, 110], [14, -5, 40]][i] : [16, 0]) })])] },
  burn: { loop: true, speed: 3.5, sfx: { 0: 'dash' }, keys: RUN.map((k, i) => [3, stand({ ...k, nod: k.nod + 3, nk: [0, k.nk[1] - 12, k.nk[2]], hd: [0, 12, 0], jw: 0.9, g: 2, hk: 1.35, ma: 78, w: i * 2.1, bow: i + 1 })]) },
  skid: { sfx: { 0: 'grind' }, keys: [[5, stand({ h: 17, nod: -10, nk: [0, 40, 0], hd: [0, -6, 0], jw: 0.5, er: 0.6, hk: 1.5, ma: -20, g: 2, tl: [-30, -4, 1], f: feet(20, -8), trail: [[24, 1, 8, 130], [16, 1, 6, 150]] })], [5, stand({ h: 19, nod: -4, nk: [0, 30, 0], jw: 0.4, hk: 1.2, ma: 6, w: 2, f: feet(17, -10) })]] },
  // down on its belly; and at his throat
  crouch: { tell: [0, 'glint', 22, [18, -32, 10, 10]], sfx: { 0: 'groan' }, keys: [[4, crouch({ h: 17.4, jw: 0.4 })], [20, crouch({ x: -4, h: 13.6, nod: -3, hb: -14, nk: [0, 10, -1.6], hd: [0, 2, 0], tl: [-20, -8, 0.6], f: feet(18, -8), w: 1 })]] },
  air: { loop: true, keys: [[4, stand({ ...RUN[2], h: 22, jw: 1, nod: -8, w: 1, f: (i, s) => (i ? [-31 + s * 2, -8, 134] : s > 0 ? [21, -9, 26] : [29, -17, -6]) })], [4, stand({ ...RUN[3], h: 22, jw: 0.8, nod: -2, w: 3, f: (i, s) => (i ? [-32 + s * 2, -11, 146] : s > 0 ? [22, -5, 46] : [30, -11, 8]) })]] },
  // new: it plants itself and swallows its own fire, all the cracks of it alight; and lets go of it along the floor
  gout: { tell: [0, 'heavy', 36, [8, -54, 14, 14]], sfx: { 0: 'groan', 2: 'hiss', 4: 'cast', 5: 'hiss' }, hit: Object.fromEntries([5, 6, 7].map((i) => [i, [26, -22, 58, 22]])), keys: [...[0, 1, 2, 3].map((i) => [9, fill(i)]), [3, blow(0, { jet: [0, 27, 6, 2.2, 6], ph: 0 })], [5, blow(1, { jet: [0, 61, 7, 2.2, 8], ph: 9 })], [5, blow(2, { jet: [0, 64, 7, 2.2, 8.4], ph: 20 })], [5, blow(3, { jet: [0, 62, 7, 2, 7.6], ph: 31 })], [4, blow(4, { jw: 0.8, g: 1, jet: [24, 36, 4, 0.6, 6], ph: 42 })], [12, stand({ h: 19, nod: 6, nk: [0, 0, 0], hd: [0, 24, 0], jw: 0.7, hk: 0.5, ma: 60, g: 0, tl: [20, 2, 1], w: 3 })], [8, stand({ h: 20, nod: 3, nk: [0, 10, 0], hd: [0, 18, 0], jw: 0.5, hk: 0.75, g: 0, w: 5 })]] },
  // it stands side on with its head down, and the mane goes up round it like a hedge
  guard: { sfx: { 0: 'hiss' }, keys: [[4, SIT({ sh: 0.5, nod: -12, h: 21 })], ...[0, 1].map((i) => [14, SIT({ sh: 1 + i * 0.06, w: 2 + i * 2.2 })]), [4, SIT({ sh: 0.4, nod: -10, h: 21, w: 5 })]] },
  jolt: { sfx: { 0: 'hiss' }, keys: [[4, SIT({ x: -7, nod: -30, sh: 0.66, ey: 0, w: 1, f: sitf(15, -1) })], [5, SIT({ x: -5, sh: 0.9, w: 3 })], [3, stand({ h: 20, ar: 1, w: 4 })]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[3, stand({ x: -3, h: 21.6, nod: -13, ar: 1, nk: [0, 44, 0], hd: [0, -8, 14], jw: 1, er: 1, ey: 0, hk: 0.6, ma: 70, tl: [-40, -6, 0.4], f: (i, s) => (i ? [-12 + s * 2, 0, 60] : [15 + s * 3, -5, 40]) })], [6, stand({ x: -1, h: 18.4, nod: 7, nk: [0, 4, 0], hd: [0, 24, 0], jw: 0.3, er: 1, hk: 0.8, tl: [-30, -4, 0.4], w: 2 })]] },
  // its forelegs go; it rolls over on its side; and the fire goes down along its back and out, and the cracks with it
  death: { sfx: { 0: 'squeal', 2: 'thud', 3: 'hiss' }, keys: [[4, stand({ x: -2, h: 22, nod: -16, nk: [0, 46, 0], hd: [0, -14, 16], jw: 1, er: 1, ey: 0, hk: 1.3, ma: 60, g: 2, f: (i, s) => (i ? [-12 + s * 2, 0, 60] : [15 + s * 3, -8, 30]) })], [5, stand({ h: 13.6, nod: 18, hb: -6, rl: -14, nk: [0, 8, 0], hd: [0, 22, 0], jw: 0.6, er: 1, ey: 0, hk: 1, ma: 70, w: 2, tl: [6, 4, 0.4], f: (i, s) => (i ? [-14 + s * 2, 0, 58] : [21 + s * 2, 0, 24]) })], [5, stand({ lies: 1, h: 8.6, nod: 4, rl: -56, nk: [0, 10, 0], hd: [0, 6, 44], jw: 0.5, er: 1, ey: 0, hk: 0, w: 3, tl: [2, 2, 0.4], f: (i, s) => (i ? (s > 0 ? [-3, -2, 16, 12] : [-20, -5, 120]) : s > 0 ? [25, -1.6, 14, 11] : [22, -5, 20]), low: [[-7, 13, 9, 116, -8], [1, 14, 14, 96, -8], [9, 13, 10, 74, -8]] })], [8, stand({ lies: 1, h: 7.6, nod: 0, rl: -72, nk: [0, 6, 0], hd: [0, 10, 58], jw: 0.4, er: 1, ey: 0, hk: 0, g: 1, w: 5, tl: [0, 1, 0.4], f: DOWN, low: [[-4, 12, 9, 104, -8], [5, 12, 7, 82, -8]] })], [40, stand({ lies: 1, h: 7.4, nod: 0, rl: -74, nk: [0, 4, 0], hd: [0, 12, 60], jw: 0.4, er: 1, ey: 0, hk: 0, g: 0, w: 7, tl: [0, 0.6, 0.4], f: DOWN, low: [[-3, 12, 5, 100, -8], [5, 11.4, 4, 84, -8]] })]] },
};
// (what it blows is not the hound: a cut at the fire is a cut at nothing)
export const bakeKind = (only) => { const r = bakeTable(K, paint, casts(TABLE), only), g = r.clips.gout; if (g) g.body = g.body.map((b) => [b[0], b[1], Math.min(b[2], 31 - b[0]), b[3]]); return { ...r, shots: {} }; };
void [clamp];
