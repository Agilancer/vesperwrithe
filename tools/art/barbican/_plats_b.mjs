// Barbican ledges, part B: timber, yard stacks and iron (16).
//  bbp_hoarding_gallery | bbp_tollbooth_roof | bbp_guardpost_roof | bbp_winch_beam | bbp_capstan_deck | bbp_axle_beam | bbp_scaffold_plank | bbp_ladder_head | bbp_timber_landing | bbp_crate_stack | bbp_cart_bed | bbp_barrel_row | bbp_sandbag_wall | bbp_kennel_roof | bbp_rack_top | bbp_lamp_arm
import { mk, slab, fillR, rc, idx, hash, boards, post, nail, strapH, strapV, brace, ST, DP, IR, WD, BK, EA, WX, OLW, OLS, OLI } from './_plats_kit.mjs';

const DECK = [4.2, 3.8, 3.2, 2.4];
const dj = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.2 : 0);

export function partB() {
  const K = [];
  // 15. a hoarding gallery: oak floor on a deep fascia beam, an upright every 16 with a knee brace each side, all pegged
  K.push(mk('bbp_hoarding_gallery', 'Timber hoarding gallery on posts and knee braces', 32, OLW, (img, n, W, T) => {
    slab(img, n, DECK, WD, dj); fillR(img, 0, W, 4, [1.4], WD); boards(img, 0, W, 5, 11, 2.7, { bh: 6, seed: 4 }); fillR(img, 0, W, 11, [1.2], WD);
    T((x0) => { post(img, x0 + 6, 11, 32, 4, 2.6); brace(img, x0 + 2, 19, x0 + 5, 15, 2); brace(img, x0 + 11, 15, x0 + 14, 19, 2); nail(img, x0 + 7, 14, IR, 5); nail(img, x0 + 7, 24, IR, 5); rc(img, x0 + 5, 30, 6, 2, WD[1]); });
  }));
  // 16. a toll booth roof: tarred planks with a lit tar skin, an eaves board with a drip groove, the rafter feet as square blocks
  K.push(mk('bbp_tollbooth_roof', 'Tarred toll-booth roof on rafter feet', 20, OLW, (img, n, W, T) => {
    slab(img, n, [3.6, 3, 2.6, 2.2], BK, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.4 : 0) + (y === 0 && x % 16 > 3 && x % 16 < 9 ? 0.6 : 0));
    boards(img, 0, W, 4, 9, 2.4, { R: BK, bh: 5, seed: 9 }); fillR(img, 0, W, 9, [1.4, 0.4], BK); fillR(img, 0, W, 11, [3, 2.4, 1.6], WD);
    T((x0) => { rc(img, x0 + 5, 14, 6, 6, (i, j) => idx(WD, 2.4 + (i === 5 ? 0.8 : 0) - (j === 5 ? 0.8 : 0))); rc(img, x0 + 7, 16, 2, 2, WD[1]); });
  }));
  // 17. a guard-post roof of pale oak boards, each board lapping the last, an overhanging eave board and a pegged rafter
  K.push(mk('bbp_guardpost_roof', 'Pale-oak guard-post roof with an eave board', 22, OLW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.4, 3.8, 3], WD, dj); boards(img, 0, W, 4, 12, 3.8, { bh: 4, seed: 15, t: (x, y) => (y > 10 ? -0.4 : 0) }); fillR(img, 0, W, 12, [1.6, 3.4, 3, 2.4, 1.4], WD);
    T((x0) => { post(img, x0 + 6, 17, 22, 4, 2.4); nail(img, x0 + 10, 14, IR, 5); });
  }));
  // 18. a winch beam: a square oak beam 12 deep, an iron strap round it every 16 with washers and pins, a wear groove where the rope rides
  K.push(mk('bbp_winch_beam', 'Iron-pinned oak winch beam', 20, OLW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3.2], WD, dj);
    for (let y = 4; y < 16; y++) for (let x = 0; x < W; x++) { const g = hash(Math.floor(x / 9), y, 6); img.px(x, y, idx(WD, 3.2 + (g < 0.2 ? -0.7 : g > 0.9 ? 0.5 : 0) - (y > 12 ? 0.8 : 0) + (y === 15 ? -0.6 : 0))); }
    fillR(img, 0, W, 16, [1.4, 0.8], WD);
    T((x0) => { for (let y = 0; y < 18; y++) for (let i = 0; i < 4; i++) img.px(x0 + 6 + i, y, idx(IR, [2.4, 3.6, 4.4, 3][i] + (y === 0 ? 0.8 : y === 17 ? -1 : 0))); nail(img, x0 + 7, 7, IR, 5); nail(img, x0 + 7, 12, IR, 5); });
  }));
  // 19. a capstan deck: planks on round bearer-logs whose ends show, a strapped rim at the edge with the square sockets where the bars are shipped
  K.push(mk('bbp_capstan_deck', 'Capstan deck with bar sockets on log bearers', 24, OLW, (img, n, W, T) => {
    slab(img, n, DECK, WD, dj); fillR(img, 0, W, 4, [2.4], WD); strapH(img, 0, W, 5, 3, 3.2);
    T((x0) => { rc(img, x0 + 5, 5, 5, 3, DP[0]); rc(img, x0 + 5, 5, 5, 1, DP[2]); rc(img, x0 + 3, 10, 10, 10, (i, j) => idx(WD, 2.6 + (i === 9 ? 0.8 : i === 0 ? -0.7 : 0) + (j === 0 ? 0.6 : j === 9 ? -1 : 0) + ((i === 4 || i === 5) && j > 2 && j < 8 ? -0.5 : 0))); rc(img, x0 + 5, 12, 2, 6, WD[1]); });
  }));
  // 20. a drum axle: a round oak shaft seen from the side, shaded top to foot, iron hoops with keys every 16
  K.push(mk('bbp_axle_beam', 'Round oak drum-axle with iron hoops', 22, OLW, (img, n, W, T) => {
    const prof = [5.2, 4.6, 4.2, 3.8, 3.6, 3.4, 3.2, 3, 2.8, 2.5, 2.2, 1.9, 1.5, 1.2, 1]; // 15 rows of a cylinder, lit at the top
    prof.forEach((t, y) => { for (let x = 0; x < W; x++) { const g = hash(Math.floor(x / 10), y >> 1, 9); img.px(x, y, idx(WD, t + (g < 0.2 && y > 0 ? -0.6 : 0))); } });
    T((x0) => { for (let y = 0; y < 15; y++) for (let i = 0; i < 4; i++) img.px(x0 + 5 + i, y, idx(IR, [2.4, 3.6, 4.4, 3][i] + (y < 2 ? 0.8 : y > 11 ? -1 : 0))); rc(img, x0 + 6, 4, 2, 4, IR[1]); rc(img, x0 + 12, 6, 2, 5, WD[0]); });
    fillR(img, 0, W, 15, [0.4], WD);
    // a pair of iron bearings the shaft turns in, 6 wide, under the middle of each run's end tiles
    T((x0, role) => { if (role === 'w' || role === 'e' || role === 's') { rc(img, x0 + 4, 15, 8, 7, (i, j) => idx(IR, 3 + (i === 7 ? 1 : i === 0 ? -1 : 0) - (j === 6 ? 1.2 : 0))); rc(img, x0 + 6, 17, 4, 3, IR[0]); } });
  }));
  // 21. a scaffold plank: a 4 thick board over putlog ends (square timbers poking out of the wall), each pinned with a wedge
  K.push(mk('bbp_scaffold_plank', 'Scaffold plank on wedge-pinned putlogs', 14, OLW, (img, n, W, T) => {
    slab(img, n, [4.4, 3.8, 3.2, 2.2], WD, dj);
    T((x0) => { rc(img, x0 + 4, 4, 8, 7, (i, j) => idx(WD, 2.8 + (i === 7 ? 0.8 : i === 0 ? -0.6 : 0) + (j === 0 ? 0.5 : j === 6 ? -1 : 0))); rc(img, x0 + 6, 6, 4, 3, WD[1]); rc(img, x0 + 7, 7, 2, 2, WD[3]); brace(img, x0 + 11, 4, x0 + 13, 8, 1, WD, 0.6); });
  }));
  // 21b. the winch-house's galleries: the beam alone, eight thick. What carries it is the Bull's own iron (the `beam` frames of
  // tools/art/bosses/barbican.mjs, laid over it as long as he is in the room, living or dead), so nothing is drawn under it here
  K.push(mk('bbp_gallery_board', 'Gallery beam of the winch-house, its brackets drawn by the Bull\'s own pack', 8, OLW, (img, n, W) => {
    slab(img, n, [4.4, 3.8, 3.2, 2.4], WD, dj); fillR(img, 0, W, 4, [2.6, 2.4, 1.8, 1], WD);
  }));
  // 22. a ladder-head platform: boards on a fascia, the ladder's two rails and rungs showing under the west end, shod in iron at the foot
  K.push(mk('bbp_ladder_head', 'Platform over a ladder-head', 34, OLW, (img, n, W, T) => {
    slab(img, n, DECK, WD, dj); fillR(img, 0, W, 4, [1.6, 2.6, 2.2, 1.2], WD);
    T((x0, role) => { if (role === 'w' || role === 's') { for (const rx of [x0 + 3, x0 + 10]) { post(img, rx, 8, 34, 3, 2.8); rc(img, rx - 1, 32, 5, 2, (i, j) => IR[j ? 1 : 4]); } for (let y = 12; y < 32; y += 6) { rc(img, x0 + 6, y, 4, 2, (i, j) => idx(WD, j ? 1.8 : 3.8)); } } });
  }));
  // 23. a timber landing: boards, joist ends 6 deep every 16 with a peg, a newel at each end running to the floor below with an iron cap-plate
  K.push(mk('bbp_timber_landing', 'Timber landing on joists and newel posts', 32, OLW, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3.4, 2.6], WD, dj); fillR(img, 0, W, 4, [1.2], WD);
    T((x0, role) => { rc(img, x0 + 2, 5, 12, 6, (i, j) => idx(WD, 2.8 + (i > 9 ? 0.7 : i < 1 ? -0.7 : 0) - (j === 5 ? 0.8 : j === 0 ? -0.4 : 0))); rc(img, x0 + 7, 7, 2, 2, WD[1]);
      if (role === 'w' || role === 's') { post(img, x0 + 1, 11, 32, 4, 2.6); rc(img, x0, 10, 6, 2, IR[3]); } if (role === 'e' || role === 's') { post(img, x0 + 10, 11, 32, 4, 2.6); rc(img, x0 + 9, 10, 6, 2, IR[3]); } });
  }));
  // 24. two crates stacked: the top crate's lid planks make the walking row, slatted sides, corner posts and a diagonal batten; the lower crate half a crate along
  K.push(mk('bbp_crate_stack', 'Two stacked slatted crates', 32, OLW, (img, n, W, T) => {
    for (const [y0, off, b] of [[0, 0, 3.6], [16, 8, 3.2]]) for (let y = 0; y < 16; y++) for (let x = 0; x < W; x++) { const xi = (x + off) % 16, post_ = xi < 2 || xi > 13, slat = y % 5 === 4;
      let t = b + (post_ ? (xi < 2 ? -0.6 : 0.6) : 0) + (slat && !post_ ? -1.2 : 0) + (y === 0 ? 1 : y === 15 ? -1.6 : 0) + (hash(Math.floor((x + off) / 16), y >> 2, 3 + y0) < 0.15 ? -0.5 : 0); if (y0 === 0 && y === 0) t = [4.8][0]; img.px(x, y0 + y, idx(WD, t)); }
    T((x0) => { brace(img, x0 + 3, 12, x0 + 12, 3, 1, WD, 1.6); for (const [x, y] of [[x0 + 2, 3], [x0 + 12, 3], [x0 + 2, 12], [x0 + 12, 12]]) nail(img, x, y, IR, 4.6); brace(img, x0 + 11, 20, x0 + 20, 29, 1, WD, 1.6); });
    for (let x = 0; x < W; x++) img.px(x, 16, idx(WD, 0.6));
  }));
  // 25. a toll-wagon bed: floor boards, a sideboard 8 high strapped at each end with stake pockets, the underframe bearer and axle-box below
  K.push(mk('bbp_cart_bed', 'Toll-wagon bed with sideboard and underframe', 26, OLW, (img, n, W, T) => {
    slab(img, n, DECK, WD, dj); boards(img, 0, W, 4, 12, 3, { bh: 8, seed: 17 }); fillR(img, 0, W, 12, [1.4, 2.8, 2.6, 2, 1.2], WD);
    T((x0) => { rc(img, x0 + 5, 5, 6, 6, DP[1]); rc(img, x0 + 6, 5, 4, 5, WD[0]); strapH(img, x0, x0 + 16, 8, 2, 3.4); rc(img, x0 + 4, 17, 8, 9, (i, j) => IR[(i === 0 || j === 8) ? 1 : i === 7 ? 4 : 3]); rc(img, x0 + 7, 19, 2, 2, IR[0]); });
  }));
  // 26. a row of barrels: lids of planks on top, the staves shaded round (dark west, lit east), two iron hoops
  K.push(mk('bbp_barrel_row', 'Row of hooped barrels, planked lids', 32, OLW, (img, n, W, T) => {
    for (let y = 0; y < 32; y++) for (let x = 0; x < W; x++) { const xi = x % 16, u = Math.abs(xi - 7.5) / 8, bulge = y < 3 ? 1 : 1 - Math.pow(Math.abs(y - 16) / 16, 2) * 0.2;
      if (u > bulge) { if (y > 2) continue; } let t = 3.6 - (xi < 4 ? 1.2 : xi < 8 ? 0.3 : xi < 12 ? 0.8 : 0.2) + (xi === 15 ? -0.8 : 0) - (y > 26 ? 0.8 : 0); if (xi % 4 === 0 && y > 2) t -= 0.8; if (y < 3) t = [4.8, 4, 3.4][y] - (xi % 8 === 0 && y > 0 ? 1.4 : 0); img.px(x, y, idx(WD, t)); }
    for (const hy of [7, 21]) for (let x = 0; x < W; x++) { const xi = x % 16; if (Math.abs(xi - 7.5) / 8 > 0.97) continue; img.px(x, hy, idx(IR, xi < 6 ? 2.4 : 4.2)); img.px(x, hy + 1, idx(IR, xi < 6 ? 1.6 : 3)); img.px(x, hy + 2, idx(IR, 1.2)); }
    for (let x = 0; x < W; x++) if (x % 16 === 0 || x % 16 === 15) for (let y = 4; y < 29; y += 1) if (!(img.get(x, y) >>> 24)) { /* gap between barrels stays open: the barrels touch only at the belly */ }
  }));
  // 27. a sandbag wall: sacks 16 x 6 laid in stretcher bond, the cloth earth-brown, each tied at the neck and sagging at its belly
  K.push(mk('bbp_sandbag_wall', 'Sandbag wall of stretcher-laid sacks', 24, OLW, (img, n, W, T) => {
    for (let y = 0; y < 24; y++) for (let x = 0; x < W; x++) { const r = Math.floor(y / 6), j = y % 6, off = (r % 2) * 8, xi = (x + off) % 16, u = (xi - 7.5) / 8;
      let t = 4 + (j === 0 ? 0.8 : j === 5 ? -1.4 : 0) + (xi < 3 ? -0.8 : xi > 12 ? 0.6 : 0) + (hash(Math.floor((x + off) / 16), r, 6) - 0.5) * 0.8 + (Math.abs(u) > 0.8 && (j === 0 || j === 5) ? -0.6 : 0);
      if (xi === 0 || (j === 5 && y < 23)) t = 1.2; if (y === 0) t = 5; img.px(x, y, idx(EA, t)); }
    T((x0) => { for (const [x, y] of [[x0 + 5, 2], [x0 + 13, 8], [x0 + 5, 14], [x0 + 13, 20]]) { img.px(x, y, WD[1]); img.px(x + 1, y, WD[3]); } });
  }));
  // 28. a kennel roof: shingles in scalloped courses 5 high, a ridge board along the top row, the feet of the last course blunt
  K.push(mk('bbp_kennel_roof', 'Shingled kennel roof under a ridge board', 22, OLW, (img, n, W, T) => {
    slab(img, n, [4.6, 4, 3.2], WD, dj);
    for (let c = 0; c < 3; c++) { const y0 = 3 + c * 6; for (let y = 0; y < 6; y++) for (let x = 0; x < W; x++) { const xi = (x + (c % 2) * 4) % 8, d = y > 3 ? (xi === 0 || xi === 7 ? 1 : 0) : 0; if (y === 5 && (xi < 1 || xi > 6)) continue; let t = 2.8 + (y === 0 ? -1 : y === 1 ? 0.8 : y === 5 ? -1.4 : 0) + (xi === 7 ? 0.6 : xi === 0 ? -0.8 : 0) + (hash(Math.floor((x + (c % 2) * 4) / 8), c, 5) - 0.5) * 0.8; img.px(x, y0 + y, idx(WD, t)); } }
    fillR(img, 0, W, 21, [0.8], WD);
  }));
  // 29. the top rail of a plain rack: a beam 6 deep pegged for pole-heads (peg holes only, nothing hung), posts to a lower rail, open between
  K.push(mk('bbp_rack_top', 'Plain rack: pegged top rail, posts, lower rail', 26, OLW, (img, n, W, T) => {
    slab(img, n, DECK, WD, dj); fillR(img, 0, W, 4, [2, 1.2], WD);
    T((x0) => { post(img, x0 + 6, 6, 22, 4, 2.6); for (const px of [x0 + 2, x0 + 12]) rc(img, px, 3, 2, 2, DP[0]); });
    fillR(img, 0, W, 17, [3.6, 3, 2.2, 1.2], WD);
    T((x0) => { rc(img, x0 + 6, 14, 4, 2, WD[1]); });
    for (let x = 0; x < W; x++) img.px(x, 21, idx(WD, 0.8));
  }));
  // 30. a lamp-post arm: an iron bar a hand's width, trussed to a lower strap by flat ties, riveted, the scroll at the tile joint blunt
  K.push(mk('bbp_lamp_arm', 'Trussed iron bracket arm', 18, OLI, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.4, 2.6], IR, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0));
    fillR(img, 0, W, 10, [3.4, 3, 2.2, 1.2], IR);
    T((x0) => { for (let y = 4; y < 10; y++) for (let i = 0; i < 3; i++) img.px(x0 + 6 + i, y, IR[i === 0 ? 2 : i === 2 ? 4 : 3]); nail(img, x0 + 2, 2, IR, 5); nail(img, x0 + 12, 2, IR, 5); nail(img, x0 + 2, 11, IR, 5); nail(img, x0 + 12, 11, IR, 5); });
  }));
  return K;
}
