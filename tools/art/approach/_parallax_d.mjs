// The Castle Approach parallax, part D: the six SILHOUETTES over alpha sky (13..18 of the roster in part A). Each is a wrapping depth mask (4 farthest, 2 far, 1 middle,
// 3 near) with a cold moon rim on tops and right edges; the only colour laid after is dim warm panes, the red throne window, brazier coals and dull red cloth.
import * as P from './_parallax_kit.mjs';
const { W, Cv, Sil, silStrip, castleSil, castle, castleLights, pane, coals, streamer, pn, fb, wrapd, hash, at, lit, bayer, Dp, St, Cp, Wd, Fl, Ir, Cd } = P;

// the stepped skyline of a basalt edge: prisms 7..12 wide, each flat-topped, their heads stepping (the crag's own silhouette, never a smooth hill)
const prisms = (S, x0, x1, top, v, sd, o = {}) => { let x = x0, i = 0; while (x < x1) { const w = (o.wmin ?? 7) + Math.floor(hash(i, 1, sd) * ((o.wmax ?? 12) - (o.wmin ?? 7))), t = top(x + w / 2) + Math.floor(hash(i, 2, sd) * (o.step ?? 7));
    S.rect(x, t, Math.min(x + w, x1), S.h, v); if (o.notch && hash(i, 3, sd) > 0.7) S.rect(x + w - 2, t, x + w, t + 2, 0); x += w; i++; } };
// a far house in a row of roofs: a block with a pitched roof (gable or hip), at least 2 x 2 lit panes laid after
const house = (S, x, yb, w, h, v, roof, after) => { S.rect(x, yb - h, x + w, yb + 40, v); const rh = Math.max(2, Math.round(w * (roof === 'steep' ? 0.6 : 0.4)));
  if (roof !== 'flat') S.poly([[x - 1, yb - h], [x + w / 2, yb - h - rh], [x + w + 1, yb - h]], v); else S.rect(x, yb - h - 2, x + w, yb - h, v); if (after) after(x, yb - h); };

// 13: the castle LOOMING close over the crag top: the back rank far, the front near, the bell in the open belfry against the sky; lit slits and the red throne window
export const silVelscour = silStrip(256, (S, T, H) => { const cx = 250, yb = 228, s = 1.02;
  prisms(S, 0, W, (x) => 168 + Math.round(36 * pn(x, 128, 3) + 10 * pn(x, 32, 4)), 2, 5, { step: 8 });   // the far crag shoulders
  castleSil(S, cx, yb, s, { v: 1, vb: 2 });
  prisms(S, cx - 230, cx + 230, (x) => yb - 2 + Math.round(Math.max(0, Math.abs(wrapd(x, cx)) - 196) * 1.4), 1, 7, { step: 4 });   // the castle rock
  prisms(S, -40, W, (x) => H - 18 - Math.round(16 * pn(x, 64, 9)), 3, 8, { step: 6, wmin: 9, wmax: 16 });   // the near edge
  const B = new Cv(W, H, true), lights = castle(B, cx, yb, s, { seed: 4, litP: 0.72, crag: false });
  return (T2) => { castleLights(T2, lights); }; }, { rimT: St[3], rimR: St[2], rimT2: St[2], rimR2: Dp[3] });

// 14: the lights of Phobos far below: rows of roofs in four depths, the city's towers and smoking stacks, mist lying between the rows, dim lit panes
export const silPhobosLights = silStrip(176, (S, T, H) => { const panes = [], stacks = [];
  const row = (yb0, v, w0, w1, h0, h1, sd, pP, amp) => { let x = -6, i = 0; while (x < W) { const tall = hash(i, 10, sd) > 0.86, w = w0 + Math.floor(hash(i, 1, sd) * (w1 - w0)), h = Math.round((h0 + Math.floor(hash(i, 2, sd) * (h1 - h0))) * (tall ? 1.7 : 1)), yb = yb0 + Math.round(amp * (pn(x, 64, sd) - 0.5)), r = hash(i, 3, sd);
      house(S, x, yb, w, h, v, r > 0.7 ? 'steep' : r < 0.12 ? 'flat' : 'gable', (hx, ht) => { const n = Math.floor(hash(i, 4, sd) * 3); for (let k = 0; k < n; k++) if (hash(i, k + 5, sd) < pP) panes.push([hx + 2 + Math.floor(hash(i, k + 8, sd) * Math.max(1, w - 5)), ht + 2 + Math.floor(hash(i, k + 11, sd) * Math.max(1, h - 5)), v]); });
      if (hash(i, 6, sd) > 0.82) { const sx = x + Math.floor(w * 0.7), st = yb - h - 6 - Math.floor(hash(i, 7, sd) * 5); S.rect(sx, st, sx + (v === 4 ? 2 : 3), yb - h, v); stacks.push([sx, st, v]); }
      x += w + (hash(i, 9, sd) > 0.7 ? 2 : 0); i++; } };
  row(96, 4, 7, 13, 5, 10, 11, 0.4, 10); row(118, 2, 9, 17, 8, 14, 12, 0.35, 10); row(142, 1, 13, 24, 12, 20, 13, 0.3, 8); row(168, 3, 18, 34, 14, 24, 14, 0.25, 6);
  // the city's towers: a belfry, two spires, a dome, set into the rows
  const tower = (x, yb, w, h, cap, v) => { S.rect(x, yb - h, x + w, yb + 30, v); if (cap === 'spire') S.poly([[x - 1, yb - h], [x + w / 2, yb - h - w * 2.4], [x + w + 1, yb - h]], v); else if (cap === 'dome') S.ell(x + w / 2, yb - h, w / 2 + 1, w * 0.45, v); else { S.rect(x - 1, yb - h - 2, x + w + 1, yb - h, v); S.rect(x + 2, yb - h + 3, x + w - 2, yb - h + 7, 0); } };
  tower(70, 100, 5, 24, 'spire', 4); tower(206, 122, 8, 34, 'bel', 2); tower(318, 98, 6, 20, 'dome', 4); tower(402, 124, 6, 30, 'spire', 2); tower(150, 146, 10, 36, 'spire', 1); tower(470, 146, 12, 26, 'dome', 1);
  return (T2) => {
    // mist lying in the lanes between the rows: each row's foot lifted a dithered step or two (haze, value not blur)
    for (const [y0, y1, k] of [[92, 104, 0.7], [114, 126, 0.6], [138, 150, 0.5], [162, 170, 0.35]]) for (let y = y0; y < y1; y++) { const q = (y - y0) / (y1 - y0); for (let x = 0; x < W; x++) { const c = T2.get(x, y); if (!(c >>> 24)) continue; const n = Math.floor(q * k * (0.6 + fb(x, 4, y >> 3) * 0.8) * 2 + bayer(x, y) * 0.9); if (n > 0) T2.px(x, y, lit(c, Math.min(2, n))); } }
    for (const [x, y, v] of panes) { const d = v === 4 ? 1 : v === 2 ? 1 : 0; T2.rect(x, y, 2, 2, Wd[2 - d]); if (v === 3 || v === 1) T2.px(x + 1, y, Wd[3]); }
    // smoke from the stacks: a ribbon rising and bent downwind (left), widening, a lit edge on its right; it thins out (steps away) as it rises
    for (const [sx, st, v] of stacks) { const len = 9 + (sx % 5); for (let t = 0; t < len; t++) { const x = Math.round(sx + 1 - t * 0.6), y = st - 1 - t, w = 2 + (t > 5 ? 1 : 0); for (let j = 0; j < w; j++) T2.px(x + j, y, j === w - 1 && v !== 4 ? Dp[3] : Dp[2]); } } }; },
  { base4: Dp[3], rimT2: St[3], rimR2: Dp[3] });

// 15: a ridge of wind-bent black thorn streaming downwind (left), a cairn and an empty gibbet on the crest, a far ridge behind and the near bank
export const silThornRidge = silStrip(200, (S, T, H) => { const crest = (x) => 146 + Math.round(22 * pn(x, 128, 21) + 8 * pn(x, 32, 22));
  for (let x = 0; x < W; x++) S.rect(x, 112 + Math.round(30 * pn(x, 128, 23) + 8 * pn(x, 16, 24)), x + 1, H, 2);
  prisms(S, 0, W, crest, 1, 25, { step: 4, wmin: 10, wmax: 22 });
  for (const [x, len, w, sd, d] of [[34, 52, 7, 3, 3], [120, 30, 4, 5, 3], [212, 64, 8, 7, 4], [258, 22, 3, 9, 2], [440, 44, 6, 11, 3], [486, 18, 3, 13, 2]]) P.thorn(S.as(1), x, crest(x) + 3, { len, w, seed: sd, depth: d, limbs: 4, wind: -1 });
  // the cairn: rounded stones piled, a crook on top with a bell
  const cx = 330, cy = crest(cx) + 2; for (let i = 0; i < 18; i++) { const r = 4 + hash(i, 1, 3) * 4, lv = Math.floor(i / 5); S.ell(cx + (hash(i, 2, 3) - 0.5) * (30 - lv * 7), cy - r * 0.6 - lv * 7, r, r * 0.7, 1); }
  S.rect(cx - 1, cy - 70, cx + 1, cy - 24, 1); S.seg(cx, cy - 70, cx + 8, cy - 68, 1, 1); S.rect(cx + 8, cy - 68, cx + 9, cy - 64, 1); S.poly([[cx + 5, cy - 56], [cx + 6, cy - 63], [cx + 11, cy - 63], [cx + 12, cy - 56]], 1);
  P.gibbet(S.as(1), 384, crest(384) + 3, 104, { dir: -1, arm: 30, cw: 12, ch: 24, chain: 12 });
  prisms(S, -20, W, (x) => H - 14 - Math.round(10 * pn(x, 64, 27)), 3, 28, { step: 5, wmin: 12, wmax: 20 });
  P.thorn(S.as(3), 168, H - 12, { len: 26, w: 5, seed: 31, depth: 3, limbs: 3, wind: -1 }); });

// 16: tall banner poles in a gale, long swallow-tailed streamers cracking out downwind (dull blood red, the horns on each), guy ropes to stone anchors on the parapet
export const silBannerPoles = silStrip(224, (S, T, H) => { const yb = H - 22, cloth = [];
  // the far row: thin poles and short streamers, then the near ones
  for (const [x, top, sd] of [[24, 96, 1], [112, 86, 2], [206, 100, 3], [300, 90, 4], [388, 94, 5], [476, 88, 6]]) { S.rect(x, top, x + 2, yb, 2); S.poly([[x - 1, top], [x + 1, top - 6], [x + 3, top]], 2); cloth.push([x, top + 3, 30 + sd * 3, 7, 3, sd, 3]); }
  for (const [x, top, len, sd] of [[70, 22, 132, 7], [250, 34, 118, 8], [420, 18, 140, 9]]) { S.rect(x, top, x + 4, yb, 1); S.rect(x - 1, top + 6, x + 5, top + 8, 1); S.poly([[x - 1, top], [x + 2, top - 10], [x + 5, top]], 1);
    for (const [gx, gy] of [[x - 52, yb], [x + 58, yb]]) { S.cat(x + 2, top + 8, gx, gy - 4, 6, 1, 1); S.rect(gx - 4, gy - 6, gx + 5, yb, 1); }   // the guys and their anchor stones
    S.rect(x + 1, top + 12, x + 4, top + 14, 1); cloth.push([x, top + 9, len, 17, 1.1, sd, 1]); cloth.push([x, top + 52, Math.round(len * 0.6), 11, 1.3, sd + 3, 1]); }
  // the parapet along the road: a coping with joints, its top lit by the moon
  for (let x = 0; x < W; x++) S.rect(x, yb, x + 1, H, 3); for (let x = 0; x < W; x += 22 + (x % 3) * 4) S.rect(x, yb - 4, x + 18, yb, 3);
  return (T2) => { for (const [x, y, len, h, d, sd] of cloth) streamer(T2, x, y, len, h, { dir: -1, dull: d, seed: sd, amp: 3 + h / 5, wl: 26 + h, fall: 0.08 }); }; }, { rimT3: St[2], rimR3: Dp[3] });

// 17: the switchbacks above in mist: a mountain far off scored by zigzag walls, a nearer spur with its own zigzag, mist banks between, poles and brazier coals on the turns
export const silSwitchbacks = silStrip(240, (S, T, H) => { const coalsAt = [];
  const mtn = (x) => 40 + Math.round(Math.abs(wrapd(x, 300)) * 0.42 + 18 * pn(x, 32, 3) + 6 * pn(x, 8, 4)); for (let x = 0; x < W; x++) S.rect(x, mtn(x), x + 1, H, 4);
  const zig = (pts, w, v, pole) => { for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; S.seg(x0, y0, x1, y1, w, v); if (i > 0) { coalsAt.push([x0, y0 - w]); if (pole) { S.rect(x0, y0 - 16, x0 + 2, y0, v); S.rect(x0 - 4, y0 - 15, x0, y0 - 11, v); } } } };
  zig([[180, 196], [330, 166], [236, 140], [338, 116], [270, 94], [316, 74]], 4, 2, true); zig([[388, 200], [470, 176], [420, 154], [468, 136]], 4, 2, true);
  const spur = (x) => 120 + Math.round(Math.max(0, Math.abs(wrapd(x, 96)) - 40) * 0.5 + 10 * pn(x, 32, 7)); for (let x = 0; x < W; x++) { const t = spur(x); if (t < H) S.rect(x, t, x + 1, H, 2); }
  zig([[-40, 222], [140, 196], [30, 172], [128, 150], [76, 132]], 5, 1, true);
  prisms(S, -20, W, (x) => H - 16 - Math.round(8 * pn(x, 64, 9)), 3, 10, { step: 4, wmin: 14, wmax: 24 });
  return (T2) => { for (const [y0, y1, k] of [[152, 172, 0.7], [198, 218, 0.6], [106, 120, 0.45]]) for (let y = y0; y < y1; y++) { const q = 1 - Math.abs((y - (y0 + y1) / 2) / ((y1 - y0) / 2)); for (let x = 0; x < W; x++) { const c = T2.get(x, y); if (!(c >>> 24)) continue; const n = Math.floor(q * k * (0.6 + fb(x, 6, y >> 3) * 0.8) * 2 + bayer(x, y) * 0.9); if (n > 0) T2.px(x, y, lit(c, Math.min(2, n))); } }
    for (const [x, y] of coalsAt) coals(T2, x, y); }; }, { base4: Dp[3], rimT2: St[3], rimR2: Dp[3] });

// 18: towering storm heads with moonlit rims rising from a flat sea of cloud (a sky layer for the open road): alpha above, the cloud sea opaque to the foot
export const silStormHeads = () => { const H = 256, T = new Cv(W, H, true);
  P.stormHead(T, 120, 214, 190, 150, { seed: 41, base: 0.9, shear: -56 }); P.stormHead(T, 330, 218, 132, 108, { seed: 43, base: 0.7, shear: -34 }); P.stormHead(T, 452, 222, 86, 76, { seed: 47, base: 0.6, shear: -20, anvil: false });
  P.shelf(T, 200, 330, 150, 6, { seed: 49, base: 0.6, lit: 0.8 });
  P.clouds(T, { y: 236, h: 30, seed: 51, base: 1.2, step: 13, under: false }); for (let y = 228; y < H; y++) for (let x = 0; x < W; x++) if (!(T.get(x, y) >>> 24) || y >= 236) T.px(x, y, at(Cd, 0.9 - (y - 236) / 30 + (bayer(x, y) < 0.3 && y < 240 ? 0.5 : 0)));
  return T; };

export const ITEMS = [
  { k: 'par_sil_velscour', title: 'Castle Velscour looming over the crag top in silhouette: the bell in the open belfry, the spire, lit slits and the red throne window', paint: silVelscour },
  { k: 'par_sil_phobos_lights', title: 'The lights of Phobos far below: rows of roofs in four depths, towers and smoking stacks, mist in the lanes, dim lit panes', paint: silPhobosLights },
  { k: 'par_sil_thorn_ridge', title: 'A ridge of wind-bent black thorn streaming downwind, a cairn with a bell and an empty gibbet on the crest', paint: silThornRidge },
  { k: 'par_sil_banner_poles', title: 'Tall banner poles in a gale: long swallow-tailed streamers in dull blood red cracking out downwind, guy ropes to anchor stones', paint: silBannerPoles },
  { k: 'par_sil_switchbacks', title: 'The switchbacks above in mist: zigzag walls up a far mountain and a nearer spur, mist banks between, poles and brazier coals at the turns', paint: silSwitchbacks },
  { k: 'par_sil_storm_heads', title: 'Towering storm heads with moonlit rims rising from a flat sea of cloud (a sky layer)', paint: silStormHeads },
];
