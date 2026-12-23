// What the Armoury's steel does as he goes by, from the lists its painter bakes beside a room (tools/art/castle/armoury.mjs, `air.arms` of a room):
//   gl  [x0, y0, x1, y1]   an edge that takes the light: a glint lies on it where he stands to it, so it slides from one end to the other as he passes,
//                          blade after blade down a rack, and is still while he is
//   ey  [x, y]             the slot of a helm: two sparks in it while his back is turned on that suit and he is near. They are gone when he looks round
//   gr  [x, y, r, v]       a grindstone going round, its rim about (x, y): a place every v ticks, and what flies off it under the blade left on it
// Drawn on the back wall, behind the floors and everyone. When the system asks for less motion only the glints are left.
import { G } from './state.js';
import { FLAME } from './woodair.js';
const { sin, cos, floor, round, abs, hypot, min, PI } = Math, mod = (a, b) => ((a % b) + b) % b, hash = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)'), LIT = ['#e4ecf4', '#a9bcd6'], EYE = ['#c9a2ff', '#7b46c4'], STONE = ['#24223f', '#6a7095', '#8f98b5'], NEAR = 74;
export function drawArms(g, cx, cy) {
  const A = G.art?.air?.arms, p = G.player; if (!A || !p || G.hideHim) return; const px = p.x - cx, py = p.y - cy, still = motion?.matches, t = still ? 0 : G.tick;
  for (const [a, b, c, d] of A.gl || []) { const x = (a + c) / 2 - cx, y = (b + d) / 2 - cy, u = (px - x) / NEAR; if (u < -1 || u > 1 || y < -40 || y > G.wh + 40 || y > py + 60 || y < py - 250) continue; const L = hypot(c - a, d - b) || 1, e = (c - a) / L, h = (d - b) / L, s = L * (0.5 + 0.5 * u), n = min(4, L / 5);
    for (let k = -n; k <= n; k++) { const q = s + k; if (q < 0 || q > L) continue; g.fillStyle = LIT[abs(k) > n * 0.45 ? 1 : 0]; g.fillRect(round(a + e * q) - cx, round(b + h * q) - cy, 1, 1); } if (abs(u) < 0.16 && L > 20) { const X = round(a + e * s) - cx, Y = round(b + h * s) - cy; g.fillStyle = LIT[1]; g.fillRect(X - 2, Y, 5, 1); g.fillRect(X, Y - 2, 1, 5); g.fillStyle = LIT[0]; g.fillRect(X - 1, Y, 3, 1); } }
  if (still) return;
  for (const [x, y] of A.ey || []) { const X = x - cx, d = X - px; if (abs(d) < 26 || abs(d) > 210 || abs(y - cy - py) > 130 || (p.face || p.dir || 1) * d > 0) continue; const k = floor(t / 7 + x) % 23; if (k < 2) continue; g.fillStyle = EYE[k < 4 ? 1 : 0]; g.fillRect(round(X) - 2, round(y - cy), 2, 1); g.fillRect(round(X) + 1, round(y - cy), 2, 1); g.fillStyle = EYE[1]; g.fillRect(round(X) - 2, round(y - cy) + 1, 5, 1); }
  for (const [x, y, r, v] of A.gr || []) { const X = x - cx, Y = y - cy; if (X < -80 || X > G.ww + 80 || Y < -60 || Y > G.wh + 60) continue; for (let i = 0; i < 5; i++) { const a = (i / 5) * 2 * PI + t / v; for (let q = 5; q < r - 1; q += 1) { if (q > r - 4 || q < 8) { g.fillStyle = STONE[q > r - 4 ? 2 : 0]; g.fillRect(round(X + cos(a) * q), round(Y + sin(a) * q), 1, 1); } } }
    for (let i = 0; i < 12; i++) { const T = 20 + (i * 7) % 13, m = floor((t + i * 9) / T), k = mod(t + i * 9, T), s = 1.5 + 1.7 * hash(i, m), w = 0.1 + 0.55 * hash(m, i), fx = round(X + r * 0.7 + cos(w) * s * k), fy = round(Y - r * 0.72 - sin(w) * s * k * 0.7 + 0.07 * k * k), c = k < T * 0.3 ? 4 : k < T * 0.6 ? 3 : k < T * 0.85 ? 2 : 1; g.fillStyle = FLAME[c]; g.fillRect(fx, fy, 2, 1); g.fillStyle = FLAME[c - 1]; g.fillRect(fx - 2, fy, 2, 1); } }
}
