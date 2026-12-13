// The Alchemist's Laboratory's props: glass and copper, fire and its tools. Specimen jars and carboys, retorts on
// their stands, a small furnace and its bellows, crucibles, scales, a grimoire, chalked circles on the soot-dark
// brick, a stuffed crocodile hung from the vault. Bronze and verdigris (E.bronze, E.verdigris), glass, iron, oak.
// One light, upper right, as the tileset.
import { decoPack } from './_kit.mjs';
import { MORE } from './_lab_more.mjs';
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, planks, flatBook, glassVessel, idx, E, Z, HP, lerp, hash, archD } from './_brush.mjs';

const Bz = E.bronze, VG = [E.verdigris[0], HP.verdigris[0], E.verdigris[2], HP.verdigris[1], HP.verdigris[2]], GL = E.glass, GR = E.glassR, GG = E.glassG, I = E.iron, Wd = E.wood, Hh = E.hall, WX = E.wax, B = Z.bone, FL = E.flame, Rg = Z.ragB, OL = Bz[0];
const done = (img) => outline(img, OL);

// a specimen jar on a stool: something pale curled in the green
function specimenJar() {
  const img = new Img(22, 38); const sh = new Shape(22, 38); sh.rect(3, 30, 16, 2, 1); sh.rect(4, 32, 2, 6, 1); sh.rect(16, 32, 2, 6, 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' } });
  glassVessel(img, 11, [[4, 6], [6, 8], [27, 8], [30, 7]], VG, 9, { lb: 2 });
  const c = new Shape(22, 38); c.ell(11, 19, 4, 5, 1); c.ell(9, 13, 2.5, 2.5, 1); c.curve([[14, 22], [16, 25], [13, 27]], 1, 2); render(img, c, { 1: { R: Z.fleshB, b: 2, mode: 'ball' } });
  img.px(8, 13, E.deep[0]); for (let x = 4; x < 18; x++) { img.px(x, 3, Bz[x > 12 ? 5 : 4]); img.px(x, 4, Bz[2]); } for (let x = 5; x < 17; x++) img.px(x, 9, VG[4]);
  return done(img);
}
// three jars of things in spirit, of three sizes
function jarCluster() {
  const img = new Img(34, 28);
  glassVessel(img, 7, [[8, 4], [10, 5], [26, 5], [28, 4]], GG, 13, { lb: 1 }); glassVessel(img, 18, [[2, 5], [4, 6.5], [26, 6.5], [28, 5]], VG, 8, { lb: 1 }); glassVessel(img, 29, [[14, 3], [16, 4], [27, 4], [28, 3]], GR, 18, { lb: 1 });
  for (const [x0, x1, y] of [[3, 11, 7], [12, 24, 1], [26, 32, 13]]) for (let x = x0; x < x1; x++) { img.px(x, y, Bz[x > (x0 + x1) / 2 ? 5 : 3]); }
  sphere(img, 18, 15, 3, Z.fleshB, 2); img.px(17, 15, E.deep[0]); img.px(19, 15, E.deep[0]); for (let k = 0; k < 4; k++) img.px(16 + k, 20 + (k % 2), Z.fleshB[1]);
  for (let k = 0; k < 3; k++) { img.px(6 + k, 19 + k * 2, GG[4]); img.px(28, 21 + k, GR[3]); }
  return done(img);
}
// a retort on a ring stand over a spirit lamp, burning
function retortStand() {
  const img = new Img(34, 36), sh = new Shape(34, 36); sh.rect(2, 33, 14, 3, 1); sh.rect(4, 6, 2, 27, 1); sh.rect(5, 18, 12, 1, 1); sh.ring(11, 18, 4, 5, 1, 0, Math.PI);
  render(img, sh, { 1: { R: I, b: 3, mode: 'box' } });
  const r = new Shape(34, 36); r.ell(11, 15, 5, 5, 1); r.line(14, 11, 30, 22, 1, 2); render(img, r, { 1: { R: GL, b: 2, mode: 'ball' } }); for (let y = 15; y < 20; y++) for (let x = 7; x < 16; x++) if (img.get(x, y) === GL[2] || img.get(x, y) === GL[1] || img.get(x, y) === GL[3]) img.px(x, y, GR[y > 17 ? 2 : 3]);
  img.px(13, 12, GL[5]); glassVessel(img, 30, [[22, 2], [24, 3.5], [33, 3.5], [36, 2]], GR, 30, { lb: 1, hl: false });
  const l = new Shape(34, 36); l.ell(11, 32, 3, 2, 1); l.rect(10, 29, 2, 2, 2); render(img, l, { 1: { R: GL, b: 3, mode: 'ball' }, 2: { R: Bz, b: 4, mode: 'box' } });
  return { img: done(img), flames: [[11, 29]] };
}
// a small furnace of brick, its fire showing, a bellows at its side
function furnace() {
  const img = new Img(40, 44), sh = new Shape(40, 44); sh.rect(4, 12, 24, 32, 1); sh.rect(2, 10, 28, 3, 2); sh.rect(11, 0, 10, 10, 3); sh.rect(10, 0, 12, 2, 2);
  render(img, sh, { 1: { R: Hh, b: 3, mode: 'box' }, 2: { R: Hh, b: 4, mode: 'box' }, 3: { R: Hh, b: 2, mode: 'box' } });
  for (let y = 13; y < 43; y++) for (let x = 4; x < 28; x++) if ((y - 13) % 5 === 4 || (x + (Math.floor((y - 13) / 5) % 2) * 4) % 8 === 0) img.px(x, y, Hh[2]);
  for (let y = 26; y < 40; y++) for (let x = 9; x < 23; x++) { const d = archD(x, y, 16, 40, 12, 12, 0.5); if (d <= 0) img.px(x, y, d > -1.2 ? FL[0] : y > 36 ? FL[3] : y > 32 ? FL[2] : FL[1]); }
  for (let x = 9; x < 23; x++) img.px(x, 40, I[3]); for (const [x, y] of [[12, 37], [15, 36], [19, 37]]) { img.px(x, y, FL[4]); img.px(x + 1, y, FL[3]); }
  const b = new Shape(40, 44); b.poly([[29, 33], [37, 30], [39, 34], [37, 38], [29, 37]], 1); b.rect(26, 34, 4, 2, 2); b.rect(37, 33, 3, 2, 3); render(img, b, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Bz, b: 4, mode: 'box' }, 3: { R: Wd, b: 4, mode: 'box' } });
  for (let x = 30; x < 37; x += 2) img.px(x, 34, E.earth[3]);
  return { img: done(img), flames: [[14, 34], [18, 35]] };
}
// a great pair of bellows on its frame
function bellows() {
  const img = new Img(36, 24), sh = new Shape(36, 24); sh.rect(2, 18, 30, 3, 1); sh.rect(4, 21, 3, 3, 1); sh.rect(27, 21, 3, 3, 1);
  sh.poly([[4, 10], [24, 6], [30, 12], [24, 17], [4, 16]], 2); sh.poly([[30, 11], [36, 11], [36, 13], [30, 13]], 3); sh.rect(0, 9, 5, 2, 1);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: E.earth, b: 4, mode: 'cylH' }, 3: { R: Bz, b: 4, mode: 'box' } });
  for (const x of [9, 14, 19]) for (let y = 9; y < 17; y++) if (img.get(x, y) >>> 24) img.px(x, y, E.earth[2]); for (let x = 4; x < 24; x++) img.px(x, 9 - Math.round((x - 4) * 0.15), Wd[4]);
  return done(img);
}
// a crucible on a tripod over a pan of coals, the tongs left in it
function crucible() {
  const img = new Img(26, 30), sh = new Shape(26, 30); sh.line(6, 29, 9, 18, 1, 2); sh.line(19, 29, 16, 18, 1, 2); sh.rect(6, 17, 14, 2, 1); sh.poly([[7, 24], [19, 24], [17, 28], [9, 28]], 2);
  sh.poly([[8, 8], [17, 8], [15, 17], [10, 17]], 3); sh.line(17, 9, 24, 1, 4, 1); sh.line(18, 10, 25, 3, 4, 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 3, mode: 'cylH' }, 3: { R: Hh, b: 4, mode: 'cyl' }, 4: { R: I, b: 4, mode: 'box' } });
  for (let x = 9; x < 17; x++) img.px(x, 8, FL[x % 3 ? 3 : 4]); for (let x = 8; x < 19; x++) img.px(x, 24, FL[x % 3 ? 1 : 2]); return { img: done(img), flames: [[13, 24]] };
}
// a brass balance on a little table, a weight in one pan
function balance() {
  const img = new Img(32, 40), sh = new Shape(32, 40); sh.rect(2, 26, 28, 3, 1); sh.rect(4, 29, 2, 11, 1); sh.rect(26, 29, 2, 11, 1);
  sh.rect(15, 6, 2, 20, 2); sh.rect(12, 24, 8, 2, 2); sh.rect(4, 7, 24, 1, 2); sh.ell(16, 5, 2, 2, 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Bz, b: 4, mode: 'box' } });
  for (const [x, y] of [[5, 18], [27, 16]]) { cord(img, x - 3, y, x, 8, Bz, 3); cord(img, x + 3, y, x, 8, Bz, 3); for (let i = -4; i <= 4; i++) img.px(x + i, y + (Math.abs(i) > 3 ? 0 : 1), Bz[i > 0 ? 5 : 3]); }
  stamp(img, ['.a.', 'aAa'], { a: I[3], A: I[4] }, 26, 14); stamp(img, ['ab', 'cb'], { a: GG[3], b: GG[2], c: GG[1] }, 4, 16);
  return done(img);
}
// a grimoire on a stand, chained; a skull with its candle beside
function grimoire() {
  const img = new Img(26, 42), sh = new Shape(26, 42); sh.turn(9, [[12, 1.5], [36, 2], [38, 5], [42, 6]], 1); sh.poly([[1, 10], [17, 6], [18, 9], [2, 13]], 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: Wd, b: 3, mode: 'box', hi: 1 } });
  stamp(img, ['.....kkkk', '..kkkWWWk', 'kkWWWWWWk', 'kWWWWWkk.', 'kkkkkk...'], { k: E.carpet[1], W: WX[1] }, 3, 2); for (const [x, y] of [[6, 5], [8, 4], [11, 4], [13, 3]]) img.px(x, y, E.carpet[2]);
  chainS(img, 10, 13, 22, 30, I, 3);
  stamp(img, ['.xxxxx.', 'xxxxxXX', 'xkkxkkX', 'xkkxkkX', '.xxkxX.', '.xxxxx.'], { x: B[2], X: B[3], k: E.deep[0] }, 17, 36);
  const f = candle(img, 19, 36, 4); return { img: done(img), flames: [f] };
}
// a carboy in a cage of wicker
function carboy() {
  const img = new Img(22, 30); glassVessel(img, 11, [[1, 2], [5, 2.5], [8, 8], [24, 9], [29, 7]], E.water, 12, { lb: 2 });
  for (let y = 14; y < 30; y++) for (let x = 2; x < 20; x++) if (img.a(x, y) && ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0)) img.px(x, y, Wd[(x > 12 ? 4 : 3)]);
  for (let x = 2; x < 20; x++) { img.px(x, 14, Wd[4]); img.px(x, 29, Wd[2]); } for (let x = 9; x < 13; x++) img.px(x, 0, Wd[3]);
  return done(img);
}
// a great stone mortar and its pestle
function mortar() {
  const img = new Img(22, 22), sh = new Shape(22, 22); sh.poly([[2, 9], [20, 9], [18, 18], [15, 20], [7, 20], [4, 18]], 1); sh.rect(5, 20, 12, 2, 2); sh.line(13, 10, 18, 0, 3, 3);
  render(img, sh, { 1: { R: E.stone, b: 4, mode: 'cyl' }, 2: { R: E.stone, b: 3, mode: 'box' }, 3: { R: Wd, b: 3, mode: 'box' } }); for (let x = 3; x < 19; x++) img.px(x, 9, E.stone[2]); for (let x = 5; x < 12; x++) img.px(x, 10, VG[2]);
  return done(img);
}
// a homunculus in its flask, on a gilt pedestal
function homunculus() {
  const img = new Img(26, 48), sh = new Shape(26, 48); sh.turn(13, [[38, 4], [40, 6], [44, 8], [48, 8]], 1); render(img, sh, { 1: { R: E.gold, b: 2, mode: 'cyl' } });
  glassVessel(img, 13, [[0, 2], [6, 2.5], [10, 6], [16, 10], [30, 10], [36, 6], [38, 5]], GR, 22, { lb: 0, hy: 12 });
  const c = new Shape(26, 48); c.ell(13, 23, 2.5, 2.5, 1); c.poly([[11, 25], [15, 25], [16, 31], [10, 31]], 1); c.line(10, 27, 8, 29, 1, 1); c.line(16, 27, 18, 25, 1, 1); c.rect(11, 31, 1, 4, 1); c.rect(14, 31, 1, 4, 1);
  render(img, c, { 1: { R: Z.fleshB, b: 2, mode: 'box' } }); img.px(12, 23, GR[0]); img.px(14, 23, GR[0]);
  for (let x = 11; x < 16; x++) img.px(x, 0, Bz[4]); return done(img);
}
// a chest of drawers for the reagents, every drawer labelled
function reagentChest() {
  const img = new Img(32, 38), sh = new Shape(32, 38); sh.rect(1, 2, 30, 32, 1); sh.rect(0, 0, 32, 2, 2); sh.rect(2, 34, 3, 4, 1); sh.rect(27, 34, 3, 4, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 4, mode: 'box' } });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = 3 + c * 9, y = 4 + r * 7.5 | 0; for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) img.px(x + i, y + j, idx(Wd, 3 + (j === 0 ? 1 : 0) - (j === 5 || i === 0 ? 1 : 0))); for (let i = 2; i < 6; i++) img.px(x + i, y + 2, WX[0]); img.px(x + 3, y + 4, Bz[5]); img.px(x + 4, y + 4, Bz[4]); }
  const f = new Shape(32, 38); f.ell(8, -1, 3, 3, 1); render(img, f, { 1: { R: GG, b: 2, mode: 'ball' } });
  return done(img);
}
// a crystal ball held in a bronze claw
function crystal() {
  const img = new Img(18, 28), sh = new Shape(18, 28); sh.turn(9, [[16, 2], [22, 2], [25, 6], [28, 7]], 1); render(img, sh, { 1: { R: Bz, b: 3, mode: 'cyl' } });
  sphere(img, 9, 9, 7, Z.shroud, 2); for (const [x, y] of [[11, 5], [12, 5], [12, 6]]) img.px(x, y, E.ice[6]); for (let k = 0; k < 5; k++) img.px(6 + k, 10 + (k % 2), E.glassV[3]);
  for (const s of [-1, 1]) for (let k = 0; k < 6; k++) img.px(9 + s * (5 - Math.floor(k / 2)), 16 - k, Bz[s > 0 ? 5 : 3]);
  return done(img);
}
// a slate of chalked working, a circle, a triangle, sums
function slate() {
  const img = new Img(38, 30), sh = new Shape(38, 30); sh.rect(0, 0, 38, 30, 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' } });
  for (let y = 3; y < 27; y++) for (let x = 3; x < 35; x++) img.px(x, y, E.deep[2]); const C = E.stone[6];
  for (let a = 0; a < 50; a++) { const t = (a / 50) * Math.PI * 2; img.px(Math.round(13 + Math.cos(t) * 8), Math.round(15 + Math.sin(t) * 8), C); }
  for (const [a, b, c, d] of [[13, 7, 6, 19], [6, 19, 20, 19], [20, 19, 13, 7]]) for (let k = 0; k <= 14; k++) img.px(Math.round(lerp(a, c, k / 14)), Math.round(lerp(b, d, k / 14)), C);
  for (let r = 0; r < 4; r++) for (let x = 25; x < 33; x++) if ((x + r * 3) % 4 !== 0) img.px(x, 7 + r * 4, E.stone[5]);
  return done(img);
}
// a circle of transmutation chalked straight onto the brick
function chalkCircle() {
  const img = new Img(36, 36), C = E.stone[5], D = E.stone[4];
  for (const r of [16, 13]) for (let a = 0; a < 140; a++) { const t = (a / 140) * Math.PI * 2; img.px(Math.round(18 + Math.cos(t) * r), Math.round(18 + Math.sin(t) * r), r === 16 ? C : D); }
  const P = [0, 1, 2, 3, 4].map((k) => [18 + Math.cos(-Math.PI / 2 + (k * 4 * Math.PI) / 5) * 13, 18 + Math.sin(-Math.PI / 2 + (k * 4 * Math.PI) / 5) * 13]);
  for (let k = 0; k < 5; k++) { const [a, b] = P[k], [c, d] = P[(k + 1) % 5]; for (let s = 0; s <= 26; s++) img.px(Math.round(lerp(a, c, s / 26)), Math.round(lerp(b, d, s / 26)), C); }
  for (let k = 0; k < 8; k++) { const t = (k / 8) * Math.PI * 2, x = Math.round(18 + Math.cos(t) * 14.5), y = Math.round(18 + Math.sin(t) * 14.5); img.px(x, y, E.stone[6]); }
  return img;
}
// an anatomical chart pinned up: a man flayed to his sinews
function anatomy() {
  const img = new Img(24, 34); for (let y = 0; y < 34; y++) for (let x = 0; x < 24; x++) img.px(x, y, x === 0 || y === 33 ? Hh[4] : x === 23 || y === 0 ? WX[0] : Hh[6]);
  const sh = new Shape(24, 34); sh.ell(12, 6, 3, 3.5, 1); sh.poly([[8, 10], [16, 10], [15, 20], [9, 20]], 1); sh.line(8, 11, 4, 21, 1, 2); sh.line(16, 11, 20, 21, 1, 2); sh.line(10, 20, 9, 31, 1, 2); sh.line(14, 20, 15, 31, 1, 2);
  render(img, sh, { 1: { R: E.carpet, b: 2, mode: 'box', hi: 1 } }); for (let y = 11; y < 20; y += 2) for (let x = 9; x < 15; x++) img.px(x, y, Z.bone[2]);
  for (const [x, y] of [[1, 1], [22, 1]]) img.px(x, y, Bz[5]); return done(img);
}
// a wall shelf of small bottles, a skull at its end
function bottleShelf() {
  const img = new Img(38, 22), sh = new Shape(38, 22); sh.rect(0, 14, 38, 3, 1); sh.poly([[4, 17], [7, 17], [7, 22], [6, 22]], 2); sh.poly([[31, 17], [34, 17], [32, 22], [31, 22]], 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } });
  [[3, GR, 7], [8, VG, 9], [13, GG, 6], [18, GL, 8], [22, GR, 5]].forEach(([x, R, h]) => { glassVessel(img, x + 2, [[14 - h, 1], [16 - h, 1], [17 - h, 2], [14, 2]], R, 15 - Math.floor(h / 2), { lb: 2, hl: false }); img.px(x + 1, 13 - h, Wd[3]); img.px(x + 2, 13 - h, Wd[4]); });
  stamp(img, ['.xxxxx.', 'xxxxxXX', 'xkkxkkX', 'xkkxkkX', '.xxkxX.', '.xxxxx.'], { x: B[2], X: B[3], k: E.deep[0] }, 28, 8);
  return done(img);
}
// copper pipes down the wall, a valve wheel, a gauge
function wallPipes() {
  const img = new Img(34, 44), sh = new Shape(34, 44); sh.rect(6, 0, 4, 44, 1); sh.rect(6, 22, 24, 4, 2); sh.rect(26, 22, 4, 22, 1); for (const y of [6, 36]) sh.rect(5, y, 6, 2, 3); sh.rect(25, 34, 6, 2, 3);
  render(img, sh, { 1: { R: Bz, b: 4, mode: 'cyl' }, 2: { R: Bz, b: 4, mode: 'cylH' }, 3: { R: Bz, b: 5, mode: 'box' } });
  const w = new Shape(34, 44); w.ring(18, 17, 4, 5.5, 1); w.rect(17, 12, 2, 10, 1); w.rect(13, 16, 10, 2, 1); w.rect(17, 18, 2, 4, 1); render(img, w, { 1: { R: I, b: 3, mode: 'box' } });
  sphere(img, 8, 30, 3.5, Bz, 4); for (let y = 28; y < 32; y++) img.px(8, y, I[1]); img.px(9, 28, I[1]);
  for (const [x, len] of [[11, 8], [29, 10]]) for (let j = 0; j < len; j++) img.px(x, 26 + j, VG[1]);
  return done(img);
}
// a stuffed crocodile hung from the vault on two chains
function crocodile() {
  const img = new Img(60, 32); chainV(img, 14, 0, 12); chainV(img, 44, 0, 10);
  const sh = new Shape(60, 32); sh.poly([[2, 18], [10, 14], [22, 13], [36, 13], [46, 14], [52, 16], [59, 17], [59, 20], [50, 21], [40, 23], [22, 23], [10, 22]], 1);
  for (const x of [16, 38]) sh.poly([[x, 22], [x + 3, 22], [x + 1, 28], [x - 2, 28]], 2);
  render(img, sh, { 1: { R: E.grass, b: 2, mode: 'cylH', tone: (x, y) => (y < 16 && x % 4 === 0 ? 1 : 0) }, 2: { R: E.grass, b: 1, mode: 'box' } });
  for (let x = 10; x < 46; x += 3) img.px(x, 13, E.grass[4]); for (let x = 50; x < 59; x += 2) img.px(x, 18, Z.bone[3]); img.px(48, 15, E.glassG[3]);
  for (let x = 12; x < 44; x += 4) img.px(x, 18, E.grass[1]);
  return done(img);
}
// flasks hung in a net from the vault
function flaskNet() {
  const img = new Img(20, 48); cord(img, 10, 0, 10, 14, Wd, 3);
  glassVessel(img, 7, [[18, 1], [20, 1.5], [24, 4], [32, 4], [34, 3]], GG, 26, { lb: 1, hl: false }); glassVessel(img, 14, [[24, 1], [26, 1.5], [30, 4], [40, 4], [42, 3]], GR, 32, { lb: 1, hl: false });
  for (let y = 15; y < 44; y += 3) for (let x = 3; x < 18; x++) if ((x + y) % 3 === 0) img.px(x, y, Wd[2]); for (let y = 15; y < 44; y++) { img.px(3 + Math.floor((y - 15) / 10), y, Wd[3]); img.px(17 - Math.floor((y - 15) / 10), y, Wd[3]); }
  return done(img);
}
// bats and lizards dried on a string
function driedThings() {
  const img = new Img(22, 46); cord(img, 11, 0, 11, 44, Rg, 2);
  for (const y of [8, 22, 36]) stamp(img, ['x.....x', 'xx.k.xx', 'xxxkxxx', '.xxkxx.', '..xkx..'], { x: Z.rot[1], k: Z.rot[0] }, 8, y);
  for (const y of [15, 29]) { const s = new Shape(22, 46); s.ell(11, y + 3, 1.5, 3, 1); s.line(11, y + 6, 13, y + 10, 1, 1); s.line(9, y + 2, 13, y + 4, 1, 1); render(img, s, { 1: { R: E.grass, b: 2, mode: 'box', hi: 1 } }); }
  return done(img);
}
// a flask broken on the tiles, its spill
function spill() {
  const img = new Img(24, 6); for (let x = 2; x < 22; x++) img.px(x, 5, VG[x % 5 === 0 ? 3 : 2]); for (let x = 5; x < 17; x++) img.px(x, 4, VG[x > 12 ? 3 : 2]);
  stamp(img, ['.g.', 'gGg', '.gg'], { g: GL[2], G: GL[4] }, 15, 1); stamp(img, ['gg', 'Gg'], { g: GL[2], G: GL[4] }, 4, 2); return done(img);
}
// stubs of candles burning in a ring on the floor, for a working
function ritualCandles() {
  const img = new Img(40, 10), flames = []; for (let x = 1; x < 39; x++) img.px(x, 9, E.stone[x % 4 === 0 ? 5 : 6]);
  for (const [x, h] of [[3, 4], [11, 6], [20, 3], [28, 5], [36, 4]]) flames.push(candle(img, x, 9, h));
  return { img: done(img), flames: flames.filter((_, i) => i % 2 === 0) };
}

export const bake = () => decoPack([
  { k: 'specimenJar', at: 'floor', paint: specimenJar, weight: 1.6 },
  { k: 'jarCluster', at: 'floor', paint: jarCluster, weight: 1.6 },
  { k: 'retortStand', at: 'floor', paint: retortStand, weight: 1.2 },
  { k: 'furnace', at: 'floor', paint: furnace, weight: 0.6 },
  { k: 'bellows', at: 'floor', paint: bellows, weight: 0.7 },
  { k: 'crucible', at: 'floor', paint: crucible, weight: 0.8 },
  { k: 'balance', at: 'floor', paint: balance, weight: 0.8 },
  { k: 'grimoire', at: 'floor', paint: grimoire, weight: 0.8 },
  { k: 'carboy', at: 'floor', paint: carboy },
  { k: 'mortar', at: 'floor', paint: mortar },
  { k: 'homunculus', at: 'floor', paint: homunculus, weight: 0.4 },
  { k: 'reagentChest', at: 'floor', paint: reagentChest, weight: 0.8 },
  { k: 'crystal', at: 'floor', paint: crystal, weight: 0.6 },
  { k: 'slate', at: 'wall', paint: slate, lift: [3, 5], weight: 0.8 },
  { k: 'chalkCircle', at: 'wall', paint: chalkCircle, lift: [2, 5] },
  { k: 'anatomy', at: 'wall', paint: anatomy, lift: [3, 5], weight: 0.7 },
  { k: 'bottleShelf', at: 'wall', paint: bottleShelf, lift: [2, 4], weight: 1.3 },
  { k: 'wallPipes', at: 'wall', paint: wallPipes, lift: [1, 3], weight: 0.8 },
  { k: 'crocodile', at: 'ceil', paint: crocodile, weight: 0.6 },
  { k: 'flaskNet', at: 'ceil', paint: flaskNet },
  { k: 'driedThings', at: 'ceil', paint: driedThings },
  { k: 'spill', at: 'floor', layer: 'front', paint: spill },
  { k: 'ritualCandles', at: 'floor', layer: 'front', paint: ritualCandles, weight: 0.6 },
  ...MORE,
], { density: { floor: 14, wall: 6, ceil: 2, front: 4 } });
