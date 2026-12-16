// Tanners' Steps scenery, FLOOR builder, part D: bark, the Watch and the terrace (a handcart of bark, a bark quern, a stook of sumac,
// a Lantern Watch post lamp, the Watch's curfew board, a terrace-edge rail). Roster: _scenery_a.mjs.
import { mk, item, shape, bx, cy, cH, ba, fl, post, beam, boards, pole, cord, strap, nail, stone, run, crust, shade, tide, vessel, skein, wheel, fire,
  H, cl, idx, up, dn, Img, WD, EA, BK, I, ST, LS, HL, CP, CPP, GL, PO, GD, GR, LM, CRM, DP, FL, WT, MS, BZ, FC, GB, BN, RB, RG, DT, BT, CU, HLM, LT, VG } from './_scenery_kit.mjs';

// a slab of oak bark lying in a heap: a long bowed strip, the grey fissured outer face on top, the tan inner face showing along its
// curled lower edge; from (x0, y0) to (x1, y1), th thick
function slab(img, x0, y0, x1, y1, th, seed) { const n = Math.max(2, Math.abs(x1 - x0));
  for (let s = 0; s <= n; s++) { const u = s / n, x = Math.round(x0 + (x1 - x0) * u), y = Math.round(y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 1.5);
    for (let j = 0; j < th; j++) { let c; if (j === th - 1) c = BZ[(s >> 1) % 3 === 0 ? 4 : 3]; else if (j === 0) c = BK[(H(s >> 1, seed, 1) > 0.6) ? 4 : 3]; else c = BK[(H(s >> 2, j + seed, 2) > 0.7) ? 1 : 2];
      img.px(x, y + j, c); } }
  // the quill end: the slab's curl seen end-on, grey outside, tan inside, a dark hollow
  const ex = Math.min(x0, x1) === x0 ? x0 : x1, ey = ex === x0 ? y0 : y1; if (th >= 3) { img.px(ex - 1, ey, BK[4]); img.px(ex - 2, ey + 1, BK[3]); img.px(ex - 2, ey + 2, BK[3]); img.px(ex - 1, ey + 3, BZ[3]); img.px(ex, ey + 3, BZ[4]); img.px(ex - 1, ey + 1, EA[0]); img.px(ex - 1, ey + 2, EA[0]); } }

// ---------------------------------------------------------------- sf_bark_cart
const barkCart = () => mk(72, 48, (img) => {
  // the far shaft a step darker, the bed, the prop leg at the tail
  pole(img, 50, 25, 70, 20, WD, 1, 2); post(img, 5, 29, 3, 19, WD, 2, { seed: 4 });
  // the bark load heaped high over the rack: slabs crossed every way, some poking out through the stakes and over the tail
  const S = [[5, 11, 24, 8, 3], [22, 8, 46, 10, 3], [9, 6, 30, 3, 3], [31, 5, 52, 8, 3], [15, 2, 36, 1, 3], [37, 2, 50, 4, 2], [3, 15, 15, 13, 3], [41, 12, 56, 15, 3], [25, 12, 40, 14, 3]];
  S.forEach(([x0, y0, x1, y1, th], k) => slab(img, x0, y0, x1, y1, th, k));
  // the rack: stakes in the bed and two rails, the bed of boards on its frame
  for (let x = 5; x < 54; x += 8) post(img, x, 12, 2, 15, WD, 2, { seed: x, top: false });
  beam(img, 3, 13, 51, 2, WD, 3, { seed: 2 }); beam(img, 3, 20, 51, 2, WD, 2, { seed: 3 });
  slab(img, 8, 17, 22, 18, 2, 11); slab(img, 30, 16, 44, 17, 2, 12);
  beam(img, 2, 26, 52, 4, WD, 3, { seed: 5 }); strap(img, 2, 26, 3, 4, 2); strap(img, 51, 26, 3, 4, 2);
  // the near shaft out to the right with its grip, the near wheel on its axle in front of everything
  pole(img, 48, 28, 70, 23, WD, 3, 3); for (let i = 0; i < 4; i++) img.px(66 + i, 23 - (i > 1 ? 1 : 0), WD[5]);
  wheel(img, 28, 33, 14, { n: 10, hub: 4, fw: 3, b: 2, rot: 0.1 });
  return []; });

// ---------------------------------------------------------------- sf_bark_quern
const barkQuern = () => mk(42, 36, (img) => {
  // a tray on the floor at the left with the ground bark heaped in it
  boards(img, 1, 31, 15, 5, WD, 2, 5, { seed: 3 }); for (let x = 1; x < 16; x++) img.px(x, 31, WD[4]);
  for (let i = 0; i < 13; i++) { const hh = Math.round(3 * Math.sin((i + 0.5) / 13 * Math.PI)); for (let j = 0; j < hh; j++) img.px(2 + i, 30 - j, BZ[j === hh - 1 ? (i > 7 ? 4 : 3) : 2]); }
  // the stand: a squared oak frame on legs, its top at 20
  for (const x of [8, 33]) post(img, x, 18, 4, 18, WD, 2, { seed: x }); beam(img, 6, 15, 32, 4, WD, 3, { seed: 7 }); beam(img, 10, 28, 23, 2, WD, 1, { seed: 8 });
  // the quernstones side-on: a thick bedstone and a thinner runner, granite, their edges rounded, a few pecks of dressing, the seam between
  shape(img, (sh) => { sh.rect(10, 9, 26, 6, 1); sh.rect(9, 10, 28, 4, 1); sh.rect(11, 4, 24, 5, 2); sh.rect(10, 5, 26, 3, 2); }, { 1: cH(ST, 2), 2: cH(ST, 3) });
  for (const [x, y] of [[14, 11], [21, 12], [29, 11], [17, 6], [26, 6]]) { img.px(x, y, ST[1]); img.px(x + 1, y, ST[1]); img.px(x + 1, y + 1, ST[4]); }
  for (let x = 10; x < 36; x++) img.px(x, 9, x > 30 ? ST[2] : ST[0]);
  // bark in the eye of the runner, the handle peg near its rim, the spout down the left to the tray
  for (let i = 0; i < 6; i++) img.px(20 + i, 3, i % 2 ? BZ[3] : BK[3]); img.px(22, 2, BK[4]); img.px(23, 2, BZ[4]);
  post(img, 31, 1, 2, 4, WD, 3, { seed: 1 }); img.px(31, 1, WD[5]); img.px(32, 1, WD[4]);
  pole(img, 9, 12, 4, 22, WD, 2, 3); for (let y = 23; y < 29; y += 2) img.px(5, y, BZ[3]);
  return []; });

// ---------------------------------------------------------------- sf_sumac_stook
// a bundle of sumac: stems from a butt at the floor to a crown, the upper two thirds clothed in dried leaflet clusters
function bundle(img, bx0, by, tx, ty, seed) { const n = 4, L = [EA[1], BT[1], BT[2], RB[2], RB[3], LT[3]];
  for (let k = 0; k < n; k++) pole(img, bx0 + k * 2 - 3, by, tx + k - 2, ty + 4, k % 2 ? WD : BK, 2, 1);
  for (let s = 0; s < 26; s++) { const u = H(s, seed, 1) * 0.7, x = Math.round(tx + (bx0 - tx) * u * 0.5 + (H(s, seed, 2) - 0.5) * 11 * (1 - u * 0.7)), y = Math.round(ty + (by - ty) * u * 0.62);
    const t = 1 + (H(s, seed, 3) > 0.5 ? 1 : 0) + (H(s, seed, 4) > 0.8 ? 1 : 0) + (u < 0.35 && x > tx ? 1 : 0), w = 3 + (s % 2);
    for (let i = 0; i < w; i++) { img.px(x + i, y, L[cl(t + (i === w - 1 ? 1 : 0), 0, 5)]); img.px(x + i, y + 1, L[cl(t - 1, 0, 5)]); } img.px(x + 1, y - 1, L[cl(t + 1, 0, 5)]); if (s % 7 === 3) { img.px(x, y, CP[1]); img.px(x + 1, y, CP[1]); } } }
const sumacStook = () => mk(36, 44, (img) => {
  // three bundles leaned together into a stook, butts spread on the floor, crowns meeting; withy ties round each
  bundle(img, 8, 43, 15, 3, 1); bundle(img, 28, 43, 20, 4, 2); bundle(img, 18, 43, 17, 2, 3);
  for (const [x, y, w] of [[10, 26, 7], [21, 27, 7], [15, 25, 6]]) for (let i = 0; i < w; i++) { img.px(x + i, y, RB[i > w - 3 ? 3 : 2]); }
  // a shallow wooden scoop of crushed leaf on the floor beside it
  for (let j = 0; j < 4; j++) for (let i = 0; i < 9 - (j === 3 ? 2 : 0); i++) img.px(26 + i + (j === 3 ? 1 : 0), 40 + j, WD[j === 0 ? 3 : i > 6 ? 2 : 1]);
  for (let i = 0; i < 7; i++) img.px(27 + i, 39, i % 3 === 0 ? CP[0] : LT[2]); img.px(29, 38, LT[3]); img.px(30, 38, LT[2]);
  return []; });

// ---------------------------------------------------------------- sf_watch_lantern
const watchLantern = () => mk(36, 110, (img) => {
  // a dressed stone foot, the tarred post with two oxblood bands and an iron tether ring
  stone(img, 7, 102, 16, 8, ST, 2, { seed: 3 });
  post(img, 12, 3, 6, 100, BK, 1, { seed: 5 }); for (let i = 0; i < 6; i++) img.px(12 + i, 3, BK[i > 3 ? 3 : 2]);
  for (const y of [28, 70]) for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) img.px(12 + i, y + j, CP[cl(1 + (i === 5 ? 1 : i === 0 ? -1 : 0) - (j === 2 ? 1 : 0), 0, 2)]);
  for (let a = 0; a < 16; a++) { const t = a / 16 * Math.PI * 2; img.px(Math.round(19 + Math.cos(t) * 2), Math.round(60 + Math.sin(t) * 2.5), I[t < Math.PI ? 3 : 2]); }
  // the gallows arm and its brace, the lantern hung on a short chain from the arm's end
  beam(img, 12, 2, 21, 3, BK, 1, { seed: 6 }); pole(img, 17, 22, 28, 5, BK, 2, 2);
  for (let y = 5; y < 8; y++) { img.px(28, y, I[y % 2 ? 2 : 4]); img.px(29, y, I[y % 2 ? 1 : 3]); }
  // the lantern: a broad hood like the Watch's hats, a cage with dim horn panes, a base and a drip finial; its lowest edge at 88
  for (let i = 0; i < 13; i++) { img.px(22 + i, 10, I[i > 8 ? 3 : 2]); img.px(22 + i, 9, I[i > 8 ? 4 : 3]); } for (let i = 0; i < 7; i++) img.px(25 + i, 8, I[i > 4 ? 4 : 3]); img.px(27, 7, I[3]); img.px(28, 7, I[4]); img.px(29, 7, I[3]);
  for (let y = 11; y < 18; y++) for (let x = 24; x < 33; x++) { const rib = x === 24 || x === 28 || x === 32; img.px(x, y, rib ? I[x === 32 ? 3 : 2] : (y > 12 && y < 17 ? (x > 28 ? GD[1] : LS[4]) : EA[1])); }
  for (let x = 23; x < 34; x++) { img.px(x, 18, I[x > 29 ? 3 : 2]); img.px(x, 19, I[1]); } img.px(28, 20, I[2]); img.px(29, 20, I[3]); img.px(28, 21, I[2]);
  return [[26, 14]]; });

// ---------------------------------------------------------------- sf_curfew_board
const curfewBoard = () => mk(32, 84, (img) => {
  // the tarred post, its foot wedged with stones
  post(img, 13, 6, 6, 77, BK, 1, { seed: 3, top: false });
  for (const [x, w, h] of [[9, 5, 3], [18, 6, 4]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && j === 0) continue; img.px(x + i, 83 - h + 1 + j, LS[cl(3 + (j === 0 ? 2 : i === w - 1 ? 1 : 0), 0, 7)]); }
  // the gable hood: two boards meeting at a ridge over the board, the eaves past its edges
  shape(img, (s) => { s.poly([[16, 3], [28, 10], [28, 13], [4, 13], [4, 10]], 2); s.poly([[16, 0], [31, 9], [31, 12], [16, 3], [1, 12], [1, 9]], 1); }, { 1: bx(WD, 2, { hi: 2 }), 2: bx(BK, 1, { hi: 0 }) });
  for (let x = 17; x < 31; x++) img.px(x, Math.round((x - 16) * 0.6), WD[4]);
  // the board: black with an oxblood frame, hung on two iron straps; painted in dull lime: the Watch's lantern, the curfew bell, the hours
  shape(img, (s) => s.rect(4, 12, 24, 26, 1), { 1: bx(EA, 2, { hi: 1 }) });
  for (let y = 12; y < 38; y++) for (let x = 4; x < 28; x++) if (x < 6 || x > 25 || y < 14 || y > 35) img.px(x, y, CP[(x > 25 || y < 14) ? 1 : 0]);
  strap(img, 8, 11, 2, 4, 2); strap(img, 22, 11, 2, 4, 2);
  const P = LM[1], Q = LM[2];
  for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) { const edge = i === 0 || i === 4 || j === 1 || j === 7; if (j === 0 && (i === 0 || i === 4)) continue; if (edge || (j > 2 && j < 6 && i === 2)) img.px(8 + i, 16 + j, i === 4 ? Q : P); }
  for (let j = 0; j < 7; j++) { const hw = j < 1 ? 0.5 : 0.8 + j * 0.45; for (let i = Math.round(-hw); i <= Math.round(hw); i++) img.px(21 + i, 16 + j, i > 0 ? Q : P); } img.px(21, 23, P);
  for (let k = 0; k < 9; k++) for (let j = 0; j < 4; j++) img.px(7 + k * 2 + (k > 4 ? 1 : 0), 27 + j, k > 6 ? EA[3] : P);
  // a Quiet Watch chalk cross scrawled over it, and a run of soot down from the hood
  for (let s = 0; s < 10; s++) { img.px(12 + s, 19 + s, LM[2]); img.px(13 + s, 19 + s, LM[2]); img.px(21 - s, 19 + s, LM[1]); img.px(22 - s, 19 + s, LM[2]); }
  return []; });

// ---------------------------------------------------------------- sf_terrace_rail
const terraceRail = () => mk(72, 40, (img) => {
  // the coping: dressed rubble blocks of different lengths in one course
  let x = 0; for (const [w, s] of [[15, 1], [19, 2], [13, 3], [17, 4], [8, 5]]) { stone(img, x, 32, w, 8, LS, 3, { seed: s, chip: s % 2 === 1 }); x += w; }
  // three iron standards leaded into the coping, a lower bar, the round rail through their eyes with scrolled ends
  for (const sx of [6, 35, 64]) { strap(img, sx, 5, 3, 27, 2); for (let i = -1; i < 4; i++) { img.px(sx + i, 31, I[4]); img.px(sx + i, 30, I[3]); } }
  beam(img, 3, 18, 66, 2, I, 2, { end: false });
  shape(img, (s) => s.rect(3, 2, 66, 3, 1), { 1: cH(I, 2) });
  for (const [ex, d] of [[2, -1], [69, 1]]) { img.px(ex, 3, I[3]); img.px(ex, 4, I[2]); img.px(ex + d, 5, I[2]); img.px(ex + d, 6, I[1]); img.px(ex, 7, I[2]); }
  // a dye rag hung over the rail to dry, dull woad, in three tones of fold
  shape(img, (s) => s.poly([[42, 2], [51, 2], [52, 9], [51, 15], [48, 13], [46, 16], [43, 12], [41, 8]], 1), { 1: bx(PO, 2, { hi: 1 }) });
  for (let y = 4; y < 14; y++) { img.px(45 + (y > 9 ? 1 : 0), y, PO[1]); img.px(46 + (y > 9 ? 1 : 0), y, PO[3]); } for (let x = 42; x < 52; x++) img.px(x, 2, PO[4]);
  // rust runs from the standards' feet onto the coping
  for (const sx of [6, 35, 64]) run(img, sx, 32, 4 + (sx % 3), CU, 1);
  return []; });

export const ITEMS = [
  item('sf_bark_cart', 'A handcart of oak bark: a plank bed with a stake rack and two rails, heaped high with curled bark slabs (grey fissured outside, tan inside) poking through the stakes, a spoked wheel 28 across, shafts to the right, a prop leg; 48 high', barkCart),
  item('sf_bark_quern', 'A bark quern: a granite bedstone and runner (pecked dressing, a grinding seam) on a squared oak stand, top 32, bark in the eye, a handle peg, a spout down to a tray of ground bark on the floor', barkQuern),
  item('sf_sumac_stook', 'A stook of sumac drying: three bundles of leafy branches (dull red-brown leaflet clusters, withy ties) leaned together, 42 high, a wooden scoop of crushed leaf on the floor', sumacStook),
  item('sf_watch_lantern', 'A Lantern Watch post lamp: a tarred post with two oxblood bands and a tether ring on a dressed stone foot, a gallows arm and brace at 107, a broad-hooded iron lantern with dim horn panes on a short chain, its lowest edge at 88 (flames)', watchLantern),
  item('sf_curfew_board', "The Watch's curfew board: a black board with an oxblood frame under a gable hood on a tarred post (top 83, board centre at 60), painted in dull lime with the Watch's lantern, the curfew bell and nine hour strokes, a Quiet Watch chalk cross scrawled over it", curfewBoard),
  item('sf_terrace_rail', 'A terrace-edge rail: a course of dressed rubble coping, three iron standards leaded in, a lower bar and a round rail at 37 with scrolled ends, a dull woad rag hung over it to dry, rust runs down the coping', terraceRail),
];
