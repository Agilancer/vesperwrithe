// The law of the Inverted Keep, as pure figures (src/turnwork.js works it; node reads it too: tools/check_turn.mjs). The castle's own things fall UP: its lamps stand on their
// chains and its furniture, which somebody has chained to the floor, floats at the end of them. A glass that is struck makes them all fall the way he does, till its sand has run.
import { TILE, T } from './rooms.js';
const { sin, cos, max, min, abs, sign, PI, floor } = Math, clamp = (v, a, b) => max(a, min(b, v));
export const DOWN = [0.24, 5.4], UP = [0.11, 2.9], TELL = 18, LIE = 20;   // how fast a thing gathers way each way and the most it comes to (px a tick); how long it trembles before it goes; how high a fallen lamp lies
// what the furniture is: [tiles wide, rows from its top to its feet]
export const GOODS = { table: [5, 2], bench: [3, 1], case: [3, 3], spinet: [5, 2], bed: [6, 2], bath: [4, 2], coffer: [3, 2], desk: [4, 2] };
export function looseOf(g, r) {
  const [w, h] = GOODS[g.look ??= 'table']; g.w ??= w; g.h = h; const cx = floor(g.x + g.w / 2); if (g.y2 === undefined) { let y = floor(g.y) + 1; while (y < r.h && ![T.SOLID, T.PLAT].includes(r.at(cx, y))) y++; g.y2 = y - h; } g.fl = g.y2 + h; g.u = g.y * TILE; g.v = 0; g.go = 0; g.over = 0;
}
export function standerOf(g) { g.w ??= 4; g.arc ??= 42; g.a = 0; g.va = 0; g.L = g.len * TILE; g.v = 0; g.go = 0; g.over = 0; }
export const headOf = (g) => [g.x * TILE + 8 + g.L * sin(g.a), g.y * TILE - g.L * cos(g.a)];
// one tick of a thing on its way from u to `to`; true as it fetches up
export function fall(g, k, to) { const d = to - g[k]; if (abs(d) < 0.01) { g.v = 0; return false; } const down = k === 'L' ? d < 0 : d > 0, [a, m] = down ? DOWN : UP; g.v = clamp(g.v + sign(d) * a, -m, m); if (sign(g.v) !== sign(d)) return false; if (abs(d) <= abs(g.v)) { g[k] = to; g.v = 0; return true; } g[k] += g.v; return false; }
// a lamp that stands on its chain leans toward him: slowly from upright, faster the farther it is over. Let alone it finds its way up again
export function lean(g, u) {
  const lim = (g.arc * PI) / 180, low = g.L < g.len * TILE - 1; if (low) { g.va *= 0.8; g.a += g.va; return; }
  g.va += u ? u * 0.00052 + sin(g.a) * 0.0002 : -g.a * 0.0011; g.va *= u ? 0.985 : 0.95; g.a += g.va; if (abs(g.a) > lim) { g.a = sign(g.a) * lim; g.va *= -0.18; } if (!u && abs(g.a) < 0.002 && abs(g.va) < 0.0004) g.a = g.va = 0;
}
