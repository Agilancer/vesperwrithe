// The Cloister's scenery kit: the Keep's shared painters plus marble, moss, vines and blossom helpers.
export * from '../keep/_scenery_kit.mjs';
import { E, hash, idx, Img } from '../keep/_scenery_kit.mjs';
import { up, dn, over } from '../deco/_brush.mjs';
export { up, dn, over };
export const M = E.marble, BZ = E.bronze, VG = E.verdigris, GR = E.grass, LV = E.leaf, WT = E.water;
// veins in marble: thin wandering lines one tone darker, over what is already painted (never on empty pixels)
export function veins(img, x0, y0, w, h, seed, n = 2, d = 1) {
  for (let k = 0; k < n; k++) { let x = x0 + hash(k, seed, 1) * w, y = y0 + hash(k, seed, 2) * h * 0.25; const dx = (hash(k, seed, 3) - 0.5) * 1.3;
    for (let s = 0; s < h * 1.2; s++) { y += 0.75; x += dx + (hash(s >> 2, k, seed) - 0.5) * 0.8; const X = Math.round(x), Y = Math.round(y); if (X < x0 || X >= x0 + w || Y >= y0 + h) break; if (img.a(X, Y)) img.px(X, Y, dn(img.get(X, Y), d)); } } }
// moss over what is painted, in 2x2 clumps, thickest toward the bottom edge of the rect and on the shaded west side
export function moss(img, x0, y0, w, h, seed = 1, k = 0.5) {
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { if (!img.a(x, y)) continue; const v = (y - y0) / h, u = (x - x0) / w, p = hash(x >> 1, y >> 1, seed);
    if (p < k * (v * v * 0.9 + (1 - u) * 0.25)) img.px(x, y, GR[p < k * 0.2 ? 4 : p < k * 0.5 ? 3 : 2]); } }
// a leaf: a 2 x 2 lit cluster of tone t with a dark underside
export function lf(img, x, y, t = 4, R = GR) { img.px(x, y, idx(R, t)); img.px(x + 1, y, idx(R, t + 1)); img.px(x, y + 1, idx(R, t - 1)); img.px(x + 1, y + 1, idx(R, t)); }
// a pointed blade (grass / iris leaf) from (x, y) leaning dx over len rows, going up
export function blade(img, x, y, len, dx, R = GR, b = 4, w = 2) { for (let j = 0; j < len; j++) { const v = j / len, X = Math.round(x + dx * v * v * len * 0.5), ww = w > 1 && v < 0.7 ? w : 1; for (let i = 0; i < ww; i++) img.px(X + i, y - j, idx(R, b + (i === ww - 1 && ww > 1 ? 1 : 0) - (v < 0.15 ? 1 : 0))); } }
// a flower head: a 3 x 3 / 4 x 4 blob of petals with a lit upper right and a pale heart; R is the petal ramp
export function bloom(img, x, y, R, b, r = 2) { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { if (i * i + j * j > r * r + 1) continue; img.px(x + i, y + j, idx(R, b + (i - j > r * 0.8 ? 1 : i - j < -r * 0.8 ? -1 : 0))); } if (r >= 2) img.px(x, y, E.gold[3]); }
export const TC = E.hall;
// a clay pot (terracotta from the earth/wood ramps): rim, body tapering to the foot; cx centre, y top, w rim width, h height
export function pot(img, cx, y, w, h, R = E.hall, b = 4) {
  for (let j = 0; j < h; j++) { const v = j / h, hw = j < 3 ? w / 2 : (w / 2) * (0.82 - v * 0.22 + 0.08); for (let i = Math.round(-hw); i < Math.round(hw); i++) { const u = (i + hw) / (2 * hw); img.px(cx + i, y + j, idx(R, b + (u > 0.7 ? 1 : u < 0.22 ? -1 : 0) + (j < 3 ? (j === 0 ? 1 : 0) : 0) - (j === h - 1 ? 1 : 0))); } }
  img.hline(Math.round(cx - w / 2), Math.round(cx + w / 2) - 1, y + 2, idx(R, b - 2)); }
export const lerp = (a, b, t) => a + (b - a) * t;
