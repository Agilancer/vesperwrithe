// Chapel scenery, part B: vestments, pipes, ladders, a cast bell, rails, urns and statues on the floor.
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, W, I, Wd, CP, done, up, dn, bx, cy, cH, ba, mk, block, chainV, cord, rod, cloth, stamp, planks, postV, beamH, oak, head, hand, cup, taper, ST, HL, WX, lily, raven, GLS, GLR, GLG, glass, veins, bellS, ringF } from './_scenery_kit.mjs';

// a cope on its T-stand: a half-round of oxblood silk with an orphrey band and a morse at the throat
function copeStand() {
  const img = new Img(58, 90), sh = new Shape(58, 90);
  sh.poly([[22, 90], [29, 84], [36, 90]], 1); sh.rect(27, 14, 4, 72, 2); sh.rect(3, 16, 52, 5, 3); sh.ell(29, 9, 5, 5, 4);
  render(img, sh, { 1: bx(Wd, 2), 2: cy(Wd, 3), 3: bx(Wd, 4, { hi: 1 }), 4: ba(BZ, 4) });
  for (let j = 18; j < 82; j++) { const v = (j - 18) / 64, hw = 7 + v * 21 + (j > 76 ? (j - 76) * 0.0 : 0); for (let i = -Math.round(hw); i < Math.round(hw); i++) { const u = (i + hw) / (2 * hw), f = Math.sin((i * (1.1 - v * 0.3) + v * 5) * 0.75);
    img.px(29 + i, j, E.carpet[2 + (f > 0.45 ? 1 : f < -0.5 ? -1 : 0) + (u > 0.78 ? 0 : 0) - (j < 21 ? 1 : 0)]); } }
  for (let j = 21; j < 82; j++) { const hw = 7 + ((j - 18) / 64) * 21; img.px(29 - Math.round(hw), j, E.carpet[1]); img.px(28 + Math.round(hw), j, E.carpet[3]); }
  for (let j = 21; j < 82; j++) for (const x of [26, 27, 31, 32]) img.px(x, j, x % 5 === 1 ? G[2] : G[3]); for (let j = 24; j < 80; j += 6) { img.hline(26, 32, j, G[1]); }
  for (let x = 6; x < 52; x++) if (img.a(x, 81)) img.px(x, 81, G[2]);
  stamp(img, ['.gGg.', 'gGGGg', 'gGbGg', '.gGg.'], { g: G[2], G: G[4], b: E.glass[3] }, 27, 18);
  return done(img);
}
// spare organ pipes in a rack: eight tin pipes of different lengths, mouths cut up, standing in a two-rail oak frame
function pipeRack() {
  const img = new Img(52, 84), sh = new Shape(52, 84), L = [62, 50, 44, 56, 36, 66, 30, 48];
  sh.rect(1, 78, 50, 6, 1); sh.rect(1, 20, 4, 60, 2); sh.rect(47, 20, 4, 60, 2); sh.rect(1, 18, 50, 3, 3); sh.rect(1, 62, 50, 3, 3);
  render(img, sh, { 1: bx(Wd, 2), 2: bx(Wd, 3), 3: bx(Wd, 4, { hi: 1 }) });
  L.forEach((h, k) => { const x = 6 + k * 5.5, w = 4 + (k % 3 === 0 ? 1 : 0), y0 = 78 - h; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = 4 + (i === 0 ? -2 : i === w - 1 ? 1 : i === 1 ? 0 : 0) + (j < 1 ? 1 : 0); img.px(Math.round(x) + i, y0 + j, idx(M, t)); }
    const fy = 78 - Math.round(h * 0.2); for (let i = 1; i < w - 1; i++) { img.px(Math.round(x) + i, fy, M[1]); img.px(Math.round(x) + i, fy + 1, M[2]); } img.px(Math.round(x) + 1, y0 - 1, M[3]); });
  for (const y of [18, 62]) img.hline(1, 50, y, Wd[5]);
  return done(img);
}
// the sacristan's ladder (rungs let into two stiles) with the long taper snuffer leaning beside it
function ladder() {
  const img = new Img(34, 100), sh = new Shape(34, 100);
  sh.line(6, 99, 11, 6, 1, 3); sh.line(23, 99, 26, 6, 1, 3);
  render(img, sh, { 1: bx(Wd, 3) });
  for (let y = 12; y < 96; y += 11) { const t = (y - 6) / 93, xa = Math.round(11 - 5 * t), xb = Math.round(26 - 3 * t); for (let x = xa + 2; x < xb; x++) { img.px(x, y, Wd[4]); img.px(x, y + 1, Wd[5]); img.px(x, y + 2, Wd[2]); } }
  rod(img, 31, 98, 28, 12, Wd, 3, 2); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const hw = 1 + j; if (Math.abs(i - 2.5) < hw + 1) img.px(26 + i, 12 + j - 6, BZ[3 + (i > 3 ? 2 : 0)]); }
  stamp(img, ['.bbbb.', 'bBBBBb', 'bBBBBb', 'bbbbbb', '.dddd.'], { b: BZ[4], B: BZ[5], d: BZ[2] }, 24, 5);
  return done(img);
}
// a bell cast and not yet hung: bronze, resting on its lip on two oak chocks, crown loops, inscription bands and a cross
function bellCast() {
  const img = new Img(52, 62), sh = new Shape(52, 62);
  sh.rect(4, 56, 12, 6, 1); sh.rect(36, 56, 12, 6, 1); sh.turn(26, [[6, 3], [10, 8], [16, 9.5], [26, 11.5], [36, 15], [46, 19], [54, 22.5], [58, 24]], 2); sh.rect(21, 2, 10, 5, 3); sh.ell(26, 3, 6, 2, 3);
  render(img, sh, { 1: bx(Wd, 3), 2: cy(BZ, 3), 3: cH(BZ, 3) });
  for (const [y, x0] of [[24, 19], [26, 18]]) img.hline(x0 + 1, 52 - x0 - 2, y, BZ[6]); for (const y of [32, 33]) for (let x = 14; x < 38; x++) if (img.a(x, y)) img.px(x, y, y === 32 ? BZ[6] : BZ[2]);
  for (let x = 17; x < 36; x += 3) { img.px(x, 29, BZ[2]); img.px(x + 1, 29, BZ[3]); }
  for (let y = 38; y < 50; y++) img.px(27, y, BZ[2]); img.hline(24, 30, 42, BZ[2]);
  for (let x = 3; x < 49; x++) if (img.a(x, 53)) img.px(x, 53, BZ[x > 33 ? 6 : 2]);
  for (const x of [5, 37]) img.hline(x + 1, x + 10, 56, Wd[5]);
  return done(img);
}
// a communion rail: turned balusters between a moulded oak rail and a base, newel posts, the red kneeling cushion before it
function communionRail() {
  const img = new Img(72, 46), sh = new Shape(72, 46);
  sh.rect(0, 42, 72, 4, 1); sh.rect(0, 6, 6, 38, 2); sh.rect(66, 6, 6, 38, 2); sh.rect(0, 4, 72, 5, 3); sh.rect(5, 36, 62, 6, 4);
  for (let k = 0; k < 11; k++) { const x = 9 + k * 5.4; sh.turn(Math.round(x) + 1, [[9, 1], [11, 1.6], [15, 1.1], [20, 2.2], [25, 1.2], [31, 1.4], [36, 1]], 5); }
  render(img, sh, { 1: bx(Wd, 2), 2: cy(Wd, 4), 3: bx(Wd, 5, { hi: 1 }), 4: bx(Wd, 3), 5: cy(Wd, 4) });
  for (const x of [0, 66]) { block(img, x - 0, 0, 6, 4, Wd, 4); img.px(x + 2, 1, Wd[5]); }
  block(img, 6, 36, 60, 2, E.carpet, 3);
  img.hline(6, 66, 5, Wd[5]); img.hline(6, 66, 8, Wd[1]);
  return done(img);
}
// a lidded stone urn on a plinth with a funeral wreath of leaves, white lilies and an oxblood ribbon hung over its belly
function lilyUrn() {
  const img = new Img(46, 88), sh = new Shape(46, 88);
  sh.rect(6, 76, 34, 12, 1); sh.rect(10, 70, 26, 6, 2); sh.turn(23, [[10, 1.5], [14, 4], [20, 6], [24, 11], [34, 15], [48, 15], [58, 10], [64, 7], [68, 9], [70, 12]], 3); sh.rect(15, 66, 16, 4, 2);
  render(img, sh, { 1: bx(M, 5), 2: bx(M, 6), 3: cy(M, 5) });
  for (let y = 24; y < 62; y += 3) for (let x = 8; x < 38; x++) if (img.a(x, y) && (x + y) % 11 === 0) img.px(x, y, M[3]);
  img.hline(9, 37, 24, M[7]); img.hline(8, 38, 23, M[3]);
  for (let y = 30; y < 58; y++) for (let x = 6; x < 40; x++) { const d = Math.hypot(x + 0.5 - 23, y + 0.5 - 44); if (d > 14 || d < 9.5) continue; const h = hash(x >> 1, y >> 1, 5); img.px(x, y, idx(E.leaf, 1 + (h > 0.5 ? 1 : 0) + (x > 26 && y < 44 ? 1 : 0) + (h > 0.9 ? 1 : 0))); }
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.5, x = 23 + Math.round(Math.cos(a) * 11.7), y = 44 + Math.round(Math.sin(a) * 11.7); stamp(img, ['.W.', 'WWW', '.W.'], { W: M[7] }, x - 1, y - 1); img.px(x, y, G[3]); }
  block(img, 20, 28, 6, 4, E.carpet, 3); for (let j = 0; j < 10; j++) { img.px(19 - (j >> 2), 32 + j, E.carpet[2 + (j & 1)]); img.px(26 + (j >> 2), 32 + j, E.carpet[3]); }
  for (let j = 0; j < 6; j++) img.px(23, 2 + j, M[6 + (j & 1)]); img.px(22, 4, M[5]); img.px(24, 4, M[7]);
  return done(img);
}
// a kneeling angel of white stone, hands together, wing swept up behind, on a low plinth
function angel() {
  const img = new Img(46, 74), sh = new Shape(46, 74), R = M;
  sh.rect(2, 66, 42, 8, 1); sh.rect(4, 64, 38, 2, 2);
  sh.poly([[14, 22], [25, 22], [27, 40], [36, 52], [38, 62], [8, 62], [8, 40]], 3);
  sh.poly([[14, 26], [2, 2], [8, 0], [16, 8], [20, 24]], 4); sh.poly([[14, 28], [2, 12], [3, 30], [8, 46], [14, 40]], 5);
  sh.poly([[22, 26], [33, 30], [33, 33], [22, 32]], 6);
  render(img, sh, { 1: bx(R, 4), 2: bx(R, 5), 3: cy(R, 5), 4: bx(R, 5, { hi: 1 }), 5: bx(R, 4), 6: cH(R, 5) });
  for (let y = 1; y < 46; y++) for (let x = 1; x < 20; x++) { const p = sh.get(x, y); if ((p === 4 || p === 5) && img.a(x, y) && (x * 2 + y) % 7 < 2) img.px(x, y, R[p === 4 ? 3 : 2]); }
  for (let y = 24; y < 61; y++) for (let x = 8; x < 38; x++) if (sh.get(x, y) === 3 && (x + (y >> 3)) % 4 === 0) img.px(x, y, R[3]);
  head(img, 17, 8, R, 6, { hair: -2 });
  for (let y = 6; y < 20; y++) for (let x = 14; x < 19; x++) if (!img.a(x, y) && hash(x, y, 4) > 0.1) img.px(x, y, R[3 + (y < 12 ? 1 : 0)]);
  hand(img, 32, 27, R, 5); img.px(38, 29, R[2]);
  for (let x = 8; x < 38; x++) img.px(x, 61, R[2]); img.hline(34, 37, 53, R[7]);
  return done(img);
}
// a carved stone raven on a stone pedestal: a grey statue, not a bird
function ravenPerch() {
  const img = new Img(30, 70);
  block(img, 3, 60, 24, 10, M, 4); block(img, 6, 56, 18, 4, M, 5); block(img, 9, 26, 12, 30, M, 5); for (let y = 30; y < 54; y += 6) img.hline(10, 19, y, M[3]); block(img, 5, 22, 20, 5, M, 6); img.hline(5, 24, 22, M[7]);
  raven(img, 8, 10, false, 'stone'); veins(img, 3, 26, 24, 44, 2, 1);
  return done(img);
}
// a glazier's bench with a leaded pane laid on it, lead rolls and a grozing iron
function glazier() {
  const img = new Img(62, 62), sh = new Shape(62, 62);
  sh.rect(2, 36, 58, 4, 1); sh.rect(5, 40, 5, 22, 2); sh.rect(52, 40, 5, 22, 2); sh.rect(10, 52, 42, 3, 3);
  render(img, sh, { 1: bx(Wd, 4, { hi: 1 }), 2: cy(Wd, 3), 3: bx(Wd, 3) });
  glass(img, 8, 8, 20, 28, { arch: true, point: true, seed: 5, field: true }); glass(img, 38, 18, 14, 18, { seed: 2 });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) img.px(31 + i, 33 + j, I[2 + (j < 2 ? 1 : 0) + (i > 3 ? 1 : 0)]);
  for (let i = 0; i < 6; i++) { img.px(54 + (i & 1), 34 - i, I[3]); } img.px(53, 35, I[1]);
  return done(img);
}
// a small chest tomb: a stone chest with three quatrefoils each holding a shield, the lid inscribed and coped
function chestTomb() {
  const img = new Img(70, 40), sh = new Shape(70, 40);
  sh.rect(0, 32, 70, 8, 1); sh.rect(2, 8, 66, 24, 2); sh.rect(0, 2, 70, 7, 3);
  render(img, sh, { 1: bx(M, 4), 2: bx(M, 5), 3: bx(M, 6, { hi: 1 }) });
  for (let k = 0; k < 3; k++) { const cx = 12 + k * 23; for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const d = Math.min(Math.hypot(i - 4, j - 4), Math.hypot(i + 4, j - 4), Math.hypot(i - 4, j + 4), Math.hypot(i + 4, j + 4)); if (d < 5.2 || (Math.abs(i) < 6 && Math.abs(j) < 6)) { const e = d > 4.2 && !(Math.abs(i) < 6 && Math.abs(j) < 6); img.px(cx + 11 + i - 11 + 0, 20 + j, M[e ? 6 : 2 + (i > 2 ? 1 : 0)]); } }
    for (let j = 0; j < 8; j++) for (let i = -3; i < 4; i++) if (j < 5 || Math.abs(i) < 4 - (j - 4)) img.px(cx + i, 16 + j, E.carpet[2 + (i > 0 ? 1 : 0) + (j < 1 ? 1 : 0)]); img.vline(cx, 16, 22, G[3]); img.hline(cx - 2, cx + 2, 19, G[3]); }
  img.hline(0, 69, 2, M[7]); img.hline(0, 69, 8, M[2]); img.hline(2, 67, 31, M[3]);
  for (let x = 5; x < 66; x += 3) img.px(x, 5, M[x % 6 === 5 ? 3 : 4]);
  veins(img, 2, 8, 66, 24, 3, 3);
  return done(img);
}

export const ITEMS = [
  { k: 'cope_stand', title: 'Oxblood cope on its T-stand', at: 'floor', paint: copeStand },
  { k: 'pipe_rack', title: 'Rack of spare organ pipes', at: 'floor', paint: pipeRack },
  { k: 'sacristan_ladder', title: "Sacristan's ladder and taper snuffer", at: 'floor', paint: ladder },
  { k: 'bell_cast', title: 'Bronze bell on chocks, not yet hung', at: 'floor', paint: bellCast },
  { k: 'communion_rail', title: 'Oak communion rail with turned balusters', at: 'floor', paint: communionRail },
  { k: 'lily_urn', title: 'Lidded stone urn with a funeral wreath', at: 'floor', paint: lilyUrn },
  { k: 'kneeling_angel', title: 'Kneeling angel of white stone, praying', at: 'floor', paint: angel },
  { k: 'raven_perch', title: 'Carved stone raven on a pedestal', at: 'floor', paint: ravenPerch },
  { k: 'glazier_bench', title: "Glazier's bench with a leaded pane", at: 'floor', paint: glazier },
  { k: 'chest_tomb', title: 'Chest tomb with shields in quatrefoils', at: 'floor', paint: chestTomb },
];
