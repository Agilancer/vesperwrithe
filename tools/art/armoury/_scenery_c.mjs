// Armoury scenery, floor props III: the war-room, the guardroom and the vault.
import { Img, Shape, render, stamp, sphere, chainV, cord, planks, bellG, idx, hash, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, WA, DP, BR, Rp, Hy, Pl, OL, done, box, cyl, cylH, ball, flat, mk, mail, pole, studs, GB, Bn, HI } from './_scenery_kit.mjs';

// a map table at belt height (its top 35 px off the floor): a plan of the marches, counters for the companies, lead weights on the corners
function mapTable() {
  const img = new Img(56, 40), sh = new Shape(56, 40);
  sh.rect(1, 5, 54, 4, 1); sh.rect(3, 9, 50, 3, 1); sh.rect(4, 12, 4, 28, 1); sh.rect(48, 12, 4, 28, 1); sh.rect(8, 31, 40, 2, 1); sh.poly([[3, 5], [53, 5], [55, 1], [6, 1]], 2);
  render(img, sh, { 1: box(Wd, 3), 2: flat(GB, 3) });
  for (let x = 7; x < 55; x++) img.px(x, 1, GB[4]);                                                          // the far edge of the sheet, lit
  for (let x = 5; x < 28; x++) img.px(x, 2, x % 6 < 4 ? Ea[3] : GB[2]); for (let x = 30; x < 50; x++) img.px(x, 3, x % 7 < 4 ? Ea[3] : GB[2]);      // roads and borders inked in
  for (let x = 14; x < 36; x++) img.px(x, 3 + (x > 26 ? 0 : 0), WA[3]); for (let x = 12; x < 16; x++) img.px(x, 4, WA[3]);                                  // a river
  for (const [x, c, b2] of [[11, CP, 2], [19, CP, 2], [33, E.sky, 4], [41, E.sky, 4], [46, Z.rag, 3]]) { img.px(x, 3, idx(c, b2 + 1)); img.px(x + 1, 3, idx(c, b2 + 1)); img.px(x, 4, idx(c, b2 - 1)); img.px(x + 1, 4, idx(c, b2 - 1)); img.px(x + 2, 4, idx(c, b2 - 1)); img.px(x + 2, 3, idx(c, b2)); }   // counters: blocks of men
  for (const x of [8, 51]) { sphere(img, x, 3, 1.9, I, 3); }                                                 // a lead weight on each near corner
  for (const x of [5, 50]) for (let y = 6; y < 9; y++) img.px(x, y, I[3]);                                    // iron corner straps
  for (let x = 5; x < 51; x++) img.px(x, 12, Wd[1]);
  return img && done(img);
}
// a company roll-board on an easel: pegs for each man, names in tallies
function rollBoard() {
  const img = new Img(30, 46), sh = new Shape(30, 46); sh.rect(5, 2, 20, 28, 1); sh.line(6, 30, 2, 45, 2, 2); sh.line(24, 30, 28, 45, 2, 2); sh.line(15, 30, 15, 45, 2, 2); sh.rect(3, 29, 24, 2, 2); sh.rect(5, 2, 20, 3, 3);
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 3), 3: box(CP, 2) });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const x = 8 + c * 4, y = 8 + r * 6; img.px(x, y, I[4]); if ((r * 5 + c * 3) % 4 !== 0) { img.px(x, y + 1, Rg[3]); img.px(x + 1, y + 1, Rg[2]); img.px(x, y + 2, Rg[2]); } }
  for (let x = 7; x < 24; x++) img.px(x, 3, G[x % 4 ? 3 : 2]); for (let r = 0; r < 3; r++) for (let x = 7; x < 24; x++) img.px(x, 12 + r * 6 - 1, Wd[1]); return done(img);
}
// a lantern on a post, a hook-cage with a candle in it; the flame is the game's
function lanternPost() {
  const img = new Img(20, 50), sh = new Shape(20, 50); sh.rect(8, 16, 3, 32, 1); sh.rect(5, 47, 9, 3, 2); sh.rect(9, 2, 8, 2, 1); sh.rect(15, 2, 2, 5, 1); sh.rect(4, 14, 12, 2, 2); sh.rect(5, 6, 1, 8, 2); sh.rect(14, 6, 1, 8, 2); sh.poly([[4, 3], [15, 3], [13, 0], [6, 0]], 2); sh.rect(8, 8, 3, 6, 4);
  render(img, sh, { 1: box(I, 3), 2: box(I, 4), 4: box(W, 1) });
  for (let y = 5; y < 14; y++) for (let x = 6; x < 14; x++) if (!sh.get(x, y)) img.px(x, y, x > 9 && y < 12 ? E.hall[2] : E.hall[1]); for (let y = 8; y < 14; y++) { img.px(8, y, W[1]); img.px(9, y, W[2]); img.px(10, y, W[2]); } img.px(9, 7, I[1]);
  for (const y of [24, 36]) img.px(7, y, I[2]), img.px(11, y, I[5]); return { img: done(img), flames: [[9, 7]] };
}
// a wicker cage of messenger pigeons on a stand
function pigeonCage() {
  const img = new Img(30, 42), sh = new Shape(30, 42); sh.rect(2, 4, 26, 24, 1); sh.rect(1, 2, 28, 3, 2); sh.rect(1, 27, 28, 3, 2); sh.rect(4, 30, 3, 12, 2); sh.rect(23, 30, 3, 12, 2); sh.rect(5, 38, 20, 2, 2); sh.poly([[3, 2], [15, 0], [27, 2]], 2);
  render(img, sh, { 1: flat(DP, 2), 2: box(Wd, 3) });
  for (let x = 4; x < 28; x += 3) for (let y = 5; y < 27; y++) img.px(x, y, I[x > 14 ? 4 : 3]);
  for (const [cx, cy] of [[9, 20], [19, 16], [23, 22]]) { for (let y = -3; y < 4; y++) for (let x = -4; x < 5; x++) { const u = x * x / 20 + y * y / 10; if (u <= 1) img.px(cx + x, cy + y, idx(HP.shirt, u > 0.6 ? 0 : x > 0 && y < 0 ? 2 : 1)); } img.px(cx + 4, cy - 2, HP.shirt[2]); img.px(cx + 5, cy - 2, G[3]); img.px(cx + 3, cy - 2, DP[0]); for (let i = -3; i < 0; i++) img.px(cx + i, cy + 1, HP.shirt[0]); }
  for (let x = 3; x < 27; x++) { img.px(x, 26, Hy[x % 5 ? 2 : 3]); } return done(img);
}
// a sentry's stool with a dice-board on a crate, a cup and dice
function sentryStool() {
  const img = new Img(34, 28), sh = new Shape(34, 28); sh.ell(9, 14, 7, 2, 1); sh.rect(3, 15, 2, 12, 1); sh.rect(14, 15, 2, 12, 1); sh.rect(5, 22, 9, 1, 1); sh.rect(19, 12, 14, 15, 2); sh.rect(19, 12, 14, 3, 3);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 2), 3: box(Wd, 4) });
  for (let y = 15; y < 27; y += 4) for (let x = 20; x < 33; x++) if (x % 5) img.px(x, y, Wd[1]); for (let x = 20; x < 33; x++) img.px(x, 13, x % 3 ? E.hall[3] : CP[2]);
  stamp(img, ['xx', 'XX'], { x: HP.shirt[2], X: HP.shirt[1] }, 21, 10); img.px(21, 11, DP[0]); img.px(24, 11, HP.shirt[3]); img.px(24, 10, HP.shirt[2]); img.px(25, 10, CP[3]); img.px(26, 11, HP.shirt[2]); img.px(28, 9, Lt[4]);
  for (let y = 6; y < 10; y++) for (let x = 28; x < 32; x++) img.px(x, y, idx(Lt, x === 31 ? 4 : 3)); for (let x = 28; x < 32; x++) img.px(x, 6, Lt[5]); return done(img);
}
// a war drum on a frame, hide head, red lacing, two sticks across it
function warDrum() {
  const img = new Img(30, 32), sh = new Shape(30, 32); sh.line(3, 31, 9, 18, 1, 2); sh.line(26, 31, 20, 18, 1, 2); sh.rect(7, 28, 16, 2, 1); sh.ell(15, 10, 11, 4, 2); sh.rect(4, 10, 22, 10, 3); sh.ell(15, 20, 11, 4, 3);
  render(img, sh, { 1: box(Wd, 3), 2: ball(Z.gambeson, 2), 3: cyl(Wd, 4, { tone: (x) => (x % 6 === 1 ? -1 : 0) }) });
  for (let y = 11; y < 21; y++) for (let x = 5; x < 26; x++) if (sh.get(x, y) === 3 && (x + y) % 6 === 0) img.px(x, y, CP[(x > 15) ? 3 : 2]);
  for (const x of [5, 8, 11, 14, 17, 20, 23, 25]) { img.px(x, 10, I[x > 15 ? 4 : 3]); img.px(x, 20, I[3]); }
  for (let i = 0; i < 12; i++) { img.px(8 + i, 11 - Math.floor(i / 6), Wd[i > 8 ? 5 : 4]); img.px(17 - i + 3, 12 - (i % 3 === 0 ? 0 : 0), Wd[3]); } return done(img);
}
// a locked strongbox: banded iron, a great padlock, a bell on the lid
function strongbox() {
  const img = new Img(34, 24), sh = new Shape(34, 24); sh.rect(1, 8, 32, 15, 1); sh.poly([[1, 8], [3, 2], [31, 2], [33, 8]], 2); sh.rect(1, 22, 32, 2, 3);
  render(img, sh, { 1: box(Wd, 2), 2: box(Wd, 3), 3: box(I, 2) });
  for (const x of [5, 12, 21, 28]) for (let y = 2; y < 23; y++) img.px(x, y, y < 8 ? I[x > 14 ? 4 : 3] : I[x > 14 ? 3 : 2]); for (let x = 1; x < 33; x++) img.px(x, 8, I[x > 20 ? 4 : 3]);
  for (const x of [5, 12, 21, 28]) for (const y of [4, 11, 18]) img.px(x + 1, y, I[5]); stamp(img, ['.ii.', 'i..i', 'GGGG', 'GgGg', 'GGGG', 'GKGg'], { i: I[4], G: G[3], g: G[2], K: DP[0] }, 15, 7);
  for (let x = 4; x < 30; x += 5) img.px(x, 20, Wd[1]); return done(img);
}
// an hourglass on a stone plinth: iron posts, dull brass plates, glass bulbs and a thread of dull sand
function hourglass() {
  const img = new Img(18, 40), sh = new Shape(18, 40); sh.rect(3, 30, 12, 9, 1); sh.rect(2, 37, 14, 3, 1); sh.rect(2, 4, 14, 3, 2); sh.rect(2, 24, 14, 3, 2); sh.rect(3, 7, 2, 17, 3); sh.rect(13, 7, 2, 17, 3); sh.rect(2, 27, 14, 3, 4); sh.rect(7, 1, 4, 3, 2);
  render(img, sh, { 1: box(St, 4), 2: box(BR, 3, { hi: 1 }), 3: box(HI, 3), 4: box(I, 3) });
  for (let y = 7; y < 24; y++) { const hw = y < 15 ? Math.round(4 - (y - 7) * 0.45) : Math.round(0.3 + (y - 15) * 0.5); const c = 9, h2 = Math.max(hw, 0);
    for (let x = c - h2 - 1; x <= c + h2; x++) if (!sh.get(x, y)) { const edge = x === c - h2 - 1 || x === c + h2; img.px(x, y, edge ? E.glass[x > c ? 3 : 1] : ((y > 9 && y < 13) || y > 20) ? Hy[x > c ? 4 : 3] : E.glass[0]); } }
  img.px(9, 15, Hy[3]); img.px(9, 16, Hy[3]); img.px(9, 17, Hy[2]); img.px(9, 18, Hy[3]);                                   // the thread of sand
  for (let y = 31; y < 37; y += 3) for (let x = 4; x < 15; x++) if (x % 5 !== 0) img.px(x, y, St[3]);
  for (const x of [3, 14]) { img.px(x, 5, BR[5]); img.px(x, 25, BR[5]); }
  return done(img);
}
// a keg of greek fire, tar-black and sealed with wax, chalked with a warning cross, an iron ladle hooked on its rim
function greekFire() {
  const img = new Img(26, 32), sh = new Shape(26, 32); sh.turn(11, [[8, 8], [14, 10], [22, 11], [29, 10], [30, 9]], 1); sh.rect(19, 3, 2, 8, 2); sh.ell(20, 3, 3, 2, 3); sh.rect(17, 4, 2, 5, 2);
  render(img, sh, { 1: cyl(Ea, 2, { tone: (x) => (x % 5 === 3 ? -1 : 0) }), 2: box(I, 3), 3: ball(I, 3) });
  for (const y of [11, 15, 23, 27]) for (let x = 0; x < 26; x++) if (sh.get(x, y) === 1) img.px(x, y, I[x > 14 ? 3 : 1]);
  for (let x = 5; x < 18; x++) img.px(x, 8, Ea[x > 12 ? 4 : 3]); for (let x = 5; x < 17; x++) img.px(x, 9, Ea[0]);                                                      // the head, a dull lit rim
  stamp(img, ['WWW', 'WwW', '.w.'], { W: E.wax[1], w: E.wax[0] }, 10, 9);                                                                                          // the wax-sealed bung
  for (let k = 0; k < 4; k++) { img.px(7 + k, 17 + k, Bn[1]); img.px(14 - k, 17 + k, Bn[1]); }                                                                    // a chalked cross
  for (let y = 12; y < 20; y++) img.px(9, y, E.deep[0]); img.px(9, 20, E.deep[1]);                                                                                // a run of pitch from the bung
  return done(img);
}
export const ITEMS = [
  { k: 'map_table', title: 'War-room map table', at: 'floor', paint: mapTable },
  { k: 'roll_board', title: 'Company roll-board', at: 'floor', paint: rollBoard },
  { k: 'lantern_post', title: 'Lantern on a post', at: 'floor', paint: lanternPost },
  { k: 'pigeon_cage', title: 'Messenger pigeons', at: 'floor', paint: pigeonCage },
  { k: 'sentry_stool', title: 'Sentry stool and dice-board', at: 'floor', paint: sentryStool },
  { k: 'war_drum', title: 'War drum', at: 'floor', paint: warDrum },
  { k: 'strongbox', title: 'Locked strongbox', at: 'floor', paint: strongbox },
  { k: 'greek_fire', title: 'Keg of greek fire', at: 'floor', paint: greekFire },
  { k: 'hourglass_plinth', title: 'Hourglass on a plinth', at: 'floor', paint: hourglass },
];
