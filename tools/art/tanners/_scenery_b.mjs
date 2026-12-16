// Tanners' Steps scenery, FLOOR builder, part B: hides and leather (bundles, rolls, the hide horse, the beamsman's knives, the
// cordwainer's last stand, the stretching-peg bin). Roster: _scenery_a.mjs.
import { mk, item, shape, bx, cy, cH, ba, fl, post, beam, boards, pole, cord, strap, nail, stone, run, crust, shade, tide, vessel, skein, wheel, fire,
  H, cl, idx, up, dn, Img, WD, EA, BK, I, ST, LS, HL, CP, CPP, GL, PO, GD, GR, LM, CRM, DP, FL, WT, MS, BZ, FC, GB, BN, RB, RG, DT, BT, CU, HLM, LT, VG } from './_scenery_kit.mjs';
import { HP } from './_scenery_kit.mjs';
const SL = HP.steel;

// a bundle of salted hides, side-on: the hides folded into a soft packet, so both ends are rounded folds (an inner fold line
// following each end), hair side out with its patches, the packet bulging between the cords that pinch it
function pack(img, x0, x1, top, bot, R, b, cords, patches, seed, rag = false) { const r = (bot - top) / 2, ys = [];
  for (let x = x0; x <= x1; x++) { const dl = x - x0 + 0.5, dr = x1 - x + 0.5, e = Math.min(dl, dr), ins = e < r ? r - Math.sqrt(Math.max(0, r * r - (r - e) * (r - e))) : 0;
    let pin = 0; for (const c of cords) { const d = Math.abs(x - c); pin = Math.max(pin, d === 0 ? 2 : d === 1 ? 1 : 0); }
    let yt = Math.round(top + ins) + pin, yb = Math.round(bot - ins * 0.8) - (pin > 1 ? 1 : 0);
    // a ragged end: the hides' own uneven edges, not a fold; cut in steps of 2 px, a shank hanging lower near the bottom
    if (rag && dr < 6) { yt = top + 1 + [0, 2, 1, 3, 2, 4][Math.floor(dr)] + (x1 - x > 3 ? 0 : 1); yb = bot - [0, 0, 1, 0, 2, 0][Math.floor(dr)]; }
    ys.push([x, yt, yb]);
    for (let y = yt; y <= yb; y++) { const v = (y - yt) / Math.max(1, yb - yt); let t = b + (v < 0.18 ? 2 : v < 0.4 ? 1 : v > 0.8 ? -1 : 0); if (dl < r) t -= 1; else if (dr < r && v < 0.6 && !rag) t += 1; else if (rag && dr < 6 && v < 0.5) t += 1; img.px(x, y, idx(R, t)); } }
  // the patches: big, hard-edged blobs in the paler coat, keeping each pixel's step
  for (const [cx, cy, rx, ry, P] of patches) for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v + 0.22 * Math.sin(x * 1.3 + y * 2.1 + seed) > 1 || !img.a(x, y)) continue; const k = R.indexOf(img.get(x, y)); if (k >= 0) img.px(x, y, idx(P, k)); }
  // the fold lines just inside each rounded end
  for (const [x, yt, yb] of ys) { const dl = x - x0, dr = x1 - x; if (dl === 2 || (dr === 2 && !rag)) for (let y = yt + 2; y <= yb - 2; y++) if (img.a(x, y)) img.px(x, y, dn(img.get(x, y), 1)); if (dr === 3 && !rag) for (let y = yt + 2; y <= yb - 3; y++) if (img.a(x, y)) img.px(x, y, up(img.get(x, y), 1)); }
  // the cords round it, knotted on the top front
  for (const c of cords) { const [, yt, yb] = ys[c - x0]; for (let y = yt - 1; y <= yb + 1; y++) img.px(c, y, RB[(y >> 1) % 2 ? 3 : 2]); img.px(c - 1, yt - 1, RB[2]); img.px(c + 1, yt - 1, RB[3]); img.px(c + 1, yt, RB[2]); img.px(c + 2, yt + 1, RB[2]); }
  return ys; }

// ---------------------------------------------------------------- sf_hide_bundles
const hideBundles = () => mk(60, 27, (img) => {
  // two skids seen end-on
  for (const x of [8, 42]) { for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) img.px(x + i, 24 + j, WD[j === 0 ? 3 : i === 6 ? 2 : 1]); }
  // a long bundle of brown hides with cream patches below, a shorter one of black hides with white patches laid on it
  const CRm = [FC[1], FC[2], FC[3], FC[3], FC[3]], WH = [GB[1], GB[2], GB[2], GB[3], GB[3]];
  pack(img, 2, 57, 11, 24, RG, 2, [18, 41], [[10, 18, 4, 3.5, CRm], [30, 15, 5, 3, CRm], [50, 20, 3.5, 3, CRm]], 1, true);
  // the ragged end shows the pale flesh side of the inner layers in two thin lines
  for (const y of [16, 20]) for (let x = 53; x < 57; x++) if (img.a(x, y)) img.px(x, y, FC[2]);
  pack(img, 10, 47, 2, 13, EA, 2, [22, 36], [[15, 6, 3, 3, WH], [30, 9, 4.5, 3, WH], [43, 5, 2.5, 2.5, WH]], 2);
  // wet salt caught on the tops between the cords
  for (const [x, y, w] of [[26, 3, 4], [40, 4, 3], [12, 5, 2], [8, 13, 4], [47, 12, 5], [26, 14, 3]]) for (let i = 0; i < w; i++) if (img.a(x + i, y)) { img.px(x + i, y, LM[i === w - 1 ? 3 : 2]); if (i > 0 && i < w - 1 && img.a(x + i, y + 1)) img.px(x + i, y + 1, LM[1]); }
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
const hideHorse = () => mk(64, 33, (img) => {
  // the horse: a long straight beam on an A-pair of splayed legs at each end, a cross brace in each A, a stretcher low between them
  for (const xc of [8, 55]) { pole(img, xc, 5, xc - 6, 32, WD, 2, 3); pole(img, xc, 5, xc + 5, 32, WD, 3, 3); for (let x = xc - 3; x < xc + 5; x++) { img.px(x, 21, WD[3]); img.px(x, 22, WD[1]); } }
  beam(img, 8, 26, 48, 2, WD, 1, { seed: 5 });
  for (let x = 1; x < 63; x++) for (let j = 0; j < 4; j++) img.px(x, 2 + j, WD[j === 0 ? 4 : j === 3 ? 1 : x > 50 ? 3 : 2]);
  for (let j = 0; j < 4; j++) { img.px(1, 2 + j, WD[1]); img.px(62, 2 + j, WD[j === 0 ? 5 : 4]); }
  // a tanned hide thrown over the middle of the beam, the beam bare for a good length either side: russet grain out, the backbone
  // rounding over the beam, its sides falling straight, the hem uneven with two short shank ends, the flesh side curling pale along it
  const LOBE = { 15: 1, 16: 3, 17: 5, 18: 5, 19: 3, 20: 1, 43: 1, 44: 3, 45: 5, 46: 5, 47: 3, 48: 1 }, hem = (x) => 21 + (x > 20 && x < 43 ? -Math.round(2.2 * Math.sin(Math.PI * (x - 20) / 23)) : 0) + Math.round(Math.sin(x * 0.9) * 0.6) + (LOBE[x] || 0);
  for (let x = 14; x <= 49; x++) { const e = x === 14 || x === 49; for (let y = 1; y <= hem(x); y++) { let t = 2; if (y <= 2) t = x > 38 ? 4 : 3; else if (y <= 6) t = 3; else if (y >= hem(x) - 1) t = 1; if (e) t -= 1; if (x === 48 && y > 2) t += 1; img.px(x, y, RG[cl(t, 0, 4)]); } }
  img.px(14, 1, RG[0]); img.px(49, 1, RG[2]);
  for (let x = 16; x < 48; x++) if (x % 9 < 6) img.px(x, 1, RG[1]);
  // soft folds falling straight from the beam: a dark trough, a lit edge on its right
  for (const fx of [21, 29, 37, 42]) for (let y = 7; y < hem(fx) - 1; y++) { const X = fx + (y > 14 && fx % 2 ? 1 : 0); img.px(X, y, RG[1]); if (X + 1 < 49) img.px(X + 1, y, RG[3]); }
  // the curled hem showing the flesh side, and the darker cut ends of the shanks
  for (let x = 14; x <= 49; x++) if ((x * 7) % 6 < 4) img.px(x, hem(x), FC[2]);
  for (const x of [17, 18, 45, 46]) { img.px(x, hem(x), RG[0]); img.px(x, hem(x) - 1, RG[1]); }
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
  item('sf_hide_bundles', 'Two bundles of salted hides on skids (24 high): each a soft folded packet, rounded folds at one end (the long one ragged at the other, the flesh side showing), hair side out, bulging between the two cords that pinch it; a long brown one with cream patches, a shorter black one with white patches on it; wet salt on the tops', hideBundles),
  item('sf_leather_rolls', 'Four rolls of curried leather stood on end together (21 to 30 tall): brown, black, oxblood and natural buff, the outer lap\'s edge wandering down each, the hide\'s ragged edge curling buff at the top, thongs tied round them', leatherRolls),
  item('sf_hide_horse', 'A hide horse: a long straight beam (top 31) on an A-pair of splayed legs at each end, braced, with a stretcher; a tanned russet hide thrown over its middle, the beam bare past it at both ends, its sides falling straight, an uneven hem with two short shank ends and the pale flesh side curling along it', hideHorse),
  item('sf_knife_rack', "The beamsman's knife rack: a boarded stand on T feet (46) with a keen bowed fleshing knife, a blunt unhairing knife and a straight scudding knife hung level on pegs, a whetstone in an oil trough on the shelf", knifeRack),
  item('sf_last_stand', "A cordwainer's lasting stand: an iron stem in an iron-bound oak block on splayed legs (top 36) holding a boot being lasted, its black upper pulled over the last and tacked to a pale sole; a hammer and an awl on the block, a pair of new boots, one stood and one tipped over, beside it", lastStand),
  item('sf_peg_bin', 'A plank bin (22) of split oak stretching pegs crowded heads-up (slanted heads, cord notches; to 28), a coil of cord on its left post, an iron-ringed wooden beetle leant head-up on its right', pegBin),
];
