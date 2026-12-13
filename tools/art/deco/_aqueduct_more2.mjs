// Still more of the Drowned Aqueduct (tools/art/deco/aqueduct.mjs spreads this after MORE): thirty pieces for the back
// of the room and thirty for the front layer, drawn over the hero. The back: what the waterworks built and left (a tiered
// fountain, a standing pier of the old aqueduct, a fallen column, an Archimedes screw, a valve standard, a diving bell, a
// wall of sandbags, a tar pot on its fire), what the keepers used (boathooks in their rack, a lantern post, a creel, clay
// water jars, a wayside shrine of the bell), the skull of one of the Leviathan's kind sunk in the silt, a stone heron; on
// the walls a fish spout, a gauge, an eel spear and gaff, a culvert's mouth, the waterworks' shield, a water clock, the
// sluice keys and a carved shell; in the vault a cage, smoked eels, a rope ladder, a gutter, a carved keystone of the
// serpent, a rotten joist grown with fungus and the swallows' mud nests. The front: small, low things on the walk and
// short things high under the vault. Same grey stone, moss, oak, iron, clay and green bronze; one light, upper right.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, bellG, leaf, idx, E, Z, HP, hash, lerp } from './_brush.mjs';

const St = E.stone, Gr = E.grass, Lf = E.leaf, W = E.water, GL = E.glass, I = E.iron, Wd = E.wood, Ea = E.earth, Bk = E.bark, Bz = E.bronze, Rs = HP.rust, Bn = Z.bone, Cl = Z.dirt, Dp = E.deep, Sk = E.sky, OL = St[0];
const VG = [E.verdigris[0], E.verdigris[1], E.verdigris[2], HP.verdigris[1]];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o }), flat = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
const drip = (img, x, y) => { img.px(x, y, GL[3]); img.px(x, y + 1, GL[4]); };
const patch = (img, x, y, a, b) => { for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) if (img.a(x + i, y + j)) img.px(x + i, y + j, j ? b : a); };
const moss = (img, x0, x1, rows = 2, y0 = 0) => { for (let x = x0; x <= x1; x++) for (let y = y0; y < img.h; y++) if (img.a(x, y)) { for (let j = 0; j < rows; j++) if (img.a(x, y + j)) img.px(x, y + j, Gr[j === 0 ? 4 : j === 1 ? 3 : 2]); break; } };
// moss in pairs of columns, every other pair: a ragged cap, never a comb of single pixels
const mossR = (img, x0, x1, rows = 2, y0 = 0) => { for (let x = x0; x <= x1; x++) if (((x - x0) >> 1) % 3 !== 2) moss(img, x, x, rows, y0); };
// a run of water along a row: the lit line on top, a band under it
const water = (img, x0, x1, y, deep = 2) => { for (let x = x0; x < x1; x++) { img.px(x, y, (x >> 1) % 4 === 1 ? GL[4] : GL[3]); for (let j = 1; j <= deep; j++) img.px(x, y + j, j === 1 ? W[3] : W[2]); } };
// a fall of water two pixels wide, its light on the east
const fall = (img, x, y0, y1) => { for (let y = y0; y < y1; y++) { img.px(x, y, (y >> 1) % 3 === 0 ? GL[4] : GL[3]); img.px(x + 1, y, (y >> 1) % 3 === 1 ? GL[2] : GL[4]); } };
// the silt something lies sunk in, its top line ragged with moss
function silt(img, pts, mossy = true) { const m = new Shape(img.w, img.h); m.poly(pts, 1); render(img, m, { 1: { R: Ea, b: 3, mode: 'box', hi: 1, tone: (x, y) => (hash(x >> 1, y >> 1, 21) < 0.2 ? -1 : 0) } });
  if (mossy) for (let x = 0; x < img.w; x++) if ((x >> 1) % 4 !== 3) for (let y = 0; y < img.h; y++) if (m.get(x, y)) { img.px(x, y, Gr[x > img.w * 0.6 ? 4 : 3]); if ((x >> 1) % 2) img.px(x, y + 1, Gr[2]); break; } return m; }
// a turned thing lying on its side (see _aqueduct_more.mjs): profile r(t) along an axis from (x0, y0) at angle a
function lying(img, x0, y0, a, len, r, R, b, inner) { const ca = Math.cos(a), sa = Math.sin(a);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const dx = x + 0.5 - x0, dy = y + 0.5 - y0, t = dx * ca + dy * sa, q = -dx * sa + dy * ca; if (t < 0 || t > len) continue; const rr = r(t); if (rr <= 0 || Math.abs(q) > rr) continue;
    const v = q / rr, c = inner && inner(t, q, rr, x, y); img.px(x, y, c || idx(R, b + (v < -0.75 ? 1 : v < -0.25 ? 2 : v < 0.2 ? 1 : v < 0.7 ? 0 : -1))); } }

// ================================================================ the back of the room: on the floor
// a fountain of two tiers on a turned stem, the upper bowl spilling into the lower, the lower brimming over its lip
function fountain() {
  const img = new Img(44, 46), sh = new Shape(44, 46), cx = 22;
  sh.turn(cx, [[38, 7], [40, 9], [46, 10]], 1); sh.turn(cx, [[27, 3], [30, 4.5], [33, 3], [38, 4]], 2);       // the foot, the stem with its knop
  sh.turn(cx, [[17, 21], [19, 20], [22, 16], [25, 10], [27, 5]], 3); sh.rect(1, 16, 42, 2, 4);               // the lower bowl and its lip
  sh.turn(cx, [[10, 2], [17, 2]], 2); sh.turn(cx, [[6, 10], [8, 9], [10, 5], [11, 2]], 3); sh.rect(12, 5, 20, 2, 4);   // the upper stem and bowl
  sh.turn(cx, [[0, 1.5], [2, 2.5], [4, 2.5], [5, 1.5]], 5);                                                  // the finial, a bud
  render(img, sh, { 1: box(St, 3), 2: cyl(St, 3), 3: cyl(St, 3, { tone: (x, y) => (y === 22 || y === 9 ? -1 : 0) }), 4: box(St, 4), 5: ball(St, 4) });
  water(img, 13, 31, 5, 0); water(img, 2, 42, 16, 0);
  for (const x of [12, 31]) fall(img, x, 7, 16);                                                            // the upper bowl spilling over
  for (const x of [2, 40]) { drip(img, x, 18); drip(img, x, 22); }
  mossR(img, 1, 14, 2, 15); mossR(img, 30, 42, 1, 15); mossR(img, 15, 29, 1, 36);
  for (const [x, y] of [[16, 20], [27, 21], [20, 31]]) patch(img, x, y, Gr[2], Gr[1]);
  return done(img);
}
// the skull of one of the Leviathan's kind, sunk to the jaw in silt: the long snout, the socket, the swept horns, the fangs
function serpentSkull() {
  const img = new Img(66, 30), sh = new Shape(66, 30);
  sh.poly([[2, 15], [10, 11], [24, 9], [36, 6], [46, 4], [56, 6], [62, 11], [62, 17], [54, 20], [40, 19], [24, 17], [10, 18], [3, 18]], 1);   // the skull and its snout
  sh.poly([[48, 6], [56, 1], [66, 0], [60, 4], [56, 8]], 2); sh.poly([[40, 6], [45, 0], [52, 0], [46, 4], [44, 7]], 2);                    // the horns swept back
  sh.poly([[4, 20], [12, 21], [28, 21], [44, 22], [52, 24], [52, 27], [30, 27], [8, 25]], 3);                                            // the lower jaw, dropped open
  render(img, sh, { 1: box(Bn, 2, { hi: 1 }), 2: box(Bn, 1, { hi: 2 }), 3: box(Bn, 1, { hi: 1 }) });
  for (let x = 6; x < 46; x += 4) { const y = Math.round(lerp(18, 19, (x - 6) / 40)); for (let j = 0; j < 3; j++) { img.px(x, y + j, Bn[3]); if (j < 2) img.px(x + 1, y + j, Bn[2]); } }   // fangs, down
  for (let x = 10; x < 44; x += 5) for (let j = 0; j < 2; j++) { img.px(x, 20 - j, Bn[3]); img.px(x + 1, 20 - j, Bn[2]); }                      // and up from the jaw
  const s = new Shape(66, 30); s.ell(47, 11, 5, 3.5, 1); s.ell(8, 14, 1.5, 1, 2); render(img, s, { 1: { c: Dp[0] }, 2: { c: Dp[0] } });  // the socket, a nostril
  for (let x = 44; x < 51; x++) img.px(x, 8, Bn[0]);                                                         // the brow over it
  for (const [x, y] of [[30, 10], [31, 11], [32, 11], [33, 12], [34, 12], [35, 13]]) img.px(x, y, Bn[0]);       // a crack
  for (let x = 14; x < 40; x += 6) { img.px(x, 12, Bn[3]); img.px(x + 1, 12, Bn[3]); }
  silt(img, [[0, 30], [0, 25], [10, 23], [22, 25], [36, 23], [50, 24], [58, 21], [66, 22], [66, 30]]);
  mossR(img, 36, 58, 1); return done(img);
}
// three clay water jars stood together: a great one with two loop handles, a slender one, one broken at the shoulder
function waterJars() {
  const img = new Img(46, 36), sh = new Shape(46, 36);
  sh.turn(15, [[2, 5], [4, 4], [7, 5], [12, 10], [20, 11], [28, 8], [33, 5], [36, 6]], 1);                      // the great jar
  sh.ring(5.5, 11, 2, 3.6, 2, -Math.PI, Math.PI * 0.25); sh.ring(24.5, 11, 2, 3.6, 2, -Math.PI * 1.25, 0);        // its handles
  sh.turn(34, [[6, 3], [8, 2], [12, 2], [17, 6], [26, 7], [32, 5], [36, 5]], 3);                                 // the slender jar, behind
  sh.poly([[36, 36], [36, 22], [38, 19], [40, 21], [42, 18], [45, 21], [46, 24], [46, 36]], 4);                   // the broken one, its jagged shoulder
  render(img, sh, { 3: cyl(Cl, 2), 4: box(Cl, 2, { hi: 1 }), 1: cyl(Cl, 3), 2: box(Cl, 3, { hi: 1 }) });
  for (let x = 37; x < 46; x++) for (let y = 19; y < 24; y++) if (sh.get(x, y) === 4 && sh.get(x, y - 1) !== 4) { img.px(x, y, Cl[4]); if (img.a(x, y + 1)) img.px(x, y + 1, Dp[0]); }   // the break, lit; the dark inside
  for (let x = 38; x < 45; x++) img.px(x, 23, Dp[0]);
  for (let x = 0; x < 46; x++) { if (sh.get(x, 15) === 1) img.px(x, 15, Cl[x > 18 ? 2 : 1]); if (sh.get(x, 21) === 1) img.px(x, 21, Cl[x > 18 ? 2 : 1]); }   // bands cut round the great jar
  for (let x = 9; x < 22; x += 4) { img.px(x, 18, Cl[4]); img.px(x + 1, 18, Cl[4]); }
  for (let x = 11; x < 20; x++) img.px(x, 2, Dp[1]);
  for (let x = 0; x < 46; x++) if (img.a(x, 31) && (x >> 1) % 3) { img.px(x, 31, Gr[2]); img.px(x, 32, Gr[1]); }   // the green tide line
  return done(img);
}
// a diving bell of riveted iron, set down on two blocks: its lifting eye, two glass ports, the dark under its rim
function divingBell() {
  const img = new Img(38, 44), sh = new Shape(38, 44), cx = 19;
  sh.turn(cx, [[4, 4], [6, 7], [10, 11], [20, 14], [30, 17], [33, 18]], 1); sh.rect(1, 31, 36, 3, 2);           // the bell, its foot ring
  sh.rect(16, 1, 6, 4, 3); sh.ring(cx, 2.5, 1.2, 3, 3);                                                       // the eye
  sh.rect(2, 36, 9, 8, 4); sh.rect(27, 36, 9, 8, 4);                                                           // the blocks
  render(img, sh, { 1: cyl(I, 2), 2: box(I, 3), 3: box(I, 3), 4: box(St, 3) });
  for (let x = 11; x < 27; x++) for (let y = 34; y < 36; y++) img.px(x, y, Dp[0]);                              // the open dark under the rim
  for (const y of [9, 20, 29]) for (let x = 0; x < 38; x += 4) if (img.a(x, y) && img.a(x + 1, y)) { img.px(x, y, I[x > 21 ? 5 : 4]); img.px(x + 1, y, I[1]); }   // rivet rows
  const p = new Shape(38, 44); p.ell(19, 18, 4, 4, 1); p.ell(30, 20, 1.6, 3.5, 2); render(img, p, { 1: { c: I[4] }, 2: { c: I[4] } });   // the ports' bronze rims
  sphere(img, 19, 18, 2.8, GL, 1); img.px(20, 16, GL[5]); img.px(21, 16, GL[4]); for (let y = 18; y < 22; y++) img.px(30, y, GL[2]);
  bellG(img, 10, 23, Bz, 2);                                                                                    // the castle's bell cast on her flank
  for (const [x, y] of [[6, 25], [27, 12], [13, 13]]) patch(img, x, y, Rs[1], Rs[0]);
  for (let x = 1; x < 37; x++) if ((x >> 1) % 3 !== 2) { img.px(x, 33, Gr[x > 24 ? 3 : 2]); if ((x >> 1) % 2) img.px(x, 34, Gr[2]); }
  return done(img);
}
// an Archimedes screw on its trestle, its foot in a stone trough: the flights wound round the drum, a crank at its head
function waterScrew() {
  const img = new Img(64, 40), a = -0.42, len = 54;
  const t = new Shape(64, 40); t.line(45, 40, 49, 18, 1, 2); t.line(55, 40, 50, 18, 1, 2); t.rect(44, 17, 12, 3, 2);   // the trestle
  render(img, t, { 1: box(Wd, 2, { hi: 1 }), 2: box(Wd, 3) });
  lying(img, 6, 33, a, len, (t) => (t < 2 || t > len - 2 ? 6.5 : 5.5), Wd, 2, (t, q, rr) => {
    if (t < 2 || t > len - 2 || (t > 26 && t < 28)) return I[q < -rr * 0.3 ? 4 : q < rr * 0.4 ? 3 : 2];
    const f = (((t + q * 1.1) % 7) + 7) % 7; return f < 1.6 ? Wd[q < 0 ? 4 : 1] : f < 2.6 ? Wd[0] : null; });   // the flights: a lit edge, a dark under it
  const c = new Shape(64, 40); c.rect(55, 6, 2, 9, 1); c.rect(55, 5, 7, 2, 1); c.rect(60, 1, 2, 5, 2); render(img, c, { 1: box(I, 3), 2: box(Wd, 4) });   // the crank
  const tr = new Shape(64, 40); tr.rect(0, 32, 18, 8, 1); tr.rect(0, 29, 3, 3, 1); tr.rect(15, 29, 3, 3, 1); render(img, tr, { 1: box(St, 3) });
  water(img, 3, 15, 30, 1); mossR(img, 0, 17, 1, 29);
  drip(img, 7, 37); return done(img);
}
// a drum of a fluted column lying where it fell, and the capital it bore, stood on its abacus beside it
function columnDrum() {
  const img = new Img(60, 24);
  lying(img, 2, 13, 0, 38, () => 10, St, 3, (t, q, rr) => { const f = Math.floor((q + rr) / 2.5) % 2; return t > 36 ? null : f ? St[q < 0 ? 4 : 2] : null; });   // the flutes, along it
  const e = new Shape(60, 24); e.ell(40, 13, 3, 10, 1); render(img, e, { 1: box(St, 5, { hi: 1 }) });            // the bed face, square on to the light
  for (let y = 6; y < 21; y += 4) { img.px(40, y, St[4]); img.px(41, y + 1, St[4]); }
  for (const [x, y] of [[4, 4], [5, 5], [5, 6], [6, 7], [6, 8], [7, 9]]) img.px(x, y, St[1]);                      // a break across its end
  const c = new Shape(60, 24); c.rect(44, 20, 16, 4, 1); c.poly([[45, 20], [59, 20], [56, 14], [48, 14]], 2); c.rect(47, 11, 10, 3, 3);   // abacus, echinus, neck
  render(img, c, { 1: box(St, 3), 2: cylH(St, 3), 3: box(St, 3) });
  for (const x of [49, 52, 55]) for (let y = 11; y < 14; y++) img.px(x, y, St[2]);
  mossR(img, 6, 34, 2); mossR(img, 47, 56, 1);
  for (const [x, len] of [[12, 4], [26, 3]]) for (let j = 0; j < len; j++) img.px(x, 22 + j, Gr[2]);
  return done(img);
}
// a pier of the old aqueduct still standing, the arch sprung from it broken off in the air, the channel on top still running
function archPier() {
  const img = new Img(50, 66), sh = new Shape(50, 66);
  sh.rect(2, 22, 15, 44, 1);                                                                        // the pier
  sh.ring(48, 42, 20, 31, 2, -Math.PI, -2.05);                                                       // the arch ring, sprung east
  for (let y = 5; y < 42; y++) for (let x = 2; x < 40; x++) { const d = Math.hypot(x + 0.5 - 48, y + 0.5 - 42); if (d >= 31 && x < 38 - (y < 20 ? 0 : (y - 20) * 0.1)) sh.set(x, y, 3); }   // the spandrel walling
  sh.rect(0, 2, 40, 4, 4);                                                                           // the channel's coping
  sh.rect(0, 20, 18, 3, 5);                                                                          // the impost
  for (let y = 2; y < 30; y++) { const j = 37 + ((y * 7) % 5) - (y > 14 ? (y - 14) >> 1 : 0); for (let x = j; x < 50; x++) if (sh.get(x, y)) sh.set(x, y, 0); }   // the break
  render(img, sh, { 1: box(St, 3), 2: box(St, 4, { hi: 1 }), 3: box(St, 3), 4: box(St, 4), 5: box(St, 4) });
  for (let a = -Math.PI; a < -2.05; a += 0.16) for (let r = 20; r < 31; r++) { const x = Math.round(48 + Math.cos(a) * r), y = Math.round(42 + Math.sin(a) * r); if (img.a(x, y)) img.px(x, y, St[2]); }   // voussoir joints
  for (let y = 28; y < 66; y += 7) for (let x = 2; x < 17; x++) img.px(x, y, St[2]); for (let y = 28; y < 66; y += 14) { img.px(9, y + 1, St[2]); img.px(9, y + 2, St[2]); for (let j = 8; j < 14; j++) img.px(5, y + j, St[2]); }
  for (let y = 10; y < 22; y += 6) for (let x = 2; x < 36; x++) if (img.get(x, y) === St[3]) img.px(x, y, St[2]);
  water(img, 0, 36, 1, 0); fall(img, 35, 3, 22); drip(img, 36, 26); drip(img, 35, 31);
  mossR(img, 0, 30, 2, 6); for (const [x, len] of [[3, 9], [4, 6], [14, 7], [15, 4]]) for (let j = 0; j < len; j++) img.px(x, 23 + j, Gr[j < 2 ? 3 : 2]);
  for (const [x, len] of [[20, 8], [21, 5], [28, 6]]) for (let j = 0; j < len; j++) if (img.a(x, 6 + j)) img.px(x, 6 + j, Gr[j < 2 ? 3 : 2]);
  return done(img);
}
// sacks of sand stacked into a flood wall, four, three and two; one split and spilling
function sandbags() {
  const img = new Img(48, 24);
  const sack = (x, y, w, h, b) => { const s = new Shape(48, 24); s.poly([[x + 1, y + 1], [x + w - 1, y], [x + w, y + h - 1], [x + 1, y + h], [x, y + 2]], 1); render(img, s, { 1: { R: Z.ragB, b, mode: 'ball' } });
    img.px(x + 1, y + 1, Z.ragB[3]); img.px(x + w - 1, y + 1, Z.ragB[3]); for (let j = 2; j < h - 1; j++) if ((j & 1) === 0) img.px(x + (w >> 1), y + j, Z.ragB[0]); };   // the ears, the seam
  for (let i = 0; i < 4; i++) sack(1 + i * 11.5, 16, 12, 8, 1); for (let i = 0; i < 3; i++) sack(6 + i * 12, 9, 12, 8, 2); for (let i = 0; i < 2; i++) sack(12 + i * 12, 2, 12, 8, 2);
  const p = new Shape(48, 24); p.poly([[34, 7], [40, 7], [44, 12], [48, 15], [48, 17], [38, 15]], 1); render(img, p, { 1: { R: Cl, b: 3, mode: 'box', hi: 1 } });   // the sand run out of a split one
  for (let x = 1; x < 47; x++) if ((x >> 1) % 3 !== 1) { img.px(x, 22, Gr[2]); img.px(x, 23, Gr[1]); }
  return done(img);
}
// an iron tar pot on its three legs over a fire of driftwood, a ladle left in the pitch
function tarPot() {
  const img = new Img(30, 32), sh = new Shape(30, 32);
  sh.line(5, 30, 8, 20, 1, 2); sh.line(24, 30, 21, 20, 1, 2); sh.line(15, 30, 15, 22, 1, 2);
  sh.ell(15, 16, 11, 8, 2); sh.rect(3, 9, 24, 3, 3); sh.rect(4, 12, 22, 1, 2);
  sh.line(19, 9, 27, 1, 4, 2);                                                                            // the ladle's handle
  render(img, sh, { 1: box(I, 2), 2: ball(I, 2), 3: box(I, 3), 4: box(Wd, 3) });
  for (let x = 5; x < 25; x++) img.px(x, 10, x > 18 ? Dp[2] : Dp[1]); img.px(14, 10, Dp[3]); img.px(15, 10, Dp[3]);   // the pitch, a bubble's light
  for (let y = 12; y < 18; y++) img.px(6, y, Dp[0]); for (let y = 12; y < 20; y++) img.px(22, y, Dp[0]);               // runs of tar down its side
  const l = new Shape(30, 32); l.poly([[6, 30], [24, 27], [26, 29], [8, 32]], 1); l.poly([[4, 28], [22, 30], [22, 32], [3, 31]], 2);
  render(img, l, { 1: box(Bk, 3), 2: box(Bk, 2) }); for (let x = 9; x < 21; x += 3) { img.px(x, 29, E.flame[1]); img.px(x + 1, 29, E.flame[2]); }   // embers
  return { img: done(img), flames: [[15, 27]] };
}
// boathooks and poles stood in their rack: a boathook, a punt pole with its shoe, a weed rake
function poleRack() {
  const img = new Img(30, 60), sh = new Shape(30, 60);
  sh.rect(3, 6, 2, 50, 1); sh.rect(14, 2, 2, 54, 1); sh.rect(24, 9, 2, 47, 1);                                  // three shafts
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }) });
  const h = new Shape(30, 60);
  h.rect(3, 2, 2, 5, 1); h.ring(6.5, 4.5, 1.6, 3.4, 1, -Math.PI * 0.5, Math.PI * 0.5); h.poly([[3, 2], [4, 0], [5, 2]], 1);   // the boathook: spike and hook
  h.rect(13, 0, 4, 3, 2); h.poly([[12, 0], [14, 0], [13, -2]], 2);                                             // the pole's iron shoe
  h.rect(19, 8, 12, 2, 1); for (let x = 19; x < 31; x += 3) h.rect(x, 10, 1, 4, 1);                              // the rake
  render(img, h, { 1: box(I, 3), 2: box(I, 2) });
  for (let x = 19; x < 30; x += 3) h.set(x, 10, 0);
  const r = new Shape(30, 60); r.rect(0, 52, 30, 8, 1); r.rect(0, 30, 30, 3, 2); render(img, r, { 1: box(Wd, 2), 2: box(Wd, 3) });   // the trough at their feet, the bar
  for (let x = 2; x < 29; x += 9) for (let y = 53; y < 59; y++) img.px(x, y, Wd[1]);
  for (const x of [3, 14, 24]) { img.px(x, 30, Wd[0]); img.px(x + 1, 30, Wd[1]); }
  mossR(img, 0, 29, 1, 52); return done(img);
}
// a wharf lantern on a post: a glazed iron lantern hung from the arm, a mooring hook on the post
function lanternPost() {
  const img = new Img(26, 60), sh = new Shape(26, 60);
  sh.rect(3, 6, 5, 50, 1); sh.rect(1, 54, 9, 6, 2); sh.rect(3, 4, 20, 3, 3); sh.line(7, 14, 14, 7, 3, 2);       // the post, its foot, the arm, a brace
  sh.rect(8, 34, 5, 2, 3); sh.rect(12, 30, 2, 4, 3);                                                         // the hook
  render(img, sh, { 1: box(Wd, 3, { tone: (x, y) => (hash(x, y >> 3, 7) < 0.2 ? -1 : 0) }), 2: box(St, 3), 3: box(I, 3) });
  const l = new Shape(26, 60); l.rect(19, 7, 2, 3, 1); l.poly([[15, 13], [20, 9], [25, 13]], 2); l.rect(15, 13, 11, 12, 3); l.rect(14, 25, 13, 2, 2);
  render(img, l, { 1: box(I, 3), 2: box(I, 3), 3: { c: GL[2] } });
  for (let y = 14; y < 25; y++) for (let x = 15; x < 26; x++) { const e = x === 15 || x === 25 || x === 20 || y === 14 || y === 24; if (e) img.px(x, y, I[x > 20 ? 3 : 2]); else img.px(x, y, x > 21 ? (y < 18 ? E.flame[4] : E.flame[3]) : (y < 18 ? E.flame[3] : E.flame[2])); }   // the panes, lit from within
  for (let y = 15; y < 18; y++) img.px(24, y, E.flame[5]);
  mossR(img, 1, 9, 1, 54); for (const [x, y] of [[4, 20], [6, 44]]) patch(img, x, y, Wd[1], Wd[1]);
  return { img: done(img), flames: [[20, 24]] };
}
// a fisherman's creel of withy, its lid strapped, two tails out from under it, and the catch it could not hold
function creel() {
  const img = new Img(36, 26), sh = new Shape(36, 26);
  sh.poly([[3, 8], [21, 8], [22, 24], [2, 24]], 1); sh.poly([[1, 5], [23, 5], [23, 9], [1, 9]], 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box', hi: 0, tone: (x, y) => ((((x >> 1) + (y >> 1)) & 1) ? -1 : 0) }, 2: box(Wd, 3) });   // withy in a weave of 2 x 2
  for (let y = 9; y < 24; y++) img.px(11, y, Ea[4]); for (let x = 1; x < 23; x++) img.px(x, 14, Ea[x > 14 ? 5 : 4]);   // the strap
  cord(img, 2, 6, 6, 0, Ea, 3, 0); cord(img, 6, 0, 18, 0, Ea, 3, 0); cord(img, 18, 0, 22, 6, Ea, 3, 0);
  const f = new Shape(36, 26); f.poly([[23, 6], [27, 3], [28, 7], [24, 8]], 1); f.poly([[0, 7], [-2, 4], [3, 6]], 1);
  f.poly([[22, 24], [26, 20], [32, 19], [34, 21], [36, 18], [36, 25], [33, 23], [26, 25]], 2);                   // a fish lying, its tail up
  render(img, f, { 1: box(Gr, 2), 2: { R: Gr, b: 3, mode: 'cylH', side: 0 } });
  for (let x = 25; x < 32; x++) img.px(x, 24, Bn[2]); img.px(27, 21, Dp[0]); img.px(28, 21, Dp[0]);
  return done(img);
}
// a valve standard: an iron column on a stone foot, its handwheel on top, a bronze band, a pointer and its arc
function valveStand() {
  const img = new Img(28, 44), sh = new Shape(28, 44), cx = 14;
  sh.rect(5, 38, 18, 6, 1); sh.turn(cx, [[30, 5], [33, 6], [38, 7]], 2); sh.turn(cx, [[10, 3], [30, 4]], 3); sh.rect(9, 18, 10, 3, 4); sh.rect(12, 5, 4, 5, 3);
  render(img, sh, { 1: box(St, 3), 2: cyl(I, 2), 3: cyl(I, 2, { tone: (x, y) => (((x - 10) % 3 === 0) ? -1 : 0) }), 4: box(Bz, 3) });
  for (let y = 0; y < 10; y++) for (let x = 0; x < 28; x++) { const u = (x + 0.5 - cx) / 13, v = (y + 0.5 - 5) / 3.2, d = u * u + v * v; if (d <= 1 && d > 0.55) img.px(x, y, v < 0 ? I[u > 0 ? 5 : 4] : I[u > 0 ? 3 : 2]); else if (d <= 0.55 && Math.abs(u * 13) < 1.2) img.px(x, y, I[3]); }   // the wheel, a little from above
  img.px(13, 4, Bz[5]); img.px(14, 4, Bz[4]);
  const p = new Shape(28, 44); p.ring(cx, 31, 3, 5, 1, -Math.PI, 0); render(img, p, { 1: box(Bz, 2) }); for (let j = 0; j < 4; j++) img.px(cx + j, 30 - j, Bz[5]);   // the pointer on its arc
  for (const [x, y] of [[10, 13], [16, 25]]) patch(img, x, y, Rs[1], Rs[0]);
  mossR(img, 5, 22, 1, 38); return done(img);
}
// a stone heron on a plinth, one leg drawn up, the neck folded, the long bill down to the water
function heron() {
  const img = new Img(32, 62), sh = new Shape(32, 62);
  sh.rect(3, 52, 26, 10, 1); sh.rect(1, 50, 30, 3, 2);                                                       // the plinth and its cap
  sh.rect(16, 36, 2, 14, 3); sh.line(17, 40, 12, 44, 3, 2); sh.line(12, 44, 15, 47, 3, 1);                   // the leg it stands on, the one drawn up
  sh.poly([[9, 27], [18, 23], [26, 26], [24, 34], [18, 38], [10, 35], [5, 37], [7, 32]], 4);                  // the body, the tail
  sh.curve([[22, 25], [25, 19], [21, 15], [23, 9]], 5, 3);                                                   // the folded neck
  sh.ell(24, 8, 3.5, 2.5, 5); sh.poly([[26, 7], [31, 12], [31, 13], [26, 10]], 6); sh.poly([[21, 7], [16, 5], [21, 9]], 6);   // the head, the bill, the crest
  render(img, sh, { 1: box(St, 3), 2: box(St, 4), 3: box(St, 4), 4: { R: St, b: 4, mode: 'ball', tone: (x, y) => (y > 31 && (x + y) % 4 < 2 ? -1 : 0) }, 5: cyl(St, 4), 6: box(St, 5) });
  img.px(24, 7, St[0]); img.px(25, 7, St[0]);                                                                 // the eye
  for (const [x0, y0] of [[12, 30], [15, 29], [18, 31]]) for (let j = 0; j < 4; j++) img.px(x0 + j, y0 + (j >> 1), St[3]);   // the wing's feathers
  for (let x = 4; x < 28; x += 6) for (let y = 54; y < 61; y++) if (y % 4 === 1) img.px(x, y, St[2]);
  mossR(img, 1, 30, 2, 49); mossR(img, 6, 22, 1, 22);
  return done(img);
}
// a wayside shrine of the bell where the keepers came in: a gabled stone box on a post, the bell carved in it, candles
function bellShrine() {
  const img = new Img(30, 48), sh = new Shape(30, 48);
  sh.rect(11, 26, 8, 18, 1); sh.rect(7, 42, 16, 6, 2);                                                        // the post and its foot
  sh.rect(3, 9, 24, 18, 3); sh.poly([[1, 10], [15, 0], [29, 10]], 4); sh.rect(1, 24, 28, 3, 2);               // the box, the gable, the sill
  render(img, sh, { 1: box(St, 3), 2: box(St, 4), 3: box(St, 3), 4: box(St, 4, { tone: (x, y) => ((x + y) % 5 === 0 ? -1 : 0) }) });
  const n = new Shape(30, 48); n.rect(8, 11, 14, 13, 1); n.ell(15, 11, 7, 4, 1); render(img, n, { 1: { R: St, b: 1, mode: 'flat' } });   // the niche
  bellG(img, 15, 13, Bz, 2);
  const [a, b] = candle(img, 9, 24, 4), [c, d] = candle(img, 19, 24, 6);
  mossR(img, 1, 28, 1, 0); for (const [x, len] of [[12, 6], [13, 4]]) for (let j = 0; j < len; j++) img.px(x, 27 + j, Gr[2]);
  return { img: done(img), flames: [[a, b], [c, d]] };
}

// ================================================================ the back of the room: on the walls
// a fish carved as a spout, its mouth wide, the water still running from it
function fishSpout() {
  const img = new Img(30, 40), sh = new Shape(30, 40);
  sh.ell(9, 13, 9, 12, 1);                                                                                    // the boss it is cut from
  sh.poly([[6, 8], [18, 4], [26, 7], [29, 11], [24, 13], [29, 16], [24, 19], [16, 21], [6, 18]], 2);           // the head, its jaws agape
  sh.poly([[8, 5], [12, 0], [16, 4]], 3);                                                                      // the dorsal fin
  render(img, sh, { 1: box(St, 3), 2: { R: St, b: 4, mode: 'ball' }, 3: box(St, 4) });
  for (let x = 24; x < 29; x++) for (let y = 12; y < 15; y++) img.px(x, y, Dp[0]);                              // the gape
  stamp(img, ['.kk.', 'kWBk', 'kBBk', '.kk.'], { k: St[1], W: St[6], B: St[3] }, 18, 7);                         // the eye
  for (let y = 9; y < 19; y++) if (img.a(14, y)) img.px(14, y, St[2]); for (const [x, y] of [[10, 10], [10, 15], [7, 12]]) { img.px(x, y, St[5]); img.px(x + 1, y, St[5]); img.px(x, y + 1, St[3]); img.px(x + 1, y + 1, St[3]); }   // gill, scales
  fall(img, 26, 15, 40); mossR(img, 1, 14, 2, 0);
  return done(img);
}
// a bronze gauge on its pipe: the dial, its marks, the needle in the red, a stop-cock under it
function gauge() {
  const img = new Img(22, 34), sh = new Shape(22, 34);
  sh.rect(9, 18, 4, 16, 1); sh.rect(6, 24, 10, 3, 2); sh.rect(15, 23, 3, 5, 3);                                 // the pipe, a stop-cock and its handle
  sh.ell(11, 10, 10, 10, 4);
  render(img, sh, { 1: cyl(I, 2), 2: box(I, 3), 3: box(I, 4), 4: ball(Bz, 3) });
  const f = new Shape(22, 34); f.ell(11, 10, 7, 7, 1); render(img, f, { 1: { R: E.wax, b: 1, mode: 'ball' } });
  for (const [x, y] of [[6, 13], [5, 9], [8, 5], [13, 5], [16, 8], [16, 13]]) { img.px(x, y, Dp[1]); img.px(x + 1, y, Dp[1]); }   // the marks
  for (const [x, y] of [[16, 12], [17, 12], [16, 13], [17, 13]]) img.px(x, y, E.carpet[2]);                  // the red
  for (let j = 0; j < 5; j++) img.px(11 + j, 10 + (j >> 1), Dp[0]); img.px(10, 10, Bz[1]); img.px(11, 11, Bz[1]);   // the needle
  for (const [x, y] of [[10, 28], [11, 31]]) patch(img, x, y, Rs[1], Rs[0]);
  return done(img);
}
// an eel spear of seven barbed tines and a gaff, laid across two pegs on a rail
function spearRail() {
  const img = new Img(58, 22), sh = new Shape(58, 22);
  sh.rect(2, 2, 54, 4, 1); sh.rect(10, 6, 3, 4, 2); sh.rect(44, 6, 3, 4, 2);                                    // the rail and its pegs
  sh.rect(2, 9, 40, 2, 3); sh.rect(41, 7, 3, 6, 2);                                                             // the spear's shaft, its socket
  for (let k = 0; k < 7; k++) sh.rect(44, 7 + k, 12 - (k === 0 || k === 6 ? 2 : 0), 1, k % 2 ? 0 : 4);           // its tines
  sh.rect(1, 16, 46, 2, 3); sh.rect(46, 15, 3, 4, 2); sh.ring(51, 15, 2.5, 4.5, 5, -Math.PI * 0.5, Math.PI * 0.9);   // the gaff and its hook
  render(img, sh, { 1: box(Wd, 2), 2: box(I, 3), 3: box(Wd, 3, { hi: 1 }), 4: box(I, 3, { hi: 1 }), 5: box(I, 3, { hi: 1 }) });
  for (const y of [7, 9, 11, 13]) { img.px(54, y + 1, I[4]); img.px(55, y + 1, I[2]); }                         // the barbs
  for (let x = 8; x < 50; x += 13) for (let y = 3; y < 5; y++) img.px(x, y, Wd[1]);
  for (const [x, y] of [[30, 9], [20, 16]]) patch(img, x, y, Wd[1], Wd[1]);
  return done(img);
}
// the mouth of a culvert under the walk: a round arch of voussoirs, the grate rusted half away, water out over its sill
function culvert() {
  const img = new Img(34, 32), sh = new Shape(34, 32);
  sh.ring(17, 16, 9, 16, 1, -Math.PI, 0); sh.rect(1, 16, 7, 10, 2); sh.rect(26, 16, 7, 10, 2); sh.rect(0, 24, 34, 3, 3);   // arch, jambs, sill
  sh.ell(17, 16, 9, 9, 4); sh.rect(8, 16, 18, 8, 4);
  render(img, sh, { 1: box(St, 4, { hi: 1 }), 2: box(St, 3), 3: box(St, 4), 4: { c: Dp[0] } });
  for (let a = -Math.PI; a < 0.01; a += Math.PI / 7) for (let r = 9; r < 16; r++) { const x = Math.round(17 + Math.cos(a) * r), y = Math.round(16 + Math.sin(a) * r); if (sh.get(x, y) === 1) img.px(x, y, St[2]); }   // the joints
  for (const x of [11, 15]) for (let y = 9; y < 24; y++) if (img.get(x, y) === Dp[0]) img.px(x, y, I[y < 12 ? 3 : 2]);  // two bars left
  for (let y = 15; y < 24; y++) img.px(21 + (y < 19 ? 0 : (y - 19)), y, I[2]);                                 // a third, bent away
  for (let x = 9; x < 25; x++) img.px(x, 23, x % 4 === 1 ? GL[4] : GL[3]); fall(img, 16, 24, 32); fall(img, 12, 24, 29);
  for (const [x, len] of [[19, 4], [20, 6]]) for (let j = 0; j < len; j++) img.px(x, 27 + j, Rs[1]);
  mossR(img, 2, 32, 2, 0); return done(img);
}
// the shield of the waterworks: the bell over three waves, in bronze on a carved stone shield, a scroll under it
function shield() {
  const img = new Img(30, 36), sh = new Shape(30, 36);
  sh.poly([[2, 2], [28, 2], [28, 16], [24, 25], [15, 31], [6, 25], [2, 16]], 1); sh.poly([[5, 5], [25, 5], [25, 16], [22, 22], [15, 27], [8, 22], [5, 16]], 2);
  sh.poly([[0, 30], [8, 28], [22, 28], [30, 30], [27, 33], [30, 36], [22, 34], [8, 34], [0, 36], [3, 33]], 3);   // the scroll and its tails
  render(img, sh, { 1: box(St, 4), 2: { R: St, b: 2, mode: 'flat' }, 3: box(St, 4, { hi: 1 }) });
  bellG(img, 15, 6, Bz, 3);
  for (const y of [16, 19, 22]) for (let x = 6; x < 25; x++) if (img.get(x, y) === St[2]) { const w = x % 6; img.px(x, y + (w < 3 ? 0 : 1), Bz[w < 3 ? 4 : 2]); }   // the waves
  for (let x = 8; x < 22; x++) img.px(x, 31, St[3]); for (const x of [8, 21]) { img.px(x, 28, St[2]); img.px(x, 29, St[2]); }
  for (const [x, len] of [[27, 6], [26, 3]]) for (let j = 0; j < len; j++) img.px(x, 12 + j, VG[j < 2 ? 2 : 1]);
  return done(img);
}
// a water clock: a bronze bowl on a bracket dripping into another, the float's staff marked off rising out of it
function waterClock() {
  const img = new Img(24, 44), sh = new Shape(24, 44);
  sh.rect(0, 0, 4, 44, 1);                                                                                     // the wall plate
  sh.line(3, 12, 9, 6, 2, 2); sh.rect(3, 6, 8, 2, 2); sh.turn(14, [[2, 8], [4, 7], [7, 4], [8, 1]], 3);           // the upper bracket and bowl
  sh.line(3, 40, 9, 34, 2, 2); sh.rect(3, 34, 8, 2, 2); sh.turn(14, [[28, 9], [30, 9], [35, 6], [37, 2]], 3);    // the lower
  sh.rect(13, 14, 2, 14, 4);                                                                                   // the float's staff
  render(img, sh, { 1: box(St, 4), 2: box(I, 3), 3: cyl(Bz, 3), 4: box(Wd, 4, { hi: 1 }) });
  for (let y = 15; y < 28; y += 3) img.px(14, y, Wd[1]);
  for (let x = 7; x < 21; x++) { img.px(x, 2, x > 15 ? GL[3] : W[3]); img.px(x, 28, x > 15 ? GL[3] : W[3]); }
  drip(img, 14, 9); drip(img, 14, 12); for (const x of [10, 18]) patch(img, x, 31, VG[2], VG[1]);
  return done(img);
}
// the sluice keys on their board: two long T-handled keys for the valves, and a ring of the small ones
function sluiceKeys() {
  const img = new Img(36, 40), sh = new Shape(36, 40);
  sh.rect(0, 0, 36, 8, 1); for (const x of [6, 18, 29]) sh.rect(x, 7, 2, 4, 2);                                 // the board, three hooks
  for (const [x, l] of [[7, 30], [19, 24]]) { sh.rect(x - 5, 10, 11, 3, 3); sh.rect(x - 1, 13, 3, l, 3); sh.rect(x - 2, 10 + l, 5, 5, 4); }   // T handle, shank, socket
  sh.ring(30, 15, 3, 4.5, 5);
  render(img, sh, { 1: box(Wd, 3, { tone: (x, y) => (y === 4 ? -1 : 0) }), 2: box(I, 3), 3: box(I, 3), 4: box(I, 2) });
  for (const [x, y] of [[7, 41], [19, 35]]) { img.px(x, y, Dp[0]); img.px(x + 1, y, Dp[0]); img.px(x, y - 1, Dp[0]); img.px(x + 1, y - 1, Dp[0]); }
  const k = new Shape(36, 40); for (const [x, len, b] of [[27, 10, 1], [30, 13, 2], [33, 8, 1]]) { k.rect(x, 19, 2, len, b); k.rect(x, 19 + len - 2, 3, 2, b); } render(img, k, { 1: box(Bz, 3), 2: box(Bz, 4) });   // the small keys
  for (const [x, y] of [[8, 20], [19, 28]]) patch(img, x, y, Rs[1], Rs[0]);
  return done(img);
}
// a scallop shell carved over a little niche, its ribs fanned from the hinge, a corbel under it
function shellNiche() {
  const img = new Img(32, 32), sh = new Shape(32, 32), cx = 16, cy = 21;
  for (let y = 0; y < 22; y++) for (let x = 0; x < 32; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), k = (a + Math.PI) / Math.PI * 9, f = k - Math.floor(k);
    const edge = 15 + Math.sin(f * Math.PI) * 1.5; if (d < edge && a < 0.05 && a > -Math.PI - 0.05) img.px(x, y, d < 3 ? St[2] : f < 0.22 ? St[1] : f < 0.5 ? St[x > cx ? 5 : 4] : St[x > cx ? 4 : 3]); }   // the ribs, each lit on its east face
  sh.rect(5, 21, 22, 3, 1); sh.poly([[9, 24], [23, 24], [20, 30], [12, 30]], 2); render(img, sh, { 1: box(St, 4), 2: cylH(St, 3) });   // the shelf, the corbel
  for (let x = 12; x < 21; x += 4) { img.px(x, 27, St[2]); img.px(x, 28, St[2]); }
  mossR(img, 3, 12, 2, 0); for (const [x, len] of [[6, 3], [26, 4]]) for (let j = 0; j < len; j++) img.px(x, 24 + j, Gr[2]);
  return done(img);
}

// ================================================================ the back of the room: in the vault
// an iron cage let down on its chain, a drowned man's skull in it, weed hung from the bars
function cage() {
  const img = new Img(26, 52); chainV(img, 13, 0, 12);
  const sh = new Shape(26, 52); sh.ring(13, 22, 9, 11, 1, -Math.PI, 0); sh.rect(2, 22, 22, 2, 1); sh.rect(2, 44, 22, 3, 1); sh.rect(11, 11, 4, 2, 1);   // the dome, the bands
  for (const x of [2, 7, 12, 17, 22]) sh.rect(x, 22, 2, 22, 2);
  for (const x of [5, 10, 15, 20]) for (let y = 13; y < 44; y++) if (!sh.get(x, y) && y > 22) sh.set(x, y, 3);  // the far bars
  sh.ell(13, 49, 4, 3, 4);
  render(img, sh, { 3: { R: I, b: 1, mode: 'flat' }, 1: box(I, 3, { hi: 1 }), 2: box(I, 3, { hi: 1 }), 4: ball(I, 2) });
  const s = new Img(26, 52); stamp(img, ['.bbbb.', 'bBBBBb', 'BkBBkB', 'bBBBBb', '.bkkb.', '.b.b.b'], { b: Bn[1], B: Bn[2], k: Dp[0] }, 10, 37);   // the skull on the floor of it
  for (const [x, len] of [[4, 8], [9, 12], [18, 6], [23, 10]]) for (let j = 0; j < len; j++) { img.px(x, 44 + j - (len > 9 ? 0 : 0), Gr[j < 2 ? 3 : 2]); }
  for (const [x, y] of [[8, 24], [18, 30]]) patch(img, x, y, Rs[1], Rs[0]);
  return done(img);
}
// four eels hung to smoke from an oak rod on two cords
function eels() {
  const img = new Img(36, 34); cord(img, 6, 0, 4, 5, Ea, 3); cord(img, 30, 0, 32, 5, Ea, 3);
  const r = new Shape(36, 34); r.rect(1, 5, 34, 3, 1); render(img, r, { 1: box(Wd, 3, { hi: 1 }) });
  for (const [x, len, s] of [[7, 26, 1], [14, 20, -1], [21, 28, 1], [28, 18, -1]]) {
    for (let j = 0; j < len; j++) { const v = j / len, off = Math.round(Math.sin(v * 3.2) * 1.6 * s * v), w = j < 3 ? 3 : v > 0.85 ? 1 : 2;
      for (let i = 0; i < w; i++) img.px(x + off + i, 8 + j, i === w - 1 && w > 1 ? Bk[4] : j < 3 ? Bk[3] : Bk[2]); if (j > 3 && j < len - 3 && w > 1) img.px(x + off - 1, 8 + j, Bk[1]); }   // a fin down its back, dark
    img.px(x + 1, 9, Dp[0]); for (let i = 0; i < 3; i++) img.px(x + i, 8, I[3]); }                                 // eye; the twine round its head
  return done(img);
}
// a rope ladder let down through a trap in the vault, its oak rungs, the bottom rungs gone green
function ropeLadder() {
  const img = new Img(22, 54), sh = new Shape(22, 54);
  sh.rect(0, 0, 22, 4, 1); sh.rect(2, 4, 18, 2, 2);                                                            // the trap's frame
  render(img, sh, { 1: box(Wd, 2), 2: { c: Dp[0] } });
  for (const [x, s] of [[4, -1], [17, 1]]) for (let y = 4; y < 54; y++) { const o = Math.round(Math.sin(y / 14) * s * 0.8); img.px(x + o, y, Ea[(y >> 1) % 2 ? 4 : 3]); img.px(x + o + 1, y, Ea[(y >> 1) % 2 ? 5 : 4]); }
  for (let y = 10; y < 52; y += 7) { const r = new Shape(22, 54); r.rect(3, y, 17, 2, 1); render(img, r, { 1: box(y > 38 ? Gr : Wd, y > 38 ? 2 : 3, { hi: 1 }) }); img.px(4, y, Ea[5]); img.px(17, y, Ea[5]); }
  for (const x of [4, 18]) { img.px(x, 53, Ea[2]); img.px(x + 1, 53, Ea[3]); }
  return done(img);
}
// an oak gutter slung on two chains to take the drip off the vault, running out at its low end
function gutter() {
  const img = new Img(54, 24); chainS(img, 8, 0, 8, 10); chainS(img, 44, 0, 44, 13);
  const sh = new Shape(54, 24); sh.poly([[2, 9], [52, 13], [52, 18], [3, 14]], 1); sh.poly([[2, 9], [52, 13], [52, 14], [2, 10]], 2);   // the trough and its lit lip
  for (const x of [6, 42]) sh.poly([[x, 9 + (x - 2) * 0.08], [x + 5, 9.4 + (x - 2) * 0.08], [x + 5, 16 + (x - 2) * 0.08], [x, 15.6 + (x - 2) * 0.08]], 3);   // the irons it hangs in
  render(img, sh, { 1: box(Wd, 2, { hi: 0 }), 2: box(Wd, 4), 3: box(I, 3) });
  for (let x = 4; x < 52; x++) { const y = Math.round(9 + (x - 2) * 0.08); if (img.get(x, y + 1) !== I[3] && x % 2) img.px(x, y + 1, x > 30 ? GL[3] : W[3]); }
  fall(img, 51, 18, 24); for (const [x, len] of [[18, 5], [19, 3], [30, 6]]) for (let j = 0; j < len; j++) img.px(x, 14 + j + Math.round((x - 2) * 0.08), Gr[j < 2 ? 3 : 2]);
  return done(img);
}
// the keystone of a vault rib, the serpent's head cut on it face on: the brow ridges, the eyes, the fangs, the fins
function keystone() {
  const img = new Img(26, 28), sh = new Shape(26, 28);
  sh.poly([[0, 0], [26, 0], [22, 20], [4, 20]], 1); sh.poly([[3, 6], [6, 2], [8, 7]], 2); sh.poly([[23, 6], [20, 2], [18, 7]], 2);   // the stone, two fins
  sh.poly([[7, 6], [19, 6], [20, 13], [16, 22], [10, 22], [6, 13]], 3);                                        // the head
  render(img, sh, { 1: box(St, 3), 2: box(St, 4), 3: { R: St, b: 4, mode: 'ball' } });
  stamp(img, ['kk....kk', 'kEk..kEk', '.k....k.'], { k: St[1], E: E.glassG[1] }, 9, 9);                         // the eyes, a dull glint
  for (let x = 8; x < 18; x++) img.px(x, 8, St[6]);                                                            // the brow
  stamp(img, ['kkkkkk', 'k.kk.k', 'W....W', 'W....W', '.W..W.'], { k: St[1], W: Bn[2] }, 10, 15);                // the mouth, the fangs
  drip(img, 11, 23); drip(img, 15, 25);
  for (const [x, len] of [[1, 4], [24, 3]]) for (let j = 0; j < len; j++) img.px(x, 1 + j, Gr[2]);
  return done(img);
}
// the stub of a rotten joist out of the vault, its iron strap, bracket fungus shelved along its underside
function fungusBeam() {
  const img = new Img(42, 24), sh = new Shape(42, 24);
  sh.rect(0, 0, 42, 3, 1); sh.rect(2, 3, 36, 8, 2); sh.poly([[38, 3], [41, 4], [39, 7], [42, 9], [38, 11]], 2); sh.rect(8, 3, 3, 8, 3);   // the vault, the joist and its broken end, the strap
  render(img, sh, { 1: box(St, 2), 2: box(Bk, 3, { tone: (x, y) => (y === 6 && x % 7 < 4 ? -1 : 0) }), 3: box(I, 3) });
  for (const [x, w] of [[14, 8], [24, 6], [31, 5], [19, 4]]) { const f = new Shape(42, 24), y = x === 19 ? 15 : 11; f.ell(x, y, w / 2, 3, 1); for (let i = 0; i < 42; i++) for (let j = 0; j < y; j++) f.set(i, j, 0); render(img, f, { 1: { R: Bn, b: 1, mode: 'box', hi: 2 } }); for (let i = -w / 2 + 1; i < w / 2; i += 2) img.px(x + i, y + 1, Bn[0]); }   // the brackets
  for (const [x, len] of [[5, 7], [6, 4], [35, 9], [36, 5]]) for (let j = 0; j < len; j++) img.px(x, 11 + j, Gr[j < 2 ? 3 : 2]);
  return done(img);
}
// the mud nests of the swallows that hunt over the channel, cupped under the vault, one bird looking out
function swallowNests() {
  const img = new Img(40, 18), sh = new Shape(40, 18);
  sh.rect(0, 0, 40, 2, 1);
  for (const [x, w, h] of [[2, 9, 11], [12, 8, 9], [21, 10, 13], [32, 7, 8]]) sh.poly([[x, 2], [x + w, 2], [x + w - 1, h - 2], [x + w / 2, h], [x + 1, h - 2]], 2);
  render(img, sh, { 1: box(St, 2), 2: { R: Ea, b: 3, mode: 'ball', tone: (x, y) => ((((x >> 1) * 3 + (y >> 1)) % 4) === 0 ? 1 : 0) } });   // mud in pellets
  for (const [x, y] of [[5, 4], [14, 3], [34, 3]]) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) img.px(x + i, y + j, Dp[0]);   // the doors
  stamp(img, ['.kk.', 'kWkk', '.kWw'], { k: Dp[2], W: Bn[2], w: E.carpet[1] }, 24, 4);                          // a swallow's face in hers
  for (const [x, y] of [[8, 12], [26, 15]]) { img.px(x, y, Bn[2]); img.px(x, y + 1, Bn[1]); }
  return done(img);
}

export const MORE2 = [
  { k: 'fountain', at: 'floor', paint: fountain, weight: 0.8 },
  { k: 'serpentSkull', at: 'floor', paint: serpentSkull, weight: 0.8 },
  { k: 'waterJars', at: 'floor', paint: waterJars, weight: 0.9 },
  { k: 'divingBell', at: 'floor', paint: divingBell, weight: 0.7 },
  { k: 'waterScrew', at: 'floor', paint: waterScrew, weight: 0.7 },
  { k: 'columnDrum', at: 'floor', paint: columnDrum, weight: 0.9 },
  { k: 'archPier', at: 'floor', paint: archPier, weight: 0.6 },
  { k: 'sandbags', at: 'floor', paint: sandbags, weight: 1 },
  { k: 'tarPot', at: 'floor', paint: tarPot, weight: 0.8 },
  { k: 'poleRack', at: 'floor', paint: poleRack, weight: 0.8 },
  { k: 'lanternPost', at: 'floor', paint: lanternPost, weight: 0.8 },
  { k: 'creel', at: 'floor', paint: creel, weight: 1 },
  { k: 'valveStand', at: 'floor', paint: valveStand, weight: 0.9 },
  { k: 'heron', at: 'floor', paint: heron, weight: 0.7 },
  { k: 'bellShrine', at: 'floor', paint: bellShrine, weight: 0.6 },
  { k: 'fishSpout', at: 'wall', paint: fishSpout, weight: 1, lift: [2, 4] },
  { k: 'gauge', at: 'wall', paint: gauge, weight: 0.9, lift: [2, 4] },
  { k: 'spearRail', at: 'wall', paint: spearRail, weight: 0.9, lift: [4, 6] },
  { k: 'culvert', at: 'wall', paint: culvert, weight: 0.9, lift: [1, 2] },
  { k: 'shield', at: 'wall', paint: shield, weight: 0.8, lift: [4, 6] },
  { k: 'waterClock', at: 'wall', paint: waterClock, weight: 0.8, lift: [2, 4] },
  { k: 'sluiceKeys', at: 'wall', paint: sluiceKeys, weight: 0.8, lift: [3, 5] },
  { k: 'shellNiche', at: 'wall', paint: shellNiche, weight: 0.9, lift: [3, 5] },
  { k: 'cage', at: 'ceil', paint: cage, weight: 0.8 },
  { k: 'eels', at: 'ceil', paint: eels, weight: 0.9 },
  { k: 'ropeLadder', at: 'ceil', paint: ropeLadder, weight: 0.7 },
  { k: 'gutter', at: 'ceil', paint: gutter, weight: 0.9 },
  { k: 'keystone', at: 'ceil', paint: keystone, weight: 1 },
  { k: 'fungusBeam', at: 'ceil', paint: fungusBeam, weight: 0.9 },
  { k: 'swallowNests', at: 'ceil', paint: swallowNests, weight: 1 },
];
