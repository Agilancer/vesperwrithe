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
import { Z, P, G, T, glyph, h3, fit, bandNoise, mask, mi, despeckle, emboss, crack, streak, moss, beadRow, fillet, mould, mouldV, foliage, leaf3,
  barV, barH, cyl, pebble, lift, roll, fbm, streakNoise, mkI, wrap, idx, LS, CR, LM, AU, IR, CP, GV, ST, LF, GR, BK, WD, FS, FC, BN, GG, HL, DP, EA, GM } from './_surfaces_kit.mjs';

// 1. vermiculated rustication: four courses of 32, blocks of 48..80 breaking joint, each a drafted margin round a worm-tracked face
function vermiculated() {
  const S = 128, im = mkI(S, LS, 3), M = mask(S), face = mask(S), F = new Float32Array(S * S), worm = bandNoise(S, 17, 8, 10, 18), drift = bandNoise(S, 99, 4, 6, 6);
  const rows = [[72, 56], [48, 80], [64, 64], [52, 76]], offs = [0, 34, 98, 62], blocks = [], TINT = [0, -0.3, 0.25, 0, -0.2, 0.3, 0.1, -0.35, 0.15];
  rows.forEach((W, r) => { let x = offs[r]; for (const w of W) { blocks.push({ x, y: r * 32, w, h: 32, k: blocks.length }); x += w; } });
  // the worm tracks: the zero contours of a band-limited field, cut 2 px wide (a groove of even width that meanders and never ends)
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) F[y * S + x] = worm(x, y) + 0.35 * drift(x, y);
  M.fill(1);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const a = F[mi(S, x, y)], r = F[mi(S, x + 1, y)], d = F[mi(S, x, y + 1)];
    if ((a > 0) !== (r > 0) || (a > 0) !== (d > 0)) { M[mi(S, x, y)] = 0; M[mi(S, x - 1, y + 1)] = 0; } }
  for (const b of blocks) {
    const tint = TINT[b.k % 9], inF = (x, y) => { const i = wrap(x - b.x, S), j = wrap(y - b.y, S); return i >= 6 && i < b.w - 6 && j >= 6 && j < b.h - 6; };
    for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) {
      const x = b.x + i, y = b.y + j; let t = 4 + tint * 0.6;
      if (j === 0) t = 6.2; else if (j === 1) t = 5.3;                       // the upper bevel of the V faces the moon
      else if (j === b.h - 1) t = 1.4; else if (j === b.h - 2) t = 2.6;       // the lower bevel faces the ground
      else if (i === 0) t = 2; else if (i === 1) t = 3.1;                     // west bevel in shade
      else if (i === b.w - 1) t = 5.4; else if (i === b.w - 2) t = 4.7;       // east bevel lit
      else if (j === 2) t += 0.6;
      T(im, x, y, LS, t);
      if (inF(x, y)) face[mi(S, x, y)] = 1;
    }
    // a 1 px sunk quirk round the face, so the tracks never run into the drafted margin
    for (let j = 5; j < b.h - 5; j++) for (let i = 5; i < b.w - 5; i++) if (i === 5 || j === 5 || i === b.w - 6 || j === b.h - 6) M[mi(S, b.x + i, b.y + j)] = 0;
  }
  const inFace = (x, y) => face[mi(S, x, y)] === 1, inFaceQ = (x, y) => inFace(x, y) || inFace(x + 1, y) || inFace(x - 1, y) || inFace(x, y + 1) || inFace(x, y - 1);
  despeckle(M, S, 1, 6, inFaceQ); despeckle(M, S, 0, 4, inFace);
  // dirt lies in the lower grooves of each face; the tone of the face varies block to block
  const tintAt = (x, y) => { for (const b of blocks) { const i = wrap(x - b.x, S), j = wrap(y - b.y, S); if (i < b.w && j < b.h) return TINT[b.k % 9] + (j > b.h - 13 ? -0.4 : 0); } return 0; };
  emboss(im, M, S, inFaceQ, LS, 4, { sunk: -1.7, shade: -2.5, lit: 1.1, f: (x, y, m) => tintAt(x, y) * (m ? 0.8 : 1.3) });
  // moss in the bottom grooves of three faces (the quarter's neglect), a dark weep out of two joints
  for (const [x, y, w] of [[20, 24, 4], [88, 89, 5], [46, 121, 3], [112, 57, 4]]) moss(im, x, y, w, x + y);
  streak(im, 98, 32, 9, 2, -1, 5); streak(im, 34, 96, 7, 2, -1, 6);
  return roll(im, 0, 12);
}

// 2. honey stucco (256): a smooth honey colourwash on lime render, one moulded string course with a gilt fillet, painted long-and-short
// quoins flaking, rain-washed streaks under the course (pale where the wash is gone, dirt at their edges), damp low down, one crack
function stuccoQuoins() {
  const S = 256, im = mkI(S, LS, 5), sc = 36, qx = 198, wash = fbm(S, 41, 2, 5, 0.55), damp = fbm(S, 57, 3, 4, 0.5);
  // the colourwash: plain honey; under the course the water it sheds has stained it in long vertical runs that fade downward,
  // and here and there the wash has weathered thin to the cool lime render (small, at the run feet)
  const rag = fbm(S, 47, 8, 3, 0.6); let rx = 3;
  for (let k = 0; rx < S - 6; k++) { const w = 3 + Math.floor(h3(k, 1, 43) * 6), L = 14 + Math.floor(h3(k, 2, 43) ** 1.6 * 70);
    for (let i = 0; i < w; i++) { const LL = L + Math.round((h3(k, i, 44) - 0.5) * 6) - (i === 0 || i === w - 1 ? 4 : 0);
      for (let j = 0; j < LL + 5; j++) { const y = sc + 13 + j; if (j > LL - 6 && rag(rx + i, y) + (j - LL) / 6 > 0.15) continue; T(im, rx + i, y, LS, 4); } }
    rx += w + 6 + Math.floor(h3(k, 3, 43) * 22); }
  // where the colourwash has weathered thin, the cool lime render (a few, near the runs' feet)
  for (let y = sc + 40; y < sc + 110; y++) for (let x = 0; x < S; x++) if (wash(x, y) > 0.6 && damp(x, y) > 0.15 && G(im, x, y) === LS[5]) T(im, x, y, CR, 2);
  // an iron pattress plate where a tie-rod is anchored through the wall: an S of wrought iron, a square nut, rust run under it
  { const px = 132, py = 150;
    glyph(im, px, py, '.aab..|abccb.|bc..a.|.bcca.|...bca|.abbca|.dddd.', { a: IR[3], b: IR[2], c: IR[1], d: IR[0] });
    glyph(im, px + 1, py + 2, '..', {}); glyph(im, px + 2, py + 2, 'ef|gh', { e: IR[4], f: IR[3], g: IR[2], h: IR[1] });
    for (let j = 7; j < 30; j++) { if (j > 24 && h3(j, 1, 3) < 0.5) continue; T(im, px + 3, py + j, Z.rust, j < 14 ? 2 : 1); if (j < 20) T(im, px + 2, py + j, LS, 4); } }
  // rain off the course where its drip has failed: the colour washed off (pale) between dirt edges, tapering
  for (const [x, len, w] of [[75, 84, 4]]) {
    for (let j = 0; j < len; j++) { const ww = Math.max(1, Math.round(w * (1 - (j / len) ** 2 * 0.7))), off = Math.round(Math.sin(j * 0.11 + x) * 0.8);
      for (let i = -1; i <= ww; i++) { const edge = i === -1 || i === ww; if (j > len - 8 && h3(i, j, x) < (j - len + 8) / 8) continue; T(im, x + i + off, sc + 13 + j, edge ? LS : CR, edge ? 4 : 2.4); } } }
  // the shadow the course casts, and under it the damp it keeps
  for (let x = 0; x < S; x++) for (let j = 0; j < 2; j++) T(im, x, sc + 12 + j, LS, j ? 4 : 3);
  // the painted quoins: long and short stones alternating, painted flat in a grey stone with a painted light band on top and a painted
  // shadow on the foot and west side (the painter's trick); a bare joint of render between them
  const qrows = fit(S - 16, [22, 20, 22, 20, 22, 21], 3), flake = fbm(S, 71, 6, 3, 0.6); let y = sc + 14;
  qrows.forEach((h, k) => {
    const long = k % 2 === 0, x0 = long ? qx : qx + 14, w = long ? 44 : 30;
    for (let j = 0; j < h - 2; j++) for (let i = 0; i < w; i++) { let R = LM, t = 2; if (j < 2) t = 3; else if (j >= h - 5) t = 1; else if (i < 2) t = 1;
      if (flake(x0 + i, y + j) > 0.46 + (j > h - 8 ? -0.12 : 0.08)) { R = LS; t = 5; }                       // flaked to the honey render (most at the foot)
      T(im, x0 + i, y + j, R, t); }
    y += h;
  });
  // a dark curl under each flake's edge (the paint lifting)
  for (let yy = sc + 14; yy < S + sc; yy++) for (let x = qx; x < qx + 46; x++) { const c = G(im, x, yy), u = G(im, x, yy - 1); if (c === LS[5] && (u === LM[2] || u === LM[3] || u === LM[1])) T(im, x, yy, LM, 0); }
  // the string course: weathered top, ovolo, gilt fillet, fascia, bead, soffit; the gilt worn off in places, a glint or two
  mould(im, 0, S, sc - 2, [[LM, 2], [LM, 3], [LS, 6], [LS, 6], [LS, 5], [AU, 2], [HL, 2], [LS, 5], [LS, 5], [LS, 5], [LS, 6], [LS, 3], [LS, 2], [LS, 3]]);
  for (let x = 0; x < S; x++) { if (x % 53 === 7 || x % 53 === 8) T(im, x, sc + 3, AU, 3); if (h3(x >> 3, 1, 5) < 0.2) T(im, x, sc + 3, LS, 4); }
  // where the course's drip is broken (a chip out of its bead and soffit), the run of washed render under it
  for (let i = 0; i < 9; i++) for (let j = 7; j < 13; j++) { if (j < 9 && (i === 0 || i === 8)) continue; T(im, 73 + i, sc - 2 + j, LS, j === 7 ? 6 : i === 8 ? 5 : 4); }
  // a settlement crack from the course down to the west
  crack(im, 96, sc + 14, 72, 12, LS, 5, { dir: 0.32, fork: true });
  return im;
}

export const ITEMS = [
  { k: 'dr_vermiculated', title: 'Vermiculated rustication: worm-tracked honey blocks', kind: 'wall', paint: vermiculated },
  { k: 'dr_stucco_quoins', title: 'Honey stucco with painted quoins and a gilt string course', kind: 'wall', paint: stuccoQuoins },
];
