// Gallowswood parallax, part D: twelve silhouettes (alpha): black cut-outs with a moon rim, foot at the bottom edge, wrapping left-right.
import { Tx, Shape, W, at, hash, vn, rng, pals, LAD, Gr, Lf, Bk, Cd, clump, trunk, roots, limb, oak, snag, fir, pine, birch, stump, boles, reeds, firLine, oakLine, crow, smoke, ridge } from './_parallax_kit.mjs';
const P6 = pals(6), SIL = [null, { ...P6[1], h: Gr[2], flat: true }, { ...P6[2], h: Gr[2], b: Lf[0], m: Lf[0], flat: true }, null, null, { ...P6[1], h: Gr[2], flat: true }];
const sil = (H, fn, sd = 1) => { const T = new Tx(H), S = new Shape(W, H), R = rng(sd * 131 + 7); fn(S, R, H); S.paint(T, SIL, { rim: 2, seed: sd, flat: true }); return T; };

// 25: one tall tree
export const tallTree = () => sil(256, (S, R, H) => { oak(S, R, 250, H - 2, 236, 42, { limbs: 5, leaf: 15, bole: 0.42, bend: 0.2, reach: 0.85 }); oakLine(S, R, new Array(W).fill(H - 2), 90, 150, 30, 46, { leaf: 7 }); }, 1);
// 26: a pair of twisted oaks leaning together
export const twistedPair = () => sil(240, (S, R, H) => { oak(S, R, 150, H - 2, 200, 36, { limbs: 4, leaf: 12, lean: 0.12, bend: 0.5, bole: 0.4, skew: 0.3, reach: 0.7 }); oak(S, R, 370, H - 2, 180, 32, { limbs: 4, leaf: 11, lean: -0.14, bend: -0.5, bole: 0.4, skew: -0.3, reach: 0.7 }); }, 2);
// 27: a dead snag with a crow on a limb and another taking wing
export const snagCrow = () => sil(224, (S, R, H) => { const [tx, ty] = snag(S, R, 256, H - 2, 200, 26, { limbs: 5, lean: 0.03 }); S.seg(tx + 4, ty + 40, tx + 56, ty + 28, 7, 3, 2); crow(S, tx + 48, ty + 24, 1.6, 0.2); crow(S, tx + 120, ty - 30, 1.5, 1); crow(S, tx - 90, ty + 10, 1.2, 0.6); }, 3);
// 28: a tree line with a gap where the wood opens
export const treelineGap = () => sil(192, (S, R, H) => { const hs = new Array(W).fill(H - 2); for (let x = 0; x < W; x += 18 + Math.floor(R() * 14)) { if (x > 190 && x < 330) continue; if (R() < 0.5) fir(S, R, x, H, 70 + R() * 80, 40 + R() * 20, {}); else oak(S, R, x, H, 100 + R() * 60, 12, { leaf: 15, limbs: 3, bole: 0.4 }); } for (let x = 180; x < 340; x += 40) stump(S, x + R() * 20, H, 22, 20); }, 4);
// 29: two leaning pines
export const leaningPine = () => sil(240, (S, R, H) => { pine(S, R, 150, H - 2, 220, 14, { lean: 0.09 }); pine(S, R, 360, H - 2, 190, 12, { lean: -0.07 }); S.rect(0, H - 8, W, H, 1); }, 5);
// 30: a bramble hedge of arching canes with thorn hooks
export const brambleHedge = () => sil(160, (S, R, H) => { for (let i = 0; i < 90; i++) { let x = R() * W, y = H - 2, a = (R() - 0.5) * 1.2, wd = 5; const L = 32 + R() * 38; for (let s = 0; s < L / 6; s++) { a += 0.18 * (a >= 0 ? 1 : -1) * 0.6 + (R() - 0.5) * 0.5; const nx = x + Math.sin(a) * 6, ny = y - Math.cos(a) * 6; S.seg(x, y, nx, ny, wd, Math.max(2, wd - 0.7), 2); if (R() < 0.3) S.seg(nx, ny, nx + (R() < 0.5 ? -4 : 4), ny + 3, 2, 2, 2); x = nx; y = ny; wd = Math.max(2, wd - 0.5); } if (R() < 0.4) clump(S, R, x, y, 7, 5, 1); } S.rect(0, H - 10, W, H, 1); }, 6);
// 31: a post-and-rail fence, 38 high, posts leaning, one rail down
export const fenceLine = () => sil(160, (S, R, H) => { const g = H - 2; for (let x = 8; x < W; x += 48) { const t = (R() - 0.5) * 5; S.poly([[x - 3, g], [x + t - 3, g - 38], [x + t + 3, g - 38], [x + 3, g]], 2); S.rect(x + t - 3, g - 40, x + t + 4, g - 38, 2); } for (let x = 8; x < W; x += 48) { const broken = x > 200 && x < 260; if (!broken) { S.seg(x, g - 30, x + 48, g - 29, 4, 4, 2); S.seg(x, g - 16, x + 48, g - 15 + (x % 3), 4, 4, 2); } else S.seg(x, g - 16, x + 30, g - 6, 4, 4, 2); }
  for (let i = 0; i < 40; i++) { const x = R() * W; S.seg(x, g + 1, x + (R() - 0.5) * 8, g - 10 - R() * 14, 3, 2, 1); } S.rect(0, g - 2, W, H, 1); }, 7);
// 32: a gallows with a noose and a crow on the beam
export const gallowsSil = () => sil(256, (S, R, H) => { const g = H - 2, x = 220; S.rect(x, g - 200, x + 12, g, 2); S.rect(x - 8, g - 8, x + 20, g, 2); S.rect(x - 6, g - 204, x + 118, g - 192, 2); S.seg(x + 6, g - 150, x + 52, g - 193, 8, 8, 2); S.seg(x + 106, g - 192, x + 106, g - 140, 3, 3, 2); S.ell(x + 106, g - 130, 7, 11, 2); S.seg(x + 106, g - 142, x + 106, g - 124, 3, 3, 2); crow(S, x + 70, g - 211, 1.5, 0.3);
  for (let i = 0; i < 18; i++) { const bx = R() * W; if (Math.abs(bx - x) > 40) S.seg(bx, g + 1, bx + (R() - 0.5) * 6, g - 8 - R() * 12, 3, 2, 1); } S.rect(0, g - 3, W, H, 1); }, 8);
// 33: reeds and bulrushes
export const reedsSil = () => sil(160, (S, R, H) => { reeds(S, R, 0, W, H - 2, 40, 96, { heads: true }); S.rect(0, H - 8, W, H, 1); }, 9);
// 34: a far cabin with a column of smoke (no doorway shown at this distance), trees about it
export const cabinSmoke = () => sil(192, (S, R, H) => { const x = 250, g = H - 2; S.rect(x - 48, g - 46, x + 48, g, 1); S.poly([[x - 60, g - 44], [x, g - 84], [x + 60, g - 44]], 1); S.rect(x + 22, g - 100, x + 34, g - 60, 5); smoke(S, x + 28, g - 104, 80, 0.45, 2);
  for (let xx = 20; xx < W; xx += 40 + Math.floor(R() * 40)) { if (Math.abs(xx - x) < 90) continue; fir(S, R, xx, g, 60 + R() * 50, 30, {}); } S.rect(0, g - 3, W, H, 1); }, 10);
// 35: a row of cairns and a leaning standing stone
export const cairnRow = () => sil(160, (S, R, H) => { const g = H - 2; for (const [x, h] of [[40, 40], [130, 52], [210, 28], [310, 46], [400, 34]]) { let y = g, w = h * 0.9; while (y > g - h) { const th = 9 + R() * 4; S.ell(x + (R() - 0.5) * 3, y - th / 2, w / 2, th / 2 + 1, 5); y -= th - 2; w *= 0.72; } }
  S.poly([[470, g], [474, g - 70], [486, g - 76], [494, g - 66], [500, g]], 5); S.rect(0, g - 3, W, H, 1); }, 11);
// 36: a timber bridge truss: piers in the water, a deck, a lattice of rails and ties
export const bridgeTruss = () => sil(192, (S, R, H) => { const g = H - 2, dy = g - 48, x0 = 80, x1 = 440;
  for (const px of [x0, 260, x1]) { S.rect(px - 7, dy, px + 7, g, 2); S.poly([[px - 10, g], [px - 7, g - 20], [px + 7, g - 20], [px + 10, g]], 2); }
  S.rect(x0 - 20, dy - 5, x1 + 20, dy + 3, 2); S.rect(x0 - 20, dy - 56, x1 + 20, dy - 50, 2);
  for (let x = x0 - 10; x < x1 + 10; x += 36) { S.rect(x, dy - 50, x + 5, dy - 5, 2); S.seg(x, dy - 5, x + 36, dy - 50, 5, 5, 2); }
  S.rect(0, g - 3, W, H, 1); }, 12);

export const D = [
  { k: 'sil_tall_tree', title: 'A single tall oak', paint: tallTree },
  { k: 'sil_twisted_pair', title: 'A pair of twisted oaks', paint: twistedPair },
  { k: 'sil_snag_crow', title: 'A snag with crows', paint: snagCrow },
  { k: 'sil_treeline_gap', title: 'Tree line with a gap and stumps', paint: treelineGap },
  { k: 'sil_leaning_pine', title: 'Two leaning pines', paint: leaningPine },
  { k: 'sil_bramble_hedge', title: 'Bramble hedge of arching canes', paint: brambleHedge },
  { k: 'sil_fence_line', title: 'Post-and-rail fence with a broken rail', paint: fenceLine },
  { k: 'sil_gallows', title: 'A gallows with a noose and a crow', paint: gallowsSil },
  { k: 'sil_reeds', title: 'Reeds and bulrushes', paint: reedsSil },
  { k: 'sil_far_cabin_smoke', title: 'A far cabin with smoke among firs', paint: cabinSmoke },
  { k: 'sil_cairn_row', title: 'A row of cairns and a standing stone', paint: cairnRow },
  { k: 'sil_bridge_truss', title: 'A timber bridge truss on piers', paint: bridgeTruss },
];
