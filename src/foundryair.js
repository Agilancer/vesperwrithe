// The Foundry's going parts, from the lists its painter bakes beside the picture (tools/art/castle/foundry.mjs, `air.foundry`; the pictures are the packs
// foundryair and foundrywheel, tools/art/packs/foundryair.mjs). Drawn on the room's back wall, behind its floors, stairs and everyone, and not felt by the
// game. The water wheel drives all of it, so nothing here ever quite stops:
//   whl    [x, y, v]           the great wheel about (x, y): a place on every v ticks
//   shaft  [x0, x1, y, v]      a line shaft turning: the keys along it come round every v ticks
//   belt   [x, y0, y1, w, v]   a belt running from the shaft to what it drives: down on the left, up on the right, w apart; v its px a tick
//   bel    [x, y, T, ph, d]    a blast bellows, its nose at (x, y) toward d: T ticks a breath
//   tilt   [x, y, T, ph]       a tilt hammer over its anvil's face at (x, y), let fall every T ticks by its cams
//   run    [x, y, v]           the pan mill's two runners about (x, y): a place on every v ticks
//   lad    [x0, x1, y, L, T]   the travelling crane's trolley on its rail at y, its ladle L px under it, there and back in T ticks
// And the melt itself: a liquid of kind 'lava' with look 'melt' (meltBack, meltFace; asked for by src/enemies.js) lies in hard bands of the flame ramp, white
// at its face, its skin breaking up and drifting. Everything stands still when the system asks for less motion.
import { G } from './state.js';
import { ART, need } from './assets.js';
import { TILE } from './rooms.js';
import { halo, FLAME } from './woodair.js';
const { sin, cos, floor, round, min, max, abs, PI } = Math, TAU = 2 * PI, mod = (a, b) => ((a % b) + b) % b, hash = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)'), LINK = ['#141828', '#3a4560', '#5d6c88'], HIDE = ['#26141a', '#583026', '#7a4630'], KEY = ['#141828', '#5d6c88', '#93a3b8'], RED = ['#2a1014', '#461a16', '#6a2818', '#92401c'];
let A = null; const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const put = (g, a, k, x, y, d = 1) => { const f = a && a.frames[k]; if (!f) return; if (d > 0) return g.drawImage(a.img, f.x, f.y, f.w, f.h, round(x) - f.ox, round(y) - f.oy, f.w, f.h); g.save(); g.translate(round(x), 0); g.scale(-1, 1); g.drawImage(a.img, f.x, f.y, f.w, f.h, -f.ox, round(y) - f.oy, f.w, f.h); g.restore(); };
const seen = (x, y, r) => x > -r && x < G.ww + r && y > -r && y < G.wh + r, ease = (u) => (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2);
const K = {
  whl(g, [x, y, v], t) { if (!seen(x, y, 150) || !need('foundrywheel')) return; const a = ART.atlases.foundrywheel; a.used = performance.now(); put(g, a, 'whl_' + mod(floor(t / v), 18), x, y); },
  shaft(g, [x0, x1, y, v], t) { if (y < -8 || y > G.wh + 8) return; for (let x = x0 + 24, i = 0; x < x1 - 8; x += 74, i++) { const u = mod(t / v + i * 0.29, 1), s = round(-2.4 * cos(u * PI)); if (u > 0.92 || x < -10 || x > G.ww + 10) continue; box(g, KEY[0], round(x), round(y) + s, 9, 2); box(g, u < 0.5 ? KEY[2] : KEY[1], round(x), round(y) + s - (u < 0.5 ? 0 : 0), 9, 1); } },
  belt(g, [x, y0, y1, w, v], t) { if (x < -30 || x > G.ww + 30 || y1 < 0 || y0 > G.wh) return; const h = y1 - y0; for (const s of [-1, 1]) { const X = round(x + (s * w) / 2) - 2, a = max(0, round(y0)), b = min(G.wh, round(y1)); box(g, HIDE[0], X, a, 5, b - a); box(g, HIDE[s < 0 ? 2 : 1], X + 1, a, 3, b - a); for (let k = mod(s * -t * v, 46); k < h; k += 46) { const Y = round(y0 + k); if (Y < 0 || Y > G.wh) continue; box(g, HIDE[0], X + 1, Y, 3, 4); box(g, KEY[1], X + 2, Y + 1, 1, 2); } } },
  bel(g, [x, y, T, ph, d], t) { if (!seen(x, y, 130)) return; const u = mod(t / T + ph, 1), q = u < 0.42 ? ease(u / 0.42) : 1 - ease((u - 0.42) / 0.58); put(g, A, 'bel_' + round(q * 6), x - d * 40, y, d); },
  tilt(g, [x, y, T, ph], t) { if (!seen(x, y, 180)) return; const u = mod(t / T + ph, 1), p = u < 0.62 ? ease(u / 0.62) : u < 0.74 ? 1 - ((u - 0.62) / 0.12) ** 2 : u < 0.8 ? 0.16 * sin(((u - 0.74) / 0.06) * PI) : 0; put(g, A, 'cam_' + mod(floor(u * 6), 6), x + 150, y - 60); put(g, A, 'tilt_' + round(p * 5), x, y);
    if (u > 0.73 && u < 0.92) { const n = floor(t / T + ph), k = (u - 0.73) * T; for (let i = 0; i < 9; i++) { const s = i & 1 ? 1 : -1, e = 0.5 + hash(i, n) * 1.5, X = round(x + s * (6 + k * e)), Y = round(y - 2 - k * (1.2 + hash(n, i)) + k * k * 0.075); if (Y < y + 26) { box(g, FLAME[k < 7 ? 4 : k < 14 ? 3 : 2], X, Y, 2, 1); box(g, FLAME[k < 10 ? 2 : 1], X - s, Y, 1, 1); } } if (k < 5) halo(g, FLAME[3], round(x), round(y - 2), 20, 0.3); } },
  run(g, [x, y, v], t) { if (seen(x, y, 120)) put(g, A, 'run_' + mod(floor(t / v), 16), x, y); },
  lad(g, [x0, x1, y, L, T], t) { const u = mod(t / T, 1), q = u < 0.4 ? ease(u / 0.4) : u < 0.5 ? 1 : u < 0.9 ? 1 - ease((u - 0.5) / 0.4) : 0, x = x0 + (x1 - x0) * q, mv = (u > 0.02 && u < 0.38) || (u > 0.52 && u < 0.88), sw = round(mv ? sin(t * 0.045) * 2 : sin(t * 0.03) * 1); if (x < -80 || x > G.ww + 80) return; put(g, A, 'trolley', x, y);
    for (const s of [-5, 5]) for (let j = max(0, -round(y)); j < L; j++) { const Y = round(y) + j; if (Y >= G.wh) break; const m = mod(j, 8), X = round(x) + s + round((sw * j) / L); if (m < 5) { box(g, LINK[0], X - 1, Y, 3, 1); if (m && m < 4) box(g, LINK[1], X - 1, Y, 1, 1); } else box(g, LINK[2], X, Y, 1, 1); }
    for (const [R, a] of [[92, 0.05], [66, 0.06], [42, 0.08]]) halo(g, FLAME[2], round(x) + sw, round(y + L + 32), R, a); put(g, A, 'ladle', x + sw, y + L); for (let i = 0; i < 4; i++) { const P = 70 + i * 17, m = floor(t / P), v = (t % P) / P, X = round(x + sw + (hash(i, m) - 0.5) * 46 + sin(v * 5 + i) * 3), Y = round(y + L + 32 - v * 34); box(g, FLAME[max(0, 3 - floor(v * 4))], X, Y, 2, 1); } },
};
export function drawFoundry(g, cx, cy) {
  const L = G.art?.air?.foundry; if (!L || !need('foundryair')) return; A = ART.atlases.foundryair; A.used = performance.now(); const t = motion?.matches ? 0 : G.tick;
  for (const [k, ...o] of L) { const q = [...o]; q[0] -= cx; if (k === 'shaft' || k === 'lad') { q[1] -= cx; q[2] -= cy; } else { q[1] -= cy; if (k === 'belt') q[2] -= cy; } K[k](g, q, t); }
}
// the melt, behind everyone: whole bands, each boundary creeping along in steps of eight
const of = (l, cx, cy) => ({ x0: l.x0 * TILE - cx, y0: l.y0 * TILE - cy, w: (l.x1 - l.x0 + 1) * TILE, h: (l.y1 - l.y0 + 1) * TILE });
export function meltBack(g, l, cx, cy) { const { x0, y0, w, h } = of(l, cx, cy), t = motion?.matches ? 0 : G.tick; if (x0 > G.ww || x0 + w < 0 || y0 > G.wh || y0 + h < 0) return; box(g, FLAME[3], x0, y0 + 1, w, h - 1); const D = [[min(h * 0.16, 5), FLAME[2], 0.014], [min(h * 0.38, 12), FLAME[1], 0.011], [min(h * 0.62, 24), FLAME[0], 0.007], [h > 34 ? h - 12 : 1e9, RED[2], 0.004]];
  for (let x = 0; x < w; x += 8) { const k = (l.x0 * TILE + x) >> 3; if (x0 + x > G.ww || x0 + x < -8) continue; D.forEach(([d, c, v], i) => { const y = round(d + 1.6 * sin(k * 0.9 + t * v * 3 + i * 2) + 1.2 * sin(k * 0.37 - t * v * 2)); if (y < h) box(g, c, x0 + x, y0 + max(2, y), min(8, w - x), h - max(2, y)); }); }
  // slow bright veins under the face, going the way it runs
  for (let i = 0; i < w / 44; i++) { const X = mod(hash(i, 3) * w + t * (0.1 + 0.06 * hash(i, 4)), w - 24), Y = 5 + floor(hash(i, 5) * (min(h, 26) - 9)), n = 8 + floor(hash(i, 6) * 14); if (Y < h - 2) box(g, FLAME[Y < 10 ? 3 : 2], round(x0 + X), round(y0 + Y), n, 1); } }
// and over them: what stands in it is lost in it from the shins down; its face, the plates of its skin, what it spits
export function meltFace(g, l, cx, cy) { const { x0, y0, w, h } = of(l, cx, cy), t = motion?.matches ? 0 : G.tick; if (x0 > G.ww || x0 + w < 0 || y0 > G.wh + 20 || y0 + h < 0) return; g.globalAlpha = 0.4; box(g, FLAME[1], x0, y0 + 3, w, h - 3); g.globalAlpha = 1;
  box(g, FLAME[3], x0, y0 + 1, w, 2); box(g, FLAME[4], x0, y0, w, 1); for (let x = 0; x < w; x += 8) { const s = sin((x + l.x0 * 16) * 0.13 + t * 0.022); if (s > 0.35) box(g, FLAME[4], x0 + x, y0 + 1, 8, 1); else if (s < -0.5) box(g, FLAME[2], x0 + x, y0 + 2, 8, 1); }
  for (let i = 0, n = max(2, floor(w / 62)); i < n; i++) { const L = 12 + floor(hash(i, 7) * 22), X = mod((i + 0.2 + 0.6 * hash(i, 8)) * (w / n) + t * 0.045, w + L) - L, a = max(0, round(X)), b = min(w, round(X) + L); if (b - a < 4) continue; box(g, RED[2], x0 + a, y0, b - a, 3); box(g, RED[3], x0 + a + 1, y0 - 1, b - a - 2, 1); box(g, RED[1], x0 + a + 2, y0 + 1, max(1, b - a - 5), 1); box(g, FLAME[2], x0 + a, y0 + 3, b - a, 1); }
  for (let i = 0; i < w / 90; i++) { const P = 150 + floor(hash(i, 9) * 130), m = floor(t / P + i * 0.4), u = mod(t + i * 0.4 * P, P), X = round(x0 + 8 + hash(m, i) * (w - 16)); if (u < 20) { const Y = round(y0 - 1 - 11 * sin((u / 20) * PI)); box(g, FLAME[4], X, Y, 2, 2); box(g, FLAME[2], X, Y + 2, 2, 1); } else if (u < 26) box(g, FLAME[4], X - 3, y0, 7, 1); else if (u > P - 14) { box(g, FLAME[3], X - 2, y0 - 1, 5, 1); box(g, FLAME[2], X - 1, y0 - 2, 3, 1); } } }
