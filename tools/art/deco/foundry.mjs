// The Foundry's props: where the castle casts its iron and its bells. The tileset's riveted black iron, furnace light,
// soot-dark stone and bell bronze (tools/art/tiles.mjs TH.foundry); light from the upper right.
import { Img } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { decoPack } from './_kit.mjs';
import { prop, Shape, render, ol, stamp, idx, chainV, chainS, barrel, lumps, box, rivet, bellDevice } from './_craft.mjs';

const I = E.iron, F = E.flame, S = E.stone, Bz = E.bronze, Wd = E.wood, Ea = E.earth, OL = I[0];
// a crack of fire in dark crust
const glowLine = (img, pts) => { for (const [x, y, k] of pts) { img.px(x, y, F[k ?? 1]); } };

// sand moulds in their iron flasks, pins and sprue cups on top
function moulds() {
  const w = 40, h = 26, img = new Img(w, h);
  box(img, 1, 14, 22, 12, I, 2); box(img, 3, 4, 18, 10, I, 3); box(img, 22, 10, 17, 16, I, 2);
  for (const [x, y, ww] of [[3, 17, 18], [5, 7, 14], [24, 13, 13]]) for (let i = 0; i < ww; i++) img.px(x + i, y, Ea[i > ww - 4 ? 4 : 3]);
  for (const [x, y] of [[2, 15], [20, 15], [4, 5], [18, 5], [23, 11], [36, 11]]) rivet(img, x, y, I, 3);
  stamp(img, ['.aa.', 'abbc', '.bc.'], { a: I[4], b: I[2], c: I[1] }, 9, 1); stamp(img, ['.aa.', 'abbc'], { a: I[4], b: I[2], c: I[1] }, 28, 7);
  for (let x = 24; x < 37; x += 4) img.px(x, 20, I[1]);
  return ol(img, OL);
}
// pig iron, stacked to cool on a pallet
function pigs() {
  const w = 38, h = 18, img = new Img(w, h); box(img, 0, 15, 38, 3, Wd, 2);
  const bar = (x, y, l) => { const sh = new Shape(w, h); sh.rect(x + 1, y, l - 2, 4, 1); sh.rect(x, y + 1, l, 2, 1); render(img, sh, { 1: { R: I, b: 2, mode: 'box', hi: 2 } }); };
  for (const [x, y] of [[1, 11], [13, 11], [25, 11], [6, 7], [18, 7], [12, 3]]) bar(x, y, 12);
  return ol(img, OL);
}
// slag skimmed off the melt and heaped, still hot in its cracks
function slag() {
  const img = new Img(38, 18); lumps(img, [[8, 13, 7, 5], [19, 11, 8, 7], [30, 13, 7, 5], [14, 7, 5, 4], [25, 8, 5, 4]], I, 1, { tone: (x, y) => ((x * 3 + y * 5) % 11 < 2 ? -1 : 0) });
  glowLine(img, [[12, 14, 1], [13, 15, 2], [14, 15, 1], [20, 9, 1], [21, 10, 2], [22, 10, 2], [23, 11, 1], [29, 15, 1], [30, 14, 2], [17, 6, 1]]);
  return ol(img, OL);
}
// a heap of coal and the shovel in it
function coal() {
  const w = 36, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.line(25, 3, 20, 20, 1, 2); sh.poly([[16, 18], [24, 20], [22, 27], [15, 25]], 2); sh.rect(23, 1, 5, 2, 1);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box' } });
  const L = []; for (let k = 0; k < 16; k++) { const x = 3 + ((k * 7) % 30), yy = 27 - Math.round(Math.sin(((x - 1) / 34) * Math.PI) * 7) + (k % 3); L.push([x, yy, 2 + (k % 2), 2]); }
  lumps(img, L, I, 0, { tone: (x, y) => (y < 22 ? 1 : 0) }); lumps(img, [[18, 28, 16, 3]], I, 0);
  return ol(img, OL);
}
// a barrow of coal
function barrow() {
  const w = 44, h = 26, img = new Img(w, h), sh = new Shape(w, h);
  sh.poly([[6, 8], [34, 8], [30, 19], [10, 19]], 1); sh.line(32, 12, 43, 6, 2, 2); sh.line(12, 19, 10, 25, 3, 2); sh.line(28, 19, 30, 25, 3, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box', tone: (x) => (x % 6 === 0 ? -1 : 0) }, 2: { R: Wd, b: 3, mode: 'cyl' }, 3: { R: Wd, b: 2, mode: 'flat' } });
  const wh = new Shape(w, h); wh.ring(8, 19, 3, 6, 1); wh.ell(8, 19, 1.5, 1.5, 2); render(img, wh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 4, mode: 'flat' } });
  lumps(img, [[11, 7, 3, 2], [16, 6, 3, 3], [22, 6, 4, 3], [28, 7, 3, 2], [19, 4, 2, 2]], I, 0, { tone: (x, y) => (y < 6 ? 1 : 0) });
  for (let x = 7; x < 34; x++) img.px(x, 9, I[3]);
  return ol(img, OL);
}
// a bell new from the pit, its mould broken off round its foot: the castle's own device cast on its waist
function bell() {
  const w = 44, h = 44, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 38, 10, 6, 3); sh.rect(32, 38, 10, 6, 3);
  for (let y = 4; y < 38; y++) { const v = (y - 4) / 34, r = v < 0.12 ? 6 + v * 20 : v < 0.75 ? 8.5 + (v - 0.12) * 5 : 11.6 + (v - 0.75) * 30; sh.rect(Math.round(22 - r), y, Math.round(r * 2), 1, 1); }
  sh.rect(19, 0, 6, 4, 2);
  render(img, sh, { 1: { R: Bz, b: 2, mode: 'cyl' }, 2: { R: Bz, b: 2, mode: 'box' }, 3: { R: S, b: 2, mode: 'box' } });
  for (let x = 12; x < 33; x++) { img.px(x, 31, Bz[2]); img.px(x, 32, Bz[5]); }
  bellDevice(img, 22, 16, Bz, 5);
  lumps(img, [[4, 43, 4, 2], [38, 43, 5, 2], [14, 43, 3, 1.5]], Ea, 3);
  return ol(img, OL);
}
// a quench barrel, the tongs left in it
function quench() {
  const w = 22, h = 38, img = new Img(w, h), sh = new Shape(w, h);
  sh.line(8, 2, 10, 20, 1, 1); sh.line(11, 2, 11, 20, 1, 1); sh.rect(7, 1, 3, 2, 1); render(img, sh, { 1: { R: I, b: 3, mode: 'box', hi: 1 } });
  barrel(img, 11, 38, 18, 22, Wd, I); for (let x = 4; x < 18; x++) img.px(x, 16, E.water[x > 13 ? 3 : 2]);
  return ol(img, OL);
}
// a stand of tongs and hammers
function rack() {
  const w = 28, h = 48, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 12, 24, 3, 1); sh.rect(3, 15, 2, 33, 1); sh.rect(23, 15, 2, 33, 1); sh.rect(1, 44, 26, 2, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' } });
  const t = new Shape(w, h);
  for (const [x, k] of [[8, 0], [13, 1], [18, 0], [22, 2]]) { t.rect(x, 4, 1, 38, 2); if (k === 0) { t.rect(x - 1, 2, 3, 3, 3); t.line(x, 4, x + 2, 9, 3, 1); } else if (k === 1) { t.rect(x - 3, 2, 7, 4, 3); } else { t.rect(x - 2, 1, 5, 3, 3); t.rect(x - 1, 4, 3, 2, 3); } }
  render(img, t, { 2: { R: Wd, b: 3, mode: 'flat' }, 3: { R: I, b: 3, mode: 'box' } });
  return ol(img, OL);
}
// a grindstone in its frame, the crank on its axle
function grindstone() {
  const w = 36, h = 32, img = new Img(w, h), sh = new Shape(w, h);
  sh.line(4, 31, 10, 14, 1, 2); sh.line(26, 31, 20, 14, 1, 2); sh.rect(2, 22, 28, 2, 1); sh.poly([[24, 24], [33, 24], [33, 28], [24, 28]], 3);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl' }, 3: { R: Wd, b: 2, mode: 'box' } });
  const g = new Shape(w, h); g.ell(15, 12, 10, 10, 1); g.ell(15, 12, 2, 2, 2); render(img, g, { 1: { R: S, b: 3, mode: 'ball', tone: (x, y) => (Math.round(Math.hypot(x - 15, y - 12)) === 7 ? -1 : 0) }, 2: { R: I, b: 3, mode: 'ball' } });
  const c = new Shape(w, h); c.line(15, 12, 22, 6, 1, 1); c.rect(22, 3, 2, 4, 2); render(img, c, { 1: { R: I, b: 2, mode: 'flat' }, 2: { R: Wd, b: 3, mode: 'flat' } });
  return ol(img, OL);
}
// a crucible slung in its pivot frame, the melt glowing at the lip
function crucible() {
  const w = 38, h = 42, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 10, 3, 32, 1); sh.rect(33, 10, 3, 32, 1); sh.rect(0, 38, 9, 4, 1); sh.rect(29, 38, 9, 4, 1); sh.rect(4, 15, 30, 2, 3);
  for (let y = 10; y < 32; y++) { const v = (y - 10) / 22, r = 9 - v * v * 4; sh.rect(Math.round(19 - r), y, Math.round(r * 2), 1, 2); }
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: S, b: 2, mode: 'cyl', tone: (x, y) => (y > 28 ? -1 : 0) }, 3: { R: I, b: 3, mode: 'box', hi: 1 } });
  for (let x = 11; x < 27; x++) { img.px(x, 10, F[x > 22 ? 4 : 3]); img.px(x, 11, F[2]); }
  for (let x = 13; x < 25; x++) img.px(x, 9, F[x % 3 ? 3 : 2]);
  const lv = new Shape(w, h); lv.line(34, 16, 37, 2, 1, 2); render(img, lv, { 1: { R: I, b: 3, mode: 'cyl' } });
  return ol(img, OL);
}
// a cast-iron pot on its legs over a coal fire
function pot() {
  const w = 30, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.ell(15, 10, 11, 8, 1); sh.rect(4, 2, 22, 6, 1); sh.rect(3, 1, 24, 2, 2); for (const x of [6, 22]) sh.line(x, 16, x + (x < 15 ? -2 : 2), 28, 3, 2);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: I, b: 2, mode: 'flat' } });
  lumps(img, [[11, 27, 3, 2], [16, 27, 3, 2.5], [21, 27, 3, 2]], I, 0); glowLine(img, [[12, 26, 2], [16, 25, 3], [17, 26, 2], [20, 26, 1]]);
  return { img: ol(img, OL), flame: [[13, 26], [18, 26]] };
}
// blade blanks stood in a barrel, waiting for the grinder
function blanks() {
  const w = 22, h = 44, img = new Img(w, h), sh = new Shape(w, h);
  for (const [x, t] of [[6, 4], [10, 0], [14, 6], [17, 3]]) { sh.rect(x, t + 2, 2, 22, 1); sh.poly([[x, t + 2], [x + 2, t + 2], [x + 1, t]], 1); }
  render(img, sh, { 1: { R: I, b: 3, mode: 'cyl' } });
  barrel(img, 11, 44, 18, 20, Wd, I);
  return ol(img, OL);
}
// tongs and hammers hung on the wall
function wallTools() {
  const w = 38, h = 28, img = new Img(w, h), sh = new Shape(w, h);
  for (const x of [5, 15, 25, 33]) sh.rect(x, 0, 2, 2, 3);
  sh.line(5, 2, 3, 26, 1, 1); sh.line(6, 2, 8, 26, 1, 1); sh.rect(2, 24, 3, 3, 2); sh.rect(8, 24, 3, 3, 2);
  sh.rect(15, 2, 2, 18, 1); sh.rect(12, 18, 8, 5, 2);
  sh.rect(25, 2, 2, 20, 1); sh.rect(23, 20, 6, 4, 2); sh.poly([[29, 20], [32, 22], [29, 24]], 2);
  sh.line(33, 2, 34, 22, 2, 2); sh.rect(32, 20, 5, 6, 2);
  render(img, sh, { 1: { R: I, b: 3, mode: 'flat' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: I, b: 4, mode: 'box' } });
  for (let y = 2; y < 18; y++) img.px(16, y, Wd[3]); for (let y = 2; y < 20; y++) img.px(26, y, Wd[3]);
  return ol(img, OL);
}
// the pattern-maker's board: wooden patterns for wheels and a bell, hung to be cast from
function patterns() {
  const w = 40, h = 32, img = new Img(w, h); box(img, 0, 0, 40, 3, Wd, 2);
  const sh = new Shape(w, h);
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; sh.line(10 + Math.cos(a) * 6, 14 + Math.sin(a) * 6, 10 + Math.cos(a) * 8, 14 + Math.sin(a) * 8, 1, 2); } sh.ring(10, 14, 3, 6.6, 1); sh.ell(10, 14, 1.5, 1.5, 1);
  for (let y = 8; y < 30; y++) { const v = (y - 8) / 22, r = 3 + v * 3 + (v > 0.8 ? (v - 0.8) * 15 : 0); sh.rect(Math.round(29 - r), y, Math.round(r * 2), 1, 2); }
  render(img, sh, { 1: { R: Wd, b: 4, mode: 'box', hi: 1 }, 2: { R: Wd, b: 4, mode: 'cyl' } });
  for (const [x0, y0, x1] of [[10, 3, 10], [29, 3, 29]]) for (let y = y0; y < (x0 < 20 ? 6 : 8); y++) img.px(x1, y, E.gold[2]);
  return ol(img, OL);
}
// a steam pipe along the wall, its valve wheel and a gauge
function pipe() {
  const w = 44, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(0, 18, 44, 6, 1); sh.rect(8, 16, 4, 10, 2); sh.rect(32, 16, 4, 10, 2); sh.rect(20, 10, 6, 8, 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cylH' }, 2: { R: Bz, b: 3, mode: 'box' } });
  const wv = new Shape(w, h); wv.ring(23, 7, 4, 6, 1); wv.line(17, 7, 29, 7, 1, 1); wv.line(23, 1, 23, 13, 1, 1); render(img, wv, { 1: { R: Bz, b: 4, mode: 'box', hi: 1 } });
  const g = new Shape(w, h); g.ell(40, 11, 4, 4, 1); g.rect(39, 15, 2, 3, 2); render(img, g, { 1: { R: Bz, b: 3, mode: 'ball' }, 2: { R: Bz, b: 2, mode: 'flat' } });
  for (const [x, y] of [[39, 10], [40, 10], [40, 11]]) img.px(x, y, E.wax[2]); img.px(41, 11, I[0]); img.px(41, 10, I[0]);
  return ol(img, OL);
}
// leather aprons and gauntlets on pegs
function aprons() {
  const w = 34, h = 36, img = new Img(w, h); box(img, 0, 0, 34, 3, Wd, 2);
  const sh = new Shape(w, h); sh.poly([[3, 3], [13, 3], [12, 8], [16, 34], [1, 34], [4, 8]], 1); sh.poly([[20, 3], [25, 3], [27, 12], [25, 20], [20, 20], [19, 12]], 2); sh.poly([[27, 3], [32, 3], [33, 12], [31, 18], [27, 18], [26, 12]], 2);
  render(img, sh, { 1: { R: Ea, b: 3, mode: 'flat', tone: (x, y) => [0, 0, 1, 1, 0, -1, 0, 1][x % 8] + (y > 31 ? -1 : 0) }, 2: { R: Ea, b: 4, mode: 'box', hi: 1 } });
  for (const [x, y] of [[6, 18], [11, 24]]) { img.px(x, y, F[0]); img.px(x + 1, y, Ea[2]); }
  for (const x of [20, 27]) for (let i = 0; i < 6; i++) img.px(x + i, 14, Ea[2]);
  return ol(img, OL);
}
// a lamp in a sooted cage on a wall bracket
function wallLamp() {
  const w = 16, h = 26, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(0, 20, 6, 3, 1); sh.rect(5, 18, 2, 7, 1); sh.rect(6, 8, 8, 2, 2); sh.rect(6, 20, 8, 2, 2); for (const x of [6, 9, 13]) sh.rect(x, 10, 1, 10, 2); sh.poly([[7, 8], [13, 8], [10, 4]], 2);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 2, mode: 'box', hi: 1 } });
  for (let y = 15; y < 20; y++) { img.px(10, y, E.wax[1]); img.px(11, y, E.wax[2]); }
  return { img: ol(img, OL), flame: [[11, 15]] };
}
// the founder's mark cast in bronze: the bell
function mark() {
  const w = 24, h = 22, img = new Img(w, h), sh = new Shape(w, h); sh.poly([[0, 0], [24, 0], [24, 14], [12, 22], [0, 14]], 1);
  render(img, sh, { 1: { R: Bz, b: 3, mode: 'box' } }); bellDevice(img, 12, 3, Bz, 5); for (const [x, y] of [[2, 2], [20, 2]]) rivet(img, x, y, Bz, 4);
  return ol(img, OL);
}
// a heavy chain from the beams, its hook
function chainHook() {
  const w = 16, h = 130, img = new Img(w, h); chainV(img, 8, 0, 112, I); chainV(img, 9, 0, 112, I);
  const sh = new Shape(w, h); sh.rect(6, 110, 6, 5, 1); sh.ring(8, 121, 3, 5.6, 2, -Math.PI * 0.1, Math.PI * 1.05); sh.poly([[2, 120], [5, 118], [4, 122]], 2);
  render(img, sh, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: I, b: 3, mode: 'box', hi: 1 } });
  return ol(img, OL);
}
// a chain hoist: a block and its loop of chain
function hoist() {
  const w = 28, h = 104, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(11, 0, 6, 4, 1); sh.rect(6, 4, 16, 16, 2); sh.ell(14, 12, 6, 6, 3);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 2, mode: 'box' }, 3: { R: I, b: 3, mode: 'ball' } });
  chainV(img, 8, 20, 70, I); chainV(img, 20, 20, 90, I); chainS(img, 8, 70, 14, 78, I, 2); chainS(img, 14, 78, 8, 70, I, 0);
  const k = new Shape(w, h); k.rect(18, 90, 5, 4, 1); k.ring(20, 99, 2.5, 4.6, 2, -Math.PI * 0.1, Math.PI * 1.05); render(img, k, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: I, b: 3, mode: 'box', hi: 1 } });
  return ol(img, OL);
}
// a caged lamp let down on a chain
function hangLamp() {
  const w = 16, h = 70, img = new Img(w, h); chainV(img, 8, 0, 50, I);
  const sh = new Shape(w, h); sh.poly([[4, 54], [12, 54], [8, 50]], 1); sh.rect(3, 54, 10, 2, 1); sh.rect(3, 66, 10, 2, 1); for (const x of [3, 8, 12]) sh.rect(x, 56, 1, 10, 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box', hi: 1 } }); for (let y = 61; y < 66; y++) { img.px(7, y, E.wax[1]); img.px(8, y, E.wax[2]); }
  return { img: ol(img, OL), flame: [[8, 61]] };
}
const slagFront = () => { const img = new Img(28, 8); lumps(img, [[5, 5, 4, 2.5], [13, 5, 5, 3], [22, 6, 4, 2]], I, 1); glowLine(img, [[12, 6, 1], [13, 6, 2], [21, 6, 1]]); return ol(img, OL); };
const coalFront = () => { const img = new Img(32, 7); lumps(img, [[3, 5, 2, 1.5], [8, 5, 3, 2], [27, 5, 2.5, 1.5]], I, 0); const sh = new Shape(32, 7); sh.line(12, 4, 26, 5, 1, 1); sh.line(12, 6, 26, 5, 1, 1); render(img, sh, { 1: { R: I, b: 3, mode: 'flat' } }); return ol(img, OL); };

export const bake = () => decoPack([
  prop('moulds', 'floor', moulds, { weight: 2 }),
  prop('pigs', 'floor', pigs, { weight: 2 }),
  prop('slag', 'floor', slag, { weight: 2 }),
  prop('coal', 'floor', coal, { weight: 2 }),
  prop('barrow', 'floor', barrow),
  prop('bell', 'floor', bell, { weight: 0.6 }),
  prop('quench', 'floor', quench),
  prop('rack', 'floor', rack),
  prop('grindstone', 'floor', grindstone),
  prop('crucible', 'floor', crucible),
  prop('pot', 'floor', pot),
  prop('blanks', 'floor', blanks),
  prop('wallTools', 'wall', wallTools, { weight: 2, lift: [2, 5] }),
  prop('patterns', 'wall', patterns, { lift: [3, 7] }),
  prop('pipe', 'wall', pipe, { lift: [4, 9] }),
  prop('aprons', 'wall', aprons, { lift: [2, 5] }),
  prop('wallLamp', 'wall', wallLamp, { weight: 2, lift: [3, 6] }),
  prop('mark', 'wall', mark, { lift: [5, 9] }),
  prop('chainHook', 'ceil', chainHook, { weight: 2 }),
  prop('hoist', 'ceil', hoist),
  prop('hangLamp', 'ceil', hangLamp),
  prop('slagFront', 'floor', slagFront, { layer: 'front', weight: 2 }),
  prop('coalFront', 'floor', coalFront, { layer: 'front' }),
], { density: { floor: 20, wall: 10, ceil: 4, front: 2 } });
