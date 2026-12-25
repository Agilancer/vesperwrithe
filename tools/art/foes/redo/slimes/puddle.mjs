// The Sump Puddle, remade: a pool of black sump water with a light going over it, that drags itself along the flags by one wet hand. The hand is
// all there is of it: three long fingers and a thumb, that come up out of the pool on an arm of water, and slap.
import { INK, clay, egg, ball, bar, rope, join, cut, PAL, bakeTable, S, TAU, lerp, clamp } from '../small/_small.mjs';
const W0 = PAL.ENV.water, BU = PAL.FOES_BEASTS.bubble, DW = [W0[0], W0[1], W0[2], W0[3], BU[1], BU[2], BU[3], BU[4]], C = Math.cos, D = Math.PI / 180;
export const K = { w: 16, h: 40, back: -90 };
// dark water standing up: near black in the thick of it, a cold edge where the light runs round it, brightest up and to the left
const wet = (lo = 0) => ({ nx, ny, nz, v }) => { const lit = -nx * 0.62 - ny * 0.78; let n = lo ? 3 : nz > 0.8 ? 2 : nz > 0.58 ? 3 : 4; if (lit > (lo ? 0.12 : 0.3) && nz < 0.93) n++; if (lit > 0.62 && nz < 0.74) n++; if (lo && lit > 0.42) n++; if (lit < -0.2) n = 2; return { c: DW[clamp(n, 1, 6)] }; };
// the pool: w how wide, h how thick, x where, t where the light on it has got to; hol how far its middle is drawn down; whirl
// the hand: arm [[x, up, r] ...] from the pool to the wrist, dir which way the hand goes from there (0 ahead, 90 up), bend [three fingers' curl at the root, and at the middle joint], sp how far they stand apart, z size
function hand(c, p, X) {
  const A = p.arm.map(([x, y, r]) => [X + x, -y, 0, r]), w = A[A.length - 1], a = (p.dir ?? 90) * D, g = (p.z ?? 1) * 1.24, U = [C(a), -S(a)], N = [S(a), C(a)], P0 = [w[0] + U[0] * 5.4 * g, w[1] + U[1] * 5.4 * g], sd = p.palm ?? 1, [c1, c2] = p.bend || [6, 14], sp = p.sp ?? 17, dx = A.map((q) => q[0]), dy = A.map((q) => q[1]), mx = (Math.min(...dx) + Math.max(...dx)) / 2, my = (Math.min(...dy) + Math.max(...dy)) / 2;
  if (A.length > 1) c.body({ f: rope(A.map((q) => q.slice(0, 3)), A.map((q) => q[3])), at: [0, 0, 0], mid: [mx, my, 0], r: Math.max(...A.map((q) => Math.hypot(q[0] - mx, q[1] - my) + q[3])) + 2, R: DW, id: 1, tone: (q) => { const o = wet()(q); const l = -q.nx * 0.8 - q.ny * 0.3; if (l > 0.16 && l < 0.5 && q.nz > 0.6 && S(q.y * 0.24 + q.x * 0.2 + (p.ph || 0) * 1.6) > -0.45) return { c: DW[5] }; return o; } });
  const seg = (P, ang, l, r0, r1) => { const E = [P[0] + C(ang) * l * g, P[1] - S(ang) * l * g, P[2]]; return [bar(P, E, r0 * g * 0.94, r1 * g), E]; };
  const F = [], T = []; for (const [i, l] of [[0, 7.4], [1, 8.8], [2, 7.8]]) { const f0 = a + (i - 1) * -sp * D * sd * -1, kk = p.each ? p.each[i] : 0, k0 = f0 - (c1 + kk * 0.5) * D * sd, root = [P0[0] + N[0] * (i - 1) * -3.2 * g * sd * -1 + U[0] * 3, P0[1] + N[1] * (i - 1) * -3.2 * g * sd * -1 + U[1] * 3, 1.6 - i * 1.2], [f1, e1] = seg(root, k0, l, 2.5, 2.1), [f2, e2] = seg(e1, k0 - (c2 + kk) * D * sd, l * 0.86, 2.1, 1.1); F.push([f1, f2]); T.push(e2); }
  const th = a - (p.th ?? 62) * D * sd, tr = [P0[0] + N[0] * 3 * sd - U[0] * 1.6, P0[1] + N[1] * 3 * sd - U[1] * 1.6, 3], [t1, te] = seg(tr, th, 5.6, 2.4, 1.9), [t2] = seg(te, th + 34 * D * sd, 4.6, 1.9, 1.1);
  const mid = [P0[0] + U[0] * 5 * g, P0[1] + U[1] * 5 * g, 0], o = { at: [0, 0, 0], mid, r: 24 * g, R: DW, ramps: [DW] };
  c.body({ ...o, id: 2, f: join(2.4, egg([P0[0], P0[1], 0], [5.6 * g, 5.6 * g, 3.4 * g]), bar([w[0], w[1], 0], [P0[0], P0[1], 0], w[3], 4 * g)), tone: wet(1) });
  for (const [i, q] of F.entries()) c.body({ ...o, id: 3 + i, f: join(1, ...q), tone: wet(1) });
  c.body({ ...o, id: 7, f: join(1, t1, t2), tone: wet(1) });
  return T;
}
export const paint = (st, f, p) => {
  const c = clay(st), X = p.x || 0, w = p.w ?? 20, h = p.h ?? 3.4, t = p.t || 0, L = [];
  // the pool, with a thick lip; a light sliding over it, and rings going out from where the arm stands in it
  const R0 = p.arm && !p.crawl ? [X + p.arm[0][0], p.arm[0][2]] : null;
  L.push(egg([0, -0.3, 0], [w, h, w * 0.6])); for (const [a, r] of p.lob || [[-0.8, 3.2], [-0.25, 2.6], [0.45, 2.8], [0.88, 3]]) L.push(egg([a * w, -0.4, 4 * (1 - Math.abs(a))], [r * 1.9, r * 0.72, r]));
  if (p.dome) L.push(egg([0, -p.dome * 0.36, 0], [w * 0.74, p.dome * 0.66, w * 0.5]));
  if (R0) L.push(egg([R0[0] - X, -h, 0], [R0[1] * 1.75, h * 0.9 + 1.2, R0[1] * 1.5]));
  if (p.wave) for (const q of p.wave) L.push(ball([q[0], -q[1], 0], q[2]));
  const gl = ((t % 1) * 1.7 - 0.85) * w;
  let form = join(p.k ?? 3, ...L); if (p.hol) form = cut(2, form, egg([p.hol[0], -h - 1.2, 3], [p.hol[1], p.hol[2], w]));
  c.body({ f: form, at: [X, 0, 0], mid: [0, -(p.dome || 0) * 0.4, 0], r: w * 1.3 + (p.dome || 0) * 0.5 + (p.wave ? 14 : 0), R: DW, id: 1, ramps: [DW], tone: (q) => {
    const { x, y, ny, nz, nx } = q; if (p.dome || p.wave && y < -h - 1.4) { const o = wet()(q); if (p.dome && Math.abs(Math.hypot((x + w * 0.24) / 5, (y + p.dome * 0.62) / 2.2) - 0.7) < 0.36 && x < -w * 0.1) return { c: DW[7] }; return o; }
    if (Math.abs(x - gl) < 4.6 && y < -h * 0.42 && y > -h * 0.86) return { c: DW[7] }; if (Math.abs(x - gl - 9) < 2.2 && y < -h * 0.1 && y > -h * 0.5) return { c: DW[6] };
    const e = Math.abs(x) / w; return { c: DW[y > -0.9 ? (nx < -0.2 || Math.abs(x) < w * 0.7 ? 3 : 2) : ny < -0.72 && y < -h * 0.72 ? (e < 0.62 ? 5 : 4) : e > 0.8 ? 4 : 2] }; } });
  let tip = null; if (p.arm) tip = hand(c, p, X);
  for (const [i, [x, y, r]] of (p.dr || []).entries()) c.body({ f: ball([0, 0, 0], r), at: [X + x, -y, 9], r: r + 1, R: DW, id: 40 + i, ghost: true, ao: 0, tone: ({ nx, ny }) => ({ c: DW[ny - nx * 0.2 < -0.25 ? 6 : ny > 0.3 ? 3 : 4] }) });
  if (p.rg) for (const [x, r, n] of p.rg) c.body({ f: rope(Array.from({ length: 25 }, (_, i) => [C((i / 24) * TAU) * r, S((i / 24) * TAU) * r * 0.16, 0]), 0.5), at: [X + x, -h - 0.4, 12], mid: [0, 0, 0], r: r + 2, R: DW, id: 80, ghost: true, ao: 0, shade: 0, tone: () => ({ c: DW[n || 6] }) });
  // a sheet of water off the back of the hand as it comes over: a line where it was, full where the hand is; three hard tones
  if (p.sm) { const Q = p.sm, n = 30, P = Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * (Q.length - 1), j = Math.min(Q.length - 2, Math.floor(t)), u = t - j, a = Q[Math.max(0, j - 1)], b = Q[j], d = Q[j + 1], e = Q[Math.min(Q.length - 1, j + 2)], h2 = (k) => 0.5 * (2 * b[k] + (d[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * u * u + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * u * u * u); return [X + h2(0), -h2(1), 0]; }), R = P.map((_, i) => 0.4 + 4.4 * Math.pow(i / n, 1.4)), near = (x, y) => { let m = 1e9, b = 0; P.forEach((q, i) => { const d = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (d < m) { m = d; b = i; } }); return b / n; };
    const xs = P.map((q) => q[0]), ys = P.map((q) => q[1]), mid = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, 0]; c.body({ f: rope(P, R), at: [0, 0, -14], mid, r: Math.hypot(Math.max(...xs) - mid[0], Math.max(...ys) - mid[1]) + 6, R: DW, id: 90, ghost: true, ao: 0, shade: 0, ramps: [DW], tone: (q) => { const t = near(q.x, q.y), e = q.nz; return { c: DW[t > 0.7 && e > 0.72 ? 7 : t > 0.4 && e > 0.5 ? 5 : 4] }; } }); }
  // a crown of water thrown up round a blow: [x, how high, how wide]
  if (p.crown) { const [x, H, B] = p.crown, Q = [-1, -0.5, 0.06, 0.58, 1]; for (const [i, a] of Q.entries()) { const hh = H * [0.6, 0.95, 0.72, 1, 0.55][i], e = [a * B * 1.1, -hh, 0]; c.body({ f: join(0.6, bar([a * B * 0.56, 0, 0], [a * B * 0.94, -hh * 0.72, 0], 3.1, 1.5), ball(e, 1.7)), at: [X + x, -h * 0.4, 8 - Math.abs(a) * 4], mid: [a * B * 0.8, -hh / 2, 0], r: hh / 2 + 5, R: DW, id: 60, ghost: true, ao: 0, ramps: [DW], tone: ({ ny, nx, y }) => ({ c: DW[y < -hh * 0.8 ? (ny < 0.1 ? 7 : 6) : nx < -0.1 ? 6 : nx < 0.6 ? 5 : 3] }) }); } }
  const { box: q } = c.bake(); return { lies: p.lies, body: p.body || [Math.round(X - w), -Math.max(8, Math.min(46, q[3])), Math.round(w * 2), Math.max(8, Math.min(46, q[3]))], keep: (v) => v === DW[7] };
};
// the hand upon the flags before it, by which it hauls itself along: r how far out, up how high the wrist, cl how far the fingers are drawn in
const crawl = (r, up, cl = 0, o = {}) => ({ crawl: 1, arm: [[r * 0.35, 1, 4.6], [r * 0.7, 2.6 + up * 0.7, 4], [r, 4 + up, 3.4]], dir: -10 - up * 0.6 + (o.dir || 0), bend: [10 + cl * 20, 22 + cl * 40], sp: 9, th: 40, z: 0.72, palm: 1, ...o });
const up = (H, lean, o = {}) => { const n = [0, 0.34, 0.7, 1]; return { arm: n.map((u) => [lean * u * u, 1 + H * u, lerp(o.r0 ?? 8, 4, Math.min(1, u * 1.25))]), ...o }; };
const TABLE = {
  // it lies there, and a light goes over it, and its fingers feel at the flags one after another
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [9, { t: i / 6, w: 20 + S((i / 6) * TAU) * 0.8, h: 3.6 + C((i / 6) * TAU) * 0.3, ...crawl(17, [0, 1.6, 0.6, 0, 0, 0][i], [0.1, 0.5, 0.2, 0, 0.1, 0.1][i]) }]) },
  walk: { loop: true, speed: 0.5, sfx: { 2: 'squelch' }, keys: [[6, { t: 0.1, w: 19, ...crawl(14, 2, 0.4) }], [6, { t: 0.25, w: 19, ...crawl(20, 7, 0.1, { dir: 16 }) }], [6, { t: 0.4, w: 18.4, ...crawl(26, 1, 0) }], [6, { t: 0.55, w: 20, ...crawl(23, 0, 0.3) }], [6, { t: 0.7, w: 21, ...crawl(18, 0.6, 0.6) }], [6, { t: 0.85, w: 20, ...crawl(14, 0.4, 0.8) }]] },
  // running, it is only water: drawn out long and thin, with a bow wave
  slide: { loop: true, speed: 2.4, keys: [0, 1, 2].map((i) => [4, { t: 0.2 + i * 0.3, w: 23 + i, h: 2.8, x: -4, k: 4, wave: [[19 + (i & 1), 3.4, 3], [23, 2.2 + (i & 1), 2.2]], dr: [[-28 - i * 3, 1.6 + i, 1.3], [-22 - i * 2, 4 - i, 1.1], [27 + i, 5 + i * 2, 1.2]] }]) },
  // it has stopped under him, and seethes
  boil: { loop: true, sfx: { 0: 'squelch' }, keys: [0, 1, 2, 3].map((i) => [4, { t: 0.3 + i * 0.1, w: 17 - (i & 1), h: 4.4 + (i & 1), k: 2, wave: [[[-9, 4, 3.4], [6, 5.4, 4.2], [-3, 6.4, 4], [10, 4, 3]][i], [[7, 4, 2.8], [-6, 5, 3], [12, 3.6, 2.6], [-10, 4.6, 3.2]][i]], dr: [[[-5, 12, 1.3], [9, 13, 1.2], [1, 15, 1.4], [-9, 11, 1.2]][i], [[6, 9, 1], [-3, 10, 1.1], [-8, 9, 1], [5, 11, 1.2]][i]] }]) },
  // up out of itself on an arm of water, to its whole height; it hangs over him with its fingers spread; and slaps the floor
  rise: { sfx: { 0: 'squelch', 4: 'swingHeavy', 5: 'thud' }, tell: [2, 'heavy', 20, [-10, -62, 14, 14]], hit: { 1: [-9, -26, 18, 26], 2: [-10, -50, 20, 50], 4: [2, -42, 48, 38], 5: [6, -20, 48, 20] }, keys: [
    [3, { w: 16, h: 5, crown: [0, 13, 10], ...up(8, 0, { bend: [0, 4], sp: 5, r0: 7 }) }], [3, { w: 15, ...up(20, 1, { bend: [0, 2], sp: 4 }), dr: [[-12, 14, 1.6], [12, 18, 1.5]] }], [4, { w: 14, ...up(36, -2, { bend: [0, 6], sp: 17, th: 58 }), dr: [[-14, 22, 1.4], [13, 30, 1.4], [-9, 40, 1.2]] }],
    [16, { w: 14, ...up(35, -7, { dir: 104, bend: [-4, 8], each: [10, 0, -8], sp: 25, th: 66, ph: 1 }) }], [3, { w: 15, arm: [[0, 1, 8], [4, 15, 6], [14, 25, 5], [24, 22, 4.4]], sm: [[-12, 60], [10, 58], [28, 44], [36, 26]], dir: -24, bend: [-2, 16], each: [14, 2, -10], sp: 28, th: 70, dr: [[6, 40, 1.5], [18, 38, 1.3]] }],
    [4, { w: 17, body: [-17, -20, 47, 20], arm: [[0, 1, 8], [8, 8, 6.4], [18, 8, 5.4], [26, 5, 4.6]], dir: -4, bend: [2, 0], sp: 20, th: 40, crown: [40, 15, 13], dr: [[28, 18, 1.5], [54, 14, 1.6]] }], [9, { w: 18, body: [-18, -14, 48, 14], arm: [[0, 1, 8], [9, 5, 6], [18, 5, 5], [26, 4, 4.2]], dir: -4, bend: [4, 6], sp: 15, th: 36, dr: [[22, 8, 1.2], [55, 4, 1.3]] }],
    [6, { w: 19, ...crawl(24, 0.4, 0.4), z: 0.86 }], [6, { w: 20, ...crawl(19, 0, 0.3) }]] },
  // NEW: over it goes, as far as it will reach, and down; and then it rakes everything between back to the pool
  reach: { sfx: { 0: 'squelch', 4: 'swingHeavy', 5: 'thud', 7: 'dash' }, tell: [2, 'heavy', 19, [-26, -46, 14, 14]], hit: { 4: [22, -52, 46, 48], 5: [48, -18, 32, 18] }, keys: [
    [6, { w: 19, h: 4, ...crawl(6, 2, 0.8) }], [5, { w: 16, ...up(18, -10, { dir: 124, bend: [0, 10], sp: 18, th: 60 }) }], [7, { w: 14, arm: [[0, 1, 8], [-7, 13, 6.6], [-13, 25, 5.4], [-14, 33, 4.4]], dir: 116, bend: [0, 8], each: [10, 0, -6], sp: 22, th: 62 }], [12, { w: 13.4, arm: [[0, 1, 8], [-9, 11, 6.8], [-17, 21, 5.6], [-19, 30, 4.6]], dir: 122, bend: [-4, 6], each: [12, 0, -8], sp: 26, th: 68, ph: 2 }],
    [3, { w: 14, arm: [[0, 1, 8], [8, 22, 6.4], [26, 36, 5.2], [44, 33, 4.4]], body: [-14, -42, 62, 42], sm: [[-34, 52], [-8, 66], [26, 64], [48, 52], [57, 37]], dir: -26, bend: [-2, 16], each: [14, 2, -10], sp: 28, th: 70, dr: [[4, 46, 1.4], [22, 50, 1.4], [36, 50, 1.2]] }], [4, { w: 14, body: [-14, -24, 70, 24], arm: [[0, 1, 7.4], [14, 16, 5.8], [34, 16, 4.8], [51, 6, 4.4]], dir: -10, bend: [0, 2], sp: 19, th: 40, crown: [64, 13, 12] }],
    [6, { w: 14, body: [-14, -20, 70, 20], arm: [[0, 1, 7.4], [15, 12, 5.6], [35, 11, 4.8], [51, 5, 4.4]], dir: -14, bend: [4, 14], sp: 18, th: 44 }], [7, { w: 14, body: [-14, -20, 70, 20], arm: [[0, 1, 7.4], [15, 13, 5.6], [35, 13, 4.8], [51, 8, 4.4]], dir: -20, bend: [16, 52], sp: 13, th: 50 }]] },
  // its nails in the floor, drawn home: be over it
  rake: { hit: { 0: [34, -13, 30, 13], 1: [18, -13, 34, 13], 2: [6, -13, 32, 13] }, sfx: { 0: 'dash', 3: 'squelch' }, keys: [
    [4, { w: 15, body: [-15, -16, 62, 16], arm: [[0, 1, 7.4], [12, 9, 5.8], [28, 8, 5], [42, 5, 4.4]], dir: -16, bend: [18, 46], sp: 12, dr: [[62, 4, 1.4], [68, 2, 1.2]] }], [4, { w: 16, body: [-16, -14, 50, 14], arm: [[0, 1, 7.6], [9, 7, 6], [20, 7, 5], [29, 5, 4.4]], dir: -16, bend: [18, 48], sp: 12, dr: [[50, 5, 1.5], [58, 2, 1.3]] }], [4, { w: 18, arm: [[0, 1, 7.6], [6, 5, 6], [12, 5.6, 5], [18, 4.6, 4.2]], dir: -14, bend: [18, 46], sp: 12, z: 0.9, dr: [[38, 5, 1.4], [46, 2, 1.2]] }],
    [8, { w: 21, h: 4.4, ...crawl(15, 0.6, 0.7), crown: [22, 8, 8] }], [8, { w: 21, ...crawl(16, 0, 0.3) }]] },
  // it draws itself up like a cat's back before it comes, and then it is a wave at the height of his ankles
  shiver: { sfx: { 0: 'squelch' }, tell: [1, 'heavy', 22, [-6, -26, 12, 10]], keys: [[5, { w: 17, h: 5, ...crawl(10, 1, 0.9) }], [8, { w: 16, h: 4.4, x: -2, k: 4, wave: [[-8, 5, 6], [-10, 11, 4.8], [-9, 16, 3.6], [-5, 18.6, 2.4]], dr: [[1, 20, 1.2]] }], [7, { w: 15, h: 4.4, x: -4, k: 4, wave: [[-8, 6, 6.4], [-11, 13.6, 5.2], [-10, 20, 4], [-5, 24, 3], [0, 23.4, 1.9]], dr: [[4, 26, 1.3], [-15, 24, 1]] }], [8, { w: 15, h: 4.4, x: -4, k: 4, wave: [[-7, 6, 6.6], [-10, 14, 5.4], [-9, 21, 4.2], [-3, 25.6, 3.2], [3, 24, 2.2]], dr: [[8, 21, 1.3], [-14, 27, 1.1]] }]] },
  wash: { loop: true, speed: 3.3, keys: [0, 1, 2].map((i) => [4, { w: 20, h: 4, k: 4, wave: [[-8, 5, 4], [2, 7.4, 5], [11, 9 + (i & 1), 4.6], [18, 9.4, 3.2], [21.4, 6.6 - (i & 1), 2]], dr: [[-26 - i * 3, 3 + i * 2, 1.5], [-20 - i * 3, 8 - i, 1.2], [24 + i, 12 + i, 1.3], [16 - i * 2, 17, 1.1]] }]) },
  // drawn in tight and round: a light blade goes in at one side and comes out at the other with nothing on it
  guard: { sfx: { 0: 'squelch' }, keys: [[4, { w: 17, dome: 8 }], [15, { w: 15, dome: 15 }], [15, { w: 15.6, dome: 14 }], [5, { w: 18, dome: 7 }]] },
  jolt: { sfx: { 0: 'squelch' }, keys: [[4, { x: -1, w: 15.4, dome: 13, hol: [4, 3.4, 9], crown: [5, 21, 9], rg: [[0, 12, 6]] }], [5, { w: 16.4, dome: 11, rg: [[0, 17, 5]], dr: [[16, 22, 1.5], [-9, 25, 1.4], [6, 29, 1.3]] }], [5, { w: 18, dome: 8, rg: [[0, 20, 4]], dr: [[19, 9, 1.3], [-14, 11, 1.2]] }]] },
  hurt: { sfx: { 0: 'squelch' }, keys: [[4, { x: -2, w: 18, crown: [-2, 17, 13], ...up(17, -9, { dir: 126, bend: [-16, -18], sp: 26, z: 0.84 }), dr: [[16, 16, 1.7], [-19, 12, 1.5]] }], [5, { x: -1, w: 19, ...up(10, -7, { dir: 142, bend: [10, 30], sp: 12, z: 0.8 }), dr: [[22, 6, 1.4], [-24, 5, 1.4]] }], [5, { w: 20, ...crawl(10, 1, 0.9) }]] },
  jump: { keys: [[6, { w: 15, h: 5, dome: 12 }], [8, { w: 12, h: 5, dome: 17, dr: [[-6, 1, 1.4]] }], [8, { w: 14, h: 5, dome: 12, dr: [[3, 1, 1.3]] }]] },
  land: { sfx: { 0: 'squelch' }, keys: [[4, { w: 22, h: 3, crown: [0, 10, 18] }], [6, { w: 21, h: 3.6, ...crawl(12, 1, 0.8) }]] },
  // the hand goes up once more after something to hold, and there is nothing; it lets go of its own shape, and the light goes off the water
  death: { sfx: { 0: 'squelch', 4: 'squelch' }, keys: [[5, { w: 17, crown: [0, 15, 13], ...up(28, 3, { dir: 82, bend: [-10, -8], sp: 26 }), dr: [[-14, 24, 1.6], [16, 28, 1.6]] }], [8, { w: 16, ...up(34, 5, { dir: 76, bend: [10, 44], sp: 20 }), dr: [[17, 14, 1.4]] }], [6, { w: 17, ...up(25, 6, { dir: 62, bend: [30, 60], sp: 12, z: 0.9 }), dr: [[16, 30, 1.8], [7, 40, 1.5], [21, 18, 1.5]] }], [5, { w: 20, h: 4.4, wave: [[2, 9, 7], [4, 15, 4.6]], dr: [[9, 24, 2], [-7, 20, 1.8], [14, 13, 1.7]] }], [5, { w: 23, h: 3.6, crown: [2, 8, 12], lies: 1, dr: [[-24, 5, 1.4], [27, 4, 1.4]] }], [7, { w: 26, h: 2.6, lies: 1, rg: [[1, 14, 5]] }], [30, { w: 28, h: 1.8, lies: 1, t: 2, lob: [[-0.9, 2.6], [-0.4, 2], [0.5, 2.2], [0.94, 2.4]] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
