// Barracks showpiece kit: dressed barrack stone with a plain coping and a plinth, big rusticated gate blocks, door frames round a 72 x 42 opening with stoops
// OUTSIDE the jambs, 26 x 34 windows (shut, half open, or a dim lit pane with a 2 x 2 ember), and the helpers the set pieces share. Builds on the scenery kit.
// Every piece returns { img, flames }. Warmth is never baked.
export * from './_scenery_kit.mjs';
import { E } from './_scenery_kit.mjs';
import { mk, box, cylV, bar, rod, ashlar, boards, stoneBox, H, idx, cl, ST, DP, WD, I, LM, BN, TB, HM, RP, GL, FL, WT } from './_scenery_kit.mjs';
export const lg = (k, title, at, paint) => ({ k, title, at, paint });
export const DOORS = [];
// big dressed blocks 16 x 16 with a rusticated margin (the parade gate's own bond: 16 courses, offset by 8 on alternate rows)
export function bigBlocks(img, x, y, w, h, o = {}) { const seed = o.seed ?? 3, bw = o.bw ?? 16, ch = o.ch ?? 16;
  for (let r = 0, yy = y; yy < y + h; r++, yy += ch) { const rh = Math.min(ch, y + h - yy), off = (r % 2) * (bw >> 1);
    for (let k = -1, xx = x - off; xx < x + w; k++, xx += bw) { const hh = H(k, r, seed), t0 = 3 + (hh < 0.3 ? -1 : hh > 0.75 ? 1 : 0);
      for (let j = 0; j < rh; j++) for (let i = 0; i < bw; i++) { const X = xx + i, Y = yy + j; if (X < x || X >= x + w) continue;
        let c; if (j === rh - 1 && rh === ch || i === 0) c = ST[1]; else if (j < 2 || i === bw - 1) c = idx(ST, t0 + 1 + (i === bw - 1 && j >= 2 ? 0 : 0)); else if (j >= rh - 3 || i < 3) c = idx(ST, t0 - 1); else c = idx(ST, t0 + (H(X >> 2, Y >> 2, seed + 4) > 0.82 ? -1 : 0)); img.px(X, Y, c); } } }
  if (o.rim !== false) { for (let i = 0; i < w; i++) if (img.a(x + i, y)) img.px(x + i, y, ST[5]); for (let j = 1; j < h; j++) if (img.a(x + w - 1, y + j)) img.px(x + w - 1, y + j, ST[4]); } }
// a plain coping: a flat slab course of long blocks, 5 tall, a step of 3 blocks at most is made by the caller
export function coping(img, x, y, w, o = {}) { const h = o.h ?? 5; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = Math.floor((i + (o.shift ?? 0)) / 20), joint = (i + (o.shift ?? 0)) % 20 === 0; img.px(x + i, y + j, j === 0 ? ST[5] : joint ? ST[1] : j === h - 1 ? ST[2] : idx(ST, 3 + (H(k, 2, 8) > 0.6 ? 1 : 0) + (i === w - 1 ? 1 : 0))); } }
// the plinth: a foot course a step darker and 8 tall
export function plinth(img, x, y, w, h = 8) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const joint = (i + (j < h / 2 ? 0 : 11)) % 22 === 0; img.px(x + i, y + j, j === 0 ? ST[4] : joint ? ST[1] : j === h - 1 ? ST[1] : idx(ST, 2 + (i === w - 1 ? 1 : 0) + (H(i >> 3, j >> 2, 5) > 0.7 ? 1 : 0))); } }
// a quoin run: long and short blocks stacked, w wide, ch tall each, alternately set back 3
export function quoin(img, x, y, w, h, o = {}) { const ch = o.ch ?? 10, seed = o.seed ?? 1;
  for (let k = 0, yy = y; yy < y + h; k++, yy += ch) { const rh = Math.min(ch, y + h - yy), bw = k % 2 ? w - 3 : w, bx = (o.right ? x + w - bw : x);
    for (let j = 0; j < rh; j++) for (let i = 0; i < bw; i++) img.px(bx + i, yy + j, j === rh - 1 && rh === ch ? ST[1] : j === 0 ? ST[5 - (H(k, 1, seed) > 0.6 ? 1 : 0)] : i === bw - 1 ? ST[4] : i === 0 ? ST[2] : ST[3 + (H(k, 2, seed) > 0.7 ? 1 : 0)]); } }
// a doorway: round (x, yb) the bottom left of the OPENING; opening w x h (42 x 72), stone jambs 7 wide, a stone lintel 10 (or a relieving arch with o.arch),
// stoops 12 x 6 outside the jambs, the dark passage. o.timber gives deal jambs and a plank lintel. Returns the opening's rect and records it in DOORS.
export function doorFrame(img, x, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, jw = o.jw ?? 7, lh = o.lh ?? 10, y = yb - h; DOORS.push({ x, y, w, h, yb, jw, lh });
  if (o.timber) { for (const jx of [x - jw, x + w]) { cylV(img, jx, y - lh, jw, h + lh, WD, 3, { grain: true, seed: jx }); } box(img, x - jw - 2, y - lh, w + 2 * jw + 4, lh, WD, 3, { hi: 2 }); for (let i = x - jw; i < x + w + jw; i += 9) img.px(i, y - lh + 4, WD[2]); }
  else { quoin(img, x - jw, y - lh, jw, h + lh, { seed: 3 }); quoin(img, x + w, y - lh, jw, h + lh, { seed: 4, right: true });
    for (let j = 0; j < lh; j++) for (let i = x - jw; i < x + w + jw; i++) img.px(i, y - lh + j, j === 0 ? ST[5] : j === lh - 1 ? ST[1] : (i - x + 40) % 22 === 0 ? ST[1] : ST[3 + (H((i - x + 40) / 22 | 0, 4, 9) > 0.6 ? 1 : 0)]);
    for (let j = 0; j < lh; j++) img.px(x + w + jw - 1, y - lh + j, ST[4]); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j < 3 ? DP[0] : i < 2 ? DP[0] : i >= w - 3 ? DP[0] : DP[1]);
  if (o.stoop !== false) for (const s of [-1, 1]) { const sx = s < 0 ? x - jw - 12 : x + w + jw; box(img, sx, yb - 6, 12, 6, ST, 3, { hi: 2 }); for (let i = 0; i < 12; i++) img.px(sx + i, yb - 6, ST[5]); img.px(sx + 6, yb - 3, ST[1]); }
  return { x, y, w, h }; }
// a window: surround 4 wide, lintel 5, sill 4; opening 26 x 34 (o.w, o.h). mode: 'dim' a dark pane with bars; 'lit' the same with a 2 x 2 ember (returns its flame point);
// 'closed' two shuttered leaves; 'half' left leaf folded open beside the frame (adds 12 to the left), right pane dim. (x, y) the opening's top left. returns [flame] or []
export function windowAt(img, x, y, o = {}) { const w = o.w ?? 18, h = o.h ?? 29, mode = o.mode || 'dim', fl = [];
  for (let j = -5; j < 0; j++) for (let i = -4; i < w + 4; i++) img.px(x + i, y + j, j === -5 ? ST[5] : j === -1 ? ST[1] : ST[3 + ((i + 40) % 15 === 0 ? -1 : 0)]);
  for (let j = 0; j < h; j++) { for (let i = 1; i <= 4; i++) { img.px(x - i, y + j, i === 4 ? ST[2] : i === 1 ? ST[2] : ST[3]); img.px(x + w - 1 + i, y + j, i === 4 ? ST[4] : i === 1 ? ST[3] : ST[4]); } }
  for (let j = 0; j < 4; j++) for (let i = -6; i < w + 6; i++) img.px(x + i, y + h + j, j === 0 ? ST[5] : j === 3 ? ST[1] : ST[3 + (i > w ? 1 : 0)]);
  if (mode === 'closed') { for (const [lx, lw] of [[0, w >> 1], [w >> 1, w - (w >> 1)]]) { boards(img, x + lx, y, lw, h, { vert: true, bw: lw > 12 ? 6 : 6, seed: 11 + lx, b: 3, rimR: false }); bar(img, x + lx, y + 6, lw, 2, 3); bar(img, x + lx, y + h - 9, lw, 2, 3); } for (let j = 0; j < h; j++) img.px(x + (w >> 1), j + y, WD[0]); }
  else { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const bar1 = i === (w >> 1) || j === (h >> 1) - 2; img.px(x + i, y + j, j < 2 ? DP[0] : bar1 ? I[2] : i - j > w - 10 && i - j < w - 7 ? GL[1] : GL[0]); }
    if (mode === 'lit') { const ex = x + (w >> 1) + 2, ey = y + h - 12; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) img.px(ex + i, ey + j, j ? E.gold[1] : E.gold[2]); fl.push([ex + 1, ey + 3]); }
    if (mode === 'half') { boards(img, x - 16, y - 1, 11, h + 2, { vert: true, bw: 4, seed: 3, b: 3, rimR: false }); bar(img, x - 16, y + 5, 11, 2, 3); bar(img, x - 16, y + h - 8, 11, 2, 3); } }
  return fl; }
// a chalked digit 5 wide x 9 tall in 2 px strokes, on any surface: d 1..4
export function digit(img, x, y, d, c = BN[3]) { const L = (a, b, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + a + i, y + b + j, c); };
  if (d === 1) { L(2, 0, 2, 9); L(1, 1, 1, 1); L(0, 8, 6, 1); } else if (d === 2) { L(0, 0, 5, 2); L(3, 2, 2, 3); L(0, 4, 5, 2); L(0, 5, 2, 2); L(0, 7, 5, 2); } else if (d === 3) { L(0, 0, 5, 2); L(3, 2, 2, 7); L(0, 4, 4, 2); L(0, 7, 5, 2); } else { L(0, 0, 2, 5); L(3, 0, 2, 9); L(0, 4, 5, 2); } }
// an iron strap hinge/stud row
export const studs = (img, x, y, n, step = 6) => { for (let k = 0; k < n; k++) { img.px(x + k * step, y, I[5]); img.px(x + k * step + 1, y, I[4]); img.px(x + k * step, y + 1, I[3]); img.px(x + k * step + 1, y + 1, I[2]); } };
