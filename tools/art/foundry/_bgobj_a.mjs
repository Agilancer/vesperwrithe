// The Foundry's background landmarks, part A. ROSTER of the group (13; alpha, foot at the bottom centre, 100..420 wide, up to 360 tall; a step darker than
// anything he can touch: mean <= 65, p90 <= 110; light from the upper right; heat only where bronze is molten or a fire burns, flagged in `flames`):
//   fob_reverb_furnace   ~384 x 352  the reverberatory furnace with its stack: firebox, falling roof, buckstays and tie-rods, working doors on chains and
//                                    counterweights, tap hole and spout, the flue into a banded stack with a bell-lipped crown; split oak billets for fuel
//   fob_travelling_crane ~400 x 296  the travelling crane on its runway: two firebrick piers, corbels, the trussed oak bridge on end carriages, the crab and its
//                                    winch, a new bell coming up out of the pit in a chain sling
//   fob_casting_pit      ~384 x 330  a bell in its casting pit, in section: the brick-lined pit, the core on its hearth, the cope lifted off on an oak gantry's
//                                    crab, the far side half dug (a sand slope and a spade), the strickle board stood against the lining
//   fob_test_frame       ~300 x 232  a great bell hung dead in an oak test frame on a firebrick plinth, its headstock strapped up under the cap, a sprung test
//                                    hammer on the post, a profile gauge leaned on the plinth
//   fob_great_stack      ~200 x 360  the foundry's great stack: a panelled pedestal with the flue arches, the banded shaft, step irons, the corbelled crown
//                                    flaring like a bell's lip, a lightning rod, smoke drifting left (the one wind)
//   (part B) fob_lathe_house, fob_core_oven, fob_tower_frame, fob_scrap_heap; (part C) fob_loam_mill, fob_pattern_shop, fob_cooling_pit, fob_founders_arch
import * as K from './_bgobj_kit.mjs';
const { mk, at, cl, hash, pn, pf, FB, LO, SA, BZ, IR, OK, Dp, Fl, GZ, block, beam, post, strut, rod, bolt, strap, chainV, cord, firebrick, glazeRuns, sootFan, bell, cope,
  headstock, bellFrame, pier, archRing, hole, furnace, stack, plume, crab, craneBridge, runwayEnd, ladle, sandHeap, loam } = K;

// split oak billets stacked lengthwise (fuel for the firebox): each billet a long split stick, its split face lit, bark dark, ends squared
export function billets(T, x0, yb, w, rows = 4, o = {}) { const sd = o.seed ?? 3; for (let r = 0; r < rows; r++) { const y = yb - 4 - r * 4, inset = r * 3 + Math.floor(hash(r, 1, sd) * 3); let x = x0 + inset;
    while (x < x0 + w - inset - 6) { const L0 = 10 + Math.floor(hash(x, r, sd) * 12), xe = Math.min(x + L0, x0 + w - inset); for (let xx = x; xx < xe; xx++) { T.px(xx, y, at(OK, 3.2 - (xx === x ? 1 : 0))); T.px(xx, y + 1, at(OK, 2.4)); T.px(xx, y + 2, at(K.Bk, 2)); T.px(xx, y + 3, at(K.Bk, 1)); }
      T.px(xe - 1, y + 1, at(OK, 3.6)); x = xe + 1; } } }

// ---- the reverberatory furnace with its stack ----------------------------------------------------------------------------------------------------------
const reverbFurnace = () => mk(392, 356, (T, W, H) => { const yb = H - 1;
  const f = furnace(T, 18, yb, { L: 262, h: 88, fire: 74, hot: true, flue: 22, b: 2.3, seed: 57, doors: [18 + 74 + 32, 18 + 74 + 118] });
  stack(T, 330, yb, 300, { w: 38, b: 2.3, seed: 63, inlet: yb - 92, smoke: { len: 176, rise: 24, w: 9, w1: 34, bend: 1.3, tear: 0.55, lobe: 0.9, seed: 5 } });
  // fuel under the firebox and a rabble leaned on the end buckstay
  billets(T, 0, yb, 34, 4, { seed: 7 }); rod(T, 10, yb - 2, 22, yb - 96, { w: 2, b: 1.8 }); for (let i = 0; i < 6; i++) T.px(20 + i, yb - 97 + (i >> 1), at(IR, 2.4));
});

// ---- the travelling crane on its runway -----------------------------------------------------------------------------------------------------------------
const travellingCrane = () => mk(404, 300, (T, W, H) => { const yb = H - 1, by = yb - 268, bh = 11, ry = by + bh + 13;
  for (const [x0, x1, sd] of [[6, 30, 3], [374, 398, 9]]) pier(T, x0, x1, ry + 26, yb, { b: 2.2, seed: sd, imp: ry + 26, soot: (x, y) => cl(1 - (y - ry) / 60, 0, 1) * 0.5 });
  for (const x of [18, 386]) runwayEnd(T, x, ry, { b: 2.4 });
  // a bell, new from the pit, sand still on it, hung in a two-leg chain sling from the hook
  const r = craneBridge(T, 18, 386, by, { bh, b: 2.4, crab: 214, hookY: yb - 172, dip: 22, seed: 77, load: (T2, hx, hy) => {
    const top = hy + 26, g = bell(T2, hx, top + 74, 74, { kind: 'bronze', seed: 12, b: 1.9 }); K.chainV(T2, hx - 1, hy + 2, hy + 6);
    for (const s of [-1, 1]) K.cord(T2, hx, hy + 5, hx + s * 9, top - 8, { b: 2.2 });
    // sand and loam still burnt onto the bell's waist in patches
    for (let y = top; y < top + 74; y++) for (let x = hx - 48; x < hx + 48; x++) if (T2.a(x, y) && pf(x * 2, y * 2, 19) > 0.64 && y > top + 6) T2.px(x, y, at(LO, 2.6 + (x > hx + 10 ? 1 : 0))); } });
});

// ---- a bell in its casting pit, in section -----------------------------------------------------------------------------------------------------------
const castingPit = () => mk(388, 334, (T, W, H) => { const yb = H - 1, yF = yb - 60, cx = 186;
  // the banks in section: rammed sand and loam laid in uneven strata (lumps, a clay seam), the casting floor's trodden top with its lit edge; the pit lined
  // with firebrick rendered in loam on the left; on the right the pit half dug: loose sand slumped in at its angle of repose, a spade left in it
  const bank = (x0, x1, sd, slopeL, slopeR) => { for (let x = x0; x < x1; x++) { const top = yF + Math.round(pn(x, 0, 16, 1, sd) * 2) + Math.max(0, slopeL - (x - x0)) + Math.max(0, x - (x1 - slopeR)) * 1; for (let y = top; y < yb; y++) { const sy = y - yF + pn(x, 0, 64, 1, sd + 1) * 14 + pn(x, 0, 16, 1, sd + 2) * 5 + pn(x, y, 8, 8, sd + 6) * 2, st = Math.floor(sy / 13), pal = st % 3 === 1 ? SA : LO;
      let t = (st % 3 === 1 ? 2.1 : 2.5) + (sy % 13 < 1.2 && pn(x, st, 16, 1, 5) > 0.4 ? -0.7 : 0) + (pf(x * 2, y * 3, sd) - 0.5) * 1.1 - (y - top < 1 ? -1.6 : y - top < 3 ? -0.6 : 0); if (pn(x, y, 8, 4, sd + 4) > 0.82) t -= 0.8; T.px(x, y, at(y - top < 3 ? SA : pal, t)); } } };
  bank(0, 86, 3, 8, 0); bank(330, W, 8, 0, 8);
  firebrick(T, 86, yF + 2, 98, yb, { b: 2.2, seed: 5, ref: yb, lens: [10, 12] }); loam(T, 98, yF + 2, 102, yb - 12, { b: 3, seed: 4, crackArea: 99999 }); for (let x = 86; x < 102; x++) T.px(x, yF + 1, at(FB, 4));
  for (let x = 250; x < 340; x++) { const top = Math.round(yb - (x - 250) * 0.72 - pn(x, 0, 8, 1, 3) * 3); for (let y = top; y < yb; y++) { if (x >= 330 && y >= yF) continue; const d = y - top; T.px(x, y, at(SA, 2.4 + (d === 0 ? 1.2 : d === 1 ? 0.5 : 0) + (pn(x, y, 8, 4, 2) > 0.7 ? -0.6 : 0))); } }
  sandHeap(T, 364, yF, 60, 14, { seed: 4 });
  rod(T, 300, yb - 40, 312, yb - 82, { w: 2, b: 1.2, R: OK }); for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) if (j < 7 || (i > 0 && i < 5)) T.px(296 + i - (j >> 2), yb - 40 + j, at(IR, 2 + (i > 3 ? 1 : 0)));
  // a ladder down into the pit off the left bank
  for (const lx of [64, 76]) rod(T, lx + 10, yF - 22, lx + 30, yb, { w: 2, R: OK, b: 2.4 }); for (let k = 1; k < 9; k++) { const y = yF - 22 + k * 9.5, q = (y - (yF - 22)) / (yb - yF + 22); T.hline(Math.round(74 + q * 20), Math.round(86 + q * 20), Math.round(y), at(OK, 2.8)); }
  // the pit floor: a brick hearth under the core, its draught arch, the iron core plate
  block(T, cx - 48, yb - 12, cx + 48, yb, FB, 2, { lt: 1 }); for (let x = cx - 46; x < cx + 46; x += 12) T.vline(x, yb - 11, yb - 1, at(FB, 0.6)); hole(T, cx, yb - 6, 6, yb, Dp[0]);
  T.rect(cx - 50, yb - 14, 100, 2, at(IR, 2)); T.hline(cx - 50, cx + 49, yb - 14, at(IR, 3.2));
  // the core: brick dome under its loam coat, the spindle hole at its crown
  bell(T, cx, yb - 14, 74, { kind: 'core', seed: 8 }); T.rect(cx - 2, yb - 14 - 74, 4, 3, Dp[0]);
  // the strickle board stood against the lining: a plank cut to the bell's outer profile, its iron spindle beside it
  for (let y = yb - 92; y < yb; y++) { const t = (y - (yb - 92)) / 92, w = 5 + Math.round(K.bellF(t) * 14); for (let x = 103; x < 103 + w; x++) T.px(x, y, at(OK, 2.4 + (x === 103 + w - 1 ? 1.2 : x === 103 ? -1 : 0) + ((y * 7 + x) % 23 === 0 ? -0.8 : 0))); }
  T.vline(124, yb - 110, yb - 1, at(IR, 2.6)); T.vline(125, yb - 110, yb - 1, at(IR, 1.2));
  // the oak gantry: an A-trestle on each bank, the heavy beam across, the crab on it, the cope hung from the hook by chains to its ears
  const beamY = 26;
  for (const [ax, gy, sd] of [[48, yF, 1], [352, yF, 2]]) { strut(T, ax - 30, gy, ax - 3, beamY + 12, 8, { seed: sd, b: 2.2 }); strut(T, ax + 30, gy, ax + 3, beamY + 12, 8, { seed: sd + 3, b: 2.4 });
    beam(T, ax - 24, Math.round(gy - (gy - beamY) * 0.34), ax + 24, Math.round(gy - (gy - beamY) * 0.34) + 4, { b: 2.2, seed: sd + 5 }); block(T, ax - 34, gy - 3, ax + 34, gy, OK, 1.8); bolt(T, ax - 1, beamY + 14); }
  beam(T, 6, beamY, 382, beamY + 12, { b: 2.4, seed: 13 }); for (const x of [36, 348]) strap(T, x, beamY, beamY + 12, { w: 3 });
  const r = crab(T, cx + 3, beamY, { hookY: 116, b: 2.4 });
  const cTop = 136, g = cope(T, cx, cTop + 82, 76, { seed: 6, b: 2.8 });
  for (const s of [-1, 1]) cord(T, r.hookX, r.hookY + 2, cx + s * (g.hw(0.15) + 3), cTop + 8, { b: 2.2 });
});

// ---- a great bell hung dead in its test frame -------------------------------------------------------------------------------------------------------
const testFrame = () => mk(306, 236, (T, W, H) => { const yb = H - 1, yp = yb - 12, x0 = 40, x1 = 266, yCap = yp - 206, cx = 153;
  // the plinth and its three steps on the right
  block(T, 22, yp, 284, yb + 1, K.TB, 2.6, { lt: 1.2 }); for (let x = 22; x < 284; x += 21 + (x % 5)) T.vline(x, yp + 1, yb, at(K.TB, 1));
  for (let k = 0; k < 3; k++) block(T, 284 + k * 6, yp + 4 + k * 3, 302, yb + 1, FB, 2 - k * 0.2, { lt: 1 });
  bellFrame(T, x0, x1, yp, yCap, { plinth: false, b: 2.2, seed: 23 });
  // the headstock strapped up under the cap with stirrups; the bell's canons bolted into it
  beam(T, x0 + 14, yCap + 8, x1 - 14, yCap + 18, { b: 2.1, seed: 33 }); for (const x of [cx - 40, cx + 37]) { strap(T, x, yCap - 1, yCap + 20, { w: 3, b: 1.8 }); bolt(T, x, yCap - 3); }
  const g = bell(T, cx, yCap + 30 + 118, 118, { kind: 'bronze', seed: 15, b: 1.95, turned: true });
  for (const s of [-1, 1]) strap(T, Math.round(cx + s * 9) - 1, yCap + 17, yCap + 32, { w: 3, b: 1.6 });
  // the test hammer: an iron head on an ash arm sprung from the right post, its pull cord down to a cleat
  const px = x1 - 8, ay = yCap + 30 + 118 - 30; T.rect(px - 3, ay - 3, 6, 6, at(IR, 1.8)); bolt(T, px - 1, ay - 1);
  strut(T, px - 2, ay, cx + g.hw(0.86) + 10, ay + 10, 3, { b: 2.6, seed: 4 }); block(T, Math.round(cx + g.hw(0.86)) + 4, ay + 6, Math.round(cx + g.hw(0.86)) + 12, ay + 16, IR, 2.2, { lt: 1.4 });
  cord(T, px - 14, ay + 4, px - 16, yp - 24, { R: K.Rb, b: 2.4 }); T.rect(px - 18, yp - 26, 5, 3, at(OK, 2.6));
  // a profile gauge (a board cut to the bell's section) leaned on the plinth at the left
  for (let y = yp - 54; y < yp; y++) { const t = (y - (yp - 54)) / 54, w = 3 + Math.round(K.bellF(t) * 10); for (let x = 8; x < 8 + w; x++) T.px(x + Math.round((yp - y) * 0.12), y, at(OK, 2.3 + (x === 8 + w - 1 ? 1.2 : 0))); }
});

// ---- the great stack --------------------------------------------------------------------------------------------------------------------------------
// ROUND and tapering, in buff firebrick, on a square pedestal of the same brick (its own painter, `roundStack`, which par_sil_stack draws too)
const greatStack = () => mk(268, 360, (T, W, H) => { const yb = H - 1, cx = 190, pw = 70, ph = 70, py = yb - ph, BF = K.BF;
  // the pedestal: a plinth course, one recessed panel on its face, the flue arch the furnaces' flue comes in by (off to the left, where the furnace bank
  // stands), the iron cleaning door at the right, a cornice of bricks on edge
  block(T, cx - pw / 2 - 6, yb - 12, cx + pw / 2 + 6, yb, K.St, 2.2, { lt: 1.2 }); firebrick(T, cx - pw / 2, py + 8, cx + pw / 2, yb - 12, { b: 2.6, base: BF, seed: 31, ref: yb - 12, ch: 6, lens: [10, 12, 14] });
  { const px0 = cx - pw / 2 + 6, px1 = cx + pw / 2 - 6; for (let y = py + 16; y < yb - 18; y++) { T.px(px0, y, at(BF, 1)); T.px(px1 - 1, y, at(BF, 5)); } T.hline(px0, px1 - 1, py + 15, at(BF, 1)); T.hline(px0, px1 - 1, yb - 18, at(BF, 5)); K.shade(T, px0 + 1, py + 16, px1 - 1, py + 19, 1); }
  hole(T, cx - 12, yb - 40, 11, yb - 12, Dp[0]); archRing(T, cx - 12, yb - 40, 11, 5, { b: 2.4 }); K.ironDoor(T, cx + 14, yb - 34, 12, 16, { soot: false, b: 1.6 });
  block(T, cx - pw / 2 - 4, py, cx + pw / 2 + 4, py + 8, BF, 3, { lt: 1.4 }); for (let x = cx - pw / 2 - 4; x < cx + pw / 2 + 4; x += 3) T.px(x, py + 4, at(BF, 1.4));
  const s = K.roundStack(T, cx, py, 222, { r: 23, b: 3, seed: 67, smoke: { len: 168, rise: 30, w: 12, w1: 42, bend: 2.3, tear: 0.42, lobe: 1.3, seed: 3 } });
  // step irons up the right side of the shaft, at the pitch a man climbs
  for (let y = py - 16; y > s.cr + 6; y -= 11) { const r = s.rAt(y); T.px(Math.round(cx + r) - 1, y, at(IR, 3)); T.px(Math.round(cx + r), y, at(IR, 3)); T.px(Math.round(cx + r), y + 1, at(IR, 1.6)); }
  // the soot fan up the pedestal from the flue arch
  sootFan(T, cx - 12, yb - 50, 22, 24, { seed: 2 });
});

export const ITEMS = [
  { k: 'fob_reverb_furnace', title: 'The reverberatory furnace: firebox and fire door, a roof falling to the flue, buckstays and tie-rods, working doors on chains and counterweights, the tap hole, the flue into its banded stack (one door lifted on the bath: flames)', paint: reverbFurnace },
  { k: 'fob_travelling_crane', title: 'The travelling crane on its runway: firebrick piers and corbels, the trussed oak bridge on end carriages, the crab with drum, spur wheel and pinion, a new bell coming up in a chain sling', paint: travellingCrane },
  { k: 'fob_casting_pit', title: 'A bell in its casting pit, in section: the brick-lined pit, the core on its hearth, the cope lifted off on an oak gantry, the far side half dug, the strickle board stood by', paint: castingPit },
  { k: 'fob_test_frame', title: 'A great bell hung dead in an oak test frame: sills, posts, raking braces, the headstock strapped up under the cap, a sprung test hammer, a profile gauge', paint: testFrame },
  { k: 'fob_great_stack', title: "The foundry's great stack: a panelled pedestal with its flue arch and cleaning door, the round tapering shaft of buff firebrick in irregular iron hoops, step irons, the corbelled crown and cap, smoke drifting left and tearing", paint: greatStack },
];
