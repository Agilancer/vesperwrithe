// Still more of the Ossuary Catacombs (tools/art/deco/ossuary.mjs takes this list in after MORE): thirty pieces for
// the back of the room and thirty for the front layer. The Bone Colossus sleeps below, so some of what lies about is
// his: a skull as big as a cart, a thigh bone longer than a man, a jaw hung up as a trophy, his likeness cut in a
// panel. The rest is the charnel-house at work: a throne and a cross built of bones, a sarcophagus, a bone-pit, the
// register of the dead on its lectern, the sexton's bench, tools, ladder and clock; lights of every kind; and on the
// flags, what the living dropped and what the dead left. Bone, grave dirt, slate, oak, black iron, bronze and shroud,
// as the tileset; one light, upper right; selective outline in the deep dark.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, skull, bone, bellG, idx, E, Z, hash, over } from './_brush.mjs';

const Lf = () => E.leaf;
const B = Z.bone, Dt = Z.dirt, D = E.deep, Wd = E.wood, I = E.iron, Sh = Z.shroud, St = E.stone, Ea = E.earth, Gr = E.grass, Bz = E.bronze, Go = E.gold, Wx = E.wax, Fl = E.flame, Gl = E.glass, Bl = E.blood, Hm = Z.helm, Ru = Z.rust, OL = D[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), flat = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o }), ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
// a long bone standing: two wide, a knuckle at each end
const boneV = (img, x, y, len, b = 1) => { for (let j = 0; j < len; j++) { img.px(x, y + j, idx(B, b)); img.px(x + 1, y + j, idx(B, b + 1)); } for (const ey of [y - 1, y + len]) { img.px(x - 1, ey, idx(B, b)); img.px(x, ey, idx(B, b + 1)); img.px(x + 1, ey, idx(B, b + 1)); img.px(x + 2, ey, idx(B, b + 1)); } };
// a long bone lying: two tall, a knuckle at each end
const boneH = (img, x, y, len, b = 1) => { for (let i = 0; i < len; i++) { img.px(x + i, y, idx(B, b + 1)); img.px(x + i, y + 1, idx(B, b)); } for (const ex of [x - 1, x + len]) { img.px(ex, y - 1, idx(B, b + 1)); img.px(ex, y, idx(B, b + 1)); img.px(ex, y + 1, idx(B, b)); img.px(ex, y + 2, idx(B, b - 1)); } };
// a heap of grave dirt under something, banded, a few lumps of two
const heap = (img, cx, yb, rx, ry, b = 2) => { const sh = new Shape(img.w, img.h); sh.ell(cx, yb, rx, ry, 1); render(img, sh, { 1: ball(Dt, b) }); for (let y = Math.ceil(yb); y < img.h; y++) for (let x = 0; x < img.w; x++) if (sh.get(x, y)) img.px(x, y, 0); };
// a run of 1 px pixels along a line (for cut lines and cracks, never as specks)
const seg = (img, x0, y0, x1, y1, c) => { const m = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let k = 0; k <= m; k++) img.px(Math.round(x0 + (x1 - x0) * k / m), Math.round(y0 + (y1 - y0) * k / m), c); };

// ================================================================ the back of the room: on the floor
// a throne the charnel-masons built of bones: thigh bones for its posts and legs, ribs across its back, a skull on
// every post and a great one at the crest; an old shroud-purple cushion on its oak seat
function boneThrone() {
  const img = new Img(38, 54), sh = new Shape(38, 54);
  sh.rect(8, 10, 22, 22, 1);                                                                                          // the cloth behind the ribs
  sh.rect(3, 32, 32, 4, 2); sh.rect(5, 29, 28, 3, 3);                                                                 // the oak seat, the cushion on it
  render(img, sh, { 1: flat(Sh, 0, { tone: (x) => (x > 25 ? 1 : 0) }), 2: box(Wd, 3), 3: cylH(Sh, 1) });
  for (const y of [14, 19, 24]) boneH(img, 9, y, 20, y === 14 ? 2 : 1);                                               // ribs across the back
  boneV(img, 5, 6, 26, 1); boneV(img, 31, 6, 26, 2);                                                                 // the back posts
  skull(img, 3, 0, B, 1, 0); skull(img, 29, 0, B, 2, 0); skull(img, 14, 1, B, 2, 1);                                 // a skull on each post, a great one at the crest
  boneH(img, 0, 25, 6, 1); boneH(img, 32, 25, 5, 2); boneV(img, 1, 27, 6, 0); boneV(img, 35, 27, 6, 1);              // the arms and what holds them
  boneV(img, 6, 37, 15, 0); boneV(img, 30, 37, 15, 1); boneV(img, 12, 37, 14, 1); boneV(img, 24, 37, 14, 1);         // four legs
  boneH(img, 8, 45, 22, 0);                                                                                           // a stretcher between them
  for (let x = 6; x < 32; x++) img.px(x, 36, Wd[1]);
  return done(img);
}
// a sarcophagus of slate on lion's feet, the house's bell cut in its side; the lid slid back and a dark gap left
function sarcophagus() {
  const img = new Img(60, 34), sh = new Shape(60, 34);
  sh.rect(5, 12, 48, 18, 1); sh.rect(3, 10, 52, 3, 2);                                                               // the chest and its moulding
  for (const x of [4, 46]) sh.poly([[x, 30], [x + 1, 27], [x + 9, 27], [x + 10, 30], [x + 10, 34], [x, 34]], 3);      // the feet
  sh.poly([[12, 5], [59, 3], [59, 9], [12, 10]], 4);                                                                 // the lid, slid east
  render(img, sh, { 1: box(St, 3, { hi: 1 }), 2: box(St, 4), 3: box(St, 3, { hi: 1 }), 4: box(St, 4, { hi: 2, lo: 2 }) });
  for (let x = 4; x < 12; x++) { img.px(x, 9, D[0]); img.px(x, 8, x < 6 ? 0 : D[1]); }                              // the dark under where the lid was
  for (let x = 5; x < 12; x++) img.px(x, 8, D[1]);
  for (const x of [5, 47]) for (let i = 0; i < 9; i += 3) { img.px(x + i, 33, St[1]); img.px(x + i, 32, St[1]); }    // the claws parted
  for (let y = 15; y < 27; y++) for (let x = 9; x < 50; x++) { const e = y === 15 || x === 9; if (y === 15 || y === 26 || x === 9 || x === 49) img.px(x, y, e ? St[1] : St[5]); }   // a sunk panel
  bellG(img, 29, 16, St, 5); for (let y = 16; y < 26; y++) for (let x = 25; x < 34; x++) if (img.get(x, y) === St[6]) img.px(x, y, St[6]);
  for (let x = 14; x < 22; x++) img.px(x, 21, St[2]); for (let x = 37; x < 45; x++) img.px(x, 21, St[2]);           // the lines either side of it
  return done(img);
}
// a skull as big as a cart, sunk to its teeth in the earth: one of the Colossus's, or one like it; its crown broken in
function giantSkull() {
  const img = new Img(64, 46), sh = new Shape(64, 46);
  sh.ell(32, 21, 27, 19, 1); sh.rect(14, 28, 36, 6, 1);                                                              // the cranium, the upper jaw
  sh.poly([[9, 15], [15, 5], [23, 8], [21, 13], [16, 18]], 0);                                                       // the break in its crown
  render(img, sh, { 1: ball(B, 0) });
  { const h = new Shape(64, 46); h.poly([[11, 15], [16, 7], [21, 9], [19, 13], [15, 17]], 1); render(img, h, { 1: flat(D, 1, { tone: (x, y) => (y > 13 ? -1 : 0) }) }); }   // the dark inside
  for (const [x, y] of [[15, 6], [16, 6], [17, 6], [22, 8], [22, 9], [23, 9]]) img.px(x, y, B[2]);                    // the lit edge of the break
  for (const cx of [21, 43]) { const e = new Shape(64, 46); e.ell(cx, 22, 7.5, 6.5, 1); render(img, e, { 1: flat(D, 0, { tone: (x, y) => (y > 24 && x > cx ? 1 : 0) }) }); }   // the eyes
  for (let y = 16; y < 28; y++) { img.px(28 + Math.round((y - 16) / 6), y, idx(B, 0)); }
  stamp(img, ['..kk..', '.kkkk.', 'kkkkkk', '.kkkk.', '..kk..'], { k: D[0] }, 29, 25);                               // the nose, a heart turned over
  for (let x = 16; x < 48; x++) { const t = (x - 16) % 4; for (let y = 33; y < 39; y++) img.px(x, y, t === 3 ? D[1] : y === 33 ? B[2] : B[t === 2 || y > 36 ? 0 : 1]); }   // the teeth
  seg(img, 38, 3, 41, 9, B[0]); seg(img, 41, 9, 40, 13, B[0]); seg(img, 52, 14, 55, 20, B[0]);                       // cracks
  heap(img, 32, 43, 31, 5, 2); heap(img, 7, 46, 8, 5, 1); heap(img, 57, 46, 8, 5, 2);
  return done(img);
}
// a thigh bone longer than a man, propped on a stone; a man's skull by it to show how big
function colossusFemur() {
  const img = new Img(76, 26), sh = new Shape(76, 26);
  sh.rect(52, 16, 18, 10, 2);                                                                                         // the stone it rests on
  sh.poly([[10, 13], [64, 6], [65, 11], [11, 18]], 1);                                                                // the shaft, rising east
  sh.ell(7, 15, 6, 6, 1); sh.ell(5, 21, 4, 4, 1);                                                                     // its knee: two knobs
  sh.ell(68, 6, 5, 5, 1); sh.ell(73, 2.5, 3, 2.5, 1); sh.ell(63, 12, 3, 3, 1);                                        // the head and its neck, the lesser knob
  render(img, sh, { 1: cylH(B, 1), 2: box(St, 3) });
  for (let x = 14; x < 60; x++) { const y = Math.round(16 - (x - 10) * 0.13); if (x % 9 < 6) img.px(x, y, B[0]); }  // the line along its back
  for (let x = 5; x < 9; x++) img.px(x, 19, B[0]);
  skull(img, 30, 18, B, 2, 0);
  for (let x = 0; x < 76; x++) if (x < 26 || x > 40) { img.px(x, 25, Dt[x % 7 < 4 ? 2 : 1]); if (x > 2 && x < 18) img.px(x, 24, Dt[2]); }
  return done(img);
}
// the sexton's bench: a skull set out to be cleaned, his mallet and brush, a bowl of lime; his saw hung from its edge
function boneBench() {
  const img = new Img(52, 32), sh = new Shape(52, 32);
  sh.rect(1, 13, 50, 4, 1); for (const x of [4, 44]) sh.rect(x, 17, 3, 15, 2); sh.rect(6, 25, 40, 2, 2);
  sh.poly([[30, 13], [32, 9], [41, 9], [43, 13]], 3);                                                                 // the bowl
  sh.rect(16, 9, 10, 4, 4); sh.rect(26, 10, 6, 2, 5);                                                                 // the mallet's head, its haft
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 2), 3: box(Ea, 4, { hi: 1 }), 4: box(Wd, 4), 5: box(Wd, 3) });
  for (let x = 33; x < 41; x++) img.px(x, 9, Wx[x > 37 ? 2 : 1]);                                                     // the lime in it
  skull(img, 5, 4, B, 2, 1);
  for (let x = 12; x < 34; x++) img.px(x, 15, Wd[1]);
  { const s = new Shape(52, 32); s.poly([[11, 17], [27, 17], [27, 20], [12, 23]], 1); s.rect(27, 17, 4, 4, 2); render(img, s, { 1: box(I, 3, { hi: 1 }), 2: box(Wd, 3) });   // the saw
    for (let x = 13; x < 27; x += 2) img.px(x, 21 + Math.round((27 - x) / 8) - 1, I[1]); }
  stamp(img, ['aaaa', 'kkkk', 'k.k.'], { a: Wd[4], k: Wd[1] }, 45, 10);                                               // a stiff brush
  return done(img);
}
// a pit for the bones, kerbed in stone: heaped over its rim with skulls, an iron hoop over it with the cross on top
function bonePit() {
  const img = new Img(42, 46), sh = new Shape(42, 46);
  sh.rect(2, 28, 38, 18, 1); sh.ell(21, 28, 19, 4, 2);                                                               // the kerb, its rim
  render(img, sh, { 1: cyl(St, 3, { hi: 0, tone: (x, y) => ((y - 28) % 6 === 5 ? -1 : 0) }), 2: box(St, 5, { lo: 0 }) });
  for (let y = 29; y < 46; y++) for (let x = 2; x < 40; x++) if ((y - 29) % 6 === 0 && ((x + (((y - 29) / 6) % 2) * 5) % 10 === 0)) for (let j = 0; j < 5; j++) over(img, x, y + j, St[1]);   // its courses
  { const r = new Shape(42, 46); r.ring(21, 26, 15, 17, 1, -Math.PI, 0); r.rect(20, 4, 2, 6, 1); r.rect(17, 6, 8, 2, 1); render(img, r, { 1: box(I, 3, { hi: 1 }) }); }   // the hoop, the cross
  [[6, 21, 1, 0], [13, 18, 2, 1], [24, 19, 2, 0], [31, 22, 1, 0], [19, 22, 1, 0]].forEach(([x, y, b, s]) => skull(img, x, y, B, b, s));
  boneH(img, 6, 27, 10, 1); boneH(img, 25, 26, 12, 2); bone(img, 12, 18, 7, 24, B, 1);
  return done(img);
}
// the register of the dead, open on its lectern: a turned post on three feet, a ribbon hung from the page
function register() {
  const img = new Img(30, 50), sh = new Shape(30, 50);
  sh.turn(15, [[20, 1.5], [22, 1.5], [24, 3], [26, 1.5], [40, 1.5], [42, 3], [44, 2]], 1);
  sh.poly([[4, 49], [13, 43], [17, 43], [26, 49], [22, 50], [15, 46], [8, 50]], 2);
  sh.poly([[3, 15], [27, 15], [25, 20], [5, 20]], 2);                                                                // the desk
  render(img, sh, { 1: cyl(Wd, 3), 2: box(Wd, 3) });
  { const p = new Shape(30, 50); p.poly([[1, 14], [3, 7], [14, 9], [15, 15]], 1); p.poly([[15, 15], [16, 9], [27, 7], [29, 14]], 2); p.rect(1, 14, 28, 2, 3); render(img, p, { 1: box(Wx, 1, { hi: 1, rt: 0 }), 2: box(Wx, 2, { hi: 0, lf: 0 }), 3: box(Bl, 1, { hi: 0 }) }); }   // the two pages fanned, the binding under
  for (let k = 0; k < 3; k++) { seg(img, 5, 9 + k * 2, 12, 10 + k * 2, Wx[0]); seg(img, 18, 10 + k * 2, 25, 9 + k * 2, Wx[0]); }   // lines of names
  for (let y = 9; y < 15; y++) img.px(15, y, Wx[0]);
  for (let y = 16; y < 25; y++) { img.px(19, y, Bl[2]); img.px(20, y, Bl[3]); }                                       // the ribbon
  return done(img);
}
// an hourglass as tall as a child, its sand nearly all run: oak caps, three turned posts
function hourglass() {
  const img = new Img(22, 38), sh = new Shape(22, 38);
  sh.rect(1, 0, 20, 3, 1); sh.rect(1, 35, 20, 3, 1); for (const x of [2, 18]) sh.turn(x + 1, [[3, 1], [8, 1.5], [10, 1], [27, 1], [29, 1.5], [35, 1]], 2);
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Wd, 3) });
  { const g = new Shape(22, 38); g.turn(11, [[3, 5], [8, 6], [13, 4], [18, 1], [20, 1], [25, 4], [30, 6], [35, 5]], 1); render(img, g, { 1: cyl(D, 2, { hi: 0, lo: 0 }) }); }   // the glass
  { const s = new Shape(22, 38); s.turn(11, [[13, 2], [17, 1]], 1); s.rect(10, 18, 2, 10, 2); s.turn(11, [[28, 2], [31, 5], [35, 5]], 1); render(img, s, { 1: cyl(Dt, 3, { hi: 1 }), 2: flat(Dt, 4) }); }   // the sand
  for (let y = 5; y < 10; y++) { img.px(14, y, St[5]); img.px(14, y + 21, St[4]); }
  return done(img);
}
// an angel of slate knelt on its plinth, her face in her hands, the wings folded up behind
function weepingAngel() {
  const img = new Img(38, 62), sh = new Shape(38, 62);
  sh.poly([[18, 30], [21, 12], [27, 3], [32, 2], [35, 8], [35, 26], [32, 42], [25, 48]], 1);                         // the near wing, folded up behind
  sh.ring(15, 15, 5.5, 7, 2);                                                                                         // a ring of stone behind the head
  sh.rect(3, 56, 32, 6, 3); sh.rect(5, 53, 28, 3, 4);                                                                 // the plinth
  sh.poly([[7, 53], [10, 42], [12, 30], [12, 24], [22, 24], [24, 32], [27, 44], [31, 53]], 5);                        // the robe
  sh.ell(14, 19, 4, 4.5, 6);                                                                                          // the head, bowed
  sh.poly([[9, 30], [8, 25], [12, 22], [16, 26], [18, 31], [14, 34]], 7);                                             // the hands, together under the face
  render(img, sh, { 1: box(St, 4, { hi: 2, lf: 0 }), 2: box(St, 3, { hi: 1 }), 3: box(St, 3), 4: box(St, 4), 5: cyl(St, 4, { hi: 1, tone: (x, y) => (y > 36 && (x === 14 || x === 20 || x === 25) ? -1 : 0) }), 6: ball(St, 4), 7: cylH(St, 5) });
  for (let k = 0; k < 4; k++) seg(img, 32 - k * 2, 8 + k * 6, 23 + k, 30 + k * 4, St[3]);                             // the long feathers
  for (let x = 11; x < 18; x++) img.px(x, 15, St[3]); for (let x = 14; x < 18; x++) img.px(x, 16, St[6]);               // the hair parted
  for (let x = 8; x < 30; x++) if (x % 6 !== 0) img.px(x, 58, St[2]);
  return done(img);
}
// a slate needle on its steps, a pyramid at its tip, the bell cut in its face
function obelisk() {
  const img = new Img(24, 68), sh = new Shape(24, 68);
  sh.rect(0, 63, 24, 5, 1); sh.rect(2, 59, 20, 4, 2); sh.rect(4, 55, 16, 4, 1);
  sh.poly([[6, 55], [8, 9], [16, 9], [18, 55]], 3); sh.poly([[8, 9], [12, 2], [16, 9]], 4);
  render(img, sh, { 1: box(St, 3), 2: box(St, 4), 3: box(St, 3, { hi: 0, rt: 2 }), 4: box(St, 4, { hi: 2, lf: 1 }) });
  for (let y = 9; y < 55; y++) { const x1 = Math.round(16 + (y - 9) * 2 / 46); img.px(x1 - 1, y, St[5]); }
  bellG(img, 12, 16, St, 4); for (let y = 30; y < 50; y += 5) for (let x = 9 + Math.round((y - 9) / 23); x < 15 - Math.round((y - 9) / 23) + 1; x++) img.px(x, y, St[1]);
  return done(img);
}
// an iron brazier on three legs, its coals still red, a flame stood up in it
function brazier() {
  const img = new Img(28, 36), sh = new Shape(28, 36);
  sh.poly([[1, 12], [27, 12], [23, 20], [5, 20]], 1); sh.rect(0, 11, 28, 2, 2);
  sh.line(7, 20, 3, 35, 3, 2); sh.line(21, 20, 25, 35, 3, 2); sh.line(14, 20, 14, 33, 3, 2); sh.rect(5, 26, 18, 2, 3);
  render(img, sh, { 1: box(I, 2, { hi: 1, tone: (x, y) => (x % 5 === 0 && y > 13 ? -1 : 0) }), 2: box(I, 3, { hi: 2 }), 3: box(I, 2, { hi: 1 }) });
  for (const [x, y, c] of [[5, 9, 2], [9, 8, 3], [13, 9, 2], [17, 7, 3], [21, 9, 2], [7, 10, 1], [15, 10, 1], [19, 10, 2]]) stamp(img, ['aa', 'kk'], { a: Fl[c], k: Fl[c - 1] }, x, y);   // the coals
  for (const x of [4, 11, 23]) { img.px(x, 10, D[1]); img.px(x + 1, 10, D[1]); }
  return { img: done(img), flames: [[14, 9]] };
}
// a ladder stood against the wall for the high niches, a rag left over a rung
function ladder() {
  const img = new Img(20, 82), sh = new Shape(20, 82);
  sh.line(3, 1, 2, 81, 1, 2); sh.line(16, 1, 17, 81, 1, 2);
  for (let y = 6; y < 80; y += 9) sh.rect(3, y, 14, 2, 2);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 2, { hi: 2 }) });
  for (let y = 14; y < 24; y += 9) {}
  { const r = new Shape(20, 82); r.poly([[6, 33], [13, 33], [14, 42], [12, 40], [10, 44], [8, 39], [6, 41]], 1); render(img, r, { 1: flat(Sh, 1, { tone: (x, y) => (y < 35 ? 2 : x > 11 ? 1 : 0) }) }); }
  img.px(16, 0, Wd[1]);
  return done(img);
}
// a tall candelabrum of iron: three feet, a knopped stem, six arms and a seventh light on the top
function candelabrum() {
  const img = new Img(34, 62), sh = new Shape(34, 62);
  sh.turn(17, [[10, 1], [20, 1], [21, 2.5], [23, 1], [40, 1], [41, 2.5], [43, 1], [55, 1.5], [57, 3]], 1);
  sh.poly([[6, 62], [15, 56], [19, 56], [28, 62], [24, 62], [17, 59], [10, 62]], 2);
  for (const [r, y] of [[14, 24], [9, 18]]) { sh.ring(17, y - r * 0.2, r, r + 1.6, 3, 0, Math.PI); sh.rect(17 - r - 1, y - 8, 2, 7 + Math.round(r * 0.2), 3); sh.rect(17 + r, y - 8, 2, 7 + Math.round(r * 0.2), 3); }
  render(img, sh, { 1: cyl(I, 3), 2: box(I, 3), 3: box(I, 2, { hi: 1, rt: 2 }) });
  const flames = [];
  for (const [x, y, h, lit] of [[2, 15, 6, 1], [30, 15, 5, 0], [7, 9, 7, 0], [25, 9, 6, 1], [16, 9, 8, 1]]) { for (let i = -1; i < 3; i++) img.px(x + i, y + 1, I[4]); const f = candle(img, x, y + 1, h); if (lit) flames.push(f); }
  return { img: done(img), flames };
}

// ================================================================ the back of the room: on the wall
// a clock for the sexton's hours, oak-cased, a skull painted on its face; the bell on its hood, its pendulum stilled
function wallClock() {
  const img = new Img(26, 50), sh = new Shape(26, 50);
  sh.rect(3, 10, 20, 20, 1); sh.poly([[1, 10], [13, 4], [25, 10]], 2); sh.rect(7, 30, 12, 16, 1); sh.poly([[7, 46], [19, 46], [13, 50]], 2);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 4) });
  { const f = new Shape(26, 50); f.ell(13, 20, 8, 8, 1); render(img, f, { 1: ball(Wx, 1) }); }
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, x = Math.round(13 + Math.cos(a) * 6.5 - 0.5), y = Math.round(20 + Math.sin(a) * 6.5 - 0.5); if (k % 3 === 0) { img.px(x, y, Wd[0]); img.px(x + 1, y, Wd[0]); } }
  skull(img, 10, 17, B, 0, 0);
  seg(img, 13, 20, 13, 15, I[0]); seg(img, 13, 20, 17, 21, I[0]);
  bellG(img, 13, 0, Bz, 3);
  for (let y = 32; y < 44; y++) for (let x = 9; x < 17; x++) img.px(x, y, D[x > 14 ? 2 : 1]);                         // the glass of the case
  for (let y = 32; y < 40; y++) img.px(13, y, Bz[3]); sphere(img, 13.5, 40.5, 2.2, Bz, 3);
  return done(img);
}
// an iron cresset on a bracket, burning
function cresset() {
  const img = new Img(18, 30), sh = new Shape(18, 30);
  sh.rect(0, 12, 3, 16, 1); sh.line(2, 26, 9, 16, 2, 2); sh.rect(2, 16, 9, 2, 2);
  for (const x of [5, 9, 13]) sh.line(x, 6, 9 + (x - 9) * 0.4, 16, 3, 1); sh.ring(9, 6, 0, 0, 3); sh.rect(3, 5, 13, 2, 3); sh.rect(5, 13, 9, 2, 3);
  render(img, sh, { 1: box(Dt, 3), 2: box(I, 2, { hi: 1 }), 3: box(I, 3, { hi: 2 }) });
  for (const [x, y, c] of [[6, 3, 3], [9, 2, 4], [12, 3, 3], [7, 7, 2], [10, 8, 2]]) stamp(img, ['aa', 'kk'], { a: Fl[c], k: Fl[c - 1] }, x, y);
  return { img: done(img), flames: [[10, 4]] };
}
// a staple let into the wall, two chains from it, the irons at their ends open; a hand's bones still in one
function shackles() {
  const img = new Img(30, 34), sh = new Shape(30, 34);
  sh.rect(11, 0, 8, 6, 1); sh.ring(15, 6, 2, 4, 2, 0, Math.PI);
  render(img, sh, { 1: box(St, 4), 2: box(I, 3, { hi: 1 }) });
  chainS(img, 12, 9, 5, 22, I, 2); chainS(img, 18, 9, 24, 24, I, 2);
  for (const [cx, cy] of [[5, 26], [24, 28]]) { const c = new Shape(30, 34); c.ring(cx, cy, 2.5, 4.6, 1, -2.4, 2.4); render(img, c, { 1: box(I, 3, { hi: 1 }) }); }
  for (const [x, y] of [[3, 30], [5, 31], [7, 30]]) boneV(img, x, y, 2, 1);
  return done(img);
}
// a hatchment: the lozenge hung up when the head of a house dies, black on the sinister half, the bell and a death's head
function hatchment() {
  const img = new Img(36, 36);
  for (let y = 0; y < 36; y++) for (let x = 0; x < 36; x++) { const d = Math.abs(x + 0.5 - 18) + Math.abs(y + 0.5 - 18); if (d > 18) continue;
    img.px(x, y, d > 15.5 ? Wd[x + y > 34 ? (x > y ? 4 : 2) : x > y ? 3 : 1] : d > 14.5 ? Wd[0] : x < 18 ? D[1] : St[2]); }
  for (let y = 4; y < 32; y++) if (Math.abs(y + 0.5 - 18) < 14) img.px(18, y, Wd[0]);
  bellG(img, 25, 9, Bz, 2); skull(img, 8, 15, B, 1, 0); for (const [x0, x1] of [[6, 16], [16, 6]]) seg(img, x0, 24, x1, 27, B[1]);
  return done(img);
}
// a cross made of thigh bones, a skull at its crossing
function boneCross() {
  const img = new Img(26, 40);
  boneV(img, 12, 1, 17, 1); boneV(img, 12, 20, 18, 1); boneH(img, 1, 12, 23, 2);
  skull(img, 8, 9, B, 2, 1);
  return done(img);
}
// a colossal jaw hung up on iron brackets, a trophy of the deep: a horseshoe of bone and its great teeth
function giantJaw() {
  const img = new Img(58, 34), sh = new Shape(58, 34);
  sh.poly([[1, 19], [4, 18], [43, 18], [44, 8], [45, 2], [49, 9], [51, 9], [52, 4], [55, 2], [57, 5], [55, 10], [55, 24], [52, 30], [42, 32], [12, 32], [4, 30], [1, 26]], 1);   // the body of the jaw, its ramus up at the back
  render(img, sh, { 1: box(B, 1, { hi: 1, rt: 1, lo: 1, tone: (x, y) => (y > 28 ? -1 : 0) }) });
  for (let x = 6; x < 42; x++) if (x % 9 < 6) img.px(x, 24, B[0]);
  for (let y = 12; y < 28; y++) img.px(47, y, B[0]);
  for (let x = 2; x < 43; x++) img.px(x, 18, D[1]);                                                                     // the gum, dark under the teeth
  let x = 3; for (let k = 0; k < 10; k++) { const w = k < 3 ? 2 : 3, h = k < 3 ? 5 : 4; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (j === h - 1 && w === 3 && i === 0) continue; img.px(x + i, 17 - j, j === h - 1 ? B[3] : i === w - 1 ? B[3] : B[2]); } x += w + 1; }   // its teeth
  for (const bx of [14, 34]) { const b = new Shape(58, 34); b.rect(bx, 28, 4, 6, 1); b.rect(bx - 1, 27, 6, 2, 1); render(img, b, { 1: box(I, 2, { hi: 1 }) }); }   // the iron that holds it up
  return done(img);
}
// the masonry broken through, and what was walled up behind it spilling out: a skull, bones and the dirt
function wallBreach() {
  const img = new Img(42, 36), sh = new Shape(42, 36);
  sh.poly([[4, 18], [9, 6], [18, 2], [30, 4], [38, 12], [37, 26], [30, 32], [12, 33], [5, 28]], 1);
  render(img, sh, { 1: flat(D, 0, { tone: (x, y) => (y > 26 ? 1 : 0) }) });
  for (const p of [[[2, 16], [8, 4], [12, 6], [7, 18]], [[16, 0], [30, 2], [28, 6], [17, 4]], [[36, 10], [41, 14], [40, 26], [35, 24]], [[10, 31], [22, 30], [24, 35], [9, 35]]]) { const s = new Shape(42, 36); s.poly(p, 1); render(img, s, { 1: box(Dt, 3) }); }   // broken stones about the hole
  skull(img, 18, 18, B, 2, 1); boneH(img, 8, 27, 12, 1); bone(img, 26, 24, 34, 30, B, 1); boneH(img, 22, 29, 9, 2);
  { const h = new Shape(42, 36); h.ell(20, 36, 16, 5, 1); render(img, h, { 1: ball(Dt, 2) }); }
  return done(img);
}
// a panel cut in slate: the Colossus, a giant of bones with his arms up, and under him a knight with his sword raised
function colossusRelief() {
  const img = new Img(46, 50), sh = new Shape(46, 50);
  sh.rect(0, 0, 46, 50, 1); sh.rect(3, 3, 40, 44, 2);
  render(img, sh, { 1: box(St, 4), 2: flat(St, 2) });
  const R = (x, y, w, h, b = 4) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, St[i === w - 1 || j === 0 ? b + 1 : i === 0 || j === h - 1 ? b - 1 : b]); };
  R(17, 6, 10, 8); for (const x of [19, 23]) { img.px(x, 9, St[1]); img.px(x + 1, 9, St[1]); img.px(x, 10, St[1]); img.px(x + 1, 10, St[1]); } for (let x = 19; x < 26; x += 2) img.px(x, 13, St[2]);   // his skull
  R(21, 14, 2, 18);                                                                                                    // the spine
  for (let k = 0; k < 4; k++) { R(15 + k, 16 + k * 3, 6 - k, 2); R(23, 16 + k * 3, 6 - k, 2); }                         // ribs
  for (const s of [-1, 1]) { const X = (x) => (s < 0 ? 44 - x : x); for (let k = 0; k < 9; k++) R(Math.min(X(28 + k), X(28 + k) ) - (s < 0 ? 1 : 0), 15 - k, 2, 2); for (let k = 0; k < 3; k++) R(X(37 + k) - (s < 0 ? 1 : 0), 4 - k, 2, 2); }   // the arms raised, the hands
  R(17, 31, 10, 3); for (const x of [17, 25]) R(x, 34, 2, 12);                                                          // the hips, the legs
  R(34, 37, 3, 3, 5); R(33, 40, 5, 6, 5); seg(img, 38, 40, 41, 32, St[6]); seg(img, 39, 40, 42, 33, St[4]);            // the knight, his sword up
  return done(img);
}
// a little reliquary on its bracket: a gabled case of gilt bronze, through its glass a hand's bones on a red cushion
function reliquary() {
  const img = new Img(24, 34), sh = new Shape(24, 34);
  sh.rect(3, 9, 18, 16, 1); sh.poly([[1, 10], [12, 2], [23, 10]], 2); sh.rect(2, 25, 20, 3, 2);
  sh.poly([[6, 28], [18, 28], [14, 34], [10, 34]], 3);
  render(img, sh, { 1: box(Bz, 3), 2: box(Bz, 4), 3: box(Dt, 3) });
  for (let y = 11; y < 24; y++) for (let x = 6; x < 18; x++) img.px(x, y, D[x > 15 ? 2 : 1]);
  for (let x = 6; x < 18; x++) for (const y of [21, 22, 23]) img.px(x, y, Bl[y === 21 ? 2 : 1]);
  for (const [x, len] of [[8, 5], [10, 7], [12, 7], [14, 6]]) boneV(img, x, 20 - len, len, 1);
  for (let x = 7; x < 10; x++) img.px(x, 20, B[2]);
  for (let y = 12; y < 16; y++) img.px(16, y, Gl[3]);
  img.px(12, 1, Go[3]); img.px(11, 1, Go[2]); img.px(12, 0, Go[4]); img.px(11, 0, Go[3]);
  return done(img);
}
// the sexton's tools on their pegs: a spade, a pick, a saw, a coil of rope
function toolRack() {
  const img = new Img(46, 40), sh = new Shape(46, 40);
  sh.rect(0, 2, 46, 4, 1);
  sh.rect(5, 6, 2, 22, 2); sh.poly([[2, 27], [10, 27], [10, 36], [6, 39], [2, 36]], 3);                              // the spade
  sh.rect(16, 6, 2, 30, 2); sh.poly([[9, 10], [17, 7], [25, 10], [24, 11], [17, 9], [10, 11]], 3);                    // the pick
  sh.poly([[29, 6], [33, 6], [33, 30], [29, 26]], 3); sh.rect(28, 3, 6, 5, 2);                                       // the saw
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 3), 3: box(I, 3, { hi: 1 }) });
  for (let y = 9; y < 28; y += 2) img.px(33, y, I[1]);
  { const r = new Shape(46, 40); r.ring(41, 15, 2.5, 5.2, 1); render(img, r, { 1: cyl(Ea, 4, { tone: (x, y) => ((x + y) % 3 === 0 ? -1 : 0) }) }); }
  for (const x of [6, 17, 31, 41]) { img.px(x, 3, Wd[0]); img.px(x, 4, Wd[0]); }
  return done(img);
}

// ================================================================ the back of the room: from the vault
// a chandelier of bones, as the charnel-masons hang them: a crown of skulls, arms of thigh bones, a candle on each
function boneChandelier() {
  const img = new Img(54, 44); chainV(img, 27, 0, 7);
  cord(img, 26, 7, 16, 21, [I[1], I[2], I[1]], 0); cord(img, 28, 7, 38, 21, [I[2], I[3], I[2]], 0);
  bone(img, 27, 30, 4, 22, B, 1); bone(img, 27, 30, 50, 22, B, 2); bone(img, 26, 28, 13, 15, B, 1); bone(img, 28, 28, 41, 15, B, 2);   // four arms of thigh bone
  [[16, 1], [23, 2], [30, 2]].forEach(([x, b]) => skull(img, x + 1, 15, B, b, 0));                                   // the crown of skulls on its ring
  const sh = new Shape(54, 44); sh.rect(15, 22, 24, 3, 1); sh.ell(15, 23.5, 1.6, 1.6, 1); sh.ell(39, 23.5, 1.6, 1.6, 1); sh.rect(24, 25, 6, 3, 1);
  render(img, sh, { 1: box(I, 3, { hi: 1 }) });
  skull(img, 23, 28, B, 2, 1);
  const flames = [];
  for (const [x, y] of [[3, 22], [12, 15], [40, 15], [49, 22]]) { stamp(img, ['aAAa', '.aa.'], { a: I[2], A: I[4] }, x - 1, y); flames.push(candle(img, x, y, 5)); }
  return { img: done(img), flames };
}
// a censer let down on its long chain, the bronze lid pierced
function censer() {
  const img = new Img(16, 42); chainV(img, 8, 0, 26);
  const sh = new Shape(16, 42); sh.turn(8, [[26, 1], [28, 3], [31, 5], [34, 6], [36, 6], [38, 5], [40, 2], [41, 1]], 1); sh.rect(2, 34, 12, 1, 2);
  render(img, sh, { 1: cyl(Bz, 3), 2: flat(Bz, 1) });
  for (const [x, y] of [[5, 31], [9, 30], [7, 33], [11, 32]]) { img.px(x, y, D[1]); img.px(x + 1, y, D[1]); }
  return done(img);
}
// a hanging lamp of bronze: three chains to a shallow dish, its spout lit
function oilLamp() {
  const img = new Img(22, 34); chainV(img, 11, 0, 9);
  for (const x of [3, 19]) cord(img, 11, 9, x, 25, [I[2], I[3], I[2]], 0); cord(img, 11, 9, 11, 25, [I[2], I[3], I[2]], 0);
  const sh = new Shape(22, 34); sh.poly([[1, 25], [21, 25], [17, 30], [5, 30]], 1); sh.rect(0, 24, 22, 2, 2); sh.turn(11, [[30, 2], [33, 1]], 1);
  render(img, sh, { 1: box(Bz, 3, { tone: (x, y) => (y === 27 ? -1 : 0) }), 2: box(Bz, 4) });
  for (let x = 21; x < 22; x++) {} img.px(21, 23, Bz[4]); img.px(20, 23, Bz[3]);
  return { img: done(img), flames: [[20, 23]] };
}
// a block and tackle on a beam bolted to the vault, for letting coffins down: two sheaves, the falls, the hook
function pulley() {
  const img = new Img(24, 50), sh = new Shape(24, 50);
  sh.rect(2, 0, 20, 4, 1); sh.rect(10, 4, 4, 4, 2);
  sh.rect(7, 8, 10, 10, 2); sh.ell(12, 13, 4, 4, 3);
  sh.rect(8, 34, 8, 7, 2); sh.ell(12, 37.5, 3, 3, 3); sh.ring(12, 44, 2, 4, 2, -Math.PI * 0.2, Math.PI * 1.1);
  render(img, sh, { 1: box(Wd, 3), 2: box(I, 3, { hi: 1 }), 3: ball(I, 2) });
  for (const x of [8, 15]) cord(img, x, 16, x, 36, Ea, 3); cord(img, 17, 14, 20, 49, Ea, 3);
  return done(img);
}
// a boss where the ribs of the vault meet: a skull cut in it, leaves of stone about
function skullBoss() {
  const img = new Img(24, 22), sh = new Shape(24, 22);
  sh.rect(0, 0, 24, 3, 1); sh.poly([[3, 3], [21, 3], [19, 12], [12, 21], [5, 12]], 2);
  render(img, sh, { 1: box(St, 3), 2: box(St, 3, { hi: 1 }) });
  for (const s of [0, 1]) for (let k = 0; k < 3; k++) { const x = s ? 18 - k * 2 : 4 + k * 2, y = 4 + k * 3; stamp(img, ['ab', 'kb'], { a: St[s ? 5 : 4], b: St[s ? 4 : 3], k: St[1] }, x, y); }
  skull(img, 8, 7, St, 5, 0);
  return done(img);
}
// a black banner hung from the vault for the dead, swallow-tailed, the bell on it; torn
function funeralBanner() {
  const img = new Img(24, 50); cord(img, 3, 0, 3, 4, Ea, 3); cord(img, 20, 0, 20, 4, Ea, 3);
  const sh = new Shape(24, 50); sh.rect(0, 4, 24, 2, 1);
  sh.poly([[2, 6], [22, 6], [22, 46], [17, 40], [13, 49], [12, 38], [7, 44], [2, 40]], 2);
  render(img, sh, { 1: box(Wd, 3), 2: flat(D, 2, { tone: (x, y) => { const u = (x - 2) % 6; return u === 0 ? -1 : u === 4 ? 1 : 0; } }) });
  bellG(img, 12, 14, Bz, 2);
  for (let x = 3; x < 22; x++) { img.px(x, 8, Sh[1]); img.px(x, 33, Sh[1]); }
  return done(img);
}
// a skeleton hung by its wrists in chains from the vault, long left
function chainedSkeleton() {
  const img = new Img(30, 64); chainV(img, 8, 0, 12); chainV(img, 22, 0, 12);
  for (const x of [8, 22]) { const c = new Shape(30, 64); c.rect(x - 2, 12, 5, 3, 1); render(img, c, { 1: box(I, 3, { hi: 1 }) }); }
  bone(img, 9, 15, 12, 25, B, 1); bone(img, 21, 15, 18, 25, B, 2);                                                      // the arms
  skull(img, 11, 18, B, 2, 0);
  for (let y = 25; y < 41; y++) { img.px(14, y, B[y % 3 === 0 ? 0 : 1]); img.px(15, y, B[y % 3 === 0 ? 1 : 2]); }       // the spine
  [4, 5, 5, 4].forEach((hw, k) => { const y = 27 + k * 3; for (let x = 15 - hw; x < 15 + hw; x++) if (x !== 14 && x !== 15) img.px(x, y, B[x > 15 ? 2 : 1]); img.px(15 - hw, y + 1, B[0]); img.px(14 + hw, y + 1, B[1]); });
  stamp(img, ['.bbb..BBB.', 'bbbbbBBBBB', '.bb....BB.'], { b: B[1], B: B[2] }, 10, 41);
  boneV(img, 11, 44, 9, 1); boneV(img, 18, 44, 9, 1); boneV(img, 11, 55, 7, 0); boneV(img, 18, 55, 7, 1);
  return done(img);
}

// ================================================================ the front layer (drawn over the hero): low on the flags
// a rat sat up on the flags, its tail curled behind
function rat() {
  const img = new Img(20, 11), sh = new Shape(20, 11);
  sh.ell(10, 6.5, 5.5, 3.6, 1); sh.poly([[5, 4], [1, 7], [2, 8], [7, 9]], 1); sh.ell(7, 3, 1.6, 1.6, 2);
  render(img, sh, { 1: ball(Ea, 3), 2: ball(Ea, 4) });
  img.px(4, 6, D[0]); img.px(1, 7, Ea[5]);
  for (const x of [6, 12]) { img.px(x, 10, Ea[2]); img.px(x + 1, 10, Ea[2]); }
  for (let x = 15; x < 20; x++) img.px(x, 9 - (x > 17 ? x - 17 : 0), Ea[5]); img.px(19, 6, Ea[5]);
  return done(img);
}
// a pair of boots, one still standing with its owner's shin bones in it, the other fallen
function deadBoots() {
  const img = new Img(30, 20), R = Z.rag, sh = new Shape(30, 20);
  sh.rect(3, 7, 6, 10, 1); sh.poly([[3, 15], [9, 15], [13, 17], [13, 20], [2, 20], [2, 16]], 1); sh.rect(2, 7, 8, 2, 2);   // the standing boot
  sh.poly([[14, 13], [24, 13], [24, 19], [14, 20]], 3); sh.poly([[24, 12], [27, 13], [29, 18], [25, 20], [24, 19]], 3); sh.ell(14, 16.5, 1.5, 3.5, 4);   // the fallen one, its mouth to the west
  render(img, sh, { 1: box(R, 2), 2: box(R, 3), 3: cylH(R, 1), 4: flat(D, 0) });
  boneV(img, 4, 2, 4, 1); boneV(img, 7, 1, 5, 2);
  for (let x = 2; x < 13; x++) img.px(x, 19, R[0]);
  return done(img);
}
// a hand of bones up out of the grave-dirt, reaching
function graveHand() {
  const img = new Img(18, 20);
  boneV(img, 7, 11, 5, 1); boneV(img, 9, 11, 5, 2);                                                                   // the forearm's two bones
  const sh = new Shape(18, 20); sh.rect(6, 8, 6, 4, 1); render(img, sh, { 1: box(B, 1, { hi: 1 }) });                  // the palm
  for (const [x, y, l] of [[5, 4, 5], [7, 1, 7], [9, 0, 8], [11, 2, 6]]) for (let j = 0; j < l; j++) { img.px(x, y + j, B[(j % 3 === 2) ? 1 : 2]); }
  for (let j = 0; j < 3; j++) { img.px(13 + (j > 1 ? 1 : 0), 9 - j, B[2]); }                                         // the thumb
  heap(img, 9, 20, 9, 5, 2);
  return done(img);
}
// a skull with a crown of tarnished bronze still on it
function crownedSkull() {
  const img = new Img(16, 16);
  skull(img, 3, 6, B, 2, 1);
  stamp(img, ['a..a..a..', 'aa.aa.aA.', 'aaaaaaaAA', 'kkkkkkkkk'], { a: Bz[3], A: Bz[4], k: Bz[1] }, 3, 2);
  return done(img);
}
// two sticks lashed in a cross, stood in a mound for someone with no stone
function stickCross() {
  const img = new Img(18, 20), sh = new Shape(18, 20);
  sh.rect(8, 0, 2, 16, 1); sh.rect(3, 4, 12, 2, 1);
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }) });
  for (const [x, y] of [[7, 4], [10, 5], [8, 6], [9, 3]]) img.px(x, y, Ea[4]);
  heap(img, 9, 20, 9, 5, 2);
  return done(img);
}
// the sexton's ring of keys, let fall
function keyRing() {
  const img = new Img(24, 10), sh = new Shape(24, 10);
  sh.ring(5, 6, 2, 3.6, 1);
  sh.rect(8, 6, 9, 2, 2); sh.rect(15, 8, 2, 2, 2); sh.rect(13, 8, 1, 2, 2); sh.ell(20, 7, 3, 2.5, 2); sh.ell(20, 7, 1, 1, 0);   // a long key lying
  sh.line(7, 4, 12, 0, 2, 2); sh.rect(11, 0, 3, 1, 2);                                                                 // a short one standing off the ring
  render(img, sh, { 1: box(I, 3, { hi: 1 }), 2: box(I, 3, { hi: 1 }) });
  return done(img);
}
// an adder along the flags, the zigzag down its back
function adder() {
  const img = new Img(32, 10), y = (x) => Math.round(6 + Math.sin(x / 5) * 1.6);
  for (let x = 4; x < 31; x++) { const w = x > 27 ? 1 : 2, c = y(x); for (let j = 0; j < w + 1; j++) img.px(x, c - 1 + j, j === 0 ? Ea[4] : j === w ? Ea[2] : Ea[3]); if (x % 4 < 2 && x < 28) { img.px(x, c, D[1]); } }
  const sh = new Shape(32, 10); sh.ell(3, 4, 3, 2, 1); render(img, sh, { 1: ball(Ea, 3) }); img.px(2, 3, D[0]);
  img.px(0, 5, Bl[2]);
  return done(img);
}
// pages torn from a book, lying where they fell
function loosePages() {
  const img = new Img(30, 8);
  for (const [pts, b] of [[[[1, 7], [4, 3], [14, 3], [12, 7]], 1], [[[10, 6], [15, 1], [24, 2], [20, 7]], 2], [[[19, 7], [23, 4], [29, 5], [28, 8], [19, 8]], 1]]) { const sh = new Shape(30, 8); sh.poly(pts, 1); render(img, sh, { 1: box(Wx, b, { hi: 1, lo: 1, rt: 0 }) }); }
  seg(img, 5, 5, 10, 5, Wx[0]); seg(img, 15, 3, 21, 3, Wx[0]); seg(img, 14, 5, 19, 5, Wx[0]); seg(img, 22, 6, 26, 6, Wx[0]);
  return done(img);
}
// a hand-bell for walking before the dead, stood on its lip
function handbell() {
  const img = new Img(14, 20), sh = new Shape(14, 20);
  sh.turn(7, [[0, 1], [6, 1], [7, 2], [8, 1]], 1);
  sh.turn(7, [[8, 2], [9, 3.5], [12, 4], [16, 5], [18, 6.5], [20, 7]], 2);
  render(img, sh, { 1: cyl(Wd, 3), 2: cyl(Bz, 3, { hi: 1 }) });
  for (let x = 1; x < 13; x++) img.px(x, 17, Bz[2]);
  return done(img);
}
// a death mask lying face up on a fold of cloth: the eyes shut, the mouth set
function deathMask() {
  const img = new Img(22, 12), sh = new Shape(22, 12);
  sh.poly([[0, 12], [3, 8], [19, 8], [22, 12]], 2); sh.ell(11, 6, 6, 5.5, 1);
  render(img, sh, { 1: ball(Wx, 1), 2: box(Sh, 1, { hi: 1 }) });
  for (const x of [7, 13]) { img.px(x, 5, Wx[0]); img.px(x + 1, 5, Wx[0]); }
  img.px(11, 6, Wx[0]); img.px(11, 7, Wx[0]); img.px(12, 7, Wx[2]);
  for (let x = 9; x < 14; x++) img.px(x, 9, Wx[0]);
  return done(img);
}
// a ledger stone set in the flags: a skull cut in it and a ring to lift it by
function ledgerStone() {
  const img = new Img(42, 8), sh = new Shape(42, 8);
  sh.poly([[3, 1], [39, 1], [42, 5], [0, 5]], 1); sh.rect(0, 5, 42, 3, 2);
  render(img, sh, { 1: box(St, 4, { hi: 1 }), 2: box(St, 3, { hi: 1 }) });
  stamp(img, ['.kkk.', 'k.k.k', '.kkk.'], { k: St[2] }, 9, 2);
  for (let x = 17; x < 33; x++) if (x % 5 !== 4) img.px(x, 3, St[2]);
  stamp(img, ['.aa.', 'a..a'], { a: I[3] }, 35, 2);
  return done(img);
}
// a kneeler of oak, its cushion worn through
function kneeler() {
  const img = new Img(26, 14), sh = new Shape(26, 14);
  sh.rect(1, 6, 24, 4, 1); sh.rect(2, 10, 3, 4, 1); sh.rect(21, 10, 3, 4, 1); sh.rect(3, 3, 20, 3, 2);
  render(img, sh, { 1: box(Wd, 3), 2: cylH(Sh, 1) });
  for (const x of [9, 10, 11, 12]) img.px(x, 4, Wx[0]);
  for (let x = 6; x < 20; x++) if (x % 4 === 1) { img.px(x, 8, Wd[1]); img.px(x + 1, 8, Wd[1]); }
  return done(img);
}
// a cartwheel sunk to its hub in the dirt, one spoke broken
function brokenWheel() {
  const img = new Img(26, 16), sh = new Shape(26, 16);
  sh.ring(13, 14, 9.5, 12, 1, -Math.PI, 0); sh.ell(13, 14, 2.5, 2.5, 2);
  for (const a of [-Math.PI * 0.75, -Math.PI * 0.5, -Math.PI * 0.25]) sh.line(13, 14, 13 + Math.cos(a) * 10, 14 + Math.sin(a) * 10, 3, 1);
  sh.line(13, 14, 8, 13, 3, 1);
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }), 2: ball(I, 3), 3: box(Wd, 2, { hi: 1 }) });
  heap(img, 13, 16, 13, 3, 2);
  return done(img);
}
// a tall iron candlestick knocked over, its candle rolled off
function fallenCandlestick() {
  const img = new Img(36, 10), sh = new Shape(36, 10);
  sh.ell(3, 5, 2.4, 4.5, 1); sh.rect(4, 4, 22, 2, 2); sh.ell(10, 5, 1.4, 2.2, 2); sh.ell(18, 5, 1.4, 2.2, 2); sh.rect(25, 1, 2, 8, 1);
  render(img, sh, { 1: box(I, 3, { hi: 1 }), 2: cylH(I, 2) });
  for (let x = 28; x < 35; x++) { img.px(x, 8, Wx[1]); img.px(x, 9, Wx[0]); } img.px(35, 8, I[1]);
  return done(img);
}
// a grave-robber's sack dropped and spilling: coins of old bronze and a cup
function robberSack() {
  const img = new Img(24, 15), sh = new Shape(24, 15);
  sh.poly([[1, 15], [2, 8], [6, 4], [8, 1], [11, 2], [10, 5], [14, 9], [15, 15]], 1); sh.rect(7, 3, 4, 2, 2);
  render(img, sh, { 1: cyl(Z.rag, 3, { tone: (x, y) => ((x + y * 2) % 7 === 0 ? -1 : 0) }), 2: box(Ea, 4) });
  for (const [x, y] of [[15, 13], [18, 12], [21, 13], [17, 10], [12, 13]]) stamp(img, ['aA', 'kk'], { a: Bz[4], A: Bz[5], k: Bz[2] }, x, y);
  stamp(img, ['aaaA', 'kaaA', '.aA.', 'aaAA'], { a: I[3], A: I[4], k: I[1] }, 19, 6);
  return done(img);
}
// a raven come down on the flags, its head turned
function raven() {
  const img = new Img(18, 18), sh = new Shape(18, 18);
  sh.ell(9, 10, 5, 4, 1); sh.poly([[12, 9], [18, 12], [17, 14], [12, 13]], 2); sh.ell(5, 5, 3, 3, 1); sh.poly([[2, 5], [0, 7], [3, 7]], 3);
  render(img, sh, { 1: ball(St, 1), 2: box(St, 1), 3: flat(St, 4) });
  seg(img, 7, 9, 13, 11, St[3]); img.px(4, 4, Fl[3]);
  for (const x of [7, 10]) { for (let y = 14; y < 18; y++) img.px(x, y, I[3]); img.px(x - 1, 17, I[3]); }
  return done(img);
}
// a lamp of clay, its spout lit
function clayLamp() {
  const img = new Img(18, 10), sh = new Shape(18, 10);
  sh.ell(9, 6.5, 6, 3.5, 1); sh.poly([[13, 5], [17, 4], [17, 6], [13, 8]], 1); sh.ring(3, 6, 1, 2.6, 2);
  render(img, sh, { 1: ball(Ea, 4), 2: box(Ea, 4) });
  img.px(8, 4, D[0]); img.px(9, 4, D[0]);
  return { img: done(img), flames: [[16, 4]] };
}
// grave goods: a pewter cup tipped over and its plate stood against it
function graveGoods() {
  const img = new Img(24, 14), sh = new Shape(24, 14);
  sh.ell(16, 7.5, 6, 6.5, 1); sh.ell(16, 7.5, 3.5, 4, 2);                                                            // the plate, on its edge
  sh.poly([[2, 9], [9, 6], [11, 10], [4, 13]], 3); sh.rect(10, 9, 3, 1, 3); sh.ell(13, 11.5, 1.5, 2, 3);               // the cup on its side, its foot
  render(img, sh, { 1: box(I, 3, { hi: 2 }), 2: flat(I, 3), 3: cylH(I, 3) });
  img.px(2, 10, D[1]); img.px(3, 10, D[1]); img.px(3, 11, D[1]);
  return done(img);
}
// a knight's shield left leaning on the flags, battered, a chevron once red
function knightsShield() {
  const img = new Img(20, 20), sh = new Shape(20, 20);
  sh.poly([[2, 1], [18, 1], [18, 9], [14, 16], [10, 20], [6, 16], [2, 9]], 1);
  render(img, sh, { 1: box(I, 2, { hi: 2 }) });
  for (let y = 4; y < 16; y++) for (let x = 3; x < 18; x++) if (sh.get(x, y) && Math.abs((x - 10) * 0.9 - 0) < (y - 3) * 0.8 && Math.abs(x - 10) > (y - 7) * 0.8) img.px(x, y, Ru[x > 10 ? 2 : 1]);
  stamp(img, ['kk.', '.kk'], { k: I[0] }, 13, 4); stamp(img, ['kk', 'k.'], { k: I[0] }, 4, 12);                       // dents
  return done(img);
}
// a great helm gone to rust, the dark in its eye-slit
function rustHelm() {
  const img = new Img(18, 16), sh = new Shape(18, 16);
  sh.poly([[2, 3], [5, 0], [13, 0], [16, 3], [16, 15], [2, 15]], 1);
  render(img, sh, { 1: cyl(Hm, 2, { tone: (x, y) => (hash(x >> 1, y >> 1, 3) < 0.3 ? 0 : 0) }) });
  for (const [x, y] of [[3, 9], [12, 3], [10, 12], [6, 2]]) stamp(img, ['aa', 'ka'], { a: Ru[2], k: Ru[1] }, x, y);
  for (let x = 3; x < 16; x++) { img.px(x, 6, D[0]); if (x !== 9) img.px(x, 7, D[1]); }
  for (let y = 5; y < 15; y++) img.px(9, y, y === 6 || y === 7 ? D[0] : Hm[4]);
  for (const [x, y] of [[11, 10], [13, 10], [11, 12], [13, 12]]) img.px(x, y, D[0]);
  return done(img);
}
// lilies laid down for someone, gone brown, tied with a shroud-purple ribbon
function deadLilies() {
  const img = new Img(24, 12);
  for (const [y0, y1] of [[7, 8], [8, 9], [9, 9]]) seg(img, 9, y0 + 1, 23, y1 + 1, Gr[2]);
  for (const [x, y] of [[2, 3], [4, 7], [7, 2]]) stamp(img, ['.aaA', 'aaAA', '.aaA', '..kk'], { a: Wx[1], A: Wx[2], k: Wx[0] }, x, y);
  seg(img, 6, 6, 10, 8, Gr[3]); seg(img, 8, 10, 10, 9, Gr[3]); seg(img, 11, 5, 12, 8, Gr[3]);
  for (let y = 7; y < 11; y++) { img.px(14, y, Sh[2]); img.px(15, y, Sh[3]); } img.px(13, 11, Sh[2]); img.px(16, 11, Sh[2]);
  return done(img);
}
// a bucket of lime for the graves, a heap of it spilled by
function limeBucket() {
  const img = new Img(22, 15), sh = new Shape(22, 15);
  sh.poly([[1, 3], [12, 3], [11, 15], [2, 15]], 1);
  render(img, sh, { 1: cyl(Wd, 3, { tone: (x) => ((x - 1) % 3 === 0 ? -1 : 0) }) });
  for (const y of [5, 12]) for (let x = 1; x < 13; x++) if (img.a(x, y)) img.px(x, y, I[x > 8 ? 3 : 2]);
  for (let x = 2; x < 11; x++) img.px(x, 3, Wx[x > 7 ? 2 : 1]);
  { const h = new Shape(22, 15); h.ell(17, 15, 5, 4, 1); render(img, h, { 1: ball(Wx, 1) }); for (let x = 12; x < 22; x++) img.px(x, 15, 0); }
  return done(img);
}
// a faggot of brushwood bound with cord, for the braziers
function kindling() {
  const img = new Img(30, 10);
  for (let k = 0; k < 6; k++) { const y = 2 + k + (k > 2 ? 0 : 0), x0 = 1 + (k * 3) % 4, x1 = 28 - (k * 5) % 4; for (let x = x0; x <= x1; x++) img.px(x, y + ((x + k) % 11 === 0 ? -1 : 0) * 0, Wd[k < 2 ? 4 : k < 4 ? 3 : 2]); }
  for (const x of [8, 20]) for (let y = 1; y < 9; y++) img.px(x, y, Ea[y < 4 ? 5 : 4]);
  for (const [x, y] of [[0, 1], [29, 3], [27, 1]]) img.px(x, y, Wd[3]);
  return done(img);
}

// ================================================================ the front layer: high under the vault
// dripstone grown down from the vault, bones caught in it
function drips() {
  const img = new Img(42, 24);
  for (let x = 0; x < 42; x++) for (let y = 0; y < 3; y++) img.px(x, y, St[y === 2 ? 2 : 3]);
  [[3, 9], [8, 16], [13, 6], [19, 22], [25, 11], [31, 17], [37, 8]].forEach(([x, len]) => { for (let j = 0; j < len; j++) { const w = Math.max(1, Math.round(3 * (1 - j / len))); for (let i = 0; i < w; i++) img.px(x + i - (w >> 1), 2 + j, Wx[i === w - 1 && w > 1 ? 1 : 0]); } });
  boneH(img, 15, 3, 7, 1);
  return done(img);
}
// bats hung up asleep under the vault
function bats() {
  const img = new Img(32, 14);
  for (const [x, len] of [[3, 10], [13, 12], [24, 9]]) { const sh = new Shape(32, 14); sh.poly([[x, 0], [x + 4, 0], [x + 5, len - 4], [x + 2, len], [x - 1, len - 4]], 1); render(img, sh, { 1: cyl(Ea, 2) });
    img.px(x, len, Ea[2]); img.px(x + 4, len, Ea[2]); for (const i of [0, 4]) img.px(x + i, 0, I[2]); }
  return done(img);
}
// a noose let down from a ring in the vault
function noose() {
  const img = new Img(12, 32), sh = new Shape(12, 32);
  sh.ring(6, 2, 1, 2.6, 1); render(img, sh, { 1: box(I, 3, { hi: 1 }) });
  for (let y = 4; y < 20; y++) { img.px(6, y, Ea[y % 3 === 0 ? 3 : 4]); img.px(7, y, Ea[y % 3 === 0 ? 4 : 5]); }
  for (let y = 18; y < 23; y++) for (let x = 5; x < 9; x++) img.px(x, y, Ea[(y + x) % 2 ? 4 : 3]);
  const l = new Shape(12, 32); l.ring(6.5, 27, 3, 4.8, 1); render(img, l, { 1: cyl(Ea, 4) });
  return done(img);
}
// herbs hung to dry on a line, against the smell
function herbBundles() {
  const img = new Img(36, 24); chainV(img, 2, 0, 3); chainV(img, 33, 0, 3);
  for (let x = 2; x < 34; x++) img.px(x, 3 + Math.round(Math.sin((x - 2) / 31 * Math.PI) * 2), Ea[4]);
  [[8, 16, Gr, 2], [18, 20, Sh, 1], [27, 15, Lf(), 1]].forEach(([cx, len, R, b], k) => { const top = 4 + Math.round(Math.sin((cx - 2) / 31 * Math.PI) * 2);
    for (let j = 0; j < 3; j++) { img.px(cx, top + j, Wd[3]); img.px(cx + 1, top + j, Wd[4]); }
    for (let j = 3; j < len; j++) { const w = Math.round(1 + (j / len) * 3.5); for (let i = -w; i < w; i++) { const u = (i + w) / (2 * w), cl = hash((cx + i) >> 1, (top + j) >> 1, k + 3); img.px(cx + i + 1, top + j, idx(R, b + (u > 0.6 ? 1 : 0) + (cl < 0.25 ? -1 : 0))); } } });
  return done(img);
}
// two chains from the vault: one broken off short, one ending in a hook
function brokenChains() {
  const img = new Img(26, 28);
  chainV(img, 6, 0, 14); chainV(img, 18, 0, 22);
  img.px(5, 15, I[3]); img.px(5, 16, I[2]); img.px(7, 15, I[2]);
  const sh = new Shape(26, 28); sh.ring(16, 24, 1.6, 3.4, 1, -0.4, Math.PI); sh.rect(18, 21, 2, 3, 1); render(img, sh, { 1: box(I, 3, { hi: 1 }) });
  return done(img);
}
// a board hung on two chains: a skull at one end, the bell at the other, a line of words worn between
function mottoBoard() {
  const img = new Img(42, 24); chainV(img, 4, 0, 10); chainV(img, 37, 0, 10);
  const sh = new Shape(42, 24); sh.rect(0, 10, 42, 13, 1); render(img, sh, { 1: box(Wd, 2, { tone: (x, y) => (y === 16 ? -1 : 0) }) });
  skull(img, 3, 13, B, 1, 0); bellG(img, 35, 12, Bz, 2);
  for (const y of [14, 18]) for (let x = 13; x < 30; x++) if ((x - 13) % 5 < 3) img.px(x, y, Wd[0]);
  return done(img);
}
// a bar of iron under the vault, three hooks on it, a bundle of bones on one
function hooks() {
  const img = new Img(30, 22), sh = new Shape(30, 22);
  sh.rect(0, 0, 30, 2, 1);
  for (const x of [5, 15, 25]) { sh.rect(x, 2, 1, 5, 2); sh.ring(x - 1, 9, 1, 2.6, 2, -0.3, Math.PI); }
  render(img, sh, { 1: box(I, 2, { hi: 1 }), 2: box(I, 3, { hi: 1 }) });
  for (const [x, l] of [[11, 9], [14, 10], [16, 8]]) boneV(img, x, 11, l, 1);
  for (let x = 10; x < 19; x++) img.px(x, 14, Ea[4]);
  return done(img);
}

export const MORE2 = [
  { k: 'boneThrone', at: 'floor', paint: boneThrone, weight: 0.8 },
  { k: 'sarcophagus', at: 'floor', paint: sarcophagus, weight: 0.8 },
  { k: 'giantSkull', at: 'floor', paint: giantSkull, weight: 0.9 },
  { k: 'colossusFemur', at: 'floor', paint: colossusFemur, weight: 0.8 },
  { k: 'boneBench', at: 'floor', paint: boneBench, weight: 0.8 },
  { k: 'bonePit', at: 'floor', paint: bonePit, weight: 0.8 },
  { k: 'register', at: 'floor', paint: register, weight: 0.9 },
  { k: 'hourglass', at: 'floor', paint: hourglass, weight: 0.8 },
  { k: 'weepingAngel', at: 'floor', paint: weepingAngel, weight: 0.7 },
  { k: 'obelisk', at: 'floor', paint: obelisk, weight: 0.7 },
  { k: 'brazier', at: 'floor', paint: brazier, weight: 0.9 },
  { k: 'ladder', at: 'floor', paint: ladder, weight: 0.6 },
  { k: 'candelabrum', at: 'floor', paint: candelabrum, weight: 0.8 },
  { k: 'wallClock', at: 'wall', paint: wallClock, lift: [3, 5], weight: 0.8 },
  { k: 'cresset', at: 'wall', paint: cresset, lift: [3, 4], weight: 1 },
  { k: 'shackles', at: 'wall', paint: shackles, lift: [2, 4], weight: 0.9 },
  { k: 'hatchment', at: 'wall', paint: hatchment, lift: [3, 6], weight: 0.9 },
  { k: 'boneCross', at: 'wall', paint: boneCross, lift: [3, 5], weight: 0.9 },
  { k: 'giantJaw', at: 'wall', paint: giantJaw, lift: [4, 6], weight: 0.9 },
  { k: 'wallBreach', at: 'wall', paint: wallBreach, lift: [1, 3], weight: 0.9 },
  { k: 'colossusRelief', at: 'wall', paint: colossusRelief, lift: [2, 4], weight: 0.9 },
  { k: 'reliquary', at: 'wall', paint: reliquary, lift: [3, 5], weight: 0.8 },
  { k: 'toolRack', at: 'wall', paint: toolRack, lift: [2, 4], weight: 0.8 },
  { k: 'boneChandelier', at: 'ceil', paint: boneChandelier, weight: 1 },
  { k: 'censer', at: 'ceil', paint: censer, weight: 0.8 },
  { k: 'oilLamp', at: 'ceil', paint: oilLamp, weight: 0.9 },
  { k: 'pulley', at: 'ceil', paint: pulley, weight: 0.7 },
  { k: 'skullBoss', at: 'ceil', paint: skullBoss, weight: 0.8 },
  { k: 'funeralBanner', at: 'ceil', paint: funeralBanner, weight: 0.8 },
  { k: 'chainedSkeleton', at: 'ceil', paint: chainedSkeleton, weight: 0.7 },
  { k: 'rat', at: 'floor', layer: 'front', paint: rat, weight: 0.9 },
  { k: 'deadBoots', at: 'floor', layer: 'front', paint: deadBoots, weight: 0.8 },
  { k: 'graveHand', at: 'floor', layer: 'front', paint: graveHand, weight: 0.9 },
  { k: 'crownedSkull', at: 'floor', layer: 'front', paint: crownedSkull, weight: 0.7 },
  { k: 'stickCross', at: 'floor', layer: 'front', paint: stickCross, weight: 0.8 },
  { k: 'keyRing', at: 'floor', layer: 'front', paint: keyRing, weight: 0.6 },
  { k: 'adder', at: 'floor', layer: 'front', paint: adder, weight: 0.7 },
  { k: 'loosePages', at: 'floor', layer: 'front', paint: loosePages, weight: 0.8 },
  { k: 'handbell', at: 'floor', layer: 'front', paint: handbell, weight: 0.8 },
  { k: 'deathMask', at: 'floor', layer: 'front', paint: deathMask, weight: 0.7 },
  { k: 'ledgerStone', at: 'floor', layer: 'front', paint: ledgerStone, weight: 0.8 },
  { k: 'kneeler', at: 'floor', layer: 'front', paint: kneeler, weight: 0.7 },
  { k: 'brokenWheel', at: 'floor', layer: 'front', paint: brokenWheel, weight: 0.8 },
  { k: 'fallenCandlestick', at: 'floor', layer: 'front', paint: fallenCandlestick, weight: 0.8 },
  { k: 'robberSack', at: 'floor', layer: 'front', paint: robberSack, weight: 0.8 },
  { k: 'raven', at: 'floor', layer: 'front', paint: raven, weight: 0.8 },
  { k: 'clayLamp', at: 'floor', layer: 'front', paint: clayLamp, weight: 0.8 },
  { k: 'graveGoods', at: 'floor', layer: 'front', paint: graveGoods, weight: 0.7 },
  { k: 'knightsShield', at: 'floor', layer: 'front', paint: knightsShield, weight: 0.7 },
  { k: 'rustHelm', at: 'floor', layer: 'front', paint: rustHelm, weight: 0.8 },
  { k: 'deadLilies', at: 'floor', layer: 'front', paint: deadLilies, weight: 0.8 },
  { k: 'limeBucket', at: 'floor', layer: 'front', paint: limeBucket, weight: 0.7 },
  { k: 'kindling', at: 'floor', layer: 'front', paint: kindling, weight: 0.7 },
  { k: 'drips', at: 'ceil', layer: 'front', paint: drips, weight: 1 },
  { k: 'bats', at: 'ceil', layer: 'front', paint: bats, weight: 1 },
  { k: 'noose', at: 'ceil', layer: 'front', paint: noose, weight: 0.7 },
  { k: 'herbBundles', at: 'ceil', layer: 'front', paint: herbBundles, weight: 0.9 },
  { k: 'brokenChains', at: 'ceil', layer: 'front', paint: brokenChains, weight: 0.9 },
  { k: 'mottoBoard', at: 'ceil', layer: 'front', paint: mottoBoard, weight: 0.9 },
  { k: 'hooks', at: 'ceil', layer: 'front', paint: hooks, weight: 0.9 },
];
