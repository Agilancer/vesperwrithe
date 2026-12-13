// light fixtures: see the roster in _extras_a.mjs. Flames are the game's: each piece gives the points where they stand.
import { Img, Shape, render, M, BZ, VG, GR, WD, WX, IR, E, idx, hash, cylTone, dimBronze, mk, bx, cy, cH, ba, Item, done, lerp, outline } from './_extras_kit.mjs';
const BR = (img, x, y, w, h, b = 4) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, BZ[Math.max(0, Math.min(6, b + (j === 0 ? 2 : i === w - 1 ? 1 : 0) - (j === h - 1 ? 1 : i === 0 ? 1 : 0)))]); };
const OLB = BZ[0];

// a wall torch: a pitch-soaked, rope-wrapped head on a wooden shaft, held in a bronze ring on a bracket
function torch() {
  const img = new Img(22, 44), EA = E.earth;
  // bracket: back plate with a rosette boss, an arm running out, a curl and a diagonal brace to the ring
  BR(img, 0, 22, 4, 18, 4); img.px(1, 30, BZ[6]); img.px(1, 24, BZ[6]); img.px(1, 37, BZ[6]);
  for (let i = 4; i < 12; i++) { img.px(i, 31, BZ[5]); img.px(i, 32, BZ[4]); img.px(i, 33, BZ[2]); }
  for (let k = 0; k < 8; k++) { img.px(4 + k, 38 - k, BZ[3]); img.px(5 + k, 38 - k, BZ[4]); }
  img.px(3, 38, BZ[2]);
  // the ring (a collar round the shaft)
  for (let i = 8; i < 15; i++) { img.px(i, 28, BZ[i > 11 ? 6 : 4]); img.px(i, 29, BZ[i > 11 ? 5 : 3]); img.px(i, 30, BZ[2]); }
  // the wooden shaft, a little inclined away from the wall
  for (let j = 0; j < 26; j++) { const x = 11 + Math.floor((26 - j) / 13); for (let i = 0; i < 3; i++) img.px(x + i, 15 + j, WD[i === 0 ? 2 : i === 1 ? 3 : 4]); }
  // the head: wrapped rope and pitch, bulging to the middle, tar glossing on the lit side
  const hx = 12.5, hy = 8.5; for (let y = 0; y < 17; y++) for (let x = 6; x < 21; x++) { const u = (x + 0.5 - hx) / 5.2, v = (y + 0.5 - hy) / 8.3; if (u * u * (1 + 0.22 * v) + v * v > 1) continue;
    const band = (y + (x > 12 ? 0 : 1)) % 4 === 0; let t = band ? 3 : 1 + (u > 0.3 ? 1 : 0) - (u < -0.5 ? 1 : 0); img.px(x, y, band ? WD[2 + (u > 0.3 ? 1 : 0)] : EA[Math.max(0, t)]); }
  for (const [x, y] of [[16, 3], [16, 4], [15, 6], [16, 9]]) img.px(x, y, IR[4]); img.px(10, 14, EA[1]); img.px(10, 15, EA[1]); img.px(15, 16, EA[2]); img.px(15, 17, EA[2]);   // tar runs
  for (let x = 9; x < 17; x++) img.px(x, 14, WD[1]);
  outline(img, OLB, {});
  return { img, flames: [[12, 2]] }; }

// a standing brazier: a bronze bowl on a tripod, heaped with red coals, flames above
function brazier() {
  const W = 36, H = 62, img = new Img(W, H), sh = new Shape(W, H);
  sh.turn(18, [[22, 15], [23, 15], [25, 13], [29, 9], [31, 4], [32, 1.5]], 1);
  sh.rect(15, 32, 6, 6, 2); sh.line(18, 36, 5, 61, 3, 2); sh.line(18, 36, 31, 61, 3, 2); sh.line(18, 36, 18, 60, 4, 3);
  sh.rect(8, 50, 20, 2, 5);
  render(img, sh, { 1: cy(BZ, 4), 2: cy(BZ, 4), 3: bx(BZ, 4, { hi: 1 }), 4: cy(BZ, 3), 5: cH(BZ, 4) });
  for (const [x, y] of [[3, 59], [4, 60], [5, 61], [31, 59], [30, 60], [29, 61]]) img.px(x, y, BZ[3]);   // claw feet
  for (let y = 22; y < 28; y++) { img.px(5 + ((y - 22) >> 1), y, BZ[6]); }
  img.hline(3, 33, 22, BZ[6]); img.hline(4, 32, 23, BZ[2]);
  for (let x = 7; x < 30; x += 4) { img.px(x, 25, BZ[6]); img.px(x + 1, 26, BZ[1]); }
  // handles: two rings on staples
  for (const x of [1, 33]) for (let a = 0; a < 20; a++) { const t = a / 20 * 6.283; img.px(Math.round(x + Math.cos(t) * 2), Math.round(27 + Math.sin(t) * 2.5), BZ[Math.cos(t) - Math.sin(t) > 0.6 ? 6 : 3]); }
  // the coals, heaped above the rim: dark crusted lumps with red heat in the cracks
  for (let x = 5; x < 32; x++) { const h = Math.round(5 - Math.pow(Math.abs(x - 18) / 13.5, 2) * 5 + hash(x >> 1, 4) * 2); for (let j = 0; j < h; j++) { const y = 21 - j, q = hash(x >> 1, y >> 1, 3), c = q < 0.45 ? E.earth[3] : q < 0.8 ? E.flame[0] : E.flame[1]; img.px(x, y, j === h - 1 ? E.earth[3] : c); } }
  for (const [x, y] of [[12, 18], [20, 16], [25, 19], [16, 20]]) { img.px(x, y, E.flame[2]); img.px(x + 1, y, E.flame[1]); }
  outline(img, OLB, {});
  return { img, flames: [[12, 14], [18, 11], [24, 14]] }; }

// a lantern hung on the hook of a wall arm: bronze cage with glass, a candle burning inside
function lantern() {
  const W = 26, H = 50, img = new Img(W, H);
  BR(img, 0, 2, 4, 22, 4); for (const y of [4, 21]) img.px(1, y, BZ[6]);
  for (let i = 4; i < 20; i++) { img.px(i, 5, BZ[5]); img.px(i, 6, BZ[4]); img.px(i, 7, BZ[2]); }
  for (let k = 0; k < 3; k++) { img.px(5 + k * 4, 8, BZ[3]); }
  img.px(20, 6, BZ[5]); img.px(21, 7, BZ[4]); img.px(21, 8, BZ[4]); img.px(20, 9, BZ[3]); img.px(19, 9, BZ[3]);                          // the hook's curl
  for (let j = 0; j < 3; j++) { img.px(19, 10 + j, IR[3]); img.px(19 + (j & 1), 10 + j, IR[3 + (j & 1)]); }                          // chain links
  // the lantern: cap with ring, a glass cage of four posts, base plate and foot
  for (let j = 0; j < 4; j++) for (let i = 0; i < 12 - j * 2 + 0; i++) img.px(14 + i + j - 0, 13 + j, BZ[j === 0 ? 6 : i > 6 ? 5 : 3]); 
  const gx = 14, gy = 17; for (let j = 0; j < 19; j++) for (let i = 0; i < 12; i++) { const post = i < 2 || i > 9, mid = j === 9; let c; if (post) c = BZ[i > 9 ? 5 : 3]; else c = E.gold[Math.max(1, Math.min(5, 2 + (i > 6 ? 1 : 0) + (j > 5 && j < 14 ? 1 : 0) - (j > 15 ? 1 : 0)))]; if (mid && !post) c = BZ[4]; img.px(gx + i, gy + j, c); }
  for (let i = 2; i < 10; i++) img.px(gx + i, gy + 18, BZ[2]);
  for (let j = 0; j < 4; j++) { img.px(gx + 10, gy + 4 + j, E.gold[5]); }
  for (let i = 0; i < 12; i++) { img.px(gx + i, gy + 19, BZ[i > 6 ? 5 : 3]); img.px(gx + i, gy + 20, BZ[2]); } img.px(gx + 5, gy + 21, BZ[3]); img.px(gx + 6, gy + 21, BZ[4]); img.px(gx + 5, gy + 22, BZ[2]);
  // the candle standing on a pricket inside, seen through the glass
  for (let j = 0; j < 5; j++) { img.px(gx + 5, gy + 13 + j, WX[1]); img.px(gx + 6, gy + 13 + j, WX[2]); } img.px(gx + 5, gy + 12, WX[1]); img.px(gx + 6, gy + 11, IR[1]);
  outline(img, OLB, {});
  return { img: dimBronze(img), flames: [[gx + 6, gy + 10]] }; }

// a candle sconce: a bronze back plate cut as a lily, an S-arm, a drip pan and a socket, the candle standing in it
function sconce() {
  const img = new Img(20, 36);
  for (let j = 0; j < 22; j++) { const w = j < 3 ? 2 + j : j > 17 ? 6 - (j - 17) : 5; for (let i = 0; i < w; i++) img.px(1 + i + (j < 3 ? 3 - j : 0), 6 + j, BZ[j === 0 || i === w - 1 && false ? 6 : i > w - 3 ? 5 : i === 0 ? 2 : 4 - (j > 16 ? 1 : 0)]); }
  for (const [x, y] of [[4, 12], [4, 21]]) { img.px(x, y, BZ[6]); img.px(x + 1, y + 1, BZ[1]); }
  for (let k = 0; k < 9; k++) { const x = 6 + k, y = 21 + Math.round(Math.sin(k / 8 * 3.14) * -3); img.px(x, y, BZ[5]); img.px(x, y + 1, BZ[3]); img.px(x, y + 2, BZ[2]); }
  for (let i = 0; i < 11; i++) { const y = 21 + (i < 2 || i > 8 ? 0 : 1); img.px(8 + i, 20 - (i < 2 || i > 8 ? 0 : 0) + 1, BZ[i > 6 ? 6 : i > 3 ? 5 : 3]); img.px(8 + i, 22, BZ[2]); if (i > 1 && i < 9) img.px(8 + i, 21, BZ[i > 6 ? 5 : 4]); }
  for (const x of [9, 17]) { img.px(x, 20, BZ[5]); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { if ((j === 0 && (i === 0 || i === 5)) ) continue; img.px(11 + i, 15 + j, BZ[i > 3 ? 6 : i < 1 ? 2 : j === 3 ? 3 : 4]); }
  for (let j = 0; j < 9; j++) { img.px(13, 6 + j, WX[1]); img.px(14, 6 + j, WX[2]); img.px(15, 6 + j, WX[2]); } img.px(13, 6, WX[2]);
  img.px(15, 7, WX[1]); img.px(16, 9, WX[1]); img.px(16, 10, WX[2]); img.px(14, 5, IR[1]);
  outline(img, OLB, {});
  return { img, flames: [[14, 4]] }; }

// a garden lamp: a fluted bronze standard on a stepped foot, a ladder bar, and a glass lamp under a bell-shaped hood
function lampGarden() {
  const W = 26, H = 96, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(5, 90, 16, 6, 1); sh.rect(7, 86, 12, 4, 2); sh.turn(13, [[44, 2.6], [76, 2.6], [78, 4.4], [80, 4.4], [82, 3], [86, 3.4], [86, 5]], 3);
  sh.rect(2, 40, 22, 2, 4); sh.ell(2, 41, 2, 2.2, 5); sh.ell(23, 41, 2, 2.2, 5);
  render(img, sh, { 1: bx(BZ, 3, { hi: 1 }), 2: bx(BZ, 4), 3: cy(BZ, 3), 4: cH(BZ, 3), 5: ba(BZ, 4) });
  for (let y = 50; y < 76; y += 6) { img.px(11, y, BZ[1]); img.px(13, y + 1, BZ[1]); }
  // the lamp: bell-shaped hood above, glass body, base plate
  const bell = ['.....XX.....', '....XXXX....', '...XXXXXX...', '..XXXXXXXX..', '..XXXXXXXX..', '.XXXXXXXXXX.', 'XXXXXXXXXXXX']; bell.forEach((r, j) => { for (let i = 0; i < 12; i++) if (r[i] === 'X') img.px(7 + i, 12 + j, BZ[j === 6 ? 2 : i > 7 ? 5 : i < 3 ? 2 : 4]); }); img.px(13, 11, BZ[6]); img.px(12, 10, BZ[5]);
  for (let j = 0; j < 14; j++) for (let i = 0; i < 12; i++) { const post = i < 1 || i > 10; img.px(7 + i, 19 + j, post ? BZ[i > 10 ? 5 : 2] : E.gold[Math.max(1, Math.min(5, 2 + (i > 6 ? 1 : 0) + (j > 3 && j < 10 ? 1 : 0)))]); }
  for (let i = 0; i < 12; i++) { img.px(7 + i, 33, BZ[i > 7 ? 5 : 3]); img.px(7 + i, 34, BZ[2]); } for (let j = 35; j < 44; j++) img.px(13, j, BZ[3]);
  for (let j = 0; j < 5; j++) { img.px(12, 28 + j, WX[1]); img.px(13, 28 + j, WX[2]); } img.px(12, 27, WX[1]); img.px(13, 26, IR[1]);
  for (let x = 7; x < 19; x++) for (let j = 0; j < 2; j++) if (hash(x, j, 8) > 0.4) img.px(x, 95 - j, GR[3]);
  for (const [x, len] of [[9, 8], [15, 5]]) for (let j = 0; j < len; j++) img.px(x, 37 + 0 + j + 8, VG[1 + (j & 1)]);
  outline(img, OLB, {});
  return { img: dimBronze(img), flames: [[13, 25]] }; }

// a votive tray: a bronze tray on four feet holding two ranks of red glass cups, each with its own wick
function votive() {
  const img = new Img(34, 20), fl = [];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 32; i++) img.px(1 + i, 12 + j, BZ[j === 0 ? 6 : i > 28 ? 4 : j === 2 ? 2 : 4]);
  for (const x of [3, 27]) for (let j = 0; j < 4; j++) { img.px(x, 15 + j, BZ[3]); img.px(x + 1, 15 + j, BZ[4]); } img.px(2, 19, BZ[3]); img.px(5, 19, BZ[4]); img.px(26, 19, BZ[3]); img.px(29, 19, BZ[4]);
  for (let i = 0; i < 26; i++) img.px(4 + i, 11, E.hall[3 + (hash(i >> 1, 2) > 0.5 ? 1 : 0)]);                      // sand
  for (let k = 0; k < 5; k++) { const x = 4 + k * 5, y = 6; for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) { if (j === 4 && (i === 0 || i === 3)) continue; img.px(x + i, y + j, E.carpet[Math.max(0, Math.min(5, 2 + (i > 1 ? 1 : 0) + (j < 2 ? 1 : 0) - (j > 3 ? 1 : 0)))]); }
    img.px(x + 1, y - 1, WX[2]); img.px(x + 2, y, E.carpet[4]); fl.push([x + 1, y - 2]); }
  outline(img, OLB, {});
  return { img, flames: fl.map(([x, y]) => [x, y + 0]) }; }

export const ITEMS_E = [
  Item('torch_pitch', 'wall torch: a rope-wrapped pitch head on a bronze bracket', 'wall', torch), Item('brazier_coals', 'standing bronze brazier heaped with coals', 'floor', brazier),
  Item('lantern_hook', 'lantern hung from a wall hook', 'wall', lantern), Item('sconce_candle', 'lily-plate sconce with a candle in its socket', 'wall', sconce),
  Item('lamp_garden', 'garden lamp standard with a bell-hooded lamp', 'floor', lampGarden), Item('votive_tray', 'votive tray of red glass cups', 'floor', votive),
];
