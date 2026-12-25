// The Carnival of Ash's machines, as pure figures: what a slack rope does under him, where the horses are, where the cannon throws him. Read by the game (src/fairwork.js),
// by the rooms' painter (tools/art/phobos/carnival.mjs) and by the checker (tools/check_fair.mjs).
import { TILE } from './rooms.js';
const { sin, cos, max, min, PI, round, sqrt, abs } = Math, clamp = (v, a, b) => max(a, min(b, v));
// ---- the rope: { x0, x1, y, y2 = y, sag = 5 }: from the left edge of column x0 to the left edge of column x1, made fast at row y (and y2). How far it goes down under him is g.dip (px)
export function ropeOf(g) { g.y2 ??= g.y; g.sag ??= max(3, round((g.x1 - g.x0) * 0.4)); g.at = undefined; g.give = 6 + (g.x1 - g.x0) * 0.35; }
export function ropeY(g, x) {
  const u = clamp((x / TILE - g.x0) / (g.x1 - g.x0), 0, 1), c = g.at, slack = (g.y + (g.y2 - g.y) * u) * TILE + g.sag * 4 * u * (1 - u); if (c === undefined || !g.dip) return slack;
  return slack + g.dip * (u < c ? u / c : (1 - u) / (1 - c)) * min(1, 0.3 + 2.8 * c * (1 - c));   // (hard by a post it hardly gives at all)
}
// ---- the roundabout: { x, y, reach, n = 6, T = 960, dir = 1, bob = 6 }: n horses round a post at column x, their saddles about row y, reach tiles out. Near ones pass before the far
export function horsesOf(g) { g.n ??= 6; g.T ??= 960; g.dir ??= 1; g.bob ??= 6; g.w = 2.5; g.zs = []; }
export function horses(g) { return Array.from({ length: g.n }, (_, k) => { const a = (g.dir * 2 * PI * g.t) / g.T + (2 * PI * k) / g.n; g.zs[k] = sin(a); return [g.x * TILE + g.reach * TILE * cos(a) - g.w * 8, g.y * TILE + g.bob * sin((2 * PI * g.t) / 150 + k * 2.1)]; }); }
// ---- the cannon: { x, y, to: [column, row], over: row }: his feet in the breech at x, y; he comes down at `to`, and at the top of it his feet pass row `over`
export const PULL = 0.16, MUZZLE = [34, 52];   // how he falls while the shot is on him; the mouth of it, off his feet
export function shotOf(g) {
  const s = g.to[0] > g.x ? 1 : -1, x0 = g.x * TILE + 8 + s * MUZZLE[0], y0 = g.y * TILE - MUZZLE[1], x1 = g.to[0] * TILE + 8, y1 = g.to[1] * TILE, top = g.over * TILE, up = sqrt(2 * PULL * max(8, y0 - top)), n1 = up / PULL, n2 = sqrt((2 * max(1, y1 - top)) / PULL), n = n1 + n2;
  return { s, x0, y0, vx: (x1 - x0) / n, up, n: round(n), at: (t) => [x0 + ((x1 - x0) / n) * t, y0 - up * t + 0.5 * PULL * t * t, PULL * t - up] };
}
// ---- the striker: { x, y, top, need = 5 }: the pad at column x on the floor of row y; its bell hangs at row `top`. A kick from `need` tiles over it rings it
export const FALLS = 0.2, WAIT = 12;   // how the weight falls; the ticks between his boot and its going up
export function weightAt(g) {   // how high it is, px over its rest, k ticks after the kick (g.pow: 0 to 1 of the way up)
  const H = (g.y - g.top) * TILE - 40, v = sqrt(2 * FALLS * H * g.pow), k = g.t - g.k0 - WAIT; return k < 0 ? 0 : max(0, v * k - 0.5 * FALLS * k * k);
}
export const flightOf = (g) => WAIT + (2 * sqrt(2 * FALLS * ((g.y - g.top) * TILE - 40) * g.pow)) / FALLS;
export const powerOf = (g, fell) => clamp((fell / TILE) / (g.need ?? 5), 0.3, 1);
// ---- the great wheel is src/gindefs.js's own `wheel`, with look: 'great'
export const near = (a, b, d) => abs(a - b) < d;
