// The Menagerie's ledge kit (SURF builder). Built on the Keep's plats kit (mk, gl, rc, roleOf): row 0 is the walking line, always
// opaque, quiet and lit (a 2 px bevel), a dark lip under it. Every held ledge stands on supports that land on something inside their
// own frame: a corbel tapering back into the wall, an iron knee or an oak bracket bolted to a wall plate, a strut seated on a plate;
// the hanging ones carry the chains' eye plates at x 2..5 and W-6..W-3. Nothing points down. Anything but the plain body stands only
// in the frames l, c, r (x < 16, 32..47, >= 64 of the run of five) and s; the m and a frames carry the body alone, periodic in 16, so
// any frame joins any other. One light from the upper right. Outline ink: the hall's plum black. Palette as the surfaces' kit.
export * from '../keep/_plats_kit.mjs';
import { mk, gl, rc, roleOf, Img, hash, idx, E, Z } from '../keep/_plats_kit.mjs';
import { HERO as HP } from '../palette.mjs';
export { mk, gl, rc, roleOf, Img, hash, idx, E, Z };

export const GR = E.hall, LS = E.lampstone, DP = E.deep, IR = E.iron, RU = Z.rust, WD = E.wood, OC = Z.ragB, GB = Z.gambeson, FC = Z.fleshC,
  CP = E.carpet, GD = E.gold, GL = E.glass, LT = HP.leather, DT = Z.dirt, BK = E.bark, BZ = E.bronze, BN = Z.bone, OL = E.hall[0];
const RMAP = new Map(); for (const T of [E, Z, HP]) for (const R of Object.values(T)) if (Array.isArray(R)) R.forEach((c, i) => { if (!RMAP.has(c)) RMAP.set(c, [R, i]); });
export const rampOf = (c) => RMAP.get(c);
export const P = (img, x, y, R, t) => img.px(x, y, idx(R, t));
export const lift = (img, x, y, d) => { const e = rampOf(img.get(x, y)); if (e) img.px(x, y, e[0][Math.max(0, Math.min(e[0].length - 1, e[1] + Math.round(d)))]); };
// frames a support may stand in, and where in its tile it stands (a px clear of the inner edges, for the outline)
export const sup = (r) => r === 'w' || r === 'e' || r === 'c' || r === 's';
export const sx = (x0, r) => (r === 'w' ? x0 + 6 : r === 'e' ? x0 + 9 : x0 + 8);
// the variant of a plain frame: m and a differ inside, never at their edges
export const alt = (t, n) => { const r = roleOf(t, n); return r === 'm' ? Math.floor(t / 2) % 2 : 2; };

// the walking line: a 2 px lit bevel at `top` of R, the lip under it at `lip`
export function bevel(img, W, R, top = 4.4, lip = 1.2, y = 0) { for (let x = 0; x < W; x++) { P(img, x, y, R, top); P(img, x, y + 1, R, top - 0.8); P(img, x, y + 2, R, lip); } }
// a run's ends: the west column a step down, the east lit, rows y0..y1
export function ends(img, W, y0, y1, d0 = -1, d1 = 0.6) { for (let y = y0; y < y1; y++) { lift(img, 0, y, d0); if (img.get(W - 1, y)) lift(img, W - 1, y, d1); } }
// a plank face along the run (rows y0..y1): tone b, grain dashes fixed in each 16 so frames join; f(x, y) extra tone
export function boardFace(img, W, y0, y1, R, b, seed = 1, f) {
  for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const i = x & 15, j = y - y0, g = hash(j, i >> 2, seed) < 0.35 && (i + j * 3) % 7 < 4 && j > 0 && j < y1 - y0 - 1;
    P(img, x, y, R, b + (j === 0 ? 0.8 : j === y1 - y0 - 1 ? -1 : 0) - (g ? 0.7 : 0) + (f ? f(x, y) || 0 : 0)); }
}
// a gritstone face (rows y0..y1) at tone b of R: pillow lenses periodic in 16, quartz grains as 2 px clusters
export function gritFace(img, W, y0, y1, R, b, seed = 1) {
  for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const i = x & 15, f = Math.cos((6.2832 * i) / 16 + y * 0.5 + seed) + 0.4 * Math.cos((6.2832 * i) / 8 - y * 0.9 + seed * 2);
    P(img, x, y, R, b + (f > 0.95 ? 0.7 : f < -1 ? -0.7 : 0)); }
  for (let y = y0 + 1; y < y1 - 1; y++) for (let x = 0; x < W - 1; x++) { const i = x & 15; if (i < 15 && hash(i, y, seed + 9) < 0.03) { lift(img, x, y, 1); lift(img, x + 1, y, 1); lift(img, x, y + 1, -1); } }
}
// a corbel tapering back into the wall from the soffit at y (h rows, wTop to wBot): lit east, dark west, its foot in its own shadow
export function corbel(img, cx, y, h, wTop, wBot, R, b, o = {}) {
  for (let j = 0; j < h; j++) { const u = j / Math.max(1, h - 1), k = Math.sqrt(Math.max(0, 1 - u * u)), hw = wBot / 2 + ((wTop - wBot) / 2) * k, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { let t = b - Math.max(0, u - 0.5) * 1.8 - (j === h - 1 ? 0.6 : 0) - (j === 0 ? 0.8 : 0); if (x === x1 - 1 && j > 0) t += 0.8; else if (x === x0) t -= 0.6;
      if (o.f) t += o.f(x - cx, j) || 0; P(img, x, y + j, o.R2 && o.g && o.g(x - cx, j) ? o.R2 : R, t); } }
}
// a wall plate under a support (w x h at x, y): a flat iron or timber pad on the wall, its bolts, lit on its top and east
export function plate(img, x, y, w, h, R, b, bolts = true) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(img, x + i, y + j, R, j === 0 ? b + 1 : i === w - 1 ? b + 0.6 : i === 0 || j === h - 1 ? b - 0.8 : b);
  if (bolts) for (const i of [1, w - 2]) { P(img, x + i, y + (h >> 1), IR, 4.4); } }
// an iron knee: a flat bar down from the soffit and a diagonal back up to it, both seated on a plate (x0 the bar, d the side the
// diagonal leans to), rows y..y+h; the plate under it
export function knee(img, x, y, h, d = 1, R = IR, b = 2.6) {
  for (let j = 0; j < h; j++) { P(img, x, y + j, R, b - 0.6); P(img, x + 1, y + j, R, b + 0.8); }
  for (let j = 0; j < h - 2; j++) { const xx = x + d * (h - 2 - j) * 0.6 + (d > 0 ? 2 : -1); P(img, Math.round(xx), y + j, R, b); P(img, Math.round(xx) + 1, y + j, R, b + (d > 0 ? 1 : 0.4)); }
}
// the eye plates the chains run into, at x 2..5 and W-6..W-3, set just under the walking row
export function eyes(img, W, y = 1) { for (const x of [2, W - 6]) { rc(img, x, y, 4, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : (i === 3 || j === 0) ? 4 : 3]); rc(img, x + 1, y + 1, 2, 2, IR[0]); img.px(x + 2, y + 2, IR[2]); } }
export function rivet(img, x, y, R = IR, b = 3) { P(img, x, y, R, b); P(img, x + 1, y, R, b + 1.4); P(img, x, y + 1, R, b - 1); P(img, x + 1, y + 1, R, b); }
// iron strap across rows y0..y1 at x (w px): lit east, a rivet
export function band(img, x, y0, y1, w = 3, R = IR, b = 2.4) { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) P(img, x + i, y, R, i === w - 1 ? b + 1 : i === 0 ? b - 0.6 : b + (y === y0 ? 1 : 0)); }
// a backplate on the wall behind a support's foot (cx, from y0 to y1): wider than the foot, its lower corners clipped, its bolts
// below the foot; drawn first, so the support stands in front of it and the plate shows round and under its foot
export function backplate(img, cx, y0, y1, w, R = IR, b = 2) { const x0 = cx - (w >> 1);
  for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) { if (y === y1 - 1 && (i === 0 || i === w - 1)) continue; P(img, x0 + i, y, R, y === y1 - 1 ? b - 0.8 : i === w - 1 ? b + 0.8 : i === 0 ? b - 0.6 : b); }
  P(img, x0 + 1, y1 - 2, IR, 4.4); P(img, x0 + w - 2, y1 - 2, IR, 4.4); }
// the end frames and the single frame carry the support: f(x0, role, cx, d, t), d the way into the run (+1 at the west end, -1 at
// the east end, 0 alone); the middle frames carry the body alone, so any run repeats cleanly on 16
export const endsT = (T, f) => T((x0, r, t) => { if (r === 'w' || r === 'e' || r === 's') f(x0, r, sx(x0, r), r === 'w' ? 1 : r === 'e' ? -1 : 0, t); });
// the span of a bottom member in an end frame: the full frame alone, else a pixel in from the run's open side
export const span = (x0, r) => (r === 's' ? [x0, x0 + 16] : r === 'w' ? [x0, x0 + 15] : [x0 + 1, x0 + 16]);
// an upright (post, pole, plate) from y0 to y1 at x, w wide: its west edge in shade, its east edge lit
export function upright(img, x, y0, y1, w, R, b) { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) P(img, x + i, y, R, i === 0 ? b - 1 : i === w - 1 ? b + 1 : b); }
// a member along (sill, rail, plate) from x0 to x1 over rows y0..y1: its top lit, its foot dark, its east end lit
export function along(img, x0, x1, y0, y1, R, b) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) P(img, x, y, R, y === y0 ? b + 1 : y === y1 - 1 ? b - 1 : x === x1 - 1 ? b + 0.6 : x === x0 ? b - 0.6 : b); }
