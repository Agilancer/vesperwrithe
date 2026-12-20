// Barracks parallax, part D (silhouettes 25..36): dark masses with a cold moon rim on tops and right edges, transparent above, wrapping. Roofs and stacks, the water tower, drill sheds, the bell tower,
// target butts, a wall of sentry boxes, regimental colours, the quintain yard, a band of stacks, flagstaffs, a fort curtain with towers, drying lines.
import * as P from './_parallax_kit.mjs';
const { K, W, silTx, Dp, St, Cd, hash, pn, at } = P;
// a stack: shaft w x h standing on y, a cap 2 wider
const stk = (S, cx, y, w, h, cap = 3) => { S.rect(cx - w / 2, y - h, w, h); S.rect(cx - w / 2 - 1, y - h - cap, w + 2, cap); };
// a roof end-on or edge-on: an eave `ov` over the wall at yw, ridge at yw - rh inset by `ins`
const roof = (S, x0, x1, yw, rh, ins, ov = 3) => S.poly([[x0 - ov, yw], [x0 + ins, yw - rh], [x1 - ins, yw - rh], [x1 + ov, yw]]);

// 25: long barrack roofs: five blocks of unequal length and pitch (one hipped, one stepped gable end, one with dormers), ridge stacks with pots, a cupola with a weathervane flag
export const silRoofs = silTx(200, (S, T, H) => { let x = 8, i = 0;
  const pots = (cx, y) => { S.rect(cx - 4, y - 7, 3, 7); S.rect(cx + 1, y - 9, 3, 9); };
  for (const [w, wallH, rh, ins, st, kind] of [[124, 62, 38, 14, [[26, 28], [92, 36]], 'dorm'], [78, 82, 32, 30, [[38, 24]], 'hip'], [150, 58, 40, 12, [[30, 32], [74, 26], [128, 34]], 'plain'], [66, 74, 30, 4, [[30, 30]], 'step'], [74, 66, 36, 16, [[34, 26]], 'cupola']]) {
    S.rect(x, H - wallH, w, wallH);
    if (kind === 'step') { S.rect(x - 2, H - wallH - 6, w + 4, 6); for (let k = 0; k < 5; k++) S.rect(x + k * 6 - 2 + 4, H - wallH - 6 - (k < 3 ? k : 5 - k) * 6 - 6, w - 8 - k * 12, 6); } else roof(S, x, x + w, H - wallH, rh, ins);
    if (kind === 'dorm') for (const dx of [28, 84]) { S.rect(x + dx, H - wallH - 18, 14, 12); S.poly([[x + dx - 2, H - wallH - 18], [x + dx + 7, H - wallH - 27], [x + dx + 16, H - wallH - 18]]); }
    if (kind === 'cupola') { S.rect(x + 28, H - wallH - rh - 14, 16, 14); S.poly([[x + 26, H - wallH - rh - 14], [x + 36, H - wallH - rh - 26], [x + 46, H - wallH - rh - 14]]); S.rect(x + 35, H - wallH - rh - 44, 2, 18); S.rect(x + 37, H - wallH - rh - 44, 10, 6, 3); }
    for (const [sx, sh] of st) { stk(S, x + sx, H - wallH - (kind === 'step' ? 12 : rh) + 3, 11, sh); pots(x + sx, H - wallH - (kind === 'step' ? 12 : rh) + 3 - sh - 3); }
    S.rect(x + 4, H - wallH - rh - 1, w - 8, 0); x += w + 8 + Math.round(hash(x, 1, 2) * 10); i++; } }, { base3: Cd[0] });

// 26: a water tower: a stone shaft with a conical-roofed banded tank on cross-braced legs, a ladder and a pipe, low barrack roofs either side, a far tank-on-legs behind (lighter)
export const silWaterTower = silTx(256, (S, T, H) => {
  S.rect(64, H - 100, 4, 100, 2); S.rect(86, H - 100, 4, 100, 2); S.rect(52, H - 150, 48, 52, 2); S.poly([[50, H - 150], [76, H - 176], [102, H - 150]], 2); S.seg(66, H - 98, 88, H - 60, 2, 2); S.seg(88, H - 98, 66, H - 60, 2, 2); S.rect(60, H - 62, 34, 3, 2);
  const cx = 260; S.rect(cx - 28, H - 188, 56, 188); S.rect(cx - 32, H - 194, 64, 8); for (let k = 0; k < 4; k++) S.rect(cx - 28 + k * 16, H - 204, 10, 10); S.rect(cx - 30, H - 188 + 4, 60, 0);
  S.rect(cx - 56, H - 252, 112, 58); S.rect(cx - 60, H - 256, 120, 6); for (const by of [H - 238, H - 214]) S.rect(cx - 58, by, 116, 3, 3); S.poly([[cx - 60, H - 256], [cx, H - 286], [cx + 60, H - 256]]); S.rect(cx - 2, H - 296, 4, 12); S.rect(cx + 2, H - 296, 10, 5, 3);
  for (let y = H - 190; y < H; y += 10) S.rect(cx + 32, y, 8, 2); S.rect(cx + 32, H - 190, 2, 190); S.rect(cx + 38, H - 190, 2, 190); S.rect(cx - 40, H - 194, 3, 194);
  let x = 6; for (const [w, wh, rh] of [[48, 56, 30]]) { S.rect(x, H - wh, w, wh); roof(S, x, x + w, H - wh, rh, 8); }
  S.rect(120, H - 62, 90, 62); roof(S, 120, 210, H - 62, 34, 14); stk(S, 150, H - 62 - 30, 11, 28); S.rect(340, H - 62, 110, 62); roof(S, 340, 450, H - 62, 34, 22); stk(S, 380, H - 62 - 30, 11, 28); stk(S, 424, H - 62 - 30, 11, 22); S.rect(466, H - 50, 40, 50); S.poly([[462, H - 50], [486, H - 76], [510, H - 50]]); });

// 27: a row of open drill sheds: posts under a tie-beam with king-post gables, a hipped one, a lean-to, a flagpole with a pennant, trusses showing through the open fronts
export const silDrillSheds = silTx(176, (S, T, H) => { let x = 10, i = 0;
  for (const [w, ph, gh, kind] of [[130, 92, 46, 'gable'], [94, 100, 30, 'hip'], [150, 96, 52, 'gable'], [80, 84, 22, 'lean']]) { for (let px = x; px <= x + w - 6; px += Math.round((w - 6) / Math.max(2, Math.round(w / 42)))) S.rect(px, H - ph, 6, ph); S.rect(x - 4, H - ph - 8, w + 8, 8);
    if (kind === 'gable') { S.poly([[x - 6, H - ph - 8], [x + w / 2, H - ph - 8 - gh], [x + w + 6, H - ph - 8]]); S.rect(x + w / 2 - 2, H - ph - gh - 20, 4, 14); }
    else if (kind === 'hip') S.poly([[x - 6, H - ph - 8], [x + 18, H - ph - 8 - gh], [x + w - 18, H - ph - 8 - gh], [x + w + 6, H - ph - 8]]);
    else S.poly([[x - 6, H - ph - 8], [x - 6, H - ph - 8 - gh], [x + w + 6, H - ph - 8]]);
    if (kind === 'hip') { S.rect(x + w / 2, H - ph - gh - 34, 2, 28); S.rect(x + w / 2 + 2, H - ph - gh - 34, 12, 5, 3); }
    for (let t = 1; t < 3; t++) { const tx = x + w * t / 3; S.seg(tx, H - ph - 8, tx + 8, H - ph - 1, 2, 0); } x += w + 24 + Math.round(hash(x, 2, 3) * 12); i++; } }, { base3: Cd[0] });

// 28: the bell tower: a stone base with buttresses, a belfry with louvre slots and an open bell arch, a pyramid cap with a weathervane flag, a rope; a gabled guard house and a hipped store beside it
export const silBellTower = silTx(240, (S, T, H) => { const cx = 260, x0 = cx - 38, x1 = cx + 38;
  S.rect(x0, H - 176, 76, 176); S.rect(x0 - 6, H - 60, 6, 60); S.rect(x1, H - 60, 6, 60); S.rect(x0 - 4, H - 182, 84, 8); S.poly([[x0 - 2, H - 182], [cx, H - 232], [x1 + 2, H - 182]]); S.rect(cx - 1, H - 246, 2, 16); S.rect(cx + 1, H - 246, 11, 6, 3);
  for (let y = H - 166; y < H - 116; y++) { const half = y < H - 140 ? Math.round(Math.sqrt(Math.max(0, 24 * 24 - (H - 140 - y) * (H - 140 - y)))) : 24; for (let x = cx - half; x < cx + half; x++) S.set(x, y, 0); }
  S.rect(cx - 24, H - 150, 48, 5); for (let y = 0; y < 28; y++) { const hw = Math.round(5 + Math.pow(y / 28, 2.2) * 11); S.rect(cx - hw, H - 144 + y, hw * 2, 1); } S.rect(cx - 2, H - 146, 4, 6); S.rect(cx + 20, H - 116, 2, 20);
  for (const y of [H - 100, H - 80]) S.rect(cx - 6, y, 12, 4, 0); S.rect(cx - 8, H - 40, 16, 40, 0); S.poly([[cx - 8, H - 40], [cx, H - 52], [cx + 8, H - 40]], 0);
  S.rect(110, H - 64, 100, 64); S.poly([[104, H - 64], [160, H - 106], [216, H - 64]]); stk(S, 190, H - 90, 10, 26); S.rect(340, H - 50, 120, 50); S.poly([[334, H - 50], [352, H - 76], [448, H - 76], [466, H - 50]]); S.rect(396, H - 96, 2, 20); S.rect(398, H - 96, 9, 5, 3); }, { base3: Cd[0] });

// 29: target butts on a shooting bank: a long humped bank, three butts of different height on stepped frames with round faces (lighter), posts and a walkway plank
export const silButts = silTx(160, (S, T, H) => {
  for (let x = 0; x < W; x++) { const h = Math.round(22 + 16 * pn(x, 128, 5) + 6 * pn(x, 32, 8)); S.rect(x, H - h, 1, h); }
  for (const [x, w, h] of [[60, 56, 76], [210, 66, 86], [380, 52, 70]]) { S.rect(x, H - h, w, h - 18); S.rect(x - 6, H - h - 10, 6, h + 6); S.rect(x + w, H - h - 10, 6, h + 6); S.rect(x - 6, H - h - 12, w + 12, 4); S.ell(x + w / 2, H - h + 22, 18, 18, 2); S.ell(x + w / 2, H - h + 22, 9, 9, 3); }
  S.rect(150, H - 36, 40, 3); S.rect(300, H - 36, 50, 3); }, { base2: Cd[1], base3: Dp[3] });

// 30: a wall of sentry boxes: a parapet wall with plain coping blocks, sentry boxes of two sizes with peaked caps at uneven intervals, lamp posts, a flag pole, a stair at the end
export const silSentryWall = silTx(170, (S, T, H) => {
  S.rect(0, H - 52, W, 52); S.rect(-2, H - 58, W + 4, 6); for (let x = 6; x < W - 10; x += 34 + (x % 3) * 4) S.rect(x, H - 66, 16, 8);
  // the sentry boxes along the wall-walk, each its own: girth, height, roof (gabled, a steep pyramid, hipped, a lean-to) and opening
  for (const [x, w, hh, roof, open] of [[30, 44, 40, 'gable', 'door'], [120, 34, 30, 'hip', 'slit'], [160, 48, 46, 'steep', 'door'], [270, 38, 52, 'gable', 'slit'], [400, 42, 34, 'lean', 'door'], [452, 46, 42, 'steep', 'door']]) { const top = H - 52 - hh; S.rect(x, top, w, hh);
    if (roof === 'gable') S.poly([[x - 3, top], [x + w / 2, top - 16], [x + w + 3, top]]);
    else if (roof === 'steep') S.poly([[x - 3, top], [x + w / 2, top - 26], [x + w + 3, top]]);
    else if (roof === 'hip') S.poly([[x - 3, top], [x + 7, top - 9], [x + w - 7, top - 9], [x + w + 3, top]]);
    else S.poly([[x - 3, top], [x - 3, top - 12], [x + w + 3, top - 4], [x + w + 3, top]]);
    if (open === 'door') S.rect(x + 8, top + 8, w - 16, hh - 8, 3); else { S.rect(x + Math.round(w / 2) - 2, top + 8, 4, 12, 3); S.rect(x + 6, top + hh - 22, w - 12, 22, 3); } }
  for (const lx of [88, 346]) { S.rect(lx, H - 124, 3, 72); S.rect(lx, H - 124, 14, 3); S.rect(lx + 10, H - 120, 8, 14); }
  S.rect(228, H - 150, 3, 98); S.rect(231, H - 148, 16, 8, 3); for (let i = 0; i < 5; i++) S.rect(488 + i * 4, H - 52 - 10 * (i + 1), 4, 10 * (i + 1)); }, { base3: Cd[0] });

// 31: the regimental colours: nine poles along a wall, each with a cross-tree and a dull banner hung straight (a swallow-tail notch), poles of unequal height, tails over 90 above the ground
export const silColours = silTx(212, (S, T, H) => {
  S.rect(0, H - 34, W, 34); S.rect(-2, H - 38, W + 4, 5); let x = 28; let i = 0;
  while (x < W - 24) { const ph = 150 + Math.round(hash(i, 1, 4) * 40), top = H - 34 - ph; S.rect(x, top, 4, ph);
    const bl = 38 + Math.round(hash(i, 2, 4) * 18), side = i % 2 ? -1 : 1, bx = side > 0 ? x + 4 : x - 18; for (let j = 0; j < bl; j++) { const notch = j > bl - 8 ? (j - (bl - 8)) : 0; for (let k = 0; k < 18; k++) { if (notch && Math.abs(k - 8.5) < notch * 0.6) continue; S.set(bx + k, top + 3 + j, 3); } }
    x += 46 + Math.round(hash(i, 3, 4) * 24); i++; } }, { base: Dp[3], base3: Cd[0] });

// 32: the quintain yard: pells (padded posts with ropes), a quintain post with its swinging arm, shield board and sandbag hung high, a weapon rack of staves, a rail fence, a bench, a bell on a post
export const silQuintain = silTx(190, (S, T, H) => {
  S.rect(0, H - 10, W, 10); for (const x of [30, 96, 330, 410]) { S.rect(x, H - 64, 9, 54); S.ell(x + 4, H - 44, 9, 14); S.rect(x - 4, H - 12, 17, 4); S.rect(x - 2, H - 56, 13, 2, 0); }
  const q = 210; S.rect(q, H - 126, 8, 116); S.rect(q - 6, H - 12, 20, 4); S.rect(q - 40, H - 130, 76, 6); S.ell(q - 40, H - 140, 10, 13); S.rect(q + 34, H - 124, 3, 22); S.ell(q + 35, H - 98, 8, 9); S.rect(q - 2, H - 134, 12, 5); S.seg(q + 4, H - 126, q - 20, H - 116, 2);
  for (let x = 450; x < 506; x += 14) S.rect(x, H - 40, 4, 30); S.rect(448, H - 36, 62, 3); S.rect(448, H - 24, 62, 3); S.rect(140, H - 22, 40, 12); S.poly([[250, H - 10], [266, H - 36], [290, H - 36], [306, H - 10]]);
  S.rect(130, H - 60, 3, 50); S.rect(176, H - 60, 3, 50); S.rect(130, H - 60, 49, 3); S.rect(130, H - 36, 49, 2); for (let i = 0; i < 6; i++) S.seg(136 + i * 7, H - 12, 140 + i * 7, H - 56, 2); S.rect(370, H - 112, 3, 102); S.rect(364, H - 116, 15, 10); S.rect(366, H - 106, 11, 6, 0); });

// 33: a mid band of chimney stacks and ridge copings: tapered stacks with banded shafts, pots, stepped ridges, a leaning-free louvred vent, the low roofs hardly seen
export const silStacks = silTx(184, (S, T, H) => { let x = 4, i = 0;
  while (x < W - 30) { const w = 12 + Math.round(hash(i, 1, 6) * 12), h = 30 + Math.round(hash(i, 2, 6) * 66), gap = 16 + Math.round(hash(i, 3, 6) * 34); S.rect(x, H - h, w, h); S.rect(x - 2, H - h - 4, w + 4, 4); S.rect(x - 1, H - h * 0.55, w + 2, 3);
    const np = 1 + (hash(i, 4, 6) > 0.5 ? 1 : 0) + (w > 18 ? 1 : 0); for (let k = 0; k < np; k++) S.rect(x + 2 + k * Math.floor((w - 4) / np), H - h - 14 + (k % 2) * 3, 4, 10 - (k % 2) * 3);
    if (hash(i, 5, 6) > 0.6) { S.poly([[x + w, H - 24 - Math.round(hash(i, 6, 6) * 12)], [x + w + gap, H - 10], [x + w + gap, H], [x + w, H]]); } x += w + gap; i++; }
  S.rect(0, H - 20, W, 20); for (let x = 0; x < W; x += 32) S.rect(x + 6, H - 26, 20, 6); }, { base3: Cd[0] });

// 34: flagstaffs: four masts of unequal height with cross-trees and halyards, colours hung from two, a low post with a rope taut to a mast head, a stone socket on each
export const silFlagstaffs = silTx(240, (S, T, H) => {
  for (const [x, hh, bn] of [[60, 200, true], [190, 168, false], [330, 214, true], [450, 150, false]]) { S.rect(x - 9, H - 18, 22, 18); S.rect(x, H - hh, 5, hh - 18); S.ell(x + 2, H - hh - 2, 3, 3);
    if (bn) for (let j = 0; j < 50; j++) { const notch = j > 42 ? j - 42 : 0; for (let k = 0; k < 17; k++) { if (notch && Math.abs(k - 8) < notch * 0.7) continue; S.set(x + 5 + k, H - hh + 4 + j, 3); } } S.seg(x + 3, H - hh, x + 8, H - 38, 1); S.rect(x + 6, H - 40, 6, 3); }
  S.seg(193, H - 168 + 2, 262, H - 40, 1); S.rect(260, H - 60, 6, 60); S.seg(333, H - 214, 395, H - 70, 1); S.rect(392, H - 74, 6, 74); }, { base: Dp[3], base3: Cd[0] });

// 35: a far fort curtain with towers: a long wall with stepped blocks and round-headed slits, four towers of unequal height with cone and flat roofs, machicolation corbels, flags, a gate arch
export const silFort = silTx(196, (S, T, H) => {
  S.rect(0, H - 70, W, 70); for (let x = 4; x < W - 12; x += 22) S.rect(x, H - 80, 12, 10);
  for (const [x, w, hh, kind] of [[20, 52, 118, 'cone'], [150, 44, 100, 'flat'], [290, 58, 128, 'flat'], [430, 48, 108, 'cone']]) { S.rect(x, H - hh, w, hh); S.rect(x - 4, H - hh - 8, w + 8, 8); for (let k = x - 4; k < x + w + 4; k += 8) S.rect(k, H - hh - 2, 4, 6, 0);
    if (kind === 'cone') { S.poly([[x - 2, H - hh - 8], [x + w / 2, H - hh - 44], [x + w + 2, H - hh - 8]]); S.rect(x + w / 2, H - hh - 60, 2, 18); S.rect(x + w / 2 + 2, H - hh - 60, 12, 6, 3); } else for (let k = x - 2; k < x + w; k += 14) S.rect(k, H - hh - 16, 8, 8);
    S.poly([[x + w / 2 - 3, H - hh + 18], [x + w / 2 + 3, H - hh + 18], [x + w / 2 + 3, H - hh + 32], [x + w / 2 - 3, H - hh + 32]], 0); S.rect(x + w / 2 - 2, H - hh + 50, 4, 14, 0); }
  S.rect(214, H - 44, 30, 44, 0); S.ell(229, H - 44, 15, 14, 0); S.rect(100, H - 46, 4, 12, 0); S.rect(370, H - 46, 4, 12, 0); });

// 36: drying lines: tall posts with sagging lines and plain grey shirts and sheets pegged along them (flat cloth, hems over 90 above the ground), a low trestle under
export const silDrying = silTx(176, (S, T, H) => { const posts = [20, 150, 290, 420, 506];
  for (const x of posts) { S.rect(x, H - 150, 5, 150); S.rect(x - 6, H - 152, 17, 4); }
  for (let i = 0; i < posts.length - 1; i++) { const a = posts[i] + 3, b = posts[i + 1] + 3, y0 = H - 146, sag = 10; S.cat(a, y0, b, y0, sag, 2, 1);
    for (let x = a + 12; x < b - 16; x += 16 + Math.round(hash(x, i, 3) * 10)) { const t = (x - a) / (b - a), yy = y0 + 4 * sag * t * (1 - t), w = 12 + Math.round(hash(x, 1, 5) * 8), len = 26 + Math.round(hash(x, 2, 5) * 8); S.rect(x, yy + 2, w, len, 3); if (hash(x, 3, 5) > 0.4) { S.rect(x - 4, yy + 2, 4, 12, 3); S.rect(x + w, yy + 2, 4, 12, 3); } } }
  S.rect(176, H - 40, 90, 4); S.rect(180, H - 36, 4, 36); S.rect(258, H - 36, 4, 36); S.rect(190, H - 56, 50, 16, 3); }, { base3: Cd[0] });

export const ITEMS = [[silRoofs, 'par_sil_roofs', 'long barrack roofs with ridge stacks (silhouette)'], [silWaterTower, 'par_sil_water_tower', 'water tower and tank (silhouette)'], [silDrillSheds, 'par_sil_drill_sheds', 'drill-shed row with king-post gables (silhouette)'], [silBellTower, 'par_sil_bell_tower', 'bell tower with the curfew bell (silhouette)'],
  [silButts, 'par_sil_butts', 'target butts on a shooting bank (silhouette)'], [silSentryWall, 'par_sil_sentry_wall', 'wall of sentry boxes (silhouette)'], [silColours, 'par_sil_colours', 'regimental colours on poles along a wall (silhouette)'], [silQuintain, 'par_sil_quintain', 'quintain yard with pells (silhouette)'],
  [silStacks, 'par_sil_stacks', 'mid band of chimney stacks and ridge copings'], [silFlagstaffs, 'par_sil_flagstaffs', 'mid band of flagstaffs and halyards'], [silFort, 'par_sil_fort', 'far fort curtain with towers (silhouette)'], [silDrying, 'par_sil_drying', 'drying lines of plain shirts on posts (silhouette)']].map(([paint, k, title]) => ({ k, title, paint }));
