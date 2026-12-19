// Bellmourn at night: the rooms of src/town.js, painted from the same grids. Master ramps only, the one light from the
// upper right-front (the moon), hard bands; lamplight and window light are baked as ramp shifts through a LightMap; the
// lodge's candles are patches (candlePools), as everywhere. The buildings and the street furniture come from the kit
// (tools/art/bm_kit.mjs, tools/art/bm_props.mjs), all of it measured against a 62 px man; they are set out by hand here.
import { Img, clamp, hash, vnoise, grid } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H } from './palette.mjs';
import { candlePools, archD, archRing, archReveal, bellDevice, idx, column, deadTree, chain, cylTone, earth, tuft, fir, rock } from './env.mjs';
import { TILE } from '../../src/rooms.js';
import { SMITHY, LODGE_CLOCK } from '../../src/town.js';
import { S, W, PL, SL, CL, GL, IR, LF, GR, ER, BK, SKY, SH, h2, coursed, dressed, rect, box, line, planks, beam, post, brace, plaster, frame, finish, street, drain, win, door, wallLantern, roofEave, gable, dormer, chimney, house, backRow, alley, hangSign, ICON, cat, flowerBox, glow, warmth, flushGlows, WARM, applyLM, bakeFire, castShade, lightRegion } from './bm_kit.mjs';
import { MODE, grain, streaks, panels } from './bm_mat.mjs';
import { earth as woodsEarth } from './woods_ground.mjs';
import { HEARTH, lampPool, townView, cobweb, corona, chimneypiece, hearthstone, candlestick, panel, panelRow, lozengeBand, wallPost, archBrace, gothicWindow, moulding, cornice, damask, bookcase, curtain, pole, castleView, portrait, testerBed, trunk, wingChair, wineTable, longcase, globe, desk, deskChair, roadMap, pegRail, fireIrons, sconce, mantelClock, rug } from './bm_chamber.mjs';
import { lamp, barrel, crate, sack, produce, bucket, wheel, cart, wagon, wheelbarrow, well, tree, bush, hay, bale, bench, stool, table, ladder, notice, woodpile, pump, trough, fence, paling, lowWall, milestone, mountingBlock, hitch, signpost, crow, broom, washing, stall, GOODS } from './bm_props.mjs';

// a platform's boards (one-way) on the tiles layer. Its top is the line he stands on, to the pixel. Timber: the deck
// boards' lit top, butt joints where one board ends and the next begins (nailed either side), the edge board's face
// with its grain, the shade under it, joist ends; the shade it throws on whatever stands behind. o.stone: a slab with a
// moulded nosing; o.cap: a roof's ridge of tiles (that ramp) is the top instead; o.scaffold: loose boards on putlogs.
function boards(P, tx0, tx1, ty, o = {}) {
  const t = P.tiles, x = tx0 * TILE, w = (tx1 - tx0 + 1) * TILE, y = ty * TILE, seed = tx0 * 31 + ty;
  if (o.stone) {
    for (let k = 0; k < w; k++) { const jt = (k % 24) === 23; for (let j = 0; j < 8; j++) t.px(x + k, y + j, S[j === 0 ? 6 : j === 1 ? (jt ? 3 : 5) : j === 2 ? 4 : j === 3 ? 5 : j === 4 ? 3 : j === 5 ? 4 : j === 6 ? 2 : 1]); }
    for (let k = -3; k < w - 3; k++) for (let j = 8; j < 12; j++) P.lm.add(x + k, y + j, -1);
    return;
  }
  const H = o.scaffold ? 5 : 7, butts = [];
  for (let a = 10 + Math.floor(h2(seed, 0, 61) * 20); a < w - 6; a += 26 + Math.floor(h2(a, seed, 62) * 28)) butts.push(a);
  for (let k = 0; k < w; k++) { const bj = butts.includes(k), step = o.scaffold && butts.some((a) => k > a && k <= a + 3);
    for (let j = 0; j < H; j++) t.px(x + k, y + j, j === 0 ? (bj ? W[3] : step ? W[4] : W[5]) : j === 1 ? (bj ? W[2] : W[4]) : j === H - 1 ? W[1] : bj ? W[1] : W[3]); }
  grain(t, x, y + 1, w, H - 2, W, 3, true, seed);
  // a nail each side of a butt joint: one px of dark, warm iron
  for (const a of butts) for (const d of [-2, 2]) if (a + d > 0 && a + d < w - 1) t.px(x + a + d, y + 2, E.bronze[1]);
  if (o.cap) for (let k = -4; k < w + 4; k++) { t.px(x + k, y, idx(o.cap, 4)); t.px(x + k, y + 1, idx(o.cap, (k % 10) === 9 ? 1 : 3)); t.px(x + k, y + 2, idx(o.cap, (k % 10) === 9 ? 1 : 2)); }
  if (!o.scaffold && !o.cap) for (let k = 6; k < w - 8; k += 22) { rect(t, x + k, y + H, 5, 4, W[2]); rect(t, x + k, y + H + 3, 5, 1, W[1]); rect(t, x + k + 4, y + H, 1, 3, W[3]); t.px(x + k + 2, y + H + 1, W[1]); }
  // the shade it throws down what stands behind it: a hard top, as deep as the deck stands out
  castShade(P, x - 3, x + w - 3, y + H, o.scaffold ? 5 : 7);
}
// a timber rail on the front layer: he stands behind it
function rail(P, x0, x1, y, o = {}) {
  const f = P.front, h = o.h ?? 22; rect(f, x0, y - h, x1 - x0, 3, W[3]); rect(f, x0, y - h, x1 - x0, 1, W[5]); rect(f, x0, y - h + 3, x1 - x0, 1, W[1]); rect(f, x0, y - 4, x1 - x0, 2, W[2]);
  for (let x = x0 + 2; x < x1 - 2; x += o.gap ?? 8) { rect(f, x, y - h + 4, 2, h - 8, W[2]); f.px(x + 1, y - h + 4, W[4]); }
  for (const x of [x0, x1 - 4]) { post(f, x, y - h - 4, 4, h + 4, 3); rect(f, x - 1, y - h - 6, 6, 2, W[5]); }
}
// a turned baluster, the one design for the gallery and the stair: a square head and foot, a ring at the neck, a
// vase between (its half widths, head to foot); symmetrical about its middle, three px at its widest
const BAL = [1, 1, 1, 0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1];
function turned(img, x, y, h) { for (let j = 0; j < h; j++) { const hw = BAL[Math.min(BAL.length - 1, Math.floor((j * BAL.length) / h))]; if (hw) { img.px(x - 1, y + j, W[1]); img.px(x, y + j, W[3]); img.px(x + 1, y + j, W[4]); } else img.px(x, y + j, W[3]); } }
// a newel post: a sunk panel in each face, a moulded cap, an acorn turned on top of it
const ACORN = ['...xXx...', '..xxXXx..', '..xxxXx..', '..xxxXx..', '...xXx...', '..dxxxd..', '.xxXXXxx.', '.dddddd..', '.xxxxxXx.', 'xxxxxxxXx'];
function newel(img, x, yFoot, h = 44) {
  post(img, x, yFoot - h, 8, h, 3); rect(img, x + 2, yFoot - h + 5, 4, h - 16, W[2]); rect(img, x + 2, yFoot - h + 5, 4, 1, W[1]); rect(img, x + 2, yFoot - h + 6, 1, h - 17, W[1]); rect(img, x + 5, yFoot - h + 6, 1, h - 17, W[4]);
  rect(img, x - 1, yFoot - 7, 10, 7, W[3]); rect(img, x - 1, yFoot - 7, 10, 1, W[5]); rect(img, x - 1, yFoot - 1, 10, 1, W[1]);
  img.blit(grid(ACORN, { x: W[3], X: W[5], d: W[1] }), x, yFoot - h - ACORN.length);
}
// the gallery's rail on the front layer (he stands behind it): the same balusters at the stair's pitch, a handrail
// lit along its top, a shoe rail on the boards, a post where it meets the bed's foot
function balusters(f, x0, x1, y, h = 28) {
  rect(f, x0, y - h, x1 - x0, 4, W[3]); rect(f, x0, y - h, x1 - x0, 1, W[5]); rect(f, x0, y - h + 2, x1 - x0, 1, W[2]); rect(f, x0, y - h + 3, x1 - x0, 1, W[0]); rect(f, x0, y - 3, x1 - x0, 3, W[2]); rect(f, x0, y - 3, x1 - x0, 1, W[4]);
  for (let x = x1 - 5; x > x0 + 7; x -= 8) turned(f, x, y - h + 4, h - 7);
  post(f, x0, y - h - 4, 5, h + 4, 3); rect(f, x0 - 1, y - h - 6, 7, 2, W[5]); rect(f, x0 + 1, y - h - 9, 3, 3, W[4]); rect(f, x0 + 2, y - h - 9, 2, 1, W[5]);
}
// a stone balustrade on the front layer
function balustrade(P, x0, x1, y, h = 24) {
  const f = P.front; for (let x = x0; x < x1; x++) { f.px(x, y - h, S[7]); f.px(x, y - h + 1, S[6]); f.px(x, y - h + 2, S[4]); f.px(x, y - h + 3, S[2]); f.px(x, y - 3, S[5]); f.px(x, y - 2, S[4]); f.px(x, y - 1, S[2]); }
  for (let x = x0 + 4; x < x1 - 6; x += 11) for (let j = 0; j < h - 7; j++) { const t = j / (h - 8), hw = t < 0.15 ? 1 : t < 0.7 ? 2 + (t > 0.3 && t < 0.6 ? 1 : 0) : 1; for (let k = -hw; k <= hw; k++) f.px(x + 3 + k, y - h + 4 + j, S[k === hw ? 6 : k === -hw && hw > 1 ? 3 : 5]); }
  for (const x of [x0, x1 - 7]) for (let j = 0; j < h + 4; j++) for (let k = 0; k < 7; k++) f.px(x + k, y - h - 4 + j, S[j < 2 ? 7 : k === 0 ? 3 : k === 6 ? 6 : 5]);
}

// what lies on the setts, room by room (after street()): straw trodden out of a stable, ash and clinker raked from a
// forge, the big worn flags laid before a door
// straw trodden into the floor's top rows (never standing proud of the walking line)
function straw(P, x0, x1, seed = 0) { const t = P.tiles, y0 = P.FLY; for (let x = x0; x < x1; x += 7) if (h2(x, 0, seed) > 0.4) { rect(t, x, y0, 4, 1, F.ochre[3]); rect(t, x + 2, y0 + 1, 5, 1, F.ochre[2]); } }
function ash(P, spots) { const t = P.tiles, y0 = P.FLY; for (const [x, w] of spots) { rect(t, x, y0, w, 3, F.black[2]); rect(t, x + 2, y0, w - 5, 1, F.black[4]); rect(t, x + 1, y0 + 3, w - 2, 1, F.black[1]); } }
function flags(P, x0, x1, fw = 24) { const t = P.tiles, y0 = P.FLY; for (let x = x0; x < x1; x++) { const l = (x - x0) % fw, end = l === fw - 1 || x === x1 - 1; for (let j = 0; j < 7; j++) t.px(x, y0 + j, S[end ? (j === 0 ? 3 : 1) : j === 0 ? 7 : j === 1 ? 5 : j === 6 ? 2 : l === 0 ? 3 : 4]); } }

// ================================================================ the market street
function guildhall(P, x, w) {
  const b = P.back, y0 = P.FLY, g1 = y0 - 96, top = y0 - 208, pier = 14, aw = Math.floor((w - 4 * pier) / 3), cxs = [0, 1, 2].map((i) => x + pier + i * (aw + pier) + aw / 2), ah = 80;
  // the arcade's depth: a dark undercroft, its back wall, a lit door deep inside, a bench, casks
  coursed(b, x, g1, w, 96, S, { bh: 8, bw: 16, base: 1, seed: 71, gy: y0 }); rect(b, x, g1, w, 12, S[0]);
  { const dx = Math.round(cxs[1]) - 11; rect(b, dx - 3, y0 - 50, 28, 50, S[2]); rect(b, dx, y0 - 46, 22, 46, GL[2]); rect(b, dx, y0 - 46, 22, 14, GL[3]); rect(b, dx + 10, y0 - 46, 2, 46, W[0]); rect(b, dx, y0 - 32, 22, 2, W[0]); rect(b, dx - 6, y0 - 3, 34, 3, S[3]); }
  box(b, Math.round(cxs[0]) - 16, y0 - 16, 32, 3, W, 2, { flat: 1 }); rect(b, Math.round(cxs[0]) - 13, y0 - 13, 3, 13, W[0]); rect(b, Math.round(cxs[0]) + 10, y0 - 13, 3, 13, W[0]);
  rect(b, Math.round(cxs[2]) - 12, y0 - 40, 24, 22, W[0]); rect(b, Math.round(cxs[2]) - 10, y0 - 38, 8, 10, F.cream[1]); rect(b, Math.round(cxs[2]) + 1, y0 - 37, 8, 13, F.cream[1]);
  // the front: piers, three pointed arches, their rings and reveals
  const clear = (xx, yy) => cxs.every((cx) => archD(xx, yy, cx, y0, aw, ah, 0.62) > 0);
  coursed(b, x, g1, w, 96, S, { bh: 8, bw: 17, base: 3, seed: 72, gy: y0, arris: 1, mask: clear });
  for (const cx of cxs) { archReveal(b, cx, y0, aw, ah, 0.62, S, { ow: 3, orders: 2, base: 3 }); archRing(b, cx, y0, aw, ah, 0.62, S, { t: 6, base: 4, len: 9, key: 4, quoin: 3, jh: 9, mask: (xx, yy) => cxs.every((c2) => c2 === cx || archD(xx, yy, c2, y0, aw, ah, 0.62) > 0) }); }
  for (let i = 0; i < 4; i++) { const px = x + i * (aw + pier); for (let k = -2; k < pier + 2; k++) for (let j = 0; j < 10; j++) b.px(px + k, y0 - 10 + j, S[j === 0 ? 6 : j === 9 ? 1 : k === pier + 1 ? 5 : 4]); for (let k = -1; k < pier + 1; k++) for (let j = 0; j < 5; j++) b.px(px + k, y0 - 44 + j, S[j === 0 ? 6 : j === 4 ? 2 : 4]); }
  // the gallery's floor: a moulded string on corbels (its slab is a platform: src/town.js)
  for (let k = -4; k < w + 4; k++) for (let j = 0; j < 4; j++) b.px(x + k, g1 + 6 + j, S[j === 0 ? 3 : 2]); for (let k = 2; k < w; k += 16) { rect(b, x + k, g1 + 6, 6, 7, S[3]); rect(b, x + k + 5, g1 + 6, 1, 6, S[5]); rect(b, x + k, g1 + 12, 6, 1, S[1]); }
  // the hall over it: dressed stone, three great two-light windows lit from inside, the bell on a shield between them
  dressed(b, x - 3, top, w + 6, g1 - top, S, { seed: 73, base: 3, bh: 12, bw: 26 });
  for (const cx of cxs) { const ww = 34, wh = 78, yb = g1 - 14;
    for (let yy = yb - wh - 6; yy < yb + 4; yy++) for (let xx = Math.floor(cx - ww / 2 - 6); xx < cx + ww / 2 + 6; xx++) { const d = archD(xx, yy, cx, yb, ww, wh, 0.75); if (yy >= yb) { if (Math.abs(xx - cx) < ww / 2 + 5) b.px(xx, yy, S[yy === yb ? 6 : yy === yb + 3 ? 2 : 4]); continue; } if (d > 5) continue;
      if (d > 0) { b.px(xx, yy, S[d > 4 ? 6 : d < 1.2 ? 2 : 5]); continue; }
      const dl = archD(xx, yy, cx - ww / 4, yb, ww / 2 - 3, wh * 0.72, 0.75), dr = archD(xx, yy, cx + ww / 4, yb, ww / 2 - 3, wh * 0.72, 0.75), eye = Math.hypot(xx + 0.5 - cx, yy + 0.5 - (yb - wh * 0.8)) - 5;
      if (dl > 0 && dr > 0 && eye > 0) { b.px(xx, yy, S[xx > cx ? 5 : 4]); continue; }
      const v = (yb - yy) / wh; b.px(xx, yy, eye <= 0 ? E.glassG[3] : (yb - yy) % 9 === 0 || Math.abs(xx - cx) % 6 === 3 ? GL[2] : v > 0.5 ? GL[4] : GL[3]); }
    /* no spill: the balcony's rail stands in front of the glass, and against it the rail is in silhouette */ }
  for (const cx of [(cxs[0] + cxs[1]) / 2, (cxs[1] + cxs[2]) / 2]) { const sx = Math.round(cx); for (let j = 0; j < 20; j++) { const hw = j < 12 ? 8 : Math.round(8 * (1 - (j - 12) / 8)); for (let k = -hw; k <= hw; k++) b.px(sx + k, g1 - 72 + j, Math.abs(k) === hw || j === 0 ? E.gold[3] : A.crimson[k > 2 ? 2 : 1]); } bellDevice(b, sx, g1 - 68, E.gold, 3); }
  // the cornice on its corbel table, the roof with dormers, a bell-cote astride the ridge with its weathercock
  for (let k = -6; k < w + 6; k++) for (let j = 0; j < 7; j++) b.px(x + k, top - 7 + j, S[j === 0 ? 7 : j === 1 ? 6 : j === 6 ? 2 : 4]); for (let k = 0; k < w; k += 9) { rect(b, x + k, top, 4, 4, S[4]); rect(b, x + k, top + 4, 4, 1, S[1]); }
  chimney(P, x + 8, top - 60, 26, { smoke: 1 }); chimney(P, x + w - 26, top - 60, 26, {});
  roofEave(b, x - 9, top - 7, w + 18, 62, SL, { seed: 74, nogutter: 1 });
  dormer(P, x + 30, top - 14, { lit: 1 }); dormer(P, x + w - 58, top - 14, { lit: 0 });
  { const cx = x + (w >> 1), ry = top - 69; rect(b, cx - 11, ry - 22, 22, 24, W[1]); for (let k = -9; k < 9; k += 6) { rect(b, cx + k, ry - 20, 4, 18, SKY[1]); for (let j = 2; j < 18; j += 4) rect(b, cx + k, ry - 20 + j, 4, 1, W[2]); } rect(b, cx - 13, ry - 24, 26, 3, W[3]);
    b.ellipse(cx + 0.5, ry - 8, 4, 5, E.bronze[4]); rect(b, cx - 4, ry - 5, 9, 2, E.bronze[5]);
    for (let j = 0; j < 34; j++) { const hw = Math.round(14 * (1 - j / 34)) + 1; for (let k = -hw; k < hw; k++) b.px(cx + k, ry - 25 - j, idx(SL, k > hw * 0.3 ? 4 : k < -hw * 0.4 ? 2 : 3)); }
    rect(b, cx, ry - 70, 1, 12, IR[3]); b.blit(grid(['...kk.', 'k.kkky', 'kkkkk.', '.kkk..', '..k...'], { k: IR[4], y: E.gold[4] }), cx - 3, ry - 76); }
  // lanterns on the two middle piers
  wallLantern(P, x + aw + pier - 1, y0 - 54); wallLantern(P, x + 2 * (aw + pier) + pier + 9, y0 - 54);
}

function paintMarket(room) {
  const P = frame(room), y0 = P.FLY, b = P.back, t = P.tiles, f = P.front, TEAL = F.teal, RED = A.crimson;
  // ---- the street behind this one, seen in the gaps and over the low roofs
  backRow(P, 180, 250, { seed: 3, lo: 200, hi: 230 }); backRow(P, 620, 700, { seed: 5, lo: 190, hi: 240 }); backRow(P, 830, 945, { seed: 7, lo: 150, hi: 230, dark: 1 }); backRow(P, 1400, 1490, { seed: 9, lo: 170, hi: 240 }); backRow(P, 1650, 1710, { seed: 11, lo: 210, hi: 240 });
  alley(P, 188, 236, { h: 78 }); alley(P, 624, 690, { h: 90 }); alley(P, 834, 940, { h: 70 }); alley(P, 1414, 1480, { h: 84, gate: false }); alley(P, 1652, 1704, { h: 76 });
  // the lodge's end wall at the west door (he comes out of it): stone, then the jetty of the room he slept in
  coursed(b, 0, 0, 34, 18 * TILE + 2, S, { bh: 8, bw: 16, base: 3, seed: 2, gy: y0, arris: 1 }); for (let j = 0; j < 8; j++) rect(b, 0, 18 * TILE - 6 + j, 40, 1, W[j === 0 ? 4 : j === 7 ? 0 : 2]); rect(b, 34, 0, 2, 18 * TILE - 6, S[5]);
  // ---- the houses, west to east
  house(P, 40, 148, { g: 'sdl', up: ['LD.'], roof: 'eave', dorm: [[60, 1]], chim: [[18, 30, 1]], shut: TEAL, pipe: 143, cat: 1, moss: 1 });
  house(P, 240, 164, { g: 'lSd', up: ['DPx'], roof: 'gable', attic: 1, hue: F.cream, chim: [[128, 44, 0]], shut: RED, shop: 1 });
  house(P, 424, 204, { g: 'w.dw', up: ['D.CL'], roof: 'eave', dorm: [[30, 0], [140, 1]], chim: [[170, 34, 1]], shut: W, pipe: 2 });
  house(P, 694, 142, { g: 'c.d', up: ['LD', 'BC'], roof: 'gable', attic: 0, chim: [[10, 40, 1]], shut: TEAL, sh: 76 });
  house(P, 944, 118, { g: '.w', up: ['lS'], roof: 'gable', attic: 1, hue: F.cream, shut: RED, chim: [[86, 40, 0]] });
  guildhall(P, 1068, 192);
  house(P, 1276, 140, { g: '.wd', up: ['SL.'], roof: 'eave', dorm: [[52, 0]], chim: [[8, 30, 0]], hue: F.cream, shut: TEAL, pipe: 135 });
  house(P, 1484, 172, { g: 'd.S.', up: ['xCDL'], roof: 'gable', attic: 0, shut: W, chim: [[20, 46, 1]], shop: 2 });
  house(P, 1708, 146, { g: 'd.l', up: ['LD.', 'DPB'], roof: 'eave', chim: [[112, 32, 1]], shut: RED, sh: 76, cat: 2, lantern: 1 });
  house(P, 1866, 120, { g: 'wd', up: ['DL'], roof: 'eave', hue: F.cream, shut: TEAL, dorm: [[20, 1]] });
  washing(P, 190, 240, y0 - 168); washing(P, 632, 692, y0 - 190); washing(P, 1420, 1482, y0 - 176);
  hangSign(P, 38, y0 - 150, 'bell');
  crow(b, 500, y0 - 236); crow(b, 1330, y0 - 236, 1);
  // ---- the cloth merchant's balcony (a platform): brackets, a door onto it, bolts of cloth over the rail
  { const x0 = 33 * TILE, x1 = 39 * TILE, by = 17 * TILE; boards(P, 33, 38, 17); for (const bx of [x0 + 6, x1 - 10]) { brace(b, bx, by + 30, bx + (bx < x0 + 20 ? 14 : -14), by + 6, 4, 1); post(b, bx, by + 6, 4, 26, 1); }
    rail(P, x0, x1, by); for (const [k, R, hh] of [[14, RED, 20], [40, F.indigo, 16], [62, A.jade, 21]]) for (let j = 0; j < hh; j++) for (let i = 0; i < 16; i++) f.px(x0 + k + i, by - 24 + j, idx(R, j < 3 ? 4 : i === 0 ? 1 : i % 5 === 4 ? 2 : 3)); }
  // crates (solid) and the cart beside them (its bed a platform)
  for (const [cx, cy] of [[560, 0], [584, 0], [560, 16], [584, 16]]) crate(t, cx, y0 - cy, 24, 16, cx + cy);
  // the bed is exactly the platform and carries nothing above it; the merchant's cloth hangs over its near side, two
  // lengths folded over the rim (the fold lit along its top, its underside in shade), two folds down each, hanging
  // toward the axle behind the wheel, the hem uneven
  cart(t, 38 * TILE, y0, { w: 48, bed: 21 * TILE, flat: true, drape: (img, x, bed) => { for (const [k, R, cw, hh] of [[1, RED, 13, 18], [33, F.indigo, 12, 15]]) {
    const f1 = 3 + (k & 1), f2 = cw - 5;
    for (let j = 0; j < hh; j++) for (let i = 0; i < cw; i++) {
      const foot = hh - 1 - ((i * 7 + k) % 3 === 0 ? 1 : 0) - (i === f1 || i === f2 ? 0 : (i * 5 + k) % 4 === 0 ? 1 : 0); if (j > foot) continue;
      img.px(x + k + i, bed + j, idx(R, j === 0 ? 4 : j === 1 ? 3 : j === 2 ? 1 : j === foot ? 1 : i === 0 ? 1 : i === cw - 1 || i === f1 || i === f2 ? 2 : i === f1 + 1 || i === f2 + 1 ? 4 : 3)); } } } });
  // the guildhall's gallery (a platform of stone) and its balustrade; the tun stood before the arcade (solid)
  boards(P, 67, 78, 17, { stone: 1 }); balustrade(P, 67 * TILE - 2, 79 * TILE + 2, 17 * TILE);
  barrel(t, 70 * TILE + 2, y0, { w: 28, h: 32, tap: 1 });
  // ---- the stalls, each with its trader before it (src/town.js)
  const ST = [[13, RED, F.cream, 'blades', 'sword'], [29, F.indigo, E.gold, 'armour', 'shield'], [46, A.plum, F.cream, 'crystals', 'star'], [62, A.jade, F.cream, 'potions', 'potion'], [81, TEAL, F.ochre, 'gems', 'gem'], [97, H.leather, E.gold, 'curios', 'ring'], [111, RED, F.black, 'cards', 'dice']];
  // each awning throws its shade down the back of its stall
  for (const [tx, a, c, g, ic] of ST) { stall(P, tx * TILE + 8 - 32, { a, b: c, goods: GOODS[g], back: GOODS[g + 'Back'], icon: ic }); castShade(P, tx * TILE + 8 - 32, tx * TILE + 8 - 32 + 88, y0 - 90, 8); }
  // ---- the street's furniture
  notice(b, 46, y0);
  for (const x of [150, 412, 544, 826, 1420, 1690]) lamp(P, x);
  bench(b, 296, y0); sack(b, 364, y0); sack(b, 380, y0, F.ochre, { h: 15 });
  well(P, 856); barrel(b, 936, y0); bucket(b, 924, y0);
  tree(P, 1447, { h: 200 }); bench(b, 1462, y0, { w: 48 });
  barrel(b, 1636, y0); barrel(b, 1658, y0, { h: 24, w: 18 }); crate(b, 1622, y0 - 28, 20, 16, 4);
  pump(b, 1872, y0);
  // nothing shorter than a man stands nearer than him: what is on the cobbles is against the walls, behind him
  sack(b, 1180, y0, F.cream); sack(b, 1196, y0, F.ochre, { h: 15 }); crate(b, 1598, y0, 24, 18, 3);
  street(P, 0, P.W, { worn: (x) => ST.some(([tx]) => Math.abs(x - tx * TILE - 8) < 40), puddles: [[506, 26], [1291, 34]] });
  drain(P, 700); drain(P, 1380);
  return finish(P);
}

// ================================================================ the smithy
// Homunculus's house, the open-fronted workshop built against it (forge, bellows, anvil, trough, rack: where src/town.js
// SMITHY says his hands go), then the yard: the grindstone, the apprentice's bench, the yard gate, the fuel store.
function anvil(img, cx, y0, top) {   // "Patience": the face at his hip, the horn to the east, on an oak stump bound in iron
  // the stump: 24 px of end-grain oak, lit a step over the wall behind it, the moon on its top and east side, the forge on its west
  const st = top - 14, sx = cx - 13, sw = 24;
  for (let j = 0; j < st; j++) for (let k = 0; k < sw; k++) img.px(sx + k, y0 - st + j, j === 0 ? W[5] : j === 1 ? W[4] : k < 2 ? CL[4] : k >= sw - 3 ? W[4] : j === st - 1 ? W[1] : k % 6 === 5 ? W[2] : W[3]);
  for (let k = 0; k < sw; k++) { img.px(sx + k, y0 - st + 5, IR[k >= sw - 3 ? 5 : k < 2 ? 4 : 3]); img.px(sx + k, y0 - st + 6, IR[1]); }
  rect(img, sx - 1, y0 - 2, sw + 2, 2, W[1]);
  // the anvil: a moonlit face, the heel square to the west, the horn tapering east, a waist, a spread foot
  const yt = y0 - top, body = (k, hw) => (k < -hw + 2 ? CL[4] : k < -hw + 4 ? CL[3] : k >= hw - 3 ? IR[5] : IR[4]);
  for (let k = -17; k < 14; k++) for (let j = 0; j < 5; j++) img.px(cx + k, yt + j, j === 0 ? IR[5] : j === 1 ? A.silver[4] : k < -15 ? CL[4] : j === 4 ? IR[2] : IR[4]);
  for (let k = 0; k < 15; k++) { const hh = Math.max(2, 6 - Math.round(k * 0.3)); for (let j = 0; j < hh; j++) img.px(cx + 14 + k, yt + j, j === 0 ? IR[5] : j === 1 && hh > 2 ? A.silver[4] : j === hh - 1 ? IR[2] : IR[4]); }
  for (let j = 5; j < 14; j++) { const hw = j < 7 ? 10 - (j - 5) * 2 : j < 10 ? 6 : Math.min(12, 6 + (j - 9) * 2); for (let k = -hw; k < hw; k++) img.px(cx - 2 + k, yt + j, j === 13 ? IR[k >= hw - 3 ? 4 : 2] : j === 10 ? IR[5] : body(k, hw)); }
}
function forge(P, S0) {
  const b = P.back, y0 = P.FLY, cx = S0.coals[0], top = y0 + S0.coals[1] - 1, x0 = cx - 48, x1 = cx + 36, BR = E.hall, lip = y0 - 88, crown = y0 - 132;
  // a brick forge the size of a cottage chimney: the hearth table to his waist, two piers carrying the canopy over the
  // fire, the sooted back of the fireplace between them; the stack goes up through the roof
  coursed(b, x0, lip, x1 - x0, top - lip, BR, { bh: 6, bw: 12, base: 1, seed: 12, gy: y0 });                                   // the fire-back, black with soot
  for (const [px, pw] of [[x0, 11], [x1 - 11, 11]]) { coursed(b, px, lip, pw, top - lip, BR, { bh: 6, bw: 11, base: 3, seed: px, gy: y0, shade: (xx) => (xx === px ? -1 : xx === px + pw - 1 ? 1 : 0) }); }
  coursed(b, x0, top, x1 - x0, y0 - top, BR, { bh: 6, bw: 12, base: 3, seed: 11, gy: y0, shade: (xx, yy) => (xx < x0 + 3 ? -1 : 0) });
  for (let k = x0 - 3; k < x1 + 3; k++) for (let j = 0; j < 5; j++) b.px(k, top - 4 + j, S[j === 0 ? 6 : j === 4 ? 2 : (k - x0) % 22 === 21 ? 3 : 4]);   // the slab round the fire bed
  for (let yy = y0 - 22; yy < y0; yy++) for (let xx = cx - 18; xx < cx + 16; xx++) { const d = archD(xx, yy, cx - 1, y0, 26, 20, 0.55); if (d > 3) continue; b.px(xx, yy, d > 0 ? S[d > 2 ? 5 : 4] : yy > y0 - 5 ? F.black[2] : F.black[0]); }   // the ash arch
  // the fire bed: banked coals (the game makes them breathe)
  for (let k = -24; k < 24; k++) { const hh = 3 + Math.round(4 * Math.sin((k + 24) / 48 * Math.PI)) + ((k + 30) % 5 === 0 ? 1 : 0); for (let j = 0; j < hh; j++) b.px(cx + k, top - 4 - j, j === hh - 1 && (k + 30) % 4 < 2 && Math.abs(k) < 14 ? A.ember[2] : F.black[(k + j + 30) % 3 === 0 ? 3 : 2]); }
  // the canopy: a brick hood corbelled out over the piers, a moulded stone lip well over his head, an iron apron under it
  for (let yy = crown; yy < lip; yy++) { const tt = (yy - crown) / (lip - crown), l = Math.round(cx - 20 - tt * (cx - 20 - x0 + 4)), r = Math.round(cx + 16 + tt * (x1 + 4 - cx - 16)); for (let xx = l; xx < r; xx++) { const j = Math.floor((yy - crown) / 6), lx = (xx + (j & 1) * 6) % 12, u = (xx - l) / (r - l); b.px(xx, yy, idx(BR, (yy - crown) % 6 === 5 || lx === 11 ? 2 : 3 + (u > 0.8 ? 1 : 0) - (u < 0.08 ? 1 : 0))); } }
  for (let k = x0 - 6; k < x1 + 6; k++) for (let j = 0; j < 6; j++) b.px(k, lip - 2 + j, S[j === 0 ? 6 : j === 1 ? 5 : j === 5 ? 1 : (k - x0) % 26 === 25 ? 3 : 4]);
  for (let k = x0 + 11; k < x1 - 11; k++) for (let j = 0; j < 7; j++) { if (j > 4 && (k - x0) % 8 > 4) continue; b.px(k, lip + 4 + j, IR[j === 0 ? 1 : (k - x0) % 8 === 0 ? 1 : j === 6 ? 2 : 3]); }
  // tools at the hearth: a poker and a rake hung on its end, the tuyere where the bellows blow in
  for (const [k, L] of [[x1 + 4, 22], [x1 + 8, 18]]) { rect(b, k, top - 1, 1, L, IR[4]); rect(b, k - 1, top - 3, 3, 2, IR[3]); }
  rect(b, x0 - 7, y0 + S0.bellows[1] - 3, 9, 5, IR[2]); rect(b, x0 - 7, y0 + S0.bellows[1] - 3, 9, 1, IR[4]);
  glow(P, cx, top - 2, [[26, 2], [58, 1]], 0.95, P.lm, { fire: 1 }); lightRegion(P, cx - 40, y0, cx + 70, y0 + 3, (xx, yy) => (Math.abs(xx - cx - 14) < 50 - (yy - y0) * 9 ? 1 : 0), 2);
}
function grindstone(img, x, y0) {   // a sandstone wheel in an oak frame over its water box, a crank and a treadle
  for (const k of [0, 40]) { brace(img, x + k + (k ? 0 : 0), y0, x + (k ? 32 : 8), y0 - 34, 4, 2); } beam(img, x + 4, y0 - 36, 38, 4, 2); planks(img, x + 6, y0 - 16, 34, 10, W, 2, 34, false, 5); rect(img, x + 6, y0 - 16, 34, 1, W[4]); rect(img, x + 8, y0 - 15, 30, 2, E.water[2]);
  img.ellipse(x + 23, y0 - 36, 17, 17, (xx, yy, u, v) => { const d = Math.hypot(u, v); return d > 0.86 ? S[u - v > 0.3 ? 6 : 3] : d < 0.14 ? IR[4] : d < 0.22 ? IR[2] : (Math.round(d * 6) % 2 && u - v < 0.2) ? S[4] : S[u - v > 0.5 ? 6 : 5]; });
  rect(img, x + 39, y0 - 37, 9, 2, IR[3]); rect(img, x + 47, y0 - 37, 2, 10, IR[3]); rect(img, x + 45, y0 - 28, 7, 2, IR[4]); line(img, x + 44, y0 - 3, x + 62, y0 - 6, W[3], 2);
}
function toolRail(img, x, y, n, seed = 0) {   // an iron rail on the wall and what hangs from it: tongs, hammers, a rasp, shoes
  rect(img, x, y, n * 12 + 6, 2, IR[2]); rect(img, x, y, n * 12 + 6, 1, IR[4]);
  for (let i = 0; i < n; i++) { const cx = x + 8 + i * 12, k = (i + seed) % 4; rect(img, cx, y + 2, 1, 3, IR[3]);
    if (k === 0) { line(img, cx - 2, y + 5, cx + 1, y + 30, IR[3]); line(img, cx + 2, y + 5, cx - 1, y + 30, IR[2]); rect(img, cx - 1, y + 13, 3, 2, IR[4]); }
    else if (k === 1) { rect(img, cx - 1, y + 9, 2, 22, W[3]); rect(img, cx - 4, y + 5, 9, 5, IR[3]); rect(img, cx - 4, y + 5, 9, 1, IR[5]); }
    else if (k === 2) { rect(img, cx - 1, y + 5, 3, 20, IR[2]); rect(img, cx + 1, y + 5, 1, 20, IR[4]); rect(img, cx - 1, y + 25, 3, 6, W[3]); }
    else img.blit(grid(ICON.shoe.rows, ICON.shoe.pal), cx - 5, y + 5); }
}
// the workshop: an open shed against the house (forge, bellows, anvil, trough, rack where SMITHY says his hands go).
// Painted into the old monolithic room and, cut out on its own, into the kit room's set piece (forgeSet below).
function workshop(P, S0) {
  const y0 = P.FLY, b = P.back;
  // ---- the workshop: an open shed against the house. Its back wall first (stone below, boards above, in its own shade)
  const wx0 = 244, wx1 = 632, plate = y0 - 132;
  planks(b, wx0, plate, wx1 - wx0, 132 - 44, W, 1, 9, true, 41); coursed(b, wx0, y0 - 46, wx1 - wx0, 46, S, { bh: 8, bw: 16, base: 2, seed: 42, gy: y0 }); rect(b, wx0, y0 - 47, wx1 - wx0, 2, S[4]); rect(b, wx0, plate, wx1 - wx0, 6, W[0]);
  win(P, 492, y0 - 112, 26, 30, { lit: 0 });
  toolRail(b, 448, y0 - 100, 3, 0); toolRail(b, 536, y0 - 100, 6, 1);
  { const sx = 276; box(b, sx, y0 - 86, 44, 3, W, 2, { flat: 1 }); for (const [k, w2, h2, c] of [[2, 9, 10, IR[2]], [13, 7, 13, W[3]], [22, 10, 8, IR[3]], [34, 8, 11, CL[3]]]) { rect(b, sx + k, y0 - 86 - h2, w2, h2, c); rect(b, sx + k, y0 - 86 - h2, w2, 1, IR[4]); } rect(b, sx + 4, y0 - 83, 2, 6, IR[2]); rect(b, sx + 38, y0 - 83, 2, 6, IR[2]); }
  // the forge with its hood and breast, the bellows' trestle and the lever's post (the game moves bellows and lever)
  forge(P, S0);
  { const bx = S0.bellows[0], by = y0 + S0.bellows[1], lx = S0.lever[0]; for (const k of [bx - 26, bx - 6]) { post(b, k, by + 5, 4, -S0.bellows[1] - 5, 2); } beam(b, bx - 30, by + 4, 32, 3, 2); brace(b, bx - 24, y0 - 2, bx - 8, by + 8, 2, 1);
    post(b, lx - 3, y0 + S0.lever[1] - 6, 6, -S0.lever[1] + 6, 2); brace(b, lx - 16, y0 - 1, lx - 3, y0 - 30, 3, 1); rect(b, lx - 4, y0 + S0.lever[1] - 8, 8, 2, W[4]); rect(b, lx - 6, y0 - 4, 12, 4, S[3]); rect(b, lx - 6, y0 - 4, 12, 1, S[5]); }
  // the anvil, the quench trough (iron-bound oak, black water), the rack with a shelf of finished work
  anvil(b, S0.anvilTop[0], y0, -S0.anvilTop[1]);
  { const cx = S0.anvilTop[0]; bucket(b, cx - 34, y0); for (const [k, L] of [[-37, 20], [-34, 24], [-31, 18]]) { rect(b, cx + k, y0 - 11 - L, 1, L, IR[k === -34 ? 4 : 3]); } }
  { const wx = S0.water[0], wy = y0 + S0.water[1], x0 = wx - 24, w = 50; for (const k of [3, w - 8]) rect(b, x0 + k, y0 - 4, 5, 4, W[1]);
    planks(b, x0, wy - 3, w, y0 - 4 - wy + 3, W, 2, 50, false, 7); for (let k = 0; k < w; k++) { b.px(x0 + k, wy - 3, W[5]); b.px(x0 + k, wy - 2, W[3]); b.px(x0 + k, y0 - 5, W[0]); } for (const k of [0, w - 4]) rect(b, x0 + k, wy - 3, 4, y0 - 4 - wy + 3, W[k ? 4 : 1]); for (const k of [11, w - 13]) { rect(b, x0 + k, wy - 3, 2, y0 - 4 - wy + 3, IR[2]); b.px(x0 + k, wy - 3, IR[4]); }
    rect(b, x0 + 4, wy - 2, w - 8, 3, E.water[2]); rect(b, x0 + 4, wy - 2, w - 8, 1, E.water[3]); rect(b, x0 + 9, wy - 2, 12, 1, SKY[7]); rect(b, x0 + 30, wy - 1, 8, 1, E.water[3]); }
  { const hx = S0.hooks[0], hy = y0 + S0.hooks[1]; for (const k of [hx - 16, hx + 18]) post(b, k, hy - 16, 4, -S0.hooks[1] + 16, 2); beam(b, hx - 18, hy - 6, 42, 4, 2); for (let k = -10; k <= 14; k += 5) { rect(b, hx + k, hy - 2, 1, 3, IR[4]); }
    box(b, hx - 14, y0 - 18, 34, 3, W, 2, { flat: 1 }); for (let i = 0; i < 3; i++) { rect(b, hx - 11 + i * 10, y0 - 22, 8, 4, IR[3]); rect(b, hx - 11 + i * 10, y0 - 22, 8, 1, IR[5]); } brace(b, hx - 20, y0, hx - 16, y0 - 26, 2, 1); }
  // the shed's frame in front of its wall: three posts, their braces, the plate, and the roof over it; the stack above
  for (const px of [wx0 + 2, 438, wx1 - 8]) { post(b, px, plate + 6, 6, 132 - 6, 2); if (px > wx0 + 10) brace(b, px - 1, plate + 30, px - 22, plate + 6, 4, 2); if (px < wx1 - 20) brace(b, px + 6, plate + 30, px + 26, plate + 6, 4, 2); rect(b, px - 2, y0 - 6, 10, 6, S[4]); rect(b, px - 2, y0 - 6, 10, 1, S[6]); }
  beam(b, wx0 - 2, plate, wx1 - wx0 + 6, 7, 2);
  chimney(P, S0.coals[0] - 20, y0 - 162, 96, { w: 36, ramp: E.hall, base: 3, pots: 2, smoke: 1 });
  roofEave(b, wx0 - 4, plate, wx1 - wx0 + 12, 40, CL, { seed: 44, moss: 1 });
  wallLantern(P, 606, y0 - 78);
}
function paintSmithy(room) {
  const P = frame(room), y0 = P.FLY, b = P.back, t = P.tiles, f = P.front, S0 = SMITHY, OLV = F.olive;
  // ---- what stands behind the yard: the next street's houses, a lime over the wall
  backRow(P, 640, 1150, { seed: 21, lo: 120, hi: 210 }); tree(P, 912, { h: 210, ring: false });
  // ---- his house
  house(P, 20, 212, { g: 'ldw.', up: ['L.DB'], roof: 'eave', dorm: [[40, 0], [150, 1]], chim: [[14, 30, 1]], shut: OLV, cat: 1, lantern: 1, moss: 1 });
  hangSign(P, 240, y0 - 152, 'anvil');
  workshop(P, S0);
  // ---- the yard: its wall and gate
  lowWall(b, 632, 1150, y0, 62, { base: 2 });
  { const gx = 836, gw = 60, gh = 78; for (const px of [gx - 12, gx + gw]) { coursed(b, px, y0 - gh - 10, 12, gh + 10, S, { bh: 8, bw: 12, base: 3, seed: px, gy: y0, arris: 1 }); box(b, px - 2, y0 - gh - 14, 16, 4, S, 5, { flat: 1 }); for (let j = 0; j < 6; j++) rect(b, px + 6 - j, y0 - gh - 20 + j, j * 2, 1, S[5]); }
    door(P, gx, { kind: 'double', w: gw, h: gh - 6, frame: 'wood' }); }
  // the grindstone; the apprentice's corner: his bench and vice, a helm half made, a keg of nails, his stool
  lamp(P, 648); grindstone(b, 664, y0);
  // a pent roof on two posts over the apprentice's bench, boards behind it for his tools
  { const ax0 = 712, ax1 = 812, ry = y0 - 104; planks(b, ax0 + 4, ry, ax1 - ax0 - 8, 44, W, 1, 9, true, 46); for (const px of [ax0, ax1 - 6]) post(b, px, ry, 6, 104, 2); beam(b, ax0 - 2, ry - 2, ax1 - ax0 + 4, 5, 2); roofEave(b, ax0 - 6, ry - 2, ax1 - ax0 + 12, 22, CL, { seed: 45, nogutter: 1 }); toolRail(b, 728, ry + 8, 5, 2); }
  { const bx = 722; table(b, bx, y0, 74, 31); rect(b, bx + 6, y0 - 43, 8, 12, IR[2]); rect(b, bx + 4, y0 - 45, 12, 3, IR[4]); rect(b, bx + 14, y0 - 41, 7, 2, IR[3]); rect(b, bx + 8, y0 - 31, 3, 24, IR[2]);
    b.ellipse(bx + 40, y0 - 38, 8, 8, (xx, yy, u, v) => (v > 0.5 ? 0 : u - v > 0.7 ? A.silver[4] : u < -0.5 ? A.silver[1] : A.silver[2])); rect(b, bx + 32, y0 - 35, 16, 2, A.silver[1]); rect(b, bx + 54, y0 - 34, 14, 2, IR[4]); rect(b, bx + 52, y0 - 36, 4, 5, W[4]);
    rect(b, bx + 20, y0 - 12, 34, 2, W[2]); barrel(b, bx + 78, y0, { w: 16, h: 22 }); }
  stool(b, 860 - 96, y0 + 0, 17);
  // a cart wheel waiting for its tyre, the tyre, sacks of charcoal
  wheel(b, 924, y0 - 17, 17, { spokes: 10 }); b.ellipse(948, y0 - 14, 14, 14, (xx, yy, u, v) => { const d = Math.hypot(u, v); return d > 0.86 ? IR[u - v > 0.3 ? 5 : 3] : 0; });
  // ---- the fuel store: a roof on posts (a platform), stacked logs (a platform), the coal bunker (solid), the block and axe
  { const x0 = 60 * TILE, x1 = 71 * TILE, ry = 17 * TILE; for (const px of [x0 + 2, x1 - 8]) { post(b, px, ry + 6, 6, y0 - ry - 6, 2); brace(b, px + (px < x0 + 20 ? 6 : -1), ry + 30, px + (px < x0 + 20 ? 26 : -22), ry + 8, 4, 2); }
    planks(b, x0 + 8, ry + 6, x1 - x0 - 16, 30, W, 1, 10, true, 47); rect(b, x0 + 8, ry + 36, x1 - x0 - 16, 1, W[0]);
    boards(P, 60, 70, 17, { cap: CL });
    woodpile(b, 1078, y0, 54, 4); woodpile(t, 62 * TILE, y0, 32, 4, 7.4);
    for (let k = 0; k < 32; k++) for (let j = 0; j < 4; j++) t.px(62 * TILE + k, 21 * TILE + j, j === 0 ? W[4] : j === 3 ? BK[1] : W[3]);
    // the bunker: tarred boards, the coal heaped over its lip
    const cx0 = 64 * TILE, cw = 3 * TILE, ct = 21 * TILE; planks(t, cx0, ct + 6, cw, 26, W, 1, 8, false, 49); for (const k of [0, cw - 4, (cw >> 1) - 2]) post(t, cx0 + k, ct + 4, 4, 28, 2);
    for (let k = 0; k < cw; k++) for (let j = 0; j < 8; j++) { const lump = h2((cx0 + k) >> 2, j >> 1, 4); t.px(cx0 + k, ct + j, j === 0 ? F.black[(k >> 2) % 3 === 0 ? 4 : 3] : F.black[lump > 0.66 ? 3 : lump > 0.3 ? 2 : 1]); }
    // the chopping block, the axe in it
    planks(b, 968, y0 - 16, 20, 16, BK, 3, 5, true, 6); rect(b, 967, y0 - 17, 22, 2, W[4]); line(b, 980, y0 - 18, 996, y0 - 44, W[3], 2); rect(b, 974, y0 - 24, 9, 7, IR[3]); rect(b, 974, y0 - 24, 9, 1, IR[5]); }
  // ---- the street's end towards the cathedral: a house, a water butt under its pipe, a post to tie a horse
  house(P, 1156, 150, { g: 'dw', up: ['DL'], roof: 'gable', attic: 1, hue: F.cream, shut: A.crimson, pipe: 4, chim: [[100, 40, 0]] });
  barrel(b, 1162, y0, { h: 30, w: 20 }); lamp(P, 1144); hitch(b, 1128, y0);
  // a bucket by the shed's post (against the wall: nothing low stands nearer than him)
  bucket(b, 608, y0, { water: 1 });
  street(P, 0, P.W, { seed: 3, worn: (x) => x > 300 && x < 600 });
  ash(P, [[352, 16], [424, 22], [452, 12], [500, 18]]); drain(P, 770);
  return finish(P);
}

// ================================================================ the inn, the plaza of the two stones, the east gate
// the stable's horse, looking out over the half door: a head thirty px long, hung from a neck that comes up out of
// the dark of the box. Built as two tapered limbs (never a scaled bitmap), then the ears, the eye, the blaze, the cheek.
function horse(img, px, py, clipX) {   // (px, py) is the poll, between the ears; he looks west
  const limb = (ax, ay, bx, by, ra, rb, tone) => { const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy, R = Math.max(ra, rb) + 1;
    for (let y = Math.min(ay, by) - R; y <= Math.max(ay, by) + R; y++) for (let x = Math.min(ax, bx) - R; x <= Math.max(ax, bx) + R; x++) { if (x >= clipX) continue; const t = clamp(((x - ax) * dx + (y - ay) * dy) / L2, 0, 1), cx = ax + dx * t, cy = ay + dy * t, r = ra + (rb - ra) * t, d = Math.hypot(x - cx, y - cy); if (d > r) continue; const c = tone(t, (y - cy) / r, (x - cx) / r, d / r); if (c) img.px(x, y, c); } };
  // the neck: from the poll back and down into the box, falling into shadow as it goes; a dark mane along its crest
  limb(px + 2, py + 6, px + 26, py + 30, 9, 15, (t, v, u) => (v - u < -0.95 ? F.black[2] : t > 0.75 ? CL[1] : t > 0.45 ? CL[2] : v - u < -0.4 ? CL[4] : CL[3]));
  // the head: poll to muzzle, down and forward over the door; the moon along the nose, shade under the jaw
  limb(px - 2, py + 6, px - 20, py + 28, 8, 5, (t, v, u, d) => (u + v > 0.75 ? CL[2] : u - v > 0.55 ? CL[5] : CL[4]));
  // the cheek: the round of the jaw, a lit plane; the muzzle, darker and soft; the blaze down the nose
  img.ellipse(px + 1, py + 10, 6, 6, (xx, yy, u, v) => (u + v > 0.9 ? CL[3] : CL[5]));
  img.ellipse(px - 21, py + 29, 5, 4, (xx, yy, u, v) => (v > 0.4 ? F.black[2] : F.black[3])); rect(img, px - 23, py + 28, 2, 2, F.black[0]);
  for (let i = 0; i < 12; i++) rect(img, px - 6 - i, py + 6 + Math.round(i * 1.2), 3, 2, F.cream[4]);
  rect(img, px - 6, py + 11, 3, 3, F.black[0]); rect(img, px - 6, py + 11, 1, 1, CL[5]);
  // the ears, pricked: the near one lit, the far one behind it
  for (let j = 0; j < 8; j++) { const hw = Math.ceil((j + 1) / 3); rect(img, px + 3 - hw, py - 8 + j, hw * 2, 1, CL[2]); rect(img, px - 3 - hw, py - 7 + j, hw * 2, 1, CL[4]); img.px(px - 3 + hw - 1, py - 7 + j, CL[5]); }
  // the halter
  line(img, px - 13, py + 12, px - 7, py + 24, H.leather[3], 2); line(img, px - 2, py + 2, px + 6, py + 16, H.leather[3], 2);
}
function stable(P, x, w) {   // a horse box and a hay bay under a loft; its roof is a platform (src/town.js)
  const b = P.back, y0 = P.FLY, ry = 17 * TILE, mid = x + (w >> 1);
  rect(b, x, ry + 6, w, y0 - ry - 6, F.black[0]); planks(b, x, ry + 6, w, 22, W, 1, 8, true, 81); rect(b, x, ry + 27, w, 2, W[0]);
  // the hay bay (west): hay to the rafters, a fork stood in it; the horse box (east): a half door, the horse looking out
  for (let j = 0; j < 58; j++) { const hw = Math.round((mid - x - 6) * (0.55 + 0.45 * Math.sqrt(j / 58))); for (let k = 0; k < hw; k++) b.px(x + 5 + k, y0 - 58 + j, idx(F.ochre, ((k + j * 2) % 9) < 2 && j % 3 ? 1 : k > hw - 4 || j < 3 ? 3 : 2)); }
  line(b, mid - 8, y0 - 6, mid - 16, y0 - 70, W[3], 2); for (const k of [-19, -16, -13]) rect(b, mid + k, y0 - 80, 1, 11, IR[4]); rect(b, mid - 19, y0 - 70, 7, 1, IR[3]);
  planks(b, mid + 4, y0 - 43, x + w - mid - 9, 43, W, 2, 7, true, 82); beam(b, mid + 4, y0 - 45, x + w - mid - 9, 4, 3); brace(b, mid + 5, y0 - 4, x + w - 8, y0 - 38, 3, 2); rect(b, mid + 6, y0 - 26, 3, 6, IR[3]);
  horse(b, mid + 30, y0 - 58, x + w - 5);
  for (const px of [x, mid - 2, x + w - 5]) post(b, px, ry + 6, 5, y0 - ry - 6, 2); beam(b, x, ry + 28, w, 4, 2);
  // the loft door and its hoist beam; the roof's edge (the boards themselves are the platform)
  rect(b, mid - 9, ry + 8, 18, 18, W[0]); planks(b, mid - 8, ry + 9, 16, 17, W, 2, 5, true, 83); rect(b, mid - 8, ry + 14, 16, 1, IR[2]);
  boards(P, 19, 25, 17, { cap: CL });
}
// the town cross on its steps, the bell carved on its plinth, stood between the two stones
function bellMonument(P, cx) {
  const b = P.back, y0 = P.FLY;
  // the steps laid as the walls are (stones, joints, arrises, recorded as stone), their treads' nosing lit and worn in
  // dips where feet go, their east ends lit; the cap in three stones
  for (let i = 0; i < 2; i++) { const w = 64 - i * 12, sx = cx - w / 2, sy = y0 - 7 * (i + 1);
    dressed(b, sx, sy, w, 7, S, { bh: 7, bw: 16, base: 4, seed: 93 + i, gy: sy + 7 });
    for (let k = 0; k < w; k++) b.px(sx + k, sy, S[h2(k >> 2, i, 94) > 0.82 ? 5 : 6]); for (let j = 1; j < 7; j++) b.px(sx + w - 1, sy + j, S[5]); }
  dressed(b, cx - 18, y0 - 54, 36, 40, S, { bh: 10, bw: 18, base: 4, seed: 91, gy: y0 }); for (let k = -21; k < 21; k++) for (let j = 0; j < 5; j++) b.px(cx + k, y0 - 58 + j, S[j === 0 ? (k === -21 || k === 6 ? 5 : 7) : j === 4 ? 2 : (k + 21) % 14 === 13 ? 3 : k === 20 ? 6 : 5]);
  rect(b, cx - 10, y0 - 46, 20, 22, S[2]); rect(b, cx - 10, y0 - 46, 20, 1, S[1]); bellDevice(b, cx, y0 - 41, E.gold, 3);
  // the cross: an eight-sided shaft with a knop, a gabled head with a niche on each face, a finial
  for (let yy = y0 - 126; yy < y0 - 58; yy++) for (let k = -4; k < 4; k++) b.px(cx + k, yy, S[k < -2 ? 3 : k > 1 ? 6 : (yy - y0 + 126) % 22 === 21 ? 3 : 5]);
  for (const [yy, hw] of [[y0 - 62, 6], [y0 - 96, 6], [y0 - 128, 7]]) for (let j = 0; j < 4; j++) for (let k = -hw; k < hw; k++) b.px(cx + k, yy + j, S[j === 0 ? 7 : j === 3 ? 2 : k > hw - 3 ? 6 : 4]);
  for (let j = 0; j < 22; j++) for (let k = -9; k < 9; k++) b.px(cx + k, y0 - 150 + j, S[k < -7 ? 3 : k > 6 ? 6 : 5]); for (let j = 0; j < 10; j++) { const hw = j + 1; for (let k = -hw; k < hw; k++) b.px(cx + k, y0 - 160 + j, S[k > 0 ? 6 : 4]); }
  for (let j = 0; j < 14; j++) for (let k = -4; k < 4; k++) { if (j < 4 && Math.abs(k + 0.5) > j + 0.6) continue; b.px(cx + k, y0 - 146 + j, S[1]); } rect(b, cx - 1, y0 - 142, 2, 8, S[5]); rect(b, cx - 3, y0 - 140, 6, 2, S[5]);
  rect(b, cx - 1, y0 - 172, 2, 12, S[6]); rect(b, cx - 4, y0 - 168, 8, 2, S[6]); rect(b, cx - 4, y0 - 167, 8, 1, S[3]);
}
function paintInn(room) {
  const P = frame(room), y0 = P.FLY, b = P.back, t = P.tiles, f = P.front, gx = 66 * TILE, pt = 16 * TILE;
  // ---- behind everything: the next street, seen between the houses
  backRow(P, 290, 640, { seed: 31, lo: 150, hi: 230 }); backRow(P, 760, 900, { seed: 33, lo: 180, hi: 240 });
  // ---- the Tolling Bell: three storeys, the door under its lantern, every window lit
  house(P, 24, 276, { g: 'llaSl', up: ['LDCLl', 'DLPDL'], roof: 'eave', dorm: [[40, 1], [130, 0], [214, 1]], chim: [[30, 34, 1], [226, 34, 1]], shut: F.teal, lantern: 1, cat: 2, moss: 1, pipe: 270, sh: 76, shop: 3 });
  // its sign on a post in the street: a gilded bell, hung clear of any head
  { const px = 240; post(b, px - 3, y0 - 146, 6, 146, 2); rect(b, px - 5, y0 - 8, 10, 8, S[4]); rect(b, px - 5, y0 - 8, 10, 1, S[6]); rect(b, px - 4, y0 - 149, 8, 3, W[4]); hangSign(P, px + 3, y0 - 138, 'bell', { field: F.indigo[1] }); }
  bench(b, 34, y0, { w: 44 }); mountingBlock(b, 92, y0); barrel(b, 262, y0, { tap: 1 }); barrel(b, 284, y0, { h: 24, w: 18 });
  // ---- the stable beside it; hay bales (solid) to climb by
  stable(P, 308, 100);
  for (const [bx, by] of [[304, 0], [304, 16]]) bale(t, bx, y0 - by, 32, 16);
  // ---- Malakor's wagon; he stands at its tail
  wagon(P, 458);
  // ---- the houses behind the plaza, an alley between them
  alley(P, 596, 640, { h: 80 }); alley(P, 770, 800, { h: 88, gate: false });
  house(P, 636, 136, { g: 'w.d', up: ['LDx'], roof: 'gable', attic: 1, hue: F.cream, shut: A.crimson, chim: [[104, 42, 1]] });
  washing(P, 600, 640, y0 - 170);
  // ---- the town wall: a stair turret, the curtain with its walk and merlons, then the gatehouse
  const wt = y0 - 196;
  coursed(b, 800, wt, gx - 800, 196, S, { bh: 9, bw: 20, base: 2, seed: 34, gy: y0, arris: 1 });
  for (let k = 800; k < gx; k++) for (let j = 0; j < 5; j++) b.px(k, wt - 5 + j, S[j === 0 ? 6 : j === 4 ? 1 : 4]);                                // the walk's string
  for (let k = 802; k < gx; k += 26) { coursed(b, k, wt - 25, 15, 20, S, { bh: 7, bw: 9, base: 3, seed: k, gy: wt }); rect(b, k - 1, wt - 27, 17, 2, S[6]); }   // merlons
  for (let k = 812; k < gx - 10; k += 22) { rect(b, k, wt + 4, 5, 9, S[3]); rect(b, k + 4, wt + 4, 1, 8, S[5]); rect(b, k, wt + 12, 5, 1, S[1]); }           // corbels under the walk
  for (const lx of [940, 1010]) { rect(b, lx, wt + 60, 3, 22, S[0]); rect(b, lx - 3, wt + 69, 9, 3, S[0]); rect(b, lx + 3, wt + 60, 1, 22, S[4]); }           // loops
  for (let k = 800; k < gx; k++) for (let j = 0; j < 14; j++) b.px(k, y0 - 14 + j, S[j === 0 ? 5 : j === 13 ? 1 : (k % 28) === 27 ? 2 : j < 2 ? 4 : 3]);     // the batter at its foot
  // the stair turret: a drum against the wall, a door at its foot, a slit, a cap of slates
  { const tx = 808, tw = 56, tt = wt - 54; P.planes.push([tx, tt - 48, tx + tw, y0]); for (let yy = tt; yy < y0; yy++) for (let k = 0; k < tw; k++) { const u = (k + 0.5) / tw, c = Math.floor((yy - tt) / 9), a = Math.asin(u * 2 - 1) / Math.PI + 0.5, st = Math.floor(a * 7 + (c & 1) * 0.5), nx = Math.floor((Math.asin(Math.min(1, ((k + 1.5) / tw) * 2 - 1)) / Math.PI + 0.5) * 7 + (c & 1) * 0.5); b.px(tx + k, yy, idx(S, (nx !== st || (yy - tt) % 9 === 8 ? 2 : 3 + (h2(st, c, 37) > 0.8 ? 1 : 0)) + cylTone(u) * 0.6)); }
    for (let k = -3; k < tw + 3; k++) for (let j = 0; j < 4; j++) b.px(tx + k, tt - 4 + j, S[j === 0 ? 6 : j === 3 ? 2 : 4 + (k > tw * 0.6 ? 1 : 0)]);
    for (let j = 0; j < 44; j++) { const hw = Math.round((tw / 2 + 5) * ((j + 1) / 44)); for (let k = -hw; k < hw; k++) b.px(tx + tw / 2 + k, tt - 48 + j, idx(SL, j % 6 === 5 ? 1 : k > hw * 0.35 ? 4 : k < -hw * 0.45 ? 2 : 3)); } rect(b, tx + tw / 2 - 1, tt - 56, 2, 9, IR[4]);
    door(P, tx + 12, { kind: 'arch', w: 30, h: 70, grille: 2 }); for (const yy of [wt + 30, wt - 30]) { rect(b, tx + 34, yy, 3, 16, S[0]); rect(b, tx + 37, yy, 1, 16, S[5]); }
    win(P, tx + 20, wt - 4, 12, 16, { lit: 1, stone: 1, leads: false }); }
  // a brazier burning on the walk, the watch's spears beside it; the castle's bell on a banner down the wall
  { const bx = 980; rect(b, bx - 1, wt - 22, 2, 17, IR[2]); for (let j = 0; j < 7; j++) rect(b, bx - 6 + (j >> 1), wt - 29 + j, 12 - (j >> 1) * 2, 1, IR[j === 0 ? 4 : 2]); rect(b, bx - 4, wt - 31, 8, 2, A.ember[3]); P.lights.push({ x: bx, y: wt - 44 }); glow(P, bx, wt - 32, [[10, 2], [26, 1]], 1, P.lm, { fire: 1 });
    for (const k of [18, 23]) { rect(b, bx + k, wt - 52, 1, 47, W[3]); rect(b, bx + k - 1, wt - 58, 3, 6, A.silver[3]); b.px(bx + k, wt - 60, A.silver[4]); } }
  for (let j = 0; j < 58; j++) for (let k = 0; k < 18; k++) { const notch = j > 49 ? (j - 49) * 1.1 : 0; if (notch && Math.abs(k - 8.5) < notch) continue; b.px(900 + k, wt + 24 + j, k === 1 || k === 16 ? E.gold[3] : idx(A.crimson, 2 + [0, 0, 1, 1, 0, 0, -1, 0, 1, 0, 0, 1, 1, 0, -1, 0, 1, 1][k] * 0.6 - (j < 3 ? 1 : 0))); } rect(b, 898, wt + 22, 22, 2, E.gold[4]); bellDevice(b, 909, wt + 38, E.gold, 3);
  // ---- the gatehouse (solid over the passage): big stones, quoins up its town corner, strings, loops, a lit guardroom
  dressed(t, gx, 0, P.W - gx, pt, S, { bh: 14, bw: 30, base: 3, seed: 32, gy: pt, shade: (xx, yy) => (yy > pt - 10 ? -1 : 0) });
  for (let yy = 0; yy < pt; yy++) { const j = Math.floor((pt - yy) / 14), ly = (pt - yy) % 14, qw = j % 2 ? 12 : 20; for (let k = 0; k < qw; k++) t.px(gx + k, yy, S[k === 0 ? 6 : ly === 0 || k === qw - 1 ? 2 : ly === 13 ? 6 : j % 2 ? 4 : 5]); }
  for (const sy of [58, 150]) for (let k = gx - 3; k < P.W; k++) for (let j = 0; j < 5; j++) t.px(k, sy + j, S[j === 0 ? 7 : j === 1 ? 5 : j === 4 ? 1 : 4]);
  for (const [lx, ly] of [[gx + 60, 84], [gx + 170, 84]]) { rect(t, lx, ly, 4, 34, S[0]); rect(t, lx - 5, ly + 14, 14, 4, S[0]); rect(t, lx + 4, ly, 1, 34, S[5]); rect(t, lx - 5, ly + 18, 14, 1, S[5]); }
  win(P, gx + 104, 78, 22, 40, { img: t, lit: 1, stone: 1, arch: 1, sil: 2 });
  for (const bx of [gx + 40, gx + 150]) { for (let j = 0; j < 62; j++) for (let k = 0; k < 20; k++) { const notch = j > 52 ? (j - 52) * 1.1 : 0; if (notch && Math.abs(k - 9.5) < notch) continue; t.px(bx + k, 166 + j, k === 1 || k === 18 ? E.gold[3] : idx(A.crimson, 2 + [0, 0, 1, 1, 0, 0, -1, 0, 1, 0, 0, 1, 1, 0, -1, 0, 1, 1, 0, 0][k] * 0.6 - (j < 3 ? 1 : 0))); } rect(t, bx - 2, 164, 24, 2, E.gold[4]); bellDevice(t, bx + 10, 182, E.gold, 3); }
  // the machicolated head over the gate arch on the town side: corbels out over the street, well above him
  for (let j = 0; j < 16; j++) { const out = j < 8 ? 12 : 12 - Math.ceil((j - 7) * 1.3); for (let i = 1; i <= out; i++) t.px(gx - i, 26 + j, S[j === 0 ? 7 : j === 7 ? 2 : j < 8 ? (i === out ? 3 : 4) : ((j - 8) % 4 === 3 ? 2 : i === out ? 3 : 4)]); } for (let yy = 0; yy < 26; yy++) for (let i = 1; i <= 12; i++) t.px(gx - i, yy, S[i === 12 ? 3 : yy % 14 === 13 ? 2 : 4]);
  // ---- the passage under it: the far wall in shadow, piers and the springers of the vault's ribs, a guardroom door, loops
  coursed(b, gx, pt, P.W - gx, y0 - pt, S, { bh: 9, bw: 20, base: 2, seed: 35, gy: y0 });
  for (let k = gx; k < P.W; k++) for (let j = 0; j < 12; j++) b.px(k, y0 - 12 + j, S[j === 0 ? 4 : j === 11 ? 1 : k % 30 === 29 ? 1 : 3]);
  for (const px of [gx + 30, gx + 104, gx + 178]) { for (let yy = pt; yy < y0; yy++) for (let i = 0; i < 12; i++) b.px(px + i, yy, S[(yy < pt + 9 ? 5 : 4) + (i < 2 ? -2 : i > 9 ? 1 : 0) - (yy === pt + 9 || (yy - pt) % 26 === 25 ? 2 : 0)]); for (let j = 0; j < 14; j++) for (const s of [-1, 1]) for (let i = 0; i < 14 - j; i++) b.px(s < 0 ? px - 1 - i : px + 12 + i, pt + j, S[j === 0 ? 3 : i === 13 - j ? 1 : s > 0 ? 3 : 2]); rect(b, px - 2, y0 - 12, 16, 12, S[4]); rect(b, px - 2, y0 - 12, 16, 1, S[6]); }
  door(P, gx + 128, { kind: 'arch', w: 32, h: 70, grille: 2 });
  for (const lx of [gx + 72, gx + 212]) { rect(b, lx, pt + 34, 3, 24, S[0]); rect(b, lx - 3, pt + 44, 9, 3, S[0]); rect(b, lx + 3, pt + 34, 1, 24, S[4]); }
  P.lm.region(gx + 12, pt, P.W - 1, y0 - 1, () => -1);
  wallLantern(P, gx + 94, pt + 44);
  // the vault's soffit: a moulded edge, the murder holes; and the portcullis, raised in its slot, its points over his head
  for (let k = gx + 12; k < P.W; k++) { t.px(k, pt - 1, S[0]); t.px(k, pt - 2, S[1]); t.px(k, pt - 3, k % 8 < 4 ? S[4] : S[2]); const m = (k - gx - 60) % 56; if (k > gx + 60 && k < P.W - 50 && m < 8) for (let j = 1; j <= 5; j++) t.px(k, pt - j, m === 7 ? S[4] : S[0]); }
  { const x0 = gx + 16, top = pt - 62, bot = pt + 10, BX = [0, 7, 14, 21], RY = [top + 8, top + 22, top + 36, top + 50, pt + 3];
    for (let yy = top - 4; yy < pt; yy++) for (let k = x0 - 3; k < x0 + 27; k++) t.px(k, yy, yy < top - 2 ? S[1] : k === x0 - 3 ? S[6] : k === x0 + 26 ? S[2] : S[0]);                    // the slot cut up through the gatehouse
    for (const yy of RY) for (let k = x0; k < x0 + 24; k++) { const d = yy < pt ? 2 : 1; t.px(k, yy, IR[5 - d]); t.px(k, yy + 1, IR[3 - d]); t.px(k, yy + 2, IR[0]); }
    for (const bx of BX) { const xx = x0 + bx; for (let yy = top; yy < bot; yy++) { const d = yy < pt ? 2 : 1; t.px(xx, yy, IR[5 - d]); t.px(xx + 1, yy, IR[3 - d]); t.px(xx + 2, yy, IR[0]); } for (const yy of RY) t.px(xx + 1, yy + 1, IR[5]);
      ['abc', 'abc', 'ab.', 'ab.', '.b.', '.a.'].forEach((row, j) => { for (let i = 0; i < 3; i++) if (row[i] !== '.') t.px(xx + i, bot + j, IR[{ a: 5, b: 3, c: 0 }[row[i]]]); }); }
    for (const cx of [x0 + 3, x0 + 19]) for (let yy = top - 30; yy < top; yy++) { t.px(cx, yy, IR[yy % 4 < 2 ? 4 : 2]); t.px(cx + 1, yy, IR[yy % 4 < 2 ? 2 : 1]); } rect(t, x0 - 2, top - 36, 28, 7, S[0]); rect(t, x0 - 2, top - 29, 28, 1, S[6]); }
  // the outer door's frame at the passage's east end (the oak leaf is the game's: src/doors.js)
  { const hx = 80 * TILE - 30; for (let yy = pt; yy < y0; yy++) for (let i = 0; i < 6; i++) b.px(hx - 6 + i, yy, S[i === 0 ? 5 : i === 5 ? 1 : 3 - ((yy - pt) % 14 === 13 ? 1 : 0)]); rect(b, hx, pt, 30, y0 - pt, SKY[1]); rect(b, hx - 8, pt, 38, 6, S[4]); rect(b, hx - 8, pt + 5, 38, 1, S[1]); }
  // the near jamb of the gateway and the haunch of its arch, on the front layer: he passes behind them, under the grate
  for (let yy = pt; yy < y0; yy++) for (let i = 0; i < 12; i++) f.px(gx + i, yy, S[i === 0 ? 7 : i === 11 ? 2 : (yy - pt) % 14 === 13 ? 3 : i < 3 ? 6 : 5]);
  for (let j = 0; j < 14; j++) for (let i = 0; i < 14 - j; i++) f.px(gx + 12 + i, pt + j, S[j === 0 ? 3 : i === 13 - j ? 2 : 4]);
  for (let i = -2; i < 14; i++) { f.px(gx + i, y0 - 1, S[3]); f.px(gx + i, y0 - 2, S[6]); f.px(gx + i, y0 - 3, S[7]); }
  dressed(f, P.W - 6, pt, 6, y0 - pt, S, { bh: 14, bw: 20, base: 5, seed: 2, gy: y0 }); for (let yy = pt; yy < y0; yy++) f.px(P.W - 6, yy, S[7]);
  // ---- the plaza of the two stones: a curved bench wall behind them, the bell between, lamps, a sentry's things
  lowWall(b, 644, 700, y0, 26, { base: 3 }); lowWall(b, 790, 860, y0, 26, { base: 3 });
  bellMonument(P, 744);
  for (const x of [14, 620, 880, 1040]) lamp(P, x);
  glow(P, 41 * TILE + 8, y0 - 26, [[28, 1]], 0.7); glow(P, 51 * TILE + 8, y0 - 34, [[32, 1]], 0.8, P.lm, { cold: 1 });   // the rest stone's and the warp stone's own light
  // Jory's corner by the gate: his ladder against the wall, the oil can, a sentry box
  ladder(b, 1000, y0, 1018, y0 - 96); bucket(b, 1030, y0);
  { const sx = 926; planks(b, sx, y0 - 84, 34, 84, W, 2, 7, true, 85); rect(b, sx + 5, y0 - 70, 24, 70, F.black[0]); post(b, sx, y0 - 84, 4, 84, 2); post(b, sx + 30, y0 - 84, 4, 84, 3); for (let j = 0; j < 14; j++) { const hw = Math.round(6 + j * 1.2); for (let k = -hw; k < hw; k++) b.px(sx + 17 + k, y0 - 98 + j, idx(SL, j === 13 ? 1 : k > 0 ? 3 : 2)); } }
  // a cask and a sack against the inn's wall, a crate by the alley (nothing low stands nearer than him)
  barrel(b, 124, y0, { h: 26 }); sack(b, 148, y0, F.cream); crate(b, 572, y0, 22, 18, 5);
  street(P, 0, P.W, { seed: 5, worn: (x) => x > 640 && x < 870, puddles: [[214, 22], [1058, 30]] });
  drain(P, 590); straw(P, 296, 424, 3); flags(P, 136, 184);
  return finish(P);
}

// ================================================================ where he wakes: the Tolling Bell's great chamber
// A gentleman's rooms. The bedchamber on the gallery, the stair down to his study: damask over a bog-oak wainscot
// between wall posts and arch braces, stone windows on the town, the chimney breast and its chimneypiece, his books,
// his writing table. The pieces are in tools/art/bm_chamber.mjs; they are set out, lit and shaded here.
function paintLodge(room) {
  const P = frame(room), y0 = P.FLY, b = P.back, t = P.tiles, f = P.front, gy = 12 * TILE, Wd = P.W, IN = F.indigo, BZ = E.bronze, CR = A.crimson;
  const shade = (x0, ya, x1, yb, d = -1) => P.lm.region(x0, ya, x1, yb, () => d);
  const POSTS = [274, 454, 614], BAYS = [[116, 274], [284, 454], [464, 614]], BR = { dx: 42, dy: 52, y: 98 };
  // ---- the back wall. Over the gallery's line: damask hangings, a width cut to each bay. Under it, in the stair
  // hall: bog oak, a carved band, a tier of fielded panels, a dado of linenfold. Wall posts carry arch braces.
  rect(b, 0, 46, Wd, gy - 46, W[0]); cornice(b, 0, 32, Wd);
  for (const [a, e] of BAYS) damask(P, b, a, 46, e, a < 200 ? gy - 8 : gy, (a + e) / 2 + (a < 200 ? 27 : 0));
  for (const [a, e] of BAYS.slice(1)) { lozengeBand(b, a, gy + 7, e - a, 2, BK); panelRow(b, a, gy + 16, e - a, 74, { pw: 30, i: 2, R: BK }); moulding(b, a, gy + 90, e - a, 6, 3, BK); panelRow(b, a, gy + 96, e - a, 70, { pw: 21, kind: 'linen', i: 2, R: BK }); moulding(b, a, y0 - 10, e - a, 10, 3, BK); }
  moulding(b, 274, gy, Wd - 274, 7, 3); moulding(b, 116, gy - 8, 158, 8, 2);
  rect(b, 0, gy + 7, 274, y0 - gy - 7, W[0]);                                                // under the gallery, behind the books
  // ---- the windows, both on the one town: the bedchamber's two lights with the moon in them; the stair hall's
  // three and a transom, the cathedral's scaffolded tower over the roofs, the houses across the street below
  const town = townView({ sky: 146, moon: [235, 100], tower: 534, clouds: [[200, 96, 18], [222, 108, 16], [226, 86, 12], [202, 122, 18], [514, 92, 18], [550, 104, 14], [512, 118, 14]], lit: [[517, 192], [556, 170], [530, 214]] });
  pole(b, 174, 270, 48); gothicWindow(P, b, 222, 150, town, { lights: 2, lw: 22, h: 90 });
  curtain(b, 177, 51, gy - 8, 15, -1, gy - 62, IN); curtain(b, 252, 51, gy - 8, 15, 1, gy - 62, IN);
  gothicWindow(P, b, 539, 236, town, { lights: 3, lw: 16, h: 166, transoms: [62] });
  // the moon through them, cold and hard: down the wall and over the boards from the bedchamber's lights, raking the
  // wainscot to the floor from the hall's (each light its own bar, the mullions' shade between)
  const moon = () => { const L = P.lm; L.keep ||= new Uint8Array(L.w * L.h);
    const bar = (xa, xb, ya, yb, sill) => { for (let y = ya; y <= yb; y++) { const sh = Math.round((y - sill) * 0.5); for (let x = xa - sh; x < xb - sh; x++) { if (x < 17) continue; L.add(x, y, y === gy || y === y0 || y === gy + 1 || y === y0 + 1 ? 2 : 1); L.keep[y * L.w + x] = 1; } } };
    for (const [xa, xb] of [[198, 220], [224, 246]]) bar(xa, xb, 160, gy + 2, 150);
    for (const [xa, xb] of [[511, 527], [531, 547], [551, 567]]) bar(xa, xb, 250, y0 + 2, 236); };
  // ---- the wall posts and their braces (proud of everything hung on the wall between them)
  for (const px of POSTS.slice(0, 2)) wallPost(b, px, 46, 10, y0 - 46, { caps: [BR.y] });
  wallPost(b, 614, 46, 10, 18 * TILE - 60, { caps: [BR.y], noplinth: 1 }); cobweb(b, 613, 47, -1);
  archBrace(b, 284, BR.y, BR.dx, BR.dy); archBrace(b, 454, BR.y, -BR.dx, BR.dy); archBrace(b, 464, BR.y, 40, BR.dy); archBrace(b, 614, BR.y, -40, BR.dy);
  // ---- the stair hall's wall: the corona on its chain, Castle Velscour in oils between two sconces
  corona(P, 369, 46, 8); castleView(b, 328, 116, 82, 54); sconce(P, 308, 152); sconce(P, 430, 152);
  // ---- the chimney breast up the west end, one warm stone from the hearth to the ceiling (narrower over the
  // gallery, where the flue has gathered); the chimneypiece at its foot, his forebear in oils over the shelf
  { const cx0 = 24, cw = 92, hx = cx0 + cw / 2; P.planes.push([cx0, 32, cx0 + cw, y0]);
    rect(b, 16, 46, 14, y0 - 46, W[0]);                                                      // the breast's shade on the wall west of it
    dressed(b, cx0 + 6, 46, cw - 12, gy - 46, S, { bh: 14, bw: 26, base: 3, seed: 61, gy, vary: 0 }); rect(b, cx0 + cw - 7, 46, 1, gy - 46, S[5]); rect(b, cx0 + 6, 46, 1, gy - 46, S[1]);
    dressed(b, cx0, gy + 7, cw, y0 - 58 - gy - 7, S, { bh: 14, bw: 26, base: 3, seed: 62, gy: y0 - 58, vary: 0 }); rect(b, cx0 + cw - 1, gy + 7, 1, y0 - 65 - gy, S[5]); rect(b, cx0, gy + 7, 1, y0 - 65 - gy, S[1]);
    chimneypiece(P, cx0, cw, y0); portrait(b, hx - 23, gy + 30, 46, 58); shade(hx - 27, gy + 34, hx - 24, gy + 88);
    mantelClock(b, hx - 5, y0 - 58); candlestick(P, cx0 + 9, y0 - 58, 15); candlestick(P, cx0 + cw - 11, y0 - 58, 15);
    // one stone, and a warm one: the whole breast takes the lamps' ramp at its own values; the fire's key is the
    // reveal of the arch (a band of it, three px deep) and the glow it throws on the hearth and the boards
    for (let y = 46; y < y0 + 6; y++) for (let x = (y < y0 ? cx0 - 7 : 18); x < (y < y0 ? cx0 + cw + 7 : 126); x++) P.lm.cool(x, y);
    glow(P, hx, y0 - 18, [[24, 2], [56, 1]], 0.9, P.lm, { fire: 1 });
    lightRegion(P, hx - 34, y0 - 48, hx + 34, y0 - 1, (xx, yy) => { const d = archD(xx, yy, hx, y0, HEARTH.w, HEARTH.h, HEARTH.k); return d > 0 && d < 3.2 && !(Math.abs(xx + 0.5 - hx) < 7 && yy < y0 - 37) ? (Math.abs(xx + 0.5 - hx) < 13 ? 1 : 2) : 0; }, 2); lightRegion(P, hx - 60, y0, hx + 90, y0 + 3, (xx, yy) => (Math.abs(xx - hx - 12) < 72 - (yy - y0) * 12 ? 1 : 0), 2); }
  // ---- the bedchamber on the gallery: the tester bed
  testerBed(P, 57, gy, 92);
  // the gallery's boards are the platform; under its edge a moulded beam on oak posts
  boards(P, 1, 16, 12); moulding(b, 116, gy + 7, 158, 7, 2);
  // ---- his study, under the gallery: two bays of books between the posts, the wing chair turned to the fire
  bookcase(b, 126, gy + 20, 68, y0, 11, [[1, 'sphere', 44], [4, 'skull', 30], [6, 'scrolls', 8]]); bookcase(b, 202, gy + 20, 64, y0, 29, [[2, 'bust', 40], [5, 'glass', 12], [0, 'casket', 34], [7, 'candle', 44]]);
  for (const px of [118, 194, 266]) wallPost(b, px, gy + 14, 8, y0 - gy - 14, { caps: [gy + 14] });
  fireIrons(b, 121, y0); wingChair(b, 148, y0, -1); wineTable(b, 190, y0);
  // ---- the stair down: oak treads eight to the floor under a crimson runner with brass rods; a raked string board
  // with a moulded foot; one turned baluster to a tread, the same as the gallery's; a handrail lit along its top
  { const sx = 17 * TILE, n = 22;
    for (let x = sx - 4; x < sx + n * 8 + 4; x++) { const rampY = gy + (x - sx); for (let j = 4; j < 22; j++) { const Y = rampY + j; if (Y >= y0) break; t.px(x, Y, W[j === 21 ? 0 : j === 20 ? 1 : j === 19 ? 4 : j === 18 ? 3 : j < 9 ? 1 : 2]); } }
    for (let k = 0; k < n; k++) { const tx = sx + k * 8 - 4, ty = gy + k * 8; for (let i = -1; i < 9; i++) { t.px(tx + i, ty, i < 1 ? W[5] : CR[4]); t.px(tx + i, ty + 1, i < 1 ? W[4] : CR[3]); if (i >= 0 && i < 8) for (let j = 2; j < 8; j++) t.px(tx + i, ty + j, i === 0 ? W[3] : j === 2 ? CR[1] : j === 7 ? BZ[4] : CR[2]); } }
    for (let k = 0; k < n; k++) turned(b, sx + k * 8 + 1, gy + k * 8 - 23, 23);
    for (let x = sx; x <= sx + n * 8; x++) { const ry = gy - 28 + (x - sx), u = (x - sx) / (n * 8); b.px(x, ry, W[5]); b.px(x, ry + 1, W[u < 0.12 || (u > 0.62 && u < 0.97) ? 4 : 3]); b.px(x, ry + 2, W[2]); b.px(x, ry + 3, W[0]); }   // (polished where hands take it: its head and the last third)
    newel(b, sx + n * 8 + 1, y0, 38); newel(f, sx - 8, gy, 38); }
  balusters(f, 152, 265, gy, 28);
  // under the stair: the clock, the globe, his trunks as they came off the coach; the chart of the road on the stair's wall
  { const ck = {}; longcase(b, LODGE_CLOCK.x - 11, y0, ck); if (ck.x !== LODGE_CLOCK.x || ck.y !== LODGE_CLOCK.y) throw new Error(`LODGE_CLOCK (src/town.js) should be { x: ${ck.x}, y: ${ck.y} }`); }
  globe(b, 348, y0, 50); trunk(b, 374, y0, 36, 15); trunk(b, 379, y0 - 15, 24, 10); roadMap(b, 374, gy + 22, 78, 54);
  // ---- east of the stair: the writing table and its chair under the great window; his hat and his sword by the door
  deskChair(b, 480, y0, 1); desk(b, 504, y0, 64, 31); pegRail(b, 572, y0 - 64);
  // the door to the street: a moulded case, its head carved with the lozenge band, the porch's boards in the dark
  // beyond (the oak leaf is the game's: src/doors.js)
  { const hx = 40 * TILE - 30, dt = 18 * TILE; rect(b, hx, dt, 30, y0 - dt, F.black[0]); for (let x = hx + 4; x < hx + 30; x += 7) rect(b, x, dt + 6, 1, y0 - dt - 6, F.black[1]); rect(b, hx, y0 - 3, 30, 3, F.black[2]);
    post(b, hx - 8, dt - 2, 8, y0 - dt + 2, 2); rect(b, hx - 6, dt, 1, y0 - dt, W[1]); rect(b, hx - 3, dt, 1, y0 - dt, W[4]); rect(b, hx - 9, y0 - 8, 10, 8, W[2]); rect(b, hx - 9, y0 - 8, 10, 1, W[3]);
    rect(b, hx - 10, dt - 16, 40, 16, W[2]); rect(b, hx - 11, dt - 18, 42, 3, W[2]); rect(b, hx - 10, dt - 18, 40, 1, W[3]); lozengeBand(b, hx - 8, dt - 13, 38, 2); rect(b, hx - 10, dt - 3, 40, 2, W[3]); rect(b, hx - 10, dt - 1, 40, 1, W[0]); }
  // ---- solid things. The ceiling: joists end on, a principal beam's moulded end over each wall post. The end walls
  // in the same oak. The floor: broad boards butted where they fall, a nail each side; joists and stone under them.
  rect(t, 0, 0, Wd, 2 * TILE, W[0]); rect(t, 0, 2 * TILE - 13, Wd, 2, W[1]); rect(t, 0, 2 * TILE - 11, Wd, 3, F.black[0]);
  for (let x = 6; x < Wd; x += 23) { if (POSTS.some((px) => Math.abs(x + 4 - px - 5) < 16)) continue; rect(t, x, 2 * TILE - 9, 8, 9, W[1]); rect(t, x + 7, 2 * TILE - 9, 1, 9, W[2]); rect(t, x, 2 * TILE - 1, 8, 1, W[0]); }
  for (const px of POSTS) { rect(t, px - 3, 2 * TILE - 14, 16, 14, W[2]); rect(t, px + 12, 2 * TILE - 14, 1, 14, W[3]); rect(t, px - 3, 2 * TILE - 14, 1, 14, W[1]); rect(t, px - 3, 2 * TILE - 4, 16, 1, W[1]); rect(t, px - 3, 2 * TILE - 3, 16, 2, W[3]); rect(t, px - 3, 2 * TILE - 1, 16, 1, W[0]); rect(t, px + 2, 2 * TILE - 11, 6, 5, W[1]); rect(t, px + 2, 2 * TILE - 7, 6, 1, W[3]); }
  for (const [wx, wh] of [[0, P.H], [39 * TILE, 18 * TILE]]) { rect(t, wx, 0, TILE, wh, W[1]); for (let yy = 40; yy < wh - 30; yy += 62) panel(t, wx + 3, yy, TILE - 6, 54, 1, 0); rect(t, wx ? wx : TILE - 1, 0, 1, wh, W[wx ? 0 : 2]); }
  rect(t, 39 * TILE, 18 * TILE - 2, TILE, 2, W[0]);
  { const butts = []; for (let a = 14; a < Wd - 8; a += 30 + Math.floor(h2(a, 3, 91) * 40)) butts.push(a);
    for (let x = 0; x < Wd; x++) { const bj = butts.includes(x), nail = butts.some((a) => Math.abs(x - a) === 3);
      for (let j = 0; j < 2 * TILE; j++) t.px(x, y0 + j, j === 0 ? W[bj ? 3 : 5] : j < 6 ? (bj ? W[0] : nail && j === 2 ? E.bronze[1] : W[j === 1 ? 4 : j === 5 ? 1 : 2]) : j < 12 ? ((x % 48) < 8 ? W[j === 6 ? 2 : 1] : F.black[0]) : S[(j === 12 ? 3 : (x + (j > 20 ? 9 : 0)) % 18 === 17 || j === 20 ? 1 : 2)]); } }
  hearthstone(t, 18, 126, y0); rug(t, 132, 246, y0); rug(t, 466, 584, y0);
  // ---- the room's shade, in hard bands. Under the cornice it follows the braces down to the posts, so each bay's
  // hangings go dark in an arch; then under the gallery, under the stair's string, west of whatever stands proud of
  // the wall (posts, pictures, the clock, the bookcases' ends), and on the boards under the furniture.
  castShade(P, 0, Wd, 46, 3);
  for (const [a, e] of BAYS) for (let x = a; x < e; x++) { const da = a < 200 ? 999 : x - a, db = a < 200 ? 999 : e - 1 - x, dd = Math.min(da, db), w = a === 464 ? 40 : BR.dx, soff = dd < w ? Math.round(BR.y - BR.dy * Math.sqrt(1 - Math.pow(1 - dd / w, 2))) : 46; shade(x, 46, x, Math.max(52, soff + 5)); }
  shade(126, gy + 14, 265, gy + 40);
  for (let x = 276; x < 448; x++) shade(x, gy + (x - 272) + 22, x, Math.min(y0 - 1, gy + (x - 272) + 31));
  for (const px of POSTS) shade(px - 5, 64, px - 1, px === 614 ? 18 * TILE - 20 : y0 - 13);
  shade(324, 118, 327, 172); shade(370, gy + 24, 373, gy + 78); shade(374, gy + 76, 448, gy + 78); shade(285, y0 - 82, 288, y0 - 1); shade(498, y0 - 30, 503, y0 - 1); for (let x = 144; x < 149; x++) shade(x, y0 - 28 - (x - 144) * 5, x, y0 - 1);
  for (const [x0, x1] of [[146, 208], [288, 312], [334, 364], [372, 412], [478, 570]]) shade(x0, y0, x1, y0);
  // ---- candles are the game's; their pools are patches, by the same rule as every other flame's
  const candles = room.ents.filter((e) => e.type === 'candle');
  flushGlows(P); warmth(P.lm); moon();
  // the hearth's fire is laid in now (candlePools knows one key, the lamps'); the candles judge stone as it was painted
  bakeFire(P); P.raw = { back: Img.from(b), tiles: Img.from(t), front: Img.from(f) };
  const pools = candlePools({ back: b, tiles: t }, P.lm, candles, (L, e) => { lampPool(P, e.x, e.y - 33, 22, L); for (let yy = e.y; yy < e.y + 3; yy++) for (let xx = e.x - 18; xx <= e.x + 18; xx++) if (Math.abs(xx - e.x) < 18 - (yy - e.y) * 6) { L.add(xx, yy, 1); L.cool(xx, yy); } }, SH, WARM);
  applyLM(P.lm, P.front); P.raw = null;
  return { back: b, tiles: t, front: f, lights: P.lights, smoke: P.smoke, pools };
}

// ================================================================ the cathedral: the west front and its scaffolded tower
const GARG = ['kkk..............', 'kKKkk...kk.......', '.kKKKkkkKKk......', '..kKoKKKKKKkkkkkk', '.kKKKKKKKKKKKKKKK', 'kKkkKKKKKKKKKKKKK', 'k...kkKKKKKKkkkkk', '......kkkkkk.....'];
function statue(img, cx, yb, h = 46) {   // a hooded figure in stone on a corbel: the moon on its right side
  for (let j = 0; j < h; j++) { const tt = j / h, hw = tt < 0.16 ? 3 + Math.round(Math.sin((tt / 0.16) * Math.PI) * 2) : tt < 0.3 ? 6 : 6 + Math.round((tt - 0.3) * 4); for (let k = -hw; k <= hw; k++) img.px(cx + k, yb - h + j, S[k > hw - 2 ? 6 : k < -hw + 2 ? 2 : (tt > 0.34 && (k + 8) % 5 === 0) ? 3 : tt > 0.2 && tt < 0.3 && Math.abs(k) < 3 ? 5 : 4]); }
  rect(img, cx - 1, yb - h + 3, 3, 3, S[1]); for (let k = -8; k <= 8; k++) for (let j = 0; j < 5; j++) if (Math.abs(k) <= 8 - j) img.px(cx + k, yb + j, S[j === 0 ? 6 : k > 3 ? 5 : 3]);
}
function pinnacle(img, cx, yb, h = 44, w = 10) {   // a crocketed spike on a little gabled shaft
  rect(img, cx - w / 2, yb - 14, w, 14, S[4]); rect(img, cx + w / 2 - 2, yb - 14, 2, 14, S[6]); rect(img, cx - w / 2, yb - 14, 2, 14, S[2]); rect(img, cx - w / 2 - 1, yb - 16, w + 2, 2, S[6]);
  for (let j = 0; j < h - 16; j++) { const hw = Math.max(0.5, (w / 2) * (1 - j / (h - 16))); for (let k = -Math.ceil(hw); k < hw; k++) img.px(cx + k, yb - 17 - j, S[k >= 0 ? 6 : 3]); if (j % 8 === 3 && hw > 1.4) { rect(img, cx - Math.ceil(hw) - 2, yb - 18 - j, 2, 2, S[4]); rect(img, cx + Math.ceil(hw), yb - 18 - j, 2, 2, S[6]); } }
  rect(img, cx - 2, yb - h - 1, 4, 2, S[6]); rect(img, cx - 1, yb - h - 4, 2, 3, S[5]);
}
// a buttress in stages: each set-off weathered back, the last one under a pinnacle. x is its left edge at the foot.
function buttress(img, x, w, y0, hs, o = {}) {
  let yb = y0, ww = w, xx = x; hs.forEach((hh, i) => { const yt = y0 - hh;
    dressed(img, xx, yt, ww, yb - yt, S, { bh: 12, bw: 22, base: 4, seed: x + i, gy: y0, shade: (px) => (px < xx + 3 ? -2 : px >= xx + ww - 3 ? 1 : 0) });
    if (i === 0) for (let k = -3; k < ww + 3; k++) for (let j = 0; j < 14; j++) img.px(xx + k, y0 - 14 + j, S[j === 0 ? 7 : j === 13 ? 2 : k > ww - 2 ? 6 : 5]);
    if (i < hs.length - 1) { for (let j = 0; j < 9; j++) for (let k = 0; k < ww; k++) { const cut = o.side > 0 ? k > ww - 1 - Math.max(0, 4 - j * 0.6) : k < Math.max(0, 4 - j * 0.6); if (j < 6 && cut) continue; img.px(xx + k, yt - 6 + j, S[j < 2 ? 7 : j < 6 ? 6 : 2]); } if (o.side > 0) ww -= 4; else { xx += 4; ww -= 4; } }
    yb = yt; });
  for (let j = 0; j < 12; j++) { const hw = Math.round((ww / 2 + 2) * ((j + 1) / 12)); for (let k = -hw; k < hw; k++) img.px(xx + ww / 2 + k, yb - 12 + j, S[k > 0 ? 6 : 4]); }
  pinnacle(img, Math.round(xx + ww / 2), yb - 10, o.pin ?? 46, 10);
}
function lancet(P, cx, yb, w, h, o = {}) {   // a pointed window: a hood mould, a mullion and a quatrefoil, old glass with the moon in it
  const b = o.img || P.back; for (let yy = yb - h - 8; yy < yb + 5; yy++) for (let xx = Math.floor(cx - w / 2 - 8); xx < cx + w / 2 + 8; xx++) { const d = archD(xx, yy, cx, yb, w, h, 1.0); if (yy >= yb) { if (Math.abs(xx + 0.5 - cx) < w / 2 + 6) b.px(xx, yy, S[yy === yb ? 7 : yy === yb + 4 ? 2 : 5]); continue; } if (d > 6) continue;
    if (d > 0) { b.px(xx, yy, S[d > 5 ? 6 : d > 3.5 ? 3 : d < 1.2 ? 1 : 5]); continue; }
    const dl = archD(xx, yy, cx - w / 4, yb, w / 2 - 3, h * 0.7, 1.0), dr = archD(xx, yy, cx + w / 4, yb, w / 2 - 3, h * 0.7, 1.0), eye = Math.hypot(xx + 0.5 - cx, yy + 0.5 - (yb - h * 0.78)) - w * 0.17;
    if (o.louvre) { b.px(xx, yy, (yb - yy) % 7 < 3 ? S[xx > cx ? 4 : 3] : S[0]); continue; }
    if (dl > 0 && dr > 0 && eye > 0) { b.px(xx, yy, S[xx > cx ? 6 : 4]); continue; }
    const hv = h2(Math.floor((xx - cx + 64) / 6), Math.floor((yb - yy) / 11), 27), G0 = hv > 0.8 ? E.glassR : hv > 0.55 ? E.glassV : E.glass, sh = xx - cx > (yy - yb) * 0.3 + 4 && xx - cx < (yy - yb) * 0.3 + 10; b.px(xx, yy, (yb - yy) % 11 === 0 || (Math.floor(xx - cx) + 64) % 6 === 0 ? S[0] : G0[sh ? 1 : 0]); }
}
function paintCathedral(room) {
  const P = frame(room), y0 = P.FLY, b = P.back, t = P.tiles, f = P.front, cx = 20 * TILE, tx0 = cx - 150, tx1 = cx + 150, belf = 14 * TILE;
  // ---- the aisles' west walls either side of the tower: a lancet each, a parapet, the lean-to roofs running up to the tower
  for (const s of [-1, 1]) { const ax0 = s < 0 ? 16 : tx1 - 4, ax1 = s < 0 ? tx0 + 4 : 624, at = y0 - 214, mid = (ax0 + ax1) >> 1;
    for (let xx = ax0; xx < ax1; xx++) { const u = s < 0 ? (xx - ax0) / (ax1 - ax0) : (ax1 - xx) / (ax1 - ax0), top = at - 14 - Math.round(u * 70); for (let yy = top; yy < at; yy++) { const j = yy - top; b.px(xx, yy, idx(SL, j < 2 ? 4 : j % 6 === 5 ? 1 : (xx + (Math.floor(j / 6) & 1) * 5) % 10 === 9 ? 1 : j < 12 ? 3 : 2)); } }
    dressed(b, ax0, at, ax1 - ax0, 214, S, { bh: 12, bw: 24, base: 3, seed: 21 + s, gy: y0 });
    for (let k = ax0 - 2; k < ax1 + 2; k++) for (let j = 0; j < 16; j++) b.px(k, at - 16 + j, S[j === 0 ? 7 : j === 1 ? 6 : j === 15 ? 2 : j > 3 && j < 12 && (k - ax0) % 14 > 4 && (k - ax0) % 14 < 10 && j > 5 && j < 11 ? 1 : 5]);         // a pierced parapet
    for (let k = ax0 - 2; k < ax1 + 2; k++) for (let j = 0; j < 18; j++) b.px(k, y0 - 18 + j, S[j === 0 ? 7 : j === 17 ? 2 : (k - ax0) % 26 === 25 ? 3 : j < 2 ? 6 : 5]);                                   // the plinth
    lancet(P, mid, y0 - 62, 34, 118);
    buttress(b, s < 0 ? ax0 - 4 : ax1 - 14, 18, y0, [90, 170, 226], { side: -s, pin: 40 }); }
  // ---- the tower: ashlar from the street to the top of the picture, a spire starting over its parapet
  dressed(b, tx0, 60, 300, y0 - 60, S, { bh: 14, bw: 28, base: 4, seed: 23, gy: y0, shade: (xx) => (xx < tx0 + 5 ? -1 : 0) });
  for (let yy = 0; yy < 64; yy++) { const hw = 96 + Math.round(yy * 0.72); for (let k = -hw; k < hw; k++) b.px(cx + k, yy, idx(SL, yy % 7 === 6 ? 1 : (k + 300 + (Math.floor(yy / 7) & 1) * 5) % 10 === 9 ? 1 : k > hw * 0.4 ? 4 : k < -hw * 0.5 ? 2 : 3)); }
  for (const [sy, proud] of [[y0 - 204, 4], [y0 - 404, 3], [belf + 4, 4], [92, 5]]) for (let k = tx0 - proud; k < tx1 + proud; k++) for (let j = 0; j < 7; j++) b.px(k, sy + j, S[j === 0 ? 7 : j === 1 ? 6 : j === 6 ? 2 : j === 5 ? 3 : 5]);
  for (let k = tx0 - 4; k < tx1 + 4; k++) for (let j = 0; j < 20; j++) b.px(k, y0 - 20 + j, S[j === 0 ? 7 : j === 19 ? 2 : (k - tx0) % 30 === 29 ? 3 : j < 2 ? 6 : 5]);
  // the parapet over the belfry: pierced, a pinnacle at each corner and two between
  for (let k = tx0 - 5; k < tx1 + 5; k++) for (let j = 0; j < 26; j++) { const m = (k - tx0 + 5) % 20; b.px(k, 66 + j, S[j === 0 ? 7 : j === 25 ? 2 : j > 6 && j < 20 && m > 5 && m < 15 && Math.hypot(m - 10, j - 13) < 5.5 ? 0 : k > tx1 - 2 ? 6 : 5]); }
  for (const px of [tx0 + 2, cx - 50, cx + 50, tx1 - 2]) pinnacle(b, px, 68, 58, 12);
  // the corner buttresses of the tower, in four stages up to the belfry string
  buttress(b, tx0 - 16, 30, y0, [130, 300, 470, y0 - belf - 6], { side: -1, pin: 54 }); buttress(b, tx1 - 14, 30, y0, [130, 300, 470, y0 - belf - 6], { side: 1, pin: 54 });
  // gargoyles thrown out from the strings
  { const g = grid(GARG, { k: S[2], K: S[5], o: S[0] }); [[y0 - 204, 12], [y0 - 404, 8]].forEach(([sy, e]) => { b.blit(g, tx0 - e - 17, sy - 2); b.blit(g.flipX(), tx1 + e, sy - 2); }); }
  // ---- the portal: three orders of shafts and arches, the doors shut under a carved tympanum, a crocketed gable over it
  { const pw = 76, ph = 132, yb = y0 - 6, n = 3, ow = 9, W2 = pw + 2 * n * ow, H2 = ph + n * ow + 6;
    for (let j = 0; j < 62; j++) { const hw = Math.round(86 * ((j + 1) / 62)); for (let k = -hw; k < hw; k++) { const e = hw - Math.abs(k + 0.5), bed = j % 10 === 9 || (k + 96 + (Math.floor(j / 10) & 1) * 13) % 26 === 25; b.px(cx + k, y0 - 232 + j, S[e < 3 ? 7 : e < 5 ? 3 : j > 58 ? 2 : (k > 0 ? 6 : 5) - (bed && e > 6 ? 1 : 0)]); } if (j % 9 === 4 && j > 6) { rect(b, cx - hw - 3, y0 - 234 + j, 3, 3, S[5]); rect(b, cx + hw, y0 - 234 + j, 3, 3, S[7]); } }
    rect(b, cx - 2, y0 - 246, 4, 14, S[6]); rect(b, cx - 6, y0 - 242, 12, 3, S[6]);
    for (let j = 0; j < 20; j++) for (let k = -10; k < 10; k++) { const d = Math.min(Math.hypot(k + 0.5, j - 6.5), Math.hypot(k + 5.5, j - 13.5), Math.hypot(k - 4.5, j - 13.5)); if (d < 5.5) b.px(cx + k, y0 - 206 + j, S[d < 4 ? 1 : 3]); }                        // a trefoil in the gable
    for (let yy = yb - H2 - 2; yy < yb; yy++) for (let xx = cx - W2 / 2 - 2; xx < cx + W2 / 2 + 2; xx++) { const d = archD(xx, yy, cx, yb, pw, ph, 0.85); if (d > n * ow + 2 || d <= 0) continue;
      if (d > n * ow) { b.px(xx, yy, S[7]); continue; } const o = Math.floor(d / ow), fd = d - o * ow, left = xx < cx, spring = yb - yy < ph * 0.52;
      let tone = spring ? 4 + cylTone(left ? 1 - fd / ow : fd / ow) * 0.9 : (fd < 2 ? 2 : fd > ow - 2 ? 6 : 4 + (left ? -1 : 0)); const capY = yb - Math.round(ph * 0.52), dy = yy - capY;
      if (dy >= -1 && dy < 7) tone = dy < 1 ? 7 : dy < 5 ? 5 + (fd > ow / 2 ? 1 : 0) : 2; if (yb - yy < 12) tone = yb - yy === 11 ? 7 : fd < 1 ? 3 : 5;
      b.px(xx, yy, idx(S, tone - (o === 1 && !spring ? 1 : 0))); }
    // the doors: two leaves of oak, long strap hinges ending in scrolls, a ring each; the lintel; the tympanum with the bell
    const lint = yb - 86; for (let yy = yb - ph; yy < yb; yy++) for (let xx = cx - pw / 2; xx < cx + pw / 2; xx++) { if (archD(xx, yy, cx, yb, pw, ph, 0.85) > 0) continue; const k = xx - (cx - pw / 2);
      if (yy >= lint) b.px(xx, yy, idx(W, xx === cx || xx === cx - 1 ? 0 : k % 7 === 6 ? 1 : yy > yb - 5 ? 1 : k % 7 === 0 ? 3 : 2)); else if (yy >= lint - 8) b.px(xx, yy, S[yy === lint - 8 ? 7 : yy === lint - 1 ? 2 : k % 19 === 18 ? 3 : 5]); else b.px(xx, yy, S[3]); }
    for (const yy of [yb - 70, yb - 44, yb - 18]) for (const s of [-1, 1]) for (let i = 0; i < 30; i++) { const xx = cx + s * (pw / 2 - 1 - i); b.px(xx, yy, IR[4]); b.px(xx, yy + 1, IR[2]); if (i > 24) { b.px(xx, yy - (i - 24), IR[3]); b.px(xx, yy + 1 + (i - 24), IR[2]); } if (i % 7 === 3) b.px(xx, yy - 1, IR[5]); }
    for (const s of [-1, 1]) { const rx = cx + s * 8; b.px(rx, yb - 36, IR[5]); for (const [k, j] of [[-2, -34], [-2, -32], [-1, -30], [0, -29], [1, -30], [2, -32], [2, -34]]) b.px(rx + k, yb + j, IR[4]); }
    { const ty = lint - 12; bellDevice(b, cx, ty - 22, S, 6); for (const s of [-1, 1]) { const fx = cx + s * 19; b.ellipse(fx, ty - 20, 3, 3, S[6]); for (let j = 0; j < 14; j++) rect(b, fx - 3 - (j >> 2) * (s > 0 ? 0 : 1), ty - 17 + j, 6 + (j >> 2), 1, S[j < 2 ? 6 : 5]); rect(b, fx - s * 5, ty - 13, 4, 2, S[6]); } for (let k = -30; k < 30; k += 6) rect(b, cx + k, ty + 1, 3, 2, S[5]); }
    // the steps up to it
    for (let i = 0; i < 2; i++) for (let k = -W2 / 2 - 14 + i * 8; k < W2 / 2 + 14 - i * 8; k++) for (let j = 0; j < 3; j++) b.px(cx + k, y0 - 3 * (i + 1) + j, S[j === 0 ? 7 : j === 2 ? 3 : 5]);
    // a saint in a niche on each side of it, under a canopy
    for (const s of [-1, 1]) { const nx = cx + s * 112; for (let yy = y0 - 142; yy < y0 - 62; yy++) for (let xx = nx - 13; xx < nx + 13; xx++) { const d = archD(xx, yy, nx, y0 - 62, 20, 76, 0.9); if (d > 3) continue; b.px(xx, yy, d > 0 ? S[d > 2 ? 7 : 3] : S[xx < nx - 6 ? 1 : 2]); } statue(b, nx, y0 - 68, 50); for (let j = 0; j < 12; j++) { const hw = Math.round(14 * ((j + 1) / 12)); for (let k = -hw; k < hw; k++) b.px(nx + k, y0 - 156 + j, S[k > 0 ? 7 : 5]); } rect(b, nx - 1, y0 - 162, 2, 6, S[6]); } }
  // ---- the rose: a wheel of twelve lights in a moulded square, dark glass, the moon on its tracery
  { const ry = y0 - 300, R = 48; for (let j = -R - 8; j <= R + 8; j++) for (let k = -R - 8; k <= R + 8; k++) { const e = Math.max(Math.abs(k), Math.abs(j)); if (e > R + 4) b.px(cx + k, ry + j, S[e === R + 8 ? 7 : e === R + 5 ? 2 : 5]); else if (Math.hypot(k, j) > R + 1) { const q = Math.hypot(Math.abs(k) - R + 9, Math.abs(j) - R + 9); b.px(cx + k, ry + j, S[q < 6 ? (q < 4.5 ? 1 : 6) : 3]); } }
    b.ellipse(cx, ry, R + 1, R + 1, (xx, yy, u, v) => { const d = Math.hypot(u, v), a = Math.atan2(v, u), sec = ((a / Math.PI) * 6 + 12) % 1, sn = Math.floor(((a / Math.PI) * 6 + 12)); if (d > 0.93) return S[u - v > 0.3 ? 7 : 5]; if (d > 0.86) return S[2];
      const spoke = Math.abs(sec - 0.5) > 0.5 - 0.055 / Math.max(d, 0.2), cusp = d > 0.62 && Math.hypot(sec - 0.5, (d - 0.86) * 1.6) > 0.5; if (d < 0.1) return S[6]; if (d < 0.17 || spoke || Math.abs(d - 0.46) < 0.035 || cusp) return S[u - v > 0.1 ? 6 : 4];
      const G0 = d < 0.46 ? [E.glassR, E.glassG][sn % 2] : [E.glass, E.glassV, E.glass, E.glassR][sn % 4]; return G0[u - v > 0.35 ? 1 : 0]; }); }
  // ---- the gallery of the founders: five figures under a blind arcade
  { const gyb = y0 - 414; for (let i = 0; i < 5; i++) { const ax = cx - 104 + i * 52; for (let yy = gyb - 76; yy < gyb; yy++) for (let xx = ax - 22; xx < ax + 22; xx++) { const d = archD(xx, yy, ax, gyb, 34, 68, 0.9); if (d > 5) continue; b.px(xx, yy, d > 0 ? S[d > 4 ? 7 : d < 1.2 ? 2 : 5] : S[xx < ax - 10 ? 1 : 2]); } statue(b, ax, gyb - 6, 48);
      if (i < 4) { for (let yy = gyb - 40; yy < gyb; yy++) for (let k = 0; k < 6; k++) b.px(ax + 23 + k, yy, S[4 + cylTone((k + 0.5) / 6)]); rect(b, ax + 22, gyb - 44, 8, 4, S[6]); rect(b, ax + 22, gyb - 4, 8, 4, S[5]); } } for (let k = cx - 130; k < cx + 130; k++) for (let j = 0; j < 5; j++) b.px(k, gyb + j, S[j === 0 ? 7 : j === 4 ? 2 : 5]); }
  // ---- the belfry: the great opening with the bell in it, a louvred light either side
  { const bw = 100, bh = 122; for (let yy = belf - bh - 10; yy < belf; yy++) for (let xx = cx - bw / 2 - 10; xx < cx + bw / 2 + 10; xx++) { const d = archD(xx, yy, cx, belf, bw, bh, 0.9); if (d > 9) continue; b.px(xx, yy, d > 0 ? S[d > 8 ? 7 : d > 5 ? 5 : d > 4 ? 2 : d < 1.2 ? 1 : 4] : SKY[xx < cx - bw / 2 + 8 ? 0 : 1]); }
    lancet(P, cx - 104, belf - 6, 24, 96, { louvre: 1 }); lancet(P, cx + 104, belf - 6, 24, 96, { louvre: 1 });
    // the frame, the wheel, the bell: bronze, the moon on its east shoulder
    beam(b, cx - 46, belf - 104, 92, 7, 2); for (const k of [-40, 34]) post(b, cx + k, belf - 97, 6, 97, 1); brace(b, cx - 34, belf - 60, cx - 16, belf - 97, 4, 1); brace(b, cx + 34, belf - 60, cx + 16, belf - 97, 4, 1);
    b.ellipse(cx + 30, belf - 78, 15, 15, (xx, yy, u, v) => { const d = Math.hypot(u, v); return d > 0.84 ? W[u - v > 0.2 ? 3 : 1] : Math.abs(u) < 0.1 || Math.abs(v) < 0.1 ? W[2] : 0; });
    rect(b, cx - 5, belf - 98, 10, 8, IR[2]); rect(b, cx - 5, belf - 98, 10, 1, IR[4]);
    b.fill(cx - 34, belf - 90, cx + 34, belf - 22, (xx, yy) => { const tt = (yy - (belf - 90)) / 68, hw = 11 + 20 * Math.pow(tt, 1.6) + (tt > 0.9 ? 3 : 0), k = xx + 0.5 - cx; if (Math.abs(k) > hw) return 0; const u = k / hw; return tt > 0.92 ? E.bronze[u > 0.3 ? 4 : 2] : Math.abs(tt - 0.2) < 0.02 || Math.abs(tt - 0.78) < 0.02 ? E.bronze[u > 0.2 ? 4 : 2] : u > 0.4 && u < 0.78 ? E.bronze[6] : u > -0.2 ? E.bronze[4] : u > -0.7 ? E.bronze[3] : E.bronze[1]; });
    rect(b, cx - 2, belf - 22, 4, 9, E.bronze[2]); b.ellipse(cx, belf - 11, 4, 4, E.bronze[3]); line(b, cx + 44, belf - 78, cx + 52, belf - 8, F.cream[2]); }
  // ---- the scaffold up the tower's face: boards on poles (the platforms of src/town.js), ledgers, braces, ladders, a hoist
  const plats = [[4, 9, 45], [11, 15, 42], [5, 10, 39], [11, 15, 36], [8, 31, 33], [24, 29, 30], [26, 31, 27], [20, 25, 24], [14, 19, 21], [20, 25, 18], [13, 27, 14]];
  const under = (px, yy) => { let m = y0; for (const [a, c, ty] of plats) { const py = ty * TILE; if (py > yy && px >= a * TILE && px <= (c + 1) * TILE && py < m) m = py; } return m; };
  const pole = (px, ya, w = 3) => { let yb = under(px, ya + 26); if (Math.abs(px - cx) < 56 && ya < y0 - 244 && yb > y0 - 352) { yb = Math.min(yb, Math.max(ya + 30, y0 - 356)); brace(b, px + 1, yb - 2, px + 14, yb - 14, 2, 2); }   // never down across the rose: tied back to the wall instead
    rect(b, px, ya, w, yb - ya, BK[2]); rect(b, px + w - 1, ya, 1, yb - ya, W[3]); for (let ly = ya + 30; ly < yb - 20; ly += 48) { rect(b, px - 1, ly, w + 2, 3, F.cream[2]); rect(b, px - 1, ly + 3, w + 2, 1, F.cream[1]); } };
  for (const [a, c, ty] of plats) { const xa = a * TILE + 3, xb = (c + 1) * TILE - 6, yy = ty * TILE; for (const px of [xa, xb]) pole(px, yy - 26);
    if (c - a > 12) for (const px of [15 * TILE + 8, 24 * TILE + 4]) { pole(px, yy + 6, 4); brace(b, px + 2, yy + 40, px + (px < cx ? 30 : -28), yy + 8, 3, 2); }      // the bridge over the portal stands on two stout poles clear of the doors
    rect(b, xa, yy + 6, xb - xa, 3, W[2]); rect(b, xa, yy + 6, xb - xa, 1, W[4]); rect(b, xa - 4, yy - 22, xb - xa + 10, 2, W[2]); rect(b, xa - 4, yy - 22, xb - xa + 10, 1, W[4]);
    if (c - a <= 12) brace(b, xa + 2, yy + 46, xb, yy + 10, 2, 2); boards(P, a, c, ty, { scaffold: 1 }); }
  ladder(b, 138, y0, 150, 45 * TILE + 4); ladder(b, 236, 36 * TILE, 244, 33 * TILE + 4); ladder(b, 466, 30 * TILE, 474, 27 * TILE + 4); ladder(b, 398, 18 * TILE, 406, 14 * TILE + 4);
  // the hoist: a jib off the top stage, the rope down the face, a dressed block slung on it; a tarpaulin over the stone below
  { const hx = 30 * TILE + 8; beam(b, hx - 60, belf - 34, 82, 4, 2); rect(b, hx + 16, belf - 30, 5, 6, IR[3]); for (let yy = belf - 24; yy < y0 - 210; yy++) b.px(hx + 18, yy, yy % 5 < 3 ? F.cream[2] : F.cream[1]);
    box(b, hx + 6, y0 - 210, 26, 16, S, 5, { r: 1 }); for (const k of [8, 27]) rect(b, hx + k, y0 - 212, 1, 20, F.cream[2]);
    for (let k = 0; k < 60; k++) for (let j = 0; j < 20; j++) { const top = Math.round(4 * Math.sin(k / 9) + 4); if (j < top) continue; b.px(34 * TILE - 30 + k, y0 - 22 + j, idx(F.olive, j === top ? 4 : (k + j) % 11 < 2 ? 1 : k > 50 ? 3 : 2)); } }
  // ---- the churchyard on the left: railings, a yew, old stones
  tree(P, 56, { h: 150, ring: false, tw: 9 });
  for (let x = 22; x < 150; x += 6) { const tall = (x - 22) % 30 === 0, hh = 34 + (tall ? 6 : 0); rect(b, x, y0 - hh, tall ? 2 : 1, hh, IR[tall ? 3 : 2]); b.px(x, y0 - hh - 1, IR[4]); b.px(x, y0 - hh - 2, IR[5]); } for (const yy of [y0 - 28, y0 - 7]) { rect(b, 22, yy, 128, 1, IR[4]); rect(b, 22, yy + 1, 128, 1, IR[1]); }
  for (const [gx2, hh, kind] of [[52, 26, 0], [88, 34, 1], [118, 24, 0]]) { if (kind) { rect(b, gx2 + 4, y0 - hh, 5, hh, S[4]); rect(b, gx2 + 7, y0 - hh, 2, hh, S[6]); rect(b, gx2 - 2, y0 - hh + 7, 17, 5, S[4]); rect(b, gx2 - 2, y0 - hh + 7, 17, 1, S[6]); } else for (let j = 0; j < hh; j++) { const hw = j < 7 ? Math.round(Math.sqrt(49 - (7 - j) * (7 - j))) + 1 : 8; for (let k = -hw; k < hw; k++) b.px(gx2 + 7 + k, y0 - hh + j, S[k < -hw + 2 ? 2 : k >= hw - 2 ? 5 : (j === 10 || j === 14) && Math.abs(k) < 5 ? 2 : 4]); } for (const k of [-2, 8]) rect(b, gx2 + k, y0 - 4, 6, 2, GR[3]); }
  // ---- Silas's yard on the right: coffins stacked and stood on end, one on the trestles under his plane
  { // a coffin on its side: the lid a lighter plane on top with the moon along its edge, the seam under it, a nail line, the side below
    const cof = (x, yb, w, hh, lit) => { for (let j = 0; j < hh; j++) for (let k = 0; k < w; k++) { const tap = k < w * 0.28 ? Math.round((1 - k / (w * 0.28)) * 3) : Math.round(((k - w * 0.28) / (w * 0.72)) * 4), jt = tap >> 1; if (j < jt || j >= hh - jt) continue; const d = j - jt;
        b.px(x + k, yb - hh + j, d === 0 ? W[lit ? 5 : 4] : d < 4 ? W[lit ? 4 : 3] : d === 4 ? W[0] : j === hh - 1 - jt ? W[1] : k < 2 ? W[1] : k >= w - 2 ? W[4] : d === 7 && k % 10 < 2 && k > 4 && k < w - 4 ? IR[4] : (k % 13) === 12 ? W[1] : W[lit ? 3 : 2]); } };
    cof(546, y0, 80, 17, 1); cof(550, y0 - 17, 78, 16, 0); cof(544, y0 - 33, 80, 17, 1);
    for (const [ux, uh] of [[438, 78], [462, 72]]) { for (let j = 0; j < uh; j++) { const tt = j / uh, hw = tt < 0.24 ? 7 + Math.round(tt / 0.24 * 4) : 11 - Math.round((tt - 0.24) / 0.76 * 4); for (let k = -hw; k < hw; k++) b.px(ux + k + Math.round((uh - j) * 0.1), y0 - uh + j, j > 3 && j < uh - 3 && k > -hw + 3 && k < hw - 4 && (k === 0 || k === -1 || Math.abs(j - uh * 0.28) < 1) ? W[1] : j % 10 === 6 && (k === -hw + 2 || k === hw - 4) ? IR[4] : idx(W, k >= hw - 2 ? 5 : k < -hw + 2 ? 1 : j === 0 ? 5 : 3)); } }
    for (const k of [478, 524]) { brace(b, k, y0, k + 6, y0 - 26, 3, 2); brace(b, k + 14, y0, k + 8, y0 - 26, 3, 2); } cof(470, y0 - 26, 76, 16, 1); rect(b, 500, y0 - 47, 14, 5, W[4]); rect(b, 504, y0 - 50, 5, 3, W[3]); for (const [k, j] of [[486, 3], [520, 2], [534, 4], [470, 2]]) { rect(b, k, y0 - j, 5, 1, F.cream[3]); rect(b, k + 2, y0 - j - 1, 4, 1, F.cream[2]); } }
  // Silas's lantern on a pole stood by the trestle, well over his head
  post(b, 520, y0 - 102, 4, 102, 2); rect(b, 518, y0 - 4, 8, 4, S[4]); rect(b, 518, y0 - 4, 8, 1, S[6]); wallLantern(P, 532, y0 - 80);
  lamp(P, 2 * TILE + 8); lamp(P, 37 * TILE + 8);
  wheelbarrow(b, 372, y0);
  street(P, 0, P.W, { seed: 7, worn: (x) => Math.abs(x - cx) < 70 });
  flags(P, cx - 60, cx + 60, 30); drain(P, 412);
  // age, once everything in front of the stone is up: rain run down the ashlar under the drips of every string course
  // (its ends over the buttresses, a joint or two along it) and the parapets' corners and pinnacles, longest on the
  // tower's open face; a paler band under each ledge where the rain beats
  for (const [sy, l, dr] of [[y0 - 197, 1.4, [tx0 + 8, cx - 58, cx + 40, tx1 - 10]], [y0 - 397, 1.6, [tx0 + 8, cx - 30, tx1 - 10]], [belf + 11, 1.2, [tx0 + 10, tx1 - 12]], [99, 1.5, [tx0 + 4, cx - 50, cx + 48, tx1 - 6]]]) streaks(P, tx0, tx1, sy, dr, sy, l);
  for (const s of [-1, 1]) { const ax0 = s < 0 ? 16 : tx1 - 4, ax1 = s < 0 ? tx0 + 4 : 624; streaks(P, ax0, ax1, y0 - 214, [ax0 + 4, ax1 - 7], 5 + s, 1.3); }
  return finish(P);
}

// ================================================================ outside the walls: the gate behind him, the ditch, the road east
function paintGate(room) {
  const P = frame(room), y0 = P.FLY, b = P.back, t = P.tiles, f = P.front, gx = 6 * TILE, pt = 16 * TILE, bx0 = 104, bx1 = 252;
  // ---- the town wall beyond the ditch, side-on like everything else in the town: the near run of the curtain, its
  // drum tower, then the run beyond it lower and bluer with the distance; the ditch's water along their feet with the
  // moon lying in it; the meadow's far bank. (The old drawing ran the wall away in perspective: the only thing in the
  // town that did.)
  // the far run ends in a square tower's stump, and past it the wall is broken down in steps into the meadow
  const RUIN = 342, RT = []; { let x = RUIN, y = y0 - 112, n = 0; while (x < 400) { const sw = 5 + Math.floor(hash(n, 1, 46) * 9), dy = 5 + Math.floor(hash(n, 2, 46) * 13); y += dy; for (let i = 0; i < sw; i++) RT[x - RUIN + i] = y + (i > sw - 3 && hash(n, 3, 46) > 0.5 ? 2 : 0); x += sw; n++; } }
  const ruinTop = (x) => RT[x - RUIN] ?? y0;
  const wallTop = (x) => (x < 214 ? y0 - 150 : x < 318 ? y0 - 112 : x < RUIN ? y0 - 138 : ruinTop(x)), wallFoot = (x) => (x < 214 ? y0 - 26 : y0 - 34), wallEnd = 396;
  for (let x = gx; x < wallEnd; x++) { const near = x < 214, tower = x >= 318 && x < RUIN, ruin = x >= RUIN, top = wallTop(x), foot = wallFoot(x); if (top >= foot - 2) continue;
    const R = near ? S : SKY, bse = near ? 2 : 3, mer = !ruin && Math.floor((x - gx) / (near ? 11 : tower ? 6 : 8)) % 2 === 0, mh = near ? 12 : 8;
    // the far tower's and each step's east edge takes the moon
    const eastEdge = (tower && x >= RUIN - 2) || (ruin && wallTop(x + 1) > top);
    for (let y = top - (mer ? mh : 0); y < foot; y++) { const d = y - top; b.px(x, y, eastEdge && !near ? SKY[6] : idx(R, d < -mh + 1 ? bse + 2 : d < 0 ? (near && (x - gx) % 11 === 10 ? bse - 1 : bse + 1) : d < 2 ? bse + 2 : d < 4 ? bse - 1 : tower && x < 322 ? bse - 1 : bse)); } }
  coursed(b, gx, y0 - 146, 214 - gx, 120, S, { bh: 9, bw: 18, base: 2, seed: 44, gy: y0, arris: 1, mask: (x, y) => y > wallTop(x) + 3 && y < wallFoot(x) });
  for (const lx of [132, 176]) { rect(b, lx, y0 - 118, 3, 14, S[0]); rect(b, lx - 4, y0 - 112, 11, 3, S[0]); rect(b, lx + 3, y0 - 118, 1, 14, S[4]); }
  for (let x = 214; x < wallEnd; x += 9) for (let y = y0 - 106; y < wallFoot(x); y += 7) { const xx = x + ((y >> 3) & 1) * 4; if (y > wallTop(xx) + 3 && y > wallTop(xx + 5) + 3) rect(b, xx, y, 6, 1, SKY[2]); }
  rect(b, 328, y0 - 124, 3, 9, SKY[1]);
  // the far tower modelled, quietly (it is far): quoins long and short up its moonlit east arris, a step lighter than
  // the wall, each with its bed joint and its west end in shade; a string course, its top lit and its drip's shadow under it; the loop's sill lit,
  // a second loop lower; a stain run down from the course's ends
  { const x0 = 318, x1 = RUIN - 2, top = y0 - 132, foot = y0 - 36, sc = y0 - 96;
    for (let y = top, n = 0; y < foot; n++) { const qh = n & 1 ? 6 : 8, qw = n & 1 ? 3 : 6;
      for (let j = 0; j < qh && y + j < foot; j++) for (let i = 1; i <= qw; i++) b.px(x1 - i, y + j, j === qh - 1 || i === qw ? SKY[2] : SKY[4]);
      y += qh; }
    for (let x = x0 - 1; x < x1 + 3; x++) { b.px(x, sc, SKY[5]); b.px(x, sc + 1, x >= x1 ? SKY[5] : SKY[4]); b.px(x, sc + 2, SKY[1]); }
    rect(b, 327, y0 - 115, 5, 1, SKY[5]); rect(b, 328, y0 - 78, 3, 8, SKY[1]); rect(b, 327, y0 - 70, 5, 1, SKY[5]);
    for (const [sx, l] of [[x0 + 1, 11], [x1 - 9, 7]]) rect(b, sx, sc + 3, 1, l, SKY[2]); }
  // the drum tower where the near run ends. Round: its blocks are laid by the angle round it, so they narrow towards
  // both edges, and the courses stagger; the moon (upper right) lights its right third, the core shadow lies left of
  // the middle, and a px of light thrown back off the wall beside it lies along its west edge. A cone of slates on a
  // clean 1:2 rake, a finial, a lit loop.
  { const tx = 194, tw = 40, top = y0 - 196, foot = y0 - 24, D = Math.PI / 6;
    const zone = (u, k) => (k === 0 ? 2 : u < 0.24 ? 2 : u < 0.44 ? 1 : u < 0.62 ? 2 : 3);
    for (let y = top; y < foot; y++) { const c = Math.floor((y - top) / 9), ly = (y - top) % 9, off = (c & 1) * D / 2;
      for (let k = 0; k < tw; k++) { const u = (k + 0.5) / tw, th = Math.asin(2 * u - 1), u2 = (k + 1.5) / tw, th2 = Math.asin(Math.min(1, 2 * u2 - 1));
        const s0 = Math.floor((th + Math.PI / 2 + off) / D), s1 = Math.floor((th2 + Math.PI / 2 + off) / D), vj = k < tw - 1 && s0 !== s1, z = zone(u, k);
        let t = z; if (ly === 8 || vj) t = z - 1; else if (ly === 0 && z >= 3) t = z + 1; else if (hash(s0, c, 45) > 0.86 && k > 0) t = z - (z > 1 ? 1 : 0);
        b.px(tx + k, y, idx(S, t)); } }
    for (let k = -3; k < tw + 3; k++) for (let j = 0; j < 5; j++) b.px(tx + k, top - 5 + j, S[j === 0 ? 5 : j === 4 ? 1 : k > tw * 0.6 ? 4 : k < tw * 0.3 ? 2 : 3]);
    const cw = tw / 2 + 4, chh = cw * 2, ccx = tx + tw / 2;
    for (let j = 0; j < chh; j++) { const hw = Math.min(cw, Math.floor((j + 2) / 2)); for (let k = -hw; k < hw; k++) { const yy = top - 5 - chh + j, edge = k === -hw ? 1 : k === hw - 1 ? 5 : 0;
      b.px(ccx + k, yy, idx(SL, edge === 1 ? 1 : edge === 5 ? 4 : j % 4 === 3 || ((k + 40 + (Math.floor(j / 4) & 1) * 3) % 5 === 4 && j % 4 > 0) ? 1 : k > hw * 0.3 ? 4 : k < -hw * 0.5 ? 2 : 3)); } }
    rect(b, ccx, top - 5 - chh - 8, 1, 9, IR[4]); rect(b, ccx - 1, top - 5 - chh - 4, 3, 1, IR[3]);
    rect(b, tx + 26, top + 30, 4, 9, GL[2]); rect(b, tx + 26, top + 30, 4, 3, GL[3]); rect(b, tx + 30, top + 30, 1, 9, S[4]); rect(b, tx + 10, top + 74, 3, 12, S[0]); }
  // the ditch along the walls' feet: dark water, the moon's road broken on it
  for (let x = gx; x < 340; x++) for (let y = wallFoot(x); y < y0; y++) { const d = y - wallFoot(x); b.px(x, y, d < 2 ? S[1] : (y0 - y) % 5 === 0 && (x + y * 3) % 23 < 9 ? E.water[3] : y0 - y > 14 ? E.water[2] : E.water[1]); }
  for (let i = 0; i < 7; i++) rect(b, 252 + i * 4 + (i % 2) * 3, y0 - 6 - i * 3, 14 - i * 2 + 2, 1, SKY[6]);
  for (let x = bx1 + 8; x < wallEnd + 6; x++) { const top = wallFoot(x) + 4 + (x > 350 ? Math.min(14, (x - 350) >> 2) : 0); for (let y = top; y < y0; y++) b.px(x, y, idx(GR, y === top ? 3 : y < top + 3 ? 2 : 1)); }
  for (const rx of [258, 266, 277, 290, 304]) for (let j = 0; j < 16 + (rx % 7); j++) { b.px(rx + (j > 10 ? 1 : 0), y0 - 12 - j + (rx % 5), GR[j > 12 ? 4 : 3]); if (j > 13) b.px(rx + 2, y0 - 12 - j + (rx % 5), BK[3]); }
  // ---- the gatehouse's outer face (solid over the passage): quoins, a machicolated head over the arch, loops, banners
  dressed(t, 0, 0, gx, pt, S, { bh: 14, bw: 30, base: 3, seed: 41, gy: pt, shade: (xx, yy) => (yy > pt - 10 ? -1 : 0) });
  for (let yy = 0; yy < pt; yy++) { const j = Math.floor((pt - yy) / 14), ly = (pt - yy) % 14, qw = j % 2 ? 12 : 20; for (let k = 0; k < qw; k++) t.px(gx - 1 - k, yy, S[k === 0 ? 7 : ly === 0 || k === qw - 1 ? 2 : ly === 13 ? 7 : j % 2 ? 5 : 6]); }
  for (const sy of [70, 168]) for (let k = 0; k < gx + 3; k++) for (let j = 0; j < 5; j++) t.px(k, sy + j, S[j === 0 ? 7 : j === 1 ? 5 : j === 4 ? 1 : 4]);
  for (let j = 0; j < 18; j++) { const out = j < 9 ? 14 : 14 - Math.ceil((j - 8) * 1.4); for (let i = 0; i < out; i++) t.px(gx + i, 30 + j, S[j === 0 ? 7 : j === 8 ? 2 : j < 9 ? (i === out - 1 ? 7 : 5) : ((j - 9) % 4 === 3 ? 2 : i === out - 1 ? 6 : 4)]); } for (let yy = 0; yy < 30; yy++) for (let i = 0; i < 14; i++) t.px(gx + i, yy, S[i === 13 ? 7 : yy % 14 === 13 ? 3 : 5]);
  for (const [lx, ly] of [[26, 96], [62, 96]]) { rect(t, lx, ly, 4, 34, S[0]); rect(t, lx - 5, ly + 14, 14, 4, S[0]); rect(t, lx + 4, ly, 1, 34, S[5]); }
  { const bx = 36; for (let j = 0; j < 62; j++) for (let k = 0; k < 20; k++) { const notch = j > 52 ? (j - 52) * 1.1 : 0; if (notch && Math.abs(k - 9.5) < notch) continue; t.px(bx + k, 182 + j, k === 1 || k === 18 ? E.gold[3] : idx(A.crimson, 2 + [0, 0, 1, 1, 0, 0, -1, 0, 1, 0, 0, 1, 1, 0, -1, 0, 1, 1, 0, 0][k] * 0.6 - (j < 3 ? 1 : 0))); } rect(t, bx - 2, 180, 24, 2, E.gold[4]); bellDevice(t, bx + 10, 198, E.gold, 3); }
  // the passage he came out of: its far wall, a pier, the soffit; the gate arch's outer jamb is on the front layer
  coursed(b, 0, pt, gx, y0 - pt, S, { bh: 9, bw: 20, base: 2, seed: 43, gy: y0 }); for (let yy = pt; yy < y0; yy++) for (let i = 0; i < 12; i++) b.px(30 + i, yy, S[(yy < pt + 9 ? 5 : 4) + (i < 2 ? -2 : i > 9 ? 1 : 0) - (yy === pt + 9 || (yy - pt) % 26 === 25 ? 2 : 0)]);
  for (let j = 0; j < 14; j++) for (const s of [-1, 1]) for (let i = 0; i < 14 - j; i++) b.px(s < 0 ? 29 - i : 42 + i, pt + j, S[j === 0 ? 3 : i === 13 - j ? 1 : 3]);
  P.lm.region(0, pt, gx - 13, y0 - 1, () => -1);
  for (let k = 0; k < gx - 12; k++) { t.px(k, pt - 1, S[0]); t.px(k, pt - 2, S[1]); t.px(k, pt - 3, k % 8 < 4 ? S[4] : S[2]); }
  for (let yy = pt; yy < y0; yy++) for (let i = 0; i < 12; i++) f.px(gx - 12 + i, yy, S[i === 11 ? 7 : i === 0 ? 2 : (yy - pt) % 14 === 13 ? 3 : i > 8 ? 6 : 5]);
  for (let j = 0; j < 14; j++) for (let i = 0; i < 14 - j; i++) f.px(gx - 13 - i, pt + j, S[j === 0 ? 3 : i === 13 - j ? 2 : 4]);
  for (let i = -2; i < 14; i++) { f.px(gx - 12 + i, y0 - 1, S[3]); f.px(gx - 12 + i, y0 - 2, S[6]); f.px(gx - 12 + i, y0 - 3, S[7]); }
  // ---- the bridge over the ditch: a parapet behind him with a lamp at each end, the last lamps there are
  lowWall(b, bx0, bx1, y0, 22, { base: 3 }); for (const px of [bx0 - 2, bx1 - 10]) { coursed(b, px, y0 - 34, 12, 34, S, { bh: 8, bw: 12, base: 4, seed: px, gy: y0, arris: 1 }); box(b, px - 2, y0 - 38, 16, 4, S, 6, { flat: 1 }); lamp(P, px + 6, { y0: y0 - 38, h: 70, air: 1 }); }
  // ---- the Long Road: the way-post and its milestone, a shrine with a light kept in it, a fence gone to ruin, the dead oak
  signpost(b, 264, y0, { arms: [[-68, 1, 46], [-54, -1, 38]] }); milestone(b, 286, y0);
  { const sx = 356; for (let j = 0; j < 9; j++) for (let k = -12 + (j < 4 ? 0 : 2); k < 12 - (j < 4 ? 0 : 2); k++) b.px(sx + k, y0 - 9 + j, S[j === 0 || j === 4 ? 6 : k > 7 ? 5 : 4]);
    for (let yy = y0 - 54; yy < y0 - 9; yy++) for (let k = -6; k < 6; k++) b.px(sx + k, yy, S[k < -4 ? 2 : k > 3 ? 6 : (yy - y0 + 54) % 12 === 11 ? 3 : 4]);
    for (let yy = y0 - 84; yy < y0 - 54; yy++) for (let k = -11; k < 11; k++) b.px(sx + k, yy, S[k < -9 ? 2 : k > 8 ? 6 : yy === y0 - 55 ? 2 : 5]); for (let j = 0; j < 12; j++) { const hw = Math.round(14 * ((j + 1) / 12)); for (let k = -hw; k < hw; k++) b.px(sx + k, y0 - 96 + j, idx(SL, k > 0 ? 4 : 2)); } rect(b, sx - 1, y0 - 104, 2, 8, IR[4]); rect(b, sx - 3, y0 - 101, 6, 2, IR[4]);
    for (let yy = y0 - 80; yy < y0 - 58; yy++) for (let k = -7; k < 7; k++) if (archD(sx + k, yy, sx, y0 - 58, 14, 22, 0.8) <= 0) b.px(sx + k, yy, F.black[0]); bellDevice(b, sx, y0 - 76, E.gold, 2); rect(b, sx - 2, y0 - 62, 4, 4, E.wax[1]); P.lights.push({ x: sx, y: y0 - 76 }); glow(P, sx, y0 - 66, [[12, 2], [30, 1]], 1);
    for (const k of [-16, 13]) { rect(b, sx + k, y0 - 6, 5, 6, GR[3]); rect(b, sx + k + 1, y0 - 8, 2, 2, A.linen[4]); rect(b, sx + k + 3, y0 - 7, 2, 2, A.crimson[3]); } }
  deadTree(b, 470, y0 + 2, 'oak', { scale: 1.5 });
  for (const [fx, hh, lean] of [[400, 30, 0], [424, 26, 2], [514, 28, -2], [540, 30, 0]]) { for (let j = 0; j < hh; j++) rect(b, fx + Math.round((lean * j) / hh), y0 - j, 4, 1, W[j === hh - 1 ? 4 : 2]); } line(b, 400, y0 - 20, 426, y0 - 18, W[2], 2); line(b, 514, y0 - 20, 544, y0 - 22, W[2], 2); line(b, 426, y0 - 10, 444, y0 - 2, W[1], 2);
  crow(b, 427, y0 - 26); crow(b, 506, y0 - 96, 1);
  wheel(b, 318, y0 - 9, 13, { spokes: 6 });
  // ---- the wood's edge: firs closing over the road, mist lying between their feet
  for (const [fx, fh, sd] of [[556, 190, 3], [520, 150, 5], [600, 230, 7], [636, 200, 9], [576, 140, 11]]) fir(b, fx, y0 + 2, fh, LF, { seed: sd, base: 1, fat: 0.3 });
  for (const [mx, my, ml, mh] of [[452, 16, 170, 7], [520, 30, 120, 5], [410, 6, 110, 5]]) for (let k = 0; k < ml; k++) for (let j = 0; j < mh; j++) { const X = mx + k, Y = y0 - my + j, e = Math.min(k, ml - 1 - k), edge = j === 0 || j === mh - 1; if (e < (edge ? 14 : 6) + j * 2 && (X + Y) % 2) continue; if (edge && (X + Y) % 2 === 0) continue; b.px(X, Y, E.mist[j < 2 ? 1 : 0]); }
  P.lm.region(420, 0, P.W - 1, y0 - 1, (xx) => (xx > 520 ? -1 : 0));
  // nearer than him: the last fir's trunk and a bough at the picture's edge, brambles, grass by the road
  fir(f, 648, y0 + 8, 300, LF, { seed: 13, base: 0, fat: 0.26 }); for (let j = 0; j < 150; j++) rect(f, 630, y0 + 6 - j, 10, 1, BK[j % 9 === 8 ? 0 : 1]);
  // ---- the ground: setts under the gate, the bridge's deck and arches over the water, then the road's earth
  street(P, 0, bx0, { seed: 9 });
  { for (let x = bx0; x < bx1; x++) for (let j = 0; j < 2 * TILE; j++) { const k = x - bx0, span = 49, a = k % span, d = Math.hypot((a - span / 2) / (span / 2 - 5), (j - 32) / 20), open = d < 1 && j > 11; t.px(x, y0 + j, j === 0 ? S[(k % 16) === 15 ? 4 : 7] : j < 4 ? S[(k % 16) === 15 ? 3 : 5] : j < 6 ? S[2] : open ? (j > 26 ? E.water[(k + j) % 7 < 3 ? 2 : 1] : S[0]) : d < 1.18 && j > 9 ? S[(Math.floor(Math.atan2(32 - j, a - span / 2) * 4 + 20) % 2) ? 5 : 4] : S[(j % 8 === 7 || (k + (Math.floor(j / 8) & 1) * 8) % 17 === 16) ? 2 : 3]); } }
  // the road's ground is the Gallowswood's own (tools/art/woods_ground.mjs), so the way on into the woods is one earth
  { const WE = woodsEarth(0); for (let x = bx1; x < P.W; x++) for (let j = 0; j < 2 * TILE; j++) t.px(x, y0 + j, WE.get(x % WE.w, j)); }
  { const DR = [2, 3, 2, 4, 3, 2, 2, 5, 3, 2, 4, 2, 3, 3, 2, 6, 2, 3, 4, 2, 2, 3, 5, 2]; for (let x = bx1; x < P.W; x++) { const rut = (x > 300 && x < 600 && ((x * 7) % 61) < 30); const drip = rut ? 1 : DR[(x >> 1) % DR.length]; for (let j = 0; j < drip; j++) t.px(x, y0 + j, rut ? ER[5] : idx(GR, j === 0 ? (x % 9 === 4 ? 5 : 4) : j === 1 ? 3 : 2)); } }
  for (const [rx, k] of [[330, 0], [412, 3], [498, 1], [570, 2]]) rock(t, rx, y0 + 9 + (k * 3) % 7, k, 1);
  { const GAP = [9, 14, 6, 21, 11, 17, 8, 26, 13, 7, 19]; let i = 0; for (let x = bx1 + 6; x < P.W - 30; x += GAP[i++ % GAP.length]) if (!(x > 300 && x < 600 && ((x * 7) % 61) < 30)) tuft(f, x, y0, i * 3 + (i >> 2)); }
  return finish(P);
}

// the town's far roofs for the sky behind the streets: two planes of gables, towers and chimneys, the cathedral over them
export function farRoofs(w = 512, h = 210) {
  const img = new Img(w, h);
  const plane = (seed, base, c, rim, lo, hi, win) => { let x = -10, i = 0; while (x < w) { const hw = 16 + Math.floor(h2(i, 0, seed) * 24), hh = lo + Math.floor(h2(i, 1, seed) * (hi - lo)), kind = h2(i, 2, seed);
    for (let k = 0; k < hw * 2; k++) { const X = ((x + k) % w + w) % w, roof = kind > 0.45 ? h - hh - Math.round((hw - Math.abs(k + 0.5 - hw)) * (kind > 0.8 ? 1.5 : 0.9)) : h - hh - 10; for (let y = Math.max(0, roof); y < h; y++) img.px(X, y, y < roof + 2 || k >= hw * 2 - 2 ? rim : c); }
    if (h2(i, 3, seed) > 0.4) { const cx = x + 5 + Math.floor(h2(i, 4, seed) * (hw * 2 - 14)); for (let y = h - hh - 30; y < h - hh; y++) for (let k = 0; k < 6; k++) img.px(((cx + k) % w + w) % w, y, k > 3 ? rim : c); }
    if (win && h2(i, 5, seed) > 0.55) { const wx = ((x + hw - 2) % w + w) % w, wy = h - hh + 12 + Math.floor(h2(i, 6, seed) * 20); img.rect(wx, wy, 4, 6, GL[2]); img.rect(wx, wy, 4, 2, GL[3]); }
    x += hw * 2 - 3; i++; } };
  plane(61, 0, SKY[2], SKY[3], 96, 150, false);
  // the cathedral: a nave roof and the great west tower with its pinnacles, a long way over the roofs
  { const cx = 330; for (let y = 60; y < h; y++) for (let k = -64; k < 30; k++) { const ry = 96 - Math.max(0, Math.min(20, (k + 64) * 0.9)); if (y > ry) img.px(cx + k, y, y < ry + 2 ? SKY[4] : SKY[2]); }
    for (let y = 26; y < h; y++) for (let k = 16; k < 46; k++) img.px(cx + k, y, k > 42 ? SKY[4] : SKY[2]); for (const k of [14, 26, 40]) for (let j = 0; j < 16; j++) { const hw = Math.ceil((j + 1) / 5); for (let i = -hw; i < hw; i++) img.px(cx + k + 4 + i, 10 + j + (k === 26 ? -6 : 0), i > 0 ? SKY[4] : SKY[2]); }
    img.rect(cx + 26, 44, 9, 16, SKY[1]); img.rect(cx + 29, 50, 3, 6, E.bronze[3]); }
  plane(67, 0, SKY[1], SKY[2], 50, 104, true);
  return img;
}

const PAINT = { bellmourn_market: paintMarket, bellmourn_smithy: paintSmithy, bellmourn_inn: paintInn, bellmourn_lodge: paintLodge, bellmourn_cathedral: paintCathedral, bellmourn_gate: paintGate };
// the town's own materials (bm_mat.mjs) are on while its rooms are painted, and off again for anyone borrowing a prop
export function paintTown(room) {
  MODE.town = true; MODE.cen = new Map(); MODE.lime = new Map(); MODE.glows = 0;
  try { const out = PAINT[room.id](room); if (MODE.glows) throw new Error(`${room.id}: ${MODE.glows} lights or shades queued and never laid (finish or flushGlows)`); return out; }
  finally { MODE.town = false; MODE.cen = null; MODE.lime = null; MODE.glows = 0; }
}

// ================================================================ the kit rooms' own set pieces (tools/art/bellmourn_set.mjs)
// Since the streets are laid out with the area kit (src/town.js, assets/bellmourn/), two things of the old monolithic
// rooms live on as pieces of their own, because the game moves parts of them: Homunculus's workshop (src/folk.js draws
// his fire, bellows, lever, bar and racked work exactly where SMITHY says, so the shed is painted by the same hand at the
// same place) and the cathedral's great bell, which tolls and swings (src/bells.js), with the frame it hangs in.
// forgeSet: the shed cut out of an 80 x 25 room at x0 (room px), its lamp and chimney given back in the piece's frame.
export function forgeSet(x0 = 224, x1 = 648) {
  MODE.town = true; MODE.cen = new Map(); MODE.lime = new Map(); MODE.glows = 0;
  try {
    const P = frame({ id: 'bellmourn_smithy', w: 80, h: 25 }); workshop(P, SMITHY); const out = finish(P), y0 = P.FLY;
    let top = y0; for (let y = 0; y < y0 && top === y0; y++) for (let x = x0; x < x1; x++) if (out.back.a(x, y)) { top = y; break; }
    const img = out.back.crop(x0, top, x1 - x0, y0 - top);
    return { img, x0, top, flames: out.lights.map((l) => [l.x - x0, l.y - top + 12]), smoke: out.smoke.map(([x, y]) => [x - x0, y - top]) };
  } finally { MODE.town = false; MODE.cen = null; MODE.lime = null; MODE.glows = 0; }
}
// the great bell (bronze, the moon on its east shoulder; its canon and clapper) and its oak frame with the headstock wheel
export function bellSet() {
  const INKC = 0xff1f0d14;
  const fr = new Img(112, 112), cx = 56, belf = 112;
  beam(fr, cx - 46, belf - 104, 92, 7, 2); for (const k of [-40, 34]) post(fr, cx + k, belf - 97, 6, 97, 1); brace(fr, cx - 34, belf - 60, cx - 16, belf - 97, 4, 1); brace(fr, cx + 34, belf - 60, cx + 16, belf - 97, 4, 1);
  fr.ellipse(cx + 30, belf - 78, 15, 15, (xx, yy, u, v) => { const d = Math.hypot(u, v); return d > 0.84 ? W[u - v > 0.2 ? 3 : 1] : Math.abs(u) < 0.1 || Math.abs(v) < 0.1 ? W[2] : 0; });
  rect(fr, cx - 5, belf - 98, 10, 8, IR[2]); rect(fr, cx - 5, belf - 98, 10, 1, IR[4]);
  fr.outline(INKC);
  const bl = new Img(76, 86), bx = 38, bb = 86 + 7;   // the bell's own frame: its crown 4 px under the headstock, the clapper's foot at the bottom
  bl.fill(bx - 34, bb - 90, bx + 34, bb - 22, (xx, yy) => { const tt = (yy - (bb - 90)) / 68, hw = 11 + 20 * Math.pow(tt, 1.6) + (tt > 0.9 ? 3 : 0), k = xx + 0.5 - bx; if (Math.abs(k) > hw) return 0; const u = k / hw; return tt > 0.92 ? E.bronze[u > 0.3 ? 4 : 2] : Math.abs(tt - 0.2) < 0.02 || Math.abs(tt - 0.78) < 0.02 ? E.bronze[u > 0.2 ? 4 : 2] : u > 0.4 && u < 0.78 ? E.bronze[6] : u > -0.2 ? E.bronze[4] : u > -0.7 ? E.bronze[3] : E.bronze[1]; });
  rect(bl, bx - 2, bb - 22, 4, 9, E.bronze[2]); bl.ellipse(bx, bb - 11, 4, 4, E.bronze[3]);
  rect(bl, bx - 4, bb - 92, 8, 3, E.bronze[2]); rect(bl, bx - 4, bb - 92, 8, 1, E.bronze[4]);   // the canon, under the headstock's strap
  bl.outline(INKC);
  return { frame: fr, bell: bl };
}
// the floors that give way (src/town.js): a crack across the cathedral porch's flags (broken by the Grave Dive), the coal
// hatch in the smithy's yard seen flush with the setts, and the same hatch seen from the cellar under it (knocked loose
// from below). Laid over the masonry on the tiles layer, so the game wipes them with the floor when it goes.
export function hatchSet() {
  const INKC = 0xff1f0d14;
  const cr = new Img(64, 7), path = [[0, 2], [7, 3], [12, 1], [19, 4], [26, 2], [33, 3], [39, 1], [46, 4], [53, 2], [58, 3], [63, 2]];
  for (let i = 0; i + 1 < path.length; i++) { const [x0, y0] = path[i], [x1, y1] = path[i + 1]; for (let x = x0; x <= x1; x++) { const y = Math.round(y0 + ((y1 - y0) * (x - x0)) / Math.max(1, x1 - x0)); cr.px(x, y, INKC); cr.px(x, y - 1 < 0 ? 0 : y - 1, S[6]); } }
  for (const [bx, by, n, d] of [[12, 1, 3, 1], [33, 3, 3, 1], [46, 4, 2, -1]]) for (let k = 1; k <= n; k++) cr.px(bx + k * d, by + k, INKC);   // branches down into the flag
  const ha = new Img(96, 6);   // the hatch flush with the setts: tarred oak boards, two iron straps, a ring
  for (let x = 0; x < 96; x++) for (let j = 0; j < 6; j++) ha.px(x, j, j === 0 ? W[x % 16 === 15 ? 1 : 4] : x % 16 === 15 ? W[0] : j === 5 ? W[1] : W[2]);
  for (const sx of [10, 80]) for (let k = 0; k < 6; k++) { ha.px(sx + k, 1, IR[4]); ha.px(sx + k, 2, IR[2]); }
  ha.px(47, 0, IR[4]); ha.px(48, 0, IR[4]); ha.px(46, 1, IR[3]); ha.px(49, 1, IR[3]);
  const hu = new Img(96, 16);   // the same hatch from below: its boards between two joists, a bar across, cobweb at the corners
  for (let x = 0; x < 96; x++) for (let j = 0; j < 16; j++) hu.px(x, j, x < 6 || x > 89 ? (j === 15 ? W[0] : W[x === 5 || x === 90 ? 3 : 1]) : x % 16 === 15 ? W[0] : j === 15 ? W[0] : j < 2 ? W[1] : W[2]);
  for (let x = 6; x < 90; x++) { hu.px(x, 8, IR[3]); hu.px(x, 9, IR[1]); }
  for (let k = 0; k < 6; k++) hu.px(6 + k, 15 - k, F.cream[1]);
  hu.outline(INKC);
  return { floor_crack: cr, coal_hatch: ha, hatch_under: hu };
}
// a hung bell of w px across its lip and h tall (crown to lip), bronze, lit from the upper left: the great bell's shape
// at another size (the coalman's bell in the cellar). The clapper's foot hangs under the lip.
function smallBell(w, h) {
  const INKC = 0xff1f0d14, half = (w - 2) / 2, img = new Img(w, h + 6), bx = w / 2, top = 3;
  img.fill(0, top, w - 1, top + h - 1, (xx, yy) => { const tt = (yy - top) / (h - 1), hw = half * (0.38 + 0.62 * Math.pow(tt, 1.6)) + (tt > 0.88 ? 1 : 0), k = xx + 0.5 - bx; if (Math.abs(k) > hw) return 0; const u = k / hw;
    return tt > 0.88 ? E.bronze[u < -0.3 ? 4 : 2] : Math.abs(tt - 0.25) < 0.05 ? E.bronze[u < -0.2 ? 5 : 2] : u < -0.4 && u > -0.78 ? E.bronze[6] : u < 0.2 ? E.bronze[4] : u < 0.7 ? E.bronze[3] : E.bronze[1]; });
  rect(img, Math.round(bx) - 3, 0, 6, 3, IR[2]); rect(img, Math.round(bx) - 3, 0, 6, 1, IR[4]);   // the canon's strap
  rect(img, Math.round(bx) - 1, top + h, 2, 3, IR[2]); rect(img, Math.round(bx) - 2, top + h + 2, 4, 2, IR[3]);   // the clapper's foot
  img.outline(INKC);
  return img;
}
// the coalman's bell (src/town.js, the cellar's coal shaft): an oak frame on the shaft's landing, a bell hung in it at
// a man's chest, and the ladder he climbs to it, its rails the full height of the shaft and a rung every tile
export function coalSet(ladderH = 352) {
  const INKC = 0xff1f0d14;
  const fr = new Img(44, 48);
  for (const x of [2, 36]) { rect(fr, x, 4, 6, 44, W[3]); rect(fr, x, 4, 1, 44, W[5]); rect(fr, x + 5, 4, 1, 44, W[1]); }   // the posts
  rect(fr, 0, 2, 44, 6, W[4]); rect(fr, 0, 2, 44, 1, W[5]); rect(fr, 0, 7, 44, 1, W[1]);   // the headstock
  for (let k = 0; k < 8; k++) { fr.px(8 + k, 8 + k, W[3]); fr.px(9 + k, 8 + k, W[2]); fr.px(35 - k, 8 + k, W[3]); fr.px(34 - k, 8 + k, W[2]); }   // the knee braces
  rect(fr, 0, 44, 44, 4, W[2]); rect(fr, 0, 44, 44, 1, W[4]);   // the sill it stands on
  for (const x of [5, 39]) fr.px(x, 5, IR[4]);
  rect(fr, 20, 8, 4, 3, IR[2]);   // the strap the bell hangs from
  fr.outline(INKC);
  const bell = smallBell(28, 26);
  const ld = new Img(24, ladderH);
  for (const x of [1, 19]) { rect(ld, x, 0, 4, ladderH, W[3]); rect(ld, x, 0, 1, ladderH, W[5]); rect(ld, x + 3, 0, 1, ladderH, W[1]); }
  for (let y = 0; y + 3 <= ladderH; y += 16) { rect(ld, 5, y, 14, 3, W[4]); rect(ld, 5, y, 14, 1, W[5]); rect(ld, 5, y + 2, 14, 1, W[2]); }
  ld.outline(INKC);
  return { coal_frame: fr, coal_bell: bell, coal_ladder: ld };
}
// the cathedral's west doors, shut: the porch piece's dark doorway (assets/bellmourn/bgobj/cathedral_porch.png) filled
// with two oak leaves under the pointed head, strap hinges, a bar across both on staples, and a sill stone in front.
// An overlay the size of the porch piece, so it sits on it to the pixel.
export function westDoors(porchPng) {
  const INKC = 0xff1f0d14, p = porchPng, out = new Img(p.w, p.h), dark = new Set([0xff241220, 0xff301c32]);
  const key = (c) => (c | 0) >>> 0;
  const seen = new Uint8Array(p.w * p.h), st = [[Math.floor(p.w / 2), p.h - 20]];
  let x0 = p.w, x1 = 0, y0 = p.h, y1 = 0;
  while (st.length) { const [x, y] = st.pop(); if (!p.in(x, y) || seen[y * p.w + x] || !dark.has(key(p.get(x, y)))) continue; seen[y * p.w + x] = 1;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
  const mid = Math.round((x0 + x1 + 1) / 2);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!seen[y * p.w + x]) continue;
    const edge = !seen[y * p.w + x - 1] || !seen[y * p.w + x + 1] || !seen[(y - 1) * p.w + x], seam = x === mid - 1 || x === mid, plank = (x - x0) % 7 === 6;
    out.px(x, y, edge ? W[1] : seam ? (x === mid - 1 ? W[2] : W[0]) : plank ? W[1] : (x - x0) % 7 === 0 ? W[4] : W[3]); }
  for (const yy of [y1 - 12, y1 - 34, y1 - 58]) for (let x = x0 + 2; x <= x1 - 2; x++) { if (!seen[yy * p.w + x] || x === mid - 1 || x === mid) continue; out.px(x, yy, IR[3]); out.px(x, yy + 1, IR[1]); }   // the strap hinges
  const by = y1 - 40; for (let x = x0 - 3; x <= x1 + 3; x++) { out.px(x, by, IR[4]); out.px(x, by + 1, IR[2]); out.px(x, by + 2, IR[1]); }   // the bar
  for (const sx of [x0 - 3, x1 + 1]) rect(out, sx, by - 2, 3, 7, IR[2]);
  rect(out, mid - 3, by - 3, 6, 9, IR[3]); rect(out, mid - 3, by - 3, 6, 1, IR[4]); out.px(mid - 1, by + 2, INKC); out.px(mid - 1, by + 3, INKC);   // the lock
  for (const rx of [mid - 6, mid + 4]) { out.px(rx, by + 10, IR[4]); out.px(rx + 1, by + 11, IR[3]); out.px(rx, by + 12, IR[3]); out.px(rx - 1, by + 11, IR[4]); }   // ring handles
  out.outline(INKC);
  return out;
}
