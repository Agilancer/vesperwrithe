// Barracks surfaces, part C: floors (the ground the ward is drilled on).
//  bk_gravel_chalk (256) | bk_clay_parade (128) | bk_stable_brick_straw (128) | bk_mess_planks (128) | bk_bunk_boards (128) | bk_guard_slabs (128) | bk_wallwalk_flags (128) | bk_gate_ruts (128)
import { dt, P, idx, hash, lift, field, mkI, ring, SLATE, DEAL, GREYD, WARM, HONEY, BUFF, OLDDEAL, BRICK, MORT, GRV, CLAY, STR, CHALK, E, Z, blk, lay, courses, fit, bt, nail, plank, IR, wrap } from './_surfaces_kit.mjs';

// a pebble: a 2..4 px group lit on its top-right
function pebble(im, x, y, w, h, R, t) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (w > 2 && ((i === 0 && j === h - 1) || (i === w - 1 && j === h - 1 && h > 2))) continue; P(im, x + i, y + j, idx(R, t + (j === 0 ? 1 : 0) + (i === w - 1 && w > 2 ? 0 : 0) - (j === h - 1 && h > 1 ? 1 : 0))); } }
// a dash of broken chalk: w long, 2 high, the lit top row
function dash(im, x, y, w) { for (let i = 0; i < w; i++) { P(im, x + i, y, idx(CHALK, 1)); P(im, x + i, y + 1, idx(CHALK, i % 7 === 3 ? 1 : 0)); } }

export const PART_C = [
  // 17. the beaten gravel of the drill yard: tone patches of one earth family, grey stones in 2..4 px groups, a chalk line 2 px wide in broken runs with a crossing tick, boot-scuff arcs 4..8 px
  { k: 'bk_gravel_chalk', title: 'Beaten gravel ruled with chalk and scuffed by boots', kind: 'floor', paint() {
    const S = 256, im = mkI(S, GRV, 3), F = field(201, S, 9, 6);
    for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) { const sx = x + ((y >> 1) % 2), hh = hash(sx >> 1, y >> 1, 202), f = F(x, y), t = 3 + (f > 0.4 ? 1 : f < -0.45 ? -1 : 0) + (hh < 0.18 ? -1 : hh > 0.88 ? 1 : 0);
      for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) P(im, sx + i, y + j, idx(GRV, t)); }
    for (let k = 0; k < 120; k++) { const x = Math.floor(hash(k, 1, 205) * S), y = Math.floor(hash(k, 2, 205) * S), w = 2 + Math.floor(hash(k, 3, 205) * 3), h = 2 + (hash(k, 4, 205) < 0.35 ? 1 : 0); pebble(im, x, y, w, h, SLATE, 2); }
    // the chalk: one drill line the length of the tile (broken), a short tick across it
    let x = 6; while (x < S - 10) { const w = 14 + Math.floor(hash(x, 7, 207) * 26); dash(im, x, 100, Math.min(w, S - x - 2)); x += w + 3 + Math.floor(hash(x, 8, 207) * 7); }
    dash(im, 120, 84, 2); for (let j = 84; j < 116; j += 1) if (j % 6 < 4) { P(im, 120, j, idx(CHALK, 1)); P(im, 121, j, idx(CHALK, 0)); }
    // boot arcs: the scuff a turning heel throws up, lighter where the top gravel is scraped
    for (const [cx, cy, r, a0] of [[40, 150, 8, 3.6], [74, 210, 7, 3.3], [160, 60, 9, 3.7], [200, 170, 8, 3.5], [226, 40, 7, 3.4], [100, 40, 8, 3.6], [180, 140, 9, 3.2], [20, 230, 8, 3.5], [120, 190, 6, 3.4], [60, 80, 7, 3.7]]) {
      for (const [dy, t] of [[0, 5], [1, 4], [2, 1]]) ring(im, cx, cy + dy, r + 1, () => idx(GRV, t), { a0, a1: a0 + 2.4 }); }
    return im;
  } },
  // 18. packed clay of the parade: smooth, hard, one family, raked in faint long lines, hairline cracks stepping across, a few pressed stones
  { k: 'bk_clay_parade', title: 'Packed clay of the parade ground, raked and cracked', kind: 'floor', paint() {
    const S = 128, im = mkI(S, CLAY, 3), F = field(211, S, 8, 3);
    for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) { const f = F(x, y), hh = hash(x >> 1, y >> 1, 212), t = 2 + (f > 0.5 ? 1 : f < -0.5 ? -1 : 0) + (hh > 0.93 ? 1 : 0); for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) P(im, x + i, y + j, idx(CLAY, t + 1)); }
    for (let r = 0; r < 14; r++) { const y = 4 + r * 9 + (r % 3), x0 = Math.floor(hash(r, 1, 213) * S), len = 24 + Math.floor(hash(r, 2, 213) * 40); for (let i = 0; i < len; i++) { lift(im, x0 + i, y, -1); lift(im, x0 + i, y + 1, 1); } }
    for (const [x0, y0, n] of [[10, 20, 22], [80, 70, 26], [40, 100, 18]]) { let cx = x0, cy = y0; for (let k = 0; k < n; k++) { for (let q = 0; q < 2; q++) lift(im, cx + q, cy, -2); cx += 2 + (hash(k, x0, 4) < 0.4 ? 1 : 0); cy += hash(k, y0, 5) < 0.5 ? 1 : 0; } }
    for (let k = 0; k < 12; k++) pebble(im, Math.floor(hash(k, 1, 215) * S), Math.floor(hash(k, 2, 215) * S), 3, 2, SLATE, 2);
    return im;
  } },
  // 19. a stable floor: brick laid flat in running bond (16 x 8) under straw in 4..6 px clumps, a damp dark course where the trough drips
  { k: 'bk_stable_brick_straw', title: 'Stable brick in running bond under clumps of straw', kind: 'floor', paint() {
    const S = 128, im = mkI(S, BRICK, 0), rows = Array.from({ length: 16 }, (_, r) => ({ h: 8, w: Array(8).fill(16), off: (r % 2) * 8 }));
    lay(im, 0, rows, (r, n) => [BRICK, bt(hash(r, n, 221), 2, 0.25, 0.85), { M: LIME, mt: 1, e: 0 }]);
    for (let k = 0; k < 24; k++) { const x = Math.floor(hash(k, 1, 223) * S), y = Math.floor(hash(k, 2, 223) * S);
      for (let q = 0; q < 4; q++) { const dx = Math.floor(hash(k, q, 224) * 5), dy = q * 2 + Math.floor(hash(q, k, 225) * 2), len = 5 + Math.floor(hash(k + q, 6, 226) * 3); for (let i = 0; i < len; i++) { const yy = y + dy - (i >> 1); P(im, x + dx + i, yy, idx(STR, i === len - 1 ? 3 : 2)); P(im, x + dx + i, yy + 1, idx(STR, 0)); } } }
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
    [24, 40, 28, 36].forEach((h, r) => { let x = -((r * 23) % 40); for (const w of fit(S, [44, 36, 52, 28], r + 251)) { const hh = hash(r, x, 252); blk(im, x, y, w, h - (hh < 0.3 ? 0 : 0), SLATE, bt(hh, 2, 0.25, 0.8), { jw: 2, cut: hh > 0.8 ? 3 : 0, cutR: hh > 0.9}); x += w; } y += h; });
    for (let k = 0; k < 14; k++) { P(im, 20 + k, 60 + (k >> 1), idx(SLATE, 0)); }
    return im;
  } },
  // 23. wall-walk flagging: flags 32 x 16 in running bond over a drain gutter across the foot (a dark trough with a lit lip) and a course of kerb stones below it
  { k: 'bk_wallwalk_flags', title: 'Wall-walk flags beside a drain gutter and kerb', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SLATE, 0), rows = Array.from({ length: 4 }, (_, r) => ({ h: 16, w: Array(4).fill(32), off: (r % 2) * 16 }));
    lay(im, 0, rows, (r, n) => [SLATE, bt(hash(r, n, 261), 3, 0.2, 0.8), { jw: 1 }]);
    for (let j = 0; j < 12; j++) for (let i = 0; i < S; i++) P(im, i, 64 + j, idx(SLATE, j === 0 ? 0 : j < 9 ? 1 : j === 9 ? 2 : j === 10 ? 4 : 5));
    for (let i = 0; i < S; i += 32) for (let j = 1; j < 9; j++) P(im, i + 16 + (j < 3 ? 0 : 0), 64 + j, idx(SLATE, 0));
    const r2 = Array.from({ length: 3 }, (_, r) => ({ h: 16, w: Array(4).fill(32), off: (r % 2) * 16 + 8 })); lay(im, 76, [{ h: 8, w: fit(S, [40, 32, 56], 3), off: 5 }, ...r2.slice(0, 3).map((q) => ({ ...q, h: q.h === 16 ? 14 : q.h }))].slice(0, 4), (r, n) => [SLATE, bt(hash(r, n, 263), 3, 0.2, 0.8), {}]);
    return im;
  } },
  // 24. gate flags with cart-wheel grooves: big flags 32 x 16 in running bond, two grooves 4 deep worn along the way 28 apart (the upper wall in shadow, the lower lip lit)
  { k: 'bk_gate_ruts', title: 'Gate flags worn into two wheel grooves', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SLATE, 0), rows = Array.from({ length: 8 }, (_, r) => ({ h: 16, w: Array(4).fill(32), off: (r % 2) * 16 }));
    lay(im, 0, rows, (r, n) => [SLATE, bt(hash(r, n, 271), 2, 0.2, 0.85), { jw: 1 }]);
    for (const gy of [22, 62]) for (let i = 0; i < S; i++) for (let j = 0; j < 9; j++) P(im, i, gy + j, idx(SLATE, j === 0 ? 0 : j < 3 ? 1 : j < 7 ? 2 : j === 7 ? 3 : 5));
    for (const [x, y] of [[20, 90], [80, 106]]) for (let k = 0; k < 10; k++) P(im, x + k, y + (k >> 2), idx(SLATE, 0));
    return im;
  } },
];
