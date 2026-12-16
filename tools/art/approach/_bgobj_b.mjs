// The Castle Approach background objects, part B (roster in part A): the crossbow tower, the retaining wall with its relieving arches, the toll house.
import * as K from './_bgobj_kit.mjs';
import { obj } from './_bgobj_a.mjs';
import { tollHouse, tollBar, milestone, steps } from './_parallax_b.mjs';
const { cyclo, rockface, basalt, coping, spikes, pole, banner, pavise, horns, mono, thorn, scree, parapet, reliefArch, lantern, at, lit, hash, vnoise, Dp, St, Ir, Bk, Wd, Cp, BS, CY } = K;

// the gate curtain's square EMBRASURE (shared with par_gate_curtain): a dark recess 16 x 24 under a monolithic lintel, a sill; a dim light in some
const embrasure = (T, x, y, lt) => { T.rect(x, y + 6, 16, 24, Dp[0]); T.rect(x + 1, y + 8, 14, 22, Dp[1]); mono(T, x - 4, y, x + 20, y + 6, { R: CY, t: 2.7, seed: x + y }); mono(T, x - 2, y + 30, x + 18, y + 33, { R: CY, t: 2.5, seed: x + y + 1 });
  if (lt) T.L.push((T2) => { T2.rect(x + 2, y + 12, 12, 14, Wd[1]); T2.rect(x + 4, y + 14, 3, 6, Wd[2]); }); };

// 5: a crossbow tower on a cyclopean base: a battered base of huge blocks, a shaft of black rock-faced gate-stone with embrasures, a timber gallery on raking struts
// with red pavises planted along its rail, the great windlass crossbow laid side-on over the rail (the bow end-on at its head, the string along the stock to the nut,
// the windlass at the butt), and a slab roof seen as a flat gable end
export const crossbowTower = obj(230, 358, (T, W, H) => { const yb = H - 2, cx = 112, bw = 64, x0 = cx - bw / 2, x1 = cx + bw / 2, baseT = yb - 80, gy = yb - 200;
  cyclo(T, x0 - 22, baseT, x1 + 22, yb, { sz: 30, szy: 20, seed: 51, base: 2.2, mask: (x, y) => Math.abs(x + 0.5 - cx) < bw / 2 + 4 + (y - baseT) * 0.22, vol: (x) => (x > cx + 14 ? 0.8 : x < cx - 20 ? -0.7 : 0) });
  coping(T, x0 - 6, x1 + 6, baseT - 5, 5, { R: CY, seed: 52, bw: 20 });
  rockface(T, x0, gy, x1, baseT - 5, { seed: 53, bw: 30, t: 2.3, ref: baseT - 5 }); for (let y = gy; y < baseT - 5; y++) T.px(x0, y, Dp[0]);
  embrasure(T, cx - 8, gy + 26, false); embrasure(T, cx - 8, gy + 72, true);
  // the gallery: a floor of beams on raking struts out of the shaft, posts up to the roof, a rail, four pavises planted along it
  const g0 = x0 - 32, g1 = x1 + 32, fl = gy - 2, eave = fl - 78; for (let x = g0; x < g1; x++) for (let j = 0; j < 5; j++) T.px(x, fl + j, at(Wd, j === 0 ? 3.2 : j === 4 ? 1 : 2.1 + ((x - g0) % 23 === 0 ? -1 : 0)));
  for (const [sx, dir] of [[g0 + 4, 1], [g1 - 6, -1]]) T.seg(sx, fl + 5, sx + dir * 30, fl + 38, 3, (x, y, j) => at(Wd, j === 2 ? 2.8 : j === 0 ? 1.2 : 2));
  for (const px of [g0, cx - 2, g1 - 4]) { for (let y = eave; y < fl; y++) for (let i = 0; i < 4; i++) T.px(px + i, y, at(Wd, i === 0 ? 1.2 : i === 3 ? 3 : 2)); }
  for (let x = g0; x < g1; x++) { T.px(x, fl - 54, at(Wd, 3.2)); T.px(x, fl - 53, at(Wd, 2)); T.px(x, fl - 52, at(Wd, 1.2)); }
  [g0 + 17, g0 + 47, g1 - 47, g1 - 17].forEach((pcx, i) => pavise(T, pcx, fl, { h: 46, w: 26, dull: 0.6, prop: false, worn: i === 2, seed: i }));
  // the windlass crossbow laid side-on over the rail, its stock reaching out to the right: the bow seen END-ON at the head (a short iron-bound stub across the stock
  // with a stirrup in front), the string drawn back along the top of the stock to the nut, the windlass (a drum, two crank spokes) at the butt
  const sy = fl - 60, sx0 = cx - 20, sx1 = g1 + 36; for (let x = sx0; x < sx1; x++) for (let j = 0; j < 5; j++) T.px(x, sy + j, at(Wd, j === 0 ? 3.2 : j === 4 ? 1.2 : 2.2));
  const bxh = sx1 - 9; T.rect(bxh, sy - 5, 5, 15, Ir[1]); T.rect(bxh + 1, sy - 4, 3, 13, Ir[2]); for (let y = sy - 4; y < sy + 9; y++) T.px(bxh + 3, y, Ir[3]); T.hline(bxh + 1, bxh + 3, sy - 4, Ir[3]);
  T.hline(bxh - 1, bxh + 5, sy - 1, Dp[0]); T.hline(bxh - 1, bxh + 5, sy + 5, Dp[0]);   // the iron straps binding the bow to the stock
  for (let y = sy - 2; y < sy + 8; y++) { T.px(sx1, y, y === sy - 2 || y === sy + 7 ? Ir[3] : Ir[2]); } T.px(sx1 - 1, sy - 2, Ir[2]); T.px(sx1 - 1, sy + 7, Ir[2]);   // the stirrup
  const nut = sx0 + 34; T.hline(nut, bxh - 1, sy - 1, at(CY, 5)); T.hline(nut, bxh - 1, sy, at(Wd, 1)); T.rect(nut - 3, sy - 4, 4, 4, Ir[2]); T.hline(nut - 3, nut, sy - 4, Ir[3]);   // the string, the nut
  T.rect(sx0 + 8, sy + 5, 2, 6, Ir[2]); T.px(sx0 + 9, sy + 10, Ir[3]);   // the trigger lever under the stock
  // the windlass seen side-on: the end of its drum (a disc, lit at the upper right, a dark hub) and the two crank arms with their handles
  const wx = sx0 - 3, wy = sy + 2; for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = x * x + y * y; if (d > 27) continue; T.px(wx + x, wy + y, d > 15 ? (x - y > 2 ? Ir[3] : Ir[1]) : Ir[2]); }
  T.rect(wx - 1, wy - 1, 2, 2, Dp[0]); for (const [dx, dy] of [[-8, -8], [8, 8]]) { T.seg(wx, wy, wx + dx, wy + dy, 2, dx > 0 ? Ir[2] : Ir[3]); T.rect(wx + dx - 1, wy + dy - 1, 3, 3, at(Wd, 3)); }
  // the roof: a slab gable end on the posts (its eave beam lit), a pole with the iron horns and a short swallow-tailed banner
  for (let x = g0 - 6; x < g1 + 6; x++) { T.px(x, eave, at(Wd, 3)); T.px(x, eave + 1, at(Wd, 2)); T.px(x, eave + 2, at(Wd, 1)); T.px(x, eave + 3, Dp[0]); }
  K.gable(T, g0 - 8, g1 + 8, eave, 24, { t: 2.0 }); T.rect(cx - 3, eave - 12, 6, 6, Dp[0]); T.rect(cx - 2, eave - 11, 4, 4, Dp[1]);
  pole(T, cx - 1, eave - 66, eave - 26, { w: 3, band: 12, finial: 'horns' }); banner(T, cx + 3, eave - 60, 12, 24, { tail: 'swallow', dull: 0.5, seed: 3, sway: -3, rod: false });
  scree(T, x0 - 40, x1 + 40, yb, (x) => yb - 6 - Math.round(6 * Math.max(0, 1 - Math.abs(x - cx) / 70)), { seed: 54 }); });

// 6: a switchback retaining wall with blind relieving arches (the par_relieving_arches construction), the road above with its parapet, a milestone, a banner pole, a
// drain spout and its stain; the wall's left end stepping down with the road, its right end bedded on a basalt outcrop
export const retainingArches = obj(420, 236, (T, W, H) => { const yb = H - 2, top = yb - 150, plinth = yb - 26, lft = (x) => top + Math.max(0, Math.floor((60 - x) / 12)) * 14;
  basalt(T, 330, yb - 120, 418, yb, { seed: 61, wmin: 11, wmax: 16, mask: (x) => x >= 334, top: (i, x) => yb - 118 + Math.round(Math.max(0, x - 370) * 1.6) + Math.floor(hash(i, 2, 61) * 10), vol: (x) => (x > 396 ? 0.8 : x < 350 ? -0.8 : 0) });
  cyclo(T, 2, top, 352, yb, { sz: 40, szy: 26, seed: 31, base: 2.3, mask: (x, y) => y >= lft(x) && (x < 340 || y < yb - 120 + Math.max(0, x - 340) * 2), vol: (x, y) => (y > plinth - 30 ? -0.5 : 0) });
  for (let x = 2; x < 340; x++) for (let y = plinth; y < plinth + 5; y++) T.px(x, y, y === plinth ? at(CY, 4.2) : y === plinth + 4 ? Dp[0] : at(CY, 2.9 + (x % 47 === 0 ? -2 : 0)));
  [[70, 70, 0], [168, 58, 1], [270, 76, 0]].forEach(([acx, w, pt], i) => reliefArch(T, acx, plinth - (pt ? 22 : 14), w, { pointed: !!pt, rw: 12, nv: pt ? 8 : 7, seed: i * 5, base: 2.3, yb: plinth }));
  // the road on top: a stepped parapet following the left end down, the coping lit
  milestone(T, 300, top + 2, 26, 18, 'III'); pole(T, 120, top - 104, top + 2, { w: 4, band: 18 }); banner(T, 126, top - 98, 18, 58, { tail: 'swallow', dull: 0.6, seed: 2, sway: -3 }); T.hline(124, 146, top - 99, Ir[2]);
  parapet(T, 60, 346, top + 2, 20, { seed: 33, sz: 16 }); for (let k = 0; k < 5; k++) { const x = 60 - (k + 1) * 12; parapet(T, x, x + 12, lft(x + 6) + 2, 20, { seed: 34 + k, sz: 12 }); }
  // a drain spout through the wall and its dark stain down the stones
  const sx = 214, sl = top + 26; T.rect(sx - 3, sl - 4, 9, 4, at(CY, 3.2)); T.hline(sx - 3, sx + 5, sl - 4, at(CY, 4.6)); T.rect(sx - 1, sl, 4, 2, Dp[0]);
  for (let y = sl + 2; y < plinth; y++) { const spread = Math.min(3, 1 + ((y - sl) >> 4)), ox = Math.round(2 * Math.sin((y - sl) / 13 + sx)); for (let i = -spread; i <= spread; i++) { if (Math.abs(i) === spread && hash(sx + i, y >> 2, 4) < 0.5) continue; const c = T.get(sx + 1 + i + ox, y); if (c >>> 24 && c !== Dp[0]) T.px(sx + 1 + i + ox, y, lit(c, i === 0 ? -2 : -1)); } }
  thorn(T, 30, lft(30) + 2, { len: 16, w: 3, seed: 5, depth: 2, limbs: 3 }); thorn(T, 250, plinth - 60, { len: 10, w: 2, seed: 6, depth: 2, limbs: 2 });
  scree(T, 2, 418, yb, (x) => yb - 5 - Math.round(4 * Math.abs(Math.sin(x / 17))), { seed: 9, sz: 7 }); });

// 7: the black-stone toll house of the toll terrace (its own painter), on a terrace of big blocks, the bascule toll bar standing open beside it, a gabled milestone
export const tollHouseObj = obj(410, 260, (T, W, H) => { const yb = H - 2, ter = yb - 14, hx0 = 22, hx1 = 188, eave = ter - 112;
  cyclo(T, 4, ter, 406, yb, { sz: 30, szy: 14, seed: 81, base: 2.2 }); coping(T, 2, 408, ter - 5, 5, { R: CY, seed: 82, bw: 30 });
  tollHouse(T, hx0, hx1, ter, eave); tollBar(T, 238, ter - 5, 140); milestone(T, 398, ter - 5, 26, 18, 'IV'); });

export const ITEMS = [
  { k: 'apb_crossbow_tower', title: 'A crossbow tower on a cyclopean base: a black gate-stone shaft with embrasures, a timber gallery with planted pavises and the windlass crossbow, a slab roof', paint: crossbowTower },
  { k: 'apb_retaining_arches', title: 'A switchback retaining wall with blind relieving arches, the road above with its parapet, a milestone, a banner pole and a stained drain spout', paint: retainingArches },
  { k: 'apb_toll_house', title: 'The black-stone toll house on its terrace: the trilithon door, a lit window, the notice board, a bracket lantern, the bascule toll bar standing open', paint: tollHouseObj },
];
