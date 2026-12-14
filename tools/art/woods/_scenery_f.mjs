// Gallowswood scenery F (hung 61..70): things that hang from a bough or the canopy; the top row is fixed to something solid.
//  moss_curtain 44x72 | vine_ropes 38x88 | willow_fronds 58x94 | hanging_roots 48x72 | noose_bough 42x88
//  mistletoe_ball 32x36 | wasp_nest 28x46 | crow_cage 32x66 (a dead crow) | swaying_lantern 22x74 (fire) | hung_deer 42x80
import { Img, idx, H, E, LF, GR, BK, WD, EA, ST, WX, I, FL, GO, HL, WA, GL, lump, foot, logH, limb, rope, blades, clump, board, post, mossCrown, mossSide, rod, shelfF, lantern, ringF, chainV, flame, done, mk, cylTone } from './_scenery_kit.mjs';

// the bough stub every hung piece is fixed to: a limb coming in from the left
const stub = (img, x1, y = 3, w = 5) => { limb(img, 0, y - 1, x1, y + 1, w, w - 1, BK, 3); for (let x = 0; x < x1; x++) { img.px(x, y - Math.ceil(w / 2), BK[4]); } };

function mossCurtain() { return mk(44, 72, (img) => {
  stub(img, 43, 4, 6); for (let x = 2; x < 42; x++) for (let j = 0; j < 6; j++) if (img.a(x, 2 + j) === 0 && j < 4) img.px(x, 4 + j, GR[j < 2 ? 3 : 2]);
  for (let x = 1; x < 43; x += 1) { const len = 14 + Math.round(H(x >> 1, 4, 3) * 40) + (x % 9 < 3 ? 12 : 0); for (let j = 0; j < len; j++) { const sway = Math.round(Math.sin(j / 9 + x) * 1); const y = 6 + j; if (y > 71) break; const t = j / len; img.px(x + sway, y, GR[t < 0.5 ? (x % 4 < 2 ? 3 : 2) : t < 0.85 ? 2 : 1]); if (x % 4 === 3 && t < 0.7) img.px(x + sway + 1, y, GR[4]); } } }); }

function vineRopes() { return mk(38, 88, (img) => {
  stub(img, 37, 3, 5);
  for (const [x0, len, ph] of [[8, 88, 0], [19, 70, 2], [29, 80, 4]]) { for (let j = 3; j < len; j++) { const x = Math.round(x0 + Math.sin(j / 11 + ph) * 2.2); img.px(x, j, BK[3]); img.px(x + 1, j, BK[2]); if (j % 9 < 3) img.px(x - 1, j, BK[1]); } 
    for (let k = 14; k < len - 6; k += 17) { const x = Math.round(x0 + Math.sin(k / 11 + ph) * 2.2); clump(img, x + 4, k, 4, 2, GR, 3, k + x); clump(img, x - 3, k + 7, 3, 2, GR, 2, k); }
    for (let j = 0; j < 3; j++) img.px(Math.round(x0 + Math.sin(len / 11 + ph) * 2.2) + (j & 1), len + j - 1, BK[2]); } }); }

function willowFronds() { return mk(58, 94, (img) => {
  stub(img, 57, 4, 7); 
  for (let x = 2; x < 56; x += 3) { const len = 40 + Math.round(H(x, 3, 3) * 50); const ph = x * 0.7; for (let j = 0; j < len; j++) { const xx = Math.round(x + Math.sin(j / 12 + ph) * 1.6), y = 7 + j; if (y > 93) break; img.px(xx, y, GR[j < 4 ? 2 : 3]); if (j > 8 && j % 4 < 2) { const s = (j >> 2) % 2 ? 1 : -1; img.px(xx + s, y, GR[3 + (s > 0 ? 1 : -1)]); img.px(xx + 2 * s, y + 1, GR[s > 0 ? 4 : 2]); } } } }); }

function hangingRoots() { return mk(48, 72, (img) => {
  lump(img, [[0, 0], [47, 0], [47, 8], [42, 14], [34, 10], [26, 15], [18, 11], [9, 15], [0, 9]], EA, 3, { band: 2, hi: 1, tone: (x, y) => (H(x >> 1, y >> 1, 2) > 0.8 ? -1 : 0) });
  for (const [x0, len, w] of [[6, 58, 3], [14, 40, 2], [22, 66, 3], [30, 46, 2], [38, 56, 3], [44, 30, 2]]) { for (let j = 8; j < len + 8; j++) { const x = Math.round(x0 + Math.sin(j / 15 + x0) * 2), ww = w - (j > len * 0.6 ? 1 : 0) - (j > len * 0.85 ? 1 : 0); for (let i = 0; i < Math.max(1, ww); i++) img.px(x + i, j, idx(WD, 2 + (i === ww - 1 ? 1 : 0) + (j % 11 < 2 ? 1 : 0) - (i === 0 && ww > 1 ? 1 : 0))); if (j % 13 === 9) { img.px(x + w, j, WD[3]); img.px(x + w + 1, j + 1, WD[2]); } } }
  for (const x of [11, 27, 41]) for (let j = 0; j < 4; j++) img.px(x, 13 + j, EA[3 - (j >> 1)]); }); }

function nooseBough() { return mk(42, 88, (img) => {
  limb(img, 0, 5, 40, 3, 8, 5, BK, 3); for (let x = 0; x < 38; x++) img.px(x, 1, BK[4]); for (let j = 0; j < 4; j++) img.px(41, 2 + j, BK[2]);
  // a hangman's rope from a lashing round the limb: a hanging run, seven wraps in the knot, the loop below it
  for (let j = 0; j < 5; j++) { img.px(30, 8 + j, WD[2]); img.px(31, 8 + j, WD[3]); img.px(32, 8 + j, WD[4]); } for (let j = 0; j < 3; j++) { img.px(29, 7 + j * 2, WD[4]); img.px(33, 8 + j * 2, WD[2]); }
  for (let j = 13; j < 54; j++) { const x = 31 + Math.round(Math.sin((j - 13) / 20) * 1); img.px(x, j, WD[3]); img.px(x + 1, j, WD[4]); img.px(x, j + 0, WD[j % 4 < 2 ? 3 : 2]); }
  for (let k = 0; k < 7; k++) { const y = 54 + k * 2; for (let i = -2; i <= 3; i++) img.px(31 + i, y, idx(WD, 3 + (i > 1 ? 1 : i < 0 ? -1 : 0))); for (let i = -2; i <= 3; i++) img.px(31 + i, y + 1, idx(WD, 2 + (i > 1 ? 1 : 0))); }
  for (let a = 0; a < 26; a++) { const an = a / 26 * Math.PI * 2, x = Math.round(31.5 + Math.cos(an) * 8), y = Math.round(77 + Math.sin(an) * 8) - 0; if (y >= 68) { img.px(x, y, WD[3 + (Math.cos(an) > 0 ? 1 : -1)]); img.px(x, y + 1, WD[2]); } }
  }); }

function mistletoe() { return mk(32, 36, (img) => {
  limb(img, 2, 3, 29, 2, 3, 2, BK, 3); for (let j = 0; j < 7; j++) { img.px(15, 5 + j, GR[3]); img.px(16, 5 + j, GR[4]); }
  for (const [cx, cy, rx, ry, b] of [[16, 22, 13, 10, 3], [9, 19, 8, 7, 3], [23, 19, 8, 7, 4], [16, 14, 9, 6, 4], [12, 28, 7, 5, 2], [21, 28, 7, 5, 3]]) clump(img, cx, cy, rx, ry, GR, b, cx * 7 + cy);
  for (const [x, y] of [[10, 23], [18, 27], [23, 19], [14, 16], [20, 22]]) { img.px(x, y, WX[2]); img.px(x + 1, y, WX[1]); img.px(x, y + 1, WX[1]); img.px(x + 1, y + 1, WX[0]); } }); }

function waspNest() { return mk(28, 46, (img) => {
  limb(img, 0, 3, 27, 2, 3, 2, BK, 3); for (let j = 0; j < 5; j++) { img.px(12, 5 + j, ST[3]); img.px(13, 5 + j, ST[4]); }
  const rows = [[10, 4], [11, 6], [12, 8], [13, 10], [14, 11], [15, 11], [16, 10], [17, 9], [18, 8], [19, 7], [20, 6], [21, 4], [22, 3]];
  for (const [i, hw] of rows) { const y = 10 + i - 8 + 0; const yy = 8 + (i - 10) * 2.7; for (let r = 0; r < 3; r++) for (let x = 13 - hw; x < 13 + hw; x++) { const u = (x - (13 - hw) + 0.5) / (2 * hw); let t = 3 + cylTone(u) - (r === 2 ? 1 : 0); img.px(x, Math.round(yy) + r, idx(ST, t + 0)); } }
  for (let y = 12; y < 42; y += 4) for (let x = 3; x < 24; x++) if (img.a(x, y)) img.px(x, y, ST[2]);
  for (let j = 38; j < 44; j++) for (let i = 11; i < 16; i++) if (img.a(i, j - 1) || j > 40) img.px(i, j, j > 41 ? LF[0] : LF[1]); }); }

function crowCage() { return mk(32, 66, (img) => {
  limb(img, 0, 3, 31, 2, 4, 3, BK, 3); ringF(img, 16, 8, 3, I, 3, 1); chainV(img, 16, 11, 26, I);
  // an iron cage of strap hoops and bars, domed, a flat floor; a dead crow lies on it, wings slack
  for (let j = 26; j < 64; j++) { const t = (j - 26) / 38, hw = j < 36 ? 4 + (j - 26) * 1.1 : 11; for (const sx of [-1, 1]) { const x = Math.round(16 + sx * hw); img.px(x, j, I[sx > 0 ? 4 : 2]); if (hw > 6 && sx > 0) img.px(x + 1, j, I[3]); } }
  for (const x of [11, 16, 21]) for (let j = 31; j < 63; j++) img.px(x, j, I[x > 15 ? 4 : 3]); for (const y of [34, 48, 62]) for (let x = 5; x < 28; x++) img.px(x, y, I[y === 62 ? 3 : x > 16 ? 5 : 3]);
  for (let x = 5; x < 28; x++) { img.px(x, 63, I[1]); img.px(x, 64, I[2]); }
  // the crow
  lump(img, [[8, 62], [9, 57], [14, 54], [21, 55], [25, 58], [24, 62]], LF, 2, { band: 1, hi: 1 });
  for (let k = 0; k < 6; k++) { img.px(10 + k * 2, 60, LF[1]); } lump(img, [[7, 57], [4, 55], [5, 51], [9, 53]], LF, 1, { band: 1, hi: 1 }); img.px(3, 53, WX[0]); img.px(4, 53, WX[1]); img.px(8, 54, ST[3]);
  for (let k = 0; k < 4; k++) { img.px(24 + (k > 1 ? 1 : 0), 61 + 0, I[3]); }
  img.px(26, 62, ST[3]); img.px(27, 63, ST[3]); img.px(10, 63, LF[1]); }); }

function swayingLantern() { const fl = [11, 54]; return { img: mk(22, 74, (img) => {
  limb(img, 0, 3, 21, 2, 4, 3, BK, 3); for (let j = 0; j < 4; j++) { img.px(9, 5 + j, I[4]); img.px(10, 5 + j, I[2]); } ringF(img, 10, 11, 3, I, 3, 1);
  chainV(img, 10, 13, 44, I); for (let k = 0; k < 4; k++) { img.px(10, 44 + k, I[3]); } ringF(img, 11, 48, 3, I, 3, 1);
  lantern(img, 11, 50, 11, 20); }), flames: [fl] }; }

function hungDeer() { return mk(42, 80, (img) => {
  limb(img, 0, 3, 41, 2, 4, 3, BK, 3); for (let j = 0; j < 14; j++) { img.px(20, 5 + j, WD[3]); img.px(21, 5 + j, WD[4]); }
  // a gambrel stick through the hocks, then the dressed carcass hung head-down: opened ribs, flank, forelegs, neck
  limb(img, 11, 19, 31, 19, 2, 2, WD, 4);
  for (const x of [14, 28]) limb(img, x, 20, x - 1 + (x > 20 ? 2 : 0), 32, 3, 2, EA, 3);
  lump(img, [[11, 22], [31, 22], [34, 34], [33, 48], [28, 58], [21, 60], [14, 58], [9, 48], [8, 34]], EA, 4, { band: 2, tone: (x, y) => (y > 50 ? -1 : 0) });
  lump(img, [[15, 32], [27, 32], [29, 46], [25, 55], [17, 55], [13, 46]], E.blood, 0, { band: 1, hi: 0, tone: () => 0 });
  for (let y = 34; y < 54; y += 4) for (let x = 16; x < 27; x++) if (img.a(x, y)) img.px(x, y, WX[x > 21 ? 1 : 0]);
  for (const [x0, x1] of [[16, 13], [26, 29]]) limb(img, x0, 55, x1, 70, 4, 2, EA, 3);
  for (const x of [15, 27]) limb(img, x, 58, x + (x < 20 ? -1 : 1), 72, 3, 2, EA, 4); img.px(14, 73, ST[3]); img.px(28, 73, ST[3]);
  limb(img, 21, 56, 21, 68, 7, 5, EA, 4); lump(img, [[17, 66], [25, 66], [24, 74], [22, 79], [20, 79], [18, 74]], EA, 4, { band: 1, hi: 1 }); img.px(21, 77, LF[0]); img.px(22, 77, LF[0]); img.px(16, 66, EA[3]); img.px(26, 66, EA[4]); }); }

export const ITEMS = [
  { k: 'moss_curtain', title: 'Curtain of grey-green moss hanging in strands from a bough', at: 'ceil', paint: mossCurtain },
  { k: 'vine_ropes', title: 'Three woody vines hanging from a limb, leaf clusters along them', at: 'ceil', paint: vineRopes },
  { k: 'willow_fronds', title: 'Willow switches hanging from a bough in a thin curtain, leaflets along them', at: 'ceil', paint: willowFronds },
  { k: 'hanging_roots', title: 'Clod of earth under a root mat with pale roots dangling from it', at: 'ceil', paint: hangingRoots },
  { k: 'noose_bough', title: 'Bough with a hangman\'s rope: seven-turn knot and the loop beneath', at: 'ceil', paint: nooseBough },
  { k: 'mistletoe_ball', title: 'Ball of mistletoe with pale berries, hung under a twig', at: 'ceil', paint: mistletoe },
  { k: 'wasp_nest', title: 'Grey paper wasp nest hung from a twig by a short stalk, mouth below', at: 'ceil', paint: waspNest },
  { k: 'crow_cage', title: 'Iron bird cage on a chain from a bough with a dead crow lying in it', at: 'ceil', paint: crowCage },
  { k: 'swaying_lantern', title: 'Lantern on a long chain from a bough, lit', at: 'ceil', paint: swayingLantern },
  { k: 'hung_deer', title: 'Dressed deer carcass hung head-down by its hocks from a gambrel stick on a rope', at: 'ceil', paint: hungDeer },
];
