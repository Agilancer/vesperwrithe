// Mages' Rise parallax, part D: silhouettes of the Rise's architecture (roster in _parallax_a.mjs). Masks in depth values over alpha sky (1 near violet-black,
// 2 mid, 3 far, 4 farthest), a cold rim on tops and right faces, each standing on an opaque foot of the Rise's rock or its roofs; a few dim blue panes.
import * as P from './_parallax_kit.mjs';
const { K, W, silTx, towerSil, domeSil, turretSil, archCut, rockSil, pane, at, hash, pn, Dp, Gl, Gv } = P;

// a college block as a mask: a flat-faced range, an eave band, a flat gable end in one value (never a pyramid), optional lantern on the ridge
export function block(S, x0, x1, top, yb, v, o = {}) { S.rect(x0, top, x1, yb, v); S.rect(x0 - 2, top - 3, x1 + 2, top, v); if (o.gable) { const cx = (x0 + x1) / 2, hw = (x1 - x0) / 2; S.poly([[x0 - 2, top - 3], [cx, top - 3 - hw * 0.6], [x1 + 2, top - 3]], v); }
  if (o.lantern) { const cx = o.lantern, ly = o.gable ? top - 3 - (x1 - x0) * 0.3 : top - 3; turretSil(S, cx, ly + 2, 10, 12, 12, v); } }

// D1: the ward-towers of the Rise in three depths (one design: the ward-tower mask), the Rise's rock at their feet
export const silTowers = silTx(256, (S, T, H) => {
  for (const [x, k, h] of [[40, 0.6, 210], [160, 0.62, 230], [300, 0.58, 200], [420, 0.64, 240]]) towerSil(S, x, H - 30, { k, w: 56, h, cap: 70, v: 3 });
  for (const [x, k, h] of [[100, 0.8, 190], [236, 0.82, 214], [372, 0.78, 196], [490, 0.8, 180]]) towerSil(S, x, H - 18, { k, w: 56, h, cap: 70, v: 2 });
  for (const [x, h] of [[18, 150], [300, 168]]) towerSil(S, x, H - 6, { w: 56, h, cap: 72, v: 1 });
  rockSil(S, (x) => H - 26 + pn(x, 64, 3) * 12 + pn(x, 16, 4) * 5, H, 1);
  return (T2) => { for (const [x, y, d] of [[296, H - 6 - 110, 0], [232, H - 18 - 120, 1], [37 + 2, H - 30 - 140, 2]]) pane(T2, x, y, 3, 6, d); }; });

// D2: the hill of the Rise: its rock climbing in terraces from both sides to the crown, colleges stepping up it, the great dome on the crown
export const silRise = silTx(240, (S, T, H) => {
  const hill = (x) => { const u = Math.cos(((x - 256) / W) * Math.PI * 2); return H - 30 - (u + 1) * 46 - pn(x, 32, 3) * 6; };
  S.fn(0, W, (x) => Math.round(hill(x) / 14) * 14 - 2, H, 2);
  for (const [x0, x1, h, g] of [[150, 210, 40, 1], [214, 250, 56, 0], [300, 350, 50, 1], [356, 392, 36, 0], [96, 140, 30, 0], [400, 446, 26, 1]]) { const yb = Math.round(hill((x0 + x1) / 2) / 14) * 14 + 4; block(S, x0, x1, yb - h, yb, 2, { gable: !!g }); }
  domeSil(S, 268, Math.round(hill(256) / 14) * 14 - 52, 30, { v: 2, drum: 16 }); towerSil(S, 220, Math.round(hill(220) / 14) * 14 - 50, { k: 0.5, h: 120, cap: 70, v: 2 });
  rockSil(S, (x) => H - 18 + pn(x, 64, 7) * 8, H, 1); for (const [x0, x1, h] of [[20, 70, 34], [470, 520, 30]]) block(S, x0, x1, H - 18 - h, H, 1, { gable: true });
  return (T2) => { for (const [x, y] of [[162, 0], [318, 0]]) pane(T2, x, Math.round(hill(x) / 14) * 14 - 24, 3, 5, 1); }; });

// D3: high pointed-arch bridges leaping between ward-towers, a walk along each top behind a parapet, the roofs of the lower Rise under them
export const silBridges = silTx(224, (S, T, H) => {
  for (const [x, k, h] of [[70, 0.6, 220], [330, 0.6, 236]]) towerSil(S, x, H, { k, h, cap: 70, v: 3 });
  // each bridge a viaduct from tower to tower: a deck on round-headed spans springing low, so the spans are tall and the piers slender
  const deck = 92, arch = (cx, w) => { const r = w * 0.55, ys = deck + 104, A = K.archShape(cx, ys, w, { r, hs: 2, inset: 1 }); for (let y = Math.floor(A.apex); y < H; y++) for (let x = Math.floor(cx - w / 2 - 1); x <= cx + w / 2 + 1; x++) if (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw)) S.set(x, y, 0); };
  for (const [xa, xb] of [[120, 300], [300, 632]]) { S.rect(xa, deck - 10, xb, H, 2); const n = xb - xa > 250 ? 2 : 1, sw = (xb - xa) / n; for (let i = 0; i < n; i++) arch(xa + sw * (i + 0.5), sw - 34); }
  for (let x = 0; x < W; x += 8) S.rect(x, deck - 13, x + 5, deck - 10, 2);
  for (const x of [120, 300]) towerSil(S, x, H, { w: 56, h: 170, cap: 66, v: 2 });
  S.rect(0, H - 62, W, H, 1); for (const [x0, x1, h, g] of [[10, 70, 22, 1], [90, 160, 30, 0], [200, 250, 18, 1], [270, 340, 26, 0], [380, 440, 34, 1], [460, 510, 20, 0]]) block(S, x0, x1, H - 62 - h, H, 1, { gable: !!g, lantern: g ? undefined : (x0 + x1) / 2 });
  return (T2) => { pane(T2, 118, 70, 3, 6, 1); pane(T2, 410, H - 80, 3, 5, 0); }; });

// D4: the colleges' roofline: flat-faced ranges under eave bands, flat gable ends in one value, lanterns on the ridges, a bell-cote with its bell, a stair turret
export const silColleges = silTx(208, (S, T, H) => {
  for (const [x0, x1, top, g] of [[0, 90, 92, 0], [70, 170, 70, 1], [190, 300, 84, 0], [320, 420, 64, 1], [430, 512, 88, 0]]) block(S, x0, x1, top, H, 2, { gable: !!g, lantern: g ? undefined : (x0 + x1) / 2 + 10 });
  for (const [x0, x1, top, g, L] of [[10, 120, 122, 1, 0], [140, 250, 112, 0, 1], [262, 330, 128, 1, 0], [350, 470, 116, 0, 1], [480, 540, 130, 1, 0]]) block(S, x0, x1, top, H, 1, { gable: !!g, lantern: L ? (x0 + x1) / 2 : undefined });
  // the bell-cote on the gable of the second range: two piers and an arch, the bell hanging in it
  const bx = 120, by = 70 - 3 - 30; S.rect(bx - 12, by - 26, bx + 12, by + 4, 2); archCut(S, bx, by - 14, 14, by + 2); S.ell(bx, by - 6, 4, 5, 2); S.rect(bx - 1, by - 13, bx + 1, by - 9, 2); S.poly([[bx - 14, by - 26], [bx, by - 36], [bx + 14, by - 26]], 2);
  turretSil(S, 334, 120, 14, 40, 22, 1);
  return (T2) => { for (const [x, y, d] of [[56, 140, 0], [204, 128, 0], [410, 134, 0], [236, 104, 1]]) pane(T2, x, y, 3, 6, d); }; });

export const ITEMS = [
  { k: 'par_sil_towers', title: 'Silhouette: the ward-towers of the Rise in three depths, their slate cones and rings of ward-stones, a few dim blue panes', paint: silTowers },
  { k: 'par_sil_rise', title: 'Silhouette: the hill of the Rise climbing in terraces, colleges stepping up it, the great dome on its crown', paint: silRise },
  { k: 'par_sil_bridges', title: 'Silhouette: high pointed-arch bridges leaping between ward-towers over the roofs of the lower Rise', paint: silBridges },
  { k: 'par_sil_colleges', title: 'Silhouette: the colleges\' roofline: eave bands, flat gable ends, lanterns on the ridges, a bell-cote, a stair turret', paint: silColleges },
];
