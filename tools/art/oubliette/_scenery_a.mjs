// The Oubliette's scenery, 50 hand-scale props (8..72 px). THE AREA IS DARK: each piece reads inside a torch-sized pool of light,
// so every one has a defined silhouette, a value ladder (deep shadow, body, lit edge) and a few bright accents (iron glint, pale bone, wet gleam).
// Roster (k - size - what and why). `at` is wall / ceil / floor; (F) = layer 'front', low, drawn over Straker; (fl) = has a live flame.
//  WALL (18)
//  torch_bracket   24x38  a pitch-wrapped torch on a wall plate, two arms and a cup, flame 86 px up (fl)
//  cresset_bracket 32x38  an iron fire-basket of charred billets on a braced wall arm (fl)
//  key_hook        26x36  the gaoler's ring of keys, seven, on a forged hook
//  lantern_peg     22x34  a horn lantern hung from an iron bracket on the wall (fl)
//  drain_low       26x26  a stone-framed wall drain, rusted bars, a green slime run below
//  food_hatch      28x28  a cell's food flap: oak, strap hinges, hasp, a stone sill to set the bowl on
//  spy_slot        14x36  a splayed loophole with two bars, cold grate-light high in it
//  cell_plate      22x34  a riveted iron cell number in Roman, a chalk slate on two chains
//  ring_bolt       20x34  a tether ring in a stone boss, a cut chain hanging from it
//  alarm_bell      24x38  the cell-block alarm bell on a wall bracket, a pull cord (the castle's device)
//  gibbet_arm      34x30  a stout iron jib out of a stone corbel, a hook and a loop of chain
//  apron_pegs      30x40  the headsman's board: leather apron and a hood on pegs
//  chain_swag      40x18  heavy chain looped between two wall staples
//  tag_board       22x26  prisoners' wooden tags on nails
//  wall_basin      24x24  a stone basin under a dripping spout, moss at its lip
//  broom_peg       12x50  a twig besom hung on a peg by its handle
//  shelf_bowls     30x22  a shelf on brackets: tin bowls, a ladle, a jug
//  skull_ledge     22x20  a skull on a stone corbel, a dripping tallow stub beside it (fl)
//  CEIL (8)
//  hung_lantern    16x62  a horn lantern let down on a chain from a ring bolt (fl)
//  noose           14x62  a hangman's noose from a ceiling ring, the knot of thirteen turns
//  chain_hoist     22x66  a double block and tackle on a hook, rope falls, a hook for the load
//  larder_sack     20x56  a sack of bread hung on a rope with a tin rat-guard
//  stalactites     40x44  dripstone fangs, one drop falling, moss on the oldest
//  cobweb          34x38  a dusty web slung in the vault, torn at one side
//  bone_chime      22x60  knucklebones on cords from an iron ring, a charm against the dead
//  moss_hang       30x46  a curtain of wet moss hanging out of a crack
//  FLOOR (24; (F) are low front pieces)
//  leg_irons (F), ball_chain (F), broken_shackle (F), chamber_pot (F), bread_tray (F), rope_coil (F), puddle (F), boot (F), rag_pile (F), chain_heap (F),
//  bottle_stub (fl), stool_dice, straw_heap, oil_can, mop_bucket, thumbscrew_press, ledger_stand, salt_crock, moss_clump, mushrooms,
//  torch_bucket, oil_jar, lime_sacks, pitch_pot
import { Img, Shape, render, chainV, chainS, cord, idx, hash, block, E, Z, HP, Wd, I, St, DP, Bn, Mo, Ru, Lt, Rg, Rp, Ea, W, FL, WA, MS, BR, G, Hy, Dt, Bk, VD, GL, OL, done, ct, box, cyl, cylH, ball, flat, mk, shp, over, postV, beamH, oak, ashlar, strap, rivets, rod, ringI, links, cuff, padlock, keyhole, rust, glint, hookJ, cloth, wet, moss, stub, keyV, pitchHead, skl, bellMark, bigBell, bars, hollow, shade, blk } from './_scenery_kit.mjs';

// a pitch-wrapped torch in an iron cup on a plate with two arms
function torchBracket() {
  const w = 24, h = 42, img = new Img(w, h);
  block(img, 1, 16, 5, 24, I, 3); rivets(img, [[2, 18], [2, 36]]); for (let y = 20; y < 36; y++) img.px(2, y, I[4]);
  block(img, 5, 29, 9, 3, I, 3); rod(img, 13, 29, 17, 24, I, 3, 2); // the arm, curling up into a hook under the cup
  for (let j = 0; j < 7; j++) { const hw = 5.5 - j * 0.4; for (let x = Math.round(14 - hw); x < Math.round(14 + hw); x++) img.px(x, 22 + j, idx(I, 3 + (x > 14 ? 1 : -1) + (j === 0 ? 1 : 0))); } // the cup
  for (let y = 12; y < 24; y++) for (let x = 13; x < 16; x++) img.px(x, y, idx(Wd, 2 + (x === 15 ? 1 : 0))); // the shaft in the cup
  for (let j = 0; j < 16; j++) { const v = j / 16, hw = 4.5 * (v < 0.15 ? 0.7 + v * 2 : v > 0.9 ? 0.8 : 1); for (let x = Math.round(14.5 - hw); x < Math.round(14.5 + hw); x++) { const u = (x - (14.5 - hw)) / (2 * hw); let c = Dt[1 + (u > 0.6 ? 1 : 0)]; if (j < 3) c = Dt[0]; if (j === 3 || j === 7 || j === 11) c = Rg[u > 0.5 ? 2 : 1]; if (j === 5 || j === 9 || j === 13) c = Dt[0]; img.px(x, 4 + j, c); } }
  for (const [x, y] of [[11, 4], [18, 5], [13, 3], [16, 3]]) img.px(x, y, Dt[0]); img.px(18, 20, Dt[2]); img.px(18, 21, Dt[1]); img.px(18, 22, Dt[2]); img.px(10, 18, Dt[2]);
  ringI(img, 14.5, 21.5, 2.2, 4, I, 4);
  return { img: done(img), flames: [[14, 3]] };
}
// an iron fire-basket (cresset) on a braced arm, charred billets in it, embers between
function cressetBracket() {
  const w = 34, h = 40, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 12, 5, 26, 1); sh.rect(6, 28, 9, 3, 2); sh.line(5, 36, 15, 30, 2, 2);
  sh.rect(9, 17, 22, 2, 2); sh.poly([[10, 19], [30, 19], [27, 28], [13, 28]], 4); sh.rect(13, 28, 14, 3, 2); sh.rect(9, 17, 2, 6, 3); sh.rect(29, 17, 2, 6, 3); sh.rect(19, 19, 2, 9, 3);
  render(img, sh, { 1: box(I, 3), 2: box(I, 3, { hi: 1 }), 3: box(I, 4, { hi: 1 }), 4: flat(DP, 1) });
  for (const [x, y, ww] of [[12, 21, 5], [22, 22, 6], [14, 25, 4], [22, 26, 4]]) { for (let i = 0; i < ww; i++) { img.px(x + i, y, Dt[2]); img.px(x + i, y + 1, Dt[1]); } img.px(x + ww - 1, y, Dt[3]); }
  for (const [x, y] of [[17, 22], [18, 22], [17, 23], [13, 27], [14, 27], [25, 24], [25, 25]]) img.px(x, y, FL[0]); for (const [x, y] of [[17, 22], [14, 27]]) img.px(x, y, FL[1]);
  for (const [x0, ww] of [[11, 5], [18, 4], [24, 5]]) { const hh = 3 + (x0 % 3); for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) img.px(x0 + i, 16 - j, i === ww - 1 ? Dt[3] : j === hh - 1 ? Dt[3] : Dt[i === 0 ? 0 : 1]); }
  rivets(img, [[3, 15], [3, 33]]); for (let x = 10; x < 30; x++) img.px(x, 17, I[5]); img.px(19, 29, I[5]);
  return { img: done(img), flames: [[16, 12], [23, 11]] };
}
// a ring of keys on a forged hook: seven of them, no two alike
function keyA(img, ax, ay, len, ang, bits = 2, wide = false) { const ex = ax + Math.sin(ang) * len, ey = ay + Math.cos(ang) * len;
  rod(img, ax, ay + 1, ex, ey, I, 3, 2); ringI(img, ax, ay + 1, 0.6, 2.4, I, 4);
  const nx = Math.cos(ang), ny = -Math.sin(ang);
  for (let k = 0; k < bits; k++) { const t = 1 - k * 0.22, bx = ax + (ex - ax) * t, by = ay + (ey - ay) * t, L = wide ? 4 : 3; for (let i = 1; i <= L; i++) { img.px(Math.round(bx + nx * (i + 1)), Math.round(by + ny * (i + 1)), I[i === L ? 4 : 3]); } img.px(Math.round(bx + nx), Math.round(by + ny), I[3]); } }
function keyHook() {
  const w = 28, h = 36, img = new Img(w, h);
  img.rect(11, 0, 6, 4, I[3]); img.hline(11, 16, 0, I[5]); rivets(img, [[12, 1]]); img.px(14, 4, I[4]); img.px(14, 5, I[4]);
  ringI(img, 14, 9, 3.4, 5.4, I, 3);
  // three keys, each plainly a key: a round bow, a long shank, a toothed bit
  const key = (x, y0, len, bits, bow) => { ringI(img, x + 1, y0 + bow, 0.8, bow, I, 4); for (let j = 2 * bow; j < len; j++) { img.px(x, y0 + j, I[3]); img.px(x + 1, y0 + j, I[4]); } for (let k = 0; k < bits; k++) { const y = y0 + len - 2 - k * 3; for (let i = 2; i < 6; i++) img.px(x + i, y, I[i > 4 ? 4 : 3]); img.px(x + 5, y + 1, I[2]); } };
  key(7, 13, 18, 2, 3); key(13, 14, 21, 3, 3); key(19, 13, 16, 2, 2);
  glint(img, 14, 20, 4, I[5], true);
  return done(img);
}
// a horn lantern hung on an iron arm, the game's flame inside
function lanternPeg() {
  const w = 24, h = 36, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 0, 4, 12, 1); sh.rect(5, 2, 13, 3, 2); sh.rect(15, 4, 2, 5, 2);
  render(img, sh, { 1: box(I, 3), 2: box(I, 3, { hi: 1 }) }); rivets(img, [[3, 2], [3, 9]]);
  ringI(img, 16, 10, 1.4, 3, I, 3);
  const L = new Shape(w, h); L.poly([[10, 15], [22, 15], [19, 11], [13, 11]], 1); L.rect(10, 15, 12, 14, 2); L.rect(10, 29, 12, 3, 3); L.rect(9, 15, 2, 14, 4); L.rect(21, 15, 2, 14, 4); L.rect(15, 15, 2, 14, 4);
  render(img, L, { 1: box(I, 3, { hi: 1 }), 2: flat(E.hall, 2), 3: box(I, 3), 4: box(I, 3) });
  for (let y = 16; y < 29; y++) { for (let x = 11; x < 15; x++) img.px(x, y, E.hall[y < 18 ? 3 : x < 13 ? 1 : 2]); for (let x = 17; x < 21; x++) img.px(x, y, E.hall[y < 18 ? 3 : x > 18 ? 3 : 2]); }
  img.px(11, 17, E.hall[5]); img.px(12, 17, E.hall[5]); img.px(17, 17, E.hall[5]); img.px(18, 17, E.hall[5]); img.hline(14, 17, 10, I[5]); img.px(16, 11, I[5]);
  for (let x = 12; x < 21; x++) img.px(x, 14, I[4]);
  return { img: done(img), flames: [[16, 22]] };
}
// a wall drain: dressed stone, a rusted grate, a green slime run
function drainLow() {
  const w = 28, h = 30, img = new Img(w, h); ashlar(img, 0, 0, w, 22, { R: St, b: 3, ch: 8, bw: 14, seed: 7 }); blk(img, 0, 22, w, 4, St, 4);
  hollow(img, 6, 5, 16, 13, 0, DP); for (let x = 6; x < 22; x++) img.px(x, 4, St[2]); for (let y = 5; y < 18; y++) { img.px(5, y, St[2]); img.px(22, y, St[5]); }
  for (const x of [8, 12, 16, 20]) for (let y = 5; y < 18; y++) { img.px(x, y, I[y < 7 ? 4 : 3]); img.px(x + 1, y, I[2]); }
  for (let x = 6; x < 22; x++) { img.px(x, 9, I[3]); img.px(x, 10, I[1]); } rust(img, [[8, 6, 3, 2], [16, 12, 3, 3], [20, 9, 2, 2]]); glint(img, 8, 5, 1, I[5], true); glint(img, 12, 5, 1, I[5], true);
  for (const [x, y, l] of [[7, 18, 7], [11, 18, 5], [16, 18, 9], [20, 18, 6]]) for (let j = 0; j < l; j++) { img.px(x, y + j, Mo[j > l - 3 ? 2 : 3]); img.px(x + 1, y + j, Mo[j > l - 3 ? 1 : 2]); }
  for (let x = 5; x < 24; x++) img.px(x, 26, DP[1]);
  return done(img);
}
// a cell's food hatch: an oak flap, strap hinges, a hasp, and a sill
function foodHatch() {
  const w = 30, h = 30, img = new Img(w, h); ashlar(img, 0, 0, w, 24, { R: St, b: 3, ch: 8, bw: 15, seed: 3 });
  hollow(img, 6, 4, 18, 15, 0, DP); oak(img, 7, 5, 16, 13, 3, { bs: 4, seed: 4 }); for (let x = 7; x < 23; x++) img.px(x, 5, Wd[5]);
  for (const y of [7, 15]) { block(img, 7, y, 9, 2, I, 3); img.px(7, y - 1, I[4]); img.px(8, y + 1, I[5]); } // the strap hinges, pinned at the left
  block(img, 19, 5, 3, 13, I, 3); rivets(img, [[19, 7], [19, 14]]); ringI(img, 17.5, 11.5, 0.8, 2.4, I, 4);
  img.px(22, 11, I[5]); block(img, 20, 10, 3, 4, I, 3);
  for (let x = 5; x < 25; x++) img.px(x, 3, St[2]); for (let y = 4; y < 19; y++) { img.px(5, y, St[2]); img.px(24, y, St[5]); }
  blk(img, 2, 22, 26, 3, St, 5); for (let x = 4; x < 27; x += 5) img.px(x, 25, St[1]); for (let x = 3; x < 27; x++) img.px(x, 24, St[2]);
  moss(img, 3, 22, 5, 4, 2);
  return done(img);
}
// a loophole splayed into the stone, two bars, the cold of the grate-light high in it
function spySlot() {
  const w = 16, h = 38, img = new Img(w, h); ashlar(img, 0, 0, w, h, { R: St, b: 3, ch: 8, bw: 16, seed: 9 });
  for (let y = 5; y < 33; y++) for (let x = 5; x < 11; x++) { const hw = y < 10 ? 1.2 + (y - 5) * 0.35 : 3; const c = Math.abs(x + 0.5 - 8) < hw ? DP[0] : -1; if (c !== -1) img.px(x, y, c); }
  for (let y = 6; y < 16; y++) for (const x of [7, 8]) img.px(x, y, y < 10 ? MS[2] : y < 13 ? MS[1] : MS[0]);
  for (const y of [14, 24]) { img.hline(4, 11, y, I[3]); img.hline(4, 11, y + 1, I[1]); img.px(10, y, I[5]); }
  for (let y = 5; y < 33; y++) { img.px(4, y, St[1]); img.px(11, y, St[5]); }
  glint(img, 5, 33, 6, St[6]); moss(img, 4, 36, 8, 3, 2);
  return done(img);
}
// a cell number: Roman strokes of chalk-white on a riveted iron plate, a slate on chains under it
function cellPlate() {
  const w = 24, h = 36, img = new Img(w, h); ashlar(img, 0, 0, w, 15, { R: St, b: 3, ch: 8, bw: 12, seed: 5 });
  block(img, 3, 2, 18, 11, I, 3); rivets(img, [[4, 3], [18, 3], [4, 10], [18, 10]]);
  // "VII": a V of two strokes, then two strokes
  for (let j = 0; j < 5; j++) { img.px(6 + (j >> 1), 4 + j, Bn[2]); img.px(10 - (j >> 1), 4 + j, Bn[3]); } for (const x of [13, 16]) for (let j = 0; j < 5; j++) img.px(x, 4 + j, Bn[x === 16 ? 3 : 2]);
  for (const x of [13, 16]) { img.px(x - 1, 4, Bn[1]); img.px(x + 1, 4, Bn[1]); img.px(x - 1, 8, Bn[1]); img.px(x + 1, 8, Bn[1]); }
  chainV(img, 6, 15, 21, I); chainV(img, 17, 15, 21, I);
  block(img, 3, 21, 18, 12, Wd, 3); hollow(img, 5, 23, 14, 8, 2, DP); for (let x = 5; x < 19; x++) img.px(x, 23, DP[0]);
  for (const [x0, y, l] of [[6, 25, 9], [6, 27, 6], [8, 29, 8]]) for (let i = 0; i < l; i++) img.px(x0 + i, y, Bn[i % 5 === 4 ? 1 : 2]);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i === 3 || j === i) img.px(14 + i, 25 + j, Bn[3]);
  return done(img);
}
// a tether ring in a stone boss, a cut chain hanging from it
function ringBolt() {
  const w = 22, h = 38, img = new Img(w, h); ashlar(img, 0, 0, w, 14, { R: St, b: 3, ch: 7, bw: 12, seed: 2 });
  block(img, 8, 4, 6, 6, I, 3); rivets(img, [[9, 5]]); ringI(img, 11, 15.5, 4.3, 6.6, I, 3);
  chainV(img, 11, 22, 33, I); ringI(img, 11, 33, 1.2, 2.6, I, 3, { a0: -3.5, a1: 1.2 }); img.px(9, 36, I[3]); img.px(8, 37, I[2]);
  rust(img, [[6, 12, 3, 3], [14, 17, 2, 3], [10, 24, 2, 2]]); glint(img, 12, 10, 1, I[5], true); wet(img, 3, 14, 6, St, 1);
  return done(img);
}
// the cell-block alarm bell, on a wall bracket; the castle's device
function alarmBell() {
  const w = 28, h = 42, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 0, 5, 26, 1); sh.rect(6, 4, 17, 3, 2); sh.line(6, 18, 18, 7, 2, 2); sh.rect(14, 7, 5, 3, 2);
  render(img, sh, { 1: box(I, 3), 2: box(I, 3, { hi: 1 }) }); rivets(img, [[3, 3], [3, 20]]);
  bigBell(img, 17, 10, 18, 8.5, BR, { b: 2 }); for (let y = 12; y < 26; y++) img.px(14 + (y > 22 ? 0 : 1), y, BR[y > 22 ? 3 : 1]);
  img.px(14, 6, I[5]); img.px(20, 6, I[5]);
  for (let y = 28; y < 36; y++) { img.px(17, y, Rg[2]); img.px(18, y, Rg[1]); } ringI(img, 17.5, 37.5, 1.4, 3.4, I, 3);
  for (let x = 7; x < 24; x++) over(img, x, 22, BR[1]); glint(img, 20, 13, 3, BR[4], true);
  return done(img);
}
export const ITEMS = [
  { k: 'torch_bracket', title: 'Pitch torch on a wall plate', at: 'wall', paint: torchBracket },
  { k: 'cresset_bracket', title: 'Fire-basket on a wall arm', at: 'wall', paint: cressetBracket },
  { k: 'key_hook', title: 'Gaoler\'s ring of keys', at: 'wall', paint: keyHook },
  { k: 'lantern_peg', title: 'Horn lantern on a bracket', at: 'wall', paint: lanternPeg },
  { k: 'drain_low', title: 'Wall drain with slime', at: 'wall', paint: drainLow },
  { k: 'food_hatch', title: 'Cell food hatch', at: 'wall', paint: foodHatch },
  { k: 'spy_slot', title: 'Barred loophole', at: 'wall', paint: spySlot },
  { k: 'cell_plate', title: 'Cell number and slate', at: 'wall', paint: cellPlate },
  { k: 'ring_bolt', title: 'Tether ring and cut chain', at: 'wall', paint: ringBolt },
  { k: 'alarm_bell', title: 'Alarm bell on a bracket', at: 'wall', paint: alarmBell },
];
