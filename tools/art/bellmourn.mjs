// Bellmourn at night: the rooms of src/town.js, painted from the same grids. Master ramps only, the one light from the
// upper right-front (the moon), hard bands; lamplight and window light are baked as ramp shifts through a LightMap; the
// lodge's candles are patches (candlePools), as everywhere. The buildings and the street furniture come from the kit
// (tools/art/bm_kit.mjs, tools/art/bm_props.mjs), all of it measured against a 62 px man; they are set out by hand here.
import { Img, clamp, hash, vnoise, grid } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H } from './palette.mjs';
import { candlePools, coursed, dressed, archD, archRing, archReveal, bellDevice, idx, column, deadTree, chain, cylTone } from './env.mjs';
import { TILE } from '../../src/rooms.js';
import { SMITHY } from '../../src/town.js';
import { S, W, PL, SL, CL, GL, IR, LF, GR, ER, BK, SKY, SH, h2, rect, box, line, planks, beam, post, brace, plaster, frame, finish, street, drain, win, door, wallLantern, roofEave, gable, dormer, chimney, house, backRow, alley, hangSign, ICON, cat, flowerBox } from './bm_kit.mjs';
import { lamp, barrel, crate, sack, produce, bucket, wheel, cart, wagon, wheelbarrow, well, tree, bush, hay, bale, bench, stool, table, ladder, notice, woodpile, pump, trough, fence, paling, lowWall, milestone, mountingBlock, hitch, signpost, crow, broom, washing, stall, GOODS } from './bm_props.mjs';
import * as OLD from './bm_old.mjs';

// a platform's boards (one-way) on the tiles layer: planks end-on, a lit edge, joist ends under them
function boards(P, tx0, tx1, ty, o = {}) {
  const t = P.tiles, x = tx0 * TILE, w = (tx1 - tx0 + 1) * TILE, y = ty * TILE, R = o.stone ? S : W, b = o.stone ? 4 : 3;
  for (let k = 0; k < w; k++) for (let j = 0; j < 6; j++) t.px(x + k, y + j, idx(R, j === 0 ? b + 2 : j === 1 ? b + 1 : j === 5 ? b - 2 : k % (o.stone ? 24 : 12) === 11 ? b - 1 : b));
  if (!o.stone) for (let k = 5; k < w - 4; k += 18) { rect(t, x + k, y + 6, 5, 5, W[1]); rect(t, x + k + 4, y + 6, 1, 4, W[2]); }
}
// a timber rail on the front layer: he stands behind it
function rail(P, x0, x1, y, o = {}) {
  const f = P.front, h = o.h ?? 22; rect(f, x0, y - h, x1 - x0, 3, W[3]); rect(f, x0, y - h, x1 - x0, 1, W[5]); rect(f, x0, y - h + 3, x1 - x0, 1, W[1]); rect(f, x0, y - 4, x1 - x0, 2, W[2]);
  for (let x = x0 + 2; x < x1 - 2; x += o.gap ?? 8) { rect(f, x, y - h + 4, 2, h - 8, W[2]); f.px(x + 1, y - h + 4, W[4]); }
  for (const x of [x0, x1 - 4]) { post(f, x, y - h - 4, 4, h + 4, 3); rect(f, x - 1, y - h - 6, 6, 2, W[5]); }
}
// a stone balustrade on the front layer
function balustrade(P, x0, x1, y, h = 24) {
  const f = P.front; for (let x = x0; x < x1; x++) { f.px(x, y - h, S[7]); f.px(x, y - h + 1, S[6]); f.px(x, y - h + 2, S[4]); f.px(x, y - h + 3, S[2]); f.px(x, y - 3, S[5]); f.px(x, y - 2, S[4]); f.px(x, y - 1, S[2]); }
  for (let x = x0 + 4; x < x1 - 6; x += 11) for (let j = 0; j < h - 7; j++) { const t = j / (h - 8), hw = t < 0.15 ? 1 : t < 0.7 ? 2 + (t > 0.3 && t < 0.6 ? 1 : 0) : 1; for (let k = -hw; k <= hw; k++) f.px(x + 3 + k, y - h + 4 + j, S[k === hw ? 6 : k === -hw && hw > 1 ? 3 : 5]); }
  for (const x of [x0, x1 - 7]) for (let j = 0; j < h + 4; j++) for (let k = 0; k < 7; k++) f.px(x + k, y - h - 4 + j, S[j < 2 ? 7 : k === 0 ? 3 : k === 6 ? 6 : 5]);
}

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
    P.lm.disc(cx, yb - wh / 2, [[30, 1]], 1.5); }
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
  backRow(P, 180, 250, { seed: 3, lo: 200, hi: 230 }); backRow(P, 620, 700, { seed: 5, lo: 190, hi: 240 }); backRow(P, 830, 945, { seed: 7, lo: 150, hi: 230 }); backRow(P, 1400, 1490, { seed: 9, lo: 170, hi: 240 }); backRow(P, 1650, 1710, { seed: 11, lo: 210, hi: 240 });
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
  house(P, 1276, 140, { g: '.wd', up: ['SL.'], roof: 'eave', dorm: [[52, 0]], chim: [[8, 30, 0]], hue: F.cream, shut: TEAL, pipe: 135, lantern: 1 });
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
  cart(t, 606, y0, { w: 52, bed: 21 * TILE, load: (img, x, bed, w) => { for (const [k, R] of [[6, RED], [24, F.indigo]]) for (let j = 0; j < 9; j++) rect(img, x + k, bed - 9 + j, 20, 1, idx(R, j < 2 ? 4 : j > 6 ? 1 : 2 + (j === 4 ? 1 : 0))); } });
  // the guildhall's gallery (a platform of stone) and its balustrade; the tun stood before the arcade (solid)
  boards(P, 67, 78, 17, { stone: 1 }); balustrade(P, 67 * TILE - 2, 79 * TILE + 2, 17 * TILE);
  barrel(t, 70 * TILE + 2, y0, { w: 28, h: 32, tap: 1 });
  // ---- the stalls, each with its trader before it (src/town.js)
  const ST = [[13, RED, F.cream, 'blades', 'sword'], [29, F.indigo, E.gold, 'armour', 'shield'], [46, A.plum, F.cream, 'crystals', 'star'], [62, A.jade, F.cream, 'potions', 'potion'], [81, TEAL, F.ochre, 'gems', 'gem'], [97, H.leather, E.gold, 'curios', 'ring'], [111, RED, F.black, 'cards', 'dice']];
  for (const [tx, a, c, g, ic] of ST) stall(P, tx * TILE + 8 - 32, { a, b: c, goods: GOODS[g], back: GOODS[g + 'Back'], icon: ic });
  // ---- the street's furniture
  notice(b, 46, y0);
  for (const x of [150, 412, 544, 826, 1420, 1690]) lamp(P, x);
  bench(b, 296, y0); sack(b, 364, y0); sack(b, 380, y0, F.ochre, { h: 15 });
  well(P, 856); barrel(b, 936, y0); bucket(b, 924, y0);
  tree(P, 1447, { h: 200 }); bench(b, 1462, y0, { w: 48 });
  barrel(b, 1636, y0); barrel(b, 1658, y0, { h: 24, w: 18 }); crate(b, 1622, y0 - 28, 20, 16, 4);
  pump(b, 1872, y0);
  // a few things nearer than him, all below his belt
  barrel(f, 314, y0 + 6, { h: 26 }); crate(f, 336, y0 + 6, 22, 18, 9); sack(f, 1180, y0 + 5, F.cream); sack(f, 1196, y0 + 6, F.ochre, { h: 15 }); crate(f, 1596, y0 + 6, 24, 18, 3);
  street(P, 0, P.W, { worn: (x) => ST.some(([tx]) => Math.abs(x - tx * TILE - 8) < 40) });
  drain(P, 700); drain(P, 1380);
  return finish(P);
}

// ================================================================ the smithy
// Homunculus's house, the open-fronted workshop built against it (forge, bellows, anvil, trough, rack: where src/town.js
// SMITHY says his hands go), then the yard: the grindstone, the apprentice's bench, the yard gate, the fuel store.
function anvil(img, cx, y0, top) {   // "Patience": the face at his hip, the horn to the east, on an oak stump bound in iron
  const st = top - 13; planks(img, cx - 13, y0 - st, 26, st, BK, 3, 5, true, 3); for (let k = -13; k < 13; k++) { img.px(cx + k, y0 - st, W[4]); img.px(cx + k, y0 - st + 1, W[3]); img.px(cx + k, y0 - st + 4, IR[k > 4 ? 4 : 2]); img.px(cx + k, y0 - st + 5, IR[1]); } rect(img, cx - 14, y0 - 3, 28, 3, BK[1]);
  const yt = y0 - top;
  for (let k = -17; k < 14; k++) for (let j = 0; j < 5; j++) img.px(cx + k, yt + j, IR[j === 0 ? 5 : j === 1 ? 4 : j === 4 ? 1 : k > 6 ? 4 : 3]);                     // the face and the heel
  for (let k = 0; k < 13; k++) { const hh = Math.max(1, 5 - Math.round(k * 0.36)); for (let j = 0; j < hh; j++) img.px(cx + 14 + k, yt + 1 + j, IR[j === 0 ? 5 : j === hh - 1 ? 2 : 4]); }   // the horn
  for (let j = 5; j < 13; j++) { const hw = j < 8 ? 7 - (j - 5) : j < 10 ? 5 : 5 + (j - 9) * 2; for (let k = -hw; k < hw; k++) img.px(cx - 2 + k, yt + j, IR[k < -hw + 2 ? 1 : k > hw - 3 ? 4 : j === 12 ? 2 : 3]); }
  rect(img, cx - 14, yt + 1, 2, 2, IR[1]);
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
  P.lm.disc(cx, top - 2, [[26, 2], [58, 1]], 0.95); P.lm.region(cx - 40, y0, cx + 70, y0 + 3, (xx, yy) => (Math.abs(xx - cx - 14) < 50 - (yy - y0) * 9 ? 1 : 0));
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
function paintSmithy(room) {
  const P = frame(room), y0 = P.FLY, b = P.back, t = P.tiles, f = P.front, S0 = SMITHY, OLV = F.olive;
  // ---- what stands behind the yard: the next street's houses, a lime over the wall
  backRow(P, 640, 1150, { seed: 21, lo: 120, hi: 210 }); tree(P, 912, { h: 210, ring: false });
  // ---- his house
  house(P, 20, 212, { g: 'ldw.', up: ['L.DB'], roof: 'eave', dorm: [[40, 0], [150, 1]], chim: [[14, 30, 1]], shut: OLV, cat: 1, lantern: 1, moss: 1 });
  hangSign(P, 240, y0 - 152, 'anvil');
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
    boards(P, 60, 70, 17); for (let k = x0 - 4; k < x1 + 4; k++) { t.px(k, ry - 3, idx(CL, 4)); t.px(k, ry - 2, idx(CL, (k % 10) === 9 ? 1 : 3)); t.px(k, ry - 1, idx(CL, (k % 10) === 9 ? 1 : 2)); }
    woodpile(b, 1078, y0, 54, 4); woodpile(t, 62 * TILE, y0, 32, 4);
    for (let k = 0; k < 32; k++) for (let j = 0; j < 4; j++) t.px(62 * TILE + k, 21 * TILE + j, j === 0 ? W[4] : j === 3 ? BK[1] : W[3]);
    // the bunker: tarred boards, the coal heaped over its lip
    const cx0 = 64 * TILE, cw = 3 * TILE, ct = 21 * TILE; planks(t, cx0, ct + 6, cw, 26, W, 1, 8, false, 49); for (const k of [0, cw - 4, (cw >> 1) - 2]) post(t, cx0 + k, ct + 4, 4, 28, 2);
    for (let k = 0; k < cw; k++) for (let j = 0; j < 8; j++) { const lump = h2((cx0 + k) >> 2, j >> 1, 4); t.px(cx0 + k, ct + j, j === 0 ? F.black[(k >> 2) % 3 === 0 ? 4 : 3] : F.black[lump > 0.66 ? 3 : lump > 0.3 ? 2 : 1]); }
    // the chopping block, the axe in it
    planks(b, 968, y0 - 16, 20, 16, BK, 3, 5, true, 6); rect(b, 967, y0 - 17, 22, 2, W[4]); line(b, 980, y0 - 18, 996, y0 - 44, W[3], 2); rect(b, 974, y0 - 24, 9, 7, IR[3]); rect(b, 974, y0 - 24, 9, 1, IR[5]); }
  // ---- the street's end towards the cathedral: a house, a water butt under its pipe, a post to tie a horse
  house(P, 1156, 150, { g: 'dw', up: ['DL'], roof: 'gable', attic: 1, hue: F.cream, shut: A.crimson, pipe: 4, chim: [[100, 40, 0]] });
  barrel(b, 1162, y0, { h: 30, w: 20 }); lamp(P, 1144); hitch(b, 1128, y0);
  // nearer than him: a sack of charcoal and a bucket by the shed's post, logs by the store
  sack(f, 640, y0 + 5, F.black, { h: 16 }); bucket(f, 618, y0 + 5, { water: 1 }); woodpile(f, 1140, y0 + 6, 30, 2);
  street(P, 0, P.W, { seed: 3, worn: (x) => x > 300 && x < 600 });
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

const PAINT = { bellmourn_market: paintMarket, bellmourn_smithy: paintSmithy };
export function paintTown(room) { return (PAINT[room.id] || OLD.paintTown)(room); }
