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
//   par_stair_gallery    256  a stair gallery cut down through the tufa: one long flight cut slantwise up the wall to an upper gallery's mouth, loculi clear of the cut, a lucernarium above
//   par_pilgrim_chapel   240  the pilgrims' chapel: a rock-cut apse with its altar slab, plaster scratched all over with names and crosses, ex-voto plaques, lamps
//   par_shored_gallery   224  a gallery shored with timber: two cap-beam frames, a raking shore, a crib under a post, wedges and sole plates, cracks in the vault, a lamp hook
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
    K.mouth(B, 150, yf, 62, 92, { kind: 'segment', deep: deepGallery({ seed: 21, far: true, farX: 4 }) }); K.mouth(B, 404, yf, 54, 84, { kind: 'flat', deep: deepGallery({ seed: 22 }) });
    for (const [x0, x1] of [[184, 374], [434, 630]]) K.loculi(B, x0 + 4, x1 - 4, 30, yf - 6, { h: 16, gap: 10, seed: x0 + 3, wmin: 34, wmax: 52 });
    K.loculi(B, 120, 182, 30, yf - 104, { h: 16, gap: 10, seed: 71, wmin: 26, wmax: 40 });
    floor(B, yf, H); K.shaft(B, 392, 20, yf, 10, { k: 0.9 }); pool(B, 392 - (yf - 20) * 0.22, yf, 16); });
});
// 2: a crossing of four galleries: two great mouths into the cross galleries, arcosolia in the piers of the turning, loculi over all, a lucernarium over the crossing
const crossing = room(256, (c, H) => { const yf = H - 10;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 13, ref: yf, damp: 12 }); vaultBand(B, 24, { luc: [[256, 16]] });
    for (const cx of [128, 384]) K.mouth(B, cx, yf, 76, 116, { kind: 'round', deep: deepGallery({ seed: cx, far: true, farKind: 'round' }) });
    K.loculi(B, -60, 60, 36, 106, { h: 15, gap: 9, seed: 31, wmin: 30, wmax: 46 }); K.loculi(B, 196, 316, 36, 92, { h: 15, gap: 9, seed: 37, wmin: 30, wmax: 46 });
    K.loculi(B, 96, 160, 36, 52, { h: 15, gap: 9, seed: 39, wmin: 28, wmax: 40 }); K.loculi(B, 352, 416, 36, 52, { h: 15, gap: 9, seed: 43, wmin: 28, wmax: 40 });
    K.arcosolium(B, 256, yf, 70, 104, { seed: 4, motif: 'doves' }); K.arcosolium(B, 0, yf, 66, 98, { seed: 7 });
    floor(B, yf, H); K.shaft(B, 256, 24, yf - 6, 12, { k: 0.8 }); pool(B, 256 - (yf - 30) * 0.22, yf, 18); });
});
// the lit patch where a shaft lands on the floor: the top rows of the floor lifted a step, dithered at its ends (haze)
const pool = (B, cx, yf, w) => { for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { const e = Math.abs(x + 0.5 - cx) / (w / 2); if (e > 0.6 && P.bayer(x, yf) > (1 - e) * 2.2) continue; for (let y = yf; y < yf + 2; y++) { const c = B.get(x, y); B.px(x, y, y === yf ? K.Mb[3] : K.lit(c, 1)); } } };
// 3: the bone chapel's nave: an arcade of bone-clad piers and arches of radial long bones, a chandelier hung in every bay, the aisle beyond in the dark
const boneNave = room(256, (c, H) => { const yf = H - 8, cap = 132, r = 48, inArch = (x, y) => { const cx = (Math.floor(x / 128) * 128 + 64), dx = Math.abs((((x % 128) + 128) % 128) + 0.5 - 64); return dx < r && (y >= cap || dx * dx + (cap - y) ** 2 < r * r) && y < yf; };
  c.layer(0.62, (B) => { K.boneWall(B, 0, 0, W, H, { ch: 6, skulls: 9, seed: 51, ref: yf, period: W }); [64, 192, 320, 448].forEach((x, i) => { K.cut(B, K.archHole(x, 150, 16, yf - 10), x - 17, 130, x + 17, yf - 10, { R: BN, b: 4, fill: () => Dp[0] }); K.boneStack(B, x - 16, yf - 13, x + 16, yf - 8, { th: 5, bl: 10 });
    if (i === 0) K.skull(B, x - 4, yf - 22, 'm', { v: -0.5 }); else if (i === 1) K.ossuary(B, x - 9, yf - 13, 18, 14, { v: -0.5 }); else if (i === 2) { K.longBone(B, x, yf - 44, x, yf - 14, { v: -0.5 }); K.longBone(B, x - 8, yf - 36, x + 8, yf - 36, { v: -0.5 }); } else K.lamp(B, x, yf - 13, { dim: true }); }); });
  c.layer(0, (B) => { B.clip((x, y) => !inArch(x, y), () => { K.boneWall(B, 0, 22, W, yf, { ch: 6, skulls: 8, seed: 61, ref: yf, period: W, v: -0.3 }); for (let i = 0; i < 4; i++) K.bonePier(B, i * 128 - 14, i * 128 + 14, cap - 10, yf, { seed: 70 + i, cap: cap - 10 }); });
    for (let i = 0; i < 4; i++) K.boneArch(B, i * 128 + 64, cap, r, 11, { v: 0.2 });
    K.skullBand(B, 0, W, 6, { s: 'm', seed: 91, period: W }); K.boneStack(B, 0, 16, W, 22, { th: 5, bl: 16, v: 0.2 }); for (let x = 0; x < W; x++) { B.px(x, 0, BN[1]); for (let y = 1; y < 6; y++) B.px(x, y, at(BN, 2)); }
    for (let i = 0; i < 4; i++) { const cx = i * 128 + 64; K.chandelier(B, cx, cap - r - 8, cap + 2, 0.8, { lit: true }); }
    for (let x = 0; x < W; x++) for (let y = yf; y < H; y++) B.px(x, y, at(TU, y === yf ? 3 : 2 - (y > yf + 3 ? 1 : 0))); });
});
// 4: the skull-and-bone wall with the castle's arms laid in bone, the BELL at its heart; bone pilasters, vertebra swags, a dado of stacked long bones
const armsWall = room(240, (c, H) => { const yf = H - 8;
  c.layer(0, (B) => { K.boneWall(B, 0, 0, W, yf - 22, { ch: 6, skulls: 7, seed: 81, ref: yf - 22, period: W, soot: 0.3, v: -0.3 }); K.boneStack(B, 0, yf - 22, W, yf, { th: 5, bl: 16, v: -0.4 });
    K.cut(B, K.archHole(256, 66, 46, 138), 209, 18, 303, 138, { R: BN, b: 4, fill: (x, y, e) => e === 'soffit' ? BN[0] : at(BN, e === 'reveal' ? 2 : e === 'sill' ? 4 : 1) }); K.boneArch(B, 256, 66, 46, 10, { key: true });
    K.boneArms(B, 256, 60, 54, {}); K.boneStack(B, 204, 138, 308, 145, { th: 7, bl: 12, v: 0.4 }); K.skullBand(B, 214, 298, 146, { s: 'm', seed: 5 });
    for (const x of [128, 384]) K.bonePier(B, x - 10, x + 10, 30, yf - 22, { seed: x, base: 4, cap: 40 });
    for (const [xa, xb] of [[312, 372], [396, 500], [12, 116], [140, 200]]) { K.garland(B, xa, 62, xb, 62, 14, { pend: 7 }); K.boneEnd(B, xa - 2, 58, 5, 5, { kind: 'knob' }); K.boneEnd(B, xb - 2, 58, 5, 5, { kind: 'knob' }); }
    for (let x = 0; x < W; x++) for (let y = yf; y < H; y++) B.px(x, y, at(TU, y === yf ? 3 : 2 - (y > yf + 3 ? 1 : 0))); });
});
// 5: the painted gallery: plaster panels of vines and doves ruled in red ochre and green, an ochre dado, faded and flaking (worst at the damp foot); arcosolia between
const frescoGallery = room(224, (c, H) => { const yf = H - 10;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 17, ref: yf, damp: 14 }); vaultBand(B, 18);
    for (const [x0, x1, m] of [[16, 150, 'vine'], [214, 346, 'doves'], [410, 540, 'vine2']]) { const has = K.plaster(B, x0, 26, x1, yf - 4, { seed: x0 + 1, b: 2.3, keep: 0.32 }), cx = (x0 + x1) >> 1;
      K.frameLine(B, x0 + 5, 32, x1 - 6, yf - 48, has, Cp[1]); K.frameLine(B, x0 + 8, 35, x1 - 9, yf - 51, has, K.Vg[0]);
      for (let x = x0 + 2; x < x1 - 2; x++) for (let y = yf - 42; y < yf - 26; y++) if (has(x, y)) B.px(x, y, at(Rb, (y === yf - 42 ? 2 : 1) + (P.pn(x, y, 8, 4, 3) > 0.66 ? 1 : 0)));
      if (m === 'doves') { K.kantharos(B, cx, yf - 58, has); K.dove(B, cx - 20, yf - 64, 1, has); K.dove(B, cx + 12, yf - 64, -1, has); K.vine(B, x0 + 14, x1 - 14, 56, 6, has, { seed: x0, per: 16 }); K.dove(B, cx - 4, 74, 1, has); }
      else { K.vine(B, x0 + 14, x1 - 14, 60, 8, has, { seed: x0, per: 18 }); K.vine(B, x0 + 14, x1 - 14, 106, 7, has, { seed: x0 + 2, per: 14 }); K.dove(B, x0 + (m === 'vine' ? 36 : 84), 80, m === 'vine' ? 1 : -1, has); }
      K.graffiti(B, x0 + 12, yf - 46, x1 - 12, yf - 30, { seed: x0, n: 4, b: 3 }); }
    K.arcosolium(B, 182, yf, 56, 94, { seed: 11, motif: 'doves' }); K.arcosolium(B, 378, yf, 56, 94, { seed: 12 });
    floor(B, yf, H); });
});

export const ITEMS = [
  { k: 'par_loculi_gallery', title: 'The long gallery of loculi', paint: loculiGallery },
  { k: 'par_crossing', title: 'A crossing of four galleries with arcosolia', paint: crossing },
  { k: 'par_bone_nave', title: "The bone chapel's nave", paint: boneNave },
  { k: 'par_arms_wall', title: 'The skull-and-bone wall with the arms in bone', paint: armsWall },
  { k: 'par_fresco_gallery', title: 'The painted gallery of vines and doves', paint: frescoGallery },
];
