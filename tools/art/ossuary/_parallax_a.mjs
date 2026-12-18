// Ossuary Catacombs parallax, part A. ROSTER of the group (22: 14 opaque strips, 8 silhouettes; all 512 wide and seamless; UNDERGROUND: no sky, no moon disc; the
// far layers are deeper galleries, the only moonlight the thin shafts under a lucernarium's mouth; gallery mouths 60..88 tall, never under 56):
//  OPAQUE (vault at the top, floor at the foot: r.par far layers and r.bands back walls)
//   par_loculi_gallery   256  the long gallery: six tiers of loculi (tiles, slabs, broken open) in pick-tooled tufa, two cross-gallery mouths with deeper tiers inside
//   par_crossing         256  a crossing of four galleries faced in laced masonry (tufelli and brick): two great mouths in brick rings, arcosolia at the turnings
//   par_bone_nave        256  the monks' bone chapel nave: bone-clad piers banded with skulls, round arches of radial long bones, garlands, a chandelier in each bay
//   par_arms_wall        240  the skull-and-bone wall: bone-end courses banded with skull rows, the castle's ARMS in bone with the BELL at its heart, vertebra swags
//   par_fresco_gallery   224  the painted gallery: plaster over tufa, vines and doves in red-ochre frames, faded and flaking to the rock, arcosolia between
//   par_lamp_corridor    192  a lamp-lit corridor: rows of small soot-black lamp niches, a few lamps still burning at the wick, soot licks over each
//   par_collapsed        224  a collapsed gallery: the vault fallen in, blocks and rubble cones, broken loculi gaping, a last shoring frame, the rock face raw
//   par_flooded          224  the flooded gallery: still water under the loculi, the Aqueduct's arched culvert and its iron grate, a seep line, level reflections
//   par_ossuary_store    240  the ossuary store: shelves cut in the tufa stacked with lidded limestone bone-boxes, some lids off, a sexton's ladder
//   par_stair_gallery    256  a stair gallery cut down through the tufa: one long flight cut slantwise up the wall to an upper gallery's mouth, loculi clear of the cut, a lucernarium above
//   par_pilgrim_chapel   240  the pilgrims' chapel: limewashed over its red tuff, a red dado, a rock-cut apse with its altar slab, names and crosses, ex-votos, lamps
//   par_shored_gallery   224  a gallery timbered from vault to floor with poling boards: two cap-beam frames, a raking shore, a crib under a post, a lamp hook
//   par_bone_rows        208  the deep end's charnel shelving: four tiers of bone ends under skull rows on bone shelves, long-bone pilasters, garland panels
//   par_deep_galleries   256  the farthest layer: galleries opening on galleries in the dark, tier behind tier
//  SILHOUETTES (alpha above an opaque foot: laid over a farther strip)
//   par_sil_lucernarium  256  a lucernarium shaft: the vault with its mouth cut up through it, the moon as a thinning lit dither with dust, rock spurs (beds, lit faces)
//   par_sil_arches       224  arches receding into black: transverse arches of a gallery in three ranks, each a step farther
//   par_sil_chandeliers  224  bone chandeliers hanging in a far vault: the vault ribs, the chains, the chandeliers' arms and cups, a dim wick or two
//   par_sil_bellcote     240  a chapel front carved in relief in a cliff of rock: pilasters, pediment, door, lamp niches, the bell-cote on the pediment, rock over it
//   par_sil_skull_piles  192  far ossuary niches, no two alike: a pile with bone-end courses, a bone stack, an empty one, a slumped heap, tiers, one walled up
//   par_sil_crypt        256  a far crypt: squat columns with cushion capitals carrying groin vaults, two ranks deep
//   par_sil_pillars      240  tufa pillars left standing in a quarried hall: waisted rock piers under the ragged roof, a rubble bank
//   par_sil_grate        240  a high grate letting the moon in: a bedded cliff with a round-headed barred opening, the light a thinning dither to the rubble
// Part A: the first five opaque strips.
import * as P from './_parallax_kit.mjs';
const { K, W, room, floor, vaultBand, deepGallery, at, hash, hx, pn, TU, BN, BW, PL, Dp, Mi, Rb, Cp, Wd, Ir, Ru } = P;

// 1: the long gallery of loculi
const loculiGallery = room(256, (c, H) => { const yf = H - 10;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 11, ref: yf, damp: 10 }); vaultBand(B, 20);
    K.mouth(B, 150, yf, 62, 92, { kind: 'segment', deep: deepGallery({ seed: 21, far: true, farX: 4 }) }); K.mouth(B, 404, yf, 54, 84, { kind: 'flat', deep: deepGallery({ seed: 22 }) });
    for (const [x0, x1] of [[184, 374], [434, 630]]) K.loculi(B, x0 + 4, x1 - 4, 30, yf - 6, { h: 18, gap: 5, seed: x0 + 3, wmin: 40, wmax: 60, sep: 9, open: 0.32, v: -0.5 });
    K.loculi(B, 122, 180, 30, yf - 104, { h: 18, gap: 5, seed: 71, wmin: 44, wmax: 52, child: 0, open: 0.32, v: -0.5 });
    floor(B, yf, H); });
});
// 2: a crossing of four galleries (MIDDLE): where four galleries met the tufa was weak, so the diggers faced the crossing in LACED MASONRY (courses of small squared tufa
// blocks between bands of brick); two great mouths into the cross galleries, each turned in a ring of brick voussoirs; arcosolia at the turnings (the peacocks over a
// strigil front; an orant over a painted one); lamp niches at the piers
const crossing = room(256, (c, H) => { const yf = H - 10, R = P.RCR;
  c.layer(0, (B) => { P.listatum(B, 0, 0, W, yf, { seed: 13, ref: yf }); P.vaultOf(B, 24, R, { b: 2, seed: 83 });
    for (const cx of [128, 384]) { K.mouth(B, cx, yf, 76, 116, { kind: 'round', deep: deepGallery({ seed: cx, far: true, farKind: 'round' }) }); P.ring(B, cx, yf - 116 + 38, 39, 47, P.RBK, 3, cx); }
    for (const [x, y, l] of [[-30, 96, true], [30, 96, false], [226, 84, false], [286, 84, true]]) K.lampNiche(B, x, y, { w: 10, h: 13, lamp: true, lit: l, sh: 16, R, b: 3 });
    K.arcosolium(B, 256, yf, 70, 104, { seed: 4, lun: 'peacocks', arch: 'round', front: 'strigil', R, b: 3 }); K.arcosolium(B, 0, yf, 66, 98, { seed: 7, lun: 'orant', arch: 'segment', front: 'painted', R, b: 3 });
    P.floorOf(B, yf, H, R, { b: 3 }); });
});
// the lit patch where a shaft lands on the floor: the top rows of the floor lifted a step, dithered at its ends (haze)
const pool = (B, cx, yf, w) => { for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { const e = Math.abs(x + 0.5 - cx) / (w / 2); if (e > 0.6 && P.bayer(x, yf) > (1 - e) * 2.2) continue; for (let y = yf; y < yf + 2; y++) { const c = B.get(x, y); B.px(x, y, y === yf ? K.Mb[3] : K.lit(c, 1)); } } };
// 3: the bone chapel's nave: an arcade of bone-clad piers and arches of radial long bones, a chandelier hung in every bay; beyond, the aisle wall opens into SIDE
// CHAPELS (46 wide): an altar with its cross of bones, a skull pyramid, a blind recess with an ossuary, an altar with its lamp. One skull frieze under the vault.
const boneNave = room(256, (c, H) => { const yf = H - 8, cap = 132, r = 48, inArch = (x, y) => { const dx = Math.abs((((x % 128) + 128) % 128) + 0.5 - 64); return dx < r && (y >= cap || dx * dx + (cap - y) ** 2 < r * r) && y < yf; };
  c.layer(0.62, (B) => { K.boneCourses(B, 0, 0, W, H, { seed: 51, ref: yf, period: W, v: -1 });
    [64, 192, 320, 448].forEach((x, i) => { const ys = 142, hw = 23; K.cut(B, K.archHole(x, ys, hw, yf - 6), x - hw - 1, ys - hw - 1, x + hw + 1, yf - 6, { R: BW, b: 4, fill: (xx, y) => at(BW, y > yf - 12 ? 2 : 1) });
      K.boneStack(B, x - hw - 2, yf - 9, x + hw + 2, yf - 4, { th: 5, bl: 12, R: BW, v: -0.6 });
      if (i === 0 || i === 3) { for (let y = yf - 30; y < yf - 9; y++) for (let xx = x - 14; xx < x + 14; xx++) B.px(xx, y, at(K.OS, 2.6 + (y === yf - 30 ? 1 : 0) + (xx === x + 13 ? 0.6 : 0) - (xx === x - 14 ? 0.8 : 0)));
        if (i === 0) { K.longBone(B, x, yf - 62, x, yf - 33, { R: BW, v: -0.4 }); K.longBone(B, x - 9, yf - 54, x + 9, yf - 54, { R: BW, v: -0.4 }); } else { K.lamp(B, x - 6, yf - 30, { dim: true }); K.skull(B, x + 2, yf - 39, 'm', { R: BW, v: -0.8 }); } }
      else if (i === 1) { for (let rr = 0; rr < 5; rr++) for (let k = 0; k < 5 - rr; k++) K.skull(B, x - 18 + rr * 4 + k * 8, yf - 9 - (rr + 1) * 7, 's', { R: BW, v: -0.6 - (rr % 2) * 0.3 }); }
      else { K.boneCourses(B, x - hw + 4, ys - hw + 4, x + hw - 4, yf - 9, { seed: 57, ref: yf - 9, v: -1.2, mask: K.archHole(x, ys, hw - 4, yf - 9) }); K.ossuary(B, x - 10, yf - 9, 20, 15, { v: -0.6 }); } }); });
  c.layer(0, (B) => { B.clip((x, y) => !inArch(x, y), () => { K.boneCourses(B, 0, 22, W, yf, { seed: 61, ref: yf, period: W, phase: 1, v: -0.7 }); for (let i = 0; i < 4; i++) K.bonePier(B, i * 128 - 14, i * 128 + 14, cap - 10, yf, { seed: 70 + i, cap: cap - 10, courses: true, R: BW, v: -1.7 }); });
    for (let i = 0; i < 4; i++) K.boneArch(B, i * 128 + 64, cap, r, 11, { v: 0.3, R: BW });
    K.skullBand(B, 0, W, 6, { s: 'm', seed: 91, period: W, R: BW }); K.boneStack(B, 0, 16, W, 22, { th: 5, bl: 16, v: 0.2, R: BW }); for (let x = 0; x < W; x++) { B.px(x, 0, BW[1]); for (let y = 1; y < 6; y++) B.px(x, y, at(BW, 2)); }
    for (let i = 0; i < 4; i++) { const cx = i * 128 + 64; K.chandelier(B, cx, cap - r - 8, cap + 2, 0.8, { lit: true }); }
    for (let x = 0; x < W; x++) for (let y = yf; y < H; y++) B.px(x, y, at(TU, y === yf ? 3 : 2 - (y > yf + 3 ? 1 : 0))); });
});
// 4: the skull-and-bone wall with the castle's arms laid in bone, the BELL at its heart; bone pilasters, vertebra swags, a dado of stacked long bones
const armsWall = room(240, (c, H) => { const yf = H - 8;
  c.layer(0, (B) => { K.boneCourses(B, 0, 0, W, yf - 22, { seed: 81, ref: yf - 22, period: W, soot: 0.3, v: -0.9 }); K.boneStack(B, 0, yf - 22, W, yf, { th: 5, bl: 16, v: -0.6, R: BW });
    K.cut(B, K.archHole(256, 66, 46, 138), 209, 18, 303, 138, { R: BW, b: 4, fill: (x, y, e) => e === 'soffit' ? BW[0] : at(BW, e === 'reveal' ? 2 : e === 'sill' ? 4 : 1) }); K.boneArch(B, 256, 66, 46, 10, { key: true, R: BW, v: 0.2 });
    K.boneArms(B, 256, 60, 54, {}); K.boneStack(B, 204, 138, 308, 145, { th: 7, bl: 12, v: 0.4, R: BW }); K.skullBand(B, 214, 298, 146, { s: 'm', seed: 5, R: BW });
    for (const x of [128, 384]) K.bonePier(B, x - 10, x + 10, 30, yf - 22, { seed: x, base: 4, cap: 40, courses: true, R: BW, v: -1.9 });
    for (const [xa, xb] of [[312, 372], [396, 500], [12, 116], [140, 200]]) { K.garland(B, xa, 62, xb, 62, 14, { pend: 7 }); K.boneEnd(B, xa - 2, 58, 5, 5, { kind: 'knob' }); K.boneEnd(B, xb - 2, 58, 5, 5, { kind: 'knob' }); }
    for (let x = 0; x < W; x++) for (let y = yf; y < H; y++) B.px(x, y, at(TU, y === yf ? 3 : 2 - (y > yf + 3 ? 1 : 0))); });
});
// 5: the painted gallery: plaster panels of vines and doves ruled in red ochre and green, an ochre dado, faded and flaking (worst at the damp foot); arcosolia between
const frescoGallery = room(224, (c, H) => { const yf = H - 10;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 17, ref: yf, damp: 14 }); vaultBand(B, 18);
    for (const [x0, x1, m] of [[16, 150, 'vine'], [214, 346, 'doves'], [410, 540, 'vine2']]) { const has = K.plaster(B, x0, 26, x1, yf - 4, { seed: x0 + 1, b: 2.3, keep: 0.32 }), cx = (x0 + x1) >> 1;
      K.frameLine(B, x0 + 5, 32, x1 - 6, yf - 48, has, Cp[1]); K.frameLine(B, x0 + 8, 35, x1 - 9, yf - 51, has, K.Vg[0]);
      const hasD = (x, y) => has(x, y) && P.pn(x, y, 24, 12, x0 + 5) > 0.18 + (y - (yf - 44)) / 40; for (let x = x0 + 2; x < x1 - 2; x++) for (let y = yf - 42; y < yf - 26; y++) if (hasD(x, y)) B.px(x, y, y === yf - 42 ? Ru[2] : at(Ru, 1 - (!hasD(x, y + 1) ? 0.6 : 0)));
      // the running scroll: one stem curling along the panel in loops (each loop a coil with its own leaves and grapes), never a sine row
      const scroll = (y0, amp, per, sd) => K.pathVine(B, (t) => { const u = t * (x1 - x0 - 28), k = u / per * Math.PI * 2; return [x0 + 14 + u + Math.sin(k) * per * 0.18, y0 - Math.cos(k) * amp + Math.sin(k * 0.5) * 2]; }, has, { seed: sd, n: Math.round((x1 - x0) * 2.4) });
      if (m === 'doves') { K.bigKantharos(B, cx, yf - 52, has); K.bigDove(B, cx - 32, yf - 64, 1, has); K.bigDove(B, cx + 18, yf - 64, -1, has); scroll(58, 9, 30, x0); }
      else { scroll(62, 10, 34, x0); scroll(108, 8, 28, x0 + 2); K.bigDove(B, x0 + (m === 'vine' ? 30 : 76), 78, m === 'vine' ? 1 : -1, has); }
      K.graffiti(B, x0 + 12, yf - 46, x1 - 12, yf - 30, { seed: x0, n: 4, b: 3 }); }
    K.arcosolium(B, 182, yf, 58, 94, { seed: 11, lun: 'shepherd', arch: 'round', front: 'painted' }); K.arcosolium(B, 378, yf, 58, 94, { seed: 12, lun: 'smashed', arch: 'segment', front: 'strigil' });
    floor(B, yf, H); });
});

export const ITEMS = [
  { k: 'par_loculi_gallery', title: 'The long gallery of loculi', paint: loculiGallery },
  { k: 'par_crossing', title: 'A crossing of four galleries with arcosolia', paint: crossing },
  { k: 'par_bone_nave', title: "The bone chapel's nave", paint: boneNave },
  { k: 'par_arms_wall', title: 'The skull-and-bone wall with the arms in bone', paint: armsWall },
  { k: 'par_fresco_gallery', title: 'The painted gallery of vines and doves', paint: frescoGallery },
];
