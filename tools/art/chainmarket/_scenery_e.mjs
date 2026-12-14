// Chainmarket scenery E (wall, 20): windows and shutters, signs and lamps, boards and racks. Wall pieces that hang over a way are lifted by
// transparent padding so that their visible foot stands at 90 or more over the floor when mounted at the default 48 (signs, lamps, bell, chain eye).
//  sc_w_barred_window 26x36 | sc_w_slit_pair 30x40 | sc_w_shutters 40x42 | sc_w_hasp 18x22 | sc_w_guild_sign 30x(24+44) | sc_w_guild_board 36x(34+44)
//  sc_w_scales_sign 34x(34+44) | sc_w_key_rack 32x20 | sc_w_chain_eye 44x(20+40) | sc_w_ring_chain 18x28 | sc_w_lantern 30x(36+40) flames
//  sc_w_hood_lamp 24x(30+40) flames | sc_w_bell 20x(26+44) | sc_w_pigeonholes 56x56 | sc_w_price_board 34x26 | sc_w_weights_rack 34x36
//  sc_w_plaque 24x18 | sc_w_hatch 32x24 | sc_w_spout 18x24 | sc_w_clock 32x32
import { mk, mkWall, item, box, cylV, cylH, bar, rod, oak, boards, blob, padlock, hasp, verd, rust, chalk, slab, lime, rim, rows, chainDrop, chainSag, chainPath, link, lamp, hooded, weight, pan, balance, canvas,
  H, idx, cylTone, ST, HL, DP, I, WD, BK, EA, GR, LF, WX, BZ, VG, GO, SK, CP, LM, WT, MS, FL, cl } from './_scenery_kit.mjs';

const stoneFrame = (img, x, y, w, h, t = 3) => { lime(img, x, y, w, h, { ch: h, b: 4, bw: w, seed: x + y }); };
const dark = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j < 2 ? DP[0] : i < 2 ? DP[2] : i > w - 3 ? DP[0] : DP[1]); };

const barredWindow = () => mk(26, 38, (img) => {
  // a barred window: a dressed limestone surround (lintel, jambs, a projecting sill), a dark opening 18 x 30, five round iron bars with a cross bar and a rust runnel under the sill
  lime(img, 0, 0, 26, 33, { ch: 33, b: 4, bw: 26, seed: 21 }); rim(img, 0, 0, 26, 33, true, true); dark(img, 4, 5, 18, 28);
  for (let x = 6; x < 21; x += 4) for (let j = 5; j < 33; j++) { img.px(x, j, I[3]); img.px(x + 1, j, I[4]); } bar(img, 4, 17, 18, 2, 3);
  box(img, 0, 33, 26, 4, ST, 5, { hi: 2 }); for (let i = 1; i < 25; i++) img.px(i, 36, ST[2]); rust(img, 8, 37, 1);
});

const slitPair = () => mk(30, 42, (img) => {
  // a flat limestone panel with two barred slit lights, 6 x 30 each, one cross bar through each, splayed inner edges
  lime(img, 0, 0, 30, 42, { ch: 14, b: 4, bw: 15, seed: 2 }); rim(img, 0, 0, 30, 42, true, true);
  for (const x of [5, 19]) { dark(img, x, 5, 6, 32); box(img, x - 1, 4, 8, 1, ST, 6); for (let j = 5; j < 37; j++) { img.px(x + 2, j, I[3]); img.px(x + 3, j, I[4]); } bar(img, x, 15, 6, 2, 3); bar(img, x, 26, 6, 2, 3); }
});

const shutters = () => mk(42, 44, (img) => {
  // a pair of shutters closed over a window: vertical plank leaves with two battens each, strap hinges on the outer edges, a hasp across the joint with a padlock, a sill
  for (const [x0, k] of [[2, 3], [21, 4]]) { oak(img, x0, 2, 19, 38, 3, { vert: true, bw: 6, seed: k }); box(img, x0, 2, 19, 2, WD, 4, { hi: 1 }); box(img, x0, 38, 19, 2, WD, 2); for (const y of [9, 29]) box(img, x0, y, 19, 4, WD, 2, { hi: 1 }); }
  for (const y of [8, 28]) { const l = 18; bar(img, 2, y, l - 4, 3, 3); bar(img, 21 + 4, y, l - 4, 3, 3); for (const x of [3, 18, 26, 38]) { img.px(x, y + 1, I[5]); } }
  hasp(img, 15, 19, 12, 4); padlock(img, 18, 21, 6); box(img, 0, 40, 42, 4, ST, 5, { hi: 2 }); rust(img, 10, 31, 6);
});

const haspBoard = () => mk(20, 24, (img) => {
  // a hasp, staple and a heavy brass padlock on a worn oak patch of door
  oak(img, 0, 0, 20, 24, 3, { vert: true, bw: 7, seed: 5 }); box(img, 0, 0, 20, 2, WD, 4, { hi: 1 });
  hasp(img, 2, 5, 16, 5); box(img, 14, 5, 4, 10, I, 3, { hi: 1 }); padlock(img, 6, 11, 8); rust(img, 4, 9, 5); verd(img, 9, 12, 4);
});

const guildSign = () => mkWall(32, 26, 44, (img) => {
  // a brass guild sign: a scrolled iron bracket from the wall, a round brass disc hung by two chains, a raised bell over a balance beam on its face, a verdigris streak
  rod(img, 0, 2, 28, 2, I, 3, 2); rod(img, 0, 14, 12, 3, I, 3, 2); for (let j = 0; j < 4; j++) img.px(28, 2 + j, I[4]); box(img, 0, 0, 3, 16, I, 3, { hi: 1 });
  chainDrop(img, 12, 4, 7, { s: 4, sp: 2 }); chainDrop(img, 25, 4, 7, { s: 4, sp: 2 });
  for (let y = 6; y < 26; y++) for (let x = 8; x < 30; x++) { const d = Math.hypot(x + 0.5 - 19, y + 0.5 - 16), l = (x - 19) * 0.6 - (y - 16) * 0.8; if (d > 10.4) continue; img.px(x, y, d > 9 ? BZ[l > 3 ? 6 : l < -3 ? 2 : 4] : BZ[l > 5 ? 5 : l < -5 ? 3 : 4]); }
  for (let j = 0; j < 5; j++) { const hw = j < 1 ? 1 : 2 + (j > 3 ? 1 : 0); for (let i = 19 - hw; i < 19 + hw; i++) img.px(i, 9 + j, BZ[i >= 19 ? 6 : 5]); } img.px(19, 14, BZ[2]);
  for (let i = 12; i < 27; i++) img.px(i, 17, BZ[6 - (i < 19 ? 2 : 0)]); img.px(19, 15, BZ[5]); img.px(19, 16, BZ[5]);
  for (const x of [13, 25]) for (let j = 0; j < 3; j++) img.px(x, 18 + j, BZ[5]); for (let i = 11; i < 16; i++) img.px(i, 21, BZ[5]); for (let i = 22; i < 28; i++) img.px(i, 21, BZ[5]);
  verd(img, 22, 14, 6); verd(img, 12, 20, 3);
});

const guildBoard = () => mkWall(38, 36, 44, (img) => {
  // a painted guild board: a limestone-grey board 28 x 20 hung from two chains off an oak arm on a wall plate; a white-lead balance painted on a green ground, brass nail heads at the corners
  box(img, 0, 0, 4, 22, WD, 3, { hi: 1 }); cylH(img, 0, 2, 36, 4, WD, 4, { grain: true }); rod(img, 2, 18, 16, 6, WD, 3, 2);
  chainDrop(img, 8, 6, 12, { s: 4, sp: 2 }); chainDrop(img, 31, 6, 12, { s: 4, sp: 2 });
  oak(img, 5, 12, 32, 22, 2, { bw: 8, vert: true, seed: 9, R: GR }); box(img, 5, 12, 32, 22, GR, 3, { hi: 1 });
  for (let j = 0; j < 22; j++) for (let i = 0; i < 32; i++) { const e = i < 2 || i > 29 || j < 2 || j > 19; if (e) img.px(5 + i, 12 + j, WD[j === 0 ? 5 : i === 31 ? 4 : 3]); }
  for (const [x, y] of [[7, 14], [32, 14], [7, 29], [32, 29]]) { img.px(x, y, BZ[5]); }
  for (let i = 12; i < 31; i++) img.px(i, 20, WX[1]); img.px(21, 18, WX[2]); img.px(21, 19, WX[1]); img.px(21, 21, WX[1]);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { if (j === 3 || (i === 0) || (i === 5)) { img.px(13 + i, 22 + j, WX[1]); img.px(24 + i, 22 + j, WX[1]); } }
  for (let i = 0; i < 6; i++) { img.px(13 + i, 25, WX[1]); img.px(24 + i, 25, WX[1]); }
  chalk(img, 11, 28, 20, 1, 3, WX[0]);
});

const scalesSign = () => mkWall(36, 38, 44, (img) => {
  // a scale-maker's sign: a big brass balance hung off an iron bracket by a ring, beam 28 long, two pans on chains, the low pan edge at 90 or more over the floor
  rod(img, 0, 2, 18, 2, I, 3, 2); box(img, 0, 0, 3, 14, I, 3, { hi: 1 }); rod(img, 0, 13, 12, 3, I, 3, 2); chainDrop(img, 19, 3, 7, { s: 4, sp: 2 });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const d = Math.hypot(i - 1.5, j - 1.5); if (d > 0.9 && d < 2.1) img.px(17 + i, 7 + j, BZ[i > 2 ? 6 : 4]); }
  balance(img, 19, 13, 15, 16, { pw: 10, tilt: 0 });
  weight(img, 33, 28, 4, 3, BZ, 4); for (let i = 0; i < 9; i++) img.px(5 + i, 28, BZ[i % 3 ? 3 : 4]);
  verd(img, 10, 14, 5);
});

const keyRack = () => mk(34, 22, (img) => {
  // a key rack: an oak board with a rail of seven iron hooks and a key on each (ring bow, shaft, two-tooth bit)
  box(img, 0, 0, 34, 22, WD, 3, { hi: 1 }); oak(img, 2, 2, 30, 18, 2, { bw: 15, vert: true, seed: 4 }); box(img, 2, 3, 30, 2, WD, 4, { hi: 1 });
  for (let k = 0; k < 7; k++) { const x = 4 + k * 4; img.px(x, 5, I[5]); img.px(x, 6, I[3]); const L = 8 + (k % 3); for (let j = 0; j < L; j++) img.px(x, 7 + j, BZ[j < 2 ? 5 : 3]); img.px(x + 1, 7 + L - 1, BZ[4]); if (k % 2 === 0) img.px(x + 1, 7 + L - 3, BZ[4]); img.px(x - 1, 7, BZ[4]); img.px(x - 1, 8, BZ[2]); img.px(x + 1, 7, BZ[5]); }
});

const chainEye = () => mkWall(46, 22, 40, (img) => {
  // an iron eye-bolt leaded into a limestone block, a heavy chain starting from it in a swag that drops away to the right (the anchor of a festoon)
  lime(img, 0, 0, 16, 18, { ch: 18, b: 4, bw: 16, seed: 31 }); rim(img, 0, 0, 16, 18, true, true);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { const d = Math.hypot(i - 3, j - 3); if (d > 1.9 && d < 3.5) img.px(4 + i, 3 + j, I[i > 3 && j < 4 ? 5 : i < 3 ? 2 : 3]); } box(img, 6, 11, 4, 3, I, 3);
  chainSag(img, 12, 6, 44, 18, 7, { s: 6, sp: 4.5 });
});

const ringChain = () => mk(20, 30, (img) => {
  // a tether ring: a plate bolted to the wall, a heavy ring hanging from a staple, a short chain and a snap hook (at belt height, for a tied barrow or a dog-sized cart)
  box(img, 3, 0, 14, 8, I, 3, { hi: 1 }); img.px(5, 3, I[5]); img.px(14, 3, I[5]);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { const d = Math.hypot(i - 5.5, j - 5.5); if (d > 3.7 && d < 5.7) img.px(4 + i, 6 + j, I[i > 6 && j < 6 ? 5 : i < 5 ? 2 : 3]); }
  chainDrop(img, 10, 17, 27, { s: 5, sp: 3.5 }); img.px(10, 27, I[4]); img.px(11, 27, I[3]); img.px(11, 28, I[3]); img.px(10, 29, I[2]);
});

const wallLantern = () => mkWall(32, 38, 40, (img) => {
  // a brass lantern on a scrolled iron bracket: back plate on the wall, an arm with a curl, a pierced cap, lit panes (the flame is the game's, at about 96)
  box(img, 0, 2, 4, 26, I, 3, { hi: 1 }); rod(img, 2, 5, 24, 5, I, 3, 2); rod(img, 3, 24, 18, 6, I, 3, 2);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const d = Math.hypot(i - 1.5, j - 1.5); if (d > 0.9 && d < 2.1) img.px(4 + i, 24 + j, I[3]); }
  chainDrop(img, 24, 6, 9, { s: 4, sp: 2 });
  const f = lamp(img, 24, 10, 10, 18); return [f];
});

const hoodLamp = () => mkWall(26, 32, 40, (img) => {
  // a hooded wall lamp: a tin hood over an open oil flame on a short bracket; the hood shields it from the wind and from the curfew watch
  box(img, 0, 6, 4, 22, I, 3, { hi: 1 }); rod(img, 2, 14, 14, 14, I, 3, 2); box(img, 8, 14, 12, 3, I, 4, { hi: 1 }); rod(img, 3, 26, 9, 16, I, 3, 1);
  const f = hooded(img, 14, 3, 14); return [[f[0], f[1] + 0]];
});

const wallBell = () => mkWall(24, 30, 44, (img) => {
  // a wall bell on a bracket: iron arm out of the wall, a headstock yoke, a small bronze bell 12 tall with a lip and a hanging clapper, green at the crown
  box(img, 0, 0, 3, 20, I, 3, { hi: 1 }); rod(img, 0, 3, 20, 3, I, 3, 2); rod(img, 0, 18, 14, 4, I, 3, 2); box(img, 11, 3, 10, 3, I, 4, { hi: 1 });
  for (let j = 0; j < 14; j++) { const t = j / 13, hw = 2 + 4.6 * Math.pow(t, 1.5) + (j > 12 ? 0.6 : 0); for (let i = Math.round(16 - hw); i < Math.round(16 + hw); i++) { const u = (i + 0.5 - (16 - hw)) / (2 * hw); img.px(i, 6 + j, BZ[cl(3 + (u > 0.62 ? 2 : u < 0.2 ? -1 : 0) + (j > 12 ? 0 : 0) - (j === 13 ? 1 : 0), 0, 6)]); } }
  for (let i = 10; i < 23; i++) img.px(i, 19, BZ[i > 16 ? 5 : 2]); img.px(16, 21, I[3]); img.px(16, 22, I[3]); img.px(15, 23, I[4]); img.px(16, 23, I[4]);
  verd(img, 15, 7, 5); verd(img, 19, 12, 4);
});

const pigeonholes = () => mk(58, 58, (img) => {
  // counting-room pigeonholes: a flat oak cabinet of 4 x 4 cubbies 11 x 11; paper tags hang from brass pins, rolled bills stand in some
  box(img, 0, 0, 58, 58, WD, 2, { hi: 1 }); box(img, 0, 0, 58, 4, WD, 4, { hi: 2 }); box(img, 0, 54, 58, 4, WD, 2);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const x = 4 + c * 13, y = 5 + r * 12; for (let j = 0; j < 11; j++) for (let i = 0; i < 12; i++) img.px(x + i, y + j, j < 2 ? DP[0] : i < 2 ? DP[2] : DP[1]);
    img.px(x + 5, y + 2, BZ[5]); img.px(x + 6, y + 2, BZ[3]); box(img, x + 3, y + 3, 6, 4, WX, 1, { hi: 1 }); if ((r + c) % 2) { for (let j = 3; j < 10; j++) { img.px(x + 9, y + j, WX[j % 2 ? 1 : 2]); img.px(x + 10, y + j, WX[0]); } } for (let i = 4; i < 8; i++) img.px(x + i, y + 5, BK[3]); }
  for (let c = 0; c < 3; c++) for (let j = 5; j < 54; j++) img.px(16 + c * 13, j, WD[4]);
});

const priceBoard = () => mk(36, 28, (img) => {
  // a slate price board in an oak frame: chalk lines of items and tiny bars of price, one line struck through
  box(img, 0, 0, 36, 28, WD, 3, { hi: 2 }); for (let j = 3; j < 25; j++) for (let i = 3; i < 33; i++) img.px(i, j, i > 30 ? DP[3] : j < 5 ? DP[2] : DP[4 - (j > 22 ? 1 : 0)]);
  chalk(img, 3, 7, 30, 6, 2, WX[1]); for (let i = 5; i < 30; i++) img.px(i, 16, WX[0]); for (let i = 3; i < 33; i += 1) if (i % 7 === 0) img.px(i, 6, WD[0]);
  img.px(6, 23, WX[1]); img.px(7, 23, WX[1]); img.px(8, 23, WX[0]); box(img, 29, 24, 4, 2, WX, 1);
});

const weightsRack = () => mk(36, 38, (img) => {
  // a wall rack of standard weights: a plank with two rows of iron pegs; each weight hung by its ring, largest at the left, smallest right
  oak(img, 0, 0, 36, 38, 3, { vert: true, bw: 12, seed: 7 }); box(img, 0, 0, 36, 3, WD, 4, { hi: 1 }); box(img, 0, 35, 36, 3, WD, 2);
  [[7, 10], [6, 9], [5, 7], [5, 6]].forEach(([bw, bh], k) => { weight(img, 6 + k * 8, 17, bw, bh); }); [[6, 8], [5, 6], [4, 5], [4, 4]].forEach(([bw, bh], k) => { weight(img, 6 + k * 8, 33, bw, bh); });
  for (let k = 0; k < 4; k++) { img.px(6 + k * 8, 3, I[5]); img.px(6 + k * 8, 19, I[5]); }
});

const plaque = () => mk(26, 20, (img) => {
  // a brass plaque on a limestone patch: a raised bell over a balance beam, a rim and four brass pins; verdigris at the lower corners
  lime(img, 0, 0, 26, 20, { ch: 20, b: 4, bw: 26, seed: 17 }); rim(img, 0, 0, 26, 20, true, true);
  box(img, 3, 2, 20, 16, BZ, 3, { hi: 2 }); for (let j = 4; j < 16; j++) for (let i = 5; i < 21; i++) img.px(i, j, BZ[j === 4 ? 4 : 3]);
  for (let j = 0; j < 6; j++) { const hw = j < 1 ? 1 : 2 + (j > 4 ? 1 : 0); for (let i = 13 - hw; i < 13 + hw; i++) img.px(i, 5 + j, BZ[i >= 13 ? 6 : 5]); } img.px(13, 11, BZ[2]);
  for (let i = 7; i < 20; i++) img.px(i, 13, BZ[i < 13 ? 5 : 6]); for (const x of [8, 18]) { for (let i = -1; i < 2; i++) img.px(x + i, 15, BZ[5]); }
  for (const [x, y] of [[4, 3], [21, 3], [4, 15], [21, 15]]) { img.px(x, y, BZ[6]); img.px(x + 1, y, BZ[5]); img.px(x, y + 1, BZ[4]); img.px(x + 1, y + 1, BZ[3]); }
  verd(img, 5, 14, 3); verd(img, 20, 13, 4);
});

const hatch = () => mk(34, 26, (img) => {
  // a shop hatch: an oak frame round a dark opening 24 x 14 with one iron bar across, a counter sill with a brass dish set in it, a tiny lit sliver at the side
  box(img, 0, 0, 34, 26, WD, 3, { hi: 2 }); dark(img, 5, 4, 24, 14); for (let j = 6; j < 17; j++) img.px(7, j, GO[1]); img.px(8, 9, GO[2]); bar(img, 5, 10, 24, 2, 3);
  for (const x of [4, 29]) { img.px(x, 3, BZ[5]); } box(img, 0, 18, 34, 6, WD, 4, { hi: 2 }); pan(img, 24, 17, 8, 2); box(img, 0, 24, 34, 2, WD, 2);
});

const spout = () => mk(20, 26, (img) => {
  // a drain spout with a brass mask: a round plate with a brow, two hollow eyes, a nose and an open mouth feeding a lead pipe that juts out; a green stain below it
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5 - 8, y + 0.5 - 8), l = (x - 8) * 0.6 - (y - 8) * 0.8; if (d > 8) continue; img.px(x, y, BZ[d > 7 ? (l > 2 ? 5 : 2) : l > 4 ? 5 : l < -4 ? 3 : 4]); }
  for (const x of [4, 10]) { img.px(x, 5, DP[1]); img.px(x + 1, 5, DP[1]); img.px(x, 6, DP[1]); img.px(x + 1, 6, DP[1]); } for (let j = 7; j < 10; j++) { img.px(7, j, BZ[2]); img.px(8, j, BZ[5]); }
  for (let i = 5; i < 11; i++) { img.px(i, 4, BZ[2]); } for (let j = 10; j < 13; j++) for (let i = 5; i < 11; i++) img.px(i, j, DP[0]);
  box(img, 10, 11, 9, 4, I, 3, { hi: 1 }); for (let j = 0; j < 9; j++) { img.px(15, 16 + j, VG[1]); img.px(16, 16 + j, VG[j % 3 ? 0 : 1]); }
});

const clock = () => mkWall(34, 34, 24, (img) => {
  // a flat clock face on a limestone tablet: a round dial, twelve hour strokes, a brass rim, two iron hands (it keeps the curfew and the wrong time)
  lime(img, 0, 0, 34, 34, { ch: 17, b: 4, bw: 17, seed: 41 }); rim(img, 0, 0, 34, 34, true, true);
  for (let y = 1; y < 33; y++) for (let x = 1; x < 33; x++) { const d = Math.hypot(x + 0.5 - 17, y + 0.5 - 17), l = (x - 17) * 0.6 - (y - 17) * 0.8; if (d > 14.5) continue; img.px(x, y, d > 13 ? BZ[l > 3 ? 5 : l < -3 ? 2 : 3] : WX[d > 12 ? 0 : 1]); }
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, r0 = k % 3 === 0 ? 8.5 : 10, r1 = 12; for (let r = r0; r < r1; r += 0.5) img.px(Math.round(17 + Math.sin(a) * r), Math.round(17 - Math.cos(a) * r), BK[2]); }
  rod(img, 17, 17, 17, 8, I, 2, 2); rod(img, 17, 17, 25, 20, I, 2, 1); for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) img.px(17 + i, 17 + j, BZ[4]);
});

export const ITEMS = [
  item('sc_w_barred_window', 'Barred window: dressed limestone surround with a projecting sill, a dark opening 18 x 28, five round iron bars and a cross bar', 'wall', barredWindow),
  item('sc_w_slit_pair', 'Pair of barred slit lights in a limestone panel, 6 x 30 each, with cross bars', 'wall', slitPair),
  item('sc_w_shutters', 'Pair of closed plank shutters with battens, strap hinges, a hasp and a padlock across the joint, a stone sill', 'wall', shutters),
  item('sc_w_hasp', 'Hasp, staple and a heavy brass padlock on a worn oak patch', 'wall', haspBoard),
  item('sc_w_guild_sign', 'Brass guild sign: scrolled iron bracket, a round brass disc on two chains with a raised bell over a balance beam; its lower edge stands at 92 over the floor at the default mount (44 px padding)', 'wall', guildSign),
  item('sc_w_guild_board', 'Painted guild board on chains from an oak arm: a green board with a white balance and chalk strokes; lower edge at 92 at the default mount', 'wall', guildBoard),
  item('sc_w_scales_sign', 'Scale-maker\'s sign: a brass balance with chained pans hung from an iron bracket by a ring; the low pan edge at 92 at the default mount', 'wall', scalesSign),
  item('sc_w_key_rack', 'Key rack: an oak board with a rail of seven hooks and a key hung on each', 'wall', keyRack),
  item('sc_w_chain_eye', 'Iron eye-bolt leaded into a limestone block with a chain swagging away from it (the anchor of a festoon); chain at 88 and up at the default mount', 'wall', chainEye),
  item('sc_w_ring_chain', 'Tether ring on a wall plate with a short chain and a snap hook, at belt height', 'wall', ringChain),
  item('sc_w_lantern', 'Brass lantern on a scrolled iron wall bracket (flames); the flame is at about 96 at the default mount', 'wall', wallLantern),
  item('sc_w_hood_lamp', 'Hooded wall lamp: a tin hood over an open flame on a short bracket (flames); flame at about 96 at the default mount', 'wall', hoodLamp),
  item('sc_w_bell', 'Wall bell on an iron bracket: a small bronze bell 12 tall with a clapper, green at the crown; the lip at 92 at the default mount', 'wall', wallBell),
  item('sc_w_pigeonholes', 'Counting-room pigeonholes: a flat oak cabinet of sixteen cubbies with paper tags and rolled bills, 58 x 58', 'wall', pigeonholes),
  item('sc_w_price_board', 'Slate price board in an oak frame with chalk lines, one struck through', 'wall', priceBoard),
  item('sc_w_weights_rack', 'Wall rack of standard weights hung by their rings, largest at the left, two rows', 'wall', weightsRack),
  item('sc_w_plaque', 'Brass plaque on a limestone patch with a raised bell over a balance, four brass pins and a verdigris streak', 'wall', plaque),
  item('sc_w_hatch', 'Shop hatch: an oak frame round a dark opening with one iron bar, a counter sill with a brass dish', 'wall', hatch),
  item('sc_w_spout', 'Drain spout: a brass mask with brow, hollow eyes and an open mouth feeding a lead pipe, a green stain under', 'wall', spout),
  item('sc_w_clock', 'Clock face: a round dial on a limestone tablet with twelve hour strokes, a brass rim and two iron hands; standing 24 px higher than its tablet at the default mount', 'wall', clock),
];
