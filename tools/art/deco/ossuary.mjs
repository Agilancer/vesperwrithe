// The Ossuary Catacombs' props: the sexton's trade among the charnel walls. Coffins on trestles and in stacks, a
// shrouded bier, bone boxes and cinerary urns, femurs bundled for the walls, a handcart of bones, a grave-bell, old
// markers brought down from the yard; loculi, bone rosettes and painted skulls on the walls; a gibbet cage, a bone
// garland and old webs in the vault. Bone (Z.bone), grave dirt (Z.dirt), the deep dark (E.deep), oak, iron, shroud.
// One light, upper right, as the tileset.
import { decoPack } from './_kit.mjs';
import { Img, Shape, render, outline, stamp, chainV, chainS, cord, candle, skull, bone, bellG, idx, E, Z } from './_brush.mjs';
import { MORE } from './_ossuary_more.mjs';

const B = Z.bone, Dt = Z.dirt, D = E.deep, Wd = E.wood, I = E.iron, Sh = Z.shroud, St = E.stone, Ea = E.earth, Gr = E.grass, OL = D[0];
const done = (img) => outline(img, OL);
// a long bone lying along x (as the tileset draws them)
const boneH = (img, x, y, len, b = 1) => { for (let i = 0; i < len; i++) { img.px(x + i, y, idx(B, b + 1)); img.px(x + i, y + 1, idx(B, b)); } for (const ex of [x - 1, x + len]) { img.px(ex, y - 1, idx(B, b + 1)); img.px(ex, y, idx(B, b + 1)); img.px(ex, y + 1, idx(B, b)); img.px(ex, y + 2, idx(B, b - 1)); } };
// a long bone standing along y
const boneV = (img, x, y, len, b = 1) => { for (let j = 0; j < len; j++) { img.px(x, y + j, idx(B, b)); img.px(x + 1, y + j, idx(B, b + 1)); } for (const ey of [y - 1, y + len]) { img.px(x - 1, ey, idx(B, b)); img.px(x, ey, idx(B, b + 1)); img.px(x + 1, ey, idx(B, b + 1)); img.px(x + 2, ey, idx(B, b + 1)); } };
// a trestle: two crossed legs under a bar, centred on x, from y0 down to y1
const trestle = (sh, x, y0, y1, p) => { sh.line(x - 4, y1, x + 3, y0, p, 2); sh.line(x + 4, y1, x - 3, y0, p, 2); sh.rect(x - 6, y0, 12, 2, p); };
// a coffin seen from the side: the shoulder wider than the foot; the lid's seam
const coffin = (sh, x0, x1, y0, y1, p) => sh.poly([[x0, y0 + 2], [x0 + 3, y0], [x1, y0], [x1, y1], [x0 + 3, y1], [x0, y1 - 2]], p);

// a coffin on trestles, its lid knocked askew and a fold of the shroud out over the side
function coffinTrestles() {
  const img = new Img(56, 32), sh = new Shape(56, 32); trestle(sh, 12, 22, 32, 1); trestle(sh, 42, 22, 32, 1); coffin(sh, 3, 48, 12, 22, 2); sh.poly([[12, 12], [52, 6], [53, 9], [13, 15]], 3);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: Wd, b: 3, mode: 'box' } });
  for (let x = 6; x < 47; x++) img.px(x, 17, Wd[0]); for (const x of [14, 36]) { img.px(x, 19, I[3]); img.px(x + 1, 19, I[2]); img.px(x + 2, 19, I[3]); }
  for (const [x, y0, len] of [[4, 12, 5], [5, 12, 7], [6, 12, 6], [7, 12, 4], [8, 12, 3]]) for (let j = 0; j < len; j++) img.px(x, y0 + j, Sh[j === 0 ? 3 : x === 4 ? 1 : 2]);
  return done(img);
}
// three coffins stacked to wait their turn, the oldest at the bottom
function coffinStack() {
  const img = new Img(42, 34), sh = new Shape(42, 34); coffin(sh, 1, 40, 23, 34, 1); coffin(sh, 4, 37, 12, 23, 2); coffin(sh, 6, 35, 2, 12, 3);
  render(img, sh, { 1: { R: Wd, b: 1, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: Wd, b: 3, mode: 'box' } });
  for (const [x0, x1, y] of [[4, 39, 27], [7, 36, 16], [9, 34, 5]]) for (let x = x0; x < x1; x++) img.px(x, y, Wd[0]);
  for (const [x, y] of [[12, 30], [28, 30], [14, 19], [27, 19], [16, 8], [26, 8]]) { img.px(x, y, I[2]); img.px(x + 1, y, I[3]); }
  for (let x = 8; x < 34; x++) if ((x >> 2) % 2) img.px(x, 2, B[0]); return done(img);
}
// long bones bundled upright with cord, waiting to be built into the wall; a skull at their foot
function femurBundle() {
  const img = new Img(24, 38); for (let k = 0; k < 8; k++) boneV(img, 3 + k * 2 + (k > 3 ? 1 : 0), 3 + (k * 5) % 4, 32 - (k * 5) % 4, k % 2 ? 0 : 1);
  for (const y of [11, 25]) for (let x = 2; x < 22; x++) { img.px(x, y, Ea[x > 14 ? 4 : 3]); img.px(x, y + 1, Ea[x > 14 ? 2 : 1]); } skull(img, 15, 31, B, 2, 0); return done(img);
}
// cinerary urns, lidded; one fallen and broken, its ash spilled
function urns() {
  const img = new Img(38, 26), sh = new Shape(38, 26); sh.turn(7, [[4, 3], [6, 6], [14, 7], [22, 5], [26, 4]], 1); sh.turn(19, [[9, 2], [11, 5], [17, 5], [23, 4], [26, 3]], 1); sh.rect(5, 1, 5, 3, 2); sh.rect(17, 7, 5, 2, 2);
  sh.poly([[26, 17], [34, 15], [37, 20], [35, 25], [27, 25]], 3);
  render(img, sh, { 1: { R: Ea, b: 3, mode: 'cyl' }, 2: { R: Ea, b: 2, mode: 'box' }, 3: { R: Ea, b: 2, mode: 'cylH' } });
  for (const [cx, y, w] of [[7, 10, 6], [19, 14, 4]]) for (let i = -w; i < w; i++) img.px(cx + i, y, Ea[1]); for (let x = 27; x < 33; x++) img.px(x, 21, D[1]);
  for (let x = 25; x < 37; x++) { img.px(x, 25, St[x > 31 ? 3 : 4]); if (x > 27 && x < 33) img.px(x - 4, 24, St[3]); } return done(img);
}
// an iron lantern set down on the flags, a web from its ring
function floorLantern() {
  const img = new Img(18, 24), sh = new Shape(18, 24); sh.poly([[4, 7], [14, 7], [9, 2]], 1); sh.rect(4, 7, 10, 2, 1); sh.rect(4, 20, 10, 4, 1); sh.ring(9, 2, 1, 2.6, 1);
  sh.rect(5, 9, 8, 11, 2); for (const x of [4, 8, 12]) sh.rect(x, 9, 2, 11, 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: E.flame, b: 1, mode: 'flat' } }); for (let y = 12; y < 18; y++) { img.px(10, y, E.flame[2]); img.px(7, y, E.flame[2]); }
  cord(img, 10, 1, 17, 6, Sh, 0); cord(img, 12, 2, 17, 12, Sh, 0); return { img: done(img), flames: [[9, 17]] };
}
// a grave-bell on its post, the cord run down into the earth of a new grave, in case
function bellPost() {
  const img = new Img(26, 46), sh = new Shape(26, 46); sh.rect(4, 2, 3, 40, 1); sh.rect(4, 2, 16, 2, 1); sh.line(7, 10, 13, 4, 1, 1); sh.ell(13, 45, 13, 5, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Dt, b: 2, mode: 'ball' } }); bellG(img, 17, 4, E.bronze, 3); cord(img, 16, 13, 16, 41, Ea, 3);
  for (const [x, y] of [[5, 40], [10, 41], [21, 42]]) { img.px(x, y, Dt[3]); img.px(x + 1, y, Dt[4]); } return done(img);
}
// little oak bone-boxes, a painted skull and a name on each
function ossuaryBoxes() {
  const img = new Img(38, 30); const box = (x, y, w, h, b) => { const sh = new Shape(38, 30); sh.rect(x, y + 2, w, h - 2, 1); sh.poly([[x - 1, y + 2], [x + 1, y], [x + w - 1, y], [x + w + 1, y + 2]], 2);
    render(img, sh, { 1: { R: Wd, b, mode: 'box' }, 2: { R: Wd, b: b + 1, mode: 'box' } }); skull(img, x + 3, y + 5, B, 2, 0); for (let i = x + 12; i < x + w - 3; i++) if (i % 3) { img.px(i, y + 7, B[1]); img.px(i, y + 9, B[1]); } };
  box(2, 17, 22, 13, 2); box(4, 4, 20, 13, 3); box(25, 14, 12, 16, 1); return done(img);
}
// a mound of earth new-thrown, the sexton's spade stood in it and his pick laid by
function spadeMound() {
  const img = new Img(34, 32), sh = new Shape(34, 32); sh.ell(17, 31, 16, 9, 1); sh.rect(15, 2, 3, 22, 2); sh.rect(12, 1, 9, 2, 2); sh.poly([[13, 21], [20, 21], [19, 27], [14, 27]], 3);
  sh.line(2, 29, 14, 21, 2, 2); sh.poly([[9, 19], [19, 25], [18, 26], [11, 22]], 3);
  render(img, sh, { 1: { R: Dt, b: 2, mode: 'ball' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: I, b: 3, mode: 'box' } });
  for (const [x, y] of [[6, 27], [24, 25], [27, 29], [10, 30], [20, 29]]) { img.px(x, y, Dt[4]); img.px(x + 1, y, Dt[3]); } return done(img);
}
// a bier, someone laid on it under a shroud, waiting
function bier() {
  const img = new Img(54, 24), sh = new Shape(54, 24); sh.rect(0, 14, 54, 2, 1); sh.rect(6, 16, 3, 8, 1); sh.rect(44, 16, 3, 8, 1);
  sh.poly([[7, 14], [8, 10], [12, 9], [13, 6], [16, 6], [17, 9], [36, 9], [40, 7], [46, 7], [48, 10], [48, 14]], 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Sh, b: 2, mode: 'cylH', tone: (x) => (x % 6 === 0 && x > 17 && x < 38 ? -1 : 0) } });
  for (const x of [0, 53]) img.px(x, 14, Wd[4]); return done(img);
}
// a handcart heaped with bones from the clearing of the yard above
function charnelCart() {
  const img = new Img(44, 32), sh = new Shape(44, 32); sh.rect(8, 16, 30, 8, 1); sh.line(0, 15, 9, 19, 1, 2); sh.ring(28, 25, 3, 6.5, 2); sh.ell(28, 25, 1.5, 1.5, 3); sh.rect(10, 24, 2, 8, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: I, b: 3, mode: 'box' } }); for (let x = 9; x < 38; x++) img.px(x, 20, Wd[1]);
  for (const [x, y, l] of [[10, 14, 12], [21, 13, 15], [14, 11, 13], [26, 10, 9]]) boneH(img, x, y, l, 1 + (x % 2)); skull(img, 11, 7, B, 2, 0); skull(img, 22, 4, B, 2, 1); skull(img, 31, 8, B, 1, 0);
  return done(img);
}
// a skull become a candlestick, the wax of years run down over it
function skullCandles() {
  const img = new Img(18, 26), W = E.wax; skull(img, 4, 14, B, 2, 1); for (let x = 2; x < 16; x++) for (let y = 23; y < 26; y++) img.px(x, y, W[y === 23 ? 2 : 1]);
  for (const [x, y0, len] of [[5, 13, 4], [7, 13, 7], [11, 13, 3], [12, 13, 9], [13, 14, 5]]) for (let j = 0; j < len; j++) img.px(x, y0 + j, W[j === len - 1 ? 1 : 2]);
  const f = [candle(img, 6, 14, 6), candle(img, 11, 14, 4)]; return { img: done(img), flames: f };
}
// an altar of the charnel: a stone block faced with skulls and crossed bones, a cloth and two candles
function boneAltar() {
  const img = new Img(36, 32), sh = new Shape(36, 32); sh.rect(2, 12, 32, 20, 1); sh.rect(0, 9, 36, 3, 2);
  render(img, sh, { 1: { R: Dt, b: 2, mode: 'box' }, 2: { R: Dt, b: 3, mode: 'box' } }); for (let x = 1; x < 35; x++) { img.px(x, 8, Sh[x > 24 ? 3 : 2]); if (x > 3 && x < 10) img.px(x, 12 + (x % 2), Sh[1]); }
  for (const x of [5, 14, 23]) skull(img, x, 16, B, 2, 0); for (const [x0, x1] of [[4, 32], [32, 4]]) bone(img, x0, 25, x1, 29, B, 1);
  const f = [candle(img, 3, 8, 6), candle(img, 31, 8, 6)]; return { img: done(img), flames: f };
}
// old grave-markers brought down when the yard above was cleared, set in a heap of its earth
function headstones() {
  const img = new Img(38, 32), sh = new Shape(38, 32); sh.rect(5, 8, 14, 22, 1); sh.ell(12, 8, 7, 6, 1); sh.poly([[22, 14], [33, 10], [37, 28], [25, 31]], 2); sh.ell(19, 32, 19, 5, 3);
  render(img, sh, { 1: { R: St, b: 3, mode: 'box' }, 2: { R: St, b: 2, mode: 'box' }, 3: { R: Dt, b: 2, mode: 'ball' } });
  for (let y = 7; y < 20; y++) img.px(12, y, St[1]); for (let x = 9; x < 16; x++) img.px(x, 10, St[1]); for (const y of [16, 19]) for (let x = 25; x < 33; x++) img.px(x, y + Math.round((33 - x) * 0.35), St[0]);
  for (const [x, w] of [[6, 3], [13, 2], [28, 3]]) for (let i = 0; i < w; i++) img.px(x + i, x < 20 ? 3 + (x > 10 ? 0 : 1) : 12, Gr[2]); return done(img);
}
// a withy basket full of skulls, carried down to be shelved
function skullBasket() {
  const img = new Img(26, 22), sh = new Shape(26, 22); sh.poly([[1, 10], [25, 10], [22, 22], [4, 22]], 1); sh.ring(13, 10, 9, 10.5, 2, -Math.PI, 0);
  skull(img, 3, 4, B, 2, 1); skull(img, 11, 2, B, 2, 1); skull(img, 18, 5, B, 1, 0);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cylH', tone: (x, y) => (y % 3 === 0 ? -1 : 0) }, 2: { R: Wd, b: 3, mode: 'box' } }); for (const x of [6, 12, 18]) for (let y = 11; y < 22; y++) img.px(x, y, Wd[1]);
  return done(img);
}

// a loculus: a long niche in the wall, someone in their shroud on the shelf of it, the name cut under
function loculus() {
  const img = new Img(46, 24), sh = new Shape(46, 24); sh.rect(0, 0, 46, 18, 1); sh.rect(3, 3, 40, 12, 2); sh.rect(6, 19, 34, 5, 3);
  render(img, sh, { 1: { R: Dt, b: 3, mode: 'box' }, 2: { R: D, b: 0, mode: 'flat' }, 3: { R: St, b: 3, mode: 'box' } });
  const b = new Shape(46, 24); b.poly([[5, 15], [6, 11], [10, 10], [11, 8], [15, 8], [16, 10], [37, 10], [40, 12], [41, 15]], 1); render(img, b, { 1: { R: Sh, b: 1, mode: 'cylH' } });
  for (let x = 9; x < 38; x++) if (x % 4 !== 0) img.px(x, 21, St[1]); return done(img);
}
// a rosette of bones about a skull, as the charnel-masons set them
function boneRosette() {
  const img = new Img(32, 32); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); bone(img, 16 + c * 7, 16 + s * 7, 16 + c * 14, 16 + s * 14, B, 1 + (c > 0 ? 1 : 0)); }
  for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * Math.PI * 2, x = Math.round(16 + Math.cos(a) * 11), y = Math.round(16 + Math.sin(a) * 11); img.px(x, y, B[2]); img.px(x + 1, y, B[3]); img.px(x, y + 1, B[1]); img.px(x + 1, y + 1, B[2]); }
  skull(img, 12, 12, B, 2, 1); return done(img);
}
// a slate tablet: a skull and bones cut at its head, the lines under it worn
function epitaph() {
  const img = new Img(24, 28), sh = new Shape(24, 28); sh.rect(0, 4, 24, 24, 1); sh.ell(12, 5, 12, 5, 1); render(img, sh, { 1: { R: St, b: 2, mode: 'box' } });
  stamp(img, ['..aaa..', '.akakA.', '.aaaaA.', '..aaA..', 'a.....a', '.a...a.', '..aaa..', '.a...a.', 'a.....a'], { a: St[4], A: St[5], k: St[0] }, 8, 3);
  for (const [y, w] of [[15, 16], [18, 12], [21, 14], [24, 8]]) for (let i = 0; i < w; i++) if (i % 4 !== 3) img.px(12 - (w >> 1) + i, y, St[0]); return done(img);
}
// an old web spun across the stone between two bosses
function cobweb() {
  const img = new Img(30, 24), c = Sh[1], k = Sh[0];
  for (const [x, y] of [[29, 0], [29, 23], [0, 0], [14, 0], [29, 11]]) cord(img, 22, 7, x, y, [c, c, c], 0);
  for (const r of [3, 6, 10]) for (let a = 0; a < Math.PI * 2; a += 0.05) { const x = Math.round(22 + Math.cos(a) * r * 1.2), y = Math.round(7 + Math.sin(a) * r); if (x >= 0 && x < 30 && y >= 0 && y < 24 && (Math.round(a * 20) % 3)) img.px(x, y, k); }
  return img;
}
// a torch held out from the wall by a fist of bones
function boneTorch() {
  const img = new Img(18, 32), sh = new Shape(18, 32); sh.rect(0, 16, 4, 10, 1); sh.rect(10, 6, 3, 20, 2); sh.poly([[9, 1], [14, 1], [13, 7], [10, 7]], 3);
  render(img, sh, { 1: { R: Dt, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: Ea, b: 1, mode: 'box' } });
  boneH(img, 4, 19, 6, 1); boneH(img, 4, 23, 6, 2); stamp(img, ['bbbb', 'bBBb', 'bbbb'], { b: B[1], B: B[2] }, 9, 18); return { img: done(img), flames: [[11, 1]] };
}
// a shelf of the named dead: skulls painted with wreaths and their names, on bone brackets
function skullShelf() {
  const img = new Img(42, 20), sh = new Shape(42, 20); sh.rect(0, 10, 42, 3, 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' } });
  for (const x of [4, 34]) bone(img, x, 13, x + 4, 18, B, 1); for (const [x, s] of [[1, 1], [11, 0], [19, 1], [30, 0]]) { const y = 10 - (s ? 9 : 7); skull(img, x, y, B, 2, s); for (let i = 1; i < (s ? 8 : 6); i++) if (i % 2) img.px(x + i, y + 1, Gr[i > 4 ? 4 : 3]); else img.px(x + i, y + 1, Gr[2]); }
  for (const x of [3, 13, 21, 32]) for (let i = 0; i < 4; i++) img.px(x + i, 11, E.carpet[2]); return done(img);
}

// a gibbet cage on its chain, what is left of someone in it
function gibbet() {
  const img = new Img(20, 42); chainV(img, 10, 0, 12); const sh = new Shape(20, 42); sh.ell(10, 15, 7, 3, 1); sh.ell(10, 15, 5, 1.5, 0); for (const x of [3, 7, 13, 16]) sh.rect(x, 15, 1, 22, 1); sh.rect(3, 26, 14, 1, 1); sh.rect(3, 37, 14, 2, 1); sh.ell(10, 39, 4, 2, 1);
  skull(img, 6, 17, B, 1, 1); for (let y = 26; y < 37; y += 3) boneH(img, 6, y, 7, 1); render(img, sh, { 1: { R: I, b: 2, mode: 'box' } }); return done(img);
}
// a garland of bones and skulls slung between two hooks in the vault
function boneGarland() {
  const img = new Img(52, 22); chainV(img, 2, 0, 6); chainV(img, 49, 0, 6); const sag = (x) => Math.round(6 + Math.sin((x - 2) / 47 * Math.PI) * 10);
  for (let x = 2; x < 50; x++) img.px(x, sag(x), Ea[2]); for (let k = 0; k < 6; k++) { const x = 5 + k * 8; if (k % 2) skull(img, x - 1, sag(x) + 1, B, 2, 0); else bone(img, x - 2, sag(x - 2) + 2, x + 5, sag(x + 5) + 2, B, 1); }
  return done(img);
}
// an old web slung in the vault, its spider let down on a thread
function vaultWeb() {
  const img = new Img(36, 30), c = Sh[1], k = Sh[0];
  for (const [x, y] of [[0, 0], [10, 0], [26, 0], [35, 0], [2, 14], [33, 12]]) cord(img, 18, 9, x, y, [c, c, c], 0);
  for (const r of [3, 6, 9]) for (let a = 0; a < Math.PI * 2; a += 0.04) { const x = Math.round(18 + Math.cos(a) * r * 1.6), y = Math.round(9 + Math.sin(a) * r); if (x >= 0 && x < 36 && y >= 0 && y < 30 && Math.round(a * 25) % 3) img.px(x, y, k); }
  for (let y = 10; y < 25; y++) img.px(20, y, k); stamp(img, ['k.k.k', '.kKk.', 'kkKkk', '.kkk.', 'k.k.k'], { k: D[1], K: D[3] }, 18, 25); return img;
}

// a few bones let fall along the front of the walk
function bones() {
  const img = new Img(28, 6); boneH(img, 2, 3, 9, 1); boneH(img, 15, 2, 11, 2); stamp(img, ['bB', 'bb'], { b: B[1], B: B[2] }, 12, 4); return done(img);
}
// a skull sunk in the grave-dust to its jaw
function skullDust() {
  const img = new Img(16, 10); skull(img, 4, 1, B, 2, 1); for (let x = 0; x < 16; x++) for (let y = 7; y < 10; y++) if (Math.abs(x - 8) < 8 - (y - 7) * 0 && (y > 7 || Math.abs(x - 8) < 6)) img.px(x, y, Dt[y === 7 ? 3 : 2]);
  return done(img);
}

export const bake = () => decoPack([
  { k: 'coffinTrestles', at: 'floor', paint: coffinTrestles, weight: 0.7 },
  { k: 'coffinStack', at: 'floor', paint: coffinStack, weight: 0.6 },
  { k: 'femurBundle', at: 'floor', paint: femurBundle, weight: 1.3 },
  { k: 'urns', at: 'floor', paint: urns, weight: 1.3 },
  { k: 'floorLantern', at: 'floor', paint: floorLantern, weight: 1.1 },
  { k: 'bellPost', at: 'floor', paint: bellPost, weight: 0.6 },
  { k: 'ossuaryBoxes', at: 'floor', paint: ossuaryBoxes },
  { k: 'spadeMound', at: 'floor', paint: spadeMound, weight: 0.8 },
  { k: 'bier', at: 'floor', paint: bier, weight: 0.5 },
  { k: 'charnelCart', at: 'floor', paint: charnelCart, weight: 0.6 },
  { k: 'skullCandles', at: 'floor', paint: skullCandles, weight: 1.2 },
  { k: 'boneAltar', at: 'floor', paint: boneAltar, weight: 0.5 },
  { k: 'headstones', at: 'floor', paint: headstones, weight: 0.8 },
  { k: 'skullBasket', at: 'floor', paint: skullBasket },
  { k: 'loculus', at: 'wall', paint: loculus, lift: [2, 5], weight: 1.2 },
  { k: 'boneRosette', at: 'wall', paint: boneRosette, lift: [3, 5], weight: 0.8 },
  { k: 'epitaph', at: 'wall', paint: epitaph, lift: [2, 4] },
  { k: 'cobweb', at: 'wall', paint: cobweb, lift: [3, 6], weight: 1.2 },
  { k: 'boneTorch', at: 'wall', paint: boneTorch, lift: [3, 4], weight: 0.9 },
  { k: 'skullShelf', at: 'wall', paint: skullShelf, lift: [3, 5], weight: 0.8 },
  { k: 'gibbet', at: 'ceil', paint: gibbet, weight: 0.6 },
  { k: 'boneGarland', at: 'ceil', paint: boneGarland },
  { k: 'vaultWeb', at: 'ceil', paint: vaultWeb, weight: 1.2 },
  { k: 'bones', at: 'floor', layer: 'front', paint: bones, weight: 1.4 },
  { k: 'skullDust', at: 'floor', layer: 'front', paint: skullDust, weight: 0.7 },
  ...MORE,
], { density: { floor: 13, wall: 6, ceil: 3, front: 5 } });
