// Stacks scenery D: a cat, a bucket, a couch, a table of candles, bindery tools, paper, coal, a bell post, a lantern.
import { Img, Shape, render, idx, hash, E, Z, HP, Wd, I, CP, OL, done, block, bx, cy, cH, ba, rod, ringF, postV, beamH, rivets, hoop, OAK, BRS, BKS, bookRow, flatStack, brassH, candleIn, cord, flame, bandAt } from './_scenery_kit.mjs';

function sleepingCat() { const img = new Img(40, 20), sh = new Shape(40, 20);
  sh.rect(1, 13, 38, 6, 1); sh.ell(21, 9, 13, 6.5, 2); sh.ell(9, 10, 5.5, 4.5, 3); sh.poly([[4, 8], [6, 0], [10, 5]], 3); sh.poly([[10, 5], [13, 0], [16, 7]], 3); sh.ell(15, 14, 4, 2.2, 3); sh.curve([[32, 13], [37, 11], [36, 15], [28, 15]], 4, 2, 20);
  render(img, sh, { 1: bx(CP, 1, { hi: 1 }), 2: cy(Z.gambeson, 2), 3: ba(Z.gambeson, 2), 4: cy(Z.gambeson, 2) });
  // tabby stripes, a closed eye, the pink-grey nose, the paws tucked; a tassel at each cushion corner
  for (let x = 16; x < 33; x += 4) { img.vline(x, 4, 7, Z.gambeson[0]); img.px(x + 1, 3, Z.gambeson[0]); } for (let x = 33; x < 37; x += 2) img.px(x, 12 + (x % 4 ? 0 : 2), E.earth[1]);
  img.hline(6, 8, 9, Z.gambeson[0]); img.px(5, 11, E.hall[4]); img.hline(7, 12, 13, Z.gambeson[1]); img.px(8, 7, 0); img.px(8, 6, 0); img.px(11, 4, Z.gambeson[0]);
  img.hline(1, 38, 13, CP[3]); for (const x of [1, 38]) { img.vline(x, 17, 19, E.gold[2]); } img.hline(3, 36, 18, CP[0]);
  return done(img); }
function sandBucket() { const img = new Img(26, 30), sh = new Shape(26, 30);
  sh.poly([[3, 8], [23, 8], [21, 29], [5, 29]], 1); render(img, sh, { 1: cy(CP, 2, { tone: (x) => (x % 4 === 0 ? -1 : 0) }) });
  hoop(img, 14, 4, 22, I, 3, 2); hoop(img, 25, 5, 21, I, 3, 2); img.hline(3, 22, 8, CP[4]);
  for (let x = 4; x < 22; x++) { const h = Math.round(5 - Math.abs(x - 11) * 0.45); for (let j = 0; j < h; j++) img.px(x, 7 - j, E.hall[x > 12 ? 5 : 4]); }
  img.px(10, 2, E.hall[6]); img.px(11, 2, E.hall[6]);
  // a rope bail from two ears, a splash of white lettering stencil
  img.px(2, 10, I[4]); img.px(23, 10, I[4]); img.curve = undefined; for (let a = 0; a <= 12; a++) { const t = a / 12, x = Math.round(2 + t * 21), y = Math.round(10 - Math.sin(t * Math.PI) * 9); img.px(x, y, E.wax[t > 0.5 ? 1 : 0]); }
  img.rect(10, 17, 5, 5, E.wax[1]); img.vline(11, 18, 21, CP[1]); img.hline(11, 13, 18, CP[1]); img.hline(11, 12, 20, CP[1]); return done(img); }
function chaise() { const img = new Img(72, 40), sh = new Shape(72, 40);
  sh.rect(5, 22, 61, 6, 1); sh.curve([[5, 24], [2, 12], [8, 4], [14, 8]], 2, 4, 20); sh.rect(5, 12, 6, 12, 2); sh.rect(8, 28, 4, 12, 3); sh.rect(60, 28, 4, 12, 3); sh.rect(30, 28, 4, 12, 3); sh.rect(8, 33, 56, 1, 3);
  render(img, sh, { 1: bx(CP, 2, { hi: 1 }), 2: cy(CP, 2), 3: cy(OAK, 3) });
  for (let x = 14; x < 64; x += 6) { img.px(x, 24, CP[0]); img.px(x + 1, 24, CP[0]); } img.hline(11, 64, 22, CP[4]); img.hline(5, 65, 27, OAK[5]); img.hline(5, 65, 28, OAK[2]);
  for (let x = 10; x < 64; x += 5) img.px(x, 26, BRS[5]);
  for (let y = 5; y < 20; y += 5) img.px(7, y, CP[3]);
  img.rect(65, 14, 6, 14, OAK[3]); img.hline(65, 70, 14, OAK[5]);
  return done(img); }
function tripodTable() { const img = new Img(40, 54), sh = new Shape(40, 54), cx = 20;
  sh.rect(2, 18, 36, 3, 1); sh.turn(cx, [[21, 3], [26, 2], [30, 3.5], [34, 2], [44, 2.5]], 2); sh.poly([[19, 42], [8, 51], [4, 54], [10, 54], [21, 47]], 3); sh.poly([[22, 42], [32, 51], [36, 54], [30, 54], [20, 47]], 3);
  render(img, sh, { 1: bx(OAK, 4), 2: cy(OAK, 3), 3: cy(OAK, 3) });
  img.hline(4, 35, 20, OAK[1]);
  const w = candleIn(img, 10, 16, 8);
  img.hline(24, 34, 14, E.wax[2]); img.hline(24, 34, 15, E.carpet[3]); img.hline(24, 34, 16, E.carpet[2]); img.hline(24, 34, 17, E.carpet[1]); img.vline(24, 14, 17, E.carpet[0]);
  return { img: done(img), flames: [w] }; }
function binderyPress() { const img = new Img(44, 62), sh = new Shape(44, 62);
  sh.rect(2, 52, 40, 6, 1); sh.rect(4, 58, 6, 4, 3); sh.rect(34, 58, 6, 4, 3); sh.rect(5, 10, 5, 42, 2); sh.rect(34, 10, 5, 42, 2); sh.rect(2, 6, 40, 6, 1); sh.rect(8, 40, 28, 4, 4);
  sh.rect(20, 12, 4, 14, 5);
  render(img, sh, { 1: bx(OAK, 4), 2: cy(OAK, 3), 3: bx(OAK, 2), 4: bx(OAK, 3), 5: cy(OAK, 4) });
  // the screw's threaded neck through the head, the bar through its crown with a boxwood ball at each end
  for (let y = 12; y < 26; y += 2) { img.hline(20, 23, y, OAK[5]); img.hline(20, 23, y + 1, OAK[2]); }
  img.rect(14, 3, 16, 3, OAK[3]); img.hline(14, 29, 3, OAK[5]); for (const x of [10, 33]) { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) img.px(x + i, 4 + j, OAK[i > 0 && j < 1 ? 5 : 3]); }
  img.hline(8, 35, 4, OAK[4]);
  // the book clamped between platen and bed: boards, pages, a rope band; tying-up boards bound with cord
  for (let y = 28; y < 40; y++) for (let x = 12; x < 32; x++) img.px(x, y, y < 30 || y > 37 ? OAK[y < 30 ? 5 : 2] : E.wax[x > 26 ? 2 : x < 14 ? 0 : 1]);
  img.rect(11, 26, 22, 3, OAK[4]); img.hline(11, 32, 26, OAK[5]); for (let y = 31; y < 37; y += 2) img.hline(14, 29, y, E.wax[0]); img.rect(13, 40, 18, 1, OAK[1]);
  img.rect(5, 46, 5, 3, I[3]); img.rect(34, 46, 5, 3, I[3]); img.hline(5, 9, 46, I[5]); img.hline(34, 38, 46, I[5]);
  return done(img); }
function sewingFrame() { const img = new Img(48, 54), sh = new Shape(48, 54);
  sh.rect(2, 44, 44, 5, 1); sh.rect(6, 49, 5, 5, 2); sh.rect(37, 49, 5, 5, 2); sh.rect(8, 8, 4, 38, 3); sh.rect(36, 8, 4, 38, 3); sh.rect(5, 4, 38, 4, 4);
  render(img, sh, { 1: bx(OAK, 4), 2: bx(OAK, 3), 3: cy(OAK, 4), 4: bx(OAK, 4) });
  // the threaded screws, the cords strung from the crossbar down to the bed, and the book's gathered sections stacked, half-sewn
  for (let y = 10; y < 44; y += 2) { img.hline(8, 11, y, OAK[5]); img.hline(8, 11, y + 1, OAK[2]); img.hline(36, 39, y, OAK[5]); img.hline(36, 39, y + 1, OAK[2]); }
  for (const x of [15, 20, 25, 30, 34]) { img.vline(x, 8, 42, E.wax[1]); img.vline(x + 1, 8, 42, E.wax[0]); }
  img.rect(12, 34, 24, 8, E.wax[1]); img.hline(12, 35, 34, E.wax[2]); for (let y = 36; y < 42; y += 2) img.hline(12, 35, y, E.wax[0]);
  for (let x = 15; x < 35; x += 5) { img.vline(x, 34, 41, E.earth[2]); }
  for (const x of [12, 36]) { img.rect(x - 1, 2, 3, 3, BRS[5]); } img.hline(9, 38, 8, OAK[5]);
  img.px(31, 28, E.carpet[3]); img.vline(31, 29, 33, E.carpet[2]); img.line(28, 26, 33, 33, I[5]);
  return done(img); }
function paperReams() { const img = new Img(40, 34);
  for (const [x, y, w, h, tt] of [[2, 18, 24, 15, 4], [14, 3, 24, 15, 3], [26, 18, 12, 15, 3]]) { block(img, x, y, w, h, E.earth, tt + 1, { hi: 1 }); img.hline(x + 1, x + w - 2, y + 1, E.earth[5]);
    // kraft wrapper folded at the ends, a string tie both ways, a pasted label and a dull brown wax blob
    img.vline(x + w - 2, y + 2, y + h - 2, E.wax[0]); img.vline(x + 3, y + 2, y + h - 2, E.earth[2]); img.hline(x + 1, x + w - 3, y + h - 4, E.earth[2]);
    img.vline(x + (w >> 1), y + 1, y + h - 2, E.wax[0]); img.hline(x + 1, x + w - 3, y + (h >> 1), E.wax[0]);
    img.rect(x + 5, y + 4, 6, 4, E.wax[1]); img.hline(x + 6, x + 9, y + 5, E.earth[3]); img.hline(x + 6, x + 8, y + 7, E.earth[3]);
    img.px(x + (w >> 1), y + (h >> 1), E.earth[2]); img.px(x + (w >> 1) + 1, y + (h >> 1), E.earth[1]); }
  return done(img); }
function coalScuttle() { const img = new Img(34, 30), sh = new Shape(34, 30);
  sh.poly([[4, 10], [22, 10], [26, 6], [30, 14], [30, 26], [28, 29], [6, 29], [4, 26]], 1); sh.poly([[22, 10], [30, 14], [30, 22], [22, 20]], 2);
  render(img, sh, { 1: bx(I, 3, { hi: 1 }), 2: bx(I, 4) });
  img.hline(4, 21, 10, I[5]); for (const [x, y, r] of [[8, 8, 3], [13, 6, 4], [18, 8, 3]]) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + 1 && y + j < 10) img.px(x + i, y + j, E.stone[i > 0 && j < 0 ? 4 : i < 0 ? 1 : 2]);
  img.px(14, 3, E.stone[6]); img.px(9, 5, E.stone[5]); for (let a = 0; a < 10; a++) img.px(8 + a, 3 + (a % 2 ? 0 : 0), 0);
  img.vline(27, 16, 22, I[2]); hoop(img, 20, 4, 29, I, 2, 1); for (const x of [8, 22]) img.px(x, 22, BRS[5]);
  // a sliding handle on the back and a little shovel lying along the front
  for (let a = 0; a < 12; a++) img.px(6 + a, 17 + 0, 0); rod(img, 5, 27, 29, 27, OAK, 3, 2); img.rect(25, 25, 6, 4, I[4]);
  return done(img); }
function bellPost() { const img = new Img(34, 62), sh = new Shape(34, 62);
  sh.rect(4, 6, 5, 52, 1); sh.rect(1, 56, 11, 6, 2); sh.rect(4, 4, 24, 3, 3); sh.poly([[5, 20], [18, 8], [20, 10], [8, 24]], 3); sh.poly([[9, 38], [9, 33], [24, 7], [26, 8]], 3);
  render(img, sh, { 1: cy(OAK, 3), 2: bx(OAK, 3), 3: bx(OAK, 4) });
  // a bronze bell hung under the arm from a strap, a cord pull with a tassel, a cobweb of verdigris on its crown
  const b = new Shape(34, 62); b.turn(22, [[14, 1.5], [16, 4], [20, 5], [26, 6.5], [32, 9], [34, 9.5]], 1); b.rect(21, 7, 2, 7, 2);
  render(img, b, { 1: { R: BRS, b: 4, mode: 'cyl', hi: 1 }, 2: cy(I, 3) });
  img.hline(11, 31, 33, BRS[6]); img.hline(12, 32, 34, BRS[2]); img.vline(22, 34, 38, I[4]); img.px(22, 39, BRS[5]); img.px(21, 39, BRS[3]); img.px(23, 39, BRS[3]);
  for (let y = 18; y < 33; y++) if (hash(y, 1, 4) > 0.5) img.px(25 + (y % 3), y, E.verdigris[1]);
  cord(img, 28, 7, 28, 40, E.wax, 0, 0); for (let j = 0; j < 4; j++) { img.px(27, 41 + j, E.carpet[2]); img.px(28, 41 + j, E.carpet[3]); img.px(29, 41 + j, E.carpet[2]); }
  img.hline(7, 9, 7, OAK[5]); img.rect(0, 59, 14, 3, BRS[4]); img.hline(0, 13, 59, BRS[6]); for (const x of [2, 10]) img.px(x, 60, BRS[1]); return done(img); }
function floorLantern() { const img = new Img(30, 42), sh = new Shape(30, 42);
  sh.rect(5, 34, 20, 5, 1); sh.rect(5, 12, 3, 22, 2); sh.rect(22, 12, 3, 22, 2); sh.poly([[3, 12], [27, 12], [20, 5], [10, 5]], 3);
  render(img, sh, { 1: bx(BRS, 3), 2: cy(BRS, 4), 3: bx(BRS, 4) });
  // glass panes of amber, a candle in a cup, a conical cap with a loop ring and a smoke vent
  for (let y = 13; y < 34; y++) for (let x = 8; x < 22; x++) img.px(x, y, E.glassG[y > 28 ? 1 : x > 17 ? 2 : 2]);
  for (let y = 13; y < 24; y++) for (let x = 10; x < 20; x++) if (Math.abs(x - 15) < 4) img.px(x, y, E.glassG[3 - (Math.abs(x - 15) > 2 ? 1 : 0)]);
  img.vline(15, 13, 33, BRS[3]); img.hline(8, 21, 23, BRS[3]); const w = candleIn(img, 14, 33, 6);
  for (let j = 0; j < 7; j++) img.px(22 + 0, 14 + j * 3, BRS[6]);
  img.rect(13, 1, 4, 4, 0); for (let i = 0; i < 5; i++) { img.px(11 + i, 3 - (i === 0 || i === 4 ? 0 : 1), BRS[5]); } img.hline(12, 18, 4, BRS[6]); img.px(10, 3, BRS[4]); img.px(19, 3, BRS[3]); img.hline(10, 20, 5, BRS[6]); img.hline(3, 26, 12, BRS[6]);
  img.rect(4, 39, 22, 1, BRS[1]); return { img: done(img), flames: [[w[0], w[1] + 1]] }; }
export const ITEMS = [
  { k: 'sleeping_cat', title: 'A tabby cat asleep on a plum cushion', at: 'floor', paint: sleepingCat },
  { k: 'sand_bucket', title: 'Fire bucket of sand with a rope bail', at: 'floor', paint: sandBucket },
  { k: 'chaise', title: 'Button-tufted reading couch with a rolled end', at: 'floor', paint: chaise },
  { k: 'tripod_table', title: 'Round tripod side table with a candle and a book', at: 'floor', paint: tripodTable },
  { k: 'bindery_press', title: "Bookbinder's standing press with a book in it", at: 'floor', paint: binderyPress },
  { k: 'sewing_frame', title: "Bookbinder's sewing frame with cords and sections", at: 'floor', paint: sewingFrame },
  { k: 'paper_reams', title: 'Reams of paper wrapped in brown, sealed with wax', at: 'floor', paint: paperReams },
  { k: 'coal_scuttle', title: 'Iron coal scuttle with a shovel', at: 'floor', paint: coalScuttle },
  { k: 'bell_post', title: 'Oak post with a bronze bell on an arm and a pull cord', at: 'floor', paint: bellPost },
  { k: 'floor_lantern', title: 'Brass lantern with amber panes standing on the floor', at: 'floor', paint: floorLantern },
];
