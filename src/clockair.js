// The Clockwork Tower's going parts, from the lists its painter bakes beside the picture (tools/art/castle/clock.mjs, `air.works`; the pictures are the
// packs clockair and clockgreat, tools/art/packs/clockair.mjs). They are drawn on the room's back wall, behind its floors, stairs and everyone, and are not
// felt by the game. The whole tower goes by one clock, the simulation's: a beat a second. On the beat every train steps on by a tooth and stands again.
//   g      [kind, x, y, d, ph, tone, v]   a wheel (g60, g32, g24, g16, g10), turning d (1 with the hands), standing ph places on; v: never still, a place every v ticks
//   esc    [x, y, T]              an escape wheel and the anchor over it, let go a half tooth at a time by a pendulum of T ticks a swing and back
//   pen    [x, y, L, r, amp, T, ph, w]  a pendulum hung at (x, y): L long, its bob r (4, 9, 18, 46), amp px out to each side; w its rod (3, 5, 19)
//   wt     [x, y0, y, H, k, v, ph]  a weight (a, b, c, g) on a chain from y0: it creeps from y down H px, one every v ticks, and is wound up again
//   ch     [x, y0, y1, v]         a chain running, v px a beat
//   fly    [x, y, v]  gov [x, y, v]  bal [x, y, v]   the fly, the governor (its foot), a balance: a place every v ticks
//   ham    [x, y, d, n, ph]       a hammer that strikes toward d every n beats
//   bar    [x0, x1, y, r, d, n, sd]  the pins on a barrel of radius r lying along y, n of them, coming round
//   great  1: the room holds something of the second pack (it is asked for as he comes near)
//   hand   [x, y, len, w, big]    a hand of the great dial, seen from behind against the light: it goes the wrong way round
// A wheel is a picture at every place it stands, never a turned one. When the system asks for less motion the clock is stopped.
import { G } from './state.js';
import { ART, need } from './assets.js';
import { sfx } from './audio.js';
const { sin, cos, floor, round, min, max, sqrt, PI } = Math, TAU = 2 * PI, BEAT = 60, mod = (a, b) => ((a % b) + b) % b, frac = (v) => v - floor(v), hash = (a, b = 0) => frac(sin(a * 127.1 + b * 311.7) * 43758.5453);
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)'), PIN = ['#48291c', '#8f662a', '#dcbf6c'], SHADE = '#15112a';
let A = null, B = null, beat = -1, hands = new Map();
const put = (g, a, k, x, y) => { const f = a && a.frames[k]; if (f) g.drawImage(a.img, f.x, f.y, f.w, f.h, round(x) - f.ox, round(y) - f.oy, f.w, f.h); }, great = () => (need('clockgreat') ? (B = ART.atlases.clockgreat) : null), seen = (x, y, r) => x > -r && x < G.ww + r && y > -r && y < G.wh + r;
const step = (t) => floor(t / BEAT) * 3 + min(3, floor((t % BEAT) / 3));   // three places to a tooth, over the first ninth of a beat
// a strip of 64 px, laid down a line that leans dx over its whole length h: in pieces that each stand straight
function strip(g, a, k, x, y, h, dx, ph = 0) { const f = a && a.frames[k]; if (!f || h < 1) return; const x0 = round(x) - f.ox - (f.w >> 1); for (let j = max(0, -y); j < h && y + j < G.wh;) { const o = round((dx * j) / h), u = mod(j + ph, 64); let e = dx ? floor(((o + (dx > 0 ? 0.5 : -0.5)) * h) / dx) + 1 : h; e = min(h, max(j + 1, e), j + 64 - u); g.drawImage(a.img, f.x, f.y + u, f.w, e - j, x0 + o, y + j, f.w, e - j); j = e; } }
const K = {
  g(g, [k, x, y, d, ph, tone, v], t) { const w = k === 'g60' ? 112 : 64; if (!seen(x, y, w)) return; const a = k === 'g60' ? great() : A, n = A.n[k]; put(g, a, k + (tone || '') + '_' + mod(ph + d * (v ? floor(t / v) : step(t)), n), x, y); },
  esc(g, [x, y, T], t) { if (!seen(x, y, 60)) return; const s = sin((t / T) * TAU); put(g, A, 'esc_' + mod(floor((t * 2) / T), 10), x, y); put(g, A, 'anc_' + (s > 0.3 ? 2 : s < -0.3 ? 0 : 1), x, y - 54); },
  pen(g, [x, y, L, r, amp, T, ph = 0, w = r > 30 ? 19 : r > 12 ? 5 : 3], t) { if (x < -amp - 60 || x > G.ww + amp + 60 || y > G.wh || y + L < -60) return; const X = amp * sin((t / T) * TAU + ph), Y = sqrt(L * L - X * X), a = r > 30 ? great() : A; strip(g, w > 5 ? great() : A, 'rod' + w, x, round(y), round(Y - r), X * (1 - r / L)); put(g, a, 'bob' + r, x + X, y + Y); },
  wt(g, [x, y0, y, H, k, v = 60, ph = 0], t) { if (x < -50 || x > G.ww + 50) return; const C = H * v + 260, u = mod(t + ph * C, C), e = u < H * v ? floor(u / v) : round(H * (0.5 + 0.5 * cos(((u - H * v) / 260) * PI))), h = y + e - y0; strip(g, A, 'links', x, y0, h, 0, mod(-h, 64)); put(g, k === 'g' ? great() : A, 'wt' + k, x, y + e); },
  ch(g, [x, y0, y1, v], t) { if (x > -9 && x < G.ww + 9) strip(g, A, 'links', x, y0, y1 - y0, 0, mod(-floor((t * v) / BEAT), 64)); },
  fly(g, [x, y, v], t) { if (seen(x, y, 50)) put(g, A, 'fly_' + mod(floor(t / v), 6), x, y); },
  gov(g, [x, y, v], t) { if (seen(x, y - 40, 60)) put(g, A, 'gov_' + mod(floor(t / v), 8), x, y); },
  bal(g, [x, y, v], t) { if (seen(x, y, 20)) put(g, A, 'bal_' + mod(round(3.4 * sin(t / v)), 8), x, y); },
  ham(g, [x, y, d, n, ph = 0], t) { if (!seen(x, y, 60)) return; const u = mod(t + ph * BEAT, n * BEAT), L = n * BEAT - u, p = u < 2 ? 1 : L < 16 ? 3 : L < 34 ? 2 : L < 52 ? 1 : 0; if (d > 0) return put(g, A, 'ham_' + p, x, y); g.save(); g.translate(round(x), 0); g.scale(-1, 1); put(g, A, 'ham_' + p, 0, y); g.restore(); },
  bar(g, [x0, x1, y, r, d, n, sd = 1], t) { if (x1 < 0 || x0 > G.ww || !seen(0, y, r + 9)) return; const a = (d * step(t)) / 96; for (let i = 0; i < n; i++) { const e = frac(hash(i, sd) + a) * TAU, c = cos(e); if (c < 0.12) continue; const s = sin(e), X = round(x0 + 4 + floor(hash(sd, i + 7) * ((x1 - x0 - 8) / 6)) * 6), Y = round(y - s * (r - 1)); g.fillStyle = PIN[0]; g.fillRect(X, Y + 1, 3, 2); g.fillStyle = PIN[s > 0.1 ? 2 : s > -0.5 ? 1 : 0]; g.fillRect(X, Y, 2, 2); } },
  hand(g, [x, y, len, w, big], t, i) { const m = 55 + floor(t / 3600), th = big ? m / 60 : (11 + m / 60) / 12, key = i + '|' + th + '|' + len; if (!seen(x, y, len + 20)) return; let R = hands.get(key);
    if (!R) { if (hands.size > 5) hands.clear(); const e = -th * TAU - PI / 2, c = cos(e), s = sin(e), P = [[-len * 0.24, -w * 1.2], [-len * 0.16, -w * 0.6], [0, -w * 0.5], [len * 0.62, -w * 0.32], [len * 0.7, -w * (big ? 0.9 : 1.5)], [len * 0.8, -w * (big ? 0.6 : 1.1)], [len, 0], [len * 0.8, w * (big ? 0.6 : 1.1)], [len * 0.7, w * (big ? 0.9 : 1.5)], [len * 0.62, w * 0.32], [0, w * 0.5], [-len * 0.16, w * 0.6], [-len * 0.24, w * 1.2]].map(([a, b]) => [a * c - b * s, a * s + b * c]); R = []; const y0 = floor(min(...P.map((p) => p[1]))), y1 = floor(max(...P.map((p) => p[1]))) + 1;
      for (let Y = y0; Y < y1; Y++) { const q = Y + 0.5, H = []; P.forEach(([ax, ay], j) => { const [bx, by] = P[(j + 1) % P.length]; if (ay <= q !== by <= q) H.push(ax + ((q - ay) / (by - ay)) * (bx - ax)); }); H.sort((a, b) => a - b); for (let j = 0; j + 1 < H.length; j += 2) { const a = round(H[j]), b = round(H[j + 1]); if (b > a) R.push([a, Y, b - a]); } } hands.set(key, R); }
    g.fillStyle = SHADE; for (const [a, b, n] of R) g.fillRect(round(x) + a, round(y) + b, n, 1); },
};
export const worksOf = (a) => !!(a && a.air && a.air.works);
export function drawWorks(g, cx, cy) {
  const L = G.art?.air?.works; if (!L || !need('clockair')) return; A = ART.atlases.clockair; A.used = performance.now(); if (G.art.air.great) great(); const t = motion?.matches ? 0 : G.tick;
  for (const [i, [k, ...o]] of L.entries()) { const q = [...o]; if (k === 'g') { q[1] -= cx; q[2] -= cy; } else if (k === 'bar') { q[0] -= cx; q[1] -= cx; q[2] -= cy; } else { q[0] -= cx; q[1] -= cy; if (k === 'wt' || k === 'ch') q[2] -= cy; } K[k](g, q, t, i); }
  if (B) B.used = performance.now(); const b = floor(G.tick / BEAT); if (b !== beat) { if (b === beat + 1 && !motion?.matches && G.art.air.tick) sfx(b & 1 ? 'clockA' : 'clockB'); beat = b; }
}
