// bgobj batch D: horse barding, the anvil block, the shield bay, crossed swords over an arch, the carved pillar, trophies.
import { Img, Shape, render, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, cylTone, E, Z, HP, bricks, bar, ring, wheel, rivets, rivet, cloth, swallow, pennant, wall, glow, bigBell, done, fin, dim, box, cyl, cylH, ball, flat, roundIn, lancetIn, fillIn, Wd, I, St, Dp, S, CP, G, Lt, Hm, Rg, Ea, WX, FL, Hh, Bn, GL, OL } from './_bgobj_kit.mjs';

// a suit of horse barding on its wooden stand: chanfron, crinet, peytral and crupper, the red caparison over the barrel
function barding() {
  const W = 250, H = 272, img = new Img(W, H), sh = new Shape(W, H);
  for (const x of [70, 96, 156, 182]) bar(img, x, 176, x, 262, 8, Wd, 2, { grain: 1, seed: x }); bar(img, 56, 266, 196, 266, 8, Wd, 2, { grain: 1 }); bar(img, 70, 214, 182, 214, 5, Wd, 3, { grain: 1 }); bar(img, 80, 190, 96, 214, 4, Wd, 2);
  sh.poly([[46, 100], [70, 86], [150, 86], [178, 94], [184, 124], [172, 166], [72, 166], [48, 144]], 1);                 // the barrel
  sh.poly([[170, 92], [186, 50], [204, 30], [218, 40], [196, 100], [182, 134]], 2);                                       // the crinet
  sh.poly([[204, 28], [236, 70], [232, 92], [214, 90], [196, 56]], 3); sh.poly([[200, 28], [210, 16], [214, 30]], 4);       // the chanfron, an ear
  sh.poly([[176, 100], [190, 108], [186, 160], [170, 160]], 5); sh.poly([[40, 104], [26, 140], [30, 160], [56, 150]], 6);
  render(img, sh, { 1: cylH(S, 0.6, { tone: (x, y) => (((x - 46) % 22 === 0 && y > 90) || (y === 128) ? -1 : 0) }), 2: cylH(S, 0.6, { tone: (x, y) => ((y + x) % 9 === 0 ? -1 : 0) }), 3: box(S, 1), 4: box(S, 1), 5: cylH(S, 0.8), 6: cylH(S, 0.4) });
  for (const [x, y] of [[212, 52], [196, 36]]) { img.px(x, y, OL); img.px(x + 1, y, OL); } bar(img, 218, 38, 238, 62, 2, S, 4, { ext: 0 }); img.px(238, 62, G[4]);
  for (let y = 96; y < 150; y += 18) rivets(img, [[184, y]]); bellG(img, 180, 118, G, 3);
  // the caparison
  cloth(img, 52, 148, 126, 44, CP, 2, { shape: (i, j, w, h) => j < h - 4 || (i % 7) < 5, fold: 9, seed: 3 }); for (let x = 52; x < 178; x++) { img.px(x, 150, G[2]); if (img.a(x, 186)) img.px(x, 186, G[x > 120 ? 3 : 2]); }
  for (let y = 150; y < 190; y++) { img.px(52, y, G[1]); }
  for (const x of [66, 112, 158]) { bar(img, x, 170, x, 176, 2, G, 3, { ext: 0 }); }
  cord(img, 178, 102, 214, 80, Lt, 2, 4);
  return done(img, 1);
}
// the armourer's great anvil on an oak block, his tool board behind it and the sledge against the stump
function anvilBlock() {
  const W = 240, H = 190, img = new Img(W, H);
  planks(img, 8, 6, 96, 120, Wd, 2, { bh: 12, seed: 4, vert: true }); bar(img, 6, 6, 106, 6, 6, Wd, 3, { grain: 1 }); bar(img, 6, 126, 106, 126, 6, Wd, 2); rivets(img, [[14, 8], [96, 8], [14, 124], [96, 124]]);
  for (const [x, k] of [[24, 0], [42, 1], [60, 2], [78, 3], [94, 4]]) { cord(img, x, 20, x, 24, I, 2, 0); bar(img, x, 24, x, 70 + k * 6, k % 2 ? 6 : 3, Wd, 3, { grain: 1 }); if (k % 2) { bar(img, x - 8, 24 + 4, x + 8, 24 + 4, 10, I, 3, { ext: 0 }); } else { bar(img, x - 1, 70 + k * 6, x - 1, 92 + k * 6, 2, I, 3, { ext: 0 }); bar(img, x + 3, 70 + k * 6, x + 1, 92 + k * 6, 2, I, 3, { ext: 0 }); } }
  for (let y = 30; y < 90; y += 28) bar(img, 12, y + 50, 100, y + 50, 1, Wd, 1, { ext: 0 });
  // the block
  const sh = new Shape(W, H); sh.turn(150, [[96, 54], [100, 58], [176, 60], [186, 66]], 1); render(img, sh, { 1: cyl(Wd, 2.4, { tone: (x, y) => ((x * 5 + (y >> 2) * 3) % 17 === 0 ? -1 : 0) }) });
  for (const y of [112, 170]) bar(img, 94, y, 206, y, 5, I, 3, { ext: 0 }); rivets(img, [[100, 110], [196, 110], [100, 168], [196, 168]]);
  // the anvil
  const an = new Shape(W, H); an.poly([[60, 66], [104, 62], [214, 62], [224, 70], [208, 80], [182, 82], [176, 100], [184, 110], [116, 110], [124, 100], [118, 82], [98, 82], [76, 78]], 2);
  render(img, an, { 2: box(I, 2.6, { hi: 2, rt: 1 }) });
  for (let x = 80; x < 218; x++) { img.px(x, 62, S[x > 150 ? 4 : 3]); img.px(x, 63, S[2]); } for (let y = 84; y < 108; y += 8) rivets(img, [[148, y]]);
  img.rect(204, 70, 6, 3, Dp[1]); img.px(226, 70, I[1]);
  bar(img, 44, 180, 70, 144, 6, Wd, 3, { grain: 1 }); bar(img, 38, 148, 68, 140, 20, I, 3, { ext: 0 });          // the sledge at the stump
  bar(img, 202, 60, 216, 36, 3, Wd, 3, { grain: 1 }); bar(img, 210, 36, 220, 30, 3, I, 3); bar(img, 204, 62, 210, 40, 4, I, 2);
  return done(img, 1);
}
// a vaulted bay of shield-boards: round, heater and kite shields in the Company's colours, hung in three tiers
function shieldBay() {
  const W = 390, H = 296, cx = 195, sy = 176, img = new Img(W, H);
  const op = roundIn(cx, sy, 140), ou = roundIn(cx, sy, 166);
  fillIn(img, (x, y) => y < H - 12 && (ou(x, y) || x < 32 || x > W - 32) && x >= 0, (x, y) => { const k = Math.floor(y / 14); return idx(St, 3 + (hash(Math.floor((x + (k % 2) * 13) / 26), k, 6) > 0.86 ? 0.7 : 0) + (y % 14 === 0 ? 1 : y % 14 === 13 || (x + (k % 2) * 13) % 26 === 25 ? -1.5 : 0)); });
  for (let a = Math.PI; a <= Math.PI * 2; a += 0.012) { for (let r = 140; r < 166; r++) { if (Math.round(a * 57.3) % 12 === 0) img.px(Math.round(cx + Math.cos(a) * r), Math.round(sy + Math.sin(a) * r), idx(St, 1.4)); } img.px(Math.round(cx + Math.cos(a) * 164), Math.round(sy + Math.sin(a) * 164), idx(St, 4.4)); }
  planks(img, 0, 0, 0, 0, Wd, 2); fillIn(img, (x, y) => op(x, y) && y < H - 12, (x, y) => { const k = Math.floor((x + 3) / 10); return idx(Wd, 1 + (x % 10 === 9 ? -1 : 0) + (hash(Math.floor(y / 12), k, 4) > 0.9 ? 0.5 : 0) + (x % 10 === 0 ? 0.6 : 0)); });
  const shapes = [(i, x, y, c) => {                                                                // round
    const r = 24; for (let j = -r; j <= r; j++) for (let k = -r; k <= r; k++) { const d = Math.hypot(k + 0.5, j + 0.5); if (d > r) continue; const lit = (k * 0.5 - j * 0.6) / (d || 1); i.px(x + k, y + j, d > r - 3 ? idx(I, lit > 0 ? 3.6 : 2) : c(k, j, d, lit)); } for (let a = 0; a < 6.3; a += 0.05) i.px(Math.round(x + Math.cos(a) * 7.5), Math.round(y + Math.sin(a) * 7.5), I[2]); sphere(i, x, y, 5.5, I, 3); },
  (i, x, y, c) => { for (let j = -26; j <= 30; j++) { const hw = j < 4 ? 22 : Math.max(0, 22 * (1 - (j - 4) / 28)); for (let k = -Math.round(hw); k < Math.round(hw); k++) { const d = Math.abs(k) / 22, lit = k * 0.6 - j * 0.1; i.px(x + k, y + j, (j < -23 || j > 26 - 3 * d - 2 && false) ? I[2] : Math.abs(k) > hw - 3 || j < -24 ? idx(I, k > 0 ? 3.4 : 2) : c(k, j, d, lit)); } } },
  (i, x, y, c) => { for (let j = -34; j <= 36; j++) { const hw = j < -4 ? 16 : Math.max(0, 16 * (1 - (j + 4) / 40)); for (let k = -Math.round(hw); k < Math.round(hw); k++) i.px(x + k, y + j, Math.abs(k) > hw - 2.6 ? idx(G, k > 0 ? 3 : 1.4) : c(k, j, Math.abs(k) / 16, k * 0.6)); } }];
  const schemes = [(R, R2) => (k, j) => idx(k >= 0 ? R : R2, 2.4 + (k > 14 ? 0.6 : 0)), (R, R2) => (k, j) => idx(((k < 0) !== (j < 0)) ? R : R2, 2.2 + (k > 14 ? 0.6 : 0)), (R, R2) => (k, j) => idx(Math.abs(j - k * 0.4) < 6 ? R2 : R, 2.3 + (k > 12 ? 0.6 : 0)), (R, R2) => (k, j) => idx(Math.abs(k) < 5 || Math.abs(j) < 5 ? R2 : R, 2.2 + (k > 12 ? 0.6 : 0))];
  const cols = [[CP, G], [E.glass, G], [Z.shroud, CP], [E.grass, G], [CP, Bn], [G, CP], [E.glass, CP], [Z.ragB, G]];
  let n = 0; for (const [row, y, xs] of [[0, 60, [-100, -34, 34, 100]], [1, 132, [-122, -61, 0, 61, 122]], [2, 214, [-126, -63, 0, 63, 126]]]) { bar(img, 40, y + 34, W - 40, y + 34, 6, Wd, 3, { grain: 1, seed: row }); for (const dx of xs) { const x = cx + dx; if (!op(x - 24, y) && row === 0) continue; const [R, R2] = cols[n % cols.length], sk = schemes[(n + row) % schemes.length](R, R2); shapes[(n + row) % 3](img, x, y, sk); if ((n + row) % 3 === 0) bigBell(img, x - 0, y - 24, 0.1, G, 3); n++; } rivets(img, [[44, y + 33], [W - 46, y + 33]]); }
  bar(img, 0, H - 12, W, H - 12, 12, St, 3, { ext: 0 }); bricks(img, 0, H - 10, W, H, St, 2, { bw: 26, bh: 10, seed: 6 });
  return done(img, 1);
}
// two colossal swords crossed over the pointed arch of a door, the bell on the keystone
function crossedArch() {
  const W = 380, H = 296, cx = 190, img = new Img(W, H), sy = 196;
  const outer = lancetIn(cx, sy, 104), inner = lancetIn(cx, sy, 72);
  fillIn(img, (x, y) => y >= 120 && x > 40 && x < 340, (x, y) => { const k = Math.floor(y / 15); return idx(St, 2.6 + (y % 15 === 0 ? 1 : y % 15 === 14 || (x + (k % 2) * 15) % 30 === 29 ? -1.4 : 0) + (hash(Math.floor((x + (k % 2) * 15) / 30), k, 2) > 0.85 ? 0.6 : 0)); }, 0, H);
  fillIn(img, outer, (x, y) => ((x * 0.9 + y) % 17 < 0.7 ? idx(St, 4) : idx(St, y < sy - 8 ? 3.4 : 3.2) + 0), 0, H); fillIn(img, inner, (x, y) => idx(Dp, 1 + (y > 250 ? 1 : 0) + (x > cx + 56 ? 0.5 : 0)), 0, H);
  for (let y = 120; y < H; y += 1) if (img.a(41, y)) img.px(41, y, St[4]);
  bar(img, 40, 120, 340, 120, 8, St, 4, { ext: 0 }); for (let x = 40; x < 340; x += 30) bar(img, x, 120, x, 112, 4, St, 3, { ext: 0 });
  const sword = (hx, hy, tx, ty) => { const dx = tx - hx, dy = ty - hy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; bar(img, hx - ux * 12, hy - uy * 12, hx + ux * 28, hy + uy * 28, 9, Lt, 2.4, { ext: 0, rings: 7 }); sphere(img, hx - ux * 14, hy - uy * 14, 8, G, 3);
    bar(img, hx + ux * 28 - uy * 30, hy + uy * 28 + ux * 30, hx + ux * 28 + uy * 30, hy + uy * 28 - ux * 30, 8, G, 2.6, { ext: 0 }); sphere(img, hx + ux * 28 - uy * 30, hy + uy * 28 + ux * 30, 5, G, 3.4); sphere(img, hx + ux * 28 + uy * 30, hy + uy * 28 - ux * 30, 5, G, 3.4);
    bar(img, hx + ux * 34, hy + uy * 34, tx - ux * 16, ty - uy * 16, 17, S, 1.2, { ext: 0 }); bar(img, hx + ux * 34 + (uy > 0 ? 0 : 0), hy + uy * 34, tx - ux * 20, ty - uy * 20, 2, S, 1, { ext: 0 }); const nx = -uy, ny = ux; img.poly([[tx - ux * 16 + nx * 8.5, ty - uy * 16 + ny * 8.5], [tx, ty], [tx - ux * 16 - nx * 8.5, ty - uy * 16 - ny * 8.5]], idx(S, 2));
    bar(img, hx + ux * 40 + nx * 4, hy + uy * 40 + ny * 4, tx - ux * 24 + nx * 4, ty - uy * 24 + ny * 4, 2, S, 4, { ext: 0 }); };
  sword(120, 168, 340, 4); sword(260, 168, 40, 4);
  bar(img, cx, 106, cx, 124, 12, St, 4, { ext: 0 }); bigBell(img, cx, 78, 32, G, 3.4); ring(img, cx, 94, 18, 21, G, 2);
  return done(img, 1);
}
// a pillar with a knight in relief, standing in his niche beneath a carved capital
function knightPillar() {
  const W = 130, H = 352, cx = 65, img = new Img(W, H), hw = 38;
  const shaft = (y0, y1, base, o = {}) => { for (let y = y0; y < y1; y++) for (let x = cx - hw; x < cx + hw; x++) { const u = (x - (cx - hw) + 0.5) / (2 * hw); let t = base + cylTone(u); if ((y - y0) % 66 === 0) t -= 1.4; img.px(x, y, idx(St, t + (hash(x >> 3, y >> 4, 4) > 0.92 ? 0.5 : 0))); } };
  shaft(76, 316, 3.2);
  for (const [y0, h, w, b] of [[316, 8, 56, 3], [324, 10, 62, 3], [334, 18, 64, 2.6]]) { for (let y = y0; y < y0 + h; y++) for (let x = cx - w; x < cx + w; x++) img.px(x, y, idx(St, b + (y === y0 ? 1 : y === y0 + h - 1 ? -1.2 : 0) + (x > cx + w - 7 ? 1 : x < cx - w + 5 ? -1 : 0))); }
  for (let y = 68; y < 82; y++) for (let x = cx - 44; x < cx + 44; x++) { const f = Math.abs(x - cx) / 44; if (y > 68 + 14 * (1 - f * f) * 0 + 2 || y < 70) img.px(x, y, idx(St, 3.4 + (y < 70 ? 1 : y > 79 ? -1 : 0))); }
  for (let y = 34; y < 70; y++) { const hh = 36 + (70 - y) * 0.4; for (let x = Math.round(cx - hh); x < cx + hh; x++) img.px(x, y, idx(St, 3 + cylTone((x - cx + hh) / (2 * hh)) * 0.7 + ((x + y * 2) % 7 < 1 ? -1 : 0))); }
  for (let y = 10; y < 36; y++) for (let x = cx - 56; x < cx + 56; x++) img.px(x, y, idx(St, 3.4 + (y < 12 ? 1 : y > 32 ? -1.4 : 0) + (x > cx + 50 ? 1 : x < cx - 50 ? -1 : 0)));
  for (let x = cx - 50; x < cx + 50; x += 14) for (let y = 14; y < 30; y++) img.px(x + 12, y, idx(St, 1.6));
  // the niche
  const nic = roundIn(cx, 120, 22); fillIn(img, (x, y) => y >= 100 && y < 278 && nic(x, y), (x, y) => idx(St, 1.2 + (x > cx + 14 ? 0.6 : 0)));
  for (let a = Math.PI; a <= 2 * Math.PI; a += 0.02) for (let r = 22; r < 26; r++) img.px(Math.round(cx + Math.cos(a) * r), Math.round(120 + Math.sin(a) * r), idx(St, r > 24 ? 4.4 : 2));
  const fig = new Shape(W, H); fig.ell(cx, 140, 6, 7, 1); fig.poly([[cx - 10, 150], [cx + 10, 150], [cx + 9, 196], [cx - 9, 196]], 2); fig.rect(cx - 8, 196, 7, 60, 3); fig.rect(cx + 1, 196, 7, 60, 3); fig.line(cx - 14, 156, cx - 12, 196, 4, 6); fig.poly([[cx - 24, 156], [cx - 10, 156], [cx - 10, 190], [cx - 17, 204], [cx - 24, 190]], 5); fig.rect(cx + 12, 150, 3, 100, 6);
  render(img, fig, { 1: ball(St, 3.6), 2: box(St, 3.4), 3: cyl(St, 3.2), 4: cyl(St, 3), 5: box(St, 2.6), 6: box(St, 4) }); for (let x = cx - 4; x < cx + 4; x++) img.px(x, 138, idx(St, 0.6)); bellG(img, cx, 160, St, 4.4);
  for (const y of [258]) for (let x = cx - 24; x < cx + 24; x++) img.px(x, y, idx(St, 4.6)); bar(img, cx - 30, 4, cx + 30, 4, 4, St, 4, { ext: 0 });
  return done(img);
}
// a hall of trophies: the stag, the boar and the wolf on shield-plaques, pennants hung from a rod above
function trophyHall() {
  const W = 320, H = 246, img = new Img(W, H);
  planks(img, 6, 40, 308, 196, Wd, 1.6, { bh: 14, seed: 5, vert: true }); bar(img, 4, 40, 316, 40, 8, Wd, 3, { grain: 1 }); bar(img, 4, 240, 316, 240, 8, Wd, 2, { grain: 1 }); bar(img, 6, 40, 6, 242, 8, Wd, 2, { grain: 1 }); bar(img, 314, 40, 314, 242, 8, Wd, 3, { grain: 1 });
  rivets(img, [[8, 44], [312, 44], [8, 236], [312, 236]]);
  bar(img, 6, 10, 314, 10, 5, I, 3, { ext: 1 }); [[30, 0], [90, 1], [230, 0], [290, 1]].forEach(([x, k]) => cloth(img, x, 14, 24, 64, k ? CP : Z.shroud, k ? 2 : 1, { shape: swallow, fold: 5, seed: x }));
  const plaque = (x, y, w, h) => { const sh = new Shape(320, 246); sh.poly([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h * 0.2], [x, y + h / 2], [x - w / 2, y + h * 0.2]], 1); render(img, sh, { 1: box(Wd, 3.6, { tone: (xx, yy) => (xx % 6 === 5 ? -0.6 : 0) }) }); for (let a = x - w / 2 + 2; a < x + w / 2 - 2; a += w - 5) bar(img, a, y - h / 2 + 2, a, y + h * 0.2, 2, I, 3, { ext: 0 }); };
  // stag
  plaque(160, 130, 70, 96); const bone = (x0, y0, x1, y1, w = 3) => bar(img, x0, y0, x1, y1, w, Bn, 2.6, { ext: 0 });
  bone(150, 100, 126, 60, 4); bone(170, 100, 194, 60, 4); bone(135, 80, 114, 82); bone(129, 68, 108, 58); bone(124, 62, 128, 44); bone(185, 80, 206, 82); bone(191, 68, 212, 58); bone(196, 62, 192, 44); bone(122, 52, 104, 44); bone(198, 52, 216, 44);
  img.poly([[160, 150], [140, 132], [144, 108], [160, 100], [176, 108], [180, 132]], Lt[3]); img.poly([[160, 168], [146, 152], [174, 152]], Lt[2]); img.poly([[140, 112], [122, 104], [138, 124]], Lt[2]); img.poly([[180, 112], [198, 104], [182, 124]], Lt[3]);
  img.rect(150, 122, 4, 3, OL); img.rect(167, 122, 4, 3, OL); img.px(151, 122, Bn[3]); img.px(168, 122, Bn[3]); img.rect(158, 158, 4, 3, Lt[0]);
  for (let y = 104; y < 150; y++) if (img.get(176, y) === Lt[3]) img.px(176, y, Lt[4]);
  // boar and wolf
  plaque(66, 150, 64, 84); img.ell?.call; const ell = (cx, cy, rx, ry, c) => { for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) { const u = (x - cx + 0.5) / rx, v = (y - cy + 0.5) / ry; if (u * u + v * v <= 1) img.px(x, y, typeof c === 'function' ? c(u, v) : c); } };
  ell(66, 148, 22, 24, (u, v) => Rg[u > 0.3 ? 2 : u < -0.5 ? 0 : 1]); ell(66, 160, 11, 9, (u, v) => Lt[v > 0.4 ? 1 : 2]); img.rect(61, 158, 3, 3, OL); img.rect(68, 158, 3, 3, OL); img.poly([[46, 132], [40, 116], [58, 126]], Rg[1]); img.poly([[86, 132], [92, 116], [74, 126]], Rg[2]);
  img.rect(54, 142, 4, 3, OL); img.rect(74, 142, 4, 3, OL); img.px(55, 142, Bn[3]); img.px(75, 142, Bn[3]); bone(54, 166, 46, 150, 3); bone(78, 166, 86, 150, 3);
  plaque(254, 150, 64, 84); ell(254, 150, 20, 24, (u) => Z.hair[u > 0.3 ? 2 : u < -0.5 ? 0 : 1]); ell(254, 142, 18, 14, (u, v) => Rg[u > 0.3 ? 3 : 2]); img.poly([[238, 134], [232, 112], [248, 128]], Rg[2]); img.poly([[270, 134], [276, 112], [260, 128]], Rg[3]); img.poly([[246, 160], [262, 160], [254, 176]], Rg[1]);
  img.rect(244, 140, 4, 3, OL); img.rect(260, 140, 4, 3, OL); img.px(245, 140, Z.eyeGlow); img.px(261, 140, Z.eyeGlow); img.rect(252, 166, 4, 3, Bn[3]); img.rect(250, 172, 2, 4, Bn[3]); img.rect(257, 172, 2, 4, Bn[3]);
  // the foot shelf with helms
  bar(img, 10, 218, 310, 218, 6, Wd, 3, { grain: 1 }); for (const x of [50, 110, 160, 210, 270]) { const sh = new Shape(320, 246); sh.ell(x, 208, 11, 11, 1); sh.rect(x - 11, 208, 22, 9, 1); render(img, sh, { 1: ball(Hm, 2.4) }); img.rect(x - 7, 207, 14, 2, OL); }
  return done(img, 1);
}
export const D = [
  { k: 'horsebarding', title: 'Horse barding on its stand', paint: barding },
  { k: 'anvilblock', title: 'Great anvil on its oak block, tool board', paint: anvilBlock },
  { k: 'shieldbay', title: 'Vaulted bay of shield-boards', paint: shieldBay },
  { k: 'crossedswords', title: 'Giant crossed swords over a pointed arch', paint: crossedArch },
  { k: 'knightpillar', title: 'Pillar with a carved knight relief', paint: knightPillar },
  { k: 'trophyhall', title: 'Hall of trophy heads and pennants', paint: trophyHall },
];
