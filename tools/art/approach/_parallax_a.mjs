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
  P.shelf(T, 360, 560, 58, 7, { seed: 9, base: 0.3, lit: 0.8 }); P.shelf(T, 410, 520, 72, 4, { seed: 11, base: 0.2, lit: 0.6 });
  const J = (x, a, sd) => Math.round(a * (pn(x, 16, sd) - 0.5) + (a * 0.6) * (pn(x, 8, sd + 1) - 0.5));
  ctx.layer(0.5, (B) => { P.cragMasses(B, [
      { x0: 60, x1: 460, top: (x) => yb - 2 + J(x, 6, 1), t: -0.4, step: 6, cleft: false, tiers: [196, 226] },
      { x0: 440, x1: 650, top: (x) => 196 + Math.round(Math.abs(wrapd(x, 30)) * 0.12) + J(x, 10, 2), step: 10, tiers: [232] },
      { x0: 330, x1: 470, top: (x) => yb + 10 + Math.round(Math.max(0, x - 400) * 0.5) + J(x, 8, 3), step: 8, tiers: [204, 236] },
      { x0: 30, x1: 190, top: (x) => yb + 14 + Math.round(Math.max(0, 110 - x) * 0.45) + J(x, 8, 4), step: 9, tiers: [210, 238] },
      { x0: 170, x1: 350, top: (x) => yb + 30 + J(x, 10, 5), step: 10, t: 0.2, tiers: [222] }], H, { seed: 3, w: [8, 13], soft: true, jmin: 10, jmax: 26 });
    farRoad(B, [[-60, 252], [150, 236], [72, 218], [214, 202], [170, 188], [238, 176]], { poles: 26 }); });
  const lights = []; ctx.layer(0.3, (B) => lights.push(...castle(B, cx, yb, 0.76, { seed: 4, litP: 0.8, crag: false })));
  castleLights(T, lights); for (const [x, y] of [[150, 236], [72, 218], [214, 202], [170, 188]]) coals(T, x, y - 3);
  // the storm's floor: a FLAT sea of cloud round the crag's foot (over the city): a long low swell, its faces toward the moon with a lit lip, values stepping down,
  // a few long flat wisps lying on it (never a row of puffs)
  const sf = (x) => 3 * pn(x, 128, 21) + 2 * pn(x, 32, 22); for (let x = 0; x < W; x++) { const tp = 238 + Math.round(sf(x)), sl = sf(x + 2) - sf(x - 2);
    for (let y = tp; y < H; y++) { const d = y - tp; T.px(x, y, at(Cd, d === 0 ? (sl > 0.15 ? 2.7 : 2.1) : d < 3 ? 1.6 : d < 9 ? 1.1 : 0.7)); } }
  for (let i = 0; i < 7; i++) { const x0 = Math.floor(hash(i, 1, 23) * W), len = 26 + Math.floor(hash(i, 2, 23) * 50), y = 246 + Math.floor(hash(i, 3, 23) * 7); for (let x = x0; x < x0 + len; x++) { T.px(x, y, at(Cd, 1.9)); if (x > x0 + 4 && x < x0 + len - 4) T.px(x, y + 1, at(Cd, 0.4)); } } });

// 2: the crag face near: a colonnade of broad prisms under an entablature of thin crooked ones, a FAN of prisms curving out from a heart (as basalt cools), the road
// ledge cut across with its cyclopean parapet and banner poles, thorn rooted in the cracks; the castle small and far over the crag top
export const basaltCrag = strip(240, { top: 0.4, bot: 3.8, stars: 14, starsY: 30 }, (ctx, H, T) => {
  P.shelf(T, 280, 470, 44, 8, { seed: 4, base: 0.4 }); P.stormHead(T, 120, 96, 80, 70, { seed: 12, base: 0.3, shear: -20 });
    const ty = (x) => 64 + Math.round(40 * pn(x, 128, 3) + 22 * Math.pow(pn(x, 32, 4), 2) + 6 * pn(x, 8, 5)), roadY = 188;
  ctx.layer(0.3, (B) => {
    P.cragMasses(B, [
      { x0: 0, x1: 512, top: (x) => ty(x) + 6, t: -0.5, step: 10, cleft: false, tiers: [132] },
      { x0: 300, x1: 470, top: (x) => ty(x) - 4, step: 12, lean: (x, y) => { const dx = wrapd(x, 386), dy = y - 150; return -dx * 0.0 + (dy < 0 ? dx * (-dy) / 150 * 0.55 : dx * dy / 150 * 0.35); } },
      { x0: 40, x1: 200, top: (x) => ty(x) + 2, step: 10, tiers: [140] }], roadY, { seed: 11, w: [10, 16], jmin: 12, jmax: 34 });
    // the road ledge: cut face above it in shadow, the parapet of the road wall, the wall below to the foot
    for (let x = 0; x < W; x++) for (let y = roadY - 30; y < roadY; y++) if (B.a(x, y)) B.px(x, y, P.lit(B.get(x, y), -1));
    basalt(B, 0, roadY - 2, W, H, { period: W, seed: 21, wmin: 12, wmax: 19, jmin: 14, jmax: 34, t: -0.4, top: () => roadY - 2 });   // the road cut across the heads of the prisms P.parapet(B, 0, W, roadY + 2, 18, { seed: 22, period: W });
    for (const [px, tail, sw] of [[70, 'swallow', 2], [250, 'point', 3], [430, 'swallow', 1]]) { pole(B, px, roadY - 120, roadY - 14, { w: 4 }); banner(B, px + 6, roadY - 112, 18, 58, { tail, dull: 1, sway: -sw, seed: px }); B.hline(px + 4, px + 26, roadY - 113, Ir[2]); }
    for (const [x, y, l, w, sd] of [[150, 136, 14, 3, 2], [356, 104, 18, 3, 5], [486, 160, 12, 2, 7], [212, 120, 10, 2, 9]]) P.thorn(B, x, y, { len: l, w, seed: sd, depth: 2, limbs: 3 }); });
  mist(T, H - 30, H, { k: 0.6, seed: 3 }); });

// 3: the switchback in three level tiers stepping up and back, each a cyclopean retaining wall with a coped parapet; ramps climb between them at the turns, a round bastion
// at each turn with a brazier; banner poles along the parapets, an empty gibbet on the lowest turn
export const switchbackTiers = strip(224, { top: 0.5, bot: 3.8, stars: 12, starsY: 24 }, (ctx, H, T) => {
  P.shelf(T, 20, 260, 30, 9, { seed: 6, base: 0.3 }); const tiers = [[56, 0.56, 16, 4, -0.5], [112, 0.42, 22, 7, -0.2], [168, 0.26, 30, 11, 0]];
  const ramp = (B, xa, xb, ya, yb2, sd) => { const top = (x) => ya + (yb2 - ya) * (x - xa) / (xb - xa); cyclo(B, xa, Math.min(ya, yb2) - 2, xb, Math.max(ya, yb2) + 2, { sz: 16, szy: 10, seed: sd, base: 2.5, mask: (x, y) => y >= top(x) + 5 && y < Math.max(ya, yb2) + 2 });
    for (let x = xa; x < xb; x++) { const y = Math.round(top(x)); for (let j = 0; j < 5; j++) B.px(x, y + j, j === 0 ? St[4] : j === 4 ? Dp[0] : at(CY, 3.4 - j * 0.4)); } };
  const bastion = (B, cx, top, yb2, w, sd) => { cyclo(B, cx - w / 2, top, cx + w / 2, yb2, { sz: 14, szy: 10, seed: sd, base: 2.2, vol: (x) => { const u = (x - (cx - w / 2)) / w; return u < 0.18 ? -1.2 : u < 0.4 ? -0.4 : u > 0.82 ? 1.3 : u > 0.6 ? 0.6 : 0; } }); P.coping(B, cx - w / 2 - 2, cx + w / 2 + 2, top - 5, 5, { seed: sd + 1, bw: 14 }); P.spikes(B, cx - w / 2 - 1, cx + w / 2 + 1, top - 5, { pitch: 6, h: 6 }); };
  tiers.forEach(([top, fog, sz, sd, tv], k) => ctx.layer(fog, (B) => { const yb2 = k < 2 ? tiers[k + 1][0] + 2 : H;
    cyclo(B, 0, top, W, yb2, { sz: sz + 8, szy: sz * 0.72, seed: sd, period: W, base: 2.1 + tv });
    for (let x = 0; x < W; x++) for (let y = top; y < top + 7; y++) B.px(x, y, P.lit(B.get(x, y), y < top + 4 ? -2 : -1));   // the foot of the wall in the road's shadow
    P.parapet(B, 0, W, top + 1, 9 + k * 3, { seed: sd + 2, period: W, sz: 10 + k * 3, base: 2.2 + tv });
    const poles = [[70, 150, 300, 410], [20, 220, 470], [128, 352]][k]; poles.forEach((px, i) => { const ph = 40 + k * 18; pole(B, px, top - ph, top - 6, { w: 2 + (k > 0 ? 1 : 0), band: 16 }); banner(B, px + 3 + k, top - ph + 5, 8 + k * 4, 22 + k * 10, { tail: i % 2 ? 'swallow' : 'point', dull: 1.4 - k * 0.2, seed: i + k * 9, rod: k > 0, sway: -1 - k }); });
    if (k === 1) { ramp(B, 250, 380, tiers[0][0] - 4, top - 4, 40); bastion(B, 250, top - 10, yb2, 40, 41); B.L.push((T) => coals(T, 250, top - 16)); }
    if (k === 2) { ramp(B, 40, 190, top - 4, tiers[1][0] - 4, 42); bastion(B, 40, top - 12, H, 44, 43); B.L.push((T) => coals(T, 40, top - 18));
      bastion(B, 452, top - 14, H, 52, 44); P.gibbet(B, 432, top - 19, 76, { arm: 28, cw: 12, ch: 22, chain: 8 }); P.tripod(B, 476, top - 19, 22); B.L.push((T) => coals(T, 476, top - 42)); } }));
  mist(T, 36, 62, { k: 0.8, seed: 2 }); mist(T, 94, 118, { k: 0.5, seed: 5 }); });

// 4: a long battered cyclopean revetment with blind relieving arches at an uneven pitch (round and pointed), springing from a plinth course; the road on top behind its
// parapet with a milestone and banner poles; drain spouts with their stains; thorn rooted in the joints; scree at the foot
export const relievingArches = strip(200, { top: 0.6, bot: 3.9, stars: 10, starsY: 26 }, (ctx, H, T) => {
  P.stormHead(T, 330, 84, 70, 80, { seed: 14, base: 0.3, shear: -26 }); const top = 58, plinth = H - 26;
  const fy = plinth - 34;   // the arches spring from a STEPPED FOOTING of great slabs, four courses each standing proud of the one above
  ctx.layer(0.3, (B) => { cyclo(B, 0, top, W, fy + 2, { sz: 40, szy: 26, seed: 31, period: W, base: 2.3 });
    [[52, 70, 0], [150, 58, 1], [262, 84, 0], [372, 64, 1], [462, 56, 0]].forEach(([cx, w, pt], i) => P.reliefArch(B, cx, fy - (pt ? 8 : 0), w, { pointed: !!pt, rw: 12, nv: pt ? 8 : 7, seed: i * 5, base: 2.3, yb: fy, period: W }));
    P.footing(B, fy, H - 6, { n: 4, seed: 32, t: 2.1 });
    P.parapet(B, 0, W, top + 2, 20, { seed: 33, period: W, sz: 16 });
    for (const sx of [104, 212, 318, 420]) { const sl = top + 24; B.rect(sx - 3, sl - 4, 9, 4, at(CY, 3.2)); B.hline(sx - 3, sx + 5, sl - 4, at(CY, 4.6)); B.rect(sx - 1, sl, 4, 2, Dp[0]); B.px(sx + 2, sl, Dp[1]);
      for (let y = sl + 2; y < fy; y++) { const spread = Math.min(3, 1 + ((y - sl) >> 4)), ox = Math.round(2 * Math.sin((y - sl) / 13 + sx)); for (let i = -spread; i <= spread; i++) { if (Math.abs(i) === spread && P.hash(sx + i, y >> 2, 4) < 0.5) continue; const c = B.get(sx + 1 + i + ox, y); if (c >>> 24 && c !== Dp[0]) B.px(sx + 1 + i + ox, y, P.lit(c, i === 0 ? -2 : -1)); } } }
    P.milestone && 0; const mx = 360; B.rect(mx - 6, top - 30, 12, 14, at(CY, 2.8)); B.poly([[mx - 6, top - 30], [mx, top - 36], [mx + 6, top - 30]], at(CY, 3.4)); B.rect(mx + 3, top - 30, 3, 14, at(CY, 3.6)); B.rect(mx - 3, top - 26, 2, 5, Dp[0]); B.rect(mx + 1, top - 26, 1, 5, Dp[0]);
    for (const [px, sd] of [[24, 1], [196, 2], [440, 3]]) { pole(B, px, top - 92, top - 18, { w: 3 }); banner(B, px + 5, top - 86, 14, 44, { tail: 'swallow', dull: 1, seed: sd, sway: -2 }); B.hline(px + 3, px + 20, top - 87, Ir[2]); }
    for (const [x, y, sd] of [[124, 112, 4], [300, 92, 6], [492, 126, 8]]) P.thorn(B, x, y, { len: 10, w: 2, seed: sd, depth: 2, limbs: 3 });
    P.scree(B, 0, W, H, (x) => H - 6 - Math.round(6 * pn(x, 32, 9) + 3 * pn(x, 8, 2)), { seed: 9, sz: 7, period: W }); }); });

export const ITEMS = [
  { k: 'par_velscour_storm', title: 'Castle Velscour on its basalt crag against the storm: spire, bell tower and keep, the switchback scratched up the crag, a sea of cloud below', paint: velscourStorm },
  { k: 'par_basalt_crag', title: 'The crag face near: basalt colonnade and a fan of curving prisms, the road ledge with its cyclopean parapet and banners, the castle far above', paint: basaltCrag },
  { k: 'par_switchback_tiers', title: 'Three level tiers of the switchback on cyclopean walls, ramps and round bastions at the turns, braziers, banners and an empty gibbet', paint: switchbackTiers },
  { k: 'par_relieving_arches', title: 'A long cyclopean revetment with blind relieving arches round and pointed, drain spouts and stains, the road above with a milestone and banners', paint: relievingArches },
];
