// Undercroft backdrops 6 to 10: the grain vault, the well chamber, the breach, the corridor of arches, the press hall.
import { Scene, W, H, Ea, Hh, Wd, I, Sk, GL, Lf, Gr, CP, Bz, WX, Rg, Bn, E, Z, bricks, ashlar, pool, shaft, darken, vignette, archHole, archRing, column, caskEnd, caskSide, cresset, chain, water, moss, root, flags, idx, hash, lift, cool, up, dn, Img, Shape, render, flame, clamp, sphere } from './undercroft_kit.mjs';
import { bayer } from './px.mjs';

const finish = (S, v = 2) => { vignette(S, v); return S.img; };
// a groined vault seen from below: ribs rising from the capitals and crossing, the webs between them in dark brick
function groin(S, x0, x1, ySpring, yCrown, base, o = {}) { const w = x1 - x0, cx = (x0 + x1) / 2;
  for (let x = x0; x < x1; x++) { const u = (x - cx) / (w / 2), yTop = ySpring - (ySpring - yCrown) * Math.sqrt(Math.max(0, 1 - u * u)); for (let y = 0; y < Math.floor(Math.max(0, ySpring)); y++) { if (y > yTop - 0.5 && false) continue; } }
  // the two diagonal ribs and the wall ribs, as arcs
  const arc = (xa, xb, ya, yb_, rise, t) => { const n = Math.abs(xb - xa) * 2; for (let i = 0; i <= n; i++) { const s = i / n, x = xa + (xb - xa) * s, y = ya + (yb_ - ya) * s - Math.sin(s * Math.PI) * rise; for (let j = 0; j < t; j++) S.px(Math.round(x), Math.round(y) + j, idx(Hh, base + (j === 0 ? 1 : j === t - 1 ? -1 : 0) + (s > 0.5 ? 1 : 0))); } };
  arc(x0, x1, ySpring, ySpring, ySpring - yCrown, 7); arc(x0, x1, yCrown + 28, yCrown + 28, 28, 5);
  arc(x0, cx, ySpring, yCrown - 2, 0, 6); arc(cx, x1, yCrown - 2, ySpring, 0, 6);
  for (let j = -2; j < 7; j++) for (let i = -7; i < 8; i++) if (Math.hypot(i, j * 1.2) < 7) S.px(cx + i, yCrown + j - 3, idx(Hh, base + (i > 2 ? 2 : i < -3 ? 0 : 1)));
}
// the bright diagonal pillar of light from a high opening to the floor, banded and flecked
function moonShaft(S, xTop0, xTop1, yTop, xBot0, xBot1, yBot, steps = 3) { shaft(S, [[xTop0, yTop], [xTop1, yTop], [xBot1, yBot], [xBot0, yBot]], steps, { fall: (x, y) => 1 - ((y - yTop) / (yBot - yTop)) * 0.55, fn: (c, k) => { const w = lift(c, k); return w; } }); }

// ============================================================ 6. the grain vault
export function grain() {
  const S = new Scene(11);
  bricks(S, 0, 0, W, H, Ea, 2, { bw: 16, bh: 8, seed: 12, vary: 1 });
  // three groined bays overhead
  for (let b = 0; b < 3; b++) { const x0 = b * 214 - 4, x1 = x0 + 222; for (let y = 0; y < 128; y++) for (let x = x0; x < x1; x++) { const u = (x - (x0 + x1) / 2) / ((x1 - x0) / 2), top = 128 - 100 * Math.sqrt(Math.max(0, 1 - u * u)); if (y > top) S.px(x, y, idx(Ea, 1 + ((x + y * 2) % 13 === 0 ? 1 : 0) - (y > 100 ? 0 : 0) - (Math.abs(u) > 0.8 ? 1 : 0))); } }
  for (let b = 0; b < 3; b++) { const x0 = b * 214 - 4, x1 = x0 + 222; groin(S, x0, x1, 128, 26, 3); }
  for (let b = 0; b <= 3; b++) { const x = b * 214 - 4; column(S, x, 118, 292, 30, Hh, 3, { cap: 14, base: 12, flute: 8 }); }
  // an opening in the middle bay's web, a grating, moon through it
  const gx = 321 - 3, gy = 54; for (let y = gy; y < gy + 20; y++) for (let x = gx - 22; x < gx + 22; x++) { const bar = (x - gx) % 7 === 0 || (y - gy) % 8 === 0 || y === gy + 19; S.px(x, y, bar ? idx(I, 2 + (x > gx ? 1 : 0)) : idx(E.marble, 4 + (y < gy + 8 ? 1 : 0))); }
  for (let x = gx - 24; x < gx + 24; x++) { S.px(x, gy - 1, idx(Hh, 2)); S.px(x, gy + 20, idx(Hh, 1)); }
  moonShaft(S, gx - 22, gx + 22, gy + 20, gx - 120, gx - 52, 292, 3);
  // sacks heaped at the sides, a grain bin, a drift of wheat in the shaft's foot
  const heap = (cx, yb, hw, hh, R, b) => { for (let x = cx - hw; x < cx + hw; x++) { const u = (x - cx) / hw, top = yb - hh * Math.sqrt(Math.max(0, 1 - u * u)); for (let y = Math.floor(top); y < yb; y++) { const k = (y - top) / hh; S.px(x, y, idx(R, b + (u > 0.2 ? 1 : 0) + (k < 0.12 ? 1 : 0) - (k > 0.8 ? 1 : 0))); } } };
  flags(S, 292, H, Ea, 2, { seed: 13, bw: 46, bh: 12 }); for (let x = 0; x < W; x++) { S.px(x, 292, idx(Hh, 4)); S.px(x, 293, idx(Hh, 2)); }
  const sack = (x, y, w, h, s) => { const r = new Shape(W, H); for (let j = 0; j < h; j++) { const v = j / (h - 1), bl = Math.round(Math.sin(v * Math.PI * 0.9 + 0.2) * 2); r.rect(x - bl, y + j, w + bl * 2, 1, 1); } render(S.img, r, { 1: { R: Rg, b: 2, mode: 'cyl', tone: (xx, yy) => (hash(xx >> 1, yy >> 2, s) < 0.1 ? -1 : 0) } }); S.px(x + 2, y + 2, idx(Rg, 1)); for (let i = 0; i < 4; i++) S.px(x + w - 4 + i, y + 1 + (i >> 1), idx(Rg, 4)); };
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6 - r; c++) sack(14 + c * 20 + r * 10, 262 - r * 20, 15, 22, r * 7 + c);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5 - r; c++) sack(520 + c * 20 - r * 6 + r * 10 - 18, 262 - r * 20, 15, 22, r * 5 + c + 30);
  heap(198, 294, 70, 26, E.bronze, 3); for (let x = 140; x < 260; x += 3) { const y = 270 + Math.floor(hash(x, 2, 2) * 10); if (S.get(x, y) >>> 24 && hash(x, y, 5) < 0.3) S.px(x, y, idx(E.bronze, 5)); }
  pool(S, 198, 290, 100, 24, 3, { up: 1 }); pool(S, gx - 86, 240, 60, 120, 2);
  for (const x of [112, 480]) { chain(S, x, 128, 170); const l = new Shape(W, H); l.poly([[x - 7, 170], [x + 7, 170], [x + 5, 184], [x - 5, 184]], 1); render(S.img, l, { 1: { R: I, b: 2, mode: 'cyl' } }); const f = new Img(24, 34); flame(f, 12, 34, 12); S.img.blit(f, x - 12, 180 - 34); pool(S, x, 190, 90, 90, 3, { under: true }); }
  return finish(S, 2);
}

// ============================================================ 7. the well chamber
export function well() {
  const S = new Scene(13);
  // a round room: the wall curving in, courses bending with it
  bricks(S, 0, 0, W, H, Ea, 2, { bw: 16, bh: 8, seed: 14, vary: 1 });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = (x - 320) / 320; if (Math.abs(u) > 0.62) { const k = Math.floor((Math.abs(u) - 0.62) / 0.14); const c = S.get(x, y); if (c >>> 24) S.px(x, y, cool(c, -Math.min(2, k))); } }
  // the dome opening, with the sky in it: night bands, the moon, two stars
  const ox = 320, oy = 38, orx = 58, ory = 22;
  for (let y = 0; y < 76; y++) for (let x = ox - 70; x < ox + 70; x++) { const dx = (x + 0.5 - ox) / orx, dy = (y + 0.5 - oy) / ory, d = Math.hypot(dx, dy); if (d < 1) { const t = Math.min(7, 2 + Math.floor((y / 76) * 5 + (bayer(x, y) - 0.5) * 0.9)); S.px(x, y, idx(Sk, t)); } else if (d < 1.28) S.px(x, y, idx(Hh, d < 1.1 ? 5 : d < 1.2 ? 3 : 2)); }
  sphere(S.img, 338, 30, 9, E.marble, 6); sphere(S.img, 342, 28, 7, E.marble, 7);
  for (const [x, y] of [[292, 26], [304, 46], [358, 48], [284, 40]]) { S.px(x, y, idx(E.marble, 6)); S.px(x + 1, y, idx(E.marble, 4)); }
  // the shaft of light from it, falling to the well's mouth
  shaft(S, [[ox - 58, oy + 20], [ox + 58, oy + 20], [ox + 78, 292], [ox - 78, 292]], 3, { fall: (x, y) => 1 - (y - 58) / 300 });
  // the well: a stone drum, a windlass frame, a bucket on its rope, the black mouth
  const wy = 238; for (let y = wy; y < 292; y++) for (let x = 250; x < 390; x++) { const u = (x - 250) / 140, k = (y - wy) / 54; let t = 3 + (u < 0.14 ? -1 : u < 0.4 ? 0 : u < 0.62 ? 1 : u < 0.82 ? 2 : 1); if ((y - wy) % 13 === 12) t -= 2; if (((x * 0.6 + Math.floor((y - wy) / 13) * 17) % 24) < 1) t -= 1; if (y === wy) t += 1; S.px(x, y, idx(Hh, t)); }
  for (let x = 248; x < 392; x++) for (let y = wy - 10; y < wy + 2; y++) { const u = (x - 248) / 144; S.px(x, y, idx(Hh, y === wy - 10 ? 7 : y < wy - 8 ? 6 : y < wy - 2 ? 5 + (u > 0.7 ? 0 : -1) : 3)); }
  for (let x = 254; x < 386; x++) for (let y = wy - 8; y < wy - 3; y++) { const e = ((x - 320) / 66) ** 2 + ((y - (wy - 5)) / 3) ** 2; if (e < 1) S.px(x, y, idx(Ea, 0)); }
  const post = (x) => { for (let y = 104; y < wy; y++) { S.px(x, y, idx(Wd, 2)); S.px(x + 1, y, idx(Wd, 4)); S.px(x + 2, y, idx(Wd, 5)); S.px(x + 3, y, idx(Wd, 3)); S.px(x + 4, y, idx(Wd, 1)); } for (let y = 118; y < 138; y++) { S.px(x + (x < 320 ? 5 : -4), y + (x < 320 ? y - 118 : 118 - y) * 0 , idx(Wd, 3)); } };
  post(270); post(361);
  for (let y = 100; y < 110; y++) for (let x = 262; x < 378; x++) S.px(x, y, idx(Wd, y === 100 ? 5 : y < 104 ? 4 : y < 108 ? 3 : 1));
  const rl = new Shape(W, H); rl.rect(276, 132, 82, 16, 1); render(S.img, rl, { 1: { R: Wd, b: 3, mode: 'cylH' } }); for (let x = 278; x < 356; x += 6) { S.px(x, 138, idx(Wd, 1)); S.px(x, 142, idx(Wd, 2)); }
  for (const x of [276, 357]) for (let y = 132; y < 148; y++) S.px(x, y, idx(I, y < 138 ? 4 : 2));
  for (let a = 0; a < 5; a++) { S.px(361 + 7 + a * 2, 140 - a, idx(Wd, 4)); } const hl = new Shape(W, H); hl.rect(364, 136, 10, 3, 1); hl.rect(372, 128, 3, 18, 1); render(S.img, hl, { 1: { R: Wd, b: 4, mode: 'box' } });
  for (let y = 148; y < wy - 8; y++) { S.px(315, y, idx(Rg, 3 + (y >> 1) % 2)); S.px(316, y, idx(Rg, 1)); }
  const bk = new Shape(W, H); bk.poly([[304, wy - 40], [326, wy - 40], [323, wy - 18], [307, wy - 18]], 1); render(S.img, bk, { 1: { R: Wd, b: 3, mode: 'cyl' } }); for (let x = 305; x < 325; x++) { S.px(x, wy - 38, idx(I, x > 315 ? 4 : 2)); S.px(x, wy - 24, idx(I, 2)); } for (let x = 308; x < 322; x++) S.px(x, wy - 41, idx(Wd, 1));
  // wet flags, a puddle that holds the shaft
  flags(S, 292, H, Ea, 2, { seed: 15, bw: 50, bh: 14 }); for (let x = 0; x < W; x++) { S.px(x, 292, idx(Hh, 4)); S.px(x, 293, idx(Hh, 2)); }
  for (const [px, py, pw] of [[190, 318, 80], [400, 326, 120]]) for (let y = py; y < py + 14; y++) for (let x = px; x < px + pw; x++) { const e = ((x - px - pw / 2) / (pw / 2)) ** 2 + ((y - py - 7) / 7) ** 2; if (e < 1) S.px(x, y, idx(GL, e > 0.7 ? 1 : y < py + 6 ? 2 : (x + y) % 9 === 0 ? 4 : 1)); }
  // roots down round the opening, ivy and moss on the wall
  for (let k = 0; k < 15; k++) root(S, 230 + k * 12 + (k % 3) * 3, 0, 20 + hash(k, 4, 4) * 60, k + 2, k % 3 ? 1 : 2);
  for (let k = 0; k < 7; k++) moss(S, 40 + k * 90 + (k % 2) * 14, 60 + (k % 3) * 20, 14, 10 + (k % 3) * 5, k + 9);
  { cresset(S, 548, 150, { h: 15 }); pool(S, 548, 170, 130, 120, 4, { under: true }); }
  return finish(S, 2);
}

// ============================================================ 8. the breach
export function breach() {
  const S = new Scene(15);
  bricks(S, 0, 0, W, H, Ea, 2, { bw: 16, bh: 8, seed: 16, vary: 1.2 });
  // the hole in the vault: a ragged mouth to the night, the earth above it layered
  const cx = 330, mouth = (y) => 150 - 96 * Math.sqrt(Math.max(0, 1 - ((y - 20) / 190) ** 2)) * (0.8 + 0.2 * hash(y >> 2, 6, 3));
  for (let y = 0; y < 215; y++) { const hw = Math.round(mouth(y) * (y < 96 ? 1.02 : 1)); for (let x = cx - hw; x < cx + hw; x++) { const t = Math.min(7, 1 + Math.floor((y / 215) * 6 + (bayer(x, y) - 0.5) * 0.9)); S.px(x, y, idx(Sk, 7 - t + 0)); } }
  // the earth rim: strata, stones, bricks fractured, roots in it
  for (let y = 0; y < 230; y++) for (let x = 0; x < W; x++) { const hw = Math.round(mouth(y)), d = Math.abs(x - cx) - hw; if (d >= 0 && d < 12 + (hash(y >> 1, 3, 2) * 8 | 0)) { const strata = Math.floor((y + (x > cx ? 3 : 0)) / 9) % 3; S.px(x, y, idx(Ea, 1 + strata + (d < 2 ? 1 : 0) + (hash(x >> 2, y >> 2, 3) < 0.1 ? -1 : 0) + (x > cx ? 1 : 0))); } }
  // moon and cloud in the hole, stars, a bat
  sphere(S.img, 392, 70, 17, E.marble, 6); sphere(S.img, 399, 66, 13, E.marble, 7); for (let y = 64; y < 78; y++) for (let x = 372; x < 408; x++) if (S.get(x, y) === 0) { }
  for (let x = 285; x < 420; x++) for (let y = 100; y < 112; y++) { const c = S.get(x, y); if (Sk.includes(c) && Math.sin((x - 285) * 0.1 + y * 0.25) > 0.2) S.px(x, y, idx(Sk, 3 + (y < 106 ? 1 : 0))); }
  for (let k = 0; k < 18; k++) { const x = cx - 110 + Math.floor(hash(k, 5, 2) * 220), y = 8 + Math.floor(hash(k, 6, 2) * 150); if (Sk.includes(S.get(x, y))) { S.px(x, y, idx(E.marble, 6)); if (k % 4 === 0) { S.px(x + 1, y, idx(E.marble, 4)); S.px(x, y + 1, idx(E.marble, 3)); } } }
  // the moonlight falling on the rubble
  shaft(S, [[cx - 100, 150], [cx + 100, 150], [cx + 160, 300], [cx - 160, 300]], 3, { fall: (x, y) => 1 - (y - 150) / 190 });
  // rubble: a heap of fallen blocks, earth and brick, the lit upper edges
  const rub = (x, y, w, h, s) => { const r = new Shape(W, H); r.poly([[x + w * 0.1, y + h * 0.4], [x + w * 0.4, y], [x + w * 0.85, y + h * 0.15], [x + w * 0.92, y + h * 0.5], [x + w * 0.3, y + h * 0.55]], 1); r.poly([[x, y + h], [x + w * 0.1, y + h * 0.4], [x + w * 0.3, y + h * 0.55], [x + w * 0.92, y + h * 0.5], [x + w, y + h]], 2); render(S.img, r, { 1: { R: Hh, b: 4 - (s % 2), mode: 'box', hi: 1 }, 2: { R: Hh, b: 1 + (s % 2), mode: 'box', hi: 0 } }); };
  flags(S, 300, H, Ea, 2, { seed: 17, bw: 46, bh: 12 });
  const heapPts = [[60, 330], [150, 288], [250, 262], [330, 252], [420, 266], [510, 292], [620, 332]];
  for (let x = 40; x < 640; x++) { let top = 340; for (let i = 0; i + 1 < heapPts.length; i++) if (x >= heapPts[i][0] && x <= heapPts[i + 1][0]) top = heapPts[i][1] + (heapPts[i + 1][1] - heapPts[i][1]) * (x - heapPts[i][0]) / (heapPts[i + 1][0] - heapPts[i][0]);
    for (let y = Math.round(top); y < 345; y++) { const k = y - top; S.px(x, y, idx(Ea, 2 + (k < 3 ? 2 : 0) + (hash(x >> 2, y >> 2, 4) < 0.18 ? 1 : 0) - (k > 24 ? 1 : 0))); } }
  for (let k = 0; k < 16; k++) { const x = 90 + k * 34 + (k % 3) * 6, y = 290 - Math.sin((x - 60) / 560 * Math.PI) * 38 + (k % 4) * 9 + 10; rub(x, y, 30 + (k % 3) * 10, 22 + (k % 2) * 8, k); }
  for (let x = 0; x < 60; x++) for (let y = 330; y < H; y++) S.px(x, y, idx(Ea, 1));
  pool(S, 330, 262, 170, 60, 4, { up: 1 });
  // roots and ivy hanging from the rim, and one root crossing the hole
  for (let k = 0; k < 16; k++) { const x = cx - 150 + k * 20, y = Math.round(mouth(Math.floor(hash(k, 7, 7) * 90))) ; if (k % 2 && Math.abs(x - cx) > 125) root(S, x, 4 + (k % 4) * 4, 20 + hash(k, 3, 3) * 50, k + 4, 2); }
  for (let k = 0; k < 12; k++) moss(S, 90 + k * 40, 8 + (k % 4) * 10, 18, 22 + (k % 3) * 8, k + 3);
  // broken ribs: two arcs of masonry that end in the hole
  for (const s of [-1, 1]) for (let i = 0; i < 90; i++) { const x = cx + s * (100 + i), y = 200 - i * 0.9 - Math.sin(i * 0.05) * 3; for (let j = 0; j < 6; j++) S.px(Math.round(x), Math.round(y) + j, idx(Hh, 3 + (j === 0 ? 2 : j > 4 ? -1 : 0) + (s > 0 ? 1 : 0))); }
  { cresset(S, 52, 168, { h: 15 }); pool(S, 52, 188, 110, 110, 3, { under: true }); }
  return finish(S, 2);
}

// ============================================================ 9. the corridor of arches
export function arches() {
  const S = new Scene(17), cx = 320, N = 9, floorY = 262;
  // the walls of the passage between the ribs: dark brick that cools as it recedes
  bricks(S, 0, 0, W, H, Sk, 2, { bw: 16, bh: 8, seed: 21, vary: 0.8, mortar: 1 });
  const geom = (k) => { const s = Math.pow(0.8, k), hw = 300 * s, yb = floorY - 150 * s - 10 * s; return { s, hw, yb, rise: hw * 0.8, ring: Math.max(5, 30 * s) }; };
  // the far end: a small door, its warmth held low
  const gF = geom(N - 1); archHole(S, cx, gF.yb, gF.hw, floorY, (x, y) => idx(Hh, 3 + (y > gF.yb + 6 ? 1 : 0)), { rise: gF.rise });
  for (let k = N - 1; k >= 0; k--) { const { s, hw, yb, rise, ring } = geom(k), R = k < 3 ? Hh : k < 6 ? Ea : Sk, base = k < 3 ? 3 : k < 6 ? 3 : 4, n = 11;
    // the piers each arch springs from: a stepped column of ashlar either side, down to the floor
    for (const sx of [-1, 1]) { const px0 = Math.round(cx + sx * (hw + ring * 0.5) - ring * 0.5), pw = Math.round(ring);
      for (let y = Math.floor(yb); y < floorY; y++) for (let i = 0; i < pw; i++) { const lit = sx > 0 ? i > pw * 0.55 : i > pw * 0.7; S.px(px0 + i, y, idx(R, base + (lit ? 1 : i < 1 ? -1 : 0) - ((y - Math.floor(yb)) % Math.max(4, Math.round(12 * s)) === 0 ? 1 : 0))); } }
    for (let y = Math.max(0, Math.floor(yb - rise - ring - 2)); y < yb + 1; y++) for (let x = Math.floor(cx - hw - ring - 2); x < cx + hw + ring + 2; x++) { const dx = x + 0.5 - cx, e = Math.hypot(dx / hw, (y + 0.5 - yb) / rise); if (e < 1 || e > 1 + ring / hw) continue;
      const ang = Math.atan2(yb - y, dx), seg = Math.floor(ang / (Math.PI / n)), t = (e - 1) * hw / ring; let c = base + (dx > 0 ? 1 : 0) + (seg % 2 ? 0 : -1); if (t < 0.15) c += 1; else if (t > 0.85) c -= 1; if (seg === Math.floor(n / 2) && Math.abs(dx) < ring * 0.6) c = base + 2 - Math.floor(t * 2);   // the keystone
      if (Math.abs(((ang / (Math.PI / n)) % 1)) < 0.06) c -= 1; S.px(x, y, idx(R, c)); }
    // shade what lies behind this arch's face: the nearer the arch, the more of the passage is dark
    if (k > 0) darken(S, cx - hw, yb - rise, cx + hw, floorY, 0, {}); }
  // the floor: flat bands of flagstone, each band a little paler toward us, joints staggered
  for (let y = floorY; y < H; y++) { const r = Math.floor(Math.pow((y - floorY) / (H - floorY), 1.4) * 9), ry0 = floorY + Math.round(Math.pow(r / 9, 1 / 1.4) * (H - floorY)), edge = y === ry0; const bw = 30 + r * 10;
    for (let x = 0; x < W; x++) { const bx = Math.floor((x + r * 23) / bw), hv = hash(bx, r, 3); S.px(x, y, idx(Ea, 1 + Math.min(2, Math.floor(r / 3)) + (edge ? 1 : (x + r * 23) % bw === 0 ? -1 : hv < 0.2 ? -1 : hv > 0.85 ? 1 : 0))); } }
  for (let x = 0; x < W; x++) { S.px(x, floorY, idx(Hh, 4)); S.px(x, floorY + 1, idx(Ea, 1)); }
  // light: the door's, kept dim, and a cresset on each of the two nearest piers
  pool(S, cx, floorY - 20, 70, 50, 2, { up: 1 });
  for (const sx of [-1, 1]) for (const k of [1, 3]) { const g = geom(k), x = cx + sx * (g.hw + g.ring * 0.5), y = g.yb + 30 * g.s * 2; cresset(S, x, y, { h: Math.round(16 * g.s + 4) }); pool(S, x, y + 18, 100 * g.s + 30, 90 * g.s + 30, 3, { under: true }); }
  return finish(S, 2);
}

// ============================================================ 10. the press hall
export function presshall() {
  const S = new Scene(19);
  bricks(S, 0, 0, W, H, Ea, 2, { bw: 18, bh: 9, seed: 19, vary: 1.1 });
  // roof trusses: tie beams, king posts, struts, braces
  const truss = (x0, x1) => { const cx = (x0 + x1) / 2; const beam = (xa, ya, xb, yb_, t, b) => { const n = Math.ceil(Math.hypot(xb - xa, yb_ - ya)); for (let i = 0; i <= n; i++) { const x = xa + (xb - xa) * i / n, y = ya + (yb_ - ya) * i / n; for (let j = 0; j < t; j++) for (let a = 0; a < 2; a++) S.px(Math.round(x + a), Math.round(y) + j, idx(Wd, b + (j === 0 ? 2 : j > t - 3 ? -1 : 0) + (a ? 1 : 0))); } };
    beam(x0, 96, x1, 96, 16, 3); beam(x0, 96, cx, 12, 12, 3); beam(cx, 12, x1, 96, 12, 3); beam(cx, 12, cx, 96, 10, 3); beam(x0 + 20, 96, cx - 4, 40, 8, 2); beam(x1 - 20, 96, cx + 4, 40, 8, 2);
    for (const [x, y] of [[x0 + 8, 100], [x1 - 8, 100], [cx, 52], [cx, 90]]) { S.px(x, y, idx(I, 5)); S.px(x + 1, y, idx(I, 3)); S.px(x, y + 1, idx(I, 2)); } };
  truss(-30, 330); truss(310, 670);
  for (let y = 110; y < 120; y++) for (let x = 0; x < W; x++) S.px(x, y, idx(Wd, y === 110 ? 5 : y < 114 ? 4 : y < 118 ? 3 : 1));
  // the great press at the left: two timber posts, a beam, a screw as thick as a man, a vat beneath
  const px0 = 70; for (let y = 60; y < 296; y++) for (const x of [px0, px0 + 170]) for (let i = 0; i < 22; i++) S.px(x + i, y, idx(Wd, 2 + (i < 3 ? -1 : i < 8 ? 0 : i < 15 ? 1 : i < 19 ? 2 : 1) + (hash(i >> 1, y >> 3, 2) < 0.12 ? -1 : 0)));
  for (let y = 54; y < 82; y++) for (let x = px0 - 14; x < px0 + 206; x++) S.px(x, y, idx(Wd, y < 57 ? 5 : y < 66 ? 4 : y < 76 ? 3 : y < 80 ? 2 : 1));
  const sc = new Shape(W, H); sc.turn(px0 + 96, [[82, 14], [90, 13], [100, 11], [160, 11]], 1); render(S.img, sc, { 1: { R: I, b: 2, mode: 'cyl' } });
  for (let y = 92; y < 160; y += 5) for (let x = px0 + 86; x < px0 + 108; x++) if (S.get(x, y) >>> 24 && (x + y) % 5 > 1) S.px(x, y, idx(I, 1 + (x > px0 + 98 ? 1 : 0)));
  const lv = new Shape(W, H); lv.line(px0 + 20, 92, px0 + 174, 78, 1, 7); render(S.img, lv, { 1: { R: Wd, b: 4, mode: 'cyl' } });
  const vat = (x, y, w, h) => { for (let j = 0; j < h; j++) { const v = j / (h - 1), bl = Math.round(Math.sin(v * Math.PI) * 2); for (let i = -bl; i < w + bl; i++) { const u = (i + bl) / (w + bl * 2); const hoop = j % Math.floor(h / 3) === 3 || j % Math.floor(h / 3) === 4; const seam = (i + bl) % 9 === 8; S.px(x + i, y + j, hoop ? idx(I, 1 + (u > 0.6 ? 2 : 0)) : idx(Wd, 1 + (seam ? -1 : 0) + (u < 0.1 ? -1 : u < 0.4 ? 0 : u < 0.7 ? 1 : u < 0.9 ? 1 : 0) + (j < 3 ? 1 : 0))); } } for (let i = 0; i < w; i++) { S.px(x + i, y, idx(CP, 2 + (i > w * 0.5 ? 1 : 0))); S.px(x + i, y + 1, idx(CP, 1)); } };
  vat(px0 + 28, 204, 140, 92); for (let i = 0; i < 142; i++) S.px(px0 + 28 + i, 203, idx(CP, i % 5 === 0 ? 4 : 3)); for (let x = px0 + 30; x < px0 + 166; x++) { S.px(x, 205, idx(CP, 3)); }
  for (let y = 296; y < 330; y++) for (let x = px0 + 96; x < px0 + 100; x++) S.px(x, y, idx(CP, (y + x) % 3 ? 2 : 3));
  // a row of vats at the right, glowing wine, a ladder against each
  for (let k = 0; k < 2; k++) { const x = 392 + k * 112; vat(x, 218, 92, 78); for (let i = 0; i < 92; i++) { S.px(x + i, 217, idx(CP, i % 6 === 0 ? 5 : 3)); } for (let y = 150; y < 218; y += 2) S.px(x + 52, y, idx(Rg, 3 + (y >> 1) % 2)); }
  // the banner: oxblood with the bell in gold, on the back wall between the trusses
  const bx = 300; for (let y = 120; y < 232; y++) for (let x = bx - 20; x < bx + 22; x++) { const edge = x < bx - 17 || x > bx + 18; const tail = y > 218 && Math.abs(x - bx) < (y - 218) * 1.4 ? 0 : 1; if (y > 218 && Math.abs(x - bx - 1) < (231 - y) * 1.6 ? false : y > 218) continue; S.px(x, y, idx(CP, edge ? 0 : x > bx + 4 ? 2 : 1)); }
  const bl = new Shape(W, H); bl.poly([[bx, 150], [bx + 4, 156], [bx + 5, 172], [bx + 10, 184], [bx - 10, 184], [bx - 5, 172], [bx - 4, 156]], 1); bl.rect(bx - 2, 184, 4, 5, 2); bl.rect(bx - 2, 146, 4, 5, 2); render(S.img, bl, { 1: { R: E.gold, b: 3, mode: 'cyl' }, 2: { R: E.gold, b: 2, mode: 'box' } });
  for (let x = bx - 20; x < bx + 22; x++) { S.px(x, 120, idx(E.gold, 3)); S.px(x, 121, idx(E.gold, 2)); }
  // floor stained red, lamps hung from the tie beams
  flags(S, 296, H, Ea, 2, { seed: 20, bw: 46, bh: 12 }); for (let x = 0; x < W; x++) { S.px(x, 296, idx(Hh, 4)); S.px(x, 297, idx(Hh, 2)); }
  for (let k = 0; k < 24; k++) { const x = Math.floor(hash(k, 3, 3) * W), y = 306 + Math.floor(hash(k, 4, 3) * 40), w = 8 + Math.floor(hash(k, 5, 3) * 26); for (let i = 0; i < w; i++) if ((i + k) % 7) S.px(x + i, y, idx(CP, i > w / 2 ? 2 : 1)); }
  for (const x of [250, 560]) { chain(S, x, 118, 170); const l = new Shape(W, H); l.poly([[x - 8, 170], [x + 8, 170], [x + 6, 186], [x - 6, 186]], 1); render(S.img, l, { 1: { R: I, b: 2, mode: 'cyl' } }); const f = new Img(24, 34); flame(f, 12, 34, 13); S.img.blit(f, x - 12, 181 - 34); pool(S, x, 190, 130, 130, 4, { under: true }); }
  pool(S, px0 + 98, 230, 120, 90, 2); pool(S, 462, 250, 150, 70, 2);
  return finish(S, 2);
}
