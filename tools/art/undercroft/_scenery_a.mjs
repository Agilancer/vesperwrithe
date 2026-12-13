// Undercroft scenery, part A: casks, staves, bottles and the cooper's trade (floor pieces).
import { Img, Shape, render, idx, hash, cylTone, E, Z, Wd, I, Ea, W, G, BR, GB, CP, Lt, St, DP, FL, GS, done, bx, cy, cH, ba, block, cask, caskH, bottle, bottleH, crock, sack, candleAt, saucer, rope, ringF, rod, rivets, hoop, woven, bellG, beamH, postV, hand, leg, boards, band, nail, peg, mug, ln } from './_scenery_kit.mjs';
export const P = (k, title, at, paint, layer) => ({ k, title, at, ...(layer ? { layer } : {}), paint });

// a 34 px oak barrel standing: iron hoops, bung, the vintner's bell burned on the belly
function staveBarrel() {
  const img = new Img(30, 40);
  cask(img, 15, 3, 38, 10, 13, { hoops: [0.1, 0.27, 0.72, 0.9], seed: 4 });
  img.px(19, 17, Wd[0]); img.px(20, 17, Wd[1]); img.px(19, 18, Wd[1]);                 // the bung hole
  bellG(img, 11, 19, Wd, 1);                                                             // the burned bell mark
  for (let k = 0; k < 3; k++) img.hline(21, 23, 28 + k * 2 - (k === 2 ? 1 : 0), W[k % 2 ? 1 : 2]);   // chalk tallies
  return done(img);
}
// a hogshead, 40 px: pale ash hoops, a shive in the head, stencilled lot number as a slab of paler wood
function hogshead() {
  const img = new Img(36, 46);
  cask(img, 18, 3, 44, 11, 15, { hoops: [0.07, 0.2, 0.34, 0.66, 0.8, 0.93], HR: Wd, hb: 5, hh: 2, seed: 7, b: 2 });
  block(img, 11, 19, 12, 8, Wd, 4); img.hline(12, 21, 21, Wd[2]); img.hline(12, 21, 24, Wd[2]);          // a branded plate
  for (const [x, y] of [[13, 22], [16, 22], [19, 22]]) { img.px(x, y, Wd[1]); img.px(x, y + 1, Wd[1]); }
  img.px(25, 16, Wd[0]); img.px(26, 16, Wd[1]); img.px(25, 17, Wd[1]);
  return done(img);
}
// a cask lying on a cradle of two chocks, a wooden spigot driven low in the head, wine blushing down the staves
function caskOnChocks() {
  const img = new Img(58, 36);
  caskH(img, 4, 14, 48, 9, 12, { hoops: [0.1, 0.28, 0.72, 0.9], seed: 5 });
  for (const x of [10, 38]) { img.hline(x, x + 9, 26, Wd[5]); for (let j = 27; j < 33; j++) img.hline(x + (j - 26), x + 9 - (j - 26) * 0.4, j, Wd[2 + (j < 29 ? 1 : 0)]); block(img, x - 2, 32, 14, 3, Wd, 3); }
  // bung on the belly top and a spigot low in the near end
  img.px(26, 3, Wd[0]); img.px(27, 3, Wd[1]); img.hline(25, 28, 4, Wd[1]);
  img.px(5, 18, I[3]); img.px(6, 18, I[4]); img.px(6, 19, I[2]);
  for (let j = 4; j < 26; j += 1) if (j % 4 !== 3) img.px(27 + ((j > 10) ? 0 : 0), j, CP[j < 12 ? 2 : 1]);
  return done(img);
}
// a wash tub: a half-barrel with two stave-ear handles, a scrubbing brush across the rim
function scaldTub() {
  const img = new Img(40, 30);
  cask(img, 20, 8, 28, 15, 16, { hoops: [0.1, 0.45, 0.88], noGrain: true, seed: 3 });
  for (const x of [4, 34]) { block(img, x, 3, 3, 8, Wd, 3); }
  for (let i = 8; i < 31; i++) { img.px(i, 6, idx(Wd, 2)); }
  for (let x = 12; x < 28; x++) img.px(x, 7, E.water[2 + (x > 22 ? 1 : 0)]);                // dark water level at the rim
  block(img, 14, 3, 14, 3, Wd, 4); for (let x = 15; x < 27; x += 2) { img.px(x, 6, Ea[2]); }   // the brush, back and bristles
  return done(img);
}
// a bundle of cask staves leaning, bound by two hoops; tapered ends, the odd one longer
function staveBundle() {
  const img = new Img(28, 66), W0 = [[13, 16], [10, 11]];
  const n = 8;
  for (let s = 0; s < n; s++) { const len = 58 - (s % 3) * 3 + (s === 4 ? 4 : 0), xb = 3 + s * 2.7, xt = 7 + s * 1.7, lean = (xt - xb) / len;
    for (let j = 0; j < len; j++) { const y = 64 - j, x = Math.round(xb + lean * j), tone = 3 + (hash(s, 3) > 0.5 ? 1 : 0) + (s > n - 3 ? 1 : 0) - (s < 2 ? 1 : 0);
      for (let q = 0; q < 3; q++) { let t = tone + (q === 2 ? 1 : q === 0 ? -1 : 0); if (j === len - 1) t += 2; if (hash(s, j >> 3, 8) > 0.88 && q === 1) t -= 1; img.px(x + q, y, idx(Wd, t)); } } }
  for (const y of [22, 46]) for (let x = 0; x < 28; x++) { const xa = Math.round(3 + (64 - y) * 4 / 58 * 1), on = img.a(x, y); if (on) { img.px(x, y, I[3 + (x > 14 ? 1 : 0)]); img.px(x, y + 1, I[2]); } }
  rivets(img, [[14, 22], [14, 46]]);
  return done(img);
}
// two hoops and a larger one hung on a post: the cooper's hoop stand
function hoopPost() {
  const img = new Img(40, 58);
  block(img, 4, 54, 32, 3, Wd, 3); postV(img, 17, 6, 6, 48, Wd, 3);
  block(img, 14, 4, 12, 3, Wd, 4);
  for (const y of [10, 22]) { block(img, 23, y, 4, 2, Wd, 4); }
  ringF(img, 11, 24, 10, I, 3, 2); ringF(img, 29, 30, 9, Wd, 4, 2); ringF(img, 24, 40, 12, I, 3, 2);
  for (const [cx, cyy, r] of [[11, 24, 10], [24, 40, 12]]) for (let a = 0; a < 6; a++) { const an = a * 1.1 + 0.4, x = Math.round(cx + Math.cos(an) * (r - 1)), y = Math.round(cyy + Math.sin(an) * (r - 1)); img.px(x, y, I[1]); }
  return done(img);
}
// the cooper's shaving horse: a bench on splayed legs, a foot-treadle that swings a head-clamp down on a stave, a drawknife
function shavingHorse() {
  const img = new Img(52, 34), sh = new Shape(52, 34);
  sh.rect(3, 12, 40, 5, 1);                                                           // the bench beam
  sh.line(8, 17, 4, 33, 2, 3); sh.line(36, 17, 40, 33, 2, 3);                          // splayed legs
  sh.rect(18, 17, 2, 14, 3);                                                           // the treadle bar
  sh.rect(10, 2, 4, 11, 2); sh.poly([[8, 1], [24, 1], [24, 4], [12, 5], [8, 4]], 2);       // the pivoting head clamp
  sh.rect(26, 5, 20, 2, 4);                                                           // the stave in the clamp
  render(img, sh, { 1: bx(Wd, 3), 2: bx(Wd, 4), 3: cy(Wd, 3), 4: bx(Wd, 5) });
  img.hline(25, 46, 5, Wd[5]); for (let x = 30; x < 46; x += 6) img.px(x, 6, Wd[2]);
  for (let x = 4; x < 42; x += 7) img.px(x, 13, Wd[2]);
  // the drawknife left on the bench: a blade with two handles
  img.hline(26, 37, 10, I[5]); img.hline(26, 37, 11, I[3]); block(img, 24, 8, 2, 4, Wd, 3); block(img, 37, 8, 2, 4, Wd, 3);
  // shavings curled on the floor
  for (const [x, y] of [[26, 31], [30, 32], [36, 31], [44, 32]]) { img.px(x, y, Wd[5]); img.px(x + 1, y, Wd[4]); img.px(x + 1, y - 1, Wd[5]); img.px(x + 2, y, Wd[3]); }
  return done(img);
}
// a wine crate packed with straw, six bottle necks sealed in red wax
function bottleCrate() {
  const img = new Img(34, 32);
  for (let i = 0; i < 6; i++) { const x = 4 + i * 5; for (let j = 0; j < 9; j++) { const hw = j < 5 ? 1 : 2; const lx = x + 2 - hw; for (let q = 0; q < hw * 2; q++) img.px(lx + q, 2 + j, GS[(q === hw * 2 - 1 ? 3 : q === 0 ? 1 : 2)]); }
    for (let q = 0; q < 2; q++) { img.px(x + 1 + q, 2, CP[2 + q]); img.px(x + 1 + q, 3, CP[1 + q]); } img.px(x + 3, 8, GS[3]); }
  const sh = new Shape(34, 32); sh.rect(1, 10, 32, 21, 1); render(img, sh, { 1: bx(Wd, 3, { hi: 1 }) });
  for (let y = 13; y < 30; y += 6) for (let x = 2; x < 32; x++) if (x % 9 !== 0) img.px(x, y, Wd[x > 16 ? 5 : 4]);
  for (let x = 1; x < 33; x++) { img.px(x, 10, Wd[5]); img.px(x, 11, Wd[4]); img.px(x, 30, Wd[1]); }
  for (let y = 10; y < 31; y++) { img.px(1, y, Wd[1]); img.px(32, y, Wd[4]); img.px(2, y, Wd[2]); img.px(31, y, Wd[3]); }
  for (let x = 4; x < 30; x += 4) { img.px(x, 11, Ea[3]); img.px(x + 1, 11, Ea[4]); img.px(x + 2, 11, Ea[2]); }     // straw at the rim
  block(img, 12, 17, 10, 8, Wd, 5); img.hline(13, 20, 20, Wd[3]); img.hline(13, 20, 22, Wd[3]);                    // the stencilled label board
  return done(img);
}
// a bottle bin: a lattice of oak with the round dark bases of bottles laid neck-in, three by three
function bottleBin() {
  const img = new Img(46, 40), sh = new Shape(46, 40);
  sh.rect(0, 0, 46, 40, 1);
  render(img, sh, { 1: bx(Wd, 3, { hi: 2 }) });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const cx = 3 + c * 14, cyy = 3 + r * 12; const hole = new Img(46, 40);
    for (let j = 0; j < 10; j++) for (let i = 0; i < 12; i++) img.px(cx + i, cyy + j, E.deep[0]);
    for (let q = 0; q < (r === 2 && c === 1 ? 0 : 1); q++) for (let b = 0; b < 2; b++) { const bx0 = cx + 1 + b * 6, by = cyy + 1; for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) { const u = (i - 2) / 2.5, v = (j - 3.5) / 4; if (u * u + v * v > 1) continue; const l = u * 0.6 - v * 0.6; img.px(bx0 + i, by + j, GS[l > 0.5 ? 4 : l > 0.0 ? 3 : l > -0.4 ? 2 : 1]); } img.px(bx0 + 2, by + 3, GS[1]); img.px(bx0 + 3, by + 2, GS[5]); } }
  for (let x = 0; x < 46; x++) { img.px(x, 0, Wd[5]); img.px(x, 39, Wd[1]); } for (let y = 0; y < 40; y++) { img.px(0, y, Wd[1]); img.px(45, y, Wd[4]); }
  for (const y of [13, 25]) img.hline(1, 44, y, Wd[5]);
  return done(img);
}
// a demijohn: a big wicker-cased glass bottle with two wicker ear handles and a cork
function demijohn() {
  const img = new Img(32, 42), sh = new Shape(32, 42);
  sh.turn(16, [[5, 3], [10, 3.5], [13, 6], [17, 10], [24, 12], [34, 12], [39, 10], [41, 7]], 1);
  sh.line(11, 12, 6, 14, 2, 2); sh.line(6, 14, 6, 21, 2, 2); sh.line(21, 12, 26, 14, 2, 2); sh.line(26, 14, 26, 21, 2, 2);
  render(img, sh, { 1: cy(Ea, 3, { hi: 1 }), 2: cy(Ea, 4) });
  for (let y = 13; y < 41; y++) for (let x = 0; x < 32; x++) if (sh.get(x, y) === 1) { const row = y >> 1, c = (x + (row % 2) * 2) % 4; if (c === 3) img.px(x, y, Ea[1]); else if (y % 2 === 0 && c !== 0) img.px(x, y, Ea[Math.min(5, 4 + (x > 18 ? 1 : 0))]); }
  for (let y = 5; y < 13; y++) for (let x = 13; x < 19; x++) if (sh.get(x, y)) img.px(x, y, GS[x > 16 ? 4 : x > 14 ? 3 : 2]);
  block(img, 13, 0, 6, 5, Wd, 4); img.hline(13, 18, 0, Wd[5]);
  return done(img);
}

export const ITEMS = [
  P('stave_barrel', 'Oak barrel with the vintner\'s bell brand', 'floor', staveBarrel),
  P('hogshead_ash', 'Hogshead with ash hoops and a lot plate', 'floor', hogshead),
  P('cask_chocks', 'Cask on two chocks with a spigot', 'floor', caskOnChocks),
  P('scald_tub', 'Half-barrel wash tub with a brush', 'floor', scaldTub),
  P('stave_bundle', 'Bundle of cask staves, hooped', 'floor', staveBundle),
  P('hoop_post', 'Cooper\'s hoop post', 'floor', hoopPost),
  P('shaving_horse', 'Cooper\'s shaving horse with drawknife', 'floor', shavingHorse),
  P('bottle_crate', 'Wine crate of waxed bottle necks', 'floor', bottleCrate),
  P('bottle_bin', 'Lattice bin of laid bottles', 'floor', bottleBin),
  P('demijohn', 'Wicker demijohn', 'floor', demijohn),
];
