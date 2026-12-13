// Armoury scenery, floor props I: the yard and the smithy.
import { Img, Shape, render, stamp, sphere, chainV, cord, planks, bellG, idx, hash, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, WA, DP, BR, Rp, Hy, Pl, OL, done, box, cyl, cylH, ball, flat, mk, mail, pole, studs, CAP, WANT } from './_scenery_kit.mjs';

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
// halberds in a floor stand: a halberd, a bill and a partisan, their heads at three heights (drawn to the 72 px cap)
function halberdStand() {
  const H = Math.min(WANT.halberd, CAP), img = new Img(40, H), sh = new Shape(40, H), yb = H - 8;
  sh.rect(3, yb, 34, 3, 1); sh.rect(5, yb + 3, 3, 5, 1); sh.rect(32, yb + 3, 3, 5, 1);                         // a tray on two feet
  sh.rect(3, yb - 22, 2, 22, 1); sh.rect(35, yb - 22, 2, 22, 1); sh.rect(3, yb - 24, 34, 3, 1);                  // two posts and a top rail the shafts pass through
  const shaft = (x, top) => sh.rect(x, top, 2, yb - top, 2);
  const x1 = 10, x2 = 20, x3 = 30, t1 = 10, t2 = 0, t3 = 6;
  shaft(x1, t1 + 12); shaft(x2, t2 + 14); shaft(x3, t3 + 12);
  // the halberd (middle): a spike, an axe blade to the east, a fluke to the west
  sh.poly([[x2 + 0.5, t2], [x2 + 2, t2 + 7], [x2 - 0.5, t2 + 7]], 3); sh.poly([[x2 + 2, t2 + 5], [x2 + 6, t2 + 4], [x2 + 6, t2 + 14], [x2 + 2, t2 + 12]], 3); sh.poly([[x2, t2 + 8], [x2 - 4, t2 + 9], [x2, t2 + 11]], 3);
  // the bill (west): a long hooked blade
  sh.poly([[x1 + 0.5, t1], [x1 + 2, t1 + 5], [x1 + 6, t1 + 8], [x1 + 6, t1 + 11], [x1 + 2, t1 + 12], [x1, t1 + 12]], 3); sh.poly([[x1, t1 + 4], [x1 - 3, t1 + 7], [x1, t1 + 8]], 3);
  // the partisan (east): a broad spearhead with two lugs
  sh.poly([[x3 + 0.5, t3], [x3 + 4, t3 + 7], [x3 + 2, t3 + 11], [x3, t3 + 11], [x3 - 2, t3 + 7]], 3); sh.poly([[x3 - 3, t3 + 10], [x3 + 5, t3 + 10], [x3 + 5, t3 + 12], [x3 - 3, t3 + 12]], 3);
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Wd, 4), 3: box(Hm, 3) });
  for (const [x, t] of [[x1, t1], [x2, t2], [x3, t3]]) { for (let y = t + 12; y < t + 17; y++) { img.px(x, y, Lt[3]); img.px(x + 1, y, Lt[2]); } img.px(x, t + 12, I[4]); img.px(x + 1, t + 12, I[3]); }   // a leather-wrapped collar under each head
  for (let x = 5; x < 36; x += 6) img.px(x, yb + 1, I[3]); for (let y = yb - 20; y < yb - 2; y += 6) { img.px(3, y, I[3]); img.px(35, y, I[3]); }
  return done(img);
}
// a pell: the drill-yard post, hacked and notched, a wooden practice sword leant on it
function pell() {
  const H = Math.min(WANT.pell, CAP), img = new Img(28, H), sh = new Shape(28, H), yb = H - 1;
  sh.turn(11, [[0, 4], [3, 5], [yb - 8, 5], [yb - 5, 6.5], [yb, 8]], 1);
  sh.poly([[20, yb - 12], [22, yb - 12], [26, yb - 40], [24, yb - 40]], 2); sh.rect(18, yb - 12, 7, 2, 3); sh.rect(20, yb - 10, 3, 9, 3);
  render(img, sh, { 1: cyl(Wd, 3, { tone: (x, y) => ((y + (x > 11 ? 3 : 0)) % 9 === 4 ? -1 : 0) }), 2: cyl(Wd, 5), 3: box(Lt, 2) });
  for (const [y, x, w] of [[10, 7, 4], [15, 9, 5], [21, 6, 3], [27, 8, 5], [33, 7, 4], [44, 8, 4], [50, 6, 5]]) for (let i = 0; i < w; i++) img.px(x + i, y, Wd[1]), img.px(x + i + 1, y + 1, Wd[5]);
  for (let y = 36; y < 42; y++) for (let x = 6; x < 17; x++) if (sh.get(x, y) === 1) img.px(x, y, Rp[2 + (x > 12 ? 1 : 0)]);                 // a rope band where the blows land
  for (let y = 2; y < 6; y++) for (let x = 7; x < 16; x++) if (sh.get(x, y) === 1) img.px(x, y, y === 2 ? I[4] : I[3]);                              // an iron cap
  return done(img);
}
// a sparring dummy, as tall as a man: a straw-stuffed sack on a post, a crossbar for arms, a tin pot helm
function sparDummy() {
  const img = new Img(34, 64), sh = new Shape(34, 64);
  sh.rect(15, 12, 4, 46, 1); sh.rect(2, 17, 30, 3, 1); sh.rect(6, 58, 22, 4, 1); sh.rect(4, 61, 4, 3, 1); sh.rect(26, 61, 4, 3, 1);   // post, arms, foot
  sh.ell(17, 11, 6, 6, 2); sh.poly([[10, 21], [24, 21], [25, 42], [9, 42]], 3); sh.ell(3, 18, 3, 3, 3); sh.ell(31, 18, 3, 3, 3); sh.rect(8, 40, 18, 3, 4);
  sh.poly([[11, 10], [23, 10], [23, 7], [17, 0], [11, 7]], 5);
  render(img, sh, { 1: box(Wd, 3), 2: ball(Rg, 3), 3: cylH(Hy, 3, { tone: (x, y) => (y % 7 === 4 ? -1 : 0) }), 4: box(Lt, 2), 5: ball(Hm, 3) });
  for (let y = 23; y < 40; y += 5) for (let x = 12; x < 23; x++) if (sh.get(x, y) === 3 && (x + y) % 4 < 2) img.px(x, y, Hy[1]);                  // the quilting lines
  for (let x = 12; x < 22; x++) img.px(x, 11, DP[0]);                                                                                           // the helm's eye-slit
  for (let k = 0; k < 4; k++) { const x = 10 + k * 4; for (let i = 0; i < 3; i++) img.px(x + i, 43 + (k % 2), Bz4(i)); }                          // straw bursting from under the belt
  for (const x of [1, 30]) for (let i = 0; i < 3; i++) img.px(x + i, 22 + (i & 1), Bz4(i));                                                       // and from the cuffs
  return done(img);
}
const Bz4 = (i) => BR[3 + (i % 2) * 2];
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
// a hay bale, a pitchfork stuck in it: warm straw in short strokes, two turns of baling twine
function hayBale() {
  const img = new Img(40, 40), x0 = 2, y0 = 20, w = 30, h = 19;
  const ramp = [BR[2], BR[3], BR[4], BR[5], BR[6]];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {                                         // the face: strokes laid along it, three tones to a band
    const px = x0 + x, py = y0 + y, top = y < 3, e = x === w - 1, wst = x === 0, bot = y === h - 1;
    const lane = Math.floor(y / 2), seg = Math.floor((x + lane * 3) / 5), hsh = hash(seg, lane, 7);
    let t = top ? 4 : hsh < 0.3 ? 2 : hsh < 0.7 ? 3 : 4; if ((x + lane * 3) % 5 === 4 && !top) t -= 1; if (e) t += 1; if (wst) t -= 1; if (bot) t = 1; if (y >= h - 4 && !bot) t -= 1;
    img.px(px, py, ramp[Math.max(0, Math.min(4, t))]); }
  for (let x = 0; x < w; x++) img.px(x0 + x, y0 + 2, ramp[1]);                                       // the shadow line under the lit top edge
  for (const bx of [9, 22]) for (let y = 0; y < h; y++) { const px = x0 + bx, py = y0 + y; img.px(px, py, Rg[y % 4 === 3 ? 3 : 2]); img.px(px + 1, py, Rg[1]); }   // the twine
  for (const [x, y, n] of [[3, 19, 3], [8, 19, 2], [15, 18, 3], [24, 19, 2], [29, 18, 3]]) for (let i = 0; i < n; i++) { img.px(x0 + x + i, y0 + (y - 20) + 0, BR[4 + (i & 1)]); }  // ends of straw standing at the top edge
  for (const y of [22, 29, 34]) { img.px(x0 - 1, y0 + (y - 20), BR[3]); img.px(x0 - 2, y0 + (y - 20), BR[2]); }                                           // and at the west end
  const sh = new Shape(40, 40); sh.rect(26, 2, 2, 28, 1); sh.rect(21, 18, 12, 2, 2); for (const x of [21, 25, 30]) sh.rect(x, 18, 2, 7, 2);                  // the fork: shaft, bar, three tines
  render(img, sh, { 1: cyl(Wd, 4), 2: box(I, 3) });
  return done(img);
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
