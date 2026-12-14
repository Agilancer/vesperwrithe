// Barracks parallax, part D (silhouettes 25..36): dark masses with a cold moon rim on tops and right edges, transparent above, wrapping. Roofs and stacks, the water tower, drill sheds, the bell tower,
// target butts, a wall of sentry boxes, regimental colours, the quintain yard, a band of stacks, flagstaffs, a fort curtain with towers, drying lines.
import * as P from './_parallax_kit.mjs';
const { K, W, silTx, Dp, St, Cd, hash, pn, at } = P;
// a stack: shaft w x h standing on y, a cap 2 wider
const stk = (S, cx, y, w, h, cap = 3) => { S.rect(cx - w / 2, y - h, w, h); S.rect(cx - w / 2 - 1, y - h - cap, w + 2, cap); };
// a roof end-on or edge-on: an eave `ov` over the wall at yw, ridge at yw - rh inset by `ins`
const roof = (S, x0, x1, yw, rh, ins, ov = 3) => S.poly([[x0 - ov, yw], [x0 + ins, yw - rh], [x1 - ins, yw - rh], [x1 + ov, yw]]);

// 25: long barrack roofs: five blocks of unequal length and roof height with ridge stacks of every height, a bell-less cupola on one
export const silRoofs = silTx(200, (S, T, H) => { let x = 8;
  for (const [w, wallH, rh, ins, st] of [[120, 62, 36, 14, [[26, 28], [92, 36]]], [76, 80, 30, 20, [[38, 24]]], [150, 58, 40, 12, [[30, 32], [74, 26], [128, 34]]], [64, 72, 26, 10, [[30, 30]]], [70, 66, 34, 16, [[34, 26]]]]) {
    S.rect(x, H - wallH, w, wallH); roof(S, x, x + w, H - wallH, rh, ins); for (const [sx, sh] of st) stk(S, x + sx, H - wallH - rh + 3, 11, sh); x += w + 8 + Math.round(hash(x, 1, 2) * 10); }
  S.rect(176, H - 78 - 30 - 36, 14, 12); S.poly([[173, H - 78 - 30 - 24], [183, H - 78 - 30 - 42], [193, H - 78 - 30 - 24]]); });

// 26: a water tower: a stone shaft with a banded tank on top and a ladder, low barrack roofs either side, a smaller far tank-on-legs behind (lighter)
export const silWaterTower = silTx(256, (S, T, H) => {
  S.rect(64, H - 120, 28, 120, 2); S.rect(52, H - 160, 52, 40, 2); S.rect(50, H - 164, 56, 4, 2); S.rect(58, H - 120, 4, 120, 2); S.rect(94, H - 120, 4, 120, 2); S.rect(60, H - 86, 36, 3, 2);
  S.rect(232, H - 200, 56, 200); S.rect(214, H - 258 + 70, 92, 60); S.rect(212, H - 202 + 4, 96, 5); S.rect(222, H - 258 + 62, 72, 8); S.rect(228, H - 142 - 16, 2, 0); for (let y = H - 200 + 4; y < H; y += 10) S.rect(290, y, 8, 2); S.rect(290, H - 200 + 4, 2, 200 - 4); S.rect(296, H - 200 + 4, 2, 200 - 4);
  S.rect(240, H - 262 + 70, 40, 6); S.rect(256, H - 250 + 70 - 8, 8, 8);
  let x = 6; for (const [w, wh, rh] of [[96, 56, 30], [70, 66, 28]]) { S.rect(x, H - wh, w, wh); roof(S, x, x + w, H - wh, rh, 14); x += w + 130; if (x > 130) break; }
  S.rect(330, H - 62, 110, 62); roof(S, 330, 440, H - 62, 34, 14); stk(S, 368, H - 62 - 30, 11, 28); stk(S, 420, H - 62 - 30, 11, 22); S.rect(460, H - 50, 46, 50); roof(S, 460, 506, H - 50, 22, 10); });

// 27: a row of open drill sheds: posts under a tie-beam, a king-post gable over each (solid), different widths and heights, a gap, a lean-to
export const silDrillSheds = silTx(176, (S, T, H) => { let x = 10;
  for (const [w, ph, gh] of [[130, 92, 46], [94, 100, 40], [150, 96, 52]]) { for (let px = x; px <= x + w - 6; px += Math.round((w - 6) / Math.max(2, Math.round(w / 42)))) S.rect(px, H - ph, 6, ph); S.rect(x - 4, H - ph - 8, w + 8, 8); S.poly([[x - 6, H - ph - 8], [x + w / 2, H - ph - 8 - gh], [x + w + 6, H - ph - 8]]); S.rect(x + w / 2 - 2, H - ph - 8, 4, 0); x += w + 22 + Math.round(hash(x, 2, 3) * 12); }
  S.rect(x, H - 70, 60, 70); S.rect(x - 4, H - 78, 68, 8); for (const [a, b] of [[x + 12, x + 24], [x + 36, x + 48]]) S.rect(a, H - 50, b - a, 50, 0); });

// 28: the bell tower: a stone base, an open belfry arch with the bell hung in it, a parapet, a rope; a gabled guard house at its foot to the left
export const silBellTower = silTx(240, (S, T, H) => { const cx = 260, x0 = cx - 38, x1 = cx + 38;
  S.rect(x0, H - 186, 76, 186); S.rect(x0 - 4, H - 192, 84, 8); S.rect(x0 + 6, H - 202, 12, 12); S.rect(x1 - 18, H - 202, 12, 12); S.rect(cx - 8, H - 196, 16, 10);
  for (let y = H - 176; y < H - 120; y++) { const half = y < H - 150 ? Math.round(Math.sqrt(Math.max(0, 25 * 25 - (H - 150 - y) * (H - 150 - y)))) : 25; for (let x = cx - half; x < cx + half; x++) S.set(x, y, 0); }
  S.rect(cx - 25, H - 160, 50, 5); for (let y = 0; y < 28; y++) { const hw = Math.round(5 + Math.pow(y / 28, 2.2) * 11); S.rect(cx - hw, H - 154 + y, hw * 2, 1); } S.rect(cx - 2, H - 156, 4, 6); S.rect(cx + 20, H - 120, 2, 24);
  S.rect(110, H - 64, 100, 64); S.poly([[104, H - 64], [160, H - 106], [216, H - 64]]); stk(S, 190, H - 90, 10, 26); S.rect(340, H - 50, 120, 50); S.poly([[334, H - 50], [352, H - 76], [448, H - 76], [466, H - 50]]); });

// 29: target butts on a shooting bank: a long humped bank, three butts of different height on stepped frames with round faces (lighter), posts and a walkway plank
export const silButts = silTx(160, (S, T, H) => {
  for (let x = 0; x < W; x++) { const h = Math.round(22 + 16 * pn(x, 128, 5) + 6 * pn(x, 32, 8)); S.rect(x, H - h, 1, h); }
  for (const [x, w, h] of [[60, 56, 76], [210, 66, 86], [380, 52, 70]]) { S.rect(x, H - h, w, h - 18); S.rect(x - 6, H - h - 10, 6, h + 6); S.rect(x + w, H - h - 10, 6, h + 6); S.rect(x - 6, H - h - 12, w + 12, 4); S.ell(x + w / 2, H - h + 22, 18, 18, 2); S.ell(x + w / 2, H - h + 22, 9, 9, 3); }
  S.rect(150, H - 36, 40, 3); S.rect(300, H - 36, 50, 3); }, { base2: Cd[1], base3: Dp[3] });

// 30: a wall of sentry boxes: a long parapet wall with sentry boxes at uneven intervals (each 44 wide, 86 high, an open dark front is cut through), a lantern post, a stair at the end
export const silSentryWall = silTx(170, (S, T, H) => {
  S.rect(0, H - 52, W, 52); S.rect(-2, H - 58, W + 4, 6); for (const x of [30, 120, 160, 270, 400, 452]) { S.rect(x, H - 88, 44, 38); S.rect(x - 3, H - 94, 50, 8); S.rect(x + 7, H - 80 + 0, 30, 30, 3); S.rect(x + 7, H - 50 - 0, 30, 0); }
  S.rect(340, H - 112, 3, 62); S.rect(340, H - 112, 14, 3); S.rect(350, H - 108, 8, 14); for (let i = 0; i < 5; i++) S.rect(488 + i * 4, H - 52 - 10 * (i + 1), 4, 10 * (i + 1)); });

// 31: the regimental colours: nine poles along a wall, each with a cross-tree and a dull banner hung straight (a swallow-tail notch), poles of unequal height, tails over 90 above the ground
export const silColours = silTx(212, (S, T, H) => {
  S.rect(0, H - 34, W, 34); S.rect(-2, H - 38, W + 4, 5); let x = 28; let i = 0;
  while (x < W - 24) { const ph = 150 + Math.round(hash(i, 1, 4) * 40), top = H - 34 - ph; S.rect(x, top, 4, ph); S.rect(x - 10, top + 8, 24, 3); S.rect(x - 2, top - 4, 8, 4);
    const bl = 38 + Math.round(hash(i, 2, 4) * 18), side = i % 2 ? -1 : 1, bx = side > 0 ? x + 4 : x - 22; for (let j = 0; j < bl; j++) { const notch = j > bl - 8 ? (j - (bl - 8)) : 0; for (let k = 0; k < 18; k++) { if (notch && Math.abs(k - 8.5) < notch * 0.6) continue; S.set(bx + k, top + 11 + j, 3); } }
    x += 46 + Math.round(hash(i, 3, 4) * 24); i++; } }, { base3: Cd[0] });

// 32: the quintain yard: a gravel yard with pells (padded posts), a quintain post with its swinging arm and sandbag hung high, a low rail fence, a bench, a heap of practice staves
export const silQuintain = silTx(190, (S, T, H) => {
  S.rect(0, H - 10, W, 10); for (const x of [30, 96, 330, 410]) { S.rect(x, H - 64, 9, 54); S.rect(x - 3, H - 40, 15, 22); S.rect(x - 4, H - 12, 17, 4); }
  const q = 210; S.rect(q, H - 126, 8, 116); S.rect(q - 6, H - 12, 20, 4); S.rect(q - 40, H - 130, 76, 6); S.rect(q - 44, H - 142, 8, 30); S.rect(q + 34, H - 124, 3, 22); S.rect(q + 28, H - 104, 15, 14);
  for (let x = 450; x < 506; x += 14) S.rect(x, H - 40, 4, 30); S.rect(448, H - 36, 62, 3); S.rect(448, H - 24, 62, 3); S.rect(140, H - 22, 40, 12); S.poly([[250, H - 10], [266, H - 36], [290, H - 36], [306, H - 10]]);
  for (let i = 0; i < 7; i++) S.seg(150 + i * 5, H - 10, 160 + i * 5, H - 44, 2); });

// 33: a mid band of chimney stacks and ridge copings: stacks of every height and width, some with pots, standing on stepped ridges, the low roofs hardly seen
export const silStacks = silTx(184, (S, T, H) => { let x = 4, i = 0;
  while (x < W - 30) { const w = 12 + Math.round(hash(i, 1, 6) * 12), h = 30 + Math.round(hash(i, 2, 6) * 66), gap = 16 + Math.round(hash(i, 3, 6) * 34); S.rect(x, H - h, w, h); S.rect(x - 2, H - h - 4, w + 4, 4); if (hash(i, 4, 6) > 0.5) { S.rect(x + 2, H - h - 12, 4, 8); S.rect(x + w - 6, H - h - 10, 4, 6); }
    if (hash(i, 5, 6) > 0.6) { S.rect(x + w, H - 24 - Math.round(hash(i, 6, 6) * 12), gap, 40); } x += w + gap; i++; }
  S.rect(0, H - 20, W, 20); for (let x = 0; x < W; x += 24) S.rect(x + 6, H - 24, 14, 5); });

// 34: flagstaffs: four masts of unequal height with cross-trees and halyards, colours hung from two, a low post with a rope taut to a mast head, a stone socket on each
export const silFlagstaffs = silTx(240, (S, T, H) => {
  for (const [x, hh, bn] of [[60, 200, true], [190, 168, false], [330, 214, true], [450, 150, false]]) { S.rect(x - 9, H - 18, 22, 18); S.rect(x, H - hh, 5, hh - 18); S.rect(x - 11, H - hh + 22, 27, 3); S.ell(x + 2, H - hh - 2, 3, 3);
    if (bn) for (let j = 0; j < 50; j++) { const notch = j > 42 ? j - 42 : 0; for (let k = 0; k < 17; k++) { if (notch && Math.abs(k - 8) < notch * 0.7) continue; S.set(x + 6 + k, H - hh + 27 + j, 3); } } S.seg(x + 3, H - hh, x + 8, H - 38, 1); S.rect(x + 6, H - 40, 6, 3); }
  S.seg(193, H - 168 + 2, 262, H - 40, 1); S.rect(260, H - 60, 6, 60); S.seg(333, H - 214, 395, H - 70, 1); S.rect(392, H - 74, 6, 74); }, { base3: Cd[0] });

// 35: a far fort curtain with towers: a long wall with plain stepped blocks and round-headed slits, four towers of unequal height with flat roofs, lower than the castle behind
export const silFort = silTx(196, (S, T, H) => {
  S.rect(0, H - 70, W, 70); for (let x = 4; x < W - 12; x += 22) S.rect(x, H - 80, 12, 10);
  for (const [x, w, hh] of [[20, 52, 118], [150, 44, 100], [290, 58, 128], [430, 48, 108]]) { S.rect(x, H - hh, w, hh); S.rect(x - 4, H - hh - 8, w + 8, 8); for (let k = x - 2; k < x + w; k += 14) S.rect(k, H - hh - 16, 8, 8); S.rect(x + w / 2 - 2, H - hh + 18, 4, 14, 0); S.rect(x + w / 2 - 2, H - hh + 50, 4, 14, 0); }
  S.rect(214, H - 40, 30, 40, 0); S.poly([[214, H - 40], [229, H - 56], [244, H - 40]], 0); });

// 36: drying lines: tall posts with sagging lines and plain grey shirts and sheets pegged along them (flat cloth, hems over 90 above the ground), a low trestle under
export const silDrying = silTx(176, (S, T, H) => { const posts = [20, 150, 290, 420, 506];
  for (const x of posts) { S.rect(x, H - 150, 5, 150); S.rect(x - 6, H - 152, 17, 4); }
  for (let i = 0; i < posts.length - 1; i++) { const a = posts[i] + 3, b = posts[i + 1] + 3, y0 = H - 146, sag = 10; S.cat(a, y0, b, y0, sag, 2, 1);
    for (let x = a + 12; x < b - 16; x += 16 + Math.round(hash(x, i, 3) * 10)) { const t = (x - a) / (b - a), yy = y0 + 4 * sag * t * (1 - t), w = 12 + Math.round(hash(x, 1, 5) * 8), len = 26 + Math.round(hash(x, 2, 5) * 8); S.rect(x, yy + 2, w, len, 3); if (hash(x, 3, 5) > 0.4) { S.rect(x - 4, yy + 2, 4, 12, 3); S.rect(x + w, yy + 2, 4, 12, 3); } } }
  S.rect(176, H - 40, 90, 4); S.rect(180, H - 36, 4, 36); S.rect(258, H - 36, 4, 36); S.rect(190, H - 56, 50, 16, 3); }, { base3: Cd[0] });

export const ITEMS = [[silRoofs, 'par_sil_roofs', 'long barrack roofs with ridge stacks (silhouette)'], [silWaterTower, 'par_sil_water_tower', 'water tower and tank (silhouette)'], [silDrillSheds, 'par_sil_drill_sheds', 'drill-shed row with king-post gables (silhouette)'], [silBellTower, 'par_sil_bell_tower', 'bell tower with the curfew bell (silhouette)'],
  [silButts, 'par_sil_butts', 'target butts on a shooting bank (silhouette)'], [silSentryWall, 'par_sil_sentry_wall', 'wall of sentry boxes (silhouette)'], [silColours, 'par_sil_colours', 'regimental colours on poles along a wall (silhouette)'], [silQuintain, 'par_sil_quintain', 'quintain yard with pells (silhouette)'],
  [silStacks, 'par_sil_stacks', 'mid band of chimney stacks and ridge copings'], [silFlagstaffs, 'par_sil_flagstaffs', 'mid band of flagstaffs and halyards'], [silFort, 'par_sil_fort', 'far fort curtain with towers (silhouette)'], [silDrying, 'par_sil_drying', 'drying lines of plain shirts on posts (silhouette)']].map(([paint, k, title]) => ({ k, title, paint }));
