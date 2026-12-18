// The Ossuary Catacombs scenery, FLOOR builder, part c: the monks' bone (roster in _scenery_a.mjs). Bone appears only as built furniture or
// sorted (ends showing); no skulls. Held down: the kit's OB ramp (plum gaps, old-ivory steps), the crown only on lit knuckles.
import * as K2 from './_scenery_kit2.mjs';
import { mk, item, shape, cy, tufa, longBone, boneEnd, endW, vertebra, rib, post, beam, pole, cord, lash as lash3, withy, stone, on, run, grid,
  H, cl, idx, TU, OB, DP, BZ, VG, WD, BK, I, RB, RG, DT, LM, GB } from './_scenery_kit.mjs';

// a course of knuckle ends seen end-on, packed along a row from x0 to x1 at y (the gaps between them dark), kinds chosen by hash
function endsRow(img, x0, x1, y, seed, kinds = [0, 1, 2, 3], o = {}) { let x = x0 + (o.off ?? 0); let n = 0;
  while (x < x1) { const k = kinds[Math.floor(H(n, y, seed) * kinds.length)], w = endW(k); if (x + w > x1 + 1) break; boneEnd(img, x, y + (H(n, y, seed + 3) > 0.7 ? 1 : 0), k, o); x += w + (o.gap ?? 0); n++; } }
// a lashing of two dark turns of twine round a joint, narrower than the knuckles so they swell out past it
const lash = (img, x, y, w) => { for (let k = 0; k < 2; k++) for (let i = 0; i < w; i++) img.px(x + i, y + k, idx(RB, 1 + (i === w - 1 ? 1 : 0) + (k === 0 ? 1 : 0))); };
// a dark void behind packed bones (the inside of a pier, a shelf)
const void_ = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === 0 ? DT[1] : DP[1]); };

// 18 a bench on bone piers: a tufa slab seat (top 18) on two piers of long bones laid crosswise (their ends to us), banded with bones laid along
const boneBench = () => mk(58, 20, (img) => {
  const yb = 19;
  for (const px of [5, 40]) { void_(img, px, 6, 13, 14);
    endsRow(img, px, px + 13, 7, px + 1); longBone(img, px + 1, 11.5, px + 11, 11.5, { w: 0.9, e: 1.5 }); endsRow(img, px, px + 13, 13, px + 2, [0, 2, 1]); longBone(img, px + 1, 17.5, px + 11, 17.5, { w: 0.9, e: 1.5, cond: true }); }
  tufa(img, 1, 1, 56, 6, { seed: 21, band: 3 });
  // the seat's front arris worn round where legs have swung over it for centuries: a polished lit run
  for (let i = 16; i < 40; i++) img.px(i, 1, TU[4]);
  return []; });

// 19 the abbot's bone chair: a chair in front elevation framed in long bones, a crest of vertebrae, spindles of tibiae, an oak seat (18)
const boneChair = () => mk(31, 59, (img) => {
  const yb = 58, sy = 40;
  // the back: two uprights each of two long bones knuckle to knuckle, lashed; three spindles between; a crest bone with vertebrae on it
  for (const [x, c] of [[5, true], [25, false]]) { longBone(img, x, 6, x, 21, { cond: c }); longBone(img, x, 23, x, sy - 1, { cond: !c }); lash(img, x - 1, 21, 3); }
  for (const [x, c] of [[10.5, false], [15, true], [19.5, false]]) longBone(img, x, 11, x, sy - 2, { w: 0.8, e: 1.5, cond: c, b: 1 });
  longBone(img, 4, 7.5, 26, 7.5, { cond: true }); for (const x of [6, 24]) lash(img, x - 1, 6, 3);
  for (let k = 0; k < 5; k++) vertebra(img, 6 + k * 4, 2 + (k === 2 ? -1 : 0));
  // the seat: an oak board on a seat rail of bone
  beam(img, 3, sy, 25, 3, WD, 2, { seed: 4 }); longBone(img, 5, sy + 4.5, 25, sy + 4.5, { w: 0.9, e: 1.6 });
  // the front legs (knuckled feet on the floor) and a stretcher low between them
  longBone(img, 6, sy + 3, 6, yb - 2, { cond: true }); longBone(img, 24, sy + 3, 24, yb - 2, { cond: true });
  longBone(img, 7, yb - 7.5, 23, yb - 7.5, { w: 0.85, e: 1.4, b: 1 });
  // the seat worn pale at its front edge, the crest bones darkened by hands at their middle
  for (let i = 9; i < 21; i++) img.px(i, sy, WD[4]);
  return []; });

// 20 a vertebra garland hung on the wall (the key kept from the rail it replaced; it hangs, it does not stand): two forged staples leaded into the
//    tufa, a heavy garland of vertebrae threaded on a cord swagged between them in a deep catenary, a tail of three vertebrae and a finger-bone
//    tassel hanging from each staple, a short drop at the low point ending in a kneecap; mounted high (its lowest bone 58 over the floor)
const garlandStand = () => K2.mk(66, 34, (img) => {
  const e0 = 6, e1 = 59, ey = 4, sag = 13;
  // the staples: a lead collar round each (a lozenge of grey lead, lit top right), the forged eye under it
  for (const x of [e0, e1]) { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) <= 3) img.px(x + i, ey + j, K2.I[j === -2 || i === 2 ? 2 : j === 2 || i === -2 ? 0 : 1]); img.px(x, ey, K2.I[3]); img.px(x + 1, ey, K2.I[4]); K2.ring(img, x + 0.5, ey + 4.2, 1.2, 2.6, K2.I, 3); }
  // the garland: vertebrae threaded side by side along the catenary, each turned with the curve, the joints dark
  const at = (x) => ey + 6 + sag * (1 - Math.pow(2 * (x - e0) / (e1 - e0) - 1, 2)), pts = []; for (let x = e0 + 1; x <= e1; x += 3) pts.push([x, at(x)]);
  K2.spine(img, pts, { b: 3, per: 3, side: -1 });
  // a tail from each staple: three vertebrae threaded on the cord's end, a tassel of finger bones under them
  for (const [x, sd] of [[e0 - 2, -1], [e1 + 1, 1]]) { for (let k = 0; k < 3; k++) K2.vertebra(img, x - 2, ey + 7 + k * 4, 0, { b: 3 - (k === 2 ? 1 : 0) });
    for (const dx of [-1, 0, 1]) for (let j = 0; j < 3 + (dx === 0 ? 1 : 0); j++) img.px(x + dx, ey + 19 + j, K2.BO[j === 0 ? 4 : 3 - (dx < 0 ? 1 : 0)]); }
  // the drop at the low point: two small vertebrae and a kneecap
  const mx = Math.round((e0 + e1) / 2), my = Math.round(at(mx)) + 2;
  for (let k = 0; k < 2; k++) K2.vertebra(img, mx - 2, my + k * 4, 0, { b: 3 });
  K2.solid(img, (X, Y) => K2.ellD(X, Y, mx + 0.5, my + 10, 2.4, 2.1), K2.BO, 3, { box: [mx - 4, my + 6, mx + 5, my + 14], hw: 1.6, crown: 0.8 });
  return []; });

// 21 the ossuary press: a tall oak press with open shelves of sorted bones: femur ends, humerus ends, tied bundles of ribs, a basket of vertebrae
const boneCabinet = () => mk(40, 75, (img) => {
  const yb = 74, x0 = 2, x1 = 38;
  // the carcass: dark inside, two stiles, a plinth, a moulded cornice
  void_(img, x0 + 3, 6, x1 - x0 - 6, yb - 10);
  post(img, x0, 5, 4, yb - 5, WD, 2, { seed: 3 }); post(img, x1 - 4, 5, 4, yb - 5, WD, 2, { seed: 5 });
  beam(img, x0 - 1, 1, x1 - x0 + 2, 3, WD, 2, { seed: 7 }); for (let i = x0; i < x1; i++) { img.px(i, 4, WD[1]); img.px(i, 5, WD[3]); }
  beam(img, x0, yb - 5, x1 - x0, 6, WD, 2, { seed: 9 }); for (let i = x0 + 1; i < x1 - 1; i++) img.px(i, yb - 4, WD[1]);
  // the shelves
  const S = [20, 34, 48, 62]; for (const y of S) { beam(img, x0 + 3, y, x1 - x0 - 6, 2, WD, 2, { seed: y }); }
  // top: femur ends packed in three rows
  for (let r = 0; r < 3; r++) endsRow(img, x0 + 4, x1 - 4, 7 + r * 4, 11 + r, [0, 1, 2], { off: r % 2 ? 2 : 0 });
  // second: the smaller humerus ends, two rows, a gap where some were taken
  endsRow(img, x0 + 4, x1 - 4, 26, 21, [3, 4, 3]); endsRow(img, x0 + 4, x0 + 18, 30, 22, [3, 4], { off: 1 }); endsRow(img, x0 + 24, x1 - 4, 30, 23, [3, 4]);
  // third: three bundles of ribs tied at the waist, their curves up
  for (const bx of [x0 + 5, x0 + 15, x0 + 25]) { for (let k = 0; k < 4; k++) { const y = 46 - k * 2; for (let i = 0; i < 9; i++) { const yy = y - Math.round(Math.sin((i + 0.5) / 9 * Math.PI) * 2); img.px(bx + i - (k % 2), yy, i > 5 ? OB[3] : OB[2]); } img.px(bx - (k % 2), y, OB[1]); img.px(bx + 8 - (k % 2), y, OB[1]); }
    for (let j = 38; j < 47; j++) img.px(bx + 4, j, RB[j % 2 ? 2 : 1]); }
  // fourth: a withy basket of vertebrae, the heap above its rim, and a long bone lying along the shelf beside it
  withy(img, x0 + 5, 55, 16, 7, RG, 3); for (let k = 0; k < 4; k++) vertebra(img, x0 + 5 + k * 4, 52 + (k % 2), { small: k % 2 === 1 }); longBone(img, x0 + 23, 60.5, x1 - 6, 60.5, { w: 0.9, e: 1.5 });
  // hand-wear on the stiles' lit edges at shelf height
  for (const y of [22, 36, 50]) { img.px(x1 - 1, y, WD[4]); img.px(x1 - 1, y + 1, WD[4]); }
  return []; });

// 22 a bin of long bones: a withy bin (tapering to its foot) of long bones stood on end, knuckles up at different heights; rope handles
const boneBin = () => mk(30, 35, (img) => {
  const yb = 34, rim = 15;
  // the bones first (behind the front of the basket): shafts down into it, knuckles up, a few leaning
  for (const [x, top, lean, c] of [[7, 5, -1, true], [10, 2, 0, false], [13, 6, 1, true], [16, 3, 0, false], [19, 7, -1, false], [22, 4, 1, true], [24, 9, 2, false]]) longBone(img, x + lean, top, x, rim + 6, { cond: c, w: 0.9, e: 1.8 });
  withy(img, 3, rim, 24, yb - rim + 1, RG, 3, { prof: (v) => v * 2.2 });
  // rope handles at the sides, loops of cord
  for (const [x, s] of [[2, -1], [27, 1]]) { img.px(x, rim + 3, RB[2]); img.px(x + s, rim + 4, RB[3]); img.px(x + s, rim + 5, RB[2]); img.px(x, rim + 6, RB[1]); }
  return []; });

// 23 a sledge of long bones: long bones stacked like cordwood on an oak sledge (runner, bearers, a bed), roped over, a tow rope coiled
const boneLoad = () => mk(60, 27, (img) => {
  const yb = 26;
  // the load: four layers of long bones laid along, in two staggered rows of lengths, their knuckles at both ends
  const L = [[9, 24], [27, 42], [43, 54]];
  for (let r = 0; r < 4; r++) { const y = 18.5 - r * 3.2, off = r % 2 ? 4 : 0; for (const [a, b] of [[10 + off, 26 + off], [28 + off, 44 + off]]) longBone(img, a, y, b, y, { cond: (r + a) % 2 === 0, b: r === 3 ? 2 : 2 - (r < 1 ? 1 : 0) }); }
  void L;
  // the sledge: a runner with an upturned nose at the left, three bearers, a bed board
  beam(img, 4, yb - 3, 52, 3, WD, 2, { seed: 4 }); for (let k = 0; k < 6; k++) { img.px(4 - Math.floor(k / 2), yb - 3 - k, WD[3]); img.px(5 - Math.floor(k / 2), yb - 3 - k, WD[2]); }
  for (const x of [8, 28, 49]) post(img, x, yb - 6, 4, 3, WD, 2);
  beam(img, 7, yb - 7, 48, 1, WD, 3, { seed: 5 });
  // two ropes over the load, tied to the bearers
  for (const x of [21, 42]) { for (let y = 7; y < yb - 6; y++) img.px(x, y, RB[(y >> 1) % 2 ? 2 : 3]); img.px(x - 1, 7, RB[2]); img.px(x + 1, 7, RB[3]); }
  // the tow rope from the nose, coiled on the floor before it
  cord(img, 2, yb - 9, 2, yb - 2, RB, 2); for (let i = 0; i < 4; i++) { img.px(i, yb, RB[i % 2 ? 3 : 2]); img.px(i, yb - 1, RB[2]); }
  return []; });

// 24 the sorting bench: an oak trestle table (34) with three trays of sorted bones (ribs, vertebrae, small bones), a basket of long bones under it
const sortingBench = () => mk(60, 40, (img) => {
  const yb = 39, ty = 6;
  // the trestles: A legs splayed, a stretcher between each pair
  for (const cx of [11, 47]) { pole(img, cx - 1, ty + 2, cx - 6, yb, WD, 2, 2); pole(img, cx + 1, ty + 2, cx + 6, yb, WD, 3, 2); beam(img, cx - 5, ty + 23, 11, 2, WD, 2); }
  // the basket of long bones under the table, lying, their ends to us
  withy(img, 21, yb - 8, 18, 9, RG, 3);
  for (let k = 0; k < 4; k++) boneEnd(img, 22 + k * 4, yb - 11 + (k % 2), k % 2 ? 1 : 3);
  // the top
  beam(img, 1, ty, 58, 3, WD, 2, { seed: 8 });
  // the trays, low boxes of oak, each with its sort: ribs curving up; vertebrae heaped; small bones of hands and feet
  for (const [x, w] of [[3, 16], [22, 15], [40, 16]]) { beam(img, x, ty - 3, w, 3, WD, 3, { seed: x }); for (let i = x + 1; i < x + w - 1; i++) img.px(i, ty - 3, WD[1]); }
  for (let k = 0; k < 4; k++) rib(img, 4 + k * 3, ty - 3, 9 + k * 3, ty - 3, 3 + (k % 2));
  for (let k = 0; k < 4; k++) vertebra(img, 23 + k * 3, ty - 5 - (k % 2), { small: k % 2 === 0 }); vertebra(img, 26, ty - 7, { small: true });
  for (let k = 0; k < 6; k++) { const x = 42 + k * 2; img.px(x, ty - 4 - (k % 2), OB[3]); img.px(x + 1, ty - 4 - (k % 2), OB[2]); img.px(x, ty - 3 - (k % 2), OB[1]); }
  // a soft brush on the table's end
  for (let i = 0; i < 4; i++) img.px(55 + (i > 2 ? 1 : 0), ty - 1, WD[4]); img.px(54, ty - 1, RB[3]); img.px(54, ty - 2, RB[2]);
  return []; });

// 25 a bell in a bone frame: a bronze handbell hung from a long-bone bar lashed to two long-bone uprights in a tufa block; its pull cord
const bellFrame = () => mk(30, 39, (img) => {
  const yb = 38, cx = 15;
  tufa(img, 2, yb - 5, 26, 6, { seed: 17, band: 3 });
  for (const [x, c] of [[6, true], [24, false]]) { longBone(img, x, 7, x, 19, { cond: c }); longBone(img, x, 21, x, yb - 6, { cond: !c }); lash(img, x - 1, 19, 3); }
  longBone(img, 4, 5.5, 26, 5.5, { cond: true }); for (const x of [6, 24]) lash(img, x - 1, 4, 3);
  // the bell: an iron staple round the bar, the crown loop, a shoulder, a waist, a flared lip, a sound bow; the clapper under the mouth
  img.px(cx, 7, I[3]); img.px(cx + 1, 7, I[4]); img.px(cx, 8, I[2]);
  shape(img, (s) => { s.turn(cx + 0.5, [[9, 1.5], [10, 3], [12, 3.5], [15, 3.8], [17, 4.6], [18, 5.5]], 1); }, { 1: cy(BZ, 3) });
  for (let i = -5; i <= 5; i++) img.px(cx + i, 18, BZ[i > 2 ? 5 : i < -3 ? 2 : 4]); for (let i = -4; i <= 4; i++) img.px(cx + i, 19, BZ[1]);
  img.px(cx, 20, I[3]); img.px(cx + 1, 20, I[4]); img.px(cx, 21, I[2]); img.px(cx + 1, 21, I[3]);
  // the pull cord from the clapper, tapering to a single knot
  for (let y = 22; y < 29; y++) img.px(cx, y, RB[(y >> 1) % 2 ? 2 : 3]); img.px(cx, 29, RB[3]); img.px(cx + 1, 29, RB[2]); img.px(cx, 30, RB[1]);
  // verdigris on the bell's waist where the damp sits
  for (const [x, y] of [[cx - 2, 14], [cx - 2, 15], [cx - 1, 16], [cx + 2, 16]]) on(img, x, y, VG[1]);
  return []; });

export const ITEMS = [
  item('sf_bone_bench', 'A bench on bone piers: a pick-dressed tufa slab seat (top 18), its front arris worn smooth, on two piers built of long bones laid crosswise with their knuckle ends to us, each banded by bones laid along', boneBench),
  item('sf_bone_chair', "The abbot's bone chair, in front elevation: back uprights of two long bones each, knuckle to knuckle and lashed, three tibia spindles, a crest bone topped with five vertebrae; an oak seat (18) on a bone rail, front legs of long bones with knuckled feet and a low stretcher", boneChair),
  K2.lift(K2.item('sf_garland_stand', 'A vertebra garland on the chapel wall: two forged staples leaded into the tufa, a heavy garland of vertebrae on a cord swagged between them in a deep catenary, a tail of three vertebrae and a finger-bone tassel from each staple, a short drop of vertebrae and a kneecap at the low point; hung high (its lowest bone 58 over the floor)', 'wall', garlandStand), 58),
  item('sf_bone_cabinet', 'The ossuary press (74): a tall oak press with a moulded cornice and plinth and open shelves of sorted bones: femur ends packed three rows deep, humerus ends with a gap where some were taken, three bundles of ribs tied at the waist, a withy basket of vertebrae and a long bone', boneCabinet),
  item('sf_bone_bin', 'A withy bin (tapering to its foot, rope handles) of long bones stood on end, their knuckles up above the rim at different heights, a few leaning', boneBin),
  item('sf_bone_load', 'A sledge of long bones: four layers of long bones laid along like cordwood on an oak sledge (a runner with an upturned nose, three bearers, a bed), two ropes over them, the tow rope coiled on the floor', boneLoad),
  item('sf_sorting_bench', 'The sorting bench: an oak table (top 34) on splayed trestles with three low trays of sorted bones (ribs curving up, a heap of vertebrae, the small bones of hands and feet) and a soft brush; a withy basket of long bones under it, ends to us', sortingBench),
  item('sf_bell_frame', "A bell in a bone frame (the castle's bell): a bronze handbell with a flared lip on an iron staple under a long-bone bar lashed to two long-bone uprights set in a tufa block, its clapper under the mouth and a pull cord tapering to one knot", bellFrame),
];
