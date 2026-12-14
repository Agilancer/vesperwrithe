// Barracks scenery D: tools, kit and the orderly room's floor pieces 31 to 40.
//  sc_f_tool_post     a short post with a hay fork, a besom and a spade leaning on it, 68 tall
//  sc_f_boot_rack     the barrack's own boot rack: two slatted shelves of plain boots standing in pairs, 40 tall (traces only, no figure)
//  sc_f_flag_chest    a banded deal chest with the colours furled across its lid in dull red and slate, 30 tall
//  sc_f_chalk_bucket  a lime-wash pail with a broad brush leaning in it, 30 tall
//  sc_f_ration_crate  a ration crate with a loosened lid, loaves showing, chalk tally marks, 32 tall
//  sc_f_bell_frame    a low timber A-frame carrying a small dull bronze bell on a headstock with a rope tail, 46 tall
//  sc_f_drill_roller  a stone drill-yard roller in an iron frame with a long T handle, 50 tall
//  sc_f_drum_stool    a plain side drum on a deal stool: wooden shell, iron hoops and rope lacing, 36 tall (no drummer)
//  sc_f_lectern       a ledger lectern: a slanted desk at 38 with an open book and a pen pot
//  sc_f_map_table     a folding trestle table at 38 with a map held down by three smooth weight stones
import { mk, item, box, cylV, cylH, bar, rod, rim, ashlar, boards, stoneBox, moss, gravel, pail, rope, crate, loaf, H, idx, cl, E,
  DP, EA, BK, I, WD, ST, LM, BN, TB, HM, RG, RP, HY, WT, GR, FL, DT, LT } from './_scenery_kit.mjs';
import { wheel } from './_scenery_c.mjs';
const BZ = E.bronze;

// a stepped leaning line: from (xb, yb) up to (xt, yt), w px wide, tones by column
function lean(img, xb, yb, xt, yt, w, cols) { for (let y = yt; y <= yb; y++) { const t = (y - yt) / (yb - yt), x = Math.round(xt + (xb - xt) * t); for (let i = 0; i < w; i++) img.px(x + i, y, cols[Math.min(cols.length - 1, i)]); } }

const toolPost = () => mk(42, 76, (img) => {
  stoneBox(img, 2, 68, 14, 7, { seed: 2 });
  cylV(img, 6, 36, 6, 33, WD, 2, { grain: true, seed: 3 }); box(img, 5, 34, 8, 3, WD, 4, { hi: 1 }); bar(img, 5, 48, 8, 2, 3);
  // a garden rake: shaft leaning on the post, a toothed head resting on the ground
  lean(img, 24, 68, 13, 8, 2, [WD[4], WD[3]]); box(img, 15, 66, 18, 3, WD, 4, { hi: 1 }); for (let k = 0; k < 6; k++) { img.px(16 + k * 3, 69, I[4]); img.px(16 + k * 3, 70, I[3]); img.px(16 + k * 3, 71, I[2]); }
  // besom: a long shaft, a bound head of birch twigs at the foot
  lean(img, 30, 70, 14, 18, 2, [WD[3], WD[2]]); for (let j = 0; j < 10; j++) { const hw = 3 + (j > 3 ? Math.floor((j - 3) / 2) : 0); for (let x = 30 - hw; x < 30 + hw + 1; x++) img.px(x, 62 + j, (x + j) % 3 === 0 ? HY[2] : (x > 30 ? HY[4] : HY[3])); } for (let x = 26; x < 35; x++) img.px(x, 62, RP[2]);
  // spade: shaft with a T grip, a flat iron blade at the foot
  lean(img, 37, 70, 15, 28, 2, [WD[4], WD[3]]); for (let j = 0; j < 12; j++) for (let x = 33; x < 41; x++) img.px(x, 60 + j, I[j < 2 ? 4 : x > 38 ? 4 : x < 35 ? 2 : 3]); box(img, 13, 26, 6, 3, WD, 4, { hi: 1 });
  gravel(img, 0, 75, 42, 3);
});

const boot = (img, x, yb, k) => { // a plain boot in profile, toe right: leg 5 wide x 10, foot 11 long x 4, heel block
  for (let j = 0; j < 10; j++) for (let i = 0; i < 5; i++) img.px(x + 1 + i, yb - 14 + j, LT[i === 4 ? 4 : i === 0 ? 1 : 3] || LT[3]);
  for (let i = 0; i < 5; i++) img.px(x + 1 + i, yb - 14, LT[4]);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 11; i++) img.px(x + i + (j < 1 ? 1 : 0), yb - 4 + j, j === 3 ? DP[1] : (i > 8 ? LT[4] : i < 2 ? LT[1] : LT[3]));
  for (let i = 5; i < 10; i++) img.px(x + i, yb - 5, LT[4 - (k % 2)]); img.px(x + 2, yb - 5, LT[2]); img.px(x + 3, yb - 5, LT[2]); };
const bootRack = () => mk(56, 44, (img) => {
  for (const x of [2, 51]) cylV(img, x, 2, 4, 40, WD, 3, { grain: true, seed: x });
  for (const y of [18, 36]) { box(img, 1, y, 54, 3, WD, 4, { hi: 2 }); for (let i = 2; i < 54; i += 7) img.px(i, y + 1, WD[2]); }
  box(img, 1, 40, 4, 2, WD, 2); box(img, 51, 40, 4, 2, WD, 2); bar(img, 4, 8, 48, 2, 3, WD);
  for (const [x, k] of [[7, 0], [19, 1], [31, 0], [43, 1]]) boot(img, x, 36, k);
  for (const [x, k] of [[11, 1], [29, 0], [40, 1]]) boot(img, x, 18, k);
});

const flagChest = () => mk(54, 38, (img) => {
  // a plain trestle board at 22 and the colours folded into a neat bundle on it: stacked layers of dull red and slate cloth with a strap
  boards(img, 2, 22, 50, 4, { vert: false, bw: 4, seed: 8, b: 3, rimR: false }); for (let i = 2; i < 52; i++) img.px(i, 22, WD[5]);
  for (const x of [8, 40]) for (let j = 26; j < 37; j++) { const sp = Math.floor((j - 26) / 4); img.px(x - sp, j, WD[2]); img.px(x - sp + 1, j, WD[3]); img.px(x - sp + 2, j, WD[3]); img.px(x - sp + 3, j, WD[4]); img.px(x + 7 + sp, j, WD[2]); img.px(x + 8 + sp, j, WD[3]); img.px(x + 9 + sp, j, WD[4]); }
  bar(img, 12, 31, 32, 2, 2, WD);
  const layers = [[TB, 1], [HM, 2], [TB, 2], [HM, 1], [TB, 1]];
  layers.forEach(([R, t], k) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 40 - (k === 4 ? 6 : 0); i++) img.px(6 + i + (k === 4 ? 3 : 0), 21 - k * 4 - j + 0, idx(R, t + (j === 3 ? 1 : j === 0 ? -1 : 0) + (i > 36 ? 1 : 0) - (i < 2 ? 1 : 0))); });
  for (let j = 1; j < 21; j++) for (const x of [16, 31]) img.px(x, j, RP[3]);
});

const chalkBucket = () => mk(32, 36, (img) => {
  pail(img, 12, 34, 17, 17, { water: false, bail: true });
  for (let x = 6; x < 19; x++) img.px(x, 18, LM[3]);
  // a broad wash brush leaning in the pail: tapered handle, a wide bristle head dipped in lime
  lean(img, 14, 20, 24, 3, 2, [WD[4], WD[3]]); for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) img.px(20 + i - 3 + (j >> 2), 1 + j, j < 3 ? WD[2] : (j > 5 ? LM[3] : (i % 3 === 0 ? RP[2] : HY[3])));
  for (let k = 0; k < 4; k++) img.px(28 + k, 34 - (k % 2), LM[2]);
});

const rationCrate = () => mk(40, 38, (img) => {
  crate(img, 3, 12, 32, 24, { seed: 9, b: 3 }); for (let i = 3; i < 35; i++) img.px(i, 12, WD[5]);
  // lid set askew and propped on loaves
  box(img, 2, 8, 30, 4, WD, 4, { hi: 2 }); for (let i = 2; i < 32; i++) img.px(i, 8, WD[5]); box(img, 31, 10, 4, 2, WD, 2);
  loaf(img, 8, 9, 9); loaf(img, 20, 9, 9);
  for (let j = 18; j < 28; j++) img.px(10, j, BN[2]); for (let i = 7; i < 14; i++) img.px(i, 18, BN[2]); for (const x of [22, 25, 28]) for (let j = 20; j < 28; j++) img.px(x, j, BN[2]);
});

const bellFrame = () => mk(46, 50, (img) => {
  // a splayed pair of posts with a cross beam, braces, and a bell hung on a headstock beam; a rope tail with a knot
  for (let j = 4; j < 48; j++) { const sp = Math.floor((j - 4) / 7); box(img, 4 - sp + 1, j, 4, 1, WD, 2); img.px(4 - sp + 4, j, WD[4]); box(img, 36 + sp - 1, j, 4, 1, WD, 2); img.px(36 + sp + 2, j, WD[4]); }
  box(img, 2, 2, 42, 5, WD, 3, { hi: 2 }); for (let i = 2; i < 44; i++) img.px(i, 2, WD[5]);
  rod(img, 6, 14, 14, 7, WD, 3, 2); rod(img, 38, 14, 31, 7, WD, 3, 2);
  // the bell: waisted, flared lip; iron straps at the crown
  for (let j = 0; j < 20; j++) { const t = j / 19, hw = 3 + 8 * Math.pow(t, 2.0) + (j > 17 ? 1 : 0); const cx = 23; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, 9 + j, BZ[cl(3 + Math.round((u < 0.15 ? -2 : u < 0.4 ? -1 : u < 0.62 ? 0 : u < 0.85 ? 1 : 0)) - (j > 17 ? 1 : 0) + (j === 0 ? 1 : 0), 1, 5)]); } }
  for (let x = 11; x < 36; x++) { img.px(x, 29, BZ[x > 24 ? 4 : 2]); } for (let x = 17; x < 30; x++) img.px(x, 18, BZ[2]);
  for (let j = 29; j < 33; j++) img.px(23, j, I[2]); img.px(22, 33, I[3]); img.px(23, 33, I[4]); img.px(24, 33, I[3]);
  bar(img, 20, 7, 7, 3, 3);
  // the rope: tied to the headstock lever and down the left post to a knot
  rope(img, 28, 9, 38, 10); for (let y = 10; y < 38; y++) { img.px(40, y, RP[2 + (y % 3 === 0 ? 1 : 0)]); } for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(39 + i, 38 + j, RP[3]);
});

const drillRoller = () => mk(60, 56, (img) => {
  // a squat stone drum on its side (36 long, 22 across, flat-topped by its shading), iron end bands, a short iron arm each side to a long T handle rising to the left
  cylH(img, 14, 32, 38, 22, ST, 3, { grain: true, seed: 3 }); for (let i = 14; i < 52; i++) img.px(i, 32, ST[5]); for (let j = 33; j < 54; j++) img.px(51, j, ST[4]);
  for (const x of [14, 48]) for (let j = 32; j < 54; j++) { img.px(x, j, I[2]); img.px(x + 1, j, I[3]); img.px(x + 2, j, I[4]); }
  for (const x of [26, 38]) for (let j = 33; j < 53; j++) if (j % 7 !== 0) img.px(x, j, ST[1]);
  box(img, 6, 40, 10, 5, I, 3, { hi: 2 }); rod(img, 10, 40, 3, 22, I, 3, 2); box(img, 0, 18, 12, 4, WD, 4, { hi: 2 });
  gravel(img, 14, 55, 38, 3);
});

const drumStool = () => mk(32, 40, (img) => {
  for (const [x, sp] of [[8, -1], [21, 1]]) for (let j = 21; j < 39; j++) { const o = Math.floor((j - 21) / 6) * sp; box(img, x + o, j, 3, 1, WD, 2); img.px(x + o + 2, j, WD[4]); }
  boards(img, 4, 18, 24, 4, { vert: false, bw: 4, seed: 5, b: 4, rimR: false }); for (let i = 4; i < 28; i++) img.px(i, 18, WD[5]);
  bar(img, 9, 30, 15, 2, 2, WD);
  // the drum: ash shell, two iron-edged hoops, V-lacing of cord, a pale head just visible as a line at the top
  for (let j = 0; j < 14; j++) for (let x = 7; x < 25; x++) { const u = (x - 7 + 0.5) / 18; img.px(x, 4 + j, WD[cl(3 + Math.round(u < 0.12 ? -2 : u < 0.3 ? -1 : u < 0.6 ? 0 : u < 0.85 ? 1 : 0), 0, 5)]); }
  for (const y of [2, 3, 17, 18]) for (let x = 6; x < 26; x++) img.px(x, y, y === 2 || y === 18 ? I[x > 16 ? 4 : 2] : I[3]);
  for (let x = 7; x < 25; x++) img.px(x, 1, LM[3]);
  for (let k = 0; k < 6; k++) { const x0 = 8 + k * 3; for (let j = 0; j < 6; j++) { img.px(x0 + Math.min(j, 5 - j) * 0 + (j < 3 ? j : 5 - j), 5 + j, RP[3]); } }
});

const lectern = () => mk(50, 54, (img) => {
  // a splay-footed post and a sloped desk rising to the right, a ledger lying open on it, a pen pot at the high end
  box(img, 11, 48, 28, 4, WD, 2, { hi: 1 }); cylV(img, 22, 24, 6, 25, WD, 3, { grain: true, seed: 6 }); box(img, 17, 21, 16, 3, WD, 4, { hi: 1 });
  for (let k = 0; k < 34; k++) { const x = 5 + k, y = 25 - Math.floor(k * 0.45); for (let j = 0; j < 4; j++) img.px(x, y + j, WD[j === 0 ? 5 : j === 3 ? 2 : 4]); }
  box(img, 5, 26, 2, 5, WD, 3, { hi: 1 });
  for (let k = 4; k < 30; k++) { const x = 5 + k, y = 24 - Math.floor(k * 0.45); img.px(x, y, k < 17 ? LM[2] : LM[3]); img.px(x, y - 1, k === 17 ? DP[1] : (k < 17 ? LM[3] : LM[3])); if (k % 3 === 1 && k !== 17) img.px(x, y, RP[1]); }
  box(img, 36, 4, 6, 8, HM, 2, { hi: 1 }); for (let i = 0; i < 3; i++) { img.px(37 + i, 1 + (i % 2), BN[2]); img.px(37 + i, 3, WD[4]); }
});

const mapTable = () => mk(64, 46, (img) => {
  // top plank and the folding X trestles (two crossed pairs seen side-on, pinned)
  boards(img, 3, 6, 58, 4, { vert: false, bw: 4, seed: 12, b: 3, rimR: false }); for (let i = 3; i < 61; i++) img.px(i, 6, WD[5]);
  for (const cx of [16, 47]) { rod(img, cx - 7, 10, cx + 7, 44, WD, 2, 3); rod(img, cx + 7, 10, cx - 7, 44, WD, 3, 3); bar(img, cx - 1, 25, 3, 3, 3); }
  // the map: a flat sheet with lines and a coast, a curled edge, three smooth stones on the corners
  for (let i = 8; i < 56; i++) { img.px(i, 5, LM[3]); img.px(i, 4, i % 9 < 5 ? LM[2] : LM[3]); }
  for (let i = 12; i < 52; i += 2) if ((i * 7) % 5 < 3) img.px(i, 4, RP[1]);
  for (const x of [10, 30, 52]) { for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { if ((i === 0 || i === 4) && (j === 0 || j === 2) && j !== 1) continue; img.px(x + i, 1 + j, j === 0 ? ST[5] : i > 2 ? ST[4] : ST[3]); } }
});

export const ITEMS = [
  item('sc_f_tool_post', 'A short post with a hay fork, a besom and a spade leaning on it', 'floor', toolPost),
  item('sc_f_boot_rack', 'The barrack boot rack: two slatted shelves of plain boots standing in pairs (no figure)', 'floor', bootRack),
  item('sc_f_flag_chest', 'A banded deal chest with the colours rolled across its lid in dull red and slate', 'floor', flagChest),
  item('sc_f_chalk_bucket', 'A lime-wash pail with a broad wash brush leaning in it', 'floor', chalkBucket),
  item('sc_f_ration_crate', 'A ration crate with a loosened lid, two loaves and chalk tally marks', 'floor', rationCrate),
  item('sc_f_bell_frame', 'A low timber A-frame with a small bronze bell on a headstock and a rope tail', 'floor', bellFrame),
  item('sc_f_drill_roller', 'A stone drill-yard roller in an iron frame with a long T handle', 'floor', drillRoller),
  item('sc_f_drum_stool', 'A plain side drum on a deal stool: iron hoops, cord lacing, no drummer', 'floor', drumStool),
  item('sc_f_lectern', 'A ledger lectern: sloped desk at 38, an open book, a pen pot', 'floor', lectern),
  item('sc_f_map_table', 'A folding trestle table at 38 with a map held by three smooth weight stones', 'floor', mapTable),
];
