// The Oubliette parallax, part A: opaque back walls of the gaol (cell fronts, drains, the cistern, the shaft, the charnel wall).
import { Tx, W, E, hash, at, cl, lit, Dp, St, Wd, Ir, Gr, Mi, Ea, Hl, Fl, Wt, Gl, Bn, Rs, Lt, Rg, Pl, Mo, pn, rr, glow, shaftOn, shade, sink, masonry, flagFloor, strata, moss, streak, damp, strap, bolt, post, beam, oak, chain, chainF, swag, hoop, bar, cellDoor, lantern, torch, flameT, cage, ladder, water, skull, bone, archRing, pier } from './_parallax_kit.mjs';

// ---- 1. cell_doors: a corridor of cell fronts, the doors 72 x 40 in stone jambs between pilasters under a corbel table
export function cellDoors() { const T = new Tx(224), FL = 208;
  masonry(T, 0, 0, W, FL, Dp, 2.2, { bh: 8, seed: 21, wmin: 16, wmax: 30 });
  masonry(T, 0, FL, W, 224, St, 1.6, { bh: 8, seed: 22, wmin: 26, wmax: 44 }); for (let x = 0; x < W; x++) T.px(x, FL, at(St, 3.2));
  for (let x = 0; x < W; x++) { for (let y = 16; y < 24; y++) T.px(x, y, at(St, y === 16 ? 3.6 : y < 22 ? 2.4 : 1.4)); T.px(x, 24, at(Dp, 0)); T.px(x, 25, at(Dp, 0.6)); }
  const kinds = ['grille', 'bars', 'hatch', 'grille', 'bars', 'plank', 'grille', 'hatch'], lamps = [1, 4, 6];
  for (let k = 0; k < 8; k++) { const bx = k * 64, dx = bx + 18, cx = dx + 20, S = k * 13 + 5;
    pier(T, bx, 26, FL, 12, St, 2.2, { seed: S }); T.rect(bx - 2, 26, 16, 3, at(St, 3.2)); T.rect(bx - 2, 29, 16, 1, at(Dp, 0.4)); T.rect(bx - 1, 30, 14, 5, at(St, 1.6)); T.rect(bx + 10, 30, 3, 5, at(St, 2.4));
    archRing(T, cx, 136, 20, 10, 6, { R: St, base: 2.4, n: 7, legs: 72, fill: (x, y) => ((x - dx) % 5 === 2 && y > 128 ? at(Ir, 1.8) : at(Dp, 0.3)) });
    cellDoor(T, dx, 136, 40, 72, { kind: kinds[k], seed: S, b: 1.7 + (k % 3 === 1 ? 0.3 : 0) });
    const pn_ = 1 + ((k * 3) % 5); T.rect(cx - 6, 106, 12, 7, at(Ir, 1.6)); T.rect(cx - 6, 106, 12, 1, at(Ir, 3)); for (let i = 0; i < pn_; i++) T.rect(cx - 5 + i * 2, 108, 1, 4, at(Bn, 1.4)); if (pn_ === 5) T.rect(cx - 5, 109, 9, 1, at(Bn, 1.2));
    if (k === 5) { swag(T, dx + 1, 168, dx + 39, 166, 7, { b: 2.2 }); T.rect(cx - 2, 172, 5, 6, at(Ir, 2.2)); T.rect(cx - 2, 172, 5, 1, at(Ir, 3.4)); T.px(cx, 175, at(Dp, 0)); }
    if (lamps.includes(k)) { const lx = bx + 6; T.rect(lx - 3, 106, 7, 2, at(Ir, 2.8)); const f = lantern(T, lx, 116, { len: 9 }); glow(T, f[0], f[1], 34, 52, 3, { under: true }); }
    if (k % 2 === 0) streak(T, bx + 17 + (k % 4) * 2, 36, 60, S, {}); if (k === 3) moss(T, bx + 14, 36, 8, 12, 4);
    if (k === 2 || k === 7) moss(T, bx + 22, FL, 14, 7, k, { up: true }); }
  sink(T, 0, 70, 3); shade(T, 0, 0, W, 18, 1); sink(T, 188, 224, 2, false); return T; }

// ---- 2. drain_sluices: the wet wall of a drain hall: arched drain mouths, a spout and its fall, a raised sluice board, weeping pipes
export function drainSluices() { const T = new Tx(208), FL = 184;
  masonry(T, 0, 0, W, FL, St, 1.8, { bh: 8, seed: 31, wmin: 14, wmax: 26 }); shade(T, 0, 0, W, FL, 0);
  for (let x = 0; x < W; x++) { for (let y = 0; y < 14; y++) T.px(x, y, at(Dp, 0.6 + (y > 9 ? 0.6 : 0))); }
  for (let k = 0; k < 4; k++) { const bx = k * 128, cx = bx + 64;
    if (k === 0 || k === 2) { // an arched drain mouth with its grating, the water coming out over the sill
      archRing(T, cx, 142, 21, 20, 7, { R: St, base: 2.2, n: 8, legs: 42, fill: () => at(Dp, 0.1) });
      for (let x = cx - 20; x < cx + 20; x++) if ((x - cx + 20) % 5 === 2) for (let y = 124; y < 184; y++) if (T.get(x, y) === at(Dp, 0.1)) T.px(x, y, at(Ir, 2.4 + (x > cx ? 0.5 : 0)));
      for (const yy of [150, 168]) for (let x = cx - 21; x < cx + 21; x++) if (T.get(x, yy) === at(Dp, 0.1) || T.get(x, yy) >>> 24 && (x - cx + 20) % 5 !== 2) T.px(x, yy, at(Ir, 1.6));
      if (k === 2) { // the sluice board raised on its chain
        T.rect(cx - 19, 124, 38, 22, at(Wd, 1.8)); for (let x = cx - 19; x < cx + 19; x += 6) T.rect(x, 124, 1, 22, at(Wd, 0.8)); strap(T, cx - 19, 128, cx + 19, 131, Ir, 2.2); strap(T, cx - 19, 140, cx + 19, 143, Ir, 2.2); chain(T, cx - 1, 84, 124, { b: 2.4 }); hoop(T, cx + 0.5, 82, 4, 2, Ir, 2.8); T.rect(cx - 12, 86, 26, 3, at(Wd, 2.4)); }
      for (let x = cx - 20; x < cx + 20; x++) { const f = Math.floor(hash(x >> 1, 1, 31 + k) * 4); for (let y = 182; y < FL + 6; y++) T.px(x, y, at(Mi, y > 186 ? 1 : 0.4 + (f === 0 ? 0.8 : 0))); } }
    if (k === 1) { // a stone spout high on the wall and the water falling down a green-stained face to a basin
      T.rect(cx - 8, 44, 16, 14, at(St, 2.6)); T.rect(cx - 8, 44, 16, 2, at(St, 3.8)); T.rect(cx - 5, 52, 10, 5, at(Dp, 0.2)); T.rect(cx - 9, 58, 18, 3, at(St, 3.2)); T.rect(cx - 6, 61, 12, 3, at(St, 1.6));
      for (let y = 58; y < 150; y++) { const w = y < 66 ? 4 : 3 + (y > 120 ? 1 : 0); for (let i = 0; i < w; i++) T.px(cx - 2 + i, y, at(Mi, 0.5 + (i === w - 1 ? 1.4 : 0) + (((y >> 2) + i) % 5 === 0 ? 0.8 : 0))); }
      for (let y = 62; y < 148; y++) for (let i = -9; i < 11; i++) { const c = T.get(cx + i, y); if (c >>> 24 && (i < -3 || i > 3) && hash(i + 20, y >> 3, 33) < 0.4 - Math.abs(i) * 0.02) T.px(cx + i, y, Math.abs(i) > 6 ? lit(c, -1) : at(Gr, 1.2 + (i > 0 ? 0.6 : 0))); }
      T.rect(cx - 22, 148, 44, 10, at(St, 2.8)); T.rect(cx - 22, 148, 44, 1, at(St, 4)); T.rect(cx - 19, 150, 38, 4, at(Wt, 2)); T.rect(cx - 19, 150, 38, 1, at(Mi, 1.6)); T.rect(cx - 22, 158, 44, 26, at(St, 1.6)); T.rect(cx - 22, 158, 44, 1, at(St, 3)); T.rect(cx - 12, 168, 24, 16, at(Dp, 0.2)); }
    if (k === 3) { // three small weeping pipes, lime-white runs under each
      for (let i = 0; i < 3; i++) { const px_ = cx - 36 + i * 36, py = 60 + i * 28; T.rect(px_ - 7, py, 14, 10, at(St, 2.8)); T.rect(px_ - 7, py, 14, 1, at(St, 4)); T.ellipse(px_, py + 6, 4, 3, at(Dp, 0)); for (let y = py + 10; y < py + 10 + 38 + i * 12; y++) { const c = T.get(px_ - 1, y); if (c >>> 24) { T.px(px_ - 1, y, lit(c, -1)); T.px(px_, y, at(Mi, 0.6 + (y % 11 < 3 ? 1 : 0))); T.px(px_ + 1, y, lit(c, 1)); } } }
      for (let i = 0; i < 4; i++) moss(T, cx - 50 + i * 28, 104 + (i % 2) * 20, 12, 10, 40 + i); } }
  for (let x = 0; x < W; x++) { for (let y = FL; y < 208; y++) T.px(x, y, y === FL ? at(St, 3.6) : y < FL + 8 ? at(St, 1.6) : at(Dp, 0.3)); }
  water(T, FL + 8, 208, { seed: 5, gain: 3 }); for (let x = 0; x < W; x++) { T.px(x, FL + 8, (x >> 2) % 3 ? at(Mi, 1) : at(Wt, 3)); }
  sink(T, 0, 40, 2); sink(T, 150, 184, 2, false); return T; }

// ---- 3. cistern_arcade: round arches on squat piers over black water, a far arcade behind them, one barred light
export function cisternArcade() { const T = new Tx(232), WL = 176;
  masonry(T, 0, 0, W, WL, Dp, 1.6, { bh: 8, seed: 41, wmin: 12, wmax: 22, vary: 0 });
  for (let k = 0; k < 16; k++) { const cx = k * 32 + 16; archRing(T, cx, 118, 11, 14, 4, { R: Dp, base: 2.2, n: 5, legs: 58, fill: () => at(Dp, 0.1) }); T.rect(cx - 15, 118, 4, 58, at(Dp, 2.3)); }
  shaftOn(T, [[298, 118], [314, 118], [330, 176], [288, 176]], 3, { fall: (x, y) => 1 - (y - 118) / 70, cool: true });
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64, hw = 50;
    archRing(T, cx, 80, 44, 42, 9, { R: St, base: 2.3, n: 10 });
    if (k === 2) { T.rect(cx - 8, 38, 16, 8, at(St, 3)); }
    const px0 = k * 128 + 108, pw = 40; for (let y = 82; y < WL; y++) for (let x = 0; x < pw; x++) { const u = (x + 0.5) / pw; T.px(px0 + x, y, at(St, 2.4 + (u < 0.2 ? -1 : u > 0.78 ? 1 : 0) + ((y - 82) % 8 === 7 ? -1.4 : 0) + ((y - 82) % 8 === 0 ? 0.8 : 0))); }
    T.rect(px0 - 6, 72, pw + 12, 10, at(St, 3.2)); T.rect(px0 - 6, 72, pw + 12, 1, at(St, 4.2)); T.rect(px0 - 6, 81, pw + 12, 1, at(Dp, 0.4)); T.rect(px0 - 2, WL - 7, pw + 4, 7, at(St, 2)); T.rect(px0 - 2, WL - 7, pw + 4, 1, at(St, 3.2));
    for (let i = 0; i < 5; i++) { const sx = cx - 40 + i * 20 + (k * 7) % 9, sl = 3 + (hash(i, k, 8) * 6 | 0); for (let j = 0; j < sl; j++) { T.rect(sx, 36 + 2 + j, 2 - (j > sl - 3 ? 1 : 0) + 0, 1, at(St, 3.2 - j * 0.3)); } }
    moss(T, px0 + 2, WL - 8, 14, 8, 50 + k, { up: true }); if (k % 2) moss(T, cx - 30, 82, 12, 12, 60 + k); }
  for (let x = 0; x < W; x++) for (let y = 0; y < 30; y++) if (!T.get(x, y) >>> 24 || true) { const c = T.get(x, y); if (c >>> 24 && y < 24) T.px(x, y, lit(c, -1)); }
  for (const k of [0, 2]) { const lx = k * 128 + 64 + (k ? 30 : -34), f = lantern(T, lx, 98, { len: 30 }); glow(T, f[0], f[1], 40, 50, 3); }
  water(T, WL, 232, { seed: 7, gain: 3.6, sq: 0.85 }); sink(T, 0, 60, 2); return T; }

// ---- 4. shaft_ladders: the wall of the pit's shaft, rubble courses, iron ladders, landings, hooks, a pulley and its rope
export function shaftLadders() { const T = new Tx(256), FL = 256;
  masonry(T, 0, 0, W, FL, Dp, 2.2, { bh: 6, seed: 51, wmin: 8, wmax: 22, vary: 1 });
  for (let k = 0; k < 14; k++) { const x = Math.floor(hash(k, 1, 52) * W), y0 = 10 + Math.floor(hash(k, 2, 52) * 170); streak(T, x, y0, 30 + Math.floor(hash(k, 3, 52) * 60), k, {}); }
  const L = [[40, 4, 0], [168, 20, 1], [296, 40, 2], [424, 0, 3]];
  for (const [x, top, v] of L) { const h = FL - top - 10; ladder(T, x, top + 6, FL, 14, Ir, 2.2); for (let y = top + 6; y < FL; y += 32) { T.rect(x - 2, y, 4, 3, at(Ir, 3)); T.rect(x + 12, y, 4, 3, at(Ir, 3)); }
    if (v === 0 || v === 2) { const py = v === 0 ? 92 : 150; T.rect(x - 20, py, 54, 6, at(Wd, 2.2)); T.rect(x - 20, py, 54, 1, at(Wd, 3.4)); post(T, x - 16, py + 6, FL, 5, Wd, 1.6); post(T, x + 26, py + 6, FL, 5, Wd, 1.6); bar(T, x - 14, py + 70, x + 28, py + 30, 3, Wd, 1.6); bar(T, x + 28, py + 70, x - 14, py + 30, 3, Wd, 1.5); beam(T, x - 16, py + 100, x + 31, 4, Wd, 1.7); for (let i = 0; i < 5; i++) T.rect(x - 20 + i * 14, py - 22, 2, 22, at(Ir, 2.4)); T.rect(x - 20, py - 22, 54, 2, at(Ir, 3.4)); T.rect(x + 33, py - 22, 2, 22, at(Ir, 2.8)); }
    if (v === 1) { for (let i = 0; i < 3; i++) { const hy = 70 + i * 52; T.rect(x + 28, hy, 4, 4, at(Ir, 2.6)); bar(T, x + 30, hy + 2, x + 40, hy + 2, 2, Ir, 2.6); bar(T, x + 40, hy + 2, x + 40, hy + 12, 2, Ir, 2.6); bar(T, x + 40, hy + 12, x + 36, hy + 16, 2, Ir, 2.6); if (i === 1) { chain(T, x + 38, hy + 14, hy + 26, { b: 2.2 }); T.rect(x + 31, hy + 26, 14, 2, at(Ir, 2.6)); for (let j = 0; j < 12; j++) { const hw = 7 - (j > 8 ? 1 : 0) - (j < 2 ? 0 : 0); T.rect(x + 38 - hw, hy + 28 + j, hw * 2, 1, at(Wd, 1.6 + (j % 5 === 0 ? 1 : 0))); } T.rect(x + 31, hy + 28, 14, 1, at(Ir, 3)); T.rect(x + 31, hy + 39, 14, 1, at(Ir, 2)); } } }
    if (v === 3) { T.rect(x + 22, 120, 26, 4, at(Wd, 2.4)); T.rect(x + 22, 120, 26, 1, at(Wd, 3.6)); for (let i = 0; i < 7; i++) { const cy = 126 + i * 3; T.rect(x + 26 - (i % 2), cy, 18, 3, at(Rg, 1.2 + (i % 3) * 0.4)); } const f = lantern(T, x + 56, 138, { len: 10 }); glow(T, f[0], f[1], 40, 56, 3); } }
  for (const [x, w, y] of [[100, 54, 14], [236, 64, 6], [356, 50, 20], [476, 58, 10]]) { beam(T, x, y, x + w, 8, Wd, 2.4); T.rect(x + 4, y + 8, 3, 10, at(Wd, 1.4)); T.rect(x + w - 8, y + 8, 3, 10, at(Wd, 1.4)); }
  for (const cx of [128, 332]) { hoop(T, cx, 26, 8, 3, Ir, 2.4); for (let a = 0; a < 6; a++) { const an = a * Math.PI / 3 + 0.3; bar(T, cx, 26, cx + Math.cos(an) * 6, 26 + Math.sin(an) * 6, 1, Ir, 2.6); } T.rect(cx - 1, 25, 3, 3, at(Ir, 4)); T.rect(cx - 2, 8, 5, 5, at(Ir, 2.4)); chainF(T, cx - 9, 27, 150, Rg, 1.8); chainF(T, cx + 8, 27, 88 + (cx > 200 ? 20 : 0), Rg, 1.6); T.rect(cx + 5, 88 + (cx > 200 ? 20 : 0), 8, 6, at(Wd, 1.6)); }
  sink(T, 0, 60, 3); sink(T, 212, 256, 2, false); return T; }

export const A = [
  { k: 'cell_doors', title: 'Cell doors between pilasters', paint: cellDoors },
  { k: 'drain_sluices', title: 'Drain mouths, sluice and spout', paint: drainSluices },
  { k: 'cistern_arcade', title: 'Cistern arcade over black water', paint: cisternArcade },
  { k: 'shaft_ladders', title: 'Pit shaft wall with ladders and hooks', paint: shaftLadders },
];
