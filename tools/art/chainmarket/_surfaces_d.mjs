// Chainmarket surfaces, part D: six stairs. Every one is built on the game's 16 px step (a tile): tread nosing at the top of each band, the riser below.
//  cm_stair_guildhall | cm_stair_cart_ramp | cm_stair_loft_rope | cm_stair_arcade_brass | cm_stair_warehouse_ladder | cm_stair_newel_landing
import { P, G, idx, hash, mkI, Z, LS, OAK, BRK, IRN, BRZ, VRD, DPR, WXR, fit, blk, stud, dim } from './_surfaces_kit.mjs';

const stone = (r, n, seed, base, p = 0.16) => { const h = hash(r, n, seed); return h < p ? (base % 2 ? base + 1 : base - 1) : base; };
// a stone band: nosing row lit, tread rows, riser of blocks `bw` wide jointed, a shadow foot row
function stoneBand(im, S, y0, r, bw, off, seed, o = {}) {
  const ws = fit(S, bw, seed + r); let x = off;
  for (let n = 0; n < ws.length; n++) { const w = ws[n]; blk(im, x, y0 + 3, w, 12, stone(r, n, seed, 4 + (r % 2)), { J: 1.2 }); x += w; }
  for (let i = 0; i < S; i++) { P(im, i, y0, idx(LS, 9)); P(im, i, y0 + 1, idx(LS, 8)); P(im, i, y0 + 2, idx(LS, 6)); P(im, i, y0 + 15, idx(LS, 1)); }
}

export const PART_D = [
  // 31. the guildhall stair: limestone, a pale nosing and a tread worn into a bright dip that sits in a different place on every step; the riser in blocks
  { k: 'cm_stair_guildhall', title: 'Limestone stair with a worn dip in each tread', kind: 'stair', paint() {
    const S = 128, im = mkI(S, LS, 4);
    for (let r = 0; r < 8; r++) { stoneBand(im, S, r * 16, r, [40, 32, 28, 28], (r * 17) % 40, 7);
      const cx = Math.floor(hash(r, 1, 12) * S), hw = 12 + Math.floor(hash(r, 2, 12) * 10); for (let i = -hw; i <= hw; i++) { P(im, cx + i, r * 16 + 1, idx(LS, 9)); P(im, cx + i, r * 16 + 2, idx(LS, 8)); P(im, cx + i, r * 16 + 3, idx(LS, Math.abs(i) < hw - 4 ? 6 : 5)); } }
    return im;
  } },
  // 32. the cart-yard ramp-steps: an iron nosing bar 3 high with nuts every 16 over setts 16 x 8, and two wheel grooves worn straight down the stone
  { k: 'cm_stair_cart_ramp', title: 'Ramp steps with an iron nosing and wheel grooves', kind: 'stair', paint() {
    const S = 64, im = mkI(S, LS, 4);
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      for (let k = 0; k < 2; k++) { const ws = fit(S, [16], r); let x = k ? 8 : 0; for (let n = 0; n < ws.length; n++) { blk(im, x, y0 + 3 + k * 6, ws[n], 6 + (k ? 4 : 0) - 0 > 10 ? 7 : 6, stone(r * 2 + k, n, 8, 4 + k), { J: 1 }); x += ws[n]; } }
      for (let i = 0; i < S; i++) { P(im, i, y0 + 15, idx(LS, 1)); for (let j = 0; j < 3; j++) P(im, i, y0 + j, idx(IRN, j === 0 ? 4.8 : j === 1 ? 3.2 : 1.6)); }
      for (let n = 0; n < 4; n++) { P(im, n * 16 + 6, y0 + 1, IRN[5]); P(im, n * 16 + 7, y0 + 1, IRN[5]); }
      for (const gx of [12, 44]) for (let j = 3; j < 15; j++) { P(im, gx, y0 + j, idx(LS, 1)); P(im, gx + 1, y0 + j, idx(LS, 2)); P(im, gx + 2, y0 + j, idx(LS, 2)); P(im, gx + 3, y0 + j, idx(LS, 7)); } }
    return im;
  } },
  // 33. a loft stair: oak treads with a rounded lit nosing, a closed riser of upright boards, posts at 0 and 32 and a hemp rope rail sagging from post to post
  { k: 'cm_stair_loft_rope', title: 'Timber loft stair with posts and a sagging rope rail', kind: 'stair', paint() {
    const S = 64, im = mkI(S, OAK, 2.4);
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      for (let j = 0; j < 16; j++) for (let i = 0; i < S; i++) { let t;
        if (j === 0) t = 5; else if (j === 1) t = 4; else if (j === 2) t = 3; else if (j === 3) t = 0.6; else { const b = Math.floor(i / 8) % 3; t = [2.4, 2.8, 2.1][b] + (i % 8 === 0 ? -1.2 : i % 8 === 7 ? 0.9 : 0) + (hash(Math.floor(i / 8), r, 5) < 0.12 && j > 5 && j < 13 ? -0.6 : 0); if (j === 15) t = 1.2; }
        P(im, i, y0 + j, idx(OAK, t)); }
      for (const px of [0, 32]) for (let j = 0; j < 16; j++) for (let i = 0; i < 4; i++) P(im, px + i, y0 + j, idx(BRK, i === 0 ? 3 : i === 3 ? 4.4 : 3.6));
      for (let i = 4; i < 32; i++) { const sag = Math.round(3 * Math.sin((((i - 4) % 28) / 28) * 3.1416)); const yy = y0 + 4 + sag; P(im, (i + 0) % S, yy, Z.ragB[3]); P(im, i, yy + 1, Z.ragB[2]); P(im, (i + 32) % S, yy, Z.ragB[3]); P(im, (i + 32) % S, yy + 1, Z.ragB[2]); }
      for (const px of [1, 33]) { P(im, px + 1, y0 + 3, idx(Z.ragB, 3)); P(im, px + 2, y0 + 3, idx(Z.ragB, 3)); } }
    return im;
  } },
  // 34. arcade-end steps: pale limestone risers with a lit nosing and, along the riser, a brass handrail on stanchions every 32 (green at the joints)
  { k: 'cm_stair_arcade_brass', title: 'Limestone steps with a brass handrail on stanchions', kind: 'stair', paint() {
    const S = 64, im = mkI(S, LS, 4);
    for (let r = 0; r < 4; r++) { stoneBand(im, S, r * 16, r, [32, 32], (r * 16) % 32, 31);
      const y0 = r * 16;
      for (const sx of [8, 40]) for (let j = 6; j < 15; j++) { P(im, sx, y0 + j, idx(BRZ, 2.4)); P(im, sx + 1, y0 + j, idx(BRZ, 4.6)); }
      for (let i = 0; i < S; i++) { P(im, i, y0 + 5, idx(BRZ, 5.4)); P(im, i, y0 + 6, idx(BRZ, 4)); P(im, i, y0 + 7, idx(BRZ, 1.8)); }
      for (const vx of [18, 54]) for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) P(im, vx + i, y0 + 5 + j, idx(VRD, j === 1 ? 1 + (i % 2) : 1)); }
    return im;
  } },
  // 35. a warehouse ladder-stair: the steep kind, two side rails 6 wide (one at each edge of the tile) and open treads of oak 5 high between, nailed to the rails,
  //     a dark loft behind
  { k: 'cm_stair_warehouse_ladder', title: 'Steep plank ladder-stair with rails and open treads', kind: 'stair', paint() {
    const S = 64, im = mkI(S, DPR, 0.6);
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      for (let j = 0; j < 16; j++) for (let i = 8; i < S - 8; i++) P(im, i, y0 + j, idx(DPR, j > 8 ? 1 : 0.4 + (j > 4 ? 0.4 : 0)));
      for (let j = 0; j < 6; j++) for (let i = 6; i < S - 6; i++) P(im, i, y0 + j, idx(OAK, j === 0 ? 4.4 : j === 1 ? 3.4 : j === 5 ? 1 : 2.6 + (hash(i >> 3, r, 5) < 0.15 ? -0.5 : 0)));
      for (const nx of [9, 52]) { P(im, nx, y0 + 2, IRN[4]); P(im, nx + 1, y0 + 2, IRN[4]); P(im, nx, y0 + 3, IRN[1]); P(im, nx + 1, y0 + 3, IRN[1]); } }
    for (const rx of [0, 58]) for (let j = 0; j < S; j++) for (let i = 0; i < 6; i++) P(im, rx + i, j, idx(OAK, i === 0 ? 1.2 : i === 5 ? 3.6 : i === 4 ? 3.2 : 2.4 + (hash(rx, j >> 3, 3) < 0.12 ? -0.5 : 0)));
    return im;
  } },
  // 36. a stair round a stone newel: limestone treads in 16 px bands meeting a round newel 10 wide every 64 (shaded as a column, a collar ring at each step),
  //     the tread ends eased into it
  { k: 'cm_stair_newel_landing', title: 'Limestone steps about a round stone newel', kind: 'stair', paint() {
    const S = 128, im = mkI(S, LS, 4);
    for (let r = 0; r < 8; r++) { stoneBand(im, S, r * 16, r, [26, 38, 32, 32], (r * 13) % 32, 41);
      for (const nx of [27, 91]) { for (let j = 0; j < 16; j++) for (let i = 0; i < 10; i++) { const cs = [3, 5, 7, 8, 7, 6, 5, 4, 2, 1][i]; let t = cs; if (j < 2) t = Math.min(9, cs + 1); else if (j === 15) t = 1; else if (j > 12) t = cs - 1; P(im, nx + i, r * 16 + j, idx(LS, t)); }
        for (let j = 0; j < 16; j += 0) { break; } } }
    return im;
  } },
];
