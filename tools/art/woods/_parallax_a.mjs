// Gallowswood parallax, part A: the far wood, ridges, colonnades, canopy, valley mist, river reach, hills, Gallows Hill.
import { Tx, Shape, E, W, at, hash, vn, rng, LAD, pals, Sk, Cd, Mi, Dp, Gr, Lf, Bk, Wd, Ea, St, Wt, Gl, Mo, Fl, Gd, Hl, sky, moon, stars, clouds, ridge, floor, fog, layer, clump, trunk, roots, limb, oak, snag, fir, pine, birch, willow, thorn, stump, fallen, boles, reeds, water, reflect, firLine, oakLine, birchLine, hut } from './_parallax_kit.mjs';

// 1: far ridge of conifer teeth under moon haze
export function firRidge() { const H = 208, T = new Tx(H); sky(T, H, { top: 1.4, bot: 6.4, to: 150 }); moon(T, 372, 54, 13); clouds(T, 74, 5, 3); clouds(T, 104, 4, 8);
  let hs; layer(T, H, 0, (S, R) => { hs = ridge(S, 132, 26, 128, 2); firLine(S, R, hs, 5, 9, 12, 26, 0.5); }, { seed: 1 }); fog(T, 118, 152, { k: 2, peak: 142, spread: 24 });
  layer(T, H, 1, (S, R) => { const h2 = ridge(S, 152, 20, 96, 4); firLine(S, R, h2, 7, 12, 22, 40, 0.5); }, { seed: 2 }); fog(T, 136, 178, { k: 2, peak: 168, spread: 26, seed: 4 });
  layer(T, H, 2, (S, R) => { const h3 = ridge(S, 178, 14, 128, 6); firLine(S, R, h3, 12, 20, 34, 56, 0.5); }, { seed: 3 }); fog(T, 170, 196, { k: 1, peak: 192, spread: 16, seed: 6 });
  floor(T, 4, 196, H, 5); return T; }

// 2: a far oakwood in blue-grey with mist between the boles
export function farOakwood() { const H = 224, T = new Tx(H); sky(T, H, { top: 1.8, bot: 6.3, to: 140 }); stars(T, 26, 70, 3);
  layer(T, H, 0, (S, R) => { const hs = ridge(S, 150, 10, 96, 2); oakLine(S, R, hs, 34, 52, 56, 76, { leaf: 8, limbs: 3 }); }, { seed: 1 }); fog(T, 112, 170, { k: 2, peak: 160, spread: 40 });
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 172, 8, 96, 3); oakLine(S, R, hs, 52, 76, 84, 110, { leaf: 10 }); }, { seed: 2 }); fog(T, 130, 196, { k: 2, peak: 186, spread: 44, seed: 5 });
  layer(T, H, 2, (S, R) => { const hs = ridge(S, 198, 6, 128, 5); oakLine(S, R, hs, 100, 140, 124, 156, { leaf: 13, limbs: 4 }); }, { seed: 3 }); fog(T, 150, 214, { k: 2, peak: 208, spread: 40, seed: 7 });
  floor(T, 4, 208, H, 3); return T; }

// 3: a mid trunk colonnade over a mist floor
export function colonnade() { const H = 256, T = new Tx(H); sky(T, H, { top: 2, bot: 5.4, to: 200, seed: 9 }); clouds(T, 40, 3, 5);
  layer(T, H, 1, (S, R) => { boles(S, R, 11, 232, 14, 24, {}); }, { seed: 3 }); fog(T, 120, 256, { k: 2, peak: 232, spread: 110, cell: 64 });
  layer(T, H, 3, (S, R) => { boles(S, R, 8, 240, 20, 34, { limbs: 2 }); }, { seed: 4 }); fog(T, 170, 256, { k: 2, peak: 244, spread: 70, seed: 3, cell: 64 });
  layer(T, H, 5, (S, R) => { boles(S, R, 5, 248, 28, 56, {}); }, { seed: 5 }); fog(T, 216, 256, { k: 1, peak: 250, spread: 34, seed: 8 });
  floor(T, 6, 244, H, 9); return T; }

// 4: the canopy seen from beneath: black leaf mass over everything, moon holes, limbs and hanging twigs
export function canopyBelow() { const H = 192, T = new Tx(H); sky(T, H, { top: 3.6, bot: 6.6, pow: 0.7, seed: 2 }); moon(T, 150, 76, 15, { halo: 34 }); clouds(T, 118, 3, 4);
  layer(T, H, 5, (S, R) => { S.rect(0, 0, W, H, 1);
    for (let i = 0; i < 15; i++) { const x = (i + 0.2 + 0.6 * R()) * (W / 15), y = 24 + R() * 130, rx = 10 + R() * 20, ry = 7 + R() * 14; S.ell(x, y, rx, ry, 0); S.ell(x + rx * 0.5, y + ry * 0.3, rx * 0.55, ry * 0.8, 0); }
    S.ell(150, 76, 40, 26, 0); S.ell(120, 90, 18, 12, 0); for (let x = 0; x < W; x++) { const h = Math.round(176 + (vn(x, 0, 24, 5) - 0.5) * 30 + (vn(x, 3, 8, 6) - 0.5) * 12); for (let y = h; y < H; y++) S.set(x, y, 0); } }, { seed: 1 });
  layer(T, H, 6, (S, R) => { for (let x = 0; x < W; x++) { const h = Math.round(22 + (vn(x, 0, 64, 9) - 0.5) * 44 + (vn(x, 2, 12, 3) - 0.5) * 20); S.rect(x, 0, x + 1, h, 1); }
    for (let i = 0; i < 8; i++) { const x = (i + 0.3 + 0.4 * R()) * (W / 8), dir = i % 2 ? 1 : -1; limb(S, R, x, 6, dir * 0.5, 90 + R() * 60, 15 + R() * 10, { depth: 2, wob: 0.4, sl: 8 }); }
    for (let i = 0; i < 20; i++) { const x = R() * W, y = 30 + R() * 90; S.seg(x, y, x + (R() - 0.5) * 10, y + 18 + R() * 34, 5, 2, 2); }
    for (let i = 0; i < 22; i++) clump(S, R, R() * W, 28 + R() * 120, 10 + R() * 12, 7 + R() * 8, 1); }, { seed: 2, rim: 2 });
  for (let x = 0; x < W; x += 1) { const h = Math.round(186 + (vn(x, 0, 16, 7) - 0.5) * 12); for (let y = h; y < H; y++) T.px(x, y, at(Lf, 0)); } return T; }

// 5: a moonlit mist bank over a river valley
export function valleyMist() { const H = 224, T = new Tx(H); sky(T, H, { top: 1.4, bot: 6.5, to: 130 }); moon(T, 120, 48, 14); stars(T, 22, 50, 6); clouds(T, 82, 5, 2);
  layer(T, H, 0, (S, R) => { const hs = ridge(S, 118, 34, 160, 8); firLine(S, R, hs, 10, 16, 8, 14, 0.5); }, { seed: 1 }); fog(T, 110, 150, { k: 2, peak: 138, spread: 22 });
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 152, 24, 128, 3); oakLine(S, R, hs, 18, 30, 24, 38, { leaf: 7 }); }, { seed: 2 }); fog(T, 130, 186, { k: 3, peak: 170, spread: 26, seed: 4 });
  layer(T, H, 2, (S, R) => { const hs = ridge(S, 184, 14, 96, 5); oakLine(S, R, hs, 24, 42, 46, 74, { leaf: 10 }); }, { seed: 3 }); fog(T, 162, 214, { k: 3, peak: 200, spread: 32, seed: 7, cell: 64 });
  layer(T, H, 4, (S, R) => { const hs = ridge(S, 206, 8, 64, 9); firLine(S, R, hs, 22, 40, 36, 64, 0.5); }, { seed: 4 }); fog(T, 196, 224, { k: 1, peak: 220, spread: 14, seed: 2 }); return T; }

// 6: the river reach: a water band under the moon, reflected far willows, a reed bank
export function riverReach() { const H = 208, T = new Tx(H); sky(T, H, { top: 1.6, bot: 6.3, to: 120 }); moon(T, 300, 46, 13); clouds(T, 70, 4, 6);
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 112, 12, 128, 4); oakLine(S, R, hs, 20, 34, 30, 48, { leaf: 8 }); }, { seed: 1 }); fog(T, 96, 124, { k: 2, peak: 118, spread: 14 });
  layer(T, H, 2, (S, R) => { const hs = ridge(S, 126, 5, 64, 7); for (let x = 30; x < W; x += 110 + Math.floor(R() * 60)) willow(S, R, x, hs[x] + 2, 54 + R() * 22, 6, { seed: x }); }, { seed: 2 }); fog(T, 112, 132, { k: 1, peak: 128, spread: 10, seed: 3 });
  water(T, 128, 184, { moon: 300 }); reflect(T, 128, 184, { sq: 0.8 });
  layer(T, H, 5, (S, R) => { const hs = ridge(S, 184, 6, 64, 5); reeds(S, R, 0, W, 190, 12, 30, { heads: true }); }, { seed: 3 }); layer(T, H, 6, (S, R) => { ridge(S, 198, 6, 48, 11); reeds(S, R, 40, 330, 206, 8, 20); }, { seed: 4 }); return T; }

// 7: rolling hills, a dark tree line, one small lit window far off (a hut with its door hidden behind the trees)
export function hillsCabin() { const H = 224, T = new Tx(H); sky(T, H, { top: 1.6, bot: 6.3, to: 130 }); stars(T, 20, 60, 5); clouds(T, 60, 3, 2); moon(T, 430, 40, 11);
  layer(T, H, 0, (S) => { ridge(S, 120, 40, 192, 1); }, { seed: 1 }); fog(T, 112, 150, { k: 2, peak: 140, spread: 20 });
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 148, 30, 160, 5); oakLine(S, R, hs, 14, 24, 14, 22, { leaf: 5 }); }, { seed: 2 }); fog(T, 138, 176, { k: 2, peak: 170, spread: 22, seed: 5 });
  layer(T, H, 2, (S) => { ridge(S, 172, 10, 128, 12); S.rect(276, 150, 322, 174, 5); S.poly([[268, 152], [299, 134], [330, 152]], 1); S.rect(310, 130, 318, 144, 5); }, { seed: 6 });
  layer(T, H, 3, (S, R) => { const hs = ridge(S, 182, 14, 128, 8); oakLine(S, R, hs, 16, 30, 26, 44, { leaf: 8 }); }, { seed: 3 });
  for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) T.px(288 + i, 156 + j, Fl[2 + (j > 3 ? 0 : 1)]); fog(T, 176, 206, { k: 1, peak: 200, spread: 14, seed: 6 });
  layer(T, H, 5, (S, R) => { const hs = ridge(S, 206, 8, 96, 3); firLine(S, R, hs, 30, 54, 44, 70, 0.5); }, { seed: 4 }); floor(T, 6, 214, H, 4); return T; }

// 8: the Gallows Hill ridge: a bare hill with a hanging tree and a gibbet-post on the crest, a dead wood below
export function gallowsRidge() { const H = 232, T = new Tx(H); sky(T, H, { top: 1.2, bot: 6, to: 150 }); moon(T, 90, 58, 15); clouds(T, 90, 5, 4); stars(T, 16, 60, 7);
  layer(T, H, 1, (S, R) => { ridge(S, 128, 30, 192, 5); }, { seed: 1 }); fog(T, 120, 158, { k: 2, peak: 150, spread: 24 });
  layer(T, H, 3, (S, R) => { const hs = []; for (let x = 0; x < W; x++) { const u = (x - 330) / 150, hill = Math.exp(-u * u) * 70; hs[x] = Math.round(176 - hill + (vn(x, 0, 32, 3) - 0.5) * 6); S.rect(x, hs[x], x + 1, H, 1); }
    // the hanging tree on the crest: one great bough with a noose, a gibbet post beside it
    const cx = 330, cy = hs[cx]; trunk(S, cx, cy + 3, 62, 11, { flare: 0.9, lean: -0.04, bend: 0.2, top: 0.6 }); limb(S, R, cx - 2, cy - 54, 1.2, 56, 8, { depth: 1, wob: 0.3, sl: 6 }); limb(S, R, cx - 2, cy - 52, -1.1, 40, 7, { depth: 1, wob: 0.4, sl: 6 }); limb(S, R, cx, cy - 60, -0.1, 28, 6, { depth: 1, wob: 0.4, sl: 6 });
    S.seg(cx + 40, cy - 56, cx + 40, cy - 30, 2, 2, 2); S.ell(cx + 40, cy - 26, 3.5, 5, 2); S.rect(cx + 37, cy - 56, cx + 43, cy - 54, 2);
    const px = 252; S.rect(px, hs[px] - 66, px + 7, hs[px] + 2, 2); S.rect(px - 2, hs[px] - 66, px + 26, hs[px] - 60, 2); S.seg(px + 4, hs[px] - 40, px + 22, hs[px] - 60, 4, 4, 2);
    for (let x = 20; x < W; x += 36 + Math.floor(R() * 40)) if (Math.abs(x - 330) > 70) snag(S, R, x, hs[x] + 3, 30 + R() * 24, 5, { limbs: 2 }); }, { seed: 2 }); fog(T, 160, 196, { k: 2, peak: 190, spread: 26, seed: 4 });
  layer(T, H, 5, (S, R) => { const hs = ridge(S, 214, 8, 64, 6); for (let x = 10; x < W; x += 60 + Math.floor(R() * 60)) snag(S, R, x, hs[x] + 3, 50 + R() * 40, 8, { limbs: 3 }); }, { seed: 3 }); floor(T, 6, 222, H, 8); return T; }

export const A = [
  { k: 'fir_ridge_haze', title: 'Far ridge of conifer teeth under moon haze', paint: firRidge },
  { k: 'far_oakwood', title: 'Far oakwood in blue-grey with mist between the boles', paint: farOakwood },
  { k: 'trunk_colonnade', title: 'Mid trunk colonnade over a mist floor', paint: colonnade },
  { k: 'canopy_below', title: 'Dense canopy from below, black with moon holes', paint: canopyBelow },
  { k: 'valley_mist', title: 'Moonlit mist bank over a river valley', paint: valleyMist },
  { k: 'river_reach', title: 'River reach with reflected moon and far willows', paint: riverReach },
  { k: 'hills_cabin_window', title: 'Rolling hills, a tree line and a far lit window', paint: hillsCabin },
  { k: 'gallows_ridge', title: 'Gallows Hill ridge with the hanging tree', paint: gallowsRidge },
];
