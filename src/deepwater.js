// Deep water in a room that is painted whole (a liquid's look 'deep': the Drowned Aqueduct, src/areas/aqueduct.js). What is under its
// face is painted already as it is seen through it (`drown` in tools/art/castle/waterwork.mjs), so nothing is laid over it here but
// what moves: the face itself, level, with the light running along it; long bars of light that sway where they come down; silt,
// bubbles going up, and small blind fish that turn away from him. And over any water, `caustics` of a room's air: the net of light
// it throws up on the walls (a few small pictures, painted a frame at a time when they are first wanted and let go with the area).
// Drawn off the simulation clock, under a hundred and fifty rectangles a frame; none of it but the face when the system asks for
// less motion.
import { G } from './state.js';
import { TILE, T } from './rooms.js';
import { tile } from './world.js';
const { sin, cos, abs, max, min, floor, round } = Math, INK = ['#0a1430', '#122a52', '#1c4874', '#2e6c94', '#5296b4', '#cceeee'];
const hash = (a, b = 0, c = 0) => { let h = (a * 374761393 + b * 668265263 + c * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }, frac = (v) => v - floor(v);
const still = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
let bells = null; const wet = (x, y) => tile(x, y) !== T.SOLID && !(bells && bells.some((b) => x >= b[0] && x < b[2] && y >= b[1] && y < b[3]));   // (bells: the air caught in it, src/tide.js)
const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const areaOf = (l, cx, cy) => { const x0 = l.x0 * TILE - cx, y0 = l.y0 * TILE - cy, w = (l.x1 - l.x0 + 1) * TILE, h = (l.y1 - l.y0 + 1) * TILE; return { x0, y0, w, h, a: max(x0, -8), b: min(x0 + w, G.ww + 8), c: max(y0, -8), d: min(y0 + h, G.wh + 8) }; };

// behind everyone: bars of light, silt, fish, bubbles
export function deepBack(g, l, cx, cy) { if (still.matches) return; bells = l.bells; const q = areaOf(l, cx, cy), t = G.tick; if (q.a >= q.b || q.c >= q.d) return;
  // silt: short strokes hung in the water, sinking as they drift
  const X0 = floor((q.a + cx) / 72), X1 = floor((q.b + cx) / 72), Y0 = floor((q.c + cy) / 60), Y1 = floor((q.d + cy) / 60);
  for (let j = Y0; j <= Y1; j++) for (let i = X0; i <= X1; i++) { const u = frac(hash(i, j) + t / (900 + 500 * hash(j, i))), x = i * 72 + hash(i, j, 3) * 72 + sin(t * 0.008 + i * 2 + j) * 7, y = j * 60 + u * 60; if (y < l.y0 * TILE + 8 || y > (l.y1 + 1) * TILE - 3 || !wet(x, y)) continue; const k = sin(u * 3.14); if (k < 0.2) continue; box(g, INK[k > 0.6 ? 3 : 2], round(x) - cx, round(y) - cy, hash(j, i, 5) > 0.5 ? 3 : 2, 1); }
  // bubbles: up from the bed in strings of three or four, bigger as they rise
  for (let i = floor((q.a + cx) / 190); i <= floor((q.b + cx) / 190); i++) { const L = 340 + 160 * hash(i, 7), n = floor(t / L + hash(i, 8)), u = frac(t / L + hash(i, 8)), sx = i * 190 + 20 + hash(i, n) * 150, s0 = l.y0 * TILE; if (sx < l.x0 * TILE + 6 || sx > (l.x1 + 1) * TILE - 6) continue; let bed = (l.y1 + 1) * TILE; for (let y = s0 + 24; y < bed; y += 16) if (!wet(sx, y)) { bed = y; break; } if (bed - s0 < 40) continue;
    for (let k = 0; k < 4; k++) { const y = bed - 4 - (u * L - k * (9 + 5 * hash(k, i))) * 1.1; if (y > bed - 4 || y < s0 + 3) continue; const x = round(sx + sin(y * 0.08 + k) * 2.4) - cx, Y = round(y) - cy, r = k === 1 || y < s0 + (bed - s0) * 0.4 ? 3 : 2; box(g, INK[3], x, Y, r, r); box(g, INK[4], x + r - 1, Y, 1, 1); } }
  // fish: a few in a shoal, no eyes to speak of, that keep an arm's length and more from him
  const p = G.player; if (q.w > 200 && l.y1 - l.y0 > 4) for (let s = 0, N = min(4, max(1, floor(q.w / 420))); s < N; s++) { const W = q.w - 80, H = q.h - 50, a = t * (0.0021 + 0.0009 * hash(s, 3)) + s * 9, mx = l.x0 * TILE + 40 + ((s + 0.5 + 0.42 * sin(a)) / N) * W, my = l.y0 * TILE + 26 + (0.5 + 0.34 * sin(a * 1.7 + s)) * H; if (mx - cx < -60 || mx - cx > G.ww + 60) continue;
    let ox = 0, oy = 0; if (p) { const dx = mx - p.x, dy = my - p.y + 30, d = Math.hypot(dx, dy) || 1; if (d < 110) { ox = (dx / d) * (110 - d) * 0.8; oy = (dy / d) * (110 - d) * 0.4; } } const dir = cos(a) >= 0 ? 1 : -1;
    for (let k = 0; k < 5; k++) { const x = round(mx + ox + (hash(s, k) - 0.5) * 52 + sin(t * 0.03 + k * 2) * 3), y = round(my + oy + (hash(k, s, 2) - 0.5) * 26 + sin(t * 0.021 + k * 1.4) * 2); if (y < l.y0 * TILE + 6 || y > (l.y1 + 1) * TILE - 6 || !wet(x, y) || !wet(x + dir * 8, y)) continue; const X = x - cx, Y = y - cy, w = ((t >> 3) + k) & 1; box(g, INK[3], X - 3, Y, 6, 2); box(g, INK[4], X - 2 + (dir > 0 ? 1 : 0), Y, 3, 1); box(g, INK[2], X + (dir > 0 ? -5 : 3), Y - (w ? 1 : 0), 2, 3); } } }
// over everyone: the face of it, one level the whole length, and the light that runs just under it
export function deepFace(g, l, cx, cy) { bells = l.bells; const q = areaOf(l, cx, cy), t = still.matches ? 0 : G.tick, y = q.y0; if (q.a >= q.b || y > G.wh || y < -14) return; const Y = l.y0 * TILE;
  // (a wall that stands in it cuts its face)
  const spans = []; for (let c = floor((q.a + cx) / TILE), s = null; c <= floor((q.b + cx) / TILE) + 1; c++) { const ok = c >= l.x0 && c <= l.x1 && c * TILE - cx < q.b && wet(c * TILE + 8, Y + 4) && wet(c * TILE + 8, Y - 4); if (ok && s === null) s = c; if (!ok && s !== null) { spans.push([max(q.a, s * TILE - cx), min(q.b, c * TILE - cx)]); s = null; } }
  for (const [a, b] of spans) { box(g, INK[4], a, y, b - a, 1); box(g, INK[3], a, y + 1, b - a, 1); box(g, INK[2], a, y + 2, b - a, 1);
    for (let i = floor((a + cx) / 26); i <= floor((b + cx) / 26); i++) { const X = i * 26 + 26 * frac(hash(i, 1) + t * 0.0012), k = sin(t * 0.03 + i * 1.9), w = 4 + floor(5 * hash(i, 2) + 2 * k), u = max(a, round(X) - cx), v = min(b, round(X) - cx + w); if (v > u && k > -0.5) box(g, INK[5], u, y, v - u, 1); }
    for (let i = floor((a + cx) / 44); i <= floor((b + cx) / 44); i++) for (let j = 0; j < 2; j++) { const X = i * 44 + 44 * hash(i, j, 4) + 9 * sin(t * 0.012 + i + j * 2), w = 7 + floor(9 * hash(j, i, 5)) + round(3 * sin(t * 0.02 + i * 3)), u = max(a, round(X) - cx), v = min(b, round(X) - cx + w); if (v > u) box(g, INK[3 - j], u, y + 4 + j * 4 + floor(3 * hash(i, j, 6)), v - u, 1); } } }

// ---------------------------------------------------------------- the net of light on the walls
// caustics: [x, y, w, h, k]: boxes of bare wall that a water lights from under; k 1 to 3, how strongly
const NW = 96, NH = 64, NF = 10, net = [];   // (the same net in every room of an area: kept from door to door, 250 KB of it, and let go with the area)
export const dropNet = () => { net.length = 0; };
function frameOf(i) { if (net[i]) return net[i]; const c = document.createElement('canvas'), g = c.getContext('2d'), n = 13, P = []; c.width = NW; c.height = NH; g.fillStyle = '#8cc4d2'; for (let k = 0; k < n; k++) { const a = (i / NF) * 6.2832 + hash(k, 1) * 6.2832; P.push([hash(k, 2) * NW + cos(a) * 6, hash(k, 3) * NH + sin(a) * 4]); }
  const ph = (i / NF) * 6.2832; for (let Y = 0; Y < NH; Y++) for (let X = 0; X < NW; X++) { const x = X + 4 * sin((Y / NH) * 12.566 + ph) + 2 * sin((Y / NH) * 25.13 + 1), y = Y + 3 * sin((X / NW) * 18.85 + ph); let d1 = 1e9, d2 = 1e9; for (const [px, py] of P) { let dx = abs(x - px) % NW, dy = abs(y - py) % NH; if (dx > NW / 2) dx = NW - dx; if (dy > NH / 2) dy = NH - dy; const d = dx * dx + dy * dy * 2.6; if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; } const e = Math.sqrt(d2) - Math.sqrt(d1), k = sin((X / NW) * 18.85 + (Y / NH) * 6.2832 + ph) + sin((Y / NH) * 12.566 - (X / NW) * 6.2832); if (e < 4 + k * 1.5) { g.globalAlpha = e < 1.5 + k * 0.8 ? 1 : 0.42; g.fillRect(X, Y, 1, 1); } } return (net[i] = c); }
export function caustics(g, L, cx, cy) { if (still.matches || !L || !L.length) return; const t = G.tick, i = floor(t / 9) % NF, img = frameOf(i), sx = floor(t * 0.12); g.save(); g.globalCompositeOperation = 'lighter';
  for (const [x, y, w, h, k = 2] of L) { const X = x - cx, Y = y - cy; if (X > G.ww || Y > G.wh || X + w < 0 || Y + h < 0) continue; g.globalAlpha = 0.05 + 0.045 * k; for (let v = y; v < y + h;) { const oy = ((v % NH) + NH) % NH, hh = min(NH - oy, y + h - v); for (let u = x; u < x + w;) { const ox = (((u + sx) % NW) + NW) % NW, ww = min(NW - ox, x + w - u); g.drawImage(img, ox, oy, ww, hh, u - cx, v - cy, ww, hh); u += ww; } v += hh; } } g.restore(); }
