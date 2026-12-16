// The Castle Approach, floor scenery (FLOOR builder, sf_, 26 pieces, back layer). ROSTER, sized to Straker (64 px; 1 m ~ 37 px):
//  A: the hewn road (stone)
//  sf_milestone       26 x 38  a warm-grey drum milestone on its footing, "III" and the flame horns cut in it, frost-spalled  (a milestone 24..36)
//  sf_guard_stones    52 x 21  a kerb of a basalt prism laid on its side, two dome-topped guard stones scarred by wheel hubs at 13
//  sf_basalt_stumps   46 x 35  four broken six-sided basalt column stumps (33, 21, 25, 14 tall): the crag's own stone where the road was cut
//  sf_fallen_block    48 x 30  a pillowed cyclopean block tumbled out of a revetment (lewis hole, punch marks) with a wedge stone
//  sf_scree_heap      58 x 22  a heap of flat, angular basalt shards at the angle of repose, a prism end in it
//  sf_frost_boulder   42 x 34  a basalt boulder split by frost, rime in the crack and on its tops, a thorn sprig out of the split
//  sf_cairn           30 x 44  a way-cairn of basalt and grey slabs (34) with a stick and a blood-red rag on top
//  sf_prism_trough    62 x 20  a basalt prism laid in two chocks and hollowed into a horse trough, water level, a wet patch
//  B: the guard's gear
//  sf_polearm_block   30 x 84  a squared cyclopean socket block holding a bill, a glaive and a voulge upright (76..80), red tassels
//  sf_bolt_heap       34 x 14  spent and broken crossbow bolts swept into a heap (bolts 13 long, quarrel heads, red and parchment vanes)
//  sf_bolt_chest      40 x 30  a long iron-strapped bolt chest on skids, lid open back, bolts standing in it, the horns in red paint
//  sf_quivers         34 x 22  two hide-covered bolt quivers: one standing full, one fallen spilling its bolts
//  sf_shield_stake    26 x 66  a heater shield (24) of the Gate, black with the red flame horns, hung on a stake in a stone collar
//  sf_broken_pavise   42 x 38  a split pavise (46 whole) fallen back against a stone, red paint flaking to gesso, a bolt in it
//  sf_helm_tree       34 x 58  a peg post on a cross foot hung with a kettle hat, a sallet and a great helm (11..13 each)
//  sf_warning_post    28 x 54  a stake with a skull spiked on top and a red board of the flame horns hung under its crossbar
//  C: the road's furniture
//  sf_banner_pole     28 x 108 a gonfalon of blood red on a 104 pole, crossbar and finial, in a wedged stone socket
//  sf_lamp_pillar     16 x 70  a basalt prism pillar (52) with an iron cap and a horn lantern on it, flame at ~62 (flames)
//  sf_hitching_rail   46 x 32  two squared grey posts with an iron rail at 26 and tether rings
//  sf_chain_weight    38 x 26  a tapered basalt counterweight with an iron staple, heavy chain draped over it and heaped
//  sf_cart_wheel      40 x 36  a spare cart wheel (34) leaned on a chock stone: two spokes snapped, the tyre sprung
//  sf_water_cask      40 x 26  a water cask on its side in a stone cradle, a spigot and a horn cup on a cord, a wet patch
//  sf_grit_bin        44 x 30  a road-grit bin seen from its end (sloped lid), a shovel leaned on it and a slit grit sack
//  sf_gabions         40 x 32  two wicker gabions filled with earth and stones, the road's fieldwork
//  sf_drum_stool      36 x 24  a guard's three-legged stool and a rope-tensioned signal drum with its sticks
//  sf_thorn_bush      48 x 42  black thorn bent flat by the wind out of a crack between two stones
import { mk, item, prism, lying, slab, rock, post, beam, bar, rod, cloth, horns, thornBranch, leaves, chips, streak, nudge, nudgeRect,
  Shape, render, idx, H, cl, BAS, CYC, DP, ST, I, WD, BK, LF, GR, CP, BL, EA, IC, WT, MN, GL, RB, DI } from './_scenery_kit.mjs';

// a carved stroke (V-cut): the cut is dark, the light falls on its lower-west wall
const cut = (img, x, y, R) => { img.px(x, y, R[1]); nudge(img, x - 1, y + 1, 1); };
// a tuft of wind-burnt turf at a foot (short blades in 2 px clusters, combed west)
function turf(img, x, yb, w, seed = 1) { for (let i = 0; i < w; i += 2) { const h = 1 + Math.floor(H(i, 1, seed) * 3); for (let j = 0; j < h; j++) { img.px(x + i - (j > 1 ? 1 : 0), yb - 1 - j, j === h - 1 ? GR[2] : (H(i, j, seed) > 0.5 ? RB[1] : GR[1])); img.px(x + i + 1 - (j > 1 ? 1 : 0), yb - 1 - j, j === 0 ? GR[1] : RB[2]); } } }

const milestone = () => mk(26, 38, (img) => {
  const cx = 13;
  slab(img, 3, 31, 20, 7, CYC, 3, { chip: 1, seed: 3 });
  const sh = new Shape(26, 38); sh.turn(cx, [[2, 3], [3, 5.5], [4, 7], [5, 8], [31, 8]], 1);
  render(img, sh, { 1: { R: CYC, b: 3, mode: 'cyl', hi: 1, lo: 0 } });
  for (let i = 5; i < 21; i++) { img.px(i, 31, CYC[1]); }                                     // the drum's seat on its footing
  // III cut in the drum, worn: serifs joined, the middle stroke's foot gone
  const tx = 8, ty = 9; for (let k = 0; k < 3; k++) { const x = tx + k * 4; for (let j = 0; j < 6; j++) cut(img, x + 1, ty + j, CYC); cut(img, x, ty, CYC); cut(img, x + 2, ty, CYC); if (k !== 1) { cut(img, x, ty + 5, CYC); cut(img, x + 2, ty + 5, CYC); } }
  for (let i = tx; i < tx + 11; i++) cut(img, i, ty - 2, CYC);                                // the rule over the number
  // the flame horns, cut lower on the drum
  const g = new Img0(7, 5); horns(g, 0, 0, 0, 1, 1); for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) if (g.a(i, j)) cut(img, 10 + i, 19 + j, CYC);
  // a frost spall off the east shoulder (fresh, paler fracture) and a water streak down the shaded flank
  for (const [x, y] of [[20, 5], [20, 6], [19, 5], [20, 7]]) img.px(x, y, 0); for (const [x, y] of [[19, 6], [19, 7], [18, 6], [20, 8]]) img.px(x, y, CYC[5]);
  streak(img, 7, 6, 18, -1, 2, 4); streak(img, 6, 31, 5, -1, 2, 2);
  chips(img, 6, 26, 14, 4, 3, -1, 7);
  turf(img, 2, 38, 6, 3); turf(img, 19, 38, 6, 5);
});
// a scratch image for stamping the device as cuts
class Img0 { constructor(w, h) { this.w = w; this.h = h; this.m = new Uint8Array(w * h); } px(x, y) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.m[y * this.w + x] = 1; } a(x, y) { return this.m[y * this.w + x]; } }

const guardStones = () => mk(52, 21, (img) => {
  // the kerb: a basalt prism laid along the road edge, broken in two drums
  lying(img, 1, 15, 25, 6, { seams: [], seed: 2 }); lying(img, 26, 16, 25, 5, { seams: [12], seed: 3 });
  // two guard stones (warm grey, turned to a dome), set in the kerb's line to keep hubs off the wall
  const sh = new Shape(52, 21);
  sh.turn(10, [[2, 2.5], [3, 4], [4, 5], [6, 5.5], [18, 6.5]], 1);
  sh.turn(40, [[6, 2], [7, 3.5], [8, 4.5], [10, 5], [19, 5.5]], 2);
  render(img, sh, { 1: { R: CYC, b: 3, mode: 'cyl', hi: 1, lo: 0 }, 2: { R: CYC, b: 3, mode: 'cyl', hi: 1, lo: 0 } });
  // hub scars: pale scratches where the wheels ground past at hub height, and a rust smear
  for (const [x, y, w] of [[7, 7, 4], [9, 9, 5], [38, 10, 4], [40, 12, 3]]) for (let i = 0; i < w; i++) nudge(img, x + i, y, 1);
  for (const [x, y] of [[13, 8], [43, 11]]) { img.px(x, y, EA[3]); img.px(x + 1, y, EA[2]); img.px(x, y + 1, EA[2]); }
  streak(img, 5, 6, 10, -1, 2, 6); chips(img, 34, 12, 10, 6, 2, -1, 4);
  for (let i = 4; i < 17; i++) img.px(i, 18, CYC[1]); for (let i = 35; i < 46; i++) img.px(i, 19, CYC[1]);   // seated in the ground
});

const basaltStumps = () => mk(46, 35, (img) => {
  const yb = 35;
  prism(img, 31, yb, 11, 25, { split: [0.28, 0.66], joints: [9, 17], top: (i) => (i > 6 ? 3 : i > 4 ? 1 : 0), seed: 4 });
  prism(img, 22, yb, 10, 14, { split: [0.2, 0.62], top: (i) => (i < 4 ? 0 : i < 6 ? 1 : 2), seed: 3 });
  prism(img, 1, yb, 12, 21, { split: [0.25, 0.7], joints: [8], top: (i) => (i < 3 ? 2 : 0), seed: 1 });
  prism(img, 11, yb, 12, 33, { split: [0.3, 0.72], joints: [11, 23], top: (i) => (i < 2 ? 1 : 0), seed: 2 });
  // spalls at the foot
  rock(img, [[3, 35], [5, 31], [9, 32], [10, 35]], BAS, 3, { n: 2, seed: 5 }); rock(img, [[40, 35], [41, 31], [45, 32], [45, 35]], BAS, 3, { n: 2, seed: 6 });
});

const fallenBlock = () => mk(48, 30, (img) => {
  rock(img, [[2, 17], [8, 10], [14, 11], [16, 29], [2, 29]], CYC, 2, { n: 3, seed: 5 });
  const B = rock(img, [[8, 12], [17, 4], [32, 2], [43, 8], [45, 21], [40, 29], [11, 29], [7, 21]], CYC, 3, { n: 7, seed: 2 });
  // punch-dressing: short diagonal pick marks in rows over the face, where the mason worked it
  for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const x = 14 + k * 5 + (r % 2) * 2, y = 9 + r * 5; if (B.at(x, y) >= 0 && B.at(x + 1, y + 1) >= 0 && B.at(x, y - 1) >= 0) { nudge(img, x, y, -1); nudge(img, x + 1, y + 1, -1); } }
  // the lewis hole (the slot the lifting dog bit into), now on its east flank as it lies
  for (let j = 0; j < 4; j++) { img.px(38, 12 + j, DP[0]); img.px(39, 12 + j, DP[1]); } img.px(37, 12, CYC[4]); img.px(37, 16, CYC[2]);
  // a fresh fracture at the upper west corner (paler), grit at the foot
  for (const [x, y, d] of [[17, 5, 1], [18, 5, 1], [16, 6, 1], [17, 6, 1], [15, 7, 0]]) nudge(img, x, y, d);
  rock(img, [[22, 30], [24, 27], [28, 27], [30, 30]], BAS, 3, { n: 1, seed: 8 }); rock(img, [[41, 30], [43, 28], [47, 29], [47, 30]], BAS, 2, { n: 1, seed: 9 });
});

const screeHeap = () => mk(58, 22, (img) => {
  const W = 56, HH = 21, yb = 22, seed = 11, cs = 5;
  const prof = (u) => { const p = 0.44; return u < p ? Math.pow(u / p, 1.25) : Math.pow((1 - u) / (1 - p), 1.15); };
  const cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / (cs * 0.7)); let d1 = 9, d2 = 9, k1 = 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const cx = gx + a, cy = gy + c, ox = (cx + H(cx, cy, seed)) * cs, oy = (cy + H(cx, cy, seed + 1)) * cs * 0.7, d = Math.hypot(px - ox, (py - oy) * 1.5); if (d < d1) { d2 = d1; d1 = d; k1 = cx * 131 + cy; } else if (d < d2) d2 = d; } return { k: k1, e: d2 - d1 }; };
  const tops = []; for (let i = 0; i < W; i++) { const u = (i + 0.5) / W, t = Math.round(HH * prof(u) + (H(i >> 2, 3, seed) - 0.5) * 3); tops.push(yb - Math.max(1, t)); }
  for (let i = 0; i < W; i++) for (let y = tops[i]; y < yb; y++) { const X = i + 1, c = cell(X + 50, y + 50), cu = cell(X + 50, y + 49), cd = cell(X + 50, y + 51), cr = cell(X + 51, y + 50);
    const n = H(c.k, 5, seed), slope = (i < W * 0.44 ? -0.2 : 0.35); let t = 3 + (n + slope > 0.8 ? 1 : n + slope < 0.3 ? -1 : 0);
    if (cu.k !== c.k) t += 1; else if (cd.k !== c.k) t -= 1; else if (cr.k !== c.k && n > 0.5) t += 0;
    if (y === tops[i]) t = Math.max(t + 1, 5); if (y >= yb - 1) t -= 1; img.px(X, y, idx(BAS, t)); }
  // a prism end lying in it, and two flat plates on top
  rock(img, [[30, 9], [37, 8], [40, 12], [38, 16], [31, 16], [29, 12]], BAS, 3, { seeds: [[34, 9], [34, 13], [39, 13]], tones: [2, 0, 1] });
  rock(img, [[12, 15], [19, 13], [22, 15], [13, 17]], BAS, 3, { n: 2, seed: 4 });
});

const frostBoulder = () => mk(42, 34, (img) => {
  const L = rock(img, [[2, 33], [1, 23], [5, 14], [12, 9], [19, 8], [21, 16], [20, 33]], BAS, 3, { n: 5, seed: 7 });
  const R = rock(img, [[23, 33], [24, 18], [25, 10], [31, 9], [38, 14], [41, 23], [40, 33]], BAS, 3, { n: 5, seed: 9 });
  // the frost crack between them: dark inside, rime crystals along its lips
  for (let y = 9; y < 33; y++) for (let x = 19; x < 26; x++) if (!img.a(x, y) && y > 11) img.px(x, y, y < 20 ? DP[0] : DP[1]);
  for (const [x, y] of [[20, 14], [20, 15], [24, 19], [24, 20], [21, 22], [23, 25], [23, 26]]) img.px(x, y, IC[4]);
  // rime along the tops, in runs
  for (const [x0, x1] of [[6, 10], [13, 18], [27, 31], [33, 36]]) for (let x = x0; x <= x1; x++) { let y = 0; while (y < 34 && !img.a(x, y)) y++; img.px(x, y, x % 4 === 1 ? IC[6] : IC[5]); if (x % 3 !== 0) img.px(x, y + 1, IC[4]); }
  // a thorn sprig growing out of the split
  thornBranch(img, [[22, 13], [21, 7], [17, 3], [12, 2]], 2, { seed: 3 }); thornBranch(img, [[21, 8], [24, 4], [25, 1]], 1, { seed: 5, thorns: false });
  leaves(img, 13, 2, 4, 2); chips(img, 4, 20, 14, 10, 3, -1, 3); chips(img, 27, 20, 12, 10, 3, -1, 5);
});

const cairn = () => mk(30, 46, (img) => {
  const yb = 46; let y = yb;
  const st = [[2, 26, 7, BAS, 3, 'r'], [4, 21, 6, CYC, 3, 's'], [3, 19, 5, BAS, 3, 's'], [6, 17, 6, CYC, 3, 'r'], [5, 14, 4, BAS, 3, 's'], [8, 12, 5, CYC, 3, 'r'], [9, 9, 4, BAS, 4, 's'], [11, 6, 4, CYC, 3, 'r']];
  st.forEach(([x, w, h, R, b, kind], k) => { y -= h; if (kind === 's') slab(img, x, y, w, h, R, b, { chip: 2, seed: k + 2 });
    else rock(img, [[x, y + h], [x, y + 2], [x + 2, y], [x + w - 3, y], [x + w, y + 2], [x + w, y + h]], R, b, { n: 3, seed: k + 5 }); });
  // a stick wedged in the top, a blood-red rag knotted on it streaming west in the wind
  post(img, 14, y - 10, 2, 11, WD, 2, { seed: 3 });
  cloth(img, 8, y - 9, 6, 4, CP, 2, { fw: 3, foot: (i) => (i < 2 ? 2 : i < 4 ? 3 : 4), seed: 2 }); img.px(15, y - 9, CP[1]); img.px(14, y - 8, CP[3]);
  chips(img, 4, yb - 12, 20, 10, 3, -1, 9);
});

const prismTrough = () => mk(62, 20, (img) => {
  slab(img, 8, 15, 9, 5, CYC, 2, { chip: 1, seed: 3 }); slab(img, 44, 15, 10, 5, CYC, 2, { chip: 1, seed: 4 });
  // the hollowed prism: back rim, its shaded inner face, the water, the front rim, then the long facets
  for (let i = 3; i < 59; i++) { img.px(i, 2, BAS[6]); img.px(i, 3, BAS[2]); img.px(i, 4, (i % 13) < 4 && i > 6 && i < 54 ? GL[3] : WT[3]); }
  img.px(2, 3, BAS[2]); img.px(59, 3, BAS[4]); img.px(2, 4, BAS[2]); img.px(59, 4, BAS[4]);
  lying(img, 1, 5, 60, 11, { split: [0.18, 0.7], seams: [37], seed: 5 });
  for (let i = 2; i < 60; i++) if (img.get(i, 5) !== 0) img.px(i, 5, i === 38 ? BAS[5] : BAS[6]);
  // wet: a dark run down the west end where it slops over, and a level puddle under it
  streak(img, 3, 6, 8, -1, 2, 2); for (let i = 0; i < 9; i++) img.px(1 + i, 19, i > 2 && i < 6 ? WT[3] : WT[1]);
  chips(img, 6, 8, 50, 6, 4, 1, 12);
});

export const ITEMS = [
  item('sf_milestone', 'A warm-grey drum milestone (35) on its squared footing, III and the flame horns cut in it, a frost spall off its east shoulder', milestone),
  item('sf_guard_stones', 'A road kerb of basalt prisms laid on their side, with two dome-topped guard stones (18, 13) scarred where cart hubs ground past', guardStones),
  item('sf_basalt_stumps', 'Four broken six-sided basalt column stumps (33, 25, 21, 14 tall), faceted and cross-jointed, left where the road was cut', basaltStumps),
  item('sf_fallen_block', 'A pillowed cyclopean block tumbled out of a revetment, punch-dressed, its lewis hole showing, a wedge stone behind it', fallenBlock),
  item('sf_scree_heap', 'A heap of flat, angular basalt shards at the angle of repose with a broken prism end in it', screeHeap),
  item('sf_frost_boulder', 'A basalt boulder split in two by frost, rime in the crack and along its tops, a thorn sprig growing out of the split', frostBoulder),
  item('sf_cairn', 'A way-cairn of stacked basalt and grey stones (34) with a stick and a blood-red rag streaming from its top', cairn),
  item('sf_prism_trough', 'A basalt prism laid on two chock stones and hollowed into a horse trough (17), water level in it, a wet patch at one end', prismTrough),
];
