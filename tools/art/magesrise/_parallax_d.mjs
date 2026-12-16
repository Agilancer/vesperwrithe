// Mages' Rise parallax, part D: silhouettes of the Rise's architecture (roster in _parallax_a.mjs). Masks in depth values over alpha sky (1 near violet-black,
// 2 mid, 3 far, 4 farthest), a cold rim on tops and right faces, each standing on an opaque foot of the Rise's rock or its roofs; a few dim blue panes.
import * as P from './_parallax_kit.mjs';
const { K, W, silTx, towerSil, domeSil, turretSil, archCut, rockSil, roofs, pane, at, hash, pn, Dp, Gl, Gv } = P;

// a college block as a mask: a flat-faced range, an eave band, a flat gable end in one value (never a pyramid), optional lantern on the ridge
export function block(S, x0, x1, top, yb, v, o = {}) { S.rect(x0, top, x1, yb, v); S.rect(x0 - 2, top - 3, x1 + 2, top, v); if (o.gable) { const cx = (x0 + x1) / 2, hw = (x1 - x0) / 2; S.poly([[x0 - 2, top - 3], [cx, top - 3 - hw * 0.6], [x1 + 2, top - 3]], v); }
  if (o.lantern) { const cx = o.lantern, ly = o.gable ? top - 3 - (x1 - x0) * 0.3 : top - 3; turretSil(S, cx, ly + 2, 10, 12, 12, v); } }

// D1: the ward-towers of the Rise in three depths (one design: the ward-tower mask), slender far off and broad near (14..40 px), each bedded in the roofs
// of the colleges round its foot (an opaque mass never under 48 px), a few dim blue panes
export const silTowers = silTx(256, (S, T, H) => {
  for (const [x, w, h] of [[36, 16, 250], [148, 20, 290], [262, 14, 230], [330, 18, 262], [440, 22, 300]]) towerSil(S, x, H - 40, { k: 0.55, w, h, cap: 72, v: 3 });
  roofs(S, H, 70, 3, 11, { vary: 18 });
  for (const [x, w, h] of [[96, 26, 210], [214, 32, 236], [386, 28, 214], [492, 22, 196]]) towerSil(S, x, H - 30, { k: 0.72, w, h, cap: 70, v: 2 });
  roofs(S, H, 58, 2, 12, { vary: 16 });
  for (const [x, w, h] of [[20, 40, 150], [300, 34, 164]]) towerSil(S, x, H, { w, h, cap: 54, v: 1 });
  roofs(S, H, 48, 1, 13, { vary: 14 });
  return (T2) => { for (const [x, y, d] of [[304, H - 118, 0], [216, H - 30 - 140, 1], [148, H - 40 - 120, 2], [52, H - 32, 0], [420, H - 30, 0]]) pane(T2, x, y, 3, 6, d); }; });

// D2: the hill of the Rise: its rock climbing in terraces from both sides to the crown, colleges stepping up it, the great dome on the crown
export const silRise = silTx(240, (S, T, H) => {
  const hill = (x) => { const u = Math.cos(((x - 256) / W) * Math.PI * 2); return H - 30 - (u + 1) * 46 - pn(x, 32, 3) * 6; };
  S.fn(0, W, (x) => Math.round(hill(x) / 14) * 14 - 2, H, 2);
  for (const [x0, x1, h, g] of [[150, 210, 40, 1], [214, 250, 56, 0], [300, 350, 50, 1], [356, 392, 36, 0], [96, 140, 30, 0], [400, 446, 26, 1]]) { const yb = Math.round(hill((x0 + x1) / 2) / 14) * 14 + 4; block(S, x0, x1, yb - h, yb, 2, { gable: !!g }); }
  domeSil(S, 268, Math.round(hill(256) / 14) * 14 - 52, 30, { v: 2, drum: 16 }); towerSil(S, 232, Math.round(hill(232) / 14) * 14 - 20, { k: 0.5, w: 18, h: 150, cap: 70, v: 2 }); block(S, 210, 254, Math.round(hill(232) / 14) * 14 - 52, Math.round(hill(232) / 14) * 14 + 4, 2);
  rockSil(S, (x) => H - 18 + pn(x, 64, 7) * 8, H, 1); for (const [x0, x1, h] of [[20, 70, 34], [470, 520, 30]]) block(S, x0, x1, H - 18 - h, H, 1, { gable: true });
  return (T2) => { for (const [x, y] of [[162, 0], [318, 0]]) pane(T2, x, Math.round(hill(x) / 14) * 14 - 24, 3, 5, 1); }; });

// D3: high pointed-arch bridges leaping between ward-towers, a walk along each top behind a parapet, the roofs of the lower Rise under them
export const silBridges = silTx(224, (S, T, H) => {
  for (const [x, w, h] of [[70, 20, 220], [330, 24, 236]]) towerSil(S, x, H, { k: 0.6, w, h, cap: 70, v: 3 });
  // each bridge a viaduct from tower to tower: a deck carried on tall pointed spans between slender piers that run down behind the roofs
  const deck = 92, arch = (cx, w) => { const A = K.archShape(cx, deck + 60, w, { r: w * 0.6, hs: 2, inset: 1 }); for (let y = Math.floor(A.apex); y < H; y++) for (let x = Math.floor(cx - w / 2 - 1); x <= cx + w / 2 + 1; x++) if (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw)) S.set(x, y, 0); };
  for (const [xa, xb] of [[120, 300], [300, 632]]) { S.rect(xa, deck - 10, xb, H, 2); const n = Math.round((xb - xa) / 88), sw = (xb - xa) / n; for (let i = 0; i < n; i++) arch(xa + sw * (i + 0.5), sw - 16); }
  for (let x = 0; x < W; x += 8) S.rect(x, deck - 13, x + 5, deck - 10, 2);
  for (const [x, w] of [[120, 30], [300, 38]]) towerSil(S, x, H, { k: 0.8, w, h: 212, cap: 70, v: 2 });
  roofs(S, H, 62, 1, 21, { vary: 26 });
  return (T2) => { pane(T2, 118, 70, 3, 6, 1); pane(T2, 410, H - 36, 3, 5, 0); }; });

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
