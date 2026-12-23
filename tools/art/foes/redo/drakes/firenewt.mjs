// The Fire Newt, remade: a low-slung ember of a lizard, red as a coal below and yellow-hot along the back, with a frill at its throat that
// it can throw open.
import { clay, R, egg, ball, bar, rope, join, cut, slab, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, clamp, frame3, limb, stride, at3, turn3, go, mul } from '../small/_small.mjs';
const E = PAL.FOES_ELEMENTS, FR = E.frill, FL = PAL.ENV.flame, BO = PAL.FOES_DEAD.bone;
export const K = { w: 6, h: 10, back: -90 };
const REST = [7.4, -7];
// p: x; h the belly's height; nod, yaw; bend how far its spine is curled (0..1 a ring); hd [turn, nod]; jw jaw 0..1; fr the frill 0..1; tl [lift, curl] of the tail; f(i, s) feet; lit 0..2; fire: [len, n] what comes out of it; dead
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 24, Y = at3(yaw, p.x || 0), MY = turn3([yaw]), h = p.h ?? 4.5, T = frame3(Y([0, -h, 0]), [yaw, p.nod || 0, p.roll || 0]), hd = p.hd || [0, 0], HF = T.on([hd[0], hd[1], 0], [8.4, -0.6, 0]), lit = p.lit ?? 1, fr = p.fr ?? 0.15, tl = p.tl || [6, -2], U = (n) => clamp(n + (lit > 1 ? 1 : lit <= 0 ? -2 : 0), 0, 5);
  // its back: hot blotches, each by itself on the red
  const hot = ({ x, y, z, ny }) => { const u = (x + 41) / 4.3, k = u - Math.floor(u) - 0.5, q = Math.hypot(k * 1.5, (Math.abs(z) - 1.6 - (Math.floor(u) & 1) * 1.2) * 0.15, Math.max(0, y + 0.9 - (Math.floor(u) & 1) * 0.8) * 0.34); return q < 0.46 && ny < 0.3 ? { c: FR[U(q < 0.34 ? 5 : 4)] } : ny < -0.55 ? { c: FR[2] } : ny > 0.45 ? -2 : -1; };
  const leg = (i, s) => { const v = (p.f && p.f(i, s)) || [REST[i] + (i ? 1 : 0), 0], A = T.p([i ? -5.4 : 5, 0.6, s * 2.6]), B = Y([v[0] + (i ? 0.4 : 1.4), v[1] - 1, s * (v[2] ?? 7.4)]), id = (s < 0 ? 1 : 12) + i; limb(c, A, B, [3.8, 3.8], go(MY, [i ? -0.9 : -0.5, -0.5, s * 1.2]), [1.8, 1.4, 1.05], { R: FR, d: s < 0 ? -2 : p.dead ? -1 : 0, lo: s < 0 ? 0 : 1, th: STUFF.wet, id, grow: 3, more: (j) => [-1, 0, 1].map((k) => { const e = go(MY, [2.4 - Math.abs(k) * 0.4, 0.4, k * 1.3], j.B); return bar(j.B, e, 0.75, 0.55); }) }); };
  if (p.coil) {
    const N2 = 14, th = (t) => ((62 - t * 322) * Math.PI) / 180, P2 = Array.from({ length: N2 + 1 }, (_, i) => { const t = i / N2, a = th(t), r = lerp(7.2, 5.6, t); return [(p.x || 0) + Math.cos(a) * r, -5.8 + S(a) * 3.7 - Math.max(0, t - 0.78) * 14, S(a) * 6.4 + Math.max(0, t - 0.78) * 44]; }), rad = (t) => (t < 0.55 ? 3.1 : lerp(3.1, 0.6, (t - 0.55) / 0.45));
    c.body({ f: rope(P2, P2.map((_, i) => rad(i / N2))), at: [0, 0, 0], mid: [p.x || 0, -6, 0], r: 13.4, R: FR, d: 0, th: STUFF.wet, id: 6, tone: ({ x, z, ny, nz }) => { const k = ((((Math.atan2(z, x - (p.x || 0)) / TAU) * 11 + 22) % 1) + 1) % 1; return ny < -0.35 ? { c: FR[k < 0.24 ? 1 : U(k < 0.5 ? 4 : 5)] } : k < 0.24 || ny > 0.5 ? -2 : -1; } });
    HF.at = [(p.x || 0) + 5.4, -4.4, 11]; HF.M = turn3([196, -6, 0]);
  }
  if (!p.coil) { leg(0, -1); leg(1, -1); }
  // the tail
  const pts = [], n = 7; { let a = (180 - tl[0]) / 57.3, x = -7.4, y = -0.2; pts.push([x, y, 0]); for (let i = 1; i <= n; i++) { x += Math.cos(a) * 2.5; y -= S(a) * -1 * -2.5; a += tl[1] / 57.3; pts.push([x, y, (tl[2] || 0) * i]); } }
  const m = pts[3]; if (!p.coil) c.body({ f: rope(pts, pts.map((_, i) => lerp(2.6, 0.6, i / n))), at: T.at, M: T.M, mid: m, r: 13, R: FR, d: 0, th: STUFF.wet, id: 5, tone: (q) => hot(q) });
  // the body, and the head with its frill
  if (!p.coil) c.body({ f: join(1.4, egg([-5, 0.2, 0], [4.8, 3.2, 3.8]), egg([0, 0.3, 0], [5, 3.2, 3.9]), egg([5, 0.1, 0], [4.4, 3.2, 3.8])), at: T.at, M: T.M, mid: [0, 0, 0], r: 10.4, R: FR, d: 0, th: STUFF.wet, id: 6, tone: hot });
  if (fr > 0.35 && !p.coil) { const k = clamp((fr - 0.3) / 0.6), W = 3 + k * 4.4, at = HF.p([-1, 0, 0]), M = mul(HF.M, turn3([12, 0, 0])), A = [-150, -112, -74, -36, 2, 36, 180].map((a) => a / 57.3), cone = (r) => -r * 0.36 * (1.25 - k);
    c.body({ f: (x, y, z) => { const r = Math.hypot(y, z), a = Math.atan2(y, z), n = Math.min(...A.map((b) => Math.abs(Math.atan2(S(a - b), Math.cos(a - b))))); return Math.max(Math.abs(x - cone(r)) - 0.5, r - W + n * 3.4 * k) * 0.7; }, at, M, mid: [-1, 0, 0], r: W + 2, R: FR, d: 0, th: STUFF.matte, id: 7, tone: ({ y, z }) => { const r = Math.hypot(y, z); return { c: FR[r < 4.4 ? 1 : r < W * 0.72 ? 2 : 3] }; } });
    c.body({ f: join(0, ...A.map((a) => { const e = W + 0.6 + 2.6 * k, q = (r) => [cone(r) + 0.5, S(a) * r, Math.cos(a) * r]; return bar(q(3), q(e), 0.95, 0.5); })), at, M, mid: [-1, 0, 0], r: W + 4.4, R: FR, d: 1, th: STUFF.matte, id: 13, tone: () => ({ c: FR[U(5)] }) }); }
  else if (!p.coil) for (const s of [-1, 1]) c.body({ f: join(0, bar([-0.6, -2, s * 1.4], [-5.4, -3.6, s * 2.2], 0.9, 0.4), bar([-0.6, -1, s * 2.4], [-5, -1.8, s * 3.9], 0.9, 0.4)), at: HF.at, M: HF.M, mid: [-3, -2, s * 2], r: 5, R: FR, d: s < 0 ? -1 : 0, th: STUFF.matte, id: s < 0 ? 4 : 13, tone: ({ x }) => ({ c: FR[x < -3 ? U(5) : U(3)] }) });
  const jw = p.jw || 0; c.body({ f: join(0.6, bar([0, 0.9, 0], [4.8, 1.1, 0], 1.8, 1.4), egg([2.6, 1.1, 0], [3.4, 1, 2.7])), at: HF.at, M: mul(HF.M, turn3([0, jw * 38])), mid: [2.6, 1, 0], r: 4.6, R: FR, d: -1, th: STUFF.wet, id: 8, tone: ({ y }) => (jw > 0.2 && y < 0.6 ? { c: FR[U(5)] } : 0) });
  const b = c.body({ f: join(0.8, egg([1, -0.5, 0], [3.6, 2.6, 3.4]), egg([4.4, 0, 0], [3.1, 2, 3]), ...[-1, 1].map((s) => ball([1.8, -2.5, s * 1.9], 1.3))), at: HF.at, M: mul(HF.M, turn3([0, -jw * 12])), mid: [2.4, -0.8, 0], r: 6, R: FR, th: STUFF.wet, id: 9, d: p.coil ? -1 : 0, tone: ({ x, ny }) => (p.coil ? 0 : ny < -0.5 && x < -0.4 ? { c: FR[U(4)] } : ny < -0.4 && x > 3.4 ? 1 : 0) });
  for (const s of p.coil ? [-1, 1] : [1]) c.dot(b, [2.4, -2.9, s * 2.4], p.dead ? [[0, 0, FR[0]], [1, 0, FR[0]]] : [[0, 0, INK], [-1, 0, INK], [0, 1, FR[1]], [-1, 1, FR[1]], [0, -1, lit > 1 ? FL[5] : FR[5]], [-1, -1, FR[4]], [1, 0, FR[3]]], 3.4);
  if (!p.coil) { leg(1, 1); leg(0, 1); }
  const oxy = [st.frame.ox, st.frame.oy];
  // its breath: one body of fire, fine at the lip, full in the middle, torn into three tongues at its end; let go, it breaks from the mouth
  if (p.fire) st.part((L) => { const q0 = HF.p([6.6, 0.9, 0]), x0 = R(q0[0] + oxy[0]), y0 = R(q0[1] + oxy[1]), [n, from = 0] = p.fire, ph = p.fp || 0, fl = R(oxy[1]) - 1; for (let q = from; q < n; q++) { const u = q / n, cy = y0 + (Math.min(fl - 4, y0 + 1) - y0) * Math.min(1, u * 2) + S(q * 0.3 - ph * 2) * 0.7 * u; for (let b2 = -8; b2 <= 8; b2++) { const w = 1.3 + 4.6 * Math.pow(Math.min(1, u * 1.5), 0.8); let e = 1 - Math.abs(b2 + 0.2) / w; if (u > 0.62) { const k = [-0.62, 0, 0.6].map((m, i) => { const end = [0.86, 1, 0.9][(i + ph) % 3], t = (u - 0.62) / (end - 0.62); return t > 1 ? -1 : 1 - Math.abs(b2 - m * w * (1 + t * 0.5) + t * t * 2.4) / Math.max(0.5, w * 0.46 * (1 - t * 0.92)); }); e = Math.min(1, Math.max(...k)) * (u < 0.72 ? 1 : 0.8); } if (from && Math.hypot(((q - from) % 9) - 4, b2 * 1.2 + S(q)) > 4.6 - ((q - from) / 9) * 0.7) e = -1; if (e <= 0) continue; const y = Math.min(fl, R(cy + b2)); L.px(x0 + q, y, FL[e > 0.56 && u < 0.7 && !from ? 4 : e > 0.26 ? 3 : 2]); } } L.outline(FL[0]); });
  const { box: bx } = c.bake(); return { lies: p.lies, body: p.body || [Math.max(bx[0], -13 + (p.x || 0)), Math.max(bx[1], -22), 26, Math.min(22, bx[3])], keep: (q) => FL.includes(q) };
};
const gait = (t) => (i, s) => { const q = stride(t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5, 3, 2.4, 0.55); return [REST[i] + (i ? 1 : 0) + q[0], q[1]]; };
const back = (o = {}) => ({ nod: -34, h: 7.4, x: -2, tl: [30, 9], f: (i, s) => (i ? [-5, 0] : [10, -8 - (s > 0 ? 0 : 1.4), s * 4]), ...o });
const curl = (o = {}) => ({ h: 4.6, nod: 16, hd: [-30, 34], tl: [-6, 40, 0.9], fr: 0, f: (i, s) => [i ? -3 : 4, 0, s * 4], ...o });
const TABLE = {
  idle: { loop: true, keys: [[14, { tl: [6, -3] }], [10, { h: 4.8, tl: [8, -5], hd: [8, -5] }], [12, { tl: [7, -2], hd: [-6, -3] }]] },
  walk: { loop: true, speed: 0.9, keys: [0, 1, 2, 3, 4, 5].map((i) => [2, { h: 4.7, f: gait(i / 6), yaw: 24 + S((i / 6) * TAU) * 8, hd: [-S((i / 6) * TAU) * 12, -3], tl: [6, -2 + S((i / 6) * TAU) * 5] }]) },
  crouch: { sfx: {}, keys: [[6, { h: 3.4, nod: -8, hd: [0, 6], tl: [4, 0] }]] },
  air: { loop: true, keys: [[4, { h: 6, nod: -12, tl: [-10, -4], f: (i, s) => [i ? -11 : 11, -3 - i * 2] }], [4, { h: 6, nod: -6, tl: [-4, -8], f: (i, s) => [i ? -11 : 11, -4] }]] },
  land: { sfx: { 0: 'tick' }, keys: [[4, { h: 3.2, nod: 6, tl: [30, -8] }], [4, { h: 4.2 }]] },
  jump: { keys: [[4, { h: 3.4, nod: -8 }], [6, { h: 6, nod: -14, tl: [-10, -4], f: (i, s) => [i ? -11 : 11, -4] }], [6, { h: 6, nod: 8, tl: [20, -8], f: (i, s) => [i ? -10 : 10, -3] }]] },
  // a mouthful of coals, and over with them
  spit: { tell: [0, 'glint', 12, [8, -20, 8, 8]], ev: { 2: 'spit' }, pt: { 2: [16, -9] }, keys: [[6, { nod: -14, h: 5.4, hd: [0, -14], jw: 0.2, lit: 1, fr: 0.4 }], [7, { nod: -20, h: 5.8, x: -1, hd: [0, -22], jw: 0.5, lit: 2, fr: 0.6 }], [4, { nod: 4, h: 4.6, x: 1, hd: [0, -6], jw: 1, lit: 2, fr: 0.5 }], [8, { h: 4.4, x: 1, hd: [0, 4], jw: 0.6, fr: 0.3 }], [6, {}]] },
  // up on its hind legs, the frill thrown open like a hot sun; and down on him in one breath of fire along the floor
  flare: { tell: [1, 'heavy', 30, [2, -30, 12, 10]], sfx: { 0: 'hiss', 2: 'candle', 4: 'candle' }, keys: [[5, back({ nod: -20, h: 6, fr: 0.5, tl: [44, 6] })], ...[0, 1, 2, 3].map((i) => [8, back({ nod: -36 - i * 2 - (i & 1) * 3, fr: 0.9 + (i & 1) * 0.14, lit: 2, jw: 0.2 + i * 0.1, hd: [6, 24], tl: [66 + i * 3, 9 + (i & 1) * 5] })])] },
  breath: { sfx: { 0: 'fire' }, hit: { 1: [8, -10, 36, 10], 2: [8, -10, 36, 10] }, keys: [[3, { x: 2, nod: 4, h: 4.8, fr: 0.9, jw: 1, lit: 2, hd: [0, 0], fire: [12] }], [5, { x: 2, nod: 6, h: 4.4, fr: 0.9, jw: 1, lit: 2, hd: [0, 0], fire: [31] }], [5, { x: 2, nod: 6, h: 4.4, fr: 0.8, jw: 1, lit: 2, fire: [32], fp: 1 }], [4, { x: 1, nod: 5, h: 4.4, fr: 0.4, jw: 0.9, lit: 1, fire: [33, 12], fp: 2 }], [14, { x: 1, h: 4, nod: 4, lit: 0, jw: 0.6, hd: [0, 12], fr: 0, tl: [2, 2] }], [8, { lit: 0.6 }]] },
  // rolled up nose to tail, its hot back outward
  guard: { sfx: { 0: 'hiss' }, keys: [[4, curl({ hd: [-10, 16], tl: [0, 22, 0.4] })], [13, { coil: 1, lit: 2, fr: 0 }], [13, { coil: 1, lit: 1, fr: 0 }], [4, { h: 4.2 }]] },
  jolt: { sfx: {}, keys: [[4, { coil: 1, x: -2, lit: 2, fr: 0 }], [5, { coil: 1, x: -1, lit: 1, fr: 0 }], [4, { h: 4.2 }]] },
  hurt: { keys: [[4, { x: -1, h: 6, nod: -22, hd: [10, -20], jw: 1, lit: 0.6, tl: [30, 10], f: (i, s) => (i ? [-6, 0] : [9, -5]) }], [6, { h: 4, hd: [-8, 8], tl: [8, -8] }]] },
  death: { sfx: { 0: 'hiss', 2: 'thud' }, keys: [[4, { h: 7, nod: -40, hd: [10, -20], jw: 1, lit: 2, fr: 0.8, tl: [40, 12], f: (i, s) => (i ? [-5, 0] : [7, -9]) }], [5, { h: 6, nod: -20, roll: 70, jw: 1, lit: 1, tl: [20, 16], f: (i, s) => [i ? -8 : 8, -6 - s] }], [6, { lies: 1, h: 3, roll: 158, jw: 0.7, lit: 0, dead: 1, tl: [0, 8], hd: [0, 6], f: (i, s) => [i ? -8 : 7, -6 + s, s * 4] }], [40, { lies: 1, h: 2.8, roll: 164, jw: 0.5, lit: 0, dead: 1, tl: [-4, 4], hd: [0, 4], f: (i, s) => [i ? -8 : 7, -5 + s, s * 4] }]] },
};
const at0 = (n, j) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: n, j }); return { st, o: st.P([0, -40]) }; };
const coal = (i) => { const { st, o } = at0('coal', i), c = clay(st); c.body({ f: join(0.4, ball([0, 0, 0], 2.1), bar([0, 0, 0], [-4 - i, i & 1 ? -1 : 1, 0], 1.3, 0.3)), at: [0, -40, 0], mid: [-1.6, 0, 0], r: 7, R: FL, ghost: true, id: 1, tone: ({ x, y }) => ({ c: x < -2.6 ? FL[1] : Math.hypot(x - 0.3, y) < 1.1 ? FL[4] : FL[3] }) }); c.bake(); const L = st.frame.img; L.outline(FL[0]); return { img: L, ox: Math.round(o[0]), oy: Math.round(o[1]) }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { coal: [0, 1].map(coal) } });
