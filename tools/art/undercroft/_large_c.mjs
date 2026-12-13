// Undercroft LARGE, part C: smoke_rack, bottling_table, larder_cage, vat_stair.
import { Img, Shape, render, idx, hash, cylTone, E, Z, Wd, I, Ea, W, G, BR, GB, CP, Lt, St, HL, DP, FL, GS, done, bx, cy, cH, ba, block, cask, caskH, staved, bottle, crock, cheese, rope, ringF, rod, rivets, hoop, woven, beamH, postV, band, nail, peg, mug, candleAt, saucer, brick, bellG, bellS, ham, chainV, cord, boards, fish } from './_scenery_kit.mjs';
import { L } from './_large_a.mjs';

// ---------------------------------------------------------------------------------------------------------------- the smoke rack
function smokeRack() {
  const img = new Img(156, 152), F = 151;
  // two great posts, three rails, braces and a smoke pan underneath
  postV(img, 6, 4, 10, 144, Wd, 3); postV(img, 140, 4, 10, 144, Wd, 3); block(img, 2, 146, 18, 6, Wd, 2); block(img, 136, 146, 18, 6, Wd, 2);
  for (const y of [8, 56, 98]) { beamH(img, 4, y, 148, 6, Wd, 3, { grain: (i, j) => (hash(i >> 3, j, y) > 0.82 ? -1 : 0) }); }
  rod(img, 16, 30, 30, 14, Wd, 3, 3); rod(img, 130, 30, 116, 14, Wd, 3, 3);
  // top rail: seven hams in cloth and bare, tied by hemp loops
  for (let k = 0; k < 7; k++) { const x = 20 + k * 18; for (let y = 14; y < 19; y++) { img.px(x, y, Ea[3]); img.px(x + 1, y, Ea[4]); }
    ham(img, x, 18, { h: 30 + (k % 3) * 3, w: 7 + (k % 2), R: Wd, b: 2, cloth: k % 3 === 0 }); }
  // middle rail: flitches of bacon (striped) and strings of sausages
  for (const x of [20, 46]) { for (let y = 62; y < 68; y++) { img.px(x + 4, y, Ea[3]); img.px(x + 5, y, Ea[4]); } for (let j = 0; j < 32; j++) for (let i = 0; i < 14; i++) { const stripe = (j % 8 < 3), edge = i < 2; img.px(x + i, 66 + j, edge ? W[2] : j < 2 ? Ea[3] : stripe ? idx(CP, 2 + (i > 9 ? 1 : 0)) : idx(Z.gut, 1 + (i > 9 ? 1 : 0))); } for (let j = 0; j < 32; j += 8) img.hline(x + 2, x + 12, 66 + j + 3, W[1]); }
  for (const [x, n] of [[78, 4], [88, 3], [98, 4], [108, 3], [118, 4]]) { for (let y = 62; y < 66; y++) { img.px(x + 2, y, Lt[3]); img.px(x + 3, y, Lt[4]); } for (let k = 0; k < n; k++) { const y0 = 65 + k * 9; for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) { const u = (i - 2.5) / 3, v = (j - 4) / 4.5; if (u * u + v * v * v * v > 1) continue; img.px(x + i, y0 + j, idx(CP, 1 + (u > 0.3 ? 2 : u > -0.2 ? 1 : 0))); } } }
  // low rail: stockfish and a hanging hare
  for (let k = 0; k < 6; k++) { const x = 20 + k * 20; for (let y = 104; y < 109; y++) img.px(x, y, Ea[3]); fish(img, x, 108, [24, 20, 27, 22, 26, 19][k], E.bronze, 3 + (k % 2)); }
  // the smoke pan: an iron tray of smouldering oak chips on two bricks, a bank of ash and ember, a bright coal
  for (const x of [38, 98]) block(img, x, 140, 18, 10, HL, 3); block(img, 28, 136, 100, 5, I, 3, { hi: 1 }); for (let x = 30; x < 126; x += 3) { const k = hash(x, 4); img.px(x, 135, k > 0.5 ? E.earth[2] : FL[0]); img.px(x + 1, 134, k > 0.7 ? FL[1] : E.earth[1]); }
  for (let x = 40; x < 118; x += 9) { img.px(x, 134, FL[2]); img.px(x + 1, 134, FL[1]); }
  // soot on the posts and a cloth hung from the top rail to bank the smoke
  for (let y = 10; y < 60; y++) if (hash(y, 3) > 0.5) { img.px(8, y, Wd[1]); img.px(9, y, Wd[1]); }
  return { img: done(img), flames: [[78, 134]] };
}

// ---------------------------------------------------------------------------------------------------------------- the bottling table
function bottlingTable() {
  const img = new Img(166, 116), F = 115;
  // left: a cask lying on a high stillage, its tap reaching over the table
  for (const x of [6, 46]) { postV(img, x, 60, 8, 56, Wd, 3); }
  block(img, 2, 98, 56, 4, Wd, 2); block(img, 2, 54, 58, 7, Wd, 4); img.hline(2, 59, 54, Wd[5]);
  caskH(img, 4, 36, 54, 15, 19, { hoops: [0.1, 0.3, 0.7, 0.9], seed: 13, N: 7 });
  img.px(30, 17, Wd[0]); img.px(31, 17, Wd[1]); img.hline(29, 33, 18, Wd[1]);
  block(img, 54, 38, 12, 5, BR, 4); block(img, 62, 38, 4, 10, BR, 4); block(img, 59, 29, 3, 9, BR, 5);    // the tap and its lever
  img.px(63, 48, CP[3]); img.px(63, 52, CP[2]);
  // the table: a long top at belt height (38), thick legs, a stretcher, an under-shelf of bottle crates
  block(img, 62, 76, 100, 8, Wd, 4, { hi: 1 }); img.hline(62, 161, 76, Wd[5]); for (let x = 68; x < 160; x += 12) img.px(x, 79, Wd[2]);
  for (const x of [68, 150]) postV(img, x, 84, 8, 32, Wd, 3); block(img, 68, 104, 90, 3, Wd, 2); block(img, 64, 83, 96, 3, Wd, 3);
  for (let k = 0; k < 6; k++) { const x = 80 + k * 11; for (let j = 0; j < 10; j++) for (let i = 0; i < 8; i++) { const u = (i - 3.5) / 4, v = (j - 5) / 5.5; if (u * u + v * v > 1) continue; const l = u * 0.6 - v * 0.7; img.px(x + i, 106 + j - 1, idx(GS, 2 + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0))); } }
  // on the table: bottles waiting, two filled and waxed, a funnel in one, a pitcher, a corker with a lever, a bowl of corks, a wax pot with flame, a candle
  bottle(img, 70, 76, 17, { label: true }); bottle(img, 78, 76, 17, { cap: 'foil' });
  // funnel in a bottle
  bottle(img, 90, 76, 17); for (let j = 0; j < 7; j++) { const hw = 1 + j * 0.9; for (let x = Math.round(90 - hw); x < Math.round(90 + hw); x++) img.px(x, 52 + j, E.iron[3 + (x > 90 ? 1 : 0) + (j < 1 ? 1 : 0)]); }
  // pitcher
  crock(img, 106, 62, 14, 6, { R: Ea, b: 4, lip: 0 }); for (let j = 4; j < 11; j++) img.px(112, 62 + j, Ea[3]); img.px(113, 63 + 3, Ea[4]);
  // the corking press: a post, a plunger, a lever
  block(img, 122, 60, 5, 16, Wd, 4); block(img, 118, 58, 14, 4, Wd, 5); block(img, 123, 64, 3, 8, I, 4); rod(img, 130, 58, 148, 48, Wd, 4, 2); block(img, 146, 46, 5, 5, I, 4); block(img, 120, 74, 12, 3, I, 3);
  // bowl of corks
  for (let j = 0; j < 7; j++) for (let i = 0; i < 16; i++) { const u = (i - 7.5) / 8, v = (j - 0) / 6.5; if (u * u + v * v > 1) continue; img.px(137 + i, 69 + j, Ea[2 + (u > 0.3 ? 2 : 0) + (j < 1 ? 1 : 0) - (j > 5 ? 1 : 0)]); }
  for (let k = 0; k < 6; k++) { block(img, 138 + k * 2, 66 + (k % 2), 2, 3, BR, 4); }
  // a small wax pot on a tiny brazier, a candle in a saucer
  block(img, 62 + 0, 66, 0, 0, I, 3);
  for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) img.px(96 + i, 70 + j, idx(I, 3 + (i > 6 ? 1 : 0) - (j > 4 ? 1 : 0))); for (let i = 0; i < 9; i++) img.px(96 + i, 69, CP[3]); block(img, 98, 75, 5, 2, I, 3);
  saucer(img, 156, 74, 5); const pc = candleAt(img, 155, 74, 7, { drip: true });
  return { img: done(img), flames: [[100, 69], pc] };
}

// ---------------------------------------------------------------------------------------------------------------- the larder cage
function larderCage() {
  const W0 = 124, H0 = 120, img = new Img(W0, H0);
  // the plinth: a low oak chest base with a plank front and a drawer
  boards(img, 4, 94, 116, 18); block(img, 2, 90, 120, 6, Wd, 5); img.hline(2, 121, 90, Wd[5]); block(img, 2, 110, 120, 8, Wd, 2); block(img, 40, 99, 44, 8, Wd, 4, { hi: 1 }); ballKnob(img, 62, 103);
  // the cage: dark inside, oak corner posts, a top frame and a floor frame, iron bars every 7 px
  for (let j = 10; j < 90; j++) for (let i = 8; i < 116; i++) img.px(i, j, j < 16 ? E.deep[0] : E.deep[1 + (i > 80 ? 0 : 0)]);
  for (let x = 8; x < 116; x++) { img.px(x, 85, Wd[1]); }
  // contents: hams on the inner rail, a cheese and loaves on a shelf, a pot, a string of sausages
  block(img, 12, 14, 100, 3, Wd, 3); for (const x of [24, 50, 76, 98]) { for (let y = 17; y < 20; y++) img.px(x, y, Ea[3]); ham(img, x - 1, 19, { h: 32, w: 8, R: x % 50 === 0 ? CP : Wd, b: 2 }); }
  block(img, 12, 68, 100, 4, Wd, 4); cheese(img, 16, 56, 30, 12, { R: BR, b: 3, cut: 9, holes: [[8, 5]] }); crock(img, 62, 54, 14, 8, { R: Ea, b: 3, lip: 0 }); for (let k = 0; k < 3; k++) for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) { const u = (i - 5.5) / 6.5, v = (j - 7) / 8; if (u * u + v * v > 1) continue; img.px(78 + k * 11 + i - 1, 60 + j, idx(BR, 4 + (u > 0.2 && v < -0.2 ? 1 : 0) - (v > 0.5 ? 1 : 0))); }
  // bars: 2 px of black iron, lit on the right, with a flat cross-strap
  for (let x = 10; x < 114; x += 7) { for (let y = 8; y < 90; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[4]); } }
  for (const y of [40, 80]) { for (let x = 8; x < 116; x++) { img.px(x, y, I[3 + (x % 7 < 2 ? 1 : 0)]); img.px(x, y + 1, I[1]); } }
  // posts and frames
  for (const x of [4, 114]) postV(img, x, 8, 6, 84, Wd, 3); block(img, 2, 4, 120, 6, Wd, 4); img.hline(2, 121, 4, Wd[5]); block(img, 2, 86, 120, 5, Wd, 3);
  // the roof: a hip of oak boards with an iron crest and the bell
  for (let j = 0; j < 12; j++) { const inset = (12 - j) * 0.6 + 4; for (let x = Math.round(inset); x < Math.round(W0 - inset); x++) img.px(x, 4 - j + 0, idx(Wd, 3 + ((x >> 2) % 2) + (x > 100 ? 1 : 0))); }
  for (let x = 20; x < 104; x++) img.px(x, -1 + 0, Wd[5]);
  bellS(img, 62, 0, BR, 4);
  // the door in front: a swing door of bars, a hasp and a great padlock
  for (let y = 14; y < 84; y += 1) { img.px(66, y, Wd[1]); } block(img, 56, 8, 22, 3, I, 3); block(img, 58, 44, 18, 4, I, 3, { hi: 1 });
  block(img, 62, 46, 11, 13, I, 4, { hi: 1 }); img.hline(63, 71, 48, I[5]); for (let j = 0; j < 5; j++) { img.px(64, 40 + j, I[5]); img.px(70, 40 + j, I[4]); } img.hline(64, 70, 39, I[5]); img.px(67, 52, DP[0]); img.px(67, 53, DP[0]);
  rivets(img, [[10, 12], [105, 12], [10, 80], [105, 80]]);
  for (let y = 48; y < 54; y++) img.px(86, y, Ea[3]); block(img, 82, 54, 9, 7, Wd, 5); for (const x of [84, 86, 88]) { img.px(x, 56, Wd[1]); img.px(x, 57, Wd[1]); img.px(x, 58, Wd[1]); } img.hline(83, 89, 59, Wd[2]);
  return done(img);
}
function ballKnob(img, x, y) { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const u = (i - 1.5) / 2, v = (j - 1.5) / 2; if (u * u + v * v > 1) continue; img.px(x - 1 + i, y + j, BR[3 + (u > 0.2 && v < 0.2 ? 2 : 0) - (v > 0.3 ? 1 : 0)]); } }

// ---------------------------------------------------------------------------------------------------------------- the vat with a paddle and a stair
function vatStair() {
  const W0 = 184, H0 = 152, img = new Img(W0, H0), F = 151;
  // the vat: a broad staved tub, flaring a little up, iron hoops, a rim, a tap low at the foot, must frothing over the lip
  staved(img, 124, 66, 148, 46, 41, { N: 11, seed: 14, b: 3, hoops: [0.0, 0.14, 0.34, 0.58, 0.8, 0.96], hh: 3 });
  block(img, 76, 62, 96, 6, Wd, 5); img.hline(76, 171, 62, Wd[5]); for (let x = 78; x < 170; x += 8) img.px(x, 65, Wd[3]);
  for (let x = 82; x < 168; x++) { const k = hash(x >> 1, 6), h = k > 0.7 ? 5 : k > 0.4 ? 3 : 2; for (let y = 62 - h; y < 62; y++) img.px(x, y, idx(CP, 2 + (y < 62 - h + 1 ? 1 : 0) + (x > 130 ? 0 : -1))); }
  for (let x = 90; x < 160; x += 11) { img.px(x, 59, CP[4]); img.px(x + 1, 58, CP[5]); }
  for (let y = 70; y < 146; y++) if (hash(y, 2) > 0.86) { const x = 90 + Math.floor(hash(y, 5) * 70); if (img.a(x, y)) img.px(x, y, CP[1]); }
  block(img, 82, 124, 12, 10, Wd, 5); block(img, 78, 128, 14, 4, BR, 4); block(img, 78, 128, 4, 12, BR, 4); img.px(79, 140, CP[3]); img.px(79, 144, CP[2]);
  staved(img, 80, 140, 152, 7, 6, { hoops: [0.3], seed: 5, N: 4 }); img.hline(73, 87, 140, CP[3]);
  bellG(img, 144, 98, Wd, 1);
  // the stair: five oak steps from the floor up to a landing at the vat's rim, on a boarded stringer, with a handrail on posts
  const steps = 5, rise = 16, run = 13, sx0 = 6;
  for (let k = 0; k < steps; k++) { const x = sx0 + k * run, top = F - (k + 1) * rise, w = steps * run - k * run + 6;
    block(img, x, top, w - 0, 4, Wd, 4, { hi: 2 }); for (let j = top + 4; j <= F; j++) for (let i = x; i < x + run; i++) { const t = 3 + ((i - x) < 1 ? -1 : 0) + ((j - top) % 8 === 4 ? -1 : 0) + (hash(k, i >> 2, 3) > 0.7 ? 1 : 0); img.px(i, j, idx(Wd, t - (k > 0 ? 0 : 0))); } for (let i = x; i < x + run; i++) img.px(i, top + 4, Wd[1]); }
  block(img, sx0 + steps * run, F - steps * rise, 22, 4, Wd, 4, { hi: 2 });
  for (let j = F - steps * rise + 4; j <= F; j++) for (let i = sx0 + steps * run; i < sx0 + steps * run + 22; i++) img.px(i, j, idx(Wd, 2 + ((i - sx0) % 11 === 0 ? -1 : 0) + (hash(i >> 2, j >> 3, 7) > 0.7 ? 1 : 0)));
  block(img, 2, F - 4, sx0 + steps * run + 22, 4, Wd, 2);
  // handrail: posts at tread corners and a rail sloping with the stair, level on the landing
  for (const k of [0, 2, 4]) { const x = sx0 + k * run + 4, y = F - (k + 1) * rise; postV(img, x, y - 30, 3, 30, Wd, 3); }
  postV(img, sx0 + steps * run + 18, F - steps * rise - 30, 3, 30, Wd, 3);
  rod(img, sx0 + 5, F - rise - 30, sx0 + 4 * run + 5, F - 5 * rise - 30, Wd, 5, 3); rod(img, sx0 + 4 * run + 5, F - 5 * rise - 30, sx0 + steps * run + 19, F - 5 * rise - 30, Wd, 5, 3);
  // the paddle leaning on the vat: a long shaft, a T-handle, a wide blade at the foot stained dark with lees
  rod(img, 180, 150, 142, 14, Wd, 4, 3); block(img, 134, 8, 18, 4, Wd, 5); rod(img, 143, 12, 143, 16, Wd, 4, 3);
  for (let j = 0; j < 22; j++) for (let i = 0; i < 14; i++) { const x = 168 + i + Math.round((22 - j) * 0.3); if (x >= W0) continue; img.px(x, 130 + j, j > 18 ? CP[1] : idx(CP, 2 + (i > 9 ? 1 : 0) + (hash(i, j, 4) > 0.8 ? -1 : 0))); }
  for (let x = 6; x < 76; x++) if (hash(x >> 1, 9) > 0.7) img.px(x, 150, CP[1]);
  return done(img);
}

export const ITEMS = [
  L('smoke_rack', 'Smoking rack of hams, bacon and sausages over a smoke pan', 'floor', smokeRack),
  L('bottling_table', 'Bottling table with a tapped cask, funnel, corks and wax', 'floor', bottlingTable),
  L('larder_cage', 'Oak and iron larder cage with a padlocked door', 'floor', larderCage),
  L('vat_stair', 'Fermenting vat with a stair and a paddle', 'floor', vatStair),
];
