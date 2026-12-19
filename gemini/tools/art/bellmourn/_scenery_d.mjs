// Bellmourn scenery D (wall 1..20): shop boards, horseshoe, lantern bracket, downpipe, plaque, sill box, shutters, sundial, hoist, ties,
// tool rack, bell pull, notice, hooks, cresset, vine, grille, street stone, bee boles.
//  shears_board 46x28 | loaf_board 40x30 | horseshoe 14x14 | bracket_lantern 30x38 | downpipe_head 16x68 | bell_plaque 26x34 | sill_box 46x28
//  shutter_window 54x46 | wall_sundial 30x30 | hay_hoist 58x46 | tie_plates 16x46 | tool_rack 48x50 | bell_pull 16x56 | sealed_notice 24x30
//  coat_hooks 46x40 | wall_cresset 26x36 | wall_vine 36x70 | cellar_grille 30x34 | street_stone 38x18 | bee_boles 36x32
import { Img, Shape, render, idx, hash, cylTone, E, PL, ST, DP, WD, BK, I, FL, GR, LF, EA, CP, WX, BZ, MB, GL, SK, done, mk, bx, cy, cH, ba, slab, boards, band, strap, barrel, wicker, sack, ball, rod, pole, ln, lantern, bracket, curl, bell, cloth } from './_scenery_kit.mjs';

const nail = (img, x, y) => { img.px(x, y, I[5]); img.px(x + 1, y + 1, I[1]); };

function shearsBoard() { const w = 46, h = 28, img = new Img(w, h);
  slab(img, 0, 0, w, h, WD, 2, { hi: 1 });
  for (let j = 3; j < h - 3; j++) for (let x = 3; x < w - 3; x++) img.px(x, j, GL[j < 5 ? 3 : (x > w - 6 ? 3 : 2)]);
  for (let x = 3; x < w - 3; x++) { img.px(x, 3, GL[4]); img.px(x, h - 4, GL[1]); }
  // the shears: two blades crossed with bows at the handles
  const blade1 = [[14, 22], [32, 6]], blade2 = [[14, 6], [32, 22]];
  img.line(14, 22, 32, 6, MB[6]); img.line(15, 22, 33, 6, MB[4]); img.line(14, 6, 32, 22, MB[7]); img.line(15, 6, 33, 22, MB[5]);
  for (const [cx, cy0] of [[11, 7], [11, 21], [36, 7], [36, 21]]) for (let a = 0; a < 14; a++) { const an = a / 14 * Math.PI * 2; img.px(Math.round(cx + Math.cos(an) * 3), Math.round(cy0 + Math.sin(an) * 3), MB[an > -1.5 && an < 0.4 ? 7 : 5]); }
  img.px(23, 14, I[1]); img.px(24, 14, I[3]); img.px(23, 15, I[3]);
  nail(img, 1, 1); nail(img, w - 3, 1); nail(img, 1, h - 3); nail(img, w - 3, h - 3);
  return done(img); }

function loafBoard() { const w = 40, h = 30, img = new Img(w, h);
  slab(img, 0, 0, w, h, WD, 2, { hi: 1 });
  for (let j = 3; j < h - 3; j++) for (let x = 3; x < w - 3; x++) img.px(x, j, GR[j < 5 ? 3 : 2]);
  for (let x = 3; x < w - 3; x++) { img.px(x, 3, GR[4]); }
  // a cob loaf with slashes, a wheat ear to the right
  for (let j = 0; j < 12; j++) { const hw = 11 * Math.sqrt(1 - ((j - 12) / 12.5) ** 2); for (let x = Math.round(17 - hw); x < Math.round(17 + hw); x++) { const u = (x - (17 - hw)) / (2 * hw); img.px(x, 8 + j, WD[(j < 3 ? 5 : j < 7 ? 4 : 3) + (u > 0.75 ? 0 : 0)]); } }
  for (const x of [11, 15, 19, 23]) { img.px(x, 11, WD[2]); img.px(x + 1, 12, WD[2]); img.px(x + 2, 13, WD[2]); }
  for (let y = 6; y < 24; y++) img.px(32, y, E.bronze[5]);
  for (let k = 0; k < 5; k++) { img.px(31, 8 + k * 3, E.bronze[6]); img.px(33, 8 + k * 3 + 1, E.bronze[5]); img.px(30, 7 + k * 3, E.bronze[5]); img.px(34, 8 + k * 3, E.bronze[4]); }
  nail(img, 1, 1); nail(img, w - 3, 1); nail(img, 1, h - 3); nail(img, w - 3, h - 3);
  return done(img); }

function horseshoe() { const w = 14, h = 14, img = new Img(w, h);
  for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) { const d = Math.hypot(x + 0.5 - 7, y + 0.5 - 6.5); if (d < 4 || d > 6.6) continue; if (y < 6 && Math.abs(x + 0.5 - 7) < 3.5) { } const lit = ((x + 0.5 - 7) - (y + 0.5 - 6.5)) > 0; if (y > 9 && Math.abs(x + 0.5 - 7) < 4.5 && false) continue; img.px(x, y, I[lit ? 5 : 3]); }
  for (let y = 0; y < 7; y++) for (let x = 5; x < 9; x++) img.px(x, y, 0);
  for (const [x, y] of [[2, 4], [11, 4], [1, 7], [12, 7], [3, 10], [10, 10]]) img.px(x, y, I[1]);
  for (let y = 0; y < 5; y++) { img.px(2, y, 0); }
  return done(img); }

function bracketLantern() { const w = 30, h = 38, img = new Img(w, h);
  // a backplate, a curling arm out to the right, the lantern hung from a short chain
  for (let y = 2; y < 24; y++) for (let x = 1; x < 6; x++) img.px(x, y, I[x === 1 ? 2 : x > 3 ? 5 : 3]);
  nail(img, 3, 4); nail(img, 3, 19);
  for (let x = 5; x < 26; x++) { img.px(x, 6, I[5]); img.px(x, 7, I[3]); }
  for (let k = 0; k < 10; k++) { img.px(5 + Math.round(k * 1.4), 22 - k, I[4]); img.px(6 + Math.round(k * 1.4), 22 - k, I[2]); }
  curl(img, 24, 6);
  for (let y = 8; y < 12; y++) { img.px(19, y, I[3]); img.px(20, y + (y % 2), I[4]); }
  const f = lantern(img, 19, 12, 9, 15);
  return { img: done(img), flames: [f] }; }

function downpipeHead() { const w = 16, h = 68, img = new Img(w, h);
  // a square hopper head with a stamped band, the round pipe, two ears and a swan-neck at the foot
  for (let j = 0; j < 12; j++) for (let x = 1; x < 15; x++) { const t = j < 2 ? 5 : j === 11 ? 1 : x > 11 ? 4 : x < 3 ? 2 : 3; img.px(x, j, I[t]); }
  for (let x = 3; x < 13; x++) { img.px(x, 4, I[1]); img.px(x, 8, I[1]); } for (let y = 4; y < 9; y++) { img.px(3, y, I[1]); img.px(12, y, I[1]); } img.px(8, 6, E.bronze[5]);
  for (let j = 12; j < 16; j++) for (let x = 4 + (j - 12) * 0.5; x < 12 - (j - 12) * 0.5; x++) img.px(Math.round(x), j, I[j < 13 ? 4 : 3]);
  for (let y = 16; y < 58; y++) { img.px(6, y, I[2]); img.px(7, y, I[3]); img.px(8, y, I[4]); img.px(9, y, I[5]); }
  for (const y of [22, 40]) { for (let x = 4; x < 12; x++) { img.px(x, y, I[5]); img.px(x, y + 1, I[1]); } nail(img, 2, y); nail(img, 12, y); }
  for (let k = 0; k < 8; k++) { img.px(6 + Math.round(k * 0.7), 58 + k, I[3]); img.px(7 + Math.round(k * 0.7), 58 + k, I[4]); img.px(8 + Math.round(k * 0.7), 58 + k, I[5]); img.px(9 + Math.round(k * 0.7), 58 + k, I[3]); }
  for (let y = 62; y < 68; y++) for (let x = 10; x < 14; x++) img.px(x, y, I[x > 12 ? 5 : 3]);
  for (let y = 18; y < 55; y += 9) img.px(10, y, E.glass[3]);
  return done(img); }

function bellPlaque() { const w = 26, h = 34, img = new Img(w, h);
  for (let j = 0; j < h; j++) { const hw = j < 2 ? 11.5 : j < 4 ? 12.5 : 13; for (let x = Math.round(13 - hw); x < Math.round(13 + hw); x++) { const u = (x - (13 - hw)) / (2 * hw); let t = 4 + (u > 0.8 ? 1 : u < 0.12 ? -1 : 0) + (j < 2 ? 1 : 0) - (j === h - 1 ? 1 : 0); img.px(x, j, idx(ST, t)); } }
  for (let y = 3; y < h - 3; y++) for (let x = 4; x < w - 4; x++) { const edge = x === 4 || y === 3 || x === w - 5 || y === h - 4; img.px(x, y, edge ? ST[x === w - 5 || y === 3 ? 6 : 2] : ST[3]); }
  for (let x = 1; x < 25; x++) { img.px(x, 2, ST[6]); img.px(x, 3 - 0, x > 4 && x < 21 ? ST[6] : ST[4]); }
  bell(img, 13, 8, 12, 14, ST, 6);
  for (let y = 22; y < 26; y++) for (let x = 11; x < 16; x++) if (hash(x, y, 1) > 2) img.px(x, y, ST[2]);
  for (let x = 9; x < 18; x++) img.px(x, 23, ST[2]); for (let x = 8; x < 19; x++) img.px(x, 27, ST[6]); for (let x = 8; x < 19; x++) img.px(x, 28, ST[2]);
  img.px(13, 22, ST[7]); img.px(13, 24, ST[7]);
  return done(img); }

function sillBox() { const w = 46, h = 28, img = new Img(w, h);
  // blooms and trailing leaves over a plank box on two brackets above a stone sill
  const blooms = [[8, 4, GL, 4], [14, 3, MB, 6], [20, 5, GL, 3], [26, 3, MB, 5], [32, 4, E.gold, 3], [38, 5, GL, 4], [11, 7, MB, 5], [30, 7, GL, 4]];
  for (let x = 4; x < 42; x += 3) for (let y = 7; y < 13; y++) if (hash(x, 3, 2) > 0.2) img.px(x + (y % 2), y, GR[3 + (y < 9 ? 1 : 0)]);
  for (const [x, y, R, b] of blooms) { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) img.px(x + dx, y + dy, R[b + (dx > 0 ? 1 : 0)]); img.px(x, y, R[Math.min(R.length - 1, b + 1)]); }
  for (let x = 3; x < 43; x++) { img.px(x, 13, GR[4]); img.px(x, 12, GR[3]); }
  for (let j = 0; j < 8; j++) for (let x = 2; x < 44; x++) { let t = 3 + (j === 0 ? 2 : j === 7 ? -1 : 0) + (x === 43 ? 1 : 0); if (j === 3) t -= 1; img.px(x, 14 + j, idx(WD, t)); }
  for (const x of [8, 35]) for (let k = 0; k < 5; k++) { img.px(x + k * 0, 22 + k, I[3]); img.px(x + 1, 22 + k, I[4]); } for (const x of [8, 35]) for (let k = 0; k < 4; k++) img.px(x - k, 22 + k, I[2]);
  slab(img, 0, 23, 46, 5, ST, 4); for (let x = 0; x < 46; x++) img.px(x, 23, ST[6]);
  for (const x of [10, 22, 37]) { img.px(x, 19, GR[3]); img.px(x + 1, 21, GR[2]); }
  return done(img); }

function shutterWindow() { const w = 54, h = 46, img = new Img(w, h);
  // a small dark window between two open shutters hinged at its jambs, planked, with a diamond cut-out and strap hinges
  slab(img, 17, 2, 20, 42, WD, 2, { hi: 1 }); for (let j = 5; j < 41; j++) for (let x = 20; x < 34; x++) img.px(x, j, GL[(j < 9 ? 1 : 0) + (x > 29 ? 1 : 0) + (j > 40 ? 0 : 0)]);
  for (let y = 5; y < 41; y++) { img.px(26, y, WD[2]); img.px(27, y, WD[3]); } for (let x = 20; x < 34; x++) { img.px(x, 22, WD[2]); img.px(x, 23, WD[3]); }
  for (let x = 20; x < 34; x++) { img.px(x, 5, GL[3]); } for (let x = 20; x < 34; x += 5) img.px(x + 1, 12, GL[2]);
  slab(img, 14, 42, 26, 4, ST, 4); for (let x = 14; x < 40; x++) img.px(x, 42, ST[6]);
  const shut = (x0, hinge) => { for (let j = 0; j < 42; j++) for (let i = 0; i < 14; i++) { const plank = Math.floor(i / 4.7); let t = (plank % 2 ? 2 : 3) + (i % 5 === 4 ? -1 : 0) + (j === 0 ? 1 : 0); img.px(x0 + i, 2 + j, idx(GR, t)); }
    for (const y of [8, 32]) for (let i = 0; i < 14; i++) { img.px(x0 + i, y, I[i > 9 ? 5 : 3]); img.px(x0 + i, y + 1, I[1]); }
    for (let y = 4; y < 40; y++) { img.px(x0, y, GR[1]); img.px(x0 + 13, y, GR[4]); }
    for (let y = 16; y < 24; y++) { const d = Math.abs(y - 20); for (let i = 0; i < 4 - d; i++) img.px(x0 + 5 + i, y, DP[1]); for (let i = 0; i < 4 - d; i++) img.px(x0 + 5 - i, y, DP[1]); }
    nail(img, hinge ? x0 + 11 : x0 + 1, 9); nail(img, hinge ? x0 + 11 : x0 + 1, 33); };
  shut(1, true); shut(39, false);
  return done(img); }

function wallSundial() { const w = 30, h = 30, img = new Img(w, h);
  slab(img, 1, 1, 28, 28, ST, 4); for (let x = 1; x < 29; x++) { img.px(x, 1, ST[6]); img.px(x, 28, ST[2]); }
  // half-circle dial with hour lines from a hub, a skewed iron gnomon
  const cx = 15, cy0 = 18;
  for (let a = 0; a < 40; a++) { const an = Math.PI + a / 39 * Math.PI; img.px(Math.round(cx + Math.cos(an) * 11), Math.round(cy0 + Math.sin(an) * 11), ST[7]); img.px(Math.round(cx + Math.cos(an) * 10), Math.round(cy0 + Math.sin(an) * 10), ST[2]); }
  for (let k = 0; k <= 8; k++) { const an = Math.PI + k / 8 * Math.PI; for (let r = 5; r <= 9; r++) img.px(Math.round(cx + Math.cos(an) * r), Math.round(cy0 + Math.sin(an) * r), k % 2 ? ST[2] : ST[1]); }
  for (let x = 2; x < 28; x++) img.px(x, cy0, ST[2]);
  for (let k = 0; k < 11; k++) { img.px(cx + Math.round(k * 0.2), cy0 - k, I[5]); img.px(cx + 1 + Math.round(k * 0.2), cy0 - k, I[2]); }
  img.px(cx, cy0 + 1, I[4]); img.px(cx + 1, cy0 + 1, I[3]);
  for (const [x, y] of [[3, 3], [26, 3], [3, 26], [26, 26]]) nail(img, x, y);
  for (let x = 6; x < 25; x += 2) img.px(x, 24, ST[3]);
  return done(img); }

function hayHoist() { const w = 58, h = 46, img = new Img(w, h);
  // a stout beam running out from the wall at the top, a diagonal stay below, a pulley block, a rope and a hook
  for (let x = 0; x < 54; x++) { img.px(x, 4, WD[5]); img.px(x, 5, WD[4]); img.px(x, 6, WD[3]); img.px(x, 7, WD[2]); img.px(x, 8, WD[1]); }
  for (let x = 51; x < 54; x++) for (let y = 4; y < 9; y++) img.px(x, y, WD[5]);
  for (let k = 0; k < 26; k++) { img.px(2 + Math.round(k * 1.6), 36 - k, WD[3]); img.px(3 + Math.round(k * 1.6), 36 - k, WD[5]); img.px(2 + Math.round(k * 1.6), 37 - k, WD[2]); }
  for (let y = 0; y < 16; y++) for (let x = 0; x < 4; x++) img.px(x, 30 + y, WD[x === 0 ? 2 : x > 2 ? 5 : 3]);
  for (let y = 4; y < 24; y++) for (let x = 0; x < 3; x++) img.px(x, y, WD[x === 0 ? 2 : 4]);
  for (let y = 9; y < 16; y++) { img.px(44, y, I[3]); img.px(45, y, I[5]); }
  for (let a = 0; a < 20; a++) { const an = a / 20 * Math.PI * 2; img.px(Math.round(45 + Math.cos(an) * 4), Math.round(20 + Math.sin(an) * 4), I[Math.cos(an) - Math.sin(an) > 0 ? 5 : 3]); }
  img.px(45, 20, I[4]); img.px(44, 20, I[2]);
  for (let y = 24; y < 36; y++) { img.px(41, y, WD[(y >> 1) % 2 ? 3 : 4]); } for (let y = 21; y < 40; y++) img.px(49, y, WD[(y >> 1) % 2 ? 4 : 3]);
  for (let k = 0; k < 6; k++) { img.px(49 + (k > 3 ? 1 : 0), 40 + k, I[4]); } img.px(48, 45, I[5]); img.px(47, 44, I[4]); img.px(48, 44, I[3]);
  for (let k = 0; k < 5; k++) { img.px(41 + (k > 2 ? 0 : 0), 36 + k, I[3]); } img.px(40, 41, I[5]); img.px(42, 41, I[4]);
  return done(img); }

function tiePlates() { const w = 16, h = 46, img = new Img(w, h);
  // a star plate, an S-shaped tie plate, a round washer with a cross: wrought iron
  const cx = 8;
  for (let a = 0; a < 8; a++) { const an = a * Math.PI / 4; for (let r = 0; r < 7; r++) { const x = Math.round(cx + Math.cos(an) * r), y = Math.round(7 + Math.sin(an) * r); img.px(x, y, I[Math.cos(an) - Math.sin(an) > 0 ? 5 : 3]); if (a % 2 === 0 && r > 2) img.px(x + (Math.abs(Math.cos(an)) < 0.5 ? 1 : 0), y + (Math.abs(Math.sin(an)) < 0.5 ? 1 : 0), I[3]); } }
  for (let y = 5; y < 10; y++) for (let x = 6; x < 11; x++) img.px(x, y, I[x - y > 1 ? 5 : 4]); img.px(8, 7, I[1]);
  for (let k = 0; k < 14; k++) { const x = Math.round(cx + Math.sin(k / 13 * Math.PI * 2) * 3.5); for (let i = 0; i < 3; i++) img.px(x + i - 1, 17 + k, I[i === 2 ? 5 : i === 0 ? 2 : 3]); } for (const y of [17, 30]) for (let x = 5; x < 12; x++) img.px(x, y, I[5]); nail(img, 7, 15); nail(img, 7, 31);
  for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) { const d = Math.hypot(x - 5.5, y - 5.5); if (d > 6 || d < 4.4) continue; img.px(2 + x, 34 + y, I[((x - 5.5) - (y - 5.5)) > 0 ? 5 : 3]); }
  for (let k = -5; k <= 5; k++) { img.px(8 + k, 39, I[4]); img.px(8, 39 + k, I[4]); }
  return done(img); }

function toolRack() { const w = 48, h = 50, img = new Img(w, h);
  // a rail with pegs and three tools hung the careful way, their edges turned to the wall: a spade by its D-grip with its blade flat
  // to the boards, a rake by its head with the tines pointing into the wall, a hoe by its neck with the blade into the wall
  for (let x = 0; x < 48; x++) { img.px(x, 4, WD[5]); img.px(x, 5, WD[4]); img.px(x, 6, WD[3]); img.px(x, 7, WD[2]); }
  nail(img, 2, 5); nail(img, 44, 5);
  // spade: a D-grip over its peg, the shaft, the blade's face flat on the wall (lit from the upper left, its right edge in shade)
  for (let j = 0; j < 6; j++) for (let x = 7; x < 14; x++) { const ring = x === 7 || x === 13 || j === 5; if (ring) img.px(x, 8 + j, WD[x === 7 ? 5 : 3]); }
  for (let x = 8; x < 13; x++) img.px(x, 8, WD[5]);
  for (let y = 14; y < 36; y++) { img.px(9, y, WD[5]); img.px(10, y, WD[4]); img.px(11, y, WD[2]); }
  for (let x = 8; x < 13; x++) { img.px(x, 34, I[4]); img.px(x, 35, I[2]); }
  for (let j = 0; j < 12; j++) { const hw = 6 - (j > 8 ? j - 8 : 0); for (let x = 10 - hw; x < 10 + hw; x++) img.px(x, 36 + j, I[x < 7 ? 5 : x < 12 ? 4 : 3]); }
  // rake: the head bar rests on two pegs, the tines run back into the wall (only their dark roots show under the bar), the handle hangs
  for (let x = 15; x < 30; x++) { img.px(x, 9, I[5]); img.px(x, 10, I[4]); img.px(x, 11, I[2]); }
  for (let x = 16; x < 30; x += 3) { img.px(x, 12, I[1]); img.px(x + 1, 12, I[1]); }
  for (let y = 11; y < 44; y++) { img.px(21, y, WD[5]); img.px(22, y, WD[4]); img.px(23, y, WD[2]); }
  for (const x of [21, 22, 23]) img.px(x, 44, WD[1]);
  // hoe: hooked over its peg by the swan neck, the blade turned edge-on into the wall (a dark sliver with a lit top), the handle hangs
  for (let y = 9; y < 16; y++) { img.px(37, y, I[y === 9 ? 5 : 3]); img.px(38, y, I[y === 9 ? 4 : 1]); }
  for (let k = 0; k < 4; k++) { img.px(34 + k, 8 + (k > 1 ? 0 : 1), I[4]); img.px(34 + k, 9 + (k > 1 ? 0 : 1), I[2]); }
  for (let y = 10; y < 42; y++) { img.px(34, y, WD[5]); img.px(35, y, WD[4]); img.px(36, y, WD[2]); }
  for (const x of [34, 35, 36]) img.px(x, 42, WD[1]);
  // the pegs
  for (const x of [10, 16, 28, 35]) { img.px(x, 8, I[5]); }
  return done(img); }

function bellPull() { const w = 16, h = 56, img = new Img(w, h);
  // a small bell on a curl at the top, a wire down the wall in two staples, and a turned handle at the foot
  for (let x = 3; x < 13; x++) { img.px(x, 6, I[5]); img.px(x, 7, I[3]); } curl(img, 12, 5);
  bell(img, 6, 8, 9, 9, BZ, 4);
  for (let y = 18; y < 46; y++) { img.px(7, y, I[3]); img.px(8, y, I[5]); } for (const y of [24, 36]) { nail(img, 5, y); img.px(6, y, I[4]); img.px(9, y, I[4]); }
  for (let y = 46; y < 49; y++) { img.px(7, y, WD[3]); img.px(8, y, WD[5]); }
  for (let j = 0; j < 7; j++) { const hw = j < 2 ? 2 : j < 5 ? 4 : 3; for (let x = 8 - hw; x < 8 + hw; x++) img.px(x, 49 + j, BZ[j < 2 ? 5 : x > 8 ? 5 : x > 6 ? 4 : 2]); }
  return done(img); }

function sealedNotice() { const w = 24, h = 30, img = new Img(w, h);
  for (let j = 0; j < 22; j++) for (let x = 2; x < 22; x++) { let t = j === 0 ? 7 : 6 - (x > 17 ? 0 : 0) - (j > 19 ? 1 : 0); if (x === 2) t -= 1; img.px(x, 2 + j, MB[Math.min(7, t)]); }
  for (const y of [6, 8, 10, 14, 16, 18]) for (let x = 5; x < 19 - ((y * 7) % 5); x++) img.px(x, y, ST[3]);
  for (let x = 5; x < 14; x++) { img.px(x, 4, ST[2]); } for (let y = 12; y < 13; y++) for (let x = 5; x < 10; x++) img.px(x, y, ST[2]);
  nail(img, 3, 3); nail(img, 19, 3);
  // a seal on a ribbon: oxblood wax, a thin ribbon
  for (let y = 23; y < 26; y++) img.px(11, y, GL[3]); for (let y = 23; y < 27; y++) img.px(13, y, GL[2]);
  for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { const d = Math.hypot(x - 2.5, y - 2.5); if (d < 3) img.px(9 + x, 24 + y, CP[d < 1.4 ? 3 : (x - y > 0 ? 4 : 2)]); }
  return done(img); }

function coatHooks() { const w = 46, h = 40, img = new Img(w, h);
  // a hat on the first hook, a shawl over the second, a bare third, and a basket on the fourth
  for (let x = 0; x < 46; x++) { img.px(x, 2, WD[5]); img.px(x, 3, WD[4]); img.px(x, 4, WD[3]); img.px(x, 5, WD[1]); }
  nail(img, 2, 3); nail(img, 42, 3);
  for (const x of [6, 17, 28, 39]) { for (let k = 0; k < 4; k++) { img.px(x, 6 + k, I[4]); } img.px(x - 1, 10, I[3]); img.px(x - 2, 9, I[3]); img.px(x - 2, 8, I[4]); }
  // cap with a brim
  for (let j = 0; j < 5; j++) for (let x = 3 + (j < 3 ? 1 : 0); x < 12 - (j < 3 ? 1 : 0); x++) img.px(x, 11 + j, GL[(j < 2 ? 2 : 1) + (x > 8 ? 1 : 0)]); for (let x = 2; x < 14; x++) img.px(x, 16, GL[1]);
  // shawl: wool in oxblood and cream bands hanging in two folds
  for (let j = 0; j < 22; j++) for (let x = 14; x < 26; x++) { const fold = x < 19 ? 0 : 1; if (j > 15 + fold * 3 + (x % 3 === 0 ? 1 : 0)) continue; const band = (j % 8 < 2) ? 6 : 0; img.px(x, 8 + j, band ? MB[5 - (x > 21 ? 0 : 1)] : CP[1 + (x > 21 ? 2 : x > 17 ? 1 : 0) - (j > 17 ? 0 : 0)]); }
  // a basket on the last hook by its handle
  for (let k = 0; k < 9; k++) { img.px(36 + k, 11 - Math.round(Math.sin(k / 8 * Math.PI) * 3) + 0, WD[4]); }
  for (let j = 0; j < 8; j++) for (let x = 35 + (j > 5 ? 1 : 0); x < 45 - (j > 5 ? 1 : 0); x++) { const c = j % 3, wv = (x + (j / 3 | 0) * 2) % 4; img.px(x, 13 + j, WD[3 + (c === 0 ? 1 : c === 2 ? -1 : 0) + (wv < 2 ? 0 : -1)]); }
  return done(img); }

function wallCresset() { const w = 26, h = 36, img = new Img(w, h);
  // backplate, arm, and a cage basket of bars holding live coals; lit by the game's flame
  for (let y = 8; y < 34; y++) for (let x = 1; x < 6; x++) img.px(x, y, I[x === 1 ? 2 : x > 3 ? 5 : 3]);
  nail(img, 3, 10); nail(img, 3, 29);
  for (let x = 5; x < 14; x++) { img.px(x, 26, I[5]); img.px(x, 27, I[3]); } for (let k = 0; k < 9; k++) { img.px(5 + k, 32 - k, I[3]); img.px(6 + k, 32 - k, I[4]); }
  for (let j = 0; j < 14; j++) { const t = j / 14, hw = 8 - t * 3; for (let x = Math.round(16 - hw); x < Math.round(16 + hw); x++) { const bar = (x - Math.round(16 - hw)) % 3 === 0 || x === Math.round(16 + hw) - 1; if (j < 3) img.px(x, 12 + j, bar ? I[5] : 0); else img.px(x, 12 + j, bar ? I[x > 16 ? 5 : 3] : (j < 12 ? DP[j < 6 ? 1 : 2] : 0)); } }
  for (let x = 9; x < 24; x++) { img.px(x, 12, I[5]); img.px(x, 13, I[3]); }
  for (let x = 12; x < 21; x++) { img.px(x, 25, I[2]); img.px(x, 26, I[1]); }
  for (let x = 10; x < 23; x++) { const d = Math.abs(x - 16); img.px(x, 14, FL[d < 3 ? 3 : d < 5 ? 2 : 1]); } for (let x = 11; x < 22; x++) img.px(x, 15, FL[(x + 1) % 3 === 0 ? 1 : 2]);
  for (let x = 12; x < 21; x++) img.px(x, 16, FL[1]);
  for (let j = 0; j < 8; j++) { const hw = 3.5 * Math.sin(Math.min(1, (8 - j) / 6) * Math.PI * 0.6) + 0.5; for (let x = Math.round(16 - hw); x <= Math.round(16 + hw); x++) { if (j < 3 + 0 && j < 0) continue; img.px(x, 13 - j + 1 - 1, FL[Math.abs(x - 16) < 1 && j < 5 ? 4 : Math.abs(x - 16) < 2 ? 3 : 2]); } }
  return { img: done(img), flames: [[16, 6]] }; }

function wallVine() { const w = 36, h = 70, img = new Img(w, h);
  // a lattice of laths nailed to the wall: diagonals both ways
  for (let k = 0; k < 8; k++) { for (let t = 0; t < 70; t++) { const x1 = 2 + k * 8 + Math.round(t * 0.5), x2 = 34 - k * 8 - Math.round(t * 0.5) + 0; if (x1 >= 4 && x1 < 34) { img.px(x1, t, WD[3]); } if (x2 >= 2 && x2 < 32) img.px(x2, t, WD[4]); } }
  for (const x of [3, 30]) for (let y = 0; y < 70; y++) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[5]); img.px(x + 2, y, WD[2]); }
  // the vine: a woody stem looping up, leaves in clusters of three on stalks
  let px0 = 17; for (let y = 69; y >= 2; y--) { const x = Math.round(17 + Math.sin(y * 0.16) * 6 + (y < 30 ? (30 - y) * 0.08 : 0)); img.px(x, y, BK[4]); img.px(x + 1, y, BK[3]); }
  for (let k = 0; k < 18; k++) { const y = 4 + k * 3.6, x = Math.round(17 + Math.sin(y * 0.16) * 6 + (y < 30 ? (30 - y) * 0.08 : 0)) + (k % 2 ? 4 : -3), s = k % 2 ? 1 : -1;
    for (const [dx, dy, b] of [[0, 0, 4], [s * 2, -1, 3], [s * -1, -2, 4], [s * 3, 1, 3], [0, 2, 3]]) { for (const [ex, ey] of [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0]]) img.px(x + dx + ex, Math.round(y) + dy + ey, GR[b + (ex > 0 && ey === 0 ? 1 : 0)]); } }
  for (let k = 0; k < 18; k += 3) { const y = 6 + k * 3.6; img.px(Math.round(17 + Math.sin(y * 0.16) * 6) + 5, Math.round(y) + 1, LF[3]); }
  return done(img); }

function cellarGrille() { const w = 30, h = 34, img = new Img(w, h);
  slab(img, 0, 0, 30, 34, ST, 4); for (let j = 0; j < 4; j++) for (let x = 0; x < 30; x++) img.px(x, j, ST[j === 0 ? 6 : 5]);
  for (let j = 7; j < 27; j++) for (let x = 6; x < 24; x++) img.px(x, j, DP[j < 12 ? 1 : 0]);
  for (let x = 5; x < 25; x++) { img.px(x, 6, ST[7]); img.px(x, 27, ST[2]); } for (let y = 7; y < 27; y++) { img.px(5, y, ST[2]); img.px(24, y, ST[6]); }
  for (const x of [9, 13, 17, 21]) for (let y = 6; y < 28; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[5]); img.px(x - 1, y, I[1]); }
  for (let x = 6; x < 24; x++) { img.px(x, 16, I[3]); img.px(x, 17, I[1]); } img.px(8, 15, I[5]);
  for (let x = 0; x < 30; x++) { img.px(x, 30, ST[3]); img.px(x, 31, ST[2]); img.px(x, 33, ST[1]); } slab(img, 1, 28, 28, 6, ST, 5);
  for (let x = 4; x < 26; x += 6) for (let y = 29; y < 33; y++) img.px(x, y, ST[2]);
  for (let x = 3; x < 12; x++) if (img.a(x, 33)) img.px(x, 33, GR[2]);
  return done(img); }

function streetStone() { const w = 38, h = 18, img = new Img(w, h);
  slab(img, 0, 0, 38, 18, ST, 5, { hi: 1 }); for (let x = 0; x < 38; x++) { img.px(x, 0, ST[7]); img.px(x, 17, ST[2]); }
  for (let x = 2; x < 36; x++) { img.px(x, 2, ST[3]); img.px(x, 15, ST[7]); } for (let y = 2; y < 16; y++) { img.px(2, y, ST[3]); img.px(35, y, ST[7]); }
  // incised letters as chunky strokes: BELL ST in blocks
  const L = { B: ['1110', '1001', '1110', '1001', '1110'], E: ['1111', '1000', '1110', '1000', '1111'], L: ['1000', '1000', '1000', '1000', '1111'], S: ['0111', '1000', '0110', '0001', '1110'], T: ['1111', '0110', '0110', '0110', '0110'] };
  let x0 = 5; for (const ch of 'BELL') { const g = L[ch]; for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) if (g[j][i] === '1') img.px(x0 + i, 6 + j, ST[1]); x0 += 5; }
  x0 += 1; for (const ch of 'ST') { const g = L[ch]; for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) if (g[j][i] === '1') img.px(x0 + i, 6 + j, ST[1]); x0 += 5; }
  return done(img); }

function beeBoles() { const w = 36, h = 32, img = new Img(w, h);
  // a wall face with two arched niches and a straw skep in each, a little shelf of stone below
  slab(img, 0, 0, 36, 32, ST, 4, { hi: 1 });
  for (let k = 0; k < 4; k++) for (let x = (k % 2) * 5; x < 36; x += 10) img.px(x, 6 + k * 8, ST[2]);
  for (const cx of [10, 26]) { for (let j = 3; j < 26; j++) { const hw = j < 11 ? 7 * Math.sqrt(Math.max(0, 1 - ((11 - j) / 8) ** 2)) : 7; if (hw < 0.5) continue; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) img.px(x, j, DP[j < 8 ? 2 : 1]); }
    // the skep: a coiled straw dome with bound bands and a hole at the bottom
    for (let j = 0; j < 14; j++) { const hw = 6.2 * Math.sqrt(Math.max(0, 1 - ((14 - j) / 14.5) ** 2)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - (cx - hw)) / (2 * hw), band = j % 3 === 0; img.px(x, 10 + j, WD[(band ? 3 : 4) + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) + (j < 3 ? 1 : 0)]); } }
    for (let x = cx - 1; x < cx + 2; x++) img.px(x, 23, DP[0]);
    for (let x = cx - 8; x < cx + 8; x++) { img.px(x, 26, ST[6]); img.px(x, 27, ST[5]); img.px(x, 28, ST[2]); }
    for (let j = 3; j < 26; j++) { const hw = j < 11 ? 7 * Math.sqrt(Math.max(0, 1 - ((11 - j) / 8) ** 2)) : 7; if (hw < 0.5) continue; img.px(Math.round(cx - hw) - 1, j, ST[1]); img.px(Math.round(cx + hw), j, ST[6]); }
    for (let x = cx - 3; x < cx + 3; x++) img.px(x, 2, ST[7]); }
  return done(img); }

export const ITEMS = [
  { k: 'shears_board', title: 'Tailor\'s painted board: blue field, white shears, nailed flat to the wall', at: 'wall', paint: shearsBoard },
  { k: 'loaf_board', title: 'Baker\'s painted board: green field, cob loaf and wheat ear', at: 'wall', paint: loafBoard },
  { k: 'horseshoe', title: 'Horseshoe nailed up, heels up, to keep the luck in', at: 'wall', paint: horseshoe },
  { k: 'bracket_lantern', title: 'Scrolled iron wall bracket with a hung glass lantern, lit', at: 'wall', paint: bracketLantern },
  { k: 'downpipe_head', title: 'Cast-iron hopper head and downpipe, two clips, swan-neck foot', at: 'wall', paint: downpipeHead },
  { k: 'bell_plaque', title: 'Arched stone plaque with a carved bell: the town\'s mark', at: 'wall', paint: bellPlaque },
  { k: 'sill_box', title: 'Plank flower box on iron brackets above a stone sill', at: 'wall', paint: sillBox },
  { k: 'shutter_window', title: 'Small dark window between two open green planked shutters', at: 'wall', paint: shutterWindow },
  { k: 'wall_sundial', title: 'Stone wall sundial: half dial, hour lines, iron gnomon', at: 'wall', paint: wallSundial },
  { k: 'hay_hoist', title: 'Loft hoist: projecting beam, stay, pulley, rope and hook', at: 'wall', paint: hayHoist },
  { k: 'tie_plates', title: 'Three wrought-iron wall ties: star, S-plate and washer with cross', at: 'wall', paint: tiePlates },
  { k: 'tool_rack', title: 'Rail of pegs hung with spade, rake, hoe, their edges turned to the wall', at: 'wall', paint: toolRack },
  { k: 'bell_pull', title: 'Iron bell wire in staples, small bronze bell above, turned handle below', at: 'wall', paint: bellPull },
  { k: 'sealed_notice', title: 'Pinned parchment notice with a ribboned wax seal', at: 'wall', paint: sealedNotice },
  { k: 'coat_hooks', title: 'Hook rail with a cap, a banded shawl and a basket', at: 'wall', paint: coatHooks },
  { k: 'wall_cresset', title: 'Iron fire-basket on a wall bracket, glowing coals, lit', at: 'wall', paint: wallCresset },
  { k: 'wall_vine', title: 'Wooden lath trellis with a grape vine climbing it', at: 'wall', paint: wallVine },
  { k: 'cellar_grille', title: 'Stone cellar light with four iron bars and a worn sill', at: 'wall', paint: cellarGrille },
  { k: 'street_stone', title: 'Carved street-name stone: BELL ST', at: 'wall', paint: streetStone },
  { k: 'bee_boles', title: 'Wall with two arched bee boles holding straw skeps', at: 'wall', paint: beeBoles },
];
