// What the wards do in the air of the Mages' Rise, from the lists its painter bakes beside the picture (tools/art/phobos/mages.mjs;
// src/cityair.js draws them with the city's other air, and its header's rules hold here: read off the clock, behind everyone,
// nothing when the system asks for less motion; with everything in a room, under 200 rectangles a frame):
//   wells   [x, y, w, top]     a ward-well: its light standing in the air over it, w across, from y up to top, and motes going up it
//   orrery  [x, y, R, tilt]    the worlds going round on the great orrery's rings
//   held    [x, y, w]          under a stone the wards hold up: the light it lies on, and what falls upward into it
//   arcs    [x0, y0, x1, y1]   a spark that jumps from one held stone to the next, now and then
//   motes   [x0, x1, y0, y1, n]  loose light, adrift
//   glints  [x, y]             a crystal's point, catching
import { G } from './state.js';
import { box, halo } from './woodair.js';

const { sin, cos, max, min, floor, round, abs } = Math, frac = (v) => v - floor(v), hash = (a, b) => frac(sin(a * 127.1 + b * 311.7) * 43758.5453);
const W = ['#1e3c6a', '#2e6c94', '#5296b4', '#8cc4d2', '#cceeee'], V = ['#2b236d', '#4b3ca2', '#755fcb', '#a896e2', '#dbdef6'], DUST = ['#5a3d32', '#7d5a3e', '#a47a48', '#c99f5e'];
const seen = (x, y, m = 24) => x > -m && y > -m && x < G.ww + m && y < G.wh + m;
// a mote: a plus of light, going out by steps
const mote = (g, R, x, y, h) => { if (h > 3) { box(g, R[3], x - 1, y, 3, 1); box(g, R[4], x, y - 1, 1, 3); } else if (h > 1) box(g, R[h], x, y - 1, 1, 3); else box(g, R[h], x, y, 1, 2); };

function well(g, [x, y, w, top], n, t, cx, cy) {
  const X = x - cx, y0 = max(-4, top - cy), y1 = min(G.wh + 4, y - cy), breath = sin(t * 0.021 + n) * 0.5 + 0.5; if (X < -w || X > G.ww + w || y1 <= y0) return;
  for (const [k, c, a] of [[1, W[1], 0.13], [0.62, W[2], 0.12], [0.26, W[3], 0.13]]) { const q = max(2, round((w * k + breath * 2 * k) / 2)); g.globalAlpha = a + breath * 0.03; box(g, c, X - q, y0, q * 2, y1 - y0); } g.globalAlpha = 1;
  // threads of it, long and thin, faster than the motes
  for (let i = 0; i < 5; i++) { const L = y - top + 60, l = 26 + hash(i, n + 9) * 34, yy = y - frac(hash(i, n + 7) + (t * (2.1 + hash(i, 4) * 1.4)) / L) * L - cy, a = max(y0, yy - l), b = min(y1, yy); if (b <= a) continue; g.globalAlpha = 0.34; box(g, W[3], round(X + (hash(i, n + 5) - 0.5) * w * 0.8), round(a), 1 + (i & 1), round(b - a)); } g.globalAlpha = 1;
  // light that goes up it: quick in the middle, slow at its edges
  for (let i = 0, N = min(16, 5 + floor((y - top) / 46)); i < N; i++) { const L = y - top, u = hash(i, n + 3) - 0.5, v = 1.5 - abs(u) * 1.7, p = frac(hash(i, n) + (t * v) / L), yy = round(y - p * L - cy); if (yy < -4 || yy > G.wh + 4) continue; mote(g, W, round(X + u * w * 0.86 + sin(t * 0.05 + i * 2) * 1.4), yy, p > 0.94 ? 1 : p < 0.05 ? 2 : i % 3 ? 3 : 4); }
}
const WORLDS = [[1, 0.0021, 5, ['#1e2e88', '#2c4cb6', '#94b8f2'], 0.4], [0.79, 0.0034, 4, ['#6b4421', '#b58d3e', '#dcbf6c'], 2.6], [0.58, 0.0056, 3, ['#4b3ca2', '#a896e2', '#dbdef6'], 4.4], [0.38, 0.0093, 3, ['#2a3e62', '#7896b4', '#e6f4f4'], 1.2]];
function orrery(g, [x, y, R, tilt], t, cx, cy) {
  if (!seen(x - cx, y - cy, R + 10)) return; const c = cos(tilt), s = sin(tilt);
  for (const [k, w, r, P, a0] of WORLDS) { const a = a0 + t * w, ex = cos(a) * R * k, ey = sin(a) * R * k * 0.3, X = round(x + ex * c - ey * s - cx), Y = round(y + ex * s + ey * c - cy); if (sin(a) < 0 && abs(X + cx - x) < 19 + r && abs(Y + cy - y) < 18) continue;   // (gone behind the sun)
    for (let j = -r; j < r; j++) { const q = round(Math.sqrt(r * r - (j + 0.5) ** 2)); box(g, j < -r * 0.2 ? P[1] : P[0], X - q, Y + j, q * 2, 1); } box(g, P[2], X - 1, Y - r + 1, 2, 1); box(g, P[1], X, Y - 1, r - 1, 2); }
}
function held(g, [x, y, w], n, t, cx, cy) {
  const X = x - cx, Y = y - cy; if (!seen(X, Y, w)) return; const b = sin(t * 0.03 + n * 1.7), r = round(w * 0.42 + b * 2); g.globalAlpha = 0.2; for (let i = 0; i < 4; i++) { const q = r - 2 - i * 5; if (q > 2) box(g, W[1 + (i > 1)], round(X) - q, round(Y) + i * 3, q * 2, 3); } g.globalAlpha = 1;   // (it lies on its light: a shallow bowl of it, close under)
  for (let i = 0; i < 5; i++) { const L = 80 + i * 13, p = frac(t / L + hash(i, n)), k = hash(i, floor(t / L + hash(i, n)) + n); mote(g, W, round(X + (k - 0.5) * w * 0.8), round(Y + 40 - p * 44), p < 0.2 ? 1 : p > 0.85 ? 4 : 3); }
}
function arc(g, [x0, y0, x1, y1], n, t, cx, cy) {
  const L = 170 + n * 37, m = floor(t / L + n * 0.31), a = t - (m - n * 0.31) * L; if (a > 11 || hash(n, m) < 0.35 || !seen((x0 + x1) / 2 - cx, (y0 + y1) / 2 - cy, 60)) return; const f = a >> 2, N = 7; let px = x0, py = y0;
  for (let i = 1; i <= N; i++) { const u = i / N, e = sin(u * Math.PI) * 9, qx = x0 + (x1 - x0) * u, qy = y0 + (y1 - y0) * u + (hash(i + m, f) - 0.5) * 2 * e, k = max(1, round(abs(qx - px) / 2)); for (let j = 0; j < k; j += 1) { const v = j / k; box(g, a > 8 ? W[1] : f & 1 ? W[4] : W[3], round(px + (qx - px) * v - cx), round(py + (qy - py) * v - cy), 2, 1); } px = qx; py = qy; }
  if (a < 8) for (const [x, y] of [[x0, y0], [x1, y1]]) halo(g, W[3], round(x - cx), round(y - cy), 6, 0.3);
}
function motes(g, [x0, x1, y0, y1, n], k, t, cx, cy, dust) {
  for (let i = 0; i < n; i++) { const L = 420 + (i * 71) % 260, p = frac(t / L + hash(i, k)), m = floor(t / L + hash(i, k)), x = round(x0 + hash(i + m * 7, k + 1) * (x1 - x0) + sin(t * 0.011 + i * 2.3) * 11 - cx), y = round(y0 + hash(i, k + m * 3 + 2) * (y1 - y0) - p * 34 - cy); if (!seen(x, y, 4)) continue; const h = p < 0.12 || p > 0.9 ? 0 : p < 0.25 || p > 0.75 ? 2 : ((t + i * 40) >> 4) % 9 === 0 ? 4 : 3; if (dust) { if (h) { box(g, DUST[h - 1], x, y, 2, 1); if (h > 2) box(g, DUST[h - 2], x + 1, y + 1, 2, 1); } } else mote(g, (i + k) % 3 ? W : V, x, y, h); }
}
function glints(g, L, t, cx, cy) {
  let n = 0; for (let i = 0; i < L.length && n < 6; i++) { const x = L[i][0] - cx, y = L[i][1] - cy; if (!seen(x, y, 4)) continue; const P = 230 + (i * 53) % 170, a = (t + floor(hash(i, 5) * P)) % P; if (a > 17) continue; n++; const r = a < 4 || a > 13 ? 1 : a < 7 || a > 10 ? 2 : 4; box(g, '#cceeee', x - r, y, r * 2 + 1, 1); box(g, '#cceeee', x, y - r, 1, r * 2 + 1); if (r > 2) box(g, '#e6f4f4', x - 1, y - 1, 3, 3); }
}
export function wardAir(g, A, t, cx, cy) {
  (A.wells || []).forEach((q, n) => well(g, q, n, t, cx, cy)); for (const q of A.orrery || []) orrery(g, q, t, cx, cy); (A.held || []).forEach((q, n) => held(g, q, n, t, cx, cy)); (A.arcs || []).forEach((q, n) => arc(g, q, n, t, cx, cy)); (A.motes || []).forEach((q, n) => motes(g, q, n, t, cx, cy, A.dust)); if (A.glints) glints(g, A.glints, t, cx, cy);
}
