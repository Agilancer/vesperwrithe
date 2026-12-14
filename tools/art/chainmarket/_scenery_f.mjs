// Chainmarket scenery F: ceiling pieces (10, hung from the vault) and front-layer pieces (10, at most 40 px, drawn over him).
//  sc_c_lantern 18x66 (flames) | sc_c_chain_hook 14x72 | sc_c_hoist_block 20x84 | sc_c_birdcage 24x66 | sc_c_awning_fringe 72x24
//  sc_c_strung_lanterns 72x40 (flames x3) | sc_c_scale_pair 50x70 | sc_c_festoon_scrap 70x34 | sc_c_beam_pulley 48x92 | sc_c_cobweb 28x26
//  sc_f_cask 28x32 | sc_f_chain_bundle 40x16 | sc_f_turnip_basket 28x18 | sc_f_grain_spill 32x8 | sc_f_crate_corner 30x26
//  sc_f_sack_pair 36x26 | sc_f_bucket 18x18 | sc_f_weights_pair 22x12 | sc_f_padlock_key 18x10 | sc_f_hay_bundle 32x16
import { mk, item, box, cylV, cylH, bar, rod, oak, blob, sackP, barrelP, crateP, padlock, hasp, verd, rust, chalk, chainDrop, chainSag, chainPath, link, lamp, weight, pan, balance, canvas,
  H, idx, cylTone, baleP, ST, DP, I, WD, BK, EA, GR, LF, WX, BZ, VG, GO, SK, CP, LM, MS, FL, cl } from './_scenery_kit.mjs';

const plate = (img, cx, y) => { box(img, cx - 4, y, 9, 3, I, 3, { hi: 1 }); img.px(cx - 3, y + 1, I[5]); img.px(cx + 3, y + 1, I[5]); };

const cLantern = () => mk(20, 68, (img) => {
  // a brass lantern on a chain from a ceiling plate: chain 38 long, a ring, a pierced cap, lit panes (flame is the game's)
  plate(img, 10, 0); chainDrop(img, 10, 3, 38, { s: 6, sp: 4.5 });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const d = Math.hypot(i - 2, j - 1.5); if (d > 1.1 && d < 2.6) img.px(8 + i, 36 + j, I[i > 2 ? 5 : 3]); }
  const f = lamp(img, 10, 42, 11, 20); return [f];
});
const cChainHook = () => mk(16, 74, (img) => {
  plate(img, 8, 0); chainDrop(img, 8, 3, 52, { s: 7, sp: 5 });
  for (let j = 0; j < 14; j++) { const x = j < 8 ? 8 : 8 + Math.round(Math.sin((j - 8) / 6 * Math.PI * 0.9) * 5); img.px(x, 52 + j, I[j < 3 ? 4 : 3]); img.px(x + 1, 52 + j, I[j < 3 ? 5 : 4]); img.px(x - 1, 52 + j, I[2]); }
  img.px(12, 62, I[5]); img.px(11, 66, I[4]);
});
const cHoist = () => mk(26, 86, (img) => {
  // a hoist block: ceiling plate and eye, a chain to a wooden sheave block in an iron strap, the rope running over the sheave and down on each side, a weighing hook on one fall with a knotted tail
  plate(img, 13, 0); chainDrop(img, 13, 3, 20, { s: 6, sp: 4.5 });
  box(img, 7, 20, 12, 18, WD, 3, { hi: 2 }); bar(img, 6, 18, 14, 3, 3); bar(img, 6, 36, 14, 3, 3); bar(img, 6, 18, 2, 20, 3); bar(img, 18, 18, 2, 20, 3);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const d = Math.hypot(i - 3.5, j - 3.5); if (d < 3.6) img.px(9 + i, 25 + j, d < 1.3 ? I[1] : I[cl(3 + (i > 4 && j < 4 ? 1 : 0), 0, 5)]); }
  for (let j = 38; j < 72; j++) { img.px(8, j, BK[3]); img.px(9, j, BK[2]); img.px(17, j, BK[3]); img.px(18, j, BK[2]); }
  for (let j = 72; j < 80; j++) { const x = j < 76 ? 17 : 17 + Math.round(Math.sin((j - 76) / 4 * Math.PI * 0.8) * 3); img.px(x, j, I[j < 74 ? 4 : 3]); img.px(x + 1, j, I[4]); }
  box(img, 7, 72, 4, 4, BK, 3); box(img, 6, 76, 4, 4, BK, 2);
});
const cBirdcage = () => mk(26, 68, (img) => {
  plate(img, 13, 0); chainDrop(img, 13, 3, 24, { s: 6, sp: 4.5 });
  const cx = 13, top = 26; for (let j = 0; j < 5; j++) { const hw = 2 + j * 1.5; for (let i = Math.round(cx - hw); i < Math.round(cx + hw); i++) img.px(i, top + j, I[i > cx ? 4 : 2]); }
  for (let j = 5; j < 34; j++) for (let i = -8; i <= 8; i += 3) img.px(cx + i, top + j, I[i > 3 ? 4 : i < -3 ? 2 : 3]);
  for (let i = -9; i <= 9; i++) { img.px(cx + i, top + 5, I[i > 0 ? 5 : 3]); img.px(cx + i, top + 34, I[i > 0 ? 4 : 2]); img.px(cx + i, top + 35, I[1]); }
  rod(img, cx - 8, top + 20, cx + 8, top + 20, WD, 4, 1); box(img, cx - 5, top + 28, 4, 3, BZ, 3); for (let i = 0; i < 3; i++) img.px(cx + 2 + i, top + 28, WX[1]);
});
const cAwningFringe = () => mk(72, 26, (img) => {
  // an awning's valance fringe hung from a rail: dull indigo and undyed stripes, scalloped edge, a lit top; the rail's iron loops above
  cylH(img, 0, 0, 72, 4, WD, 4, { grain: true }); canvas(img, 1, 4, 70, 20, SK, 3, WX, 0, { sw: 7, sc: 5, per: 10, ph: 2 }); for (let i = 3; i < 70; i += 14) { img.px(i, 4, I[4]); img.px(i + 1, 4, I[3]); }
});
const cStrungLanterns = () => mk(72, 44, (img) => {
  // three small hooded lanterns strung on a cord swag between two wall hooks; each hangs on its own short drop (flames)
  const fl = []; for (const x of [2, 69]) { box(img, x - 1, 0, 3, 5, I, 4, { hi: 1 }); }
  const sag = 8, cx = (x) => x; for (let i = 3; i < 69; i++) { const t = (i - 3) / 65, y = 3 + Math.round(sag * 4 * t * (1 - t)); img.px(i, y, BK[3]); img.px(i, y + 1, BK[2]); }
  for (const x of [16, 36, 56]) { const t = (x - 3) / 65, y = 3 + Math.round(sag * 4 * t * (1 - t)); for (let j = 2; j < 6; j++) img.px(x, y + j, BK[3]); const f = lamp(img, x, y + 7, 8, 14); fl.push(f); }
  return fl;
});
const cScalePair = () => mk(54, 72, (img) => {
  // two brass pans on three chains each from a ring, hung from a hook by a chain: a market scale that has been taken down
  plate(img, 27, 0); chainDrop(img, 27, 3, 14, { s: 6, sp: 4.5 }); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const d = Math.hypot(i - 1.5, j - 1.5); if (d > 0.9 && d < 2.1) img.px(25 + i, 14 + j, BZ[i > 2 ? 6 : 4]); }
  rod(img, 6, 20, 48, 20, BZ, 4, 2); box(img, 25, 17, 4, 5, BZ, 5, { hi: 1 });
  for (const x of [7, 47]) { for (let k = -1; k <= 1; k++) rod(img, x, 22, x + k * 6, 44, I, 3, 1); pan(img, x, 44, 16, 4); }
  weight(img, 47, 44, 5, 4); verd(img, 9, 20, 3);
});
const cFestoon = () => mk(72, 36, (img) => {
  // a scrap of festoon: heavy chain sagging between two ceiling hooks, a padlock closing a link at the low point
  for (const x of [2, 69]) { plate(img, x, 0); }
  chainSag(img, 3, 4, 68, 4, 20, { s: 7, sp: 5 });
  padlock(img, 32, 21, 6);
});
const cBeamPulley = () => mk(52, 94, (img) => {
  // a beam stub across the top, an iron bracket with a pulley wheel, the rope over it falling to a bale hook with a corded bale of cloth hung from it
  cylH(img, 0, 0, 52, 9, WD, 3, { grain: true, seed: 3 }); for (const x of [10, 38]) { bar(img, x, 0, 3, 9, 3); }
  bar(img, 22, 9, 3, 11, 3); bar(img, 30, 9, 3, 11, 3); bar(img, 22, 9, 11, 3, 4);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { const d = Math.hypot(i - 5.5, j - 5.5); if (d < 5.8) img.px(21 + i, 14 + j, d < 1.8 ? I[1] : d > 4.5 ? I[cl(3 + (i > 5 ? 2 : -1), 0, 5)] : I[2]); }
  for (let j = 20; j < 48; j++) { img.px(21, j, BK[3]); img.px(22, j, BK[2]); img.px(32, j, BK[3]); img.px(33, j, BK[2]); }
  for (let j = 48; j < 58; j++) { const x = j < 52 ? 32 : 32 + Math.round(Math.sin((j - 52) / 5 * Math.PI * 0.8) * 3); img.px(x, j, I[4]); img.px(x + 1, j, I[3]); }
  baleP(img, 12, 58, 36, 34, { cx: [22, 34], cy: [70, 82] });
});
const cCobweb = () => mk(30, 28, (img) => {
  // a cobweb in the corner of a beam: radial strands from the corner, three scalloped rings, a few dust-grey threads that droop
  const c = MS[2], d = MS[1];
  for (const [ex, ey] of [[28, 0], [27, 8], [22, 16], [14, 23], [6, 27], [0, 28]]) img.line(0, 0, ex, ey, d);
  for (const r of [9, 17, 25]) { let px = null; for (let k = 0; k <= 5; k++) { const [ex, ey] = [[28, 0], [27, 8], [22, 16], [14, 23], [6, 27], [0, 28]][k], ex2 = ex / 28.9 * r, ey2 = ey / 28.9 * r; if (px) img.line(px[0], px[1], Math.round(ex2 - 0.6 * (r > 9 ? 2 : 0)), Math.round(ey2 - 0.6 * (r > 9 ? 2 : 0)), c); px = [Math.round(ex2 - 0.6 * (r > 9 ? 2 : 0)), Math.round(ey2 - 0.6 * (r > 9 ? 2 : 0))]; } }
});

const fCask = () => mk(30, 32, (img) => {
  // a small cask, 30 high, bulged, with a wooden lid and a rope grip, a chalk tally; it stands in front of his path (front layer)
  barrelP(img, 15, 2, 24, 30, { b: 3, hoops: [3, 10, 20, 26] }); box(img, 5, 0, 20, 3, WD, 5, { hi: 1 }); for (let i = 8; i < 24; i += 6) img.px(i, 1, WD[3]); chalk(img, 8, 12, 9, 2, 12);
  for (let i = 0; i < 6; i++) { img.px(12 + i, 0, BK[3]); }
});
const fChainBundle = () => mk(42, 18, (img) => {
  // a bundle of chain lengths laid side by side, bound with tarred rope at three places
  [[3, 14], [3, 9], [5, 4]].forEach(([x, y], k) => { for (let i = 0, xx = x; xx < 38 - k * 2; i++, xx += 4.5) link(img, xx, y, 'h', i % 2 === 0, 6, I, 3); });
  for (const x of [12, 22, 31]) for (let j = 1; j < 17; j++) { img.px(x, j, BK[3]); img.px(x + 1, j, BK[2]); }
});
const fTurnipBasket = () => mk(30, 20, (img) => {
  for (let j = 0; j < 9; j++) { const hw = 12 - (j > 6 ? 1 : 0), x0 = 15 - hw; for (let x = x0; x < x0 + 2 * hw; x++) { const u = (x + 0.5 - x0) / (2 * hw), band = (j >> 1) % 2, gap = ((x + (band ? 2 : 0)) % 6) < 1; img.px(x, 11 + j, WD[cl(3 + (band ? 1 : 0) + (gap ? -2 : 0) + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j === 8 ? 1 : 0), 0, 5)]); } }
  box(img, 2, 10, 26, 2, WD, 4, { hi: 2 });
  for (const [cx, cy] of [[8, 8], [15, 6], [22, 8], [12, 4], [19, 4]]) { blob(img, cx, cy, 4, 4, WX, 1); for (let i = -1; i < 2; i++) img.px(cx + i, cy - 4, GR[4]); img.px(cx, cy - 5, GR[3]); }
});
const fGrainSpill = () => mk(36, 10, (img) => {
  // grain spilled from a split sack: a low heap of pale grain in three bands, two stray clumps beside it
  const prof = [0, 1, 1, 2, 3, 3, 4, 5, 5, 6, 6, 6, 6, 5, 5, 4, 4, 3, 3, 2, 2, 1, 1, 0, 0, 0, 0, 2, 2, 2, 0, 0, 1, 1, 0, 0];
  prof.forEach((h, i) => { for (let j = 0; j < h; j++) img.px(i, 9 - j, WX[j === h - 1 ? 2 : j < 2 ? 0 : 1]); });
  for (let i = 8; i < 14; i++) img.px(i, 4, WX[2]);
});
const fCrateCorner = () => mk(32, 28, (img) => {
  crateP(img, 2, 4, 28, 24, { seed: 5 }); rod(img, 6, 4, 22, 0, WD, 4, 2); rod(img, 8, 10, 14, 6, WD, 2, 1);
  for (let k = 0; k < 4; k++) { rod(img, 24 + k, 3, 28 + k, 0, BZ, 4, 1); }
});
const fSackPair = () => mk(38, 28, (img) => { sackP(img, 12, 28, 20, 22, WX, 0); sackP(img, 28, 28, 18, 18, WX, -1); chalk(img, 7, 19, 8, 1, 4); });
const fBucket = () => mk(20, 20, (img) => {
  // a stave bucket with two iron hoops and a rope bail; a ring of green water-stain in the rim
  for (let j = 0; j < 14; j++) { const hw = 6.5 - (13 - j) * 0.08, x0 = Math.round(10 - hw); for (let x = x0; x < x0 + Math.round(2 * hw); x++) { const u = (x + 0.5 - x0) / (2 * hw); let t = 3 + cylTone(u); if ((x - x0) % 4 === 0 && x > x0) t -= 1; img.px(x, 6 + j, WD[cl(t - (j === 13 ? 1 : 0), 0, 5)]); } }
  for (const y of [8, 16]) for (let x = 4; x < 17; x++) { img.px(x, y, I[x > 11 ? 5 : 3]); img.px(x, y + 1, I[x > 11 ? 4 : 2]); }
  for (let j = 0; j < 6; j++) { img.px(4 + Math.round(j * 0.4), 5 - j + (j > 3 ? 0 : 0), BK[3]); img.px(16 - Math.round(j * 0.4), 5 - j, BK[3]); } for (let i = 7; i < 14; i++) img.px(i, 0, BK[3]);
});
const fWeightsPair = () => mk(24, 14, (img) => { weight(img, 7, 13, 11, 10); weight(img, 18, 13, 8, 7); });
const fPadlockKey = () => mk(20, 11, (img) => {
  // a padlock lying on its back on the flags with its shackle open, and its key beside it
  for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { if (j === 0 || i < 2 || i > 5) img.px(1 + i, 6 + j, BZ[i > 5 ? 4 : i < 2 ? 2 : 3 + (j === 0 ? 2 : 0)]); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) img.px(1 + i, 6 + j, BZ[j === 0 ? 5 : i === 7 ? 4 : j === 3 ? 2 : 3]);
  rod(img, 3, 6, 3, 1, I, 4, 1); rod(img, 7, 6, 7, 3, I, 3, 1); img.px(4, 1, I[5]); img.px(5, 1, I[4]); img.px(6, 3, I[3]);
  for (let i = 0; i < 6; i++) img.px(11 + i, 8, BZ[4]); for (let j = 6; j < 10; j++) { img.px(16, j, BZ[3]); img.px(17, j, BZ[4]); } img.px(11, 7, BZ[5]); img.px(10, 8, BZ[5]); img.px(11, 9, BZ[3]);
});
const fHayBundle = () => mk(34, 18, (img) => {
  // a hay bundle tied with cord: strands laid along in runs of two tones, ragged ends, a cord band each side of centre
  for (let j = 0; j < 14; j++) { const hw = 15 - (j < 2 || j > 11 ? 1 : 0), x0 = Math.round(17 - hw); for (let x = x0; x < Math.round(17 + hw); x++) { const g = H((x + j * 3) >> 2, j, 7); img.px(x, 3 + j, BZ[cl(3 + (j < 3 ? 2 : j > 10 ? -1 : 1) + (g > 0.72 ? 1 : g < 0.25 ? -1 : 0), 1, 6)]); } }
  for (let k = 0; k < 6; k++) { const x = 3 + k * 5; for (let j = 0; j < 3; j++) img.px(x + (k % 2), j + (k % 3 === 0 ? 1 : 0), BZ[4 - (j > 1 ? 1 : 0)]); }
  for (const x of [9, 24]) for (let j = 3; j < 17; j++) { img.px(x, j, BK[3]); img.px(x + 1, j, BK[2]); }
});

export const ITEMS = [
  item('sc_c_lantern', 'Hanging brass lantern on a chain from a ceiling plate, lit panes (flames)', 'ceil', cLantern),
  item('sc_c_chain_hook', 'Chain from a ceiling plate ending in a heavy S hook', 'ceil', cChainHook),
  item('sc_c_hoist_block', 'Hoist block: chain to a wooden sheave block in an iron strap, rope falls either side, one with a hook and a knotted tail', 'ceil', cHoist),
  item('sc_c_birdcage', 'Hanging birdcage (empty) on a chain: domed wire cage, a perch and a seed cup', 'ceil', cBirdcage),
  item('sc_c_awning_fringe', 'Canvas awning valance on a rail: dull indigo and undyed stripes, scalloped edge', 'ceil', cAwningFringe),
  item('sc_c_strung_lanterns', 'Three small brass lanterns strung on a cord swag between two wall hooks (flames)', 'ceil', cStrungLanterns),
  item('sc_c_scale_pair', 'A brass scale taken down and hung up: beam on a chain, two pans each on three chains, a stray weight', 'ceil', cScalePair),
  item('sc_c_festoon_scrap', 'Scrap of festoon: heavy chain swagging between two ceiling plates, a padlock closing a link', 'ceil', cFestoon),
  item('sc_c_beam_pulley', 'Beam stub with an iron bracket and pulley, the rope falling to a bale hook with a corded cloth bale', 'ceil', cBeamPulley),
  item('sc_c_cobweb', 'Cobweb in the corner of a beam: radial strands and three scalloped rings', 'ceil', cCobweb),
  item('sc_f_cask', 'Small cask in front: 30 high, hoops, wooden lid and rope grip, a chalk tally', 'floor', fCask, 'front'),
  item('sc_f_chain_bundle', 'Bundle of chain lengths laid side by side and bound with tarred rope', 'floor', fChainBundle, 'front'),
  item('sc_f_turnip_basket', 'Low basket of turnips with their green tops', 'floor', fTurnipBasket, 'front'),
  item('sc_f_grain_spill', 'Grain spilled from a split sack with a scoop lying in it', 'floor', fGrainSpill, 'front'),
  item('sc_f_crate_corner', 'Broken crate with a lifted slat and straw', 'floor', fCrateCorner, 'front'),
  item('sc_f_sack_pair', 'Two grain sacks slumped together', 'floor', fSackPair, 'front'),
  item('sc_f_bucket', 'Stave bucket with two iron hoops and a rope bail', 'floor', fBucket, 'front'),
  item('sc_f_weights_pair', 'Two iron weights standing together', 'floor', fWeightsPair, 'front'),
  item('sc_f_padlock_key', 'A padlock with its shackle open lying on the flags, and its key beside it', 'floor', fPadlockKey, 'front'),
  item('sc_f_hay_bundle', 'Hay bundle tied with two cords', 'floor', fHayBundle, 'front'),
];
