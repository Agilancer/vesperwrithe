// ROSTER of the Gallowswood surfaces (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs; 64, 128 or 256 square, seamless both ways).
// Part A (walls, the trunks):
//  1 oak_bark_plates      128 deep-fissured oak bark, plates cracked across, moss in the high fissures
//  2 birch_bark           128 pale paper bark peeling in strips, dark lenticel dashes
//  3 alder_bark           128 dark small scaled bark, tall cork-like scales
//  4 yew_flakes           128 red-brown yew: loose flakes over a darker under-layer
//  5 moss_furred_trunk    128 a trunk wholly furred in moss cushions, hanging strands
//  6 cabin_log_courses    256 weathered log wall, 26 to 30 px courses, mud chinking, butt joints, knots
//  7 split_log_palisade   128 half-round stakes lashed to a rail, two ropes
//  8 plank_wall_gaps      128 rough sawn upright boards, gaps with the night showing, nails, knots
// Part B (walls): wattle_daub, hewn_beam_adze, turf_sod_wall, lichen_boulder_face, clay_bank_strata, river_stone_mill, cordwood_ends, fungus_shelf_trunk
// Part C (floors): leaf_litter, peat_puddles, root_mat, moss_cushions, silt_pebbles, pine_needles, plank_deck, cart_rut_path
// Part D (ceilings and stairs): canopy_underside, root_soil_ceiling, rafter_boards, turf_lath_roof, rock_overhang, bramble_tangle; root_steps, half_log_steps, bank_slab_steps, plank_riser_steps, round_stump_steps, mud_board_steps
import { mkI, P, G, rect, line, lift, shade, field, split, idx, hash, rng, ST, DP, MS, GR, LF, WX, IR, WD, BK, VG, EA, wave1, tube, tubes, dome, blob, cells, marks, TAU, wrap } from './_surfaces_kit.mjs';

export const PART_A = [
  { k: 'oak_bark_plates', title: 'Oak bark: deep-fissured plates', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BK, 2.8), r = rng(21), wA = wave1(3, S, 2, 2), wB = wave1(5, S, 2, 3), ws = split(S, 10, 17, r), xs = []; let a = 0; for (const w of ws) { xs.push(a); a += w; }
    // per column: the horizontal cracks that cut its plates, and a wobble of its own
    const segs = ws.map((w, c) => { const rr = rng(c * 31 + 4), L = split(S, 16, 36, rr), off = Math.floor(rr() * S); const ys = []; let yy = off; for (const l of L) { ys.push([yy, l]); yy += l; } return ys; });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const xw = wrap(x + 7 + Math.round(2.6 * wA(y) + 1.2 * wB(y)), S); let c = 0; for (let i = 0; i < xs.length; i++) if (xw >= xs[i]) c = i;
      const w = ws[c], ph = c * 1.9, lx = xw - xs[c] + Math.round(1.4 * Math.sin((y * TAU * (1 + (c % 3))) / S + ph));
      // segment of this column holding y
      let sg = segs[c][0], ly = 0, si = 0; for (let i = 0; i < segs[c].length; i++) { const [y0, l] = segs[c][i], d = wrap(y - y0, S); if (d < l) { sg = segs[c][i]; ly = d; si = i; break; } }
      const hv = hash(c, si, 3), fw = 2 + (Math.sin((y * TAU * 2) / S + c) > 0.55 ? 1 : 0);
      let t;
      if (lx < fw - 1) t = 0.3 + (Math.sin((y * TAU) / S + c * 2) > 0.7 ? 0.8 : 0);
      else if (lx < fw) t = 1.2;
      else {
        t = 3 + (hv - 0.5) * 1.0; const q = (lx - fw) / (w - fw);
        if (q < 0.18) t -= 0.7; else if (q > 0.78) t += 0.6; if (lx >= w - 2) t += 0.8;
        // a groove or two running down the plate
        if (lx === fw + 3 + Math.floor(hv * 3) && (y + c * 5) % 40 < 28) t -= 1.1;
        if (ly === 0 && !(hv > 0.8)) t = 0.4; else if (ly === 1 && lx > fw) t += 1.4; else if (ly === sg[1] - 1) t -= 0.9;
        if (ly > 1 && ly < 5 && lx > fw + 1 && lx < w - 2 && hv < 0.18) t = 2.2;           // a few plates run on without a crack
      }
      P(im, x, y, idx(BK, t));
    }
    // moss in the upper lee of a few cracks, in 3 to 5 px runs
    for (let k = 0; k < 9; k++) { const x = Math.floor(hash(k, 1, 8) * S), y = Math.floor(hash(k, 2, 8) * S), L = 3 + (k % 3); for (let i = 0; i < L; i++) { P(im, x + i, y, idx(GR, 2 + (i > L / 2 ? 1 : 0))); P(im, x + i, y + 1, idx(GR, 1.4)); } }
    return im; } },

  { k: 'birch_bark', title: 'Birch bark: peeling paper strips, dark lenticels', kind: 'wall', paint() {
    const S = 128, im = mkI(S, ST, 5), r = rng(33);
    // horizontal strips of paper bark, each a little lifted at one end; the one above throws a shadow row on the one below
    const hs = split(S, 7, 13, r); let y0 = 5;
    for (let s = 0; s < hs.length; s++) { const h = hs[s], rr = rng(s * 17 + 5), lift0 = Math.floor(rr() * 48), base = 4.9 + rr() * 1.0;
      for (let j = 0; j < h; j++) for (let x = 0; x < S; x++) { let t = base; if (j === 0) t = base + 1.1; else if (j === 1) t = base + 0.5; else if (j === h - 1) t = 3.1; else if (j === h - 2) t = base - 1; const gx = wrap(x - lift0, S); P(im, x, y0 + j, idx(ST, t)); }
      // a curled lip: the strip stands off the trunk for a short run, showing a dark underside
      const cx = Math.floor(rr() * S), cl = 14 + Math.floor(rr() * 14); for (let i = 0; i < cl; i++) { P(im, cx + i, y0 + h - 1, ST[1]); P(im, cx + i, y0 + h - 2, idx(ST, 2.2)); P(im, cx + i, y0, idx(ST, 6.6)); }
      y0 += h; }
    // lenticels: dark dashes 2 high, 7 to 18 long, in short rows, with a pale lip under
    for (let k = 0; k < 26; k++) { const x = Math.floor(hash(k, 1, 4) * S), y = Math.floor(hash(k, 2, 4) * S), L = 7 + Math.floor(hash(k, 3, 4) * 12);
      for (let i = 0; i < L; i++) { const e = i < 2 || i > L - 3; P(im, x + i, y, idx(BK, e ? 2.4 : 1.2)); if (!e) P(im, x + i, y + 1, idx(BK, 1.8)); P(im, x + i, y + (e ? 1 : 2), idx(ST, 6)); } }
    // a black knot scar with a chevron brow
    for (const [cx, cy] of [[30, 44], [92, 108]]) { dome(im, cx, cy, 6, 3.2, BK, 1.6, { k: 1.2 }); for (let i = -6; i <= 6; i++) P(im, cx + i, cy - 4, idx(BK, 2.2)); }
    return im; } },

  { k: 'alder_bark', title: 'Alder bark: tall dark scales', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BK, 2), c = cells(S, 13, 5, 41, 1, 0.36, 0.7);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = y * S + x, id = c.id[k], hv = hash(id, 2, 6);
      let t; if (c.e[k] < 1.1) t = 0.3; else { t = 2.3 + (hv - 0.5) * 1.0 + (c.ox[k] * 0.5 - c.oy[k] * 0.3) / 7; if (c.e[k] < 2.3) t = c.oy[k] < 0 ? t + 0.9 : t - 0.9; }
      P(im, x, y, idx(BK, t)); }
    // grey lichen discs on a few scales, 4 to 6 px
    for (const [cx, cy, R] of [[20, 30, 3], [70, 12, 2.5], [100, 84, 3], [40, 100, 2.6], [8, 70, 2.5]]) dome(im, cx, cy, R, R * 0.8, ST, 3.6, { k: 1.4, f: (x, y, nx, ny, t) => (nx * nx + ny * ny > 0.35 ? t : t - 0.7) });
    return im; } },

  { k: 'yew_flakes', title: 'Yew bark: red-brown flakes lifting off', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1.1), order = []; for (let i = 0; i < 120; i++) order.push(i);
    order.sort((p, q) => hash(p, 0, 12) - hash(q, 0, 12));
    for (const i of order) { const cx = hash(i, 1, 12) * S, cy = hash(i, 2, 12) * S, rr = 7 + hash(i, 3, 12) * 5, hv = hash(i, 4, 12);
      blob(im, cx, cy, rr, i + 40, (x, y, d) => { const lx = x + 0.5 - cx, ly = y + 0.5 - cy; let t = 3.3 + hv * 0.9 + (lx * 0.25) / rr * 2 - 0.2;
        if (d > 0.82) t = lx > 0 && ly < 2 ? 4.8 : 1.2; else if (d > 0.7) t += lx > 0 ? 0.6 : -0.6; if (Math.abs(lx - Math.round(hv * 6 - 3)) < 0.6 && d < 0.6 && ly > -rr * 0.5) t -= 0.9;
        P(im, x, y, idx(EA, t)); }, { sq: 0.42 }); }
    return im; } },

  { k: 'moss_furred_trunk', title: 'Trunk furred in moss cushions', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BK, 1.6); const dark = idx(LF, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if ((x + y * 3) % 17 < 3) P(im, x, y, idx(BK, 2.4));
    const n = 130, ord = []; for (let i = 0; i < n; i++) ord.push(i); ord.sort((p, q) => hash(p, 2, 17) - hash(q, 2, 17));
    for (const i of ord) { const cx = hash(i, 1, 17) * S, cy = hash(i, 2, 17) * S, rr = 4 + hash(i, 3, 17) * 4, up = 3.0 + hash(i, 4, 17) * 0.5 + (hash(i, 5, 17) > 0.8 ? 0.6 : 0);
      blob(im, cx, cy, rr, i + 3, (x, y, d) => { const lx = x + 0.5 - cx, ly = y + 0.5 - cy; let t = up + (lx - ly) / (rr * 2.2) * 1.8 - d * 0.9; if (d > 0.82) t -= 0.6; P(im, x, y, idx(GR, t)); }, { sq: 0.72 });
      for (let q = -rr + 2; q < rr - 1; q += 3) { const L = 2 + Math.floor(hash(i, q + 9, 4) * 4); for (let j = 0; j < L; j++) P(im, cx + q, cy + rr * 0.72 + j, idx(GR, 1.6 + (j === 0 ? 0.8 : 0))); } }
    return im; } },

  { k: 'cabin_log_courses', title: 'Weathered log wall, courses chinked with mud', kind: 'wall', paint() {
    const S = 256, im = mkI(S, EA, 3), r = rng(53), hs = [28, 27, 29, 26, 30, 28, 27, 29, 32 ]; // sums to 256
    let y0 = 13;
    for (let c = 0; c < hs.length; c++) { const h = hs[c], rr = rng(c * 13 + 2), logs = []; let x = Math.floor(rr() * S);
      // logs 100 to 200 long, butt joints where one ends and the next begins
      const L = split(S, 96, 170, rr); for (const l of L) { logs.push([x, l]); x += l; }
      const chink = 4;
      for (let j = 0; j < h; j++) for (let xx = 0; xx < S; xx++) {
        if (j >= h - chink) { // the mud chinking under the course: pale clay with a dark underlip and a moss cheek here and there
          const cj = j - (h - chink); let t = cj === 0 ? 3.2 : cj === 1 ? 4.2 : cj === 2 ? 3.6 : 2; if (((xx >> 3) + c * 3) % 9 === 0 && cj < 3) t -= 0.8; P(im, xx, y0 + j, idx(EA, t)); continue; }
        let lg = logs[0], lxx = 0; for (const [lx0, ll] of logs) { const d = wrap(xx - lx0, S); if (d < ll) { lg = [lx0, ll]; lxx = d; break; } }
        const body = h - chink, f = j / (body - 1), li = logs.indexOf(lg), hv = hash(li, c, 5);
        let t = f < 0.08 ? 3.6 : f < 0.28 ? 3.9 : f < 0.55 ? 3.0 : f < 0.8 ? 2.1 : 1.1; t += (hv - 0.5) * 0.7;
        // long grain: runs of 8 to 30 px a tone darker, tied to the row
        const g = hash(Math.floor((xx + li * 37) / (9 + (j % 4) * 5)), j + c * 40, 6); if (g < 0.2 && j > 1 && j < body - 2) t -= 0.8; else if (g > 0.93) t += 0.5;
        if (lxx < 2 || lxx > lg[1] - 3) t -= 1.6;            // the end grain shadow at a butt joint
        P(im, xx, y0 + j, idx(WD, t - 0.4)); }
      // a check (long crack) and a knot on some logs
      for (let i = 0; i < logs.length; i++) { const [lx0, ll] = logs[i], hv = hash(i, c, 8);
        if (hv < 0.4) { const cx = lx0 + 14 + Math.floor(hv * 100), ln = 14 + Math.floor(hv * 40), cy = y0 + 8 + Math.floor(hash(i, c, 9) * 8); for (let q = 0; q < ln; q++) P(im, cx + q, cy + (q > ln / 2 ? 1 : 0), idx(WD, 0.5)); for (let q = 2; q < ln - 2; q++) P(im, cx + q, cy - 1 + (q > ln / 2 ? 1 : 0), idx(WD, 3.9)); }
        if (hv > 0.62) { const kx = lx0 + 20 + Math.floor((hv - 0.62) * 200), ky = y0 + 9 + Math.floor(hash(i, c, 10) * 6); dome(im, kx, ky, 4, 3.2, WD, 2.4, { k: 1.8, f: (x, y, nx, ny, t) => (nx * nx + ny * ny < 0.25 ? idx(WD, 0.5) : t - 0.4) }); } }
      // a moss cheek on the top edge of some courses
      if (c % 3 !== 1) { const mx = Math.floor(hash(c, 3, 77) * S); for (let i = 0; i < 20; i++) { const d = 1 + (i % 7 > 2 && i % 7 < 6 ? 1 : 0); for (let j = 0; j < d; j++) P(im, mx + i, y0 + j, idx(GR, 2 + (j === 0 ? 1 : 0))); } }
      y0 += h; }
    return im; } },

  { k: 'split_log_palisade', title: 'Split-log palisade lashed to its rails', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LF, 0), r = rng(61), ws = split(S, 14, 20, r); let x0 = 0;
    ws.forEach((w, i) => { const peeled = hash(i, 3, 3) < 0.4, R = peeled ? WD : BK, b = peeled ? 2.0 : 2.5, hv = hash(i, 5, 3);
      for (let y = 0; y < S; y++) for (let lx = 0; lx < w - 2; lx++) { const f = lx / (w - 3); let t = f < 0.12 ? b - 1.3 : f < 0.45 ? b - 0.2 : f < 0.75 ? b + 0.5 : f < 0.92 ? b + 1.2 : b + 0.2;
          // grain or bark furrows: broken vertical lines
          const gx = Math.round(f * (w - 3) + 3 * Math.sin((y * TAU) / S * (1 + (i % 2)) + i)); if ((gx + i) % 5 === 0 && ((y + i * 11) % 31) < 22) t -= peeled ? 0.8 : 1.2;
          if (!peeled && lx > 2 && lx < w - 5 && ((y + i * 17) % 23) === 0) t -= 1.4;
          P(im, x0 + lx, y, idx(R, t)); }
      for (let y = 0; y < S; y++) { P(im, x0 + w - 2, y, idx(LF, 0)); P(im, x0 + w - 1, y, idx(LF, 1)); }
      // a long split down one stake
      const sx = x0 + 3 + Math.floor(hv * (w - 8)), sy = Math.floor(hash(i, 9, 3) * S); for (let q = 0; q < 26; q++) P(im, sx + (q > 12 ? 1 : 0), sy + q, idx(R, 0.4));
      x0 += w; });
    // two lashings: a rope wound five times round the stake and the rail behind it, rope in a twist of two tones
    for (const ly of [26, 90]) { x0 = 0; for (let i = 0; i < ws.length; i++) { const w = ws[i];
        for (let j = 0; j < 7; j++) for (let lx = 0; lx < w - 2; lx++) { const tw = (lx + j * 2) % 4 < 2; let t = tw ? 3.6 : 2.4; if (j === 0) t += 0.8; if (j === 6) t -= 1.2; P(im, x0 + lx, ly + j, idx(WD, t)); }
        for (let lx = 1; lx < w - 2; lx += 6) { P(im, x0 + lx, ly + 7, idx(WD, 1)); P(im, x0 + lx + 1, ly + 7, idx(WD, 1)); }
        x0 += w; } }
    return im; } },

  { k: 'plank_wall_gaps', title: 'Rough upright boards, gaps with the night showing', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LF, 0), r = rng(73), ws = split(S, 12, 16, r); let x0 = 0;
    ws.forEach((w, i) => { const hv = hash(i, 2, 2), gap = 2 + (hv > 0.6 ? 1 : 0), bw = w - gap, base = 2 + hv * 0.8, ends = [Math.floor(hash(i, 5, 2) * S)];
      for (let y = 0; y < S; y++) for (let lx = 0; lx < bw; lx++) { const f = lx / (bw - 1); let t = base + (f < 0.1 ? -0.9 : f > 0.88 ? 0.9 : 0);
        if (hash(Math.floor((y + i * 9) / 7), lx >> 1, 4) < 0.2) t -= 0.7; if (hash(lx, Math.floor((y + i * 29) / 19), 6) < 0.09) t -= 1;   // long dark streaks of grain
        P(im, x0 + lx, y, idx(WD, t)); }
      for (let y = 0; y < S; y++) for (let g = 0; g < gap; g++) P(im, x0 + bw + g, y, idx(LF, g === 0 ? 0 : 1 + (y % 24 < 9 ? 1 : 0)));
      // a butt joint, with a shadow line over it
      const ey = ends[0]; for (let lx = 0; lx < bw; lx++) { P(im, x0 + lx, ey, idx(WD, 0.6)); P(im, x0 + lx, ey + 1, idx(WD, 3.7)); P(im, x0 + lx, ey - 1, idx(WD, 1.4)); }
      // a knot
      if (hv > 0.3) { const ky = Math.floor(hash(i, 8, 2) * S); dome(im, x0 + bw / 2, ky, 3, 4.4, WD, 2, { k: 1.6, f: (x, y, nx, ny, t) => (nx * nx + ny * ny < 0.3 ? idx(WD, 0.4) : t - 0.2) }); }
      // nails at the two battens behind
      for (const ny of [22, 86]) { P(im, x0 + 2, ny, IR[2]); P(im, x0 + 3, ny, IR[4]); P(im, x0 + bw - 4, ny, IR[2]); P(im, x0 + bw - 3, ny, IR[4]); P(im, x0 + 2, ny + 1, idx(WD, 0.8)); P(im, x0 + bw - 4, ny + 1, idx(WD, 0.8)); }
      x0 += w; });
    return im; } },
];
