// Chapel scenery, part D: the chandler's rack, a bell on its hoist, crosses, a yew, a hand-bier, the seven-branched stand, a mourner.
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, W, I, Wd, CP, done, up, dn, bx, cy, cH, ba, mk, block, chainV, chainS, cord, rod, cloth, stamp, planks, postV, beamH, oak, head, hand, cup, taper, ST, HL, WX, lily, raven, GLS, GLR, GLG, glass, veins, bellS, bellG, ringF, linen, GS, LF, moss } from './_scenery_kit.mjs';

// a chandler's rack: two posts and a rail from which dipped tapers hang in pairs over a pot of melted wax
function chandler() {
  const img = new Img(60, 62), sh = new Shape(60, 62);
  sh.rect(2, 4, 4, 58, 1); sh.rect(54, 4, 4, 58, 1); sh.rect(1, 3, 58, 4, 2); sh.rect(1, 58, 8, 4, 3); sh.rect(51, 58, 8, 4, 3);
  render(img, sh, { 1: cy(Wd, 3), 2: bx(Wd, 4, { hi: 1 }), 3: bx(Wd, 2) });
  for (let k = 0; k < 9; k++) { const x = 9 + k * 5.2 | 0, len = 22 + ((k * 7) % 5); img.hline(x, x + 3, 9, Wd[2]); for (const dx of [0, 3]) for (let j = 0; j < len; j++) { const w = 1 + (j > len - 8 ? 1 : 0); img.px(x + dx, 10 + j, WX[1 + (j % 11 > 7 ? 1 : 0)]); if (w > 1) img.px(x + dx + (dx ? 1 : -1), 10 + j, WX[1]); } }
  // the pot of wax, on an iron tripod, with a dipping ladle
  stamp(img, ['.cccccccccc.', 'cWWWWWWWWWWc', 'cddddddddddc', 'cddddddddddc', '.cddddddddc.', '..cccccccc..'], { c: I[3], W: WX[2], d: I[2] }, 24, 44);
  for (const x of [26, 33]) img.vline(x, 50, 58, I[1]);
  img.line(40, 46, 52, 36, Wd[3]); img.px(53, 35, Wd[4]);
  return done(img);
}
// a bell on its hoist: a sheer of three oak legs with an iron block, a chain and the new bell lifted a hand's breadth off the floor
function hoist() {
  const img = new Img(66, 100), sh = new Shape(66, 100);
  sh.line(6, 99, 30, 8, 1, 4); sh.line(60, 99, 34, 8, 1, 4); sh.line(34, 99, 32, 8, 2, 3); sh.rect(12, 74, 42, 3, 3); sh.rect(26, 4, 10, 6, 4);
  sh.turn(33, [[58, 2.5], [60, 6], [66, 7], [76, 9], [84, 12], [92, 16], [96, 18]], 5);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(Wd, 2), 3: bx(Wd, 4), 4: bx(I, 3), 5: cy(BZ, 3) });
  chainV(img, 33, 10, 58, I); for (let x = 17; x < 50; x++) if (img.a(x, 88)) img.px(x, 88, BZ[2]);
  block(img, 29, 10, 9, 5, I, 4); ringF(img, 33, 16, 3, I, 4, 1);
  for (let x = 24; x < 43; x++) if (img.a(x, 71)) img.px(x, 71, BZ[5]); for (let y = 78; y < 84; y++) img.px(34, y, BZ[2]);
  for (let x = 20; x < 46; x++) if (img.a(x, 95)) img.px(x, 95, BZ[x > 34 ? 6 : 3]);
  for (const y of [28, 52]) { const t = (y - 8) / 91; }
  return done(img);
}
// a ewer on a stone stand: a shallow basin on a drum, a brass jug beside it
function ewerStand() {
  const img = new Img(40, 60), sh = new Shape(40, 60);
  sh.rect(4, 54, 32, 6, 1); sh.turn(20, [[30, 6], [34, 8], [40, 6.5], [50, 7], [54, 11]], 2); sh.turn(20, [[24, 13], [28, 14], [30, 12]], 3);
  sh.turn(29, [[14, 3], [16, 4], [22, 5.5], [28, 5]], 4); sh.poly([[22, 14], [26, 13], [27, 15], [22, 16]], 5);
  render(img, sh, { 1: bx(M, 5), 2: cy(M, 5), 3: cy(M, 5), 4: cy(BZ, 4), 5: bx(BZ, 4) });
  img.hline(8, 32, 24, E.glass[4]); img.hline(10, 30, 25, E.glass[3]); img.hline(23, 29, 24, E.glass[5]); for (const y of [38, 46]) for (let x = 14; x < 27; x++) if (img.a(x, y)) img.px(x, y, M[x > 21 ? 7 : 3]);
  for (let j = 0; j < 8; j++) img.px(35 - (j > 4 ? 1 : 0), 15 + j, BZ[3 + (j & 1)]); img.px(25, 10, BZ[6]);
  veins(img, 4, 30, 32, 24, 3, 1);
  return done(img);
}
// a ringed grave cross: a stone cross with a nimbus ring at the crossing, lily-flared arms, on two steps
function graveCross() {
  const img = new Img(46, 90), sh = new Shape(46, 90);
  sh.rect(2, 84, 42, 6, 1); sh.rect(8, 78, 30, 6, 2); sh.rect(19, 24, 8, 54, 3); sh.rect(8, 28, 30, 7, 3); sh.rect(19, 4, 8, 22, 3);
  sh.poly([[2, 26], [8, 28], [8, 36], [2, 38]], 4); sh.poly([[44, 26], [38, 28], [38, 36], [44, 38]], 4); sh.poly([[18, 0], [28, 0], [27, 6], [19, 6]], 4);
  render(img, sh, { 1: bx(M, 4), 2: bx(M, 5), 3: bx(M, 5), 4: bx(M, 5) });
  ringF(img, 23, 31, 13, M, 5, 3); for (let i = 0; i < 4; i++) img.px(23 + [-12, 12, 0, 0][i], 31 + [0, 0, -12, 12][i], M[7]);
  for (let y = 40; y < 74; y += 5) { img.px(23, y, M[3]); img.px(22, y + 1, M[3]); } img.hline(20, 25, 60, M[2]); img.hline(20, 25, 61, M[6]);
  for (let y = 8; y < 24; y += 4) img.px(23, y, M[2]);
  veins(img, 19, 4, 8, 74, 3, 2); moss(img, 2, 70, 42, 20, 7, 0.9);
  return done(img);
}
// a yew in a tub: a clipped cone of dark layered foliage with a few red arils, in a hooped half-barrel
function yewTub() {
  const img = new Img(50, 82), sh = new Shape(50, 82);
  sh.turn(25, [[58, 17], [60, 19], [70, 20], [82, 17]], 1);
  render(img, sh, { 1: cy(Wd, 3) });
  for (const y of [61, 78]) for (let x = 7; x < 43; x++) if (img.a(x, y)) img.px(x, y, I[x > 28 ? 4 : 2]); img.hline(8, 42, 58, Wd[5]);
  img.vline(25, 40, 58, E.bark[3]); img.vline(26, 40, 58, E.bark[4]);
  for (let j = 0; j < 58; j++) { const v = j / 58, hw = 3 + v * 20, layer = Math.floor(j / 8), sc = ((j % 8) / 8);
    for (let i = -Math.round(hw + (j % 8 > 5 ? 2 : 0)); i <= Math.round(hw + (j % 8 > 5 ? 2 : 0)); i++) { const u = (i + hw) / (2 * hw), n = hash(i + 40, j, 3);
      img.px(25 + i, 2 + j, idx(LF, (u > 0.65 ? 3 : u < 0.2 ? 0 : 1) + (j % 8 < 2 ? 1 : 0) - (j % 8 > 6 ? 1 : 0) + (n > 0.9 ? 1 : 0))); } }
  for (const [x, y] of [[20, 24], [30, 36], [16, 44], [33, 48], [25, 14]]) { img.px(x, y, E.carpet[4]); img.px(x + 1, y, E.carpet[5]); img.px(x - 1, y + 1, E.carpet[3]); img.px(x, y + 1, E.carpet[4]); img.px(x + 1, y + 1, E.carpet[3]); img.px(x, y - 1, E.carpet[3]); }
  for (let x = 8; x < 42; x++) img.px(x, 59, GS[x % 4 ? 2 : 3]);
  return done(img);
}
// a hand-bier: a cart for the dead, one big spoked wheel, a coffin under a black pall edged oxblood, the pushing rail
function handBier() {
  const img = new Img(72, 56), sh = new Shape(72, 56);
  sh.rect(6, 34, 52, 4, 1); sh.rect(56, 28, 4, 8, 2); sh.line(58, 30, 70, 26, 3, 2); sh.line(58, 36, 71, 40, 3, 1); sh.rect(8, 38, 4, 6, 2);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(Wd, 2), 3: cy(Wd, 4) });
  cloth(img, 8, 14, 48, 22, Z.hair, 2, { tails: 'flat', per: 8, trim: E.carpet });
  for (let x = 10; x < 56; x++) { img.px(x, 35, E.carpet[2]); } img.vline(32, 16, 28, E.carpet[3]); img.hline(26, 38, 20, E.carpet[3]);
  for (let y = 14; y < 17; y++) img.hline(8, 55, y, Z.hair[y === 14 ? 2 : 1]);
  // the wheel: felloe, spokes, hub, axle
  const cx = 30, cyy = 42; ringF(img, cx, cyy, 13, Wd, 3, 3); ringF(img, cx, cyy, 10, I, 3, 1);
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; img.line(cx, cyy, cx + Math.round(Math.cos(a) * 10), cyy + Math.round(Math.sin(a) * 10), Wd[4 - (k & 1)]); }
  for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j < 6) img.px(cx + i, cyy + j, i - j > 0 ? I[5] : I[3]); img.px(cx, cyy, I[1]);
  for (let x = 63; x < 71; x += 3) img.px(x, 27 - Math.round((x - 63) / 2), Wd[5]);
  return done(img);
}
// a seven-branched candlestand of bronze: a stem on a tripod foot, three scrolled arms each side, a cup and taper on every one
function sevenBranch() {
  const img = new Img(66, 108), sh = new Shape(66, 108), fl = [];
  sh.poly([[3, 108], [28, 96], [38, 96], [63, 108], [58, 108], [34, 100], [8, 108]], 1); sh.turn(33, [[46, 2.2], [56, 2.8], [64, 3.5], [72, 2.4], [80, 3.2], [94, 2.5], [98, 6]], 2); sh.ell(33, 50, 3.5, 2.5, 3);
  render(img, sh, { 1: bx(BZ, 3), 2: cy(BZ, 3), 3: ba(BZ, 4) });
  for (const [dx, yb, top] of [[8, 74, 40], [17, 64, 34], [26, 54, 30]]) for (const sgn of [-1, 1]) {
    const s2 = new Shape(66, 108); s2.curve([[33, yb + 8], [33 + sgn * dx * 0.6, yb + 8], [33 + sgn * dx * 1.1, yb + 2], [33 + sgn * (dx + 2), top + 8]], 1, 2); render(img, s2, { 1: cy(BZ, 4) });
    const x = 33 + sgn * (dx + 2); cup(img, x, top + 6, 7, BZ, 4); }
  const tops = [[33, 40], [11, 40], [55, 40], [16, 34], [50, 34], [7, 30], [59, 30]];
  for (const [x, y] of [[33, 46], [19, 40], [47, 40], [10, 36], [56, 36], [3, 30], [63, 30]]) {}
  const pts = [[33, 46], [33 - 10, 42], [33 + 10, 42], [33 - 19, 36], [33 + 19, 36], [33 - 28, 30], [33 + 28, 30]];
  for (const [x, y] of pts) { for (let j = 0; j < 12; j++) { img.px(x - 1, y - 3 - j, WX[1]); img.px(x, y - 3 - j, WX[2]); img.px(x + 1, y - 3 - j, WX[1]); } img.px(x, y - 16, I[1]); fl.push([x, y - 17]); }
  return { img: done(img), flames: fl };
}
// a mourning figure: a veiled woman in stone, her head bowed and a hand held to her face, on a low plinth
function mourner() {
  const img = new Img(44, 86), sh = new Shape(44, 86), R = M;
  sh.rect(2, 74, 40, 12, 1); sh.rect(5, 70, 34, 4, 2); sh.poly([[14, 22], [26, 20], [32, 40], [35, 70], [9, 70], [12, 40]], 3); sh.poly([[26, 28], [34, 34], [31, 40], [24, 34]], 4);
  render(img, sh, { 1: bx(R, 4), 2: bx(R, 5), 3: cy(R, 5), 4: cH(R, 5) });
  for (let y = 22; y < 70; y++) for (let x = 9; x < 36; x++) if (sh.get(x, y) === 3 && (x + (y >> 3) * 3) % 5 === 0) img.px(x, y, R[3]);
  // the bowed head: veil over the crown and down the back, the face turned down toward the right hand
  for (let y = 6; y < 36; y++) for (let x = 8; x < 20; x++) { const hw = y < 12 ? 4 + (y - 6) * 0.6 : y < 24 ? 8 : 8 - (y - 24) * 0.45; if (Math.abs(x - 14) < hw * 0.9 && x < 18 + (y < 12 ? 0 : 0)) img.px(x, y, R[3 + (x > 14 ? 1 : 0) - (y > 28 ? 1 : 0) + ((x + y) % 5 === 0 ? -1 : 0)]); }
  head(img, 15, 11, R, 6, { hair: -2 }); img.hline(15, 20, 10, R[3]); img.hline(14, 21, 9, R[4]);
  hand(img, 27, 17, R, 5); img.line(25, 19, 30, 33, R[5]); img.line(26, 19, 31, 33, R[4]);
  for (let j = 0; j < 4; j++) img.px(8 + j, 36 + j * 4, R[2]);
  for (let x = 6; x < 38; x++) img.px(x, 70, R[7]); img.hline(10, 34, 66, R[2]);
  img.px(26, 18, M[7]);
  return done(img);
}
// oak steps: a portable flight of three treads and risers on cut stringers, for the sacristan and the lamp-trimmer
function steps() {
  const img = new Img(50, 44);
  for (let k = 0; k < 3; k++) { const x = 2 + k * 14, y = 32 - k * 12; block(img, x, y, 46 - k * 14 + 0, 3, Wd, 5); block(img, x, y + 3, 46 - k * 14, 9 + (k === 0 ? 0 : 0), Wd, 3);
    for (let i = x + 2; i < 46; i += 6) img.vline(i, y + 4, y + 10, Wd[2]); }
  block(img, 2, 40, 46, 4, Wd, 2); for (let k = 0; k < 3; k++) img.vline(2 + k * 14, 32 - k * 12 + 3, 43, Wd[1]);
  return done(img);
}
// a yard lantern: a black iron post with a scrolled arm and a glazed lantern burning inside a hood
function yardLantern() {
  const img = new Img(40, 104), sh = new Shape(40, 104), fl = [];
  sh.poly([[3, 104], [9, 96], [15, 96], [21, 104], [18, 104], [12, 98], [6, 104]], 1); sh.rect(9, 18, 4, 80, 2); sh.rect(8, 16, 6, 3, 3);
  sh.curve([[11, 20], [15, 12], [24, 8], [30, 12]], 3, 2); sh.rect(27, 12, 6, 2, 3);
  render(img, sh, { 1: bx(I, 3), 2: cy(I, 3), 3: bx(I, 4) });
  block(img, 23, 14, 14, 3, I, 2); for (let y = 18; y < 34; y++) for (let x = 24; x < 36; x++) img.px(x, y, E.glassG[x > 31 ? 3 : 2 - (y < 20 ? 0 : 0)]);
  for (const x of [23, 29, 35]) img.vline(x, 17, 34, I[3]); img.hline(23, 36, 25, I[2]); block(img, 22, 34, 15, 3, I, 3);
  stamp(img, ['.....bb.....', '...bbBBbb...', '..bbBBBBbb..'], { b: I[2], B: I[4] }, 24, 9);
  for (let j = 0; j < 6; j++) { img.px(30, 32 - j, E.flame[3]); img.px(29, 32 - j, E.flame[2]); } fl.push([30, 22]);
  for (let y = 40; y < 90; y += 14) { img.px(9, y, I[4]); img.px(12, y + 1, I[1]); }
  return { img: done(img), flames: fl };
}

export const ITEMS = [
  { k: 'chandler_rack', title: "Chandler's rack of dipped tapers over a wax pot", at: 'floor', paint: chandler },
  { k: 'bell_hoist', title: 'Oak sheer with chain block and a new bell', at: 'floor', paint: hoist },
  { k: 'ewer_stand', title: 'Stone basin stand with a brass ewer', at: 'floor', paint: ewerStand },
  { k: 'grave_cross', title: 'Ringed stone grave cross on two steps', at: 'floor', paint: graveCross },
  { k: 'yew_tub', title: 'Clipped yew in a hooped tub', at: 'floor', paint: yewTub },
  { k: 'hand_bier', title: 'Hand-bier with a black pall and one wheel', at: 'floor', paint: handBier },
  { k: 'seven_branch', title: 'Seven-branched bronze candlestand', at: 'floor', paint: sevenBranch },
  { k: 'mourner_statue', title: 'Veiled mourner of stone, hand at her face', at: 'floor', paint: mourner },
  { k: 'oak_steps', title: 'Portable oak steps, three treads', at: 'floor', paint: steps },
  { k: 'yard_lantern', title: 'Iron lamp post with a glazed lantern', at: 'floor', paint: yardLantern },
];
