// Rookeries ledges, part A: roofs, parapets and rooftop walks (10).
//  rkp_tarpaper_ridge | rkp_shingle_ridge | rkp_tin_run | rkp_gutter_lip | rkp_chimney_base | rkp_parapet_coping | rkp_roof_terrace | rkp_stilt_walk | rkp_corbel_balcony | rkp_colonnade_gallery
import { mk, slab, fillR, rc, idx, hash, SIL, FELT, SHING, BRK, MORT, STN, TN, RP, DECK, OLS, dj, boardsH, boardsV, shingles, rope, poleH, poleV, lashV, band, endGrain, mossy, nail, strapH, E } from './_plats_kit.mjs';

const OLB = E.bark[0];
export function partA() {
  const K = [];
  // 1. a roof ridge of tarpaper: the felt run flat on top (a batten seam every 16), a tar-black rolled edge under it, and the board fascia and drip board below, tar blobs on the boards.
  K.push(mk('rkp_tarpaper_ridge', 'Tarpaper roof run with a rolled edge over a board fascia', 15, OLB, (img, n, W, T) => {
    for (let y = 0; y < 4; y++) for (let x = 0; x < W; x++) { let t = [4.4, 3.6, 3.0, 2.6][y]; if (x % 16 === 0 && y > 0) t -= 1.2; else if (x % 16 === 15 && y > 0) t += 0.6; if (hash(x >> 3, y, 3) < 0.1 && y > 0) t -= 0.5; img.px(x, y, idx(FELT, t)); }
    for (let x = 0; x < W; x++) { img.px(x, 4, idx(FELT, 3.4)); img.px(x, 5, idx(FELT, 2.2)); img.px(x, 6, idx(FELT, 1.2)); }
    boardsV(img, W, 7, 15, 2.8, { bw: 8, seed: 11 });
    T((x0, role, t) => { if (hash(t, 1, 5) < 0.7) rc(img, x0 + 5, 7, 2, 6, (i, j) => idx(FELT, 0.8 + (i ? 0.6 : 0))); });
  }));
  // 2. a mossed shingle ridge: a ridge board of three rows on top, under it two courses of old shingles (8 wide, 6 high) with moss in 2 to 4 px groups on the lower course.
  K.push(mk('rkp_shingle_ridge', 'Mossed shingle roof ridge, two courses deep', 15, OLB, (img, n, W, T) => {
    for (let y = 0; y < 3; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(SHING, [4.4, 3.6, 2.8][y] + (x % 16 === 15 && y > 0 ? -1 : 0)));
    shingles(img, W, 3, 15, 2.6, { ch: 6, seed: 4 });
    T((x0, role, t) => { if (hash(t, 1, 7) < 0.7) mossy(img, x0 + 3, 12, 4, 2, 1.8); if (hash(t, 2, 7) < 0.5) mossy(img, x0 + 11, 6, 3, 2, 1.4); });
  }));
  // 3. a tin-patched roof run: sheet tin laid flat with a raised standing seam every 16 (a lit rib and a dark one), a nail row under the top, rust in 2 to 4 px groups, and the rolled edge
  //    (a cylinder of tin, four rows) under it on blunt tin cleats.
  K.push(mk('rkp_tin_run', 'Salvaged tin roof run with a standing seam and rolled edge', 11, E.iron[0], (img, n, W, T) => {
    for (let y = 0; y < 6; y++) for (let x = 0; x < W; x++) { const xi = x % 16; let t = [3.8, 3.0, 2.6, 2.6, 2.4, 2.0][y]; if (xi === 0) t += y === 0 ? 0 : -1.6; else if (xi === 1) t += 0.9; else if (xi === 8 && y > 1) t -= 0.4; img.px(x, y, idx(TN, t)); }
    for (let x = 0; x < W; x++) { const tones = [4.2, 3.4, 2.4, 1.2]; for (let j = 0; j < 4; j++) img.px(x, 6 + j, idx(TN, tones[j])); }
    T((x0, role, t) => { nail(img, x0 + 5, 3, TN, 2.8); nail(img, x0 + 11, 3, TN, 2.8); if (hash(t, 3, 8) < 0.6) rc(img, x0 + 6, 4, 3, 2, (i, j) => idx(E.earth, 3 - (j ? 1 : 0))); rc(img, x0 + 2, 10, 4, 1, idx(E.bark, 1.4)); });
  }));
  // 4. a lead-and-board gutter: a board lip to walk on, a half-round gutter (a banded cylinder 9 rows) under it, an iron hanger strap each tile, a drainpipe 6 wide going down at the middle tile.
  K.push(mk('rkp_gutter_lip', 'Board lip over a half-round gutter on iron hangers', 18, OLS, (img, n, W, T) => {
    slab(img, n, DECK, SIL, dj);
    const tones = [4.0, 4.6, 3.8, 3.2, 2.6, 2.0, 1.4, 1.0, 0.6]; tones.forEach((t, j) => { for (let x = 0; x < W; x++) img.px(x, 4 + j, idx(TN, t + (x % 16 === 15 ? 0.4 : 0) + (hash(x >> 3, j, 4) < 0.1 ? -0.4 : 0))); });
    T((x0, role, t) => { for (let y = 4; y < 14; y++) for (let i = 0; i < 3; i++) img.px(x0 + 6 + i, y, idx(TN, i === 0 ? 1.4 : i === 2 ? 4.4 : 2.8)); rc(img, x0 + 5, 13, 5, 4, (i, j) => idx(SIL, 2.4 + (j === 0 ? 0.8 : 0) - (i === 0 ? 0.8 : 0)));
      if (role === 'c' || role === 's') { for (let y = 9; y < 18; y++) for (let i = 0; i < 6; i++) img.px(x0 + 9 + i, y, idx(TN, [1.6, 3, 3.6, 4.4, 3.2, 1.2][i])); for (let i = 0; i < 8; i++) img.px(x0 + 8 + i, 12, idx(TN, i === 0 ? 1 : i === 7 ? 1.4 : 4)); } });
  }));
  // 5. a chimney-base shelf: a header course of brick on top, then a running-bond brick face (courses 6 high, bricks 8 long, joints pale lime) with the odd chipped brick; at the free ends
  //    a corbel step. One brick family of three close tones.
  K.push(mk('rkp_chimney_base', 'Brick chimney-base shelf in running bond', 22, E.earth[0], (img, n, W, T) => {
    for (let y = 0; y < 22; y++) { const c = Math.floor(y / 6), j = y % 6, off = (c % 2) * 4;
      for (let x = 0; x < W; x++) { const xi = (x + off) % 8, bk = Math.floor((x + off) / 8), joint = j === 5 || xi === 7; let t = 2.6 + (hash(bk, c, 12) - 0.5) * 1.6;
        if (y < 3) { img.px(x, y, idx(BRK, [4.4, 3.6, 2.8][y] + (x % 8 === 7 ? -1 : 0))); continue; }
        img.px(x, y, joint ? idx(MORT, 1.6) : idx(BRK, t + (j === 0 ? 0.8 : 0) + (xi === 6 ? 0.5 : 0))); } }
    T((x0, role) => { if (role === 'c' || role === 's') rc(img, x0 + 5, 9, 6, 6, (i, j) => idx(E.iron, (i === 0 || j === 5) ? 1.2 : (i === 5 || j === 0) ? 3.8 : 2.4)); });
  }));
  // 6. a parapet coping: a board set on edge as the coping (a lit top row, a drip gap under), the parapet face of upright boards on a 16 period with two cleats, nail pairs on the cleats.
  K.push(mk('rkp_parapet_coping', 'Board-on-edge coping over an upright-board parapet', 20, OLS, (img, n, W, T) => {
    slab(img, n, [5.0, 4.4, 3.8, 3.4, 2.8], SIL, dj); for (let x = 0; x < W; x++) img.px(x, 5, idx(SIL, 0.6));
    boardsV(img, W, 6, 20, 2.8, { bw: 8, seed: 13 });
    for (const cy of [8, 15]) for (let x = 0; x < W; x++) { img.px(x, cy, idx(SIL, 3.8)); img.px(x, cy + 1, idx(SIL, 3.2)); img.px(x, cy + 2, idx(SIL, 1.2)); }
    T((x0) => { nail(img, x0 + 3, 9, SIL, 2.2); nail(img, x0 + 11, 16, SIL, 2.2); });
  }));
  // 7. a roof terrace: the plank deck on top (seams every 16), a dark gap, and under it the joist ends 8 wide, nine high, blunt, one to a tile with their end grain showing; no rim under them.
  K.push(mk('rkp_roof_terrace', 'Roof-terrace deck standing on joist ends', 17, OLS, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3.0, 2.2], SIL, (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -1.4 : 0));
    T((x0, role, t) => { endGrain(img, x0 + 4, 5, 8, 11, 2.8 + (hash(t, 1, 14) - 0.5) * 0.8); for (let j = 5; j < 9; j++) img.px(x0 + 4, j, idx(SIL, 1.2)); });
  }));
  // 8. a walk on stilts: the plank deck with a stringer beam under it, and round posts 4 wide with rope lashings (three wraps) at both ends and the middle of a run, down to blunt feet. Between,
  //    only the stringer.
  K.push(mk('rkp_stilt_walk', 'Plank walk on lashed stilt posts', 32, OLS, (img, n, W, T) => {
    slab(img, n, DECK, SIL, dj); for (let y = 4; y < 8; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(SIL, y === 4 ? 0.6 : y === 5 ? 3.2 : y === 6 ? 2.6 : 1.4));
    T((x0, role) => { if (role === 'w' || role === 's') { poleV(img, x0 + 3, 8, 32, 4); lashV(img, x0 + 3, 9, 4); } if (role === 'e' || role === 's') { poleV(img, x0 + 9, 8, 32, 4); lashV(img, x0 + 9, 9, 4); } if (role === 'c') { poleV(img, x0 + 6, 8, 32, 4); lashV(img, x0 + 6, 9, 4); } });
  }));
  // 9. a tenement balcony: the deck on a fascia plank, and under it a stepped corbel to every tile (three blocks 10, 8 and 6 wide, 4 high, the lowest flat and blunt).
  K.push(mk('rkp_corbel_balcony', 'Plank balcony on stepped timber corbels', 22, OLS, (img, n, W, T) => {
    slab(img, n, DECK, SIL, dj); boardsH(img, W, 4, 9, 3.0, { bh: 5, seed: 15 });
    T((x0, role, t) => { for (const [w, y0, b] of [[10, 9, 3.2], [8, 13, 2.8], [6, 17, 2.4]]) rc(img, x0 + 8 - (w >> 1), y0, w, 4, (i, j) => idx(SIL, b + (j === 0 ? 0.8 : 0) + (i === w - 1 ? 0.6 : 0) - (i === 0 || j === 3 ? 1.2 : 0))); nail(img, x0 + 7, 10, SIL, 2.4); });
  }));
  // 10. a gallery run: the deck and a deep fascia, and under it a post to every tile (6 wide, a capital block 10 wide on its head) down to a tie beam at the foot: a colonnade of timber.
  K.push(mk('rkp_colonnade_gallery', 'Gallery deck on timber posts with capital blocks', 30, OLS, (img, n, W, T) => {
    slab(img, n, DECK, SIL, dj); boardsH(img, W, 4, 10, 3.0, { bh: 6, seed: 16 });
    for (let y = 26; y < 30; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(SIL, y === 26 ? 3.4 : y === 29 ? 1.0 : 2.4));
    T((x0, role, t) => { poleV(img, x0 + 5, 14, 26, 6, SIL, 2.6); rc(img, x0 + 3, 10, 10, 4, (i, j) => idx(SIL, 3.2 + (j === 0 ? 0.8 : 0) + (i === 9 ? 0.6 : 0) - (j === 3 ? 1.0 : 0))); });
  }));
  return K;
}
