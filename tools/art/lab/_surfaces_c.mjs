// The Laboratory's surfaces, part C: eight floors.
//  checker_burn_holes (128) | chalk_circle_slate (256) | acid_etched_slate (128) | copper_grating_drain (64) | scorched_hearth_flags (128) | glass_lens_floor (128) | wet_lead_sheet (64) | herringbone_stained_brick (64)
import { mkI, P, G, rect, box, line, disc, ring, lift, field, idx, drip, blot, hash, rng, wrap, E, BZ, VG, IR, HL, DP, EA, ST, WD, WX, CU, SL, GN, IC, GV, GB, GRD, MB, BN, RG, GM, DT } from './_surfaces_kit.mjs';

export const PART_C = [
  // 17. a floor of great ochre and black diamonds, and in the heart of one a hearth burn: charred rings, a black hole burnt through, cracked tile round it
  { k: 'diamond_hearth_burn', title: 'Great diamonds, burnt through at the hearth', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DP, 0), D = 64;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = x + y, v = x - y + S, a = u % D, b = v % D, odd = (Math.floor(u / D) + Math.floor(v / D)) % 2 === 0, e = Math.min(a, D - 1 - a, b, D - 1 - b);
      const lit = a < 3 && b > 3 ? 1 : (D - 1 - b < 3 ? 0.6 : 0), shade = (D - 1 - a < 3 || b < 3) ? -1 : 0;
      let c = odd ? idx(RG, 1.9 + (hash(Math.floor(u / D), Math.floor(v / D), 3) < 0.3 ? -0.4 : 0) + lit * 0.8 + shade * 0.7) : idx(DP, 2 + lit * 0.8 + shade * 0.5); if (e === 0) c = EA[0]; P(im, x, y, c); }
    blot(im, 64, 64, 30, 22, 2, (x, y, e) => lift(im, x, y, e > 0.8 ? -2 : -3), 0.22);
    blot(im, 64, 64, 20, 14, 5, (x, y, e) => P(im, x, y, e > 0.82 ? EA[2] : e > 0.55 ? EA[0] : DP[0]), 0.25);
    blot(im, 62, 66, 9, 6, 8, (x, y, e, dx, dy) => P(im, x, y, e > 0.8 ? EA[1] : dy < -2 && dx > 0 ? DP[1] : idx(DP, 0)), 0.3);
    for (let k = 0; k < 7; k++) { let x = 64 + Math.cos(k * 0.9) * 20, y = 64 + Math.sin(k * 0.9) * 14; const a = k * 0.9; for (let s = 0; s < 16; s++) { x += Math.cos(a + (hash(s, k, 2) - 0.5) * 1.2); y += Math.sin(a + (hash(s, k, 3) - 0.5) * 1.2) * 0.8; P(im, x, y, DP[0]); P(im, x + 1, y, EA[2]); } }
    blot(im, 18, 108, 5, 4, 4, (x, y, e) => P(im, x, y, e > 0.8 ? EA[1] : DP[0]), 0.25);
    return im;
  } },
  // 18. the great circle (256): slate flags with a seven-pointed star chalked in a double ring, seven small sigil rings round it, a tally ring; scuffed by many feet
  { k: 'chalk_circle_slate', title: 'Slate flags under a great chalked circle', kind: 'floor', paint() {
    const S = 256, im = mkI(S, ST, 1), F = field(41, S, 7, 5), c1 = WX[0], c2 = WX[1];
    for (let j = 0; j < 8; j++) { const y0 = j * 32, off = (j % 2) * 48, ws = [64, 48, 80, 64]; let x = off % 64 === 0 ? 0 : 0; const cuts = []; let xx = (j * 37) % 64; while (xx < S + 64) { cuts.push(xx); xx += ws[(cuts.length + j) % 4]; }
      for (let y = 0; y < 32; y++) for (let x2 = 0; x2 < S; x2++) { const t = 1.6 + F(x2, y0 + y) * 0.45 + (y === 0 ? 1.1 : y > 29 ? -0.9 : 0); P(im, x2, y0 + y, idx(ST, t)); }
      for (let x2 = 0; x2 < S; x2++) { P(im, x2, y0 + 31, ST[0]); } for (const cx of cuts) for (let y = 0; y < 32; y++) { P(im, cx, y0 + y, ST[0]); P(im, cx + 1, y0 + y, ST[3]); } }
    const cx = 128, cy = 128, pol = (r, a) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    const stroke = (x0, y0, x1, y1, sd) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (let i = 0; i <= n; i++) { const k = (i / 7) | 0; if (hash(k, sd, 3) < 0.15) continue; P(im, x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, hash(k, sd, 9) < 0.3 ? c2 : c1); } };
    const arc = (r, sd, a0 = 0, a1 = 6.2832) => ring(im, cx, cy, r, (a) => (hash((a * 6) | 0, sd, 2) < 0.14 ? G(im, cx, cy + r) : hash((a * 4) | 0, sd, 4) < 0.3 ? c2 : c1), { a0, a1 });
    arc(120, 1); arc(116, 2); arc(88, 3); arc(84, 4);
    for (let k = 0; k < 56; k++) { const a = (k / 56) * 6.2832, A = pol(117.2, a), B = pol(119, a); stroke(A[0], A[1], B[0], B[1], k); } // tally ticks in the outer band
    const star = []; for (let i = 0; i < 7; i++) star.push(pol(84, -1.5708 + i * (6.2832 / 7))); for (let i = 0; i < 7; i++) { const A = star[i], B = star[(i + 3) % 7]; stroke(A[0], A[1], B[0], B[1], 30 + i); }
    for (let i = 0; i < 7; i++) { const q = pol(102, -1.5708 + i * (6.2832 / 7) + 0.4488), sg = i; ring(im, q[0], q[1], 8, c1); ring(im, q[0], q[1], 4, c1);
      if (sg % 3 === 0) { stroke(q[0] - 4, q[1], q[0] + 4, q[1], 50 + i); } else if (sg % 3 === 1) { stroke(q[0], q[1] - 4, q[0], q[1] + 4, 50 + i); stroke(q[0] - 3, q[1], q[0] + 3, q[1], 60 + i); } else { stroke(q[0] - 3, q[1] - 3, q[0] + 3, q[1] + 3, 50 + i); stroke(q[0] + 3, q[1] - 3, q[0] - 3, q[1] + 3, 70 + i); } }
    arc(36, 5); arc(12, 6); for (let i = 0; i < 7; i++) { const A = pol(36, -1.5708 + i * (6.2832 / 7)), B = pol(12, -1.5708 + i * (6.2832 / 7)); stroke(A[0], A[1], B[0], B[1], 80 + i); }
    for (let k = 0; k < 14; k++) { const a = 0.3 + k * 0.9, [px, py] = pol(60 + (k % 5) * 12, a); for (let i = 0; i < 12; i++) lift(im, px + i - 6, py + ((i * 0.9) | 0) - 3, -2); } // scuffs where feet have crossed it
    return im;
  } },
  // 19. slate slabs eaten by acid: rivulets run pale and branching down the dip of each slab, pitted at their ends, a green-and-amber stain round the worst
  { k: 'acid_etched_slate', title: 'Slate etched pale by acid runs', kind: 'floor', paint() {
    const S = 128, im = mkI(S, ST, 1), F = field(51, S, 6, 3);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) { const x0 = i * 64 + (j % 2) * 32, y0 = j * 32;
      for (let y = 0; y < 32; y++) for (let x = 0; x < 64; x++) P(im, x0 + x, y0 + y, idx(ST, 2 + F(x0 + x, y0 + y) * 0.7 + (y === 0 ? 1.2 : y > 29 ? -1 : 0) + (x > 61 ? 0.5 : 0)));
      for (let x = 0; x < 64; x++) P(im, x0 + x, y0 + 31, ST[0]); for (let y = 0; y < 32; y++) { P(im, x0, y0 + y, ST[0]); P(im, x0 + 1, y0 + y, ST[3]); } }
    const run = (x, y, len, sd) => { let ax = x, ay = y; for (let s = 0; s < len; s++) { ay += 1; ax += hash(s, sd, 3) < 0.3 ? (hash(s, sd, 4) < 0.5 ? -1 : 1) : 0; P(im, ax, ay, ST[5]); P(im, ax + 1, ay, ST[4]); if (hash(s, sd, 5) < 0.12) P(im, ax - 1, ay, ST[3]); if (s > 5 && hash(s, sd, 6) < 0.07) run(ax, ay, len - s - 3, sd + s); } for (let k = 0; k < 4; k++) { P(im, ax - 1 + k, ay + 1, ST[3]); P(im, ax + (k % 3), ay + 2, ST[1]); } };
    [[10, 4, 34], [46, 8, 22], [80, 2, 40], [110, 12, 26], [26, 70, 36], [64, 66, 28], [96, 74, 30], [4, 100, 22], [120, 96, 20]].forEach(([x, y, l], n) => run(x, y, l, n * 7));
    for (const [cx, cy, c, t] of [[50, 78, GN, 1.4], [96, 18, SL, 1.1], [14, 108, GN, 1.2], [100, 100, GV, 1.6]]) { blot(im, cx, cy, 16, 9, cx, (x, y, e) => { if (e > 0.55) lift(im, x, y, -1); else P(im, x, y, idx(c, t + (e < 0.3 ? 0.8 : 0))); }, 0.12); }
    return im;
  } },
  // 20. grating over a drain: flat bronze bars on edge with cross-ties, dark below with a green gleam of water
  { k: 'copper_grating_drain', title: 'Bronze grating over a drain', kind: 'floor', paint() {
    const S = 64, im = mkI(S, DP, 0);
    for (let b = 0; b < 4; b++) { const y0 = b * 16;
      for (let y = 6; y < 16; y++) for (let x = 0; x < S; x++) P(im, x, y0 + y, y > 12 ? idx(DP, 0.5) : DP[0]);
      for (let x = 0; x < S; x++) { P(im, x, y0 + 9, hash(x >> 3, b, 5) < 0.55 ? VG[1] : VG[0]); P(im, x, y0 + 10, hash(x >> 2, b + 3, 6) < 0.3 ? VG[2] : VG[1]); } // the drain water below: a green gleam
      for (let x = 0; x < S; x++) for (let j = 0; j < 6; j++) P(im, x, y0 + j, idx(BZ, [5, 4, 3.4, 3, 2, 1][j]));
      for (const x0 of [6, 38]) for (let y = 6; y < 16; y++) { P(im, x0, y0 + y, BZ[2]); P(im, x0 + 1, y0 + y, BZ[3]); P(im, x0 + 2, y0 + y, BZ[3]); P(im, x0 + 3, y0 + y, BZ[4]); P(im, x0 + 4, y0 + y, BZ[2]); }
      for (const x0 of [22, 54]) { rect(im, x0, y0 + 1, 3, 3, (i, j) => (i === 0 && j === 0 ? BZ[6] : j > 1 ? BZ[1] : BZ[5])); }
    }
    for (let k = 0; k < 4; k++) { const x = 4 + k * 16 + (k % 2) * 6; for (let j = 0; j < 4; j++) P(im, x + j, 2 + (k % 2) * 16 + 1, VG[1 + (j % 2)]); } // verdigris on the bar tops
    return im;
  } },
  // 21. flags round a hearth: the stone blackened in a spreading scorch, heat-crazed, cracked across, ash in the joints
  { k: 'scorched_hearth_flags', title: 'Flags scorched round the hearth', kind: 'floor', paint() {
    const S = 128, im = mkI(S, HL, 2), F = field(61, S, 6, 4);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) { const x0 = i * 64 + (j % 2) * 32, y0 = j * 32;
      for (let y = 0; y < 32; y++) for (let x = 0; x < 64; x++) P(im, x0 + x, y0 + y, idx(HL, 2.6 + F(x0 + x, y0 + y) * 0.7 + (y === 0 ? 1 : y > 29 ? -1 : 0) + (x > 61 ? 0.6 : 0)));
      for (let x = 0; x < 64; x++) P(im, x0 + x, y0 + 31, EA[0]); for (let y = 0; y < 32; y++) { P(im, x0, y0 + y, EA[0]); P(im, x0 + 1, y0 + y, HL[3]); } }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let dx = Math.abs(x - 64), dy = Math.abs(y - 64); const d = Math.hypot(dx, dy * 1.5) + F(x, y) * 10; const dep = d < 22 ? 4 : d < 36 ? 3 : d < 50 ? 2 : d < 60 ? 1 : 0; if (dep) lift(im, x, y, -dep); }
    for (let k = 0; k < 5; k++) { let x = 64 + Math.cos(k * 1.3) * 12, y = 64 + Math.sin(k * 1.3) * 12; const a0 = k * 1.3; for (let s = 0; s < 26; s++) { x += Math.cos(a0 + (hash(s, k, 2) - 0.5) * 1.2) * 1.2; y += Math.sin(a0 + (hash(s, k, 3) - 0.5) * 1.2) * 1.2; P(im, x, y, EA[0]); P(im, x + 1, y, HL[4]); } }
    for (const [x, y, w] of [[10, 12, 18], [96, 96, 14]]) for (let i = 0; i < w; i++) { P(im, x + i, y + (i >> 2), BN[0]); P(im, x + i, y + 1 + (i >> 2), RG[0]); } // ash drifted along a joint
    return im;
  } },
  // 22. glass lens floor: sixteen cells of iron frame, each with a thick round lens of green glass bolted in, a dim glow of the cellar below
  { k: 'glass_lens_floor', title: 'Iron frame set with glass lenses', kind: 'floor', paint() {
    const S = 128, im = mkI(S, IR, 1), T = 32;
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x0 = i * T, y0 = j * T, cx = x0 + 16, cy = y0 + 16, h = hash(i, j, 3), pal = h < 0.45 ? [GN, 2.4] : h < 0.62 ? [VG, 1.8] : h < 0.78 ? [SL, 1.2] : h < 0.9 ? [GN, 1.2] : [DP, 3];
      for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) P(im, x0 + x, y0 + y, idx(IR, 1.6 + (y < 2 ? 1.2 : y > T - 3 ? -1 : 0) + (x > T - 3 ? 0.7 : x < 2 ? -0.7 : 0)));
      disc(im, cx, cy, 13, (l, d) => (d > 0.9 ? IR[0] : d > 0.78 ? idx(IR, 2.4 + (l > 0 ? 1 : -1)) : d > 0.68 ? IR[0] : idx(pal[0], pal[1] + (d < 0.45 ? 0.6 : 0) + (l > 0.5 ? 0.9 : l < -0.5 ? -0.8 : 0))));
      disc(im, cx, cy, 5, (l, d) => idx(pal[0], pal[1] - 1 + (l > 0.3 ? 1.5 : 0))); // the cellar's lamp-glow seen through the glass
      for (let a = 0; a < 8; a++) { const px = Math.round(cx + Math.cos(a * 0.7854 + 0.39) * 11.5), py = Math.round(cy + Math.sin(a * 0.7854 + 0.39) * 11.5); P(im, px, py, IR[4]); P(im, px + 1, py, IR[3]); P(im, px, py + 1, IR[1]); }
      P(im, cx + 6, cy - 8, idx(pal[0], pal[1] + 2.4)); P(im, cx + 7, cy - 7, idx(pal[0], pal[1] + 2)); P(im, cx + 5, cy - 8, idx(pal[0], pal[1] + 1.6));
      if (hash(i, j, 9) < 0.3) { for (let k = 0; k < 20; k++) { const px = cx - 9 + k, py = cy + 6 - Math.round(k * 0.55 + Math.sin(k) * 0.8); if (Math.hypot(px - cx, py - cy) < 12) { P(im, px, py, IR[0]); P(im, px + 1, py, idx(pal[0], pal[1] + 1.5)); } } }
      if (hash(i, j, 10) < 0.22) { for (let y = -12; y <= 0; y++) for (let x = 4; x <= 12; x++) if (Math.hypot(x, y) < 13 && x > 4 - y * 0.6 + 4) P(im, cx + x, cy + y, IR[0]); } }
    return im;
  } },
  // 23. a lead floor, rolled: a welt every 32 px, the sheets nailed with a row of heads, a skin of water pooled in the dishes and a bloom of white on the dry edges
  { k: 'wet_lead_sheet', title: 'Wet lead sheeting with rolled welts', kind: 'floor', paint() {
    const S = 64, im = mkI(S, ST, 2), F = field(71, S, 4, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(ST, 2.5 + F(x, y) * 0.8));
    for (const y0 of [0, 32]) { for (let x = 0; x < S; x++) { const w = (x * 5 + y0) % 17 < 1 ? 0 : 0; P(im, x, y0, ST[6]); P(im, x, y0 + 1, ST[5]); P(im, x, y0 + 2, ST[4]); P(im, x, y0 + 3, ST[3]); P(im, x, y0 + 4, ST[2]); P(im, x, y0 + 5, ST[1]); P(im, x, y0 + 6, ST[0]); }
      for (let x = 3; x < S; x += 8) { P(im, x, y0 + 9, ST[5]); P(im, x + 1, y0 + 9, ST[3]); P(im, x, y0 + 10, ST[1]); } }
    for (const [cx, cy, rx, ry, sd] of [[16, 18, 14, 7, 1], [44, 52, 15, 7, 2]]) blot(im, cx, cy, rx, ry, sd, (x, y, e, dx, dy) => P(im, x, y, e > 0.8 ? ST[1] : idx(IC, 1.2 + (dy < -ry * 0.3 && e > 0.3 ? 0.8 : 0) + (e < 0.4 ? -0.5 : 0))), 0.1); // standing water: a sheen band along its far edge
    
    for (let x = 0; x < S; x++) if (hash(x >> 2, 3, 5) < 0.6) { P(im, x, 14, BN[1]); P(im, x, 13, BN[0]); }
    return im;
  } },
  // 24. flags burnt and blistered by spills, one acid-etched runnel winding right across them, pale at its lips, green where it pools, pitted at its bends
  { k: 'burnt_flags_runnel', title: 'Burnt flags with an acid-etched runnel', kind: 'floor', paint() {
    const S = 128, im = mkI(S, HL, 2), F = field(88, S, 6, 3);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) { const x0 = i * 64 + (j % 2) * 32, y0 = j * 32;
      for (let y = 0; y < 32; y++) for (let x = 0; x < 64; x++) P(im, x0 + x, y0 + y, idx(HL, 2.4 + F(x0 + x, y0 + y) * 0.6 + (y === 0 ? 1 : y > 29 ? -1 : 0) + (x > 61 ? 0.6 : 0)));
      for (let x = 0; x < 64; x++) P(im, x0 + x, y0 + 31, EA[0]); for (let y = 0; y < 32; y++) { P(im, x0, y0 + y, EA[0]); P(im, x0 + 1, y0 + y, HL[3]); } }
    for (const [cx, cy, rx, ry, sd] of [[24, 24, 16, 9, 1], [100, 96, 14, 10, 2], [92, 20, 9, 6, 3]]) blot(im, cx, cy, rx, ry, sd, (x, y, e) => lift(im, x, y, e > 0.6 ? -1 : -2), 0.25);
    const yc = (x) => 62 + Math.round(11 * Math.sin((x / 128) * 6.2832) + 4 * Math.sin((x / 128) * 12.566 + 1));
    for (let x = 0; x < S; x++) { const y = yc(x); for (let k = -4; k <= 4; k++) { const ad = Math.abs(k); P(im, x, y + k, ad === 4 ? ST[1] : ad === 3 ? HL[4] : ad === 2 && k < 0 ? HL[1] : idx(DP, ad === 0 ? 0 : 1)); }
      P(im, x, y - 5, HL[5]); P(im, x, y + 5, EA[0]); if (x % 5 < 3) P(im, x, y + 1, VG[1]); if (x % 11 < 4) P(im, x, y, VG[2]); }
    for (const x of [22, 58, 97]) blot(im, x, yc(x) + 8, 5, 3, x, (a, b, e) => P(im, a, b, e > 0.7 ? EA[0] : DP[0]), 0.3);
    for (const x of [8, 40, 76, 110]) { P(im, x, yc(x) - 8, EA[0]); P(im, x + 1, yc(x) - 8, EA[1]); P(im, x, yc(x) - 9, HL[4]); P(im, x + 1, yc(x) - 9, HL[5]); }
    return im;
  } },
];
