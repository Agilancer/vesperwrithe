// Rookeries ledges, part C: pipes, poles, beams and yard fittings (10).
//  rkp_pipe_run | rkp_laundry_pole | rkp_scaffold_plank | rkp_beam_ends | rkp_stoop_roof | rkp_rubbish_crest | rkp_outside_landing | rkp_withy_fence | rkp_rubble_cap | rkp_crate_stack
import { mk, slab, fillR, rc, idx, hash, SIL, FELT, SHING, STN, MUD, WITHY, TN, RP, DECK, OLS, dj, boardsH, boardsV, rope, poleH, poleV, lashV, band, endGrain, mossy, nail, E } from './_plats_kit.mjs';

const OLB = E.bark[0];
export function partC() {
  const K = [];
  // 21. a cast-iron pipe run: a board 3 high to walk on, a round iron pipe 7 rows under it (a banded cylinder), a socket joint every tile (a bell 9 rows with a lead collar) and a strap to the wall.
  K.push(mk('rkp_pipe_run', 'Board over a cast-iron pipe with socket joints', 14, E.iron[0], (img, n, W, T) => {
    slab(img, n, [4.6, 3.8, 2.8], SIL, dj);
    const tones = [4.2, 3.6, 3.0, 2.4, 1.8, 1.2, 0.8]; tones.forEach((t, j) => { for (let x = 0; x < W; x++) img.px(x, 4 + j, idx(TN, t)); });
    T((x0) => { const bell = [3.6, 4.4, 3.8, 3.2, 2.6, 2.0, 1.4, 1.0, 0.6]; bell.forEach((t, j) => { for (let i = 8; i < 14; i++) img.px(x0 + i, 3 + j, idx(TN, t + (i === 13 ? 0.6 : i === 8 ? -0.8 : 0))); }); for (let j = 0; j < 9; j++) img.px(x0 + 7, 3 + j, idx(E.bronze, 1.4)); rc(img, x0 + 2, 11, 3, 3, (i, j) => idx(TN, i === 0 ? 1.2 : 3)); });
  }));
  // 22. a laundry-pole deck: a plank 4 high laid in the forks of poles: a round pole 4 wide at each end and the middle, its head forked (two prongs 2 wide, 4 high) holding the plank, a coil of rope
  //     hung on the pole; blunt feet.
  K.push(mk('rkp_laundry_pole', 'Plank laid in the forks of laundry poles', 26, OLS, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.4, 2.4], SIL, dj);
    const pole = (px) => { poleV(img, px, 9, 26, 4, SIL, 2.6); for (let j = 4; j < 10; j++) { img.px(px - 1, j, idx(SIL, j === 4 ? 3.4 : 2.0)); img.px(px, j, idx(SIL, 2.4)); img.px(px + 3, j, idx(SIL, j === 4 ? 3.8 : 3.0)); img.px(px + 4, j, idx(SIL, 3.4)); } for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) img.px(px - 1 + i, 14 + k * 2, idx(RP, i % 2 ? 3 : 1.6)); };
    T((x0, role) => { if (role === 'w' || role === 's') pole(x0 + 4); if (role === 'e') pole(x0 + 8); if (role === 'c') pole(x0 + 6); });
  }));
  // 23. a scaffold plank: a plank 4 high on a round ledger pole (5 rows) lashed at every tile with a rope wrap, and at the ends and middle a standard (an upright pole 4 wide) lashed to the ledger, down to a blunt foot.
  K.push(mk('rkp_scaffold_plank', 'Plank on a lashed ledger pole and standards', 24, OLS, (img, n, W, T) => {
    slab(img, n, [4.8, 4.0, 3.4, 2.6], SIL, dj); poleH(img, 0, W, 4, 5, SIL, 2.4);
    T((x0, role) => { for (let k = 0; k < 3; k++) for (let j = 0; j < 5; j++) img.px(x0 + 11 + k, 4 + j, idx(RP, (j + k) % 2 ? 3 : 1.4));
      const std = (px) => { poleV(img, px, 9, 24, 4, SIL, 2.4); for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) img.px(px + i, 5 + k * 2 + (i >> 1), idx(RP, i % 2 ? 3 : 1.6)); };
      if (role === 'w' || role === 's') std(x0 + 2); if (role === 'e') std(x0 + 10); if (role === 'c') std(x0 + 6); });
  }));
  // 24. beam ends: a rim board 3 high on top and under it the round ends of poles built into the wall, two to a tile (7 and 5 across, staggered), each a lit disc with growth rings and a heart.
  K.push(mk('rkp_beam_ends', 'Rim board over round log ends of unequal bore', 21, OLS, (img, n, W, T) => {
    slab(img, n, [4.8, 4.0, 3.0], SIL, dj);
    const disc = (cx, cy, r) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r + 0.3) continue; const l = (x - y) / (r * 1.4); let t = 3.8 + l * 0.7; if (d > r - 1) t = 2.6 + l * 0.5; else if (Math.abs(d - r * 0.55) < 0.55 && r > 3) t -= 0.7; if (d < 1.2) t = 2.4; img.px(cx + x, cy + y, idx(SIL, t)); } };
    T((x0, role, t) => { disc(x0 + 4, 10 + (t % 2) * 2, 4); disc(x0 + 12, 12 - (t % 2) * 2, 3); });
  }));
  // 25. a stoop roof: boards on top (a lit row, then a drip), and under it a fascia plank with a scalloped lower edge (an 8 px arc, rounded, never pointed) on every half tile.
  K.push(mk('rkp_stoop_roof', 'Stoop roof boards over a scallop-edged fascia', 17, OLS, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3.0, 2.0], SIL, dj);
    for (let x = 0; x < W; x++) { const xi = x % 8, depth = 5 + Math.round(8 * Math.sqrt(Math.max(0, 1 - Math.pow((xi - 3.5) / 4.2, 2)) * 0.8)); for (let y = 5; y < Math.min(17, 5 + depth); y++) { const edge = y >= 5 + depth - 2; img.px(x, y, idx(SIL, 3.0 + (y === 5 ? -1.4 : 0) + (xi === 0 ? -1.0 : xi === 7 ? 0.6 : 0) - (edge ? 1.2 : 0) + (hash(x >> 3, y >> 2, 25) - 0.5) * 0.5)); } }
  }));
  // 26. a rubbish heap crest: packed mud on top (flat), under it a bank of lumps whose foot steps in blunt 4 px runs, straw and a rag clump, an end of board standing out of it on a middle tile.
  K.push(mk('rkp_rubbish_crest', 'Packed rubbish crest of mud, straw and rags', 18, E.earth[0], (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const d = 11 + Math.round(2.5 * Math.sin(x * 0.45 + 1) + hash(x >> 3, 1, 26) * 2); for (let y = 0; y < d; y++) { const t = (y === 0 ? 5.2 : y < 3 ? 4.4 : 3.8) + (hash(x >> 1, y >> 1, 27) - 0.5) * 1.4 - (y > d - 3 ? 0.8 : 0); img.px(x, y, idx(MUD, t)); } }
    T((x0, role, t) => { for (let i = 0; i < 5; i++) img.px(x0 + 3 + i, 5 + (i >> 2), idx(RP, 3 - (i % 2))); for (let i = 0; i < 4; i++) img.px(x0 + 10 + i, 9 - (i >> 1), idx(RP, 2.4 + (i % 2))); if (role === 'c' || role === 's') { for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) img.px(x0 + 5 + i, 4 + j, idx(SIL, j === 0 ? 3.6 : j === 2 ? 1.6 : 2.6)); } if (role === 'm') rc(img, x0 + 5, 7, 4, 3, (i, j) => idx(E.hall, 2 + (j === 0 ? 0.8 : 0))); });
  }));
  // 27. an outside landing: the landing deck and a fascia, and under it a trestle at the ends and middle: two legs 4 wide splayed outward by one pixel every five rows, a cross-tie, blunt feet.
  K.push(mk('rkp_outside_landing', 'Stair landing deck on splayed lashed trestle legs', 32, OLS, (img, n, W, T) => {
    slab(img, n, DECK, SIL, dj); boardsH(img, W, 4, 9, 3.0, { bh: 5, seed: 28 });
    const leg = (x, dir, y0) => { for (let y = y0; y < 32; y++) { const sp = Math.floor((y - y0) / 6) * dir; for (let i = 0; i < 4; i++) img.px(x + sp + i, y, idx(SIL, [1.6, 2.6, 3.2, 3.8][i] + (hash(y >> 2, i, 29) < 0.1 ? -0.4 : 0))); } };
    T((x0, role) => { const tr = (cx) => { leg(cx - 4, -1, 9); leg(cx + 1, 1, 9); for (let i = 0; i < 12; i++) { img.px(cx - 4 + i - 2 + 1, 20, idx(SIL, 3.2)); img.px(cx - 4 + i - 2 + 1, 21, idx(SIL, 1.8)); } for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) img.px(cx - 3 + i, 10 + k * 2, idx(RP, i % 2 ? 3 : 1.4)); };
      if (role === 'w' || role === 's') tr(x0 + 6); if (role === 'e') tr(x0 + 10); if (role === 'c') tr(x0 + 8); });
  }));
  // 28. a withy fence top: a woven rod (a cylinder 3 rows) along the top, under it a hurdle of rods 3 high woven over and under stakes 3 wide every 8, the weave drawn rod by rod.
  K.push(mk('rkp_withy_fence', 'Woven withy hurdle with a plaited top rod', 20, E.bark[0], (img, n, W, T) => {
    for (let j = 0; j < 3; j++) for (let x = 0; x < W; x++) img.px(x, j, idx(WITHY, [3.4, 2.6, 1.4][j] + (Math.floor(x / 4) % 2 ? 0.4 : -0.2)));
    for (let x = 0; x < W; x++) img.px(x, 3, idx(WITHY, 1.2));
    for (let x = 0; x < W; x++) if (x % 8 > 0 && x % 8 < 4) for (let y = 4; y < 20; y++) img.px(x, y, idx(WITHY, 1.8 + (x % 8 === 3 ? 0.8 : x % 8 === 1 ? -0.8 : 0)));
    for (let r = 0; r < 4; r++) for (let x = 0; x < W; x++) { const seg = Math.floor(x / 8), over = (seg + r) % 2 === 0, xi = x % 8; if (over || xi >= 4 || xi === 0) { for (let j = 0; j < 3; j++) img.px(x, 4 + r * 4 + j, idx(WITHY, [2.6, 1.8, 0.8][j] + (hash(x >> 3, r, 30) - 0.5) * 0.8)); } }
  }));
  // 29. a rubble cap: flat slabs on top (joints every 16, the top row lit), under them rubble 5 courses of unmatched stones 6 to 10 long with dark mortar and a chip off the odd corner.
  K.push(mk('rkp_rubble_cap', 'Rubble wall with flat capping slabs', 24, E.bark[0], (img, n, W, T) => {
    slab(img, n, [4.8, 4.0, 3.4, 2.4], STN, (x, y) => (x % 16 === 15 && y > 0 ? -1.8 : 0));
    for (let c = 0; c < 4; c++) { const y0 = 4 + c * 5; let x = (c * 5) % 8 - 8; while (x < W) { const w = 6 + Math.floor(hash(c, Math.floor(x / 4) + 9, 31) * 5), b = 2.6 + (hash(c, x + 40, 32) - 0.5) * 1.4; for (let j = 0; j < 4; j++) for (let i = 0; i < w - 1; i++) { const X = x + i; if (X < 0 || X >= W) continue; if ((i + j < 1) || (w - 2 - i + j < 1)) continue; img.px(X, y0 + j, idx(STN, b + (j === 0 ? 0.8 : j === 3 ? -0.9 : 0) + (i === w - 2 ? 0.5 : 0))); } for (let j = 0; j < 5; j++) { const X = x + w - 1; if (X >= 0 && X < W && j < 4) img.px(X, y0 + j, idx(E.earth, 1.0)); } x += w; } }
    for (let c = 0; c < 4; c++) for (let x = 0; x < W; x++) if (!img.a(x, 8 + c * 5)) img.px(x, 8 + c * 5, idx(E.earth, 1.0));
    for (let x = 0; x < W; x++) for (let y = 4; y < 24; y++) if (!img.a(x, y) && y < 24) img.px(x, y, idx(E.earth, 0.6));
  }));
  // 30. two crates stacked: the top crate's lid boards, then its slatted front (slats 3 high, a dark gap), corner posts 3 wide, a nailed diagonal brace in stepped runs; the lower crate offset by half a tile.
  K.push(mk('rkp_crate_stack', 'Two slatted crates with nailed braces', 30, OLS, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6], SIL, dj);
    for (let c = 0; c < 2; c++) { const y0 = 3 + c * 14, off = c * 8;
      for (let y = y0; y < y0 + 13; y++) for (let x = 0; x < W; x++) { const xi = (x + off) % 16, j = y - y0; let t; if (xi < 3 || xi > 12) t = 3.0 + (xi === 0 ? -1.4 : xi === 15 ? 0.6 : 0) - (j === 12 ? 1 : 0); else { const sj = j % 4; t = sj === 3 ? -9 : 2.6 + (sj === 0 ? 0.7 : 0); } if (t < -5) { img.px(x, y, idx(E.deep, 0.5)); continue; } img.px(x, y, idx(SIL, t)); }
      for (let k = 0; k < 10; k++) { const x = 3 + k, y = y0 + 11 - k; for (let xx = x; xx < W; xx += 16) { const X = (xx - off + 16 * 4) % W; img.px((xx + 0 - 0 + 0) % W, y, idx(SIL, 3.6)); } } }
  }));
  return K;
}
