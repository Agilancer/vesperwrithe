// Barracks ledges, part C: yard furniture (10).
//  bkp_trough_rim | bkp_wagon_bed | bkp_hay_bale_row | bkp_target_butt_top | bkp_mounting_block | bkp_stone_step_run | bkp_water_butt_lid | bkp_woodpile_top | bkp_drill_beam | bkp_well_curb
import { mk, slab, fillR, rc, idx, hash, cut, masonry, boardsH, postV, plate, bolt, strapH, ropeV, S, D, O, L, BR, I, GR, SLT, STR, MORT, ROPE, E, Z, OLS, OLW, OLB, OLR, OLG, OLI, TOP, jts } from './_plats_kit.mjs';

// a moss clump: 3 x 2 in two grasses (damp at a trough or well foot only)
const moss = (img, x, y) => { for (let j = 0; j < 2; j++) for (let i = 0; i < 3 + j; i++) img.px(x + i - j, y + j, idx(GR, j === 0 ? 2 : 1)); img.px(x + 2, y, idx(GR, 3)); };

export function partC() {
  const K = [];
  // 1. a horse trough: a hollowed stone's rim (lit, 5 thick), the dressed outer face in stack bond with an overflow notch and a bung plate, on a stone leg at each end of the run, moss at the foot
  K.push(mk('bkp_trough_rim', 'Stone horse-trough rim on legs, moss at the foot', 26, OLS, (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 1], S, jts); masonry(img, W, 5, 19, { bond: 'stack', b: 3, ch: 7, seed: 51 });
    T((x0, role, t) => { if (t % 2 === 0) { rc(img, x0 + 5, 7, 6, 3, S[0]); rc(img, x0 + 5, 10, 6, 1, S[4]); } else { plate(img, x0 + 7, 11, 3, 3); } });
    for (const [x, w] of [[0, 6], [W - 6, 6]]) rc(img, x, 19, w, 7, (i, j) => idx(S, j === 0 ? 1 : i === w - 1 ? 4 : i === 0 ? 1 : 3 - (j > 5 ? 1 : 0)));
    moss(img, 2, 22); moss(img, W - 6, 21);
  }));
  // 2. a wagon bed seen from the side: a top rail board, three side planks with iron straps every 16 and a stake socket, the bolster beam under it between two hub caps
  K.push(mk('bkp_wagon_bed', 'Wagon bed rail, side boards, straps and bolster', 22, OLW, (img, n, W, T) => {
    boardsH(img, 0, W, 0, 5, D, 3, { bh: 5, seed: 52, dt: true }); boardsH(img, 0, W, 5, 17, O, 3, { bh: 4, seed: 53 });
    T((x0) => { strapH(img, x0 + 2, x0 + 5, 5, 12, 3); bolt(img, x0 + 3, 7, I, 5); bolt(img, x0 + 3, 13, I, 5); rc(img, x0 + 10, 1, 3, 4, (i, j) => I[i === 0 ? 2 : 3]); });
    for (let y = 17; y < 22; y++) for (let x = 2; x < W - 2; x++) img.px(x, y, idx(O, y === 17 ? 1 : y === 18 ? 4 : y === 21 ? 1 : 3));
    for (const hx of [0, W - 4]) rc(img, hx, 16, 4, 6, (i, j) => I[j === 0 ? 4 : i === 3 ? 4 : i === 0 ? 1 : 3]);
  }));
  // 3. a row of hay bales, one per tile: straw laid in broken lines, two twine bands, a dark joint between bales, a few stalks sticking out of the corners
  K.push(mk('bkp_hay_bale_row', 'A row of twine-bound hay bales', 24, OLR, (img, n, W, T) => {
    for (let y = 0; y < 22; y++) for (let x = 0; x < W; x++) { const g = hash((x + y * 5) >> 2, y, 54); let t = 2 + (g < 0.25 ? -1 : g > 0.75 ? 1 : 0); if (y === 0) t = 3; if (y === 1) t = 2 + (g > 0.5 ? 1 : 0); if (y > 19) t -= 1; if (x % 16 === 15 && y > 1) t = 0; img.px(x, y, idx(STR, t)); }
    T((x0) => { for (const dx of [3, 10]) for (let y = 1; y < 22; y++) { img.px(x0 + dx, y, idx(ROPE, 3)); img.px(x0 + dx + 1, y, idx(ROPE, 1)); } for (const [dx, dy] of [[0, 19], [14, 20]]) { img.px(x0 + dx, 22 + (dy > 19 ? 0 : 0), idx(STR, 3)); img.px(x0 + dx, 23, idx(STR, 2)); } });
    cut(img, (x, y) => y > 21 && !(x % 16 === 0 || x % 16 === 14));
  }));
  // 4. a target butt's top: a turf cap in dull greens over a face of upright deal staves held by two cross-rails, heavy end posts, iron cleats
  K.push(mk('bkp_target_butt_top', 'Turf-capped target butt with a timber face', 30, OLG, (img, n, W, T) => {
    for (let y = 0; y < 7; y++) for (let x = 0; x < W; x++) { const g = hash(x >> 1, y, 55); img.px(x, y, idx(GR, [2, 2, 1, 1, 1, 0, 0][y] + (g > 0.8 && y < 4 ? 1 : 0) - (g < 0.15 && y > 0 ? 1 : 0))); }
    for (let x = 0; x < W; x++) for (let y = 7; y < 29; y++) { const xi = x % 6; img.px(x, y, idx(O, y === 7 ? 1 : xi === 0 ? 1 : xi === 5 ? 4 : 3 - (hash(x / 6 | 0, y >> 3, 56) < 0.2 ? 1 : 0))); }
    for (const ry of [11, 23]) { fillR(img, 0, W, ry, [4, 3, 3, 1], O); }
    T((x0) => { plate(img, x0 + 6, 11, 4, 4); bolt(img, x0 + 7, 12, I, 5); plate(img, x0 + 6, 23, 4, 4); });
    postV(img, 0, 7, 29, 4, D, 3); postV(img, W - 4, 7, 29, 4, D, 3);
  }));
  // 5. a mounting block: one dressed block, chamfered at the top edge, a worn dip in its tread, an iron hitching ring on a plate in the face, on a plinth course that steps out 2 at the ends
  K.push(mk('bkp_mounting_block', 'Dressed mounting block with a hitching ring', 26, OLS, (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2], S, (x, y) => (x % 16 === 15 && y > 0 && y < 5 ? -1 : 0) + (y === 0 && x % 16 > 4 && x % 16 < 11 ? -1 : 0)); masonry(img, W, 5, 26, { bond: 'stack', b: 3, ch: 7, seed: 57 });
    T((x0, role, t) => { plate(img, x0 + 5, 10, 6, 6); for (let a = 0; a < 14; a++) { const q = (a / 14) * 6.28; img.px(x0 + 8 + Math.round(Math.cos(q) * 2.5), 14 + Math.round(Math.sin(q) * 2.5), I[a < 5 ? 5 : 3]); } });
    cut(img, (x, y) => y < 5 && false); fillR(img, 0, W, 22, [1, 2, 1, 0], S);
  }));
  // 6. a worn stone step: a tread 5 thick with a rounded nose and a pale dip worn in the middle of each tile, over a brick riser in running bond
  K.push(mk('bkp_stone_step_run', 'Worn stone tread over a brick riser', 22, OLS, (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 2], S, (x, y) => (y === 0 && x % 16 > 3 && x % 16 < 12 ? 0 : 0) + (y > 0 && y < 4 && x % 16 > 4 && x % 16 < 11 ? 1 : 0) + (x % 16 === 15 && y > 0 && y < 4 ? -1 : 0));
    fillR(img, 0, W, 5, [0], S); masonry(img, W, 6, 22, { R: BR, b: 3, bond: 'run', ch: 8, M: MORT, mt: 2, seed: 58 });
  }));
  // 7. rain butts in a row, one a tile: a lid of planks 4 thick, staves in vertical lines, two iron hoops, the belly bulging a pixel at each end of the run
  K.push(mk('bkp_water_butt_lid', 'Rain butts: plank lids over hooped staves', 30, OLW, (img, n, W, T) => {
    boardsH(img, 0, W, 0, 4, D, 3, { bh: 4, seed: 59, dt: true }); fillR(img, 0, W, 4, [1], O);
    for (let y = 5; y < 29; y++) for (let x = 0; x < W; x++) { const xi = x % 4; img.px(x, y, idx(O, xi === 0 ? 1 : xi === 3 ? 4 : 3 - (hash(x >> 2, y >> 3, 60) < 0.2 ? 1 : 0) - (y > 26 ? 1 : 0))); }
    for (const hy of [7, 23]) for (let j = 0; j < 2; j++) for (let x = 0; x < W; x++) img.px(x, hy + j, idx(I, j === 0 ? 4 : 2));
    for (let x = 0; x < W; x++) if (x % 16 === 15) for (let y = 5; y < 29; y++) img.px(x, y, idx(O, 0));
    cut(img, (x, y) => (y > 26 || y < 6) && (x % 16 === 0) && y > 4 && false);
  }));
  // 8. a woodpile: a cap board over the stacked log ends (round, 8 across, with growth rings), the gaps between them dark
  K.push(mk('bkp_woodpile_top', 'Woodpile under a cap board, log ends showing', 32, OLW, (img, n, W, T) => {
    boardsH(img, 0, W, 0, 4, O, 3, { bh: 4, seed: 61 }); for (let y = 4; y < 31; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(O, 0));
    for (let r = 0; r < 3; r++) for (let k = -1; k < Math.ceil(W / 8) + 1; k++) { const cx = 4 + k * 8 + (r % 2) * 4, cy = 9 + r * 7;
      for (let j = -4; j <= 3; j++) for (let i = -4; i <= 3; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d > 4.1) continue; const ring = d < 1.2 ? 1 : d < 2.2 ? 3 : d < 3.2 ? 2 : 1; const lit = (i + 0.5) - (j + 0.5) > 3 ? 1 : 0; if (cx + i >= 0 && cx + i < W) img.px(cx + i, cy + j, d > 3.3 ? idx(E.bark, 2 + lit) : idx(Z.rag, ring + 0)); } }
    cut(img, (x, y) => y > 28 && true && ((x + 4) % 8 < 3 || y > 30));
  }));
  // 9. a drill beam: a round pole 10 thick shaded as a cylinder, lashed with rope at every tile, on an iron saddle, the cut ends showing rings
  K.push(mk('bkp_drill_beam', 'Round drill beam, rope-lashed on iron saddles', 15, OLW, (img, n, W, T) => {
    for (let y = 0; y < 10; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(D, [4, 4, 3, 3, 3, 2, 2, 1, 1, 0][y] + (hash(x >> 3, y >> 1, 62) < 0.1 ? -1 : 0)));
    for (let x = 0; x < W; x++) if (x % 16 === 15) for (let y = 1; y < 10; y++) img.px(x, y, idx(D, 1));
    T((x0) => { for (const dx of [6, 7, 8]) for (let y = 1; y < 10; y++) img.px(x0 + dx, y, idx(ROPE, dx === 7 ? 3 : dx === 6 ? 2 : 1)); plate(img, x0 + 5, 10, 6, 4); });
    cut(img, (x, y) => y === 9 && (x === 0 || x === W - 1));
    for (let y = 1; y < 9; y++) { img.px(0, y, idx(D, (y % 3 === 1) ? 5 : 2)); img.px(W - 1, y, idx(D, (y % 3 === 1) ? 1 : 3)); }
  }));
  // 10. a well curb: a lit rim, courses of squared stone with an iron hoop and its bolts, a rope groove worn in the rim's front, damp moss at the foot
  K.push(mk('bkp_well_curb', 'Well curb with an iron hoop and a rope-worn groove', 28, OLS, (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3], S, jts); masonry(img, W, 4, 27, { bond: 'run', b: 2, ch: 6, seed: 63 });
    for (const hy of [13]) for (let j = 0; j < 3; j++) for (let x = 0; x < W; x++) img.px(x, hy + j, idx(I, j === 0 ? 4 : j === 1 ? 3 : 1));
    T((x0, role, t) => { bolt(img, x0 + 3, 14, I, 5); bolt(img, x0 + 11, 14, I, 5); if (t % 2 === 0) { rc(img, x0 + 5, 4, 6, 3, S[0]); rc(img, x0 + 5, 7, 6, 1, S[4]); } });
    moss(img, 4, 24); moss(img, W - 8, 25);
  }));
  return K;
}
