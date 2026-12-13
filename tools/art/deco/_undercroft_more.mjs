// More of the Undercroft (tools/art/deco/undercroft.mjs takes this list in): ten pieces for the back of the room (a great
// tun with the house's bell burnt into its head, a screw press, a rack of bottles, a cauldron on its tripod, the cellar
// well, a side of beef, the larder's balance, the butcher's rack, a servants' bell on its spring, the kitchen's pans on a rail) and
// ten for the front layer, drawn over the hero: low things on the flags (a rat at a rind, bottles, a spilled sack, an ox's
// skull, a staved keg, pumpkins) and short things under the vault (sausages, hams, empty hooks, roots come through from
// the cloister's garden). Same earth, candle-warm stone, oak and black iron; one light, upper right.
import { Img, Shape, render, outline, stamp, flipRows, sphere, chainV, cord, bellG, idx, E, Z, HP, lerp, hash } from './_brush.mjs';

const Ea = E.earth, Hh = E.hall, Wd = E.wood, I = E.iron, Rg = Z.ragB, Gr = E.grass, Lf = E.leaf, WX = E.wax, CP = E.carpet, Bz = E.bronze, Bk = E.bark, Bn = Z.bone, St = HP.steel, Go = E.gold, OL = Ea[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
// a bottle standing: a four-wide body, a shoulder, a neck, a waxed cork
function bottleUp(img, x, yb, h = 13, R = Gr) { const body = h - 6;
  for (let j = 0; j < body; j++) { img.px(x, yb - 1 - j, R[1]); img.px(x + 1, yb - 1 - j, R[2]); img.px(x + 2, yb - 1 - j, R[3]); img.px(x + 3, yb - 1 - j, R[2]); }
  img.px(x + 1, yb - body - 1, R[2]); img.px(x + 2, yb - body - 1, R[3]); img.px(x, yb - body, R[2]); img.px(x + 3, yb - body, R[3]);
  for (let j = 0; j < 4; j++) { img.px(x + 1, yb - body - 2 - j, R[2]); img.px(x + 2, yb - body - 2 - j, R[3]); }
  img.px(x + 1, yb - h, WX[0]); img.px(x + 2, yb - h, WX[1]); }
// the bottom of a bottle laid in a bin, its punt dark
const bottleEnd = (img, x, y) => stamp(img, ['.GH.', 'gGGH', 'gkGG', '.gg.'], { g: Gr[2], G: Gr[3], H: Gr[4], k: Lf[1] }, x, y);
// a lathe-turned thing lying on its side along x from (x0, y0): r(t) its half height, banded from the top
function lying(img, x0, y0, len, r, R, b, inner) {
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const t = x + 0.5 - x0, q = y + 0.5 - y0; if (t < 0 || t > len) continue; const rr = r(t); if (rr <= 0 || Math.abs(q) > rr) continue;
    const v = q / rr, tone = v < -0.75 ? 1 : v < -0.25 ? 2 : v < 0.2 ? 1 : v < 0.7 ? 0 : -1, c = inner && inner(t, q, rr, tone); img.px(x, y, c || idx(R, b + tone)); } }

// ================================================================ the back of the room
// a great tun on its stone cradle, end on: iron hoop, the chime, a sunk head of boards with a batten across it, the
// house's bell burnt into it, a bronze tap, the cellarman's tally in chalk
function tun() {
  const W = 60, H = 62, img = new Img(W, H), cx = 30, cy = 29, r = 28, sh = new Shape(W, H);
  sh.rect(1, 57, 58, 5, 2); sh.poly([[3, 57], [3, 44], [10, 44], [17, 57]], 1); sh.poly([[57, 57], [57, 44], [50, 44], [43, 57]], 1);
  render(img, sh, { 1: box(Hh, 3), 2: box(Hh, 3) });
  for (let x = 4; x < 56; x += 13) for (let y = 58; y < 61; y++) img.px(x, y, Hh[1]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue;
    const ang = Math.atan2(-dy, dx), lit = ang > -0.45 && ang < 2.0; let c;
    if (d > r - 2) c = I[lit ? 4 : 2]; else if (d > r - 3) c = I[1];
    else if (d > r - 6) c = Wd[lit ? 4 : ang < -1.2 || ang > 2.8 ? 2 : 3];
    else if (d > r - 7) c = Wd[1];
    else { let t = dx > 5 && dx < 16 ? 4 : 3; if (lit && d > r - 10) t = 2; if ((x - 2) % 7 === 0) t = 2; c = Wd[t]; }
    img.px(x, y, c); }
  for (let y = 27; y < 33; y++) for (let x = 0; x < W; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d < r - 7) img.px(x, y, Wd[y === 27 ? 5 : y === 32 ? 1 : y === 31 ? 3 : 4]); }   // the batten
  for (const x of [11, 47]) { img.px(x, 29, I[3]); img.px(x + 1, 29, I[4]); img.px(x, 30, I[1]); img.px(x + 1, 30, I[2]); }
  bellG(img, cx, 12, Wd, 1);                                                                                   // the brand
  { const t = new Shape(W, H); t.rect(cx - 2, 39, 4, 4, 1); t.rect(cx - 1, 43, 3, 5, 2); t.rect(cx - 4, 37, 8, 2, 3); render(img, t, { 1: box(Bz, 3), 2: box(Bz, 3, { hi: 0 }), 3: box(Bz, 4, { hi: 1 }) }); }
  for (const x of [41, 43, 45]) for (let y = 38; y < 43; y++) img.px(x, y, WX[0]); for (let k = 0; k < 7; k++) img.px(40 + k, 42 - Math.round(k * 0.6), WX[0]);
  return done(img);
}
// a screw press: two posts and a head beam, the oak screw down through it with its bar, the plate on a basket of slats,
// a stone bed with a lip the must runs from
function winePress() {
  const W = 50, H = 66, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(2, 61, 46, 5, 1); sh.rect(5, 9, 6, 52, 2); sh.rect(39, 9, 6, 52, 2); sh.rect(1, 9, 48, 7, 3);
  sh.rect(13, 38, 24, 3, 5); sh.rect(14, 41, 22, 14, 6); sh.rect(11, 55, 28, 6, 7); sh.rect(37, 57, 11, 2, 8);
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 3), 3: box(Wd, 3), 5: box(Wd, 4, { hi: 1 }), 6: cyl(Wd, 3, { hi: 0, lo: 0, tone: (x) => ((x - 14) % 4 === 3 ? -2 : 0) }), 7: box(Hh, 3), 8: box(Hh, 4, { hi: 1 }) });
  for (const y of [44, 51]) for (let x = 14; x < 36; x++) { img.px(x, y, I[x > 30 ? 4 : x < 17 ? 2 : 3]); img.px(x, y + 1, I[1]); }
  { const s = new Shape(W, H); s.rect(23, 3, 4, 35, 1); render(img, s, { 1: cyl(Wd, 4, { hi: 0, lo: 0, tone: (x, y) => ((y + (x - 23)) % 4 === 0 ? -2 : 0) }) }); }
  { const s = new Shape(W, H); s.rect(21, 0, 8, 3, 1); s.rect(11, 4, 28, 2, 2); render(img, s, { 1: box(Wd, 3, { hi: 1 }), 2: box(I, 3, { hi: 1 }) }); sphere(img, 11, 5, 1.6, I, 3); sphere(img, 39, 5, 1.6, I, 3); }
  for (const x of [7, 41]) { for (const y of [12, 58]) { img.px(x, y, I[2]); img.px(x + 1, y, I[4]); img.px(x, y + 1, I[1]); img.px(x + 1, y + 1, I[2]); } }   // the pegs of the frame
  for (let y = 20; y < 56; y += 9) for (const x0 of [5, 39]) { img.px(x0 + 2, y, Wd[2]); img.px(x0 + 2, y + 1, Wd[2]); img.px(x0 + 2, y + 2, Wd[2]); }
  for (let x = 44; x < 48; x++) img.px(x, 57, CP[1]); img.px(46, 59, CP[1]); img.px(46, 60, CP[0]); img.px(47, 59, CP[1]);
  return done(img);
}
// a rack of bottles: nine bins, the bottoms of the bottles laid in them, three standing on its top
function bottleRack() {
  const W = 40, H = 54, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(3, 15, 34, 38, 9); sh.rect(0, 13, 3, 41, 1); sh.rect(37, 13, 3, 41, 1); for (const y of [13, 26, 39, 52]) sh.rect(0, y, 40, 2, 2); for (const x of [13, 25]) sh.rect(x, 15, 2, 37, 3);
  render(img, sh, { 9: { c: Ea[0] }, 1: box(Wd, 3), 2: box(Wd, 4, { hi: 1 }), 3: box(Wd, 3, { hi: 0 }) });
  const fill = [3, 2, 3, 3, 3, 1, 2, 3, 3];
  for (let k = 0; k < 9; k++) { const bx = 3 + (k % 3) * 12, by = 15 + Math.floor(k / 3) * 13, n = fill[k];
    for (let y = by; y < by + 2; y++) for (let x = bx; x < bx + 10; x++) img.px(x, y, Wd[0]);                  // the shade of the shelf over it
    if (n > 0) bottleEnd(img, bx + 1, by + 7); if (n > 1) bottleEnd(img, bx + 5, by + 7); if (n > 2) bottleEnd(img, bx + 3, by + 3); }
  bottleUp(img, 5, 13, 13); bottleUp(img, 11, 13, 11); bottleUp(img, 30, 13, 12);
  for (let x = 17; x < 26; x++) { img.px(x, 9, Gr[3]); img.px(x, 10, Gr[2]); img.px(x, 11, Gr[2]); img.px(x, 12, Gr[1]); } for (let x = 13; x < 17; x++) { img.px(x, 10, Gr[3]); img.px(x, 11, Gr[2]); } img.px(12, 10, WX[1]); img.px(12, 11, WX[0]);
  for (let x = 20; x < 24; x++) { img.px(x, 10, WX[1]); img.px(x, 11, WX[0]); }                              // its label
  return done(img);
}
// a cauldron hung from a tripod over a fire of logs
function cauldron() {
  const W = 42, H = 62, img = new Img(W, H), cx = 21;
  { const s = new Shape(W, H); s.line(cx + 1, 2, cx + 5, 60, 1, 2); render(img, s, { 1: { R: Wd, b: 1, mode: 'flat' } }); }
  { const s = new Shape(W, H); s.line(cx, 2, 3, 60, 1, 2); s.line(cx + 1, 2, 38, 60, 2, 2); s.rect(cx - 2, 0, 5, 4, 3); render(img, s, { 1: { R: Wd, b: 2, mode: 'box', hi: 0 }, 2: { R: Wd, b: 3, mode: 'box', hi: 0 }, 3: box(I, 3) }); }
  chainV(img, cx, 4, 19);
  { const s = new Shape(W, H); s.ring(cx + 0.5, 30, 10, 11.6, 1, -Math.PI, 0); render(img, s, { 1: box(I, 3, { hi: 1 }) }); }
  { const s = new Shape(W, H); s.ell(cx + 0.5, 38, 12, 10, 2); for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) s.set(x, y, 0); s.rect(8, 28, 27, 3, 1); s.rect(12, 47, 3, 3, 3); s.rect(28, 47, 3, 3, 3);
    render(img, s, { 1: box(I, 4, { hi: 1 }), 2: ball(I, 3), 3: box(I, 2) }); }
  for (let x = 10; x < 33; x++) img.px(x, 31, I[1]);
  { const s = new Shape(W, H); s.rect(9, 57, 22, 4, 1); s.rect(17, 54, 18, 4, 2); render(img, s, { 1: cylH(Wd, 2), 2: cylH(Wd, 3) }); }
  for (const [x, y] of [[9, 57], [33, 54]]) { for (let j = 0; j < 4; j++) { img.px(x, y + j, Wd[4]); img.px(x + 1, y + j, Wd[j === 1 || j === 2 ? 2 : 4]); } }
  for (const [x, y] of [[13, 60], [22, 58], [27, 60]]) { img.px(x, y, E.flame[1]); img.px(x + 1, y, E.flame[2]); img.px(x, y + 1, E.flame[0]); img.px(x + 1, y + 1, E.flame[1]); }
  return { img: done(img), flames: [[cx, 57]] };
}
// the cellar well: a stone curb, two posts and a tie, the windlass with its rope and crank, a bucket stood on the lip
function well() {
  const W = 54, H = 62, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(6, 47, 40, 15, 1); sh.rect(4, 43, 44, 4, 2); sh.rect(9, 6, 4, 37, 3); sh.rect(39, 6, 4, 37, 3); sh.rect(4, 3, 44, 4, 4); sh.rect(13, 16, 26, 6, 5);
  render(img, sh, { 1: cyl(Hh, 3, { hi: 0, lo: 1, tone: (x, y) => (y === 52 || y === 57 ? -1 : 0) }), 2: box(Hh, 4, { hi: 2 }), 3: box(Wd, 3), 4: box(Wd, 3), 5: cylH(Wd, 3) });
  for (const [y, o] of [[48, 0], [53, 5], [58, 0]]) for (let x = 10 + o; x < 44; x += 10) for (let j = 0; j < 4; j++) if (img.a(x, y + j)) img.px(x, y + j, Hh[2]);
  for (let x = 20; x < 31; x++) for (let y = 15; y < 23; y++) img.px(x, y, Rg[y === 15 ? 3 : y > 20 ? 1 : (x % 2 ? 2 : 3)]);                                  // the rope wound on it
  { const s = new Shape(W, H); s.rect(43, 18, 5, 2, 1); s.rect(47, 18, 2, 10, 1); s.rect(47, 27, 6, 2, 2); render(img, s, { 1: box(I, 3, { hi: 1 }), 2: box(Wd, 4, { hi: 1 }) }); }
  cord(img, 25, 23, 25, 31, Rg, 2);
  { const s = new Shape(W, H); s.ring(26, 34, 4.4, 5.8, 1, -Math.PI, 0); s.poly([[20, 34], [32, 34], [31, 43], [21, 43]], 2); render(img, s, { 1: box(I, 3, { hi: 1 }), 2: cyl(Wd, 3, { hi: 1, lo: 0 }) }); }
  for (const y of [36, 41]) for (let x = 20; x < 32; x++) if (img.a(x, y)) img.px(x, y, I[x > 28 ? 4 : x < 23 ? 2 : 3]);
  for (const x of [10, 40]) { img.px(x, 4, I[2]); img.px(x + 1, 4, I[4]); img.px(x, 5, I[1]); img.px(x + 1, 5, I[2]); }
  return done(img);
}
// a side of beef on a hook: the shank bone, the fat down its back, the ribs
function sideBeef() {
  const W = 26, H = 60, img = new Img(W, H), sh = new Shape(W, H); chainV(img, 13, 0, 9);
  sh.poly([[11, 14], [15, 14], [17, 21], [21, 29], [22, 42], [19, 54], [13, 59], [8, 54], [4, 42], [5, 30], [9, 21]], 1);
  render(img, sh, { 1: { R: CP, b: 0, mode: 'cyl', hi: 0, lo: 0 } });
  for (let y = 14; y < 60; y++) { let x0 = -1; for (let x = 0; x < W; x++) if (sh.get(x, y)) { x0 = x; break; } if (x0 < 0) continue; img.px(x0, y, WX[0]); img.px(x0 + 1, y, WX[y % 9 < 6 ? 0 : 1]); if (y > 24 && y < 50) img.px(x0 + 2, y, WX[1]); }   // the fat of its back
  for (let k = 0; k < 5; k++) { const y0 = 28 + k * 5; for (let x = 10; x < 21; x++) { const y = y0 + Math.round((x - 10) * 0.35); if (sh.get(x, y) && sh.get(x + 1, y)) { img.px(x, y, CP[0]); } } }   // six ribs
  for (let y = 10; y < 15; y++) { img.px(12, y, Bn[1]); img.px(13, y, Bn[2]); } img.px(11, 10, Bn[1]); img.px(14, 10, Bn[2]); img.px(14, 11, Bn[1]);
  for (const [x, y] of [[13, 8], [14, 8], [15, 9], [15, 10], [15, 11]]) img.px(x, y, I[3]); img.px(15, 12, I[2]);
  return done(img);
}
// the larder's balance: a beam on its stirrup, a joint on the low pan, iron weights on the other
function balance() {
  const W = 52, H = 44, img = new Img(W, H); chainV(img, 26, 0, 9);
  const sh = new Shape(W, H); sh.rect(25, 9, 3, 6, 1); sh.line(7, 16, 45, 12, 2, 2); sh.poly([[25, 15], [28, 15], [27, 20], [26, 20]], 1);
  sh.line(7, 17, 1, 33, 3); sh.line(8, 17, 14, 33, 3); sh.line(45, 13, 39, 27, 3); sh.line(46, 13, 51, 27, 3);
  sh.poly([[0, 33], [16, 33], [13, 37], [3, 37]], 4); sh.poly([[38, 27], [52, 27], [49, 31], [41, 31]], 4);
  sh.ell(8, 30.5, 5, 2.6, 5); sh.rect(41, 23, 4, 4, 6); sh.rect(46, 24, 3, 3, 6); sh.rect(42, 21, 2, 2, 6);
  render(img, sh, { 1: box(I, 3), 2: box(I, 4, { hi: 1, lo: 2 }), 3: { c: I[3] }, 4: cyl(Bz, 3, { hi: 2, lo: 1 }), 5: ball(CP, 1), 6: box(I, 3, { hi: 1 }) });
  img.px(5, 29, WX[0]); img.px(6, 29, WX[0]); img.px(5, 30, WX[0]);
  return done(img);
}
// the butcher's rack: a cleaver, a bow saw, a boning knife, a steel on its ring
function knifeRack() {
  const W = 44, H = 34, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(0, 0, 44, 5, 1);
  sh.rect(6, 5, 3, 8, 2); sh.poly([[2, 13], [13, 13], [13, 27], [4, 27], [2, 24]], 3);                      // the cleaver
  sh.rect(18, 5, 2, 25, 4); sh.rect(18, 5, 10, 2, 4); sh.rect(18, 28, 10, 2, 4); sh.rect(26, 7, 1, 21, 5); sh.rect(16, 14, 2, 8, 2);   // the saw: its bow, its blade, its grip
  sh.rect(32, 5, 3, 8, 2); sh.poly([[32, 13], [35, 13], [35, 23], [33, 31], [32, 31]], 3);                  // the knife
  sh.ring(40.5, 8, 1.3, 3, 4); sh.rect(40, 11, 2, 3, 2); sh.rect(40, 14, 2, 17, 6);                          // the steel
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 4, { hi: 1 }), 3: box(St, 1, { hi: 1 }), 4: box(I, 3, { hi: 1 }), 5: { c: St[1] }, 6: box(I, 4, { hi: 0, lo: 1 }) });
  img.px(10, 15, 0); img.px(11, 15, 0); img.px(10, 16, 0); img.px(11, 16, 0);                                    // the hole it hangs by
  for (let y = 8; y < 28; y += 2) img.px(27, y, St[1]);                                                         // the teeth
  for (const x of [7, 19, 33, 40]) { img.px(x, 2, I[4]); img.px(x + 1, 2, I[2]); }
  for (let x = 3; x < 13; x++) img.px(x, 26, St[2]);                                                            // the ground edge of the cleaver
  return done(img);
}
// a servants' bell on its coiled spring, the pull's wire run off along the wall: the house's bell again, in bronze
function callBell() {
  const W = 28, H = 34, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(1, 2, 3, 16, 1); sh.curve([[4, 9], [8, 4], [14, 2], [19, 4], [20, 9]], 2, 2); sh.ring(7.5, 10, 1.6, 3.6, 2);
  sh.ring(20.5, 12, 1.2, 2.8, 3); sh.turn(20.5, [[14, 1.5], [16, 3], [19, 4], [22, 5], [24, 6.5], [25, 7], [26, 7]], 4);
  render(img, sh, { 1: box(I, 3), 2: box(I, 4, { hi: 1, lo: 2 }), 3: box(Bz, 3, { hi: 1 }), 4: cyl(Bz, 3, { hi: 1, lo: 1 }) });
  for (let x = 14; x < 27; x++) if (sh.get(x, 22) === 4) img.px(x, 22, Bz[2]);
  for (let y = 27; y < 30; y++) { img.px(20, y, Bz[2]); img.px(21, y, Bz[3]); } sphere(img, 21, 31, 1.7, Bz, 3);
  for (const y of [4, 15]) { img.px(2, y, I[1]); }
  cord(img, 10, 13, 10, 26, Rg, 2); for (let y = 26; y < 31; y++) { img.px(9, y, CP[1]); img.px(10, y, CP[2]); img.px(11, y, CP[1]); } img.px(10, 25, Go[2]);   // the pull and its tassel
  return done(img);
}
// the kitchen's pans on a rail of pegs: a skillet, a saucepan and a little pan by their handles, a skimmer between them
function pans() {
  const W = 50, H = 34, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(0, 1, 50, 4, 1);
  sh.rect(8, 5, 3, 9, 2); sh.ell(9.5, 21, 8, 8, 3); sh.ell(9.5, 21, 6.2, 6.2, 4);                                          // the skillet, face on
  sh.rect(23, 5, 2, 8, 2); sh.poly([[19, 13], [28, 13], [28, 23], [27, 24], [20, 24], [19, 23]], 5);                    // the saucepan, side on
  sh.rect(33, 5, 1, 16, 6); sh.ell(33.5, 23, 3, 3, 7);                                                                  // the skimmer
  sh.rect(42, 5, 2, 7, 2); sh.ell(43, 16, 5, 5, 3); sh.ell(43, 16, 3.4, 3.4, 4);                                        // the little pan
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 3, { hi: 0 }), 3: ball(Bz, 3), 4: { R: Bz, b: 1, mode: 'flat', tone: (x, y) => { const [cx, cy, r] = x < 30 ? [9.5, 21, 6.2] : [43, 16, 3.4], dx = x + 0.5 - cx, dy = y + 0.5 - cy; return Math.hypot(dx, dy) > r - 1.8 && dx - dy < -1 ? 2 : 0; } }, 5: cyl(Bz, 3, { hi: 1, lo: 1 }), 6: { c: I[3] }, 7: ball(I, 3) });
  for (const [x, y] of [[9, 7], [23, 7], [42, 7]]) { img.px(x, y, Wd[1]); img.px(x + 1, y, Wd[1]); }                   // the hole each hangs by
  for (let x = 20; x < 28; x++) img.px(x, 14, Bz[5]);                                                                   // the saucepan's rim
  for (const [x, y] of [[32, 22], [34, 22], [33, 24], [33, 21]]) img.px(x, y, I[1]);                                    // the skimmer's holes
  for (const x of [9, 23, 33, 42]) { img.px(x, 2, Wd[5]); img.px(x + 1, 2, Wd[4]); }                                     // pegs
  return done(img);
}

// ================================================================ the front layer (drawn over the hero)
// a rat at a rind of cheese
function rats() {
  const img = new Img(32, 9), rat = ['...............ee.....', '..........LLLLLeEL....', '........LLMMMMMMMMLL..', '.......mMMMMMMMMMMkMM.', 'tt.....mMMMMMMMMMMMMMn', '..t...mmMMMMMMMmmMMm..', '...tttt.dd.......dd...'];
  const pal = { m: Hh[2], M: Hh[3], L: Hh[4], e: Hh[4], E: Hh[5], k: Ea[0], n: Hh[5], t: Hh[4], d: Hh[2] };
  stamp(img, rat, pal, 1, 2);
  const sh = new Shape(32, 9); sh.poly([[23, 9], [23, 5], [30, 3], [30, 9]], 1); render(img, sh, { 1: box(WX, 0, { hi: 1, rt: 1, lo: 0, lf: 0 }) });
  img.px(25, 7, Bz[3]); img.px(26, 7, Bz[3]); img.px(28, 5, Bz[3]); img.px(28, 6, Bz[3]);
  return done(img);
}
// bottles on the flags: one standing, one rolled over with its label up, one broken off at the shoulder
function bottles() {
  const img = new Img(32, 15); bottleUp(img, 1, 15, 14);
  for (let x = 7; x < 17; x++) { img.px(x, 11, Gr[3]); img.px(x, 12, Gr[2]); img.px(x, 13, Gr[2]); img.px(x, 14, Gr[1]); }
  img.px(17, 12, Gr[3]); img.px(17, 13, Gr[2]); for (let x = 18; x < 22; x++) { img.px(x, 12, Gr[3]); img.px(x, 13, Gr[2]); } img.px(22, 12, WX[1]); img.px(22, 13, WX[0]);
  for (let x = 10; x < 14; x++) { img.px(x, 11, WX[1]); img.px(x, 12, WX[1]); img.px(x, 13, WX[0]); }
  stamp(img, ['g....', 'gG..H', 'gGG.H', 'gGGGH', 'gGGGH', 'gGGGH'], { g: Gr[1], G: Gr[2], H: Gr[3] }, 25, 9);
  return done(img);
}
// a sack lying on its side, its mouth come open and the grain run out
function sackSpill() {
  const W = 38, H = 16, img = new Img(W, H), sh = new Shape(W, H);
  sh.poly([[1, 16], [0, 10], [3, 5], [10, 3], [18, 3], [23, 6], [25, 9], [25, 16]], 1); sh.poly([[24, 8], [28, 5], [31, 4], [32, 7], [31, 12], [28, 14], [24, 15]], 2);
  sh.poly([[27, 16], [30, 12], [33, 11], [36, 13], [38, 16]], 3);
  render(img, sh, { 1: cylH(Rg, 2, { side: 0 }), 2: box(Rg, 2, { hi: 1 }), 3: box(Go, 1, { hi: 1, rt: 0, lf: 0, lo: 0 }) });
  for (let y = 7; y < 15; y++) { img.px(24, y, Rg[0]); img.px(25, y, Rg[1]); }                                 // where the cord bit
  for (let y = 6; y < 12; y++) { img.px(31, y, Rg[0]); if (y > 6 && y < 11) img.px(30, y, Rg[0]); }           // the dark of its mouth
  for (let x = 5; x < 20; x += 5) { img.px(x, 12, Rg[1]); img.px(x + 1, 12, Rg[1]); img.px(x + 2, 12, Rg[1]); }  // the seam
  for (let y = 5; y < 9; y++) for (let x = 9; x < 14; x++) img.px(x, y, y === 5 || x === 9 ? Rg[1] : Rg[3]);   // a patch
  return done(img);
}
// an ox's skull, horned, and a long bone of the same beast
function oxSkull() {
  const img = new Img(32, 14);
  stamp(img, ['H.....................H', 'HH...................HH', '.HHh...xxxxxxxxx...hHH.', '..HHhxxxxxxxxxxxXxhHH..', '....xxkkxxxxxxXkkXx....', '....xxkkkxxxxxkkkXx....', '.....xxxxxxxxxXXx......', '......xxxxxxxXXx.......', '......xdxxxxxXXx.......', '.......xkkxkkXx........', '.......xxxxxxXx........', '........dddxx..........'],
    { x: Bn[1], X: Bn[2], d: Bn[0], H: WX[1], h: WX[0], k: Ea[0] }, 0, 2);
  for (const [x, y] of [[0, 2], [1, 3], [2, 4], [3, 5]]) img.px(x, y, WX[0]);
  stamp(img, ['XX.......XX', 'XXXXXXXXXXX', 'xxxxxxxxxxx', 'xx.......xx'], { X: Bn[2], x: Bn[1] }, 20, 10);   // a long bone of the beast
  return done(img);
}
// a keg on its side, its head staved in, the wine run out on the flags
function kegFallen() {
  const W = 32, H = 19, img = new Img(W, H);
  lying(img, 2, 9.5, 21, (t) => 6 + 2.6 * Math.sin((t / 21) * Math.PI), Wd, 3, (t, q, rr, tone) => ((t >= 2 && t < 4) || (t >= 7 && t < 9) || (t >= 13 && t < 15) || (t >= 18 && t < 20) ? idx(I, 2 + tone) : Math.floor(q + 20) % 4 === 0 ? idx(Wd, 2 + tone) : null));
  for (let y = 0; y < H; y++) for (let x = 20; x < 27; x++) { const u = (x + 0.5 - 23.5) / 3, v = (y + 0.5 - 9.5) / 6.4, d = Math.hypot(u, v); if (d <= 1) img.px(x, y, d > 0.66 ? Wd[v < -0.3 ? 5 : v < 0.4 ? 4 : 2] : Ea[0]); }   // the open end, dark within
  stamp(img, ['W.', 'WW', 'Ww', 'w.'], { W: Wd[3], w: Wd[2] }, 23, 5); stamp(img, ['.w', 'ww', 'W.'], { W: Wd[3], w: Wd[2] }, 22, 11);                                      // what is left of its head
  for (let x = 21; x < 31; x++) { if (x > 22 && x < 29) img.px(x, 17, CP[1]); img.px(x, 18, CP[x > 24 && x < 28 ? 1 : 0]); }
  return done(img);
}
// a pumpkin and a cabbage off the gardener's barrow
function pumpkins() {
  const W = 30, H = 15, img = new Img(W, H);
  const pumpkin = (cx, rx, ry) => { const cy = H - ry; for (let y = Math.floor(cy - ry); y < H; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v > 1) continue;
      const w = Math.sqrt(1 - v * v), s = (Math.asin(Math.max(-1, Math.min(1, u / w))) / Math.PI + 0.5) * 5, seg = Math.floor(s), f = s - seg;
      img.px(x, y, idx(Bz, 3 + (seg >= 3 ? 1 : seg < 1 ? -1 : 0) + (v < -0.45 ? 1 : v > 0.55 ? -1 : 0) - (f < 0.16 && seg > 0 ? 2 : 0))); }
    stamp(img, ['.GG', 'gG.', 'gg.'], { g: Gr[2], G: Gr[3] }, Math.round(cx) - 1, Math.round(cy - ry) - 2); };
  pumpkin(8.5, 8, 6);
  sphere(img, 21.5, 9.5, 5.5, Gr, 3); for (let k = 0; k < 9; k++) { const a = -0.3 + k * 0.32; img.px(21.5 + Math.cos(a) * 3.4 - 1, 9.5 - Math.sin(a) * 3.4 + 1, Lf[3]); }
  { const s = new Shape(W, H); s.poly([[14, 15], [15, 11], [18, 12], [20, 15]], 1); s.poly([[23, 15], [26, 12], [28, 12], [28, 15]], 1); render(img, s, { 1: box(Gr, 3, { hi: 1 }) }); }
  return done(img);
}
// links of sausage looped from three hooks
function sausages() {
  const W = 56, H = 24, img = new Img(W, H), hooks = [4, 28, 52];
  const link = (x0, y0, x1, y1) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))); for (let s = 1; s < n; s++) { const x = Math.round(lerp(x0, x1, s / n)), y = Math.round(lerp(y0, y1, s / n)), steep = Math.abs(y1 - y0) > Math.abs(x1 - x0);
      if (steep) { img.px(x - 1, y, Hh[3]); img.px(x, y, Hh[4]); img.px(x + 1, y, Hh[5]); } else { img.px(x, y - 1, Hh[5]); img.px(x, y, Hh[4]); img.px(x, y + 1, Hh[3]); } } img.px(Math.round(x1), Math.round(y1), Rg[1]); };
  for (let k = 0; k < 2; k++) { const xa = hooks[k], xb = hooks[k + 1], N = 6, P = []; for (let i = 0; i <= N; i++) { const t = i / N; P.push([lerp(xa, xb, t), 5 + Math.sin(t * Math.PI) * 11]); } for (let i = 0; i < N; i++) link(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1]); }
  link(4, 5, 2, 12); link(2, 12, 3, 19); link(52, 5, 54, 11); link(54, 11, 53, 17);
  for (const x of hooks) { for (let y = 0; y < 4; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[4]); } img.px(x - 1, 4, I[2]); img.px(x - 1, 5, I[3]); img.px(x, 6, I[3]); img.px(x + 1, 6, I[4]); img.px(x + 2, 5, I[4]); }
  return done(img);
}
// three smoked hams on their hooks
function hams() {
  const W = 44, H = 30, img = new Img(W, H);
  [[7, 3], [22, 8], [36, 1]].forEach(([x, d]) => { for (let y = 0; y < d + 3; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[4]); } img.px(x - 1, d + 3, I[2]); img.px(x, d + 4, I[3]); img.px(x + 1, d + 4, I[4]); img.px(x + 2, d + 3, I[4]);
    const y = d + 5, sh = new Shape(W, H); sh.rect(x, y - 1, 2, 4, 2); sh.poly([[x - 1, y + 3], [x + 3, y + 3], [x + 5, y + 7], [x + 7, y + 12], [x + 6, y + 17], [x + 3, y + 20], [x - 1, y + 20], [x - 4, y + 17], [x - 5, y + 12], [x - 3, y + 7]], 1);
    render(img, sh, { 1: ball(Bz, 2), 2: box(Bn, 1, { hi: 1 }) });
    for (let i = -2; i < 4; i++) { if (sh.get(x + i, y + 5) === 1) img.px(x + i, y + 5, Rg[i > 1 ? 3 : 2]); } });
  return done(img);
}
// the larder's rail with its hooks empty: a gambrel left on one, a coil of rope on another
function hooks() {
  const W = 48, H = 27, img = new Img(W, H); chainV(img, 4, 0, 6); chainV(img, 43, 0, 6);
  for (let x = 1; x < 47; x++) { img.px(x, 6, I[4]); img.px(x, 7, I[2]); }
  for (const x of [10, 20, 30, 39]) stamp(img, ['.hH', '..H', '..H', '..H', '..H', 'h.H', 'hHH', '.h.'], { h: I[3], H: I[4] }, x - 2, 5);
  { const s = new Shape(W, H); s.rect(30, 13, 2, 5, 1); s.line(21, 21, 40, 21, 2, 2); s.rect(21, 18, 2, 3, 2); s.rect(39, 18, 2, 3, 2); s.poly([[29, 21], [33, 21], [32, 18], [30, 18]], 2); render(img, s, { 1: box(I, 3), 2: box(I, 4, { hi: 1, lo: 2 }) }); }
  { const s = new Shape(W, H); s.ring(10, 18.5, 2.4, 5.2, 1); render(img, s, { 1: { R: Rg, b: 2, mode: 'box', hi: 1, tone: (x, y) => ((x + y) % 3 === 0 ? -1 : 0) } }); for (let y = 12; y < 15; y++) { img.px(9, y, Rg[2]); img.px(10, y, Rg[3]); } }
  return done(img);
}
// roots of the cloister's garden come down through the vault, a little of its earth with them
function roots() {
  const W = 48, H = 36, img = new Img(W, H);
  const root = (pts, w0, w1 = 1) => { for (let i = 0; i + 1 < pts.length; i++) { const [xa, ya] = pts[i], [xb, yb] = pts[i + 1], n = Math.ceil(Math.max(Math.abs(xb - xa), Math.abs(yb - ya)) * 2);
      for (let s = 0; s <= n; s++) { const t = (i + s / n) / (pts.length - 1), w = Math.max(1, Math.round(lerp(w0, w1, t))), x = Math.round(lerp(xa, xb, s / n) - w / 2), y = Math.round(lerp(ya, yb, s / n));
        for (let k = 0; k < w; k++) img.px(x + k, y, w === 1 ? Wd[3] : k === 0 ? Wd[1] : k === w - 1 ? Wd[4] : Wd[w > 3 && k === w - 2 ? 3 : 2]); } } };
  root([[11, 2], [10, 9], [6, 15], [5, 22]], 2); root([[10, 9], [13, 14], [13, 19]], 2);
  root([[36, 2], [38, 8], [42, 13], [43, 20], [41, 25]], 3); root([[38, 8], [35, 13], [35, 18]], 2);
  root([[23, 0], [22, 8], [25, 15], [23, 23], [26, 30], [25, 35]], 5); root([[25, 15], [30, 20], [31, 27]], 2); root([[23, 23], [18, 27], [17, 32]], 2);
  for (let x = 2; x < 46; x++) for (let y = 0; y < 5; y++) { const h = hash(x >> 2, y >> 1, 9), top = Math.abs(x - 23) < 7 || Math.abs(x - 11) < 4 || Math.abs(x - 36) < 5 ? 5 : 2; if (y < top - (h < 0.4 ? 1 : 0) - ((x >> 2) % 2)) img.px(x, y, Ea[y === 0 ? 2 : h > 0.6 ? 4 : 3]); }
  return done(img);
}

export const MORE = [
  { k: 'tun', at: 'floor', paint: tun, weight: 0.6 },
  { k: 'winePress', at: 'floor', paint: winePress, weight: 0.6 },
  { k: 'bottleRack', at: 'floor', paint: bottleRack, weight: 1 },
  { k: 'cauldron', at: 'floor', paint: cauldron, weight: 0.7 },
  { k: 'well', at: 'floor', paint: well, weight: 0.5 },
  { k: 'sideBeef', at: 'ceil', paint: sideBeef, weight: 1 },
  { k: 'balance', at: 'ceil', paint: balance, weight: 0.8 },
  { k: 'knifeRack', at: 'wall', paint: knifeRack, weight: 0.5, lift: [3, 5] },
  { k: 'callBell', at: 'wall', paint: callBell, weight: 0.6, lift: [4, 6] },
  { k: 'pans', at: 'wall', paint: pans, weight: 1, lift: [3, 5] },
  { k: 'rats', at: 'floor', layer: 'front', paint: rats, weight: 1.1 },
  { k: 'bottles', at: 'floor', layer: 'front', paint: bottles, weight: 1.3 },
  { k: 'sackSpill', at: 'floor', layer: 'front', paint: sackSpill, weight: 1.3 },
  { k: 'oxSkull', at: 'floor', layer: 'front', paint: oxSkull, weight: 1 },
  { k: 'kegFallen', at: 'floor', layer: 'front', paint: kegFallen, weight: 1.2 },
  { k: 'pumpkins', at: 'floor', layer: 'front', paint: pumpkins, weight: 1.3 },
  { k: 'sausages', at: 'ceil', layer: 'front', paint: sausages, weight: 0.8 },
  { k: 'hams', at: 'ceil', layer: 'front', paint: hams, weight: 0.8 },
  { k: 'hooks', at: 'ceil', layer: 'front', paint: hooks, weight: 0.7 },
  { k: 'roots', at: 'ceil', layer: 'front', paint: roots, weight: 0.8 },
];
