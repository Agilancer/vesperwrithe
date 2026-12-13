import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Pl, Lt, Rg, Bn, Gl, Wx, Mi, bricks, planks, beam, post, strap, arch, spr, bell, sword, spear, halberd, axe, bow, shieldRound, shieldKite, banner, chainV, flame, lamp, cask, helm, brazier, crenels, pool, shade, sink, stroke, armourStand, pennant, rod, relief, rimLight, cutAbove, bricks8, oak, plinth8, mace, rail, footBoard } from './_parallax_kit.mjs';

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
  bricks8(T, 0, 120, W, 192, St, 1.8, { bw: 16, seed: 47 }); for (let y = 120; y < 124; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y === 120 ? 3.4 : 2.4));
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

// 23. a spear forest in two layers: pale ranks of far soldiers with their spears, and in front a long timber pike-rack (posts, a notched clamp rail, a planked foot-trough) holding 24 tall pikes, some with pennons and five banner staves
export function spearForest() { const T = new Tx(224);
  const sp = (x, top, col, b, hc, hb, w = 1, hl = 9) => { for (let y = top + hl; y < 224; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(col, b + (i ? 0.6 : 0)));
    for (let j = 0; j < hl; j++) { const hw = j === 0 ? 0 : j < hl - 2 ? 1 + (w > 1 && j > 1 && j < hl - 3 ? 1 : 0) : 0; for (let i = -hw; i <= hw + (w - 1); i++) T.px(x + i, top + j, at(hc, hb + (i > 0 ? 1 : i < 0 ? -0.6 : 0.3))); } };
  const soldier = (x, yb, R, b) => { const sw = 6; T.rect(x - sw, yb + 9, sw * 2 + 1, 224 - yb, at(R, b - 1)); for (let i = -sw; i <= sw; i++) { T.px(x + i, yb + 9, at(R, b + 0.8)); T.px(x + i, yb + 10, at(R, b + (i > 2 ? 0.6 : -0.4))); } T.rect(x + sw - 2, yb + 16, 2, 224 - yb, at(R, b + 0.2)); helm(T, x, yb, { R, b }); };
  for (let i = 0; i < 16; i++) { const x = i * 32 + 8 + Math.floor(hash(i, 1, 2) * 12); sp(x, 60 + Math.floor(hash(i, 2, 3) * 60), Sk, 3.2, Sk, 3.8, 1, 8); }
  for (let i = 0; i < 16; i++) soldier(i * 32 + 24 + Math.floor(hash(i, 6, 2) * 8), 168 + Math.floor(hash(i, 7, 2) * 8), Sk, 3);
  for (let y = 190; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1 + (y < 193 ? 0.6 : 0)));
  // the rack: a clamp rail over the whole strip (notched, iron-stapled), posts every 64 px, and a planked trough the butts stand in
  rail(T, 0, W, 104, 5, 2.2); for (let x = 4; x < W; x += 8) { T.rect(x, 106, 3, 2, at(Wd, 0.6)); }
  const PIKE = [[16, 34], [32, 52], [48, 28], [80, 46], [96, 30], [112, 56], [144, 38], [160, 26], [176, 50], [208, 34], [224, 58], [240, 30], [272, 44], [288, 52], [304, 26], [336, 36], [352, 56], [368, 32], [400, 48], [416, 28], [432, 54], [464, 40], [480, 30], [496, 52]];
  PIKE.forEach(([x, top], i) => { sp(x, top, Wd, 2.6, Ste, 2.2, 2, 11); if (i % 3 === 1) pennant(T, x + 3, top + 14, 20, 9, i % 2 ? CP : Gd, i % 2 ? 2.2 : 1.6, 1); T.rect(x - 1, 103, 4, 7, at(Ir, 1.8)); T.rect(x + 1, 103, 1, 7, at(Ir, 3)); });
  for (let k = 0; k < 8; k++) { const px = k * 64 - 4; oak(T, px, 96, px + 9, 200, Wd, 2.6, { pw: 9, seed: 90 + k, knots: false }); T.rect(px - 1, 94, 11, 3, at(Wd, 3.4)); T.rect(px - 1, 94, 11, 1, at(Wd, 4.4)); }
  oak(T, 0, 196, W, 214, Wd, 2, { pw: 6, hz: true, seed: 6, knots: false }); T.rect(0, 196, W, 1, at(Wd, 4.2)); strap(T, 0, 200, W, 202, Ir, 2.4); for (let x = 6; x < W; x += 24) T.rect(x, 203, 2, 2, at(Ir, 3.6)); T.rect(0, 213, W, 1, at(Wd, 0.6));
  for (const [x, h, w] of [[44, 60, 24], [160, 44, 20], [212, 70, 26], [356, 52, 22], [462, 76, 28]]) { oak(T, x, 8, x + 3, 198, Wd, 2.6, { pw: 3, knots: false }); T.rect(x - 1, 4, 5, 6, at(Gd, 2.6)); banner(T, x + 3, 14, w, h, CP, 1.8, { fold: true, trim: true, bell: w > 22, bd: -0.8 }); }
  for (let y = 214; y < 224; y++) for (let x = 0; x < W; x++) if (!T.get(x, y) || y > 214) T.px(x, y, at(Dp, 1.6 - (y > 219 ? 0.8 : 0)));
  return T; }

// 24. a siege-engine skyline: trebuchet, belfry tower, ballista, mantlets and a ram under its roof, all standing on a mounded, banded ground
export function siegeSkyline() { const T = new Tx(256), WD = (a) => at(Wd, a);
  for (let x = 0; x < W; x++) { const top = 232 + Math.round(2.2 * Math.sin(x * 6.2832 / 512 * 3) + 1.6 * Math.sin(x * 6.2832 / 512 * 7)); for (let y = top; y < 256; y++) T.px(x, y, at(Ea, y - top < 2 ? 2.4 : y - top < 6 ? 1.6 : y - top < 12 ? 1 : 0.6)); }
  for (let i = 0; i < 16; i++) { const x = Math.floor(hash(i, 3, 3) * 500) + 4, y = 238 + Math.floor(hash(i, 4, 3) * 12); T.rect(x, y, 5, 3, at(Ea, 2)); T.rect(x + 1, y, 3, 1, at(Ea, 3)); }
  const tb = (x0) => { T.rect(x0 + 4, 226, 112, 8, at(Wd, 1.2)); stroke(T, Array.from({ length: 40 }, (_, i) => [x0 + 14 + i * 1.05, 228 - i * 3.2]), 6, Wd, 1.3); stroke(T, Array.from({ length: 40 }, (_, i) => [x0 + 104 - i * 1.2, 228 - i * 3.2]), 6, Wd, 1.3); rod(T, x0 + 30, 186, x0 + 90, 186, Wd, 1.4, 4); T.rect(x0 + 52, 98, 14, 6, at(Ir, 2.2));
    stroke(T, Array.from({ length: 70 }, (_, i) => [x0 + 30 + i * 1.5, 120 - i * 0.78]), 5, Wd, 1.8);
    chainV(T, x0 + 34, 118, 134, Ir, 1.8); T.rect(x0 + 24, 134, 22, 26, at(Wd, 1)); strap(T, x0 + 24, 134, x0 + 46, 137, Ir, 2); strap(T, x0 + 24, 156, x0 + 46, 159, Ir, 2); T.rect(x0 + 24, 134, 22, 1, at(Wd, 2.4));
    for (let j = 0; j < 30; j++) T.px(x0 + 135 + Math.round(Math.sin(j / 30 * 2) * 3), 62 + j, at(Rg, 1.6)); T.ellipse(x0 + 138, 96, 4, 4, (x, y, u, v) => at(St, 1.6 + (u + v < -0.2 ? 1.4 : 0))); };
  for (let x = 0; x < W; x += 12) { const h = 14 + Math.floor(hash(x, 2, 2) * 3) * 2; T.poly([[x, 234], [x + 6, 234], [x + 3, 234 - h]], at(Wd, 0.8 + (x % 24 ? 0.4 : 0))); } T.rect(0, 226, W, 2, at(Wd, 1)); 
  const tent = (x, w, h, c, b) => { T.poly([[x, 234], [x + w, 234], [x + w / 2, 234 - h]], (px) => at(c, b + (px > x + w / 2 ? 0.8 : 0))); T.poly([[x + w / 2 - 4, 234], [x + w / 2 + 4, 234], [x + w / 2, 234 - h * 0.5]], at(Dp, 0.3)); post(T, x + w / 2, 234 - h - 12, 234 - h, 1, Wd, 2); pennant(T, x + w / 2 + 1, 234 - h - 12, 12, 6, CP, 1.6); };
  const cart = (x) => { T.rect(x, 218, 44, 7, at(Wd, 1.4)); T.rect(x, 218, 44, 1, at(Wd, 2.6)); for (const wx of [x + 8, x + 34]) T.ellipse(wx, 230, 7, 7, (px, py, u, v) => (Math.hypot(u, v) < 0.35 ? at(Ir, 2.6) : at(Wd, 1.2 + (u > 0.3 ? 1 : 0)))); rod(T, x + 44, 222, x + 62, 214, Wd, 1.6, 2); cask(T, x + 12, 218, 12, 14, Wd, 1.8); cask(T, x + 26, 218, 12, 14, Wd, 1.4); };
  tent(152, 46, 34, Rg, 1.2); tent(478, 30, 26, Rg, 1.6); cart(300); 
  tb(4);
  const x0 = 204; for (let y = 60; y < 236; y++) for (let x = x0; x < x0 + 64; x++) T.px(x, y, WD(1 + (x > x0 + 56 ? 1 : 0) + ((y - 60) % 44 < 4 ? 1.4 : 0) + (((x - x0) % 16) === 0 ? -0.6 : 0)));
  for (let i = 0; i < 4; i++) { rod(T, x0 + 2, 64 + i * 44, x0 + 60, 100 + i * 44, Wd, 1.2, 2); rod(T, x0 + 60, 64 + i * 44, x0 + 2, 100 + i * 44, Wd, 1.2, 2); }
  T.poly([[x0 - 6, 64], [x0 + 70, 64], [x0 + 32, 30]], (x, y) => at(Lt, 1 + (x > x0 + 32 ? 0.8 : 0))); for (let i = 0; i < 3; i++) T.rect(x0 + 12 + i * 18, 80, 8, 8, at(Dp, 0.2)); T.rect(x0 + 24, 124, 12, 20, at(Dp, 0.2)); T.rect(x0 + 64, 70, 24, 4, at(Wd, 1.6)); chainV(T, x0 + 82, 74, 108, Ir, 2);
  for (const wx of [x0 + 12, x0 + 52]) T.ellipse(wx, 236, 10, 10, (x, y, u, v) => (Math.hypot(u, v) < 0.35 ? at(Ir, 2.8) : at(Wd, 1.6 + (u > 0.3 ? 1 : 0))));
  const bx = 360; T.rect(bx, 214, 52, 6, at(Wd, 1.4)); post(T, bx + 6, 220, 236, 4, Wd, 1.2); post(T, bx + 40, 220, 236, 4, Wd, 1.2); rod(T, bx + 4, 190, bx + 4, 214, Wd, 1.8, 3); rod(T, bx + 34, 186, bx + 34, 214, Wd, 1.8, 3); for (let j = 0; j < 28; j++) T.px(bx + 6 + Math.round(j * 0.6), 190 + j, at(Rg, 1.4)); rod(T, bx + 4, 206, bx + 48, 190, Ste, 0.6, 2); T.poly([[bx + 48, 187], [bx + 56, 191], [bx + 48, 195]], at(Ste, 1.4));
  for (let i = 0; i < 2; i++) { const mx = 424 + i * 28; for (let y = 196; y < 238; y++) for (let x = mx; x < mx + 24; x++) T.px(x, y, at(Wd, 1 + (x === mx || x === mx + 23 ? -0.6 : 0) + ((x - mx) % 6 === 0 ? -0.6 : 0))); strap(T, mx, 206, mx + 24, 209, Ir, 1.6); strap(T, mx, 224, mx + 24, 227, Ir, 1.6); T.poly([[mx - 2, 196], [mx + 26, 196], [mx + 12, 188]], at(Wd, 1.4)); }
  rimLight(T, 1); return T; }

// 25. garrison rooftops: tiled gables, dormers, chimneys, a bell vane, windows lit below the eaves
export function garrisonRoofs() { const T = new Tx(192);
  bricks8(T, 0, 150, W, 192, Hl, 1.6, { bw: 16, seed: 51 }); for (const [y, t] of [[150, 3.4], [151, 2.6], [170, 3], [171, 2.2], [172, 0.8], [182, 2.6], [183, 1.8]]) for (let x = 0; x < W; x++) T.px(x, y, at(Hl, t)); for (let y = 184; y < 192; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Hl, 0.8 + ((x + (y > 187 ? 16 : 0)) % 32 < 1 ? -0.6 : 0)));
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
  for (let x = 6; x < W; x += 24) { T.rect(x - 1, 10, 5, 3, at(Ir, 3)); T.rect(x - 1, 10, 5, 1, at(Ir, 4.2)); T.px(x + 1, 13, at(Ir, 3)); }
  for (const x of [60, 190, 320, 450]) chainV(T, x, 11, 112, Ir, 2.8);
  T.rect(0, 112, W, 3, at(Ir, 2.4)); T.rect(0, 112, W, 1, at(Ir, 4)); for (let x = 8; x < W; x += 16) { T.rect(x, 115, 2, 3, at(Ir, 2.6)); }
  for (let i = 0; i < 16; i++) { const x = 8 + i * 32, y = 118, len = 14 + Math.floor(hash(i, 4, 4) * 5) * 8; if (i % 4 === 3) { banner(T, x - 5, 116, 11, 36 + (i % 8) * 4, i % 8 === 3 ? Gd : CP, i % 8 === 3 ? 0.6 : 1.2, { fold: true, swallow: true, tail: 6 }); continue; } chainV(T, x, y, y + len, Ir, 2.6); if (i % 4 === 0) bell(T, x, y + len, Bz, 3); else if (i % 4 === 1) T.ellipse(x, y + len + 6, 5, 5, (px, py, u, v) => at(Ir, 1.6 + (u + v < -0.3 ? 1.6 : v > 0.5 ? -0.8 : 0)));  else lamp(T, x, y + len + 2, { len: 0 }); }
  for (let k = 0; k < 8; k++) { const xa = k * 64 + 12, xb = xa + 52; for (let x = xa; x <= xb; x++) { const t = (x - (xa + xb) / 2) / 26, yy = 178 + Math.round(12 * (1 - t * t)) - 12; T.px(x, yy, at(Ir, (x >> 1) % 2 ? 3.6 : 2.4)); T.px(x, yy + 1, at(Ir, 1.4)); } }
  rimLight(T, 1); return T; }

// 27. rafters from above: tie beams on knee braces, purlins with wind-braces, pendants (alpha under the roof plane)
export function raftersAbove() { const T = new Tx(160); beam(T, 0, 0, W, 14, Wd, 1.6); beam(T, 0, 34, W, 9, Wd, 1.4);
  for (let k = 0; k < 4; k++) { const x0 = k * 128; beam(T, x0 + 8, 62, x0 + 120, 12, Wd, 1.8); post(T, x0 + 54, 14, 62, 20, Wd, 1.6);
    for (const s of [0, 1]) { const pts = []; for (let t = 0; t <= 1; t += 0.03) pts.push([s ? x0 + 118 - 36 * t : x0 + 10 + 36 * t, 74 + 40 * Math.sin(t * Math.PI / 2)]); stroke(T, pts, 7, Wd, 1.8); }
    post(T, x0 + 2, 14, 138, 12, Wd, 1.8); post(T, x0 + 114, 14, 138, 12, Wd, 1.8); for (const px of [x0 + 2, x0 + 114]) { T.rect(px - 3, 120, 18, 5, at(Wd, 2)); T.rect(px + 1, 138, 10, 12, at(Wd, 1.4)); T.rect(px + 3, 150, 6, 6, at(Wd, 1.2)); }
    rod(T, x0 + 14, 15, x0 + 52, 33, Wd, 1.4, 3); rod(T, x0 + 120, 15, x0 + 82, 33, Wd, 1.4, 3); chainV(T, x0 + 64, 74, 112, Ir, 2); T.ellipse(x0 + 64, 118, 6, 6, (x, y, u, v) => at(Ir, 1.4 + (u + v < -0.3 ? 1.6 : 0))); }
  rimLight(T, 1); return T; }

// 28. bell-cotes, watch turrets and flag staves: a nearer, darker skyline
export function bellTurrets() { const T = new Tx(224); for (let y = 196; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1 + (y < 199 ? 0.8 : 0) + (((x + (((y - 196) / 9) | 0) * 16) % 32) === 0 ? -0.6 : 0)));
  const far = (x, w, top, roof) => { for (let y = top; y < 198; y++) for (let xx = x; xx < x + w; xx++) T.px(xx, y, at(Sk, 3.2 + (xx > x + w - 3 ? 0.6 : 0) + ((y - top) % 14 === 0 ? -0.5 : 0))); T.poly([[x - 2, top], [x + w + 2, top], [x + w / 2, top - roof]], (px) => at(Sk, 3.4 + (px > x + w / 2 ? 0.7 : 0))); };
  for (const [x, w, top, roof] of [[8, 20, 140, 30], [70, 26, 110, 0], [110, 18, 126, 34], [190, 24, 104, 38], [214, 20, 130, 0], [280, 22, 120, 32], [340, 28, 100, 0], [420, 20, 112, 36], [500, 16, 132, 24]]) { far(x, w, top, roof); if (!roof) for (let i = 0; i < w; i += 6) T.rect(x + i, top - 4, 4, 4, at(Sk, 3.4 + (i + 4 >= w ? 0.6 : 0))); }
  for (let y = 190; y < 198; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Sk, 3 + (y < 192 ? 0.6 : 0)));
  const turret = (x, w, top, roof) => { for (let y = top; y < 200; y++) for (let xx = x; xx < x + w; xx++) T.px(xx, y, at(Dp, 1.4 + (xx > x + w - 4 ? 0.8 : 0) + ((y - top) % 12 === 0 ? -0.6 : 0))); for (let i = -2; i < w + 2; i++) T.px(x + i, top, at(Dp, 2.6)); for (let j = 1; j < 4; j++) for (let i = -2; i < w + 2; i += 1) T.px(x + i, top - j + 0, 0); T.poly([[x - 3, top], [x + w + 3, top], [x + w / 2, top - roof]], (px, py) => at(Dp, 1.2 + (px > x + w / 2 ? 0.9 : 0))); T.rect(x + Math.floor(w / 2) - 1, top + 12, 2, 8, at(Dp, 0.2)); };
  turret(30, 36, 120, 44); turret(150, 28, 90, 52); turret(380, 40, 110, 40); turret(458, 26, 134, 34);
  const cote = (x) => { for (let y = 70; y < 200; y++) for (let xx = x; xx < x + 44; xx++) T.px(xx, y, at(Dp, 1.4 + (xx > x + 40 ? 0.8 : 0))); arch(T, x + 22, 118, 12, 134, (px, py) => at(Dp, 0.1), { rise: 14, t: 5, R: Dp, base: 2.8, n: 5 }); bell(T, x + 22, 114, Bz, -1); T.poly([[x - 4, 70], [x + 48, 70], [x + 22, 40]], (px, py) => at(Dp, 1.2 + (px > x + 22 ? 0.9 : 0))); post(T, x + 21, 10, 40, 2, Ir, 1.6); pennant(T, x + 23, 12, 18, 8, CP, 1.2, 1); };
  cote(238); cote(300 + 0);
  for (const x of [100, 330, 440]) { post(T, x, 40, 200, 3, Wd, 1); pennant(T, x + 3, 42, 26, 12, x === 330 ? Gd : CP, x === 330 ? 0.6 : 1.4, 1); }
  rimLight(T, 1); return T; }

// 29. lowered portcullises: four gateways (68 px openings, a passage 114 px high) with the gate in its stone guides: a lintel arch, grooves in both jambs, a grid of round bars
//     and rails lowered to different depths, spiked teeth on every bar, the moonlit courtyard seen through the cells; one gate stands raised, its teeth just showing at the crown
export function portcullisTeeth() { const T = new Tx(160); bricks8(T, 0, 0, W, 160, Dp, 2.6, { bw: 16, seed: 44 });
  const FLOOR = 150, ya = 72, hw = 34, rise = 36, DROP = [112, 0, 142, 92];
  DROP.forEach((drop, k) => { const cx = k * 128 + 64, gx0 = cx - hw + 1;
    const far = (x, y) => (y >= 146 ? at(Sk, 2.2 + ((x >> 3) % 2 ? 0.3 : 0)) : y > 112 ? at(Sk, 1.7) : y > ya ? at(Sk, 1.2) : at(Sk, 0.6));
    arch(T, cx, ya, hw, FLOOR, (x, y) => { if (drop && y < drop) { const gx = (x - gx0), gy = (y - 30) % 14; if (gx >= 0 && gx < 66) { const bx = gx % 9, bar = bx < 3 && gx < 66 - 0, rail = y < drop - 12 && gy < 3;
          if (bar) { const w = y < drop - 8 ? 3 : y < drop - 4 ? 2 : 1; if (bx >= 3 - w) return at(Ir, [1.0, 2.6, 3.8][bx]); } if (rail) return at(Ir, [4.0, 2.8, 1.4][gy]); } }
      if (!drop && y < 44 && Math.abs(x - cx) < 31 && (x - gx0) % 9 < 3 && (x - gx0) >= 0) return at(Ir, [1.0, 2.6, 3.8][(x - gx0) % 9] - (y > 40 ? 0 : 0));   // a raised gate: only its teeth show at the crown
      return far(x, y); }, { rise, t: 8, R: St, base: 2.8, n: 10 });
    for (const sx of [cx - hw - 4, cx + hw + 1]) for (let y = ya; y < FLOOR; y++) { T.px(sx, y, at(Dp, 0.2)); T.px(sx + 1, y, at(Dp, 0.2)); T.px(sx + 2, y, at(Dp, 0.4)); if (drop && y < drop && (y - 30) % 14 < 3) { T.px(sx + (sx < cx ? 2 : 0), y, at(Ir, 2.6)); } }   // the guide grooves
    for (let x = cx - hw - 8; x < cx + hw + 8; x++) { T.px(x, FLOOR - 1, at(St, x > cx ? 4 : 3.2)); }
    bell(T, cx, 24, St, 1.6); T.rect(cx - 2, 33, 5, 1, at(St, 4)); });
  plinth8(T, 0, St, 2.8); for (let y = FLOOR; y < 160; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y === FLOOR ? 3.6 : y < FLOOR + 3 ? 2.8 : 1.4 + ((x % 32) < 2 ? -0.6 : 0)));
  rimLight(T, 1); return T; }

// 30. timber scaffolding in three value planes (dark far, brown mid, warm near): standards, ledgers, boarded lifts with their putlogs, braces and rope lashings, round a treadwheel crane
//     whose wheel (rim with tread rungs, eight spokes, hub on an axle) turns inside a timber frame and winds the rope up the mast, over the jib, down to a block of stone in tongs
export function craneScaffold() { const T = new Tx(224);
  for (let x = 0; x < W; x++) for (let y = 212; y < 224; y++) T.px(x, y, at(Ea, y < 213 ? 2.8 : y < 216 ? 1.8 : 0.8));
  const lash = (x, y) => { T.rect(x - 1, y - 1, 3, 3, at(Rg, 1.4)); T.rect(x - 1, y, 3, 1, at(Rg, 2.4)); };
  const pole = (x, y0, y1, th, b) => { for (let y = y0; y < y1; y++) for (let i = 0; i < th; i++) T.px(x + i, y, at(Wd, b + (i === 0 ? -0.9 : i === th - 1 ? 0.9 : 0.1))); };
  const scaffold = (x0, w, y0, y1, th, b, lifts, ladder) => { pole(x0, y0, y1, th, b); pole(x0 + w, y0, y1, th, b);
    lifts.forEach((y, i) => { beam(T, x0 - 2, y, x0 + w + th + 2, Math.max(2, th - 1), Wd, b + 0.5);                                                // the ledger; a boarded lift with putlog ends under it
      T.rect(x0 - 2, y - 3, w + th + 4, 3, at(Wd, b + 1)); T.rect(x0 - 2, y - 3, w + th + 4, 1, at(Wd, b + 1.8)); for (let x = x0 + 10; x < x0 + w; x += 18) T.rect(x, y - 3, 1, 3, at(Wd, b - 1));
      for (const px of [x0 + th + 4, x0 + w - 8]) T.rect(px, y + th - 1, th + 1, th + 1, at(Wd, b - 0.4)); lash(x0 + Math.floor(th / 2), y + 1); lash(x0 + w + Math.floor(th / 2), y + 1);
      if (th >= 3) { T.rect(x0, y - 16, w + th, 1, at(Wd, b + 0.6)); T.rect(x0 + Math.floor(w / 2), y - 15, 1, 12, at(Wd, b)); }                                // guard rail and a post
      if (i < lifts.length - 1) { const yn = lifts[i + 1]; if (i % 2 === 0) rod(T, x0 + th, y + th, x0 + w, yn - 3, Wd, b - 0.4, Math.max(1, th - 1)); else rod(T, x0 + w, y + th, x0 + th, yn - 3, Wd, b - 0.4, Math.max(1, th - 1)); } });
    if (ladder) { const lx = x0 + Math.floor(w / 2) - 7; pole(lx, lifts[2] - 3, y1, 2, b + 1); pole(lx + 12, lifts[2] - 3, y1, 2, b + 1); for (let y = lifts[2]; y < y1 - 3; y += 6) T.rect(lx + 2, y, 10, 1, at(Wd, b + 1.4)); } };
  for (let k = 0; k < 8; k++) scaffold(k * 64 + 6, 44, 96, 214, 2, 1.1, [100, 140, 180], false);
  for (let k = 0; k < 4; k++) if (k !== 2) scaffold(k * 128 + 10, 56, 40, 214, 4, 2.2, [44, 90, 136, 182], k === 0);
  rimLight(T, 1);
  // the near plane: two heavy standards with a ledger and lashings, and the crane
  for (const x of [150, 492]) { oak(T, x, 60, x + 9, 214, Wd, 2.8, { pw: 9, seed: 5, knots: false }); beam(T, x - 6, 100, x + 15, 5, Wd, 3.4); beam(T, x - 6, 150, x + 15, 5, Wd, 3.4); for (const y of [101, 151]) { lash(x + 2, y); lash(x + 7, y); } }
  const HX = 300, HY = 174, R = 36, LX = 254, MX = 338, MY = 6;
  oak(T, LX, 128, LX + 8, 214, Wd, 2.8, { pw: 8, seed: 7, knots: false }); beam(T, LX - 2, 124, MX + 10, 7, Wd, 3.4); T.rect(LX - 4, 212, MX - LX + 18, 3, at(Wd, 2)); T.rect(LX - 4, 212, MX - LX + 18, 1, at(Wd, 3.4));      // left post, cap beam and sill
  beam(T, LX + 8, HY - 3, MX, 6, Wd, 2.2);                                                                                                                                                       // the bearing beam behind the wheel
  oak(T, MX, MY, MX + 8, 214, Wd, 3, { pw: 8, seed: 8, knots: false });                                                                                                                      // the mast
  rod(T, MX + 4, MY + 4, LX + 4, 128, Wd, 2.4, 3);                                                                                                                                                  // the backstay to the left post
  rod(T, MX + 8, 62, MX + 52, 20, Wd, 3, 3);                                                                                                                                                         // a strut under the jib
  rod(T, MX + 4, 24, MX + 112, 8, Wd, 3, 5);                                                                                                                                                         // the jib
  T.ellipse(MX + 4, MY + 2, 5, 5, (x, y, u, v) => (Math.hypot(u, v) > 0.35 ? at(Ir, 2.6 + (u + v < 0 ? -0.6 : 1.2)) : at(Dp, 0.4))); T.ellipse(MX + 112, 9, 4, 4, (x, y, u, v) => (Math.hypot(u, v) > 0.35 ? at(Ir, 2.6 + (u + v < 0 ? -0.6 : 1.2)) : at(Dp, 0.4)));
  // the wheel: rim of tread rungs, eight spokes, hub and its drum, axle cap
  T.ellipse(HX, HY, R, R, (x, y, u, v) => { const d = Math.hypot(u, v); if (d > 0.86) { const a = Math.atan2(y - HY, x - HX), rung = Math.abs(((a / (Math.PI / 12)) % 1 + 1) % 1 - 0.5) < 0.08; return rung ? at(Wd, 0.8) : at(Wd, d > 0.96 ? 1.2 : 2.6 + (u > 0.3 && v < 0.4 ? 1.2 : 0) - (v > 0.5 ? 0.6 : 0)); } return 0; });
  for (let a = 0; a < 8; a++) { const an = a * Math.PI / 4 + 0.2; rod(T, HX, HY, HX + Math.cos(an) * (R - 6), HY + Math.sin(an) * (R - 6), Wd, 2.6, 3); }
  T.ellipse(HX, HY, 8, 8, (x, y, u, v) => at(Wd, 2.2 + (u > 0.2 && v < 0 ? 1.4 : 0) - (v > 0.5 ? 0.8 : 0))); T.ellipse(HX, HY, 3, 3, (x, y, u, v) => at(Ir, 3 + (u + v < 0 ? 1 : -0.4)));
  for (let j = 0; j < 4; j++) T.rect(HX - 8, HY - 6 + j * 4, 16, 1, at(Rg, 2 - (j % 2) * 0.6));                                                                                            // rope wound on the drum
  // the rope: from the drum up past the mast, over the head sheave, along the jib, over the jib sheave and down to the tongs
  for (let t = 0; t <= 1; t += 0.01) { const x = Math.round(HX + 6 + (MX - 3 - HX - 6) * t), y = Math.round(HY - 6 + (130 - HY + 6) * t); T.px(x, y, at(Rg, 2.8)); T.px(x + 1, y, at(Rg, 1.4)); }
  for (let y = MY + 6; y < 130; y++) { T.px(MX - 3, y, at(Rg, 2.8)); T.px(MX - 2, y, at(Rg, 1.4)); }
  for (let x = MX + 6; x < MX + 112; x++) { const y = Math.round(MY + 5 + (x - MX - 6) * (2 / 106)) - 3; T.px(x, y, at(Rg, 2.8)); }
  for (let y = 14; y < 92; y++) { T.px(MX + 111, y, at(Rg, 3)); T.px(MX + 112, y, at(Rg, 1.8)); }
  T.rect(MX + 106, 90, 14, 3, at(Ir, 3)); T.rect(MX + 106, 90, 14, 1, at(Ir, 4.6)); rod(T, MX + 106, 93, MX + 104, 104, Ir, 2.8, 2); rod(T, MX + 120, 93, MX + 122, 104, Ir, 2.8, 2);                  // hook and tongs
  for (let y = 104; y < 134; y++) for (let x = MX + 100; x < MX + 128; x++) T.px(x, y, at(St, 3.4 + (x > MX + 118 ? 1.2 : x < MX + 103 ? -0.8 : 0) + (y < 107 ? 1.2 : 0) + ((y - 104) % 15 === 14 ? -1.4 : 0) + (y === 119 ? -1 : 0)));                  // the dressed block, 28 x 30
  return T; }
