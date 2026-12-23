// The Sleet Sprite, remade: a spiteful little thing of blue ice, no taller than a man's leg is long. A broad head under a crown of ice
// feathers, two gold eyes, four wings like panes of glass, and for legs two icicles that meet in a point. It carries a snowflake about.
import { INK, stage, clay, egg, ball, slab, join, PAL, bakeTable, S, TAU, turn3, go, mul, frame3, joint, at3, bar } from '../small/_dead.mjs';
import { C1, unit, sub, crys, mid } from '../small/_ice.mjs';
const { ENV: E, PHOBOS: P } = PAL, FR = P.frost, WH = P.plate[6], GO = E.gold, G5 = GO[5], K0 = FR[0], ICE = [0.07, 0.2, 0.38, 0.58, 0.8];
export const K = { w: 6, h: 24, back: -60 };
const PANE = { up: [[0, -1.2], [6, -3.4], [13, -3.6], [18.5, -0.6], [13, 2.4], [6, 2.6], [0, 1.2]], lo: [[0, -1], [5, -2.6], [10, -2.4], [13, 0.4], [9, 2.4], [4, 2.2], [0, 1]] };
const PETAL = [[0, 0], [3, -2.8], [8, -4.4], [15, -3.8], [25, 0], [15, 3.8], [8, 4.4], [3, 2.8]], petal = (u) => (u < 3 ? u * 0.93 : u < 8 ? 2.8 + (u - 3) * 0.32 : u < 15 ? 4.4 - (u - 8) * 0.086 : 3.8 - (u - 15) * 0.38);
// p: hy hx the hip; lean, bend; hd [turn, nod, tilt]; hn hf the hands from between the shoulders; wa the upper wings (deg up from straight back), wb the lower;
// sw how far the near pair is swung round toward us; tr how far the icicles trail; w their sway; ey 0 shut 1 2 lit; mo the mouth; fl the flake he carries (its size); lies
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 34, Y = at3(yaw, p.x || 0), MY = turn3([yaw]), o = { R: FR, ramps: [FR, GO], th: ICE, d: 0 };
  const T = frame3(Y([p.hx || 0, -(p.hy ?? 16), 0]), [yaw + (p.tw || 0), p.lean ?? 4, p.side || 0]), h0 = p.hd || [0, 0, 0], H = T.on(h0, [0.6, -8.6, 0]), SM = T.p([0, -6.4, 0]);
  const put = (f, m, r, id, q = {}, F = null) => c.body({ ...o, f, at: F ? F.at : [0, 0, 0], M: F ? F.M : undefined, mid: m, r, id, ...q });
  const cr = (A, B, ra, rb, n, id, q = {}, z = {}) => put(crys(A, B, ra, rb, n, z), mid(A, B), Math.hypot(...sub(B, A)) / 2 + Math.max(ra, z.w || 0, rb) + 1, id, q);
  // four panes: a lit fore edge, a dark vein down the middle, clear between
  const wa = p.wa ?? 50, wb = p.wb ?? wa - 58, sw = p.sw ?? 26;
  const wing = (s, k, a) => { const P0 = PANE[k], n = s > 0; c.body({ ...o, f: slab(P0, 0.55, 0.1), at: T.p([-1.6, k === 'up' ? -5.6 : -3.6, s * 1.6]), M: mul(turn3([180 + (n ? -sw : sw * 0.5), 0, 0]), turn3([0, -a, 0])), mid: [k === 'up' ? 9 : 6.6, 0, 0], r: k === 'up' ? 11 : 8, k: p.wk ?? 1, id: (n ? 60 : 4) + (k === 'up' ? 1 : 0), d: n ? 0 : -1, lo: n ? 1 : 0, tone: ({ x, y }) => { const e = k === 'up' ? -3 : -2, v = Math.abs(y + 0.2 - (x > 9 ? (x - 9) * 0.05 : 0)); return x > 1.5 && v < 0.55 ? { c: FR[n ? 3 : 2] } : y < e + 1.6 && x > 3 ? { c: n ? WH : FR[4] } : x > (k === 'up' ? 13 : 9) ? { c: FR[n ? 5 : 3] } : { c: FR[n ? (y > 0.8 ? 4 : 5) : 3] }; } }); };
  if (!p.nw) { wing(-1, 'lo', wb); wing(-1, 'up', wa - 8); }
  if (sw < 90 && !p.nw) { wing(1, 'lo', wb); wing(1, 'up', wa); }
  // two icicles for legs, the near one the longer
  const tr = p.tr ?? 2, w = p.w || 0;
  for (const [i, x, L, r, z] of [[0, 0.8, 10, 1.9, -1.5], [1, -0.4, 13, 2.3, 1.2]]) { const A = T.p([x, 0, z]); let B = p.lies ? go(MY, [-L, i ? 1.2 : -1, z * 2], A) : [A[0] - tr * (i ? 1.2 : 0.6) + S(w + i) * 0.7, A[1] + L, A[2]]; if (p.lies) B[1] = Math.min(-0.8, B[1]); cr(A, B, r * 0.9, 0.2, 5, 10 + i, { d: i ? 0 : -1, lo: 0 }, { w: r, t: 0.25, rot: 0.5 + i }); }
  // the body, a cut stone broad at the shoulder
  put(join(0.3, crys([0, 1.6, 0], [0, -7.6, 0], 1.8, 2, 6, { w: 3.7, t: 0.66, rot: 0.4 }), crys([0.6, -5.4, -3.6], [0.6, -5.4, 3.6], 1.5, 1.5, 5)), [0, -3, 0], 7, 20, { d: 0, tone: ({ x, y, z }) => (Math.abs(z) < 0.5 && x > 0 && y > -5.6 ? -1 : y < -4.6 ? 1 : 0) }, T);
  const arm = (s) => { const n = s > 0, v = (n ? p.hn : p.hf) || [6, 5, s * 3], A = T.p([0.4, -5.6, s * 3.8]), W = [0, 1, 2].map((i) => SM[i] + go(MY, v)[i]), q = joint(A, W, 5.4, 5.6, go(MY, (n ? p.en : p.ef) || [-0.6, 0.8, s * 0.4])), id = n ? 40 : 30;
    cr(A, q.J, 1.35, 1, 5, id, { d: n ? 1 : -1, lo: n ? 1 : 0 }); cr(q.J, q.B, 1.05, 1.1, 5, id + 1, { d: n ? 1 : -1, lo: n ? 1 : 0 }, { w: 1.4, t: 0.5 });
    const D = unit(sub(q.B, q.J)); for (const a of [-0.55, 0.45]) { const X = [D[0] * C1(a) - D[1] * S(a), D[0] * S(a) + D[1] * C1(a), D[2]]; put(bar(q.B, q.B.map((g, i) => g + X[i] * 3), 0.75, 0.3), q.B, 4, id + 2, { d: n ? 1 : 0, lo: 2, ghost: true }); }
    return q.B; };
  const F = arm(-1);
  // the head: broad and wedge-chinned, a brow, and the crown of ice feathers standing off it
  for (const [x, z, l, r, a, i] of [[-3, -1.6, 7, 1.7, -146, 0], [-0.6, -2.4, 8, 1.7, -112, 1]]) { const g = ((a + (p.cr || 0)) * Math.PI) / 180; put(crys([x, -5, z], [x + C1(g) * l, -5.6 + S(g) * l, z * 1.6], 1.2, 0.15, 5, { w: r, t: 0.35 }), [x + C1(g) * l * 0.5, -5.4 + S(g) * l * 0.5, z], l / 2 + 2, 50 + i, { d: -1, lo: 1 }, H); }
  const b = put(join(0.6, egg([-0.2, -3.8, 0], [5, 3.6, 4.7]), crys([0.6, -2.4, 0], [3.4, 0.9, 0], 3.2, 1, 5), crys([-3, -4, 3], [-6.6, -5.4, 5.4], 1.8, 0.2, 5), crys([-3, -4, -3], [-6.6, -5.4, -5.4], 1.8, 0.2, 5)), [-0.4, -3, 0], 8.4, 54, { d: 0, lo: 1, tone: ({ y, ny }) => (ny < -0.55 ? 1 : 0) }, H);
  for (const [x, z, l, r, a, i] of [[-4, 1, 7.6, 1.9, -158, 0], [-2, 2, 9.4, 2, -126, 1], [1, 1.4, 8.4, 1.8, -92, 2], [3.2, 0.2, 5.4, 1.4, -66, 3]]) { const g = ((a + (p.cr || 0)) * Math.PI) / 180; put(crys([x, -5.4, z], [x + C1(g) * l, -5.8 + S(g) * l, z * 1.7], 1.3, 0.15, 5, { w: r, t: 0.35, rot: i }), [x + C1(g) * l * 0.5, -5.6 + S(g) * l * 0.5, z], l / 2 + 2, 55 + i % 2, { d: 1, lo: 1, tone: ({ x: q, y }) => (Math.hypot(q - x, y + 5.6) > l - 2.4 ? { c: WH } : 0) }, H); }
  const e = p.ey === 0 ? null : p.ey === 2 ? WH : G5, e2 = GO[4];
  c.dot(b, [4.6, -3.2, 1.6], (e ? [[-3, -1, K0], [-2, -1, K0], [1, -1, K0], [2, -1, K0], [-3, 0, e2], [-2, 0, e], [-1, 0, K0], [1, 0, e], [2, 0, e2]] : [[-3, 0, K0], [-2, 0, K0], [-1, 0, K0], [1, 0, K0], [2, 0, K0]]).map(([x, y, v]) => (p.lies ? [-y, x, v] : [x, y, v])), 9, [54]);
  if (p.mo) c.dot(b, [4.4, -0.4, 1], (p.mo > 1 ? [[-1, 0, K0], [0, 0, WH], [1, 0, K0], [-1, 1, K0], [0, 1, K0]] : [[-1, 0, K0], [0, 0, K0], [1, 0, K0]]).map(([x, y, v]) => (p.lies ? [-y, x, v] : [x, y, v])), 9, [54]);
  const N = arm(1);
  if (sw >= 90) { wing(1, 'lo', wb); wing(1, 'up', wa); }
  // the panes shut round it: three of them stood on end before it, meeting at the foot
  if (p.bud) for (const [x, z, a, i] of [[-6, 3.4, 78, 0], [6, 3, 103, 1], [0.2, 6, 91, 2]]) c.body({ ...o, f: slab(PETAL.map(([u, v]) => [u * p.bud - (i === 2 ? 0 : 1), v]), 0.7, 0.1), at: T.p([x, -12.4, z]), M: mul(turn3([yaw * 0.4]), turn3([0, a, 0])), mid: [12, 0, 0], r: 16, id: 64 + i, d: i === 2 ? 1 : 0, lo: 1, tone: ({ x: u, y: v }) => { const e = petal(u / p.bud); return v > e - 1.5 && i !== 1 ? { c: i === 2 ? WH : FR[4] } : Math.abs(v - 0.2) < 0.55 && u > 4 && u < 20 ? { c: FR[i === 2 ? 3 : 2] } : { c: i === 2 ? (v > 0 ? FR[5] : FR[4]) : i ? FR[3] : FR[3] }; } });
  const { box: bx } = c.bake(), L = st.frame.img;
  // the snowflake: six arms ruled over the finished picture, a star with a white heart
  if (p.fl) { const at = p.fa ? [st.P([p.fa[0], p.fa[1]])[0], st.P([p.fa[0], p.fa[1]])[1]] : st.P([N[0] + 2.4, N[1] + 0.4]), [cx, cy] = at.map(Math.round), r = p.fl, D8 = p.ft ? [[1, 1], [-1, 1], [1, -1], [-1, -1], [0, 1], [0, -1]] : [[1, 0], [-1, 0], [0, 1], [0, -1]]; for (const [dx, dy] of D8) for (let i = 1; i <= r; i++) L.px(cx + dx * i, cy + dy * i, i < r ? WH : FR[5]); if (r > 2) for (const [dx, dy] of p.ft ? [[2, 0], [-2, 0]] : [[1, 1], [-1, 1], [1, -1], [-1, -1]]) L.px(cx + dx, cy + dy, FR[5]); L.px(cx, cy, WH); }
  const x = p.x || 0; return { lies: p.lies, body: p.body || [Math.max(-8 + x, bx[0]), Math.max(bx[1] + 4, -36), 16, Math.min(30, bx[3] - 5)], keep: (v) => v === WH || v === G5 };
};
const s0 = (o = {}) => ({ hn: [7, 5, 4], hf: [6, 6, -4], fl: 2, ...o });
const FLAP = [74, 30, -14, 26];
const fly = (n, o) => (i) => { const t = (i / n) * TAU; return s0({ wa: FLAP[i % 4], hy: 16.6 + [-0.6, 0.6, 1.2, 0.2][i % 4], w: t, ft: i & 1, hn: [7, 5 + S(t) * 0.8, 4], ...o }); };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [4, fly(4, {})(i)]) },
  walk: { loop: true, keys: [0, 1, 2, 3].map((i) => [4, fly(4, { lean: 18, hd: [0, -12, 0], tr: 6, hf: [4, 6, -4] })(i)]) },
  // both hands up, and it shakes the sleet out of them: three flakes
  attack: { tell: [1, 'glint', 14, [-6, -52, 12, 12]], ev: { 2: 'flake0', 3: 'flake1', 4: 'flake2' }, pt: { 2: [12, -20], 3: [3, -22], 4: [-5, -18] }, sfx: { 0: 'glint', 2: 'tick', 3: 'tick', 4: 'tick' }, keys: [[8, s0({ wa: 60, hn: [8, -3, 5], hf: [7, -3, -5], fl: 2, hd: [0, -8, 0] })], [11, s0({ wa: 84, hy: 17.4, hn: [-5, -11, 7], en: [-0.9, 0.2, 0.6], hf: [8, -11, -8], ef: [0.9, 0.2, -0.6], fl: 4, fa: [2, -46], hd: [0, -16, 0], ey: 2 })], ...[0, 1, 2].map((j) => [6, s0({ wa: [-16, 34, -10][j], hy: 16.4 - (j & 1), hn: [9, [3, -1, 4][j], 4 + j], hf: [7, [4, 0, 5][j], -5], fl: 0, hd: [0, 10, [0, 8, -8][j]], mo: 1 })]), [8, s0({ wa: 40, fl: 1 })]] },
  // new: down to the floor beside him; its arms go back like a skater's and it is off along the flags at the height of a knee
  skate: { tell: [1, 'heavy', 36, [-14, -26, 12, 12]], sfx: { 0: 'glint', 1: 'creak', 3: 'dash' }, hit: { 4: [-10, -15, 25, 13], 5: [-10, -15, 25, 13], 6: [-10, -15, 25, 13], 7: [-10, -15, 25, 13], 8: [-10, -15, 25, 13], 9: [-10, -15, 25, 13] }, keys: [[8, s0({ hy: 13, lean: 10, wa: 80, tr: 3, fl: 0, hn: [2, 6, 6], hf: [0, 5, -6] })], [12, s0({ hy: 10.6, hx: -4, lean: 52, tr: 12, wa: 66, wb: 30, fl: 0, hn: [-9, 1, 5], hf: [-8, -1, -6], en: [-0.3, -0.9, 0.4], ef: [-0.3, -0.9, -0.4], hd: [0, -44, 0], mo: 1 })], [24, s0({ hy: 9.8, hx: -6, lean: 56, tr: 13, wa: 76, wb: 38, fl: 0, hn: [-10, -1, 5], hf: [-9, -3, -6], en: [-0.3, -0.9, 0.4], ef: [-0.3, -0.9, -0.4], hd: [0, -48, 0], ey: 2, mo: 1 })], [3, s0({ hy: 9, hx: 0, lean: 70, tr: 14, wa: 20, wb: -2, fl: 0, hn: [8, -1, 4], hf: [9, -1, -4], hd: [0, -62, 0], mo: 2 })],
    ...[0, 1, 2, 3, 4, 5].map((i) => [4, s0({ hy: 8.2, hx: 2, lean: 78, tr: 14.6, w: i * 2, wa: i & 1 ? 14 : 4, wb: i & 1 ? -6 : -12, fl: 0, hn: [11, -1.4 + (i & 1), 3], hf: [11.4, -0.6 - (i & 1), -3], hd: [0, -68, 0], mo: 2, rime: i })]), [6, s0({ hy: 11, lean: 26, tr: -5, wa: 80, wb: 50, fl: 0, hn: [8, 2, 5], hf: [6, 0, -6], hd: [0, -12, 0] })], [16, s0({ hy: 13.6, lean: 12, tr: 1, wa: 50, fl: 0, hn: [5, 8, 4], hf: [4, 8, -4], hd: [0, 16, 0], ey: 0, mo: 1 })], [8, s0({ hy: 15.6, wa: 10, fl: 1 })]] },
  // it folds its panes about it, one over the other, and hangs behind them
  guard: { sfx: { 0: 'glint' }, keys: [[4, s0({ wa: 40, wb: 20, sw: 64, fl: 0, hn: [3, 3, 3], hf: [3, 3, -3], hd: [0, 10, 0] })], [14, s0({ nw: 1, bud: 1, fl: 0, hn: [3, 2, 2], hf: [3, 2, -2], hd: [0, 14, 0] })], [14, s0({ hy: 16.6, nw: 1, bud: 1.03, fl: 0, hn: [3, 2, 2], hf: [3, 2, -2], hd: [0, 18, 0] })], [4, s0({ wa: 40, wb: 20, sw: 64, fl: 0, hn: [3, 3, 3], hf: [3, 3, -3], hd: [0, 10, 0] })]] },
  jolt: { sfx: {}, keys: [[4, s0({ x: -4, hx: -1, lean: -10, nw: 1, bud: 0.94, fl: 0, hn: [3, 2, 2], hf: [3, 2, -2], hd: [0, 20, 0], ey: 0, tr: -3 })], [5, s0({ x: -2, nw: 1, bud: 1, fl: 0, hn: [3, 2, 2], hf: [3, 2, -2], hd: [0, 14, 0] })], [3, s0({ wa: 40, wb: 20, sw: 64, fl: 0, hn: [3, 3, 3], hf: [3, 3, -3] })]] },
  hurt: { sfx: { 0: 'glint' }, keys: [[3, s0({ x: -2, lean: -24, hy: 17.6, tr: -7, wa: 88, wb: 30, fl: 0, hn: [8, -8, 6], hf: [6, -9, -7], hd: [0, -22, 0], ey: 0, mo: 2 })], [6, s0({ x: -1, lean: -8, tr: -2, wa: 6, fl: 0, hn: [7, -1, 6], hf: [5, 0, -6], hd: [0, 6, 0], ey: 0, mo: 1 })]] },
  death: { sfx: { 0: 'glint' }, keys: [[5, s0({ x: -2, lean: -30, hy: 18, tr: -8, wa: 90, wb: 40, fl: 0, hn: [8, -9, 6], hf: [6, -10, -7], hd: [0, -26, 0], ey: 0, mo: 2 })], [6, s0({ x: -3, lean: -56, hy: 13, tr: -13, wa: 74, wb: 88, fl: 0, hn: [2, -10, 6], hf: [0, -11, -7], hd: [0, -10, 0], ey: 0, mo: 2 })],
    [6, s0({ lies: 1, hx: -4, hy: 3.4, lean: 84, wa: 74, wb: 40, fl: 0, hn: [10, 2.6, 5], hf: [9, 3, -6], hd: [0, -70, 0], ey: 0, mo: 1 })], [6, s0({ lies: 1, hx: -4, hy: 2.8, lean: 88, wa: 40, wb: 16, fl: 0, hn: [11, 2.4, 5], hf: [9, 3, -7], hd: [0, -4, 40], ey: 0, mo: 1 })], [40, s0({ lies: 1, hx: -4, hy: 2.6, lean: 90, wa: 14, wb: 2, fl: 0, hn: [11, 2.4, 5], hf: [9, 3, -7], hd: [0, -2, 44], ey: 0 })]] },
};
// what it shakes down: a flake that turns as it falls
const flake = [0, 1, 2, 3].map((i) => { const s = stage({ w: 16, h: 16, n: 2 }, { name: 'flake', j: i }), L = s.frame.img, [ox, oy] = s.P([0, -20]).map(Math.round), r = [4, 3, 4, 3][i], D = i & 1 ? [[1, 1], [-1, 1], [1, -1], [-1, -1], [0, 1], [0, -1]] : [[1, 0], [-1, 0], [0, 1], [0, -1]]; for (const [dx, dy] of D) for (let k = 1; k <= r; k++) L.px(ox + dx * k, oy + dy * k, k < r ? WH : FR[5]); for (const [dx, dy] of i & 1 ? [[2, 0], [-2, 0], [1, 0], [-1, 0]] : [[1, 1], [-1, 1], [1, -1], [-1, -1]]) L.px(ox + dx, oy + dy, FR[5]); L.px(ox, oy, i & 1 ? FR[4] : WH); L.outline(INK); return { img: L, ox, oy }; });
// the rime its passing leaves on the flags
const rime = [0, 1, 2, 3].map((i) => { const s = stage({ w: 20, h: 16, n: 2 }, { name: 'rime', j: i }), L = s.frame.img, [ox, oy] = s.P([0, 0]).map(Math.round); for (const [x, h, c] of [[-6, 2, 4], [-4, 4, 5], [-1, 6, 5], [1, 3, 4], [4, 5, 5], [6, 2, 4]]) { const g = Math.max(0, Math.round(h * [0.6, 1, 0.7, 0.3][i])); for (let k = 0; k < g; k++) { L.px(ox + x, oy - 1 - k, k > g - 2 ? WH : FR[c]); if (k < g / 2) L.px(ox + x + 1, oy - 1 - k, FR[c - 2]); } } L.outline(INK); return { img: L, ox, oy }; });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { flake, rime } });
