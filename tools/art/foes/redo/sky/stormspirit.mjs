// The Storm Spirit, remade: a thunderhead with a mind, heavy in the shoulder and torn to a tail beneath, two hot eyes under a brow of cloud, and two arms that are lightning and never the same twice.
import { clay, R, egg, ball, join, cut, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, clamp, frame3, turn3 } from '../small/_small.mjs';
import { crescent } from '../demons/_pit.mjs';
const { HERO, FOES_GARRISON: FG, FOES_ELEMENTS: FE } = PAL, CL = FE.storm, BT = FE.bolt, W7 = HERO.smear, TOP = BT.length - 1, HOT = [BT[TOP - 3] ?? BT[0], BT[TOP - 2], BT[TOP - 1], BT[TOP]];
export const K = { w: 10, h: 34, back: -90, low: 12 };
const rnd = (n) => { const v = S(n * 127.1 + 11.7) * 43758.5; return v - Math.floor(v); };
// a stroke of lightning from a to b (world px: x, up): uneven runs, white in the middle; under: only where nothing is
const zig = (L, st, a, b, seed, w = 2, amp = 4, under = false) => {
  const ox = R(st.frame.ox), oy = R(st.frame.oy), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, n = Math.max(2, Math.round(l / 6.5)), P = [a]; let side = rnd(seed) < 0.5 ? 1 : -1;
  for (let i = 1; i < n; i++) { const t = (i + (rnd(seed + i * 3) - 0.5) * 0.7) / n, o = side * amp * (0.45 + rnd(seed + i * 7) * 0.7); if (rnd(seed + i * 5) < 0.8) side = -side; P.push([a[0] + dx * t - (dy / l) * o, a[1] + dy * t + (dx / l) * o]); } P.push(b);
  const px = (x, y, c, soft) => { const X = ox + x, Y = oy - Math.max(1, y); if (under && L.a(X, Y) && !L.fire9?.has(Y * L.w + X)) return; if (under) (L.fire9 ||= new Set()).add(Y * L.w + X); if (soft && L.a(X, Y) && HOT.slice(1).includes(L.d[Y * L.w + X])) return; L.px(X, Y, c); }, each = (f) => { for (let i = 1; i < P.length; i++) { const [p, q] = [P[i - 1], P[i]], m = Math.max(1, Math.ceil(Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])))); for (let k = 0; k <= m; k++) f(Math.round(lerp(p[0], q[0], k / m)), Math.round(lerp(p[1], q[1], k / m)), (i - 1 + k / m) / (P.length - 1)); } };
  each((x, y) => { for (const [u, v] of w > 1 ? [[-1, 0], [1, 0], [2, 0], [0, 1], [0, -1], [1, 1], [1, -1]] : [[1, 0]]) px(x + u, y + v, HOT[w > 1 ? 1 : 1], true); }); each((x, y, t) => { px(x, y, HOT[3]); if (w > 1 && t < 0.8) px(x + 1, y, HOT[2]); }); return P;
};
// p: h its middle over the floor; x; sx, sy how broad, how high; ph the billows' turn; lean; k: drawn in (0..1); hn, hf the near and the far hand [x, up], null none; ar how hot the arms; ey 0 shut 1 2 blazing; mo mouth 0..1; lit which billow is lit from in it (or 'all')
//    ch: a ball of fire [x, up, r]; ring: it lets go of all of it, how far 0..1; rain; dim; cut: smears; puffs: [x, up, r] torn off; flat: spread on the floor
export const paint = (st, f, p) => {
  const c = clay(st), h = p.h ?? 21, kx = p.sx ?? 1, ky = p.sy ?? 1, ph = p.ph || 0, q9 = 1 - (p.k || 0) * 0.2, T = frame3([p.x || 0, -h, 0], [14, p.lean || 0, p.side || 0]), sd = p.sd || 0;
  // the billows: a high crown, two shoulders, a brow, a belly, and a tail drawn away under it
  const B = [[-1, -9, 0, 8], [7.6, -5.6, 3, 6.4], [-9.4, -5, 2, 7], [-4.4, -13, -1, 5.4], [4.6, -12, -2, 5.6], [2, -1, 4.4, 7.4], [-7, 2.4, 3, 6], [6.4, 3, 1, 5.4], [-1.4, 7, 2, 5.6], ...(p.tu ? [[-6, 10, 0, 3.8], [-11, 11.4, 0, 2.6], [-15.4, 9.6, 0, 1.6]] : [[-5, 11, 0, 3.8], [-8.6, 14.4, 0, 2.5], [-12.4, 16.6, 0, 1.5]]), [p.flat ? 11.6 : 15.4, 1, 3, 4.7], [-14.8, -1, 0, 4]].map(([x, y, z, r], i) => { const a = ph * 1.05 + i * 1.7, w = 0.7; return [(x + Math.cos(a) * w) * kx * q9, (y + S(a) * w) * ky * q9 + (p.flat ? Math.max(0, y) * -0.7 : 0), z * q9, r * q9 * (1 + S(a * 1.3) * 0.05) * (p.flat ? 0.8 : 1) * Math.sqrt(kx * ky)]; });
  const F = B.map(([x, y, z, r]) => ball([x, y, z], r)), dk = p.dim ? -1 : 0, lit = p.lit;
  const b0 = c.body({ f: join(p.pud ? 2.6 : 1.1, ...F), at: T.at, M: T.M, mid: [0, 0, 0], r: 25 * Math.max(kx, ky, 1), R: CL, d: dk, lo: 0, cap: p.dim ? 4 : 5, th: [0.12, 0.3, 0.48, 0.66, 0.86], id: 5, tone: ({ x, y, z }) => { let m = 9, n = 9, k = 0; F.forEach((g, i) => { const d = g(x, y, z); if (d < m) { n = m; m = d; k = i; } else if (d < n) n = d; }); const e = n - m < 0.5 && !p.pud ? -1 : 0, [bx, by, , r] = B[k], up = (y - by) / r; if (lit === 'all' || lit === k || (Array.isArray(lit) && lit.includes(k))) return { R: HOT, d: up > 0.3 ? 0 : n - m < 0.7 ? -2 : -1 }; return e + (up > 0.45 ? -1 : 0); } });
  // the hollow under the brow: where it looks out of
  if (p.ey !== null) { const D = CL[0], E = p.ey ?? 1, W = HOT[3], P = HOT[2], q = [], o = (x, y, k) => q.push([x, y, k]);
    if (p.back) {} else { for (const [y, x0, x1] of [[-2, -4, -2], [-2, 4, 6], [-1, -5, 7], [0, -5, 7], [1, -4, 6], [2, -2, 0], [2, 2, 4]]) for (let x = x0; x <= x1; x++) o(x, y, D);
      if (E > 0) { for (const [x, y] of [[-3, 0], [-2, 0], [-1, 1], [-2, 1], [5, 0], [4, 0], [3, 1], [4, 1]]) o(x, y, W); if (E > 1) for (const [x, y] of [[-4, -1], [-3, -1], [6, -1], [5, -1], [-3, 1], [5, 1]]) o(x, y, W); else for (const [x, y] of [[-3, -1], [5, -1]]) o(x, y, P); } else for (const [x, y] of [[-4, 0], [-3, 1], [-2, 1], [-1, 0], [3, 0], [4, 1], [5, 1], [6, 0]]) o(x, y, HOT[1]);
      // the mouth: a torn split, no two of its edges level
      if (p.mo) { const n = Math.round(p.mo * 3), UP = [1, 0, 1, 0, 0, 1, 0, 1], DN = [0, 1, 0, 1, 1, 0, 1, 0]; for (let i = 0; i < 8; i++) { const a = 5 + UP[i], b1 = 5 + (i === 0 || i === 7 ? 1 : n + DN[i]); for (let y = a; y <= b1; y++) o(i - 3, y, y === a || y === b1 || i === 0 || i === 7 ? D : HOT[1]); } } }
    c.dot(b0, [3 * kx * q9, -4.6 * ky * q9, 12 * q9], q, 12); }
  if (p.puffs) p.puffs.forEach(([x, y, r], i) => c.body({ f: join(0.8, ball([0, 0, 0], r), ball([r * 0.9, r * 0.25, 0], r * 0.66), ball([-r * 0.9, r * 0.3, 0], r * 0.6)), at: [x, -y, 4], mid: [0, 0, 0], r: r * 2, R: CL, d: dk, lo: 0, cap: 5, th: [0.12, 0.3, 0.48, 0.66, 0.86], id: 20 + i, tone: ({ y: v }) => (v > r * 0.4 ? -1 : 0) }));
  const { box: b } = c.bake(), ox = R(st.frame.ox), oy = R(st.frame.oy), X = p.x || 0, wd = p.ar === 0 ? 1 : 2;
  const sN = [X + 16 * kx * q9, h - 1], sF = [X - 12 * kx * q9, h + 1];
  const hand = (L, a, b1, k, under, el) => { if (el) { zig(L, st, a, el, k, wd, 2.6, under); a = el; } zig(L, st, a, b1, k + (el ? 7 : 0), wd, p.amp ?? 4, under); if (wd < 2) return; const d = Math.atan2(b1[1] - a[1], b1[0] - a[0]); for (const [o, l] of [[-0.75, 5], [0.05, 6], [0.8, 5]]) zig(L, st, b1, [b1[0] + Math.cos(d + o) * l, b1[1] + S(d + o) * l], k + o * 9, 1, 1, under); };
  const after = (L) => {
    if (p.hf) hand(L, p.sF || sF, p.hf, 3 + sd, true);
    if (p.rain) for (let i = 0; i < 7; i++) { const x = -13 + i * 4 + ((ph * 3 + i * 5) % 3), y = h - 15 - ((ph * 5 + i * 7) % 9); for (let j = 0; j < 4 + (i % 3); j++) if (!L.a(ox + X + x - (j >> 1), oy - y + j) && y - j > 0) L.px(ox + X + x - (j >> 1), oy - y + j, CL[j < 2 ? 4 : 3]); }
    if (p.hn) hand(L, sN, p.hn, 11 + sd, false, p.eN);
    // two hoops of it round the cloud: behind it, and before it
    for (const [cy, rx, ry, k] of p.hoop || []) { const q = (a) => [X + Math.cos(a) * rx, h + cy - S(a) * ry]; for (let i = 0; i < 4; i++) zig(L, st, q(Math.PI + (i / 4) * Math.PI), q(Math.PI + ((i + 1) / 4) * Math.PI), k + i * 3, 1, 1.2, true); for (let i = 0; i < 5; i++) zig(L, st, q((i / 5) * Math.PI), q(((i + 1) / 5) * Math.PI), k + i * 5 + 1, 1, 1.4); }
    if (p.crawl) for (const [x0, y0, x1, y1, k] of p.crawl) zig(L, st, [X + x0, h + y0], [X + x1, h + y1], k, 1, 2);
    // what it has gathered: a ball of it, too bright to look at
    if (p.ch) { const [cx, cy, r] = p.ch, C = [R(ox + cx), R(oy - cy)]; for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + sd * 0.7, l = r + 2 + rnd(sd + i) * 4; zig(L, st, [cx + Math.cos(a) * r, cy + S(a) * r], [cx + Math.cos(a + 0.2) * l, cy + S(a + 0.2) * l], sd + i, 1, 1); } for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x, y); if (d <= r + 0.7) L.px(C[0] + x, C[1] + y, HOT[d > r - 0.4 ? 1 : d > r - 1.6 ? 2 : 3]); } }
    if (p.ring) { const g = p.ring, thin = g > 0.9; for (let i = 0; i < 11; i++) { if (thin && i % 2) continue; const a = (i / 11) * TAU + sd * 0.4, r0 = lerp(12, 24, g), l = lerp(28, 44, g) - rnd(i + sd) * 5, e = [X + Math.cos(a) * l, h - 1 + S(a) * l * 0.98]; const wide = thin ? 1 : 2; let run = null; if (e[1] < 3) { const k = (h - 4) / (h - 1 - e[1]), s = Math.cos(a) < 0 ? -1 : 1; e[0] = X + (e[0] - X) * k; e[1] = 3; run = [clamp(e[0] + s * (thin ? 9 : 15), X - 42, X + 42), 2]; } if (h - 1 + S(a) * r0 > 5) zig(L, st, [X + Math.cos(a) * r0, h - 1 + S(a) * r0], e, i * 5 + sd, wide, thin ? 3 : 4, true); if (run) { zig(L, st, e, run, i * 7 + sd, 1, 1.6, true); if (!thin) zig(L, st, [lerp(e[0], run[0], 0.45), 3], [lerp(e[0], run[0], 0.75), 8], i * 9 + sd, 1, 1, true); } if ((i & 1) && !run) { const m = [lerp(X, e[0], 0.72), lerp(h - 1, e[1], 0.72)]; zig(L, st, m, [m[0] + Math.cos(a + 0.8) * 9, Math.max(0, m[1] + S(a + 0.8) * 9)], i + sd * 3, 1, 1, true); } } }
    if (p.cut) for (const q of p.cut) crescent(st, q, q[6], W7)(L);
    if (p.clap) { const [cx, cy] = p.clap; for (const [a, l] of [[0, 9], [0.7, 6], [1.57, 11], [2.4, 6], [3.14, 7], [3.9, 6], [4.71, 11], [5.5, 6]]) zig(L, st, [cx, cy], [cx + Math.cos(a) * l, cy + S(a) * l], a + sd, l > 8 ? 2 : 1, 1); }
    if (p.pud) { const [x0, w] = p.pud; for (const [u, n, k] of [[1, 4, 2], [2, 0, 3], [3, 6, 4]]) for (let i = n; i < w - n; i++) if (!L.a(ox + x0 + i, oy - u)) L.px(ox + x0 + i, oy - u, CL[u === 3 && (i + x0 + 60) % 9 < 4 ? 6 : u === 2 && (i + x0 + 63) % 11 < 3 ? 5 : k]); }
    if (p.pool) for (const [x, w] of p.pool) for (let i = 0; i < w; i++) { L.px(ox + x + i, oy - 1, CL[i < 1 || i > w - 2 ? 2 : (i + x) % 5 < 2 ? 5 : 3]); }
  };
  return { after, lies: p.lies, body: p.body || [Math.max(-13 + X, b[0]), Math.max(b[1], -h - 17), 26, Math.min(32, b[3])], keep: (q) => HOT.includes(q) || BT.includes(q) };
};
const hang = (i, o = {}) => { const a = (i / 6) * TAU; return { h: 21 + R(S(a) * 1.2), ph: i, sd: i * 3, hn: [23 + S(a) * 1.5, 6 + S(a + 1) * 2], hf: [-22 - S(a) * 1.5, 8 + S(a + 2) * 2], rain: 1, lit: i === 4 ? 7 : null, ...o }; };
const G9 = (i, r, o = {}) => ({ h: 20, ph: i, sd: i * 5 + 2, lean: -8, hn: [15, 49], hf: [-6, 50], sF: [-11, 26], ch: [5, 56, r], ey: 2, mo: 0.4, rain: 1, amp: 3, ...o }), tight = (i, o = {}) => ({ h: 20, ph: i, sd: i * 7, k: 0.6, hn: [-12, 16], hf: [14, 12], sF: [-13, 28], ey: 2, amp: 3, lit: [[5], [5, 1], [5, 1, 2, 8], [5, 1, 2, 8, 0, 7]][i], ...o });
const wide = (i, o = {}) => ({ h: 22, ph: i, sd: i * 5 + 1, lean: -9, tu: 1, eN: [27 + (i & 1), 35], hn: [19, 60 - (i & 1)], hf: [-37, 48 + (i & 1)], ey: 2, mo: 0.9, amp: 4, lit: i & 1 ? 1 : 2, ...o }), faint = (i, o = {}) => ({ h: 17 - (i === 1 ? 1 : 0), ph: i, sd: i, sx: 1.06, sy: 0.84, ey: 0, dim: 1, hn: null, hf: null, ar: 0, amp: 2, rain: 1, lean: 12, ...o });
const shut = (i, o = {}) => ({ h: 20, ph: i, sd: i * 3, k: 0.9, dim: 1, ey: 0, hn: null, hoop: [[11.4, 14, 2.4, i * 4 + 1], [-4.6, 18.6, 3.4, i * 4 + 2]], ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [6, hang(i)]) },
  walk: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [5, hang(i, { lean: 10, hn: [21, 6 + (i % 3)], hf: [-25, 11 - (i % 3)] })]) },
  // it gathers it between its hands, over its head, until it is too bright to look at; and the line is drawn where it will go
  attack: { sfx: { 0: 'candle', 2: 'cast' }, ev: { 5: 'bolt' }, pt: { 5: [27, -37] }, keys: [[7, G9(0, 1, { hn: [14, 40], hf: [-8, 42], ch: [4, 46, 2], ey: 1, lean: -3 })], [7, G9(1, 2)], [8, G9(2, 3)], [9, G9(3, 5)], [9, G9(4, 6, { lean: -11 })],
    [7, { h: 21, ph: 5, sd: 9, lean: 14, hn: [27, 37], hf: [-22, 20], ey: 2, mo: 0.8, amp: 3, lit: [1, 5] }], [12, hang(0, { h: 20, lean: 8, hn: [22, 20] })]] },
  // all of it, drawn in and lit from in it; and let go
  burst: { sfx: { 0: 'cast', 4: 'slam' }, hit: { 4: [-41, -60, 82, 60] }, dmg: 1, keys: [[8, tight(0)], [8, tight(1)], [9, tight(2)], [9, tight(3)], [4, { h: 20, ph: 4, sx: 1.12, sy: 1.08, ey: 2, mo: 1, ring: 0.85, sd: 2, lit: 'all' }], [4, { h: 20, ph: 5, sx: 1.06, ey: 2, mo: 1, ring: 1, sd: 5, lit: [5, 8] }], [5, faint(0, { hn: null })]] },
  // its two arms as wide as they will go; and it claps them together
  clap: { tell: [1, 'heavy', 34, [-30, -56, 60, 12]], sfx: { 0: 'swing', 5: 'slam' }, hit: { 5: [10, -60, 36, 18] }, dmg: 1.2, keys: [[7, hang(1, { eN: [25, 24], hn: [24, 42], hf: [-32, 28], ey: 1, lean: -4 })], [9, wide(0)], [9, wide(1)], [9, wide(2)], [7, wide(3, { lean: -13 })],
    [5, { h: 22, ph: 5, sd: 4, tu: 1, lean: 12, hn: [38, 48], hf: [30, 50], sF: [4, 32], ey: 2, mo: 1, amp: 3, clap: [40, 48], cut: [[6, 48, 35, 13, 286, 344, 4], [6, 48, 35, 13, 74, 16, 4]] }], [7, { h: 21, ph: 0, sd: 6, lean: 12, hn: [33, 42], hf: [26, 38], sF: [4, 30], ey: 1, mo: 0.4, amp: 3 }], [8, faint(0, { hn: [22, 16], ar: 1 })]] },
  spent: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [8, faint(i)]) },
  guard: { sfx: { 0: 'hiss' }, keys: [[4, shut(0, { k: 0.5 })], [10, shut(1)], [10, shut(2)], [10, shut(3)], [4, hang(1)]] },
  jolt: { sfx: {}, keys: [[4, shut(1, { x: -2, side: -6, crawl: [[-6, 14, 9, 9, 8], [4, 2, 15, -4, 12]] })], [5, shut(2, { x: -1 })], [4, hang(1)]] },
  hurt: { sfx: {}, keys: [[4, { h: 22, x: -2, ph: 2, sd: 3, lean: -22, sx: 0.92, sy: 1.04, hn: [15, 8], hf: [-27, 34], ey: 0, amp: 5, ar: 1, puffs: [[15, 36, 3], [19, 26, 2]] }], [7, hang(3, { lean: 8, ey: 1, hn: [16, 6] })]] },
  // it rains itself out: smaller, and lower, and grey; and there is a wet place on the floor
  death: { sfx: { 0: 'hiss', 1: 'die' }, keys: [[5, { h: 23, x: -2, ph: 1, sd: 4, lean: -26, hn: [14, 44], hf: [-28, 38], ey: 2, mo: 1, amp: 5, lit: [0, 5, 8], puffs: [[18, 34, 3.4], [-22, 14, 2.6]] }], [8, { h: 18, ph: 2, sx: 0.92, sy: 0.8, ey: 0, dim: 1, rain: 1, hn: null, puffs: [[17, 24, 3.4], [-20, 16, 2.8]], pool: [[-12, 24]] }],
    [8, { lies: 1, h: 11, ph: 3, sx: 0.84, sy: 0.5, ey: 0, dim: 1, flat: 1, hn: null, puffs: [[19, 6, 3]], pool: [[-19, 42]] }], [8, { lies: 1, h: 6.6, ph: 4, sx: 1.06, sy: 0.42, ey: null, dim: 1, flat: 1, hn: null, pud: [-27, 56] }], [40, { lies: 1, h: 5.4, ph: 4, sx: 1.12, sy: 0.33, ey: null, dim: 1, flat: 1, hn: null, pud: [-30, 62] }]] },
};
const at0 = (n, j) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: n, j }); return { st, o: st.P([0, -40]) }; };
// the bolt it hurls: sixteen ways, two shapes of it
const bolt = (i) => { const { st, o } = at0('bolt', i), a = ((i >> 1) / 16) * TAU, u = [Math.cos(a), -S(a)], L = st.frame.img; zig(L, st, [-u[0] * 13, 40 - u[1] * 13], [u[0] * 8, 40 + u[1] * 8], i * 3 + 1, 2, 3); for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [2, 0], [2, 1], [1, 2], [0, 2]]) L.px(R(o[0] + u[0] * 6 + x), R(o[1] - u[1] * 6 + y), HOT[x + y > 2 ? 2 : 3]); L.outline(HOT[0]); return { img: L, ox: Math.round(o[0]), oy: Math.round(o[1]) }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { bolt: Array.from({ length: 32 }, (_, i) => bolt(i)) } });
