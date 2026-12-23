// The Burning Skull, remade: a long blue-white skull on fire. The fire is its hair: it stands up from the crown when it hangs still, streams
// behind when it rushes, and draws in when it means to do something with it.
import { clay, egg, ball, bar, box, join, cut, pair, slab, set, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, R, turn3, go } from './_heads.mjs';
const { FOES_DEAD: FD, ENV } = PAL, BONE = FD.boneAsh, FIRE = ENV.flame, DARK = [FD.marrow[0], FD.marrow[1], FD.marrow[2]];
export const K = { w: 7, h: 22 };
const cran = join(2.4, egg([-2, -7.6, 0], [8, 6.6, 6]), egg([4, -4.8, 0], [4, 4.4, 4.4])), cheek = pair(bar([-1, -1.8, 4.6], [5.4, -2.4, 3.4], 1, 1.25)), muzzle = join(1.6, box([7.2, -1, 0], [3.4, 2.1, 2.4], 1.3)), brow = pair(bar([7, -7.6, 0.7], [3.4, -7.2, 4.8], 1.25, 1));
const SO = [6.4, -4.8, 2.6], SR = [3, 2.3, 2.05];
export const skull = cut(0.5, join(1.2, cran, cheek, muzzle, brow), pair(egg(SO, SR)), set(slab([[-1.1, 1.5], [0, -1.8], [1.1, 1.5]], 3, 0.3), [10.4, -2.6, 0], [90]), pair(egg([1.6, -3.4, 5.4], [1.6, 1, 1.4])));
export const jaw = join(1.2, pair(bar([0, 0, 4], [0.8, 3, 3.8], 1.2, 1.3)), pair(bar([0.8, 3, 3.8], [8, 3.4, 1.5], 1.3, 1.3)), bar([8, 3.5, -1.5], [8, 3.5, 1.5], 1.5), box([7.4, 2.3, 0], [1.8, 1, 2.2], 0.8));
// p: [x, y] the hinge from the feet; nod, yaw, open; eye; fl: { a: which way it streams (deg, 0 up, - back), len, w, ph }
export function paint(st, f, p) {
  const F = st.frame, T = [p.yaw ?? 40, p.nod ?? 24, p.lean ?? 6], at = [p.x || 0, -(p.y ?? 8), 0], e = p.eye ?? 1, fl = { a: 0, len: 13, w: 4.6, ph: 0, ...(p.fl || {}) };
  if (fl.len) { const M = turn3(T), T0 = []; const N = 5; for (let i = 0; i < N; i++) { const u = i / (N - 1), q = go(M, [lerp(3.4, -8, u), lerp(-12.4, -8.6, u * u), 0], at), n = fl.len * [0.72, 1.05, 0.86, 1.1, 0.66][i] * (1 + 0.24 * S(fl.ph + i * 2.1)); T0.push([q[0] + F.ox, q[1] + F.oy + 2.6, 0, n, fl.w * [0.8, 1.05, 1, 1, 0.8][i], fl.ph * 1 + i * 1.7, fl.a]); }
    st.part((L) => blaze(L, T0, FIRE, fl)); }
  const wrap = (w) => { const cx = at[0] + F.ox + 1, cy = at[1] + F.oy; st.part((L) => blaze(L, [-9, -5, -0.5, 4, 8.4].map((a, i) => [cx + a, cy + 3 - Math.abs(a + 0.5) * 0.5, 0, w * [17, 25, 32, 25, 16][i] * (1 + 0.14 * S((p.fl.ph || 0) + i * 2)), [4.4, 5.6, 6.4, 5.6, 4.4][i], (p.fl.ph || 0) + i * 1.7, [-7, -3, 0, 4, 8][i]]), FIRE, {})); };
  if (p.wrap && p.wrap < 0.9) wrap(p.wrap);   // gathering or falling away, it is behind him
  const c = clay(st), hot = ({ x, y, z, ny, v }) => { if (Math.hypot((x - SO[0]) / SR[0], (y - SO[1]) / SR[1], (Math.abs(z) - SO[2]) / SR[2]) < 1.05) return { R: DARK, d: -1 }; return 0; };
  const b = c.body({ f: skull, at, turn: T, mid: [1.4, -5.6, 0], r: 12, R: BONE, th: STUFF.bone, tone: hot, id: 1, ramps: [DARK] });
  c.body({ f: jaw, at, turn: [T[0], T[1] + (p.open || 0), T[2]], mid: [4, 2.4, 0], r: 8.4, R: BONE, th: STUFF.bone, d: -1, id: 2 });
  for (const z of [-2.6, -1.3, 0, 1.3, 2.6]) c.dot(b, [9.9 - Math.abs(z) * 0.3, 0.5, z + 0.6], BONE[1], 1.2);
  if (e) for (const z of [2.6, -2.6]) c.dot(b, [5, -4.6, z], e > 1 ? [[0, 0, FIRE[4]], [-1, 0, FIRE[3]], [1, 0, FIRE[3]], [0, -1, FIRE[2]], [0, 1, FIRE[2]]] : [[0, 0, FIRE[3]], [1, 0, FIRE[2]]], 1);
  if (p.throat) c.body({ f: egg([5.2, 1.6, 0], [2.6 + p.throat * 0.7, 1.3 + p.throat * 0.7, 2.6]), at, turn: [T[0], T[1] + (p.open || 0) * 0.45, T[2]], mid: [5.2, 1.6, 0], r: 4.6, R: [FIRE[2], FIRE[2], FIRE[3], FIRE[3], FIRE[4], FIRE[5]], th: STUFF.wet, ao: 0, shade: 0, ghost: 1, id: 3 });
  const bk = c.bake({ gap: 2.8 }), { box } = bk;
  // wrapped, the skull shows through as darker fire: its sockets and jaw nearly black in it, its brow and cheek a step down
  if (p.wrap >= 0.9) { wrap(p.wrap); st.part((L) => { const { img, x0, y0 } = bk; for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const q = img.d[y * img.w + x]; if (!q) continue; const i = BONE.indexOf(q), n = DARK.includes(q) ? 0 : i < 0 ? (FIRE.includes(q) ? 9 : 0) : i < 2 ? 1 : i < 3 ? 2 : i < 4 ? 3 : -1; if (n >= 0) L.px(x0 + x, y0 + y, n === 9 ? FIRE[5] : FIRE[n]); } }); }
  return { body: box, keep: (q) => FIRE.includes(q) };
}
// tongues that stream the way they are blown: a root, a length, a width, and a bend that runs up them
export function blaze(L, T, M, o = {}) {
  const pts = []; for (const [x, y, , len, w, wag, a] of T) { const r = (a * Math.PI) / 180, ux = S(r), uy = -Math.cos(r); for (let t = 0; t <= 1.001; t += 0.05) { const b = S(t * 4.2 - wag) * w * 0.42 * t; pts.push([x + ux * t * len - uy * b, y + uy * t * len + ux * b, w * Math.pow(Math.max(0, 1 - t), 0.8) * 0.95 + 0.25]); } }
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y, r] of pts) { x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); y0 = Math.min(y0, y - r); y1 = Math.max(y1, y + r); }
  for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0); x <= x1; x++) { let v = -9; for (const [a, b, r] of pts) { const d = r - Math.hypot(x + 0.5 - a, y + 0.5 - b); if (d > v) v = d; } if (v <= 0) continue; const i = v > 3.2 ? 4 : v > 2.2 ? 3 : v > 1.1 ? 2 : 1; L.px(x, y, M[clampI(i + (o.d || 0), M.length)]); }
}
const clampI = (i, n) => Math.max(0, Math.min(n - 1, i));
const lick = (n, dur, o, fl) => Array.from({ length: n }, (_, i) => [dur, { ...o(i), fl: { ph: (i * TAU) / n, ...fl } }]);
const TABLE = {
  idle: { loop: true, keys: lick(6, 5, (i) => ({ nod: 24 + 2 * S(i), y: 8 + 0.7 * S(i * TAU / 6) }), { a: -8 }) },
  walk: { loop: true, keys: lick(6, 4, (i) => ({ nod: 20, y: 8 }), { a: -34, len: 14 }) },
  flare: { tell: [1, 'heavy', 12], keys: [[4, { nod: 12, open: 8, eye: 2, fl: { len: 15, w: 5, ph: 0, a: -6 } }], [4, { nod: 0, open: 18, eye: 2, x: -1, fl: { len: 20, w: 5.4, ph: 1.6, a: -4 } }], [4, { nod: -8, open: 26, eye: 2, x: -2, fl: { len: 25, w: 5.8, ph: 3.2, a: 0 } }], [4, { nod: -10, open: 30, eye: 2, x: -3, fl: { len: 27, w: 6, ph: 4.8, a: 4 } }]] },
  dash: { loop: true, keys: lick(4, 3, (i) => ({ nod: 14, open: 6, eye: 2 }), { len: 23, w: 5.2, a: -84 }) },
  // the fire goes down its throat; bareheaded, it holds it; then it coughs
  spit: { tell: [3, 'glint', 18, [12, -10, 6, 6]], ev: { 6: 'cough' }, pt: { 6: [15, -9] }, sfx: { 0: 'hiss' }, keys: [[5, { nod: 10, open: 20, fl: { len: 11, ph: 1 } }], [5, { nod: 2, open: 34, throat: 1, eye: 2, fl: { len: 7, w: 4, ph: 2 } }], [5, { nod: -6, open: 44, throat: 1, eye: 2, x: -1, fl: { len: 3.4, w: 3.2, ph: 3 } }], [6, { nod: -12, open: 52, throat: 2, eye: 2, x: -2, fl: { len: 0 } }], [6, { nod: -14, open: 54, throat: 2, eye: 2, x: -3, fl: { len: 0 } }], [6, { nod: -16, open: 56, throat: 2, eye: 2, x: -3, y: 8.6, fl: { len: 0 } }], [4, { nod: 8, open: 34, x: 4, eye: 2, fl: { len: 0 } }], [6, { nod: 16, open: 24, eye: 0, x: 2, fl: { len: 2.6, w: 3, ph: 1 } }], [8, { nod: 34, open: 16, eye: 0, fl: { len: 4, w: 3.4, ph: 2.4 } }], [8, { nod: 28, open: 6, fl: { len: 8, w: 4.2, ph: 3.6 } }]] },
  guard: { sfx: { 0: 'candle' }, keys: [[3, { nod: 30, eye: 2, fl: { len: 16, w: 5, ph: 0 } }], [3, { nod: 34, eye: 2, wrap: 0.75, fl: { len: 14, ph: 1 } }], ...[0, 1, 2, 3, 4, 5].map((i) => [5, { nod: 36, eye: 2, wrap: 1, fl: { len: 13, ph: 2 + i * 1.05 } }]), [4, { nod: 30, wrap: 0.55, fl: { len: 13, ph: 1 } }], [4, { nod: 26, fl: { len: 12, ph: 2 } }]] },
  jolt: { keys: [[3, { nod: 42, wrap: 1.2, x: -3, eye: 2, fl: { len: 17, ph: 1, a: -24 } }], [4, { nod: 34, wrap: 0.6, x: -2, fl: { len: 14, ph: 2, a: -14 } }], [5, { nod: 26, fl: { len: 9, ph: 3 } }]] },
  hurt: { keys: [[3, { nod: -10, open: 34, x: -3, eye: 2, fl: { len: 15, ph: 1, a: 26 } }], [4, { nod: 6, open: 18, x: -2, fl: { len: 8, ph: 2, a: 12 } }], [4, { nod: 20, open: 4, fl: { len: 11, ph: 3 } }]] },
  // it blazes up once and goes out; what falls is only a skull
  death: { sfx: { 0: 'hiss', 4: 'knock' }, keys: [[4, { nod: -14, open: 40, eye: 2, fl: { len: 24, w: 5.4, ph: 1 } }], [4, { nod: 0, open: 30, eye: 2, fl: { len: 15, w: 4.4, ph: 2 } }], [4, { nod: 20, open: 14, eye: 1, fl: { len: 6, w: 3, ph: 3 } }], [5, { nod: 44, open: 10, eye: 0, y: 7, fl: { len: 0 } }], [5, { nod: 70, open: 6, eye: 0, y: 11, x: -2, fl: { len: 0 } }], [5, { nod: 58, open: 12, eye: 0, y: 9.4, x: -3, fl: { len: 0 } }], [40, { nod: 62, open: 10, eye: 0, y: 9.8, x: -3, fl: { len: 0 } }]] },
};
const at0 = (i) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: 's', j: i }); return [st.frame.img, ...st.P([0, -60])]; };
const ember = (i) => { const [L, x, y] = at0(i), P = [[[0, 0, 4], [1, 0, 3], [0, 1, 3], [1, 1, 2], [0, -1, 3]], [[0, 0, 4], [1, 0, 3], [0, 1, 2], [0, -1, 3]], [[0, 0, 3], [0, 1, 2], [1, 0, 2]], [[0, 0, 2], [0, 1, 1], [1, 1, 1]]][i]; for (const [a, b, c] of P) L.px(x + a, y + b, FIRE[c]); return { img: L, ox: x, oy: y }; };
const coal = (i) => { const [L, x, y] = at0(i); blaze(L, [[x - 1, y, 0, 13, 4.6, i * 1.6, -70], [x, y - 1, 0, 9, 3.6, i * 1.6 + 2, -40], [x, y + 1, 0, 9, 3.4, i * 1.6 + 4, -100]], FIRE); for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) { const d = Math.hypot(a, b); if (d < 3.4) L.px(x + a, y + b, FIRE[d < 1.9 ? 5 : 4]); } L.outline(INK); return { img: L, ox: x, oy: y }; };
const pool = (i) => { const [L, x, y] = at0(i), k = [0.6, 1, 0.92, 0.84, 0.6, 0.35][i]; blaze(L, [-8, -4, 0, 4, 8].map((a, j) => [x + a, y + 4, 0, k * [8, 12, 15, 11, 8][(j + i) % 5], k * 3.4 + 0.4, i * 1.9 + j * 1.3, a * 0.8]), FIRE); L.outline(INK); L.rect(x - 24, y + 5, 48, 12, 0); return { img: L, ox: x, oy: y }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { ember: [0, 1, 2, 3].map(ember), ball: [0, 1, 2, 3].map(coal), pool: [0, 1, 2, 3, 4, 5].map(pool) } });
