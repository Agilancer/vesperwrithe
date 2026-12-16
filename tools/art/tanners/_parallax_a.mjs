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
const { K, W, strip, lane, pwin, ember, at, hash, pn, St, Ls, Dp, Wd, Ir, Cp, Fc, DYE, rubble, terrace, tannery, house, flight, door, louvres, loftWall, stack, steam, hideFrame, gable, eave, vent, hoist, coping, quoins, skeinPole, post, beam } = P;

// 1: terraces stacked up the hill. The far hill (haze): roofs and stacks; terrace 2 (coping 134): houses and a loft with gaps of sky, a flight up its face;
// terrace 1 (coping 190): a tannery, a house, a dye house with its stack, a flight up from the lane; the lane: one tannery front with a 72 x 42 door against the
// weeping terrace wall, hide frames at its foot
export const terraces = strip(256, { moon: [446, 30, 9], clouds: [[58, 12, 4, 1.2], [84, 9, 9, 0.9]], stars: 34, starsY: 40 }, (ctx, H) => { const yb = H - 1, yT = 134, yM = 190;
  ctx.layer(0.8, (B) => { for (const [x0, w, h, r] of [[0, 60, 40, 14], [64, 44, 52, 0], [112, 80, 36, 22], [200, 50, 58, 16], [256, 70, 44, 0], [330, 46, 50, 14], [380, 90, 40, 26], [474, 40, 54, 0]]) { rubble(B, x0, yT - 4 - h, x0 + w, yT, { ref: yT, seed: x0 }); if (r) gable(B, x0 - 1, x0 + w + 1, yT - 4 - h, r, { fill: 'rubble', finial: false }); else K.eave(B, x0 - 3, x0 + w + 3, yT - 8 - h, 4); }
    for (const [x, h] of [[90, 40], [236, 54], [424, 46]]) stack(B, x, yT - 70, 10, h, { seed: x, band: 20 }); });
  ctx.layer(0.64, (B) => { terrace(B, 0, W, yT, H, { seed: 2, wstep: 46, wq: 0.3 });
    house(B, { x0: 6, w: 64, yb: yT, g: 62, u: 0, far: 2, door: [22, 'lintel'], wins: [[50, 'shutter']], roof: 'eave', seed: 4 });
    tannery(B, { x0: 96, w: 92, yb: yT, g: 62, lofts: [42], far: 2, door: [64, 'arch'], wins: [[22, 'dark']], roof: 'vent', seed: 5 });
    house(B, { x0: 214, w: 54, yb: yT, g: 62, u: 0, far: 2, wins: [[18, 'dark', 1]], door: [40, 'lintel'], roof: 'gable', rise: 16, gfill: 'rubble', seed: 6 });
    stack(B, 344, yT, 14, 104, { seed: 9, band: 26 }); B.L.push((T) => steam(T, 346, yT - 110, 66, { seed: 3, drift: 0.55, r0: 5, r1: 15, base: 3.2 }));
    tannery(B, { x0: 368, w: 100, yb: yT, g: 62, lofts: [44], far: 2, door: [26, 'lintel'], wins: [[76, 'dark']], hatch: 70, hoist: 1, roof: 'gable', rise: 22, seed: 7 });
  });
  ctx.layer(0.58, (B) => flight(B, 280, yM, 332, yT, { seed: 5, rise: 12, rh: 30, every: 2, shadow: false }));
  ctx.layer(0.46, (B) => { terrace(B, 0, W, yM, H, { seed: 4, wstep: 40, wq: 0.25, dyes: ['woad', 'madder', 'murrey', 'weld'] });
    tannery(B, { x0: 12, w: 104, yb: yM, g: 74, lofts: [54], far: 1, door: [30, 'lintel'], wins: [[80, 'shutter']], hatch: 78, hoist: 1, roof: 'gable', rise: 28, seed: 11 });
    house(B, { x0: 136, w: 66, yb: yM, g: 74, u: 0, far: 1, door: [44, 'arch'], wins: [[16, 'dark', 1]], roof: 'eave', seed: 12 });
    house(B, { x0: 356, w: 84, yb: yM, g: 74, u: 62, far: 1, wins: [[22, 'dark'], [62, 'dark', 0, 1], [22, 'shutter', 1, 1]], door: [62, 'lintel'], roof: 'gable', rise: 24, stack: [70, 36], render: [0, 84], seed: 13 });
  });
  ctx.layer(0.38, (B) => flight(B, 226, H - 1, 292, yM, { seed: 6, rise: 13, rh: 32, shadow: false }));
  ctx.layer(0.28, (B) => { tannery(B, { x0: 452, w: 112, yb, g: 92, lofts: [60], door: [36, 'lintel', 1], wins: [[90, 'dark', 1]], hatch: 86, hoist: 1, roof: 'eave', seed: 21 });
    hideFrame(B, 300, 364, yb - 96, yb, { seed: 4 }); hideFrame(B, 150, 208, yb - 88, yb, { seed: 7 }); });
  lane(ctx.T, 5, { seed: 3 }); });

export const ITEMS = [
  { k: 'par_terraces', title: 'Three terraces of tanneries stacked up the hill, retaining walls weeping dye, a flight up each terrace face', paint: terraces },
];
