// Cloister scenery, part A: garden furniture and statuary on the floor.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, G, W, BR, Ea, DP, OL, done, bx, cy, cH, ba, mk, block, chainV, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, pot, up, dn, over, sphere, cord, flame, planks, postV } from './_scenery_kit.mjs';
const TC = E.hall;

// a herm: a square tapering marble shaft with a bearded head, two stub arms, on a stepped foot
function herm() {
  const img = new Img(30, 76), sh = new Shape(30, 76);
  sh.rect(3, 68, 24, 8, 1); sh.rect(5, 64, 20, 4, 2);                                         // stepped foot
  sh.poly([[8, 24], [22, 24], [23, 64], [7, 64]], 3);                                          // the shaft, narrowing upward
  sh.rect(4, 36, 5, 5, 4); sh.rect(21, 36, 5, 5, 4);                                           // the stub arms
  sh.rect(6, 22, 18, 3, 2);                                                                    // the head's collar block
  sh.ell(15, 12, 7, 9.5, 5);                                                                   // the head
  render(img, sh, { 1: bx(M, 4), 2: bx(M, 4), 3: bx(M, 4, { hi: 1 }), 4: bx(M, 4), 5: ba(M, 4) });
  // bearded face: hair mass above the brow, a beard hanging to the collar, nose, eyes, mouth
  for (let y = 4; y < 9; y++) for (let x = 8; x < 23; x++) if (img.a(x, y)) img.px(x, y, M[(x + (y >> 1)) % 3 === 0 ? 3 : x > 16 ? 5 : 4]);
  for (let y = 15; y < 23; y++) for (let x = 9; x < 22; x++) { const hw = 6.5 - (y - 15) * 0.3; if (Math.abs(x + 0.5 - 15) < hw) img.px(x, y, M[(x + y) % 4 === 0 ? 3 : x > 15 ? 5 : 4]); }
  img.vline(15, 10, 14, M[3]); img.px(16, 14, M[6]); img.hline(11, 13, 10, M[2]); img.hline(17, 19, 10, M[2]); img.px(12, 11, M[1]); img.px(18, 11, M[1]); img.hline(13, 17, 16, M[2]);
  // a carved band and a lozenge on the shaft, drip stains, moss at the foot
  img.hline(8, 21, 28, M[6]); img.hline(8, 21, 29, M[2]); img.hline(7, 22, 60, M[6]); img.hline(7, 22, 61, M[2]);
  veins(img, 7, 30, 16, 32, 5, 2); veins(img, 3, 66, 24, 10, 8, 1); moss(img, 3, 58, 24, 18, 4, 0.8);
  img.px(10, 44, M[2]); img.px(10, 45, M[2]); img.px(19, 47, M[2]); img.px(19, 48, M[2]);
  return done(img);
}

// a garden bench: a marble seat on two end slabs with paw feet, a pierced back with trefoils
function gardenBench() {
  const img = new Img(58, 44), sh = new Shape(58, 44);
  sh.rect(3, 22, 52, 5, 1);                                                                    // the seat slab
  sh.rect(4, 27, 8, 16, 2); sh.rect(46, 27, 8, 16, 2); sh.rect(2, 41, 12, 3, 3); sh.rect(44, 41, 12, 3, 3);   // end slabs and feet
  sh.rect(5, 6, 48, 4, 4); sh.rect(5, 10, 4, 12, 4); sh.rect(49, 10, 4, 12, 4);                // back rail and its posts
  sh.rect(9, 17, 40, 5, 4);                                                                    // the back's lower rail
  render(img, sh, { 1: bx(M, 5), 2: bx(M, 4), 3: bx(M, 3), 4: bx(M, 5) });
  // trefoil piercings in the back: three round holes with the court's dark behind
  for (const cx of [17, 29, 41]) { for (const [dx, dy] of [[-2, 1], [2, 1], [0, -2]]) for (let j = -2; j <= 1; j++) for (let i = -2; i <= 1; i++) if (i * i + j * j < 4.5) img.px(cx + dx + i, 12 + dy + j, M[1]); }
  for (const cx of [17, 29, 41]) { for (let x = cx - 4; x < cx + 5; x++) if (img.get(x, 15) === M[1]) img.px(x, 15, M[2]); }
  // a scroll on each end slab, a paw foot, a cushion of moss
  for (const x0 of [5, 47]) { img.hline(x0 + 1, x0 + 5, 30, M[6]); img.hline(x0 + 1, x0 + 5, 31, M[2]); ringF(img, x0 + 3, 35, 2, M, 5, 1); img.px(x0 + 3, 35, M[1]); }
  veins(img, 4, 22, 50, 6, 11, 3, 1); veins(img, 5, 6, 48, 4, 3, 1); moss(img, 2, 36, 54, 8, 6, 0.9); moss(img, 3, 22, 50, 5, 9, 0.35);
  return done(img);
}

// a rose arch: two posts and a pointed lath hoop, roses and leaf trained over it, a gate-gap beneath
function roseArch() {
  const img = new Img(50, 90), sh = new Shape(50, 90);
  sh.rect(5, 30, 3, 60, 1); sh.rect(42, 30, 3, 60, 1);
  sh.curve([[6, 32], [7, 18], [14, 7], [25, 1], [36, 7], [43, 18], [44, 32]], 2, 3, 30);
  for (const y of [40, 52, 64, 76]) sh.rect(8, y, 34, 1, 3);                                  // (laths drawn only beside the posts below)
  render(img, sh, { 1: cy(Wd, 3), 2: cy(Wd, 3, { hi: 1 }), 3: bx(Wd, 3) });
  // the cross-laths only on each side panel, 8 wide, so the doorway stays open
  for (let y = 36; y < 88; y++) for (let x = 8; x < 42; x++) if (x > 15 && x < 35) img.px(x, y, 0);
  for (let y = 38; y < 86; y += 8) { img.hline(8, 15, y, Wd[4]); img.hline(34, 41, y, Wd[4]); }
  for (let k = 0; k < 6; k++) { rod(img, 8, 38 + k * 8, 15, 46 + k * 8, Wd, 4, 1); rod(img, 15, 38 + k * 8, 8, 46 + k * 8, Wd, 3, 1); rod(img, 34, 38 + k * 8, 41, 46 + k * 8, Wd, 4, 1); rod(img, 41, 38 + k * 8, 34, 46 + k * 8, Wd, 3, 1); }
  // the climber: leaf masses along the posts and over the arch, roses (crimson, one pale) in clumps
  const pts = []; for (let t = 0; t <= 1; t += 0.02) { const a = t * Math.PI; pts.push([25 - Math.cos(a) * 19, 33 - Math.sin(a) * 31 + (Math.sin(t * 20) * 1.5)]); }
  pts.forEach(([x, y], i) => { if (i % 2 === 0) { lf(img, Math.round(x) - 1, Math.round(y) - 1, 4, GR); lf(img, Math.round(x) + 1, Math.round(y) + (hash(i, 1) > 0.5 ? 1 : -2), 3, GR); } });
  for (let y = 36; y < 88; y += 4) { for (const x of [3, 9, 38, 44]) if (hash(x, y, 2) > 0.35) lf(img, x + Math.round(hash(y, x, 5) * 3), y, hash(x, y) > 0.5 ? 4 : 3, GR); }
  for (const [x, y, r] of [[8, 14, 2], [20, 4, 2], [31, 5, 2], [41, 16, 2], [5, 44, 2], [43, 56, 2], [6, 68, 2], [44, 40, 1], [16, 3, 1]]) bloom(img, x, y, E.carpet, 3 + (hash(x, y) > 0.7 ? 1 : 0), r);
  bloom(img, 36, 9, E.wax, 1, 2); bloom(img, 4, 60, E.wax, 1, 1);
  img.rect(3, 88, 6, 2, Ea[2]); img.rect(41, 88, 6, 2, Ea[2]);
  return done(img);
}

// a tool tub: a hooped half-barrel of rainwater and grit with a spade, a rake and a hoe standing in it, heads up
function toolLean() {
  const img = new Img(40, 76), sh = new Shape(40, 76);
  sh.poly([[6, 54], [34, 54], [32, 75], [8, 75]], 1);
  render(img, sh, { 1: cy(Wd, 3, { tone: (x) => (x % 5 === 0 ? -1 : 0) }) });
  img.hline(6, 33, 54, Wd[5]); img.hline(7, 32, 55, Wd[2]); hoop(img, 60, 7, 33, I, 3, 2); hoop(img, 70, 8, 32, I, 3, 2); img.hline(8, 31, 74, Wd[1]);
  for (let x = 7; x < 33; x++) if (x % 6 < 4) img.px(x, 56, E.water[x > 22 ? 3 : 2]);
  // handles rise out of the tub at three leans
  rod(img, 14, 56, 11, 14, Wd, 4, 2); rod(img, 20, 56, 22, 4, Wd, 3, 2); rod(img, 27, 56, 31, 20, Wd, 4, 2);
  // spade (left): a D grip and a steel blade shown low in the tub is hidden; the grip crowns the handle
  img.hline(8, 13, 12, Wd[5]); img.hline(8, 13, 13, Wd[3]); img.vline(8, 12, 15, Wd[3]); img.vline(13, 12, 15, Wd[4]);
  // rake (middle): the crossbar head at the top, tines up (a leaf rake stored head-up)
  img.hline(15, 30, 3, I[5]); img.hline(15, 30, 4, I[4]); for (let x = 15; x < 31; x += 3) { img.px(x, 2, I[4]); img.px(x, 1, I[3]); img.px(x + 1, 2, I[2]); }
  // hoe (right): a bent iron neck and a flat blade, edge up
  img.hline(29, 36, 19, I[5]); img.hline(29, 36, 20, I[4]); img.vline(36, 14, 19, I[4]); img.hline(34, 36, 13, I[5]); img.px(37, 13, I[3]);
  // a pair of shears hung on the rim by a cord
  img.px(34, 52, I[5]); img.px(35, 51, I[5]); img.px(33, 53, I[4]); img.vline(34, 54, 57, I[3]);
  return done(img);
}

// a gardener's barrow: a wooden tray on one iron-shod wheel, loaded with dark earth, bulbs and a trowel
function barrow() {
  const img = new Img(50, 32), sh = new Shape(50, 32);
  sh.poly([[10, 8], [38, 8], [34, 20], [14, 20]], 1);                                         // the tray
  sh.rect(30, 20, 18, 2, 2); sh.rect(2, 22, 16, 2, 2);                                        // the handles
  sh.rect(36, 20, 2, 11, 3); sh.rect(12, 20, 2, 11, 3);                                       // the legs (the wheel stands under the front)
  render(img, sh, { 1: bx(Wd, 3), 2: cH(Wd, 4), 3: bx(Wd, 3) });
  for (let x = 12; x < 37; x++) { img.px(x, 8, Wd[5]); img.px(x, 9, Wd[2]); }
  for (let x = 11; x < 37; x++) for (let y = 4; y < 8; y++) { const h = 3 + Math.round(Math.sin(x * 0.6) * 1.2 + hash(x >> 1, 7) * 1.5); if (8 - y <= h) img.px(x, y, Ea[hash(x, y, 3) > 0.7 ? 5 : x > 24 ? 4 : 3]); }
  for (const [x, y] of [[16, 2], [22, 3], [29, 1]]) { sh && 0; img.px(x, y, E.wax[1]); img.px(x + 1, y, E.wax[2]); img.px(x, y + 1, E.wax[0]); img.px(x + 1, y + 1, E.wax[1]); }
  rod(img, 31, 6, 36, 2, Wd, 4, 1); img.hline(26, 30, 4, I[5]); img.hline(27, 30, 5, I[3]);   // the trowel
  // the wheel: iron-shod felloe, spokes, hub
  const cx = 24, cyy = 24; ringF(img, cx, cyy, 7, Wd, 3, 2); ringF(img, cx, cyy, 7.8, I, 3, 1);
  for (let a = 0; a < 6; a++) { const t = a * Math.PI / 3 + 0.3; img.line(cx, cyy, Math.round(cx + Math.cos(t) * 6), Math.round(cyy + Math.sin(t) * 6), Wd[3]); }
  img.px(cx, cyy, I[5]); img.px(cx + 1, cyy, I[3]); img.px(cx, cyy + 1, I[2]);
  img.hline(2, 4, 32, 0);
  return done(img);
}

// a straw skep on a stone stand: a coiled beehive with a low entrance, on a slab held by two stone posts
function beeSkep() {
  const img = new Img(34, 42), sh = new Shape(34, 42);
  sh.rect(3, 26, 28, 3, 1); sh.rect(6, 29, 5, 12, 2); sh.rect(23, 29, 5, 12, 2);
  render(img, sh, { 1: bx(M, 4), 2: bx(M, 3, { hi: 1 }) });
  veins(img, 3, 26, 28, 3, 2, 1); moss(img, 4, 30, 24, 12, 3, 0.7);
  // the dome: coiled straw bands (each band a row, bound with bramble splits)
  for (let y = 4; y < 26; y++) { const v = (y - 4) / 22, hw = 13 * Math.sqrt(Math.max(0, 1 - Math.pow(1 - v * 1.05, 2))); const band = Math.floor((y - 4) / 3); for (let x = Math.round(17 - hw); x < Math.round(17 + hw); x++) { const u = (x - (17 - hw)) / (2 * hw); let t = 3 + (u > 0.65 ? 1 : u < 0.22 ? -1 : 0); if ((y - 4) % 3 === 2) t -= 2; else if ((y - 4) % 3 === 0) t += 1; if (band % 2 && (x + band) % 5 === 0) t -= 1; img.px(x, y, idx(E.wood, t + 1 + (hash(x, band, 4) > 0.8 ? 1 : 0))); } }
  img.hline(15, 19, 3, Wd[5]); img.px(16, 2, Wd[4]); img.px(17, 2, Wd[5]);                     // a twisted knob at the crown
  for (let y = 21; y < 26; y++) for (let x = 14; x < 21; x++) if (y > 21 + Math.abs(x - 17.5) * 0.4) img.px(x, y, DP[1]);   // the entrance
  img.hline(13, 21, 26, Wd[2]);
  for (const [x, y] of [[9, 24], [25, 25], [11, 27]]) { img.px(x, y, E.gold[3]); img.px(x + 1, y, E.gold[2]); }   // a few bees at the door
  return done(img);
}

// a stack of clay pots, rims up, with a trowel and a trailing geranium in the top one
function potStack() {
  const img = new Img(34, 38);
  for (const [cx, y, w, h, b] of [[10, 22, 16, 15, 4], [26, 28, 14, 9, 4], [10, 12, 14, 12, 4], [10, 5, 12, 10, 5]]) pot(img, cx, y, w, h, TC, b);
  for (let x = 4; x < 16; x += 3) { img.px(x, 2, GR[3]); }
  for (let k = 0; k < 6; k++) lf(img, 4 + k * 2, 3 - (k % 2) * 2, k % 2 ? 4 : 3, GR);
  bloom(img, 6, 1, E.carpet, 4, 1); bloom(img, 14, 2, E.carpet, 3, 1);
  moss(img, 2, 28, 30, 10, 3, 0.5);
  return done(img);
}

// a pricket stand: an iron post on a tripod foot, a ring-shaped tray of sand and spikes, five votive candles, all with their own flames
function pricketStand() {
  const img = new Img(40, 60), sh = new Shape(40, 60);
  sh.rect(19, 24, 3, 32, 1); sh.line(20, 53, 5, 59, 2, 2); sh.line(20, 53, 35, 59, 2, 2); sh.rect(15, 50, 11, 3, 3);
  sh.poly([[4, 22], [37, 22], [32, 29], [9, 29]], 4); sh.rect(3, 20, 35, 3, 5);
  render(img, sh, { 1: cy(I, 3), 2: bx(I, 3), 3: bx(I, 3, { hi: 1 }), 4: bx(I, 3), 5: bx(I, 4) });
  for (let x = 6; x < 35; x++) img.px(x, 23, E.hall[1]);                                      // sand seen in the tray
  rivets(img, [[9, 25], [29, 25]]);
  // the candles in the tray, each on its own iron spike with a cup below the wax; unequal heights
  const flames = [];
  for (const [x, h] of [[7, 9], [14, 12], [21, 8], [28, 11], [34, 6]]) { for (let j = 0; j < h; j++) { img.px(x, 19 - j, E.wax[1]); img.px(x + 1, 19 - j, E.wax[2]); }
    img.px(x, 20, I[4]); img.px(x + 1, 20, I[5]); img.px(x + 1, 19 - h, E.wax[2]); img.px(x, 19 - h, E.wax[1]); img.px(x + 1, 18 - h, I[1]);
    img.hline(x - 1, x + 2, 19, I[3]);
    flames.push([x + 1, 17 - h]); }
  img.hline(15, 25, 53, I[5]);
  return { img: done(img), flames };
}

// a holy-water stoup: a shallow basin on a turned stem, with water in it and a bronze ladle hung on the rim
function stoup() {
  const img = new Img(30, 44), sh = new Shape(30, 44);
  sh.turn(15, [[8, 11], [10, 12], [12, 9], [15, 6], [16, 3], [18, 3.4], [30, 3.4], [32, 5], [34, 4.4], [38, 6], [38, 8], [40, 11], [44, 11]], 1);
  render(img, sh, { 1: cy(M, 5) });
  for (let x = 4; x < 26; x++) { img.px(x, 8, M[7]); } img.hline(6, 24, 9, WT[3]); img.hline(8, 22, 10, WT[2]); img.hline(10, 22, 9, E.glass[4]);
  img.hline(7, 23, 11, M[2]); img.hline(11, 19, 22, M[7]); img.hline(11, 19, 23, M[2]); img.hline(9, 21, 33, M[6]); img.hline(9, 21, 34, M[2]);
  img.hline(8, 23, 12, M[3]);
  for (let y = 15; y < 30; y += 7) img.hline(12, 18, y, M[2]);
  veins(img, 5, 12, 20, 30, 3, 2); moss(img, 5, 38, 20, 6, 3, 0.7);
  // a bronze ladle hanging on the rim by its hook
  img.vline(24, 6, 12, BZ[4]); img.px(25, 6, BZ[5]); img.hline(24, 25, 4, BZ[5]); img.hline(23, 26, 12, BZ[4]); img.hline(23, 26, 13, BZ[3]);
  return done(img);
}

// a stone reading lectern: a carved block with a sloped top, a folio open on it held by an iron bar, a step at the foot
function stoneLectern() {
  const img = new Img(40, 48), sh = new Shape(40, 48);
  sh.rect(4, 42, 32, 6, 1); sh.rect(10, 20, 20, 22, 2); sh.poly([[4, 20], [36, 14], [36, 20], [4, 26]], 3); sh.rect(8, 40, 24, 2, 4);
  render(img, sh, { 1: bx(M, 4), 2: bx(M, 4, { hi: 1 }), 3: bx(M, 5), 4: bx(M, 3) });
  // trefoil niche on the front
  for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j < 9 && (j > 0 || Math.abs(i) < 3)) img.px(20 + i, 33 + j, M[2]);
  for (const [dx, dy] of [[-2, 1], [2, 1], [0, -2]]) for (let j = -2; j <= 1; j++) for (let i = -2; i <= 1; i++) if (i * i + j * j < 4) img.px(20 + dx + i, 32 + dy + j, M[1]);
  // the open book on the slope: two pages, a dark binding, a ribbon
  for (let x = 7; x < 33; x++) { const y0 = 24 - Math.round((x - 4) * 6 / 32); const left = x < 20; for (let j = 0; j < 4; j++) img.px(x, y0 - 4 + j, E.wax[left ? 1 : 2]); img.px(x, y0 - 5, E.hall[2]); img.px(x, y0, E.hall[2]); }
  img.vline(19, 18, 24, E.hall[1]); img.vline(20, 18, 24, E.hall[3]);
  for (let x = 9; x < 18; x += 2) img.hline(x, x + 1, 21 - Math.round((x - 4) * 0.19), E.wax[0]); for (let x = 22; x < 31; x += 2) img.hline(x, x + 1, 20 - Math.round((x - 4) * 0.19), E.wax[1]);
  img.vline(21, 24, 29, E.carpet[3]);
  veins(img, 10, 20, 20, 22, 4, 2); moss(img, 4, 38, 32, 10, 5, 0.8);
  return done(img);
}

// a marble amphora in a three-legged bronze stand: pointed jar, two strap handles, a stand ring
function amphoraStand() {
  const img = new Img(34, 56), sh = new Shape(34, 56);
  sh.turn(17, [[2, 4], [4, 6], [8, 3], [10, 3], [14, 6], [20, 9.5], [28, 9], [36, 5], [42, 2.4], [44, 2]], 1);
  sh.curve([[12, 10], [4, 11], [4, 22], [10, 24]], 2, 2, 20); sh.curve([[22, 10], [30, 11], [30, 22], [24, 24]], 2, 2, 20);
  sh.ring(17, 41, 7, 9, 3, -Math.PI, 0); sh.line(9, 41, 6, 55, 3, 2); sh.line(25, 41, 28, 55, 3, 2); sh.line(17, 44, 17, 55, 3, 1);
  render(img, sh, { 1: cy(M, 5), 2: cy(M, 4), 3: cy(BZ, 2) });
  img.hline(12, 22, 12, M[2]); img.hline(11, 23, 13, M[7]); img.hline(10, 24, 26, M[2]);
  // a band of meander (Greek key) round the belly in dark, and a rosette on the shoulder
  for (let x = 9; x < 25; x++) { if (img.a(x, 28)) { img.px(x, 28, M[2]); img.px(x, 31, M[2]); if (x % 4 < 2) img.px(x, 29, M[2]); else img.px(x, 30, M[2]); } }
  for (const [x, y] of [[15, 18], [19, 18], [17, 17], [17, 19]]) img.px(x, y, M[3]);
  veins(img, 8, 14, 18, 24, 6, 2); img.hline(5, 28, 54, BZ[2]);
  return done(img);
}

// a putto on a drum: a plump winged child of marble, one chubby leg forward, holding a dolphin aloft
function puttoPlinth() {
  const img = new Img(40, 66), sh = new Shape(40, 66);
  sh.rect(7, 52, 26, 14, 1); sh.rect(5, 60, 30, 6, 2); sh.rect(9, 49, 22, 3, 3);               // the drum, its foot and cap
  sh.poly([[8, 12], [14, 16], [14, 30], [9, 28], [5, 20]], 9); sh.poly([[32, 12], [26, 16], [26, 30], [31, 28], [35, 20]], 9);   // wings behind
  sh.ell(20, 27, 7, 9, 5); sh.ell(20, 10, 6.4, 6.4, 4);                                       // belly and head
  sh.poly([[14, 33], [20, 35], [19, 48], [12, 49], [12, 41]], 6); sh.poly([[20, 35], [27, 33], [29, 41], [28, 47], [21, 48]], 6);   // two plump legs
  sh.poly([[26, 21], [31, 16], [33, 18], [28, 26]], 7); sh.poly([[14, 21], [10, 27], [13, 30], [16, 24]], 7);      // arms
  render(img, sh, { 1: bx(M, 4, { hi: 1 }), 2: bx(M, 4), 3: bx(M, 5), 4: ba(M, 5), 5: ba(M, 4), 6: cy(M, 4), 7: cy(M, 4), 9: bx(M, 3) });
  for (let y = 12; y < 30; y += 3) for (let x = 6; x < 15; x += 1) if (img.a(x, y) && (x + y) % 3 === 0) img.px(x, y, M[2]);   // feather lines
  for (let y = 12; y < 30; y += 3) for (let x = 26; x < 35; x += 1) if (img.a(x, y) && (x + y) % 3 === 0) img.px(x, y, M[2]);
  // curls over the brow, eyes, a small smile, a navel and the crease of the belly
  for (const [x, y] of [[15, 5], [18, 3], [22, 3], [25, 5], [14, 8], [26, 8]]) { img.px(x, y, M[6]); img.px(x + 1, y, M[3]); }
  img.px(18, 10, M[2]); img.px(23, 10, M[2]); img.hline(19, 22, 14, M[3]); img.px(20, 28, M[2]); img.hline(15, 25, 34, M[2]);
  // the dolphin, held up in the right hand: a curved back, fin, tail flukes
  img.line(31, 15, 33, 8, M[6]); img.line(33, 8, 37, 3, M[6]); img.line(34, 8, 38, 4, M[4]); img.line(32, 15, 34, 9, M[3]); img.px(38, 2, M[5]); img.px(36, 2, M[5]); img.px(39, 3, M[4]); img.px(31, 14, M[7]);
  veins(img, 7, 52, 26, 14, 1, 2); moss(img, 5, 54, 30, 12, 2, 0.9);
  return done(img);
}

// a heron: a stone bird on one long leg on a flat rock, neck in an S, the spear of its bill
function heron() {
  const img = new Img(36, 66), sh = new Shape(36, 66);
  sh.rect(3, 58, 30, 8, 1); sh.rect(17, 38, 2, 20, 2);
  sh.ell(18, 32, 8, 6.5, 3); sh.poly([[8, 29], [3, 38], [6, 37], [12, 34]], 3);               // the body and the tail
  sh.curve([[21, 29], [26, 22], [18, 16], [21, 10], [20, 6]], 4, 3, 30); sh.ell(21, 5, 3, 2.6, 5); sh.poly([[23, 4], [32, 7], [23, 7]], 6);
  render(img, sh, { 1: bx(M, 4), 2: cy(M, 4), 3: ba(M, 5), 4: cy(M, 5), 5: ba(M, 5), 6: bx(M, 4) });
  for (let k = 0; k < 4; k++) { img.hline(10 + k, 17 + k, 30 + k, M[3]); }
  img.px(21, 4, M[1]); img.px(19, 1, M[6]); img.px(18, 2, M[6]); img.px(17, 3, M[5]); img.px(16, 3, M[4]);       // the eye and the plume
  for (const [x, y] of [[13, 28], [16, 27], [19, 29], [22, 30]]) img.hline(x, x + 2, y, M[6]);
  veins(img, 3, 58, 30, 8, 3, 2); moss(img, 3, 58, 30, 8, 4, 1.0);
  return done(img);
}

export const ITEMS = [
  { k: 'herm_pillar', title: 'Marble herm: a bearded head on a square shaft', at: 'floor', paint: herm },
  { k: 'garden_bench', title: 'Marble garden bench with a trefoil-pierced back', at: 'floor', paint: gardenBench },
  { k: 'rose_arch', title: 'Rose arch on timber posts', at: 'floor', layer: 'back', paint: roseArch },
  { k: 'tool_lean', title: 'Tool tub with spade, rake and hoe', at: 'floor', paint: toolLean },
  { k: 'barrow', title: "Gardener's barrow of earth and bulbs", at: 'floor', paint: barrow },
  { k: 'bee_skep', title: 'Straw bee skep on a stone stand', at: 'floor', paint: beeSkep },
  { k: 'pot_stack', title: 'Stacked clay pots with a geranium', at: 'floor', paint: potStack },
  { k: 'pricket_stand', title: 'Iron pricket stand of votive candles', at: 'floor', paint: pricketStand },
  { k: 'holy_stoup', title: 'Marble water stoup on a turned stem', at: 'floor', paint: stoup },
  { k: 'stone_lectern', title: 'Stone reading lectern with an open book', at: 'floor', paint: stoneLectern },
  { k: 'amphora_stand', title: 'Marble amphora in a bronze tripod', at: 'floor', paint: amphoraStand },
  { k: 'putto_plinth', title: 'Marble putto with a dolphin on a drum', at: 'floor', paint: puttoPlinth },
  { k: 'heron_statue', title: 'Stone heron on a rock', at: 'floor', paint: heron },
];
