// Gallowswood parallax, part C: Phobos side (burnt pines, the far wall), orchard, mill-pond, birches, bats, crows, reeds and heron.
import { inked, Tx, Shape, W, at, cl, hash, vn, rng, pals, LAD, Sk, Cd, Mi, Dp, Gr, Lf, Bk, Wd, Ea, St, Wt, Gl, Mo, Fl, Hl, sky, moon, stars, clouds, ridge, floor, fog, layer, clump, trunk, roots, limb, oak, snag, fir, pine, birch, willow, thorn, stump, fallen, boles, reeds, water, reflect, firLine, oakLine, birchLine, bat, crow } from './_parallax_kit.mjs';

// a burnt pine: charred bole, a broken head, stubs of limbs
const burnt = (S, R, x, yb, h, w) => { const [tx, ty] = trunk(S, x, yb, h, w, { flare: 0.7, lean: (R() - 0.5) * 0.07, bend: 0.3, top: 0.55 });
  S.poly([[tx - w * 0.3, ty + 4], [tx - w * 0.15, ty - h * 0.12], [tx + w * 0.02, ty - h * 0.05], [tx + w * 0.14, ty - h * 0.15], [tx + w * 0.3, ty + 4]], 2);
  for (let i = 0; i < 4; i++) { const y = ty + (yb - ty) * (0.1 + 0.6 * R()), dir = i % 2 ? 1 : -1; S.seg(tx + dir * 1, y, tx + dir * (7 + R() * 14), y - 5 - R() * 10, w * 0.3, 2, 2); } };

// 17: burnt pines on the Phobos side with the far city's glow on the horizon
export function burntPines() { const H = 232, T = new Tx(H); sky(T, H, { top: 1, bot: 6.4, to: 176, warm: 16 }); clouds(T, 56, 4, 6, { d: 0.5 });
  layer(T, H, 0, (S, R) => { const hs = ridge(S, 168, 10, 160, 4); for (let x = 20; x < W; x += 40 + Math.floor(R() * 40)) { const h = 14 + R() * 24, w = 10 + R() * 8; S.rect(x, hs[x] - h, x + w, hs[x] + 2, 1); if (R() < 0.5) S.poly([[x - 1, hs[x] - h], [x + w / 2, hs[x] - h - 9], [x + w + 1, hs[x] - h]], 1); } }, { seed: 1 }); fog(T, 148, 184, { k: 1, peak: 176, spread: 18 });
  layer(T, H, 2, (S, R) => { const hs = ridge(S, 190, 8, 96, 3); for (let x = 10; x < W; x += 26 + Math.floor(R() * 26)) burnt(S, R, x, hs[x] + 2, 40 + R() * 38, 4 + R() * 2); }, { seed: 2 }); fog(T, 176, 210, { k: 2, peak: 206, spread: 24, seed: 5 });
  layer(T, H, 5, (S, R) => { const hs = ridge(S, 214, 6, 64, 6); for (let x = 20; x < W; x += 70 + Math.floor(R() * 60)) burnt(S, R, x, hs[x] + 2, 110 + R() * 90, 10 + R() * 5); }, { seed: 3 }); floor(T, 6, 224, H, 6); return T; }

// 18: the last strips: Phobos's wall and gate towers, a pale shape across the burnt ground
export function phobosWall() { const H = 240, T = new Tx(H); sky(T, H, { top: 1.4, bot: 6.5, to: 170, warm: 26 }); moon(T, 450, 44, 11); clouds(T, 72, 4, 11);
  const wall = new Shape(W, H); const yb = 196, hw = 66; wall.rect(0, yb - hw, W, yb, 1); for (let x = 0; x < W; x += 14) if ((x >> 3) % 2 === 0 || true) wall.rect(x, yb - hw - 9, x + 8, yb - hw, 1);
  const tower = (cx, tw, th) => { wall.rect(cx - tw / 2, yb - th, cx + tw / 2, yb, 1); for (let x = cx - tw / 2 - 3; x < cx + tw / 2 + 3; x += 12) wall.rect(x, yb - th - 12, x + 7, yb - th, 1); wall.rect(cx - tw / 2 - 3, yb - th - 2, cx + tw / 2 + 3, yb - th + 4, 1); };
  tower(96, 38, 110); tower(224, 38, 110); tower(160, 22, 96); tower(400, 34, 100); tower(40, 26, 92);
  wall.rect(110, yb - 54, 210, yb, 1); wall.rect(110, yb - 66 - 6, 210, yb - 66, 1);
  for (const [x0, x1] of [[96 + 19, 224 - 19]]) { for (let y = yb - 46; y < yb; y++) { const t = Math.min(1, (y - (yb - 46)) / 14), hwid = 18; for (let x = 160 - hwid; x < 160 + hwid; x++) { const e = Math.hypot((x - 160) / hwid, Math.max(0, (yb - 30 - y)) / 16); if (y >= yb - 30 || e < 1) wall.set(x, y, 0); } } }
  wall.paint(T, { s: Cd[2], b: Cd[3], m: Cd[4], h: Cd[5], tex: 'plain' }, { rim: 2 });
  T.map(0, yb - hw - 20, W, yb, (c, x, y) => { const Pc = Cd[3]; if (c !== Pc) return c; const r = Math.floor((y - (yb - hw)) / 11), j = (y - (yb - hw)) % 11; if (j === 0 || (x + (r & 1) * 9) % 18 === 0) return Cd[2]; return c; });
  for (let y = yb - 30; y < yb; y++) for (let x = 142; x < 178; x++) { const e = Math.hypot((x - 160) / 18, Math.max(0, yb - 30 - y) / 16); if (T.get(x, y) === Sk[2] || true) { if (x >= 142 && x < 178 && (y >= yb - 30 || e < 1)) T.px(x, y, y > yb - 18 && (x - 160) % 4 === 0 ? Dp[3] : Dp[1]); } }
  for (const [x, y] of [[90, yb - 90], [102, yb - 90], [218, yb - 90], [230, yb - 90], [160, yb - 76], [396, yb - 82], [406, yb - 82]]) for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) T.px(x + i, y + j, j < 4 ? Fl[2] : Fl[1]);
  fog(T, 160, 214, { k: 2, peak: 206, spread: 34, seed: 2 });
  layer(T, H, 3, (S, R) => { const hs = ridge(S, 206, 6, 96, 2); for (let x = 14; x < W; x += 40 + Math.floor(R() * 40)) burnt(S, R, x, hs[x] + 2, 34 + R() * 34, 4); }, { seed: 4 }); fog(T, 198, 226, { k: 1, peak: 222, spread: 14, seed: 8 });
  layer(T, H, 6, (S, R) => { ridge(S, 230, 6, 64, 3); for (let x = 30; x < W; x += 110 + Math.floor(R() * 60)) burnt(S, R, x, 232, 90 + R() * 40, 9); }, { seed: 5 }); return T; }

// 19: an old orchard gone wild: rows of squat, gnarled fruit trees, a broken fence
export function wildOrchard() { const H = 224, T = new Tx(H); sky(T, H, { top: 1.6, bot: 6.2, to: 120 }); moon(T, 250, 40, 12); clouds(T, 62, 4, 12);
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 130, 24, 160, 6); firLine(S, R, hs, 8, 14, 14, 26, 0.5); }, { seed: 1 }); fog(T, 116, 156, { k: 2, peak: 148, spread: 22 });
  layer(T, H, 2, (S, R) => { const hs = ridge(S, 176, 6, 96, 3); oakLine(S, R, hs, 34, 40, 44, 56, { leaf: 10, bole: 0.34, spread: 1.3, limbs: 4 }); }, { seed: 2 }); fog(T, 156, 192, { k: 2, peak: 186, spread: 26, seed: 6 });
  layer(T, H, 4, (S, R) => { const hs = ridge(S, 210, 4, 96, 4); oakLine(S, R, hs, 78, 96, 84, 108, { leaf: 15, bole: 0.34, spread: 1.4, limbs: 4 }); for (let x = 36; x < W; x += 98) { const f = hs[x]; S.rect(x, f - 28, x + 5, f + 2, 2); S.seg(x, f - 22, x + 98, f - 18 + (x % 2) * 4, 3, 3, 2); S.seg(x, f - 10, x + 98, f - 8, 3, 3, 2); } }, { seed: 3 }); fog(T, 200, 224, { k: 1, peak: 220, spread: 12, seed: 3 }); floor(T, 6, 216, H, 9); return T; }

// 20: a mill-pond: the far mill as a dark shape (wheel in the pond), still water with the moon
export function millPond() { const H = 232, T = new Tx(H); sky(T, H, { top: 1.6, bot: 6.3, to: 124 }); moon(T, 380, 44, 13); clouds(T, 70, 4, 14); stars(T, 14, 40, 8);
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 124, 18, 160, 3); oakLine(S, R, hs, 16, 26, 22, 36, { leaf: 6 }); }, { seed: 1 }); fog(T, 104, 138, { k: 2, peak: 132, spread: 18 });
  layer(T, H, 2, (S, R) => { const hs = ridge(S, 140, 8, 96, 8); oakLine(S, R, hs, 24, 40, 34, 56, { leaf: 8 }); }, { seed: 2 });
  inked(T, () => layer(T, H, 4, (S, R) => { const x = 150, y = 142; S.rect(x, y - 54, x + 62, y + 2, 1); S.poly([[x - 6, y - 52], [x + 31, y - 82], [x + 68, y - 52]], 1); S.rect(x + 50, y - 90, x + 58, y - 60, 5); S.rect(x - 14, y - 22, x, y + 2, 1);
    const cx = x - 20, cy = y - 18, r = 28; for (let a = 0; a < 6.283; a += 0.04) for (let q = 0; q < 4; q++) S.set(Math.round(cx + Math.cos(a) * (r - q)), Math.round(cy + Math.sin(a) * (r - q)), 1); for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 4; S.seg(cx - Math.cos(a) * r, cy - Math.sin(a) * r, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3, 3, 1); } for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6; S.seg(cx + Math.cos(a) * (r - 1), cy + Math.sin(a) * (r - 1), cx + Math.cos(a) * (r + 6), cy + Math.sin(a) * (r + 6), 4, 4, 1); } }, { seed: 7, pal: [null, { s: Bk[1], b: Bk[2], m: Bk[3], h: Bk[4], tex: 'plain' }, null, null, null, { s: St[1], b: St[2], m: St[3], h: St[4], tex: 'plain' }], rim: 2 }));   // the far mill in timber tones a step up from the wood, keylined
  fog(T, 120, 150, { k: 1, peak: 146, spread: 12, seed: 3 }); water(T, 142, 200, { moon: 380 }); reflect(T, 142, 200, { sq: 0.9 });
  layer(T, H, 5, (S, R) => { ridge(S, 204, 6, 48, 6); reeds(S, R, 0, W, 208, 10, 28, { heads: true }); for (let x = 40; x < W; x += 150) willow(S, R, x, 216, 70, 6, { seed: x }); ridge(S, 220, 4, 48, 3); }, { seed: 3 }); return T; }

// 21: a birch grove, ghostly pale, three ranks in mist
export function birchGrove() { const H = 240, T = new Tx(H); sky(T, H, { top: 2.4, bot: 5.6, to: 130, seed: 4 }); clouds(T, 40, 3, 2);
  layer(T, H, 0, (S, R) => { const hs = ridge(S, 180, 6, 96, 2); birchLine(S, R, hs, 10, 18, 70, 110, { leaf: 5, limbs: 3 }); }, { seed: 1 }); fog(T, 110, 190, { k: 2, peak: 176, spread: 60 });
  layer(T, H, 2, (S, R) => { const hs = ridge(S, 208, 5, 96, 3); birchLine(S, R, hs, 26, 44, 130, 180, { leaf: 8, limbs: 5 }); }, { seed: 2 }); fog(T, 140, 226, { k: 2, peak: 216, spread: 60, seed: 4, cell: 64 });
  layer(T, H, 4, (S, R) => { for (let x = 0; x < W; x++) S.rect(x, 230, x + 1, H, 1); boles(S, R, 5, 232, 18, 28, { k: 3 }); }, { seed: 3, rim: 1 });
  layer(T, H, 6, (S, R) => { ridge(S, 232, 6, 48, 5); }, { seed: 4 }); return T; }

// 22: a bat sky: a ridge of firs under a high moon and bats wheeling
export function batSky() { const H = 208, T = new Tx(H); sky(T, H, { top: 1, bot: 5.6, to: 170 }); moon(T, 200, 74, 22, { halo: 44 }); clouds(T, 30, 4, 7); stars(T, 24, 40, 3); clouds(T, 118, 4, 5);
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 168, 22, 128, 3); firLine(S, R, hs, 8, 14, 18, 34, 0.5); }, { seed: 1 }); fog(T, 150, 184, { k: 2, peak: 178, spread: 18 });
  layer(T, H, 3, (S, R) => { const hs = ridge(S, 194, 8, 96, 5); firLine(S, R, hs, 12, 20, 36, 62, 0.5); }, { seed: 2 });
  layer(T, H, 3, (S, R) => { for (let i = 0; i < 18; i++) bat(S, R() * W, 24 + R() * 120, 0.5 + R() * 0.3, i % 2); }, { seed: 6, flat: true });
  layer(T, H, 6, (S, R) => { for (let i = 0; i < 9; i++) bat(S, R() * W, 30 + R() * 110, 1 + R() * 0.5, i % 2); }, { seed: 7 }); floor(T, 6, 204, H, 5); return T; }

// 23: crows rising over a field edge: stooks, a hedge, a leaning dead tree
export function crowField() { const H = 216, T = new Tx(H); sky(T, H, { top: 1.8, bot: 6.2, to: 150, warm: 10 }); clouds(T, 50, 4, 8); moon(T, 440, 46, 11);
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 150, 14, 160, 6); oakLine(S, R, hs, 22, 34, 20, 32, { leaf: 6 }); }, { seed: 1 }); fog(T, 132, 168, { k: 2, peak: 160, spread: 20 });
  layer(T, H, 3, (S, R) => { for (let x = 0; x < W; x++) { const h = Math.round(176 + (vn(x, 0, 24, 5) - 0.5) * 8 + (vn(x, 2, 6, 3) - 0.5) * 6); S.rect(x, h, x + 1, H, 1); } for (let x = 0; x < W; x += 20) clump(S, R, x + R() * 14, 174 + R() * 4, 12 + R() * 8, 8 + R() * 4, 1); }, { seed: 2 }); fog(T, 164, 190, { k: 1, peak: 186, spread: 14, seed: 6 });
  layer(T, H, 5, (S, R) => { ridge(S, 200, 4, 128, 6); for (let x = 30; x < W; x += 56 + Math.floor(R() * 40)) { const w = 22 + R() * 6, h = 34 + R() * 8; S.poly([[x - w / 2, 204], [x - 2, 204 - h], [x + 2, 204 - h], [x + w / 2, 204]], 1); S.rect(x - 4, 204 - h * 0.62, x + 5, 204 - h * 0.62 + 3, 2); S.rect(x - 1, 204 - h - 6, x + 2, 204 - h, 1); }
    snag(S, R, 120, 206, 130, 10, { limbs: 4, lean: 0.06 }); }, { seed: 3 });
  layer(T, H, 6, (S, R) => { for (let i = 0; i < 30; i++) { const x = 160 + R() * 150, y = 28 + R() * 110; crow(S, x, y, 0.8 + R() * 0.5, R() < 0.5 ? 1 : 0.5); } }, { seed: 4, rim: 1 }); floor(T, 6, 208, H, 4); return T; }

// 24: reed beds and a heron standing in the shallows
export function reedHeron() { const H = 216, T = new Tx(H); sky(T, H, { top: 1.8, bot: 6.3, to: 130 }); moon(T, 90, 44, 13); clouds(T, 72, 4, 3);
  layer(T, H, 1, (S, R) => { const hs = ridge(S, 128, 10, 96, 5); oakLine(S, R, hs, 16, 30, 24, 38, { dead: true, limbs: 3 }); }, { seed: 1 }); fog(T, 108, 140, { k: 2, peak: 134, spread: 16 });
  water(T, 132, 188, { moon: 90 }); reflect(T, 132, 188);
  layer(T, H, 3, (S, R) => { ridge(S, 150, 4, 48, 3); reeds(S, R, 0, W, 152, 26, 44, { heads: true }); }, { seed: 2 }); fog(T, 140, 168, { k: 1, peak: 160, spread: 12, seed: 4 });
  inked(T, () => layer(T, H, 4, (S, R) => { const x = 330, y = 176; S.seg(x - 2, y, x - 3, y - 22, 2, 2, 1); S.seg(x + 2, y, x + 4, y - 22, 2, 2, 1); S.ell(x, y - 29, 5, 9, 1); S.poly([[x - 4, y - 30], [x - 16, y - 24], [x - 4, y - 22]], 1); S.seg(x + 1, y - 35, x + 8, y - 46, 3, 3, 1); S.seg(x + 8, y - 46, x + 4, y - 54, 3, 3, 1); S.disc(x + 5, y - 57, 2.4, 1); S.poly([[x + 7, y - 58], [x + 18, y - 56], [x + 7, y - 55]], 1); }, { seed: 3, pal: { s: Cd[2], b: Cd[4], m: Cd[4], h: Cd[5], tex: 'plain' }, rim: 1 }));   // the heron a step lighter, keylined
  layer(T, H, 5, (S, R) => { ridge(S, 190, 5, 48, 4); reeds(S, R, 0, W, 196, 16, 46, { heads: true }); }, { seed: 3, rim: 1 }); layer(T, H, 6, (S, R) => { ridge(S, 206, 5, 48, 6); reeds(S, R, 0, W, 210, 8, 22); }, { seed: 4 }); return T; }

export const C = [
  { k: 'burnt_pines_glow', title: 'Burnt pines with the far city glow', paint: burntPines },
  { k: 'phobos_wall', title: "Phobos's wall and gate towers across the burnt ground", paint: phobosWall },
  { k: 'wild_orchard', title: 'Orchard rows gone wild with a broken fence', paint: wildOrchard },
  { k: 'mill_pond', title: 'Mill-pond with the far mill and its wheel', paint: millPond },
  { k: 'birch_grove', title: 'Ghostly birch grove in three ranks of mist', paint: birchGrove },
  { k: 'bat_sky', title: 'Bats wheeling over a ridge of firs', paint: batSky },
  { k: 'crow_field', title: 'Crows rising over a field edge with stooks', paint: crowField },
  { k: 'reed_heron', title: 'Reed beds and a heron in the shallows', paint: reedHeron },
];
