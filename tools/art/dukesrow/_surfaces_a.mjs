// Dukes' Row surfaces, part A: the first five walls (rustication, stucco, the espalier, the yew, the boiserie).
// ROSTER (25: walls 11, floors 8, ceilings 6, no stairs; 128 x 128 unless marked, seamless both ways)
//  walls (A, B): the back wall behind him, a step under what he touches
//   dr_vermiculated     Vermiculated rustication      big honey blocks, chamfered V-joints and a smooth drafted margin round a face
//                                                     worm-tracked in meandering grooves (each block its own tracks), dirt and moss low in them
//   dr_stucco_quoins    Honey stucco, painted quoins  256: a smooth honey render, a moulded string course with a gilt fillet once per
//                                                     storey, painted long-and-short quoins flaking, water streaks under the course, a crack
//   dr_espalier         Espaliered pear on brick      a pear trained as a joined candelabrum on wires, pear leaves alternate on spurs, dull pears,
//                                                     on a warm narrow-brick garden wall in English garden-wall bond; one unpruned water shoot
//   dr_yew_niche        Clipped yew with a niche      256: a clipped yew in two tiers (slanted planes, small leaf clusters, unclipped sprigs), a niche,
//                                                     its lit west reveal, its dark soffit and an empty honey plinth
//   dr_boiserie         Grey-and-gold boiserie        grey painted panelling: cornice, rococo-headed panels with gilt beads and cartouches,
//                                                     narrow panels with gilt drops, dado and skirting; a shrinkage line, worn gilt
//   dr_damask           Plum damask silk              (B) a silk wall in an ogival damask, pomegranate and palmette in two plum sheens,
//                                                     half-drop, gilt fillets at the panel seams, a faded fold
//   dr_treillage        Treillage arcade              (B) green-painted trellis architecture: lattice pilasters, a round arch of laths,
//                                                     a diamond lattice behind, climbing jasmine in clusters of small stars
//   dr_railing_screen   Gilded railing screen         (B) 256: a wrought-iron screen on a honey dwarf wall: round bars, rails with gilt
//                                                     collars, spear finials 110 px up, only the dark yews above them
//   dr_bossage          Bossaged basement             (B) smooth banded rustication in a dusk buff: long low courses, deep V-joints, dirt streaks
//                                                     out of the lower bevels, a grating-free plain face
//   dr_trompe_arcade    Trompe-l'oeil garden wall     (B) 256: a painted false arcade on honey stucco, gilt fillets, a painted view gone dim (an
//                                                     avenue of limes, a basin), the paint off in three patches at the crack and damp foot
//   dr_grotto           Shell-and-tufa grotto         (B) dark porous tufa lumps, pitted, lit upper right; a border and a rosette of scallops,
//                                                     cockles, damp seeps, dull (not the Wharf's oyster tabby)
//  floors (C): row 0 is the lit walking crust; the engine shows the top 32 rows, so the section's story is told there
//   dr_raked_gravel     Raked gravel, box edging      the raked crust (the rake's comb in profile) over a clipped box edging (a lit crest),
//                                                     its roots in loam, a hardcore
//   dr_pebble_mosaic    Pebble mosaic on edge         rounded pebble ends in dark lime mortar, a pale scroll through dark ends, lit tops only
//   dr_carriage_kerb    Carriage kerb                 a honey lampstone kerb with a moulded bullnose behind a band of rolled gravel
//   dr_terrace_flags    Terrace flags, drain grate    thick honey flags on a mortar bed, a flush gilt-bronze grate over a channel once a tile
//   dr_marquetry        Marquetry floor in section    an interlaced strapwork inlay on the board edge, oak boards, joists with pugging, the
//                                                     ceiling of the room below with a gilt bead
//   dr_mown_turf        Mown turf on a rolled bed     a close-mown sward in blade clusters, the root thatch, rolled loam and sand in ruled layers
//   dr_orangery_tiles   Orangery tiles, hypocaust     square terracotta tiles on a lime bed over the warm-air flues of the orangery, brick pilae
//   dr_crushed_brick    Lead-edged crushed brick      a parterre path of crushed brick in lead-edged compartments (one of coal), on hoggin
//  ceilings (D): the soffit is the last rows (the engine shows the bottom 32)
//   dr_ceil_coffers     Coffered stucco, gilt roses   deep honey coffers in section: moulded beams, gilt beads, a gilt rosette in each coffer
//   dr_ceil_pleached    Pleached limes overhead       small leaf clusters, the trained limbs under them on an iron bar, the clipped underside
//   dr_ceil_painted_sky Painted sky, cracked          a plaster ceiling painted as a day sky gone dim, clouds, a crack, one flake, a gilt cove
//   dr_ceil_trellis     Treillage tunnel              the inside of a trellis barrel: hoops, diamond laths closing toward the crown, jasmine
//   dr_ceil_porch       Gilt-ribbed porch soffit      a porch's arcade of segmental arch heads in grey stone, gilt-ribbed intrados, keystones
//   dr_ceil_canopy      Velvet canopy, tassels        a plum velvet canopy gathered to a gilt valance rail, swags with gilt fringe and tassels
import { recolour, darken, Z, P, G, T, glyph, h3, fit, bandNoise, mask, mi, despeckle, emboss, crack, streak, moss, beadRow, fillet, mould, mouldV, foliage, leaf3,
  barV, barH, cyl, pebble, lift, roll, fbm, streakNoise, clipped, passes, shell, cscroll, mkI, wrap, idx, LS, CR, LM, AU, IR, CP, GV, ST, LF, GR, BK, WD, FS, FC, BN, GG, HL, DP, EA, GM, BZ } from './_surfaces_kit.mjs';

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
  const S = 128, im = mkI(S, LS, 2);
  // the wall: courses of 4 (brick 3 + joint 1); every fourth course is headers; mellow, a narrow family of warm browns at the night's
  // value, a few bricks lit along their top arris, a few burnt
  const BRK = [[FS, 3], [FS, 3], [FS, 3], [FS, 2], [FC, 1], [FS, 3], [LS, 3], [FS, 3]];
  for (let c = 0; c < S / 4; c++) { const hdr = c % 4 === 3, ws = fit(S, hdr ? [5] : [10, 9, 10, 11, 10], c + 3), off = hdr ? (c % 8 === 3 ? 0 : 2) : (c % 2) * 5 + 1; let x = off;
    ws.forEach((w, k) => { const [R, t0] = BRK[Math.floor(h3(c, k, 5) * BRK.length)], burnt = h3(c, k, 6) < 0.15, lit = h3(c, k, 7) < 0.3;
      for (let i = 0; i < w - 1; i++) for (let j = 0; j < 3; j++) { let t = t0; if (j === 0 && lit && i > 0) t += 1; if (burnt && j > 0 && i < w - 3) t -= 1; T(im, x + i, c * 4 + j, R, t); }
      for (let j = 0; j < 3; j++) T(im, x + w - 1, c * 4 + j, LS, 2);
      x += w; });
    for (let x2 = 0; x2 < S; x2++) T(im, x2, c * 4 + 3, h3(x2 >> 2, c, 8) < 0.7 ? LM : LS, h3(x2 >> 2, c, 8) < 0.7 ? 0 : 2); }
  // the training wires, every 24, on vine-eyes driven into the joints
  const WIRES = [6, 30, 54, 78, 102, 126];
  for (const wy of WIRES) { for (let x = 0; x < S; x++) T(im, x, wy, IR, 2); for (let x = 9; x < S; x += 40) glyph(im, x, wy - 1, 'ab|cd', { a: IR[3], b: IR[4], c: IR[1], d: IR[2] }); }
  // the tree, trained as a joined candelabrum: the old leader up the middle; at 98 an arm each way to the inner uprights (48, 80);
  // at 114 an arm out of each inner upright to the outer uprights (32, 96); every upright runs on up into the elbow of the tier above,
  // so no arm stops short and the lattice closes. Bark lit on its east side and top, dark on its west and foot
  const cx = 64, gn = bandNoise(S, 121, 5, 9, 8), BKC = [LS[1], GM[0], GM[1]];
  const up = (x, y0, y1, w, old) => { for (let y = y0; y < y1; y++) { const bul = old ? (gn(x, y) > 0.45 ? 1 : 0) : 0; for (let i = -bul; i < w; i++) P(im, x + i, y, BKC[i <= 0 ? 0 : i === w - 1 ? 2 : 1]); } };
  const arm = (x0, x1, y, w) => { for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) for (let j = 0; j < w; j++) P(im, x, y + j, BKC[j === 0 ? 2 : j === w - 1 ? 0 : 1]); };
  const elbow = (x, y, dir, r) => { for (let a = 0; a <= 20; a++) { const th = (a / 20) * Math.PI / 2, ex = x + dir * Math.round(Math.sin(th) * r), ey = y - Math.round(Math.cos(th) * r);
      for (let k = 0; k < 3; k++) P(im, ex, ey + k, BKC[k === 0 ? 2 : k === 2 ? 0 : 1]); } };
  for (const ux of [31, 47, 79, 95]) up(ux, 0, S, 3, false);
  up(cx - 2, 0, S, 5, true);
  for (let y = 1; y < S; y += 6) { T(im, cx, y, LS, 1); T(im, cx, y + 1, LS, 1); }                                    // fissures in the old leader
  for (const dir of [-1, 1]) { arm(cx + dir * 3, cx + dir * 12, 98, 3); elbow(cx + dir * 12, 98, dir, 4);             // tier one, off the leader
    arm(cx + dir * 18, cx + dir * 28, 114, 3); elbow(cx + dir * 28, 114, dir, 4); }                                    // tier two, off the inner uprights
  // ties of bast where an upright crosses a wire
  for (const wy of WIRES) for (const x of [32, 48, 80, 96, 64]) glyph(im, x - 2 + (x === 64 ? -1 : 0), wy, x === 64 ? 'abbbbba' : 'abbba', { a: GM[0], b: GM[1] });
  // pear leaves: alternate on short spurs, each an oval 3 x 2 lit along its upper edge, a step darker under; the stub of the spur in bark
  const leaf = (x, y) => { T(im, x, y, GR, 4); T(im, x + 1, y, GR, 5); T(im, x + 2, y, GR, 4); T(im, x, y + 1, GR, 2); T(im, x + 1, y + 1, GR, 3); T(im, x + 2, y + 1, GR, 3); };
  const busy = (y) => WIRES.some((wy) => Math.abs(wy - y) < 2) || (y > 93 && y < 102) || (y > 109 && y < 118);
  for (const [ux, w, ph] of [[31, 3, 0], [47, 3, 3], [62, 5, 1], [79, 3, 4], [95, 3, 2]]) for (let y = ph, k = 0; y < S; y += 4, k++) { if (busy(y) || busy(y + 1)) continue;
    if (k % 2) { T(im, ux + w, y + 1, GM, 0); leaf(ux + w + 1, y); if (k % 4 === 1 && !busy(y - 2)) leaf(ux + w + 3, y - 2); } else { T(im, ux - 1, y + 1, GM, 0); leaf(ux - 4, y); if (k % 4 === 2 && !busy(y - 2)) leaf(ux - 6, y - 2); } }
  for (const [x0, x1, ay] of [[52, 60, 98], [68, 76, 98], [36, 44, 114], [84, 92, 114]]) for (let x = x0, k = 0; x <= x1; x += 4, k++) { T(im, x, ay - 1, GM, 0); leaf(x - (k % 2 ? 0 : 2), ay - 3); }
  // the pears, dull and russet, hanging from spurs: three on the first tier, two on the second
  const pear = (x, y) => glyph(im, x, y, '.s..|.bl.|bbbl|dbbl|.dd.', { s: LS[1], b: BZ[3], l: BZ[4], d: BZ[2] });
  for (const [x, y] of [[50, 101], [74, 101], [66, 66], [34, 117], [90, 117]]) pear(x, y);
  // the water shoot: a whippy unpruned shoot off the west outer upright, leaning out, leafy to its tip
  for (let j = 0; j < 30; j++) { const x = 30 - Math.round(j * 0.45 + (j / 30) ** 2 * 4), y = 88 - j; T(im, x, y, WD, j < 6 ? 2 : 3); if (j < 14) T(im, x + 1, y, WD, 1); if (j % 5 === 2) leaf(x + (j % 10 === 2 ? 1 : -3), y - 1); }
  return im;
}

// 4. a clipped yew hedge (256): two tiers to a tile (the hedge steps back at rows 60 and 188); each tier's face a tight field of small
// rounded leaf clusters (2..3 px, lit at their upper right, a step darker under), its broad planes cut on the slant by the shears (each
// plane its own tone), lighter under the step and falling darker to a shaded foot; the step's crest lit only in short broken lengths;
// a few sprigs left unclipped; one round-headed niche with a lit west reveal, a dark soffit and an empty honey plinth on its sill
function yewNiche() {
  const S = 256, im = mkI(S, LF, 1), YW = [LF[0], LF[1], LF[2], LF[3], GR[3], GR[4]], T0 = 60;
  const tierOf = (y) => { const r = wrap(y - T0, S); return [Math.floor(r / 128), (r % 128) / 128]; };
  const nx = 113, nw = 30, ny = 136, nr = 15, sill = 176;           // niche: west edge, inner width, springing, radius, sill
  const inN = (x, y) => { x = wrap(x, S); y = wrap(y, S); if (x < nx || x >= nx + nw || y >= sill) return false; if (y >= ny) return true; return Math.hypot(x + 0.5 - (nx + nw / 2), y + 0.5 - ny) <= nr; };
  // the planes: per tier, widths 24..48 across the tile, their edges on the slant the shears took
  const planes = [0, 1].map((k) => { const ws = fit(S, (i, q) => 24 + Math.floor(q * 25), 300 + k), at = []; let x = 0; ws.forEach((w, i) => { const o = h3(k, i, 301); for (let j = 0; j < w; j++) at[x + j] = o < 0.3 ? 0.6 : o < 0.7 ? 0 : -0.6; x += w; }); return at; });
  const level = (x, y) => { if (inN(x, y)) return x - nx < 3 && y > ny - 4 ? 2.4 : 1;
    const [k, v] = tierOf(y), off = planes[k][wrap(x - Math.round(v * 128 * (k ? 0.5 : -0.5)), S)]; let L = 3.2 - v * 1.2 + off; if (v > 0.88) L -= 1.2; return L; };
  // the ground between the clusters, a step and more under them
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, YW[Math.max(0, Math.min(5, Math.round(level(x, y) - 1.3)))]);
  // the clusters: on a jittered grid of 3, each 2 x 2 or a rounded 3 (a plus), lit upper right, darker under
  const put = (x, y, L) => P(im, x, y, YW[Math.max(0, Math.min(5, Math.round(L)))]);
  for (let gy = 0; gy < S; gy += 3) for (let gx = 0; gx < S; gx += 3) { const cx = gx + ((gy / 3) & 1) + Math.floor(h3(gx, gy, 311) * 2), cy = gy + Math.floor(h3(gy, gx, 312) * 2), r = h3(cx, cy, 313);
    const L = level(cx, cy) + (h3(cy, cx, 314) - 0.5) * 0.8;
    if (r < 0.5) { put(cx, cy, L); put(cx + 1, cy, L + 0.8); put(cx, cy + 1, L - 0.8); put(cx + 1, cy + 1, L - 0.2); }
    else { put(cx + 1, cy, L + 0.8); put(cx, cy + 1, L - 0.4); put(cx + 1, cy + 1, L); put(cx + 2, cy + 1, L + 0.4); put(cx + 1, cy + 2, L - 0.9); } }
  // the step: the crest of the lower tier lit in short lengths (the clipped edge undulating), dipping between them, the upper tier's
  // shaded foot over it
  for (const y0 of [T0, T0 + 128]) { const ws = fit(S, (i, q) => 22 + Math.floor(q * 10), 320 + y0); let x = 0;
    ws.forEach((w, i) => { const gap = 4 + Math.floor(h3(i, y0, 321) * 4), lit = Math.min(w - gap, 26);
      for (let j = 0; j < w; j++) { const X = x + j; if (inN(X, y0)) continue; if (j < lit) { P(im, X, y0, j === 0 || j === lit - 1 ? YW[4] : YW[5]); P(im, X, y0 + 1, YW[4]); if (j % 7 === 3 && j < lit - 2) { P(im, X, y0 - 1, YW[4]); P(im, X + 1, y0 - 1, YW[4]); } }
        else { P(im, X, y0, YW[2]); P(im, X, y0 + 1, YW[3]); } }
      x += w; }); }
  // the niche: its edges in deep shade under the head and along the east side
  for (let y = ny - nr; y < sill; y++) for (let x = nx; x < nx + nw; x++) { if (!inN(x, y)) continue; if (!inN(x + 1, y) || !inN(x, y - 1) || !inN(x + 2, y) || !inN(x, y - 2)) P(im, x, y, YW[0]); }
  // the arris of the opening: the clipped edge west of the opening and over its head faces the light; the east edge is in shade
  for (let y = ny - nr - 1; y < sill; y++) for (let x = nx - 1; x <= nx + nw; x++) { if (inN(x, y)) continue; const e = inN(x - 1, y), h = inN(x, y + 1), w = inN(x + 1, y);
    if (w || (h && x >= nx + nw / 2 - 6)) P(im, x, y, YW[4]); else if (e || h) P(im, x, y, YW[2]); }
  // the clipped sill: its top lit over most of its length, the hedge face falling under it
  for (let x = nx - 2; x < nx + nw + 2; x++) { P(im, x, sill, x > nx + 2 && x < nx + nw + 1 ? YW[4] : YW[3]); P(im, x, sill + 1, YW[3]); P(im, x, sill + 2, YW[1]); }
  // an empty pedestal on the sill (the statue sold): a square shaft with a moulded cap and base, honey stone in the niche's shade
  { const px = nx + 10, pw = 10; mould(im, px - 2, px + pw + 2, sill - 24, [[LS, 4], [LS, 3], [LS, 2]]);
    for (let j = 0; j < 16; j++) for (let i = 0; i < pw; i++) T(im, px + i, sill - 21 + j, LS, i === 0 ? 1 : i >= pw - 2 ? 3 : 2);
    mould(im, px - 1, px + pw + 1, sill - 5, [[LS, 3], [LS, 2]]); mould(im, px - 2, px + pw + 2, sill - 3, [[LS, 4], [LS, 3], [LS, 1]]);
    for (let i = 2; i < 6; i++) T(im, px + i, sill - 25, LF, 3); T(im, px + 3, sill - 26, GR, 2); T(im, px + 4, sill - 26, GR, 3); }   // moss where the statue's foot stood
  // sprigs the shears missed: little upward tufts standing proud of the face, on their own stems
  for (const [x, y, h] of [[34, 22, 9], [190, 84, 8], [76, 110, 7], [226, 230, 9], [160, 18, 7]]) {
    for (let j = 0; j < h; j++) T(im, x + (j > h - 3 ? 1 : 0), y - j, WD, j < 2 ? 2 : 3);
    for (let j = 1; j < h; j += 2) { glyph(im, x - 3, y - j - 1, 'abb', { a: GR[2], b: GR[4] }); glyph(im, x + 1, y - j, 'bba', { a: GR[3], b: GR[4] }); } glyph(im, x, y - h - 1, 'ab|bc', { a: GR[4], b: GR[4], c: GR[3] }); }
  // no lone pixel: one none of whose four neighbours matches it takes the colour of the one under it
  for (let q = 0; q < 3; q++) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const c = G(im, x, y); if (c !== G(im, x - 1, y) && c !== G(im, x + 1, y) && c !== G(im, x, y - 1) && c !== G(im, x, y + 1)) P(im, x, y, G(im, x, y + 1)); }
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
