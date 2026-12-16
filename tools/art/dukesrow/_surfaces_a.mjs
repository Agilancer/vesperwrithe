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
import { recolour, darken, Z, P, G, T, glyph, h3, fit, bandNoise, mask, mi, despeckle, emboss, crack, streak, moss, beadRow, fillet, mould, mouldV, foliage, leaf3,
  barV, barH, cyl, pebble, lift, roll, fbm, streakNoise, clipped, passes, shell, cscroll, mkI, wrap, idx, LS, CR, LM, AU, IR, CP, GV, ST, LF, GR, BK, WD, FS, FC, BN, GG, HL, DP, EA, GM } from './_surfaces_kit.mjs';

// 1. vermiculated rustication: four courses of 32, blocks of 48..80 breaking joint, each a drafted margin round a face cut back into a
// dense maze of 2 px channels round 2..3 px raised ribs (the ribs lit upper right)
function vermiculated() {
  const S = 128, im = mkI(S, LS, 3), M = mask(S), face = mask(S), F = new Float32Array(S * S), worm = bandNoise(S, 17, 15, 18, 26), drift = bandNoise(S, 99, 6, 8, 8);
  const rows = [[72, 56], [48, 80], [64, 64], [52, 76]], offs = [0, 34, 98, 62], blocks = [], TINT = [0, -0.3, 0.25, 0, -0.2, 0.3, 0.1, -0.35, 0.15];
  rows.forEach((W, r) => { let x = offs[r]; for (const w of W) { blocks.push({ x, y: r * 32, w, h: 32, k: blocks.length }); x += w; } });
  // the worm tracks: the zero contours of a band-limited field, cut 2 px wide (a groove of even width that meanders and never ends)
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) F[y * S + x] = worm(x, y) + 0.25 * drift(x, y);
  M.fill(1);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const a = F[mi(S, x, y)], r = F[mi(S, x + 1, y)], d = F[mi(S, x, y + 1)];
    if ((a > 0) !== (r > 0) || (a > 0) !== (d > 0)) { M[mi(S, x, y)] = 0; M[mi(S, x - 1, y + 1)] = 0; } }
  for (const b of blocks) {
    const tint = TINT[b.k % 9], inF = (x, y) => { const i = wrap(x - b.x, S), j = wrap(y - b.y, S); return i >= 6 && i < b.w - 6 && j >= 6 && j < b.h - 6; };
    for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) {
      const x = b.x + i, y = b.y + j; let t = 3.2 + tint * 0.6;
      if (j === 0) t = 5; else if (j === 1) t = 4.4;                         // the upper bevel of the V faces the moon
      else if (j === b.h - 1) t = 0.6; else if (j === b.h - 2) t = 1.6;       // the lower bevel faces the ground
      else if (i === 0) t = 1.4; else if (i === 1) t = 2.2;                   // west bevel in shade
      else if (i === b.w - 1) t = 4.4; else if (i === b.w - 2) t = 3.8;       // east bevel lit
      else if (j === 2) t += 0.6;
      T(im, x, y, LS, t);
      if (inF(x, y)) face[mi(S, x, y)] = 1;
    }
    // a 1 px sunk quirk round the face, so the tracks never run into the drafted margin
    for (let j = 5; j < b.h - 5; j++) for (let i = 5; i < b.w - 5; i++) if (i === 5 || j === 5 || i === b.w - 6 || j === b.h - 6) M[mi(S, b.x + i, b.y + j)] = 0;
  }
  const inFace = (x, y) => face[mi(S, x, y)] === 1, inFaceQ = (x, y) => inFace(x, y) || inFace(x + 1, y) || inFace(x - 1, y) || inFace(x, y + 1) || inFace(x, y - 1);
  despeckle(M, S, 1, 5, inFaceQ); despeckle(M, S, 0, 3, inFace);
  // dirt lies in the lower grooves of each face; the tone of the face varies block to block
  const tintAt = (x, y) => { for (const b of blocks) { const i = wrap(x - b.x, S), j = wrap(y - b.y, S); if (i < b.w && j < b.h) return TINT[b.k % 9] + (j > b.h - 13 ? -0.4 : 0); } return 0; };
  emboss(im, M, S, inFaceQ, LS, 3, { sunk: -1.3, shade: -2.2, lit: 1, f: (x, y, m) => tintAt(x, y) * (m ? 0.6 : 0.8) });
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
  for (let k = 0; rx < S - 6; k++) { const w = 2 + Math.floor(h3(k, 1, 43) ** 1.5 * 8), L = 8 + Math.floor(h3(k, 2, 43) ** 1.4 * 130);
    for (let i = 0; i < w; i++) { const LL = L + Math.round((h3(k, i, 44) - 0.5) * 6) - (i === 0 || i === w - 1 ? 4 : 0);
      for (let j = 0; j < LL + 5; j++) { const y = sc + 13 + j; if (j > LL - 6 && rag(rx + i, y) + (j - LL) / 6 > 0.15) continue; T(im, rx + i, y, LS, 4); } }
    rx += w + 2 + Math.floor(h3(k, 3, 43) ** 2 * 40); }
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
  // taken down to the night's value (the back wall keeps under the hero): honey render to a dusk honey, the stains a step under it
  recolour(im, [[[LS, 7], [LS, 5]], [[LS, 6], [LS, 4]], [[LS, 5], [LS, 3]], [[LS, 4], [EA, 4]], [[LS, 3], [LS, 2]], [[LS, 2], [LS, 1]], [[CR, 2], [CR, 0]], [[CR, 1], [LS, 2]],
    [[LM, 3], [GM, 1]], [[LM, 2], [LM, 0]], [[LM, 1], [GM, 0]], [[LM, 0], [BK, 2]], [[AU, 3], [AU, 2]], [[AU, 2], [AU, 1]]]);
  // the colourwash is patchy: where it has worn, the render under it reads a step duller in broad soft clouds
  for (let yy = 0; yy < S; yy++) for (let x = 0; x < S; x++) if (G(im, x, yy) === LS[3] && wash(x, yy) < -0.12) T(im, x, yy, FC, 1);
  return im;
}

// 3. an espaliered pear trained as a five-armed candelabrum on wires, on a warm narrow-brick garden wall (English garden-wall bond:
// three stretcher courses to one of headers); spurs in leaf, a few pears; one water shoot nobody has pruned
function espalier() {
  const S = 128, im = mkI(S, LM, 0);
  // the wall: courses of 4 (brick 3 + joint 1); every fourth course is headers; mellow, a narrow family of warm browns
  const BRK = [[FS, 3], [FS, 3], [FS, 2.6], [FC, 1.6], [FS, 3], [FC, 2], [FS, 3.4], [FS, 2.6]];
  for (let c = 0; c < S / 4; c++) { const hdr = c % 4 === 3, ws = fit(S, hdr ? [5] : [10, 9, 10, 11, 10], c + 3), off = hdr ? (c % 8 === 3 ? 0 : 2) : (c % 2) * 5 + 1; let x = off;
    ws.forEach((w, k) => { const [R, t0] = BRK[Math.floor(h3(c, k, 5) * BRK.length)], burnt = h3(c, k, 6) < 0.15, lit = h3(c, k, 7) < 0.3;
      for (let i = 0; i < w - 1; i++) for (let j = 0; j < 3; j++) { let t = t0; if (j === 0 && lit && i > 0) t += 0.7; if (burnt && j > 0 && i < w - 3) t -= 0.8; T(im, x + i, c * 4 + j, R, t); }
      T(im, x + w - 1, c * 4, LM, 0); T(im, x + w - 1, c * 4 + 1, LM, 0); T(im, x + w - 1, c * 4 + 2, LM, 0);
      x += w; });
    for (let x2 = 0; x2 < S; x2++) T(im, x2, c * 4 + 3, LM, h3(x2 >> 2, c, 8) < 0.7 ? 1 : 0); }
  // the training wires, every 24, on vine-eyes driven into the joints
  const WIRES = [6, 30, 54, 78, 102, 126];
  for (const wy of WIRES) { for (let x = 0; x < S; x++) T(im, x, wy, IR, 2); for (let x = 9; x < S; x += 40) glyph(im, x, wy - 1, 'ab|cd', { a: IR[3], b: IR[4], c: IR[1], d: IR[2] }); }
  // the tree: an old gnarled leader up the middle; two tiers of arms that leave it, run out level and turn up into uprights 16 apart
  const cx = 64, gn = bandNoise(S, 121, 5, 9, 8);
  const up = (x, y0, y1, w, old) => { for (let y = y0; y < y1; y++) { const bul = old ? (gn(x, y) > 0.45 ? 1 : 0) : (y % 6 === 2 ? 1 : 0); for (let i = -bul; i < w; i++) T(im, x + i, y, HL, i <= 0 ? 1.4 : i === w - 1 ? 5 : i === w - 2 ? 4 : 3); } };
  const arm = (x0, x1, y, w) => { for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) for (let j = 0; j < w; j++) T(im, x, y + j, HL, j === 0 ? 5 : j === w - 1 ? 1.4 : 3); };
  const elbow = (x, y, dir, r) => { for (let a = 0; a <= 20; a++) { const th = (a / 20) * Math.PI / 2, ex = x + dir * Math.round(Math.sin(th) * r), ey = y + r - Math.round(Math.cos(th) * r) - r;
      for (let k = 0; k < 3; k++) T(im, ex, ey + k, HL, k === 0 ? 5 : k === 2 ? 1.4 : 3); } };
  up(cx - 2, 0, S, 5, true);
  for (let y = 1; y < S; y += 6) { T(im, cx, y, HL, 1.6); T(im, cx, y + 1, HL, 1.6); T(im, cx + 1, y + 3, HL, 2); }        // fissures in the old leader
  const tiers = [[114, 32, 8], [98, 16, 14]];
  for (const [ay, dx, top] of tiers) for (const dir of [-1, 1]) {
    const ux = cx + dir * dx; arm(cx + dir * 3, ux - dir * 4, ay, 3); elbow(ux - dir * 4, ay, dir, 4); up(ux - 1, top, ay - 2, 3, false);
    for (let i = 0; i < 3; i++) T(im, ux - 1 + i, top - 1, HL, i === 2 ? 5 : 3);                       // each upright's leader, cut back
  }
  // ties of bast where an upright crosses a wire
  for (const wy of WIRES) for (const x of [32, 48, 80, 96, 64]) { if (x !== 64 && (wy < 10 || wy > 100)) continue; glyph(im, x - 2 + (x === 64 ? -1 : 0), wy, x === 64 ? 'abbbbba' : 'abbba', { a: GM[1], b: GM[3] }); }
  // spurs in leaf along every upright and arm: a knobbly spur, a rosette of three to five leaves on it, now and then a pear
  // a rosette of leaves on a spur: lit leaves to the upper right, dark ones under; R side +1 leans east, -1 west
  const ROS = { 1: '...ab.|.aabbe|cdabe.|.cdd..', [-1]: '.ba...|ebbaa.|.ebadc|..ddc.' };
  const rosette = (x, y, side, b = 0) => glyph(im, x, y, ROS[side], { a: GR[Math.min(5, 4 + b)], b: GR[3 + b], e: GR[2], c: LF[1], d: LF[3] });
  const pear = (x, y) => glyph(im, x, y, '.a...|.bb..|bccd.|bccd.|.dd..', { a: HL[1], b: CR[2], c: CR[1], d: FC[1] });
  const UPR = [[32, 10, 109], [48, 16, 94], [80, 16, 94], [96, 10, 109], [64, 0, 128]];
  UPR.forEach(([ux, y0, y1], u) => { for (let y = y0 + 1, k = 0; y < y1 - 3; y += 3 + Math.floor(h3(u, k, 36) * 4), k++) { if (h3(u, k, 37) < 0.12) continue; const side = h3(u, k, 38) < 0.5 ? 1 : -1, off = (ux === 64 ? 3 : 1) + (h3(u, k, 39) < 0.3 ? 1 : 0), sx = ux + (side > 0 ? off + 1 : -off - 6);
      glyph(im, ux + (side > 0 ? 2 : -2) + (ux === 64 ? side : 0), y + 2, 'a', { a: HL[2] });
      rosette(sx, y, side, h3(u, k, 35) < 0.3 ? -1 : 0);
      if (h3(u, k, 33) < 0.13 && y < y1 - 14 && y > y0 + 6) pear(sx + (side > 0 ? 2 : 1), y + 4); } });
  for (const [ay, dx] of tiers) for (const dir of [-1, 1]) for (let x = cx + dir * 7, k = 0; dir > 0 ? x < cx + dx - 6 : x > cx - dx + 6; x += dir * 5, k++) {
    rosette(x - 3, ay - 4, k % 2 ? 1 : -1, k % 3 === 0 ? -1 : 0); }
  // the water shoot: a whippy unpruned shoot off the west outer arm, leaning out, leafy to its tip
  for (let j = 0; j < 32; j++) { const x = 38 - Math.round(j * 0.5 + (j / 32) ** 2 * 4), y = 112 - j; T(im, x, y, WD, j < 6 ? 2 : 3); if (j < 16) T(im, x + 1, y, WD, 1); if (j % 4 === 1) leaf3(im, x + (j % 8 === 1 ? 1 : -3), y - 1, LF, GR, 3.8, j % 8 !== 1); }
  return im;
}

// 4. a clipped yew hedge (256): the face clipped in passes (each pass a band, crisp at its head and falling back toward its foot), a few
// sprigs left unclipped, one round-headed niche with a lit west reveal, a dark soffit and an empty honey pedestal on its clipped sill
function yewNiche() {
  const S = 256, im = mkI(S, LF, 1), und = fbm(S, 83, 2, 3, 0.5), band = passes(S, 9);
  const nx = 113, nw = 30, ny = 170, nr = 15, sill = 214;           // niche: west edge, inner width, springing, radius, sill
  const inN = (x, y) => { x = wrap(x, S); y = wrap(y, S); if (x < nx || x >= nx + nw || y >= sill) return false; if (y >= ny) return true; return Math.hypot(x + 0.5 - (nx + nw / 2), y + 0.5 - ny) <= nr; };
  clipped(im, S, (x, y) => !inN(x, y), (x, y) => 0.55 - 1.15 * band(y) + 0.4 * und(x, y), 5);
  // the head of each pass: the shears leave a crisp lit line where the blade turned
  for (let y = 0; y < S; y++) if (band(y) === 0) for (let x = 0; x < S; x++) if (!inN(x, y) && h3(x >> 2, y, 3) < 0.55) T(im, x, y, GR, h3(x >> 3, y, 4) < 0.5 ? 3 : 2);
  // the niche: hedge in deep shade at its back (lit only along the west reveal), the arch head casting a deeper shadow
  clipped(im, S, inN, (x, y) => (x - nx < 6 && y > ny - 6 ? 0.1 : -0.75) - (y < ny + 8 ? 0.5 : 0), 7, { c: { hi: GR[3], lit: GR[2], mid: LF[2], lo: LF[1], dk: LF[0] } });
  for (let y = ny - nr; y < sill; y++) for (let x = nx; x < nx + nw; x++) if (inN(x, y) && (!inN(x + 1, y) || !inN(x, y - 1) || !inN(x + 2, y))) T(im, x, y, LF, 0);
  // the arris of the opening: the clipped edge east of the opening and over its head catches the moon; the west edge is in shade
  for (let y = ny - nr - 1; y < sill; y++) for (let x = nx - 1; x <= nx + nw; x++) { if (inN(x, y)) continue; const e = inN(x - 1, y), h = inN(x, y + 1), w = inN(x + 1, y);
    if (e || (h && x >= nx + nw / 2 - 6)) T(im, x, y, GR, 3); else if (w || h) T(im, x, y, LF, 2); }
  // the clipped sill: a flat lit top, the hedge face falling under it
  for (let x = nx - 2; x < nx + nw + 2; x++) { T(im, x, sill, GR, x > nx + nw - 10 ? 4 : 3); T(im, x, sill + 1, GR, 2); T(im, x, sill + 2, LF, 1); }
  // an empty pedestal on the sill (the statue sold): a square shaft with a moulded cap and base, honey stone
  { const px = nx + 10, pw = 10; mould(im, px - 2, px + pw + 2, sill - 24, [[LM, 2], [LS, 5], [LS, 3]]);
    for (let j = 0; j < 16; j++) for (let i = 0; i < pw; i++) T(im, px + i, sill - 21 + j, LS, i === 0 ? 2.6 : i === pw - 1 ? 5 : i === pw - 2 ? 4.6 : 4);
    mould(im, px - 1, px + pw + 1, sill - 5, [[LS, 5], [LS, 4]]); mould(im, px - 2, px + pw + 2, sill - 3, [[LS, 5], [LS, 4], [LS, 2]]);
    for (let i = 2; i < 6; i++) T(im, px + i, sill - 23, LF, 3); T(im, px + 3, sill - 24, GR, 2); T(im, px + 4, sill - 24, GR, 3); }   // moss where the statue's foot stood
  // sprigs the shears missed: little upward tufts standing proud of the face, on their own stems
  for (const [x, y, h] of [[34, 22, 9], [190, 60, 8], [76, 104, 7], [226, 170, 9], [160, 18, 7]]) {
    for (let j = 0; j < h; j++) T(im, x + (j > h - 3 ? 1 : 0), y - j, WD, j < 2 ? 2 : 3);
    for (let j = 1; j < h; j += 2) { glyph(im, x - 3, y - j - 1, 'abb', { a: GR[2], b: GR[4] }); glyph(im, x + 1, y - j, 'bba', { a: GR[3], b: GR[4] }); } glyph(im, x - 1, y - h - 1, '.a.|abc', { a: GR[5], b: GR[4], c: GR[3] }); }
  return im;
}

// 5. grey-and-gold boiserie: painted panelling in the livery grey with gilt beads; rococo-headed panels with a cartouche each, narrow
// panels with gilt husk drops, a dado and a skirting; one panel shrunk from its frame (a raw line of wood), the gilt rubbed on a stile
function boiserie() {
  const S = 128, im = mkI(S, ST, 3);
  // the cornice, frieze rail, dado rail and skirting, right across
  mould(im, 0, S, 0, [[ST, 6], [ST, 5], [ST, 5], [AU, 2], [AU, 1], [ST, 5], [ST, 4], [ST, 3], [ST, 1], [ST, 2], [ST, 3], [ST, 3], [ST, 3], [ST, 3], [ST, 2]]);
  beadRow(im, 0, S, 3, { pitch: 4 });
  mould(im, 0, S, 90, [[ST, 5], [ST, 5], [AU, 2], [AU, 1], [ST, 4], [ST, 2], [ST, 1]]); beadRow(im, 0, S, 92, { pitch: 3 });
  mould(im, 0, S, 120, [[ST, 5], [ST, 3], [ST, 2], [ST, 2], [ST, 2], [ST, 2], [ST, 1], [ST, 1]]); fillet(im, 0, S, 121, { b: 1.6, quirk: false });
  // panels: [x, y, w, h, shaped]
  const PAN = [];
  for (const ox of [0, 64]) PAN.push([ox + 6, 17, 40, 71, 1], [ox + 52, 17, 12, 71, 0], [ox + 6, 98, 40, 19, 0], [ox + 52, 98, 12, 19, 0]);
  const inPanel = (p, x, y) => { const [px, py, pw, ph, shaped] = p, i = x - px, j = y - py; if (i < 0 || j < 0 || i >= pw || j >= ph) return false; if (!shaped) return true;
    const r = 6; for (const [cx, cy] of [[0, 0], [pw, 0], [0, ph], [pw, ph]]) if (Math.hypot(i + 0.5 - cx, j + 0.5 - cy) < r) return false;      // re-entrant rounded corners
    if (j < 4 && Math.abs(i + 0.5 - pw / 2) > 14 - j * 1.5) return false;                                                                 // the raised hat at the head
    return true; };
  for (const p of PAN) { const [px, py, pw, ph] = p, D = (x, y) => { let d = 0; while (d < 4 && inPanel(p, x - d, y) && inPanel(p, x + d, y) && inPanel(p, x, y - d) && inPanel(p, x, y + d)) d++; return d; };
    for (let y = py - 4; y < py + ph + 1; y++) for (let x = px - 1; x < px + pw + 1; x++) { if (!inPanel(p, x, y)) continue; const d = D(x, y);
      const litSide = !inPanel(p, x, y - d) || !inPanel(p, x + d, y), shadeSide = !inPanel(p, x, y + d) || !inPanel(p, x - d, y);
      if (d === 1) T(im, x, y, ST, litSide && !shadeSide ? 6 : shadeSide && !litSide ? 1 : 4);
      else if (d === 2) T(im, x, y, ST, litSide && !shadeSide ? 5 : 2);
      else if (d === 3) T(im, x, y, AU, litSide ? 2 : 1);
      else T(im, x, y, ST, !inPanel(p, x, y - 4) || !inPanel(p, x + 4, y) ? 2 : 3); }
    for (let y = py - 4; y < py + ph; y++) for (let x = px; x < px + pw; x++) if (G(im, x, y) === AU[2] && (x + y) % 3 === 0) T(im, x, y, AU, 3); }   // beads on the gilt ring
  // the cartouches at the head of the two wide panels: a scallop between C-scrolls (A), an asymmetric rocaille (B)
  shell(im, 26, 30, 5, 5); cscroll(im, 18, 31, 3, -1); cscroll(im, 34, 31, 3, 1);
  for (let i = -2; i <= 2; i++) T(im, 26 + i, 32 + (Math.abs(i) > 1 ? 0 : 1), AU, i > 0 ? 2 : 1); T(im, 26, 34, AU, 2); T(im, 26, 35, AU, 1);
  shell(im, 91, 31, 4, 4); cscroll(im, 83, 32, 3, 1); cscroll(im, 99, 29, 3.5, -1);
  for (let i = 0; i < 5; i++) T(im, 86 + i, 33 + (i > 2 ? 1 : 0), AU, 1 + (i % 2));
  // gilt husk drops in the narrow panels, from a ribbon bow
  for (const ox of [52, 116]) { const cx = ox + 6; glyph(im, cx - 3, 22, 'ab.ba|.bcb.|a.c.a', { a: AU[1], b: AU[3], c: AU[2] });
    let y = 26; for (const w of [4, 4, 3, 3, 3, 2, 2]) { glyph(im, cx - (w >> 1), y, w === 4 ? 'abba|.cc.' : w === 3 ? 'aba|.c.' : 'ab|c.', { a: AU[2], b: AU[3], c: AU[1] }); T(im, cx, y + (w >= 3 ? 2 : 1) + 1, AU, 1); y += w >= 3 ? 4 : 3; } }
  // a rosette in each narrow dado
  for (const ox of [52, 116]) glyph(im, ox + 4, 106, '.ab.|acdb|bdca|.ba.', { a: AU[1], b: AU[2], c: AU[3], d: AU[1] });
  // the wear: a wide panel shrunk from its moulding (a raw line of wood along its head), the gilt bead rubbed through on a stile
  for (let x = 76; x < 102; x++) T(im, x, 21, WD, 3);
  for (let y = 56; y < 70; y++) T(im, 63, y, ST, 4);
  return roll(im, -3, -60);
}

export const ITEMS = [
  { k: 'dr_vermiculated', title: 'Vermiculated rustication: worm-tracked honey blocks', kind: 'wall', paint: vermiculated },
  { k: 'dr_stucco_quoins', title: 'Honey stucco with painted quoins and a gilt string course', kind: 'wall', paint: stuccoQuoins },
  { k: 'dr_espalier', title: 'Pear espaliered as a candelabrum on a narrow-brick garden wall', kind: 'wall', paint: espalier },
  { k: 'dr_yew_niche', title: 'Clipped yew hedge with a round-headed niche', kind: 'wall', paint: yewNiche },
  { k: 'dr_boiserie', title: 'Grey-and-gold boiserie with rococo panels', kind: 'wall', paint: boiserie },
];
