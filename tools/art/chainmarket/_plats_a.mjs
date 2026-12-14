// Chainmarket ledges, part A: limestone and arcade (11).
//  cmp_arcade_coping | cmp_crowstep_ledge | cmp_corbel_course | cmp_lintel_dressed | cmp_sill_bars | cmp_well_kerb | cmp_fountain_rim | cmp_stair_landing | cmp_strong_parapet | cmp_chimney_cap | cmp_bell_gallery
import { mk, slab, rc, idx, hash, LS, TOPS, OL_S, ashl, stoneBox, brassBox, ironBox, nail, BZ, VG, GR, DP, IR, WD, BK } from './_plats_kit.mjs';

const jn = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.6 : 0);
const top = (img, n) => slab(img, n, TOPS, LS, jn);

export function partA() {
  const K = [];
  // 1. the arcade roof walk: a coping with a drip groove, and the wall face under it cut by a blind arcade, one round-headed recess to a tile
  K.push(mk('cmp_arcade_coping', 'Arcade coping over a blind round-arched arcade', 24, OL_S, (img, n, W, T) => {
    top(img, n); for (let x = 0; x < W; x++) { img.px(x, 4, idx(LS, 1.4)); img.px(x, 5, idx(LS, 3)); }
    ashl(img, W, 6, 24, 4, { ch: 6 });
    T((x0) => { for (let y = 8; y < 21; y++) { const w = y < 11 ? [4, 6, 8][y - 8] : 10, ox = 3 + (10 - w) / 2; for (let i = 0; i < w; i++) img.px(x0 + ox + i, y, idx(LS, i === 0 ? 5 : i === w - 1 ? 1 : y < 10 ? 1.2 : 2)); }
      rc(img, x0 + 2, 21, 12, 3, (i, j) => idx(LS, j === 0 ? 7 : 4)); });
  }));
  // 2. a crow-step coping: the same flat walk, but the stone under it is cut in steps, the middle eight lowest (flat bottomed, never pointed)
  K.push(mk('cmp_crowstep_ledge', 'Crow-step coping on a stepped gable face', 22, OL_S, (img, n, W, T) => {
    top(img, n);
    for (let x = 0; x < W; x++) { const xi = x % 16, d = xi < 2 || xi > 13 ? 12 : xi < 4 || xi > 11 ? 17 : 22;
      for (let y = 4; y < d; y++) { const edge = y === d - 1, step = (xi === 2 || xi === 4 || xi === 11 || xi === 13); img.px(x, y, idx(LS, edge ? 1.6 : (y === 4 ? 3 : 4 + (y % 8 < 1 ? 0 : 0)) - (step ? 1.5 : 0) + (xi === 15 && y > 4 ? 0.8 : 0))); } }
    T((x0) => { for (const [dx, y] of [[5, 8], [5, 15]]) rc(img, x0 + dx, y, 6, 1, idx(LS, 2)); });
  }));
  // 3. a corbel course: the walk on a frieze, and under it a corbel 12 wide stepping 12 / 10 / 8 with a dark gap between neighbours
  K.push(mk('cmp_corbel_course', 'Limestone walk on stepped corbels', 26, OL_S, (img, n, W, T) => {
    top(img, n); ashl(img, W, 4, 10, 4, { ch: 6, foot: false }); for (let x = 0; x < W; x++) img.px(x, 9, idx(LS, 2));
    T((x0) => { for (const [w, y0, h, b] of [[12, 10, 5, 5], [10, 15, 5, 4], [8, 20, 6, 4]]) stoneBox(img, x0 + 2 + (12 - w) / 2, y0, w, h, b); });
  }));
  // 4. a dressed lintel: one deep stone, chisel-drafted (a lit inset line), a bearing joint every 48 would break the seam so none; a brass-pin plaque on the middle tile
  K.push(mk('cmp_lintel_dressed', 'Chisel-drafted limestone lintel', 16, OL_S, (img, n, W, T) => {
    top(img, n);
    for (let y = 4; y < 16; y++) for (let x = 0; x < W; x++) { let t = 5; if (y === 4) t = 3; else if (y === 5 || y === 13) t = y === 5 ? 7 : 3; else if (y > 5 && y < 13 && (x % 16 === 1 || x % 16 === 14)) t = 0; if (y === 14) t = 3; if (y === 15) t = 1.4; img.px(x, y, idx(LS, t)); }
    T((x0, role) => { if (role === 'c' || role === 's') { brassBox(img, x0 + 3, 7, 10, 5, 3.6); nail(img, x0 + 4, 9, BZ, 5.4); nail(img, x0 + 10, 9, BZ, 5.4); } });
  }));
  // 5. a window sill: the sill stone as the walk; under it the opening with four iron bars to a tile (2 wide, 4 pitch) and a crossbar, closed below by a lower sill
  K.push(mk('cmp_sill_bars', 'Sill stone over a barred opening', 30, OL_S, (img, n, W, T) => {
    top(img, n); for (let x = 0; x < W; x++) { img.px(x, 4, idx(LS, 3)); }
    for (let y = 5; y < 25; y++) for (let x = 0; x < W; x++) { const xi = x % 4, bar = xi < 2; let c = idx(DP, y < 7 ? 0 : 1);
      if (bar) c = idx(IR, xi === 0 ? 2.4 : 4.4); if (y === 14 || y === 15) c = idx(IR, y === 14 ? 4.4 : 2); img.px(x, y, c); }
    for (let y = 25; y < 30; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(LS, y === 25 ? 7 : y === 29 ? 1.4 : 4));
  }));
  // 6. a well kerb: two courses of curved kerb stones with an iron cramp bridging each joint, the lower course damp and greened at the foot
  K.push(mk('cmp_well_kerb', 'Cramped limestone well kerb, damp at the foot', 26, OL_S, (img, n, W, T) => {
    top(img, n);
    for (let c = 0; c < 2; c++) for (let y = 4 + c * 10; y < 14 + c * 10; y++) for (let x = 0; x < W; x++) { const xi = (x + c * 8) % 16, j = y - 4 - c * 10; let t = c ? 4 : 5; if (j === 0) t += 1; else if (j === 9) t = 1.4; if (xi === 0) t = 1.4; else if (xi === 15 && j < 9) t += 1; img.px(x, y, idx(LS, t)); }
    T((x0) => { for (const [x, y] of [[x0 - 3, 6], [x0 + 5, 16]]) for (let i = 0; i < 6; i++) { const X = ((x + i) % W + W) % W; img.px(X, y, idx(IR, 4.2)); img.px(X, y + 1, idx(IR, 2)); } });
    for (let y = 24; y < 26; y++) for (let x = 0; x < W; x++) if (hash(Math.floor(x / 5), y, 7) < 0.7) img.px(x, y, idx(GR, y === 24 ? 2.4 : 1.4));
  }));
  // 7. a fountain basin rim: a lipped rim, under it a gadrooned bowl (four rounded flutes to a tile, lit on the right of each), a water-stained foot
  K.push(mk('cmp_fountain_rim', 'Fluted fountain-basin rim', 22, OL_S, (img, n, W, T) => {
    slab(img, n, [8, 7, 6, 5, 3], LS, jn);
    for (let y = 5; y < 21; y++) for (let x = 0; x < W; x++) { const xi = x % 4, f = [3, 5, 6, 4][xi]; let t = f + (y < 7 ? 0 : 0); if (y > 16) t -= 1; if (y < 7 && xi === 0) t = 2; if (y > 18) t -= 0.4; img.px(x, y, idx(LS, t)); }
    for (let x = 0; x < W; x++) { img.px(x, 21, idx(LS, 2)); }
    T((x0, role) => { if (role === 'c' || role === 's') { rc(img, x0 + 6, 10, 4, 3, idx(BZ, 4)); rc(img, x0 + 6, 13, 4, 2, idx(BZ, 2)); rc(img, x0 + 7, 15, 2, 3, idx(VG, 1)); } });
  }));
  // 8. a stair landing: flags on top, then two risers stepping back, each with a pale worn nosing, the lower one darker
  K.push(mk('cmp_stair_landing', 'Landing flags over two worn risers', 28, OL_S, (img, n, W, T) => {
    top(img, n);
    for (let y = 4; y < 28; y++) for (let x = 0; x < W; x++) { let t; const xi = x % 16;
      if (y < 12) t = y === 4 ? 3 : 5; else if (y < 14) t = y === 12 ? 9 : 7; else if (y < 22) t = y === 14 ? 3 : 4; else if (y < 24) t = y === 22 ? 8 : 6; else t = y === 24 ? 2.4 : 3;
      if ((y > 4 && y < 12 || y > 14 && y < 22 || y > 24) && (xi === (y > 14 ? 8 : 0))) t = 1.4; if (y === 27) t = 1.4; img.px(x, y, idx(LS, t)); }
  }));
  // 9. a strongroom parapet: coping over a face of bolted iron plate, 16 wide, a square nut at each corner, the plate edges lit
  K.push(mk('cmp_strong_parapet', 'Coping over bolted iron strongroom plate', 24, OL_S, (img, n, W, T) => {
    top(img, n);
    for (let y = 4; y < 24; y++) for (let x = 0; x < W; x++) { const xi = x % 16; let t = 2.8; if (xi === 0) t = 0.8; else if (xi === 15) t = 3.8; else if (y === 4) t = 4.2; else if (y === 23) t = 1; else if (xi < 3) t = 2; else if (xi > 12) t = 3.4; img.px(x, y, idx(IR, t)); }
    T((x0) => { for (const [dx, dy] of [[3, 7], [10, 7], [3, 16], [10, 16]]) rc(img, x0 + dx, dy, 3, 3, (i, j) => idx(IR, (i === 0 || j === 2) ? 1.2 : 4.8)); });
  }));
  // 10. a chimney cap: a deep two-step slab over a stack face of limestone with a dark flue mouth, 6 wide, in each tile, its lower lip lit
  K.push(mk('cmp_chimney_cap', 'Chimney-stack cap with flue mouths', 30, OL_S, (img, n, W, T) => {
    slab(img, n, [8, 7, 6, 5, 4], LS, jn); ashl(img, W, 5, 30, 4, { ch: 10 });
    T((x0) => { rc(img, x0 + 4, 10, 8, 11, (i, j) => idx(DP, j < 2 ? 0 : 1)); rc(img, x0 + 4, 21, 8, 2, (i, j) => idx(LS, j === 0 ? 8 : 5)); rc(img, x0 + 4, 9, 8, 1, idx(LS, 1.4)); });
  }));
  // 11. the bell-tower gallery: a stone stage with a louvred opening under it (flat slats, 3 lit / 2 dark), a mullion every 16, and in the middle tile a bronze bell
  //     hung from the head on its yoke
  K.push(mk('cmp_bell_gallery', 'Bell-tower gallery with louvres and a hung bell', 34, OL_S, (img, n, W, T) => {
    top(img, n); for (let x = 0; x < W; x++) { img.px(x, 4, idx(LS, 3)); img.px(x, 5, idx(LS, 1.4)); }
    for (let y = 6; y < 31; y++) for (let x = 0; x < W; x++) { const xi = x % 16, s = (y - 6) % 5; let c; if (xi > 6 && xi < 10) c = idx(LS, xi === 7 ? 4 : xi === 9 ? 6 : 5); else c = s < 3 ? idx(WD, s === 0 ? 4.2 : 3) : idx(DP, 0.4); img.px(x, y, c); }
    for (let y = 31; y < 34; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(LS, y === 31 ? 7 : y === 33 ? 1.4 : 4));
    T((x0, role) => { if (role === 'c' || role === 's') { rc(img, x0 + 1, 6, 14, 24, idx(DP, 0)); rc(img, x0 + 2, 6, 12, 2, idx(WD, 2)); rc(img, x0 + 7, 8, 2, 3, idx(IR, 4));
      const prof = [3, 4, 5, 6, 6, 7, 7, 8, 8, 9, 10, 11]; prof.forEach((w, j) => { const x = x0 + 8 - Math.ceil(w / 2); for (let i = 0; i < w; i++) img.px(x + i, 11 + j, idx(BZ, 3.6 + (i >= w - 2 ? 1.4 : i < 2 ? -1.2 : 0) + (j > 9 ? -0.4 : 0))); });
      rc(img, x0 + 3, 23, 10, 2, idx(BZ, 2.4)); rc(img, x0 + 6, 25, 4, 3, idx(IR, 1)); } });
  }));
  return K;
}
