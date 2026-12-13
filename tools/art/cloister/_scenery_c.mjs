// Cloister scenery, part C: pieces fixed to the wall: fountains, lights, carvings, trained plants, small notices of the garden.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, G, W, BR, Ea, DP, done, bx, cy, cH, ba, block, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, up, dn, cord, chainS, peg, nail, bellS } from './_scenery_kit.mjs';

// a lion-mask fountain: a marble backplate with a mask in relief, a water jet falling into a scallop-shell basin on a corbel
function maskFountain() {
  const img = new Img(40, 58), sh = new Shape(40, 58);
  sh.poly([[8, 28], [8, 12], [12, 6], [20, 3], [28, 6], [32, 12], [32, 28]], 1); sh.rect(6, 26, 28, 4, 2);
  sh.ell(20, 16, 8, 8.5, 3); sh.poly([[10, 12], [6, 18], [9, 24], [12, 21]], 4); sh.poly([[30, 12], [34, 18], [31, 24], [28, 21]], 4);
  sh.poly([[3, 38], [37, 38], [33, 48], [24, 55], [16, 55], [7, 48]], 5); sh.rect(2, 36, 36, 3, 2); sh.poly([[16, 55], [24, 55], [21, 58], [19, 58]], 6);
  render(img, sh, { 1: bx(M, 4), 2: bx(M, 5), 3: ba(M, 5), 4: cy(M, 4), 5: cy(M, 5), 6: bx(M, 3) });
  // the mask: brows, hollow eyes, nose, a dark open mouth the water leaves from
  img.hline(14, 18, 12, M[2]); img.hline(22, 26, 12, M[2]); img.px(15, 14, M[1]); img.px(16, 14, M[1]); img.px(24, 14, M[1]); img.px(25, 14, M[1]); img.vline(20, 14, 18, M[3]); img.hline(18, 22, 19, M[2]);
  for (let y = 20; y < 24; y++) img.hline(17, 23, y, M[1]); img.hline(16, 24, 24, M[6]); img.hline(14, 26, 8, M[6]);
  for (let k = 0; k < 6; k++) { img.px(9 + (k % 2), 14 + k * 2, M[2]); img.px(30 - (k % 2), 14 + k * 2, M[3]); }
  // the jet: a ribbon of water, bright on the right, splashing at the shell
  for (let y = 24; y < 37; y++) { img.px(20, y, WT[3]); img.px(21, y, E.glass[4]); img.px(19, y, WT[2]); if (y % 4 === 0) img.px(22, y, E.glass[5]); }
  img.hline(5, 34, 37, M[7]); for (let x = 6; x < 34; x++) img.px(x, 38, x % 3 === 0 ? WT[3] : WT[2]); img.hline(8, 31, 39, WT[1]);
  // scallop ribs radiating from the hinge at the foot of the shell
  for (let k = -3; k <= 3; k++) { const x1 = 20 + k * 4; img.line(20, 55, x1, 41, M[2]); img.line(21, 55, x1 + 1, 41, M[6]); }
  veins(img, 8, 6, 24, 20, 4, 2); moss(img, 4, 44, 32, 14, 3, 0.8);
  for (let y = 40; y < 58; y += 6) img.px(11, y, WT[2]);
  return done(img);
}

// a carved trefoil tablet: a pointed arch with a trefoil cusp, a bell cut within, and rows of cut letters below
function trefoilTablet() {
  const img = new Img(34, 44), sh = new Shape(34, 44);
  sh.poly([[3, 43], [3, 14], [8, 6], [17, 0], [26, 6], [31, 14], [31, 43]], 1);
  render(img, sh, { 1: bx(M, 5, { hi: 1 }) });
  img.hline(8, 26, 8, M[2]); for (let y = 6; y < 12; y++) { img.px(6 + (y - 6), y, M[2]); img.px(28 - (y - 6), y, M[2]); }
  for (const [cx, cyy] of [[11, 17], [23, 17], [17, 11]]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j < 9) img.px(cx + i, cyy + j, M[i - j > 2 ? 3 : 2]);
  for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j < 12) img.px(17 + i, 17 + j, M[4]);
  // the bell in relief inside the trefoil
  for (const [dx, dy, t] of [[0, 0, 6], [-1, 1, 5], [0, 1, 6], [1, 1, 5], [-2, 2, 5], [-1, 2, 6], [0, 2, 6], [1, 2, 5], [2, 2, 4], [-2, 3, 5], [-1, 3, 5], [0, 3, 5], [1, 3, 4], [2, 3, 3]]) img.px(17 + dx, 14 + dy, M[t]);
  img.px(17, 18, M[2]); img.px(18, 18, M[6]);
  for (let r = 0; r < 4; r++) { const w = r === 3 ? 9 : 17 - (r % 2) * 3; for (let x = 0; x < w; x += 3) { img.hline(17 - Math.floor(w / 2) + x, 17 - Math.floor(w / 2) + x + (hash(x, r, 4) > 0.5 ? 1 : 2), 27 + r * 4, M[2]); img.hline(17 - Math.floor(w / 2) + x + 1, 17 - Math.floor(w / 2) + x + 2, 28 + r * 4, M[6]); } }
  veins(img, 3, 6, 28, 38, 7, 2); img.vline(14, 30, 42, M[2]); img.px(15, 38, M[2]); moss(img, 3, 30, 28, 14, 2, 0.5);
  return done(img);
}

// a bronze candle arm: a scrolled arm from a back plate, a drip pan and a socket holding a candle; a spur of wax down one side
function candleArm() {
  const img = new Img(30, 40), sh = new Shape(30, 40);
  sh.rect(2, 14, 4, 24, 1); sh.curve([[5, 30], [12, 34], [22, 30], [24, 24]], 2, 2, 24); sh.curve([[5, 22], [12, 24], [12, 30]], 2, 2, 12); sh.rect(15, 21, 12, 3, 3); sh.rect(19, 16, 4, 5, 3);
  render(img, sh, { 1: bx(BZ, 4, { hi: 1 }), 2: cy(BZ, 4), 3: bx(BZ, 5) });
  rivets(img, [[3, 17], [3, 33]]); img.px(3, 25, BZ[6]); ringF(img, 20, 22, 4.2, BZ, 4, 1);
  // the candle standing in its socket cup, its wick, a pale drip
  for (let j = 0; j < 14; j++) { img.px(20, 15 - j + 3, E.wax[1]); img.px(21, 15 - j + 3, E.wax[2]); } img.px(22, 8, E.wax[2]); img.px(22, 9, E.wax[1]); img.px(21, 4, I[1]);
  for (const [x, t] of [[18, 3], [19, 5], [20, 6], [21, 6], [22, 5], [23, 4]]) img.px(x, 17, BZ[t]);
  return { img: done(img), flames: [[21, 3]] };
}

// a pitch torch: a wrapped, tarred head on an iron staff, held by a ring bracket and a lower strap, dark and cold-looking
function pitchTorch() {
  const img = new Img(22, 46), sh = new Shape(22, 46);
  sh.rect(2, 10, 3, 34, 1); sh.rect(2, 24, 12, 3, 1); sh.rect(2, 34, 12, 3, 1); sh.rect(11, 12, 4, 34, 2);
  sh.poly([[7, 10], [19, 10], [18, 22], [8, 22]], 3);
  render(img, sh, { 1: bx(E.iron, 3, { hi: 1 }), 2: cy(Wd, 3), 3: cy(E.earth, 2) });
  for (let y = 11; y < 22; y += 2) { img.hline(8, 18, y, Z.gambeson[1]); img.hline(8, 18, y + 1, Z.gambeson[2] === undefined ? E.earth[3] : E.earth[4]); }
  img.hline(7, 19, 10, E.earth[5]); for (let x = 9; x < 18; x += 3) img.px(x, 9, E.flame[0]);
  hoop(img, 23, 11, 15, E.iron, 4, 2); rivets(img, [[3, 14], [3, 40]]); ringF(img, 12, 26, 3, E.iron, 4, 1);
  img.px(10, 21, E.earth[1]); img.px(14, 21, E.earth[1]);
  return { img: done(img), flames: [[13, 9]] };
}

// a lantern on a scroll bracket: an iron arm with a curl, a four-pane glass lantern with a cap and ring, a candle in it
function lanternBracket() {
  const img = new Img(34, 50), sh = new Shape(34, 50);
  sh.rect(2, 4, 3, 44, 1); sh.rect(2, 8, 28, 2, 2); sh.curve([[4, 24], [10, 16], [18, 10]], 2, 2, 18); sh.ring(28, 13, 2, 4, 2, -3.2, 1.6);
  sh.poly([[14, 18], [30, 18], [28, 22], [16, 22]], 3); sh.rect(14, 22, 2, 18, 1); sh.rect(28, 22, 2, 18, 1); sh.rect(14, 38, 16, 3, 3); sh.rect(21, 12, 2, 6, 2);
  render(img, sh, { 1: bx(E.iron, 3), 2: cy(E.iron, 4), 3: bx(E.iron, 4, { hi: 1 }) });
  rivets(img, [[3, 14], [3, 36]]); ringF(img, 22, 12, 2.6, E.iron, 4, 1);
  for (let y = 22; y < 38; y++) for (let x = 16; x < 28; x++) { const t = x > 23 ? 4 : x > 19 ? 3 : 2; img.px(x, y, E.glass[Math.max(1, t - (y > 33 ? 1 : 0))]); } img.vline(22, 22, 37, E.iron[2]);
  for (let j = 0; j < 7; j++) { img.px(20, 36 - j, E.wax[1]); img.px(21, 36 - j, E.wax[2]); }
  img.px(20, 28, E.iron[1]);
  return { img: done(img), flames: [[21, 28]] };
}

// a wall-trained rose: a square lattice on the wall, a rose bush from its pot trained up it, buds and open flowers
function roseTrellisWall() {
  const img = new Img(40, 68);
  for (let x = 3; x < 38; x += 8) { img.vline(x, 2, 66, Wd[4]); img.vline(x + 1, 2, 66, Wd[2]); }
  for (let y = 4; y < 66; y += 8) { img.hline(3, 38, y, Wd[5]); img.hline(3, 38, y + 1, Wd[2]); }
  nailRow(img);
  const stems = [[[20, 66], [18, 52], [12, 40], [14, 26], [10, 12]], [[20, 66], [24, 50], [30, 40], [28, 24], [32, 8]], [[20, 66], [20, 48], [22, 34], [20, 16], [22, 4]]];
  const sh = new Shape(40, 68); for (const p of stems) sh.curve(p, 1, 1, 30); render(img, sh, { 1: cy(E.bark, 4) });
  for (const p of stems) for (let k = 0; k < 14; k++) { const t = k / 13, seg = Math.min(3, Math.floor(t * 4)), q = p[seg], r = p[seg + 1], u = t * 4 - seg, x = Math.round(q[0] + (r[0] - q[0]) * u), y = Math.round(q[1] + (r[1] - q[1]) * u); lf(img, x - 3 + (k % 2) * 6, y - 1, 3 + (k % 3 === 0 ? 1 : 0), GR); }
  for (const [x, y, r, t] of [[10, 12, 2, 4], [32, 8, 2, 3], [28, 24, 2, 4], [14, 26, 2, 3], [22, 4, 2, 4], [20, 34, 1, 3], [26, 44, 2, 4], [12, 44, 2, 3], [20, 56, 1, 4]]) bloom(img, x, y, E.carpet, t, r);
  bloom(img, 24, 16, E.wax, 1, 2);
  for (let y = 62; y < 68; y++) for (let x = 15; x < 27; x++) img.px(x, y, Ea[x > 22 ? 4 : 3]);
  return done(img);
}
function nailRow(img) { for (const y of [4, 28, 52]) { img.px(1, y, I[4]); img.px(2, y, I[3]); img.px(38, y, I[4]); img.px(39, y, I[3]); } }

// an espaliered pear: a trunk with three tiers of horizontal cordons tied to wires, spurs, leaves and fruit
function espalierPear() {
  const img = new Img(64, 58);
  for (const y of [10, 26, 42]) { img.hline(2, 62, y + 3, E.iron[3]); img.hline(2, 62, y + 4, E.iron[1]); }
  for (const x of [2, 31, 62]) { img.px(x, 8, I[5]); img.px(x + 1, 8, I[2]); }
  const sh = new Shape(64, 58); sh.rect(31, 6, 3, 52, 1);
  for (const [y, len] of [[10, 28], [26, 29], [42, 29]]) { sh.rect(32 - len, y, len * 2 + 1, 3, 2); sh.line(32 - len, y, 32 - len, y - 5, 2, 2); sh.line(32 + len, y, 32 + len, y - 5, 2, 2); }
  render(img, sh, { 1: cy(E.bark, 4), 2: cH(E.bark, 4) });
  for (const [y, len] of [[10, 28], [26, 29], [42, 29]]) for (let k = -len; k <= len; k += 4) { if (Math.abs(k) < 3) continue; const x = 32 + k; img.px(x, y - 1, E.bark[4]); lf(img, x - 1 + (k % 8 ? 1 : -1), y - 4 - (k % 3), 3 + (k % 5 === 0 ? 1 : 0), GR); lf(img, x, y + 3 + (k % 3), 3, GR); if (k % 12 === 0) lf(img, x + 2, y - 2, 4, GR); }
  // pears: a plump round base and a narrow neck, yellow-green, hanging from the cordons
  for (const [x, y] of [[10, 14], [22, 14], [44, 14], [54, 16], [14, 30], [26, 31], [40, 30], [52, 32], [8, 46], [20, 47], [46, 46], [56, 46]]) {
    for (const [dx, dy, t] of [[0, 0, 3], [1, 0, 4], [-1, 1, 3], [0, 1, 4], [1, 1, 5], [2, 1, 4], [-1, 2, 3], [0, 2, 4], [1, 2, 4], [2, 2, 3], [0, 3, 3], [1, 3, 3]]) img.px(x + dx, y + dy, GR[t]);
    img.px(x + 1, y - 1, E.wood[3]); img.px(x + 1, y + 1, E.gold[3] - 0 || 0); }
  return done(img);
}

// a lily frieze: a strip of marble carved with white lilies and strap leaves, a bead-and-reel rule above and below
function lilyFrieze() {
  const img = new Img(66, 26), sh = new Shape(66, 26);
  sh.rect(0, 0, 66, 26, 1); render(img, sh, { 1: bx(M, 5, { hi: 1 }) });
  for (let x = 0; x < 66; x += 4) { img.hline(x, x + 1, 2, M[7]); img.hline(x + 2, x + 3, 2, M[3]); img.hline(x, x + 1, 23, M[7]); img.hline(x + 2, x + 3, 23, M[3]); }
  img.hline(0, 65, 4, M[2]); img.hline(0, 65, 21, M[2]);
  for (const cx of [11, 33, 55]) {
    // a lily: a stem, strap leaves, a trumpet of three petals flaring open
    img.vline(cx, 12, 21, M[3]); img.vline(cx + 1, 12, 21, M[6]);
    for (const dir of [-1, 1]) { for (let k = 0; k < 9; k++) { const x = cx + dir * (2 + k), y = 20 - Math.round(k * 0.9 - (k > 5 ? (k - 5) * 0.5 : 0)); img.px(x, y, M[dir > 0 ? 6 : 3]); img.px(x, y - 1, M[dir > 0 ? 7 : 4]); } }
    for (const [dx, dy, w] of [[-5, 9, 5], [3, 9, 5], [-3, 6, 3]]) { for (let k = 0; k < w; k++) { img.px(cx + dx + k, 9 + dy - dy + (dx < 0 ? (k < 2 ? 0 : -1) : (k > 2 ? -1 : 0)) + 1, M[dx < 0 ? 3 : 7]); } }
    for (let y = 6; y < 12; y++) { const hw = (12 - y) * 0.7 + 1; for (let x = Math.round(cx + 0.5 - hw); x < Math.round(cx + 0.5 + hw); x++) img.px(x, y, M[x > cx ? 7 : 6]); }
    img.px(cx - 4, 6, M[6]); img.px(cx - 5, 5, M[3]); img.px(cx + 5, 6, M[7]); img.px(cx + 6, 5, M[6]); img.vline(cx, 7, 10, M[2]);
    img.px(cx + 2, 5, M[2]); img.px(cx - 1, 4, M[2]); img.px(cx + 1, 4, M[2]);
  }
  for (const x of [22, 44]) { img.px(x, 14, M[2]); img.px(x + 1, 14, M[6]); img.px(x, 17, M[2]); img.px(x + 1, 17, M[6]); }
  veins(img, 0, 0, 66, 26, 4, 3); moss(img, 0, 16, 66, 10, 5, 0.5);
  return done(img);
}

// a shield relief: a carved heater shield with a bell as its charge, wrapped by acanthus, a ribbon below
function shieldRelief() {
  const img = new Img(40, 46), sh = new Shape(40, 46);
  sh.poly([[9, 4], [31, 4], [31, 22], [26, 34], [20, 40], [14, 34], [9, 22]], 1);
  sh.ell(6, 22, 5, 14, 2); sh.ell(34, 22, 5, 14, 2); sh.poly([[3, 38], [14, 42], [26, 42], [37, 38], [35, 44], [26, 45], [14, 45], [5, 44]], 3);
  render(img, sh, { 1: bx(M, 5, { hi: 1 }), 2: cy(M, 4), 3: bx(M, 4) });
  img.hline(11, 29, 6, M[2]); for (let y = 7; y < 22; y++) { img.px(11, y, M[2]); img.px(29, y, M[3]); }
  for (let k = 0; k < 15; k++) { const yy = 22 + k; const hw = 9 - k * 0.55; img.px(Math.round(20 - hw), yy, M[2]); img.px(Math.round(20 + hw), yy, M[3]); }
  for (const [dx, dy, t] of [[-3, 0, 6], [-2, -1, 7], [-1, -2, 7], [0, -2, 7], [1, -2, 7], [2, -1, 6], [3, 0, 6], [-3, 1, 5], [-2, 0, 6], [-1, -1, 6], [0, -1, 6], [1, -1, 6], [2, 0, 5], [3, 1, 4], [-4, 2, 4], [-3, 2, 5], [-2, 1, 5], [-1, 0, 5], [0, 0, 5], [1, 0, 5], [2, 1, 4], [3, 2, 3], [4, 3, 3]]) { img.px(20 + dx, 12 + dy, M[t]); img.px(20 + dx, 15 + dy, M[t]); }
  img.px(20, 8, M[6]); img.px(21, 8, M[7]); for (let y = 15; y < 22; y++) img.px(20 + Math.round((y - 15) * 0.0), y, M[3]); img.px(19, 22, M[2]); img.px(20, 22, M[3]); img.px(20, 23, M[6]);
  for (let y = 8; y < 36; y += 3) { for (const x of [4, 36]) { img.px(x, y, M[x < 20 ? 3 : 6]); img.px(x + (x < 20 ? 1 : -1), y + 1, M[x < 20 ? 3 : 7]); } }
  for (let x = 8; x < 33; x += 4) img.px(x, 42, M[2]);
  veins(img, 9, 4, 22, 34, 3, 2); moss(img, 4, 34, 32, 12, 4, 0.5);
  return done(img);
}

// a bell pull: a small bronze bell hung from an iron bracket, a pulley wheel and a rope hanging with a knotted grip
function bellPull() {
  const img = new Img(30, 74), sh = new Shape(30, 74);
  sh.rect(2, 2, 4, 26, 1); sh.rect(2, 6, 18, 3, 2); sh.rect(12, 9, 2, 3, 2);
  render(img, sh, { 1: bx(E.iron, 3, { hi: 1 }), 2: bx(E.iron, 4) });
  rivets(img, [[3, 4], [3, 24]]);
  // the bell: a waisted body with a flared lip, a crown loop, the clapper just below
  for (let y = 0; y < 16; y++) { const hw = y < 3 ? 2 + y * 0.6 : y < 10 ? 4 + (y - 3) * 0.2 : 5 + (y - 10) * 0.9; for (let x = Math.round(13 - hw); x < Math.round(13 + hw); x++) { const u = (x - (13 - hw)) / (2 * hw); img.px(x, 12 + y, BZ[Math.max(1, 4 + (u > 0.66 ? 2 : u > 0.4 ? 1 : u < 0.2 ? -1 : 0) - (y > 13 ? 1 : 0))]); } }
  img.hline(7, 19, 27, BZ[2]); img.px(12, 29, BZ[3]); img.px(13, 29, BZ[5]); img.px(12, 30, BZ[3]); img.px(13, 30, BZ[4]);
  for (let x = 8; x < 19; x += 3) img.px(x, 25, VG[2]);
  // a wheel for the rope on the wall, and the rope down to a knotted grip
  ringF(img, 5, 38, 3, E.iron, 4, 1); img.px(5, 38, E.iron[5]); img.vline(5, 28, 34, E.iron[3]);
  cord(img, 8, 38, 8, 64, Z.gambeson, 3, 1); cord(img, 9, 38, 9, 64, Z.gambeson, 2, 1);
  for (let y = 62; y < 70; y++) for (let x = 6; x < 12; x++) if ((x - 9) * (x - 9) + (y - 66) * (y - 66) < 14) img.px(x, y, Z.gambeson[x > 9 ? 4 : y > 66 ? 2 : 3]);
  img.hline(6, 11, 70, Z.gambeson[1]);
  return done(img);
}

// a corbel head: a hooded monk's face carved on a corbel block, with the stone tapering back into the wall
function corbelHead() {
  const img = new Img(30, 36), sh = new Shape(30, 36);
  sh.rect(2, 2, 26, 5, 1); sh.poly([[4, 7], [26, 7], [26, 22], [20, 32], [10, 32], [4, 22]], 2); sh.ell(15, 17, 7.3, 8.6, 3); sh.poly([[7, 8], [23, 8], [26, 20], [24, 26], [6, 26], [4, 20]], 4);
  render(img, sh, { 1: bx(M, 5), 2: bx(M, 4), 3: ba(M, 5), 4: cy(M, 3) });
  for (let y = 10; y < 26; y++) for (let x = 8; x < 23; x++) if (sh.get(x, y) === 3 || (img.a(x, y) && Math.abs(x - 15) < 6.2 && y < 26 && y > 9 && (x - 15) * (x - 15) / 40 + (y - 17) * (y - 17) / 74 <= 1)) img.px(x, y, M[x > 17 ? 6 : x < 12 ? 4 : 5]);
  img.hline(10, 13, 14, M[2]); img.hline(17, 20, 14, M[2]); img.px(11, 15, M[1]); img.px(12, 15, M[1]); img.px(18, 15, M[1]); img.px(19, 15, M[1]); img.vline(15, 15, 19, M[3]); img.hline(13, 17, 22, M[2]);
  for (let y = 24; y < 31; y++) for (let x = 8 + (y - 24) * 0.4; x < 22 - (y - 24) * 0.4; x++) img.px(Math.round(x), y, M[(Math.round(x) + y) % 4 === 0 ? 3 : x > 15 ? 5 : 4]);
  img.hline(3, 26, 2, M[7]); for (let x = 4; x < 26; x += 6) img.vline(x, 3, 6, M[3]);
  veins(img, 4, 2, 24, 28, 6, 2); moss(img, 4, 22, 24, 12, 7, 0.7);
  return done(img);
}

// gardener's pegs: an oak rail on the wall with a straw hat, a canvas apron, secateurs and a ball of twine
function gardenerPegs() {
  const img = new Img(52, 48), sh = new Shape(52, 48);
  sh.rect(2, 2, 48, 5, 1); render(img, sh, { 1: cH(Wd, 4) });
  for (const x of [8, 22, 36]) { img.px(x, 7, Wd[2]); img.rect(x, 7, 2, 3, Wd[3]); img.px(x + 1, 9, Wd[5]); } rivets(img, [[4, 4], [46, 4]]);
  // the hat: a wide brim seen edge-on, a low crown with a cord band
  for (let x = 0; x < 20; x++) { const y = 10 + Math.round(Math.abs(x - 10) * 0.12); img.px(2 + x, y + 6, idx(E.wood, x > 14 ? 5 : x < 4 ? 3 : 4)); img.px(2 + x, y + 7, E.wood[2]); }
  for (let y = 10; y < 16; y++) for (let x = 6; x < 16; x++) img.px(x, y, idx(E.wood, 4 + (x > 12 ? 1 : x < 8 ? -1 : 0) - (y < 11 ? 0 : 0))); img.hline(6, 15, 14, E.carpet[2]); img.hline(6, 15, 15, E.carpet[1]);
  // the apron: canvas, straps to the peg, a pocket
  for (let y = 10; y < 40; y++) { const hw = 7 + Math.min(4, (y - 10) * 0.2); for (let x = Math.round(23 - hw); x < Math.round(23 + hw); x++) { const f = Math.sin((x + 1) / 3.2 * Math.PI); img.px(x, y, Z.gambeson[Math.max(1, 3 + (f > 0.4 ? 1 : f < -0.4 ? -1 : 0) - (y > 38 ? 1 : 0))]); } }
  for (let y = 24; y < 33; y++) for (let x = 17; x < 29; x++) img.px(x, y, x === 17 || x === 28 || y === 32 ? Z.gambeson[1] : Z.gambeson[y === 24 ? 4 : 3]);
  img.vline(10, 10, 12, Z.gambeson[2]); img.vline(36, 10, 12, Z.gambeson[3]);
  // secateurs and twine on the right peg
  img.px(37, 12, I[4]); img.px(38, 13, I[5]); img.px(38, 14, I[3]); img.px(37, 15, I[3]); for (let y = 12; y < 22; y++) { img.px(37, y, I[4]); img.px(38, y, I[3]); } ringF(img, 37, 24, 2.2, Wd, 4, 1); ringF(img, 40, 24, 2.2, Wd, 4, 1); img.hline(35, 42, 22, I[4]);
  for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j <= 16) img.px(44 + i, 33 + j, E.wax[(i - j > 2) ? 2 : (i - j < -2 ? 0 : 1)]); for (let a = 0; a < 3; a++) img.hline(40, 48, 31 + a * 3, E.wax[0]);
  img.vline(44, 11, 28, Z.gambeson[2]);
  return done(img);
}

// a wall sundial: a square marble face with a half-round of hour lines and a gnomon of bronze standing out from it
function wallDial() {
  const img = new Img(40, 42), sh = new Shape(40, 42);
  sh.rect(2, 2, 36, 38, 1); render(img, sh, { 1: bx(M, 5, { hi: 1 }) });
  img.hline(4, 35, 4, M[3]); img.hline(4, 35, 37, M[3]); img.vline(4, 4, 37, M[3]); img.vline(35, 4, 37, M[6]);
  // the hour lines fan from the gnomon's root; each is a dark cut with a bright lip
  const ox = 20, oy = 14;
  for (let k = 0; k <= 8; k++) { const a = Math.PI * (0.03 + k * 0.118); const x1 = Math.round(ox + Math.cos(a) * 20 * (k % 2 ? 0.8 : 0.95)), y1 = Math.round(oy + Math.sin(a) * 20 * (k % 2 ? 0.8 : 0.95)); img.line(ox, oy + 2, Math.max(5, Math.min(34, x1)), Math.min(36, y1), M[2]); }
  for (let k = 0; k <= 8; k += 2) { const a = Math.PI * (0.03 + k * 0.118); const x = Math.max(5, Math.min(34, Math.round(ox + Math.cos(a) * 20))), y = Math.min(35, Math.round(oy + Math.sin(a) * 20)); img.px(x, y, M[1]); img.px(x + 1, y, M[1]); }
  // the gnomon: a bronze blade sloping from the wall, its shadow edge below
  for (let k = 0; k < 14; k++) { img.px(ox - 1 + Math.round(k * 0.15), oy - 3 + Math.round(k * 0.8), BZ[k < 2 ? 6 : 5]); img.px(ox + Math.round(k * 0.15), oy - 3 + Math.round(k * 0.8), BZ[k < 2 ? 5 : 4]); }
  img.px(ox - 1, oy - 4, BZ[6]); img.px(ox, oy - 4, BZ[6]); img.px(ox + 3, oy + 12, M[1]); img.px(ox + 4, oy + 12, M[1]);
  ringF(img, ox, oy + 2, 2, BZ, 4, 1); img.px(ox, oy + 2, BZ[6]);
  img.hline(8, 12, 6, M[2]); img.hline(26, 31, 6, M[2]);
  veins(img, 2, 2, 36, 38, 9, 2); moss(img, 3, 30, 34, 10, 3, 0.4);
  return done(img);
}

export const ITEMS = [
  { k: 'mask_fountain', title: 'Lion-mask wall fountain over a shell basin', at: 'wall', paint: maskFountain },
  { k: 'trefoil_tablet', title: 'Carved trefoil tablet with a bell', at: 'wall', paint: trefoilTablet },
  { k: 'candle_arm', title: 'Bronze candle arm with socket and drip pan', at: 'wall', paint: candleArm },
  { k: 'pitch_torch', title: 'Pitch-wrapped torch in an iron holder', at: 'wall', paint: pitchTorch },
  { k: 'lantern_bracket', title: 'Glass lantern on an iron scroll bracket', at: 'wall', paint: lanternBracket },
  { k: 'rose_trellis_wall', title: 'Rose trained on a wall lattice', at: 'wall', layer: 'back', paint: roseTrellisWall },
  { k: 'espalier_pear', title: 'Espaliered pear on wires', at: 'wall', paint: espalierPear },
  { k: 'lily_frieze', title: 'Carved marble frieze of lilies', at: 'wall', paint: lilyFrieze },
  { k: 'shield_relief', title: 'Carved shield with a bell and acanthus', at: 'wall', paint: shieldRelief },
  { k: 'bell_pull', title: 'Bronze door-bell on a bracket with a rope pull', at: 'wall', paint: bellPull },
  { k: 'corbel_head', title: "Monk's-head corbel", at: 'wall', paint: corbelHead },
  { k: 'gardener_pegs', title: "Gardener's peg rail: hat, apron, secateurs, twine", at: 'wall', paint: gardenerPegs },
  { k: 'wall_dial', title: 'Marble wall sundial with a bronze gnomon', at: 'wall', paint: wallDial },
];
