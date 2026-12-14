// The Aqueduct's ledge kit: the Keep's mk / slab / fillR / rc / gl, plus water bands, iron eyes, rivets, moss and cylinders.
// Walking rows are always quiet stone, oak, iron or wet timber (never gold, red or a bright liquid); water and foam live BELOW the walking line.
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, gl, rc, idx, hash, E, Z, HP, Img } from '../keep/_plats_kit.mjs';
import { rng } from '../px.mjs';
export { rng };
export const ST = E.stone, DP = E.deep, WT = E.water, MS = E.mist, IC = E.ice, GR = E.grass, LF = E.leaf, WX = E.wax, MB = E.marble, IR = E.iron, WD = E.wood, BK = E.bark, VG = E.verdigris, BZ = E.bronze, RU = Z.rust, RG = Z.ragB, DT = Z.dirt, GM = Z.gambeson;
export const TOPS = [6, 5, 4.4, 3.6, 3];                      // a stone walking slab: pale row, a step under, then the shaded face
export const TOPW = [4.6, 4, 3.4, 2.6, 1.4];                  // a black-oak walking slab
export const joint = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : 0);
// flat water bands in a box: one tone per row, a crisp pale row on top, short broken glints
export function wband(img, x0, x1, y0, h, seed = 1) {
  const rows = [1, 2, 1, 1, 2, 2, 1, 2];
  for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) img.px(x, y0 + j, j === 0 ? IC[3] : idx(WT, rows[j % rows.length]));
  const r = rng(seed * 7 + x0); for (let j = 2; j < h; j += 3) { let x = x0 + Math.floor(r() * 5); while (x < x1 - 2) { const L = 2 + Math.floor(r() * 3); for (let i = 0; i < L && x + i < x1; i++) img.px(x + i, y0 + j, idx(IC, 2)); x += L + 4 + Math.floor(r() * 6); } }
}
// chain eyes: two iron lugs where the chains meet the ledge (the chain tiles stand at x + 2 and W - 6, 4 px wide)
export const eyes = (img, W, y = 1, R = IR) => { for (const x of [2, W - 6]) { rc(img, x, y, 4, 3, R[3]); img.px(x + 1, y, R[5]); img.px(x + 2, y, R[5]); img.px(x + 1, y + 1, R[0]); img.px(x + 2, y + 1, R[0]); img.px(x, y + 2, R[1]); img.px(x + 3, y + 2, R[2]); } };
// the eyes for a single tile (chains at x 2 and x 10)
export const eyes1 = (img, y = 1, R = IR) => { for (const x of [2, 10]) { rc(img, x, y, 4, 3, R[3]); img.px(x + 1, y, R[5]); img.px(x + 2, y, R[5]); img.px(x + 1, y + 1, R[0]); img.px(x + 2, y + 1, R[0]); img.px(x, y + 2, R[1]); img.px(x + 3, y + 2, R[2]); } };
export const eyeSet = (img, n, W, y = 1, R = IR) => (n === 1 ? eyes1(img, y, R) : eyes(img, W, y, R));
// a rivet head (2 x 2), lit from the upper right
export const bolt = (img, x, y, R = IR, b = 4) => { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 1)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); };
// a horizontal cylinder (pipe, log, rod) from x0 to x1, d tall: bright a quarter down, the lower side in shade
export const cylH = (img, x0, x1, y0, d, R, b) => { for (let j = 0; j < d; j++) { const f = j / Math.max(1, d - 1), t = f < 0.12 ? b + 1.4 : f < 0.34 ? b + 2 : f < 0.6 ? b + 0.6 : f < 0.85 ? b - 0.8 : b - 1.8; for (let x = x0; x < x1; x++) img.px(x, y0 + j, idx(R, t)); } };
// a vertical cylinder: light to the right of centre
export const cylV = (img, x0, y0, w, h, R, b) => { for (let i = 0; i < w; i++) { const f = i / Math.max(1, w - 1), t = f < 0.15 ? b - 1.6 : f < 0.4 ? b - 0.4 : f < 0.65 ? b + 1 : f < 0.85 ? b + 2 : b + 0.6; for (let y = y0; y < y0 + h; y++) img.px(x0 + i, y, idx(R, t)); } };
// a patch of moss on a lit face: a run along row y, shortening to either side
export const moss = (img, x, y, w) => { for (let i = 0; i < w; i++) { const d = i < 2 || i > w - 3 ? 1 : 2; for (let j = 0; j < d; j++) img.px(x + i, y + j, idx(GR, 2.6 + (j === 0 ? 1 : 0) + (i > w / 2 ? 0.4 : 0))); } };
// a dripping thread: dark core, a bead at the foot
export const drip = (img, x, y, len, R = ST, t = 1.6) => { for (let j = 0; j < len; j++) img.px(x, y + j, idx(R, t)); img.px(x, y + len, IC[3]); };
export { mk, slab, fillR, gl, rc, idx, hash, E, Z, HP, Img };
