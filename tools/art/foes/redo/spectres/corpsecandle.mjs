// The Corpse Candle, remade: a grave light with a dead child's face in it. A small hollow-eyed skull sits in the wick of a cold green flame; the flame is
// one body, drawn in four hard bands, and it stands, streams, swells and gutters as he does.
import { stage, clay, egg, ball, slab, join, cut, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, fire } from '../small/_small.mjs';
const { FOES_DEAD: D, HERO } = PAL, SO = D.soul, BN = D.boneAsh, RM = [BN, SO];
export const K = { w: 6, h: 22, back: -90, low: 6 };
// p: y how high the skull's middle is; a which way the flame goes (degrees, 0 straight up, + back behind it), L how long, W how wide, w its flicker, tg how many side tongues, ln, nod how the skull hangs; mo, ey 0..2; ga guard: the flame drawn down round it; out 0..1 it is going out; sm wisps of smoke [[x, up, r] ...]; cup the wax; lies
export const paint = (st, f, p) => {
  const L = st.frame.img, X = p.x || 0, y0 = p.y ?? 12, [ox, oy] = st.P([X, -y0]).map(Math.round), a = ((p.a ?? 8) * Math.PI) / 180, W = p.W ?? 7.4, N = p.L ?? 17, w = p.w || 0, U = [-S(a), -Math.cos(a)], V = [Math.cos(a), -S(a)];
  // the flame's shape: a teardrop round the skull and its one long tongue, and licks off the sides of it. d < 0 inside; u along it, v across
  const one = (x, y, k, n, wd, ph, off, tilt) => { const c0 = Math.cos(tilt), s0 = S(tilt), x1 = x - V[0] * off, y1 = y - V[1] * off, u0 = x1 * U[0] + y1 * U[1], v0 = x1 * V[0] + y1 * V[1], u = u0 * c0 - v0 * s0, v = u0 * s0 + v0 * c0, t = u / n; if (t > 1) return 9; if (u < 0) return Math.hypot(u * 1.02, v) - wd; const b = S(t * 4.4 + ph) * 2.4 * t * k; return Math.abs(v - b) - wd * Math.pow(1 - t, 0.72) * (1 + 0.16 * S(t * 9 - ph * 2)); };
  const T = [[1, N, W, w, 0, 0]]; for (let i = 0; i < (p.tg ?? 2); i++) T.push([0.6, N * [0.56, 0.44, 0.66, 0.36][i], W * 0.42, w * 1.6 + i * 2, [W * 0.62, -W * 0.66, W * 0.2, -W * 0.3][i], [-0.24, 0.26, -0.5, 0.5][i] * (p.sp ?? 1)]);
  const d = (x, y) => Math.min(...T.map((q) => one(x, y, ...q)));
  if (!(p.out >= 1)) for (let y = -60; y < 26; y++) for (let x = -44; x < 44; x++) { const e = d(x + 0.5, y + 0.5); if (e > 0) continue; const up = (x * U[0] + y * U[1]) / N, hot = -e / W + (up < 0 ? 0.12 : 0) - Math.max(0, up) * 0.42; if (p.out && S(x * 0.6 + y * 0.35 + w) + S(y * 0.8 - x * 0.3) > 1.9 - p.out * 2) continue; L.px(ox + x, oy + y, SO[hot > 0.56 ? 4 : hot > 0.3 ? 3 : hot > 0.1 ? 2 : 1]); }
  // the skull in it: all brow, no jaw to speak of
  const c = clay(st), mo = p.mo || 0, ey = p.ey ?? 1, at = [X + (p.sx || 0), -y0 + (p.sy || 0), 0], turn = [p.yaw ?? 46, p.nod || 0, p.ln || 0];
  if (!p.gone) { const h = c.body({ f: join(0.8, egg([-0.4, -1.2, 0], [5.7, 5.1, 5.4]), egg([2, 2.8 + mo * 0.7, 0], [3, 2.3, 3.4])), at, turn, mid: [0.4, 0.4, 0], r: 7.6 + mo, R: BN, d: p.dull ? -1 : 1, lo: 1, th: STUFF.bone, id: 1, ramps: RM });
    // its face, set in by hand: two hollows that slope away, a nose, a mouth let down
    const k = SO[0], g = ey > 1 ? SO[4] : ey > 0 ? SO[3] : 0, F = [[-2, -1, k], [-1, -1, k], [-3, 0, k], [-2, 0, g || k], [-1, 0, k], [-3, 1, k], [-2, 1, k], [-1, 1, k], [3, -1, k], [3, 0, g || k], [4, 0, k], [3, 1, k], [4, 1, k], [1, 2, BN[1]]], m = Math.round(mo * 2.2); for (let r = 0; r <= m; r++) for (let x = r && r === m ? 0 : -1; x <= (r && r === m ? 2 : 3); x++) F.push([x, 4 + r, k]); c.dot(h, [2.6, 0, 1.4], F, 14); }
  if (!p.gone) c.bake();
  // licks of it that cross in front of the skull when it has drawn itself down
  if (p.ga) for (const [x0, h, wd, ph] of [[-4.4, 10, 2, 0], [0.6, 7.6, 1.8, 2], [5, 11, 2.1, 4]]) for (let i = 0; i < h; i++) { const t = i / h, hw = wd * Math.pow(1 - t, 0.7), m = x0 + S(t * 4 + ph + w) * 1.4 * t; for (let x = Math.ceil(m - hw); x <= m + hw; x++) L.px(ox + x, oy + 7 - Math.round(x0 * x0 * 0.14) - i, SO[Math.abs(x - m) < hw * 0.5 && t < 0.6 ? 4 : 3]); }
  for (const [x, u, r] of p.sm || []) for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) if (Math.hypot(i * 0.8, j * 1.3) <= r) L.px(Math.round(ox - X + x + i + S(j + u) * 0.6), Math.round(oy + y0 - u + j), SO[j < 0 ? 2 : 1]);
  if (p.wax) { const g = p.wax; for (let x = -7; x <= 7; x++) { const hh = Math.max(0, Math.round(3 * Math.sqrt(Math.max(0, 1 - (x / (3.4 + g * 3.8)) ** 2)))); for (let i = 0; i < hh; i++) L.px(ox - X + X + x, oy + y0 - 1 - i, BN[i === hh - 1 ? 5 : i ? 4 : 2]); } }
  return { lies: p.lies, body: p.body || [X - 8, -y0 - 9, 16, 17], keep: (q) => SO.includes(q) };
};
const up = (i, o = {}) => ({ w: (i / 4) * TAU, y: 12 + [0, 0.8, 1.4, 0.7][i & 3], L: 17 + [0, 1.6, 0, -1.4][i & 3], a: 8 + [0, 3, 0, -3][i & 3], ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [6, up(i)]) },
  walk: { loop: true, keys: [0, 1, 2, 3].map((i) => [5, up(i, { a: 38 + [0, 5, 0, -5][i], L: 20, nod: 6 })]) },
  // it swells and stands up tall, its mouth open, before it goes for him
  flare: { tell: [1, 'glint', 24, [2, -46, 8, 8]], sfx: { 0: 'candle' }, keys: [[5, up(0, { W: 7, L: 20, mo: 0.3 })], ...[0, 1, 2, 3].map((i) => [6, up(i, { W: 8.6 + i * 0.5, L: 30 + (i & 1) * 3, a: 0, tg: 4, sp: 1.5, mo: 1 + i * 0.12, ey: 2, y: 13 })])] },
  dive: { loop: true, sfx: {}, hit: { 0: [-6, -20, 14, 17], 1: [-6, -20, 14, 17], 2: [-6, -20, 14, 17] }, keys: [0, 1, 2].map((i) => [3, up(i, { y: 12, a: 78, W: 6.2, L: 28 + i * 2, w: i * 2.1, mo: 1.2, ey: 2, nod: 8 })]) },
  // new: it sinks to his ankles and draws in to a point of light; then it runs along the flags and leaves them burning
  sink: { tell: [1, 'heavy', 34, [0, -26, 10, 10]], sfx: { 0: 'candle', 3: 'candle' }, keys: [[6, up(0, { y: 9, L: 13, W: 6 })], ...[0, 1, 2, 3].map((i) => [9, up(i, { y: 7, L: 7 + (i & 1) * 2, W: 6.6, a: 0, tg: 4, sp: 5.4, ey: i & 1 ? 2 : 1, nod: 16, mo: 0.2 })])] },
  creep: { loop: true, sfx: {}, hit: { 0: [-7, -15, 15, 15], 1: [-7, -15, 15, 15], 2: [-7, -15, 15, 15] }, keys: [0, 1, 2].map((i) => [3, up(i, { y: 7, a: 84, W: 6, L: 24 + i * 2, w: i * 2.1, ey: 2, mo: 0.8, nod: 10, tg: 3 })]) },
  // burnt low after it: a skull with hardly a light on it
  spent: { loop: true, sfx: {}, keys: [0, 1].map((i) => [9, up(i, { y: 9, W: 3.4, L: 8 + i * 1.5, a: 12 - i * 20, sy: 0.6, tg: 1, ey: 0, dull: 1, nod: 18 + i * 2, ln: 8 })]) },
  // the flame drawn down round it, and in front of its face
  guard: { sfx: { 0: 'candle' }, keys: [[4, up(0, { L: 12, W: 7 })], [14, up(1, { L: 8, W: 9, tg: 4, ga: 1, a: 0, ey: 0.5, nod: 10 })], [14, up(2, { L: 9, W: 9, tg: 4, ga: 1, a: 0, ey: 0.5, nod: 12 })], [4, up(3, { L: 13, W: 7 })]] },
  jolt: { sfx: {}, keys: [[4, up(1, { x: -4, L: 13, W: 7.6, a: -48, tg: 4, ga: 1, ey: 0.5, ln: -12 })], [5, up(2, { x: -2, L: 9, W: 8.4, tg: 4, ga: 1, a: -14, ey: 0.5 })], [4, up(3, { L: 13, W: 7 })]] },
  hurt: { sfx: { 0: 'candle' }, keys: [[4, up(1, { x: -3, L: 15, W: 4.6, a: -58, mo: 1.1, ey: 2, nod: -20, ln: -14 })], [7, up(2, { x: -1, L: 9, W: 4.8, a: 24, ey: 0.6, nod: 12 })]] },
  jump: { keys: [[6, up(0)], [8, up(1)]] }, land: { keys: [[5, up(0, { L: 12 })], [6, up(1)]] },
  // its flame is blown off it; the skull drops, smoking, and lies in a little of its own wax
  death: { sfx: { 0: 'candle', 2: 'knock' }, keys: [[5, up(1, { L: 30, W: 7.4, a: 0, tg: 4, sp: 1.6, mo: 1.4, ey: 2 })], [5, up(2, { y: 11, L: 12, W: 4, a: -30, out: 0.4, mo: 0.6, ey: 0.6, nod: 14, tg: 1 })], [5, { y: 6.6, lies: 1, out: 1, ey: 0, dull: 1, nod: 24, ln: 10, sm: [[-2, 17, 2], [1, 22, 1.4]] }], [8, { y: 5.6, lies: 1, out: 1, ey: 0, dull: 1, nod: 34, ln: 24, wax: 0.5, sm: [[-3, 20, 2], [0, 27, 1.4]] }], [42, { y: 5.6, lies: 1, out: 1, ey: 0, dull: 1, nod: 38, ln: 28, wax: 1 }]] },
};
// what it leaves on the flags: a low cold flame, wavering
const lick = (i) => { const s = stage({ w: 10, h: 22, n: 4 }, { name: 'lick', j: i }), L = s.frame.img, [ox, oy] = s.P([0, 0]).map(Math.round); for (const [x0, h, wd, ph] of [[-3.4, 9, 2.4, 0], [0.4, 15, 2.8, 2], [4, 8, 2.2, 4]]) { const hh = h + S((i / 4) * TAU + ph) * 2.4; for (let j = 0; j < hh; j++) { const t = j / hh, hw = wd * Math.pow(1 - t, 0.7), m = x0 + S(t * 4 + ph + (i / 4) * TAU) * 1.5 * t; for (let x = Math.ceil(m - hw); x <= m + hw; x++) L.px(ox + x, oy - 1 - j, SO[Math.abs(x - m) < hw * 0.45 && t < 0.6 ? 4 : t > 0.72 ? 2 : 3]); } } L.outline(SO[0]); return { img: L, ox, oy }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { lick: [0, 1, 2, 3].map(lick) } });
void ball; void slab; void INK; void lerp; void clamp; void fire; void HERO;
