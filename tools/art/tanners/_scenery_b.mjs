// Tanners' Steps scenery, FLOOR builder, part B: hides and leather (bundles, rolls, the hide horse, the beamsman's knives, the
// cordwainer's last stand, the stretching-peg bin). Roster: _scenery_a.mjs.
import { mk, item, shape, bx, cy, cH, ba, fl, post, beam, boards, pole, cord, strap, nail, stone, run, crust, shade, tide, vessel, skein, wheel, fire,
  H, cl, idx, up, dn, Img, WD, EA, BK, I, ST, LS, HL, CP, CPP, GL, PO, GD, GR, LM, CRM, DP, FL, WT, MS, BZ, FC, GB, BN, RB, RG, DT, BT, CU, HLM, LT, VG } from './_scenery_kit.mjs';
import { HP } from './_scenery_kit.mjs';
const SL = HP.steel;

// one folded hide in a pack, side-on: a slab whose left end is the rounded fold and whose right end is the hide's own ragged edge,
// hair out (short strokes along the lie), lit along its top; flaps (shanks) hang where the edge runs out
function layer(img, x0, x1, y, h, R, b, seed, flaps = []) {
  for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), rag = x > x1 - 5 ? Math.round(H(x, seed, 2) * 2) : 0, t0 = x - x0 < 2 ? 1 : 0, b0 = x - x0 < 2 ? 1 : 0;
    for (let j = t0 + rag; j < h - b0; j++) { let t = b; if (j === t0 + rag) t += 2; else if (j === t0 + rag + 1 && h > 4) t += 1; if (j === h - 1 - b0) t -= 1; if (x - x0 < 1) t -= 1; img.px(x, y + j, idx(R, t)); } }
  for (let x = x0 + 3; x < x1 - 2; x += 3 + Math.floor(H(x, seed, 4) * 3)) { const j = 2 + Math.floor(H(seed, x, 5) * Math.max(1, h - 3)); if (j < h - 1 && img.a(x, y + j)) { img.px(x, y + j, idx(R, b - 1)); if (img.a(x + 1, y + j)) img.px(x + 1, y + j, idx(R, b - 1)); } }
  for (const [fx, len] of flaps) for (let j = 0; j < len; j++) { const w = j < len - 2 ? 3 : 2; for (let i = 0; i < w; i++) img.px(fx + i + (j > len / 2 ? 1 : 0), y + h - 1 + j, idx(R, b + (i === w - 1 ? 1 : i === 0 ? -1 : 0) - (j === len - 1 ? 1 : 0))); } }
// a cord tied round the pack: down the front, a knot with two short tails
function tie(img, x, y0, y1) { for (let y = y0; y <= y1; y++) img.px(x, y, RB[(y >> 1) % 2 ? 3 : 2]); img.px(x + 1, y0, RB[3]); img.px(x - 1, y0, RB[2]);
  const ky = Math.round((y0 + y1) / 2); img.px(x - 1, ky, RB[2]); img.px(x + 1, ky, RB[3]); img.px(x + 1, ky + 1, RB[2]); img.px(x + 2, ky + 2, RB[2]); }

// ---------------------------------------------------------------- sf_hide_bundles
const hideBundles = () => mk(60, 27, (img) => {
  // two skids seen end-on
  for (const x of [8, 42]) { for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) img.px(x + i, 24 + j, WD[j === 0 ? 3 : i === 6 ? 2 : 1]); }
  // a pack of five salted hides, each folded once and laid with its fold to the left, hair out; their ragged ends and shanks to the right
  layer(img, 3, 52, 19, 5, DT, 2, 1, [[50, 4]]);
  layer(img, 5, 56, 15, 5, RG, 2, 2, [[54, 6]]);
  layer(img, 2, 49, 11, 5, EA, 3, 3, [[2, 7]]);
  layer(img, 6, 54, 7, 5, GB, 1, 4, [[52, 5]]);
  layer(img, 4, 47, 3, 5, DT, 3, 5, []);
  // the black hide's white patch, the dun hide's dark one
  for (let j = 1; j < 4; j++) for (let i = 0; i < 8 - j; i++) img.px(22 + i + j, 11 + j, GB[j === 1 ? 2 : 1]);
  for (let j = 1; j < 4; j++) for (let i = 0; i < 6; i++) if (img.a(34 + i, 7 + j)) img.px(34 + i, 7 + j, GB[0]);
  // a tail switch hanging from the top hide
  for (let y = 7; y < 16; y++) img.px(48 + (y > 12 ? 1 : 0), y, y > 13 ? EA[2] : DT[3]); img.px(49, 16, EA[1]); img.px(50, 16, EA[2]);
  // two cords crosswise, knotted on the front; wet salt crusted on the top and caught along the folds
  tie(img, 15, 2, 23); tie(img, 38, 2, 23);
  crust(img, 6, 2, 40, 2, 5, 0.55, [LM[1], LM[2], LM[3]]); for (const y of [7, 11, 15, 19]) crust(img, 3, y, 10, 2, y, 0.5, [LM[0], LM[1], LM[2]]);
  return []; });

// ---------------------------------------------------------------- sf_leather_rolls
// a roll of leather stood on end: a cylinder, the outer lap's free edge wandering down it, the hide's ragged edge at its top showing the
// flesh side's buff where it curls, thongs tied round it
function roll(img, x, top, w, foot, R, b, seed) { const sh = shape(img, (s) => { for (let i = 0; i < w; i++) { const t = top + (i === 0 || i === w - 1 ? 1 : 0) + Math.round(H(i >> 1, seed, 3) * 2); s.rect(x + i, t, 1, foot - t, 1); } }, { 1: cy(R, b) });
  for (let i = 0; i < w; i++) { let t = top; while (sh.get(x + i, t) !== 1 && t < foot) t++; img.px(x + i, t, FC[i > w * 0.6 ? 3 : 2]); if (i > 0 && i < w - 1) img.px(x + i, t + 1, idx(R, b - 1)); }
  const lx = x + Math.round(w * 0.35); for (let y = top + 4; y < foot - 1; y++) { const X = lx + Math.round(Math.sin(y * 0.25 + seed) * 0.8); if (sh.get(X, y) === 1) { img.px(X, y, idx(R, b - 2)); img.px(X + 1, y, idx(R, b + 1)); } }
  for (const ty of [top + 7, foot - 7]) { for (let i = 0; i < w; i++) if (sh.get(x + i, ty) === 1) img.px(x + i, ty, RB[i > w * 0.6 ? 3 : 2]); }
  return sh; }
const leatherRolls = () => mk(40, 32, (img) => {
  // four rolls of curried leather stood on end together: brown, black, oxblood and a natural buff, tied with thongs
  roll(img, 2, 7, 9, 32, BT, 2, 1); roll(img, 19, 9, 8, 32, BK, 3, 2);
  roll(img, 9, 2, 11, 32, LT, 2, 3); roll(img, 27, 5, 10, 32, FC, 1, 4);
  for (let y = 4; y < 32; y++) { if (img.get(9, y)) img.px(9, y, LT[0]); if (img.get(27, y)) img.px(27, y, FC[0]); }
  // a thong's tails hanging from the oxblood roll's knot
  img.px(20, 9, RB[3]); img.px(21, 10, RB[2]); img.px(21, 11, RB[2]); img.px(22, 12, RB[2]);
  return []; });

// ---------------------------------------------------------------- sf_hide_horse
const hideHorse = () => mk(50, 33, (img) => {
  // the horse: a saddle-backed ridge (high at the ends, dipped in the middle) on splayed legs, the far pair under the belly
  for (const [xt, xb] of [[8, 2], [12, 15], [37, 34], [41, 47]]) pole(img, xt, 8, xb, 32, WD, 2, 3);
  beam(img, 14, 24, 21, 2, WD, 1, { seed: 5 });
  for (let x = 1; x < 49; x++) { const u = (x - 25) / 24, y = Math.round(5 - (1 - u * u) * 2.2); for (let j = 0; j < 4; j++) img.px(x, y + j, WD[j === 0 ? 4 : j === 3 ? 1 : x > 40 ? 3 : 2]); }
  for (const x of [1, 48]) for (let y = 5; y < 8; y++) img.px(x, y, WD[x === 1 ? 1 : 4]);
  // a whole cow hide, hair on, thrown over it to drain: backbone on the ridge, the neck hanging past the left end, a forelimb and
  // a hindlimb hanging in narrow flaps, the belly edge between them, the tail down the right; brown with pale patches
  const ridge = (x) => Math.round(5 - (1 - ((x - 25) / 24) ** 2) * 2.2) - 1;
  shape(img, (s) => s.poly([[5, ridge(5)], [25, ridge(25)], [43, ridge(43)], [44, 9], [45, 16], [46, 23], [47, 30], [46, 31], [42, 31], [40, 26], [37, 23], [31, 21], [24, 21], [18, 22], [14, 25], [12, 31], [7, 31], [6, 25], [5, 18], [3, 13], [3, 8], [4, 5]], 1), { 1: bx(RG, 2, { hi: 1 }) });
  for (let x = 3; x < 46; x++) for (let y = 0; y < 30; y++) if (img.get(x, y) === RG[2] && y <= ridge(x) + 3) img.px(x, y, RG[x > 30 ? 4 : 3]);
  // the patches: big, hard-edged, one across the ridge, one on the flank running into the hindlimb, one on the neck
  for (const [cx, cy, rx, ry] of [[19, 7, 5, 3.2], [36, 15, 4.5, 5], [6, 12, 2.4, 3.5], [10, 25, 2.2, 3]]) for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, w = u * u + v * v + 0.25 * Math.sin(x * 1.7 + y * 2.3); if (w > 1 || !img.a(x, y)) continue; const c = img.get(x, y);
    img.px(x, y, c === RG[4] || c === RG[3] ? FC[4] : c === RG[1] ? FC[2] : FC[3]); }
  // soft folds running down into the flaps: a dark trough with a lit edge on its right
  for (const [x0, y0, x1, y1] of [[13, 7, 9, 29], [27, 6, 26, 19], [39, 7, 44, 29]]) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let t = 2; t <= n; t++) { const u = t / n, x = Math.round(x0 + (x1 - x0) * u + Math.sin(u * Math.PI) * 1.2), y = Math.round(y0 + (y1 - y0) * u); if (!img.a(x, y) || !img.a(x + 1, y)) continue;
      img.px(x, y, dn(img.get(x, y), 1)); img.px(x + 1, y, up(img.get(x + 1, y), 1)); } }
  // the flaps' edges curling to show the paler flesh side, and the cut ends of the limbs
  for (const [x0, x1] of [[7, 12], [42, 47]]) for (let x = x0; x < x1; x++) img.px(x, 31, FC[2]);
  for (let x = 14; x < 41; x++) { let y = 30; while (y > 0 && !img.a(x, y)) y--; if (img.a(x, y) && y > 18) img.px(x, y, x % 6 < 4 ? FC[2] : RG[1]); }
  // the tail with its switch
  for (let j = 0; j < 16; j++) img.px(45 + (j > 8 ? 1 : 0) + (j > 13 ? 1 : 0), 4 + j, RG[j < 3 ? 2 : 1]); for (const [x, y] of [[46, 20], [47, 20], [46, 21], [47, 22]]) img.px(x, y, DT[1]);
  return []; });

// ---------------------------------------------------------------- sf_knife_rack
// a two-handled knife hung level: turned handles with an iron ferrule at each end of the blade, the blade bowed by `bow` (its edge
// the lower line: a lit steel edge on the keen ones, a dull one on the blunt), an iron pin over each handle it hangs from
function knife(img, x, y, len, bow, keen) { const hl = 6;
  for (const [hx, f] of [[x, x + hl - 1], [x + len - hl, x + len - hl]]) { for (let i = 0; i < hl; i++) { const X = hx + i; if (X === f) { img.px(X, y, I[3]); img.px(X, y + 1, I[2]); img.px(X, y + 2, I[1]); continue; } img.px(X, y, WD[4]); img.px(X, y + 1, WD[3]); img.px(X, y + 2, WD[2]); } img.px(hx + 2, y - 1, I[1]); img.px(hx + 3, y - 1, I[3]); img.px(hx + 2, y - 2, I[1]); img.px(hx + 3, y - 2, I[2]); }
  for (let i = hl; i < len - hl; i++) { const u = (i - hl + 0.5) / (len - 2 * hl), dy = Math.round(Math.sin(u * Math.PI) * bow), th = keen ? 3 : 4;
    for (let j = 0; j < th; j++) img.px(x + i, y + dy + j, j === 0 ? I[4] : j === th - 1 ? (keen ? SL[3] : I[1]) : I[keen ? 3 : 2]); } }
const knifeRack = () => mk(40, 46, (img) => {
  // a backboard of dark upright boards between two posts on T feet, a rail across the top, a shelf low down
  for (let x = 5; x < 34; x += 6) post(img, x, 6, 6, 30, WD, 1, { seed: x, top: false }); for (let x = 10; x < 34; x += 6) for (let y = 6; y < 36; y++) img.px(x, y, WD[0]);
  for (const x of [2, 34]) { post(img, x, 3, 4, 40, WD, 2, { seed: x + 1 }); beam(img, x - 2, 42, 8, 4, WD, 2, { seed: 4 }); }
  beam(img, 1, 2, 38, 4, WD, 3, { seed: 6 }); beam(img, 3, 36, 34, 3, WD, 3, { seed: 7 });
  // the knives: a keen fleshing knife bowed to fit the beam, a blunt unhairing knife, a keen straight scudding knife
  knife(img, 5, 11, 30, 2, true); knife(img, 5, 20, 30, 3, false); knife(img, 7, 29, 26, 0, true);
  // the whetstone in its oil trough on the shelf, an oily run down the board under it
  beam(img, 9, 33, 16, 3, WD, 2, { seed: 8 }); for (let i = 0; i < 12; i++) { img.px(11 + i, 32, ST[i > 8 ? 5 : 4]); img.px(11 + i, 33, ST[3]); }
  run(img, 15, 39, 3, WD, 1);
  return []; });

// ---------------------------------------------------------------- sf_last_stand
const lastStand = () => mk(54, 38, (img) => {
  // the stand: an iron-bound oak block on splayed legs, an iron stem rising from it to the last
  pole(img, 8, 30, 4, 37, WD, 2, 3); pole(img, 18, 30, 22, 37, WD, 2, 3); pole(img, 13, 30, 13, 36, WD, 1, 2);
  shape(img, (s) => s.rect(5, 20, 17, 11, 1), { 1: bx(WD, 2) }); post(img, 6, 21, 15, 9, WD, 2, { seed: 3, top: false }); for (let x = 5; x < 22; x++) img.px(x, 20, WD[4]);
  strap(img, 5, 23, 17, 2, 2); strap(img, 5, 28, 17, 1, 2);
  shape(img, (s) => s.rect(12, 12, 3, 8, 1), { 1: cy(I, 2) });
  // a boot being lasted on it, toe to the right: the black upper pulled down over the last, tacked along the sole's edge, the shaft open
  shape(img, (s) => s.poly([[7, 2], [13, 2], [13, 7], [16, 7], [22, 8], [26, 9], [27, 11], [26, 13], [7, 13], [6, 9]], 1), { 1: bx(BK, 2, { hi: 1 }) });
  for (let x = 7; x < 13; x++) img.px(x, 2, BK[4]); for (let x = 8; x < 12; x++) img.px(x, 3, EA[0]);
  for (let x = 13; x < 26; x++) img.px(x, Math.round(7 + (x - 13) * 0.3), BK[4]);
  for (let x = 6; x < 27; x++) { img.px(x, 13, CRM[x > 20 ? 2 : 1]); img.px(x, 14, CRM[0]); } for (const x of [9, 13, 17, 21, 25]) img.px(x, 12, I[4]);
  for (let y = 4; y < 12; y++) img.px(12, y, BK[1]);
  // a cobbler's hammer and an awl laid on the block
  for (let i = 0; i < 8; i++) img.px(15 + i, 19, WD[4]); for (let j = 0; j < 3; j++) { img.px(13, 18 + j, I[3]); img.px(14, 18 + j, I[4]); }
  for (let i = 0; i < 4; i++) img.px(6 + i, 19, WD[3]); for (let i = 0; i < 3; i++) img.px(10 + i, 19, I[4]);
  // a pair of new boots waiting to be fetched: one stood, toe to the right; one tipped on its side
  shape(img, (s) => s.poly([[31, 21], [37, 21], [37, 31], [42, 33], [43, 37], [30, 37], [31, 32]], 1), { 1: bx(BK, 3, { hi: 1 }) });
  for (let x = 31; x < 37; x++) img.px(x, 21, BK[4]); for (let x = 32; x < 36; x++) img.px(x, 22, EA[0]); for (let x = 30; x < 44; x++) img.px(x, 37, EA[1]); for (let y = 33; y < 37; y++) img.px(31, y, EA[1]);
  shape(img, (s) => s.poly([[42, 31], [50, 31], [52, 33], [52, 37], [48, 37], [46, 35], [42, 35]], 1), { 1: bx(BK, 2, { hi: 1 }) });
  for (let y = 31; y < 36; y++) { img.px(42, y, EA[0]); img.px(43, y, BK[3]); } for (let x = 46; x < 52; x++) img.px(x, 37, EA[1]); for (let x = 44; x < 50; x++) img.px(x, 31, BK[4]);
  return []; });

// ---------------------------------------------------------------- sf_peg_bin
const pegBin = () => mk(40, 32, (img) => {
  // split oak stretching pegs crowded in the bin, heads up: flat wedges with a slanted top and a cord notch, a few leaning
  for (let k = 0; k < 9; k++) { const x = 6 + k * 3 - (k % 4 === 0 ? 1 : 0), top = 4 + Math.floor(H(k, 1, 4) * 6), lean = H(k, 2, 4) > 0.7 ? 1 : H(k, 2, 4) < 0.2 ? -1 : 0, t = 3 + (H(k, 3, 4) > 0.6 ? 1 : 0) - (k % 3 === 1 ? 1 : 0);
    for (let y = top; y < 14; y++) { const X = x + (y < top + 4 ? lean : 0); img.px(X, y, WD[t - 1]); img.px(X + 1, y, WD[t]); if (y === top + 3) { img.px(X, y, WD[0]); img.px(X + 1, y, WD[t - 2]); } }
    img.px(x + lean, top, WD[t]); img.px(x + 1 + lean, top - 1, WD[t + 1]); }
  // the bin: two corner posts and lapped boards, its top edge lit, the boards wet-dark at the foot
  post(img, 2, 10, 4, 22, WD, 2, { seed: 5 }); post(img, 30, 10, 4, 22, WD, 2, { seed: 6 });
  boards(img, 6, 13, 24, 19, WD, 2, 5, { seed: 7 }); for (let x = 6; x < 30; x++) img.px(x, 13, WD[4]);
  for (const y of [15, 25]) for (const x of [7, 28]) nail(img, x, y, I, 2);
  shade(img, 6, 27, 24, 4, -1);
  // a coil of cord hung from a nail on the left post
  for (let a = 0; a < 30; a++) { const t = a / 30 * Math.PI * 2, x = 3 + Math.round(Math.cos(t) * 3), y = 16 + Math.round(Math.sin(t) * 4); img.px(x, y, RB[t > Math.PI ? 3 : 2]); img.px(x + (Math.cos(t) > 0 ? -1 : 1), y, RB[1]); }
  nail(img, 3, 10, I, 2); img.px(3, 12, RB[3]); for (let y = 20; y < 26; y++) img.px(1, y, RB[2]);
  // the beetle: a heavy round head bound with two iron rings, its handle down to the floor, leant on the bin's right post
  pole(img, 36, 31, 34, 13, WD, 3, 2);
  shape(img, (s) => { s.rect(29, 6, 11, 8, 1); }, { 1: cH(WD, 3) }); for (const x of [30, 37]) for (let y = 6; y < 14; y++) img.px(x, y, I[x > 33 ? 3 : 2]); for (let y = 6; y < 14; y++) img.px(39, y, WD[3]);
  for (let y = 7; y < 13; y++) img.px(29, y, WD[1]);
  return []; });

export const ITEMS = [
  item('sf_hide_bundles', 'A pack of five salted hides (24 high on two skids), each folded once with its fold to the left, hair out: brown, red-brown, black with a white patch, dun, brown; their ragged ends, shanks and a tail switch to the right; roped crosswise, wet salt along the folds', hideBundles),
  item('sf_leather_rolls', 'Four rolls of curried leather stood on end together (21 to 30 tall): brown, black, oxblood and natural buff, the outer lap\'s edge wandering down each, the hide\'s ragged edge curling buff at the top, thongs tied round them', leatherRolls),
  item('sf_hide_horse', 'A hide horse: a saddle-backed ridge (top 31) on splayed legs with a whole cow hide thrown over it to drain, hair on: brown with big pale patches, the neck hanging past one end, narrow fore and hind limb flaps, the belly edge between, the flesh side curling at the edges, the tail and switch', hideHorse),
  item('sf_knife_rack', "The beamsman's knife rack: a boarded stand on T feet (46) with a keen bowed fleshing knife, a blunt unhairing knife and a straight scudding knife hung level on pegs, a whetstone in an oil trough on the shelf", knifeRack),
  item('sf_last_stand', "A cordwainer's lasting stand: an iron stem in an iron-bound oak block on splayed legs (top 36) holding a boot being lasted, its black upper pulled over the last and tacked to a pale sole; a hammer and an awl on the block, a pair of new boots, one stood and one tipped over, beside it", lastStand),
  item('sf_peg_bin', 'A plank bin (22) of split oak stretching pegs crowded heads-up (slanted heads, cord notches; to 28), a coil of cord on its left post, an iron-ringed wooden beetle leant head-up on its right', pegBin),
];
