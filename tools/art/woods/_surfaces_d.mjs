// Gallowswood surfaces, part D: six ceilings (canopy, roots in soil, cabin rafters, turf-roof laths, rock overhang, bramble) and six stairs
// (root steps, half-log steps, bank slab steps, plank-and-riser steps, stump steps, mud-and-board steps). A stair tile is four 16 px treads:
// rows 0..6 the tread (lit row first), row 7 the nosing's shadow, rows 8..15 the riser.
import { mkI, P, G, rect, lift, field, split, idx, hash, rng, ST, DP, GR, LF, WX, IR, WD, BK, VG, EA, WT, SK, CL, wave1, tube, tubes, dome, blob, cells, marks, TAU, wrap } from './_surfaces_kit.mjs';

export const PART = [
  // 256: leaves seen from beneath: the night sky shows through gaps; each leaf a lozenge with a lit midrib and rim
  { k: 'canopy_underside', title: 'Canopy seen from beneath, sky through the gaps', kind: 'ceiling', paint() {
    const S = 256, im = mkI(S, SK, 3.4), F = field(31, S, 6, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(SK, 3.2 + F(x + 40, y) * 1.2));
    const col = [[LF, 0.6], [LF, 1.2], [LF, 2.0], [LF, 2.8], [GR, 1.0], [GR, 1.7]];
    const order = []; for (let k = 0; k < 2300; k++) order.push(k); order.sort((a, b) => hash(a, 5, 2) - hash(b, 5, 2));
    for (const k of order) { const x = hash(k, 1, 3) * S, y = hash(k, 2, 3) * S, dens = F(x, y); if (dens < -0.45 + hash(k, 6, 3) * 0.5) continue;
      const a = hash(k, 3, 3) * Math.PI, L = 9 + hash(k, 4, 3) * 6, [R, b] = col[Math.floor(Math.pow(hash(k, 7, 3), 0.8) * col.length)];
      tube(im, x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2, x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2, 4.6 + hash(k, 8, 3) * 2, R, b, { k: 1.6, f: (px, py, u, t, tone) => (Math.abs(u) < 0.15 && t > 0.1 && t < 0.9 ? tone + 0.6 : tone - (1 - Math.sin(t * Math.PI)) * 0.4) }); }
    for (let k = 0; k < 5; k++) { const x = hash(k, 1, 9) * S, y = hash(k, 2, 9) * S, a = 0.4 + hash(k, 3, 9) * 1.2; tube(im, x, y, x + Math.cos(a) * 50, y + Math.sin(a) * 50, 5, BK, 1.2, { k: 1.4, cap: true }); }
    return im; } },

  // 128: the cut face of a bank seen from below: clods, stones, and roots coming down through it, rootlets hanging off
  { k: 'root_soil_ceiling', title: 'Soil under a root-bound bank, roots hanging through', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, EA, 1.6), F = field(41, S, 7, 6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const h = (a, b) => F(a, b), em = (h(x - 1, y + 1) - h(x + 1, y - 1)) * 2.6; P(im, x, y, idx(EA, 1.9 + F(x, y) * 1.1 + em)); }
    for (let k = 0; k < 9; k++) dome(im, hash(k, 1, 7) * S, hash(k, 2, 7) * S, 3 + hash(k, 3, 7) * 3, 2.4 + hash(k, 3, 7) * 2, ST, 2.8, { k: 2.2 });
    for (let k = 0; k < 8; k++) { const x0 = hash(k, 1, 6) * S, w = 6 + hash(k, 2, 6) * 6, L = 60 + hash(k, 3, 6) * 50, y0 = hash(k, 4, 6) * S, pts = []; for (let i = 0; i <= 10; i++) pts.push([x0 + Math.sin(i * 0.7 + k * 3) * 6 + i * (hash(k, 5, 6) - 0.5) * 6, y0 + (i / 10) * L]);
      tubes(im, pts, (t) => Math.max(2, w * (1 - 0.75 * t) * (t < 0.1 ? 0.5 + t * 5 : 1)), BK, 2.7, { k: 2.6, f: (x, y, u, t, tone) => tone - (hash(x >> 1, y >> 2, k) < 0.2 ? 0.8 : 0) });
      const [ex, ey] = pts[10]; for (let r = -2; r <= 2; r += 2) tube(im, ex, ey, ex + r * 1.5, ey + 7, 1.6, WD, 2, { k: 1 }); }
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
    for (let k = 0; k < 34; k++) { const x = hash(k, 1, 7) * S, y = Math.floor(hash(k, 2, 7) * 14) * 9 + 9 + 1, L = 5 + hash(k, 3, 7) * 7; tube(im, x, y, x + (hash(k, 4, 7) - 0.5) * 3, y + L, 1.8, WX, 0.5, { k: 1 }); }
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
];
