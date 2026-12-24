// What goes with the Last Archivist and is not himself: the leaves (flying, at sixteen headings; standing up on end, at four turns), a ledger off his back
// going end over end, the burning script of the erasure, the blots his nib leaves, the ring that goes out from a noise, the glare of the spectacles and the
// dust that comes out of an old book. Every angle is modelled or painted again; nothing here is a turned or scaled picture. Skipped by tools/bake_packs.mjs.
import { C, hash, Img } from '../px.mjs';
import { Frame } from '../rig.mjs';
import { V, cone, box, ell, stage } from './_solid.mjs';
import { rim, settle } from './_figure.mjs';
import { STEP, KEEP, VEL, INK, RED, GOLD, LENS, LEA } from './_archivist.mjs';
const { sin, cos, abs, PI, max, min, floor, hypot, round, sqrt } = Math, TAU = 2 * PI, num = (c) => (typeof c === 'number' ? c : C(c));
const CV = [0.1, 0.22, 0.36, 0.52, 0.7, 0.9], CR = [0.14, 0.3, 0.5, 0.72, 0.92], CG = [0.12, 0.28, 0.46, 0.66, 0.88], CL = [0.12, 0.28, 0.46, 0.66, 0.86];
function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(1).seams(o.seam ?? 1.2), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); F.finish(); settle(L, KEEP); return F; }
const put = (pk, name, F, row) => pk.put(name, F.img, F.ox, F.oy, row), into = (G) => (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });
const lines = (y, x, sd, half) => { const j = floor(y / 3); return y - j * 3 > 1 && y - j * 3 < 2.05 && x > -half && x < half - 5 * hash(j + 40, sd); };

// a leaf, a hand and a half long, bent over its own length as it goes. F the way it flies, N the side of it that is seen
function leaf(F, N, sd, bend, w = 5.4, l = 9) {
  const X = V.unit(V.cross(F, N)), G = [], add = into(G), B = [-1, 0, 1].map((i) => { const a = i * bend, D = V.unit(V.add(V.mul(F, cos(a)), N, -sin(a))), M = V.unit(V.cross(X, D)), c = V.add(V.mul(F, i * l * 0.66), N, -abs(i) * bend * l * 0.3), q = box(c, [l * 0.36, w, 0.7], { F: D, U: X, N: M[2] * N[2] < 0 ? V.mul(M, -1) : M }, 0.4, 0.8); q.c0 = c; return q; });
  add('leaf', B, (q, n, v) => { const y = V.dot(q, F), x = V.dot(q, X), fr = V.dot(n, N) > 0.3; if (fr && y > -l + 2.4 && y < l - 3 && lines(x + 60, y, sd, l - 2.6)) return { R: INK, v: 0, i: 3, fix: 1 }; return { R: VEL, v: (fr ? v * 0.8 + 0.3 : v * 0.7 + 0.08) + (y > l - 2 ? 0.2 : 0), cuts: CV }; }, { eps: 0.4 }); return G;
}
function leaves(pk) {
  for (let k = 0; k < 16; k++) { const a = (k / 16) * TAU, F = [cos(a), sin(a), 0.1], S = [-sin(a), cos(a), 0], u = S[1] < 0 ? S : V.mul(S, -1); put(pk, 'page_' + k, cast(28, 28, 14, 14, leaf(V.unit(F), V.unit(V.add(V.mul([0, 0, 1], 0.86), u, 0.5)), k, k & 1 ? 0.32 : 0.2)), 'page'); }
  for (let k = 0; k < 4; k++) { const a = [-0.9, -0.35, 0.35, 0.9][k]; put(pk, 'sheet_' + k, cast(26, 32, 13, 16, leaf([0, -1, 0], V.unit([sin(a), 0, cos(a)]), k + 20, 0.16 + 0.05 * k, 7, 11)), 'sheet'); }
}
// one of the ledgers off his back, end over end
function book(k) {
  const a = (k / 8) * TAU, F = V.unit([cos(a), sin(a), 0.16]), N = V.unit(V.add([0.1, -0.42, 0.9], F, -V.dot([0.1, -0.42, 0.9], F))), U = V.unit(V.cross(N, F)), G = [], add = into(G), fr = { F, U, N };
  add('b', [box([0, 0, 0], [11, 8, 3.8], fr, 0.8)], (q, n, v) => { const x = V.dot(q, F), y = V.dot(q, U), z = V.dot(q, N); if (abs(V.dot(n, N)) < 0.5 && x > -9.6 && abs(z) < 2.6) return { R: VEL, v: v * 0.86 + 0.18, cuts: CV, d: (z + 40) % 2 < 0.9 ? -1 : 0 }; if (min(11 - abs(x), 8 - abs(y)) < 5 && 19 - abs(x) - abs(y) < 5) return { R: GOLD, v: v * 0.84 + 0.05, cuts: CG }; if (abs(x + 3) < 1.6 || abs(x - 4) < 1.6) return { R: LEA, v, cuts: CL }; return { R: RED, v: v * 0.92 + 0.04, cuts: CR }; }, { eps: 0.4 }); return cast(34, 34, 17, 17, G);
}
// ---------------------------------------------------------------- the script, the ink and the light: painted flat
const RUNES = [['.X..X.', 'XXXXXX', '.X..X.', '.X..X.', 'XX..XX'], ['XXXX..', 'X..X..', 'XXXXXX', '...X.X', '..XXX.'], ['X....X', '.X..X.', '..XX..', '.X..X.', 'XXXXXX'], ['.XXX..', 'X...X.', 'X.X.XX', 'X...X.', '.XXX..']];
function rune(i, k) { const img = new Img(22, 20), R = k === 0 ? [INK[3], INK[4]] : k === 1 ? [LENS[2], LENS[3]] : [LENS[4], LENS[4]]; RUNES[i].forEach((r, j) => { for (let x = 0; x < 6; x++) if (r[x] === 'X') img.rect(5 + x * 2, 5 + j * 2, 2, 2, num(j === 0 ? R[1] : R[0])); });
  if (k === 0) { img.outline(num(VEL[4])); img.outline(num(INK[0])); } else if (k === 1) { img.outline(num(LENS[1])); img.outline(num(LENS[0])); } else { img.outline(num(LENS[3])); img.outline(num(LENS[2])); img.outline(num(LENS[0])); } return img; }
function blot(k) { const img = new Img(40, 6), w = [14, 18, 12][k]; for (let x = -w; x <= w; x++) { const h = max(1, round(2.4 * sqrt(1 - (x / (w + 1)) ** 2))); for (let y = 0; y < h; y++) img.px(20 + x, 5 - y, num(y === h - 1 ? INK[2] : INK[1])); } img.rect(20 - w + 3, 3, 3, 1, num(INK[4])); return img; }
function flare(k) { const n = k ? 9 : 6, img = new Img(n * 2 + 1, n * 2 + 1); for (let i = -n; i <= n; i++) { const c = num(abs(i) < n * 0.4 ? LENS[4] : abs(i) < n * 0.75 ? LENS[3] : LENS[2]); img.px(n + i, n, c); img.px(n, n + i, c); } img.rect(n - 1, n - 1, 3, 3, num(LENS[4])); if (k) for (const [dx, dy] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) img.px(n + dx, n + dy, num(LENS[3])); return img; }
function hark(k) { const r = [5, 9, 13][k], img = new Img(32, 32); for (let a = 0; a < 96; a++) { const an = (a / 96) * TAU; if (k && a % 24 > 17 - k * 3) continue; const x = round(16 + cos(an) * r), y = round(16 + sin(an) * r * 0.8); img.rect(x, y, 2, 2, num(k === 2 ? LENS[1] : LENS[3])); } if (!k) img.rect(15, 15, 3, 3, num(LENS[4])); return img; }
// dust out of the Ledger as it snaps: a ball of it, blowing out ahead and up, and going to pieces
function puff(k) {
  const img = new Img(76, 60), T = [VEL[3], VEL[4], VEL[5], VEL[6] || VEL[5]].map(num), n = 9, u = k / 4, B = []; for (let i = 0; i < n; i++) { const a = -0.9 + (i / (n - 1)) * 1.9 - 0.25, d = (8 + 26 * hash(i, 5)) * (0.35 + u * 0.95), r = (k === 0 ? 5 : 4 + 6.4 * sin(PI * min(0.86, 0.24 + u * 0.8))) * (0.7 + 0.5 * hash(i, 9)) * (k === 4 ? 0.62 : 1); B.push([14 + cos(a) * d, 34 + sin(a) * d * 0.8 - u * 9, r]); }
  for (let y = 0; y < 60; y++) for (let x = 0; x < 76; x++) { let b = -1, z = -1e9; for (let i = 0; i < n; i++) { const q = B[i], e = hypot(x - q[0], (y - q[1]) * 1.1) / q[2]; if (e < 1 && q[2] * sqrt(1 - e * e) + i * 0.1 > z) { z = q[2] * sqrt(1 - e * e) + i * 0.1; b = i; } } if (b < 0) continue; const q = B[b], l = (-(x - q[0]) * 0.35 - (y - q[1]) * 0.8) / q[2]; img.px(x, y, T[l > 0.45 ? 3 : l > 0 ? 2 : l > -0.5 ? 1 : 0]); }
  if (k > 2) for (let y = 0; y < 60; y++) for (let x = 0; x < 76; x++) if (((x >> 2) * 3 + (y >> 2) * 5 + k) % (k === 3 ? 7 : 3) === 0) img.px(x, y, 0), (img.d[y * 76 + x] = 0); return img;
}
export function kit(pk) {
  leaves(pk); for (let k = 0; k < 8; k++) put(pk, 'book_' + k, book(k), 'book'); const flat = (n, img, ox = img.w >> 1, oy = img.h >> 1, row = n) => pk.put(n, img, ox, oy, row);
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) flat(`rune_${i}_${k}`, rune(i, k), 11, 10, 'rune'); for (let k = 0; k < 3; k++) flat('blot_' + k, blot(k), 20, 5, 'blot'); for (let k = 0; k < 2; k++) flat('flare_' + k, flare(k), undefined, undefined, 'flare'); for (let k = 0; k < 3; k++) flat('hark_' + k, hark(k), 16, 16, 'hark'); for (let k = 0; k < 5; k++) flat('puff_' + k, puff(k), 12, 34, 'puff');
}
void cone; void ell;
