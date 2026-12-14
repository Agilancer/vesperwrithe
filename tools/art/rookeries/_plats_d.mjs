// Rookeries ledges, part D: ten hung on chains from eye plates (the room draws the chain up from the eyes at each end), with ropes, tails and hangings of their own.
//  rkp_rope_bridge | rkp_rope_bridge_net | rkp_swing_plank | rkp_hoist_board | rkp_loft_crates | rkp_washing_deck | rkp_basket_tray | rkp_sign_shelf | rkp_rope_ladder_step | rkp_pulley_lift
import { mk, slab, fillR, rc, idx, hash, eyes, SIL, TN, RP, DECK, dj, boardsH, rope, poleH, band, nail, E } from './_plats_kit.mjs';
import { ZOMBIE as Z } from '../palette.mjs';

const OLB = E.bark[0], OLI = E.iron[0];
const OLS = E.bark[0];
const C = (k, t, h, OL, fn) => mk(k, t, h, OL, fn, { chain: true });
// a rope knot tail hanging x, y: len rows, blunt (a frayed end drawn as a 3 px brush)
const tail = (img, x, y, len) => { for (let j = 0; j < len; j++) { img.px(x, y + j, idx(RP, j % 2 ? 1.6 : 3)); img.px(x + 1, y + j, idx(RP, j % 2 ? 3 : 1.4)); } img.px(x - 1, y + len - 1, idx(RP, 1.4)); img.px(x + 2, y + len - 1, idx(RP, 2.4)); };
export function partD() {
  const K = [];
  // 31. a rope-bridge deck: the plank tops in a continuous lit row (a dark seam every 8), under it the plank ends 8 wide and 4 high on a 1 px gap, a hemp rope 2 thick lashed along beneath them
  //     with a binding at every tile, a rope tail hanging blunt from each end.
  K.push(C('rkp_rope_bridge', 'Rope-bridge deck of threaded planks with rope tails', 14, OLS0(), (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const xi = x % 8; img.px(x, 0, idx(SIL, xi === 0 ? 3.4 : 4.8)); img.px(x, 1, idx(SIL, xi === 0 ? 2.4 : 4.0)); }
    for (let y = 2; y < 6; y++) for (let x = 0; x < W; x++) { const xi = x % 8; if (xi === 0 || xi === 7 && false) continue; img.px(x, y, idx(SIL, [3.4, 3.0, 2.6, 1.8][y - 2] + (xi === 7 ? 0.6 : 0) + (hash(x >> 3, y, 31) - 0.5) * 0.7)); }
    rope(img, 0, W, 6, 2.4); eyes(img, W, 1);
    T((x0) => { for (const dx of [3, 11]) { for (let j = 2; j < 9; j++) img.px(x0 + dx, j, idx(RP, j % 2 ? 1.6 : 3)); } });
    tail(img, 1, 8, 5); tail(img, W - 3, 8, 5);
  }));
  // 32. a rope-bridge with its side net: the same deck and rope, and under the rope a lashed rope net of 5 px squares hanging 12 rows, a heavier foot rope on the bottom edge.
  K.push(C('rkp_rope_bridge_net', 'Rope-bridge deck with a lashed rope net hanging under it', 22, OLS0(), (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const xi = x % 8; img.px(x, 0, idx(SIL, xi === 0 ? 3.4 : 4.6)); img.px(x, 1, idx(SIL, xi === 0 ? 2.4 : 3.8)); }
    for (let y = 2; y < 5; y++) for (let x = 0; x < W; x++) if (x % 8 !== 0) img.px(x, y, idx(SIL, [3.2, 2.6, 1.8][y - 2] + (hash(x >> 3, y, 32) - 0.5) * 0.6));
    rope(img, 0, W, 5, 2.4); eyes(img, W, 1);
    for (let x = 0; x < W; x++) for (let y = 7; y < 18; y++) { const gx = x % 5 === 2, gy = (y - 7) % 5 === 0; if (gx || gy) img.px(x, y, idx(RP, (gx && gy) ? 3.4 : 2.0 + (x % 2 ? 0.5 : 0))); }
    rope(img, 0, W, 18, 2.6);
  }));
  // 33. a swing plank: a thick plank 6 high of two boards, an iron-strapped eye plate at each end, two cleats 3 high under it set in from the ends, and a rope end knotted and hanging 7 px under each end.
  K.push(C('rkp_swing_plank', 'Thick swing plank with cleats and hanging rope ends', 20, OLS0(), (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3.0, 2.6, 1.6], SIL, dj); eyes(img, W, 1);
    for (let x = 0; x < W; x++) img.px(x, 3, idx(SIL, 1.6 + (x % 16 === 15 ? 0.6 : 0)));
    T((x0) => { rc(img, x0 + 3, 6, 10, 3, (i, j) => idx(SIL, 2.8 + (j === 0 ? 0.8 : 0) - (i === 0 ? 0.8 : 0))); });
    tail(img, 5, 6, 8); tail(img, W - 7, 6, 8);
  }));
  // 34. a hoist board: a board 5 high bound with an iron strap at each end (L-shaped corner plates, bolted), a long strap along the front, and under the middle tile a shackle ring with a hook
  //     hanging 10 rows (blunt, the hook turned in).
  K.push(C('rkp_hoist_board', 'Iron-strapped hoist board with a shackle and hook', 24, OLS0(), (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3.0, 2.2], SIL, dj); eyes(img, W, 1); band(img, 0, W, 5, 2, 3.0);
    for (const x0 of [0, W - 6]) { for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) img.px(x0 + 1 + i, j < 6 ? 5 + j : 11, idx(TN, i === 0 ? 1.6 : i === 3 ? 4.0 : 2.8)); }
    T((x0, role) => { if (role === 'c' || role === 's') { for (let j = 0; j < 4; j++) img.px(x0 + 7, 7 + j, idx(TN, 3.4)); const ring = ['.1111.', '1....1', '1....1', '1....1', '.1111.']; ring.forEach((r, j) => { for (let i = 0; i < 6; i++) if (r[i] === '1') img.px(x0 + 5 + i, 10 + j, idx(TN, i >= 4 ? 4.4 : 2.4)); });
      for (let j = 0; j < 6; j++) img.px(x0 + 7, 15 + j, idx(TN, 3.2)); for (const [dx, dy] of [[8, 21], [9, 21], [9, 20], [9, 19]]) img.px(x0 + dx - 0, dy, idx(TN, 3.8)); } });
  }));
  // 35. a hanging loft row: a board 4 high and under it, tied up by two rope loops, a slatted pigeon crate to every tile (12 wide, 12 high, flat top, three slats with dark gaps, corner posts), open air between.
  K.push(C('rkp_loft_crates', 'Board carrying a row of slatted hung crates', 22, OLS0(), (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.4, 2.4], SIL, dj); eyes(img, W, 1);
    T((x0) => { for (const dx of [4, 11]) for (let j = 4; j < 7; j++) img.px(x0 + dx, j, idx(RP, j % 2 ? 1.6 : 3));
      rc(img, x0 + 2, 7, 12, 12, (i, j) => { if (i < 2 || i > 9) return idx(SIL, 3.4 + (i === 11 ? 0.6 : 0) - (i === 0 ? 1.0 : 0)); const sj = j % 4; return sj === 3 ? idx(E.deep, 0.6) : idx(SIL, 3.6 + (sj === 0 ? 0.6 : 0)); }); for (let i = 0; i < 12; i++) { img.px(x0 + 2 + i, 7, idx(SIL, 4.8)); } });
  }));
  // 36. a washing deck: a narrow plank 4 high, and slung under it from two pegs a line of flat cloths hung straight: one to a tile, 10 wide and 14 long, in dull cloth tones (linen, grey, plum-dim), a peg at each top corner.
  K.push(C('rkp_washing_deck', 'Narrow deck with a line of flat washing hung beneath', 24, OLS0(), (img, n, W, T) => {
    slab(img, n, [4.6, 4.0, 3.2, 2.4], SIL, dj); eyes(img, W, 1); for (let x = 0; x < W; x++) { img.px(x, 4, idx(RP, 2)); }
    T((x0, role, t) => { const cols = [Z.gambeson[1], Z.fleshB[1], Z.ragB[2], Z.hose[2], Z.gambeson[0]], c = cols[t % cols.length], d = [Z.gambeson[0], Z.fleshB[0], Z.ragB[1], Z.hose[1], E.bark[3]][t % 5], h = 12 + (t % 3);
      for (let j = 0; j < h; j++) for (let i = 0; i < 10; i++) img.px(x0 + 3 + i, 5 + j, j === h - 1 ? d : i === 9 ? Z.gambeson[2 - 1] === c ? d : c : (i === 0 ? d : c));
      for (const dx of [3, 12]) rc(img, x0 + dx, 4, 1, 3, idx(SIL, 3.4)); });
  }));
  // 37. a basket tray: a woven withy tray hung on four ropes: a plaited rim on top (cylinder 3 rows), the bowl woven in 3 px bands and rounded off at the ends of a run; blunt.
  K.push(C('rkp_basket_tray', 'Woven withy tray with a plaited rim', 20, E.bark[0], (img, n, W, T) => {
    for (let j = 0; j < 3; j++) for (let x = 0; x < W; x++) img.px(x, j, idx(SIL, [4.4, 3.6, 2.6][j] + (Math.floor(x / 4) % 2 ? 0.4 : -0.2)));
    for (let y = 3; y < 18; y++) for (let x = 0; x < W; x++) { const band = Math.floor((y - 3) / 3), over = ((x >> 2) + band) % 2 === 0; img.px(x, y, idx(SIL, 2.8 + ((y - 3) % 3 === 0 ? 0.7 : (y - 3) % 3 === 2 ? -0.9 : 0) + (over ? 0.4 : -0.3))); }
    eyes(img, W, 3);
    T((x0, role) => { if (role === 'w' || role === 's') for (let k = 0; k < 4; k++) for (let j = 0; j < 4 - k; j++) img.px(x0 + k, 17 - j, 0); if (role === 'e' || role === 's') for (let k = 0; k < 4; k++) for (let j = 0; j < 4 - k; j++) img.px(x0 + 15 - k, 17 - j, 0); });
  }));
  // 38. a sign shelf: a board 4 high, and hung under it on two short rope strands a blank sign board to a tile (11 wide, 10 high, tarred, a dull linen stripe, an iron hook at each strand).
  K.push(C('rkp_sign_shelf', 'Board with blank tarred sign boards hung beneath', 22, OLS0(), (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.4, 2.4], SIL, dj); eyes(img, W, 1);
    T((x0, role, t) => { for (const dx of [5, 11]) { for (let j = 4; j < 8; j++) img.px(x0 + dx, j, idx(RP, j % 2 ? 1.6 : 3)); img.px(x0 + dx, 7, idx(TN, 3.6)); }
      rc(img, x0 + 3, 8, 11, 10, (i, j) => (i === 0 || i === 10 || j === 0 || j === 9) ? idx(SIL, 1.6) : idx(SIL, 3.8 + (j === 1 ? 0.6 : 0))); rc(img, x0 + 5, 11 + (t % 2), 7, 2, idx(Z.gambeson, 2.0)); });
  }));
  // 39. a rope-ladder step: a plank deck 5 high with, hanging under it, a rope ladder in each tile: two ropes 10 apart and rungs (flat boards 12 wide, 2 high) every 6 rows, ending blunt on a rung.
  K.push(C('rkp_rope_ladder_step', 'Plank deck over a hanging rope ladder', 28, OLS0(), (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3.0, 2.0], SIL, dj); eyes(img, W, 1);
    T((x0) => { for (const dx of [2, 12]) for (let j = 5; j < 28; j++) { img.px(x0 + dx, j, idx(RP, j % 2 ? 1.6 : 3)); img.px(x0 + dx + 1, j, idx(RP, j % 2 ? 3 : 1.4)); }
      for (const ry of [8, 14, 20, 26]) { rc(img, x0 + 1, ry, 14, 2, (i, j) => idx(SIL, j === 0 ? 3.6 : 2.0)); } });
  }));
  // 40. a pulley lift: a platform board 5 high; under the middle tile a wooden pulley block (a shell 6 wide, 8 high, iron cheeks and an axle pin) hung by a ring, with a rope loop falling 10 rows and knotted;
  //     the other tiles carry a stiffening bar of iron under the board.
  K.push(C('rkp_pulley_lift', 'Platform board with a pulley block and rope tail', 26, OLS0(), (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3.0, 2.2], SIL, dj); eyes(img, W, 1);
    T((x0, role) => { if (role === 'c' || role === 's') { for (let j = 5; j < 8; j++) img.px(x0 + 8, j, idx(TN, 3.4)); rc(img, x0 + 5, 8, 6, 9, (i, j) => idx(SIL, 2.6 + (j === 0 ? 0.8 : 0) + (i === 5 ? 0.6 : 0) - (i === 0 ? 0.8 : 0) - (j === 8 ? 1.2 : 0))); rc(img, x0 + 4, 9, 1, 7, idx(TN, 2.0)); rc(img, x0 + 11, 9, 1, 7, idx(TN, 4.0)); img.px(x0 + 7, 12, idx(TN, 4.6)); img.px(x0 + 8, 12, idx(TN, 4.6));
        for (let j = 17; j < 25; j++) { img.px(x0 + 6, j, idx(RP, j % 2 ? 1.6 : 3)); img.px(x0 + 9, j, idx(RP, j % 2 ? 3 : 1.4)); } rc(img, x0 + 6, 25, 4, 1, idx(RP, 2)); }
      else { band(img, 0, 16, 5, 2, 2.8); for (const dx of [3, 11]) nail(img, x0 + dx, 5, TN, 4); } });
  }));
  return K;
}
function OLS0() { return E.bark[0]; }
