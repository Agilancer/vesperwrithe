// Bone Yards parallax, part C (roster in _parallax_a.mjs): the dead-house range, the lych-gate wall, and the two interiors (the pyre house, the charnel).
import * as P from './_parallax_kit.mjs';
const { K, W, strip, room, far, graveRow, pn, fb, at, hash, flint, flush, ashlar, band, quoins, slates, gable, yew, yewCol, deadHouse, bierHouse, lychEnd, urn, turf, doorway, darkIn, archTop, brick, soot, ashHeap, lantern, headstone, ironCross, bell,
  Dp, St, Lm, Ea, Gr, Lf, Wd, Ir, Sk, Cd, Mi, As, Bn, Dt, Fl, Hl, Ru, Gb } = P;

// 11: the dead-house and the bier-house behind their yard wall with its cart arch
export const deadHouseRow = strip(224, { top: 0.7, bot: 4.2, moon: [70, 30, 9], stars: 36, wisps: [[48, 150, 300, 4]] }, (c, H) => { const yb = H - 6;
  c.layer(0.55, (B) => { yew(B, 300, yb - 20, { h: 120, w: 140, tw: 28, th: 30, seed: 6, limbs: [] }); yewCol(B, 494, yb - 20, 100, 24, { seed: 5 }); });
  c.layer(0.24, (B) => { deadHouse(B, 20, yb, { w: 196, h: 104, rr: 26, hip: 12, seed: 91, door: 78, vents: [146, 186] }); bierHouse(B, 390, yb, { w: 98, h: 90, dw: 54, dh: 76, seed: 101 });
    // the yard wall between them with a cart arch (a dark way through, 64 tall)
    const wx0 = 226, wx1 = 334; flint(B, wx0, yb - 52, wx1, yb, { seed: 7, ref: yb, gal: true }); band(B, wx0 - 1, wx1 + 1, yb - 55, 3, { b: 1.4 }); const tf = archTop('round', 280, 22, yb - 46); darkIn(B, 258, yb - 70, 302, yb, tf);
    for (let x = 250; x < 310; x++) { const ty = archTop('round', 280, 30, yb - 46)(x); for (let y = ty; y < tf(x) && y < yb - 46; y++) B.px(x, y, at(Lm, 1.3 + (x > 280 ? 0.5 : 0) + (Math.abs(Math.atan2(yb - 46 - y, x + 0.5 - 280) * 5 / Math.PI % 1) < 0.1 ? -1 : 0))); } ashlar(B, 250, yb - 70 + 22, 258, yb, { ch: 8, bw: 8, b: 1.2 }); ashlar(B, 302, yb - 70 + 22, 310, yb, { ch: 8, bw: 8, b: 1.5 });
    for (const [a, b] of [[0, 20], [446, 512]]) { flint(B, a, yb - 40, b, yb, { seed: a + 3, ref: yb }); band(B, a - 1, b + 1, yb - 43, 3, { b: 1.4 }); }
    turf(B, 0, W, yb, H, { flat: true }); });
  c.mist(H - 2, 12, { k: 0.45, seed: 2 }); });

// 12: the flushwork boundary wall round the wrap, the lych-gate end-on in it (its passage dark, 60 x 44), yews and a far bell tower over the coping
export const lychgateWall = strip(224, { top: 0.7, bot: 4.1, moon: [440, 34, 9], stars: 40, wisps: [[30, 110, 120, 7]] }, (c, H) => { const yb = H - 4, wt = yb - 46;
  c.layer(0.6, (B) => { K.bellTower(B, 120, wt + 10, { w: 56, h: 170, seed: 4 }); });
  c.layer(0.4, (B) => { for (const [x, h] of [[40, 130], [186, 120], [330, 140], [470, 110]]) yewCol(B, x, wt + 4, h, 28, { seed: x }); yew(B, 410, wt + 4, { h: 130, w: 130, tw: 26, th: 30, seed: 9, limbs: [] }); });
  c.layer(0.12, (B) => { flush(B, 0, wt, W, yb - 10, { sz: 8, ref: yb - 10 }); flint(B, 0, yb - 10, W, yb, { seed: 3, ref: yb, period: W, ch: 5 }); band(B, 0, W, yb - 12, 2, { b: 1.4 });
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) B.px(x, wt - 6 + j, at(Lm, j === 0 ? 2.6 : j === 5 ? 0.3 : 1.6 + (j < 2 ? 0.4 : 0) - ((x % 24) === 23 ? 1 : 0))); // the saddleback coping in 24 px stones
    for (const px of [96, 224, 352, 480]) { ashlar(B, px - 7, wt - 6, px + 7, yb - 10, { ch: 8, bw: 14, b: 1.2 }); B.rect(px - 9, wt - 12, 18, 6, (x, y) => at(Lm, y === wt - 12 ? 2.4 : 1.4 + (x > px + 6 ? 0.6 : 0))); K.gable(B, px - 9, px + 9, wt - 12, 8, { cope: 1, fill: (a, b2, c2, d, m) => ashlar(B, a, b2, c2, d, { mask: m, b: 1.3 }) }); }
    lychEnd(B, 288, yb, { w: 60, tb: 88, rise: 38 }); });
  c.mist(H - 2, 10, { k: 0.35, seed: 6 }); });

// 13: inside a pyre house: soot-black flint, brick-arched hearths on raised sills (dim embers, painted after), urn shelves, iron rakes on hooks, pale ash on fired-clay flags
export const pyreInterior = room(256, { t: 0 }, (T, H) => { const yb = H - 10, bay = 128;
  flint(T, 0, 0, W, yb, { seed: 9, ref: yb, period: W, dk: -0.6, mort: 0, damp: false }); for (let y = 0; y < 120; y++) for (let x = 0; x < W; x++) if (hash(x >> 1, y >> 2, 3) < 0.9 - y / 140) T.px(x, y, K.lit(T.get(x, y), -1)); // soot thickening up into the dark
  for (let k = 0; k < 4; k++) { const cx = k * bay + 64, hw = 30, ys = yb - 50, tf = archTop('round', cx, hw, ys, { rise: 18 });
    brick(T, cx - hw - 12, tf(cx) - 34, cx + hw + 12, yb, { ref: yb, b: 2.2, seed: k }); // the hearth's brick breast
    for (let y = tf(cx) - 10; y < ys; y++) for (let x = cx - hw - 7; x < cx + hw + 7; x++) { const ty = archTop('round', cx, hw + 7, ys, { rise: 24 })(x); if (y < ty || y >= tf(x)) continue; const ang = Math.atan2(ys - y, x + 0.5 - cx); T.px(x, y, Math.abs(ang * 7 / Math.PI - Math.round(ang * 7 / Math.PI)) < 0.09 ? Dp[0] : at(Hl, 2.9 + (x > cx + hw ? 0.6 : 0))); }
    for (let y = tf(cx); y < yb - 16; y++) for (let x = cx - hw; x < cx + hw; x++) { if (y < tf(x)) continue; const q = (yb - 16 - y) / 60; T.px(x, y, at(Dp, q < 0.15 ? 1 : 0)); }
    brick(T, cx - hw - 4, yb - 16, cx + hw + 4, yb, { ref: yb, b: 2.5, seed: k + 5 }); T.hline(cx - hw - 4, cx + hw + 3, yb - 16, Hl[4]); T.rect(cx - hw, yb - 20, hw * 2, 2, Ir[2]); for (let x = cx - hw + 2; x < cx + hw; x += 5) T.rect(x, yb - 18, 2, 2, Ir[1]);
    T.L.push((TT) => { for (const [dx, dy, w, cc] of [[-10, 22, 4, Hl[3]], [-3, 23, 3, Fl[0]], [5, 22, 4, Hl[3]], [12, 21, 2, Fl[0]]]) TT.rect(cx + dx, yb - dy, w, 2, cc); });
    soot(T, cx, tf(cx) - 34, 70, 60, k);
    // the bay between hearths: an oak shelf of urns at 104, an iron hook rail with a rake and a slice
    const sx = k * bay + 128 - 4; T.rect(sx - 22, yb - 106, 44, 4, (x, y) => at(Wd, y === yb - 106 ? 2.6 : 1.4)); for (const dx of [-17, 17]) { T.rect(sx + dx - 1, yb - 102, 3, 6, Ir[2]); } for (let i = 0; i < 4; i++) urn(T, sx - 15 + i * 10, yb - 106, (i + k) % 4, 1.0);
    T.rect(sx - 14, yb - 84, 28, 2, Ir[2]); for (const [dx, len, kind] of [[-9, 60, 'rake'], [6, 54, 'slice']]) { T.rect(sx + dx, yb - 84, 2, len, at(Ir, 1.8)); if (kind === 'rake') { T.rect(sx + dx - 5, yb - 84 + len, 12, 2, Ir[2]); for (let i = 0; i < 4; i++) T.rect(sx + dx - 5 + i * 3, yb - 82 + len, 1, 3, Ir[1]); } else T.rect(sx + dx - 3, yb - 84 + len, 8, 5, at(Ir, 2)); } }
  for (let x = 0; x < W; x++) for (let y = yb; y < H; y++) T.px(x, y, y === yb ? at(As, 2.4) : at(Hl, 2.2 - (y - yb) * 0.15 + ((x % 31) === 30 ? -1.2 : 0)));
  for (let k = 0; k < 8; k++) ashHeap(T, k * 64 + 20 + hash(k, 1, 2) * 20, yb + 1, 18 + hash(k, 2, 2) * 20, 3 + hash(k, 3, 2) * 4, { seed: k, b: 2 });
  for (const l of T.L) l(T); });

// 14: inside the charnel: lime-washed flint gone smoky, oak racks of coffins three high between flint piers, segmental relieving arches over each bay, a Watch lantern
function coffin(T, x, y, len = 62, h = 16, o = {}) { const R = o.R ?? Wd, b = o.b ?? 1.6; for (let j = 0; j < h; j++) for (let i = 0; i < len; i++) { let t = b + (j === 0 ? 1.2 : j === 3 ? -0.8 : j === h - 1 ? -0.9 : 0) + (i === len - 1 ? 0.6 : i === 0 ? -0.6 : 0); if (j > 3 && j < h - 1 && hash((x + i) >> 3, j >> 1, x) > 0.86) t -= 0.6; T.px(x + i, y + j, at(R, t)); }
  for (const hx of [x + 10, x + len - 14]) { T.rect(hx, y + 7, 4, 1, Ir[3]); T.px(hx, y + 8, Ir[2]); T.px(hx + 3, y + 8, Ir[2]); T.rect(hx, y + 9, 4, 1, Ir[1]); } if (o.plate) T.rect(x + len / 2 - 4, y + 5, 8, 5, (xx, yy) => at(Bn, yy === y + 5 ? 1.6 : 1)); }
export const charnelShelves = room(256, { t: 0 }, (T, H) => { const yb = H - 8, bay = 128;
  flint(T, 0, 0, W, yb, { seed: 13, ref: yb, period: W, mort: 2, dk: -0.2 }); for (let y = 0; y < yb; y++) for (let x = 0; x < W; x++) { const q = y / yb; if (hash(x >> 2, y >> 2, 4) > q * 1.3 + 0.1) T.px(x, y, K.lit(T.get(x, y), -1)); } // lime-wash gone smoky from the top down
  for (let k = 0; k < 4; k++) { const px = k * bay; ashlar(T, px - 10, 0, px + 10, yb, { ch: 9, bw: 20, b: 1.1, seed: k }); for (let y = 0; y < yb; y++) { T.px(px - 10, y, Lm[0]); T.px(px + 9, y, Lm[2]); }
    const cx = px + 64, ys = 70, tf = archTop('round', cx, 54, ys, { rise: 26 }); for (let x = cx - 54; x < cx + 54; x++) { const y0 = tf(x); for (let j = 0; j < 8; j++) { const ang = Math.atan2(ys - (y0 - j), x + 0.5 - cx); T.px(x, y0 - j, Math.abs(ang * 11 / Math.PI - Math.round(ang * 11 / Math.PI)) < 0.07 ? Lm[0] : at(Lm, 1.4 + (j === 7 ? 0.8 : 0) + (x > cx + 40 ? 0.4 : 0))); } }
    // the rack: oak uprights and three shelves, coffins on each, one shelf with a gap
    const rx0 = px + 16, rx1 = px + 112; for (const ux of [rx0, rx1 - 4]) T.rect(ux, ys + 8, 4, yb - ys - 8, (x) => at(Wd, 1.6 + (x === ux + 3 ? 0.9 : x === ux ? -0.6 : 0)));
    for (let s = 0; s < 3; s++) { const sy = yb - 4 - s * 40; T.rect(rx0 - 2, sy, rx1 - rx0 + 4, 4, (x, y) => at(Wd, y === sy ? 2.6 : 1.3)); const n = (k + s) % 3 === 2 ? 1 : 2, len = n === 1 ? 64 : 44;
      for (let i = 0; i < n; i++) coffin(T, rx0 + 6 + i * (len + 2) + (n === 1 ? 10 : 0), sy - 18, len, 18, { b: 1.4 + ((i + s + k) % 3) * 0.3, R: (i + s + k) % 4 === 3 ? Gb : Wd, plate: (i + s) % 2 === 0 }); } }
  T.rect(256 - 2, 90, 4, 8, Ir[2]); lantern(T, 256, 100, { lit: false }); for (let j = 0; j < 5; j++) for (let i = -2; i <= 2; i++) T.px(256 + i, 105 + j, at(Wd, j > 2 ? 3.4 : 2.8));
  for (let x = 0; x < W; x++) for (let y = yb; y < H; y++) T.px(x, y, y === yb ? at(St, 2.6) : at(St, 1.4 + ((x % 37) === 36 ? -1 : 0) - (y - yb) * 0.1)); });

export const ITEMS = [
  { k: 'par_dead_house', title: 'The dead-house and bier-house range', paint: deadHouseRow },
  { k: 'par_lychgate_wall', title: 'The flushwork wall and its lych-gate', paint: lychgateWall },
  { k: 'par_pyre_interior', title: 'Inside a pyre house', paint: pyreInterior },
  { k: 'par_charnel_shelves', title: 'Inside the charnel: racks of coffins', paint: charnelShelves },
];
