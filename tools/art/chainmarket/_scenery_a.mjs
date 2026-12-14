// Chainmarket scenery A (floor): five counter stalls and the weighing goods.
//  sc_stall_cloth 72x108 | sc_stall_spice 72x108 | sc_stall_iron 72x108 | sc_stall_rope 72x108 | sc_stall_greens 72x108
//  sc_balance_post 36x58 | sc_scale_trestle 52x62 | sc_weights_stand 46x56 | sc_crane_scale 44x100 | sc_strongbox 24x18
import { mk, item, box, cylV, cylH, bar, rod, oak, boards, blob, sackP, barrelP, weight, pan, balance, padlock, hasp, verd, rust, canvas, chainDrop, chainSag, chalk, slab, rows, link,
  H, idx, ST, DP, I, WD, BK, EA, CP, SK, GR, LF, FL, GO, WX, BZ, VG, LM, HL } from './_scenery_kit.mjs';

// the common stall frame (72 x 108): two posts, a ridge pole, a canvas band whose valance ends at 91 over the floor, a dark back, a shelf at 56, a counter at 38
function stallFrame(img, aw) {
  for (let y = 18; y < 72; y++) for (let x = 8; x < 64; x++) img.px(x, y, y < 24 ? DP[0] : DP[x < 12 ? 2 : 1]);
  boards(img, 9, 24, 54, 48, { bw: 9, b: 1, seed: 7 });
  for (let y = 18; y < 24; y++) for (let x = 9; x < 63; x++) img.px(x, y, DP[0]);
  box(img, 8, 52, 56, 3, WD, 3, { hi: 2 }); for (const x of [14, 54]) box(img, x, 55, 3, 5, WD, 2);          // the back shelf, 56 over the floor
  cylV(img, 2, 3, 6, 105, WD, 3, { grain: true }); cylV(img, 64, 3, 6, 105, WD, 3, { grain: true });
  cylH(img, 0, 2, 72, 4, WD, 4);                                                                           // the ridge pole
  canvas(img, 2, 6, 68, 12, aw[0], aw[1], aw[2], aw[3], { sw: 7, sc: 3, ph: aw[4] || 0 });                // the awning, a flat band, valance scalloped
  for (let i = 2; i < 70; i++) { img.px(i, 6, aw[0][aw[1] + 2]); }
  // the counter: worn oak top at 38 over the floor, a plank front board with a kick rail
  box(img, 3, 70, 66, 4, WD, 4, { hi: 2 }); oak(img, 6, 74, 60, 31, 3, { vert: true, bw: 10, seed: 3 }); box(img, 5, 74, 62, 2, WD, 2); box(img, 5, 104, 62, 4, WD, 2, { hi: 1 });
  for (const x of [5, 61]) bar(img, x, 74, 2, 34, 3);                                                      // iron corner straps
  for (let x = 14; x < 60; x += 10) { img.px(x, 90, I[3]); img.px(x + 1, 90, I[4]); img.px(x, 91, I[1]); }
  return { top: 70 };
}
const bolt = (img, x, y, w, h, R, b, band) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (j === 0 ? 2 : j === 1 ? 1 : j === h - 1 ? -2 : j === h - 2 ? -1 : 0) + (i === w - 1 ? 1 : 0); img.px(x + i, y + j, idx(R, t)); } if (band) for (let i = 0; i < w; i++) if (i % 8 < 3) img.px(x + i, y + (h >> 1), idx(band[0], band[1])); };

const stallCloth = () => mk(72, 108, (img) => {
  stallFrame(img, [SK, 3, WX, 0, 0]);
  // bolts of cloth lie in stacks on the back shelf (2 high) and on a rack above it
  let x = 12; for (const [R, b] of [[SK, 4], [GR, 3], [WX, 0], [BZ, 3], [CP, 1], [SK, 3]]) { bolt(img, x, 46, 8, 6, R, b, [R, b + 1]); bolt(img, x + 1, 40, 8, 6, R === SK ? GR : SK, 3); x += 8; if (x > 54) break; }
  bolt(img, 12, 34, 22, 6, WX, 1); bolt(img, 38, 34, 22, 6, BZ, 2);
  // a folded stack and a yard-rod on the counter
  for (let k = 0; k < 4; k++) { const R = [SK, GR, WX, BZ][k], b = [4, 3, 1, 3][k]; box(img, 12, 66 - k * 3, 22, 3, R, b, { hi: 1 }); }
  box(img, 46, 66, 16, 4, BZ, 3, { hi: 1 }); for (let i = 0; i < 16; i += 4) img.px(47 + i, 67, BZ[1]);    // a brass-tipped ell rod laid down
  for (let i = 0; i < 20; i++) img.px(38 + i, 62, WD[4]), img.px(38 + i, 63, WD[2]);
  for (let i = 0; i < 20; i += 5) img.px(38 + i, 62, WX[2]);
});

const stallSpice = () => mk(72, 108, (img) => {
  stallFrame(img, [WX, 0, BZ, 3, 3]);
  // stoneware jars with wooden lids along the shelf, one with a dipper
  [[12, 12, 18, EA, 4], [26, 10, 15, WD, 3], [40, 12, 20, EA, 3], [54, 8, 14, BK, 3]].forEach(([jx, jw, jh, R, b]) => { const top = 52 - jh; for (let j = 0; j < jh; j++) { const t = j / jh, hw = jw / 2 * (0.62 + 0.38 * Math.sin(Math.min(1, t * 1.5) * Math.PI * 0.55 + 0.4)); for (let i = Math.round(jx + jw / 2 - hw); i < Math.round(jx + jw / 2 + hw); i++) { const u = (i + 0.5 - (jx + jw / 2 - hw)) / (2 * hw); img.px(i, top + j, idx(R, b + (u > 0.66 ? 1 : u < 0.22 ? -1 : 0) + (j === jh - 1 ? -1 : 0))); } }
    box(img, jx + 2, top - 3, jw - 4, 3, WD, 4, { hi: 1 }); img.px(jx + (jw >> 1), top - 4, WD[2]); });
  rod(img, 33, 34, 36, 45, WD, 4, 1);
  // open sacks on the counter, rolled down at the mouth, filled with ochre, rust and green-grey spice
  [[18, BZ, 4], [38, EA, 5], [56, LF, 3]].forEach(([cx, R, b], k) => { sackP(img, cx, 70, 17, 14, WX, 0, {}); for (let i = -6; i <= 6; i++) { const hh = 3 - Math.round(Math.abs(i) / 3); for (let j = 0; j < hh; j++) img.px(cx + i, 58 - j + 1, R === LF ? GR[3 + (j === hh - 1 ? 1 : 0)] : idx(R, b + (j === hh - 1 ? 1 : 0) + (i > 2 ? 0 : -1))); } box(img, cx - 7, 58, 14, 2, WX, 1, { hi: 1 }); });
  // brass bowl and measure
  pan(img, 58, 66, 10, 3); box(img, 52, 69, 2, 1, BZ, 3);
});

const stallIron = () => mk(72, 108, (img) => {
  stallFrame(img, [SK, 3, GR, 3, 0]);
  // iron pots hung on pegs along a rear rail (at 70 to 96 over the floor, behind the counter), lock and key on a board
  cylH(img, 10, 26, 52, 2, I, 3);
  [[16, 9, 12], [30, 11, 13], [46, 8, 11]].forEach(([cx, w, h]) => { for (let j = 0; j < h; j++) { const t = j / h, hw = w / 2 * (0.72 + 0.4 * Math.sin(t * Math.PI * 0.85 + 0.3)); for (let i = Math.round(cx - hw); i < Math.round(cx + hw); i++) { const u = (i + 0.5 - (cx - hw)) / (2 * hw); img.px(i, 29 + j, I[cl(2 + (u > 0.62 ? 1 : u < 0.2 ? -1 : 0) + (j < 2 ? 1 : 0) - (j > h - 2 ? 1 : 0), 0, 5)]); } } img.px(cx, 28, I[4]); img.px(cx - 1, 28, I[2]); });
  // padlocks on a board
  box(img, 10, 38, 30, 12, WD, 2); for (let k = 0; k < 4; k++) padlock(img, 12 + k * 7, 38 + 2, 6);
  for (let k = 0; k < 3; k++) { cylH(img, 46 + k * 5, 38, 2, 10, I, 3); }
  // counter goods: a cauldron-pot, hinges laid in a row, a brass-bound padlock heap
  for (let j = 0; j < 12; j++) { const t = j / 12, hw = 9 * (0.55 + 0.45 * Math.sin(t * Math.PI * 0.8 + 0.4)); for (let i = Math.round(24 - hw); i < Math.round(24 + hw); i++) { const u = (i + 0.5 - (24 - hw)) / (2 * hw); img.px(i, 58 + j, I[cl(3 + (u > 0.64 ? 1 : u < 0.2 ? -1 : 0) + (j < 2 ? 1 : 0) - (j > 9 ? 1 : 0), 0, 5)]); } }
  for (let i = 15; i < 33; i++) img.px(i, 58, I[5]);
  bar(img, 40, 66, 24, 3, 3); bar(img, 42, 63, 20, 3, 4); bar(img, 44, 60, 16, 3, 3);
  padlock(img, 54, 56, 6);
});
const cl = (v, a, b) => Math.max(a, Math.min(b, v));

const stallRope = () => mk(72, 108, (img) => {
  stallFrame(img, [BZ, 3, WX, 0, 4]);
  // coils of rope hung on pegs on the back board: rings drawn as twisted annuli
  [[17, 34], [34, 34], [51, 34]].forEach(([cx, cy], k) => { const r = 8 - (k === 1 ? 1 : 0); for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r || d < r - 5) continue; const l = (x - cx) * 0.6 - (y - cy) * 0.8, tw = (x + y) % 3 === 0 ? -1 : 0; img.px(x, y, idx(BZ, 2 + (l > r * 0.5 ? 2 : l > 0 ? 1 : l < -r * 0.5 ? -1 : 0) + tw)); } rod(img, cx, cy - r - 1, cx, cy - r + 1, WD, 4, 1); });
  // chain lengths hung from a rail, each a few links long (chain here is goods)
  cylH(img, 9, 20, 54, 2, I, 3);
  for (const x of [14, 22, 30, 38, 46, 54]) chainDrop(img, x, 22, 22 + 8 + (x % 3) * 3, { s: 5, sp: 3.5 });
  // counter: a hawser coil laid flat (stacked rings), a cord reel and a brass-bound measure
  for (let k = 0; k < 4; k++) { const w = 26 - k, y = 69 - k * 3; for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) img.px(14 + (k >> 1) + i, y - j, idx(BZ, 3 + (j === 2 ? 1 : j === 0 ? -1 : 0) + ((i + k) % 5 === 0 ? -1 : 0))); }
  cylV(img, 50, 56, 12, 14, WD, 3); box(img, 48, 54, 16, 3, WD, 4, { hi: 1 }); box(img, 48, 69, 16, 1, WD, 2);
  for (let j = 58; j < 68; j += 2) for (let i = 51; i < 61; i++) img.px(i, j, idx(BZ, 3 + ((i + j) % 4 === 0 ? 1 : 0)));
});

const stallGreens = () => mk(72, 108, (img) => {
  stallFrame(img, [GR, 3, WX, 0, 0]);
  // crates and baskets of cabbages, leeks and turnips; the counter is stacked with them
  const cab = (cx, cy, r) => { blob(img, cx, cy, r, r, GR, 3); for (let a = 0; a < 3; a++) img.px(cx - 2 + a * 2, cy + (a % 2) - 1, GR[2]); for (let i = -r + 2; i < r - 2; i++) img.px(cx + i, cy + 1, GR[2]); };
  cab(16, 63, 7); cab(30, 64, 6); cab(43, 62, 7); cab(56, 64, 6);
  box(img, 10, 66, 52, 4, WD, 3, { hi: 1 });                                                               // tray under them
  for (let k = 0; k < 7; k++) { const x = 11 + k * 4; for (let j = 0; j < 14; j++) img.px(x, 52 - j, GR[3 + (j % 5 === 0 ? 0 : 1)]), img.px(x + 1, 52 - j, GR[4]); for (let j = 0; j < 6; j++) { img.px(x, 51 - j + 3, WX[1]); } }  // leek bundle on the shelf
  for (let k = 0; k < 4; k++) { blob(img, 46 + k * 5, 49, 3, 3, WX, 1); for (let i = -2; i < 2; i++) img.px(46 + k * 5 + i, 46, GR[3]); }
  cylH(img, 10, 28, 52, 2, WD, 3);                                                                         // a rail with a hand-scale hanging in the shade
  balance(img, 36, 33, 7, 5, { pw: 6 });
});

const balancePost = () => mk(36, 58, (img) => {
  // a beam balance on a post: stone foot, oak post, brass crossbeam with two pans, iron weights stacked on one
  box(img, 6, 52, 24, 6, ST, 4, { hi: 2 }); for (let i = 7; i < 29; i += 8) img.px(i, 57, ST[2]);
  cylV(img, 15, 14, 6, 38, WD, 3, { grain: true }); box(img, 13, 48, 10, 4, WD, 4, { hi: 1 });
  for (let j = 0; j < 4; j++) img.px(17, 10 + j, BZ[4]);                                                    // pivot knob
  balance(img, 18, 14, 14, 18, { tilt: 2, pw: 11 });
  weight(img, 31, 48, 7, 6); weight(img, 31, 41, 5, 4); sackP(img, 5, 49, 8, 8, WX, 0);
  verd(img, 16, 16, 5);
});

const scaleTrestle = () => mk(52, 62, (img) => {
  // a trestle table, top at 36: plank top, splayed trestle legs with a stretcher; on it a small counter scale and a row of iron weights
  box(img, 0, 36, 52, 4, WD, 4, { hi: 2 });
  for (const [x0, dir] of [[6, 1], [38, -1]]) { rod(img, x0, 40, x0 - dir * 3, 61, WD, 3, 3); rod(img, x0 + 4, 40, x0 + 4 + dir * 3, 61, WD, 2, 3); }
  box(img, 6, 52, 40, 3, WD, 3, { hi: 1 });
  // scale: base, column, beam with pans
  box(img, 12, 33, 14, 3, BZ, 3, { hi: 1 }); cylV(img, 17, 18, 4, 15, BZ, 4); balance(img, 19, 16, 11, 9, { pw: 8, tilt: 1 });
  for (let j = 0; j < 3; j++) img.px(19, 11 + j, BZ[5]); verd(img, 18, 24, 5);
  weight(img, 34, 36, 6, 5); weight(img, 41, 36, 5, 4); weight(img, 47, 36, 4, 3);
  for (let i = 0; i < 6; i++) img.px(8 + i, 35, WX[(i % 3) ? 1 : 0]);                                           // a tally slip
});

const weightsStand = () => mk(46, 56, (img) => {
  // a stand for the iron standards: two shelves, weights in order of size
  for (const x of [1, 40]) box(img, x, 8, 5, 48, WD, 3);
  box(img, 0, 36, 46, 4, WD, 4, { hi: 2 }); box(img, 0, 14, 46, 4, WD, 4, { hi: 2 }); box(img, 2, 52, 42, 3, WD, 2);
  let x = 8; for (const [bw, bh] of [[10, 12], [9, 10], [8, 8], [7, 7], [6, 5], [5, 4]]) { weight(img, x + bw / 2, 36, bw, bh - 1); x += bw + 1; if (x > 40) break; }
  x = 8; for (const [bw, bh] of [[8, 7], [7, 6], [6, 5], [5, 4], [4, 3]]) { weight(img, x + bw / 2, 14, bw, bh - 1); x += bw + 2; }
  for (let i = 8; i < 38; i += 7) { img.px(i + 1, 38, WD[1]); img.px(i + 2, 38, WD[1]); }
  box(img, 20, 42, 14, 7, WD, 2); chalk(img, 20, 43, 14, 2, 4, WX[1]);                                         // a tally board hung under
});

const craneScale = () => mk(44, 100, (img) => {
  // a small crane scale: stone footing, oak post with a brace, a gallows arm at 94 carrying a steelyard dial and a chain with a weighing hook; a sack hangs just off the post
  box(img, 2, 94, 20, 6, ST, 4, { hi: 2 }); for (let i = 3; i < 21; i += 9) img.px(i, 99, ST[2]);
  cylV(img, 9, 8, 7, 86, WD, 3, { grain: true }); rod(img, 15, 40, 28, 14, WD, 3, 3);                           // the brace
  box(img, 7, 4, 28, 5, WD, 4, { hi: 2 }); box(img, 7, 9, 9, 3, WD, 3);                                           // the arm
  bar(img, 7, 4, 4, 8, 3); bar(img, 16, 4, 3, 8, 3);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 10; i++) { const d = Math.hypot(i - 4.5, j - 5.5); if (d < 5.2) img.px(28 + i - 3 + 3, 10 + j, d > 4.1 ? BZ[d > 4.7 ? 3 : 5] : WX[1 + (i > 5 ? 0 : 0)]); }
  img.px(32, 12, DP[1]); img.px(33, 13, DP[1]); img.px(34, 14, DP[1]); img.px(33, 14, DP[1]);                   // the dial and its needle
  chainDrop(img, 36, 21, 52, { s: 6, sp: 4.5 }); for (let j = 0; j < 4; j++) img.px(36 + (j > 1 ? 1 : 0), 52 + j, I[4]);
  sackP(img, 36, 76, 14, 20, WX, 0);
});

const strongbox = () => mk(26, 20, (img) => {
  // a strongbox: oak carcase, iron straps and corners, a domed lid, a brass lock plate with a padlock, side rings
  for (let j = 0; j < 14; j++) for (let i = 0; i < 24; i++) { let t = 3 + (i === 23 ? 1 : i === 0 ? -1 : 0); img.px(1 + i, 6 + j, WD[Math.max(1, t - (j === 13 ? 1 : 0))]); }
  for (let j = 0; j < 6; j++) { const hw = 12 - (j === 0 ? 3 : j === 1 ? 1 : 0); for (let i = 12 - hw; i < 12 + hw; i++) img.px(1 + i, j + 1, WD[j < 2 ? 5 : j < 4 ? 4 : 3]); }
  for (const x of [3, 20]) { bar(img, x, 1, 3, 19, 3); } box(img, 1, 6, 24, 2, I, 3, { hi: 1 }); box(img, 1, 18, 24, 2, I, 2);
  for (let j = 8; j < 14; j++) for (let i = 10; i < 16; i++) img.px(i, j, BZ[j === 8 ? 5 : i === 15 ? 4 : 3]); padlock(img, 10, 10, 6);
  rust(img, 5, 10, 6);
});

export const ITEMS = [
  item('sc_stall_cloth', 'Cloth stall: counter at 38 with a folded stack and a brass-tipped ell rod, bolts of dyed cloth on the back shelf, an indigo and undyed canvas awning whose valance ends at 91', 'floor', stallCloth),
  item('sc_stall_spice', 'Spice stall: counter at 38 with open sacks of ochre, rust and green spice and a brass dish, stoneware jars on the shelf, an ochre and undyed awning', 'floor', stallSpice),
  item('sc_stall_iron', 'Ironmonger\'s stall: pots hung behind, a board of padlocks and keys, a cauldron, bar iron and hinges on the counter, an indigo and green awning', 'floor', stallIron),
  item('sc_stall_rope', 'Rope and chain seller\'s stall: coils hung on pegs, short chain lengths on a rail, a hawser coil and a cord reel on the counter, an ochre awning', 'floor', stallRope),
  item('sc_stall_greens', 'Greengrocer\'s stall: cabbages on a tray, leeks and turnips on the shelf, a hand balance hung behind, a green and undyed awning', 'floor', stallGreens),
  item('sc_balance_post', 'Beam balance on an oak post and stone foot: brass beam and pans, iron weights stacked on one pan, a small sack at its foot', 'floor', balancePost),
  item('sc_scale_trestle', 'Counter scale on a trestle table (top at 36): brass column, beam and pans, a row of graded iron weights, a tally slip', 'floor', scaleTrestle),
  item('sc_weights_stand', 'Stand of iron standard weights in order of size on two shelves, with a chalked tally board', 'floor', weightsStand),
  item('sc_crane_scale', 'Small crane scale: oak post on a stone footing, braced gallows arm at 94 carrying a brass dial and a chain with a weighing hook and a hanging sack', 'floor', craneScale),
  item('sc_strongbox', 'Strongbox: oak chest with iron straps, a domed lid, a brass lock plate and a padlock', 'floor', strongbox),
];
