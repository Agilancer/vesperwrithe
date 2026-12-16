// Mages' Rise parallax, part E: silhouettes of the Rise's crags, domes, banners and wards (roster in _parallax_a.mjs).
import * as P from './_parallax_kit.mjs';
import { block } from './_parallax_d.mjs';
const { K, W, silTx, towerSil, domeSil, turretSil, archCut, rockSil, pane, at, hash, pn, bayer, Dp, Gl, Gv, Sk } = P;

// a crystal prism as a mask: a long hexagonal shaft from (x, yb) leaning by `ang`, w wide, its point cut in two facets
function prismSil(S, x, yb, len, ang, w, v) { const dx = Math.sin(ang), dy = -Math.cos(ang), nx = Math.cos(ang), ny = Math.sin(ang), tip = w * 0.9, h = w / 2;
  S.poly([[x - nx * h, yb - ny * h], [x - nx * h + dx * (len - tip), yb - ny * h + dy * (len - tip)], [x + dx * len, yb + dy * len], [x + nx * h + dx * (len - tip), yb + ny * h + dy * (len - tip)], [x + nx * h, yb + ny * h]], v); }

// E1: crags of the Rise with dim crystal prisms rising out of them like spires, far and near (the crystals rimmed in dim violet, never lit)
export const silCrystalSpires = silTx(240, (S, T, H) => {
  // each spire a cluster as quartz grows: a tall hexagonal prism with one or two shorter ones grown against its flank, near parallel, each with its facet edge
  // catching a dim violet line on its lit side (so they read as crystal, never as stones or fingers)
  const F = []; const spire = (x, yb, len, ang, v, k = 2) => { const w = Math.max(8, len * 0.2); for (let i = 0; i < k; i++) { const s2 = i === 0 ? 0 : i === 1 ? 1 : -1, L = len * (i === 0 ? 1 : i === 1 ? 0.62 : 0.45), ww = w * (i === 0 ? 1 : 0.8), a = ang + s2 * 0.1, xx = x + s2 * (w * 0.5 + ww * 0.5 - 1);
      prismSil(S, xx, yb + 6, L, a, ww, v); F.push([xx, yb + 6, L, a, ww]); } };
  const far = (x) => H - 70 - pn(x, 128, 2) * 60 - pn(x, 32, 3) * 16; S.fn(0, W, far, H, 3);
  for (const [x, len, ang, k] of [[50, 96, -0.06, 3], [176, 60, 0.1, 1], [262, 78, 0.04, 2], [404, 120, -0.03, 3], [468, 54, 0.12, 1]]) spire(x, Math.round(far(x)), len, ang, 11, k);
  const near = (x) => H - 30 - pn(x, 128, 6) * 50 - pn(x, 16, 7) * 8; S.fn(0, W, near, H, 1);
  for (const [x, len, ang, k] of [[126, 74, 0.08, 2], [330, 90, -0.05, 3], [492, 44, 0.1, 1]]) spire(x, Math.round(near(x)), len, ang, 10, k);
  const post = (T2) => { for (const [x, yb, L, a, w] of F) { const dx = Math.sin(a), dy = -Math.cos(a), nx = Math.cos(a), ny = Math.sin(a); for (let t = 3; t < L - w * 0.9; t++) { const px = Math.round(x + dx * t + nx * w * 0.18), py = Math.round(yb + dy * t + ny * w * 0.18); const v = S.get(px, py); if (v === 10 || v === 11) T2.px(px, py, v === 10 ? Gv[0] : Gv[0]); } } };
  rockSil(S, (x) => H - 14 + pn(x, 32, 9) * 6, H, 1); return post; });

// E2: the reading halls' pointed domes on their drums in two depths (one design: the dome mask), their lanterns, the halls' ranges under them
export const silDomes = silTx(208, (S, T, H) => {
  for (const [x, R] of [[110, 36], [380, 42]]) { const yb = H - 70; domeSil(S, x, yb, R, { v: 3 }); block(S, x - R - 30, x + R + 30, yb, H, 3); }
  for (const [x, R] of [[250, 30], [490, 26]]) { const yb = H - 44; domeSil(S, x, yb, R, { v: 2 }); block(S, x - R - 24, x + R + 24, yb, H, 2); }
  towerSil(S, 20, H - 30, { k: 0.6, h: 200, cap: 70, v: 2 });
  S.rect(0, H - 22, W, H, 1); for (const [x0, x1, h, g] of [[30, 100, 16, 1], [150, 210, 22, 0], [300, 350, 14, 1], [420, 470, 20, 0]]) block(S, x0, x1, H - 22 - h, H, 1, { gable: !!g });
  return (T2) => { pane(T2, 249, H - 52, 3, 5, 1); pane(T2, 489, H - 50, 2, 4, 1); }; });

// E3: a wall-walk hung with the blue ward-eye banners on their poles, ward-towers behind it (the banners dim cloth, their device a pale pointed arch)
export const silBanners = silTx(224, (S, T, H) => {
  for (const [x, k, h] of [[90, 0.62, 230], [350, 0.6, 210]]) towerSil(S, x, H - 40, { k, h, cap: 70, v: 3 });
  for (const [x, h] of [[220, 150], [480, 140]]) towerSil(S, x, H - 20, { k: 0.8, h, cap: 70, v: 2 });
  const top = H - 70; S.rect(0, top, W, H, 1); S.rect(0, top - 3, W, top, 1); for (let x = 0; x < W; x += 12) S.rect(x, top - 10, x + 7, top - 3, 1);
  const B = []; for (let i = 0; i < 4; i++) { const px = 64 + i * 128; S.rect(px - 1, top - 86, px + 1, top - 3, 1); S.rect(px - 12, top - 82, px + 13, top - 80, 1); S.rect(px - 1, top - 92, px + 1, top - 86, 1);
    const bw = 18, bh = 46, x0 = px - 9; for (let x = x0; x < x0 + bw; x++) { const u = (x - x0) / (bw - 1), hem = bh - Math.round(12 * (1 - Math.abs(u - 0.5) * 2)); for (let y = top - 80; y < top - 80 + hem; y++) S.set(x, y, 12); } B.push([px, top - 80]); }
  return (T2) => { for (const [px, y] of B) { const A = K.archShape(px - 0.5, y + 12, 8, { hs: 1, inset: 1, r: 7 }); for (let yy = y + 7; yy < y + 20; yy++) for (let x = px - 6; x < px + 6; x++) { const inn = (xx, y2) => y2 < y + 20 && (A.inside(xx, y2) || (y2 >= A.yc && Math.abs(xx + 0.5 - px + 0.5) < A.jw)); if (inn(x, yy) && (!inn(x - 1, yy) || !inn(x + 1, yy) || !inn(x, yy - 1) || yy === y + 19)) T2.px(x, yy, Gl[3]); } T2.px(px - 1, y + 14, Gl[3]); }
    pane(T2, 218, H - 20 - 96, 3, 5, 1); }; });

// E4: the ward-veil: the skyline of the Rise, and from the crystal point of each ward-tower to the next the ward drawn across the sky as a thin dim violet line
// vaulting between the points as a taut arc with a faint dithered haze round it (the wards are where the veil is: it starts and ends on the towers)
export const silVeil = silTx(256, (S, T, H) => {
  const tops = []; for (const [x, k, h] of [[40, 0.56, 200], [170, 0.6, 228], [300, 0.54, 190], [430, 0.58, 214]]) tops.push([x, Math.round(towerSil(S, x, H - 20, { k, h, cap: 70, v: 2 }).apex - 14 * k - 5 * k)]);
  domeSil(S, 236, H - 40, 28, { v: 3 }); domeSil(S, 370, H - 34, 22, { v: 3 });
  rockSil(S, (x) => H - 24 + pn(x, 64, 5) * 10, H, 1); for (const [x0, x1, h, g] of [[90, 140, 20, 1], [330, 390, 16, 0], [470, 520, 22, 1]]) block(S, x0, x1, H - 24 - h, H, 1, { gable: !!g });
  // the wards vault from point to point over the Rise: each a taut arc rising between two crystal points, brightest where it leaves a point, a faint dither round it
  return (T2) => { tops.sort((a, b) => a[0] - b[0]); for (let i = 0; i < tops.length; i++) { const [xa, ya] = tops[i], [xb0, yb] = tops[(i + 1) % tops.length], xb = xb0 < xa ? xb0 + W : xb0, rise = (xb - xa) * 0.22;
      for (let x = xa + 1; x < xb; x++) { const t = (x - xa) / (xb - xa), y = Math.round(ya + (yb - ya) * t - rise * Math.sin(t * Math.PI)), e = Math.min(t, 1 - t);
        if (!(T2.get(x, y) >>> 24)) T2.px(x, y, e < 0.12 ? Gv[2] : Gv[1]); for (const j of [-1, 1]) if (!(T2.get(x, y + j) >>> 24) && bayer(x, y + j) < (e < 0.12 ? 0.5 : 0.25)) T2.px(x, y + j, Gv[0]); } } }; });

export const ITEMS = [
  { k: 'par_sil_crystal_spires', title: 'Silhouette: crags of the Rise with dim crystal prisms rising from them like spires, far and near, rimmed in dim violet', paint: silCrystalSpires },
  { k: 'par_sil_domes', title: 'Silhouette: the reading halls\' pointed domes on their drums in two depths, their lanterns, the ranges under them', paint: silDomes },
  { k: 'par_sil_banners', title: 'Silhouette: a wall-walk hung with blue ward-eye banners on their poles, ward-towers behind it', paint: silBanners },
  { k: 'par_sil_veil', title: 'Silhouette: the ward-veil vaulting as thin dim violet arcs from the crystal point of each ward-tower to the next', paint: silVeil },
];
