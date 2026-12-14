// Bellmourn scenery C (floor 29..40): lamp stub, tub of flowers, scale, rushes, rain barrel, pie stand, bell, goat, coop, fish, slates, reed.
//  post_lantern 16x50 | flower_tub 30x36 | market_scale 42x62 | rush_bundle 20x46 | rain_barrel 36x70 | pie_stand 34x42 | bell_stand 28x46
//  tied_goat 48x36 | chicken_coop 50x38 | fish_basket 30x22 | slate_stack 38x32 | reed_pile 50x26
import { Img, Shape, render, idx, hash, cylTone, E, PL, ST, DP, WD, BK, I, FL, GR, LF, EA, CP, WX, BZ, MB, GL, SK, done, mk, bx, cy, cH, ba, slab, boards, band, strap, barrel, barrelSide, cartWheel, wicker, sack, ball, rod, pole, ln, lantern, bell, fish, curl } from './_scenery_kit.mjs';

function postLantern() { const w = 16, h = 50, img = new Img(w, h);
  for (let y = 24; y < 50; y++) for (let i = 0; i < 6; i++) img.px(5 + i, y, WD[3 + (i === 0 ? -1 : i > 3 ? 1 : 0) + (y === 24 ? 1 : 0)]);
  for (let x = 3; x < 13; x++) { img.px(x, 22, WD[5]); img.px(x, 23, WD[3]); img.px(x, 24, WD[1]); }
  for (let y = 36; y < 38; y++) for (let x = 5; x < 11; x++) img.px(x, y, I[x > 8 ? 5 : 3]);
  for (let x = 2; x < 9; x++) img.px(x, 49, WD[1]);
  const f = lantern(img, 8, 8, 9, 15);
  for (let x = 5; x < 12; x++) img.px(x, 22, I[x > 8 ? 4 : 3]);
  return { img: done(img), flames: [f] }; }

function flowerTub() { const w = 30, h = 36, img = new Img(w, h);
  // flowers and leaves above the rim, blooms in cool blue, white and ochre
  const stems = [[6, 22, -3, 12], [10, 26, -1, 14], [15, 28, 0, 13], [20, 25, 2, 12], [24, 21, 4, 11]];
  for (const [x, top, l, sl] of stems) for (let j = 0; j < 14; j++) { img.px(x + Math.round(l * (j / 14) ** 1.5 * 0.6), 15 - j, GR[3]); }
  for (const [cx, cy0, R, b] of [[4, 6, E.glass, 4], [9, 4, MB, 6], [15, 2, E.gold, 3], [21, 4, E.glass, 3], [26, 7, MB, 5], [12, 9, E.gold, 2], [18, 9, E.glass, 4]]) { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [0, 0]]) img.px(cx + dx, cy0 + dy, R[b + (dx > 0 || dy < 0 ? 1 : 0)]); img.px(cx, cy0, dx0(R)); }
  for (const [x, y, w2] of [[2, 12, 6], [7, 11, 5], [12, 12, 6], [17, 11, 5], [22, 12, 6], [5, 14, 7], [14, 14, 7]]) for (let i = 0; i < w2; i++) img.px(x + i, y + (i > w2 - 3 ? 1 : 0), GR[(i + y) % 3 === 0 ? 4 : 3]);
  // the tub: a half-barrel with two hoops
  for (let j = 0; j < 20; j++) { const hw = 12.5 + Math.sin(j / 20 * Math.PI) * 1.2, x0 = Math.round(15 - hw), x1 = Math.round(15 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = 3 + cylTone(u); if ((x - x0) % 5 === 0 && x > x0) t -= 1; if (j === 0) t += 1; if (j === 19) t -= 1; img.px(x, 16 + j, idx(WD, t)); } }
  for (const hy of [19, 31]) for (let x = 3; x < 27; x++) if (img.a(x, hy)) { img.px(x, hy, I[x > 20 ? 5 : x > 10 ? 4 : 3]); img.px(x, hy + 1, I[2]); }
  for (let x = 4; x < 26; x++) { img.px(x, 16, WD[5]); img.px(x, 15, GR[2]); }
  return done(img); }
function dx0(R) { return R[2]; }

function marketScale() { const w = 42, h = 70, img = new Img(w, h);
  // a stall table at belt height with a shelf, and the balance on a pillar
  slab(img, 2, 36, 38, 4, WD, 4);
  for (const x of [4, 34]) for (let y = 40; y < 70; y++) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[5]); img.px(x + 2, y, WD[4]); img.px(x + 3, y, WD[2]); }
  for (let x = 7; x < 34; x++) { img.px(x, 62, WD[3]); img.px(x, 63, WD[1]); }
  // the balance: pillar, a beam, two chains and two pans
  for (let y = 12; y < 36; y++) { img.px(20, y, BZ[4]); img.px(21, y, BZ[6]); img.px(22, y, BZ[3]); } for (let x = 17; x < 26; x++) { img.px(x, 34, BZ[4]); img.px(x, 35, BZ[2]); }
  for (let x = 6; x < 37; x++) { img.px(x, 11, BZ[x > 22 ? 6 : 5]); img.px(x, 12, BZ[3]); } img.px(21, 9, BZ[6]); img.px(20, 10, BZ[5]); img.px(21, 10, BZ[6]); img.px(22, 10, BZ[4]);
  for (const x of [8, 35]) { for (let y = 13; y < 28; y += 2) { img.px(x, y, I[3]); img.px(x - 1 + (x > 20 ? 2 : 0), y + 1, I[2]); } for (let k = 0; k < 6; k++) { img.px(x - k, 27 + 0 + (k > 3 ? 0 : 0), BZ[5 - (k > 3 ? 1 : 0)]); img.px(x + k, 27, BZ[5]); } }
  for (const cx of [8, 35]) for (let j = 0; j < 4; j++) for (let x = cx - 7 + j; x <= cx + 7 - j; x++) img.px(x, 27 + j, BZ[j === 0 ? 6 : j === 1 ? 4 : j === 2 ? 3 : 2]);
  // a pile of flour in one pan, three brass weights on the table
  for (let j = 0; j < 4; j++) for (let x = 4 + j; x < 12 - j; x++) img.px(x, 23 + j, MB[j < 1 ? 7 : 6]);
  for (const [x, hh] of [[26, 5], [31, 4], [35, 3]]) for (let j = 0; j < hh; j++) for (let i = 0; i < 4; i++) img.px(x + i, 35 - j, BZ[j === hh - 1 ? 5 : i > 2 ? 4 : i < 1 ? 2 : 3]);
  return done(img); }

function rushBundle() { const w = 20, h = 46, img = new Img(w, h);
  for (let x = 2; x < 18; x++) { const hw = Math.abs(x - 9.5), top = 2 + Math.round(hw * 1.3 + ((x * 7) % 5) * 0.6), lean = Math.round((x - 9.5) * 0.3);
    for (let y = top; y < 45; y++) { const c = ((x + (y >> 4)) % 3); img.px(x + (y < 20 ? Math.round(lean * (20 - y) / 20) : 0), y, GR[c === 0 ? 3 : c === 1 ? 4 : 2]); } }
  for (const y of [27, 34]) for (let x = 3; x < 17; x++) { img.px(x, y, WD[4]); img.px(x, y + 1, WD[2]); }
  for (let y = 26; y < 29; y++) img.px(9 + (y % 2), y, WD[5]);
  for (let x = 4; x < 16; x += 3) { img.px(x, 45, GR[1]); }
  return done(img); }

function rainBarrel() { const w = 36, h = 66, img = new Img(w, h);
  barrel(img, 18, 32, 28, 34, { hoops: [2, 10, 22, 30] });
  for (let x = 6; x < 31; x++) img.px(x, 32, WD[5]); for (let x = 8; x < 29; x++) { img.px(x, 33, E.water[2]); img.px(x, 34, E.glass[1]); }
  // the downpipe comes down the wall at the right, with an elbow and a short spout over the barrel
  for (let y = 0; y < 22; y++) { img.px(27, y, I[2]); img.px(28, y, I[4]); img.px(29, y, I[5]); img.px(30, y, I[3]); }
  for (const y of [5, 17]) for (let x = 26; x < 32; x++) { img.px(x, y, I[5]); img.px(x, y + 1, I[1]); }
  for (let x = 14; x < 31; x++) { img.px(x, 22, I[5]); img.px(x, 23, I[4]); img.px(x, 24, I[3]); img.px(x, 25, I[2]); }
  for (let y = 26; y < 29; y++) for (let x = 14; x < 19; x++) img.px(x, y, I[x > 16 ? 4 : 2]);
  for (let x = 13; x < 20; x++) img.px(x, 29, I[3]);
  for (let y = 30; y < 32; y++) img.px(16, y, E.glass[5]);
  return done(img); }

function pieStand() { const w = 34, h = 42, img = new Img(w, h);
  for (const [x, dx] of [[5, -1], [26, 1]]) for (let y = 24; y < 42; y++) { const X = x + Math.round((y - 24) * dx * 0.12); img.px(X, y, WD[3]); img.px(X + 1, y, WD[5]); img.px(X + 2, y, WD[2]); }
  for (let x = 6; x < 28; x++) { img.px(x, 36, WD[3]); img.px(x, 37, WD[1]); }
  slab(img, 1, 22, 32, 3, WD, 4);
  // three pies in tins: a crimped rim, a domed latticed crust
  for (const [cx, r] of [[9, 6], [20, 7], [30, 4]]) { for (let x = cx - r; x < cx + r; x++) { img.px(x, 21, I[x > cx ? 5 : 3]); img.px(x, 20, I[2]); }
    for (let j = 0; j < 4; j++) { const hw = (r - 1) * (1 - (j / 4) ** 2 * 0.8); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) img.px(x, 19 - j, WD[(j > 2 ? 5 : j > 0 ? 4 : 3) + (x > cx + hw * 0.5 ? 0 : 0)]); }
    for (let x = cx - r + 2; x < cx + r - 2; x += 2) { img.px(x, 18, WD[2]); img.px(x + 1, 17, WD[2]); } img.px(cx, 15, WD[5]); }
  for (let j = 0; j < 10; j++) for (let x = 0; x < 6; x++) { if (j < 3 || x < 6 - (j > 5 ? (j - 5) : 0)) img.px(x, 22 + j, MB[(x + j) % 4 < 2 ? 5 : 4]); }
  return done(img); }

function bellStand() { const w = 28, h = 46, img = new Img(w, h);
  // two uprights, a cross beam on top; the bell hangs from a yoke; a rope pull to the right
  for (const x of [3, 22]) for (let y = 4; y < 46; y++) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[5]); img.px(x + 2, y, WD[2]); }
  for (let k = 0; k < 8; k++) { img.px(5 + k, 38 + (k > 9 ? 0 : 0) - k * 0 - 0 + 0, WD[2]); }
  for (let x = 1; x < 27; x++) { img.px(x, 2, WD[5]); img.px(x, 3, WD[4]); img.px(x, 4, WD[2]); }
  for (let x = 4; x < 24; x++) { img.px(x, 40, WD[3]); img.px(x, 41, WD[1]); }
  for (let k = 0; k < 8; k++) { img.px(5 + k, 14 - k + 1 + 0, WD[3]); img.px(21 - k, 14 - k + 1, WD[4]); }
  for (let y = 5; y < 10; y++) img.px(14, y, I[4]);
  bell(img, 14, 10, 15, 18, BZ, 4);
  for (let y = 26; y < 31; y++) { img.px(14, y, I[3]); } for (let y = 29; y < 33; y++) for (let x = 13; x < 16; x++) img.px(x, y, I[x > 13 ? 5 : 3]);
  // a pull cord and a toggle
  for (let y = 5; y < 34; y += 1) img.px(26, y, WD[(y >> 1) % 2 ? 3 : 4]); for (let y = 34; y < 38; y++) { img.px(25, y, WD[4]); img.px(26, y, WD[5]); }
  return done(img); }

function tiedGoat() { const w = 48, h = 36, img = new Img(w, h);
  // a goat side-on, facing left: short wedge head, beard, two short back-curved horns, barrel body, stub tail, split hooves, a rope to a post
  const body = (x, y) => { const u = (x - 28) / 13, v = (y - 19) / 5.5; return u * u + v * v <= 1; };
  for (let y = 12; y < 27; y++) for (let x = 14; x < 42; x++) if (body(x + 0.5, y + 0.5)) img.px(x, y, PL[5]);
  img.poly([[15, 14], [12, 8], [14, 7], [20, 13], [21, 20], [15, 20]], PL[5]);
  img.poly([[3, 10], [9, 6], [14, 7], [14, 12], [10, 14], [4, 13]], PL[5]);
  for (const lx of [16, 19, 34, 37]) for (let y = 22; y < 32; y++) { img.px(lx, y, PL[y > 28 ? 3 : 4]); img.px(lx + 1, y, PL[y > 28 ? 2 : 3]); }
  for (const lx of [16, 19, 34, 37]) { img.px(lx, 32, DP[1]); img.px(lx + 1, 32, DP[2]); img.px(lx, 33, DP[1]); img.px(lx + 1, 33, DP[1]); }
  for (let y = 11; y < 28; y++) for (let x = 3; x < 43; x++) if (img.a(x, y)) { if (!img.a(x, y - 1)) img.px(x, y, PL[6]); else if (!img.a(x, y + 1) && y < 22) img.px(x, y, PL[4]); }
  for (let x = 20; x < 38; x++) { if (img.a(x, 23)) img.px(x, 23, PL[3]); }
  for (let y = 15; y < 22; y += 3) for (let x = 24; x < 38; x += 5) img.px(x, y, PL[4]);
  // horns, ear, eye, nose, beard
  for (const [x, y] of [[11, 6], [12, 4], [13, 3], [15, 2], [16, 2], [17, 3]]) { img.px(x, y, BK[4]); }
  for (const [x, y] of [[12, 6], [13, 5], [14, 4], [16, 3]]) img.px(x, y, BK[2]);
  for (const [x, y] of [[14, 8], [15, 9], [16, 9], [17, 9]]) img.px(x, y, PL[4]); img.px(15, 8, PL[2]);
  img.px(8, 9, DP[0]); img.px(9, 9, DP[1]); img.px(3, 11, DP[1]); img.px(3, 12, DP[1]); img.px(4, 13, DP[2]);
  for (const [x, y] of [[6, 14], [6, 15], [7, 15], [6, 16], [7, 17]]) img.px(x, y, PL[x > 6 ? 6 : 4]);
  // tail
  for (const [x, y] of [[41, 15], [42, 14], [43, 13], [43, 12]]) img.px(x, y, PL[5]);
  // rope to a post
  for (let k = 0; k < 8; k++) img.px(10 - Math.round(k * 0.6), 16 + k, WD[4]);
  for (let y = 24; y < 36; y++) { img.px(2, y, WD[4]); img.px(3, y, WD[5]); img.px(4, y, WD[2]); } for (let x = 2; x < 5; x++) img.px(x, 24, WD[5]); img.px(5, 24, I[4]); img.px(5, 25, I[3]);
  return done(img); }

function chickenCoop() { const w = 50, h = 38, img = new Img(w, h);
  // on four legs, a boarded box, pitched shingle roof with a ridge, a pop-hole and a ramp
  for (const x of [6, 14, 34, 42]) for (let y = 28; y < 38; y++) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[5]); img.px(x + 2, y, WD[2]); }
  boards(img, 4, 14, 42, 14, { b: 3, vert: true, bs: 5, seed: 9 });
  for (let x = 4; x < 46; x++) { img.px(x, 14, WD[5]); img.px(x, 27, WD[1]); }
  for (let j = 0; j < 9; j++) for (let x = 2; x < 48; x++) { const slope = Math.abs(x - 25) * 0.34; if (j < 9 - slope && j >= 0) img.px(x, 14 - 9 + j + Math.round(slope * 0) + 0 + (x < 25 ? 0 : 0) - 0, WD[1]); }
  for (let j = 0; j < 8; j++) { const hw = 24 - j * 2; for (let x = Math.round(25 - hw); x < Math.round(25 + hw); x++) { const course = (j + (x >> 3)) % 2; img.px(x, 13 - j, idx(WD, (j % 2 ? 2 : 3) + (x > 25 ? 1 : 0) + (j === 7 ? 2 : 0) - (x - Math.round(25 - hw)) % 8 === 0 ? 1 : 3)); } }
  // pop-hole and ramp
  for (let y = 19; y < 27; y++) for (let x = 36; x < 42; x++) img.px(x, y, DP[y < 21 ? 1 : 0]);
  for (let k = 0; k < 14; k++) { img.px(40 + k * 0, 27, 0); } for (let x = 34; x < 49; x++) { const y = 27 + Math.round((x - 34) * 0.62); img.px(x, y, WD[5]); img.px(x, y + 1, WD[3]); }
  for (let x = 36; x < 49; x += 3) { const y = 27 + Math.round((x - 34) * 0.62); img.px(x, y - 1, WD[2]); }
  // a hen on the ramp: a plump russet body, comb, tail
  for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { const u = (i - 4) / 4.2, v = (j - 3) / 3.2; if (u * u + v * v > 1) continue; img.px(41 + i, 28 + j - 2, EA[j < 2 ? 5 : j < 4 ? 4 : 3]); }
  img.px(46, 24, EA[5]); img.px(47, 23, E.carpet[3]); img.px(48, 24, BZ[5]); img.px(46, 23, EA[5]); img.px(47, 24, EA[4]); img.px(47, 25, EA[3]);
  for (let k = 0; k < 4; k++) img.px(41 - k + 0, 26 - Math.round(k * 0.5), EA[4 - (k > 2 ? 1 : 0)]);
  for (const x of [9, 24]) { img.px(x, 19, DP[1]); }
  // a perch bar under the coop
  for (let x = 8; x < 40; x++) img.px(x, 34, WD[2]);
  return done(img); }

function fishBasket() { const w = 30, h = 22, img = new Img(w, h);
  fish(img, 5, 8, 12, ST, 5); fish(img, 14, 6, 12, ST, 4); fish(img, 8, 4, 12, ST, 6); fish(img, 15, 10, 11, ST, 5);
  for (let j = 0; j < 12; j++) { const hw = 13 - j * 0.3, x0 = Math.round(15 - hw), x1 = Math.round(15 + hw); for (let x = x0; x < x1; x++) { const course = j % 3, wv = (x + (Math.floor(j / 3) % 2) * 2) % 4; let t = 3 + (course === 0 ? 1 : course === 2 ? -1 : 0) + (wv < 2 ? 0 : -1); if (x === x1 - 1) t += 1; if (x === x0) t -= 1; img.px(x, 10 + j, idx(WD, t)); } }
  for (let x = 2; x < 28; x++) { img.px(x, 10, WD[5]); img.px(x, 9, WD[3]); }
  for (let x = 16; x < 22; x++) img.px(x, 14, 0);
  for (const x of [7, 14, 21]) img.px(x, 13, WD[1]);
  return done(img); }

function slateStack() { const w = 38, h = 32, img = new Img(w, h);
  // slates stood on edge against a batten rail, each a separate rectangle with its own height and a bevelled top, a flat stack beside
  const hs = [24, 21, 24, 20, 23, 22, 24, 19];
  for (let k = 0; k < 8; k++) { const x0 = 5 + k * 3, hh = hs[k]; for (let j = 0; j < hh; j++) { const y = 30 - j; img.px(x0, y, ST[1]); img.px(x0 + 1, y, ST[3 + (k % 2) + (j > hh - 3 ? 1 : 0)]); img.px(x0 + 2, y, ST[2 + (k % 3 === 0 ? 1 : 0)]); } img.px(x0 + 1, 31 - hh, ST[6]); img.px(x0 + 2, 31 - hh, ST[5]); img.px(x0, 31 - hh, ST[3]); }
  for (let k = 0; k < 8; k += 3) img.px(5 + k * 3 + 1, 14, E.glass[3]);
  for (let x = 3; x < 31; x++) { img.px(x, 31, DP[1]); }
  for (let y = 5; y < 31; y++) { img.px(2, y, WD[3]); img.px(3, y, WD[5]); img.px(4, y, WD[2]); } for (let x = 2; x < 5; x++) img.px(x, 4, WD[5]);
  for (let j = 0; j < 3; j++) for (let x = 32; x < 38; x++) img.px(x, 26 + j + 2, ST[j === 0 ? 6 : j === 1 ? 4 : 3]);
  for (let j = 0; j < 3; j++) for (let x = 33; x < 37; x++) img.px(x, 23 + j + 2 - 2, ST[j === 0 ? 6 : j === 1 ? 4 : 3]);
  return done(img); }

function reedPile() { const w = 50, h = 26, img = new Img(w, h);
  // bundles of pale reed: butts fanned and ragged on the left, tapering stalks on the right, tied twice
  const bundle = (x, y, l, hh) => { for (let i = 0; i < l; i++) { const t = i / l, th = Math.round(hh * (0.7 + 0.3 * Math.sin(Math.min(1, t * 1.6) * Math.PI / 2)) * (t > 0.85 ? 1 - (t - 0.85) * 3 : 1)), y0 = y + Math.round((hh - th) / 2);
      for (let j = 0; j < th; j++) { const st = (i * 2 + j * 3 + (j > 3 ? 1 : 0)) % 5; img.px(x + i, y0 + j, idx(WD, 4 + (j === 0 ? 1 : 0) + (st < 2 ? 1 : st < 4 ? 0 : -1))); } }
    for (const bx0 of [x + 9, x + l - 14]) for (let j = 0; j < hh; j++) { img.px(bx0, y + j, BK[3]); img.px(bx0 + 1, y + j, BK[4]); }
    for (let j = 1; j < hh - 1; j += 2) { img.px(x - 1, y + j, WD[5]); img.px(x - 2, y + j + (j % 4 === 1 ? 0 : 0), WD[4]); } for (let j = 2; j < hh - 1; j += 3) img.px(x + l, y + j, WD[5]); };
  bundle(3, 17, 44, 8); bundle(7, 9, 40, 8); bundle(13, 1, 34, 8);
  for (let x = 4; x < 46; x++) img.px(x, 25, WD[1]);
  return done(img); }

export const ITEMS = [
  { k: 'post_lantern', title: 'Oak post stub with a hooked iron lantern on it, lit', at: 'floor', paint: postLantern },
  { k: 'flower_tub', title: 'Half-barrel tub of blue, white and ochre flowers', at: 'floor', paint: flowerTub },
  { k: 'market_scale', title: 'Stall table with a brass balance, flour in one pan, three weights', at: 'floor', paint: marketScale },
  { k: 'rush_bundle', title: 'Tied sheaf of rushes stood on end', at: 'floor', paint: rushBundle },
  { k: 'rain_barrel', title: 'Rain barrel under a cast-iron downpipe elbow', at: 'floor', paint: rainBarrel },
  { k: 'pie_stand', title: 'Pie stand: board on splayed legs, three latticed pies, a cloth half over', at: 'floor', paint: pieStand },
  { k: 'bell_stand', title: 'Timber frame hung with a small bronze town bell and a pull cord', at: 'floor', paint: bellStand },
  { k: 'tied_goat', title: 'Tan goat tethered by a rope to a peg', at: 'floor', paint: tiedGoat },
  { k: 'chicken_coop', title: 'Boarded hen coop on legs with a shingle roof, ramp and a russet hen', at: 'floor', paint: chickenCoop },
  { k: 'fish_basket', title: 'Wicker basket heaped with silver fish', at: 'floor', paint: fishBasket },
  { k: 'slate_stack', title: 'Roof slates stood on a batten rail, a short stack laid flat', at: 'floor', paint: slateStack },
  { k: 'reed_pile', title: 'Three tied bundles of thatching reed in a pyramid', at: 'floor', paint: reedPile },
];
