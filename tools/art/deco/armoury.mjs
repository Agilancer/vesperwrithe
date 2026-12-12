// The Armoury's props: the gear of a garrison and the work of keeping it. Mail on its stand, crossbows racked and
// bolts in crates, a ballista, the armourer's anvil, bench and quench-tub, shields stacked, stone shot, an arms chest
// spilling mail, a quintain and an archery butt, a war saddle on its horse, helms on their posts; swords and axes
// crossed, the company's banner, bows and torches on the walls; a hoist, bunting and a hung spear-rack in the
// vault. Oak (E.wood), iron and steel, the company's red and gold. One light, upper right, as the tileset.
import { decoPack } from './_kit.mjs';
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, planks, bellG, idx, E, Z, HP } from './_brush.mjs';

const Wd = E.wood, I = E.iron, St = E.stone, S = HP.steel, CP = E.carpet, G = E.gold, Lt = HP.leather, Hm = Z.helm, Rg = Z.ragB, Ea = E.earth, W = E.wax, FL = E.flame, OL = St[0];
const done = (img) => outline(img, OL);
// mail: rows of little rings, every third row in shadow
const mail = (x, y) => (y % 3 === 0 && (x + Math.floor(y / 3)) % 3 !== 0 ? -1 : 0);
// an arrow or bolt lying along x from x0 to x1 at row y, its head at x1, fletched at x0
const arrow = (img, x0, x1, y, fl = CP) => { for (let x = x0; x <= x1; x++) img.px(x, y, Wd[x > x1 - 3 ? 3 : 4]); img.px(x1 + 1, y, S[3]); img.px(x1 + 2, y, S[4]); img.px(x1 + 1, y - 1, S[2]); img.px(x1 + 1, y + 1, S[1]);
  for (let i = 0; i < 3; i++) { img.px(x0 + i, y - 1, fl[2]); img.px(x0 + i, y + 1, fl[1]); } };
// a sword on the diagonal: pommel, grip and guard at (x0, y0), point at (x1, y1)
const sword = (sh, x0, y0, x1, y1, pb, pg, pgd) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
  sh.line(x0 + ux * 6, y0 + uy * 6, x1, y1, pb, 2); sh.line(x0, y0, x0 + ux * 5, y0 + uy * 5, pg, 2); sh.line(x0 + ux * 6 - uy * 5, y0 + uy * 6 + ux * 5, x0 + ux * 6 + uy * 5, y0 + uy * 6 - ux * 5, pgd, 2); sh.ell(x0 - ux, y0 - uy, 1.6, 1.6, pgd); };

// a mail hauberk on its T-stand, belted
function mailStand() {
  const img = new Img(28, 52), sh = new Shape(28, 52); sh.rect(13, 0, 3, 48, 1); sh.rect(7, 48, 14, 4, 1); sh.rect(3, 4, 22, 2, 1);
  sh.poly([[4, 6], [24, 6], [27, 20], [22, 20], [22, 40], [6, 40], [6, 20], [1, 20]], 2); sh.ell(14, 6, 4, 2.5, 3);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: S, b: 1, mode: 'cyl', tone: mail }, 3: { R: E.deep, b: 1, mode: 'flat' } });
  for (let x = 6; x < 22; x++) { img.px(x, 25, Lt[x > 15 ? 3 : 2]); img.px(x, 26, Lt[1]); } stamp(img, ['GG', 'Gg'], { G: G[4], g: G[2] }, 13, 25); return done(img);
}
// crossbows stood on their stirrups in a low rack
function crossbowRack() {
  const img = new Img(42, 32), sh = new Shape(42, 32); sh.rect(1, 18, 40, 2, 1); sh.rect(1, 28, 40, 2, 1); sh.rect(2, 16, 2, 16, 1); sh.rect(38, 16, 2, 16, 1); render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' } });
  for (const [cx, top] of [[10, 4], [21, 2], [32, 5]]) { const c = new Shape(42, 32); c.rect(cx - 1, top + 3, 3, 28 - top - 3, 1); c.curve([[cx - 8, top + 11], [cx, top + 6], [cx + 8, top + 11]], 2, 2); c.ring(cx, top + 1, 1.5, 2.8, 2);
    render(img, c, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: I, b: 3, mode: 'box' } }); cord(img, cx - 8, top + 12, cx, top + 15, W, 1); cord(img, cx + 8, top + 12, cx, top + 15, W, 1); }
  return done(img);
}
// a crate of crossbow bolts, their fletchings up
function boltCrate() {
  const img = new Img(28, 24); for (let k = 0; k < 9; k++) { const x = 4 + k * 2 + (k % 2), top = 1 + (k * 7) % 5; for (let y = top; y < 12; y++) img.px(x, y, Wd[4]); img.px(x - 1, top, W[2]); img.px(x + 1, top, W[1]); img.px(x - 1, top + 1, CP[2]); img.px(x + 1, top + 1, CP[1]); }
  planks(img, 1, 10, 26, 14, Wd, 2, { bh: 5, seed: 7 }); for (const x of [1, 25]) for (let y = 10; y < 24; y++) img.px(x + 1, y, Wd[1]); for (let x = 2; x < 26; x += 6) { img.px(x, 12, I[3]); img.px(x, 21, I[3]); } return done(img);
}
// a ballista on its trestle, cocked, its bolt laid in the groove
function ballista() {
  const img = new Img(58, 36), sh = new Shape(58, 36); sh.rect(4, 14, 40, 4, 1); sh.rect(22, 18, 4, 12, 2); sh.line(12, 35, 22, 28, 2, 2); sh.line(36, 35, 26, 28, 2, 2); sh.rect(8, 33, 34, 3, 2);
  sh.curve([[44, 1], [48, 8], [46, 16], [48, 24], [44, 31]], 3, 2); sh.rect(42, 12, 5, 8, 4); sh.ell(8, 16, 3, 3, 4);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: Wd, b: 2, mode: 'cyl' }, 4: { R: I, b: 3, mode: 'box' } });
  cord(img, 44, 1, 18, 13, W, 1); cord(img, 44, 31, 18, 15, W, 1); arrow(img, 16, 50, 13, Wd); for (let x = 6; x < 11; x++) img.px(x, 16, I[1]); return done(img);
}
// the armourer's anvil on its stump, the hammer leant against it
function anvil() {
  const img = new Img(32, 28), sh = new Shape(32, 28); sh.turn(15, [[14, 8], [26, 9], [28, 10]], 1);
  sh.poly([[1, 6], [8, 4], [25, 4], [29, 5], [27, 9], [20, 9], [19, 14], [11, 14], [10, 9], [6, 9]], 2); sh.line(27, 27, 31, 16, 3, 1); sh.rect(29, 14, 3, 4, 4);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl', tone: (x, y) => (y === 18 || y === 23 ? -1 : 0) }, 2: { R: I, b: 2, mode: 'box' }, 3: { R: Wd, b: 3, mode: 'box' }, 4: { R: I, b: 3, mode: 'box' } });
  for (let x = 9; x < 24; x++) img.px(x, 4, S[x > 18 ? 4 : 3]); return done(img);
}
// a quench-tub, the tongs left in it
function quenchTub() {
  const img = new Img(28, 24), sh = new Shape(28, 24); sh.turn(13, [[8, 12], [24, 10]], 1); sh.line(18, 9, 25, 0, 2, 1); sh.line(20, 9, 27, 1, 2, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl', tone: (x) => (x % 4 === 3 ? -1 : 0) }, 2: { R: I, b: 3, mode: 'box' } });
  for (const y of [11, 20]) for (let x = 0; x < 28; x++) if (sh.get(x, y) === 1) img.px(x, y, I[x > 16 ? 3 : 2]); for (let x = 2; x < 25; x++) img.px(x, 8, x > 16 ? E.glass[2] : E.water[1]); return done(img);
}
// the armourer's bench: a helm under the hammer, shears, a vambrace, a vice at the end
function armourerBench() {
  const img = new Img(50, 32), sh = new Shape(50, 32); sh.rect(0, 16, 50, 3, 1); sh.rect(3, 19, 3, 13, 1); sh.rect(43, 19, 3, 13, 1); sh.rect(3, 27, 43, 2, 1); sh.rect(44, 9, 6, 7, 2); sh.rect(43, 8, 3, 2, 2);
  sh.ell(29, 12, 6, 5, 3); sh.rect(23, 12, 13, 4, 3); sh.line(8, 15, 16, 9, 4, 1); sh.rect(14, 7, 5, 3, 2); sh.ell(39, 14, 3, 2, 3);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: Hm, b: 2, mode: 'ball' }, 4: { R: Wd, b: 3, mode: 'box' } });
  for (let x = 25; x < 34; x++) img.px(x, 13, E.deep[0]); for (const [x0, x1] of [[2, 6], [3, 7]]) cord(img, x0, 15, x1 + 4, 13 - x0, I, 3); return done(img);
}
// shields stacked against each other, the company's paint on them
function shieldStack() {
  const img = new Img(38, 30), sh = new Shape(38, 30); sh.ell(28, 18, 9, 11, 1); sh.poly([[8, 4], [24, 4], [24, 14], [16, 29], [8, 14]], 2); sh.ell(9, 20, 8, 9, 3);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'ball' }, 2: { R: CP, b: 2, mode: 'box' }, 3: { R: E.sky, b: 3, mode: 'ball' } });
  for (let y = 4; y < 29; y++) for (let x = 8; x < 25; x++) if (sh.get(x, y) === 2 && Math.abs(x - 16) < 2 && y > 5) img.px(x, y, G[x > 16 ? 4 : 3]); for (let x = 9; x < 24; x++) if (sh.get(x, 9) === 2) img.px(x, 9, G[3]);
  for (const [cx, cy] of [[28, 18], [9, 20]]) sphere(img, cx, cy, 2.2, I, 3); for (let a = 0; a < 6.3; a += 0.05) { const x = Math.round(9 + Math.cos(a) * 7.5), y = Math.round(20 + Math.sin(a) * 8.5); if (sh.get(x, y) === 3) img.px(x, y, I[a > 4 || a < 1 ? 3 : 2]); }
  return done(img);
}
// stone shot heaped for the engines on the walls
function shotPile() {
  const img = new Img(32, 22); for (let r = 0; r < 4; r++) for (let k = 0; k < 4 - r; k++) sphere(img, 5 + k * 7.4 + r * 3.7, 18 - r * 6, 3.6, St, 3);
  return done(img);
}
// an arms chest, its lid thrown back, mail spilling over its lip and a helm on top
function armsChest() {
  const img = new Img(42, 34), sh = new Shape(42, 34); sh.rect(4, 2, 34, 12, 1); sh.rect(3, 14, 36, 20, 2); sh.poly([[3, 15], [16, 15], [14, 24], [10, 27], [5, 22]], 3); sh.ell(29, 12, 6, 5, 4); sh.rect(23, 12, 12, 3, 4);
  render(img, sh, { 1: { R: Wd, b: 1, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: S, b: 1, mode: 'cylH', tone: mail }, 4: { R: Hm, b: 2, mode: 'ball' } });
  for (const x of [8, 33]) for (let y = 2; y < 34; y++) if (sh.get(x, y) === 1 || (sh.get(x, y) === 2 && y > 26) || (sh.get(x, y) === 2 && x === 33)) img.px(x, y, I[y < 14 ? 2 : 3]);
  for (let x = 3; x < 39; x++) if (sh.get(x, 30) === 2) img.px(x, 30, I[2]); stamp(img, ['ii', 'iI', 'ii'], { i: I[2], I: I[4] }, 20, 17); for (let x = 25; x < 33; x++) img.px(x, 13, E.deep[0]);
  return done(img);
}
// a quintain: a shield on one arm to strike, a sandbag on the other to clout the slow
function quintain() {
  const img = new Img(46, 54), sh = new Shape(46, 54); sh.rect(21, 6, 4, 44, 1); sh.rect(15, 50, 16, 4, 1); sh.rect(2, 7, 42, 3, 2); sh.rect(20, 4, 6, 4, 3);
  sh.poly([[1, 12], [13, 12], [13, 22], [7, 30], [1, 22]], 4); sh.ell(40, 25, 4, 6, 5);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: I, b: 3, mode: 'box' }, 4: { R: CP, b: 2, mode: 'box' }, 5: { R: Rg, b: 2, mode: 'ball' } });
  for (let y = 13; y < 29; y++) for (let x = 2; x < 13; x++) if (sh.get(x, y) === 4 && Math.abs(y - 15 - Math.abs(x - 7)) < 1.5) img.px(x, y, G[x > 7 ? 4 : 3]);
  chainV(img, 40, 10, 18); cord(img, 7, 10, 7, 12, I, 2); return done(img);
}
// an archery butt of straw on its stand, the painted face, arrows in it
function archeryButt() {
  const img = new Img(34, 42), sh = new Shape(34, 42); sh.line(9, 41, 14, 20, 1, 2); sh.line(26, 41, 21, 20, 1, 2); sh.ell(17, 16, 13, 13, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: G, b: 1, mode: 'ball', tone: (x, y) => (y % 3 === 0 ? -1 : 0) } });
  for (let y = 5; y < 28; y++) for (let x = 6; x < 29; x++) { const d = Math.hypot(x + 0.5 - 17, y + 0.5 - 16); if (d < 9.5) img.px(x, y, d < 2.5 ? CP[3] : d < 5 ? W[2] : d < 7.5 ? CP[2] : W[1]); }
  for (const [x, y] of [[13, 12], [20, 18], [16, 21]]) { for (let i = 0; i < 7; i++) img.px(x - 7 + i, y - Math.floor(i / 3), Wd[4]); img.px(x - 8, y - 3, W[2]); img.px(x - 7, y - 3, CP[2]); img.px(x - 8, y - 2, CP[1]); }
  return done(img);
}
// a cresset brazier where the armourer heats his rivets
function brazier() {
  const img = new Img(22, 26), sh = new Shape(22, 26); sh.poly([[1, 8], [21, 8], [17, 15], [5, 15]], 1); for (const x of [4, 17]) sh.line(x + (x < 10 ? 2 : -2), 15, x, 25, 2, 2); sh.line(11, 15, 11, 25, 2, 2);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cylH' }, 2: { R: I, b: 2, mode: 'box' } }); for (let x = 3; x < 19; x++) img.px(x, 8, FL[x % 4 === 1 ? 4 : x % 3 ? 2 : 3]); for (let x = 4; x < 18; x += 3) img.px(x, 7, FL[1]);
  return { img: done(img), flames: [[7, 8], [14, 8]] };
}
// a war saddle set on its wooden horse, the red cloth under it
function saddle() {
  const img = new Img(42, 32), sh = new Shape(42, 32); sh.rect(2, 16, 38, 4, 1); for (const x of [6, 34]) { sh.line(x - 3, 31, x, 20, 1, 2); sh.line(x + 3, 31, x, 20, 1, 2); }
  sh.poly([[11, 14], [31, 14], [32, 24], [27, 26], [21, 24], [15, 26], [10, 24]], 2); sh.poly([[11, 14], [12, 6], [15, 5], [17, 11], [25, 11], [27, 4], [30, 3], [32, 6], [31, 14]], 3); sh.rect(20, 14, 2, 9, 4); sh.poly([[18, 23], [24, 23], [23, 27], [19, 27]], 5); sh.rect(20, 24, 2, 2, 0);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: CP, b: 2, mode: 'box', tone: (x) => (x === 21 ? -1 : 0) }, 3: { R: Lt, b: 3, mode: 'box' }, 4: { R: Lt, b: 1, mode: 'box' }, 5: { R: I, b: 3, mode: 'box' } });
  for (let x = 10; x < 33; x++) for (let y = 21; y < 27; y++) if (sh.get(x, y) === 2 && sh.get(x, y + 1) !== 2) img.px(x, y, G[x > 22 ? 4 : 3]); return done(img);
}
// helms on their posts along a low bench: a great helm, a kettle hat, a bascinet
function helmRack() {
  const img = new Img(42, 34), sh = new Shape(42, 34); sh.rect(0, 26, 42, 3, 1); sh.rect(2, 29, 3, 5, 1); sh.rect(37, 29, 3, 5, 1); for (const x of [8, 21, 34]) sh.rect(x - 1, 16, 2, 10, 1);
  sh.rect(3, 4, 11, 13, 2); sh.ell(8.5, 4, 5.5, 2, 2); sh.ell(21, 11, 5, 4, 3); sh.rect(14, 13, 15, 2, 3); sh.poly([[34, 2], [40, 13], [39, 18], [29, 18], [28, 13]], 4);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Hm, b: 2, mode: 'cyl' }, 3: { R: Hm, b: 2, mode: 'ball' }, 4: { R: Hm, b: 3, mode: 'cyl' } });
  for (let x = 4; x < 13; x++) if (x !== 8) img.px(x, 9, E.deep[0]); for (let y = 10; y < 16; y += 2) img.px(10, y, E.deep[1]); for (let x = 31; x < 38; x++) img.px(x, 13, E.deep[0]);
  return done(img);
}

// two swords crossed behind a shield of the company
function crossedSwords() {
  const img = new Img(38, 38), sh = new Shape(38, 38); sword(sh, 4, 33, 34, 3, 1, 2, 3); sword(sh, 33, 33, 3, 3, 1, 2, 3); sh.poly([[10, 9], [28, 9], [28, 21], [19, 32], [10, 21]], 4);
  render(img, sh, { 1: { R: S, b: 2, mode: 'box' }, 2: { R: Lt, b: 2, mode: 'box' }, 3: { R: G, b: 3, mode: 'box' }, 4: { R: CP, b: 2, mode: 'box' } });
  bellG(img, 19, 13, G, 2); for (let y = 9; y < 32; y++) for (let x = 10; x < 29; x++) if (sh.get(x, y) === 4 && !sh.get(x + 1, y)) img.px(x, y, G[4]); return done(img);
}
// two bearded axes crossed behind a buckler
function crossedAxes() {
  const img = new Img(34, 34), sh = new Shape(34, 34); sh.line(4, 32, 28, 4, 1, 2); sh.line(30, 32, 6, 4, 1, 2);
  sh.poly([[24, 2], [32, 1], [33, 11], [29, 8], [27, 7]], 2); sh.poly([[10, 2], [2, 1], [1, 11], [5, 8], [7, 7]], 2); sh.ell(17, 18, 7, 7, 3);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: S, b: 2, mode: 'box' }, 3: { R: Wd, b: 2, mode: 'ball' } }); sphere(img, 17, 18, 2.5, I, 3);
  for (let a = 0; a < 6.3; a += 0.05) { const x = Math.round(17 + Math.cos(a) * 6.5), y = Math.round(18 + Math.sin(a) * 6.5); img.px(x, y, I[a > 4 || a < 0.8 ? 3 : 2]); } return done(img);
}
// the company's banner: the bell in gold on red, swallow-tailed, on its pole
function banner() {
  const img = new Img(28, 48), sh = new Shape(28, 48); sh.rect(0, 1, 28, 2, 1); sh.poly([[3, 3], [25, 3], [25, 46], [14, 38], [3, 46]], 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: CP, b: 2, mode: 'cylH', tone: (x) => (x % 7 === 0 ? -1 : 0) } });
  bellG(img, 14, 13, G, 2); for (let x = 3; x < 26; x++) img.px(x, 6, G[3]); for (const x of [0, 27]) { img.px(x, 0, G[4]); img.px(x, 3, G[2]); } cord(img, 2, 3, 1, 14, G, 2); cord(img, 26, 3, 27, 12, G, 2);
  return done(img);
}
// longbows hung unstrung on their pegs, a quiver beside
function bows() {
  const img = new Img(34, 46), sh = new Shape(34, 46); sh.curve([[4, 1], [7, 22], [4, 44]], 1, 2); sh.curve([[12, 2], [15, 22], [12, 43]], 1, 2); for (const x of [5, 13]) sh.rect(x, 18, 3, 6, 2);
  sh.poly([[22, 14], [30, 12], [32, 36], [24, 38]], 3); sh.rect(1, 9, 30, 2, 4);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: Lt, b: 2, mode: 'box' }, 3: { R: Lt, b: 2, mode: 'cyl' }, 4: { R: Wd, b: 2, mode: 'box' } });
  for (const [x, t] of [[24, 4], [26, 2], [28, 5]]) { for (let y = t; y < 14; y++) img.px(x, y, Wd[4]); img.px(x - 1, t, W[2]); img.px(x + 1, t, CP[2]); img.px(x - 1, t + 1, CP[1]); img.px(x + 1, t + 1, W[1]); }
  for (let y = 17; y < 36; y += 6) for (let x = 23; x < 32; x++) if (sh.get(x, y) === 3) img.px(x, y, G[2]); return done(img);
}
// a torch in an iron bracket
function wallTorch() {
  const img = new Img(14, 28), sh = new Shape(14, 28); sh.rect(1, 14, 4, 10, 1); sh.rect(4, 18, 6, 2, 1); sh.rect(7, 6, 3, 20, 2); sh.poly([[6, 1], [11, 1], [10, 7], [7, 7]], 3); sh.ring(8.5, 18, 2, 3, 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: Ea, b: 1, mode: 'box' } }); return { img: done(img), flames: [[8, 1]] };
}

// a hoist: a double block on the vault, its chain down to the hook
function hoist() {
  const img = new Img(22, 52), sh = new Shape(22, 52); sh.rect(9, 0, 4, 3, 1); sh.ell(11, 8, 6, 6, 2); sh.ell(11, 8, 2, 2, 1); sh.rect(5, 37, 12, 4, 2); sh.ring(11, 45, 2, 4.5, 1, -0.4, Math.PI);
  render(img, sh, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'ball' } }); chainV(img, 6, 13, 37); chainV(img, 16, 13, 37); return done(img);
}
// the company's bunting slung across the vault
function bunting() {
  const img = new Img(58, 18), sag = (x) => Math.round(1 + Math.sin(x / 57 * Math.PI) * 6); for (let x = 0; x < 58; x++) img.px(x, sag(x), Ea[3]);
  for (let k = 0; k < 7; k++) { const x0 = 3 + k * 8, y0 = sag(x0 + 3) + 1, R = [CP, G, E.sky][k % 3], b = R === E.sky ? 4 : 2; for (let j = 0; j < 8; j++) for (let i = Math.floor(j / 2); i < 7 - Math.floor(j / 2); i++) img.px(x0 + i, y0 + j, idx(R, b + (i > 3 ? 1 : 0))); }
  return done(img);
}
// spears laid across a rack slung on chains from the vault, out of the way
function spearRack() {
  const img = new Img(62, 26); chainS(img, 8, 0, 8, 16, I); chainS(img, 52, 0, 52, 16, I); const sh = new Shape(62, 26); sh.rect(3, 18, 56, 3, 1); sh.rect(5, 21, 3, 4, 1); sh.rect(52, 21, 3, 4, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' } }); for (const [y, x0, x1] of [[17, 1, 54], [15, 4, 57], [13, 2, 55]]) { for (let x = x0; x < x1; x++) img.px(x, y, Wd[y === 15 ? 4 : 3]); stamp(img, ['SS..', 'sSSS', 'SS..'], { S: S[3], s: S[4] }, x1, y - 1); }
  return done(img);
}

// a helm let fall on its side
function droppedHelm() {
  const img = new Img(16, 10), sh = new Shape(16, 10); sh.ell(8, 6, 7, 4, 1); sh.rect(1, 6, 14, 4, 1); render(img, sh, { 1: { R: Hm, b: 2, mode: 'ball' } });
  for (let x = 3; x < 13; x++) if (x !== 8) img.px(x, 7, E.deep[0]); return done(img);
}
// arrows spilled from a broken quiver
function spilledArrows() {
  const img = new Img(30, 7); arrow(img, 2, 18, 5); arrow(img, 8, 24, 3, G); arrow(img, 4, 14, 1 + 0, CP); return done(img);
}

export const bake = () => decoPack([
  { k: 'mailStand', at: 'floor', paint: mailStand, weight: 0.9 },
  { k: 'crossbowRack', at: 'floor', paint: crossbowRack, weight: 0.8 },
  { k: 'boltCrate', at: 'floor', paint: boltCrate, weight: 1.4 },
  { k: 'ballista', at: 'floor', paint: ballista, weight: 0.4 },
  { k: 'anvil', at: 'floor', paint: anvil, weight: 0.8 },
  { k: 'quenchTub', at: 'floor', paint: quenchTub, weight: 0.8 },
  { k: 'armourerBench', at: 'floor', paint: armourerBench, weight: 0.6 },
  { k: 'shieldStack', at: 'floor', paint: shieldStack, weight: 1.2 },
  { k: 'shotPile', at: 'floor', paint: shotPile, weight: 1.2 },
  { k: 'armsChest', at: 'floor', paint: armsChest, weight: 0.8 },
  { k: 'quintain', at: 'floor', paint: quintain, weight: 0.4 },
  { k: 'archeryButt', at: 'floor', paint: archeryButt, weight: 0.6 },
  { k: 'brazier', at: 'floor', paint: brazier, weight: 1.1 },
  { k: 'saddle', at: 'floor', paint: saddle, weight: 0.5 },
  { k: 'helmRack', at: 'floor', paint: helmRack, weight: 0.8 },
  { k: 'crossedSwords', at: 'wall', paint: crossedSwords, lift: [3, 5], weight: 1.2 },
  { k: 'crossedAxes', at: 'wall', paint: crossedAxes, lift: [3, 5] },
  { k: 'banner', at: 'wall', paint: banner, lift: [3, 6], weight: 0.9 },
  { k: 'bows', at: 'wall', paint: bows, lift: [2, 4], weight: 0.8 },
  { k: 'wallTorch', at: 'wall', paint: wallTorch, lift: [3, 4], weight: 1.2 },
  { k: 'hoist', at: 'ceil', paint: hoist, weight: 0.6 },
  { k: 'bunting', at: 'ceil', paint: bunting, weight: 1.2 },
  { k: 'spearRack', at: 'ceil', paint: spearRack, weight: 0.8 },
  { k: 'droppedHelm', at: 'floor', layer: 'front', paint: droppedHelm, weight: 0.7 },
  { k: 'spilledArrows', at: 'floor', layer: 'front', paint: spilledArrows },
], { density: { floor: 12, wall: 5, ceil: 3, front: 2 } });
