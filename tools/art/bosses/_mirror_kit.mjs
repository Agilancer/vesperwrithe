// What stands and flies in the Reflection's fight (src/bosses/mirrors.js) that is not himself: the four tall glasses on their feet, whole, lit, cracked and broken;
// the arm he puts through one of them, and the hand laid to the other side of the glass before it comes; the ring that runs out where a glass is gone through;
// and the pieces he and they fall to, each painted at sixteen angles. Skipped by tools/bake_packs.mjs.
import { Img, clamp, C } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import { Town, quad, disc, arch, hash } from '../mason.mjs';
import { mirror, SLV, SLVD } from '../castle/mirrorwork.mjs';
import { ENV } from '../palette.mjs';
import { Vol } from '../straker/raster.mjs';
import { GL, SC, EYE } from './_reflection.mjs';
import { lone, W, H, OX, OY } from './_longman.mjs';
const { sin, cos, PI, abs, floor, round, hypot, min, max } = Math, TAU = PI * 2, INK = GL[0], N = (c) => (typeof c === 'number' ? c : C(c)), LT = [0.5, -0.66, 0.56], lum = (q) => q.nx * LT[0] + q.ny * LT[1] + q.nz * LT[2];

// ---------------------------------------------------------------- a glass on its feet: MW x MH, its foot in the middle of the bottom row; what is seen in it is GLASS, from there
const MW = 74, MH = 128, GW = 38, GH = 100, SILL = 13; export const GLASS = { x: -GW / 2 + 1, y: -SILL - GH + 2, w: GW - 2, h: GH - 3 };
function standing(st) {   // 0 whole, 1 lit, 2 cracked, 3 cracked and lit, 4 broken
  const P = { W: MW, H: MH, FLY: MH, back: new Img(MW, MH), lamps: [{ x: 60, y: 26, z: 40, r: 150, k: 0.8, key: 1 }], lights: [], moon: 0.55 }, K = new Town(P, 0, 0, MW, MH), c = MW / 2, f = MH - SILL, lit = st & 1, mt = { ...SLV, b: SLV.b - 0.35 }, lt = { ...SLVD, b: SLVD.b - 0.2 }, wd = (z, o = {}) => ({ z, wob: 0, rough: 0, ...o });
  for (const s of [-1, 1]) { const X = c + s * (GW / 2 + 9); K.timber(X, MH - 9, X, 42, 3.4, mt, wd(4)); K.slab(disc(X, 41, 3.4), lt, { box: [X - 5, 36, X + 5, 46], z: 8, bev: 2 }); K.slab(disc(X, 74, 3), lt, { box: [X - 4, 70, X + 4, 78], z: 9, bev: 1.6 }); K.timber(X - s * 6, 74, X, 74, 2.6, lt, wd(6));
    K.timber(X, MH - 10, X - 9, MH - 2, 3.4, mt, wd(7, { bow: -2 })); K.timber(X, MH - 10, X + 7, MH - 2, 3.4, mt, wd(8, { bow: 2 })); }
  K.timber(c - GW / 2 - 9, MH - 8, c + GW / 2 + 9, MH - 8, 2.8, mt, wd(3));
  mirror({ K }, c, f, GW, GH, { K, sh: 'a', p: 0.7, z: 10, fw: 4, mt, lt, crest: 'shell', kind: 'dead', fox: 0.35, see: st === 4 ? [] : [['win', 0.02, 0.24]], seed: 5, dim: lit ? -1.7 : 0.5, hz: 0.86, crack: st === 2 || st === 3 ? [0.52, 0.4, 7] : undefined });
  K.put('back', { moon: 0.55 }); const I = P.back, G = arch(c, f, GW, GH, 0.7);
  if (st === 4) { const cx = c + 1, cy = f - GH * 0.5; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (G(x, y)) { const a = Math.atan2(y - cy, x - cx), k = ((a / TAU) * 13 + 20) % 1, j = floor((a / TAU) * 13 + 20), dx = min(x - (c - GW / 2), c + GW / 2 - x), top = (() => { let n = 0; while (n < 30 && G(x, y - n)) n++; return n; })(), dy = min(f - y, top), e = min(dx, dy), t = 3 + 11 * hash(j, 3) * (1 - abs(k - 0.5) * 2); I.px(x, y, e < t ? (t - e < 1.4 ? GL[5] : GL[2 + (hash(j, 8) > 0.5 ? 1 : 0)]) : (x + floor(y / 9)) % 9 === 0 ? N(ENV.oak ? ENV.oak[1] : GL[0]) : INK); } }
  if (lit) for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) if (G(x, y) && (!G(x - 1, y) || !G(x + 1, y) || !G(x, y - 1))) I.px(x, y, GL[6]);
  I.outline(OUTLINE); return I;
}
// ---------------------------------------------------------------- a ring running out over a glass where something goes through it
// (water would run out in rings; glass gives in pieces of rings, no two alike, brightest toward the light)
function ripple(k) { const I = new Img(48, 48), c = 24, T = [[[6, 1.1, 0.4, 6], [3, 0.9, 2.6, 4]], [[10, 1.1, 0.9, 6], [6, 0.9, 3.1, 4]], [[14, 1.1, 1.3, 6], [9, 0.9, 3.4, 4], [5, 0.8, 5.2, 3]], [[18, 1, 1.6, 5], [13, 0.8, 3.9, 4], [8, 0.8, 5.4, 3]], [[21, 0.8, 1.9, 4], [16, 0.8, 4.2, 3]], [[22, 0.8, 2.2, 3], [18, 0.7, 4.6, 3]]][k];
  for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) { const X = (x - c) * 1.45, Y = y - c, a = Math.atan2(Y, X), d = hypot(X, Y); for (const [r0, w, ph, tone] of T) { const r = r0 * (1 + 0.09 * sin(a * 3 + ph) + 0.06 * sin(a * 5 - ph * 2)), on = sin(a * 2 + ph) + 0.55 * sin(a * 3 - ph) - (0.05 + k * 0.1); if (on > 0 && abs(d - r) < w * min(1.15, 0.55 + on)) { I.px(x, y, GL[a < 0 && a > -2.2 ? tone : max(2, tone - 1)]); break; } } } return I; }
// ---------------------------------------------------------------- his arm come through: hi, at a standing man's chest; lo, along the boards. Tips out 24, 74, 118; shut; then cut, and hanging
// (hi he comes straight out; lo over the sill and down to the boards). Where he comes through, the glass stands in a ring round him: `pool`
const ARMS = {
  hi: [[[-96, -50], [-44, -50], [4, -50], 0.1, 0.9], [[-44, -50], [8, -52], [56, -50], 0.05, 1], [[-2, -50], [50, -50], [98, -50], 0.02, 1], [[-8, -50], [44, -53], [92, -50], 0.92, 0.2], [[-16, -50], [35, -56], [79, -41], 0.35, 0.5]],
  lo: [[[-92, -58], [-41, -42], [4, -24], 0.1, 0.9], [[-40, -42], [8, -23], [56, -12], 0.05, 1], [[1, -32], [51, -14], [98, -11], 0.02, 1], [[-5, -32], [44, -14], [92, -11], 0.92, 0.2], [[-13, -33], [36, -14], [84, -10], 0.35, 0.5]] };
const arms = (y, lo) => ARMS[lo ? 'lo' : 'hi'].map(([sh, el, hand, c, sp]) => { const im = lone({ sh, el, hand, c, sp, flip: 1, cut: -9 }), cy = -y, rx = 9, ry = lo ? 12 : 14, O = (x, w) => OX + x + (OY + w) * W, in_ = (x, w) => (x / rx) ** 2 + ((w - cy) / ry) ** 2;
  for (let w = -80; w < 0; w++) for (let x = -12; x < 12; x++) if (im.d[O(x, w)] && x < -3 + 4.5 * Math.sqrt(max(0, 1 - ((w - cy) / ry) ** 2)) * -1) im.d[O(x, w)] = 0;   // (the glass closes round him in a curve)
  for (let w = cy - ry - 1; w <= cy + ry + 1; w++) for (let x = -rx - 1; x <= rx + 1; x++) { const a = Math.atan2((w - cy) / ry, x / rx), q = in_(x, w) / (1 + 0.16 * sin(a * 3 + 1.2 + (lo ? 1 : 0)) + 0.1 * sin(a * 5 + 0.5)); if (q > 1.1 || im.d[O(x, w)]) continue; const on = sin(a * 2 + 2.4) + 0.6 * sin(a * 5 + 1); im.d[O(x, w)] = q > 0.78 ? (on > 0.1 ? GL[a < -0.4 && a > -2.4 ? 6 : 4] : on > -0.7 ? GL[2] : 0) : q > 0.5 ? GL[1] : GL[0]; }   // (what is left of the glass round him: pieces of an edge, and the dark he comes out of)
  return im; });
// the hand laid to the glass from the far side, before the arm comes: hi, the fingers up; lo, let down from above, the fingers along the sill
const VO = []; function palm(lo) {
  const V = (VO[lo] ||= new Vol(48, lo ? 128 : 64, 24, lo ? 96 : 32)).clear(), s = lo ? 1 : -1, sk = (b) => (q) => GL[clamp(floor(3.5 + b + lum(q) * 2.4), 2, 6)], P = (a, b, z = 0) => [b, s * a, z], far = lo ? -94 : -30;
  const sleeve = (q) => { const w = q.y * -s * 0.09 + q.s * 1.7, f = w - floor(w), n = floor(w); return f < 0.09 ? GL[4] : GL[clamp(floor(1.3 + (n & 1) * 0.7 + lum(q) * 1.5), 1, 3)]; };   // (coat glass, seams and all)
  V.tube([P(far, 2, -6), P(-14, 1, -3), P(-6, 0)], [6, 4.8, 4], sleeve, 1); V.tube([P(-9, 0), P(-6, 0)], [5.6, 5.4], () => GL[5], 2, { flat0: true, flat1: true });
  V.tube([P(-4, 0, 1), P(1, 0, 2), P(5, 0, 2)], [4.4, 6, 5.4], sk(0), 3); [[-4.6, -0.42, 11], [-1.7, -0.14, 13.6], [1.6, 0.12, 13], [4.6, 0.4, 10.4]].forEach(([b, a, L], i) => V.tube([P(5, b, 2), P(5 + cos(a) * L * 0.55, b + sin(a) * L * 0.55, 2.6), P(5 + cos(a) * L, b + sin(a) * L, 2.4)], [1.9, 1.7, 1.3], sk(i & 1 ? 0.6 : 0.2), 4 + i)); V.tube([P(-1, 4.6, 2), P(3, 9, 2.6), P(8, 11.4, 2.4)], [2.2, 1.9, 1.3], sk(0.5), 9);
  const I = V.resolve().img; I.outline(OUTLINE); return I;
}
// ---------------------------------------------------------------- pieces: a splinter of L px, two faces ground on it, at the angle a
function piece(a, L, w, cut) {
  const Z = 2 * round(L / 2) + 9, I = new Img(Z, Z), c = (Z - 1) / 2, u = [cos(a), sin(a)], n = [-u[1], u[0]], poly = cut.map(([p, q]) => [p * L / 2, q * w / 2]), into = (x, y) => { let k = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [x1, y1] = poly[i], [x2, y2] = poly[j]; if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) k = !k; } return k; }, up = n[1] < 0 ? 1 : -1;
  for (let y = 0; y < Z; y++) for (let x = 0; x < Z; x++) { const X = x - c, Y = y - c, f = X * u[0] + Y * u[1], r = X * n[0] + Y * n[1]; if (!into(f, r)) continue; const k = r * up - f * 0.12, m = ((f + 40 + r * 0.6) % 9);
    I.px(x, y, GL[k > w * 0.16 ? (m < 2.4 ? 6 : 5) : k > -w * 0.1 ? 4 : 3]); }
  I.outline(OUTLINE); return [I, c];
}
const SPLIT = [[-1, -0.1], [-0.5, 0.9], [0.1, 1], [1, 0.1], [0.3, -0.8], [-0.7, -0.7]];
// the larger pieces: eight, none like another, and three of them still have something of him in them. [length, width, its outline, which way it is ground, what is in it]
export const SLABS = [
  [27, 18, [[-1, -0.3], [-0.45, 0.9], [0.4, 1], [1, 0.2], [0.5, -0.9], [-0.3, -1]], 0.9], [26, 6, [[-1, 0.1], [0.2, 1], [1, 0.2], [-0.1, -1]], 0.1], [16, 15, [[-1, -0.9], [-0.1, 1], [1, -0.6]], 2.2], [23, 11, [[-1, -1], [-0.7, 0.8], [1, 0.4]], 0.4],
  [12, 9, [[-1, -0.5], [-0.3, 1], [1, 0.6], [0.6, -1]], 1.6], [19, 14, [[-1, 0], [-0.4, 0.95], [0.7, 0.8], [1, -0.4], [0, -1]], 1.2, 'eye'], [21, 13, [[-1, -0.6], [-0.8, 0.9], [0.8, 1], [1, -0.7], [0.1, -1]], 0.3, 'cuff'], [20, 12, [[-1, 0.3], [-0.2, 1], [1, 0.5], [0.5, -0.9], [-0.7, -0.8]], 2.6, 'scarf']];
function slab(s, a) {
  const [L, w, cut, g, has] = SLABS[s], Z = 2 * round(L / 2) + 9, I = new Img(Z, Z), c = (Z - 1) / 2, u = [cos(a), sin(a)], n = [-u[1], u[0]], poly = cut.map(([p, q]) => [p * L / 2, q * w / 2]), M = poly.length;
  const near = (f, r) => { let into = false, bd = 99, bn = null; for (let i = 0, j = M - 1; i < M; j = i++) { const [x1, y1] = poly[i], [x2, y2] = poly[j]; if (y1 > r !== y2 > r && f < ((x2 - x1) * (r - y1)) / (y2 - y1) + x1) into = !into; const ex = x2 - x1, ey = y2 - y1, l = hypot(ex, ey), d = abs((f - x1) * ey - (r - y1) * ex) / l; if (d < bd) { bd = d; bn = [ey / l, -ex / l]; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; if (bn[0] * mx + bn[1] * my < 0) bn = [-bn[0], -bn[1]]; } } return into ? [bd, bn] : null; };
  const face = 3 + ((s * 5 + round(a * 3)) % 3 === 0 ? 1 : 0), wide = w < 8 ? 1.2 : 2.3, gx = cos(g), gy = sin(g);
  for (let y = 0; y < Z; y++) for (let x = 0; x < Z; x++) { const X = x - c, Y = y - c, f = X * u[0] + Y * u[1], r = X * n[0] + Y * n[1], q = near(f, r); if (!q) continue; const bx = q[1][0] * u[0] + q[1][1] * n[0], by = q[1][0] * u[1] + q[1][1] * n[1], lit = bx * 0.6 - by * 0.8; let t = q[0] < wide ? (lit > 0.35 ? 6 : lit > -0.3 ? 4 : 1) : face + (f * gx + r * gy > w * 0.12 ? -1 : 0);
    let col = GL[t]; if (has && q[0] >= wide * 0.6) { if (has === 'eye') { if (r < -0.6 && r > -3 && f > -5 && f < 6) col = GL[0]; else if (r >= -0.6 && r < 1.6 && f > -2.4 && f < 4) col = f > 1 ? EYE[1] : EYE[2]; else col = GL[r < -3 ? 5 : 4]; } else if (has === 'cuff') { if (f > -1.4 && f < 0.8) col = GL[6]; else if (f >= 0.8 && f < 1.9) col = GL[0]; else if (f >= 1.9 && abs(r) < 1.4 && (f * 0.36) % 1 < 0.5) col = GL[6]; else if (f < -1.4) col = GL[2]; } else if (r + f * 0.5 > -2.4 && r + f * 0.5 < 3.2) col = SC[r + f * 0.5 < -0.6 ? 4 : r + f * 0.5 < 1.8 ? 3 : 1]; }
    I.px(x, y, col); }
  I.outline(OUTLINE); return [I, c];
}
function strewn(k) { const I = new Img(58, 14); for (let i = 0; i < 15; i++) { const x = 7 + ((i * 0.618 + k * 0.3) % 1) * 42, h = 3 + floor(hash(i, k, 2) * 8 * (1 - abs(x - 28) / 34)), w = 4 + floor(hash(i, k, 3) * 6), d = hash(i, k, 4) > 0.5 ? 1 : -1; for (let y = 0; y < h; y++) for (let q = 0; q < w * (1 - y / h); q++) I.px(round(x + d * (q + y * 0.6)), 12 - y, GL[q === 0 ? 6 : y < 1 ? 2 : i % 3 ? 3 : 5]); } I.outline(OUTLINE); return I; }

export function kit(pk) {
  for (let i = 0; i < 5; i++) pk.put('mirror_' + i, standing(i), MW / 2, MH, 'mirror');
  for (let i = 0; i < 6; i++) pk.put('ripple_' + i, ripple(i), 24, 24, 'ripple');
  for (const [n, y, lo] of [['armHi', 50, 0], ['armLo', 27, 1]]) arms(y, lo).forEach((im, i) => pk.put(n + '_' + i, crop(im), ...at0, n));
  pk.put('palmHi', palm(0), 24, 32, 'palm'); pk.put('palmLo', palm(1), 24, 96, 'palm');
  for (let i = 0; i < 16; i++) { const [a, c] = piece((i * PI) / 8, 15, 6, SPLIT); pk.put('shard_' + i, a, c, c, 'shard'); for (let k = 0; k < SLABS.length; k++) { const [b, d] = slab(k, (i * PI) / 8); pk.put('slab_' + k + '_' + i, b, d, d, 'slab'); } }
  pk.put('strewn_0', strewn(0), 29, 13, 'strewn'); pk.put('strewn_1', strewn(1), 29, 13, 'strewn');
}
let at0 = [0, 0]; function crop(im) { let x0 = W, x1 = 0, y0 = H, y1 = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (im.d[y * W + x]) { x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y); } const o = new Img(x1 - x0 + 1, y1 - y0 + 1); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) o.d[(y - y0) * o.w + x - x0] = im.d[y * W + x]; at0 = [OX - x0, OY - y0]; return o; }
