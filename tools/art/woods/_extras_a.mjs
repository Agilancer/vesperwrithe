// EXTRAS ROSTER (48) -- the Gallowswood's dressing: leaf-mould, black peat, bark, split timber, moon-cold stone. Sizes in px.
// floor decals (_extras_a, _extras_b), all low-saturation, nothing pickup-like:
//   leaf_drift 40x8 | acorn_husks 26x7 | peat_puddle 36x8 | wolf_tracks 46x9 | boot_prints 38x8 | cart_rut_mud 48x8
//   drag_marks 42x8 | scuffed_litter 32x8 | moss_cushion 32x10 | lichen_stone 22x12 | toadstool_scatter 26x10 | bone_scatter 28x8
//   feather_fall 26x8 | fallen_needles 36x7 | twig_scatter 36x9 | pebble_spill 28x7 | owl_pellets 18x7 | cobweb_fork 30x28 (wall)
//   fern_fronds 34x14 | root_crawl 46x9 | claw_gashes 28x9 | ash_ring 34x9 | silt_streak 40x6 | reed_litter 38x7
// trim (_extras_c, a 72 px doorway is 44 wide here; jambs 8, lintel 12): cabin_frame_log 68x88 | cabin_frame_plank 62x86 | lintel_log 76x15
//   root_arch_frame 66x92 | mill_door_frame 66x88 | window_shutters 54x44 | eave_boards 84x16 | post_caps 40x24 | bridge_rail 84x42
//   fence_rail 84x38 | log_corner_ends 40x60 | step_edge 52x11
// columns (_extras_d, at floor, 100..130 tall): birch_trunk 26x128 | dead_pine 44x124 | totem_post 34x122 | gate_post 36x112
//   ash_sapling 24x128 | hollow_oak 66x130
// lights (_extras_e, {img, flames}): campfire 40x28 | hung_lantern 28x46 | torch_stake 16x74 | cabin_window_glow 36x42
//   shrine_candle 26x30 | wisp_stake 20x60
import { D, Img, VG, ST, GR, LF, WD, BK, EA, WX, SK, CL, GL, AS, hash, blob, hl, vl, rc, over, lineC, litter, leafBit, lie } from './_extras_kit.mjs';

const LEAVES = [[EA[4], EA[3]], [WD[3], WD[2]], [GR[3], GR[2]], [EA[3], EA[2]], [WD[2], WD[1]]];

const leafDrift = (img) => {
  const top = (x) => 7 - Math.round(6 * Math.sin(Math.PI * (x + 1) / 40) * (0.8 + 0.2 * hash(x >> 2, 1, 2)));
  for (let x = 1; x < 39; x++) for (let y = top(x); y < 8; y++) img.px(x, y, y > 5 ? EA[1] : EA[2]);
  litter(img, 1, 0, 38, 6, (x, y) => x >= 1 && x < 39 && y >= top(x) && y < 7, 4, LEAVES);
  for (let x = 1; x < 39; x++) { const t = top(x); if (img.a(x, t)) img.px(x, t, x > 20 ? EA[5] : EA[4]); }
  leafBit(img, 33, 6, 4, WD[3], WD[2]); leafBit(img, 0, 6, 3, EA[3], EA[2]); };
const acorns = (img) => {
  for (const [x, y] of [[3, 3], [11, 4], [19, 2], [22, 4]]) { rc(img, x, y + 1, 3, 3, WD[3]); hl(img, x, y + 1, 3, WD[4]); hl(img, x, y + 3, 3, WD[2]); hl(img, x - 1, y, 5, BK[3]); hl(img, x, y - 1, 3, BK[4]); }
  for (const [x, y] of [[7, 5], [15, 5]]) { hl(img, x, y, 4, BK[3]); hl(img, x, y + 1, 4, BK[2]); hl(img, x + 1, y - 1, 2, BK[4]); }
  leafBit(img, 0, 5, 3, EA[3], EA[2]); leafBit(img, 20, 6, 4, WD[2], WD[1]); leafBit(img, 11, 6, 3, GR[3], GR[2]); };
const puddle = (img) => {
  blob(img, 18, 4, 17.5, 3.6, 5, (x, y, d, u, v) => img.px(x, y, d > 0.84 ? (v < 0 ? EA[3] : EA[2]) : d > 0.74 ? EA[1] : v < -0.2 ? SK[3] : SK[2]), 0.28);
  hl(img, 22, 2, 7, CL[3]); hl(img, 24, 3, 5, CL[4]); hl(img, 9, 4, 5, SK[4]); hl(img, 11, 5, 3, SK[4]);
  hl(img, 4, 7, 5, EA[3]); hl(img, 27, 7, 6, EA[3]); hl(img, 13, 0, 4, EA[3]); };
// a wolf's forefoot: four toes in an arc, a heel pad, set in a smear of mud
const paw = (img, x, y) => {
  blob(img, x + 5, y + 4, 6, 3.6, x, (X, Y, d, u, v) => img.px(X, Y, d > 0.8 ? EA[4] : EA[3]), 0.25);
  for (const [tx, ty] of [[0, 3], [2, 1], [5, 1], [7, 3]]) { rc(img, x + tx, y + ty, 2, 2, EA[1]); img.px(x + tx + 1, y + ty + 1, EA[0]); }
  rc(img, x + 2, y + 3, 5, 3, EA[1]); hl(img, x + 3, y + 5, 3, EA[0]); hl(img, x + 6, y + 3, 1, EA[4]); };
const wolfTracks = (img) => { paw(img, 1, 0); paw(img, 12, 1); paw(img, 24, 0); paw(img, 36, 1); };
const boot = (img, x, y, flip) => {
  blob(img, x + 5, y + 3, 5.8, 3.2, x + 3, (X, Y, d) => img.px(X, Y, d > 0.8 ? EA[4] : EA[3]), 0.2);
  const sole = (a, w) => { rc(img, x + a, y + 1, w, 4, EA[1]); hl(img, x + a, y + 1, w, EA[0]); hl(img, x + a + 1, y + 4, w - 1, EA[3]); };
  if (flip) { sole(1, 3); sole(5, 6); } else { sole(0, 6); sole(7, 3); } };
const bootPrints = (img) => { boot(img, 1, 0, false); boot(img, 13, 3, true); boot(img, 24, 0, false); boot(img, 31, 3, true); };
const cartRut = (img) => {
  for (const [y0, wob] of [[1, 1], [5, 2]]) for (let x = 1; x < 47; x++) { const y = y0 + (hash(x >> 3, wob, 4) > 0.7 ? 1 : 0), edge = Math.min(x - 1, 46 - x); if (edge < 2 && x % 2) continue;
    img.px(x, y, EA[4]); img.px(x, y + 1, EA[1]); if (edge > 1) img.px(x, y + 2, EA[2]); }
  for (let x = 3; x < 46; x++) if (hash(x >> 2, 3, 6) > 0.35 && !img.a(x, 3)) img.px(x, 3, EA[3]);
  hl(img, 18, 2, 9, SK[3]); hl(img, 20, 6, 7, SK[3]); hl(img, 22, 2, 3, CL[3]); hl(img, 21, 6, 2, CL[3]);
  for (const x of [8, 31, 40]) { hl(img, x, 7, 3, ST[2]); hl(img, x, 6, 3, ST[3]); } };
const dragMarks = (img) => {
  for (const [y0, dy] of [[1, 0], [3, 0], [5, 1]]) for (let x = 2 + y0; x < 34; x++) { const y = y0 + (x > 24 ? Math.round((x - 24) * dy * 0.3) : 0); img.px(x, y, EA[1]); img.px(x, y + 1, x % 5 === 0 ? EA[2] : EA[3]); }
  blob(img, 37, 4.5, 4.5, 3, 7, (x, y, d, u, v) => img.px(x, y, v < -0.2 ? EA[5] : EA[4]), 0.2); hl(img, 33, 7, 8, EA[1]);
  leafBit(img, 34, 5, 3, EA[3], EA[2]); leafBit(img, 0, 6, 4, WD[2], WD[1]); leafBit(img, 20, 7, 3, EA[3], EA[2]); };
const scuffed = (img) => {
  blob(img, 16, 4.2, 12.5, 2.8, 4, (x, y, d, u, v) => img.px(x, y, d > 0.7 ? EA[2] : EA[1]), 0.3);
  for (const [x, y, L] of [[7, 3, 9], [10, 5, 11], [14, 2, 8]]) { hl(img, x, y, L, EA[0]); hl(img, x + 1, y + 1, L - 2, EA[3]); }
  litter(img, 0, 0, 5, 7, (x, y) => x >= 0 && x < 6 && y > 0 && y < 7 && x + y > 4 - 1, 3, LEAVES); litter(img, 26, 0, 31, 7, (x, y) => x > 25 && x < 32 && y > 0 && y < 7, 5, LEAVES);
  leafBit(img, 3, 7, 4, EA[3], EA[2]); leafBit(img, 24, 7, 5, WD[3], WD[2]); };
const mossCushion = (img) => {
  const dome = (cx, w, h0, hgt) => { for (let x = cx - w; x <= cx + w; x++) { const u = (x + 0.5 - cx) / w, top = Math.round(h0 - hgt * Math.sqrt(Math.max(0, 1 - u * u))); for (let y = top; y < 9; y++) { const lit = y - top < 2 && u > -0.4; img.px(x, y, y >= 8 ? LF[3] : y - top === 0 ? (u > 0 ? GR[5] : GR[4]) : lit ? GR[4] : u > 0.35 ? GR[3] : u < -0.5 || y > 6 ? GR[2] : GR[3]); } } };
  dome(10, 10, 9, 6); dome(23, 8, 9, 7); dome(17, 6, 9, 8);
  for (const [x, y] of [[12, 3], [22, 4], [7, 5], [27, 6]]) { hl(img, x, y, 3, GR[4]); hl(img, x - 1, y + 1, 2, GR[2]); }
  hl(img, 4, 9, 24, LF[3]); hl(img, 0, 9, 3, EA[1]); hl(img, 29, 9, 3, EA[1]); };
const lichenStone = (img) => {
  for (let y = 0; y < 11; y++) for (let x = 0; x < 22; x++) { const u = (x + 0.5 - 11) / 10.8, v = (y + 0.5 - 11) / 10.4; if (u * u + v * v > 1) continue; const t = v < -0.7 ? 5 : u > 0.5 ? 4 : v > 0.55 ? 2 : u < -0.6 ? 2 : 3; img.px(x, y, ST[t]); }
  hl(img, 1, 11, 20, EA[1]);
  for (const [cx, cy0, r, s] of [[8, 3.5, 3.4, 1], [15, 6, 3.6, 2], [6, 8, 2.8, 3], [12, 9, 2.2, 4]]) blob(img, cx, cy0, r, r * 0.8, s, (x, y, d, u, v) => { if (img.a(x, y)) img.px(x, y, d > 0.72 ? GR[2] : v < -0.2 && u > 0 ? GR[4] : GR[3]); }, 0.25);
  hl(img, 8, 5, 3, VG[2]); hl(img, 14, 8, 3, VG[2]); };
const toadstools = (img) => {
  hl(img, 1, 9, 24, GR[2]); hl(img, 5, 8, 4, GR[3]); hl(img, 15, 8, 5, GR[3]);
  const st = (x, yb, w, h) => { const sx = x + (w >> 1) - 1; for (let j = 0; j < h; j++) { img.px(sx, yb - j, WX[0]); img.px(sx + 1, yb - j, WX[1]); }
    for (let j = 0; j < 3; j++) { const ww = w - (j === 0 ? 2 : 0); for (let i = 0; i < ww; i++) { const X = x + i + (j === 0 ? 1 : 0); img.px(X, yb - h - 2 + j, j === 0 ? EA[5] : i > ww * 0.6 ? EA[4] : j === 2 ? EA[2] : EA[3]); } } hl(img, x, yb - h, w, EA[1]); };
  st(2, 8, 6, 3); st(10, 9, 5, 4); st(17, 8, 7, 3); st(12, 6, 4, 2); };
const boneScatter = (img) => {
  const bone = (x, y, L, up) => { for (let i = 0; i < L; i++) { const yy = y - Math.round(i * up); img.px(x + i, yy, WX[1]); img.px(x + i, yy + 1, WX[0]); } for (const e of [0, L - 1]) { const yy = y - Math.round(e * up); img.px(x + e, yy - 1, WX[1]); img.px(x + e, yy + 2, WX[0]); } };
  bone(2, 4, 8, 0.1); bone(14, 3, 6, -0.2); bone(18, 6, 7, 0);
  for (const [x, y] of [[6, 1], [9, 1], [12, 1]]) { hl(img, x, y, 2, WX[1]); img.px(x - 1, y + 1, WX[0]); hl(img, x, y + 1, 2, WX[0]); img.px(x + 1, y + 2, WX[0]); }
  rc(img, 24, 3, 3, 3, WX[1]); hl(img, 24, 5, 3, WX[0]); hl(img, 23, 2, 2, WX[0]); hl(img, 1, 7, 26, EA[1]); };
const featherFall = (img) => {
  const f = (x0, y0, x1, y1) => { const n = 9, dx = (x1 - x0) / n, dy = (y1 - y0) / n; lineC(img, x0, y0 + 1, x1, y1 + 1, BK[1]);
    for (let i = 0; i <= n; i++) { const x = Math.round(x0 + dx * i), y = Math.round(y0 + dy * i), w = i < 2 ? 0 : i > 7 ? 1 : 2; for (let k = -w; k <= w; k++) over2(img, x, y + k, k < 0 ? BK[4] : BK[3]); } };
  f(2, 2, 11, 5); f(13, 6, 22, 2); f(8, 7, 14, 7); img.px(21, 2, BK[4]); lineC(img, 3, 1, 4, 1, WX[0]); };
const over2 = (img, x, y, c) => img.px(x, y, c);
const needles = (img) => {
  const top = (x) => 6 - Math.round(3 * Math.sin(Math.PI * (x + 1) / 36)), cols = [WD[3], EA[4], WD[2], GR[2]];
  for (let y = 0; y < 7; y++) for (let x = 0; x < 36; x += 1) { if (y < top(x)) continue; const h = hash(x, y, 7);
    if (h < 0.3) { const c = cols[Math.floor(hash(x, y, 8) * cols.length)], dx = hash(x, y, 9) > 0.5 ? 1 : -1; for (let i = 0; i < 4; i++) if (y + (i >> 1) < 7) img.px(x + i * dx, y + (i >> 1), i === 3 ? EA[2] : c); } }
  for (let x = 0; x < 36; x++) { const t = top(x); if (img.a(x, t)) img.px(x, t, WD[4]); img.px(x, 6, img.a(x, 6) ? EA[2] : 0); } };
const twigs = (img) => {
  const tw = (pts, c, c2) => { for (let i = 0; i + 1 < pts.length; i++) lineC(img, pts[i][0], pts[i][1] + 1, pts[i + 1][0], pts[i + 1][1] + 1, EA[1]); for (let i = 0; i + 1 < pts.length; i++) lineC(img, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], c); img.px(pts[0][0], pts[0][1], c2); };
  tw([[1, 6], [8, 5], [16, 4], [24, 3]], BK[4], WD[2]); tw([[8, 5], [11, 2], [13, 1]], BK[3], BK[4]); tw([[16, 4], [18, 7], [20, 7]], BK[3], BK[3]);
  tw([[22, 7], [29, 7], [35, 5]], BK[4], WD[2]); tw([[29, 7], [31, 4]], BK[3], BK[4]); tw([[4, 1], [9, 1], [13, 2]], BK[3], BK[4]); };
const pebbles = (img) => {
  hl(img, 1, 6, 26, EA[1]);
  for (const [x, w, h, y] of [[1, 5, 3, 3], [7, 4, 3, 3], [12, 6, 4, 2], [19, 4, 3, 3], [24, 4, 3, 3], [15, 3, 2, 5]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; img.px(x + i, y + j, ST[j === 0 ? 5 : j === h - 1 ? 2 : i > w / 2 ? 4 : 3]); } hl(img, x + 1, y + h, w - 1, EA[0]); } };
const pellets = (img) => {
  for (const [x, y, w] of [[1, 3, 5], [8, 1, 4], [11, 4, 5]]) { rc(img, x, y, w, 3, BK[3]); hl(img, x, y, w, BK[4]); hl(img, x + 1, y + 2, w - 1, BK[2]); img.px(x, y + 1, BK[2]); img.px(x + w - 1, y + 2, BK[2]); hl(img, x + 1, y + 1, 2, WX[0]); hl(img, x + 1, y + 3, w - 1, EA[1]); } };
const cobweb = (img) => {
  const W = CL[5], w2 = CL[3];
  lineC(img, 0, 1, 29, 1, BK[3]); lineC(img, 0, 0, 29, 0, BK[4]); lineC(img, 1, 0, 1, 26, BK[3]); lineC(img, 0, 0, 0, 27, BK[4]);
  const ang = [0.05, 0.3, 0.6, 0.9, 1.2, 1.5];
  for (const a of ang) { const L = a < 0.2 || a > 1.4 ? 26 : 24; lineC(img, 2, 2, 2 + Math.round(Math.cos(a) * L), 2 + Math.round(Math.sin(a) * L), a > 0.7 ? w2 : W); }
  for (const r of [6, 11, 16, 21, 26]) { let px = null; ang.forEach((a, i) => { const p = [2 + Math.round(Math.cos(a) * r), 2 + Math.round(Math.sin(a) * r * (1 + (r > 14 ? -0.05 : 0)))]; if (px && p[0] < 30 && p[1] < 28) { const sx = (px[0] + p[0]) / 2, sy = (px[1] + p[1]) / 2 - 1.4 * (r / 12); lineC(img, px[0], px[1], Math.round(sx), Math.round(sy), r % 2 ? w2 : W); lineC(img, Math.round(sx), Math.round(sy), p[0], p[1], r % 2 ? w2 : W); } px = p; }); }
  for (const [x, y] of [[9, 6], [16, 10]]) { rc(img, x, y, 2, 2, GL[4]); img.px(x + 1, y, GL[5]); } };
// a decal painted 7 high, set on the floor line of an 8 high picture (the minimum)
const D7 = (k, t, at, w, fn) => D(k, t, at, w, 8, (img) => { const s = new Img(w, 7); fn(s); img.blit(s, 0, 1); });
export const ITEMS_A = [
  D('leaf_drift', 'Drift of oak leaves banked against the wind', 'floor', 40, 8, leafDrift),
  D7('acorn_husks', 'Acorns and split husks under the oak', 'floor', 26, acorns),
  D('peat_puddle', 'Black peat puddle with the cold sky in it', 'floor', 36, 8, puddle),
  D('wolf_tracks', 'Four wolf prints pressed in wet mud', 'floor', 46, 9, wolfTracks),
  D('boot_prints', 'Boot prints in the mud, heel and sole', 'floor', 38, 8, bootPrints),
  D('cart_rut_mud', 'Cart ruts in mud with rain standing in them', 'floor', 48, 8, cartRut),
  D('drag_marks', 'Three drag furrows ending in a heap of turned earth', 'floor', 42, 8, dragMarks),
  D('scuffed_litter', 'Leaf litter scuffed aside to bare earth', 'floor', 32, 8, scuffed),
  D('moss_cushion', 'Moss cushion with a moon-lit crown', 'floor', 32, 10, mossCushion),
  D('lichen_stone', 'Flat stone crusted with lichen', 'floor', 22, 12, lichenStone),
  D('toadstool_scatter', 'Dull brown toadstools in a moss tuft', 'floor', 26, 10, toadstools),
  D('bone_scatter', 'Small bones of some animal, picked clean', 'floor', 28, 8, boneScatter),
  D('feather_fall', 'Three crow feathers on the ground', 'floor', 26, 8, featherFall),
  D7('fallen_needles', 'Drift of fallen pine needles', 'floor', 36, needles),
  D('twig_scatter', 'Dead twigs wind-thrown on the path', 'floor', 36, 9, twigs),
  D7('pebble_spill', 'Pebbles washed out of the bank', 'floor', 28, pebbles),
  D7('owl_pellets', 'Three owl pellets under a perch', 'floor', 18, pellets),
  D('cobweb_fork', 'Cobweb spun in the fork of two twigs', 'wall', 30, 28, cobweb),
];
export { LEAVES, over2 };
