// Undercroft scenery, part C: light on the floor, the vintner's table and cupboards, the cooper's litter.
import { Img, Shape, render, idx, hash, cylTone, E, Z, Wd, I, Ea, W, G, BR, GB, CP, Lt, St, DP, FL, GS, done, bx, cy, cH, ba, block, cask, caskH, bottle, crock, sack, rope, ringF, rod, rivets, hoop, woven, beamH, postV, hand, leg, boards, band, nail, mug, staved, cheese, candleAt, saucer, ham, strawHeap, saucer as sc } from './_scenery_kit.mjs';
import { P } from './_scenery_a.mjs';
import { bellG } from './_scenery_kit.mjs';

// a tall floor candle stand: a tripod foot, an iron pole, a crossbar with three dished prickets, three thick candles
function pricketStand() {
  const img = new Img(52, 78), fl = [];
  // a cooper's chandelier: a oak cross on a post, three clay cups of tallow dips on the arm and one on the head
  const f = new Shape(52, 78); f.line(26, 70, 8, 77, 1, 3); f.line(26, 70, 44, 77, 1, 3); f.rect(22, 68, 8, 4, 1); render(img, f, { 1: bx(Wd, 3, { hi: 1 }) });
  postV(img, 24, 14, 5, 56, Wd, 3); block(img, 3, 26, 46, 5, Wd, 4); img.hline(3, 48, 26, Wd[5]); block(img, 20, 22, 12, 12, Wd, 3, { hi: 1 }); rivets(img, [[25, 26]]);
  rod(img, 25, 52, 12, 32, Wd, 3, 3); rod(img, 26, 52, 39, 32, Wd, 3, 3);
  for (const [x, y] of [[6, 26], [26, 14], [45, 26]]) { const cx = x; for (let j = 0; j < 6; j++) { const hw = 4 - (j > 3 ? (j - 3) * 0.6 : 0) + (j === 0 ? 0.6 : 0); for (let i = Math.round(cx - hw); i < Math.round(cx + hw); i++) img.px(i, y - 6 + j, idx(Ea, 3 + (i > cx ? 1 : -1) + (j === 0 ? 1 : 0))); } img.hline(cx - 3, cx + 2, y - 5, Ea[1]);
    const h = y === 14 ? 9 : 12; for (let q = 0; q < h; q++) { img.px(cx - 1, y - 6 - q, E.bronze[2]); img.px(cx, y - 6 - q, E.bronze[3]); } img.px(cx - 1, y - 7 - h, I[1]); img.px(cx, y - 7 - h, I[2]); fl.push([cx, y - 7 - h]); }
  return { img: done(img), flames: fl };
}
// a charcoal brazier: a shallow iron bowl on three legs with a ring handle each side, coals heaped and ashy
function brazier() {
  const img = new Img(40, 36), sh = new Shape(40, 36);
  sh.turn(20, [[10, 17], [12, 16], [18, 13], [22, 8]], 1); sh.line(10, 21, 6, 35, 2, 2); sh.line(30, 21, 34, 35, 2, 2); sh.line(20, 22, 20, 35, 2, 2); sh.rect(3, 33, 34, 2, 2);
  render(img, sh, { 1: cy(I, 3, { hi: 1 }), 2: cy(I, 3) });
  ringF(img, 2, 15, 3, I, 3, 1); ringF(img, 38, 15, 3, I, 3, 1);
  for (let x = 6; x < 35; x++) { const k = hash(x, 3); img.px(x, 9, E.flame[k > 0.6 ? 2 : k > 0.3 ? 1 : 0]); img.px(x, 8, hash(x, 5) > 0.5 ? E.flame[0] : E.earth[1]); }
  for (let x = 9; x < 32; x += 3) { img.px(x, 7, E.flame[2]); img.px(x + 1, 7, E.flame[1]); img.px(x, 6, E.flame[1]); }
  hoop(img, 14, 7, 33, I, 4, 1);
  return { img: done(img), flames: [[20, 8]] };
}
// a small keg on a block with a candle in an iron saucer on its head, a pewter tankard beside: the cellarman's table
function barrelCandle() {
  const img = new Img(40, 50);
  cask(img, 14, 20, 48, 8, 10.5, { hoops: [0.1, 0.4, 0.88], seed: 2, b: 3 });
  saucer(img, 14, 18, 6); const p = candleAt(img, 13, 18, 8, { drip: true });
  for (let x = 12; x < 17; x++) img.px(x, 17, I[x > 13 ? 4 : 2]);
  mug(img, 26, 20, 6, 7, E.iron, 4);
  block(img, 22, 20, 12, 3, Wd, 4);   // a small board on the head carrying the mug
  return { img: done(img), flames: [p] };
}
// a hooded storm lantern on a crate: iron frame, horn panes, a ring on the cap
function lanternCrate() {
  const img = new Img(34, 50);
  block(img, 2, 32, 30, 17, Wd, 3, { hi: 1 }); for (let y = 36; y < 48; y += 6) for (let x = 3; x < 31; x++) img.px(x, y, Wd[x > 16 ? 4 : 2]); for (const x of [3, 28]) for (let y = 33; y < 48; y++) img.px(x, y, Wd[2]);
  for (let j = 0; j < 14; j++) for (let i = 0; i < 12; i++) { const fr = i < 2 || i > 9 || j > 11 || j < 1; img.px(10 + i, 17 + j, fr ? I[i > 6 ? 4 : 3] : E.bronze[2 + (i > 6 ? 1 : 0)]); }
  block(img, 8, 29, 16, 3, I, 3); block(img, 9, 14, 14, 4, I, 3); block(img, 12, 11, 8, 3, I, 4); ringF(img, 16, 8, 3.5, I, 3, 1);
  for (let j = 0; j < 7; j++) img.px(15, 21 + j, E.flame[j < 2 ? 3 : 2]);   // the wick glow inside the horn
  return { img: done(img), flames: [[16, 26]] };
}
// the cooper's firing basket: an iron cage on three legs where staves are heated to bend; a bright fire, two staves leaning
function firingBasket() {
  const img = new Img(46, 46), sh = new Shape(46, 46);
  sh.poly([[10, 18], [34, 18], [32, 32], [12, 32]], 1); sh.line(12, 32, 8, 45, 2, 2); sh.line(32, 32, 36, 45, 2, 2); sh.line(22, 32, 22, 45, 2, 2); sh.rect(8, 16, 28, 3, 3);
  render(img, sh, { 1: cy(I, 2), 2: cy(I, 3), 3: bx(I, 3, { hi: 1 }) });
  for (let x = 12; x < 33; x += 4) for (let y = 19; y < 32; y++) if (img.a(x, y)) img.px(x, y, I[x > 22 ? 4 : 3]);
  for (let y = 21; y < 31; y++) for (let x = 13; x < 32; x++) if (!(x % 4 === 0) && img.a(x, y)) img.px(x, y, (x + y) % 5 === 0 ? E.flame[1] : y > 26 ? E.flame[0] : E.earth[0]);
  for (let x = 10; x < 34; x += 3) { img.px(x, 15, E.flame[1 + (x % 2)]); img.px(x + 1, 15, E.flame[0]); }
  rod(img, 36, 2, 42, 44, Wd, 3, 3); rod(img, 40, 6, 44, 44, Wd, 4, 3);
  return { img: done(img), flames: [[22, 15]] };
}
// a cellar step-ladder seen from the front: two rails, four rungs, a platform, a bucket hook
function stepLadder() {
  const img = new Img(34, 50);
  for (let j = 0; j < 46; j++) { const t = j / 45, lx = Math.round(9 - t * 6), rx = Math.round(24 + t * 6); for (let q = 0; q < 3; q++) { img.px(lx + q, 4 + j, Wd[2 + q + (j === 0 ? 1 : 0)]); img.px(rx + q, 4 + j, Wd[2 + q]); } }
  for (const y of [14, 23, 32, 41]) { const t = (y - 4) / 45, lx = Math.round(9 - t * 6), rx = Math.round(24 + t * 6); block(img, lx + 1, y, rx - lx + 1, 3, Wd, 4); }
  block(img, 5, 1, 24, 4, Wd, 4); img.hline(5, 28, 1, Wd[5]);
  rivets(img, [[11, 15], [24, 15]]); for (let y = 5; y < 16; y++) img.px(30, y, I[3]); img.px(31, 5, I[4]);
  return done(img);
}
// a bucket with a wet mop head, its pole leaning on the wall: a rope bail on the pail
function bucketMop() {
  const img = new Img(40, 54);
  staved(img, 25, 30, 52, 8.5, 7, { hoops: [0.12, 0.78], seed: 6, N: 5 }); for (let x = 17; x < 34; x++) img.px(x, 30, E.water[2]);
  for (let a = 0; a <= 8; a++) { const x = Math.round(17 + a * 2), y = Math.round(30 - Math.sin(a / 8 * Math.PI) * 8); img.px(x, y, I[3 + (x > 25 ? 1 : 0)]); img.px(x, y + 1, I[2]); }
  rod(img, 6, 2, 12, 44, Wd, 4, 2);
  for (let j = 0; j < 9; j++) for (let i = -4; i < 6; i++) { const d = i + j * 0.25; if (j > 6 && (i * 3 + j) % 4 === 0) continue; img.px(8 + Math.round(d) + 2, 44 + j - (i === 0 ? 1 : 0), GB[1 + ((i + 5 + j) % 3)]); }
  return done(img);
}
// a cask that burst: lower staves sound, upper staves sprung outward like petals, a hoop hanging, lees pooled red
function brokenCask() {
  const img = new Img(56, 40);
  // a stove-in cask: the head caved in, the upper staves broken off at different heights, two bent out, a hoop slipping down
  for (let x = 4; x < 52; x++) { const e = Math.abs((x - 28) / 24); if (e < 0.9) { img.px(x, 38, E.glassV[1 + (e < 0.5 ? 1 : 0)]); img.px(x, 39, E.glassV[0]); } }
  cask(img, 26, 8, 38, 11, 14, { hoops: [0.55, 0.88], seed: 5, N: 8 });
  for (let x = 10; x < 44; x++) { const bump = [9, 5, 8, 3, 7, 10, 4, 8, 6][Math.floor((x - 10) / 4) % 9]; for (let y = 0; y < bump + 3; y++) img.px(x, 8 + y, 0); }
  for (let x = 14; x < 40; x++) if (img.a(x, 11)) { /* the dark mouth of the cask */ for (let y = 11; y < 14; y++) if (img.a(x, y) && x > 16 && x < 36) img.px(x, y, E.deep[y - 11]); }
  rod(img, 15, 12, 6, 6, Wd, 3, 3); rod(img, 38, 11, 47, 7, Wd, 4, 3);                      // two staves sprung outward, bent
  for (let k = 0; k < 4; k++) { img.px(20 + k * 4, 13 - (k % 2), Wd[5]); }                    // splintered ends
  for (let k = 0; k < 11; k++) { const x = 8 + k, y = 26 + Math.round(k * 0.7); img.px(x, y, I[3]); img.px(x, y + 1, I[2]); }   // a hoop slipping off, askew
  rod(img, 24, 10, 31, 15, Wd, 5, 3);                                                         // a piece of the head fallen in
  for (let x = 6; x < 48; x++) { if (hash(x, 2) > 0.3) img.px(x, 37, E.glassV[2]); }
  for (let x = 9; x < 21; x++) img.px(x, 38, E.glassV[4]);                                    // gloss on the spilled wine
  return done(img);
}
// a three-legged stool with a stoneware jug and a pewter cup
function stoolJug() {
  const img = new Img(34, 34);
  block(img, 4, 18, 26, 4, Wd, 4); for (let x = 5; x < 29; x += 5) img.px(x, 19, Wd[3]);
  const L = new Shape(34, 34); L.line(8, 22, 4, 33, 1, 2); L.line(26, 22, 30, 33, 1, 2); L.line(17, 22, 17, 33, 2, 2);
  render(img, L, { 1: cy(Wd, 3), 2: cy(Wd, 2) }); img.hline(6, 28, 28, Wd[2]);
  crock(img, 10, 4, 14, 5.5, { R: Ea, b: 4, lip: 0 }); for (let j = 8; j < 14; j++) { img.px(15, j, Ea[3]); } img.px(16, 9, Ea[4]);
  mug(img, 21, 18, 6, 7, E.iron, 4);
  return done(img);
}
// a vintner's tasting table on trestles: bottle, decanter, glass, a loaf, a wedge of cheese and its knife
function tastingTable() {
  const img = new Img(68, 56);
  block(img, 2, 18, 64, 4, Wd, 4); for (let x = 3; x < 66; x += 9) img.px(x, 19, Wd[3]);
  for (const x of [8, 52]) { const L = new Shape(68, 56); L.line(x + 2, 22, x - 2, 55, 1, 3); L.line(x + 6, 22, x + 10, 55, 1, 3); render(img, L, { 1: cy(Wd, 3) }); block(img, x - 2, 31, 14, 2, Wd, 3); }
  bottle(img, 10, 18, 15, { label: true }); bottle(img, 17, 18, 13);
  // decanter: a wide-based glass with a stopper, red wine to a line
  for (let j = 0; j < 14; j++) { const hw = j < 4 ? 1.5 : j < 7 ? 1.5 + (j - 3) * 0.9 : 5; for (let x = Math.round(30 - hw); x < Math.round(30 + hw); x++) { const u = (x - 30 + hw) / (hw * 2); img.px(x, 4 + j, j > 8 ? CP[u > 0.6 ? 3 : 2] : E.glass[u > 0.6 ? 4 : 3]); } }
  block(img, 29, 2, 3, 3, E.glass, 3);
  // the glass
  for (let j = 0; j < 6; j++) { const hw = j < 3 ? 2.5 - j * 0.3 : 0.7; for (let x = Math.round(40 - hw); x < Math.round(40 + hw); x++) img.px(x, 12 + j, j < 3 ? (j === 1 ? CP[3] : E.glass[3]) : E.glass[2]); } img.hline(37, 43, 17, E.glass[4]);
  // a round loaf and a cheese wedge with a knife
  for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) { const u = (i - 5.5) / 6, v = (j - 5) / 5; if (u * u + v * v > 1) continue; img.px(47 + i, 11 + j, idx(BR, 4 + (u > 0.3 && v < 0 ? 1 : 0) - (v > 0.5 ? 1 : 0))); } for (let x = 50; x < 56; x += 2) img.px(x, 13, BR[2]);
  // a cheese wedge on a board
  block(img, 58, 15, 9, 3, Wd, 4); for (let j = 0; j < 5; j++) for (let i = 0; i < 9 - j; i++) img.px(58 + i, 10 + j, j === 0 ? BR[5] : i === 8 - j ? BR[4] : W[i < 2 ? 1 : 2]);
  img.hline(1, 6, 17, I[5]); img.hline(1, 6, 16, I[3]); block(img, 6, 15, 4, 3, Wd, 3);
  return done(img);
}
// a meat safe: a cupboard on short feet, an upper door of pierced tin to keep flies off, a latched lower door, a bell finial
function meatSafe() {
  const img = new Img(40, 68), sh = new Shape(40, 68);
  sh.rect(2, 10, 36, 54, 1); sh.poly([[0, 8], [40, 8], [37, 3], [3, 3]], 2); sh.rect(3, 64, 5, 4, 3); sh.rect(32, 64, 5, 4, 3);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(Wd, 4), 3: cy(Wd, 2) });
  block(img, 6, 13, 28, 26, I, 2, { hi: 1 });
  for (let y = 15; y < 38; y += 3) for (let x = 8; x < 32; x += 3) { img.px(x, y, DP[1]); img.px(x + 1, y, I[1]); }
  for (let y = 15; y < 38; y++) { img.px(6, y, I[3]); } for (let x = 6; x < 34; x++) img.px(x, 13, I[4]);
  for (let y = 41; y < 62; y += 7) for (let x = 6; x < 34; x++) if (x !== 20) img.px(x, y, Wd[x > 20 ? 4 : 2]); img.vline?.(20, 41, 61, Wd[1]);
  for (let y = 41; y < 62; y++) img.px(20, y, Wd[1]);
  block(img, 22, 48, 3, 5, I, 4); img.px(17, 50, I[4]); img.px(18, 50, I[2]);
  for (let x = 4; x < 36; x++) { img.px(x, 40, Wd[5]); img.px(x, 39, Wd[1]); }
  bellG(img, 20, 4, Wd, 5);
  return done(img);
}
// a rotting stave with shelf fungus: the damp of a cellar floor
function mushroomLog() {
  const img = new Img(42, 26);
  beamH(img, 1, 14, 40, 11, Wd, 2, { grain: (i, j) => (hash(i >> 2, j, 3) > 0.8 ? -1 : 0) });
  for (let x = 4; x < 38; x += 4) for (let y = 16; y < 24; y++) if (hash(x, y, 7) > 0.8) img.px(x + (y & 1), y, Z.rot[1]);
  for (const [cx, cyy, w, k] of [[10, 12, 12, 0], [26, 10, 14, 1], [33, 17, 9, 2]]) { for (let j = 0; j < 5; j++) for (let i = 0; i < w; i++) { const e = (i + 0.5) / w * 2 - 1; if (j > 4 - Math.round(2 + (1 - e * e) * 2.5) + 2 && false) continue; const top = Math.round(3 - (1 - e * e) * 3); if (j < top) continue; img.px(cx - (w >> 1) + i, cyy - 4 + j + (k === 2 ? 3 : 0), j === top ? W[2] : j < 3 ? W[1] : E.bronze[3]); } }
  for (const x of [5, 6, 20]) { img.px(x, 8, W[2]); img.px(x, 9, W[1]); img.px(x, 10, W[1]); } img.px(5, 7, Ea[4]); img.px(6, 7, Ea[3]); img.px(20, 7, Ea[3]); img.px(21, 7, Ea[4]);
  return done(img);
}
// the grape hod: a tapering wicker back-basket heaped with dark grapes, two shoulder straps, a prop stick
function grapeHod() {
  const img = new Img(40, 50), sh = new Shape(40, 50);
  sh.poly([[5, 18], [35, 18], [31, 46], [9, 46]], 1); sh.line(34, 22, 38, 47, 2, 2); sh.line(6, 22, 3, 47, 2, 2);
  render(img, sh, { 1: cy(Ea, 4, { hi: 1 }), 2: cy(Wd, 3) });
  woven(img, 6, 20, 28, 26, Ea, 4, { cw: 4, rh: 2 });
  for (let y = 19; y < 46; y++) for (let x = 0; x < 40; x++) if (img.a(x, y) && sh.get(x, y) === 1 && (y < 21 || y > 43)) img.px(x, y, Ea[y < 21 ? 5 : 2]);
  for (let x = 4; x < 36; x++) { img.px(x, 18, Ea[5]); img.px(x, 19, Ea[4]); }
  const G2 = E.glassV; for (const [cx, cyy] of [[8, 14], [14, 11], [20, 13], [27, 12], [32, 15], [11, 8], [17, 5], [24, 7], [30, 9], [21, 3]]) for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { const u = (i - 3) / 3.5, v = (j - 3) / 3.5; if (u * u + v * v > 1) continue; const l = u * 0.6 - v * 0.7; img.px(cx - 3 + i, cyy - 3 + j, idx(G2, 2 + (l > 0.5 ? 2 : l > 0 ? 1 : l < -0.5 ? -1 : 0))); }
  for (const [x, y] of [[14, 6], [24, 4]]) { img.px(x, y, GS[3]); img.px(x + 1, y - 1, GS[4]); img.px(x + 2, y, GS[2]); }
  return done(img);
}
// a low cask stillage: two cradle blocks cut to the curve of a cask, a ground sleeper, a mallet and a chalk line
function stillage() {
  const img = new Img(60, 26);
  block(img, 2, 22, 56, 4, Wd, 3);
  for (const x of [4, 40]) { for (let j = 0; j < 18; j++) for (let i = 0; i < 16; i++) { const dx = i - 7.5, dy = j - 0; if (Math.hypot(dx, dy) < 6.5 && j < 8) continue; img.px(x + i, 4 + j, idx(Wd, 3 + (i > 12 ? 1 : i < 3 ? -1 : 0) + (j === 0 ? 1 : 0))); } for (let y = 8; y < 21; y++) img.px(x + 5, y, Wd[2]); }
  rod(img, 24, 20, 34, 14, Wd, 4, 3); block(img, 33, 9, 7, 8, Wd, 4); img.hline(33, 39, 9, Wd[5]); img.hline(33, 39, 12, I[3]);
  return done(img);
}

export const ITEMS = [
  P('dip_cross', 'Cooper\'s oak cross holding tallow dips in clay cups', 'floor', pricketStand),
  P('coal_brazier', 'Charcoal brazier on three legs', 'floor', brazier),
  P('keg_candle', 'Keg with a candle in an iron saucer', 'floor', barrelCandle),
  P('lantern_crate', 'Horn lantern on a crate', 'floor', lanternCrate),
  P('firing_basket', 'Cooper\'s firing basket', 'floor', firingBasket),
  P('step_ladder', 'Cellar step-ladder', 'floor', stepLadder),
  P('bucket_mop', 'Pail with a mop', 'floor', bucketMop),
  P('burst_cask', 'Burst cask with spilled lees', 'floor', brokenCask),
  P('stool_jug', 'Three-legged stool with jug and cup', 'floor', stoolJug),
  P('tasting_table', 'Vintner\'s tasting table', 'floor', tastingTable),
  P('meat_safe', 'Meat safe with pierced tin door', 'floor', meatSafe),
  P('fungus_stave', 'Rotting stave with shelf fungus', 'floor', mushroomLog),
  P('grape_hod', 'Grape hod, heaped with black grapes', 'floor', grapeHod),
  P('cask_stillage', 'Low cask stillage with mallet', 'floor', stillage),
];
