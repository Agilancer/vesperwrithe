// More of the Royal Chapel (tools/art/deco/chapel.mjs takes this list in): ten pieces for the back of the room (an
// abbess's tomb with her effigy, a pulpit, a pair of choir stalls, a bier under its pall, a hooded mourner in stone, a
// rose window, a hatchment, an aumbry with its chalice, a sanctuary lamp and the ringers' ropes) and ten for the front
// layer, drawn over the hero: low things on the flags (a rail, a candlestick thrown down, a missal, handbells, lilies,
// a huddle of candles, a spilled chalice) and short things under the vault (a mourning swag, votive lamps, a tester).
// Candle-warm stone, oak, gilt, wax; red, blue and mourning plum. One light, upper right.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, candle, bellG, idx, E, Z, lerp, archD } from './_brush.mjs';

const Hh = E.hall, G = E.gold, WX = E.wax, Wd = E.wood, I = E.iron, CP = E.carpet, GL = E.glass, GR = E.glassR, GG = E.glassG, Gr = E.grass, Sh = Z.shroud, OL = Hh[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), ball = (R, b) => ({ R, b, mode: 'ball' });
const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
// a lathe-turned thing lying on its side: the profile r(t) along an axis from (x0, y0); banded from the top
function lying(img, x0, y0, len, r, R, b, inner) {
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const t = x + 0.5 - x0, q = y + 0.5 - y0; if (t < 0 || t > len) continue; const rr = r(t); if (rr <= 0 || Math.abs(q) > rr) continue;
    const v = q / rr, c = inner && inner(t, q, rr); img.px(x, y, c || idx(R, b + (v < -0.75 ? 1 : v < -0.25 ? 2 : v < 0.2 ? 1 : v < 0.7 ? 0 : -1))); } }

// ================================================================ the back of the room
// an abbess's tomb: a chest with a blind arcade, and on its slab her effigy: veiled head on a cushion, hands at prayer, feet up
function effigyTomb() {
  const img = new Img(64, 38), sh = new Shape(64, 38);
  sh.rect(0, 34, 64, 4, 1); sh.rect(3, 19, 58, 15, 2); sh.rect(1, 15, 62, 4, 3);
  render(img, sh, { 1: box(Hh, 3), 2: box(Hh, 3, { hi: 0 }), 3: box(Hh, 5) });
  for (let k = 0; k < 5; k++) { const cx = 10 + k * 11; for (let y = 20; y < 33; y++) for (let x = cx - 5; x < cx + 5; x++) { const d = archD(x, y, cx, 33, 8, 12, 0.6); if (d <= 0) img.px(x, y, Hh[d > -1.2 && x < cx ? 1 : 2]); else if (d < 1.2 && x >= cx && y < 33) img.px(x, y, Hh[5]); } }
  for (let x = 4; x < 60; x++) img.px(x, 19, Hh[2]);                                         // the slab's shadow on the chest
  // the effigy: a cushion, her veiled head on it with the face turned up, the long habit, hands joined at prayer, the feet standing up at the end
  const f = new Shape(64, 38);
  f.rect(5, 9, 12, 6, 1);                                                                          // the cushion
  f.poly([[15, 15], [16, 9], [20, 7], [26, 8], [34, 9], [44, 10], [47, 11], [48, 15]], 2);        // the habit
  f.ell(12.5, 7.5, 4.5, 3.8, 3);                                                                   // the veiled head
  f.poly([[21, 8], [22, 3], [24, 2], [25, 3], [26, 8]], 4);                                        // the joined hands
  f.poly([[44, 11], [45, 4], [47, 3], [49, 5], [50, 15], [47, 15]], 5);                            // the feet, toes up, under the hem
  render(img, f, { 1: cylH(Hh, 2), 2: cylH(Hh, 3), 3: ball(Hh, 4), 4: box(Hh, 5, { hi: 1 }), 5: box(Hh, 4, { hi: 1 }) });
  stamp(img, ['.ff', 'fFF', 'fFF', '.f.'], { f: Hh[5], F: Hh[6] }, 13, 4);                         // the face in the veil, lit
  img.px(16, 4, Hh[6]);                                                                            // the nose
  for (const x of [28, 34, 40]) for (let j = 0; j < 4; j++) { over(img, x + j, 10 + j, Hh[2]); over(img, x + j + 1, 10 + j, Hh[2]); }   // folds of the habit
  for (let y = 4; y < 15; y++) over(img, 44, y, Hh[2]);                                            // the hem over her feet
  for (const y of [10, 11, 12]) img.px(4, y, G[y === 12 ? 1 : 2]);                                 // the cushion's tassel
  return done(img);
}
// a pulpit of oak: the tub on its stem, a red fall with the bell, the sounding board over it on a back post
function pulpit() {
  const img = new Img(38, 88), sh = new Shape(38, 88);
  sh.rect(10, 9, 18, 26, 6);                                                                 // the back board
  sh.poly([[7, 88], [11, 82], [27, 82], [31, 88]], 1); sh.turn(19, [[60, 3], [64, 2], [72, 2], [76, 3.5], [79, 2.5], [82, 5]], 2);
  sh.poly([[11, 60], [27, 60], [32, 54], [6, 54]], 3);                                       // the tub's foot, corbelled out
  sh.rect(5, 35, 28, 19, 4); sh.rect(3, 32, 32, 3, 5);                                       // the tub, its rail
  sh.rect(1, 4, 36, 5, 7); sh.poly([[5, 4], [19, 0], [33, 4]], 5);                           // the sounding board
  render(img, sh, { 1: box(Wd, 2), 2: cyl(Wd, 3), 3: box(Wd, 2, { hi: 0 }), 4: box(Wd, 3, { hi: 0 }), 5: box(Wd, 3), 6: box(Wd, 1, { hi: 0 }), 7: box(Wd, 3) });
  for (let y = 13; y < 32; y++) for (let x = 13; x < 25; x++) { const d = archD(x, y, 19, 32, 10, 17, 0.6); if (d <= 0) img.px(x, y, Wd[d > -1.2 && x < 19 ? 0 : 1]); else if (d < 1.2 && x >= 19) img.px(x, y, Wd[3]); }   // its sunk arch
  for (const x0 of [7, 25]) for (let y = 38; y < 52; y++) for (let x = x0; x < x0 + 6; x++) img.px(x, y, y === 38 || x === x0 ? Wd[1] : y === 51 || x === x0 + 5 ? Wd[4] : Wd[2]);   // sunk panels
  for (let y = 35; y < 51; y++) for (let x = 15; x < 23; x++) img.px(x, y, idx(CP, y > 48 ? 1 : x === 15 ? 1 : x > 20 ? 3 : 2));   // the fall
  for (let x = 15; x < 23; x += 2) { img.px(x, 51, G[2]); img.px(x, 52, G[1]); } bellG(img, 19, 37, G, 2);
  for (let x = 3; x < 35; x += 4) { img.px(x, 9, Wd[2]); img.px(x + 1, 9, Wd[2]); img.px(x, 10, Wd[2]); img.px(x + 1, 10, Wd[1]); }   // a valance of drops under the board
  stamp(img, ['.wWW', 'wWWc', 'cccc'], { w: WX[1], W: WX[2], c: CP[1] }, 28, 29);                     // the book on the rail
  sphere(img, 19, 1, 1.6, G, 3);
  return done(img);
}
// two choir stalls: high backs under gabled canopies, the seats tipped up on their misericords, elbows between
function choirStalls() {
  const img = new Img(48, 70), sh = new Shape(48, 70);
  sh.rect(1, 66, 46, 4, 1); sh.rect(2, 16, 44, 50, 2);
  for (const x of [1, 22, 43]) sh.rect(x, 12, 4, 54, 3);                                      // the standards
  for (const cx of [13, 35]) sh.poly([[cx - 10, 14], [cx, 2], [cx + 10, 14]], 4);              // the gables
  sh.rect(0, 14, 48, 3, 5);
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 1, { hi: 0 }), 3: box(Wd, 3), 4: box(Wd, 3, { hi: 1 }), 5: box(Wd, 4) });
  for (const cx of [13, 35]) {
    for (let y = 7; y < 13; y++) for (let x = cx - 4; x < cx + 4; x++) if (Math.abs(x + 0.5 - cx) < (y - 6) * 0.7) img.px(x, y, Wd[1]);                       // the sunk gable
    for (let y = 20; y < 42; y++) for (let x = cx - 7; x < cx + 7; x++) { const d = archD(x, y, cx, 42, 12, 20, 0.6); if (d <= 0) img.px(x, y, Wd[d > -1.2 && x < cx ? 0 : 2]); else if (d < 1.2 && x >= cx) img.px(x, y, Wd[3]); }   // a traceried back
    const s = new Shape(48, 70); s.rect(cx - 8, 44, 16, 3, 1); s.poly([[cx - 7, 47], [cx + 7, 47], [cx + 3, 52], [cx - 3, 52]], 2); s.rect(cx - 8, 54, 16, 11, 3);
    render(img, s, { 1: box(Wd, 4), 2: box(Wd, 3, { hi: 0 }), 3: box(Wd, 2) });                                                                          // the seat's edge, the misericord under it, the front
    for (let y = 56; y < 63; y++) for (let x = cx - 5; x < cx + 5; x++) img.px(x, y, y === 56 || x === cx - 5 ? Wd[1] : Wd[2]);
    sphere(img, cx, 1.5, 1.5, G, 3);
  }
  for (const x of [3, 24, 45]) { const s = new Shape(48, 70); s.ell(x, 41, 3, 3, 1); render(img, s, { 1: ball(Wd, 4) }); }                                  // the elbows
  return done(img);
}
// a bier: the coffin on trestles under a plum pall, the bell worked on it in gold, a fringe along its hem
function bier() {
  const img = new Img(56, 36), sh = new Shape(56, 36);
  for (const x of [10, 42]) { sh.line(x - 3, 35, x + 3, 22, 1, 2); sh.line(x + 4, 35, x - 2, 22, 1, 2); }   // trestles
  sh.rect(6, 28, 44, 2, 1);
  render(img, sh, { 1: box(Wd, 3) });
  const p = new Shape(56, 36);
  p.poly([[4, 26], [3, 12], [7, 7], [13, 5], [43, 5], [49, 7], [53, 12], [52, 26], [48, 24], [44, 27], [39, 24], [34, 27], [28, 24], [22, 27], [17, 24], [12, 27], [8, 24]], 1);
  render(img, p, { 1: { R: Sh, b: 1, mode: 'flat', tone: (x, y) => (y < 7 ? 2 : y < 9 ? 1 : 0) + (x < 7 || (x > 20 && x < 23) || (x > 32 && x < 35) ? -1 : (x > 14 && x < 18) || (x > 38 && x < 42) || x > 49 ? 1 : 0) } });
  for (let x = 4; x < 53; x++) for (let y = 20; y < 28; y++) if (p.get(x, y) === 1 && p.get(x, y + 1) !== 1) { img.px(x, y, G[2]); over(img, x, y - 1, G[x % 4 < 2 ? 3 : 1]); }   // the fringe
  for (let x = 14; x < 43; x++) if (x % 6 < 4) img.px(x, 9, Sh[3]);                                        // the coffin's ridge under the cloth
  bellG(img, 28, 11, G, 2);
  return done(img);
}
// a mourner in stone on a plinth: a hooded sister, head bowed, hands in her sleeves, no face in the cowl
function mourner() {
  const img = new Img(28, 66), sh = new Shape(28, 66);
  sh.rect(1, 58, 26, 8, 1); sh.rect(3, 54, 22, 4, 2);
  sh.poly([[5, 54], [5, 26], [7, 18], [11, 15], [19, 15], [22, 19], [23, 26], [24, 54]], 3);                 // the habit, falling straight
  sh.poly([[8, 20], [8, 9], [11, 4], [15, 2], [20, 4], [23, 9], [23, 15], [20, 19], [13, 20]], 4);          // the cowl, bowed to the east
  sh.poly([[9, 27], [20, 24], [24, 27], [25, 35], [22, 40], [18, 36], [10, 34]], 5);                       // her sleeves, joined, the cuffs hanging
  render(img, sh, { 1: box(Hh, 3), 2: box(Hh, 4), 3: cyl(Hh, 4, { hi: 0 }), 4: box(Hh, 5, { hi: 1 }), 5: box(Hh, 5, { hi: 1 }) });
  const f = new Shape(28, 66); f.poly([[16, 8], [21, 9], [22, 14], [19, 17], [15, 15]], 1); render(img, f, { 1: { R: Hh, b: 1, mode: 'flat' } });   // the hollow of the cowl
  for (let y = 8; y < 16; y++) img.px(15, y, Hh[3]);
  for (let y = 5; y < 20; y++) { over(img, 9, y, Hh[3]); }                                                    // the cowl's fall behind
  for (const [x, y0] of [[8, 37], [13, 38], [18, 42]]) for (let y = y0; y < 53; y++) { img.px(x, y, Hh[3]); img.px(x + 1, y, Hh[3]); }   // long folds
  for (let x = 10; x < 22; x++) over(img, x, x < 18 ? 35 : 39, Hh[2]); for (let x = 18; x < 22; x++) over(img, x, 40, Hh[2]);
  bellG(img, 14, 56, Hh, 2);
  return done(img);
}
// a rose window: eight petals of blue and red glass about the bell in gold glass, stone tracery
function roseWindow() {
  const img = new Img(46, 46), c = 23;
  for (let y = 0; y < 46; y++) for (let x = 0; x < 46; x++) { const dx = x + 0.5 - c, dy = y + 0.5 - c, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (d > 22.5) continue;
    const lit = dx - dy > 0;
    if (d > 18) { img.px(x, y, Hh[d > 21.3 ? (lit ? 6 : 3) : d < 19 ? (lit ? 2 : 5) : 4]); continue; }       // the frame: a roll, lit to the upper right, the reveal lit opposite
    if (d < 6.5) { img.px(x, y, d > 5 ? Hh[lit ? 5 : 3] : GG[d > 3.8 ? 1 : 2]); continue; }                  // the eye
    const k = Math.floor(((a + Math.PI) / (Math.PI * 2)) * 8 + 0.5) % 8, ac = (k / 8) * Math.PI * 2 - Math.PI, px = c + Math.cos(ac) * 12, py = c + Math.sin(ac) * 12, dp = Math.hypot(x + 0.5 - px, y + 0.5 - py);
    if (dp < 4.6) { const R = k % 2 ? GR : GL, beam = dx - dy; img.px(x, y, dp > 3.6 ? R[0] : idx(R, (k % 2 ? 2 : 2) + (beam > 4 && beam < 14 ? 1 : 0) + (dp < 1.4 ? 1 : 0) + (dy > 4 ? -1 : 0))); }
    else img.px(x, y, Hh[dp < 5.6 ? (x + 0.5 - px - (y + 0.5 - py) > 0 ? 5 : 3) : 3]);                       // the stone between
  }
  bellG(img, c, c - 5, GG, 3);
  return done(img);
}
// a hatchment: a mourning board hung on its corner, the bell in gold on a black field, an oak frame
function hatchment() {
  const img = new Img(38, 38), c = 19;
  for (let y = 0; y < 38; y++) for (let x = 0; x < 38; x++) { const dx = x + 0.5 - c, dy = y + 0.5 - c, d = Math.abs(dx) + Math.abs(dy); if (d > 18.5) continue;
    if (d > 15) img.px(x, y, Wd[d > 17.4 ? (dy < 0 ? (dx > 0 ? 5 : 4) : dx > 0 ? 3 : 1) : d < 16 ? (dy < 0 ? 1 : 4) : 3]);
    else img.px(x, y, d > 13.6 && d < 14.6 ? G[1] : E.deep[dy < -dx * 0.6 - 3 ? 1 : 2]); }
  { const b = new Shape(38, 38); b.ring(c, c - 9, 1, 2.6, 1, -Math.PI, 0); b.turn(c, [[c - 8, 2], [c - 7, 3.5], [c - 5, 4.5], [c - 1, 5], [c + 2, 5.6], [c + 4, 7], [c + 5, 8], [c + 6, 8]], 2); b.rect(c - 1, c + 6, 2, 2, 3);
    render(img, b, { 1: box(G, 3), 2: cyl(G, 2, { hi: 1, lo: 0 }), 3: box(G, 2, { hi: 0 }) });
    for (let x = c - 7; x <= c + 7; x++) over(img, x, c + 4, G[1]); }                              // the bell of the house: crown, waist, flared lip, clapper
  { const r = new Shape(38, 38); r.ring(c, 1.5, 0, 2, 1); render(img, r, { 1: box(I, 3) }); }
  return done(img);
}
// an aumbry: a cupboard in the wall, its oak door hung open on iron straps, a gilt chalice and a flask within
function aumbry() {
  const img = new Img(34, 42), sh = new Shape(34, 42);
  sh.rect(0, 36, 26, 3, 1); sh.rect(2, 39, 22, 3, 2);                                        // the sill
  render(img, sh, { 1: box(Hh, 5), 2: box(Hh, 3) });
  for (let y = 0; y < 36; y++) for (let x = 0; x < 26; x++) { const d = archD(x, y, 13, 36, 18, 30, 0.7); if (d <= 0) img.px(x, y, Hh[d > -1.5 && x < 13 ? 2 : y > 33 ? 2 : 1]); else if (d < 4) img.px(x, y, idx(Hh, d < 1 ? (x < 13 ? 6 : 3) : d < 3 ? 4 : x < 13 ? 3 : 6)); }
  const c = new Shape(34, 42); c.turn(10, [[21, 4], [24, 3.5], [27, 1.5], [28, 1], [29, 2], [30, 1], [33, 1.5], [35, 4], [36, 4]], 1); render(img, c, { 1: cyl(G, 3) });   // the chalice
  const f = new Shape(34, 42); f.turn(18, [[24, 1], [27, 1], [29, 3], [35, 3], [36, 2.5]], 1); render(img, f, { 1: cyl(GL, 2) }); img.px(18, 23, Wd[3]); img.px(17, 23, Wd[2]);   // a flask of oil, stoppered
  const d = new Shape(34, 42); d.poly([[24, 8], [32, 5], [32, 39], [24, 36]], 1); render(img, d, { 1: box(Wd, 3, { hi: 1 }) });                                  // the door, edge on to us
  for (const y of [13, 29]) for (let x = 24; x < 32; x++) { img.px(x, y - Math.round((x - 24) * 0.3), I[3]); img.px(x, y + 1 - Math.round((x - 24) * 0.3), I[1]); }
  img.px(30, 22, I[4]); img.px(31, 22, I[4]); img.px(30, 23, I[2]); img.px(31, 23, I[2]);
  return done(img);
}
// the sanctuary lamp: a bowl of red glass in a gilt mount on three chains, always lit
function sanctuaryLamp() {
  const img = new Img(22, 56); chainV(img, 11, 0, 16, G); for (const s of [-1, 0, 1]) chainS(img, 11, 16, 11 + s * 7, 32, G);
  const sh = new Shape(22, 56);
  sh.rect(2, 32, 18, 3, 1); sh.poly([[3, 35], [19, 35], [17, 42], [14, 46], [8, 46], [5, 42]], 2); sh.turn(11, [[46, 3], [48, 2], [49, 3], [51, 1.5], [54, 1], [55, 1]], 3);
  render(img, sh, { 1: box(G, 3), 2: cyl(GR, 2, { hi: 1, lo: 1 }), 3: cyl(G, 3) });
  for (const x of [7, 14]) for (let y = 35; y < 45; y++) over(img, x, y, G[y < 37 ? 3 : 2]);                 // the ribs of the mount
  stamp(img, ['.ff.', 'fFFf', 'fFFf'], { f: E.flame[2], F: E.flame[3] }, 9, 37);                           // the light through the glass
  return { img: done(img), flames: [[11, 32]] };
}
// the ringers' ropes let down from the tower: three, with their woollen sallies, the tails looped up
function bellRopes() {
  const img = new Img(34, 76), R = E.wax;
  for (const [x, len, s0] of [[5, 60, 30], [17, 46, 16], [28, 68, 42]]) {
    for (let y = 0; y < len; y++) { img.px(x, y, R[(y >> 1) % 2 ? 1 : 0]); img.px(x + 1, y, R[(y >> 1) % 2 ? 0 : 1]); }
    for (let j = 0; j < 16; j++) { const hw = j < 1 || j > 14 ? 1 : 2; for (let i = -hw; i <= hw + 1; i++) img.px(x + i, s0 + j, idx(CP, (i > 0 ? 3 : i < -1 ? 1 : 2) - ((j >> 1) % 2 && i < 2 ? 1 : 0))); }   // the sally: tufted red wool
    for (let j = 0; j < 7; j++) { img.px(x - 1, len - 2 + j, R[j < 5 ? 1 : 0]); img.px(x + 2, len - 2 + j, R[2]); } for (const i of [0, 1]) { img.px(x + i, len + 5, R[i ? 1 : 0]); img.px(x + i, len - 3, R[2]); }   // the tail doubled up and whipped to itself
    for (let j = len - 2; j < len + 5; j++) { img.px(x, j, 0); img.px(x + 1, j, 0); }
  }
  return done(img);
}

// ================================================================ the front layer (drawn over the hero)
// a length of the altar rail: oak, turned balusters, a gilt-capped post, the red kneeler along its foot
function altarRail() {
  const img = new Img(54, 19), sh = new Shape(54, 19);
  sh.rect(0, 15, 54, 4, 1); sh.rect(4, 3, 50, 3, 2); sh.rect(1, 3, 5, 12, 3);
  for (let k = 0; k < 6; k++) sh.turn(11 + k * 8, [[6, 1.5], [8, 1.5], [10, 2.8], [12, 1.8], [15, 2.2]], 4 + (k % 2));
  render(img, sh, { 1: cylH(CP, 1), 2: box(Wd, 4), 3: box(Wd, 3), 4: cyl(Wd, 3), 5: cyl(Wd, 3) });
  sphere(img, 3.5, 1.5, 2, G, 3);
  for (let x = 3; x < 52; x += 6) { img.px(x, 17, G[2]); img.px(x + 1, 17, G[2]); img.px(x + 2, 17, G[1]); }
  return done(img);
}
// a gilt candlestick thrown down: its wide foot, the knops of its stem, the pan; the candle snapped off beside it
function candlestickFallen() {
  const img = new Img(44, 14);
  const prof = (t) => (t < 2 ? 6 : t < 3 ? 4.4 : t < 5 ? 3.2 : t < 10 ? 1.2 : t < 13 ? 2.8 : t < 18 ? 1.2 : t < 20 ? 4.6 : t < 23 ? 2.2 : 0);
  lying(img, 1, 7, 23, prof, G, 2);
  for (const x of [3, 10, 14, 18, 21]) for (let y = 0; y < 14; y++) over(img, x, y, G[1]);
  for (let x = 24; x < 34; x++) { img.px(x, 5, WX[2]); img.px(x, 6, WX[2]); img.px(x, 7, WX[1]); img.px(x, 8, WX[0]); }   // the candle still in its socket
  img.px(33, 5, 0); img.px(33, 8, 0); img.px(34, 6, WX[1]); img.px(34, 7, I[1]); img.px(35, 7, I[1]);                    // its end, the wick
  for (let x = 28; x < 42; x++) img.px(x, 13, WX[x > 38 ? 0 : 1]); for (let x = 31; x < 39; x++) img.px(x, 12, WX[x < 34 ? 1 : 2]);   // the wax it shed
  return done(img);
}
// a great missal fallen open on the flags: two swells of pages from the gutter, red boards, a marker
function missal() {
  const img = new Img(30, 12), sh = new Shape(30, 12);
  sh.poly([[0, 12], [1, 9], [29, 9], [30, 12]], 1);
  sh.poly([[2, 9], [2, 6], [6, 3], [11, 2], [15, 5], [15, 9]], 2); sh.poly([[15, 9], [15, 5], [19, 2], [24, 3], [28, 6], [28, 9]], 3);
  render(img, sh, { 1: box(CP, 2), 2: box(WX, 1, { hi: 1, rt: 0, lo: 1 }), 3: box(WX, 1, { hi: 1, lo: 1 }) });
  for (const y of [6, 8]) for (let x = 3; x < 28; x++) if (x !== 14 && x !== 15) over(img, x, y, WX[0]);     // the leaves, edge on
  for (let y = 5; y < 12; y++) img.px(15, y, CP[y > 8 ? 3 : 1]); img.px(16, 10, CP[3]); img.px(16, 11, CP[2]);   // the marker
  for (const x of [1, 27]) { img.px(x, 10, G[3]); img.px(x + 1, 10, G[2]); }                               // gilt corners
  return done(img);
}
// two handbells stood on the flags: turned oak handles, gilt bells with their lips flared
function handbells() {
  const img = new Img(28, 20);
  const one = (cx, top, s) => { const sh = new Shape(28, 20), y0 = top + 6;
    sh.turn(cx, [[top, 1.5], [top + 2, 1.5], [top + 3, 1], [top + 6, 1]], 1);
    sh.turn(cx, [[y0, 1.5], [y0 + 1, 2.5 * s], [y0 + 3, 3.2 * s], [20 - 4, 4 * s], [20 - 2, 5.4 * s], [20, 6 * s]], 2);
    render(img, sh, { 1: cyl(Wd, 4), 2: cyl(G, 3, { hi: 0 }) });
    for (let x = cx - 6; x < cx + 6; x++) { over(img, x, 17, G[1]); } };
  one(9, 0, 1.15); one(21, 5, 0.85);
  return done(img);
}
// lilies for the dead in a pewter jug: long leaves, three white trumpets
function lilies() {
  const img = new Img(30, 24), sh = new Shape(30, 24);
  for (const [x1, y1] of [[6, 7], [14, 4], [23, 6]]) for (let k = 0; k <= 12; k++) { const t = k / 12, x = Math.round(lerp(14, x1, t * t * 0.5 + t * 0.5)), y = Math.round(lerp(15, y1, t)); img.px(x, y, Gr[4]); img.px(x + 1, y, Gr[3]); }
  for (const [x0, s] of [[11, -1], [17, 1]]) for (let j = 0; j < 8; j++) { const x = x0 + s * Math.round(j * 1.1); img.px(x, 14 - j, Gr[3]); img.px(x + s, 14 - j, Gr[j > 4 ? 5 : 4]); if (j < 6) img.px(x + s * 2, 13 - j, Gr[4]); }   // long leaves
  sh.turn(14, [[14, 3.5], [15, 2], [17, 2.5], [18, 5], [21, 5], [23, 3], [24, 4]], 1); sh.ring(19.5, 18.5, 2, 3.4, 2, -Math.PI / 2, Math.PI / 2);
  render(img, sh, { 1: cyl(I, 3), 2: box(I, 3, { hi: 1 }) });
  const L = ['.WW.WW.', 'WWWWWWw', 'wWWyWWw', '.wWyWw.', '..wWw..'], Rr = L.map((r) => [...r].reverse().join(''));
  stamp(img, L, { w: WX[1], W: WX[2], y: G[3] }, 1, 1); stamp(img, Rr, { w: WX[1], W: WX[2], y: G[3] }, 11, 0); stamp(img, Rr, { w: WX[1], W: WX[2], y: G[3] }, 21, 2);
  return done(img);
}
// a huddle of candles burned down on the flags, their wax run together
function candleHuddle() {
  const img = new Img(32, 20), flames = [];
  for (let x = 0; x < 32; x++) { const e = Math.min(x, 31 - x); if (e > 0) img.px(x, 19, WX[0]); if (e > 2) img.px(x, 18, WX[x > 20 ? 1 : 0]); if (e > 5 && (x < 12 || x > 15)) img.px(x, 17, WX[1]); }   // the wax run together
  for (const [x, h, w, lit] of [[3, 5, 4, 0], [9, 11, 3, 1], [14, 7, 4, 1], [20, 13, 3, 1], [25, 4, 4, 0]]) { const yb = 18;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - 1 - j, WX[i === w - 1 ? 2 : i === 0 ? 0 : 1]);
    for (let i = 1; i < w; i++) img.px(x + i, yb - 1 - h, WX[2]);                                             // the top, melted down on the west
    img.px(x, yb - h, WX[1]); img.px(x, yb - h + 1, WX[1]); img.px(x + 1, yb - h + 2, WX[2]); img.px(x + 1, yb - h + 3, WX[2]);   // a run of wax down its face
    img.px(x + 1, yb - 2 - h, I[2]); if (lit) flames.push([x + 2, yb - 1 - h]);
  }
  return { img: done(img), flames };
}
// a chalice tipped over, its wine run out across the flags
function chaliceSpilled() {
  const img = new Img(38, 14);
  for (let x = 0; x < 17; x++) { img.px(x, 13, CP[x < 3 ? 1 : 2]); if (x > 2 && x < 15) img.px(x, 12, CP[x > 5 && x < 11 ? 3 : 2]); }   // the wine
  const prof = (t) => (t < 6 ? 5.5 : t < 10 ? Math.sqrt(Math.max(0, 30 - (t - 6) * (t - 6) * 1.9)) + 0.3 : t < 13 ? 1.3 : t < 16 ? 2.8 : t < 19 ? 1.3 : t < 22 ? 1.3 + (t - 19) * 1.3 : t < 24 ? 5.5 : 0);
  lying(img, 13, 6.5, 24, prof, G, 2);
  for (let y = 0; y < 13; y++) for (let x = 11; x < 17; x++) { const d = Math.hypot((x + 0.5 - 14) / 2.6, (y + 0.5 - 6.5) / 5.6); if (d <= 1) img.px(x, y, d > 0.62 ? G[y < 4 ? 4 : y < 9 ? 3 : 2] : y > 7 ? CP[1] : G[0]); }   // its mouth, the last of the wine in it
  for (const x of [26, 29, 32, 35]) for (let y = 0; y < 14; y++) over(img, x, y, G[1]);
  return done(img);
}
// a mourning swag: plum cloth caught up on three gilt bosses, its tails let fall at the ends
function swag() {
  const img = new Img(72, 30);
  for (const [x0, x1] of [[5, 36], [36, 67]]) for (let x = x0; x <= x1; x++) { const t = (x - x0) / (x1 - x0), sg = Math.sin(t * Math.PI), y = Math.round(4 + sg * 10), th = 4 + Math.round(sg * 4);
    for (let j = 0; j < th; j++) { const v = j / th; img.px(x, y + j, Sh[v < 0.2 ? 3 : v < 0.45 ? 2 : v < 0.6 ? 1 : v < 0.85 ? 2 : 1]); } img.px(x, y + th, G[(x >> 1) % 2 ? 2 : 1]); }
  for (const [x0, len] of [[1, 24], [64, 26]]) for (let j = 0; j < len; j++) for (let i = 0; i < 7; i++) { if (j > len - 4 && (i + (len - j)) % 4 > len - j) continue; img.px(x0 + i, 4 + j, j >= len - 5 && j < len - 3 ? G[2] : Sh[i === 2 || i === 5 ? 1 : i === 3 ? 3 : 2]); }   // the tails, pleated
  for (const x of [4, 36, 67]) { sphere(img, x + 0.5, 4, 3.5, G, 2); img.px(x, 4, G[1]); img.px(x + 1, 4, G[1]); img.px(x, 5, G[1]); }
  return done(img);
}
// three votive lamps of blue and red glass let down on chains to different lengths
function votiveLamps() {
  const img = new Img(34, 32);
  for (const [x, len, R] of [[6, 14, GL], [17, 22, GR], [27, 9, GL]]) { chainV(img, x, 0, len, G);
    const sh = new Shape(34, 32); sh.rect(x - 3, len, 7, 2, 1); sh.poly([[x - 3, len + 2], [x + 4, len + 2], [x + 3, len + 6], [x + 1, len + 8], [x, len + 8], [x - 2, len + 6]], 2);
    render(img, sh, { 1: box(G, 3), 2: cyl(R, 2, { hi: 1 }) });
    stamp(img, ['ff', 'fF'], { f: E.flame[2], F: E.flame[3] }, x, len + 3);
    img.px(x, len + 9, G[2]); img.px(x + 1, len + 9, G[1]); }
  return done(img);
}
// a tester: the canopy over a stall or a tomb, an oak frame on two chains, a red valance cut in tongues, gilt fringe
function tester() {
  const img = new Img(62, 26); for (const x of [8, 53]) chainV(img, x, 0, 9, I);
  const sh = new Shape(62, 26); sh.rect(0, 9, 62, 4, 1); sh.rect(2, 13, 58, 2, 2);
  render(img, sh, { 1: box(Wd, 4), 2: box(Wd, 2) });
  for (let k = 0; k < 7; k++) { const x0 = 3 + k * 8; for (let j = 0; j < 9; j++) { const inset = j < 5 ? 0 : j - 4; for (let i = inset; i < 8 - inset; i++) img.px(x0 + i, 15 + j, j === 0 ? CP[1] : i === 7 - inset ? CP[3] : i === inset ? CP[1] : CP[2]); }
    img.px(x0 + 3, 24, G[3]); img.px(x0 + 4, 24, G[2]); img.px(x0 + 3, 25, G[2]); img.px(x0 + 4, 25, G[1]); }
  for (let x = 2; x < 60; x += 2) img.px(x, 11, G[2]);
  bellG(img, 31, 9, G, 2);
  return done(img);
}

export const MORE = [
  { k: 'effigyTomb', at: 'floor', paint: effigyTomb, weight: 1.1 },
  { k: 'pulpit', at: 'floor', paint: pulpit, weight: 1.4 },
  { k: 'choirStalls', at: 'floor', paint: choirStalls, weight: 1.2 },
  { k: 'bier', at: 'floor', paint: bier, weight: 0.7 },
  { k: 'mourner', at: 'floor', paint: mourner, weight: 0.9 },
  { k: 'roseWindow', at: 'wall', paint: roseWindow, weight: 1.2, lift: [4, 6] },
  { k: 'hatchment', at: 'wall', paint: hatchment, weight: 1, lift: [3, 5] },
  { k: 'aumbry', at: 'wall', paint: aumbry, weight: 1.5, lift: [2, 3] },
  { k: 'sanctuaryLamp', at: 'ceil', paint: sanctuaryLamp, weight: 1.2 },
  { k: 'bellRopes', at: 'ceil', paint: bellRopes, weight: 0.8 },
  { k: 'altarRail', at: 'floor', layer: 'front', paint: altarRail, weight: 1.6 },
  { k: 'candlestickFallen', at: 'floor', layer: 'front', paint: candlestickFallen, weight: 1.4 },
  { k: 'missal', at: 'floor', layer: 'front', paint: missal },
  { k: 'handbells', at: 'floor', layer: 'front', paint: handbells, weight: 1.3 },
  { k: 'lilies', at: 'floor', layer: 'front', paint: lilies, weight: 1.2 },
  { k: 'candleHuddle', at: 'floor', layer: 'front', paint: candleHuddle, weight: 1.3 },
  { k: 'chaliceSpilled', at: 'floor', layer: 'front', paint: chaliceSpilled, weight: 1.3 },
  { k: 'swag', at: 'ceil', layer: 'front', paint: swag, weight: 1.2 },
  { k: 'votiveLamps', at: 'ceil', layer: 'front', paint: votiveLamps, weight: 1.2 },
  { k: 'tester', at: 'ceil', layer: 'front', paint: tester, weight: 0.8 },
];
