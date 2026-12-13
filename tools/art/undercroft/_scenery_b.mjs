// Undercroft scenery, part B: the larder floor: sacks, bins, crocks, cheeses, the butcher's stump, barrows.
import { Img, Shape, render, idx, hash, cylTone, E, Z, Wd, I, Ea, W, G, BR, GB, CP, Lt, St, DP, FL, GS, done, bx, cy, cH, ba, block, cask, caskH, bottle, crock, sack, rope, ringF, rod, rivets, hoop, woven, beamH, postV, hand, leg, boards, band, nail, mug, staved, cheese, ham, strawHeap, brick } from './_scenery_kit.mjs';
import { P } from './_scenery_a.mjs';

// three sacks of grain heaped: two standing side by side, one slumped across them
function grainSacks() {
  const img = new Img(48, 40);
  sack(img, 12, 39, 19, 27, { seed: 2 }); sack(img, 33, 39, 20, 25, { seed: 6, R: Z.gambeson, b: 2 });
  const top = new Img(48, 40); // the slumped one: a pillow-shaped sack lying on top
  for (let j = 0; j < 12; j++) for (let i = 0; i < 30; i++) { const u = (i + 0.5) / 30 * 2 - 1, v = (j + 0.5) / 12 * 2 - 1; if (u * u * 0.85 + v * v * v * v > 1) continue; let t = 2 + (u > 0.4 ? 1 : u < -0.5 ? -1 : 0) + (v < -0.4 ? 1 : v > 0.6 ? -1 : 0); if (hash(i >> 2, j >> 2, 4) > 0.76) t += v > 0 ? -1 : 1; img.px(9 + i, 6 + j, idx(Z.ragB, t)); }
  for (let j = 5; j < 18; j++) img.px(8, j, Z.ragB[1]);
  return done(img);
}
// a tall sack propped against the wall, belly full, neck tied with cord
function sackTall() { const img = new Img(26, 44); sack(img, 13, 43, 22, 42, { lean: 0.8, seed: 9, R: Z.gambeson, b: 2 }); for (let j = 18; j < 38; j += 6) for (let x = 6; x < 20; x++) if (img.a(x, j) && hash(x, j, 3) > 0.7) img.px(x, j, Z.gambeson[1]); return done(img); }
// a flour bin: a lidded oak box, lid lifted a hand, a wooden scoop on the lid, flour dust on its rim
function flourBin() {
  const img = new Img(44, 36), sh = new Shape(44, 36);
  sh.rect(2, 12, 40, 22, 1); sh.poly([[1, 6], [42, 6], [43, 12], [0, 12]], 2); sh.rect(5, 34, 5, 2, 3); sh.rect(34, 34, 5, 2, 3);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(Wd, 4), 3: bx(Wd, 2) });
  for (let x = 4; x < 42; x += 8) { for (let y = 13; y < 33; y++) img.px(x, y, Wd[2]); }
  for (let y = 15; y < 30; y += 7) for (let x = 3; x < 41; x++) if (x % 8 !== 4) img.px(x, y, Wd[x > 22 ? 4 : 3]);
  band(img, 2, 18, 40, 3, I, 3); rivets(img, [[5, 19], [20, 19], [36, 19]]);
  for (let x = 5; x < 40; x += 4) img.px(x, 9, Wd[5]); img.hline(10, 30, 7, W[2]);                  // flour dust along the lid edge
  for (let x = 3; x < 12; x++) img.px(x, 12, W[x % 2 ? 1 : 2]); for (let y = 13; y < 17; y++) img.px(4, y, W[1]);
  block(img, 28, 3, 10, 3, Wd, 4); img.hline(36, 40, 4, Wd[5]); block(img, 36, 1, 4, 5, Wd, 4);  // the scoop on the lid
  return done(img);
}
// a salt barrel: an open cask heaped with white-grey salt, a wooden scoop standing in it
function saltBarrel() {
  const img = new Img(30, 42);
  for (let x = 4; x < 26; x++) { const e = Math.abs((x - 15) / 11), top = 3 + Math.round(e * e * 6); for (let y = top; y < 9; y++) img.px(x, y, W[x > 17 ? 2 : x > 10 ? 1 : 0]); if (hash(x, 1) > 0.6) img.px(x, top, W[2]); }
  cask(img, 15, 8, 40, 10, 12, { hoops: [0.1, 0.4, 0.88], seed: 11, b: 2 });
  for (let j = 9; j < 36; j += 1) if (hash(j, 7) > 0.74) { const x = 10 + Math.floor(hash(j, 8) * 10); img.px(x, j, W[1]); }      // salt crust weeping down the staves
  rod(img, 21, 3, 24, 22, Wd, 4, 2); block(img, 19, 22, 8, 1, Wd, 5);
  return done(img);
}
// a pickling crock: salt-glazed, a round board and a river stone weighing the vegetables under the brine
function pickleCrock() {
  const img = new Img(32, 42), sh = crock(img, 16, 12, 28, 13, { R: Ea, b: 4 });
  for (let x = 6; x < 26; x++) img.px(x, 12, Wd[4 + (x > 18 ? 1 : 0)]);
  block(img, 6, 11, 20, 2, Wd, 4);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) { const u = (i - 5.5) / 6, v = (j - 5) / 4.5; if (u * u + v * v > 1) continue; img.px(10 + i, 3 + j, idx(St, 3 + (u > 0.3 && v < 0 ? 2 : u < -0.4 ? -1 : 0) + (v > 0.4 ? -1 : 0))); }
  img.px(13, 14, E.water[3]); for (let x = 4; x < 9; x++) img.px(x, 20, Wd[2]);
  hoop(img, 22, 4, 28, Ea, 3, 1);
  return done(img);
}
// two stoneware crocks of different height, linen tied over the mouths with cord
function crockPair() {
  const img = new Img(40, 38);
  crock(img, 11, 12, 25, 9, { R: Ea, b: 3 }); crock(img, 28, 4, 33, 11, { R: E.hall, b: 3 });
  for (const [cx, y, hw] of [[11, 10, 7], [28, 2, 8]]) { for (let x = cx - hw; x < cx + hw; x++) { const e = Math.abs(x - cx) / hw; const yy = y + Math.round(e * e * 2); for (let j = yy; j < y + 6; j++) img.px(x, j, GB[(x + j) % 5 < 2 ? 3 : 2 + (x > cx ? 1 : 0)]); } for (let x = cx - hw; x < cx + hw; x++) img.px(x, y + 6, Lt[3 + (x > cx ? 1 : 0)]); for (let j = y + 7; j < y + 11; j++) { img.px(cx - hw + 1, j, GB[2]); img.px(cx + hw - 2, j, GB[3]); } }
  return done(img);
}
// the butcher's chopping stump: a ring-grained oak log, cleaver and a boning knife stuck in it
function stump() {
  const img = new Img(34, 38), sh = new Shape(34, 38);
  sh.rect(3, 8, 28, 28, 1); sh.poly([[1, 36], [3, 32], [31, 32], [33, 36], [33, 38], [1, 38]], 1);
  render(img, sh, { 1: cy(Wd, 3, { hi: 2 }) });
  for (let y = 9; y < 32; y += 1) if (hash(y, 2) > 0.7) { const x = 6 + Math.floor(hash(y, 5) * 20); img.px(x, y, Wd[1]); img.px(x, y + 1, Wd[1]); }
  for (let x = 3; x < 31; x++) { img.px(x, 8, Wd[5]); img.px(x, 9, Wd[4]); } for (let x = 6; x < 29; x += 3) img.px(x, 10, E.carpet[1 + (x % 2)]); // the top: stained
  for (let x = 6; x < 26; x++) img.px(x, 8, hash(x, 4) > 0.7 ? CP[1] : Wd[4]);
  // cleaver: a big blade with a hole, wooden handle, driven into the block
  for (let j = 0; j < 10; j++) for (let i = 0; i < 12; i++) img.px(7 + i, 0 + j, I[0]);
  for (let j = 0; j < 10; j++) for (let i = 0; i < 12; i++) { const k = I[3 + (j < 2 ? 2 : j < 4 ? 1 : j > 8 ? -1 : 0)]; img.px(7 + i, j, j > 7 && i > 9 ? I[1] : k); }
  img.px(10, 3, DP[0]); img.px(11, 3, DP[0]); img.hline(7, 18, 9, I[5]);
  block(img, 18, 3, 11, 3, Wd, 3); img.hline(18, 28, 3, Wd[5]); img.px(21, 4, I[5]); img.px(26, 4, I[5]);
  return done(img);
}
// a salting trough: a hollowed oak trough heaped with salt, two sides of bacon and a ham buried in it
function saltingTrough() {
  const img = new Img(58, 30), sh = new Shape(58, 30);
  sh.poly([[1, 14], [57, 14], [53, 28], [5, 28]], 1); sh.rect(5, 28, 8, 2, 2); sh.rect(45, 28, 8, 2, 2);
  render(img, sh, { 1: cH(Wd, 3), 2: bx(Wd, 2) });
  for (let x = 8; x < 51; x += 11) for (let y = 16; y < 27; y++) img.px(x, y, Wd[1]);
  for (let x = 3; x < 55; x++) { const e = Math.abs((x - 29) / 27), top = 6 + Math.round(e * e * 8); for (let y = top; y < 15; y++) img.px(x, y, W[x > 36 ? 2 : x > 18 ? 1 : 0]); }
  // two sides of bacon and a ham pressing out of the salt
  for (let j = 0; j < 8; j++) for (let i = 0; i < 18; i++) { const t = j < 2 ? 2 : j < 5 ? 1 : 3; if (i < 3 && j > 5) continue; img.px(8 + i, 2 + j + (i > 12 ? 1 : 0), j === 0 ? Z.gut[3] : j % 3 === 2 ? W[2] : idx(Z.gut, t)); }
  for (let j = 0; j < 10; j++) for (let i = 0; i < 16; i++) { const u = (i - 7.5) / 8.5, v = (j - 5) / 5.5; if (u * u + v * v > 1) continue; img.px(32 + i, 3 + j, idx(Wd, 2 + (u > 0.3 ? 1 : 0) + (v < -0.3 ? 1 : 0))); }
  for (let x = 0; x < 58; x++) { img.px(x, 14, Wd[5]); } img.hline(1, 56, 15, Wd[4]);
  return done(img);
}
// four cheese wheels in a stack: different rinds, one cut, a cheese wire with two toggles hung over the top wheel
function cheeseStack() {
  const img = new Img(36, 38);
  cheese(img, 3, 29, 30, 9, { R: BR, b: 3 }); cheese(img, 5, 21, 26, 8, { R: Ea, b: 4, cut: 8, holes: [[8, 3], [12, 5]] }); cheese(img, 3, 13, 28, 8, { R: Z.ragB, b: 3 }); cheese(img, 6, 5, 24, 8, { R: BR, b: 4 });
  for (const [x, y] of [[9, 8], [14, 10], [19, 8]]) { img.px(x, y, DP[0]); } img.hline(8, 12, 3, W[1]);
  rod(img, 26, 5, 29, 14, I, 3, 1); block(img, 28, 14, 3, 3, Wd, 4); block(img, 24, 3, 3, 3, Wd, 4);
  return done(img);
}
// a plunger butter churn: a tapering staved barrel, a lid, a long dasher through it, a cross-handle
function butterChurn() {
  const img = new Img(34, 56);
  staved(img, 17, 18, 54, 8, 11, { hoops: [0.06, 0.4, 0.92], seed: 4, N: 6 }); block(img, 8, 16, 18, 3, Wd, 4); block(img, 10, 14, 14, 3, Wd, 3);
  postV(img, 15, 3, 3, 12, Wd, 4); block(img, 8, 0, 18, 3, Wd, 4); img.px(8, 0, Wd[3]);
  for (let y = 20; y < 52; y += 6) img.px(25, y, W[2]);
  return done(img);
}
// a basket of turnips and parsnips: a stout wicker basket with a lip, pale roots, cut tops
function rootBasket() {
  const img = new Img(34, 28), sh = new Shape(34, 28);
  for (const [x, c, r] of [[9, 9, 6], [17, 8, 6], [25, 9, 6]]) { img.px(x, 1, GS[3]); img.px(x + 1, 0, GS[4]); img.px(x - 1, 2, GS[2]); for (let j = 0; j < 10; j++) for (let i = 0; i < 11; i++) { const u = (i - 5) / 5.5, v = (j - 4) / 5; if (u * u + v * v > 1) continue; const l = u * 0.5 - v * 0.7; img.px(x - 4 + i, 3 + j, idx(c === 8 ? E.carpet : W, c === 8 ? (l > 0.3 ? 3 : 2) : (l > 0.3 ? 2 : l > -0.3 ? 1 : 0))); } }
  sh.poly([[1, 11], [33, 11], [30, 27], [4, 27]], 1); render(img, sh, { 1: cy(Ea, 4, { hi: 1 }) });
  woven(img, 2, 13, 30, 14, Ea, 4); for (let x = 1; x < 33; x++) { img.px(x, 11, Ea[5]); img.px(x, 12, Ea[4]); }
  for (let y = 12; y < 27; y++) { img.px(1 + (y - 11) / 5 | 0, y, Ea[2]); }
  return done(img);
}
// a straw bale tied with two cords
function strawBale() {
  const img = new Img(44, 26), sh = new Shape(44, 26);
  sh.rect(1, 3, 42, 22, 1); render(img, sh, { 1: bx(E.bronze, 3, { hi: 1 }) });
  for (let y = 5; y < 24; y += 2) for (let x = 2 + ((y * 7) % 6); x < 40; x += 9) { const L = 4 + ((x + y) % 3); for (let q = 0; q < L; q++) img.px(x + q, y, E.bronze[(y % 4) ? 2 : 5]); }
  for (let x = 1; x < 43; x++) img.px(x, 3, E.bronze[5]);
  for (const x of [11, 30]) for (let y = 3; y < 25; y++) { img.px(x, y, Ea[2]); img.px(x + 1, y, Ea[4]); }
  for (let i = 0; i < 6; i++) { img.px(3 + i * 7, 2, E.bronze[4]); img.px(5 + i * 7, 1, E.bronze[5]); img.px(1 + i * 7, 0, E.bronze[4]); }
  return done(img);
}
// a one-wheeled barrow: an oak tray, two handles, a solid wooden wheel with an iron tyre, two stand legs
function wheelbarrow() {
  const img = new Img(62, 36), sh = new Shape(62, 36);
  sh.poly([[16, 6], [40, 6], [36, 20], [20, 20]], 1); sh.line(4, 24, 52, 12, 2, 2); sh.line(4, 28, 52, 16, 2, 2); sh.line(36, 20, 40, 34, 2, 3); sh.line(15, 21, 13, 35, 2, 3);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: cH(Wd, 4), 3: cy(Wd, 3) });
  for (let y = 7; y < 19; y += 5) for (let x = 20; x < 38; x++) if (img.a(x, y)) img.px(x, y, Wd[2]);
  for (let x = 14; x < 42; x++) { img.px(x, 6, Wd[5]); }
  for (let y = 14; y < 34; y++) for (let x = 40; x < 62; x++) { const dx = x - 51, dy = y - 26; const d = Math.hypot(dx + 0.5, dy + 0.5); if (d > 8.5) continue; let c; if (d > 7) c = I[3 + ((dx - dy) > 4 ? 1 : (dx - dy) < -4 ? -1 : 0)]; else if (d < 1.8) c = I[4]; else c = Wd[(Math.abs(dx) < 1 || Math.abs(dy) < 1 ? 2 : 3 + (dx > 2 ? 1 : 0))]; img.px(x, y, c); }
  return done(img);
}
// a sack truck: two uprights, crossbars, a toe plate, one iron wheel, a grain sack leaned against it
function sackTruck() {
  const img = new Img(40, 58);
  sack(img, 16, 52, 18, 30, { seed: 5, lean: 0.3 });
  postV(img, 20, 4, 3, 50, Wd, 3); block(img, 17, 2, 9, 3, Wd, 4); for (const y of [16, 30]) block(img, 19, y, 6, 2, Wd, 3);
  block(img, 18, 50, 15, 2, I, 3); img.hline(18, 32, 50, I[5]);
  for (let y = 42; y < 58; y++) for (let x = 20; x < 40; x++) { const dx = x - 29, dy = y - 50; const d = Math.hypot(dx + 0.5, dy + 0.5); if (d > 7.5 || d < 0) continue; img.px(x, y, d > 6 ? I[3 + ((dx - dy) > 3 ? 1 : (dx - dy) < -3 ? -1 : 0)] : d < 1.7 ? I[4] : I[2 + (dx > 1 ? 1 : 0)]); }
  return done(img);
}
// cask skids: two ramped planks to a cart bed, a barrel half way up held by a rope loop
function caskSkids() {
  const img = new Img(66, 40), sh = new Shape(66, 40);
  sh.poly([[2, 38], [4, 34], [64, 14], [64, 18]], 1); sh.rect(52, 18, 12, 20, 2); sh.rect(62, 12, 4, 26, 2);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(Wd, 2) });
  for (let y = 21; y < 37; y += 5) img.hline(53, 62, y, Wd[1]); for (let x = 12; x < 56; x += 10) { const yy = Math.round(36 - (x - 2) * 20 / 62); img.px(x, yy, Wd[5]); }
  cask(img, 26, 12, 31, 8, 10, { hoops: [0.12, 0.88], seed: 3, N: 5 });
  rope(img, 16, 18, 4, 8, Ea, 3);
  return done(img);
}

export const ITEMS = [
  P('grain_sacks', 'Heap of three grain sacks', 'floor', grainSacks),
  P('sack_tall', 'Tall sack propped for the miller', 'floor', sackTall),
  P('flour_bin', 'Flour bin with a scoop', 'floor', flourBin),
  P('salt_barrel', 'Open salt barrel with a scoop', 'floor', saltBarrel),
  P('pickle_crock', 'Pickle crock with board and stone', 'floor', pickleCrock),
  P('crock_pair', 'Two crocks tied over with linen', 'floor', crockPair),
  P('butcher_stump', 'Butcher\'s stump with a cleaver', 'floor', stump),
  P('salting_trough', 'Salting trough of bacon and ham', 'floor', saltingTrough),
  P('cheese_stack', 'Stack of four cheeses', 'floor', cheeseStack),
  P('butter_churn', 'Plunger churn', 'floor', butterChurn),
  P('root_basket', 'Wicker basket of roots', 'floor', rootBasket),
  P('straw_bale', 'Tied straw bale', 'floor', strawBale),
  P('barrow', 'One-wheeled barrow', 'floor', wheelbarrow),
  P('sack_truck', 'Sack truck with a sack', 'floor', sackTruck),
  P('cask_skids', 'Cask rolled up its skids', 'floor', caskSkids),
];
