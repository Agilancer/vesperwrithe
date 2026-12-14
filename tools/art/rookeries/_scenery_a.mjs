// Rookeries scenery A: floor props 1 to 14 (water, stores, washing, cooking, beds). Roster of the whole group is in scenery.mjs.
//  sc_f_rain_butt     a rain butt at a drainpipe, tap and moss     | sc_f_barrel_pair   two barrels, one silvered, one new
//  sc_f_crate_stack   two crates, braced                           | sc_f_sack_bundle   two linen sacks and a tied rag bundle
//  sc_f_rag_basket    a wicker basket of rags                      | sc_f_tub_stool     a wash tub on a stool, a shirt over the rim
//  sc_f_washboard_tub a tub with a ribbed washboard leaning        | sc_f_pole_stump    a clothes-pole stump with a rope coil on its peg
//  sc_f_cook_tripod   a pot on a lashed tripod over a fire (flames)| sc_f_cook_stones   a three-stone cook fire (flames)
//  sc_f_straw_pallet  a straw pallet on boards                     | sc_f_cradle        a rocking cradle with a folded blanket
//  sc_f_pail_pair     two pails, one with a rope bail              | sc_f_chamber_bucket a chamber pot and a bucket
import { mk, item, box, boards, rimOn, post, beam, bar, rod, rope, coil, barrel, crate, sack, basket, pail, pot, heap, cloth, stoneBlock, moss, tarpaper,
  H, idx, cl, cylTone, BK, WD, I, ST, EA, GR, LF, FL, HL, DP, GM, FB, SHR, RG, RU, DT, SV, TAR } from './_scenery_kit.mjs';

// an arc of 2-px rope or iron: centre, radii, from angle a0 to a1 (radians, 0 = right, up is negative)
export function arc(img, cx, cy, rx, ry, a0, a1, c, c2) { const n = Math.ceil(Math.max(rx, ry) * Math.abs(a1 - a0) * 2); for (let s = 0; s <= n; s++) { const a = a0 + (a1 - a0) * s / n; img.px(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry), c); if (c2) img.px(Math.round(cx + Math.cos(a) * (rx - 1)), Math.round(cy + Math.sin(a) * (ry - 1)), c2); } }

const rainButt = () => mk(46, 66, (img) => {
  barrel(img, 3, 65, 34, 40, { R: SV, b: 3, hoops: [4, 18, 33], seed: 4 });
  post(img, 30, 2, 6, 27, I, 3, { grain: false });
  bar(img, 29, 2, 8, 3, 3); bar(img, 29, 14, 8, 2, 3); bar(img, 29, 24, 8, 2, 3);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(1 + i, 52 + j, i === 0 ? I[4] : I[2 + (j === 2 ? -1 : 0)]);   // the tap
  moss(img, 4, 64, 30, 3, 5); for (let i = 0; i < 4; i++) { img.px(2 + i, 63, GR[2]); }
  });

const barrelPair = () => mk(56, 40, (img) => {
  barrel(img, 2, 39, 25, 34, { R: SV, b: 3, hoops: [3, 15, 29], seed: 2 });
  barrel(img, 27, 39, 26, 38, { R: WD, b: 1, hoops: [3, 17, 32], seed: 7, hoop: I, hb: 2 });
  rimOn(img, 27, 1, 26, 1, WD, true, false);
  });

const crateStack = () => mk(36, 58, (img) => {
  crate(img, 3, 57, 30, 28, { seed: 3 }); crate(img, 6, 29, 26, 26, { seed: 8, R: SV, b: 3, nobrace: true });
  for (let i = 0; i < 4; i++) img.px(9 + i, 36, SV[1]);   // a split board
  });

const sackBundle = () => mk(58, 36, (img) => {
  sack(img, 2, 35, 22, 22, { seed: 1 }); sack(img, 20, 35, 22, 25, { R: GM, b: 0 });
  // a bundle of rags bound with rope in a cross
  for (let j = 0; j < 21; j++) { const v = (j - 10) / 10.5, hw = 8.5 * Math.sqrt(Math.max(0.15, 1 - v * v)); for (let i = Math.round(46 - hw); i < Math.round(46 + hw); i++) { const u = (i - (46 - hw)) / (2 * hw), f = Math.floor((i + j) / 3) % 3; img.px(i, 15 + j, f === 0 ? FB[1 + (u > 0.6 ? 1 : 0)] : f === 1 ? SHR[1 + (u > 0.6 ? 1 : 0)] : GM[0 + (u > 0.6 ? 1 : 0)]); } }
  rope(img, 38, 25, 54, 25, 0, { th: 2 }); rope(img, 46, 15, 46, 35, 0, { th: 2 });
  });

const ragBasket = () => mk(36, 34, (img) => {
  basket(img, 4, 33, 28, 18, { taper: 1 });
  // rags piled over the rim in flat dull folds
  heap(img, 6, 17, 24, 10, FB, 1, { cs: 3, seed: 5, prof: (u) => Math.pow(Math.sin(Math.PI * u), 0.6) });
  for (let i = 0; i < 24; i++) { const u = i / 24, h = Math.round(10 * Math.pow(Math.sin(Math.PI * (i + 0.5) / 24), 0.6)); for (let j = 0; j < h; j++) { const f = Math.floor((i + j * 2) / 5) % 3; img.px(6 + i, 16 - j, f === 0 ? SHR[1 + (j === h - 1 ? 1 : 0)] : f === 1 ? FB[1 + (j === h - 1 ? 1 : 0) + (u > 0.6 ? 1 : 0)] : GM[0 + (j === h - 1 ? 1 : 0) + (u > 0.6 ? 1 : 0)]); } }
  box(img, 4, 17, 28, 2, WD, 2, { hi: 2 });
  });

const tubStool = () => mk(40, 38, (img) => {
  // the stool: a plank seat on three legs, 18 over the floor
  box(img, 5, 19, 30, 3, SV, 3, { hi: 2 }); post(img, 8, 22, 4, 15, SV, 3, { grain: false }); post(img, 28, 22, 4, 15, SV, 3, { grain: false }); rod(img, 12, 33, 28, 33, SV, 2, 1);
  // the tub: round, staves, two wood hoops, 12 tall
  for (let j = 0; j < 12; j++) { const x0 = 7 + Math.round(j * 0.2), x1 = 33 - Math.round(j * 0.2); for (let X = x0; X < x1; X++) { const u = (X - x0 + 0.5) / (x1 - x0); let t = 3 + cylTone(u); if ((X - x0) % 6 === 5) t -= 1; if (j === 0) t += 1; img.px(X, 7 + j, idx(WD, t - 1)); } }
  for (const hy of [9, 16]) for (let X = 8; X < 32; X++) img.px(X, hy, I[2 + (X > 20 ? 1 : 0)]);
  // a shirt hung over the rim, flat
  cloth(img, 26, 3, 8, 14, GM, 1, { pegs: false, ph: 2 });
  });

const washboardTub = () => mk(44, 40, (img) => {
  for (let j = 0; j < 18; j++) { const x0 = 3 + Math.round(j * 0.15), x1 = 33 - Math.round(j * 0.15); for (let X = x0; X < x1; X++) { const u = (X - x0 + 0.5) / (x1 - x0); let t = 3 + cylTone(u); if ((X - x0) % 6 === 5) t -= 1; if (j === 0) t += 1; img.px(X, 21 + j, idx(SV, t)); } }
  for (const hy of [24, 33]) for (let X = 4; X < 32; X++) img.px(X, hy, I[2 + (X > 18 ? 1 : 0)]);
  // the washboard: a wooden frame with a ribbed panel, leaning on the tub's rim (stepped lean)
  for (let j = 0; j < 30; j++) { const ox = 22 + Math.round((30 - j) * 0.12); for (let i = 0; i < 12; i++) { const side = i < 2 || i > 9, rib = j > 6 && j < 26 && j % 3 === 0; img.px(ox + i, 8 + j, side ? idx(SV, 3 + (i > 9 ? 1 : -1)) : rib ? idx(I, 4) : idx(SV, j < 6 || j >= 26 ? 3 : 2)); } }
  box(img, 34, 15, 3, 6, WD, 2, { hi: 1 });
  });

const poleStump = () => mk(30, 56, (img) => {
  post(img, 11, 12, 8, 42, SV, 3); box(img, 9, 54, 12, 2, SV, 4, { hi: 1 });
  // the forked top: two prongs
  post(img, 11, 2, 3, 11, SV, 3, { grain: false }); post(img, 16, 2, 3, 11, SV, 4, { grain: false });
  // a peg and a hanging rope coil (two nested loops)
  box(img, 18, 30, 6, 3, WD, 3, { hi: 1 });
  for (let k = 0; k < 2; k++) { arc(img, 24, 40, 5 - k, 8 - k, 0, Math.PI * 2, RG[2 + k], null); }
  for (let j = 34; j < 48; j++) img.px(23, j, RG[1]);
  rope(img, 21, 32, 21, 36, 0, { th: 2 });
  });

// a pot hung on a rope from a crossbar between two forked sticks, over three stones (flames at the fire); the pot is stoneware grey
export function hangPot(img, cx, yb, fl) { const sx = [cx - 17, cx + 15];
  for (const x of sx) { post(img, x, yb - 44, 3, 44, SV, 3, { grain: false }); post(img, x - 2, yb - 48, 2, 5, SV, 3, { grain: false }); post(img, x + 3, yb - 48, 2, 5, SV, 4, { grain: false }); }
  rod(img, sx[0] - 2, yb - 44, sx[1] + 5, yb - 44, SV, 3, 3);
  rope(img, cx, yb - 41, cx, yb - 26, 0, { th: 2 }); bar(img, cx - 8, yb - 27, 16, 2, 3, I);
  pot(img, cx - 8, yb - 9, 16, 13, { R: ST }); stoneBlock(img, cx - 14, yb, 9, 7, 3); stoneBlock(img, cx + 5, yb, 9, 7, 4); stoneBlock(img, cx - 4, yb, 8, 5, 3);
  for (let i = 0; i < 4; i++) img.px(cx - 2 + i, yb - 1, EA[2]); img.px(cx, yb - 2, FL[0]); img.px(cx + 1, yb - 2, FL[0]); fl.push([cx, yb - 5]); }
const cookTripod = () => { const fl = []; const im = mk(46, 52, (img) => { hangPot(img, 23, 51, fl); }); return { img: im, flames: fl }; };

const cookStones = () => mk(40, 22, (img) => {
  stoneBlock(img, 2, 21, 12, 10, 3); stoneBlock(img, 26, 21, 12, 10, 4); stoneBlock(img, 14, 21, 11, 7, 3);
  // charred sticks across, ash and a dull coal bed between
  rod(img, 6, 15, 20, 17, BK, 2, 2); rod(img, 22, 17, 34, 15, BK, 3, 2);
  for (const [x, w] of [[15, 3], [20, 4]]) for (let i = 0; i < w; i++) img.px(x + i, 18, i % 2 ? FL[0] : EA[3]);
  for (let i = 0; i < 6; i++) { img.px(14 + i, 19, DT[1]); img.px(14 + i, 20, DT[0]); }
  return [[20, 14]]; });

const strawPallet = () => mk(66, 14, (img) => {
  // a low frame of board ends on short feet, a straw mat 6 thick, a folded rag blanket at one end
  box(img, 2, 8, 62, 3, SV, 3, { hi: 2 }); for (const x of [4, 24, 44, 58]) box(img, x, 11, 4, 2, SV, 2, { hi: 1 });
  for (let i = 0; i < 62; i++) { const hh = 5 - (i < 3 || i > 58 ? 1 : 0); for (let j = 0; j < hh; j++) { const run = Math.floor((i + (j >> 1) * 3) / 5) % 3; img.px(2 + i, 7 - j, [WD[4], WD[3], RG[3]][run] ?? WD[3]); } }
  for (let i = 0; i < 62; i += 6) { img.px(2 + i, 4, WD[5]); img.px(3 + i, 4, WD[5]); }
  cloth(img, 44, 1, 18, 5, SHR, 1, { pegs: false, ph: 1 });
  });

const cradle = () => mk(40, 26, (img) => {
  // a box of board tapering to the foot, a high head board at the right, rockers (stepped curve) below
  for (let j = 0; j < 12; j++) { const x0 = 4 + Math.round(j * 0.3), x1 = 34 - Math.round(j * 0.3); for (let X = x0; X < x1; X++) { const u = (X - x0) / (x1 - x0); img.px(X, 6 + j, idx(SV, (j % 4 === 3 ? 2 : 3) + (u > 0.85 ? 1 : 0) + (j === 0 ? 1 : 0))); } }
  box(img, 31, 2, 5, 16, SV, 3, { hi: 2 });   // head board
  for (let i = 0; i < 26; i++) { const k = Math.round(Math.pow((i - 13) / 13, 2) * 3); img.px(5 + i, 20 + k, WD[3]); img.px(5 + i, 21 + k, WD[2]); img.px(5 + i, 19 + k, i < 25 ? WD[4] : WD[3]); }
  box(img, 9, 17, 4, 3, WD, 2); box(img, 24, 17, 4, 3, WD, 2);
  cloth(img, 8, 3, 21, 4, FB, 1, { pegs: false, ph: 3 });
  });

const pailPair = () => mk(40, 26, (img) => {
  pail(img, 3, 25, 15, 14); pail(img, 20, 25, 14, 13, { R: SV });
  arc(img, 10, 11, 6, 7, Math.PI * 1.05, Math.PI * 1.95, RG[3], RG[2]);
  rod(img, 17, 18, 22, 11, RG, 3, 1);
  box(img, 24, 11, 8, 2, SV, 4, { hi: 1 });
  });

const chamberBucket = () => mk(36, 22, (img) => {
  // a plain chamber pot (a glazed grey belly) and a stave bucket with a rope bail and a lid board
  for (let j = 0; j < 9; j++) { const v = j / 9, hw = 5 + Math.sin(Math.min(1, v * 1.4) * Math.PI / 2) * 2; for (let X = Math.round(9 - hw); X < Math.round(9 + hw); X++) { const u = (X - (9 - hw)) / (2 * hw); img.px(X, 12 + j, idx(GM, 0 + (u > 0.6 ? 1 : 0) + (u > 0.85 ? 1 : 0) - (j > 6 ? 1 : 0) + (j === 0 ? 1 : 0))); } }
  rod(img, 15, 14, 18, 16, GM, 1, 1); rod(img, 18, 16, 15, 19, GM, 0, 1);
  pail(img, 20, 21, 14, 18, { R: SV }); arc(img, 27, 6, 6, 7, Math.PI * 1.05, Math.PI * 1.95, RG[3], RG[2]);
  });

export const ITEMS = [
  item('sc_f_rain_butt', 'A rain butt under a drainpipe, with a tap and moss at its foot', 'floor', rainButt),
  item('sc_f_barrel_pair', 'Two barrels: one silvered, one new', 'floor', barrelPair),
  item('sc_f_crate_stack', 'Two braced crates stacked', 'floor', crateStack),
  item('sc_f_sack_bundle', 'Two linen sacks and a rope-tied rag bundle', 'floor', sackBundle),
  item('sc_f_rag_basket', 'A wicker basket heaped with rags', 'floor', ragBasket),
  item('sc_f_tub_stool', 'A wash tub on a stool with a shirt over the rim', 'floor', tubStool),
  item('sc_f_washboard_tub', 'A stave tub with a ribbed washboard leaning in it', 'floor', washboardTub),
  item('sc_f_pole_stump', 'A forked clothes-pole stump with a rope coil on its peg', 'floor', poleStump),
  item('sc_f_cook_crossbar', 'A stoneware pot hung from a crossbar between two forked sticks over three stones', 'floor', cookTripod),
  item('sc_f_cook_stones', 'A three-stone cook fire with charred sticks', 'floor', cookStones),
  item('sc_f_straw_pallet', 'A straw pallet on boards with a rag blanket', 'floor', strawPallet),
  item('sc_f_cradle', 'A board cradle on rockers with a folded blanket', 'floor', cradle),
  item('sc_f_pail_pair', 'Two pails, one with a rope bail', 'floor', pailPair),
  item('sc_f_chamber_bucket', 'A chamber pot and a stave bucket', 'floor', chamberBucket),
];
