// Cinder scenery D: ash, bench, flue, hoist, ruin, lamp and ladder, floor pieces 31 to 40.
//  sc_f_ash_barrow    a tub barrow with a central wheel and rear legs, ash heaped | sc_f_ash_sacks  grey ash sacks, two leaning and one down, a spilled drift
//  sc_f_vice_bench    a smith's oak bench (top 36) with a leg vice and bar stock  | sc_f_flue_run    a smoke box, tee, collars and a cowl: a flue run 64 high
//  sc_f_hoist_post    a 72 post with an iron-braced jib, a pulley block and a chain ending in a hook at ~58 near the post
//  sc_f_rubble_heap   a rubble heap with a fallen brick course and loose bricks     | sc_f_burnt_chair_table  the charred remains of a chair and a table
//  sc_f_lamp_post     a cast-iron fluted lamp post with a scroll arm and caged lantern, flame at ~98 (flames)
//  sc_f_slag_glass    a standing lump of fused slag glass on clinker rubble, dull violet-black | sc_f_ladder  a ladder leant on a brick stub of a buttress (100)
import { mk, item, box, cylV, cylH, bar, rod, rim, bricks, heap, rust, soot, sack, wheel, crate, hook, chainDrop, link, cage, drift, charPlanks, oak,
  H, idx, cl, DP, EA, BK, I, WD, ST, HL, FL, CP, SK, WT, MS, CL } from './_scenery_kit.mjs';

const ash = [BK[1], BK[2], BK[3], BK[4], ST[3], ST[4]];

export const ashBarrow = () => mk(70, 40, (img) => {
  // a deep box, straight-sided, a big iron-tyred wheel under its middle, two legs behind, handles out to the right
  heap(img, 16, 14, 32, 10, ash, 2, { cs: 5, seed: 71, softTop: true });
  oak(img, 10, 12, 44, 15, 3, { bw: 5, seed: 9 }); for (let j = 0; j < 15; j++) { img.px(10, 12 + j, WD[1]); img.px(53, 12 + j, WD[2]); } for (let i = 0; i < 44; i++) { img.px(10 + i, 12, WD[5]); img.px(10 + i, 26, WD[1]); }
  bar(img, 9, 11, 46, 2, 4); for (const x of [16, 44]) bar(img, x, 12, 3, 16, 3);
  wheel(img, 32, 30, 9, { n: 8, R: WD, b: 3, rt: 2 });
  rod(img, 54, 20, 68, 14, WD, 3, 3); rod(img, 54, 26, 66, 20, WD, 2, 3);
  rod(img, 48, 27, 46, 39, WD, 2, 3); rod(img, 60, 17, 60, 39, WD, 2, 3); box(img, 44, 38, 20, 2, I, 2);
  rust(img, 22, 14, 6); return []; });

export const ashSacks = () => mk(60, 38, (img) => {
  drift(img, 2, 38, 56, 6, { peak: 0.55 });
  sack(img, 14, 36, 20, 24, BK, 3); sack(img, 34, 36, 20, 23, BK, 3, { tie: BK[1] });
  // one sack lying down on its side, bulging mouth to the right
  for (let j = 0; j < 12; j++) { const hw = 14 * Math.sin(((j + 0.8) / 12.8) * Math.PI) ** 0.6; for (let x = Math.round(46 - hw); x < Math.round(46 + hw); x++) { const u = (x - (46 - hw)) / (2 * hw); img.px(x, 26 + j, idx(BK, 3 + (j < 2 ? 1 : 0) + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j > 9 ? 1 : 0))); } }
  return []; });

const viceBench = () => mk(64, 54, (img) => {
  // legs, stretcher, planked top (36), bar stock and a pair of swages on it, a leg vice on the right front leg
  for (const x of [4, 52]) { cylV(img, x, 12, 6, 42, WD, 2, { grain: true, seed: x }); } bar(img, 4, 46, 54, 3, 2, WD); box(img, 3, 52, 8, 2, WD, 1); box(img, 51, 52, 8, 2, WD, 1);
  for (let j = 0; j < 6; j++) for (let i = 0; i < 60; i++) img.px(2 + i, 12 + j, WD[cl(4 - (j > 4 ? 2 : j > 3 ? 1 : 0) - (i % 15 === 14 ? 1 : 0) + (j === 0 ? 1 : 0), 0, 5)]);
  for (let i = 2; i < 62; i++) img.px(i, 11, WD[5]); for (const x of [10, 24, 36]) { img.px(x, 14, WD[1]); img.px(x + 1, 14, WD[1]); img.px(x + 2, 15, WD[1]); }
  // the vice: a fixed jaw on the bench edge, a long leg to the floor, a screw and a handle
  box(img, 48, 3, 8, 9, I, 3, { hi: 1 }); box(img, 57, 4, 4, 8, I, 2, { hi: 1 }); bar(img, 50, 6, 11, 2, 4); rod(img, 61, 7, 63, 5, I, 4, 2);
  bar(img, 55, 18, 3, 28, 3); bar(img, 53, 44, 7, 3, 2);
  // bar stock lying on the top and a heavy hand clamp
  for (let i = 0; i < 18; i++) { img.px(8 + i, 9, I[4]); img.px(8 + i, 10, I[2]); } for (let i = 0; i < 12; i++) { img.px(12 + i, 7, I[3]); img.px(12 + i, 8, I[1]); }
  box(img, 30, 7, 8, 4, I, 3, { hi: 1 }); box(img, 38, 8, 5, 3, I, 2, { hi: 1 });
  return []; });

const flueRun = () => mk(36, 66, (img) => {
  // a cast smoke box (a clean-out door), a pipe with collars, a tee with a capped branch, an open top under a cowl
  box(img, 6, 48, 20, 18, I, 2, { hi: 1 }); for (let j = 50; j < 64; j += 6) bar(img, 6, j, 20, 1, 3); box(img, 10, 52, 9, 9, DP, 1, { hi: 1 }); img.px(18, 56, I[5]); img.px(18, 57, I[3]); rim(img, 6, 48, 20, 18);
  cylV(img, 12, 14, 8, 36, I, 3); for (const y of [20, 34, 46]) bar(img, 11, y, 10, 2, 4);
  cylH(img, 20, 26, 11, 7, I, 3); bar(img, 30, 24, 3, 11, 4); rust(img, 14, 36, 6);
  // cowl: a cone on three stays over the open top
  for (let j = 0; j < 7; j++) { const hw = 3 + j * 1.1, x0 = Math.round(16 - hw), x1 = Math.round(16 + hw); for (let x = x0; x < x1; x++) img.px(x, 1 + j, I[cl(2 + (x > 16 ? 2 : 0) + (j === 0 ? 2 : 0) - (j > 5 ? 1 : 0), 0, 5)]); }
  for (const x of [13, 19]) bar(img, x, 8, 2, 6, 3); img.px(14, 14, DP[0]);
  return []; });

const hoistPost = () => mk(44, 90, (img) => {
  cylV(img, 8, 4, 9, 86, BK, 2, { grain: true, seed: 5 }); for (const y of [16, 44, 70]) bar(img, 7, y, 11, 2, 3); box(img, 5, 86, 15, 4, BK, 2, { hi: 1 });
  // the jib: an oak arm out to the right at the head, braced; a spoked pulley wheel at its end, a chain down over it to an iron bucket resting on the floor
  box(img, 12, 3, 26, 5, WD, 2, { hi: 2 }); rod(img, 15, 24, 33, 8, I, 3, 2); bar(img, 36, 1, 5, 3, 4); bar(img, 32, 8, 2, 6, 3); bar(img, 42, 8, 2, 6, 3);
  for (let j = 0; j < 11; j++) for (let i = 0; i < 11; i++) { const d = Math.hypot(i - 5, j - 5); if (d < 5.6 && d > 4) img.px(32 + i, 8 + j, I[cl(3 + (i > 6 ? 1 : 0), 0, 5)]); else if (d <= 1.6) img.px(32 + i, 8 + j, I[5]); }
  for (let k = 0; k < 4; k++) { img.px(37 + (k < 2 ? 0 : (k - 1) * 2 - 1) - 0, 13, 0); } bar(img, 36, 9, 1, 9, 2); bar(img, 32, 13, 11, 1, 2);
  chainDrop(img, 38, 19, 66, { s: 7, sp: 5 });
  for (let j = 0; j < 16; j++) { const hw = 7 - j * 0.05, x0 = Math.round(38 - hw), x1 = Math.round(38 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0) / (x1 - x0); img.px(x, 70 + j, I[cl(2 + (u > 0.65 ? 2 : u < 0.2 ? -1 : 0) + (j === 0 ? 1 : 0) - (j > 14 ? 1 : 0), 0, 5)]); } }
  for (let a = 0; a < 14; a++) { const t = a / 13 * Math.PI; img.px(Math.round(38 - Math.cos(t) * 7), Math.round(70 - Math.sin(t) * 7), I[3]); } bar(img, 31, 76, 15, 2, 2);
  return []; });

const rubbleHeap = () => mk(70, 36, (img) => {
  heap(img, 2, 36, 66, 26, EA, 2, { cs: 6, seed: 81, glaze: false, prof: (u) => (u < 0.7 ? Math.pow(Math.sin(u / 0.7 * Math.PI / 2), 0.8) : 1 - (u - 0.7) / 0.3 * 0.75) });
  // a fallen run of brick courses lying across the top and loose bricks around
  img.poly([[8, 22], [42, 12], [46, 18], [12, 28]], (x, y) => { const sx = x - 8, sy = y - (22 - Math.round(sx * 10 / 34)); return (sy % 5 === 4 || ((sx + (Math.floor(sy / 5) % 2) * 6) % 12 === 0)) ? BK[3] : EA[cl(2 + (H(sx >> 3, sy >> 2, 4) > 0.6 ? 1 : 0) + (sy === 0 ? 1 : 0), 0, 5)]; });
  for (const [x, y] of [[50, 30], [58, 32], [2, 32], [28, 33]]) { for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) img.px(x + i, y + j, EA[cl(2 + (j === 0 ? 1 : 0) + (i > 6 ? 0 : 0) + (H(x, y, 3) > 0.5 ? 1 : 0), 0, 5)]); }
  return []; });

const burntFurniture = () => mk(66, 44, (img) => {
  drift(img, 0, 44, 66, 5, { peak: 0.4 });
  // a ladder-back chair: two rear posts with three rungs and open gaps, a seat at 22, front legs, one rung burnt through
  for (const x of [4, 18]) cylV(img, x, 4, 3, 40, BK, 3); for (const x of [4, 18]) cylV(img, x, 24, 3, 20, BK, 3);
  for (const y of [7, 13, 19]) box(img, 4, y, 17, 2, BK, 3, { hi: 1 }); for (let i = 9; i < 14; i++) { img.px(i, 13, 0); img.px(i, 14, 0); }
  box(img, 3, 24, 19, 3, BK, 4, { hi: 1 }); bar(img, 5, 36, 14, 1, 3, BK);
  // a table with a burnt gap and one leg gone
  for (let j = 0; j < 3; j++) for (let i = 0; i < 30; i++) { if (i > 12 && i < 17) continue; img.px(30 + i, 22 + j, BK[cl(3 + (j === 0 ? 1 : 0) - (i % 11 === 10 ? 1 : 0), 0, 5)]); }
  cylV(img, 32, 25, 4, 19, BK, 3); cylV(img, 56, 25, 4, 17, BK, 3); cylV(img, 42, 38, 4, 6, BK, 3); for (let j = 34; j < 38; j++) img.px(34, j, BK[0]);
  return []; });

export const lampPost = () => mk(34, 110, (img) => {
  // cast iron: a fluted shaft on a stepped foot, ladder pegs, a scroll arm and a caged lantern whose flame stands at about 92
  box(img, 7, 104, 20, 6, I, 2, { hi: 1 }); box(img, 10, 98, 14, 6, I, 3, { hi: 1 });
  cylV(img, 14, 9, 6, 90, I, 3); for (const x of [16, 18]) for (let j = 14; j < 98; j++) if (j % 14 < 11) img.px(x, j, I[x === 16 ? 2 : 4]);
  for (const y of [30, 60, 90]) bar(img, 12, y, 10, 3, 4);
  bar(img, 10, 50, 3, 2, 4); bar(img, 21, 50, 3, 2, 4);
  rod(img, 17, 11, 6, 7, I, 3, 2); rod(img, 17, 18, 8, 9, I, 3, 2); bar(img, 5, 7, 3, 3, 4);
  const fl = cage(img, 6, 10, 10, 18);
  return [fl]; });

const slagGlass = () => mk(40, 30, (img) => {
  heap(img, 2, 30, 36, 7, EA, 2, { cs: 4, seed: 91 });
  // a cast slag cake: a flat-sided slab with chamfered corners, glossy violet-black, flow striations along it, a chipped corner
  const P = [[4, 28], [3, 14], [6, 9], [33, 7], [37, 12], [37, 28]];
  img.poly(P, (x, y) => { let t = 2 + (x > 28 ? 1 : 0) + (y < 12 ? 1 : 0) - (y > 24 ? 1 : 0) - (x < 7 ? 1 : 0); if ((y + (x >> 3)) % 4 === 0 && x > 8 && x < 33) t -= 1; return DP[cl(t, 0, 5)]; });
  for (let i = 7; i < 33; i++) img.px(i, 8, DP[4]); for (const [x, y] of [[34, 9], [36, 13], [36, 18]]) { img.px(x, y, DP[5]); img.px(x - 1, y + 1, DP[4]); }
  for (let j = 14; j < 22; j++) img.px(17, j, DP[0]); for (let i = 20; i < 26; i++) img.px(i, 20, DP[0]);
  return []; });

const ladderStub = () => mk(44, 104, (img) => {
  // a brick buttress stub behind (tapered, 84 high, iron cap), the ladder leant to it, rungs every 10, iron-shod feet
  bricks(img, 24, 20, 16, 84, { ch: 7, bw: 12, seed: 17 }); box(img, 22, 16, 20, 5, I, 3, { hi: 1 });
  const L = (x0, c) => { for (let t = 0; t < 100; t++) { const x = x0 + Math.round(t * 4 / 100), y = 103 - t; for (let i = 0; i < 3; i++) img.px(x + i, y, idx(WD, c + (i === 2 ? 1 : i === 0 ? -1 : 0))); } };
  L(5, 2); L(22, 3);
  for (let k = 0; k < 9; k++) { const t = 8 + k * 11, y = 103 - t, xa = 5 + Math.round(t * 4 / 100), xb = 22 + Math.round(t * 4 / 100); for (let x = xa; x < xb + 3; x++) { img.px(x, y, WD[x > 18 ? 4 : 3]); img.px(x, y + 1, WD[2]); } }
  for (const x of [4, 21]) box(img, x, 101, 5, 3, I, 3, { hi: 1 });
  return []; });

export const ITEMS = [
  item('sc_f_ash_barrow', 'A tub barrow: straight-sided oak box (about 24) heaped with ash, a spoked wheel under its middle, two rear legs, handles out to the right', 'floor', ashBarrow),
  item('sc_f_ash_sacks', 'Two grey ash sacks standing and one lying on its side, a low drift spilling at the foot', 'floor', ashSacks),
  item('sc_f_vice_bench', "A smith's trestle bench (top 36) with a leg vice fixed to the right edge and bar stock and a clamp on the top", 'floor', viceBench),
  item('sc_f_flue_run', 'A cast smoke box with a clean-out door, a collared pipe rising to 64, a tee with a capped branch, an open top under a cowl on stays', 'floor', flueRun),
  item('sc_f_hoist_post', 'A charred post 86 high with an oak jib braced in iron, a spoked pulley wheel at its end and a chain running down to an iron bucket standing on the floor (a well-crane)', 'floor', hoistPost),
  item('sc_f_rubble_heap', 'A rubble heap 26 high with a fallen run of brick courses on top and loose bricks around it', 'floor', rubbleHeap),
  item('sc_f_burnt_chair_table', 'The charred remains of a chair (spindles burnt through) and a table (top with a burnt gap, one leg gone), ash at the foot', 'floor', burntFurniture),
  item('sc_f_lamp_post', 'A cast-iron fluted lamp post 108 high with a stepped foot, a scroll arm and a caged lantern, flame at about 92', 'floor', lampPost),
  item('sc_f_slag_glass', 'A standing lump of fused slag glass (dull violet-black, striated, spalled), 36 high, on clinker rubble', 'floor', slagGlass),
  item('sc_f_ladder', 'A 100 ladder (oak rails, nine rungs, iron-shod feet) leant against a brick buttress stub with an iron cap', 'floor', ladderStub),
];
