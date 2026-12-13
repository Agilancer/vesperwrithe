// The Royal Chapel's props: the furniture of worship in a house whose device is a bell. Kneelers, lecterns, racks of
// votive lights, reliquaries, a font, gilt glories and brass memorials, censers on their chains and a crown of lights.
// Candle-warm stone (E.hall), gilt (E.gold), wax, dark oak; red and blue cloth. One light, upper right, as the tileset.
import { decoPack } from './_kit.mjs';
import { MORE } from './_chapel_more.mjs';
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, planks, flatBook, idx, E, Z, lerp, archD, bellG } from './_brush.mjs';

const Hh = E.hall, G = E.gold, WX = E.wax, Wd = E.wood, I = E.iron, CP = E.carpet, GL = E.glass, GR = E.glassR, Bz = E.bronze, OL = Hh[0];
const done = (img) => outline(img, OL);

// a prie-dieu: the kneeler, the sloped desk with a book of hours on it
function prieDieu() {
  const img = new Img(22, 32), sh = new Shape(22, 32);
  sh.rect(2, 28, 18, 4, 1); sh.rect(3, 22, 16, 3, 2); sh.rect(14, 8, 4, 20, 1); sh.poly([[6, 9], [20, 5], [21, 8], [7, 12]], 3); sh.rect(4, 22, 2, 6, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: CP, b: 2, mode: 'cylH' }, 3: { R: Wd, b: 3, mode: 'box' } });
  stamp(img, ['....wWW', '.wwWWWx', 'wWWWx..'], { w: WX[1], W: WX[2], x: CP[2] }, 9, 3);
  for (let y = 12; y < 27; y += 5) img.px(15, y, Wd[1]);
  return done(img);
}
// an eagle lectern of brass, the great book on its spread wings
function eagleLectern() {
  const img = new Img(28, 58), sh = new Shape(28, 58);
  sh.turn(14, [[50, 4], [52, 7], [55, 9], [58, 9]], 1); sh.turn(14, [[22, 1.5], [30, 2], [36, 3], [40, 2], [50, 2.5]], 2); sh.ell(14, 40, 3, 2, 2);
  sh.ell(14, 17, 4, 6, 3); sh.poly([[1, 12], [10, 9], [16, 13], [27, 12], [22, 16], [8, 17]], 4); sh.ell(17, 10, 2.5, 2.5, 3); sh.poly([[19, 9], [23, 10], [19, 12]], 5);
  render(img, sh, { 1: { R: G, b: 2, mode: 'box' }, 2: { R: G, b: 2, mode: 'cyl' }, 3: { R: G, b: 2, mode: 'ball' }, 4: { R: G, b: 3, mode: 'box', hi: 1 }, 5: { R: G, b: 1, mode: 'box' } });
  for (let k = 0; k < 4; k++) { img.px(4 + k * 5, 14, G[1]); img.px(5 + k * 5, 15, G[1]); }
  stamp(img, ['.cwwwwWWWWc.', 'cwWWWWWWWWWc', 'kkkkkkkkkkkk'], { w: WX[1], W: WX[2], c: CP[2], k: CP[1] }, 3, 6);
  for (let x = 4; x < 14; x += 2) img.px(x, 7, WX[0]);
  return done(img);
}
// a rack of votive lights in three tiers, a box for alms below
function votiveRack() {
  const img = new Img(38, 40), sh = new Shape(38, 40), flames = [];
  sh.rect(3, 34, 32, 6, 1); sh.rect(5, 16, 2, 18, 2); sh.rect(31, 16, 2, 18, 2); for (const [y, x0, x1] of [[30, 2, 36], [23, 5, 33], [16, 8, 30]]) sh.rect(x0, y, x1 - x0, 2, 3);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: I, b: 2, mode: 'box' }, 3: { R: I, b: 3, mode: 'box' } });
  for (const [y, x0, n] of [[30, 4, 8], [23, 7, 6], [16, 10, 5]]) for (let k = 0; k < n; k++) { const x = x0 + k * 4, h = 2 + ((k * 7 + y) % 3); for (let j = 0; j < h; j++) { img.px(x, y - 1 - j, WX[1]); img.px(x + 1, y - 1 - j, WX[2]); } if ((k * 5 + y) % 4) flames.push([x + 1, y - h]); else img.px(x + 1, y - h - 1, I[1]); }
  for (let x = 16; x < 22; x++) img.px(x, 36, I[1]);
  return { img: done(img), flames: flames.filter((_, i) => i % 2 === 0) };
}
// a reliquary: a little gilt house with a roof of scales, glass at its side, on a stand
function reliquary() {
  const img = new Img(26, 44), sh = new Shape(26, 44);
  sh.turn(13, [[32, 2], [40, 2.5], [42, 6], [44, 6]], 1); sh.rect(3, 19, 20, 12, 2); sh.poly([[1, 20], [13, 9], [25, 20]], 3); sh.rect(12, 4, 2, 6, 4); sh.rect(10, 6, 6, 2, 4);
  render(img, sh, { 1: { R: G, b: 2, mode: 'cyl' }, 2: { R: G, b: 3, mode: 'box' }, 3: { R: G, b: 2, mode: 'box', hi: 1, tone: (x, y) => ((x + y) % 4 === 0 ? -1 : 0) }, 4: { R: G, b: 3, mode: 'box' } });
  for (let y = 22; y < 29; y++) for (let x = 6; x < 20; x++) if (x % 5 !== 0) img.px(x, y, (x + y) % 7 === 0 ? GL[3] : y < 25 ? GR[2] : GR[1]);
  for (const x of [10, 15]) for (let y = 22; y < 29; y++) img.px(x, y, G[2]); stamp(img, ['xx', 'xX'], { x: E.glass[4], X: E.glass[5] }, 17, 22);
  return done(img);
}
// the font: a carved stone bowl on a stem, its oak cover raised on a crane of iron
function font() {
  const img = new Img(30, 46), sh = new Shape(30, 46);
  sh.turn(13, [[40, 7], [42, 9], [46, 9]], 1); sh.turn(13, [[28, 3], [40, 4]], 2); sh.poly([[2, 18], [24, 18], [21, 28], [5, 28]], 3); sh.rect(1, 16, 25, 3, 2);
  sh.poly([[5, 10], [21, 10], [17, 4], [13, 1], [9, 4]], 4); sh.rect(26, 6, 2, 40, 5); sh.rect(13, 3, 15, 2, 5);
  render(img, sh, { 1: { R: Hh, b: 4, mode: 'box' }, 2: { R: Hh, b: 4, mode: 'cyl' }, 3: { R: Hh, b: 4, mode: 'cyl', tone: (x) => (x % 5 === 0 ? -1 : 0) }, 4: { R: Wd, b: 3, mode: 'box', hi: 1 }, 5: { R: I, b: 3, mode: 'box' } });
  cord(img, 13, 5, 13, 9, I, 2); for (let x = 3; x < 24; x++) img.px(x, 16, x % 6 < 3 ? GL[3] : GL[4]);
  for (const x of [8, 13, 18]) for (let y = 20; y < 26; y++) img.px(x, y, Hh[2]);
  return done(img);
}
// a poor box on its post, banded with iron and locked
function poorBox() {
  const img = new Img(14, 32), sh = new Shape(14, 32); sh.rect(2, 2, 10, 9, 1); sh.rect(5, 11, 4, 18, 2); sh.rect(3, 29, 8, 3, 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } });
  for (const y of [3, 9]) for (let x = 2; x < 12; x++) img.px(x, y, I[x > 8 ? 4 : 2]); for (let x = 5; x < 9; x++) img.px(x, 2, I[1]); stamp(img, ['ab', 'cb'], { a: G[4], b: G[2], c: G[3] }, 6, 5);
  return done(img);
}
// a tall pricket stand of iron with its great candle
function pricket() {
  const img = new Img(16, 64), sh = new Shape(16, 64);
  sh.poly([[1, 64], [8, 56], [15, 64]], 1); sh.rect(7, 22, 2, 36, 1); for (const y of [34, 46]) sh.ell(8, y, 2.5, 1.5, 1); sh.rect(3, 20, 10, 2, 2);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: G, b: 3, mode: 'box' } });
  const f = candle(img, 7, 20, 12); for (const [x, y] of [[6, 14], [6, 15], [9, 11]]) img.px(x, y, WX[2]);
  return { img: done(img), flames: [f] };
}
// a gilt angel on a plinth holding up a candle
function angelTorch() {
  const img = new Img(22, 58), sh = new Shape(22, 58);
  sh.rect(3, 50, 16, 8, 1); sh.rect(2, 48, 18, 2, 2);
  sh.poly([[6, 48], [7, 30], [10, 22], [14, 22], [16, 30], [17, 48]], 3); sh.ell(12, 18, 3, 3.5, 4); sh.poly([[4, 32], [2, 22], [5, 14], [9, 22]], 5); sh.line(14, 25, 18, 14, 6, 2); sh.rect(16, 12, 5, 2, 7);
  render(img, sh, { 1: { R: Hh, b: 3, mode: 'box' }, 2: { R: Hh, b: 4, mode: 'box' }, 3: { R: G, b: 2, mode: 'cyl' }, 4: { R: G, b: 2, mode: 'ball' }, 5: { R: G, b: 2, mode: 'box', hi: 1 }, 6: { R: G, b: 3, mode: 'box' }, 7: { R: G, b: 3, mode: 'box' } });
  for (const [x0, n] of [[9, 18], [13, 16]]) for (let k = 0; k < n; k++) img.px(x0 + (k > 10 ? 1 : 0), 30 + k, G[1]);
  const f = candle(img, 17, 12, 5); return { img: done(img), flames: [f] };
}
// a confessional: two curtained doors in oak under a cornice
function confessional() {
  const img = new Img(48, 82), sh = new Shape(48, 82);
  sh.rect(1, 12, 46, 70, 1); sh.rect(0, 8, 48, 4, 2); sh.poly([[0, 8], [24, 0], [48, 8]], 2); sh.rect(0, 78, 48, 4, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' } });
  for (const x0 of [4, 26]) { for (let y = 18; y < 76; y++) for (let x = x0; x < x0 + 18; x++) { const d = archD(x, y, x0 + 9, 76, 16, 58, 0.5); if (d <= 0) img.px(x, y, idx(CP, 1 + ((x - x0) % 4 === 3 ? -1 : (x - x0) % 4 === 1 ? 1 : 0) + (y < 30 ? 0 : 0))); else if (d < 2) img.px(x, y, Wd[d < 1 ? 1 : 4]); } }
  for (let y = 14; y < 78; y++) { img.px(23, y, Wd[1]); img.px(24, y, Wd[3]); } stamp(img, ['.x.', 'xXx', '.x.'], { x: G[2], X: G[4] }, 22, 2);
  for (let x = 2; x < 46; x += 4) img.px(x, 10, Wd[1]);
  return done(img);
}
// a portative organ: a row of pipes in a gilt case, the keys, a bellows behind
function organ() {
  const img = new Img(36, 50), sh = new Shape(36, 50);
  sh.rect(2, 34, 32, 16, 1); sh.rect(1, 31, 34, 3, 2); sh.rect(4, 26, 28, 5, 1); sh.rect(2, 3, 2, 23, 2); sh.rect(32, 3, 2, 23, 2); sh.rect(2, 1, 32, 3, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: G, b: 2, mode: 'box' } });
  for (let k = 0; k < 7; k++) { const x = 6 + k * 4, top = 6 + Math.abs(k - 3) * 3; for (let y = top; y < 26; y++) { img.px(x, y, Hh[5]); img.px(x + 1, y, Hh[6]); img.px(x + 2, y, Hh[4]); } for (let i = 0; i < 3; i++) img.px(x + i, 21, Hh[1]); img.px(x + 1, 22, Hh[2]); }
  for (let x = 5; x < 31; x++) img.px(x, 29, x % 3 ? WX[2] : Wd[0]);
  for (let y = 37; y < 48; y += 3) for (let x = 6; x < 30; x++) img.px(x, y, Wd[1]);
  return done(img);
}
// a chest for vestments, gilt hinges and a lock
function vestChest() {
  const img = new Img(36, 24), sh = new Shape(36, 24); sh.rect(1, 8, 34, 14, 1); sh.poly([[1, 8], [3, 2], [33, 2], [35, 8]], 2); sh.rect(3, 22, 4, 2, 1); sh.rect(29, 22, 4, 2, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'cylH' } }); planks(img, 2, 9, 32, 12, Wd, 2, { bh: 6, seed: 5 });
  for (const x of [7, 27]) for (let y = 3; y < 18; y++) img.px(x, y, G[y < 9 ? 4 : 2]); stamp(img, ['aAa', 'aba', '.a.'], { a: G[2], A: G[4], b: Wd[0] }, 16, 9);
  for (let x = 2; x < 34; x++) img.px(x, 8, Wd[1]);
  return done(img);
}
// a hassock or two, before the screen
function hassocks() {
  const img = new Img(26, 10), sh = new Shape(26, 10); sh.rect(1, 3, 11, 7, 1); sh.rect(14, 4, 11, 6, 2);
  render(img, sh, { 1: { R: CP, b: 2, mode: 'cylH' }, 2: { R: E.sky, b: 4, mode: 'cylH' } }); for (let x = 2; x < 11; x += 2) img.px(x, 6, G[2]); for (let x = 15; x < 24; x += 2) img.px(x, 7, G[2]);
  return done(img);
}
// a candle stub fallen, its wax run out on the flags
function waxStub() {
  const img = new Img(18, 6); for (let x = 1; x < 17; x++) img.px(x, 5, WX[x > 12 ? 1 : 0]); for (let x = 3; x < 13; x++) img.px(x, 4, WX[x < 6 ? 1 : 2]); for (let x = 6; x < 12; x++) { img.px(x, 3, WX[2]); } img.px(12, 3, I[1]);
  for (let x = 2; x < 7; x++) img.px(x, 5, WX[1]); return done(img);
}
// a hymn board, its numbers on little slates
function hymnBoard() {
  const img = new Img(20, 30), sh = new Shape(20, 30); sh.rect(1, 4, 18, 26, 1); sh.poly([[1, 4], [10, 0], [19, 4]], 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' } });
  const DIG = { 1: ['.x', 'xx', '.x', '.x', '.x'], 2: ['xx.', '..x', '.x.', 'x..', 'xxx'], 3: ['xx.', '..x', '.x.', '..x', 'xx.'], 4: ['x.x', 'x.x', 'xxx', '..x', '..x'], 7: ['xxx', '..x', '.x.', '.x.', '.x.'], 8: ['.x.', 'x.x', '.x.', 'x.x', '.x.'] };
  [[2, 3, 7], [1, 4, 8], [3, 1, 2]].forEach((num, r) => { for (let x = 3; x < 17; x++) for (let y = 7 + r * 7; y < 13 + r * 7; y++) img.px(x, y, x === 16 || y === 7 + r * 7 ? I[2] : I[1]); num.forEach((d, i) => stamp(img, DIG[d], { x: WX[2] }, 4 + i * 4, 8 + r * 7)); });
  return done(img);
}
// a sconce of two candles on a gilt back-plate
function sconce() {
  const img = new Img(18, 24), sh = new Shape(18, 24); sh.poly([[7, 2], [11, 2], [12, 18], [9, 22], [6, 18]], 1); sh.line(9, 16, 3, 11, 2, 1); sh.line(9, 16, 15, 11, 2, 1); sh.rect(1, 10, 5, 2, 2); sh.rect(12, 10, 5, 2, 2);
  render(img, sh, { 1: { R: G, b: 2, mode: 'cyl' }, 2: { R: G, b: 3, mode: 'box' } });
  const a = candle(img, 2, 10, 5), b = candle(img, 13, 10, 5); return { img: done(img), flames: [a, b] };
}
// a heraldic banner on a pole: the bell on a blue field, a fringe of gold
function banner() {
  const img = new Img(28, 66), sh = new Shape(28, 66); sh.rect(1, 2, 26, 2, 1); sh.ell(1, 3, 1.5, 1.5, 1); sh.ell(26, 3, 1.5, 1.5, 1);
  sh.poly([[3, 4], [25, 4], [25, 56], [14, 64], [3, 56]], 2);
  render(img, sh, { 1: { R: G, b: 3, mode: 'box' }, 2: { R: E.glass, b: 2, mode: 'flat', tone: (x) => ((x - 3) % 7 === 6 ? -1 : (x - 3) % 7 === 4 ? 1 : 0) } });
  for (let y = 4; y < 57; y++) { img.px(3, y, G[2]); img.px(24, y, G[3]); } for (let x = 3; x < 25; x++) { const y = 56 + Math.round((x < 14 ? x - 3 : 25 - x) * 0.72); img.px(x, y, G[3]); img.px(x, y + 1, G[1]); }
  bellG(img, 14, 20, G, 3); for (let x = 7; x < 21; x++) { img.px(x, 12, G[2]); img.px(x, 36, G[2]); }
  return done(img);
}
// an icon: a gilt triptych, a saint in blue between two in red
function triptych() {
  const img = new Img(34, 28), sh = new Shape(34, 28); sh.rect(9, 3, 16, 24, 1); for (let y = 0; y < 3; y++) for (let x = 9; x < 25; x++) if (archD(x, y + 3, 17, 4, 16, 6, 0.5) <= 0) sh.set(x, y, 1); sh.rect(1, 7, 8, 20, 2); sh.rect(25, 7, 8, 20, 2);
  render(img, sh, { 1: { R: G, b: 2, mode: 'box' }, 2: { R: G, b: 2, mode: 'box' } });
  const saint = (x0, w, R) => { for (let y = 10; y < 25; y++) for (let x = x0; x < x0 + w; x++) img.px(x, y, idx(R, 2 + (x === x0 + w - 1 ? 1 : 0))); const cx = x0 + (w >> 1); sphere(img, cx, 9, 2, WX, 1); for (let a = 0; a < 12; a++) img.px(Math.round(cx + Math.cos(Math.PI + a * 0.27) * 3.5), Math.round(9 + Math.sin(Math.PI + a * 0.27) * 3.5), G[4]); };
  for (let y = 5; y < 26; y++) for (let x = 11; x < 23; x++) img.px(x, y, G[1]); for (const x0 of [3, 27]) for (let y = 9; y < 26; y++) for (let x = x0; x < x0 + 4; x++) img.px(x, y, G[1]);
  saint(13, 8, E.glass); saint(3, 4, CP); saint(27, 4, CP);
  return done(img);
}
// a glory: gilt rays about the bell
function glory() {
  const img = new Img(36, 36);
  for (let a = 0; a < 24; a++) { const t = (a / 24) * Math.PI * 2, L = a % 2 ? 11 : 17; for (let r = 6; r < L; r++) { const x = Math.round(18 + Math.cos(t) * r), y = Math.round(18 + Math.sin(t) * r); img.px(x, y, G[Math.cos(t) - Math.sin(t) > 0.3 ? 4 : r > L - 3 ? 2 : 3]); } }
  sphere(img, 18, 18, 7, G, 2); bellG(img, 18, 13, G, 1);
  return done(img);
}
// a brass memorial: a knight engraved at prayer, on a black stone
function brass() {
  const img = new Img(22, 32), sh = new Shape(22, 32); sh.rect(0, 0, 22, 32, 1); render(img, sh, { 1: { R: E.deep, b: 2, mode: 'box' } });
  const b = new Shape(22, 32); b.poly([[7, 9], [15, 9], [16, 26], [6, 26]], 1); b.ell(11, 6, 3, 3.5, 1); b.rect(9, 26, 2, 3, 1); b.rect(12, 26, 2, 3, 1); b.rect(2, 29, 18, 2, 1);
  render(img, b, { 1: { R: Bz, b: 4, mode: 'box', hi: 1 } }); for (let y = 11; y < 25; y += 3) for (let x = 8; x < 15; x++) img.px(x, y, Bz[2]); for (let y = 12; y < 18; y++) img.px(11, y, Bz[2]); img.px(10, 6, Bz[2]);
  return done(img);
}
// a censer on its chains, embers within, a thread of smoke
function censer() {
  const img = new Img(16, 64); for (const s of [-1, 1]) chainS(img, 8, 0, 8 + s * 4, 40, G); chainV(img, 8, 0, 34, G);
  const sh = new Shape(16, 64); sh.poly([[3, 40], [13, 40], [12, 46], [8, 48], [4, 46]], 1); sh.poly([[3, 40], [8, 34], [13, 40]], 2); sh.rect(6, 48, 4, 2, 1);
  render(img, sh, { 1: { R: G, b: 2, mode: 'ball' }, 2: { R: G, b: 3, mode: 'box', tone: (x, y) => ((x + y) % 3 === 0 ? -2 : 0) } });
  for (const [x, y] of [[6, 38], [9, 37]]) img.px(x, y, E.flame[2]); for (let x = 5; x < 11; x++) img.px(x, 43, x % 2 ? E.flame[1] : G[1]);
  for (let j = 0; j < 10; j++) if (j % 3 !== 2) img.px(8 + Math.round(Math.sin(j / 2) * 1.5), 32 - j * 1, Z.shroud[2]);
  return done(img);
}
// a corona: a crown of lights hung from the vault
function corona() {
  const img = new Img(48, 56), flames = []; chainV(img, 24, 0, 22, I); for (const s of [-1, 1]) chainS(img, 24, 22, 24 + s * 20, 38, I);
  const sh = new Shape(48, 56); sh.rect(2, 38, 44, 6, 1); for (let x = 3; x < 45; x += 6) sh.poly([[x, 38], [x + 3, 33], [x + 6, 38]], 2); sh.poly([[20, 44], [28, 44], [24, 52]], 1);
  render(img, sh, { 1: { R: G, b: 2, mode: 'cylH' }, 2: { R: G, b: 3, mode: 'box', hi: 1 } });
  for (let x = 4; x < 44; x += 4) img.px(x, 41, idx(E.glassR, 2 + (x % 8 === 0 ? 1 : 0)));
  for (const x of [6, 18, 30, 42]) flames.push(candle(img, x - 1, 33, 4));
  return { img: done(img), flames };
}
// a long votive banner from the vault, swallow-tailed, tasselled
function pennon() {
  const img = new Img(20, 76), sh = new Shape(20, 76); cord(img, 10, 0, 10, 6, G, 2); sh.rect(1, 6, 18, 2, 1);
  sh.poly([[2, 8], [18, 8], [18, 70], [10, 62], [2, 70]], 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: CP, b: 2, mode: 'flat', tone: (x) => (x % 6 === 5 ? -1 : x % 6 === 3 ? 1 : 0) } });
  for (let y = 8; y < 68; y++) { img.px(2, y, G[2]); img.px(17, y, G[3]); } bellG(img, 10, 22, G, 3); for (let x = 4; x < 16; x++) img.px(x, 40, G[2]);
  for (const x of [2, 18]) for (let y = 70; y < 75; y++) img.px(x, y, G[y > 72 ? 4 : 2]);
  return done(img);
}

export const bake = () => decoPack([
  { k: 'prieDieu', at: 'floor', paint: prieDieu, weight: 1.6 },
  { k: 'eagleLectern', at: 'floor', paint: eagleLectern, weight: 0.7 },
  { k: 'votiveRack', at: 'floor', paint: votiveRack, weight: 1.2 },
  { k: 'reliquary', at: 'floor', paint: reliquary, weight: 0.8 },
  { k: 'font', at: 'floor', paint: font, weight: 0.5 },
  { k: 'poorBox', at: 'floor', paint: poorBox, weight: 0.8 },
  { k: 'pricket', at: 'floor', paint: pricket, weight: 1.4 },
  { k: 'angelTorch', at: 'floor', paint: angelTorch, weight: 0.8 },
  { k: 'confessional', at: 'floor', paint: confessional, weight: 0.4 },
  { k: 'organ', at: 'floor', paint: organ, weight: 0.4 },
  { k: 'vestChest', at: 'floor', paint: vestChest },
  { k: 'hymnBoard', at: 'wall', paint: hymnBoard, lift: [3, 5], weight: 0.7 },
  { k: 'sconce', at: 'wall', paint: sconce, lift: [3, 4], weight: 1.4 },
  { k: 'banner', at: 'wall', paint: banner, lift: [3, 6] },
  { k: 'triptych', at: 'wall', paint: triptych, lift: [3, 5], weight: 0.8 },
  { k: 'glory', at: 'wall', paint: glory, lift: [4, 6], weight: 0.7 },
  { k: 'brass', at: 'wall', paint: brass, lift: [2, 4], weight: 0.9 },
  { k: 'censer', at: 'ceil', paint: censer },
  { k: 'corona', at: 'ceil', paint: corona, weight: 0.8 },
  { k: 'pennon', at: 'ceil', paint: pennon },
  { k: 'hassocks', at: 'floor', layer: 'front', paint: hassocks },
  { k: 'waxStub', at: 'floor', layer: 'front', paint: waxStub },
  ...MORE,
], { density: { floor: 12, wall: 6, ceil: 3, front: 4 } });
