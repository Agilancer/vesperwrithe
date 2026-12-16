// Tanners' Steps scenery, FLOOR builder, part C: the dye works (skein baskets, woad cakes drying, a madder rack, a skein drying
// horse, a wringing post, washed fleeces on a hurdle, a cloth press). Roster: _scenery_a.mjs. Dyes kept DULL: madder carpet 0..1,
// woad glass 0..1, weld ragB 2..3; never on the foot row.
import { mk, item, shape, bx, cy, cH, ba, fl, post, beam, boards, pole, cord, strap, nail, stone, run, crust, shade, tide, vessel, skein, wheel, fire,
  H, cl, idx, up, dn, Img, WD, EA, BK, I, ST, LS, HL, CP, CPP, GL, PO, GD, GR, LM, CRM, DP, FL, WT, MS, BZ, FC, GB, BN, RB, RG, DT, BT, CU, HLM, LT, VG } from './_scenery_kit.mjs';
import { E } from './_scenery_kit.mjs';
const LV = E.leaf;
// the four dull dye ramps used on wool and cloth, each a list of master-ramp colours dark to light
// madder: the skein horse and the cloth press keep their first ramp (passed by the critics); everything new uses carpetPool 1..3
const MAD = [CP[0], CP[1], LT[3], LT[4]], MADP = [EA[1], CPP[1], CPP[2], CPP[3]], WOAD = [GL[0], GL[1], PO[3], PO[4]], WELD = [RB[1], RB[2], RB[3], GD[2]], RAW = [GB[0], GB[1], GB[2], GB[3]];

// withy basketwork: upright stakes every 4 px, weavers in 2 px rows passing in front of and behind them (a hard 4 x 2 check), a
// twisted border on top; x0(y) / x1(y) give the sides row by row
function basket(img, y0, y1, side, R, b, o = {}) {
  for (let y = y0; y <= y1; y++) { const [a, z] = side(y); for (let x = a; x <= z; x++) { const u = (x - a + 0.5) / (z - a + 1), r = (y - y0) >> 1, k = (x - a) >> 2, front = (k + r) % 2 === 0, stake = (x - a) % 4 === 0;
      let t = b + (u > 0.72 ? 1 : u < 0.18 ? -1 : 0) + (front ? ((y - y0) % 2 === 0 ? 1 : 0) : -1); if (stake && !front) t = b - 1; if (y === y1) t -= 1; img.px(x, y, idx(R, t)); } }
  const [a, z] = side(y0); for (let x = a - 1; x <= z + 1; x++) { img.px(x, y0 - 1, idx(R, b + ((x >> 1) % 2 ? 2 : 1) + (x > z - 3 ? 1 : 0))); img.px(x, y0, idx(R, b + ((x >> 1) % 2 ? 0 : 1))); } }
// a heap of skein loops lying in a basket: rounded humps of yarn, each lit on the upper right with a groove between strands
function loops(img, x, yb, w, R, seed) { for (let i = 0; i < w; i++) { const hh = 2 + Math.round(2.2 * Math.abs(Math.sin((i + seed) * 0.45)) + (H(i >> 2, seed) > 0.5 ? 1 : 0)); for (let j = 0; j < hh; j++) img.px(x + i, yb - j, R[cl(1 + (j === hh - 1 ? 1 : 0) + ((i + seed) % 5 === 0 ? -1 : 0), 0, 3)]); } }

// ---------------------------------------------------------------- sf_skein_baskets
const skeinBaskets = () => mk(48, 28, (img) => {
  // the tall randed basket: madder and woad skeins in it, two twisted ends hung over the rim, two loop handles
  loops(img, 5, 9, 17, MADP, 1); loops(img, 11, 9, 9, WOAD, 3);
  basket(img, 10, 27, (y) => [3 + Math.round((y - 10) * 0.12), 23 - Math.round((y - 10) * 0.12)], RB, 2);
  for (const [x, d] of [[1, -1], [24, 1]]) { img.px(x, 12, RB[2 + d]); img.px(x, 13, RB[2 + d]); img.px(x + (d < 0 ? 1 : -1), 11, RB[3]); img.px(x + (d < 0 ? 1 : -1), 14, RB[1]); }
  skein(img, 6, 11, 4, 9, MADP, 1, { loose: 2 }); skein(img, 16, 11, 4, 7, WOAD, 1, { loose: 2, dir: -1 });
  // the low maund: undyed skeins coiled in it
  loops(img, 28, 19, 17, RAW, 5);
  basket(img, 20, 27, (y) => [27 + (y > 25 ? 1 : 0), 45 - (y > 25 ? 1 : 0)], RB, 1);
  return []; });

// ---------------------------------------------------------------- sf_indigo_board
const indigoBoard = () => mk(64, 34, (img) => {
  // two trestles seen end-on (an A of two splayed legs under each end), a slatted drying board on them, its top 28 over the floor
  for (const cx of [11, 52]) { pole(img, cx - 1, 9, cx - 6, 33, WD, 2, 3); pole(img, cx + 1, 9, cx + 6, 33, WD, 2, 3); beam(img, cx - 5, 22, 11, 2, WD, 1, { seed: cx }); }
  beam(img, 1, 6, 62, 3, WD, 3, { seed: 4 }); for (let x = 9; x < 62; x += 12) { img.px(x, 7, WD[0]); img.px(x, 8, WD[0]); }
  // woad balls drying on the left, then rows of pressed woad cakes, a cake mould at the right end; blue runs down the board's edge
  for (let k = 0; k < 4; k++) { const x = 3 + k * 5; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { if ((i === 0 || i === 3) && (j === 0 || j === 3)) continue; img.px(x + i, 2 + j, j === 0 || i === 3 ? LV[3] : j === 3 || i === 0 ? LV[1] : LV[2]); } img.px(x + 2, 3, GR[2]); }
  for (let k = 0; k < 6; k++) { const x = 24 + k * 5; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(x + i, 3 + j, j === 0 ? GL[1] : i === 3 ? GL[1] : GL[0]); if (k % 2 === 0) { img.px(x + 1, 3, PO[3]); img.px(x + 2, 3, PO[3]); } }
  for (let i = 0; i < 9; i++) { img.px(54 + i, 4, WD[4]); img.px(54 + i, 5, i % 3 === 0 ? WD[3] : GL[0]); }
  run(img, 27, 7, 5, GL, 0); run(img, 40, 7, 8, GL, 0); run(img, 47, 7, 4, GL, 1); run(img, 53, 9, 6, GL, 0);
  return []; });

// ---------------------------------------------------------------- sf_madder_rack
// a bunch of madder roots laid on a shelf
function roots(img, x, y, w, seed) { const R = [EA[1], BT[1], BT[2], BT[3], CU[2]];
  // a bunch of dug madder root lying on the slats: long wiry roots, each 2 px thick (lit above, dark below), heaped in three layers
  // that wander and cross, tapering at their ends; a withy tie round the middle; nothing hangs under the shelf
  const n = Math.max(4, Math.round(w / 2.5));
  for (let k = 0; k < n; k++) { const lvl = k % 3, x0 = x + Math.floor(H(k, seed, 1) * 3) - (lvl === 1 ? 1 : 0), x1 = x + w - 1 - Math.floor(H(k, seed, 2) * 3) + (lvl === 2 ? 1 : 0), ph = H(k, seed, 3) * 6, fq = 1 + H(k, seed, 4) * 1.5, lit = (k + seed) % 2;
    for (let X = x0; X <= x1; X++) { const t = (X - x0) / Math.max(1, x1 - x0), Y = Math.round(y - 2 - lvl * 1.4 - Math.sin(t * Math.PI * fq + ph) * 0.9), end = X - x0 < 2 || x1 - X < 2;
      img.px(X, Y, R[cl(2 + lit + (X > x + w * 0.6 ? 1 : 0), 1, 4)]); if (!end) img.px(X, Y + 1, R[1]); } }
  // the tie, and a cut end showing the red heart at the right
  for (let j = 0; j < 6; j++) { const X = x + (w >> 1); img.px(X, y - 1 - j, RB[j === 5 ? 3 : 2]); img.px(X + 1, y - 1 - j, RB[j > 3 ? 3 : 2]); }
  img.px(x + w - 2, y - 3, CU[3]); img.px(x + w - 1, y - 3, CU[2]); }
const madderRack = () => mk(38, 48, (img) => {
  // the rack: two posts on short feet, three slatted shelves
  for (const x of [2, 33]) { post(img, x, 2, 3, 46, WD, 2, { seed: x }); beam(img, x - 2, 45, 7, 3, WD, 2, { seed: x + 2 }); }
  for (const y of [9, 23, 37]) { beam(img, 1, y, 36, 3, WD, 3, { seed: y }); for (let x = 7; x < 33; x += 6) img.px(x, y + 1, WD[0]); }
  // bunches of red-brown madder root drying on each shelf
  roots(img, 5, 9, 12, 1); roots(img, 19, 9, 13, 2); roots(img, 4, 23, 15, 3); roots(img, 21, 23, 11, 4); roots(img, 7, 37, 24, 5);
  return []; });

// ---------------------------------------------------------------- sf_skein_horse
const skeinHorse = () => mk(64, 62, (img) => {
  // a lead drip trough on the floor between the posts, dark dye water in it
  shape(img, (s) => s.rect(9, 56, 46, 6, 1), { 1: bx(I, 2, { hi: 1 }) }); for (let x = 10; x < 54; x++) { img.px(x, 55, I[3]); img.px(x, 56, x % 9 < 5 ? EA[1] : CP[0]); }
  // two posts on T feet and the drying pole through their heads
  for (const x of [3, 57]) { post(img, x, 3, 4, 56, WD, 2, { seed: x }); beam(img, x - 4, 59, 12, 3, WD, 2, { seed: x + 1 }); }
  shape(img, (s) => s.rect(1, 4, 62, 3, 1), { 1: cH(WD, 3) }); for (const x of [3, 57]) for (let i = 0; i < 4; i++) img.px(x + i, 3, WD[4]);
  // twisted hanks of madder, woad, weld and undyed wool hung over the pole, of different lengths, drying
  const hanks = [[9, MAD, 26, 1], [15, MAD, 24, -1], [21, WOAD, 28, 1], [27, WOAD, 25, 1], [33, WELD, 23, -1], [39, WELD, 26, 1], [45, RAW, 22, -1], [51, MAD, 25, 1]];
  for (const [x, R, len, dir] of hanks) skein(img, x, 7, 5, len, R, 1, { dir, sway: dir * 0.6 });
  // the wet foot of each dyed hank a step darker where the dye gathers
  for (const [x, R, len] of hanks) if (R !== RAW) shade(img, x, 7 + len - 5, 6, 5, -1);
  return []; });

// ---------------------------------------------------------------- sf_wringing_post
const wringingPost = () => mk(36, 60, (img) => {
  // a stone gully at the foot, the post's stone socket block
  stone(img, 19, 55, 16, 5, ST, 2, { seed: 4, tool: false }); for (let x = 21; x < 33; x++) { img.px(x, 55, ST[4]); img.px(x, 56, x % 5 < 3 ? GL[0] : GL[1]); }
  stone(img, 3, 50, 16, 10, ST, 3, { seed: 7 });
  // the oak post, chamfered head, dark where wet hands and dye run down it
  post(img, 8, 4, 7, 47, WD, 2, { seed: 9 }); for (let i = 1; i < 6; i++) img.px(8 + i, 3, WD[i > 3 ? 4 : 3]); for (let i = 2; i < 5; i++) img.px(8 + i, 2, WD[4]);
  run(img, 13, 20, 14, GL, 0); run(img, 11, 24, 9, GL, 1); shade(img, 8, 26, 7, 6, -1);
  // the iron hook driven in at 44 over the floor, turned up at its end
  strap(img, 15, 15, 9, 2, 3); for (let y = 11; y < 16; y++) { img.px(23, y, I[4]); img.px(22, y, I[2]); } img.px(14, 15, I[1]); img.px(14, 16, I[1]);
  // a woad skein looped over the hook and wrung hard by a stick through its foot loop: tight twist, the stick in tension
  skein(img, 18, 17, 6, 19, WOAD, 1, { loose: 1, dir: 1 }); for (let x = 18; x < 24; x++) img.px(x, 15, x > 21 ? WOAD[2] : WOAD[1]);
  pole(img, 12, 38, 33, 35, WD, 3, 2); img.px(33, 35, WD[5]); img.px(12, 38, WD[2]);
  shade(img, 18, 31, 7, 5, -1);
  return []; });

// ---------------------------------------------------------------- sf_fleece_hurdle
// a washed fleece thrown over a rail: a lumpy mass of staples (soft 3 to 5 px lumps lit on the upper right), locks at its ragged hem
function fleece(img, x, y, w, h, seed, R = CRM, b = 2) { for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, top = Math.round(3 * (1 - Math.sin(u * Math.PI)) + (H(i >> 2, seed, 3) > 0.6 ? 1 : 0)), hem = h - Math.round(2.5 * Math.abs(Math.sin((i + seed) * 0.55)) + H(i >> 1, seed) * 2);
    for (let j = top; j < hem; j++) { const cxl = Math.floor((i + (j >> 2) * 2) / 4), cyl = j >> 2, lx = (i + (j >> 2) * 2) % 4, ly = j % 4, l = lx * 0.6 - ly * 0.8 + 0.6 - (H(cxl, cyl, seed) > 0.7 ? 1 : 0);
      let t = b + (l > 1 ? 1 : l < -1.4 ? -1 : 0) + (j === top ? 1 : 0) - (i < 2 || i > w - 3 ? 1 : 0) - (j > hem - 2 ? 1 : 0) - (u < 0.25 && j > top + 1 ? 1 : 0); img.px(x + i, y + j, idx(R, t)); } } }
const fleeceHurdle = () => mk(62, 34, (img) => {
  // the hurdle: two stiles on cross feet, three sawn rails and a diagonal brace, standing like a fence panel
  for (const x of [3, 56]) { post(img, x, 3, 4, 29, WD, 2, { seed: x }); beam(img, x - 3, 31, 10, 3, WD, 2, { seed: x + 3 }); }
  for (const y of [5, 14, 23]) beam(img, 5, y, 52, 3, WD, 3, { seed: y });
  pole(img, 8, 26, 30, 8, WD, 2, 2); pole(img, 33, 8, 54, 25, WD, 2, 2);
  // two washed fleeces thrown over the top rail, a third smaller one over the middle rail
  // (pale wool kept a step under the top of its ramp: a prop must never outshine him)
  const CR = [CRM[0], CRM[1], CRM[2], CRM[3], CRM[3]], GBc = [GB[0], GB[1], GB[2], GB[3], GB[3]];
  fleece(img, 7, 1, 24, 16, 1, CR); fleece(img, 33, 1, 21, 13, 4, GBc, 2); fleece(img, 21, 12, 16, 10, 7, CR);
  return []; });

// ---------------------------------------------------------------- sf_cloth_press
const clothPress = () => mk(42, 66, (img) => {
  // the frame: a heavy sill on two feet, two posts tenoned into it and into the head beam, oak pegs through the joints
  beam(img, 1, 58, 40, 6, WD, 2, { seed: 1 }); for (const x of [2, 33]) beam(img, x, 63, 7, 3, WD, 1, { seed: x });
  for (const x of [4, 32]) post(img, x, 11, 6, 47, WD, 2, { seed: x });
  beam(img, 1, 4, 40, 8, WD, 3, { seed: 3 }); for (const [x, y] of [[6, 7], [34, 7], [6, 59], [34, 59]]) { img.px(x, y, WD[1]); img.px(x + 1, y, WD[4]); img.px(x, y + 1, WD[1]); img.px(x + 1, y + 1, WD[2]); }
  // the iron screw: its head stub over the beam, the thread down to an iron-bound capstan head with a bar stuck in one hole
  shape(img, (s) => s.rect(18, 1, 6, 3, 1), { 1: cy(I, 2) });
  for (let y = 12; y < 22; y++) for (let x = 18; x < 24; x++) { const ph = ((y * 2 + x) >> 1) % 3; img.px(x, y, I[cl(2 + (x > 21 ? 1 : x < 19 ? -1 : 0) + (ph === 0 ? 1 : ph === 2 ? -1 : 0), 0, 5)]); }
  shape(img, (s) => s.rect(15, 22, 12, 6, 1), { 1: bx(WD, 3) }); strap(img, 15, 22, 12, 1, 3); strap(img, 15, 27, 12, 1, 2); img.px(17, 24, EA[0]); img.px(17, 25, EA[0]);
  pole(img, 24, 25, 38, 19, WD, 4, 2);
  // the platen, guided between the posts, pressing on the folded cloth: madder, woad, weld and undyed lengths between glazed press boards
  beam(img, 10, 28, 22, 4, WD, 3, { seed: 6 });
  const lays = [[MAD, 4], [WOAD, 3], [WELD, 4], [RAW, 3], [MAD, 3], [WOAD, 4]]; let y = 32;
  for (const [R, h] of lays) { for (let j = 0; j < h; j++) for (let x = 11; x < 31; x++) { const end = x === 11 || x === 30; let t = 1 + (j === 0 ? 1 : 0) - (j === h - 1 ? 1 : 0) + (x > 26 ? 1 : 0); if (end && (j === 0 || j === h - 1)) continue; if (end) t -= 1; img.px(x, y + j, R[cl(t, 0, 3)]); } y += h;
    if (y < 56) { for (let x = 10; x < 32; x++) img.px(x, y, WD[x > 27 ? 2 : 1]); y += 1; } }
  for (let x = 10; x < 32; x++) for (let j = y; j < 58; j++) img.px(x, j, WD[j === y ? 3 : 2]);
  return []; });

export const ITEMS = [
  item('sf_skein_baskets', 'Skein baskets: a tall randed withy basket (19) with two loop handles, heaped with madder and woad skeins, two twisted ends hung over its rim; a low maund of undyed skeins coiled beside it', skeinBaskets),
  item('sf_indigo_board', 'Woad drying: a slatted board (top 28) on two trestles seen end-on, dark green woad balls and rows of pressed woad cakes on it, a cake mould at the end, blue runs down its edge', indigoBoard),
  item('sf_madder_rack', 'A madder rack: three slatted shelves between two posts (48), bunches of long red-brown madder root drying on each, heaped and tied round the middle, nothing hanging over the edges', madderRack),
  item('sf_skein_horse', 'A skein drying horse: two posts on T feet and a pole through their heads at 58, eight twisted hanks of madder, woad, weld and undyed wool hung over it, dripping into a lead trough between the feet', skeinHorse),
  item('sf_wringing_post', "A dyer's wringing post: an oak post (58) in a stone socket, an iron hook at 44 with a woad skein looped over it and wrung tight by a stick through its foot loop, dye run down the post, drips into a stone gully", wringingPost),
  item('sf_fleece_hurdle', 'Washed fleeces drying on a hurdle: a sawn hurdle (stiles on cross feet, three rails, a brace; 31 high) stood like a fence panel, two fleeces thrown over the top rail and a third over the middle, lumpy staples, ragged hems', fleeceHurdle),
  item('sf_cloth_press', "A dyer's cloth press: an oak frame (sill, two posts, head beam; 66) with an iron screw through the head, an iron-bound capstan head with its bar, and a platen pressing folded madder, woad, weld and undyed lengths between press boards", clothPress),
];
