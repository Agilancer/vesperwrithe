// The Bombardier Beetle, remade: a fat violet beetle on six orange legs, and all of its hinder part a boiler, with a spout at the end of it that it can point where it likes, over its own back too.
// What is cooking in it shows in the joints of its belly, red and then yellow and then white. It is quite a small animal, and thinks itself a large one.
import { INK, stage, clay, egg, ball, bar, rope, join, both, STUFF, PAL, bakeTable, casts, S, TAU, lerp, clamp, frame3, limb, stride, at3, turn3, go } from '../small/_small.mjs';
import { flame } from '../drakes/drakeshaman.mjs';
const { FOES_BEASTS: FB, FOES_ELEMENTS: E, HERO, ENV, PHOBOS: P0 } = PAL, SH = P0.violet, OR = E.salam, FL = ENV.flame, GY = P0.grey, C0 = Math.cos, RM = [SH, OR, FL], HOT = [FL[0], FL[0], FL[1], FL[2], FL[3], FL[4], FL[5]];
export const K = { w: 11, h: 20, back: -90 };
const IV5 = P0.bone[5];
const LACQ = [0.2, 0.44, 0.68, 0.9, 1.1];
// p: x; h its middle off the floor; nod (+ head down, rear up); hd [turn, nod]; sp which way the spout points from its own line (degrees, + up over its back); ht 0..1 how hot; sw how swollen
//    f(i, s) a foot [x, up, z]; lg 0..1 the legs drawn in; fr fire at the spout [n, how wide, lean]; pf smoke at [x, up, r]; dv lines behind it; ey; w
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 24, X = p.x || 0, Y = at3(yaw, X), MY = turn3([yaw]), T = frame3(Y([0, -(p.h ?? 9.4), 0]), [yaw, p.nod || 0, p.rl || 0]), ht = p.ht || 0, w = p.w || 0, sw = 1 + (p.sw || 0) * 0.13, lg = p.lg || 0, REST = [12.4, 2.4, -10];
  const leg = (i, s) => { if (lg >= 1) return; const far = s < 0, A = T.p([[7.4, 2.4, -3][i], 2.4, s * 4.6]), v = (p.f && p.f(i, s)) || [REST[i], 0], F = Y([lerp(v[0] + (far ? [2, 2.6, 2][i] : 0), [7, 2, -4][i], lg), -0.9 - (v[1] || 0), s * lerp(v[2] ?? 8.6, 5, lg)]), d = [1, 0.1, -1][i];
    limb(c, A, F, [7.4, 8.8], go(MY, [d * 0.8, -1, s * 0.9]), [1.7, 1.35, 0.8], { R: OR, d: far ? -1 : 1, lo: far ? 0 : 2, id: (far ? 1 : 40) + i, k: 0.4, size: 1, ramps: RM, th: STUFF.wet, grow: 5, more: (j) => [bar(j.B, j.B.map((q, n) => q + go(MY, [d < 0 && !p.lies ? -2 : 2.2, 0.4, 0])[n]), 0.8, 0.4)] }); };
  for (const i of [2, 1, 0]) leg(i, -1);
  // the spout: three rings and a lip
  const SP = T.on([0, p.sp ?? -8, 0], [-11.4 * sw, 0.6, 0]), sp = (x) => SP.p([-x, 0, 0]);
  c.body({ f: join(0.6, ball([0, 0, 0], 4), bar([-2, 0, 0], [-6.4, 0, 0], 3.1, 2.2), bar([-6.4, 0, 0], [-7.6, 0, 0], 2.7, 2.7)), at: SP.at, M: SP.M, mid: [-3.4, 0, 0], r: 9, R: OR, d: 1, lo: 1, th: STUFF.wet, id: 7, ramps: [...RM, HOT], tone: ({ x }) => (x < -6.6 ? (ht > 0.3 ? { c: FL[ht > 0.85 ? 5 : ht > 0.6 ? 4 : 2] } : { R: OR, d: -2 }) : ((x + 40) % 2.2) < 0.7 ? (ht > 0.4 ? { c: FL[ht > 0.85 ? 4 : ht > 0.6 ? 3 : 1] } : -2) : 0) });
  // the belly, and what is cooking in it
  c.body({ f: egg([-3.4, 1.4, 0], [10 * sw, 6 * sw, 7 * sw]), at: T.at, M: T.M, mid: [-3.4, 1.4, 0], r: 12 * sw, R: OR, d: 1, lo: 1, th: STUFF.wet, id: 8, ramps: RM, tone: ({ x, y }) => { const g = ((x + 40) % 3.4) < 1.1; return g ? (ht > 0.15 ? { c: FL[ht > 0.85 ? 4 : ht > 0.6 ? 3 : ht > 0.35 ? 2 : 1] } : -2) : y > 5 ? -1 : 0; } });
  // the wing-cases, shut along their seam
  const el = p.el || 0; for (const s of [-1, 1]) { const Q = T.on([s * -el * 20, el * 26, s * el * 14], [4.6, -2.6, s * 0.3]); c.body({ f: both(0, both(0, egg([-8.6 * sw, 3, 0], [11.8 * sw, 8.4 * sw, 8 * sw]), (x, y, z) => -(z * s)), (x, y) => y - 4.4 - x * 0.12), at: Q.at, M: Q.M, mid: [-8.6, 1, s * 3], r: 14 * sw, R: SH, d: s < 0 ? 0 : 1, lo: 1, th: LACQ, id: s < 0 ? 10 : 24, gap: 2, ramps: RM, tone: ({ y, z, ny, x }) => { const v = Math.atan2(Math.abs(z), -(y - 3)); const X9 = x + 8.4 + y * 0.35; return v < 0.14 ? -4 : y > 3 - x * -0.1 ? 1 : Math.abs(X9) < 2 ? -3 : Math.abs(X9) < 2.8 ? 1 : Math.abs(((v * 2.4 + 0.3) % 1) - 0.5) < 0.09 && x < -2 ? -2 : ny < -0.86 && x > -11 && x < -4 ? 1 : 0; } }); }
  // the collar behind the head, the head, its feelers and its small jaws
  c.body({ f: join(0.6, egg([0, 0.4, 0], [3.8, 5.2, 6.2]), bar([-1.4, 2.6, 5], [-2.8, 3.4, 6], 1.2, 0.5)), at: T.p([6.6, 0, 0]), M: T.M, mid: [0, 0, 0], r: 8, R: SH, d: 0, lo: 1, th: LACQ, id: 12, ramps: RM, tone: ({ x, y, z }) => (x < -2 ? -2 : x > 1.6 ? { R: OR, d: 1 } : Math.abs(z) < 0.7 && y < 0 ? -2 : 0) });
  const hd = p.hd || [0, 0], hx = p.hx || 0, H = T.on([hd[0], hd[1], hd[2] || 0], [10.6 - hx, 1, 0]);
  const hb = c.body({ f: join(0.8, egg([0.8, -0.2, 0], [4.3, 4, 4.3]), egg([4, 1.4, 0], [2.1, 1.9, 2.8])), at: H.at, M: H.M, mid: [1.4, 0.4, 0], r: 7, R: OR, d: 2, lo: 2, th: LACQ, id: 16, ramps: RM, tone: ({ x, y }) => (x > 5 ? -2 : y > 2.6 ? -1 : 0) });
  for (const s of [-1, 1]) c.body({ f: bar([5, 2.4, s * 1.6], [8, 3.2, s * 0.5], 1.05, 0.4), at: H.at, M: H.M, mid: [5.6, 2.6, s], r: 3, R: OR, d: s < 0 ? -2 : -1, lo: 0, id: s < 0 ? 13 : 17, ramps: RM });
  for (const s of [-1, 1]) { const fl = p.fl || 0, q = S(w * 1.4 + s) * 1.4, A = H.p([2.4, -2.4, s * 2]), B = H.p([5.4 - fl * 5, -6.4 + q * 0.4 + fl, s * 3.6]), Z = H.p([9.6 - fl * 15, -7.6 + q + fl * 2, s * 4.4]); if (p.lies) for (const v of [B, Z]) v[1] = Math.min(v[1], -0.8); c.body({ f: rope([A, B, Z], [0.5, 0.5, 0.8]), at: [0, 0, 0], mid: B, r: 7, R: OR, d: s < 0 ? -1 : 1, lo: s < 0 ? 1 : 3, id: s < 0 ? 14 : 50, ramps: RM }); }
  c.dot(hb, [1.8, -0.6, 3.8], p.ey === 0 ? [[-1, 0, INK], [0, 0, INK], [1, 0, INK]] : [[0, 0, INK], [1, 0, INK], [0, -1, INK], [1, -1, INK], [-1, 0, INK], [-1, -1, p.ey === 2 ? INK : OR[5]], ...(p.ey === 2 ? [[1, -1, FL[4]], [0, -2, INK], [2, -1, INK]] : [[1, -1, IV5]])], 6, [16]);
  for (const i of [2, 1, 0]) leg(i, 1);
  const { box: b } = c.bake(), m = sp(8.4), dir = [m[0] - sp(4)[0], m[1] - sp(4)[1]], n = Math.hypot(...dir) || 1, u = [dir[0] / n, dir[1] / n];
  const after = (L) => { const put = (x, y, t) => { const X2 = Math.round(st.frame.ox + x), Y2 = Math.round(st.frame.oy + y); if (Y2 < st.frame.oy) L.px(X2, Y2, t); };
    // what leaves the spout: a burst that opens as it goes, ragged at its end, white in the middle
    if (p.fr) { const [N, W] = p.fr; for (let i = 0; i < N; i++) { const t = i / N, hw = lerp(1.6, W, Math.sqrt(t)) * (t > 0.72 ? Math.sqrt((1 - t) / 0.28) : 1) * (1 + S(i * 1.2 + w * 2) * 0.16); for (let v = -hw; v <= hw; v += 0.5) { const q = Math.abs(v) / (hw + 0.3) * 0.8 + t * 0.72; put(m[0] + u[0] * i - u[1] * v, m[1] + u[1] * i + u[0] * v, FL[q < 0.42 ? 5 : q < 0.72 ? 4 : q < 1.02 ? 3 : q < 1.24 ? 2 : 1]); } } }
    for (const [x, up, r] of (p.pf || []).flatMap(([x, up, r]) => [[x, up, r], [x - r * 0.9, up + r, r * 0.7], [x + r * 0.7, up + r * 1.4, r * 0.55]])) for (let yy = -Math.ceil(r); yy <= r; yy++) for (let xx = -Math.ceil(r); xx <= r; xx++) if (Math.hypot(xx, yy) <= r) { const [a, q] = st.P([x + X + xx, -up + yy]).map(Math.round); if (!L.a(a, q)) L.px(a, q, GY[yy < r * 0.1 ? 4 : 3]); }
    for (const [x, up, k] of p.dv || []) for (let i = 0; i < k; i++) { const [a, q] = st.P([X + x - i, -up]).map(Math.round); if (!L.a(a, q)) L.px(a, q, HERO.smear[i < k * 0.35 ? 3 : i < k * 0.7 ? 2 : 1]); } };
  return { after, lies: p.lies, body: p.body || [Math.max(X - 15, b[0]), Math.max(b[1], -24), Math.min(31, b[2]), Math.min(24, b[3])], keep: (q) => FL.includes(q) || q === IV5 };
};

void [flame, TAU, both];
const tri = (t, R = 4.4, L = 3, n = 0.6) => (i, s) => { const q = stride(t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5, R, L, n); return [[12.4, 2.4, -10][i] + q[0], q[1] < 0 ? -q[1] : 0]; }, dug = (i, s) => [[14.6, 6, -7][i], 0, [7, 9, 9.6][i]];
// its head down and all its hinder part up, the spout looking over its back
const cock = (i, o = {}) => ({ x: 1, h: 10.4 + (i & 1) * 0.5, nod: 20, hd: [0, 16], sp: 74 + i * 3, ht: [0.5, 0.75, 1, 1][i], sw: 0.4 + i * 0.25, ey: 2, fl: 1, w: i, f: dug, pf: i > 1 ? [[-17 - i, 27, 2]] : 0, ...o });
const low = (i, o = {}) => ({ x: -1 + (i & 1 ? 0.8 : -0.4), h: 7.4, nod: -7, hd: [0, 4], sp: -6, ht: [0.6, 0.8, 1, 1][i], sw: 0.5 + i * 0.3, ey: 2, fl: 1, w: i * 1.3, f: (k, s) => [[15.4, 6, -8][k], 0, [7, 9, 9.6][k]], pf: i ? [[-23 - i * 2, 6 + i * 2, 2 + (i & 1)]] : 0, ...o });
const blown = (i, o = {}) => ({ x: 4, h: 6.8, nod: 5, hd: [0, -8], sp: -4, ht: 1, sw: 0, ey: 2, fl: 1, w: i, fr: [15 - (i & 1) * 3, 4.6], f: (k, s) => [[4, -4, -12][k], [1, 1.6, 1][k], 8], dv: [[-26, 14 - (i & 1) * 2, 12], [-28, 4 + (i & 1) * 2, 9]], ...o });
const shut = (o = {}) => ({ h: 5.2, lg: 1,  hx: 5, hd: [0, 34], nod: 7, sp: -22, ey: 0, fl: 1, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [[13, 9, 11, 7][i], { h: 9.4 + [0, 0.4, 0.6, 0.2][i], hd: [[0, 0, 10, 0][i], [0, 3, -5, 4][i]], sp: [-8, -4, -14, -8][i], w: i * 1.4, ht: [0, 0.2, 0.2, 0][i], ey: i === 3 ? 0 : 1 }]) },
  walk: { loop: true, speed: 0.8, sfx: { 0: 'tick', 3: 'tick' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, { h: 9.6 + (i % 3 === 1 ? 0.5 : 0), nod: S((i / 6) * TAU) * 1.6, sp: -8 + S((i / 6) * TAU) * 8, w: i, f: tri(i / 6) }]) },
  jump: { keys: [[6, { h: 7, nod: 4, sp: -20 }], [7, { h: 11, nod: -16, el: 0.7, f: (i) => [[13, 3, -11][i], [6, 3, 1][i]] }], [7, { h: 11, nod: 8, el: 1, f: (i) => [[12, 3, -11][i], [2, 4, 6][i]] }]] },
  land: { sfx: { 0: 'step' }, keys: [[4, { h: 6.4, nod: 3, el: 0.4, f: dug }], [6, { h: 8.6 }]] },
  // three of them, over its shoulder
  attack: { tell: [0, 'glint', 26, [-15, -36]], sfx: { 0: 'step', 1: 'tick', 4: 'shot', 7: 'shot', 10: 'shot' }, ev: { 4: 'gob', 7: 'gob', 10: 'gob' }, pt: { 4: [-14, -28], 7: [-14, -28], 10: [-14, -28] }, keys: [[6, cock(0, { nod: 12, sp: 30 })], [7, cock(0)], [7, cock(1)], [6, cock(2)], ...[0, 1, 2].flatMap((n) => [[3, cock(1, { x: 3, h: 8.4, nod: 15, sw: -0.3, sp: 84, fr: [13, 4.4], ey: 0, w: n * 2, pf: 0 })], [5, cock(0, { x: 2, h: 9.4, sw: 0, ht: 0.6, pf: [[-16, 34, 2.6]], w: n })], ...(n < 2 ? [[10, cock(2, { w: n + 3 })]] : [])])] },
  // all of it at once at what is behind it
  blast: { tell: [0, 'heavy', 24, [-20, -18]], sfx: { 0: 'hiss', 3: 'shot' }, hit: { 3: [-54, -26, 44, 26], 4: [-54, -26, 44, 26] }, keys: [[8, low(0, { x: 1, nod: 10, sp: 8 })], [8, low(1, { x: 1, nod: 12, sp: 6 })], [8, low(2, { x: 1.6, nod: 14, sp: 2 })], [4, low(1, { x: 5, nod: 8, sw: -0.4, sp: 4, fr: [37, 12], ey: 0, pf: 0 })], [3, low(2, { x: 6, nod: 6, sw: -0.4, sp: 4, fr: [38, 11], ey: 0, pf: 0 })], [6, low(0, { x: 6, nod: 2, sw: -0.4, ht: 0.4, pf: [[-26, 14, 4], [-36, 18, 3]] })]] },
  // it takes to its legs
  scurry: { loop: true, speed: 2.2, sfx: { 0: 'tick', 2: 'tick' }, keys: [0, 1, 2, 3].map((i) => [2, { h: 8.6 + (i & 1) * 0.7, nod: 3, hd: [0, -4], sp: -20, fl: 0.8, ey: 1, ht: 0.3, w: i * 2, f: tri(i / 4, 6.4, 3.4, 0.45), pf: i & 1 ? [[-24, 12, 2.4]] : 0 }]) },
  // new: it faces him, digs in its feet, and does not let it out
  brace: { tell: [0, 'heavy', 36, [16, -20]], sfx: { 0: 'step', 1: 'hiss', 3: 'hiss' }, keys: [[7, low(0)], [8, low(1)], [7, low(2)], [7, low(3)], [7, low(2, { x: -3, h: 6.6, sw: 1.5, w: 5 })]] },
  // and then it does, and goes with it
  rocket: { loop: true, sfx: { 0: 'dash' }, hit: { 0: [-2, -17, 24, 16], 1: [-2, -17, 24, 16] }, keys: [[3, blown(0)], [3, blown(1, { h: 7.4 })]] },
  // sat on its smoking end with its feet out
  spent: { loop: true, sfx: {}, keys: [0, 1, 2].map((i) => [9, { x: 0, h: 8 + [0, 0.4, 0.2][i], nod: -25, hd: [[0, 12, -10][i], 18], sp: 20, ht: 0.12, sw: -0.4, ey: i === 1 ? 0 : 1, w: i, f: (k, s) => [[14, 8, -10][k], [1 + (s > 0 ? i : 2 - i), 0, 0][k], [6, 10, 10][k]], pf: [[-15 - i, 14 + i * 5, 2 + i * 0.5]] }]) },
  guard: { sfx: { 0: 'tick' }, keys: [[4, shut({ lg: 0.4, hx: 2, hd: [0, 16] })], [14, shut()], [14, shut({ h: 5 })], [4, shut({ lg: 0.4, hx: 2, hd: [0, 16] })]] },
  jolt: { sfx: { 0: 'tick' }, keys: [[4, shut({ x: -4, h: 6, nod: -12, ht: 0.5 })], [5, shut({ x: -2, h: 5.6, nod: 10, ht: 0.3 })], [3, shut({ lg: 0.4, hx: 2, hd: [0, 16] })]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[4, { x: -3, h: 11.4, nod: -21, hd: [10, -14], el: 0.8, ey: 0, sp: 26, w: 1, f: (i, s) => [[14, 5, -9][i], [6 + s, 1.6, 0][i]] }], [7, { x: -2, h: 8, nod: 5, hd: [-6, 10], el: 0.3, ey: 0, fl: 0.6, w: 2 }]] },
  // over on its back; what was in it goes up in one puff, and its legs fold
  death: { sfx: { 0: 'squeal', 2: 'thud', 3: 'shot' }, keys: [[5, { x: -3, h: 13, nod: -44, hd: [0, -20], el: 0.9, ey: 0, sp: 30, ht: 0.8, f: (i, s) => [[12, 8, -7][i], [15, 7, 1][i]] }], [5, { x: -4, h: 14, nod: -112, hd: [0, 10], el: 0.6, ey: 0, sp: 0, ht: 1, f: (i, s) => [[-4, -7, -6][i] + s, [24, 18, 9][i], 8] }], [6, { lies: 1, x: -2, h: 7, nod: 176, rl: 0, hd: [0, -8], el: 0.2, ey: 0, sp: -14, ht: 1, sw: 0.6, f: (i, s) => [[-9, -1, 8][i] + s * 1.4, 17 + (i & 1), 7] }], [6, { lies: 1, x: -2, h: 6.6, nod: 177, hd: [0, -10], ey: 0, sp: -20, ht: 0.6, sw: -0.3, fr: [9, 3.4], f: (i, s) => [[-8, 0, 7][i] + s * 2, 15.6 + (i & 1), 6], pf: [[23, 20, 3.4]] }], [9, { lies: 1, x: -2, h: 6.4, nod: 177, hd: [0, -12], ey: 0, sp: -24, ht: 0.2, sw: -0.4, f: (i, s) => [[-6, 0, 5][i] + s, 14.4, 4], pf: [[24, 27, 2.8]] }], [36, { lies: 1, x: -2, h: 6.4, nod: 177, hd: [0, -12], ey: 0, sp: -26, ht: 0, sw: -0.4, f: (i, s) => [[-4.6, 0, 3.6][i] + s, 13.6, 2.4] }]] },
};
// what it throws: a boiling gob; and the patch it leaves on the floor
const gob = (i) => { const s = stage({ w: 8, h: 8, n: 7 }, { name: 'gob', j: i }), L = s.frame.img, o = s.P([0, -40]).map(Math.round); for (const [x, y, r] of [[0, 0, 3.5], [-3.4 + (i & 1), 1.6 - i, 2.2], [2.4 - i, -2.6, 1.7]]) for (let yy = -4; yy <= 4; yy++) for (let xx = -4; xx <= 4; xx++) { const q = Math.hypot(xx, yy + 0.4) / r; if (q <= 1) { const X = Math.round(o[0] + x + xx), Y = Math.round(o[1] + y + yy), t = q < 0.44 ? 5 : q < 0.72 ? 4 : q < 0.9 ? 3 : 2; if (!L.a(X, Y) || FL.indexOf(L.get(X, Y)) < t) L.px(X, Y, FL[t]); } } L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
const scald = (i) => { const s = stage({ w: 8, h: 8, n: 7 }, { name: 'scald', j: i }), L = s.frame.img, o = s.P([0, 0]).map(Math.round), put = (x, u, t) => L.px(o[0] + x, o[1] - 1 - u, FL[t]); for (let x = -9; x <= 9; x++) { const e = Math.abs(x) / 9.5; put(x, 0, e > 0.8 ? 1 : 2); if (e < 0.8) put(x, 1, (x + i * 3 + 30) % 7 < 2 ? 4 : 3); } for (const [k, x] of [-6, -1, 4].entries()) { const h = [2, 5, 8, 4][(i + k) % 4]; for (let u = 2; u < h; u++) { put(x + (u & 2 ? 1 : 0), u, u > h - 2 ? 2 : 3); if (u < h - 2) put(x + 1 + (u & 2 ? 1 : 0), u, 4); } } return { img: L, ox: o[0], oy: o[1] - 4 }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { gob: [0, 1, 2].map(gob), scald: [0, 1, 2, 3].map(scald) } });
