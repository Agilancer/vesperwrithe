// Bellmourn at night: the rooms of src/town.js, painted from the same grids. Master ramps only, the one light from the
// upper right-front (the moon), hard bands; lamplight and window light are baked as ramp shifts through a LightMap; the
// lodge's candles are patches (candlePools), as everywhere. The buildings and the street furniture come from the kit
// (tools/art/bm_kit.mjs, tools/art/bm_props.mjs), all of it measured against a 62 px man; they are set out by hand here.
import { Img, clamp, hash, vnoise, grid } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H } from './palette.mjs';
import { candlePools, archD, archRing, archReveal, bellDevice, idx, column, deadTree, chain, cylTone, earth, tuft, fir, rock } from './env.mjs';
import { TILE } from '../../src/rooms.js';
import { SMITHY, LODGE_CLOCK, CATHEDRAL_STAGES } from '../../src/town.js';
import { S, W, PL, SL, CL, GL, IR, LF, GR, ER, BK, SKY, SH, h2, coursed, dressed, rect, box, line, planks, beam, post, brace, plaster, frame, finish, street, drain, win, door, wallLantern, roofEave, gable, dormer, chimney, house, backRow, alley, hangSign, ICON, cat, flowerBox, glow, warmth, flushGlows, WARM, applyLM, bakeFire, castShade, lightRegion } from './bm_kit.mjs';
import { MODE, grain, streaks, panels } from './bm_mat.mjs';
import * as SOIL from './woods_soil.mjs';
import { CLOTH } from './cloth.mjs';
import { Town, M, OAK, painted, cloth } from './town_light.mjs';
import { inRect, arch, house as house2, window as window2, door as door2, lantern, slope, chimney as chimney2 } from './town_build.mjs';
import { rect as quad, disc, inPoly, worn } from './woods_works.mjs';
import * as T from './town_street.mjs';
import * as G from './town_goods.mjs';
import * as Y from './town_yards.mjs';
import * as C from './town_minster.mjs';
const min2 = Math.min, open = (room) => ({ room, W: room.w * TILE, H: room.h * TILE, FLY: (room.h - 2) * TILE, back: new Img(room.w * TILE, room.h * TILE), tiles: new Img(room.w * TILE, room.h * TILE), front: new Img(room.w * TILE, room.h * TILE), lamps: [], lights: [], smoke: [], moon: room.inside ? 0 : 1 }), done = (P, pools = []) => ({ back: P.back, tiles: P.tiles, front: P.front, lights: P.lights, smoke: P.smoke, pools });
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
  const P = open(room), y0 = P.FLY, TEAL = F.teal, RED = A.crimson;
  const ST7 = [[13, RED, F.cream, 'blades', 'sword', 'BLADES'], [29, F.indigo, E.gold, 'armour', 'shield', 'ARMOUR'], [46, A.plum, F.cream, 'crystals', 'star', 'CHARMS'], [62, A.jade, F.cream, 'potions', 'potion', 'PHYSIC'], [81, TEAL, F.ochre, 'gems', 'gem', 'GEMS'], [97, H.leather, E.gold, 'curios', 'ring', 'CURIOS'], [111, RED, F.black, 'cards', 'dice', 'CHANCE']];
  const LAMPS = [150, 544, 826, 1420, 1690];   // none by the way ring: its two way-stones carry their own cold lanterns
  T.lampsAt(P, LAMPS); for (const [tx] of ST7) G.stallLamp(P, tx * TILE - 24); P.lamps.push({ x: 21 * TILE + 8, y: y0 - 30, z: 26, r: 74, k: 1, key: 3 });
  // ---- the street behind this one, seen in the gaps and over the low roofs
  T.backRow(P, 180, 250, { seed: 3, lo: 200, hi: 230 }); T.backRow(P, 620, 700, { seed: 5, lo: 190, hi: 240 }); T.backRow(P, 830, 950, { seed: 7, lo: 150, hi: 230, dark: 1 }); T.backRow(P, 1400, 1490, { seed: 9, lo: 170, hi: 240 }); T.backRow(P, 1650, 1712, { seed: 11, lo: 210, hi: 240 });
  T.alley(P, 186, 240, { h: 78 }); T.alley(P, 624, 694, { h: 90 }); T.alley(P, 834, 944, { h: 70 }); T.alley(P, 1414, 1484, { h: 84, gate: false }); T.alley(P, 1652, 1708, { h: 76 }); T.backRow(P, 1836, 1880, { seed: 14, lo: 170, hi: 230 }); T.alley(P, 1846, 1874, { h: 88, gate: false });
  // the lodge's end wall at the west door (he comes out of it): stone, then the jetty of the room he slept in
  { const K = new Town(P, 0, 0, 46, 18 * TILE + 4), f = 18 * TILE + 2; K.stones(inRect(0, 0, 35, f), [0, 0, 35, f], M.mossy, { ch: [8, 11], cl: [12, 22], seed: 2, tone: 1.2 }); for (let y = 0, k = 0; y < f - 10; k++) { const L = k % 2 ? 10 : 15, e = k % 2 ? 11 : 14; K.slab(quad(36 - L, y, L, e), M.dressed, { z: 4, bev: 1.8, h: 2, t: hash(k, 4) - 0.4 }); y += e; } K.timber(0, f - 5, 42, f - 5, 9, M.oak, { sq: 1, z: 12, wob: 0.3 }); K.put(); }
  // ---- the houses, west to east
  house2(P, 40, 148, { g: 'sdl', up: ['LD.'], roof: 'eave', dorm: [[60, 1]], chim: [[18, 30, 1]], shut: TEAL, pipe: 143, cat: 1 });
  house2(P, 240, 164, { g: 'lSd', up: ['DPx'], roof: 'gable', attic: 1, hue: F.cream, chim: [[128, 44, 0]], shut: RED, shop: 1 });
  house2(P, 424, 204, { g: 'w.dw', up: ['D.CL'], roof: 'eave', dorm: [[30, 0], [140, 1]], chim: [[170, 34, 1]], shut: OAK, pipe: 2 });
  house2(P, 694, 142, { g: 'c.d', up: ['LD', 'BC'], roof: 'gable', attic: 0, chim: [[10, 40, 1]], shut: TEAL, sh: 76 });
  house2(P, 944, 118, { g: '.w', up: ['lS'], roof: 'gable', attic: 1, hue: F.cream, shut: RED, chim: [[86, 40, 0]] });
  T.guildhall(P, 1068, 192);
  house2(P, 1276, 140, { g: '.wd', up: ['SL.'], roof: 'eave', dorm: [[52, 0]], chim: [[8, 30, 0]], hue: F.cream, shut: TEAL, pipe: 135 });
  house2(P, 1484, 172, { g: 'd.S.', up: ['xCDL'], roof: 'gable', attic: 0, shut: OAK, chim: [[20, 46, 1]], shop: 2 });
  house2(P, 1708, 146, { g: 'd.l', up: ['LD.', 'DPB'], roof: 'eave', chim: [[112, 32, 1]], shut: RED, sh: 76, cat: 2, lantern: 1 });
  house2(P, 1866, 120, { g: 'wd', up: ['DL'], roof: 'eave', hue: F.cream, shut: TEAL, dorm: [[20, 1]] });
  G.washing(P, 190, 240, y0 - 168); G.washing(P, 632, 692, y0 - 190); G.washing(P, 1420, 1482, y0 - 176);
  G.hangSign(P, 38, y0 - 150, 'bell'); G.crow(P, 500, y0 - 236); G.crow(P, 1330, y0 - 236, 1);
  // ---- the cloth merchant's balcony (a platform): brackets, bolts of cloth over the rail
  { const x0 = 33 * TILE, x1 = 39 * TILE, by = 17 * TILE; for (const [bx, d] of [[x0 + 9, 1], [x1 - 9, -1]]) T.bracket(P, bx, by + 6, d); T.boards(P, 33, 38, 17); T.rail(P, x0, x1, by);
    const K = new Town(P, x0, by - 28, x1 - x0, 32); for (const [k, R, w, hh] of [[14, RED, 16, 22], [40, F.indigo, 16, 18], [62, A.jade, 17, 23]]) G.hung(K, k, 2, w, hh, R, { z: 20, n: 3.5, rag: 2 }); K.put('front', { tidy: false }); }
  // crates (solid) and the cart beside them: its bed is exactly the platform, and the merchant's cloth hangs over its near side
  for (const [cx, cy] of [[560, 0], [584, 0], [560, 16], [584, 16]]) G.crate(P, cx, y0 - cy, 24, 16, cx + cy, { layer: 'tiles' });
  G.cart(P, 38 * TILE, y0, { w: 48, bed: 21 * TILE, flat: true, layer: 'tiles', drape: (K, x, bed) => { G.hung(K, x + 1, bed, 13, 19, RED, { n: 3 }); G.hung(K, x + 33, bed, 12, 16, F.indigo, { n: 3 }); } });
  // the guildhall's gallery (a platform of stone) and its balustrade; the tun stood before the arcade (solid)
  T.boards(P, 67, 78, 17, { stone: 1 }); T.balustrade(P, 67 * TILE - 2, 79 * TILE + 2, 17 * TILE); G.barrel(P, 70 * TILE + 2, y0, { w: 28, h: 32, tap: 1, layer: 'tiles' });
  // ---- the street's furniture: nothing shorter than a man stands nearer than him; what is on the cobbles is against the walls
  G.notice(P, 46, y0); G.sack(P, 530, y0); G.sack(P, 546, y0, F.ochre, { h: 15 });
  G.well(P, 856); G.barrel(P, 936, y0); G.bucket(P, 926, y0); G.tree(P, 1447, { h: 205 }); G.bench(P, 1462, y0, { w: 48 });
  G.barrel(P, 1636, y0); G.barrel(P, 1658, y0, { h: 24, w: 18 }); G.crate(P, 1636, y0 - 28, 20, 16, 4); G.crate(P, 1598, y0, 24, 18, 3); G.pump(P, 1872, y0);
  G.sack(P, 1180, y0, F.cream); G.sack(P, 1196, y0, F.ochre, { h: 15 });
  for (const x of LAMPS) T.lamp(P, x);
  // ---- the stalls, each with its trader before it (src/town.js)
  for (const [tx, a, c, g, ic, name] of ST7) G.stall(P, tx * TILE - 24, { a, b: c, goods: G.GOODS[g], back: G.GOODS[g + 'Back'], icon: ic, name });
  T.street(P, 0, P.W, { puddles: [[506, 26], [1291, 34]], drains: [700, 1380], lie: [[470, 60, 1], [600, 40, 1], [1610, 70, 1]] });
  return done(P);
}

// ================================================================ the smithy
// Homunculus's house, the open-fronted workshop built against it (forge, bellows, anvil, trough, rack: where src/town.js
// SMITHY says his hands go), then the yard: the grindstone, the apprentice's bench, the yard gate, the fuel store.
function paintSmithy(room) {
  const P = open(room), y0 = P.FLY, S0 = SMITHY, OLV = F.olive;
  T.lampsAt(P, [648, 1144]); P.lamps.push({ x: 606, y: y0 - 74, z: 16, r: 90, k: 1.1 });
  // ---- what stands behind the yard: the next street's houses, a lime over the wall
  T.backRow(P, 640, 1150, { seed: 21, lo: 120, hi: 210 }); G.tree(P, 912, { h: 215, ring: false });
  house2(P, 20, 212, { g: 'ldw.', up: ['L.DB'], roof: 'eave', dorm: [[40, 0], [150, 1]], chim: [[14, 30, 1]], shut: OLV, cat: 1, lantern: 1 });
  G.hangSign(P, 236, y0 - 152, 'anvil');
  // ---- the workshop: its back wall in its own shade, what stands in it, then its posts, roof and stack before all of that
  Y.shed(P, S0); Y.forge(P, S0); Y.bellowsFrame(P, S0); Y.anvil(P, S0.anvilTop[0], -S0.anvilTop[1]); G.bucket(P, S0.anvilTop[0] - 34, y0); Y.quench(P, S0); Y.rackFrame(P, S0); Y.shedFront(P, S0);
  // ---- the yard: its wall and gate, the grindstone, the apprentice's bench under a pent roof, a cart wheel and its tyre
  G.lowWall(P, 632, 1150, y0, 62); Y.yardGate(P, 836, 60, 78);
  Y.grindstone(P, 664); Y.bench2(P); G.stool(P, 800, y0, 17); Y.tyre(P, 924);
  Y.store(P); G.woodpile(P, 1078, y0, 54, 4); G.woodpile(P, 62 * TILE, y0, 32, 4, 8, { layer: 'tiles' });
  // ---- the street's end towards the cathedral
  house2(P, 1156, 150, { g: 'dw', up: ['DL'], roof: 'gable', attic: 1, hue: F.cream, shut: A.crimson, pipe: 4, chim: [[100, 40, 0]] });
  G.barrel(P, 1162, y0, { h: 30, w: 20 }); T.lamp(P, 648); T.lamp(P, 1144); G.hitch(P, 1122, y0); G.bucket(P, 612, y0, { water: 1 });
  T.street(P, 0, P.W, { seed: 3, drains: [770], lie: [[352, 16, 2], [424, 22, 2], [452, 12, 2], [500, 18, 2]] });
  return done(P);
}

// ================================================================ the inn, the plaza of the two stones, the east gate
function paintInn(room) {
  const P = open(room), y0 = P.FLY, gx = 66 * TILE, pt = 16 * TILE, RED = A.crimson, LAMPS = [14, 620, 880, 1040];
  T.lampsAt(P, LAMPS); P.lamps.push({ x: gx + 94, y: pt + 48, z: 18, r: 110, k: 1.15 }, { x: 41 * TILE + 8, y: y0 - 26, z: 24, r: 70, k: 0.9, key: 3 });
  // ---- behind everything: the next street, seen between the houses
  T.backRow(P, 290, 640, { seed: 31, lo: 150, hi: 230 }); T.backRow(P, 760, 900, { seed: 33, lo: 180, hi: 240 });
  // ---- the Tolling Bell: three storeys, the door under its lantern, its sign on a post in the street, hung clear of any head
  house2(P, 24, 276, { g: 'llaSl', up: ['LDCLl', 'DLPDL'], roof: 'eave', dorm: [[40, 1], [130, 0], [214, 1]], chim: [[30, 34, 1], [226, 34, 1]], shut: F.teal, lantern: 1, cat: 2, pipe: 270, sh: 76, shop: 3 });
  G.stand(P, 226, y0, 28, 156, (K, f) => { K.timber(14, f - 146, 14, f, 7, M.oak, { sq: 1, z: 8, wob: 0.3 }); K.slab(quad(8, f - 150, 12, 5), M.pale, { z: 14, bev: 1.6 }); K.slab(quad(7, f - 9, 14, 9), M.dressed, { z: 14, bev: 2 }); }); G.hangSign(P, 243, y0 - 138, 'bell', { fieldR: F.indigo });
  G.bench(P, 34, y0, { w: 44 }); G.mountingBlock(P, 92, y0); G.barrel(P, 262, y0, { tap: 1 }); G.barrel(P, 284, y0, { h: 24, w: 18 });
  // ---- the stable beside it; hay bales (solid) to climb by; Malakor's wagon, he stands at its tail
  Y.stable(P, 308, 100); for (const [bx, by] of [[304, 0], [304, 16]]) G.bale(P, bx, y0 - by, 32, 16, { layer: 'tiles' });
  G.wagon(P, 458);
  // ---- the houses behind the plaza, an alley between them
  T.alley(P, 596, 640, { h: 80 }); T.alley(P, 770, 804, { h: 88, gate: false });
  house2(P, 636, 136, { g: 'w.d', up: ['LDx'], roof: 'gable', attic: 1, hue: F.cream, shut: RED, chim: [[104, 42, 1]] });
  G.washing(P, 600, 640, y0 - 170);
  // ---- the town wall: the curtain with its walk and merlons, a stair turret, the watch's fire, the town's banner
  const wt = y0 - 196; Y.curtain(P, 800, gx); Y.turret(P, 808, wt); Y.banner(P, 'back', 900, wt + 24, 18, 58);
  // ---- the gatehouse (solid over the passage), the passage under it, the great grille drawn up in its slot
  Y.passage(P, gx, P.W, pt, { piers: [gx + 30, gx + 104, gx + 178], door: gx + 144, loops: [gx + 74, gx + 214], lantern: gx + 94 });
  Y.gatehouse(P, gx, P.W, pt, 1, { strings: [58, 150], loops: [[gx + 60, 84], [gx + 170, 84]], window: gx + 104 });
  for (const bx of [gx + 54, gx + 157]) Y.banner(P, 'tiles', bx, 166, 20, 62); Y.portcullis(P, gx + 16, pt);
  Y.jamb(P, gx, pt, 1); { const hx = P.W - 30; Y.doorframe(P, hx, pt, 1); }
  // ---- the plaza of the two stones: a bench wall behind them, the bell between, lamps; Jory's corner by the gate
  G.lowWall(P, 644, 700, y0, 26); G.lowWall(P, 786, 814, y0, 26); Y.bellMonument(P, 744);
  G.ladder(P, 1000, y0, 1018, y0 - 96); G.bucket(P, 1030, y0); Y.sentryBox(P, 926); for (const x of LAMPS) T.lamp(P, x);
  G.barrel(P, 124, y0, { h: 26 }); G.sack(P, 148, y0, F.cream); G.crate(P, 572, y0, 22, 18, 5);
  T.street(P, 0, P.W, { seed: 5, puddles: [[214, 22], [1058, 30]], drains: [590], lie: [[296, 128, 1]] });
  return done(P);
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

// ================================================================ the cathedral: the west front and its scaffolded tower (tools/art/town_minster.mjs)
function paintCathedral(room) {
  const P = open(room), y0 = P.FLY, cx = 20 * TILE;
  T.lampsAt(P, [2 * TILE + 8, 37 * TILE + 8]);
  C.westFront(P); C.scaffold(P); C.tarpaulin(P, 34 * TILE - 34);
  // ---- the churchyard on the left: a yew, old stones, railings; Silas's yard on the right
  G.tree(P, 62, { h: 158, ring: false, kind: 'yew', tw: 16, y0: y0 }); C.graves(P, [[50, 27, 0], [86, 35, 1], [116, 25, 0]]); C.railing(P, 22, 148, y0);
  C.undertaker(P); G.wheelbarrow(P, 372, y0); T.lamp(P, 2 * TILE + 8); T.lamp(P, 37 * TILE + 8);
  T.street(P, 0, P.W, { seed: 7, drains: [412], lie: [[474, 70, 1]] });
  return done(P);
}

// ================================================================ outside the walls: the gate behind him, the ditch, the road east
function paintGate(room) {
  const P = open(room), y0 = P.FLY, gx = 6 * TILE, pt = 16 * TILE, bx0 = 104, bx1 = 252, b = P.back, PIERS = [108, 248];
  for (const x of PIERS) P.lamps.push({ x, y: y0 - 98, z: 26, r: 112, k: 1.05 }, { x, y: y0 - 26, z: 30, r: 60, k: 0.35 }); P.lamps.push({ x: 356, y: y0 - 66, z: 14, r: 64, k: 1.1 });
  // ---- the town wall beyond the ditch: far off and blue (its square tower, then the breach where it goes down into the
  // meadow), then the near run and the drum tower that ends it; the ditch along their feet with the moon lying in it
  Y.farWall(P, 214, 400); Y.nearWall(P, gx, 214); Y.ditch(P, gx, 400, bx1);
  // ---- the gatehouse's outer face (solid over the passage), and the passage he came out of
  Y.passage(P, 0, gx, pt, { piers: [30], seed: 43 }); Y.gatehouse(P, 0, gx, pt, -1, { strings: [70, 168], loops: [[24, 96], [64, 96]], seed: 41 }); Y.banner(P, 'tiles', 36, 182, 20, 62); Y.jamb(P, gx, pt, -1);
  // ---- the bridge over the ditch: a parapet behind him with a lamp at each end, the last lamps there are
  G.lowWall(P, bx0, bx1, y0, 22); for (const x of PIERS) { G.stand(P, x - 9, y0, 18, 42, (K, f) => { for (let y = f, k = 0; y > f - 34; k++) { const h = min2(9, y - f + 34); K.slab(quad(3, y - h, 12, h), M.dressed, { z: 12, bev: 1.8, h: 2.2, t: hash(k, x) - 0.5 }); y -= h; } K.slab(quad(0, f - 39, 18, 5), M.dressed, { z: 18, bev: 2, h: 2.6 }); }); T.lamp(P, x, { y0: y0 - 38, h: 70 }); }
  // ---- the Long Road: the way-post and its milestone, a cart wheel, a shrine with a light kept in it, a fence gone to ruin, the dead oak
  G.stand(P, 300, y0, 36, 32, (K, f) => G.wheel(K, 18, f - 11, 13, { spokes: 6, z: 4 })); G.signpost(P, 264, y0, { arms: [[-68, 1, 46], [-54, -1, 38]] }); G.milestone(P, 286, y0); Y.shrine(P, 356);
  Y.deadOak(P, 470, y0 + 3, 158); Y.ruinedFence(P); G.crow(P, 427, y0 - 27); G.crow(P, 504, y0 - 118, 1);
  // ---- the wood's edge: firs closing over the road, mist lying between their feet; one nearer than him at the picture's edge
  for (const [x, h, sd, n] of [[520, 158, 5, 1], [576, 146, 11, 1], [558, 200, 3, 0], [634, 214, 9, 0], [602, 246, 7, 0]]) Y.fir(b, x, y0 + 3, h, sd, { far: n }); Y.fir(P.front, 652, y0 + 10, 320, 13, { near: 1 });
  // ---- the ground: setts under the gate, the bridge's deck and arches over the water, then the Gallowswood's own earth and turf
  T.street(P, 0, bx0, { seed: 9 }); Y.bridge(P, bx0, bx1);
  { const WE = SOIL.fill(0), TF = SOIL.turf('a'); for (let x = bx1; x < P.W; x++) { for (let j = 0; j < 2 * TILE; j++) P.tiles.px(x, y0 + j, WE.get(x % WE.w, 40 + j)); for (let j = -SOIL.G; j < 2 * TILE; j++) { const c = TF.get(x % TF.w, SOIL.G + j); if (c >>> 24) (j < 0 ? b : P.tiles).px(x, y0 + j, c); } } }
  return done(P);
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
