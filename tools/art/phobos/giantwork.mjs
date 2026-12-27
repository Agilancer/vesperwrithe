// The hall of the warded gate, approach_6 (approach.mjs; the fight in it is src/bosses/giant.js). When they cut the road they came on a hollow with a giant sat in it. They asked him whether he would mind
// the road on his shoulders, for a day or two, till the mortar went off, and then they built this wall. It has a drain arch at the foot of it, so that he can breathe, and he can get his hands out by that.
// He has drawn on the wall over it as far up as he can reach, by feel, for he cannot see it: a sun, round the hole that he looks out of; the little man, the goose; the days, till he stopped. Shoes come
// down to him now and then. He puts them on the ledge, in case anybody should come for them.
// K is a Town, in room px. paint(open) twice over, whole and down, is how the breach is made (tools/art/bosses/_giant_kit.mjs).
import { E, hash, vnoise, clamp, lerp, quad, Img } from '../mason.mjs';
import { PHOBOS, BOSSES_2, ARMS, ENV } from '../palette.mjs';
import { V, stage, frameOf, ell, cone, box } from '../bosses/_solid.mjs';
import { TRIMB, TRIMD, KST } from './crag.mjs';
const { sin, cos, abs, max, min, floor, round, hypot, PI, atan2, sqrt } = Math, INK = '#140d1f', num = (c) => (typeof c === 'number' ? c : parseInt('ff' + c.slice(5, 7) + c.slice(3, 5) + c.slice(1, 3), 16) >>> 0);
export const DARK = BOSSES_2.vellum[0], MID = 1024, F0 = 368, SPAN = 440, RISE = 34, CROWN = 120, HOLE = [1024, 196];   // (the hollow behind the wall; the middle of the hall; the drain arch: how wide, how far it rises, how high it is at the middle; the hole he looks out by)

// the drain arch: flat, and very wide. top(x): how high it is there
export const top = (x) => { const u = (x + 0.5 - MID) / (SPAN / 2); return F0 - (CROWN - RISE * u * u); };
export const under = (x, y) => abs(x + 0.5 - MID) < SPAN / 2 && y >= top(x) && y < F0;
export const hole = (x, y) => { const a = atan2(y + 0.5 - HOLE[1], x + 0.5 - HOLE[0]); return hypot((x + 0.5 - HOLE[0]) / 33, (y + 0.5 - HOLE[1]) / 25) < 1 + (hash(floor((a + 9) * 2.4), 3, 5) - 0.5) * 0.24; };
// what is gone when the wall is down: whole stones out of it, course by course, and the crown of the arch with them
const HALF = [[104, 58], [124, 84], [144, 104], [164, 116], [184, 122], [204, 126], [224, 124], [244, 142], [264, 158]];
export const gone = (x, y, d = 0) => { if (y < 105 - d || y >= F0) return false; const i = clamp(floor((y - 104) / 20), 0, HALF.length - 1), s = x < MID ? 0 : 1; const w = HALF[i][1] + (hash(i, s, 7) - 0.5) * 22; return abs(x + 0.5 - MID) < w + d; };
// how thick the wall is where it is broken, all round the breach: behind that, him. And what the hollow is lined with: courses, that no light has got to
export const inner = (x, y) => gone(x, y, -10 - 6 * vnoise(x / 9, y / 11, 3)), SOFFIT = 9;
const DIM = PHOBOS.hose, lined = (x, y) => { const r = floor((y - 90) / 19), h = (y - 90) - r * 19, sx = x + (r & 1) * 23 + hash(r, 4, 2) * 9, c = floor(sx / 47), a = sx - c * 47, t = hash(c, r, 6); if (h < 1 || a < 1) return num(DIM[0]); if (t > 0.62 && (h < 3 || (t > 0.8 && vnoise(x / 7, y / 5, 9) > 0.42))) return num(DIM[1]); return num(DARK); };
export function wallWork(K, open = 0) {
  const flat = lined;
  K.erase(under, [MID - SPAN / 2 - 1, F0 - CROWN - 1, MID + SPAN / 2 + 1, F0]); K.glow(under, [MID - SPAN / 2 - 1, F0 - CROWN - 1, MID + SPAN / 2 + 1, F0 - 1], flat, -60);
  // its stones: great wedges, worn at the lower edge by four hundred years of wrists
  const N = 21, R = 26; for (let i = 0; i < N; i++) { const a = MID - SPAN / 2 - 8 + (SPAN + 16) * (i / N), b = MID - SPAN / 2 - 8 + (SPAN + 16) * ((i + 1) / N), lean = (x) => (x - MID) / (SPAN / 2) * 11, ky = i === (N - 1) / 2, h = R + (ky ? 7 : i & 1 ? 2 : -1); if (open && gone((a + b) / 2, top((a + b) / 2) - 6)) continue;
    K.slab([[a + 0.6, top(a)], [b - 0.6, top(b)], [b + lean(b) - 0.6, top(b) - h], [a + lean(a) + 0.6, top(a) - h]], TRIMB, { z: ky ? 9 : 5 + (hash(i, 1, 3) - 0.5) * 1.6, bev: 2.6, h: 4, t: (x, y) => (hash(i, 2, 9) - 0.5) * 0.7 + (y > top(x) - 4 ? 0.5 : 0) + (vnoise(x / 9, y / 7, i) - 0.5) * 0.8 }); }
  K.after.push((I) => { const x0 = MID - SPAN / 2, W1 = SPAN / N, col = (n) => num(TRIMB.R[n]); for (let x = x0; x < x0 + SPAN; x++) { if (open && gone(x, top(x) - 6)) continue; const t = top(x), k = (x + 8 - x0) / ((SPAN + 16) / N), jt = k - floor(k) < 0.05, near = min(x - x0, x0 + SPAN - 1 - x); void W1; for (let y = floor(t); y < F0; y++) { if (!under(x, y)) continue; const d = y - t; if (d < SOFFIT) I.px(x, y, d < 1.4 ? INK : jt ? num(INK) : col(d < 4 + 2 * hash(floor(k), 3, 1) ? 2 : 1)); else if (d < SOFFIT + 1) I.px(x, y, INK); else if (near < 7) I.px(x, y, near === 6 ? INK : (y - 260) % 20 === 0 ? num(INK) : col(x < MID ? 1 : near < 3 ? 3 : 2)); } } });
  for (const s of [-1, 1]) { const x = MID + s * (SPAN / 2 + 10), y = top(MID + s * (SPAN / 2 - 1)); K.slab(quad(x - 15, y - 2, 30, 9), TRIMB, { z: 9, bev: 2, h: 3 }); K.stones((a, b) => a >= x - 11 && a < x + 11 && b >= y + 7 && b < F0, [x - 11, y + 7, x + 11, F0], TRIMB, { ch: [18, 22], cl: [22, 22], z: 5, seed: 5 + s, roll: 0, gone: 0, tone: 0.7, calm: 0.2, jit: 0.4 }); }
  // the hole he looks out by: he has worn it round with one finger
  if (!open) { K.erase(hole, [HOLE[0] - 42, HOLE[1] - 34, HOLE[0] + 42, HOLE[1] + 34]); K.glow(hole, [HOLE[0] - 42, HOLE[1] - 34, HOLE[0] + 42, HOLE[1] + 34], flat, -60);
    K.field([HOLE[0] - 48, HOLE[1] - 40, HOLE[0] + 48, HOLE[1] + 40], (x, y) => !hole(x, y) && hypot((x + 0.5 - HOLE[0]) / 39, (y + 0.5 - HOLE[1]) / 31) < 1 + (vnoise(x / 6, y / 6, 4) - 0.5) * 0.12, (x, y) => -8 + 7 * clamp((hypot((x + 0.5 - HOLE[0]) / 39, (y + 0.5 - HOLE[1]) / 31) - 0.78) / 0.22), TRIMB, { t: (x, y) => (vnoise(x / 5, y / 5, 8) - 0.5) * 1.2 }); }
  else {
    const bx = [MID - 160, 96, MID + 160, F0 - 1]; K.erase(gone, bx); K.glow(gone, bx, flat, -60);
    // where the stones have come away: the thickness of the wall, broken
    K.field([MID - 160, 96, MID + 160, F0 - 1], (x, y) => gone(x, y, 1) && !gone(x, y, -9 - 6 * vnoise(x / 9, y / 11, 3)) && !under(x, y + 2), (x, y) => { let d = 0; for (const k of [-8, -5, -2]) if (!gone(x, y, k)) d++; return -34 + d * 9 + (vnoise(x / 4, y / 4, 6) - 0.5) * 4; }, TRIMB, { t: (x, y) => (vnoise(x / 5, y / 4, 2) - 0.5) * 2.4 - 0.5 + (x > MID ? 0.7 : 0) });
    K.after.push((I) => { for (let y = 98; y < F0; y++) for (let x = MID - 160; x < MID + 160; x++) if (!gone(x, y) || under(x, y + 1)) continue; else if (!gone(x - 1, y) || !gone(x + 1, y) || !gone(x, y - 1)) I.px(x, y, INK); });
  }
}
// a line drawn with one finger, in what there was to draw with: the stone keeps its own light and its joints, and takes the colour
// what fell out of it, either side of him (open: 2)
export const heap = (K, blockOn) => { for (const [x, w, h, z] of [[892, 30, 13, 24], [914, 21, 19, 14], [930, 26, 10, 30], [951, 14, 7, 34], [1082, 15, 8, 34], [1094, 28, 12, 30], [1116, 24, 20, 14], [1134, 32, 11, 26]]) blockOn(K, x, F0, w, h, { z, rough: 1 }); };
const CHALK = PHOBOS.ochre, PALE = ARMS.linen, lum = (c) => ((c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11);
export function draw(K, L, o = {}) { const R = (o.R || CHALK).map(num); K.after.push((I) => { const D = new Map(); for (const [P, w] of L) for (let i = 0; i + 1 < P.length; i++) { const [a, b] = [P[i], P[i + 1]], n = max(1, round(hypot(b[0] - a[0], b[1] - a[1]))); for (let j = 0; j <= n; j++) { const u = j / n, cx = lerp(a[0], b[0], u) + (vnoise(j / 9, i, 3) - 0.5) * 2, cy = lerp(a[1], b[1], u) + (vnoise(j / 9, i, 5) - 0.5) * 2, r = w / 2 * (0.86 + 0.3 * vnoise(j / 7, i, 8)); for (let q = -4; q <= 4; q++) for (let p = -4; p <= 4; p++) { const d = hypot(p, q) / r; if (d <= 1) { const k = round(cy + q) * I.w + round(cx + p); D.set(k, min(D.get(k) ?? 9, d)); } } } }
  for (const [k, d] of D) { const c = I.d[k]; if (!c || (o.keep && o.keep(k % I.w, floor(k / I.w)))) continue; const x = k % I.w, y = floor(k / I.w), g = vnoise(x / 3.4, y / 3.4, 12); if (d > 0.7 ? g > 0.44 : g > 0.8) continue; I.d[k] = R[clamp(round((o.b ?? 0.6) + lum(c) / (o.k ?? 26) + (g < 0.24 ? 0.5 : 0) - (d > 0.7 ? 0.6 : 0)), 0, R.length - 1)]; } }); }
export function drawings(K, open = 0) {
  const keep = open ? (x, y) => gone(x, y) : (x, y) => hole(x, y), [cx, cy] = HOLE, S = [], ring = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * 2 * PI * 1.03 + 0.6, r = 1 + 0.05 * sin(i * 1.7); ring.push([cx + cos(a) * 48 * r, cy + sin(a) * 39 * r]); } S.push([ring, 5]);
  for (let i = 0; i < 13; i++) { const a = i / 13 * 2 * PI + 0.18 + (hash(i, 4, 2) - 0.5) * 0.2, l = [30, 44, 26, 38][i % 4] + hash(i, 5, 2) * 8, x0 = cx + cos(a) * 58, y0 = cy + sin(a) * 48, x1 = cx + cos(a) * (58 + l * 1.2), y1 = max(94, cy + sin(a) * (48 + l * 0.8)); if (y1 > 238) continue; const n = [-sin(a) * 4, cos(a) * 4]; S.push([[[x0, y0], [(x0 + x1) / 2 + n[0], (y0 + y1) / 2 + n[1]], [x1, y1]], 4.6]); }
  draw(K, S, { keep, k: 21, b: 1 });
  // the little man, and the goose, and the days
  const M = (x, y, s, P, w = 2.2) => P.map((L) => [L.map(([a, b]) => [x + a * s, y + b * s]), w]);
  draw(K, [...M(838, 204, 1, [[[0, -30], [0, -14]], [[0, -14], [-8, 0], [-13, -1]], [[0, -14], [9, -3], [14, -5]], [[-9, -20], [0, -26], [10, -20]], [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [cos(i / 8 * 2 * PI) * 5, -36 + sin(i / 8 * 2 * PI) * 5])]), ...M(1204, 200, 1, [[[20, -4], [6, 0], [-8, -4], [-10, -14], [0, -18], [14, -16], [20, -4]], [[-8, -14], [-12, -28], [-10, -38]], [[-10, -38], [-16, -42], [-22, -38], [-12, -36]], [[4, 0], [4, 7]], [[-2, -1], [-2, 6]]])], { R: PALE, keep, k: 30, b: 0.2 });
  const T = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 16 - r * 4; i++) { const x = 1150 + i * 5.2 + floor(i / 5) * 5, y = 100 + r * 14, d = hash(i, r, 6); if (r * 16 + i < 46) T.push([[[x, y + d * 2], [x + (d - 0.5) * 2, y + 9 + d * 2]], 1.6]); } draw(K, T, { R: PALE, keep, k: 30, b: 0.1 });
}

// ---------------------------------------------------------------- the shoes
const Q5 = [0.16, 0.34, 0.54, 0.76, 0.93], CR = [0.14, 0.3, 0.46, 0.64, 0.84];
export function shoe(kind, d = 1) {
  const Pic = stage(40, 34, 18, 28), fr = frameOf([0, 0, 0], 26 * d, 0), at = fr.at, G = [], add = (solids, mat, o = {}) => G.push({ name: 's' + G.length, solids, mat, eps: 0.35, ao: 0.4, cast: 0.15, ...o }), c = (R, dv = 0) => (q, n, v) => ({ R, v: v + dv, cuts: R.length > 5 ? Q5 : CR }), H = PHOBOS.leather;
  if (kind === 'boot') { add([cone(at(-3, 5), at(-3.4, 14), 4, 4.6, 1), ell(at(3, 3), [7, 3.4, 4], fr, 2)], c(H, 0.04)); add([box(at(1, 0.6), [8.6, 0.8, 4], fr, 0.3, 0)], c(PHOBOS.black, -0.1)); }
  if (kind === 'lady') { add([cone(at(-2.4, 4.4), at(-2.6, 6.6), 3.6, 3.8, 1), ell(at(4, 2.4), [5.6, 2.2, 2.8], fr, 1)], c(ARMS.crimson, 0.1)); add([box(at(-4.4, 1), [1.2, 1.8, 1.4], fr, 0.3, 0)], c(ARMS.crimson, -0.2)); }
  if (kind === 'clog') add([ell(at(0, 3), [8, 3.6, 4], fr, 0), cone(at(5, 4), at(9, 7), 2.4, 1, 2)], (q, n, v) => { const p = fr.inv(q); return { R: E.wood, v: hypot((p[0] + 3) / 4.4, p[2] / 2.6) < 1 && p[1] > 4 ? 0.02 : v + 0.14, cuts: CR }; });
  if (kind === 'iron') add([cone(at(-3, 4), at(-3.4, 12), 3.8, 4.4, 1), ell(at(1, 3), [4.4, 3.4, 3.8], fr, 1.6), cone(at(4, 2.6), at(11, 1.4), 3, 0.8, 1)], (q, n, v) => { const p = fr.inv(q); return { R: ENV.iron, v: v + (((p[0] + 20) % 3.2) < 0.8 ? -0.24 : 0.12), cuts: CR }; });
  if (kind === 'baby') add([cone(at(-1.4, 2.6), at(-1.6, 5), 2.2, 2.4, 1), ell(at(1.6, 1.8), [3.2, 1.8, 2], fr, 1)], c(ARMS.linen, 0));
  if (kind === 'slip') add([ell(at(1, 2), [7.4, 2.2, 3.2], fr, 0), cone(at(6, 3), at(8.6, 7), 1.6, 0.8, 1), ell(at(8.6, 7.6), [1.4, 1.4, 1.4], fr, 0)], c(BOSSES_2.nightcoat, 0.14));
  if (kind === 'spur') { add([cone(at(-3, 5), at(-3.6, 17), 3.8, 5, 1), ell(at(3, 2.8), [6.6, 3, 3.6], fr, 2)], c(PHOBOS.black, 0.12)); add([cone(at(-6, 3.4), at(-9.4, 4), 0.8, 0.8, 0)], c(PHOBOS.ochre, 0.2)); }
  const L = new Img(40, 34), Q = new Pic().cast(G).shade().tidy(1).seams(1.5); Q.bake(L); L.outline(num(INK)); return L;
}
export function ledge(K, x0, x1, y, L, open = 0) {
  K.slab(quad(x0, y, x1 - x0, 6), TRIMB, { z: 14, bev: 1.8, h: 3, t: (x) => (((round(x - x0) % 46) + 46) % 46 < 1 ? -1.4 : 0) }); K.slab(quad(x0 + 2, y + 6, x1 - x0 - 4, 3), TRIMD, { z: 9, bev: 1, t: -0.8 }); for (let x = x0 + 12; x < x1 - 8; x += 44) K.slab([[x, y + 9], [x + 11, y + 9], [x + 8, y + 17], [x + 1, y + 17]], TRIMB, { z: 9, bev: 1.6, h: 2.6 });
  void open; K.after.push((I) => { for (const [k, x, d] of L) { const P = shoe(k, d); for (let j = 0; j < 34; j++) for (let i = 0; i < 40; i++) { const c = P.d[j * 40 + i]; if (c && j <= 28) I.px(x - 18 + (d > 0 ? i : i), y - 28 + j, c); } } });
}
void V; void KST; void box; void sqrt;
