// Keep scenery, part E: low front-layer litter and the last floor pieces (office, hearth, hounds, water).
import { Img, Shape, render, stamp, chainV, cord, idx, E, Z, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, DP, BR, HL, GB, BN, BT, done, bx, cy, cH, ba, fl, rod, ln, ringF, cloth, bellS, bellMark, tassel, nail, hoop, block, rivets, beamH, postV, woven, turned, oak } from './_scenery_kit.mjs';

// a footstool covered in tapestry, gilt tassels at the corners, bun feet
function footstool() {
  const img = new Img(26, 14), sh = new Shape(26, 14);
  sh.poly([[2, 1], [24, 1], [25, 8], [1, 8]], 1); sh.rect(2, 9, 4, 5, 2); sh.rect(20, 9, 4, 5, 2);
  render(img, sh, { 1: cH(CP, 3, { tone: (x, y) => ((x + y) % 6 === 0 ? 1 : x % 8 === 3 ? -1 : 0) }), 2: bx(Wd, 3) });
  for (let x = 2; x < 25; x++) img.px(x, 8, G[x > 14 ? 3 : 2]); for (let x = 5; x < 22; x += 5) { img.px(x, 4, G[3]); img.px(x + 1, 3, G[2]); }
  tassel(img, 2, 8, G, 3); tassel(img, 23, 8, G, 3); return done(img);
}
// a three-legged stool with a dice cup, two dice and a leather purse on its seat
function diceStool() {
  const img = new Img(26, 26), sh = new Shape(26, 26);
  sh.rect(2, 13, 22, 3, 1); sh.line(5, 16, 3, 25, 2, 2); sh.line(20, 16, 22, 25, 2, 2); sh.rect(10, 16, 4, 9, 3);
  render(img, sh, { 1: bx(Wd, 4, { hi: 1 }), 2: bx(Wd, 3), 3: bx(Wd, 2) });
  const c = new Shape(26, 26); c.poly([[5, 4], [11, 4], [10, 13], [6, 13]], 1); render(img, c, { 1: cy(Lt, 3) }); img.hline(5, 10, 4, Lt[5]); img.hline(6, 10, 8, G[2]);
  for (const x of [14, 18]) { block(img, x, 10, 3, 3, W, 2, { hi: 1 }); img.px(x + 1, 11, DP[0]); }
  const p = new Shape(26, 26); p.ell(22, 10.5, 3, 2.6, 1); render(img, p, { 1: ba(Lt, 3) }); img.px(22, 8, G[3]); return done(img);
}
// a pair of riding boots set to dry by the hearth, one fallen over, spurs on the heels
function boots() {
  const img = new Img(34, 22), sh = new Shape(34, 22);
  sh.poly([[3, 2], [9, 2], [9, 14], [15, 15], [16, 20], [3, 20]], 1); sh.poly([[20, 21], [32, 21], [33, 15], [26, 13], [24, 6], [18, 8]], 1);
  render(img, sh, { 1: cH(BT, 3, { tone: (x, y) => (y > 17 ? -1 : 0) }) });
  img.hline(3, 9, 2, BT[5]); img.hline(3, 15, 19, BT[0]); img.hline(21, 31, 20, BT[0]); for (const [x, y] of [[2, 19], [33, 20]]) { img.px(x, y, S[3]); img.px(x + (x < 5 ? -1 : 1), y - 1, S[4]); }
  for (let y = 6; y < 13; y += 3) img.hline(4, 8, y, BT[1]); return done(img);
}
// a pierced iron foot-warmer with a wooden frame and a carrying loop; embers glow through the holes
function footWarmer() {
  const img = new Img(26, 22), sh = new Shape(26, 22);
  sh.rect(2, 7, 22, 13, 1); sh.rect(1, 19, 24, 3, 2); sh.curve([[3, 8], [13, 0], [23, 8]], 3, 1);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(Wd, 2), 3: cy(I, 4) });
  for (let y = 9; y < 18; y += 3) for (let x = 5; x < 22; x += 3) { img.px(x, y, E.flame[y === 12 ? 1 : 0]); img.px(x + 1, y, DP[0]); } rivets(img, [[3, 8]]); return done(img);
}
// a writing stand: a turned post with a sloped top holding an inkhorn, a quill pot, a sand-shaker and a sealed letter
function writingStand() {
  const img = new Img(28, 48), sh = new Shape(28, 48);
  sh.poly([[1, 13], [26, 9], [27, 13], [2, 17]], 1); sh.turn(14, [[17, 1.5], [20, 2.5], [22, 1.2], [42, 1.6], [44, 3.5], [46, 6], [48, 7]], 2);
  render(img, sh, { 1: bx(Wd, 4, { hi: 1 }), 2: cy(Wd, 3) });
  for (const x of [9, 11, 13]) rod(img, x, 5, x + 3, 10, W, 2, 1); img.px(12, 4, CP[3]); img.px(10, 5, CP[3]);
  for (let y = 7; y < 11; y++) for (let x = 17; x < 21; x++) img.px(x, y, DP[x > 18 ? 3 : 2]); img.hline(17, 20, 6, BN[3]);
  for (let x = 4; x < 9; x++) img.px(x, 12, GB[x > 6 ? 4 : 3]); img.px(6, 12, CP[3]); for (let y = 16; y < 20; y++) { img.px(3, y, Wd[2]); }
  return done(img);
}
// the Seneschal's rod of office stood in an iron socket: black wood, silver bands, a bronze bell-head
function rodStand() {
  const img = new Img(20, 56), sh = new Shape(20, 56);
  sh.rect(9, 12, 2, 38, 1); sh.rect(2, 50, 16, 4, 2); sh.rect(6, 47, 8, 3, 3);
  render(img, sh, { 1: cy(Wd, 1), 2: bx(I, 3, { hi: 1 }), 3: bx(I, 4) });
  for (const y of [16, 28, 40]) { img.hline(9, 10, y, S[3]); } for (let y = 12; y < 46; y++) img.px(10, y, Wd[2]);
  const b = new Shape(20, 56); b.turn(10, [[1, 1.5], [3, 3], [6, 4], [10, 5.5], [13, 6.5]], 1); render(img, b, { 1: cy(BR, 4) }); hoop(img, 12, 3, 17, BR, 6, 1); img.px(10, 14, I[3]); img.px(10, 15, I[4]); return done(img);
}
// a fire-screen: a tapestry panel on a pole stand with two splayed feet, the hunt in wool
function fireScreen() {
  const img = new Img(34, 54), sh = new Shape(34, 54);
  sh.rect(16, 6, 2, 44, 1); sh.line(17, 49, 5, 53, 2, 2); sh.line(17, 49, 29, 53, 2, 2); sh.rect(2, 8, 30, 2, 2); sh.rect(2, 8, 2, 28, 2); sh.rect(30, 8, 2, 28, 2); sh.rect(2, 34, 30, 2, 2);
  render(img, sh, { 1: cy(Wd, 3), 2: bx(Wd, 4, { hi: 1 }) });
  for (let y = 10; y < 34; y++) for (let x = 4; x < 30; x++) { const e = x < 6 || x > 27 || y < 12 || y > 31; let c = e ? CP[2 + (x > 15 ? 1 : 0)] : idx(Z.gambeson, 1 + ((x + y) % 7 === 0 ? 1 : 0)); img.px(x, y, c); }
  const a = new Shape(34, 54); a.ell(17, 22, 5, 3, 1); a.line(12, 24, 11, 29, 1, 1); a.line(22, 24, 23, 29, 1, 1); a.ell(23, 18, 2, 1.6, 1); a.line(23, 17, 25, 13, 1, 1); a.line(22, 17, 21, 14, 1, 1); render(img, a, { 1: fl(BR, 3) }); img.px(14, 16, GS_()); ;
  ringF(img, 17, 5, 2.5, Wd, 4, 1); return done(img);
}
const GS_ = () => E.grass[3];
// a post and ring where a mastiff is tethered: oak post bound in iron, a ring, a length of chain trailing to the floor
function houndPost() {
  const img = new Img(34, 38), sh = new Shape(34, 38);
  sh.rect(11, 2, 7, 32, 1); sh.rect(7, 33, 15, 4, 2);
  render(img, sh, { 1: cy(Wd, 3, { tone: (x, y) => ((y + (x > 14 ? 4 : 0)) % 9 === 5 ? -1 : 0) }), 2: bx(St, 4, { hi: 1 }) });
  hoop(img, 6, 11, 18, I, 3, 2); hoop(img, 26, 11, 18, I, 3, 2); ringF(img, 19, 17, 3.4, I, 4, 1); nail(img, 13, 17);
  for (let i = 0; i < 9; i++) { const x = 21 + Math.round(i * 1.2), y = 19 + Math.round(Math.sin(i / 8 * 3) * 3) + i; if (y < 36) { img.px(x, y, I[i % 2 ? 4 : 3]); img.px(x + 1, y, I[2]); } }
  for (let x = 24; x < 33; x++) img.px(x, 36, I[x % 2 ? 4 : 2]); return done(img);
}
// a water yoke with two oak pails, leaning on the wall, ropes tied to the ends
function yokePails() {
  const img = new Img(40, 56), sh = new Shape(40, 56);
  sh.line(20, 2, 8, 50, 1, 3); render(img, sh, { 1: cy(Wd, 4) });
  for (const [x, y0] of [[1, 30], [23, 34]]) { const p = new Shape(40, 56); p.poly([[x, y0], [x + 14, y0], [x + 12, y0 + 20], [x + 2, y0 + 20]], 1); render(img, p, { 1: cy(Wd, 3, { tone: (xx) => ((xx - x) % 4 === 0 ? -1 : 0) }) }); hoop(img, y0 + 4, x + 1, x + 13, I, 3, 1); hoop(img, y0 + 15, x + 2, x + 12, I, 3, 1); for (let xx = x + 1; xx < x + 13; xx++) img.px(xx, y0 + 1, WA_[xx % 3]); cord(img, x + 1, y0 - 2, x + 7, y0 - 14 + (x > 10 ? 4 : 0), Rg, 2); }
  return done(img);
}
const WA_ = [E.water[3], E.water[2], E.water[3]];
// a small side-table with a carved roast fowl on a pewter dish, knife and fork laid by
function roastTable() {
  const img = new Img(34, 52), sh = new Shape(34, 52);
  sh.rect(1, 17, 32, 3, 1); sh.rect(3, 20, 3, 30, 2); sh.rect(28, 20, 3, 30, 2); sh.rect(5, 38, 24, 2, 2);
  render(img, sh, { 1: bx(Wd, 4, { hi: 1 }), 2: bx(Wd, 3) });
  const d = new Shape(34, 52); d.ell(15, 16, 11, 1.6, 1); d.ell(14, 12, 7, 4.5, 2); d.ell(23, 9, 2.4, 2.2, 2); d.poly([[6, 10], [3, 13], [7, 14]], 2); render(img, d, { 1: ba(S, 3), 2: ba(Z.rust, 3) });
  img.hline(9, 18, 10, Z.rust[4]); img.px(11, 13, Z.rust[1]); img.px(16, 14, Z.rust[1]); rod(img, 27, 15, 31, 12, S, 3, 1); img.px(26, 15, Wd[3]); return done(img);
}
export const ITEMS = [
  { k: 'footstool', title: 'Tapestry footstool', at: 'floor', layer: 'front', paint: footstool },
  { k: 'dice_stool', title: 'Stool with dice, cup and purse', at: 'floor', layer: 'front', paint: diceStool },
  { k: 'hearth_boots', title: 'Boots drying', at: 'floor', layer: 'front', paint: boots },
  { k: 'foot_warmer', title: 'Foot-warmer', at: 'floor', layer: 'front', paint: footWarmer },
  { k: 'writing_stand', title: 'Writing stand', at: 'floor', paint: writingStand },
  { k: 'rod_stand', title: 'Seneschal\'s rod in its socket', at: 'floor', paint: rodStand },
  { k: 'fire_screen', title: 'Tapestry fire-screen', at: 'floor', paint: fireScreen },
  { k: 'hound_post', title: 'Mastiff post and chain', at: 'floor', paint: houndPost },
  { k: 'yoke_pails', title: 'Yoke and pails', at: 'floor', paint: yokePails },
  { k: 'roast_table', title: 'Side table with a roast fowl', at: 'floor', paint: roastTable },
];
