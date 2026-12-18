// The Gallery of Mirrors, LARGE builder: EXTRAS (23). ROSTER. Decals carry no outline and are transparent round their shape.
// decals, 9 (_extras_a, laid over the mirror and lacquer walls at irregular places; each its own cause):
//   ex_crack_run      wall 40x58  a stress crack run down a glass from its upper corner where the frame bound it, two branches, a split
//                                 where one side of the glass has dropped a pixel
//   ex_clamp_crack    wall 34x24  a branching crack from a notch at the glass's edge where a frame clip was screwed down too hard
//   ex_crack_hole     wall 38x38  a blow on the glass: an irregular pale patch where the silver was shaken off, a broken ring crack, uneven
//                                 radial cracks; no dark body
//   ex_foxing_bloom   wall 36x28  mercury foxing creeping in from a glass's corner: grey-brown blooms with dark hearts, densest at the corner
//   ex_silver_loss    wall 34x26  a patch where the silver has lifted off the back: the dark backing boards seen through clear glass, the
//                                 silver's curled rim lit along its lower edge, flakes
//   ex_dust_bloom     wall 46x18  dust settled on the lower glass in a soft grey drift, a finger drawn through it in an arc
//   ex_hand_smear     wall 22x34  a hand pressed to the glass and dragged down: a palm print and four finger trails in a greasy grey film
//   ex_sconce_soot    wall 28x46  the soot of a sconce's candles: one fan of smoke-black widening up from the candle places, its top in tongues
//   ex_water_stain    wall 30x50  a grey-brown blotch of old wet with a dark tide rim, an older rim inside, three straight runs from its foot
// trims, 6 (_extras_b): ex_door_frame (a silver-leaf architrave round a 42 x 72 opening with lugged corners, a frieze and cornice, a
//   mirror overdoor in a silver frame over it; frame only), ex_mirror_cornice (a cornice length with a frieze of mirror panels between
//   silver modillions, one cracked, one lost), ex_bead_moulding (a silver bead-and-reel length, tarnished, a section lost, its end
//   broken), ex_bevel_dado (bevelled mirror plates held by silver clips, one gone), ex_coping_end (the bridge coping's broken end with its iron
//   cramp), ex_lacquer_skirting (a lacquer skirting with a silver bead and a plinth block, boot-scuffed)
// columns and piers, 5 (_extras_c, floor): ex_mirror_pilaster (lacquer, an arched glass over a foxed square one), ex_lacquer_column
//   (silver rings at the turner's heights, one lost), ex_facet_column (an octagon cased in mirror plates of their own lengths, one gone),
//   ex_bridge_pier (ashlar, the broken arch springing from it), ex_empty_pedestal (its bust broken off: the socle's stump and the dowel)
// lights, 3 (_extras_d, flames): ex_mirror_sconce (wall, an arched mirror back with two arms, flames 73..74 over the floor),
//   ex_crystal_lantern (ceil, a glazed hall lantern on a lacquer rod, a candle inside, drops under it), ex_floor_candelabrum (floor,
//   five silver lights on a baluster stem and scrolled feet, flames 81..93 over the floor, one candle out)
import { ex, crackLine, blob, crackStar, stamp, rc, hl, vl, H, idx, lerp, vnoise, GL, MO, FX, DP, BK, CR, RB, DT, STL, SV, Z, E } from './_extras_kit.mjs';

// ---------------------------------------------------------------- cracks
const crackRun = (img) => {
  const main = [[38, 0], [33, 9], [29, 15], [26, 24], [20, 33], [17, 41], [12, 50], [9, 57]];
  crackLine(img, main, { seed: 4 });
  crackLine(img, [[29, 15], [22, 17], [14, 23], [8, 24]], { seed: 6 });
  crackLine(img, [[20, 33], [25, 40], [27, 49]], { seed: 7 });
  crackLine(img, [[33, 9], [37, 14]], { seed: 8 });
  // the glass beside the lower run has dropped a pixel: a second edge a step paler alongside it, the sliver between dark
  for (let Y = 36; Y < 52; Y++) { const t = (Y - 36) / 16, X = Math.round(lerp(18, 12, t)) - 2; img.px(X, Y, GL[2]); if (Y % 3) img.px(X - 1, Y, GL[4]); }
};
const clampCrack = (img) => {
  // the glass cracked where a frame clip was screwed down too hard: a notch chipped out of its edge at the clip, and from it long cracks
  // fanning into the plate, each curving its own way and dying out, a short spur off the longest
  stamp(img, ['.ab', 'acb', '.ab'], { a: GL[0], b: GL[6], c: DP[0] }, 31, 10);
  crackLine(img, [[31, 11], [24, 10], [15, 8], [7, 9], [1, 12]], { seed: 21 });                      // the main crack, sagging as it runs
  crackLine(img, [[22, 10], [17, 14], [12, 19], [9, 23]], { seed: 22 });                                // a branch off it, down
  crackLine(img, [[14, 17], [17, 21], [18, 23]], { seed: 23 });                                         // and a spur off that
  crackLine(img, [[31, 10], [29, 6], [30, 2]], { seed: 24 });                                           // a short one up the edge
  crackLine(img, [[9, 9], [6, 5], [5, 2]], { seed: 25 });
};
const crackHole = (img) => {
  // a blow on the glass: round where it struck, the silver shaken off the back in an irregular pale patch (the bare glass over the pale
  // plaster behind), a ring crack round it broken in places, and radial cracks of uneven lengths running out from the patch's edge
  const cx = 19, cy = 18, V = [6, 4.5, 7.5, 5, 6.5, 4, 7, 5.5, 5];
  const patch = (X, Y) => { const dx = X + 0.5 - cx, dy = Y + 0.5 - cy, a = (Math.atan2(dy, dx) / (Math.PI * 2) + 1) % 1 * 9, k = Math.floor(a), f = a - k;
    return Math.hypot(dx, dy) < V[k] * (1 - f) + V[(k + 1) % 9] * f + (vnoise(X / 2, Y / 2, 9) - 0.5) * 1.6; };
  for (let Y = 0; Y < 38; Y++) for (let X = 0; X < 38; X++) { if (!patch(X, Y)) continue; const edge = !patch(X - 1, Y) || !patch(X, Y + 1), lit = !patch(X + 1, Y) || !patch(X, Y - 1);
    img.px(X, Y, edge ? GL[2] : lit ? GL[4] : vnoise(X / 3, Y / 3, 10) > 0.6 ? GL[5] : GL[6]); }
  // the ring, broken where the glass held
  for (let a = 0; a < 360; a += 3) { if ((a > 40 && a < 95) || (a > 200 && a < 236)) continue; const r = 11 + Math.sin(a / 23) * 1.2, X = Math.round(cx + Math.cos(a * Math.PI / 180) * r), Y = Math.round(cy + Math.sin(a * Math.PI / 180) * r * 0.92); img.px(X, Y, GL[0]); }
  // radial cracks from the patch's edge, each its own length, a few running past the ring
  for (const [deg, r0, r1, sd] of [[-20, 7, 18, 1], [30, 6, 12, 2], [75, 7, 17, 3], [128, 5, 10, 4], [168, 7, 18, 5], [215, 5, 14, 6], [262, 7, 13, 7], [300, 6, 16, 8]]) {
    const a = deg * Math.PI / 180; crackLine(img, [[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a + 0.08) * (r0 + r1) / 2, cy + Math.sin(a + 0.08) * (r0 + r1) / 2], [cx + Math.cos(a - 0.05) * r1, cy + Math.sin(a - 0.05) * r1]].map(([x, y]) => [Math.round(x), Math.round(y)]), { seed: sd, litRate: 0.7 }); }
};
// ---------------------------------------------------------------- the silver failing
const foxBloom = (img) => {
  // blooms seeded toward the lower left corner (where the frame let the damp in), fewer and smaller as they reach out: each an irregular
  // blot of grey-brown with a darker heart, its upper-right edge a step paler where the silver is only thinning
  for (let k = 0; k < 30; k++) { const d = Math.pow(H(k, 1, 31), 1.5), a = H(k, 2, 31) * Math.PI * 0.5, cx = 3 + Math.cos(a) * d * 32, cy = 25 - Math.sin(a) * d * 22, r = 1.1 + (1 - d) * 2.8 * (0.5 + H(k, 3, 31) * 0.5);
    const m = blob(cx, cy, r + 0.6, r * 0.85 + 0.4, 50 + k, 0.9);
    for (let Y = Math.floor(cy - r - 2); Y <= cy + r + 2; Y++) for (let X = Math.floor(cx - r - 2); X <= cx + r + 2; X++) { if (X < 0 || Y < 0 || !m(X, Y)) continue; const dd = Math.hypot(X + 0.5 - cx, Y + 0.5 - cy);
      const c = dd < r * 0.45 ? FX[0] : (!m(X + 1, Y - 1) && r > 1.6) ? FX[2] : FX[1]; if (img.get(X, Y) === FX[0]) continue; img.px(X, Y, c); } }
};
const silverLoss = (img) => {
  // the loss: an eaten patch spreading in two lobes, the backing boards dark behind clear glass; its rim the silver's
  // own edge, thin and pale all round where it has curled up; flakes fallen just outside
  const m = (X, Y) => blob(19, 11, 13, 8.5, 44, 0.9)(X, Y) || blob(9, 18, 7, 5, 46, 0.8)(X, Y);
  for (let Y = 0; Y < 26; Y++) for (let X = 0; X < 34; X++) { if (!m(X, Y)) continue; const j = (X + 3) % 8; img.px(X, Y, j === 0 ? BK[0] : (H(X >> 1, Y >> 2, 3) > 0.78 ? BK[2] : BK[1])); }
  for (let Y = 0; Y < 26; Y++) for (let X = 0; X < 34; X++) { if (m(X, Y)) continue; if (m(X + 1, Y) || m(X - 1, Y) || m(X, Y + 1) || m(X, Y - 1)) img.px(X, Y, m(X - 1, Y + 1) && !m(X + 1, Y - 1) ? FX[2] : FX[3]); }
  for (const [X, Y] of [[3, 4], [31, 21], [29, 3], [1, 19], [8, 24]]) { img.px(X, Y, FX[3]); img.px(X + 1, Y, FX[2]); }
};
const dustBloom = (img) => {
  // a soft drift of dust, thickest low in its middle, ragged and thinning at every edge (no straight edge: it is laid anywhere on a glass)
  const m = (X, Y) => { const u = (X - 23) / 23, v = (Y - 10) / 7; return u * u * 1.1 + v * v + (vnoise(X / 4, Y / 3, 7) - 0.5) * 0.9 < 1; };
  for (let Y = 0; Y < 18; Y++) for (let X = 0; X < 46; X++) { if (!m(X, Y)) continue; const core = (X - 23) ** 2 / 300 + (Y - 12) ** 2 / 18 < 1, v = vnoise(X / 3.2, Y / 2.4, 9);
    const c = core ? (v > 0.5 ? FX[2] : FX[1]) : (v > 0.55 ? FX[1] : 0); if (c) img.px(X, Y, c); }
  // the finger's arc wiped through it, clean glass left (transparent) with a ridge of pushed dust along its lower lip
  for (let k = 0; k <= 28; k++) { const t = k / 28, X = Math.round(9 + t * 26), Y = Math.round(14 - t * 9 - Math.sin(t * Math.PI) * 2); for (const d of [0, 1]) img.px(X, Y + d, 0); if (img.a(X, Y + 2) || img.a(X, Y + 3)) img.px(X, Y + 2, FX[3]); }
};
const handSmear = (img) => {
  // a hand pressed flat, fingers up, then dragged down: four finger pads fanned at the top, the palm with its creases left dark, the thumb
  // out to the side, and the drag trails running down from the palm's heel, thinning out. A greasy grey film on the glass.
  const film = (X, Y, hi) => img.px(X, Y, hi ? FX[2] : FX[1]);
  for (const [x0, y0, len, lean] of [[3, 4, 6, -0.3], [7, 1, 8, -0.1], [11, 0, 8, 0.05], [15, 2, 7, 0.2]]) for (let j = 0; j < len; j++) for (let i = 0; i < 3; i++) { const X = x0 + i + Math.round((len - j) * lean); if (i === 2 && (j === 0 || j === len - 1)) continue; film(X, y0 + j, i === 1 && j < 3); }
  const palm = blob(11, 13, 6.5, 5, 3, 0.2);
  for (let Y = 7; Y < 20; Y++) for (let X = 2; X < 20; X++) { if (!palm(X, Y)) continue; const crease = Math.abs(Y - 12 - (X - 11) * 0.3) < 0.55 || (Math.abs(X - 9 + (Y - 13) * 0.4) < 0.5 && Y > 12); if (crease) { img.px(X, Y, 0); continue; } film(X, Y, vnoise(X / 2, Y / 2, 5) > 0.6); }
  for (const [X, Y] of [[18, 9], [19, 10], [18, 10], [19, 11], [20, 12], [19, 12]]) film(X, Y, false);
  for (const [x0, len] of [[6, 10], [9, 14], [12, 13], [15, 8]]) for (let j = 0; j < len; j++) { const Y = 18 + j, w = j < len * 0.5 ? 2 : 1; for (let i = 0; i < w; i++) img.px(x0 + i, Y, j > len - 3 ? FX[0] : FX[1]); }
};
const sconceSoot = (img) => {
  // the soot of a sconce's candles: a fan of smoke-black from a short smudge at the candle places (4 px wide), widening steadily upward,
  // darkest just above the flames and along its middle, its edges ragged and its top broken into tongues
  for (let Y = 0; Y < 46; Y++) { const v = (45 - Y) / 45, hw = 2.5 + v * 11, X0 = 14 + Math.sin(v * 3.2) * 1.5 * v;
    for (let X = Math.round(X0 - hw); X <= Math.round(X0 + hw); X++) { const e = Math.abs(X + 0.5 - X0) / hw; if (e > 0.72 && vnoise(X / 2, Y / 2.5, 4) > 0.5) continue;
      if (v > 0.7 && vnoise(X / 2.2, Y / 1.6, 8) + (v - 0.7) * 1.6 > 0.82) continue; if (v < 0.05 && e > 0.6) continue;
      img.px(X, Y, (v < 0.35 && e < 0.55) || (e < 0.2 && v < 0.6) ? DP[0] : e < 0.62 && v < 0.85 ? DP[1] : DP[2]); } }
};
const waterStain = (img) => {
  // a leak that sat on the wall: a blotch of grey-brown wet, paler in its middle where it dried last, its edge a dark tide rim where the
  // dirt was carried to and left; a second, older rim inside it on one side; three straight runs down from its foot, each its own length
  const BKr = E.bark, m = blob(15, 11, 13, 9, 81, 0.32), old = blob(14, 10, 9.5, 6.5, 84, 0.25);
  for (let Y = 0; Y < 26; Y++) for (let X = 0; X < 30; X++) { if (!m(X, Y)) continue; const rim = !m(X - 1, Y) || !m(X + 1, Y) || !m(X, Y - 1) || !m(X, Y + 1);
    const orim = old(X, Y) && (!old(X - 1, Y) || !old(X, Y + 1)) && X < 16, dd = Math.hypot((X - 16) / 9, (Y - 10) / 6);
    img.px(X, Y, rim ? BKr[1] : orim ? BKr[1] : dd < 0.7 ? BKr[3] : BKr[2]); }
  for (const [x0, len] of [[8, 13], [15, 24], [21, 8]]) { let y0 = 0; for (let Y = 25; Y >= 0; Y--) if (m(x0, Y)) { y0 = Y; break; }
    for (let j = 1; j <= len; j++) { img.px(x0, y0 + j, j > len - 2 ? BKr[1] : BKr[2]); if (j < 4) img.px(x0 + 1, y0 + j, BKr[2]); }
    img.px(x0, y0 + len + 1, BKr[1]); img.px(x0 + 1, y0 + len, BKr[1]); }
};

// the moon on a crack's lip kept under the decals' value ceiling: its brightest steps go down to the glass's pale grey
const cool = (img) => img.recolor((c) => (c === MO[0] || c === MO[1] || c === STL[3] ? GL[6] : c));

export const ITEMS = [
  ex('ex_crack_run', 'A stress crack run down a glass from its upper corner where the frame bound it: jagged, lit on its broken lip, two branches, and lower down the glass beside it dropped a pixel', 'wall', 40, 58, crackRun, { ol: false, after: cool }),
  ex('ex_clamp_crack', 'A crack running into the glass from a notch chipped out of its edge where a frame clip was screwed down too hard, sagging as it runs, branching and dying out', 'wall', 34, 24, clampCrack, { ol: false, after: cool }),
  ex('ex_crack_hole', 'A blow on the glass: an irregular pale patch where the silver was shaken off the back, a ring crack round it broken where the glass held, radial cracks of uneven lengths running out from it', 'wall', 38, 38, crackHole, { ol: false, after: cool }),
  ex('ex_foxing_bloom', 'Mercury foxing creeping in from a glass\u2019s corner: grey-brown blooms with dark hearts, larger and thicker toward the corner, thinning out across the glass', 'wall', 36, 28, foxBloom, { ol: false }),
  ex('ex_silver_loss', 'A patch where the silver has lifted off the back of the glass: the dark backing boards seen through, the silver\u2019s curled rim lit along its lower edge, loose flakes', 'wall', 34, 26, silverLoss, { ol: false }),
  ex('ex_dust_bloom', 'Dust settled on the lower glass in a soft grey drift with a ragged top, a finger drawn through it in an arc leaving clean glass and a ridge of dust', 'wall', 46, 18, dustBloom, { ol: false }),
  ex('ex_hand_smear', 'A hand pressed flat to the glass and dragged down: a palm print with its creases, four finger trails thinning out, a thumb mark, in a greasy grey film', 'wall', 22, 34, handSmear, { ol: false }),
  ex('ex_sconce_soot', 'Soot from a two-light sconce: two narrow plumes rising from the candle places and widening into one cloud, a cleaner gap between them', 'wall', 28, 46, sconceSoot, { ol: false }),
  ex('ex_water_stain', 'A leak that sat on the wall: a grey-brown blotch of old wet, paler where it dried last, a dark tide rim round it and an older rim inside on one side, three straight runs down from its foot', 'wall', 30, 50, waterStain, { ol: false }),
];
