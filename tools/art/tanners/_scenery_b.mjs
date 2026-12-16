// Tanners' Steps scenery, FLOOR builder, part B: hides and leather (bundles, rolls, the hide horse, the beamsman's knives, the
// cordwainer's last stand, the stretching-peg bin). Roster: _scenery_a.mjs.
import { mk, item, shape, bx, cy, cH, ba, fl, post, beam, boards, pole, cord, strap, nail, stone, run, crust, shade, tide, vessel, skein, wheel, fire,
  H, cl, idx, up, dn, Img, WD, EA, BK, I, ST, LS, HL, CP, CPP, GL, PO, GD, GR, LM, CRM, DP, FL, WT, MS, BZ, FC, GB, BN, RB, RG, DT, BT, CU, HLM, LT, VG } from './_scenery_kit.mjs';
import { HP } from './_scenery_kit.mjs';
const SL = HP.steel;

// a folded hide bundle: a soft-cornered block, hair out, lit on top and right; a fold crease across it; hair in short strokes along the lie
function bundle(img, x, y, w, h, R, b, seed) {
  shape(img, (s) => { s.rect(x + 1, y, w - 2, h, 1); s.rect(x, y + 1, w, h - 2, 1); s.rect(x + 2, y - 1, w - 5, 1, 1); }, { 1: bx(R, b, { hi: 1 }) });
  const fy = y + Math.round(h * 0.45); for (let i = 2; i < w - 3; i++) { if (H(i >> 2, seed, 3) > 0.8) continue; img.px(x + i, fy, idx(R, b - 1)); img.px(x + i, fy - 1, idx(R, b + 1)); }
  for (let j = 2; j < h - 1; j += 2) for (let i = 2 + (j % 4); i < w - 3; i += 5 + Math.floor(H(i, j, seed) * 3)) if (Math.abs(y + j - fy) > 1 && H(i, j, seed + 1) > 0.35) { img.px(x + i, y + j, idx(R, b - 1)); img.px(x + i + 1, y + j + 1, idx(R, b - 1)); }
}
// a cord tied round a bundle: down the front, a knot with two short tails
function tie(img, x, y0, y1, knot = true) { for (let y = y0; y <= y1; y++) img.px(x, y, RB[(y >> 1) % 2 ? 3 : 2]); img.px(x + 1, y0, RB[3]); img.px(x - 1, y0, RB[2]);
  if (knot) { const ky = Math.round((y0 + y1) / 2); img.px(x - 1, ky, RB[2]); img.px(x + 1, ky, RB[3]); img.px(x + 1, ky + 1, RB[2]); img.px(x + 2, ky + 2, RB[2]); } }

// ---------------------------------------------------------------- sf_hide_bundles
const hideBundles = () => mk(58, 26, (img) => {
  // the pallet: a deck of two boards on two skids seen end-on
  beam(img, 2, 21, 54, 2, WD, 2, { seed: 3 }); for (const x of [6, 44]) { for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) img.px(x + i, 23 + j, WD[j === 0 ? 2 : i === 5 ? 2 : 1]); img.px(x + 2, 24, WD[0]); img.px(x + 3, 24, WD[3]); }
  // three hides folded hair out: a brown one, a red-brown one, a black one with a white patch on top
  bundle(img, 3, 13, 31, 8, DT, 2, 1); bundle(img, 33, 12, 23, 9, RG, 2, 2);
  // a shank of the red hide pokes out of its fold at the right and hangs
  shape(img, (s) => s.poly([[54, 14], [57, 15], [57, 22], [55, 24], [54, 20]], 1), { 1: bx(RG, 2, { hi: 1 }) });
  bundle(img, 10, 5, 34, 8, EA, 3, 3);
  for (const [x0, y0, w, h] of [[22, 5, 9, 4], [26, 9, 6, 3]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; const X = x0 + i, Y = y0 + j; if (img.a(X, Y) && Y > 4) img.px(X, Y, GB[Y === 5 ? 3 : X > x0 + w - 3 ? 2 : 1]); }
  // the black hide's foreleg hangs over the brown bundle on the left, its tail switch down the front
  shape(img, (s) => s.poly([[10, 9], [14, 9], [13, 16], [11, 19], [9, 18], [9, 13]], 1), { 1: bx(EA, 3, { hi: 0 }) });
  for (let y = 12; y < 20; y++) img.px(40 + (y > 16 ? 1 : 0), y, EA[y > 17 ? 2 : 4]); img.px(40, 20, EA[3]); img.px(41, 21, EA[3]); img.px(42, 20, EA[2]);
  // cords crosswise round each bundle, knotted on the front
  tie(img, 20, 5, 12); tie(img, 35, 5, 12, false); tie(img, 24, 13, 20); tie(img, 46, 12, 20);
  // wet salt crusted on the tops and caught in the folds
  crust(img, 12, 4, 30, 2, 5, 0.5, [LM[1], LM[2], LM[3]]); crust(img, 34, 11, 20, 2, 6, 0.45, [LM[1], LM[2], LM[3]]); crust(img, 4, 12, 8, 2, 7, 0.5, [LM[1], LM[2], LM[3]]);
  return []; });

// ---------------------------------------------------------------- sf_leather_rolls
// a roll of leather seen end-on: the sheet's spiral (grain side dark, flesh side buff), a dark core, its outer lap lit on the upper right
function rollEnd(img, cx, cy0, r, R, b, seed) { for (let y = Math.floor(cy0 - r); y <= Math.ceil(cy0 + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy0, d = Math.hypot(dx, dy); if (d > r) continue; const a = Math.atan2(dy, dx), s = d + ((a + Math.PI) / (Math.PI * 2)) * 2, l = dx * 0.6 - dy * 0.8;
    let c; if (d < 1.6) c = EA[0]; else if (d > r - 1.2) c = idx(R, b + (l > r * 0.35 ? 2 : l > -r * 0.2 ? 1 : 0)); else c = Math.floor(s / 1) % 2 ? idx(R, b - 1 + (l > r * 0.4 ? 1 : 0)) : FC[l > r * 0.3 ? 3 : 2];
    img.px(x, y, c); }
  // the outer lap's free edge, and a thong's knot on top
  img.px(Math.round(cx - r * 0.7), Math.round(cy0 + r * 0.7), EA[1]); img.px(Math.round(cx - r * 0.7) + 1, Math.round(cy0 + r * 0.7), idx(R, b + 1));
  img.px(Math.round(cx + 1), Math.round(cy0 - r) - 1, RB[3]); img.px(Math.round(cx + 2), Math.round(cy0 - r) - 2, RB[2]); img.px(Math.round(cx), Math.round(cy0 - r) - 1, RB[2]); }
const leatherRolls = () => mk(46, 33, (img) => {
  // the chock under the pyramid, its ends cut square
  beam(img, 2, 29, 31, 4, WD, 2, { seed: 9 }); for (const x of [2, 32]) for (let j = 1; j < 4; j++) img.px(x, 29 + j, WD[x === 2 ? 1 : 3]);
  rollEnd(img, 10, 21.5, 7.5, LT, 2, 1); rollEnd(img, 25, 21.5, 7.5, BT, 2, 2); rollEnd(img, 17.5, 8.5, 7.5, BK, 3, 3);
  // one roll stood on end: the outer lap of oxblood curried leather, its free edge running down, two thong ties
  shape(img, (s) => { s.rect(35, 3, 10, 30, 1); s.rect(36, 2, 8, 1, 1); }, { 1: cy(LT, 3) });
  for (let y = 3; y < 33; y++) { img.px(38, y, LT[1]); img.px(39, y, LT[4]); }
  for (let x = 36; x < 44; x++) img.px(x, 2, x > 40 ? FC[3] : FC[2]);
  for (const y of [9, 24]) { for (let x = 35; x < 45; x++) img.px(x, y, RB[x > 41 ? 3 : 2]); img.px(44, y + 1, RB[2]); img.px(45, y + 2, RB[2]); }
  crust(img, 36, 28, 8, 4, 4, 0.3, [BT[1], BT[2], BT[2]]);
  return []; });

// ---------------------------------------------------------------- sf_hide_horse
const hideHorse = () => mk(46, 32, (img) => {
  // the horse: a stout ridge timber, crowned in the middle like a saddle, on two pairs of splayed legs braced by a stretcher
  for (const [xt, xb, d] of [[8, 2, -1], [10, 14, 0], [36, 32, 0], [38, 44, 1]]) pole(img, xt, 9, xb, 31, WD, 2 + d * 0, 3);
  beam(img, 4, 24, 38, 2, WD, 1, { seed: 5 });
  shape(img, (s) => s.curve([[3, 10], [12, 7], [23, 6], [34, 7], [43, 10]], 1, 4, 40), { 1: cH(WD, 2) });
  // the tanned hide thrown over it: the backbone along the ridge, the flanks falling in folds, shanks at the corners, the tail at the right
  shape(img, (s) => s.poly([[9, 8], [23, 5], [37, 8], [38, 12], [40, 19], [41, 25], [38, 23], [36, 27], [33, 22], [28, 24], [24, 21], [19, 23], [14, 21], [11, 26], [8, 22], [6, 24], [5, 17], [7, 12]], 1), { 1: bx(FC, 2, { hi: 2 }) });
  for (const [fx, top, bot] of [[11, 10, 21], [17, 8, 21], [23, 7, 20], [30, 8, 21], [35, 10, 21]]) for (let y = top; y < bot; y++) { const X = fx + Math.round(Math.sin((y - top) * 0.3 + fx) * 1.1); if (img.get(X, y) === FC[2]) { img.px(X, y, FC[1]); if (img.get(X + 1, y) === FC[2]) img.px(X + 1, y, FC[3]); } }
  for (let x = 9; x < 37; x++) { const y = 7 + Math.round(Math.pow((x - 23) / 14, 2) * 2); if (img.a(x, y)) img.px(x, y, FC[x > 26 ? 4 : 3]); }
  for (let j = 0; j < 7; j++) { img.px(39 + (j > 3 ? 1 : 0), 12 + j, FC[1]); } img.px(40, 19, DT[2]); img.px(41, 20, DT[2]); img.px(40, 20, DT[1]);
  return []; });

// ---------------------------------------------------------------- sf_knife_rack
// a two-handled knife hung level from two pegs: turned handles at each end, the blade between bowed by `bow`, its edge a lit steel line
function knife(img, x, y, len, bow, kind) { const hl = 6;
  for (const hx of [x, x + len - hl]) { for (let i = 0; i < hl; i++) { img.px(hx + i, y, WD[i === 0 || i === hl - 1 ? 3 : 4]); img.px(hx + i, y + 1, WD[i === 0 || i === hl - 1 ? 2 : 3]); img.px(hx + i, y + 2, WD[1]); } }
  for (let i = hl; i < len - hl; i++) { const u = (i - hl) / (len - 2 * hl - 1), dy = Math.round(Math.sin(u * Math.PI) * bow), th = kind === 'blunt' ? 4 : 3;
    for (let j = 0; j < th; j++) img.px(x + i, y + dy + j, j === 0 ? SL[kind === 'blunt' ? 1 : 2] : j === th - 1 ? (kind === 'blunt' ? I[2] : SL[3]) : I[kind === 'blunt' ? 2 : 3]); }
  for (const px of [x + 2, x + len - 4]) { img.px(px, y - 1, WD[4]); img.px(px + 1, y - 1, WD[5]); img.px(px, y - 2, WD[3]); img.px(px + 1, y - 2, WD[4]); } }
const knifeRack = () => mk(40, 46, (img) => {
  // a backboard of upright boards between two posts on T feet, a rail across the top, a shelf low down
  for (let x = 6; x < 34; x += 7) post(img, x, 7, 7, 29, WD, 1, { seed: x, top: false }); for (let x = 12; x < 34; x += 7) for (let y = 7; y < 36; y++) img.px(x, y, WD[0]);
  for (const x of [2, 34]) { post(img, x, 3, 4, 40, WD, 2, { seed: x + 1 }); beam(img, x - 3, 43, 10, 3, WD, 2, { seed: 4 }); }
  beam(img, 1, 3, 38, 4, WD, 3, { seed: 6 }); beam(img, 3, 36, 34, 3, WD, 3, { seed: 7 });
  // the knives: a fleshing knife (keen, bowed), an unhairing knife (blunt, thick), a scudding knife (straight)
  knife(img, 7, 12, 27, 2, 'keen'); knife(img, 7, 21, 27, 3, 'blunt'); knife(img, 9, 30, 23, 0, 'keen');
  // the whetstone in its oil trough on the shelf, an oily run down the board under it
  beam(img, 9, 33, 16, 3, WD, 2, { seed: 8 }); for (let i = 0; i < 12; i++) { img.px(11 + i, 32, ST[i > 8 ? 5 : 4]); img.px(11 + i, 33, ST[3]); }
  run(img, 15, 39, 4, WD, 1); shade(img, 22, 8, 5, 3, -1);
  return []; });

// ---------------------------------------------------------------- sf_last_stand
const lastStand = () => mk(42, 38, (img) => {
  // the stand: a squared oak block on three splayed legs (two seen), the hobbing foot's iron stem rising from it
  pole(img, 8, 30, 4, 37, WD, 2, 3); pole(img, 18, 30, 22, 37, WD, 2, 3); pole(img, 13, 30, 13, 36, WD, 1, 2);
  shape(img, (s) => s.rect(5, 20, 17, 11, 1), { 1: bx(WD, 2) }); post(img, 6, 21, 15, 9, WD, 2, { seed: 3, top: false }); for (let x = 5; x < 22; x++) img.px(x, 20, WD[4]);
  strap(img, 5, 23, 17, 2, 2); strap(img, 5, 28, 17, 1, 2);
  // the hobbing foot: an iron stem with three arms, each ending in a last's sole of a different size (a man's, a woman's, a child's)
  shape(img, (s) => { s.rect(12, 12, 3, 8, 1); s.line(13, 14, 20, 9, 1, 2); s.line(13, 14, 6, 10, 1, 2); s.rect(12, 6, 3, 6, 1);
    s.poly([[17, 6], [27, 6], [28, 7], [27, 9], [18, 9], [16, 8]], 2); s.poly([[1, 7], [9, 7], [10, 8], [9, 10], [2, 10], [1, 9]], 2); s.poly([[9, 2], [17, 2], [18, 3], [17, 5], [10, 5], [9, 4]], 2); },
    { 1: cy(I, 2), 2: bx(I, 2, { hi: 2 }) });
  for (const [x0, x1, y] of [[18, 26, 6], [2, 9, 7], [10, 17, 2]]) for (let x = x0; x <= x1; x++) img.px(x, y, I[x > x1 - 3 ? 5 : 4]);
  // a box of wooden lasts and a leather offcut over its edge
  boards(img, 25, 28, 16, 10, WD, 2, 5, { seed: 2 }); for (let x = 25; x < 41; x++) img.px(x, 28, WD[4]);
  for (const [lx, ly, w, R] of [[26, 21, 7, CRM], [32, 19, 8, CRM], [29, 23, 6, WD]]) shape(img, (s) => s.poly([[lx, ly + 7], [lx, ly + 1], [lx + 2, ly], [lx + 4, ly + 1], [lx + w - 1, ly + 4], [lx + w, ly + 7]], 1), { 1: bx(R, R === CRM ? 1 : 3, { hi: 1 }) });
  shape(img, (s) => s.poly([[33, 27], [41, 27], [41, 34], [39, 33], [37, 35], [35, 31]], 1), { 1: bx(LT, 2, { hi: 1 }) });
  return []; });

// ---------------------------------------------------------------- sf_peg_bin
const pegBin = () => mk(38, 32, (img) => {
  // split ash pegs crowded in the bin, heads up, a few leaning: pale, each lit on its right
  for (let k = 0; k < 13; k++) { const x = 5 + k * 2 - (k % 3 === 0 ? 1 : 0), top = 5 + Math.floor(H(k, 1, 4) * 5), lean = H(k, 2, 4) > 0.7 ? 1 : H(k, 2, 4) < 0.2 ? -1 : 0, t = 2 + (H(k, 3, 4) > 0.6 ? 1 : 0);
    for (let y = top; y < 14; y++) { const X = x + (y < top + 3 ? lean : 0); img.px(X, y, CRM[t - 1]); img.px(X + 1, y, CRM[t]); } img.px(x + lean, top, CRM[t]); img.px(x + 1 + lean, top, CRM[t + 1]); }
  // the bin: two corner posts and lapped boards, its top edge lit, the boards greyed where the wet stands
  post(img, 2, 10, 4, 22, WD, 2, { seed: 5 }); post(img, 27, 10, 4, 22, WD, 2, { seed: 6 });
  boards(img, 6, 13, 21, 19, WD, 2, 5, { seed: 7 }); for (let x = 6; x < 27; x++) img.px(x, 13, WD[4]);
  for (const y of [15, 25]) for (const x of [7, 25]) nail(img, x, y, I, 2);
  shade(img, 6, 27, 21, 4, -1);
  // a coil of cord hung on the left post, the beetle (mallet) leant head-up on the right
  for (let a = 0; a < 26; a++) { const t = a / 26 * Math.PI * 2, x = 3 + Math.round(Math.cos(t) * 3), y = 15 + Math.round(Math.sin(t) * 4 + 2); img.px(x, y, RB[t > Math.PI ? 3 : 2]); }
  img.px(3, 10, RB[3]); img.px(3, 11, RB[2]); for (let y = 12; y < 22; y++) img.px(1, y, RB[2]);
  pole(img, 35, 31, 33, 14, WD, 3, 2);
  shape(img, (s) => s.rect(28, 7, 10, 7, 1), { 1: cH(WD, 3) }); for (const x of [28, 36]) for (let y = 7; y < 14; y++) img.px(x, y, I[x > 30 ? 3 : 2]); for (let y = 7; y < 14; y++) img.px(37, y, WD[2]);
  return []; });

export const ITEMS = [
  item('sf_hide_bundles', 'Three salted hides folded hair out and roped crosswise on a skid pallet (26 high): a brown, a red-brown with a shank poking out, a black one with a white patch whose foreleg and tail switch hang down; wet salt in the folds', hideBundles),
  item('sf_leather_rolls', 'Rolls of curried leather: three end-on in a pyramid on a chock (spiral ends, grain side oxblood, brown or black, flesh side buff, knotted thongs) and one stood on end (31) tied with two thongs', leatherRolls),
  item('sf_hide_horse', 'A hide horse: a crowned ridge timber (top 30) on two pairs of splayed legs and a stretcher, a tanned hide thrown over it, backbone on the ridge, flanks in folds, shanks at the corners, the tail at the right', hideHorse),
  item('sf_knife_rack', "The beamsman's knife rack: a boarded stand on T feet (46) with a keen bowed fleshing knife, a blunt unhairing knife and a straight scudding knife hung level on pegs, a whetstone in an oil trough on the shelf", knifeRack),
  item('sf_last_stand', "A cordwainer's last stand: an iron hobbing foot (a man's, a woman's and a child's last on three arms) on an iron-bound oak block on splayed legs, a box of wooden lasts and a leather offcut beside it", lastStand),
  item('sf_peg_bin', 'A plank bin of split-ash stretching pegs crowded heads-up (pegs to 27), a coil of cord on its left post, a wooden beetle leant head-up on its right', pegBin),
];
