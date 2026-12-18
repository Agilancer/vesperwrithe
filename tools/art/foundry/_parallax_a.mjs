// The Foundry parallax, part A. ROSTER of the group (22: 14 opaque strips, 8 silhouettes; 512 wide, seamless; no moon disc; one wind, plumes drift left;
// far doorways 56+; back walls mean <= 65, p90 <= 110; every strip its own construction, at most two of one unit per strip, at irregular x):
//  OPAQUE (bottom row and top-left opaque: r.par far layers and r.bands back walls)
//   par_casting_floor    256  the casting hall: three firebrick relieving arches of unequal span over loam-rendered panels, high louvred vents, the travelling
//                             crane across one bay lifting a cope off its core at the pit kerb, a strickle sweeping a second core, a doorway to the next hall
//   par_furnace_bank     240  the furnace bank: a sooted, glaze-run back wall under a smoke hood band, one furnace at work (a door cracked on a dull red bath),
//                             one cold and being relined (scaffold, new firebrick stacked, its doors off), their flues into a stack foot
//   par_test_frame       256  the test hall: tall dark lancets in plain firebrick, a great bell dead-hung in an oak frame, a lesser frame with two small bells,
//                             a stair and gallery to the striking platform
//   par_pattern_shop     224  (part B) the pattern shop: a boarded loft wall, racks of wooden bell patterns and strickle boards, a gallery on brackets, a ladder
//   par_tuning_shed      240  (part B) the tuning shed: a line shaft and belts, the vertical lathe with a bell mouth-up, the cutter on its slide, bells waiting on blocks
//   par_scrap_yard       224  (part B) the scrap yard under the night: bins of broken bells, a heap, the drop-weight bell breaker on its tripod, a wall of pigs
//   par_sand_store       208  (part C) the sand store: rammed-sand bays behind plank bin walls on posts, heaps, riddles hung, a barrow ramp
//   par_core_ovens       224  (part C) the core-drying ovens: a long firebrick oven front, iron doors on rails of three sizes, a bogie of cores, core irons racked
//   par_charging_stage   240  (part C) the charging stage: an oak deck on posts with its stair, pigs and scrap stacked on it, the furnaces' charging doors behind
//   par_belfry_works     256  (part D) a belfry under construction in the yard: a stone stage built, the oak frame going up, scaffold poles lashed, a gin pole
//   par_inscription_shop 208  (part D) the inscription shop: cast bronze panels on a timber grid, a long bench of wax letter moulds, borders and bands in relief
//   par_loam_mill        224  (part D) the loam mill: the pan with its two iron rollers, the bevel gearing off a line shaft, loam tubs, the straw-and-dung bin
//   par_far_hall         192  (part E) the far end of the casting hall: an arcade of dark bays in depth, a far crane, vents lit cold: the farthest interior layer
//   par_far_roofs        176  (part E) the farthest exterior: the night, cloud banks lit from behind, the works' roofs far off with lanterns and thin smoke
//  SILHOUETTES (alpha above an opaque foot; depth values far ~15 / mid ~23 / near ~30, cold rim on top and right edges)
//   par_sil_stack        224  MID  the great stack and a furnace stack over the furnace-house roofs, smoke drifting left
//   par_sil_gantry       208  NEAR the yard's oak gantry: A-trestles, the beam, the crab, a bell slung; moulding boxes stacked, a sheerlegs
//   par_sil_bell_gallows 192  (part B) NEAR bells of six sizes hung in a row on a long gallows frame of oak, each different (cracked, clapperless, new)
//   par_sil_castle       256  (part B) FAR Velscour's bell tower far off over the castle's roofs: the one castle
//   par_sil_smoke        240  (part C) MID smoke columns from stacks below the foot, one wind, breaking into puffs
//   par_sil_kiln         208  (part C) MID bell-shaped kilns (the annealing kilns): two of different size, their hovels and a lean-to
//   par_sil_trusses      192  (part D) NEAR an unroofed shed's king-post trusses over the wall plate, a few purlins left, a hoist
//   par_sil_vent_roofs   176  (part E) MID the casting halls' roofs: gable ends seen flat, louvred ridge lanterns of three kinds, a water tank
import * as P from './_parallax_kit.mjs';
const { K, W, room, floorBand, doorway, strickleCore, silStrip, TIER, silFoot, MS, at, cl, hash, hx, pn, pf, Dp, FB, LO, SA, BZ, IR, OK, Fs, GZ, Sk } = P;

// ---- 1 the casting hall ---------------------------------------------------------------------------------------------------------------------------------
const castingFloor = room(256, (c, H) => { const yf = H - 7, imp = 104;
  // the back wall: firebrick, smoke-greyed high up; three relieving arches of unequal span between piers; their infill rendered in loam
  c.layer(0.26, (B) => { K.firebrick(B, 0, 0, W, yf, { b: 2.5, seed: 11, ref: yf, grey: (x, y) => cl(1 - y / 40, 0, 1) * 0.8, soot: (x, y) => cl(1 - y / 50, 0, 1) * 0.5 });
    const bays = [[20, 196], [196, 420], [420, 532]];
    for (const [a, b2] of bays) { const cx = (a + b2) / 2, hw = (b2 - a) / 2 - 12, seg = hw > 90 ? 0.55 : 1, ins = K.hole({ px() {} }, cx, imp, hw, yf, null, { seg });
      B.clip((x, y) => ins(x, y) || ins(x + W, y) || ins(x - W, y), () => K.loam(B, cx - hw, imp - hw * seg, cx + hw, yf, { b: 2.6, seed: a, damp: 12, crackArea: 1400 })); K.archRing(B, cx, imp, hw, 9, { b: 2.6, seg, seed: a }); }
    for (const x of [20, 196, 420]) K.pier(B, x - 12, x + 12, imp, yf, { b: 2.5, seed: x, imp: imp - 2 });
    for (const [x, w, h] of [[66, 14, 26], [302, 18, 30], [470, 12, 22]]) K.vent(B, x, 14, w, h); });
  // the work: the crane across the middle bay lifting the cope off its core; a strickle sweeping a core in the left bay; a doorway in the right bay
  c.layer(0.14, (B) => { const by = 40; for (const x of [196, 420]) K.runwayEnd(B, x, by + 23, { b: 2.4 });
    K.craneBridge(B, 196, 420, by, { bh: 10, b: 2.4, crab: 316, hookY: 122, dip: 16, seed: 31, load: (T, hx2, hy) => { const g = K.cope(T, hx2, hy + 70, 52, { seed: 4, b: 2.6 }); for (const s of [-1, 1]) K.cord(T, hx2, hy, hx2 + s * (g.hw(0.15) + 3), hy + 20, { b: 2.2 }); } });
    K.bell(B, 313, yf - 6, 50, { kind: 'core', seed: 2 }); K.block(B, 252, yf - 12, 378, yf, FB, 2.2, { lt: 1.4 }); for (let x = 256; x < 376; x += 14 + (x % 5)) B.vline(x, yf - 11, yf - 1, at(FB, 0.8));
    strickleCore(B, 98, yf, 46, { seed: 6 }); K.sandHeap(B, 160, yf, 36, 9, { seed: 3 });
    doorway(B, 470, yf, { b: 2.4 }); });
  floorBand(c.T, yf, H, { seed: 3 });
});

// ---- 2 the furnace bank ---------------------------------------------------------------------------------------------------------------------------------
const furnaceBank = room(240, (c, H) => { const yf = H - 6;
  // the back wall: heavily sooted firebrick, glaze run down from the smoke hood's band; the hood's iron lip across the top
  c.layer(0.36, (B) => { K.firebrick(B, 0, 0, W, yf, { b: 2.4, seed: 21, ref: yf, toast: -0.2, jd: 0.6, soot: (x, y) => cl(1 - y / 120, 0, 1) * 0.9 + (pn(x, 0, 64, 1, 4) > 0.6 ? 0.2 : 0), glaze: (x, y) => (y < 34 ? 0 : y < 44 ? (pn(x, 0, 16, 1, 9) > 0.35 ? 0.9 : 0) : 0) });
    K.glazeRuns(B, 0, W, 44, { len: 46, dens: 0.4, seed: 5 }); for (let x = 0; x < W; x++) { for (let y = 26; y < 34; y++) B.px(x, y, at(IR, y === 26 ? 2.4 : y === 33 ? 0.6 : 1.4 - ((x % 64) === 0 ? 0.6 : 0))); if (x % 32 === 7) K.bolt(B, x, 29); } });
  // the smoke hoods: over the working furnace a firebrick hood whose sides sweep out in a concave flare, carried on iron hangers from the band, rising into its flue;
  // over the cold one a hood of riveted iron plate, its flue a plate pipe (the two built at different times)
  c.layer(0.24, (B) => { const yb = yf - 112, x0 = 6, x1 = 236, fx = 104, fw = 34, sl = (y) => { const q = (y - 34) / (yb - 34); return q < 0.35 ? 0 : ((q - 0.35) / 0.65) ** 2.2; },
      lx = (y) => Math.round(fx - (fx - x0) * sl(y)), rx = (y) => Math.round(fx + fw + (x1 - fx - fw) * sl(y));
    // its shadow on the wall (the light from the upper right: thrown down and left)
    const pts = []; for (let y = 34; y < yb + 3; y++) pts.push([lx(y) - 5, y + 4]); for (let y = yb + 2; y >= 34; y--) pts.push([lx(y), y]); K.shadowPoly(B, pts, 1.2);
    for (let y = 34; y < yb; y++) { const l = lx(y), r = rx(y), step = sl(y) !== sl(y - 1), under = sl(y) !== sl(y + 1);
      K.firebrick(B, l, y, r, y + 1, { b: 2.9, seed: 23, ref: yb, ch: 6, lens: [10, 12, 14], toast: 0.35, soot: () => 0.25 + cl((y - (yb - 30)) / 30, 0, 1) * 0.6, glaze: (x) => (pn(x, 0, 16, 1, 6) > 0.66 ? 0.6 : 0) });
      B.px(r - 1, y, at(FB, 5)); B.px(r - 2, y, at(FB, 4)); B.px(l, y, at(FB, 1)); }
    for (let x = x0 - 2; x < x1 + 2; x++) { B.px(x, yb, at(IR, 3)); B.px(x, yb + 1, at(IR, 1.6)); B.px(x, yb + 2, at(IR, 0.8)); }
    for (const hx2 of [22, 74, 168, 218]) { K.rod(B, hx2, 34, hx2 + (hx2 < fx ? 6 : -6), yb, { w: 2, b: 2.2 }); K.bolt(B, hx2 + (hx2 < fx ? 6 : -6), yb - 3); }
    const x2 = 262, x3 = 460, gx = 404, gw = 22, yb2 = yf - 98;
    for (let y = 34; y < yb2; y++) { const q = (y - 34) / (yb2 - 34), e = q < 0.55 ? 0 : (q - 0.55) / 0.45, l = Math.round(gx - (gx - x2) * e), r = Math.round(gx + gw + (x3 - gx - gw) * e);
      for (let x = l; x < r; x++) { const u = (x - l) / Math.max(1, r - l), seam = ((x - gx + 400) % 26 === 0) || ((y - 34) % 18 === 0); let t = 1.5 + (u > 0.8 ? 0.8 : u < 0.15 ? -0.4 : 0) + (seam ? -0.7 : 0); if (seam && ((x + y) & 3) === 0) t = 2.8; B.px(x, y, at(IR, t)); }
      if (r > l) B.px(r - 1, y, at(IR, 3.2)); }
    for (let x = x2 - 2; x < x3 + 2; x++) { B.px(x, yb2, at(IR, 3.4)); B.px(x, yb2 + 1, at(IR, 1.2)); } });
  c.layer(0.12, (B) => {
    const fa = K.furnace(B, 14, yf, { L: 206, h: 66, fire: 58, seed: 41, b: 2.4, flue: 0, doors: [14 + 58 + 24, 14 + 58 + 92] });
    // its first door cracked on the bath: a dull red-brown slit (no glow: the room's flames do the light)
    for (let y = yf - 30; y < yf - 27; y++) for (let x = 97; x < 119; x++) B.px(x, y, at(Fs, y === yf - 28 ? 3 : 2));
    const fb = K.furnace(B, 288, yf, { L: 168, h: 56, fire: 50, cold: true, seed: 47, b: 2.3, doors: [288 + 50 + 22] });
    // relining: scaffold poles lashed beside the cold furnace, a stack of new firebrick, its fire door taken off (a dark hole)
    for (const x of [276, 306]) K.post(B, x, yf - 110, x + 3, yf, { b: 2.4, seed: x }); K.beam(B, 270, yf - 84, 314, yf - 80, { b: 2.6 }); K.beam(B, 270, yf - 108, 314, yf - 104, { b: 2.6 });
    for (let k = 0; k < 4; k++) K.firebrick(B, 236 + k * 3, yf - 8 - (k + 1) * 6, 268 - k * 3, yf - 8 - k * 6, { b: 3.4, seed: 70 + k, ch: 6, lens: [9, 10], ref: yf - 8 });
    K.block(B, 228, yf - 8, 276, yf, OK, 2.2);
    // the flues out of both, under the floor of the hall, rising into the stack foot at the right
    K.stack(B, 488, yf, 300, { w: 40, b: 2.3, seed: 77, inlet: yf - 70 }); });
  floorBand(c.T, yf, H, { R: FB, b: 1.8, seed: 4 });
});

// ---- 3 the test hall ------------------------------------------------------------------------------------------------------------------------------------
const testHall = room(256, (c, H) => { const yf = H - 6;
  c.layer(0.3, (B) => { K.firebrick(B, 0, 0, W, yf, { b: 2.5, seed: 31, ref: yf, base: K.TB, lens: [20, 24, 28], soot: (x, y) => cl(1 - y / 70, 0, 1) * 0.4 });
    // tall lancets, deep in the wall, the night beyond held dark; their sills and dripstones
    for (const [cx, w, h, y0] of [[38, 14, 70, 40], [282, 16, 82, 30], [454, 12, 60, 50]]) { K.hole(B, cx, y0 + w, w / 2, y0 + h, (x, y) => at(Sk, (y - y0) / h < 0.5 ? 2 : 3), {}); for (let y = y0 + w; y < y0 + h; y++) B.px(Math.round(cx - w / 2), y, at(FB, 1.2)); for (let y = y0 + 4; y < y0 + h; y += 12) B.hline(Math.round(cx - w / 2), Math.round(cx + w / 2), y, at(IR, 1.6));
      K.archRing(B, cx, y0 + w, w / 2, 5, { b: 2.8 }); K.block(B, Math.round(cx - w / 2 - 3), y0 + h, Math.round(cx + w / 2 + 3), y0 + h + 4, FB, 3); } });
  c.layer(0.14, (B) => { const yCap = yf - 214;
    // the great frame and its bell
    K.block(B, 60, yf - 10, 264, yf, K.TB, 2.6, { lt: 1.2 }); K.bellFrame(B, 76, 248, yf - 10, yCap, { plinth: false, b: 2.2, seed: 9 });
    K.beam(B, 90, yCap + 8, 234, yCap + 18, { b: 2.1 }); for (const x of [122, 200]) K.strap(B, x, yCap - 1, yCap + 20, { w: 3 });
    K.bell(B, 162, yCap + 30 + 104, 104, { kind: 'bronze', seed: 5, b: 1.9 }); for (const s of [-1, 1]) K.strap(B, 162 + s * 8 - 1, yCap + 17, yCap + 32, { w: 3, b: 1.6 });
    // the lesser frame: two bells of different sizes on one stock, one old and furred
    const y2 = yf - 116; K.bellFrame(B, 330, 432, yf, y2, { plinth: false, b: 2.3, seed: 15, pw: 8 }); K.beam(B, 342, y2 + 8, 420, y2 + 15, { b: 2.2 });
    K.bell(B, 362, y2 + 22 + 40, 40, { kind: 'old', seed: 7, b: 2 }); K.bell(B, 400, y2 + 19 + 30, 30, { kind: 'bronze', seed: 9, b: 2.1 });
    // the stair up to the striking gallery (stringer and treads seen side-on) and the gallery on its brackets against the wall
    for (let k = 0; k < 9; k++) K.block(B, 268 + k * 6, yf - 8 - k * 8, 280 + k * 6, yf - 5 - k * 8, OK, 2.6); K.strut(B, 266, yf, 330, yf - 76, 4, { b: 2.2 });
    K.beam(B, 318, yf - 80, 334, yf - 74, { b: 2.4 }); });
  floorBand(c.T, yf, H, { R: K.TB, b: 2, seed: 7 });
});

// ---- silhouettes -----------------------------------------------------------------------------------------------------------------------------------------
// the great stack (the same design as fob_great_stack) and the furnace stack over the furnace-house roofs, smoke drifting left
const silStack = silStrip(224, (B, H) => { const yf = H - 10;
  // furnace-house roofs: two long roofs of unequal height with flat gable ends and ridge vents, a lean-to
  B.rect(0, yf - 46, 150, 60, MS); B.poly([[0, yf - 46], [75, yf - 70], [150, yf - 46]], MS); B.rect(60, yf - 80, 30, 12, MS); B.rect(56, yf - 82, 38, 3, IR[3]);
  B.rect(210, yf - 34, 230, 50, MS); B.poly([[210, yf - 34], [325, yf - 52], [440, yf - 34]], MS); for (const [x, w, h] of [[236, 12, 7], [301, 22, 10], [372, 9, 6]]) { B.rect(x, yf - 50 - h, w, h + 6, MS); B.rect(x - 2, yf - 52 - h, w + 4, 2, MS); }
  B.poly([[150, yf - 30], [210, yf - 22], [210, yf], [150, yf]], MS);
  // the great stack on its pedestal, the furnace stack lower and plainer
  B.rect(152, yf - 60, 56, 60, MS); K.roundStack(B, 180, yf - 60, 112, { r: 17, b: 2.4, seed: 5 });
  K.stack(B, 470, yf - 30, 110, { w: 22, b: 2.4, seed: 8 });
  silFoot(B, H, 12, { seed: 3 });
}, { pal: P.TIERS.stack, rim2: true, post: (T, H) => { const yf = H - 10;
  // the plumes, each its own: the great stack's broad and slow to bend, tearing early; the furnace stack's thin, laid over at once
  P.plumeSil(T, 180, yf - 172, { len: 190, rise: 18, w: 11, w1: 34, bend: 2.2, tear: 0.4, lobe: 1.3, seed: 4 }, P.TIERS.stack);
  P.plumeSil(T, 470, yf - 142, { len: 150, rise: 10, w: 7, w1: 20, bend: 1.2, tear: 0.6, lobe: 0.8, seed: 9 }, P.TIERS.stack); } });

// the yard's oak gantry (the same design as the casting pit's): A-trestles, the beam, the crab, a bell slung; moulding boxes stacked, a sheerlegs
const silGantry = silStrip(208, (B, H) => { const yf = H - 8, beamY = 30;
  for (const [ax, sd] of [[96, 1], [380, 2]]) { K.strut(B, ax - 30, yf, ax - 3, beamY + 12, 8, { seed: sd, b: 2.2 }); K.strut(B, ax + 30, yf, ax + 3, beamY + 12, 8, { seed: sd + 3, b: 2.4 }); K.beam(B, ax - 24, Math.round(yf - (yf - beamY) * 0.34), ax + 24, Math.round(yf - (yf - beamY) * 0.34) + 4, { b: 2.2 }); }
  K.beam(B, 58, beamY, 418, beamY + 12, { b: 2.4, seed: 13 }); const r = K.crab(B, 250, beamY, { hookY: 92, b: 2.4 });
  const g = K.bell(B, r.hookX, 168, 60, { kind: 'bronze', seed: 3 }); for (const s of [-1, 1]) K.cord(B, r.hookX, r.hookY + 2, r.hookX + s * 8, 104, {});
  // moulding boxes stacked: iron flasks with lugs, three high, each a different size
  for (const [x, y, w, h] of [[448, yf - 16, 46, 16], [452, yf - 30, 38, 14], [446, yf - 40, 30, 10]]) { K.block(B, x, y, x + w, y + h, IR, 2, { lt: 1.4 }); for (const lx of [x - 3, x + w]) B.rect(lx, y + 3, 3, 4, IR[2]); }
  // a sheerlegs over a pit at the left: two raking legs, a back guy, a block and its fall
  K.strut(B, 6, yf, 30, yf - 150, 5, { b: 2.2 }); K.strut(B, 50, yf, 32, yf - 150, 5, { b: 2.4 }); K.cord(B, 31, yf - 150, -60, yf, { b: 2 }); K.chainV(B, 31, yf - 146, yf - 40); B.rect(27, yf - 44, 8, 6, IR[2]);
  silFoot(B, H, 9, { seed: 6, amp: 2 });
}, { pal: P.TIERS.near2 });

export const ITEMS = [
  { k: 'par_casting_floor', title: 'The casting hall: three firebrick relieving arches of unequal span over loam-rendered panels, high louvred vents, the travelling crane lifting a cope off its core at the pit kerb, a strickle sweeping a second core, a doorway on', paint: castingFloor },
  { k: 'par_furnace_bank', title: 'The furnace bank: a sooted, glaze-run back wall under the smoke hood, one furnace at work (a door cracked on a dull bath), one cold and being relined with scaffold and new brick, the stack foot', paint: furnaceBank },
  { k: 'par_test_frame', title: 'The test hall: tall dark lancets in long toasted firebrick, a great bell dead-hung in an oak frame, a lesser frame with two small bells (one old), the stair to the striking gallery', paint: testHall },
  { k: 'par_sil_stack', title: 'Silhouette (mid): the great stack and a furnace stack over the furnace-house roofs and ridge vents, smoke drifting left', paint: silStack },
  { k: 'par_sil_gantry', title: "Silhouette (near): the yard's oak gantry on A-trestles with its crab and a slung bell, moulding boxes stacked, a sheerlegs", paint: silGantry },
];
