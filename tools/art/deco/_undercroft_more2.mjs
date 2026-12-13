// Still more of the Undercroft (tools/art/deco/undercroft.mjs spreads this after MORE): thirty pieces for the back of
// the room and thirty for the front layer. The back: the kitchen's and the larder's work (a butter churn, the bread
// oven, the scullery pump, a dough trough, the grindstone the butcher's knives are kept on, bee skeps, wheels of cheese,
// flour sacks on a pallet, a cask half raised in its hoop, a dresser of pewter, a spice chest, a bin of bones, a coop of
// hens, a frame of tallow dips, a roasting spit, a boar's head on its platter), the walls (the cellarman's keys, a tally
// slate, a niche with the house's bell, an aumbry, an air grate, bellows, a brace of hares, the butcher's apron, a shelf
// of preserves, the butchers' sign of crossed cleavers and the bell) and the vault (a cartwheel of candles, a pig on its
// gambrel, a meat safe, a bread shelf hung out of the rats' reach). The front: low things on the flags and short things
// under the vault. Same earth, candle-warm stone, oak and black iron; one light, upper right.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, leaf, bone, bellG, glassVessel, planks, idx, E, Z, HP, lerp, hash } from './_brush.mjs';

const Ea = E.earth, Hh = E.hall, Wd = E.wood, I = E.iron, Rg = Z.ragB, Gr = E.grass, Lf = E.leaf, WX = E.wax, CP = E.carpet, Bz = E.bronze, Bk = E.bark, Bn = Z.bone, St = HP.steel, Go = E.gold, Ra = Z.rag, Fb = Z.fleshB, OL = Ea[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
// turn the cells of part p in rows ys into part q (hoops across a body)
const band = (sh, ys, p, q) => { for (const y of ys) for (let x = 0; x < sh.w; x++) if (sh.get(x, y) === p) sh.set(x, y, q); };
// clear a shape's cells below/above a row
const clipBelow = (sh, y0, p) => { for (let y = y0; y < sh.h; y++) for (let x = 0; x < sh.w; x++) if (sh.get(x, y) === p) sh.set(x, y, 0); };
// wicker: 2 x 2 cells of the weave, alternate ones a step down
const weave = (x, y) => (((x >> 1) + (y >> 1)) % 2 ? -1 : 0);
// a lathe-turned thing lying on its side along x from (x0, y0): r(t) its half height, banded from the top
function lying(img, x0, y0, len, r, R, b, inner) {
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const t = x + 0.5 - x0, q = y + 0.5 - y0; if (t < 0 || t > len) continue; const rr = r(t); if (rr <= 0 || Math.abs(q) > rr) continue;
    const v = q / rr, tone = v < -0.75 ? 1 : v < -0.25 ? 2 : v < 0.2 ? 1 : v < 0.7 ? 0 : -1, c = inner && inner(t, q, rr, tone); img.px(x, y, c || idx(R, b + tone)); } }
// an open end of a lying vessel: an ellipse with a lit rim and a dark mouth
function mouth(img, cx, cy, rx, ry, R, b) { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = Math.hypot(u, v); if (d > 1) continue; img.px(x, y, d > 0.62 ? idx(R, b + (v < -0.3 ? 2 : v < 0.4 ? 1 : -1)) : Ea[0]); } }

// ================================================================ the back of the room: the floor
// a butter churn: a tall tapered stave body in three hoops, its lid, the dasher's staff up through it
function churn() {
  const W = 18, H = 36, img = new Img(W, H), sh = new Shape(W, H);
  sh.turn(9, [[11, 5.5], [35, 8]], 1); band(sh, [14, 15, 23, 24, 32, 33], 1, 2); sh.rect(2, 9, 14, 2, 3); sh.rect(5, 8, 8, 1, 3);
  render(img, sh, { 1: cyl(Wd, 3, { tone: (x) => (x % 3 === 0 ? -1 : 0) }), 2: cyl(I, 3, { hi: 0, lo: 0 }), 3: box(Wd, 4, { hi: 1 }) });
  { const s = new Shape(W, H); s.rect(8, 1, 2, 7, 1); s.rect(5, 0, 8, 2, 2); render(img, s, { 1: box(Wd, 3, { hi: 0 }), 2: box(Wd, 4, { hi: 1 }) }); }
  for (const [x, y] of [[13, 11], [13, 12], [14, 12]]) img.px(x, y, WX[1]);                                       // cream run over the lip
  return done(img);
}
// the bread oven: a dome of brick on its base, the arched mouth with the fire in it, a sill, the baker's peel leant on it
function breadOven() {
  const W = 54, H = 46, img = new Img(W, H), sh = new Shape(W, H);
  sh.ell(25, 31, 22, 21, 2); clipBelow(sh, 31, 2); sh.rect(2, 31, 46, 15, 1); sh.rect(30, 7, 7, 6, 6);
  const brick = (x, y) => (y % 4 === 2 || (x + (Math.floor(y / 4) % 2) * 4) % 8 === 0 ? -1 : 0);
  render(img, sh, { 1: box(Hh, 3, { tone: brick }), 2: ball(Hh, 3, { tone: brick }), 6: box(Hh, 3, { tone: (x, y) => (y % 3 === 2 ? -1 : 0) }) });
  { const s = new Shape(W, H); s.ell(25, 32, 10, 9, 1); s.rect(15, 32, 21, 10, 1); s.ell(25, 32, 8, 7, 2); s.rect(17, 32, 17, 10, 2); clipBelow(s, 41, 1); clipBelow(s, 41, 2);
    render(img, s, { 1: box(Hh, 4, { hi: 1, tone: (x) => (x % 4 === 0 ? -1 : 0) }), 2: { c: Ea[0] } }); }
  for (let x = 18; x < 33; x++) { img.px(x, 40, E.flame[x % 5 < 2 ? 0 : 1]); if (x > 20 && x < 31) img.px(x, 39, E.flame[(x >> 1) % 2 ? 0 : 1]); }   // the bed of embers
  for (let x = 20; x < 31; x++) for (let y = 34; y < 38; y++) if ((x + y) % 7 < 2) img.px(x, y, Ea[1]);
  { const s = new Shape(W, H); s.rect(13, 41, 25, 3, 1); render(img, s, { 1: box(Hh, 4, { hi: 1 }) }); }
  { const s = new Shape(W, H); s.line(51, 2, 47, 36, 1, 2); s.poly([[43, 35], [51, 35], [50, 46], [44, 46]], 2); render(img, s, { 1: box(Wd, 3, { hi: 0 }), 2: box(Wd, 4, { hi: 1, tone: (x) => (x === 47 ? -1 : 0) }) }); }
  return { img: done(img), flames: [[25, 39]] };
}
// the scullery pump: an iron column on its block, the long handle, the spout over a stone trough, water running
function pump() {
  const W = 42, H = 42, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(16, 30, 26, 12, 1); sh.rect(15, 28, 27, 3, 2); sh.rect(4, 35, 12, 7, 3);
  render(img, sh, { 1: box(Hh, 3, { tone: (x, y) => (y === 35 || (x - 16) % 9 === 8 ? -1 : 0) }), 2: box(Hh, 4, { hi: 1 }), 3: box(Hh, 3) });
  { const s = new Shape(W, H); s.line(10, 9, 1, 2, 3, 2); s.rect(7, 8, 6, 27, 1); s.rect(6, 5, 8, 3, 2); s.rect(9, 3, 2, 2, 2); s.rect(13, 13, 9, 3, 4); s.rect(19, 16, 3, 2, 4);
    render(img, s, { 1: cyl(I, 3), 2: box(I, 3, { hi: 1 }), 3: box(I, 3, { hi: 1, lo: 2 }), 4: box(I, 3, { hi: 1 }) }); }
  for (const y of [18, 30]) for (let x = 7; x < 13; x++) img.px(x, y, I[x > 10 ? 4 : 2]);
  for (let y = 18; y < 29; y++) { img.px(20, y, E.water[3]); img.px(21, y, y % 4 < 2 ? E.mist[2] : E.water[3]); }
  for (const [x, y] of [[18, 27], [23, 27], [17, 26]]) { img.px(x, y, E.water[3]); img.px(x + 1, y, E.mist[2]); }
  return done(img);
}
// a dough trough on splayed legs, its lid slid half off and the risen dough showing, a scraper on the lid
function kneadTrough() {
  const W = 40, H = 30, img = new Img(W, H), sh = new Shape(W, H);
  sh.line(9, 19, 5, 29, 1, 2); sh.line(31, 19, 35, 29, 1, 2); sh.rect(7, 24, 26, 2, 1);
  sh.ell(12, 11, 9, 4, 4); clipBelow(sh, 11, 4); sh.poly([[3, 11], [37, 11], [34, 21], [6, 21]], 2); sh.rect(19, 8, 21, 3, 3);
  render(img, sh, { 1: box(Wd, 2, { hi: 1 }), 2: box(Wd, 3, { tone: (x, y) => (y === 16 ? -2 : 0) }), 3: box(Wd, 4, { hi: 1 }), 4: ball(WX, 1) });
  for (const x of [8, 31]) { img.px(x, 13, I[2]); img.px(x + 1, 13, I[4]); img.px(x, 18, I[2]); img.px(x + 1, 18, I[4]); }
  { const s = new Shape(W, H); s.rect(27, 5, 7, 3, 1); s.rect(34, 6, 4, 2, 2); render(img, s, { 1: box(I, 3, { hi: 1 }), 2: box(Wd, 3, { hi: 1 }) }); }
  return done(img);
}
// the grindstone: a wheel of sandstone on its axle between two posts, the crank, the water trough under it
function grindstone() {
  const W = 40, H = 36, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(6, 12, 3, 22, 1); sh.rect(29, 12, 3, 22, 1); sh.rect(2, 32, 34, 4, 2); sh.rect(5, 15, 29, 2, 5);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 3), 5: box(I, 3, { hi: 1 }) });
  { const s = new Shape(W, H); s.ell(19, 16, 11, 11, 1); s.ring(19, 16, 9, 11, 2); s.ell(19, 16, 2.4, 2.4, 3); render(img, s, { 1: ball(Hh, 4), 2: ball(Hh, 3), 3: box(I, 3, { hi: 1 }) }); }
  for (let a = 0; a < 6.28; a += 1.05) { const x = Math.round(19 + Math.cos(a) * 6), y = Math.round(16 - Math.sin(a) * 6); img.px(x, y, Hh[3]); img.px(x + 1, y, Hh[3]); }
  { const s = new Shape(W, H); s.rect(21, 15, 14, 2, 1); s.rect(34, 15, 2, 8, 2); s.rect(33, 22, 4, 3, 2); s.rect(10, 25, 19, 7, 3);
    render(img, s, { 1: box(I, 3, { hi: 1 }), 2: box(Wd, 4, { hi: 1 }), 3: box(Wd, 3, { tone: (x, y) => (y === 28 ? -1 : 0) }) }); }
  for (let x = 12; x < 27; x++) img.px(x, 25, E.water[x > 22 ? 3 : 2]);
  return done(img);
}
// bee skeps of coiled straw on a bench, each with its dark door
function skeps() {
  const W = 44, H = 28, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(0, 17, 44, 3, 1); sh.rect(3, 20, 3, 8, 2); sh.rect(38, 20, 3, 8, 2);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 2, { hi: 0 }) });
  [[10, 7, 9, 3], [23, 8, 11, 4], [35, 6, 8, 5]].forEach(([cx, rx, ry, p]) => { const s = new Shape(W, H); s.ell(cx, 17, rx, ry, p); clipBelow(s, 17, p); s.rect(cx - 1, 0, 2, 17 - ry, 0);
    render(img, s, { [p]: ball(Ra, 3, { tone: (x, y) => ((17 - y) % 3 === 0 ? -1 : 0) }) });
    for (let x = cx - 1; x < cx + 2; x++) for (let y = 14; y < 17; y++) img.px(x, y, Ea[0]); });
  return done(img);
}
// three wheels of cheese stacked, the top one cut, its pale paste showing
function cheeseWheels() {
  const W = 32, H = 30, img = new Img(W, H), sh = new Shape(W, H);
  const wheel = (x0, x1, y0, y1, p) => { sh.rect(x0, y0, x1 - x0, y1 - y0, p); for (const [x, y] of [[x0, y0], [x1 - 1, y0], [x0, y1 - 1], [x1 - 1, y1 - 1]]) sh.set(x, y, 0); };
  wheel(2, 30, 20, 30, 1); wheel(4, 28, 11, 20, 2); wheel(6, 21, 3, 11, 3); sh.rect(21, 4, 4, 7, 4);
  render(img, sh, { 1: cylH(Bz, 3), 2: cylH(Bz, 3), 3: cylH(Bz, 3), 4: box(WX, 1, { hi: 1, rt: 0, lo: 0, lf: 0 }) });
  for (const [x, y] of [[22, 6], [23, 8]]) { img.px(x, y, WX[0]); img.px(x + 1, y, WX[0]); }                      // the eyes of the paste
  for (const [y, x0, x1] of [[25, 3, 29], [15, 5, 27]]) for (let x = x0; x < x1; x += 7) { img.px(x, y, Bz[2]); img.px(x + 1, y, Bz[2]); }   // the press of the cloth
  return done(img);
}
// flour sacks on a pallet, two laid and one on them, their ears tied, a stripe round each
function sackStack() {
  const W = 42, H = 30, img = new Img(W, H);
  planks(img, 0, 26, 42, 4, Wd, 3, { bh: 4, seed: 5 }); for (const x of [2, 19, 37]) for (let y = 28; y < 30; y++) { img.px(x, y, Wd[1]); img.px(x + 1, y, Wd[1]); img.px(x + 2, y, Wd[2]); }
  [[11, 19, 10, 6.5, 1], [31, 19, 10, 6.5, 2], [21, 10, 10, 6, 3]].forEach(([cx, cy, rx, ry, p]) => { const s = new Shape(W, H); s.ell(cx, cy, rx, ry, p); s.poly([[cx - rx - 1, cy - 3], [cx - rx + 2, cy - 1], [cx - rx + 2, cy + 2], [cx - rx - 1, cy + 1]], p); s.poly([[cx + rx + 1, cy - 3], [cx + rx - 2, cy - 1], [cx + rx - 2, cy + 2], [cx + rx + 1, cy + 1]], p);
    render(img, s, { [p]: ball(Rg, 2) }); for (let y = Math.round(cy - ry) + 1; y < cy + ry; y++) for (const x of [cx - 3, cx - 2]) if (s.get(x, y)) img.px(x, y, Rg[1]); });
  return done(img);
}
// a cask half raised: its staves splayed out of the raising hoop like a crown, the dark inside between them
function caskRaising() {
  const W = 32, H = 34, img = new Img(W, H), N = 7;
  const inside = new Shape(W, H); inside.poly([[3, 3], [29, 3], [26, 19], [6, 19]], 1); render(img, inside, { 1: { c: Wd[1] } });
  for (let i = 0; i < N; i++) { const s = new Shape(W, H), xb = 5 + i * 3.1, xt = 1 + i * 4.8, w = 3;
    s.poly([[xt, 2 + Math.abs(i - 3) * 0.6], [xt + w, 2 + Math.abs(i - 3) * 0.6], [xb + w, 20], [xb + w, 32], [xb, 32], [xb, 20]], 1);
    render(img, s, { 1: cyl(Wd, i < 2 ? 2 : i > 4 ? 4 : 3, { hi: 1, lo: 0 }) }); }
  for (const y of [19, 29]) for (let x = 3; x < 29; x++) if (img.a(x, y)) { img.px(x, y, I[x > 22 ? 4 : x < 9 ? 2 : 3]); img.px(x, y + 1, I[1]); }
  return done(img);
}
// a kitchen dresser: a cupboard of two doors under a worktop, shelves of pewter plates on a rail, a jug and bowls
function dresser() {
  const W = 40, H = 60, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(5, 3, 30, 30, 5); sh.rect(2, 2, 3, 31, 4); sh.rect(35, 2, 3, 31, 4); sh.rect(0, 0, 40, 3, 3); sh.rect(5, 14, 30, 2, 6); sh.rect(5, 25, 30, 2, 6);
  sh.rect(1, 34, 38, 26, 1); sh.rect(0, 32, 40, 3, 3); sh.rect(4, 38, 15, 18, 2); sh.rect(21, 38, 15, 18, 2);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 2, { hi: 0, rt: 0, lf: 1, tone: (x, y) => (y === 38 || x === 4 || x === 21 ? -1 : 0) }), 3: box(Wd, 4, { hi: 1 }), 4: box(Wd, 3), 5: { c: Wd[1] }, 6: box(Wd, 3, { hi: 2 }) });
  const plate = (cx, cy, r) => { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue;
    img.px(x, y, d > r - 1.5 ? I[dx - dy > 0 ? 4 : 2] : d > r - 2.6 ? I[dx - dy > 0 ? 3 : 1] : I[dx > 0 ? 3 : 2]); } };
  for (const cx of [10, 20, 30]) plate(cx, 9, 4.6); plate(10, 20, 4.6); plate(19, 20, 4.6);
  for (let x = 5; x < 35; x++) { img.px(x, 11, Wd[4]); img.px(x, 22, Wd[4]); }                                   // the plate rails
  { const s = new Shape(W, H); s.turn(29, [[17, 2], [18, 2.5], [20, 4], [24, 4]], 1); s.rect(32, 19, 2, 3, 1); render(img, s, { 1: cyl(Hh, 4) }); }
  { const s = new Shape(W, H); s.turn(12, [[29, 6], [32, 4.5]], 1); s.turn(27, [[30, 5], [32, 3.5]], 1); render(img, s, { 1: cyl(Hh, 4, { hi: 1 }) }); }
  for (const x of [17, 23]) { img.px(x, 46, Bz[4]); img.px(x + 1, 46, Bz[5]); img.px(x, 47, Bz[2]); img.px(x + 1, 47, Bz[3]); }
  return done(img);
}
// a chest of little spice drawers on its feet, one drawer out and set on its top beside a crock
function spiceChest() {
  const W = 26, H = 32, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(1, 8, 24, 22, 1); sh.rect(0, 7, 26, 2, 2); sh.rect(2, 30, 3, 2, 1); sh.rect(21, 30, 3, 2, 1);
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 4, { hi: 1 }) });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = 3 + c * 7, y = 10 + r * 5; if (r === 1 && c === 2) { for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) img.px(x + i, y + j, Ea[0]); continue; }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) img.px(x + i, y + j, Wd[j === 0 ? 5 : j === 3 ? 2 : i === 5 ? 4 : 3]); img.px(x + 2, y + 2, Bz[5]); img.px(x + 3, y + 2, Bz[4]); }
  { const s = new Shape(W, H); s.rect(13, 3, 9, 4, 1); s.rect(14, 2, 7, 1, 2); render(img, s, { 1: box(Wd, 3, { hi: 1 }), 2: { c: Bz[3] } }); img.px(16, 4, Bz[5]); img.px(17, 4, Bz[4]); }
  { const s = new Shape(W, H); s.turn(6, [[0, 2], [1, 2.5], [3, 4], [7, 3.5]], 1); render(img, s, { 1: cyl(Hh, 4) }); }
  return done(img);
}
// the butcher's bin of bones: a wicker basket, shanks and a jaw standing up out of it
function boneBin() {
  const W = 30, H = 28, img = new Img(W, H);
  bone(img, 9, 14, 6, 2); bone(img, 15, 14, 18, 1); bone(img, 21, 14, 26, 5); bone(img, 12, 14, 12, 6, Bn, 1);
  stamp(img, ['XXXXX..', 'xxxxxX.', 'k....xX', '.....xx'], { X: Bn[3], x: Bn[2], k: Bn[1] }, 19, 9);                    // a jaw
  const sh = new Shape(W, H); sh.poly([[3, 14], [27, 14], [25, 28], [5, 28]], 1); sh.rect(2, 12, 26, 3, 2);
  render(img, sh, { 1: box(Ra, 2, { tone: weave }), 2: box(Ra, 3, { hi: 1, tone: (x) => (x % 3 === 0 ? -1 : 0) }) });
  return done(img);
}
// a coop of hens: a slatted crate with the birds inside between the slats, one hen stood on its lid
const HEN = ['......cc....', '.....cWWW...', '.....WkWWbb.', 'ww...WWWW...', 'www.wWWWW...', 'wwwwwwwWW...', 'wwwwwwwwW...', '.dwwwwwww...', '..dddddd....', '....l.l.....', '....l.l.....'];
const hen = (img, x, y, R, flip) => stamp(img, flip ? HEN.map((r) => [...r].reverse().join('')) : HEN, { w: R[1], W: R[2], d: R[0], c: CP[3], b: Go[3], k: Ea[0], l: Go[2] }, x, y);
function henCoop() {
  const W = 40, H = 32, img = new Img(W, H);
  for (let y = 13; y < 29; y++) for (let x = 3; x < 37; x++) img.px(x, y, Ea[1]);
  hen(img, 6, 15, WX, 0); hen(img, 20, 16, [Ra[2], Ra[3], Ra[1]], 1);
  hen(img, 18, 0, WX, 1);
  const sh = new Shape(W, H); sh.rect(1, 10, 38, 3, 1); sh.rect(1, 28, 38, 4, 1); sh.rect(1, 10, 3, 22, 2); sh.rect(36, 10, 3, 22, 2); for (let x = 8; x < 36; x += 6) sh.rect(x, 13, 2, 15, 3);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 3), 3: cyl(Wd, 3, { hi: 0, lo: 0 }) });
  for (const [x, y] of [[12, 30], [26, 30]]) { img.px(x, y, Rg[3]); img.px(x + 1, y, Rg[2]); }
  return done(img);
}
// a frame of tallow dips: two uprights and a bar, pairs of candles hung by their wicks, a tray of tallow under them
function tallowFrame() {
  const W = 38, H = 42, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(2, 4, 3, 36, 1); sh.rect(33, 4, 3, 36, 1); sh.rect(0, 2, 38, 3, 2); sh.rect(0, 40, 8, 2, 1); sh.rect(30, 40, 8, 2, 1); sh.rect(7, 34, 24, 5, 3);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 4, { hi: 1 }), 3: box(Wd, 3) });
  for (let x = 8; x < 30; x++) { img.px(x, 34, WX[x > 24 ? 2 : 1]); img.px(x, 35, WX[0]); }
  [[8, 15], [11, 17], [16, 14], [19, 16], [24, 13], [27, 15]].forEach(([x, len]) => { img.px(x, 5, Rg[2]); img.px(x + 1, 5, Rg[3]); img.px(x, 6, Rg[2]);
    for (let j = 0; j < len; j++) { const y = 7 + j, last = j >= len - 2; img.px(x, y, WX[last ? 0 : 1]); if (j < len - 1) img.px(x + 1, y, WX[last ? 1 : 2]); } });
  return done(img);
}
// a roasting spit: two forked irons, the spit through a joint, its crank; the embers in a trench of hearthstones
function spit() {
  const W = 46, H = 34, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(4, 30, 38, 4, 1); for (const x of [6, 39]) { sh.rect(x, 9, 2, 21, 2); sh.line(x, 9, x - 3, 4, 2, 2); sh.line(x + 1, 9, x + 4, 4, 2, 2); }
  render(img, sh, { 1: box(Hh, 3, { tone: (x) => ((x - 4) % 9 === 8 ? -1 : 0) }), 2: box(I, 3, { hi: 1 }) });
  for (let x = 8; x < 38; x++) { img.px(x, 29, E.flame[(x >> 1) % 3 === 0 ? 1 : 0]); if ((x >> 1) % 2 && x > 11 && x < 34) img.px(x, 28, E.flame[0]); }
  { const s = new Shape(W, H); s.rect(10, 26, 26, 3, 1); s.rect(14, 24, 18, 2, 1); render(img, s, { 1: cylH(Wd, 1) }); }
  { const s = new Shape(W, H); s.ell(22, 11, 10, 6.5, 1); s.rect(1, 8, 44, 2, 2); s.rect(44, 8, 2, 7, 2); s.rect(42, 14, 4, 2, 3); s.rect(31, 7, 4, 2, 4);
    render(img, s, { 1: ball(Bz, 2, { tone: (x, y) => ((x * 2 + y) % 9 === 0 ? -1 : 0) }), 2: box(I, 4, { hi: 1 }), 3: box(Wd, 4), 4: box(Bn, 2, { hi: 1 }) }); }
  for (const x of [17, 27]) for (let y = 7; y < 16; y++) if (img.get(x, y) !== I[5] && img.get(x, y) !== I[4]) img.px(x, y, Rg[1]);   // the twine that ties it
  return { img: done(img), flames: [[16, 28], [30, 28]] };
}
// a boar's head on a pewter platter on a little table: bristled crown, the ear up, the tusk, an apple in its jaws
function boarHead() {
  const W = 36, H = 38, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(2, 21, 32, 3, 1); sh.rect(4, 24, 28, 3, 2); sh.rect(5, 27, 3, 11, 3); sh.rect(28, 27, 3, 11, 3);
  render(img, sh, { 1: box(Wd, 4, { hi: 1 }), 2: box(Wd, 2), 3: cyl(Wd, 3, { tone: (x, y) => (y === 31 ? -1 : 0) }) });
  { const s = new Shape(W, H); s.ell(18, 20, 15, 2.5, 1); render(img, s, { 1: box(I, 3, { hi: 1 }) }); }
  leaf(img, 5, 18, 0); leaf(img, 31, 18, 1);
  { const s = new Shape(W, H); s.poly([[7, 20], [6, 11], [9, 6], [14, 4], [19, 5], [25, 9], [30, 12], [31, 14], [31, 19], [27, 20]], 1); s.poly([[12, 6], [14, 0], [18, 5]], 2); s.rect(30, 13, 3, 5, 3);
    render(img, s, { 1: ball(Z.boot, 2, { tone: (x, y) => (y < 8 && x > 9 && x < 21 ? -1 : 0) }), 2: box(Z.boot, 3, { hi: 1 }), 3: box(Z.fleshC, 2, { hi: 1, rt: 1 }) }); }
  for (let y = 7; y < 20; y++) { img.px(7, y, Z.boot[1]); img.px(8, y, y % 3 ? Z.boot[2] : Z.boot[1]); }        // the cut of the neck
  img.px(19, 9, Ea[0]); img.px(20, 9, Ea[0]); img.px(20, 8, Z.boot[4]); img.px(31, 15, Ea[0]); img.px(31, 16, Ea[0]);
  stamp(img, ['..X', '.Xx', 'Xx.', 'x..'], { X: Bn[3], x: Bn[2] }, 25, 13);                                         // the tusk
  sphere(img, 30, 19, 2.6, CP, 1); img.px(30, 16, Wd[2]);
  return done(img);
}
