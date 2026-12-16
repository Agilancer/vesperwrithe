// Tanners' Steps scenery, FLOOR builder, part D: bark, the Watch and the terrace (a handcart of bark, a bark quern, a sack of sumac,
// a Lantern Watch post lamp, the Watch's curfew board, a terrace-edge rail). Roster: _scenery_a.mjs.
import { mk, item, shape, bx, cy, cH, ba, fl, post, beam, boards, pole, cord, strap, nail, stone, run, crust, shade, tide, vessel, skein, wheel, fire,
  H, cl, idx, up, dn, Img, WD, EA, BK, I, ST, LS, HL, CP, CPP, GL, PO, GD, GR, LM, CRM, DP, FL, WT, MS, BZ, FC, GB, BN, RB, RG, DT, BT, CU, HLM, LT, VG } from './_scenery_kit.mjs';

// a slab of oak bark lying in a heap: a long bowed strip, the grey outer face lit on top with fissures down it, the tan inner face along its
// curled lower edge; from (x0, y0) to (x1, y1), th thick
function slab(img, x0, y0, x1, y1, th, seed) { const n = Math.max(2, Math.abs(x1 - x0));
  for (let s = 0; s <= n; s++) { const u = s / n, x = Math.round(x0 + (x1 - x0) * u), y = Math.round(y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 1.5);
    for (let j = 0; j < th; j++) { let c; if (j === th - 1) c = BZ[u > 0.55 ? 4 : 3]; else if (j === 0) c = BK[(s + seed * 3) % 9 === 0 ? 3 : 4]; else c = BK[(s + seed * 2) % 5 === 0 ? 1 : 2];
      img.px(x, y + j, c); } }
  // the quill end: the slab's curl seen end-on, grey outside, tan inside, a dark hollow
  const ex = Math.min(x0, x1) === x0 ? x0 : x1, ey = ex === x0 ? y0 : y1; if (th >= 3) { img.px(ex - 1, ey, BK[4]); img.px(ex - 2, ey + 1, BK[3]); img.px(ex - 2, ey + 2, BK[3]); img.px(ex - 1, ey + 3, BZ[3]); img.px(ex, ey + 3, BZ[4]); img.px(ex - 1, ey + 1, EA[0]); img.px(ex - 1, ey + 2, EA[0]); } }

// ---------------------------------------------------------------- sf_bark_cart
const barkCart = () => mk(72, 48, (img) => {
  // the far shaft a step darker, the bed, the prop leg at the tail
  pole(img, 50, 25, 70, 20, WD, 1, 2); post(img, 5, 29, 3, 19, WD, 2, { seed: 4 });
  // the bark load heaped high over the rack: slabs crossed every way, some poking out through the stakes and over the tail
  const S = [[10, 4, 32, 3, 4], [33, 5, 51, 7, 4], [6, 10, 26, 8, 4], [25, 8, 47, 10, 4], [4, 15, 18, 13, 4], [22, 13, 38, 14, 4], [40, 12, 56, 15, 4]];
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
const barkQuern = () => mk(42, 38, (img) => {
  // a tray on the floor at the left with the ground bark heaped in it
  boards(img, 1, 33, 15, 5, WD, 2, 5, { seed: 3 }); for (let x = 1; x < 16; x++) img.px(x, 33, WD[4]);
  for (let i = 0; i < 13; i++) { const hh = Math.round(3 * Math.sin((i + 0.5) / 13 * Math.PI)); for (let j = 0; j < hh; j++) img.px(2 + i, 32 - j, BZ[j === hh - 1 ? (i > 7 ? 4 : 3) : 2]); }
  // the stand: a squared oak frame on legs, its top at 21
  for (const x of [8, 33]) post(img, x, 20, 4, 18, WD, 2, { seed: x }); beam(img, 6, 17, 32, 4, WD, 3, { seed: 7 }); beam(img, 10, 30, 23, 2, WD, 1, { seed: 8 });
  // the quernstones, two granite discs seen from a little above: the bedstone's rim and the edge of its top round the runner,
  // the runner's rim and its top face; rims rounded across their width (they are drums), lit at the right, every arris rounded
  shape(img, (sh) => sh.rect(9, 11, 28, 6, 1), { 1: cy(ST, 2) });
  shape(img, (sh) => sh.ell(22.8, 10.5, 14.2, 1.8, 1), { 1: fl(ST, 4) }); for (let x = 31; x < 37; x++) if (img.get(x, 10) === ST[4]) img.px(x, 10, ST[5]);
  // round the bedstone's lower arrises: a three-step curve each side, the new edge dark at the left, lit at the right
  for (const [x, y] of [[9, 16], [10, 16], [11, 16], [9, 15], [9, 14], [10, 15], [36, 16], [35, 16], [34, 16], [36, 15], [36, 14], [35, 15]]) img.px(x, y, 0);
  for (const [x, y] of [[10, 14], [11, 15], [12, 16]]) img.px(x, y, ST[0]); for (const [x, y] of [[35, 14], [34, 15], [33, 16]]) img.px(x, y, ST[4]);
  shape(img, (sh) => sh.rect(11, 6, 24, 5, 1), { 1: cy(ST, 3) });
  shape(img, (sh) => sh.ell(22.8, 5.2, 12.2, 2.2, 1), { 1: fl(ST, 5) }); for (let x = 27; x < 35; x++) for (let y = 3; y < 8; y++) if (img.get(x, y) === ST[5]) img.px(x, y, ST[6]);
  // round the runner's arrises the same way, top and bottom (its top face already curves round)
  for (const [x, y] of [[11, 10], [12, 10], [11, 9], [34, 10], [33, 10], [34, 9], [11, 6], [34, 6]]) img.px(x, y, 0);
  for (const [x, y] of [[12, 9], [13, 10], [12, 6]]) img.px(x, y, ST[1]); for (const [x, y] of [[33, 9], [32, 10], [33, 6]]) img.px(x, y, ST[5]);
  for (let x = 12; x < 34; x++) img.px(x, 11, x > 31 ? ST[2] : ST[0]);
  // pecked dressing on the rims, in short strokes
  for (const [x, y] of [[14, 8], [26, 8], [14, 14], [22, 15], [29, 13]]) { img.px(x, y, dn(img.get(x, y), 1)); img.px(x + 1, y, dn(img.get(x + 1, y), 1)); img.px(x + 1, y - 1, up(img.get(x + 1, y - 1), 1)); }
  // the handle peg standing near the runner's rim
  post(img, 30, 1, 2, 5, WD, 3, { seed: 1 }); img.px(30, 1, WD[4]); img.px(31, 1, WD[5]);
  // bark meal squeezed out of the gap between the stones: a pale drift all along the seam, a broad spill fanning down the
  // bedstone's rim at the left to a heap on the stand that runs over its edge, a smaller one at the right
  for (let x = 12; x < 34; x++) { img.px(x, 11, BZ[x > 28 ? 5 : 4]); if (x < 20 || x > 29) img.px(x, 12, BZ[3]); }
  for (let j = 0; j < 5; j++) for (let i = 0; i < 3 + j; i++) { const X = 13 + i - (j >> 1); if (img.a(X, 12 + j)) img.px(X, 12 + j, BZ[i >= 1 + j ? 5 : j > 2 ? 3 : 4]); }
  for (let i = 0; i < 14; i++) { const hh = Math.round(3 * Math.sin((i + 0.5) / 14 * Math.PI)); for (let j = 0; j < hh; j++) img.px(7 + i, 16 - j, BZ[j === hh - 1 ? (i > 8 ? 5 : 4) : 3]); }
  for (let j = 0; j < 3; j++) { img.px(7, 17 + j, BZ[3]); img.px(8, 17 + j, BZ[j === 2 ? 3 : 4]); }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 2 + j; i++) { const X = 30 + i; if (img.a(X, 13 + j)) img.px(X, 13 + j, BZ[i === 1 + j ? 5 : 4]); }
  for (let i = 0; i < 6; i++) { const hh = i === 0 || i === 5 ? 1 : 2; for (let j = 0; j < hh; j++) img.px(29 + i, 16 - j, BZ[j === hh - 1 ? 5 : 3]); }
  // the spout down the left to the tray
  pole(img, 9, 14, 4, 24, WD, 2, 3); for (let y = 25; y < 31; y += 2) img.px(5, y, BZ[3]);
  return []; });

// ---------------------------------------------------------------- sf_sumac_sack
// an open hessian sack of crushed sumac leaf: the mouth rolled down into a fat collar, the rust-brown leaf heaped above it, a scoop
// stuck in, a seam up its side, a merchant's mark stencilled on its belly, a little spilled at its foot
const sumacSack = () => mk(44, 37, (img) => {
  // the sack: full and sagging, ears at its bottom corners
  shape(img, (s) => s.poly([[3, 36], [4, 33], [5, 24], [7, 15], [8, 12], [29, 12], [31, 16], [32, 25], [33, 33], [34, 36]], 1), { 1: ba([FC[0], FC[1], FC[2], FC[3], FC[3]], 2) });
  for (const [x, y] of [[2, 35], [3, 34], [34, 35], [35, 34]]) img.px(x, y, FC[x > 20 ? 2 : 1]);
  for (let x = 4; x < 34; x++) img.px(x, 36, FC[x > 28 ? 1 : 0]);
  // creases falling from the collar, the side seam, a crease where it sags on the floor
  for (const [x0, y0, x1, y1] of [[12, 15, 9, 27], [24, 15, 27, 24], [18, 16, 17, 21]]) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let t = 0; t <= n; t++) { const x = Math.round(x0 + (x1 - x0) * t / n), y = Math.round(y0 + (y1 - y0) * t / n); if (img.a(x, y)) img.px(x, y, dn(img.get(x, y), 1)); if (img.a(x + 1, y)) img.px(x + 1, y, up(img.get(x + 1, y), 1)); } }
  for (let y = 16; y < 34; y++) if (y % 2 === 0) img.px(30 + (y > 27 ? 1 : 0), y, dn(img.get(30 + (y > 27 ? 1 : 0), y), 1));
  for (const [x0, x1, y] of [[7, 13, 33], [12, 18, 32], [22, 27, 33]]) for (let x = x0; x < x1; x++) img.px(x, y, dn(img.get(x, y), 1));
  // a merchant's mark stencilled on its belly in lamp-black: a staff with a four-head and a forked foot
  { const K = (x, y) => img.px(x, y, dn(img.get(x, y), 2)); for (let y = 19; y < 29; y++) K(18, y); for (let t = 1; t < 5; t++) K(18 - t, 19 + t); for (let x = 14; x < 21; x++) if (x !== 18) K(x, 24);
    K(17, 29); K(16, 30); K(19, 29); K(20, 30); }
  // the crushed leaf heaped in the mouth: rust-brown, clotted into small lumps, lit on its right
  shape(img, (s) => s.ell(18.5, 11, 11, 5.5, 1), { 1: ba(BT, 2) });
  for (const [x, y, w, c] of [[11, 9, 3, 1], [16, 7, 2, 1], [22, 8, 3, 1], [13, 12, 2, 1], [25, 11, 2, 1], [19, 10, 3, 4], [24, 7, 2, 4], [14, 8, 2, 3], [27, 9, 2, 4]]) for (let i = 0; i < w; i++) if (img.a(x + i, y)) img.px(x + i, y, BT[c]);
  // the collar: the mouth rolled down into a fat hessian roll, round in section
  shape(img, (s) => { s.rect(6, 12, 26, 4, 1); s.rect(5, 13, 1, 2, 1); s.rect(32, 13, 1, 2, 1); }, { 1: cH(FC, 1) });
  for (let x = 7; x < 31; x += 4) { img.px(x, 13, dn(img.get(x, 13), 1)); img.px(x + 1, 14, dn(img.get(x + 1, 14), 1)); }
  for (let x = 6; x < 32; x++) if (img.a(x, 16)) img.px(x, 16, dn(img.get(x, 16), 2));
  // a wooden scoop stuck in the heap, its handle up to the right
  pole(img, 21, 8, 29, 1, WD, 3, 2); for (let i = 0; i < 4; i++) img.px(19 + i, 9, WD[i > 2 ? 4 : 3]); img.px(19, 10, WD[2]); img.px(20, 10, WD[2]); img.px(21, 10, WD[3]);
  // a little spilled at its foot: a low drift of the same leaf
  shape(img, (s) => s.poly([[33, 36], [35, 33], [38, 32], [41, 34], [42, 36]], 1), { 1: ba(BT, 2) });
  for (const [x, y, c] of [[36, 34, 1], [39, 33, 4], [40, 35, 1]]) { img.px(x, y, BT[c]); img.px(x + 1, y, BT[c]); }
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
  item('sf_bark_quern', 'A bark quern: a granite bedstone and runner (drums seen from a little above with rounded arrises, pecked dressing, bark meal spilling from the gap to a heap on the stand) on a squared oak stand, top 34, a handle peg, a spout down to a tray of ground bark on the floor', barkQuern),
  item('sf_sumac_sack', "An open hessian sack of crushed sumac leaf (32 high): the mouth rolled down into a fat collar, the rust-brown leaf heaped in it with a wooden scoop stuck in, a side seam, a merchant's mark stencilled in lamp-black, a drift spilled at its foot", sumacSack),
  item('sf_watch_lantern', 'A Lantern Watch post lamp: a tarred post with two oxblood bands and a tether ring on a dressed stone foot, a gallows arm and brace at 107, a broad-hooded iron lantern with dim horn panes on a short chain, its lowest edge at 88 (flames)', watchLantern),
  item('sf_curfew_board', "The Watch's curfew board: a black board with an oxblood frame under a gable hood on a tarred post (top 83, board centre at 60), painted in dull lime with the Watch's lantern, the curfew bell and nine hour strokes, a Quiet Watch chalk cross scrawled over it", curfewBoard),
  item('sf_terrace_rail', 'A terrace-edge rail: a course of dressed rubble coping, three iron standards leaded in, a lower bar and a round rail at 37 with scrolled ends, a dull woad rag hung over it to dry, rust runs down the coping', terraceRail),
];
