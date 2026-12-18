// The Foundry's ledge kit (SURF builder): the Keep's plats kit (mk, roleOf, gl, rc, fin) plus the foundry's own brushes. Row 0 is the
// walking line: always opaque, quiet, lit (a 2 px bevel), a 1 px dark lip under it, the body a step darker than any wall it crosses.
// Every held ledge stands on something that lands inside its own frame: a corbel tapering back into the wall, a bracket on a wall
// plate, a console bolted to a plate; or it hangs (eye plates at x 2..5 and W-6..W-3 for the room's iron chains). Nothing points
// down, nothing ends in air. Supports and marks stand only in the frames l, c, r (x < 16, 32..47, >= 64 of the run of five) and s;
// the m and a frames carry only the body (periodic in 16), so any frame joins any other. One light from the upper right.
// Outline ink: ENV.bronze[0].
export * from '../keep/_plats_kit.mjs';
import { mk, roleOf, gl, rc, Img, hash, idx, E, Z } from '../keep/_plats_kit.mjs';
import { HERO as H } from '../palette.mjs';
export { mk, roleOf, gl, rc, Img, hash, idx, E, Z, H };
export const OL = E.bronze[0];
// gritstone (corbels, slabs): plum-grey, lit to a moon grey
export const GS = [E.bronze[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4], Z.gambeson[1], Z.gambeson[2]];
export const IR = E.iron, BZ = E.bronze, OK = [E.bronze[0], E.wood[0], E.wood[1], E.wood[2], E.wood[3], E.wood[4]];
// every master colour knows its ramp, so a pixel can be moved along its own ramp
const RMAP = new Map(); for (const T of [E, Z, H]) for (const R of Object.values(T)) if (Array.isArray(R)) R.forEach((c, i) => { if (!RMAP.has(c)) RMAP.set(c, [R, i]); });
export const P = (img, x, y, R, t) => img.px(x, y, idx(R, t));
export const lift = (img, x, y, d) => { const c = img.get(x, y); if (!(c >>> 24)) return; const e = RMAP.get(c); if (e) img.px(x, y, e[0][Math.max(0, Math.min(e[0].length - 1, e[1] + Math.round(d)))]); };
export const sup = (r) => r === 'w' || r === 'e' || r === 'c' || r === 's';
// where a support stands in its frame (its centre), kept a pixel clear of the frame's inner edges
export const sx = (x0, r) => (r === 'w' ? x0 + 7 : r === 'e' ? x0 + 8 : x0 + 8);
// a variant number for the body (m and a frames differ; c and s their own)
export const variant = (t, n) => { const r = roleOf(t, n); return r === 'c' || r === 's' ? 2 : r === 'w' || r === 'e' ? 0 : Math.floor(t / 2) % 2; };

// the walking line: a 2 px lit bevel of R at `top`, a dark lip on row 2 (o.lip), the west end a step down, the east end a step up
export function bevel(img, W, R, top = 5, o = {}) { for (let x = 0; x < W; x++) { P(img, x, 0, R, top - (x === 0 ? 0.6 : 0)); P(img, x, 1, R, top - 0.8 - (x === 0 ? 1 : 0) + (x === W - 1 ? 0.4 : 0)); if (o.lip !== false) P(img, x, 2, o.lipR ?? R, o.lip ?? top - 3); } }
// fill rows y0..y1 of x0..x1 with R at f(x, y) (a number) or b
export function body(img, x0, x1, y0, y1, R, f) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) P(img, x, y, R, typeof f === 'function' ? f(x, y) : f); }
// the run's ends, rows y0..y1: the west column a step darker, the east column a step lit (each end its own)
export function ends(img, W, y0, y1, d0 = -1, d1 = 0.7) { for (let y = y0; y < y1; y++) { lift(img, 0, y, d0); lift(img, W - 1, y, d1); } }
// a tapered corbel under the soffit at row y: h rows, its half-width easing from wTop/2 to wBot/2 along a quarter round, lit east,
// dark west, the first row in the ledge's shadow, the last row its own shadow; flat at its foot (it runs back into the wall there)
export function corbel(img, cx, y, h, wTop, wBot, R, b, o = {}) {
  for (let j = 0; j < h; j++) { const u = j / Math.max(1, h - 1), k = o.lin ? 1 - u : o.ogee ? 1 - (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u)) : Math.sqrt(Math.max(0, 1 - u * u)), hw = wBot / 2 + ((wTop - wBot) / 2) * k, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { let t = b - Math.max(0, u - 0.5) * 1.6 - (j === h - 1 ? 0.6 : 0); if (j === 0) t -= 0.8; else if (x === x1 - 1) t += 0.8; else if (x === x0) t -= 0.6;
      if (o.f) t += o.f(x - cx, j) || 0; P(img, x, y + j, R, t); } }
}
// a stepped corbel of courses (brick or stone) centred on cx: each course narrower, its top row in the shadow of the one above, lit east;
// o.joint(i, s) true for a joint pixel (in JR at jt)
export function stepCorbel(img, cx, y, R, b, widths, sh, o = {}) {
  widths.forEach((w, s) => { const x0 = cx - (w >> 1);
    for (let j = 0; j < sh; j++) for (let i = 0; i < w; i++) { let t = b - s * 0.3; if (j === 0) t -= 0.9; else if (j === sh - 1) t -= 0.5; if (i === w - 1 && j > 0) t += 0.7; else if (i === 0 && j > 0) t -= 0.5;
      if (o.joint && o.joint(i, s, j)) { P(img, x0 + i, y + s * sh + j, o.JR ?? R, o.jt ?? 1); continue; } P(img, x0 + i, y + s * sh + j, R, t); } });
}
// a wall plate (an upright flat bolted to the wall), x0..x0+w, rows y0..y1: lit east, dark west, a bolt near its foot and its head
export function wallPlate(img, x0, w, y0, y1, R = IR, b = 2) {
  for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) P(img, x0 + i, y, R, b + (i === w - 1 ? 0.8 : i === 0 ? -0.7 : 0) + (y === y1 - 1 ? -0.8 : 0));
  for (const by of [y0 + 2, y1 - 4]) { P(img, x0 + (w >> 1) - 1, by, R, b + 1.6); P(img, x0 + (w >> 1), by, R, b + 2.2); P(img, x0 + (w >> 1) - 1, by + 1, R, b - 0.8); P(img, x0 + (w >> 1), by + 1, R, b); }
}
// a bolt head 2 x 2, lit upper right
export function bolt(img, x, y, R = IR, b = 3) { P(img, x, y, R, b + 0.6); P(img, x + 1, y, R, b + 1.4); P(img, x, y + 1, R, b - 1); P(img, x + 1, y + 1, R, b); }
// the eye plates the room's chains run into, at x 2..5 and W-6..W-3, set just under the walking row
export function eyes(img, W, y = 1) { for (const x of [2, W - 6]) { rc(img, x, y, 4, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : (i === 3 || j === 0) ? 4 : 3]); rc(img, x + 1, y + 1, 2, 2, IR[0]); img.px(x + 2, y + 2, IR[2]); } }
// oak along a body: long grain lines periodic in 16 (so frames join), a check now and then in the c / s / end frames only
export function oakGrain(img, x0, x1, y0, y1, seed = 1, d = -0.8) {
  for (let y = y0; y < y1; y++) { const ph = hash(y, 1, seed) * 16, on = hash(y, 2, seed) < 0.45; if (!on) continue;
    for (let x = x0; x < x1; x++) { const i = (x + ph) & 15; if (i < 9 + Math.floor(hash(y, 3, seed) * 5)) lift(img, x, y, d); } }
}
// a footing pad (stone or iron) on the bottom rows: x0..x0+w, its top lit, its west end dark; the thing it carries lands on it
export function pad(img, x0, w, y0, y1, R, b) { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) P(img, x0 + i, y, R, b + (y === y0 ? 1 : 0) + (i === w - 1 ? 0.6 : i === 0 ? -0.6 : 0) - (y === y1 - 1 ? 0.6 : 0)); }
// an iron shelf bracket drawn in profile at a ledge's end: a wall plate (3 wide) down to the bottom row at px, an arm under the ledge
// reaching `reach` toward dir (+1 east, -1 west), a diagonal strut from the plate's foot up into the arm's end; rivets on the plate
export function shelfBracket(img, px, top, bot, reach, dir, R, b = 2.4) {
  for (let y = top; y < bot; y++) for (let i = 0; i < 3; i++) P(img, px + i, y, R, b + (i === 2 ? 0.8 : i === 0 ? -0.6 : 0) - (y === bot - 1 ? 0.6 : 0));
  const x0 = dir > 0 ? px + 3 : px - 1;
  for (let k = 0; k < reach; k++) { P(img, x0 + dir * k, top, R, b + 1); P(img, x0 + dir * k, top + 1, R, b - 0.6); }
  const sy = bot - 3, n = sy - (top + 2);
  for (let k = 0; k <= n; k++) { const x = x0 + dir * Math.round((reach - 2) * (k / n)), y = sy - k; P(img, x, y, R, b + 0.4); P(img, x + dir, y, R, b - 0.6); }
  for (const y of [top + 3, bot - 5]) { P(img, px + 1, y, R, b + 1.6); P(img, px + 1, y + 1, R, b - 1); }
}
