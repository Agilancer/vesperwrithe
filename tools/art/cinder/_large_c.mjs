// Cinder large C: the corners of the quarter.
//  lg_sally_corner    200x124 a wall with the Pennyless sally-hole (30 x 28 low arch, scratched mark above), a rubble step, an iron mark plate, a chalked ring-and-bar, a lantern at 92 and a proper doorway (72 x 42, stoops outside) (flames)
//  lg_chandlery_door  214x124 a half-fallen scorched wall with a charred timber door frame (72 x 42), joist pockets, a fallen beam on rubble and a few dim embers (flames)
//  lg_rail_tip        230x104 a clinker tip, a track, a rail truck, a stepped timber slag chute on a trestle and an iron tub
//  lg_stove_lane      230x124 a lane wall by night: a stoker's stove, a coke basket, a door (72 x 42) under a flue hood (lowest 90), a caged lamp at 90, an ash barrow and drifts (flames)
import { mk, lg, put, shade, box, cylV, cylH, bar, rod, rim, bricks, slagBlocks, heap, rust, soot, cage, basket, chainDrop, hook, wheel, oak, charPlanks, sack, barrel, crucible, drift, water, tongs, ladle, link,
  wallPanel, doorFrame, anvil, hood, lampBracket, sieve, H, idx, cl, DP, EA, BK, I, WD, ST, HL, FL, CP, SK, WT, MS, CL } from './_large_kit.mjs';
import { railTruck } from './_scenery_b.mjs';
import { stove } from './_scenery_a.mjs';
import { ashBarrow } from './_scenery_d.mjs';
import { sallyHole, markPlaque } from './_scenery_e.mjs';
import { cokeBasket } from './_scenery_f.mjs';

// a scratched ring-and-bar mark, 9 wide: the Pennyless sign
function ringBar(img, cx, cy, c = ST[4]) { for (let a = 0; a < 18; a++) img.px(Math.round(cx + Math.cos(a / 18 * Math.PI * 2) * 3.4), Math.round(cy + Math.sin(a / 18 * Math.PI * 2) * 3.4), c); for (let i = -5; i <= 5; i++) img.px(cx + i, cy, c); }
const COAL = [DP[0], DP[1], DP[2], DP[3], I[2], I[3]];
// an ash drift along a foot line, a stepped curve whose height at x is hf(x)
function driftLine(img, x0, x1, yb, hf) { for (let i = x0; i < x1; i++) { const h = Math.max(1, Math.round(hf(i))); for (let j = 0; j < h; j++) { let t = 3 + (j === 0 ? 1 : 0) - (j > h - 3 && h > 4 ? 1 : 0); if (((i >> 2) + (j >> 1)) % 6 === 0 && j > 2) t -= 1; img.px(i, yb - h + j, BK[cl(t, 0, 4)]); } img.px(i, yb - h, ST[3]); } }

const sallyCorner = () => mk(202, 126, (img) => {
  const fl = [], Hh = 126;
  wallPanel(img, 2, 2, 198, Hh - 2, { seed: 61 });
  // the sally-hole at the left (a finished low arch with its scratched mark), an iron mark plate above and right, rubble at its foot
  put(img, sallyHole(), 16, Hh - 8 - 44 + 8, fl); put(img, markPlaque(), 66, 44, fl); ringBar(img, 90, 70, CL[3]);
  heap(img, 2, Hh, 22, 14, EA, 2, { cs: 4, seed: 8 }); heap(img, 52, Hh, 30, 18, EA, 2, { cs: 4, seed: 9, glaze: true });
  for (let j = 0; j < 6; j++) for (let i = 0; i < 30; i++) img.px(20 + i, Hh - 6 + j, EA[cl(2 + (j === 0 ? 1 : 0) + ((i / 10 | 0) % 2 ? 1 : 0) - (i % 10 === 0 ? 1 : 0), 0, 5)]);
  // a lantern on its bracket at 92 (cage bottom at 92 over the floor), between the hole and the door
  fl.push(lampBracket(img, 102, Hh - 92 - 23));
  // the proper doorway: 72 x 42, brick lintel, stoops outside the jambs; the same mark scratched on the lintel
  doorFrame(img, 140, Hh, {}); ringBar(img, 161, Hh - 72 - 5, ST[3]);
  rim(img, 2, 2, 198, Hh - 2);
  return fl; });

const chandleryDoor = () => mk(216, 126, (img) => {
  const fl = [], Hh = 126;
  // a half-fallen wall: bricks over the full width, then everything above the broken top line is cleared
  bricks(img, 2, 4, 212, Hh - 12, { ch: 7, bw: 15, seed: 71 }); slagBlocks(img, 2, Hh - 8, 212, 8, { ch: 8, bw: 20, seed: 72, rim: false });
  const top = (x) => (x < 112 ? 6 + (x > 96 ? (x - 96) * 0.6 : 0) + ((x * 7) % 5 === 0 ? 3 : 0) : x < 168 ? 20 + Math.floor((x - 112) / 8) * 6 : 70 + Math.floor((x - 168) / 6) * 5);
  for (let x = 2; x < 214; x++) { const t = Math.round(top(x)); for (let y = 0; y < t; y++) img.px(x, y, 0); if (x > 3 && x < 213) img.px(x, t, ST[3]); }
  // joist pockets: dark sockets where a floor beam once sat, one with a charred stub still in it
  for (const [x, y] of [[20, 26], [54, 26], [88, 26]]) { for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) img.px(x + i, y + j, DP[j < 2 ? 0 : 1]); } charPlanks(img, 52, 28, 16, 6, { vert: false, bw: 6, seed: 2, rim: false });
  // the doorway: charred timber jambs and lintel round a clear 72 x 42 opening
  doorFrame(img, 36, Hh, { charred: true, stoop: true });
  // scorch: smoke fans above the door and the pockets
  for (let y = 6; y < 42; y++) { const hw = 26 + (42 - y) * 0.8; shade(img, Math.round(57 - hw), y, Math.round(hw * 2), 1, 1); if (y < 30) shade(img, Math.round(57 - hw * 0.5), y, Math.round(hw), 1, 1); }
  // the rubble heap spilling from the break, a charred beam lying on it (10 thick, ~95 long, 12 to 26 over the floor), loose bricks
  heap(img, 108, Hh, 106, 48, EA, 2, { cs: 6, seed: 77, glaze: true, prof: (u) => (u < 0.3 ? u / 0.3 : 1 - (u - 0.3) / 0.7 * 0.85) });
  for (let i = 0; i < 100; i++) { const yT = Hh - 18 - Math.round(i * 8 / 100); for (let j = 0; j < 9; j++) { const v = (j + 0.5) / 9; let t = 3 + (v < 0.2 ? 1 : v < 0.45 ? 0 : v < 0.75 ? 0 : -1); if (H(i >> 3, 5, 3) > 0.7 && j > 2 && j < 6) t -= 1; if (i % 17 === 0 && j > 0) t = 0; img.px(104 + i, yT + j, BK[cl(t, 0, 4)]); } }
  for (let i = 100; i < 107; i++) for (let j = 0; j < 8; j++) { if (H(i, j, 2) > 0.6) continue; img.px(104 + i - 7, Hh - 19 - 8 + j - 0, BK[1]); }
  for (const [x, y] of [[100, 112], [190, 106], [136, 100]]) { for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) img.px(x + i, y + j + (x > 150 ? 0 : 0), EA[cl(2 + (j === 0 ? 1 : 0) + (H(x, y, 1) > 0.5 ? 1 : 0), 0, 5)]); }
  // a few dim embers in the crevices: 2 to 3 px groups, never bright
  for (const [x, y] of [[132, 112], [156, 108], [176, 114], [122, 117]]) { img.px(x, y, FL[0]); img.px(x + 1, y, FL[0]); img.px(x + 2, y, CP[1]); img.px(x + 1, y + 1, CP[0]); fl.push([x + 1, y]); }
  return fl; });

const railTip = () => mk(230, 106, (img) => {
  const fl = [], Hh = 106;
  // the clinker tip, high and steep, with glazed lumps; its lit slope on the right
  heap(img, 0, Hh, 108, 98, EA, 2, { cs: 6, seed: 3, glaze: true, rimc: ST[3], prof: (u) => (u < 0.2 ? Math.pow(u / 0.2, 0.7) * 0.7 : 0.7 + 0.3 * Math.pow(Math.sin((u - 0.2) / 0.8 * Math.PI * 0.5 + 0.0), 1.5) - (u > 0.45 ? (u - 0.45) * 1.4 : 0)) });
  // the track: sleepers and a rail along the foot
  for (let x = 6; x < 224; x += 18) box(img, x, Hh - 4, 11, 4, BK, 2, { hi: 1 }); bar(img, 0, Hh - 8, 230, 3, 4); for (let x = 0; x < 230; x += 18) img.px(x + 3, Hh - 7, I[5]);
  // a rail truck on it, loaded with clinker
  put(img, railTruck(), 104, Hh - 46, fl);
  // the trestle and a stepped timber chute: a platform on two braced posts, planks stepping down to the right over an iron tub
  for (const x of [182, 212]) cylV(img, x, Hh - 80, 6, 76, WD, 2, { grain: true, seed: x }); rod(img, 184, Hh - 6, 214, Hh - 72, WD, 2, 2); rod(img, 214, Hh - 6, 184, Hh - 72, WD, 2, 2); bar(img, 180, Hh - 40, 40, 3, 2, WD);
  box(img, 172, Hh - 82, 52, 5, WD, 4, { hi: 1 });
  for (let k = 0; k < 4; k++) { const x0 = 186 + k * 9, y0 = Hh - 78 + k * 9; box(img, x0, y0, 11, 4, WD, 3, { hi: 1 }); for (let j = 0; j < 4; j++) img.px(x0 + 10, y0 + j, WD[1]); box(img, x0 + 2, y0 + 4, 3, 5, WD, 2, { hi: 1 }); }
  // the iron tub on the rails beneath the chute: a tipping tub on two small wheels
  box(img, 194, Hh - 40, 28, 24, I, 2, { hi: 1 }); bar(img, 192, Hh - 42, 32, 3, 4); for (const x of [198, 210, 218]) bar(img, x, Hh - 38, 2, 20, 3); rust(img, 202, Hh - 34, 9);
  for (const x of [200, 216]) wheel(img, x, Hh - 12, 6, { solid: true, hub: 2 }); bar(img, 194, Hh - 18, 28, 3, 2);
  for (let j = 0; j < 6; j++) for (let i = 0; i < 22; i++) { const h = 4 + Math.round(2 * Math.sin(i / 3)); if (j < h) img.px(197 + i, Hh - 43 - j + 0, COAL[cl(2 + (j === h - 1 ? 2 : 0) - (i < 3 ? 1 : 0), 0, 5)]); }
  return fl; });

const stoveLane = () => mk(230, 126, (img) => {
  const fl = [], Hh = 126;
  wallPanel(img, 2, 2, 226, Hh - 2, { seed: 83 });
  // the door in the middle: 72 x 42, stoops outside the jambs, a sheet-iron flue hood over it (lowest edge at 90) with its pipe up to the cap
  for (let y = 8; y < 42; y++) { const hw = 30 + (42 - y) * 0.5; shade(img, Math.round(113 - hw), y, Math.round(hw * 2), 1, 1); }
  doorFrame(img, 92, Hh, {}); hood(img, 113, Hh - 92, 60, 20, 7, {});
  // the stoker's stove at the left with its flue elbowing out, and a caged lamp on a bracket above at 90
  put(img, stove(), 8, Hh - 66, fl); fl.push(lampBracket(img, 12, Hh - 90 - 23));
  // a coke basket by the door's left stoop, an ash barrow right, drifts banked at the wall foot
  put(img, cokeBasket(), 50, Hh - 22, fl); put(img, ashBarrow(), 160, Hh - 40, fl);
  driftLine(img, 4, 82, Hh, (x) => 3 + 6 * Math.exp(-(((x - 20) / 18) ** 2)) + 2 * Math.sin(x / 8)); driftLine(img, 138, 226, Hh, (x) => 3 + 7 * Math.exp(-(((x - 150) / 26) ** 2)) + 6 * Math.exp(-(((x - 20) / 18) ** 2)) + 2 * Math.sin(x / 8));
  rim(img, 2, 2, 226, Hh - 2);
  return fl; });

export const ITEMS = [
  lg('lg_sally_corner', 'The Pennyless sally-hole corner: a low bricked arch (30 x 28) with a scratched mark above and a rubble step, an iron mark plate, a chalked ring-and-bar, a lantern on a bracket at 92 and a proper doorway nearby (72 x 42, stoops outside the jambs) (flames)', 'floor', sallyCorner),
  lg('lg_chandlery_door', 'The burnt chandlery doorway: a scorched half-fallen clinker wall with joist pockets, a charred timber door frame (72 x 42), a heap of rubble with a charred beam lying on it and a few dim embers (flames)', 'floor', chandleryDoor),
  lg('lg_rail_tip', 'The rail truck and clinker tip: a steep glazed tip, a length of track, a loaded rail truck, a timber trestle with a stepped chute and an iron tub on the rails', 'floor', railTip),
  lg('lg_stove_lane', 'The stove-and-flue lane at night: a bellied stoker\'s stove, a caged lamp on a bracket at 90, a coke basket, a door (72 x 42, stoops outside) under a sheet-iron flue hood (lowest 90), an ash barrow and banked drifts (flames)', 'floor', stoveLane),
];
