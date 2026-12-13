// Armoury scenery, round 2: larger and newer pieces replacing the specks and the repeats.
import { Img, Shape, render, stamp, sphere, chainV, chainS, cord, planks, bellG, idx, hash, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, WA, DP, BR, Rp, Hy, Pl, OL, done, box, cyl, cylH, ball, flat, mk, mail, pole, studs } from './_scenery_kit.mjs';
const GB = Z.gambeson;
// a wide tub of loose mail rings, a wire brush laid across
function mailRingTub() {
  const img = new Img(40, 24), sh = new Shape(40, 24); sh.turn(19, [[8, 18], [14, 19], [22, 17], [23, 17]], 1); sh.ell(19, 8, 17, 4, 2); sh.line(30, 3, 38, 12, 3, 2);
  render(img, sh, { 1: cyl(Wd, 3, { tone: (x) => (x % 6 === 2 ? -1 : 0) }), 2: ball(Hm, 3), 3: box(Lt, 3) });
  for (let y = 5; y < 12; y++) for (let x = 3; x < 36; x += 1) if (sh.get(x, y) === 2 && ((x >> 1) + (y >> 1)) % 2 === 0) img.px(x, y, Hm[x > 20 ? 5 : 4]); for (let y = 5; y < 11; y++) for (let x = 3; x < 36; x++) if (sh.get(x, y) === 2 && ((x >> 1) + (y >> 1)) % 2 === 1) img.px(x, y, Hm[x > 20 ? 3 : 2]);
  for (const y of [13, 20]) for (let x = 0; x < 40; x++) if (sh.get(x, y) === 1) img.px(x, y, I[x > 24 ? 4 : 3]); for (let k = 0; k < 4; k++) img.px(33 + k, 7 + k, Wd[1]); return done(img);
}
// a big coil of hemp rope, two turns thick
function ropeCoil() {
  const img = new Img(44, 20); for (let r = 0; r < 3; r++) { const rx = 19 - r * 5, ry = 8 - r * 2; for (let a = 0; a < 6.4; a += 0.04) { const x = Math.round(22 + Math.cos(a) * rx), y = Math.round(10 + Math.sin(a) * ry); const t = (a < 1.8 || a > 5.8) ? 3 : a > 3.3 && a < 5.0 ? 1 : 2; for (let k = 0; k < 2; k++) img.px(x, y + k, Rg[k ? Math.max(0, t - 1) : t]); } }
  for (let x = 34; x < 43; x++) { img.px(x, 15 + (x > 38 ? 1 : 0), Rg[3]); img.px(x, 16 + (x > 38 ? 1 : 0), Rg[1]); } for (const x of [40, 41]) img.px(x, 18, Rg[2]); return done(img);
}
// three oil jars, wax-sealed, in the armourer's corner (oil for blades and leather)
function oilJars() {
  const img = new Img(40, 26), sh = new Shape(40, 26); sh.turn(9, [[6, 3], [8, 6], [16, 8], [23, 7], [25, 5]], 1); sh.turn(21, [[1, 3], [3, 5], [11, 8], [19, 8], [25, 5]], 2); sh.turn(32, [[10, 3], [12, 5], [17, 7], [23, 6], [25, 4]], 3);
  render(img, sh, { 1: cyl(Lt, 3), 2: cyl(Ea, 4), 3: cyl(Lt, 4) });
  for (const [cx, y] of [[9, 5], [21, 0], [32, 9]]) { for (let x = -3; x <= 3; x++) img.px(cx + x, y + 1, W[x > 0 ? 2 : 1]); img.px(cx, y, CP[2]); }
  for (const [cx, y0, y1, hw] of [[9, 9, 20, 7], [21, 6, 21, 7], [32, 14, 22, 5]]) { for (let x = cx - hw + 1; x < cx + hw; x += 3) { img.px(x, y0 + 4, G[2]); } for (let x = cx - hw; x < cx + hw; x++) img.px(x, (y0 + y1) >> 1, I[x > cx ? 3 : 2]); } return done(img);
}
// a bundle of tent pegs and the mallet that drives them
function tentPegs() {
  const img = new Img(42, 16), sh = new Shape(42, 16); sh.rect(23, 4, 3, 10, 1); sh.rect(26, 1, 12, 5, 2); 
  render(img, sh, { 1: cyl(Wd, 4), 2: cyl(Wd, 3) });
  for (let k = 0; k < 6; k++) { const y = 3 + k * 2; for (let x = 1; x < 21; x++) img.px(x, y, Wd[(k % 2 ? 3 : 4) + (x > 16 ? 1 : 0)]); img.px(0, y, Wd[2]); img.px(21, y, Wd[5]); for (let x = 1; x < 4; x++) img.px(x, y, Wd[(k % 2 ? 2 : 3)]); }
  for (const x of [8, 14]) for (let y = 2; y < 15; y++) img.px(x, y, Rg[y % 2 ? 3 : 2]); for (let y = 1; y < 6; y++) { img.px(26, y, Wd[5]); img.px(37, y, Wd[2]); } for (let x = 28; x < 36; x += 3) img.px(x, 3, Wd[2]); return done(img);
}
// a saddle rack: a wall-leaning frame of three rails with two war saddles and a bridle slung over
function saddleRack() {
  const img = new Img(44, 40), sh = new Shape(44, 40); sh.rect(2, 8, 3, 32, 1); sh.rect(39, 8, 3, 32, 1); sh.rect(0, 8, 44, 3, 1); sh.rect(2, 22, 40, 3, 1); sh.rect(2, 36, 40, 3, 1);
  sh.poly([[5, 11], [20, 11], [21, 14], [19, 20], [6, 20], [4, 14]], 2); sh.rect(6, 5, 4, 7, 2); sh.poly([[23, 25], [38, 25], [39, 28], [37, 34], [24, 34], [22, 28]], 2); sh.rect(34, 20, 4, 6, 2);
  render(img, sh, { 1: box(Wd, 3), 2: cylH(Lt, 3, { tone: (x, y) => (y % 5 === 4 ? -1 : 0) }) });
  for (let x = 6; x < 20; x += 2) { img.px(x, 12, Lt[5]); } for (let x = 24; x < 37; x += 2) img.px(x, 26, Lt[5]); for (let y = 12; y < 20; y += 3) img.px(18, y, G[2]); for (let y = 26; y < 34; y += 3) img.px(36, y, G[2]);
  for (let k = 0; k < 6; k++) { img.px(14 + k, 1 + (k * k >> 2), Lt[2]); img.px(14 + k, 2 + (k * k >> 2), Lt[1]); } stamp(img, ['.ii.', 'i..i', '.ii.'], { i: G[3] }, 22, 3); for (let y = 3; y < 8; y++) img.px(13, y, Lt[3]); return done(img);
}
// a tripod brazier: three iron legs, a bowl of coals; the flame is the game's
function brazierTripod() {
  const img = new Img(34, 46), sh = new Shape(34, 46); sh.line(7, 45, 14, 20, 1, 2); sh.line(27, 45, 20, 20, 1, 2); sh.line(17, 45, 17, 20, 1, 2); sh.ring(17, 38, 7, 8.5, 1, 0.3, 2.8); sh.turn(17, [[14, 15], [18, 12], [22, 6], [23, 4]], 2);
  render(img, sh, { 1: box(I, 3), 2: cyl(I, 3) });
  for (let x = 4; x < 31; x++) { img.px(x, 14, I[x > 20 ? 5 : 4]); } for (let x = 5; x < 30; x++) { img.px(x, 15, x % 4 < 2 ? FL[1] : Ea[3]); img.px(x, 16, x % 5 < 2 ? FL[2] : Ea[2]); } for (let y = 17; y < 22; y += 2) for (let x = 12; x < 23; x += 3) img.px(x, y, I[2]);
  for (const x of [6, 28]) { img.px(x, 13, I[5]); img.px(x, 12, I[4]); } return { img: done(img), flames: [[17, 13]] };
}
// crates of bolts stacked, three high, lids off and fletchings showing
function boltCrates() {
  const img = new Img(44, 40), sh = new Shape(44, 40); sh.rect(2, 22, 20, 17, 1); sh.rect(22, 22, 20, 17, 1); sh.rect(8, 6, 26, 16, 1);
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }) });
  for (const [x0, y0, w, h] of [[2, 22, 20, 17], [22, 22, 20, 17], [8, 6, 26, 16]]) { for (let y = y0 + 4; y < y0 + h; y += 5) for (let x = x0 + 1; x < x0 + w - 1; x++) if (x % 7 !== 3) img.px(x, y, Wd[1]); for (const x of [x0 + 2, x0 + w - 3]) for (let y = y0 + 1; y < y0 + h - 1; y++) img.px(x, y, I[x > x0 + 5 ? 3 : 2]); }
  for (let k = 0; k < 6; k++) { const x = 10 + k * 4; img.px(x, 5, k % 2 ? CP[3] : W[2]); img.px(x + 1, 5, k % 2 ? CP[2] : W[1]); img.px(x, 4, k % 2 ? CP[2] : W[1]); } for (let k = 0; k < 4; k++) { const x = 4 + k * 4; img.px(x, 21, W[2]); img.px(x + 1, 21, CP[2]); } stamp(img, ['.G', 'Gg'], { G: G[3], g: G[2] }, 20, 10); return done(img);
}
// pennants: a plain swallow-tail pennon of three colours on a lance-shaft, a spare stuck beside
function pennantStand() {
  const img = new Img(38, 58), sh = new Shape(38, 58); sh.rect(3, 54, 16, 3, 1); sh.rect(5, 50, 2, 5, 1); sh.rect(15, 50, 2, 5, 1);
  sh.rect(9, 6, 3, 48, 2); sh.poly([[12, 8], [36, 11], [31, 15], [36, 19], [12, 22]], 3); sh.rect(10, 0, 1, 7, 4);
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Wd, 4), 3: cylH(Z.gambeson, 3, { tone: (x) => (x % 6 === 2 ? -1 : 0) }), 4: box(S, 3) });
  for (let y = 8; y < 22; y++) for (let x = 13; x < 36; x++) if (sh.get(x, y) === 3) { if (x < 21) img.px(x, y, idx(E.sky, 4 + (y < 14 ? 1 : 0))); else if (x < 28) img.px(x, y, CP[y < 14 ? 3 : 2]); }
  for (let y = 8; y < 54; y++) img.px(9, y, Wd[2]); sphere(img, 10.5, 5, 2, G, 3); img.px(10, 1, G[4]); for (let x = 5; x < 18; x++) img.px(x, 51, I[x > 11 ? 3 : 2]); return done(img);
}
// a wall board of horseshoes in rows, nails showing, one new-forged
function horseshoeWall() {
  const img = new Img(44, 34), sh = new Shape(44, 34); sh.rect(0, 0, 44, 34, 1); render(img, sh, { 1: box(Wd, 2, { hi: 1 }) });
  for (let x = 7; x < 44; x += 10) for (let y = 0; y < 34; y++) if (y % 8 !== 3) img.px(x, y, Wd[1]);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const cx = 6 + c * 10, cy = 8 + r * 10, fresh = (r * 4 + c) === 6; for (let a = 0.7; a < 5.6; a += 0.1) { const x = Math.round(cx + Math.cos(a) * 4), y = Math.round(cy + Math.sin(a) * 4); img.px(x, y, I[fresh ? 5 : a < 2.2 || a > 5.2 ? 4 : 3]); img.px(x, y + 1, I[1]); img.px(x + (x > cx ? 1 : -1), y, I[2]); } img.px(cx - 3, cy + 1, DP[0]); img.px(cx + 3, cy + 1, DP[0]); img.px(cx, cy - 6, I[5]); }
  return done(img);
}
// a shelf of bandage rolls, salve pots and a bone saw: the garrison's surgery
function bandageShelf() {
  const img = new Img(40, 34), sh = new Shape(40, 34); sh.rect(0, 14, 40, 3, 1); sh.rect(0, 30, 40, 3, 1); sh.rect(0, 0, 3, 34, 1); sh.rect(37, 0, 3, 34, 1); sh.rect(3, 0, 34, 14, 2); sh.rect(3, 17, 34, 13, 2);
  render(img, sh, { 1: box(Wd, 3), 2: flat(DP, 2) });
  for (let k = 0; k < 5; k++) { const x = 5 + k * 6; for (let y = 6; y < 14; y++) for (let i = 0; i < 5; i++) img.px(x + i, y, idx(GB, 3 + (i > 2 ? 1 : 0) - (y === 6 || y === 13 ? 1 : 0))); img.px(x + 2, 9, GB[1]); img.px(x + 2, 10, GB[1]); img.px(x + 3, 12, GB[2]); }
  for (let k = 0; k < 3; k++) { const x = 6 + k * 9; for (let y = 22; y < 30; y++) for (let i = 0; i < 7; i++) img.px(x + i, y, idx(Lt, 3 + (i > 4 ? 1 : 0) - (y === 29 ? 1 : 0))); for (let i = 0; i < 7; i++) img.px(x + i, 22, W[i > 4 ? 2 : 1]); img.px(x + 3, 25, CP[3]); img.px(x + 3, 26, CP[2]); }
  for (let x = 32; x < 36; x++) img.px(x, 20, S[x > 33 ? 4 : 3]); for (let y = 20; y < 29; y++) img.px(34, y, S[3]); img.px(33, 29, Wd[4]); return done(img);
}
// stirrups on hooks: six iron stirrups hung from a rail by their leathers
function stirrupHooks() {
  const img = new Img(40, 34), sh = new Shape(40, 34); sh.rect(0, 0, 40, 4, 1); render(img, sh, { 1: box(Wd, 3) });
  for (let k = 0; k < 4; k++) { const x = 5 + k * 9; for (let y = 4; y < 16 + (k % 2) * 3; y++) { img.px(x, y, Lt[y % 4 === 3 ? 2 : 3]); img.px(x + 1, y, Lt[4]); } const y0 = 16 + (k % 2) * 3; for (let a = 0; a < 6.3; a += 0.12) { const px = Math.round(x + 0.5 + Math.cos(a) * 4.5), py = Math.round(y0 + 5 + Math.sin(a) * 4); img.px(px, py, I[a < 2 || a > 5.6 ? 5 : 4]); } for (let i = -3; i <= 4; i++) img.px(x + i, y0 + 9, I[i > 0 ? 3 : 2]); img.px(x, y0 + 1, G[3]); img.px(x + 1, y0 + 1, G[2]); }
  for (let x = 3; x < 38; x += 9) { img.px(x, 1, I[5]); } return done(img);
}
// a wanted notice nailed to the board: a stained parchment, a sketched face, a seal
function wantedNotice() {
  const img = new Img(30, 38), sh = new Shape(30, 38); sh.poly([[2, 1], [27, 0], [28, 14], [26, 22], [28, 36], [3, 37], [1, 20], [3, 10]], 1);
  render(img, sh, { 1: flat(Z.gambeson, 3) }); for (let y = 1; y < 37; y++) { const x = 27; if (sh.get(x, y)) img.px(x, y, GB[2]); if (sh.get(2, y)) img.px(2, y, GB[2]); } for (let x = 3; x < 27; x++) { img.px(x, 36, GB[2]); img.px(x, 1, GB[4]); }
  for (let x = 6; x < 24; x++) { img.px(x, 4, Ea[2]); img.px(x, 5, x % 5 === 0 ? GB[3] : Ea[2]); } for (let x = 5; x < 25; x++) if (x % 7 !== 3) { img.px(x, 28, Ea[3]); img.px(x, 31, Ea[3]); }
  for (let y = 9; y < 23; y++) for (let x = 9; x < 21; x++) { const u = (x - 15) * (x - 15) / 36 + (y - 16) * (y - 16) / 49; if (u <= 1) img.px(x, y, u > 0.7 ? Ea[2] : x > 15 ? GB[2] : GB[3]); } for (const x of [12, 17]) { img.px(x, 14, Ea[0]); img.px(x + 1, 14, Ea[0]); } img.px(15, 17, Ea[2]); for (let x = 12; x < 19; x++) img.px(x, 20, Ea[2]);
  stamp(img, ['.cc.', 'cCCc', 'cCCc', '.cc.'], { c: CP[2], C: CP[3] }, 22, 31); img.px(4, 2, I[5]); img.px(25, 2, I[5]); return done(img);
}
// practice bows: two staved bows with blunted arrows in a canvas bag, hung from one peg
function practiceBows() {
  const img = new Img(36, 46), sh = new Shape(36, 46); sh.curve([[4, 3], [9, 22], [4, 43]], 1, 2); sh.curve([[13, 3], [18, 22], [13, 43]], 1, 2); sh.poly([[22, 12], [33, 12], [34, 40], [23, 42]], 2); sh.rect(24, 8, 8, 5, 3); sh.rect(1, 0, 30, 2, 3);
  render(img, sh, { 1: cyl(Wd, 4), 2: cylH(GB, 2, { tone: (x, y) => (y % 7 === 3 ? -1 : 0) }), 3: box(Wd, 3) });
  for (const x of [6, 15]) for (let y = 18; y < 28; y++) img.px(x + (x > 10 ? 3 : 4), y, Lt[y % 3 ? 3 : 2]); for (const x of [25, 28, 31]) { for (let y = 2; y < 9; y++) img.px(x, y, Wd[4]); img.px(x, 2, Rg[3]); img.px(x, 3, CP[2]); } for (let y = 12; y < 40; y += 6) for (let x = 24; x < 33; x++) img.px(x, y, GB[1]); img.px(28, 11, G[3]); img.px(28, 12, G[2]); return done(img);
}
// a hung pair of sandbags: the drill-yard bags, stitched and leaking
function sandbags() {
  const img = new Img(34, 46), sh = new Shape(34, 46); sh.rect(1, 0, 32, 3, 1); sh.ell(9, 29, 7, 13, 2); sh.ell(25, 29, 7, 13, 2);
  render(img, sh, { 1: box(Wd, 3), 2: cylH(GB, 2, { tone: (x, y) => (((x + y) % 9 === 0) ? -1 : 0) }) }); for (const x of [9, 25]) { cord(img, x, 2, x, 17, Rg, 2); img.px(x - 1, 17, Rg[3]); img.px(x + 1, 17, Rg[2]); for (let y = 20; y < 42; y += 7) for (let i = -5; i < 6; i++) if (img.a(x + i, y)) img.px(x + i, y, GB[1]); for (let y = 21; y < 40; y += 4) img.px(x + 2, y, GB[4]); }
  for (let y = 38; y < 45; y++) img.px(10, y, Hy[3]); img.px(9, 43, Hy[2]); img.px(11, 44, Hy[2]); return done(img);
}
// a cuirass on a hook: unfinished, hammer-marked, the armourer's chalk on its flank
function hungCuirass() {
  const img = new Img(32, 46), sh = new Shape(32, 46); sh.poly([[9, 10], [23, 10], [27, 16], [26, 34], [22, 42], [10, 42], [6, 34], [5, 16]], 1); sh.rect(12, 2, 8, 2, 2);
  render(img, sh, { 1: cyl(Hm, 3), 2: box(I, 3) }); chainV(img, 16, 0, 10); for (let x = 12; x < 21; x++) img.px(x, 10, DP[0]); for (let y = 12; y < 40; y++) { img.px(16, y, Hm[y % 11 === 3 ? 5 : 4]); img.px(13, y, Hm[2]); } for (let x = 7; x < 26; x++) if (img.a(x, 28)) img.px(x, 28, Hm[1]); stamp(img, ['x.x', '.x.', 'x.x'], { x: W[2] }, 19, 18); for (const [x, y] of [[10, 20], [21, 33], [11, 36]]) { img.px(x, y, Hm[1]); img.px(x + 1, y + 1, Hm[5]); } return done(img);
}
// maces and a flail on thongs from a bar
function maceHang() {
  const img = new Img(40, 42), sh = new Shape(40, 42); sh.rect(1, 6, 38, 3, 1);
  for (const [x, len] of [[8, 24], [20, 30], [32, 22]]) { sh.rect(x, 9, 2, len, 2); }
  sh.ell(9, 38, 5, 5, 3); sh.rect(19, 3, 4, 3, 1); sh.rect(18, 36, 5, 4, 3); sh.ell(33, 36, 4, 4, 3);
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Wd, 4), 3: ball(I, 3) }); cord(img, 21, 6, 21, 0, Rg, 2); for (const x of [9, 20, 32]) { img.px(x, 9, Lt[2]); img.px(x + 1, 9, Lt[3]); } for (const [x, y] of [[8, 36], [10, 40], [11, 37]]) img.px(x, y, I[5]);
  for (let k = 0; k < 6; k++) img.px(18 + k, 37 + (k % 3 === 0 ? 0 : 0), I[k % 2 ? 4 : 2]); for (const x of [32, 35, 30]) img.px(x, 33, I[5]); for (let y = 11; y < 33; y += 6) img.px(21, y, Lt[3]); return done(img);
}
// quivers hung from a bar by their straps, fletchings up, one nearly empty
function quiverBar() {
  const img = new Img(40, 44), sh = new Shape(40, 44); sh.rect(1, 6, 38, 3, 1);
  for (const [x, h] of [[6, 30], [17, 34], [28, 26]]) sh.poly([[x, 14], [x + 8, 14], [x + 7, 14 + h], [x + 1, 14 + h]], 2);
  render(img, sh, { 1: box(Wd, 3), 2: cylH(Lt, 3, { tone: (x, y) => (y % 9 === 5 ? -1 : 0) }) });
  for (const [x, n] of [[6, 5], [17, 6], [28, 2]]) { for (let k = 0; k < n; k++) { const ax = x + 1 + k * (n > 3 ? 1 : 3), top = 8 + (k * 3) % 5; for (let y = top; y < 16; y++) img.px(ax, y, Wd[4]); img.px(ax, top, k % 2 ? CP[3] : W[2]); img.px(ax + 1, top + 1, k % 2 ? CP[2] : W[1]); }
    cord(img, x + 1, 8, x + 3, 13, Lt, 2); for (let y = 20; y < 14 + (x === 17 ? 34 : x === 6 ? 30 : 26); y += 8) for (let i = 1; i < 7; i++) img.px(x + i, y, G[i > 4 ? 2 : 1]); }
  for (const x of [3, 36]) img.px(x, 7, I[5]); cord(img, 20, 6, 20, 0, Rg, 2); return done(img);
}
// bridles and reins hung from a bit-rack on a chain
function bridleRack() {
  const img = new Img(34, 46), sh = new Shape(34, 46); sh.rect(2, 8, 30, 3, 1); render(img, sh, { 1: box(I, 3) }); chainV(img, 17, 0, 8);
  for (const x of [8, 26]) { for (let y = 11; y < 40; y++) { img.px(x + Math.round(Math.sin(y / 7) * 1.5), y, Lt[y % 5 === 2 ? 2 : 3]); img.px(x + 1 + Math.round(Math.sin(y / 7) * 1.5), y, Lt[4]); }
    for (let a = 0; a < 6.3; a += 0.15) img.px(Math.round(x + 1 + Math.cos(a) * 4), Math.round(40 + Math.sin(a) * 3.5), I[a < 2 || a > 5.6 ? 5 : 3]); img.px(x - 4, 40, I[4]); img.px(x + 6, 40, I[4]); for (let y = 14; y < 20; y++) img.px(x - 2, y, Lt[2]); img.px(x + 1, 24, G[3]); }
  for (let k = 0; k < 14; k++) { img.px(10 + k, 12 + Math.round(Math.sin(k / 13 * Math.PI) * 7), Lt[k % 3 ? 3 : 2]); } return done(img);
}
export const REPLACE = {
  rivet_bucket: { k: 'mail_ring_tub', title: 'Tub of mail rings', at: 'floor', layer: 'front', paint: mailRingTub },
  rope_coil: { k: 'rope_coil', title: 'Coil of rope', at: 'floor', layer: 'front', paint: ropeCoil },
  flagon_cups: { k: 'oil_jars', title: 'Oil jars', at: 'floor', layer: 'front', paint: oilJars },
  bedroll: { k: 'tent_pegs', title: 'Tent pegs and mallet', at: 'floor', layer: 'front', paint: tentPegs },
  sentry_stool: { k: 'saddle_rack', title: 'Saddle rack', at: 'floor', paint: saddleRack },
  lantern_post: { k: 'brazier_tripod', title: 'Tripod brazier', at: 'floor', paint: brazierTripod },
  helm_pike: { k: 'bolt_crates', title: 'Stacked bolt crates', at: 'floor', paint: boltCrates },
  standard_pole: { k: 'pennant_stand', title: 'Pennant stand', at: 'floor', paint: pennantStand },
  tabard_rail: { k: 'horseshoe_wall', title: 'Horseshoe board', at: 'wall', paint: horseshoeWall },
  shield_rows: { k: 'bandage_shelf', title: 'Bandage shelf', at: 'wall', paint: bandageShelf },
  chain_hooks: { k: 'stirrup_hooks', title: 'Stirrups on hooks', at: 'wall', paint: stirrupHooks },
  wall_lantern: { k: 'wanted_notice', title: 'Wanted notice', at: 'wall', paint: wantedNotice },
  gauntlet_nail: { k: 'practice_bows', title: 'Practice bows', at: 'wall', paint: practiceBows },
  banner_pole: { k: 'sandbags', title: 'Hung drill sandbags', at: 'ceil', paint: sandbags },
  lantern_cage: { k: 'hung_cuirass', title: 'Cuirass on a hook', at: 'ceil', paint: hungCuirass },
  hung_shield: { k: 'quiver_bar', title: 'Quivers on a bar', at: 'ceil', paint: quiverBar },
  chain_swag: { k: 'bridle_rack', title: 'Hung bridles', at: 'ceil', paint: bridleRack },
  sallet_rack: { k: 'mace_hang', title: 'Maces on thongs', at: 'ceil', paint: maceHang },
};
