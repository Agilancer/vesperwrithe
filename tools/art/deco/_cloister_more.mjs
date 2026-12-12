// More of the Marble Cloister (tools/art/deco/cloister.mjs takes this list in): ten pieces for the back of the room
// (a long-case clock, a lancet of blue glass, an armillary, a candelabrum, a banner, a cenotaph, a broken arch, a bell
// in its frame, a hanging basket, a portrait) and ten for the front layer, drawn over the hero: low things on the flags
// and garlands, ivy and chains high under the vault. Same marble, bronze and moss; one light, upper right.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, candle, leaf, bellG, ivyMass, idx, E, Z, lerp, archD, hash } from './_brush.mjs';

const M = E.marble, Gr = E.grass, Lf = E.leaf, Bz = E.bronze, GL = E.glass, VG = E.verdigris, Go = E.gold, Cp = E.carpet, Sh = Z.shroud, OL = M[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
// ivy: a stem that wanders from (x0, y0) for n steps, leaves alternating on it
function ivy(img, x0, y0, n, seed, dx = 0) { let x = x0; for (let j = 0; j < n; j++) { const y = y0 + j; x += hash(j >> 2, seed, 7) < 0.3 ? (hash(j, seed, 3) < 0.5 ? -1 : 1) : 0; x += j % 6 === 5 ? dx : 0; img.px(x, y, Lf[3]); if (j % 3 === 1) leaf(img, x + (j % 2 ? 2 : -2), y, j + seed, Gr, Lf, j > n - 5 ? 4 : 3); } }

// ================================================================ the back of the room
// a long-case clock in a marble case: a bronze dial under a pediment, the pendulum behind dark glass
function clock() {
  const img = new Img(30, 78), sh = new Shape(30, 78);
  sh.rect(2, 71, 26, 7, 1); sh.rect(4, 67, 22, 4, 2);                          // plinth, its mould
  sh.rect(7, 37, 16, 30, 3);                                                   // the waist
  sh.rect(5, 34, 20, 3, 2); sh.rect(4, 13, 22, 21, 4); sh.rect(2, 10, 26, 3, 5);   // a mould, the hood, its cornice
  sh.poly([[3, 10], [15, 2], [27, 10]], 6);                                     // the pediment
  render(img, sh, { 1: box(M, 3), 2: box(M, 4), 3: box(M, 3), 4: box(M, 4), 5: box(M, 5), 6: box(M, 4, { hi: 1 }) });
  sphere(img, 15, 2.5, 2.5, Bz, 4);                                            // a bronze ball on the peak
  for (let y = 5; y < 10; y++) for (let x = 8; x < 22; x++) if (Math.abs(x + 0.5 - 15) < (y - 4) * 1.3) img.px(x, y, M[2]);   // the sunk tympanum
  // the dial: a bronze ring, a pale face, the hours struck in it, two hands at ten to two
  for (let y = 14; y < 33; y++) for (let x = 5; x < 25; x++) { const d = Math.hypot(x + 0.5 - 15, y + 0.5 - 23.5); if (d < 9) img.px(x, y, d > 7 ? Bz[x + y < 37 ? 3 : x - y > -6 ? 6 : 5] : d > 6.2 ? Bz[2] : M[x - y > -6 ? 7 : 6]); }
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; img.px(15 + Math.cos(a) * 5.2, 23.5 + Math.sin(a) * 5.2, k % 3 ? M[4] : Bz[2]); }
  for (let s = 0; s < 4; s++) { img.px(14 - s * 0.8, 23 - s, Bz[1]); img.px(15 + s, 23 - s * 0.7, Bz[1]); } img.px(15, 23, Bz[1]); img.px(14, 23, Bz[1]);
  // the door of the waist: dark glass, the pendulum's rod and bob at the end of its swing
  for (let y = 40; y < 64; y++) for (let x = 10; x < 20; x++) img.px(x, y, y === 40 || x === 10 ? M[1] : GL[x > 16 && y < 52 ? 1 : 0]);
  for (let y = 41; y < 57; y++) img.px(14 + Math.round((y - 41) / 9), y, Bz[4]);
  sphere(img, 16.5, 58.5, 2.6, Bz, 4);
  for (let y = 40; y < 64; y++) img.px(20, y, M[5]); for (let x = 10; x < 21; x++) img.px(x, 64, M[5]);
  for (let x = 6; x < 26; x += 2) img.px(x, 12, M[3]);                          // dentils under the cornice
  return done(img);
}
// a lancet of blue glass leaded in diamonds, the moon through it; a marble frame and sill
function lancet() {
  const img = new Img(34, 70), cx = 17, yb = 64;
  for (let y = 0; y < 66; y++) for (let x = 0; x < 34; x++) {
    const d = archD(x, y, cx, yb, 22, 60, 0.6), left = x + 0.5 < cx;
    if (d <= 0) {                                                               // glass
      const lead = (x + y) % 7 === 0 || (((x - y) % 7) + 7) % 7 === 0, beam = x - y * 0.45;   // the moon's slant across it
      let t = beam > -6 && beam < 1 ? 3 : beam >= 1 && beam < 5 ? 2 : 1; if (d > -2) t -= 1; if (y > 52) t -= 1;
      img.px(x, y, lead ? GL[0] : idx(GL, t));
    } else if (d < 5) img.px(x, y, idx(M, d < 1 ? (left ? 5 : 2) : d < 4 ? 4 : left ? 2 : 6));   // the frame: a roll between two fillets
  }
  for (let y = 22; y < yb; y++) { img.px(cx - 1, y, M[3]); img.px(cx, y, M[5]); }   // the mullion
  for (let y = 8; y < 22; y++) for (let x = 9; x < 25; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - 15); if (d < 6 && archD(x, y, cx, yb, 22, 60, 0.6) <= 0) img.px(x, y, d > 4.4 ? M[x > cx ? 5 : 3] : d < 2 ? GL[3] : GL[d < 3 ? 0 : 2]); }   // an eye in the head
  const sh = new Shape(34, 70); sh.rect(0, 64, 34, 3, 1); sh.rect(2, 67, 30, 3, 2); render(img, sh, { 1: box(M, 5), 2: box(M, 3) });
  return done(img);
}
// an armillary sphere of bronze on a turned marble stand
function armillary() {
  const img = new Img(32, 58), sh = new Shape(32, 58);
  sh.turn(16, [[32, 2], [34, 3.5], [36, 2], [37, 2.5], [41, 4.5], [45, 3], [48, 2.5], [50, 5], [51, 5]], 1); sh.rect(9, 51, 14, 3, 2); sh.rect(7, 54, 18, 4, 3);
  render(img, sh, { 1: cyl(M, 4), 2: box(M, 5), 3: box(M, 3) });
  const g = new Shape(32, 58);
  g.ring(16, 15, 12.2, 14.2, 1); g.ell(16, 15, 13.5, 2.6, 2); g.ell(16, 15, 11.6, 1.2, 0);       // the meridian, the horizon band (hollow)
  render(img, g, { 1: box(Bz, 4, { hi: 1 }), 2: box(Bz, 5, { hi: 1 }) });
  for (let k = 0; k <= 60; k++) { const a = (k / 60) * Math.PI * 2, x = 16 + Math.cos(a) * 5 + Math.sin(a) * 5.4, y = 15 + Math.sin(a) * 11; img.px(x, y, Bz[Math.cos(a) > 0 ? 5 : 3]); img.px(x + 1, y, Bz[Math.cos(a) > 0 ? 6 : 4]); }   // the ecliptic, tilted
  sphere(img, 16, 15, 3, Go, 3);                                                                                                           // the earth, gilt
  { const f = new Shape(32, 58); f.ring(16, 15, 14.6, 16.4, 1, 0.5, Math.PI - 0.5); f.rect(15, 29, 2, 3, 1); render(img, f, { 1: box(Bz, 3, { hi: 0 }) }); }                         // the fork it turns in
  return done(img);
}
// a standing candelabrum of bronze, three lights
function candelabrum() {
  const img = new Img(32, 66), sh = new Shape(32, 66);
  sh.poly([[6, 66], [10, 60], [22, 60], [26, 66]], 1); sh.turn(16, [[22, 1.5], [26, 3], [29, 1.5], [40, 1.5], [43, 3.5], [46, 1.5], [56, 2], [60, 4]], 2);
  sh.curve([[16, 24], [9, 27], [5, 21], [5, 15]], 3, 2); sh.curve([[16, 24], [23, 27], [27, 21], [27, 15]], 3, 2); sh.rect(15, 10, 2, 13, 3);
  for (const x of [5, 16, 27]) sh.poly([[x - 3, x === 16 ? 8 : 13], [x + 4, x === 16 ? 8 : 13], [x + 2, x === 16 ? 11 : 16], [x - 1, x === 16 ? 11 : 16]], 4);
  render(img, sh, { 1: box(Bz, 3), 2: cyl(Bz, 4), 3: box(Bz, 4, { hi: 1, lo: 1 }), 4: box(Bz, 5) });
  const flames = [5, 16, 27].map((x) => candle(img, x, x === 16 ? 8 : 13, 6));
  for (const y of [34, 50]) { img.px(16, y, Bz[6]); img.px(17, y, Bz[6]); }
  return { img: done(img), flames };
}
// a banner of the house: wine cloth on a bronze rod, the bell in gold, a swallow tail
function banner() {
  const img = new Img(30, 62), sh = new Shape(30, 62);
  sh.poly([[4, 4], [26, 4], [26, 56], [20, 49], [15, 55], [10, 49], [4, 56]], 1);
  render(img, sh, { 1: { R: Cp, b: 1, mode: 'flat', tone: (x, y) => { const u = (x - 4) % 8; return (u < 2 ? -1 : u > 4 && u < 7 ? (x > 18 ? 2 : 1) : 0) + (y < 7 ? -1 : 0); } } });
  for (let y = 5; y < 56; y++) for (const x of [5, 25]) if (img.a(x, y)) img.px(x, y, Go[x === 25 ? 3 : 2]);         // gold borders
  for (let x = 5; x < 26; x++) { img.px(x, 9, Go[2]); if (x % 2) img.px(x, 10, Go[1]); }
  bellG(img, 15, 17, Go, 2); for (let x = 9; x < 22; x++) if (x % 3) img.px(x, 31, Go[2]);                              // the device, a rule under it
  for (const [x, y] of [[10, 36], [15, 39], [20, 36]]) stamp(img, ['.g.', 'gGg', '.g.'], { g: Go[2], G: Go[3] }, x - 1, y);   // three bezants
  for (const x of [4, 15, 26]) { img.px(x, x === 15 ? 56 : 57, Go[3]); img.px(x, x === 15 ? 57 : 58, Go[2]); img.px(x, x === 15 ? 58 : 59, Go[1]); }   // tassels
  const r = new Shape(30, 62); r.rect(1, 1, 28, 3, 1); render(img, r, { 1: cylH(Bz, 4) }); sphere(img, 1.5, 2.5, 2, Bz, 4); sphere(img, 28.5, 2.5, 2, Bz, 4);
  return done(img);
}
// a cenotaph: an obelisk on a die, a bronze wreath hung on it
function cenotaph() {
  const img = new Img(38, 86), sh = new Shape(38, 86);
  sh.rect(0, 80, 38, 6, 1); sh.rect(3, 76, 32, 4, 2); sh.rect(6, 54, 26, 22, 3); sh.rect(4, 51, 30, 3, 4);
  sh.poly([[10, 51], [28, 51], [23, 8], [15, 8]], 5); sh.poly([[15, 8], [23, 8], [19, 1]], 6);
  render(img, sh, { 1: box(M, 3), 2: box(M, 4), 3: box(M, 3), 4: box(M, 5), 5: box(M, 4, { hi: 0 }), 6: box(M, 5, { hi: 1 }) });
  for (let y = 9; y < 51; y++) { const hw = lerp(4, 9, (y - 8) / 43); for (let x = Math.ceil(19 + hw * 0.25); x < 19 + hw - 1; x++) img.px(x, y, M[5]); }   // its east face takes the light
  for (let y = 57; y < 73; y++) for (let x = 10; x < 28; x++) img.px(x, y, y === 57 || x === 10 ? Bz[1] : y === 72 || x === 27 ? Bz[4] : Bz[2]);          // a bronze tablet
  for (let y = 60; y < 70; y += 3) for (let x = 12; x < 26; x++) if ((x * 7 + y) % 5) img.px(x, y, Bz[4]);                                               // its lines
  const w = new Shape(38, 86); w.ring(19, 32, 4, 7, 1); render(img, w, { 1: { R: E.grass, b: 4, mode: 'box', hi: 1, tone: (x, y) => (((x >> 1) + (y >> 1)) % 3 === 0 ? -1 : 0) } });
  for (const [x, s2] of [[16, -1], [21, 1]]) for (let j = 0; j < 4; j++) { img.px(x + (j > 1 ? s2 : 0), 39 + j, Sh[2]); img.px(x + 1 + (j > 1 ? s2 : 0), 39 + j, Sh[3]); }                                        // the ribbon
  return done(img);
}
// a broken arch standing free: one pier whole, the ring snapped past its crown, the other pier a stump; ivy on it
function ruinArch() {
  const img = new Img(64, 90), sh = new Shape(64, 90);
  sh.rect(2, 84, 16, 6, 1); sh.rect(5, 30, 10, 54, 2); sh.rect(3, 27, 14, 3, 3);                              // the whole pier
  sh.ring(34, 28, 18, 26, 4, -Math.PI, -1.3);                                                              // the ring, snapped
  sh.rect(46, 84, 16, 6, 1); sh.poly([[49, 84], [49, 58], [52, 55], [54, 59], [57, 56], [59, 61], [59, 84]], 2);   // the stump
  sh.poly([[24, 90], [25, 84], [33, 82], [37, 86], [37, 90]], 5); sh.poly([[36, 90], [38, 87], [43, 87], [44, 90]], 6);   // two voussoirs on the ground
  render(img, sh, { 1: box(M, 3), 2: box(M, 4, { hi: 0 }), 3: box(M, 5), 4: { R: M, b: 4, mode: 'flat' }, 5: box(M, 4), 6: box(M, 3) });
  for (let y = 0; y < 30; y++) for (let x = 0; x < 64; x++) if (sh.get(x, y) === 4) { const d = Math.hypot(x + 0.5 - 34, y + 0.5 - 28), a = Math.atan2(y + 0.5 - 28, x + 0.5 - 34), j = ((a + Math.PI) * 3.6) % 1; img.px(x, y, j < 0.11 && d < 24.8 ? M[2] : d > 24.8 ? M[6] : d < 19.2 ? M[2] : d > 22 && d < 23 ? M[3] : M[x > 34 ? 5 : 4]); }   // voussoirs, a sunk moulding
  for (let y = 32; y < 84; y += 13) for (let x = 5; x < 15; x++) img.px(x, y, M[2]);                                                                         // the pier's courses
  for (let y = 62; y < 84; y += 11) for (let x = 49; x < 59; x++) if (img.a(x, y)) img.px(x, y, M[2]);
  for (let y = 30; y < 84; y++) { img.px(13, y, M[5]); img.px(14, y, M[6]); } for (let y = 60; y < 84; y++) { img.px(58, y, M[6]); }
  for (const [x, y] of [[52, 55], [53, 57], [57, 56], [58, 59], [40, 3], [41, 5], [41, 7], [40, 8], [39, 9]]) if (img.a(x, y)) img.px(x, y, M[7]);                                // fresh breaks
  ivyMass(img, 6, 26, 7, 24, 3, Gr, Lf); ivyMass(img, 12, 28, 5, 11, 9, Gr, Lf);
  return done(img);
}
// the house's bell hung in a marble frame, low enough to strike
function bellFrame() {
  const img = new Img(40, 64), sh = new Shape(40, 64);
  sh.rect(0, 59, 40, 5, 1); sh.rect(3, 12, 6, 47, 2); sh.rect(31, 12, 6, 47, 2); sh.rect(1, 9, 10, 3, 3); sh.rect(29, 9, 10, 3, 3); sh.rect(0, 3, 40, 6, 4);
  sh.poly([[2, 3], [20, 0], [38, 3]], 5);
  render(img, sh, { 1: box(M, 3), 2: cyl(M, 4), 3: box(M, 5), 4: box(M, 4), 5: box(M, 5, { hi: 1 }) });
  for (let x = 4; x < 36; x += 4) { img.px(x, 6, M[3]); img.px(x + 1, 6, M[3]); }
  const b = new Shape(40, 64); b.rect(18, 9, 4, 5, 1); b.turn(20, [[14, 3], [17, 5], [22, 6], [30, 7.5], [34, 9.5], [37, 11], [38, 11]], 2); b.rect(19, 38, 2, 5, 3);
  render(img, b, { 1: box(Bz, 3), 2: cyl(Bz, 4), 3: box(Bz, 2) }); sphere(img, 20, 44, 2.2, Bz, 3);
  for (let x = 12; x < 28; x++) { if (img.a(x, 20)) img.px(x, 20, Bz[2]); if (img.a(x, 33)) img.px(x, 33, Bz[2]); }
  for (const [x, y] of [[12, 30], [13, 31], [12, 32], [26, 24], [27, 25]]) if (img.a(x, y)) { img.px(x, y, VG[1]); img.px(x, y + 1, VG[0]); }
  return done(img);
}
// a bronze basket on three chains, ferns standing in it and ivy over its lip
function basket() {
  const img = new Img(34, 54); chainV(img, 17, 0, 12, Bz); for (const s of [-1, 0, 1]) chainS(img, 17, 12, 17 + s * 11, 28, Bz);
  for (const [ex, ey] of [[4, 18], [9, 13], [17, 14], [25, 12], [30, 18], [13, 20], [22, 19]]) for (let k = 0; k <= 12; k++) { const t = k / 12, x = Math.round(lerp(17, ex, t)), y = Math.round(lerp(29, ey, t) - Math.sin(t * Math.PI) * 2); img.px(x, y, Gr[t > 0.5 ? 5 : 4]); if (k % 3 === 1) img.px(x + (ex > 17 ? 1 : -1), y - 1, Gr[3]); }
  const sh = new Shape(34, 54); sh.rect(4, 28, 26, 2, 1); sh.poly([[5, 30], [29, 30], [25, 37], [20, 39], [14, 39], [9, 37]], 2); sh.rect(15, 39, 4, 2, 1);
  render(img, sh, { 1: box(Bz, 5), 2: cyl(Bz, 4) });
  for (let x = 8; x < 27; x += 3) for (let y = 31; y < 37; y++) if (img.a(x, y)) img.px(x, y, Bz[2]);
  ivyMass(img, 7, 30, 6, 20, 2, Gr, Lf); ivyMass(img, 26, 30, 6, 13, 6, Gr, Lf);
  return done(img);
}
// a portrait in an oval frame of gilt bronze: a veiled lady, half turned
function portrait() {
  const img = new Img(30, 40);
  for (let y = 0; y < 40; y++) for (let x = 0; x < 30; x++) { const u = (x + 0.5 - 15) / 14, v = (y + 0.5 - 21) / 18, d = Math.hypot(u, v), ui = (x + 0.5 - 15) / 11, vi = (y + 0.5 - 21) / 15, di = Math.hypot(ui, vi);
    if (d > 1) continue; if (di > 1) { img.px(x, y, idx(Bz, 4 + (x - y > -4 ? 1 : -1) + (di < 1.12 ? -2 : d > 0.93 ? -1 : 0))); continue; }
    img.px(x, y, E.hall[v > 0.3 ? 1 : ui + vi > 0.2 ? 3 : 2]); }
  const sh = new Shape(30, 40); sh.poly([[7, 35], [8, 29], [12, 26], [20, 26], [23, 30], [24, 35]], 1);                    // her gown
  sh.poly([[11, 22], [11, 13], [14, 9], [18, 9], [21, 13], [21, 23], [19, 26], [13, 26]], 2); sh.rect(15, 21, 3, 5, 4); sh.ell(16.5, 16.5, 3, 4.2, 3);   // dark hair, her neck, her face
  render(img, sh, { 1: { R: Sh, b: 1, mode: 'cyl' }, 2: { R: E.hall, b: 1, mode: 'box', hi: 1 }, 3: { R: E.hall, b: 5, mode: 'ball' }, 4: { R: E.hall, b: 4, mode: 'flat' } });
  for (let y = 6; y < 37; y++) for (let x = 3; x < 27; x++) { const ui = (x + 0.5 - 15) / 11, vi = (y + 0.5 - 21) / 15; if (Math.hypot(ui, vi) > 1 && sh.get(x, y)) img.px(x, y, Bz[3]); }
  img.px(15, 16, E.hall[2]); img.px(18, 16, E.hall[2]); img.px(16, 19, E.hall[3]); img.px(17, 19, E.hall[3]); for (const [x, y] of [[14, 27], [16, 28], [18, 27]]) img.px(x, y, Go[3]);   // her eyes, her mouth, a chain of gold
  const c = new Shape(30, 40); c.poly([[11, 3], [15, 0], [19, 3], [17, 4], [13, 4]], 1); render(img, c, { 1: box(Bz, 5, { hi: 1 }) });
  return done(img);
}

// ================================================================ the front layer (drawn over the hero)
// a run of balustrade still standing at the edge of the walk, its rail broken off
function balusters() {
  const img = new Img(50, 17), sh = new Shape(50, 17);
  sh.rect(0, 14, 50, 3, 1); sh.poly([[0, 1], [33, 1], [35, 3], [33, 4], [0, 4]], 2);
  for (let k = 0; k < 5; k++) sh.turn(5 + k * 8, k < 4 ? [[4, 1.5], [6, 1.5], [9, 3], [12, 2], [14, 2.5]] : [[9, 2], [11, 3], [12, 2], [14, 2.5]], 3 + (k % 2));
  sh.turn(45, [[12, 2], [14, 2.5]], 3);
  render(img, sh, { 1: box(M, 4), 2: box(M, 5), 3: cyl(M, 4), 4: cyl(M, 4) });
  img.px(34, 2, M[7]); img.px(35, 3, M[7]); img.px(36, 9, M[7]); img.px(37, 10, M[6]);
  return done(img);
}
// a fallen capital, its scrolls turned up, on a drum of its column
function capital() {
  const img = new Img(30, 17), sh = new Shape(30, 17);
  sh.rect(7, 11, 16, 6, 1); sh.rect(1, 1, 28, 3, 2); sh.rect(5, 4, 20, 5, 3); sh.ell(5, 7.5, 4.5, 4.5, 4); sh.ell(25, 7.5, 4.5, 4.5, 4); sh.rect(8, 9, 14, 2, 5);
  render(img, sh, { 1: cyl(M, 4), 2: box(M, 5), 3: box(M, 4), 4: { R: M, b: 4, mode: 'ball' }, 5: box(M, 3) });
  for (const cx of [5, 25]) { for (let k = 0; k < 16; k++) { const a = k * 0.55, r = 3.4 - k * 0.2; img.px(cx + Math.cos(a) * r, 7.5 + Math.sin(a) * r, M[2]); } }
  for (let x = 9; x < 22; x += 3) for (let y = 12; y < 17; y++) img.px(x, y, M[3]);
  for (let x = 9; x < 22; x += 2) img.px(x, 6, M[x % 4 === 1 ? 6 : 3]);
  return done(img);
}
// a rose come wild, white blooms
function roses() {
  const img = new Img(34, 19);
  for (let k = 0; k < 90; k++) { const u = hash(k, 3, 1), v = hash(k, 7, 2), x = 3 + u * 28, top = 17 - Math.sin(u * Math.PI) * 13, y = lerp(top, 16, v * v); leaf(img, Math.round(x), Math.round(y), k, Gr, Lf, y < top + 4 ? 4 : y > 12 ? 2 : 3); }
  for (const [x, y] of [[8, 9], [15, 4], [22, 7], [27, 12], [12, 13]]) stamp(img, ['.ww.', 'wWWw', 'wWsw', '.ss.'], { w: E.wax[1], W: E.wax[2], s: E.wax[0] }, x, y);
  for (const x of [10, 17, 24]) { img.px(x, 17, E.bark[3]); img.px(x, 18, E.bark[2]); }
  return done(img);
}
// a lathe-turned thing lying on its side: the profile r(t) along an axis from (x0, y0), tilted by `a`; banded from the top
function lying(img, x0, y0, a, len, r, R, b, inner) { const ca = Math.cos(a), sa = Math.sin(a);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const dx = x + 0.5 - x0, dy = y + 0.5 - y0, t = dx * ca + dy * sa, q = -dx * sa + dy * ca; if (t < 0 || t > len) continue; const rr = r(t); if (rr <= 0 || Math.abs(q) > rr) continue;
    const v = q / rr, c = inner && inner(t, q, rr); img.px(x, y, c || idx(R, b + (v < -0.75 ? 1 : v < -0.25 ? 2 : v < 0.2 ? 1 : v < 0.7 ? 0 : -1))); } }
// an urn on its side: foot, belly, neck and a chipped lip, one handle up; its earth spilled, a shoot rooted in it
function urnFallen() {
  const img = new Img(36, 17), sh = new Shape(36, 17);
  sh.poly([[24, 17], [27, 13], [33, 14], [36, 17]], 1); render(img, sh, { 1: { R: E.earth, b: 3, mode: 'box' } });
  const prof = (t) => (t < 2 ? 4.5 : t < 4 ? 1.8 : t < 19 ? 1.8 + 5 * Math.sin(Math.min(1, ((t - 4) / 15) ** 0.75) * Math.PI) ** 0.8 + (t > 12 ? 0.3 : 0) : t < 23 ? 2.6 : 4.6);
  lying(img, 1, 9.5, 0, 25, prof, M, 4, (t, q, rr) => (t >= 23 && q < -2.6 && t > 24 ? 0 : null));
  for (let y = 0; y < 17; y++) { if (img.a(3, y)) img.px(3, y, M[3]); if (img.a(20, y)) img.px(20, y, M[3]); if (img.a(25, y) && y > 6) img.px(25, y, M[6]); }
  img.px(24, 5, 0); img.px(25, 5, 0); img.px(25, 6, 0); img.px(24, 6, M[7]);                                                  // the chip out of its lip
  const h = new Shape(36, 17); h.ring(15, 4.5, 2.2, 3.6, 1, -Math.PI, 0); render(img, h, { 1: box(M, 5, { hi: 1 }) });       // a handle
  ivyMass(img, 30, 9, 5, 5, 4, Gr, Lf);
  return done(img);
}
// flags of the walk heaved up by a root: two slabs tilted against each other, a third lying, the dark under them
function heaved() {
  const img = new Img(40, 13), sh = new Shape(40, 13);
  sh.poly([[3, 13], [16, 6], [20, 13]], 4); sh.poly([[20, 13], [23, 8], [36, 13]], 4);                                    // the dark under them
  sh.poly([[0, 9], [17, 0], [20, 4], [3, 13]], 1); sh.poly([[20, 6], [23, 2], [40, 9], [38, 13]], 2); sh.rect(27, 11, 12, 2, 3);
  render(img, sh, { 1: { R: M, b: 4, mode: 'flat' }, 2: { R: M, b: 4, mode: 'flat' }, 3: box(M, 4), 4: { R: M, b: 1, mode: 'flat' } });
  for (let x = 0; x < 40; x++) { let k = 0; for (let y = 0; y < 13; y++) { const p = sh.get(x, y); if (p === 1 || p === 2) { img.px(x, y, k === 0 ? M[7] : k === 1 ? M[p === 1 ? 5 : 6] : M[sh.get(x, y + 1) === p ? 4 : 2]); k++; } else k = 0; } }   // a lit top face, the slab's thickness, its underside
  for (const [x, h2] of [[19, 6], [20, 8], [21, 5]]) for (let j = 0; j < h2; j++) img.px(x, 12 - j, Gr[j > h2 - 3 ? 5 : 3]);
  img.px(19, 6, Gr[4]);
  return done(img);
}
// flag irises, three in bloom
function irises() {
  const img = new Img(26, 23);
  for (const [x, h, s] of [[3, 12, -1], [6, 16, 0], [9, 13, 1], [12, 17, 0], [15, 12, -1], [18, 15, 1], [21, 11, 1], [10, 8, -1], [16, 8, 1]]) for (let j = 0; j < h; j++) { const xx = x + Math.round((j / h) * (j / h) * s * 3); img.px(xx, 22 - j, Gr[j > h - 4 ? 5 : j > 3 ? 4 : 3]); if (j < h - 3) img.px(xx + 1, 22 - j, Gr[3]); }
  for (const [x, y] of [[4, 2], [10, 0], [17, 3]]) stamp(img, ['..PP..', '.pPPp.', 'pp.yPP', 'dp..pP', 'd....p'], { p: Sh[2], P: Sh[3], d: Sh[1], y: Go[4] }, x, y);   // a standard and two falls each
  return done(img);
}
// a small bell of the cloister, fallen on its side and tipped up on its lip: the dark of its mouth, the clapper out
function bellFallen() {
  const img = new Img(28, 19), prof = (t) => (t < 2 ? 1.6 : t < 5 ? 3.4 + (t - 2) * 0.6 : t < 11 ? 5.2 + (t - 5) * 0.12 : t < 15 ? 5.9 + (t - 11) * 0.7 : 8.8);
  lying(img, 4, 9.5, 0, 16.5, prof, Bz, 4, (t, q, rr) => (t >= 15 ? Bz[q < -rr * 0.3 ? 6 : 5] : t > 9 && t < 10 ? Bz[2] : null));
  { const r = new Shape(28, 19); r.ring(3, 9.5, 1.4, 3, 1); render(img, r, { 1: box(Bz, 3, { hi: 1 }) }); }                    // the loop of its crown
  for (let y = 0; y < 19; y++) for (let x = 17; x < 24; x++) { const d = Math.hypot((x + 0.5 - 20.5) / 2.6, (y + 0.5 - 9.5) / 8.6); if (d <= 1) img.px(x, y, d > 0.6 ? Bz[y < 6 ? 6 : y < 13 ? 5 : 3] : Bz[d < 0.3 ? 0 : 1]); }   // the mouth, dark within its lip
  sphere(img, 24.5, 15.5, 2.2, Bz, 3); for (let k = 0; k < 4; k++) { img.px(21 + k, 11 + k, Bz[3]); img.px(21 + k, 12 + k, Bz[1]); }                                           // the clapper, spilled
  for (const [x, y] of [[9, 6], [10, 6], [9, 7], [10, 7], [13, 11], [14, 11], [13, 12]]) if (img.a(x, y)) img.px(x, y, VG[(x + y) % 2 ? 1 : 2]);
  return done(img);
}
// a garland of bay looped from three bronze rings under the vault, bronze rosettes along it, plum ribbons at its ends
function festoon() {
  const img = new Img(68, 30);
  for (const [x, n] of [[3, 20], [64, 22], [34, 12]]) for (let j = 0; j < n; j++) { const xx = x + Math.round(Math.sin(j / 4) * 1.2); img.px(xx, 6 + j, Sh[j > n - 3 ? 0 : 1]); img.px(xx + 1, 6 + j, Sh[2]); }
  for (const x of [3, 34, 64]) { const r = new Shape(68, 30); r.ring(x + 0.5, 3, 1.6, 3.2, 1); render(img, r, { 1: box(Bz, 4, { hi: 1 }) }); }
  for (const [x0, x1] of [[4, 34], [35, 64]]) for (let x = x0; x <= x1; x++) { const t = (x - x0) / (x1 - x0), y = Math.round(5 + Math.sin(t * Math.PI) * 13), th = 2 + Math.round(Math.sin(t * Math.PI) * 2);
    for (let j = -th; j <= th; j++) { const h = hash(x >> 1, (y + j) >> 1, 5); img.px(x, y + j, j === -th ? Gr[4] : j === th ? Lf[2] : h < 0.2 ? Lf[2] : Gr[j < 0 && h > 0.5 ? 3 : 2]); } }
  for (const [x0, x1] of [[4, 34], [35, 64]]) for (let k = 1; k < 4; k++) { const t = k / 4, x = Math.round(lerp(x0, x1, t)), y = Math.round(5 + Math.sin(t * Math.PI) * 13); img.px(x, y - 1, Bz[6]); img.px(x + 1, y - 1, Bz[5]); img.px(x, y, Bz[4]); img.px(x + 1, y, Bz[3]); }
  return done(img);
}
// a curtain of ivy let down from the vault
function ivyFall() {
  const img = new Img(42, 54);
  [[5, 9, 30], [13, 10, 46], [21, 8, 24], [28, 10, 52], [36, 9, 36]].forEach(([x, w, n], k) => ivyMass(img, x, 0, w, n, k * 5 + 1, Gr, Lf));
  for (let x = 1; x < 41; x++) for (let y = 0; y < 4; y++) { const h = hash(x >> 1, y >> 1, 3); img.px(x, y, h < 0.15 ? Lf[2] : Gr[y === 0 ? 4 : h > 0.6 ? 4 : 3]); }
  return done(img);
}
// three chains left hanging where a lamp was: a hook on one, a broken ring on another
function chains() {
  const img = new Img(24, 50); chainV(img, 4, 0, 24, Bz); chainV(img, 12, 0, 42, Bz); chainV(img, 20, 0, 31, Bz);
  const sh = new Shape(24, 50); sh.ring(12.5, 45, 2, 3.6, 1, -Math.PI * 0.2, Math.PI * 1.1); sh.ring(20.5, 34, 1.6, 3.2, 2, -Math.PI, Math.PI * 0.55); sh.rect(3, 24, 3, 4, 3);
  render(img, sh, { 1: box(Bz, 4, { hi: 1 }), 2: box(Bz, 4, { hi: 1 }), 3: box(Bz, 5) });
  return done(img);
}

export const MORE = [
  { k: 'clock', at: 'floor', paint: clock, weight: 0.8 },
  { k: 'lancet', at: 'wall', paint: lancet, weight: 1.4, lift: [2, 4] },
  { k: 'armillary', at: 'floor', paint: armillary, weight: 0.7 },
  { k: 'candelabrum', at: 'floor', paint: candelabrum, weight: 0.9 },
  { k: 'banner', at: 'wall', paint: banner, weight: 1.2, lift: [3, 5] },
  { k: 'cenotaph', at: 'floor', paint: cenotaph, weight: 0.6 },
  { k: 'ruinArch', at: 'floor', paint: ruinArch, weight: 0.7 },
  { k: 'bellFrame', at: 'floor', paint: bellFrame, weight: 0.5 },
  { k: 'basket', at: 'ceil', paint: basket, weight: 1 },
  { k: 'portrait', at: 'wall', paint: portrait, weight: 1, lift: [3, 5] },
  { k: 'balusters', at: 'floor', layer: 'front', paint: balusters, weight: 1.2 },
  { k: 'capital', at: 'floor', layer: 'front', paint: capital },
  { k: 'roses', at: 'floor', layer: 'front', paint: roses },
  { k: 'urnFallen', at: 'floor', layer: 'front', paint: urnFallen },
  { k: 'heaved', at: 'floor', layer: 'front', paint: heaved },
  { k: 'irises', at: 'floor', layer: 'front', paint: irises },
  { k: 'bellFallen', at: 'floor', layer: 'front', paint: bellFallen, weight: 0.6 },
  { k: 'festoon', at: 'ceil', layer: 'front', paint: festoon, weight: 1.2 },
  { k: 'ivyFall', at: 'ceil', layer: 'front', paint: ivyFall, weight: 1.2 },
  { k: 'chains', at: 'ceil', layer: 'front', paint: chains, weight: 0.8 },
];
