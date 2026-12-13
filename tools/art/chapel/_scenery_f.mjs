// Chapel scenery, part F: more wall pieces: a glazed sconce, a bell pull, a dial, a monument, boards, a wreath, a relic cabinet.
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, W, I, Wd, CP, done, up, dn, bx, cy, cH, ba, mk, block, chainV, cord, rod, cloth, stamp, planks, postV, beamH, oak, head, hand, cup, taper, ST, HL, WX, lily, GLS, GLR, GLG, glass, glassSaint, saintFig, lancet, veins, bellS, bellG, ringF, linen, GS, LF } from './_scenery_kit.mjs';

function glassSconce() {
  const img = new Img(24, 44), sh = new Shape(24, 44), fl = [];
  sh.rect(0, 14, 4, 28, 1); sh.rect(3, 34, 12, 3, 2); sh.poly([[3, 30], [8, 36], [8, 38], [3, 34]], 2);
  render(img, sh, { 1: bx(I, 3), 2: bx(I, 4) });
  block(img, 6, 31, 10, 3, I, 3);
  for (let y = 10; y < 31; y++) { const hw = y < 14 ? 3 + (14 - y) * -0.4 : y < 24 ? 4.5 : 4.5 - (y - 24) * 0.0; for (let x = 11 - 5; x < 17; x++) { const d = x + 0.5 - 11; if (Math.abs(d) <= (y > 26 ? 5 : y < 14 ? 3.5 : 5)) { const edge = Math.abs(Math.abs(d) - (y > 26 ? 5 : y < 14 ? 3.5 : 5)) < 1; img.px(x, y, edge ? E.glass[d > 0 ? 5 : 2] : E.glass[d > 1 ? 4 : 3]); } } }
  for (let j = 0; j < 12; j++) { img.px(10, 29 - j, WX[1]); img.px(11, 29 - j, WX[2]); } img.px(11, 17, I[1]); fl.push([11, 15]);
  img.hline(7, 15, 9, I[3]); img.hline(8, 14, 8, I[4]); img.px(11, 7, I[3]);
  return { img: done(img), flames: fl };
}
function bellPull() {
  const img = new Img(26, 70), sh = new Shape(26, 70);
  sh.rect(0, 0, 4, 18, 1); sh.rect(3, 4, 14, 2, 2);
  render(img, sh, { 1: bx(I, 3), 2: bx(I, 4) });
  bellG(img, 12, 7, BZ, 4); bellG(img, 12, 7, BZ, 4); block(img, 11, 5, 3, 3, I, 3);
  for (let j = 0; j < 46; j++) img.px(12 + Math.round(Math.sin(j * 0.12)), 17 + j, Z.ragB ? E.wood[3 + (j & 1)] : 0);
  for (let j = 0; j < 14; j++) for (let i = -2; i < 3; i++) img.px(12 + i, 34 + j, j % 4 < 2 ? E.carpet[3] : M[6]); for (let i = -2; i < 3; i++) img.px(12 + i, 47, E.carpet[2]);
  for (let j = 0; j < 4; j++) { img.px(10 + j, 48 + j, E.wood[3]); img.px(14 - j + 0, 48 + j, E.wood[4]); } img.hline(10, 14, 52, E.wood[2]);
  block(img, 1, 28, 6, 2, I, 3); img.px(12, 29, I[4]);
  return done(img);
}
function massDial() {
  const img = new Img(24, 24); block(img, 0, 0, 24, 24, M, 5);
  for (let y = 3; y < 21; y++) for (let x = 3; x < 21; x++) { const d = Math.hypot(x + 0.5 - 12, y + 0.5 - 12); if (d < 9.2) { if (d > 8.2) img.px(x, y, M[2]); } }
  for (let k = 0; k < 8; k++) { const a = Math.PI / 2 + k * Math.PI / 8; for (let r = 3; r < 8.5; r++) img.px(12 + Math.round(Math.cos(a) * r), 12 + Math.round(Math.sin(a) * r), M[2]); }
  img.vline(12, 4, 12, M[1]); img.px(12, 12, I[1]); img.px(13, 12, I[3]); img.px(13, 11, M[3]); veins(img, 0, 0, 24, 24, 2, 1); return done(img);
}
function wallMonument() {
  const img = new Img(44, 68);
  block(img, 4, 56, 36, 12, M, 5); block(img, 2, 52, 40, 5, M, 6); block(img, 6, 20, 32, 33, M, 6); block(img, 8, 22, 28, 29, M, 4);
  for (let l = 0; l < 7; l++) { const x0 = 11 + (l === 0 ? 4 : 0), x1 = 33 - (l === 0 ? 4 : l === 6 ? 8 : 0); for (let x = x0; x < x1; x += 3) { img.hline(x, x + 1 + (hash(x, l, 4) > 0.5 ? 1 : 0), 26 + l * 3, E.stone[1]); } }
  for (let y = 14; y < 20; y++) for (let x = 4; x < 40; x++) { const hw = 18 - (19 - y) * 0.7; if (Math.abs(x + 0.5 - 22) < hw + 2) img.px(x, y, M[y === 14 ? 7 : x > 22 ? 6 : 5]); }
  block(img, 2, 18, 40, 3, M, 6); for (let y = 6; y < 14; y++) for (let x = 14; x < 30; x++) { const hw = (y - 5) * 2.3; if (Math.abs(x + 0.5 - 22) < hw) img.px(x, y, M[y === 6 ? 7 : x > 22 ? 6 : 5]); }
  sh2(img);
  for (let x = 10; x < 34; x += 4) { img.px(x, 54, M[3]); } veins(img, 2, 18, 40, 50, 6, 2); return done(img);
}
function sh2(img) { // a small urn on the pediment with a swag of cloth
  const sh = new Shape(44, 68); sh.turn(22, [[0, 1.2], [3, 3.5], [8, 4], [11, 2.5], [14, 3.5]], 1); render(img, sh, { 1: cy(M, 6) }); for (let j = 0; j < 9; j++) { img.px(17 + j * 1 - 0, 21 + (j < 5 ? j : 8 - j) * 0 + Math.round(Math.sin(j / 8 * Math.PI) * 2), E.carpet[3]); }
}
function prayerBoard() {
  const img = new Img(44, 36); block(img, 0, 0, 44, 36, Wd, 3); oak(img, 2, 2, 40, 32, 3, { bs: 8, seed: 5 });
  for (const [x, y, w, h, c] of [[4, 4, 10, 13, M[6]], [17, 3, 9, 10, WX[2]], [28, 5, 12, 14, M[5]], [6, 20, 12, 11, WX[2]], [22, 17, 8, 14, M[6]], [32, 22, 8, 10, WX[1]]]) { block(img, x, y, w, h, [c, c, c, c, c, c, c, c], 0); for (let l = 2; l < h - 1; l += 2) img.hline(x + 1, x + w - 3 - (l % 4), y + l, Z.ragB[1]); img.px(x + (w >> 1), y, I[4]); img.px(x + (w >> 1), y + 1, I[1]); }
  img.vline(36, 0, 20, E.carpet[3]); img.vline(37, 0, 20, E.carpet[2]);
  return done(img);
}
function ropeCleat() {
  const img = new Img(22, 40), sh = new Shape(22, 40);
  sh.rect(0, 2, 8, 10, 1); sh.rect(5, 5, 13, 4, 2); sh.poly([[14, 3], [18, 3], [20, 9], [16, 9]], 2);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(Wd, 4) });
  for (let k = 0; k < 4; k++) { const y = 10 + k * 3, hw = 7 - (k > 2 ? 1 : 0); for (let x = 9 - hw + 5; x < 9 + hw + 3; x++) { img.px(x, y, E.wood[x % 2 ? 4 : 3]); img.px(x, y + 1, E.wood[x % 2 ? 2 : 3]); } }
  for (let j = 0; j < 20; j++) { img.px(11 + (j % 5 > 2 ? 1 : 0), 22 + j, E.wood[3 + (j & 1)]); img.px(12 + (j % 5 > 2 ? 1 : 0), 22 + j, E.wood[2]); }
  for (let i = 0; i < 4; i++) img.px(9 + i, 40 - 1, E.wood[2]);
  return done(img);
}
function achievements() {
  const img = new Img(52, 70), sh = new Shape(52, 70);
  sh.rect(4, 2, 44, 3, 1); sh.poly([[6, 5], [46, 5], [46, 34], [26, 44], [6, 34]], 2);
  render(img, sh, { 1: bx(Wd, 4, { hi: 1 }), 2: bx(Wd, 2) });
  rod(img, 6, 40, 44, 14, I, 3, 2); rod(img, 44, 40, 8, 14, I, 3, 2); stamp(img, ['bb', 'bb'], { b: BZ[4] }, 4, 39); stamp(img, ['bb', 'bb'], { b: BZ[4] }, 44, 39);
  // the great helm: a flat-topped cylinder with a cross-slit visor, breaths and a crest of oxblood
  for (let y = 12; y < 36; y++) for (let x = 15; x < 37; x++) { const u = (x - 15) / 22, e = y < 14 ? 2 : 0; if (y < 14 && (x < 17 || x > 34)) continue; img.px(x, y, idx(Z.helm, 3 + (u > 0.75 ? 2 : u > 0.5 ? 1 : u < 0.15 ? -1 : 0) + (y < 14 ? 1 : 0) - (y > 33 ? 1 : 0))); }
  img.hline(17, 35, 22, Z.helm[0]); img.hline(17, 35, 23, Z.helm[0]); img.vline(24, 20, 30, Z.helm[0]); img.vline(25, 20, 30, Z.helm[0]); for (const [x, y] of [[29, 26], [31, 28], [29, 30], [31, 32], [33, 27], [33, 31]]) img.px(x, y, Z.helm[0]);
  for (let x = 16; x < 36; x++) { img.px(x, 12, E.carpet[3 + (x > 28 ? 1 : 0)]); img.px(x, 11, E.carpet[3]); img.px(x, 10, E.carpet[2]); if (x % 3) img.px(x, 9, E.carpet[2]); }
  img.hline(15, 36, 34, Z.helm[1]);
  // the tabard under it, hung from the board, with a bell in gold
  cloth(img, 12, 44, 28, 24, E.carpet, 3, { tails: 'point', per: 8 }); bellG(img, 26, 50, G, 3);
  return done(img);
}
function wreath() {
  const img = new Img(34, 44); const cx = 17, cy2 = 21;
  for (let y = 0; y < 44; y++) for (let x = 0; x < 34; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy2); if (d > 15 || d < 8) continue; const h = hash(x >> 1, y >> 1, 9); img.px(x, y, idx(LF, 1 + (h > 0.55 ? 1 : 0) + (x - cx > 4 && y - cy2 < 0 ? 1 : 0) + (h > 0.9 ? 1 : 0))); }
  for (let k = 0; k < 7; k++) { const a = k * 2 * Math.PI / 7 + 0.4; const x = cx + Math.round(Math.cos(a) * 11.5), y = cy2 + Math.round(Math.sin(a) * 11.5); stamp(img, ['.W.', 'WWW', 'gWg', '.g.'], { W: M[7], g: M[5] }, x - 1, y - 2); img.px(x, y - 1, G[3]); }
  block(img, 14, 33, 7, 4, E.carpet, 3); img.px(12, 38, E.carpet[2]); img.px(13, 37, E.carpet[3]); img.px(21, 37, E.carpet[3]); img.px(22, 38, E.carpet[2]); img.px(12, 39, E.carpet[2]); img.px(22, 39, E.carpet[2]);
  img.px(cx, 6, BZ[3]); img.px(cx - 1, 5, BZ[4]); img.px(cx, 4, BZ[5]); img.px(cx + 1, 5, BZ[4]); img.vline(cx, 0, 3, BZ[4]); img.px(cx + 1, 0, BZ[6]);
  return done(img);
}
function relicCabinet() {
  const img = new Img(40, 48); block(img, 0, 0, 40, 48, Wd, 3);
  for (let y = 4; y < 44; y++) for (let x = 4; x < 36; x++) img.px(x, y, E.hall[3 + (x > 28 ? 1 : 0) - (y > 38 ? 1 : 0) + (y < 7 ? 0 : 0)]);
  for (const y of [18, 31, 43]) { block(img, 4, y, 32, 2, Wd, 4); }
  // top shelf: a gabled bronze reliquary box and a crucifix
  block(img, 7, 9, 14, 9, BZ, 3); for (let i = 0; i < 14; i++) img.px(7 + i, 8 - Math.min(i, 13 - i) * 0 - (i > 2 && i < 11 ? 1 : 0), BZ[5]); for (const x of [10, 14, 18]) { img.vline(x, 10, 16, E.glass[2]); } img.hline(7, 20, 9, BZ[5]);
  block(img, 28, 5, 2, 13, BZ, 4); block(img, 25, 8, 8, 2, BZ, 4); img.px(29, 5, BZ[6]);
  // middle: a bone casket and a lily in a glass
  block(img, 7, 24, 14, 7, M, 4); img.hline(7, 20, 24, M[7]); for (let x = 9; x < 19; x++) img.px(x, 26, Z.bone[3 + (x & 1)]); img.px(13, 28, E.carpet[3]); img.px(14, 28, G[3]);
  stamp(img, ['.c.', 'ccc', '.c.'], { c: E.glass[4] }, 27, 27); lily(img, 28, 27, 6, 1);
  // bottom: a folded oxblood cloth, a gilt-edged book and a candle stub
  block(img, 6, 36, 14, 7, E.carpet, 3); img.hline(6, 19, 37, G[3]); block(img, 22, 38, 8, 5, E.glass, 2); img.hline(23, 29, 40, Z.bone[4]); stamp(img, ['W', 'W', 'W'], { W: WX[2] }, 33, 40);
  for (let k = 0; k < 4; k++) { img.px(6 + k * 3, 6 + k, M[6]); img.px(26 + k, 6 + k, M[6]); }
  img.vline(20, 4, 43, Wd[2]); img.px(19, 24, BZ[5]);
  return done(img);
}
function diptych() {
  const img = new Img(52, 46);
  [[1, E.glass, E.carpet, 'book', 0], [27, E.carpet, E.glass, 'lily', 1]].forEach(([x0, robe, mant, em]) => { block(img, x0, 2, 24, 42, Wd, 3); block(img, x0 + 2, 4, 20, 38, E.deep, 2);
    for (let y = 5; y < 41; y++) for (let x = x0 + 3; x < x0 + 21; x++) { const arch = y < 12 ? Math.abs(x + 0.5 - x0 - 12) < 3 + (y - 5) * 1.3 : true; if (arch) img.px(x, y, E.hall[1 + (x > x0 + 14 ? 1 : 0) + ((x + y) % 9 === 0 ? 1 : 0)]); }
    saintFig(img, x0 + 12, 6, 35, { robe, mantle: mant, rb: 3, mb: 2, emblem: em }); for (let x = x0 + 3; x < x0 + 21; x++) img.px(x, 41, E.earth[3]); });
  img.vline(25, 6, 40, I[3]); img.vline(26, 6, 40, I[1]); for (const y of [10, 36]) block(img, 23, y, 6, 3, I, 3);
  return done(img);
}

export const ITEMS = [
  { k: 'glass_sconce', title: 'Candle in a blue glass chimney on an iron bracket', at: 'wall', paint: glassSconce },
  { k: 'bell_pull', title: 'Wall bell with a striped sally and rope', at: 'wall', paint: bellPull },
  { k: 'mass_dial', title: 'Scratch mass dial on a stone', at: 'wall', paint: massDial },
  { k: 'wall_monument', title: 'Marble wall monument with urn and cloth', at: 'wall', paint: wallMonument },
  { k: 'prayer_board', title: 'Oak board of pinned prayers', at: 'wall', paint: prayerBoard },
  { k: 'rope_cleat', title: 'Oak cleat with a coil of bell rope', at: 'wall', paint: ropeCleat },
  { k: 'achievements', title: 'Funeral achievements: helm, tabard and crossed swords', at: 'wall', paint: achievements },
  { k: 'lily_wreath', title: 'Funeral wreath of lilies and oxblood ribbon', at: 'wall', paint: wreath },
  { k: 'relic_cabinet', title: 'Glazed wall cabinet with a bone and a casket', at: 'wall', paint: relicCabinet },
  { k: 'saints_diptych', title: 'Hinged diptych: two painted saints', at: 'wall', paint: diptych },
];
