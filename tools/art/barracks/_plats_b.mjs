// Barracks ledges, part B: galleries, balconies, sills and eaves (10).
//  bkp_barrack_gallery | bkp_gallery_stair_landing | bkp_corbel_balcony | bkp_window_sill | bkp_stringer_landing | bkp_hay_loft_floor | bkp_eave_ledge | bkp_porch_roof | bkp_bell_frame_deck | bkp_officers_balcony
import { mk, slab, fillR, rc, idx, hash, cut, masonry, boardsH, postV, plate, bolt, strapH, ropeV, S, D, O, L, I, SLT, STR, E, Z, OLS, OLW, OLI, TOP, jts } from './_plats_kit.mjs';
import { bellG } from '../deco/_brush.mjs';

const deck = (img, W, h = 6, seed = 30) => boardsH(img, 0, W, 0, h, D, 3, { bh: h, seed, dt: true });
const corbel = (img, x0, y, steps, R = O) => steps.forEach(([dx, w, h], k) => { rc(img, x0 + dx, y + steps.slice(0, k).reduce((s, q) => s + q[2], 0), w, h, (i, j) => idx(R, j === 0 ? 4 : i === w - 1 ? 4 : i === 0 ? 2 : j === h - 1 ? 2 : 3)); });

export function partB() {
  const K = [];
  // 1. an outside barrack gallery: a deal deck 6 thick on a bearer beam strapped in iron, a stepped timber corbel under each tile into the wall
  K.push(mk('bkp_barrack_gallery', 'Deal gallery deck on a bearer and stepped corbels', 22, OLW, (img, n, W, T) => {
    deck(img, W, 6, 31); for (let x = 0; x < W; x++) { img.px(x, 6, idx(O, 1)); for (let j = 7; j < 10; j++) img.px(x, j, idx(O, j === 7 ? 4 : j === 9 ? 2 : 3)); }
    T((x0) => { corbel(img, x0, 10, [[3, 10, 5], [5, 6, 5]]); bolt(img, x0 + 7, 12, I, 5); strapH(img, x0 + 2, x0 + 4, 7, 3, 3); });
  }));
  // 2. the landing at the head of a gallery stair: a deck on a deep fascia, and at the west end the stringer's notched underside stepping down 6 a tread
  K.push(mk('bkp_gallery_stair_landing', 'Gallery landing with the notched stringer of its stair', 32, OLW, (img, n, W, T) => {
    deck(img, W, 6, 32); for (let y = 6; y < 20; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(O, y === 6 ? 1 : y === 7 ? 4 : y === 19 ? 1 : 3 + (hash(x >> 3, y >> 1, 33) < 0.1 ? -1 : 0) + (x % 16 === 15 ? 1 : 0)));
    for (let y = 20; y < 32; y++) for (let x = 0; x < 24; x++) { const depth = 20 + (3 - Math.floor(x / 8)) * 4; if (y < depth) img.px(x, y, idx(O, y === 20 ? 2 : x % 8 === 0 ? 2 : x % 8 === 7 ? 4 : 3)); }
    T((x0, role, t) => { if (t > 1 || n < 3) bolt(img, x0 + 8, 12, I, 5); });
  }));
  // 3. a stone balcony: a slab, a frieze of lime-wash 9 deep with a stone string under it, a cornice, and one stepped stone corbel under every tile
  K.push(mk('bkp_corbel_balcony', 'Stone balcony on lime-wash frieze and stepped corbels', 36, OLS, (img, n, W, T) => {
    slab(img, n, TOP, S, jts); for (let y = 5; y < 14; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(L, y === 5 ? 1 : (hash(x >> 2, y >> 2, 34) < 0.14 ? 3 : 2)));
    fillR(img, 0, W, 14, [4, 3, 2, 0], S);
    T((x0) => { corbel(img, x0, 18, [[2, 12, 5], [4, 8, 5], [6, 4, 5]], S); });
  }));
  // 4. a window sill: a sloped weathering (lit, then shaded), a drip groove, a lime-washed apron 10 deep that has lost its wash at the foot
  K.push(mk('bkp_window_sill', 'Stone window sill over a lime-wash apron', 17, OLS, (img, n, W) => {
    slab(img, n, [5, 4, 4, 3], S, jts); fillR(img, 0, W, 4, [0], S);
    for (let y = 5; y < 17; y++) for (let x = 0; x < W; x++) { const chip = y > 12 && hash(x >> 2, y >> 1, 35) < 0.4; img.px(x, y, chip ? idx(S, y === 13 ? 4 : 2) : idx(L, y === 5 ? 1 : 2)); }
  }));
  // 5. a stringer landing: a deck on a solid deep stringer board 15 tall with three through-bolts, iron cleats at the ends, blunt corners
  K.push(mk('bkp_stringer_landing', 'Landing deck on a solid bolted stringer', 24, OLW, (img, n, W, T) => {
    deck(img, W, 5, 36); for (let y = 5; y < 22; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(O, y === 5 ? 1 : y === 6 ? 4 : y > 19 ? 2 : 3 + (hash((x + 5) >> 3, y >> 1, 37) < 0.12 ? -1 : 0) + (x === W - 1 ? 1 : 0) - (x === 0 ? 1 : 0)));
    T((x0) => { for (const bx of [3, 11]) { bolt(img, x0 + bx, 10, I, 5); bolt(img, x0 + bx, 17, I, 5); } }); plate(img, 0, 8, 3, 11); plate(img, W - 3, 8, 3, 11);
    cut(img, (x, y) => y >= 21 && (x < 1 || x >= W - 1));
  }));
  // 6. a hay-loft floor: loose boards on joists whose ends show 8 deep, and straw wisps hanging from the gaps, blunt-ended
  K.push(mk('bkp_hay_loft_floor', 'Loft boards on joist ends with straw hanging through', 24, OLW, (img, n, W, T) => {
    boardsH(img, 0, W, 0, 5, D, 3, { bh: 5, seed: 38, dt: true });
    T((x0) => { for (const dx of [0, 8]) rc(img, x0 + dx, 5, 7, 8, (i, j) => idx(O, j === 0 ? 4 : i === 6 ? 4 : i === 0 || j === 7 ? 1 : 3)); for (const [dx, len, w] of [[3, 8, 2], [11, 6, 2], [7, 10, 2]]) for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) img.px(x0 + dx + i + (j > len - 3 ? 1 : 0), 13 + j, idx(STR, i === w - 1 ? 3 : 2)); });
  }));
  // 7. an eave: a deal fascia, a drip board, and an iron half-round gutter hung on a strap every 16 (lit lip, dark trough, round belly)
  K.push(mk('bkp_eave_ledge', 'Eave fascia with an iron gutter on strap hangers', 19, OLW, (img, n, W, T) => {
    deck(img, W, 6, 39); fillR(img, 0, W, 6, [1], O); fillR(img, 0, W, 7, [4, 3], O);
    for (let y = 9; y < 17; y++) for (let x = 0; x < W; x++) { const b = y === 9 ? 4 : y === 10 ? 0 : y < 14 ? 2 : y === 14 ? 3 : 1; img.px(x, y, idx(I, b)); }
    cut(img, (x, y) => y >= 15 && (x % 16 === 0 || x % 16 === 15) && false);
    T((x0) => { plate(img, x0 + 6, 7, 3, 10); bolt(img, x0 + 7, 9, I, 5); });
    cut(img, (x, y) => (y === 16 && (x < 2 || x >= W - 2)) || (y === 15 && (x < 1 || x >= W - 1)));
  }));
  // 8. a porch roof: a slate cap in courses (6 high, lit foot), a dark soffit board, and at the run's ends a stepped timber bracket into the wall
  K.push(mk('bkp_porch_roof', 'Slate porch cap on a soffit with end brackets', 24, SLT[0], (img, n, W, T) => {
    for (let y = 0; y < 6; y++) for (let x = 0; x < W; x++) { const xi = (x + (y > 2 ? 4 : 0)) % 8; img.px(x, y, idx(SLT, y === 0 ? 4 : y === 2 || y === 5 ? 2 : (hash((x + (y > 2 ? 4 : 0)) >> 3, y > 2 ? 1 : 0, 40) < 0.3 ? 2 : 3) + (xi === 0 ? -1 : 0))); }
    for (let x = 0; x < W; x++) { img.px(x, 6, idx(O, 0)); for (let j = 7; j < 10; j++) img.px(x, j, idx(O, j === 7 ? 3 : 2)); }
    corbel(img, 1, 10, [[0, 8, 5], [0, 5, 5], [0, 3, 4]], O); corbel(img, W - 9, 10, [[0, 8, 5], [3, 5, 5], [5, 3, 4]], O);
  }));
  // 9. a bell-frame deck: a heavy deck on two strapped bearers, and under its middle the curfew bell hung from an iron headstock (the bell mute iron-grey)
  K.push(mk('bkp_bell_frame_deck', 'Bell-frame deck with the curfew bell hung under it', 28, OLW, (img, n, W, T) => {
    deck(img, W, 6, 41); for (let x = 0; x < W; x++) { img.px(x, 6, idx(O, 0)); for (let j = 7; j < 11; j++) img.px(x, j, idx(O, j === 7 ? 4 : j === 10 ? 2 : 3)); }
    T((x0, role, t) => { strapH(img, x0 + 2, x0 + 5, 7, 4, 3); strapH(img, x0 + 11, x0 + 14, 7, 4, 3); if (role === 'c' || role === 's' || (n === 2 && t === 0) || (n === 4 && t === 1)) { rc(img, x0 + 5, 11, 7, 3, (i, j) => I[j === 0 ? 4 : j === 2 ? 1 : 3]); bellG(img, x0 + 8, 14, I, 3); } });
  }));
  // 10. an officers' balcony: a slab, a lime-washed apron, a plain cornice, and iron stays (flat straps with an eye plate at the foot) every 16, into the wall
  K.push(mk('bkp_officers_balcony', "Officers' balcony on a lime apron with iron stays", 32, OLS, (img, n, W, T) => {
    slab(img, n, TOP, S, jts); for (let y = 5; y < 17; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(L, y === 5 ? 1 : y > 14 ? 1 : (hash(x >> 3, y >> 2, 42) < 0.1 ? 3 : 2)));
    fillR(img, 0, W, 17, [4, 3, 2, 0], S);
    T((x0) => { for (const dx of [3, 11]) { for (let y = 21; y < 28; y++) { img.px(x0 + dx, y, idx(I, 2)); img.px(x0 + dx + 1, y, idx(I, 3)); img.px(x0 + dx + 2, y, idx(I, 4)); } plate(img, x0 + dx - 1, 28, 5, 4); img.px(x0 + dx + 1, 29, I[0]); } });
  }));
  return K;
}
