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
import { mk, item, prism, lying, slab, rock, pillow, post, beam, bar, rod, cloth, horns, thornBranch, leaves, chips, streak, nudge, nudgeRect,
  Shape, render, idx, H, cl, BAS, CYC, DP, ST, I, WD, BK, LF, GR, CP, BL, EA, IC, WT, MN, GL, RB, DI } from './_scenery_kit.mjs';

// a carved stroke (V-cut): the cut is dark, the light falls on its lower-west wall
const cut = (img, x, y, R) => { img.px(x, y, R[1]); nudge(img, x - 1, y + 1, 1); };
// a tuft of wind-burnt turf at a foot (short blades in 2 px clusters, combed west)
function turf(img, x, yb, w, seed = 1) { for (let i = 0; i < w; i += 2) { const h = 1 + Math.floor(H(i, 1, seed) * 3); for (let j = 0; j < h; j++) { img.px(x + i - (j > 1 ? 1 : 0), yb - 1 - j, j === h - 1 ? GR[2] : (H(i, j, seed) > 0.5 ? RB[1] : GR[1])); img.px(x + i + 1 - (j > 1 ? 1 : 0), yb - 1 - j, j === 0 ? GR[1] : RB[2]); } } }

// a scratch mask for stamping the device as cuts
class Img0 { constructor(w, h) { this.w = w; this.h = h; this.m = new Uint8Array(w * h); } px(x, y) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.m[y * this.w + x] = 1; } a(x, y) { return this.m[y * this.w + x]; } }

const milestone = () => mk(24, 36, (img) => {
  slab(img, 2, 29, 20, 7, CYC, 3, { chip: 1, seed: 3 });
  // the shaft, 14 wide, under a cap moulding 16 wide; banded round
  const sh = new Shape(24, 36); sh.turn(12, [[2, 7], [3, 8], [5, 8], [6, 7], [29, 7]], 1);
  render(img, sh, { 1: { R: CYC, b: 3, mode: 'cyl', hi: 2, lo: 0 } });
  for (let i = 5; i < 19; i++) { img.px(i, 6, CYC[1 + (i > 14 ? 1 : 0)]); img.px(i, 28, CYC[1]); }        // the shadow under the cap, the seat on the footing
  // III cut deep: serifs joined, the middle stroke's foot worn away; a rule over it
  const tx = 7, ty = 10; for (let k = 0; k < 3; k++) { const x = tx + k * 3; for (let j = 0; j < 7; j++) cut(img, x + 1, ty + j, CYC); cut(img, x, ty, CYC); cut(img, x + 2, ty, CYC); if (k !== 1) { cut(img, x, ty + 6, CYC); cut(img, x + 2, ty + 6, CYC); } }
  for (let i = tx; i < tx + 9; i++) cut(img, i, ty - 2, CYC);
  // a frost spall off the cap's east end (a paler fracture) and a water streak down the shaded flank
  for (const [x, y] of [[19, 3], [19, 4], [20, 3], [20, 4], [19, 5]]) img.px(x, y, 0); for (const [x, y] of [[18, 3], [18, 4], [19, 6], [18, 5]]) img.px(x, y, CYC[5]);
  streak(img, 6, 7, 18, -1, 2, 4); streak(img, 4, 30, 5, -1, 2, 2);
  chips(img, 7, 20, 10, 7, 3, -1, 7); chips(img, 4, 31, 16, 4, 2, -1, 9);
  turf(img, 1, 36, 6, 3); turf(img, 18, 36, 6, 5);
});

const guardStones = () => mk(54, 22, (img) => {
  // the kerb: basalt prisms laid along the road edge
  lying(img, 1, 17, 26, 5, { seed: 2 }); lying(img, 27, 17, 26, 5, { seams: [13], seed: 3 });
  // a guard stone (a grey cone, nosed) set at the kerb to keep hubs off the wall, an iron band where they strike
  const sh = new Shape(54, 22); sh.turn(9, [[2, 1.5], [3, 2.5], [4, 3], [6, 3.5], [20, 6]], 1); render(img, sh, { 1: { R: CYC, b: 3, mode: 'cyl', hi: 2, lo: 0 } });
  for (let x = 4; x < 15; x++) if (img.a(x, 11)) { img.px(x, 11, idx(I, 3 + (x > 10 ? 1 : 0))); img.px(x, 12, idx(I, 2 + (x > 10 ? 1 : 0))); }
  for (const [x, y] of [[11, 13], [11, 14], [12, 14], [12, 15]]) img.px(x, y, EA[3]);                        // rust run from the band
  for (const [x, y, w] of [[5, 9, 3], [6, 15, 4]]) for (let i = 0; i < w; i++) nudge(img, x + i, y, 1);    // hub scars
  // a squat boundary stone with a low gabled head on a plinth, a deep V (his) cut in its face: where the city's road ends and his begins
  pillow(img, [[35, 20], [35, 10], [43, 6], [51, 10], [51, 20]], CYC, 3, { m: 2 }); slab(img, 33, 19, 20, 3, CYC, 2, { chip: 1, seed: 5 });
  const V = ['x.....x', 'x.....x', '.x...x.', '.x...x.', '..x.x..', '..x.x..', '...x...']; V.forEach((r, j) => { for (let i = 0; i < 7; i++) if (r[i] === 'x') { cut(img, 40 + i, 12 + j, CYC); if (j < 2) cut(img, 40 + i + (i < 3 ? 1 : -1), 12 + j, CYC); } });
  for (const i of [-1, 0, 1, 5, 6, 7]) cut(img, 40 + i, 11, CYC);
  chips(img, 36, 18, 14, 3, 2, -1, 4); streak(img, 35, 12, 8, -1, 1, 3);
  turf(img, 32, 22, 4, 6); turf(img, 50, 22, 4, 8);
});

const basaltStumps = () => mk(48, 36, (img) => {
  const yb = 36;
  // four columns of the crag's own prisms, left standing where the road was cut; dark slits between them
  prism(img, 33, yb, 11, 25, { split: [0.3, 0.66], joints: [15], top: (i) => (i > 6 ? 3 : i > 4 ? 1 : 0), seed: 4 });
  prism(img, 24, yb, 10, 14, { split: [0.2, 0.62], top: (i) => (i < 3 ? 0 : i < 6 ? 2 : 3), seed: 3 });
  prism(img, 2, yb, 12, 21, { split: [0.25, 0.7], joints: [7], top: (i) => (i < 3 ? 2 : 0), seed: 1 });
  prism(img, 13, yb, 12, 34, { split: [0.3, 0.72], joints: [22], top: (i) => (i < 2 ? 1 : 0), seed: 2 });
  for (const x of [13, 24, 33]) for (let y = 0; y < yb; y++) if (img.a(x - 1, y) && img.a(x, y) && img.a(x + 1, y) && y > 5) { const t = [x - 1, x].find((xx) => true); img.px(x, y, DP[0]); }
  // spalls at the foot
  rock(img, [[3, 36], [5, 32], [10, 33], [11, 36]], BAS, 3, { n: 2, seed: 5 }); rock(img, [[41, 36], [43, 32], [47, 33], [47, 36]], BAS, 3, { n: 2, seed: 6 });
});

const fallenBlock = () => mk(50, 32, (img) => {
  pillow(img, [[2, 31], [2, 22], [5, 16], [11, 15], [13, 31]], CYC, 2, { m: 2 });                           // a wedge stone behind (west)
  // the block, a many-sided stone of the revetment, come to rest on its edge: its thickness shows as an east flank (a bed face)
  pillow(img, [[34, 4], [39, 3], [46, 14], [45, 30], [40, 31], [39, 17]], CYC, 4, { m: 1 });
  for (let y = 8; y < 29; y += 3) for (let x = 40; x < 46; x++) if ((x + y) % 4 === 0 && img.a(x + 1, y) && img.a(x - 1, y)) { nudge(img, x, y, -1); nudge(img, x + 1, y, -1); }   // the bed, claw-tooled flat
  const inF = pillow(img, [[7, 31], [6, 19], [17, 6], [34, 4], [39, 17], [40, 31]], CYC, 3, { m: 1 });
  for (let y = 5; y < 31; y++) for (let x = 33; x < 42; x++) if (inF(x, y) && !inF(x + 1, y)) { img.px(x, y, CYC[5]); break; }                  // the arris: face meets bed
  // the rough face: hard spall scars (a pale lit lip over a dark hollow), as the quarryman left it, and the claw's strokes
  for (const [x, y, w] of [[15, 12, 5], [25, 9, 6], [20, 18, 5], [29, 16, 4], [14, 25, 4], [31, 24, 4]]) for (let i = 0; i < w; i++) { img.px(x + i, y, CYC[4]); img.px(x + i - 1, y + 1, CYC[2]); if (i > 0 && i < w - 1) img.px(x + i - 1, y + 2, CYC[2]); }
  // the lewis hole (the slot the lifting dog bit into) in the bed
  for (let j = 0; j < 4; j++) { img.px(42, 14 + j, DP[0]); img.px(43, 14 + j, DP[1]); } img.px(41, 14, CYC[5]);
  for (const [x, y] of [[24, 21], [25, 22], [25, 23], [26, 24], [26, 25], [27, 26]]) { img.px(x, y, CYC[1]); nudge(img, x - 1, y, 1); }
  rock(img, [[20, 32], [22, 29], [26, 29], [28, 32]], BAS, 3, { n: 1, seed: 8 }); rock(img, [[44, 32], [45, 30], [49, 31], [49, 32]], BAS, 2, { n: 1, seed: 9 });
});

const screeHeap = () => mk(60, 24, (img) => {
  const W = 56, HH = 19, yb = 24, seed = 11, cs = 6;
  const prof = (u) => { const p = 0.42, v = u < p ? Math.pow(u / p, 1.4) : Math.pow((1 - u) / (1 - p), 1.2); return Math.min(1, v * 1.12); };
  const cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / (cs * 0.8)); let d1 = 9, k1 = 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const cx = gx + a, cy = gy + c, ox = (cx + H(cx, cy, seed)) * cs, oy = (cy + H(cx, cy, seed + 1)) * cs * 0.8, d = Math.hypot(px - ox, (py - oy) * 1.25); if (d < d1) { d1 = d; k1 = cx * 131 + cy; } } return k1; };
  const tops = []; for (let i = 0; i < W; i++) { const u = (i + 0.5) / W, t = Math.round(HH * prof(u) + (H(i >> 2, 3, seed) - 0.5) * 2.4); tops.push(yb - Math.max(1, t)); }
  for (let i = 0; i < W; i++) for (let y = tops[i]; y < yb; y++) { const X = i + 2, k = cell(X + 50, y + 50), ku = cell(X + 50, y + 49), kd = cell(X + 50, y + 51), kl = cell(X + 49, y + 50);
    const n = H(k, 5, seed), slope = i < W * 0.42 ? -0.15 : 0.25; let t = 3 + (n + slope > 0.78 ? 1 : n + slope < 0.28 ? -1 : 0);
    if (ku !== k) t += 1; else if (kd !== k || kl !== k) t -= 1;
    if (y === tops[i]) t = Math.max(t + 1, 5); if (y >= yb - 1) t -= 1; img.px(X, y, idx(BAS, t)); }
  // larger angular blocks lying in the heap: a broken prism end and flat plates
  pillow(img, [[27, 10], [33, 8], [37, 11], [36, 16], [29, 17], [26, 14]], BAS, 3, { m: 2 });
  pillow(img, [[10, 18], [18, 15], [21, 17], [12, 20]], BAS, 3, { m: 2 });
  pillow(img, [[42, 16], [48, 15], [51, 19], [44, 20]], BAS, 3, { m: 2 });
  pillow(img, [[1, 24], [3, 21], [7, 21], [8, 24]], BAS, 2, { m: 2 }); pillow(img, [[54, 24], [55, 22], [59, 22], [59, 24]], BAS, 3, { m: 2 });
});

const frostBoulder = () => mk(42, 30, (img) => {
  // two halves of a basalt boulder, prised apart by the ice that froze in the crack
  pillow(img, [[2, 29], [1, 20], [4, 12], [10, 6], [19, 4], [20, 29]], BAS, 3, { m: 2 });
  pillow(img, [[23, 29], [23, 7], [32, 5], [37, 8], [41, 18], [40, 29]], BAS, 3, { m: 2 });
  for (const [x, y, w] of [[6, 16, 5], [12, 22, 4], [27, 14, 5], [31, 21, 4]]) for (let i = 0; i < w; i++) { img.px(x + i, y, BAS[4]); img.px(x + i - 1, y + 1, BAS[2]); }   // fracture steps across the faces
  for (let y = 5; y < 29; y++) for (let x = 19; x < 24; x++) if (!img.a(x, y) && y > 6) img.px(x, y, y < 18 ? DP[0] : DP[1]);
  // the ice wedge in the crack's mouth (pale, lit east), and rime crust along the tops in runs
  for (let y = 5; y < 14; y++) { const hw = Math.max(0, (14 - y) * 0.28); for (let x = Math.round(21.5 - hw); x <= Math.round(21.5 + hw); x++) img.px(x, y, IC[x > 21 ? 4 : y < 8 ? 3 : 2]); }
  // the brightest frost only on each half's crest, the rest of the rime a step or two down
  const topOf = (x) => { let y = 0; while (y < 30 && !img.a(x, y)) y++; return y; }, crest = (a, b) => { let m = 30; for (let x = a; x <= b; x++) m = Math.min(m, topOf(x)); return m; }, cL = crest(1, 18), cR = crest(24, 41);
  for (const [x0, x1] of [[5, 9], [12, 18], [25, 30], [32, 35]]) for (let x = x0; x <= x1; x++) { const y = topOf(x), c = x < 21 ? cL : cR; img.px(x, y, y === c ? IC[6] : y === c + 1 ? IC[5] : IC[4]); if (x % 3 !== 0) img.px(x, y + 1, IC[3]); }
  chips(img, 4, 18, 14, 10, 4, -1, 3); chips(img, 26, 18, 12, 10, 4, -1, 5);
});

const cairn = () => mk(32, 58, (img) => {
  const yb = 58;
  // the foot course: two stones side by side, then slabs and rounded stones stepping in, no two alike
  pillow(img, [[2, 58], [2, 52], [5, 49], [12, 49], [15, 52], [15, 58]], CYC, 3, { m: 2 }); slab(img, 15, 51, 13, 7, BAS, 3, { chip: 2, seed: 4 });
  slab(img, 4, 45, 22, 6, BAS, 3, { chip: 2, seed: 6 });
  pillow(img, [[6, 45], [6, 41], [9, 38], [17, 38], [19, 41], [19, 45]], CYC, 3, { m: 2 }); slab(img, 18, 40, 7, 5, BAS, 4, { chip: 1, seed: 7 });
  slab(img, 7, 35, 17, 5, BAS, 3, { chip: 2, seed: 8 });
  pillow(img, [[9, 35], [9, 31], [12, 28], [18, 28], [21, 31], [21, 35]], CYC, 3, { m: 2 });
  slab(img, 10, 24, 11, 4, BAS, 4, { chip: 1, seed: 9 });
  pillow(img, [[12, 24], [12, 21], [14, 19], [18, 19], [19, 21], [19, 24]], CYC, 3, { m: 2 });
  // a stick wedged in the top, a blood-red rag knotted on it streaming west in the wind
  post(img, 15, 6, 2, 14, WD, 2, { seed: 3 });
  cloth(img, 4, 6, 11, 6, CP, 2, { fw: 3, foot: (i) => (i < 3 ? 3 : i < 6 ? 4 : i < 9 ? 5 : 6), seed: 2 }); for (const yy of [6, 7]) img.px(15, yy, CP[1]);
  chips(img, 5, 40, 20, 14, 3, -1, 9);
});

const prismTrough = () => mk(62, 22, (img) => {
  slab(img, 8, 16, 9, 6, CYC, 2, { chip: 1, seed: 3 }); slab(img, 42, 16, 10, 6, CYC, 2, { chip: 1, seed: 4 });
  // a six-sided basalt prism laid on a face and hollowed, seen a little from above and from the east: the far rim, the dark hollow with
  // its water low in it, a 2 px near rim (what is left of the top facet, lit), the upper front facet (mid), the lower facet (dark)
  const L = [0, 7, 6, 5, 3, 3, 2, 2, 2, 1, 1, 1, 2, 2, 3, 3], R = [0, 57, 56, 55, 54, 53, 53, 53, 52, 52, 52, 52, 52, 53, 53, 54];
  for (let y = 1; y < 16; y++) for (let x = L[y]; x < R[y]; x++) { let t;
    if (y === 1) t = 5; else if (y === 2) t = 1; else if (y === 4) t = 6; else if (y === 5) t = 5; else if (y < 11) t = 3 + (y === 6 ? 1 : 0) - (H(x >> 2, y, 5) > 0.86 ? 1 : 0); else t = y === 15 ? 0 : 1 + (y === 11 || H(x >> 2, y, 6) > 0.9 ? 1 : 0);
    if (x === L[y] && y > 3) t -= 1;
    img.px(x, y, y === 3 ? (x % 13 === 6 && x > 8 && x < 48 ? WT[2] : WT[1]) : idx(BAS, t)); }
  // the open east end, the six-sided section face-on and lit, the U of the hollow cut down into it, the water at its lip
  const sh = new Shape(62, 22); sh.poly([[52, 11.5], [54, 4], [58, 1], [61, 5], [58.5, 13], [54, 16]], 1);
  for (let y = 1; y < 16; y++) for (let x = 52; x < 61; x++) { if (sh.get(x, y) !== 1 || x < R[y]) continue; const east = sh.get(x + 1, y) !== 1, low = sh.get(x, y + 1) !== 1;
    img.px(x, y, idx(BAS, (y < 10 ? 5 : 4) + (east && y < 5 ? 1 : 0) - (low || (east && y >= 5) ? 1 : 0))); }
  for (const [x, y0, y1] of [[55, 4, 10], [56, 3, 10], [57, 2, 9]]) for (let y = y0; y < y1; y++) img.px(x, y, x === 55 ? BAS[1] : y < y0 + 2 ? BAS[0] : DP[1]);
  img.px(56, 9, WT[2]); img.px(57, 8, WT[2]); img.px(55, 9, WT[1]);
  // it leaks over the lip, down the end face, and drips to a dull puddle
  for (let y = 10; y < 15; y++) img.px(56, y, y === 12 ? WT[3] : WT[2]); img.px(56, 17, WT[2]); img.px(56, 19, WT[1]);
  for (let i = 0; i < 8; i++) img.px(53 + i, 21, i > 2 && i < 5 ? WT[3] : i < 1 || i > 6 ? WT[1] : WT[2]);
  // a hairline crack through the front facet, chips
  for (let y = 6; y < 12; y++) img.px(35 + (y > 8 ? 1 : 0), y, BAS[1]); img.px(36, 5, BAS[4]);
  chips(img, 6, 7, 44, 3, 4, -1, 12); chips(img, 6, 12, 44, 2, 3, -1, 13);
});

export const ITEMS = [
  item('sf_milestone', 'A warm-grey column milestone (35) under a cap moulding on its squared footing, III cut deep in it, a frost spall off the cap', milestone),
  item('sf_guard_stones', 'A road kerb of basalt prisms laid on their side, a nosed guard stone (20) with an iron hub band, and a squat gable-headed boundary stone on a plinth cut with a deep V', guardStones),
  item('sf_basalt_stumps', 'Four broken six-sided basalt column stumps (33, 25, 21, 14 tall), faceted and cross-jointed, left where the road was cut', basaltStumps),
  item('sf_fallen_block', 'A pillowed cyclopean block tumbled out of a revetment, punch-dressed, its lewis hole showing, a wedge stone behind it', fallenBlock),
  item('sf_scree_heap', 'A heap of flat, angular basalt shards at the angle of repose with a broken prism end in it', screeHeap),
  item('sf_frost_boulder', 'A basalt boulder split in two by frost, the ice wedge still in the crack and rime along its tops', frostBoulder),
  item('sf_cairn', 'A way-cairn of stacked basalt slabs and grey stones (39) with a stick and a blood-red rag streaming from its top (52)', cairn),
  item('sf_prism_trough', 'A six-sided basalt prism laid on two chock stones and hollowed into a horse trough (17): lit rim, mid front facet, dark lower facet; its east end open on the dark hollow, dull water leaking over the lip to a puddle', prismTrough),
];
