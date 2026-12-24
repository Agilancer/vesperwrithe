// The Star Wisp, remade: a star no bigger than two hands, cut like a jewel, five points each with a ridge down the middle of it, turning over and
// over in the dark; long thin rays stand off it up and down and to the sides, and they come and go as it breathes.
import { stage, clay, egg, bar, slab, join, PAL, INK, bakeTable, S, TAU, lerp, turn3, go, mul } from '../small/_small.mjs';
import { rnd } from '../small/_dog.mjs';
const { FOES_ELEMENTS: FE } = PAL, SR = FE.star, W = SR[4], K0 = INK, C1 = Math.cos, TH = [0.1, 0.3, 0.52, 0.76], AN = TAU / 10;
export const K = { w: 6, h: 20, back: -70, low: 40 };
// a star of five points, R to the tips and r between them, h thick at the heart, ridged
const star = (R, r, h) => { const t = [R, 0], v = [r * C1(AN), r * S(AN)], e = [v[0] - t[0], v[1] - t[1]], l = Math.hypot(...e), n = [e[1] / l, -e[0] / l], s0 = n[0] * -R < 0 ? 1 : -1, m = [n[0] * s0, n[1] * s0], in0 = -(m[0] * -R), k = h / in0; return (x, y, z) => { const q = Math.hypot(x, y), a = Math.atan2(y, x) + Math.PI / 2, g = (((a % (2 * AN)) + 3 * AN) % (2 * AN)) - AN, u = q * C1(g), w = q * Math.abs(S(g)), d = m[0] * (u - R) + m[1] * w; return ((Math.abs(z) + d * k) / Math.hypot(1, k)) * 0.9; }; };
// p: y up its middle; R; tn [yaw, spin, tip]; ray how long the rays are, rw extra ones aslant; dim 0..1 gone out; tail [length, deg] what streams off it; bits [[x, up, deg] ...]; lies
export const paint = (st, f, p) => {
  const c = clay(st), R = p.R ?? 10.4, X = p.x || 0, y0 = p.y ?? 11, at = [X, -y0, 0], [a, b, l] = p.tn || [0, 0, 0], M = mul(turn3([a, 0, l]), turn3([0, b, 0])), dim = p.dim || 0;
  // what streams off it: three thin threads, wide apart, laid in after the ink so that the room shows between them
  const after = p.tail && ((L) => { const [N, deg, gap = 0, soft = 0] = p.tail, g = (deg * Math.PI) / 180, U = [-C1(g), -S(g)], V = [-U[1], U[0]], [ox, oy] = st.P([at[0], at[1]]); for (const [o, k] of [[-R * 0.62, 0.7], [0, 1], [R * 0.62, 0.46]]) { const n = N * k, s0 = Math.sqrt(R * R - o * o) * 0.6 + (soft ? -1 : 2 + gap); for (let i = 0; i <= n; i += 0.5) { const t = i / n, w = t < 0.3 && !soft ? 1 : t < 0.62 ? 0.5 : 0; for (let e = -w; e <= w; e += 0.5) { const x = Math.floor(ox + U[0] * (s0 + i) + V[0] * (o + e)), y = Math.floor(oy + U[1] * (s0 + i) + V[1] * (o + e)); if (L.a(x, y) === 0) L.px(x, y, SR[t < 0.24 && !soft ? 4 : t < 0.5 ? 3 : t < 0.78 ? 2 : 1]); } } } });
  // shut: five points folded up into a bud, dull, a seam between each two
  if (p.bud) { c.body({ f: slab([[0, -9], [3.6, -3], [4.2, 1], [2.6, 5.4], [0, 8.4], [-2.6, 5.4], [-4.2, 1], [-3.6, -3]], 2.4, 1.6), at, turn: [0, 0, l], mid: [0, 0, 0], r: 11, R: SR, th: TH, d: -1, lo: 0, cap: 2, id: 10, tone: ({ x, y }) => (Math.abs(x - y * 0.12 - 1.5) < 0.5 || Math.abs(x + y * 0.1 + 1.8) < 0.45 ? -2 : x > -1.8 && x < 1.4 && y < 1 ? 1 : 0) }); c.bake(); return { body: p.body, keep: () => false }; }
  c.body({ f: star(R, R * 0.44, R * 0.34), at, M, mid: [0, 0, 0], r: R + 2, R: SR, th: TH, d: dim ? -1 : 0, lo: 0, cap: dim ? 3 - dim : 4, id: 10, tone: ({ x, y, nx }) => { const q = Math.hypot(x, y); if (dim) return q < R * 0.2 ? (p.lies ? 0 : { c: SR[3] }) : -1; return q < R * 0.2 ? { c: W } : q < R * 0.34 ? 1 : 0; } });
  if (dim && !p.lies) for (const g of [-90, -18]) { const e = (g * Math.PI) / 180, t = go(M, [C1(e) * R * 0.74, S(e) * R * 0.74, 0], [0, 0, 0]); c.dot({ P: (v) => v.map((q, i) => q + at[i]) }, [t[0], t[1], 9], g < -50 ? [[0, 0, SR[3]], [0, -1, SR[3]]] : [[0, 0, SR[3]], [1, 0, SR[3]]], 20); }   // burnt low, not out: a glow at the heart of it, on its top point and on the lit one
  for (const [u, v, d] of p.bits || []) c.body({ f: star(2.6, 1.1, 1), at: [u, -v, 6], turn: [20, d, 0], mid: [0, 0, 0], r: 4, R: SR, th: TH, d: 1, lo: 1, id: 30, ghost: true });
  const { box: q } = c.bake(), L = st.frame.img, ray = p.ray ?? 15, on = st.P([at[0], at[1]]).map(Math.round);
  const beam = (dx, dy, n, s0) => { for (let i = s0; i <= n; i++) { const t = i / n, x = on[0] + dx * i, y = on[1] + dy * i; L.px(x, y, t < 0.5 ? W : t < 0.78 ? SR[3] : SR[2]); if (t < 0.42) { if (dx && dy) L.px(x, y + 1, SR[2]); else L.px(x + (dy ? 1 : 0), y + (dx ? 1 : 0), SR[2]); } } };
  if (!dim && ray > 2) { const s0 = Math.max(2, Math.round(R * (R > 8 ? 0.6 : 0.4))); beam(0, -1, ray, s0); beam(0, 1, Math.round(ray * 0.86), s0); beam(1, 0, Math.round(ray * 0.9), s0); if (!p.tail || p.tail[2]) beam(-1, 0, Math.round(ray * 0.9), s0); if (p.rw) for (const [u, v] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) beam(u, v, p.rw, Math.max(2, Math.round(R * 0.5))); }
  return { after, lies: p.lies, body: p.body || [X - Math.min(9, R + 1), Math.min(-1, -y0 - Math.min(9, R + 1)), Math.min(18, R * 2 + 2), Math.min(18, R * 2 + 2)], keep: (v) => v === W || v === SR[3] || v === SR[2] };
};
const turn = (i, n = 6) => [S((i / n) * TAU) * 30, (i / n) * 72, 0], AIR = (i, o = {}) => ({ tn: turn(i), y: 11 + S((i / 6) * TAU) * 0.8, ray: [17, 16, 14, 13, 14, 16][i], ...o });
const dart = (deg) => ({ loop: true, sfx: {}, hit: { 0: [-8, -18, 17, 16], 1: [-8, -18, 17, 16], 2: [-8, -18, 17, 16] }, keys: [0, 1, 2].map((i) => [3, { tn: [24, deg + i * 24, 0], R: 9.4, ray: 12 + (i & 1) * 2, tail: [26 + (i % 2) * 3, deg], rw: 0 }]) });
export const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [7, AIR(i)]) },
  walk: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [5, AIR(i, { tail: [15 + (i & 1) * 2, 4, 5, 1] })]) },
  // it draws itself in till there is hardly any of it, only light; then all of it at once
  attack: { tell: [1, 'glint', 0, [-4, -30, 8, 8]], sfx: { 0: 'tick', 3: 'glint' }, keys: [[6, { R: 6.8, tn: [10, 20, 0], ray: 10 }], [6, { R: 4.8, tn: [0, 60, 0], ray: 13, body: [-8, -19, 16, 16] }], [8, { R: 3.6, tn: [0, 110, 0], ray: 17, body: [-8, -19, 16, 16] }], [4, { R: 11.6, tn: [0, 144, 0], ray: 22, rw: 11 }]] },
  dart: dart(8), dartlow: dart(38), dartdown: dart(68),
  // new: it stands still over him, great and slow, and a spark goes out of it to each side
  string: { tell: [1, 'heavy', 36, [-6, -38, 12, 12]], sfx: { 0: 'glint', 1: 'coin', 4: 'cast' }, keys: [[6, { R: 7, tn: [0, 0, 0], ray: 12 }], ...[0, 1, 2].map((i) => [12, { R: 10 + i, y: 11, tn: [0, 36, 0], ray: 6, rw: 0, bits: [[-15 - (i & 1) * 2, 11 + i, 20 + i * 24], [15 + (i & 1) * 2, 11 + i, 40 - i * 24]] }]), [10, { R: 7, tn: [0, 0, 0], ray: 20, rw: 10 }], [18, { R: 7.4, tn: [30, 20, 20], ray: 7 }]] },
  // it folds its points up over itself and puts its light out: a dull little bud
  guard: { sfx: { 0: 'glint' }, keys: [[4, { R: 7, tn: [40, 0, 0], ray: 0, body: [-7, -20, 14, 18] }], ...[0, 1].map((i) => [14, { bud: 1, y: 11 + i * 0.6, tn: [0, 0, i ? 3 : -3], body: [-7, -21, 14, 19] }]), [4, { R: 7, tn: [40, 0, 0], ray: 4, body: [-7, -20, 14, 18] }]] },
  jolt: { sfx: {}, keys: [[4, { x: -4, y: 11, bud: 1, tn: [0, 0, -26], body: [-10, -21, 14, 19] }], [5, { x: -2, y: 11, bud: 1, tn: [0, 0, 14], body: [-8, -21, 14, 19] }], [3, { R: 7, tn: [40, 0, 0], ray: 4 }]] },
  // burnt low: hardly a spark in it, sinking and lifting where the last line left it
  dim: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [8, { dim: 1, R: 7.4, y: 9 + [0, -1, -1.6, -0.6][i], tn: [20 + i * 6, i * 8, [0, 6, 0, -6][i]] }]) },
  hurt: { sfx: { 0: 'glint' }, keys: [[4, { x: -3, R: 7, tn: [40, 50, 30], ray: 6, bits: [[7, 20, 30], [10, 9, 70]] }], [6, { x: -1, R: 8, tn: [-30, 80, -20], ray: 9 }]] },
  // one last blaze; the light goes, and what was round it drops and lies there, a cold little star of stone
  death: { sfx: { 0: 'glint', 2: 'candle', 3: 'knock' }, keys: [[5, { R: 11.6, tn: [0, 36, 0], ray: 24, rw: 14 }], [6, { R: 9.4, tn: [30, 60, 20], ray: 5, y: 10, bits: [[-12, 18, 20], [13, 15, 50], [4, 24, 10]] }], [6, { lies: 1, dim: 1, y: 13, tn: [-20, 20, 0] }], [5, { lies: 1, dim: 1, y: 8.8, tn: [16, 0, 0] }], [40, { lies: 1, dim: 2, y: 5.6, tn: [10, 0, 50] }]] },
};
const px = (name, n, w, h, draw) => Array.from({ length: n }, (_, i) => { const s = stage({ w, h, n: 4 }, { name, j: i }), L = s.frame.img, [a, e] = s.P([0, -20]).map(Math.round); draw(L, a, e, i); return { img: L, ox: a, oy: e }; });
// the sparks it sets on either hand, the thread between them, and the thread when it burns (each length of it 16 px)
const seed = px('seed', 4, 16, 16, (L, a, e, i) => { const r = [3, 5, 4, 6][i]; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let k = 1; k <= r; k++) L.px(a + u * k, e + v * k, k < r - 1 ? W : SR[2]); for (const [u, v] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) L.px(a + u, e + v, SR[3]); L.px(a, e, W); });
const thread = px('thread', 3, 20, 6, (L, a, e, i) => { for (let x = -8; x < 8; x++) if ((x + 8 + i * 5) % 16 < 11) L.px(a + x, e, (x + 8 + i * 5) % 16 < 3 ? SR[4] : SR[2]); });
const blaze = px('blaze', 3, 20, 16, (L, a, e, i) => { for (let x = -8; x < 8; x++) { const h = [2, 4, 3][i] + Math.round(S(x * 0.8 + i * 2) * 1.1); for (let y = -h; y <= h; y++) L.px(a + x, e + y, Math.abs(y) >= h ? SR[1] : Math.abs(y) >= h - 1 ? SR[2] : Math.abs(y) >= h - 2 ? SR[3] : W); } });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { seed, thread, blaze } });
