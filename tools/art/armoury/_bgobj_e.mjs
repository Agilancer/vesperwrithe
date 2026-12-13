// bgobj batch E: lances and pennons, the battle tapestry, the jib hoist, the storm-lit slit, the iron-bound doors, the bunks.
import { Img, Shape, render, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, cylTone, up, dn, E, Z, HP, bricks, bar, ring, wheel, rivets, rivet, cloth, swallow, pennant, wall, glow, bigBell, done, fin, dim, box, cyl, cylH, ball, flat, roundIn, lancetIn, fillIn, Wd, I, St, Dp, S, CP, G, Lt, Hm, Rg, Ea, WX, FL, Hh, Bn, GL, Sk, OL } from './_bgobj_kit.mjs';

// a pennon streaming to the right from (x, y), len long, h tall at the root, forked at the tail
function pennon(img, x, y, len, h, R, b, o = {}) { for (let i = 0; i < len; i++) { const f = i / len, hh = h * (1 - f * 0.55), wv = Math.round(Math.sin(i / 7 + (o.ph ?? 0)) * 2.4 * f), fork = f > 0.82 && Math.abs(i % 2) === 0 ? 0 : 1;
  for (let j = 0; j < hh; j++) { const yy = y + j + wv - Math.round(hh / 2); if (f > 0.8 && Math.abs(j - hh / 2) < (f - 0.8) * hh * 1.7) continue; const band = o.stripe && Math.floor(j / Math.max(2, hh / 3)) % 2 ? o.stripe : R; img.px(x + i, yy, idx(band, (o.stripe && band === o.stripe ? o.sb : b) + (j < 1 ? 1 : j > hh - 2 ? -1 : 0) + ((i + Math.round(wv)) % 9 < 2 ? -1 : 0) + (i % 9 > 6 ? 1 : 0))); } } }
// lances leaning in a trestle: coronel heads, vamplates, striped pennons
function lanceRack() {
  const W = 320, H = 356, img = new Img(W, H);
  bar(img, 30, 354, 30, 120, 12, Wd, 2, { grain: 1, seed: 3 }); bar(img, 290, 354, 290, 120, 12, Wd, 3, { grain: 1, seed: 4 });
  const L = [[40, -30], [66, -18], [94, -8], [120, 0], [148, 4], [176, 10], [204, 18], [232, 26], [258, 36]];
  L.forEach(([bx, sh], i) => { const tx = bx + sh, ty = 12 + (i * 17) % 40; bar(img, bx, 340, tx, ty, 5, Wd, 3, { grain: 1, seed: i, ext: 0 });
    const a = Math.atan2(340 - ty, tx - bx); const px = (t) => [bx + (tx - bx) * t, 340 + (ty - 340) * t];
    const [vx, vy] = px(0.82); ring(img, vx, vy, 0, 8, S, 1); ring(img, vx, vy, 5, 8, S, 2.4); sphere(img, vx, vy, 3, S, 2);
    bar(img, tx - (tx - bx) * 0.012, ty + 8, tx, ty - 2, 4, S, 2.6, { ext: 0 }); img.poly([[tx - 3, ty + 4], [tx, ty - 12], [tx + 3, ty + 4]], S[3]); bar(img, tx - 4, ty + 4, tx + 4, ty + 4, 2, S, 3, { ext: 0 });
    if (i % 3 !== 1) pennon(img, tx + 3, ty + 20, 50 + (i * 11) % 22, 16, [CP, Z.shroud, G, E.glass][i % 4], 2, { stripe: i % 2 ? G : undefined, sb: 2.4, ph: i }); else pennon(img, tx + 3, ty + 24, 42, 12, CP, 2, { stripe: G, sb: 2.6, ph: i + 2 }); });
  bar(img, 22, 150, 298, 140, 10, Wd, 3, { grain: 1, seed: 9 }); bar(img, 22, 232, 298, 226, 8, Wd, 2, { grain: 1, seed: 12 }); rivets(img, [[28, 146], [292, 140], [28, 228], [292, 224]]);
  bar(img, 24, 150, 24, 160, 3, I, 3, { ext: 0 }); for (let x = 40; x < 290; x += 28) { bar(img, x, 142, x, 150, 3, I, 3, { ext: 0 }); }
  planks(img, 10, 328, 300, 28, Wd, 2, { bh: 7, seed: 2 }); bar(img, 8, 328, 312, 328, 5, Wd, 3, { grain: 1 }); for (let x = 20; x < 300; x += 30) rivets(img, [[x, 336]]);
  return done(img, 1);
}
// a tapestry of a battle: two lines of horse before a hill-castle under a storm sky, a border of bells
function tapestry() {
  const W = 310, H = 330, img = new Img(W, H), sc = new Img(W, H), X0 = 18, X1 = 292, Y0 = 18, Y1 = 300;
  for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) { const v = (y - Y0) / (Y1 - Y0); sc.px(x, y, v < 0.18 ? idx(E.cloud, 2.4 + (x % 40 < 20 ? 0.6 : 0)) : v < 0.3 ? idx(E.cloud, 2.2) : v < 0.46 ? idx(E.sky, 5.2) : idx(E.grass, 2.4 + (v > 0.8 ? 0.8 : 0))); }
  const hills = (b, amp, seed, R, t) => { for (let x = X0; x < X1; x++) { const hy = Math.round(b + Math.sin(x / 38 + seed) * amp + Math.sin(x / 15 + seed * 3) * 2); for (let y = hy; y < Y1; y++) sc.px(x, y, idx(R, t + (y === hy ? 0.8 : 0))); } };
  hills(126, 10, 1, E.grass, 1.8); sc.rect(0, 0, 0, 0, 0);
  const cs = new Shape(W, H); cs.rect(196, 74, 14, 50, 1); cs.rect(234, 82, 14, 42, 1); cs.rect(206, 92, 30, 32, 1); cs.poly([[193, 74], [213, 74], [203, 58]], 2); cs.poly([[231, 82], [251, 82], [241, 66]], 2); render(sc, cs, { 1: box(St, 2.4), 2: box(CP, 2) });
  for (const [x, y] of [[202, 100], [240, 96]]) { sc.rect(x, y, 3, 7, OL); } hills(142, 8, 2, E.grass, 2.4);
  for (let y = 190; y < Y1; y++) for (let x = X0; x < X1; x++) if (sc.a(x, y)) sc.px(x, y, idx(E.earth, 2.6 + (y > 250 ? 0.6 : 0) + (hash(x >> 3, y >> 3, 1) > 0.8 ? 0.5 : 0)));
  const rider = (x, y, dir, R, R2, s = 1) => { const d = dir; const cs2 = new Shape(W, H); cs2.ell(x, y, 14 * s, 6 * s, 1); cs2.ell(x + d * 14 * s, y - 7 * s, 5 * s, 4 * s, 1); cs2.rect(x - 11 * s, y + 4, 3, 13 * s, 1); cs2.rect(x + 8 * s, y + 4, 3, 13 * s, 1); cs2.rect(x - 4 * s, y + 4, 3, 12 * s, 1); cs2.rect(x + 2 * s, y + 4, 3, 12 * s, 1); cs2.rect(x - 3 * s, y - 20 * s, 8 * s, 14 * s, 2); cs2.ell(x + 1 * s, y - 24 * s, 4 * s, 4 * s, 3); cs2.poly([[x - 9 * s, y - 2], [x + 9 * s, y - 2], [x + 8 * s, y + 5 * s], [x - 8 * s, y + 5 * s]], 4);
    render(sc, cs2, { 1: ball(Lt, 2), 2: box(R, 2.6), 3: ball(Hm, 3), 4: box(R2, 2) }); const lx = x + d * 12 * s, tip = x + d * 46 * s; bar(sc, x, y - 12 * s, tip, y - 22 * s, 2, Wd, 4, { ext: 0 }); sc.poly([[tip, y - 24 * s], [tip + d * 6, y - 22 * s], [tip, y - 20 * s]], S[3]); pennon(sc, d > 0 ? tip - 12 : tip, y - 20 * s, 12, 6, R2, 2, { ph: x }); };
  [[60, 186, 1, CP, G, 1], [112, 206, 1, CP, G, 1.1], [86, 232, 1, CP, G, 1.3], [150, 190, 1, CP, G, 0.9], [250, 214, -1, Z.shroud, E.glass, 1.2], [212, 192, -1, Z.shroud, E.glass, 1], [226, 244, -1, Z.shroud, E.glass, 1.35], [180, 236, -1, Z.shroud, E.glass, 1.1]].forEach(([x, y, d, R, R2, s]) => rider(x, y, d, R, R2, s));
  bar(sc, 140, 120, 140, 94, 2, Wd, 3, { ext: 0 }); cloth(sc, 142, 94, 22, 14, G, 2, { shape: swallow, fold: 5 }); bigBell(sc, 150, 97, 8, CP, 3);
  // weave: a faint warp of horizontal threads, then the folds of the hanging cloth
  for (let y = Y0; y < Y1; y += 3) for (let x = X0; x < X1; x++) if (sc.a(x, y)) sc.px(x, y, dn(sc.get(x, y), 1));
  for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) { if (!sc.a(x, y)) continue; const xx = x + Math.round(Math.sin(y / 30) * 1.4), ph = (((xx % 24) + 24) % 24) / 24; let c = sc.get(x, y); if (ph < 0.22) c = dn(c, 1); else if (ph > 0.76) c = up(c, 1); img.px(x, y, c); }
  // the border: oxblood with a run of gold bells, fringed
  for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) { const d = Math.min(x - X0, X1 - 1 - x, y - Y0, Y1 - 1 - y); if (d < 14) { const ph = (((x - X0) % 24) + 24) % 24 / 24; let c = idx(CP, d < 2 || d > 11 ? 1 : 2.4); if (d >= 3 && d <= 10) { const along = (y < Y0 + 14 || y > Y1 - 15) ? x : y; if (((along >> 0) % 14) > 3 && ((along >> 0) % 14) < 10 && d > 4 && d < 10) c = idx(G, 2.6 + (d < 6 ? 0.8 : 0) + (((along % 14) > 7) ? 0.6 : 0)); }
    if (ph < 0.22) c = dn(c, 1); else if (ph > 0.76) c = up(c, 1); img.px(x, y, c); } }
  for (let x = X0; x < X1; x += 3) { const l = 6 + Math.round(hash(x, 1, 9) * 4); for (let j = 0; j < l; j++) img.px(x, Y1 + j, idx(G, j < 2 ? 2.4 : 1.6)); }
  bar(img, 8, 12, 302, 12, 6, Wd, 3, { grain: 1, ext: 1 }); sphere(img, 6, 12, 6, G, 2.6); sphere(img, 304, 12, 6, G, 2.6); for (let x = 28; x < 290; x += 40) bar(img, x, 8, x, 24, 3, Rg, 2, { ext: 0 });
  return done(img, 1);
}
// a jib hoist on its mast: the boom, the pulleys, the hand-winch, a breastplate hung from the hook
function jibHoist() {
  const W = 230, H = 340, img = new Img(W, H);
  bricks(img, 24, 316, 118, 340, St, 2, { bw: 24, bh: 12, seed: 5 }); bar(img, 20, 316, 122, 316, 5, St, 4, { ext: 0 });
  bar(img, 70, 316, 70, 16, 20, Wd, 2, { grain: 1, seed: 6, rings: 37 }); for (const y of [60, 160, 260]) { bar(img, 58, y, 82, y, 5, I, 3, { ext: 0 }); rivets(img, [[62, y - 1], [78, y - 1]]); }
  bar(img, 66, 30, 214, 30, 12, Wd, 3, { grain: 1, seed: 7 }); bar(img, 70, 140, 176, 34, 8, Wd, 2, { grain: 1 }); bar(img, 66, 24, 214, 24, 3, I, 3, { ext: 0 }); rivets(img, [[90, 26], [140, 26], [190, 26]]);
  wheel(img, 206, 40, 11, I, 3, { n: 6, rim: 3, sp: 1, hub: 3 }); bar(img, 206, 26, 206, 52, 3, I, 2, { ext: 0 }); wheel(img, 100, 46, 8, I, 3, { n: 6, rim: 2, sp: 1, hub: 3, ph: 1 });
  const wx = 108, wy = 210; wheel(img, wx, wy, 20, Wd, 2, { n: 6, hub: 6, sp: 3 }); bar(img, wx, wy, wx + 20, wy - 18, 4, I, 3); sphere(img, wx + 20, wy - 18, 4, I, 3); bar(img, 82, wy - 10, 92, wy - 10, 6, Wd, 2, { ext: 0 });
  chainS(img, 100, 50, 92, wy - 22, I, 0); chainV(img, 206, 52, 150); ring(img, 206, 160, 4, 8, I, 3.6); bar(img, 206, 168, 206, 176, 4, I, 3, { ext: 0 });
  // the breastplate on its hook
  const sh = new Shape(W, H); sh.poly([[182, 182], [196, 178], [206, 188], [216, 178], [230, 182], [232, 208], [226, 236], [220, 252], [192, 252], [186, 236], [180, 208]].map(([x, y]) => [x - 0, y]), 1);
  for (let y = 182; y < 255; y++) for (let x = 176; x < 232; x++) { }
  render(img, sh, { 1: { R: S, b: 1.2, mode: 'cyl', tone: (x, y) => (y === 226 || y === 238 ? -1 : 0) } }); for (let y = 190; y < 224; y++) { img.px(206, y, S[0]); } for (let x = 188; x < 226; x++) { if (img.a(x, 252)) img.px(x, 252, S[3]); } bellG(img, 206, 196, G, 3); rivets(img, [[190, 214], [224, 214], [188, 232], [226, 232]], I);
  bar(img, 184, 182, 206, 176, 2, Lt, 2, { ext: 0 }); bar(img, 228, 182, 206, 176, 2, Lt, 2, { ext: 0 });
  return done(img, 1);
}
// a storm-lit arrow-slit tower: splayed embrasure, lightning in the slit, the corbelled parapet above
function slitTower() {
  const W = 176, H = 352, img = new Img(W, H), cx = 88;
  fillIn(img, (x, y) => y > 52 && x > 14 && x < W - 14 || (y > 322 && x > 6 && x < W - 6), (x, y) => { const k = Math.floor(y / 16), off = (k % 2) * 17; return idx(St, 2.4 + (y % 16 === 0 ? 1 : y % 16 === 15 || (x + off) % 34 === 33 ? -1.4 : 0) + (hash(Math.floor((x + off) / 34), k, 5) > 0.85 ? 0.6 : 0) + (x > W - 40 ? 0.4 : 0)); });
  for (let y = 322; y < H; y++) for (let x = 6; x < W - 6; x++) if (y > 330 && (x + y) % 11 < 0) img.px(x, y, St[1]);
  for (let y = 30; y < 54; y++) for (let x = 6; x < W - 6; x++) img.px(x, y, idx(St, 3 + (y === 30 ? 1.2 : y > 50 ? -1.4 : 0) + ((x % 18) < 1 ? -1 : 0))); for (let x = 12; x < W - 10; x += 20) { for (let y = 8; y < 32; y++) for (let i = 0; i < 12; i++) img.px(x + i, y, idx(St, 3 + (y === 8 ? 1.2 : 0) + (i === 11 ? 0.6 : i === 0 ? -1 : 0))); }
  for (let x = 12; x < W - 10; x += 20) for (let y = 38; y < 54; y++) for (let i = 4; i < 16; i++) if ((i + y) % 3 === 0 && false) img.px(x + i, y, St[1]);
  // splay
  const slit = (x, y) => y > 94 && y < 270 && Math.abs(x + 0.5 - cx) < 4; const splay = (x, y) => y > 90 && y < 274 && Math.abs(x + 0.5 - cx) < 6 + (Math.abs(y - 182) < 80 ? 0 : 0);
  for (let y = 88; y < 276; y++) { const hw = 9 + Math.round(Math.abs(y - 182) * 0.0), shade = (y - 88) / 188; for (let x = cx - 10; x <= cx + 10; x++) { const d = Math.abs(x + 0.5 - cx); if (d < 10) img.px(x, y, idx(St, d < 5 ? 0.6 : d < 8 ? 1.2 : 1.6) + 0); } }
  for (let y = 88; y < 276; y++) for (let x = cx - 5; x < cx + 5; x++) { const d = x + 0.5 - cx, vy = (y - 88) / 188; img.px(x, y, idx(GL, 4.4 + (d > 1 ? 0.8 : 0) - (Math.abs(d) > 3 ? 0.8 : 0) + (vy < 0.2 || vy > 0.9 ? -0.6 : 0))); }
  for (let y = 108; y < 258; y++) { img.px(cx - 1, y, GL[5]); } for (const [y0, y1, dx] of [[96, 140, 3], [150, 210, -2], [220, 262, 2]]) for (let y = y0; y < y1; y++) img.px(cx + dx + (y % 7 < 2 ? 0 : 0), y, GL[5]);
  bar(img, cx - 14, 182, cx + 14, 182, 3, I, 2, { ext: 0 }); bar(img, cx - 14, 160, cx + 14, 160, 2, I, 2, { ext: 0 });
  for (let y = 88; y < 276; y++) { img.px(cx - 11, y, St[0]); img.px(cx + 10, y, St[4]); } for (let x = cx - 12; x < cx + 12; x++) { img.px(x, 87, St[4]); img.px(x, 276, St[1]); }
  glow(img, cx, 182, 70, 140, 3); glow(img, cx, 182, 38, 100, 2);
  for (let k = 0; k < 5; k++) { const x0 = 24 + k * 30, y0 = 300 + (k * 13) % 20; bar(img, x0, y0, x0 + 14, y0 + 40, 1, GL, 3, { ext: 0 }); }
  for (const y of [12, 58]) for (let x = 6; x < W - 6; x += 20) { }
  return done(img, 1);
}
// the iron-bound double door of the arms hall, shut: oak leaves, scrolled hinge straps, studs, bell-boss ring pulls
function ironDoor() {
  const W = 270, H = 330, cx = 135, img = new Img(W, H), sy = 150;
  const outer = roundIn(cx, sy, 118), inner = roundIn(cx, sy, 88);
  fillIn(img, (x, y) => outer(x, y) && y < H - 12 || (y >= sy && x > cx - 118 && x < cx + 118 && y < H - 12), (x, y) => { const k = Math.floor(y / 15); return idx(St, 3 + (y % 15 === 0 ? 1 : y % 15 === 14 || (x + (k % 2) * 15) % 30 === 29 ? -1.4 : 0) + (hash(Math.floor((x + (k % 2) * 15) / 30), k, 5) > 0.86 ? 0.6 : 0)); });
  for (let a = Math.PI; a <= Math.PI * 2; a += 0.011) { if (Math.round(a * 57.3) % 11 === 0) for (let r = 88; r < 118; r++) img.px(Math.round(cx + Math.cos(a) * r), Math.round(sy + Math.sin(a) * r), idx(St, 1.4)); img.px(Math.round(cx + Math.cos(a) * 88.5), Math.round(sy + Math.sin(a) * 88.5), St[0]); img.px(Math.round(cx + Math.cos(a) * 116.5), Math.round(sy + Math.sin(a) * 116.5), St[4]); }
  fillIn(img, (x, y) => inner(x, y) && y < H - 12, (x, y) => { const lane = (x - (cx - 88)) % 22, u = x < cx ? 0 : 1; let t = 2 + (lane === 0 ? 0.8 : lane === 21 ? -1.4 : 0) + (hash(Math.floor((x - cx + 88) / 22), Math.floor(y / 17), 3) > 0.88 ? -0.6 : 0) + (hash(Math.floor((x - cx + 88) / 22), 0, 7) > 0.6 ? 0.5 : 0); if (Math.abs(x + 0.5 - cx) < 1.5) t = 0.2; return idx(Wd, t); });
  for (const y of [96, 168, 250]) for (const s of [-1, 1]) { const xa = cx + s * 2, xb = cx + s * 86; bar(img, xa, y, xb, y, 11, I, 2.6, { ext: 0 }); const ex = xb - s * 6; for (const j of [-1, 1]) bar(img, xb - s * 2, y, ex - s * 4, y + j * 14, 4, I, 3, { ext: 0 }); rivets(img, Array.from({ length: 6 }, (_, k) => [cx + s * (10 + k * 14), y - 1])); }
  for (let y = 104; y < H - 24; y += 22) for (const s of [-1, 1]) for (const x of [cx + s * 22, cx + s * 54]) if (Math.abs(y - 168) > 10 && Math.abs(y - 250) > 10 && Math.abs(y - 96) > 10 && inner(x, y)) rivets(img, [[x, y]]);
  for (const s of [-1, 1]) { const x = cx + s * 14; sphere(img, x, 200, 7, I, 3); ring(img, x, 210, 6, 9, I, 3.6, { a0: -0.2, a1: 3.4 }); bellG(img, x - 0, 196, G, 2); }
  bar(img, cx - 86, 222, cx + 86, 222, 8, Wd, 2, { grain: 1 }); bar(img, cx - 88, 222, cx - 80, 222, 12, I, 3, { ext: 0 }); bar(img, cx + 80, 222, cx + 88, 222, 12, I, 3, { ext: 0 });
  bar(img, cx - 126, H - 12, cx + 126, H - 12, 12, St, 4, { ext: 0 }); bar(img, cx - 108, H - 4, cx + 108, H - 4, 8, St, 3, { ext: 0 });
  bigBell(img, cx, 24, 28, G, 3);
  return done(img, 1);
}
// the barracks bunks: two stacks of three, straw pallets and red blankets, a ladder between, gear on the posts
function bunks() {
  const W = 350, H = 270, img = new Img(W, H);
  const stack = (x0, seed) => { const x1 = x0 + 140; for (const px of [x0, x1]) bar(img, px, 262, px, 22, 9, Wd, 2.4, { grain: 1, seed: px + seed });
    [74, 142, 210].forEach((y, k) => { const straw = Rg, bl = [CP, Z.shroud, E.glass][(k + seed) % 3];
      bar(img, x0 - 4, y, x1 + 4, y, 8, Wd, 3, { grain: 1, seed: k }); for (let x = x0 + 8; x < x1 - 6; x++) { const t = Math.round(Math.sin((x - x0) / 14 + k) * 1.4); for (let j = 0; j < 9; j++) { const c = j === 0 ? Rg[3] : j > 6 ? Rg[1] : Rg[2] + 0; img.px(x, y - 12 + j + t, j === 0 ? idx(straw, 3) : idx(straw, 2 + (hash(x >> 2, j, k) > 0.8 ? 0.6 : 0) - (j > 6 ? 1 : 0))); } }
      cloth(img, x0 + 36, y - 20, 86, 12, bl, 2, { fold: 8, seed: k + seed, shape: (i, j, w, h) => !(j > h - 3 && i < 3) }); for (let x = x0 + 36; x < x0 + 122; x++) img.px(x, y - 20, idx(bl, 3)); bar(img, x0 + 10, y - 17, x0 + 32, y - 17, 8, Bn, 2.6, { ext: 0 });
      bar(img, x0, y + 4, x1, y + 4, 3, Wd, 1, { ext: 0 }); });
    bar(img, x0 - 6, 22, x1 + 6, 22, 7, Wd, 3, { grain: 1 }); for (const px of [x0, x1]) { bar(img, px - 6, 258, px + 6, 258, 3, I, 3, { ext: 0 }); } };
  stack(6, 0); stack(204, 1);
  bar(img, 164, 268, 170, 40, 5, Wd, 2, { grain: 1 }); bar(img, 190, 268, 196, 40, 5, Wd, 3, { grain: 1 }); for (let y = 60; y < 262; y += 22) bar(img, 166 + (262 - y) * 0.03, y, 194 + (262 - y) * 0.03 - 4, y, 4, Wd, 3, { ext: 0 });
  // gear: a helm on the post, boots hung by their straps, a sack, a footlocker
  const hs = new Shape(W, H); hs.ell(152, 56, 9, 9, 1); hs.rect(143, 56, 18, 8, 1); render(img, hs, { 1: ball(Hm, 2.6) }); img.rect(146, 56, 12, 2, OL); bar(img, 152, 44, 152, 40, 3, I, 3, { ext: 0 });
  for (const x of [212, 222]) { bar(img, x, 120, x, 150, 5, Lt, 2.6, { ext: 0 }); bar(img, x - 2, 150, x + 5, 152, 6, Lt, 2, { ext: 0 }); } cord(img, 214, 116, 224, 116, Rg, 2);
  planks(img, 60, 234, 60, 28, Wd, 2, { bh: 7, seed: 3 }); bar(img, 58, 234, 122, 234, 4, Wd, 4, { grain: 1 }); for (const x of [64, 116]) bar(img, x, 234, x, 262, 4, I, 2.6, { ext: 0 }); rivets(img, [[92, 244]]); bar(img, 88, 246, 96, 246, 4, I, 3, { ext: 0 });
  const sk = new Shape(W, H); sk.ell(300, 248, 16, 14, 1); sk.rect(296, 232, 8, 5, 1); render(img, sk, { 1: ball(Rg, 2.6) }); bar(img, 296, 236, 306, 236, 3, Lt, 2, { ext: 0 });
  return done(img, 1);
}
export const E_ = [
  { k: 'lancerack', title: 'Lances with pennons in their trestle', paint: lanceRack },
  { k: 'battletapestry', title: 'Tapestry of a battle', paint: tapestry },
  { k: 'jibhoist', title: 'Jib hoist with a breastplate on the hook', paint: jibHoist },
  { k: 'slittower', title: 'Storm-lit arrow-slit tower', paint: slitTower },
  { k: 'irondoor', title: 'Iron-bound double door, shut', paint: ironDoor },
  { k: 'bunkwall', title: 'Barracks bunk wall', paint: bunks },
];
