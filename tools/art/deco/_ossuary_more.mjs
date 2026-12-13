// More of the Ossuary Catacombs (tools/art/deco/ossuary.mjs takes this list in): ten pieces for the back of the room
// (a pier built of skulls, Death in stone with a real scythe, a crypt door under the house's bell, a coffin stood open,
// a catafalque under its pall, a rack of votive lights, a wall tomb with its effigy, a columbarium, a winged death's
// head, the passing bell) and ten for the front layer, drawn over the hero: low things on the flags (a ribcage, a
// coffin heaved up through the floor, candle stubs, a broken cross, grave fungus, an iron grave rail, a wreath on its
// stand) and short things high under the vault (roots from the yard above, old shrouds on a line, bones strung to
// rattle). Bone, grave dirt, slate, oak, black iron and shroud, as the tileset; one light, upper right.
import { Img, Shape, render, outline, stamp, sphere, chainV, cord, candle, skull, bellG, idx, E, Z, lerp, hash, over } from './_brush.mjs';

const B = Z.bone, Dt = Z.dirt, D = E.deep, Wd = E.wood, I = E.iron, Sh = Z.shroud, St = E.stone, Ea = E.earth, Gr = E.grass, Lf = E.leaf, Bz = E.bronze, Go = E.gold, Wx = E.wax, OL = D[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), flat = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
// a long bone standing: two wide, a knuckle at each end
const boneV = (img, x, y, len, b = 1) => { for (let j = 0; j < len; j++) { img.px(x, y + j, idx(B, b)); img.px(x + 1, y + j, idx(B, b + 1)); } for (const ey of [y - 1, y + len]) { img.px(x - 1, ey, idx(B, b)); img.px(x, ey, idx(B, b + 1)); img.px(x + 1, ey, idx(B, b + 1)); img.px(x + 2, ey, idx(B, b + 1)); } };
// a long bone lying: two tall, a knuckle at each end
const boneH = (img, x, y, len, b = 1) => { for (let i = 0; i < len; i++) { img.px(x + i, y, idx(B, b + 1)); img.px(x + i, y + 1, idx(B, b)); } for (const ex of [x - 1, x + len]) { img.px(ex, y - 1, idx(B, b + 1)); img.px(ex, y, idx(B, b + 1)); img.px(ex, y + 1, idx(B, b)); img.px(ex, y + 2, idx(B, b - 1)); } };
// the end of a long bone built into a wall: a knuckle, four by three
const knuckle = (img, x, y, b) => stamp(img, ['.aA.', 'aaAA', 'kaak'], { a: idx(B, b), A: idx(B, b + 1), k: idx(B, b - 1) }, x, y);

// ================================================================ the back of the room
// a pier of the charnel-masons: courses of skulls and of long bones laid end-on, between a slate foot and cap
function bonePier() {
  const img = new Img(28, 82), sh = new Shape(28, 82);
  sh.rect(0, 76, 28, 6, 1); sh.rect(2, 72, 24, 4, 2); sh.rect(2, 8, 24, 3, 2); sh.rect(0, 3, 28, 5, 3); sh.rect(3, 0, 22, 3, 2);
  render(img, sh, { 1: box(St, 3), 2: box(St, 4), 3: box(St, 4) });
  for (let y = 11; y < 72; y++) for (let x = 3; x < 25; x++) img.px(x, y, D[x < 5 ? 1 : 2]);
  for (let u = 0; u < 4; u++) { const y0 = 12 + u * 15;
    [3, 10, 18].forEach((x, k) => skull(img, x, y0, B, k === 0 ? 1 : 2, 0));
    for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) { const x = 3 + k * 4 + (r ? 2 : 0); if (x + 4 <= 25) knuckle(img, x, y0 + 8 + r * 3, x < 8 ? 1 : x > 17 ? 2 : 1 + ((k + r) % 2)); } }
  for (let x = 4; x < 26; x += 4) { img.px(x, 9, St[2]); img.px(x + 1, 9, St[2]); }
  return done(img);
}
// Death in slate on a plinth, hooded, the sexton's own scythe set in its hands
function mourner() {
  const img = new Img(44, 88), bl = new Shape(44, 88), sh = new Shape(44, 88);
  bl.poly([[38, 4], [30, 1], [20, 1], [11, 5], [4, 14], [12, 10], [21, 8], [30, 8], [38, 10]], 1);        // the blade, over its head
  bl.line(38, 3, 37, 80, 2, 2);                                                                              // the snath
  render(img, bl, { 1: box(I, 3, { hi: 2, lo: 1 }), 2: { R: Wd, b: 3, mode: 'flat' } });
  for (let y = 3; y < 81; y++) over(img, 39 - Math.round((y - 3) / 77) , y, Wd[4]);
  sh.rect(4, 82, 30, 6, 1); sh.rect(7, 76, 24, 6, 2);                                                      // the plinth
  sh.poly([[11, 76], [10, 56], [12, 38], [14, 28], [18, 24], [25, 24], [29, 29], [30, 44], [31, 76]], 3);    // the robe
  sh.poly([[14, 30], [13, 19], [16, 12], [21, 9], [25, 12], [28, 19], [29, 30], [25, 26], [17, 26]], 4);   // the hood
  sh.ell(21, 19.5, 3.6, 5, 5);                                                                             // the dark in it
  sh.poly([[22, 35], [29, 36], [36, 40], [36, 45], [29, 47], [22, 44]], 6);                                 // a sleeve, to the snath
  render(img, sh, { 1: box(St, 3), 2: box(St, 4), 3: cyl(St, 4, { hi: 0, lo: 0, tone: (x, y) => (y > 46 && (x === 15 || x === 20 || x === 26) ? -1 : y > 50 && (x === 16 || x === 21 || x === 27) ? 1 : 0) }), 4: cyl(St, 4, { hi: 1, lo: 0 }), 5: { R: D, b: 0, mode: 'flat' }, 6: cylH(St, 4) });
  stamp(img, ['.bbb.', 'bkbkb', 'bbbbb', '.bkb.'], { b: B[1], k: D[0] }, 19, 18);                              // what looks out of the hood
  for (let x = 35; x < 40; x++) for (let y = 40; y < 45; y++) if ((x + y) % 2 === 0 || y === 40) img.px(x, y, B[y === 40 ? 2 : 1]); for (let y = 41; y < 45; y += 2) for (let x = 35; x < 40; x++) img.px(x, y, B[x > 37 ? 2 : 1]);
  for (let y = 40; y < 45; y++) for (let x = 35; x < 40; x++) img.px(x, y, y % 2 ? B[0] : B[x > 37 ? 3 : 2]);   // a hand of bones about the snath: three fingers
  for (let x = 9; x < 29; x++) if (x % 5 !== 3) img.px(x, 79, St[2]);                                       // a line cut in the plinth
  return done(img);
}
// the door of a family vault: slate pilasters and a pediment, the house's bell in it; oak, strapped and studded
function cryptDoor() {
  const img = new Img(46, 78), sh = new Shape(46, 78);
  sh.rect(0, 74, 46, 4, 1); sh.rect(3, 70, 40, 4, 2); sh.rect(5, 20, 36, 50, 7); sh.rect(5, 20, 7, 50, 3); sh.rect(34, 20, 7, 50, 3);
  sh.rect(3, 17, 11, 3, 4); sh.rect(32, 17, 11, 3, 4); sh.rect(1, 13, 44, 4, 5); sh.poly([[1, 13], [23, 0], [45, 13]], 6);
  render(img, sh, { 1: box(St, 3), 2: box(St, 4), 3: box(St, 4, { hi: 0 }), 4: box(St, 5), 5: box(St, 4), 6: box(St, 4, { hi: 1 }), 7: flat(St, 2) });
  for (let y = 4; y < 13; y++) for (let x = 6; x < 40; x++) if (Math.abs(x + 0.5 - 23) < (y - 3) * 1.55) img.px(x, y, St[2]);      // the sunk tympanum
  bellG(img, 23, 3, Bz, 3);
  for (let y = 23; y < 70; y++) for (let x = 12; x < 34; x++) { if (y < 34 && Math.hypot(x + 0.5 - 23, y + 0.5 - 34) > 11) continue;   // the door, round-headed
    const u = (x - 12) % 5; img.px(x, y, u === 0 ? Wd[0] : Wd[x > 27 ? 3 : u === 4 ? 1 : 2]); }
  for (let y = 23; y < 34; y++) for (let x = 12; x < 34; x++) { const d = Math.hypot(x + 0.5 - 23, y + 0.5 - 34); if (d > 11 && d < 12.2) img.px(x, y, St[1]); }
  for (const y of [40, 60]) for (let x = 12; x < 34; x++) { img.px(x, y, I[3]); img.px(x, y + 1, I[2]); img.px(x, y + 2, I[1]); if (x % 5 === 2) { img.px(x, y + 1, I[4]); img.px(x + 1, y + 1, I[4]); } }   // straps and their studs
  for (let y = 27; y < 34; y++) for (let x = 20; x < 27; x++) img.px(x, y, (x - 20) % 3 === 0 ? I[3] : D[0]);                 // a grille
  for (let x = 19; x < 28; x++) { img.px(x, 26, I[3]); img.px(x, 34, I[2]); }
  { const r = new Shape(46, 78); r.ring(29.5, 51, 1.6, 3.4, 1); render(img, r, { 1: box(I, 4, { hi: 1 }) }); img.px(29, 47, I[4]); img.px(30, 47, I[4]); }   // the ring
  for (const x of [6, 35]) for (let y = 23; y < 68; y++) { img.px(x + 2, y, St[3]); img.px(x + 3, y, St[5]); }                 // a flute in each pilaster
  return done(img);
}
// a coffin stood open against the wall, its tenant still in it; the lid leant beside
function openCoffin() {
  const img = new Img(42, 66), lid = new Shape(42, 66), sh = new Shape(42, 66);
  lid.poly([[29, 6], [37, 6], [41, 19], [38, 66], [30, 66], [27, 19]], 1); render(img, lid, { 1: box(Wd, 2, { hi: 1 }) });
  for (let y = 10; y < 62; y++) { over(img, 33, y, Wd[1]); over(img, 34, y, Wd[3]); } for (let x = 30; x < 39; x++) { over(img, x, 22, Wd[1]); over(img, x, 23, Wd[3]); }   // the cross planted on it
  sh.poly([[7, 3], [20, 3], [26, 17], [21, 66], [6, 66], [1, 17]], 1); sh.poly([[9, 6], [18, 6], [23, 17], [19, 63], [8, 63], [4, 17]], 2);
  render(img, sh, { 1: box(Wd, 3), 2: flat(D, 1, { tone: (x, y) => (x > 18 || y < 9 ? -1 : 0) }) });
  skull(img, 9, 8, B, 2, 1);
  for (let y = 17; y < 41; y++) { img.px(13, y, B[y % 3 === 0 ? 0 : 1]); img.px(14, y, B[y % 3 === 0 ? 1 : 2]); }                 // the spine
  [5, 5, 5, 4, 4].forEach((hw, k) => { const y = 19 + k * 3; for (let x = 14 - hw; x < 14 + hw; x++) if (x !== 13 && x !== 14) img.px(x, y, B[x > 15 ? 2 : 1]); img.px(14 - hw, y + 1, B[0]); img.px(13 + hw, y + 1, B[1]); });   // ribs
  stamp(img, ['.bbb..BBB.', 'bbbbbBBBBB', 'bb.bbBB.BB', '.bb....BB.'], { b: B[1], B: B[2] }, 9, 40);                             // the pelvis
  boneV(img, 6, 20, 13, 0); boneV(img, 20, 20, 12, 1); boneV(img, 10, 46, 13, 1); boneV(img, 16, 46, 13, 1);
  for (const [x, y] of [[4, 30], [22, 30]]) { img.px(x, y, I[4]); img.px(x + 1, y, I[3]); img.px(x, y + 1, I[2]); img.px(x + 1, y + 1, I[2]); }   // the grips
  return done(img);
}
// a coffin lying in state on two steps of slate: the pall over it with the house's bell worked on it, a tall light at each end
function catafalque() {
  const img = new Img(72, 56), sh = new Shape(72, 56);
  sh.rect(5, 50, 62, 6, 1); sh.rect(10, 45, 52, 5, 2);
  sh.poly([[13, 35], [16, 31], [59, 31], [59, 45], [16, 45], [13, 41]], 3);                                          // the coffin, its shoulder to the west
  sh.poly([[21, 45], [21, 31], [23, 28], [50, 28], [52, 31], [52, 45], [48, 41], [44, 45], [40, 41], [36, 45], [32, 41], [28, 45], [25, 41]], 4);   // the pall, its hem cut in points
  render(img, sh, { 1: box(St, 3), 2: box(St, 4), 3: box(Wd, 3), 4: flat(Sh, 1, { tone: (x, y) => { const u = (x - 21) % 8; return y < 30 ? 2 : y < 32 ? 1 : (u === 0 || u === 1 ? -1 : u === 4 || u === 5 ? 1 : 0); } }) });
  for (let x = 14; x < 59; x++) over(img, x, 38, img.get(x, 38) === Wd[3] ? Wd[1] : img.get(x, 38));
  for (const x of [16, 55]) { img.px(x, 40, I[4]); img.px(x + 1, 40, I[4]); img.px(x, 41, I[2]); img.px(x + 1, 41, I[2]); }
  bellG(img, 36, 30, Go, 1);
  const flames = [];
  for (const x of [3, 66]) { const c = new Shape(72, 56); c.rect(x, 15, 3, 39, 1); c.rect(x - 3, 54, 9, 2, 2); c.rect(x - 2, 13, 7, 2, 2); c.rect(x - 1, 32, 5, 3, 2); c.rect(x - 1, 50, 5, 2, 2); render(img, c, { 1: cyl(I, 3, { hi: 0, lo: 0 }), 2: box(I, 3, { hi: 2 }) }); flames.push(candle(img, x, 13, 8)); img.px(x + 2, 12, Wx[1]); img.px(x + 2, 11, Wx[1]); }
  return { img: done(img), flames };
}
// a rack of votive lights: three iron tiers of candles, the wax of years hung from them
function votiveRack() {
  const img = new Img(40, 50), sh = new Shape(40, 50), tiers = [[11, 16, 18], [6, 28, 28], [1, 40, 38]];
  for (const x of [3, 35]) { sh.rect(x, 16, 2, 31, 3); sh.rect(x - 2, 47, 6, 3, 3); }                                  // two uprights on their feet
  for (const [x, y, w] of tiers) { sh.rect(x, y, w, 3, 2); sh.rect(x - 1, y - 2, 1, 4, 2); sh.rect(x + w, y - 2, 1, 4, 2); }   // trays, a lip at each end
  sh.rect(9, 14, 22, 2, 3); for (const x of [10, 28]) sh.rect(x, 16, 2, 12, 3);
  render(img, sh, { 2: box(I, 3, { hi: 2 }), 3: box(I, 2, { hi: 1 }) });
  const flames = []; let n = 0;
  for (const [x0, y, w] of tiers) for (let x = x0 + 2; x + 2 <= x0 + w - 1; x += 5, n++) { const h = 3 + Math.floor(hash(n, 5, 2) * 5), f = candle(img, x, y, h); if (n % 3 === 1) flames.push(f);
    if (hash(n, 9, 4) < 0.4) { const len = 2; for (let j = 0; j < len; j++) { img.px(x, y + 3 + j, Wx[j === len - 1 ? 0 : 1]); img.px(x + 1, y + 3 + j, Wx[j === len - 1 ? 1 : 2]); } } }   // wax run down over the tray's edge
  return { img: done(img), flames };
}
// a wall tomb: under a low arch of cut stone, a knight in slate lies on his chest, his hands together
function arcosolium() {
  const img = new Img(66, 48), top = (x) => { const u = Math.min(1, Math.abs(x + 0.5 - 33) / 27); return Math.round(8 + 13 * (1 - Math.sqrt(1 - u * u))); };
  for (let x = 1; x < 65; x++) for (let y = 0; y < 41; y++) { const t = top(Math.max(6, Math.min(59, x))), inside = x >= 6 && x < 60 && y >= t && y < 38, out = y >= t - 6;
    if (inside) img.px(x, y, D[y > 34 ? 1 : 0]); else if (out) { const ring = x >= 6 && x < 60 && y < t, j = ring && (x - 33 + 600) % 9 === 0; img.px(x, y, ring ? (j ? Dt[1] : Dt[y === t - 6 ? 4 : y === t - 1 ? 2 : 3]) : Dt[y === t - 6 ? 4 : x < 6 ? (x === 1 ? 1 : 2) : x === 64 ? 4 : 3]); } }
  const sh = new Shape(66, 48); sh.rect(0, 38, 66, 3, 1); sh.rect(2, 41, 62, 4, 2); sh.rect(5, 45, 56, 3, 3);
  sh.rect(10, 29, 46, 9, 4); sh.rect(9, 27, 48, 2, 5);                                                              // the chest, its lid
  sh.rect(12, 23, 8, 4, 6); sh.ell(17, 21, 3.2, 2.6, 7);                                                              // a pillow, his head
  sh.poly([[20, 27], [20, 23], [25, 21], [29, 21], [30, 18], [33, 18], [34, 22], [46, 23], [50, 20], [54, 20], [54, 27]], 8);
  render(img, sh, { 1: box(Dt, 3), 2: box(Dt, 2), 3: box(Dt, 2, { hi: 1 }), 4: box(St, 3, { hi: 0 }), 5: box(St, 4), 6: box(St, 4, { hi: 1 }), 7: { R: St, b: 5, mode: 'ball' }, 8: cylH(St, 4) });
  for (const x of [13, 24, 35, 46]) for (let y = 31; y < 36; y++) for (let i = 0; i < 7; i++) img.px(x + i, y, y === 31 || i === 0 ? St[1] : St[2]);   // sunk panels
  for (let x = 4; x < 62; x += 2) img.px(x, 42, Dt[1]);
  return done(img);
}
// a columbarium: six little arched niches in a slate face, urns and skulls in them, a name under each
function columbarium() {
  const img = new Img(48, 44), sh = new Shape(48, 44);
  sh.rect(0, 0, 48, 4, 1); sh.rect(2, 4, 44, 36, 2); sh.rect(0, 40, 48, 4, 3);
  render(img, sh, { 1: box(St, 4), 2: box(St, 3, { hi: 0 }), 3: box(St, 3) });
  const urn = (x, y, R, b) => stamp(img, ['..aA..', '.aaAA.', '..kk..', '.aaAa.', 'aaaAAa', 'aaaAAa', 'kaaAa.', '.kaa..', '.aaAA.'], { a: idx(R, b), A: idx(R, b + 1), k: idx(R, b - 1) }, x, y);
  [[6, 7], [19, 7], [32, 7], [6, 23], [19, 23], [32, 23]].forEach(([x, y], k) => {
    for (let j = 0; j < 12; j++) for (let i = 0; i < 10; i++) { if (j < 2 && (i < 2 - j || i > 7 + j)) continue; img.px(x + i, y + j, j === 11 ? D[2] : D[i > 7 ? 1 : 0]); }
    for (let i = 0; i < 10; i++) img.px(x + i, y + 12, St[5]);
    if (k === 0 || k === 4) urn(x + 2, y + 2, Bz, 3); else if (k === 2) urn(x + 2, y + 2, Ea, 4); else if (k === 1 || k === 3) skull(img, x + 1, y + 4, B, k === 1 ? 2 : 1, 0);
    else for (let i = 0; i < 6; i++) { img.px(x + 9 - i, y + 2 + i, Sh[1]); if (i % 2) img.px(x + 9 - i, y + 1 + i, Sh[0]); }                                              // an empty one, webbed
    for (let i = 1; i < 9; i++) if (i % 4) img.px(x + i, y + 14, St[1]); });
  return done(img);
}
// the head of an old slate marker let into the wall: a death's head cut on it, the skull between two wings
function deathsHead() {
  const img = new Img(50, 31), sh = new Shape(50, 31);
  for (let y = 0; y < 31; y++) for (let x = 0; x < 50; x++) { const u = (x + 0.5 - 25) / 25, v = (y + 0.5 - 28) / 27.5, d = Math.hypot(u, v), di = Math.hypot((x + 0.5 - 25) / 22, (y + 0.5 - 28) / 24.5);
    if (y >= 28) { img.px(x, y, St[y === 28 ? 5 : y === 30 ? 2 : 3]); continue; } if (d > 1) continue; img.px(x, y, di > 1 ? St[x - y > 6 ? 5 : x + y < 24 ? 3 : 4] : St[di > 0.93 && x + y < 40 ? 1 : 2]); }
  const wing = [[19, 10], [14, 7], [8, 7], [4, 10], [2, 14], [4, 16], [5, 19], [8, 18], [10, 22], [13, 19], [16, 23], [19, 19]];   // a wing spread from the skull, its long feathers ending in three points
  sh.poly(wing, 1); sh.poly(wing.map(([x, y]) => [49 - x, y]), 2);
  render(img, sh, { 1: box(St, 4, { hi: 1, lo: 2, rt: 0, lf: 1 }), 2: box(St, 4, { hi: 2, lo: 2, rt: 1, lf: 0 }) });
  for (const s of [0, 1]) { const X = (x) => (s ? 49 - x : x), c = s ? St[3] : St[2];
    for (let x = 6; x < 18; x++) img.px(X(x), 12 + (x < 9 ? 1 : 0), c);                                                  // the coverts' edge
    for (const [x0, y0, x1, y1] of [[17, 14, 8, 18], [17, 16, 12, 20], [17, 13, 5, 16]]) { const m = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let k = 0; k <= m; k++) img.px(X(Math.round(x0 + (x1 - x0) * k / m)), Math.round(y0 + (y1 - y0) * k / m), c); } }   // the long feathers parted
  stamp(img, ['...xxxxx...', '..xxxxxxX..', '.xxxxxxxXX.', 'xxxxxxxxxXX', 'xkkkkxkkkkX', 'xkkkkxkkkkX', 'xxkkxxxkkxX', '.xxxxkxxxX.', '..xxxxxxX..', '..xkxkxkx..', '..xxxxxxx..'], { x: St[5], X: St[6], k: St[0] }, 19, 8);
  return done(img);
}
// the passing bell, hung from an oak headstock strapped to the vault; its rope let down
function passingBell() {
  const img = new Img(34, 52), sh = new Shape(34, 52);
  sh.rect(3, 3, 26, 6, 1); sh.rect(7, 0, 3, 10, 2); sh.rect(22, 0, 3, 10, 2); sh.rect(27, 5, 6, 2, 1);
  sh.rect(14, 9, 4, 3, 2); sh.turn(16, [[12, 2.5], [14, 4.5], [17, 5.5], [24, 6.5], [29, 8.5], [32, 11], [34, 11.5]], 3); sh.rect(15, 35, 2, 4, 4);
  render(img, sh, { 1: box(Wd, 3), 2: box(I, 3, { hi: 1 }), 3: cyl(Bz, 3, { hi: 1 }), 4: box(Bz, 2, { hi: 0 }) });
  sphere(img, 16, 40.5, 2.2, Bz, 3);
  for (let x = 5; x < 28; x++) { over(img, x, 19, Bz[1]); over(img, x, 30, Bz[1]); }
  for (let y = 7; y < 46; y++) { img.px(31, y, Wd[y % 4 < 2 ? 3 : 2]); img.px(32, y, Wd[y % 4 < 2 ? 5 : 4]); }
  for (let y = 46; y < 51; y++) for (let x = 30; x < 34; x++) img.px(x, y, Wd[x > 31 ? 4 : 3]);
  return done(img);
}

// ================================================================ the front layer (drawn over the hero)
// a ribcage left in the dust, the spine along the flags, the skull rolled to its end
function ribcage() {
  const img = new Img(40, 17);
  for (let x = 1; x < 39; x++) for (let y = 15; y < 17; y++) if (y === 16 || (x > 3 && x < 36)) img.px(x, y, Dt[y === 15 ? 3 : 2]);
  for (let x = 3; x < 31; x++) { const v = x % 3; img.px(x, 13, v ? B[2] : B[0]); img.px(x, 14, v ? B[1] : B[0]); }
  [7, 10, 12, 12, 10, 7].forEach((h, k) => { const x0 = 5 + k * 4; for (let j = 0; j <= h; j++) { const o = j > h - 2 ? j - (h - 2) : 0, y = 12 - j; img.px(x0 + o, y, B[1]); img.px(x0 + o + 1, y, B[j > h - 3 ? 3 : 2]); } img.px(x0 + 3, 12 - h, B[2]); img.px(x0 + 4, 13 - h, B[1]); });
  skull(img, 31, 8, B, 2, 0);
  return done(img);
}
// a coffin the floor has given up: one end heaved through the flags and propped on a slab, its lid slid, a hand over the side
function sunkCoffin() {
  const img = new Img(48, 20), sh = new Shape(48, 20), yT = (x) => 14 - (x - 3) * 0.27;
  sh.poly([[30, 20], [35, 11], [38, 12], [35, 20]], 5);                                                          // the flag it rides on
  sh.poly([[3, 14], [42, 3.5], [44, 10], [7, 20], [3, 20]], 1);                                                   // the box
  sh.poly([[0, 12], [36, 2], [37, 4], [1, 14.5]], 2);                                                              // the lid, slid west
  sh.poly([[0, 20], [1, 16], [7, 14], [11, 20]], 3); sh.poly([[11, 20], [14, 17], [19, 20]], 4); sh.poly([[38, 20], [41, 16], [46, 17], [48, 20]], 3);   // flags broken about it
  render(img, sh, { 1: box(Wd, 2, { hi: -2, lo: 1 }), 2: box(Wd, 4, { hi: 1, lo: 2 }), 3: box(Dt, 3), 4: box(Dt, 2), 5: box(Dt, 3, { hi: 1 }) });
  for (let x = 4; x < 43; x++) { const y = Math.round(yT(x)); if (sh.get(x, y) === 1) img.px(x, y, D[0]); if (sh.get(x, y + 1) === 1 && x > 36) img.px(x, y + 1, D[0]); if (sh.get(x, y + 4) === 1) img.px(x, y + 4, Wd[1]); }
  for (const x of [14, 30]) { const y = Math.round(yT(x)) + 2; img.px(x, y, I[4]); img.px(x + 1, y, I[4]); img.px(x, y + 1, I[2]); img.px(x + 1, y + 1, I[2]); }
  for (const [x, len] of [[21, 5], [23, 6], [25, 5]]) for (let j = 0; j < len; j++) img.px(x, Math.round(yT(x)) + j, B[j === 0 ? 3 : j === len - 1 ? 1 : 2]);   // three fingers
  for (let x = 38; x < 43; x++) for (let j = 0; j < 2; j++) img.px(x, Math.round(yT(x)) + j, B[j ? 1 : 2]);                                                 // the crown of a skull in the gap
  return done(img);
}
// candle stubs burnt down together in their own wax
function stubs() {
  const img = new Img(30, 16), flames = [];
  for (let x = 1; x < 29; x++) for (let y = 14; y < 16; y++) { if (y === 14 && (x < 3 || x > 26 || x === 10 || x === 11 || x === 19)) continue; img.px(x, y, Wx[y === 14 ? 1 : 0]); }
  [[4, 10, 1, 3], [12, 4, 0, 4], [18, 7, 1, 3], [24, 3, 1, 3]].forEach(([x, h, lit, w]) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, 13 - j, Wx[i === 0 ? 0 : i === w - 1 ? 2 : 1]);
    for (let i = 1; i < w; i++) img.px(x + i, 13 - h, Wx[2]);                                                    // the rim, burnt lower on one side
    for (let j = 0; j < Math.min(4, h - 1); j++) img.px(x + w, 13 - h + 2 + j, Wx[j === 3 || j === h - 2 ? 1 : 2]);      // a run of wax down its east side
    if (lit) flames.push([x + 1 + (w > 3 ? 1 : 0), 13 - h]); else { img.px(x + 2, 12 - h, I[1]); img.px(x + 2, 11 - h, I[1]); } });
  return { img: done(img), flames };
}
// a wheel cross of slate, broken: the stump in its socket stone, the head lying by it
function crossStump() {
  const img = new Img(38, 21), sh = new Shape(38, 21);
  sh.rect(1, 16, 16, 5, 1); sh.rect(3, 13, 12, 3, 2); sh.poly([[6, 13], [6, 5], [8, 2], [10, 6], [12, 4], [12, 13]], 3);
  sh.ring(28, 11.5, 3.4, 5.6, 5); sh.rect(26, 2, 4, 19, 4); sh.rect(19, 9, 18, 4, 4);
  render(img, sh, { 1: box(St, 3), 2: box(St, 4), 3: box(St, 4, { hi: 0 }), 4: box(St, 4, { hi: 1 }), 5: box(St, 3, { hi: 2, rt: 1 }) });
  for (const [x, y] of [[8, 2], [8, 3], [9, 4], [11, 5], [12, 4]]) over(img, x, y, St[6]);                                  // the fresh break
  for (let x = 26; x < 30; x++) { img.px(x, 19, St[6]); if (x % 2) img.px(x, 20, St[6]); else img.px(x, 20, 0); }                // and its other face
  for (const [x, y] of [[27, 10], [28, 10], [27, 11], [28, 11]]) img.px(x, y, St[2]);                                          // the boss at its crossing
  return done(img);
}
// pale caps come up where the dead are: grave fungus
function graveCaps() {
  const img = new Img(28, 14);
  [[2, 9, 5], [7, 4, 9], [15, 7, 7], [20, 2, 11], [24, 10, 3]].forEach(([x, y, w]) => { const cx = x + (w >> 1);
    for (let yy = y + 2; yy < 14; yy++) { img.px(cx, yy, Wx[0]); if (w > 5) img.px(cx + 1, yy, Wx[1]); }
    for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) { if (j === 0 && (i === 0 || i === w - 1 || (w > 7 && (i === 1 || i === w - 2)))) continue; img.px(x + i, y + j, j === 2 ? Sh[i > w - 3 ? 2 : 1] : j === 0 ? Wx[2] : Wx[i > w / 2 ? 2 : 1]); } });
  for (let x = 1; x < 27; x++) if ((x >> 1) % 3) img.px(x, 13, Dt[2 + ((x >> 1) % 2)]);
  return done(img);
}
// a length of iron grave rail, spear-headed, one pale gone and the next wrenched over into its place
function graveRail() {
  const img = new Img(50, 21), sh = new Shape(50, 21);
  sh.rect(2, 7, 46, 2, 1); sh.rect(2, 16, 46, 2, 1);
  for (const x of [8, 14, 20, 38]) { sh.rect(x, 4, 2, 15, 2); sh.poly([[x - 1, 5], [x + 1, 0], [x + 3, 5]], 3); }
  sh.line(27, 17, 32, 5, 2, 2); sh.poly([[30, 6], [34, 1], [35, 7]], 3);
  for (const x of [1, 46]) { sh.rect(x, 3, 3, 18, 4); sh.ell(x + 1.5, 2, 2.2, 2.2, 5); }
  render(img, sh, { 1: box(I, 3, { hi: 2, lo: 2 }), 2: box(I, 3, { hi: 0, lo: 0 }), 3: box(I, 4, { hi: 0 }), 4: box(I, 3, { hi: 0 }), 5: { R: I, b: 3, mode: 'ball' } });
  return done(img);
}
// a wreath of bay gone brown on its little stand, a shroud-purple ribbon
function wreath() {
  const img = new Img(22, 24), sh = new Shape(22, 24);
  sh.line(11, 2, 4, 23, 1, 2); sh.line(11, 2, 18, 23, 1, 2);
  sh.ring(11, 11, 3.8, 6.6, 2);
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + 0.3; sh.rect(Math.round(11 + Math.cos(a) * 7 - 1), Math.round(11 + Math.sin(a) * 7 - 1), 2, 2, 2); }   // leaf tips about its rim
  render(img, sh, { 1: box(Wd, 2, { hi: 0 }), 2: { R: Ea, b: 4, mode: 'box', hi: 1, lo: 1, tone: (x, y) => (((x >> 1) + (y >> 1) * 2) % 3 === 0 ? -1 : 0) } });
  for (const [x, y] of [[5, 8], [9, 4], [15, 6], [16, 13], [6, 14]]) { over(img, x, y, Gr[4]); over(img, x + 1, y, Gr[4]); over(img, x, y + 1, Gr[3]); over(img, x + 1, y + 1, Gr[3]); }   // the few leaves still green
  for (const [x, s] of [[9, -1], [12, 1]]) for (let j = 0; j < 6; j++) { img.px(x + (j > 2 ? s : 0), 17 + j, Sh[2]); img.px(x + 1 + (j > 2 ? s : 0), 17 + j, Sh[3]); }
  for (let x = 9; x < 14; x++) for (let y = 16; y < 18; y++) img.px(x, y, Sh[y === 16 ? 3 : 2]);
  return done(img);
}
// roots of the yard's yews come through the vault, earth still on them
function roots() {
  const img = new Img(44, 34);
  const root = (x0, len, w0, seed, lean) => { let x = x0; for (let j = 0; j < len; j++) { const t = j / len, w = Math.max(1, Math.round(w0 * (1 - t * 0.85))); if (j % 3 === 2) x += hash(j, seed, 3) < 0.5 ? -1 : 1; if (j % 7 === 6) x += lean;
      for (let i = 0; i < w; i++) img.px(x + i, 2 + j, Wd[w === 1 ? 3 : i === 0 ? 2 : i === w - 1 ? 4 : 3]);
      if (w > 1 && j % 9 === 5) { const s = hash(j, seed, 9) < 0.5 ? -1 : 1; for (let k = 1; k < 6; k++) { img.px(x + (s > 0 ? w - 1 : 0) + s * k, 2 + j + k, Wd[3]); if (k < 3) img.px(x + (s > 0 ? w - 1 : 0) + s * k, 3 + j + k, Wd[2]); } } } };
  root(6, 20, 3, 1, 1); root(14, 31, 4, 2, -1); root(23, 16, 3, 3, 1); root(30, 27, 4, 4, 1); root(38, 14, 2, 5, -1);
  for (let x = 1; x < 43; x++) for (let y = 0; y < 5; y++) { const h = hash(x >> 1, y >> 1, 6), lim = 1 + Math.round(hash(x >> 1, 1, 2) * 4); if (y > lim) continue; img.px(x, y, Dt[y === lim ? 1 : h > 0.6 ? 3 : 2]); }
  return done(img);
}
// old shrouds hung on a line to air and never fetched
function shroudLine() {
  const img = new Img(46, 32), sag = (x) => Math.round(3 + Math.sin((x - 2) / 41 * Math.PI) * 3);
  chainV(img, 2, 0, 3); chainV(img, 43, 0, 3);
  for (let x = 2; x < 44; x++) { img.px(x, sag(x), Wd[4]); img.px(x, sag(x) + 1, Wd[2]); }
  [[5, 9, 20, 1], [17, 11, 25, 2], [31, 9, 17, 3]].forEach(([x0, w, len, seed]) => { for (let i = 0; i < w; i++) { const x = x0 + i, y0 = sag(x) + 1, tat = Math.round(hash(i >> 1, seed, 5) * 5), fold = i % 4;
      for (let j = 0; j < len - tat; j++) { const hole = hash((i + seed) >> 1, j >> 2, seed + 7) < 0.07 && j > 4 && j < len - tat - 3; if (hole) { img.px(x, y0 + j, Sh[0]); continue; } img.px(x, y0 + j, Sh[j < 2 ? 3 : fold === 0 ? 1 : fold === 2 ? 3 : 2]); } } });
  return done(img);
}
// bones strung under the vault to rattle when anything passes: a thigh bone for the bar, a skull among them
function boneChimes() {
  const img = new Img(34, 32);
  for (const x of [6, 27]) for (let y = 0; y < 7; y++) img.px(x, y, Wx[0]);
  boneH(img, 3, 7, 28, 1);
  [[5, 6, 8], [10, 3, 10], [21, 5, 9], [27, 8, 7]].forEach(([x, c, len]) => { for (let j = 0; j < c; j++) img.px(x, 9 + j, Wx[0]); boneV(img, x - 1 + 0, 10 + c, len, 1); });
  for (let j = 0; j < 7; j++) img.px(16, 9 + j, Wx[0]); skull(img, 13, 16, B, 2, 0);
  return done(img);
}

export const MORE = [
  { k: 'bonePier', at: 'floor', paint: bonePier, weight: 0.9 },
  { k: 'mourner', at: 'floor', paint: mourner, weight: 0.6 },
  { k: 'cryptDoor', at: 'floor', paint: cryptDoor, weight: 0.7 },
  { k: 'openCoffin', at: 'floor', paint: openCoffin, weight: 0.8 },
  { k: 'catafalque', at: 'floor', paint: catafalque, weight: 0.5 },
  { k: 'votiveRack', at: 'floor', paint: votiveRack, weight: 0.8 },
  { k: 'arcosolium', at: 'wall', paint: arcosolium, weight: 1.1, lift: [2, 4] },
  { k: 'columbarium', at: 'wall', paint: columbarium, weight: 1.1, lift: [3, 5] },
  { k: 'deathsHead', at: 'wall', paint: deathsHead, weight: 1.1, lift: [4, 6] },
  { k: 'passingBell', at: 'ceil', paint: passingBell, weight: 0.8 },
  { k: 'ribcage', at: 'floor', layer: 'front', paint: ribcage },
  { k: 'sunkCoffin', at: 'floor', layer: 'front', paint: sunkCoffin, weight: 0.8 },
  { k: 'stubs', at: 'floor', layer: 'front', paint: stubs },
  { k: 'crossStump', at: 'floor', layer: 'front', paint: crossStump },
  { k: 'graveCaps', at: 'floor', layer: 'front', paint: graveCaps },
  { k: 'graveRail', at: 'floor', layer: 'front', paint: graveRail, weight: 1.1 },
  { k: 'wreath', at: 'floor', layer: 'front', paint: wreath, weight: 0.7 },
  { k: 'roots', at: 'ceil', layer: 'front', paint: roots, weight: 1.2 },
  { k: 'shroudLine', at: 'ceil', layer: 'front', paint: shroudLine, weight: 1 },
  { k: 'boneChimes', at: 'ceil', layer: 'front', paint: boneChimes, weight: 1 },
];
