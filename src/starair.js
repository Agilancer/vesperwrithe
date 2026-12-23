// The night over the Frozen Observatory (src/castlesky.js clearSky), what moves in it: layers of a room's far sky that are drawn and not only laid
// (src/world.js drawSky, `air` on the layer), read off the clock:
//   aurora    the northern lights: one picture, let down in slices that rise and fall and brighten, each a little after the last
//   stars     some of the brighter stars, catching; and now and then one that falls
//   shafts    (drawShafts, from src/cityair.js where a painted room says `aurora`) the lights' own green, coming and going pane by pane in the moon that falls in at a window, from its sill down (`aurora` over 1: only left of that x)
// Under 100 slices and 40 rectangles; when the system asks for less motion the lights hang still and nothing falls.
import { G } from './state.js';
const { sin, floor, round, max, min } = Math, frac = (v) => v - floor(v), hash = (a, b = 0) => frac(sin(a * 127.1 + b * 311.7) * 43758.5453);
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)'), STAR = ['#4f6094', '#8f98b5', '#b9c4d6', '#e6f4f4'];
const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
function aurora(g, L, s, x0, y, t) {
  const w = s.w, N = 8; for (let x = 0; x < G.ww; x += N) { const u = (((round(x0) + x) % w) + w) % w, a = (x + x0) / N, dy = round(6 * sin(t * 0.009 + a * 0.17) + 3 * sin(t * 0.014 - a * 0.11)), k = 0.62 + 0.26 * sin(t * 0.0067 + a * 0.071) + 0.12 * sin(t * 0.021 + a * 0.31), n = min(N, w - u); g.globalAlpha = k; g.drawImage(s.img, u, 0, n, s.h, x, y + dy, n, s.h); if (n < N) g.drawImage(s.img, 0, 0, N - n, s.h, x + n, y + dy, N - n, s.h); }
  g.globalAlpha = 1;
}
function stars(g, L, y, t, still) {
  const H = L.h || 150; for (let i = 0; i < 11; i++) { const x = round(hash(i, 3) * G.ww), Y = round(y + hash(i, 8) * H), p = still ? 0.4 : frac(t / (210 + i * 17) + hash(i, 1)), k = p < 0.08 ? 3 : p < 0.2 ? 2 : p > 0.92 ? 2 : 1; if (Y < -3) continue; box(g, STAR[k], x, Y, 2, 1); box(g, STAR[k], x, Y - 1, 1, 3); if (k > 1) { box(g, STAR[k - 2], x - 2, Y, 5, 1); box(g, STAR[k - 2], x, Y - 3, 1, 6); box(g, STAR[k], x - 1, Y, 3, 1); } }
  if (still) return; const E = 640, n = floor(t / E), a = t - n * E - 40; if (a < 0 || a > 34 || hash(n, 5) < 0.3) return; const d = hash(n, 6) > 0.5 ? 1 : -1, X = 60 + hash(n, 2) * (G.ww - 120) + d * a * 6.4, Y = y + 14 + hash(n, 4) * H * 0.5 + a * 2.6, f = min(1, a / 6, (34 - a) / 12);
  for (let i = 0; i < 9; i++) { g.globalAlpha = f * (1 - i / 9); box(g, STAR[max(0, 3 - (i >> 1))], round(X - d * i * 6.4), round(Y - i * 2.6), 6, i < 2 ? 2 : 1); } g.globalAlpha = 1; box(g, STAR[3], round(X), round(Y) - 1, 2, 3);
}
export function drawStarAir(g, L, s, x, y, t) { const still = !!(motion && motion.matches); if (L.air === 'aurora') { if (s) aurora(g, L, s, -x, y, still ? 0 : t); } else stars(g, L, y, t, still); }
export function drawShafts(g, L, t, cx, cy, clip = 0) { if (clip) { g.save(); g.beginPath(); g.rect(-cx, 0, clip, G.wh); g.clip(); } g.fillStyle = '#4fd0b8'; for (const [i, [x, y0, y1, w, n]] of L.entries()) { const Y0 = y0 + (clip ? 0 : 46), X = x - (clip ? 0 : 28) - cx, a = Y0 - cy, b = y1 - cy, d = (y1 - Y0) * 0.62, p = w / n; if (X < -w || X - d > G.ww + w || b < 0 || a > G.wh) continue; for (let j = 0; j < n; j++) { const c = X - w / 2 + (j + 0.5) * p, k = 0.075 + 0.055 * sin(t * 0.0067 + i * 1.7 + j * 1.1) + 0.03 * sin(t * 0.021 + j * 2.3); if (k < 0.02) continue; g.globalAlpha = p > 40 ? k * 0.55 : k; g.beginPath(); g.moveTo(c - p * 0.36, a); g.lineTo(c + p * 0.36, a); g.lineTo(c + p * 0.36 - d, b); g.lineTo(c - p * 0.36 - d, b); g.closePath(); g.fill(); } } g.globalAlpha = 1; if (clip) g.restore(); }
