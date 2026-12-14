// Chainmarket ledges, part C: ten hung on chains or iron brackets (the room draws the chains up from the eye plates at each end).
//  cmp_chain_awning_roll | cmp_chain_cargo_deck | cmp_chain_scale_pan | cmp_chain_sign_gallery | cmp_chain_bale_tray | cmp_chain_cage_floor | cmp_chain_trimmer_board | cmp_bracket_sign_beam | cmp_bracket_stall_hood | cmp_chain_ladder_gantry
import { mk, slab, fillR, rc, idx, hash, LS, boards, post, nail, strapH, eyes, rope, brassBox, BZ, VG, CV, GR, WXr, RP, DP, IR, WD, BK } from './_plats_kit.mjs';

const OW = WD[0], OI = IR[0];
const dj = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.2 : 0);
const C = (k, t, h, OL, fn) => mk(k, t, h, OL, fn, { chain: true });

export function partC() {
  const K = [];
  // 31. a market awning board: an oak board, and slung under it the awning rolled up on its pole, undyed canvas shaded round (lit above) with an indigo stripe 4 wide in each tile
  //     and a tarred tie-cord at each tile edge
  K.push(C('cmp_chain_awning_roll', 'Chain-hung awning board with the canvas rolled under', 22, OW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.4, 3.6, 2.6], WD, dj); fillR(img, 0, W, 4, [1.2], WD); eyes(img, W, 1);
    for (let y = 5; y < 19; y++) for (let x = 0; x < W; x++) { const j = y - 5, t = [7, 7, 6, 6, 5, 5, 4, 4, 3, 3, 2.4, 2, 1.6, 1.2][j], xi = x % 16, st = xi >= 6 && xi < 10; img.px(x, y, st ? idx(CV, Math.min(5, t - 2)) : idx(LS, t)); }
    for (let x = 0; x < W; x += 16) for (let y = 5; y < 19; y++) { img.px(x + 0, y, idx(BK, 1)); img.px(x + 1, y, idx(BK, 2.4)); }
    for (let x = 0; x < W; x++) { img.px(x, 19, idx(LS, 0.8)); }
  }));
  // 32. a cargo deck: two planks over a pair of bearers, rope seizings round the bearers, an iron bar under them with a D-ring lug in each tile
  K.push(C('cmp_chain_cargo_deck', 'Chain-hung cargo deck on seized bearers', 26, OW, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3.4, 2.4], WD, dj); boards(img, 0, W, 4, 10, 2.8, { bh: 6, seed: 32 }); fillR(img, 0, W, 10, [1.2], WD);
    T((x0) => { rc(img, x0 + 1, 11, 14, 6, (i, j) => idx(WD, 2.6 + (i > 11 ? 0.7 : 0) - (j === 5 ? 0.9 : 0))); for (const dx of [3, 10]) for (let k = 0; k < 3; k++) { rope(img, x0 + dx, x0 + dx + 3, 11 + k * 2 > 15 ? 15 : 11 + k * 2); }
      rc(img, x0 + 0, 17, 16, 3, (i, j) => idx(IR, j === 0 ? 4.6 : j === 2 ? 1.4 : 3)); for (let a = 0; a < 18; a++) { const t = (a / 18) * 6.28; img.px(x0 + 8 + Math.round(Math.cos(t) * 3), 21 + Math.round(Math.sin(t) * 2), idx(IR, 4 + Math.cos(t))); } });
    eyes(img, W, 1);
  }));
  // 33. a scale pan: the huge brass pan of a crane scale, a lipped rim to walk on, a bowl of banded bronze with a rivet row and verdigris tears, a heavy foot band;
  //     a lug under the middle tile where the third chain would take it
  K.push(C('cmp_chain_scale_pan', 'Chain-hung brass scale pan, riveted and greened', 22, BZ[0], (img, n, W, T) => {
    slab(img, n, [4.8, 4.4, 3.8, 2.8], BZ, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0)); eyes(img, W, 1);
    for (let y = 4; y < 20; y++) for (let x = 0; x < W; x++) { const j = y - 4; let t = [4.4, 4, 3.8, 3.6, 3.4, 3.2, 3, 2.8, 2.6, 2.4, 2.2, 2, 1.8, 1.6, 1.4, 1][j] + (x % 16 === 0 ? -0.6 : x % 16 === 15 ? 0.6 : 0); img.px(x, y, idx(BZ, t)); }
    for (let x = 0; x < W; x++) { img.px(x, 17, idx(BZ, 4.4)); img.px(x, 18, idx(BZ, 1.6)); }
    T((x0, role) => { for (const dx of [3, 11]) { img.px(x0 + dx, 8, idx(BZ, 5.6)); img.px(x0 + dx + 1, 8, idx(BZ, 5.6)); img.px(x0 + dx, 9, idx(BZ, 1.4)); img.px(x0 + dx + 1, 9, idx(BZ, 1.4)); }
      if (hash(x0 >> 4, 1, 33) < 0.6) for (let y = 11; y < 16; y++) { img.px(x0 + 6, y, idx(VG, 1)); img.px(x0 + 7, y, idx(VG, y < 14 ? 2 : 1)); }
      if (role === 'c' || role === 's') { rc(img, x0 + 6, 18, 4, 3, (i, j) => idx(IR, (i === 0 || j === 2) ? 1.4 : 4)); } });
  }));
  // 34. a sign gallery: an oak plank, and from it a brass guild plate in each tile on two short chains (4 links each); the plates bear the beam-and-pans of the guild, the
  //     middle tile a bell
  K.push(C('cmp_chain_sign_gallery', 'Chain-hung plank with brass guild plates', 26, OW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.4, 3.6, 2.8], WD, dj); fillR(img, 0, W, 4, [1.2], WD); eyes(img, W, 1);
    T((x0, role) => { for (const dx of [4, 11]) for (let k = 0; k < 4; k++) { rc(img, x0 + dx, 5 + k * 2, 2, 2, idx(IR, k % 2 ? 3 : 4.4)); }
      rc(img, x0 + 2, 13, 12, 12, (i, j) => (i === 0 || j === 0 || i === 11 || j === 11) ? idx(BZ, i === 0 || j === 11 ? 2 : 3.4) : idx(CV, 2.8 + (j < 3 ? 0.4 : 0)));
      const g = (i, j) => img.px(x0 + 2 + i, 13 + j, idx(BZ, 4.4));
      if (role === 'c' || role === 's') { [[5, 3], [6, 3], [4, 4], [5, 4], [6, 4], [7, 4], [4, 5], [5, 5], [6, 5], [7, 5], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [5, 8], [6, 8]].forEach(([i, j]) => g(i, j)); }
      else { for (let i = 2; i < 10; i++) { g(i, 4); } for (let j = 3; j < 9; j++) { g(5, j); g(6, j); } for (const cx of [2, 8]) { g(cx, 5); g(cx + 1, 5); g(cx, 7); g(cx + 1, 7); } } });
  }));
  // 35. a bale tray: an iron-rimmed tray (the rim is the walk), a planked bed, and slung under it a rope net: diamond meshes 8 across with open holes, a thick rope round the foot
  K.push(C('cmp_chain_bale_tray', 'Chain-hung iron-rimmed tray over a rope net', 24, OI, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.4, 2.4], IR, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0)); eyes(img, W, 1);
    boards(img, 0, W, 4, 9, 2.8, { bh: 5, seed: 35 }); fillR(img, 0, W, 9, [1.2], WD);
    for (let y = 10; y < 21; y++) for (let x = 0; x < W; x++) { const a = (x + y) % 8, b = (x - y + 64) % 8; if (a < 2 || b < 2) img.px(x, y, RP[a < 2 && b < 2 ? 3 : (a < 2 ? 2 : 2)]); }
    for (let x = 0; x < W; x++) { img.px(x, 21, RP[3]); img.px(x, 22, RP[2]); img.px(x, 23, RP[1]); }
  }));
  // 36. a merchant's cage floor: flat iron mesh to walk on, a heavy rim above and below, the mesh bars 2 wide on an 8 pitch with open squares, a bolt in each crossing of the lower rim
  K.push(C('cmp_chain_cage_floor', 'Chain-hung iron mesh cage floor', 20, OI, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.4, 2.4], IR, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0)); eyes(img, W, 1);
    for (let y = 4; y < 16; y++) for (let x = 0; x < W; x++) { const bx = x % 8 < 2, by = y % 8 < 2; if (bx || by) img.px(x, y, idx(IR, bx && !by ? (x % 8 === 0 ? 2.4 : 4.4) : by ? (y % 8 === 0 ? 4.4 : 2.4) : 4.6)); }
    for (let x = 0; x < W; x++) for (let y = 16; y < 20; y++) img.px(x, y, idx(IR, y === 16 ? 4 : y === 19 ? 1 : 2.8));
    T((x0) => { for (const dx of [3, 11]) { img.px(x0 + dx, 17, IR[5]); img.px(x0 + dx + 1, 17, IR[5]); } });
  }));
  // 37. a lantern-trimmer's board: a narrow oak board, an iron cleat under each end, and two bronze hooks to a tile on short shanks for his snuffer and shears
  K.push(C('cmp_chain_trimmer_board', "Chain-hung trimmer's board with tool hooks", 16, OW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.4, 2.2], WD, dj); eyes(img, W, 1);
    T((x0) => { for (const dx of [3, 10]) { for (let y = 4; y < 9; y++) { img.px(x0 + dx, y, idx(BZ, 2.6)); img.px(x0 + dx + 1, y, idx(BZ, 4.6)); } for (const [i, j] of [[0, 9], [1, 9], [2, 9], [3, 9], [3, 8], [3, 7]]) img.px(x0 + dx + i - 0, j, idx(BZ, j === 9 ? 3.4 : 5)); } });
    for (const x of [1, W - 5]) rc(img, x, 4, 4, 3, idx(IR, 3));
  }));
  // 38. a sign beam on brackets: a deep oak beam capped with brass at the ends, and under each tile an iron scroll bracket (a ring 10 across with a stem into the beam)
  K.push(C('cmp_bracket_sign_beam', 'Bracket-hung oak sign beam on iron scrolls', 25, OW, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3.2], WD, dj); for (let y = 4; y < 9; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, y === 8 ? 1 : 3 - (y - 4) * 0.4 + (hash(x >> 3, y, 38) < 0.15 ? -0.5 : 0))); eyes(img, W, 1);
    T((x0, role) => { for (let y = 9; y < 13; y++) { img.px(x0 + 7, y, idx(IR, 2.4)); img.px(x0 + 8, y, idx(IR, 4.4)); }
      for (let a = 0; a < 60; a++) { const t = (a / 60) * 6.2832; for (const k of [0, 1]) img.px(x0 + 8 + Math.round(Math.cos(t) * (4.4 + k * 0.9) - 0.5), 17 + Math.round(Math.sin(t) * (4.4 + k * 0.9) - 0.5), idx(IR, 3.4 + (Math.cos(t) - Math.sin(t)) * 1.1)); }
      for (let y = 9; y < 13; y++) { img.px(x0 + 7, y, idx(IR, 2.4)); img.px(x0 + 8, y, idx(IR, 4.4)); }
      if (role === 'w' || role === 's') rc(img, x0, 4, 2, 5, idx(BZ, 4)); if (role === 'e' || role === 's') rc(img, x0 + 14, 4, 2, 5, idx(BZ, 4)); });
  }));
  // 39. a stall hood: a board top, and the hood board under it painted indigo with a cream line, cut with a round arch to each tile (10 wide, rising 6) so the board
  //     stands on blunt posts 6 wide between them
  K.push(C('cmp_bracket_stall_hood', 'Bracket-hung stall hood board cut in arches', 26, OW, (img, n, W, T) => {
    slab(img, n, [4.6, 4.2, 3.4, 2.6], WD, dj); eyes(img, W, 1);
    for (let y = 4; y < 22; y++) for (let x = 0; x < W; x++) { const xi = x % 16, cx = xi - 7.5; const arch = y >= 22 - 6 - 0 && Math.hypot(cx, (y - 21) * 0.9) < 5.4 && y > 14; if (arch) continue; let c = idx(CV, 3.4 - (y > 19 ? 0.6 : 0)); if (y === 4) c = idx(WD, 1.2); else if (y === 6) c = idx(WXr, 0.2); else if (y === 5) c = idx(CV, 1.8); else if (xi === 0) c = idx(CV, 2); else if (xi === 15) c = idx(CV, 4.4); img.px(x, y, c); }
    for (let x = 0; x < W; x++) { const xi = x % 16, cx = xi - 7.5, d = Math.hypot(cx, (21 - 15) * 0 + 0); }
  }));
  // 40. a gantry: a plank deck over two beams, and at the west tile an iron ladder hung from the deck, 24 long: two rails 2 wide and a rung every 6
  K.push(C('cmp_chain_ladder_gantry', 'Chain-hung gantry deck with an iron ladder', 38, OW, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3.4, 2.4], WD, dj); boards(img, 0, W, 4, 8, 2.8, { bh: 4, seed: 40 }); fillR(img, 0, W, 8, [1.2], WD); eyes(img, W, 1);
    T((x0, role) => { rc(img, x0, 9, 16, 4, (i, j) => idx(WD, [3.4, 2.6, 2, 1][j])); nail(img, x0 + 7, 10, IR, 5);
      if (role === 'w' || role === 's') { for (const dx of [3, 11]) for (let y = 13; y < 38; y++) for (let i = 0; i < 2; i++) img.px(x0 + dx + i, y, idx(IR, i ? 4.4 : 2.2)); for (let y = 17; y < 37; y += 6) rc(img, x0 + 5, y, 6, 2, (i, j) => idx(IR, j ? 2.4 : 4.4)); } });
  }));
  return K;
}
