// Gallowswood surfaces, part D: six ceilings (canopy, roots in soil, cabin rafters, turf-roof laths, rock overhang, bramble) and six stairs
// (root steps, half-log steps, bank slab steps, plank-and-riser steps, stump steps, mud-and-board steps). A stair tile is four 16 px treads:
// rows 0..6 the tread (lit row first), row 7 the nosing's shadow, rows 8..15 the riser.
import { mkI, P, G, rect, lift, field, split, idx, hash, rng, ST, DP, GR, LF, WX, IR, WD, BK, VG, EA, WT, SK, CL, wave1, tube, tubes, dome, blob, cells, marks, TAU, wrap } from './_surfaces_kit.mjs';

// the moonlit rim of a tread: its top two rows in runs of moss (green) and bare wet bark or mud (cool, moon-caught), the top row a
// step brighter than the one under it; runs of 5 to 14 px, never single pixels
function treadRim(im, S, y0, n, kind = 'root') { let x = 0, k = 0;
  while (x < S) { const L = 5 + Math.floor(hash(n, k, 61) * 10), moss = hash(n, k, 62) < (kind === 'root' ? 0.55 : 0.4), w = Math.min(L, S - x);
    for (let i = 0; i < w; i++) { if (moss) { P(im, x + i, y0, idx(GR, 5)); P(im, x + i, y0 + 1, idx(GR, 4)); } else if (kind === 'root') { P(im, x + i, y0, idx(ST, 5)); P(im, x + i, y0 + 1, idx(BK, 4)); } else { P(im, x + i, y0, idx(ST, 4)); P(im, x + i, y0 + 1, idx(EA, 4)); } }   // wet mud catching the moon
    x += w; k++; } }

export const PART = [
  // 256: leaves seen from beneath: the night sky shows through gaps; each leaf a lozenge with a lit midrib and rim
  { k: 'canopy_underside', title: 'Canopy seen from beneath, sky through the gaps', kind: 'ceiling', paint() {
    const S = 256, im = mkI(S, SK, 3.4), F = field(31, S, 6, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(SK, 3.2 + F(x + 40, y) * 1.2));
    const col = [[LF, 0.6], [LF, 1.2], [LF, 2.0], [LF, 2.8], [GR, 1.0], [GR, 1.7]];
    const order = []; for (let k = 0; k < 2300; k++) order.push(k); order.sort((a, b) => hash(a, 5, 2) - hash(b, 5, 2));
    for (const k of order) { const x = hash(k, 1, 3) * S, y = hash(k, 2, 3) * S, dens = F(x, y); if (dens < -0.45 + hash(k, 6, 3) * 0.5) continue;
      const a = hash(k, 3, 3) * Math.PI, L = 6.5 + hash(k, 4, 3) * 3.5, [R, b] = col[Math.floor(Math.pow(hash(k, 7, 3), 0.8) * col.length)];
      tube(im, x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2, x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2, 6 + hash(k, 8, 3) * 2, R, b, { k: 1.6, f: (px, py, u, t, tone) => (Math.abs(u) < 0.15 && t > 0.1 && t < 0.9 ? tone + 0.6 : tone - (1 - Math.sin(t * Math.PI)) * 0.4) }); }
    for (let k = 0; k < 5; k++) { const x = hash(k, 1, 9) * S, y = hash(k, 2, 9) * S, a = 0.4 + hash(k, 3, 9) * 1.2; tube(im, x, y, x + Math.cos(a) * 50, y + Math.sin(a) * 50, 5, BK, 1.2, { k: 1.4, cap: true }); }
    return im; } },

  // 128: the cut face of a bank seen from below: clods, stones, and roots coming down through it, rootlets hanging off
  { k: 'root_soil_ceiling', title: 'Soil under a root-bound bank, roots hanging through', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, EA, 1.6), F = field(41, S, 7, 6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const h = (a, b) => F(a, b), em = (h(x - 1, y + 1) - h(x + 1, y - 1)) * 2.6; P(im, x, y, idx(EA, 1.9 + F(x, y) * 1.1 + em)); }
    for (let k = 0; k < 9; k++) dome(im, hash(k, 1, 7) * S, hash(k, 2, 7) * S, 3 + hash(k, 3, 7) * 3, 2.4 + hash(k, 3, 7) * 2, ST, 2.8, { k: 2.2 });
    for (let k = 0; k < 8; k++) { const x0 = hash(k, 1, 6) * S, w = 6 + hash(k, 2, 6) * 6, L = 60 + hash(k, 3, 6) * 50, y0 = hash(k, 4, 6) * S, pts = []; for (let i = 0; i <= 10; i++) pts.push([x0 + Math.sin(i * 0.7 + k * 3) * 6 + i * (hash(k, 5, 6) - 0.5) * 6, y0 + (i / 10) * L]);
      tubes(im, pts, (t) => Math.max(2, w * (1 - 0.75 * t) * (t < 0.1 ? 0.5 + t * 5 : 1)), BK, 2.7, { k: 2.6, f: (x, y, u, t, tone) => tone - (hash(x >> 1, y >> 2, k) < 0.2 ? 0.8 : 0) });
      const [ex, ey] = pts[10]; tube(im, ex, ey, ex + 1, ey + 9, 2, BK, 2.2, { k: 1 }); }
    return im; } },

  // 128: the underside of a cabin roof: rough boards across, two round-edged rafters, a purlin, nails and soot streaks
  { k: 'rafter_boards_soot', title: 'Cabin roof from within: rafters, boards, soot', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, LF, 0), hs = [13, 12, 14, 11, 13, 12, 14, 13, 14, 12]; let y0 = 4; const sum = hs.reduce((a, b) => a + b, 0);
    hs.forEach((h, r) => { const hv = hash(r, 2, 5), base = 1.6 + hv * 0.7;
      for (let j = 0; j < h - 2; j++) for (let x = 0; x < S; x++) { let t = base + (j === 0 ? 0.9 : j === h - 3 ? -0.7 : 0); if (hash(Math.floor((x + r * 17) / 9), j + r * 5, 3) < 0.2) t -= 0.6; if (hash(Math.floor((x + r * 23) / 40), r, 4) < 0.25) t -= 0.5; P(im, x, y0 + j, idx(WD, t)); }
      for (let x = 0; x < S; x++) { P(im, x, y0 + h - 2, idx(LF, 0)); P(im, x, y0 + h - 1, idx(LF, 1)); }
      y0 += h; });
    for (const x0 of [10, 74]) for (let y = 0; y < S; y++) for (let i = 0; i < 11; i++) { const f = i / 10; let t = f < 0.12 ? 1.4 : f < 0.42 ? 2.4 : f < 0.7 ? 3.1 : f < 0.9 ? 3.6 : 2.6; if (hash(i, Math.floor((y + x0) / 13), 3) < 0.14) t -= 0.7; P(im, x0 + i, y, idx(WD, t)); }
    for (let k = 0; k < 6; k++) { const x = (k % 2 ? 74 : 10) + 2 + (k % 3), y = 12 + k * 20; P(im, x, y, IR[2]); P(im, x + 1, y, IR[4]); P(im, x, y + 1, IR[1]); P(im, x + 1, y + 1, IR[2]); P(im, x + 5, y + 7, IR[2]); P(im, x + 6, y + 7, IR[4]); }
    for (const sx of [40, 100]) for (let j = 0; j < 46; j++) { lift(im, sx + (j % 9 > 5 ? 1 : 0), 20 + j, -1); lift(im, sx + 1, 20 + j, -1); }
    return im; } },

  // 128: the underside of turf: round laths of split hazel side by side, soil and white rootlets in the gaps, rafters across
  { k: 'turf_roof_laths', title: 'Under a turf roof: hazel laths, soil, rootlets', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, EA, 0.9), F = field(51, S, 5, 5);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(EA, 1 + F(x, y) * 0.8));
    for (let r = 0; r < 14; r++) { const y = r * 9 + 5, hv = hash(r, 1, 9), pts = []; for (let x = 0; x <= S; x += 8) pts.push([x, y + Math.round(Math.sin((x / S) * TAU * (1 + (r % 2)) + r) * 1.2)]); tubes(im, pts, 6.2, WD, 2.1 + (hv - 0.5) * 0.8, { k: 2.3, cap: false, f: (x, yy, u, t, tone) => tone - (hash(x >> 2, r, 4) < 0.18 ? 0.7 : 0) }); }
    for (let k = 0; k < 34; k++) { const x = hash(k, 1, 7) * S, y = Math.floor(hash(k, 2, 7) * 14) * 9 + 9 + 1, L = 5 + hash(k, 3, 7) * 7; tube(im, x, y, x + (hash(k, 4, 7) - 0.5) * 3, y + L, 2, EA, 4, { k: 1 }); }
    for (const x0 of [14, 78]) for (let y = 0; y < S; y++) for (let i = 0; i < 12; i++) { const f = i / 11; P(im, x0 + i, y, idx(WD, (f < 0.15 ? 0.8 : f < 0.45 ? 1.8 : f < 0.75 ? 2.6 : f < 0.92 ? 3.1 : 2) - (hash(i, y >> 3, 8) < 0.15 ? 0.6 : 0))); }
    for (const x0 of [14, 78]) for (const y of [20, 70, 112]) { P(im, x0 + 3, y, IR[2]); P(im, x0 + 4, y, IR[4]); P(im, x0 + 7, y + 4, IR[2]); P(im, x0 + 8, y + 4, IR[4]); }
    return im; } },

  // 128: the roof of a rock shelter: strata hang out in lips, each lip lit on its edge, the recess behind it black; wet drip streaks
  { k: 'rock_shelter_strata', title: 'Rock shelter roof: overhanging strata, drip streaks', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, ST, 2.4), W = [wave1(3, S, 3, 4), wave1(8, S, 3, 3), wave1(13, S, 3, 4), wave1(2, S, 2, 5)], bounds = [6, 28, 52, 78, 104], F = field(61, S, 5, 6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let i = bounds.length - 1; for (let b = bounds.length - 1; b >= 0; b--) { const top = bounds[b] + Math.round(3 * W[b % 4](x)); if (top <= wrap(y, S)) { i = b; break; } }
      const top = bounds[i] + Math.round(3 * W[i % 4](x)), d = wrap(y, S) - top, nxt = (bounds[(i + 1) % bounds.length] + (i === bounds.length - 1 ? S : 0)) + Math.round(3 * W[(i + 1) % 4](x)) - top;
      let t = 2.6 + F(x, y) * 0.9 + (i % 2 ? 0.4 : -0.2); if (d === 0) t = 0.4; else if (d === 1) t = 1.2; else if (d >= nxt - 1) t = 4.6; else if (d >= nxt - 3) t += 1.1; else if (d < 5) t -= 0.9;
      P(im, x, y, idx(ST, t)); }
    for (let k = 0; k < 8; k++) { const x = Math.floor(hash(k, 1, 5) * S), y = Math.floor(hash(k, 2, 5) * S), L = 14 + Math.floor(hash(k, 3, 5) * 22); for (let j = 0; j < L; j++) { lift(im, x + (j % 7 > 4 ? 1 : 0), y + j, -1); lift(im, x + 1, y + j, -1); } for (let j = 0; j < 2; j++) P(im, x + 1, y + L + j, idx(WT, 3)); }
    for (let k = 0; k < 6; k++) { const cx = hash(k, 1, 8) * S, cy = hash(k, 2, 8) * S; blob(im, cx, cy, 4 + hash(k, 3, 8) * 3, k + 5, (x, y, d) => P(im, x, y, idx(GR, 2 + (d < 0.5 ? 0.6 : 0))), { sq: 0.7 }); }
    return im; } },

  // 128: bramble from beneath: long arching purple-brown canes, three-lobed leaves in dark clusters, thorns small and few
  { k: 'bramble_tangle', title: 'Bramble tangle overhead: canes, leaves, thorns', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, LF, 0.5), F = field(71, S, 6, 5);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(LF, 0.6 + F(x, y) * 0.8));
    for (let k = 0; k < 16; k++) { const x0 = hash(k, 1, 4) * S, y0 = hash(k, 2, 4) * S, a = hash(k, 3, 4) * TAU, pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8, ar = a + Math.sin(t * 3 + k) * 0.9; pts.push([x0 + Math.cos(ar) * t * 78, y0 + Math.sin(ar) * t * 78 + Math.sin(t * 6 + k * 2) * 8]); }
      tubes(im, pts, (t) => 4.2 - 2.4 * t, BK, 2.4, { k: 2.2 });
      for (let i = 1; i < 8; i += 2) { const [px, py] = pts[i], [nx, ny] = pts[i + 1], dx = nx - px, dy = ny - py, L = Math.hypot(dx, dy) || 1; P(im, px - dy / L * 3, py + dx / L * 3, idx(BK, 3.6)); P(im, px - dy / L * 4, py + dx / L * 4, idx(BK, 2.6)); } }
    for (let k = 0; k < 60; k++) { const x = hash(k, 1, 6) * S, y = hash(k, 2, 6) * S, a = hash(k, 3, 6) * TAU; for (let q = 0; q < 3; q++) { const aa = a + (q - 1) * 0.9; tube(im, x, y, x + Math.cos(aa) * 7, y + Math.sin(aa) * 7, 3.6, GR, 1.1 + hash(k, q, 8) * 1.1, { k: 1.8, cap: true }); } }
    return im; } },

  // ---------------------------------------------------------------- stairs: four 16 px treads a tile
  // 1. a root grown across the slope as a step: a bark bar over the tread's front, soil and stones behind it, the riser packed earth with rootlets;
  //    every tread's top edge a 2 px moonlit rim of moss and wet bark
  { k: 'stair_root_steps', title: 'Root steps: a living root over each tread, earth risers', kind: 'stair', paint() {
    const S = 64, im = mkI(S, EA, 2), F = field(81, S, 4, 3);
    for (let n = 0; n < 4; n++) { const y0 = n * 16, W = wave1(n + 3, S, 2, 2);
      for (let j = 0; j < 16; j++) for (let x = 0; x < S; x++) { let t; if (j === 0) t = 4.2; else if (j < 7) t = 3.0 - (j > 4 ? 0.6 : 0) + F(x, y0 + j) * 0.6; else if (j === 7) t = 0.6; else t = 1.8 - (j - 8) * 0.12 + F(x + 20, y0 + j) * 0.7; P(im, x, y0 + j, idx(EA, t + 0.5)); }
      const pts = []; for (let x = 0; x <= S; x += 8) pts.push([x, y0 + 4 + Math.round(1.6 * W(x))]); tubes(im, pts, 9, BK, 3.5, { k: 2.8, cap: false, f: (x, y, u, t, tone) => tone - (hash(x >> 2, n, 3) < 0.2 ? 0.7 : 0) });
      for (let m = 0; m < 2; m++) { const mx = Math.floor(hash(n, m, 9) * 52) + 3; for (let i = 0; i < 7; i++) { P(im, mx + i, y0 - 1 + 0, idx(GR, 2.6 + (i > 3 ? 0.6 : 0))); P(im, mx + i, y0, idx(GR, 3.2)); } }
      for (let m = 0; m < 5; m++) { const rx = 4 + m * 12 + (n % 3) * 2; for (let j = 0; j < 4 + (m % 3) * 2; j++) P(im, rx + (j > 3 ? 1 : 0), y0 + 9 + j, idx(WD, 1.6)); }
      treadRim(im, S, y0, n, 'root'); }
    return im; } },

  // 2. half-round logs laid along the step, pegged at the front by stakes driven into the earth riser
  { k: 'stair_half_log_steps', title: 'Half-log steps held by driven stakes', kind: 'stair', paint() {
    const S = 64, im = mkI(S, EA, 1.6), F = field(82, S, 4, 3);
    for (let n = 0; n < 4; n++) { const y0 = n * 16;
      for (let j = 0; j < 16; j++) for (let x = 0; x < S; x++) P(im, x, y0 + j, idx(EA, (j < 7 ? 3 : 1.6) + F(x, y0 + j) * 0.6));
      const cut = (n * 13 + 22) % 64; for (const [a, b] of [[cut + 2, cut + 62]]) { // one long log, its butt joint at `cut`
        for (let j = 0; j < 9; j++) for (let i = 0; i < 60; i++) { const f = j / 8; let t = f < 0.1 ? 4.6 : f < 0.35 ? 4 : f < 0.65 ? 3.1 : f < 0.9 ? 2.2 : 1.2; if (hash(Math.floor((i + n * 5) / 8), j, 4) < 0.14 && j > 1 && j < 7) t -= 0.7; if (i < 2 || i > 57) t -= 1; P(im, a + i, y0 + 1 + j, idx(BK, t - 0.2)); } }
      for (const sx of [10, 42]) { const x = (sx + n * 5) % 60; for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) P(im, x + i, y0 + 9 + j, idx(WD, i === 0 ? 1.4 : i < 3 ? 2.4 : 3.2)); for (let i = 0; i < 4; i++) P(im, x + i, y0 + 9, idx(WD, 3.8)); } }
    return im; } },

  // 3. flat slabs let into a bank: each tread a stone with a lit edge and a broken corner, earth and pebbles for riser, grass on the lip
  { k: 'stair_bank_slab_steps', title: 'Stone slabs let into a bank', kind: 'stair', paint() {
    const S = 64, im = mkI(S, EA, 2), F = field(83, S, 4, 3);
    for (let n = 0; n < 4; n++) { const y0 = n * 16, jx = [(n * 17 + 9) % 56 + 4, (n * 23 + 40) % 56 + 4];
      for (let j = 0; j < 16; j++) for (let x = 0; x < S; x++) { let t, R = ST;
        if (j === 0) t = 6; else if (j < 6) t = 4.2 + F(x, y0 + j) * 0.5 - (j > 3 ? 0.5 : 0); else if (j === 6) t = 2.2; else if (j === 7) t = 0.8; else { R = EA; t = 2.0 - (j - 8) * 0.1 + F(x + 9, y0 + j) * 0.7; }
        if (R === ST && j < 6 && jx.some((q) => x === q)) t = 1.2; P(im, x, y0 + j, idx(R, t)); }
      for (let m = 0; m < 6; m++) dome(im, 3 + m * 11 + (n % 2) * 4, y0 + 11 + (m % 2) * 2, 2.6, 2, ST, 3, { k: 2 });
      for (let i = 0; i < 9; i++) { P(im, 20 + n * 7 + i, y0 + 7, idx(GR, 2.4 + (i > 5 ? 0.6 : 0))); } }
    return im; } },

  // 4. board steps: a plank tread, a riser board nailed under its nosing, two stringer posts, moss in the cracks
  { k: 'stair_plank_riser_steps', title: 'Plank treads, riser boards, stringer posts', kind: 'stair', paint() {
    const S = 64, im = mkI(S, WD, 2.4);
    for (let n = 0; n < 4; n++) { const y0 = n * 16, hv = hash(n, 3, 2);
      for (let j = 0; j < 16; j++) for (let x = 0; x < S; x++) { let t;
        if (j === 0) t = 4.2; else if (j < 7) { t = 2.8 + (hv - 0.5) * 0.6 - (j > 4 ? 0.5 : 0); if (hash(Math.floor((x + n * 9) / 12), j, 4) < 0.18) t -= 0.7; } else if (j === 7) t = 0.5; else if (j === 8) t = 3.2; else { t = 2.0 + (j > 13 ? -0.7 : 0) + (hash(Math.floor((x + n * 6) / 10), j >> 1, 5) < 0.2 ? -0.5 : 0); } P(im, x, y0 + j, idx(WD, t)); }
      P(im, 0, y0, idx(WD, 1)); for (let j = 1; j < 7; j++) P(im, (n * 21 + 31) % 64, y0 + j, idx(WD, 1.2));      // a crack in the tread
      for (const nx of [6, 30, 54]) { for (let i = 0; i < 2; i++) { P(im, nx + i, y0 + 10, idx(IR, 2 + i * 2)); P(im, nx + i, y0 + 13, idx(IR, 2 + i * 2)); } }
      for (let i = 0; i < 7; i++) P(im, 12 + n * 9 + i, y0 + 7, idx(GR, 2.2 + (i > 3 ? 0.6 : 0))); }
    for (const x0 of [0, 32]) for (let y = 0; y < S; y++) if (y % 16 > 7) { P(im, x0 + 15, y, idx(WD, 1.0)); P(im, x0 + 16, y, idx(WD, 3.4)); }
    return im; } },

  // 5. cut stumps in a stepped row: each step the sawn top of a stump (rings as flat ellipses), its bark face under, the gaps dark
  { k: 'stair_stump_steps', title: 'Sawn stumps stepping up: ringed tops, bark faces', kind: 'stair', paint() {
    const S = 64, im = mkI(S, LF, 0.5), ws = [21, 22, 21];
    for (let n = 0; n < 4; n++) { const y0 = n * 16; let x0 = (n * 9) % 64;
      ws.forEach((w, i) => { const cx = x0 + w / 2 - 1, hv = hash(n, i, 5);
        for (let j = 0; j < 16; j++) for (let lx = 0; lx < w - 2; lx++) { const x = x0 + lx; let c;
          if (j < 7) { const dx = (lx + 0.5 - (w - 2) / 2) / ((w - 2) / 2), dy = (j - 3) / 3.4, d = Math.hypot(dx, dy); if (d > 1.1 && j > 0) { c = idx(LF, 1); } else { const ring = Math.floor(d * 5); let t = 4.1 - (ring % 2 ? 0.8 : 0) - (d < 0.12 ? 1.2 : 0) + (dx - dy) * 0.3; if (j === 0) t = 4.6; c = idx(WD, t); } }
          else if (j === 7) c = idx(BK, 0.3); else { const f = lx / (w - 3); let t = f < 0.12 ? 1.4 : f < 0.5 ? 2.3 : f < 0.8 ? 3 : 3.5; if (hash(Math.floor((lx + i * 3) / 3), (j + n) >> 2, 6) < 0.25) t -= 0.8; c = idx(BK, t); }
          P(im, x, y0 + j, c); }
        for (let j = 0; j < 16; j++) { P(im, x0 + w - 2, y0 + j, idx(LF, 0)); P(im, x0 + w - 1, y0 + j, idx(LF, 1)); }
        if (hv > 0.55) for (let i2 = 0; i2 < 5; i2++) P(im, x0 + 2 + i2, y0 + 7, idx(GR, 2.4 + (i2 > 2 ? 0.6 : 0)));
        x0 += w; }); }
    return im; } },

  // 6. mud steps kept by boards: a mud tread with a film of water, a board riser pegged at both ends, mud squeezed over the board's foot;
  //    every tread's top edge a 2 px moonlit rim of moss and wet mud
  { k: 'stair_mud_board_steps', title: 'Mud treads behind riser boards and pegs', kind: 'stair', paint() {
    const S = 64, im = mkI(S, EA, 1), F = field(84, S, 4, 3);
    for (let n = 0; n < 4; n++) { const y0 = n * 16;
      for (let j = 0; j < 16; j++) for (let x = 0; x < S; x++) { let t, R = EA;
        if (j === 0) t = 3.2; else if (j < 7) { t = 1.0 + F(x, y0 + j) * 0.9; if (j > 1 && j < 6 && F(x + 11 * n, y0 + j * 2) > 0.3) { R = WT; t = 0.4 + (j % 2 ? 0.7 : 0); } } else if (j === 7) t = 0.3; else if (j < 14) { R = WD; t = 1.9 + (j === 8 ? 1.3 : 0) + (hash(Math.floor((x + n * 7) / 9), j >> 1, 3) < 0.18 ? -0.5 : 0); } else { t = j === 14 ? 1.4 + (hash(x >> 2, n, 2) < 0.5 ? 1.2 : 0) : 0.7; }
        P(im, x, y0 + j, idx(R, t)); }
      for (const px of [4, 58]) for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) P(im, px + i, y0 + 8 + j, idx(WD, i === 0 ? 1.2 : i === 1 ? 2.6 : 3.4));
      treadRim(im, S, y0, n + 7, 'mud'); }
    return im; } },
];
