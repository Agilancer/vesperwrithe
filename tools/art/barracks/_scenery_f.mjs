// Barracks scenery F: 10 pieces hung from the vault (the engine keeps 96 clear under them) and 10 low front-layer pieces (at most 40 tall, drawn over him).
//  ceil:  sc_c_lantern_chain | sc_c_rush_hook | sc_c_oil_lamp | sc_c_bell_rope | sc_c_hoist_beam | sc_c_bridle_beam | sc_c_tin_lantern | sc_c_loft_edge | sc_c_truss_end | sc_c_loaf_net
//  front: sc_x_picket | sc_x_rope_coil | sc_x_low_pail | sc_x_gravel_clumps | sc_x_hay_tuft | sc_x_scraper_stub | sc_x_broken_crate | sc_x_puddle_plank | sc_x_chalk_tally | sc_x_mug_dice
import { mk, item, box, cylV, cylH, bar, rod, rim, ashlar, boards, stoneBox, moss, gravel, pail, rope, lantern, mug, loaf, cloth, chalk, H, idx, cl, E,
  DP, EA, BK, I, WD, ST, LM, BN, TB, HM, RG, RP, HY, WT, GR, FL, GL, LT, CL } from './_scenery_kit.mjs';

// iron chain links hanging from (x, y0) to y1: alternate face and edge links
function chain(img, x, y0, y1) { let k = 0; for (let y = y0; y < y1; y += 3, k++) { if (k % 2) { img.px(x, y, I[4]); img.px(x, y + 1, I[3]); img.px(x, y + 2, I[2]); } else { img.px(x - 1, y, I[3]); img.px(x, y, I[4]); img.px(x + 1, y, I[3]); img.px(x - 1, y + 1, I[2]); img.px(x + 1, y + 1, I[4]); img.px(x, y + 2, I[3]); } } }
const ceilPlate = (img, cx, w = 10) => { box(img, cx - (w >> 1), 0, w, 4, I, 3, { hi: 1 }); img.px(cx - (w >> 1) + 1, 1, I[5]); img.px(cx + (w >> 1) - 2, 1, I[5]); };

const lanternChain = () => mk(24, 66, (img) => {
  ceilPlate(img, 12); chain(img, 12, 4, 30);
  return [lantern(img, 12, 30, { w: 11, h: 20 })]; });

const rushHook = () => mk(24, 58, (img) => {
  ceilPlate(img, 12, 9); rod(img, 12, 4, 12, 28, I, 3, 2); for (let k = 0; k < 4; k++) { img.px(13 + (k > 1 ? 1 : 0), 6 + k * 6, I[5]); }
  rod(img, 12, 28, 12, 34, I, 3, 2); for (let i = 5; i < 20; i++) { img.px(i, 36, I[i > 12 ? 4 : 2]); img.px(i, 37, I[1]); }
  rod(img, 12, 35, 8, 30, I, 3, 1); rod(img, 13, 35, 17, 30, I, 3, 1);
  for (let y = 22; y < 35; y++) { img.px(11, y, RP[3]); img.px(12, y, HY[3]); img.px(13, y, HY[2]); }
  return [[12, 23]]; });

const oilLamp = () => mk(32, 54, (img) => {
  ceilPlate(img, 14, 9); for (let y = 4; y < 28; y += 2) { img.px(13, y, RP[2 + (y % 4 === 0 ? 1 : 0)]); img.px(14, y, RP[3]); }
  for (let j = 0; j < 3; j++) img.px(14 + (j === 1 ? 1 : 0), 26 + j, RP[3]); img.px(12, 29, I[3]); img.px(16, 29, I[3]);
  // a tin hand-lamp: a squat belly, a pinched spout to the right with the wick, a loop handle at the left
  for (let j = 0; j < 8; j++) { const hw = 6 - Math.max(0, 2 - j) * 1 + (j > 5 ? -1 : 0), x0 = 14 - hw, x1 = 14 + hw; for (let x = x0; x < x1; x++) { const u = (x - x0) / (x1 - x0); img.px(x, 30 + j, HM[cl(3 + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) + (j === 0 ? 2 : 0) - (j > 6 ? 1 : 0), 0, 5)]); } }
  for (let i = 0; i < 5; i++) img.px(20 + i, 32 + (i > 2 ? 0 : 1) - (i > 2 ? 0 : 0), HM[i > 2 ? 4 : 3]); img.px(24, 31, HM[4]); img.px(25, 30, I[1]);
  for (let j = 0; j < 4; j++) img.px(7, 31 + j, HM[2]); img.px(8, 30, HM[3]); img.px(8, 35, HM[2]);
  return [[25, 30]]; });

const bellRope = () => mk(18, 80, (img) => {
  box(img, 3, 0, 12, 4, WD, 2, { hi: 1 }); for (let j = 0; j < 4; j++) img.px(8 + (j & 1), j, DP[0]);
  for (let y = 4; y < 74; y++) { img.px(8, y, RP[3 - (y % 4 === 0 ? 1 : 0)]); img.px(9, y, RP[3]); img.px(10, y, RP[2]); }
  // the sally: a woollen grip near the foot, banded dull red, slate and bone
  for (let j = 0; j < 20; j++) for (let i = 0; i < 6; i++) { const band = Math.floor(j / 4) % 3; const R = band === 0 ? TB : band === 1 ? HM : LM; img.px(6 + i, 40 + j, idx(R, (band === 2 ? 2 : 1) + (i > 3 ? 1 : i < 1 ? -1 : 0) + (j % 4 === 3 ? -1 : 0))); }
  for (let j = 0; j < 4; j++) { img.px(7, 74 + j, RP[2]); img.px(8, 74 + j, RP[3]); img.px(10, 74 + j, RP[2]); img.px(11, 74 + j, RP[3]); } for (let i = 0; i < 6; i++) img.px(7 + i, 70, RP[3]);
});

const hoistBeam = () => mk(68, 84, (img) => {
  // an oak beam 8 deep with its end butting out over the yard, an iron strap, a pulley block hung under the nose, the rope and a hay hook
  box(img, 2, 0, 64, 8, WD, 3, { hi: 2 }); for (let i = 2; i < 66; i++) img.px(i, 0, WD[5]); for (let i = 4; i < 62; i += 9) img.px(i, 3, WD[2]);
  box(img, 3, 0, 5, 8, WD, 2); bar(img, 52, 0, 4, 8, 3); img.px(53, 2, I[5]); img.px(53, 5, I[5]);
  rod(img, 58, 8, 58, 14, I, 3, 2); box(img, 54, 14, 10, 6, I, 3, { hi: 2 });
  for (let y = 15; y < 19; y++) for (let x = 56; x < 62; x++) { const d = Math.hypot(x + 0.5 - 59, y + 0.5 - 17); if (d < 3) img.px(x, y, d < 1 ? I[0] : I[4]); }
  for (let y = 20; y < 68; y++) { img.px(57, y, RP[3 - (y % 5 === 0 ? 1 : 0)]); img.px(58, y, RP[3]); }
  for (let y = 20; y < 44; y++) { img.px(61, y, RP[3 - (y % 5 === 0 ? 1 : 0)]); img.px(62, y, RP[3]); } for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) img.px(60 + i, 44 + j, RP[3]);
  box(img, 54, 66, 8, 4, I, 3, { hi: 1 }); for (let j = 0; j < 8; j++) { img.px(57, 70 + j, I[j < 4 ? 4 : 3]); img.px(58, 70 + j, I[3]); } for (let i = 0; i < 6; i++) img.px(52 + i, 77, I[3]); for (let j = 0; j < 4; j++) img.px(52, 74 + j, I[4]);
});

const bridleBeam = () => mk(72, 54, (img) => {
  box(img, 2, 0, 68, 7, WD, 3, { hi: 2 }); for (let i = 2; i < 70; i++) img.px(i, 0, WD[5]); for (let i = 5; i < 66; i += 10) img.px(i, 3, WD[2]);
  // four bridles on wooden pegs: a leather head-loop, a browband, an iron bit ring at the foot, reins looped
  for (const [x, len] of [[10, 34], [26, 40], [42, 36], [58, 30]]) { box(img, x - 1, 6, 4, 4, WD, 4, { hi: 1 });
    for (let j = 8; j < 8 + len; j++) { const w = j < 22 ? 3 : 2; for (let i = 0; i < w; i++) img.px(x - 1 + i + (j > 28 ? 0 : 0), j, LT[2 + (i === w - 1 ? 1 : 0)]); }
    for (let k = 0; k < 4; k++) { const rr = 5, cx = x - 1 + 1; for (let a = 0; a < 8; a++) { const t = (a / 8) * Math.PI * 2; img.px(Math.round(cx + Math.cos(t) * 4), 8 + len + 4 + Math.round(Math.sin(t) * 4), I[3 + (Math.cos(t) > 0 ? 1 : 0)]); } break; } }
});

const tinLantern = () => mk(20, 50, (img) => {
  ceilPlate(img, 10, 8); chain(img, 10, 4, 18);
  // a pierced tin lantern: a ring, a cone cap, a round-cornered body with rows of 2 x 2 punched holes, a base disc
  for (let j = 0; j < 4; j++) for (let x = 10 - (1 + j); x < 10 + 1 + j; x++) img.px(x, 18 + j, HM[j === 0 ? 5 : x > 10 ? 4 : 3]);
  for (let x = 4; x < 17; x++) img.px(x, 22, HM[x > 10 ? 4 : 2]);
  for (let j = 23; j < 40; j++) for (let x = 5; x < 16; x++) { const u = (x - 5) / 10; img.px(x, j, HM[cl(3 + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0), 0, 5)]); }
  for (const y of [25, 30, 35]) for (const x of [7, 11]) { img.px(x, y, DP[0]); img.px(x + 1, y, DP[0]); img.px(x, y + 1, DP[0]); img.px(x + 1, y + 1, y === 30 && x === 7 ? E.gold[2] : DP[0]); }
  for (let x = 4; x < 17; x++) { img.px(x, 40, HM[x > 10 ? 4 : 2]); img.px(x, 41, HM[1]); }
  return [[10, 33]]; });

const loftEdge = () => mk(72, 28, (img) => {
  // floor boards seen edge-on from below-front: the plank faces, joist ends beneath, hay wisps hanging over the lip and a blunt hook
  boards(img, 1, 0, 70, 8, { vert: false, bw: 4, seed: 5, b: 3, rimR: false }); for (let j = 0; j < 8; j++) img.px(70, j, WD[4]);
  for (const x of [5, 20, 36, 52, 63]) { box(img, x, 8, 7, 8, WD, 2, { hi: 0 }); for (let j = 8; j < 16; j++) img.px(x + 6, j, WD[3]); }
  for (let i = 0; i < 68; i++) { const hh = H(i >> 2, 3, 6); if (hh > 0.55) { const len = 3 + Math.floor(H(i >> 1, 4, 6) * 7); for (let j = 0; j < len; j++) img.px(2 + i, 8 + j, j < len - 1 ? HY[2 + (i % 3 === 0 ? 1 : 0)] : HY[4]); } }
  for (let x = 24; x < 26; x++) for (let j = 8; j < 26; j++) img.px(x, j, I[2 + (x > 24 ? 1 : 0)]); img.px(24, 26, I[3]); img.px(25, 26, I[4]); img.px(23, 25, I[3]);
});

const trussEnd = () => mk(72, 54, (img) => {
  // the end of a drill-shed truss where it meets its wall plate: a wall plate, the tie beam, a principal rafter rising right, a king post and a strut, iron straps and bolts
  box(img, 1, 0, 8, 30, WD, 2, { hi: 0 }); for (let j = 0; j < 30; j++) img.px(8, j, WD[3]);
  box(img, 9, 22, 62, 9, WD, 3, { hi: 2 }); for (let i = 9; i < 71; i++) img.px(i, 22, WD[5]); for (let i = 12; i < 68; i += 11) img.px(i, 26, WD[2]);
  for (let k = 0; k < 54; k++) { const x = 9 + k, y = 21 - Math.floor(k * 0.4); for (let j = 0; j < 6; j++) img.px(x, y - j, WD[j === 5 ? 5 : j === 0 ? 2 : 3]); }
  for (let j = 0; j < 22; j++) { box(img, 44, j, 6, 1, WD, 3); img.px(49, j, WD[4]); } box(img, 43, 22, 8, 3, I, 3, { hi: 1 });
  for (let k = 0; k < 18; k++) { const x = 44 - k, y = 22 - k; for (let j = 0; j < 4; j++) img.px(x - 3 + j, y, WD[j === 0 ? 2 : j === 3 ? 4 : 3]); }
  bar(img, 12, 20, 4, 12, 3); bar(img, 23, 20, 4, 12, 3); for (const [x, y] of [[13, 24], [24, 24], [46, 12]]) { img.px(x, y, I[5]); img.px(x + 1, y, I[4]); }
  box(img, 0, 30, 10, 5, ST, 3, { hi: 2 });
});

const loafNet = () => mk(34, 56, (img) => {
  ceilPlate(img, 17, 8); rod(img, 17, 4, 17, 10, I, 3, 2); for (let j = 0; j < 4; j++) img.px(16 + (j > 1 ? 2 : 0), 10 + j, I[3]);
  // three cords gathered at the hook fall into a stepped diamond net holding six loaves
  for (let y = 12; y < 20; y++) { img.px(17 - Math.floor((y - 12) * 0.9), y, RP[3]); img.px(17 + Math.floor((y - 12) * 0.9), y, RP[3]); img.px(17, y, RP[2]); }
  for (let j = 0; j < 30; j++) { const hw = 8 + Math.round(4 * Math.sin(Math.min(1, j / 20) * Math.PI * 0.5)) - (j > 24 ? (j - 24) * 2 : 0), x0 = 17 - hw, x1 = 17 + hw; for (let x = x0; x < x1; x++) { if ((x + j) % 4 === 0 || (x - j + 80) % 4 === 0) img.px(x, 18 + j, RP[3 - (x > 17 ? 0 : 1)]); } }
  for (const [x, y] of [[8, 30], [16, 28], [24, 30], [11, 38], [20, 38], [15, 24]]) loaf(img, x, y + 4, 9);
  for (let x = 10; x < 25; x++) img.px(x, 47, RP[2]);
});

// ---------------------------------------------------------------- front layer
const picket = () => mk(68, 36, (img) => {
  // five short blunt stakes driven into the ground, a rope strung between them
  for (let k = 0; k < 5; k++) { const x = 3 + k * 15, h = 26 + (k % 2) * 3; cylV(img, x, 34 - h, 5, h, WD, 3, { grain: true, seed: k }); for (let i = 0; i < 5; i++) img.px(x + i, 34 - h, WD[5 - (i > 2 ? 0 : 1)]); for (let i = 0; i < 3; i++) img.px(x + 1 + i, 34, EA[2]); }
  for (let k = 0; k < 4; k++) rope(img, 8 + k * 15, 14, 18 + k * 15, 14, { sag: 4, w: 1 });
  gravel(img, 0, 34, 68, 3);
});

const ropeCoil = () => mk(32, 16, (img) => {
  for (let r = 0; r < 4; r++) { const y = 13 - r * 3, w = 26 - r * 3; for (let i = 0; i < w; i++) for (let j = 0; j < 3; j++) img.px(3 + r * 1.5 + i, y - j + 0, idx(RP, 2 + (j === 0 ? 1 : j === 2 ? -1 : 0) + ((i >> 1) % 3 === 0 ? 1 : 0))); }
  for (let j = 0; j < 4; j++) { img.px(29, 11 + j, RP[3]); img.px(30, 12 + j, RP[2]); }
});

const lowPail = () => mk(22, 20, (img) => { pail(img, 11, 19, 14, 13, { water: true, R: WD, b: 3 }); });

const gravelClumps = () => mk(48, 12, (img) => {
  const clump = (x, yb, n, s) => { for (let k = 0; k < n; k++) { const w = 4 + Math.floor(H(k, s, 3) * 5), h = 3 + Math.floor(H(k, s, 4) * 3), cx = x + k * 4 + Math.floor(H(k, s, 5) * 3), y = yb - h - (k % 2 ? 0 : 1) ; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0)) continue; img.px(cx + i, y + j, ST[cl(3 + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (j === h - 1 ? 1 : 0), 1, 5)]); } } };
  clump(2, 10, 3, 1); clump(20, 10, 2, 2); clump(33, 10, 3, 3);
});

const hayTuft = () => mk(30, 16, (img) => {
  for (let k = 0; k < 9; k++) { const x = 3 + k * 3 + (k % 2), len = 6 + Math.floor(H(k, 1, 6) * 7), lean = (k % 3 - 1); for (let j = 0; j < len; j++) img.px(x + Math.round(lean * j / 4), 14 - j, HY[j > len - 3 ? 4 : (k % 2 ? 3 : 2)]); img.px(x + 1, 14, HY[1]); }
  for (let i = 2; i < 28; i++) img.px(i, 14, HY[1]);
});

const scraperStub = () => mk(26, 16, (img) => {
  stoneBox(img, 2, 8, 22, 7, { seed: 4 }); for (const x of [6, 18]) cylV(img, x, 3, 3, 6, I, 3); box(img, 5, 2, 17, 3, I, 3, { hi: 2 });
});

const brokenCrate = () => mk(40, 26, (img) => {
  // a crate burst at one corner: the bottom boards, one side board snapped and leaning, a loose plank and two bent nails
  boards(img, 2, 14, 30, 10, { vert: false, bw: 5, seed: 7, b: 3, rimR: false }); for (let j = 14; j < 24; j++) { for (let i = 0; i < 3; i++) img.px(2 + i, j, WD[2 + (i > 1 ? 1 : 0)]); }
  for (let k = 0; k < 14; k++) { const x = 20 + k, y = 13 - Math.floor(k * 0.7); img.px(x, y, WD[5]); img.px(x, y + 1, WD[4]); img.px(x, y + 2, WD[3]); img.px(x, y + 3, WD[2]); }
  for (let i = 0; i < 12; i++) { img.px(24 + i, 23 - (i >> 4), WD[3]); img.px(24 + i, 24, WD[2]); }
  for (const [x, y] of [[8, 11], [14, 12]]) { img.px(x, y, I[4]); img.px(x + 1, y - 1, I[3]); img.px(x + 2, y - 2, I[4]); }
  for (let i = 4; i < 30; i += 3) img.px(i, 25, EA[2]);
});

const puddlePlank = () => mk(52, 12, (img) => {
  for (let i = 0; i < 44; i++) { const u = (i + 0.5) / 44, t = Math.max(1, Math.round(4 * Math.sin(u * Math.PI))); for (let j = 0; j < t; j++) img.px(4 + i, 9 - j, j === t - 1 ? WT[3] : WT[2]); }
  for (let i = 10; i < 18; i++) img.px(i, 6, CL[4]); for (let i = 30; i < 34; i++) img.px(i, 7, CL[3]);
  // a plank laid across the puddle on two flat stones
  for (const x of [8, 40]) { for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) img.px(x + i, 8 + j - 0, ST[cl(3 + (i > 2 ? 1 : 0) - (j === 2 ? 1 : 0), 1, 5)]); }
  box(img, 6, 5, 40, 3, WD, 3, { hi: 2 });
});

const chalkTally = () => mk(42, 14, (img) => {
  for (let j = 0; j < 10; j++) for (let i = 0; i < 38; i++) { img.px(2 + i, 3 + j, ST[j === 0 ? 5 : i === 37 ? 4 : j === 9 ? 2 : 3 + (H(i >> 2, j >> 1, 7) > 0.8 ? -1 : 0)]); }
  // two five-bar gates of tally in chalk, a loose stroke and a broken line below
  for (const x0 of [6, 22]) { for (let k = 0; k < 4; k++) for (let j = 0; j < 6; j++) img.px(x0 + k * 3, 5 + j, BN[3 - (j === 5 ? 1 : 0)]); for (let i = 0; i < 12; i++) img.px(x0 - 1 + i, 8 - (i >> 3), BN[2]); }
  for (let j = 0; j < 6; j++) img.px(35, 5 + j, BN[2]);
  for (let i = 4; i < 36; i++) if (i % 9 < 6) img.px(i, 11, BN[1]);
});

const mugDice = () => mk(28, 14, (img) => {
  for (let j = 0; j < 3; j++) for (let i = 0; i < 24; i++) { if ((i < 2 || i > 21) && j === 0) continue; img.px(2 + i, 10 + j, ST[cl(3 + (j === 0 ? 1 : 0) + (i > 20 ? 1 : 0) - (j === 2 ? 1 : 0), 1, 5)]); }
  mug(img, 5, 10);
  for (const [x, y] of [[17, 10], [22, 10]]) { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(x + i, y - 3 + j - 0, j === 0 ? LM[3] : (i === 3 ? LM[1] : LM[2])); img.px(x + 1, y - 2, DP[0]); img.px(x + 2, y - 1, DP[0]); }
});

export const ITEMS = [
  item('sc_c_lantern_chain', 'A hooded lantern on a chain from a ceiling plate (flames)', 'ceil', lanternChain),
  item('sc_c_rush_hook', 'An iron rod from a ceiling plate ending in a drip dish and clip that grips a rush light (flames)', 'ceil', rushHook),
  item('sc_c_oil_lamp', 'A tin hand-lamp hung on a rope from a bunk-room hook (flames)', 'ceil', oilLamp),
  item('sc_c_bell_rope', 'A bell rope passing through a boarded ceiling hole, a banded woollen sally and a knotted tail', 'ceil', bellRope),
  item('sc_c_hoist_beam', 'A hay-fork hoist beam with an iron-strapped nose, pulley block, rope and hay hook', 'ceil', hoistBeam),
  item('sc_c_bridle_beam', 'A beam on four wooden pegs hung with leather bridles and iron bit rings', 'ceil', bridleBeam),
  item('sc_c_tin_lantern', 'A pierced tin lantern on a chain, round holes in rows (flames)', 'ceil', tinLantern),
  item('sc_c_loft_edge', 'A hay-loft floor edge: planks, joist ends, hay wisps hanging over the lip and a blunt hook', 'ceil', loftEdge),
  item('sc_c_truss_end', 'The end of a drill-shed truss on its wall plate: tie beam, rafter, king post, strut and straps', 'ceil', trussEnd),
  item('sc_c_loaf_net', 'A rope net of six loaves hung from a ceiling hook', 'ceil', loafNet),
  item('sc_x_picket', 'A short picket of five blunt stakes with a rope strung between them', 'floor', picket, 'front'),
  item('sc_x_rope_coil', 'A coil of rope, four turns, lying on the ground', 'floor', ropeCoil, 'front'),
  item('sc_x_low_pail', 'A low water pail, 13 tall', 'floor', lowPail, 'front'),
  item('sc_x_gravel_clumps', 'Three clumps of grey gravel stones', 'floor', gravelClumps, 'front'),
  item('sc_x_hay_tuft', 'A tuft of dropped hay', 'floor', hayTuft, 'front'),
  item('sc_x_scraper_stub', 'A low boot-scraper: an iron blade on two pins in a stone stub, 14 tall', 'floor', scraperStub, 'front'),
  item('sc_x_broken_crate', 'A broken crate: floor boards, a snapped side board, a loose plank, bent nails', 'floor', brokenCrate, 'front'),
  item('sc_x_puddle_plank', 'A puddle with a plank laid across two flat stones', 'floor', puddlePlank, 'front'),
  item('sc_x_chalk_tally', 'A flagstone scratched with chalk tally gates and a broken line', 'floor', chalkTally, 'front'),
  item('sc_x_mug_dice', 'A tin mug and two bone dice on a flat stone', 'floor', mugDice, 'front'),
];
