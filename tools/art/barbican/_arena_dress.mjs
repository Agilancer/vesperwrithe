// What stands and hangs in the winch-house besides the engine: the back of the gate it hauls, the two stones that balance
// it, his banners, an old yoke, the spare bars, the crew's lantern, the irons the candles stand on, and the vault and end
// walls. All in room px, as the rest of the arena (_arena_kit.mjs).
import { Img, clamp, hash, fbm, F, E, HERO, ST, DEEP, at, dk, dkBox, block, lay, plan, lampStep, stoneLight, RW, RH, FLOOR, TOP } from './_arena_kit.mjs';
import { PORTAL, SLOTS, LAMP, inPortal, wall, floor, glintAt } from './_arena_wall.mjs';
import { AGED, IRN, YOKE, haul, sheave, baulk } from './_arena_capstan.mjs';
import { banner, livery } from '../heraldry.mjs';
import { candlePools, LightMap } from '../env.mjs';
const EA = E.earth, SKY = E.sky, G = E.gold;
const strap = (img, x0, x1, y, h, b, gap, sd) => { for (let x = x0; x < x1; x++) for (let j = 0; j < h; j++) img.px(x, y + j, at(IRN, b + (j === 0 ? 0.7 : j === h - 1 ? -1.4 : 0) - (hash(x >> 2, j >> 1, sd) < 0.1 ? 0.8 : 0))); for (let x = x0 + 4; x < x1 - 3; x += gap) { img.rect(x, y + (h >> 1) - 1, 2, 2, at(IRN, b + 2.4)); img.rect(x, y + (h >> 1) + 1, 2, 1, at(IRN, b - 2)); } };
const link = (img, x, y0, y1, b = 4, s = 0) => { for (let y = y0; y < y1; y++) { const f = (y - y0 + s) % 11, k = Math.floor((y - y0 + s) / 11) & 1, end = f < 1 || f > 9; if (k) { img.px(x - 1, y, at(IRN, b)); img.px(x, y, at(IRN, b + 1.6)); } else for (let i = -3; i < 3; i++) { if (end && (i === -3 || i === 2)) continue; if (!end && f > 1 && f < 9 && (i === -1 || i === 0)) continue; img.px(x + i, y, at(IRN, b + (i > 0 ? 1.6 : i < -1 ? -0.8 : 0.4) + (f < 2 ? 1 : 0))); } } };

// ---------------------------------------------------------------- the gate, from behind
// The bridge is up: its leaf stands on end in its mouth, a hand short of the arch, and the night comes in over it. Two
// sheaves on an axle under the crown, a chain from each to a ring on the leaf; the haul chain from the capstan feeds
// them. It is braced and strapped flat (nothing on it stands out to be stood on). Low down he has been at it: two holes
// a horn apart, with the night in them, and the plate they mended it with the time before.
export function gate() {
  const img = new Img(RW, RH), { cx, hw } = PORTAL, x0 = cx - hw + 8, x1 = cx + hw - 6, inn = (x, y) => inPortal(x, y) > 6 && x >= x0 && x < x1, TOPY = 145;
  for (let y = 94; y < TOPY + 6; y++) for (let x = x0; x < x1; x++) if (inn(x, y)) { const v = (y - 98) / 40 + (fbm(x / 34, y / 9, 3, 2) - 0.5) * 0.9 + (x - cx) / 260; img.px(x, y, v < 0.16 ? SKY[3] : v < 0.42 ? SKY[4] : v < 0.74 ? SKY[5] : SKY[6]); }
  // far off over the lip of it, the roofs of the city across the moat
  for (const [a, w, h, sp] of [[362, 9, 7, 0], [371, 14, 11, 0], [388, 6, 15, 5], [394, 20, 8, 0], [418, 11, 12, 0], [431, 7, 17, 6], [438, 22, 9, 0]]) for (let i = 0; i < w; i++) { const t = h + (sp ? Math.max(0, sp - Math.abs(i - w / 2) * 2) : 0); for (let j = 0; j < t; j++) if (inn(a + i, TOPY - 1 - j)) img.px(a + i, TOPY - 1 - j, SKY[2]); }
  // the planks
  const P = [[x0, 15], [x0 + 15, 18], [x0 + 33, 16], [x0 + 49, 19], [x0 + 68, 14], [x0 + 82, x1 - x0 - 82]];
  const hole = (x, y) => { for (const [hx, hy, a, b] of [[430, 299, 6.4, 10]]) { const n = hash(Math.floor((Math.atan2(y - hy, x - hx) + 4) * 2.2), hx, 3) * 1.7, d = Math.hypot((x + 0.5 - hx) / a, (y + 0.5 - hy) / b) * 6 + n; if (d < 5.6) return 1; if (d < 7.4) return 2; } return 0; };
  P.forEach(([a, w], k) => { const lv = [-0.5, 0.2, -0.2, 0.4, 0, -0.7][k], drop = [0, 2, 0, 1, 3, 0][k];
    for (let y = TOPY + drop; y < FLOOR; y++) for (let i = 0; i < w; i++) { const x = a + i; if (!inn(x, y)) continue; const h = hole(x, y), g = hash(Math.floor((y + hash(i >> 1, k, 3) * 30) / 17), (i >> 1) + k * 9, 14); if (h === 1) { img.px(x, y, SKY[y < 297 ? 6 : 5]); continue; }
      let t = 3.1 + lv - (y > 240 ? 0.7 : 0) - (y > 330 ? 0.6 : 0) + (g < 0.16 ? -0.8 : g > 0.9 ? 0.7 : 0); if (i === 0) t = 0; else if (i === 1) t -= 0.8; else if (i === w - 1) t += 0.7; if (h === 2) t += 1.8; if (y === TOPY + drop) t += 2.4; if (x - x0 < 5) t -= 1; if (x1 - x < 15) t -= 1; if (x1 - x < 7) t -= 0.8;
      if (i === 0 && y < 230 && y > 150 && hash(y >> 3, k, 22) < 0.34 && k) { img.px(x, y, SKY[5]); continue; }                                                              // the night between the boards, here and there
      img.px(x, y, at(AGED, t)); } });
  // the braces, let in flat: one great saltire over, one under
  const brace = (ax, ay, bx, by, b) => { const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L; for (let y = Math.min(ay, by) - 9; y < Math.max(ay, by) + 9; y++) for (let x = x0; x < x1; x++) { if (!inn(x, y) || hole(x, y)) continue; const s = (x + 0.5 - ax) * ux + (y + 0.5 - ay) * uy, d = -(x + 0.5 - ax) * uy + (y + 0.5 - ay) * ux; if (s < 0 || s > L || Math.abs(d) > 6) continue; const up = ux > 0 ? -d : d; let t = b + (up > 4.7 ? 1.1 : up < -4.6 ? -1.6 : 0) + (hash(Math.floor(s / 9), Math.floor(d / 2), 31) < 0.18 ? -0.7 : 0); if (x1 - x < 15) t -= 1; if (y > 300) t -= 0.5; img.px(x, y, at(AGED, t)); } };
  brace(x0 + 3, 212, x1 - 3, 170, 3.7); brace(x0 + 3, 170, x1 - 3, 212, 4.1); brace(x0 + 3, 344, x1 - 3, 230, 3.2);
  for (const [y, h, b] of [[156, 7, 3.2], [217, 8, 2.9], [346, 8, 2.2]]) strap(img, x0, x1, y, h, b, 15, y);
  // the mended place: an iron plate over the last hole he made
  { const X = 368, Y = 286; for (let j = 0; j < 23; j++) for (let i = 0; i < 21; i++) { const c = (i < 3 && j < 3 - i) || (i > 17 && j > 19); if (c) continue; img.px(X + i, Y + j, at(IRN, 2.6 + (j === 0 ? 1.2 : j === 22 ? -1.4 : 0) + (i === 20 ? 1 : i === 0 ? -1 : 0) - (hash(i >> 2, j >> 1, 9) < 0.2 ? 0.8 : 0))); } for (const [i, j] of [[4, 3], [15, 3], [4, 17], [14, 16]]) img.rect(X + i, Y + j, 2, 2, at(IRN, 5)); }
  for (const [a, b, y] of [[392, 424, 292], [398, 422, 298], [438, 450, 303], [402, 418, 305]]) for (let x = a; x < b; x++) { const Y = y + Math.round(Math.sin(x * 0.12) * 1.5); if (!inn(x, Y) || hole(x, Y)) continue; img.px(x, Y, at(AGED, 0.6)); img.px(x, Y + 1, at(AGED, 4.6)); }
  // its heel, shod in iron, turning in the sill
  for (let y = 356; y < FLOOR; y++) for (let x = x0; x < x1; x++) img.px(x, y, at(IRN, (y < 358 ? 1.2 : y < 362 ? 2.4 : y < 365 ? 1.8 : 0.8) - (x1 - x < 14 ? 0.8 : 0) + ((x - x0) % 31 < 2 ? -1 : 0)));
  // the axle, the two sheaves, the chains
  for (let x = cx - hw; x < cx + hw; x++) for (let j = 0; j < 6; j++) if (inPortal(x, 116 + j)) img.px(x, 116 + j, at(IRN, [4.6, 3.6, 3, 2.4, 1.6, 0.6][j]));
  for (const x of [382, 436]) { for (const s of [-15, 11]) for (let y = 104; y < 124; y++) for (let i = 0; i < 4; i++) if (inPortal(x + s + i, y) > 0) img.px(x + s + i, y, at(IRN, (i === 3 ? 4 : i ? 2.6 : 1.4) - (y === 123 ? 1.4 : 0))); sheave(img, x, 119, 11, { back: at(IRN, 0.4) }); }
  haul(img, 384, 107, cx + hw, 107, 1, { s: 2, b: -0.8 });
  for (const x of [372, 426]) { link(img, x, 119, 167, 3.6, x === 372 ? 0 : 5); img.rect(x - 5, 165, 10, 12, at(IRN, 2.4)); img.rect(x - 5, 165, 10, 1, at(IRN, 5)); img.rect(x + 4, 165, 1, 11, at(IRN, 4.6)); img.rect(x - 2, 168, 4, 5, at(IRN, 0.6)); img.rect(x - 1, 168, 2, 1, at(IRN, 5)); }
  F.despeckle(img, {}); return img;
}

// ---------------------------------------------------------------- the counterweights, each a bound stone on its chain, up in its shaft
export function weight(k) { const [sx, w, y0] = SLOTS[k], img = new Img(RW, RH), y = k ? 158 : 112, h = k ? 52 : 58, x = sx + 5, bw = w - 8;
  link(img, x + (bw >> 1), y0, y - 5, 3, k * 4);
  for (let j = 0; j < 7; j++) for (let i = -4; i < 4; i++) if (j < 2 || Math.abs(i + 0.5) > 2) img.px(x + (bw >> 1) + i, y - 6 + j, at(IRN, j === 0 ? 5.4 : i > 0 ? 4.6 : 2.4));
  for (let j = 0; j < h; j++) for (let i = 0; i < bw; i++) { let t = i === 0 ? 2.4 : i < 4 ? 3.2 : i > bw - 3 ? 5.6 : 4.2; if (j === 0) t += 1.4; if (hash((i + j) >> 2, j >> 2, 60 + k) < 0.16) t -= 1; if (j > h - 3) t -= 1.4; img.px(x + i, y + j, at(ST, t)); }
  for (const j of [7, h - 14]) for (let q = 0; q < 6; q++) for (let i = -1; i <= bw; i++) img.px(x + i, y + j + q, at(IRN, (i > bw - 3 ? 5 : i < 3 ? 1.8 : 3.4) + (q === 0 ? 1 : q === 5 ? -1.4 : 0)));
  for (const j of [9, h - 12]) for (const i of [4, bw - 6]) img.rect(x + i, y + j, 2, 2, at(IRN, 6));
  F.despeckle(img, {}); return img; }

// ---------------------------------------------------------------- his colours
// A rod between two wall irons, its ends in their eyes; the cloth hung from it by rings; indoors, so it hangs still.
function hung(cx, ry, o) {
  const img = new Img(RW, RH), hw = o.w / 2, xa = Math.round(cx - hw - 13), xb = Math.round(cx + hw + 12);
  for (const x of [xa, xb]) { for (let j = -7; j < 15; j++) for (let i = -3; i < 3; i++) { if ((j < -5 || j > 12) && (i === -3 || i === 2)) continue; img.px(x + i, ry + j, at(IRN, 2.6 + (j === -7 ? 2 : j === 14 ? -1.6 : 0) + (i === 2 ? 1.4 : i === -3 ? -1 : 0))); } for (const j of [-4, 10]) img.rect(x - 1, ry + j, 2, 2, at(IRN, 6)); for (let j = -2; j < 5; j++) for (let i = -4; i < 4; i++) { const d = Math.hypot(i + 0.5, j - 1 + 0.5 - 0.5); if (d < 4.2 && d > 1.4) img.px(x + i, ry + j, at(IRN, i > 0 && j < 2 ? 6 : 3.6)); } }
  for (let x = xa; x < xb; x++) for (let j = 0; j < 3; j++) img.px(x, ry + j, at(IRN, [6, 4, 1.6][j]));
  banner(img, { cx, top: ry, rod: false, ...o });
  for (let k = 0; k <= 6; k += 2) { if (o.lost === k) continue; const x = Math.round(cx - hw + (k / 6) * o.w); img.rect(x - 1, ry - 1, 3, 6, at(IRN, 3)); img.rect(x + 1, ry - 1, 1, 5, at(IRN, 6)); img.px(x - 1, ry - 1, at(IRN, 5)); }
  return img;
}
// carried through the breach at the head of the levy and hung here after: holed, scorched at the hem, one tail gone. It is
// cut short (y 121 to 202): clear of a lord's life bar on a desk, and wholly over the head of the view on a phone
export function warBanner() {
  const img = hung(1062, 117, { w: 62, len: 82, tail: 'swallow', size: 31, crown: true, rag: 11, seed: 7, folds: 3.2, fringe: false, livery: livery(E.carpet.slice(0, 5), G.slice(0, 4), E.carpet[0]) });
  // its woven border has gone at the edge: a dull thread inside a red selvedge
  for (let y = 112; y < 230; y++) for (let x = 1020; x < 1106; x++) { const i = G.indexOf(img.get(x, y)); if (i < 0 || (Math.abs(x + 0.5 - 1062) < 22 && y < 176)) continue; const edge = !(img.get(x - 2, y) >>> 24) || !(img.get(x + 2, y) >>> 24); img.px(x, y, edge ? E.carpet[x < 1062 ? 1 : 2] : G[Math.max(0, i - 1)]); }
  const rip = (x0, y0, dx, len, w) => { for (let k = 0; k < len; k++) { const ww = Math.max(1, Math.round(w * Math.sin(Math.PI * (0.25 + 0.75 * k / len)) * (0.8 + hash(k >> 1, x0, 3) * 0.5))), x = Math.round(x0 + dx * k + Math.sin(k * 0.5) * 0.8); for (let i = 0; i < ww; i++) img.px(x + i, y0 + k, 0); if (img.get(x - 1, y0 + k) >>> 24) img.px(x - 1, y0 + k, E.carpet[0]); if (img.get(x + ww, y0 + k) >>> 24) img.px(x + ww, y0 + k, E.carpet[3]); } };
  rip(1080, 172, 0.18, 30, 4); rip(1039, 179, -0.1, 20, 3); rip(1041, 164, 0.5, 7, 3);
  // three arrow holes, and the char along what is left of the hem
  for (const [x, y] of [[1084, 142], [1041, 151]]) { img.rect(x, y, 3, 3, 0); img.px(x + 3, y + 1, E.carpet[3]); img.px(x + 1, y + 3, E.carpet[3]); }
  for (let x = 1026; x < 1100; x++) { let y = 226; while (y > 150 && !(img.get(x, y) >>> 24)) y--; const n = 2 + Math.floor(hash(x >> 1, 4, 9) * 5); for (let j = 0; j < n; j++) if (img.get(x, y - j) >>> 24 && y > 168) img.px(x, y - j, j < 2 ? E.carpet[0] : E.earth[1]); }
  F.despeckle(img, {}); const low = new Img(RW, RH); low.blit(img, 0, 4); return low;
}
export function houseBanner() { const img = hung(204, 130, { w: 46, len: 90, tail: 'point', size: 23, seed: 4, folds: 2.8, fringe: false, livery: livery(E.iron.slice(0, 3), G.slice(0, 3), E.iron[0]) }); F.despeckle(img, {}); return img; }

// ---------------------------------------------------------------- the yoke of the one before him, cracked through, hung up on two pegs by the west door
export function yoke() {
  const img = new Img(RW, RH), cx = 62, y0 = 196, Y = (x) => y0 - 7 * Math.cos((x - cx) / 30 * Math.PI) - (Math.abs(x - cx) > 24 ? (Math.abs(x - cx) - 24) * 0.7 : 0), gap = (x, j) => Math.abs(x - 71 - (j >> 1) + (hash(j, 3, 3) * 3)) < 1.2;
  for (const x of [43, 82]) { const y = Math.round(Y(x)) - 9; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) img.px(x + i, y + j, at(IRN, (j === 0 ? 5 : 3) + (i === 4 ? 1 : 0) - (j === 4 ? 1.6 : 0))); img.rect(x + 1, y - 6, 3, 6, at(IRN, 3)); img.px(x + 3, y - 6, at(IRN, 5)); }
  for (let x = cx - 33; x < cx + 33; x++) { const c = Y(x), h = 6 + (Math.abs(x - cx) < 16 ? 0 : 1) - (Math.abs(x - cx) > 30 ? 2 : 0); for (let j = -h; j < h; j++) { const y = Math.round(c) + j, u = j / h; if (gap(x, j + 8)) { img.px(x, y, EA[0]); continue; } let t = 3 + (u < -0.7 ? 1.8 : u < -0.1 ? 0.6 : u > 0.6 ? -1.6 : -0.3) - (hash(Math.floor(x / 7), j >> 1, 8) < 0.2 ? 0.8 : 0); const ib = [36, 37, 38, 39, 86, 87, 88, 89].includes(x); img.px(x, y, at(ib ? IRN : AGED, ib ? t + 0.6 : t)); } }
  // one ash bow still in it; the other holes are empty
  for (let k = 0; k <= 60; k++) { const a = Math.PI * k / 60, x = 47 + Math.cos(a) * 11, y = 206 + Math.sin(a) * 24; for (let i = -1; i < 2; i++) img.px(Math.round(x) + i, Math.round(y), at(AGED, i > 0 ? 4.6 : i < 0 ? 1.6 : 3.4)); }
  for (const x of [74, 84]) img.rect(x, Math.round(Y(x)) + 1, 3, 4, EA[0]);
  F.despeckle(img, {}); img.outline(EA[0]); return img;
}

// ---------------------------------------------------------------- spare bars for the engine, on end in an iron stall; one place is empty
export function rack() {
  const img = new Img(RW, RH);
  [[553, 283, 557], [567, 288, 569], [592, 280, 588]].forEach(([x, y, xb], k) => baulk(img, [xb, FLOOR - 1], [x, y], 11, 1.8 - (k === 1 ? 0.6 : 0), { R: YOKE, seed: 70 + k, bands: [[2, 6], [76, 5]], ib: -2 }));
  for (const [y, b] of [[312, 3], [350, 2.6]]) strap(img, 546, 602, y, 5, b, 13, y);
  for (const x of [545, 600]) for (let y = 306; y < FLOOR; y++) for (let i = 0; i < 4; i++) img.px(x + i, y, at(IRN, (i === 3 ? 4 : i ? 2.6 : 1.4) + (y === 306 ? 1.6 : 0) - (y > 360 ? 0.6 : 0)));
  F.despeckle(img, {}); img.outline(EA[0], { only: (x, y) => y < FLOOR }); return img;
}

// ---------------------------------------------------------------- the crew's lantern: iron and scraped horn, still burning on the flags by the machine
export function lantern() {
  const img = new Img(RW, RH), x = LAMP.x, y1 = FLOOR, gl = E.glassG;
  for (let j = 0; j < 12; j++) for (let i = -5; i < 5; i++) { const e = Math.abs(i + 0.5), post = e > 4 || (i === 2); let c; if (post) c = at(IRN, i > 3 ? 4 : i < -3 ? 1.4 : 2); else { const d = Math.hypot(i + 1.5, (j - 7) * 0.7); c = d < 1 ? gl[3] : d < 2.9 ? gl[2] : d < 4.4 ? gl[1] : E.gold[0]; } img.px(x + i, y1 - 15 + j, c); }
  img.rect(x - 6, y1 - 3, 12, 3, at(IRN, 2.6)); img.rect(x - 6, y1 - 3, 12, 1, at(IRN, 5)); img.rect(x + 5, y1 - 3, 1, 3, at(IRN, 5));
  for (let j = 0; j < 5; j++) { const w = [2, 3, 5, 6, 6][j]; for (let i = -w; i < w; i++) img.px(x + i, y1 - 20 + j, at(IRN, 2.8 + (i > w * 0.3 ? 1.6 : i < -w * 0.4 ? -1 : 0) - (j === 4 ? 1.4 : 0))); }
  for (let k = 0; k < 24; k++) { const a = Math.PI * k / 23; img.px(Math.round(x - 0.5 + Math.cos(a) * 4), Math.round(y1 - 20 - Math.sin(a) * 6), at(IRN, a < 1.4 ? 5 : 3)); }
  img.outline(EA[0], { only: (X, Y) => Y < FLOOR }); return img;
}

// ---------------------------------------------------------------- the irons the candles stand on: a smith's pricket, two spikes on a cross-bar, a wrought stem on three feet
// The candles are the room's own (r.ents): each burns on its spike till he strikes it; the iron stays. FY: a wick's height over the floor
export const FY = 43, IRONS = [80, 1200];
export function pricket(cx) {
  const img = new Img(RW, RH), y = FLOOR - FY;
  for (let j = 14; j < FY - 4; j++) { const tw = j > 17 && j < 30 ? ((j >> 1) & 1 ? 0 : 1) : 0; for (let i = -2; i < 2; i++) img.px(cx + i, y + j, at(IRN, (i === 1 ? 5.4 : i === -2 ? 1.6 : 3.4) - (tw && i > -2 ? 1.2 : 0))); }
  for (const j of [16, 31]) for (let i = -4; i < 4; i++) for (let q = 0; q < 3; q++) img.px(cx + i, y + j + q, at(IRN, (i > 1 ? 5.6 : i < -2 ? 2 : 4) - (q === 2 ? 1.6 : 0)));
  for (const s of [-1, 1]) for (let k = 0; k <= 13; k++) { const x = cx + s * k, yy = FLOOR - 3 - Math.round(9 * Math.sqrt(Math.max(0, 1 - (k / 13) ** 1.5))); for (let q = 0; q < 3; q++) img.px(x - (s > 0 ? 0 : 1), yy + q, at(IRN, (q === 0 ? 5 : 2.6) - (s < 0 ? 0.8 : 0))); }
  img.rect(cx - 15, FLOOR - 2, 5, 2, at(IRN, 2)); img.rect(cx + 10, FLOOR - 2, 5, 2, at(IRN, 3)); img.rect(cx - 2, FLOOR - 4, 4, 4, at(IRN, 2.4));
  for (let i = -12; i < 12; i++) for (let q = 0; q < 3; q++) img.px(cx + i, y + 12 + q + (Math.abs(i) > 9 ? -1 : 0), at(IRN, [5.4, 3.4, 1.4][q]));
  for (const s of [-8, 8]) { for (let i = -5; i < 5; i++) { img.px(cx + s + i, y + 9, at(IRN, i > 1 ? 6 : 4.4)); img.px(cx + s + i, y + 10, at(IRN, 2)); if (Math.abs(i + 0.5) < 3) img.px(cx + s + i, y + 11, at(IRN, 1.4)); }   // the pan
    for (let j = 1; j < 9; j++) for (let i = -2; i < 2; i++) img.px(cx + s + i, y + j, j < 2 ? E.wax[2] : i === -2 ? E.wax[0] : i === 1 ? E.wax[2] : E.wax[1]);
    img.rect(cx + s - 3, y + 7, 1, 3, E.wax[0]); img.rect(cx + s + 2, y + 6, 1, 5, E.wax[1]); }                                                              // the wax run down it
  img.outline(EA[0], { only: (X, Y) => Y < FLOOR && !(Y < y + 2) }); return img;
}
// each iron's light on the wall and the floor: a patch laid over the room while a candle on it burns (tools/art/env.mjs
// candlePools). It lights the stones behind the flames one by one, as the lantern's does (stoneLight)
export function pools() {
  const back = new Img(RW, RH), tiles = new Img(RW, RH), w = wall(), iron = new Img(RW, RH); back.blit(w, 16, TOP); for (const x of IRONS) iron.blit(pricket(x), 0, 0); back.blit(iron, 0, 0); tiles.blit(floor(), 0, FLOOR);
  return candlePools({ back, tiles }, new LightMap(RW, RH), IRONS, (L, cx) => {
    const cy = FLOOR - FY - 5; for (let y = cy - 44; y < FLOOR; y++) for (let x = cx - 44; x < cx + 44; x++) { if (iron.get(x, y) >>> 24) continue; const q = stoneLight(w.ids, x, y, cx, cy, { a: 15, b: 29, rim: 46, warm: 19, sy: 1.1, jit: 16, seed: 401 }); if (!q) continue; L.add(x, y, q.k); if (q.warm) L.cool(x, y); }
    for (let y = 0; y < 2; y++) for (let x = cx - 30; x < cx + 30; x++) if (glintAt(x, y, cx)) L.add(x, FLOOR + y, 1);
  }, lampStep, true);
}

// ---------------------------------------------------------------- the vault over it and the two end walls, in the wall's own stone
export function soffit() {
  const img = new Img(RW, 32);
  lay(img, plan({ x0: 0, x1: RW, y0: -5, rows: [17, 20], min: 40, max: 104, seed: 141, jump: 0 }), { seed: 141, field: (x) => 2.4 + (fbm(x / 150, 2, 5, 2) - 0.5) * 2, plain: 0.7, brown: 0, joint: 0.6 });
  for (let x = 0; x < RW; x++) { img.px(x, 31, at(ST, 0)); img.px(x, 30, at(ST, hash(x >> 3, 2, 6) < 0.3 ? 3 : 4)); dk(img, x, 29, 1); }
  // the piers carry up through it as ribs, and it is tied across with iron where the engine hangs its weight
  for (const [x, w] of [[100, 28], [320, 32], [464, 32], [628, 28], [1152, 32]]) for (let y = 0; y < 32; y++) for (let i = -9; i < w + 9; i++) { let t = 3; if (i === -9) t = 1; else if (i === w + 8) t = 6; else if (y % 16 === 9) t = 1.6; if (y > 28) t = y === 31 ? 0 : t + 1; img.px(x + i, y, at(ST, t)); }
  for (const x of [772, 966]) { for (let y = 0; y < 32; y++) for (let i = 0; i < 9; i++) img.px(x + i, y, at(IRN, (i === 8 ? 4.6 : i === 0 ? 1 : 2.8) - (y > 29 ? 1 : 0))); for (const y of [6, 21]) img.rect(x + 3, y, 3, 3, at(IRN, 5.4)); }
  return img;
}
export function endWall(side, foot) {
  const img = new Img(16, FLOOR - TOP), rows = [19, 23, 17, 21, 25, 18, 22, 20, 26, 19, 24, 21, 27, 23, 31]; let y = 0;
  rows.forEach((h, r) => { block(img, { x: side < 0 ? -9 + (r % 2) * 5 : 0 - (r % 2) * 3, y, w: side < 0 ? 25 - (r % 2) * 5 : 28, h: Math.min(h, img.h - y), id: 1200 + r + side }, ST, 3 + (hash(r, side, 4) < 0.3 ? 1 : 0), { seed: 19, plain: 0.7 }); y += h; });
  for (let j = 0; j < img.h; j++) { img.px(side < 0 ? 15 : 0, j, at(ST, side < 0 ? (hash(j >> 3, 7, 2) < 0.25 ? 5 : 6) : 1)); dk(img, side < 0 ? 0 : 15, j, 2); dk(img, side < 0 ? 1 : 14, j, 1); }
  return foot ? img.crop(0, 304 - TOP, 16, 64) : img.crop(0, 0, 16, 304 - TOP);
}
// What is round the doorway in an end wall: this wall's own granite, laid as its piers are. A post of long and short
// blocks on a plinth, a corbel at its head, one great lintel run out over the shut leaf, and a weathered stone lying on
// that to throw the drip off the door. The opening (72 high under the lintel), the post's face (9 px into the room, where
// src/doorkinds.js hangs the leaf) and the dark of the way through are those of every built doorway (tools/art/tiles.mjs doorSet).
export function doorway(side) {
  const img = new Img(RW, RH), W = side < 0, D = E.deep, X = (i) => (W ? i : RW - 1 - i), LIN = FLOOR - 72, sd = W ? 23 : 29;   // i: how far in from the end of the room
  const stone = (i0, i1, y, h, b, id) => block(img, { x: W ? i0 : RW - i1, y, w: i1 - i0, h, id: 1300 + id + (W ? 0 : 50) }, ST, b, { seed: sd, plain: 0.55, joint: 0.8 });
  for (let y = LIN; y < FLOOR; y++) for (let i = 0; i < 16; i++) img.px(X(i), y, D[y >= FLOOR - 4 ? 2 : y < LIN + 4 || i < 9 || i === 15 ? 0 : 1]);
  let y = LIN + 6, n = 0; for (const h of [15, 19, 13, 12]) { stone(16, 25, y, h, 5 + (n === 1 ? 1 : 0), n++); y += h; } stone(15, 26, y, FLOOR - y, 5, 9);
  for (let j = LIN + 6; j < y; j++) { img.px(X(24), j, at(ST, W ? (hash(j >> 3, 3, sd) < 0.25 ? 5 : 6) : 2)); img.px(X(16), j, at(ST, W ? 1 : 5)); }        // the arris that looks at the light, and the one that does not
  stone(15, 27, LIN, 6, 6, 11); stone(4, 38, LIN - 13, 13, 6, 12);
  for (let i = 27; i < 37; i++) img.px(X(i), LIN - 1, at(ST, 0));                                                                       // the drip cut under its end
  // the weathering: its slope takes the light in the west, and lies in its own shade in the east
  for (let j = 0; j < 14; j++) { const e = 17 + Math.round(j * 1.3); for (let i = 4; i < e; i++) { const s = e - i; let t = s < 3 ? (W ? 7 : 4) - (hash(j >> 1, 6, sd) < 0.3 ? 1 : 0) : s < 5 ? (W ? 5 : 4) : 4 - (hash(i >> 2, j >> 2, sd) < 0.2 ? 1 : 0); if (j === 13) t = 1; img.px(X(i), LIN - 27 + j, at(ST, t)); } }
  F.despeckle(img, {}); img.outline(E.stone[0], { only: (x, yy) => yy < FLOOR && (W ? x > 15 : x < RW - 16) });
  return img.crop(W ? 0 : RW - 40, LIN - 28, 40, 100);
}
