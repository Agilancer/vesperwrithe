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

// B1: the Rise's bedrock breaking out of the terraces, prisms in its seams, the shrine niche cut into it (one design with mrb_crystal_shrine)
export const crystalOutcrop = strip(224, { stars: [80, 18], clouds: [[60, 4, 11, 100, 220]] }, [
  { t: 0.62, fn: (B) => farRise(B, 92, { towers: [[60, 0], [150, 30], [420, 12]] }) },
  { t: 0.2, fn: (B, H) => { const yb = H - 10, top = (x) => yb - 52 - pn(x, 128, 4) * 70 - pn(x, 32, 5) * 22 - pn(x, 8, 6) * 6;
      K.bedrock(B, 0, W, top, yb, { seed: 7, b: 1.6, bed: 11, dip: 0 });
      for (const [x, n, sz, ln] of [[96, 5, 52, 0.3], [236, 4, 40, -0.35], [470, 3, 30, 0.2]]) { const y = Math.round(top(x)) + 10; for (let j = 0; j < 18; j++) { B.px(x + Math.round(pn(j * 16, 32, x) * 3), y + j, Dp[0]); } K.cluster(B, x, y, sz, { n, seed: x, spread: 1, lean: ln, R: Gv, mix: true, R2: Ic, b: 1.0, wk: 0.17 }); }
      K.shrineNiche(B, 360, yb, 40); } },
  { t: 0.04, fn: (B, H) => { const y0 = H - 10; K.ablaq(B, 0, y0 - 8, W, y0, { ref: y0, seed: 9 }); for (let x = 0; x < W; x++) { B.px(x, y0 - 9, Mb[4]); B.px(x, y0 - 8, Mb[3]); } paving(B, y0, H); } },
]);

// B2: a terrace of ward-stones (one design with mrb_stone_ring) on its retaining wall, the moon low over the far towers
export const stoneTerrace = strip(192, { moon: [86, 30, 9], stars: [70, 16], clouds: [[58, 4, 13, 300, 180]] }, [
  { t: 0.64, fn: (B) => farRise(B, 96, { dx: 40, towers: [[150, 20], [230, 4], [420, 30]] }) },
  { t: 0.2, fn: (B) => { K.stoneRing(B, 300, 152, 128, { hk: 0.72 }); for (const x of [40, 120]) K.wardStone(B, x, 152, 44, 16, { kind: x < 100 ? 'needle' : 'blade', seed: x }); } },
  { t: 0.05, fn: (B, H) => { retaining(B, 152, H - 4, { p: 64, wy: 18, seed: 14 }); for (let y = H - 4; y < H; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Mb, 1.8 + (y === H - 4 ? 1 : 0))); } },
]);

// a FLIGHT of steps built against a wall, rising from (xa, ya) to (xb, yt): the stepped profile on a solid ablaq mass down to the ground (gy), each tread's nosing
// lit, each riser a step darker; on its open side a raking jali balustrade between ward-stone newels (the steps show through it); returns the nosing line
function flight(B, xa, ya, xb, yt, gy, o = {}) { const n = Math.round((ya - yt) / 6), g = (xb - xa) / n, nose = (x) => ya - (x - xa) * (ya - yt) / (xb - xa);
  for (let x = Math.floor(xa); x < xb; x++) { const k = Math.floor((x - xa) / g), ty = ya - (k + 1) * 6, first = x === Math.floor(xa + k * g);
    K.ablaq(B, x, ty + 2, x + 1, gy, { ref: gy, seed: o.seed ?? 3 }); B.px(x, ty, Mb[5]); B.px(x, ty + 1, Mb[3]); if (first) for (let y = ty; y < ty + 6; y++) B.px(x, y, Mb[1]); }
  const rh = 16; for (let x = Math.floor(xa) + 3; x < xb - 3; x++) { const ny = Math.round(nose(x)); for (let y = ny - rh; y < ny - 2; y++) { if (K.jali(x, y - Math.round(nose(0)), 16)) B.px(x, y, at(Mb, 2.4 + (K.jali(x + 1, y - Math.round(nose(0)), 16) ? 0 : 0.8))); } for (let j = 0; j < 3; j++) B.px(x, ny - rh - 3 + j, at(Mb, 3 + (j === 0 ? 1.2 : j === 2 ? -1.4 : 0))); }
  for (const [x, y] of [[xa + 4, ya], [xb - 4, yt]]) K.wardStone(B, x, Math.round(y), 30, 10, { kind: 'blade', seed: Math.round(x), small: true }); }
// a landing: a level block of ablaq from x0 to x1 at y down to the ground, its edge moulded
function landing(B, x0, x1, y, gy, sd = 4) { K.ablaq(B, x0, y + 2, x1, gy, { ref: gy, seed: sd }); for (let x = x0; x < x1; x++) { B.px(x, y, Mb[5]); B.px(x, y + 1, Mb[3]); } for (let y2 = y; y2 < gy; y2++) B.px(x1 - 1, y2, at(Mb, 3.3)); }

// B3: the great stair of the Rise: two flights against the retaining wall, each from the ground or a landing to a landing at a doorway, an arched way under the
// upper landing at street level
export const riseStair = strip(256, { stars: [40, 10] }, [
  { t: 0.62, fn: (B) => { for (const [x, h] of [[100, 0], [300, 20]]) K.wardTower(B, x, 220 + h, { w: 56, h: 200, cap: 64, storeys: [96], wins: [], door: false, seed: x, ring: 8, ringW: 9 }); } },
  { t: 0.16, fn: (B, H) => { const gy = H - 8; K.ablaq(B, 0, 56, W, gy, { ref: gy, seed: 61 }); for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) B.px(x, 49 + j, at(Mb, 2.6 + (j === 0 ? 1.4 : j === 6 ? -1.3 : 0)));
      K.stringCourse(B, 0, W, 64, { h: 9, seed: 3, span: 128, off: 40 }); K.streaks(B, 0, W, 73, 16, { seed: 4, dens: 0.25 });
      K.doorway(B, 196, 176, { seed: 5 }); K.doorway(B, 424, 104, { seed: 8 }); K.damp(B, 0, W, gy, 10, { seed: 2 });
      for (const x of [60, 300]) K.lancet(B, x, 92, 24, 34, { grille: false }); } },
  { t: 0.04, fn: (B, H) => { const gy = H - 8;
      flight(B, 24, gy, 156, 176, gy, { seed: 11 }); landing(B, 156, 240, 176, gy, 12);
      flight(B, 236, 176, 368, 104, gy, { seed: 13 }); landing(B, 368, 470, 104, gy, 14);
      const A = K.archway(B, 420, gy, 48, 64, { t: 8, n: 13, hs: 6, inset: 2, r: 48 * 0.86, keyRune: 3 });
      paving(B, gy, H); } },
]);

// sheer-legs: two raking oak legs footed on pads, lashed at the head, an iron block with its chain down to a lewis in the block it lifts (resting on the ground)
function sheerLegs(B, cx, gy, h, sp) { const ay = gy - h; for (const s of [-1, 1]) K.brace(B, cx + s * sp, gy - 2, cx + s * 2, ay, 6, { R: Bk, b: 2.5 }); for (let y = ay - 2; y < ay + 5; y++) for (let x = cx - 4; x < cx + 5; x++) B.px(x, y, at(Rg, 2 + (y === ay - 2 ? 1 : 0)));
  B.rect(cx - 3, ay + 5, 7, 9, Ir[2]); B.px(cx + 2, ay + 6, Ir[4]); K.chainV(B, cx, ay + 14, gy - 40, { s: 4 }); }
// B4: the wardwrights' yard: the workshop range (arched shop-fronts, paired lancets over them), ward-stones being dressed on bankers, sheer-legs over a block
export const wardwrightCourt = strip(240, { stars: [40, 10], clouds: [[34, 4, 17, 40, 200]] }, [
  { t: 0.62, fn: (B) => farRise(B, 70, { dx: -120, towers: [[300, 10], [470, 28]] }) },
  { t: 0.2, fn: (B, H) => { const gy = H - 8, g = 96, u = 80, top = gy - g - u; K.ablaq(B, 0, top, W, gy, { ref: gy, seed: 71 }); K.stringCourse(B, 0, W, gy - g - 9, { h: 9, seed: 6, span: 128, off: 100 });
      for (const cx of [64, 192, 320, 448]) { K.archway(B, cx, gy, 60, 62, { t: 9, n: 15, hs: 8, inset: 2, r: 60 * 0.86, keyRune: cx % 7 }); for (const dx of [-10, 10]) K.lancet(B, cx + dx, gy - g - 40 - 32, 14, 32, { t: 3, grille: false, lit: cx === 320 && dx > 0 }); }
      for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) B.px(x, top - 7 + j, at(Ir, 2 + (j === 0 ? 1.5 : j === 6 ? -1.4 : 0) + (K.pmod(x, 16) === 0 && j > 0 ? -0.8 : 0)));
      K.damp(B, 0, W, gy, 10, { seed: 3 }); } },
  { t: 0.04, fn: (B, H) => { const gy = H - 8;
      // a banker (a stone bench at working height) with a ward-stone lying on it, dressed at one end, still rough at the other
      for (const bx of [120, 380]) { for (let y = gy - 30; y < gy; y++) for (let x = bx - 28; x < bx + 28; x++) { const leg = Math.abs(x + 0.5 - bx) > 18 || y < gy - 24; if (!leg) continue; B.px(x, y, at(Mb, 2.3 + (y === gy - 30 ? 1.2 : 0) + (x >= bx + 26 ? 0.6 : 0))); }
        for (let y = gy - 44; y < gy - 30; y++) for (let x = bx - 34; x < bx + 30; x++) { const q = (x - (bx - 34)) / 64, rough = q < 0.35; if (rough && (y < gy - 44 + Math.round(pn(x * 4, 16, bx) * 4) || x < bx - 34 + Math.round(pn(y * 8, 16, bx + 1) * 3))) continue; B.px(x, y, at(Pl, 2.3 + (y === gy - 44 ? 1 : 0) + (rough ? -0.4 + (K.vnoise(x / 3, y / 3, bx) > 0.6 ? -0.5 : 0) : 0) + (x >= bx + 28 ? 0.7 : 0))); }
        for (let i = 0; i < 3; i++) K.rune(B, bx + 2 + i * 8, gy - 41, bx + i); }
      sheerLegs(B, 250, gy, 150, 36); for (let y = gy - 40; y < gy; y++) for (let x = 230; x < 270; x++) B.px(x, y, at(Mb, 2.4 + (y === gy - 40 ? 1.2 : 0) + (x >= 268 ? 0.6 : x === 230 ? -0.6 : 0))); B.rect(248, gy - 43, 5, 3, Ir[3]);
      K.wardStone(B, 470, gy, 70, 18, { kind: 'capped', seed: 5 }); K.wardStone(B, 20, gy, 54, 16, { kind: 'rough', seed: 6, runes: false });
      paving(B, gy, H); } },
]);

// B5: the walk where the wards fought: a seared parapet wall, the stump of a blasted tower (one design with mrb_blasted_tower), fallen blocks along the walk
export const scorchedWalk = strip(208, { stars: [50, 12] }, [
  { t: 0.62, fn: (B) => { for (const [x, h] of [[60, 0], [470, 26]]) K.wardTower(B, x, 210 + h, { w: 56, h: 196, cap: 64, storeys: [96], wins: [], door: false, seed: x, ring: 8, ringW: 9 }); } },
  { t: 0.2, fn: (B, H) => { const gy = H - 8; K.ablaq(B, 0, 92, W, gy, { ref: gy, seed: 81 }); for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) B.px(x, 85 + j, at(Mb, 2.6 + (j === 0 ? 1.4 : j === 6 ? -1.3 : 0)));
      for (const [x, y, r] of [[70, 130, 12], [160, 150, 9], [430, 124, 11]]) { K.seared(B, x, y, r); K.rune(B, x - 2, y - 3, x); }
      K.blastTower(B, 290, gy, { w: 84, h: 196, top: 172, deep: 30, seed: 7, door: true });
      K.damp(B, 0, W, gy, 10, { seed: 4 }); } },
  { t: 0.04, fn: (B, H) => { const gy = H - 8; K.rubble(B, 290, gy, 42, [[4, 12, 22, 12, 1], [26, 9, 16, 9, 0], [14, 21, 18, 9, 0], [-30, 10, 20, 10, 1], [-46, 7, 14, 7, 0]]); K.rubble(B, 100, gy, 0, [[0, 9, 18, 9, 1], [20, 7, 14, 7, 0]]);
      paving(B, gy, H); for (const x of [220, 330]) K.seared(B, x, gy + 3, 6); } },
]);

export const ITEMS = [
  { k: 'par_crystal_outcrop', title: 'The Rise\'s bedrock breaking out of the terraces, dim violet prisms in its seams, a shrine niche cut into it, towers above', paint: crystalOutcrop },
  { k: 'par_stone_terrace', title: 'A terrace of ward-stones on a stepped round platform above its retaining wall, the moon low over the far towers', paint: stoneTerrace },
  { k: 'par_rise_stair', title: 'The great stair of the Rise: two flights against the wall, each from a landing to a landing at a doorway, an arched way under', paint: riseStair },
  { k: 'par_wardwright_court', title: 'The wardwrights\' yard: arched shop-fronts, ward-stones half dressed on stone bankers, sheer-legs over a block', paint: wardwrightCourt },
  { k: 'par_scorched_walk', title: 'The walk where the wards fought: a seared parapet, the stump of a blasted ward-tower, fallen blocks along the walk', paint: scorchedWalk },
];
