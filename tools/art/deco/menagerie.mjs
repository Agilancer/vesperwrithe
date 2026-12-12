// The Menagerie's props: where the castle's beasts are kept, fed, broken and mounted. The tileset's rough stone,
// trodden earth, straw, black iron and old oak (tools/art/tiles.mjs TH.menagerie); the light from the upper right.
import { Img } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { decoPack } from './_kit.mjs';
import { prop, Shape, render, ol, stamp, idx, chainV, chainS, rope, barrel, sack, straw, bone, skullS, lumps, box } from './_craft.mjs';

const St = E.stone, Ea = E.earth, G = E.gold, I = E.iron, Wd = E.wood, B = [Z.bone[0], Z.bone[0], Z.bone[1], Z.bone[2]], M = Z.gut, OL = St[0];
const EYE = [E.glassG[3], E.glassG[4]];
const eyes = (img, x, y, gap = 5) => { for (const dx of [0, gap]) { img.px(x + dx, y, EYE[1]); img.px(x + dx + 1, y, EYE[0]); } };

// a beast's travelling cage: an oak frame, iron bars, straw, and two eyes in the dark
function kennel() {
  const w = 46, h = 34, img = new Img(w, h), sh = new Shape(w, h);
  for (let y = 4; y < 29; y++) for (let x = 4; x < w - 4; x++) img.px(x, y, y > 24 ? Ea[1] : Ea[0]);
  straw(img, 5, w - 5, 28, 4, G); eyes(img, 15, 14, 6);
  sh.rect(0, 2, 4, 32, 1); sh.rect(w - 4, 2, 4, 32, 1); sh.rect(0, 0, w, 4, 2); sh.rect(0, 29, w, 5, 2);
  for (let x = 7; x < w - 5; x += 5) sh.rect(x, 4, 2, 25, 3); sh.rect(4, 15, w - 8, 2, 4);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box', hi: 1, tone: (x) => (x % 11 === 0 ? -1 : 0) }, 3: { R: I, b: 2, mode: 'cyl' }, 4: { R: I, b: 3, mode: 'box', hi: 1 } });
  for (const x of [1, w - 3]) for (const y of [5, 30]) img.px(x, y, I[4]);
  return ol(img, OL);
}
// a bale of straw bound with twine
function bale() {
  const w = 28, h = 17, img = new Img(w, h + 2);
  for (let y = 2; y < h + 2; y++) for (let x = 0; x < w; x++) { const yy = y - 2; let t = 1; if (yy === 0) t = 3; else if (yy < 3) t = 2; if (x >= w - 2) t += 1; if (x === 0) t -= 1; if (yy >= h - 2) t -= 1;
    if (yy > 2 && (x + (yy % 4) * 3) % 9 < 3 && yy % 2 === 0) t -= 1; img.px(x, y, idx(G, t)); }
  for (const bx of [7, 19]) for (let y = 2; y < h + 2; y++) { img.px(bx, y, Wd[y === 2 ? 4 : 2]); img.px(bx + 1, y, Wd[y === 2 ? 3 : 1]); }
  for (const [x, y, d] of [[3, 1, 1], [12, 1, -1], [24, 1, 1], [26, 3, 1]]) { img.px(x, y, G[3]); img.px(x + d, y - 1, G[4]); }
  return ol(img, OL);
}
// a water bucket, its ladle
function bucket() {
  const img = new Img(18, 20); barrel(img, 8, 20, 12, 11, Wd, I, { hoops: [11, 17], lid: 1 });
  for (let x = 3; x < 13; x++) img.px(x, 9, E.water[x > 9 ? 3 : 2]);
  const sh = new Shape(18, 20); sh.ring(8, 9, 5, 6.2, 1, -Math.PI, 0); render(img, sh, { 1: { R: I, b: 2, mode: 'flat' } });
  for (let k = 0; k < 7; k++) { img.px(11 + k * 0.6 | 0, 9 - k, Wd[4]); } img.px(15, 2, Wd[3]); img.px(16, 2, Wd[3]);
  return ol(img, OL);
}
// a hay fork and a broom left against the wall
function tools() {
  const w = 24, h = 54, img = new Img(w, h), sh = new Shape(w, h);
  sh.line(4, 53, 13, 10, 1, 2); sh.line(18, 53, 15, 12, 2, 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: Wd, b: 2, mode: 'cyl' } });
  const t = new Shape(w, h); t.rect(10, 9, 8, 2, 1); for (const x of [10, 13, 16]) t.rect(x, 1, 2, 9, 1); render(img, t, { 1: { R: I, b: 3, mode: 'box', hi: 1 } });
  for (let j = 0; j < 12; j++) { const hw = 2 + j * 0.45; for (let i = -Math.round(hw); i <= Math.round(hw); i++) img.px(18 + Math.round(j * -0.25) + i, 42 + j, idx(G, 2 + (i > 1 ? 1 : 0) - (j > 9 ? 1 : 0) - ((i + j) % 3 === 0 && i < 0 ? 1 : 0))); }
  for (let i = -2; i <= 2; i++) img.px(17 + i, 42, Wd[1]);
  return ol(img, OL);
}
// the keeper's block: a stump, a cleaver bitten into it, a haunch for the cats
function block() {
  const w = 32, h = 28, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(5, 12, 22, 16, 1); sh.ell(16, 12, 11, 3, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl', tone: (x, y, i) => (i % 5 === 2 ? -1 : 0) }, 2: { R: Wd, b: 4, mode: 'flat', tone: (x, y) => (Math.round(Math.hypot((x - 16) / 3.5, y - 12)) % 2 ? 0 : -1) } });
  const m = new Shape(w, h); m.ell(9, 8, 6, 4, 1); render(img, m, { 1: { R: M, b: 1, mode: 'ball' } }); bone(img, 2, 6, 4, 5, B);
  for (let x = 6; x < 12; x++) img.px(x, 6, M[3]);
  const c = new Shape(w, h); c.poly([[18, 3], [27, 1], [28, 9], [19, 11]], 1); c.rect(27, 3, 4, 2, 2); render(img, c, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box', hi: 1 } });
  for (let x = 19; x < 28; x++) img.px(x, Math.round(10.5 - (x - 19) * 0.15), I[5]);
  return ol(img, OL);
}
// sacks of feed, one slumped on the others
function sacks() {
  const img = new Img(36, 30); sack(img, 9, 30, 17, 19, Z.ragB); sack(img, 26, 30, 17, 17, Z.ragB, { b: 1 }); sack(img, 18, 15, 14, 14, Z.ragB);
  stamp(img, ['.a..', 'abab', 'babbb'], { a: G[3], b: G[2] }, 31, 27); return ol(img, OL);
}
// a cage torn open from inside, its door hanging by one hinge
function brokenCage() {
  const w = 52, h = 60, img = new Img(w, h), sh = new Shape(w, h);
  for (let y = 14; y < 54; y++) for (let x = 6; x < 40; x++) img.px(x, y, St[0]);
  straw(img, 7, 39, 53, 4, G);
  sh.rect(4, 54, 38, 6, 2); sh.rect(4, 10, 38, 4, 2); sh.poly([[4, 10], [12, 4], [34, 4], [42, 10]], 2); sh.rect(21, 1, 4, 3, 2);
  for (const x of [5, 11, 35, 39]) sh.rect(x, 14, 2, 40, 1);
  sh.curve([[17, 14], [12, 32], [17, 54]], 1, 2); sh.curve([[23, 14], [28, 30], [21, 46]], 1, 2); sh.curve([[29, 14], [33, 34], [29, 54]], 1, 2); sh.rect(21, 46, 2, 1, 1);
  sh.rect(4, 32, 6, 2, 2); sh.rect(34, 32, 8, 2, 2);
  for (let k = 0; k < 7; k++) sh.line(42 + k * 1.3, 24 + k * 0.4, 42 + k * 1.3, 52 + k * 0.6, 3, 1); sh.line(42, 24, 50, 27, 3, 2); sh.line(42, 52, 50, 56, 3, 2);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: I, b: 2, mode: 'flat', tone: (x) => (x % 2 ? 1 : 0) } });
  for (const [x, y] of [[13, 26], [26, 22]]) { img.px(x, y, B[3]); img.px(x + 1, y + 1, B[2]); }
  return ol(img, OL);
}
// what was left of a meal
function bones() {
  const img = new Img(40, 14); bone(img, 3, 10, 18, 7, B); bone(img, 12, 12, 27, 11, B); bone(img, 22, 9, 35, 12, B); bone(img, 8, 5, 16, 11, B);
  skullS(img, 27, 6, B); for (let x = 1; x < 39; x++) if (!(img.get(x, 13) >>> 24) && x % 7 > 2) img.px(x, 13, G[1]);
  return ol(img, OL);
}
// a horned skull, something the size of an ox
function hornSkull() {
  const w = 40, h = 26, img = new Img(w, h), sh = new Shape(w, h);
  sh.ell(15, 16, 8, 7, 1); sh.poly([[19, 11], [34, 17], [34, 22], [17, 23]], 1); sh.rect(9, 21, 10, 4, 1);
  const hn = new Shape(w, h); hn.curve([[12, 11], [1, 6], [2, 16]], 1, 4); hn.curve([[2, 16], [5, 21], [8, 17]], 1, 3); hn.curve([[17, 10], [22, 2], [29, 3]], 2, 3);
  render(img, hn, { 1: { R: B, b: 1, mode: 'box', hi: 1, tone: (x, y) => ((x + y) % 4 === 0 ? -1 : 0) }, 2: { R: B, b: 0, mode: 'box', hi: 1 } });
  render(img, sh, { 1: { R: B, b: 1, mode: 'ball' } });
  stamp(img, ['.dd.', 'dddd', '.dd.'], { d: E.deep[0] }, 18, 13); stamp(img, ['d.d.d.d', '.c.c.c.'], { d: B[0], c: B[2] }, 25, 22);
  for (let x = 28; x < 34; x++) img.px(x, 18, B[0]); img.px(32, 16, E.deep[0]); img.px(33, 16, E.deep[0]);
  return ol(img, OL);
}
// a hawk on its perch, hooded, its jess tied to the post
function perch() {
  const w = 26, h = 54, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(12, 24, 2, 26, 1); sh.rect(3, 23, 20, 2, 2); sh.poly([[5, 54], [21, 54], [17, 50], [9, 50]], 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: Wd, b: 3, mode: 'box' } });
  const b = new Shape(w, h); b.poly([[8, 18], [13, 22], [10, 36], [6, 35]], 2); b.ell(12, 15, 6, 9, 1); b.poly([[7, 10], [12, 9], [6, 22]], 5); b.ell(15, 6, 4, 4, 3); b.poly([[18, 6], [21, 7], [19, 10]], 4);
  render(img, b, { 1: { R: Wd, b: 3, mode: 'ball' }, 2: { R: Wd, b: 2, mode: 'box', hi: 0, tone: (x, y) => (y % 3 === 0 ? -1 : 0) }, 3: { R: E.carpet, b: 1, mode: 'ball' }, 4: { R: G, b: 3, mode: 'flat' }, 5: { R: Wd, b: 1, mode: 'box', hi: 1 } });
  for (const [x, y] of [[14, 12], [16, 15], [13, 17], [15, 19]]) { img.px(x, y, E.wax[1]); img.px(x + 1, y, E.wax[0]); }
  img.px(15, 1, G[3]); img.px(16, 1, G[4]); img.px(15, 2, G[2]);
  for (let x = 10; x < 17; x += 3) { img.px(x, 23, I[4]); img.px(x + 1, 23, I[3]); }
  rope(img, 12, 24, 13, 34, Ea, 4, 2);
  return ol(img, OL);
}
// an egg of some great bird in its nest of straw
function nest() {
  const w = 32, h = 26, img = new Img(w, h), sh = new Shape(w, h);
  sh.ell(16, 12, 8, 11, 1); render(img, sh, { 1: { R: B, b: 0, mode: 'ball' } });
  for (const [x, y] of [[12, 6], [19, 9], [14, 14], [20, 16], [11, 18]]) stamp(img, ['ab', 'b.'], { a: Ea[3], b: Ea[4] }, x, y);
  for (let x = 1; x < w - 1; x++) { const k = (x - 1) / (w - 2), hh = Math.round(9 - Math.abs(k - 0.5) * 8); for (let j = 0; j < hh; j++) img.px(x, h - 1 - j, idx(G, (j === hh - 1 ? 3 : 1 + ((x + j * 2) % 5 < 2 ? 1 : 0)) + (k > 0.6 && j > hh - 3 ? 1 : 0) - (j < 2 ? 1 : 0))); }
  for (const [x, y, d] of [[2, 16, -1], [6, 17, -1], [27, 16, 1], [30, 18, 1]]) { img.px(x, y, G[3]); img.px(x + d, y - 1, G[2]); }
  return ol(img, OL);
}
// a slop barrel, its lid off, a shank bone in it
function slop() {
  const img = new Img(22, 30); barrel(img, 11, 30, 18, 22, Wd, I, { lid: 1 }); for (let x = 4; x < 18; x++) img.px(x, 8, M[x % 5 < 2 ? 0 : 1]);
  bone(img, 13, 2, 16, 7, B); return ol(img, OL);
}
// a tamer's whips on their hooks: one coiled, one let hang
function whips() {
  const w = 34, h = 36, img = new Img(w, h);
  for (const x of [9, 25]) { img.px(x, 1, I[4]); img.px(x + 1, 1, I[3]); img.px(x, 2, I[2]); img.px(x + 1, 3, I[2]); img.px(x + 1, 4, I[3]); }
  const sh = new Shape(w, h); for (const [cx, oy, r] of [[8, 13, 8], [10, 14, 7], [9, 13, 6]]) sh.ring(cx, oy, r - 1.6, r, 1); sh.rect(8, 2, 3, 5, 1);
  sh.line(9, 21, 7, 33, 2, 3); sh.line(25, 4, 25, 18, 2, 3); sh.curve([[25, 18], [23, 28], [30, 33]], 1, 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'flat', tone: (x, y) => (x > 12 || y < 8 ? 1 : x < 5 || y > 19 ? -1 : 0) }, 2: { R: Ea, b: 4, mode: 'cyl' } });
  for (const [x, y] of [[6, 33], [25, 18]]) { img.px(x, y, G[3]); img.px(x + 1, y, G[2]); }
  return ol(img, OL);
}
// a boar's head on an oak shield
function boar() {
  const w = 34, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.poly([[2, 2], [16, 2], [16, 20], [9, 28], [2, 20]], 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' } });
  const hd = new Shape(w, h); hd.poly([[8, 6], [18, 4], [30, 13], [32, 18], [28, 21], [14, 22], [8, 18]], 1); hd.poly([[12, 5], [15, 0], [18, 6]], 2); hd.rect(29, 14, 4, 5, 3);
  render(img, hd, { 1: { R: Ea, b: 3, mode: 'ball' }, 2: { R: Ea, b: 2, mode: 'box' }, 3: { R: Ea, b: 4, mode: 'box' } });
  for (let k = 0; k < 6; k++) { img.px(10 + k * 2, 6 - (k > 2 ? 1 : 0), Ea[5]); } img.px(21, 10, E.deep[0]); img.px(22, 10, G[4]);
  stamp(img, ['..ab', '.ab.', 'ab..', 'b...'], { a: B[3], b: B[2] }, 25, 16); img.px(31, 16, E.deep[0]);
  return ol(img, OL);
}
// antlers on a skull cap, nailed to a board
function antlers() {
  const w = 44, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.poly([[16, 18], [28, 18], [26, 29], [18, 29]], 3); render(img, sh, { 3: { R: Wd, b: 3, mode: 'box' } });
  const a = new Shape(w, h);
  for (const s of [-1, 1]) { const X = (v) => 22 + s * v; a.curve([[X(3), 19], [X(12), 16], [X(18), 2]], 1, 2); a.line(X(10), 16, X(9), 7, 1, 2); a.line(X(15), 9, X(20), 5, 1, 2); a.line(X(13), 13, X(19), 12, 1, 1); }
  a.ell(22, 21, 5, 4, 2);
  render(img, a, { 1: { R: B, b: 0, mode: 'box', hi: 1 }, 2: { R: B, b: 1, mode: 'ball' } });
  return ol(img, OL);
}
// collars, a muzzle and a lead on the keeper's peg rail
function collars() {
  const w = 40, h = 26, img = new Img(w, h);
  box(img, 0, 0, w, 3, Wd, 3); for (const x of [6, 20, 33]) { img.px(x, 3, Wd[2]); img.px(x + 1, 3, Wd[3]); }
  const sh = new Shape(w, h); sh.ring(7, 11, 4.5, 6.5, 1); sh.ring(21, 12, 4, 5.5, 2); sh.rect(17, 12, 9, 1, 2); sh.rect(21, 7, 1, 11, 2);
  render(img, sh, { 1: { R: Ea, b: 3, mode: 'flat', tone: (x) => (x > 8 ? 1 : 0) }, 2: { R: Ea, b: 2, mode: 'flat', tone: (x) => (x > 22 ? 1 : 0) } });
  for (const [x, y] of [[2, 11], [12, 11], [7, 5], [7, 17], [4, 7], [10, 15]]) img.px(x, y, I[5]);
  chainS(img, 33, 4, 31, 22, I, 0); chainS(img, 34, 4, 37, 18, I, 0); img.px(31, 23, I[4]); img.px(32, 23, I[3]);
  return ol(img, OL);
}
// a striped pelt stretched on a frame of poles to dry
function pelt() {
  const w = 42, h = 40, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(0, 0, 42, 2, 1); sh.rect(0, 38, 42, 2, 1); sh.rect(0, 0, 2, 40, 1); sh.rect(40, 0, 2, 40, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box', hi: 1 } });
  const p = new Shape(w, h); p.poly([[14, 8], [28, 8], [33, 4], [34, 9], [30, 14], [30, 26], [34, 32], [31, 35], [27, 30], [15, 30], [11, 35], [8, 32], [12, 26], [12, 14], [8, 9], [9, 4]], 1); p.ell(21, 7, 4, 4, 1); p.poly([[20, 30], [22, 30], [23, 37], [21, 36]], 1);
  render(img, p, { 1: { R: E.bronze, b: 4, mode: 'flat', tone: (x, y) => { const dx = Math.abs(x - 21), k = Math.floor((y + 60 - dx * 0.55) / 5), s = x < 21 ? 0 : 3, f = (y + 60 - dx * 0.55) % 5; return f < 1.6 && dx > 2 + ((k + s) % 3) && dx < 7 + ((k * 7 + s) % 4) * 2 ? -3 : dx < 2 ? -1 : x > 26 ? 1 : 0; } } });
  for (const [a, b, c, d] of [[2, 2, 9, 5], [39, 2, 33, 5], [2, 37, 11, 34], [39, 37, 31, 34]]) rope(img, a, b, c, d, Wd, 3);
  return ol(img, OL);
}
// a torch in an iron bracket
function torch() {
  const w = 14, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(5, 20, 4, 8, 1); sh.rect(3, 26, 8, 2, 1); sh.line(7, 22, 7, 14, 2, 2); sh.poly([[4, 8], [10, 8], [9, 14], [5, 14]], 3);
  render(img, sh, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'cyl' }, 3: { R: Ea, b: 1, mode: 'box', hi: 1, tone: (x, y) => (y % 2 ? -1 : 0) } });
  for (const x of [4, 9]) { img.px(x, 21, I[1]); }
  return { img: ol(img, OL), flame: [[7, 8]] };
}
// a ring bolt in the wall, a chain gone slack from it
function ring() {
  const w = 20, h = 34, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(7, 0, 6, 5, 1); sh.ring(10, 8, 3, 5, 2); render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 3, mode: 'box' } });
  chainS(img, 9, 12, 15, 26, I, 4); chainS(img, 15, 26, 11, 32, I, 0); chainS(img, 11, 12, 5, 30, I, 2);
  return ol(img, OL);
}
// a meat hook on a chain, a haunch on it
function haunch() {
  const w = 18, h = 86, img = new Img(w, h); chainV(img, 9, 0, 56, I);
  const sh = new Shape(w, h); sh.ring(9, 60, 2, 3.6, 1, -Math.PI * 0.2, Math.PI * 1.05); sh.rect(8, 56, 2, 3, 1); render(img, sh, { 1: { R: I, b: 3, mode: 'box', hi: 1 } });
  const m = new Shape(w, h); m.ell(9, 76, 7, 9, 1); m.poly([[6, 66], [12, 66], [16, 74], [2, 74]], 1); m.rect(7, 61, 4, 5, 2); render(img, m, { 1: { R: M, b: 0, mode: 'ball' }, 2: { R: B, b: 1, mode: 'cyl' } });
  for (let y = 68; y < 82; y++) { img.px(13 + Math.round(Math.sin((y - 68) / 14 * Math.PI) * 2), y, M[2]); } for (let x = 6; x < 12; x++) img.px(x, 66, B[2]);
  return ol(img, OL);
}
// a pulley block for the cages, its rope and hook
function pulley() {
  const w = 22, h = 96, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(9, 0, 4, 4, 1); sh.rect(5, 4, 12, 14, 2); sh.ell(11, 11, 4, 4, 3);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: I, b: 3, mode: 'ball' } });
  rope(img, 7, 18, 7, 70, G, 2); rope(img, 15, 18, 15, 86, G, 2);
  const k = new Shape(w, h); k.ring(15, 91, 2.5, 4.2, 1, -Math.PI * 0.1, Math.PI * 1.1); k.rect(14, 85, 3, 3, 1); render(img, k, { 1: { R: I, b: 3, mode: 'box', hi: 1 } });
  for (let j = 0; j < 4; j++) img.px(7, 70 + j, G[1 + (j % 2)]); img.px(6, 73, G[1]); img.px(8, 74, G[1]);
  return ol(img, OL);
}
// chains from the vault, a hook on each
function hooks() {
  const w = 26, h = 110, img = new Img(w, h);
  for (const [x, l] of [[5, 64], [13, 96], [21, 44]]) { chainV(img, x, 0, l, I); const s = new Shape(w, h); s.ring(x, l + 5, 2, 3.6, 1, -Math.PI * 0.15, Math.PI * 1.05); s.rect(x - 1, l, 2, 3, 1); render(img, s, { 1: { R: I, b: 3, mode: 'box', hi: 1 } }); }
  return ol(img, OL);
}
// straw kicked out over the floor
const strawFront = () => { const img = new Img(44, 8); straw(img, 0, 22, 7, 4, G); straw(img, 18, 44, 7, 3, G); for (const [x, y] of [[8, 1], [30, 2]]) { img.px(x, y, G[3]); img.px(x + 1, y, G[2]); } return ol(img, OL); };
// a chain lying where it was dropped
const chainFront = () => { const img = new Img(28, 8), L = [I[1], I[2], I[3], I[4], I[5], I[5]]; chainS(img, 1, 6, 12, 6, L, -2); chainS(img, 12, 6, 26, 5, L, 1); chainS(img, 20, 6, 15, 3, L, -1); return ol(img, OL); };
// meat thrown in, gnawed to the bone
const gnawed = () => { const img = new Img(24, 10); lumps(img, [[8, 6, 5, 3]], M, 1); bone(img, 12, 6, 21, 8, B); skullS(img, 1, 5, B); return ol(img, OL); };

export const bake = () => decoPack([
  prop('kennel', 'floor', kennel, { weight: 2 }),
  prop('bale', 'floor', bale, { weight: 3 }),
  prop('bucket', 'floor', bucket, { weight: 2 }),
  prop('tools', 'floor', tools),
  prop('block', 'floor', block),
  prop('sacks', 'floor', sacks, { weight: 2 }),
  prop('brokenCage', 'floor', brokenCage),
  prop('bones', 'floor', bones, { weight: 2 }),
  prop('hornSkull', 'floor', hornSkull),
  prop('perch', 'floor', perch),
  prop('nest', 'floor', nest, { weight: 0.5 }),
  prop('slop', 'floor', slop),
  prop('whips', 'wall', whips, { weight: 2, lift: [2, 5] }),
  prop('boar', 'wall', boar, { lift: [4, 9] }),
  prop('antlers', 'wall', antlers, { lift: [5, 10] }),
  prop('collars', 'wall', collars, { lift: [2, 5] }),
  prop('pelt', 'wall', pelt, { lift: [3, 8] }),
  prop('torch', 'wall', torch, { weight: 2, lift: [3, 6] }),
  prop('ring', 'wall', ring, { weight: 2, lift: [2, 6] }),
  prop('haunch', 'ceil', haunch, { weight: 2 }),
  prop('pulley', 'ceil', pulley),
  prop('hooks', 'ceil', hooks, { weight: 2 }),
  prop('strawFront', 'floor', strawFront, { layer: 'front', weight: 3 }),
  prop('chainFront', 'floor', chainFront, { layer: 'front' }),
  prop('gnawed', 'floor', gnawed, { layer: 'front' }),
], { density: { floor: 20, wall: 10, ceil: 4, front: 3 } });
