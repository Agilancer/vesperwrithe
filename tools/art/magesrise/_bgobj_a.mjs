// Mages' Rise background objects, 13 monumental landmarks (alpha, foot at the bottom centre, a step darker than what he touches; the brightest tenth of each
// stays under Straker's lit parts). One construction per landmark, shared with the strips through `_bgobj_kit.mjs`. Roster (key, size, what and why):
//  A  mrb_wardwright_tower ~126x354  THE WARDWRIGHT'S TOWER: a slim ablaq drum (96 across) on a battered plinth, rune string courses at each storey, a lit
//                                    lancet, the door frame with the Duke's padlocked chains crossed over it, a corbelled gallery whose WARD-RING of standing
//                                    stones rings the foot of a lozenge-slated cone, a crystal-pointed finial: the district's landmark (K.wardTower)
//  A  mrb_loggia           ~400x214  the loggia: five pointed horseshoe arches on paired colonnettes, ablaq spandrels with nail constellations, a rune frieze,
//                                    an upper gallery behind a jali balustrade with paired lancets, an iron eave (K.loggia)
//  A  mrb_college          ~360x354  a college front: two ablaq storeys of jali lancets round a relieved doorway, a corbel cornice, and on the roof ridge a
//                                    square bell stage with an open arcaded lantern under a slate cone
//  A  mrb_ward_gate        ~196x206  a ward-gate: a pointed horseshoe arch through an ablaq block, its passage dark, the Duke's ochre chains swagged across it
//                                    to a padlock, a ward-stone each side, royal-blue banners hung from the coping (K.wardGate)
//  B  mrb_crystal_shrine   ~300x220  a crystal outcrop of the Rise's bedrock, violet and ice prisms breaking out of its beds, a small ablaq shrine niche cut
//                                    into it with a capped ward-stone inside and steps up to it
//  B  mrb_ward_pylon       ~100x300  a ward-pylon: a tapering obelisk of ward-stone on a stepped plinth and a die with a nail constellation, brass bands, a
//                                    rune column glowing faintly, a pyramidion under a crystal capstone
//  B  mrb_bell_frame       ~320x220  a great ward-bell frame: dark oak posts on stone pads, two beams of graded bronze ward-bells, pull ropes, an eave of slate
//  B  mrb_stair_tower      ~150x330  a stair tower: a narrower drum whose slit lancets climb round it with the stair, a door at its foot, a wall stub at its side
//  B  mrb_twin_gate        ~380x330  a twin-tower gate: two ablaq drums with slate cones flanking a gate arch, a jali-railed gallery over the arch
//  C  mrb_stone_ring       ~400x150  a ring of standing ward-stones on a stepped round platform: the near stones tall and faceted, the far ones lower and darker
//                                    between them, a trilithon of two stones and a lintel over a flat altar stone
//  C  mrb_reading_hall     ~400x300  a domed reading hall: an ablaq hall front with three tall jali windows, a drum of small jali lights, a ribbed slate dome,
//                                    a little lantern and finial (no books shown: it is a hall of the wards)
//  C  mrb_blasted_tower    ~150x270  a warded tower broken by a spell: the same drum (K.wardTower) sheared off in a jagged break, its edge fused to glass,
//                                    blast rings seared round it, violet crystal grown in the wound, fallen blocks at its foot
//  C  mrb_ward_cistern     ~220x210  a cistern of ward water under a canopy: a rune-cut basin with level water (a faint violet sheen) on a stepped base,
//                                    four colonnettes (the back pair darker between the front), a slate cone, a bucket on a chain from the canopy's boss
// Part A: the Wardwright's tower, the loggia, the college front, the ward-gate.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, Dp, St, Pl, Mb, Ir, Gv, Gl, Bz } = K;

// 1: THE WARDWRIGHT'S TOWER (K.wardTower, the one design): ground storey 96 with the door his chains now bar, a storey of 88 with a lit lancet, the gallery
export const wardwrightTower = () => mk(150, 360, (T) => { const cx = 75, yb = 359;
  K.wardTower(T, cx, yb, { w: 96, h: 222, cap: 98, storeys: [96, 88], wins: [[1, 0, true]], chains: true, seed: 3, ring: 9, ringW: 12, ringH: 16 });
  // a brass ward-nail band round the shaft between the lancet and the gallery
  for (let x = cx - 44; x < cx + 44; x += 9) { const u = (x - cx) / 48; if (Math.abs(u) < 0.9) K.nail(T, x, yb - 222 + 18); } });

// 2: the loggia: five bays of the arcade over a plinth step, an upper gallery, terminal piers of plain dressed stone
export const loggia = () => mk(410, 230, (T) => { const yb = 229, x0 = 10, x1 = 400;
  K.loggia(T, x0, x1, yb - 4, { bays: [53, 129, 205, 281, 357], bw: 44, hJ: 74, top: 20, upper: 66, litUp: true, litBay: 3, seed: 4 });
  for (let x = x0 - 4; x < x1 + 4; x++) for (let y = yb - 4; y < yb; y++) T.px(x, y, at(Mb, 2.2 + (y === yb - 4 ? 1.3 : 0) + (x >= x1 + 2 ? 0.5 : 0)));
  for (const px of [x0, x1 - 8]) K.masonry(T, px, 20, px + 8, yb - 4, { chs: [12], band: () => [Mb, 2.5], bw: 8, seed: px }); });

// 3: a college front with its lantern tower
export const college = () => mk(370, 360, (T) => { const cx = 185, yb = 359, x0 = 10, x1 = 360, g = 96, u = 88, ey = yb - g - u - 12;
  K.ablaq(T, x0, ey, x1, yb, { ref: yb, seed: 21 });
  K.stringCourse(T, x0, x1, yb - g - 9, { h: 9, seed: 5, span: 104, off: 30 }); K.streaks(T, x0, x1, yb - g, 14, { seed: 3, dens: 0.3 });
  K.doorway(T, cx, yb, { stoop: 2, seed: 11, lintel: 'plain', tymp: 'nails' });   // a plain lintel, the ward-wrights' nail constellation in the tympanum
  for (const dx of [-130, -78, 78, 130]) K.lancet(T, cx + dx, yb - 42 - 34, 24, 34, { lit: dx === 78, grille: dx === 78 });
  for (const dx of [-140, -84, -28, 28, 84, 140]) K.lancet(T, cx + dx, yb - g - 42 - 36, 24, 36, { lit: dx === -84, grille: dx === -84 || dx === 28 || dx === 140 });
  K.damp(T, x0, x1, yb, 10, { seed: 4 });
  // the cornice: a corbel table under an iron-slated eave
  K.corbels(T, x0, x1, ey + 12, { p: 9, h: 8, R: Mb, b: 2.6 }); for (let x = x0; x < x1; x++) for (let j = 0; j < 12; j++) T.px(x, ey + j, at(Mb, 2.6 + (j === 0 ? 1 : j === 11 ? -1.2 : 0)));
  for (let x = x0 - 6; x < x1 + 6; x++) for (let j = 0; j < 7; j++) T.px(x, ey - 7 + j, at(Ir, 2 + (j === 0 ? 1.5 : j === 6 ? -1.4 : 0) + (K.pmod(x, 10) === 0 && j > 0 ? -0.8 : 0)));
  // the bell stage on the ridge: a square tower with long-and-short quoins, a pair of lancets, then an open arcaded lantern, a cone over it
  const tw = 70, ty = ey - 7, sb = ty - 52; K.ablaq(T, cx - tw / 2, sb, cx + tw / 2, ty, { ref: ty, seed: 22, pat: [1, 1, 0] });
  for (const s of [-1, 1]) for (let y = sb; y < ty; y++) { const k = Math.floor((ty - y) / 10), qw = k & 1 ? 5 : 8, xa = s < 0 ? cx - tw / 2 : cx + tw / 2 - qw; for (let x = xa; x < xa + qw; x++) T.px(x, y, (ty - y) % 10 === 0 ? Mb[0] : at(Mb, 2.7 + (x === xa + qw - 1 ? 0.6 : 0) + ((ty - y) % 10 === 9 ? 0.9 : 0))); }
  for (const dx of [-12, 12]) K.lancet(T, cx + dx, sb + 12, 14, 30, { t: 3, grille: false });
  K.stringCourse(T, cx - tw / 2 - 3, cx + tw / 2 + 3, sb - 8, { h: 8, runes: false });
  const lw = 56, lt = sb - 8 - 38; K.masonry(T, cx - lw / 2, lt, cx + lw / 2, sb - 8, { chs: [8], band: () => [Pl, 2.2], seed: 9, bw: 14 });
  for (const dx of [-16, 0, 16]) { const A = K.archShape(cx + dx, lt + 14, 10, { hs: 1, inset: 1, r: 9 }); for (let y = Math.floor(A.apex); y < sb - 10; y++) for (let x = cx + dx - 6; x < cx + dx + 6; x++) if (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx - dx) < A.jw)) T.px(x, y, 0); }
  // the lantern holds a small bronze bell seen through its middle opening
  K.bell(T, cx, lt + 18, 10, { runes: false });
  K.cone(T, cx, lt, lw + 4, 42, { seed: 6, fin: 9 }); });

// 4: the ward-gate barred by the Duke: the arch through an ablaq block (K.wardGate), banners of the Rise's guard hung from the coping either side of it
export const wardGate = () => mk(220, 230, (T) => { const cx = 110, yb = 229;
  K.wardGate(T, cx, yb, { gw: 64, gh: 92, bw: 176, bh: 168, seed: 6, stoneH: 60 });
  for (const s of [-1, 1]) K.banner(T, cx + s * 64 - 9, yb - 168 + 4, 18, 58, { ph: s, tail: 7 });
  // a crest of small ward-stones along the coping
  for (let i = 0; i < 7; i++) { const x = cx - 78 + i * 26; K.wardStone(T, x, yb - 168 - 7, 14 + (i % 2) * 4, 8, { kind: i % 3 === 1 ? 'needle' : 'blade', seed: 40 + i, runes: false, socket: false }); } });

export const ITEMS = [
  { k: 'mrb_wardwright_tower', title: "The Wardwright's tower: slim ablaq drum, the Duke's chains on its door, a ward-ring of stones round its slate cone", paint: wardwrightTower },
  { k: 'mrb_loggia', title: 'The loggia: pointed horseshoe arches on paired colonnettes, ablaq spandrels, a rune frieze, a jali-railed gallery', paint: loggia },
  { k: 'mrb_college', title: 'A college front: jali lancets in two ablaq storeys, a relieved doorway, a lantern bell stage under a slate cone', paint: college },
  { k: 'mrb_ward_gate', title: "A ward-gate barred by the Duke's padlocked chains, ward-stones and royal-blue banners either side", paint: wardGate },
];
