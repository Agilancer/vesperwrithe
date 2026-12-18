// The Gallery of Mirrors ledge kit (SURF builder). Ledges are painted on the surfaces kit's canvas (a ramp and a tone per pixel, here
// not wrapping) and outlined in the deep ink (ENV.deep[0]) under the walking row. Rules every kind keeps:
//  - row 0 is the walking line: opaque, quiet, lit (a 2 px bevel), a 1 px dark lip under it, the body a step darker;
//  - the body repeats on 16 px, so the m and a frames (x 16..31, 48..63 of the run of five) are plain and any frame joins any other;
//  - a support stands only in an end frame (w, e) or in the single frame s, lands on the bottom row on something real (a wall plate,
//    a course, a block) and tapers or steps as it goes; nothing points down; the s frame is flat along its foot;
//  - a hanging kind has eye plates at x 2..5 and W-6..W-3 and a flat underside; one light from the upper right.
import { Cv, field, blot, line, poly, clus, rng, hash, E, Z, H, DP, MIR, BLU, SV, TN, LQ, VV, CRP, SKY, STN, WD, MB, IRN, HIR, CLD, BARK, SHEEN, LIME, PL } from './_surfaces_kit.mjs';
import { fin } from '../plats/_kit.mjs';
import { roleOf } from '../keep/_plats_kit.mjs';
export { Cv, field, blot, line, poly, clus, rng, hash, E, Z, H, DP, MIR, BLU, SV, TN, LQ, VV, CRP, SKY, STN, WD, MB, IRN, HIR, CLD, BARK, SHEEN, LIME, PL, roleOf };
export const OL = E.deep[0];
export const m = (a, n) => ((a % n) + n) % n;

// a ledge kind: paint(cv, L) with L = { n, W, h, T: [{ x0, r, t }], sup: the frames a support may stand in }
export function mkL(k, title, h, paint, o = {}) {
  return { k, title, h, ...o, run(n) { const W = n * 16, cv = new Cv(W, h, false), T = [];
    for (let t = 0; t < n; t++) T.push({ x0: t * 16, r: roleOf(t, n), t });
    paint(cv, { n, W, h, T, sup: T.filter((q) => q.r === 'w' || q.r === 'e' || q.r === 's') });
    return fin(cv.toImg(), OL); } };
}
// rows y0..y1-1 across x0..x1-1: R at tone t (a number or fn(x, y); null leaves the pixel alone)
export const rows = (cv, x0, x1, y0, y1, R, t) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const v = typeof t === 'function' ? t(x, y) : t; if (v !== null && v !== undefined) cv.set(x, y, R, v); } };
// the walking line: row 0 at t0, row 1 a step under it, the lip (row 2) dark
export const walk = (cv, W, R, t0 = 5, lip = 1, R2 = R) => { for (let x = 0; x < W; x++) { cv.set(x, 0, R, t0); cv.set(x, 1, R, t0 - 0.7); cv.set(x, 2, R2, lip); } };
// the run's ends, rows y0..y1-1: the west end a step darker, the east end lit (only where there is something)
export const endShade = (cv, W, y0, y1, d0 = -0.7, d1 = 0.5) => { for (let y = y0; y < y1; y++) { if (y > 0) cv.add(0, y, d0); cv.add(W - 1, y, d1); } };
// a wall plate centred on cx, rows y0..y0+h-1: lit along its top and east, two bolt heads (2 x 2, lit upper right) at its own places
export function plate(cv, cx, y0, w, h, R, b, bolts = true) {
  const x0 = cx - (w >> 1);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) cv.set(x0 + i, y0 + j, R, j === 0 ? b + 0.9 : i === w - 1 ? b + 0.5 : i === 0 || j === h - 1 ? b - 0.6 : b);
  if (bolts && w >= 7 && h >= 3) for (const bx of [x0 + 1, x0 + w - 3]) { cv.set(bx, y0 + 1, R, b + 1.6); cv.set(bx + 1, y0 + 1, R, b + 2.2); cv.set(bx, y0 + 2, R, b - 0.4); cv.set(bx + 1, y0 + 2, R, b + 0.6); }
}
// a tapering corbel centred on cx, rows y0..y0+h-1, its half-width running from wTop/2 to wBot/2 along a quarter round; lit east,
// dark west, its top row in the ledge's shadow, the foot row flat (o.f(dx, j) extra tone)
export function taper(cv, cx, y0, h, wTop, wBot, R, b, o = {}) {
  for (let j = 0; j < h; j++) { const u = j / Math.max(1, h - 1), k = Math.sqrt(Math.max(0, 1 - u * u)), hw = wBot / 2 + ((wTop - wBot) / 2) * k, xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    for (let x = xa; x < xb; x++) { let t = b - u * 0.8; if (j === 0) t -= 0.7; else if (j === h - 1) t -= 0.6; else if (x === xb - 1) t += 0.8; else if (x === xa) t -= 0.6; if (o.f) t += o.f(x - cx, j) || 0; cv.set(x, y0 + j, o.R2 && o.g && o.g(x - cx, j) ? o.R2 : R, t); } }
}
// the eye plates the room's chains run into, at x 2..5 and W-6..W-3, rows y..y+3: a ring lit upper right, its hole dark
export function eyes(cv, W, y = 1) {
  for (const x of [2, W - 6]) for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const hole = (i === 1 || i === 2) && (j === 1 || j === 2);
    cv.set(x + i, y + j, IRN, hole ? (i === 2 && j === 1 ? 1.4 : 0.4) : j === 0 || i === 3 ? 4 : i === 0 || j === 3 ? 1.6 : 3); }
}
// a 2 x 2 domed head (a bolt, a rivet, a silver boss) lit upper right
export const head = (cv, x, y, R, b) => { cv.set(x, y, R, b + 0.6); cv.set(x + 1, y, R, b + 1.4); cv.set(x, y + 1, R, b - 0.8); cv.set(x + 1, y + 1, R, b); };
// a crystal drop 2 x 2, or a pear 2 x 3 rounded at its foot (never a point)
export const drop = (cv, x, y, pear = false) => { cv.set(x, y, MIR, 2.4); cv.set(x + 1, y, MIR, 3.6); cv.set(x, y + 1, MIR, 1.6); cv.set(x + 1, y + 1, MIR, 2.8);
  if (pear) { cv.set(x, y + 2, MIR, 1.2); cv.set(x + 1, y + 2, MIR, 2); } };
