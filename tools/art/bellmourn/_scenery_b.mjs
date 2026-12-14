// Bellmourn scenery B (floor 15..28): the household and the yard: wheel, tub, mangle, cage, cat, kennel, troughs, stones, benches, trestle.
//  spinning_wheel 40x38 | wash_tub 32x26 | mangle 38x46 | bird_cage 20x60 | cat_crate 26x28 | kennel 40x32 | log_trough 56x24
//  hitch_stone 18x36 | sandbags 42x26 | cobble_pile 48x28 | boundary_stone 20x30 | bench_coat 46x28 | cobbler_bench 48x36 | bread_trestle 58x48
import { Img, Shape, render, idx, hash, cylTone, E, PL, ST, DP, WD, BK, I, FL, GR, LF, EA, CP, WX, BZ, MB, GL, SK, done, mk, bx, cy, cH, ba, slab, boards, band, strap, barrel, cartWheel, wicker, sack, ball, rod, pole, ln } from './_scenery_kit.mjs';

function spinningWheel() { const w = 40, h = 38, img = new Img(w, h);
  // the bench: a board on three splayed legs
  slab(img, 2, 22, 34, 4, WD, 3); for (let x = 3; x < 35; x++) img.px(x, 25, WD[1]);
  for (const [x, dx] of [[5, -2], [19, 0], [32, 2]]) for (let k = 0; k < 12; k++) { const X = x + Math.round(k * dx / 12); img.px(X, 26 + k, WD[k < 1 ? 3 : 4]); img.px(X + 1, 26 + k, WD[2]); }
  // the wheel on its post: rim, eight spokes, a hub
  cartWheel(img, 27, 11, 10, { spokes: 8, rim: 2, rot: 0.1 }); for (let y = 21; y < 23; y++) { img.px(26, y, WD[3]); img.px(27, y, WD[4]); img.px(28, y, WD[2]); }
  for (const x of [27]) for (let y = 14; y < 22; y++) { img.px(x - 1, y, WD[2]); img.px(x + 1, y, WD[3]); }
  // the mother-of-all: a stock to the left with the flyer and a distaff of flax
  for (let x = 4; x < 22; x++) { img.px(x, 19, WD[5]); img.px(x, 20, WD[3]); img.px(x, 21, WD[2]); }
  for (let y = 12; y < 19; y++) { img.px(7, y, WD[3]); img.px(8, y, WD[4]); }
  for (let k = 0; k < 10; k++) { img.px(14 - Math.round(k * 0.3), 18 - k, WD[3]); img.px(15 - Math.round(k * 0.3), 18 - k, WD[5]); }
  for (let j = 0; j < 7; j++) for (let x = 10 - (j > 3 ? j - 3 : 0); x < 16 + (j > 3 ? 0 : -(3 - j) * 0); x++) if (x > 10) img.px(x - 1 + (j % 2), 3 + j, j < 3 ? MB[6] : MB[5]);
  // the drive band, from the wheel rim to the whorl
  for (let x = 9; x < 19; x++) img.px(x, 17 - Math.round((x - 9) * 0.1), DP[3]);
  for (let x = 6; x < 10; x++) img.px(x, 13, I[4]);
  return done(img); }

function washTub() { const w = 32, h = 26, img = new Img(w, h);
  // linen draped over the near rim, a washboard leaning inside
  for (let j = 0; j < 7; j++) for (let x = 5 + j % 2; x < 20; x++) img.px(x, 5 + j, MB[j < 2 ? 6 : (x % 6 < 2 ? 3 : 5)]);
  for (let j = 0; j < 9; j++) for (let x = 21; x < 29; x++) { const t = (x - 21 + j) % 3; img.px(x, 4 + j, I[t === 0 ? 5 : t === 1 ? 3 : 2]); }
  for (let y = 3; y < 15; y++) { img.px(20, y, WD[3]); img.px(29, y, WD[4]); } for (let x = 20; x < 30; x++) { img.px(x, 3, WD[5]); img.px(x, 14, WD[2]); }
  // the tub itself: a half-barrel
  for (let j = 0; j < 14; j++) { const hw = 14 - j * 0.1, x0 = Math.round(16 - hw), x1 = Math.round(16 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = 3 + cylTone(u); if ((x - x0) % 5 === 0 && x > x0) t -= 1; if (j === 0) t += 1; if (j === 13) t -= 1; img.px(x, 11 + j, idx(WD, t)); } }
  for (const hy of [14, 21]) for (let x = 2; x < 30; x++) if (img.a(x, hy)) { img.px(x, hy, I[x > 22 ? 5 : 3]); img.px(x, hy + 1, I[2]); }
  for (let x = 4; x < 28; x++) { img.px(x, 11, WD[5]); }
  // two ear handles
  for (const [x, s] of [[1, -1], [30, 1]]) { img.px(x, 12, WD[4]); img.px(x + s, 13, WD[4]); img.px(x + s, 14, WD[3]); img.px(x, 15, WD[2]); }
  // soap suds on the water line
  for (const [x, y] of [[8, 11], [9, 10], [10, 10], [11, 11]]) img.px(x, y, MB[7]);
  for (let x = 4; x < 28; x++) img.px(x, 25, WD[1]);
  return done(img); }

function mangle() { const w = 38, h = 46, img = new Img(w, h);
  // trestle base and two uprights
  slab(img, 3, 30, 32, 4, WD, 3); for (const x of [5, 29]) for (let y = 34; y < 46; y++) { img.px(x, y, WD[4]); img.px(x + 1, y, WD[5]); img.px(x + 2, y, WD[2]); }
  for (const x of [5, 29]) for (let y = 8; y < 31; y++) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[4]); img.px(x + 2, y, WD[5]); img.px(x + 3, y, WD[2]); }
  // the two rollers, one over the other, between the uprights
  for (const [y0, b] of [[14, 4], [22, 3]]) for (let j = 0; j < 7; j++) for (let x = 8; x < 30; x++) img.px(x, y0 + j, WD[b + (j < 2 ? 2 : j < 4 ? 1 : j > 5 ? -1 : 0)]);
  for (let x = 8; x < 30; x++) { img.px(x, 21, DP[1]); }
  // top beam with the iron screw and wheel
  slab(img, 3, 8, 32, 4, WD, 3);
  for (let y = 0; y < 8; y++) { img.px(18, y, I[3]); img.px(19, y, I[5]); img.px(20, y, I[2]); }
  for (let x = 12; x < 27; x++) { img.px(x, 0, I[5]); img.px(x, 1, I[3]); } img.px(12, 2, I[4]); img.px(26, 2, I[4]);
  // the cloth feeding through: a folded sheet on the lower board
  for (let j = 0; j < 4; j++) for (let x = 8; x < 20 + j; x++) img.px(x, 26 + j, MB[j === 0 ? 6 : x % 4 < 2 ? 5 : 4]);
  // gear wheel with a crank on the right
  for (let a = 0; a < 12; a++) { const an = a * Math.PI / 6; for (let r = 6; r < 8; r++) img.px(Math.round(36 + Math.cos(an) * r) - 4, Math.round(19 + Math.sin(an) * r), I[3 + (Math.cos(an) > 0 ? 1 : 0)]); }
  rod(img, 32, 19, 36, 14, WD, 4, 2);
  return done(img); }

function birdCage() { const w = 20, h = 60, img = new Img(w, h);
  // a post with cross-feet, an arm and the cage hung from a hook
  for (let y = 24; y < 58; y++) { img.px(9, y, WD[3]); img.px(10, y, WD[5]); img.px(11, y, WD[2]); }
  for (let x = 3; x < 18; x++) { img.px(x, 58, WD[4]); img.px(x, 59, WD[2]); } for (let x = 6; x < 15; x++) img.px(x, 57, WD[5]);
  for (let k = 0; k < 4; k++) { img.px(7 - k, 56 + 0 - k, WD[3]); img.px(13 + k, 56 - k, WD[4]); }
  for (let x = 6; x < 15; x++) { img.px(x, 24, WD[5]); img.px(x, 25, WD[2]); }
  // the cage: a dome of iron bars over a wood tray
  for (let j = 0; j < 20; j++) { const t = j / 20, hw = j < 6 ? 2 + j * 1.1 : 8; for (let x = Math.round(10 - hw); x < Math.round(10 + hw); x++) { const bar = (x - Math.round(10 - hw)) % 3 === 0; if (j < 6 || bar || x === Math.round(10 + hw) - 1) img.px(x, 4 + j, I[bar ? (x > 10 ? 5 : 3) : 2]); } }
  for (let x = 2; x < 18; x++) { img.px(x, 24 - 1, I[4]); } ringTop(img);
  slab(img, 1, 22, 18, 3, WD, 3);
  // a finch on its perch: round body with a brown back, a bright breast, wing bar, head with beak and eye, forked tail
  for (let x = 4; x < 16; x++) img.px(x, 18, WD[4]);
  for (let y = 11; y < 18; y++) for (let x = 5; x < 15; x++) { const u = (x + 0.5 - 9.5) / 4.8, v = (y + 0.5 - 14.5) / 3.4; if (u * u + v * v <= 1) img.px(x, y, v > 0.1 && u > -0.2 ? BZ[6] : v > -0.3 ? EA[5] : EA[4]); }
  for (let y = 9; y < 15; y++) for (let x = 10; x < 16; x++) { const u = (x + 0.5 - 12.8) / 2.7, v = (y + 0.5 - 11.6) / 2.6; if (u * u + v * v <= 1) img.px(x, y, v > 0.2 ? BZ[6] : EA[5]); }
  img.px(16, 12, BZ[5]); img.px(15, 12, BZ[5]); img.px(13, 10, DP[0]);
  for (let k = 0; k < 4; k++) { img.px(4 - k + 1, 16 + (k > 1 ? 1 : 0), EA[2]); img.px(5 - k + 1, 15 + k * 0 + 1, EA[3]); }
  for (let x = 6; x < 10; x++) img.px(x, 14, EA[3]);
  img.px(8, 18, WD[2]); img.px(11, 18, WD[2]);
  return done(img); }
function ringTop(img) { for (let k = 0; k < 8; k++) { img.px(8 + (k < 4 ? 0 : 3), 3 - (k % 4 === 0 ? 0 : 0), I[4]); } for (let x = 8; x < 12; x++) { img.px(x, 0, I[5]); img.px(x, 3, I[3]); } img.px(8, 1, I[4]); img.px(8, 2, I[3]); img.px(11, 1, I[5]); img.px(11, 2, I[4]); }

function catCrate() { const w = 26, h = 28, img = new Img(w, h);
  // crate of slats
  slab(img, 2, 14, 22, 13, WD, 3); for (const y of [18, 22]) for (let x = 2; x < 24; x++) img.px(x, y, WD[1]); for (const x of [3, 21]) for (let y = 14; y < 27; y++) img.px(x, y, WD[4]);
  // the cat, asleep in a ring: body, folded paws, a tail around, head resting at the right
  for (let j = 0; j < 9; j++) for (let i = 0; i < 20; i++) { const u = (i - 9.5) / 10, v = (j - 4) / 5; if (u * u + v * v > 1) continue; const stripe = ((i + (j >> 1)) % 5 === 0) && j > 0; img.px(3 + i, 5 + j, WD[stripe ? 2 : j < 2 ? 5 : j < 6 ? 4 : 3]); }
  for (let j = 0; j < 6; j++) for (let i = 0; i < 7; i++) { const u = (i - 3) / 3.5, v = (j - 3) / 3.2; if (u * u + v * v > 1) continue; img.px(18 + i, 8 + j - 2, WD[j < 2 ? 5 : j < 4 ? 4 : 3]); }
  img.px(20, 4, WD[4]); img.px(21, 3, WD[5]); img.px(22, 4, WD[2]); img.px(24, 4, WD[5]); img.px(23, 3, WD[4]);
  for (let x = 20; x < 24; x++) img.px(x, 8, DP[1]); img.px(24, 9, DP[1]);
  for (let x = 2; x < 9; x++) img.px(x, 12 - (x > 6 ? 0 : 0), WD[3]);
  img.px(2, 11, WD[3]); img.px(3, 12, WD[2]);
  for (let x = 24; x < 25; x++) img.px(x, 10, WD[5]);
  return done(img); }

function kennel() { const w = 40, h = 32, img = new Img(w, h);
  // gable front of boards, arched mouth, roof boards along the barge, an enamel bowl
  boards(img, 4, 14, 28, 17, { b: 3, vert: true, bs: 4, seed: 6 });
  for (let j = 0; j < 12; j++) { const hw = 14 - j * 1.1; for (let x = Math.round(18 - hw); x < Math.round(18 + hw); x++) { const edge = x === Math.round(18 - hw); img.px(x, 14 - j + 2, WD[edge ? 2 : (x - Math.round(18 - hw)) % 4 === 0 ? 2 : 3 + (x > 18 ? 1 : 0)]); } }
  for (let j = 0; j < 12; j++) { const hw = 16 - j * 1.1; img.px(Math.round(18 - hw), 16 - j, WD[2]); img.px(Math.round(18 - hw) - 1, 16 - j, WD[1]); img.px(Math.round(18 + hw) - 1, 16 - j, WD[5]); img.px(Math.round(18 + hw), 16 - j, WD[4]); }
  // the mouth
  for (let j = 0; j < 15; j++) { const hw = j < 5 ? 3 + j * 1.4 : 7; for (let x = Math.round(18 - hw); x < Math.round(18 + hw); x++) img.px(x, 31 - 14 + j, DP[j < 3 ? 1 : 0]); }
  for (let x = 11; x < 26; x++) img.px(x, 30, WD[1]);
  for (let j = 0; j < 14; j++) { const hw = 7; img.px(Math.round(18 + hw), 17 + j, WD[5]); }
  // bowl and a bone-free ground
  for (let x = 30; x < 38; x++) { img.px(x, 27 + (x > 35 ? 0 : 0), MB[x > 34 ? 6 : 4]); img.px(x, 28, MB[3]); img.px(x, 29, MB[2]); } img.px(31, 26, MB[5]);
  for (let x = 31; x < 37; x++) img.px(x, 27, I[2]);
  return done(img); }

function logTrough() { const w = 56, h = 24, img = new Img(w, h);
  // trestle legs
  for (const x of [6, 42]) for (let k = 0; k < 11; k++) { img.px(x + Math.round(k * 0.4), 13 + k, WD[4]); img.px(x + 1 + Math.round(k * 0.4), 13 + k, WD[3]); img.px(x + 9 - Math.round(k * 0.4), 13 + k, WD[5]); img.px(x + 8 - Math.round(k * 0.4), 13 + k, WD[2]); }
  // the log body, cut down in the middle so the water shows
  for (let j = 0; j < 13; j++) for (let x = 1; x < 55; x++) { const dip = x > 8 && x < 47 && j < 4; if (dip) continue; const v = j / 13; let t = 3 + (v < 0.2 ? 2 : v < 0.5 ? 1 : v > 0.8 ? -1 : 0); if (x < 3 || x > 52) t -= 1; if ((x + (j >> 2) * 3) % 9 === 0 && j > 2) t -= 1; img.px(x, 6 + j, idx(BK, t + 1)); }
  for (let x = 8; x < 48; x++) { img.px(x, 10, WD[5]); }
  for (let x = 9; x < 47; x++) { img.px(x, 11, E.water[3]); img.px(x, 12, E.water[2]); img.px(x, 13, E.water[3]); img.px(x, 14, E.water[2]); }
  for (let x = 12; x < 44; x += 7) for (let k = 0; k < 4; k++) img.px(x + k, 11, E.glass[4]);
  for (const x of [0, 55]) for (let y = 7; y < 18; y++) img.px(x, y, BK[4]);
  for (let x = 3; x < 53; x++) img.px(x, 18, BK[1]);
  // lit ends: the cut faces
  for (let y = 6; y < 11; y++) { img.px(1, y, WD[5]); img.px(2, y, WD[4]); img.px(53, y, WD[5]); img.px(54, y, WD[4]); }
  return done(img); }

function hitchStone() { const w = 22, h = 36, img = new Img(w, h);
  for (let j = 0; j < 36; j++) { const hw = j < 3 ? 4.5 + j * 0.8 : 6.5 + (j > 31 ? (j - 31) * 0.5 : 0), x0 = Math.round(8 - hw), x1 = Math.round(8 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = 4 + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) + (j < 2 ? 1 : 0) + (hash(x >> 1, j >> 3, 5) > 0.85 ? 1 : 0); img.px(x, j, idx(ST, t)); } }
  // an iron staple driven into the right face, and the ring hanging from it, worn bright where the rope rubs
  for (let y = 7; y < 12; y++) { img.px(13, y, I[3]); img.px(14, y, I[5]); } img.px(15, 7, I[4]); img.px(15, 11, I[2]);
  for (let y = 11; y < 24; y++) { const r = (y - 17.5) / 6.5, hw = Math.round(4.5 * Math.sqrt(Math.max(0, 1 - r * r))); if (hw > 0) { img.px(15 - hw, y, I[2]); img.px(15 + hw - 1, y, I[5]); } }
  for (let x = 13; x < 18; x++) { img.px(x, 23, I[3]); img.px(x, 11, I[4]); }
  for (let x = 5; x < 12; x++) img.px(x, 12, ST[2]);
  for (let x = 1; x < 15; x++) if (img.a(x, 34) && (x >> 1) % 3 !== 0) img.px(x, 34, GR[3]); for (let x = 2; x < 14; x++) if (img.a(x, 35)) img.px(x, 35, GR[2]);
  return done(img); }

function sandbags() { const w = 42, h = 26, img = new Img(w, h);
  const bag = (x, y, bw, bh, b) => { for (let j = 0; j < bh; j++) { const v = (j + 0.5) / bh, hw = (bw / 2) * Math.sqrt(Math.max(0, 1 - (2 * v - 1) ** 2 * 0.55)); for (let X = Math.round(bw / 2 - hw); X < Math.round(bw / 2 + hw); X++) { const u = (X + 0.5 - (bw / 2 - hw)) / (2 * hw); let t = b + (v < 0.25 ? 2 : v < 0.5 ? 1 : v > 0.85 ? -1 : 0) + (u > 0.8 ? 1 : u < 0.15 ? -1 : 0); img.px(x + X, y + j, idx(EA, t)); } } for (let X = 3; X < bw - 3; X += 3) img.px(x + X, y + (bh >> 1), EA[b - 1]); img.px(x + bw - 1, y + 2, EA[b - 1]); img.px(x + bw, y + 3, EA[b - 2]); };
  bag(1, 16, 19, 9, 4); bag(21, 16, 19, 9, 3); bag(11, 8, 19, 9, 4); bag(4, 0 + 8, 8, 8, 3);
  bag(12, 0, 17, 9, 4);
  return done(img); }

function cobblePile() { const w = 48, h = 28, img = new Img(w, h);
  // the beetle (paviour's mallet) leaning on the heap
  for (let k = 0; k < 24; k++) { img.px(37 + Math.round(k * 0.3), 25 - k, WD[3]); img.px(38 + Math.round(k * 0.3), 25 - k, WD[5]); }
  for (let j = 0; j < 6; j++) for (let x = 36; x < 48; x++) img.px(x - 0, 0 + j + 0, WD[j < 2 ? 5 : j < 4 ? 4 : 2]);
  for (let x = 37; x < 47; x++) img.px(x, 3, WD[3]);
  // a heap of round cobbles in rows, bottom wide
  const rowsY = [24, 18, 12, 6], n = [6, 5, 4, 2];
  for (let r = 0; r < 4; r++) for (let c = 0; c < n[r]; c++) { const sw = 8, cx0 = (w - 12) / 2 - (n[r] * sw) / 2 + c * sw + sw / 2 + (r % 2) * 1.5, cy0 = rowsY[r], rx = 4.3 + hash(c, r, 3) * 0.8, ry = 3.4 + hash(c, r, 5) * 0.6; const b = 3 + (hash(c, r, 8) > 0.6 ? 1 : 0) + (hash(c, r, 9) < 0.2 ? -1 : 0);
    for (let y = Math.floor(cy0 - ry); y <= cy0 + ry; y++) for (let x = Math.floor(cx0 - rx); x <= cx0 + rx; x++) { const u = (x + 0.5 - cx0) / rx, v = (y + 0.5 - cy0) / ry; if (u * u + v * v > 1) continue; const l = u * 0.5 - v * 0.6; img.px(x, y, idx(ST, b + (l > 0.55 ? 2 : l > 0.15 ? 1 : l < -0.5 ? -1 : 0))); } }
  return done(img); }

function boundaryStone() { const w = 28, h = 26, img = new Img(w, h);
  // a squat boundary marker: a chamfered block, a carved bell, a tooled band
  for (let j = 0; j < 26; j++) { const hw = j < 4 ? 8 + j * 0.9 : 12 + (j > 22 ? 1 : 0), x0 = Math.round(14 - hw), x1 = Math.round(14 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = 4 + (u > 0.75 ? 1 : u < 0.15 ? -1 : 0) + (j < 2 ? 2 : j < 4 ? 1 : 0) + (hash(x >> 2, j >> 2, 7) > 0.85 ? 1 : 0); img.px(x, j, idx(ST, t)); } }
  for (let x = 4; x < 24; x++) { img.px(x, 10, ST[2]); img.px(x, 11, ST[6]); }
  const BELL = ['...xx...', '..xxxx..', '..xxxx..', '.xxxxxx.', '.xxxxxx.', 'xxxxxxxx', 'xxxxxxxx'];
  BELL.forEach((row, j) => { for (let i = 0; i < 8; i++) if (row[i] === 'x') { img.px(10 + i, 13 + j, ST[1]); } }); img.px(13, 20, ST[1]); img.px(14, 20, ST[1]);
  for (let x = 2; x < 26; x++) if (img.a(x, 24)) img.px(x, 24, GR[(x >> 1) % 2 ? 3 : 2]); for (let x = 4; x < 24; x++) if (img.a(x, 23) && x % 5 < 3) img.px(x, 23, GR[3]);
  for (let y = 12; y < 22; y++) if (y % 4 === 0) img.px(5, y, ST[2]);
  return done(img); }

function benchCoat() { const w = 46, h = 28, img = new Img(w, h);
  slab(img, 1, 18, 44, 4, WD, 3);
  for (const x of [5, 36]) for (let y = 22; y < 28; y++) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[5]); img.px(x + 2, y, WD[2]); img.px(x + 3, y, WD[1]); }
  for (let x = 8; x < 36; x++) { img.px(x, 26, WD[2]); }
  // a coat thrown over the seat, one sleeve hanging, in indigo wool with three tones
  for (let j = 0; j < 12; j++) for (let x = 12; x < 34; x++) { const sag = Math.round(Math.sin((x - 12) / 22 * Math.PI) * 4); if (j < 5 - sag * 0 && j + sag < 6) { img.px(x, 8 + j + (j > 3 ? 0 : 0), GL[1 + (((x - 12) >> 2) % 2 ? 1 : 0)]); } }
  for (let x = 12; x < 34; x++) { img.px(x, 8 + (x > 28 ? 1 : 0), GL[x > 26 ? 4 : 3]); }
  for (let y = 12; y < 20; y++) for (let x = 12; x < 17; x++) img.px(x, y, GL[x < 14 ? 1 : x < 16 ? 2 : 3]);
  for (let y = 12; y < 18; y++) for (let x = 29; x < 35; x++) img.px(x, y, GL[x < 31 ? 1 : x < 33 ? 2 : 3]);
  for (let x = 13; x < 33; x++) { for (let y = 9; y < 17; y++) { const k = ((x - 13) >> 2) % 3; const t = (y - 9) < 2 ? 2 : (k === 0 ? 1 : k === 1 ? 2 : 1); if (img.a(x, y)) {} else img.px(x, y, GL[t + (x > 24 ? 1 : 0)]); } }
  for (let x = 13; x < 33; x++) { img.px(x, 17, GL[0]); }
  for (let x = 22; x < 24; x++) for (let y = 9; y < 17; y++) img.px(x, y, GL[4]); img.px(23, 10, E.bronze[5]); img.px(23, 13, E.bronze[5]);
  return done(img); }

function cobblerBench() { const w = 48, h = 36, img = new Img(w, h);
  // a low bench with a tool tray, a last on an iron stand, boots beneath
  slab(img, 2, 18, 44, 4, WD, 3); for (const x of [5, 38]) for (let y = 22; y < 35; y++) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[5]); img.px(x + 2, y, WD[2]); }
  for (let x = 8; x < 38; x++) img.px(x, 29, WD[2]);
  // the last: a wooden foot on a stem
  for (let y = 12; y < 18; y++) { img.px(13, y, I[3]); img.px(14, y, I[5]); } for (let j = 0; j < 6; j++) for (let x = 4; x < 20 - (j < 2 ? 4 : 0); x++) { if (x >= (j > 3 ? 7 : 4)) img.px(x, 6 + j + (x > 15 ? 0 : 0), WD[j < 2 ? 5 : j < 4 ? 4 : 2]); }
  // tools: awl, hammer, tin of tacks
  for (let k = 0; k < 8; k++) img.px(25 + Math.round(k * 0.3), 17 - k, WD[k % 3 ? 4 : 5]); img.px(27, 9, I[5]);
  for (let y = 11; y < 18; y++) { img.px(32, y, WD[4]); img.px(33, y, WD[2]); } for (let x = 29; x < 37; x++) { img.px(x, 9, I[5]); img.px(x, 10, I[3]); img.px(x, 11, I[2]); }
  for (let y = 13; y < 18; y++) for (let x = 38; x < 45; x++) img.px(x, y, I[y === 13 ? 5 : x > 42 ? 4 : 3]);
  for (let x = 38; x < 45; x++) img.px(x, 12, I[2]);
  // a pair of boots on the floor under the bench
  const boot = (x0, flip) => { for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { const shaft = i < 6 && j < 8, foot = j >= 7 && i < 12 + 0; if (!(shaft && i >= 0) && !(foot)) continue; if (j < 8 && i >= 6) continue; const X = flip ? x0 + 11 - i : x0 + i; img.px(X, 22 + j + 1, idx(EA, (j < 3 ? 4 : j > 9 ? 1 : 3) + (i > 8 ? 1 : 0))); } for (let i = 0; i < 12; i++) img.px(flip ? x0 + 11 - i : x0 + i, 34, DP[1]); };
  boot(10, false); boot(24, true);
  return done(img); }

function breadTrestle() { const w = 58, h = 48, img = new Img(w, h);
  // two A-frame trestles under a plank top at 38 px
  for (const x of [8, 40]) { for (let k = 0; k < 36; k++) { img.px(x + Math.round(k * 0.12), 10 + k + 0, WD[4]); img.px(x + 1 + Math.round(k * 0.12), 10 + k, WD[3]); img.px(x + 9 - Math.round(k * 0.12), 10 + k, WD[5]); img.px(x + 8 - Math.round(k * 0.12), 10 + k, WD[2]); } for (let x2 = x + 1; x2 < x + 9; x2++) img.px(x2, 33, WD[3]); }
  slab(img, 1, 8, 56, 4, WD, 4);
  for (let x = 12; x < 46; x++) { img.px(x, 30, WD[4]); img.px(x, 31, WD[2]); }
  // a linen cloth runner
  for (let x = 4; x < 54; x++) { img.px(x, 7, MB[x > 40 ? 6 : 5]); } for (let j = 0; j < 4; j++) { img.px(18 + j, 12 + j, MB[4]); } for (let x = 14; x < 19; x++) img.px(x, 12, MB[4]);
  // loaves: round cobs with a floury crown, long batons, a basket of rolls
  const cob = (cx, r) => { for (let y = Math.floor(7 - r * 1.6); y <= 7; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - 7) / (r * 1.5); if (u * u + v * v > 1) continue; const l = u * 0.6 - v * 0.5; img.px(x, y, idx(WD, 4 + (l > 0.7 ? 2 : l > 0.3 ? 1 : l < -0.3 ? -1 : 0))); } for (let k = -1; k <= 1; k++) img.px(Math.round(cx + k * 2), Math.round(7 - r * 1.1), WD[2]); };
  cob(10, 5); cob(21, 5.5); cob(31, 4.5);
  for (let k = 0; k < 18; k++) { img.px(36 + k, 5 + (k > 12 ? 1 : 0) + 0, WD[5]); img.px(36 + k, 6, WD[4]); } for (let k = 0; k < 17; k += 4) { img.px(38 + k, 5, WD[2]); img.px(39 + k, 4, WD[2]); }
  for (let k = 0; k < 18; k++) { img.px(38 + k, 3 + 0, WD[5]); }
  for (let x = 38; x < 56; x++) img.px(x, 4, WD[4]);
  return done(img); }

export const ITEMS = [
  { k: 'spinning_wheel', title: 'Flax spinning wheel on a three-legged bench, distaff of flax, drive band', at: 'floor', paint: spinningWheel },
  { k: 'wash_tub', title: 'Half-barrel wash tub with a washboard and linen over the rim', at: 'floor', paint: washTub },
  { k: 'mangle', title: 'Wooden laundry mangle: two rollers, screw wheel, crank, trestle base', at: 'floor', paint: mangle },
  { k: 'bird_cage', title: 'Domed iron bird cage with a finch, on a post with crossed feet', at: 'floor', paint: birdCage },
  { k: 'cat_crate', title: 'Tabby cat asleep in a ring on a slatted crate', at: 'floor', paint: catCrate },
  { k: 'kennel', title: 'Plank dog kennel with a gabled front, arched mouth and a tin bowl', at: 'floor', paint: kennel },
  { k: 'log_trough', title: 'Log trough cut down in the middle, water showing, on trestle legs', at: 'floor', paint: logTrough },
  { k: 'hitch_stone', title: 'Stone hitching post with an iron staple and ring, rope-worn', at: 'floor', paint: hitchStone },
  { k: 'sandbags', title: 'Pile of sandbags against the spring floods', at: 'floor', paint: sandbags },
  { k: 'cobble_pile', title: 'Heap of loose cobbles with the paviour\'s beetle leaning on it', at: 'floor', paint: cobblePile },
  { k: 'boundary_stone', title: 'Squat chamfered boundary stone with a cut bell, moss at the foot', at: 'floor', paint: boundaryStone },
  { k: 'bench_coat', title: 'Plank bench with an indigo coat thrown over the seat', at: 'floor', paint: benchCoat },
  { k: 'cobbler_bench', title: 'Cobbler\'s low bench with a last, awl, hammer, tin, and boots beneath', at: 'floor', paint: cobblerBench },
  { k: 'bread_trestle', title: 'Trestle table with a linen runner, round cobs, batons and rolls', at: 'floor', paint: breadTrestle },
];
