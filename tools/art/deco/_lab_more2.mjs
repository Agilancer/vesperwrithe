// Still more of the Alchemist's Laboratory (tools/art/deco/lab.mjs spreads this after MORE): thirty pieces for the back
// of the room and thirty for the front layer, drawn over the hero. The back: the tools of the work and the study (a
// herb press, an hourglass, an armillary sphere, an articulated skeleton, the choirmaster's music stand, a writing
// desk, a cask, a grindstone, a stuffed owl, a dissecting table, a bottle rack, the bust of the sage, a riveted boiler,
// the master's chair with the house's bell carved in it); on the walls a chart of the work, a rack of tools, a ram's
// skull, a summoning bell on its bracket, the master's portrait, a case of pinned specimens, the choir's speaking horns,
// an apron and goggles on their hooks, the choir's faces cast in plaster; under the vault a chandelier, a caged
// homunculus, a censer, a block and tackle, a banner of the bell, a dried pufferfish and the seven planets on a mobile.
// The front: low things on the tiles and short things high under the vault. Bronze and copper, verdigris, glass, iron
// and oak, as the tileset; one light, upper right.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, bellG, skull, bone, flatBook, leaf, glassVessel, over, idx, E, Z, HP, lerp, hash, BOOKS } from './_brush.mjs';

const Bz = E.bronze, VG = [E.verdigris[0], HP.verdigris[0], E.verdigris[2], HP.verdigris[1], HP.verdigris[2]], GL = E.glass, GR = E.glassR, GG = E.glassG, I = E.iron, Wd = E.wood, Hh = E.hall, WX = E.wax, Go = E.gold, Fb = Z.fleshB, Sv = Z.shroud, Gr = E.grass, Rg = Z.ragB, Bn = Z.bone, Cp = E.carpet, St = E.stone, Mb = E.marble, Ea = E.earth, Dp = E.deep, FL = E.flame, Lt = HP.leather, OL = Bz[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o }), flat = (R, b, tone) => ({ R, b, mode: 'flat', tone });
const rivet = (img, x, y, R, b) => { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); };
const sq = (img, x, y, c, c2 = c) => { img.px(x, y, c); img.px(x + 1, y, c2); img.px(x, y + 1, c); img.px(x + 1, y + 1, c2); };
const ln = (img, x0, y0, x1, y1, c) => { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let s = 0; s <= n; s++) img.px(Math.round(lerp(x0, x1, s / n)), Math.round(lerp(y0, y1, s / n)), typeof c === 'function' ? c(s / n) : c); };
// a ring seen face on (or squashed to an ellipse), two pixels thick; col(t, front) picks the tone at angle t
const ringE = (img, cx, cy, rx, ry, col, part = () => true, tilt = 0) => { const n = Math.ceil((rx + ry) * 8); for (let s = 0; s < n; s++) { const t = (s / n) * Math.PI * 2; if (!part(t)) continue; const ex = Math.cos(t) * rx, ey = Math.sin(t) * ry, x = cx + ex * Math.cos(tilt) - ey * Math.sin(tilt), y = cy + ex * Math.sin(tilt) + ey * Math.cos(tilt); const c = col(t); if (c) { img.px(Math.floor(x), Math.floor(y), c); img.px(Math.floor(x) + 1, Math.floor(y), c); img.px(Math.floor(x), Math.floor(y) + 1, c); img.px(Math.floor(x) + 1, Math.floor(y) + 1, c); } } };
// lit on the upper right: how much a direction (angle t, y down) faces the light
const litT = (t) => Math.cos(t + Math.PI / 4);
// one bell: crown, waist, a flared lip, the clapper under it
function bell(img, cx, y, hw, h) { const sh = new Shape(img.w, img.h); sh.rect(cx - 1, y, 2, 2, 1); sh.turn(cx, [[y + 2, hw * 0.34], [y + 3, hw * 0.5], [y + 2 + h * 0.55, hw * 0.66], [y + 2 + h * 0.85, hw * 0.86], [y + 1 + h, hw], [y + 2 + h, hw]], 2); sh.rect(cx - 1, y + 3 + h, 2, 2, 3);
  render(img, sh, { 1: box(Bz, 3), 2: cyl(Bz, 4), 3: box(Bz, 3) }); for (let x = cx - hw; x < cx + hw; x++) over(img, x, y + 1 + Math.round(h * 0.8), Bz[2]); }

// ================================================================ the back of the room: on the floor
// a herb press: two oak posts and a head beam, the great wooden screw turned by its bar, the platen down in the tub
function screwPress() {
  const img = new Img(36, 50), sh = new Shape(36, 50);
  sh.rect(3, 8, 4, 36, 1); sh.rect(29, 8, 4, 36, 1); sh.rect(1, 6, 34, 5, 2); sh.rect(0, 44, 36, 6, 3);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 3), 3: box(Wd, 2) });
  const t = new Shape(36, 50); t.poly([[9, 30], [27, 30], [26, 44], [10, 44]], 1); render(img, t, { 1: cyl(Wd, 2, { hi: 0 }) });
  for (const y of [33, 40]) for (let x = 8; x < 28; x++) if (img.a(x, y)) { img.px(x, y, I[x > 21 ? 4 : 3]); img.px(x, y + 1, I[1]); }      // its hoops
  for (let x = 10; x < 26; x++) img.px(x, 30, VG[1]);                                                                                     // what has run out
  const s = new Shape(36, 50); s.rect(16, 3, 4, 25, 1); s.rect(14, 0, 8, 4, 2); s.rect(5, 1, 26, 2, 3); s.rect(10, 26, 16, 4, 4); s.rect(26, 39, 5, 2, 5);
  render(img, s, { 1: { R: Wd, b: 3, mode: 'flat', tone: (x, y) => (Math.floor((y - (x - 16) * 0.5) / 2) % 2 ? -1 : x > 18 ? 1 : 0) }, 2: box(I, 3), 3: box(Wd, 4, { hi: 1 }), 4: box(Wd, 3), 5: box(Bz, 4) });
  for (let y = 41; y < 44; y++) { img.px(30, y, VG[3]); } img.px(29, 43, VG[2]); img.px(31, 43, VG[2]);
  return done(img);
}
// an hourglass in its turned frame, the sand half run through
function hourglass() {
  const img = new Img(22, 46), S = WX;
  glassVessel(img, 11, [[4, 3], [6, 7], [12, 7.5], [18, 5], [22, 1.2], [23, 1.2]], S, 14, { lb: 1, hy: 6 });
  glassVessel(img, 11, [[23, 1.2], [24, 1.2], [28, 5], [34, 7.5], [40, 7], [42, 3]], null, 99, { hl: false });
  for (let y = 33; y < 42; y++) for (let x = 3; x < 20; x++) { const hw = 1 + (y - 33) * 0.9; if (Math.abs(x + 0.5 - 11) < hw && img.a(x, y) && Math.abs(x + 0.5 - 11) < 7) img.px(x, y, S[y === 33 || (x > 11 && y < 37) ? 2 : 1]); }
  for (let y = 22; y < 34; y++) img.px(11, y, S[2]);
  const sh = new Shape(22, 46); sh.rect(1, 0, 20, 4, 1); sh.rect(1, 42, 20, 4, 1); sh.rect(2, 4, 2, 38, 2); sh.rect(18, 4, 2, 38, 2);
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Wd, 3) });
  for (const x of [2, 18]) for (const y of [12, 22, 32]) { img.px(x, y, Wd[5]); img.px(x + 1, y, Wd[5]); img.px(x, y + 1, Wd[1]); img.px(x + 1, y + 1, Wd[2]); }   // the turnings
  return done(img);
}
// an armillary sphere on its stand: the meridian, the horizon, the band of the zodiac about a little earth
function armillary() {
  const img = new Img(32, 48), cx = 16, cy = 15;
  const sh = new Shape(32, 48); sh.turn(16, [[28, 1.5], [30, 3], [32, 1.5], [40, 1.5], [43, 3], [45, 6], [47, 8], [48, 8]], 1); render(img, sh, { 1: cyl(Bz, 3) });
  const back = (t) => Math.sin(t) < 0;
  ringE(img, cx, cy, 14, 4, () => Bz[2], back); ringE(img, cx, cy, 12, 4, () => Bz[2], back, -0.5);
  sphere(img, cx, cy, 3.5, VG, 2);
  ringE(img, cx, cy, 13, 13, (t) => idx(Bz, 4 + (litT(t) > 0.5 ? 1 : litT(t) < -0.5 ? -1 : 0)));
  ringE(img, cx, cy, 14, 4, (t) => idx(Bz, 4 + (Math.cos(t) > 0.3 ? 1 : 0)), (t) => !back(t)); ringE(img, cx, cy, 12, 4, (t) => idx(Bz, 3 + (Math.cos(t) > 0.3 ? 1 : 0)), (t) => !back(t), -0.5);
  for (let k = 0; k < 12; k++) { const t = k / 12 * Math.PI * 2; if (Math.sin(t) > 0) { const x = Math.round(cx + Math.cos(t) * 13.2 * Math.cos(-0.5) - Math.sin(t) * 4.2 * Math.sin(-0.5)), y = Math.round(cy + Math.cos(t) * 13.2 * Math.sin(-0.5) + Math.sin(t) * 4.2 * Math.cos(-0.5)); img.px(x, y, Bz[1]); } }
  return done(img);
}
// a skeleton strung up on its iron stand for the study of the bones
function skeleton() {
  const img = new Img(28, 68), sh = new Shape(28, 68);
  sh.rect(3, 64, 22, 4, 1); sh.rect(13, 3, 2, 61, 2); sh.rect(10, 1, 8, 2, 1);
  render(img, sh, { 1: box(I, 3), 2: box(I, 3) });
  for (let y = 13; y < 37; y++) img.px(13 + (y % 3 === 0 ? 0 : 0), y, Bn[y % 3 === 0 ? 1 : 2]), img.px(14, y, Bn[y % 3 === 0 ? 1 : 3]);   // the spine
  for (let k = 0; k < 5; k++) { const y = 17 + k * 3, w = 7 - k * 0.6;                                                    // the ribs
    for (const s of [-1, 1]) { const pts = [[14, y], [14 + s * w * 0.6, y], [14 + s * w, y + 1.5], [14 + s * (w - 1), y + 3]]; for (let q = 0; q < 3; q++) ln(img, pts[q][0], pts[q][1], pts[q + 1][0], pts[q + 1][1], Bn[s > 0 ? 3 : 2]); } }
  ln(img, 7, 15, 21, 15, Bn[2]); ln(img, 15, 15, 21, 15, Bn[3]);
  bone(img, 6, 16, 5, 28); bone(img, 5, 30, 6, 40); bone(img, 22, 16, 23, 28); bone(img, 23, 30, 22, 40);
  stamp(img, ['.xx', 'xxX', 'x.X', '.x.'], { x: Bn[2], X: Bn[3] }, 5, 41); stamp(img, ['xx.', 'xXX', 'x.X', '.X.'], { x: Bn[2], X: Bn[3] }, 21, 41);
  stamp(img, ['.xxxxxxxxXX.', 'xxxkkxxkkxXX', '.xxxxxxxxxX.', '..xx....Xx..'], { x: Bn[2], X: Bn[3], k: Dp[1] }, 8, 36);   // the pelvis
  bone(img, 10, 41, 10, 51); bone(img, 10, 53, 10, 61); bone(img, 18, 41, 18, 51); bone(img, 18, 53, 18, 61);
  stamp(img, ['xxxX'], { x: Bn[2], X: Bn[3] }, 7, 62); stamp(img, ['xxxX'], { x: Bn[2], X: Bn[3] }, 17, 62);
  skull(img, 9, 3, Bn, 2, 1);
  return done(img);
}
// the choirmaster's music stand: a tripod, the desk with the part open on it, a candle on its arm
function musicStand() {
  const img = new Img(26, 54), sh = new Shape(26, 54);
  sh.line(13, 44, 3, 53, 1, 2); sh.line(13, 44, 23, 53, 1, 2); sh.rect(12, 20, 2, 33, 1); sh.rect(1, 20, 24, 2, 2); sh.rect(2, 7, 2, 14, 2); sh.rect(22, 7, 2, 14, 2); sh.rect(13, 28, 9, 1, 1); sh.rect(19, 27, 5, 2, 3);
  render(img, sh, { 1: box(I, 3), 2: box(Bz, 4), 3: box(Bz, 4) });
  for (const x0 of [4, 13]) for (let y = 5; y < 20; y++) for (let x = x0; x < x0 + 9; x++) {
    const right = x0 === 13, e = right ? x === x0 + 8 : x === x0; let c = WX[1]; if (e) c = WX[right ? 2 : 0]; else if (y === 5) c = WX[2]; else if ((y - 7) % 4 === 0 && y < 19) c = WX[0];
    img.px(x, y, c); }
  for (const [x, y] of [[6, 7], [9, 10], [15, 6], [18, 11], [7, 14], [16, 14], [11, 15]]) sq(img, x, y, Ea[2]);
  for (let y = 5; y < 20; y++) img.px(13, y, WX[0]);
  const f = candle(img, 20, 27, 5);
  return { img: done(img), flames: [f] };
}
// a writing desk: an ink pot and its quill, a book shut on its place, a scroll, a candle in its stick
function desk() {
  const img = new Img(46, 42), sh = new Shape(46, 42);
  sh.rect(3, 20, 3, 22, 1); sh.rect(40, 20, 3, 22, 1); sh.rect(1, 17, 44, 6, 2); sh.rect(0, 14, 46, 3, 3); sh.rect(5, 35, 36, 2, 1);
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 3, { hi: 0 }), 3: box(Wd, 4) });
  for (let y = 18; y < 22; y++) for (let x = 16; x < 30; x++) img.px(x, y, y === 18 ? Wd[1] : x === 29 ? Wd[4] : Wd[2]); sq(img, 22, 19, Bz[4], Bz[5]);
  flatBook(img, 9, 14, 13, BOOKS[3], 4);
  const s = new Shape(46, 42); s.rect(35, 11, 9, 3, 1); s.ell(35, 12.5, 1.2, 1.5, 2); s.rect(29, 9, 4, 5, 3); s.rect(29, 8, 4, 1, 4); s.rect(1, 12, 6, 2, 5);
  render(img, s, { 1: cylH(WX, 1), 2: box(WX, 0), 3: box(Dp, 2), 4: box(Bz, 4), 5: box(Bz, 4) });
  for (let k = 0; k <= 10; k++) { const x = Math.round(lerp(31, 41, k / 10)), y = Math.round(lerp(8, 0, k / 10)); img.px(x, y, WX[1]); if (k > 3) { img.px(x + 1, y, WX[2]); img.px(x, y + 1, WX[0]); } }   // the quill
  const f = candle(img, 3, 12, 5);
  return { img: done(img), flames: [f] };
}
// a cask laid on its cradle, hooped, a tap in its head, the salt sign chalked on it
function cask() {
  const img = new Img(38, 30), sh = new Shape(38, 30);
  for (let x = 2; x <= 32; x++) { const hh = 7 + 3 * Math.sin(Math.PI * (x - 2) / 30); for (let y = Math.round(13 - hh); y < Math.round(13 + hh); y++) sh.set(x, y, 1); }
  sh.ell(33, 13, 2, 9, 2); sh.rect(1, 25, 34, 3, 3); sh.rect(4, 21, 5, 5, 3); sh.rect(26, 21, 5, 5, 3);
  render(img, sh, { 1: cylH(Wd, 2, { side: 0 }), 2: box(Wd, 4, { hi: 1 }), 3: box(Wd, 2) });
  for (const x of [6, 12, 22, 28]) for (let y = 0; y < 30; y++) if (img.a(x, y) && y < 24) { img.px(x, y, I[3]); img.px(x + 1, y, I[2]); }
  for (let x = 3; x < 32; x++) if (img.a(x, 9) && (x < 6 || x > 7) && (x < 12 || x > 13) && (x < 22 || x > 23) && (x < 28 || x > 29)) { if (x % 9 > 1) img.px(x, 9, Wd[1]); }
  for (let a = 0; a < 24; a++) { const t = a / 24 * Math.PI * 2; img.px(Math.round(17 + Math.cos(t) * 3.5), Math.round(14 + Math.sin(t) * 3.5), St[5]); } for (let x = 14; x < 21; x++) img.px(x, 14, St[5]);
  const tp = new Shape(38, 30); tp.rect(34, 16, 3, 2, 1); tp.rect(35, 13, 1, 3, 1); render(img, tp, { 1: box(Bz, 4) }); sq(img, 35, 19, GR[2], GR[3]);
  return done(img);
}
// a grindstone in its frame: the wheel dipping in its trough, the crank
function grindstone() {
  const img = new Img(40, 42), sh = new Shape(40, 42);
  sh.rect(7, 12, 3, 22, 1); sh.rect(28, 12, 3, 22, 1); render(img, sh, { 1: box(Wd, 3) });
  for (let y = 7; y < 34; y++) for (let x = 6; x < 33; x++) { const dx = x + 0.5 - 19, dy = y + 0.5 - 20, d = Math.hypot(dx, dy); if (d > 12.5) continue; const l = (dx - dy) / (d || 1);
    img.px(x, y, d > 11.4 ? St[l > 0.6 ? 5 : 2] : d > 7.5 && d < 8.6 ? St[3] : d < 2.6 ? I[d < 1.4 ? 4 : 2] : St[l > 0.5 && d > 8.6 ? 5 : 4]); }
  const a = new Shape(40, 42); a.rect(5, 19, 29, 2, 1); a.rect(33, 19, 2, 9, 1); a.rect(33, 26, 6, 2, 2); a.rect(2, 30, 34, 8, 3); a.rect(0, 38, 38, 4, 4);
  render(img, a, { 1: box(I, 3), 2: box(Wd, 4), 3: box(Wd, 3, { hi: 0 }), 4: box(Wd, 2) });
  for (let x = 3; x < 35; x++) { img.px(x, 30, VG[x > 22 ? 3 : 2]); } for (let x = 3; x < 35; x++) img.px(x, 34, Wd[1]);
  return done(img);
}
// a stuffed owl on its perch, ears up, glass eyes
function owl() {
  const img = new Img(22, 46), sh = new Shape(22, 46);
  sh.rect(3, 42, 16, 4, 1); sh.rect(10, 21, 2, 21, 2); sh.rect(2, 20, 18, 2, 3); sh.rect(9, 20, 4, 6, 6);
  sh.ell(11, 13, 6.5, 8, 4); sh.ell(11, 6, 5.5, 4.5, 5); sh.poly([[5, 2], [7, 0], [9, 3]], 5); sh.poly([[13, 3], [15, 0], [17, 2]], 5);
  render(img, sh, { 1: box(Wd, 2), 2: cyl(Wd, 3), 3: box(Wd, 3), 4: ball(Ea, 4), 5: ball(Ea, 4), 6: box(E.bark, 3) });
  for (let y = 9; y < 20; y++) for (let x = 5; x < 18; x++) if (img.a(x, y) && (Math.abs(x + 0.5 - 11) > 4.2)) img.px(x, y, E.bark[x > 11 ? 4 : 2]);   // the wings folded
  for (const [x, y] of [[9, 11], [12, 11], [10, 14], [13, 14], [9, 17], [12, 17]]) { img.px(x, y, Ea[2]); img.px(x + 1, y, Ea[2]); img.px(x, y - 1, WX[0]); img.px(x + 1, y - 1, WX[0]); }   // breast bars
  for (const x of [7, 12]) { img.px(x, 5, Go[3]); img.px(x + 1, 5, Go[4]); img.px(x, 6, Go[2]); img.px(x + 1, 6, Dp[0]); }
  img.px(10, 7, Go[1]); img.px(11, 7, Go[1]); img.px(10, 8, Go[1]);
  for (const x of [8, 12]) { img.px(x, 20, Bn[2]); img.px(x + 1, 20, Bn[3]); img.px(x + 2, 20, Bn[2]); }
  return done(img);
}
// a dissecting table: something long under the sheet, a hand come out from under it, a basin under the board
function dissectTable() {
  const img = new Img(54, 32), sh = new Shape(54, 32);
  sh.rect(4, 17, 4, 15, 1); sh.rect(46, 17, 4, 15, 1); sh.rect(8, 27, 38, 2, 1); sh.rect(0, 14, 54, 4, 2);
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 3) });
  const b = new Shape(54, 32); b.poly([[3, 14], [5, 9], [9, 6], [14, 7], [16, 9], [20, 8], [28, 8], [32, 10], [36, 8], [40, 9], [43, 6], [46, 4], [48, 7], [50, 14]], 1);
  b.poly([[2, 14], [51, 14], [51, 19], [44, 20], [38, 19], [30, 21], [22, 19], [14, 20], [6, 19], [2, 20]], 2);
  render(img, b, { 1: { R: Sv, b: 2, mode: 'box', hi: 1, tone: (x, y) => (x === 15 || x === 33 || x === 42 ? -1 : 0) }, 2: flat(Sv, 2, (x, y) => ((x % 8) < 2 ? -1 : x % 8 === 5 ? 1 : 0)) });
  const h = new Shape(54, 32); h.rect(26, 19, 3, 3, 1); h.rect(26, 22, 1, 3, 1); h.rect(28, 22, 1, 2, 1); render(img, h, { 1: box(Fb, 2, { hi: 1 }) });
  const p = new Shape(54, 32); p.poly([[16, 23], [28, 23], [26, 27], [18, 27]], 1); render(img, p, { 1: cyl(Bz, 3) }); for (let x = 17; x < 27; x++) img.px(x, 23, x > 22 ? Bz[5] : Bz[4]);
  return done(img);
}
// a rack of laid-down bottles, their ends to us in the diamonds of the lattice
function bottleRack() {
  const img = new Img(36, 38), sh = new Shape(36, 38);
  sh.rect(0, 0, 36, 3, 1); sh.rect(0, 3, 3, 31, 2); sh.rect(33, 3, 3, 31, 2); sh.rect(0, 34, 36, 2, 1); sh.rect(1, 36, 3, 2, 2); sh.rect(32, 36, 3, 2, 2);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 3) });
  for (let y = 3; y < 34; y++) for (let x = 3; x < 33; x++) { const u = (x + y) % 10, v = (x - y + 40) % 10; img.px(x, y, u < 2 ? Wd[u ? 2 : 4] : v < 2 ? Wd[v ? 2 : 3] : Wd[0]); }
  let k = 0; for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) { const cx = 3 + (j % 2 ? 0 : 5) + i * 10 + 1, cy = 3 + j * 5 + 1; if (cx < 6 || cx > 31 || cy > 31) continue; k++; if (hash(i, j, 3) < 0.2) continue;
    const R = [GG, VG, GR, GG][(i + j) % 4]; for (let y = cy - 2; y <= cy + 2; y++) for (let x = cx - 2; x <= cx + 2; x++) { const d = Math.hypot(x + 0.5 - cx - 0.5, y + 0.5 - cy - 0.5); if (d > 2.5) continue; img.px(x, y, d > 1.6 ? idx(R, x - y > cx - cy ? 2 : 0) : idx(R, 1)); }
    if (hash(i, j, 5) < 0.5) img.px(cx + 1, cy - 1, idx(R, 3)); }
  return done(img);
}
// the bust of the sage in his cap, bearded, on a turned pedestal
function bust() {
  const img = new Img(24, 52), sh = new Shape(24, 52);
  sh.turn(12, [[24, 5.5], [27, 5.5], [28, 4], [30, 3.5], [44, 3.5], [45, 5], [48, 7], [52, 7]], 1);
  sh.poly([[1, 24], [23, 24], [21, 17], [16, 14], [8, 14], [3, 17]], 2); sh.ell(12, 8, 4.5, 5.5, 3); sh.poly([[7.5, 9], [16.5, 9], [16, 15], [12, 19], [8, 15]], 4); sh.ell(12, 3.5, 5.5, 3, 5); sh.rect(6, 4, 12, 2, 6);
  render(img, sh, { 1: cyl(Mb, 3), 2: { R: Mb, b: 4, mode: 'box', hi: 1, tone: (x, y) => ((x - y * 0.6) % 6 < 1.2 && y > 16 ? -2 : 0) }, 3: ball(Mb, 4), 4: { R: Mb, b: 5, mode: 'cyl', tone: (x, y) => ((x + (y >> 1)) % 3 === 0 ? -1 : 0) }, 5: ball(Mb, 3), 6: box(Mb, 3, { hi: 0 }) });
  for (const x of [9, 13]) { img.px(x, 8, Mb[1]); img.px(x + 1, 8, Mb[2]); } img.px(12, 9, Mb[6]); img.px(12, 10, Mb[3]); for (let x = 10; x < 15; x++) img.px(x, 12, Mb[2]);
  return done(img);
}
// a riveted copper boiler on its legs over a firebox: a gauge, the safety valve's weighted lever
function boiler() {
  const img = new Img(34, 52), sh = new Shape(34, 52);
  sh.rect(5, 40, 3, 12, 1); sh.rect(26, 40, 3, 12, 1); sh.rect(8, 42, 18, 8, 2); sh.rect(4, 12, 26, 30, 3); sh.poly([[4, 12], [30, 12], [25, 6], [9, 6]], 4); sh.rect(15, 1, 4, 6, 5); sh.rect(30, 30, 4, 3, 6); sh.rect(16, 2, 14, 1, 7);
  render(img, sh, { 1: box(I, 3), 2: box(I, 2), 3: cyl(Bz, 4), 4: cyl(Bz, 4, { hi: 1 }), 5: cyl(Bz, 3), 6: box(Bz, 4), 7: box(I, 4) });
  sphere(img, 30, 3, 2.2, I, 3);
  for (const y of [14, 39]) for (let x = 6; x < 29; x += 5) rivet(img, x, y, Bz, 4); for (let y = 18; y < 38; y += 5) rivet(img, 24, y, Bz, 3);
  for (let y = 18; y < 27; y++) for (let x = 6; x < 15; x++) { const d = Math.hypot(x + 0.5 - 10.5, y + 0.5 - 22.5); if (d < 4.6) img.px(x, y, d > 3.4 ? Bz[x - y > -12 ? 6 : 3] : WX[d > 2.4 ? 1 : 2]); }
  ln(img, 10, 22, 12, 20, Dp[1]); img.px(10, 23, Dp[1]);
  for (let x = 11; x < 23; x++) { img.px(x, 45, FL[x % 4 < 2 ? 2 : 3]); img.px(x, 46, FL[1]); } for (let x = 11; x < 23; x++) img.px(x, 44, I[1]);
  return { img: done(img), flames: [[17, 45]] };
}
// the master's high chair, the house's bell carved in its back, a cushion on the seat
function chair() {
  const img = new Img(26, 50), sh = new Shape(26, 50);
  sh.rect(3, 3, 3, 43, 1); sh.rect(20, 3, 3, 43, 1); sh.rect(5, 6, 16, 3, 2); sh.rect(6, 9, 14, 15, 3); sh.rect(5, 24, 16, 2, 2);
  sh.rect(1, 29, 24, 4, 4); sh.rect(2, 33, 3, 17, 5); sh.rect(21, 33, 3, 17, 5); sh.rect(4, 43, 18, 2, 2);
  render(img, sh, { 1: cyl(Wd, 3), 2: box(Wd, 4), 3: box(Wd, 2, { hi: 0 }), 4: box(Wd, 4), 5: box(Wd, 3) });
  sphere(img, 4.5, 2, 2.2, Wd, 3); sphere(img, 21.5, 2, 2.2, Wd, 3);
  bellG(img, 13, 11, Wd, 3);
  const c = new Shape(26, 50); c.ell(13, 28, 10, 2.5, 1); render(img, c, { 1: ball(Cp, 1) });
  return done(img);
}

// ================================================================ the back of the room: on the wall
// a chart of the work on a hanging scroll: the sun, the moon, the ladder of the seven metals, fire and water
function scrollChart() {
  const img = new Img(26, 46); cord(img, 13, 0, 3, 5, Rg, 2); cord(img, 13, 0, 23, 5, Rg, 2);
  for (let y = 7; y < 41; y++) for (let x = 3; x < 23; x++) img.px(x, y, x === 3 ? WX[0] : x === 22 ? WX[2] : y === 39 || y === 40 ? WX[0] : WX[1]);
  const sh = new Shape(26, 46); sh.rect(1, 5, 24, 2, 1); sh.rect(1, 41, 24, 3, 1); sh.rect(0, 4, 2, 4, 2); sh.rect(24, 4, 2, 4, 2); sh.rect(0, 40, 2, 5, 2); sh.rect(24, 40, 2, 5, 2);
  render(img, sh, { 1: box(Wd, 3), 2: box(Bz, 4) });
  const K = Ea[2];
  for (let a = 0; a < 30; a++) { const t = a / 30 * Math.PI * 2; img.px(Math.round(12.5 + Math.cos(t) * 4), Math.round(13 + Math.sin(t) * 4), Go[2]); } sq(img, 12, 12, Go[2], Go[3]);
  for (let a = 0; a < 20; a++) { const t = Math.PI * 0.6 + a / 20 * Math.PI * 1.1; img.px(Math.round(12.5 + Math.cos(t) * 3.5), Math.round(23 + Math.sin(t) * 3.5), K); img.px(Math.round(13.5 + Math.cos(t) * 3.5), Math.round(23 + Math.sin(t) * 3.5), K); }
  for (let y = 29; y < 39; y++) img.px(12, y, K); for (const [y, s] of [[29, -1], [32, 1], [35, -1], [38, 1]]) sq(img, s < 0 ? 9 : 14, y - 1, K);
  for (let k = 0; k < 5; k++) { img.px(5 + k, 33, K); img.px(5 + (k >> 1), 33 - k, K); img.px(9 - (k >> 1), 33 - k, K); img.px(16 + k, 29, K); img.px(16 + (k >> 1), 29 + k, K); img.px(20 - (k >> 1), 29 + k, K); }
  return done(img);
}
// a rack of the tools of the fire: tongs, a ladle, a spatula, a hammer, each on its peg
function toolRack() {
  const img = new Img(42, 34), sh = new Shape(42, 34); sh.rect(0, 0, 42, 5, 1); render(img, sh, { 1: box(Wd, 3) });
  const t = new Shape(42, 34);
  t.line(5, 6, 3, 31, 1, 2); t.line(6, 6, 9, 31, 2, 2); t.rect(14, 6, 2, 20, 3); t.ell(15, 28.5, 4, 3, 4); t.rect(23, 6, 2, 17, 3); t.rect(21, 22, 6, 9, 5); t.rect(34, 6, 2, 22, 6); t.rect(31, 25, 9, 4, 5);
  render(img, t, { 1: box(I, 3), 2: box(I, 4), 3: box(I, 3), 4: ball(I, 3), 5: box(I, 3), 6: box(Wd, 3) });
  for (let x = 13; x < 18; x++) img.px(x, 27, I[1]); rivet(img, 5, 11, I, 4);
  for (const x of [5, 14, 23, 34]) { img.px(x, 5, I[4]); img.px(x + 1, 5, I[5]); img.px(x, 6, I[2]); img.px(x + 1, 6, I[3]); }
  return done(img);
}
// a ram's skull on an oak shield, its horns curled round
function ramSkull() {
  const img = new Img(32, 32), sh = new Shape(32, 32); sh.poly([[4, 2], [28, 2], [28, 18], [16, 30], [4, 18]], 1); render(img, sh, { 1: box(Wd, 2) });
  const s = new Shape(32, 32); s.ell(16, 10, 5.5, 4.5, 1); s.poly([[11.5, 12], [20.5, 12], [18.5, 25], [13.5, 25]], 1); render(img, s, { 1: { R: Bn, b: 2, mode: 'cyl' } });
  for (const x of [12, 18]) sq(img, x, 11, Dp[1]); sq(img, 14, 22, Dp[2]); img.px(17, 22, Dp[2]); for (let y = 15; y < 21; y++) img.px(16, y, Bn[1]);
  for (const sgn of [-1, 1]) { const P = (x, y) => [16 + sgn * x, y], pts = [P(4, 7), P(8, 3), P(13, 4), P(14, 10), P(11, 14), P(8, 12)];
    const h = new Shape(32, 32); h.curve(pts, 1, 3); render(img, h, { 1: { R: Bn, b: 1, mode: 'flat', tone: (x, y) => (sgn > 0 ? (x + y) % 3 === 0 ? 1 : 0 : (y - x + 60) % 3 === 0 ? 0 : 1) } }); }
  return done(img);
}
// the summoning bell on its curled iron bracket, the pull rope down from it
function wallBell() {
  const img = new Img(32, 46), sh = new Shape(32, 46);
  sh.rect(0, 2, 4, 12, 1); sh.rect(4, 4, 22, 2, 1); sh.line(4, 13, 15, 6, 1, 2); sh.ring(9, 9, 2.5, 4, 1, 0, Math.PI);
  render(img, sh, { 1: box(I, 3) }); rivet(img, 1, 3, I, 3); rivet(img, 1, 11, I, 3);
  bell(img, 22, 6, 7, 12);
  cord(img, 22, 25, 22, 38, Rg, 2);
  const t = new Shape(32, 46); t.poly([[21, 38], [23, 38], [25, 45], [19, 45]], 1); render(img, t, { 1: cyl(Cp, 1) }); for (let x = 20; x < 25; x++) img.px(x, 39, Go[2]);
  return done(img);
}
// the master's portrait in its gilt frame: hooded, a flask held up in his hand
function portrait() {
  const img = new Img(30, 38);
  for (let y = 0; y < 38; y++) for (let x = 0; x < 30; x++) { const e = Math.min(x, y, 29 - x, 37 - y); let c;
    if (e < 3) c = Go[e === 0 ? 0 : x > 26 || y < 3 && e === 1 ? 3 : e === 2 ? 1 : 2]; else c = y > 26 ? Dp[1] : x > 18 && x < 24 && y > 7 && y < 18 ? Dp[3] : Dp[2]; img.px(x, y, c); }
  for (let y = 8; y < 18; y++) img.px(21, y, Dp[2]);
  const sh = new Shape(30, 38); sh.poly([[6, 35], [24, 35], [22, 22], [19, 16], [11, 16], [8, 22]], 1); sh.ell(15, 13, 5, 6, 2); sh.ell(15.5, 14, 2.5, 3, 3); sh.rect(19, 21, 3, 3, 4);
  render(img, sh, { 1: { R: Cp, b: 1, mode: 'box', hi: 1, tone: (x) => (x === 12 || x === 18 ? -1 : 0) }, 2: ball(Cp, 0), 3: box(WX, 1, { hi: 1 }), 4: box(WX, 1, { hi: 1 }) });
  for (let y = 16; y < 21; y++) for (let x = 18; x < 24; x++) { const d = Math.hypot(x + 0.5 - 21, y + 0.5 - 18.5); if (d < 2.6) img.px(x, y, d < 1.4 ? GG[3] : GG[x > 20 ? 2 : 1]); }
  for (const [x, y] of [[1, 1], [27, 1], [1, 35], [27, 35]]) sq(img, x, y, Go[3], Go[4]);
  return done(img);
}
// a glazed case of specimens: a bat pinned with its wings spread, two moths, their labels
function pinnedCase() {
  const img = new Img(34, 28);
  for (let y = 0; y < 28; y++) for (let x = 0; x < 34; x++) { const e = Math.min(x, y, 33 - x, 27 - y); img.px(x, y, e < 3 ? idx(Wd, e === 0 ? 1 : x > 30 || y < 3 ? 4 : 3) : WX[y > 22 ? 0 : 1]); }
  stamp(img, ['x.............x', 'xx....k.k....xx', 'xxx..kkkkk..xxx', 'xxxxxkkkkkxxxxx', '.xxxxxkkkxxxxx.', '..xx.xxkxx.xx..', '.......k.......'], { x: Wd[1], k: Dp[1] }, 4, 5);
  for (const [x, y] of [[23, 5], [24, 14]]) stamp(img, ['aa.aa', 'aAkAa', '.aka.', '..k..'], { a: Ea[4], A: Go[2], k: Ea[1] }, x, y);
  for (const [x, w] of [[7, 9], [23, 6]]) for (let i = 0; i < w; i++) { img.px(x + i, 21, WX[2]); img.px(x + i, 22, i % 3 === 2 ? WX[2] : WX[0]); }
  for (let k = 0; k < 6; k++) { over(img, 24 + k, 3 + k, GL[4]); over(img, 25 + k, 3 + k, GL[4]); }
  return done(img);
}
// the choir's speaking horns: a brass pipe out of the wall, one horn open to the room, one turned down
function voiceHorns() {
  const img = new Img(38, 44), sh = new Shape(38, 44);
  sh.rect(5, 0, 4, 32, 1); sh.rect(5, 17, 20, 4, 2); sh.rect(3, 4, 8, 2, 3); sh.rect(3, 14, 8, 2, 3);
  sh.poly([[5, 31], [9, 31], [13, 40], [13, 43], [1, 43], [1, 40]], 4);
  render(img, sh, { 1: cyl(Bz, 4), 2: cylH(Bz, 4), 3: box(Bz, 5), 4: cyl(Bz, 4) });
  for (let x = 1; x < 13; x++) { img.px(x, 42, Bz[1]); img.px(x, 43, Bz[1]); } for (let x = 2; x < 13; x++) img.px(x, 41, Bz[x > 9 ? 6 : 5]);
  for (let y = 9; y < 32; y++) for (let x = 20; x < 38; x++) { const dx = x + 0.5 - 29.5, dy = y + 0.5 - 19.5, d = Math.hypot(dx, dy); if (d > 8.4) continue; const l = (dx - dy) / (d || 1);
    img.px(x, y, d > 7.2 ? Bz[l > 0.4 ? 6 : l < -0.6 ? 2 : 4] : d > 6 ? Bz[l > 0.2 ? 4 : 3] : d > 3.4 ? Bz[l < -0.3 ? 2 : 1] : Bz[0]); }
  for (const y of [21]) for (let x = 22; x < 25; x++) { img.px(x, y, Bz[2]); }
  return done(img);
}
// a leather apron on its hook, burnt where the fire caught it, and the goggles hung beside
function apronHooks() {
  const img = new Img(34, 46), sh = new Shape(34, 46); sh.rect(0, 0, 34, 3, 1); render(img, sh, { 1: box(Wd, 3) });
  const a = new Shape(34, 46); a.poly([[4, 11], [13, 11], [14, 18], [18, 22], [17, 45], [1, 45], [0, 22], [3, 18]], 1); a.rect(4, 27, 10, 6, 2);
  render(img, a, { 1: { R: Lt, b: 2, mode: 'box', hi: 1, tone: (x, y) => (y > 22 && (x === 5 || x === 12) ? -1 : 0) }, 2: box(Lt, 2, { hi: 1, lo: 1 }) });
  for (const [x, y] of [[13, 36], [14, 38], [3, 40], [7, 24]]) sq(img, x, y, Lt[0], Lt[1]);
  ln(img, 8, 4, 4, 11, Lt[3]); ln(img, 9, 4, 13, 11, Lt[3]); ln(img, 1, 22, 0, 30, Lt[2]); ln(img, 17, 22, 19, 31, Lt[3]);
  for (const x of [8, 25]) { img.px(x, 3, I[3]); img.px(x + 1, 3, I[4]); img.px(x, 4, I[2]); img.px(x + 1, 4, I[3]); }
  ln(img, 25, 5, 21, 13, Lt[2]); ln(img, 26, 5, 30, 13, Lt[3]);
  for (const cx of [21, 29]) for (let y = 12; y < 20; y++) for (let x = cx - 4; x < cx + 4; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - 16); if (d < 3.6) img.px(x, y, d > 2.4 ? Bz[x - y > cx - 16 ? 5 : 3] : d < 1.2 && x >= cx ? GG[4] : GG[2]); }
  img.px(25, 15, Bz[4]); img.px(24, 15, Bz[4]);
  return done(img);
}
// the choir's faces cast in plaster and hung up, every mouth open on its note
function faceCasts() {
  const img = new Img(42, 28);
  [[8, 14, 5.5, 7.5, 2], [21, 13, 6.5, 9, 3], [34, 15, 5, 7, 1]].forEach(([cx, cy, rx, ry, m]) => {
    const sh = new Shape(42, 28); sh.ell(cx, cy, rx, ry, 1); render(img, sh, { 1: ball(Mb, 3) });
    for (const s of [-1, 1]) { const x = Math.round(cx + s * rx * 0.42) - (s < 0 ? 1 : 0); img.px(x, cy - 2, Mb[2]); img.px(x + 1, cy - 2, Mb[2]); img.px(x + (s < 0 ? 0 : 1), cy - 3, Mb[5]); }
    img.px(cx, cy, Mb[2]); img.px(cx, cy - 1, Mb[5]);
    for (let y = 0; y < m + 2; y++) for (let x = 0; x < 2 + (m > 1 ? 1 : 0); x++) img.px(cx - 1 + x, cy + Math.round(ry * 0.45) + y, y === 0 ? Mb[1] : Dp[1]);
    img.px(cx, cy - ry - 1, I[3]); img.px(cx + 1, cy - ry - 1, I[4]); });
  return done(img);
}

// ================================================================ the back of the room: under the vault
// an iron chandelier: a ring of candles on chains, the wax run down over its rim
function chandelier() {
  const img = new Img(44, 40); chainV(img, 22, 0, 14);
  for (const x of [5, 39]) chainS(img, 22, 14, x, 29, I, 0);
  ringE(img, 21, 29, 18, 3, (t) => (Math.sin(t) < 0 ? I[1] : idx(I, 3 + (Math.cos(t) > 0.4 ? 1 : 0))));
  const flames = [];
  for (const [x, y, h] of [[10, 27, 4], [30, 27, 4], [3, 30, 5], [17, 32, 5], [26, 32, 6], [38, 30, 5]]) { for (let i = -1; i < 3; i++) { img.px(x + i, y, I[2]); img.px(x + i, y + 1, I[1]); } flames.push(candle(img, x, y, h)); }
  for (const [x, n] of [[18, 3], [27, 2], [4, 2]]) for (let j = 0; j < n; j++) img.px(x, 34 + j, WX[1]);
  sq(img, 21, 13, I[3], I[4]);
  return { img: done(img), flames };
}
// a homunculus in a hanging cage, its hands on the bars
function hangingCage() {
  const img = new Img(26, 50); chainV(img, 13, 0, 8);
  const sh = new Shape(26, 50); sh.rect(2, 42, 22, 3, 1); sh.rect(11, 8, 4, 2, 1); sh.rect(5, 45, 16, 2, 1); render(img, sh, { 1: box(I, 3) });
  for (const x of [6, 11, 16, 21]) for (let y = 20; y < 42; y++) img.px(x, y, I[1]);
  for (let a = 0; a < 40; a++) { const t = Math.PI + a / 40 * Math.PI; img.px(Math.round(13 + Math.cos(t) * 10), Math.round(20 + Math.sin(t) * 10), I[1]); }
  const c = new Shape(26, 50); c.ell(13, 31, 3, 3, 1); c.ell(13, 38, 4, 3.5, 1); c.line(10, 36, 7, 32, 1, 2); c.line(16, 36, 19, 32, 1, 2); render(img, c, { 1: ball(Fb, 2) });
  img.px(12, 31, Dp[0]); img.px(14, 31, Dp[0]);
  for (const x of [3, 8, 13, 18, 23]) for (let y = 20; y < 42; y++) img.px(x, y, I[x > 13 ? 4 : 3]);
  for (const x of [3, 8, 18, 23]) { const dx = x - 13, y0 = 20 - Math.round(Math.sqrt(Math.max(0, 100 - dx * dx))); for (let y = y0; y < 20; y++) img.px(x, y, I[x > 13 ? 4 : 3]); }
  for (let y = 10; y < 20; y++) img.px(13, y, I[4]);
  for (let x = 3; x < 24; x++) { img.px(x, 29, I[x > 13 ? 4 : 3]); }
  return done(img);
}
// a censer on three chains, smoke curling out of its pierced lid
function censer() {
  const img = new Img(18, 46); chainS(img, 9, 0, 4, 26, I, 0); chainS(img, 9, 0, 14, 26, I, 0); chainV(img, 9, 2, 19, Bz);
  const sh = new Shape(18, 46); sh.poly([[4, 27], [14, 27], [11, 21], [7, 21]], 1); sh.rect(8, 19, 2, 2, 2); sh.ell(9, 29, 6, 5, 3); for (let x = 0; x < 18; x++) for (let y = 0; y < 29; y++) if (sh.get(x, y) === 3) sh.set(x, y, 0); sh.rect(3, 27, 12, 2, 2); sh.rect(7, 34, 4, 3, 2);
  render(img, sh, { 1: cyl(Bz, 4), 2: box(Bz, 4), 3: ball(Bz, 3) });
  sq(img, 7, 24, FL[2], FL[3]); img.px(11, 25, FL[2]); img.px(11, 24, FL[3]);
  for (let k = 0; k < 9; k++) { const y = 18 - k, x = 11 + Math.round(Math.sin(k * 0.8) * 1.5); img.px(x, y, St[4]); img.px(x + 1, y, St[5]); }
  return done(img);
}
// a block and tackle let down from the vault: the sheave in its block, a bucket on one fall, the rope's tail on the other
function blockTackle() {
  const img = new Img(22, 54), sh = new Shape(22, 54); sh.rect(10, 0, 4, 3, 1); sh.rect(6, 3, 12, 13, 2); render(img, sh, { 1: box(I, 3), 2: box(Wd, 3) });
  for (let y = 5; y < 14; y++) for (let x = 8; x < 16; x++) { const d = Math.hypot(x + 0.5 - 12, y + 0.5 - 9); if (d < 3.8) img.px(x, y, d < 1.3 ? I[4] : d > 2.8 ? I[x - y > 3 ? 4 : 2] : I[1]); }
  cord(img, 8, 13, 8, 27, Rg, 2); cord(img, 16, 13, 16, 48, Rg, 2);
  const k = new Shape(22, 54); k.rect(15, 46, 3, 3, 1); k.rect(15, 49, 1, 3, 1); k.rect(17, 49, 1, 2, 1); render(img, k, { 1: box(Rg, 2) });
  for (let a = 0; a < 24; a++) { const t = Math.PI + a / 23 * Math.PI; img.px(Math.round(8 + Math.cos(t) * 6.5), Math.round(35 + Math.sin(t) * 7), I[3]); }
  const b = new Shape(22, 54); b.poly([[1, 35], [15, 35], [14, 48], [2, 48]], 1); render(img, b, { 1: cyl(Wd, 3, { hi: 1 }) });
  for (const y of [38, 45]) for (let x = 1; x < 16; x++) if (img.a(x, y)) img.px(x, y, I[x > 10 ? 4 : 2]);
  return done(img);
}
// a banner of the house let down from a rod: the bell, swallow-tailed
function banner() {
  const img = new Img(26, 50); cord(img, 13, 0, 2, 6, Rg, 2); cord(img, 13, 0, 24, 6, Rg, 2);
  const sh = new Shape(26, 50); sh.poly([[3, 8], [23, 8], [23, 49], [13, 41], [3, 49]], 1); sh.rect(0, 6, 26, 2, 2);
  render(img, sh, { 1: flat(Cp, 1, (x, y) => ((x - 3) % 7 < 2 ? -1 : (x - 3) % 7 === 5 ? 1 : 0) + (y < 10 ? 1 : 0)), 2: box(I, 3) });
  for (let y = 9; y < 46; y++) { over(img, 4, y, Go[1]); over(img, 22, y, Go[2]); }
  bellG(img, 13, 17, Go, 1);
  for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2; img.px(Math.round(12.5 + Math.cos(t) * 7.5), Math.round(21.5 + Math.sin(t) * 7.5), Go[1]); }
  return done(img);
}
// a dried pufferfish hung by its tail, puffed and spined
function pufferfish() {
  const img = new Img(24, 36); cord(img, 12, 0, 12, 9, Rg, 2);
  const sh = new Shape(24, 36); sh.poly([[9, 8], [15, 8], [13, 13], [11, 13]], 1); sh.ell(12, 21, 8, 8.5, 2); render(img, sh, { 1: box(Ea, 4), 2: ball(Rg, 2) });
  for (let y = 15; y < 30; y++) for (let x = 5; x < 20; x++) if (img.a(x, y) && x < 9 + (y - 15) * 0.2 && y > 18) img.px(x, y, WX[0]);
  for (let k = 0; k < 14; k++) { const t = k / 14 * Math.PI * 2; if (Math.sin(t) < -0.85) continue; const x = Math.round(12 + Math.cos(t) * 9.3) - 1, y = Math.round(21 + Math.sin(t) * 9.6) - 1; sq(img, x, y, Rg[litT(t) > 0 ? 3 : 1]); }
  sq(img, 7, 25, Go[2], Dp[0]); stamp(img, ['aa', 'kk'], { a: Rg[3], k: Dp[1] }, 11, 30); stamp(img, ['aA.', 'aaA'], { a: Rg[2], A: Rg[3] }, 15, 22);
  return done(img);
}
// the seven planets on a mobile: the sun, the moon, and the five wanderers, Saturn in his ring
function planetMobile() {
  const img = new Img(50, 42); cord(img, 25, 0, 25, 9, Rg, 2);
  const sh = new Shape(50, 42); sh.rect(2, 9, 46, 2, 1); sh.rect(0, 8, 3, 4, 2); sh.rect(47, 8, 3, 4, 2); sh.rect(23, 7, 4, 4, 2); render(img, sh, { 1: box(Bz, 4), 2: box(Bz, 4) });
  const P = [[5, 22, 2.5, St, 4], [12, 30, 3, VG, 2], [19, 18, 2.5, I, 3], [25, 34, 4.5, Go, 2], [31, 24, 3, HP.rust, 1], [38, 32, 3, St, 3], [45, 20, 2.5, Dp, 3]];
  for (const [x, y, r] of P) for (let yy = 11; yy < y - r; yy++) img.px(x, yy, Rg[2]);
  for (const [x, y, r, R, b] of P) sphere(img, x, y, r, R, b);
  for (const [dx, dy] of [[-6, -1], [5, -1], [-5, 4], [4, 4]]) sq(img, 25 + dx, 34 + dy - 1, Go[3]);
  for (let x = 39; x < 52; x++) { const u = (x + 0.5 - 45) / 5.5; if (Math.abs(u) > 1) continue; img.px(x - 1, 20, Dp[x > 46 ? 5 : 4]); } img.px(38, 21, Dp[3]); img.px(50, 19, Dp[5]);
  for (let a = 0; a < 16; a++) { const t = Math.PI * 0.55 + a / 16 * Math.PI * 0.9; img.px(Math.round(5 + Math.cos(t) * 1.6), Math.round(22 + Math.sin(t) * 1.6), St[2]); }
  return done(img);
}

// ================================================================ the front layer (drawn over the hero): on the tiles
// three scrolls rolled and laid down, one tied with a ribbon
function scrolls() {
  const img = new Img(32, 12);
  for (const [x, y, w] of [[1, 6, 16], [15, 7, 16], [7, 1, 18]]) { const sh = new Shape(32, 12); sh.rect(x, y, w, 5, 1); render(img, sh, { 1: cylH(WX, 1) });
    for (let j = 0; j < 5; j++) { img.px(x + w - 1, y + j, j === 2 ? Ea[3] : WX[j < 2 ? 2 : 1]); img.px(x, y + j, WX[0]); } img.px(x + w - 2, y + 2, WX[0]); }
  for (let j = 0; j < 5; j++) { img.px(15, 1 + j, Cp[2]); img.px(16, 1 + j, Cp[3]); }
  return done(img);
}
// a leather purse fallen open, gold run out of it
function coinPurse() {
  const img = new Img(24, 12), sh = new Shape(24, 12); sh.ell(8, 7.5, 7, 4.5, 1); sh.rect(5, 2, 6, 2, 2); render(img, sh, { 1: ball(Lt, 2), 2: box(Lt, 3) });
  for (let x = 4; x < 12; x++) img.px(x, 4, Lt[1]); img.px(11, 1, Rg[3]); img.px(12, 0, Rg[2]);
  for (const [x, y] of [[13, 10], [17, 10], [15, 8], [20, 10]]) stamp(img, ['.aa.', 'abbA'], { a: Go[2], A: Go[3], b: Go[1] }, x, y);
  return done(img);
}
// a rat about its business, nose down, tail out behind
function rat() {
  const img = new Img(26, 12), sh = new Shape(26, 12);
  sh.ell(12, 7, 6.5, 4, 1); sh.poly([[3, 9], [7, 4], [9, 9]], 1); sh.rect(7, 3, 2, 2, 2); sh.rect(8, 10, 2, 2, 3); sh.rect(14, 10, 2, 2, 3);
  render(img, sh, { 1: { R: St, b: 2, mode: 'cylH' }, 2: box(Fb, 1), 3: box(Fb, 1) });
  img.px(6, 6, Dp[0]); img.px(2, 9, Fb[2]);
  ln(img, 18, 9, 21, 10, Fb[1]); ln(img, 21, 10, 24, 9, Fb[1]); ln(img, 24, 9, 25, 7, Fb[1]);
  return done(img);
}
// a skull with the stub of a candle burning on its crown, the wax run down over its brow
function skullCandle() {
  const img = new Img(14, 20); skull(img, 2, 11, Bn, 2, 1);
  const f = candle(img, 5, 12, 4);
  for (const [x, n] of [[4, 3], [8, 2]]) for (let j = 0; j < n; j++) img.px(x, 12 + j, WX[j ? 1 : 2]);
  return { img: done(img), flames: [f] };
}
// a bronze ewer stood in its basin
function ewer() {
  const img = new Img(22, 20), sh = new Shape(22, 20);
  sh.turn(10, [[1, 2], [3, 2], [5, 3], [9, 5], [13, 5.5], [15, 4], [16, 2.5], [17, 3]], 1); sh.poly([[12, 1], [16, 0], [14, 3]], 2); sh.ring(15.5, 8, 2, 3.5, 3, -Math.PI / 2, Math.PI / 2);
  sh.poly([[1, 16], [21, 16], [18, 20], [4, 20]], 4);
  render(img, sh, { 1: cyl(Bz, 4), 2: box(Bz, 4), 3: box(Bz, 4), 4: cyl(Bz, 3) });
  for (let x = 2; x < 20; x++) img.px(x, 16, Bz[x > 12 ? 6 : 5]); for (let x = 7; x < 14; x++) img.px(x, 7, Bz[2]);
  return done(img);
}
// a sack of salt slumped open, its white run out over the tiles
function saltSack() {
  const img = new Img(26, 18), sh = new Shape(26, 18);
  sh.poly([[3, 18], [2, 10], [4, 4], [8, 2], [12, 3], [15, 5], [16, 18]], 1); sh.poly([[5, 4], [8, 0], [12, 1], [14, 5]], 2);
  render(img, sh, { 1: { R: Rg, b: 2, mode: 'cyl', tone: (x, y) => (y === 9 || y === 14 ? -1 : 0) }, 2: box(Rg, 3, { hi: 1 }) });
  for (let x = 6; x < 13; x++) img.px(x, 3, Mb[5]);
  const s = new Shape(26, 18); s.poly([[12, 18], [15, 12], [18, 12], [25, 18]], 1); render(img, s, { 1: box(Mb, 4, { hi: 1, lf: 0 }) });
  return done(img);
}
// a mandrake half pulled from its pot, screaming
function mandrake() {
  const img = new Img(20, 22), sh = new Shape(20, 22);
  sh.poly([[3, 13], [17, 13], [15, 22], [5, 22]], 1); sh.rect(2, 12, 16, 2, 2);
  render(img, sh, { 1: cyl(HP.rust, 1), 2: box(HP.rust, 1) });
  const r = new Shape(20, 22); r.ell(10, 8, 3.5, 4.5, 1); r.line(7, 9, 4, 12, 1, 2); r.line(13, 9, 16, 12, 1, 2); render(img, r, { 1: ball(E.bark, 3) });
  sq(img, 8, 7, Dp[0]); img.px(11, 7, Dp[0]); img.px(12, 7, Dp[0]); img.px(11, 8, Dp[0]); img.px(9, 10, Dp[0]); img.px(10, 10, Dp[0]); img.px(9, 11, Dp[1]); img.px(10, 11, Dp[1]);
  for (const [x, y, k] of [[6, 2, 0], [10, 1, 2], [14, 2, 1], [8, 3, 3], [12, 3, 0]]) leaf(img, x, y, k, Gr, E.leaf, 3);
  return done(img);
}
// a heap of ash raked from the furnace, embers still alive in it
function ashHeap() {
  const img = new Img(28, 10), sh = new Shape(28, 10); sh.poly([[1, 10], [6, 5], [11, 3], [17, 4], [23, 6], [27, 10]], 1);
  render(img, sh, { 1: { R: St, b: 3, mode: 'box', hi: 1, tone: (x, y) => ((hash(x >> 1, y >> 1, 9) < 0.25 && y > 5) ? -1 : 0) } });
  for (const [x, y] of [[8, 7], [15, 6], [20, 8]]) sq(img, x, y, FL[1], FL[2]); sq(img, 12, 4, FL[2], FL[3]);
  const l = new Shape(28, 10); l.rect(17, 4, 9, 3, 1); render(img, l, { 1: cylH(Dp, 1) }); for (let j = 4; j < 7; j++) img.px(25, j, j === 5 ? FL[1] : Dp[3]);
  return { img: done(img), flames: [[13, 5]] };
}
// a three-legged stool knocked over
function stool() {
  const img = new Img(26, 16), sh = new Shape(26, 16);
  sh.line(6, 6, 24, 1, 1, 2); sh.line(6, 9, 25, 9, 1, 2); sh.line(6, 12, 22, 15, 1, 2); sh.ell(5, 9, 3, 7, 2);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 4, { hi: 1 }) });
  for (let y = 3; y < 16; y++) img.px(7, y, Wd[1]); ln(img, 15, 3, 15, 13, Wd[2]);
  return done(img);
}
// an iron drain in the tiles, green welling up through it
function drainGrate() {
  const img = new Img(28, 7);
  for (let x = 2; x < 26; x++) { img.px(x, 5, (x - 2) % 4 < 2 ? Dp[0] : I[x > 18 ? 4 : 3]); img.px(x, 6, I[1]); } for (const x of [1, 26]) { img.px(x, 5, I[3]); img.px(x, 6, I[2]); }
  const o = new Shape(28, 7); o.ell(13, 5, 9, 2.6, 1); for (let x = 0; x < 28; x++) o.set(x, 5, 0), o.set(x, 6, 0); render(img, o, { 1: ball(VG, 2) });
  sq(img, 9, 1, VG[3], VG[4]); stamp(img, ['aA'], { a: VG[3], A: VG[4] }, 17, 2);
  return done(img);
}
// what is left of a homunculus that did not take: a great skull, a few small bones on the stain
function smallBones() {
  const img = new Img(26, 10);
  for (let x = 2; x < 25; x++) img.px(x, 9, GG[x > 8 && x < 18 ? 1 : 0]);
  skull(img, 2, 2, Bn, 2, 0); bone(img, 12, 7, 18, 6, Bn, 2); bone(img, 16, 8, 23, 8, Bn, 1);
  for (let k = 0; k < 3; k++) { ln(img, 10 + k * 2, 8, 11 + k * 2, 5, Bn[2]); }
  return done(img);
}
// a kneeler of the choir, its red cushion worn by knees
function kneeler() {
  const img = new Img(30, 14), sh = new Shape(30, 14); sh.rect(1, 7, 28, 5, 1); sh.rect(2, 12, 3, 2, 1); sh.rect(25, 12, 3, 2, 1); sh.rect(2, 3, 26, 4, 2);
  render(img, sh, { 1: box(Wd, 3), 2: { R: Cp, b: 1, mode: 'cylH', tone: (x) => (x % 6 === 0 ? -1 : 0) } });
  for (let x = 3; x < 27; x++) img.px(x, 8, Go[1]); for (const x of [8, 20]) { img.px(x, 9, Go[2]); img.px(x + 1, 9, Go[3]); }
  return done(img);
}
// a physician's bag stood open, the shears and a bottle's neck standing out of it
function doctorBag() {
  const img = new Img(26, 18), sh = new Shape(26, 18);
  sh.poly([[2, 18], [1, 10], [4, 6], [22, 6], [25, 10], [24, 18]], 1); sh.rect(3, 5, 20, 2, 2); sh.ring(13, 5, 3, 5, 3, -Math.PI, 0);
  render(img, sh, { 1: { R: Lt, b: 1, mode: 'cyl', tone: (x, y) => (y === 11 ? -1 : 0) }, 2: box(Bz, 4), 3: box(Lt, 2) });
  sq(img, 12, 9, Bz[4], Bz[5]);
  ln(img, 6, 5, 4, 0, I[4]); ln(img, 7, 5, 9, 0, I[3]); sq(img, 3, 0, I[2]); sq(img, 9, 0, I[3]);
  glassVessel(img, 19, [[0, 1], [3, 1], [4, 2], [6, 2]], null, 99, { hl: false }); img.px(18, 0, Wd[3]); img.px(19, 0, Wd[4]);
  return done(img);
}
// loose bricks come out of the wall: two whole, one broken across
function bricks() {
  const img = new Img(28, 12);
  const brick = (x, y, w, h, b, brk) => { const sh = new Shape(28, 12); if (brk) sh.poly([[x, y], [x + w - 2, y], [x + w, y + 2], [x + w - 1, y + h], [x, y + h]], 1); else sh.rect(x, y, w, h, 1); render(img, sh, { 1: box(Hh, b) }); };
  brick(1, 7, 11, 5, 3); brick(12, 8, 11, 4, 3); brick(6, 3, 9, 4, 4, true); brick(22, 9, 5, 3, 2, true);
  for (const [x, y] of [[4, 9], [16, 10]]) sq(img, x, y, Hh[2]);
  return done(img);
}
// a length of chain let fall in a heap
function chainCoil() {
  const img = new Img(28, 9);
  const link = (x, y, flatOn) => { if (flatOn) stamp(img, ['.ab.', 'a..b', '.cb.'], { a: I[2], b: I[4], c: I[1] }, x, y); else stamp(img, ['ab', 'ab', 'cb'], { a: I[2], b: I[3], c: I[1] }, x, y); };
  for (let k = 0; k < 4; k++) link(2 + k * 5, 6, true), link(5 + k * 5, 6, false); for (let k = 0; k < 3; k++) link(5 + k * 5, 3, true), link(8 + k * 5, 3, false); link(10, 0, true);
  for (let k = 0; k < 2; k++) link(22 + k * 3, 6, k % 2 === 0);
  return done(img);
}
// a toad squatting, warted, a gold eye
function toad() {
  const img = new Img(18, 11), sh = new Shape(18, 11);
  sh.ell(9, 7, 7, 4, 1); sh.ell(5, 5, 3.5, 3, 1); sh.rect(2, 9, 3, 2, 2); sh.rect(12, 9, 4, 2, 2);
  render(img, sh, { 1: { R: Gr, b: 2, mode: 'cylH' }, 2: box(Gr, 2) });
  sq(img, 4, 3, Go[3], Dp[0]); for (let x = 1; x < 6; x++) img.px(x, 7, Gr[1]);
  for (const [x, y] of [[9, 4], [13, 5], [11, 7]]) img.px(x, y, Gr[4]), img.px(x + 1, y, Gr[4]);
  return done(img);
}
// split logs for the furnace, bound with a cord, their ends to the light
function logs() {
  const img = new Img(30, 14);
  for (const [y, x0, w] of [[8, 1, 26], [8, 7, 0], [3, 4, 24]]) { if (!w) continue; for (const dy of [0, 0]) { const sh = new Shape(30, 14); sh.rect(x0, y + dy, w, 5, 1); render(img, sh, { 1: { R: E.bark, b: 3, mode: 'cylH', tone: (x) => ((x * 7) % 9 === 0 ? -1 : 0) } }); } }
  for (const [x, y] of [[26, 8], [27, 3]]) { const sh = new Shape(30, 14); sh.ell(x + 1, y + 2.5, 2, 2.5, 1); render(img, sh, { 1: box(Wd, 4, { hi: 1 }) }); img.px(x + 1, y + 2, Wd[2]); }
  for (let y = 2; y < 14; y++) { img.px(13, y, Rg[2]); img.px(14, y, Rg[3]); }
  return done(img);
}
// a rack of test tubes, five liquids
function testTubes() {
  const img = new Img(24, 18);
  [[GG, 4], [GR, 6], [VG, 3], [GL, 5], [Go, 7]].forEach(([R, top], k) => { const x = 4 + k * 4; for (let y = 1; y < 17; y++) { const liq = y >= top + 3; img.px(x, y, liq ? idx(R, 1) : GL[1]); img.px(x + 1, y, liq ? idx(R, 2) : GL[3]); } img.px(x, 17, liq0(R)); img.px(x + 1, 17, liq0(R)); });
  const sh = new Shape(24, 18); sh.rect(1, 6, 22, 2, 1); sh.rect(1, 14, 22, 2, 1); sh.rect(1, 6, 2, 12, 2); sh.rect(21, 6, 2, 12, 2); render(img, sh, { 1: box(Wd, 4), 2: box(Wd, 3) });
  return done(img);
}
const liq0 = (R) => idx(R, 0);
// eggs for the work in a basket of straw
function eggBasket() {
  const img = new Img(22, 14);
  for (const [x, y] of [[5, 4], [10, 3], [15, 4], [8, 5], [13, 5]]) sphere(img, x + 0.5, y + 1, 2.6, WX, 1, { ry: 3.2 });
  const sh = new Shape(22, 14); sh.poly([[1, 6], [21, 6], [18, 14], [4, 14]], 1); render(img, sh, { 1: { R: Rg, b: 2, mode: 'cyl', tone: (x, y) => (((x >> 1) + (y >> 1)) % 2 ? -1 : 0) } });
  for (let x = 1; x < 21; x++) img.px(x, 6, Rg[3]);
  return done(img);
}
// the black cat asleep, curled nose to tail
function cat() {
  const img = new Img(24, 14), sh = new Shape(24, 14);
  sh.ell(12, 9, 10, 5, 1); sh.ell(6, 7, 4, 3.5, 2); sh.poly([[3, 5], [4, 1], [6, 4]], 2); sh.poly([[7, 4], [9, 1], [10, 5]], 2);
  render(img, sh, { 1: { R: Dp, b: 2, mode: 'cylH' }, 2: ball(Dp, 2) });
  for (let x = 4; x < 21; x++) img.px(x, 12, Dp[0]); ln(img, 21, 10, 14, 12, Dp[4]); ln(img, 14, 12, 8, 12, Dp[4]);
  img.px(5, 7, Dp[0]); img.px(6, 7, Dp[0]); img.px(8, 7, Dp[0]); img.px(9, 7, Dp[0]);
  return done(img);
}
// quicksilver run out on the tiles in beads
function quicksilver() {
  const img = new Img(26, 6);
  for (const [cx, rx, ry] of [[6, 5, 2], [14, 2, 1.5], [19, 3, 2], [24, 1.5, 1]]) for (let y = 0; y < 6; y++) for (let x = 0; x < 26; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - (6 - ry)) / ry; if (u * u + v * v > 1 || y > 5) continue; img.px(x, y, v < -0.3 ? St[u > 0 ? 7 : 6] : v > 0.4 ? St[3] : St[5]); }
  return done(img);
}
// two jugs of stoneware, a tall one corked
function jugs() {
  const img = new Img(26, 20), sh = new Shape(26, 20);
  sh.turn(8, [[2, 2], [4, 2.5], [8, 6], [14, 6.5], [18, 5], [20, 5]], 1); sh.ring(13, 7, 1.5, 3, 3, -Math.PI / 2, Math.PI / 2);
  sh.turn(19, [[8, 2], [10, 2.5], [13, 5.5], [18, 5.5], [20, 4.5]], 2); sh.ring(14, 13, 1.5, 3, 4, Math.PI / 2, Math.PI * 1.5);
  render(img, sh, { 1: cyl(Ea, 4), 2: cyl(St, 4), 3: box(Ea, 4), 4: box(St, 4) });
  for (let x = 6; x < 11; x++) { img.px(x, 1, Wd[3]); img.px(x, 0, Wd[4]); } for (let x = 3; x < 14; x++) over(img, x, 8, Ea[2]);
  for (let x = 15; x < 24; x++) over(img, x, 13, E.ice[2]);
  return done(img);
}

// ================================================================ the front layer: high under the vault, short
// mushrooms strung to dry, sagging between two hooks
function mushrooms() {
  const img = new Img(32, 18), flames = [];
  const y = (x) => 2 + Math.round(Math.sin(Math.PI * x / 31) * 6);
  for (let x = 0; x < 32; x++) img.px(x, y(x), Rg[x % 2 ? 2 : 3]); sq(img, 0, 0, I[3]); sq(img, 30, 0, I[3]);
  for (const [x, w] of [[5, 3], [11, 4], [17, 3], [23, 4]]) { const yy = y(x); for (let j = 1; j < 4; j++) img.px(x, yy + j, WX[0]); const sh = new Shape(32, 18); sh.ell(x + 0.5, yy + 5, w, 2.5, 1); for (let xx = 0; xx < 32; xx++) sh.set(xx, yy + 3, 0); render(img, sh, { 1: ball(Ea, 4) }); for (let i = -w + 1; i < w; i++) over(img, x + i, yy + 7, WX[0]); }
  return done(img);
}
// crystals of quartz and amethyst hung on cords to take the light
function crystals() {
  const img = new Img(20, 24);
  for (let x = 0; x < 20; x++) img.px(x, 1, Bz[x > 16 ? 5 : 4]), img.px(x, 2, Bz[2]);
  [[4, 9, E.glassV], [10, 15, GL], [16, 7, E.glassV]].forEach(([x, len, R]) => { for (let y = 3; y < len; y++) img.px(x, y, Rg[2]);
    stamp(img, ['.ab.', 'abcc', 'abcc', 'abcc', '.bc.', '.b..'], { a: idx(R, 1), b: idx(R, 2), c: idx(R, 4) }, x - 1, len); });
  return done(img);
}
// a boss of the vault carved as a singing face in a wreath of leaves
function vaultBoss() {
  const img = new Img(22, 20), sh = new Shape(22, 20); sh.rect(2, 0, 18, 3, 1); sh.ell(11, 9, 9, 9, 2); sh.ell(11, 10, 5, 6.5, 3);
  render(img, sh, { 1: box(Hh, 3), 2: { R: Hh, b: 3, mode: 'ball', tone: (x, y) => ((Math.atan2(y - 9, x - 11) * 3 | 0) % 2 ? -1 : 0) }, 3: ball(Hh, 5) });
  for (const x of [8, 13]) { img.px(x, 8, Hh[2]); img.px(x + 1, 8, Hh[2]); img.px(x, 7, Hh[6]); img.px(x + 1, 7, Hh[6]); }
  img.px(11, 10, Hh[3]); for (let j = 0; j < 3; j++) { img.px(10, 12 + j, Dp[1]); img.px(11, 12 + j, Dp[1]); } img.px(10, 12, Hh[3]); img.px(11, 12, Hh[3]);
  return done(img);
}
// gourds dried for flasks, hung by their necks
function gourds() {
  const img = new Img(26, 22);
  for (let x = 0; x < 26; x++) img.px(x, 1, Wd[x > 22 ? 5 : 4]), img.px(x, 2, Wd[2]);
  for (const [x, len, s] of [[6, 4, 1], [18, 2, 0.8]]) { for (let y = 3; y < 3 + len; y++) img.px(x, y, Rg[2]); const sh = new Shape(26, 22); const y0 = 3 + len; sh.turn(x, [[y0, 1.2], [y0 + 2, 2.2 * s], [y0 + 4, 2.4 * s], [y0 + 5, 2 * s], [y0 + 7, 4.2 * s], [y0 + 10, 5 * s], [y0 + 13, 4 * s], [y0 + 14, 2 * s]], 1); render(img, sh, { 1: ball(Rg, 2) }); }
  return done(img);
}
// bats roosting under the vault, wrapped in their wings
function bats() {
  const img = new Img(30, 14);
  for (const [x, h] of [[5, 11], [15, 9], [24, 12]]) { const sh = new Shape(30, 14); sh.rect(x - 1, 0, 2, 2, 2); sh.ell(x, 2 + h / 2, 3, h / 2, 1); render(img, sh, { 1: { R: Dp, b: 2, mode: 'cyl' }, 2: box(I, 2) });
    img.px(x - 2, 2 + h, Dp[2]); img.px(x + 1, 2 + h, Dp[2]); img.px(x - 1, h, Fb[1]); img.px(x, h, Fb[1]); ln(img, x, 4, x, h - 2, Dp[1]); }
  return done(img);
}
// talismans of the seven metals on a sagging cord
function talismans() {
  const img = new Img(32, 18); const y = (x) => 1 + Math.round(Math.sin(Math.PI * x / 31) * 5);
  for (let x = 0; x < 32; x++) img.px(x, y(x), Rg[x % 2 ? 2 : 3]);
  [[5, Go, 2], [11, St, 4], [16, VG, 2], [21, I, 3], [27, Bz, 4]].forEach(([x, R, b], k) => { const yy = y(x) + 2 + (k % 2) * 2; img.px(x, yy - 1, Rg[2]); img.px(x, yy, Rg[2]);
    for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const d = Math.hypot(i - 2, j - 2); if (d > 2.5) continue; img.px(x - 2 + i, yy + 1 + j, idx(R, b + (i - j > 1 ? 1 : i - j < -1 ? -1 : 0))); } img.px(x, yy + 3, idx(R, b - 2)); });
  return done(img);
}
// a spider let down on its thread
function spider() {
  const img = new Img(12, 22); for (let y = 0; y < 13; y++) img.px(6, y, St[4]);
  stamp(img, ['k..aa..k', '.k.aA.k.', 'kkkbbkkk', '..bbbb..', 'kkbbBbkk', '.k.bb.k.', 'k......k'], { a: Dp[3], A: Dp[4], b: Dp[2], B: Dp[4], k: Dp[1] }, 2, 13);
  return done(img);
}
// a three-wicked oil lamp of bronze on its chains
function oilLamp() {
  const img = new Img(26, 22); chainS(img, 13, 0, 5, 13, Bz, 0); chainS(img, 13, 0, 21, 13, Bz, 0);
  const sh = new Shape(26, 22); sh.poly([[3, 14], [23, 14], [21, 18], [5, 18]], 1); sh.poly([[0, 13], [4, 14], [4, 16], [1, 15]], 2); sh.poly([[26, 13], [22, 14], [22, 16], [25, 15]], 2); sh.rect(11, 18, 4, 3, 2); sh.rect(11, 12, 4, 2, 2);
  render(img, sh, { 1: cyl(Bz, 3), 2: box(Bz, 4) });
  for (let x = 4; x < 22; x++) img.px(x, 14, Bz[x > 15 ? 6 : 5]);
  return { img: done(img), flames: [[1, 13], [24, 13]] };
}

export const MORE2 = [
  { k: 'screwPress', at: 'floor', paint: screwPress, weight: 0.8 },
  { k: 'hourglass', at: 'floor', paint: hourglass, weight: 0.9 },
  { k: 'armillary', at: 'floor', paint: armillary, weight: 0.9 },
  { k: 'skeleton', at: 'floor', paint: skeleton, weight: 0.8 },
  { k: 'musicStand', at: 'floor', paint: musicStand, weight: 0.9 },
  { k: 'desk', at: 'floor', paint: desk, weight: 0.8 },
  { k: 'cask', at: 'floor', paint: cask, weight: 0.8 },
  { k: 'grindstone', at: 'floor', paint: grindstone, weight: 0.7 },
  { k: 'owl', at: 'floor', paint: owl, weight: 0.9 },
  { k: 'dissectTable', at: 'floor', paint: dissectTable, weight: 0.7 },
  { k: 'bottleRack', at: 'floor', paint: bottleRack, weight: 0.8 },
  { k: 'bust', at: 'floor', paint: bust, weight: 0.8 },
  { k: 'boiler', at: 'floor', paint: boiler, weight: 0.7 },
  { k: 'chair', at: 'floor', paint: chair, weight: 0.8 },
  { k: 'scrollChart', at: 'wall', paint: scrollChart, lift: [3, 5], weight: 1 },
  { k: 'toolRack', at: 'wall', paint: toolRack, lift: [2, 4], weight: 0.9 },
  { k: 'ramSkull', at: 'wall', paint: ramSkull, lift: [3, 5], weight: 0.9 },
  { k: 'wallBell', at: 'wall', paint: wallBell, lift: [2, 4], weight: 1 },
  { k: 'portrait', at: 'wall', paint: portrait, lift: [3, 5], weight: 0.9 },
  { k: 'pinnedCase', at: 'wall', paint: pinnedCase, lift: [3, 5], weight: 0.9 },
  { k: 'voiceHorns', at: 'wall', paint: voiceHorns, lift: [2, 4], weight: 1 },
  { k: 'apronHooks', at: 'wall', paint: apronHooks, lift: [2, 3], weight: 0.9 },
  { k: 'faceCasts', at: 'wall', paint: faceCasts, lift: [3, 5], weight: 1 },
  { k: 'chandelier', at: 'ceil', paint: chandelier, weight: 1 },
  { k: 'hangingCage', at: 'ceil', paint: hangingCage, weight: 1.1 },
  { k: 'censer', at: 'ceil', paint: censer, weight: 0.9 },
  { k: 'blockTackle', at: 'ceil', paint: blockTackle, weight: 0.9 },
  { k: 'banner', at: 'ceil', paint: banner, weight: 1 },
  { k: 'pufferfish', at: 'ceil', paint: pufferfish, weight: 0.9 },
  { k: 'planetMobile', at: 'ceil', paint: planetMobile, weight: 1 },
  { k: 'scrolls', at: 'floor', layer: 'front', paint: scrolls },
  { k: 'coinPurse', at: 'floor', layer: 'front', paint: coinPurse, weight: 0.7 },
  { k: 'rat', at: 'floor', layer: 'front', paint: rat, weight: 0.9 },
  { k: 'skullCandle', at: 'floor', layer: 'front', paint: skullCandle, weight: 0.8 },
  { k: 'ewer', at: 'floor', layer: 'front', paint: ewer, weight: 0.8 },
  { k: 'saltSack', at: 'floor', layer: 'front', paint: saltSack, weight: 0.9 },
  { k: 'mandrake', at: 'floor', layer: 'front', paint: mandrake, weight: 1 },
  { k: 'ashHeap', at: 'floor', layer: 'front', paint: ashHeap, weight: 0.8 },
  { k: 'stool', at: 'floor', layer: 'front', paint: stool, weight: 0.8 },
  { k: 'drainGrate', at: 'floor', layer: 'front', paint: drainGrate, weight: 0.9 },
  { k: 'smallBones', at: 'floor', layer: 'front', paint: smallBones, weight: 0.9 },
  { k: 'kneeler', at: 'floor', layer: 'front', paint: kneeler, weight: 0.9 },
  { k: 'doctorBag', at: 'floor', layer: 'front', paint: doctorBag, weight: 0.8 },
  { k: 'bricks', at: 'floor', layer: 'front', paint: bricks, weight: 0.8 },
  { k: 'chainCoil', at: 'floor', layer: 'front', paint: chainCoil, weight: 0.8 },
  { k: 'toad', at: 'floor', layer: 'front', paint: toad, weight: 0.9 },
  { k: 'logs', at: 'floor', layer: 'front', paint: logs, weight: 0.8 },
  { k: 'testTubes', at: 'floor', layer: 'front', paint: testTubes, weight: 0.9 },
  { k: 'eggBasket', at: 'floor', layer: 'front', paint: eggBasket, weight: 0.8 },
  { k: 'cat', at: 'floor', layer: 'front', paint: cat, weight: 1 },
  { k: 'quicksilver', at: 'floor', layer: 'front', paint: quicksilver, weight: 0.8 },
  { k: 'jugs', at: 'floor', layer: 'front', paint: jugs, weight: 0.8 },
  { k: 'mushrooms', at: 'ceil', layer: 'front', paint: mushrooms, weight: 1 },
  { k: 'crystals', at: 'ceil', layer: 'front', paint: crystals, weight: 1 },
  { k: 'vaultBoss', at: 'ceil', layer: 'front', paint: vaultBoss, weight: 1 },
  { k: 'gourds', at: 'ceil', layer: 'front', paint: gourds, weight: 0.9 },
  { k: 'bats', at: 'ceil', layer: 'front', paint: bats, weight: 1 },
  { k: 'talismans', at: 'ceil', layer: 'front', paint: talismans, weight: 0.9 },
  { k: 'spider', at: 'ceil', layer: 'front', paint: spider, weight: 0.8 },
  { k: 'oilLamp', at: 'ceil', layer: 'front', paint: oilLamp, weight: 1 },
];
