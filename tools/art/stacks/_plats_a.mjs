// The Long Library's ledges, part A (10 standing, built of oak, books and brass): shelf_books | lying_folios | reading_desk | card_cabinet | gallery_arcade | numbered_cornice | book_cart_deck | plan_chest | scroll_cubbies | type_case
import { mk, oak, fillR, rc, idx, hash, E, WD, BZ, WX, IR, LE, GR, TW, bk, tileBooks, flatI, brassStud, pull, plate, rng, DP } from './_plats_kit.mjs';
import { digit } from './_surfaces_kit.mjs';
const OL = WD[0];
const upr = (img, W, y0, y1, T) => T((x0, role) => { if (role === 'w' || role === 's') for (let y = y0; y < y1; y++) { img.px(x0, y, WD[3]); img.px(x0 + 1, y, WD[4]); } if (role === 'e' || role === 's') for (let y = y0; y < y1; y++) { img.px(x0 + 14, y, WD[4]); img.px(x0 + 15, y, WD[2]); } });
export function partA() {
  const K = [];
  // 1. a shelf's top plank with the books standing beneath it, a different set in every tile
  K.push(mk('shelf_books', 'Shelf plank over standing books', 22, OL, (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 14, WD[0]); T((x0, r, t) => tileBooks(img, x0, 18, 12, t + 3 + n * 7, { wr: [3, 6] })); fillR(img, 0, W, 19, [3, 2, 1], WD); upr(img, W, 5, 22, T);
  }));
  // 2. folios lying flat in piles, fore-edges outward, a board under each pile
  K.push(mk('lying_folios', 'Plank over piled folios', 20, OL, (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 12, WD[0]); T((x0, r, t) => { const rr = rng(t * 31 + n * 5 + 2); flatI(img, rr, x0, 16, 14 + Math.floor(rr() * 3), 3); }); fillR(img, 0, W, 17, [3, 2, 1], WD);
  }));
  // 3. a reading desk: oak top, an apron with a drawer to each tile, turned legs at the ends
  K.push(mk('reading_desk', 'Reading desk with drawers', 28, OL, (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1], WD);
    T((x0, role) => { rc(img, x0 + 2, 7, 12, 8, (i, j) => (j === 0 ? WD[2] : i === 0 ? WD[2] : j === 7 ? WD[5] : i === 11 ? WD[5] : WD[4])); pull(img, x0 + 8, 10);
      if (role === 'w' || role === 's') for (let y = 17; y < 28; y++) { const hw = [2, 2, 3, 3, 2, 2, 2, 3, 3, 2, 2][y - 17]; rc(img, x0 + 2, y, hw + 1, 1, (i) => (i === 0 ? WD[2] : i === hw ? WD[4] : WD[3])); }
      if (role === 'e' || role === 's') for (let y = 17; y < 28; y++) { const hw = [2, 2, 3, 3, 2, 2, 2, 3, 3, 2, 2][y - 17]; rc(img, x0 + 13 - hw, y, hw + 1, 1, (i) => (i === 0 ? WD[2] : i === hw ? WD[4] : WD[3])); } });
  }));
  // 4. a card cabinet: three tiers of drawers, a brass label frame and a pull on each
  K.push(mk('card_cabinet', 'Card-catalogue cabinet', 34, OL, (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 26, WD[1]);
    T((x0, role, t) => { for (let r = 0; r < 3; r++) { const y = 6 + r * 8; rc(img, x0 + 1, y, 14, 7, (i, j) => (j === 0 ? WD[5] : j === 6 ? WD[1] : i === 0 ? WD[3] : i === 13 ? WD[5] : WD[4])); const lw = 6 + ((t + r * 2) % 3) * 2; plate(img, x0 + 8 - (lw >> 1), y + 1, lw, 3); img.px(x0 + 8 - (lw >> 1) + 1, y + 2, WX[0]); pull(img, x0 + 8, y + 4); } });
    fillR(img, 0, W, 30, [3, 1, 0, 0], WD);
  }));
  // 5. a gallery's front: a blind arcade of round arches under the floor, a bead on the arris
  K.push(mk('gallery_arcade', 'Gallery front, blind arcade', 22, OL, (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [4, 3, 2], WD);
    T((x0) => { for (let k = 0; k < 2; k++) { const cx = x0 + 4 + k * 8; for (let y = 9; y < 19; y++) for (let x = -3; x <= 3; x++) { const top = 9 + (Math.abs(x) > 1 ? Math.abs(x) - 1 : 0) * 1; if (y >= top) img.px(cx + x, y, x < -1 ? WD[0] : x > 2 ? WD[3] : WD[1]); } for (let y = 9; y < 19; y++) { img.px(cx - 4, y, WD[5]); } } });
    fillR(img, 0, W, 19, [5, 3, 1], WD);
  }));
  // 6. a bookcase cornice, dentilled, with a brass plate under it numbering the case: a different number in each tile
  K.push(mk('numbered_cornice', 'Cornice with numbered brass plates', 24, OL, (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [5, 3, 2, 1], WD); rc(img, 0, 9, W, 4, (i, j) => (i % 4 < 2 ? WD[j === 0 ? 5 : 3] : WD[1]));
    fillR(img, 0, W, 13, [4, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1], WD);
    T((x0, role, t) => { rc(img, x0 + 3, 15, 10, 7, (i, j) => (i === 0 || j === 0 ? BZ[5] : i === 9 || j === 6 ? BZ[2] : BZ[3])); const d = (t * 3 + n * 2 + 1) % 10; const e = (t * 7 + 4) % 10;
      for (let j = 0; j < 5; j++) { const a = ['xxx|x.x|x.x|x.x|xxx', '.x.|xx.|.x.|.x.|xxx', 'xxx|..x|xxx|x..|xxx', 'xxx|..x|xxx|..x|xxx', 'x.x|x.x|xxx|..x|..x', 'xxx|x..|xxx|..x|xxx', 'xxx|x..|xxx|x.x|xxx', 'xxx|..x|..x|.x.|.x.', 'xxx|x.x|xxx|x.x|xxx', 'xxx|x.x|xxx|..x|xxx']; const A = a[d].split('|')[j], B = a[e].split('|')[j]; for (let i = 0; i < 3; i++) { if (A[i] === 'x') img.px(x0 + 4 + i, 16 + j, WD[0]); if (B[i] === 'x') img.px(x0 + 9 + i, 16 + j, WD[0]); } } });
  }));
  // 7. a book cart: slatted bed on brass-strapped sides, small iron wheels at its ends
  K.push(mk('book_cart_deck', 'Book cart bed with wheels', 28, OL, (img, n, W, T) => {
    oak(img, n); for (let y = 5; y < 20; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, x % 5 === 0 ? 1 : y < 7 ? 4 : y > 17 ? 1 : 3));
    for (let x = 0; x < W; x += 16) { for (let y = 5; y < 20; y++) { img.px(x, y, BZ[3]); img.px(x + 1, y, BZ[4]); } brassStud(img, x + 3, 6); }
    fillR(img, 0, W, 20, [3, 1], WD);
    T((x0, role) => { if (role === 'w' || role === 's' || role === 'e') { const cx = role === 'e' ? x0 + 11 : x0 + 5; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i, j); if (d <= 4.2) img.px(cx + i, 24 + j, d > 3.2 ? IR[4 - (i < 0 ? 1 : 0)] : d < 1.2 ? BZ[4] : WD[2]); } } });
  }));
  // 8. a plan chest: six shallow drawers, brass bar handles, bracket feet
  K.push(mk('plan_chest', 'Plan chest of shallow drawers', 34, OL, (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 26, WD[1]);
    T((x0) => { for (let r = 0; r < 5; r++) { const y = 6 + r * 5; rc(img, x0 + 1, y, 14, 4, (i, j) => (j === 0 ? WD[5] : j === 3 ? WD[1] : i === 0 ? WD[3] : i === 13 ? WD[5] : WD[4])); rc(img, x0 + 5, y + 1, 6, 1, BZ[4]); img.px(x0 + 4, y + 1, BZ[2]); img.px(x0 + 11, y + 1, BZ[2]); } });
    fillR(img, 0, W, 31, [3, 2, 1], WD); T((x0, role) => { if (role === 'w' || role === 's') rc(img, x0, 29, 4, 5, WD[2]); if (role === 'e' || role === 's') rc(img, x0 + 12, 29, 4, 5, WD[2]); });
  }));
  // 9. scroll cubbies: two rows of square holes, a vellum scroll end and a ribbon in most
  K.push(mk('scroll_cubbies', 'Racked scrolls in cubbies', 28, OL, (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 22, WD[2]);
    T((x0, role, t) => { const r = rng(t * 17 + n); for (let row = 0; row < 2; row++) for (let c = 0; c < 2; c++) { const x = x0 + 1 + c * 8, y = 6 + row * 10; rc(img, x, y, 7, 9, (i, j) => (j === 0 || i === 0 ? WD[0] : WD[1]));
      if (r() < 0.8) { const cx = x + 3, cy = y + 5; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i, j); if (d <= 3.2) img.px(cx + i, cy + j, d > 2.4 ? WX[i < 0 ? 0 : 1] : WX[1 + (i > 0 && j < 0 ? 1 : 0)]); } img.px(cx, cy, WX[0]); img.px(cx - 1, cy, WX[0]); img.px(cx + 3, cy + 2, [LE, GR, E.stone][Math.floor(r() * 3)][3]); } } });
    fillR(img, 0, W, 26, [4, 2], WD);
  }));
  // 10. a printer's type case: uneven compartments, grey type in each, a brass name plate
  K.push(mk('type_case', 'Printer\'s type case', 24, OL, (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 17, WD[2]);
    T((x0, role, t) => { const r = rng(t * 23 + n * 3); let x = 1; while (x < 15) { const w = Math.min(15 - x, 2 + Math.floor(r() * 3)), big = r() < 0.3; for (let row = 0; row < 2; row++) { const y = 6 + row * 8, h = 7; rc(img, x0 + x, y, w, h, (i, j) => (j === 0 || i === 0 ? WD[0] : WD[1]));
          for (let i = 1; i < w; i++) { const hh = 2 + Math.floor(r() * 3); rc(img, x0 + x + i, y + h - hh, 1, hh, IR[3 + (i % 2)]); } } x += w + 1; } });
    fillR(img, 0, W, 22, [4, 2], WD);
  }));
  return K;
}
