// Barbican ledge kit: the Keep's plats kit (mk, slab, fillR, rc ...) plus the gate-works' own bits: soot-dark ashlar faces on a 16 px
// period (so any run lays seamlessly), pale-oak and tarred planking, iron straps, bolts, eye plates, braces.
// The walking row (y 0) is always quiet stone, oak or iron; nothing hangs below as a spike; undersides are blunt and square.
// Light from the upper right: the top row and the east edge of a raised thing are lit.
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, rc, idx, hash, E } from '../keep/_plats_kit.mjs';
export const ST = E.stone, DP = E.deep, IR = E.iron, WD = E.wood, BK = E.bark, EA = E.earth, WX = E.wax, SK = E.sky;
export const OLS = ST[0], OLW = BK[0], OLI = IR[0];
// an ashlar face over rows y0..y1 on a 16 px period: courses `ch` high, blocks 16 wide, odd courses shifted 8; lit top row, dark joints
export function ashlar(img, W, y0, y1, b = 3, o = {}) {
  const ch = o.ch || 8, R = o.R || ST;
  for (let y = y0; y < y1; y++) { const c = Math.floor((y - y0) / ch), j = (y - y0) % ch, off = (c % 2) * 8;
    for (let x = 0; x < W; x++) { const xi = (x + off) % 16, hh = hash(Math.floor((x + off) / 16), c, o.seed || 5);
      let t = b + (hh - 0.5) * 0.9 + (j === 0 ? 0.9 : 0) + (j === ch - 1 ? -1.6 : 0) + (xi === 15 ? 0.7 : 0) + (xi === 0 ? -1.8 : 0) + (o.t ? o.t(x, y) : 0);
      if (y === y1 - 1 && o.foot !== false) t -= 1.2;
      img.px(x, y, idx(R, t)); } }
}
// horizontal boards over x0..x1 and rows y0..y1: a board `bh` high, seams on a 16 period shifted per board, lit top row, grain breaks
export function boards(img, x0, x1, y0, y1, b = 3, o = {}) {
  const R = o.R || WD, bh = o.bh || 5;
  for (let y = y0; y < y1; y++) { const c = Math.floor((y - y0) / bh), j = (y - y0) % bh, sh = (c * 5) % 16;
    for (let x = x0; x < x1; x++) { const g = hash(Math.floor((x + sh) / 8), y, o.seed || 3); let t = b + (g < 0.2 ? -0.6 : g > 0.9 ? 0.5 : 0) + (j === 0 ? 0.8 : j === bh - 1 ? -1.1 : 0) + (o.t ? o.t(x, y) : 0);
      if ((x + sh) % 16 === 0 && j > 0) t = b - 2; img.px(x, y, idx(R, t)); } }
}
// a post / upright, w wide, from y0 to y1, light on the right
export function post(img, x, y0, y1, w = 3, b = 2.8, R = WD) { for (let i = 0; i < w; i++) { const f = i / Math.max(1, w - 1), t = w === 1 ? b : f < 0.34 ? b - 1.2 : f < 0.7 ? b : b + 1.1; for (let y = y0; y < y1; y++) img.px(x + i, y, idx(R, t + (hash(i, y >> 2, 5) < 0.12 ? -0.5 : 0))); } }
// a bolt / nail head 2 x 1 (lit right)
export const nail = (img, x, y, R = IR, b = 4) => { img.px(x, y, idx(R, b - 1.4)); img.px(x + 1, y, idx(R, b + 0.8)); };
// a strap of iron across the face from x0 to x1 on row y, h high, nails at the ends
export function strapH(img, x0, x1, y, h = 3, b = 3.2) { for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) img.px(x, y + j, idx(IR, b + (j === 0 ? 1.2 : j === h - 1 ? -1.4 : 0) + (hash(x >> 3, j, 4) < 0.1 ? -0.5 : 0))); }
// an iron strap running down x..x+w from y0 to y1 with a nail at each end
export function strapV(img, x, y0, y1, w = 3) { for (let i = 0; i < w; i++) for (let y = y0; y < y1; y++) img.px(x + i, y, idx(IR, i === 0 ? 2.2 : i === w - 1 ? 4.4 : 3.2)); nail(img, x + (w >> 1) - (w > 2 ? 1 : 0), y0 + 1, IR, 5); nail(img, x + (w >> 1) - (w > 2 ? 1 : 0), y1 - 2, IR, 5); }
// the eye plates a chain runs into: an iron plate 4 x 4 with a ring through it at each end of the run (x 2 and W - 6), set into the deck's top corner
export function eyes(img, W, y = 1) { for (const x of [2, W - 6]) { rc(img, x, y, 4, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : (i === 3 || j === 0) ? 4 : 3]); img.px(x + 1, y + 1, IR[0]); img.px(x + 2, y + 1, IR[0]); img.px(x + 1, y + 2, IR[0]); img.px(x + 2, y + 2, IR[5]); } }
// a diagonal brace from (x0, y0) to (x1, y1), t thick, oak by default
export function brace(img, x0, y0, x1, y1, t = 2, R = WD, b = 2.6) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); for (let k = 0; k < t; k++) img.px(x + k, y, idx(R, b + (k === t - 1 ? 0.8 : k === 0 ? -0.6 : 0))); } }
// a soot streak running down a face from (x, y0), 2 wide
export function sootV(img, x, y0, len, R = ST) { for (let j = 0; j < len; j++) for (let i = 0; i < 2; i++) { const p = img.get(x + i, y0 + j); if (p >>> 24) img.px(x + i, y0 + j, idx(R, (j < len * 0.6 ? 0.8 : 1.4) + (i ? 0.4 : 0))); } }
// the three-piece chain-eye bar and bracket used under a hung deck: a lug 4 wide dropping from the deck's corner, blunt
export const lug = (img, x, y, h = 4) => { for (let j = 0; j < h; j++) for (let i = 0; i < 4; i++) img.px(x + i, y + j, IR[i === 0 ? 2 : i === 3 ? 4 : 3]); };
export { mk, slab, fillR, rc, idx, hash, E };
