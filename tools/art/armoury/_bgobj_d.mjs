// bgobj batch D: horse barding, the anvil block, the shield bay, crossed swords over an arch, the carved pillar, trophies.
import { Img, Shape, render, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, cylTone, E, Z, HP, bricks, bar, ring, wheel, rivets, rivet, cloth, swallow, pennant, wall, glow, bigBell, done, fin, dim, box, cyl, cylH, ball, flat, roundIn, lancetIn, fillIn, Wd, I, St, Dp, S, CP, G, Lt, Hm, Rg, Ea, WX, FL, Hh, Bn, GL, OL } from './_bgobj_kit.mjs';

// a suit of horse barding on its wooden stand: chanfron, crinet, peytral and crupper, the red caparison over the barrel
function barding() {
  const W = 250, H = 272, img = new Img(W, H), sh = new Shape(W, H);
  for (const x of [70, 96, 156, 182]) bar(img, x, 176, x, 262, 8, Wd, 2, { grain: 1, seed: x }); bar(img, 56, 266, 196, 266, 8, Wd, 2, { grain: 1 }); bar(img, 70, 214, 182, 214, 5, Wd, 3, { grain: 1 });
  // all rounded: barrel, hindquarters, chest, a curved neck, the head
  sh.ell(112, 126, 66, 38, 1); sh.ell(60, 124, 24, 34, 2); sh.ell(168, 118, 22, 40, 3);
  sh.curve([[176, 100], [186, 66], [198, 44]], 4, 20); sh.ell(212, 62, 12, 30, 5); sh.rect(196, 20, 8, 12, 6);
  render(img, sh, { 1: cylH(Z.helm, 2.2, { tone: (x, y) => (y === 118 || y === 134 ? -1 : 0) }), 2: ball(Z.helm, 1.8), 3: ball(Z.helm, 2.4), 4: cyl(Z.helm, 2.2, { tone: (x, y) => ((y >> 3) % 2 ? -1 : 0) }), 5: ball(Z.helm, 2.6), 6: cyl(Z.helm, 2) });
  for (let y = 40; y < 90; y += 6) for (let x = 190; x < 202; x++) if (img.a(x, y) && ((x + y) % 4 === 0)) img.px(x, y, Z.helm[1]);
  img.rect(209, 54, 4, 3, OL); bar(img, 216, 34, 222, 20, 3, Z.helm, 4, { ext: 0 }); sphere(img, 222, 18, 2.5, G, 3); bellG(img, 172, 106, G, 3);
  for (let y = 98; y < 150; y += 12) rivets(img, [[184, y]]);
  cloth(img, 52, 148, 126, 42, CP, 2, { shape: (i, j, w, h) => j < h - 4 || (i % 7) < 5, fold: 9, seed: 3 }); for (let x = 52; x < 178; x++) { img.px(x, 150, G[2]); if (img.a(x, 186)) img.px(x, 186, G[x > 120 ? 3 : 2]); }
  for (const x of [66, 112, 158]) bar(img, x, 168, x, 176, 2, G, 3, { ext: 0 });
  cord(img, 180, 100, 206, 80, Lt, 2, 4);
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
  fillIn(img, outer, (x, y) => ((x * 0.9 + y) % 17 < 0.7 ? idx(St, 4) : idx(St, y < sy - 8 ? 3.4 : 3.2) + 0), 0, H); bricks(img, 0, 0, 0, 0, St, 1); fillIn(img, inner, (x, y) => { const k = Math.floor(y / 14); return idx(St, 1.4 + (y % 14 === 13 || (x + (k % 2) * 12) % 24 === 23 ? -1 : 0) + (y > 240 ? 0.8 : 0) + (x > cx + 40 ? 0.5 : 0) + (Math.hypot(x - cx, y - 230) < 46 ? 0.8 : 0)); }, 0, H);
  for (let y = 120; y < H; y += 1) if (img.a(41, y)) img.px(41, y, St[4]);
  bar(img, 40, 120, 340, 120, 8, St, 4, { ext: 0 }); for (let x = 40; x < 340; x += 30) bar(img, x, 120, x, 112, 4, St, 3, { ext: 0 });
  const sword = (hx, hy, tx, ty) => { const dx = tx - hx, dy = ty - hy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; bar(img, hx - ux * 12, hy - uy * 12, hx + ux * 28, hy + uy * 28, 9, Lt, 2.4, { ext: 0, rings: 7 }); sphere(img, hx - ux * 14, hy - uy * 14, 8, G, 3);
    bar(img, hx + ux * 28 - uy * 30, hy + uy * 28 + ux * 30, hx + ux * 28 + uy * 30, hy + uy * 28 - ux * 30, 8, G, 2.6, { ext: 0 }); sphere(img, hx + ux * 28 - uy * 30, hy + uy * 28 + ux * 30, 5, G, 3.4); sphere(img, hx + ux * 28 + uy * 30, hy + uy * 28 - ux * 30, 5, G, 3.4);
    bar(img, hx + ux * 34, hy + uy * 34, tx - ux * 16, ty - uy * 16, 17, S, 1.2, { ext: 0 }); bar(img, hx + ux * 34 + (uy > 0 ? 0 : 0), hy + uy * 34, tx - ux * 20, ty - uy * 20, 2, S, 1, { ext: 0 }); const nx = -uy, ny = ux; img.poly([[tx - ux * 16 + nx * 8.5, ty - uy * 16 + ny * 8.5], [tx, ty], [tx - ux * 16 - nx * 8.5, ty - uy * 16 - ny * 8.5]], idx(S, 2));
    bar(img, hx + ux * 40 + nx * 4, hy + uy * 40 + ny * 4, tx - ux * 24 + nx * 4, ty - uy * 24 + ny * 4, 2, S, 4, { ext: 0 }); };
  sword(128, 180, 304, 4); sword(252, 180, 76, 4);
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
  // the niche: a wide round-headed recess, the knight carved in relief in two clean tones
  const nic = roundIn(cx, 124, 30); fillIn(img, (x, y) => y >= 94 && y < 282 && nic(x, y), (x, y) => idx(St, 1.2 + (x > cx + 20 ? 0.6 : 0)));
  for (let a = Math.PI; a <= 2 * Math.PI; a += 0.015) for (let r = 30; r < 34; r++) img.px(Math.round(cx + Math.cos(a) * r), Math.round(124 + Math.sin(a) * r), idx(St, r > 32 ? 4.4 : 2.2));
  const fig = new Shape(W, H); fig.ell(cx, 140, 8, 9, 1); fig.poly([[cx - 14, 152], [cx + 14, 152], [cx + 12, 206], [cx - 12, 206]], 2); fig.rect(cx - 11, 206, 10, 62, 3); fig.rect(cx + 1, 206, 10, 62, 3); fig.line(cx - 18, 158, cx - 16, 200, 4, 7); fig.poly([[cx - 29, 160], [cx - 13, 160], [cx - 13, 196], [cx - 21, 214], [cx - 29, 196]], 5); fig.rect(cx + 15, 150, 4, 112, 6); fig.rect(cx + 10, 176, 14, 3, 6);
  render(img, fig, { 1: ball(St, 4.2), 2: box(St, 3.8), 3: cyl(St, 3.6), 4: cyl(St, 3.4), 5: box(St, 3), 6: box(St, 4.6) }); for (let x = cx - 5; x < cx + 5; x++) img.px(x, 139, idx(St, 1)); bellG(img, cx, 166, St, 5);
  for (let x = cx - 28; x < cx + 28; x++) img.px(x, 280, idx(St, 4.6));
  bar(img, cx - 30, 4, cx + 30, 4, 4, St, 4, { ext: 0 });
  return done(img);
}
// a hall of trophies: the stag, the boar and the wolf on shield-plaques, pennants hung from a rod above
function trophyHall() {
  const W = 320, H = 246, img = new Img(W, H);
  planks(img, 6, 40, 308, 196, Wd, 1.6, { bh: 14, seed: 5, vert: true }); bar(img, 4, 40, 316, 40, 8, Wd, 3, { grain: 1 }); bar(img, 4, 240, 316, 240, 8, Wd, 2, { grain: 1 }); bar(img, 6, 40, 6, 242, 8, Wd, 2, { grain: 1 }); bar(img, 314, 40, 314, 242, 8, Wd, 3, { grain: 1 });
  rivets(img, [[8, 44], [312, 44], [8, 236], [312, 236]]);
  bar(img, 6, 10, 314, 10, 5, I, 3, { ext: 1 }); [[30, 0], [90, 1], [230, 0], [290, 1]].forEach(([x, k]) => cloth(img, x, 14, 24, 64, k ? CP : Z.shroud, k ? 2 : 1, { shape: swallow, fold: 5, seed: x }));
  const plaque = (x, y, w, h) => { const sh = new Shape(320, 246); sh.poly([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h * 0.2], [x, y + h / 2], [x - w / 2, y + h * 0.2]], 1); render(img, sh, { 1: box(Wd, 3.6, { tone: (xx) => (xx % 6 === 5 ? -0.6 : 0) }) }); };
  const bone = (x0, y0, x1, y1, w = 3) => bar(img, x0, y0, x1, y1, w, Bn, 2.4, { ext: 0 });
  const skull = (cx, cy, rx, ry) => { const sh = new Shape(320, 246); sh.ell(cx, cy, rx, ry, 1); sh.rect(cx - rx * 0.5, cy + ry * 0.4, rx, ry, 1); render(img, sh, { 1: ball(Bn, 2.4) }); img.rect(cx - rx * 0.6, cy - 1, 4, 4, OL); img.rect(cx + rx * 0.6 - 3, cy - 1, 4, 4, OL); img.rect(cx - 2, cy + ry * 0.9, 2, 3, OL); img.rect(cx + 1, cy + ry * 0.9, 2, 3, OL); };
  // the stag: a skull with a spread of antlers
  plaque(160, 130, 76, 100); for (const s of [-1, 1]) { const x = 160 + s * 10; bone(x, 104, 160 + s * 30, 76, 4); bone(160 + s * 30, 76, 160 + s * 44, 52, 3); bone(160 + s * 30, 76, 160 + s * 50, 78, 3); bone(160 + s * 38, 64, 160 + s * 52, 62, 2); bone(160 + s * 22, 90, 160 + s * 36, 92, 2); } skull(160, 126, 14, 20);
  // the boar: a skull with the tusks swept up
  plaque(66, 150, 64, 84); skull(66, 142, 15, 14); for (const s of [-1, 1]) { bone(66 + s * 8, 160, 66 + s * 20, 160, 4); bone(66 + s * 20, 160, 66 + s * 24, 148, 3); } img.rect(61, 160, 10, 4, Bn[1]);
  // the ram: curled horns
  plaque(254, 150, 64, 84); skull(254, 144, 13, 16); for (const s of [-1, 1]) { ring(img, 254 + s * 22, 142, 6, 11, Bn, 2.4); img.rect(254 + s * 22 - 3, 142 - 3, 6, 6, Wd[2]); bone(254 + s * 12, 136, 254 + s * 18, 134, 5); }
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
