// The Long Library's props: the furniture of a great working library between its dark oak stacks. Books in piles
// and on trolleys, steps and ladders, card cabinets and plan chests, globes and spheres, desks with their quills,
// maps and charts on the panelling, brass lamps. Oak (E.wood), gilt and brass, leathers from the book ramps.
// One light, upper right, as the tileset.
import { decoPack } from './_kit.mjs';
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, planks, flatBook, spine, BOOKS, idx, E, Z, lerp, hash, archD, bellG, HP } from './_brush.mjs';
import { MORE } from './_stacks_more.mjs';
const HPskin = HP.skin;

const Wd = E.wood, G = E.gold, Hh = E.hall, I = E.iron, WX = E.wax, Bz = E.bronze, S = E.sky, OL = Wd[0];
const done = (img) => outline(img, OL);
const bk = (k) => BOOKS[k % BOOKS.length];

// a tottering pile of books, taller than is wise
function tallPile() {
  const img = new Img(18, 44); let y = 44; for (let k = 0; k < 11; k++) { const w = 11 + ((k * 5) % 5), x = 3 + ((k * 7) % 4) - (k > 6 ? 1 : 0), h = 3 + (k % 3 === 0 ? 1 : 0); flatBook(img, x, y, w, bk(k * 3 + 1), h); y -= h; }
  return done(img);
}
// a library trolley, books standing and lying on its two shelves
function trolley() {
  const img = new Img(40, 34), sh = new Shape(40, 34); sh.rect(2, 2, 2, 28, 1); sh.rect(36, 2, 2, 28, 1); sh.rect(2, 14, 36, 2, 2); sh.rect(2, 26, 36, 2, 2); sh.line(37, 3, 40, 0, 1, 1);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 4, mode: 'box' } });
  let x = 5; for (let k = 0; x < 34; k++) { const w = 2 + (k % 3 === 0 ? 1 : 0) + 1, h = 8 + ((k * 3) % 4); if (k === 4) { flatBook(img, x, 14, 8, bk(k)); flatBook(img, x + 1, 11, 6, bk(k + 2)); x += 9; continue; } spine(img, x, 14, w, h, bk(k * 2)); x += w; }
  x = 5; for (let k = 0; x < 34; k++) { const w = 3, h = 7 + ((k * 5) % 4); spine(img, x, 26, w, h, bk(k * 3 + 1), k % 2); x += w + (k === 3 ? 4 : 0); }
  for (const cx of [7, 33]) sphere(img, cx, 31, 2.5, I, 3);
  return done(img);
}
// a card catalogue: many small drawers, each with its brass pull and label
function cardCabinet() {
  const img = new Img(32, 44), sh = new Shape(32, 44); sh.rect(1, 3, 30, 33, 1); sh.rect(0, 0, 32, 3, 2); sh.rect(2, 36, 28, 3, 2); for (const x of [3, 26]) sh.rect(x, 39, 3, 5, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' } });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const x = 3 + c * 7, y = 5 + r * 6; for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) img.px(x + i, y + j, idx(Wd, 3 + (j === 0 ? 1 : 0) + (i === 5 ? 0 : 0) - (j === 4 || i === 0 ? 1 : 0))); img.px(x + 2, y + 2, WX[1]); img.px(x + 3, y + 2, WX[2]); img.px(x + 2, y + 3, G[3]); img.px(x + 3, y + 3, G[4]); }
  return done(img);
}
// library steps: three treads on a stringer, a handrail
function steps() {
  const img = new Img(24, 36), sh = new Shape(24, 36); sh.poly([[2, 36], [14, 0], [18, 0], [7, 36]], 1); sh.rect(18, 2, 3, 34, 1); sh.rect(14, 0, 8, 2, 2); for (const [y, x0] of [[11, 9], [22, 6], [33, 3]]) sh.rect(x0, y, 21 - x0, 2, 2); sh.line(14, -2, 22, -2, 3, 1);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 4, mode: 'box' } }); return done(img);
}
// an armillary sphere: rings of brass about a little earth, on a turned stand
function armillary() {
  const img = new Img(28, 42), sh = new Shape(28, 42); sh.turn(14, [[26, 1.5], [34, 2], [38, 5], [42, 6]], 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' } });
  sphere(img, 14, 13, 3, S, 4); for (const [rx, ry] of [[11, 11], [11, 4], [4, 11]]) for (let a = 0; a < 80; a++) { const t = (a / 80) * Math.PI * 2, x = Math.round(14 + Math.cos(t) * rx), y = Math.round(13 + Math.sin(t) * ry); if (Math.abs(x - 14) < 3 && Math.abs(y - 13) < 3 && Math.sin(t) < 0) continue; img.px(x, y, Bz[Math.cos(t) > 0.2 && Math.sin(t) < 0.4 ? 6 : 4]); }
  for (let a = 0; a < 60; a++) { const t = (a / 60) * Math.PI * 2; img.px(Math.round(14 + Math.cos(t) * 11 * 0.7 + Math.sin(t) * 3), Math.round(13 + Math.sin(t) * 11 * 0.7), Bz[5]); }
  for (let y = 1; y < 26; y++) if (y < 6 || y > 20) img.px(14, y, I[3]);
  return done(img);
}
// a scriptorium desk: the sloped board, a book open on it, inkwell and quill, a stool
function desk() {
  const img = new Img(42, 40), sh = new Shape(42, 40); sh.poly([[4, 18], [30, 10], [31, 14], [5, 22]], 1); sh.rect(6, 22, 3, 18, 2); sh.rect(26, 14, 3, 26, 2); sh.rect(6, 32, 22, 2, 2); sh.rect(32, 26, 9, 3, 3); sh.rect(33, 29, 2, 11, 2); sh.rect(38, 29, 2, 11, 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box', hi: 1 }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: Wd, b: 4, mode: 'box' } });
  for (let k = 0; k < 18; k++) { const x = 8 + k, y = Math.round(17 - k * 0.3); img.px(x, y - 1, k === 9 ? WX[0] : WX[k > 9 ? 2 : 1]); img.px(x, y - 2, k % 9 === 0 ? WX[0] : WX[k > 9 ? 2 : 1]); }
  stamp(img, ['.a.', 'aAa', 'kkk'], { a: I[3], A: I[4], k: I[1] }, 27, 8); for (let j = 0; j < 7; j++) img.px(29 + Math.floor(j / 3), 8 - j, WX[2]); img.px(31, 1, WX[1]);
  return done(img);
}
// a plan chest: wide shallow drawers, a map rolled on top
function planChest() {
  const img = new Img(44, 28), sh = new Shape(44, 28); sh.rect(1, 8, 42, 18, 1); sh.rect(0, 6, 44, 2, 2); sh.rect(2, 26, 4, 2, 1); sh.rect(38, 26, 4, 2, 1); sh.rect(6, 1, 30, 5, 3);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 4, mode: 'box' }, 3: { R: WX, b: 1, mode: 'cylH' } });
  for (const y of [12, 16, 20, 24]) for (let x = 2; x < 42; x++) img.px(x, y, Wd[1]); for (const y of [10, 14, 18, 22]) { img.px(20, y, G[3]); img.px(21, y, G[3]); img.px(22, y, G[4]); img.px(23, y, G[4]); }
  for (let y = 1; y < 6; y++) img.px(6, y, WX[0]); cord(img, 18, 1, 18, 5, E.carpet, 2);
  return done(img);
}
// a rack of pigeonholes, rolled scrolls in each
function scrollRack() {
  const img = new Img(30, 46), sh = new Shape(30, 46); sh.rect(0, 0, 30, 40, 1); sh.rect(3, 40, 3, 6, 1); sh.rect(24, 40, 3, 6, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' } });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const x = 2 + c * 7, y = 2 + r * 7.5 | 0; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) img.px(x + i, y + j, Wd[0]); const n = ((r * 4 + c) * 7) % 3; for (let k = 0; k <= n && k < 2; k++) stamp(img, ['.ab.', 'abbc', 'bccd', '.cd.'], { a: WX[1], b: WX[0], c: Hh[5], d: Hh[4] }, x + 1 + (n === 0 ? 1 : k * 2), y + 2 - k); }
  return done(img);
}
// a bronze bust of a scholar in his cap, on a column
function scholarBust() {
  const img = new Img(20, 54), sh = new Shape(20, 54); sh.turn(10, [[22, 5], [24, 4], [26, 3], [46, 3.5], [48, 5], [54, 6]], 1); sh.poly([[3, 22], [17, 22], [16, 15], [12, 13], [8, 13], [4, 15]], 2); sh.rect(8, 10, 4, 4, 3); sh.ell(10, 6.5, 3.5, 4.5, 4); sh.poly([[6, 4], [7, 0], [13, 0], [14, 4]], 5);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: Bz, b: 3, mode: 'cyl' }, 3: { R: Bz, b: 2, mode: 'cyl' }, 4: { R: Bz, b: 3, mode: 'ball' }, 5: { R: Bz, b: 2, mode: 'box' } });
  img.px(11, 6, Bz[1]); img.px(12, 6, Bz[1]); for (const [x, y] of [[6, 17], [7, 18], [13, 16]]) img.px(x, y, Bz[2]); for (let x = 7; x < 13; x++) img.px(x, 9, E.verdigris[1]);
  return done(img);
}
// a high-backed reading chair, a cushion of red
function chair() {
  const img = new Img(22, 40), sh = new Shape(22, 40); sh.rect(2, 0, 4, 40, 1); sh.rect(2, 22, 18, 4, 2); sh.rect(17, 26, 3, 14, 1); sh.rect(5, 2, 2, 20, 3); sh.rect(3, 19, 16, 3, 4); sh.rect(6, 33, 12, 2, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: E.carpet, b: 1, mode: 'box' }, 4: { R: E.carpet, b: 2, mode: 'cylH' } });
  stamp(img, ['.aa.', 'aAAa'], { a: Wd[3], A: Wd[4] }, 1, 0); return done(img);
}
// a candlestand with a book-rest: read by its light
function readingLamp() {
  const img = new Img(16, 52), sh = new Shape(16, 52); sh.poly([[2, 52], [8, 46], [14, 52]], 1); sh.rect(7, 14, 2, 34, 1); sh.poly([[2, 24], [12, 20], [13, 23], [3, 27]], 2); sh.rect(4, 12, 8, 2, 3);
  render(img, sh, { 1: { R: Bz, b: 3, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box', hi: 1 }, 3: { R: Bz, b: 4, mode: 'box' } }); flatBook(img, 4, 23, 7, bk(1));
  const f = candle(img, 7, 12, 5); return { img: done(img), flames: [f] };
}
// a crate of books half unpacked, straw spilling
function bookCrate() {
  const img = new Img(28, 24); for (let k = 0; k < 6; k++) spine(img, 4 + k * 3 + (k > 3 ? 2 : 0), 12, 3, 8 + (k % 3), bk(k * 5 + 2), 1); planks(img, 1, 10, 26, 14, Wd, 3, { bh: 5, seed: 4 });
  for (const x of [1, 2, 25, 26]) for (let y = 10; y < 24; y++) img.px(x, y, Wd[x > 20 ? 4 : 2]); for (let k = 0; k < 6; k++) img.px(3 + k * 4, 9 - (k % 2), E.gold[3]);
  return done(img);
}
// a revolving bookcase on its foot
function revolving() {
  const img = new Img(24, 40), sh = new Shape(24, 40); sh.rect(2, 2, 20, 30, 1); sh.rect(1, 0, 22, 2, 2); sh.turn(12, [[32, 2], [36, 2], [38, 6], [40, 7]], 2);
  render(img, sh, { 1: { R: Wd, b: 1, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'cyl' } });
  for (const yb of [16, 30]) { let x = 3; for (let k = 0; x < 20; k++) { const w = 3; spine(img, x, yb, w, 11 - (k % 3), bk(k * 3 + yb), 1); x += w; } for (let x2 = 2; x2 < 22; x2++) img.px(x2, yb, Wd[3]); }
  for (let y = 2; y < 31; y++) { img.px(11, y, Wd[3]); img.px(12, y, Wd[1]); }
  return done(img);
}
// a chained book chest, padlocked
function chainChest() {
  const img = new Img(30, 22), sh = new Shape(30, 22); sh.rect(1, 6, 28, 16, 1); sh.rect(0, 4, 30, 3, 2); render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' } });
  planks(img, 1, 7, 28, 15, Wd, 2, { bh: 5, seed: 9 }); chainS(img, 2, 8, 28, 8, I, 5); stamp(img, ['.aa.', 'a..a', 'bbbb', 'bccb', 'bbbb'], { a: I[4], b: G[3], c: G[1] }, 13, 10);
  return done(img);
}
// a map of the realm, framed, on the panelling
function wallMap() {
  const img = new Img(44, 32), sh = new Shape(44, 32); sh.rect(0, 0, 44, 32, 1); render(img, sh, { 1: { R: G, b: 2, mode: 'box' } });
  for (let y = 2; y < 30; y++) for (let x = 2; x < 42; x++) img.px(x, y, WX[0]);
  const land = (x, y) => 0.5 + Math.sin(x / 5 + Math.cos(y / 4)) * 0.3 + Math.cos(y / 3 - x / 7) * 0.25;
  for (let y = 3; y < 29; y++) for (let x = 3; x < 41; x++) { const v = land(x, y); if (v > 0.62) img.px(x, y, WX[0]); else if (v > 0.5) img.px(x, y, Hh[6]); else img.px(x, y, S[4]); if (v > 0.5 && v < 0.54) img.px(x, y, E.earth[5]); }
  for (const [x, y] of [[12, 10], [27, 18], [33, 8]]) stamp(img, ['.x.', 'xxx'], { x: E.carpet[2] }, x, y); bellG(img, 36, 20, E.carpet, 2);
  return done(img);
}
// a portrait of a stern librarian in black, in a gilt frame
function portrait() {
  const img = new Img(26, 34), sh = new Shape(26, 34); sh.rect(0, 0, 26, 34, 1); render(img, sh, { 1: { R: G, b: 2, mode: 'box' } });
  for (let y = 3; y < 31; y++) for (let x = 3; x < 23; x++) img.px(x, y, E.deep[y < 12 ? 2 : 1]);
  const p = new Shape(26, 34); p.poly([[5, 31], [7, 20], [11, 18], [15, 18], [19, 20], [21, 31]], 1); p.ell(13, 13, 4, 5, 2); p.poly([[9, 10], [13, 6], [17, 10], [16, 9], [10, 9]], 3); p.rect(11, 18, 4, 2, 4);
  render(img, p, { 1: { R: Z.hair, b: 1, mode: 'cyl' }, 2: { R: HPskin, b: 2, mode: 'ball' }, 3: { R: E.deep, b: 4, mode: 'box' }, 4: { R: WX, b: 2, mode: 'flat' } });
  img.px(11, 13, E.deep[0]); img.px(15, 13, E.deep[0]); for (let x = 12; x < 15; x++) img.px(x, 16, HPskin[1]);
  return done(img);
}
// a little wall shelf: books, a skull, an hourglass
function wallShelf() {
  const img = new Img(38, 24), sh = new Shape(38, 24); sh.rect(0, 16, 38, 3, 1); sh.poly([[3, 19], [6, 19], [6, 24], [5, 24]], 2); sh.poly([[32, 19], [35, 19], [33, 24], [32, 24]], 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } });
  let x = 2; for (let k = 0; k < 5; k++) { spine(img, x, 16, 3, 10 + (k % 3), bk(k * 2 + 3), 1); x += 3; } spine(img, x + 1, 16, 3, 9, bk(5), 0);
  stamp(img, ['.xxxxx.', 'xxxxxXX', 'xkkxkkX', 'xkkxkkX', '.xxkxX.', '.xxxxx.'], { x: Z.bone[2], X: Z.bone[3], k: E.deep[0] }, 21, 10);
  const h = new Shape(38, 24); h.rect(30, 6, 6, 1, 1); h.rect(30, 15, 6, 1, 1); h.rect(30, 6, 1, 10, 1); h.rect(35, 6, 1, 10, 1); render(img, h, { 1: { R: Wd, b: 4, mode: 'box' } });
  stamp(img, ['xxxx', '.xx.', '.xx.', '.ww.', 'wwww'], { x: E.gold[2], w: E.gold[3] }, 31, 8); for (let y = 8; y < 14; y++) if (y !== 10 && y !== 11) img.px(32, y, E.glass[3]);
  return done(img);
}
// a brass sconce with a mirror-back and its candle
function sconce() {
  const img = new Img(12, 24), sh = new Shape(12, 24); sh.ell(6, 8, 5, 7, 1); sh.ell(6, 8, 3, 5, 2); sh.rect(5, 15, 2, 5, 1); sh.rect(2, 19, 8, 2, 1);
  render(img, sh, { 1: { R: Bz, b: 4, mode: 'box' }, 2: { R: Bz, b: 2, mode: 'ball' } }); const f = candle(img, 5, 19, 5); return { img: done(img), flames: [f] };
}
// a star chart pinned to the panelling
function starChart() {
  const img = new Img(28, 30); for (let y = 0; y < 30; y++) for (let x = 0; x < 28; x++) img.px(x, y, (x + y) % 29 === 0 ? S[2] : S[3]);
  for (let y = 0; y < 30; y++) { img.px(0, y, S[1]); img.px(27, y, S[5]); } for (let x = 0; x < 28; x++) { img.px(x, 0, S[6]); img.px(x, 29, S[1]); }
  for (let a = 0; a < 60; a++) { const t = (a / 60) * Math.PI * 2; img.px(Math.round(14 + Math.cos(t) * 10), Math.round(15 + Math.sin(t) * 10), S[5]); }
  const st = [[9, 9], [12, 13], [17, 11], [19, 17], [14, 20], [8, 18]]; for (let i = 0; i + 1 < st.length; i++) { const [a, b] = st[i], [c, d] = st[i + 1]; for (let k = 0; k <= 8; k++) img.px(Math.round(lerp(a, c, k / 8)), Math.round(lerp(b, d, k / 8)), S[6]); }
  for (const [x, y] of st) stamp(img, ['.x.', 'xXx', '.x.'], { x: E.moon[1], X: E.moon[3] }, x - 1, y - 1);
  for (const [x, y] of [[2, 2], [25, 2], [2, 27], [25, 27]]) { img.px(x, y, Bz[5]); }
  return done(img);
}
// a brass oil lamp with a green glass shade, hung from the vault
function shadeLamp() {
  const img = new Img(18, 52); chainV(img, 9, 0, 30, Bz); const sh = new Shape(18, 52); sh.poly([[3, 40], [15, 40], [12, 32], [6, 32]], 1); sh.rect(7, 40, 4, 6, 2); sh.rect(5, 46, 8, 2, 2);
  render(img, sh, { 1: { R: E.grass, b: 3, mode: 'cyl' }, 2: { R: Bz, b: 4, mode: 'cyl' } }); for (let x = 3; x < 15; x++) img.px(x, 40, E.grass[5]);
  for (let x = 6; x < 13; x++) img.px(x, 41, E.flame[x > 9 ? 3 : 2]); return done(img);
}
// pages pegged on cords to dry, the binder's work
function dryingPages() {
  const img = new Img(46, 30); cord(img, 1, 1, 45, 1, Wd, 3, 3); cord(img, 1, 1, 1, 6, Wd, 3); cord(img, 45, 1, 45, 6, Wd, 3);
  for (let k = 0; k < 5; k++) { const x = 4 + k * 8, sag = Math.round(Math.sin(((x - 1) / 44) * Math.PI) * 3) + 2, h = 14 + (k % 2) * 4; for (let y = sag + 1; y < sag + 1 + h; y++) for (let i = 0; i < 7; i++) img.px(x + i, y, i === 6 ? WX[1] : i === 0 ? Hh[5] : WX[0]);
    for (let r = sag + 4; r < sag + h - 1; r += 2) for (let i = 1; i < 5 + (r % 3); i++) img.px(x + i, r, Hh[5]); img.px(x + 3, sag, Wd[4]); img.px(x + 3, sag + 1, Wd[2]); }
  return done(img);
}
// a great brass astrolabe hung on a chain
function astrolabe() {
  const img = new Img(26, 58); chainV(img, 13, 0, 24, Bz); const sh = new Shape(26, 58); sh.ell(13, 40, 11, 11, 1); sh.ell(13, 40, 9, 9, 2); sh.rect(11, 26, 4, 4, 1);
  render(img, sh, { 1: { R: Bz, b: 4, mode: 'ball' }, 2: { R: Bz, b: 2, mode: 'flat' } });
  for (let a = 0; a < 24; a++) { const t = (a / 24) * Math.PI * 2; img.px(Math.round(13 + Math.cos(t) * 8), Math.round(40 + Math.sin(t) * 8), Bz[a % 2 ? 5 : 3]); }
  for (let a = 0; a < 40; a++) { const t = (a / 40) * Math.PI * 2; img.px(Math.round(15 + Math.cos(t) * 4), Math.round(38 + Math.sin(t) * 3), Bz[4]); }
  for (let k = -7; k <= 7; k++) { img.px(13 + k, 40 + Math.round(k * 0.4), Bz[6]); } img.px(13, 40, Bz[6]);
  return done(img);
}
// loose pages and an open book fallen on the boards
function loosePages() {
  const img = new Img(28, 7); stamp(img, ['....wwwwxwwww', '..wWWWWxWWWWw', 'kkkkkkkkkkkkk'], { w: WX[1], W: WX[2], x: WX[0], k: E.carpet[1] }, 1, 4);
  for (const [x, y] of [[16, 5], [22, 6]]) for (let i = 0; i < 6; i++) img.px(x + i, y, WX[i % 5 === 0 ? 1 : 2]); return done(img);
}
// two books dropped, one fallen open on its face
function droppedBooks() {
  const img = new Img(20, 7); flatBook(img, 1, 7, 9, bk(0)); stamp(img, ['..cccc.', '.cCCCCc', 'wwwwwww'], { c: E.sky[4], C: E.sky[5], w: WX[2] }, 11, 4); return done(img);
}

export const bake = () => decoPack([
  { k: 'tallPile', at: 'floor', paint: tallPile, weight: 1.8 },
  { k: 'trolley', at: 'floor', paint: trolley },
  { k: 'cardCabinet', at: 'floor', paint: cardCabinet, weight: 0.8 },
  { k: 'steps', at: 'floor', paint: steps, weight: 0.8 },
  { k: 'armillary', at: 'floor', paint: armillary, weight: 0.6 },
  { k: 'desk', at: 'floor', paint: desk, weight: 0.8 },
  { k: 'planChest', at: 'floor', paint: planChest, weight: 0.7 },
  { k: 'scrollRack', at: 'floor', paint: scrollRack, weight: 0.8 },
  { k: 'scholarBust', at: 'floor', paint: scholarBust, weight: 0.6 },
  { k: 'chair', at: 'floor', paint: chair, weight: 0.8 },
  { k: 'readingLamp', at: 'floor', paint: readingLamp },
  { k: 'bookCrate', at: 'floor', paint: bookCrate, weight: 1.2 },
  { k: 'revolving', at: 'floor', paint: revolving, weight: 0.6 },
  { k: 'chainChest', at: 'floor', paint: chainChest, weight: 0.6 },
  { k: 'wallMap', at: 'wall', paint: wallMap, lift: [3, 5], weight: 0.8 },
  { k: 'portrait', at: 'wall', paint: portrait, lift: [3, 5], weight: 0.8 },
  { k: 'wallShelf', at: 'wall', paint: wallShelf, lift: [2, 4] },
  { k: 'sconce', at: 'wall', paint: sconce, lift: [3, 4], weight: 1.2 },
  { k: 'starChart', at: 'wall', paint: starChart, lift: [3, 6], weight: 0.6 },
  { k: 'shadeLamp', at: 'ceil', paint: shadeLamp, weight: 1.2 },
  { k: 'dryingPages', at: 'ceil', paint: dryingPages, weight: 0.7 },
  { k: 'astrolabe', at: 'ceil', paint: astrolabe, weight: 0.6 },
  { k: 'loosePages', at: 'floor', layer: 'front', paint: loosePages },
  { k: 'droppedBooks', at: 'floor', layer: 'front', paint: droppedBooks },
  ...MORE,
], { density: { floor: 15, wall: 6, ceil: 2, front: 5 } });
