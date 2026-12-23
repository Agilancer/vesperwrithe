// The Menagerie's living beasts, from the lists its painter bakes beside the picture (tools/art/castle/menagerie.mjs, `air.beasts` and `air.bars`; the
// pictures are the pack beastair, tools/art/packs/beastair.mjs). Drawn on the room's back wall, behind its floors, stairs and everyone, seen through the
// gaps between their bars, and not felt by the game. A beast is [kind, x, y, facing, its bars, phase, ...]:
//   lion dog dogg bear cat     asleep: they breathe; the lion lifts his head now and then and yawns, a cat opens her eyes when he comes near
//   owl snow                   an owl turns her face after him, and blinks; hawk: hooded, she only hears him; macr macb macg: macaws
//   gir eleph pea mon          the giraffe chewing, the elephant's trunk and ears, the peacock's fan, a monkey on his rope
//   tig [x0, x1]               the tiger walks his cage and stops at the end of it to look out; pyth [x0, x1]: the python goes along her house
//   eyes [n]                   something in the dark that looks at him: n pairs of eyes about (x, y)
//   flock [w, h, n, c]         birds on the wing, round and round in a space w by h about (x, y); c their colours, of 'wrbg'
//   fth [w, h, n]              feathers coming down in it
// A cage's bars are [x0, y0, x1, y1, first bar, pitch, how wide a bar is, rails]. Everything holds its breath when the system asks for less motion.
import { G } from './state.js';
import { ART, need } from './assets.js';
const { sin, cos, floor, round, min, max, abs, PI } = Math, TAU = 2 * PI, mod = (a, b) => ((a % b) + b) % b, hash = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)'), EYE = ['#6a2818', '#c96f1c', '#f2c14e'];
let A = null; const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const put = (g, k, x, y, d = 1) => { const f = A.frames[k]; if (!f) return; if (d > 0) return g.drawImage(A.img, f.x, f.y, f.w, f.h, round(x) - f.ox, round(y) - f.oy, f.w, f.h); g.save(); g.translate(round(x), 0); g.scale(-1, 1); g.drawImage(A.img, f.x, f.y, f.w, f.h, -f.ox, round(y) - f.oy, f.w, f.h); g.restore(); };
const nap = [0, 1, 2, 1], breath = (t, T = 46) => nap[mod(floor(t / T), 4)], him = () => (G.hideHim || !G.player ? null : G.player);
const near = (x, y, r, cx, cy) => { const p = him(); return p && abs(p.x - cx - x) < r && abs(p.y - cy - y) < 90; }, side = (x, cx, dead = 26) => { const p = him(); if (!p) return 0; const u = p.x - cx - x; return u < -dead ? -1 : u > dead ? 1 : 0; };
const K = {
  lion(g, x, y, d, t) { const T = 1500, u = mod(t, T); let k = breath(t); if (u > 1040 && u < 1064) k = 3; else if (u > 1130) { const v = u - 1130; k = v < 14 ? 4 : v < 150 ? (mod(floor(v / 40), 2) ? 6 : 5) : v < 160 ? 7 : v < 196 ? 8 : v < 206 ? 7 : v < 350 ? (mod(floor(v / 44), 2) ? 6 : 5) : v < 362 ? 4 : breath(t); } put(g, 'lion_' + k, x, y, d); },
  dog(g, x, y, d, t) { put(g, 'dog_' + breath(t, 34), x, y, d); }, dogg(g, x, y, d, t) { put(g, 'dogg_' + breath(t, 38), x, y, d); }, bear(g, x, y, d, t) { put(g, 'bear_' + breath(t, 58), x, y, d); },
  cat(g, x, y, d, t, _, cx, cy) { put(g, 'cat_' + (near(x, y, 74, cx, cy) ? 3 : [0, 1, 2, 1][mod(floor(t / 40), 4)]), x, y, d); },
  owl(g, x, y, d, t, _, cx, cy, k = 'owl') { const e = side(x, cx, 40) * d; put(g, k + '_' + (mod(t, 210) < 7 ? 3 : e < 0 ? 1 : e > 0 ? 2 : 0), x, y, d); }, snow(g, x, y, d, t, r, cx, cy) { K.owl(g, x, y, d, t, r, cx, cy, 'snow'); },
  hawk(g, x, y, d, t, _, cx, cy) { const u = mod(t, 620); put(g, 'hawk_' + (u > 560 && u < 600 ? 3 : near(x, y, 90, cx, cy) ? 1 + side(x, cx, 12) * d : [1, 2, 1, 0][mod(floor(t / 90), 4)]), x, y, d); },
  gir(g, x, y, d, t) { const u = mod(t, 1300), chew = mod(floor(t / 17), 2); put(g, 'gir_' + (u < 520 ? chew : u < 545 ? 2 : u < 800 ? 3 : u < 825 ? 2 : u < 834 ? 4 : u < 1000 ? chew : u < 1025 ? 5 : u < 1240 ? 6 : 5), x, y, d); },
  eleph(g, x, y, d, t) { put(g, 'eleph_' + mod(floor(t / 17), 8), x, y, d); }, pea(g, x, y, d, t) { const u = mod(t, 340); put(g, 'pea_' + (u < 90 ? mod(floor(u / 5), 3) : 1), x, y, d); }, mon(g, x, y, d, t) { const u = mod(t, 1100); put(g, 'mon_' + (u > 780 ? 5 : round(2 + 2 * sin((u / 780) * TAU * 6) * min(1, (780 - u) / 240))), x, y, d); },
  tig(g, x, y, d, t, [x0, x1], cx) { const L = x1 - x0, w = L / 0.42, R = 120, P = 2 * (w + R), u = mod(t, P), back = u >= w + R, v = u - (back ? w + R : 0), s = min(L, v * 0.42), X = (back ? x1 - s : x0 + s) - cx, e = back ? -1 : 1; put(g, 'tig_' + (v > w + 8 ? 8 : mod(floor(s / 3.75), 8)), X, y, e); },
  pyth(g, x, y, d, t, [x0, x1], cx) { const L = x1 - x0, w = L / 0.16, u = mod(t, 2 * w), back = u >= w, s = (u - (back ? w : 0)) * 0.16; put(g, 'pyth_' + mod(floor(s / 2.6), 10), (back ? x1 - s : x0 + s) - cx, y, back ? -1 : 1); },
  eyes(g, x, y, d, t, [n = 1]) { for (let i = 0; i < n; i++) { const T = 260 + i * 70, m = floor(t / T + i * 0.4), u = mod(t + i * 0.4 * T, T); if (u < 40 + hash(m, i) * 60 || (u > 180 && u < 186)) continue; const X = round(x + (hash(m, i + 3) - 0.5) * 30 * n), Y = round(y + (hash(m, i + 7) - 0.5) * 16), c = u < 52 || u > T - 12 ? 0 : 2, e = side(x, 0) * 0; for (const s of [-3, 2]) { box(g, EYE[c], X + s + e, Y, 2, c ? 2 : 1); if (c) box(g, EYE[1], X + s, Y + 1, 2, 1); } } },
  flock(g, x, y, d, t, [w, h, n, c]) { for (let i = 0; i < n; i++) { const v = 0.0062 + 0.002 * hash(i, 1), a = t * v + i * 2.4, b = t * v * 0.7 + i * 1.7, X = x + sin(a) * w * 0.5 * (0.7 + 0.3 * hash(i, 5)), Y = y + sin(b * 1.3) * h * 0.5, e = cos(a) > 0 ? 1 : -1, gl = mod(floor(t / 60) + i, 4) === 0; put(g, 'b' + c[i % c.length] + '_' + (gl ? 1 : [0, 1, 2, 3][mod(floor(t / 5 + i * 1.3), 4)]), X, Y, e); } },
  fth(g, x, y, d, t, [w, h, n]) { for (let i = 0; i < n; i++) { const P = 420 + i * 70, m = floor(t / P + i * 0.31), u = mod(t / P + i * 0.31, 1), X = round(x + (hash(m, i) - 0.5) * w + sin(u * 26 + i) * 9), Y = round(y - h / 2 + u * h), k = sin(u * 26 + i + 1.4) > 0 ? 1 : -1, c = ['#8a93b8', '#b9202c', '#3c6cc8', '#b8882c'][(m + i) & 3]; box(g, c, X - 2, Y, 4, 1); box(g, c, X - 1 + k * 2, Y - 1, 2, 1); } },
};
for (const k of ['macr', 'macb', 'macg']) K[k] = (g, x, y, d, t) => { const u = mod(t, 520), v = floor(t / 520); put(g, k + '_' + (u < 200 ? 0 : u < 250 ? 2 : u < 330 ? 0 : hash(v, x) > 0.4 ? (mod(floor(u / 14), 4) ? 1 : 0) : 2), x, y, hash(v, 3) > 0.5 ? d : -d); };
export function drawBeasts(g, cx, cy) {
  const a = G.art?.air, L = a?.beasts; if (!L || !need('beastair')) return; A = ART.atlases.beastair; A.used = performance.now(); const t = motion?.matches ? 0 : G.tick;
  for (const [k, x, y, d, c, ph, ...r] of L) { const X = x - cx, Y = y - cy, wide = r[0] && (k === 'flock' || k === 'fth') ? r[0] / 2 + 20 : k === 'tig' || k === 'pyth' ? (r[1] - r[0]) / 2 + 90 : 100; if ((k === 'tig' || k === 'pyth' ? (r[0] + r[1]) / 2 - cx : X) < -wide || (k === 'tig' || k === 'pyth' ? (r[0] + r[1]) / 2 - cx : X) > G.ww + wide || Y < -140 || Y > G.wh + 200) continue;
    if (motion?.matches && (k === 'flock' || k === 'fth')) continue; const b = c >= 0 && a.bars[c]; if (!b) { K[k](g, X, Y, d, t + ph, r, cx, cy); continue; }
    g.save(); g.beginPath(); const [x0, y0, x1, y1, s, p, w, R] = b, ys = [y0]; for (const [ry, h] of R) ys.push(ry, ry + h); ys.push(y1); for (let j = 0; j < ys.length; j += 2) { const h = ys[j + 1] - ys[j]; if (h <= 0) continue; if (!p) { g.rect(x0 - cx, ys[j] - cy, x1 - x0, h); continue; } for (let e = x0, q = s; e < x1; q += p) { const f = min(x1, q); if (f > e) g.rect(e - cx, ys[j] - cy, f - e, h); e = max(e, q + w); } } g.clip(); K[k](g, X, Y, d, t + ph, r, cx, cy); g.restore(); }
}
