// Barbican ledges, part C: ten hung on iron chains or iron brackets (the room draws the chains up from the eye plates at each end).
//  bbp_chain_cradle | bbp_chain_sally_stage | bbp_chain_hoist_deck | bbp_chain_trimmer_board | bbp_chain_dropbar_floor | bbp_chain_sentry_perch | bbp_chain_powder_pallet | bbp_chain_banner_plank | bbp_chain_bell_board | bbp_chain_vat_plank
import { mk, slab, fillR, rc, idx, hash, boards, post, nail, strapH, strapV, brace, eyes, lug, ST, DP, IR, WD, BK, EA, WX, OLW, OLI } from './_plats_kit.mjs';

const DECK = [4.2, 3.8, 3.2, 2.2];
const dj = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.2 : 0);
const C = (k, t, h, OL, fn) => mk(k, t, h, OL, fn, { chain: true });

export function partC() {
  const K = [];
  // 31. a guard's cradle: a plank deck on two cross-bearers, an iron stirrup strap dropping from each eye round the bearer, the underside flat
  K.push(C('bbp_chain_cradle', 'Chain-hung guard cradle plank on bearers', 18, OLW, (img, n, W, T) => {
    slab(img, n, DECK, WD, dj); fillR(img, 0, W, 4, [1.4], WD);
    T((x0) => { rc(img, x0 + 1, 5, 14, 5, (i, j) => idx(WD, 2.6 + (i > 11 ? 0.7 : 0) - (j === 4 ? 0.9 : 0))); });
    fillR(img, 0, W, 10, [1.2], WD); eyes(img, W, 1);
    for (const x of [2, W - 6]) { for (let y = 5; y < 14; y++) for (let i = 0; i < 4; i++) img.px(x + i, y, idx(IR, [2.2, 3.4, 4.2, 3][i])); rc(img, x, 13, 4, 1, IR[1]); }
  }));
  // 32. a sally-port stage: an iron-banded oak deck over a deep tie-beam, pegged posts between them every 16 with a dark gap, a bolted boss at each end where the chain lugs go through
  K.push(C('bbp_chain_sally_stage', 'Chain-hung sally-port stage on a tie-beam', 20, OLW, (img, n, W, T) => {
    slab(img, n, DECK, WD, dj); fillR(img, 0, W, 4, [1.8], WD); strapH(img, 0, W, 5, 2, 3.4);
    fillR(img, 0, W, 7, [0.8, 0.6], WD); fillR(img, 0, W, 9, [3.6, 3.2, 3, 2.8, 2.7, 2.5, 2.3, 1.8, 1.2], WD);
    for (let y = 9; y < 18; y++) for (let x = 0; x < W; x++) if (hash(Math.floor(x / 11), y >> 1, 4) < 0.15 && y > 9 && y < 16) img.px(x, y, idx(WD, 1.9));
    T((x0, role) => { nail(img, x0 + 3, 5, IR, 5); nail(img, x0 + 11, 5, IR, 5); post(img, x0 + 6, 7, 9, 4, 2.6); nail(img, x0 + 7, 12, IR, 5);
      if (role === 'w' || role === 's') rc(img, x0 + 1, 8, 5, 9, (i, j) => IR[(i === 0 || j === 8) ? 1 : i === 4 ? 4 : 3]); if (role === 'e' || role === 's') rc(img, x0 + 10, 8, 5, 9, (i, j) => IR[(i === 0 || j === 8) ? 1 : i === 4 ? 4 : 3]); });
    eyes(img, W, 1);
  }));
  // 33. a hoist deck: two heavy planks lashed on three bearers, corner angle plates, a sling ring under the middle tile hung from the bearer
  K.push(C('bbp_chain_hoist_deck', 'Chain-hung hoist deck with a sling ring', 28, OLW, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3.4, 2.6], WD, dj); boards(img, 0, W, 4, 10, 2.6, { bh: 6, seed: 20 }); fillR(img, 0, W, 10, [1.6], WD);
    T((x0, role) => { rc(img, x0 + 2, 11, 12, 5, (i, j) => idx(WD, 2.5 + (i > 9 ? 0.6 : 0) - (j === 4 ? 0.9 : 0))); if (role === 'c' || role === 's') { rc(img, x0 + 6, 16, 4, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : 4]); for (let a = 0; a < 22; a++) { const t = (a / 22) * 6.28; img.px(x0 + 8 + Math.round(Math.cos(t) * 4), 24 + Math.round(Math.sin(t) * 3), idx(IR, 4 + Math.cos(t) * 1.2 - Math.sin(t) * 0.8)); } } });
    eyes(img, W, 1);
    for (const x of [2, W - 6]) rc(img, x, 5, 4, 3, IR[3]);
  }));
  // 34. a lantern-trimmer's board: a narrow plank 3 thick with an iron cleat under each end, a hook-ring bracket under the middle
  K.push(C('bbp_chain_trimmer_board', 'Chain-hung trimmer\'s board with a hook bracket', 16, OLW, (img, n, W, T) => {
    slab(img, n, [4.4, 3.8, 3, 2], WD, dj); eyes(img, W, 1);
    T((x0, role) => { if (role === 'c' || role === 's' || role === 'm' || role === 'a') { rc(img, x0 + 5, 4, 6, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : i === 5 ? 4 : 3]); rc(img, x0 + 7, 5, 2, 2, IR[0]); rc(img, x0 + 6, 8, 4, 3, (i, j) => IR[i === 0 ? 2 : i === 3 ? 4 : 3]); rc(img, x0 + 7, 11, 2, 1, IR[0]); } });
    for (const x of [2, W - 6]) rc(img, x, 4, 4, 3, IR[2]);
  }));
  // 35. a drop-bar gate floor: an iron plate edge, below it a grating of flat bars on end every 8, a bottom rail, open between
  K.push(C('bbp_chain_dropbar_floor', 'Chain-hung iron drop-bar grating', 22, OLI, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3], IR, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0));
    for (let y = 4; y < 16; y++) for (let x = 0; x < W; x++) { const xi = x % 8; if (xi < 3) img.px(x, y, idx(IR, [3.2, 4.2, 2][xi] - (y === 15 ? 0.8 : 0))); }
    fillR(img, 0, W, 16, [3.8, 3.2, 2.4, 1.4], IR);
    T((x0) => { nail(img, x0 + 3, 2, IR, 5); nail(img, x0 + 11, 2, IR, 5); rc(img, x0 + 6, 17, 4, 5, (i, j) => IR[(i === 0 || j === 4) ? 1 : i === 3 ? 4 : 3]); });
    eyes(img, W, 1);
  }));
  // 36. a sentry perch on iron brackets: an oak seat-board, the iron L-brackets at its ends reaching down 14 to a foot plate, braced
  K.push(C('bbp_chain_sentry_perch', 'Bracket-hung sentry perch on iron L-brackets', 26, OLW, (img, n, W, T) => {
    slab(img, n, DECK, WD, dj); fillR(img, 0, W, 4, [1.8, 2.6, 1.4], WD); eyes(img, W, 1);
    T((x0, role) => { if (role === 'w' || role === 's') { lug(img, x0 + 2, 7, 15); rc(img, x0 + 1, 22, 8, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : i === 7 ? 4 : 3]); brace(img, x0 + 6, 8, x0 + 11, 13, 2, IR, 3.2); }
      if (role === 'e' || role === 's') { lug(img, x0 + 10, 7, 15); rc(img, x0 + 7, 22, 8, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : i === 7 ? 4 : 3]); brace(img, x0 + 5, 13, x0 + 9, 8, 2, IR, 3.2); } });
  }));
  // 37. a powder-store pallet: tarred slats across two runners, the runners blocks under it, iron corner bands, kept low
  K.push(C('bbp_chain_powder_pallet', 'Chain-hung tarred powder pallet on runners', 20, OLW, (img, n, W, T) => {
    slab(img, n, [3.8, 3.4, 3, 2.4], BK, (x, y) => (x % 8 === 7 ? -1.2 : 0) + (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0));
    for (let y = 4; y < 8; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(BK, [2.4, 2.2, 1.6, 0.8][y - 4] - (x % 8 === 7 ? 1 : 0)));
    T((x0) => { rc(img, x0 + 1, 8, 5, 8, (i, j) => idx(WD, 2 + (i === 4 ? 0.7 : 0) - (j === 7 ? 0.8 : 0))); rc(img, x0 + 10, 8, 5, 8, (i, j) => idx(WD, 2 + (i === 4 ? 0.7 : 0) - (j === 7 ? 0.8 : 0))); });
    fillR(img, 0, W, 16, [1], WD); eyes(img, W, 1);
    for (const x of [1, W - 7]) { strapV(img, x, 1, 12, 2); }
  }));
  // 38. a banner-hoist plank: a thin board with an iron pole-socket under each middle tile (a sleeve 6 wide with a dark mouth and a bolted ear), the pole itself shipped elsewhere
  K.push(C('bbp_chain_banner_plank', 'Chain-hung banner plank with iron pole-sockets', 22, OLW, (img, n, W, T) => {
    slab(img, n, [4.4, 3.8, 3.2, 2.2], WD, dj); eyes(img, W, 1);
    T((x0, role) => { if (role === 'c' || role === 's' || role === 'm' || role === 'a') { rc(img, x0 + 4, 4, 8, 3, (i, j) => IR[(i === 0 || j === 2) ? 1 : i === 7 ? 4 : 3]); rc(img, x0 + 5, 7, 6, 12, (i, j) => IR[i === 0 ? 2 : i === 5 ? 4.4 | 0 : 3]); rc(img, x0 + 4, 18, 8, 3, (i, j) => IR[(i === 0 || j === 2) ? 1 : i === 7 ? 4 : 3]); rc(img, x0 + 6, 19, 4, 2, DP[0]); nail(img, x0 + 6, 5, IR, 5); nail(img, x0 + 6, 11, IR, 5); } });
  }));
  // 39. a bell-stand board: a heavy deck on two bearers, an iron stay rod running from each eye down to the bearer's foot, flat plates blunt
  K.push(C('bbp_chain_bell_board', 'Chain-hung bell-stand board with iron stays', 24, OLW, (img, n, W, T) => {
    slab(img, n, [4.4, 3.8, 3.4, 2.8], WD, dj); fillR(img, 0, W, 4, [2.2, 1.2], WD); eyes(img, W, 1);
    T((x0) => { rc(img, x0 + 2, 6, 12, 8, (i, j) => idx(WD, 2.5 + (i > 9 ? 0.7 : 0) - (j === 7 ? 0.9 : 0))); for (const x of [x0 + 5, x0 + 10]) { rc(img, x, 9, 2, 2, IR[4]); } });
    for (const x of [2, W - 6]) { for (let y = 5; y < 20; y++) for (let i = 0; i < 3; i++) img.px(x + i, y, idx(IR, [2.2, 3.6, 4.2][i])); rc(img, x - 1, 19, 5, 5, (i, j) => IR[(i === 0 || j === 4) ? 1 : i === 4 ? 4 : 3]); }
  }));
  // 40. a tallow-vat plank: the deck planks, a wooden vat bound with hoops hung under each tile, a pale ring of tallow showing at its rim
  K.push(C('bbp_chain_vat_plank', 'Chain-hung plank carrying tallow vats', 26, OLW, (img, n, W, T) => {
    slab(img, n, DECK, WD, dj); fillR(img, 0, W, 4, [1.4], WD); eyes(img, W, 1);
    for (let y = 5; y < 26; y++) for (let x = 0; x < W; x++) { const xi = x % 16, d = y < 8 ? 0 : 0; if (xi < 1 || xi > 14) continue; let t = 3 - (xi < 4 ? 1.2 : xi < 8 ? 0.3 : xi > 12 ? 0 : 0.8) + (xi % 4 === 0 ? -0.7 : 0) - (y > 22 ? 0.8 : 0); img.px(x, y, y === 5 || y === 6 ? idx(WX, y === 5 ? 0.4 : 0) : (y === 12 || y === 20 ? idx(IR, xi < 6 ? 2.4 : 4) : idx(WD, t))); }
  }));
  return K;
}
