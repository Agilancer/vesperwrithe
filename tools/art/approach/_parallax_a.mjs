// The Castle Approach parallax (PAR builder), part A. ROSTER of the group (18: 12 opaque strips with their own storm sky, 6 silhouettes over alpha sky), all 512 wide:
//  OPAQUE
//   par_velscour_storm     256  CASTLE VELSCOUR on its crag against the storm: the spire, the bell tower with its bell, the keep, drums, glass house and dome over a fan
//                               of columnar basalt; the switchback road scratched up the crag face with its braziers; a sea of storm cloud at the foot. The area's landmark.
//   par_basalt_crag        240  the crag face near: colonnade and entablature of basalt prisms, a road ledge cut across it with a cyclopean parapet, banner poles, thorn in the cracks
//   par_switchback_tiers   224  three tiers of the switchback stepping up and back: cyclopean retaining walls, coped parapets, ramps, braziers and an empty gibbet at the turns
//   par_relieving_arches   200  a long battered cyclopean revetment with blind relieving arches at an uneven pitch, the road on top, drain spouts and their stains
//   par_gate_curtain       240  the gate yard's curtain: rock-faced black gate-stone, a crossbow gallery of square embrasures each with its planted red pavise, spiked coping, banners
//   par_outer_barbican     256  the Castle Gate's outer barbican: two drum towers of cyclopean base and basalt-banded drums with spiked crowns, the trilithon gate with its
//                               relieving triangle and flame-horn relief, the gate passage dark (a far gate 100 tall), banners down the towers
//   par_toll_terrace       192  the toll terrace: the black-stone toll house (door 72 x 42, a lit pane), the counterweighted toll bar, steps outside the jambs, a milestone
//   par_guard_road         184  the road's guard line: sentry houses of basalt (doorways 64 x 40) with horn lanterns, tall banner poles, a brazier on a tripod, pavises stacked
//   par_shrine_terrace     200  wayside bell-shrines on a terrace: a gabled niche with a bell in its cote, a pillar shrine with a hung bell, a cairn shrine; votive rags on thorn
//   par_gully_bridge       224  a cut through the crag: two basalt cliffs and a deep gully spanned by a stone arch bridge with a parapet; a thread of water falling into mist
//   par_quarry_bench       208  a quarry bench of the crag: stepped cut faces with plug-and-feather drill rows and split lines, a shear-legs derrick with a block on its sling
//   par_gorge_wall         232  the far wall of the gorge: lava flows banded over colonnades, a waterfall in two leaps, a road cut across with a tunnel mouth, the castle far above
//  SILHOUETTES (alpha sky)
//   par_sil_velscour       256  the castle LOOMING close over the crag top: three depths, the bell tower's bell against the sky, the spire, lit slits and the red throne window
//   par_sil_phobos_lights  176  the lights of Phobos far below: rows of roofs in four depths with lit panes, the city's towers and stacks with smoke, mist between the rows
//   par_sil_thorn_ridge    200  a ridge of wind-bent black thorn trees streaming downwind, a cairn and an empty gibbet at the crest
//   par_sil_banner_poles   224  tall banner poles in a gale, long swallow-tailed streamers cracking out downwind (dull blood red), guy ropes to stone anchors
//   par_sil_switchbacks    240  the switchbacks above in mist: zigzag walls climbing in three depths, mist banks between them, poles and brazier coals on the turns
//   par_sil_storm_heads    256  towering storm heads with moonlit rims rising from a flat sea of cloud (a sky layer for the open road)
// Depth is value: far layers fogged toward the storm sky, a cold moon rim on tops and right edges; warmth only in dim panes and brazier coals laid after the fog.
import * as P from './_parallax_kit.mjs';
const { W, strip, clouds, mist, castle, castleLights, basalt, cyclo, coping, pole, banner, streamer, coals, pane, pn, fb, wrapd, hash, at, Dp, St, Sk, Cd, Cp, BS, CY, Ir, Bk } = P;

// a far road traversing a crag face: a run of parapet (lit top) with the cut's shadow under it, tiny banner poles at intervals; brazier coals at the turns go in lights
export function farRoad(B, pts, o = {}) { for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.ceil(Math.abs(x1 - x0)); for (let k = 0; k <= n; k++) { const x = Math.round(x0 + (x1 - x0) * k / n), y = Math.round(y0 + (y1 - y0) * k / n);
      B.px(x, y - 2, St[4]); B.px(x, y - 1, at(CY, 3)); B.px(x, y, at(CY, 2.2)); B.px(x, y + 1, Dp[0]); B.px(x, y + 2, Dp[0]); B.px(x, y + 3, Dp[1]); if (o.poles && k % (o.poles) === 12) { B.vline(x, y - 8, y - 2, Bk[1]); B.rect(x - 3, y - 8, 3, 3, Cp[1]); } } } }

// 1: CASTLE VELSCOUR on its crag against the storm
export const velscourStorm = strip(256, { top: 0.3, bot: 3.6, moon: [456, 36, 11], stars: 18, starsY: 40 }, (ctx, H, T) => { const cx = 256, yb = 164;
  // the storm behind: two towering heads with anvils sheared downwind (left), their moon sides lit; a thin wrack under the moon
  P.stormHead(T, 196, 176, 158, 132, { seed: 3, base: 0.6, shear: -46 }); P.stormHead(T, 372, 176, 116, 96, { seed: 5, base: 0.4, shear: -30 }); P.stormHead(T, 40, 186, 84, 80, { seed: 8, base: 0.2, shear: -20, anvil: false });
  clouds(T, { y: 58, h: 12, seed: 9, base: 0.4, step: 8, x0: 380, x1: 530, lit: 0.7 });
  const J = (x, a, sd) => Math.round(a * (pn(x, 16, sd) - 0.5) + (a * 0.6) * (pn(x, 8, sd + 1) - 0.5));
  ctx.layer(0.5, (B) => { P.cragMasses(B, [
      { x0: 60, x1: 460, top: (x) => yb - 2 + J(x, 6, 1), t: -0.4, step: 6, cleft: false, tiers: [196, 226] },
      { x0: 440, x1: 650, top: (x) => 196 + Math.round(Math.abs(wrapd(x, 30)) * 0.12) + J(x, 10, 2), step: 10, tiers: [232] },
      { x0: 330, x1: 470, top: (x) => yb + 10 + Math.round(Math.max(0, x - 400) * 0.5) + J(x, 8, 3), step: 8, tiers: [204, 236] },
      { x0: 30, x1: 190, top: (x) => yb + 14 + Math.round(Math.max(0, 110 - x) * 0.45) + J(x, 8, 4), step: 9, tiers: [210, 238] },
      { x0: 170, x1: 350, top: (x) => yb + 30 + J(x, 10, 5), step: 10, t: 0.2, tiers: [222] }], H, { seed: 3, w: [4, 7] });
    farRoad(B, [[2, 250], [148, 236], [70, 220], [210, 206], [166, 194], [236, 184]], { poles: 26 }); farRoad(B, [[508, 248], [388, 238], [446, 222], [336, 210], [300, 196]], { poles: 30 }); });
  const lights = []; ctx.layer(0.3, (B) => lights.push(...castle(B, cx, yb, 0.76, { seed: 4, litP: 0.8 })));
  castleLights(T, lights); for (const [x, y] of [[148, 235], [70, 219], [210, 205], [166, 193], [388, 237], [446, 221], [336, 209]]) coals(T, x, y - 2);
  // the storm's floor: a sea of cloud round the crag's foot (over the city)
  clouds(T, { y: H, h: 24, seed: 21, base: 0.8, step: 11, under: false, env: (x) => 0.45 + 0.55 * Math.min(1, Math.abs(wrapd(x, cx)) / 150) });
  mist(T, 228, H, { k: 0.9, seed: 6 }); });

export const ITEMS = [
  { k: 'par_velscour_storm', title: 'Castle Velscour on its basalt crag against the storm: spire, bell tower and keep, the switchback scratched up the crag, a sea of cloud below', paint: velscourStorm },
];
