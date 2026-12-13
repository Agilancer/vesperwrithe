// Stacks scenery G: ten low front-layer props (drawn over Straker, at most 40 px tall).
import { Img, Shape, render, idx, hash, E, Z, HP, Wd, I, CP, OL, done, block, bx, cy, cH, ba, rod, ringF, postV, rivets, OAK, BRS, BKS, spine1, bookRow, flatStack, candleIn, cord, bandAt } from './_scenery_kit.mjs';

function spilledInk() { const img = new Img(46, 14);
  // a puddle of ink spreading from a tipped glass pot, a trickle over a crease, a quill beside it
  for (let y = 5; y < 13; y++) for (let x = 2; x < 44; x++) { const u = (x - 22) / 20, v = (y - 8.5) / 3.6, e = u * u + v * v + (hash(x >> 2, y, 3) - 0.5) * 0.25; if (e < 1) img.px(x, y, E.sky[e > 0.8 ? 1 : 0]); }
  for (let x = 8; x < 30; x += 7) img.px(x, 7, E.sky[3]); img.hline(26, 33, 6, E.sky[2]);
  for (let y = 3; y < 8; y++) for (let x = 30; x < 42; x++) { const hh = Math.abs(y - 5.5); if (hh < 2.4 - (x - 30) * 0.02) img.px(x, y, E.glass[x < 34 ? 3 : 2]); }
  img.hline(31, 36, 3, E.glass[5]); img.rect(40, 4, 3, 4, I[2]); img.px(41, 5, E.sky[1]);
  rod(img, 3, 12, 20, 4, E.wax, 1, 1); for (let k = 0; k < 3; k++) img.hline(2 + k, 5 + k, 12 - k, E.wax[2 - (k % 2)]);
  return done(img); }
function bookHeapLow() { const img = new Img(46, 28);
  // three books tumbled together: one flat, one on its spine, one half-open face down; pages show on the fore-edges
  flatStack(img, 20, 27, 28, 3, 3, 5);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 20; i++) img.px(22 + i, 14 + j - Math.round(i * 0.15), j === 0 ? idx(E.carpet, 3) : j === 6 ? idx(E.carpet, 1) : i === 0 ? idx(E.carpet, 1) : E.wax[i > 17 ? 0 : 1]);
  for (let i = 0; i < 20; i++) img.px(22 + i, 14 - Math.round(i * 0.15), idx(E.carpet, 3)); img.hline(23, 40, 18, E.earth[3]);
  spine1(img, 3, 27, 5, 12, BKS[2], { lean: 0 }); for (let k = 0; k < 9; k++) { img.px(36 + (k >> 1), 20 + k, 0); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) img.px(31 + i, 22 + j + Math.round(i * 0.3), idx(E.grass, 3 - (j === 3 ? 1 : 0)));
  return done(img); }
function openBookFloor() { const img = new Img(40, 12);
  for (const x0 of [2, 20]) for (let i = 0; i < 18; i++) { const sag = Math.round(Math.sin(i / 17 * Math.PI) * 1.5); for (let j = 0; j < 7; j++) img.px(x0 + i, 3 + j - (x0 === 2 ? Math.round(i / 17 * 2) : Math.round((17 - i) / 17 * 2)), j === 0 ? E.wax[2] : j === 6 ? E.wax[0] : E.wax[1]); }
  img.rect(1, 9, 38, 2, idx(Z.boot, 2)); img.hline(1, 38, 9, idx(Z.boot, 4)); img.vline(19, 3, 9, E.earth[1]);
  for (const x0 of [4, 22]) for (let y = 4; y < 9; y += 2) img.hline(x0, x0 + 12 - (y % 4), y, E.earth[3]);
  img.vline(20, 8, 11, E.carpet[3]); img.vline(21, 8, 11, E.carpet[2]); return done(img); }
function unrolledScroll() { const img = new Img(54, 14);
  // a scroll that has rolled open across the floor: curled end at each side, writing between, a loose tie
  for (let x = 12; x < 44; x++) for (let y = 7; y < 12; y++) img.px(x, y, E.wax[y === 7 ? 2 : y === 11 ? 0 : 1]);
  for (let y = 8; y < 11; y++) { img.hline(14, 40, y, y % 2 ? E.wax[1] : E.wax[1]); } for (let x = 15; x < 41; x += 6) img.hline(x, x + 3, 9, E.earth[3]);
  for (const [x0, dir] of [[3, 1], [43, -1]]) { for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) { const d = Math.hypot(i - 4.5, j - 4.5); if (d < 4.6 && d > 1.2) img.px(x0 + i, 3 + j, E.wax[d > 3.5 ? 2 : d > 2.4 ? 1 : 0]); else if (d <= 1.2) img.px(x0 + i, 3 + j, E.earth[2]); } }
  img.hline(8, 14, 11, E.wax[0]); img.hline(38, 46, 11, E.wax[0]);
  cord(img, 24, 6, 36, 9, E.carpet, 2, 0); return done(img); }
function broomPan() { const img = new Img(44, 18);
  // a hand-brush of bristles and an iron dustpan with a pinch of dust and a torn page in it
  for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) img.px(2 + i, 10 + j, j < 2 ? OAK[4] : E.earth[j % 2 ? 3 : 4 - (i % 3 === 0 ? 1 : 0)]);
  img.rect(2, 7, 12, 3, OAK[4]); img.hline(2, 13, 7, OAK[5]); rod(img, 14, 8, 26, 6, OAK, 3, 2);
  for (let j = 0; j < 3; j++) img.hline(24 + j, 43 - j, 9 + j * 3, I[4 - j]); img.rect(24, 9, 20, 6, I[3]); img.hline(24, 43, 9, I[5]); img.rect(26, 15, 16, 2, I[1]); img.vline(24, 9, 15, I[2]);
  for (let x = 28; x < 42; x++) img.px(x, 8 - (x % 7 === 0 ? 1 : 0), E.hall[4]); img.rect(32, 6, 6, 3, E.wax[1]); img.hline(32, 37, 6, E.wax[2]); img.hline(33, 36, 7, E.earth[3]);
  return done(img); }
function scrollPile() { const img = new Img(40, 20);
  const roll = (x, y, w, tone) => { for (let j = 0; j < 7; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, E.wax[j < 1 ? 2 : j > 5 ? 0 : 1]); for (const e of [x, x + w - 1]) { img.vline(e, y + 1, y + 5, E.wax[0]); img.px(e === x ? e + 1 : e - 1, y + 3, E.earth[3]); } img.vline(x + (w >> 1), y, y + 6, E.carpet[tone]); img.vline(x + (w >> 1) + 1, y, y + 6, E.carpet[tone + 1]); };
  roll(2, 12, 30, 2); roll(8, 5, 28, 1); roll(14, 12, 24, 2); img.rect(6, 17, 3, 3, E.carpet[3]); return done(img); }
function floorCushion() { const img = new Img(48, 16), sh = new Shape(48, 16);
  sh.ell(24, 9, 22, 6, 1); render(img, sh, { 1: ba(CP, 2) });
  for (let x = 5; x < 44; x += 6) img.px(x, 10, CP[0]); img.hline(14, 33, 4, CP[4]); img.px(24, 8, CP[0]); img.px(25, 8, CP[0]); img.px(24, 9, CP[0]);
  for (const x of [1, 46]) { img.px(x, 12, E.gold[2]); img.vline(x, 13, 15, E.gold[2]); img.px(x - 1, 15, E.gold[1]); img.px(x + 1, 15, E.gold[1]); }
  return done(img); }
function chamberstick() { const img = new Img(26, 22);
  for (let i = 0; i < 18; i++) { const hw = i < 10 ? 9 - i * 0.2 : 7; } img.hline(3, 20, 19, BRS[3]); img.hline(2, 21, 20, BRS[5]); img.hline(3, 20, 18, BRS[6]); img.rect(3, 19, 18, 1, BRS[4]);
  for (let y = 12; y < 19; y++) { img.px(12, y, BRS[4]); img.px(13, y, BRS[5]); } img.hline(9, 16, 12, BRS[6]); img.hline(10, 16, 11, BRS[3]);
  // the ring handle, the candle in its cup, drips of wax
  ringF(img, 22, 14, 3, BRS, 4, 1); img.px(20, 17, BRS[3]); img.px(21, 17, BRS[4]);
  const w = candleIn(img, 11, 11, 6); for (let k = 0; k < 3; k++) img.px(12, 7 + k * 1, E.wax[2]); img.px(10, 8, E.wax[2]); img.px(10, 9, E.wax[1]);
  return { img: done(img), flames: [[w[0], w[1]]] }; }
function spectaclesFloor() { const img = new Img(24, 12);
  ringF(img, 6, 7, 4, I, 4, 1); ringF(img, 17, 7, 4, I, 4, 1); img.hline(9, 14, 5, I[4]); img.px(10, 4, I[3]); img.px(13, 4, I[3]);
  for (const [x, y] of [[4, 6], [5, 5], [15, 6], [16, 5]]) img.px(x, y, E.glass[4]); for (let k = 0; k < 2; k++) { img.px(3 - k, 5 - k * 0, I[3]); }
  rod(img, 20, 6, 23, 4, I, 3, 1); rod(img, 2, 6, 0, 3, I, 3, 1); img.hline(7, 15, 10, E.deep[1]); return done(img); }
function bookStackStrapped() { const img = new Img(34, 36);
  flatStack(img, 17, 35, 30, 6, 8, 5);
  // a leather strap buckled round the stack and a brass buckle
  for (let y = 4; y < 35; y++) { img.px(15, y, Z.boot[2]); img.px(16, y, Z.boot[3]); img.px(17, y, Z.boot[3]); if (img.a(14, y) === 0) continue; } img.rect(14, 16, 5, 4, BRS[4]); img.px(15, 17, BRS[1]); img.px(16, 17, BRS[1]); img.hline(14, 18, 16, BRS[6]);
  return done(img); }
export const ITEMS = [
  { k: 'spilled_ink', title: 'Ink spilled from a tipped pot with a quill', at: 'floor', layer: 'front', paint: spilledInk },
  { k: 'book_heap_low', title: 'Three books tumbled in a heap', at: 'floor', layer: 'front', paint: bookHeapLow },
  { k: 'open_book_floor', title: 'An open book lying face up on the floor', at: 'floor', layer: 'front', paint: openBookFloor },
  { k: 'unrolled_scroll', title: 'A scroll that has rolled open across the floor', at: 'floor', layer: 'front', paint: unrolledScroll },
  { k: 'broom_and_pan', title: 'Hand brush and iron dustpan with a torn page', at: 'floor', layer: 'front', paint: broomPan },
  { k: 'scroll_pile', title: 'Three rolled scrolls heaped and tied', at: 'floor', layer: 'front', paint: scrollPile },
  { k: 'floor_cushion', title: 'Plum reading cushion with gold tassels', at: 'floor', layer: 'front', paint: floorCushion },
  { k: 'chamberstick', title: 'Brass chamberstick with a candle, set on the floor', at: 'floor', layer: 'front', paint: chamberstick },
  { k: 'spectacles_floor', title: 'Fallen round spectacles', at: 'floor', layer: 'front', paint: spectaclesFloor },
  { k: 'book_stack_strapped', title: 'Strapped stack of ledgers', at: 'floor', layer: 'front', paint: bookStackStrapped },
];
