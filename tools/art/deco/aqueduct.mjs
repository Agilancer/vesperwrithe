// The Drowned Aqueduct's props: the working gear of the castle's waterworks, and what the damp has done to it. Sluice
// gates and pumps, standpipes and gauging staves, a mooring bollard and a punt up on trestles, eel traps and nets,
// reeds and moss, a fallen river-god; grates, leaking pipes and lamps on the walls; lime drips and roots in the vault.
// Grey stone (E.stone), moss (E.grass), water and glass, iron and its rust, oak. One light, upper right, as the tileset.
import { decoPack } from './_kit.mjs';
import { MORE } from './_aqueduct_more.mjs';
import { Img, Shape, render, outline, stamp, sphere, chainV, cord, planks, idx, E, Z, HP, leaf } from './_brush.mjs';

const St = E.stone, Gr = E.grass, W = E.water, GL = E.glass, I = E.iron, Wd = E.wood, Ea = E.earth, Bk = E.bark, Bz = E.bronze, Rs = HP.rust, OL = St[0];
const VG = [E.verdigris[0], HP.verdigris[0], E.verdigris[2], HP.verdigris[1], HP.verdigris[2]];
const done = (img) => outline(img, OL);
// moss along the lit top of whatever is drawn in the box x0..x1, y0..y1: a two-row cap where the light falls
const moss = (img, x0, x1, y0, y1, rows = 2, every = 1) => { for (let x = x0; x <= x1; x++) { if ((x - x0) % every) continue; for (let y = y0; y <= y1; y++) if (img.a(x, y)) { for (let j = 0; j < rows; j++) if (img.a(x, y + j)) img.px(x, y + j, Gr[j === 0 ? 4 : 2]); break; } } };
// a drip: a two-pixel bead of water
const drip = (img, x, y) => { img.px(x, y, GL[3]); img.px(x, y + 1, GL[4]); };

// a sluice gate: oak boards in a stone frame, lifted on a toothed iron rack by a crank
function sluiceGate() {
  const img = new Img(36, 42), sh = new Shape(36, 42); sh.rect(1, 8, 6, 34, 1); sh.rect(29, 8, 6, 34, 1); sh.rect(0, 5, 36, 4, 2); sh.rect(16, 0, 3, 17, 3); sh.rect(21, 1, 6, 6, 4);
  render(img, sh, { 1: { R: St, b: 3, mode: 'box' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: I, b: 2, mode: 'box' }, 4: { R: I, b: 3, mode: 'box' } });
  planks(img, 7, 16, 22, 24, Wd, 2, { bh: 5, vert: true, seed: 4 }); for (const y of [19, 33]) for (let x = 7; x < 29; x++) img.px(x, y, I[x % 6 === 2 ? 3 : 2]);
  for (let y = 1; y < 16; y += 3) img.px(19, y, I[4]); for (let y = 36; y < 42; y++) for (let x = 7; x < 29; x++) img.px(x, y, y === 36 ? GL[3] : W[y > 39 ? 0 : 1]);
  img.px(26, 7, I[4]); img.px(27, 8, I[4]); img.px(27, 9, I[3]);   // the crank handle off the gear box
  for (let y = 24; y < 40; y++) { if (y % 7 < 4) img.px(1, y, St[2]); if (y % 9 < 5) img.px(29, y, St[2]); }
  moss(img, 1, 6, 8, 12); moss(img, 29, 34, 8, 12, 2, 2); return done(img);
}
// a hand pump: an iron barrel, its long handle up, a bucket under the spout and the last of the water running
function pump() {
  const img = new Img(28, 40), sh = new Shape(28, 40); sh.turn(8, [[6, 3], [8, 4], [32, 4], [35, 6], [40, 6]], 1); sh.ell(8, 5, 3, 2, 1); sh.line(8, 6, 1, 0, 2, 2);
  sh.rect(11, 14, 9, 3, 3); sh.rect(18, 14, 3, 5, 3); sh.turn(20, [[31, 5], [40, 4]], 4);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: I, b: 3, mode: 'box' }, 4: { R: Wd, b: 2, mode: 'cyl' } });
  for (const y of [32, 37]) for (let x = 16; x < 25; x++) if (img.a(x, y)) img.px(x, y, I[2]); for (let x = 16; x < 24; x++) img.px(x, 31, x % 3 ? GL[3] : GL[4]);
  for (let y = 19; y < 31; y++) img.px(19 + (y % 4 < 2 ? 0 : 0), y, y % 3 ? GL[3] : GL[4]); for (const [x, y] of [[4, 20], [5, 21], [11, 27], [12, 28]]) img.px(x, y, Rs[1]);
  return done(img);
}
// an iron mooring bollard, a hawser hitched round it and trailing off
function bollard() {
  const img = new Img(20, 18), sh = new Shape(20, 18); sh.turn(8, [[0, 5], [3, 6], [4, 4], [13, 4], [15, 6], [18, 6]], 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' } }); for (const [x, y] of [[5, 8], [6, 9], [6, 14]]) img.px(x, y, Rs[1]);
  for (let y = 6; y < 11; y += 2) for (let x = 4; x < 12; x++) img.px(x, y + ((x >> 1) % 2), Ea[x > 8 ? 4 : 3]); cord(img, 12, 9, 19, 17, Ea, 3, 1); return done(img);
}
// eel traps of withy: one lying with its mouth to us, one stood on end
function eelTraps() {
  const img = new Img(36, 24), sh = new Shape(36, 24); sh.poly([[3, 6], [22, 10], [24, 13], [22, 16], [3, 21]], 1); sh.ell(4, 13, 3, 8, 2); sh.poly([[25, 24], [34, 24], [32, 2], [27, 2]], 3);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cylH', tone: (i, y) => (y % 3 === 0 ? -1 : 0) }, 2: { R: Wd, b: 1, mode: 'flat' }, 3: { R: Wd, b: 2, mode: 'cyl', tone: (i) => (i % 3 === 0 ? -1 : 0) } });
  for (const x of [7, 12, 17, 21]) for (let y = 0; y < 24; y++) if (sh.get(x, y) === 1) img.px(x, y, Wd[y < 13 ? 4 : 3]);
  for (const y of [4, 9, 14, 19]) for (let x = 25; x < 35; x++) if (sh.get(x, y) === 3) img.px(x, y, Wd[x > 29 ? 4 : 3]);
  for (let y = 7; y < 20; y++) for (let x = 2; x < 7; x++) if (sh.get(x, y) === 2) img.px(x, y, (x === 2 || y === 7 || y === 19) ? Wd[3] : E.deep[1]); return done(img);
}
// a rain-barrel gone green, brim-full, moss climbing its staves
function mossyBarrel() {
  const img = new Img(22, 26), sh = new Shape(22, 26); sh.turn(11, [[2, 8], [7, 10], [19, 10], [26, 8]], 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl', tone: (i) => (i % 4 === 3 ? -1 : 0) } }); for (const y of [5, 13, 22]) for (let x = 0; x < 22; x++) if (img.a(x, y)) img.px(x, y, I[x > 13 ? 3 : 2]);
  for (let x = 4; x < 18; x++) { img.px(x, 2, x > 12 ? GL[3] : W[2]); img.px(x, 3, W[1]); } for (let x = 3; x < 19; x++) img.px(x, 1, Wd[x > 12 ? 4 : 3]);
  for (const [x, y0, len] of [[2, 6, 12], [3, 6, 8], [5, 13, 6], [18, 6, 5], [8, 20, 5], [9, 21, 4]]) for (let j = 0; j < len; j++) img.px(x, y0 + j, Gr[j < 2 ? 3 : 2]); return done(img);
}
// a fallen boulder with a cap of moss and a smaller stone at its foot
function mossRock() {
  const img = new Img(34, 18), sh = new Shape(34, 18); sh.ell(14, 10, 13, 8, 1); sh.ell(28, 13, 5, 5, 2); sh.rect(1, 16, 32, 2, 1);
  render(img, sh, { 1: { R: St, b: 3, mode: 'ball' }, 2: { R: St, b: 2, mode: 'ball' } }); moss(img, 4, 26, 0, 12, 3); moss(img, 25, 31, 6, 14, 2);
  for (const [x, y] of [[10, 9], [11, 10], [12, 10], [18, 12]]) img.px(x, y, St[1]); return done(img);
}
// a clump of reeds and bulrushes where the channel has silted
function reeds() {
  const img = new Img(26, 40), sh = new Shape(26, 40);
  for (const [x0, x1, top, p] of [[6, 3, 8, 1], [10, 9, 2, 1], [13, 15, 6, 2], [17, 21, 12, 2], [9, 5, 16, 2], [15, 12, 0, 1]]) sh.curve([[x0, 40], [(x0 + x1) / 2, (40 + top) / 2], [x1, top]], p, 1);
  for (const [a, b, c] of [[[4, 40], [1, 28], [0, 20]], [[18, 40], [23, 30], [25, 24]], [[12, 40], [16, 26], [20, 18]]]) sh.curve([a, b, c], 3, 1);
  render(img, sh, { 1: { R: Gr, b: 3, mode: 'flat' }, 2: { R: Gr, b: 2, mode: 'flat' }, 3: { R: Gr, b: 4, mode: 'flat' } });
  for (const [x, y] of [[9, 4], [15, 2], [20, 13]]) { for (let j = 0; j < 6; j++) { img.px(x, y + j, Ea[2]); img.px(x + 1, y + j, Ea[j < 2 ? 4 : 3]); } }
  for (let x = 0; x < 26; x++) if (x % 3) img.px(x, 39, GL[x > 16 ? 4 : 3]); return done(img);
}
// a barge anchor, rusted, set upright on its crown against the wall
function anchor() {
  const img = new Img(28, 36), sh = new Shape(28, 36); sh.rect(13, 6, 3, 24, 1); sh.rect(6, 9, 16, 2, 2); sh.ring(14, 4, 1.5, 3.6, 2);
  sh.ring(14, 22, 8.5, 11.5, 1, 0.15, Math.PI - 0.15); sh.poly([[1, 22], [5, 18], [6, 26]], 1); sh.poly([[27, 22], [23, 18], [22, 26]], 1); sh.rect(5, 34, 18, 2, 3);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box', tone: (x, y) => ((x * 3 + y * 5) % 11 === 0 ? -1 : 0) }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: St, b: 2, mode: 'box' } });
  for (const [x, y, n] of [[13, 14, 4], [7, 28, 2], [20, 28, 2], [8, 10, 3]]) for (let j = 0; j < n; j++) img.px(x + (j % 2), y + (j >> 1), Rs[1 + (j % 2)]); return done(img);
}
// a net drying on its pole, corks along the hem
function netPole() {
  const img = new Img(28, 48), sh = new Shape(28, 48); sh.rect(3, 0, 3, 48, 1); sh.rect(1, 44, 7, 4, 2); sh.rect(5, 2, 22, 2, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: St, b: 3, mode: 'box' } });
  const hem = (x) => 22 + Math.round(Math.sin((x - 6) / 19 * Math.PI) * 9);
  for (let x = 6; x < 26; x++) for (let y = 4; y <= hem(x); y++) if ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0) img.px(x, y, Ea[x > 20 ? 5 : 4]);
  for (let x = 7; x < 25; x += 4) { const y = hem(x) + 1; img.px(x, y, Wd[4]); img.px(x + 1, y, Wd[3]); img.px(x, y + 1, Wd[2]); img.px(x + 1, y + 1, Wd[2]); } return done(img);
}
// the head of a river god, fallen from some fountain and settled to the chin, moss in his hair
function riverGod() {
  const img = new Img(42, 30), sh = new Shape(42, 30); sh.ell(21, 16, 16, 15, 1); sh.rect(5, 26, 32, 4, 1);
  render(img, sh, { 1: { R: St, b: 3, mode: 'ball' } });
  for (const [x, y] of [[12, 5], [16, 3], [21, 2], [26, 3], [30, 5], [9, 9], [33, 9]]) { img.px(x, y, St[1]); img.px(x + 1, y + 1, St[1]); img.px(x - 1, y + 1, St[5]); }
  stamp(img, ['bbbbb...bbbbb', 'keek.....keek', '.kk.......kk.'], { b: St[5], k: St[0], e: St[2] }, 14, 11);
  stamp(img, ['nN', 'nN', 'nN', 'nN', 'nN', 'kNk'], { n: St[3], N: St[5], k: St[1] }, 20, 13);
  stamp(img, ['.kkkkkkk.', 'k.......k'], { k: St[1] }, 17, 20); for (let x = 9; x < 34; x += 3) for (let y = 23; y < 30; y++) if ((y + x) % 4) img.px(x + (y % 3 === 0 ? 1 : 0), y, St[2]);
  moss(img, 8, 34, 0, 8, 3); for (let y = 9; y < 14; y++) img.px(6, y, Gr[2]); for (let x = 13; x < 18; x++) img.px(x, 1, Gr[3]);
  for (let x = 1; x < 41; x++) if (x % 4) img.px(x, 29, GL[x > 30 ? 4 : 3]); return done(img);
}
// a standpipe up out of the floor with its stop-cock, dripping into a stone trough
function standpipe() {
  const img = new Img(24, 32), sh = new Shape(24, 32); sh.rect(3, 8, 4, 22, 1); sh.rect(1, 28, 8, 4, 2); sh.rect(3, 5, 14, 4, 1); sh.rect(14, 5, 4, 9, 1); sh.rect(13, 13, 6, 2, 2);
  sh.rect(2, 14, 6, 3, 2); sh.rect(0, 11, 2, 2, 3); sh.rect(11, 24, 13, 8, 4);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: Bz, b: 3, mode: 'box' }, 4: { R: St, b: 3, mode: 'box' } });
  img.px(1, 13, Bz[2]); img.px(0, 13, Bz[3]); drip(img, 16, 17); drip(img, 16, 21); for (let x = 12; x < 23; x++) img.px(x, 25, x % 4 ? W[2] : GL[3]);
  for (const [x, y] of [[4, 18], [4, 19], [5, 24], [15, 7]]) img.px(x, y, Rs[1]); moss(img, 11, 23, 24, 26, 1, 3); return done(img);
}
// a punt turned keel-up on two trestles, out of the water for tarring
function skiff() {
  const img = new Img(62, 24), sh = new Shape(62, 24); sh.poly([[1, 5], [61, 5], [56, 13], [6, 13]], 1); sh.rect(4, 3, 54, 2, 2);
  for (const x of [12, 48]) { sh.line(x - 4, 23, x + 3, 13, 3, 2); sh.line(x + 4, 23, x - 3, 13, 3, 2); sh.rect(x - 6, 13, 12, 2, 4); }
  render(img, sh, { 1: { R: Wd, b: 1, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: Wd, b: 2, mode: 'box' }, 4: { R: Wd, b: 3, mode: 'box' } });
  for (const y of [8, 11]) for (let x = 4; x < 58; x++) if (sh.get(x, y) === 1) img.px(x, y, Wd[0]); for (let x = 10; x < 54; x++) if ((x >> 2) % 3 === 0) img.px(x, 6, Wd[3]);
  for (const x of [20, 34, 44]) { img.px(x, 9, I[3]); img.px(x + 1, 9, I[2]); } return done(img);
}
// a gauging staff: an oak post marked off in notches, the old high water stained green on it, a bronze float
function levelPost() {
  const img = new Img(14, 52), sh = new Shape(14, 52); sh.rect(4, 0, 6, 48, 1); sh.rect(2, 46, 10, 6, 2); sh.rect(3, 0, 8, 2, 3);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: St, b: 3, mode: 'box' }, 3: { R: I, b: 3, mode: 'box' } });
  for (let y = 4; y < 46; y += 4) { const long = (y / 4) % 3 === 0; for (let x = 4; x < (long ? 9 : 7); x++) img.px(x, y, Wd[0]); }
  for (let y = 30; y < 46; y++) for (let x = 4; x < 10; x++) if (img.get(x, y) !== Wd[0]) img.px(x, y, Gr[y < 32 ? 3 : x > 7 ? 2 : 1]);
  const f = new Shape(14, 52); f.rect(9, 20, 4, 4, 1); render(img, f, { 1: { R: Bz, b: 3, mode: 'box' } }); img.px(13, 21, Bz[1]); return done(img);
}
// a cresset on an iron pole: the signal fire for the barges coming up the dark
function cresset() {
  const img = new Img(18, 50), sh = new Shape(18, 50); sh.rect(8, 10, 2, 38, 1); sh.rect(5, 46, 8, 4, 2); sh.poly([[2, 3], [16, 3], [13, 10], [5, 10]], 3);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: St, b: 3, mode: 'box' }, 3: { R: I, b: 2, mode: 'box' } });
  for (let x = 3; x < 16; x += 3) for (let y = 4; y < 10; y++) if (img.a(x, y)) img.px(x, y, I[0]); for (let x = 4; x < 15; x++) img.px(x, 3, E.flame[x % 3 ? 2 : 3]);
  return { img: done(img), flames: [[7, 3], [11, 3]] };
}

// a small square drain in the wall, its grate bled rust down the stone, a trickle out of it
function wallGrate() {
  const img = new Img(22, 30), sh = new Shape(22, 30); sh.rect(0, 0, 22, 20, 1); sh.rect(3, 3, 16, 14, 2);
  render(img, sh, { 1: { R: St, b: 4, mode: 'box' }, 2: { R: W, b: 0, mode: 'flat' } });
  for (let x = 4; x < 19; x += 3) for (let y = 3; y < 17; y++) img.px(x, y, I[y < 5 ? 3 : 2]); for (let x = 3; x < 19; x++) { img.px(x, 9, I[3]); img.px(x, 16, W[1]); }
  for (const [x, len] of [[6, 7], [7, 4], [13, 9], [14, 5]]) for (let j = 0; j < len; j++) img.px(x, 20 + j, Rs[j < 2 ? 2 : 1]);
  for (let y = 17; y < 30; y++) img.px(10 + (y > 22 ? 0 : 0), y, y % 3 ? GL[3] : GL[4]); return done(img);
}
// a run of iron pipe along the wall on its clamps, one joint weeping
function leakPipe() {
  const img = new Img(50, 16), sh = new Shape(50, 16); sh.rect(0, 2, 50, 5, 1); for (const x of [7, 24, 41]) sh.rect(x, 0, 3, 9, 2); for (const x of [15, 33]) sh.rect(x, 8, 2, 4, 3);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cylH' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: I, b: 1, mode: 'box' } });
  for (const [x, y] of [[26, 9], [27, 10], [30, 4], [31, 5], [12, 6]]) img.px(x, y, Rs[1]); drip(img, 25, 10); drip(img, 25, 14); for (let x = 24; x < 28; x++) img.px(x, 9, GL[3]); return done(img);
}
// moss and a fern rooted in a weeping joint
function mossPatch() {
  const img = new Img(26, 22); for (const [x, y, w] of [[2, 6, 18], [4, 7, 14], [6, 8, 6], [14, 8, 8], [16, 9, 4]]) for (let i = 0; i < w; i++) img.px(x + i, y, Gr[y === 6 ? 4 : y === 7 ? 3 : 2]);
  const sh = new Shape(26, 22); sh.curve([[10, 7], [6, 3], [1, 1]], 1, 1); sh.curve([[12, 7], [16, 2], [22, 0]], 1, 1); sh.curve([[12, 8], [18, 12], [24, 18]], 1, 1); render(img, sh, { 1: { R: Gr, b: 3, mode: 'flat' } });
  for (const [x, y, k] of [[4, 2, 0], [7, 4, 1], [18, 2, 2], [15, 4, 0], [20, 15, 1], [16, 11, 3]]) leaf(img, x, y, k, Gr, E.leaf, 3);
  for (const [x, len] of [[5, 8], [9, 12], [15, 6]]) for (let j = 0; j < len; j++) img.px(x, 9 + j, Gr[j % 3 ? 1 : 2]); drip(img, 9, 20); return done(img);
}
// a bronze tablet of the waterworks, its waves gone green
function plaque() {
  const img = new Img(30, 22), sh = new Shape(30, 22); sh.rect(0, 0, 30, 22, 1); sh.rect(3, 3, 24, 16, 2);
  render(img, sh, { 1: { R: Bz, b: 3, mode: 'box' }, 2: { R: Bz, b: 2, mode: 'flat' } });
  for (const y of [7, 11, 15]) for (let x = 5; x < 25; x++) { const w = (x + (y >> 2)) % 6; img.px(x, y + (w < 3 ? 0 : 1), Bz[0]); img.px(x, y + (w < 3 ? 1 : 0) + 1, Bz[4]); }
  for (const [x, y0, len] of [[4, 19, 3], [12, 20, 2], [22, 19, 3], [27, 6, 8], [28, 8, 6]]) for (let j = 0; j < len; j++) img.px(x, y0 + j, VG[j < 2 ? 3 : 2]);
  for (const [x, y] of [[1, 1], [27, 1], [1, 19], [27, 19]]) { img.px(x, y, Bz[5]); img.px(x + 1, y, Bz[4]); } return done(img);
}
// an oil lamp on an iron bracket
function lampBracket() {
  const img = new Img(18, 28), sh = new Shape(18, 28); sh.rect(1, 6, 3, 20, 1); sh.line(3, 22, 12, 13, 2, 2); sh.rect(3, 12, 11, 2, 2); sh.turn(11, [[7, 3], [9, 5], [12, 4], [13, 2]], 3);
  render(img, sh, { 1: { R: St, b: 4, mode: 'box' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: Bz, b: 3, mode: 'cyl' } }); img.px(15, 7, Bz[2]); img.px(16, 7, Bz[3]);
  return { img: done(img), flames: [[16, 7]] };
}
// a mooring ring set in a stone boss, a rope's end still through it
function mooringRing() {
  const img = new Img(16, 30), sh = new Shape(16, 30); sh.ell(8, 5, 6, 5, 1); sh.ring(8, 11, 3.5, 6, 2, -0.2, Math.PI + 0.2); sh.rect(6, 4, 4, 4, 3);
  render(img, sh, { 1: { R: St, b: 4, mode: 'ball' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: I, b: 2, mode: 'box' } }); cord(img, 8, 17, 7, 29, Ea, 4, 0); cord(img, 10, 17, 12, 25, Ea, 3, 0);
  for (const [x, y] of [[3, 14], [4, 15], [12, 15]]) img.px(x, y, Rs[1]); return done(img);
}

// lime drips grown down from the vault, beads of water at their tips
function stalactites() {
  const img = new Img(30, 28), sh = new Shape(30, 28);
  for (const [x, w, len, p] of [[2, 4, 12, 1], [7, 6, 24, 2], [14, 4, 15, 1], [19, 5, 20, 2], [25, 4, 9, 1]]) sh.poly([[x, 0], [x + w, 0], [x + w / 2 + 0.5, len]], p);
  sh.rect(0, 0, 30, 3, 3); render(img, sh, { 1: { R: St, b: 3, mode: 'cyl' }, 2: { R: St, b: 4, mode: 'cyl' }, 3: { R: St, b: 3, mode: 'box' } });
  for (const [x, y] of [[10, 25], [21, 21], [16, 16]]) drip(img, x, y); return done(img);
}
// roots of something growing up in the light, through the vault
function roots() {
  const img = new Img(36, 42), sh = new Shape(36, 42); sh.ell(18, 1, 14, 4, 1);
  for (const [pts, w] of [[[[16, 2], [12, 14], [14, 26], [9, 40]], 3], [[[20, 2], [24, 12], [22, 22], [27, 32]], 2], [[[13, 12], [6, 18], [3, 28]], 2], [[[23, 14], [31, 18], [33, 26]], 1], [[[14, 26], [18, 33], [17, 38]], 1]]) sh.curve(pts, 2, w);
  render(img, sh, { 1: { R: Ea, b: 2, mode: 'ball' }, 2: { R: Bk, b: 2, mode: 'cyl' } }); for (const [x, y] of [[8, 3], [26, 2], [18, 4]]) leaf(img, x, y, x % 3, Gr, E.leaf, 2); return done(img);
}
// an open bronze lamp of three nozzles on a chain, burning
function chainLamp() {
  const img = new Img(24, 36), sh = new Shape(24, 36); sh.poly([[3, 28], [21, 28], [17, 33], [7, 33]], 1); sh.rect(1, 27, 4, 2, 2); sh.rect(19, 27, 4, 2, 2); sh.rect(10, 26, 4, 2, 2); sh.ell(12, 34, 2, 2, 2);
  chainV(img, 12, 0, 18); render(img, sh, { 1: { R: Bz, b: 2, mode: 'cylH' }, 2: { R: Bz, b: 3, mode: 'box' } });
  cord(img, 12, 18, 4, 27, I, 2); cord(img, 12, 18, 20, 27, I, 2); for (let x = 7; x < 18; x += 3) img.px(x, 30, VG[2]);
  return { img: done(img), flames: [[2, 27], [12, 26], [21, 27]] };
}

// water-weed in a puddle along the front of the walk
function weeds() {
  const img = new Img(30, 10); for (let x = 0; x < 30; x++) if (x > 1 && x < 28) img.px(x, 9, x % 5 === 0 ? GL[4] : GL[3]);
  const sh = new Shape(30, 10); for (const [x0, x1, t] of [[4, 2, 2], [6, 8, 0], [9, 12, 3], [18, 16, 1], [20, 23, 2], [24, 27, 5]]) sh.curve([[x0, 9], [(x0 + x1) / 2, (9 + t) / 2], [x1, t]], x0 % 2 ? 1 : 2, 1);
  render(img, sh, { 1: { R: Gr, b: 2, mode: 'flat' }, 2: { R: Gr, b: 3, mode: 'flat' } }); return done(img);
}
// mossy pebbles washed up
function pebbles() {
  const img = new Img(28, 8); for (const [x, r] of [[5, 3], [12, 2], [19, 3.5], [25, 2]]) sphere(img, x, 8 - r, r, St, 3);
  moss(img, 2, 8, 0, 7, 1); moss(img, 16, 22, 0, 7, 1); return done(img);
}

export const bake = () => decoPack([
  { k: 'sluiceGate', at: 'floor', paint: sluiceGate, weight: 0.6 },
  { k: 'pump', at: 'floor', paint: pump, weight: 0.8 },
  { k: 'bollard', at: 'floor', paint: bollard, weight: 1.3 },
  { k: 'eelTraps', at: 'floor', paint: eelTraps },
  { k: 'mossyBarrel', at: 'floor', paint: mossyBarrel, weight: 1.3 },
  { k: 'mossRock', at: 'floor', paint: mossRock, weight: 1.6 },
  { k: 'reeds', at: 'floor', paint: reeds, weight: 1.8 },
  { k: 'anchor', at: 'floor', paint: anchor, weight: 0.5 },
  { k: 'netPole', at: 'floor', paint: netPole, weight: 0.7 },
  { k: 'riverGod', at: 'floor', paint: riverGod, weight: 0.4 },
  { k: 'standpipe', at: 'floor', paint: standpipe, weight: 0.9 },
  { k: 'skiff', at: 'floor', paint: skiff, weight: 0.4 },
  { k: 'levelPost', at: 'floor', paint: levelPost, weight: 0.7 },
  { k: 'cresset', at: 'floor', paint: cresset, weight: 0.8 },
  { k: 'wallGrate', at: 'wall', paint: wallGrate, lift: [1, 3] },
  { k: 'leakPipe', at: 'wall', paint: leakPipe, lift: [2, 5] },
  { k: 'mossPatch', at: 'wall', paint: mossPatch, lift: [2, 6], weight: 1.5 },
  { k: 'plaque', at: 'wall', paint: plaque, lift: [3, 5], weight: 0.6 },
  { k: 'lampBracket', at: 'wall', paint: lampBracket, lift: [3, 4], weight: 0.9 },
  { k: 'mooringRing', at: 'wall', paint: mooringRing, lift: [1, 2], weight: 0.8 },
  { k: 'stalactites', at: 'ceil', paint: stalactites, weight: 1.5 },
  { k: 'roots', at: 'ceil', paint: roots },
  { k: 'chainLamp', at: 'ceil', paint: chainLamp, weight: 0.7 },
  { k: 'weeds', at: 'floor', layer: 'front', paint: weeds, weight: 1.4 },
  { k: 'pebbles', at: 'floor', layer: 'front', paint: pebbles },
  ...MORE,
], { density: { floor: 13, wall: 6, ceil: 3, front: 5 } });
