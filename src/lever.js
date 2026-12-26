// The lifts he works himself: a `lift` in src/gins.js with
//   stops [rows, the lowest first]   where its deck comes to rest
//   call  a column, or one a stop    where the lever stands that calls it to that floor
// On the deck UP and DOWN are its lever: a storey at a time, and on again as long as it is held; pressed on the way, it goes a storey farther, or turns back. It stays where he
// leaves it. A lever at each landing calls it (UP, or a blow), and with nobody on it it comes at more than twice the pace. When he comes into the room it waits at the floor he comes in by.
// Pictures: the `cars` pack (tools/art/packs/cars.mjs).
import { G, overlap } from './state.js';
import { TILE } from './rooms.js';
import { ART, draw } from './assets.js';
import { held, pressed } from './input.js';
import { sfx } from './audio.js';
import { teach } from './magic.js';
const { abs, max, min, round, ceil } = Math, ON = 16, ease = (u) => u * u * (3 - 2 * u);
const goOf = (g, i) => (g.trav * (g.stops[i] - g.stops[0])) / (g.stops[g.stops.length - 1] - g.stops[0]);
export const liftTo = (g, i) => { g.at = i; g.go = goOf(g, i); g.leg = null; g.here = 1; };   // there at once
function send(g, i, empty) { if (i < 0 || i >= g.stops.length || (i === g.at && !g.leg)) return false; const b = goOf(g, i), n = max(26, round(abs(b - g.go) * (empty ? 0.42 : 1) + 16)); g.leg = { a: g.go, b, t: 0, n }; g.at = i; g.arm = sign(b - g.go); return true; }
const sign = (v) => (v > 0 ? 1 : v < 0 ? -1 : 0);
export function workLift(g, ridden, p) {
  if (!g.here) { let b = 0; g.stops.forEach((y, i) => { if (abs(y * TILE - p.y) < abs(g.stops[b] * TILE - p.y)) b = i; }); liftTo(g, b); }
  const L = g.leg; if (L) { L.t++; g.go = L.a + (L.b - L.a) * ease(min(1, L.t / L.n)); if (L.t % 40 === 1) sfx('chainrun'); if (L.t >= L.n) { g.go = L.b; g.leg = null; g.arm = 0; g.rest = 0; g.dv = 0.8; sfx('clank'); } } else g.rest = (g.rest || 0) + 1;
  const way = ridden && !p.dead && !G.cine && !G.cut ? (held.up ? 1 : held.down && !held.jump ? -1 : 0) : 0, fresh = way && way !== g.hand; g.hand = way; if (!ridden) return;
  if (fresh ? send(g, g.at + way) : way && !g.leg && g.rest > ON && send(g, g.at + way)) sfx('lever');
  if (!G.msg) teach('lever', 'UP AND DOWN WORK THE LIFT, A FLOOR AT A TIME. HOLD, AND IT GOES ON. THE LEVER ON A LANDING CALLS IT.');
}
const post = (g, i) => [g.call[i] * TILE + 8, ceil(g.stops[i] - 0.01) * TILE];
export function callLift(g, p, ab, live) {
  if (!live) return; for (let i = 0; i < g.stops.length; i++) {
    const [x, y] = post(g, i); if (abs(p.x - x) > 60 || abs(p.y - y) > 70 || (i === g.at)) continue;
    if (ab && p.atk && g.hitBy !== p.atk && overlap(ab, [x - 8, y - 38, 20, 34])) { g.hitBy = p.atk; if (send(g, i, 1)) sfx('lever'); }
    if (abs(p.x - x) > 18 || abs(p.y - y) > 8 || !p.onGround || p.atk || G.rite || G.cine || G.cut || p.gin) continue;
    G.prompt = { x, y: y - 48, text: '↑ CALL THE LIFT' }; if (pressed.up && send(g, i, 1)) sfx('lever');
  }
}
const pic = (c, n, x, y) => { if (!ART.atlases.cars?.frames[n]) return false; draw(c, 'cars', n, x, y); return true; };
// what stands on the deck: behind it the frame, before it (front) the lever
export function drawCar(c, g, x, y, w, front) { if (front) pic(c, 'lever_' + (1 + (g.leg ? g.arm : 0)), x + w * TILE - 12, y); else pic(c, `car_${g.skin}_${w}`, x, y); }
export function drawCalls(c, g, cx, cy) { for (let i = 0; i < g.stops.length; i++) { const [x, y] = post(g, i), X = round(x) - cx, Y = y - cy; if (X > -20 && X < G.ww + 20 && Y > 0 && Y < G.wh + 50) pic(c, 'lever_' + (g.at === i ? (g.leg ? 2 : 1) : 0), X, Y); } }
