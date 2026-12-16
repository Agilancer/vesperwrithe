// Mages' Rise parallax, part B: five exteriors of the Rise itself (roster in _parallax_a.mjs).
import * as P from './_parallax_kit.mjs';
import { paving } from './_parallax_a.mjs';
const { K, W, strip, at, hash, pn, Dp, St, Cd, Sk, Pl, Mb, Ir, Gv, Gl, Ic, Bk, Wd, Rg } = P;

// a far skyline of the Rise for the back layers: the reading hall's dome on its drum and ward-towers' cones, at life size (only their tops show)
const farRise = (B, y, o = {}) => { const dx = o.dx ?? 0; K.drum(B, 300 + dx, 128, y - 40, y + 60, { chs: K.ABLAQ.chs, band: K.ablaqBand(), seed: 2 }); K.dome(B, 300 + dx, y - 47, 62, { ribs: 14 });
  for (const [x, h] of o.towers ?? [[90, 0], [180, 24], [446, 10]]) K.wardTower(B, x + dx, y + 150 + h, { w: 56, h: 210, cap: 68, storeys: [96], wins: [], door: false, seed: x, ring: 8, ringW: 9 }); };
// a retaining wall face: ablaq under a moulded coping, weep-holes every `p` px with the stain each one has run down the face, damp at the foot
const retaining = (B, top, yb, o = {}) => { K.ablaq(B, 0, top, W, yb, { ref: yb, seed: o.seed ?? 5 }); for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) B.px(x, top - 7 + j, at(Mb, 2.6 + (j === 0 ? 1.4 : j === 1 ? 0.4 : j === 6 ? -1.3 : 0)));
  const p = o.p ?? 64; for (let x0 = (o.ox ?? 20); x0 < W + (o.ox ?? 20); x0 += p) { const wy = yb - (o.wy ?? 20); for (let y = wy; y < wy + 4; y++) for (let x = x0; x < x0 + 5; x++) B.px(x, y, Dp[0]); for (let x = x0; x < x0 + 5; x++) B.px(x, wy + 4, Mb[3]);
    for (let x = x0; x < x0 + 5; x++) { const L = 6 + Math.round(hash(x, 1, 3) * 7); for (let j = 0; j < L; j++) { const c = B.get(x, wy + 5 + j); if (c >>> 24) B.px(x, wy + 5 + j, K.lit(c, -1)); } } }
  K.damp(B, 0, W, yb, 8, { seed: 6 }); };

// B1: the Rise's own rock: fractured crystalline masses (two joint sets crossing at 30..60 degrees, each block two faces, the one up to the moon lit), dim
// violet prisms breaking out of its joints in radiating groups and outnumbering the rock on the skyline; the shrine niche cut into it (one design with
// mrb_crystal_shrine); towers above
export const crystalOutcrop = strip(224, { stars: [80, 18] }, [
  { t: 0.62, fn: (B) => farRise(B, 92, { towers: [[60, 0], [150, 30], [420, 12]] }) },
  { t: 0.2, fn: (B, H) => { const yb = H - 10, top = (x) => yb - 46 - pn(x, 256, 4) * 70 - pn(x, 64, 5) * 30;
      const C = K.crag(B, 0, W, top, yb, { seed: 7, b: 1.8 });
      const at2 = (x) => C.top(x);
      K.outbreak(B, [[66, at2(66) + 12, 120, -0.08, 7, 3], [190, at2(190) + 10, 82, 0.3, 5, 5], [262, at2(262) + 10, 70, -0.3, 4, 9], [462, at2(462) + 12, 112, 0.12, 6, 11],
        [126, yb - 44, 40, 0.5, 3, 13], [220, yb - 30, 34, -0.45, 3, 17], [430, yb - 40, 36, -0.4, 3, 19], [500, yb - 56, 30, 0.45, 3, 23]], { R: Gv, b: 1.05 });
      K.shrineNiche(B, 360, yb, 40); } },
  { t: 0.04, fn: (B, H) => { const y0 = H - 10; K.ablaq(B, 0, y0 - 8, W, y0, { ref: y0, seed: 9 }); for (let x = 0; x < W; x++) { B.px(x, y0 - 9, Mb[4]); B.px(x, y0 - 8, Mb[3]); } paving(B, y0, H); } },
]);

// B2: a terrace of ward-stones (one design with mrb_stone_ring) on its retaining wall, the moon low over the far towers
export const stoneTerrace = strip(192, { moon: [86, 30, 9], stars: [70, 16] }, [
  { t: 0.64, fn: (B) => farRise(B, 96, { dx: 40, towers: [[150, 20], [230, 4], [420, 30]] }) },
  { t: 0.2, fn: (B) => { K.stoneRing(B, 300, 152, 128, { hk: 0.72 }); for (const x of [40, 120]) K.wardStone(B, x, 152, 44, 16, { kind: x < 100 ? 'needle' : 'blade', seed: x }); } },
  { t: 0.05, fn: (B, H) => { retaining(B, 152, H - 4, { p: 64, wy: 18, seed: 14 }); for (let y = H - 4; y < H; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Mb, 1.8 + (y === H - 4 ? 1 : 0))); } },
]);

// a FLIGHT of steps built against a wall, rising from (xa, ya) to (xb, yt): each step a dressed block (its tread lit, its riser a step darker) on a solid
// mass coursed with the steps down to the ground (gy) in ablaq, pale and dark courses by turns; the mass casts its shadow down and to the left onto the wall behind (T, already
// composited); a ward-stone newel at its foot and at its head, nothing else: no rail to end against
function flight(B, T, xa, ya, xb, yt, gy, o = {}) { const n = Math.round((ya - yt) / 6), g = (xb - xa) / n, prof = (x) => { const k = Math.floor((x - xa) / g); return ya - (k + 1) * 6; };
  for (let x = Math.floor(xa) - 6; x < xb - 6; x++) { const px = x + 6; if (px < xa) continue; const ty = prof(Math.min(px, xb - 1)) + 4; for (let y = ty; y < gy; y++) { const c = T.get(x, y); if (c >>> 24) T.px(x, y, K.lit(c, -1)); } }
  for (let x = Math.floor(xa); x < xb; x++) { const k = Math.floor((x - xa) / g), ty = ya - (k + 1) * 6, sx = Math.floor(xa + k * g), ex = Math.floor(xa + (k + 1) * g) - 1;
    for (let y = ty; y < gy; y++) { const d = y - ty, row = Math.floor((gy - y) / 6), joint = (gy - y) % 6 === 0, vj = K.pmod(x - sx + row * 7, 22) === 0;
      const pale = (row & 1) === 0; B.px(x, y, d === 0 ? Mb[5] : d === 1 ? Mb[4] : joint || vj ? (pale ? Mb[1] : Dp[0]) : pale ? at(Mb, 2.7 + (x === ex && d < 6 ? 0.6 : 0) - (y > gy - 10 ? 0.6 : 0)) : at(Pl, 1.6 + (x === ex && d < 6 ? 0.6 : 0) - (y > gy - 10 ? 0.4 : 0))); }
    if (x === sx) for (let y = ty; y < ty + 6; y++) B.px(x, y, Mb[2]); }
  for (const [x, y] of [[xa + 5, ya], [xb - 5, yt]]) K.wardStone(B, x, Math.round(y), 26, 10, { kind: 'blade', seed: Math.round(x), small: true }); }
// a landing: a level block of the same pale stone from x0 to x1 at y down to the ground, its edge moulded, its end lit
function landing(B, T, x0, x1, y, gy) { for (let x = x0 - 6; x < x1 - 6; x++) for (let yy = y + 4; yy < gy; yy++) { const c = T.get(x, yy); if ((c >>> 24) && x < x0) T.px(x, yy, K.lit(c, -1)); }
  for (let x = x0; x < x1; x++) for (let yy = y; yy < gy; yy++) { const d = yy - y, joint = (gy - yy) % 6 === 0, vj = K.pmod(x + Math.floor((gy - yy) / 6) * 7, 22) === 0; const pale = (Math.floor((gy - yy) / 6) & 1) === 0; B.px(x, yy, d === 0 ? Mb[5] : d === 1 ? Mb[4] : joint || vj ? (pale ? Mb[1] : Dp[0]) : pale ? at(Mb, 2.7 + (x >= x1 - 2 ? 0.6 : 0) - (yy > gy - 10 ? 0.6 : 0)) : at(Pl, 1.6 + (x >= x1 - 2 ? 0.6 : 0) - (yy > gy - 10 ? 0.4 : 0))); } }

// B3: the great stair of the Rise: two flights against the retaining wall, each from the ground or a landing to a landing at a doorway, an arched way under the
// upper landing at street level
export const riseStair = strip(256, { stars: [24, 8] }, [
  { t: 0.62, fn: (B) => { for (const [x, h] of [[100, 0], [300, 20]]) K.wardTower(B, x, 210 + h, { w: 56, h: 200, cap: 64, storeys: [96], wins: [], door: false, seed: x, ring: 8, ringW: 9 }); } },
  { t: 0.18, keep: true, fn: (B, H) => { const gy = H - 8; K.ablaq(B, 0, 30, W, gy, { ref: gy, seed: 61 }); for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) B.px(x, 23 + j, at(Mb, 2.6 + (j === 0 ? 1.4 : j === 6 ? -1.3 : 0)));
      K.streaks(B, 0, W, 30, 14, { seed: 4, dens: 0.2 });
      K.doorway(B, 196, 184, { seed: 5, relieve: false, head: 'joggle' }); K.doorway(B, 424, 120, { seed: 8, relieve: false }); K.damp(B, 0, W, gy, 10, { seed: 2 });
      for (const x of [64, 300]) K.lancet(B, x, 62, 24, 34, { grille: false, lit: x === 300 }); } },
  { t: 0.04, fn: (B, H, T) => { const gy = H - 8;
      flight(B, T, 24, gy, 152, 184, gy); landing(B, T, 152, 244, 184, gy);
      flight(B, T, 244, 184, 372, 120, gy); landing(B, T, 372, 476, 120, gy);
      K.archway(B, 424, gy, 48, 64, { t: 8, n: 13, hs: 6, inset: 2, r: 48 * 0.86, keyRune: 3, pale: [Mb, 2.7], dark: [Mb, 1.6] });
      paving(B, gy, H); } },
]);

// B4: the wardwrights' yard: the workshop range (arched shop-fronts, paired lancets over them), ward-stones being dressed on skids, a block stack, a banker
export const wardwrightCourt = strip(240, { stars: [40, 10] }, [
  { t: 0.62, fn: (B) => farRise(B, 70, { dx: -120, towers: [[300, 10], [470, 28]] }) },
  { t: 0.2, fn: (B, H) => { const gy = H - 8, g = 96, u = 80, top = gy - g - u; K.ablaq(B, 0, top, W, gy, { ref: gy, seed: 71 }); K.stringCourse(B, 0, W, gy - g - 9, { h: 9, seed: 6, span: 128, off: 100 });
      for (const cx of [64, 192, 320, 448]) { K.archway(B, cx, gy, 60, 62, { t: 9, n: 15, hs: 8, inset: 2, r: 60 * 0.86, keyRune: cx % 7 }); for (const dx of [-10, 10]) K.lancet(B, cx + dx, gy - g - 40 - 32, 14, 32, { t: 3, grille: false, lit: cx === 320 && dx > 0 }); }
      for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) B.px(x, top - 7 + j, at(Ir, 2 + (j === 0 ? 1.5 : j === 6 ? -1.4 : 0) + (K.pmod(x, 16) === 0 && j > 0 ? -0.8 : 0)));
      K.damp(B, 0, W, gy, 10, { seed: 3 }); } },
  { t: 0.04, fn: (B, H) => { const gy = H - 8;
      // ward-stones standing on squared oak skids: one finished under its brass cap, one dressed below and still rough at its head, one only blocked out
      const skid = (x0, x1) => { K.timber(B, x0, gy - 7, x1, gy, { R: Bk, b: 2.5, seed: x0 }); };
      skid(96, 140); K.wardStone(B, 118, gy - 7, 76, 20, { kind: 'capped', seed: 5 });
      skid(176, 214); K.wardStone(B, 195, gy - 7, 64, 18, { kind: 'rough', seed: 6, runes: false }); for (let y = gy - 40; y < gy - 7; y++) for (let x = 186; x < 205; x++) { const c = B.get(x, y); if (c >>> 24) B.px(x, y, at(Pl, 2.5 + (x >= 202 ? 0.8 : x < 189 ? -0.8 : 0))); } for (let x = 186; x < 205; x++) B.px(x, gy - 41, Pl[1]);
      // a stack of dressed ablaq blocks, pale and dark, chocked on timbers
      for (const [x, y, w, pale] of [[300, 10, 30, 1], [332, 10, 28, 0], [364, 10, 30, 1], [314, 20, 30, 0], [346, 20, 30, 1], [330, 30, 28, 1]]) { for (let yy = gy - y - 10; yy < gy - y; yy++) for (let xx = x; xx < x + w; xx++) B.px(xx, yy, yy === gy - y - 10 ? at(pale ? Mb : Pl, pale ? 3.8 : 3) : xx >= x + w - 2 ? at(pale ? Mb : Pl, pale ? 3.3 : 2.5) : xx === x ? (pale ? Mb : Pl)[1] : at(pale ? Mb : Pl, pale ? 2.6 : 1.6)); }
      K.timber(B, 296, gy - 10, 398, gy, { R: Bk, b: 2.4, seed: 9 });
      // a mason's banker: a dressed cube on a plinth at working height, a block of ward-stone on it with a rune half cut
      for (let y = gy - 34; y < gy; y++) for (let x = 444; x < 480; x++) { const top = y < gy - 30; if (!top && (x < 448 || x >= 476)) continue; B.px(x, y, at(Mb, 2.4 + (y === gy - 34 ? 1.2 : 0) + (x >= 474 ? 0.6 : 0))); }
      for (let y = gy - 52; y < gy - 34; y++) for (let x = 450; x < 474; x++) B.px(x, y, at(Pl, 2.4 + (y === gy - 52 ? 1.2 : 0) + (x >= 471 ? 0.8 : x === 450 ? -0.7 : 0))); K.rune(B, 460, gy - 47, 3, { c: Gv[1], core: Gv[2] });
      K.wardStone(B, 20, gy, 54, 16, { kind: 'rough', seed: 6, runes: false });
      paving(B, gy, H); } },
]);

// B5: the walk where the wards fought: a seared parapet wall, the stump of a blasted tower (one design with mrb_blasted_tower), fallen blocks along the walk
export const scorchedWalk = strip(208, { stars: [50, 12] }, [
  { t: 0.62, fn: (B) => { for (const [x, h] of [[60, 0], [470, 26]]) K.wardTower(B, x, 210 + h, { w: 56, h: 196, cap: 64, storeys: [96], wins: [], door: false, seed: x, ring: 8, ringW: 9 }); } },
  { t: 0.2, keep: true, fn: (B, H) => { const gy = H - 8; K.ablaq(B, 0, 92, W, gy, { ref: gy, seed: 81 }); for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) B.px(x, 85 + j, at(Mb, 2.6 + (j === 0 ? 1.4 : j === 6 ? -1.3 : 0)));
      for (const [x, y, r] of [[70, 130, 12], [160, 150, 9], [430, 124, 11]]) { K.seared(B, x, y, r); K.rune(B, x - 2, y - 3, x); }
      K.blastTower(B, 290, gy, { w: 84, h: 200, top: 194, deep: 16, seed: 7, door: false, wins: [[0, 0, false]] });
      // a bite blown out of the parapet: the wall torn down in whole blocks, its torn top fused dark
      const bite = (x) => { const u = (x - 150) / 44; return Math.abs(u) >= 1 ? 0 : Math.round((Math.sqrt(1 - u * u) * 46 + pn(x * 4, 32, 9) * 8) / 6) * 6; };
      for (let x = 100; x < 200; x++) { const d = bite(Math.floor(x / 9) * 9 + 4); if (!d) continue; for (let y = 70; y < 92 + d - 6; y++) B.px(x, y, 0); B.px(x, 92 + d - 6, Pl[0]); B.px(x, 92 + d - 5, Dp[0]); }
      K.damp(B, 0, W, gy, 10, { seed: 4 }); } },
  { t: 0.04, fn: (B, H) => { const gy = H - 8; K.rubble(B, 290, gy, 42, [[4, 12, 22, 12, 1], [26, 9, 16, 9, 0], [14, 21, 18, 9, 0], [-30, 10, 20, 10, 1], [-46, 7, 14, 7, 0]]); K.rubble(B, 130, gy, 0, [[0, 9, 18, 9, 1], [20, 7, 14, 7, 0], [8, 18, 14, 9, 0], [36, 8, 12, 8, 1]]);
      paving(B, gy, H); for (const x of [220, 330]) K.seared(B, x, gy + 3, 6); } },
]);

export const ITEMS = [
  { k: 'par_crystal_outcrop', title: 'The Rise\'s fractured crystalline rock, radiating groups of dim violet prisms breaking out of its joints, a shrine niche cut into it, towers above', paint: crystalOutcrop },
  { k: 'par_stone_terrace', title: 'A terrace of ward-stones on a stepped round platform above its retaining wall, the moon low over the far towers', paint: stoneTerrace },
  { k: 'par_rise_stair', title: 'The great stair of the Rise: two flights against the wall, each from a landing to a landing at a doorway, an arched way under', paint: riseStair },
  { k: 'par_wardwright_court', title: 'The wardwrights\' yard: arched shop-fronts, ward-stones half dressed on oak skids, a stack of ablaq blocks, a mason\'s banker', paint: wardwrightCourt },
  { k: 'par_scorched_walk', title: 'The walk where the wards fought: a seared parapet, the stump of a blasted ward-tower, fallen blocks along the walk', paint: scorchedWalk },
];
