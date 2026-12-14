// Rookeries scenery B: floor props 15 to 28 (seats, carts, building stores, mess).
//  sc_f_stool 18 | sc_f_bench 20 | sc_f_table_candle 36 (flames) | sc_f_ladder_lean 84 | sc_f_plank_ramp | sc_f_hand_cart (bed 30)
//  sc_f_rag_barrow | sc_f_board_stack | sc_f_shingle_bundle | sc_f_tar_pot | sc_f_limewash_pot | sc_f_rubbish_heap | sc_f_drain_puddle | sc_f_herb_tub
import { mk, item, box, boards, rimOn, post, beam, bar, rod, rope, coil, barrel, crate, sack, basket, pail, pot, heap, cloth, stoneBlock, moss, tarpaper, ladder, wheel, bricks, clayPot,
  H, idx, cl, cylTone, BK, WD, I, ST, EA, GR, LF, FL, HL, DP, GM, FB, SHR, RG, RU, DT, SV, TAR, WT, LIME } from './_scenery_kit.mjs';
import { arc } from './_scenery_a.mjs';

const stool = () => mk(30, 22, (img) => {
  box(img, 3, 3, 24, 4, SV, 3, { hi: 2 }); rimOn(img, 3, 3, 24, 4, SV, true, true);
  post(img, 6, 7, 4, 14, SV, 3, { grain: false }); post(img, 20, 7, 4, 14, SV, 4, { grain: false }); rod(img, 10, 16, 20, 16, SV, 2, 2);
  for (let i = 0; i < 3; i++) img.px(14 + i, 5, SV[1]);
});

const bench = () => mk(64, 24, (img) => {
  box(img, 2, 3, 60, 4, SV, 3, { hi: 2 }); rimOn(img, 2, 3, 60, 4, SV, true, true); for (let i = 0; i < 4; i++) img.px(30 + i, 5, SV[1]);
  box(img, 6, 7, 52, 3, SV, 2, { hi: 1 });
  for (const x of [7, 51]) { post(img, x, 10, 6, 13, SV, 3, { grain: false }); rod(img, x + 6, 20, x + 14, 11, SV, 2, 2); }
  moss(img, 8, 22, 6, 1, 3);
});

const tableCandle = () => mk(52, 40, (img) => {
  // a table at the belt: 36 high, top 4 thick, trestle legs with a stretcher
  box(img, 2, 8, 48, 4, SV, 3, { hi: 2 }); rimOn(img, 2, 8, 48, 4, SV, true, true); for (let i = 0; i < 5; i++) img.px(26 + i, 10, SV[1]);
  box(img, 5, 12, 42, 3, SV, 2, { hi: 1 });
  for (const x of [6, 40]) { post(img, x, 15, 6, 24, SV, 3, { grain: false }); }
  box(img, 12, 29, 28, 3, SV, 2, { hi: 1 });
  // a tin dish with a stub of candle, and a crust-less bowl of wood
  box(img, 29, 6, 9, 2, I, 3, { hi: 1 }); box(img, 32, 3, 3, 3, GM, 2, { hi: 1 }); img.px(33, 2, BK[1]);
  box(img, 10, 5, 12, 3, WD, 2, { hi: 1 }); box(img, 11, 4, 10, 1, WD, 3);
  return [[33, 2]];
});

const ladderLean = () => mk(30, 88, (img) => { ladder(img, 5, 87, 18, 84, { lean: 7 }); });

const plankRamp = () => mk(60, 22, (img) => {
  // a stepped plank ramp on two sleepers, 16 high at the high end, boards run along the slope in stepped pixel runs
  for (let i = 0; i < 52; i++) { const h = 2 + Math.round(i * 14 / 52); for (let j = 0; j < 3; j++) img.px(4 + i, 21 - h - j + 0, idx(SV, 3 + (j === 0 ? 1 : j === 2 ? -1 : 0) + (i % 13 === 12 ? -2 : 0))); }
  for (let i = 0; i < 52; i++) { const h = 2 + Math.round(i * 14 / 52); for (let j = 0; j < h - 1; j++) img.px(4 + i, 21 - j, idx(SV, i % 17 < 2 ? 1 : 2)); }
  post(img, 40, 6, 5, 15, SV, 3, { grain: false }); post(img, 6, 17, 6, 4, SV, 3, { grain: false });
  for (let i = 0; i < 52; i++) { const h = 2 + Math.round(i * 14 / 52); if (i % 13 === 6) { img.px(4 + i, 21 - h - 1, SV[1]); img.px(5 + i, 21 - h - 1, SV[1]); } }
});

const handCart = () => mk(72, 50, (img) => {
  // a hand cart: slatted bed 30 over the floor on one big spoked wheel, a rear prop, two shafts forward (left) held by a rest
  const yb = 49;
  box(img, 18, 15, 46, 4, SV, 3, { hi: 2 }); rimOn(img, 18, 15, 46, 4, SV, true, true);
  for (let x = 20; x < 62; x += 7) box(img, x, 19, 5, 3, SV, 2, { hi: 1 });                    // slats under the bed
  box(img, 18, 5, 46, 10, SV, 3, { hi: 1 }); boards(img, 19, 6, 44, 9, { bw: 5, vert: false, seed: 6, nonail: true }); rimOn(img, 18, 5, 46, 10, SV, true, true);  // a low side board 10 high
  post(img, 19, 5, 3, 17, SV, 3, { grain: false }); post(img, 61, 5, 3, 17, SV, 4, { grain: false });
  rod(img, 2, 41, 20, 22, SV, 3, 3);                                                         // the shaft sloping down to the ground
  box(img, 2, 41, 3, 8, SV, 3, { hi: 1 }); box(img, 4, 18, 3, 3, I, 3);
  rod(img, 60, 22, 66, 47, SV, 3, 3); rod(img, 66, 47, 68, 47, SV, 2, 3);                    // rear prop leg
  wheel(img, 40, 33, 15, { R: SV, spokes: 8 }); bar(img, 34, 22, 12, 2, 3); rod(img, 40, 33, 40, 22, I, 3, 2);
  rod(img, 2, 15, 18, 15, SV, 3, 3);
  for (let i = 0; i < 4; i++) img.px(21 + i * 8, 10, SV[1]);
});

const ragBarrow = () => mk(64, 42, (img) => {
  const yb = 41;
  // the tray: tapering trough in boards, a rolled iron rim, two legs behind, long handles to the right, a small wheel in front (left)
  for (let j = 0; j < 14; j++) { const x0 = 8 + Math.round(j * 0.9), x1 = 44 - Math.round(j * 0.4); for (let X = x0; X < x1; X++) { const u = (X - x0) / (x1 - x0); img.px(X, 16 + j, idx(SV, (j % 5 === 4 ? 2 : 3) + (u > 0.9 ? 1 : 0) + (j === 0 ? 1 : 0))); } }
  bar(img, 7, 15, 38, 2, 3);
  heap(img, 11, 15, 30, 10, FB, 1, { cs: 3, seed: 8, prof: (u) => Math.pow(Math.sin(Math.PI * u), 0.6) });
  for (let i = 0; i < 30; i++) { const h = Math.round(10 * Math.pow(Math.sin(Math.PI * (i + 0.5) / 30), 0.6)); for (let j = 0; j < h; j++) { const f = Math.floor((i + j * 2) / 5) % 3; img.px(11 + i, 14 - j, f === 0 ? SHR[1 + (j === h - 1 ? 1 : 0)] : f === 1 ? FB[1 + (j === h - 1 ? 1 : 0)] : GM[0 + (j === h - 1 ? 1 : 0) + (i > 20 ? 1 : 0)]); } }
  rod(img, 40, 24, 62, 26, SV, 3, 3); rod(img, 38, 20, 40, 30, SV, 3, 3);
  rod(img, 38, 29, 46, 41, SV, 3, 3); rod(img, 50, 27, 56, 41, SV, 3, 3);
  rod(img, 52, 41, 58, 41, SV, 3, 2);
  wheel(img, 11, 33, 7, { R: SV, spokes: 6 }); rod(img, 11, 30, 11, 21, I, 3, 2); rod(img, 11, 21, 22, 30, SV, 3, 2);
});

const boardStack = () => mk(60, 36, (img) => {
  // roof boards laid flat in a stack, sticks between the layers, tied with a rope at each end
  for (let r = 0; r < 5; r++) { const y = 28 - r * 6, off = (r % 2) * 2, w = 54 - (r % 2) * 3; boards(img, 3 + off, y, w, 6, { bw: 6, vert: false, seed: 4 + r, nonail: true }); for (let i = 0; i < w; i++) img.px(3 + off + i, y, SV[4 + (i % 9 === 0 ? 0 : 0)]); }
  for (const x of [8, 48]) { box(img, x, 34 - 1, 4, 2, SV, 2); }
  for (const x of [11, 46]) { rope(img, x, 6, x, 33, 0, { th: 2 }); }
  rimOn(img, 3, 4, 56, 1, SV, true, false);
});

const shingleBundle = () => mk(30, 34, (img) => {
  // a tied bundle of mossed shingles, stood on end: butts show in courses, a rope round the waist, one stray shingle leaning
  for (let j = 0; j < 26; j++) for (let i = 0; i < 20; i++) { const course = Math.floor(j / 3), x = 5 + i; let t = 2 + (course % 3 === 0 ? 1 : 0) + (i > 16 ? 1 : 0) + (j % 3 === 0 ? 1 : 0) - (j % 3 === 2 ? 1 : 0) + (H(Math.floor((i + course * 3) / 4), course, 2) > 0.7 ? -1 : 0); img.px(x, 6 + j, idx(BK, t)); }
  moss(img, 6, 6, 18, 3, 9); moss(img, 7, 9, 12, 2, 4);
  rope(img, 5, 16, 24, 16, 0, { th: 2 }); rope(img, 5, 24, 24, 24, 0, { th: 2 });
  box(img, 6, 31, 18, 2, SV, 2);
  rod(img, 25, 9, 27, 31, BK, 3, 3);
});

const tarPot = () => mk(40, 30, (img) => {
  pot(img, 4, 29, 20, 16, { R: I }); box(img, 3, 13, 22, 3, I, 3, { hi: 1 });
  for (let i = 0; i < 18; i++) { img.px(5 + i, 13, TAR[1]); img.px(5 + i, 14, TAR[0]); } for (let i = 0; i < 4; i++) img.px(8 + i, 13, TAR[3]);
  // black tar drips down the side in 3 px runs
  for (const [x, h] of [[8, 6], [18, 4]]) for (let j = 0; j < h; j++) { img.px(x, 16 + j, TAR[1]); img.px(x + 1, 16 + j, TAR[2]); }
  // a tar brush leaning on it: a long handle and a bristle head
  rod(img, 28, 6, 33, 29, SV, 3, 2); for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) img.px(29 + i + (j >> 2), 22 + j, idx(TAR, 1 + (i > 4 ? 2 : 0) + (j % 3 === 0 ? 1 : 0)));
  bar(img, 29, 21, 8, 1, 3);
});

const limePot = () => mk(40, 30, (img) => {
  pail(img, 4, 28, 20, 20, { R: SV });
  for (let i = 0; i < 17; i++) { img.px(5 + i, 9, LIME[2 + (i > 11 ? 1 : 0)]); img.px(5 + i, 10, LIME[1]); }   // the lime-wash, level, as it overfills the rim
  for (const [x, h] of [[8, 7], [17, 5]]) for (let j = 0; j < h; j++) { img.px(x, 11 + j, LIME[2]); img.px(x + 1, 11 + j, LIME[1]); }
  rod(img, 26, 5, 30, 28, SV, 3, 2); for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) img.px(26 + i - (j >> 1) * 0 + (j > 3 ? 1 : 0), 24 + j, idx(LIME, 1 + (i > 4 ? 1 : 0) + (j > 3 ? 0 : 1)));
  bar(img, 27, 23, 8, 1, 3);
});

const rubbishHeap = () => mk(72, 34, (img) => {
  heap(img, 1, 33, 70, 24, BK, 2, { cs: 4, seed: 6, prof: (u) => (u < 0.1 ? u / 0.1 * 0.4 : u < 0.4 ? 0.4 + (u - 0.1) * 2 : u < 0.75 ? 1 - (u - 0.4) * 0.9 : 0.68 * (1 - (u - 0.75) / 0.25)) });
  // things in it: a broken board, a cracked pot, scraps of cloth, a stick or two
  rod(img, 14, 22, 36, 14, SV, 3, 3); rod(img, 40, 12, 58, 24, SV, 4, 2);
  box(img, 24, 20, 12, 5, EA, 4, { hi: 1 }); for (let i = 0; i < 4; i++) img.px(26 + i, 22, DP[1]);
  for (const [x, y, c] of [[48, 13, FB], [20, 26, SHR], [58, 24, GM]]) for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) img.px(x + i + (j > 0 ? 1 : 0), y + j, idx(c, 1 + (i > 4 ? 1 : 0) - (j === 2 ? 1 : 0)));
  moss(img, 10, 31, 50, 4, 8);
});

const drainPuddle = () => mk(54, 36, (img) => {
  // the foot of a drainpipe on straps ending in a spout over a gutter channel and a puddle (2 px)
  post(img, 8, 0, 6, 22, I, 3, { grain: false }); bar(img, 7, 4, 8, 2, 3); bar(img, 7, 14, 8, 2, 3);
  rod(img, 14, 22, 22, 26, I, 3, 4); bar(img, 20, 24, 5, 5, 3);
  for (let i = 0; i < 52; i++) { img.px(1 + i, 33, SV[1]); img.px(1 + i, 34, SV[0]); }
  box(img, 2, 31, 50, 3, SV, 2, { hi: 1 });
  for (let i = 0; i < 24; i++) { img.px(24 + i, 31, WT[3]); img.px(24 + i, 32, WT[2]); } for (let i = 0; i < 6; i++) img.px(30 + i, 31, ST[4]);
  for (const x of [12, 15]) { img.px(x, 31, GR[2]); img.px(x + 1, 31, GR[2]); }
  rod(img, 22, 29, 22, 31, WT, 4, 1);
});

const herbTub = () => mk(34, 30, (img) => {
  barrel(img, 3, 29, 26, 16, { R: SV, b: 3, hoops: [2, 8, 13], seed: 8 });
  // rooftop herbs: small leaf clusters standing over the rim
  for (const [x, h, w] of [[6, 8, 6], [12, 11, 7], [20, 9, 6], [25, 6, 4]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const hw = (w / 2) * (1 - j / (h + 2)); if (Math.abs(i + 0.5 - w / 2) <= hw + 0.4) img.px(x + i, 13 - j, LF[1 + (i > w / 2 ? 2 : 0) + (j > h - 3 ? 0 : 0) > 3 ? 3 : 1 + (i > w / 2 ? 1 : 0) + (j % 4 === 3 ? 1 : 0)]); }
  for (let i = 0; i < 20; i++) img.px(7 + i, 13, EA[2]);
});

export const ITEMS = [
  item('sc_f_stool', 'A plain three-board stool', 'floor', stool),
  item('sc_f_bench', 'A long plank bench on splayed legs', 'floor', bench),
  item('sc_f_table_candle', 'A trestle table at the belt with a candle stub and a bowl', 'floor', tableCandle),
  item('sc_f_ladder_lean', 'A tall rung ladder leaning on a wall', 'floor', ladderLean),
  item('sc_f_plank_ramp', 'A short plank ramp on a sleeper', 'floor', plankRamp),
  item('sc_f_hand_cart', 'A one-wheeled hand cart with a slatted bed', 'floor', handCart),
  item('sc_f_rag_barrow', 'A barrow heaped with rags', 'floor', ragBarrow),
  item('sc_f_board_stack', 'A rope-tied stack of roof boards', 'floor', boardStack),
  item('sc_f_shingle_bundle', 'A bundle of mossed shingles with a stray one', 'floor', shingleBundle),
  item('sc_f_tar_pot', 'A tar pot with a brush', 'floor', tarPot),
  item('sc_f_limewash_pot', 'A pail of lime-wash with a brush', 'floor', limePot),
  item('sc_f_rubbish_heap', 'A rubbish heap with a broken board and a cracked pot', 'floor', rubbishHeap),
  item('sc_f_drain_puddle', 'A drainpipe foot over a gutter and a puddle', 'floor', drainPuddle),
  item('sc_f_herb_tub', 'A half-barrel tub of rooftop herbs', 'floor', herbTub),
];
