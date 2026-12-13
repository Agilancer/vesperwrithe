import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Pl, Lt, Rg, Bn, Gl, Wx, Mi, bricks, planks, beam, post, strap, arch, spr, bell, sword, spear, halberd, axe, bow, shieldRound, shieldKite, banner, chainV, flame, lamp, cask, helm, brazier, crenels, pool, shade, sink, stroke, armourStand, pennant, rod, relief, rimLight, cutAbove } from './_parallax_kit.mjs';

const win = (T, x, y, w = 2, h = 3, c = at(Fl, 2.6)) => T.rect(x, y, w, h, c);

// 21. a timber hoarding gallery on brackets above a stone curtain: shingled roof, shuttered openings, murder-holes underneath
export function hoarding() { const T = new Tx(192);
  for (let y = 4; y < 30; y++) for (let x = 0; x < W; x++) { const hy = y - 4, top = 22 - Math.abs(((x + 16) % 64) - 32) * 0 ; T.px(x, y, at(Wd, 1 + (hy % 5 === 4 ? -0.8 : hy % 5 === 0 ? 0.8 : 0) + (((x + (Math.floor(hy / 5) % 2) * 6) % 12) === 0 ? -0.8 : 0) + (x % 64 > 56 ? 0.6 : 0))); }
  beam(T, 0, 2, W, 3, Wd, 3);
  planks(T, 0, 30, W, 90, Wd, 1.8, { pw: 16, seed: 46 }); beam(T, 0, 30, W, 3, Wd, 2.8); beam(T, 0, 86, W, 6, Wd, 2.4);
  for (let k = 0; k < 8; k++) { const x0 = k * 64, open = k % 2 === 0;
    post(T, x0 + 2, 33, 86, 6, Wd, 2.8);
    T.rect(x0 + 16, 42, 32, 28, at(Dp, 0.3)); T.rect(x0 + 16, 42, 32, 2, at(Wd, 0.8)); T.rect(x0 + 16, 68, 32, 2, at(Wd, 3.2));
    if (open) { for (let j = 0; j < 4; j++) { T.rect(x0 + 14, 42 + j * 7, 3, 6, at(Wd, 2.8 - (j % 2) * 0.6)); } for (let i = 0; i < 4; i++) { rod(T, x0 + 22 + i * 7, 46, x0 + 22 + i * 7, 68, Ir, 2.6, 1); } }
    else { planks(T, x0 + 16, 42, x0 + 48, 70, Wd, 3, { pw: 8, seed: 5 + k }); strap(T, x0 + 16, 48, x0 + 48, 51, Ir, 2.6); strap(T, x0 + 16, 62, x0 + 48, 65, Ir, 2.6); T.rect(x0 + 44, 54, 3, 4, at(Ir, 4)); }
    for (let i = 0; i < 3; i++) T.rect(x0 + 12 + i * 12, 87, 8, 6, 0);
    const bx = x0 + 32; for (let j = 0; j < 26; j++) { const w = 5; T.rect(bx - 24 + j * 0.9, 92 + j, w, 1, at(Wd, 2 + (j % 9 === 0 ? 0.6 : 0))); T.rect(bx + 24 - j * 0.9 - w, 92 + j, w, 1, at(Wd, 1.6)); }
    post(T, x0 + 28, 92, 120, 6, Wd, 2); T.rect(x0 + 24, 116, 14, 5, at(Wd, 2.6)); }
  for (let y = 120; y < 192; y++) for (let x = 0; x < W; x++) T.px(x, y, 0);
  bricks(T, 0, 120, W, 192, St, 1.8, { bw: 32, bh: 12, seed: 47 }); for (let y = 120; y < 124; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y === 120 ? 3.4 : 2.4));
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32; for (let y = 136; y < 162; y++) for (let x = -2; x < 2; x++) T.px(cx + x, y, at(Dp, 0.2)); for (let x = -5; x < 5; x++) { T.px(cx + x, 146, at(Dp, 0.2)); } }
  sink(T, 156, 192, 2, false); rimLight(T, 1); return T; }

// 22. a far skyline in two layers: pale distant towers behind, darker near towers with lit window clusters and a rim of light
export function towerSkyline() { const T = new Tx(256);
  const body = (x, w, top, roof, d, o = {}) => { for (let y = top; y < 256; y++) for (let x2 = x; x2 < x + w; x2++) T.px(x2, y, at(Sk, 1.2 + d + (x2 >= x + w - 2 ? 0.7 : 0) + (x2 === x ? -0.5 : 0) + (((y - top) % 16) === 0 && o.courses ? -0.5 : 0)));
    if (roof) T.poly([[x - 2, top], [x + w + 2, top], [x + w / 2, top - roof]], (px) => at(Sk, 1.3 + d + (px > x + w / 2 ? 0.8 : 0))); else for (let i = 0; i < w; i += 6) T.rect(x + i, top - 4, 4, 4, at(Sk, 1.2 + d + (i + 4 >= w ? 0.7 : 0))); };
  const wins = (x, w, top, n, d) => { for (let j = 0; j < n; j++) { const wx = x + Math.floor(w / 2) - 1 + (j % 2 ? 4 : -3) * (w > 22 ? 1 : 0), wy = top + 14 + j * 22, lit_ = hash(wx, top, 8) < 0.55; T.rect(wx, wy, 2, 2, lit_ ? at(Fl, 2.4) : at(Sk, 1.4 + d)); if (lit_) T.rect(wx, wy + 2, 2, 1, at(Fl, 1.4)); } };
  for (let y = 190; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Sk, 3 + (y < 193 ? 0.4 : 0)));
  for (const [x, w, top, roof] of [[4, 24, 130, 34], [50, 20, 112, 0], [96, 28, 140, 30], [150, 22, 106, 0], [196, 26, 124, 36], [250, 20, 118, 0], [300, 28, 134, 32], [352, 24, 104, 40], [404, 22, 128, 0], [452, 28, 118, 34]]) body(x, w, top, roof, 2);
  for (let y = 206; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Sk, 2 + (y < 210 ? 0.6 : 0) + ((x + (((y - 206) / 8) | 0) * 16) % 32 === 0 ? -0.5 : 0)));
  for (let x = 0; x < W; x += 16) T.rect(x, 200, 10, 6, at(Sk, 2.2 + (x % 32 ? 0.3 : 0)));
  const near = [[20, 34, 96, 40, 3], [70, 22, 150, 0, 1], [120, 60, 70, 0, 3], [214, 26, 132, 34, 1], [270, 44, 112, 0, 2], [340, 24, 140, 30, 1], [396, 40, 84, 50, 3], [466, 28, 122, 0, 1]];
  for (const [x, w, top, roof, n] of near) { body(x, w, top, roof, 0.7, { courses: true }); wins(x, w, top, n, 0); }
  T.poly([[120, 70], [140, 70], [130, 46]], at(Sk, 1.4)); T.poly([[160, 70], [180, 70], [170, 46]], at(Sk, 1.7));
  for (let y = 214; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Sk, 1.2 + (y < 218 ? 0.8 : 0) + ((x + (((y - 214) / 8) | 0) * 16) % 32 === 0 ? -0.5 : 0)));
  rimLight(T, 1); return T; }

// 23. a forest of raised spears: three ranks of distinct values (pale far, steel-blue middle, warm near), continuous shafts, heads, helms, pennants
export function spearForest() { const T = new Tx(224);
  const sp = (x, top, col, b, hc, hb, w = 1) => { for (let y = top + 7; y < 224; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(col, b + (i ? 0.6 : 0)));
    for (let j = 0; j < 8; j++) { const hw = j === 0 ? 0 : j < 6 ? 1 : 0; for (let i = -hw; i <= hw; i++) T.px(x + i + (w > 1 ? 0 : 0), top + j, at(hc, hb + (i > 0 || j === 0 ? 1 : i < 0 ? -0.6 : 0.3))); } };
  const heads = (y0, n, step, jit, R, b, seed) => { for (let i = 0; i < n; i++) { const x = i * step + 6 + Math.floor(hash(i, seed, 8) * jit), y = y0 + Math.floor(hash(i, seed + 1, 9) * 10); helm(T, x, y, { R, b }); T.rect(x - 4, y + 9, 9, 224 - y - 9, at(R, b - 1.4)); } };
  for (let i = 0; i < 48; i++) sp(i * 10 + 3 + Math.floor(hash(i, 1, 2) * 4), 70 + Math.floor(hash(i, 2, 3) * 50), Sk, 3, Sk, 3.4);
  heads(176, 32, 16, 5, Sk, 3.6, 4);
  for (let i = 0; i < 32; i++) sp(i * 16 + 5 + Math.floor(hash(i, 4, 5) * 6), 40 + Math.floor(hash(i, 5, 6) * 80), Ir, 2.4, Ste, 1.6, 1);
  heads(190, 24, 21, 8, Ir, 2.8, 6);
  for (let i = 0; i < 18; i++) { const x = i * 28 + 8 + Math.floor(hash(i, 7, 5) * 10), top = 20 + Math.floor(hash(i, 8, 6) * 70); sp(x, top, Wd, 2.2, Ste, 2.2, 2); if (i % 4 === 1) pennant(T, x + 2, top + 10, 20, 9, CP, 2.2 + (i % 2) * 0.5, 1); }
  for (const x of [60, 256, 400]) { post(T, x, 10, 224, 3, Wd, 2.4); T.rect(x - 1, 6, 5, 6, at(Gd, 2.6)); banner(T, x + 3, 16, 22, 56, CP, 1.8, { fold: true, trim: true, bell: true, bd: -0.8 }); }
  for (let i = 0; i < 20; i++) { const x = i * 26 + 10 + Math.floor(hash(i, 9, 2) * 8), y = 204 + Math.floor(hash(i, 3, 4) * 8); helm(T, x, y, { R: Ste, b: 1.6 }); T.rect(x - 4, y + 9, 9, 224 - y - 9, at(Dp, 1.6)); }
  for (let y = 216; y < 224; y++) for (let x = 0; x < W; x++) if (!T.get(x, y)) T.px(x, y, at(Dp, 1.4));
  return T; }

// 24. a siege-engine skyline: trebuchet, belfry tower, ballista, mantlets and a ram under its roof, all standing on a mounded, banded ground
export function siegeSkyline() { const T = new Tx(256), WD = (a) => at(Wd, a);
  for (let x = 0; x < W; x++) { const top = 232 + Math.round(2.2 * Math.sin(x * 6.2832 / 512 * 3) + 1.6 * Math.sin(x * 6.2832 / 512 * 7)); for (let y = top; y < 256; y++) T.px(x, y, at(Ea, y - top < 2 ? 2.4 : y - top < 6 ? 1.6 : y - top < 12 ? 1 : 0.6)); }
  for (let i = 0; i < 16; i++) { const x = Math.floor(hash(i, 3, 3) * 500) + 4, y = 238 + Math.floor(hash(i, 4, 3) * 12); T.rect(x, y, 5, 3, at(Ea, 2)); T.rect(x + 1, y, 3, 1, at(Ea, 3)); }
  const tb = (x0) => { T.rect(x0 + 4, 226, 112, 8, at(Wd, 1.2)); stroke(T, Array.from({ length: 40 }, (_, i) => [x0 + 14 + i * 1.05, 228 - i * 3.2]), 6, Wd, 1.3); stroke(T, Array.from({ length: 40 }, (_, i) => [x0 + 104 - i * 1.2, 228 - i * 3.2]), 6, Wd, 1.3); rod(T, x0 + 30, 186, x0 + 90, 186, Wd, 1.4, 4); T.rect(x0 + 52, 98, 14, 6, at(Ir, 2.2));
    stroke(T, Array.from({ length: 70 }, (_, i) => [x0 + 30 + i * 1.5, 120 - i * 0.78]), 5, Wd, 1.8);
    chainV(T, x0 + 34, 118, 134, Ir, 1.8); T.rect(x0 + 24, 134, 22, 26, at(Wd, 1)); strap(T, x0 + 24, 134, x0 + 46, 137, Ir, 2); strap(T, x0 + 24, 156, x0 + 46, 159, Ir, 2); T.rect(x0 + 24, 134, 22, 1, at(Wd, 2.4));
    for (let j = 0; j < 30; j++) T.px(x0 + 135 + Math.round(Math.sin(j / 30 * 2) * 3), 62 + j, at(Rg, 1.6)); T.ellipse(x0 + 138, 96, 4, 4, (x, y, u, v) => at(St, 1.6 + (u + v < -0.2 ? 1.4 : 0))); };
  tb(6);
  const x0 = 172; for (let y = 60; y < 236; y++) for (let x = x0; x < x0 + 64; x++) T.px(x, y, WD(1 + (x > x0 + 56 ? 1 : 0) + ((y - 60) % 44 < 4 ? 1.4 : 0) + (((x - x0) % 16) === 0 ? -0.6 : 0)));
  for (let i = 0; i < 4; i++) { rod(T, x0 + 2, 64 + i * 44, x0 + 60, 100 + i * 44, Wd, 1.2, 2); rod(T, x0 + 60, 64 + i * 44, x0 + 2, 100 + i * 44, Wd, 1.2, 2); }
  T.poly([[x0 - 6, 64], [x0 + 70, 64], [x0 + 32, 30]], (x, y) => at(Lt, 1 + (x > x0 + 32 ? 0.8 : 0))); for (let i = 0; i < 3; i++) T.rect(x0 + 12 + i * 18, 80, 8, 8, at(Dp, 0.2)); T.rect(x0 + 24, 124, 12, 20, at(Dp, 0.2)); T.rect(x0 + 64, 70, 24, 4, at(Wd, 1.6)); chainV(T, x0 + 82, 74, 108, Ir, 2);
  for (const wx of [x0 + 12, x0 + 52]) T.ellipse(wx, 236, 10, 10, (x, y, u, v) => (Math.hypot(u, v) < 0.35 ? at(Ir, 2.8) : at(Wd, 1.6 + (u > 0.3 ? 1 : 0))));
  const bx = 282; T.rect(bx, 214, 52, 6, at(Wd, 1.4)); post(T, bx + 6, 220, 236, 4, Wd, 1.2); post(T, bx + 40, 220, 236, 4, Wd, 1.2); rod(T, bx + 4, 190, bx + 4, 214, Wd, 1.8, 3); rod(T, bx + 34, 186, bx + 34, 214, Wd, 1.8, 3); for (let j = 0; j < 28; j++) T.px(bx + 6 + Math.round(j * 0.6), 190 + j, at(Rg, 1.4)); rod(T, bx + 4, 206, bx + 48, 190, Ste, 0.6, 2); T.poly([[bx + 48, 187], [bx + 56, 191], [bx + 48, 195]], at(Ste, 1.4));
  for (let i = 0; i < 3; i++) { const mx = 348 + i * 28; for (let y = 196; y < 238; y++) for (let x = mx; x < mx + 24; x++) T.px(x, y, at(Wd, 1 + (x === mx || x === mx + 23 ? -0.6 : 0) + ((x - mx) % 6 === 0 ? -0.6 : 0))); strap(T, mx, 206, mx + 24, 209, Ir, 1.6); strap(T, mx, 224, mx + 24, 227, Ir, 1.6); T.poly([[mx - 2, 196], [mx + 26, 196], [mx + 12, 188]], at(Wd, 1.4)); }
  const rx = 440; T.rect(rx - 4, 190, 62, 20, at(Lt, 1)); T.poly([[rx - 6, 190], [rx + 28, 170], [rx + 60, 190]], (x, y) => at(Lt, 1 + (x > rx + 28 ? 0.8 : 0))); T.rect(rx + 2, 214, 50, 8, at(Wd, 1.6)); T.rect(rx - 6, 216, 12, 7, at(Ir, 2.2)); for (const wx of [rx + 8, rx + 46]) T.ellipse(wx, 232, 6, 6, (x, y, u, v) => (Math.hypot(u, v) < 0.4 ? at(Ir, 2.6) : at(Wd, 1.4 + (u > 0.3 ? 1 : 0))));
  rimLight(T, 1); return T; }

// 25. garrison rooftops: tiled gables, dormers, chimneys, a bell vane, windows lit below the eaves
export function garrisonRoofs() { const T = new Tx(192);
  bricks(T, 0, 150, W, 192, Hl, 0.8, { bw: 32, bh: 10, seed: 51, vary: 1 }); for (let x = 0; x < W; x++) T.px(x, 150, at(Hl, 2.2));
  const roof = (x0, w, ridge, eave, d = 0) => { for (let x = x0; x < x0 + w; x++) { const half = w / 2, t = 1 - Math.abs(x - (x0 + half)) / half, top = Math.round(eave - (eave - ridge) * (t > 0 ? Math.min(1, t * 1.0) : 0)); for (let y = top; y < eave + 6; y++) { const row = Math.floor((y - top) / 4), off = row % 2 ? 4 : 0, k = (x + off) % 8; let tone = 1.2 + d + (x > x0 + half ? 0.7 : 0); if ((y - top) % 4 === 3) tone -= 1; else if (k === 0) tone -= 0.8; else if ((y - top) % 4 === 0) tone += 0.8; T.px(x, y, at(Ea, tone)); } } for (let x = x0 - 3; x < x0 + w + 3; x++) T.px(x, eave + 6, at(Wd, 1.2)); };
  const wall = (x0, w, eave) => { bricks(T, x0 + 4, eave + 6, x0 + w - 4, 152, Hl, 1.2 + (x0 % 3) * 0.3, { bw: 16, bh: 8, seed: 52 + x0 % 7 }); for (let y = eave + 6; y < 152; y++) T.px(x0 + w - 5, y, at(Hl, 2.4)); for (let x = x0 + 12; x < x0 + w - 10; x += 20) { T.rect(x, eave + 14, 6, 10, at(Dp, 0.4)); if (hash(x, eave, 9) < 0.6) T.rect(x + 1, eave + 16, 4, 7, at(Fl, 1.8 + (hash(x, 1, 1) < 0.3 ? 0.8 : 0))); T.rect(x - 1, eave + 24, 8, 2, at(Wd, 1.6)); } };
  const hs = [[8, 84, 66, 112], [96, 76, 88, 122], [180, 112, 50, 106], [296, 66, 94, 126], [370, 84, 70, 114], [466, 38, 100, 124]]; for (const [x0, w, ridge, eave] of hs) { wall(x0, w, eave); roof(x0, w, ridge, eave, 0); }
  for (const [x, y] of [[40, 80], [210, 62], [400, 80]]) { T.rect(x, y, 10, 30, at(Ea, 2)); T.rect(x + 8, y, 2, 30, at(Ea, 2.8)); T.rect(x - 1, y - 2, 12, 3, at(Ea, 2.6)); }
  for (const [x, y] of [[54, 40], [326, 72], [482, 58]]) { post(T, x, y, y + 34, 2, Ir, 2); T.rect(x - 7, y + 4, 16, 2, at(Ir, 2.4)); bell(T, x, y - 8, Gd, -1.4); T.rect(x + 3, y - 2, 6, 4, at(Ir, 2.6)); }
  for (const x of [150, 250, 330]) { T.poly([[x, 112], [x + 24, 112], [x + 12, 92]], at(Ea, 1.4)); T.rect(x + 8, 102, 8, 10, at(Ea, 1.8)); T.rect(x + 10, 104, 4, 6, at(Fl, 1.8)); }
  rimLight(T, 1); return T; }

// 26. a curtain from the top: chains with hooks, weights, a lamp and a bell; tattered banners; the beam they hang from
export function hangingCurtain() { const T = new Tx(224); beam(T, 0, 0, W, 10, Wd, 1.6); for (let x = 6; x < W; x += 24) T.rect(x, 10, 2, 4, at(Ir, 1.8));
  const cx = [14, 44, 70, 100, 130, 158, 190, 214, 250, 282, 310, 342, 370, 398, 430, 454, 482], L = [60, 120, 40, 90, 150, 70, 110, 50, 130, 80, 160, 56, 100, 140, 66, 90, 120];
  cx.forEach((x, i) => { if (i % 4 === 1 || i % 4 === 3) return; chainV(T, x, 11, 11 + L[i], Ir, 2.8); const y = 11 + L[i], k = i % 4; if (k === 0) { for (let j = 0; j < 8; j++) { T.px(x + 1 + Math.round(Math.sin(j / 7 * 3.14) * 3), y + j, at(Ir, 2.6)); } T.px(x - 1, y + 7, at(Ir, 2.6)); T.px(x - 2, y + 6, at(Ir, 2.6)); } else T.ellipse(x, y + 6, 6, 6, (px, py, u, v) => at(Ir, 1.4 + (u + v < -0.3 ? 1.6 : v > 0.5 ? -0.8 : 0)));
    if (i % 8 === 2) { lamp(T, x, y + 6, { len: 0 }); } if (i % 8 === 6) bell(T, x, y + 2, Bz, 3); });
  for (const [x, w, h, R, b] of [[30, 28, 140, CP, 1], [172, 24, 100, CP, 1.3], [270, 30, 170, CP, 0.9], [388, 26, 110, Gd, 0.4], [470, 22, 150, CP, 1.1]]) { banner(T, x, 14, w, h, R, b, { fold: true, rod: true, bell: R === CP, bd: -1.6 }); for (let i = 0; i < w; i++) { const cutA = Math.floor(hash(i + x, 3, 7) * 14); for (let j = 0; j < (i % 7 === 3 ? 22 : cutA * 0.4); j++) T.px(x + i, 14 + h - 1 - j, 0); } }
  for (let x = 0; x < W; x++) if (hash(x >> 1, 2, 5) < 0.3) T.px(x, 10, 0); rimLight(T, 1); return T; }

// 27. rafters from above: tie beams on knee braces, purlins with wind-braces, pendants (alpha under the roof plane)
export function raftersAbove() { const T = new Tx(160); beam(T, 0, 0, W, 14, Wd, 1.6); beam(T, 0, 34, W, 9, Wd, 1.4);
  for (let k = 0; k < 4; k++) { const x0 = k * 128; beam(T, x0 + 8, 62, x0 + 120, 12, Wd, 1.8); post(T, x0 + 54, 14, 62, 20, Wd, 1.6);
    for (const s of [0, 1]) { const pts = []; for (let t = 0; t <= 1; t += 0.03) pts.push([s ? x0 + 118 - 36 * t : x0 + 10 + 36 * t, 74 + 40 * Math.sin(t * Math.PI / 2)]); stroke(T, pts, 7, Wd, 1.8); }
    post(T, x0 + 2, 14, 138, 12, Wd, 1.8); post(T, x0 + 114, 14, 138, 12, Wd, 1.8); for (const px of [x0 + 2, x0 + 114]) { T.rect(px - 3, 120, 18, 5, at(Wd, 2)); T.rect(px + 1, 138, 10, 12, at(Wd, 1.4)); T.rect(px + 3, 150, 6, 6, at(Wd, 1.2)); }
    rod(T, x0 + 14, 15, x0 + 52, 33, Wd, 1.4, 3); rod(T, x0 + 120, 15, x0 + 82, 33, Wd, 1.4, 3); chainV(T, x0 + 64, 74, 112, Ir, 2); T.ellipse(x0 + 64, 118, 6, 6, (x, y, u, v) => at(Ir, 1.4 + (u + v < -0.3 ? 1.6 : 0))); }
  rimLight(T, 1); return T; }

// 28. bell-cotes, watch turrets and flag staves: a nearer, darker skyline
export function bellTurrets() { const T = new Tx(224); for (let y = 196; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1 + (y < 199 ? 0.8 : 0) + (((x + (((y - 196) / 9) | 0) * 16) % 32) === 0 ? -0.6 : 0)));
  const turret = (x, w, top, roof) => { for (let y = top; y < 200; y++) for (let xx = x; xx < x + w; xx++) T.px(xx, y, at(Dp, 1.4 + (xx > x + w - 4 ? 0.8 : 0) + ((y - top) % 12 === 0 ? -0.6 : 0))); for (let i = -2; i < w + 2; i++) T.px(x + i, top, at(Dp, 2.6)); for (let j = 1; j < 4; j++) for (let i = -2; i < w + 2; i += 1) T.px(x + i, top - j + 0, 0); T.poly([[x - 3, top], [x + w + 3, top], [x + w / 2, top - roof]], (px, py) => at(Dp, 1.2 + (px > x + w / 2 ? 0.9 : 0))); T.rect(x + Math.floor(w / 2) - 1, top + 12, 2, 8, at(Dp, 0.2)); };
  turret(30, 36, 120, 44); turret(150, 28, 90, 52); turret(380, 40, 110, 40); turret(458, 26, 134, 34);
  const cote = (x) => { for (let y = 70; y < 200; y++) for (let xx = x; xx < x + 44; xx++) T.px(xx, y, at(Dp, 1.4 + (xx > x + 40 ? 0.8 : 0))); arch(T, x + 22, 118, 12, 134, (px, py) => at(Dp, 0.1), { rise: 14, t: 5, R: Dp, base: 2.8, n: 5 }); bell(T, x + 22, 114, Bz, -1); T.poly([[x - 4, 70], [x + 48, 70], [x + 22, 40]], (px, py) => at(Dp, 1.2 + (px > x + 22 ? 0.9 : 0))); post(T, x + 21, 10, 40, 2, Ir, 1.6); pennant(T, x + 23, 12, 18, 8, CP, 1.2, 1); };
  cote(238); cote(300 + 0);
  for (const x of [100, 330, 440]) { post(T, x, 40, 200, 3, Wd, 1); pennant(T, x + 3, 42, 26, 12, x === 330 ? Gd : CP, x === 330 ? 0.6 : 1.4, 1); }
  rimLight(T, 1); return T; }

// 29. lowered portcullises: a lintel of round arches (dark lunettes behind) with iron grids hanging at different heights, spiked teeth
export function portcullisTeeth() { const T = new Tx(160); bricks(T, 0, 0, W, 36, Dp, 2.6, { bw: 32, bh: 11, seed: 44, vary: 1 });
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32; for (let y = 6; y < 36; y++) for (let x = cx - 22; x < cx + 22; x++) { const dx = x + 0.5 - cx, ey = (y - 36) / 30; if (Math.abs(dx) < 22 * Math.sqrt(Math.max(0, 1 - ey * ey))) T.px(x, y, at(Dp, 0.1 + (y > 22 ? 0.4 : 0))); } for (let y = 4; y < 36; y++) { T.px(cx - 24, y, at(Dp, 3.4)); } }
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32, drop = [120, 0, 82, 138, 0, 102, 54, 0][k]; if (!drop) { for (let j = 0; j < 4; j++) T.rect(cx - 20 + j * 12, 32, 3, 8, at(Ir, 2.2)); continue; }
    for (let y = 26; y < drop; y++) for (let x = cx - 20; x < cx + 20; x++) { const gx = (x - (cx - 20)) % 10, gy = (y - 26) % 14; let c = 0; if (gx < 3) c = at(Ir, gx === 2 ? 3.4 : gx === 0 ? 0.8 : 1.6); else if (gy < 3) c = at(Ir, gy === 0 ? 3.2 : gy === 1 ? 1.8 : 0.8); if (c) T.px(x, y, c); }
    for (let x = cx - 20; x < cx + 20; x += 10) for (let j = 0; j < 12; j++) { const w = j < 3 ? 3 : j < 8 ? 2 : 1; for (let i = 0; i < w; i++) T.px(x + i, drop + j, at(Ir, 1.4 + (i === w - 1 ? 1.8 : -0.4))); }
    for (let x = cx - 21; x < cx + 21; x++) { T.px(x, 34, at(Ir, 3.4)); T.px(x, 35, at(Ir, 1.4)); } chainV(T, cx - 14, 0, 30, Ir, 2.4); chainV(T, cx + 14, 0, 30, Ir, 2.4); }
  rimLight(T, 1); return T; }

// 30. a scaffold gantry and treadwheel crane lifting a stone block: cool distant timber, the pulley and the crane arm warm
export function craneScaffold() { const T = new Tx(224), P = (x, y0, y1, w = 4) => post(T, x, y0, y1, w, Dp, 2.6);
  for (let x = 0; x < W; x++) for (let y = 212; y < 224; y++) T.px(x, y, at(Ea, y < 213 ? 2.6 : y < 216 ? 1.6 : 0.8));
  for (let k = 0; k < 4; k++) { const x0 = k * 128; P(x0 + 4, 40, 214, 5); P(x0 + 58, 40, 214, 5); for (const y of [70, 120, 170]) { beam(T, x0 + 2, y, x0 + 66, 5, Dp, 2.8); T.rect(x0 + 6, y - 7, 1, 7, at(Dp, 2)); } rod(T, x0 + 8, 75, x0 + 58, 120, Dp, 2, 3); rod(T, x0 + 58, 75, x0 + 8, 120, Dp, 2, 3); rod(T, x0 + 8, 125, x0 + 58, 170, Dp, 2, 3);
    for (let j = 0; j < 8; j++) T.rect(x0 + 18, 126 + j * 11, 14, 1, at(Dp, 3)); P(x0 + 18, 120, 214, 2); P(x0 + 32, 120, 214, 2); for (const y of [70, 120, 170]) { T.rect(x0 + 4, y + 2, 5, 2, at(Dp, 3.6)); T.rect(x0 + 58, y + 2, 5, 2, at(Dp, 3.6)); } }
  beam(T, 0, 38, W, 6, Dp, 3);
  const cx = 336; for (let y = 4; y < 214; y++) { T.rect(cx - 2, y, 5, 1, at(Wd, y < 30 ? 2.8 : 2.2)); T.px(cx + 2, y, at(Wd, 3.2)); }
  rod(T, cx - 54, 44, cx, 6, Wd, 2.4, 4); rod(T, cx, 6, cx + 100, 24, Wd, 2.6, 5); rod(T, cx - 10, 40, cx + 60, 15, Wd, 1.8, 2); T.rect(cx + 94, 22, 8, 8, at(Ir, 3.2));
  T.ellipse(cx - 30, 160, 34, 34, (x, y, u, v) => (Math.hypot(u, v) > 0.82 ? at(Wd, 2.2 + (u > 0.3 ? 1 : 0) - (v > 0.5 ? 0.6 : 0)) : Math.hypot(u, v) < 0.12 ? at(Ir, 3) : 0));
  for (let a = 0; a < 8; a++) { const an = a * Math.PI / 4 + 0.2; rod(T, cx - 30, 160, cx - 30 + Math.cos(an) * 30, 160 + Math.sin(an) * 30, Wd, 2, 2); }
  for (let j = 30; j < 100; j++) { T.px(cx + 98, j, at(Rg, 3)); T.px(cx + 99, j, at(Rg, 2)); }
  T.rect(cx + 88, 100, 22, 8, at(Ir, 2.8)); for (let y = 108; y < 142; y++) for (let x = cx + 80; x < cx + 118; x++) T.px(x, y, at(St, 2.4 + (x > cx + 108 ? 1 : 0) + (y < 111 ? 1 : 0) + ((y - 108) % 17 === 16 ? -0.8 : 0) + (hash(x >> 2, y >> 2, 4) < 0.08 ? -0.6 : 0)));
  rimLight(T, 1); return T; }
