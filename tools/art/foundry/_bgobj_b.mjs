// The Foundry's background landmarks, part B (the roster is at the top of `_bgobj_a.mjs`): the lathe house, the core-drying oven, the bell tower frame
// going up, the scrap heap of broken bells. Each is drawn by the same builder as its strip (`lathe`, `coreOven` and `bogie`, `belfry`, `scrapHeap` and
// `breaker` in the kit).
import * as K from './_bgobj_kit.mjs';
const { mk, at, cl, hash, pn, pf, FB, ML, LO, SA, BZ, IR, OK, Dp, Rg, St, block, beam, post, strut, rod, bolt, strap, chainV, cord, firebrick, sootFan, bell, sandHeap, loam, pulley } = K;

// ---- the lathe house: a lean-to of oak framing with loam-rendered panels, its roof falling to the left, the line shaft under the tie beam, the tuning
// lathe with a bell clamped mouth up and its belt up to the shaft, the jib that swings bells onto the table, a furred bell waiting on sand, turnings
const latheHouse = () => mk(330, 268, (T, W, H) => { const yb = H - 1, x0 = 14, x1 = 314, top = 34, eave = 92;
  // the back wall: posts at unequal bays, rails, loam panels; braces each its own way
  const roof = (x) => Math.round(eave - (eave - top) * (x - x0) / (x1 - x0));
  for (let x = x0; x < x1; x++) loam(T, x, roof(x) + 6, x + 1, yb - 6, { b: 3, seed: 33 });
  for (const y of [126, 196]) beam(T, x0, y, x1, y + 7, { b: 2.2, seed: y });
  for (const x of [x0, 104, 190, x1 - 10]) post(T, x, roof(x) + 4, x + 10, yb - 6, { b: 2.2, seed: x });
  strut(T, 114, 196, 182, 133, 6, { b: 2.1 }); strut(T, 200, 126, 236, roof(236) + 8, 6, { b: 2.1 });
  // the roof: the wall plate, the rafters' ends, the boards of the roof seen in section on top, falling to the left
  for (let x = x0 - 10; x < x1 + 8; x++) { const r = roof(Math.min(Math.max(x, x0), x1)) - (x > x1 ? 0 : 0); for (let j = 0; j < 7; j++) T.px(x, r - j + 4, at(OK, j === 6 ? 3.8 : j === 0 ? 1.2 : 2.4 + ((x % 13) === 0 ? -0.6 : 0))); }
  for (let x = x0 + 6; x < x1; x += 22 + (x % 3)) block(T, x, roof(x) + 5, x + 5, roof(x) + 10, OK, 2.8);
  // the base course and the sand floor along the foot
  block(T, x0 - 4, yb - 6, x1 + 6, yb + 1, St, 2.3, { lt: 1.2 });
  // the tuning lathe turned by hand: an old bell clamped mouth up (its verdigris run in streaks, the lip cut bright), the bevel gears in the pedestal,
  // the shaft along the floor to the great hand wheel
  K.lathe(T, 132, yb - 6, { h: 62, seed: 7, kind: 'weathered', drive: 'wheel', b: 2.9 });
  // the jib: its post in iron collars, the arm over the lathe on its brace, the crab under it on two wheels, the chain double to a block and the hook
  post(T, 40, 136, 50, yb - 6, { b: 2.3 }); for (const y of [136, yb - 14]) block(T, 37, y, 53, y + 4, IR, 2.2); beam(T, 50, 146, 150, 153, { b: 2.5, seed: 4 }); strut(T, 50, 206, 116, 153, 6, { b: 2.3 });
  block(T, 104, 153, 126, 159, IR, 2.4, { lt: 1.4 }); for (const wx of [108, 122]) pulley(T, wx, 153, 3, { b: 2.6 }); chainV(T, 109, 159, 176); chainV(T, 121, 159, 176); block(T, 106, 175, 124, 183, IR, 2.3, { lt: 1.4 });
  for (let y = 183; y < 190; y++) { T.px(114, y, at(IR, 2.4)); T.px(115, y, at(IR, 3.4)); } for (const [x, y, t] of [[112, 190, 2], [113, 191, 2.2], [114, 192, 2.4], [115, 192, 2.6], [116, 191, 3], [117, 190, 3.4], [117, 189, 3.6], [111, 189, 2], [111, 188, 2.2]]) T.px(x, y, at(IR, t));
  // a board of tuning forks on the wall, graded from the great to the small, and the turnings swept against the standard
  block(T, 266, 176, 308, 182, OK, 2.6, { lt: 1.4 }); for (const s2 of [270, 302]) block(T, s2, 182, s2 + 3, 190, OK, 2); for (let i = 0; i < 6; i++) { const fx = 269 + i * 6 + (i > 2 ? 1 : 0), fl = 26 - i * 3, fb = 172; for (let y = fb - fl; y < fb; y++) { T.px(fx, y, at(IR, 2.4)); T.px(fx + 3, y, at(IR, 3.4)); } T.px(fx + 1, fb, at(IR, 2.4)); T.px(fx + 2, fb, at(IR, 2.8)); for (let y = fb + 1; y < 177; y++) { T.px(fx + 1, y, at(IR, 2.2)); T.px(fx + 2, y, at(IR, 3)); } }
  for (let k = 0; k < 30; k++) { const x = 276 + Math.round(hash(k, 1, 4) * 30), y = yb - 7 - Math.round(hash(k, 2, 4) * 4), r = 2 + Math.round(hash(k, 3, 4) * 2); for (let a = 0; a < 10; a++) T.px(Math.round(x + Math.cos(a * 0.7) * r), Math.round(y - Math.abs(Math.sin(a * 0.7)) * r * 0.7), at(BZ, a < 4 ? 3.6 : 2.2)); }
});

// ---- the core-drying oven: the long firebrick oven under its iron-plate roof, two doors on the rail (one rolled aside), a bogie of loam cores half run in
// on the floor rails, the flue pipe off the roof, a basket of coke by the firing hole at the end, the end wall buttressed
const coreOvenObj = () => mk(352, 196, (T, W, H) => { const yb = H - 1;
  K.coreOven(T, 30, 316, yb - 4, { h: 92, seed: 93, doors: [[66, 60, 70, false], [196, 62, 74, true]], flue: 120 });
  // the buttress at the end, battered
  for (let y = yb - 70; y < yb - 4; y++) { const w = Math.round(8 + (y - (yb - 70)) * 0.16); firebrick(T, 316, y, 316 + w, y + 1, { b: 2.4, seed: 95, ref: yb - 4 }); T.px(316 + w - 1, y, at(FB, 4)); }
  // the firing hole at the left end and a basket of coke by it (a woven basket: a band of cross-hatched withies, the coke heaped dark)
  K.hole(T, 44, yb - 24, 8, yb - 4, Dp[0]); K.archRing(T, 44, yb - 24, 8, 4, { b: 2.4, glaze: true }); sootFan(T, 44, yb - 32, 20, 28, { seed: 3 });
  for (let y = yb - 20; y < yb - 4; y++) for (let x = 6; x < 26; x++) T.px(x, y, at(OK, ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0) ? 1.6 : 2.8 + (x === 25 ? 0.8 : 0)));
  for (let x = 6; x < 26; x++) { const t = yb - 22 - Math.round(Math.sin((x - 6) / 20 * Math.PI) * 4); for (let y = t; y < yb - 20; y++) T.px(x, y, at(Dp, (x + y) % 3 === 0 ? 3 : 1.6)); }
  // the floor: rails and the bogie of cores rolled half into the open door
  block(T, 0, yb - 4, 352, yb + 1, FB, 1.8, { lt: 1 }); for (let x = 0; x < 352; x++) { T.px(x, yb - 5, at(IR, 2.8)); }
  K.bogie(T, 222, yb - 4, { w: 58, cores: [[-16, 30], [14, 38]] });
});

// ---- the bell tower going up: its rubble stage with long-and-short quoins and the arched opening, the oak frame on it (end posts, cap, rail, braces, the
// middle post lying on the sill), scaffold at its left face lashed with ledgers, the gin pole guyed at its right hoisting a bell up the face
const towerFrame = () => mk(300, 344, (T, W, H) => { const yb = H - 1;
  K.belfry(T, 140, yb, { w: 150, stage: 150, frame: 104, b: 2.3, bell: 38, bellAt: yb - 196 });
  // the mortar board and the stack of squared stone at the foot of the scaffold
  for (const [x, y, w, h] of [[2, yb - 10, 26, 10], [28, yb - 10, 20, 10], [8, yb - 18, 24, 8]]) block(T, x, y, x + w, y + h, St, 2.8 + hash(x, y, 2) * 0.6, { lt: 1.2 });
});

// ---- the scrap heap of broken bells: a great heap of sand and broken bronze (sherds of bell wall, their thickness lit, the old ones furred), a cracked bell
// sunk in its flank, pigs at its foot; over it the bell breaker's tripod with the drop weight hoisted over a condemned bell
const scrapHeapObj = () => mk(372, 268, (T, W, H) => { const yb = H - 1;
  K.scrapHeap(T, 236, yb, 262, 70, { seed: 14 });
  K.breaker(T, 86, yb, 230, { lift: 0.66, bell: 44 });
});

export const ITEMS = [
  { k: 'fob_lathe_house', title: 'The lathe house: a lean-to of oak framing and loam panels, the tuning lathe turned by a great hand wheel through bevel gears, an old bell clamped mouth up on it (verdigris run in streaks), the jib and its crab, a board of tuning forks', paint: latheHouse },
  { k: 'fob_core_oven', title: 'The core-drying oven: a long firebrick oven under an iron-plate roof, its doors hung on a rail (one rolled aside), a bogie of loam cores run half in, the flue, a basket of coke at the firing hole', paint: coreOvenObj },
  { k: 'fob_tower_frame', title: "The bell tower going up: the rubble stage with long-and-short quoins, the oak frame on it, scaffold lashed at its face, the gin pole hoisting a bell", paint: towerFrame },
  { k: 'fob_scrap_heap', title: 'The scrap heap of broken bells, built of its pieces: sherds of bell wall, broken-off crowns, dull pigs and clappers; the bell breaker tripod with its drop weight hoisted over a condemned bell', paint: scrapHeapObj },
];
