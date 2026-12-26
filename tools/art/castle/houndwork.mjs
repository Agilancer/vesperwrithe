// What the Cathedral Hound has made of the Narthex (chapel.mjs, chapel_15; his fight is src/bosses/hound.js): the great window he came in by, the bed he has got together
// out of what the people left behind them, the marks of him on the walls, and the coats nobody has come back for. K is a Town, in room px, f the floor a thing stands on.
import { E, F, A, OAK, hash, clamp, vnoise, lerp, quad, disc, arch } from '../mason.mjs';
import { ARMS } from '../palette.mjs';
import { HT, HTD, HTL, GILD, GIL, hungCoat, hat, box } from './fabric.mjs';
import * as C from './church.mjs';
const { sin, cos, abs, max, min, floor, round, hypot, PI, atan2 } = Math, mod = (a, n) => ((a % n) + n) % n;
const cloth = (R, b = 2.2) => ({ R, b, amp: 2.4, tex: 'cloth' });
export const STUFF = { red: E.carpet.slice(0, 5), linen: [A.linen[0], A.linen[1], A.linen[2], A.linen[3]], plum: [ARMS.plum[0], ARMS.plum[1], ARMS.plum[2], ARMS.plum[3]], blue: [E.pool[0], E.pool[1], E.pool[2], E.pool[3]], olive: F.olive.slice(0, 5), brown: [OAK[0], OAK[1], OAK[2], OAK[3], OAK[4]] };

// ---------------------------------------------------------------- the window he came in by
// a hole through a leaded window (its middle, its half breadth and height; Gl(x, y): is this glass): what is left of the glass stands round it in teeth, long and short, that point at the
// middle; the stone of its head and its bars are broken off in blocks.
export function burst(K, cx, cy, rx, ry, o = {}) {
  const sd = o.seed ?? 3, L = []; for (let a = 0, i = 0; a < 2 * PI - 0.12; i++) { L.push([a, 0.86 + 0.2 * hash(i, sd), 0.42 + 0.46 * hash(i, sd, 2) ** 0.7, 0.25 + 0.5 * hash(i, sd, 3)]); a += 0.15 + 0.34 * hash(i, sd, 4) ** 1.6; }
  const R = (a0) => { const a = mod(a0 + 0.4, 2 * PI); let i = L.length - 1; while (i > 0 && L[i][0] > a) i--; const p = L[i], q = L[(i + 1) % L.length], e = i + 1 < L.length ? q[0] : 2 * PI, u = (a - p[0]) / (e - p[0]); return u < p[3] ? lerp(p[1], p[2], u / p[3]) : lerp(p[2], q[1], (u - p[3]) / (1 - p[3])); };
  const Gl = o.glass, In0 = (x, y) => { const D = (X, Y) => hypot((X - cx) / rx, (Y - cy) / ry); if (!Gl(x, y)) { const s = x < cx ? 1 : -1, r = floor((y + s * x * 0.42) / 9), k = floor((x - s * y * 0.55) / 11), u = (k + 0.5) * 11, v = (r + 0.5) * 9, X = (u + s * v * 0.55) / 1.231, Y = v - s * X * 0.42; return D(X, Y) < 0.8 + 0.2 * hash(k, r, sd); } return D(x + 0.5, y + 0.5) < R(atan2((y + 0.5 - cy) / ry, (x + 0.5 - cx) / rx)); }, bx = [floor(cx - rx * 1.1), floor(cy - ry * 1.1), round(cx + rx * 1.1), round(cy + ry * 1.1)];
  // (what is left hanging on nothing is gone too: only what still holds to the wall round it stays)
  const w = bx[2] - bx[0], h = bx[3] - bx[1], held = new Uint8Array(w * h), Q = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if ((!x || !y || x === w - 1) && !In0(x + bx[0], y + bx[1])) { held[y * w + x] = 1; Q.push([x, y]); }
  while (Q.length) { const [x, y] = Q.pop(); for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (a >= 0 && b >= 0 && a < w && b < h && !held[b * w + a] && !In0(a + bx[0], b + bx[1]) && !(o.gone && o.gone(a + bx[0], b + bx[1]))) { held[b * w + a] = 1; Q.push([a, b]); } }
  const In = (x, y) => x >= bx[0] && y >= bx[1] && x < bx[2] && y < bx[3] && !held[(y - bx[1]) * w + x - bx[0]];
  K.erase(In, bx); K.opens.push([In, bx]);
  // the edges of the teeth, here and there, where the moon catches them
  K.after.push((I) => { for (let y = bx[1]; y < bx[3]; y++) for (let x = bx[0]; x < bx[2]; x++) { if (y > cy + ry * 0.7 || In(x, y) || !Gl(x, y) || !I.a(x, y)) continue; const near = In(x + 1, y) || In(x - 1, y) || In(x, y + 1) || In(x, y - 1); if (near && hypot((x - cx) / rx, (y - cy) / ry) < 1 && vnoise(x / 9, y / 9, sd) > 0.56) I.px(x, y, E.glass[x < cx ? 2 : 3]); } });
  return In; }
// what he brought down with it: squared stones out of the wall, each lying its own way with its own light and its own dark under it, big ones at the foot and smaller thrown up on them
export function fallen(K, x0, x1, f, o = {}) { const sd = o.seed ?? 3, z = o.z ?? 8, L = []; const row = (n, y, w, h, a0, a1, zz) => { for (let i = 0; i < n; i++) L.push([lerp(a0, a1, (i + 0.5 + (hash(i, zz, sd) - 0.5) * 0.5) / n), y, w * (0.75 + 0.5 * hash(i, zz, sd + 1)), h * (0.8 + 0.4 * hash(i, zz, sd + 2)), (hash(i, zz, sd + 3) - 0.5) * (y ? 1.3 : 0.16), zz, hash(i, zz, sd + 4)]); };
  const w = x1 - x0, m = lerp(x0, x1, o.peak ?? 0.45); row(3, 15, 24, 14, m - w * 0.24, m + w * 0.22, 0); row(2, 27, 19, 12, m - w * 0.12, m + w * 0.12, 1); row(round(w / 34), 0, 29, 16, x0, x1, 8); row(round(w / 26), 0, 12, 8, x0 - 14, x1 + 14, 16);
  for (const [x, y, a, b, t, zz, q] of L) { const c = cos(t), n = sin(t), h = b / 2, P = [[-a / 2 + 2, -h], [a / 2 - (q > 0.5 ? 6 : 1), -h], [a / 2, -h + (q > 0.5 ? 5 : 2)], [a / 2, h], [-a / 2, h], [-a / 2, -h + 2]].map(([p, r]) => [x + p * c - r * n, min(f, f - y - h + p * n + r * c)]);
    K.slab(P.map(([p, r]) => [p + (p < x ? -1.6 : 1.6), min(f, r + (r < f - y - h ? -1.6 : 1.6))]), { ...HTD, b: HTD.b - 2.2 }, { z: z + zz, bev: 0.6, h: 0.4 }); K.slab(P, { ...HT, b: HT.b - 1.5 + 0.9 * q }, { z: z + zz + 3, bev: 2.2, h: 3.2, t: (p, r) => (((p - x) * c + (r - f + y + h) * n) > a * 0.28 ? -0.5 : 0) + (vnoise(p / 4, r / 3, sd) - 0.5) * 0.7 }); } }
// coloured glass where it fell: splinters lying flat along a floor, the most of it under the hole
export const splinters = (K, x0, x1, f, n, sd = 1) => K.after.push((I) => { for (let i = 0; i < n; i++) { const u = (hash(i, sd) + hash(i, sd, 2)) / 2, x = round(lerp(x0, x1, u)), R = [E.glass, E.glassR, E.glass, E.glassG][i % 4], w = 2 + floor(hash(i, sd, 3) * 4), h = 1 + floor(hash(i, sd, 4) * 2.4); for (let j = 0; j < h; j++) for (let a = 0; a < w - j; a++) I.px(x + a + (i % 2 ? j : 0), f - 1 - j, R[a > w / 2 || j ? 3 : 2]); } });

// ---------------------------------------------------------------- his bed
// a hassock: a stuffed kneeler in worked wool, corded at the seams, a tassel at each corner
export function hassock(K, x, f, w, h, R, z = 20, t = 0) { const mt = cloth(R, 2.1), P = (a, b) => [x + a * cos(t) - b * sin(t), f - h / 2 + a * sin(t) + b * cos(t)]; K.slab([P(-w / 2, -h / 2 + 2), P(-w / 2 + 2, -h / 2), P(w / 2 - 2, -h / 2), P(w / 2, -h / 2 + 2), P(w / 2 + 1, h / 2 - 2), P(w / 2 - 2, h / 2), P(-w / 2 + 2, h / 2), P(-w / 2 - 1, h / 2 - 2)], mt, { z, bev: 3, h: 4.4 }); K.slab([P(-w / 2, -0.4), P(w / 2, -0.4), P(w / 2, 0.9), P(-w / 2, 0.9)], GILD, { z: z + 4, bev: 0.5, t: -1 }); for (const s of [-1, 1]) { const [a, b] = P(s * (w / 2 + 1), h / 2 - 2); K.slab(quad(a - 1.4, b, 2.8, 4), GILD, { z: z + 5, bev: 0.8 }); } }
// a heap of something woven: its top line, its folds falling away from where it was trodden
const heap = (K, x0, x1, f, h, R, z, sd, o = {}) => { const c = o.c ?? (x0 + x1) / 2, top = (a) => { const u = clamp((a - x0) / (x1 - x0)); return h * (sin(u * PI) ** 0.6) * (0.82 + 0.36 * vnoise(a / 9, sd)); }; K.field([x0, f - h * 1.3, x1, f], (a, b) => f - b <= top(a + 0.5), (a, b) => z + 5 * clamp((top(a) - (f - b)) / 9) ** 0.5 + 1.7 * sin((a - c) * 0.42 + (f - b) * (a < c ? 0.26 : -0.26) + sd), cloth(R, o.b ?? 2), { t: (a, b) => (vnoise(a / 11, b / 7, sd + 5) - 0.5) * 1.3 - (f - b < 5 ? 0.7 : 0) }); };
// the whole nest from x0 to x1: a pew he has dragged here for the back of it, and chewed; vestments and curtains trodden into a hollow, a wall of kneelers at either end, and in it what he likes best
export function bed(K, x0, x1, f) {
  const w = x1 - x0, X = (u) => x0 + w * u; C.pew(K, X(0.5), f, 1, { w: w - 18, h: 44, z: -2 }); for (const [u, r] of [[0.2, 5], [0.25, 6], [0.31, 4], [0.66, 6], [0.72, 5]]) { const D = disc(X(u), f - 48, r); K.erase(D, box(X(u), f - 48, r + 1)); }
  heap(K, X(0.02), X(0.5), f, 34, STUFF.plum, 12, 3, { b: 1.9 }); heap(K, X(0.5), X(1), f, 36, STUFF.blue, 12, 7, { b: 2 }); heap(K, X(0.2), X(0.82), f, 21, STUFF.linen, 17, 5, { b: 1.9 }); heap(K, X(0.62), X(0.9), f, 15, STUFF.red, 20, 9); heap(K, X(0.16), X(0.42), f, 13, STUFF.olive, 20, 2);
  for (const [u, h, ww, hh, R, t] of [[0.08, 0, 26, 12, 'red', 0.03], [0.1, 12, 25, 12, 'blue', -0.06], [0.07, 24, 23, 11, 'red', 0.09], [0.91, 0, 26, 12, 'plum', -0.03], [0.89, 12, 25, 12, 'red', 0.07], [0.93, 24, 23, 11, 'olive', -0.1], [0.27, 0, 22, 10, 'plum', 0.05]]) hassock(K, X(u), f - h, ww, hh, STUFF[R], 27 + h * 0.3, t);
  hat(K, X(0.45), f - 17, 0, [...STUFF.brown], 30); hat(K, X(0.7), f - 15, 1, [ARMS.obsidian[0], ARMS.obsidian[1], E.stone[2], E.stone[3], E.stone[4]], 30); hat(K, X(0.09), f - 35, 2, [...STUFF.linen], 34); C.hymnals(K, X(0.6), f, 2, 4); shoe(K, X(0.44), f, 1); shoe(K, X(0.75), f, -1); }
// one shoe
export function shoe(K, x, f, d = 1, R = STUFF.brown) { const P = (L) => L.map(([a, b]) => [x + a * d, f - b]); K.slab(P([[-6, 0], [-6, 7], [-1, 7.4], [1, 4.6], [6, 3.6], [8, 1.6], [8, 0]]), cloth(R, 2.4), { z: 30, bev: 1.8, h: 2.6 }); K.slab(P([[0, 4], [3, 3.6], [3, 6], [0, 6.4]]), GIL, { z: 33, bev: 0.8 }); }

// ---------------------------------------------------------------- the marks of him
// the print of a sooty forefoot, as broad as a man's chest, where he stood up against the wall to look out or be let in
export const paw = (K, x, y, s = 1, t = 0, k = 2.1) => { const D = (a, b, p, q, rx, ry) => { const u = a - p, v = b - q; return hypot(u / rx, v / ry) < 1; }; K.tint((X, Y, z) => { if (z < -40 || abs(X - x) > 22 * s || abs(Y - y) > 24 * s) return 0; const a0 = (X + 0.5 - x) / s, b0 = (Y + 0.5 - y) / s, a = a0 * cos(t) + b0 * sin(t), b = -a0 * sin(t) + b0 * cos(t), pad = D(a, b, 0, 6, 9.4, 7) && !(b > 10.4 && abs(a) < 3), toe = D(a, b, -11, -3, 3.8, 5.4) || D(a, b, -4.2, -9, 3.8, 5.8) || D(a, b, 4.2, -9, 3.8, 5.8) || D(a, b, 11, -3, 3.8, 5.4); if (!pad && !toe) return 0; return vnoise(X / 4, Y / 5, round(x)) > 0.74 ? -k * 0.4 : -k; }); };

// ---------------------------------------------------------------- what they left
// a rail of pegs with their coats on it, a shelf of their hats over it. L: [stuff, length, kind], hats: [kind, stuff]
export function pegs(K, x0, x1, y, L, hats) { const n = L.length, p = (x1 - x0) / n; K.slab(quad(x0 - 4, y - 14, x1 - x0 + 8, 4), C.JETL, { z: 6, bev: 1.4 }); for (const x of [x0 + 2, x1 - 2]) K.slab([[x - 2, y - 10], [x + 2, y - 10], [x + 1, y - 2], [x - 1, y - 2]], C.JET, { z: 4, bev: 1 }); K.slab(quad(x0 - 3, y - 3, x1 - x0 + 6, 6), C.JET, { z: 3, bev: 1.4 }); hats.forEach(([k, R], i) => hat(K, x0 + (i + 0.5) * (x1 - x0) / hats.length, y - 14, k, [...STUFF[R]], 9)); L.forEach(([R, h, k], i) => hungCoat(K, x0 + (i + 0.5) * p, y + 1, h, [...STUFF[R]], k, 7 + (i % 2) * 2, i)); }
void HT; void HTD; void HTL; void box; void arch; void disc;
