// Thorn Conservatory parallax, part e (roster in _parallax_a.mjs): the eight silhouettes. Each is a mask painted in depth tones (near darkest, its glass a
// dim pane tone, a cold rim on top and right edges) over alpha sky, on an opaque foot. The landmarks are taken from the bgobj kit's own painters (one design).
import * as P from './_parallax_kit.mjs';
const { W, Sil, silTx, fromPaint, towersSil, K, at, hash, pmod, lit, GL, E, Z } = P;
const { SK, SM, Dp } = K;
const foot = (S, y0, H, v = 1) => S.rect(0, y0, W, H, v);
// DEPTH: each silhouette strip is painted in the tones of its own distance, [frame, pane, top rim, right rim]: the FARTHEST (castle, the far ranges' roofs)
// about mean 15, the MIDDLE (dome, gable, water tower: P.SILPAL) about 23, the NEAREST (palms, thorns, the briar roof) about 30; every one keeps a third,
// lit value on its upper-right edges so stacked layers stay apart
const FAR = { 1: [SK[2], SK[2], SK[4], SK[3]], 2: [SK[1], SK[2], SK[3], SK[3]], 3: [SK[1], SK[2], SK[3], SK[2]], 4: [SK[2], SK[2], SK[4], SK[3]] };
const FARC = { 2: [Dp[0], Dp[1], Dp[3], Dp[2]], 3: [E.earth[1], Dp[1], Dp[2], Dp[2]], 4: [E.pool[0], E.pool[1], E.pool[2], E.pool[1]] };   // the castle's own far tones
const MIDW = { 2: [E.leaf[1], E.grass[1], GL[3], GL[2]], 3: [E.earth[2], E.leaf[2], E.leaf[3], GL[3]] };                    // the water tower's middle tones
const NEAR = { 1: [E.leaf[2], E.grass[2], E.leaf[3], GL[5]], 2: [Dp[2], GL[4], GL[5], GL[5]], 3: [Dp[1], Dp[2], Dp[3], Dp[2]], 5: [E.bark[2], GL[2], E.bark[3], E.bark[3]], 6: [E.grass[1], GL[3], GL[4], GL[4]] };

// glass roofs and iron ribs of the ranges: a ridge-and-furrow range far off, curvilinear wings nearer, a long lean-to range nearest with its cresting
function roofs(S, T, H) { const g = H - 12;
  S.glass((x, y) => { const u = pmod(x, 32), d = Math.abs(u - 16); return y >= 96 + d * 0.9 && y < g; }, 0, 80, W, g, 3, { p: 8, ys: [124] });
  for (let x = 0; x < W; x += 32) S.rect(x + 15, 86, x + 17, 97, 3);
  for (const [cx, w, h, r] of [[110, 180, 120, 44], [370, 150, 104, 36]]) { const x0 = cx - w / 2, x1 = cx + w / 2, top = g - h;
    const ins = (x, y) => { if (x < x0 || x >= x1 || y >= g) return false; const dx = x < x0 + r ? x0 + r - x : x >= x1 - r ? x - (x1 - r - 1) : 0, q = dx / r; return y >= top + r * (1 - Math.sqrt(Math.max(0, 1 - q * q))); };
    S.glass(ins, x0, top, x1, g, 2, { p: 10, ox: x0, ys: [top + 30, top + 60], holes: [[cx + w * 0.2, top + 18, 7]] }); S.rect(cx - 10, top - 14, cx + 10, top, 2); S.poly([[cx - 12, top - 14], [cx, top - 24], [cx + 12, top - 14]], 2); S.rect(cx - 1, top - 32, cx + 1, top - 24, 2); }
  S.glass((x, y) => y >= 150 && y < g && !(pmod(x, 256) > 236), 0, 150, W, g, 1, { p: 16, ys: [168], holes: [[60, 176, 8], [300, 160, 6]] });
  for (let x = 0; x < W; x += 256) { S.rect(x + 236, 120, x + 256, g, 1); S.poly([[x + 234, 120], [x + 246, 108], [x + 258, 120]], 1); }
  for (let x = 0; x < W; x++) if (pmod(x, 256) <= 236) { S.set(x, 149, 1); if (pmod(x, 8) === 2) { S.set(x, 146, 1); S.set(x, 147, 1); S.set(x, 148, 1); S.set(x - 1, 146, 1); S.set(x + 1, 146, 1); } }
  foot(S, g, H, 1); }

// a broken roof: a span roof of glass whose bars have sprung and bent, panes out, and the briar canes arching up through it into the air
function briarRoof(S, T, H) { const g = H - 10, ey = 150, ry = 104;
  const rf = (x) => { const u = pmod(x, 256), d = Math.abs(u - 128); return d < 112 ? ry + Math.round(d * 0.4) : ey; };
  S.glass((x, y) => y >= rf(x) && y < g, 0, ry, W, g, 2, { p: 14, ys: [ey, ey + 24], holes: [[40, 120, 14], [96, 130, 10], [180, 116, 16], [260, 134, 12], [330, 112, 18], [420, 128, 12], [470, 118, 10]] });
  // the bars that sprang: bent up out of the holes, a few dangling
  for (const [x, y, dx, dy] of [[34, 120, -6, -22], [186, 114, 8, -26], [338, 110, -10, -18], [424, 126, 6, -20], [100, 132, 4, 18]]) { const P0 = K.qbez([x, y], [x + dx * 0.2, y + dy * 0.6], [x + dx, y + dy], 10); for (const [px, py] of P0) { S.set(px, py, 2); S.set(px + 1, py, 2); } }
  for (let x = 0; x < W; x++) for (let y = rf(x) - 3; y < rf(x); y++) S.set(x, y, 2); for (let x = 0; x < W; x += 256) { S.rect(x + 127, ry - 16, x + 129, ry, 2); S.rect(x + 125, ry - 14, x + 131, ry - 11, 2); }
  fromPaint(S, (C) => { for (const [x, y, L, lean, sd] of [[40, 150, 150, -0.3, 1], [52, 150, 110, 0.4, 2], [180, 148, 160, 0.25, 3], [192, 150, 120, -0.5, 4], [330, 150, 170, -0.2, 5], [344, 150, 120, 0.5, 6], [420, 150, 130, 0.3, 7], [470, 150, 100, -0.4, 8]]) K.cane(C, K.grow(x, y, L, lean, 0.05, 400 + sd), { w0: 5, w1: 1.4, seed: 410 + sd, leaves: 7, hips: 2 }); }, 5, { panes: false });
  foot(S, g, H, 2); }

// the palm house dome over its aisles (the bgobj's own painter) and the campanile chimney, far ranges low between
function dome(S, T, H) { const g = H - 8;
  fromPaint(S, (C) => { for (let x = 0; x < W; x += 40) C.poly([[x, g], [x, g - 26], [x + 20, g - 38], [x + 40, g - 26], [x + 40, g]], GL[3]); }, 3);
  let m; fromPaint(S, (C) => { K.palmHouse(C, 250, g, { aw: 96, ah: 52, cw: 100, ch: 112, R: 58, rr: 30, seed: 431, bell: true }); m = K.chimney(C, 460, g, 22, 150, { seed: 433 }); }, 2);
  foot(S, g, H, 2); return (T2) => { if (m) K.smoke(T2, m[0], m[1], 70, { seed: 435, b: 1, r1: 12 }); }; }

// the castle beyond the gardens: Velscour's towers (one design) over the curtain, the outer garden wall with its lean-to houses in front
function castle(S, T, H) { const g = H - 14;
  towersSil(S, 220, g - 30, 0.85, 4);
  for (let x = 0; x < W; x++) { const u = pmod(x - 220 + 256, W) - 256; if (Math.abs(u) > 112) { S.rect(x, g - 70, x + 1, g, 4); if (pmod(x, 10) < 5) S.rect(x, g - 75, x + 1, g - 70, 4); } }
  for (const x of [380, 470]) { S.rect(x - 9, g - 104, x + 9, g, 4); S.poly([[x - 11, g - 104], [x, g - 128], [x + 11, g - 104]], 4); }
  for (let x = 0; x < W; x++) S.rect(x, g - 30, x + 1, g, 3);
  S.glass((x, y) => y >= g - 44 && y < g - 6 && pmod(x, 128) < 112, 0, g - 46, W, g - 6, 2, { p: 12, ys: [g - 20] });
  for (let x = 0; x < W; x += 128) S.rect(x + 112, g - 50, x + 128, g, 2);
  foot(S, g - 6, H, 2); }

// palms and tree ferns pressed on the glass: a far glazed wall, the tree ferns and a young palm behind (a step back), the palms in front, all SOLID fronds
// with notched leaflets (the bgobj kit's palmSolid / treeFern2), a dwarf wall at the foot
function palms(S, T, H) { const g = H - 12;
  S.glass((x, y) => y >= 70 && y < g, 0, 70, W, g, 3, { p: 16, ys: [70, 100] });
  fromPaint(S, (C) => { K.treeFern2(C, 140, g, { h: 96, L: 50, n: 11, seed: 454, old: 0.2 }); K.treeFern2(C, 276, g, { h: 70, L: 40, n: 10, seed: 455, old: 0.1 }); K.treeFern2(C, 452, g, { h: 112, L: 52, n: 12, seed: 456, old: 0.25 });
    K.palmSolid(C, 404, g, { h: 128, lean: -6, n: 8, L: 50, seed: 457, kind: 'fan', fan: 13, dead: 0.2 }); }, 6, { panes: false });
  fromPaint(S, (C) => { K.palmSolid(C, 66, g, { h: 190, lean: -12, n: 11, L: 70, seed: 451, skirt: 4, dead: 0.15 }); K.palmSolid(C, 206, g, { h: 150, lean: 10, n: 9, L: 60, seed: 452, kind: 'fan', fan: 17 }); K.palmSolid(C, 336, g, { h: 214, lean: 14, n: 12, L: 74, seed: 453, dead: 0.1 });
    for (const x of [20, 110, 240, 380, 490]) K.fern(C, x, g, { n: 8, L: 22, seed: x }); }, 1, { panes: false });
  foot(S, g, H, 1); }

// the water tower on its legs, the campanile chimney, the bell-house ventilator, low ranges between
function waterTowers(S, T, H) { const g = H - 8;
  S.glass((x, y) => { const u = pmod(x, 32), d = Math.abs(u - 16); return y >= g - 40 + d * 0.8 && y < g; }, 0, g - 44, W, g, 3, { p: 8 });
  let m; fromPaint(S, (C) => { K.waterTower(C, 130, g, { tw: 100, th: 50, lh: 150, seed: 461 }); m = K.chimney(C, 290, g, 24, 196, { seed: 463 }); K.bellHouse(C, 430, g, { w: 72, s1: 70, s2: 44 }); }, 2);
  { const tx0 = Math.round(130 - 50), ty = g - 150 - 50; for (let y = ty + 2; y < ty + 48; y++) for (let x = tx0 + 2; x < tx0 + 98; x++) if (S.get(x, y) && pmod(x - tx0, 16) > 1 && pmod(y - ty, 16) > 1) S.g[S.i(x, y)] = 1; }
  foot(S, g, H, 2); return (T2) => { if (m) K.smoke(T2, m[0], m[1], 64, { seed: 465, b: 1, r1: 11 }); }; }

// thorn thickets: a far thicket a step back, then the near crowns, each a clump of canes GROWN from its root (canePath: old canes arching high and
// drooping, tapering 3 -> 1, young ones springing up), laterals off the old ones, crossing their neighbours; the thicket's floor solid
function thorns(S, T, H) { const g = H - 8;
  fromPaint(S, (C) => { for (const [x, h, n, sd] of [[20, 70, 5, 1], [130, 84, 5, 2], [226, 62, 4, 3], [318, 90, 5, 4], [430, 74, 4, 5]]) K.briarCrown(C, x, g, { n, h, seed: 470 + sd, spread: 2.2, lean: (hash(sd, 1, 471) - 0.5) * 0.4, w: 3.6, leaves: 5, laterals: 1 });
    for (let x = 0; x < W; x++) { const hh = 20 + Math.round(22 * P.fb(x, 479)); for (let j = 0; j < hh; j++) C.px(x, g - j, E.bark[1]); } }, 3, { panes: false });
  fromPaint(S, (C) => { for (const [x, h, n, lean, sd] of [[46, 96, 5, -0.25, 1], [168, 110, 6, 0.2, 2], [272, 78, 4, -0.1, 3], [372, 118, 6, 0.15, 4], [474, 88, 4, -0.3, 5]]) K.briarCrown(C, x, g - 10, { n, h, seed: 480 + sd, spread: 2.0, lean, w: 5.6, leaves: 6, laterals: 1 });
    // the low body of the thicket: a solid mound of old wood and leaf, its top broken by short crowns springing out of it
    for (let i = 0; i < 8; i++) { const x = Math.round(i * 64 + 20 + hash(i, 1, 488) * 30); K.briarCrown(C, x, g - 12, { n: 3, h: 34 + hash(i, 2, 488) * 22, seed: 500 + i, spread: 2.4, lean: (hash(i, 3, 488) - 0.5) * 0.6, w: 3.6, leaves: 5, laterals: 0 }); }
    for (let x = 0; x < W; x++) { const hh = 10 + Math.round(18 * P.fb(x, 489) + 6 * K.pn(x, 16, 490)); for (let j = 0; j < hh; j++) C.px(x, g - j, E.bark[1]); } }, 5, { panes: false });
  foot(S, g, H, 5); }

// a broken glass gable end: a span house end-on, its bars sprung out of their panes, briar through it; a smaller house beyond
function gable(S, T, H) { const g = H - 8; let hs = [], hs2 = [];
  fromPaint(S, (C) => { const r = K.gableHouse(C, 400, g, 130, 76, 46, { seed: 501, holes: [[380, g - 60, 10]], door: false }); hs2 = r.holes; }, 3);
  fromPaint(S, (C) => { const r = K.gableHouse(C, 160, g, 220, 112, 82, { seed: 503, holes: [[120, g - 128, 18], [200, g - 70, 14], [150, g - 40, 10]], bell: true }); hs = r.holes; }, 2);
  for (const [x, y, dx, dy] of [[112, 96, -18, -12], [196, 140, 16, -8], [130, 70, -6, -20]]) { const P0 = K.qbez([x, y], [x + dx * 0.4, y + dy * 0.2], [x + dx, y + dy], 10); for (const [px, py] of P0) { S.set(px, py, 2); S.set(px, py + 1, 2); } }
  fromPaint(S, (C) => { for (const [x, y, L, lean, sd] of [[120, g - 120, 90, -0.4, 1], [126, g - 118, 70, 0.5, 2], [204, g - 66, 80, 0.6, 3], [150, g - 36, 60, -0.3, 4], [60, g, 140, 0.3, 5], [270, g, 120, -0.5, 6]]) K.cane(C, K.grow(x, y, L, lean, 0.05, 520 + sd), { w0: 4.6, w1: 1.3, seed: 530 + sd, leaves: 6, hips: 1 }); }, 5, { panes: false });
  foot(S, g, H, 2); }

export const ITEMS = [
  { k: 'par_sil_roofs', title: 'Silhouette: glass roofs and iron ribs of the ranges', paint: silTx(224, roofs, { pal: FAR }) },
  { k: 'par_sil_briar_roof', title: 'Silhouette: a broken roof, briar arching up through it', paint: silTx(208, briarRoof, { pal: NEAR }) },
  { k: 'par_sil_dome', title: 'Silhouette: the palm house dome and the campanile chimney', paint: silTx(240, dome) },
  { k: 'par_sil_castle', title: "Silhouette: the castle beyond the gardens, Velscour's towers", paint: silTx(256, castle, { pal: FARC }) },
  { k: 'par_sil_palms', title: 'Silhouette: palms and tree ferns pressed on the glass', paint: silTx(240, palms, { pal: NEAR }) },
  { k: 'par_sil_water_tower', title: 'Silhouette: water tower, campanile chimney, bell-house', paint: silTx(240, waterTowers, { pal: MIDW }) },
  { k: 'par_sil_thorns', title: 'Silhouette: thorn thickets, old canes arching', paint: silTx(192, thorns, { pal: NEAR }) },
  { k: 'par_sil_gable', title: 'Silhouette: a broken glass gable end, briar through it', paint: silTx(224, gable) },
];
