// The Gallowswood's ledge kit. A kind is painted as a run of n tiles (16 px each) and cut into frames (l, m, c, a, r, s: see tools/art/plats.mjs), so
// features live INSIDE a tile (or repeat every 16 px) and the walking row (row 0) is always solid and quiet: bark, wood, stone or turf, never gold or red.
// Light from the upper right: lit top, dark foot. Under every ledge the shapes end blunt (no spikes, nothing hung at head height).
export * from '../keep/_plats_kit.mjs';
import { mk, rc, idx, hash, E, Z, Img } from '../keep/_plats_kit.mjs';
export const BK = E.bark, WD = E.wood, GR = E.grass, LF = E.leaf, EA = E.earth, ST = E.stone, IR = E.iron, WT = E.water, GL = E.glass, MS = E.mist, WX = E.wax, HL = E.hall, VG = E.verdigris, SK = E.sky;
export const OL = BK[0];
// the tone offset of a round bar by row fraction f (0 top .. 1 bottom): the top lit, the foot in shade
export const cylT = (f) => (f < 0.07 ? 1.5 : f < 0.22 ? 1.0 : f < 0.45 ? 0.3 : f < 0.7 ? -0.4 : f < 0.88 ? -1.1 : -1.7);
// a horizontal round bar (log, bough, beam) from x0 to x1, d tall, top row y0. o: seed, sh (x shift of the grain), fur (furrow chance), bot(x) -> last row allowed at x (rounds an end)
export function cylBand(img, x0, x1, y0, d, R, b, o = {}) {
  const seed = o.seed ?? 1, sh = o.sh ?? 0, fur = o.fur ?? 0.55;
  for (let j = 0; j < d; j++) for (let x = x0; x < x1; x++) {
    if (o.bot && j > 0 && j >= o.bot(x)) continue;
    let t = b + cylT(j / Math.max(1, d - 1)); const gx = x + sh;
    if (j >= 2 && j < d - 1 && (j * 5 + seed) % 4 === 0 && hash(gx >> 3, j, seed) < fur) t -= 0.9;
    if (j >= 1 && hash(gx >> 2, j >> 1, seed + 9) < 0.1) t -= 0.5; else if (j >= 1 && hash(gx >> 3, j, seed + 5) > 0.93) t += 0.4;
    img.px(x, y0 + j, o.hi !== null && t > R.length - 1.3 && (o.hi || R === BK) ? idx(o.hi || EA, 3.2 + (t - (R.length - 1.3)) * 1.7) : idx(R, t)); }
}
// a round bar at any angle, shaded as a cylinder lit from the upper right (cap: round ends). Clipped to the image.
export function tubeI(img, x0, y0, x1, y1, w, R, b, o = {}) {
  const hw = w / 2, dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 1, L = Math.sqrt(L2), nx = -dy / L, ny = dx / L, k = o.k ?? 2.5;
  for (let y = Math.floor(Math.min(y0, y1) - hw - 1); y <= Math.ceil(Math.max(y0, y1) + hw + 1); y++) for (let x = Math.floor(Math.min(x0, x1) - hw - 1); x <= Math.ceil(Math.max(x0, x1) + hw + 1); x++) {
    if (y < (o.minY ?? 0)) continue; const px = x + 0.5 - x0, py = y + 0.5 - y0; let t = (px * dx + py * dy) / L2; if ((t < 0 || t > 1) && !o.cap) continue; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const sx = px - dx * t, sy = py - dy * t, d = Math.hypot(sx, sy); if (d > hw) continue;
    const u = (sx * nx + sy * ny) / hw, z = Math.sqrt(Math.max(0, 1 - u * u)), br = nx * u * 0.6 - ny * u * 0.6 + z * 0.5; let tone = b + (br - 0.4) * k; if (o.f) tone = o.f(x, y, u, t, tone);
    img.px(x, y, idx(R, tone)); }
}
// an upright round post, light on the right
export function postI(img, x, y0, y1, w, R, b, o = {}) { for (let i = 0; i < w; i++) { const f = i / Math.max(1, w - 1), t = w <= 2 ? b : f < 0.2 ? b - 1.5 : f < 0.45 ? b - 0.4 : f < 0.7 ? b + 0.6 : f < 0.9 ? b + 1.3 : b + 0.2; for (let y = y0; y < y1; y++) img.px(x + i, y, idx(R, t - (o.grain && hash(i, y >> 2, o.seed || 1) < 0.18 ? 0.8 : 0))); } }
// rope lying along x on row y, two rows thick, a twist of two tones in 2 px steps
export const rope = (img, x0, x1, y, R = WD, b = 3) => { for (let x = x0; x < x1; x++) { const tw = (x >> 1) % 2; img.px(x, y, idx(R, b + (tw ? 0.8 : -0.2))); img.px(x, y + 1, idx(R, b + (tw ? -1 : -1.6))); } };
// a rope wrap round something: a diagonal band w wide, h tall, from (x, y)
export const wrapBand = (img, x, y, w, h, R = WD, b = 3) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, b + (((i + j) >> 1) % 2 ? 0.7 : -0.5) + (j === 0 ? 0.6 : j === h - 1 ? -1.1 : 0))); };
// moss on a lit face: a run along row y, shortening to the sides (never on row 0)
export const moss = (img, x, y, w) => { for (let i = 0; i < w; i++) { const d = i < 2 || i > w - 3 ? 1 : 2; for (let j = 0; j < d; j++) img.px(x + i, y + j, idx(GR, 2.4 + (j === 0 ? 1 : 0) + (i > w / 2 ? 0.4 : 0))); } };
// planks lying along x between y0 and y1 (exclusive): grain bands in whole runs, lit top row, dark foot row
export function boards(img, x0, x1, y0, y1, b = 2.4, o = {}) { const seed = o.seed ?? 1, H = y1 - y0, R = o.R || WD;
  for (let j = 0; j < H; j++) for (let x = x0; x < x1; x++) { const g = hash((x + (o.sh || 0)) >> 3, j + y0 * 3, seed); img.px(x, y0 + j, idx(R, b + (j === 0 ? 1 : 0) - (j === H - 1 && H > 2 ? 1.2 : 0) + (g < 0.2 && j > 0 && j < H - 1 ? -0.7 : g > 0.9 ? 0.5 : 0) + (o.t || 0))); } }
// the role of tile t: w e s c m  (mk gives it), helpers for symmetric ends
export const isEnd = (role) => role === 'w' || role === 'e' || role === 's';
export { mk, rc, idx, hash, E, Z, Img };
