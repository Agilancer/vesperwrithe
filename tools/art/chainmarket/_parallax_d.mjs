// Chainmarket parallax, part D: twelve silhouettes (alpha strips): chain festoons on posts, hoist beams with bales, the gibbet tower far, weathervanes and sign gallows,
// a forest of hung brass scales, a crow-stepped skyline under stars, a line of hung birdcages, the moon behind roof crags and a bell, wagon canopies in a cart yard,
// a pigeon loft (no birds), the castle crag behind the roofs, low cloud over gable tops.
import * as P from './_parallax_kit.mjs';
const { Tx, W, Sil, silTx, stars, moon, cloudBand, at, hash, tn, fb, Dp, St, Sk, Cd, Mo, Bz } = P; const Hl2 = P.Hl[2], Hl1 = P.Hl[1];
const crowRow = (S, yb, list, sh = 9, v = 1) => { const lo = Math.min(...list.map((l) => l[2])); S.rect(0, yb - Math.round(lo * 0.7), W, yb, v); for (const [x0, w, hh, n] of list) S.crow(x0, w, yb, yb - hh, n, sh, v); };
// where each gable's flat apex stands: the centre, the half-width of the flat, the top y (for hoist beams, vanes and gallows that stand clear in the sky)
const apexes = (yb, list, sh = 9) => list.map(([x0, w, hh, n]) => { const half = w / 2, sw = Math.floor((half - 4) / n); return { xc: x0 + half, aw: half - n * sw, top: yb - hh - sh * n }; });
// a gallows beam out from an apex edge (dir +1 right / -1 left): beam, brace, pulley, a rope to a hung load (bale or board)
const gallows = (S, a, dir, len, load) => { const ex = a.xc + dir * a.aw, y = a.top - 12, tx = ex + dir * len; S.rect(ex - 2, y, ex + 2, a.top + 4); S.rect(Math.min(ex, tx), y, Math.max(ex, tx), y + 4); S.seg(ex, y + 4, ex + dir * Math.round(len * 0.6), y + 4 + 9, 2); S.ell(tx - dir * 3, y + 6, 3, 3); S.rect(tx - dir * 3, y + 8, tx - dir * 3 + 1, y + 8 + load.rope); S.rect(tx - dir * 3 - load.w / 2, y + 8 + load.rope, tx - dir * 3 + load.w / 2, y + 8 + load.rope + load.h); };
const chim = (S, x, y, w = 10, h = 22) => { S.rect(x, y - h, x + w, y + 4); S.rect(x - 2, y - h - 3, x + w + 2, y - h); };
const star = (T, n, y1, sd) => { for (let i = 0; i < n; i++) { const x = Math.floor(hash(i, 1, sd) * W), y = 3 + Math.floor(hash(i, 2, sd) * y1); if (T.get(x, y) >>> 24) continue; const c = hash(i, 3, sd) > 0.7 ? Mo[0] : Sk[7]; T.px(x, y, c); T.px(x + 1, y, c); T.px(x, y + 1, c); T.px(x + 1, y + 1, c); } };

// s1: chain festoons on stone posts across a far lane: five posts 120 tall with ball finials, three catenaries of heavy chain between each (sagging 22..30, lowest 96 over the foot), a low roofline under
export const sFestoons = () => silTx(192, (S, T, H) => { S.rect(0, H - 30, W, H); crowRow(S, H - 30, [[-20, 92, 30, 3], [100, 76, 24, 2], [190, 96, 34, 3], [300, 70, 22, 2], [380, 90, 30, 3], [472, 80, 26, 2]]);
  for (let k = 0; k < 4; k++) { const x = 40 + k * 128; S.rect(x - 4, H - 128, x + 4, H - 28); S.rect(x - 6, H - 132, x + 6, H - 128); S.ell(x, H - 136, 4, 4);
    for (const [dy, sag] of [[104, 26], [96, 22], [88, 18]]) S.cat(x + 4, H - dy, x + 128 - 4, H - dy + 4, sag, 2); for (let i = 1; i < 12; i++) { const t = i / 12, xx = x + 4 + t * 120, yy = H - 104 + 4 * 26 * t * (1 - t) + 4 * t; S.rect(xx, yy + 2, xx + 1, yy + 5); } } });

// s2: roofs and hoist beams with hanging bales: a crow-stepped roofline (3 to 5 steps), a gallows beam out from the apex of four gables, each with a pulley and a rope to a bale
export const sHoists = () => silTx(208, (S, T, H) => { const yb = H - 20, L = [[-40, 150, 120, 5], [110, 110, 90, 4], [220, 130, 110, 5], [350, 120, 100, 4], [460, 100, 84, 3]]; S.rect(0, yb, W, H); crowRow(S, yb, L); const A = apexes(yb, L);
  [[0, 1], [1, -1], [2, 1], [3, -1], [4, 1]].forEach(([i, d]) => gallows(S, A[i], d, 40, { rope: 10, w: 14, h: 15 })); chim(S, 60, yb - 130); chim(S, 160, yb - 92); chim(S, 300, yb - 118); chim(S, 420, yb - 104); });

// s3: the gibbet tower, far: a stone-footed post 12 wide to 190, a braced arm with a cage swinging off its tip (cage 20 x 50 with bars), a chain, a low skyline of houses
export const sGibbet = () => silTx(240, (S, T, H) => { S.rect(0, H - 36, W, H); crowRow(S, H - 36, [[-30, 110, 34, 3], [120, 90, 28, 2], [330, 120, 36, 3], [450, 100, 30, 2]]);
  const px = 250; S.rect(px - 16, H - 50, px + 20, H - 36); S.rect(px - 6, H - 196, px + 6, H - 50); S.rect(px - 10, H - 204, px + 10, H - 196); S.seg(px + 6, H - 190, px + 56, H - 190, 4); S.seg(px + 6, H - 150, px + 40, H - 186, 3); S.rect(px + 54, H - 190, px + 58, H - 176);
  const cx = px + 52, cy = H - 172; S.rect(cx - 1, cy - 4, cx + 1, cy + 2); S.poly([[cx - 3, cy + 2], [cx + 3, cy + 2], [cx + 12, cy + 12], [cx - 12, cy + 12]]); for (let k = 0; k < 6; k++) S.rect(cx - 12 + k * 4.4, cy + 12, cx - 11 + k * 4.4 + 1, cy + 58); S.rect(cx - 13, cy + 12, cx + 13, cy + 15); S.rect(cx - 13, cy + 34, cx + 13, cy + 37); S.rect(cx - 13, cy + 55, cx + 13, cy + 59);
  chim(S, 90, H - 70); chim(S, 400, H - 74); });

// s4: weathervanes and sign gallows: a gable roofline with a vane on every apex (an arrow on a ball and a cross-bar) and a gallows arm with a hanging board off four of them
export const sVanes = () => silTx(208, (S, T, H) => { const yb = H - 22, L = [[-30, 100, 90, 4], [70, 80, 70, 3], [150, 110, 100, 5], [260, 70, 76, 3], [330, 110, 94, 4], [440, 110, 84, 4]]; S.rect(0, yb, W, H); crowRow(S, yb, L); const A = apexes(yb, L);
  A.forEach((a, i) => { const x = a.xc, y = a.top; S.rect(x - 1, y - 30, x + 1, y); S.ell(x, y - 32, 3, 3); S.poly([[x - 12, y - 36], [x + 14, y - 36], [x + 14, y - 34], [x - 12, y - 34]]); S.poly([[x + 14, y - 40], [x + 22, y - 35], [x + 14, y - 30]]); S.poly([[x - 12, y - 40], [x - 8, y - 35], [x - 12, y - 30]]); S.rect(x - 8, y - 50, x - 6, y - 36); if (i % 3 !== 2) gallows(S, a, i % 2 ? -1 : 1, 30, { rope: 4, w: 18, h: 14 }); }); });

// s5: a forest of brass scale-signs hung out over a lane: iron arms out from a wall, each with a balance (beam, two chains, two pans) and a post; a wall band below
export const sScales = () => silTx(200, (S, T, H) => { S.rect(0, H - 46, W, H); S.rect(0, H - 52, W, H - 46, 2); for (let x = 0; x < W; x += 16) S.rect(x, H - 56, x + 8, H - 52);
  for (const [x, y, d] of [[40, H - 140, 1], [118, H - 150, -1], [200, H - 134, 1], [290, H - 154, -1], [372, H - 138, 1], [456, H - 146, -1]]) { S.rect(x, y - 4, x + 3, H - 50); S.rect(x, y, x + d * 36, y + 3); S.seg(x, y + 3, x + d * 24, y + 16, 2); const mx = x + d * 34; S.rect(mx - 12, y + 10, mx + 13, y + 13); S.ell(mx, y + 12, 3, 3);
    for (const s of [-1, 1]) { const px = mx + s * 11; S.seg(px, y + 13, px - 4, y + 28, 1); S.seg(px, y + 13, px + 4, y + 28, 1); S.rect(px - 6, y + 28, px + 7, y + 30); S.rect(px - 4, y + 30, px + 5, y + 31); } } });

// s6: a crow-stepped skyline under stars: tall stepped gables at many heights and widths, stacks, with a field of 2 x 2 stars over the sky
export const sSkyStars = () => silTx(192, (S, T, H) => { S.rect(0, H - 24, W, H); crowRow(S, H - 24, [[-40, 110, 130, 6], [70, 64, 84, 3], [134, 96, 112, 5], [230, 56, 70, 2], [286, 120, 140, 6], [406, 64, 90, 3], [470, 82, 104, 4]]); chim(S, 30, H - 142); chim(S, 180, H - 124); chim(S, 340, H - 152); chim(S, 440, H - 98); return (T) => star(T, 80, 90, 9); });

// s7: hung cages above the eaves: a flat coped roofline with iron gallows posts at uneven spacing; six small bird cages (16 x 26: ring, dome, bars, perch) and two merchant strongcages (40 x 44, flat top, ten bars) hung on chains
const cage = (S, cx, cy, w, h, dome) => { S.rect(cx - 1, cy - 6, cx + 1, cy); if (dome) { S.poly([[cx - 2, cy], [cx + 2, cy], [cx + w / 2, cy + 9], [cx - w / 2, cy + 9]]); } else S.rect(cx - w / 2, cy, cx + w / 2, cy + 3); const y0 = cy + (dome ? 9 : 3); for (let x = cx - w / 2; x <= cx + w / 2 - 1; x += dome ? 4 : 4) S.rect(x, y0, x + 1, cy + h); S.rect(cx - w / 2 - 1, cy + h, cx + w / 2 + 1, cy + h + 3); S.rect(cx - w / 2, cy + Math.round(h * 0.5), cx + w / 2, cy + Math.round(h * 0.5) + 2, 1); S.rect(cx - w / 2 - 1, y0, cx + w / 2 + 1, y0 + 2); };
export const sCages = () => silTx(200, (S, T, H) => { const yb = H - 14; S.rect(0, yb - 40, W, H); for (let x = 0; x < W; x += 24) S.rect(x, yb - 46, x + 12, yb - 40);
  const IT = [[22, 'b', 60], [92, 's', 96], [190, 'b', 66], [236, 'b', 54], [318, 's', 100], [408, 'b', 62], [470, 'b', 70]];
  for (const [x, k, ph] of IT) { const top = yb - 40 - ph; S.rect(x - 2, top, x + 2, yb - 40); S.rect(x - 4, yb - 44, x + 6, yb - 40); const L = k === 's' ? 24 : 14; S.rect(x - 2, top, x + L, top + 3); S.seg(x, top + 3, x + Math.round(L * 0.6), top + 14, 2); const cx = x + L - 2; if (k === 's') cage(S, cx, top + 10, 40, 44, false); else cage(S, cx, top + 8, 16, 22, true); } });

// s8: the moon behind roof crags and a bell: the moon (with its halo) painted on the clear strip, a jagged roofline of gables and a small bell-cote with the bell hung in it
export const sMoonCrags = () => { const T = Tx(224), S = new Sil(224), H = 224; moon(T, 300, 80, 16); stars(T, 4, 70, 26, 4); S.rect(0, H - 22, W, H); crowRow(S, H - 22, [[-40, 120, 90, 4], [80, 70, 130, 4], [150, 90, 72, 3], [240, 66, 120, 4], [306, 130, 88, 5], [430, 100, 112, 4]]);
  const cx = 276, by = H - 22 - 120 - 4; S.rect(cx - 12, by - 26, cx - 6, by + 4); S.rect(cx + 6, by - 26, cx + 12, by + 4); S.rect(cx - 14, by - 32, cx + 14, by - 26); S.poly([[cx - 18, by - 32], [cx, by - 46], [cx + 18, by - 32]]); S.poly([[cx - 4, by - 26], [cx + 4, by - 26], [cx + 7, by - 8], [cx - 7, by - 8]]); chim(S, 100, H - 22 - 130 - 2); chim(S, 460, H - 22 - 112 - 2); S.paint(T); return T; };

// s9: a far cart yard: a low wall, four hooped wagons (130 long: bed at 36, sides to 50, canopy ribs to 84, shafts to the ground, spoked wheels 42 across) and a lean-to beam over them
const spoke = (S, cx, cy, r) => { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d <= r && d > r - 3) S.set(x, y, 1); } for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; S.seg(cx, cy, cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3), 1, 1); } S.ell(cx, cy, 3, 3); };
export const sWagons = () => silTx(176, (S, T, H) => { const g = H - 14; S.rect(0, g, W, H);
  for (const [x, w, c] of [[-20, 130, 0], [128, 110, 1], [250, 130, 0], [390, 112, 1]]) { S.rect(x + 8, g - 38, x + w, g - 30); S.rect(x + 4, g - 52, x + w + 4, g - 38); S.rect(x + w, g - 56, x + w + 5, g - 38);
    if (!c) { S.rect(x + 14, g - 70, x + w - 6, g - 52); S.ell(x + 14, g - 68, 6, 16); S.ell(x + w - 6, g - 68, 6, 16); S.rect(x + 14, g - 84, x + w - 6, g - 70); for (let k = x + 24; k < x + w - 10; k += 22) S.rect(k, g - 84, k + 2, g - 52, 2); } else { for (let k = 0; k < 5; k++) S.rect(x + 12 + k * 20, g - 76, x + 14 + k * 20, g - 52); S.rect(x + 12, g - 78, x + w - 8, g - 75); S.rect(x + 20, g - 66, x + 50, g - 52); S.rect(x + 56, g - 62, x + 84, g - 52); }
    S.seg(x + 4, g - 34, x - 44, g - 16, 2); S.seg(x + 4, g - 32, x - 44, g - 14, 2); for (const wx of [x + 28, x + w - 24]) spoke(S, wx, g - 21, 21); }
  for (const x of [60, 230, 380, 500]) S.rect(x - 3, g - 126, x + 3, g); S.rect(0, g - 130, W, g - 124); for (let x = 20; x < W; x += 60) S.seg(x, g - 124, x + 16, g - 110, 2); });

// s10: a rooftop pigeon loft: a timber hutch on four stilts with a pent roof, three holes and landing boards, a ladder, a ridge finial, on a crow-stepped roof; no birds
export const sLoft = () => silTx(192, (S, T, H) => { S.rect(0, H - 20, W, H); crowRow(S, H - 20, [[-30, 120, 60, 3], [100, 130, 90, 4], [240, 100, 64, 3], [350, 90, 80, 3], [430, 100, 66, 3]]);
  for (const [x, y] of [[170, H - 20 - 90 - 2], [380, H - 20 - 80 - 2]]) { for (const lx of [x - 20, x - 8, x + 8, x + 20]) S.rect(lx, y - 16, lx + 3, y); S.rect(x - 26, y - 44, x + 28, y - 16); S.poly([[x - 32, y - 44], [x - 22, y - 56], [x + 34, y - 56], [x + 34, y - 44]]); for (const hx of [x - 14, x, x + 14]) { S.rect(hx - 5, y - 36, hx + 5, y - 26, 3); S.rect(hx - 7, y - 26, hx + 7, y - 24); } S.rect(x + 36, y - 44, x + 38, y); for (let k = 0; k < 7; k++) S.rect(x + 28, y - 4 - k * 6, x + 38, y - 3 - k * 6); S.rect(x - 1, y - 64, x + 1, y - 56); S.ell(x, y - 66, 2, 2); } chim(S, 60, H - 20 - 62 - 2); chim(S, 260, H - 20 - 66 - 2); });

// s11: the castle's crag behind the roofs: a broken rock mass of uneven height, a curtain wall that steps with the rock in 36 px lengths with merlons, four towers of different heights (one a keep with two steps), a few dim slits, low houses in front
export const sCastleCrag = () => silTx(240, (S, T, H) => { const g = H - 20; S.rect(0, g, W, H); crowRow(S, g, [[-30, 110, 40, 3], [100, 80, 34, 2], [200, 100, 44, 3], [330, 90, 36, 3], [430, 110, 42, 3]]);
  const top = (x) => g - (50 + Math.round(110 * fb(x, 5) * (0.55 + 0.45 * Math.sin(x / 512 * Math.PI * 4 + 1)))); const wt = []; 
  for (let x = 0; x < W; x++) for (let y = top(x); y < g; y++) S.set(x, y, 2);
  for (let sx = 0; sx < W; sx += 36) { let m = 1e9; for (let x = sx; x < sx + 36; x++) m = Math.min(m, top(x)); wt.push(m); const wy = m - 6; S.rect(sx, wy, sx + 36, wy + 40, 3); for (let x = sx + 3; x < sx + 36; x += 12) S.rect(x, wy - 8, x + 6, wy); }
  for (const [x, w, hh, st] of [[70, 40, 70, 0], [186, 30, 46, 0], [300, 56, 96, 1], [430, 36, 58, 0]]) { const m = wt[Math.floor(x / 36)] - 6; S.rect(x - w / 2, m - hh, x + w / 2, m + 40, 3); for (let k = -w / 2; k < w / 2; k += 12) S.rect(x + k, m - hh - 8, x + k + 6, m - hh); if (st) { S.rect(x - w / 4, m - hh - 22, x + w / 4, m - hh, 3); for (let k = -w / 4; k < w / 4; k += 10) S.rect(x + k, m - hh - 30, x + k + 5, m - hh - 22); } }
  return (T2) => { for (const [x, y] of [[66, 90], [300, 70], [430, 110]]) for (let j = 0; j < 7; j++) for (let i = 0; i < 2; i++) T2.px(x + i, y + j, at(P.Gd, 0.1)); }; }, { base2: Hl2, base3: Hl1 });

// s12: low cloud over gable tops: a crow-stepped skyline whose upper steps vanish into two bands of drifting cloud (cloud ramp, flat-bottomed, lit on the right)
export const sLowCloud = () => { const T = silTx(192, (S, T, H) => { S.rect(0, H - 24, W, H); crowRow(S, H - 24, [[-20, 110, 118, 5], [100, 80, 96, 4], [190, 120, 128, 6], [320, 70, 90, 3], [380, 110, 120, 5], [480, 80, 100, 4]]); chim(S, 40, H - 144); chim(S, 250, H - 154); chim(S, 420, H - 146); }); cloudBand(T, 76, 26, { alpha: true, seed: 5, base: 2.2 }); cloudBand(T, 118, 30, { alpha: true, seed: 9, base: 1.6 }); return T; };

export const D = [
  { k: 'par_s_festoons', title: 'Silhouette: chain festoons strung across a far lane on stone posts', paint: sFestoons },
  { k: 'par_s_hoists', title: 'Silhouette: roofs and gallows hoist beams with hanging bales', paint: sHoists },
  { k: 'par_s_gibbet', title: 'Silhouette: the gibbet tower far, a cage swinging off its arm', paint: sGibbet },
  { k: 'par_s_vanes', title: 'Silhouette: weathervanes and sign gallows over the gables', paint: sVanes },
  { k: 'par_s_scales', title: 'Silhouette: a forest of brass scale-signs hung out over a lane', paint: sScales },
  { k: 'par_s_skystars', title: 'Silhouette: a crow-stepped skyline under stars', paint: sSkyStars },
  { k: 'par_s_cages', title: 'Silhouette: a line of empty hung birdcages along the eaves', paint: sCages },
  { k: 'par_s_moon_crags', title: 'Silhouette: the moon behind roof crags and a bell-cote', paint: sMoonCrags },
  { k: 'par_s_wagons', title: 'Silhouette: a cart yard of hooped wagons and a lean-to beam', paint: sWagons },
  { k: 'par_s_loft', title: 'Silhouette: a rooftop pigeon loft on stilts (no birds)', paint: sLoft },
  { k: 'par_s_castle_crag', title: "Silhouette: the castle's crag and wall behind the roofs", paint: sCastleCrag },
  { k: 'par_s_low_cloud', title: 'Silhouette: low cloud over gable tops', paint: sLowCloud },
];
