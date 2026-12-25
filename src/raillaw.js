// The Whispering Mines' rails, as pure figures: where a cart's track runs, and where on it a cart stands. Read by the game (src/minework.js), by the room's
// painter, who lays the very same rails (tools/art/phobos/mines.mjs), and by the checker (tools/check_mines.mjs).
//   cart  { path: [[x, y], ...], forks: [{ at, lever: [x, y], path: [[x, y], ...] }], w, max }     tiles; y the row whose top the rails lie on. A point [x, y, 'leap'] is
//         flown to from the one before it: the rails are gone between them. A fork leaves the line at its point `at` and has a way of its own from there to its end
import { TILE } from './rooms.js';
const { abs, hypot, atan2, sign } = Math;
export const TUB = 6;   // the tub's own floor over the rails, px: low enough to be stepped into from beside it
// one line of rail: its pieces, each { x0, y0, x1, y1, s0, L, leap }
export function lineOfRail(pts) {
  let s = 0; const S = []; for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d, how] = pts[i], x0 = a * TILE, y0 = b * TILE, x1 = c * TILE, y1 = d * TILE, leap = how === 'leap', L = leap ? abs(x1 - x0) * 1.05 : hypot(x1 - x0, y1 - y0); S.push({ x0, y0, x1, y1, s0: s, L, leap, h: leap ? abs(x1 - x0) * 0.13 : 0, i }); s += L; }
  S.len = s; return S;
}
export function railsOf(g) { return [lineOfRail(g.path), ...(g.forks || []).map((f) => lineOfRail([...g.path.slice(0, f.at + 1), ...f.path]))]; }
// where a fork leaves the main line, px along it
export const forkAt = (R, f) => { const q = R[0].find((q) => q.i === f.at + 1); return q ? q.s0 : R[0].len; };
// the point s px along a line: x, y (px), tilt (the way its floor leans: -2 .. 2, 2 going down to the right), dip (how steeply it goes down the way it runs, -1 .. 1)
export function onRail(S, s) {
  let q = S[S.length - 1]; for (const a of S) if (s < a.s0 + a.L) { q = a; break; } const u = Math.max(0, Math.min(1, (s - q.s0) / q.L)), x = q.x0 + (q.x1 - q.x0) * u, y = q.y0 + (q.y1 - q.y0) * u - 4 * q.h * u * (1 - u);
  const run = q.x1 - q.x0, fall = q.y1 - q.y0 - 4 * q.h * (1 - 2 * u), a = atan2(fall * sign(run || 1), abs(run)), k = abs(a) < 0.14 ? 0 : abs(a) < 0.55 ? 1 : 2;
  return { x, y, tilt: k * sign(a), dip: q.leap ? 0 : fall / hypot(run, fall || 0) || 0, leap: q.leap, way: sign(run) || 1 };
}
// what a cart starts with (src/gindefs.js)
export function cartOf(g) { g.w = 3; g.max ??= 4.2; g.R = railsOf(g); g.line = 0; g.s = 0; g.v = 0; g.st = 'set'; g.at = onRail(g.R[0], 0); g.roll = 0; }
export const cartDeck = (g) => { g.at = onRail(g.R[g.line], g.s); return [g.at.x - 24, g.at.y - TUB]; };
// how fast a loose cart goes on: faster downhill, slower up (the endless chain under the sleepers never lets it stop), and on the flat it settles
export const roll = (g, v) => { const d = g.at.dip; return Math.max(1.6, Math.min(g.max, g.at.leap ? v : v + (d > 0.02 ? d * 0.085 : d < -0.02 ? d * 0.07 : (2.7 - v) * 0.006))); };
export const LOW = 46;   // how high over the rails the underside of a low timber hangs, px: he stands 60 in a tub, and 40 on one knee
// The man-engine: two rods that go up and down against one another all day, with steps on them. At each end of the stroke a step of one stands level with a step of
// the other: he changes over, and is carried up another stroke (or down one).   man { x, y, n, w = 2, gap = 1 }: the left rod's column, the row its lowest step rests at, how many steps it has
export const STROKE = 4, REST = 44, MOVE = 58;
export function manOf(g) { g.w ??= 2; g.gap ??= 1; g.n ??= 4; g.T = 2 * (REST + MOVE); }
export function manSteps(g) {
  const t = g.t % g.T, e = (u) => u * u * (3 - 2 * u), u = t < REST ? 0 : t < REST + MOVE ? e((t - REST) / MOVE) : t < 2 * REST + MOVE ? 1 : 1 - e((t - 2 * REST - MOVE) / MOVE), D = []; g.up = u;
  for (let k = 0; k < g.n; k++) D.push([g.x * TILE, (g.y - 2 * STROKE * k - STROKE * u) * TILE]); for (let k = 0; k < g.n - 1; k++) D.push([(g.x + g.w + g.gap) * TILE, (g.y - STROKE - 2 * STROKE * k - STROKE * (1 - u)) * TILE]); return D;
}
