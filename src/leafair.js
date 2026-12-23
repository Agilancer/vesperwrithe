// What lives in the Conservatory, from the list its painter bakes beside a room (tools/art/castle/conservatory.mjs; `air.flora` of assets/art.json rooms[id]):
//   [kind, x, y, d, phase, ...]
//   moon   [x, y]                 a moonflower: shut like a furled flag till he comes near, then it opens to him, and closes when he goes
//   trap   [x, y]                 a flytrap in its pot: it gapes, and snaps at whatever goes by
//   eng    [x, y]                 the beam engine that lifts the garden's water, going round and round with no one to mind it
//   fly    [x, y, .., w, h, n, c] n butterflies about a place w by h (c: b blue, g gold, w white): they lift off when he comes among them
//   petal  [x, y, .., w, h, n, c] what falls from the briar: petals (r red, w white) or leaves (l), coming down through w by h
//   glow   [x, y, .., w, h, n]    fireflies: each comes on, goes a little way, and goes out
//   bee    [x, y, .., w, h, n]    bees about a skep
// It is all read off the clock and off where he stands, so nothing is remembered; a dozen or two small shapes a frame, none of them single pixels, and only the
// plants themselves are left (standing still) when the system asks for less motion.
import { G } from './state.js';
import { ART, need } from './assets.js';
const { sin, cos, floor, round, min, max, abs, hypot, PI } = Math, TAU = 2 * PI, mod = (a, b) => ((a % b) + b) % b, hash = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)'), WING = { b: ['#3c6cc8', '#7fa8ee', '#1c224e'], g: ['#c08a1c', '#f0c440', '#45271a'], w: ['#b9c4d6', '#e2d6b2', '#4c4f76'] }, FALL = { r: ['#a81d2b', '#7a1124'], w: ['#b9c4d6', '#8f98b5'], l: ['#37733f', '#1f523a'] };
let A = null; const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const put = (g, k, x, y, d = 1) => { const f = A.frames[k]; if (!f) return; if (d > 0) return g.drawImage(A.img, f.x, f.y, f.w, f.h, round(x) - f.ox, round(y) - f.oy, f.w, f.h); g.save(); g.translate(round(x), 0); g.scale(-1, 1); g.drawImage(A.img, f.x, f.y, f.w, f.h, -f.ox, round(y) - f.oy, f.w, f.h); g.restore(); };
const far = (x, y, cx, cy) => { const p = G.hideHim ? null : G.player; return p ? hypot(p.x - cx - x, (p.y - 34 - cy - y) * 0.8) : 999; };
const K = {
  moon(g, x, y, d, t, r, cx, cy) { const o = min(1, max(0, (250 - far(x, y, cx, cy) + 14 * hash(x + cx, 1)) / 90)); put(g, 'moon_' + round(o * 4), x, y + (o > 0.9 ? round(0.5 + 0.5 * sin(t / 40)) : 0), d); if (o > 0.8 && t) for (let i = 0; i < 2; i++) { const u = mod(t / 150 + i * 0.5 + hash(y, 2), 1); if (u < 0.8) box(g, '#e2d6b2', round(x + sin(u * 9 + i * 3) * 9), round(y - 6 - u * 26), 2, u < 0.4 ? 2 : 1); } },
  trap(g, x, y, d, t, r, cx, cy) { const n = far(x, y - 20, cx, cy) < 74, T = n ? 96 : 640, u = mod(t, T); put(g, 'trap_' + (u < 5 ? 1 : u < 9 ? 2 : u < (n ? 34 : 130) ? 3 : u < (n ? 42 : 146) ? 2 : u < (n ? 52 : 166) ? 1 : 0), x, y, d); },
  eng(g, x, y, d, t) { put(g, 'eng_' + mod(floor(t / 7), 12), x, y, d); },
  fly(g, x, y, d, t, [w, h, n, c], cx, cy) { for (let i = 0; i < n; i++) { const v = t * (0.006 + 0.003 * hash(i, 2)), a = v + i * 2.1, X0 = x + (sin(a) * 0.32 + sin(a * 2.3 + i) * 0.14 + (hash(i, 7) - 0.5) * 0.3) * w, Y0 = y + (sin(a * 1.4 + i) * 0.3 + (hash(i, 9) - 0.5) * 0.4) * h, q = max(0, 46 - far(X0, Y0, cx, cy)), X = round(X0 + sin(t / 5 + i) * 1.6), Y = round(Y0 - q + sin(t / 7 + i * 2) * 2), [m, l, k] = WING[c[i % c.length]], s = mod(floor(t / 4 + i * 1.7), 4); box(g, k, X, Y - 1, 1, 4); if (s === 0) { box(g, m, X - 5, Y - 4, 4, 4); box(g, l, X + 2, Y - 4, 4, 4); box(g, l, X - 4, Y - 3, 2, 2); box(g, m, X - 4, Y, 3, 2); box(g, m, X + 2, Y, 3, 2); } else if (s === 2) { box(g, m, X - 1, Y - 5, 1, 5); box(g, l, X + 1, Y - 5, 1, 5); } else { box(g, m, X - 3, Y - 4, 3, 4); box(g, l, X + 1, Y - 4, 3, 4); box(g, m, X - 2, Y, 2, 1); box(g, m, X + 1, Y, 2, 1); } } },
  petal(g, x, y, d, t, [w, h, n, c]) { for (let i = 0; i < n; i++) { const P = 380 + i * 53, s = t / P + i * 0.37, m = floor(s), u = mod(s, 1), X = round(x + (hash(m, i) - 0.5) * w + sin(u * 22 + i) * 8), Y = round(y - h / 2 + u * h), [a, b] = FALL[c[(m + i) % c.length]], k = mod(floor(t / 13 + i), 3); box(g, a, X, Y, k ? 3 : 2, k === 1 ? 2 : 1); box(g, b, X + (k ? 1 : 0), Y + (k === 1 ? 2 : 1), 2, 1); } },
  glow(g, x, y, d, t, [w, h, n]) { for (let i = 0; i < n; i++) { const P = 210 + 37 * i, s = t / P + i * 0.61, m = floor(s), u = mod(s, 1); if (u > 0.62) continue; const X = round(x + (hash(m, i) - 0.5) * w + u * 26 * (hash(m, i + 4) > 0.5 ? 1 : -1)), Y = round(y + (hash(m, i + 8) - 0.5) * h - 10 * sin(u * 4)), b = sin(u / 0.62 * PI); if (b > 0.55) { box(g, '#677a3a', X - 1, Y, 4, 2); box(g, '#677a3a', X, Y - 1, 2, 4); } box(g, b > 0.55 ? '#f8e09a' : '#677a3a', X, Y, 2, 2); } },
  bee(g, x, y, d, t, [w, h, n]) { for (let i = 0; i < n; i++) { const a = t * (0.03 + 0.012 * hash(i, 1)) + i * 1.9, X = round(x + sin(a) * w * 0.5 * hash(i, 3) + sin(a * 3.7) * 4), Y = round(y + cos(a * 1.3 + i) * h * 0.5 * (0.3 + 0.7 * hash(i, 5))); box(g, '#c08a1c', X, Y, 3, 2); box(g, '#2b1814', X + 1, Y, 1, 2); if (mod(t, 4) < 2) box(g, '#8f98b5', X, Y - 1, 2, 1); } },
};
const AIR = { fly: 1, petal: 1, glow: 1, bee: 1 };
export function drawFlora(g, cx, cy) {
  const L = G.art?.air?.flora; if (!L || !need('leafair')) return; A = ART.atlases.leafair; A.used = performance.now(); const still = motion?.matches, t = still ? 0 : G.tick;
  for (const [k, x, y, d, ph, ...r] of L) { const X = x - cx, Y = y - cy, w = AIR[k] ? r[0] / 2 + 20 : 110, h = AIR[k] ? r[1] / 2 + 20 : 130; if (X < -w || X > G.ww + w || Y < -h || Y > G.wh + h || (still && AIR[k])) continue; K[k](g, X, Y, d, still ? 0 : t + ph, r, cx, cy); }
}
