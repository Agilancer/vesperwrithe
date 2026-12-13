// More of the Alchemist's Laboratory (tools/art/deco/lab.mjs takes this list in): ten pieces for the back of the room
// (a homunculus grown in its vat, the choir's organ, a bell jar, a cabinet of curiosities, a worm condenser, a bull's-eye
// window, the serpent that eats its tail, a plague doctor's mask on its peg, a caged lamp, a copper fume hood) and ten
// for the front layer, drawn over the hero: low things on the tiles (a broken flask, books, a cauldron, a crate of
// bottles, a loop of pipe, ingots, a coal scuttle) and short things under the vault (herbs drying, pipes, the choir's
// handbells). Bronze and copper, verdigris, glass, iron and oak, as the tileset; one light, upper right.
import { Img, Shape, render, outline, stamp, sphere, chainV, bellG, glassVessel, leaf, idx, E, Z, HP, lerp, hash } from './_brush.mjs';

const Bz = E.bronze, VG = [E.verdigris[0], HP.verdigris[0], E.verdigris[2], HP.verdigris[1], HP.verdigris[2]], GL = E.glass, GR = E.glassR, GG = E.glassG, I = E.iron, Wd = E.wood, Hh = E.hall, WX = E.wax, Go = E.gold, Fb = Z.fleshB, Sv = Z.shroud, Gr = E.grass, Rg = Z.ragB, Bn = Z.bone, Cp = E.carpet, OL = Bz[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
// a rivet, two by two, lit on its upper right
const rivet = (img, x, y, R, b) => { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); };
// only where the piece is already painted
const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
// a small jar or bottle standing on (x, yb): w wide, h tall, a cork in it
const jar = (img, x, yb, w, h, R, b = 2) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - 1 - j, idx(R, b + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + (j === h - 1 ? 1 : 0))); const cx = x + (w >> 1) - 1; img.px(cx, yb - h - 1, Wd[4]); img.px(cx + 1, yb - h - 1, Wd[5]); };

// ================================================================ the back of the room
// a homunculus grown in a vat of green spirit: a glass cylinder between a bronze cap and plinth, the thing curled in it
function choirVat() {
  const img = new Img(32, 74), sh = new Shape(32, 74);
  sh.rect(1, 68, 30, 6, 1); sh.rect(3, 63, 26, 5, 2);                                                   // plinth, the ring the glass stands in
  sh.rect(3, 9, 26, 5, 2); sh.poly([[5, 9], [27, 9], [22, 4], [10, 4]], 3); sh.rect(13, 0, 6, 4, 4);   // the cap's ring, its dome, the feed pipe
  render(img, sh, { 1: box(Bz, 3), 2: cyl(Bz, 4), 3: cyl(Bz, 4, { hi: 0 }), 4: cyl(Bz, 3) });
  glassVessel(img, 16, [[14, 11], [62, 11]], VG, 19, { lb: 2, hl: false });
  for (let y = 15; y < 19; y++) { img.px(22, y, GL[4]); }                                                // the light on the empty glass over the spirit
  for (let y = 22; y < 60; y++) if (y < 34 || y > 40) { img.px(23, y, VG[4]); }                          // and down the vat's east side
  const c = new Shape(32, 74);                                                                           // the homunculus: a great head, a curled body, knees drawn up
  c.ell(14.5, 44, 4.5, 6.5, 2); c.ell(17, 50, 4, 2.8, 3); c.line(15, 40, 19, 43, 4, 2); c.ell(16.5, 33, 5.2, 5.2, 1);
  render(img, c, { 1: ball(Fb, 3), 2: ball(Fb, 2), 3: ball(Fb, 2), 4: box(Fb, 3, { hi: 0 }) });
  img.px(18, 33, VG[0]); img.px(19, 33, VG[0]); img.px(18, 34, VG[0]);                                   // its eye, shut
  for (let k = 0; k <= 26; k++) { const t = k / 26, x = Math.round(lerp(10, 12, t) + Math.sin(t * Math.PI * 2) * 2), y = Math.round(lerp(44, 19, t)); img.px(x, y, Fb[1]); }   // the cord it feeds by
  for (const [x, y] of [[8, 55], [22, 26], [9, 27]]) { img.px(x, y, VG[4]); img.px(x + 1, y, VG[4]); img.px(x, y + 1, VG[3]); img.px(x + 1, y + 1, VG[3]); }                 // bubbles
  for (const x of [6, 14, 24]) rivet(img, x, 10, Bz, 4); for (const x of [6, 24]) rivet(img, x, 64, Bz, 4);
  for (let x = 11; x < 21; x++) for (let y = 69; y < 72; y++) img.px(x, y, y === 69 ? Bz[1] : x === 20 ? Bz[5] : Bz[4]);   // a plate on the plinth
  for (let x = 13; x < 19; x++) img.px(x, 70, Bz[2]);
  return done(img);
}
// the choir's organ: five bronze pipes on an oak wind chest, a face behind each of the chest's three glasses
function choirOrgan() {
  const img = new Img(46, 72), sh = new Shape(46, 72);
  sh.rect(0, 66, 46, 6, 1); sh.rect(2, 52, 42, 14, 2); sh.rect(0, 49, 46, 3, 3);
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 3, { hi: 0 }), 3: box(Wd, 4) });
  [24, 13, 3, 13, 24].forEach((top, k) => { const x = 3 + k * 8, p = new Shape(46, 72);
    p.rect(x, top, 7, 44 - top, 1); p.poly([[x, 44], [x + 7, 44], [x + 5, 49], [x + 2, 49]], 2);
    render(img, p, { 1: cyl(Bz, 4), 2: cyl(Bz, 3, { hi: 0 }) });
    for (let i = 1; i < 6; i++) { img.px(x + i, 38, Bz[6]); img.px(x + i, 39, Bz[0]); img.px(x + i, 40, Bz[0]); img.px(x + i, 41, Bz[i > 3 ? 4 : 3]); }   // the mouth: a lit lip over the dark
    for (let i = 0; i < 7; i++) img.px(x + i, top + 3, Bz[i > 4 ? 4 : 2]); });                                                                          // a band under the rim
  for (const cx of [11, 23, 35]) { for (let y = 54; y < 64; y++) for (let x = cx - 5; x < cx + 5; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - 59); if (d < 4.6) img.px(x, y, d > 3.1 ? Bz[x - cx - (y - 59) > 0 ? 5 : 3] : VG[d > 2.2 ? 1 : 2]); }
    img.px(cx - 1, 58, Fb[3]); img.px(cx, 58, Fb[4]); img.px(cx - 1, 59, Fb[2]); img.px(cx, 59, Fb[3]); img.px(cx - 1, 60, Fb[2]); img.px(cx, 60, Fb[2]); }             // a pale face in each
  for (let x = 3; x < 43; x++) img.px(x, 65, Wd[1]);
  return done(img);
}
// a bell jar on a little round table: the philosopher's egg on a cushion under the glass
function bellJar() {
  const img = new Img(28, 52), sh = new Shape(28, 52);
  sh.rect(1, 31, 26, 3, 1); sh.turn(14, [[34, 2.5], [40, 2.5], [43, 4], [46, 2.5], [48, 6], [50, 9], [52, 9]], 2);
  render(img, sh, { 1: box(Wd, 4), 2: cyl(Wd, 3) });
  glassVessel(img, 14, [[5, 4], [7, 7], [10, 9.5], [13, 10.5], [28, 10.5]], null, 60, { hy: 9, hlen: 5 });
  sphere(img, 14, 3, 2.6, GL, 2);                                                                        // its knob
  const b = new Shape(28, 52); b.rect(2, 29, 24, 2, 1); b.ell(14, 27, 6.5, 2.2, 2);
  render(img, b, { 1: box(Wd, 3, { hi: 1 }), 2: box(Cp, 1, { hi: 1 }) });
  for (let y = 16; y < 27; y++) for (let x = 9; x < 19; x++) { const u = (x + 0.5 - 14) / 3.6, v = (y + 0.5 - 21.6) / 4.9; if (u * u + v * v > 1) continue; const l = u * 0.6 - v * 0.55; img.px(x, y, Go[l > 0.5 ? 3 : l > -0.25 ? 2 : 1]); }   // the egg, banded
  img.px(15, 18, Go[4]); img.px(16, 19, Go[4]);
  return done(img);
}
// a cabinet of curiosities: glazed doors over panelled ones, a skull and jars on its shelves
function cabinet() {
  const img = new Img(38, 68), sh = new Shape(38, 68);
  sh.rect(1, 62, 36, 6, 1); sh.rect(3, 7, 32, 55, 2); sh.rect(0, 3, 38, 4, 3); sh.rect(2, 0, 34, 3, 4);
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 3, { hi: 0 }), 3: box(Wd, 4), 4: box(Wd, 3) });
  for (const x0 of [6, 20]) {
    for (let y = 11; y < 39; y++) for (let x = x0; x < x0 + 12; x++) { const beam = x - y * 0.5; img.px(x, y, y === 11 || x === x0 ? Wd[1] : beam > x0 - 8 && beam < x0 - 4 ? GL[1] : GL[0]); }
    for (const y of [20, 30]) for (let x = x0 + 1; x < x0 + 12; x++) img.px(x, y, Wd[2]);
    for (let y = 11; y < 39; y++) img.px(x0 + 12, y, Wd[5]); for (let x = x0; x < x0 + 13; x++) img.px(x, 39, Wd[5]);
    for (let y = 43; y < 59; y++) for (let x = x0; x < x0 + 12; x++) img.px(x, y, y === 43 || x === x0 ? Wd[1] : y === 44 || x === x0 + 11 ? Wd[4] : y === 58 ? Wd[2] : Wd[3]);   // a fielded panel
  }
  stamp(img, ['.xxxxX.', 'xxxxxXX', 'xkkxkkX', 'xkkxkkX', '.xxkxX.', '.xxxxx.'], { x: Bn[2], X: Bn[3], k: E.deep[0] }, 8, 14);
  jar(img, 23, 20, 4, 5, GG, 2); jar(img, 28, 20, 3, 3, VG, 3);
  jar(img, 8, 30, 5, 6, VG, 2); jar(img, 14, 30, 3, 4, GL, 3); jar(img, 22, 30, 4, 4, GR, 2); jar(img, 27, 30, 4, 6, Fb, 2);
  jar(img, 9, 39, 4, 5, GL, 3); jar(img, 21, 39, 6, 6, VG, 2); jar(img, 28, 39, 3, 4, GG, 2);
  for (const [x, y] of [[17, 50], [20, 50]]) rivet(img, x - (x === 17 ? 1 : 0), y, Bz, 4);
  sphere(img, 19, -0.5, 2.4, Bz, 4);
  return done(img);
}
// a worm condenser on its iron stand: the copper worm coiled in a glass jacket, a receiver under its spout
function condenser() {
  const img = new Img(30, 64), sh = new Shape(30, 64);
  sh.rect(3, 61, 24, 3, 1); sh.rect(5, 3, 2, 58, 1); sh.rect(4, 2, 4, 2, 1);
  render(img, sh, { 1: box(I, 3) });
  glassVessel(img, 18, [[6, 2], [9, 2], [12, 6.5], [45, 6.5], [48, 2], [52, 2]], null, 99, { hl: false });
  for (let t = 0; t < 5; t++) { const y = 14 + t * 6;                                                                                   // the worm, turn on turn: the far side of each turn in the shade, the near side lit
    for (let k = 0; k <= 9; k++) { const x = 22 - k, yy = y + 3 + Math.round(k / 3); img.px(x, yy, Bz[2]); }
    for (let k = 0; k <= 9; k++) { const x = 13 + k, yy = y + Math.round(k / 3); img.px(x, yy, Bz[k > 5 ? 6 : 5]); img.px(x, yy + 1, Bz[3]); } }
  for (const y of [12, 44]) for (let x = 7; x < 25; x++) { img.px(x, y, I[4]); img.px(x, y + 1, I[2]); }                                                                    // two clamps
  for (let y = 16; y < 42; y++) if (y % 6 > 2) over(img, 23, y, GL[4]);
  const r = new Shape(30, 64); r.ell(18, 56.5, 5, 4.5, 1); render(img, r, { 1: ball(GL, 1) });
  for (let y = 57; y < 61; y++) for (let x = 13; x < 23; x++) if (Math.hypot(x + 0.5 - 18, y + 0.5 - 56.5) < 3.9) img.px(x, y, GG[y === 57 ? 2 : 1]);                       // what has come over
  img.px(20, 54, GL[5]); img.px(21, 55, GL[5]);
  for (let x = 24; x < 29; x++) { img.px(x, 9, GL[3]); img.px(x, 10, GL[1]); }                                                                                             // the inlet
  return done(img);
}
// a bull's-eye window in a riveted bronze ring: bottle-green glass in six lights about a boss
function oculus() {
  const img = new Img(40, 40);
  for (let y = 0; y < 40; y++) for (let x = 0; x < 40; x++) { const dx = x + 0.5 - 20, dy = y + 0.5 - 20, d = Math.hypot(dx, dy); if (d > 19.6) continue;
    if (d > 14.6) { img.px(x, y, idx(Bz, 4 + (dx - dy > 8 ? 1 : dx - dy < -8 ? -1 : 0) + (d > 18.4 ? -1 : d < 15.8 ? -2 : 0))); continue; }
    if (d < 3.6) { img.px(x, y, idx(Bz, d > 2.4 ? 3 : dx - dy > 0 ? 5 : 4)); continue; }
    const a = Math.atan2(dy, dx), sp = Math.abs((((a / (Math.PI / 3)) % 1) + 1.5) % 1 - 0.5) * (Math.PI / 3) * d;            // how far from the nearest of six leads
    if (sp < 0.75 || (d > 8.4 && d < 9.8)) { img.px(x, y, Bz[1]); continue; }
    const beam = dx - dy * 0.6; const t = beam > -2 && beam < 5 ? 3 : beam < -8 ? 1 : 2;
    img.px(x, y, idx(VG, t)); }
  for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * Math.PI * 2; rivet(img, Math.round(19.5 + Math.cos(a) * 17.1 - 0.5), Math.round(19.5 + Math.sin(a) * 17.1 - 0.5), Bz, 4); }
  return done(img);
}
// the serpent that eats its own tail, cast in bronze about a roundel of the house's bell
function ouroboros() {
  const img = new Img(36, 40), a0 = -1.0;
  for (let y = 0; y < 40; y++) for (let x = 0; x < 36; x++) { const dx = x + 0.5 - 18, dy = y + 0.5 - 22, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
    if (d < 10.4) { img.px(x, y, d > 9.2 ? Bz[1] : Bz[2]); continue; }
    const s = ((((a - a0) / (Math.PI * 2)) % 1) + 1) % 1, w = s < 0.7 ? 3.3 : lerp(3.3, 1.1, (s - 0.7) / 0.3), q = (d - 13.6) / w; if (Math.abs(q) > 1) continue;
    const lit = (dx * 0.6 - dy * 0.8) / d * (q > 0 ? 1 : -1); let t = 4 + (q > 0.35 ? (lit > 0.2 ? 1 : lit < -0.4 ? -1 : 0) : q < -0.35 ? -1 : lit > 0.5 ? 1 : 0);
    if (q < -0.1 && Math.floor(s * 26) % 2 === 0 && s < 0.9) t -= 1;                                                          // the belly's plates
    img.px(x, y, idx(Bz, t)); }
  bellG(img, 18, 17, Bz, 5);
  const hd = new Img(36, 40), h = new Shape(36, 40); h.poly([[11, 5.5], [15, 2.5], [22, 0.5], [30, 1], [34, 5], [34, 10], [26, 11], [16, 9], [11, 7]], 1); render(hd, h, { 1: box(Bz, 5, { hi: 1 }) });   // the head, flat and wedged, its jaws shut on the tail
  for (let x = 12; x < 23; x++) hd.px(x, 6 + (x > 17 ? 1 : 0), Bz[1]); for (let x = 17; x < 23; x++) hd.px(x, 2, Bz[3]);                                  // the line of the mouth, the brow
  hd.px(19, 3, Bz[0]); hd.px(20, 3, Bz[0]); hd.px(19, 4, Bz[0]); hd.px(20, 4, Bz[1]); hd.px(21, 2, Bz[6]); hd.px(22, 2, Bz[6]);                             // its eye under the ridge
  for (const [x, y] of [[27, 4], [28, 4], [27, 5], [28, 5], [30, 7], [31, 7]]) hd.px(x, y, Bz[6]);
  outline(hd, Bz[1], { sel: false }); img.blit(hd, 0, 0);
  return done(img);
}
// a plague doctor's mask hung on its peg under his hat: the beak, a glass eye, the cowl hanging slack
function plagueMask() {
  const img = new Img(30, 46), sh = new Shape(30, 46);
  sh.poly([[6, 13], [20, 13], [23, 30], [20, 45], [14, 40], [9, 45], [4, 30]], 3);                                        // the cowl
  sh.poly([[8, 2], [19, 2], [20, 9], [7, 9]], 1); sh.ell(13.5, 10.5, 13.5, 2.4, 2);                                        // the hat's crown, its brim
  sh.ell(13, 20, 6.5, 7.5, 4); sh.poly([[14, 17], [19, 17], [29, 27], [28, 29], [15, 25]], 5);                             // the face, the beak
  render(img, sh, { 1: box(I, 3), 2: box(I, 4, { hi: 1 }), 3: { R: I, b: 2, mode: 'flat', tone: (x, y) => ((x + (y > 30 ? 1 : 0)) % 6 < 2 ? -1 : (x % 6 === 4 ? 1 : 0)) }, 4: ball(Wd, 3), 5: box(Wd, 4, { hi: 1 }) });
  for (let x = 8; x < 20; x++) { img.px(x, 7, Bz[x > 15 ? 5 : 4]); img.px(x, 8, Bz[2]); }                                    // the hat band
  for (let y = 15; y < 22; y++) for (let x = 7; x < 14; x++) { const d = Math.hypot(x + 0.5 - 10.5, y + 0.5 - 18.5); if (d < 3.4) img.px(x, y, d > 2.2 ? Bz[x - y > -8 ? 5 : 3] : GL[1]); } img.px(11, 17, GL[4]); img.px(12, 17, GL[4]);   // the eye: glass in a brass ring
  for (let k = 0; k < 5; k++) { img.px(17 + k * 2, 22 + k, Wd[1]); img.px(18 + k * 2, 22 + k, Wd[1]); }                     // the beak's seam
  img.px(13, 0, Wd[4]); img.px(14, 0, Wd[5]); img.px(13, 1, Wd[3]); img.px(14, 1, Wd[4]);                                    // the peg
  return done(img);
}
// a lamp of cold fire: a glass globe of green light in a bronze cage, on a chain
function globeLamp() {
  const img = new Img(24, 46); chainV(img, 12, 0, 12, Bz);
  const sh = new Shape(24, 46); sh.rect(8, 12, 8, 3, 1); sh.rect(10, 15, 4, 2, 2); sh.turn(12, [[36, 3.5], [38, 4.5], [40, 2], [43, 1.2], [46, 1.2]], 3);
  render(img, sh, { 1: box(Bz, 4), 2: box(Bz, 3), 3: cyl(Bz, 4) });
  glassVessel(img, 12, [[17, 3], [19, 7], [22, 9.5], [26, 10.5], [30, 9.5], [33, 7], [35, 3.5], [36, 3.5]], VG, 23, { lb: 3, hy: 19, hlen: 3 });
  for (let y = 17; y < 36; y++) { let x0 = -1, x1 = -1; for (let x = 0; x < 24; x++) if (img.a(x, y) && y > 16) { if (x0 < 0) x0 = x; x1 = x; } const hw = (x1 - x0 + 1) / 2; for (const s of [-1, 1]) { const x = Math.round(11.5 + s * hw * 0.48); img.px(x, y, Bz[s > 0 ? 5 : 3]); } }   // two bars of the cage
  for (let x = 1; x < 23; x++) if (img.a(x, 26)) { img.px(x, 26, Bz[x > 14 ? 6 : 5]); img.px(x, 27, Bz[3]); }                 // its girdle
  return done(img);
}
// a copper fume hood let down from the vault: the flue, the hammered cone, a riveted skirt, the green run down it
function fumeHood() {
  const img = new Img(50, 40), sh = new Shape(50, 40);
  sh.rect(21, 0, 8, 13, 1); sh.poly([[20, 12], [30, 12], [48, 31], [2, 31]], 3); sh.rect(19, 9, 12, 3, 2); sh.rect(1, 31, 48, 6, 4);
  render(img, sh, { 1: cyl(Bz, 3), 2: box(Bz, 5), 3: { R: Bz, b: 4, mode: 'flat', tone: (x, y) => { const u = (x + 0.5 - 25) / ((y - 12) * 0.95 + 5); return (u > 0.4 ? 1 : u < -0.45 ? -1 : 0) + (y === 12 ? -1 : 0); } }, 4: box(Bz, 4) });
  for (let y = 13; y < 31; y++) { const t = (y - 12) / 19; img.px(Math.round(lerp(22, 12, t)), y, Bz[2]); img.px(Math.round(lerp(27, 37, t)), y, Bz[3]); }   // the sheets' seams
  for (let x = 4; x < 47; x += 7) rivet(img, x, 33, Bz, 4);
  for (let x = 3; x < 47; x++) { img.px(x, 37, Bz[1]); img.px(x, 38, Bz[1]); }                                                                               // the dark under it
  for (const [x, y, n] of [[8, 26, 5], [33, 19, 6], [42, 28, 3], [17, 20, 4]]) for (let j = 0; j < n; j++) { over(img, x, y + j, VG[j < n - 2 ? 2 : 1]); over(img, x + 1, y + j, VG[j < n - 1 ? 2 : 1]); }
  return done(img);
}

// ================================================================ the front layer (drawn over the hero)
// a round flask dropped on the tiles: the bulb whole, its neck snapped, what was in it run out, three shards
function brokenFlask() {
  const img = new Img(36, 13);
  for (let x = 9; x < 31; x++) img.px(x, 12, GG[x > 15 && x < 25 ? 2 : 1]); for (let x = 13; x < 24; x++) img.px(x, 11, GG[x > 17 ? 2 : 1]);
  for (let y = 0; y < 13; y++) for (let x = 0; x < 14; x++) { const dx = x + 0.5 - 7, dy = y + 0.5 - 6.5, d = Math.hypot(dx, dy); if (d > 6.2) continue;
    img.px(x, y, d > 5 ? GL[dx - dy > 1 ? 4 : dx - dy < -5 ? 1 : 2] : dy > 2 ? GG[dy > 3.5 ? 1 : 2] : dx - dy > 2 && d > 2.6 && d < 4.2 ? GL[2] : GL[0]); }
  for (let x = 12; x < 20; x++) { img.px(x, 4, GL[4]); img.px(x, 5, GL[0]); img.px(x, 6, GL[0]); img.px(x, 7, GL[2]); }
  img.px(19, 4, 0); img.px(18, 4, 0); img.px(19, 7, 0); img.px(20, 5, GL[4]); img.px(20, 6, GL[2]); img.px(8, 3, GL[5]); img.px(9, 3, GL[5]); img.px(9, 4, GL[5]);   // the break; the light on the bulb
  stamp(img, ['..a', '.ab', 'abb'], { a: GL[4], b: GL[2] }, 24, 8); stamp(img, ['a..', 'ba.', 'bba', 'bbb'], { a: GL[4], b: GL[2] }, 29, 7); stamp(img, ['.aa', 'abb'], { a: GL[4], b: GL[1] }, 32, 11);
  return done(img);
}
// a book lying flat: covers, the fore-edge of its leaves, a rounded spine with two gilt bands (spine west, or east)
function book(img, x, yb, w, h, R, b, east) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = east ? w - 1 - i : i, top = j === 0, bot = j === h - 1; if (k === 0 && (top || bot)) continue;
  let c; if (k < 3) c = k === 1 && (j === 1 || j === h - 2) ? Go[2] : idx(R, b + (top ? 1 : bot ? -1 : 0) + (east ? 1 : -1) * (k === 0 ? 1 : 0)); else if (top) c = idx(R, b + 1); else if (bot) c = idx(R, b - 1); else c = k === w - 1 ? (east ? WX[0] : WX[2]) : j === h - 2 ? WX[0] : WX[1];
  img.px(x + i, yb - h + j, c); } }
// three books left on the floor, the top one open at its place
function bookPile() {
  const img = new Img(30, 19);
  book(img, 1, 19, 28, 6, Sv, 2, false); book(img, 4, 13, 23, 5, Gr, 4, true);
  for (let x = 5; x < 25; x++) { const g = Math.abs(x + 0.5 - 15); img.px(x, 7, Hh[x > 15 ? 5 : 4]); for (let y = 3; y < 7; y++) { if (y === 3 && g < 2) continue; img.px(x, y, g < 1 ? WX[0] : y === 3 || (y === 4 && g < 2) ? WX[2] : WX[1]); } }
  img.px(5, 3, 0); img.px(24, 3, 0);
  for (const [x0, x1, y] of [[7, 12, 5], [17, 22, 5]]) for (let x = x0; x < x1; x++) img.px(x, y, WX[0]);                                                     // lines of the text
  for (let y = 4; y < 9; y++) { img.px(19, y + 1, Cp[2]); img.px(20, y + 1, Cp[3]); }                                                                        // a ribbon at the place
  return done(img);
}
// a three-legged iron cauldron, something green working in it
function cauldron() {
  const img = new Img(30, 22), sh = new Shape(30, 22);
  sh.ell(15, 12.5, 12.5, 8.5, 1); for (let y = 0; y < 7; y++) for (let x = 0; x < 30; x++) sh.set(x, y, 0);
  sh.poly([[5, 18], [9, 18], [7, 22], [4, 22]], 3); sh.poly([[21, 18], [25, 18], [26, 22], [23, 22]], 3);
  sh.rect(2, 5, 26, 3, 2);
  render(img, sh, { 1: ball(I, 3), 2: box(I, 4), 3: box(I, 3) });
  for (const x of [0, 28]) { img.px(x, 9, I[3]); img.px(x + 1, 9, I[4]); img.px(x, 10, I[2]); img.px(x + 1, 10, I[3]); img.px(x, 11, I[2]); img.px(x + 1, 11, I[2]); }   // lugs
  for (let x = 4; x < 26; x++) img.px(x, 4, VG[x > 16 ? 3 : 2]);
  stamp(img, ['.aA.', 'aaAA'], { a: VG[3], A: VG[4] }, 7, 2); stamp(img, ['.aAA.', 'aaaAA', 'aaaAA'], { a: VG[3], A: VG[4] }, 16, 1); stamp(img, ['aA'], { a: VG[3], A: VG[4] }, 12, 3);
  for (let x = 5; x < 25; x++) over(img, x, 12, I[1]);                                                                                                     // a cast band round its belly
  return done(img);
}
// a crate packed with straw, three bottles' necks standing out of it
function crate() {
  const img = new Img(32, 20), sh = new Shape(32, 20);
  for (let k = 0; k < 3; k++) sh.rect(2, 8 + k * 4, 28, 3, 1); sh.rect(1, 7, 3, 13, 2); sh.rect(28, 7, 3, 13, 2); sh.rect(14, 7, 3, 13, 2);
  for (let y = 8; y < 20; y++) for (let x = 4; x < 28; x++) if (!sh.get(x, y)) sh.set(x, y, 3);
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }), 2: box(Wd, 4), 3: { c: Wd[0] } });
  for (let x = 3; x < 29; x++) for (let y = 5; y < 8; y++) { const h = hash(x >> 1, y, 5); if (y === 5 && h < 0.45) continue; img.px(x, y, GG[h > 0.6 ? 2 : 1]); }   // straw
  [[7, GL, 3], [16, VG, 3], [23, GR, 2]].forEach(([x, R, b], k) => { const top = 1 + (k % 2); for (let y = top; y < 7; y++) { img.px(x, y, idx(R, b - 1)); img.px(x + 1, y, idx(R, b)); img.px(x + 2, y, idx(R, b + 1)); } for (let i = 0; i < 3; i++) { img.px(x + i, top - 1, Wd[3 + i]); } });
  return done(img);
}
// a loop of copper pipe come up through the tiles and gone down again: two flanges, a stop valve, a leak
function floorPipe() {
  const img = new Img(54, 18), sh = new Shape(54, 18);
  sh.rect(2, 5, 6, 13, 1); sh.rect(46, 5, 6, 13, 1); sh.rect(2, 5, 50, 6, 2); sh.set(2, 5, 0); sh.set(51, 5, 0);
  sh.rect(0, 14, 10, 4, 3); sh.rect(44, 14, 10, 4, 3); sh.rect(17, 3, 3, 10, 4); sh.rect(34, 3, 3, 10, 4);
  sh.rect(24, 3, 6, 9, 5); sh.rect(26, 1, 2, 2, 6); sh.rect(21, 0, 12, 2, 6);
  render(img, sh, { 1: cyl(Bz, 4), 2: cylH(Bz, 4), 3: box(Bz, 4), 4: box(Bz, 5), 5: box(Bz, 3), 6: box(I, 4) });
  for (let j = 0; j < 4; j++) { img.px(18, 13 + j, VG[2]); img.px(19, 13 + j, VG[j < 2 ? 3 : 2]); } for (let x = 13; x < 26; x++) img.px(x, 17, VG[x > 17 && x < 22 ? 3 : 2]);
  for (const x of [35]) { over(img, x, 11, VG[2]); over(img, x + 1, 11, VG[2]); over(img, x, 12, VG[1]); over(img, x + 1, 12, VG[2]); }
  return done(img);
}
// pigs of lead stacked three, two, one: the top one turned to gold
function ingots() {
  const img = new Img(28, 14), pig = (x, y, R, b) => { for (let j = 0; j < 4; j++) for (let i = (j < 2 ? 1 : 0); i < (j < 2 ? 7 : 8); i++) img.px(x + i, y + j, idx(R, b + (j === 0 ? 2 : j === 3 ? -1 : i >= 5 ? 1 : 0))); };
  for (const x of [1, 10, 19]) pig(x, 10, I, 3); for (const x of [5, 14]) pig(x, 6, I, 3); pig(10, 2, Go, 2);
  return done(img);
}
// a copper coal scuttle, heaped, the shovel stood in it
function coalScuttle() {
  const img = new Img(26, 22), sh = new Shape(26, 22);
  sh.line(15, 6, 23, 0, 4, 2);
  sh.poly([[2, 10], [22, 5], [24, 7], [19, 20], [7, 20]], 1); sh.rect(6, 20, 14, 2, 2);
  render(img, sh, { 1: cyl(Bz, 4, { hi: 0 }), 2: box(Bz, 4), 4: box(Wd, 4, { hi: 1 }) });
  for (let x = 3; x < 23; x++) { const y = Math.round(10 - (x - 2) * 0.25); img.px(x, y, Bz[x > 14 ? 6 : 5]); }                                          // the lip, rolled
  for (const [x, y] of [[5, 6], [9, 4], [13, 3], [8, 7], [12, 6], [16, 5]]) stamp(img, ['.aA', 'aaA', 'kaa'], { a: I[2], A: I[4], k: I[1] }, x, y);       // coal
  for (let y = 12; y < 19; y++) { over(img, 9, y, Bz[2]); }
  return done(img);
}
// herbs tied in bunches and hung head down from a rail to dry: sage, a dried bunch gone brown, lavender in flower
function herbs() {
  const img = new Img(50, 24);
  for (let x = 0; x < 50; x++) { img.px(x, 1, Wd[x > 46 ? 5 : 4]); img.px(x, 2, Wd[2]); } for (const x of [4, 44]) { img.px(x, 0, I[3]); img.px(x + 1, 0, I[4]); }
  [[8, 17, 0], [21, 14, 1], [33, 18, 2], [44, 14, 0]].forEach(([cx, len, kind], k) => {
    const R0 = Gr, R1 = kind === 1 ? E.bark : E.leaf, b = kind === 1 ? 2 : 3;
    const tips = [-6, -3, 0, 3, 6].map((d, i) => [cx + Math.round(d * (0.85 + ((k + i) % 3) * 0.1)), 5 + len - (i % 2 ? 2 : 0) - (i === 2 ? 0 : 1)]);
    for (const [tx, ty] of tips) { const n = ty - 5; for (let j = 0; j <= n; j++) { const x = Math.round(lerp(cx, tx, (j / n) ** 1.6)); img.px(x, 5 + j, idx(R1, 1)); } }          // the stems fanning out of the tie
    tips.forEach(([tx, ty], i) => { const n = ty - 5; for (let j = 5 + (i % 2) * 2; j <= n; j += kind === 1 ? 5 : 4) { const x = Math.round(lerp(cx, tx, (j / n) ** 1.6)), side = (j + i) % 2 ? 1 : -1;
      leaf(img, x + side, 5 + j, i + j, R0, R1, b + (tx >= cx ? 1 : 0)); }
      if (kind === 2) { const sh = new Shape(50, 24); sh.rect(tx - 1, ty - 2, 2, 4, 1); render(img, sh, { 1: box(Sv, 2, { hi: 1, lo: 0 }) }); } });           // a head of lavender at each tip
    for (let y = 3; y < 6; y++) { img.px(cx - 1, y, WX[0]); img.px(cx, y, WX[y === 4 ? 2 : 1]); }                                                       // the twine it is tied with
  });
  return done(img);
}
// copper pipes down from the vault and back: a flanged joint, an iron strap, a tap that drips
function ceilPipes() {
  const img = new Img(62, 21), sh = new Shape(62, 21);
  sh.rect(3, 0, 6, 14, 1); sh.rect(53, 0, 6, 14, 1); sh.rect(3, 8, 56, 6, 2); sh.set(3, 13, 0); sh.set(58, 13, 0);
  sh.rect(1, 1, 10, 3, 3); sh.rect(51, 1, 10, 3, 3); sh.rect(21, 6, 3, 10, 4); sh.rect(38, 14, 6, 2, 1); sh.rect(39, 16, 4, 2, 3);
  sh.rect(30, 0, 2, 8, 5); sh.rect(29, 7, 4, 8, 5);
  render(img, sh, { 1: cyl(Bz, 4), 2: cylH(Bz, 4), 3: box(Bz, 4), 4: box(Bz, 5), 5: box(I, 3) });
  img.px(40, 18, VG[3]); img.px(41, 18, VG[3]); img.px(40, 19, VG[3]); img.px(41, 19, VG[4]); img.px(40, 20, VG[2]); img.px(41, 20, VG[3]);                 // the drop
  for (const [x, n] of [[12, 3], [48, 4]]) for (let j = 0; j < n; j++) { over(img, x, 11 + j, VG[2]); over(img, x + 1, 11 + j, VG[j ? 2 : 3]); }
  return done(img);
}
// one bell: crown, waist, a flared lip, the clapper showing under it
function bell(img, cx, y, hw, h) { const sh = new Shape(img.w, img.h); sh.rect(cx - 1, y, 2, 2, 1); sh.turn(cx, [[y + 2, hw * 0.34], [y + 3, hw * 0.5], [y + 2 + h * 0.55, hw * 0.66], [y + 2 + h * 0.85, hw * 0.86], [y + 1 + h, hw], [y + 2 + h, hw]], 2); sh.rect(cx - 1, y + 3 + h, 2, 2, 3);
  render(img, sh, { 1: box(Bz, 3), 2: cyl(Bz, 4), 3: box(Bz, 3) }); for (let x = cx - hw; x < cx + hw; x++) over(img, x, y + 1 + Math.round(h * 0.8), Bz[2]); }
// the choir's handbells hung from a rod by their straps, three sizes
function choirBells() {
  const img = new Img(42, 27);
  for (let x = 1; x < 41; x++) { img.px(x, 2, Bz[x > 36 ? 6 : 5]); img.px(x, 3, Bz[3]); } for (const x of [4, 36]) { img.px(x, 0, I[3]); img.px(x + 1, 0, I[4]); img.px(x, 1, I[2]); img.px(x + 1, 1, I[3]); }
  for (const [cx, drop, hw, h] of [[8, 3, 5, 9], [21, 5, 7, 12], [34, 2, 4, 7]]) { for (let y = 4; y < 4 + drop; y++) { img.px(cx - 1, y, Wd[2]); img.px(cx, y, Wd[4]); } bell(img, cx, 4 + drop, hw, h); }
  return done(img);
}

export const MORE = [
  { k: 'choirVat', at: 'floor', paint: choirVat, weight: 0.8 },
  { k: 'choirOrgan', at: 'floor', paint: choirOrgan, weight: 0.6 },
  { k: 'bellJar', at: 'floor', paint: bellJar, weight: 0.9 },
  { k: 'cabinet', at: 'floor', paint: cabinet, weight: 0.8 },
  { k: 'condenser', at: 'floor', paint: condenser, weight: 0.9 },
  { k: 'oculus', at: 'wall', paint: oculus, weight: 1.2, lift: [3, 5] },
  { k: 'ouroboros', at: 'wall', paint: ouroboros, weight: 1, lift: [3, 5] },
  { k: 'plagueMask', at: 'wall', paint: plagueMask, weight: 0.9, lift: [2, 4] },
  { k: 'globeLamp', at: 'ceil', paint: globeLamp, weight: 1.2 },
  { k: 'fumeHood', at: 'ceil', paint: fumeHood, weight: 1 },
  { k: 'brokenFlask', at: 'floor', layer: 'front', paint: brokenFlask },
  { k: 'bookPile', at: 'floor', layer: 'front', paint: bookPile },
  { k: 'cauldron', at: 'floor', layer: 'front', paint: cauldron, weight: 0.8 },
  { k: 'crate', at: 'floor', layer: 'front', paint: crate },
  { k: 'floorPipe', at: 'floor', layer: 'front', paint: floorPipe, weight: 0.9 },
  { k: 'ingots', at: 'floor', layer: 'front', paint: ingots, weight: 0.7 },
  { k: 'coalScuttle', at: 'floor', layer: 'front', paint: coalScuttle, weight: 0.8 },
  { k: 'herbs', at: 'ceil', layer: 'front', paint: herbs, weight: 1.2 },
  { k: 'ceilPipes', at: 'ceil', layer: 'front', paint: ceilPipes, weight: 1 },
  { k: 'choirBells', at: 'ceil', layer: 'front', paint: choirBells, weight: 0.8 },
];
