// Armoury scenery, floor props I: the yard and the smithy.
import { Img, Shape, render, stamp, sphere, chainV, cord, planks, bellG, idx, hash, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, WA, DP, BR, Rp, Hy, Pl, OL, done, box, cyl, cylH, ball, flat, mk, mail, pole, studs } from './_scenery_kit.mjs';

// a grindstone in a wooden frame, dipping in its water trough, a crank on its hub
function whetstoneWheel() {
  return mk(32, 32, (sh) => { sh.rect(3, 12, 3, 18, 1); sh.rect(26, 12, 3, 18, 1); sh.rect(3, 10, 26, 2, 1); sh.rect(1, 29, 7, 3, 1); sh.rect(24, 29, 7, 3, 1);
    sh.ell(16, 14, 9.5, 9.5, 2); sh.ring(16, 14, 5.5, 6.7, 5, -2.6, 1.2); sh.rect(5, 22, 22, 7, 4); sh.ell(16, 14, 2.3, 2.3, 3); sh.line(16, 14, 26, 6, 3, 1); sh.ell(27, 5, 2, 2, 1); },
  { 1: box(Wd, 3), 2: ball(St, 4), 3: box(I, 3), 4: box(Wd, 2), 5: flat(St, 2) },
  (img) => { for (let x = 6; x < 26; x++) img.px(x, 23, x > 17 ? E.glass[2] : WA[2]); for (let x = 5; x < 27; x += 5) img.px(x, 27, I[3]); for (const y of [24, 27]) for (let x = 5; x < 27; x++) if (x % 6 === 0) img.px(x, y, Wd[1]); });
}
// a cask of swords, hilts and pommels up
function swordBarrel() {
  const img = new Img(26, 40), sh = new Shape(26, 40);
  for (const [x, y0, a] of [[7, 3, -1], [11, 0, 0], [15, 4, 1], [19, 1, 1], [9, 6, 0]]) { for (let y = y0 + 6; y < 20; y++) { const bx = x + Math.round((y - y0) * a * 0.15); img.px(bx, y, S[4]); img.px(bx + 1, y, S[2]); }; sh.rect(x - 2, y0 + 3, 5, 2, 1); sh.rect(x, y0 + 5, 2, 4, 2); sh.ell(x + 0.5, y0 + 1.2, 1.7, 1.7, 3); }
  sh.turn(12.5, [[17, 8], [24, 11], [31, 12], [38, 10], [40, 9]], 4);
  render(img, sh, { 1: box(G, 3), 2: box(Lt, 2), 3: ball(G, 3), 4: cyl(Wd, 2, { tone: (x) => (x % 5 === 3 ? -1 : 0) }) });
  for (const y of [20, 24, 34, 37]) for (let x = 0; x < 26; x++) if (sh.get(x, y) === 4) img.px(x, y, I[x > 15 ? 3 : 2]); for (let x = 2; x < 24; x++) if (sh.get(x, 17) === 4) img.px(x, 17, Wd[1]);
  return done(img);
}
// halberds in a floor stand, three heads at three heights
function halberdStand() {
  const img = new Img(28, 62), sh = new Shape(28, 62); sh.rect(2, 52, 24, 4, 1); sh.rect(4, 56, 3, 5, 1); sh.rect(21, 56, 3, 5, 1); sh.rect(2, 41, 24, 2, 1); sh.rect(2, 41, 2, 12, 1); sh.rect(24, 41, 2, 12, 1);
  for (const [x, top] of [[8, 6], [14, 0], [20, 10]]) { sh.rect(x, top + 8, 2, 48 - top, 2); sh.poly([[x + 1, top], [x + 2, top + 4], [x, top + 4]], 3); sh.poly([[x + 2, top + 5], [x + 7, top + 6], [x + 7, top + 13], [x + 2, top + 12]], 3); sh.poly([[x, top + 6], [x - 3, top + 8], [x, top + 10]], 3); }
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Wd, 4), 3: box(Hm, 3) }); for (const [x, top] of [[8, 6], [14, 0], [20, 10]]) { for (let y = top + 6; y < top + 13; y++) img.px(x + 5, y, S[1]); img.px(x + 1, top + 8, Lt[3]); img.px(x + 1, top + 9, Lt[2]); }
  for (let x = 3; x < 25; x += 7) img.px(x, 53, I[3]); return done(img);
}
// a pell: the drill-yard post, hacked and notched, a wooden practice sword leant on it
function pell() {
  const img = new Img(26, 52), sh = new Shape(26, 52); sh.turn(11, [[0, 4], [3, 5], [46, 5], [48, 7], [51, 8]], 1); sh.poly([[19, 45], [21, 45], [24, 24], [22, 24]], 2); sh.rect(18, 45, 4, 2, 2); sh.rect(17, 41, 7, 2, 3);
  render(img, sh, { 1: cyl(Wd, 3, { tone: (x, y) => ((y + (x > 11 ? 3 : 0)) % 9 === 4 ? -1 : 0) }), 2: cyl(Wd, 5), 3: box(Lt, 2) });
  for (const [y, x, w] of [[10, 7, 4], [14, 9, 5], [19, 6, 3], [24, 8, 5], [29, 7, 4]]) for (let i = 0; i < w; i++) img.px(x + i, y, Wd[1]), img.px(x + i + 1, y + 1, Wd[5]);
  for (let y = 33; y < 38; y++) for (let x = 6; x < 17; x++) if (sh.get(x, y) === 1) img.px(x, y, Rp[2 + (x > 12 ? 1 : 0)]); return done(img);
}
// a sparring dummy: a straw-stuffed sack on a post, a crossbar for arms, a tin pot helm
function sparDummy() {
  const img = new Img(32, 56), sh = new Shape(32, 56); sh.rect(14, 12, 4, 40, 1); sh.rect(5, 17, 22, 3, 1); sh.rect(8, 51, 16, 4, 1); sh.ell(16, 12, 6, 6, 2); sh.poly([[9, 21], [23, 21], [24, 40], [8, 40]], 3); sh.ell(5, 18, 3, 3, 3); sh.ell(27, 18, 3, 3, 3); sh.rect(7, 38, 18, 3, 4);
  sh.poly([[10, 11], [22, 11], [22, 8], [16, 3], [10, 8]], 5);
  render(img, sh, { 1: box(Wd, 3), 2: ball(Rg, 3), 3: cylH(Rg, 2, { tone: (x, y) => (y % 7 === 4 ? -1 : 0) }), 4: box(Lt, 2), 5: ball(Hm, 3) });
  for (let y = 22; y < 38; y += 5) for (let x = 11; x < 22; x++) if (sh.get(x, y) === 3 && (x + y) % 4 < 2) img.px(x, y, Rg[1]);
  for (const x of [3, 28]) for (let i = 0; i < 3; i++) img.px(x + i - 1, 22 + i, G[2]); for (let x = 11; x < 21; x++) if (x !== 16) img.px(x, 12, DP[0]);
  for (let y = 41; y < 44; y++) for (let x = 11; x < 21; x += 3) img.px(x, y, G[2]);
  return done(img);
}
// a farrier's stand: an iron tripod holding a horse's hoof-rest, shoes hung on a bar, a rasp laid by
function farrierStand() {
  const img = new Img(28, 28), sh = new Shape(28, 28); sh.line(6, 27, 12, 8, 1, 2); sh.line(21, 27, 15, 8, 1, 2); sh.rect(8, 22, 12, 2, 1); sh.poly([[7, 4], [21, 4], [20, 9], [8, 9]], 2); sh.rect(2, 26, 24, 2, 1); sh.line(24, 17, 26, 21, 3, 1);
  render(img, sh, { 1: box(I, 3), 2: box(Lt, 3), 3: box(Wd, 3) });
  for (const x of [9, 13, 17]) { for (let a = 0; a < 6.3; a += 0.3) { const px = Math.round(x + Math.cos(a) * 2), py = Math.round(15 + Math.sin(a) * 2.6); if (a < 2 || a > 4.3) img.px(px, py, I[a > 5 || a < 1 ? 5 : 4]); } }
  for (let x = 8; x < 20; x++) img.px(x, 6, Lt[x > 14 ? 4 : 3]); for (let x = 9; x < 19; x += 3) img.px(x, 6, G[2]); return done(img);
}
// a horse-trough hollowed from one log, the water low and dark
function horseTrough() {
  const img = new Img(46, 20), sh = new Shape(46, 20); sh.rect(2, 4, 42, 12, 1); sh.rect(5, 16, 5, 4, 2); sh.rect(36, 16, 5, 4, 2); sh.rect(2, 3, 42, 2, 3);
  render(img, sh, { 1: cylH(Wd, 3, { tone: (x, y) => ((x % 11 === 6 && y > 6) ? -1 : 0) }), 2: box(Wd, 2), 3: box(Wd, 4) });
  for (let x = 4; x < 42; x++) { img.px(x, 5, WA[x > 30 ? 3 : 2]); img.px(x, 6, WA[1]); } for (let x = 8; x < 24; x += 9) img.px(x, 5, E.glass[2]); for (const x of [12, 33]) for (let y = 3; y < 16; y++) img.px(x, y, y > 4 ? I[x > 20 ? 3 : 2] : I[3]); for (const x of [12, 33]) for (const y of [8, 12]) img.px(x, y, I[5]);
  return done(img);
}
// a hay bale, a pitchfork stuck in it
function hayBale() {
  const img = new Img(40, 40), sh = new Shape(40, 40); sh.rect(2, 20, 30, 19, 1); sh.rect(2, 20, 30, 3, 2);
  render(img, sh, { 1: box(Z.gambeson, 2, { hi: 1 }), 2: box(Z.gambeson, 3) });
  for (let y = 23; y < 39; y++) for (let x = 3; x < 31; x++) { const h = hash(Math.floor((x + (y >> 2) * 3) / 4), y >> 1, 9); if (h < 0.3) img.px(x, y, Z.gambeson[1]); else if (h > 0.85) img.px(x, y, Z.gambeson[4]); }
  for (const x of [9, 22]) for (let y = 20; y < 39; y++) img.px(x, y, Rp[y % 3 ? 2 : 1]);
  for (let y = 2; y < 30; y++) img.px(26, y, Wd[y > 14 ? 4 : 3]), img.px(27, y, Wd[4]); for (const x of [20, 24, 28]) for (let y = 17; y < 24; y++) img.px(x, y, I[y < 19 ? 3 : 4]); for (let x = 21; x < 29; x++) img.px(x, 17, I[3]);
  for (let x = 4; x < 31; x += 7) img.px(x, 22, Hy[4]); return done(img);
}
export const ITEMS = [
  { k: 'whetstone_wheel', title: 'Whetstone wheel', at: 'floor', paint: whetstoneWheel },
  { k: 'sword_barrel', title: 'Barrel of swords', at: 'floor', paint: swordBarrel },
  { k: 'halberd_stand', title: 'Halberd stand', at: 'floor', paint: halberdStand },
  { k: 'pell_post', title: 'Pell post', at: 'floor', paint: pell },
  { k: 'spar_dummy', title: 'Sparring dummy', at: 'floor', paint: sparDummy },
  { k: 'farrier_stand', title: 'Farrier\'s hoof stand', at: 'floor', paint: farrierStand },
  { k: 'horse_trough', title: 'Horse trough', at: 'floor', paint: horseTrough },
  { k: 'hay_bale', title: 'Hay bale and fork', at: 'floor', paint: hayBale },
];
