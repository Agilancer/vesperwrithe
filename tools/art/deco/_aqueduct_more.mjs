// More of the Drowned Aqueduct (tools/art/deco/aqueduct.mjs takes this list in): ten pieces for the back of the room
// (an undershot water wheel, a bell buoy hauled out, a capstan, the ribs of a barge, a wharf crane, crossed oars, a
// tablet of the Leviathan, a great pike on a board, a chain of buckets, a pipe down out of the vault) and ten for the
// front layer, drawn over the hero: low things on the walk (lily pads, a coiled hawser, the bones of a fish, a broken
// pipe, a spilled bucket, a kerb with its cleat) and short things high under the vault (weed, a block and tackle, a
// net, a pipe on its hangers). Same grey stone, moss, oak, iron and green bronze; one light, upper right.
import { Img, Shape, render, outline, stamp, sphere, chainV, cord, idx, E, Z, HP, hash, lerp } from './_brush.mjs';

const St = E.stone, Gr = E.grass, Lf = E.leaf, W = E.water, GL = E.glass, I = E.iron, Wd = E.wood, Ea = E.earth, Bz = E.bronze, Rs = HP.rust, Bn = Z.bone, OL = St[0];
const VG = [E.verdigris[0], E.verdigris[1], E.verdigris[2], HP.verdigris[1]];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
// a bead of water, two pixels
const drip = (img, x, y) => { img.px(x, y, GL[3]); img.px(x, y + 1, GL[4]); };
// a 2 x 2 patch (rust, verdigris, moss): only where something is painted
const patch = (img, x, y, a, b) => { for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) if (img.a(x + i, y + j)) img.px(x + i, y + j, j ? b : a); };
// moss along the lit top of whatever stands in the columns x0..x1: `rows` deep
const moss = (img, x0, x1, rows = 2) => { for (let x = x0; x <= x1; x++) for (let y = 0; y < img.h; y++) if (img.a(x, y)) { for (let j = 0; j < rows; j++) if (img.a(x, y + j)) img.px(x, y + j, Gr[j === 0 ? 4 : j === 1 ? 3 : 2]); break; } };
// a turned thing lying on its side: the profile r(t) along an axis from (x0, y0), tilted by `a`; banded from the top
function lying(img, x0, y0, a, len, r, R, b, inner) { const ca = Math.cos(a), sa = Math.sin(a);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const dx = x + 0.5 - x0, dy = y + 0.5 - y0, t = dx * ca + dy * sa, q = -dx * sa + dy * ca; if (t < 0 || t > len) continue; const rr = r(t); if (rr <= 0 || Math.abs(q) > rr) continue;
    const v = q / rr, c = inner && inner(t, q, rr); img.px(x, y, c || idx(R, b + (v < -0.75 ? 1 : v < -0.25 ? 2 : v < 0.2 ? 1 : v < 0.7 ? 0 : -1))); } }

// ================================================================ the back of the room
// an undershot water wheel on its stone pier, stopped: oak rim and arms, floats round it, its foot in a trough
function waterWheel() {
  const img = new Img(64, 68), cx = 32, cy = 31, sh = new Shape(64, 68);
  sh.rect(26, 31, 12, 28, 1); sh.rect(23, 27, 18, 4, 2); render(img, sh, { 1: box(St, 3), 2: box(St, 4) });
  for (let y = 36; y < 58; y += 8) for (let x = 27; x < 37; x++) img.px(x, y, St[2]);
  const T = Math.PI * 2;
  for (let y = 0; y < 62; y++) for (let x = 0; x < 64; x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), lit = dx - dy;
    const k16 = (a / T) * 16, p16 = Math.abs(k16 - Math.round(k16)) * (T / 16) * d, k8 = (a / T) * 8, p8 = Math.abs(k8 - Math.round(k8)) * (T / 8) * d;
    if (d <= 31.5 && d > 25.5) { const k16 = (a / T) * 16 - 0.5, f = k16 - Math.round(k16), q = f * (T / 16) * d; if ((q > -1.2 && q < 1.2) || (d > 28.3 && q >= 1.2 && q < 4.4)) img.px(x, y, d > 30.5 ? Wd[lit > 0 ? 5 : 3] : q >= 1.2 ? Wd[d < 29.4 ? 2 : lit > -10 ? 4 : 3] : q < -0.2 ? Wd[2] : Wd[lit > 10 ? 5 : lit > -14 ? 4 : 3]); }   // the floats: sixteen boards set between the arms, each with its lip, so the rim reads as buckets, not teeth
    else if (d <= 26 && d > 21) img.px(x, y, d > 25 ? Wd[lit > 0 ? 5 : 2] : d < 22 ? Wd[1] : Math.abs(k16 - Math.floor(k16) - 0.5) * (T / 16) * d < 0.6 ? Wd[1] : Wd[lit > 16 ? 4 : lit > -16 ? 3 : 2]);   // the rim, its felloes
    else if (d <= 21 && d > 5) { if (p8 < 1.6) { const side = Math.sin((k8 - Math.round(k8)) * 0.8 + a) ; img.px(x, y, Wd[p8 > 0.8 && (dx * Math.sin(Math.round(k8) * T / 8) - dy * Math.cos(Math.round(k8) * T / 8)) * (k8 - Math.round(k8)) < 0 ? 2 : lit > 6 ? 4 : 3]); } else if (d > 11.5 && d <= 13.5) img.px(x, y, Wd[d > 12.5 ? (lit > 0 ? 3 : 1) : 2]); }   // eight arms, a brace ring
    else if (d <= 5) img.px(x, y, I[d > 4 ? 1 : lit > 2 ? 4 : lit > -2 ? 3 : 2]);                                                         // the nave, iron bound
  }
  img.px(32, 30, Bz[5]); img.px(33, 30, Bz[4]); img.px(32, 31, Bz[3]); img.px(33, 31, Bz[3]);
  for (let y = 40; y < 62; y++) for (let x = 2; x < 30; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > 21 && d <= 26 && img.a(x, y) && hash(x >> 1, y >> 1, 5) < 0.5) img.px(x, y, Gr[hash(x >> 1, y >> 1, 9) < 0.5 ? 3 : 2]); }   // the weed on its wet side
  for (let x = 6; x < 58; x++) for (let y = 54; y < 58; y++) img.px(x, y, y === 54 ? (x % 7 < 3 ? GL[4] : GL[3]) : y === 55 ? W[3] : W[2]);   // the race the wheel stands in
  const t = new Shape(64, 68); t.rect(3, 58, 58, 3, 1); t.rect(3, 53, 4, 5, 1); t.rect(57, 53, 4, 5, 1); t.rect(5, 61, 54, 7, 2); render(img, t, { 1: box(St, 4), 2: box(St, 3) });
  for (let x = 12; x < 58; x += 14) for (let y = 62; y < 67; y++) img.px(x, y, St[2]);
  moss(img, 4, 19, 2); moss(img, 44, 51, 1);
  drip(img, 55, 44); drip(img, 52, 51); drip(img, 9, 47);
  return done(img);
}
// a bell buoy hauled out of the channel: a tarred float, an iron cage, the tide bell green in it
function bellBuoy() {
  const img = new Img(40, 54), sh = new Shape(40, 54), cx = 20;
  sh.line(15, 40, 18, 9, 5, 2); sh.line(24, 40, 21, 9, 5, 2);                                           // the far bars of the cage
  render(img, sh, { 5: { R: I, b: 1, mode: 'flat' } });
  const b = new Shape(40, 54); b.rect(19, 9, 2, 4, 1); b.turn(cx, [[13, 2.5], [15, 4.5], [19, 5.5], [25, 6.5], [29, 8.5], [31, 10], [32, 10]], 2); b.rect(19, 33, 2, 2, 3);
  render(img, b, { 1: box(I, 3), 2: cyl(Bz, 3), 3: box(Bz, 2) }); sphere(img, cx, 36, 2, Bz, 2);
  for (let x = 10; x < 30; x++) { if (img.a(x, 18)) img.px(x, 18, Bz[1]); if (img.a(x, 29)) img.px(x, 29, Bz[1]); }
  for (const [x, y] of [[14, 21], [15, 25], [22, 22], [12, 27], [24, 15], [17, 15]]) patch(img, x, y, VG[2], VG[1]);
  const f = new Shape(40, 54); f.line(4, 41, 15, 8, 1, 2); f.line(35, 41, 24, 8, 2, 2); f.rect(14, 5, 12, 3, 3); f.ring(20, 3, 1.4, 3.2, 3);
  f.turn(cx, [[41, 16], [43, 19], [49, 19], [52, 16], [54, 13]], 4);
  render(img, f, { 1: box(I, 2, { hi: 1 }), 2: box(I, 3, { hi: 1 }), 3: box(I, 3), 4: cyl(Wd, 2) });
  for (const y of [43, 49]) for (let x = 0; x < 40; x++) if (img.a(x, y)) img.px(x, y, I[x > 26 ? 4 : x > 8 ? 3 : 2]);
  for (let x = 2; x < 38; x++) if (img.a(x, 51) && (x >> 1) % 3) { img.px(x, 51, Gr[x > 24 ? 3 : 2]); if ((x >> 1) % 2) img.px(x, 50, Gr[3]); }   // the weed along its waterline
  patch(img, 9, 30, Rs[1], Rs[0]); patch(img, 29, 24, Rs[1], Rs[0]);
  return done(img);
}
// a capstan: an oak barrel with its whelps, three bars shipped in the head, a hawser round it, an iron pawl ring
function capstan() {
  const img = new Img(46, 34), sh = new Shape(46, 34), cx = 23;
  sh.rect(11, 30, 24, 4, 1);                                                                           // a stone bed
  sh.turn(cx, [[10, 7], [14, 5], [20, 4.5], [25, 7], [27, 8]], 2); sh.rect(14, 27, 18, 3, 3);               // the barrel, the pawl ring
  sh.rect(15, 3, 16, 3, 4); sh.rect(14, 5, 18, 6, 5);                                                   // the drumhead
  sh.rect(0, 6, 14, 3, 6); sh.rect(32, 6, 14, 3, 6); sh.rect(21, 6, 4, 4, 7);                            // two bars, the end of a third
  render(img, sh, { 1: box(St, 3), 2: cyl(Wd, 3, { tone: (x) => (x % 4 === 0 ? -1 : 0) }), 3: box(I, 3), 4: box(Wd, 4), 5: cyl(Wd, 3, { hi: 0 }), 6: box(Wd, 3), 7: box(Wd, 4) });
  img.px(22, 7, Wd[1]); img.px(23, 7, Wd[1]); img.px(22, 8, Wd[1]); img.px(23, 8, Wd[1]);
  for (const y of [15, 17, 19, 21]) for (let x = 16; x < 31; x++) if (img.a(x, y)) { img.px(x, y, Ea[(x >> 1) % 2 ? 5 : 4]); img.px(x, y + 1, Ea[x > 25 ? 4 : 3]); }   // the hawser, four turns
  cord(img, 30, 22, 44, 33, Ea, 4, 2); cord(img, 30, 23, 43, 33, Ea, 3, 2);
  for (const x of [16, 22, 28]) { img.px(x, 28, I[5]); img.px(x + 1, 28, I[1]); }
  for (const x of [13, 31]) { img.px(x, 6, I[4]); img.px(x, 7, I[3]); img.px(x, 8, I[2]); }
  return done(img);
}
// what is left of a barge: the keel, the stem and seven ribs, two strakes still nailed to them, weed on the lot
function bargeRibs() {
  const img = new Img(72, 36), sh = new Shape(72, 36);
  const top = (x) => (x < 15 ? 19 : x < 25 ? 23 : x < 31 ? 28 : x < 45 ? 22 : x < 53 ? 26 : 23), sheer = (x) => Math.round(3 + (1 - ((x - 34) / 30) ** 2) * 8);
  const ribs = [[11, 0], [19, 0], [27, 6], [35, 0], [43, 0], [51, 4], [58, 0]];
  for (const [x, cut] of ribs) { const lean = x < 34 ? -2 : x > 36 ? 2 : 0, y0 = sheer(x) + cut; sh.line(x + 0.5, 32, x + 0.5 + (lean * (32 - y0)) / 26, y0, 3, 2); }   // the ribs, sprung out as she rose to bow and stern, two broken short
  for (let x = 6; x < 63; x++) for (let y = top(x); y < 32; y++) sh.set(x, y, 4);                         // the strakes still on her
  sh.poly([[3, 32], [62, 32], [64, 36], [1, 36]], 1);                                                   // the keel
  sh.curve([[62, 33], [66, 24], [68, 12], [66, 2]], 2, 3); sh.line(5, 33, 3, 9, 2, 3);                   // the stem, the sternpost
  sh.poly([[3, 9], [21, 6], [24, 8], [21, 9], [3, 12]], 5);                                             // a length of her wale, sprung at its end
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 3, { hi: 1 }), 3: box(Wd, 3, { hi: 2 }), 4: { R: Wd, b: 2, mode: 'box', hi: 2, tone: (x, y) => ((y - 23) % 4 === 0 ? -1 : 0) }, 5: box(Wd, 3, { hi: 1 }) });
  for (const [x] of ribs) for (const y of [25, 29]) if (sh.get(x, y) === 4) { img.px(x, y, I[4]); img.px(x + 1, y, I[2]); }   // her nails
  for (const [x0, x1] of [[6, 13], [33, 41], [54, 60]]) for (let x = x0; x < x1; x++) { const y = top(x); img.px(x, y, Gr[4]); if ((x >> 1) % 2) img.px(x, y + 1, Gr[3]); }
  for (const [x, n] of [[19, 5], [43, 4], [58, 6], [66, 5]]) for (let j = 0; j < n; j++) for (const i of [0, 1]) { const y = (x === 66 ? 2 : sheer(x)) + j; if (img.a(x + i, y)) img.px(x + i, y, Gr[j < 2 ? 4 : 3]); }
  for (const [x, len] of [[9, 4], [37, 5], [47, 3]]) for (let j = 0; j < len; j++) { img.px(x, 31 + j, Gr[2]); img.px(x + 1, 31 + j, Gr[j < 2 ? 3 : 2]); }
  const m = new Shape(72, 36); m.poly([[0, 36], [3, 31], [12, 29], [24, 30], [34, 28], [46, 29], [58, 30], [69, 31], [72, 36]], 1);   // the silt she is sunk in
  render(img, m, { 1: { R: Ea, b: 3, mode: 'box', hi: 1, tone: (x, y) => (hash(x >> 1, y >> 1, 21) < 0.2 ? -1 : 0) } });
  for (let x = 2; x < 70; x++) if ((x >> 1) % 4 !== 3) for (let y = 26; y < 36; y++) if (m.get(x, y)) { img.px(x, y, Gr[x > 40 ? 4 : 3]); if ((x >> 1) % 2) img.px(x, y + 1, Gr[2]); break; }
  return done(img);
}
// a wharf crane: an oak post on a stone foot, a jib and its strut, a sheave at the jib's end, a chain and its hook
function crane() {
  const img = new Img(46, 70), sh = new Shape(46, 70);
  sh.rect(2, 64, 20, 6, 1); sh.rect(5, 60, 14, 4, 2);
  sh.rect(9, 8, 6, 52, 3);                                                                             // the post
  sh.rect(4, 4, 38, 5, 4);                                                                             // the jib
  sh.line(14, 36, 33, 9, 5, 3);                                                                        // its strut
  sh.rect(7, 3, 10, 2, 6); sh.rect(7, 9, 10, 2, 6); sh.rect(8, 34, 8, 3, 6);                             // iron straps
  render(img, sh, { 1: box(St, 3), 2: box(St, 4), 3: box(Wd, 3, { tone: (x, y) => (hash(x, y >> 3, 3) < 0.22 ? -1 : 0) }), 4: box(Wd, 3), 5: box(Wd, 2, { hi: 1 }), 6: box(I, 3) });
  sphere(img, 39.5, 8.5, 4, I, 3); img.px(39, 8, Bz[4]); img.px(40, 8, Bz[5]); img.px(39, 9, Bz[2]); img.px(40, 9, Bz[3]);   // the sheave
  chainV(img, 40, 13, 34);
  const h = new Shape(46, 70); h.rect(39, 34, 3, 3, 1); h.ring(40.5, 40.5, 2.2, 4.2, 2, -0.9, Math.PI * 0.95); render(img, h, { 1: box(I, 4), 2: box(I, 3, { hi: 1 }) });
  const w = new Shape(46, 70); w.rect(14, 46, 5, 6, 1); w.rect(19, 48, 6, 2, 2); w.rect(24, 48, 2, 7, 2); render(img, w, { 1: cylH(I, 2), 2: box(I, 3) });   // the winch and its crank
  img.px(24, 55, Wd[4]); img.px(25, 55, Wd[5]); img.px(24, 56, Wd[2]); img.px(25, 56, Wd[3]);
  chainV(img, 17, 11, 46);
  moss(img, 2, 8, 2); patch(img, 30, 5, Rs[1], Rs[0]);
  return done(img);
}
// two oars crossed on the wall on an iron hook, a coil of line hung over them
function oars() {
  const img = new Img(42, 44), sh = new Shape(42, 44);
  sh.line(36, 42, 11, 12, 1, 2); sh.poly([[12, 14], [7, 10], [2, 1], [5, 0], [13, 7], [15, 11]], 1);         // the far oar: loom and blade
  render(img, sh, { 1: box(Wd, 2, { hi: 1 }) });
  const s2 = new Shape(42, 44); s2.line(5, 42, 30, 12, 2, 2); s2.poly([[29, 14], [34, 10], [39, 1], [36, 0], [28, 7], [26, 11]], 2); render(img, s2, { 2: box(Wd, 3, { hi: 1 }) });
  for (const [x, y] of [[4, 2], [5, 4], [7, 7], [9, 9]]) { img.px(x, y, Wd[1]); img.px(x + 1, y + 1, Wd[1]); }
  for (const [x, y] of [[37, 2], [36, 4], [34, 7], [32, 9]]) { img.px(x, y, Wd[5]); img.px(x - 1, y + 1, Wd[5]); }
  for (const [x, y] of [[9, 36], [10, 35], [32, 36], [31, 35], [10, 37], [31, 37]]) if (img.a(x, y)) img.px(x, y, Ea[4]);                 // the leathers
  const r = new Shape(42, 44); r.ring(21, 30, 4.5, 8, 1); render(img, r, { 1: { R: Ea, b: 3, mode: 'box', hi: 2, tone: (x, y) => ((x + y) % 4 < 2 ? 1 : 0) } });   // the coil
  const k = new Shape(42, 44); k.rect(19, 19, 4, 5, 1); render(img, k, { 1: box(I, 3) });
  return done(img);
}
// a stone tablet of the Leviathan: the serpent rearing, two humps of its back and its fluke out of the waves, cut in relief, a moulded frame
function serpentTablet() {
  const img = new Img(40, 36), sh = new Shape(40, 36);
  sh.rect(0, 0, 40, 36, 1); sh.rect(3, 3, 34, 30, 2);
  render(img, sh, { 1: box(St, 4), 2: { R: St, b: 2, mode: 'flat' } });
  for (let x = 3; x < 37; x++) img.px(x, 3, St[1]); for (let y = 3; y < 33; y++) img.px(3, y, St[1]);
  const s = new Shape(40, 36);
  s.ring(12.5, 27.5, 2.2, 5.8, 1, -Math.PI, 0); s.ring(23.5, 27.5, 2.2, 5.8, 1, -Math.PI, 0);              // two humps of its back out of the water
  s.curve([[7, 27], [6, 22], [7, 18]], 1, 3); s.poly([[4, 19], [2, 12], [5, 13], [7, 16], [9, 13], [12, 12], [10, 19]], 3);   // the tail and its forked fluke
  s.curve([[30, 27], [29.5, 21], [30, 16], [31, 13]], 1, 4);                                               // the neck, rearing
  s.poly([[27, 9], [31, 7], [35, 8], [36, 11], [33, 12], [36, 14], [33, 15], [29, 14], [27, 12]], 2);       // the head: brow, the jaw dropped open
  s.poly([[29, 7], [30, 4], [32, 7]], 3); s.poly([[11, 23], [12.5, 19], [14, 23]], 3); s.poly([[22, 23], [23.5, 19], [25, 23]], 3);   // a horn, the fins on its humps
  render(img, s, { 1: box(St, 5, { hi: 2, lo: 2 }), 2: box(St, 5, { hi: 2 }), 3: box(St, 4, { hi: 2 }) });
  img.px(31, 9, St[1]); img.px(32, 9, St[1]); img.px(31, 10, St[1]); img.px(32, 10, St[1]);               // its eye
  for (let x = 32; x < 35; x++) img.px(x, 13, St[1]);                                                      // the throat between its jaws
  for (let x = 4; x < 36; x++) { const ph = (x + 1) % 6, y = 27 + (ph < 2 ? 0 : ph < 4 ? 1 : 2); img.px(x, y, St[6]); img.px(x, y + 1, St[4]); for (let yy = y + 2; yy < 32; yy++) img.px(x, yy, St[yy === y + 2 ? 3 : 2]); if (ph === 0) { img.px(x, y - 1, St[6]); img.px(x + 1, y - 1, St[5]); } }   // the waves: curling crests over the swell
  moss(img, 0, 14, 2); for (const [x, len] of [[6, 3], [7, 2], [30, 3]]) for (let j = 0; j < len; j++) img.px(x, 33 + j, Gr[2]);
  return done(img);
}
// a great pike taken from the channel, stuffed and set on an oak board, a bronze label under it
function pikeBoard() {
  const img = new Img(52, 22), sh = new Shape(52, 22);
  sh.poly([[3, 1], [49, 1], [52, 4], [52, 18], [49, 21], [3, 21], [0, 18], [0, 4]], 1);
  render(img, sh, { 1: box(Wd, 2, { hi: 1 }) });
  for (let x = 2; x < 50; x++) if (hash(x >> 2, 1, 4) < 0.5) img.px(x, 4 + (x >> 3) % 2 * 13, Wd[1]);
  const f = new Shape(52, 22);
  f.poly([[4, 10], [9, 7], [20, 6], [34, 7], [41, 9], [41, 12], [34, 14], [20, 15], [10, 13], [4, 12]], 1);   // the body, long
  f.poly([[41, 9], [47, 5], [49, 6], [46, 10.5], [49, 15], [47, 16], [41, 12]], 2);                          // the tail
  f.poly([[30, 7], [33, 3], [38, 4], [37, 8]], 2); f.poly([[30, 14], [33, 17], [37, 17], [36, 13]], 2); f.poly([[15, 14], [16, 17], [20, 17], [20, 15]], 2);   // fins set far back, one under the throat
  render(img, f, { 1: { R: Gr, b: 3, mode: 'cylH', side: 0 }, 2: box(Gr, 2, { hi: 1 }) });
  for (let x = 6; x < 40; x++) for (const y of [12, 13, 14]) if (f.get(x, y) === 1 && f.get(x, y + 1) !== 1) { img.px(x, y, Bn[1]); if (f.get(x, y - 1) === 1 && x > 8) img.px(x, y - 1, Bn[2]); }   // the pale belly
  for (const [x, y] of [[14, 9], [18, 8], [22, 10], [26, 8], [30, 10], [34, 9]]) { img.px(x, y, Gr[5]); img.px(x + 1, y, Gr[5]); }   // its bars
  stamp(img, ['.kk', 'kBk', '.kk'], { k: Lf[1], B: Bn[3] }, 6, 8);                                         // the eye
  for (let x = 2; x < 9; x++) img.px(x, 11 + (x < 5 ? 1 : 0), Lf[1]);                                    // the long jaw, shut
  for (let x = 20; x < 32; x++) img.px(x, 18, Bz[x % 5 === 0 ? 2 : 4]); for (let x = 20; x < 32; x++) img.px(x, 19, Bz[2]);
  return done(img);
}
// a chain of buckets let down from the vault, as the wheel used to lift them: two oak buckets on their bails
function bucketChain() {
  const img = new Img(22, 62); chainV(img, 11, 0, 14);
  const one = (y, wet) => { const sh = new Shape(22, 62); sh.ring(11, y + 5, 5, 6.6, 3, -Math.PI, 0); sh.turn(11, [[y + 5, 6.5], [y + 7, 6.5], [y + 16, 5], [y + 17, 5]], 1);
    render(img, sh, { 1: cyl(Wd, 3, { tone: (x) => (x % 3 === 0 ? -1 : 0) }), 3: box(I, 3, { hi: 1 }) });
    for (const yy of [y + 8, y + 14]) for (let x = 0; x < 22; x++) if (sh.get(x, yy) === 1) img.px(x, yy, I[x > 13 ? 4 : x > 8 ? 3 : 2]);
    for (let x = 6; x < 17; x++) if (sh.get(x, y + 5) === 1) img.px(x, y + 5, wet ? (x > 12 ? GL[3] : W[3]) : Wd[1]); };
  one(13, 0); chainV(img, 11, 31, 40); one(39, 1);
  drip(img, 8, 58); drip(img, 13, 60);
  for (let j = 0; j < 5; j++) { img.px(6, 47 + j, Gr[j < 2 ? 3 : 2]); img.px(7, 48 + j, Gr[2]); }
  return done(img);
}
// a great iron pipe down out of the vault through a stone collar, an elbow, a stop-wheel on it; its mouth still weeps
function dropPipe() {
  const img = new Img(38, 42), sh = new Shape(38, 42);
  sh.rect(2, 0, 18, 4, 1);                                                                             // the collar
  sh.rect(6, 4, 10, 24, 2);                                                                            // the fall
  sh.rect(6, 24, 26, 10, 4); sh.ell(9, 29, 5, 6, 4);                                                    // the elbow and the run
  sh.rect(30, 22, 4, 14, 5);                                                                           // the flange at its mouth
  render(img, sh, { 1: box(St, 4), 2: cyl(I, 2), 4: cylH(I, 2, { side: 0 }), 5: box(I, 3) });
  for (let y = 25; y < 33; y++) for (let x = 34; x < 36; x++) img.px(x, y, y < 27 || y > 30 ? I[2] : I[0]);   // the bore
  for (const y of [24, 28, 33]) { img.px(31, y, I[5]); img.px(32, y, I[1]); }
  for (let y = 6; y < 20; y++) for (let x = 3; x < 19; x++) { const dx = x + 0.5 - 11, dy = y + 0.5 - 13, d = Math.hypot(dx, dy);   // the stop-wheel, face on: rim, four arms, a boss
    if (d < 7 && d >= 5) img.px(x, y, Bz[dx - dy > 3 ? 5 : dx - dy > -4 ? 4 : 2]); else if (d < 5 && (Math.abs(dx) < 1 || Math.abs(dy) < 1)) img.px(x, y, Bz[d < 2 ? 5 : 3]); }
  for (const [x, y] of [[8, 22], [18, 29], [25, 31]]) patch(img, x, y, Rs[1], Rs[0]);
  for (let j = 0; j < 4; j++) { img.px(33, 36 + j, VG[j < 2 ? 2 : 1]); img.px(32, 36 + j, VG[1]); } drip(img, 35, 34); drip(img, 35, 39);
  moss(img, 2, 8, 1);
  return done(img);
}

// ================================================================ the front layer (drawn over the hero)
// a puddle on the walk and the lily pads in it, one in flower
function lilyPads() {
  const img = new Img(42, 11);
  for (let y = 4; y < 11; y++) for (let x = 0; x < 42; x++) { const u = (x + 0.5 - 21) / 21, v = (y + 0.5 - 7.5) / 3.5; if (u * u + v * v <= 1) img.px(x, y, y === 4 ? W[3] : v > 0.4 ? W[1] : W[2]); }
  for (let x = 24; x < 34; x++) if (img.a(x, 5)) img.px(x, 5, GL[3]);
  for (const [cx, cy, rx, b] of [[9, 7.5, 5, 3], [21, 6.5, 6, 3], [33, 8, 5, 3]]) { const sh = new Shape(42, 11); sh.ell(cx, cy, rx, 2, 1); render(img, sh, { 1: box(Gr, b, { hi: 2, lo: 1, rt: 0, lf: 0 }) });
    for (let i = 0; i < 3; i++) { img.px(cx - 1 - i, cy + 0.5, Lf[1]); if (i < 2) img.px(cx - 2 - i, cy + 1.5, Lf[1]); } }   // the cleft in each pad
  stamp(img, ['.wWw.', 'wWWWW', 'swyWw', '.ss..'], { w: E.wax[1], W: E.wax[2], s: E.wax[0], y: E.gold[3] }, 20, 1);
  return done(img);
}
// a hawser coiled down on the walk, its end thrown off across the flags
function coilRope() {
  const img = new Img(34, 13);
  // three turns stacked, each a band round an ellipse: lit on its crown and east, its lay in short diagonal pairs, a dark line where it sits on the turn below
  const turn = (cy, rx, ry, top) => { for (let y = 0; y < 13; y++) for (let x = 0; x < 34; x++) { const u = (x + 0.5 - 12) / rx, v = (y + 0.5 - cy) / ry, o = u * u + v * v, ui = (x + 0.5 - 12) / (rx - 4.5), vi = (y + 0.5 - cy) / (ry - 1.9), inr = ui * ui + vi * vi;
    if (o > 1 || (!top && v < 0)) continue; if (top && inr < 1) { img.px(x, y, Wd[0]); continue; }
    const crown = v < -0.3 ? 1 : v > 0.55 ? -1 : 0, east = u > 0.35 ? 1 : u < -0.6 ? -1 : 0, lay = ((x + Math.round(y * 1.5)) >> 1) % 2 ? 0 : -1; img.px(x, y, Wd[Math.max(1, Math.min(5, 3 + crown + east + lay))]); } };
  turn(8.6, 11.5, 3.6, 0); turn(6.6, 10.5, 3.4, 0); turn(4.8, 9.5, 3.2, 1);
  for (const [cy, rx, ry] of [[6.6, 10.5, 3.4], [8.6, 11.5, 3.6]]) for (let x = 2; x < 23; x++) { const u = (x + 0.5 - 12) / (rx - 1), yy = Math.round(cy - 1.6 + Math.sqrt(Math.max(0, 1 - u * u)) * (ry - 0.6)); if (Math.abs(u) < 0.95 && img.a(x, yy)) img.px(x, yy, Wd[1]); }   // where each turn lies on the next
  cord(img, 21, 9, 33, 12, Wd, 4, -1); cord(img, 21, 10, 32, 12, Wd, 2, -1);
  img.px(32, 11, E.wax[1]); img.px(33, 11, E.wax[1]); img.px(32, 12, E.wax[0]); img.px(33, 12, E.wax[0]);     // its whipping
  return done(img);
}
// the bones of a great fish, picked clean: the skull and its jaw, the spine, the ribs raked back, the tail's rays
function fishBones() {
  const img = new Img(46, 14), sh = new Shape(46, 14);
  sh.poly([[1, 9], [4, 5], [10, 3], [13, 5], [13, 10], [9, 12], [5, 12]], 1);                               // the skull
  sh.poly([[1, 11], [6, 13], [11, 13], [11, 12], [5, 11]], 2);                                           // the jaw, dropped
  sh.rect(13, 7, 27, 2, 3);                                                                            // the spine
  for (let k = 0; k < 8; k++) { const x = 16 + k * 3, n = k < 5 ? 5 : 7 - k + 1; sh.line(x, 7, x + 2, 7 - n, 4, 1); sh.line(x, 8, x + 2, 8 + n, 5, 1); }
  for (const [dx, dy] of [[5, -5], [6, -2], [6, 2], [5, 5]]) sh.line(39, 7.5, 39 + dx, 7.5 + dy, 4, 1);
  render(img, sh, { 1: box(Bn, 2, { hi: 1 }), 2: box(Bn, 1), 3: box(Bn, 2, { hi: 1 }), 4: { R: Bn, b: 2, mode: 'flat' }, 5: { R: Bn, b: 1, mode: 'flat' } });
  stamp(img, ['kk', 'kk'], { k: St[0] }, 7, 6); img.px(3, 9, St[0]); img.px(4, 9, St[0]);                     // the socket, a nostril
  for (let x = 14; x < 40; x += 3) img.px(x, 8, Bn[0]);
  return done(img);
}
// a length of iron pipe lying where it broke from its run: the flange on one end, the other snapped ragged, water lying in it
function brokenPipe() {
  const img = new Img(44, 15);
  lying(img, 2, 8, 0, 34, (t) => (t < 3 ? 6.5 : t > 31 ? 4.5 - (t - 31) * 0.9 + ((t * 3) % 2) : 4.5), I, 2);
  for (let y = 0; y < 15; y++) { if (img.a(5, y)) img.px(5, y, I[1]); if (img.a(18, y)) img.px(18, y, I[1]); if (img.a(19, y)) img.px(19, y, I[4]); }
  for (const y of [3, 8, 12]) { img.px(3, y, I[5]); img.px(4, y, I[1]); }                                   // bolts in the flange
  for (let y = 5; y < 12; y++) for (let x = 32; x < 36; x++) if (img.a(x, y) && Math.abs(y - 8) < 3) img.px(x, y, I[0]);   // the bore at the break
  for (const [x, y] of [[9, 9], [14, 6], [24, 10], [28, 5]]) patch(img, x, y, Rs[1], Rs[0]);
  for (let x = 33; x < 44; x++) { img.px(x, 14, x % 4 === 1 ? GL[4] : GL[3]); if (x < 40) img.px(x, 13, x < 36 ? GL[3] : W[3]); }
  img.px(34, 11, GL[3]); img.px(34, 12, GL[3]); img.px(35, 12, GL[4]);
  return done(img);
}
// an oak bucket kicked over: its hoops, the dark of its mouth, what was in it run out along the walk
function bucketSpilled() {
  const img = new Img(38, 17);
  lying(img, 2, 9, 0, 17, (t) => 4.4 + t * 0.19, Wd, 3, (t, q, rr) => ((t > 3 && t < 4.6) || (t > 11.5 && t < 13.1) ? I[q < -rr * 0.3 ? 4 : q < rr * 0.4 ? 3 : 2] : Math.abs(((q + 9) % 3)) < 0.6 ? Wd[2] : null));
  for (let y = 0; y < 17; y++) for (let x = 16; x < 23; x++) { const d = Math.hypot((x + 0.5 - 19) / 2.8, (y + 0.5 - 9) / 7.8); if (d <= 1) img.px(x, y, d > 0.62 ? Wd[y < 6 ? 5 : y < 12 ? 4 : 2] : Wd[d < 0.3 ? 0 : 1]); }   // the mouth
  for (let x = 18; x < 38; x++) { img.px(x, 16, x % 5 === 2 ? GL[4] : GL[3]); if (x > 20 && x < 34) img.px(x, 15, x < 28 ? W[3] : GL[3]); }
  for (let x = 18; x < 22; x++) for (let y = 12; y < 15; y++) if (Math.hypot((x + 0.5 - 19) / 2.8 * 1.6, (y + 0.5 - 9) / 7.8 * 1.6) <= 1) img.px(x, y, W[3]);
  return done(img);
}
// a run of the channel's kerb: three coping stones, an iron cleat with a line made fast, the east stone broken off
function cleatKerb() {
  const img = new Img(52, 16), sh = new Shape(52, 16);
  sh.rect(0, 7, 18, 9, 1); sh.rect(18, 7, 18, 9, 2); sh.poly([[36, 7], [46, 7], [48, 10], [46, 12], [50, 16], [36, 16]], 3);
  sh.rect(21, 5, 12, 2, 4); sh.rect(24, 3, 6, 2, 4); sh.rect(18, 1, 18, 2, 5);                           // the cleat: its foot, its neck, its two horns
  render(img, sh, { 1: box(St, 4), 2: box(St, 4), 3: box(St, 4), 4: box(I, 2), 5: box(I, 3, { hi: 2 }) });
  img.px(18, 1, 0); img.px(35, 1, 0); img.px(18, 2, I[2]); img.px(35, 2, I[3]);
  for (const [x, y] of [[47, 9], [46, 10], [45, 11], [47, 13], [48, 14]]) if (img.a(x, y)) img.px(x, y, St[7]);   // the fresh break
  for (let k = 0; k < 3; k++) for (let x = 23; x < 31; x++) img.px(x, 3 + k, Ea[(x + k) % 3 === 0 ? 3 : k === 0 ? 5 : 4]);   // turns of line round it
  cord(img, 30, 5, 40, 15, Ea, 4, 2); cord(img, 31, 5, 41, 15, Ea, 3, 2);
  moss(img, 1, 15, 2); for (const [x, len] of [[4, 5], [5, 3], [12, 4]]) for (let j = 0; j < len; j++) img.px(x, 9 + j, Gr[j < 2 ? 3 : 2]);
  for (let x = 38; x < 46; x++) if ((x >> 1) % 2) img.px(x, 7, Gr[4]);
  return done(img);
}
// weed let down from a weeping joint in the vault: five ropes of it, beads at their tips
function weedFall() {
  const img = new Img(44, 28);
  const strands = [[4, 5, 14], [11, 6, 24], [19, 5, 11], [27, 7, 20], [35, 5, 16], [40, 4, 8]];
  for (const [x, w, n] of strands) for (let j = 0; j < n; j++) { const v = j / n, hw = Math.max(1, (w / 2) * (1 - v * 0.7)), off = Math.round(Math.sin(j / 5 + x) * 1.2 * v);
    for (let i = Math.round(-hw); i < Math.round(hw); i++) { const h = hash((x + i + off) >> 1, j >> 1, x), u = (i + hw) / (2 * hw); img.px(x + i + off, 2 + j, h < 0.16 ? Lf[2] : u > 0.55 ? Gr[h > 0.6 && v < 0.6 ? 4 : 3] : Gr[2]); } }
  for (let x = 1; x < 43; x++) for (let y = 0; y < 4; y++) { const h = hash(x >> 1, y >> 1, 3); if (y < 3 || h > 0.4) img.px(x, y, h < 0.15 ? Lf[2] : Gr[y === 0 ? 4 : h > 0.6 ? 4 : 3]); }
  drip(img, 11, 26); drip(img, 27, 22);
  return done(img);
}
// a block and tackle left hanging from a ring in the vault: an oak block, its iron strap and sheave, the fall, a hook
function tackle() {
  const img = new Img(20, 40); chainV(img, 10, 0, 9);
  const sh = new Shape(20, 40); sh.poly([[6, 10], [14, 10], [17, 14], [17, 22], [14, 26], [6, 26], [3, 22], [3, 14]], 1); sh.rect(9, 8, 2, 21, 2); sh.rect(7, 9, 6, 2, 2); sh.rect(7, 25, 6, 2, 2);
  sh.ring(10, 33.5, 2.4, 4.6, 4, -0.7, Math.PI);
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }), 2: box(I, 3), 4: box(I, 3, { hi: 1 }) });
  for (let y = 12; y < 25; y++) for (let x = 4; x < 16; x++) { const d = Math.hypot(x + 0.5 - 10, y + 0.5 - 18); if (d < 5 && d >= 3.2 && x !== 9 && x !== 10) img.px(x, y, Wd[0]); else if (d < 3.2 && x !== 9 && x !== 10) img.px(x, y, Bz[x > 10 ? 4 : 2]); }   // the sheave in its swallow
  img.px(9, 18, Bz[5]); img.px(10, 18, Bz[5]); img.px(9, 17, I[5]); img.px(10, 17, I[5]);
  for (let j = 0; j < 20; j++) { img.px(14, 19 + j, Ea[j % 4 < 2 ? 4 : 3]); img.px(15, 19 + j, Ea[j % 4 < 2 ? 5 : 4]); }                                  // the fall of the rope
  img.px(14, 39, E.wax[0]); img.px(15, 39, E.wax[1]);
  return done(img);
}
// a net hung up under the vault to dry, swagged from three hooks, its glass floats along the hem
function netSwag() {
  const img = new Img(70, 26);
  const hem = (x) => { const t = x < 35 ? (x - 3) / 32 : (x - 35) / 32; return Math.round(6 + Math.sin(Math.max(0, Math.min(1, t)) * Math.PI) * (x < 35 ? 15 : 11)); };
  const top = (x) => { const t = x < 35 ? (x - 3) / 32 : (x - 35) / 32; return Math.round(3 + Math.sin(Math.max(0, Math.min(1, t)) * Math.PI) * 3); };
  for (let x = 3; x < 68; x++) for (let y = top(x); y <= hem(x); y++) { const m = (x + y) % 6 === 0 || (((x - y) % 6) + 6) % 6 === 0; if (y === top(x) || y === hem(x)) img.px(x, y, Ea[x % 35 > 20 ? 5 : 4]); else if (m) img.px(x, y, Ea[x % 35 > 20 ? 4 : 3]); }
  for (const x of [3, 35, 67]) { const sh = new Shape(70, 26); sh.rect(x - 1, 0, 3, 3, 1); sh.ring(x + 0.5, 4, 1.2, 2.8, 1, 0, Math.PI); render(img, sh, { 1: box(I, 3) }); }
  for (const x of [10, 19, 28, 42, 51, 60]) { const y = hem(x); sphere(img, x + 0.5, y + 2.5, 2.2, GL, 1); img.px(x + 1, y + 1, GL[3]); }
  return done(img);
}
// a run of pipe slung under the vault on two iron hangers, the joint between them weeping green
function vaultPipe() {
  const img = new Img(64, 18), sh = new Shape(64, 18);
  sh.rect(0, 6, 64, 7, 1); sh.rect(29, 4, 3, 11, 2); sh.rect(32, 4, 3, 11, 2);
  for (const x of [10, 50]) { sh.rect(x, 0, 2, 6, 3); sh.rect(x - 2, 5, 6, 9, 3); }
  render(img, sh, { 1: cylH(I, 2, { side: 0 }), 2: box(I, 3), 3: box(I, 3) });
  for (const x of [10, 50]) for (let y = 7; y < 12; y++) { img.px(x - 1, y, I[y < 9 ? 4 : 2]); img.px(x + 2, y, I[y < 9 ? 5 : 3]); }
  for (const y of [5, 9, 13]) { img.px(30, y, I[5]); img.px(33, y, I[5]); }
  for (const [x, y] of [[19, 8], [41, 10], [57, 7]]) patch(img, x, y, Rs[1], Rs[0]);
  for (let j = 0; j < 3; j++) { img.px(31, 12 + j, VG[2]); img.px(32, 12 + j, VG[j ? 1 : 2]); } drip(img, 32, 15);
  for (let x = 36; x < 46; x++) if ((x >> 1) % 3 !== 1) { img.px(x, 6, Gr[4]); if (x % 2) img.px(x, 7, Gr[3]); }
  return done(img);
}

export const MORE = [
  { k: 'waterWheel', at: 'floor', paint: waterWheel, weight: 0.6 },
  { k: 'bellBuoy', at: 'floor', paint: bellBuoy, weight: 0.6 },
  { k: 'capstan', at: 'floor', paint: capstan, weight: 0.9 },
  { k: 'bargeRibs', at: 'floor', paint: bargeRibs, weight: 0.6 },
  { k: 'crane', at: 'floor', paint: crane, weight: 0.7 },
  { k: 'oars', at: 'wall', paint: oars, weight: 1, lift: [3, 5] },
  { k: 'serpentTablet', at: 'wall', paint: serpentTablet, weight: 0.9, lift: [3, 5] },
  { k: 'pikeBoard', at: 'wall', paint: pikeBoard, weight: 0.8, lift: [4, 6] },
  { k: 'bucketChain', at: 'ceil', paint: bucketChain, weight: 0.9 },
  { k: 'dropPipe', at: 'ceil', paint: dropPipe, weight: 0.9 },
  { k: 'lilyPads', at: 'floor', layer: 'front', paint: lilyPads, weight: 1.2 },
  { k: 'coilRope', at: 'floor', layer: 'front', paint: coilRope },
  { k: 'fishBones', at: 'floor', layer: 'front', paint: fishBones, weight: 0.8 },
  { k: 'brokenPipe', at: 'floor', layer: 'front', paint: brokenPipe },
  { k: 'bucketSpilled', at: 'floor', layer: 'front', paint: bucketSpilled },
  { k: 'cleatKerb', at: 'floor', layer: 'front', paint: cleatKerb, weight: 1.1 },
  { k: 'weedFall', at: 'ceil', layer: 'front', paint: weedFall, weight: 1.2 },
  { k: 'tackle', at: 'ceil', layer: 'front', paint: tackle, weight: 0.8 },
  { k: 'netSwag', at: 'ceil', layer: 'front', paint: netSwag, weight: 0.9 },
  { k: 'vaultPipe', at: 'ceil', layer: 'front', paint: vaultPipe, weight: 1 },
];
