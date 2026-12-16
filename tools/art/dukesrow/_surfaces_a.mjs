// Dukes' Row surfaces, part A: the first five walls (rustication, stucco, the espalier, the yew, the boiserie).
// ROSTER (25: walls 11, floors 8, ceilings 6, no stairs; 128 x 128 unless marked, seamless both ways)
//  walls (A, B): the back wall behind him, a step under what he touches
//   dr_vermiculated     Vermiculated rustication      big honey blocks, chamfered V-joints and a smooth drafted margin round a face
//                                                     worm-tracked in meandering grooves (each block its own tracks), dirt and moss low in them
//   dr_stucco_quoins    Honey stucco, painted quoins  256: a smooth honey render, a moulded string course with a gilt fillet once per
//                                                     storey, painted long-and-short quoins flaking, water streaks under the course, a crack
//   dr_espalier         Espaliered pear on brick      a pear trained as a five-armed candelabrum on wires, spurs, leaves and a few pears,
//                                                     on a warm narrow-brick garden wall in English garden-wall bond; one unpruned water shoot
//   dr_yew_niche        Clipped yew with a niche      256: a clipped yew face (shear passes, a few unclipped sprigs) with one round-headed niche,
//                                                     its lit west reveal, its dark soffit and an empty honey plinth
//   dr_boiserie         Grey-and-gold boiserie        grey painted panelling: cornice, rococo-headed panels with gilt beads and cartouches,
//                                                     narrow panels with gilt drops, dado and skirting; a shrinkage line, worn gilt
//   dr_damask           Plum damask silk              (B) a silk wall in an ogival damask, pomegranate and palmette in two plum sheens,
//                                                     half-drop, gilt fillets at the panel seams, a faded fold
//   dr_treillage        Treillage arcade              (B) green-painted trellis architecture: lattice pilasters, a round arch of laths,
//                                                     square lattice behind, climbing jasmine with small white stars
//   dr_railing_screen   Gilded railing screen         (B) a tall wrought-iron screen in front of the dark garden: round bars, a rail with gilt
//                                                     collars, dog bars ending in spear finials pointing UP, gilt tips, yews behind
//   dr_bossage          Bossaged basement             (B) smooth banded rustication: long low courses, deep V-joints both ways, dirt streaks
//                                                     out of the lower bevels, a grating-free plain face
//   dr_trompe_arcade    Trompe-l'oeil garden wall     (B) 256: a painted false arcade on stucco (painted piers, voussoirs, a painted view of
//                                                     sky, clipped cones and a balustrade), the paint peeling in flakes to the render
//   dr_grotto           Shell-and-tufa grotto         (B) lumpy porous tufa rubble set with shellwork: scallop rosettes and cockle bands,
//                                                     damp seeps, dull (not the Wharf's oyster tabby)
//  floors (C): row 0 is the lit walking crust; the engine shows the top 32 rows, so the section's story is told there
//   dr_raked_gravel     Raked gravel, box edging      the raked crust (the rake's comb in profile), pea gravel, hoggin, a clipped box edging
//                                                     along the near side, its roots in loam
//   dr_pebble_mosaic    Pebble mosaic on edge         long pebbles set on edge and leaning along the scrolls, dark and pale runs, in a lime bed
//   dr_carriage_sweep   Carriage sweep                rolled buff gravel over graded broken stone, a long dressed kerb with a bullnosed arris
//   dr_terrace_flags    Terrace flags, drain grate    thick honey flags on a mortar bed, a gilt-bronze grate over a stone channel once per tile
//   dr_marquetry        Marquetry floor in section    a strapwork veneer in light and dark woods on oak boards, joists with pugging, the
//                                                     ceiling of the room below with a gilt bead
//   dr_mown_turf        Mown turf on a rolled bed     a close-mown sward, the root thatch, rolled loam and sand in ruled layers, a field drain
//   dr_orangery_tiles   Orangery tiles, hypocaust     square terracotta tiles on a lime bed over the warm-air flues of the orangery, brick pilae
//   dr_crushed_brick    Lead-edged crushed brick      a parterre path of crushed brick in lead-edged compartments (one of coal), on hoggin
//  ceilings (D): the soffit is the last rows (the engine shows the bottom 32)
//   dr_ceil_coffers     Coffered stucco, gilt roses   deep honey coffers in section: moulded beams, gilt beads, a gilt rosette in each coffer
//   dr_ceil_pleached    Pleached limes overhead       trained lime limbs lashed to an iron frame, the clipped flat underside of the leaves
//   dr_ceil_painted_sky Painted sky, cracked          a plaster ceiling painted as a moonlit sky with clouds, cracked and flaked, a gilt cove rim
//   dr_ceil_trellis     Treillage tunnel              the inside of a trellis barrel: hoops, diamond laths closing toward the crown, jasmine
//   dr_ceil_porch       Gilt-ribbed porch soffit      a porch's arcade of segmental arch heads in grey stone, gilt-ribbed intrados, keystones
//   dr_ceil_canopy      Velvet canopy, tassels        a plum velvet canopy gathered to a gilt valance rail, swags with gilt fringe and tassels
import { P, G, T, glyph, h3, fit, bandNoise, mask, mi, despeckle, emboss, crack, streak, moss, beadRow, fillet, mould, mouldV, foliage, leaf3,
  barV, barH, cyl, pebble, lift, mkI, wrap, idx, LS, CR, LM, AU, IR, CP, GV, ST, LF, GR, BK, WD, FS, FC, BN, GG, HL, DP, EA, GM } from './_surfaces_kit.mjs';

// 1. vermiculated rustication: four courses of 32, blocks of 48..80 breaking joint, each a drafted margin round a worm-tracked face
function vermiculated() {
  const S = 128, im = mkI(S, LS, 3), M = mask(S), face = mask(S), worm = bandNoise(S, 17, 13, 16, 16), worm2 = bandNoise(S, 29, 7, 9, 8);
  const rows = [[72, 56], [40, 80, 8], [64, 64], [52, 76]], offs = [0, 34, 98, 62], blocks = [];
  rows.forEach((ws, r) => { let x = offs[r]; const W = ws.length === 3 ? [48, 80] : ws; for (const w of W) { blocks.push({ x, y: r * 32, w, h: 32, k: blocks.length }); x += w; } });
  // the worm mask: the meanders are the zero contours of a band-limited field (a sunk groove where |f| is small)
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = worm(x, y) + 0.35 * worm2(x, y); M[mi(S, x, y)] = Math.abs(f) < 0.2 ? 0 : 1; }
  for (const b of blocks) {
    const tint = [0, -0.3, 0.2, 0, -0.2, 0.3, 0, -0.4, 0.1][b.k % 9], inF = (x, y) => { const i = wrap(x - b.x, S), j = wrap(y - b.y, S); return i >= 6 && i < b.w - 6 && j >= 6 && j < b.h - 6; };
    for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) {
      const x = b.x + i, y = b.y + j; let t = 4 + tint;
      if (j === 0) t = 6.2; else if (j === 1) t = 5.2;                       // the upper bevel of the V faces the moon
      else if (j === b.h - 1) t = 1.6; else if (j === b.h - 2) t = 2.8;       // the lower bevel faces the ground
      else if (i === 0) t = 2.2; else if (i === 1) t = 3.2;                   // west bevel in shade
      else if (i === b.w - 1) t = 5.4; else if (i === b.w - 2) t = 4.8 + tint; // east bevel lit
      else if (j === 2) t += 0.7;
      T(im, x, y, LS, t);
      if (inF(x, y)) face[mi(S, x, y)] = 1;
    }
    // a 1 px sunk quirk round the face, so the tracks never run into the margin
    for (let j = 5; j < b.h - 5; j++) for (let i = 5; i < b.w - 5; i++) if (i === 5 || j === 5 || i === b.w - 6 || j === b.h - 6) M[mi(S, b.x + i, b.y + j)] = 0;
  }
  const inFace = (x, y) => face[mi(S, x, y)] === 1, inFaceQ = (x, y) => inFace(x, y) || inFace(x + 1, y) || inFace(x - 1, y) || inFace(x, y + 1) || inFace(x, y - 1);
  despeckle(M, S, 1, 7, inFaceQ); despeckle(M, S, 0, 4, inFace);
  // dirt sits in the lower grooves of each face; the tone of the face itself varies block to block
  const tintAt = (x, y) => { for (const b of blocks) { const i = wrap(x - b.x, S), j = wrap(y - b.y, S); if (i < b.w && j < b.h) return [0, -0.3, 0.2, 0, -0.2, 0.3, 0, -0.4, 0.1][b.k % 9] + (j > b.h - 12 ? -0.35 : 0); } return 0; };
  emboss(im, M, S, inFaceQ, LS, 4, { sunk: -1.2, shade: -2.1, lit: 1.1, f: (x, y, m) => tintAt(x, y) * (m ? 1 : 1.4) });
  // moss in the bottom grooves of three blocks, a dark weep under one joint
  for (const [x, y, w] of [[18, 24, 4], [86, 89, 5], [44, 121, 3], [112, 57, 4]]) { if (!M[mi(S, x, y)] || true) moss(im, x, y, w, x + y); }
  streak(im, 98, 32, 9, 2, -1, 5); streak(im, 34, 96, 7, 2, -1, 6);
  return im;
}

// 2. honey stucco: a smooth render, a string course with a gilt fillet, painted long-and-short quoins, streaks and one crack (256)
function stuccoQuoins() {
  const S = 256, im = mkI(S, LS, 5), sc = 36, qx = 196;          // the string course's top row; the quoin strip's west edge (long stones)
  // the render's own wear: broad hard-edged weathering zones (paler where the rain washes, darker where it lies)
  const wx = bandNoise(S, 41, 2, 4, 8);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = wx(x, y) + (wrap(y - sc, S) < 70 ? -0.25 : 0); if (v < -0.55) T(im, x, y, LS, 4); else if (v > 0.75) T(im, x, y, CR, 2); }
  // the painted quoins: long and short stones alternating, painted flat in a greyer stone with painted bevels, between the courses
  const qrows = fit(S - 16, [22, 20, 22, 20, 22, 21], 3); let y = sc + 14;
  qrows.forEach((h, k) => {
    const long = k % 2 === 0, x0 = long ? qx : qx + 14, w = long ? 46 : 32;
    for (let j = 0; j < h - 2; j++) for (let i = 0; i < w; i++) { const yy = y + j, xx = x0 + i; let t = 2.4; if (j === 0) t = 3; else if (j === h - 3) t = 1.4; else if (i === 0) t = 1.5; else if (i === w - 1) t = 3;
      T(im, xx, yy, LM, t); }
    // the painted joint between stones: a dark painted line, the stucco left bare between them
    for (let i = -1; i <= w; i++) { T(im, x0 + i, y + h - 2, LS, 3); }
    // the paint flaking: patches lifted back to the render, a dark lip on the lower-left of each where the flake's edge curls
    for (let f = 0; f < 2; f++) { if (h3(k, f, 77) < 0.35) continue; const fx = x0 + 3 + Math.floor(h3(k, f, 78) * (w - 12)), fy = y + 2 + Math.floor(h3(k, f, 79) * (h - 9)), fw = 4 + Math.floor(h3(k, f, 80) * 6), fh = 2 + Math.floor(h3(k, f, 81) * 3);
      for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) { if ((i === 0 || i === fw - 1) && (j === 0 || j === fh - 1)) continue; T(im, fx + i, fy + j, LS, 5); }
      for (let i = 1; i < fw - 1; i++) T(im, fx + i, fy + fh, LM, 1); T(im, fx - 1, fy + 1, LM, 1); }
    y += h;
  });
  // the string course: weathered top, ovolo, gilt fillet, fascia, bead, soffit; its shadow on the wall under it
  mould(im, 0, S, sc - 2, [[LM, 2], [LM, 3], [LS, 6], [LS, 6], [LS, 5], [AU, 2], [HL, 2], [LS, 5], [LS, 5], [LS, 4], [LS, 6], [LS, 3], [LS, 2], [LS, 4]]);
  for (let x = 0; x < S; x++) { if (x % 37 === 5 || x % 37 === 6) T(im, x, sc + 3, AU, 3); if (h3(x >> 3, 1, 5) < 0.18) T(im, x, sc + 3, LS, 4); }   // a glint, and the gilt worn off in places
  for (let x = 0; x < S; x++) T(im, x, sc + 12, LS, 4);
  // water off the course: streaks of darker render under its drip, long and short, never even
  for (let k = 0; k < 9; k++) { const x = Math.floor(h3(k, 1, 9) * S), len = 10 + Math.floor(h3(k, 2, 9) * 46); streak(im, x, sc + 13, len, 2 + (k % 3 === 0 ? 1 : 0), -1, k); }
  // a settlement crack from the course down to the west
  crack(im, 92, sc + 13, 70, 12, LS, 5, { dir: 0.32, fork: true });
  return im;
}

export const ITEMS = [
  { k: 'dr_vermiculated', title: 'Vermiculated rustication: worm-tracked honey blocks', kind: 'wall', paint: vermiculated },
  { k: 'dr_stucco_quoins', title: 'Honey stucco with painted quoins and a gilt string course', kind: 'wall', paint: stuccoQuoins },
];
