// Mages' Rise parallax, part E: silhouettes of the Rise's crags, domes, banners and wards (roster in _parallax_a.mjs).
import * as P from './_parallax_kit.mjs';
import { block } from './_parallax_d.mjs';
const { K, W, silTx, towerSil, domeSil, turretSil, archCut, rockSil, roofs, veil, pane, at, hash, pn, bayer, Dp, Gl, Gv, Sk } = P;

// a crystal prism as a mask, seen side-on as a hexagonal shaft: two faces split along its axis (the one toward the moon, on the right, a lighter value), its
// point cut in two facets the same way; from (x, yb) leaning by `ang`, w wide
function prismSil(S, x, yb, len, ang, w, vL, vR) { const dx = Math.sin(ang), dy = -Math.cos(ang), nx = Math.cos(ang), ny = Math.sin(ang), tip = w * 0.9, h = w / 2, ax = 0.12 * w;
  const A = [x + nx * ax, yb + ny * ax], E = [x + nx * ax + dx * len, yb + ny * ax + dy * len];
  S.poly([[x - nx * h, yb - ny * h], [x - nx * h + dx * (len - tip), yb - ny * h + dy * (len - tip)], E, A], vL);
  S.poly([A, E, [x + nx * h + dx * (len - tip), yb + ny * h + dy * (len - tip)], [x + nx * h, yb + ny * h]], vR); }
// a jagged crag's top: runs between broken corners, each its own pitch, a steep fracture face (50..64 degrees) then a ledge or a gentle back (8..24),
// climbing and falling within [base - amp, base]; never a smooth dune; wraps over 512 (the last run is bent to meet the first corner)
const jag = (base, amp, seed) => { const V = [[0, base - amp * 0.5]]; let x = 0, y = base - amp * 0.5, i = 0;
  while (x < W - 12) { const steep = i % 2 === 0, len = steep ? 6 + hash(i, 1, seed) * 14 : 10 + hash(i, 1, seed) * 26, ang = (steep ? 50 + hash(i, 2, seed) * 14 : 8 + hash(i, 2, seed) * 16) * Math.PI / 180;
    let dir = hash(i, 3, seed) > 0.5 ? 1 : -1; const dy = Math.min(len * Math.tan(ang), amp * 0.7); if (y - dy < base - amp) dir = 1; if (y + dy > base) dir = -1;
    x = Math.min(W, x + (steep ? dy / Math.tan(ang) : len)); y += dir * (steep ? dy : Math.min(dy, len * Math.tan(ang))); V.push([x, y]); i++; } V.push([W, V[0][1]]);
  return (x) => { x = ((x % W) + W) % W; for (let k = 0; k + 1 < V.length; k++) if (x < V[k + 1][0]) { const t = (x - V[k][0]) / Math.max(1e-6, V[k + 1][0] - V[k][0]); return V[k][1] + (V[k + 1][1] - V[k][1]) * t; } return V[0][1]; }; };

// E1: crags of the Rise, jagged and fractured, with groups of dim crystal prisms breaking out of them, each group radiating from one root, far and near
// (every prism two faces: the one toward the moon a step lighter; a violet rim on its tops and right edges, never lit)
export const silCrystalSpires = silTx(240, (S, T, H) => {
  // a group: thick prisms rooted along a short seam deep in the rock, the longest near upright, the rest leaning out from it unevenly, of all lengths
  const group = (x, y, size, ang, n, sd, vL, vR) => { const ord = [...Array(n).keys()].sort((a, b) => Math.abs(a - (n - 1) / 2) - Math.abs(b - (n - 1) / 2)).reverse();
    for (const i of ord) { const q = n === 1 ? 0 : i / (n - 1) - 0.5, h1 = hash(i, 1, sd), h2 = hash(i, 2, sd), a = ang + q * 0.9 + (h1 - 0.5) * 0.22,
      len = size * (1 - Math.abs(q) * 0.9) * (0.55 + 0.45 * h2), w = Math.max(7, Math.round(size * 0.22 * (1 - Math.abs(q) * 0.3))); prismSil(S, x + q * size * 0.42, y + 14 + Math.abs(q) * 8, len + 14, a, w, vL, vR); } };
  const far = jag(H - 70, 64, 5); S.fn(0, W, far, H, 3);
  for (const [x, sz, ang, n] of [[60, 100, -0.1, 5], [196, 58, 0.22, 3], [300, 76, -0.18, 4], [420, 116, 0.06, 6]]) group(x, Math.round(far(x)), sz, ang, n, x, 11, 17);
  const near = jag(H - 36, 40, 9); S.fn(0, W, near, H, 1);
  for (const [x, sz, ang, n] of [[128, 80, 0.14, 4], [338, 94, -0.12, 5], [486, 48, 0.28, 3]]) group(x, Math.round(near(x)), sz, ang, n, x + 7, 10, 16);
  rockSil(S, (x) => H - 14 + pn(x, 32, 9) * 6, H, 1); });

// E2: the reading halls' pointed domes on their drums in two depths (one design: the dome mask), their lanterns, the halls' ranges under them
export const silDomes = silTx(208, (S, T, H) => {
  for (const [x, R] of [[110, 36], [380, 42]]) { const yb = H - 84; domeSil(S, x, yb, R, { v: 3 }); block(S, x - R - 30, x + R + 30, yb, H, 3); }
  for (const [x, R] of [[250, 30], [490, 26]]) { const yb = H - 62; domeSil(S, x, yb, R, { v: 2 }); block(S, x - R - 24, x + R + 24, yb, H, 2); }
  towerSil(S, 20, H - 30, { k: 0.6, w: 20, h: 230, cap: 70, v: 2 });
  roofs(S, H, 48, 1, 31, { vary: 18 });
  return (T2) => { pane(T2, 249, H - 70, 3, 5, 1); pane(T2, 489, H - 68, 2, 4, 1); }; });

// E3: a wall-walk hung with the blue ward-eye banners on their poles, ward-towers behind it (the banners dim cloth, their device the ward-eye: an almond
// with its pupil)
export const silBanners = silTx(224, (S, T, H) => {
  for (const [x, w, h] of [[90, 20, 175], [350, 26, 160]]) towerSil(S, x, H - 40, { k: 0.62, w, h, cap: 70, v: 3 });
  for (const [x, w, h] of [[220, 32, 170], [480, 24, 160]]) towerSil(S, x, H - 20, { k: 0.8, w, h, cap: 70, v: 2 });
  const top = H - 70; S.rect(0, top, W, H, 1); S.rect(0, top - 3, W, top, 1); for (let x = 0; x < W; x += 12) S.rect(x, top - 10, x + 7, top - 3, 1);
  const B = []; for (let i = 0; i < 4; i++) { const px = 64 + i * 128; S.rect(px - 1, top - 86, px + 1, top - 3, 1); S.rect(px - 12, top - 82, px + 13, top - 80, 1); S.rect(px - 1, top - 92, px + 1, top - 86, 1);
    const bw = 18, bh = 46, x0 = px - 9; for (let x = x0; x < x0 + bw; x++) { const u = (x - x0) / (bw - 1), hem = bh - Math.round(12 * (1 - Math.abs(u - 0.5) * 2)); for (let y = top - 80; y < top - 80 + hem; y++) S.set(x, y, 12); } B.push([px, top - 80]); }
  return (T2) => { for (const [px, y] of B) { const cx = px, cy = y + 15, aw = 6.5, ah = 3.6, inA = (x, yy) => { const u = (x + 0.5 - cx) / aw, v = (yy + 0.5 - cy) / ah; return Math.abs(u) <= 1 && Math.abs(v) <= 1 - u * u; };
      for (let yy = cy - 5; yy <= cy + 5; yy++) for (let x = cx - 8; x <= cx + 8; x++) if (inA(x, yy)) T2.px(x, yy, !inA(x - 1, yy) || !inA(x + 1, yy) || !inA(x, yy - 1) || !inA(x, yy + 1) ? Gl[3] : Gl[2]);
      T2.px(cx - 1, cy - 1, Dp[0]); T2.px(cx, cy - 1, Dp[0]); T2.px(cx - 1, cy, Dp[0]); T2.px(cx, cy, Dp[1]); T2.px(cx, cy - 1, Dp[1]); T2.px(cx - 1, cy - 1, Dp[0]); }
    pane(T2, 218, H - 20 - 96, 3, 5, 1); }; });

// E4: the ward-veil: the skyline of the Rise (its towers bedded in the roofs), and over it the wards hanging in the sky as curtains of dim violet light,
// each a fall of rays 3..6 px wide from a sinuous top edge, dithered away as they fall (no line anywhere)
export const silVeil = silTx(256, (S, T, H) => {
  for (const [x, w, h] of [[40, 18, 200], [170, 24, 228], [300, 15, 190], [430, 21, 214]]) towerSil(S, x, H - 20, { k: 0.58, w, h, cap: 70, v: 2 });
  domeSil(S, 236, H - 52, 28, { v: 3 }); domeSil(S, 370, H - 48, 22, { v: 3 });
  roofs(S, H, 48, 1, 41, { vary: 16 });
  return (T2) => veil(T2, [[-60, 170, 22, 7, 76, 3], [120, 330, 40, 9, 64, 8], [300, 470, 16, 6, 84, 13], [420, 560, 52, 5, 48, 17]], H); });

export const ITEMS = [
  { k: 'par_sil_crystal_spires', title: 'Silhouette: jagged crags of the Rise with radiating groups of faceted dim crystal prisms breaking out of them, far and near', paint: silCrystalSpires },
  { k: 'par_sil_domes', title: 'Silhouette: the reading halls\' pointed domes on their drums in two depths, their lanterns, the ranges under them', paint: silDomes },
  { k: 'par_sil_banners', title: 'Silhouette: a wall-walk hung with blue ward-eye banners on their poles, ward-towers behind it', paint: silBanners },
  { k: 'par_sil_veil', title: 'Silhouette: the ward-veil hanging over the towers of the Rise as curtains of dim violet light, fading as they fall', paint: silVeil },
];
