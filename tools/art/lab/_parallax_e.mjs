// The Alchemist's Laboratory parallax, part e: silhouettes 25 sil_stills .. 30 sil_spouts (roster: see _parallax_a.mjs). Flat dark tones, alpha above, a lit rim.
import { Tx, W, at, hash, cl, E, lit, Dp, Ir, hv, sRect, sPoly, sDisc, sEll, sLine, sTube, sFinish, sGlow, SB, K } from './_parallax_kit.mjs';

// a still in silhouette: a seat, a bellied pot, a dome head, a swan neck arching right to a tub, a spigot; s scales it, b is the tone
function sStill(T, cx, FL, s, b = SB) { const pr = Math.round(22 * s), seat = Math.round(24 * s);
  sRect(T, cx - pr - 4, FL - seat, 2 * pr + 9, seat, b); sRect(T, cx - pr - 6, FL - seat - 2, 2 * pr + 13, 3, b + 0.4); sEll(T, cx, FL - seat - pr + 4, pr, pr - 2, b); sRect(T, cx - 6, FL - seat - 2 * pr + 2, 13, 6, b);
  sEll(T, cx, FL - seat - 2 * pr - Math.round(8 * s), Math.round(11 * s), Math.round(13 * s), b); const hy = FL - seat - 2 * pr - Math.round(22 * s), tx = cx + pr + Math.round(14 * s), ty = FL - Math.round(56 * s);
  sTube(T, [[cx, hy], [cx + 2, hy - 8], [cx + Math.round(14 * s), hy - 12], [cx + Math.round(30 * s), hy - 6], [tx + 6, ty - 8], [tx + 8, ty]], Math.max(3, Math.round(4 * s)), b + 0.3);
  sRect(T, tx - 2, ty, Math.round(26 * s), FL - ty, b + 0.2); sRect(T, tx - 4, ty - 3, Math.round(30 * s), 4, b + 0.5); sRect(T, tx + Math.round(24 * s), FL - Math.round(18 * s), 7, 3, b + 0.3); sRect(T, tx + Math.round(28 * s), FL - Math.round(14 * s), 3, 6, b + 0.3);
  sEll(T, tx + Math.round(34 * s), FL - Math.round(9 * s), 5, 7, b); sRect(T, tx + Math.round(34 * s) - 1, FL - Math.round(19 * s), 3, 5, b); sGlow(T, cx - Math.round(14 * s), FL - Math.round(14 * s), 3, 3); }
export function silStills() { const H = 192, T = new Tx(H), FL = 190;
  // a far row smaller and dimmer, then the near row
  for (const [cx, s] of [[116, 0.55], [236, 0.6], [352, 0.55], [452, 0.5]]) sStill(T, cx, 112, s, 1.9);
  for (const [cx, s] of [[40, 1.0], [170, 0.82], [292, 1.05], [418, 0.9]]) sStill(T, cx, FL, s, SB);
  sFinish(T); return T; }

// a stand: a rod and base plate, an arm and a ring or clamp
function sStand(T, x, FL, h, b = SB) { sRect(T, x - 8, FL - 3, 17, 3, b + 0.3); sRect(T, x - 1, FL - h, 3, h, b + 0.4); }
export function silFlasks() { const H = 192, T = new Tx(H), FL = 190;
  const kinds = ['round', 'matrass', 'retort', 'cone', 'cyl', 'bolt', 'round', 'matrass', 'retort', 'cone', 'cyl', 'bolt'];
  kinds.forEach((kd, i) => { const cx = 22 + i * 43 + (i % 3) * 3, r = 13 + (i * 5) % 9, hgt = 28 + (i * 17) % 40; sStand(T, cx, FL, hgt + 12);
    const by = FL - hgt - r;
    if (kd === 'round') { sRect(T, cx - r - 3, by + r - 2, 2 * r + 7, 2, SB + 0.5); sDisc(T, cx, by, r); sRect(T, cx - 3, by - r - 14, 7, 16, SB); sRect(T, cx - 5, by - r - 16, 11, 3, SB + 0.4); }
    else if (kd === 'matrass') { sDisc(T, cx, by, r - 2); sRect(T, cx - 2, by - r - 36, 5, 40, SB); sRect(T, cx - 3, by - r - 38, 7, 3, SB + 0.4); }
    else if (kd === 'retort') { sDisc(T, cx - 4, by + 2, r); sTube(T, [[cx + 2, by - r + 2], [cx + 10, by - r - 14], [cx + 26, by - r - 12], [cx + 40, by + 2]], 5); sRect(T, cx + 36, by + 4, 9, 16, SB); sRect(T, cx + 33, by + 18, 15, 14, SB); }
    else if (kd === 'cone') { sPoly(T, [[cx - 2, by - r - 22], [cx + 3, by - r - 22], [cx + 4, by - r + 2], [cx + r + 4, by + r], [cx - r - 4, by + r], [cx - 3, by - r + 2]]); }
    else if (kd === 'cyl') { sRect(T, cx - 7, by - r - 22, 15, 2 * r + 36, SB); sRect(T, cx - 9, by - r - 24, 19, 3, SB + 0.5); }
    else { sDisc(T, cx, by, r - 3); sRect(T, cx - 2, by - r - 8, 5, 18, SB); sRect(T, cx + 2, by - r - 18, 14, 4, SB); sRect(T, cx + 14, by - r - 18, 4, 18, SB); } });
  sFinish(T); return T; }

export function silChimneys() { const H = 192, T = new Tx(H), FL = 190;
  // a roofline of lean-tos and stacks: a solid dark wall below, chimneys, pots and cowls above
  for (let x = 0; x < W; x++) { const top = 138 + ((x / 64) | 0) % 2 * 10 + Math.round(Math.sin(x / 40) * 0); for (let y = top; y < H; y++) T.px(x, y, at(Dp, 1.8 + (y === top ? 0.6 : 0))); }
  const stacks = [[28, 26, 78, 'pot'], [92, 20, 52, 'cowl'], [150, 34, 92, 'crown'], [226, 22, 60, 'pot'], [290, 28, 84, 'cowl'], [356, 40, 100, 'crown'], [430, 24, 66, 'pot'], [480, 22, 48, 'cowl']];
  for (const [cx, w, h, kd] of stacks) { const y0 = 140 - h;
    sRect(T, cx - (w >> 1), y0, w, h + 4, SB); sRect(T, cx - (w >> 1) - 2, y0, w + 4, 4, SB + 0.5);
    if (kd === 'pot') { sRect(T, cx - 5, y0 - 14, 11, 14, SB); sRect(T, cx - 7, y0 - 17, 15, 4, SB + 0.4); }
    else if (kd === 'cowl') { for (const dx of [-7, 6]) sRect(T, cx + dx, y0 - 16, 2, 16, SB); sPoly(T, [[cx - 11, y0 - 16], [cx + 11, y0 - 16], [cx + 5, y0 - 26], [cx - 5, y0 - 26]]); sRect(T, cx - 2, y0 - 32, 4, 6, SB); }
    else { sRect(T, cx - (w >> 1) - 4, y0 - 6, w + 8, 6, SB + 0.5); for (let q = -1; q <= 1; q++) { sRect(T, cx + q * 11 - 4, y0 - 24, 8, 18, SB); sRect(T, cx + q * 11 - 5, y0 - 26, 10, 3, SB + 0.5); } } sGlow(T, cx - 2, y0 + 20, 3, 4, 0.7); }
  // a weathervane: an arrow through a flask on a mast, over the third stack
  { const cx = 150; sRect(T, cx - 1, 0 + 22, 2, 22, SB); sLine(T, cx - 18, 46, cx + 18, 40, 2); sPoly(T, [[cx + 18, 36], [cx + 26, 40], [cx + 18, 44]]); sDisc(T, cx - 14, 52, 5); sRect(T, cx - 15, 44, 3, 6, SB); sRect(T, cx - 7, 44, 14, 3, SB); }
  sFinish(T); return T; }

export function silScales() { const H = 192, T = new Tx(H);
  sRect(T, 0, 0, W, 8, SB + 0.4); for (let x = 20; x < W; x += 84) sRect(T, x, 8, 4, 10, SB);
  const scale = (cx, drop, w, tilt) => { for (let y = 8; y < drop; y++) { T.px(cx, y, at(Dp, SB + 0.5)); T.px(cx + 1, y, at(Dp, SB)); } sRect(T, cx - 3, drop, 7, 7, SB); sDisc(T, cx, drop + 10, 4);
    const yl = drop + 8 - tilt, yr = drop + 8 + tilt; sLine(T, cx - w, yl, cx + w, yr, 3, SB + 0.4); sDisc(T, cx - w, yl, 2); sDisc(T, cx + w, yr, 2);
    for (const [px, py] of [[cx - w, yl], [cx + w, yr]]) { sLine(T, px, py, px - 14, py + 36, 2); sLine(T, px, py, px + 14, py + 36, 2); sPoly(T, [[px - 18, py + 36], [px + 18, py + 36], [px + 12, py + 44], [px - 12, py + 44]]); } sRect(T, cx + w - 4, yr + 30, 7, 6, SB); };
  scale(52, 28, 46, 3); scale(168, 60, 36, -4); scale(272, 30, 56, 0); scale(376, 70, 32, 5); scale(460, 36, 38, -2);
  // a steelyard: a long arm on a hook with a sliding weight and a hook pan
  { const cx = 100; for (let y = 8; y < 100; y++) { T.px(cx, y, at(Dp, SB + 0.5)); T.px(cx + 1, y, at(Dp, SB)); } sLine(T, cx - 12, 108, cx + 60, 100, 3, SB + 0.4); sDisc(T, cx + 44, 114, 6); sLine(T, cx - 12, 108, cx - 12, 130, 1); sPoly(T, [[cx - 24, 130], [cx, 130], [cx - 4, 138], [cx - 20, 138]]); }
  sFinish(T, 1, 2); return T; }

export function silGantry() { const H = 192, T = new Tx(H);
  // two overhead rails of I-section carried on posts, trolleys on them, chain hoists with hooks and a bucket and a barrel
  for (const [y, th] of [[14, 8], [86, 6]]) { sRect(T, 0, y, W, th, SB + 0.3); sRect(T, 0, y + th, W, 2, SB); }
  for (let x = 6; x < W; x += 128) { sRect(T, x, 0, 6, 190, SB - 0.2); sPoly(T, [[x, 40], [x + 6, 40], [x + 36, 14], [x + 28, 14]]); }
  const hoist = (cx, y, drop, load) => { sRect(T, cx - 10, y + 8, 20, 6, SB + 0.4); sDisc(T, cx - 6, y + 16, 3); sDisc(T, cx + 6, y + 16, 3); sRect(T, cx - 5, y + 18, 11, 10, SB); sLine(T, cx, y + 28, cx, y + drop, 2); sRect(T, cx - 3, y + drop, 7, 4, SB); sPoly(T, [[cx - 6, y + drop + 4], [cx + 6, y + drop + 4], [cx + 4, y + drop + 10], [cx, y + drop + 14], [cx - 4, y + drop + 10]]);
    if (load === 'bucket') { sPoly(T, [[cx - 14, y + drop + 22], [cx + 14, y + drop + 22], [cx + 10, y + drop + 44], [cx - 10, y + drop + 44]]); sLine(T, cx - 14, y + drop + 22, cx, y + drop + 12, 1); sLine(T, cx + 14, y + drop + 22, cx, y + drop + 12, 1); }
    else if (load === 'barrel') { sEll(T, cx, y + drop + 38, 16, 20); sRect(T, cx - 17, y + drop + 30, 35, 3, SB + 0.5); sRect(T, cx - 17, y + drop + 44, 35, 3, SB + 0.5); sLine(T, cx - 14, y + drop + 20, cx, y + drop + 12, 1); sLine(T, cx + 14, y + drop + 20, cx, y + drop + 12, 1); } };
  hoist(66, 14, 60, 'bucket'); hoist(180, 14, 34, null); hoist(300, 14, 52, 'barrel'); hoist(404, 14, 80, null); hoist(470, 86, 30, 'bucket'); hoist(120, 86, 40, null);
  sFinish(T, 1, 2); return T; }

export function silSpouts() { const H = 192, T = new Tx(H);
  // a wall of dark masonry below a corbelled gutter course; gargoyle spouts jutting out of the course over a drain, down-pipes between
  sRect(T, 0, 40, W, H - 40, 1.9); for (let y = 52; y < H; y += 16) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1.3));
  sRect(T, 0, 34, W, 7, SB + 0.5); for (let x = 0; x < W; x += 16) sRect(T, x + 4, 41, 8, 8, SB + 0.2);
  for (const cx of [40, 124, 212, 296, 380, 468]) { // a spout head: a barrel snout with a brow and a lower jaw, a neck going back into the wall
    const k = Math.floor(hv(cx, 1, 3) * 3); sRect(T, cx - 12, 36, 26, 10, SB); sPoly(T, [[cx - 4, 44], [cx - 4, 58], [cx - 18, 70], [cx - 34, 70], [cx - 38, 60], [cx - 28, 54], [cx - 20, 46]], SB + 0.3); sPoly(T, [[cx - 30, 54], [cx - 40, 58], [cx - 32, 64]], SB); sRect(T, cx - 30, 70, 5, 3, SB); sPoly(T, [[cx - 28, 46], [cx - 22, 40], [cx - 14, 44], [cx - 18, 52]], SB + 0.5);
    if (k === 1) sPoly(T, [[cx - 16, 44], [cx - 8, 38], [cx - 6, 46]], SB + 0.6); sGlow(T, cx - 22, 56, 2, 2, 0.6); sRect(T, cx - 36, 74, 2, 8 + k * 4, SB + 0.8); }
  for (const x of [80, 252, 424]) { sRect(T, x, 46, 6, 130, SB); for (let y = 60; y < 176; y += 40) sRect(T, x - 2, y, 10, 3, SB + 0.5); }
  sRect(T, 0, 176, W, 16, SB - 0.3); sFinish(T); return T; }
