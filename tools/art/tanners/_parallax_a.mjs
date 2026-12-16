// Tanners' Steps parallax (PAR builder). ROSTER, 18 strips, 512 wide, seamless left-right (12 opaque, 6 silhouettes):
//  part A (opaque, open air)
//   par_terraces        256  three terraces of tanneries stacked up the hill, retaining walls weeping dye, a flight up each terrace face  - the district's signature
//   par_dyeworks        224  the Dye Works yard: open-fronted boiler houses with coppers glowing in brick settings, square stacks, steam     - the boss yard's far view
//   par_loft_row        256  a row of tall louvred drying lofts of unequal width and height, hoists and loading hatches, hides behind slats - the tanneries' tall voice
//   par_watch_house     240  the Lantern Watch house: tarred black planking, oxblood frames, a lantern tower, the great lantern on a crook  - the Watch's seat
//   par_bark_mill       200  the bark store (oak bark stacked in walls under a roof on posts) and the horse-mill shed with its runner stone   - the tan's source
//   par_skein_lane      224  skein poles strung across a lane between dye houses: batches of madder, woad, weld and undyed hanks             - colour, kept dull
//  part B (opaque)
//   par_hide_frames     200  a terrace edge lined with tall hide-stretching frames over its retaining wall, a flight up to it               - the stretched hides
//   par_lime_yard       176  a lime-pit yard behind a rubble wall: kerbs, pole-hooks, lime heaps, a lime kiln breathing steam              - the beamhouse
//   par_currier_lane    208  a stepped lane of curriers' and cordwainers' shop fronts (frames only), each on a higher step, signs at 96   - the trade street
//   par_culvert         192  the dye-waste culvert: arched outfalls in a retaining wall spilling dull dye into a channel, a stair beside it  - where it all runs out
//   par_dye_cellar      192  INTERIOR: a dye cellar's brick arcade, coppers and stone vats in its bays, steam-streaked vault              - indoor band
//   par_tannery_hall    224  INTERIOR: a tannery shed of posts and beams, hides over poles, pit kerbs, a louvred clerestory letting the moon in - indoor band
//  part C (silhouettes: alpha sky above an opaque foot)
//   par_sil_lofts       192  louvred lofts, ridge vents, hoist beams and square stacks against the sky
//   par_sil_castle      240  the terraces climbing the hill to the castle on its crag
//   par_sil_skeins      176  skein poles loaded with hanks over the rooftops
//   par_sil_lanterns    240  the Lantern Watch's tall lantern towers over the roofs, each great lantern a dim warm cage
//   par_sil_steam       208  boiler stacks under rolling banks of steam
//   par_sil_stairhill   224  a far hillside of stairs zig-zagging between terrace walls and roofs
import * as P from './_parallax_kit.mjs';
const { K, W, strip, lane, pwin, ember, at, hash, pn, St, Ls, Dp, Wd, Ir, Cp, Fc, Bk, Rb, Lm, DYE, rubble, terrace, tannery, house, flight, door, louvres, loftWall, stack, steam, hideFrame, hideHung, gable, eave, vent, hoist, coping, quoins, skeinPole, skeinRun, post, beam, brace, dyeHouse, watchHouse, crookLantern, barkStack, runner, heap, pitKerb, render, brick, brickArch, boiler } = P;

// 1: terraces stacked up the hill. The far hill (haze): roofs and stacks; terrace 2 (coping 134): houses and a loft with gaps of sky, a flight up its face;
// terrace 1 (coping 190): a tannery, a house, a dye house with its stack, a flight up from the lane; the lane: one tannery front with a 72 x 42 door against the
// weeping terrace wall, hide frames at its foot
export const terraces = strip(256, { moon: [446, 30, 9], clouds: [[58, 12, 4, 1.2], [84, 9, 9, 0.9]], stars: 34, starsY: 40 }, (ctx, H) => { const yb = H - 1, yT = 134, yM = 190;
  ctx.layer(0.8, (B) => { for (const [x0, w, h, r] of [[0, 60, 40, 14], [64, 44, 52, 0], [112, 80, 36, 22], [200, 50, 58, 16], [256, 70, 44, 0], [330, 46, 50, 14], [380, 90, 40, 26], [474, 40, 54, 0]]) { rubble(B, x0, yT - 4 - h, x0 + w, yT, { ref: yT, seed: x0 }); if (r) gable(B, x0 - 1, x0 + w + 1, yT - 4 - h, r, { fill: 'rubble', finial: false }); else K.eave(B, x0 - 3, x0 + w + 3, yT - 8 - h, 4); }
    for (const [x, h] of [[90, 40], [236, 54], [424, 46]]) stack(B, x, yT - 70, 10, h, { seed: x, band: 20 }); });
  ctx.layer(0.64, (B) => { terrace(B, 0, W, yT, H, { seed: 2, wstep: 46, wq: 0.3 });
    house(B, { x0: 6, w: 64, yb: yT, g: 62, u: 0, far: 2, door: [22, 'lintel'], wins: [[50, 'shutter']], roof: 'eave', seed: 4 });
    tannery(B, { x0: 96, w: 92, yb: yT, g: 62, lofts: [42], far: 2, door: [64, 'arch'], wins: [[22, 'dark']], roof: 'vent', seed: 5 });
    house(B, { x0: 214, w: 54, yb: yT, g: 62, u: 0, far: 2, wins: [[18, 'dark']], door: [40, 'lintel'], roof: 'gable', rise: 16, gfill: 'rubble', seed: 6 });
    stack(B, 344, yT, 14, 104, { seed: 9, band: 26 }); B.L.push((T) => steam(T, 346, yT - 110, 66, { seed: 3, drift: 0.55, r0: 5, r1: 15, base: 3.2 }));
    tannery(B, { x0: 368, w: 100, yb: yT, g: 62, lofts: [44], far: 2, door: [26, 'lintel'], wins: [[76, 'dark']], hatch: 70, hoist: 1, roof: 'gable', rise: 22, seed: 7 });
  });
  ctx.layer(0.58, (B) => flight(B, 280, yM, 332, yT, { seed: 5, rise: 12, rh: 30, every: 2, shadow: false }));
  ctx.layer(0.46, (B) => { terrace(B, 0, W, yM, H, { seed: 4, wstep: 40, wq: 0.25, dyes: ['woad', 'madder', 'murrey', 'weld'] });
    tannery(B, { x0: 12, w: 104, yb: yM, g: 74, lofts: [54], far: 1, door: [30, 'lintel'], wins: [[80, 'shutter']], hatch: 78, hoist: 1, roof: 'gable', rise: 28, seed: 11 });
    house(B, { x0: 136, w: 66, yb: yM, g: 74, u: 0, far: 1, door: [44, 'arch'], wins: [[16, 'dark']], roof: 'eave', seed: 12 });
    house(B, { x0: 356, w: 84, yb: yM, g: 74, u: 62, far: 1, wins: [[22, 'dark'], [62, 'dark', 0, 1], [22, 'shutter', 1, 1]], door: [62, 'lintel'], roof: 'gable', rise: 24, stack: [70, 36], render: [0, 84], seed: 13 });
  });
  ctx.layer(0.38, (B) => flight(B, 226, H - 1, 292, yM, { seed: 6, rise: 13, rh: 32, shadow: false }));
  ctx.layer(0.28, (B) => { tannery(B, { x0: 452, w: 112, yb, g: 92, lofts: [60], door: [36, 'lintel', 1], wins: [[90, 'dark', 1]], hatch: 86, hoist: 1, roof: 'eave', seed: 21 });
    hideFrame(B, 330, 394, yb - 96, yb, { seed: 4 }); hideFrame(B, 140, 198, yb - 88, yb, { seed: 7 }); });
  lane(ctx.T, 5, { seed: 3 }); });

// 2: the Dye Works yard: three square stacks under a bank of steam far off; a row of dye houses with splashed render and skein poles between them; two boiler
// houses near, open arcades each holding a copper in its brick setting (one firebox lit), louvred clerestories and ridge vents breathing steam, a gate between
export const dyeworks = strip(224, { clouds: [[70, 12, 6, 1.1]], stars: 26, starsY: 40 }, (ctx, H) => { const yb = H - 1;
  ctx.layer(0.74, (B) => { for (const [x, h, sd] of [[44, 150, 1], [238, 186, 2], [404, 160, 3]]) { stack(B, x, yb - 60, 20, h, { seed: sd, band: 34 }); steam(B, x + 2, yb - 60 - h - 6, 80, { seed: sd, drift: 0.6, r0: 7, r1: 22, base: 3.4 }); }
    for (const [x0, w, h] of [[0, 90, 70], [96, 120, 56], [270, 110, 76], [400, 112, 62]]) { rubble(B, x0, yb - h, x0 + w, yb, { ref: yb, seed: x0 }); eave(B, x0 - 3, x0 + w + 3, yb - h - 4, 4); } });
  ctx.layer(0.5, (B) => { for (const [x0, w, sd, dy] of [[-30, 120, 1, 'madder'], [150, 96, 2, 'woad'], [300, 130, 3, 'murrey']]) { house(B, { x0, w, yb, g: 80, u: 64, far: 1, wins: [[24, 'dark'], [w - 26, 'dark', sd === 2, 1]], door: [w >> 1, 'lintel'], roof: 'eave', render: [2, w - 2, dy], seed: sd + 20 }); }
    skeinRun(B, 92, 150, yb - 112, { dyes: ['madder', 'murrey'], seed: 2, len: 22 }); skeinRun(B, 248, 300, yb - 118, { dyes: ['woad', 'undyed'], seed: 3, len: 24 }); skeinRun(B, 432, 482, yb - 108, { dyes: ['weld'], seed: 4, len: 20 }); });
  ctx.layer(0.3, (B) => { dyeHouse(B, { x0: 8, w: 214, yb, h: 104, bays: [[40, 58, false], [106, 60, true], [172, 58, false]], stack: [196, 70, 20], seed: 5 });
    dyeHouse(B, { x0: 300, w: 176, yb, h: 96, bays: [[40, 58, false], [106, 60, false]], door: [150, 'arch'], splash: 'woad', seed: 7 });
    for (const px of [236, 280]) { rubble(B, px, yb - 96, px + 12, yb, { ref: yb, seed: px, base: 2.6 }); coping(B, px, px + 12, yb - 100, 4); } beam(B, 232, yb - 106, 296, yb - 100, { b: 1.8 }); });
  lane(ctx.T, 5, { seed: 9, dye: P.Cp[1] }); });

// 3: a row of tall louvred drying lofts: four of unequal width and height over rubble ground storeys, two with hoists over loading hatches, one with an outside
// flight to its loft door, hides glimpsed behind the slats; far lofts and ridge vents in the haze behind
export const loftRow = strip(256, { shift: 40, clouds: [[52, 10, 3, 1.2]], stars: 30, starsY: 36 }, (ctx, H) => { const yb = H - 1;
  ctx.layer(0.76, (B) => { for (const [x0, w, n, sd] of [[30, 80, 2, 1], [150, 100, 3, 2], [320, 70, 2, 3], [420, 96, 3, 4]]) tannery(B, { x0, w, yb: yb - 40, g: 50, lofts: Array(n).fill(40), far: 2, roof: sd & 1 ? 'vent' : 'gable', rise: 20, seed: sd + 40 }); });
  ctx.layer(0.42, (B) => { tannery(B, { x0: 0, w: 92, yb, g: 90, lofts: [56, 50], door: [30, 'lintel', 1], wins: [[72, 'shutter']], hatch: 46, hoist: -1, roof: 'gable', rise: 24, seed: 1 });
    tannery(B, { x0: 108, w: 132, yb, g: 90, lofts: [54, 50, 46], door: [94, 'arch'], wins: [[30, 'dark', 1]], roof: 'vent', seed: 2 });
    tannery(B, { x0: 262, w: 84, yb, g: 92, lofts: [64], door: [42, 'loft'], hatch: 42, hoist: 1, roof: 'gable', rise: 30, seed: 3 });
    tannery(B, { x0: 376, w: 126, yb, g: 90, lofts: [58, 52], door: [32, 'lintel'], wins: [[98, 'dark']], hatch: 96, hoist: 1, roof: 'vent', vx: 0.35, seed: 4 }); });
  ctx.layer(0.36, (B) => { flight(B, 360, yb, 376 - 4, yb - 96, { rise: 16, seed: 7, rh: 34, every: 2 }); beam(B, 330, yb - 100, 378, yb - 95, { b: 1.8 }); for (const px of [330]) post(B, px, yb - 100, px + 4, yb, { b: 1.6 }); });
  lane(ctx.T, 5, { seed: 4 }); });

// 4: the Lantern Watch house: two storeys of tarred black planking with oxblood frames and studded rails, a lantern tower on the roof with its great lantern lit
// in the cage, the crook lantern over the door; rubble houses each side, a flight up to the terrace behind; far off, another Watch tower's lantern
export const watchRow = strip(240, { clouds: [[60, 12, 7, 1.1]], stars: 30, starsY: 40 }, (ctx, H) => { const yb = H - 1, yT = 150;
  ctx.layer(0.74, (B) => { terrace(B, 0, W, yT, H, { seed: 3, wstep: 52 }); for (const [x0, w, sd] of [[10, 70, 1], [100, 84, 2], [330, 60, 3], [420, 76, 4]]) house(B, { x0, w, yb: yT, g: 60, u: 0, far: 2, wins: [[w >> 1, 'dark', sd === 2]], roof: 'gable', rise: 18, seed: sd + 60 });
    watchHouse(B, { x0: 214, w: 70, yb: yT, g: 62, u: 0, far: 1, tower: [18, 34, 48], roof: 'eave', seed: 8 }); });
  ctx.layer(0.46, (B) => { house(B, { x0: -20, w: 120, yb, g: 92, u: 80, wins: [[30, 'dark'], [90, 'shutter'], [60, 'dark', 0, 1]], door: [64, 'arch', 1], roof: 'gable', rise: 26, stack: [100, 30], seed: 21 });
    house(B, { x0: 360, w: 96, yb, g: 92, u: 0, door: [30, 'lintel'], wins: [[72, 'dark']], roof: 'eave', seed: 22 }); });
  ctx.layer(0.4, (B) => flight(B, 456, yb, 512, yT, { rise: 14, seed: 4, rh: 34, every: 2 }));
  ctx.layer(0.28, (B) => { watchHouse(B, { x0: 140, w: 176, yb, g: 92, u: 80, door: 66, wins: [[132, true, 0], [30, false, 1], [88, false, 1], [146, false, 1]], tower: [104, 44, 46], trise: 10, roof: 'eave', seed: 9 });
    const px = 342; post(B, px, yb - 104, px + 5, yb, { R: Ir, b: 1.8 }); crookLantern(B, px + 2, yb - 92, { side: 1, reach: 14, dim: true, flames: false }); });
  lane(ctx.T, 5, { seed: 6 }); });

// 5: the bark store and the mill: a long open shed on oak posts holding walls of stacked oak bark under its eave; the horse-mill shed with its runner stone in the
// stone trough ring, the upright shaft to the roof beam and the sweep arm out to the left; spent tan heaped by the wall; drying lofts in the haze behind
export const barkMill = strip(200, { shift: 50, clouds: [[56, 10, 5, 1.1]], stars: 24, starsY: 36 }, (ctx, H) => { const yb = H - 1;
  ctx.layer(0.76, (B) => { for (const [x0, w, n, sd] of [[0, 96, 1, 1], [120, 70, 2, 2], [250, 110, 1, 3], [400, 90, 2, 4]]) tannery(B, { x0, w, yb: yb - 30, g: 46, lofts: Array(n).fill(38), far: 2, roof: sd & 1 ? 'gable' : 'vent', rise: 18, seed: sd + 70 }); });
  ctx.layer(0.42, (B) => { const x0 = 4, x1 = 276; rubble(B, x0, yb - 96, x1, yb, { ref: yb, seed: 5, base: 1.3 }); for (const [a, b, sd] of [[x0 + 8, 86, 1], [96, 178, 2], [190, 268, 3]]) barkStack(B, a, yb - 70 + sd * 5, b, yb, { seed: sd });
    for (const px of [x0, 90, 182, x1 - 6]) post(B, px, yb - 96, px + 6, yb, { b: 1.6, seed: px }); beam(B, x0 - 4, yb - 102, x1 + 4, yb - 96, { b: 1.8 }); eave(B, x0 - 8, x1 + 8, yb - 108, 6); });
  ctx.layer(0.32, (B) => { const m0 = 322, m1 = 494, mc = 420; for (const px of [m0, m1 - 6]) post(B, px, yb - 112, px + 6, yb, { b: 1.6, seed: px }); beam(B, m0 - 4, yb - 118, m1 + 4, yb - 112, { b: 1.8 }); eave(B, m0 - 8, m1 + 8, yb - 124, 6);
    for (const [a, c] of [[m0 + 6, m0 + 26], [m1 - 6, m1 - 26]]) brace(B, a, yb - 90, c, yb - 112);
    post(B, mc - 3, yb - 112, mc + 3, yb - 8, { b: 1.9 }); runner(B, mc + 2, yb - 36, 27); pitKerb(B, mc - 56, mc + 60, yb, 12); beam(B, 286, yb - 64, mc - 3, yb - 58, { b: 2 }); T_swingle(B, 290, yb - 58);
    heap(B, 268, yb, 40, 16, { R: Bk, b: 2.2, seed: 3 }); });
  ctx.layer(0.26, (B) => { heap(B, 40, yb, 60, 14, { R: Bk, b: 2, seed: 5 }); K_cart(B, 120, yb); });
  lane(ctx.T, 4, { seed: 7 }); });
const K_cart = (B, x, yb) => { beam(B, x, yb - 30, x + 64, yb - 24, { b: 1.8 }); barkStack(B, x + 2, yb - 48, x + 62, yb - 30, { seed: 9 }); for (const px of [x, x + 60]) post(B, px, yb - 44, px + 3, yb - 24, { b: 1.8 }); beam(B, x + 64, yb - 28, x + 96, yb - 25, { b: 1.6 }); const cx = x + 30, cy = yb - 13; for (let yy = -13; yy <= 13; yy++) for (let xx = -13; xx <= 13; xx++) { const d = Math.hypot(xx, yy); if (d > 13) continue; const c = ( d > 11.5 ? Ir[xx - yy > 4 ? 3 : 2] : d > 9.5 ? at(Wd, 1.6 + (xx - yy > 4 ? 0.8 : 0)) : d < 2.5 ? Ir[2] : (Math.abs(xx) < 1 || Math.abs(yy) < 1 || Math.abs(xx - yy) < 1 || Math.abs(xx + yy) < 1) ? at(Wd, 1.8) : 0); if (c) B.px(cx + xx, cy + yy, c); } B.px(cx, cy, Dp[0]); };
const T_swingle = (B, x, y) => { B.vline(x, y, y + 10, Ir[2]); B.rect(x - 6, y + 10, 13, 3, at(Wd, 1.8)); B.hline(x - 6, x + 6, y + 10, Wd[3]); B.vline(x - 6, y + 13, y + 20, Ir[2]); B.vline(x + 6, y + 13, y + 22, Ir[2]); };

// 6: the skein lane: dye houses of dark lime-wash and rubble down a lane, the dye run down their fronts from the skeins, iron brackets carrying poles across the gaps and along the fronts at 100..150, every
// pole loaded with a batch of hanks (madder, woad, weld, murrey, undyed: dull); far poles and roofs in the haze
export const skeinLane = strip(224, { shift: 60, clouds: [[64, 12, 2, 1.1]], stars: 28, starsY: 40 }, (ctx, H) => { const yb = H - 1;
  ctx.layer(0.74, (B) => { for (const [x0, w, sd] of [[0, 110, 1], [130, 90, 2], [240, 130, 3], [390, 110, 4]]) { house(B, { x0, w, yb: yb - 20, g: 70, u: 50, far: 2, roof: sd & 1 ? 'eave' : 'gable', rise: 22, seed: sd + 80 }); }
    for (const [a, b, y, d] of [[100, 140, 110, ['madder']], [210, 250, 104, ['woad']], [360, 400, 112, ['weld']]]) skeinRun(B, a, b, y, { dyes: d, len: 18, seed: a }); });
  // the dye runs down the fronts under the upper poles: each skein drips its own colour down the wash (or the rubble) for 30..70 px
  const UP = [[10, 126, yb - 186, ['weld']], [190, 286, yb - 182, ['madder', 'woad']], [352, 476, yb - 186, ['woad', 'undyed']]], runs = (a, b, y, d, x0, k0) => { const R = []; for (let x = a + 6, k = k0; x < b - 6; x += 9 + Math.floor(hash(k, 1, 77) * 10), k++) if (hash(k, 2, 77) > 0.3) R.push([x - x0, y + 26, 30 + Math.floor(hash(k, 3, 77) * 40), d[k % d.length]]); return R; };
  ctx.layer(0.2, (B) => { house(B, { x0: 0, w: 136, yb, g: 92, u: 82, wins: [[28, 'dark'], [108, 'dark'], [28, 'shutter', 0, 1], [108, 'dark', 0, 1]], door: [68, 'lintel', 1], roof: 'eave', wash: [0, 136, runs(...UP[0], 0, 1)], seed: 31 });
    house(B, { x0: 176, w: 120, yb, g: 92, u: 80, wins: [[24, 'dark'], [24, 'dark', 1, 1], [96, 'shutter', 0, 1]], door: [84, 'arch'], roof: 'gable', rise: 28, stack: [20, 30], seed: 32 });
    for (const [rx, , l, d] of runs(...UP[1], 0, 20)) K.drip(B, rx, UP[1][2] + 26, l, d, 32);
    house(B, { x0: 340, w: 150, yb, g: 92, u: 82, wins: [[120, 'dark'], [30, 'dark', 0, 1], [76, 'dark', 1, 1], [122, 'shutter', 0, 1]], door: [36, 'lintel'], roof: 'eave', wash: [0, 150, runs(...UP[2], 340, 40)], seed: 33 }); });
  ctx.layer(0.14, (B) => { skeinRun(B, 134, 178, yb - 108, { dyes: ['madder', 'murrey'], seed: 1, len: 24 }); skeinRun(B, 134, 178, yb - 146, { dyes: ['undyed'], seed: 5, len: 22 });
    skeinRun(B, 294, 342, yb - 112, { dyes: ['woad'], seed: 2, len: 26 }); skeinRun(B, 294, 342, yb - 150, { dyes: ['weld', 'undyed'], seed: 6, len: 20 });
    skeinRun(B, 488, 512 + 2, yb - 110, { dyes: ['murrey', 'madder'], seed: 3, len: 24 });
    for (const [a, b, y, d] of UP) skeinRun(B, a, b, y, { dyes: d, seed: a, len: 20 }); });
  lane(ctx.T, 5, { seed: 8, dye: P.Gl[1] }); });

export const ITEMS = [
  { k: 'par_terraces', title: 'Three terraces of tanneries stacked up the hill, retaining walls weeping dye, a flight up each terrace face', paint: terraces },
  { k: 'par_dyeworks', title: 'The Dye Works yard: open-fronted boiler houses with coppers in brick settings, square stacks under steam', paint: dyeworks },
  { k: 'par_loft_row', title: 'A row of tall louvred drying lofts with hoists, loading hatches and an outside flight, hides behind the slats', paint: loftRow },
  { k: 'par_watch_house', title: 'The Lantern Watch house: tarred planking, oxblood frames, a lantern tower and the great lantern on a crook', paint: watchRow },
  { k: 'par_bark_mill', title: 'The bark store of stacked oak bark under a shed and the horse-mill with its runner stone and sweep arm', paint: barkMill },
  { k: 'par_skein_lane', title: 'Skein poles across a lane of dye houses, batches of dull madder, woad, weld and undyed hanks', paint: skeinLane },
];
