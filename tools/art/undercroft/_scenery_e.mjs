// Undercroft scenery, part E: hung from the vault (chains, ropes, hooks) and the low front-layer litter; one more floor piece.
import { Img, Shape, render, idx, hash, cylTone, E, Z, Wd, I, Ea, W, G, BR, GB, CP, Lt, St, HL, DP, FL, GS, done, bx, cy, cH, ba, block, bottle, bottleH, crock, sack, rope, ringF, rod, rivets, hoop, woven, beamH, postV, band, nail, peg, mug, candleAt, saucer, brick, cheese, ham, chainV, chainS, cord, staved, bellS, fish } from './_scenery_kit.mjs';
import { P } from './_scenery_a.mjs';

// two hams on a hook-bar: an iron bar on two short chains, each ham tied by a hemp loop over a hook
function hamPair() {
  const img = new Img(46, 62);
  chainV(img, 8, 0, 8); chainV(img, 37, 0, 8); block(img, 2, 8, 42, 3, I, 3, { hi: 1 }); rivets(img, [[4, 9], [40, 9]]);
  for (const x of [13, 31]) { for (let y = 11; y < 16; y++) { img.px(x, y, Ea[3]); img.px(x + 1, y, Ea[4]); } img.px(x - 1, 14, I[4]); img.px(x - 1, 13, I[3]); }
  ham(img, 14, 15, { h: 38, w: 10, R: Wd, b: 2 }); ham(img, 32, 15, { h: 34, w: 9, R: Wd, b: 2, cloth: true });
  return done(img);
}
// strings of sausages looped over a rod, hung on two chains: the links tied with thread
function sausageLoops() {
  const img = new Img(52, 56);
  chainV(img, 6, 0, 6); chainV(img, 45, 0, 6); block(img, 2, 6, 48, 3, Wd, 4); img.hline(2, 49, 6, Wd[5]);
  for (const [x, n, off] of [[9, 4, 0], [19, 5, 2], [29, 3, 0], [39, 4, 1]]) {
    for (let y = 9; y < 14; y++) { img.px(x + 2, y, Lt[3]); img.px(x + 3, y, Lt[4]); }
    for (let k = 0; k < n; k++) { const y0 = 13 + k * 10 + off;
      for (let j = 0; j < 10; j++) for (let i = 0; i < 7; i++) { const u = (i - 3) / 3.6, v = (j - 4.5) / 5; if (u * u + v * v * v * v > 1) continue; const l = u * 0.8 - (v < 0 ? 0.3 : 0); img.px(x + i, y0 + j, idx(CP, 1 + (l > 0.45 ? 2 : l > -0.1 ? 1 : 0) + (hash(i, j + k, x) > 0.88 ? 1 : 0) - (j > 8 ? 1 : 0))); }
      img.px(x + 2, y0 + 10, Lt[3]); img.px(x + 3, y0 + 10, Lt[4]); img.px(x + 3, y0 - 1, Lt[3]); } }
  return done(img);
}
// a braid of garlic: papery bulbs plaited down a cord, a hanging loop at the top
function garlicBraid() {
  const img = new Img(26, 66);
  for (let y = 0; y < 8; y++) { img.px(12, y, Ea[4]); img.px(13, y, Ea[3]); }
  for (let k = 0; k < 9; k++) { const y = 8 + k * 5;
    for (const side of [-1, 1]) { const cx = 13 + side * (k > 6 ? 3 : 4); for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { const u = (i - 3.5) / 4, v = (j - 3) / 3.2; if (u * u + v * v > 1) continue; const l = u * 0.6 - v * 0.7; img.px(cx - 4 + i, y + j, idx(W, l > 0.35 ? 2 : l > -0.3 ? 1 : 0)); } img.px(cx, y - 1, W[1]); img.px(cx + (side > 0 ? 0 : 0), y - 2, Ea[3]); img.px(cx + 1, y + 5, Ea[2]); }
    img.px(12, y + 2, Ea[4]); img.px(13, y + 2, Ea[3]); img.px(12, y + 3, Ea[3]); img.px(13, y + 4, Ea[2]); }
  for (let k = 0; k < 6; k++) { img.px(11 + (k % 3), 54 + k, Ea[3]); } img.px(10, 58, Ea[2]); img.px(15, 59, Ea[2]); img.px(12, 60, Ea[3]); img.px(13, 62, Ea[2]);
  return done(img);
}

// three cheeses in cord nets on a ring: a hoop with a chain, three slings of knotted cord
function cheeseNets() {
  const img = new Img(52, 70);
  chainV(img, 26, 0, 10); ringF(img, 26, 12, 3, I, 3, 1);
  for (const [x, len] of [[8, 30], [26, 36], [44, 28]]) { cord(img, 26, 14, x, 22, Ea, 3); for (const dx of [-8, 8]) cord(img, x, 22, x + dx * 0.9, 22 + len * 0.45, Ea, 3);
    const top = 22 + Math.round(len * 0.4); for (let j = 0; j < 12; j++) for (let i = 0; i < 20; i++) { const u = (i - 9.5) / 10, v = (j - 5.5) / 6.5; if (u * u * 0.9 + v * v > 1) continue; const net = (i + j) % 4 === 0 || (i - j + 40) % 4 === 0; img.px(x - 10 + i, top + j, net ? Ea[j > 6 ? 2 : 4] : idx(BR, 3 + (u > 0.3 && v < 0.2 ? 1 : 0) - (v > 0.5 ? 1 : 0))); } }
  return done(img);
}
// a bread basket hung out of reach of the rats: a wicker basket on three cords from a ring and chain, loaves under a cloth
function breadBasket() {
  const img = new Img(46, 70);
  chainV(img, 23, 0, 12); ringF(img, 23, 14, 3, I, 3, 1);
  cord(img, 23, 17, 4, 40, Ea, 3); cord(img, 23, 17, 42, 40, Ea, 3); cord(img, 23, 17, 23, 36, Ea, 4);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 38; i++) { const e = Math.abs((i + 0.5) / 38 * 2 - 1), top = Math.round(4 * e * e * 1.3); if (j < top) continue; }
  // loaves
  for (const [cx, w] of [[13, 12], [24, 14], [35, 11]]) for (let j = 0; j < 9; j++) for (let i = 0; i < w; i++) { const u = (i - w / 2 + 0.5) / (w / 2), v = (j - 8) / 8.5; if (u * u + v * v > 1) continue; img.px(cx - (w >> 1) + i, 36 + j, idx(BR, 4 + (u > 0.2 && v < -0.2 ? 1 : 0) - (v > -0.2 ? 0 : 0))); }
  for (const x of [11, 15, 23, 27, 34]) { img.px(x, 39, BR[3]); img.px(x + 1, 40, BR[2]); }
  const sh = new Shape(46, 70); sh.poly([[3, 43], [43, 43], [38, 60], [8, 60]], 1); render(img, sh, { 1: cy(Ea, 4, { hi: 1 }) });
  woven(img, 6, 45, 34, 15, Ea, 4); for (let x = 3; x < 44; x++) { img.px(x, 43, Ea[5]); img.px(x, 44, Ea[4]); }
  return done(img);
}
// a candle beam: a rough oak beam hung by two chains, four iron cups spiked with candles of different burn
function candleBeam() {
  const img = new Img(66, 72), fl = [];
  chainV(img, 9, 0, 26); chainV(img, 56, 0, 26); ringF(img, 9, 3, 2.5, I, 3, 1); ringF(img, 56, 3, 2.5, I, 3, 1);
  beamH(img, 2, 26, 62, 7, Wd, 3, { grain: (i, j) => (hash(i >> 3, j, 6) > 0.82 ? -1 : 0) }); for (const x of [8, 55]) { block(img, x - 1, 24, 4, 4, I, 4); }
  for (const [x, h] of [[12, 9], [26, 13], [40, 7], [53, 11]]) { for (let j = 0; j < 4; j++) for (let i = -4; i < 5; i++) if (Math.abs(i) <= 4 - (j > 1 ? 1 : 0) - (j > 2 ? 1 : 0)) img.px(x + i, 22 + j, idx(I, 3 + (i > 1 ? 1 : i < -1 ? -1 : 0) + (j === 0 ? 1 : 0)));
    img.px(x, 25, I[2]); const p = candleAt(img, x - 1, 22, h, { drip: x === 26 }); fl.push(p); for (let q = 0; q < 2; q++) img.px(x - 1 + q, 33 + q, Wd[1]); }
  return { img: done(img), flames: fl };
}
// a lantern hung on a long chain from the vault: a tall iron cage, horn panes, a cap and ring
function hungLantern() {
  const img = new Img(26, 78);
  chainV(img, 13, 0, 36); ringF(img, 13, 37, 3, I, 3, 1);
  const hood = new Shape(26, 78); hood.poly([[6, 46], [20, 46], [24, 54], [2, 54]], 1); hood.rect(3, 54, 20, 2, 2); hood.rect(3, 56, 2, 20, 3); hood.rect(21, 56, 2, 20, 3); hood.rect(3, 76, 20, 2, 2); hood.rect(10, 41, 6, 6, 2);
  render(img, hood, { 1: bx(I, 3, { hi: 1 }), 2: bx(I, 3), 3: cy(I, 3) });
  for (let j = 56; j < 76; j++) for (let i = 5; i < 21; i++) img.px(i, j, E.bronze[1 + (i > 14 ? 1 : 0)]);
  for (let j = 58; j < 74; j++) img.px(13, j, E.bronze[3]);
  for (let j = 70; j < 75; j++) for (let i = 8; i < 18; i++) img.px(i, j, FL[1]);
  for (let j = 64; j < 71; j++) img.px(12 + (j & 1), j, FL[3 - (j > 67 ? 1 : 0)]);
  return { img: done(img), flames: [[13, 70]] };
}
// bunches of dried herbs tied by the stalks and hung head-down from a rod on two cords: sage, thyme, rue, bay
function driedHerbs() {
  const img = new Img(52, 50);
  cord(img, 4, 0, 4, 8, Ea, 3); cord(img, 47, 0, 47, 8, Ea, 3); block(img, 1, 8, 50, 3, Wd, 4); img.hline(1, 50, 8, Wd[5]);
  for (const [x, len, w, R, b] of [[8, 30, 8, E.leaf, 3], [21, 36, 10, E.grass, 3], [34, 26, 7, E.bark, 4], [44, 32, 8, E.grass, 2]]) {
    for (let y = 11; y < 18; y++) { img.px(x, y, Wd[3]); img.px(x + 1, y, Wd[4]); } for (let y = 15; y < 18; y++) img.px(x - 1, y, Lt[3]), img.px(x + 2, y, Lt[3]);
    for (let j = 0; j < len - 7; j++) { const hw = Math.min(w / 2, 1.5 + j * 0.45) * (j > len - 12 ? 1 - (j - (len - 12)) / 10 : 1); for (let q = Math.round(x + 0.5 - hw); q < Math.round(x + 0.5 + hw); q++) { const u = (q - x + hw) / (hw * 2 || 1), n = hash(q >> 1, j >> 1, x); img.px(q, 18 + j, idx(R, b + (u > 0.65 ? 1 : u < 0.25 ? -1 : 0) + (n > 0.7 ? 1 : n < 0.2 ? -1 : 0))); } }
    for (let q = x - 2; q < x + 4; q++) img.px(q, 20, Lt[3 + (q > x ? 1 : 0)]); }
  return done(img);
}

// a tackle: an iron block on a chain from the vault, a rope reeved through its sheave and a lower hook with a rope tail
function tackle() {
  const img = new Img(34, 84);
  chainV(img, 16, 0, 16); block(img, 12, 15, 10, 3, I, 4);
  for (let j = 0; j < 14; j++) for (let i = 0; i < 14; i++) { const dx = i - 6.5, dy = j - 6.5; if (dx * dx + dy * dy > 49) continue; const d = Math.hypot(dx, dy); img.px(10 + i, 18 + j, d < 2 ? I[5] : d > 5.5 ? I[3 + (dx - dy > 3 ? 1 : 0)] : I[1 + (dx > 0 ? 1 : 0)]); }
  block(img, 8, 20, 2, 10, Wd, 3); block(img, 24, 20, 2, 10, Wd, 3); block(img, 8, 29, 18, 3, Wd, 4);
  for (let y = 32; y < 60; y++) { img.px(10, y, y % 3 ? Ea[3] : Ea[2]); img.px(11, y, Ea[4]); img.px(23, y, y % 3 ? Ea[3] : Ea[2]); img.px(24, y, Ea[4]); }
  block(img, 10, 60, 14, 5, Wd, 3); ringF(img, 17, 68, 4, I, 3, 2); for (let k = 0; k < 6; k++) { img.px(12 + k, 74 - (k > 3 ? k - 3 : 0), I[3 + (k > 3 ? 1 : 0)]); }
  img.px(11, 70, I[2]); img.px(10, 71, I[2]);
  for (let y = 32; y < 78; y += 1) img.px(29, y, y % 3 ? Ea[3] : Ea[2]); cord(img, 23, 22, 29, 32, Ea, 3);
  return done(img);
}
// dried stockfish on a line: five flattened cod hung by the tails on a rope between two hooks
function stockfish() {
  const img = new Img(56, 54);
  img.hline(0, 55, 3, Ea[3]); img.hline(0, 55, 4, Ea[4]); for (const x of [2, 53]) { for (let y = 0; y < 8; y++) img.px(x, y, I[3]); }
  for (let k = 0; k < 5; k++) { const x = 6 + k * 10; for (let y = 5; y < 9; y++) img.px(x, y, Ea[3]); fish(img, x, 9, [34, 26, 40, 30, 22][k], k % 2 ? E.bronze : W, k % 2 ? 3 : 1); }
  return done(img);
}

// the baker's kneading trough: a hollowed-oak trough on trestle legs, dough heaped and floured, a scraper beside it
function breadTrough() {
  const img = new Img(64, 44), sh = new Shape(64, 44);
  sh.poly([[2, 14], [62, 14], [56, 28], [8, 28]], 1); sh.line(12, 28, 8, 43, 2, 3); sh.line(52, 28, 56, 43, 2, 3); sh.rect(10, 38, 44, 2, 2);
  render(img, sh, { 1: cH(Wd, 3), 2: bx(Wd, 3), 3: cy(Wd, 3) });
  for (let x = 6; x < 60; x += 12) for (let y = 15; y < 27; y++) img.px(x, y, Wd[1]);
  for (let x = 4; x < 60; x++) { const e = Math.abs((x - 28) / 22), top = 6 + Math.round(Math.min(1, e * e) * 8); if (e > 1.1) continue; for (let y = top; y < 15; y++) img.px(x, y, W[x > 34 ? 2 : x > 14 ? 1 : 0] + 0 === 0 ? GB[2] : GB[x > 34 ? 4 : x > 16 ? 3 : 2]); if (top < 15) img.px(x, top, GB[4]); }
  for (let x = 2; x < 62; x++) { img.px(x, 14, Wd[5]); img.px(x, 15, Wd[4]); }
  rod(img, 38, 9, 58, 13, Wd, 4, 2); block(img, 34, 7, 6, 4, I, 4);
  return done(img);
}

// ---------------------------------------------------------------- the low front-layer pieces (at most 40 px)
// three bottles lying on the floor, one with its neck knocked off
function bottlesLying() { const img = new Img(40, 18); bottleH(img, 2, 12, 17, {}); bottleH(img, 16, 8, 15, { dir: -1 }); bottleH(img, 20, 14, 18, {}); for (let x = 8; x < 18; x++) img.px(x, 16, CP[1]); return done(img); }
// shavings and chips of oak round a stave end
function shavings() { const img = new Img(40, 14); for (let k = 0; k < 14; k++) { const x = 2 + ((k * 13) % 34), y = 8 + ((k * 5) % 5); for (let q = 0; q < 4; q++) img.px(x + q, y - (q === 1 || q === 2 ? 1 : 0) + (k % 2 ? 1 : 0), Wd[q < 2 ? 5 : 4]); img.px(x + 3, y + 1, Wd[3]); } for (let x = 5; x < 28; x++) { img.px(x, 10, Wd[2]); img.px(x, 11, Wd[3]); } for (let y = 6; y < 12; y++) { img.px(5, y, Wd[3]); img.px(6, y, Wd[4]); } return done(img); }
// a coil of rope
function ropeCoil() { const img = new Img(34, 18);
  for (const [x, y, w] of [[3, 10, 28], [1, 5, 30], [4, 0, 26]]) { for (let j = 0; j < 5; j++) for (let i = 0; i < w; i++) { const e = Math.abs((i + 0.5) / w * 2 - 1); if (e > 0.96 && (j === 0 || j === 4)) continue; const tw = (i + j) % 4 < 2; img.px(x + i, y + j + (e > 0.9 ? 0 : 0), idx(Ea, 3 + (j < 2 ? 1 : j > 3 ? -1 : 0) + (tw ? 0 : 1) - (i < 2 ? 1 : 0))); } }
  for (let k = 0; k < 5; k++) { img.px(30 + (k >> 1), 11 + k, Ea[3 + (k % 2)]); } return done(img); }
// a bung mallet, three bungs and a bung-starter on the floor
function malletBungs() { const img = new Img(40, 16); block(img, 2, 5, 12, 9, Wd, 4); img.hline(2, 13, 5, Wd[5]); img.hline(2, 13, 8, Wd[2]); img.hline(2, 13, 11, Wd[2]); for (let x = 14; x < 36; x++) { img.px(x, 8, Wd[3]); img.px(x, 9, Wd[4]); } for (const x of [24, 30, 35]) { block(img, x, 11, 4, 4, Wd, 5); } return done(img); }
// a candle stub in a clay dish on the floor
function candleDish() { const img = new Img(22, 18); for (let i = 3; i < 19; i++) { const e = Math.abs(i - 10.5) / 8; img.px(i, 13 + Math.round(e * 1), Ea[3 + (i > 11 ? 1 : 0)]); img.px(i, 14, Ea[2]); } img.hline(5, 17, 15, Ea[1]); for (let x = 7; x < 15; x++) img.px(x, 12 + (x > 10 ? 1 : 0), W[0]);
  const p = candleAt(img, 10, 13, 5, { drip: true }); return { img: done(img), flames: [p] }; }
// a tin lantern low on the floor: a punched tin drum on a stand with a candle inside
function tinLantern() { const img = new Img(24, 30); block(img, 6, 20, 12, 3, I, 4); for (let j = 8; j < 20; j++) for (let i = 7; i < 17; i++) img.px(i, j, ((i + j) % 3 === 0) ? E.flame[2] : I[2 + (i > 12 ? 1 : 0)]); block(img, 6, 6, 12, 2, I, 4); ringF(img, 12, 3, 2.5, I, 3, 1); block(img, 8, 23, 3, 3, I, 3); block(img, 14, 23, 3, 3, I, 3);
  return { img: done(img), flames: [[12, 14]] }; }
// a rat trap: a spring-bar trap on a board with a wedge of cheese on the bait pan
function ratTrap() { const img = new Img(24, 12); block(img, 1, 6, 22, 4, Wd, 3); block(img, 3, 3, 3, 5, I, 4); for (let x = 5; x < 18; x++) img.px(x, 3 - (x > 14 ? 1 : 0), I[4]); img.px(17, 2, I[5]); for (let j = 0; j < 4; j++) for (let i = 0; i < 6 - j; i++) img.px(15 + i, 4 + j - 0, j === 0 ? BR[5] : W[1 + (i > 2 ? 1 : 0)]); return done(img); }
// a slumped half-empty sack
function sackSlump() { const img = new Img(36, 26); for (let j = 0; j < 20; j++) { const hw = j < 6 ? 6 + j * 1.4 : 14 - (j - 6) * 0.1; for (let x = Math.round(18 - hw); x < Math.round(18 + hw); x++) { const u = (x - 18 + hw) / (hw * 2); img.px(x, 6 + j, idx(Z.ragB, 2 + (u > 0.65 ? 1 : u < 0.2 ? -1 : 0) + (j < 1 ? 1 : 0) + (hash(x >> 2, j >> 2, 3) > 0.76 ? (u > 0.5 ? 1 : -1) : 0) - (j > 18 ? 1 : 0))); } }
  for (let x = 12; x < 22; x++) img.px(x, 6 - (x > 13 && x < 20 ? 1 : 0), Z.ragB[1 + (x > 17 ? 2 : 0)]); for (const x of [26, 29, 31, 33]) img.px(x, 25, Ea[4]); return done(img); }
// a pail with a dipper standing in it
function pailLadle() { const img = new Img(26, 30); staved(img, 11, 10, 28, 8, 6.5, { hoops: [0.15, 0.8], seed: 8, N: 5 }); for (let x = 3; x < 20; x++) img.px(x, 10, E.water[3]); rod(img, 17, 2, 21, 12, Wd, 4, 2); rod(img, 17, 2, 14, 24, Wd, 4, 2); return done(img); }
// a dropped pewter cup and a spreading dark-red puddle
function spilledCup() { const img = new Img(40, 14);
  for (let x = 2; x < 38; x++) { const e = Math.abs((x - 20) / 18), h = Math.round(3 * (1 - e * e)); for (let y = 11 - h; y < 12; y++) img.px(x, y, y === 11 - h ? E.glassV[2] : y > 10 ? E.glassV[0] : E.glassV[1]); }
  for (let x = 12; x < 26; x++) img.px(x, 9, E.glassV[3]);                                    // the glossy highlight stripe
  for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) img.px(8 + i, 3 + j, E.iron[Math.max(1, 3 + (j < 1 ? 2 : j > 4 ? -1 : 0) + (i > 5 ? 1 : 0))]); for (let j = 4; j < 8; j++) img.px(16, j, E.iron[3]); for (let x = 9; x < 15; x++) img.px(x, 3, E.glassV[1]);
  return done(img); }

export const ITEMS = [
  P('bread_trough', 'Baker\'s kneading trough with dough', 'floor', breadTrough),
  P('ham_pair', 'Pair of hams on a hook-bar', 'ceil', hamPair),
  P('sausage_loops', 'Sausage loops on a hung rod', 'ceil', sausageLoops),
  P('garlic_braid', 'Garlic braid on a cord', 'ceil', garlicBraid),
  P('cheese_nets', 'Cheeses in cord nets on a ring', 'ceil', cheeseNets),
  P('bread_basket', 'Bread basket hung from the vault', 'ceil', breadBasket),
  P('candle_beam', 'Chained beam with four candle cups', 'ceil', candleBeam),
  P('hung_lantern', 'Horn lantern on a long chain', 'ceil', hungLantern),
  P('dried_herbs', 'Dried herb bunches on a hung rod', 'ceil', driedHerbs),
  P('tackle_block', 'Rope tackle with a block and hook', 'ceil', tackle),
  P('stockfish_line', 'Stockfish on a line', 'ceil', stockfish),
  P('bottles_lying', 'Three bottles lying loose', 'floor', bottlesLying, 'front'),
  P('oak_shavings', 'Oak shavings round a stave', 'floor', shavings, 'front'),
  P('rope_coil', 'Coil of rope', 'floor', ropeCoil, 'front'),
  P('mallet_bungs', 'Bung mallet and bungs', 'floor', malletBungs, 'front'),
  P('candle_dish', 'Candle stub in a clay dish', 'floor', candleDish, 'front'),
  P('tin_lantern', 'Punched tin lantern', 'floor', tinLantern, 'front'),
  P('rat_trap', 'Rat trap baited with cheese', 'floor', ratTrap, 'front'),
  P('sack_slump', 'Slumped half-empty sack', 'floor', sackSlump, 'front'),
  P('pail_dipper', 'Pail with a dipper', 'floor', pailLadle, 'front'),
  P('spilled_cup', 'Dropped cup in a wine puddle', 'floor', spilledCup, 'front'),
];
