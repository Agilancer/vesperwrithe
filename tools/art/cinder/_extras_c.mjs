// trim: door, window and arch frames, a stoop, cornice, coping, flue collar, eave and gutter. Roster in _extras_a.mjs.
// Every doorway has an opening 42 wide x 72 tall INSIDE the jambs AFTER the outline (the outline eats a pixel at each reveal, so the cut is 44 x 73 before it);
// the cut runs to the foot of the picture, where the floor is. Steps stand OUTSIDE the jambs (stoop_step_brick). Windows: cut 28 x 35 -> 26 x 34.
import { D, Img, Shape, render, ST, DP, IR, WD, BK, EA, FL, CP, AS, DT, GL, hash, idx, hl, vl, rc, over, lineC, bricks, slag, slagCourse, bolt, bar, rustRun, ribbed, done, rimR, rimT, CL, cy, bx } from './_extras_kit.mjs';

// vertical "soldier" bricks standing on end in a lintel course: 4 wide, the joint to the left, a lit top
const soldiers = (img, x, y, w, h, seed) => {
  for (let i = 0; i < w; i++) { const k = Math.floor(i / 5), jx = i % 5, r = hash(k, seed, 3), t = r < 0.4 ? 1 : r < 0.75 ? 2 : 3;
    for (let j = 0; j < h; j++) img.px(x + i, y + j, jx === 0 ? AS[0] : j === 0 ? idx(EA, t + 1) : j === h - 1 ? idx(EA, Math.max(0, t - 1)) : idx(EA, t)); } };
// an iron tie plate (a flat 4 x 4 diamond-less square with a lit corner) at the end of a lintel
const tie = (img, x, y) => { rc(img, x, y, 4, 4, IR[2]); hl(img, x, y, 4, IR[4]); vl(img, x + 3, y + 1, 3, IR[3]); hl(img, x, y + 3, 4, IR[0]); };
// a slag footing course under a jamb, glazed
const foot = (img, x, y, w, h = 6) => { slagCourse(img, x, y, w, h, 12, x + 3); };
// a string/cornice cap: one projecting course of soldier-laid brick with a lit top
const cap = (img, x, y, w, h = 3) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === 0 ? CL[3] : j === h - 1 ? DP[1] : (i % 5 === 0 ? AS[0] : EA[3])); };

// ---------------------------------------------------------------- door_frame_brick: clinker jambs, a soldier-course lintel, a string course; cut 44 x 73
const doorBrick = () => {
  const img = new Img(64, 88);
  bricks(img, 1, 15, 9, 66, { L: 9, seed: 3, base: 0 }); bricks(img, 54, 15, 9, 66, { L: 9, seed: 5, base: 0 });
  foot(img, 1, 81, 9, 7); foot(img, 54, 81, 9, 7);
  soldiers(img, 1, 4, 62, 11, 4); cap(img, 1, 1, 62, 3);
  tie(img, 2, 8); tie(img, 58, 8);
  hl(img, 10, 14, 44, DP[1]);
  rimR(img, 9, 15, 66); rimR(img, 62, 15, 66); rimT(img, 1, 1, 62);
  hl(img, 3, 30, 4, DP[0]); hl(img, 56, 48, 4, DP[0]);
  return done(img); };

// ---------------------------------------------------------------- door_frame_iron: cast-iron ribbed jamb plates, a rolled I-beam lintel with end brackets; no rivets, a few nuts
const doorIron = () => {
  const img = new Img(62, 88);
  ribbed(img, 1, 14, 8, 74, 4, 0); ribbed(img, 53, 14, 8, 74, 4, 2);
  vl(img, 8, 15, 73, IR[4]); vl(img, 60, 15, 73, IR[4]);
  // the lintel beam: a web with a flange top and bottom, an end bracket each side
  rc(img, 0, 3, 62, 11, IR[2]); hl(img, 0, 3, 62, IR[5]); hl(img, 0, 4, 62, IR[4]); hl(img, 0, 13, 62, IR[0]); hl(img, 0, 12, 62, IR[1]); hl(img, 0, 6, 62, IR[1]); hl(img, 0, 10, 62, IR[1]);
  for (const x of [14, 31, 48]) { vl(img, x, 7, 3, IR[4]); vl(img, x + 1, 7, 3, IR[1]); }
  for (const x of [1, 56]) { rc(img, x, 1, 5, 14, IR[3]); hl(img, x, 1, 5, IR[5]); vl(img, x + 4, 2, 13, IR[4]); bolt(img, x + 1, 4); bolt(img, x + 1, 10); }
  hl(img, 9, 14, 44, DP[1]);
  // rust where the web meets the flange, a run down the left plate
  rustRun(img, 3, 15, 24, 2, 4); rustRun(img, 56, 15, 14, 2, 9);
  // a cast foot, a dark plinth 5 tall
  rc(img, 1, 82, 8, 6, IR[1]); hl(img, 1, 82, 8, IR[4]); rc(img, 53, 82, 8, 6, IR[1]); hl(img, 53, 82, 8, IR[4]);
  return done(img); };

// ---------------------------------------------------------------- door_arch_brick: a segmental arch head springing at 64 and crowning at 72; header-course ring
const doorArch = () => {
  const W = 64, H = 85, img = new Img(W, H), yt = 12, cx = 32, R = (22 * 22 + 8 * 8) / 16, cyc = yt + R;
  // sides
  bricks(img, 1, 20, 9, H - 20, { L: 9, seed: 7, base: 0 }); bricks(img, 54, 20, 9, H - 20, { L: 9, seed: 9, base: 0 });
  foot(img, 1, 79, 9); foot(img, 54, 79, 9);
  // the wall around and over the arch, in courses
  bricks(img, 1, 4, 62, 24, { L: 15, seed: 2, base: 0 });
  // the ring of voussoirs: header bricks, tone alternating, joints radial
  for (let y = 4; y < H; y++) for (let x = 1; x < 63; x++) {
    const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cyc);
    if (d >= R && d < R + 8 && y < 28) { const a = Math.atan2(x + 0.5 - cx, cyc - (y + 0.5)), k = Math.floor((a + 2) / 0.22), f = ((a + 2) / 0.22) % 1, r = hash(k, 3, 5), t = r < 0.5 ? 2 : 3;
      img.px(x, y, f < 0.12 ? AS[0] : d < R + 1 ? idx(EA, t - 1) : d >= R + 7 ? idx(EA, t + 1) : idx(EA, t)); } }
  // clear the cut: the opening is under the arch, between the jambs
  for (let y = 0; y < H; y++) for (let x = 10; x < 54; x++) { const dx = x + 0.5 - cx; if (y + 0.5 > cyc - Math.sqrt(R * R - dx * dx)) img.px(x, y, 0); }
  cap(img, 1, 1, 62, 3); rimT(img, 1, 1, 62); rimR(img, 62, 4, H - 4);
  return done(img); };

// ---------------------------------------------------------------- cart_door_frame: an iron-beam lintel over brick jambs, wheel-guard blocks of slag; cut 70 x 73 -> 68 x 72
const cartDoor = () => {
  const img = new Img(90, 90);
  bricks(img, 1, 17, 9, 73, { L: 9, seed: 12, base: 0 }); bricks(img, 80, 17, 9, 73, { L: 9, seed: 14, base: 0 });
  rc(img, 0, 3, 90, 14, IR[2]); hl(img, 0, 3, 90, IR[5]); hl(img, 0, 4, 90, IR[4]); hl(img, 0, 16, 90, IR[0]); hl(img, 0, 15, 90, IR[1]); hl(img, 0, 8, 90, IR[1]); hl(img, 0, 12, 90, IR[1]);
  for (const x of [20, 45, 70]) { vl(img, x, 9, 3, IR[4]); vl(img, x + 1, 9, 3, IR[1]); }
  for (const x of [1, 83]) { rc(img, x, 1, 6, 17, IR[3]); hl(img, x, 1, 6, IR[5]); vl(img, x + 5, 2, 16, IR[4]); bolt(img, x + 2, 5); bolt(img, x + 2, 12); }
  // wheel guards: a slag block course and a cast kerb piece along each jamb foot
  slag(img, 1, 74, 9, 8, { seed: 2 }); slag(img, 1, 82, 9, 8, { seed: 5 }); slag(img, 80, 74, 9, 8, { seed: 7 }); slag(img, 80, 82, 9, 8, { seed: 9 });
  rimR(img, 9, 17, 73); rimR(img, 88, 17, 73);
  return done(img); };

// bars: 3 wide, gaps 4,5,4,4 across 26; a cross rail at mid height
const barsIn = (img, x0, y0, h) => { const gaps = [4, 5, 4, 4]; let x = x0 + gaps[0]; for (let k = 0; k < 3; k++) { vl(img, x, y0, h, IR[2]); vl(img, x + 1, y0, h, IR[3]); vl(img, x + 2, y0, h, IR[4]); x += 3 + gaps[k + 1]; } };

// ---------------------------------------------------------------- window_barred: a brick surround, a soldier lintel, a slag sill; cut 28 x 35 -> 26 x 34; three iron bars, dark behind
const winBarred = () => {
  const img = new Img(44, 49);
  bricks(img, 1, 9, 8, 34, { L: 8, seed: 3, base: 0 }); bricks(img, 35, 9, 8, 34, { L: 8, seed: 5, base: 0 });
  soldiers(img, 1, 1, 42, 8, 6); tie(img, 2, 3); tie(img, 38, 3);
  rc(img, 9, 9, 26, 34, DP[0]); hl(img, 9, 9, 26, DP[1]); hl(img, 9, 10, 26, DP[1]);
  for (let y = 14; y < 44; y += 7) hl(img, 12, y, 20, DP[1]);
  barsIn(img, 9, 9, 34); hl(img, 9, 24, 26, IR[2]); hl(img, 9, 25, 26, IR[4]);
  // the sill: a cast slag slab, lit on top, projecting one px each side
  slag(img, 0, 43, 44, 5, { seed: 4 }); hl(img, 0, 43, 44, ST[4]);
  rimR(img, 8, 9, 34); rimR(img, 42, 9, 34);
  return done(img); };

// ---------------------------------------------------------------- window_halfbricked: the lower two thirds filled with new brick, a slit left at the top with two bars
const winHalf = () => {
  const img = new Img(44, 49);
  bricks(img, 1, 9, 8, 34, { L: 8, seed: 13, base: 0 }); bricks(img, 35, 9, 8, 34, { L: 8, seed: 15, base: 0 });
  soldiers(img, 1, 1, 42, 8, 8); tie(img, 2, 3); tie(img, 38, 3);
  rc(img, 9, 9, 26, 12, DP[0]); hl(img, 9, 9, 26, DP[1]); hl(img, 9, 10, 26, DP[1]);
  for (const x of [15, 24]) { vl(img, x, 9, 12, IR[2]); vl(img, x + 1, 9, 12, IR[3]); vl(img, x + 2, 9, 12, IR[4]); }
  // the infill: lighter, newer bricks with ash-grey mortar, a ragged top where the wall stops
  bricks(img, 9, 21, 26, 22, { L: 13, seed: 21, base: 1, blister: 0.04 }); for (let x = 9; x < 35; x++) img.px(x, 21, AS[1]);
  hl(img, 9, 21, 26, AS[2]);
  slag(img, 0, 43, 44, 5, { seed: 4 }); hl(img, 0, 43, 44, ST[4]); rimR(img, 8, 9, 34); rimR(img, 42, 9, 34);
  return done(img); };

// ---------------------------------------------------------------- stoop_step_brick: a worn brick step with an iron nosing; stands OUTSIDE the jamb
const stoop = (img) => {
  for (let j = 0; j < 9; j++) for (let i = 0; i < 30; i++) { const c = j === 0 ? IR[4] : j === 1 ? IR[2] : null; if (c) { img.px(i, j, c); continue; }
    const row = (j - 2), jx = (i + (row >> 2) * 7) % 10; img.px(i, j, row % 4 === 3 ? AS[0] : jx === 0 ? AS[0] : j === 8 ? EA[1] : idx(EA, 2 + (hash(i / 10 | 0, row >> 2, 3) > 0.5 ? 1 : 0))); }
  hl(img, 8, 3, 6, EA[1]); hl(img, 19, 4, 5, EA[1]); vl(img, 29, 2, 6, ST[4]); };

// ---------------------------------------------------------------- cornice_corbel: a brick cornice: a lit cap, corbelled stretchers stepping out, a soldier band below
const cornice = (img) => {
  for (let i = 0; i < 72; i++) { img.px(i, 0, CL[3]); img.px(i, 1, EA[4]); img.px(i, 2, EA[2]); }
  for (let i = 0; i < 72; i++) { const m = i % 6; img.px(i, 3, m < 4 ? EA[3] : AS[0]); img.px(i, 4, m < 4 ? EA[2] : AS[0]); img.px(i, 5, m < 4 ? EA[1] : DP[0]); }
  for (let i = 0; i < 72; i++) { const m = i % 6; if (m < 4) { img.px(i, 6, EA[3]); img.px(i, 7, EA[2]); } else { img.px(i, 6, DP[0]); img.px(i, 7, DP[0]); } img.px(i, 8, DP[1]); }
  for (let i = 3; i < 69; i++) { const m = (i - 3) % 5; img.px(i, 9, m === 0 ? AS[0] : EA[3]); img.px(i, 10, m === 0 ? AS[0] : EA[2]); img.px(i, 11, DP[1]); }
  vl(img, 71, 1, 10, ST[4]); };

// ---------------------------------------------------------------- coping_run: brick set on edge along a wall top, a drip course below, one brick chipped
const coping = (img) => {
  for (let i = 0; i < 72; i++) { const k = i % 6, r = hash(i / 6 | 0, 7, 2) > 0.5;
    for (let j = 0; j < 5; j++) img.px(i, j, k === 0 ? AS[0] : j === 0 ? CL[3] : j === 4 ? EA[1] : r ? EA[3] : EA[2]);
    img.px(i, 5, DP[0]); img.px(i, 6, k < 4 ? EA[2] : AS[0]); img.px(i, 7, k < 4 ? EA[1] : AS[0]); img.px(i, 8, DP[1]); }
  rc(img, 40, 0, 4, 3, 0); rc(img, 41, 3, 2, 1, EA[4]); hl(img, 40, 3, 1, EA[2]); vl(img, 71, 0, 8, ST[4]); };

// ---------------------------------------------------------------- flue_collar: a stovepipe through a cast flange plate in the wall, a clamp band and a soot lip at the foot
const collar = (img) => {
  for (let j = 0; j < 40; j++) for (let i = 0; i < 12; i++) { const t = i < 2 ? IR[1] : i < 5 ? IR[2] : i < 8 ? IR[3] : i < 10 ? IR[4] : IR[5]; img.px(6 + i, j, t); }
  for (const y of [2, 33]) { hl(img, 5, y, 14, IR[4]); hl(img, 5, y + 1, 14, IR[1]); }
  rc(img, 1, 14, 22, 6, IR[2]); hl(img, 1, 14, 22, IR[5]); vl(img, 22, 15, 5, IR[4]); hl(img, 1, 19, 22, IR[0]); bolt(img, 3, 16); bolt(img, 19, 16);
  rc(img, 4, 20, 16, 3, IR[1]); hl(img, 4, 20, 16, IR[3]);
  rc(img, 9, 25, 6, 2, IR[3]); hl(img, 9, 25, 6, IR[5]); vl(img, 14, 26, 1, IR[4]);
  hl(img, 6, 36, 12, DP[0]); hl(img, 7, 37, 10, DP[0]); hl(img, 8, 38, 8, BK[1]); hl(img, 9, 39, 6, BK[1]); rustRun(img, 4, 23, 9, 2, 5); };

// ---------------------------------------------------------------- eave_flashing: a sheet-iron eave band with a rolled lip, seams, brackets under, and a rust run
const eave = (img) => {
  for (let i = 0; i < 80; i++) { const c = [IR[4], IR[5], IR[3], IR[2]]; img.px(i, 0, IR[5]); img.px(i, 1, IR[4]); img.px(i, 2, IR[3]); img.px(i, 3, IR[2]); }
  for (let j = 4; j < 11; j++) for (let i = 0; i < 80; i++) img.px(i, j, j === 10 ? IR[0] : j === 4 ? IR[4] : IR[2]);
  for (const x of [14, 34, 54, 72]) { vl(img, x, 5, 5, IR[1]); vl(img, x + 1, 5, 5, IR[3]); }
  for (let i = 0; i < 80; i++) { img.px(i, 11, IR[3]); img.px(i, 12, IR[1]); }
  for (const x of [6, 30, 56]) { rc(img, x, 13, 3, 3, IR[3]); hl(img, x, 13, 3, IR[5]); rc(img, x + 1, 16, 2, 2, IR[2]); }
  rustRun(img, 20, 5, 9, 2, 3); rustRun(img, 60, 5, 6, 2, 6); hl(img, 40, 6, 4, WD[2]); hl(img, 78, 4, 2, IR[5]); };

// ---------------------------------------------------------------- sawtooth_gutter: the flat triangles of a sawtooth roof's gable edge, tar-board teeth, an iron gutter along the foot with a downpipe
const sawtooth = (img) => {
  for (let t = 0; t < 3; t++) { const x0 = t * 24;
    for (let y = 0; y < 15; y++) for (let x = 0; x < 24; x++) {
      const lim = Math.floor((y + 1) * 24 / 15); if (x < lim) img.px(x0 + x, y, x === lim - 1 ? BK[3] : x === 0 ? DP[1] : (y & 1 ? BK[1] : BK[2])); } }
  for (const y of [5, 10]) for (let t = 0; t < 3; t++) hl(img, t * 24 + Math.floor(y * 24 / 15) - 2, y, 2, DP[0]);
  // the gutter: a half-round iron trough, lit on the lip
  for (let i = 0; i < 72; i++) { img.px(i, 15, IR[5]); img.px(i, 16, IR[4]); img.px(i, 17, IR[3]); img.px(i, 18, IR[2]); img.px(i, 19, IR[1]); }
  for (const x of [10, 34, 58]) { rc(img, x, 20, 2, 3, IR[3]); hl(img, x, 20, 2, IR[5]); }
  // downpipe at the right end
  for (let j = 18; j < 26; j++) { hl(img, 66, j, 5, IR[3]); img.px(66, j, IR[1]); img.px(70, j, IR[5]); img.px(67, j, IR[2]); } hl(img, 65, 22, 7, IR[4]); hl(img, 65, 23, 7, IR[1]); rustRun(img, 68, 25, 1, 2, 2); };

export const ITEMS_C = [
  D('ex_door_frame_brick', 'Workshop door frame: clinker jambs, soldier-course lintel with tie plates, slag feet; opening 42 x 72', 'wall', 64, 88, doorBrick),
  D('ex_door_frame_iron', 'Door frame of ribbed cast-iron jamb plates and a rolled I-beam lintel; opening 42 x 72', 'wall', 62, 88, doorIron),
  D('ex_door_arch_brick', 'Segmental brick arch head springing at 64 and crowning at 72; opening 42 wide', 'wall', 64, 85, doorArch),
  D('ex_cart_door_frame', 'Cart-door frame: iron beam lintel, brick jambs, slag wheel guards; opening 68 x 72', 'wall', 90, 90, cartDoor),
  D('ex_window_barred', 'Barred workshop window surround: soldier lintel, slag sill, three iron bars; opening 26 x 34', 'wall', 44, 49, winBarred),
  D('ex_window_halfbricked', 'Half-bricked window surround: new brick below, a barred slit above; opening 26 x 34', 'wall', 44, 49, winHalf),
  D('ex_stoop_step_brick', 'Worn brick step with an iron nosing, set outside the jamb (9 high)', 'floor', 30, 9, stoop),
  D('ex_cornice_corbel', 'Brick cornice: lit cap, corbelled stretchers, a soldier band', 'wall', 72, 12, cornice),
  D('ex_coping_run', 'Brick-on-edge coping along a wall top with a drip course below', 'wall', 72, 9, coping),
  D('ex_flue_collar', 'Stovepipe through a cast flange plate with clamp bands and a soot lip', 'wall', 24, 40, collar),
  D('ex_eave_flashing', 'Sheet-iron eave band with a rolled lip, seams and cast brackets', 'wall', 80, 18, eave),
  D('ex_sawtooth_gutter', 'Flat sawtooth gable teeth in tar board over an iron gutter and downpipe', 'wall', 72, 26, sawtooth),
];
