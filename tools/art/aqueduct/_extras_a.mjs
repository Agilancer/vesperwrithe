// EXTRAS ROSTER (48) -- the Drowned Aqueduct's dressing
// decals A (_extras_a): water_run 16x42 wall, three runs from a stained patch | tide_band 48x12 wall, crisp waterline with lime fringe
//   ripple_band 26x24 wall, stacked reflection bands of a falling thread | drip_circle 20x8 floor, a puddle with a broken ring
//   moss_bloom 24x14 wall, lumped moss with hanging fringe | lime_crust 28x16 wall, lumpy white lime | rust_streak 10x36 wall, a bolt and its run
//   barnacle_patch 24x14 wall, packed cones | slime_smear 28x8 floor | weed_fringe 32x22 wall, weed hanging from a lip
//   algae_gloss 26x8 floor | silt_line 40x8 floor, a drift with ripple lines
// decals B (_extras_b): wet_prints 30x10 floor | fish_scales 20x10 floor | bubble_cluster 16x18 wall | foam_edge 44x8 floor
//   crack_seep 14x36 wall | snail_trail 30x12 floor | bird_lime 12x20 wall | bolt_halo 16x16 wall | rope_rub 10x28 wall
//   mud_splash 28x14 floor | leaf_scatter 34x10 floor | water_glint 18x18 wall
// trim (_extras_c): coping_tide 48x16 | nosing_worn 48x10 | lip_wet 44x16 | plank_edge 48x12 | iron_angle 12x48 | moss_fringe 48x14
//   drain_slot 36x8 | rope_rail 56x34 | lime_fringe 40x18 | grate_trim 44x14 | gutter_run 48x14 | rivet_band 48x10
// columns (_extras_d): pier_tide, col_barnacled, pillar_roots, post_pipes, buttress_stub, col_drowned
// lights (_extras_e): cresset_basket, lamp_chain, lantern_pole, torch_bracket, glow_weed, moon_shaft
import { Img, D, ST, DP, GR, LF, WA, MS, IC, WX, MB, EA, IR, RS, hash, blob, runV, run, bead } from './_extras_kit.mjs';

const waterRun = (img) => {
  blob(img, 8, 5, 7, 4, 3, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? DP[3] : d > 0.45 ? DP[2] : DP[1]), 0.4);
  for (const [x, w, len] of [[2, 2, 28], [7, 3, 40], [12, 2, 22]]) { runV(img, x, 6, len, w, (j, i) => (i === w - 1 ? DP[3] : DP[2]), 1, x);
    for (let j = 0; j < len; j += 9) img.px(x + w - 1, 6 + j, DP[4]);
    const ey = 6 + len; img.px(x + (w > 2 ? 1 : 0), ey, IC[5]); img.px(x + (w > 2 ? 1 : 0), ey + 1, IC[3]); }
  for (let x = 4; x < 14; x++) if (hash(x, 2) > 0.5) img.px(x, 1, DP[3]); };
const tideBand = (img) => {
  let ty = 3; for (let x = 0; x < 48; x++) { if (x % 7 === 0 && hash(x, 4) > 0.5) ty += hash(x, 6) > 0.5 ? 1 : -1; ty = Math.max(2, Math.min(4, ty));
    img.px(x, ty - 1, WX[0]); if (x % 3 !== 2) img.px(x, ty - 2, WX[0]);
    const bot = 9 + Math.round(hash(x >> 1, 3) * 2); for (let y = ty; y < bot; y++) img.px(x, y, y < ty + 3 ? DP[2] : y < ty + 5 ? DP[1] : DP[1]);
    if (hash(x, 8) > 0.6 && bot > 9) img.px(x, bot, DP[1]); }
  for (let x = 2; x < 46; x += 8) for (let y = 3; y < 5; y++) img.px(x + (y & 1), y + 1, DP[3]); };
const rippleBand = (img) => {
  const rows = [[11, 0], [7, 2], [13, -1], [8, 1], [14, 0], [6, -2], [11, 1], [5, 0]];
  rows.forEach(([w, off], k) => { const y = 1 + k * 3, x0 = 13 - (w >> 1) + off;
    run(img, x0, y, w, IC[5]); run(img, x0 + 1, y + 1, w - 1, IC[3]);
    if (k % 2 === 0) { run(img, x0 - 5 - (k & 2), y + 1, 3, IC[2]); run(img, x0 + w + 2, y, 3, IC[2]); } });
  for (const k of [1, 4, 6]) { const y = 1 + k * 3; img.px(23, y + 1, MS[2]); img.px(24, y + 1, MS[2]); img.px(1, y, MS[2]); img.px(2, y, MS[2]); } };
const dripCircle = (img) => {
  for (let y = 0; y < 8; y++) for (let x = 0; x < 20; x++) { const u = (x + 0.5 - 10) / 9, v = (y + 0.5 - 4) / 3.5, d = u * u + v * v; if (d > 1) continue;
    img.px(x, y, v < -0.4 ? IC[2] : v < 0.2 ? IC[1] : v < 0.7 ? WA[3] : WA[2]); }
  for (let x = 5; x < 16; x++) { if (x === 9 || x === 10) continue; const v = x < 7 || x > 13 ? 3 : (x < 8 || x > 12 ? 4 : 5); img.px(x, v, x > 11 ? IC[5] : IC[4]); }
  for (let x = 7; x < 13; x++) if (x !== 9 && x !== 10) img.px(x, 2, IC[3]); img.px(9, 3, IC[5]); img.px(10, 3, IC[5]); img.px(9, 4, IC[3]); img.px(10, 4, IC[3]); };
const mossBloom = (img) => {
  for (const [cx, cy0, rx, ry, s] of [[7, 8, 6, 4.5, 2], [15, 7, 7, 5, 5], [11, 10, 9, 3.5, 8]])
    blob(img, cx, cy0, rx, ry, s, (x, y, d, u, v) => { let t = 2; if (v < 0.3) t = 3; if (v < -0.35 && u > 0.1) t = 4; if (v > 0.45) t = 2; if (d > 0.86) t -= 1; img.px(x, y, GR[Math.max(1, t)]); }, 0.35);
  for (const [x, len] of [[5, 3], [6, 2], [11, 4], [17, 3], [18, 2]]) for (let j = 0; j < len; j++) { let y = 12 + j; if (!img.a(x, 11)) continue; img.px(x, y, j < len - 1 ? GR[2] : LF[3]); }
  for (let x = 4; x < 20; x++) if (img.a(x, 5) && hash(x, 1) > 0.75) img.px(x, 4, GR[3]); };
const limeCrust = (img) => {
  for (const [cx, cy0, rx, ry, s] of [[8, 9, 7, 5.5, 3], [18, 9, 8, 6, 9], [13, 6, 6, 4, 5], [23, 11, 4, 3.5, 2]])
    blob(img, cx, cy0, rx, ry, s, (x, y, d, u, v) => { let c = MB[4]; if (v < -0.3 && u > -0.2) c = MB[5]; if (v < -0.55 && u > 0.15) c = MB[6]; if (v > 0.35 || u < -0.55) c = MB[3]; if (d > 0.88 && v > 0) c = MB[2]; img.px(x, y, c); }, 0.4);
  for (const x of [6, 13, 20]) { const len = 2 + (hash(x, 4) > 0.5 ? 1 : 0); for (let j = 0; j < len; j++) if (img.a(x, 13 + j - 3) || j > 0) img.px(x, 14 + j, j === len - 1 ? MB[2] : MB[3]); } };
const rustStreak = (img) => {
  for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { const u = (x - 2.5) / 3, v = (y - 2) / 2.5; if (u * u + v * v <= 1) img.px(x + 2, y, u > 0 && v < 0.2 ? IR[5] : u < -0.4 ? IR[3] : IR[4]); }
  img.px(6, 1, IR[3]); img.px(3, 3, IR[2]);
  blob(img, 5, 5, 4.5, 2, 4, (x, y, d) => img.px(x, y, d > 0.6 ? RS[0] : RS[1]), 0.3);
  runV(img, 4, 6, 26, 2, (j, i, len) => (j > len - 5 ? (i ? 0 : RS[0]) : i === 1 ? RS[2] : RS[1]), 1, 3);
  runV(img, 7, 6, 14, 1, (j) => (j % 6 < 4 ? RS[0] : 0), 0, 5);
  img.px(5, 32, RS[1]); img.px(5, 33, RS[0]); };
const barnacles = (img) => {
  for (let x = 0; x < 24; x++) { const t = 11 + Math.round(hash(x >> 1, 6) * 1); for (let y = t; y < 14; y++) img.px(x, y, y === t ? ST[3] : ST[2]); }
  const pts = []; for (let k = 0; k < 26; k++) pts.push([1 + Math.floor(hash(k, 1, 4) * 19), 3 + Math.floor(hash(k, 2, 4) * 8), 3 + Math.floor(hash(k, 3, 4) * 2)]);
  pts.sort((a, b) => a[1] - b[1]);
  for (const [x, y, w] of pts) { for (let j = 0; j < 3; j++) { const ww = w + 1 - (j === 0 ? 2 : j === 1 ? 1 : 0), xs = x + (w + 1 - ww >> 1);
      for (let i = 0; i < ww; i++) img.px(xs + i, y + j, j === 0 ? DP[0] : i === ww - 1 ? MB[5] : i === 0 ? MB[2] : MB[4]); }
    img.px(x + 1, y + 2, MB[3]); } };
const slimeSmear = (img) => {
  blob(img, 14, 4, 13, 3.4, 4, (x, y, d, u, v) => img.px(x, y, d > 0.85 ? GR[1] : v < -0.2 ? GR[2] : GR[1]), 0.45);
  for (const [x, w, y] of [[8, 5, 2], [16, 6, 3], [21, 3, 4]]) run(img, x, y, w, IC[2]);
  run(img, 11, 5, 4, LF[3]); };
const weedFringe = (img) => {
  for (let x = 0; x < 32; x++) { img.px(x, 0, LF[2]); if (hash(x >> 1, 3) > 0.35) img.px(x, 1, GR[1]); }
  for (const [x, len, w, s] of [[1, 12, 2, 1], [4, 18, 2, 2], [8, 9, 2, 3], [11, 20, 3, 4], [16, 13, 2, 5], [20, 21, 2, 6], [24, 10, 3, 7], [28, 16, 2, 8]])
    runV(img, x, 2, len, w, (j, i, L) => (j > L - 3 ? (i === w - 1 ? GR[2] : 0) : i === w - 1 ? GR[3] : j % 7 > 4 ? LF[3] : GR[2]), 1, s);
  for (const [x, y] of [[13, 18], [22, 19]]) { img.px(x, y, GR[3]); img.px(x + 1, y, GR[2]); img.px(x + 1, y + 1, LF[3]); } };
const algaeGloss = (img) => {
  blob(img, 13, 4, 12.5, 3.4, 7, (x, y, d, u, v) => img.px(x, y, d > 0.82 ? LF[3] : v < 0 ? GR[1] : LF[3]), 0.4);
  for (const [x, w, y] of [[6, 7, 2], [15, 5, 1], [12, 4, 4], [19, 3, 3]]) run(img, x, y, w, IC[1]);
  run(img, 9, 2, 3, IC[2]); run(img, 17, 1, 2, IC[2]); };
const siltLine = (img) => {
  for (let x = 0; x < 40; x++) { const t = 2 + Math.round(2.2 * Math.sin(x / 5.5) + hash(x >> 2, 5) * 1.2); for (let y = t; y < 8; y++) img.px(x, y, y === t ? EA[5] : y < t + 2 ? EA[4] : y < t + 4 ? EA[3] : EA[2]); }
  for (const [x, w, y] of [[3, 8, 5], [14, 10, 6], [27, 9, 5], [8, 5, 7], [31, 6, 7]]) { for (let i = 0; i < w; i++) if (img.a(x + i, y)) img.px(x + i, y, EA[2]); }
  for (const x of [11, 24, 33]) { img.px(x, 3 - (x === 24 ? 1 : 0), EA[5]); img.px(x + 1, 3 - (x === 24 ? 1 : 0), ST[4]); } };

export const ITEMS_A = [
  D('water_run', 'water stain with three runs down the wall', 'wall', 16, 42, waterRun), D('tide_band', 'a crisp tide band with a lime fringe', 'wall', 48, 12, tideBand),
  D('ripple_band', 'stacked ripple reflections of a falling thread', 'wall', 26, 24, rippleBand), D('drip_circle', 'a drip puddle with a ring', 'floor', 20, 8, dripCircle),
  D('moss_bloom', 'a bloom of moss with hanging fringe', 'wall', 24, 14, mossBloom), D('lime_crust', 'a patch of lime crust', 'wall', 28, 16, limeCrust),
  D('rust_streak', 'a bolt with a rust run', 'wall', 10, 36, rustStreak), D('barnacle_patch', 'a patch of barnacles', 'wall', 24, 14, barnacles),
  D('slime_smear', 'a smear of slime on the flags', 'floor', 28, 8, slimeSmear), D('weed_fringe', 'weed hanging from a ledge', 'wall', 32, 22, weedFringe),
  D('algae_gloss', 'a glossy patch of algae', 'floor', 26, 8, algaeGloss), D('silt_line', 'a silt drift with ripple lines', 'floor', 40, 8, siltLine),
];
