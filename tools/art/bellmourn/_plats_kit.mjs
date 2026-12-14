// Bellmourn's ledge kit: the Keep's plats kit (mk, slab, fillR, rc ...) plus the town's own bits: oak with grain, stone courses,
// iron straps and nails, rope, canvas stripes, chain eyes. The walking row is always quiet wood, stone, slate, clay or canvas
// (never gold or red); stripes, signs and bronze live BELOW it. Light from the upper right.
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, rc, idx, hash, E, Z } from '../keep/_plats_kit.mjs';
import { rng } from '../px.mjs';
export { rng };
export const WD = E.wood, BK = E.bark, IR = E.iron, HA = E.hall, ST = E.stone, DP = E.deep, EA = E.earth, GR = E.grass, LF = E.leaf, CP = E.carpet, GL = E.glass, BZ = E.bronze, WX = E.wax, MO = E.moon, VG = E.verdigris;
export const OLW = EA[0];
// planks lying along x from row y0 to y1 (exclusive): grain bands run in whole stretches, a lit top row and a dark foot row
export function planks(img, x0, x1, y0, y1, b = 2.6, o = {}) {
  const seed = o.seed ?? 1, R = o.R || WD, H = y1 - y0;
  for (let j = 0; j < H; j++) for (let x = x0; x < x1; x++) {
    const g = hash(((x + (o.sh || 0)) / (6 + (j % 3) * 4)) | 0, j + y0 * 3, seed); let t = b + (j === 0 ? 1 : 0) - (j === H - 1 && H > 2 ? 1.2 : 0) + (g < 0.2 && j > 0 && j < H - 1 ? -0.7 : g > 0.9 ? 0.5 : 0) + (o.t || 0);
    img.px(x, y0 + j, idx(R, t));
  }
  if (o.seams) for (const sx of o.seams) for (let j = 0; j < H; j++) img.px(sx, y0 + j, idx(R, b - 1.6));
}
// posts / uprights: x w wide from y0 to y1, light on the right
export function post(img, x, y0, y1, w = 3, b = 2.8, R = WD) { for (let i = 0; i < w; i++) { const f = i / Math.max(1, w - 1), t = w === 1 ? b : f < 0.34 ? b - 1.2 : f < 0.7 ? b : b + 1.1; for (let y = y0; y < y1; y++) img.px(x + i, y, idx(R, t + (hash(i, y >> 2, 5) < 0.12 ? -0.5 : 0))); } }
// dressed stone courses over x in [0, W) between y0 and y1, ch high, blocks 12..20 wide staggered by row
export function blocks(img, W, y0, y1, ch, b, o = {}) {
  const R = o.R || ST; let r = 0;
  for (let y = y0; y < y1; y += ch, r++) { const h = Math.min(ch, y1 - y), bw = o.bw || 16, off = (r % 2) * (bw >> 1);
    for (let j = 0; j < h; j++) for (let x = 0; x < W; x++) { const k = Math.floor((x + off) / bw), jx = (x + off) % bw === 0, hh = hash(k, r, o.seed || 3); let t = b + (hh - 0.5) * 0.9 + (j === 0 ? 0.8 : j === h - 1 ? -1.1 : 0) + ((x + off) % bw === bw - 1 ? 0.5 : 0); if (jx || (j === h - 1 && h > 3)) t = b - 2; img.px(x, y + j, idx(R, t)); } }
}
// a nail / rivet head: 2 x 1, light on the right
export const nail = (img, x, y, R = IR, b = 4) => { img.px(x, y, idx(R, b - 1.4)); img.px(x + 1, y, idx(R, b + 0.8)); };
// an iron strap running down x..x+w from y0 to y1 with a nail at each end
export function strap(img, x, y0, y1, w = 3) { for (let i = 0; i < w; i++) for (let y = y0; y < y1; y++) img.px(x + i, y, idx(IR, i === 0 ? 2.2 : i === w - 1 ? 4.4 : 3.2)); nail(img, x + (w >> 1) - 0, y0 + 1, IR, 5); nail(img, x + (w >> 1) - 0, y1 - 2, IR, 5); }
// the eyes the chains are made fast in (iron rings in a plate at each end)
export const eyes = (img, W, y = 1) => { for (const x of [2, W - 6]) { rc(img, x, y, 4, 3, IR[3]); img.px(x + 1, y, IR[5]); img.px(x + 2, y, IR[5]); img.px(x + 1, y + 1, IR[0]); img.px(x + 2, y + 1, IR[0]); img.px(x, y + 2, IR[2]); img.px(x + 3, y + 2, IR[1]); } };
// a rope run lying along x on row y (a twist: two tones in whole 2 px steps)
export const rope = (img, x0, x1, y, R = E.wax) => { for (let x = x0; x < x1; x++) { img.px(x, y, idx(R, (x >> 1) % 2 ? 1 : 0)); img.px(x, y + 1, idx(R, (x >> 1) % 2 ? 0 : 0)); } };
// canvas stripes under a walking row: two ramps in bands of w px (the cloth hangs in folds: every band has a lit side)
export function cloth(img, x0, x1, y0, y1, A, bA, B, bB, w = 4, foldW = 8) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const band = Math.floor(x / w) % 2, R = band ? B : A, b = band ? bB : bA, f = x % foldW; let t = b + (f < 2 ? -0.9 : f > foldW - 3 ? 0.8 : 0) - (y > y1 - 3 ? 0.4 : 0); img.px(x, y, idx(R, t)); } }
export { mk, slab, fillR, rc, idx, hash, E, Z };
