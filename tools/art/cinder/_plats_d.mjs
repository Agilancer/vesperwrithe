// Cinder ledges, part D: ten hung on iron chains (the room draws the chains up from the eye plates at each end; blunt undersides, nothing points down).
//  cip_chain_skip | cip_chain_hoist | cip_chain_cradle | cip_chain_slag_pan | cip_chain_quench_tray | cip_chain_sign_gallery | cip_chain_grating | cip_chain_lintel | cip_chain_flue_hood | cip_chain_ladder
import { mk, slab, fillR, rc, idx, hash, brick, tarred, plate, nail, upright, brace, disc, eyes, jt, ST, DP, IR, WD, BK, EA, WA, E, OLE, OLB, OLI, OLW, OLD } from './_plats_kit.mjs';

const C = (k, t, h, OL, fn) => mk(k, t, h, OL, fn, { chain: true });
const clear = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, 0); };

export function partD() {
  const K = [];
  // 31. a coal skip: a rolled iron lip, a tub body with plain upright ribs every 8, its foot narrowing in steps at the two ends of the run
  K.push(C('cip_chain_skip', 'Chain-hung iron coal skip with a rolled lip', 31, OLI, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.2, 2.2], IR, jt);
    for (let y = 3; y < 28; y++) for (let x = 0; x < W; x++) { const xi = x % 8; img.px(x, y, idx(IR, 2.1 + (xi === 0 ? -1 : xi === 1 ? 1 : xi === 2 ? 0.4 : 0) + (y === 3 ? -0.8 : 0) + (y > 21 ? -0.6 : 0))); }
    fillR(img, 0, W, 28, [1.4, 0.8, 0.5], IR);
    T((x0, role) => { if (role === 'w' || role === 's') for (let k = 0; k < 3; k++) clear(img, 0, 25 + k * 1, 1 + (k === 0 ? 0 : k), 1 + 0); });
    eyes(img, W, 1);
  }));
  // 32. a hoist deck: two heavy planks, three seams, a cross-bearer under each tile held in an iron U-strap, a sling ring under the middle
  K.push(C('cip_chain_hoist', 'Chain-hung hoist deck on bearers with a sling ring', 25, OLW, (img, n, W, T) => {
    slab(img, n, [3.4, 3, 2.6, 2.2, 1.8], WD, jt);
    for (let y = 5; y < 9; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, [2.4, 2.2, 2, 1.2][y - 5] + (hash(x >> 3, y, 32) < 0.15 ? -0.4 : 0)));
    T((x0, role) => { rc(img, x0 + 3, 9, 10, 6, (i, j) => idx(WD, 2.1 + (i === 9 ? 0.6 : 0) - (j === 5 ? 0.9 : 0))); rc(img, x0 + 3, 9, 2, 6, (i, j) => idx(IR, 2.8 + (i === 1 ? 1 : 0))); rc(img, x0 + 11, 9, 2, 6, (i, j) => idx(IR, 2.8 + (i === 1 ? 1 : 0)));
      if (role === 'c' || role === 's') { rc(img, x0 + 6, 15, 4, 3, (i, j) => IR[(i === 0 || j === 2) ? 1 : 4]); for (let a = 0; a < 22; a++) { const t = (a / 22) * 6.283; img.px(x0 + 8 + Math.round(Math.cos(t) * 3.5 - 0.5), 21 + Math.round(Math.sin(t) * 3), idx(IR, 4 + Math.cos(t) * 1.2 - Math.sin(t) * 0.8)); } } });
    eyes(img, W, 1);
  }));
  // 33. a ladle cradle: a plate over iron saddle hoops, one to each tile, each a tall U of flat bar with its inside open
  K.push(C('cip_chain_cradle', 'Chain-hung ladle cradle of iron saddle hoops', 28, OLI, (img, n, W, T) => {
    slab(img, n, [4.6, 4, 3.2, 2.2], IR, jt);
    T((x0) => { for (let y = 4; y < 24; y++) for (const [a, b] of [[3, 5], [11, 13]]) for (let x = a; x < b; x++) img.px(x0 + x, y, idx(IR, 2.8 + (x === b - 1 ? 1.2 : x === a ? -0.8 : 0) - (y > 20 ? 0.6 : 0)));
      for (let y = 22; y < 26; y++) for (let x = 3; x < 13; x++) img.px(x0 + x, y, idx(IR, [3.6, 3, 2, 0.8][y - 22])); rc(img, x0 + 6, 26, 4, 2, idx(IR, 1.2)); });
    fillR(img, 0, W, 4, [1.4], IR); eyes(img, W, 1);
  }));
  // 34. a slag pan: a rolled rim, a wide shallow cast body, one scorched band, the foot stepping in at the ends, a lug ring on the middle tile
  K.push(C('cip_chain_slag_pan', 'Chain-hung cast slag pan, scorched band', 22, OLI, (img, n, W, T) => {
    slab(img, n, [4.6, 4, 3.2, 2.2], IR, jt);
    for (let y = 4; y < 18; y++) for (let x = 0; x < W; x++) { const seam = x % 16 === 0, R = y > 10 ? EA : IR; img.px(x, y, y > 10 ? idx(EA, 1.8 + (y === 11 ? 0.8 : 0) - (y > 15 ? 0.8 : 0) + (seam ? -0.8 : 0)) : idx(IR, 2.1 + (y === 4 ? -0.6 : 0) + (seam ? -1 : x % 16 === 15 ? 0.6 : 0))); }
    fillR(img, 0, W, 18, [1.4, 0.8, 0.5, 0.3], IR);
    T((x0, role) => { if (role === 'w' || role === 's') for (let k = 0; k < 3; k++) clear(img, 0, 16 + k, 3 - k, 1); if (role === 'e' || role === 's') for (let k = 0; k < 3; k++) clear(img, W - (3 - k), 16 + k, 3 - k, 1);
      if (role === 'c' || role === 's') for (let a = 0; a < 20; a++) { const t = (a / 20) * 6.283; img.px(x0 + 8 + Math.round(Math.cos(t) * 3 - 0.5), 12 + Math.round(Math.sin(t) * 3 - 0.5), idx(IR, 4 + Math.cos(t))); } });
    eyes(img, W, 1);
  }));
  // 35. a quench tray: a rim, a dark wet body streaked with water, three weeps of water at the foot (dull, short)
  K.push(C('cip_chain_quench_tray', 'Chain-hung quench tray weeping water', 24, OLI, (img, n, W, T) => {
    slab(img, n, [4.6, 4, 3.2, 2.2], IR, jt);
    for (let y = 4; y < 18; y++) for (let x = 0; x < W; x++) { const xi = x % 16; img.px(x, y, idx(IR, 1.5 + (y === 4 ? 0.4 : 0) + (xi === 15 ? 0.5 : xi === 0 ? -0.8 : 0) - (y > 12 ? 0.5 : 0))); }
    fillR(img, 0, W, 18, [1.6, 0.9, 0.5], IR);
    T((x0, role, t) => { for (const x of [x0 + 5, x0 + 11]) { for (let y = 6; y < 17; y++) img.px(x, y, idx(WA, y % 6 === 5 ? 0.4 : 1.2 + (y < 9 ? 0.4 : 0))); }
      const dx = x0 + 8; rc(img, dx, 21, 1, 3, idx(WA, 1.2)); rc(img, dx - 1, 23, 3, 1, idx(WA, 1.6)); });
    eyes(img, W, 1);
  }));
  // 36. a sign gallery: an oak plank with a tarred board hung under it on two straps, a band of worn ash-grey paint on it, nothing lettered
  K.push(C('cip_chain_sign_gallery', 'Chain-hung gallery plank with a tarred board under it', 30, OLB, (img, n, W, T) => {
    slab(img, n, [3.4, 3, 2.4, 1.6], WD, jt); fillR(img, 0, W, 4, [1], WD);
    for (let y = 8; y < 26; y++) for (let x = 3; x < W - 3; x++) { let t = 2.1 + (y === 8 ? 0.9 : y > 23 ? -1 : 0) + (x === 3 ? -1 : x === W - 4 ? 0.6 : 0) + (hash(x >> 2, y, 36) < 0.1 ? -0.4 : 0); let R = BK;
      if (y >= 13 && y < 20 && hash(x >> 1, y >> 1, 37) > 0.18) { R = ST; t = 2.6 + (y === 13 ? 0.5 : y > 18 ? -0.6 : 0); } img.px(x, y, idx(R, t)); }
    for (const x of [5, W - 8]) { rc(img, x, 5, 3, 5, (i) => idx(IR, 2.6 + (i === 2 ? 1 : i === 0 ? -0.8 : 0))); nail(img, x, 9, 4.6); }
    eyes(img, W, 1);
  }));
  // 37. a grating deck: a flat top bar, square mesh under it (bars 2 wide every 4, flats every 5), a solid end plate at each end, a foot bar
  K.push(C('cip_chain_grating', 'Chain-hung flat-bar grating deck', 19, OLI, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.4, 2.4], IR, jt);
    for (let y = 4; y < 16; y++) for (let x = 0; x < W; x++) { const xi = x % 4, flat = (y - 4) % 5 === 0; if (xi < 2 || flat) img.px(x, y, idx(IR, flat ? 3.6 : xi === 0 ? 2.2 : 3.4)); }
    fillR(img, 0, W, 16, [3.6, 2.6, 1.6], IR);
    T((x0, role) => { if (role === 'w' || role === 's') rc(img, 0, 4, 3, 12, (i) => idx(IR, [1.8, 3, 3.6][i])); if (role === 'e' || role === 's') rc(img, W - 3, 4, 3, 12, (i) => idx(IR, [2.6, 3.4, 4][i])); });
    eyes(img, W, 1);
  }));
  // 38. a strapped lintel board: a thick oak board branded with burnt marks, iron straps hanging under it every other tile to a hook ring
  K.push(C('cip_chain_lintel', 'Chain-hung strapped oak lintel board with hook straps', 26, OLW, (img, n, W, T) => {
    slab(img, n, [3.6, 3.2, 2.8, 2.4, 2, 1.6, 1.2], WD, jt);
    for (let y = 1; y < 8; y++) for (let x = 0; x < W; x++) if (hash(x >> 3, y, 38) < 0.12) img.px(x, y, idx(WD, 1.6));
    fillR(img, 0, W, 7, [0.8], WD);
    T((x0, role, t) => { rc(img, x0 + 4 + (t % 3) * 2, 3, 4, 3, idx(BK, 1.4)); if (t % 2 === 0) { rc(img, x0 + 6, 0 + 1, 4, 15, (i, j) => idx(IR, 2.8 + (i === 3 ? 1 : i === 0 ? -0.8 : 0))); nail(img, x0 + 7, 3, 4.6);
        for (let a = 0; a < 18; a++) { const tt = (a / 18) * 6.283; img.px(x0 + 8 + Math.round(Math.cos(tt) * 2.6 - 0.5), 18 + Math.round(Math.sin(tt) * 3 - 0.5), idx(IR, 4 + Math.cos(tt))); } } });
    eyes(img, W, 2);
  }));
  // 39. a flue-hood board: a tarred board deck, a lapped sheet-iron hood under it stepping in at the ends, and a pipe collar under the middle tile
  K.push(C('cip_chain_flue_hood', 'Chain-hung hood board over a collar pipe', 34, OLI, (img, n, W, T) => {
    slab(img, n, [3.6, 3.2, 2.6, 1.8], BK, jt);
    for (let y = 4; y < 19; y++) for (let x = 0; x < W; x++) { const xi = x % 16, lap = (y - 4) % 7 === 0; img.px(x, y, idx(IR, 2 + (lap ? 1.2 : 0) + (xi === 15 ? 0.6 : xi === 0 ? -0.8 : 0) - (y > 15 ? 0.8 : 0))); }
    fillR(img, 0, W, 19, [1.2, 0.6], IR);
    T((x0, role) => { if (role === 'w' || role === 's') for (let k = 0; k < 4; k++) clear(img, 0, 4 + k * 4, 4 - k, 4); if (role === 'e' || role === 's') for (let k = 0; k < 4; k++) clear(img, W - (4 - k), 4 + k * 4, 4 - k, 4);
      if (role === 'c' || role === 's') { rc(img, x0 + 4, 21, 8, 12, (i, j) => idx(IR, [1.2, 2.6, 3.4, 3.4, 3, 2.4, 1.8, 1.2][i] + (j === 0 ? 0.4 : 0))); rc(img, x0 + 3, 29, 10, 3, (i, j) => idx(IR, j === 0 ? 4 : j === 2 ? 1 : i === 9 ? 3.6 : 2.6)); } });
    eyes(img, W, 1);
  }));
  // 40. a gantry deck with a ladder under it: oak planks over an iron edge band, a rail-and-rung ladder hanging from the middle tile, the rungs 6 apart
  K.push(C('cip_chain_ladder', 'Chain-hung gantry deck with an iron ladder below', 46, OLI, (img, n, W, T) => {
    slab(img, n, [3.4, 3, 2.6, 2.2], WD, (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -1 : 0));
    fillR(img, 0, W, 4, [3.8, 3, 2, 0.8], IR);
    T((x0, role, t) => { if (role === 'c' || role === 's' || role === 'a') { for (const x of [x0 + 3, x0 + 11]) upright(img, x, 8, 44, 2, 3.2); for (let y = 12; y < 42; y += 6) rc(img, x0 + 5, y, 6, 2, (i, j) => idx(IR, j === 0 ? 4.2 : 2.2)); rc(img, x0 + 2, 43, 4, 2, IR[1]); rc(img, x0 + 10, 43, 4, 2, IR[1]); rc(img, x0 + 3, 5, 10, 3, (i, j) => idx(IR, j === 0 ? 4 : 2)); } });
    eyes(img, W, 1);
  }));
  return K;
}
