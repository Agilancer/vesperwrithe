// Undercroft extras, part A: twelve decals (cracks, wine, moss, damp, nitre, leaks).
// Roster of the whole group (48), key - what:
//  decals (24, back layer): crack_step (a crack stepping down the mortar joints), crack_fan (brick shattered round an old impact),
//   crack_flag (a split flagstone, dirt in it), wine_run (a dried wine stain running down a wall), wine_pool (spilt wine on the flags),
//   wine_splash (dashed drops from a dropped bottle), moss_tuft (a green clump on wet brick), moss_base (moss creeping on the skirting),
//   damp_patch (dark wet wall with a tide line), nitre_bloom (white saltpetre fuzz), drip_streak (a leak with a lime crust),
//   drip_pool (a puddle with rings under a drip), web_ul / web_ur / web_sheet / web_floor (four cobwebs), soot_smear (candle soot on the wall),
//   scorch_floor (a black burn), whitewash_flake (limewash flaking off brick), gnaw_corner (a brick corner chewed by rats and rubbed bare),
//   straw_scatter / straw_wisp (loose straw), glass_glints (broken green bottle glass), tally_chalk (chalked tally of casks)
//  trim (12): cap_stone (stone ledge end cap), cap_oak (oak ledge end cap with an iron nail band), skirt_corner (skirting at a wall-to-floor corner),
//   vault_doorway (brick vaulted doorway frame), timber_lintel (a door lintel of oak with a bell notch), arch_springer (a brick arch springer),
//   door_straps (iron strap hinges and a latch set), hatch_frame (a cellar hatch frame with ring), newel (a stair newel post),
//   rail_stub, drain_grate (a floor drain edge), tun_stop (a stone cask-stop kerb), jamb_dressing (a stone jamb with a chamfer)
//  pillars (6): pier_brick, col_stone, post_oak, pillar_barrels, pier_rubble, pillar_niche
//  lights (6): torch_pitch, cresset_basket, lantern_hook, sconce_candle, dip_tray, candle_ring
import { Img, idx, hash, E, blob, crack, streak, strand, D, Mo, Lf, Wa, Ms, Bl, Wx, Bn, Gl } from './_extras_kit.mjs';
const S = E.stone, C = E.carpet, Ea = E.earth, H = E.hall, Dp = E.deep;

const crack_step = () => { const im = new Img(14, 44);
  crack(im, [[8, 0], [8, 7], [5, 10], [5, 17], [9, 20], [9, 27], [6, 30], [6, 37], [8, 43]], S[0], S[4], { w2: true });
  crack(im, [[9, 20], [12, 23], [13, 28]], S[0], null); crack(im, [[5, 10], [2, 12], [1, 16]], S[0], null);
  for (const [x, y] of [[4, 9], [10, 21], [7, 31]]) { im.px(x, y, S[1]); im.px(x - 1, y, S[1]); }
  return im; };
const crack_fan = () => { const im = new Img(28, 28), cx = 11, cy = 12;
  for (const [x1, y1, m] of [[0, 3, [4, 8]], [3, 0, [7, 4]], [20, 0, [16, 6]], [27, 6, [19, 9]], [27, 20, [18, 15]], [14, 27, [12, 19]], [2, 24, [6, 18]]]) {
    crack(im, [[cx, cy], m, [x1, y1]], S[0], S[4]); }
  crack(im, [[19, 9], [23, 8], [26, 11]], S[0], null);
  blob(im, cx, cy, 3.4, 2.8, 2, [S[2], S[1], S[0]]); im.px(cx + 3, cy - 2, S[5]); im.px(cx + 2, cy - 3, S[4]); im.px(cx + 1, cy + 3, H[2]);
  return im; };
const crack_flag = () => { const im = new Img(42, 11);
  const pts = [[0, 4], [6, 5], [10, 3], [17, 4], [22, 7], [28, 6], [34, 8], [41, 6]];
  crack(im, pts, S[0], S[3], { w2: true }); crack(im, [[10, 3], [12, 0]], S[0], null); crack(im, [[22, 7], [24, 10]], S[0], null);
  for (const [x, y] of [[14, 4], [15, 4], [25, 6], [26, 6], [31, 7]]) im.px(x, y + 1, Ea[2]); im.hline(18, 21, 5, Ea[3]); return im; };
const wine_run = () => { const im = new Img(16, 38);
  blob(im, 7.5, 3.5, 7, 3.6, 5, [H[2], H[3], H[3]], { spread: 1.3 });
  streak(im, 2, 5, 17, 3, [H[2], H[3]]); streak(im, 6, 5, 36, 4, [H[2], H[3]]); streak(im, 11, 5, 24, 3, [H[2], H[3]]);
  for (const [x, y0, y1] of [[4, 6, 16], [9, 6, 34], [13, 6, 23]]) for (let y = y0; y <= y1; y++) if (y % 6 !== 5) im.px(x, y, H[4]);
  im.px(10, 37, H[3]); for (const [x, y] of [[2, 18], [3, 18], [6, 37], [7, 37], [11, 25], [12, 25]]) im.px(x, y, H[1]); im.px(10, 36, H[2]); im.px(5, 3, H[4]); im.px(6, 2, H[4]); im.px(12, 3, H[4]);
  return im; };
const wine_pool = () => { const im = new Img(40, 9);
  blob(im, 20, 5, 19, 3.4, 7, [H[2], H[3], H[3], H[3]], { spread: 1.1 });
  im.hline(24, 30, 3, H[5]); im.hline(26, 28, 2, H[6]); im.hline(9, 11, 4, H[4]); im.px(33, 4, H[4]);
  for (const [x, y] of [[3, 7], [37, 3]]) { im.px(x, y, H[3]); } return im; };
const wine_splash = () => { const im = new Img(32, 10);
  blob(im, 9, 5, 5.5, 2.8, 4, [H[2], H[3], H[3]], { spread: 1.1 }); im.px(11, 3, H[5]); im.px(12, 3, H[4]);
  for (const [x, y, w] of [[16, 5, 2], [20, 4, 2], [23, 6, 1], [26, 3, 2], [29, 6, 1], [18, 7, 1], [14, 1, 1]]) { im.px(x, y, H[3]); if (w > 1) im.px(x + 1, y, H[2]); }
  im.px(20, 3, H[4]); im.px(26, 2, H[4]); im.hline(3, 5, 8, H[2]); return im; };
const clump = (im, cx, cy, r, seed) => blob(im, cx, cy, r * 1.2, r, seed, [Lf[3], Mo[1], Mo[2], Mo[3], Mo[4]], { spread: 1.3 });
const moss_tuft = () => { const im = new Img(24, 18);
  clump(im, 7, 9, 5, 1); clump(im, 14, 8, 6, 2); clump(im, 18, 11, 4, 3); clump(im, 10, 11, 4, 4);
  for (const [x, y0, l] of [[4, 13, 3], [8, 14, 4], [12, 14, 2], [15, 14, 4], [19, 14, 3]]) { for (let j = 0; j < l; j++) im.px(x, y0 + j, Mo[j === l - 1 ? 1 : 2]); }
  for (const [x, y] of [[10, 3], [15, 2], [19, 6]]) { im.px(x, y, Mo[5]); im.px(x - 1, y + 1, Mo[4]); } return im; };
const moss_base = () => { const im = new Img(46, 10);
  for (const [cx, r, s] of [[5, 3.2, 1], [13, 4, 2], [22, 3, 3], [30, 4.2, 4], [39, 3.4, 5]]) clump(im, cx, 6, r, s);
  im.hline(0, 45, 9, Lf[3]); for (const x of [9, 17, 27, 35, 42]) { im.px(x, 8, Mo[2]); im.px(x, 9, Mo[1]); } im.px(14, 2, Mo[5]); im.px(31, 1, Mo[5]); return im; };
const damp_patch = () => { const im = new Img(38, 32);
  blob(im, 18, 14, 16, 12, 6, [S[2], S[2], Dp[2], Dp[2]], { spread: 1.2, skip: (x, y) => hash(x >> 1, y >> 1, 7) > 0.82 && Math.hypot(x - 18, y - 14) > 9 });
  const halo = []; for (let y = 0; y < 32; y++) for (let x = 0; x < 38; x++) if (!im.a(x, y)) { let n = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (im.a(x + dx, y + dy)) n = 1; if (n && hash(x, y, 2) > 0.35) halo.push([x, y]); } for (const [x, y] of halo) im.px(x, y, S[3]);
  for (let x = 6; x < 32; x++) for (let y = 20; y < 27; y++) if (im.get(x, y) === idx(S, 2) && !im.a(x, y + 1) && hash(x >> 1, 5, 9) > 0.3) im.px(x, y, S[4]);
  for (const [x, y0, y1] of [[8, 22, 28], [15, 24, 31], [25, 22, 26], [30, 19, 24]]) { for (let y = y0; y <= y1; y++) { im.px(x, y, S[1]); im.px(x + 1, y, S[2]); } }
  for (let x = 9; x < 29; x++) if (im.a(x, 24) && x % 7 < 4) im.px(x, 24, Ms[1]);
  for (const [x, y] of [[26, 7], [27, 8], [28, 10], [13, 5], [10, 11]]) if (im.a(x, y)) im.px(x, y, S[3]); return im; };
const nitre_bloom = () => { const im = new Img(26, 22);
  const lump = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) im.px(x + i, y + j, j === 0 || i === w - 1 ? S[7] : S[6]); im.px(x, y + h - 1, S[5]); };
  lump(3, 14, 5, 3); lump(7, 12, 4, 3); lump(11, 15, 6, 3); lump(15, 12, 4, 3); lump(19, 14, 4, 3); lump(5, 17, 4, 2); lump(14, 17, 5, 2);
  lump(9, 6, 3, 2); lump(10, 3, 2, 2); lump(16, 8, 3, 2); lump(2, 9, 3, 2);
  for (const x of [4, 12, 20]) im.px(x, 19, S[4]); im.hline(11, 17, 19, S[4]); return im; };
const drip_streak = () => { const im = new Img(10, 42);
  for (let x = 2; x < 8; x++) { im.px(x, 0, S[6]); im.px(x, 1, x > 4 ? S[7] : S[6]); } im.hline(3, 6, 2, S[5]);
  streak(im, 3, 3, 38, 3, [S[2], S[1]]); for (let y = 4; y < 36; y += 5) im.px(5, y, Wa[3]); im.px(5, 37, Wa[3]);
  for (let y = 12; y < 26; y++) { im.px(2, y, S[2]); } im.px(4, 39, Wa[3]); im.px(4, 40, Wa[2]); im.px(4, 41, Wa[1]); return im; };
const drip_pool = () => { const im = new Img(30, 14);
  im.px(14, 0, Wa[3]); im.px(14, 1, Wa[3]); im.px(14, 2, Wa[2]); im.px(14, 3, Wa[3]); im.px(15, 3, Wa[2]);
  blob(im, 15, 10, 13, 2.8, 9, [Wa[1], Wa[2], Wa[2]], { spread: 1.1 });
  im.hline(11, 18, 10, Wa[1]); im.hline(7, 9, 9, Wa[3]); im.hline(20, 23, 11, Wa[3]); im.px(14, 9, Wa[3]); im.px(15, 9, Wa[3]); return im; };

export const ITEMS = [
  D('crack_step', 'Crack stepping down the mortar', 'wall', crack_step),
  D('crack_fan', 'Brick shattered round an old blow', 'wall', crack_fan),
  D('crack_flag', 'Split flagstone with dirt in it', 'floor', crack_flag),
  D('wine_run', 'Dried wine run down a wall', 'wall', wine_run),
  D('wine_pool', 'Spilt wine on the flags', 'floor', wine_pool),
  D('wine_splash', 'Wine splash and drops', 'floor', wine_splash),
  D('moss_tuft', 'Moss on wet brick', 'wall', moss_tuft),
  D('moss_base', 'Moss along the skirting', 'floor', moss_base),
  D('damp_patch', 'Damp patch with tide line', 'wall', damp_patch),
  D('nitre_bloom', 'Saltpetre bloom', 'wall', nitre_bloom),
  D('drip_streak', 'Leak streak with lime crust', 'wall', drip_streak),
  D('drip_pool', 'Drip and ringed puddle', 'floor', drip_pool),
];
