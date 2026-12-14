// Rookeries ledge kit: the Barbican/Keep ledge kit (mk, slab, fillR, rc, post, nail, strapH, strapV, brace, eyes ...) plus the slum's own materials, all master ramps:
// silvered board (SIL), tarpaper (FELT), mossed shingle (SHING), tin (TIN), brick (BRK), rope (RP), withy, lashed poles. The walking row (y 0) is always quiet board, felt, shingle, tin,
// brick or stone: never gold or red. Nothing under a ledge ends in a spike; undersides are blunt boards, beams, brackets and rope tails. Light from the upper right.
export * from '../barbican/_plats_kit.mjs';
import { mk, slab, fillR, rc, idx, hash, E, IR, WD, BK, DP, ST, EA } from '../barbican/_plats_kit.mjs';
import { ZOMBIE as Z } from '../palette.mjs';
import { SIL, FELT, SHING, BRK, MORT, STN, MOSS, ROPE as RPE, WITHY, MUD, LIME } from './_surfaces_kit.mjs';
export { SIL, FELT, SHING, BRK, MORT, STN, MOSS, WITHY, MUD, LIME };
export const RP = [E.bark[2], E.bark[3], E.bark[4], Z.gambeson[1], Z.gambeson[2]];   // hemp: grey-tan, never yellow
export const TN = E.iron, WX = E.wax, GB = Z.gambeson;
export const OLS = E.bark[0];                       // outline for board work
// the walking slab in silvered board: top row the moon-lit rim, then the board faces
export const DECK = [4.8, 4.2, 3.6, 3.0];
export const dj = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.4 : 0);
// board faces over rows y0..y1 on a 16 px period: horizontal boards bh high, butt joint at a per-board offset, grain runs, lit top row, dark foot
export function boardsH(img, W, y0, y1, b = 3.2, o = {}) {
  const bh = o.bh || 5, R = o.R || SIL, seed = o.seed || 3;
  for (let y = y0; y < y1; y++) { const c = Math.floor((y - y0) / bh), j = (y - y0) % bh, off = (c * 5 + (o.off || 0)) % 16, tb = b + (hash(c, 1, seed) - 0.5) * 0.9;
    for (let x = 0; x < W; x++) { let t = tb + (j === 0 ? 0.8 : j === bh - 1 ? -1.2 : 0); if ((x + off) % 16 === 0 && j > 0) t = tb - 2; else if (hash(Math.floor((x + off) / 6), y, seed + 3) < 0.1 && j > 0 && j < bh - 1) t -= 0.6; if (o.t) t += o.t(x, y); img.px(x, y, idx(R, t)); } }
}
// upright boards (a fascia, a fence): bw wide on a 16 period, west joint dark, east lit
export function boardsV(img, W, y0, y1, b = 3, o = {}) {
  const bw = o.bw || 8, R = o.R || SIL, seed = o.seed || 5;
  for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const xi = x % bw, c = Math.floor(x / bw), tb = b + (hash(c % (16 / bw), 2, seed) - 0.5) * 0.9; let t = tb + (xi === 0 ? -1.6 : xi === bw - 1 ? 0.9 : 0); if (hash(x, y >> 3, seed + 4) < 0.1 && xi > 0) t -= 0.5; if (y === y1 - 1 && !o.open) t -= 1; img.px(x, y, idx(R, t)); }
}
// a shingle face over rows y0..y1: courses 6 high, shingles 8 wide (16 period, alternate courses shifted 4), lit top row of each, a dark foot, moss in 2..4 px groups on o.moss
export function shingles(img, W, y0, y1, b = 2.6, o = {}) {
  const ch = o.ch || 6, seed = o.seed || 9;
  for (let y = y0; y < y1; y++) { const c = Math.floor((y - y0) / ch), j = (y - y0) % ch, off = (c % 2) * 4;
    for (let x = 0; x < W; x++) { const xi = (x + off) % 8, sh = Math.floor((x + off) / 8) % 2, tb = b + (hash(sh, c % 3, seed) - 0.5) * 0.9; let t = tb + (j === 0 ? 0.7 : 0) - (j >= ch - 2 ? (j === ch - 1 ? 1.8 : 0.8) : 0) + (xi === 0 ? -1.2 : xi === 7 ? 0.5 : 0); img.px(x, y, idx(SHING, t)); } }
}
// a rope run along x on rows y, y+1 (a twist: alternate tones every 3 px)
export function rope(img, x0, x1, y, t = 2.4) { for (let x = x0; x < x1; x++) { const a = Math.floor(x / 3) % 2; img.px(x, y, idx(RP, a ? t + 1 : t)); img.px(x, y + 1, idx(RP, a ? t : t - 1)); } }
// a round pole run along x: h high, shaded as a cylinder (lit above)
export function poleH(img, x0, x1, y, h = 5, R = SIL, b = 2.6) { for (let j = 0; j < h; j++) { const f = j / (h - 1), t = b + (f < 0.25 ? 1.6 : f < 0.55 ? 0.8 : f < 0.85 ? -0.4 : -1.4); for (let x = x0; x < x1; x++) img.px(x, y + j, idx(R, t + (hash(x >> 3, j, 4) < 0.12 ? -0.4 : 0))); } }
// an upright round pole w wide from y0 to y1, lit on the right
export function poleV(img, x, y0, y1, w = 4, R = SIL, b = 2.6) { for (let i = 0; i < w; i++) { const f = i / (w - 1), t = b + (f < 0.25 ? -1.4 : f < 0.55 ? -0.2 : f < 0.85 ? 0.8 : 1.4); for (let y = y0; y < y1; y++) img.px(x + i, y, idx(R, t + (hash(i, y >> 3, 6) < 0.12 ? -0.4 : 0))); } }
// rope lashing round an upright pole at row y (w wide): three wraps
export function lashV(img, x, y, w = 4) { for (let k = 0; k < 3; k++) for (let i = 0; i < w; i++) { img.px(x + i, y + k * 2 + (i >> 1), idx(RP, 3 + (i === w - 1 ? 0 : 0))); img.px(x + i, y + k * 2 + (i >> 1) + 1, idx(RP, 1.4)); } }
// an iron strap/band across x0..x1 at y, h high, nails at the ends
export function band(img, x0, x1, y, h = 2, b = 3.0) { for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) img.px(x, y + j, idx(TN, b + (j === 0 ? 1.0 : j === h - 1 ? -1.2 : 0))); }
// a lit square end-grain (a joist or beam end): w x h, ring marks
export function endGrain(img, x, y, w, h, b = 3.0) { rc(img, x, y, w, h, (i, j) => idx(SIL, b + (j === 0 ? 0.8 : 0) + (i === w - 1 ? 0.6 : 0) - (i === 0 || j === h - 1 ? 1.4 : 0))); if (w > 4 && h > 4) { img.px(x + (w >> 1), y + (h >> 1), idx(SIL, b - 1.4)); img.px(x + (w >> 1) + 1, y + (h >> 1), idx(SIL, b - 0.6)); } }
// short groups of moss
export function mossy(img, x, y, w = 3, h = 2, t = 1.6) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (img.a(x + i, y + j)) img.px(x + i, y + j, idx(MOSS, t + (j === 0 ? 0.6 : 0))); } }
export { mk, slab, fillR, rc, idx, hash, E, IR, WD, BK, DP, ST, EA };
