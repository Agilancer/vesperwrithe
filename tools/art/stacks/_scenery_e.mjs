// Stacks scenery E: twenty wall pieces (lamps, a clock, boards, cupboards, shelves, hooks, racks).
import { Img, Shape, render, idx, hash, E, Z, HP, Wd, I, CP, OL, done, block, bx, cy, cH, ba, rod, ringF, postV, beamH, rivets, hoop, OAK, BRS, BKS, bookRow, flatStack, brassH, candleIn, cord, flame, shade, dial, spine1, bellS, chainV, peg } from './_scenery_kit.mjs';

function wallLampArm() { const img = new Img(34, 46), sh = new Shape(34, 46);
  sh.ell(9, 38, 6, 6, 1); sh.curve([[9, 38], [9, 30], [18, 28], [22, 22]], 2, 2, 20); sh.rect(18, 20, 8, 3, 3);
  render(img, sh, { 1: ba(BRS, 4), 2: cy(BRS, 4), 3: bx(BRS, 4) });
  img.px(8, 37, BRS[6]); img.px(9, 37, BRS[6]); img.hline(6, 11, 41, BRS[2]); rivets(img, [[6, 36], [11, 36]], BRS);
  // the cup, then a green glass shade that opens downward over an amber glow
  const gs = new Shape(34, 46); gs.turn(22, [[2, 2.5], [5, 4], [10, 6], [16, 8], [20, 9]], 1); render(img, gs, { 1: { R: E.grass, b: 4, mode: 'cyl', hi: 1 } });
  for (let y = 9; y < 19; y++) for (let x = 14; x < 31; x++) if (img.a(x, y) && Math.abs(x - 22) < 2 + (y - 9) * 0.45) img.px(x, y, E.glassG[y > 15 ? 2 : 3]);
  img.hline(17, 27, 20, BRS[6]); return { img: done(img), flames: [[22, 15]] }; }
function lampHookLantern() { const img = new Img(34, 52), sh = new Shape(34, 52);
  sh.rect(4, 2, 5, 22, 1); sh.rect(8, 4, 22, 3, 2); sh.poly([[8, 22], [8, 17], [20, 7], [22, 7]], 2); sh.rect(26, 7, 2, 8, 3);
  render(img, sh, { 1: bx(I, 3), 2: bx(I, 4), 3: cy(I, 4) });
  rivets(img, [[5, 5], [5, 12], [5, 19]], I); for (let y = 16; y < 22; y++) img.px(26 + 0, y, 0);
  chainV(img, 27, 14, 20, I); for (let x = 22; x < 32; x++) img.px(x, 20, BRS[5]); img.hline(21, 32, 20, BRS[6]);
  img.rect(20, 21, 14, 18, E.glassG[2]); img.rect(23, 23, 8, 12, E.glassG[3]); img.vline(27, 21, 38, BRS[3]); img.hline(20, 33, 28, BRS[3]);
  for (let x = 20; x < 34; x++) { img.px(x, 21, BRS[6]); img.px(x, 38, BRS[3]); } img.vline(20, 21, 38, BRS[3]); img.vline(33, 21, 38, BRS[5]);
  img.hline(22, 31, 39, BRS[2]); img.rect(26, 40, 2, 2, BRS[3]); for (let k = 0; k < 4; k++) img.hline(22 + k, 31 - k, 18 + 0 - 0 + 0, BRS[5] * 0 + 0);
  const w = candleIn(img, 26, 38, 6); return { img: done(img), flames: [[w[0], w[1]]] }; }
function doubleSconce() { const img = new Img(44, 40), sh = new Shape(44, 40);
  sh.poly([[16, 4], [28, 4], [30, 16], [22, 24], [14, 16]], 1); sh.curve([[22, 20], [10, 22], [6, 16], [6, 12]], 2, 2, 20); sh.curve([[22, 20], [34, 22], [38, 16], [38, 12]], 2, 2, 20); sh.rect(20, 24, 5, 12, 2);
  render(img, sh, { 1: bx(OAK, 3, { hi: 1 }), 2: cy(BRS, 4) });
  block(img, 17, 6, 10, 8, BRS, 4, { hi: 1 }); img.px(21, 9, BRS[6]); img.px(22, 9, BRS[6]); img.vline(21, 10, 12, BRS[2]);
  const fl = []; for (const x of [6, 38]) { img.hline(x - 3, x + 3, 12, BRS[5]); img.hline(x - 2, x + 3, 13, BRS[3]); fl.push(candleIn(img, x - 1, 12, 9)); }
  img.hline(17, 27, 36, BRS[5]); img.hline(18, 26, 37, BRS[3]); return { img: done(img), flames: fl }; }
function wallClock() { const img = new Img(36, 66), sh = new Shape(36, 66);
  sh.rect(6, 12, 24, 28, 1); sh.curve([[6, 14], [8, 4], [18, 1], [28, 4], [30, 14]], 2, 3, 20);
  render(img, sh, { 1: bx(OAK, 4, { hi: 1 }), 2: cy(OAK, 4) });
  dial(img, 18, 24, 10);
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; img.px(Math.round(18 + Math.sin(a) * 7), Math.round(24 - Math.cos(a) * 7), E.earth[1]); }
  img.line(18, 24, 18, 17, E.earth[0]); img.line(18, 24, 23, 27, E.earth[0]); img.px(18, 24, BRS[5]);
  // the bell at the crown that strikes the hour, two chain weights of brass on their pulleys, a pendulum bob behind a slot
  img.px(18, 3, BRS[6]); img.px(17, 4, BRS[4]); img.px(19, 4, BRS[4]); img.rect(15, 5, 7, 3, BRS[4]); img.px(18, 8, BRS[6]);
  chainV(img, 10, 40, 56, I); chainV(img, 26, 40, 50, I); block(img, 7, 56, 7, 9, BRS, 3); block(img, 23, 50, 7, 9, BRS, 3);
  img.rect(6, 40, 24, 3, OAK[3]); img.hline(6, 29, 40, OAK[5]); return done(img); }
function barometer() { const img = new Img(20, 66), sh = new Shape(20, 66);
  sh.rect(4, 8, 12, 50, 1); sh.poly([[2, 8], [18, 8], [16, 2], [10, 0], [4, 2]], 2); sh.ell(10, 60, 5, 5, 3);
  render(img, sh, { 1: bx(OAK, 3, { hi: 1 }), 2: bx(OAK, 4), 3: ba(BRS, 4) });
  img.rect(6, 12, 8, 36, E.wax[1]); img.vline(13, 12, 47, E.wax[2]); for (let y = 13; y < 47; y += 3) { img.hline(6, y % 6 === 1 ? 10 : 8, y, E.earth[3]); }
  img.vline(9, 12, 47, E.glass[2]); img.vline(10, 30, 47, E.iron[4]); img.vline(9, 30, 47, E.iron[2]);
  img.px(10, 28, BRS[6]); for (let y = 49; y < 55; y++) { img.px(8, y, OAK[1]); } img.hline(6, 13, 48, BRS[5]); img.hline(5, 14, 56, BRS[5]); img.px(10, 60, E.glass[4]); return done(img); }
function ladderHung() { const img = new Img(70, 22), sh = new Shape(70, 22);
  render(img, sh, {}); postV; for (let x = 1; x < 69; x++) { for (const y of [3, 15]) { img.px(x, y, OAK[5]); img.px(x, y + 1, OAK[4]); img.px(x, y + 2, OAK[3]); img.px(x, y + 3, OAK[1]); } }
  for (let x = 8; x < 68; x += 15) { for (let y = 6; y < 15; y++) { img.px(x, y, OAK[5]); img.px(x + 1, y, OAK[3]); } img.px(x, 4, BRS[5]); img.px(x, 17, BRS[5]); }
  for (const x of [18, 56]) { img.rect(x, 19, 3, 3, I[3]); img.vline(x, 19, 21, I[5]); img.hline(x - 3, x + 5, 21, I[4]); img.vline(x - 3, 17, 21, I[4]); img.vline(x + 5, 17, 21, I[4]); img.px(x - 3, 16, I[5]); img.px(x + 5, 16, I[5]); }
  return done(img); }
function mapRollsPegs() { const img = new Img(66, 38), sh = new Shape(66, 38);
  sh.rect(2, 20, 62, 5, 1); sh.rect(2, 32, 62, 5, 1); for (const x of [6, 18, 30, 42, 54]) { sh.rect(x, 25, 3, 5, 2); sh.rect(x, 37, 3, 0, 2); }
  render(img, sh, { 1: bx(OAK, 4), 2: cy(OAK, 3) });
  // three rolled charts lying across the pegs: parchment spiral ends, tape, a wax seal
  for (const [y, x0, x1, tape] of [[6, 4, 56, 1], [12, 10, 62, 2], [26, 8, 58, 3]]) { for (let j = 0; j < 6; j++) for (let x = x0; x < x1; x++) img.px(x, y + j, E.wax[j < 1 ? 2 : j > 4 ? 0 : 1 + (j === 2 ? 0 : 0)]);
    for (const e of [x0, x1 - 1]) { img.vline(e, y + 1, y + 4, E.wax[0]); img.px(e === x0 ? e + 1 : e - 1, y + 2, E.earth[3]); img.px(e === x0 ? e + 1 : e - 1, y + 3, E.earth[3]); }
    for (let x = x0 + 8 + tape * 4; x < x1 - 6; x += 22) { img.vline(x, y, y + 5, E.carpet[2]); img.vline(x + 1, y, y + 5, E.carpet[3]); } img.rect(x0 + 14 + tape * 5, y + 1, 3, 3, E.carpet[3]); }
  return done(img); }
function noticeBoard() { const img = new Img(50, 62), sh = new Shape(50, 62);
  sh.rect(1, 1, 48, 60, 1); render(img, sh, { 1: bx(OAK, 4, { hi: 1 }) });
  for (let y = 5; y < 57; y++) for (let x = 5; x < 45; x++) img.px(x, y, E.earth[3 + (hash(x >> 1, y >> 1, 2) > 0.7 ? 1 : 0) - (hash(x >> 2, y >> 2, 8) > 0.8 ? 1 : 0)]);
  img.hline(5, 44, 5, E.earth[1]); img.vline(5, 5, 56, E.earth[1]);
  const notes = [[7, 8, 12, 14, 0], [22, 7, 10, 10, 1], [33, 12, 10, 16, 2], [8, 26, 14, 10, 1], [25, 22, 6, 6, 0], [24, 32, 14, 12, 2], [8, 40, 10, 12, 0], [20, 46, 12, 8, 1]];
  for (const [x, y, w, h, t] of notes) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, E.wax[t === 2 ? 2 : j === 0 || i === w - 1 ? 2 : 1]); img.hline(x, x + w - 1, y + h - 1, E.wax[0]); for (let j = 3; j < h - 2; j += 2) img.hline(x + 1, x + w - 3 - ((j * 7) % 3), y + j, E.earth[3]); img.px(x + (w >> 1), y, E.carpet[3]); img.px(x + (w >> 1), y + 1, E.carpet[2]); }
  img.line(8, 54, 42, 50, E.carpet[2]); return done(img); }
function sectionPlaque() { const img = new Img(44, 20), sh = new Shape(44, 20);
  sh.rect(1, 1, 42, 18, 1); render(img, sh, { 1: bx(OAK, 3, { hi: 1 }) });
  block(img, 4, 4, 36, 12, BRS, 4, { hi: 1 });
  // an engraved numeral IV and a small open-book sign
  // an engraved numeral IV (the I with serifs, the V as two strokes) between two rules, and a small book sign
  img.rect(14, 7, 3, 1, BRS[1]); img.rect(14, 12, 3, 1, BRS[1]); img.rect(15, 8, 1, 4, BRS[1]);
  for (let k = 0; k < 5; k++) { img.px(21 + k, 7 + k, BRS[1]); img.px(30 - k, 7 + k, BRS[1]); } img.px(21, 7, BRS[1]); img.px(30, 7, BRS[1]);
  img.rect(8, 9, 3, 3, BRS[2]); img.vline(9, 9, 11, BRS[5]); img.rect(34, 9, 4, 3, BRS[2]); img.vline(35, 9, 11, BRS[5]);
  rivets(img, [[5, 5], [37, 5], [5, 13], [37, 13]], BRS); return done(img); }
function keyCupboard() { const img = new Img(36, 46), sh = new Shape(36, 46);
  sh.rect(2, 4, 32, 40, 1); sh.poly([[0, 4], [36, 4], [32, 0], [4, 0]], 2); render(img, sh, { 1: bx(OAK, 3, { hi: 1 }), 2: bx(OAK, 4) });
  img.rect(6, 8, 24, 32, E.deep[1]); img.rect(6, 8, 24, 1, E.deep[0]);
  // two rows of hooks, brass keys with bow and bit, one tagged in red
  for (const y of [12, 28]) { img.hline(7, 28, y, OAK[3]); for (let x = 9; x < 28; x += 5) { img.vline(x, y + 1, y + 4, BRS[4]); img.rect(x - 1, y + 5, 3, 3, BRS[5]); img.px(x, y + 6, E.deep[1]); img.vline(x, y + 8, y + 12, BRS[4]); img.px(x + 1, y + 11, BRS[3]); img.px(x + 1, y + 12, BRS[3]); } }
  img.rect(15, 20, 3, 4, E.carpet[3]);
  for (let k = 0; k < 4; k++) { img.px(26 - k * 0, 9 + k, E.glass[3]); img.px(10 + k, 9 + k, E.glass[2]); }
  img.vline(5, 7, 40, OAK[5]); img.vline(30, 7, 40, OAK[2]); img.hline(5, 30, 40, OAK[1]); img.rect(32, 20, 2, 5, BRS[5]); img.hline(4, 32, 7, OAK[5]); return done(img); }
function bookSlot() { const img = new Img(34, 28), sh = new Shape(34, 28);
  sh.rect(1, 1, 32, 26, 1); render(img, sh, { 1: bx(OAK, 3, { hi: 1 }) });
  block(img, 5, 5, 24, 9, BRS, 4, { hi: 1 }); img.rect(8, 8, 18, 3, E.deep[0]); img.hline(8, 25, 11, BRS[2]); img.rect(15, 15, 4, 2, BRS[5]);
  rivets(img, [[6, 6], [26, 6]], BRS); img.rect(8, 18, 18, 7, E.wax[1]); img.hline(8, 25, 18, E.wax[2]); for (let x = 10; x < 24; x += 4) img.hline(x, x + 2, 21, E.earth[3]); img.hline(10, 22, 23, E.earth[3]);
  img.px(7, 18, BRS[5]); img.px(26, 18, BRS[5]); return done(img); }
function foldShelf() { const img = new Img(58, 40), sh = new Shape(58, 40);
  sh.rect(1, 2, 4, 36, 1); sh.rect(5, 18, 50, 4, 2); sh.poly([[5, 36], [5, 30], [36, 22], [38, 22], [8, 36]], 3);
  render(img, sh, { 1: bx(OAK, 3, { hi: 1 }), 2: bx(OAK, 4), 3: bx(OAK, 3) });
  img.hline(5, 54, 18, OAK[5]); for (const y of [4, 28]) { img.rect(2, y, 6, 3, I[3]); img.px(3, y + 1, I[5]); } chainV(img, 50, 4, 18, I); img.rect(48, 3, 4, 2, I[3]);
  // on the lowered flap: a letter, an inkpot and a quill
  img.rect(8, 15, 16, 3, E.wax[1]); img.hline(8, 23, 15, E.wax[2]); img.rect(30, 12, 6, 6, I[2]); img.hline(30, 35, 12, I[5]); img.px(34, 8, E.wax[2]); rod(img, 33, 12, 41, 3, E.wax, 1, 1);
  for (let k = 0; k < 4; k++) img.hline(40 + k, 43 + k, 3 + k, E.wax[1 + (k % 2)]); return done(img); }
function quillBoard() { const img = new Img(46, 40), sh = new Shape(46, 40);
  sh.rect(1, 1, 44, 38, 1); render(img, sh, { 1: bx(OAK, 3, { hi: 1 }) });
  img.rect(4, 4, 38, 20, E.earth[2]); img.hline(4, 41, 4, E.earth[1]);
  // leather loops each holding a goose quill, feathers leaning out; below on pegs a pair of spectacles and a penknife
  for (let k = 0; k < 6; k++) { const x = 7 + k * 6; rod(img, x, 22, x + (k % 3) - 1, 5, E.wax, 1, 1); img.px(x + (k % 3) - 1, 4, E.wax[2]); for (let j = 0; j < 8; j++) { img.px(x + (k % 3) - 2, 6 + j, E.wax[(j + k) % 3 ? 1 : 0]); img.px(x + (k % 3), 6 + j, E.wax[j % 2 ? 1 : 2]); } img.hline(x - 1, x + 2, 16, Z.boot[3]); img.hline(x - 1, x + 2, 17, Z.boot[1]); }
  img.hline(4, 41, 24, OAK[5]); peg(img, 10, 30, OAK, 3); peg(img, 28, 30, OAK, 3);
  ringF(img, 8, 36, 2, I, 4, 1); ringF(img, 13, 36, 2, I, 4, 1); img.hline(10, 11, 35, I[4]); rod(img, 28, 32, 28, 38, I, 3, 1); img.rect(27, 38, 3, 1, OAK[4]); return done(img); }
function bellSpring() { const img = new Img(30, 60), sh = new Shape(30, 60);
  sh.rect(6, 2, 4, 24, 1); sh.poly([[8, 4], [12, 4], [24, 10], [22, 12]], 1); render(img, sh, { 1: bx(BRS, 4, { hi: 1 }) });
  // a coiled spring of iron wire from the arm to a small hand bell, a pull-cord looped off to the side
  for (let y = 12; y < 30; y++) { const x = 21 + Math.round(Math.sin(y * 1.1) * 2); img.px(x, y, I[y % 2 ? 4 : 3]); }
  const b = new Shape(30, 60); b.turn(21, [[30, 2], [32, 4], [38, 5.5], [44, 8], [47, 9]], 1); render(img, b, { 1: { R: BRS, b: 4, mode: 'cyl', hi: 1 } });
  img.hline(12, 30, 47, BRS[6]); img.vline(21, 47, 50, I[4]); img.rect(20, 50, 3, 3, BRS[4]); cord(img, 8, 20, 6, 52, E.wax, 0, 3); for (let j = 0; j < 5; j++) { img.px(5, 53 + j, E.carpet[2]); img.px(6, 53 + j, E.carpet[3]); img.px(7, 53 + j, E.carpet[2]); }
  img.hline(4, 11, 25, BRS[6]); return done(img); }
function coatHooks() { const img = new Img(58, 54), sh = new Shape(58, 54);
  sh.rect(1, 4, 56, 6, 1); for (const x of [6, 17, 28, 39, 50]) sh.rect(x, 10, 3, 7, 2); render(img, sh, { 1: bx(OAK, 4, { hi: 1 }), 2: cy(OAK, 3) });
  for (const x of [6, 17, 28, 39, 50]) { img.px(x, 17, OAK[5]); img.px(x + 1, 17, OAK[5]); img.px(x + 2, 17, OAK[3]); }
  for (const x of [17, 28, 39]) { img.rect(x, 16, 3, 3, BRS[5]); img.px(x + 1, 19, BRS[6]); img.px(x + 2, 19, BRS[3]); img.px(x + 1, 20, BRS[4]); }
  // a dark scholar's cloak on two pegs and a long wool scarf on a third, folds in three tones
  const cl = (x0, x1, y0, y1, R, b) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const f = Math.sin((x - x0) / 3.2 + Math.sin(y / 9) * 0.6); img.px(x, y, idx(R, b + (f > 0.5 ? 1 : f < -0.5 ? -1 : 0) + (y < y0 + 2 ? 1 : 0))); } };
  cl(15, 32, 12, 50, E.deep, 2); for (let x = 15; x < 32; x++) if (hash(x, 3, 9) > 0.5) img.px(x, 49, 0);
  cl(37, 44, 12, 34, E.carpet, 1); for (let y = 12; y < 34; y += 5) img.hline(37, 43, y, E.gold[1]); for (let x = 37; x < 44; x++) img.px(x, 34, E.gold[1]);
  img.hline(15, 31, 12, E.deep[4]); return done(img); }
function scrollCubbies() { const img = new Img(60, 60), sh = new Shape(60, 60);
  sh.rect(1, 1, 58, 58, 1); render(img, sh, { 1: bx(OAK, 3, { hi: 1 }) });
  img.rect(4, 4, 52, 52, OAK[0]);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const cx = 11 + c * 13 + ((r % 2) ? 6 : 0), cyy = 11 + r * 13; if (cx > 52) continue; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (Math.abs(i) + Math.abs(j) <= 5) { const d = Math.abs(i) + Math.abs(j); img.px(cx + i, cyy + j, d === 5 ? OAK[i - j > 3 ? 5 : 3] : OAK[0]); }
    const k = hash(r, c, 3); if (k < 0.7) { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) img.px(cx + i, cyy + j, E.wax[i > 0 && j < 1 ? 2 : i < 0 ? 0 : 1]); img.px(cx, cyy, E.earth[2]); img.px(cx + 1, cyy, E.earth[3]); if (k < 0.3) img.hline(cx - 2, cx + 2, cyy + 1, E.carpet[3]); } }
  img.hline(4, 55, 4, OAK[5]); return done(img); }
function nicheHead() { const img = new Img(34, 54), sh = new Shape(34, 54), S = E.stone;
  sh.rect(2, 12, 30, 40, 1); sh.curve([[2, 16], [3, 6], [17, 1], [31, 6], [32, 16]], 1, 3, 20); sh.rect(6, 46, 22, 5, 2); sh.poly([[8, 51], [26, 51], [22, 54], [12, 54]], 2);
  render(img, sh, { 1: bx(S, 3), 2: bx(S, 4) });
  for (let y = 9; y < 46; y++) for (let x = 6; x < 28; x++) { const top = 9 + (x < 10 ? 6 : x < 14 ? 2 : x > 24 ? 6 : x > 20 ? 2 : 0) * 0 + Math.round(Math.max(0, 8 - Math.sqrt(Math.max(0, 11 * 11 - (x + 0.5 - 17) ** 2)) * 0.9)); if (y >= top + 2) img.px(x, y, S[y < 20 ? 0 : 1]); }
  // a philosopher's head: bald dome, brow, sunk eyes, long beard; carved from the same grey stone
  const hd = new Shape(34, 54); hd.ell(17, 28, 7, 8.5, 1); hd.poly([[11, 30], [24, 30], [22, 44], [17, 47], [12, 44]], 2); render(img, hd, { 1: ba(S, 5), 2: cy(S, 5) });
  img.hline(12, 15, 27, S[1]); img.hline(19, 22, 27, S[1]); img.px(13, 28, S[2]); img.px(20, 28, S[2]); img.vline(17, 28, 32, S[7]); img.px(16, 32, S[3]); img.hline(13, 21, 24, S[7]);
  for (let y = 34; y < 45; y += 3) { img.hline(14 + (y > 40 ? 1 : 0), 20 - (y > 40 ? 1 : 0), y, S[3]); }
  img.hline(6, 27, 46, S[6]); img.hline(6, 27, 47, S[2]); return done(img); }
function pointingHand() { const img = new Img(52, 22), sh = new Shape(52, 22);
  sh.rect(1, 5, 6, 12, 1); sh.rect(7, 8, 4, 7, 2); sh.ell(16, 11, 8, 6.5, 3); sh.poly([[19, 8], [48, 9], [50, 10], [48, 12], [19, 13]], 4); for (const x of [22, 27, 32]) sh.ell(x, 15.5, 3.3, 2.8, 3); sh.poly([[10, 6], [19, 3], [26, 4], [24, 8], [14, 9]], 3);
  render(img, sh, { 1: bx(OAK, 3, { hi: 1 }), 2: cy(OAK, 3), 3: ba(OAK, 4), 4: cH(OAK, 4) });
  // the lace cuff in a pale band, a ring on the second finger, nail on the index, knuckle creases between the curled fingers
  img.vline(7, 6, 16, E.wax[0]); img.vline(6, 6, 16, E.wax[1]); img.vline(5, 6, 16, E.wax[2]); img.hline(21, 48, 11, OAK[1]); img.vline(19, 9, 12, OAK[1]); img.hline(1, 6, 5, E.wax[2]);
  for (const x of [24, 29]) img.vline(x, 13, 17, OAK[1]); img.hline(20, 34, 13, OAK[1]); img.hline(45, 49, 10, OAK[5]); img.px(18, 6, OAK[1]); img.px(19, 7, OAK[1]);
  img.px(1, 3, I[4]); img.px(2, 2, I[4]); img.px(3, 3, I[4]); img.px(2, 4, I[3]); return done(img); }
function wallCandleShelf() { const img = new Img(46, 40), sh = new Shape(46, 40);
  sh.rect(3, 22, 40, 3, 1); sh.poly([[4, 25], [4, 38], [10, 25]], 2); sh.poly([[42, 25], [42, 38], [36, 25]], 2);
  render(img, sh, { 1: bx(OAK, 4), 2: bx(OAK, 3) });
  block(img, 8, 6, 30, 14, BRS, 3); for (let y = 7; y < 19; y++) for (let x = 9; x < 37; x++) if ((x + y) % 7 === 0) img.px(x, y, BRS[4]);
  const fl = []; for (const x of [10, 22, 33]) { img.hline(x - 2, x + 4, 22, BRS[5]); fl.push(candleIn(img, x, 21, 7 + (x % 3))); img.hline(x - 3, x + 4, 22, BRS[6]); img.hline(x - 3, x + 4, 23, BRS[4]); img.hline(x - 2, x + 3, 24, BRS[2]); }
  for (let j = 0; j < 4; j++) img.px(14, 20 + j, E.wax[2]); return { img: done(img), flames: fl }; }
function ledgerRail() { const img = new Img(62, 64), sh = new Shape(62, 64);
  sh.rect(2, 2, 58, 4, 1); sh.rect(5, 6, 3, 8, 2); sh.rect(54, 6, 3, 8, 2); render(img, sh, { 1: bx(OAK, 4), 2: bx(OAK, 3) });
  for (const [x, w, h, set] of [[8, 14, 52, 0], [26, 14, 44, 1], [44, 12, 56, 2]]) { rod(img, x + 1, 8, x + w - 2, 8, OAK, 3, 2); chainV(img, x + 2, 6, 8, I); const R = [E.wax, E.wax, E.wax][set];
    for (let y = 10; y < 10 + h; y++) for (let i = 0; i < w; i++) img.px(x + i, y, i === (w >> 1) ? E.wax[0] : i < 2 ? E.wax[0] : E.wax[hash(i >> 1, y >> 2, set) > 0.82 ? 0 : 1 + (i > w - 3 ? 0 : 0)]);
    for (let y = 14; y < 8 + h; y += 3) { img.hline(x + 2, x + (w >> 1) - 2, y, E.earth[3]); img.hline(x + (w >> 1) + 2, x + w - 3, y + 1, E.earth[3]); } img.hline(x, x + w - 1, 10, E.wax[2]); img.hline(x, x + w - 1, 9 + h, E.wax[0]); }
  return done(img); }
export const ITEMS = [
  { k: 'wall_lamp_arm', title: 'Brass wall arm with a green glass shade and flame', at: 'wall', paint: wallLampArm },
  { k: 'lamp_hook_lantern', title: 'Iron wall crook with a hung amber lantern', at: 'wall', paint: lampHookLantern },
  { k: 'double_sconce', title: 'Oak shield with two brass candle arms', at: 'wall', paint: doubleSconce },
  { k: 'wall_clock', title: 'Weight-driven wall clock with a bell at the crown', at: 'wall', paint: wallClock },
  { k: 'barometer', title: 'Oak stick barometer with a brass cistern', at: 'wall', paint: barometer },
  { k: 'ladder_hung', title: 'Short oak ladder hung on two iron brackets', at: 'wall', paint: ladderHung },
  { k: 'map_rolls_pegs', title: 'Rolled charts lying on a peg rail', at: 'wall', paint: mapRollsPegs },
  { k: 'notice_board', title: 'Cork board of pinned notes and a ribbon', at: 'wall', paint: noticeBoard },
  { k: 'section_plaque', title: 'Brass shelf-section plaque engraved IV', at: 'wall', paint: sectionPlaque },
  { k: 'key_cupboard', title: 'Glazed key cupboard with hooks and brass keys', at: 'wall', paint: keyCupboard },
  { k: 'book_slot', title: 'Returns slot with a brass flap and a label card', at: 'wall', paint: bookSlot },
  { k: 'fold_shelf', title: 'Lowered writing shelf on a chain, with ink and letter', at: 'wall', paint: foldShelf },
  { k: 'quill_board', title: 'Board of leather quill loops, spectacles and penknife', at: 'wall', paint: quillBoard },
  { k: 'bell_spring', title: 'Servant bell on a coiled spring and cord', at: 'wall', paint: bellSpring },
  { k: 'coat_hooks', title: 'Peg rail with a cloak and a striped scarf', at: 'wall', paint: coatHooks },
  { k: 'scroll_cubbies', title: 'Diamond-lattice cubbies of rolled scrolls', at: 'wall', paint: scrollCubbies },
  { k: 'niche_head', title: 'Arched niche with a grey stone philosopher head', at: 'wall', paint: nicheHead },
  { k: 'pointing_hand', title: 'Carved wooden pointing hand sign', at: 'wall', paint: pointingHand },
  { k: 'wall_candle_shelf', title: 'Candle shelf with three candles before a brass reflector', at: 'wall', paint: wallCandleShelf },
  { k: 'ledger_rail', title: 'Oak rail with three newspaper-sheet hangers', at: 'wall', paint: ledgerRail },
];
