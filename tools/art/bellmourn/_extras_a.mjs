// EXTRAS ROSTER (48) -- Bellmourn's dressing: the town's plaster, oak, cobble and cart-dirt. Sizes in px.
// floor decals (_extras_a): cart_ruts 48x8 | mud_churn 36x10 | hoofprints 32x8 | straw_scatter 32x8 | cabbage_leaves 24x8 | spilled_flour 28x8
//   rain_puddle 30x8 | cobble_weeds 24x10 | horse_dung 16x8 | hopscotch 40x8 (chalk squares, all low-saturation, never pickup-like)
// wall decals (_extras_b): plaster_crack 12x40 | plaster_patch 28x24 (bare brick) | lime_peel 30x22 | damp_stain 26x30 | soot_plume 20x24
//   rain_streaks 24x44 | bill_poster 18x24 (a bell cut) | torn_pennant 28x16 | sill_moss 28x8 | ivy_corner 24x40 | cobweb_corner 20x20
//   bird_lime 14x20 | hub_scrape 20x16 | chalk_tally 16x14
// trim (_extras_c, all sized to a 72 px doorway 42 wide and Straker 64 tall): door_frame_oak 58x92 | jamb_quoins 60x80 | lintel_stone 64x16
//   lintel_oak 60x16 (corbels) | door_head_arch 62x36 | porch_hood 68x34 | window_frame_leaded 36x46 | window_sill_stone 40x10
//   cornice_moulded 64x14 | shutter_pair 52x38 | eave_fascia 64x14 | step_edge 48x9
// columns (_extras_d, at floor): post_jetty 26x118 | pier_stone 28x112 | lamp_standard 22x124 | post_cartshed 24x104 | pillar_arcade 28x118 | gatepost_ball 26x112
// lights (_extras_e, {img, flames}): street_lantern 26x124 | wall_lantern 18x30 | window_glow 30x42 | forge_glow 44x46 | torch_bracket 20x40 | inn_lamp_bell 24x46
import { D, ST, HL, DP, GR, LF, WD, BK, IR, EA, MB, CL, SK, hash, blob, hl, vl, rc, over, lineC, runV, up } from './_extras_kit.mjs';
// one step more edge contrast, so a small decal reads on the cart-rut cobbles: the shape's upper-left rim a step up its ramp (the moon
// side), a dark keyline (deep's darkest) in the empty pixels just under and right of it; kept inside the decal's own bounds (its size
// and foot do not move)
const keyline = (img, c = DP[0], dark = true) => { const W = img.w, H = img.h, src = new Uint32Array(img.d), A = (x, y) => x >= 0 && y >= 0 && x < W && y < H && (src[y * W + x] >>> 24), b = img.bounds();
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { if (A(x, y)) { if (!A(x, y - 1) || !A(x - 1, y)) img.px(x, y, up(src[y * W + x])); } else if (dark && (A(x, y - 1) || A(x - 1, y))) img.px(x, y, c); } };

const cartRuts = (img) => {
  for (const [y, s, a, b] of [[1, 1, 1, 46], [4, 2, 4, 47]]) for (let x = a; x < b; x++) { const wob = hash(x >> 3, s, 4) > 0.72 ? 1 : 0, gy = y + wob, edge = Math.min(x - a, b - 1 - x);
    if (edge < 2 && (x + s) % 2) continue; img.px(x, gy, EA[4]); img.px(x, gy + 1, EA[1]); if (edge > 1) img.px(x, gy + 2, EA[2]); }
  for (let x = 3; x < 45; x++) if (hash(x >> 2, 3, 6) > 0.3) { const y = 3 + (x >> 2 & 1); if (!img.a(x, y)) img.px(x, y, EA[3]); }
  for (const x of [9, 21, 34]) { hl(img, x, 6, 3, ST[4]); hl(img, x, 7, 3, ST[2]); } };
const mudChurn = (img) => {
  blob(img, 18, 6, 17, 3.6, 5, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? EA[1] : v < -0.35 ? EA[3] : v < 0.25 ? EA[2] : EA[1]), 0.4);
  hl(img, 11, 5, 7, CL[2]); hl(img, 12, 6, 5, SK[4]); hl(img, 13, 7, 3, SK[3]);
  for (const [x, y, w] of [[22, 3, 5], [4, 6, 4], [28, 6, 4]]) { hl(img, x, y, w, EA[4]); hl(img, x, y + 1, w, EA[1]); } };
const hoof = (img, x, y) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const u = (i + 0.5 - 3) / 3, v = (j + 0.5 - 2) / 2, d = u * u + v * v; if (d > 1) continue;
    if (i < 2 && j > 0 && j < 3) continue; img.px(x + i, y + j, j === 0 && i > 2 ? EA[4] : j === 3 ? EA[2] : EA[1]); } };
const hoofprints = (img) => { for (const [x, y] of [[1, 3], [9, 0], [17, 4], [25, 1]]) hoof(img, x, y); for (const x of [6, 14, 22, 29]) hl(img, x + 1, 7, 2, EA[2]); };
const strawBit = (img, x, y, len, up) => { for (let i = 0; i < len; i++) { const yy = y - Math.round(i * up); img.px(x + i, yy, i > len - 3 ? HL[6] : HL[5]); img.px(x + i, yy + 1, HL[3]); } };
const straw = (img) => { [[1, 5, 7, 0.2], [7, 3, 6, -0.3], [12, 6, 7, 0.1], [16, 2, 6, 0.3], [21, 5, 8, -0.1], [25, 2, 6, -0.3], [3, 1, 5, 0.2], [27, 6, 4, 0]].forEach(([x, y, l, u]) => strawBit(img, x, y, l, u)); };
const cabbageLeaves = (img) => {
  for (const [cx, cy0, rx, ry, s] of [[7, 5, 6, 2.6, 3], [17, 4.5, 5, 2.4, 8]]) blob(img, cx, cy0, rx, ry, s, (x, y, d, u, v) => img.px(x, y, d > 0.82 ? GR[2] : v < -0.25 ? GR[4] : GR[3]), 0.3);
  hl(img, 3, 5, 9, LF[3]); hl(img, 14, 4, 6, LF[3]);
  blob(img, 12, 3, 3, 1.7, 5, (x, y, d, u, v) => img.px(x, y, v < 0 ? GR[4] : GR[3]), 0.2); hl(img, 10, 6, 5, GR[1]); };
const flour = (img) => {
  for (let x = 2; x < 25; x++) { const t = 7 - Math.round(4 * Math.sin(Math.PI * (x - 2) / 23) * (0.85 + 0.15 * hash(x >> 2, 1))); for (let y = t; y < 8; y++) img.px(x, y, y === t ? MB[7] : y < t + 2 ? MB[6] : y < 7 ? MB[5] : MB[3]); }
  for (let x = 5; x < 22; x++) if (x % 7 < 5) over(img, x, 6, MB[4]);
  hl(img, 25, 6, 3, MB[5]); hl(img, 0, 7, 2, MB[4]); hl(img, 26, 7, 2, MB[3]); };
const puddle = (img) => {
  for (let y = 0; y < 8; y++) for (let x = 0; x < 30; x++) { const u = (x + 0.5 - 15) / 14.5, v = (y + 0.5 - 4) / 3.6, d = u * u + v * v; if (d > 1) continue; img.px(x, y, d > 0.8 ? EA[1] : v < -0.1 ? SK[3] : SK[2]); }
  hl(img, 8, 3, 9, CL[2]); hl(img, 19, 4, 5, SK[4]); hl(img, 20, 2, 5, SK[4]); hl(img, 11, 5, 4, SK[4]); hl(img, 21, 3, 3, CL[4]); hl(img, 22, 2, 2, CL[5]); };
const cobbleWeeds = (img) => {
  for (const [x, w] of [[1, 9], [14, 9]]) for (let j = 0; j < 4; j++) for (let i = 0; i < w; i++) { const e = i === 0 || i === w - 1, t = j === 0 ? 5 : j === 3 ? 2 : 4; if (e && j === 0) continue; img.px(x + i, 6 + j, ST[e && i === w - 1 ? t - 1 : t]); }
  rc(img, 10, 7, 4, 3, DP[1]);
  const blade = (x, y, h, lean, c) => { for (let j = 0; j < h; j++) { img.px(x + Math.round(lean * j / h), y - j, j === h - 1 ? GR[5] : c); } };
  blade(10, 9, 5, -2, GR[4]); blade(11, 9, 6, 0, GR[3]); blade(12, 9, 4, 2, GR[4]); blade(13, 9, 5, 3, GR[3]); blade(22, 9, 4, 1, GR[4]); blade(23, 9, 5, 2, GR[3]); blade(21, 9, 3, -1, GR[3]); keyline(img); };
const dung = (img) => {
  for (const [cx, cy0, r, s] of [[5, 5, 4, 1], [11, 5.5, 3.6, 2], [8, 3, 3, 3]]) blob(img, cx, cy0, r, r * 0.7, s, (x, y, d, u, v) => img.px(x, y, v < -0.3 && u < 0.3 ? WD[3] : v > 0.3 ? WD[1] : WD[2]), 0.2);
  hl(img, 2, 7, 12, BK[0]); keyline(img); };
const hopscotch = (img) => {
  const c = MB[6], d = MB[5];
  for (let k = 0; k < 6; k++) { const x = 1 + k * 6; vl(img, x, 1, 5, k % 3 === 1 ? d : c); }
  hl(img, 1, 1, 14, c); hl(img, 1, 5, 14, d); hl(img, 16, 1, 12, d); hl(img, 16, 5, 12, c);
  hl(img, 31, 2, 7, c); hl(img, 31, 4, 7, d); vl(img, 30, 2, 3, c); vl(img, 38, 2, 3, d); hl(img, 32, 3, 3, MB[7]);
  hl(img, 3, 3, 2, MB[7]); hl(img, 9, 3, 2, MB[7]); hl(img, 21, 3, 2, MB[7]); hl(img, 15, 7, 3, d); keyline(img, 0, false); };   // chalk: no keyline (it would fill the squares), only the brighter line
export const ITEMS_A = [
  D('cart_ruts', 'Cart ruts, two furrows and a ridge between', 'floor', 48, 8, cartRuts),
  D('mud_churn', 'Churned mud with a skim of puddle', 'floor', 36, 10, mudChurn),
  D('hoofprints', 'Four hoofprints in the packed earth', 'floor', 32, 8, hoofprints),
  D('straw_scatter', 'Straw scattered off a cart', 'floor', 32, 8, straw),
  D('cabbage_leaves', 'Cabbage leaves trodden at the market', 'floor', 24, 8, cabbageLeaves),
  D('spilled_flour', 'A drift of spilled flour', 'floor', 28, 8, flour),
  D('rain_puddle', 'Rain puddle with the moon in it', 'floor', 30, 8, puddle),
  D('cobble_weeds', 'Weeds between cobbles', 'floor', 24, 10, cobbleWeeds),
  D('horse_dung', 'Horse dung, a tidy heap', 'floor', 16, 8, dung),
  D('hopscotch', 'Children\'s hopscotch in chalk', 'floor', 40, 8, hopscotch),
];
