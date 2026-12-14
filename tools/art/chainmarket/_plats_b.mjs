// Chainmarket ledges, part B: stalls, carts, stacks and shopfront timber (19).
//  cmp_counter_rule | cmp_stall_roof | cmp_awning_frame | cmp_gallows_beam | cmp_hoist_beam | cmp_scale_beam | cmp_cart_top | cmp_wagon_bed | cmp_weights_bench | cmp_padlock_crates
//  cmp_bale_stack | cmp_dock_edge | cmp_scaffold_plank | cmp_hatch_shelf | cmp_strongbox_top | cmp_signboard_top | cmp_bar_fence | cmp_counting_gallery | cmp_shutter_pent
import { mk, slab, fillR, rc, idx, hash, LS, ashl, stoneBox, brassBox, ironBox, boards, post, nail, strapH, strapV, brace, rope, wheel, BZ, VG, CV, GR, WXr, RP, DP, IR, WD, BK } from './_plats_kit.mjs';

import { ZOMBIE } from '../palette.mjs';
const Z_GB = ZOMBIE.gambeson;
const OW = WD[0], OI = IR[0];
const DECK = [4.6, 4.2, 3.6, 2.6];
const dj = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.2 : 0);

export function partB() {
  const K = [];
  // 12. a stall counter: worn oak top, a brass measuring rule let into the front edge (a notch every 4, a long one every 16), a panelled apron under it with a batten
  //     at each tile, and a skirting board
  K.push(mk('cmp_counter_rule', 'Oak stall counter with a brass measuring rule', 28, OW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.4, 4, 3.2], WD, dj);
    for (let x = 0; x < W; x++) { const xi = x % 16, tick = xi % 4 === 0, long = xi === 0; img.px(x, 4, idx(BZ, 5)); img.px(x, 5, idx(BZ, tick ? 1.4 : 3.6)); img.px(x, 6, idx(BZ, long ? 1.4 : 2.4)); }
    boards(img, 0, W, 7, 24, 2.8, { bh: 8, seed: 12 });
    T((x0) => { for (let y = 7; y < 24; y++) { img.px(x0 + 7, y, idx(WD, 1.2)); img.px(x0 + 8, y, idx(WD, 3.4)); } });
    for (let x = 0; x < W; x++) { img.px(x, 24, idx(WD, 3.8)); for (let y = 25; y < 28; y++) img.px(x, y, idx(WD, y === 27 ? 0.8 : 1.8)); }
  }));
  // 13. a stall roof: plank boards with a tarred edge board, a rafter end under each 16, and under them a plain indigo valance with a pale stripe,
  //     its edge scalloped in 8 px arcs
  K.push(mk('cmp_stall_roof', 'Tarred stall roof boards over an indigo valance', 26, OW, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3.4, 2.8], WD, dj); boards(img, 0, W, 4, 8, 2.6, { bh: 4, seed: 13 });
    fillR(img, 0, W, 8, [1.8, 1.2, 0.8], BK);
    T((x0) => { rc(img, x0 + 5, 11, 6, 5, (i, j) => idx(WD, 2.4 + (i === 5 ? 0.8 : 0) - (j === 4 ? 0.8 : 0))); });
    for (let x = 0; x < W; x++) { const xi = x % 8, edge = 22 + Math.round(3 * Math.sqrt(Math.max(0, 1 - Math.pow((xi - 3.5) / 4.2, 2)))); for (let y = 11; y < edge; y++) { if (x % 16 > 4 && x % 16 < 11 && y < 16) continue; const stripe = y >= 17 && y < 20; img.px(x, y, idx(stripe ? LS : CV, stripe ? 5 : (xi === 0 ? 2.6 : xi === 7 ? 4.4 : 3.6))); } }
  }));
  // 14. an awning frame: an oak top rail with iron hooks, and the green-and-linen striped valance (stripes 8 wide) hanging 14 under it, scalloped in 6 px arcs
  K.push(mk('cmp_awning_frame', 'Awning frame with a green and linen striped valance', 24, OW, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3.4, 2.4], WD, dj); fillR(img, 0, W, 4, [1.4], WD);
    T((x0) => { rc(img, x0 + 2, 5, 3, 2, idx(IR, 4)); rc(img, x0 + 11, 5, 3, 2, idx(IR, 4)); });
    for (let x = 0; x < W; x++) { const xi = x % 8, st = Math.floor((x % 16) / 8), edge = 18 + Math.round(2.5 * Math.sqrt(Math.max(0, 1 - Math.pow(((x % 6) - 2.5) / 3.2, 2))));
      for (let y = 5; y < edge; y++) { const fold = xi === 0 ? -1 : xi > 5 ? 0.6 : 0; img.px(x, y, st ? idx(LS, 5 + fold) : idx(GR, 3.2 + fold)); if (y === 5) img.px(x, y, idx(st ? LS : GR, st ? 3 : 2)); } }
  }));
  // 15. a gallows beam: an oak top chord, a lower rail, and a Warren truss of diagonal braces between them (a V to every tile) pinned at the joints
  K.push(mk('cmp_gallows_beam', 'Guild-board gallows beam on a braced truss', 30, OW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3], WD, dj); fillR(img, 0, W, 4, [1.4, 1], WD);
    for (let x = 0; x < W; x++) for (let y = 26; y < 30; y++) img.px(x, y, idx(WD, y === 26 ? 3.8 : y === 29 ? 0.8 : 2.6));
    T((x0) => { for (let s = 0; s < 2; s++) for (let t = 0; t < 20; t++) { const y = 6 + t, x = s ? x0 + 8 + Math.round((t * 8) / 20) : x0 + Math.round(8 - (t * 8) / 20) - 0; for (let k = 0; k < 3; k++) img.px(x + k - 1 + (s ? 0 : 0), y, idx(WD, 2.4 + (k === 2 ? 0.9 : k === 0 ? -0.7 : 0))); }
      for (const dx of [0, 8]) { rc(img, x0 + dx - 1, 25, 3, 3, (i, j) => idx(IR, (i === 0 || j === 2) ? 1.4 : 4.6)); } });
  }));
  // 16. a hoist beam: a square oak beam with a worn groove where the rope rides and an iron collar every 16; under the middle tile a pulley block (oak shell, iron
  //     cheeks, a sheave, hung from a shackle ring)
  K.push(mk('cmp_hoist_beam', 'Oak hoist beam with a hung pulley block', 30, OW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3.2], WD, dj);
    for (let y = 4; y < 12; y++) for (let x = 0; x < W; x++) { const g = hash(Math.floor(x / 9), y, 16); img.px(x, y, idx(WD, 3.2 + (g < 0.2 ? -0.7 : g > 0.9 ? 0.5 : 0) - (y > 9 ? 0.9 : 0) + (y === 6 || y === 7 ? 0.0 : 0))); }
    fillR(img, 0, W, 12, [1.2, 0.8], WD);
    T((x0, role) => { for (let y = 0; y < 14; y++) for (let i = 0; i < 3; i++) img.px(x0 + 12 + i, y, idx(IR, [2.4, 4, 3][i] + (y === 0 ? 0.8 : 0)));
      if (role === 'c' || role === 's' || role === 'm') { rc(img, x0 + 6, 14, 4, 3, idx(IR, 3.6)); rc(img, x0 + 7, 15, 2, 1, OI);
        rc(img, x0 + 4, 17, 8, 11, (i, j) => (i === 0 || i === 7) ? idx(IR, i ? 4.2 : 2) : idx(WD, j === 0 ? 3.8 : 2.6 + (j > 8 ? -0.8 : 0)));
        for (let a = 0; a < 20; a++) { const t = (a / 20) * 6.28; img.px(x0 + 8 + Math.round(Math.cos(t) * 2.4), 22 + Math.round(Math.sin(t) * 2.4), IR[1]); } rc(img, x0 + 7, 21, 2, 2, OI); rc(img, x0 + 6, 28, 4, 2, idx(IR, 3)); } });
  }));
  // 17. a scale beam: a brass balance beam, a graduated notch scale under its lit top, a pillar standing up from the foot in the middle tile (with a knife-edge boss),
  //     and at each end tile a brass dish hung from three chains
  K.push(mk('cmp_scale_beam', 'Brass balance beam with a pillar and hung dishes', 26, BZ[0], (img, n, W, T) => {
    slab(img, n, [4.8, 4.4, 3.8, 2.6], BZ, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0) + (y === 1 && x % 7 < 3 ? 0.0 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 4, idx(BZ, x % 4 === 0 ? 1.6 : 3.4)); if (x % 16 === 8) { img.px(x, 5, idx(BZ, 1.6)); img.px(x, 6, idx(BZ, 1.6)); } }
    for (let x = 0; x < W; x++) if (hash(x >> 2, 3, 17) < 0.2) { img.px(x, 1, idx(VG, 2)); img.px(x, 2, idx(VG, 1)); }
    T((x0, role) => { if (role === 'c' || role === 's') { rc(img, x0 + 5, 5, 6, 4, (i, j) => idx(BZ, j === 0 ? 5 : 3.2 - (i === 0 ? 1 : 0))); for (let y = 9; y < 26; y++) for (let i = 0; i < 4; i++) img.px(x0 + 6 + i, y, idx(IR, [2.2, 3.6, 4.4, 3][i])); rc(img, x0 + 3, 24, 10, 2, (i, j) => idx(IR, j === 0 ? 4.4 : 1.6)); }
      if (role === 'w' || role === 'e') { const cx = role === 'w' ? x0 + 8 : x0 + 8; for (const dx of [-5, 0, 5]) for (let y = 5; y < 15; y++) if (y % 2 === 0) img.px(cx + dx, y, idx(IR, 4)); else img.px(cx + dx, y, idx(IR, 2));
        for (let j = 0; j < 4; j++) for (let i = 0; i < 16; i++) { const inset = j === 0 ? 0 : j === 1 ? 0 : j === 2 ? 1 : 3; if (i < inset || i >= 16 - inset) continue; img.px(x0 + i, 15 + j, idx(BZ, j === 0 ? 5.2 : j === 3 ? 1.8 : 3.6 + (i > 11 ? 0.8 : 0))); } } });
  }));
  // 18. a hand-cart: plank bed, a side rail with a brass-capped stake socket, a stout axle under, and a spoked wheel of 16 across in the end tiles
  K.push(mk('cmp_cart_top', 'Hand-cart bed with a spoked wheel at each end', 30, OW, (img, n, W, T) => {
    slab(img, n, [4.6, 4.2, 3.4, 2.6], WD, dj); boards(img, 0, W, 4, 8, 2.8, { bh: 4, seed: 18 }); fillR(img, 0, W, 8, [1.2], WD);
    T((x0, role) => { rc(img, x0 + 6, 9, 4, 3, idx(WD, 2.6)); for (let y = 12; y < 16; y++) rc(img, x0, y, 16, 1, idx(WD, [3, 2.4, 1.8, 1][y - 12]));
      if (role === 'w' || role === 's' || role === 'e') wheel(img, x0 + 8, 22, 8, 8, 2); else rc(img, x0, 16, 16, 3, (i, j) => idx(WD, [2.2, 1.6, 0.8][j])); });
  }));
  // 19. a merchant's wagon: plank deck, a deep side-board with a painted indigo guild band and an iron strap and bolts at each tile, a dark bolster under with a
  //     hub-cap boss in the tile ends
  K.push(mk('cmp_wagon_bed', 'Merchant wagon deck and painted side-board', 32, OW, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3.4, 2.6], WD, dj);
    for (let y = 4; y < 20; y++) for (let x = 0; x < W; x++) { const j = y - 4; let c = idx(WD, 2.8 + (j % 8 === 0 ? 0.8 : j % 8 === 7 ? -1.6 : 0) + (hash(x >> 3, j >> 3, 19) < 0.1 ? -0.5 : 0)); if (j > 4 && j < 8) c = idx(CV, j === 5 ? 4.8 : j === 6 ? 3.6 : 2.6); img.px(x, y, c); }
    fillR(img, 0, W, 20, [1, 0.6], WD); for (let y = 22; y < 29; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, y === 22 ? 3 : y > 26 ? 0.8 : 1.6));
    T((x0, role) => { for (let y = 4; y < 20; y++) for (let i = 0; i < 3; i++) img.px(x0 + 6 + i, y, idx(IR, [2.2, 4.2, 3][i])); nail(img, x0 + 7, 7, IR, 5.4); nail(img, x0 + 7, 15, IR, 5.4);
      if (role === 'w' || role === 'e' || role === 's') { rc(img, x0 + (role === 'e' ? 8 : 2), 24, 6, 7, (i, j) => idx(IR, (i === 0 || j === 6) ? 1.6 : 3.6 + (i === 5 ? 1 : 0))); } });
  }));
  // 20. a weighing bench: an oak top, an apron, a lower shelf and, standing on it, a graduated set of iron weights (three to a tile: 8, 6 and 4 high, each a squat drum with a ring)
  //     the bench post at the east end of every tile
  K.push(mk('cmp_weights_bench', 'Weighing bench with a shelf of iron weights', 28, OW, (img, n, W, T) => {
    slab(img, n, [4.6, 4.2, 3.6, 2.6], WD, dj); fillR(img, 0, W, 4, [2.6, 1.2], WD); fillR(img, 0, W, 22, [3.6, 2.4, 1.6, 0.8, 0.6, 0.5].slice(0, 5), WD);
    T((x0) => { for (let y = 6; y < 27; y++) for (let i = 0; i < 3; i++) img.px(x0 + 13 + i, y, idx(WD, [1.6, 2.8, 3.4][i]));
      for (const [dx, w, h] of [[0, 6, 8], [6, 5, 6], [11, 4, 4]]) { const y0 = 22 - h; rc(img, x0 + dx, y0, w, h, (i, j) => (j === 0 || j === h - 1) && (i === 0 || i === w - 1) ? 0 : idx(BZ, 3.2 + (j === 0 ? 1.6 : 0) + (i === w - 1 ? 1.2 : 0) - (i === 0 ? 1 : 0) - (j === h - 1 ? 1.6 : 0) + (j === 2 && i > 0 && i < w - 1 ? -0.8 : 0))); rc(img, x0 + dx + (w >> 1) - 1, y0 - 2, 2, 2, idx(IR, 4.4)); } });
  }));
  // 21. two iron-bound crates stacked: the top crate with a hasp and a brass padlock hung on the middle tile, a strap up each side; the lower one braced by a plank X
  K.push(mk('cmp_padlock_crates', 'Stacked iron-bound crates with a padlocked hasp', 34, OW, (img, n, W, T) => {
    slab(img, n, [4.2, 3.8, 3.2, 2.4], WD, dj); boards(img, 0, W, 4, 16, 2.8, { bh: 4, seed: 21 }); fillR(img, 0, W, 16, [0.8], WD); boards(img, 0, W, 17, 34, 2.4, { bh: 17, seed: 22, seam: false });
    fillR(img, 0, W, 33, [0.8], WD);
    T((x0, role) => { for (const sx of [0, 13]) { for (let y = 4; y < 16; y++) for (let i = 0; i < 3; i++) img.px(x0 + sx + i, y, idx(IR, [2.4, 4.2, 3][i])); } for (let k = 0; k < 14; k++) { for (const [x, y] of [[x0 + 1 + k, 18 + k], [x0 + 14 - k, 18 + k]]) { img.px(x, y, idx(WD, 3.4)); img.px(x + 1 > x0 + 15 ? x : x + 1, y, idx(WD, 1.4)); } }
      if (role === 'c' || role === 's') { rc(img, x0 + 5, 5, 6, 6, (i, j) => idx(IR, (i === 0 || j === 5) ? 1.6 : 4)); rc(img, x0 + 6, 12, 4, 4, (i, j) => idx(BZ, j === 0 ? 5 : i === 3 ? 4.4 : 3)); } });
  }));
  // 22. a stack of wrapped bales: undyed canvas, two tarred rope lashings round each, vertical wrinkle runs and a stitched seam, the lower corners of each bale rounded
  K.push(mk('cmp_bale_stack', 'Canvas-wrapped bale, lashed with tarred rope', 26, BK[0], (img, n, W, T) => {
    slab(img, n, [3.6, 3, 2.4, 2], Z_GB, (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -1 : 0));
    for (let y = 4; y < 26; y++) for (let x = 0; x < W; x++) { const xi = x % 16; let t = 2.6 - (y > 20 ? 0.8 : 0) + (xi === 0 ? -1.2 : xi === 15 ? 0.6 : 0); if ((xi === 4 || xi === 5 || xi === 10) && y % 7 < 4) t -= 0.8; img.px(x, y, idx(Z_GB, t)); }
    for (const y of [8, 18]) for (let x = 0; x < W; x++) { img.px(x, y, idx(BK, 1 + (x % 6 < 3 ? 0.8 : 0))); img.px(x, y + 1, idx(BK, 0.6)); img.px(x, y + 2, idx(BK, 1.6)); }
    T((x0) => { for (let y = 11; y < 17; y += 2) { img.px(x0 + 7, y, idx(Z_GB, 1)); img.px(x0 + 8, y, idx(Z_GB, 1)); } });
  }));
  // 23. a loading-dock edge: planks with butt joints, an iron angle nosing (lit top and a dark underside), and under it the joist ends: six wide with a two-wide slot
  //     between, all carried by a plain stringer
  K.push(mk('cmp_dock_edge', 'Loading-dock edge with an iron nosing and joist ends', 24, OW, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3.6, 3.2], WD, (x, y) => (x % 16 === 7 && y > 0 && y < 4 ? -2 : 0)); 
    for (let x = 0; x < W; x++) for (let y = 4; y < 7; y++) img.px(x, y, idx(IR, y === 4 ? 4.8 : y === 5 ? 3.2 : 1.4));
    T((x0) => { for (const dx of [0, 8]) { rc(img, x0 + dx + 1, 7, 6, 11, (i, j) => idx(WD, 2.4 + (i === 5 ? 0.8 : 0) - (i === 0 ? 0.7 : 0) - (j === 10 ? 0.5 : 0))); } });
    for (let x = 0; x < W; x++) for (let y = 18; y < 24; y++) img.px(x, y, idx(WD, y === 18 ? 3.6 : y === 23 ? 0.6 : 2));
    for (let x = 0; x < W; x += 16) for (let y = 20; y < 22; y++) { img.px(x + 4, y, idx(IR, 4.4)); img.px(x + 5, y, idx(IR, 4.4)); }
  }));
  // 24. a scaffold plank: a thick plank with a wedge pin through each end, and under it the round putlog ends (6 across, lit right, a rope seizing round each)
  K.push(mk('cmp_scaffold_plank', 'Scaffold plank on putlog ends with seizings', 20, OW, (img, n, W, T) => {
    slab(img, n, [4.6, 4.2, 3.4, 2.4], WD, (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -1.6 : 0)); fillR(img, 0, W, 4, [1.2], WD);
    T((x0, role) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const d = Math.hypot(x - 3.5, y - 3.5); if (d > 4) continue; img.px(x0 + 4 + x, 5 + y, idx(WD, 2.8 + (x - y) * 0.22 - (d > 3 ? 0.6 : 0))); } 
      img.px(x0 + 6, 8, idx(WD, 1)); img.px(x0 + 7, 8, idx(WD, 1)); rope(img, x0 + 4, x0 + 12, 11 > 0 ? 16 : 16);
      if (role === 'w' || role === 's') { rc(img, x0 + 2, 1, 2, 5, idx(WD, 3.6)); rc(img, x0 + 2, 5, 3, 1, idx(WD, 1.2)); } if (role === 'e' || role === 's') { rc(img, x0 + 12, 1, 2, 5, idx(WD, 3.6)); rc(img, x0 + 11, 5, 3, 1, idx(WD, 1.2)); } });
  }));
  // 25. a hatch shelf: a hatch door laid open flat as a shelf: planked top, a recessed iron pull ring in the front edge of each tile, a strap hinge at the ends, a coaming
  //     frame under with its dark gap
  K.push(mk('cmp_hatch_shelf', 'Open hatch door with a recessed pull ring', 22, OW, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3.4, 2.8], WD, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.4 : 0)); boards(img, 0, W, 4, 10, 2.8, { bh: 6, seed: 25 }); fillR(img, 0, W, 10, [1.2], WD);
    for (let x = 0; x < W; x++) for (let y = 11; y < 15; y++) img.px(x, y, idx(WD, y === 11 ? 3.2 : y === 14 ? 0.8 : 2.2)); for (let x = 0; x < W; x++) for (let y = 15; y < 22; y++) img.px(x, y, idx(DP, y < 17 ? 0 : 1));
    T((x0, role) => { rc(img, x0 + 5, 5, 6, 4, DP[0]); for (let a = 0; a < 16; a++) { const t = (a / 16) * 6.28; img.px(x0 + 8 + Math.round(Math.cos(t) * 1.6), 7 + Math.round(Math.sin(t) * 1.2), IR[4]); }
      if (role === 'w' || role === 's') { strapH(img, x0, x0 + 8, 5, 3, 3.4); nail(img, x0 + 5, 6, IR, 5); } if (role === 'e' || role === 's') { strapH(img, x0 + 8, x0 + 16, 5, 3, 3.4); nail(img, x0 + 9, 6, IR, 5); }
      rc(img, x0 + 1, 15, 14, 2, idx(IR, 1.4)); });
  }));
  // 26. a strongbox: an iron-bound chest, a lid band with two iron rims, a strap at each tile edge studded with brass, and a brass lock plate with a keyhole in the middle tile
  K.push(mk('cmp_strongbox_top', 'Iron-bound strongbox with a brass lock plate', 22, OW, (img, n, W, T) => {
    slab(img, n, [3.6, 3.2, 2.8, 2.2], BK, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0)); fillR(img, 0, W, 4, [2.4, 1.2], BK);
    for (let x = 0; x < W; x++) { for (let y = 5; y < 7; y++) img.px(x, y, idx(IR, y === 5 ? 4.6 : 2)); }
    boards(img, 0, W, 7, 20, 2.4, { R: BK, bh: 6, seed: 26 }); for (let x = 0; x < W; x++) { for (let y = 20; y < 22; y++) img.px(x, y, idx(IR, y === 20 ? 4 : 1.4)); }
    T((x0, role) => { for (let y = 4; y < 22; y++) for (let i = 0; i < 4; i++) img.px(x0 + 6 + i, y, idx(IR, [2.2, 3.4, 4.4, 3][i])); for (const y of [9, 16]) { img.px(x0 + 7, y, idx(BZ, 5.4)); img.px(x0 + 8, y, idx(BZ, 5.4)); }
      if (role === 'c' || role === 's') { brassBox(img, x0 + 4, 8, 8, 8, 3.6); rc(img, x0 + 7, 10, 2, 2, OI); rc(img, x0 + 7, 12, 2, 2, OI); } });
  }));
  // 27. a signboard: the board's moulded top cap, then a face painted in indigo with a cream border and the guild's scales (a beam, two pans) in dull ochre, once to a tile
  K.push(mk('cmp_signboard_top', 'Painted guild signboard with scales', 24, OW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.4, 3.6, 2.4], WD, dj); fillR(img, 0, W, 4, [1.4], WD);
    for (let y = 5; y < 24; y++) for (let x = 0; x < W; x++) { let c = idx(CV, 2.6); if (y === 5 || y === 22) c = idx(WXr, y === 5 ? 0.4 : 0); else if (y === 6 || y === 21) c = idx(CV, 1.4); if (y === 23) c = idx(WD, 0.8); img.px(x, y, c); }
    T((x0) => { const X = x0 + 1; for (let i = 0; i < 14; i++) { img.px(X + i, 11, idx(BZ, 4)); img.px(X + i, 12, idx(BZ, 2.6)); } for (let y = 8; y < 20; y++) { img.px(X + 6, y, idx(BZ, 3.8)); img.px(X + 7, y, idx(BZ, 2.6)); }
      for (const cx of [0, 12]) { for (let y = 13; y < 16; y++) img.px(X + cx + 1, y, idx(BZ, 3)); for (let i = 0; i < 4; i++) { img.px(X + cx + i - 0, 16, idx(BZ, 4)); img.px(X + cx + i, 17, idx(BZ, 2.4)); } } rc(img, X + 4, 19, 6, 1, idx(BZ, 2.8)); });
  }));
  // 28. an iron bar fence: a flat top rail 4 high (the walk), balusters 2 wide, two to a tile with open air between, a lower rail with a bolt at each baluster foot
  K.push(mk('cmp_bar_fence', 'Iron bar fence: flat top rail and open balusters', 14, OI, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.4, 2.4], IR, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0));
    T((x0) => { for (const dx of [3, 11]) for (let y = 4; y < 11; y++) for (let i = 0; i < 2; i++) img.px(x0 + dx + i, y, idx(IR, i ? 4.4 : 2.4)); });
    for (let x = 0; x < W; x++) for (let y = 10; y < 14; y++) img.px(x, y, idx(IR, y === 10 ? 4 : y === 13 ? 1 : 2.8));
  }));
  // 29. a counting-house gallery: an oak deck on a deep rail, and under it a pierced apron of turned spindles (four to a tile, each with a swell) between an upper rail
  //     and a lower rail, open between them
  K.push(mk('cmp_counting_gallery', 'Oak gallery deck over a spindled apron', 26, OW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.4, 3.6, 2.8], WD, dj); fillR(img, 0, W, 4, [2.6, 1.8, 1], WD);
    T((x0) => { for (let s = 0; s < 4; s++) { const sx = x0 + s * 4 + 1; for (let y = 7; y < 20; y++) { const sw = y > 10 && y < 16 ? 3 : 2, ox = sw === 3 ? 0 : 0; for (let i = 0; i < sw; i++) img.px(sx + i, y, idx(WD, [1.8, 3.4, 4][i] + (y === 13 ? 0.4 : 0))); } } });
    for (let x = 0; x < W; x++) for (let y = 20; y < 26; y++) img.px(x, y, idx(WD, y === 20 ? 3.6 : y === 25 ? 0.6 : 2.2 + (y > 22 ? -0.6 : 0)));
  }));
  // 30. a shuttered shop's pent roof: dark slate courses (three high, lit lip), an oak fascia, and under it the folded shutter leaf: upright slats 6 wide with a strap and a
  //     hinge pin at each tile
  K.push(mk('cmp_shutter_pent', 'Slate pent roof over a folded shop shutter', 28, DP[0], (img, n, W, T) => {
    slab(img, n, [4, 3.6, 3, 2.2], DP, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -0.8 : 0) + ((x % 8 === 7) && y > 0 && y < 3 ? -0.6 : 0));
    for (let y = 4; y < 8; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(DP, [4.2, 3.4, 3, 1.6][y - 4] + (((x + (y > 5 ? 4 : 0)) % 8) === 0 ? -0.8 : 0)));
    fillR(img, 0, W, 8, [4, 3.2, 2.4, 1.2], WD);
    for (let y = 12; y < 28; y++) for (let x = 0; x < W; x++) { const xi = x % 16, sl = xi % 8; let t = 3 - (xi >= 8 ? 0.4 : 0); if (sl === 0) t = 1.2; else if (sl === 7) t += 0.8; if (y === 27) t = 0.8; img.px(x, y, idx(WD, t)); }
    T((x0) => { for (let i = 0; i < 16; i++) { img.px(x0 + i, 17, idx(IR, 4.4)); img.px(x0 + i, 18, idx(IR, 3)); img.px(x0 + i, 19, idx(IR, 1.4)); } nail(img, x0 + 3, 18, IR, 5.4); nail(img, x0 + 11, 18, IR, 5.4); rc(img, x0 + 6, 22, 4, 2, idx(IR, 3.6)); });
  }));
  return K;
}
