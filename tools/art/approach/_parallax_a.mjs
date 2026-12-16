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
      B.px(x, y - 1, St[4]); B.px(x, y, at(CY, 2.6)); B.px(x, y + 1, Dp[0]); B.px(x, y + 2, Dp[0]); B.px(x, y + 3, Dp[1]); if (o.poles && k % (o.poles) === 12) { B.vline(x, y - 8, y - 2, Bk[1]); B.rect(x - 3, y - 8, 3, 3, Cp[1]); } } } }

// 1: CASTLE VELSCOUR on its crag against the storm
export const velscourStorm = strip(256, { top: 0.3, bot: 3.6, moon: [452, 38, 11], stars: 18, starsY: 40,
  clouds: [{ y: 74, h: 26, seed: 9, base: 0.5, step: 10, env: (x) => Math.max(0, 1 - Math.abs(wrapd(x, 120)) / 150), lit: 0.8 },
    { y: 176, h: 104, seed: 3, base: 0.7, step: 15, env: (x) => 0.35 + 0.65 * Math.max(0, 1 - Math.abs(wrapd(x, 250)) / 250) }] }, (ctx, H, T) => {
  const cx = 256, yb = 160, prof = (x) => { const d = Math.abs(wrapd(x, cx)); return Math.round(yb + 2 + Math.max(0, d - 186) * 0.62 + 4 * pn(x, 16, 5) - 2); };
  ctx.layer(0.5, (B) => {
    // the entablature (thin crooked prisms) over the colonnade (broad straight prisms), both fanning outward from the crag's heart
    basalt(B, 0, 120, W, 214, { period: W, seed: 7, wmin: 5, wmax: 8, t: -0.3, jmin: 6, jmax: 16, top: (i, x, c) => prof(c.x + c.w / 2), lean: (x, y) => wrapd(x, cx) * (214 - y) / 214 * 0.12 });
    basalt(B, 0, 200, W, H, { period: W, seed: 8, wmin: 8, wmax: 12, t: -0.1, jmin: 12, jmax: 30, top: (i, x, c) => Math.max(prof(c.x + c.w / 2), 204 + Math.round(4 * pn(c.x, 32, 2))), lean: (x, y) => wrapd(x, cx) * (H - y) / H * 0.08 });
    farRoad(B, [[2, 248], [150, 232], [74, 214], [214, 198], [160, 184], [232, 172]], { poles: 26 }); farRoad(B, [[510, 250], [386, 236], [440, 220], [330, 204]], { poles: 30 }); });
  const lights = []; ctx.layer(0.34, (B) => lights.push(...castle(B, cx, yb, 0.7, { seed: 4, litP: 0.8 })));
  castleLights(T, lights); for (const [x, y] of [[150, 231], [74, 213], [214, 197], [160, 183], [386, 235], [440, 219]]) coals(T, x, y - 2);
  // the storm's floor: a sea of cloud round the crag's foot (over the city)
  clouds(T, { y: H, h: 26, seed: 21, base: 0.8, step: 11, under: false, env: (x) => 0.5 + 0.5 * Math.min(1, Math.abs(wrapd(x, cx)) / 140) });
  mist(T, 222, H, { k: 1.0, seed: 6 }); });

export const ITEMS = [
  { k: 'par_velscour_storm', title: 'Castle Velscour on its basalt crag against the storm: spire, bell tower and keep, the switchback scratched up the crag, a sea of cloud below', paint: velscourStorm },
];
