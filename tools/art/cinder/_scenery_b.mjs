// Cinder scenery B: heaps, fuel, carts and vessels, floor pieces 11 to 20.
//  sc_f_clinker_heap  a steep clinker tip with glazed lumps    | sc_f_coal_heap   a coal heap with an iron scuttle and a wicker basket
//  sc_f_coke_baskets  two iron-hooped wicker baskets of coke   | sc_f_coal_sacks  black sacks in a pyramid, coal dust at the foot
//  sc_f_coal_cart     a tipping coal cart (bed 30, sides 48)   | sc_f_ore_barrow  a one-wheel barrow of rusty ore, bed ~24
//  sc_f_rail_truck    a flat iron rail truck loaded with clinker | sc_f_trough    a cast-iron cooling trough on brick piers
//  sc_f_quench_tub    a stave tub with tongs hung over the rim | sc_f_water_butt  a tall wet-stained water butt with a tap
import { mk, item, box, cylV, cylH, bar, rod, rim, bricks, heap, rust, soot, barrel, sack, wheel, crate, hook, chainDrop, tongs, ladle, water,
  H, idx, cl, DP, EA, BK, I, WD, ST, HL, FL, CP, SK, WT, MS, CL } from './_scenery_kit.mjs';

const COAL = [DP[0], DP[1], DP[2], DP[3], I[2], I[3]], ORE = [EA[1], EA[2], EA[3], EA[4], WD[2], WD[3]], COKE = [BK[1], BK[2], BK[3], BK[4], ST[3], ST[4]];

// a wicker basket w wide, h tall at (x, y): woven bands in two tones, an iron rim hoop and base ring
function wicker(img, x, y, w, h, o = {}) { for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = (w / 2) * (0.82 + 0.18 * (1 - t) * 0.0 + 0.18 * (1 - t)), x0 = Math.round(x + w / 2 - hw), x1 = Math.round(x + w / 2 + hw);
    for (let X = x0; X < x1; X++) { const u = (X - x0) / Math.max(1, x1 - x0), band = Math.floor((j + (X >> 2)) / 2) % 2; img.px(X, y + j, WD[cl(2 + band + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j > h - 3 ? 1 : 0), 0, 5)]); } }
  for (const hy of [0, h - 3]) for (let X = Math.round(x + w / 2 - (w / 2) * (hy ? 0.82 : 1)) - 1; X < Math.round(x + w / 2 + (w / 2) * (hy ? 0.82 : 1)) + 1; X++) { img.px(X, y + hy, I[X > x + w / 2 ? 4 : 3]); img.px(X, y + hy + 1, I[X > x + w / 2 ? 3 : 1]); } }

const clinkerHeap = () => mk(64, 34, (img) => {
  heap(img, 2, 34, 60, 32, EA, 2, { cs: 5, seed: 12, glaze: true, rimc: ST[3], prof: (u) => (u < 0.12 ? u / 0.12 * 0.75 : u < 0.5 ? 0.75 + (u - 0.12) * 0.55 : u < 0.9 ? 1 - (u - 0.5) * 1.5 : 0.4 * (1 - (u - 0.9) / 0.1)) });
  heap(img, 40, 34, 20, 12, EA, 2, { cs: 4, seed: 4, glaze: true });
  return []; });

const coalHeap = () => mk(70, 44, (img) => {
  heap(img, 24, 44, 44, 42, COAL, 2, { cs: 4, seed: 21, prof: (u) => Math.pow(Math.sin(Math.pow(u, 0.9) * Math.PI), 0.8) });
  // an iron scuttle: a tapered bucket with a lip and a bail
  for (let j = 0; j < 15; j++) { const hw = (7 - j * 0.12) , x0 = Math.round(10 - hw), x1 = Math.round(10 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0) / (x1 - x0); img.px(x, 29 + j, I[cl(2 + (u > 0.65 ? 2 : u < 0.2 ? -1 : 0) + (j === 0 ? 1 : 0) - (j > 12 ? 1 : 0), 0, 5)]); } }
  for (let i = 0; i < 4; i++) { img.px(1 + i, 31 + (i >> 1), I[3]); } for (let i = 0; i < 16; i++) img.px(2 + i, 28, I[i > 8 ? 5 : 4]); bar(img, 3, 38, 14, 1, 3);
  for (let i = 0; i < 12; i++) { const y = 21 + Math.round(Math.pow((i - 5.5) / 5.5, 2) * 6); img.px(4 + i, y, I[3]); } img.px(4, 27, I[3]); img.px(15, 27, I[3]);
  for (const [x, y, w] of [[5, 26, 4], [9, 26, 4]]) for (let i = 0; i < w; i++) img.px(x + i, y, COAL[i > 1 ? 4 : 2]);
  // the wicker basket in front of the heap's foot
  wicker(img, 22, 31, 20, 13); for (let i = 0; i < 18; i++) { const h = Math.round(2 + 1.5 * Math.sin(i / 3)); for (let j = 0; j < h; j++) img.px(23 + i, 30 - j, COAL[cl(2 + (j === h - 1 ? 2 : 0) - (i < 3 ? 1 : 0), 0, 5)]); }
  return []; });

export const cokeBaskets = () => mk(46, 27, (img) => {
  for (const [x, f, sd] of [[2, 9, 3], [25, 5, 8]]) { wicker(img, x, 10, 19, 17); heap(img, x + 1, 11, 17, f, COKE, 2, { cs: 3, seed: sd, softTop: false }); }
  return []; });

const coalSacks = () => mk(48, 38, (img) => {
  sack(img, 12, 38, 20, 17, DP, 2); sack(img, 34, 38, 20, 16, DP, 2, { tie: BK[2] }); sack(img, 24, 23, 20, 15, DP, 2);
  heap(img, 2, 38, 44, 3, COAL, 2, { cs: 3, seed: 3 });
  return []; });

const coalCart = () => mk(72, 56, (img) => {
  // the coal, heaped over the box
  heap(img, 6, 22, 52, 14, COAL, 2, { cs: 4, seed: 31 });
  // box: oak planks, iron straps; its floor 30 over the ground, sides to 48 over it
  for (let j = 0; j < 20; j++) for (let i = 0; i < 56; i++) { const p = j % 5; let t = 3 - (p === 4 ? 2 : 0) + (p === 0 ? 1 : 0); if (H((i >> 4), j >> 2, 3) > 0.8) t -= 1; if (j === 0) t += 1; img.px(4 + i, 20 + j, idx(WD, t)); }
  for (let j = 0; j < 20; j++) { img.px(4, 20 + j, WD[1]); img.px(59, 20 + j, WD[2]); }
  for (const x of [8, 24, 40, 54]) bar(img, x, 19, 4, 22, 3);
  bar(img, 3, 19, 58, 2, 4); bar(img, 3, 39, 58, 2, 2);
  rust(img, 25, 22, 6); rust(img, 41, 28, 5);
  // trunnion cradle and one wheel (r 14); the front prop and the tipping shaft at the right
  bar(img, 20, 41, 26, 3, 2); wheel(img, 33, 42, 14, { n: 8, R: WD, b: 3, rt: 3 }); rod(img, 59, 38, 70, 40, WD, 3, 3); bar(img, 66, 36, 3, 8, 3); bar(img, 69, 38, 1, 14, 2);
  rod(img, 6, 40, 3, 55, I, 3, 2); box(img, 0, 54, 7, 2, I, 2, { hi: 1 });
  return []; });

const oreBarrow = () => mk(68, 38, (img) => {
  heap(img, 12, 20, 28, 12, ORE, 2, { cs: 4, seed: 41, softTop: true });
  // tray: an oak trough narrowing to the wheel, iron-lipped
  img.poly([[6, 18], [44, 18], [42, 28], [12, 31]], (x, y) => WD[cl(3 + (y < 20 ? 1 : 0) - (x < 14 ? 1 : 0) + (y > 27 ? -1 : 0), 0, 5)]); for (let i = 0; i < 38; i++) img.px(6 + i, 18, I[i > 24 ? 5 : 4]);
  for (let y = 20; y < 29; y += 4) img.line(8, y, 42, y, WD[2]);
  bar(img, 16, 18, 3, 12, 3); bar(img, 31, 18, 3, 11, 3);
  // wheel (solid iron, r 8) at the front left, fork, handles and legs
  wheel(img, 8, 29, 8, { solid: true, hub: 2 }); rod(img, 8, 29, 10, 20, I, 3, 2);
  rod(img, 42, 22, 66, 18, WD, 3, 3); rod(img, 40, 28, 62, 25, WD, 2, 3);
  rod(img, 54, 20, 52, 37, WD, 2, 3); rod(img, 62, 22, 62, 37, WD, 2, 3); box(img, 50, 36, 16, 2, I, 2);
  rust(img, 20, 19, 6); return []; });

export const railTruck = () => mk(72, 46, (img) => {
  // sleepers and a rail under the wheels
  for (const x of [6, 26, 46, 62]) box(img, x, 44, 8, 2, BK, 2, { hi: 1 }); bar(img, 0, 42, 72, 2, 4);
  // heaped clinker load
  heap(img, 8, 20, 54, 18, EA, 2, { cs: 4, seed: 51, glaze: true });
  // iron frame: a deck plate with a low rim, solebars, axle boxes
  box(img, 4, 20, 64, 5, I, 3, { hi: 1 }); for (let x = 8; x < 66; x += 12) { img.px(x, 23, I[1]); img.px(x + 1, 23, I[1]); }
  box(img, 4, 25, 64, 3, I, 2); box(img, 0, 22, 5, 4, I, 4, { hi: 1 }); box(img, 67, 22, 5, 4, I, 4, { hi: 1 });
  rust(img, 12, 21, 5); rust(img, 48, 21, 5);
  for (const cx of [16, 54]) { box(img, cx - 5, 28, 11, 6, I, 2, { hi: 1 }); wheel(img, cx, 37, 6, { solid: true, hub: 2 }); }
  return []; });

const trough = () => mk(72, 30, (img) => {
  // brick piers at the ends, the iron trough between, water showing over the front lip
  bricks(img, 2, 12, 10, 18, { ch: 4, bw: 7, seed: 5 }); bricks(img, 60, 12, 10, 18, { ch: 4, bw: 7, seed: 6 });
  for (let j = 0; j < 6; j++) for (let i = 0; i < 64; i++) img.px(4 + i, 2 + j, WT[j < 2 ? 2 : 1]); water(img, 5, 3, 62, 2, 3);
  for (let j = 0; j < 18; j++) for (let i = 0; i < 66; i++) { const p = i % 21; let t = 2 + (j < 2 ? 2 : j < 3 ? 1 : 0) - (j > 15 ? 1 : 0); if (p === 0 || p === 20) t += 1; if (p === 1) t -= 1; if (j > 5 && j % 6 === 0) t += 1; img.px(3 + i, 7 + j, I[cl(t, 0, 5)]); }
  for (const x of [3, 24, 45, 68]) bar(img, x, 6, 3, 20, 4);
  for (let j = 10; j < 22; j++) for (let i = 8; i < 62; i++) if ((i + j) % 9 === 0 && H(i, j, 3) > 0.3) img.px(3 + i, 7 + j - 4, I[cl(1, 0, 5)]);
  // pipe spout at the left end, wet streaks
  box(img, 0, 8, 6, 4, I, 3, { hi: 1 }); for (let j = 12; j < 24; j += 1) img.px(1, j, WT[1]);
  for (let j = 16; j < 26; j++) for (let i = 30; i < 58; i += 6) img.px(3 + i, 7 + j - 4, WT[0]);
  rust(img, 18, 9, 6); rust(img, 44, 10, 7);
  return []; });

export const quenchTub = () => mk(46, 38, (img) => {
  barrel(img, 18, 8, 28, 30, { R: WD, b: 2, hoops: [1, 9, 21, 27], seed: 5 });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 24; i++) img.px(6 + i, 5 + j, WT[j < 2 ? 2 : 1]); for (let i = 0; i < 5; i++) img.px(10 + i, 5, MS[i === 2 ? 2 : 1]); for (let i = 0; i < 4; i++) img.px(20 + i, 6, MS[1]);
  // tongs hung over the rim by their reins (handles up over the lip), a ladle leant on the right
  for (let j = -4; j < 3; j++) { img.px(31, 6 + j, I[4]); } img.px(32, 3, I[3]); img.px(33, 3, I[3]);
  tongs(img, 33, 9, 22);
  ladle(img, 38, 12, 22);
  rust(img, 11, 13, 6);
  return []; });

const waterButt = () => mk(34, 44, (img) => {
  barrel(img, 15, 3, 28, 41, { R: WD, b: 2, hoops: [3, 12, 28, 37], seed: 9 });
  box(img, 6, 1, 18, 3, WD, 2, { hi: 1 }); box(img, 12, 0, 6, 2, I, 3, { hi: 1 });
  // a brass-less cast tap with a wet run below, and dark wet staves up the side
  box(img, 26, 32, 7, 3, I, 3, { hi: 1 }); img.px(31, 35, I[2]); img.px(31, 36, WT[2]); img.px(31, 37, WT[1]); img.px(31, 39, WT[2]);
  for (let j = 14; j < 40; j++) for (const i of [8, 9, 14]) if (img.a(i, j) && H(i, j >> 2, 8) > 0.5) img.px(i, j, WD[cl(1, 0, 5)]);
  rust(img, 5, 14, 5); rust(img, 21, 30, 5);
  return []; });

export const ITEMS = [
  item('sc_f_clinker_heap', 'A steep clinker tip: fused lumps in 4 to 8 px groups, a few glazed violet-black, a small second heap at its foot', 'floor', clinkerHeap),
  item('sc_f_coal_heap', 'A black coal heap with sheeny lit lumps, an iron scuttle with a bail beside it and a wicker basket of coal at its foot', 'floor', coalHeap),
  item('sc_f_coke_baskets', 'Two iron-hooped wicker baskets of grey porous coke, one heaped, one low', 'floor', cokeBaskets),
  item('sc_f_coal_sacks', 'Three black coal sacks in a pyramid, tied at the neck, coal dust at the foot', 'floor', coalSacks),
  item('sc_f_coal_cart', 'A tipping coal cart: oak box (floor 30, sides 48) with iron straps, heaped coal, one spoked wheel, a trunnion cradle, a prop leg and a short shaft', 'floor', coalCart),
  item('sc_f_ore_barrow', 'A one-wheeled ore barrow, oak tray at about 24, heaped with rusty ore lumps, two handles and two legs', 'floor', oreBarrow),
  item('sc_f_rail_truck', 'A flat iron rail truck (deck 28 over the rail) with two axle boxes, buffers and a heaped clinker load, on a short length of track', 'floor', railTruck),
  item('sc_f_trough', 'A cast-iron cooling trough (rim 24) on two clinker brick piers, flanged ribbed plates, water showing over the front lip, a spout at the left end', 'floor', trough),
  item('sc_f_quench_tub', 'A stave quench tub 30 tall with iron hoops, water at the rim, tongs hung over the lip and a ladle leant against it', 'floor', quenchTub),
  item('sc_f_water_butt', 'A tall water butt (41) with a lid, a cast tap with a drip, dark wet staves', 'floor', waterButt),
];
