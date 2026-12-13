// The Undercroft's props: the castle's cellars and stores under rubble vaults. Casks and kegs, sacks and bins, the
// larder's hooks, the cooper's and the cellarman's tools. Dark earth and candle-warm stone (E.earth, E.hall), oak
// (E.wood), black iron; sacking from the burial rags' ramp (Z.ragB). One light, upper right, as the tileset.
import { decoPack } from './_kit.mjs';
import { MORE } from './_undercroft_more.mjs';
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, leaf, planks, block, idx, E, Z, HP, lerp, hash } from './_brush.mjs';
const HP_STEEL = HP.steel;

const Ea = E.earth, Hh = E.hall, Wd = E.wood, I = E.iron, Rg = Z.ragB, Gr = E.grass, Lf = E.leaf, WX = E.wax, CP = E.carpet, OL = Ea[0];
const done = (img) => outline(img, OL);
// a barrel standing: staves banded across, iron hoops, a lit lip
function barrelUp(sh, x, y, w, h, p, hoop) { for (let j = 0; j < h; j++) { const v = j / (h - 1), bulge = Math.round(Math.sin(v * Math.PI) * 1.5); sh.rect(x - bulge, y + j, w + bulge * 2, 1, (j === 2 || j === h - 3 || j === Math.round(h * 0.36) || j === Math.round(h * 0.64)) ? hoop : p); } }
const staves = (img, x0, x1, y0, y1) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if ((x - x0) % 4 === 3 && (img.get(x, y) === Wd[2] || img.get(x, y) === Wd[3] || img.get(x, y) === Wd[4])) img.px(x, y, dnW(img.get(x, y))); };
const dnW = (c) => Wd[Math.max(0, Wd.indexOf(c) - 1)];
// a cask lying with its end to us
function caskEnd(img, cx, cy, r) { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue;
  const rim = d > r - 1.6, ang = Math.atan2(-dy, dx); let c; if (rim) c = I[ang > -0.6 && ang < 2.2 ? 4 : 1]; else if (d > r - 3) c = Wd[ang > -0.4 && ang < 2.4 ? 4 : 2]; else c = Wd[(Math.floor(x - cx + r) % 4 === 0) ? 1 : dx > r * 0.3 ? 4 : 3]; img.px(x, y, c); } }

// a cask on a trestle, its tap dripping into a bucket
function caskTap() {
  const img = new Img(40, 34), sh = new Shape(40, 34);
  sh.rect(4, 22, 3, 12, 1); sh.rect(30, 22, 3, 12, 1); sh.rect(2, 20, 33, 3, 2); sh.line(6, 33, 12, 23, 1, 2); sh.line(31, 33, 25, 23, 1, 2);
  sh.rect(3, 4, 30, 16, 3); for (const x of [6, 13, 23, 30]) sh.rect(x, 4, 2, 16, 4);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: Wd, b: 3, mode: 'cylH', tone: (x, y) => ((y - 4) % 4 === 3 ? -1 : 0) }, 4: { R: I, b: 2, mode: 'cylH' } });
  caskEnd(img, 33, 12, 8);
  const t = new Shape(40, 34); t.rect(37, 13, 3, 2, 1); t.rect(38, 15, 2, 3, 1); render(img, t, { 1: { R: E.bronze, b: 4, mode: 'box' } });
  const b = new Shape(40, 34); b.poly([[31, 26], [39, 26], [38, 34], [32, 34]], 1); render(img, b, { 1: { R: Wd, b: 2, mode: 'cyl' } }); for (let x = 32; x < 39; x++) { img.px(x, 29, I[x > 36 ? 3 : 2]); img.px(x, 26, Wd[4]); }
  img.px(38, 20, CP[2]); img.px(38, 22, CP[3]);
  return done(img);
}
// a keg standing, its lid on, a ladle hung on the rim
function keg() {
  const img = new Img(20, 28), sh = new Shape(20, 28); barrelUp(sh, 3, 3, 14, 25, 1, 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'cyl' } }); staves(img, 1, 19, 5, 26);
  for (let x = 3; x < 17; x++) { img.px(x, 3, Wd[x > 11 ? 5 : 4]); img.px(x, 2, Wd[3]); }
  for (let y = 0; y < 8; y++) img.px(15, y, I[3]); img.px(16, 0, I[4]); img.px(14, 7, I[2]); img.px(15, 7, I[3]); img.px(16, 7, I[4]);
  return done(img);
}
// three kegs laid in a pyramid, chocked
function kegStack() {
  const img = new Img(34, 28);
  caskEnd(img, 9, 20, 7.5); caskEnd(img, 25, 20, 7.5); caskEnd(img, 17, 8, 7.5);
  const c = new Shape(34, 28); c.poly([[0, 28], [4, 24], [5, 28]], 1); c.poly([[29, 28], [30, 24], [34, 28]], 1); render(img, c, { 1: { R: Wd, b: 2, mode: 'box' } });
  return done(img);
}
// a sack opened and slumped, turnips spilled from it
function sackOpen() {
  const img = new Img(26, 22), sh = new Shape(26, 22);
  sh.poly([[3, 22], [2, 14], [5, 6], [9, 3], [14, 3], [17, 7], [18, 14], [17, 22]], 1); sh.poly([[7, 5], [10, 1], [15, 2], [14, 5]], 2);
  render(img, sh, { 1: { R: Rg, b: 2, mode: 'cyl', tone: (x, y) => ((x * 3 + y) % 11 === 0 ? -1 : 0) }, 2: { R: Rg, b: 1, mode: 'box' } });
  for (const [x, y] of [[8, 12], [9, 13], [13, 17], [14, 18], [6, 18]]) img.px(x, y, Rg[1]);
  for (const [x, y] of [[20, 19], [24, 20], [21, 15]]) { sphere(img, x, y, 2.4, Z.shroud, 2); img.px(x, y - 3, Gr[4]); img.px(x - 1, y - 4, Gr[3]); }
  return done(img);
}
// a crate of onions and turnips, lid off
function rootCrate() {
  const img = new Img(28, 22);
  for (let k = 0; k < 7; k++) { const x = 4 + k * 3.3, y = 6 + (k % 2); sphere(img, x, y, 2.6, k % 3 ? E.bronze : Z.shroud, k % 3 ? 4 : 2); img.px(Math.round(x), Math.round(y) - 3, Gr[3]); }
  planks(img, 1, 8, 26, 14, Wd, 3, { bh: 5, seed: 3 });
  for (let y = 8; y < 22; y++) { img.px(1, y, Wd[2]); img.px(2, y, Wd[3]); img.px(25, y, Wd[4]); img.px(26, y, Wd[3]); }
  return done(img);
}
// a slatted rack of cheeses ripening
function cheeseRack() {
  const img = new Img(36, 50), sh = new Shape(36, 50);
  sh.rect(1, 0, 3, 50, 1); sh.rect(32, 0, 3, 50, 1); for (const y of [12, 26, 40]) sh.rect(1, y, 34, 2, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' } });
  for (const [y, n] of [[12, 3], [26, 3], [40, 2]]) for (let k = 0; k < n; k++) { const cx = 9 + k * 9 + (y === 40 ? 4 : 0), w = 8, h = 6; const c = new Shape(36, 50); c.rect(cx - 4, y - h, w, h, 1); render(img, c, { 1: { R: WX, b: 1, mode: 'cylH', side: 0 } }); for (let x = cx - 4; x < cx + 4; x++) img.px(x, y - h, x > cx ? WX[2] : WX[1]); img.px(cx - 4, y - 3, E.bronze[4]); }
  return done(img);
}
// earthenware oil jars, lidded and tied
function oilJars() {
  const img = new Img(36, 30), sh = new Shape(36, 30);
  sh.turn(9, [[3, 3], [5, 4], [9, 7], [18, 7.5], [25, 5], [29, 4]], 1); sh.turn(24, [[8, 2.5], [10, 3.5], [14, 6], [21, 6], [26, 4], [29, 3]], 2); sh.turn(32, [[18, 2], [20, 3], [24, 4], [29, 3]], 3);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: Wd, b: 3, mode: 'cyl' }, 3: { R: Wd, b: 2, mode: 'cyl' } });
  for (const [cx, y, w] of [[9, 3, 4], [24, 8, 3], [32, 18, 2]]) { for (let x = cx - w - 1; x < cx + w + 1; x++) { img.px(x, y - 1, Rg[x > cx ? 3 : 2]); img.px(x, y, Rg[1]); } img.px(cx - 1, y - 2, Rg[2]); img.px(cx, y - 2, Rg[3]); }
  for (let x = 3; x < 16; x++) img.px(x, 14, Wd[2]); for (let x = 19; x < 30; x++) img.px(x, 17, Wd[2]);
  return done(img);
}
// a handcart, a sack and a cask on its bed
function cart() {
  const img = new Img(46, 30), sh = new Shape(46, 30);
  sh.line(0, 9, 10, 15, 1, 2); sh.rect(8, 14, 34, 4, 2); sh.rect(8, 6, 2, 8, 2); sh.rect(40, 6, 2, 8, 2); sh.rect(36, 18, 2, 6, 1);
  sh.ell(16, 7, 6, 6, 4); sh.rect(26, 3, 12, 11, 5);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 4: { R: Rg, b: 2, mode: 'ball' }, 5: { R: Wd, b: 3, mode: 'cylH' } });
  for (const x of [28, 35]) for (let y = 3; y < 14; y++) img.px(x, y, I[2]);
  const wh = new Shape(46, 30); wh.ring(20, 22, 5, 7.5, 1); wh.ell(20, 22, 1.5, 1.5, 2); for (let a = 0; a < 6; a++) wh.line(20, 22, 20 + Math.cos(a * 1.047) * 6, 22 + Math.sin(a * 1.047) * 6, 2, 1);
  render(img, wh, { 1: { R: Wd, b: 3, mode: 'ball' }, 2: { R: Wd, b: 2, mode: 'flat' } });
  return done(img);
}
// the butcher's block, a cleaver bitten into it
function block_() {
  const img = new Img(22, 26), sh = new Shape(22, 26);
  sh.rect(3, 10, 16, 14, 1); sh.rect(2, 8, 18, 3, 2); sh.rect(4, 24, 3, 2, 3); sh.rect(15, 24, 3, 2, 3);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl', tone: (x, y) => (y % 5 === 0 ? -1 : 0) }, 2: { R: Wd, b: 4, mode: 'box' }, 3: { R: Wd, b: 2, mode: 'box' } });
  for (let x = 4; x < 18; x += 3) img.px(x, 8, Wd[2]);
  const c = new Shape(22, 26); c.poly([[8, 1], [15, 0], [16, 8], [9, 9]], 1); c.rect(15, 2, 6, 2, 2); render(img, c, { 1: { R: HP_STEEL, b: 2, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } });
  img.px(11, 7, CP[1]); img.px(12, 7, CP[1]);
  return done(img);
}
// a salt bin, its lid propped, salt heaped inside
function saltBin() {
  const img = new Img(32, 26), sh = new Shape(32, 26);
  sh.rect(2, 10, 28, 16, 1); sh.poly([[2, 10], [6, 1], [9, 1], [5, 10]], 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' } }); planks(img, 2, 11, 28, 15, Wd, 2, { bh: 5, seed: 8 });
  for (let x = 7; x < 29; x++) { const y = 9 - Math.round(Math.sin(((x - 7) / 22) * Math.PI) * 3); for (let j = y; j < 11; j++) img.px(x, j, WX[j === y ? 2 : 1]); }
  for (const x of [3, 28]) for (let y = 11; y < 26; y++) img.px(x, y, I[x > 20 ? 3 : 1]);
  return done(img);
}
// a quern: two millstones, the upper with its handle
function quern() {
  const img = new Img(28, 22), sh = new Shape(28, 22);
  sh.rect(2, 14, 24, 8, 1); sh.rect(4, 8, 20, 6, 2); sh.rect(20, 1, 2, 7, 3);
  render(img, sh, { 1: { R: Hh, b: 3, mode: 'cylH' }, 2: { R: Hh, b: 4, mode: 'cylH' }, 3: { R: Wd, b: 4, mode: 'box' } });
  for (let x = 2; x < 26; x += 3) img.px(x, 18, Hh[2]); for (let x = 9; x < 19; x++) img.px(x, 8, Hh[2]); img.px(13, 8, Hh[0]); img.px(14, 8, Hh[0]);
  for (let x = 5; x < 24; x++) if (x % 5) img.px(x, 13, WX[1]);
  return done(img);
}
// firewood stacked between two posts
function woodpile() {
  const img = new Img(44, 26); for (let r = 0; r < 4; r++) for (let k = 0; k < 7 - (r === 3 ? 2 : 0); k++) { const cx = 5 + k * 5.6 + (r % 2) * 2.8 + (r === 3 ? 5 : 0), cy = 22 - r * 5; const rr = 2.6 + hash(k, r, 4) * 0.4;
    for (let y = Math.floor(cy - rr); y <= cy + rr; y++) for (let x = Math.floor(cx - rr); x <= cx + rr; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > rr) continue; img.px(x, y, d > rr - 1 ? E.bark[x + 0.5 > cx && y + 0.5 < cy ? 4 : 2] : d < 1 ? Wd[3] : Wd[d < rr - 1.6 ? 5 : 4]); } }
  for (const x of [0, 41]) for (let y = 4; y < 26; y++) { img.px(x, y, Wd[2]); img.px(x + 1, y, Wd[3]); img.px(x + 2, y, Wd[1]); }
  return done(img);
}
// a ladder leaned on the wall
function ladder() {
  const img = new Img(20, 72); for (let y = 0; y < 72; y++) { const x = Math.round(12 - (y / 72) * 9); if (y % 9 === 4) for (let i = 1; i < 7; i++) { img.px(x + i, y, Wd[4]); img.px(x + i, y + 1, Wd[1]); } img.px(x, y, Wd[3]); img.px(x + 1, y, Wd[2]); img.px(x + 7, y, Wd[4]); img.px(x + 8, y, Wd[2]); }
  return done(img);
}
// a pickling tub, its lid weighed down with a stone
function tub() {
  const img = new Img(24, 22), sh = new Shape(24, 22);
  sh.poly([[2, 8], [22, 8], [20, 22], [4, 22]], 1); for (const y of [10, 18]) sh.rect(2, y, 20, 2, 2); sh.rect(1, 6, 22, 2, 3); sh.ell(12, 3.5, 5, 3.5, 4);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'cyl' }, 3: { R: Wd, b: 4, mode: 'box' }, 4: { R: E.stone, b: 3, mode: 'ball' } });
  staves(img, 2, 22, 8, 22); return done(img);
}
// a plank shelf on two brackets: crocks, a jug, a pot of dripping
function crockShelf() {
  const img = new Img(42, 26), sh = new Shape(42, 26);
  sh.rect(0, 16, 42, 3, 1); sh.poly([[4, 19], [7, 19], [7, 26], [6, 26]], 2); sh.poly([[35, 19], [38, 19], [36, 26], [35, 26]], 2);
  sh.turn(7, [[6, 2], [8, 3], [10, 4.5], [14, 4.5], [16, 3.5]], 3); sh.turn(17, [[2, 1.5], [4, 2], [7, 4], [13, 4.5], [16, 3.5]], 4); sh.rect(20, 6, 2, 5, 4); sh.turn(29, [[8, 4], [10, 5], [14, 5], [16, 4]], 5); sh.turn(37, [[10, 2.5], [12, 3], [16, 3]], 3);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: Hh, b: 4, mode: 'cyl' }, 4: { R: E.bronze, b: 3, mode: 'cyl' }, 5: { R: E.stone, b: 3, mode: 'cyl' } });
  for (let x = 25; x < 34; x++) img.px(x, 8, WX[1]); for (let x = 3; x < 12; x++) img.px(x, 11, Hh[2]);
  return done(img);
}
// bunches of herbs drying on a rail of pegs
function herbRail() {
  const img = new Img(44, 28); for (let x = 0; x < 44; x++) { img.px(x, 1, Wd[4]); img.px(x, 2, Wd[2]); }
  for (const [x, len, R] of [[5, 18, Gr], [14, 24, E.leaf], [23, 16, Z.shroud], [32, 22, Gr], [40, 15, E.bronze]]) { img.px(x, 3, Wd[3]); for (let y = 4; y < 7; y++) img.px(x, y, Rg[2]);
    for (let y = 7; y < 7 + len; y++) { const hw = Math.round(1 + ((y - 7) / len) * 3); for (let i = -hw; i <= hw; i++) if ((i + y) % 3 !== 0 || Math.abs(i) < 2) img.px(x + i, y, idx(R, (R === E.leaf ? 2 : 2) + (i > 0 ? 1 : 0) - (y > 7 + len - 3 ? 1 : 0))); } }
  return done(img);
}
// a rack of tools: shovel, rake, a cooper's adze, a bow saw
function toolRack() {
  const img = new Img(40, 44); for (let x = 0; x < 40; x++) { img.px(x, 2, Wd[4]); img.px(x, 3, Wd[2]); }
  const sh = new Shape(40, 44); sh.rect(5, 4, 2, 30, 1); sh.poly([[2, 34], [10, 34], [9, 43], [3, 43]], 2); sh.rect(15, 4, 2, 32, 1); sh.rect(11, 36, 10, 2, 2); for (let x = 11; x < 21; x += 3) sh.rect(x, 38, 1, 3, 2);
  sh.rect(26, 4, 2, 16, 1); sh.poly([[23, 18], [31, 18], [30, 22], [24, 21]], 2); sh.ring(33, 30, 5, 6.5, 1, -Math.PI, 0); sh.rect(27, 30, 12, 1, 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: I, b: 3, mode: 'box' } }); return done(img);
}
// a rushlight holder on the wall, its rush burning
function rushlight() {
  const img = new Img(12, 22), sh = new Shape(12, 22); sh.rect(2, 4, 2, 16, 1); sh.rect(2, 10, 7, 2, 1); sh.rect(7, 6, 2, 6, 1); sh.rect(1, 2, 4, 2, 1);
  render(img, sh, { 1: { R: I, b: 3, mode: 'box' } }); const f = candle(img, 6, 6, 3, WX); return { img: done(img), flames: [f] };
}
// larder hooks on a rail: a side of bacon, two fowl, an empty hook
function meatHooks() {
  const img = new Img(46, 58); chainV(img, 4, 0, 8); chainV(img, 41, 0, 8); for (let x = 2; x < 44; x++) { img.px(x, 8, I[3]); img.px(x, 9, I[1]); }
  const hook = (x, y) => { for (let j = 0; j < 4; j++) img.px(x, y + j, I[3]); img.px(x + 1, y + 4, I[2]); img.px(x + 2, y + 3, I[3]); };
  for (const x of [9, 22, 32, 40]) hook(x, 10);
  const sh = new Shape(46, 58); sh.poly([[5, 16], [14, 15], [15, 40], [12, 50], [6, 48], [4, 30]], 1); sh.ell(23, 26, 5, 8, 2); sh.rect(22, 14, 2, 6, 3); sh.ell(33, 24, 4, 7, 2); sh.rect(32, 14, 2, 5, 3);
  render(img, sh, { 1: { R: CP, b: 1, mode: 'cyl' }, 2: { R: E.bronze, b: 4, mode: 'ball' }, 3: { R: Z.bone, b: 2, mode: 'box' } });
  for (let y = 18; y < 48; y += 4) for (let x = 5; x < 15; x++) if (img.get(x, y) >>> 24) img.px(x, y, WX[1]);
  for (const [x, y] of [[20, 30], [21, 32], [31, 28]]) img.px(x, y, E.bronze[2]);
  return done(img);
}
// strings of onions from the vault
function onions() {
  const img = new Img(26, 46); for (const [x, n] of [[5, 7], [13, 9], [21, 6]]) { for (let y = 0; y < 5; y++) img.px(x, y, Rg[3]); for (let k = 0; k < n; k++) sphere(img, x + (k % 2 ? 1 : -1), 7 + k * 4.4, 2.6, E.bronze, 4); }
  return done(img);
}
// a pulley from the vault, its rope down to a sack on the hook
function pulley() {
  const img = new Img(20, 74), sh = new Shape(20, 74); sh.rect(8, 0, 4, 3, 1); sh.rect(9, 3, 2, 4, 1); sh.ell(10, 11, 5, 5, 2); sh.ell(10, 11, 1.5, 1.5, 1);
  render(img, sh, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'ball' } });
  cord(img, 5, 11, 5, 52, Rg, 2); cord(img, 15, 11, 15, 36, Rg, 2); for (let x = 14; x < 17; x++) img.px(x, 37, I[3]);
  const s = new Shape(20, 74); s.poly([[1, 56], [5, 52], [10, 56], [11, 66], [9, 74], [1, 74], [0, 66]], 1); render(img, s, { 1: { R: Rg, b: 2, mode: 'cyl' } });
  for (let x = 2; x < 9; x++) img.px(x, 57, Rg[1]);
  return done(img);
}
// an iron lantern on a chain
function lantern() {
  const img = new Img(14, 46); chainV(img, 7, 0, 28); const sh = new Shape(14, 46); sh.poly([[3, 31], [11, 31], [7, 27]], 1); sh.rect(2, 31, 10, 2, 1); sh.rect(2, 43, 10, 2, 1); sh.rect(2, 33, 1, 10, 1); sh.rect(11, 33, 1, 10, 1);
  render(img, sh, { 1: { R: I, b: 3, mode: 'box' } }); for (let y = 33; y < 43; y++) for (let x = 3; x < 11; x++) img.px(x, y, E.flame[y > 39 ? 0 : x > 7 ? 1 : 0]);
  const f = candle(img, 6, 43, 3); return { img: done(img), flames: [f] };
}
// loose straw underfoot
function straw() {
  const img = new Img(30, 7); for (let k = 0; k < 16; k++) { const x0 = 1 + ((k * 7) % 26), y = 6 - (k % 3), len = 3 + (k % 4), s = k % 2 ? 1 : -1; for (let i = 0; i < len; i++) img.px(x0 + i, y - (i > len / 2 ? (s > 0 ? 1 : 0) : 0), E.gold[k % 3 ? 2 : 3]); }
  return done(img);
}
// a crock broken on the flags, a bottle rolled away
function shards() {
  const img = new Img(24, 8), sh = new Shape(24, 8); sh.poly([[1, 8], [3, 4], [7, 5], [8, 8]], 1); sh.poly([[9, 8], [11, 6], [13, 8]], 1); sh.rect(15, 5, 7, 3, 2); sh.rect(21, 6, 3, 1, 2);
  render(img, sh, { 1: { R: Hh, b: 4, mode: 'box' }, 2: { R: E.leaf, b: 2, mode: 'cylH' } }); img.px(17, 5, Gr[4]); return done(img);
}

export const bake = () => decoPack([
  { k: 'caskTap', at: 'floor', paint: caskTap },
  { k: 'keg', at: 'floor', paint: keg, weight: 2.2 },
  { k: 'kegStack', at: 'floor', paint: kegStack, weight: 1.4 },
  { k: 'sackOpen', at: 'floor', paint: sackOpen, weight: 1.6 },
  { k: 'rootCrate', at: 'floor', paint: rootCrate, weight: 1.3 },
  { k: 'cheeseRack', at: 'floor', paint: cheeseRack, weight: 0.8 },
  { k: 'oilJars', at: 'floor', paint: oilJars },
  { k: 'cart', at: 'floor', paint: cart, weight: 0.6 },
  { k: 'block', at: 'floor', paint: block_, weight: 0.7 },
  { k: 'saltBin', at: 'floor', paint: saltBin, weight: 0.8 },
  { k: 'quern', at: 'floor', paint: quern, weight: 0.6 },
  { k: 'woodpile', at: 'floor', paint: woodpile },
  { k: 'ladder', at: 'floor', paint: ladder, weight: 0.6 },
  { k: 'tub', at: 'floor', paint: tub },
  { k: 'crockShelf', at: 'wall', paint: crockShelf, lift: [2, 4] },
  { k: 'herbRail', at: 'wall', paint: herbRail, lift: [3, 5] },
  { k: 'toolRack', at: 'wall', paint: toolRack, lift: [1, 3], weight: 0.8 },
  { k: 'rushlight', at: 'wall', paint: rushlight, lift: [3, 4], weight: 1.2 },
  { k: 'meatHooks', at: 'ceil', paint: meatHooks },
  { k: 'onions', at: 'ceil', paint: onions },
  { k: 'pulley', at: 'ceil', paint: pulley, weight: 0.7 },
  { k: 'lantern', at: 'ceil', paint: lantern, weight: 1.2 },
  { k: 'straw', at: 'floor', layer: 'front', paint: straw, weight: 1.5 },
  { k: 'shards', at: 'floor', layer: 'front', paint: shards },
  ...MORE,
], { density: { floor: 14, wall: 6, ceil: 3, front: 6 } });
