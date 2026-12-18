// The Menagerie's background landmarks, part A. ROSTER of the group (13, alpha, foot at the bottom centre, a step darker than what he can touch; each is the SAME
// design the strips draw where they show the same thing: `_bgobj_kit.mjs` builders):
//   mnb_big_top          420 x 316  the big-top over the ring: one king pole, a round top of dull red and ochre panels sagging between laced seams, scalloped valance,
//                                   striped sidewall with its mud skirt, side poles and radial guy ropes to stakes, the front entrance with flaps tied back, a bell finial
//   mnb_cage_block       360 x 262  a two-tier cage block: three ground cages (arched, lintelled with bent bars, arched with a trough), a gallery on corbels, a stone stair
//                                   up to it, four upper cages (one torn open), the keeper's door, a stone-slate eave
//   mnb_bear_pit         380 x 250  a bear pit from outside: the boulder-and-clay parapet with its iron rail, the bear pole (a dead tree, chained) rising out of it,
//                                   the keeper's gallery on posts with its hut and feeding chute, the den house behind with its arched den mouth
//   mnb_aviary_dome      360 x 256  the aviary dome: an iron cage of revolution on a gritstone plinth (ribs crowding to the limbs, ring bars, a fine mesh, a perch tree),
//                                   a bell finial; two barrel-vaulted mesh wings either side
//   mnb_elephant_arch    252 x 284  the elephant house's great door, empty: rusticated piers, a round arch of big voussoirs with the elephant keystone, the hay rack and
//                                   chain inside; the wall over it with its cornice and two high lancets
//   mnb_wagon_shed       340 x 206  (part B) an open timber shed: posts on stone pads with knee braces, a tiled roof band, a beast wagon parked in it, a second one's
//                                   wheel and shaft behind a post, tack on the back wall
//   mnb_feeding_crane    300 x 250  (part B) the feeding crane on the pit's coping: mast, jib and strut, winch with cog and pawl, the meat basket on its hook over the pit
//                                   (a railing, the dark of the pit beyond its coping)
//   mnb_fresco_front     340 x 238  (part B) the fresco hall's front: a loggia of three round arches on piers with the painted beast frieze across its back wall, a door
//   mnb_serpent_house    320 x 214  (part B) the serpent house: a squat warm house, three dark glass tanks in arched surrounds, the hot-water pipes under them, the stove
//                                   and its iron flue, a glazed lantern roof (dull dark glass)
//   mnb_kennel_range     380 x 150  (part C) the kennel range: five kennel bays of different widths (one boarded up, one with its palings torn), a pent roof of stone
//                                   slates, a gabled middle with a hay door, a pump and trough
//   mnb_birdcage_tower   150 x 340  (part C) the tall bird-cage tower: a gritstone base with its door, a cylinder of round bars with ring bands, an ogee cap and a ring
//   mnb_chimera_gate     300 x 300  (part C) the gate of the beast-house: rusticated piers, an arch 100 tall (frame only), a pediment with the CHIMERA carved in relief
//   mnb_bell_tower       200 x 330  (part C) the keepers' bell tower: gritstone shaft, an open timber belfry with the feeding bell, stone-slate pyramid, a lean-to lodge
import * as K from './_bgobj_kit.mjs';
const { Cv, at, hash, pn, grit, boulders, dressed, jointBox, quoins, arch, impost, archHole, opening, bars, straw, beam, post, member, rope, chain, chainS, ringIron, cageAlcove,
  clawSet, nameBoard, lantern, box, cylV, cylH, perchTree, branch, cageRev, gnaw, Dp, Hl, Ir, Wd, St, Rb, Dt, Lt, GR, FS, SW, CY } = K;

// a stone-slate EAVE band in elevation (courses of slates with offset joints, a lit verge row, the drip shadow under), x0..x1, its foot at y
export function slates(T, x0, x1, y, h, o = {}) { const sd = o.seed ?? 3; for (let yy = y - h; yy < y; yy++) { const c = Math.floor((y - 1 - yy) / 4), jy = (y - 1 - yy) % 4; for (let x = x0; x < x1; x++) { const jx = (x + c * 7 + Math.floor(hash(c, 1, sd) * 9)) % (9 + (c % 3)); let t = 2.3 + (jy === 3 ? 0.7 : jy === 0 ? -1 : 0) + (jx === 0 ? -1 : 0) + (hash(Math.floor((x + c * 7) / 10), c, sd) > 0.8 ? -0.6 : 0); T.px(x, yy, at(St, t)); } }
  T.hline(x0, x1 - 1, y - h - 1, at(St, 3)); T.hline(x0, x1 - 1, y, Dp[0]); }

// 1: THE BIG-TOP over the ring
function bigTopObj() { const T = new Cv(420, 316); K.bigTop(T, 210, 315, { R: 172, hP: 226, kp: 40, seed: 5 }); return T; }

// 2: A TWO-TIER CAGE BLOCK
function cageBlock() { const W = 360, H = 262, T = new Cv(W, H), yb = H - 1, yG = yb - 122, x0 = 14, x1 = 330;
  grit(T, x0, yG, x1, yb, { ref: yb, seed: 21, damp: 10, claws: 0.9, clawHi: 70 }); grit(T, x0 + 6, yb - 224, x1 - 6, yG, { ref: yG, seed: 22, b: 2.9, claws: 0.4, clawHi: 50, rebuilt: 0.2 });
  quoins(T, x0, yb - 224, yb, 1, { seed: 3 }); quoins(T, x1, yb - 224, yb, -1, { seed: 4 });
  // ground tier: three cages, each its own: a great arched lion cage with a trough, a lintelled bear cage whose bars are bent and one gone, an arched cage with a bone
  cageAlcove(T, 62, yb, 64, 98, { seed: 31, trough: true }); cageAlcove(T, 150, yb, 50, 78, { seed: 32, head: 'flat', bent: { 2: 3, 3: 'gone', 4: -2 }, bone: true, hatch: false }); cageAlcove(T, 238, yb, 56, 90, { seed: 33, straps: [0.45] });
  // the string course and the GALLERY on stone corbels with its rail
  dressed(T, x0 - 4, yG - 4, x1 - x0 + 8, 5, { b: 3 }); T.hline(x0 - 4, x1 + 3, yG + 1, Hl[1]);
  beam(T, x0 - 6, x1 + 2, yG - 9, 5, { seed: 7, b: 2.2 }); for (let x = x0 + 8; x < x1; x += 37 + (x % 3) * 3) { for (let k = 0; k < 6; k++) T.hline(x + k, x + 9, yG - 4 + k, at(FS, 2.6 + (k === 0 ? 1 : 0) - (k === 5 ? 1 : 0))); }
  for (let x = x0 - 4; x < x1; x += 22) post(T, x, yG - 34, yG - 9, 3, { b: 2.2, seed: x }); beam(T, x0 - 6, x1 + 2, yG - 36, 3, { seed: 8, b: 2.6 }); beam(T, x0 - 6, x1 + 2, yG - 23, 2, { seed: 9, b: 2 });
  // a keepers' LADDER from the yard up to the gallery's end: two rails, rungs every 7 px, its foot on a stone pad
  { const xa = x1 + 26, xb = x1 + 8, ya = yb - 2, yt = yG - 34; member(T, xa, ya, xb, yt, 3, Wd, 2.2, { grain: true, seed: 11 }); member(T, xa + 9, ya, xb + 9, yt, 3, Wd, 2.4, { grain: true, seed: 12 });
    for (let k = 1; k * 7 < ya - yt - 2; k++) { const t = (k * 7) / (ya - yt), x = xa + (xb - xa) * t, y = ya - k * 7; T.hline(Math.round(x + 1), Math.round(x + 8), y, at(Wd, 3)); T.hline(Math.round(x + 1), Math.round(x + 8), y + 1, at(Wd, 1)); } box(T, xa - 2, yb - 3, 15, 3, FS, 2.4); }
  // upper tier: four cages of four sizes, one torn open (its bars gone, a strap hanging), the keeper's door between them
  const yU = yG - 10; cageAlcove(T, 52, yU, 40, 64, { seed: 41, kerb: 4, hatch: false, straw: 6 }); cageAlcove(T, 112, yU, 36, 54, { seed: 42, head: 'flat', kerb: 4, hatch: false, straw: 5 });
  cageAlcove(T, 236, yU, 44, 66, { seed: 43, kerb: 4, nobars: true, straw: 7, board: false }); member(T, 225, yU - 50, 222, yU - 28, 2, Ir, 1.8, {}); cageAlcove(T, 292, yU, 34, 58, { seed: 44, kerb: 4, hatch: false, straw: 5 });
  { const dx = 172, ins = archHole(dx, yU - 52, 21, yU); opening(T, ins, dx - 21, yU - 73, dx + 21, yU, {}); arch(T, dx, yU - 52, 21, 29, { b: 2.8, vw: 9 }); impost(T, dx - 29, yU - 52, 8); impost(T, dx + 21, yU - 52, 8); lantern(T, dx + 34, yU - 82); member(T, dx + 30, yU - 84, dx + 38, yU - 84, 2, Ir, 2, {}); }
  // the roof: a stone-slate eave over a dressed cornice
  dressed(T, x0 - 2, yb - 228, x1 - x0 + 4, 5, { b: 3.1 }); slates(T, x0 - 8, x1 + 8, yb - 228, 26, { seed: 4 });
  K.outline(T, { only: (x, y) => y > 4 }); return T; }

// 3: A BEAR PIT seen from outside its parapet
function bearPit() { const W = 380, H = 250, T = new Cv(W, H), yb = H - 1, yP = yb - 100;
  // the keeper's gallery on posts along the coping with its hut, looking down into the pit
  const gy = yP - 70; for (const px of [24, 70, 118]) post(T, px, gy, yP + 4, 6, { seed: px, b: 2 }); member(T, 27, gy + 8, 52, gy + 30, 3, Wd, 2, { grain: true }); member(T, 115, gy + 8, 92, gy + 30, 3, Wd, 2, { grain: true });
  beam(T, 16, 134, gy, 6, { seed: 3, b: 2.3 }); for (let x = 18; x < 132; x += 9) post(T, x, gy - 24, gy, 2, { b: 2.2 }); beam(T, 16, 134, gy - 26, 3, { b: 2.6, seed: 4 });
  // the hut: planked, a pent roof, a door frame, a hatch
  for (let x = 66; x < 128; x++) for (let y = gy - 62; y < gy; y++) { const bd = Math.floor((x - 66) / 7); T.px(x, y, at(Wd, 1.8 + ((x - 66) % 7 === 0 ? -1 : (x - 66) % 7 === 6 ? 0.6 : 0) + (hash(bd, Math.floor(y / 9), 3) > 0.8 ? -0.5 : 0))); }
  for (let x = 60; x < 134; x++) { const yy = gy - 70 + Math.round((x - 60) * 0.1); for (let y = yy; y < yy + 5; y++) T.px(x, y, at(St, y === yy ? 3 : 2)); T.px(x, yy + 5, Dp[0]); }
  for (let y = gy - 58; y < gy; y++) for (let x = 104; x < 122; x++) T.px(x, y, x < 106 ? at(Wd, 1) : Dp[0]); T.hline(102, 123, gy - 59, at(Wd, 3));
  // the pit's wall (we look across the pit at it): boulders in clay, claw-scored, a dressed coping and the iron rail on it
  boulders(T, 4, yP, 376, yb, { seed: 62, claws: 0.6, clawHi: 70 }); dressed(T, 0, yP - 6, 380, 6, { b: 3 }); for (let x = 0; x < 380; x += 47) T.vline(x, yP - 6, yP - 1, at(FS, 1));
  for (let x = 6; x < 376; x += 6) cylV(T, x, yP - 34, yP - 6, 2, Ir, 1.8); cylH(T, 2, 378, yP - 36, 3, Ir, 2); cylH(T, 2, 378, yP - 16, 2, Ir, 1.8);
  for (let x = 4; x < 376; x += 94) { cylV(T, x, yP - 40, yP - 6, 4, Ir, 2.2); T.px(x + 1, yP - 41, at(Ir, 3)); }
  // the DEN at the foot of the wall, on the pit floor: an arched mouth in the boulders, its iron gate swung half open
  { const ins = archHole(290, yb - 40, 26, yb); opening(T, ins, 264, yb - 68, 316, yb, {}); arch(T, 290, yb - 40, 26, 34, { b: 2.6, vw: 10 }); for (const x of [270, 278, 286]) cylV(T, x, yb - 58, yb, 3, Ir, 1.8); member(T, 294, yb - 56, 308, yb - 6, 3, Ir, 1.6, {});
    for (let x = 266; x < 314; x++) if (ins(x, yb - 2)) { T.px(x, yb - 2, at(SW, 1 + (hash(x, 1, 6) > 0.6 ? 1 : 0))); if (hash(x, 2, 6) > 0.7) T.px(x, yb - 3, at(SW, 1)); } }
  // the feeding chute from the gallery down the wall's face to the floor
  member(T, 76, gy + 2, 178, yb - 3, 6, Wd, 1.8, { grain: true }); member(T, 76, gy - 2, 178, yb - 7, 2, Wd, 2.8, {});
  // the bear pole stood on the pit floor before the wall: a dead tree, its limbs cut back to stubs for climbing, a lopped fork at its top, chained to a ring in the wall
  K.bearPole(T, 214, yb - 226, yb, { b: 2.8 });
  K.outline(T, {}); return T; }

// 4: THE AVIARY DOME with its two mesh wings
function aviary() { const W = 360, H = 256, T = new Cv(W, H), yb = H - 1, cx = 180;
  for (const [x0, x1, s] of [[18, 104, -1], [256, 342, 1]]) { const top = yb - 92, ins = (x, y) => x >= x0 && x < x1 && y > top + 2 && y < yb - 10;
    for (let y = top; y < yb - 10; y++) for (let x = x0; x < x1; x++) T.px(x, y, y > yb - 18 ? at(Dt, 1) : at(Dp, 1.6 + (s > 0 ? 0.5 : 0)));
    T.clip(ins, () => { perchTree(T, (x0 + x1) / 2 + s * 8, yb - 10, 70, { seed: x0, b: 2.3, w0: 4, limbs: 3 }); });
    // a barrel vault of mesh seen side-on: its arched end frame toward the dome, hoops along it
    for (let y = top; y < yb - 10; y++) for (let x = x0; x < x1; x++) { const a1 = (x + y) % 6, a2 = (x - y + 600) % 6; if (a1 === 0 || a2 === 0) T.px(x, y, at(Ir, 1)); }
    for (let x = x0; x < x1; x += 14) cylV(T, x, top, yb - 10, 2, Ir, 2); cylH(T, x0, x1, top, 3, Ir, 2.4); cylH(T, x0, x1, yb - 50, 2, Ir, 1.8);
    for (let i = 0; i < 12; i++) { const t = i / 11, xx = s < 0 ? x0 + t * 10 : x1 - t * 10; } grit(T, x0 - 2, yb - 10, x1 + 2, yb, { ref: yb, seed: x0, b: 2.6 }); dressed(T, x0 - 3, yb - 12, x1 - x0 + 6, 3, { b: 3 }); }
  K.aviaryDome(T, cx, yb, { R: 82, hw: 96, hd: 108, plinth: 14, seed: 5 });
  K.outline(T, {}); return T; }

// 5: THE ELEPHANT HOUSE ARCH in its wall
function elephantArchObj() { const W = 252, H = 284, T = new Cv(W, H), yb = H - 1, cx = 126;
  grit(T, 8, yb - 262, 244, yb, { ref: yb, seed: 71, b: 2.9, damp: 12, claws: 0.7, clawHi: 110, bmin: 18, bmax: 48 });
  for (const lx of [36, 216]) { const ins = archHole(lx, yb - 214, 7, yb - 168); opening(T, ins, lx - 7, yb - 222, lx + 7, yb - 168, {}); arch(T, lx, yb - 214, 7, 12, { b: 2.8, vw: 6 }); dressed(T, lx - 10, yb - 168, 20, 4, { b: 3 }); for (const x of [lx - 3, lx + 1]) cylV(T, x, yb - 220, yb - 168, 2, Ir, 1.6); }
  K.elephantArch(T, cx, yb, { hw: 54, oh: 176, ring: 17, pier: 24 });
  dressed(T, 2, yb - 268, 248, 6, { b: 3.2 }); T.hline(2, 249, yb - 262, Hl[1]); for (let x = 4; x < 248; x += 8) { box(T, x, yb - 262, 5, 4, FS, 2.6); }
  for (const x of [40, 212]) { ringIron(T, x, yb - 30, 3); T.px(x, yb - 34, at(Ir, 2)); }
  K.outline(T, {}); return T; }

export const ITEMS = [
  { k: 'mnb_big_top', title: 'The big-top over the ring: king pole, striped canvas, guys', paint: bigTopObj },
  { k: 'mnb_cage_block', title: 'A two-tier cage block with its gallery and stair', paint: cageBlock },
  { k: 'mnb_bear_pit', title: "A bear pit: boulder parapet, bear pole, keeper's gallery, den", paint: bearPit },
  { k: 'mnb_aviary_dome', title: 'The aviary dome and its two mesh wings', paint: aviary },
  { k: 'mnb_elephant_arch', title: "The elephant house's great door, empty", paint: elephantArchObj },
];
