// light fixtures: see the roster in _extras_a.mjs. Flames are the game's: each piece gives the points where they stand.
import { Img, Shape, render, BZ, VG, IR, ST, ER, DP, HL, GN, GG, GV, IC, GL, WX, FL, hash, idx, block, done, Item, rivet, P, mk, plot } from './_extras_kit.mjs';

// a wall cresset: an iron bowl of coals on a bracket arm, ember glints in the coals
function lampFurnace() {
  const img = new Img(26, 36), sh = new Shape(26, 36);
  sh.rect(0, 14, 5, 20, 1); sh.rect(4, 26, 10, 3, 2); sh.line(5, 31, 12, 27, 2, 2);
  sh.turn(14, [[17, 4], [19, 8.5], [22, 9], [25, 7], [27, 3.5]], 3); sh.rect(12, 27, 4, 2, 2);
  render(img, sh, { 1: P(IR, 3, 'box', { hi: 2 }), 2: P(IR, 3, 'box', { hi: 1 }), 3: P(IR, 3, 'cylH', { side: 0 }) });
  for (let x = 6; x < 22; x++) img.px(x, 17, IR[x > 14 ? 5 : 4]);
  for (let x = 7; x < 21; x++) { img.px(x, 14, ER[0]); img.px(x, 15, x % 5 < 3 ? ER[1] : DP[0]); img.px(x, 16, ER[1]); }
  for (const [x, y] of [[9, 14], [10, 14], [14, 13], [15, 13], [18, 14], [12, 15]]) img.px(x, y, FL[0]); for (const [x, y] of [[10, 13], [15, 12]]) img.px(x, y, FL[1]);
  for (const x of [8, 14, 20]) for (let y = 19; y < 24; y++) img.px(x, y, IR[2]);   // basket ribs
  for (let y = 15; y < 33; y += 6) { img.px(1, y, IR[5]); img.px(2, y, IR[1]); }
  return { img: done(img), flames: [[14, 12]] }; }
// a hanging lantern of bottle-green glass in a bronze cage, with a flame inside
function lanternGreen() {
  const img = new Img(22, 54);
  for (let y = 0; y < 14; y++) { const k = y % 3; img.px(11, y, IR[k === 0 ? 5 : k === 1 ? 3 : 2]); if (k === 0) { img.px(10, y, IR[3]); } } for (let x = 8; x < 15; x++) img.px(x, 0, BZ[x > 11 ? 5 : 3]);
  for (let j = 0; j < 4; j++) for (let x = 6 - j; x < 16 + j; x++) { if (x < 11 - 2 - j && false) continue; img.px(x, 14 + j, BZ[j === 0 ? 5 : x > 12 ? 5 - (j > 2 ? 1 : 0) : 3]); }
  img.px(10, 13, BZ[6]); img.px(11, 13, BZ[4]);
  for (let y = 18; y < 42; y++) for (let x = 3; x < 19; x++) { const post = x < 5 || x > 16; let c; if (post) c = BZ[x > 16 ? 5 : 3]; else { const u = (x - 5) / 11; c = GN[Math.max(1, Math.min(5, 2 + (u > 0.7 ? 1 : 0) + (u < 0.15 ? -1 : 0) + (y < 21 ? 1 : 0)))]; if (u > 0.2 && u < 0.4 && y > 22 && y < 36) c = GN[4]; if (y > 36) c = GN[Math.max(1, 2 - 0)]; } img.px(x, y, c); }
  for (let y = 25; y < 39; y++) for (let x = 10; x < 13; x++) img.px(x, y, x > 10 ? WX[2] : WX[1]); img.px(11, 24, WX[2]); img.px(11, 23, IR[1]);
  for (let x = 4; x < 18; x++) { img.px(x, 42, BZ[x > 12 ? 5 : 3]); img.px(x, 43, BZ[2]); } for (let x = 8; x < 15; x++) img.px(x, 44, BZ[2]); img.px(11, 45, BZ[3]);
  for (let x = 4; x < 18; x++) img.px(x, 18, BZ[4]);
  for (let y = 22; y < 40; y += 6) { img.px(4, y, BZ[6]); }
  // the lamp inside: a little oil font and wick under the flame
  for (let x = 8; x < 15; x++) { img.px(x, 39, BZ[x > 11 ? 6 : 4]); img.px(x, 40, BZ[2]); }
  return { img: done(img), flames: [[11, 22]] }; }
// a spirit lamp in a jar: violet liquor in a squat glass jar on an iron tripod, its mouth lit
function jarViolet() {
  const img = new Img(24, 42), sh = new Shape(24, 42);
  sh.line(12, 22, 3, 40, 1, 2); sh.line(12, 22, 21, 40, 1, 2); sh.line(12, 22, 12, 40, 1, 2); sh.rect(5, 22, 14, 2, 2);
  render(img, sh, { 1: P(IR, 3, 'cyl'), 2: P(IR, 4, 'box', { hi: 1 }) });
  for (let y = 5; y < 22; y++) { const t = (y - 5) / 16, hw = y < 9 ? 3.6 + (y - 5) * 0.8 : 7.2 + Math.sin((y - 9) / 12 * 3.14) * 1.3 - (y > 19 ? (y - 19) * 1.5 : 0); for (let x = Math.floor(12 - hw); x < 12 + hw; x++) { const u = (x + 0.5 - 12) / hw; const edge = Math.abs(u) > 0.78; let c; if (y < 9) c = u > 0.3 ? IC[4] : IC[2]; else if (edge) c = u > 0 ? IC[4] : IC[2]; else { c = GV[Math.max(0, Math.min(5, 2 + (u > 0.35 ? 1 : 0) + (u < -0.4 ? -1 : 0) - (y > 18 ? 1 : 0)))]; if (u > 0.4 && u < 0.62 && y > 11 && y < 19) c = GV[4]; } img.px(x, y, c); } }
  for (let x = 8; x < 17; x++) img.px(x, 10, GV[4]);
  for (let x = 9; x < 15; x++) { img.px(x, 4, IC[5]); } img.px(10, 3, WX[1]); img.px(11, 3, WX[2]); img.px(11, 2, IR[1]);
  for (let x = 6; x < 18; x++) img.px(x, 21, BZ[x > 12 ? 5 : 3]);
  return { img: done(img), flames: [[11, 1]] }; }
// a bar of bronze hung by a chain, three round flasks of lamp oil hanging below in rings, a wick in each neck
function chandelierFlasks() {
  const img = new Img(46, 52);
  for (let y = 0; y < 14; y++) { const k = y % 3; img.px(23, y, IR[k === 0 ? 5 : k === 1 ? 3 : 2]); if (k === 0) img.px(22, y, IR[3]); } for (let x = 20; x < 27; x++) img.px(x, 0, BZ[x > 23 ? 5 : 3]);
  for (let x = 2; x < 44; x++) { img.px(x, 14, BZ[x > 30 ? 6 : 5]); img.px(x, 15, BZ[4]); img.px(x, 16, BZ[2]); }
  for (const x of [1, 44]) { img.px(x, 13, BZ[5]); img.px(x, 14, BZ[4]); img.px(x, 15, BZ[3]); }
  for (const cx of [7, 23, 39]) {
    for (let y = 17; y < 22; y++) { img.px(cx - 2, y, IR[y % 2 ? 2 : 4]); img.px(cx + 2, y, IR[y % 2 ? 4 : 2]); }
    for (let x = cx - 3; x <= cx + 3; x++) img.px(x, 22, BZ[x > cx ? 5 : 3]);
    for (let y = 23; y < 28; y++) for (let x = cx - 2; x < cx + 2; x++) img.px(x, y, x > cx ? IC[4] : IC[2]);
    for (let y = 28; y < 44; y++) { const v = (y - 28) / 15, hw = 3 + Math.sin(Math.min(1, v * 1.1) * 1.57) * 4.6; for (let x = Math.floor(cx - hw); x < cx + hw; x++) { const u = (x + 0.5 - cx) / hw; let c = Math.abs(u) > 0.8 ? (u > 0 ? IC[4] : IC[2]) : GG[Math.max(0, Math.min(1, (u > 0.3 && y < 40 ? 1 : 0) + (y < 36 && y > 33 ? 0 : 0)))]; if (y < 31 + 0 && Math.abs(u) <= 0.8) c = IC[1]; img.px(x, y, c); } }
    img.px(cx + 2, 32, IC[5]); img.px(cx + 2, 33, IC[5]);
    img.px(cx - 1, 22, WX[1]); img.px(cx, 21, WX[2]); img.px(cx, 20, IR[1]); }
  return { img: done(img), flames: [[7, 18], [23, 18], [39, 18]] }; }
// a gas jet: a bronze pipe out of the wall plate, a tap with a T handle, a goose-neck turned up to a brass tip
function jetBracket() {
  const img = new Img(22, 34), sh = new Shape(22, 34);
  sh.rect(0, 8, 5, 24, 1); sh.rect(4, 26, 7, 4, 2); sh.rect(10, 12, 3, 16, 2); sh.rect(10, 9, 5, 4, 3);
  render(img, sh, { 1: P(BZ, 3, 'box', { hi: 2 }), 2: P(BZ, 4, 'cyl'), 3: P(BZ, 4, 'box', { hi: 2 }) });
  for (const [x, y] of [[1, 11], [1, 28]]) { img.px(x, y, BZ[6]); img.px(x + 1, y, BZ[3]); img.px(x, y + 1, BZ[2]); }
  for (let x = 4; x < 10; x++) { img.px(x, 25, BZ[5]); } img.px(5, 31, BZ[2]);
  for (let x = 6; x < 15; x++) { img.px(x, 22, BZ[x > 10 ? 6 : 4]); img.px(x, 23, BZ[2]); } img.px(8, 21, BZ[5]); img.px(8, 20, BZ[5]);   // the tap: handle across, stem up
  for (const [x, y] of [[13, 8], [14, 7], [14, 6]]) img.px(x, y, BZ[5]); img.px(13, 7, BZ[3]); img.px(15, 5, BZ[6]); img.px(14, 5, BZ[4]);
  return { img: done(img), flames: [[14, 3]] }; }
// a candle standing in a brass stick under a glass bell jar on a round base
function candleBelljar() {
  const img = new Img(26, 38);
  for (let x = 1; x < 25; x++) { img.px(x, 33, BZ[x > 14 ? 6 : 4]); } block(img, 0, 34, 26, 4, BZ, 3, { hi: 1 });
  for (let y = 5; y < 33; y++) { const top = 9, w = y < top ? 10.4 * Math.sqrt(Math.max(0, 1 - Math.pow((top - y) / 5.5, 2))) : 10.4; if (w < 1.5) continue; for (let x = Math.floor(13 - w); x < 13 + w; x++) { const u = (x + 0.5 - 13) / w, edge = Math.abs(u) > 0.8 || y < 6; img.px(x, y, edge ? (u > 0 ? IC[4] : IC[2]) : (u > 0.35 && u < 0.5 && y > 10 && y < 28 ? IC[3] : DP[1])); } }
  for (let y = 8; y < 14; y++) img.px(19, y, IC[5]);
  for (let x = 11; x < 16; x++) { img.px(x, 3, BZ[x > 13 ? 6 : 4]); img.px(x, 4, BZ[2]); } img.px(12, 2, BZ[5]); img.px(13, 2, BZ[4]); img.px(13, 1, BZ[5]);
  // the stick: foot dish, stem, socket cup; the candle stands in it
  for (let x = 6; x < 20; x++) { img.px(x, 31, BZ[x > 13 ? 5 : 3]); img.px(x, 32, BZ[2]); }
  for (let y = 25; y < 31; y++) { img.px(12, y, BZ[3]); img.px(13, y, BZ[5]); img.px(14, y, BZ[4]); }
  for (let x = 10; x < 17; x++) { img.px(x, 24, BZ[x > 13 ? 6 : 4]); } img.px(10, 25, BZ[3]); img.px(16, 25, BZ[4]);
  for (let y = 15; y < 24; y++) { img.px(12, y, WX[1]); img.px(13, y, WX[2]); img.px(14, y, WX[2]); } img.px(12, 14, WX[1]); img.px(13, 14, WX[2]); img.px(14, 14, WX[2]); img.px(14, 17, WX[1]); img.px(13, 13, IR[1]);
  return { img: done(img), flames: [[13, 11]] }; }
export const ITEMS_E = [
  Item('lamp_furnace', 'iron cresset of coals on a wall bracket', 'wall', lampFurnace), Item('lantern_green', 'hanging lantern of bottle-green glass in a bronze cage', 'ceil', lanternGreen),
  Item('jar_violet', 'violet spirit lamp in a glass jar on an iron tripod', 'floor', jarViolet), Item('chandelier_flasks', 'bronze bar on a chain hung with three oil flasks', 'ceil', chandelierFlasks),
  Item('jet_bracket', 'bronze gas jet on a wall plate with a tap', 'wall', jetBracket), Item('candle_belljar', 'candle in a brass stick under a glass bell jar', 'floor', candleBelljar),
];
