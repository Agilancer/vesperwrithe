// Cinder ledge kit: the Keep's plats kit (mk, slab, fillR, rc ...) plus the quarter's own bits: clinker brick, cast slag, tarred board,
// ribbed iron, charred timber, clay. The walking row (y 0) is always quiet brick, iron, oak, slag or ash (never gold or red);
// undersides are blunt and square; nothing points down; the light is upper right (top row and east edge lit).
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, rc, idx, hash, E, Z } from '../keep/_plats_kit.mjs';
export const ST = E.stone, DP = E.deep, IR = E.iron, WD = E.wood, BK = E.bark, EA = E.earth, WA = E.water, SK = E.sky, HL = E.hall;
export const CLAY = Z.dirt;                 // fired clay of crucibles
export const OLE = EA[0], OLB = BK[0], OLI = IR[0], OLS = ST[0], OLD = DP[0], OLW = WD[0];
export { mk, slab, fillR, rc, idx, hash, E, Z };

// clinker brick over rows y0..y1, x0..x1 on a 16 px period: courses `bh` high, bricks 16 wide (odd courses shifted 8), three close values
export function brick(img, x0, x1, y0, y1, o = {}) {
  const bh = o.bh || 6, R = o.R || EA, tn = o.tones || [1.6, 2.2, 2.8], MR = o.MR || ST, m = o.m ?? 1.6, sd = o.seed || 5;
  for (let y = y0; y < y1; y++) { const c = Math.floor((y - y0) / bh), j = (y - y0) % bh, off = (c % 2) * 8;
    for (let x = x0; x < x1; x++) { const xi = (x + off) % 16, q = hash(Math.floor((x + off) / 16), c, sd);
      let col;
      if (xi === 0 || j === bh - 1) col = idx(MR, m - (j === bh - 1 && xi > 0 ? 0.3 : 0));
      else col = idx(R, tn[q < 0.34 ? 0 : q < 0.7 ? 1 : 2] + (j === 0 ? 0.9 : 0) + (xi === 15 ? 0.6 : 0) + (o.t ? o.t(x, y) : 0));
      img.px(x, y, col); } }
}
// cast slag blocks: 16 wide, `bh` high, each with a streak of black glaze on its upper face
export function slag(img, x0, x1, y0, y1, o = {}) {
  const bh = o.bh || 10, sd = o.seed || 7;
  for (let y = y0; y < y1; y++) { const c = Math.floor((y - y0) / bh), j = (y - y0) % bh, off = (c % 2) * 8;
    for (let x = x0; x < x1; x++) { const xi = (x + off) % 16, q = hash(Math.floor((x + off) / 16), c, sd);
      let col;
      if (xi === 0 || j === bh - 1) col = idx(EA, 0.5);
      else if (j >= 2 && j <= 4 && xi > 2 && xi < 13 && q < 0.75) col = idx(DP, 1.6 + (j === 2 ? 1.2 : j === 4 ? -0.4 : 0.3));
      else col = idx(IR, 1.7 + (q < 0.3 ? -0.5 : q > 0.8 ? 0.5 : 0) + (j === 0 ? 0.9 : 0) + (xi === 15 ? 0.6 : 0));
      img.px(x, y, col); } }
}
// tarred boards laid horizontally: `bh` high, lit top edge, a dark lap under
export function tarred(img, x0, x1, y0, y1, o = {}) {
  const bh = o.bh || 4, sd = o.seed || 3, R = o.R || BK;
  for (let y = y0; y < y1; y++) { const c = Math.floor((y - y0) / bh), j = (y - y0) % bh, sh = (c * 5) % 16;
    for (let x = x0; x < x1; x++) { const q = hash(Math.floor((x + sh) / 16), c, sd); let t = (o.b ?? 2.2) + (q < 0.3 ? -0.5 : q > 0.8 ? 0.4 : 0) + (j === 0 ? 0.9 : j === bh - 1 ? -1.1 : 0); if ((x + sh) % 16 === 0 && j > 0) t -= 1.2; img.px(x, y, idx(R, t)); } }
}
// a plain iron plate rectangle: lit top row and east column, dark west and foot
export const plate = (img, x, y, w, h, b = 3, R = IR) => rc(img, x, y, w, h, (i, j) => idx(R, b + (j === 0 ? 1.2 : 0) + (i === w - 1 ? 0.8 : 0) - (i === 0 ? 0.8 : 0) - (j === h - 1 ? 1.2 : 0)));
// a bolt head, 2 x 1: lit right
export const nail = (img, x, y, b = 4) => { img.px(x, y, idx(IR, b - 1.4)); img.px(x + 1, y, idx(IR, b + 0.8)); };
// the eye plates a chain runs into: a plate 4 x 4 with a dark eye at each end of a hung run, set just under the walking row
export function eyes(img, W, y = 1) { for (const x of [2, W - 6]) { rc(img, x, y, 4, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : (i === 3 || j === 0) ? 4 : 3]); rc(img, x + 1, y + 1, 2, 2, IR[0]); img.px(x + 2, y + 2, IR[2]); } }
// an upright iron strap / post, w wide: dark west, lit east
export const upright = (img, x, y0, y1, w = 3, b = 3, R = IR) => { for (let i = 0; i < w; i++) { const t = w === 1 ? b : i === 0 ? b - 1.2 : i === w - 1 ? b + 1.2 : b; for (let y = y0; y < y1; y++) img.px(x + i, y, idx(R, t)); } };
// a diagonal run (a brace, a lattice member) from (x0, y0) to (x1, y1), t thick
export function brace(img, x0, y0, x1, y1, t = 2, R = IR, b = 3) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); for (let k = 0; k < t; k++) img.px(x + k, y, idx(R, b + (k === t - 1 ? 0.8 : k === 0 ? -0.6 : 0))); } }
// a disc, r radius, lit upper right: f(l, d) -> colour
export function disc(img, cx, cy, r, f) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r + 0.2) continue; const l = ((x + 0.5) - (y + 0.5)) / (1.4 * (r + 0.2)); img.px(cx + x, cy + y, f(l, d / (r + 0.2))); } }
// a plain jointed top row set: `rows` from the top; a faint joint every 16
export const jt = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.2 : 0);
