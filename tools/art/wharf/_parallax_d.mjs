// The Drowned Wharf parallax, part D: the six SILHOUETTE strips (alpha sky above, an opaque foot of still water that mirrors them). Values: 4 the farthest
// (nearest the sky), 3, 2, then 1 and 5 the nearest and darkest; 9 / 8 / 7 are thin lines (rigging, rope, chain) with no rim. Roster in _parallax_a.mjs.
import * as P from './_parallax_kit.mjs';
const { K, W, silTx, ember, at, hash, pn, lit, Dp, St, Cd, Sk, Mi, Wt, Mo, Wd, Bk } = P;

// a mast from (xb, yb) leaning `lean` (dx per dy) up L px: tapering pole, a top or crosstrees, yards cockbilled; returns the masthead and a point at 3/4 height
function mast(S, xb, yb, L, lean, o = {}) { const v = o.v ?? 2, at_ = (q) => [xb + lean * L * q, yb - L * q], top = at_(1);
  for (let i = 0; i <= L; i++) { const q = i / L, [x, y] = at_(q), w = q > 0.82 ? 1 : q > 0.5 ? 2 : 3; for (let k = 0; k < w; k++) S.set(Math.round(x) - (w >> 1) + k, Math.round(y), v); }
  const tq = o.tq ?? 0.72, [tx, ty] = at_(tq); S.rect(tx - 6, ty - 1, tx + 7, ty + 2, v);
  for (const [q, len, tilt] of o.yards ?? []) { const [yx, yy] = at_(q); S.seg(yx - len, yy - tilt * len, yx + len, yy + tilt * len, q > 0.8 ? 1 : 2, v); if (o.rag && q < 0.6) { const rl = Math.round(len * 0.7); for (let k = -rl; k < rl * 0.4; k++) { const h = Math.round(6 + 12 * pn(k * 5 + xb, 8, 3) * (1 - Math.abs(k / rl))); for (let j = 1; j < h; j++) S.set(yx + k, yy + tilt * k + j, v === 1 ? 2 : v); } } }
  return { top, three: at_(0.75), tx, ty }; }
// a sunk ship's upperworks awash: a forecastle or sterncastle and the rail above the water line, masts with shrouds and stays, rags of sail
function wreck(S, x0, len, yW, o = {}) { const v = o.v ?? 1, lv = v === 1 ? 9 : v === 2 ? 8 : 7, raise = o.raise ?? 8, sd = o.seed ?? 1;
  for (let x = x0; x < x0 + len; x++) { const q = (x - x0) / len, h = Math.round(raise * (o.bowUp ? Math.pow(q, 1.6) : Math.pow(1 - q, 1.6)) + 3); S.rect(x, yW - h, x + 1, yW + 1, v); }
  if (o.castle) { const cx = o.bowUp ? x0 + len - 34 : x0 + 6; S.rect(cx, yW - raise - 14, cx + 28, yW - raise + 2, v); for (let k = 0; k < 28; k += 6) S.rect(cx + k, yW - raise - 18, cx + k + 3, yW - raise - 14, v); }
  const ms = (o.masts ?? []).map(([dx, L, lean, yards]) => mast(S, x0 + dx, yW - 2, L, lean, { v: v === 1 ? 2 : v, yards, rag: o.rag }));
  for (const m of ms) { const [hx, hy] = m.three; S.line(hx, hy, hx - 26, yW - 4, lv); S.line(hx, hy, hx + 26, yW - 4, lv); S.line(hx - 1, hy + 3, hx - 20, yW - 4, lv); S.line(hx + 1, hy + 3, hx + 20, yW - 4, lv); }
  for (let i = 0; i + 1 < ms.length; i++) S.line(ms[i].top[0], ms[i].top[1], ms[i + 1].three[0], ms[i + 1].three[1] + 6, lv);
  if (ms.length) { const m = ms[ms.length - 1]; S.cat(m.top[0], m.top[1], x0 + (o.bowUp ? len + 20 : len), yW - 6, 6, lv); } }
// 13: masts and rigging of sunk ships listing against the moon, hulls awash, two depths
export const silMasts = silTx(240, (S, T, H) => { const yW = 216;
  wreck(S, 300, 90, yW, { v: 3, raise: 5, masts: [[30, 120, 0.08, [[0.55, 26, 0.12], [0.85, 16, -0.1]]], [70, 90, 0.1, [[0.7, 18, 0.2]]]], seed: 4 });
  wreck(S, 40, 70, yW, { v: 3, raise: 4, masts: [[34, 96, -0.05, [[0.6, 20, -0.15]]]], seed: 5 });
  wreck(S, 116, 150, yW, { v: 1, raise: 10, bowUp: true, castle: true, rag: true, masts: [[40, 176, -0.06, [[0.42, 40, -0.1], [0.66, 32, 0.14], [0.9, 18, 0.05]]], [104, 150, -0.11, [[0.5, 32, 0.18], [0.8, 20, -0.08]]]], seed: 1 });
  wreck(S, 400, 110, yW, { v: 1, raise: 7, castle: true, rag: true, masts: [[30, 160, 0.13, [[0.45, 34, 0.25], [0.75, 22, 0.1]]], [84, 70, 0.2, [[0.6, 14, 0.3]]]], seed: 2 });
}, { water: { y: 216, seed: 6 } });

// 14: the city wall's river towers and water-gate, the castle on its crag far beyond (four depths)
export const silCityWall = silTx(224, (S, T, H) => { const yW = 206, cw = 96;
  // the crag and the castle, far
  for (let x = 0; x < W; x++) { const d = Math.min(Math.abs(x - 300), W - Math.abs(x - 300)), h = Math.round(Math.max(0, 70 - d * 0.42) + 18 * pn(x, 32, 7)); S.rect(x, yW - 66 - h, x + 1, yW - 56, 4); }
  for (const [cx, w, h, cap] of [[270, 14, 44, 'cone'], [292, 20, 64, 'flat'], [318, 12, 52, 'cone'], [340, 18, 40, 'flat'], [248, 10, 32, 'cone']]) { const base = yW - 126; S.rect(cx - w / 2, base - h, cx + w / 2, base + 10, 4); if (cap === 'cone') S.poly([[cx - w / 2 - 2, base - h + 1], [cx, base - h - w * 1.3], [cx + w / 2 + 2, base - h + 1]], 4); else for (let k = -w / 2; k < w / 2; k += 4) S.rect(cx + k, base - h - 4, cx + k + 2, base - h, 4); }
  S.rect(256, yW - 136, 350, yW - 122, 4);
  // the city's roofs behind the wall
  for (let x = 0; x < W; x += 1) { const h = 22 + Math.round(pn(x, 16, 4) * 16) + (pn(x, 64, 2) > 0.6 ? 10 : 0); S.rect(x, yW - cw + 10 - h, x + 1, yW - cw + 14, 3); }
  // the curtain, its hoarding along the wall-walk
  S.rect(0, yW - cw, W, yW + 1, 1); S.rect(0, yW - cw - 12, W, yW - cw, 1); for (let x = 0; x < W; x += 16) S.rect(x, yW - cw - 2, x + 2, yW - cw + 5, 1); S.poly([[0, yW - cw - 12], [W, yW - cw - 12], [W, yW - cw - 16], [0, yW - cw - 16]], 1);
  // river towers: two with timber hoardings on brackets under flat gable caps, two with machicolated parapets (corbels with the drop-holes between) and crenels
  for (const [tx, tw, th, kind] of [[60, 46, 150, 'hoard'], [196, 40, 134, 'mach'], [330, 48, 156, 'hoard'], [462, 40, 138, 'mach']]) { const top = yW - th, x0 = tx - tw / 2, x1 = tx + tw / 2; S.rect(x0, top, x1, yW + 1, 5);
    if (kind === 'hoard') { S.rect(x0 - 7, top - 16, x1 + 7, top, 5); for (let x = x0 - 6; x < x1 + 6; x += 6) { S.rect(x, top - 13, x + 1, top - 4, 7); } for (let k = 0; k < 5; k++) { const bx = x0 - 6 + k * (tw + 12) / 4; S.poly([[bx, top], [bx + 3, top], [bx + 3, top + 7]], 5); } S.poly([[x0 - 10, top - 15], [tx, top - 16 - tw * 0.6], [x1 + 10, top - 15]], 5); }
    else { S.rect(x0 - 5, top - 10, x1 + 5, top, 5); for (let x = x0 - 5; x < x1 + 5; x += 7) S.rect(x, top - 16, x + 4, top - 10, 5); for (let x = x0 - 5; x < x1 + 5; x += 7) S.rect(x + 4, top, x + 7, top + 5, 5); }
    for (const sy of [top + 22, top + 60, top + 98]) if (sy + 12 < yW - 40) S.rect(tx - 1, sy, tx + 1, sy + 12, 0); }
  // the water-gate: a round-headed arch 70 clear over the water, 48 wide
  { const gx = 262, gw = 48, gh = 70; for (let y = yW - gh; y <= yW; y++) for (let x = gx - gw / 2; x < gx + gw / 2; x++) { const d = Math.hypot(x + 0.5 - gx, Math.max(0, yW - gh + gw / 2 - y)); if (d < gw / 2) S.set(x, y, 0); } for (let x = gx - gw / 2; x < gx + gw / 2; x += 6) S.rect(x, yW - gh + gw / 2 - 2, x + 2, yW - gh + gw / 2 + 8, 1); }
  return (T) => { for (const [x, y] of [[288, yW - 170], [310, yW - 154], [96, yW - 110], [420, yW - 116]]) ember(T, x, y, 3, 4, { dim: 1.2 }); };
}, { water: { y: 206, seed: 8 } });

// 15: a treadwheel crane, a jib crane and a travelling gantry over low warehouses on the quay
export const silCranes = silTx(224, (S, T, H) => { const q = 196, yW = 210;
  S.rect(0, q, W, yW + 1, 5);
  for (const [x0, w, h, g] of [[0, 70, 40, 1], [76, 96, 52, 0], [300, 80, 44, 1], [430, 90, 56, 0]]) { S.rect(x0, q - h, x0 + w, q, 1); if (g) S.poly([[x0 - 3, q - h + 1], [x0 + w / 2, q - h - w * 0.32], [x0 + w + 3, q - h + 1]], 1); else S.rect(x0 - 4, q - h - 4, x0 + w + 4, q - h, 1); }
  // the treadwheel crane: a timber house, the great walking wheel (spokes as gaps), the jib raking out with a rope over its head-sheave to a hook
  { const cx = 230, wr = 44, wy = q - 50; S.rect(cx - 30, q - 30, cx + 30, q, 2); S.ring(cx, wy, wr - 5, wr, 2); S.ring(cx, wy, 6, 10, 2); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; S.seg(cx + Math.cos(a) * 9, wy + Math.sin(a) * 9, cx + Math.cos(a) * (wr - 4), wy + Math.sin(a) * (wr - 4), 2, 2); }
    S.ring(cx, wy, wr - 12, wr - 9, 2); S.seg(cx - 4, q - 30, cx + 2, wy - wr - 50, 6, 2); S.seg(cx + 2, wy - wr - 46, cx + 100, wy - wr - 100, 5, 2); S.seg(cx - 2, wy - wr - 30, cx + 60, wy - wr - 70, 3, 2); S.ell(cx + 100, wy - wr - 100, 5, 5, 2); S.line(cx + 103, wy - wr - 98, cx + 103, q - 70, 8); S.rect(cx + 100, q - 70, cx + 106, q - 62, 2); S.rect(cx + 92, q - 62, cx + 114, q - 46, 2); }
  // a jib crane on a post, slewed out over the water
  { const px = 380; S.rect(px - 4, q - 130, px + 4, q, 1); S.seg(px, q - 126, px - 70, q - 150, 4, 1); S.seg(px, q - 90, px - 46, q - 144, 3, 1); S.ell(px - 70, q - 150, 4, 4, 1); S.line(px - 72, q - 148, px - 72, q - 60, 9); S.rect(px - 75, q - 60, px - 69, q - 54, 1); S.rect(px + 4, q - 40, px + 22, q - 28, 1); }
  // a travelling gantry: two trestles and a beam, a crab on the beam, a load slung under it
  { const a = 20, b = 140, top = q - 118; for (const x of [a, b]) { S.seg(x - 12, q, x, top, 4, 3); S.seg(x + 12, q, x, top, 4, 3); S.seg(x - 7, q - 40, x + 7, q - 40, 2, 3); } S.rect(a - 10, top - 6, b + 10, top, 3); S.rect(86, top - 12, 104, top - 6, 3); S.line(94, top, 94, q - 74, 7); S.rect(80, q - 74, 110, q - 56, 3); }
}, { water: { y: 210, seed: 9 } });

// 16: the far bank: low roofs, a spire, a post mill and a warehouse row over a wide band of still water that mirrors them, a few dim panes
export const silFarBank = silTx(176, (S, T, H) => { const yb = 118, L = [];
  for (let x = 0; x < W; x++) { const h = 8 + Math.round(pn(x, 64, 11) * 10); S.rect(x, yb - h, x + 1, yb + 1, 4); }
  let x = 0; while (x < W) { const w = 18 + Math.floor(hash(x, 1, 5) * 34), h = 14 + Math.floor(hash(x, 2, 5) * 26), g = hash(x, 3, 5) > 0.45; S.rect(x, yb - h, x + w, yb + 1, 3); if (g) S.poly([[x - 2, yb - h + 1], [x + w / 2, yb - h - w * 0.45], [x + w + 2, yb - h + 1]], 3); if (hash(x, 4, 5) > 0.55) L.push([x + 4 + Math.floor(hash(x, 6, 5) * (w - 8)), yb - h + 5]); x += w + 1 + Math.floor(hash(x, 7, 5) * 6); }
  { const sx = 150; S.rect(sx - 9, yb - 70, sx + 9, yb, 2); S.poly([[sx - 10, yb - 69], [sx, yb - 118], [sx + 10, yb - 69]], 2); S.line(sx, yb - 126, sx, yb - 118, 8); S.rect(sx - 28, yb - 40, sx - 9, yb, 2); S.poly([[sx - 30, yb - 39], [sx - 18, yb - 52], [sx - 9, yb - 39]], 2); }
  { const mx = 380, my = yb - 52; S.rect(mx - 8, my, mx + 8, my + 22, 2); S.poly([[mx - 9, my + 1], [mx, my - 8], [mx + 9, my + 1]], 2); S.seg(mx - 2, my + 22, mx - 10, yb, 2, 2); S.seg(mx + 2, my + 22, mx + 10, yb, 2, 2); for (const [a, b2] of [[-0.7, 0.9], [0.9, 0.7], [2.4, 1], [3.9, 0.9]]) { const ex = mx + Math.cos(a) * 34, ey = my + 4 + Math.sin(a) * 34; S.seg(mx, my + 4, ex, ey, 2, 2); S.seg(mx + Math.cos(a) * 12 + Math.cos(a + 1.57) * 3, my + 4 + Math.sin(a) * 12 + Math.sin(a + 1.57) * 3, ex + Math.cos(a + 1.57) * 4, ey + Math.sin(a + 1.57) * 4, 2, 2); } }
  S.rect(440, yb - 34, 512, yb + 1, 2); for (let k = 440; k < 512; k += 14) S.poly([[k, yb - 33], [k + 7, yb - 44], [k + 14, yb - 33]], 2);
  return (T) => { for (const [px, py] of L) ember(T, px, py, 3, 4, { dim: 1.3 }); };
}, { water: { y: 118, seed: 3, glint: 0.08 } });

// 17: a forest of drowned piles in mist, three depths: far rows thin and many, a middle row, a near broken jetty (piles, braces, a few deck planks left)
export const silPiles = silTx(200, (S, T, H) => { const yW = 178;
  for (let x = 2; x < W; x += 12) { const xx = x + Math.floor(hash(x, 2, 3) * 5), h = 22 + Math.round(pn(x, 32, 3) * 16 + hash(x, 1, 3) * 8); S.rect(xx, yW - h, xx + 4, yW + 1, 4); }
  for (let x = 6; x < W; x += 21) { const h = 44 + Math.round(pn(x, 64, 5) * 26 + hash(x, 1, 5) * 10); S.rect(x, yW - h, x + 5, yW + 1, 3); if (hash(x, 2, 5) > 0.6) S.seg(x + 2, yW - h + 8, x + 23, yW - h + 26, 2, 3); }
  for (let x = 12; x < W; x += 34) { const h = 72 + Math.round(pn(x, 64, 7) * 40 + hash(x, 1, 7) * 20), w = 8 + Math.floor(hash(x, 3, 7) * 3); S.rect(x, yW - h, x + w, yW + 1, 1); for (let k = 0; k < w; k++) { const d = Math.round(hash(x + k, 4, 7) * 5 * (k % 3 === 0 ? 1 : 0.4)); for (let j = 0; j < d; j++) S.set(x + k, yW - h + j, 0); }
    if (hash(x, 5, 7) > 0.35) { S.seg(x + w, yW - 24, x + 34, yW - h + 30, 3, 1); } if (hash(x, 6, 7) > 0.55 && h > 90) S.seg(x + w, yW - h + 12, x + w + 16, yW - h + 30, 3, 1); }
  // flat mist banks (no dither): over the far and middle rows the lower part of each pile is lifted a value, the bank's top edge ragged
  return (T) => { for (let x = 0; x < W; x++) { const t1 = yW - 18 - Math.round(pn(x, 32, 8) * 10), t2 = yW - 8 - Math.round(pn(x, 16, 9) * 5); for (let y = t1; y < yW; y++) { const v = S.get(x, y); if (!v) continue; const c = T.get(x, y); if (v === 4 || v === 3) T.px(x, y, lit(c, y > t2 ? 2 : 1)); else if (y > t2) T.px(x, y, lit(c, 1)); } } };
}, { water: { y: 178, seed: 4 } });

// 18: the great wheel's rim rising over the sluice-house roofs: iron tyre on oak felloes, hand-pegs standing out from it, spokes to a hub hidden by the roofs
export const silWheelRim = silTx(256, (S, T, H) => { const cx = 256, cy = 178, R = 168, yW = 240, rf = 200, L0 = 58, L1 = 454;
  // the gantry behind it (as wb_sluice_wheel): a flat gable over the head beam, the posts, the bearing beam; then THE GREAT WHEEL in the one design
  S.poly([[L0 - 16, 46], [(L0 + L1) / 2, 18], [L1 + 16, 46]], 1); S.rect(L0 - 8, 44, L1 + 8, 56, 1); for (const x of [L0, L1 - 14]) S.rect(x, 44, x + 14, rf, 1); S.rect(L0, cy - 6, L1, cy + 6, 1);
  for (const s of [-1, 1]) { const px = s < 0 ? L0 + 14 : L1 - 14; S.seg(px, 110, px - s * 40, 56, 6, 1); }
  P.gwSil(S, cx, cy, R, { v: 2, vg: 5, chain: rf });
  S.rect(0, rf, W, yW + 1, 1); for (let x = 0; x < W; x += 1) { const k = ((x % 128) + 128) % 128, g = Math.round(30 * (1 - Math.abs(k - 64) / 64)); if (x > 96 && x < 416) continue; S.rect(x, rf - g, x + 1, rf, 1); }
  return (T) => { for (const [x, y] of [[30, rf + 12], [470, rf + 16]]) ember(T, x, y, 4, 6, { dim: 1 }); };
}, { water: { y: 240, seed: 10 } });

export const ITEMS = [
  { k: 'par_sil_masts', title: 'Silhouette: masts and rigging of sunk ships listing against the sky, rags of sail on cockbilled yards, hulls awash', paint: silMasts },
  { k: 'par_sil_city_wall', title: "Silhouette: the city wall's river towers and water-gate, the city's roofs, the castle on its crag far beyond", paint: silCityWall },
  { k: 'par_sil_cranes', title: 'Silhouette: a treadwheel crane, a jib crane and a travelling gantry with a slung load over low warehouses on the quay', paint: silCranes },
  { k: 'par_sil_far_bank', title: "Silhouette: the far bank's roofs, a spire and a post mill over a wide band of still water that mirrors them", paint: silFarBank },
  { k: 'par_sil_piles', title: 'Silhouette: a forest of drowned piles and a broken jetty in three depths of river mist', paint: silPiles },
  { k: 'par_sil_wheel_rim', title: "Silhouette: the great wheel on its gantry over the sluice-house roofs: grooved tyre, twelve spokes, ratchet, drum, the hauling chain", paint: silWheelRim },
];
