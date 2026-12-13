// Still more of the Royal Chapel (tools/art/deco/chapel.mjs takes this list in after MORE): thirty pieces for the back
// of the room and thirty for the front layer. The house of the Hollow Abbess: her throne, her habit hung empty on its
// stand, her portrait with the face gone, her coffin stood open; a cracked bell set down on baulks; the furniture of a
// convent chapel (pews, a rood screen, an embroidery frame, a vestment press) and, on the flags, what fell when she
// went hollow: her crozier snapped, her veil, the clapper of the great bell, glass out of the windows.
// Candle-warm stone (E.hall), oak, gilt, wax, bronze; red, blue and mourning plum. One light, upper right.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, bellG, flatBook, skull, ivyMass, glassVessel, idx, E, Z, lerp, archD, hash } from './_brush.mjs';

const Hh = E.hall, G = E.gold, WX = E.wax, Wd = E.wood, I = E.iron, CP = E.carpet, GL = E.glass, GR = E.glassR, Bz = E.bronze, Sh = Z.shroud, M = E.marble, OL = Hh[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), ball = (R, b) => ({ R, b, mode: 'ball' }), flat = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
const hline = (img, x0, x1, y, c) => { for (let x = x0; x < x1; x++) img.px(x, y, c); };
const vline = (img, x, y0, y1, c) => { for (let y = y0; y < y1; y++) img.px(x, y, c); };
// a sunk pointed arch panel: dark inside, the west reveal darkest, the east reveal lit
function sunkArch(img, cx, base, w, h, R, b, k = 0.6) {
  for (let y = base - h; y < base; y++) for (let x = cx - (w >> 1) - 1; x < cx + (w >> 1) + 1; x++) { const d = archD(x, y, cx, base, w, h, k); if (d <= 0) img.px(x, y, idx(R, b + (d > -1.2 && x < cx ? -1 : 0))); else if (d < 1.2 && x >= cx) img.px(x, y, idx(R, b + 2)); }
}
// a small bell, 5 x 6, on its crown at (cx, y)
function smallBell(img, cx, y, R, b) { stamp(img, ['.xX.', '.xX.', 'xxXX', 'xxXX', 'xxxXX'.slice(0, 4)], { x: idx(R, b), X: idx(R, b + 1) }, cx - 2, y + 1); hline(img, cx - 3, cx + 3, y + 5, idx(R, b - 1)); img.px(cx + 2, y + 5, idx(R, b + 1)); img.px(cx, y, idx(R, b + 1)); img.px(cx - 1, y, idx(R, b)); }

// ================================================================ the back of the room: on the floor
// the great bell, cracked and let down: set on two baulks of oak, the canons on its crown, the crack up from the lip
function crackedBell() {
  const img = new Img(42, 42), sh = new Shape(42, 42);
  sh.rect(1, 35, 13, 7, 1); sh.rect(28, 35, 13, 7, 1);                                                  // the baulks, end on
  sh.turn(21, [[6, 6], [8, 9], [10, 10.5], [16, 11], [24, 12.5], [29, 14.5], [32, 17], [34, 19], [36, 19]], 2);
  sh.rect(17, 3, 9, 3, 3); sh.ring(21.5, 4, 1.4, 3.6, 3, -Math.PI, 0);                                   // the crown and its canons
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Bz, 3, { hi: 1 }), 3: box(Bz, 3) });
  for (const x0 of [1, 28]) { for (let y = 36; y < 41; y++) for (let x = x0 + 1; x < x0 + 12; x++) if ((x - x0) % 4 === 0 || y === 38) img.px(x, y, Wd[2]); }   // the end grain
  for (let x = 0; x < 42; x++) { over(img, x, 10, Bz[1]); over(img, x, 30, Bz[2]); over(img, x, 31, Bz[5]); over(img, x, 33, Bz[1]); }   // the shoulder line, the sound bow
  for (let x = 12; x < 31; x++) over(img, x, 14, (x >> 1) % 2 ? Bz[2] : Bz[4]);                         // the inscription band, worn to a rope of marks
  const crack = [[26, 35], [26, 34], [25, 33], [25, 32], [26, 31], [26, 30], [25, 29], [24, 28], [24, 27], [25, 26], [25, 25], [24, 24], [24, 23], [23, 22], [23, 21]];
  for (const [x, y] of crack) { img.px(x, y, Bz[0]); over(img, x + 1, y, Bz[5]); }
  for (const [x, y] of [[25, 34], [27, 34], [27, 33], [26, 35], [27, 35]]) img.px(x, y, 0);               // a chip out of the lip at the crack's foot
  return done(img);
}
// the abbess's throne: a high gabled back with finials, a plum dorsal, a red cushion, arms, a step before it
function abbessThrone() {
  const img = new Img(32, 64), sh = new Shape(32, 64);
  sh.rect(0, 59, 32, 5, 1);                                                                             // the step
  sh.rect(4, 8, 4, 51, 2); sh.rect(24, 8, 4, 51, 2); sh.rect(8, 10, 16, 28, 3); sh.poly([[3, 10], [16, 1], [29, 10]], 4);
  sh.rect(1, 29, 7, 3, 5); sh.rect(24, 29, 7, 3, 5); sh.rect(1, 32, 3, 27, 2); sh.rect(28, 32, 3, 27, 2);   // the arms on their front posts
  sh.rect(4, 41, 24, 3, 5); sh.rect(5, 44, 22, 11, 6);                                                  // the seat, the apron
  render(img, sh, { 1: box(Hh, 4), 2: box(Wd, 2), 3: box(Sh, 1, { hi: 1 }), 4: box(Wd, 3, { hi: 1 }), 5: box(Wd, 4), 6: box(Wd, 2) });
  for (let y = 4; y < 10; y++) for (let x = 11; x < 21; x++) if (Math.abs(x + 0.5 - 16) < (y - 3) * 0.75) img.px(x, y, Wd[1]);   // the gable sunk
  for (let x = 9; x < 23; x++) for (let y = 12; y < 37; y++) if ((x - 9) % 5 === 4) img.px(x, y, Sh[0]); else if ((x - 9) % 5 === 3) img.px(x, y, Sh[2]);   // the dorsal's folds
  for (let x = 8; x < 24; x += 2) { img.px(x, 37, G[2]); img.px(x + 1, 37, G[1]); }
  const c = new Shape(32, 64); c.rect(6, 37, 20, 4, 1); render(img, c, { 1: cylH(CP, 1) });              // the cushion
  img.px(5, 38, G[3]); img.px(5, 39, G[2]); img.px(26, 38, G[3]); img.px(26, 39, G[2]);
  for (let y = 46; y < 53; y++) for (let x = 8; x < 24; x++) img.px(x, y, y === 46 || x === 8 ? Wd[1] : y === 52 || x === 23 ? Wd[4] : Wd[2]);
  for (const x of [6, 26]) sphere(img, x, 4.5, 2.2, G, 2); sphere(img, 2, 27.5, 1.6, G, 3); sphere(img, 29.5, 27.5, 1.6, G, 3);
  return done(img);
}
// pews seen from the aisle: three ends with poppyheads, the seats and the sloped backs between them
function pews() {
  const img = new Img(66, 32), sh = new Shape(66, 32);
  for (let k = 0; k < 3; k++) { const x0 = 2 + k * 22; sh.poly([[x0 + 4, 20], [x0 + 18, 20], [x0 + 20, 8], [x0 + 22, 8], [x0 + 20, 21], [x0 + 6, 21]], 3);   // the seat and back beyond the end
    sh.rect(x0, 8, 9, 24, 1); sh.ell(x0 + 4.5, 5.5, 3.2, 3.2, 2); sh.ell(x0 + 1.5, 7, 1.8, 1.8, 2); sh.ell(x0 + 7.5, 7, 1.8, 1.8, 2); }   // the end board and its poppyhead
  render(img, sh, { 1: box(Wd, 3), 2: ball(Wd, 3), 3: box(Wd, 2, { hi: 1 }) });
  for (let k = 0; k < 3; k++) { const x0 = 2 + k * 22; sunkArch(img, x0 + 4, 28, 5, 14, Wd, 1);
    for (let y = 10; y < 30; y++) img.px(x0 + 8, y, Wd[4]); for (let x = x0 + 9; x < x0 + 20; x++) img.px(x, 21, Wd[1]); }
  return done(img);
}
// a coffin stood up against the wall, open and empty, its plum lining and pillow; the lid leant beside it
function coffinEmpty() {
  const img = new Img(40, 60), sh = new Shape(40, 60);
  sh.poly([[7, 2], [17, 2], [22, 14], [19, 58], [5, 58], [2, 14]], 1);
  sh.poly([[27, 6], [36, 8], [39, 19], [33, 59], [21, 57], [21, 16]], 3);                                 // the lid, leant against the wall at a tilt
  render(img, sh, { 1: box(Wd, 2), 3: box(Wd, 3, { hi: 1 }) });
  const L = new Shape(40, 60); L.poly([[8, 5], [16, 5], [19, 14], [17, 55], [7, 55], [5, 14]], 1); render(img, L, { 1: flat(Sh, 0, { tone: (x, y) => (x > 15 ? 1 : 0) + (y < 8 ? 1 : 0) }) });
  const P = new Shape(40, 60); P.rect(7, 7, 10, 4, 1); render(img, P, { 1: cylH(WX, 0) });                // the pillow
  for (let y = 12; y < 55; y += 7) for (let x = 7; x < 17; x++) over(img, x, y, Sh[1]);                  // the quilting
  for (let y = 9; y < 57; y++) for (let x = 21; x < 40; x++) if (img.a(x, y) && Math.abs(x - (30 - (y - 9) * 0.06)) < 0.6) img.px(x, y, Wd[1]);   // the lid's joint
  const pl = new Shape(40, 60); pl.poly([[26, 24], [33, 25], [33, 30], [26, 29]], 1); render(img, pl, { 1: box(Bz, 4, { hi: 1 }) });   // the name plate
  return done(img);
}
// a vestment press: a tall cupboard, one door swung open on its hinges to show a red chasuble and a plum cope on pegs
function vestmentPress() {
  const img = new Img(42, 66), sh = new Shape(42, 66);
  sh.rect(1, 62, 34, 4, 1); sh.rect(2, 7, 32, 55, 2); sh.rect(0, 2, 36, 5, 3); sh.rect(1, 0, 34, 2, 3);
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 2, { hi: 0 }), 3: box(Wd, 3) });
  for (let y = 9; y < 60; y++) for (let x = 4; x < 17; x++) img.px(x, y, y < 11 ? Wd[0] : Wd[1]);          // the open half, dark within
  hline(img, 4, 17, 13, Wd[3]);                                                                          // the rail
  const v = new Shape(42, 66); v.poly([[6, 14], [10, 13], [11, 15], [11, 50], [8, 54], [5, 50], [4, 18]], 1); v.poly([[11, 14], [15, 13], [16, 18], [16, 56], [12, 57], [11, 50]], 2);
  render(img, v, { 1: flat(CP, 2, { tone: (x) => (x === 4 ? -1 : x === 10 ? 1 : 0) }), 2: flat(Sh, 2, { tone: (x) => (x === 11 ? -1 : x === 15 ? 1 : 0) }) });
  for (let y = 16; y < 48; y++) img.px(7, y, G[2]); hline(img, 5, 11, 26, G[2]);                        // the orphrey on the chasuble
  for (let y = 18; y < 55; y += 9) hline(img, 12, 16, y, G[1]);
  for (const y0 of [10, 36]) for (let y = y0; y < y0 + 21; y++) for (let x = 20; x < 32; x++) img.px(x, y, y === y0 || x === 20 ? Wd[1] : y === y0 + 20 || x === 31 ? Wd[4] : Wd[2]);   // the shut door's panels
  for (const y of [14, 52]) hline(img, 30, 34, y, I[3]); img.px(21, 34, I[4]); img.px(22, 34, I[2]); img.px(21, 35, I[2]); img.px(22, 35, I[1]);
  const d = new Shape(42, 66); d.poly([[34, 8], [41, 11], [41, 58], [34, 61]], 1); render(img, d, { 1: box(Wd, 3, { hi: 1 }) });   // the open door, edge on to us
  for (const y of [14, 52]) { img.px(35, y, I[3]); img.px(36, y, I[3]); }
  return done(img);
}
// a length of the rood screen: a dado of panels, three open arches with tracery, a cresting along the beam
function roodScreen() {
  const img = new Img(58, 74), sh = new Shape(58, 74);
  sh.rect(0, 50, 58, 24, 1); sh.rect(0, 47, 58, 3, 2); sh.rect(0, 8, 58, 5, 2);
  for (const x of [0, 19, 38, 56]) sh.rect(x === 56 ? 55 : x, 13, x === 56 ? 3 : 3, 34, 3);
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 4), 3: box(Wd, 3) });
  for (let k = 0; k < 3; k++) { const x0 = 3 + k * 19, cx = x0 + 8;
    for (let y = 13; y < 47; y++) for (let x = x0; x < x0 + 16; x++) { const d = archD(x, y, cx, 47, 16, 34, 0.75); if (d > 0) img.px(x, y, d < 1.6 ? Wd[x < cx ? 3 : 2] : Wd[2]); }   // the spandrels, open below
    for (let y = 30; y < 47; y++) { img.px(cx - 1, y, Wd[2]); img.px(cx, y, Wd[4]); }                  // the mullion
    const q = new Shape(58, 74); q.ring(cx, 24, 2.5, 4.4, 1); q.ring(cx - 4, 31, 1.8, 3.4, 1, -Math.PI, 0); q.ring(cx + 4, 31, 1.8, 3.4, 1, -Math.PI, 0); render(img, q, { 1: box(Wd, 3, { hi: 1 }) });
    for (let y = 54; y < 70; y++) for (let x = x0 + 1; x < x0 + 15; x++) img.px(x, y, y === 54 || x === x0 + 1 ? Wd[1] : y === 69 || x === x0 + 14 ? Wd[3] : idx(k === 1 ? CP : E.sky, k === 1 ? 1 : 2));   // the painted dado panels
    sunkArch(img, cx, 69, 8, 11, Wd, 1); }
  for (let x = 1; x < 57; x += 4) { const s = new Shape(58, 74); s.poly([[x, 8], [x + 1.5, 4], [x + 3, 8]], 1); s.ell(x + 1.5, 3.5, 1.4, 1.4, 1); render(img, s, { 1: box(G, 2, { hi: 1 }) }); }   // the cresting
  return done(img);
}
// an iron tripod stand with a brass basin, the ewer stood in it
function ewerStand() {
  const img = new Img(26, 42), sh = new Shape(26, 42);
  sh.line(6, 41, 10, 22, 1, 2); sh.line(20, 41, 16, 22, 1, 2); sh.rect(12, 22, 2, 19, 1); sh.rect(7, 22, 12, 2, 1); sh.ell(13, 33, 5, 1, 1);
  render(img, sh, { 1: box(I, 2) });
  const b = new Shape(26, 42); b.poly([[1, 16], [25, 16], [21, 22], [5, 22]], 1); b.rect(0, 15, 26, 2, 2);  // the basin
  b.turn(12, [[3, 1.5], [5, 1.5], [6, 2.5], [9, 4.5], [12, 4.5], [15, 2.5], [16, 3]], 3); b.poly([[16, 7], [20, 4], [21, 5], [17, 10]], 4);   // the ewer and its spout
  render(img, b, { 1: cyl(Bz, 3), 2: box(Bz, 4), 3: cyl(Bz, 4), 4: box(Bz, 4, { hi: 1 }) });
  const h = new Shape(26, 42); h.ring(7.5, 8.5, 2, 3.4, 1, Math.PI / 2, Math.PI * 1.5); render(img, h, { 1: box(Bz, 3) });   // the handle
  for (let x = 2; x < 24; x++) over(img, x, 19, Bz[2]);
  return done(img);
}
// a sexton's ladder leant on the wall, a rag over a rung
function ladder() {
  const img = new Img(26, 82), sh = new Shape(26, 82);
  sh.line(2, 81, 14, 1, 1, 2); sh.line(10, 81, 22, 1, 2, 2);
  for (let k = 0; k < 9; k++) { const y = 74 - k * 8.6, t = (81 - y) / 80; sh.line(3 + t * 12, y, 10 + t * 12, y, 3, 2); }
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }), 2: box(Wd, 3, { hi: 1, rt: 2 }), 3: box(Wd, 2, { hi: 1 }) });
  const r = new Shape(26, 82); r.poly([[7, 47], [15, 47], [14, 58], [12, 55], [10, 59], [8, 54]], 1); render(img, r, { 1: flat(Z.ragB, 1, { tone: (x, y) => (y === 47 ? 2 : x > 12 ? 1 : x < 9 ? -1 : 0) }) });
  return done(img);
}
// a nun's embroidery frame on trestles: the linen stretched between rollers, the bell half worked in gold, red border, needle and thread hanging
function embroideryFrame() {
  const img = new Img(40, 46), sh = new Shape(40, 46);
  sh.line(6, 45, 10, 28, 1, 2); sh.line(14, 45, 10, 28, 1, 2); sh.line(26, 45, 30, 28, 1, 2); sh.line(34, 45, 30, 28, 1, 2);   // the trestles
  sh.rect(3, 4, 3, 26, 2); sh.rect(34, 4, 3, 26, 2);                                                       // the side slats
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 3) });
  for (let y = 6; y < 27; y++) for (let x = 6; x < 34; x++) img.px(x, y, WX[(x >> 1) % 4 === 3 && y > 7 ? 1 : 2]);   // the linen, the weave in long threads
  for (let x = 6; x < 34; x++) img.px(x, 6, WX[2]);
  const r = new Shape(40, 46); r.rect(1, 2, 38, 4, 1); r.rect(1, 26, 38, 4, 1); render(img, r, { 1: cylH(Wd, 2) });   // the rollers
  for (let x = 8; x < 32; x++) { if (x < 26) { img.px(x, 8, CP[2]); img.px(x, 9, CP[1]); } } for (let y = 8; y < 25; y++) { img.px(8, y, CP[2]); img.px(9, y, CP[1]); }   // the border, not yet finished along the top
  bellG(img, 20, 11, G, 2);
  for (const [x, y] of [[16, 17], [17, 17], [16, 18], [17, 18]]) img.px(x, y, WX[2]);                       // the bell's west half not yet worked
  hline(img, 26, 32, 8, WX[1]); img.px(26, 9, CP[3]);
  cord(img, 27, 9, 29, 22, CP, 2); img.px(29, 22, I[4]); img.px(29, 23, I[3]); img.px(29, 24, I[2]);      // the thread and its needle
  return done(img);
}
// a sarcophagus with its lid shoved off: the slab tipped down to the flags, a broken corner beside it, the chest gaping
function openSarcophagus() {
  const img = new Img(62, 36), sh = new Shape(62, 36);
  sh.rect(18, 14, 42, 22, 1); sh.rect(16, 12, 46, 3, 2);
  render(img, sh, { 1: box(Hh, 3), 2: box(Hh, 5) });
  for (let x = 19; x < 59; x++) img.px(x, 12, Hh[0]); for (let x = 20; x < 58; x++) img.px(x, 13, Hh[1]);   // the dark of the chest, seen over the rim
  for (const cx of [29, 49]) { const s = new Shape(62, 36); s.ring(cx, 24, 3, 5.2, 1); s.ell(cx, 24, 2, 2, 2); render(img, s, { 1: box(Hh, 4, { hi: 1 }), 2: ball(Hh, 3) }); }
  const L = new Shape(62, 36); L.poly([[1, 32], [3, 29], [34, 8], [38, 9], [38, 12], [6, 34], [2, 34]], 1); render(img, L, { 1: box(Hh, 4, { hi: 2, rt: 1 }) });   // the lid, its top lit, its edge below
  for (let x = 4; x < 38; x++) { const y = Math.round(31.5 - (x - 3) * 0.66); over(img, x, y + 1, Hh[3]); over(img, x, y + 2, Hh[2]); }
  const c = new Shape(62, 36); c.poly([[42, 36], [44, 31], [49, 30], [52, 33], [51, 36]], 1); render(img, c, { 1: box(Hh, 4) });   // the broken corner
  for (const [x, y] of [[44, 31], [45, 31], [44, 32]]) img.px(x, y, Hh[6]);                                  // its fresh break, bright
  for (const [x, y] of [[35, 9], [36, 9], [37, 10], [37, 11]]) img.px(x, y, Hh[6]);
  return done(img);
}
// a processional staff in its floor socket: gilt knops, a ring at the head with the bell hung in it, two red streamers
function processional() {
  const img = new Img(20, 86), sh = new Shape(20, 86);
  sh.poly([[2, 86], [6, 80], [14, 80], [18, 86]], 1); sh.rect(7, 74, 6, 6, 1);                              // the socket and its feet
  sh.rect(9, 26, 2, 48, 2); for (const y of [36, 52, 66]) sh.ell(10, y, 2.5, 1.6, 3); sh.ell(10, 24, 3, 2, 3);
  sh.ring(10, 12, 6, 8, 4);
  render(img, sh, { 1: box(I, 2), 2: box(G, 2), 3: ball(G, 2), 4: box(G, 2, { hi: 1 }) });
  for (let a = 0; a < 16; a++) { const t = -Math.PI * 0.85 + (a / 15) * Math.PI * 0.7; over(img, Math.round(10 + Math.cos(t) * 7), Math.round(12 + Math.sin(t) * 7), G[4]); }
  bellG(img, 10, 7, G, 3); sphere(img, 10, 2.5, 1.8, G, 3);
  for (const [x0, s] of [[7, -1], [12, 1]]) for (let j = 0; j < 18; j++) { const x = x0 + Math.round(s * Math.sin(j / 4) * 1.5 + s * j * 0.12); img.px(x, 26 + j, CP[j < 2 ? 3 : 2]); img.px(x + 1, 26 + j, CP[s > 0 ? 3 : 1]); }
  return done(img);
}
// the abbess's habit hung on a T stand, the cowl over the top with nothing in it, the stand's foot below the hem
function emptyHabit() {
  const img = new Img(28, 72), sh = new Shape(28, 72);
  sh.rect(13, 50, 2, 18, 1); sh.rect(4, 68, 20, 3, 1); sh.rect(3, 71, 22, 1, 1);
  render(img, sh, { 1: box(Wd, 3) });
  const h = new Shape(28, 72);
  h.poly([[6, 18], [9, 14], [19, 14], [22, 18], [24, 30], [22, 54], [16, 58], [10, 56], [5, 52], [4, 30]], 1);   // the body of the habit
  h.poly([[4, 18], [7, 17], [7, 40], [5, 46], [2, 44], [3, 26]], 2); h.poly([[21, 17], [24, 18], [26, 28], [25, 44], [22, 46], [21, 40]], 2);   // the sleeves hanging empty
  h.poly([[8, 16], [8, 6], [11, 2], [17, 2], [20, 6], [20, 16], [14, 19]], 3);                              // the cowl
  render(img, h, { 1: cyl(Sh, 1, { hi: 1 }), 2: cyl(Sh, 1, { hi: 1 }), 3: box(Sh, 2, { hi: 1 }) });
  const v = new Shape(28, 72); v.poly([[10, 6], [13, 4], [17, 5], [18, 10], [17, 15], [11, 15], [10, 10]], 1); render(img, v, { 1: flat(E.deep, 0, { tone: (x, y) => (x > 16 && y < 10 ? 1 : 0) }) });   // the hollow in the cowl
  for (let x = 9; x < 20; x++) { img.px(x, 16, WX[x > 16 ? 2 : 1]); img.px(x, 17, WX[x > 16 ? 1 : 0]); }        // the white of the wimple at the throat
  for (const [x, y0] of [[10, 24], [15, 22], [19, 26]]) for (let y = y0; y < 54; y++) { over(img, x, y, Sh[0]); over(img, x + 1, y, Sh[3]); }   // long folds
  for (let x = 6; x < 23; x++) over(img, x, 30, Sh[0]); img.px(13, 31, G[2]); img.px(14, 31, G[3]); img.px(13, 32, G[2]); img.px(14, 32, G[2]);   // the cincture, its buckle
  return done(img);
}

// ================================================================ the back of the room: on the wall
// a marble wall monument: a pediment, the tablet, a winged skull and an hourglass on the apron below
function wallMonument() {
  const img = new Img(32, 48), sh = new Shape(32, 48);
  sh.poly([[1, 9], [16, 2], [31, 9]], 1); sh.rect(0, 9, 32, 3, 2); sh.rect(3, 12, 26, 20, 3); sh.rect(1, 32, 30, 3, 2); sh.poly([[5, 35], [27, 35], [22, 44], [16, 47], [10, 44]], 4);
  render(img, sh, { 1: box(M, 4, { hi: 1 }), 2: box(M, 5), 3: box(E.deep, 2, { hi: 1 }), 4: box(M, 4) });
  for (let y = 4; y < 9; y++) for (let x = 12; x < 20; x++) if (Math.abs(x + 0.5 - 16) < (y - 3) * 1.2) img.px(x, y, M[2]);
  for (const y of [15, 19, 23, 27]) for (let x = 6; x < 26; x++) if ((x + y) % 7 < 5 && !(y === 27 && x > 20)) img.px(x, y, y === 15 ? G[2] : M[3]);   // the lettering, worn to bars
  skull(img, 12, 35, Z.bone, 2, 0); for (const s of [-1, 1]) { const w = new Shape(32, 48); w.poly([[16 + s * 4, 37], [16 + s * 11, 35], [16 + s * 10, 39], [16 + s * 5, 41]], 1); render(img, w, { 1: box(M, 4, { hi: 1 }) }); }   // the wings
  for (let y = 37; y < 41; y++) for (let x = 5; x < 27; x++) if ((x - 5) % 3 === 2 && img.a(x, y) && (x < 11 || x > 21)) img.px(x, y, M[2]);
  return done(img);
}
// a saint's skull in a niche, a small gilt crown on it, on a red cushion
function skullNiche() {
  const img = new Img(26, 32), sh = new Shape(26, 32);
  sh.rect(0, 28, 26, 4, 1); for (let y = 0; y < 28; y++) for (let x = 0; x < 26; x++) if (archD(x, y, 13, 28, 26, 28, 0.8) <= 0) sh.set(x, y, 2);
  render(img, sh, { 1: box(Hh, 5), 2: box(Hh, 4, { hi: 1 }) });
  sunkArch(img, 13, 28, 18, 23, Hh, 1, 0.8);
  const c = new Shape(26, 32); c.rect(6, 24, 14, 4, 1); render(img, c, { 1: cylH(CP, 1) }); for (const x of [5, 20]) { img.px(x, 26, G[3]); img.px(x, 27, G[2]); }
  skull(img, 8, 14, Z.bone, 2, 1); hline(img, 9, 17, 23, Z.bone[1]);
  stamp(img, ['x.x.x.x', 'xXxXxXx', 'aaaaaaa'], { x: G[3], X: G[4], a: G[2] }, 9, 11); img.px(12, 12, GR[3]); img.px(10, 13, GL[3]); img.px(14, 13, GL[3]);
  return done(img);
}
// a board of ex-votos: little silver hearts, a leg, an arm, an eye, each on its nail
function exVotoBoard() {
  const img = new Img(28, 32), sh = new Shape(28, 32); sh.rect(0, 2, 28, 30, 1); sh.poly([[0, 2], [14, 0], [28, 2]], 1); render(img, sh, { 1: box(Wd, 1, { hi: 2 }) });
  for (let y = 4; y < 30; y++) for (let x = 2; x < 26; x++) if (x === 2 || y === 4) img.px(x, y, Wd[0]); else if (x === 25 || y === 29) img.px(x, y, Wd[2]);
  const S = { x: I[4], X: I[5], d: I[2] };
  const heart = ['xx.Xx', 'xxxXX', 'dxxxX', '.dxx.', '..d..'];
  for (const [x, y] of [[5, 7], [17, 8], [11, 20]]) { img.px(x + 2, y - 2, I[1]); stamp(img, heart, S, x, y); }
  img.px(12, 6, I[1]); stamp(img, ['xX', 'xX', 'xX', 'xX', 'xX', 'xxXX', 'dddd'], S, 11, 7);                      // a leg
  img.px(6, 17, I[1]); stamp(img, ['.xX', 'xxX', 'xX.', 'xX.', 'xX.', 'dd.'], S, 5, 18);                          // an arm
  img.px(21, 19, I[1]); stamp(img, ['.xxX.', 'xdkdX', '.ddd.'], { ...S, k: E.sky[2] }, 19, 21);                     // an eye
  return done(img);
}
// a fresco of the abbess in an arched panel, haloed, on blue; the plaster gone in patches to the brick, her face gone with it
function fresco() {
  const img = new Img(34, 46);
  for (let y = 0; y < 46; y++) for (let x = 0; x < 34; x++) { const d = archD(x, y, 17, 46, 34, 44, 0.8); if (d > 0) continue; img.px(x, y, d > -2 ? CP[d > -1 ? 1 : 2] : idx(E.sky, 3 + (x > 22 ? 1 : 0))); }
  const f = new Shape(34, 46); f.poly([[11, 44], [12, 22], [14, 17], [20, 17], [22, 22], [24, 44]], 1); f.ell(17, 13, 4, 5, 2); f.poly([[12, 13], [13, 7], [17, 5], [21, 7], [22, 13], [23, 22], [11, 22]], 2);
  render(img, f, { 1: flat(Sh, 1, { tone: (x) => (x > 20 ? 1 : x < 13 ? -1 : 0) }), 2: flat(Sh, 0, { tone: (x, y) => (y < 7 ? 1 : 0) }) });
  for (let a = 0; a < 26; a++) { const t = Math.PI + (a / 25) * Math.PI; img.px(Math.round(17 + Math.cos(t) * 7.5), Math.round(12 + Math.sin(t) * 7.5), G[a > 12 ? 4 : 3]); img.px(Math.round(17 + Math.cos(t) * 6.5), Math.round(12 + Math.sin(t) * 6.5), G[2]); }
  for (let x = 14; x < 21; x++) img.px(x, 17, WX[1]); for (const [x, y0] of [[15, 24], [19, 26]]) vline(img, x, y0, 43, Sh[0]);
  // the plaster lost: patches with ragged edges, the brick behind in courses
  for (const [cx, cy, rx, ry] of [[17, 12, 3.4, 3.8], [7, 33, 5, 4], [27, 25, 4, 6], [25, 41, 6, 3]]) for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
    if (!img.a(x, y)) continue; const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, e = u * u + v * v + (hash(x >> 1, y >> 1, 7) - 0.5) * 0.5; if (e > 1.25) continue;
    img.px(x, y, e > 0.95 ? WX[0] : (y % 4 === 3 || (x + (y >> 2) * 3) % 7 === 0) ? Hh[1] : Hh[2]); }
  return done(img);
}
// a holy-water stoup: a half bowl of stone on a corbel, a shell carved on the plate behind
function stoup() {
  const img = new Img(18, 22), sh = new Shape(18, 22);
  sh.rect(3, 0, 12, 10, 1); sh.poly([[0, 10], [18, 10], [15, 15], [3, 15]], 2); sh.rect(0, 9, 18, 2, 3); sh.poly([[6, 15], [12, 15], [10, 21], [8, 21]], 4);
  render(img, sh, { 1: box(Hh, 4, { hi: 1 }), 2: cyl(Hh, 4), 3: box(Hh, 5), 4: box(Hh, 4) });
  for (let k = -2; k <= 2; k++) for (let j = 0; j < 7; j++) over(img, Math.round(9 + k * j * 0.55) , 8 - j, Hh[k > 0 ? 6 : 3]);   // the ribs of the shell
  for (let x = 2; x < 16; x++) img.px(x, 9, x > 10 ? GL[3] : GL[2]);                                      // the water in it
  return done(img);
}
// a funeral helm on its iron spike, the crest on it, the gauntlets hung below
function funeralHelm() {
  const img = new Img(28, 40), sh = new Shape(28, 40);
  sh.rect(12, 18, 3, 16, 1); sh.rect(8, 34, 11, 4, 1); sh.rect(10, 38, 7, 2, 1);                             // the spike and its plate
  render(img, sh, { 1: box(I, 2) });
  const h = new Shape(28, 40); h.ell(13, 12, 8, 8, 1); h.rect(5, 12, 17, 8, 1); h.poly([[19, 10], [25, 12], [24, 18], [19, 19]], 2); h.rect(4, 19, 18, 2, 3);
  render(img, h, { 1: ball(Z.helm, 3), 2: box(Z.helm, 3, { hi: 1 }), 3: box(Z.helm, 2) });
  for (const y of [11, 14]) hline(img, 18, 25, y, Z.helm[0]); for (let y = 6; y < 19; y++) over(img, 12, y, Z.helm[y < 10 ? 5 : 2]);   // the sights, the comb
  const c = new Shape(28, 40); c.poly([[8, 4], [12, 0], [18, 1], [20, 4], [14, 6]], 1); render(img, c, { 1: box(CP, 2, { hi: 1 }) });   // the crest, a red mantling
  for (const [x0, s] of [[3, 0], [20, 1]]) { const g = new Shape(28, 40); g.poly([[x0, 24], [x0 + 5, 24], [x0 + 6, 30], [x0 + 4, 34], [x0 + 1, 34], [x0 - 1, 30]], 1); render(img, g, { 1: box(Z.helm, 3, { hi: 1 }) }); for (const y of [27, 30]) hline(img, x0, x0 + 6, y, Z.helm[1]); img.px(x0 + 2, 23, I[1]); }
  return done(img);
}
// the abbess's portrait in a gilt frame: her black habit and white wimple, the bell on her breast, and where her face was, nothing
function abbessPortrait() {
  const img = new Img(28, 36), sh = new Shape(28, 36); sh.rect(0, 0, 28, 36, 1); render(img, sh, { 1: box(G, 2, { hi: 2 }) });
  for (let y = 3; y < 33; y++) for (let x = 3; x < 25; x++) img.px(x, y, x === 3 || y === 3 ? G[1] : x === 24 || y === 32 ? G[4] : E.deep[2]);
  for (let y = 4; y < 32; y++) for (let x = 4; x < 24; x++) img.px(x, y, E.deep[(x + y) % 9 === 0 && y < 16 ? 3 : 2]);
  const f = new Shape(28, 36); f.poly([[5, 32], [7, 22], [10, 19], [18, 19], [21, 22], [23, 32]], 1); f.poly([[8, 21], [8, 11], [10, 7], [14, 6], [18, 7], [20, 11], [20, 21]], 2);
  render(img, f, { 1: flat(Sh, 0, { tone: (x) => (x > 18 ? 1 : 0) }), 2: flat(Sh, 1, { tone: (x, y) => (x > 18 ? 1 : 0) + (y < 8 ? 1 : 0) }) });
  const w = new Shape(28, 36); w.poly([[10, 11], [18, 11], [18, 19], [14, 21], [10, 19]], 1); render(img, w, { 1: flat(WX, 1, { tone: (x) => (x > 15 ? 1 : 0) }) });   // the wimple
  const v = new Shape(28, 36); v.ell(14, 14, 3, 3.6, 1); render(img, v, { 1: flat(E.deep, 0) });                // her face, gone
  for (const [x, y] of [[12, 12], [13, 13], [15, 15], [16, 16]]) img.px(x, y, E.deep[1]);
  bellG(img, 14, 22, G, 2);
  return done(img);
}
// the preacher's hourglass in an iron frame on a bracket from the wall
function hourglass() {
  const img = new Img(20, 26), sh = new Shape(20, 26);
  sh.rect(0, 4, 2, 10, 1); sh.rect(2, 8, 6, 2, 1); sh.line(2, 13, 7, 9, 1, 1);                              // the bracket's plate and arm
  sh.rect(7, 2, 12, 2, 2); sh.rect(7, 22, 12, 2, 2); sh.rect(7, 4, 1, 18, 3); sh.rect(18, 4, 1, 18, 3);
  render(img, sh, { 1: box(I, 2), 2: box(I, 3), 3: box(I, 3) });
  const g = new Shape(20, 26); g.turn(13, [[4, 4], [8, 3.5], [11, 1], [13, 1], [16, 3.5], [21, 4], [22, 4]], 1); render(img, g, { 1: flat(GL, 0) });
  for (let y = 4; y < 22; y++) for (let x = 9; x < 18; x++) if (img.get(x, y) === GL[0]) { if (y > 17 || (y > 15 && Math.abs(x - 12.5) < 2.5) || (y >= 8 && y < 11 && Math.abs(x - 12.5) < (11 - y) * 1.2)) img.px(x, y, G[y > 19 ? 2 : 3]); else if (x === 16 && y < 9) img.px(x, y, GL[4]); }
  vline(img, 12, 11, 18, G[3]);                                                                              // the thread of sand falling
  return done(img);
}
// a reliquary bust: a veiled head and shoulders in gilt, a jewel at the breast, on a stone corbel
function reliquaryBust() {
  const img = new Img(24, 36), sh = new Shape(24, 36);
  sh.rect(2, 28, 20, 3, 4); sh.poly([[4, 31], [20, 31], [16, 36], [8, 36]], 5);
  sh.poly([[2, 28], [4, 22], [8, 19], [16, 19], [20, 22], [22, 28]], 1); sh.poly([[6, 20], [6, 9], [9, 4], [12, 3], [16, 4], [18, 9], [18, 20]], 2); sh.ell(12.5, 12, 3.5, 4.5, 3);
  render(img, sh, { 1: box(G, 2, { hi: 1 }), 2: box(G, 2, { hi: 1 }), 3: ball(G, 3), 4: box(Hh, 5), 5: box(Hh, 4) });
  for (const [x, y] of [[11, 11], [14, 11]]) img.px(x, y, G[1]); hline(img, 12, 14, 15, G[1]); img.px(14, 13, G[4]);
  for (let y = 9; y < 20; y++) over(img, 7, y, G[1]); for (let y = 22; y < 28; y++) { over(img, 8, y, G[1]); over(img, 16, y, G[4]); }
  stamp(img, ['.g.', 'gRg', '.g.'], { g: G[4], R: GR[3] }, 11, 22);
  return done(img);
}

// ================================================================ the back of the room: under the vault
// the sanctus bell in a little oak yoke, on a chain, its cord let down
function sanctusBell() {
  const img = new Img(20, 44); chainV(img, 10, 0, 12, I);
  const sh = new Shape(20, 44); sh.rect(3, 12, 14, 3, 1); sh.rect(3, 15, 2, 5, 1); sh.rect(15, 15, 2, 5, 1);
  sh.turn(10, [[15, 2], [17, 3.5], [19, 4.5], [24, 5], [27, 6.5], [29, 7.5], [30, 7.5]], 2);
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Bz, 3, { hi: 1 }) });
  for (let x = 2; x < 18; x++) { over(img, x, 26, Bz[2]); over(img, x, 27, Bz[5]); }
  vline(img, 10, 30, 32, I[2]); sphere(img, 10.5, 32.5, 1.5, I, 2); cord(img, 11, 34, 12, 43, WX, 0);
  return done(img);
}
// a brass chandelier: the stem with its knops and great ball, two tiers of S-curved arms with candles
function brassChandelier() {
  const img = new Img(48, 54), flames = []; chainV(img, 24, 0, 10, I);
  const sh = new Shape(48, 54); sh.turn(24, [[10, 1], [14, 1], [15, 2.5], [17, 1], [24, 1.5], [26, 3], [28, 1.5], [36, 1.5], [38, 6], [44, 7], [48, 5], [50, 2], [53, 1]], 1);
  for (const s of [-1, 1]) { sh.curve([[24, 25], [24 + s * 6, 22], [24 + s * 9, 27], [24 + s * 13, 22], [24 + s * 14, 18]], 2, 2); sh.curve([[24, 40], [24 + s * 8, 36], [24 + s * 14, 42], [24 + s * 19, 36], [24 + s * 21, 31]], 2, 2);
    sh.rect(24 + s * 14 - 2, 17, 5, 2, 3); sh.rect(24 + s * 21 - 2, 30, 5, 2, 3); }
  render(img, sh, { 1: cyl(G, 2), 2: box(G, 2, { hi: 1 }), 3: box(G, 3) });
  for (const x of [10, 37, 3, 44]) { const yb = x === 10 || x === 37 ? 17 : 30; flames.push(candle(img, x - 1, yb, 5)); }
  for (let y = 38; y < 50; y++) over(img, 21, y, G[1]);
  return { img: done(img), flames };
}
// a hanging pyx: a gilt dove with its wings lifted under a little fringed canopy, on a chain
function dovePyx() {
  const img = new Img(24, 46); chainV(img, 12, 0, 16, G);
  const sh = new Shape(24, 46); sh.poly([[12, 16], [21, 24], [3, 24]], 1); sh.rect(2, 24, 20, 2, 2);
  sh.ell(12, 37, 6, 3.2, 3); sh.ell(18, 33.5, 2.4, 2.4, 3); sh.poly([[20, 33], [24, 34], [20, 35]], 4); sh.poly([[3, 38], [7, 36], [8, 39], [3, 40]], 3);   // the dove: body, head, beak, tail
  sh.poly([[9, 36], [4, 29], [6, 28], [14, 35]], 5);                                                        // the lifted wing
  render(img, sh, { 1: box(WX, 1, { hi: 1 }), 2: box(G, 3), 3: ball(G, 3), 4: box(G, 2), 5: box(G, 3, { hi: 1 }) });
  for (let x = 3; x < 22; x += 2) { img.px(x, 26, G[3]); img.px(x, 27, G[2]); } img.px(19, 33, E.deep[0]);
  for (let x = 5; x < 13; x++) over(img, x, 31 + Math.round((x - 5) * 0.4), G[2]);
  vline(img, 12, 40, 44, G[2]); sphere(img, 12.5, 44, 1.5, G, 3);
  return done(img);
}
// a hanging lantern: a pointed cap with its ring, six panes of glass with a candle lit within, a base cone
function hangingLantern() {
  const img = new Img(20, 44); chainV(img, 10, 0, 8, I);
  const sh = new Shape(20, 44); sh.ring(10, 10, 1, 2.6, 1); sh.poly([[10, 11], [17, 19], [3, 19]], 2); sh.rect(2, 19, 16, 2, 3); sh.rect(2, 33, 16, 2, 3); sh.poly([[4, 35], [16, 35], [10, 42]], 2);
  render(img, sh, { 1: box(I, 2), 2: box(I, 2, { hi: 1 }), 3: box(I, 3) });
  for (let y = 21; y < 33; y++) for (let x = 3; x < 17; x++) img.px(x, y, (x === 3 || x === 9 || x === 16) ? I[x === 16 ? 3 : 1] : x > 12 ? GL[4] : x > 9 ? GL[3] : GL[2]);
  for (let y = 26; y < 33; y++) { img.px(5, y, WX[1]); img.px(6, y, WX[2]); }
  return { img: done(img), flames: [[6, 26]] };
}
// a votive crown: three chains to a ring, a gilt band set with stones, pendants hanging from it, the bell at its heart
function votiveCrown() {
  const img = new Img(28, 44); chainV(img, 14, 0, 6, G); for (const s of [-1, 0, 1]) chainS(img, 14, 6, 14 + s * 10, 18, G);
  const sh = new Shape(28, 44); sh.rect(2, 18, 24, 7, 1); sh.rect(1, 17, 26, 2, 2); sh.rect(1, 24, 26, 2, 2);
  render(img, sh, { 1: cylH(G, 2), 2: box(G, 3) });
  for (const [x, R] of [[4, GR], [10, GL], [16, GR], [22, GL]]) stamp(img, ['ab', 'cb'], { a: R[3], b: R[2], c: R[1] }, x, 20);
  for (const x of [5, 11, 17, 23]) { vline(img, x, 26, 31, G[2]); stamp(img, ['xX', 'xX', '.x'], { x: G[3], X: G[4] }, x - 1, 31); }
  vline(img, 14, 26, 30, G[2]); smallBell(img, 14, 30, G, 2); bellG(img, 14, 33, G, 2);
  return done(img);
}
// three bats roosting, hung by their feet from the vault, wings wrapped, ears down
function bats() {
  const img = new Img(34, 18), B = Z.hair;
  const bat = (x0, len) => { const s = new Shape(34, 18); s.rect(x0 + 2, 0, 1, 2, 1); s.rect(x0 + 5, 0, 1, 2, 1); s.poly([[x0 + 1, 2], [x0 + 7, 2], [x0 + 8, len - 4], [x0 + 6, len - 1], [x0 + 2, len - 1], [x0, len - 4]], 2);
    s.poly([[x0 + 1, len - 2], [x0 + 1, len + 1], [x0 + 3, len - 1]], 3); s.poly([[x0 + 7, len - 2], [x0 + 7, len + 1], [x0 + 5, len - 1]], 3);
    render(img, s, { 1: box(B, 1), 2: cyl(E.deep, 3, { hi: 0 }), 3: box(E.deep, 4) });
    for (let y = 4; y < len - 3; y++) over(img, x0 + 4, y, E.deep[2]); img.px(x0 + 3, len - 2, CP[3]); img.px(x0 + 5, len - 2, CP[3]); };
  bat(2, 13); bat(13, 16); bat(24, 12);
  return done(img);
}
// a pulley block on its hook in the vault, the chain over its wheel, a hook on one end and a weight on the other
function pulley() {
  const img = new Img(20, 58);
  const sh = new Shape(20, 58); sh.rect(9, 0, 2, 4, 1); sh.ring(10, 5, 1, 2.5, 1); sh.rect(4, 7, 12, 3, 2); sh.ring(10, 14, 2, 5.5, 3); sh.rect(4, 10, 2, 6, 2); sh.rect(14, 10, 2, 6, 2);
  render(img, sh, { 1: box(I, 2), 2: box(I, 3), 3: box(Wd, 3, { hi: 1 }) });
  sphere(img, 10, 14, 1.6, I, 3);
  chainV(img, 4, 15, 50, I); chainV(img, 16, 15, 34, I);
  const h = new Shape(20, 58); h.ring(5, 53, 1.5, 3.5, 1, -Math.PI * 0.2, Math.PI * 1.1); h.rect(4, 49, 2, 2, 1); h.rect(13, 34, 7, 8, 2);
  render(img, h, { 1: box(I, 3), 2: box(I, 2, { hi: 2 }) });
  for (const y of [36, 39]) hline(img, 14, 19, y, I[1]);
  return done(img);
}
// a votive ship hung on its cords: a carrack, the castle at the stern, one mast, the sail furled, a pennant
function votiveShip() {
  const img = new Img(36, 48); for (const x of [8, 28]) cord(img, 18, 0, x, 22, WX, 0);
  const sh = new Shape(36, 48);
  sh.poly([[1, 32], [35, 32], [31, 41], [26, 44], [9, 44], [4, 40]], 1); sh.rect(24, 26, 10, 6, 2); sh.rect(1, 28, 7, 4, 2);   // the hull, the castles
  sh.rect(17, 8, 2, 24, 3); sh.rect(11, 14, 14, 2, 3); sh.line(18, 8, 2, 30, 4, 1); sh.line(18, 8, 34, 26, 4, 1);
  render(img, sh, { 1: box(Wd, 2, { hi: 1 }), 2: box(Wd, 3), 3: box(Wd, 3), 4: { c: Wd[1] } });
  const s = new Shape(36, 48); s.rect(11, 16, 14, 3, 1); render(img, s, { 1: cylH(WX, 0) });
  for (let x = 5; x < 32; x++) { over(img, x, 35, G[2]); } for (let x = 8; x < 30; x += 4) { over(img, x, 38, Wd[0]); over(img, x + 1, 38, Wd[0]); }   // a gilt rail, the gunports
  stamp(img, ['xxxX', 'xxX.', 'xX..'], { x: CP[2], X: CP[3] }, 19, 6);
  return done(img);
}
// an ostrich egg hung under the lamps: a cord, a gilt cap, the white egg, a red tassel below
function ostrichEgg() {
  const img = new Img(14, 44); cord(img, 7, 0, 7, 20, G, 2);
  const sh = new Shape(14, 44); sh.ell(7, 29, 5.5, 7, 1); sh.rect(4, 20, 6, 3, 2); sh.rect(6, 36, 2, 2, 2);
  render(img, sh, { 1: ball(WX, 0), 2: box(G, 3) });
  for (let j = 0; j < 6; j++) for (let i = -1 - (j >> 1); i <= 1 + (j >> 1); i++) if (j < 5 || Math.abs(i) < 2) img.px(7 + i, 38 + j, CP[i > 0 ? 3 : i < -1 ? 1 : 2]);
  return done(img);
}

export const MORE2_BACK = [
  { k: 'crackedBell', at: 'floor', paint: crackedBell, weight: 1.3 },
  { k: 'abbessThrone', at: 'floor', paint: abbessThrone, weight: 1.2 },
  { k: 'pews', at: 'floor', paint: pews, weight: 1.3 },
  { k: 'coffinEmpty', at: 'floor', paint: coffinEmpty, weight: 1.2 },
  { k: 'vestmentPress', at: 'floor', paint: vestmentPress, weight: 0.9 },
  { k: 'roodScreen', at: 'floor', paint: roodScreen, weight: 0.9 },
  { k: 'ewerStand', at: 'floor', paint: ewerStand, weight: 1 },
  { k: 'ladder', at: 'floor', paint: ladder, weight: 0.8 },
  { k: 'embroideryFrame', at: 'floor', paint: embroideryFrame, weight: 1.1 },
  { k: 'openSarcophagus', at: 'floor', paint: openSarcophagus, weight: 1.1 },
  { k: 'processional', at: 'floor', paint: processional, weight: 1 },
  { k: 'emptyHabit', at: 'floor', paint: emptyHabit, weight: 1.3 },
  { k: 'wallMonument', at: 'wall', paint: wallMonument, lift: [3, 5], weight: 1.1 },
  { k: 'skullNiche', at: 'wall', paint: skullNiche, lift: [2, 4], weight: 1.1 },
  { k: 'exVotoBoard', at: 'wall', paint: exVotoBoard, lift: [2, 4], weight: 0.9 },
  { k: 'fresco', at: 'wall', paint: fresco, lift: [3, 5], weight: 1.2 },
  { k: 'stoup', at: 'wall', paint: stoup, lift: [2, 3], weight: 1 },
  { k: 'funeralHelm', at: 'wall', paint: funeralHelm, lift: [3, 5], weight: 1 },
  { k: 'abbessPortrait', at: 'wall', paint: abbessPortrait, lift: [3, 5], weight: 1.3 },
  { k: 'hourglass', at: 'wall', paint: hourglass, lift: [3, 4], weight: 0.9 },
  { k: 'reliquaryBust', at: 'wall', paint: reliquaryBust, lift: [2, 4], weight: 1 },
  { k: 'sanctusBell', at: 'ceil', paint: sanctusBell, weight: 1.1 },
  { k: 'brassChandelier', at: 'ceil', paint: brassChandelier, weight: 1.1 },
  { k: 'dovePyx', at: 'ceil', paint: dovePyx, weight: 1 },
  { k: 'hangingLantern', at: 'ceil', paint: hangingLantern, weight: 1 },
  { k: 'votiveCrown', at: 'ceil', paint: votiveCrown, weight: 1 },
  { k: 'bats', at: 'ceil', paint: bats, weight: 1 },
  { k: 'pulley', at: 'ceil', paint: pulley, weight: 0.8 },
  { k: 'votiveShip', at: 'ceil', paint: votiveShip, weight: 0.9 },
  { k: 'ostrichEgg', at: 'ceil', paint: ostrichEgg, weight: 0.9 },
];
export const MORE2 = [...MORE2_BACK];
