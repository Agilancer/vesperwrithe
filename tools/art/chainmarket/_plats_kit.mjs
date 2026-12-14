// Chainmarket ledge kit: the Keep/Barbican ledge kit (mk, slab, fillR, rc, boards, post, nail, strapH, strapV, brace, eyes) plus this quarter's own stuff:
// warm-grey limestone faces on a 16 px period (LS, from the surface kit), dull canvas, brass (bronze), hemp rope and a wheel drawn spoke by spoke.
// The walking row (y 0) is always quiet stone, oak, iron or brass; nothing under a ledge ends in a spike; undersides are blunt.
export * from '../barbican/_plats_kit.mjs';
import { mk, slab, fillR, rc, idx, hash, E, IR, WD, BK, DP } from '../barbican/_plats_kit.mjs';
import { LS } from './_surfaces_kit.mjs';
import { ZOMBIE as Z } from '../palette.mjs';
export { LS };
export const BZ = E.bronze, VG = E.verdigris, CV = E.sky, GR = E.grass, WXr = E.wax, RP = Z.ragB, OL_S = LS[0];
// the lit top of a limestone coping: tones from the top row down
export const TOPS = [8, 7, 6, 4];
// a limestone face over rows y0..y1 on a 16 px period: courses `ch` high, blocks 16 wide, odd courses shifted 8; lit top row, dark west joint and foot
export function ashl(img, W, y0, y1, b = 4, o = {}) {
  const ch = o.ch || 8;
  for (let y = y0; y < y1; y++) { const c = Math.floor((y - y0) / ch), j = (y - y0) % ch, off = (c % 2) * 8, bc = b + (c % 2 ? 1 : 0) + (o.t ? o.t(c) : 0);
    for (let x = 0; x < W; x++) { const xi = (x + off) % 16; let t = bc;
      if (j === 0) t += 1; else if (j === ch - 1) t = 1.4; if (xi === 0) t = 1.4; else if (xi === 15 && j > 0 && j < ch - 1) t += 1;
      if (y === y1 - 1 && o.foot !== false) t = Math.min(t, 1.6);
      img.px(x, y, idx(LS, t)); } }
}
// a limestone tone rectangle with a lit top row / east column and dark west / foot
export function stoneBox(img, x, y, w, h, b = 5, o = {}) { rc(img, x, y, w, h, (i, j) => idx(LS, b + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (j === h - 1 ? 2.4 : 0) - (i === 0 ? 1.6 : 0))); }
// a brass (bronze) block with a lit top and east edge
export function brassBox(img, x, y, w, h, b = 4) { rc(img, x, y, w, h, (i, j) => idx(BZ, b + (j === 0 ? 1.2 : 0) + (i === w - 1 ? 0.8 : 0) - (j === h - 1 ? 1.6 : 0) - (i === 0 ? 1 : 0))); }
export const ironBox = (img, x, y, w, h, b = 3) => rc(img, x, y, w, h, (i, j) => idx(IR, b + (j === 0 ? 1.4 : 0) + (i === w - 1 ? 1 : 0) - (j === h - 1 ? 1.6 : 0) - (i === 0 ? 1 : 0)));
// a spoked wheel, side on: iron rim 2 thick, oak felloe, n spokes, hub; radius r at (cx, cy)
export function wheel(img, cx, cy, r, n = 8, hub = 2) {
  for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r + 0.2) continue; const lit = (x - y) / (r * 1.4);
    if (d > r - 2) img.px(cx + x, cy + y, idx(IR, 3.2 + lit * 1.4)); else if (d > r - 4) img.px(cx + x, cy + y, idx(WD, 2.6 + lit * 0.8)); }
  for (let s = 0; s < n; s++) { const a = (s / n) * 6.2832; for (let d = hub; d < r - 3; d += 0.5) { const x = Math.round(cx + Math.cos(a) * d - 0.5), y = Math.round(cy + Math.sin(a) * d - 0.5); img.px(x, y, idx(WD, 2.4 + (Math.cos(a) - Math.sin(a)) * 0.6)); } }
  for (let y = -hub; y <= hub; y++) for (let x = -hub; x <= hub; x++) if (Math.hypot(x, y) <= hub + 0.3) img.px(cx + x, cy + y, idx(IR, 3.4 + (x - y) * 0.4));
}
// a hemp rope run along x on rows y..y+1 (a twist: alternate tones every 3 px)
export function rope(img, x0, x1, y) { for (let x = x0; x < x1; x++) { const a = Math.floor(x / 3) % 2; img.px(x, y, RP[a ? 3 : 2]); img.px(x, y + 1, RP[a ? 2 : 1]); } }
export { mk, slab, fillR, rc, idx, hash, E, IR, WD, BK, DP };
