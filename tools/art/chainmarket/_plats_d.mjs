// Chainmarket ledges, part D: five replacements, forms only the market has (critic round 1).
//  cmp_counting_board | cmp_lintel_guild_plate | cmp_locked_shutter_bench | cmp_chain_bale_scale_pan | cmp_chain_weight_platform
import { mk, slab, fillR, rc, idx, hash, LS, TOPS, OL_S, boards, nail, strapH, eyes, brassBox, BZ, VG, CV, RP, DP, IR, WD, BK } from './_plats_kit.mjs';
const OW = WD[0], OI = IR[0];
const dj = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.2 : 0);
export function partD() {
  const K = [];
  // a counting board: oak top, and under its lip a tally rail: an iron rod with sliding wooden counters in dull ochre, grouped as on an abacus
  K.push(mk('cmp_counting_board', 'Counting board with a tally rail of sliding counters', 26, OW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.4, 3.8, 2.8], WD, dj); fillR(img, 0, W, 4, [1.8, 1], WD);
    for (let x = 0; x < W; x++) { img.px(x, 8, idx(IR, 4)); img.px(x, 9, idx(IR, 2)); }
    T((x0) => { for (const dx of [1, 4, 7, 11, 14]) { const lit = dx > 7 ? 0 : 0; rc(img, x0 + dx - (dx === 14 ? 1 : 0), 6, 2, 5, (i, j) => idx(BZ, 2.8 + (i ? 0.8 : 0) + (j === 0 ? 0.6 : 0) - (j === 4 ? 0.8 : 0))); } });
    boards(img, 0, W, 12, 24, 2.6, { bh: 6, seed: 61 }); fillR(img, 0, W, 24, [3.4, 0.8], WD);
    T((x0) => { for (let y = 12; y < 24; y++) { img.px(x0 + 7, y, idx(WD, 1.2)); img.px(x0 + 8, y, idx(WD, 3.4)); } });
  }));
  // a brass-edged lintel: dressed limestone with a dull bronze edging strip along its lower edge, studded, and a guild plate (dark ground, ochre scales) in the middle tile
  K.push(mk('cmp_lintel_guild_plate', 'Limestone lintel edged in bronze with a guild plate', 20, OL_S, (img, n, W, T) => {
    slab(img, n, [8, 7, 6, 4], LS, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.6 : 0));
    for (let y = 4; y < 20; y++) for (let x = 0; x < W; x++) { let t = 5; if (y === 4) t = 3; else if (y > 14) t = 0; img.px(x, y, y > 14 && y < 19 ? idx(BZ, y === 15 ? 4.2 : y === 16 ? 3.4 : y === 17 ? 2.6 : 1.6) : y === 19 ? idx(BZ, 0.6) : idx(LS, t)); }
    T((x0, role) => { for (const dx of [3, 12]) { img.px(x0 + dx, 16, BZ[5]); img.px(x0 + dx + 1, 16, BZ[5]); } 
      if (role === 'c' || role === 's') { rc(img, x0 + 2, 6, 12, 8, (i, j) => (i === 0 || j === 0 || i === 11 || j === 7) ? idx(BZ, i === 0 || j === 7 ? 1.8 : 3.4) : idx(CV, 2.6)); for (let i = 3; i < 9; i++) img.px(x0 + 2 + i, 9, idx(BZ, 4)); for (let j = 8; j < 13; j++) img.px(x0 + 7, j - 0, idx(BZ, 3.4)); for (const cx of [4, 9]) { img.px(x0 + cx, 11, idx(BZ, 4)); img.px(x0 + cx + 1, 11, idx(BZ, 4)); } } });
  }));
  // a locked shutter bench: an oak bench top, and its front a fallen shutter leaf (upright slats, two straps) with a hasp and a brass padlock in the middle tile
  K.push(mk('cmp_locked_shutter_bench', 'Bench top over a hasped shutter front', 28, OW, (img, n, W, T) => {
    slab(img, n, [4.6, 4.2, 3.6, 2.6], WD, dj); fillR(img, 0, W, 4, [1.6, 0.8], WD);
    for (let y = 6; y < 28; y++) for (let x = 0; x < W; x++) { const sl = x % 4; let t = 2.8 - (x % 8 >= 4 ? 0.3 : 0); if (sl === 0) t = 1; else if (sl === 3) t += 0.8; if (y === 27) t = 0.8; img.px(x, y, idx(WD, t)); }
    for (const sy of [9, 22]) for (let x = 0; x < W; x++) { img.px(x, sy, idx(IR, 4.4)); img.px(x, sy + 1, idx(IR, 3)); img.px(x, sy + 2, idx(IR, 1.4)); }
    T((x0, role) => { if (role === 'c' || role === 's') { rc(img, x0 + 5, 13, 6, 8, (i, j) => idx(IR, (i === 0 || j === 7) ? 1.4 : 3.8)); rc(img, x0 + 7, 15, 2, 2, OI); rc(img, x0 + 5, 20, 6, 5, (i, j) => idx(BZ, (i === 0 || j === 4) ? 2 : j === 0 ? 5 : 3.6)); rc(img, x0 + 7, 22, 2, 2, OI); } else { nail(img, x0 + 3, 10, IR, 5.4); nail(img, x0 + 11, 23, IR, 5.4); } });
  }));
  // a bale scale pan: an oak pan with an iron hoop, a stamped brass assay plate on every tile, and a cross-bar with a lifting ring under the middle tile
  K.push(mk('cmp_chain_bale_scale_pan', 'Chain-hung bale weighing pan with assay plates', 26, OW, (img, n, W, T) => {
    slab(img, n, [4.6, 4.2, 3.6, 2.6], WD, dj); eyes(img, W, 1); boards(img, 0, W, 4, 9, 2.6, { bh: 5, seed: 64 });
    for (let x = 0; x < W; x++) { img.px(x, 9, idx(IR, 4.4)); img.px(x, 10, idx(IR, 3)); img.px(x, 11, idx(IR, 1.4)); }
    T((x0, role) => { brassBox(img, x0 + 5, 12, 6, 5, 3); img.px(x0 + 7, 14, BZ[0]); img.px(x0 + 8, 14, BZ[0]);
      if (role === 'c' || role === 's') { rc(img, x0 + 2, 17, 12, 3, (i, j) => idx(IR, j === 0 ? 4.4 : j === 2 ? 1.4 : 3)); for (let a = 0; a < 24; a++) { const t = (a / 24) * 6.28; img.px(x0 + 8 + Math.round(Math.cos(t) * 3.4), 23 + Math.round(Math.sin(t) * 2.6) - 0, idx(IR, 4 + Math.cos(t))); } } });
  }));
  // a chain-and-weight platform: a plank deck with a beam under, and at each end tile a stack of three squat iron counterweights on a rod hung from the deck
  K.push(mk('cmp_chain_weight_platform', 'Chain-hung platform with iron counterweights', 32, OW, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3.4, 2.4], WD, dj); eyes(img, W, 1); boards(img, 0, W, 4, 8, 2.8, { bh: 4, seed: 65 });
    T((x0, role) => { rc(img, x0, 8, 16, 4, (i, j) => idx(WD, [3.4, 2.6, 2, 1][j]));
      const w = (cx) => { for (let y = 12; y < 18; y++) { img.px(cx, y, idx(IR, 2.4)); img.px(cx + 1, y, idx(IR, 4.4)); }
        for (const [y, ww] of [[18, 8], [23, 8], [28, 8]]) rc(img, cx + 1 - (ww >> 1), y, ww, 4, (i, j) => (j === 0 && (i === 0 || i === ww - 1)) ? 0 : idx(IR, 3 + (j === 0 ? 1.6 : 0) + (i === ww - 1 ? 1 : 0) - (i === 0 ? 1 : 0) - (j === 3 ? 1.4 : 0))); };
      if (role === 'w' || role === 's') w(x0 + 7); if (role === 'e') w(x0 + 7); });
  }));
  return K;
}
