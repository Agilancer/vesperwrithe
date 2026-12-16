// Mages' Rise parallax, 22 strips, 512 wide (14 OPAQUE strips: their bottom row and top-left corner are opaque, for r.par far layers and r.bands back walls;
// 8 alpha SILHOUETTES over open sky, each standing on an opaque foot of the Rise's rock or roofs). The moon is painted in two strips only (par_tower_feet,
// par_stone_terrace); the castle is left to the Phobos sky (one castle). Roster (key, size, what and why):
//  A  par_tower_feet         512x256  the feet of the ward-towers: two great drums on their terrace, the Duke's chains on one door, more towers' cones beyond (moon)
//  A  par_loggia             512x224  the college loggia: pointed horseshoe arches on paired colonnettes, the rune frieze, the dome and cones over its roof
//  A  par_college_front      512x256  a college range: two storeys of ablaq, relieved doorways, a stair-tower drum between, its lantern beyond in the night
//  A  par_ward_gates         512x240  the ward-gate through the curtain of the Rise between two coned drums, the chains across it, the road up to it
//  B  par_crystal_outcrop    512x224  the Rise's fractured crystalline rock, groups of dim prisms breaking out of its joints, a shrine niche, towers above
//  B  par_stone_terrace      512x192  a terrace of ward-stones on a stepped round platform, the retaining wall under it, the moon over the far towers (moon)
//  B  par_rise_stair         512x256  the great stair of the Rise: flights climbing between ablaq landings, each flight from a landing to a landing
//  B  par_wardwright_court   512x240  the wardwrights' yard: ward-stones half dressed on skids and a banker, a block stack, the workshop front behind
//  B  par_scorched_walk      512x208  the walk where the wards fought: seared walls, a blasted tower's stump, fallen blocks, prisms grown in the wounds
//  C  par_glyph_hall         512x256  inside a reading hall: horseshoe-arched bays, jali windows, ward-niches and glyph-carved panels by turns, a rune frieze
//  C  par_bell_gallery       512x208  inside the belfry gallery: bell frames of graded ward-bells, open arches to the night between the piers
//  C  par_tower_spiral       512x256  inside a stair tower: the stair winding round its newel, its near half over the newel, its far half darker behind
//  C  par_ablaq_hall         512x224  inside an ablaq hall: deep bays under horseshoe arches, blue ward-eye banners hung high, ward-orb lamps (dim)
//  C  par_lattice_screen     512x192  the end of a hall: a great jali screen of eight-point stars with the night showing through, a dais before it
//  D  par_sil_towers         512x256  silhouette: the ward-towers of the Rise in three depths, their cones and rings, a few blue panes
//  D  par_sil_rise           512x240  silhouette: the hill of the Rise in terraces, colleges climbing it, the great dome on its crown
//  D  par_sil_bridges        512x224  silhouette: high pointed-arch bridges leaping between towers, walks along their tops
//  D  par_sil_colleges       512x208  silhouette: the colleges' roofline: flat gable ends, eave bands, lanterns, a bell-cote
//  E  par_sil_crystal_spires 512x240  silhouette: jagged crags with radiating groups of faceted dim prisms breaking out, far and near
//  E  par_sil_domes          512x208  silhouette: the reading halls' pointed domes and drums in two depths, their lanterns
//  E  par_sil_banners        512x224  silhouette: a wall-walk hung with blue ward-eye banners on poles, towers behind it
//  E  par_sil_veil           512x256  silhouette: the ward-veil, curtains of dim violet light hanging over the skyline of the Rise
// Part A: the four exteriors that carry the district's identity.
import * as P from './_parallax_kit.mjs';
const { K, W, strip, at, hash, pn, Dp, St, Cd, Sk, Pl, Mb, Ir, Gv, Gl } = P;

// a terrace parapet across the whole strip: an ablaq wall with a moulded coping, a jali panel between ward-stone posts every `p` px
export function parapet(B, yb, h, o = {}) { const p = o.p ?? 128, top = yb - h, posts = o.posts ?? Array.from({ length: Math.ceil(W / p) }, (_, i) => i * p); K.ablaq(B, 0, top, W, yb, { ref: yb, seed: o.seed ?? 3 });
  for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) B.px(x, top - 6 + j, at(Mb, 2.6 + (j === 0 ? 1.3 : j === 5 ? -1.2 : 0)));
  if (o.jali) for (let i = 0; i < posts.length; i++) { const x0 = posts[i], nx = i + 1 < posts.length ? posts[i + 1] : posts[0] + W, a = x0 + 18, b = nx - 18; for (let y = top + 4; y < yb - 6; y++) for (let x = a; x < b; x++) B.px(x, y, Dp[1]); K.lattice(B, a, top + 4, b, yb - 6, null, { p: 16, ox: 0, oy: top + 4, b: 2.6 }); for (let x = a - 1; x <= b; x++) { B.px(x, top + 3, Mb[1]); B.px(x, yb - 6, Mb[4]); } }
  for (const x0 of posts) K.wardStone(B, x0, top - 6, o.sh ?? 30, 14, { kind: 'blade', seed: x0 + 3, small: true });
  K.damp(B, 0, W, yb, 8, { seed: 5 }); }
// paving under the foot: level slabs in the marble ramp, joints every slab, the front edge lit
export function paving(B, y0, H, o = {}) { for (let y = y0; y < H; y++) for (let x = 0; x < W; x++) { const row = Math.floor((y - y0) / 5), j = K.pmod(x + row * 23, o.sw ?? 32) === 0; B.px(x, y, j ? at(Mb, 0.8) : at(Mb, (o.b ?? 1.9) + (y === y0 ? 1.2 : 0) - (y - y0) * 0.05)); } }

// A1: the feet of the ward-towers
export const towerFeet = strip(256, { moon: [446, 38, 10], stars: [120, 26] }, [
  { t: 0.62, fn: (B) => { for (const [x, h, sd] of [[24, 210, 1], [262, 236, 2], [356, 196, 3]]) K.wardTower(B, x, 300, { w: 62, h, cap: 74, storeys: [96, 88], wins: [[2, 0, x === 262]], door: false, seed: sd, ring: 8, ringW: 9 }); } },
  // the towers' terrace stands at the parapet's coping, so their doors (72 px) show whole over it; the chained door has its head of voussoirs, the other a joggled lintel
  { t: 0.3, fn: (B, H) => { const yb = H - 8 - 34; K.ablaq(B, 0, 150, W, yb, { ref: yb, seed: 12 }); for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) B.px(x, 143 + j, at(Mb, 2.6 + (j === 0 ? 1.3 : j === 6 ? -1.2 : 0)));
      K.streaks(B, 0, W, 150, 16, { seed: 4 }); for (const x of [208, 316, 466]) K.lancet(B, x, 158, 22, 32, { lit: x === 466 });
      K.wardTower(B, 112, yb, { w: 100, h: 330, storeys: [96, 88, 88], wins: [[1, 0, false], [2, 0, true]], door: true, chains: true, seed: 21 });
      K.wardTower(B, 380, yb, { w: 92, h: 330, storeys: [96, 88, 88], wins: [[1, 0, false]], door: true, doorHead: 'joggle', seed: 22 }); } },
  // the parapet's ward-stone posts stand clear of both doors (the chained door's right jamb ends at 140, its nearest post at 178)
  { t: 0.06, fn: (B, H) => { parapet(B, H - 8, 28, { jali: true, posts: [36, 178, 300, 450], seed: 31 }); paving(B, H - 8, H); } },
]);

// A2: the college loggia (one design with mrb_loggia), the dome of a reading hall and the cones of towers over its roof
// each bay its own: a ward-orb hung in the arch, a ward-stone on the bench, a crystal in a niche of the back wall, a banner, or only the stencilled wall
const bayFill = (T, cx, ys, yb, i) => { const k = [2, 0, 1, 3, 4, 0, 1, 2][i % 8];
  if (k === 0) { for (let y = ys - 22; y < ys - 6; y++) T.px(cx, y, ((y >> 1) & 1) ? Ir[2] : Ir[1]); K.orb(T, cx, ys - 6, 5, { lit: i === 1 }); }
  else if (k === 1) K.wardStone(T, cx, yb - 12, 38, 12, { kind: i < 4 ? 'capped' : 'holed', seed: i + 3, small: true });
  else if (k === 2) { const A = K.archShape(cx, yb - 52, 16, { hs: 2, inset: 1, r: 14 }); for (let y = Math.floor(A.apex); y < yb - 36; y++) for (let x = cx - 9; x < cx + 9; x++) if (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw)) T.px(x, y, Dp[0]);
    for (let x = cx - 10; x < cx + 10; x++) { T.px(x, yb - 36, Mb[4]); T.px(x, yb - 35, Mb[2]); } K.cluster(T, cx, yb - 37, 18, { n: 4, seed: i + 11, spread: 0.9, R: Gv, b: 1.0, wk: 0.22 }); }
  else if (k === 3) K.banner(T, cx - 8, ys - 14, 16, 46, { ph: i }); };
export const loggia = strip(224, { stars: [70, 18] }, [
  { t: 0.6, fn: (B) => { const D = K.dome(B, 330, 92, 70, { ribs: 14 }); K.drum(B, 330, 140, 92, 140, { chs: K.ABLAQ.chs, band: K.ablaqBand(), seed: 2 }); for (const x of [70, 150]) K.wardTower(B, x, 300, { w: 58, h: 228, cap: 70, storeys: [96], wins: [], door: false, seed: x, ring: 8, ringW: 9 }); } },
  { t: 0.12, fn: (B, H) => { const yb = H - 8, bays = []; for (let i = 0; i < 8; i++) bays.push(32 + i * 64); K.loggia(B, 0, W, yb, { bays, bw: 44, hJ: 74, top: yb - 140, seed: 7, bayFill, soffit: true });
      for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) B.px(x, yb - 148 + j, at(Ir, 2 + (j === 0 ? 1.4 : j === 7 ? -1.4 : 0) + (K.pmod(x, 16) === 0 && j > 0 && j < 7 ? -0.8 : 0))); paving(B, yb, H); } },
]);

// A3: a college range: two storeys of ablaq with relieved doorways, a stair-tower drum standing forward between two ranges, the lantern tower beyond
export const collegeFront = strip(256, { stars: [60, 14] }, [
  { t: 0.6, fn: (B) => { const cx = 140, tw = 62, ty = 120; K.ablaq(B, cx - tw / 2, ty - 50, cx + tw / 2, 300, { ref: 300, seed: 2, pat: [1, 1, 0] }); for (const dx of [-11, 11]) K.lancet(B, cx + dx, ty - 40, 13, 28, { t: 3, grille: false, lit: dx > 0 });
      K.stringCourse(B, cx - tw / 2 - 3, cx + tw / 2 + 3, ty - 58, { h: 8, runes: false }); K.masonry(B, cx - 24, ty - 96, cx + 24, ty - 58, { chs: [8], band: () => [Pl, 2.2], seed: 9, bw: 12 }); for (const dx of [-12, 0, 12]) for (let y = ty - 90; y < ty - 64; y++) for (let x = cx + dx - 3; x < cx + dx + 3; x++) B.px(x, y, Dp[0]); K.cone(B, cx, ty - 96, 52, 40, { seed: 6, fin: 9 }); } },
  { t: 0.14, fn: (B, H) => { const yb = H - 6, g = 96, u = 88, ey = yb - g - u - 12;
      K.ablaq(B, 0, ey, W, yb, { ref: yb, seed: 21 }); K.stringCourse(B, 0, W, yb - g - 9, { h: 9, seed: 5 }); K.streaks(B, 0, W, yb - g, 14, { seed: 3, dens: 0.25 });
      for (const cx of [128, 384]) K.doorway(B, cx, yb, { stoop: 2, seed: cx, relieve: true });
      for (const dx of [52, 200, 308, 456]) K.lancet(B, dx, yb - 42 - 34, 24, 34, { grille: false });
      for (const dx of [52, 128, 200, 308, 384, 456]) K.lancet(B, dx, yb - g - 42 - 36, 24, 36, { lit: dx === 128, grille: dx === 128 || dx === 384 });
      K.corbels(B, 0, W, ey + 12, { p: 8, h: 8, R: Mb, b: 2.6 }); for (let x = 0; x < W; x++) for (let j = 0; j < 12; j++) B.px(x, ey + j, at(Mb, 2.6 + (j === 0 ? 1 : j === 11 ? -1.2 : 0)));
      for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) B.px(x, ey - 7 + j, at(Ir, 2 + (j === 0 ? 1.5 : j === 6 ? -1.4 : 0) + (K.pmod(x, 16) === 0 && j > 0 ? -0.8 : 0)));
      K.damp(B, 0, W, yb, 10, { seed: 4 }); paving(B, yb, H); } },
  { t: 0.04, fn: (B, H) => { K.wardTower(B, 256, H - 6, { w: 76, h: 270, storeys: [96, 88], wins: [], door: true, seed: 33 }); for (let i = 0; i < 4; i++) { const th = -1.1 + i * 0.6; K.slit(B, 256 + Math.sin(th) * 32, H - 6 - 124 - i * 15, Math.max(3, Math.round(6 * Math.cos(th))), 15); } } },
]);

// A4: the ward-gate in the curtain of the Rise between two coned drums (one design with mrb_twin_gate / mrb_ward_gate), the road up to it
export const wardGates = strip(240, { stars: [50, 12] }, [
  { t: 0.62, fn: (B) => { for (const [x, h] of [[40, 190], [470, 210]]) K.wardTower(B, x, 280, { w: 58, h, cap: 66, storeys: [96], wins: [], door: false, seed: x, ring: 8, ringW: 9 }); } },
  { t: 0.16, fn: (B, H) => { const yb = H - 8, cx = 256, top = 106; K.ablaq(B, 0, top, W, yb, { ref: yb, seed: 41 });
      for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) B.px(x, top - 7 + j, at(Mb, 2.6 + (j === 0 ? 1.4 : j === 6 ? -1.3 : 0))); K.streaks(B, 0, W, top, 18, { seed: 6 });
      K.wardGate(B, cx, yb, { gw: 64, gh: 92, bw: 120, bh: 140, seed: 6, stones: false });
      for (const s of [-1, 1]) K.wardTower(B, cx + s * 106, yb, { w: 74, h: 150, cap: 62, storeys: [96], wins: [[1, 0, s > 0]], door: false, seed: 50 + s, ring: 8, ringW: 10, ringH: 13 });
      for (const x of [60, 452]) { K.lancet(B, x, yb - 42 - 34, 24, 34, {}); }
      K.damp(B, 0, W, yb, 10, { seed: 7 }); paving(B, yb, H, { sw: 32 }); } },
  { t: 0.04, fn: (B, H) => { for (const x of [130, 196, 316, 382]) K.wardStone(B, x, H - 4, 40 + (x % 3) * 4, 14, { kind: x < 256 ? 'blade' : 'needle', seed: x, small: true }); } },
]);

export const ITEMS = [
  { k: 'par_tower_feet', title: 'The feet of the ward-towers: two great drums on their terrace, the Duke\'s chains on one door, cones beyond under the moon', paint: towerFeet },
  { k: 'par_loggia', title: 'The college loggia: pointed horseshoe arches on paired colonnettes, the rune frieze, a dome and cones over its roof', paint: loggia },
  { k: 'par_college_front', title: 'A college range of ablaq: relieved doorways, two storeys of lancets, a stair-tower drum, the lantern tower beyond', paint: collegeFront },
  { k: 'par_ward_gates', title: 'The ward-gate through the curtain of the Rise between two coned drums, the Duke\'s chains across it, ward-stones by the road', paint: wardGates },
];
