// Rookeries scenery F: ten low front-layer pieces (drawn over Straker; none over 40 px).
//  sc_x_puddle_sheet | sc_x_barrel_ladle | sc_x_rag_pile | sc_x_rope_coil | sc_x_stool_pail | sc_x_herb_pot | sc_x_straw_heap | sc_x_onion_basket
//  sc_x_nail_board | sc_x_tatter_post
import { mk, item, box, boards, rimOn, post, bar, rod, rope, coil, barrel, pail, basket, heap, cloth, moss, clayPot,
  H, idx, cl, cylTone, BK, WD, I, ST, EA, GR, LF, FL, HL, DP, GM, FB, SHR, RG, RU, SV, TAR, WT } from './_scenery_kit.mjs';
import { arc } from './_scenery_a.mjs';

const puddleSheet = () => mk(56, 10, (img) => {
  // a flat sheet of rain water 4 px high, two tones with a lit edge, a plank laid across it
  for (let i = 0; i < 52; i++) { const hh = 3 - (i < 5 || i > 46 ? 1 : 0) - (i < 2 || i > 49 ? 1 : 0); for (let j = 0; j < hh; j++) img.px(2 + i, 8 - j, j === hh - 1 ? WT[3] : WT[2 - (i > 26 ? 0 : 1) + (i % 17 < 4 ? 0 : 0)]); }
  for (let i = 0; i < 5; i++) img.px(34 + i, 6, ST[4]);
  box(img, 16, 3, 20, 3, SV, 3, { hi: 1 });
});

const barrelLadle = () => mk(34, 40, (img) => {
  barrel(img, 3, 39, 26, 34, { R: SV, b: 3, hoops: [3, 15, 29], seed: 21 });
  // a ladle hooked over the rim: a long handle across the top staves, a bowl hanging inside the front
  rod(img, 15, 2, 28, 12, SV, 4, 2); for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) if (Math.hypot(i - 2.5, j - 0.5) < 3.5) img.px(8 + i, 3 + j, idx(I, 3 - (j > 3 ? 1 : 0) + (i > 3 ? 1 : 0)));
  rod(img, 13, 5, 16, 2, I, 3, 1);
});

const ragPile = () => mk(44, 18, (img) => {
  heap(img, 2, 17, 40, 12, FB, 1, { cs: 3, seed: 3, prof: (u) => Math.pow(Math.sin(Math.PI * u), 0.65) });
  for (let i = 0; i < 40; i++) { const h = Math.round(12 * Math.pow(Math.sin(Math.PI * (i + 0.5) / 40), 0.65)); for (let j = 0; j < h; j++) { const f = Math.floor((i + j * 2) / 5) % 3, hi = j === h - 1 ? 1 : 0, rr = i > 28 ? 1 : 0; img.px(2 + i, 16 - j, f === 0 ? SHR[1 + hi + rr] : f === 1 ? FB[1 + hi + rr] : GM[0 + hi + rr]); } }
});

const ropeCoil = () => mk(36, 20, (img) => {
  coil(img, 4, 18, 28, 7); coil(img, 7, 11, 22, 6);
  rope(img, 28, 14, 35, 18, 0, { th: 2 }); box(img, 33, 17, 3, 2, RG, 4, { hi: 1 });
});

const stoolPail = () => mk(44, 26, (img) => {
  box(img, 3, 6, 18, 3, SV, 3, { hi: 2 }); post(img, 5, 9, 3, 11, SV, 3, { grain: false }); post(img, 16, 9, 3, 11, SV, 4, { grain: false }); rod(img, 8, 17, 16, 17, SV, 2, 1);
  box(img, 3, 19, 18, 1, SV, 2);
  pail(img, 26, 20, 14, 14, { R: SV }); arc(img, 33, 7, 6, 6, Math.PI * 1.05, Math.PI * 1.95, RG[3], RG[2]);
});

const herbPot = () => mk(24, 22, (img) => {
  clayPot(img, 6, 21, 12, 10, { b: 3 }); for (let i = 0; i < 12; i++) img.px(6 + i, 13, EA[4]);
  for (const [x, h, w] of [[4, 8, 5], [9, 10, 6], [14, 7, 5]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const hw = (w / 2) * (1 - 0.4 * j / h); if (Math.abs(i + 0.5 - w / 2) <= hw + 0.4) img.px(x + i, 12 - j, LF[1 + (i > w / 2 ? 1 : 0) + (j > h - 3 ? 1 : 0)]); }
});

const strawHeap = () => mk(48, 20, (img) => {
  heap(img, 2, 19, 44, 15, WD, 4, { cs: 5, seed: 17, prof: (u) => Math.pow(Math.sin(Math.PI * Math.pow(u, 0.85)), 0.8) });
  for (const [x, y, w] of [[10, 9, 6], [24, 5, 5], [32, 10, 5], [18, 12, 4]]) for (let i = 0; i < w; i++) img.px(x + i, y + (i >> 1), WD[5 - (i % 2)]);
});

const onionBasket = () => mk(32, 26, (img) => {
  basket(img, 3, 25, 26, 13, { taper: 1 });
  for (const [cx, cy] of [[8, 11], [14, 9], [20, 11], [25, 12], [11, 6], [18, 5], [23, 7]]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i, j); if (d > 3.3) continue; img.px(cx + i, cy + j, idx(RU, 1 + (i > 0 && j < 1 ? 1 : 0) - (j > 1 ? 1 : 0))); }
});

const nailBoard = () => mk(54, 12, (img) => {
  // a board lying flat on the floor, three nails driven flush in a row at each end, a split at one end
  box(img, 2, 5, 50, 6, SV, 3, { hi: 2 }); rimOn(img, 2, 5, 50, 1, SV, true, false);
  for (const x of [6, 10, 14, 38, 42, 46]) { img.px(x, 7, I[4]); img.px(x + 1, 7, I[3]); }
  for (let j = 0; j < 3; j++) img.px(50, 6 + j, SV[1]);
  box(img, 24, 3, 8, 3, SV, 2, { hi: 1 });
});

const tatterPost = () => mk(24, 40, (img) => {
  // a short post with a cord tied round it and a small flat tatter of washing hung from the cord by two pegs
  post(img, 3, 3, 6, 36, SV, 3); box(img, 2, 36, 8, 3, SV, 2, { hi: 1 });
  rope(img, 3, 11, 22, 11, 2, { th: 2 }); for (let i = 0; i < 4; i++) img.px(3 + i, 12, RG[3]);
  cloth(img, 11, 14, 11, 16, GM, 1, { ph: 2 });
});

export const ITEMS = [
  item('sc_x_puddle_sheet', 'A flat sheet of rain water with a plank across it', 'floor', puddleSheet, 'front'),
  item('sc_x_barrel_ladle', 'A barrel with a ladle hooked over the rim', 'floor', barrelLadle, 'front'),
  item('sc_x_rag_pile', 'A low pile of folded rags', 'floor', ragPile, 'front'),
  item('sc_x_rope_coil', 'A coil of rope with its end tied off', 'floor', ropeCoil, 'front'),
  item('sc_x_stool_pail', 'A stool and a pail with a rope bail', 'floor', stoolPail, 'front'),
  item('sc_x_herb_pot', 'A small clay pot of herbs', 'floor', herbPot, 'front'),
  item('sc_x_straw_heap', 'A heap of straw', 'floor', strawHeap, 'front'),
  item('sc_x_onion_basket', 'A basket of onions', 'floor', onionBasket, 'front'),
  item('sc_x_nail_board', 'A board lying flat with nails driven flush', 'floor', nailBoard, 'front'),
  item('sc_x_tatter_post', 'A short post with a cord and a hung tatter of cloth', 'floor', tatterPost, 'front'),
];
