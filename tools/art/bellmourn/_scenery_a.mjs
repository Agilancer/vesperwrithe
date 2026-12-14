// Bellmourn scenery A (floor 1..14): the market and yard goods: churn, pails, crates, sacks, logs, barrows, carts, casks.
//  milk_churn 20x32 | yoke_pails 58x24 | cabbage_crate 32x24 | apple_basket 26x24 | flour_sack 24x30 | grain_scoop 28x28 | cloth_bale 36x22
//  firewood_stack 44x26 | chopping_block 36x50 | turnip_barrow 54x32 | handcart 68x48 | tap_cradle 40x34 | cask_trio 52x50 | rung_ladder 18x58
import { Img, Shape, render, idx, hash, cylTone, E, PL, ST, DP, WD, BK, I, FL, GR, LF, EA, CP, WX, BZ, MB, GL, done, mk, bx, cy, cH, ba, slab, boards, band, strap, barrel, barrelSide, cartWheel, wicker, sack, ball, rod, pole, ln, fish } from './_scenery_kit.mjs';

function milkChurn() { const w = 20, h = 32, img = new Img(w, h), sh = new Shape(w, h), cx = 10;
  sh.turn(cx, [[0, 1.5], [2, 1.5], [3, 5], [5, 5], [6, 3.6], [9, 3.6], [11, 6.5], [14, 7.5], [29, 8], [32, 8]], 1);
  render(img, sh, { 1: cy(I, 3, { hi: 2 }) });
  for (const y of [11, 18, 28]) for (let x = 3; x < 17; x++) if (img.a(x, y)) { img.px(x, y, I[x > 11 ? 5 : x > 6 ? 4 : 2]); }
  for (let x = 2; x < 6; x++) img.px(x, 11, I[3]); // lid rim
  for (const s of [-1, 1]) { const x = cx + s * 8; for (let y = 12; y < 18; y++) img.px(x + s * (y < 13 || y > 16 ? 0 : 1), y, I[s > 0 ? 4 : 2]); img.px(x + s, 14, I[s > 0 ? 5 : 3]); }
  for (let y = 12; y < 28; y++) img.px(cx + 3, y, I[5]); // a long lit streak
  for (let x = 6; x < 13; x++) img.px(x, 22, DP[2]); for (let x = 6; x < 13; x++) img.px(x, 23, DP[3]); // painted band
  return done(img); }

function yokePails() { const w = 58, h = 24, img = new Img(w, h);
  const pail = (x) => { for (let j = 0; j < 15; j++) { const hw = 6.5 + j * 0.12, x0 = Math.round(x + 7 - hw), x1 = Math.round(x + 7 + hw); for (let X = x0; X < x1; X++) { const u = (X - x0 + 0.5) / (x1 - x0); let t = 3 + cylTone(u); if ((X - x0) % 4 === 0) t -= 1; if (j === 0) t += 1; img.px(X, 9 + j, idx(WD, t)); } }
    for (const hy of [11, 21]) for (let X = x; X < x + 15; X++) { const j = hy - 9; if (img.a(X, hy)) img.px(X, hy, I[X > x + 9 ? 4 : 3]); }
    for (let k = 0; k <= 12; k++) { const hx = x + 1 + k, hy = 8 - Math.round(Math.sin(k / 12 * Math.PI) * 5); img.px(hx, hy, I[k > 6 ? 4 : 3]); } };
  pail(0); pail(43);
  // the yoke lies on the ground between them, a bowed pole with a notch for the neck, and slack ropes to the handles
  for (let x = 12; x < 46; x++) { const sag = Math.round(Math.sin((x - 12) / 34 * Math.PI) * 2); img.px(x, 20 - sag, WD[5]); img.px(x, 21 - sag, WD[4]); img.px(x, 22 - sag, WD[2]); }
  for (let x = 24; x < 34; x++) { img.px(x, 19, WD[5]); } for (let x = 26; x < 32; x++) img.px(x, 18, WD[4]);
  for (let k = 0; k < 6; k++) { img.px(14 + k, 15 + Math.round(Math.sin(k / 5 * Math.PI) * 2) + k, E.wood[3]); img.px(43 - k, 15 + Math.round(Math.sin(k / 5 * Math.PI) * 2) + k, E.wood[3]); }
  // water in the pails: a dark level showing over the rim
  for (const x0 of [2, 45]) for (let x = x0; x < x0 + 10; x++) { img.px(x, 9, E.water[3]); }
  return done(img); }

function cabbageCrate() { const w = 32, h = 24, img = new Img(w, h);
  for (const [cx, cy0, r, b] of [[8, 9, 5, 3], [16, 8, 5.5, 4], [24, 9, 5, 3], [12, 5, 4.5, 4], [20, 4.5, 4.5, 3]]) { ball(img, cx, cy0, r, GR, b);
    for (let k = -r + 1; k < r; k += 2) { img.px(Math.round(cx + k * 0.5), Math.round(cy0 + k * 0.3), GR[b + 1]); }
    for (let x = Math.round(cx - r + 1); x < cx + r - 1; x++) img.px(x, Math.round(cy0 + 1), GR[Math.max(0, b - 2)]); }
  slab(img, 2, 12, 28, 11, WD, 3);
  for (const y of [15, 19]) for (let x = 2; x < 30; x++) img.px(x, y, WD[x === 29 ? 3 : 1]);
  for (const x of [3, 14, 27]) for (let y = 12; y < 23; y++) img.px(x, y, WD[y === 12 ? 5 : 4]);
  for (let x = 3; x < 29; x++) img.px(x, 12, WD[5]);
  return done(img); }

function appleBasket() { const w = 26, h = 24, img = new Img(w, h);
  for (const [cx, cy0, r, R, b] of [[8, 8, 3, GR, 4], [14, 7, 3, EA, 5], [19, 8, 3, GR, 5], [11, 5, 2.6, EA, 5], [17, 4.5, 2.6, GR, 4]]) ball(img, cx, cy0, r, R, b);
  for (let j = 0; j < 12; j++) { const hw = 11 - j * 0.35, x0 = Math.round(13 - hw), x1 = Math.round(13 + hw); for (let x = x0; x < x1; x++) { const course = j % 3, wv = (x + (Math.floor(j / 3) % 2) * 2) % 4; let t = 3 + (course === 0 ? 1 : course === 2 ? -1 : 0) + (wv < 2 ? 0 : -1); if (x === x1 - 1) t += 1; if (x === x0) t -= 1; img.px(x, 10 + j, idx(WD, t)); } }
  for (let x = 2; x < 24; x++) { img.px(x, 9, WD[5]); img.px(x, 10, WD[4]); }
  // a bent-willow handle arching over
  for (let k = 0; k <= 16; k++) { const x = 5 + k, y = 5 - Math.round(Math.sin(k / 16 * Math.PI) * 5); if (img.a(x, y + 1) === 0 || y < 4) img.px(x, y, WD[k > 8 ? 5 : 3]); }
  return done(img); }

function flourSack() { const w = 24, h = 30, img = new Img(w, h);
  sack(img, 12, 1, 22, 28, MB, 4, { fold: true });
  // the tie and the puckered mouth
  for (let x = 8; x < 16; x++) { img.px(x, 6, WD[2]); img.px(x, 7, WD[3]); }
  for (let y = 9; y < 24; y += 5) for (let x = 5; x < 18; x++) if (img.a(x, y) && (x + y) % 7 < 4) img.px(x, y, MB[x > 12 ? 5 : 3]);
  // a stencilled mark: a bell
  for (const [x, y] of [[11, 14], [12, 14], [10, 15], [11, 15], [12, 15], [13, 15], [10, 16], [11, 16], [12, 16], [13, 16], [9, 17], [10, 17], [11, 17], [12, 17], [13, 17], [14, 17]]) img.px(x, y, DP[3]);
  // spilt flour at the foot
  for (let x = 3; x < 22; x++) if (img.a(x, 27)) img.px(x, 27, MB[6]); for (let x = 1; x < 24; x++) { img.px(x, 29, MB[x > 15 ? 7 : 6]); if (x > 4 && x < 21) img.px(x, 28, MB[6]); }
  return done(img); }

function grainScoop() { const w = 28, h = 28, img = new Img(w, h);
  // sack with the mouth rolled down over a heap of grain
  sack(img, 11, 8, 20, 20, EA, 5, { top: false });
  for (let x = 3; x < 20; x++) { img.px(x, 9, EA[6 - 0] ?? EA[5]); }
  for (let j = 0; j < 6; j++) { const hw = 7 - j * 0.5; for (let x = Math.round(11 - hw); x < Math.round(11 + hw); x++) img.px(x, 8 + j - 4, BZ[j < 2 ? 5 : 4]); }
  for (let x = 4; x < 19; x++) { img.px(x, 10, WD[5]); img.px(x, 11, WD[4]); img.px(x, 12, WD[2]); }
  for (let x = 6; x < 17; x += 3) img.px(x, 4, BZ[6]);
  // a scoop leaning on the sack: bowl and handle
  for (let k = 0; k < 14; k++) img.px(24 - Math.round(k * 0.22), 26 - k, WD[k % 5 < 3 ? 4 : 5]);
  for (let j = 0; j < 4; j++) for (let x = 20; x < 24 + 0; x++) img.px(x + (3 - j) * 0 , 25 - j + 1, WD[j === 0 ? 5 : 3]);
  for (let x = 20; x < 26; x++) { img.px(x, 27, WD[2]); }
  return done(img); }

function clothBale() { const w = 36, h = 22, img = new Img(w, h);
  slab(img, 1, 2, 34, 19, WD, 4, { hi: 1 });
  for (let j = 3; j < 20; j++) for (let x = 2; x < 34; x++) if ((x + j * 2) % 9 === 0) img.px(x, j, WD[3]);
  for (const x of [6, 17, 27]) { for (let y = 2; y < 21; y++) { img.px(x, y, WD[1]); img.px(x + 1, y, WD[2]); } }
  // the end: folded cloth in blue
  for (let j = 0; j < 17; j++) for (let x = 28; x < 35; x++) { const k = Math.floor((j + 1) / 3); img.px(x, 3 + j, GL[(k % 2 ? 3 : 2) + (j % 3 === 0 ? 1 : 0) - (x === 28 ? 1 : 0)]); }
  // a paper tally label tied on with string
  for (let j = 0; j < 7; j++) for (let x = 9; x < 15; x++) img.px(x, 6 + j, j === 0 ? MB[6] : MB[5 - (x === 9 ? 1 : 0)]);
  for (const y of [8, 10]) for (let x = 10; x < 14; x++) img.px(x, y, DP[3]);
  for (let x = 1; x < 35; x++) img.px(x, 1 + (x < 3 || x > 32 ? 1 : 0), WD[5]);
  return done(img); }

function firewoodStack() { const w = 44, h = 26, img = new Img(w, h);
  const log = (cx, cy0, r, seed) => { for (let y = Math.floor(cy0 - r); y <= cy0 + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy0); if (d > r) continue; const l = ((x + 0.5 - cx) - (y + 0.5 - cy0)) / (d * 1.41 + 0.01);
      let c; if (d > r - 1.3) c = BK[l > 0.2 ? 4 : 2]; else if (d > r - 2.4) c = WD[l > 0 ? 3 : 2]; else if (d > r * 0.55) c = WD[l > 0.2 ? 5 : 4]; else if (d > r * 0.28) c = WD[3]; else c = WD[2]; img.px(x, y, c); }
    const a = hash(seed, 3) * 6; for (let k = 1; k < r - 1; k++) img.px(Math.round(cx + Math.cos(a) * k), Math.round(cy0 + Math.sin(a) * k), WD[1]); };
  const rows = [[5, 4.5, 21.5], [4, 4.3, 12.5], [3, 4.4, 5.2]]; let n = 0;
  for (let i = 0; i < 5; i++) log(5 + i * 8.6, 21, 4.4, n++);
  for (let i = 0; i < 4; i++) log(9.3 + i * 8.6, 14, 4.4, n++);
  for (let i = 0; i < 3; i++) log(13.6 + i * 8.6, 7, 4.4, n++);
  return done(img); }

function choppingBlock() { const w = 36, h = 50, img = new Img(w, h);
  // a stump with flared roots, bark sides, a pale chopped top
  for (let j = 0; j < 20; j++) { const hw = 9 + (j > 14 ? (j - 14) * 0.9 : 0), x0 = Math.round(12 - hw), x1 = Math.round(12 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = 3 + cylTone(u); if ((x + (j >> 2)) % 5 === 0) t -= 1; img.px(x, 30 + j, idx(BK, t)); } }
  for (let x = 3; x < 22; x++) { img.px(x, 30, WD[5]); img.px(x, 31, WD[4]); img.px(x, 32, WD[3]); }
  for (let x = 5; x < 20; x += 4) img.px(x, 31, WD[2]); // axe scars
  for (let y = 32; y < 49; y++) { if (hash(y >> 1, 2, 7) > 0.35) img.px(12 + ((y * 3) % 7) - 3, y, BK[1]); }
  // the axe: haft up and to the right, head bitten into the top
  for (let k = 0; k < 28; k++) { const x = 16 + Math.round(k * 0.38), y = 30 - k; img.px(x, y, WD[3]); img.px(x + 1, y, WD[5]); img.px(x + 2, y, k < 3 ? WD[2] : WD[4]); }
  for (let j = 0; j < 8; j++) for (let x = 7; x < 17; x++) { const edge = x - 7 < (j < 4 ? 2 + j * 0 : 6 - j); if (x < 16 - (j > 4 ? j - 4 : 0) && !(j === 0 && x > 14)) img.px(x, 28 + j - 2, I[j < 2 ? 5 : x < 9 ? 5 : 3]); }
  for (let x = 17; x < 20; x++) for (let j = 0; j < 4; j++) img.px(x, 25 + j, I[j === 0 ? 5 : 3]);
  return done(img); }

function turnipBarrow() { const w = 54, h = 32, img = new Img(w, h);
  // load of turnips heaped in the tray
  for (const [cx, cy0, r] of [[19, 11, 4.2], [26, 9, 4.5], [33, 11, 4.2], [22, 5.5, 3.8], [30, 5.2, 4]]) { ball(img, cx, cy0, r, MB, 5); for (let x = Math.round(cx - r + 1); x < cx + r - 1; x++) img.px(x, Math.round(cy0 - r + 1), E.glassV[x > cx ? 4 : 3]); img.px(Math.round(cx), Math.round(cy0 - r - 1), GR[4]); }
  // the tray: a wedge of boards
  for (let j = 0; j < 10; j++) { const x0 = 14 + Math.round(j * 0.35), x1 = 44 - Math.round(j * 0.8); for (let x = x0; x < x1; x++) { let t = 3 + (j === 0 ? 2 : j === 9 ? -1 : (j % 4 === 3 ? -1 : 0)); if (x === x1 - 1) t += 1; if (x === x0) t -= 1; img.px(x, 14 + j, idx(WD, t)); } }
  // handles run back from under the tray, legs at the back, the wheel at the front
  for (let x = 38; x < 52; x++) { const y = 18 + Math.round((x - 38) * 0.15); img.px(x, y, WD[5]); img.px(x, y + 1, WD[3]); img.px(x, y + 2, WD[2]); }
  for (let x = 50; x < 54; x++) img.px(x, 20, WD[4]);
  for (let y = 22; y < 32; y++) { img.px(41, y, WD[4]); img.px(42, y, WD[2]); img.px(47, y, WD[4]); img.px(48, y, WD[2]); }
  for (let x = 40; x < 44; x++) img.px(x, 31, WD[3]); for (let x = 46; x < 50; x++) img.px(x, 31, WD[3]);
  cartWheel(img, 11, 23, 8, { spokes: 6, rim: 2 });
  for (let x = 11; x < 19; x++) img.px(x, 23, I[3]);
  return done(img); }

function handcart() { const w = 68, h = 48, img = new Img(w, h);
  // two sacks in the bed
  sack(img, 30, 4, 18, 18, EA, 5, { fold: true }); sack(img, 46, 7, 18, 15, PL, 4, { fold: true });
  // the bed: a boxed tray of planks, 40 long, bottom 22 and top 30 over the floor
  boards(img, 14, 22, 44, 11, { b: 3, bs: 5, seed: 4 });
  for (let x = 14; x < 58; x++) { img.px(x, 22, WD[5]); img.px(x, 23, WD[4]); img.px(x, 32, WD[1]); }
  for (let y = 22; y < 33; y++) { img.px(14, y, WD[2]); img.px(57, y, WD[4]); }
  for (const x of [22, 36, 50]) for (let y = 24; y < 32; y++) img.px(x, y, I[3]);
  // axle and wheel in the middle, a tyre of iron
  cartWheel(img, 36, 34, 14, { spokes: 10, rim: 3, rot: 0.2 });
  // shafts forward-left down to the ground, a prop leg at the back
  rod(img, 15, 29, 1, 45, WD, 3, 3); rod(img, 15, 24, 1, 40, WD, 4, 2);
  for (let y = 33; y < 47; y++) { img.px(60, y, WD[4]); img.px(61, y, WD[2]); } for (let x = 58; x < 64; x++) img.px(x, 33, WD[3]); for (let x = 59; x < 63; x++) img.px(x, 47, WD[2]);
  return done(img); }

function tapCradle() { const w = 40, h = 34, img = new Img(w, h);
  barrelSide(img, 3, 3, 32, 22, { hoops: [3, 26, 9, 21] });
  // a stand of two cross-legged cradles
  for (const x of [8, 26]) { for (let k = 0; k < 12; k++) { img.px(x + Math.round(k * 0.55), 22 + k, WD[4]); img.px(x + 1 + Math.round(k * 0.55), 22 + k, WD[3]); img.px(x + 8 - Math.round(k * 0.55), 22 + k, WD[5]); img.px(x + 7 - Math.round(k * 0.55), 22 + k, WD[3]); } }
  for (let x = 5; x < 37; x += 1) img.px(x, 33, WD[2]);
  // the brass tap at the foot of the head: a short spigot and a lever
  for (let x = 35; x < 39; x++) { img.px(x, 18, BZ[5]); img.px(x, 19, BZ[3]); } for (let y = 19; y < 24; y++) { img.px(38, y, BZ[4]); img.px(37, y, BZ[2]); } img.px(36, 16, BZ[6]); img.px(37, 16, BZ[5]); img.px(37, 17, BZ[4]);
  // a mug and a bung
  img.px(18, 8, WD[1]); img.px(19, 8, WD[1]); img.px(18, 9, WD[1]); img.px(19, 9, WD[2]);
  return done(img); }

function caskTrio() { const w = 52, h = 50, img = new Img(w, h);
  const head = (cx, cy0, r) => { for (let y = Math.floor(cy0 - r); y <= cy0 + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy0, d = Math.hypot(dx, dy); if (d > r) continue; const l = (dx - dy) / (d * 1.41 + 0.01);
      let c; if (d > r - 1) c = I[l > 0.1 ? 4 : 2]; else if (d > r - 3) c = WD[l > 0.3 ? 4 : l > -0.3 ? 3 : 2]; else if (d > r - 4) c = I[l > 0.1 ? 4 : 2]; else { const k = Math.floor((dx + r) / 5); c = WD[(k % 2 ? 4 : 5) - (Math.abs(((dx + r) % 5)) < 1 ? 2 : 0)]; } img.px(x, y, c); }
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.2; for (let t = r - 3; t < r - 1; t++) img.px(Math.round(cx + Math.cos(a) * t), Math.round(cy0 + Math.sin(a) * t), WD[1]); }
    // the bung hole above centre and a chalked mark
    img.px(Math.round(cx + 2), Math.round(cy0 - 3), DP[1]); img.px(Math.round(cx + 3), Math.round(cy0 - 3), DP[1]); };
  // wedges under the bottom pair
  for (const x of [1, 26, 49]) { img.px(x, 49, WD[2]); img.px(x + 1, 49, WD[2]); img.px(x, 48, WD[3]); }
  head(13, 36, 12); head(37, 36, 12); head(25, 16, 12);
  for (let x = 22; x < 28; x++) img.px(x, 49, DP[1]);
  return done(img); }

function rungLadder() { const w = 18, h = 58, img = new Img(w, h);
  for (let y = 0; y < h; y++) { const l = 3 + Math.round(y * 0.05), r = 13 + Math.round(y * 0.06); for (const [x, hi] of [[l, 0], [r, 1]]) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[hi ? 5 : 4]); img.px(x + 2, y, WD[hi ? 4 : 2]); } }
  for (let k = 0; k < 6; k++) { const y = 6 + k * 9, l = 5 + Math.round(y * 0.05), r = 13 + Math.round(y * 0.06); for (let x = l; x <= r + 1; x++) { img.px(x, y, WD[5]); img.px(x, y + 1, WD[3]); } img.px(l, y + 1, WD[2]); }
  for (let x = 3; x < 6; x++) img.px(x, 57, WD[1]); for (let x = 16; x < 19; x++) img.px(x, 57, WD[1]);
  img.px(4, 20, WD[1]); img.px(4, 21, WD[1]); img.px(15, 36, WD[1]); img.px(15, 37, WD[1]);
  return done(img); }

export const ITEMS = [
  { k: 'milk_churn', title: 'Tin milk churn with a cap lid and two shoulder handles, a painted band', at: 'floor', paint: milkChurn },
  { k: 'yoke_pails', title: 'Milkmaid\'s yoke lying on the ground between two stave pails', at: 'floor', paint: yokePails },
  { k: 'cabbage_crate', title: 'Slatted crate heaped with green cabbages', at: 'floor', paint: cabbageCrate },
  { k: 'apple_basket', title: 'Willow basket of green and russet apples with a bent handle', at: 'floor', paint: appleBasket },
  { k: 'flour_sack', title: 'Linen flour sack with a stencilled bell, spilt flour at the foot', at: 'floor', paint: flourSack },
  { k: 'grain_scoop', title: 'Open grain sack, mouth rolled down, with a wooden scoop leaning on it', at: 'floor', paint: grainScoop },
  { k: 'cloth_bale', title: 'Hessian-wrapped cloth bale, corded, one end open on folded blue wool', at: 'floor', paint: clothBale },
  { k: 'firewood_stack', title: 'Low stack of split-log ends in three tiers with bark and rings', at: 'floor', paint: firewoodStack },
  { k: 'chopping_block', title: 'Stump chopping block with an axe bitten into its top', at: 'floor', paint: choppingBlock },
  { k: 'turnip_barrow', title: 'One-wheeled barrow heaped with purple-top turnips', at: 'floor', paint: turnipBarrow },
  { k: 'handcart', title: 'Two-sack hand cart on a single spoked wheel with shafts to the ground', at: 'floor', paint: handcart },
  { k: 'tap_cradle', title: 'Ale cask on a cradle with a brass tap', at: 'floor', paint: tapCradle },
  { k: 'cask_trio', title: 'Three casks stacked end-on in a pyramid, wedged', at: 'floor', paint: caskTrio },
  { k: 'rung_ladder', title: 'Six-rung wooden ladder, slightly tapered, for the wall', at: 'floor', paint: rungLadder },
];
