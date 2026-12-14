// Rookeries ledges, part B: eaves, sheds, lofts, tanks, sills (10).
//  rkp_eave_ledge | rkp_hood_ledge | rkp_lean_to_roof | rkp_shack_tin | rkp_loft_landing | rkp_cistern_lid | rkp_cistern_stand | rkp_keg_row | rkp_handrail_top | rkp_shutter_sill
import { mk, slab, fillR, rc, idx, hash, SIL, FELT, SHING, TN, RP, DECK, OLS, dj, boardsH, boardsV, rope, poleH, poleV, lashV, band, endGrain, mossy, nail, E } from './_plats_kit.mjs';

const OLB = E.bark[0], WDP = E.wood;
export function partB() {
  const K = [];
  // 11. an eave ledge: a tarred board on top (black-brown, a lit rim row), carried on an iron bracket to each tile: a wall plate down the east side and a brace in stepped runs up to the board.
  K.push(mk('rkp_eave_ledge', 'Tarred eave board on iron wall brackets', 20, OLB, (img, n, W, T) => {
    for (let y = 0; y < 5; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(E.bark, [4.2, 3.4, 2.8, 2.2, 1.2][y] + (x % 16 === 15 && y > 0 ? -0.8 : 0) + (y === 1 && hash(x >> 3, 1, 3) < 0.15 ? 0.6 : 0)));
    T((x0, role) => { if (role !== 'w' && role !== 'e' && role !== 's' && role !== 'c') return; rc(img, x0 + 12, 5, 3, 15, (i, j) => idx(TN, i === 0 ? 1.6 : i === 2 ? 4.4 : 2.8)); rc(img, x0 + 10, 18, 7, 2, (i, j) => idx(TN, j === 0 ? 3.8 : 1.8));
      for (let k = 0; k < 10; k++) { const x = x0 + 2 + k, y = 5 + k + 0; img.px(x + 0, y, idx(TN, 3.8)); img.px(x + 1, y, idx(TN, 2.6)); img.px(x, y + 1, idx(TN, 1.6)); }
      for (const ny of [8, 15]) img.px(x0 + 13, ny, idx(TN, 4.8)); });
  }));
  // 12. a window-head hood: a short board hood on top (a drip edge under its lip), a lintel board, and the tops of two jambs either side of a dark opening 10 wide in every tile.
  K.push(mk('rkp_hood_ledge', 'Window-head board hood over lintel and jambs', 15, OLS, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6], SIL, dj); for (let x = 0; x < W; x++) { img.px(x, 3, idx(SIL, 0.6)); }
    boardsH(img, W, 4, 8, 3.2, { bh: 4, seed: 17 });
    T((x0) => { for (let y = 8; y < 15; y++) { for (let i = 0; i < 3; i++) img.px(x0 + i, y, idx(SIL, [1.6, 2.4, 3.6][i])); for (let i = 13; i < 16; i++) img.px(x0 + i, y, idx(SIL, [1.6, 2.6, 3.6][i - 13])); for (let i = 3; i < 13; i++) img.px(x0 + i, y, idx(E.deep, 0.6)); } });
  }));
  // 13. a lean-to roof: two lapped courses of tarred board on top (each lit edge over its shadow lap), a drip batten, and rafter ends 4 wide cut square under it.
  K.push(mk('rkp_lean_to_roof', 'Lapped tarred boards on square rafter ends', 17, OLB, (img, n, W, T) => {
    for (let y = 0; y < 8; y++) for (let x = 0; x < W; x++) { const c = y < 4 ? 0 : 1, j = y % 4, off = c ? 8 : 0; let t = [4.0, 3.2, 2.6, 1.4][j] + (((x + off) % 16 === 0 && j > 0) ? -1.4 : 0); img.px(x, y, idx(E.bark, t)); }
    for (let x = 0; x < W; x++) { img.px(x, 8, idx(SIL, 3.4)); img.px(x, 9, idx(SIL, 1.6)); }
    T((x0, role, t) => { for (const dx of [2, 10]) rc(img, x0 + dx, 10, 4, 7, (i, j) => idx(SIL, 2.8 + (j === 0 ? 0.8 : 0) + (i === 3 ? 0.6 : 0) - (i === 0 ? 0.8 : 0))); });
  }));
  // 14. a shack roof: corrugated tin on top (a rib every 4 px, lit and dark), its rolled edge, and under it a pole rafter with a rope lashing at each end of every tile.
  K.push(mk('rkp_shack_tin', 'Corrugated tin shack roof on lashed pole purlins', 17, E.iron[0], (img, n, W, T) => {
    for (let y = 0; y < 6; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(TN, [3.4, 2.6, 2.4, 2.2, 2.0, 1.8][y] + (y === 0 ? 0 : [0.6, 0.3, -0.3, -0.6][x % 4])));
    for (let x = 0; x < W; x++) { const t = [4.0, 3.2, 2.2, 1.2]; for (let j = 0; j < 3; j++) img.px(x, 6 + j, idx(TN, t[j])); }
    poleH(img, 0, W, 9, 5, SIL, 2.6);
    T((x0) => { for (const dx of [3, 11]) for (let k = 0; k < 3; k++) { for (let j = 0; j < 5; j++) img.px(x0 + dx + k, 9 + j, idx(RP, j % 2 ? 1.6 : 3)); } for (let j = 14; j < 17; j++) img.px(x0 + 2, j, idx(RP, 1.4 + (j % 2))); });
  }));
  // 15. a pigeon-loft landing board: a plank 3 high with a lit edge on two short pegs a tile, and under it the loft front of upright boards with a dark nest hole 6 wide, 6 high to every tile.
  K.push(mk('rkp_loft_landing', 'Loft landing board over a row of nest holes', 13, OLS, (img, n, W, T) => {
    slab(img, n, [4.8, 4.0, 3.0], SIL, dj);
    boardsV(img, W, 3, 13, 2.6, { bw: 8, seed: 19 });
    T((x0) => { rc(img, x0 + 5, 4, 6, 6, (i, j) => idx(E.deep, (i === 0 || j === 0) ? 0 : 0.8)); rc(img, x0 + 4, 10, 8, 1, idx(SIL, 3.6)); rc(img, x0 + 4, 10, 1, 3, idx(SIL, 2)); });
  }));
  // 16. a cistern lid: the top is banded plank (a lit row), under it the tank's side of upright staves 4 wide with two iron hoops (3 rows) riveted at every 16, a wet green tide at the foot.
  K.push(mk('rkp_cistern_lid', 'Iron-banded stave tank under a plank lid', 24, OLB, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 2.6], SIL, dj);
    for (let y = 4; y < 24; y++) for (let x = 0; x < W; x++) { const xi = x % 4; let t = 2.8 + (xi === 0 ? -1.4 : xi === 3 ? 0.8 : 0) + (hash(x >> 2, y >> 3, 20) - 0.5) * 0.7; if (y > 19) t -= 0.7; img.px(x, y, idx(SIL, t)); }
    for (const hy of [7, 16]) for (let j = 0; j < 3; j++) for (let x = 0; x < W; x++) img.px(x, hy + j, idx(TN, [3.8, 2.6, 1.4][j]));
    T((x0, role, t) => { for (const hy of [8]) { img.px(x0 + 3, hy, idx(TN, 4.8)); img.px(x0 + 11, hy, idx(TN, 4.8)); } if (hash(t, 5, 21) < 0.7) mossy(img, x0 + 6, 21, 4, 2, 1.4); });
  }));
  // 17. a cistern stand: a thick plank 6 high across, on square posts 6 wide at the ends and middle of a run, each with a knee brace (a stepped strut 2 thick) up to the plank, standing on a
  //     flat stone pad 10 wide.
  K.push(mk('rkp_cistern_stand', 'Thick plank stand on braced posts and stone pads', 32, OLS, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3.0, 2.6, 1.4], SIL, dj);
    T((x0, role) => { const post = (px, dir) => { poleV(img, px, 6, 29, 6, SIL, 2.6); rc(img, px - 2, 29, 10, 3, (i, j) => idx(E.stone, 3.4 + (j === 0 ? 1 : 0) - (i === 0 ? 0.8 : 0))); for (let k = 0; k < 8; k++) { const bx = px + (dir > 0 ? 6 + k : -1 - k), by = 6 + 8 - k; img.px(bx, by, idx(SIL, 3.0)); img.px(bx, by + 1, idx(SIL, 2.0)); } };
      if (role === 'w' || role === 's') post(x0 + 3, 1); if (role === 'e' || role === 's') post(x0 + 7, -1); if (role === 'c') post(x0 + 5, 1); });
  }));
  // 18. a row of kegs: one 16 wide to a tile, the lid rim on top, staves 4 wide, two iron hoops, the belly one pixel proud and the foot one in; the wood a dull brown.
  K.push(mk('rkp_keg_row', 'A row of hooped kegs side by side', 26, E.wood[0], (img, n, W, T) => {
    for (let y = 0; y < 26; y++) for (let x = 0; x < W; x++) { const xi = x % 16, belly = (y < 3 || y > 22) ? 1 : 0; if (belly && (xi === 0 || xi === 15) && y === 25) continue;
      const st = xi % 4; let t = 2.8 + (st === 0 ? -1.0 : st === 3 ? 0.7 : 0) + (xi > 11 ? 0.3 : 0) + (hash(x >> 2, y >> 3, 22) - 0.5) * 0.5; if (y === 0) t = 4.2; else if (y === 1) t = 3.6; if (y > 21) t -= 0.7; img.px(x, y, idx(SIL, t)); }
    for (const hy of [5, 19]) for (let j = 0; j < 2; j++) for (let x = 0; x < W; x++) img.px(x, hy + j, idx(TN, j ? 1.4 : 3.4));
    for (let x = 0; x < W; x++) { img.px(x, 12, idx(TN, 2.8)); img.px(x, 13, idx(TN, 1.2)); }
    T((x0) => { rc(img, x0 + 6, 7, 4, 4, (i, j) => idx(E.deep, 0.4)); rc(img, x0 + 6, 10, 4, 1, idx(SIL, 1.2)); });
  }));
  // 19. a hand-rail he can stand on: a round rail 5 rows thick on top, a lower rail 3 rows at mid height, a foot rail at the bottom, and a post 4 wide every tile joining them; open air between.
  K.push(mk('rkp_handrail_top', 'Round top rail on posts with a mid and a foot rail', 22, OLS, (img, n, W, T) => {
    poleH(img, 0, W, 0, 5, SIL, 3.4); for (let x = 0; x < W; x++) { for (let j = 0; j < 3; j++) img.px(x, 10 + j, idx(SIL, [3.4, 2.6, 1.4][j])); for (let j = 0; j < 3; j++) img.px(x, 19 + j, idx(SIL, [3.2, 2.4, 1.2][j])); }
    T((x0) => { poleV(img, x0 + 6, 5, 22, 4, SIL, 2.8); nail(img, x0 + 7, 8, SIL, 2.4); });
  }));
  // 20. a shutter sill: the sill board proud on top (a lit nosing, a drip groove), a thinner apron under, and the feet of two shutter leaves 7 wide each with an iron strap hinge, either side of a dark gap.
  K.push(mk('rkp_shutter_sill', 'Window sill over the feet of two shutter leaves', 15, OLS, (img, n, W, T) => {
    slab(img, n, [5.0, 4.4, 3.8, 3.2], SIL, dj); for (let x = 0; x < W; x++) { img.px(x, 4, idx(SIL, 0.6)); for (let j = 5; j < 7; j++) img.px(x, j, idx(SIL, j === 5 ? 3.0 : 1.8)); }
    T((x0) => { for (const lx of [0, 9]) plank0(img, x0 + lx + (lx ? 0 : 1), 7, lx ? 6 : 7, 8); for (const hx of [x0 + 2, x0 + 10]) { for (let i = 0; i < 4; i++) img.px(hx + i, 9, idx(TN, i === 0 ? 2 : 3.6)); } });
  }));
  return K;
}
function plank0(img, x, y, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(SIL, 2.6 + (i === 0 ? -1.4 : i === w - 1 ? 0.8 : 0) + (j === h - 1 ? -1.2 : 0) + (i === 3 ? -0.8 : 0))); }
