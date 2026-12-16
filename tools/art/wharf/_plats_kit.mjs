// Drowned Wharf ledge kit: the Keep's plats kit (mk, slab, fillR, rc, gl, roleOf ...) plus the wharf's own bits. Ledges are TIMBER,
// IRON AND ROPE: tarred deal, worn oak, bleached piles, iron grating and knees, clinker, copper on a hull's bottom. The walking row
// (y 0) is always one quiet lit tone of wood, stone or iron; the light is upper right (top row and east edges lit, west and feet dark);
// every ledge is held: a stub on a corbel, a knee bolted to the wall, a bracket on a wall plate, the water, or two chains.
// Frames are cut every 16 px and laid in any order, so nothing crosses a tile edge unless it repeats every 16.
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, rc, gl, idx, hash, E, Z, HP } from '../keep/_plats_kit.mjs';
export { mk, slab, fillR, rc, gl, idx, hash, E, Z, HP };

export const TAR = E.bark, WD = E.wood, GM = Z.gambeson, BL = Z.ragB, RG = Z.rag, IR = E.iron, RU = Z.rust, ST = E.stone, LF = E.leaf,
  GR = E.grass, SL = Z.flesh, BN = Z.bone, WA = E.water, CL = E.cloud, CU = HP.verdigris, EA = E.earth, DT = Z.dirt, DP = E.deep;
export const OL = E.water[0];                                   // the wharf's outline ink
export const P = (img, x, y, R, t) => img.px(x, y, idx(R, t));
export const h3 = (a, b, s) => hash(a, b, s);
// a support goes under the ends of a run, a lone tile, and the middle of an odd run
export const legRole = (role) => role !== 'm';
// a bolt or rivet head, 2 x 2, lit upper right
export const bolt = (img, x, y, R = IR, b = 3) => gl(img, x, y, 'ab|cd', { a: idx(R, b), b: idx(R, b + 1.2), c: idx(R, b - 1.2), d: idx(R, b) });
// a plate w x h: lit top and east, dark west and foot
export const plate = (img, x, y, w, h, R = IR, b = 3) => rc(img, x, y, w, h, (i, j) => idx(R, b + (j === 0 ? 1 : 0) + (i === w - 1 ? 0.7 : 0) - (i === 0 ? 0.8 : 0) - (j === h - 1 ? 1.2 : 0)));
// the eye plates a chain is made fast in: a plate 4 x 4 with a dark eye, at x 2 and W - 6, just under the walking row
export function eyes(img, W, y = 1) { for (const x of [2, W - 6]) { rc(img, x, y, 4, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : (i === 3 || j === 0) ? 4 : 3]); rc(img, x + 1, y + 1, 2, 2, IR[0]); } }
// a straight member from (x0, y0) to (x1, y1), t thick across x: dark west column, lit east
export function brace(img, x0, y0, x1, y1, t, R, b) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + ((x1 - x0) * s) / n), y = Math.round(y0 + ((y1 - y0) * s) / n); for (let k = 0; k < t; k++) P(img, x + k, y, R, b + (k === t - 1 ? 0.8 : k === 0 ? -0.8 : 0)); } }
// the cylinder tones of an upright w wide (dark west, lit east, falling off at the rim)
export const cylT = (i, w) => { const u = (i + 0.5) / w; return u < 0.14 ? -1.5 : u < 0.32 ? -0.7 : u < 0.6 ? 0 : u < 0.84 ? 0.8 : 0.3; };
// an upright round post x..x+w-1, rows y0..y1-1
export function post(img, x, y0, y1, w, R, b, tone) { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) P(img, x + i, y, R, b + cylT(i, w) + (tone ? tone(i, y) : 0)); }
// grain streaks along a board inside [x0, x1) (never across a tile edge), rows y0..y1-1
export function grain(img, x0, x1, y0, y1, R, b, seed, n = 2) { for (let k = 0; k < n; k++) { const len = 4 + Math.floor(h3(k, 1, seed) * 7), gx = x0 + Math.floor(h3(k, 2, seed) * Math.max(1, x1 - x0 - len)), gy = y0 + Math.floor(h3(k, 3, seed) * Math.max(1, y1 - y0));
  for (let i = 0; i < len && gx + i < x1; i++) P(img, gx + i, gy, R, b - 0.8); } }
// an end-on timber w x h: lit top and east, dark west and foot, a ring arc and a check from the heart
export function endOn(img, x, y, w, h, R, b, seed) { const hx = Math.floor(w * (0.4 + 0.2 * h3(seed, 1, 4))), hy = Math.floor(h * (0.4 + 0.2 * h3(seed, 2, 4)));
  rc(img, x, y, w, h, (i, j) => { const r = Math.hypot(i - hx, (j - hy) * 1.1); let t = b + (Math.floor(r / 2.2) % 2 ? -0.4 : 0.1); if (j === 0) t = b + 1; else if (i === w - 1) t = b + 0.6; else if (i === 0) t = b - 0.8; if (j === h - 1) t = b - 1.4; return idx(R, t); });
  for (let k = 1; k < Math.min(4, h - hy - 1); k++) P(img, x + hx, y + hy + k, R, b - 1.3); }
// a laid rope running down (x, y0..y1): two columns, the lay a diagonal light
export function ropeV(img, x, y0, y1, R = RG, b = 2.4) { for (let y = y0; y < y1; y++) { const k = y % 3; P(img, x, y, R, b - 0.6 + (k === 0 ? 0.6 : 0)); P(img, x + 1, y, R, b + (k === 1 ? 1 : k === 2 ? 0.3 : -0.2)); } }
// a laid rope running along (x0..x1, y): two rows
export function ropeH(img, x0, x1, y, R = RG, b = 2.4) { for (let x = x0; x < x1; x++) { const k = x % 3; P(img, x, y, R, b + (k === 0 ? 1 : k === 1 ? 0.3 : -0.2)); P(img, x, y + 1, R, b - 0.8 + (k === 2 ? 0.5 : 0)); } }
// a barnacle cluster (3 wide, 2 high), dim: they sit in the shade under the walking line
export const barn = (img, x, y, b = 1) => gl(img, x, y, '.ab|cde', { a: idx(BN, b + 0.6), b: idx(BN, b + 1), c: idx(BN, b - 1), d: idx(BN, b), e: idx(BN, b + 0.6) });
// the walking line of a timber ledge: wet tar catching the moon (cloud 3, a run of cloud 4 toward each tile's lit east side), the worn
// wood under it, a dark lip under that, so the line reads against any wall behind
export function wetTop(img, W) { for (let x = 0; x < W; x++) { const u = x % 16; P(img, x, 0, CL, (u >= 9 && u <= 13) || x === W - 1 ? 4 : 3); P(img, x, 1, WD, 4); P(img, x, 2, TAR, 1); } }
