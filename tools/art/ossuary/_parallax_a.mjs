// Ossuary Catacombs parallax, part A. ROSTER of the group (22: 14 opaque strips, 8 silhouettes; all 512 wide and seamless; UNDERGROUND: no sky, no moon disc; the
// far layers are deeper galleries, the only moonlight the thin shafts under a lucernarium's mouth; gallery mouths 60..88 tall, never under 56):
//  OPAQUE (vault at the top, floor at the foot: r.par far layers and r.bands back walls)
//   par_loculi_gallery   256  the long gallery: six tiers of loculi (tiles, slabs, broken open) in pick-tooled tufa, two cross-gallery mouths with deeper tiers inside, a shaft
//   par_crossing         256  a crossing of four galleries: two great mouths into deeper crossings, arcosolia with frescoed lunettes at the turnings, a lucernarium over it
//   par_bone_nave        256  the monks' bone chapel nave: bone-clad piers banded with skulls, round arches of radial long bones, garlands, a chandelier in each bay
//   par_arms_wall        240  the skull-and-bone wall: bone-end courses banded with skull rows, the castle's ARMS in bone with the BELL at its heart, vertebra swags
//   par_fresco_gallery   224  the painted gallery: plaster over tufa, vines and doves in red-ochre frames, faded and flaking to the rock, arcosolia between
//   par_lamp_corridor    192  a lamp-lit corridor: rows of small soot-black lamp niches, a few lamps still burning at the wick, soot licks over each
//   par_collapsed        224  a collapsed gallery: the vault fallen in, blocks and rubble cones, broken loculi gaping, a last shoring frame, the rock face raw
//   par_flooded          224  the flooded gallery: still water under the loculi, the Aqueduct's arched culvert and its iron grate, a seep line, level reflections
//   par_ossuary_store    240  the ossuary store: shelves cut in the tufa stacked with lidded limestone bone-boxes, some lids off, a sexton's ladder
//   par_stair_gallery    256  a stair gallery cut down through the tufa: switchback flights on corbelled landings, loculi beside the flights, a lucernarium above
//   par_pilgrim_chapel   240  the pilgrims' chapel: a rock-cut apse with its altar slab, plaster scratched all over with names and crosses, ex-voto plaques, lamps
//   par_shored_gallery   224  a gallery shored with timber: square posts, cap beams and knee braces every bay, wedges, the tufa bulging between, a lamp hook
//   par_bone_rows        208  the deep end's wall: courses of knuckle ends and stacked long bones, skull bands, an arched recess of bone in every bay
//   par_deep_galleries   256  the farthest layer: galleries opening on galleries in the dark, tier behind tier, one thin shaft far off
//  SILHOUETTES (alpha above an opaque foot: laid over a farther strip)
//   par_sil_lucernarium  256  a lucernarium shaft: the rock vault with its mouth, the cold shaft falling in thin bands with dust, rock spurs to either side
//   par_sil_arches       224  arches receding into black: transverse arches of a gallery in three ranks, each a step farther
//   par_sil_chandeliers  224  bone chandeliers hanging in a far vault: the vault ribs, the chains, the chandeliers' arms and cups, a dim wick or two
//   par_sil_bellcote     240  a far bell-cote of bone over a chapel arch: the chapel's rock front, its door, the cote and its bell against the dark
//   par_sil_skull_piles  192  skull pyramids in far niches: a low wall of arched niches, each with its stepped pyramid of skulls (sockets dark)
//   par_sil_crypt        256  a far crypt: squat columns with cushion capitals carrying groin vaults, two ranks deep
//   par_sil_pillars      240  tufa pillars left standing in a quarried hall: waisted rock piers under the ragged roof, a rubble bank
//   par_sil_grate        240  a high grate letting the moon in: a rock wall with a barred opening high up, the cold light falling from it in bands
// Part A: the first five opaque strips.
import * as P from './_parallax_kit.mjs';
const { K, W, room, floor, vaultBand, deepGallery, at, hash, hx, pn, TU, BN, PL, Dp, Mi, Rb, Cp, Wd, Ir } = P;

// 1: the long gallery of loculi
const loculiGallery = room(256, (c, H) => { const yf = H - 10;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 11, ref: yf, damp: 10 }); vaultBand(B, 20, { luc: [[392, 14]] });
    const m1 = K.mouth(B, 150, yf, 58, 88, { kind: 'segment', deep: deepGallery({ seed: 21, far: true, farX: 4 }) }), m2 = K.mouth(B, 404, yf, 50, 80, { kind: 'flat', deep: deepGallery({ seed: 22 }) });
    for (const [x0, x1] of [[0, 114], [186, 372], [436, 630]]) K.loculi(B, x0 + 4, x1 - 4, 30, yf - 6, { h: 16, gap: 10, seed: x0 + 3, wmin: 34, wmax: 52 });
    floor(B, yf, H); K.shaft(B, 392, 20, yf, 10, { k: 0.9 }); });
});
// 2: a crossing of four galleries, arcosolia at the turnings
const crossing = room(256, (c, H) => { const yf = H - 10;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 13, ref: yf, damp: 12 }); vaultBand(B, 24, { luc: [[256, 16]] });
    for (const cx of [128, 384]) K.mouth(B, cx, yf, 74, 112, { kind: 'round', deep: deepGallery({ seed: cx, far: true, farKind: 'round' }) });
    K.arcosolium(B, 256, yf, 64, 96, { seed: 4, motif: 'doves' }); K.arcosolium(B, 0, yf, 60, 90, { seed: 7 });
    for (const x of [214, 298]) { K.loculi(B, x - 22, x + 20, 34, 70, { h: 14, gap: 8, wmin: 30, wmax: 36, seed: x }); }
    K.loculi(B, 30, 90, 34, 70, { h: 14, gap: 8, wmin: 30, wmax: 40, seed: 31 }); K.loculi(B, 422, 482, 34, 70, { h: 14, gap: 8, wmin: 30, wmax: 40, seed: 33 });
    floor(B, yf, H); K.shaft(B, 256, 24, yf - 28, 12, { k: 0.8 }); });
});

export const ITEMS = [
  { k: 'par_loculi_gallery', title: 'The long gallery of loculi', paint: loculiGallery },
  { k: 'par_crossing', title: 'A crossing of four galleries with arcosolia', paint: crossing },
];
