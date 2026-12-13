// Armoury scenery, floor props III: the war-room, the guardroom and the vault.
import { Img, Shape, render, stamp, sphere, chainV, cord, planks, bellG, idx, hash, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, WA, DP, BR, Rp, Hy, Pl, OL, done, box, cyl, cylH, ball, flat, mk, mail, pole, studs } from './_scenery_kit.mjs';

// a map table: a plan of the marches, counters for the companies, a candle-end
function mapTable() {
  const img = new Img(50, 30), sh = new Shape(50, 30); sh.rect(0, 10, 50, 4, 1); sh.rect(3, 14, 4, 16, 1); sh.rect(43, 14, 4, 16, 1); sh.rect(6, 24, 38, 2, 1); sh.poly([[5, 10], [45, 10], [47, 6], [8, 6]], 2);
  render(img, sh, { 1: box(Wd, 3), 2: box(E.hall, 4, { hi: 1, rt: 0 }) });
  for (let x = 10; x < 44; x++) img.px(x, 7, E.hall[3]); for (const [x0, y, x1] of [[10, 8, 22], [26, 7, 40]]) for (let x = x0; x < x1; x++) img.px(x, y, x % 7 < 3 ? E.hall[3] : E.hall[5]);
  for (let x = 16; x < 30; x++) img.px(x, 8 + (x > 22 ? 0 : 0), E.water[3]); img.px(14, 7, CP[3]); img.px(15, 7, CP[3]); img.px(15, 8, CP[2]);
  for (const [x, c] of [[12, CP], [20, CP], [34, E.sky], [38, E.sky]]) { img.px(x, 8, idx(c, c === CP ? 3 : 5)); img.px(x + 1, 8, idx(c, c === CP ? 2 : 4)); img.px(x, 9, idx(c, 1)); img.px(x + 1, 9, idx(c, 1)); }
  img.px(43, 5, W[2]); img.px(43, 4, W[1]); img.px(43, 3, W[2]); img.px(44, 3, W[1]); img.px(43, 2, Wd[1]);
  for (const x of [4, 43]) for (let y = 11; y < 14; y++) img.px(x, y, I[3]); return { img: done(img), flames: [[43, 2]] };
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
// an hourglass on a stone plinth, a dark sand-line running down
function hourglass() {
  const img = new Img(18, 40), sh = new Shape(18, 40); sh.rect(3, 29, 12, 10, 1); sh.rect(2, 37, 14, 3, 1); sh.rect(2, 4, 14, 2, 2); sh.rect(2, 24, 14, 2, 2); sh.rect(3, 6, 2, 18, 2); sh.rect(13, 6, 2, 18, 2); sh.rect(2, 26, 14, 3, 1);
  render(img, sh, { 1: box(St, 4), 2: box(BR, 4) });
  const pts = [[6, 8], [5, 11], [8, 14], [9, 15], [8, 17], [5, 21], [5, 23]];
  for (let y = 6; y < 24; y++) { const hw = y < 15 ? Math.round(4 - (y - 6) * 0.45) : Math.round(0.3 + (y - 15) * 0.5); for (let x = 9 - Math.max(hw, 0) - 1; x <= 9 + Math.max(hw, 0); x++) if (!sh.get(x, y)) { const edge = x === 9 - Math.max(hw, 0) - 1 || x === 9 + Math.max(hw, 0); img.px(x, y, edge ? E.glass[x > 9 ? 3 : 1] : (y < 12 && y > 8) || y > 19 ? G[x > 9 ? 4 : 3] : E.glass[0]); } }
  img.px(9, 16, G[3]); img.px(9, 17, G[2]); img.px(9, 18, G[3]); for (let y = 30; y < 38; y += 3) for (let x = 3; x < 15; x++) if (x % 5 !== 0) img.px(x, y, St[3]);
  for (let y = 3; y > 0; y--) img.px(9, y, BR[5]); return done(img);
}
// a keg of greek fire, pitch-black and sealed with wax, an iron ladle hooked on its rim
function greekFire() {
  const img = new Img(26, 32), sh = new Shape(26, 32); sh.turn(11, [[8, 8], [14, 10], [22, 11], [29, 10], [30, 9]], 1); sh.rect(19, 3, 2, 8, 2); sh.ell(20, 3, 3, 2, 3); sh.rect(17, 4, 2, 5, 2);
  render(img, sh, { 1: cyl(Ea, 2, { tone: (x) => (x % 5 === 3 ? -1 : 0) }), 2: box(I, 3), 3: ball(I, 3) });
  for (const y of [11, 15, 23, 27]) for (let x = 0; x < 26; x++) if (sh.get(x, y) === 1) img.px(x, y, I[x > 14 ? 3 : 1]); stamp(img, ['WWW', 'WwW', '.w.'], { W: CP[3], w: CP[2] }, 10, 17); for (let x = 5; x < 18; x++) img.px(x, 8, x > 12 ? FL[2] : FL[1]); for (let x = 5; x < 17; x++) img.px(x, 9, Ea[0]);
  for (let y = 12; y < 28; y += 6) img.px(15, y, FL[1]); return done(img);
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
