// Barracks surfaces, part C: floors (the ground the ward is drilled on).
//  bk_gravel_chalk (256) | bk_clay_parade (128) | bk_stable_brick_straw (128) | bk_mess_planks (128) | bk_bunk_boards (128) | bk_guard_slabs (128) | bk_wallwalk_flags (128) | bk_gate_ruts (128)
import { dt, P, idx, hash, lift, field, mkI, ring, SLATE, LIME, DEAL, GREYD, WARM, HONEY, BUFF, OLDDEAL, BRICK, MORT, GRV, CLAY, STR, CHALK, E, Z, blk, lay, courses, fit, bt, nail, plank, IR, wrap } from './_surfaces_kit.mjs';

// a pebble: a 2..4 px group lit on its top-right
function pebble(im, x, y, w, h, R, t) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (w > 2 && ((i === 0 && j === h - 1) || (i === w - 1 && j === h - 1 && h > 2))) continue; P(im, x + i, y + j, idx(R, t + (j === 0 ? 1 : 0) + (i === w - 1 && w > 2 ? 0 : 0) - (j === h - 1 && h > 1 ? 1 : 0))); } }
// a dash of broken chalk: w long, 2 high, the lit top row
function dash(im, x, y, w) { for (let i = 0; i < w; i++) { P(im, x + i, y, idx(CHALK, 1)); P(im, x + i, y + 1, idx(CHALK, i % 7 === 3 ? 1 : 0)); } }

export const PART_C = [
  // 17. the beaten gravel of the drill yard: tone patches of one earth family, grey stones in 2..4 px groups, a chalk line 2 px wide in broken runs with a crossing tick, boot-scuff arcs 4..8 px
  { k: 'bk_gravel_chalk', title: 'Beaten gravel ruled with chalk and scuffed by boots', kind: 'floor', paint() {
    const S = 256, im = mkI(S, GRV, 3);
    for (let y = 0; y < S; y += 4) for (let x = 0; x < S; x += 4) { const hh = hash(x >> 2, y >> 2, 202), t = 3 + (hh < 0.12 ? -1 : hh > 0.9 ? 1 : 0); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) P(im, x + i, y + j, idx(GRV, t)); }
    // regular gravel: a jittered grid of rounded stones 4 x 3 (lit top, shaded foot), a few of them slate-grey
    for (let gy = 0; gy < 32; gy++) for (let gx = 0; gx < 32; gx++) { const h1 = hash(gx, gy, 205), x = gx * 8 + Math.floor(hash(gx, gy, 206) * 5), y = gy * 8 + Math.floor(hash(gy, gx, 207) * 5), R = h1 < 0.2 ? SLATE : GRV, t = h1 < 0.2 ? 3 : 4 + (h1 > 0.7 ? 1 : 0);
      for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { if ((i === 0 || i === 3) && (j === 0 || j === 2)) continue; P(im, x + i, y + j, idx(R, t + (j === 0 ? 1 : j === 2 ? -2 : 0))); } }
    // chalk: a long drill line 3 px (lit top, shaded foot) in broken runs, a crossing line with a tick, a chalked circle's arc
    const chalk = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, idx(CHALK, j === 0 ? 2 : j === h - 1 ? 0 : 1)); };
    for (const ly of [64, 176]) { let x = 4; while (x < S - 8) { const w = 18 + Math.floor(hash(x, ly, 207) * 22); chalk(x, ly, Math.min(w, S - x - 2), 3); x += w + 5 + Math.floor(hash(x, ly + 1, 208) * 5); } }
    for (let y = 60; y < 184; y += 1) if (y % 12 < 8 && (y < 60 || true)) chalk(150, y, 3, 1);
    for (const [cx, cy, r, a0] of [[40, 120, 11, 3.6], [90, 210, 11, 3.4], [200, 120, 12, 3.7], [226, 30, 10, 3.5], [100, 20, 10, 3.6], [30, 230, 10, 3.5], [180, 230, 11, 3.4]]) for (const [dy, t] of [[0, 7], [1, 5], [2, 1]]) ring(im, cx, cy + dy, r, () => idx(GRV, t), { a0, a1: a0 + 2.4 });
    return im;
  } },
  // 18. packed clay of the parade: smooth, hard, one family, raked in faint long lines, hairline cracks stepping across, a few pressed stones
  { k: 'bk_clay_parade', title: 'Packed clay of the parade ground, raked and cracked', kind: 'floor', paint() {
    const S = 128, im = mkI(S, CLAY, 3), F = field(211, S, 6, 2);
    for (let y = 0; y < S; y += 4) for (let x = 0; x < S; x += 4) { const f = F(x, y), t = 3 + (f > 0.45 ? 1 : f < -0.5 ? -1 : 0); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) P(im, x + i, y + j, idx(CLAY, t)); }
    for (let r = 0; r < 12; r++) { const y = 6 + r * 10, x0 = Math.floor(hash(r, 1, 213) * S), len = 30 + Math.floor(hash(r, 2, 213) * 40); for (let i = 0; i < len; i++) { lift(im, x0 + i, y, -1); lift(im, x0 + i, y + 1, 1); } }
    for (const [x0, y0, n] of [[10, 20, 22], [80, 70, 26], [40, 100, 18]]) { let cx = x0, cy = y0; for (let k = 0; k < n; k++) { for (let q = 0; q < 2; q++) lift(im, cx + q, cy, -2); cx += 2 + (hash(k, x0, 4) < 0.4 ? 1 : 0); cy += hash(k, y0, 5) < 0.5 ? 1 : 0; } }
    return im;
  } },
  // 19. a stable floor: brick laid flat in running bond (16 x 8) under straw in 4..6 px clumps, a damp dark course where the trough drips
  { k: 'bk_stable_brick_straw', title: 'Stable brick in running bond under clumps of straw', kind: 'floor', paint() {
    const S = 128, im = mkI(S, BRICK, 0), rows = Array.from({ length: 16 }, (_, r) => ({ h: 8, w: Array(8).fill(16), off: (r % 2) * 8 }));
    lay(im, 0, rows, (r, n) => [BRICK, bt(hash(r, n, 221), 1, 0.25, 0.85), { M: LIME, mt: 1, e: 0 }]);
    for (let k = 0; k < 16; k++) { const x = Math.floor(hash(k, 1, 223) * S), y = Math.floor(hash(k, 2, 223) * S), L = 10 + Math.floor(hash(k, 3, 223) * 4);
      // a bundle: six parallel stalks lying slightly slanted, a lit top stalk, a dark underside, frayed ends, one binding band
      for (let r = 0; r < 5; r++) for (let i = 0; i < L; i++) { const yy = y + r + (i >> 3); P(im, x + i, yy, idx(STR, r === 0 ? 3 : r === 4 ? 0 : (i + r) % 5 === 0 ? 1 : 2)); }
      for (const [fx, fy] of [[-1, 0], [-2, 1], [L, 1], [L + 1, 2]]) P(im, x + fx, y + fy + (fx > 0 ? 1 : 0), idx(STR, 2));
      for (let r = 0; r < 5; r++) P(im, x + (L >> 1), y + r + ((L >> 1) >> 3), idx(STR, 0)); }
    return im;
  } },
  // 20. the mess-hall floor: scrubbed boards 8 wide laid long (to 96), the joints stepping, a pale path worn down the middle where the benches are served
  { k: 'bk_mess_planks', title: 'Scrubbed mess-hall boards with a pale worn path', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DEAL, 3), F = field(231, S, 5, 3);
    for (let r = 0; r < 16; r++) { let x = -((r * 37) % 80); for (const w of fit(S, [80, 64, 96, 56], r + 5)) { const wear = (y) => { const d = Math.abs(y - 64); return d < 20 + F(x, y) * 6 ? 1 : 0; };
      plank(im, x, r * 8, w, 8, DEAL, dt(hash(r, x, 233)), { vert: false, seed: r + 234, sh: r * 7, f: (a, l) => (a > 1 && a < 7 && wear(r * 8 + a) ? 1 : 0) }); if (x + 4 > 0) { nail(im, x + 3, r * 8 + 3, IR, 3); } x += w; } }
    return im;
  } },
  // 21. a bunk-room floor: upright boards 10..12 wide running up the picture, nails at the joists every 32, the middle third worn pale and smooth
  { k: 'bk_bunk_boards', title: 'Bunk-room boards worn pale down the aisle', kind: 'floor', paint() {
    const S = 128, im = mkI(S, HONEY, 3); let x = 0;
    for (const w of fit(S, [10, 12, 11, 13], 9)) { const t = dt(hash(x, 1, 241));
      plank(im, x, 0, w, S, HONEY, t, { vert: true, seed: x + 242, f: (a, l) => { const d = Math.abs(l - 64), reach = 14 + Math.floor(hash(x, 3, 243) * 14); return t < 4 && d < reach && a > 1 && a < w - 1 ? 1 : 0; } });
      for (const ny of [8, 40, 72, 104]) if (!(ny > 36 && ny < 92)) { nail(im, x + 2, ny, IR, 3); nail(im, x + w - 4, ny, IR, 3); } x += w; }
    return im;
  } },
  // 22. guardroom flags: big irregular slabs 28..52 across in courses of 24, 40, 28, 36, a wide dark joint (2 px) and a cracked one
  { k: 'bk_guard_slabs', title: 'Big irregular guardroom flagstones in dark joints', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SLATE, 0); let y = 0;
    [40, 48, 40].forEach((h, r) => { let x = -((r * 29) % 50); for (const w of fit(S, [64, 52, 76], r + 251)) { const hh = hash(r, x, 252), b = bt(hh, 2, 0.2, 0.8);
      blk(im, x, y, w, h, SLATE, b, { jw: 2, rim: 1, low: 1 });
      for (let j = 4; j < h - 4; j++) for (let i = 4; i < w - 4; i++) { const t = j === 4 ? b + 1 : i === w - 5 ? b + 1 : j === h - 5 ? b - 1 : i === 4 ? b - 1 : b; P(im, x + i, y + j, idx(SLATE, t)); }
      x += w; } y += h; });
    return im;
  } },
  // 23. wall-walk flagging: flags 32 x 16 in running bond over a drain gutter across the foot (a dark trough with a lit lip) and a course of kerb stones below it
  { k: 'bk_wallwalk_flags', title: 'Wall-walk flags beside a drain gutter and kerb', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SLATE, 0), rows = Array.from({ length: 4 }, (_, r) => ({ h: 12, w: Array(4).fill(32), off: (r % 2) * 16 }));
    lay(im, 0, rows, (r, n) => [SLATE, bt(hash(r, n, 261), 4, 0.15, 0.85) - 0, { jw: 1 }]);
    // the drain gutter: a V cut 16 deep across the walk, a lit far lip, a dark floor with a wet gleam, the near lip in shadow, a scupper hole at one end
    for (let j = 0; j < 20; j++) for (let i = 0; i < S; i++) P(im, i, 48 + j, idx(SLATE, j < 2 ? 5 : j < 4 ? 1 : j < 14 ? 0 : j < 16 ? 1 : j < 18 ? 2 : 4));
    for (let i = 0; i < S; i++) if (i % 20 < 9) P(im, i, 60, idx(SLATE, 2));
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) P(im, 100 + i, 52 + j, idx(SLATE, 0));
    lay(im, 68, [{ h: 12, w: fit(S, [40, 32, 56], 3), off: 5 }, { h: 12, w: Array(4).fill(32), off: 16 }, { h: 12, w: Array(4).fill(32), off: 0 }, { h: 12, w: Array(4).fill(32), off: 16 }].slice(0, 4), (r, n) => [SLATE, bt(hash(r, n, 263), 4, 0.15, 0.85), {}]);
    for (let j = 0; j < 8; j++) for (let i = 0; i < S; i++) if (68 + 4 * 12 + j >= S) {}
    return im;
  } },
  // 24. gate flags with cart-wheel grooves: big flags 32 x 16 in running bond, two grooves 4 deep worn along the way 28 apart (the upper wall in shadow, the lower lip lit)
  { k: 'bk_gate_ruts', title: 'Gate flags worn into two wheel grooves', kind: 'floor', paint() {
    const S = 128, im = mkI(S, BUFF, 2), rows = Array.from({ length: 4 }, (_, r) => ({ h: 32, w: Array(2).fill(64), off: (r % 2) * 32 }));
    lay(im, 0, rows, (r, n) => [BUFF, bt(hash(r, n, 271), 3, 0.15, 0.85), { jw: 2, rim: 1, low: 1 }]);
    // two wheel ruts 12 deep, worn smooth: the north wall in shadow, the bed dark, the south lip lit, cart-iron scrapes along the bed
    for (const gy of [18, 78]) { for (let i = 0; i < S; i++) for (let j = 0; j < 14; j++) P(im, i, gy + j, idx(BUFF, [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 4, 3][j])); for (let i = 0; i < S; i++) if ((i * 7 + gy) % 23 < 10) P(im, i, gy + 6, idx(BUFF, 2)); }
    return im;
  } },
];
