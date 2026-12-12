// The Thorn Conservatory's props: the gardener's glasshouse, gone strange. Terracotta and its plants (agave, cactus,
// an orange tree, a tree fern, a mandrake), cloches and a bell jar, the flytrap and the sundew, a lily tub, a potting
// bench, a barrow and a can, the stove that keeps the frost off; thorns and roses up the glazing, tools on their
// pegs; orchids and pitchers hung from the roof. Terracotta (Z.rust), moss and leaf (E.grass), loam, iron, glass.
// One light, upper right, as the tileset.
import { decoPack } from './_kit.mjs';
import { Img, Shape, render, outline, stamp, sphere, chainS, cord, planks, leaf, glassVessel, idx, E, Z, HP } from './_brush.mjs';

const Tc = Z.rust, Gr = E.grass, Lf = E.leaf, Ea = E.earth, Bk = E.bark, I = E.iron, GL = E.glass, Wd = E.wood, St = E.stone, Bz = E.bronze, GR = E.glassR, Bl = E.blood, G = E.gold, OL = Lf[0];
const done = (img) => outline(img, OL);
// a terracotta pot: rim, tapering body, centred on cx with its foot on yb
const pot = (sh, cx, yb, w, h, pr, pb) => { sh.turn(cx, [[yb - h + 3, w / 2 - 1], [yb, w / 2 - 3]], pb); sh.rect(Math.round(cx - w / 2), yb - h, w, 3, pr); };
const potParts = (a, b) => ({ [a]: { R: Tc, b: 2, mode: 'box' }, [b]: { R: Tc, b: 1, mode: 'cyl' } });
// a blade of leaf as a stroke from the root out to its tip
const blade = (sh, x0, y0, x1, y1, p, w = 2) => sh.curve([[x0, y0], [(x0 * 2 + x1) / 3, (y0 + y1 * 2) / 3 + (y1 < y0 ? -1 : 1)], [x1, y1]], p, w);
// a rose: a two-tone knot of red
const rose = (img, x, y) => stamp(img, ['.rR', 'rRr', 'dr.'], { r: GR[2], R: GR[3], d: Bl[1] }, x - 1, y - 1);

// an agave in a terracotta pot, its spined blades flung out
function agavePot() {
  const img = new Img(34, 34), sh = new Shape(34, 34); pot(sh, 17, 34, 16, 14, 1, 2);
  for (const [x1, y1, w] of [[2, 6, 2], [8, 1, 2], [17, 0, 2], [26, 2, 2], [32, 8, 2], [4, 16, 2], [30, 16, 2], [12, 6, 2], [22, 5, 2]]) blade(sh, 17, 20, x1, y1, x1 > 17 ? 4 : 3, w);
  render(img, sh, { ...potParts(1, 2), 3: { R: Gr, b: 3, mode: 'flat' }, 4: { R: Gr, b: 4, mode: 'flat' } });
  for (const [x, y] of [[2, 6], [8, 1], [17, 0], [26, 2], [32, 8]]) img.px(x, y, Z.bone[2]); for (let x = 10; x < 25; x++) img.px(x, 22, Tc[3]); return done(img);
}
// a tall stone urn on its plinth, ivy run down from it
function tallUrnIvy() {
  const img = new Img(28, 50), sh = new Shape(28, 50); sh.rect(6, 40, 16, 10, 1); sh.rect(5, 38, 18, 3, 2); sh.turn(14, [[8, 10], [10, 11], [20, 9], [28, 5], [33, 4], [38, 6]], 3); sh.rect(3, 6, 22, 3, 2);
  render(img, sh, { 1: { R: St, b: 3, mode: 'box' }, 2: { R: St, b: 4, mode: 'box' }, 3: { R: St, b: 3, mode: 'cyl', tone: (x, y) => (y === 16 || y === 24 ? -1 : 0) } });
  const iv = new Shape(28, 50); iv.curve([[6, 6], [3, 14], [5, 24], [2, 34]], 1, 1); iv.curve([[22, 7], [25, 16], [23, 26], [25, 38], [24, 46]], 1, 1); render(img, iv, { 1: { R: Gr, b: 2, mode: 'flat' } });
  for (const [x, y, k] of [[4, 6, 0], [9, 5, 2], [18, 5, 1], [23, 5, 0], [3, 12, 1], [5, 20, 0], [3, 28, 2], [25, 14, 0], [24, 22, 1], [25, 32, 2], [24, 42, 0]]) leaf(img, x, y, k, Gr, Lf, 3);
  return done(img);
}
// a row of glass cloches over seedlings on the loam
function cloches() {
  const img = new Img(42, 16); for (let x = 0; x < 42; x++) for (let y = 13; y < 16; y++) img.px(x, y, Ea[y === 13 ? 5 : 4]);
  for (const cx of [7, 21, 35]) { const sh = new Shape(42, 16); sh.ell(cx, 14, 6, 11, 1); sh.rect(cx - 6, 14, 13, 2, 0); render(img, sh, { 1: { R: GL, b: 1, mode: 'flat' } }); for (let y = 4; y < 14; y++) for (let x = cx - 6; x <= cx + 6; x++) if (sh.get(x, y) && (!sh.get(x - 1, y) || !sh.get(x + 1, y) || !sh.get(x, y - 1))) img.px(x, y, GL[x > cx ? 3 : 2]);
    img.px(cx + 3, 6, GL[5]); img.px(cx + 3, 7, GL[4]); img.px(cx, 3, GL[4]); for (const dx of [-2, 1]) { img.px(cx + dx, 12, Gr[4]); img.px(cx + dx + 1, 11, Gr[3]); img.px(cx + dx, 11, Gr[3]); } }
  return img;
}
// a bell jar on a little stand: something rare under it, glowing faintly
function bellJar() {
  const img = new Img(20, 34), sh = new Shape(20, 34); sh.rect(3, 26, 14, 2, 1); sh.rect(8, 28, 4, 4, 1); sh.rect(5, 32, 10, 2, 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' } });
  const f = new Shape(20, 34); f.line(10, 25, 10, 15, 1, 1); f.ell(10, 13, 3, 3, 2); f.curve([[10, 22], [7, 20], [6, 18]], 3, 1); render(img, f, { 1: { R: Gr, b: 3, mode: 'flat' }, 2: { R: E.pool, b: 6, mode: 'ball' }, 3: { R: Gr, b: 4, mode: 'flat' } });
  for (let y = 3; y < 26; y++) for (let x = 2; x < 18; x++) { const u = (x + 0.5 - 10) / 7.5, v = (y - 14) / 11; const inn = y > 9 ? Math.abs(u) <= 1 : u * u + ((y - 10) / 7) ** 2 <= 1; const ins = y > 9 ? Math.abs(u) <= 0.8 : u * u + ((y - 10) / 6) ** 2 <= 0.64;
    if (inn && !ins && v < 1) img.px(x, y, GL[x > 10 ? 3 : 2]); } for (let y = 6; y < 13; y++) img.px(14, y, GL[5]); return done(img);
}
// a copper watering can, gone green at the seams
function wateringCan() {
  const img = new Img(26, 18), sh = new Shape(26, 18); sh.turn(10, [[4, 6], [18, 7]], 1); sh.line(16, 14, 25, 4, 2, 2); sh.ring(10, 4, 4, 5.5, 3, -Math.PI, 0); sh.ell(25, 3, 1.5, 1.5, 2);
  render(img, sh, { 1: { R: Bz, b: 3, mode: 'cyl' }, 2: { R: Bz, b: 3, mode: 'box' }, 3: { R: Bz, b: 4, mode: 'box' } }); for (let x = 3; x < 18; x++) { img.px(x, 9, Bz[2]); if (x % 4 === 1) img.px(x, 10, HP.verdigris[1]); }
  return done(img);
}
// a barrow of fresh loam, the trowel stuck in it
function wheelbarrow() {
  const img = new Img(46, 26), sh = new Shape(46, 26); sh.poly([[10, 8], [38, 8], [34, 18], [14, 18]], 1); sh.line(0, 12, 14, 16, 2, 2); sh.ring(36, 20, 2.5, 5.5, 3); sh.rect(14, 18, 2, 8, 2); sh.ell(24, 8, 13, 3, 4);
  sh.line(26, 1, 27, 6, 5, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: I, b: 2, mode: 'box' }, 4: { R: Ea, b: 3, mode: 'ball' }, 5: { R: Wd, b: 4, mode: 'box' } });
  for (let x = 12; x < 37; x++) if (sh.get(x, 13) === 1) img.px(x, 13, Wd[1]); stamp(img, ['ii', 'iI', 'i.'], { i: I[3], I: I[4] }, 26, 6); return done(img);
}
// the potting bench: pots, a seed tray, a trowel, a sack of loam under
function pottingBench() {
  const img = new Img(50, 34), sh = new Shape(50, 34); sh.rect(0, 16, 50, 3, 1); sh.rect(2, 19, 3, 15, 1); sh.rect(45, 19, 3, 15, 1); sh.ell(14, 29, 9, 6, 2); sh.rect(5, 29, 18, 5, 2);
  pot(sh, 8, 16, 8, 7, 3, 4); pot(sh, 18, 16, 6, 5, 3, 4); sh.rect(25, 12, 16, 4, 5);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Z.ragB, b: 2, mode: 'ball' }, ...potParts(3, 4), 5: { R: Wd, b: 3, mode: 'box' } });
  for (let x = 26; x < 40; x += 2) { img.px(x, 11, Gr[4]); img.px(x + 1, 10, Gr[3]); img.px(x, 10, Gr[3]); } for (const [x, y, k] of [[8, 7, 0], [6, 6, 1], [18, 9, 2]]) leaf(img, x, y, k, Gr, Lf, 3);
  stamp(img, ['iiiWWW', 'IIi...'], { i: I[2], I: I[4], W: Wd[4] }, 42, 14); return done(img);
}
// a flytrap: its jaws open on their stalks, teeth along every lip
function flytrap() {
  const img = new Img(30, 30), sh = new Shape(30, 30); pot(sh, 15, 30, 16, 9, 1, 2);
  for (const [x1, y1] of [[5, 8], [15, 3], [25, 9]]) { blade(sh, 15, 21, x1, y1 + 4, 3, 1); sh.ell(x1 - 2, y1, 3, 2.5, 4); sh.ell(x1 + 2, y1 - 1, 3, 2.5, 5); }
  render(img, sh, { ...potParts(1, 2), 3: { R: Gr, b: 3, mode: 'flat' }, 4: { R: Gr, b: 3, mode: 'ball' }, 5: { R: GR, b: 1, mode: 'ball' } });
  for (const [x1, y1] of [[5, 8], [15, 3], [25, 9]]) for (let i = -4; i <= 4; i += 2) img.px(x1 + i, y1 - 4 + (Math.abs(i) > 2 ? 1 : 0), Z.bone[3]);
  return done(img);
}
// a sundew: red tendrils, a bead of glue at each tip
function sundew() {
  const img = new Img(26, 24), sh = new Shape(26, 24); pot(sh, 13, 24, 14, 7, 1, 2); const tips = [[2, 6], [6, 2], [12, 0], [18, 1], [23, 4], [24, 11], [1, 13]];
  for (const [x, y] of tips) blade(sh, 13, 17, x, y, 3, 1); render(img, sh, { ...potParts(1, 2), 3: { R: GR, b: 1, mode: 'flat' } });
  for (const [x, y] of tips) { img.px(x, y, GL[5]); img.px(x + 1, y, GL[4]); } return done(img);
}
// a tree fern, its scaled trunk and the fronds unrolling
function treeFern() {
  const img = new Img(48, 56), sh = new Shape(48, 56); sh.rect(21, 14, 6, 42, 1); sh.rect(19, 52, 10, 4, 1);
  for (const [x1, y1] of [[1, 18], [8, 6], [24, 0], [40, 6], [47, 18], [4, 30], [44, 28]]) sh.curve([[24, 14], [(24 + x1) / 2, Math.min(y1, 14) - 4], [x1, y1]], 2, 1);
  render(img, sh, { 1: { R: Bk, b: 3, mode: 'cyl', tone: (x, y) => ((y + (x % 2) * 2) % 4 === 0 ? -1 : 0) }, 2: { R: Gr, b: 3, mode: 'flat' } });
  for (const [x1, y1] of [[1, 18], [8, 6], [24, 0], [40, 6], [47, 18], [4, 30], [44, 28]]) for (let t = 0.25; t < 1; t += 0.12) { const x = Math.round(24 + (x1 - 24) * t), y = Math.round(14 + (y1 - 14) * t - Math.sin(t * Math.PI) * 6); img.px(x, y - 1, Gr[4]); img.px(x, y + 1, Gr[2]); img.px(x + 1, y, Gr[3]); }
  stamp(img, ['.gg', 'g.g', '.g.'], { g: Gr[4] }, 22, 9); return done(img);
}
// an orange tree in a slatted tub, as every glasshouse must have
function orangeTree() {
  const img = new Img(34, 52), sh = new Shape(34, 52); sh.rect(8, 36, 18, 16, 1); sh.rect(6, 34, 22, 3, 2); sh.rect(16, 18, 3, 17, 3); sh.ell(17, 13, 14, 12, 4);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box', tone: (x) => (x % 4 === 3 ? -1 : 0) }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: Bk, b: 3, mode: 'cyl' }, 4: { R: Gr, b: 2, mode: 'ball' } });
  for (const [x, y, k] of [[8, 6, 0], [15, 3, 1], [24, 5, 2], [27, 12, 0], [6, 14, 3], [12, 19, 1], [22, 19, 2], [18, 10, 0]]) leaf(img, x, y, k, Gr, Lf, 3);
  for (const [x, y] of [[10, 10], [21, 8], [25, 17], [14, 16], [7, 19]]) sphere(img, x, y, 1.8, G, 2); for (const y of [40, 47]) for (let x = 8; x < 26; x++) img.px(x, y, I[x > 18 ? 3 : 2]); return done(img);
}
// terracotta pots stacked one in another and a sack of loam, waiting for spring
function potStack() {
  const img = new Img(34, 26), sh = new Shape(34, 26); sh.ell(24, 19, 10, 8, 5); sh.rect(14, 22, 20, 4, 5);
  for (let k = 0; k < 4; k++) pot(sh, 10, 26 - k * 4, 14, 8, 1, 2); pot(sh, 10, 10, 14, 8, 1, 2);
  render(img, sh, { ...potParts(1, 2), 5: { R: Z.ragB, b: 2, mode: 'ball' } }); for (let x = 19; x < 30; x++) img.px(x, 12 + (x % 3 === 0 ? 1 : 0), Z.ragB[1]); return done(img);
}
// a columnar cactus in its pot, one flower out at the top
function cactus() {
  const img = new Img(24, 46), sh = new Shape(24, 46); pot(sh, 12, 46, 14, 9, 1, 2); sh.rect(9, 4, 7, 34, 3); sh.ell(12.5, 4, 3.5, 3, 3); sh.rect(3, 18, 3, 10, 3); sh.rect(3, 26, 8, 3, 3); sh.ell(4.5, 18, 1.5, 1.5, 3); sh.rect(18, 12, 3, 12, 3); sh.rect(14, 22, 6, 3, 3); sh.ell(19.5, 12, 1.5, 1.5, 3);
  render(img, sh, { ...potParts(1, 2), 3: { R: Gr, b: 3, mode: 'cyl', tone: (x, y, lx) => (lx === 2 || lx === 4 ? -1 : 0) } });
  for (let y = 6; y < 36; y += 4) { img.px(8, y, Z.bone[2]); img.px(16, y + 2, Z.bone[3]); } stamp(img, ['.pP.', 'pPPp', '.pp.'], { p: GR[3], P: GR[4] }, 11, 0); return done(img);
}
// a mandrake in its pot, the leaves up and the root's shoulders showing at the soil
function mandrake() {
  const img = new Img(26, 30), sh = new Shape(26, 30); pot(sh, 13, 30, 18, 11, 1, 2); sh.ell(13, 19, 5, 4, 3);
  for (const [x1, y1] of [[2, 4], [8, 0], [16, 1], [23, 5], [13, 2]]) blade(sh, 13, 15, x1, y1, 4, 3);
  render(img, sh, { ...potParts(1, 2), 3: { R: Wd, b: 3, mode: 'ball' }, 4: { R: Gr, b: 3, mode: 'cyl' } });
  stamp(img, ['k.k', '...', '.k.'], { k: Ea[1] }, 12, 18); for (let x = 5; x < 22; x++) img.px(x, 21, Ea[x > 14 ? 4 : 3]); return done(img);
}
// a stone tub of still water: lily pads, one flower open
function lilyTub() {
  const img = new Img(40, 18), sh = new Shape(40, 18); sh.rect(1, 6, 38, 12, 1); sh.rect(0, 4, 40, 3, 2);
  render(img, sh, { 1: { R: St, b: 3, mode: 'box' }, 2: { R: St, b: 4, mode: 'box' } }); for (let x = 2; x < 38; x++) img.px(x, 4, x > 26 ? GL[3] : E.water[2]);
  for (const [x, w] of [[5, 7], [16, 6], [27, 8]]) for (let i = 0; i < w; i++) { img.px(x + i, 4, Gr[i === w - 1 ? 5 : 4]); if (i > 0 && i < w - 1) img.px(x + i, 3, Gr[3]); }
  stamp(img, ['.w.w.', 'wWWWw', '.pWp.'], { w: E.wax[1], W: E.wax[2], p: GR[3] }, 17, 0); for (let x = 4; x < 36; x += 8) img.px(x, 11, St[2]); return done(img);
}
// the glasshouse stove: a pot-bellied iron thing, its door glowing, a flue up
function stove() {
  const img = new Img(24, 44), sh = new Shape(24, 44); sh.rect(9, 0, 5, 18, 1); sh.ell(11.5, 28, 9, 10, 2); sh.rect(4, 37, 15, 3, 3); for (const x of [5, 16]) sh.rect(x, 40, 3, 4, 3); sh.rect(6, 17, 11, 3, 3);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'ball' }, 3: { R: I, b: 2, mode: 'box' } });
  for (let y = 27; y < 34; y++) for (let x = 8; x < 16; x++) img.px(x, y, y === 27 || x === 8 || x === 15 ? I[3] : E.flame[y > 31 ? 3 : y > 29 ? 2 : 1]); for (let x = 9; x < 15; x += 2) img.px(x, 33, E.flame[4]);
  return { img: done(img), flames: [[11, 33]] };
}

// a thorned vine climbing a glazing bar
function thornVine() {
  const img = new Img(22, 50), sh = new Shape(22, 50); sh.curve([[10, 50], [6, 38], [13, 26], [8, 14], [12, 0]], 1, 2); sh.curve([[9, 32], [16, 30], [20, 24]], 1, 1); sh.curve([[9, 14], [3, 10], [1, 4]], 1, 1);
  render(img, sh, { 1: { R: Bk, b: 3, mode: 'cyl' } }); for (let y = 2; y < 48; y += 5) { let x0 = -1; for (let x = 0; x < 22; x++) if (sh.get(x, y)) { x0 = x; break; } if (x0 >= 0) { img.px(x0 - 1, y, Bk[4]); img.px(x0 - 2, y - 1, Bk[3]); } }
  for (const [x, y, k] of [[14, 24, 0], [19, 22, 1], [5, 36, 2], [3, 5, 0], [12, 8, 1]]) leaf(img, x, y, k, Gr, Lf, 3); rose(img, 20, 23); return done(img);
}
// the gardener's tools on their pegs: rake, hoe, shears, a trowel
function toolPegs() {
  const img = new Img(40, 44), sh = new Shape(40, 44); sh.rect(0, 2, 40, 4, 1); for (const x of [6, 16, 26, 34]) sh.rect(x, 6, 2, 2, 2);
  sh.rect(6, 6, 2, 36, 3); sh.rect(1, 40, 12, 2, 2); sh.rect(16, 6, 2, 34, 3); sh.poly([[13, 38], [21, 38], [20, 44], [14, 44]], 2); render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: Wd, b: 3, mode: 'box' } });
  for (let x = 1; x < 13; x += 2) { img.px(x, 42, I[3]); img.px(x, 43, I[2]); } const s = new Shape(40, 44); s.line(23, 8, 30, 24, 1, 2); s.line(29, 8, 24, 24, 1, 2); s.ring(22, 7, 1, 2.4, 2); s.ring(30, 7, 1, 2.4, 2);
  s.rect(33, 8, 2, 8, 3); s.poly([[31, 16], [37, 16], [34, 25]], 1); render(img, s, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: Wd, b: 4, mode: 'box' } }); return done(img);
}
// a half-round iron wall basket, a fern spilling out of it
function wallPlanter() {
  const img = new Img(30, 30), sh = new Shape(30, 30); sh.ring(15, 2, 9, 11, 1, 0, Math.PI); sh.rect(4, 2, 22, 2, 1); sh.ell(15, 4, 9, 4, 2);
  render(img, sh, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: Ea, b: 3, mode: 'ball' } }); for (const x of [9, 15, 21]) for (let y = 4; y < 13; y++) if (sh.get(x, y) === 0 || sh.get(x, y) === 2) img.px(x, y, I[2]);
  const f = new Shape(30, 30); f.curve([[8, 3], [3, 10], [2, 22]], 1, 1); f.curve([[22, 3], [27, 12], [27, 28]], 1, 1); f.curve([[15, 3], [16, 12], [13, 20]], 1, 1); render(img, f, { 1: { R: Gr, b: 3, mode: 'flat' } });
  for (const [x, y, k] of [[5, 2, 0], [11, 1, 1], [19, 0, 2], [24, 2, 0], [3, 12, 1], [2, 19, 2], [27, 14, 0], [27, 22, 1], [15, 16, 2]]) leaf(img, x, y, k, Gr, Lf, 3); return done(img);
}
// a climbing rose fanned on wires, in flower
function climbingRose() {
  const img = new Img(40, 36), sh = new Shape(40, 36); for (const y of [6, 18, 30]) for (let x = 0; x < 40; x += 2) img.px(x, y, I[2]);
  for (const pts of [[[20, 36], [12, 20], [3, 8]], [[20, 36], [21, 18], [17, 2]], [[20, 36], [29, 22], [37, 10]], [[14, 26], [6, 22], [2, 23]], [[24, 26], [33, 30], [38, 30]]]) sh.curve(pts, 1, 1);
  render(img, sh, { 1: { R: Bk, b: 3, mode: 'flat' } });
  for (const [x, y, k] of [[8, 14, 0], [13, 22, 1], [20, 12, 2], [19, 26, 0], [27, 20, 1], [33, 14, 2], [5, 22, 0], [30, 30, 1]]) leaf(img, x, y, k, Gr, Lf, 3);
  for (const [x, y] of [[3, 8], [17, 3], [37, 10], [12, 18], [28, 24], [22, 16], [2, 23]]) rose(img, x, y); return done(img);
}
// a storm lantern hung on the glazing bar
function wallLantern() {
  const img = new Img(16, 28), sh = new Shape(16, 28); sh.rect(1, 0, 3, 12, 1); sh.rect(3, 4, 9, 2, 1); sh.rect(9, 6, 2, 3, 1); sh.poly([[5, 10], [15, 10], [10, 8]], 2); sh.rect(6, 10, 8, 12, 3); sh.rect(5, 22, 10, 3, 2);
  for (const x of [5, 9, 13]) sh.rect(x, 10, 1, 12, 2); render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: E.flame, b: 1, mode: 'flat' } });
  for (let y = 14; y < 21; y++) { img.px(11, y, E.flame[2]); img.px(7, y, E.flame[2]); } return { img: done(img), flames: [[10, 20]] };
}

// a slatted orchid basket on its wires, the flowers out and the roots let down
function orchidBasket() {
  const img = new Img(26, 40); for (const s of [-1, 1]) cord(img, 13, 0, 13 + s * 9, 14, I, 2); const sh = new Shape(26, 40); sh.rect(4, 14, 18, 8, 1);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box', tone: (x, y) => ((y - 14) % 3 === 2 ? -2 : 0) } });
  for (const [x, len] of [[6, 14], [10, 10], [15, 17], [19, 12]]) for (let j = 0; j < len; j++) img.px(x + ((j >> 2) % 2), 22 + j, j % 5 === 4 ? Gr[3] : E.wax[0]);
  for (const [x, y, k] of [[6, 12, 0], [19, 12, 1]]) leaf(img, x, y, k, Gr, Lf, 4); const f = new Shape(26, 40); f.curve([[14, 14], [17, 6], [23, 6]], 1, 1); render(img, f, { 1: { R: Gr, b: 3, mode: 'flat' } });
  for (const [x, y] of [[17, 6], [21, 5], [24, 8]]) stamp(img, ['.p.', 'pPp', '.q.'], { p: E.pool[6], P: E.wax[2], q: GR[3] }, x - 1, y - 1); return done(img);
}
// brambles let down from the roof-glass, a last rose on them
function hangingThorns() {
  const img = new Img(30, 46), sh = new Shape(30, 46); for (const pts of [[[4, 0], [8, 14], [4, 28], [7, 40]], [[14, 0], [17, 10], [13, 22], [16, 34]], [[24, 0], [22, 12], [26, 24]]]) sh.curve(pts, 1, 2);
  render(img, sh, { 1: { R: Bk, b: 3, mode: 'cyl' } }); for (let y = 3; y < 44; y += 4) for (let x = 0; x < 30; x++) if (sh.get(x, y) && !sh.get(x + 1, y)) { img.px(x + 1, y, Bk[4]); img.px(x + 2, y - 1, Bk[3]); }
  for (const [x, y, k] of [[10, 12, 0], [4, 22, 1], [19, 16, 2], [27, 22, 0], [13, 30, 1]]) leaf(img, x, y, k, Gr, Lf, 3); rose(img, 7, 41); return done(img);
}
// a pitcher plant hung from the roof, its pitchers dangling on their tendrils
function pitchers() {
  const img = new Img(34, 44), sh = new Shape(34, 44); sh.ell(17, 4, 10, 5, 1); for (const [x, len] of [[6, 22], [15, 32], [27, 18]]) sh.curve([[17, 6], [(x + 17) / 2, 10], [x, 4 + len]], 2, 1);
  for (const [x, len] of [[6, 22], [15, 32], [27, 18]]) { sh.turn(x, [[4 + len, 1.5], [6 + len, 2.5], [11 + len, 3.5], [13 + len, 2]], 3); }
  render(img, sh, { 1: { R: Gr, b: 2, mode: 'ball' }, 2: { R: Gr, b: 3, mode: 'flat' }, 3: { R: GR, b: 1, mode: 'cyl' } });
  for (const [x, len] of [[6, 22], [15, 32], [27, 18]]) { for (let i = -2; i <= 2; i++) img.px(x + i, 5 + len, Gr[4]); img.px(x, 4 + len - 1, Gr[3]); img.px(x + 1, 4 + len - 1, Gr[4]); }
  for (const [x, y, k] of [[10, 3, 0], [22, 2, 1], [16, 1, 2]]) leaf(img, x, y, k, Gr, Lf, 4); return done(img);
}

// dandelions and weeds up through the floor
function weeds() {
  const img = new Img(28, 10), sh = new Shape(28, 10); for (const [x0, x1, t] of [[3, 1, 4], [5, 7, 2], [10, 9, 0], [16, 14, 5], [18, 21, 3], [24, 26, 5]]) blade(sh, x0, 10, x1, t, x0 % 3 ? 1 : 2, 1);
  render(img, sh, { 1: { R: Gr, b: 3, mode: 'flat' }, 2: { R: Gr, b: 4, mode: 'flat' } }); stamp(img, ['yYy', '.y.'], { y: G[3], Y: G[4] }, 9, 0); stamp(img, ['www'], { w: E.wax[2] }, 1, 3); return done(img);
}
// leaves shed on the floor, a shard of a broken pot
function fallenLeaves() {
  const img = new Img(28, 6); for (const [x, k, R] of [[3, 0, Gr], [9, 1, G], [15, 3, Gr], [24, 2, G]]) stamp(img, [['.GG', 'gGg'], ['GG.', 'gGg'], ['.G', 'gG'], ['GGG', 'ggg']][k], { G: idx(R, R === G ? 2 : 4), g: idx(R, R === G ? 1 : 3) }, x, 4);
  stamp(img, ['.tT', 'tTT'], { t: Tc[1], T: Tc[2] }, 18, 4); return done(img);
}

export const bake = () => decoPack([
  { k: 'agavePot', at: 'floor', paint: agavePot, weight: 1.2 },
  { k: 'tallUrnIvy', at: 'floor', paint: tallUrnIvy, weight: 0.8 },
  { k: 'cloches', at: 'floor', paint: cloches, weight: 1.1 },
  { k: 'bellJar', at: 'floor', paint: bellJar, weight: 0.6 },
  { k: 'wateringCan', at: 'floor', paint: wateringCan, weight: 1.1 },
  { k: 'wheelbarrow', at: 'floor', paint: wheelbarrow, weight: 0.6 },
  { k: 'pottingBench', at: 'floor', paint: pottingBench, weight: 0.6 },
  { k: 'flytrap', at: 'floor', paint: flytrap, weight: 0.9 },
  { k: 'sundew', at: 'floor', paint: sundew, weight: 0.9 },
  { k: 'treeFern', at: 'floor', paint: treeFern, weight: 0.6 },
  { k: 'orangeTree', at: 'floor', paint: orangeTree, weight: 0.7 },
  { k: 'potStack', at: 'floor', paint: potStack, weight: 1.2 },
  { k: 'cactus', at: 'floor', paint: cactus, weight: 0.8 },
  { k: 'mandrake', at: 'floor', paint: mandrake, weight: 0.6 },
  { k: 'lilyTub', at: 'floor', paint: lilyTub, weight: 0.6 },
  { k: 'stove', at: 'floor', paint: stove, weight: 0.5 },
  { k: 'thornVine', at: 'wall', paint: thornVine, lift: [1, 3], weight: 1.3 },
  { k: 'toolPegs', at: 'wall', paint: toolPegs, lift: [2, 3], weight: 0.7 },
  { k: 'wallPlanter', at: 'wall', paint: wallPlanter, lift: [3, 5] },
  { k: 'climbingRose', at: 'wall', paint: climbingRose, lift: [2, 5] },
  { k: 'wallLantern', at: 'wall', paint: wallLantern, lift: [3, 4], weight: 0.9 },
  { k: 'orchidBasket', at: 'ceil', paint: orchidBasket },
  { k: 'hangingThorns', at: 'ceil', paint: hangingThorns, weight: 1.2 },
  { k: 'pitchers', at: 'ceil', paint: pitchers, weight: 0.8 },
  { k: 'weeds', at: 'floor', layer: 'front', paint: weeds, weight: 1.4 },
  { k: 'fallenLeaves', at: 'floor', layer: 'front', paint: fallenLeaves },
], { density: { floor: 14, wall: 5, ceil: 3, front: 3 } });
