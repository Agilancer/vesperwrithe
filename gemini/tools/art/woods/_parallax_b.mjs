// Gallowswood parallax, part B: fir dusk, the hollow's slope, willow curtain, thorn, storm, star canopy, alder carr, the clearing.
import { inked, Tx, Shape, W, at, hash, vn, rng, pals, Sk, Cd, Mi, Dp, Gr, Lf, Bk, Wd, Ea, St, Wt, Gl, Mo, Fl, Hl, sky, moon, stars, clouds, ridge, floor, fog, layer, clump, trunk, roots, limb, oak, snag, fir, pine, birch, willow, thorn, stump, fallen, boles, reeds, water, reflect, firLine, oakLine, birchLine, hutPx } from './_parallax_kit.mjs';

// 9: a fir stand at dusk with a red-orange seam low in the sky
export function firDusk() { const H = 232, T = new Tx(H); sky(T, H, { top: 1.2, bot: 6.4, to: 176, warm: 26 }); clouds(T, 66, 4, 9); stars(T, 14, 46, 2);
  layer(T, H, 0, (S, R) => { const hs = ridge(S, 168, 22, 128, 3); firLine(S, R, hs, 6, 10, 16, 30, 0.5); }, { seed: 1 }); fog(T, 150, 186, { k: 1, peak: 182, spread: 14 });
  layer(T, H, 2, (S, R) => { const hs = ridge(S, 190, 12, 96, 6); firLine(S, R, hs, 8, 14, 32, 56, 0.5); }, { seed: 2 }); fog(T, 172, 204, { k: 2, peak: 200, spread: 20, seed: 3 });
  layer(T, H, 4, (S, R) => { const hs = ridge(S, 214, 6, 64, 2); firLine(S, R, hs, 16, 28, 62, 100, 0.46); }, { seed: 3 }); fog(T, 206, 230, { k: 1, peak: 226, spread: 14, seed: 5 }); floor(T, 6, 224, H, 4); return T; }

// 10: the hollow's slope: roots clawing down a bank, fallen trunks lying across it
export function hollowSlope() { const H = 240, T = new Tx(H); sky(T, H, { top: 2.4, bot: 5.4, to: 120 }); clouds(T, 36, 3, 4);
  layer(T, H, 2, (S, R) => { const hs = ridge(S, 120, 26, 128, 4); oakLine(S, R, hs, 40, 60, 60, 90, { leaf: 9 }); }, { seed: 1 }); fog(T, 96, 150, { k: 2, peak: 140, spread: 34 });
  layer(T, H, 3, (S, R) => { for (let x = 0; x < W; x++) { const h = Math.round(150 + Math.sin(x / 512 * 6.283 * 2 + 1) * 22 + (vn(x, 0, 32, 3) - 0.5) * 12); S.rect(x, h, x + 1, H, 1); }
    for (let i = 0; i < 6; i++) { const x = 40 + i * 84 + R() * 30, y = 150 + Math.sin(x / 512 * 6.283 * 2 + 1) * 22; trunk(S, x, y + 6, 250, 20, { flare: 0.9, lean: (R() - 0.5) * 0.06, top: 0.95, bend: 0.2 }); roots(S, R, x, y + 6, 22, 5); } }, { seed: 2 }); fog(T, 150, 200, { k: 2, peak: 196, spread: 36, seed: 6 });
  layer(T, H, 5, (S, R) => { const hs = []; for (let x = 0; x < W; x++) { hs[x] = Math.round(200 + Math.sin(x / 512 * 6.283 * 3) * 10 + (vn(x, 0, 24, 7) - 0.5) * 8); S.rect(x, hs[x], x + 1, H, 1); }
    for (let i = 0; i < 4; i++) { const x = 30 + i * 128 + R() * 40; fallen(S, R, x, x + 90 + R() * 50, hs[Math.round(x) % W] + 4, 26); }
    for (let i = 0; i < 14; i++) { const x = R() * W; roots(S, R, x, hs[Math.floor(x)] + 2, 14 + R() * 12, 2); } }, { seed: 3 }); floor(T, 6, 226, H, 5); return T; }

// 11: a willow curtain: hanging fronds before a still water band and the far bank
export function willowCurtain() { const H = 232, T = new Tx(H); sky(T, H, { top: 1.8, bot: 6, to: 120 }); moon(T, 380, 40, 12); clouds(T, 64, 3, 5);
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 124, 12, 128, 2); oakLine(S, R, hs, 18, 30, 30, 48, { leaf: 8 }); }, { seed: 1 }); fog(T, 104, 134, { k: 2, peak: 128, spread: 14 });
  water(T, 132, 190, { moon: 380 }); reflect(T, 132, 190);
  layer(T, H, 4, (S, R) => { for (let x = 0; x < W; x++) { const top = Math.round(40 + (vn(x, 0, 64, 4) - 0.5) * 50), L = Math.round(80 + vn(x, 5, 16, 8) * 110 + (vn(x, 9, 4, 2) - 0.5) * 30); if (x % 6 < 4) S.rect(x, 0, x + 1, top + L * (0.4 + 0.6 * vn(x, 3, 8, 1)), 1); else S.rect(x, 0, x + 1, top, 1); }
    for (let i = 0; i < 4; i++) { const x = (i + 0.4) * 128; limb(S, R, x, 0, 0.2 * (i % 2 ? 1 : -1), 70, 14, { depth: 1, wob: 0.3, sl: 8 }); } }, { seed: 2, rim: 1 });
  layer(T, H, 6, (S, R) => { ridge(S, 214, 8, 48, 3); reeds(S, R, 0, W, 218, 10, 26); }, { seed: 3 }); return T; }

// 12: a bare winter-black thorn thicket against a pale misty sky
export function thornThicket() { const H = 216, T = new Tx(H); sky(T, H, { top: 3.6, bot: 6.6, to: 170, pow: 0.7, seed: 3 }); clouds(T, 80, 5, 7, { d: 0.6 }); moon(T, 90, 44, 12, { halo: 36 });
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 150, 14, 128, 4); oakLine(S, R, hs, 40, 60, 40, 64, { leaf: 0, dead: true }); }, { seed: 1 }); fog(T, 110, 190, { k: 3, peak: 180, spread: 60 });
  layer(T, H, 3, (S, R) => { ridge(S, 184, 6, 64, 5); for (let x = 40; x < W + 40; x += 70 + Math.floor(R() * 30)) thorn(S, R, x, 188, 90, 60 + R() * 30, 22); }, { seed: 2 }); fog(T, 170, 200, { k: 1, peak: 196, spread: 18, seed: 4 });
  layer(T, H, 6, (S, R) => { ridge(S, 204, 6, 64, 6); for (let x = 20; x < W; x += 120 + Math.floor(R() * 50)) thorn(S, R, x, 206, 120, 40 + R() * 24, 26); }, { seed: 3, rim: 2 }); return T; }

// 13: storm clouds with a thin moon over a tree line
export function stormMoon() { const H = 208, T = new Tx(H); sky(T, H, { top: 0.8, bot: 5.4, to: 160, seed: 6 }); moon(T, 330, 56, 14, { thin: true, halo: 40 });
  for (let k = 0; k < 6; k++) clouds(T, 14 + k * 24, 6, 20 + k * 3, { cell: 96 - k * 8, d: k < 3 ? -0.4 : 0 });
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 152, 20, 128, 2); firLine(S, R, hs, 8, 14, 14, 26, 0.5); }, { seed: 1 }); fog(T, 140, 172, { k: 2, peak: 166, spread: 20 });
  layer(T, H, 3, (S, R) => { const hs = ridge(S, 178, 12, 96, 5); oakLine(S, R, hs, 22, 38, 36, 60, { leaf: 8 }); firLine(S, R, hs, 30, 50, 40, 60, 0.5); }, { seed: 2 }); fog(T, 168, 196, { k: 1, peak: 192, spread: 14, seed: 3 });
  layer(T, H, 5, (S, R) => { const hs = ridge(S, 198, 6, 64, 7); oakLine(S, R, hs, 70, 110, 80, 108, { leaf: 11, lean: 0.1 }); }, { seed: 3 }); return T; }

// 14: star-field through canopy gaps
export function starCanopy() { const H = 192, T = new Tx(H); sky(T, H, { top: 0.6, bot: 4.4, to: H, seed: 8 }); stars(T, 70, 150, 11); moon(T, 400, 90, 9, { halo: 14 });
  layer(T, H, 5, (S, R) => { for (let x = 0; x < W; x++) { const h = Math.round(46 + (vn(x, 0, 96, 3) - 0.5) * 70 + (vn(x, 2, 16, 4) - 0.5) * 26 + (vn(x, 5, 4, 1) - 0.5) * 8); S.rect(x, 0, x + 1, h, 1); }
    for (let i = 0; i < 18; i++) clump(S, R, R() * W, 24 + R() * 54, 12 + R() * 16, 8 + R() * 10, 1);
    for (let i = 0; i < 7; i++) { const x = (i + 0.3 + 0.4 * R()) * (W / 7), dir = i % 2 ? 1 : -1; limb(S, R, x, 10, dir * 0.9, 90 + R() * 70, 12 + R() * 8, { depth: 2, wob: 0.4, sl: 8, leaf: 10 }); } }, { seed: 1, rim: 2 });
  layer(T, H, 6, (S, R) => { for (let x = 0; x < W; x++) S.rect(x, Math.round(176 + (vn(x, 0, 24, 3) - 0.5) * 20), x + 1, H, 1); boles(S, R, 4, 190, 22, 36, {}); for (let x = 0; x < W; x++) S.rect(x, 0, x + 1, Math.round(10 + (vn(x, 0, 48, 2) - 0.5) * 20), 1); }, { seed: 2, rim: 2 }); return T; }

// 15: a fog-drowned alder carr: slim alders standing in water under mist
export function alderCarr() { const H = 232, T = new Tx(H); sky(T, H, { top: 2.6, bot: 6, to: 130, seed: 2 }); clouds(T, 50, 3, 3);
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 150, 8, 96, 3); birchLine(S, R, hs, 20, 34, 64, 96, { leaf: 7 }); }, { seed: 1, pal: pals(1) }); fog(T, 120, 176, { k: 3, peak: 168, spread: 44 });
  water(T, 164, 214, { moon: 140 }); reflect(T, 164, 214);
  layer(T, H, 3, (S, R) => { const base = 172; for (let x = 20; x < W; x += 56 + Math.floor(R() * 40)) { const h = 150 + R() * 60, w = 14 + R() * 8; trunk(S, x, base + 22, h, w, { flare: 1.1, lean: (R() - 0.5) * 0.08, bend: (R() - 0.5) * 0.4, top: 0.7, fh: w * 0.6 }); for (let j = 0; j < 4; j++) limb(S, R, x + (R() - 0.5) * 3, base - 30 - R() * h * 0.6, (R() < 0.5 ? -1 : 1) * (0.7 + R() * 0.5), 26 + R() * 30, 5, { depth: 1, leaf: 8, wob: 0.4, sl: 6 }); } }, { seed: 2 }); fog(T, 170, 232, { k: 2, peak: 214, spread: 40, seed: 4, cell: 64 });
  layer(T, H, 5, (S, R) => { ridge(S, 216, 8, 48, 4); reeds(S, R, 0, W, 220, 10, 28, { heads: true }); for (let x = 60; x < W; x += 140) trunk(S, x, 222, 200, 30 + R() * 10, { flare: 1.2, top: 0.8, bend: 0.2 }); }, { seed: 3 }); return T; }

// 16: a sawn-down clearing: stumps and a felled giant in mist, a woodcutter's hut with its doorway (72 x 42) and a lit window
export function clearing() { const H = 256, T = new Tx(H); sky(T, H, { top: 1.6, bot: 6, to: 150 }); moon(T, 80, 44, 13); clouds(T, 74, 4, 4); stars(T, 16, 50, 4);
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 140, 14, 128, 3); oakLine(S, R, hs, 24, 40, 40, 62, { leaf: 9 }); firLine(S, R, hs, 50, 70, 40, 60, 0.5); }, { seed: 1 }); fog(T, 120, 170, { k: 2, peak: 162, spread: 30 });
  layer(T, H, 3, (S, R) => { const hs = ridge(S, 176, 6, 96, 6); oakLine(S, R, hs, 40, 70, 80, 112, { leaf: 12, limbs: 4 }); }, { seed: 2 }); fog(T, 160, 214, { k: 2, peak: 206, spread: 40, seed: 5, cell: 64 });
  inked(T, () => hutPx(T, 330, 226, 4, { lift: true }));   // the hut a step brighter and keylined, so it stands off the wood behind

  layer(T, H, 5, (S, R) => { const g = ridge(S, 228, 4, 96, 3); for (let x = 20; x < W; x += 90 + Math.floor(R() * 40)) if (Math.abs(x - 330) > 100) stump(S, x, 232, 36 + R() * 16, 26 + R() * 10); fallen(S, R, 400, 500, 233, 28); }, { seed: 3 }); fog(T, 220, 248, { k: 1, peak: 244, spread: 16, seed: 9 }); floor(T, 6, 240, H, 4); return T; }

export const B = [
  { k: 'fir_dusk_seam', title: 'Fir stand at dusk with a red-orange sky seam', paint: firDusk },
  { k: 'hollow_slope', title: "The hollow's slope: roots and fallen trunks", paint: hollowSlope },
  { k: 'willow_curtain', title: 'Willow curtain of fronds before still water', paint: willowCurtain },
  { k: 'thorn_thicket', title: 'Bare winter-black thorn thicket', paint: thornThicket },
  { k: 'storm_moon', title: 'Storm clouds with a thin moon over the tree line', paint: stormMoon },
  { k: 'star_canopy', title: 'Star-field through canopy gaps', paint: starCanopy },
  { k: 'alder_carr', title: 'Fog-drowned alder carr', paint: alderCarr },
  { k: 'stump_clearing', title: "Sawn-down clearing with stumps, a hut and mist", paint: clearing },
];
