// The Laboratory's surfaces, part D: six ceilings and six stairs.
//  sooted_groin_vault (128) | copper_rib_plate (128) | glass_lantern_roof (128) | hanging_pipe_ceiling (64) | flue_beam_lattice (128) | star_chart_vault (256)
//  stair_diamond_iron | stair_sooted_pits | stair_copper_nosed | stair_ladder_loft | stair_grating_ramp | stair_drain_steps  (64 px, four 16 px steps each)
import { mkI, P, G, rect, box, line, disc, ring, lift, field, idx, drip, blot, sootDown, hash, rng, wrap, E, BZ, VG, IR, HL, DP, EA, ST, WD, WX, CU, SL, GN, IC, GV, GB, GRD, MB, BN, RG, GM, DT } from './_surfaces_kit.mjs';
const steps = (im, fn) => { for (let n = 0; n < 4; n++) fn(n * 16, n); };

export const CEIL = [
  // 25. a sooted groin vault, seen from below: four webs of coursed brick meeting in diagonal ribs, a bronze boss at the crown, the black of the smoke gathered at the middle
  { k: 'sooted_groin_vault', title: 'Sooted groin vault, ribs and a bronze boss', kind: 'ceiling', paint() {
    const S = 256, im = mkI(S, EA, 1), C = 64;
    for (let cj = 0; cj < 4; cj++) for (let ci = 0; ci < 4; ci++) { const x0 = ci * C, y0 = cj * C, hh = hash(ci, cj, 3);
      for (let v = 0; v < C; v++) for (let u = 0; u < C; u++) { const d1 = Math.abs(u - v) * 0.7071, d2 = Math.abs(u + v - 63) * 0.7071, rib = Math.min(d1, d2), top = v < u && v < 63 - u, bot = v > u && v > 63 - u, left = u < v && u < 63 - v;
        let c; if (rib < 1.5) { const t = 3 + (rib < 0.7 ? 1.4 : -0.6) + ((u + v) % 2 ? 0 : 0) + (d1 < d2 ? (u > v ? 0.6 : -0.4) : (u + v < 63 ? 0.6 : -0.4)); c = idx(HL, t - 0.6); }
        else { const horiz = top || bot, k = horiz ? v : u, along = horiz ? u : v, course = (k / 8) | 0, j = (along + (course % 2) * 8) % 16; const joint = k % 8 === 0 || j === 0; let t = 2.2 + hash(course * 7 + ((along + (course % 2) * 8) / 16 | 0), ci + cj * 2 + horiz * 5, 4) * 1.3; if (joint) t = 0.4; else if (k % 8 === 1) t += 0.6; c = idx(EA, t); }
        P(im, x0 + u, y0 + v, c); }
      for (let a = 0; a < C; a++) for (const e of [0, 1]) { P(im, x0 + a, y0 + e, idx(HL, 3.4 - e * 0.8)); P(im, x0 + a, y0 + C - 1 - e, idx(HL, 1.6 - e * 0.4)); P(im, x0 + e, y0 + a, idx(HL, 1.6 - e * 0.4)); P(im, x0 + C - 1 - e, y0 + a, idx(HL, 3.4 - e * 0.8)); } // the wall ribs round the bay
      for (let v = 0; v < C; v++) for (let u = 0; u < C; u++) { const d = Math.hypot(u - 31.5, v - 31.5); const dep = hh < 0.25 ? 0 : d < 12 ? 2 + (hh < 0.5 ? 1 : 0) : d < 20 ? 1 + (hh < 0.7 ? 1 : 0) : d < 30 ? (hh < 0.5 ? 1 : 0) : 0; if (dep) lift(im, x0 + u, y0 + v, -dep); } // smoke gathers at the crown
      if (hh > 0.12) disc(im, x0 + 32, y0 + 32, 6, (l, d) => idx(BZ, 2.4 + (d > 0.8 ? -1.2 : 0) + (l > 0.3 ? 1.6 : l < -0.4 ? -0.8 : 0))); if (hh > 0.12) { P(im, x0 + 31, y0 + 31, BZ[1]); P(im, x0 + 32, y0 + 31, BZ[1]); P(im, x0 + 31, y0 + 32, BZ[1]); } } // the boss: a bell-shaped bronze stop with a dark clapper hole
    return im;
  } },
  // 26. a copper-sheeted ceiling: sheets lapped and riveted to iron ribs, verdigris seeping from the laps in long runs
  { k: 'copper_rib_plate', title: 'Copper sheeting on iron ribs, verdigris seeps', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, CU, 1), F = field(81, S, 5, 3);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const x0 = i * 64 + (j % 2) * 32, y0 = j * 64, h = hash(i, j, 5);
      for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) P(im, x0 + x, y0 + y, idx(CU, 0.6 + (h < 0.4 ? -0.3 : 0.3) + (x > 59 ? 0.6 : 0)));
      for (let y = 0; y < 64; y++) { P(im, x0, y0 + y, CU[0]); P(im, x0 + 1, y0 + y, CU[3]); P(im, x0 + 2, y0 + y, CU[2]); } }
    for (const y0 of [0, 64]) { rect(im, 0, y0, S, 10, (i, j) => idx(IR, j === 0 ? 4 : j === 1 ? 3.4 : j < 6 ? 2.6 : j < 8 ? 1.6 : 0.6)); rect(im, 0, y0 + 10, S, 1, IR[0]);
      for (let x = 6; x < S; x += 16) disc(im, x, y0 + 4, 2, (l) => idx(IR, 3 + (l > 0.3 ? 1.5 : l < -0.3 ? -1.2 : 0))); }
    for (let k = 0; k < 6; k++) { const x = 10 + k * 21, y0 = (k % 2) * 64 + 11, len = 12 + Math.floor(hash(k, 1, 5) * 28); drip(im, x - 1, y0, len, 4, VG, 1.2, { taper: true, sway: 1 }); drip(im, x + 1, y0, len - 6, 2, VG, 2.2, { bead: false }); }
    return im;
  } },
  // 27. a lantern roof of glass in iron bars: dark teal panes, a sheen across each, soot on the bars, a cracked pane, a leaf-fall of grime
  { k: 'glass_lantern_roof', title: 'Glazed lantern roof, iron bars, grimed panes', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, VG, 0), T = 32, F = field(91, S, 4, 2);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x0 = i * T, y0 = j * T, h = hash(i, j, 3), tt = 0.9 + (h < 0.3 ? 0.4 : h > 0.75 ? -0.3 : 0);
      for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const sh = Math.abs(x - y - 6) < 3 || Math.abs(x - y - 16) < 1; P(im, x0 + x, y0 + y, idx(VG, tt + (sh ? 0.9 : 0) + (F(x0 + x, y0 + y) > 0.4 ? -0.5 : 0))); }
      if (h > 0.82) { let cx = x0 + 8, cy = y0 + 4; for (let k = 0; k < 20; k++) { cx += hash(k, i, 3) < 0.6 ? 1 : 0; cy += hash(k, j, 4) < 0.7 ? 1 : 0; P(im, cx, cy, DP[1]); P(im, cx + 1, cy, VG[2]); } }
      for (let a = 0; a < T; a++) for (const e of [0, 1, 2]) { P(im, x0 + a, y0 + e, idx(IR, [4, 3, 1][e])); P(im, x0 + e, y0 + a, idx(IR, [1, 2, 3][e] - 1)); }
      for (let a = 3; a < T; a++) P(im, x0 + a, y0 + 3, IR[0]); for (let a = 3; a < T; a++) P(im, x0 + 3, y0 + a, IR[0]);
      for (let a = 4; a < T; a++) if (hash(a >> 1, i + j * 4, 7) < 0.7) { P(im, x0 + a, y0 + 4, DP[0]); } // grime that has collected against the bar
      if (h < 0.18) blot(im, x0 + 18, y0 + 20, 8, 5, i + j, (x, y, e) => lift(im, x, y, -1), 0.3); }
    return im;
  } },
  // 28. pipes hung under the ceiling: a lagged steam main in canvas bandage, an iron return with flanges, two thin copper feeds, all slung from rods and straps
  { k: 'hanging_pipe_ceiling', title: 'Pipes slung under the vault, one lagged', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, DP, 1), F = field(101, S, 3, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DP, 1.6 + (F(x, y) > 0.3 ? 0.7 : 0)));
    const roll = (y0, d, f) => { for (let j = 0; j < d; j++) { const q = j / (d - 1); for (let x = 0; x < S; x++) P(im, x, y0 + j, f(x, j, q)); } };
    roll(2, 22, (x, j, q) => { const band = ((x + j * 0.8) % 12) < 1.2; return idx(RG, (q < 0.15 ? 3.2 : q < 0.4 ? 2.6 : q < 0.7 ? 1.8 : 0.8) + (band ? -1 : 0)); }); // lagging: canvas bandage wound at a slant
    for (let x = 4; x < S; x += 16) rect(im, x, 1, 2, 24, IR[1]); for (let x = 0; x < S; x += 32) rect(im, x + 14, 1, 4, 24, (i, j) => idx(IR, j === 0 ? 4 : i === 0 ? 2 : i === 3 ? 4 : 3)); // wire bindings
    roll(30, 12, (x, j, q) => idx(IR, q < 0.12 ? 4 : q < 0.3 ? 3.6 : q < 0.6 ? 2.6 : q < 0.85 ? 1.4 : 0.6));
    for (const x of [0, 32]) rect(im, x + 8, 28, 5, 16, (i, j) => (j === 0 || j === 15 ? IR[1] : i === 0 ? IR[2] : i === 4 ? IR[4] : IR[3])); for (const x of [0, 32]) for (const y of [31, 40]) { P(im, x + 10, y, IR[5]); P(im, x + 11, y, IR[3]); } // the flange and its bolts
    roll(46, 5, (x, j, q) => idx(CU, [3, 2.6, 1.8, 1, 0.4][j])); roll(54, 5, (x, j, q) => idx(CU, [3, 2.6, 1.8, 1, 0.4][j] - 0.3));
    for (const x of [26, 58]) { rect(im, x, 46, 2, 13, BZ[3]); rect(im, x - 1, 45, 4, 2, BZ[5]); rect(im, x - 1, 58, 4, 2, BZ[2]); }
    for (const x of [18, 50]) { for (let y = 0; y < 2; y++) rect(im, x, y, 2, 1, IR[3]); rect(im, x, 0, 2, 3, IR[3]); rect(im, x - 1, 24, 4, 1, IR[4]); } // a hanger rod and its strap
    for (let x = 0; x < S; x++) { P(im, x, 0, DP[0]); P(im, x, 62, DP[0]); } drip(im, 38, 61, 2, 2, VG, 1, { bead: false });
    return im;
  } },
  // 29. beams and flues: oak beams crossing in a lattice, each panel sooted black round an iron flue grating with a round mouth
  { k: 'flue_beam_lattice', title: 'Beam lattice with sooted flue gratings', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, EA, 0), BW = 10, F = field(111, S, 5, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(EA, 1.2 + (F(x, y) > 0.3 ? 0.7 : F(x, y) < -0.3 ? -0.6 : 0)));
    for (const [cx, cy] of [[37, 37], [101, 101], [101, 37], [37, 101]]) { const flue = cx === 37 && cy === 37 || cx === 101 && cy === 101;
      for (let y = -26; y <= 26; y++) for (let x = -26; x <= 26; x++) { const d = Math.hypot(x, y); if (d < 26) lift(im, cx + x, cy + y, d < 14 ? -2 : d < 20 ? -1 : (flue ? -1 : 0)); }
      if (flue) { disc(im, cx, cy, 14, (l, d) => (d > 0.88 ? IR[4 - (l < 0 ? 2 : 0)] : d > 0.78 ? IR[1] : (Math.abs(((cy - 0) - 0)) < 0 ? 0 : ((l > 0 && 0) ? 0 : DP[0]))));
        for (let k = -9; k <= 9; k += 4) { rect(im, cx + k - 1, cy - 10, 2, 20, (i, j) => (Math.hypot(k - 0.5, j - 10) < 12 ? IR[3 - (i === 0 ? 1 : 0)] : DP[0])); } // slats of the grating
        for (let y = -11; y <= 11; y++) for (let x = -11; x <= 11; x++) if (Math.hypot(x, y) > 10.6 && Math.hypot(x, y) < 12.2) P(im, cx + x, cy + y, IR[2]);
        for (let y = -14; y <= 14; y++) for (let x = -14; x <= 14; x++) { const d = Math.hypot(x, y); if (d > 12.4 && d < 14.2) P(im, cx + x, cy + y, x - y > 3 ? IR[5] : x - y < -3 ? IR[1] : IR[3]); } }
      else { disc(im, cx, cy, 6, (l, d) => idx(BZ, 1.4 + (d > 0.7 ? -0.6 : 0) + (l > 0.3 ? 1.2 : 0))); } } // the other two panels carry a bronze ceiling ring for a lamp chain
    for (const c0 of [-1, 63]) { for (let y = 0; y < S; y++) for (let i = 0; i < BW; i++) { const x = c0 + i; const t = i < 2 ? 5 : i < 3 ? 4 : i < 8 ? 3 - (hash(x >> 1, y >> 3, 5) < 0.2 ? 0.8 : 0) : i < 9 ? 1.5 : 0.5; P(im, x, y, idx(WD, t - 1)); } }
    for (const r0 of [-1, 63]) { for (let x = 0; x < S; x++) for (let j = 0; j < BW; j++) { const y = r0 + j; const t = j < 2 ? 5 : j < 3 ? 4 : j < 8 ? 3 - (hash(x >> 3, y >> 1, 6) < 0.2 ? 0.8 : 0) : j < 9 ? 1.5 : 0.5; P(im, x, y, idx(WD, t - 1)); } }
    for (const c0 of [-1, 63]) for (const r0 of [-1, 63]) for (let j = 0; j < BW; j++) for (let i = 0; i < BW; i++) { if (i === 5 && j === 5) P(im, c0 + i, r0 + j, IR[3]); } // a bolt at each crossing
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (hash(x >> 3, y >> 3, 9) < 0.35 && G(im, x, y) !== undefined) { const c = G(im, x, y); if ((x % 64 < 9 || x % 64 > 62 || y % 64 < 9 || y % 64 > 62) && x % 5 === 0 && y % 3 === 0 && false) P(im, x, y, c); }
    for (const c0 of [-1, 63]) for (let y = 0; y < S; y += 21) for (let a = 0; a < 3; a++) P(im, c0 + 3 + a, y + a, WD[0]); // grain splits in the beams
    return im;
  } },
  // 30. the star-chart ceiling (256): plaster painted with the heavens, the paint gone to brown; ecliptic and equator rings, constellations of lozenge stars, water stains and cracks across
  { k: 'star_chart_vault', title: 'Painted star charts, faded brown', kind: 'ceiling', paint() {
    const S = 256, im = mkI(S, RG, 2), F = field(121, S, 6, 4), F2 = field(122, S, 5, 3), r = rng(14);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(RG, 2.3 + (F(x, y) > 0.3 ? 0.7 : F(x, y) < -0.3 ? -0.6 : 0)));
    const pa = BZ[4], pb = BZ[5], pc = BZ[3];
    const arc = (cx, cy, rr, a0, a1, c) => ring(im, cx, cy, rr, (a) => (hash((a * 5) | 0, rr, 3) < 0.12 ? G(im, cx, cy) : c), { a0, a1 });
    for (const [cx, cy, rr, a0, a1] of [[128, 128, 118, 0, 6.2832], [128, 128, 114, 0, 6.2832], [128, 128, 58, 0, 6.2832], [128, 128, 59, 0, 6.2832], [128, 52, 100, 0.35, 2.8], [128, 51, 100, 0.35, 2.8], [128, 204, 100, 3.5, 6.0], [128, 205, 100, 3.5, 6.0]]) arc(cx, cy, rr, a0, a1, pa);
    for (let k = 0; k < 48; k++) { const a = (k / 48) * 6.2832, c0 = Math.cos(a), s0 = Math.sin(a); line(im, 128 + c0 * 114, 128 + s0 * 114, 128 + c0 * 118, 128 + s0 * 118, pa); }
    const star = (x, y, sz) => { x = Math.round(x); y = Math.round(y); P(im, x, y, pb); for (let k = 1; k <= sz; k++) { P(im, x - k, y, pa); P(im, x + k, y, pa); P(im, x, y - k, pb); P(im, x, y + k, pa); } };
    for (let c = 0; c < 11; c++) { const ang = c * 0.57 + 0.4, rad = 50 + (c % 4) * 18, bx = 128 + Math.cos(ang) * rad, by = 128 + Math.sin(ang) * rad; let px = bx, py = by; const n = 4 + (c % 3); const pts = [[px, py]];
      for (let k = 1; k < n; k++) { px += (r() - 0.4) * 22; py += (r() - 0.5) * 22; pts.push([px, py]); }
      for (let k = 0; k + 1 < n; k++) { const [a, b] = pts[k], [c2, d] = pts[k + 1]; const len = Math.hypot(c2 - a, d - b); for (let s = 4; s < len - 4; s++) if (hash(s >> 2, c * 9 + k, 4) > 0.2) P(im, a + ((c2 - a) * s) / len, b + ((d - b) * s) / len, pc); }
      pts.forEach(([x, y], k) => star(x, y, 1 + ((c + k) % 3 === 0 ? 1 : 0))); }
    for (let k = 0; k < 40; k++) { const x = r() * S, y = r() * S; star(x, y, 0); P(im, x + 1, y, pc); }
    for (const [cx, cy, rx, ry, sd] of [[60, 40, 26, 14, 1], [190, 80, 22, 24, 2], [90, 200, 28, 12, 3], [220, 210, 16, 16, 4]]) blot(im, cx, cy, rx, ry, sd, (x, y, e) => { if (e > 0.82) lift(im, x, y, -1); }, 0.3); // water has run and dried: brown tide-lines
    for (let k = 0; k < 3; k++) { let x = 30 + k * 80, y = 0; for (let s = 0; s < 90; s++) { y += 1; x += hash(s, k, 8) < 0.3 ? (hash(s, k, 9) < 0.5 ? -1 : 1) : 0; P(im, x, y, EA[1]); P(im, x + 1, y, RG[3]); } }
    return im;
  } },
];

export const STAIRS = [
  // 31. chequer-plate iron: lozenge-raised treads, a lit rolled nosing, closed risers of riveted plate
  { k: 'stair_diamond_iron', title: 'Chequer-plate iron treads, riveted risers', kind: 'stair', paint() {
    const im = new Img0();
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let c;
      if (j === 0) c = IR[5]; else if (j < 8) { c = idx(IR, 3 - (j > 5 ? 0.6 : 0)); const lx = (x + (j % 4 < 2 ? 0 : 4) + n * 3) % 8, ly = j % 4; if ((lx < 3 && ly < 2) ) c = idx(IR, 4.4); else if (lx === 3 && ly < 2) c = IR[1]; if (j === 7) c = IR[1]; }
      else if (j < 15) { c = idx(IR, 2.2 + (j === 8 ? -1.4 : 0) - (j > 12 ? 0.8 : 0)); if (x % 16 === 15 || x % 16 === 0) c = idx(IR, 1); if (j === 10 && x % 16 === 8) c = IR[5]; if (j === 11 && x % 16 === 8) c = IR[1]; if (j === 10 && x % 16 === 9) c = IR[3]; }
      else c = DP[0]; P(im, x, y0 + j, c); } });
    return im;
  } },
  // 32. sooted stone steps, acid-pitted: worn pale nosing, black soot in the angle of tread and riser, round pits eaten by spilled acid
  { k: 'stair_sooted_pits', title: 'Sooted stone steps with acid pits', kind: 'stair', paint() {
    const im = new Img0(), F = field(131, 64, 4, 3);
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let t;
      if (j < 7) t = 3.4 - (j > 4 ? 0.8 : 0) + (j === 0 ? 1.4 : 0); else if (j < 14) t = 1.7 + F(x, y0 + j) * 0.5; else t = 0.4; if (j === 7) t = 0.3;
      if (j >= 5 && j <= 7) t -= 0.8; if ((x + n * 17) % 32 === 0 && j > 0 && j < 7) t -= 1; P(im, x, y0 + j, idx(HL, t - 0.6)); }
      for (let q = 0; q < 3; q++) { const px = 6 + Math.floor(hash(n, q, 3) * 52), py = y0 + 2 + Math.floor(hash(n, q, 4) * 3); P(im, px, py, DP[0]); P(im, px + 1, py, DP[0]); P(im, px + 2, py, EA[1]); P(im, px + 1, py + 1, EA[1]); P(im, px - 1, py, HL[4]); P(im, px, py - 1, HL[4]); P(im, px + 1, py - 1, HL[4]); P(im, px + 3, py, HL[1]); }
      for (let q = 0; q < 2; q++) { const px = 10 + Math.floor(hash(n, q, 5) * 44), py = y0 + 9 + Math.floor(hash(n, q, 6) * 3); rect(im, px, py, 4, 3, (i, j) => (j === 0 ? EA[0] : DP[0])); P(im, px + 4, py + 1, HL[1]); } });
    return im;
  } },
  // 33. stone steps nosed in copper: a riveted copper strip over each nosing, green running down the riser from it
  { k: 'stair_copper_nosed', title: 'Slate steps with copper nosings', kind: 'stair', paint() {
    const im = new Img0();
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let c;
      if (j < 3) c = idx(CU, [3.6, 3, 1.8][j] - (n % 2) * 0.3); else if (j === 3) c = CU[0];
      else if (j < 9) c = idx(ST, j === 4 ? 3.2 : 2.6 - (j > 6 ? 0.4 : 0)); else if (j < 15) c = idx(ST, 1.8 - (j > 12 ? 0.6 : 0)); else c = ST[0];
      if (j >= 4 && j < 15 && (x + n * 11) % 32 === 0) c = ST[0]; P(im, x, y0 + j, c); }
      for (let x = 4; x < 64; x += 16) { P(im, x, y0 + 1, CU[5]); P(im, x + 1, y0 + 1, CU[3]); P(im, x, y0 + 2, CU[1]); }
      for (let k = 0; k < 4; k++) { const x = 3 + k * 16 + ((n * 5) % 7), len = 4 + Math.floor(hash(k, n, 3) * 6); drip(im, x, y0 + 4, len, 2, VG, 1.5, { bead: false }); } });
    return im;
  } },
  // 34. a loft ladder-stair: round oak rungs ringed with iron at the ends, worn bright in the middle, dark loft behind
  { k: 'stair_ladder_loft', title: 'Loft ladder-stair of round rungs', kind: 'stair', paint() {
    const im = new Img0();
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let c = idx(DP, 0.4 + (j > 12 ? 0.6 : 0));
      if (j >= 2 && j < 10) { const q = (j - 2) / 7, worn = Math.abs(x - 32) < 14 ? 0.8 : 0; c = idx(WD, (q < 0.15 ? 4.6 : q < 0.4 ? 4 : q < 0.7 ? 3 : q < 0.9 ? 2 : 1) + worn - (x % 32 < 3 || x % 32 > 28 ? 1.2 : 0)); if (hash(x >> 2, n, 4) < 0.1 && j > 3 && j < 8) c = idx(WD, 2.2); }
      if (j === 10) c = DP[0]; P(im, x, y0 + j, c); }
      for (const x of [0, 28, 32, 60]) { rect(im, x + 1, y0 + 2, 3, 8, (i, j) => idx(IR, j === 0 ? 4.4 : j > 5 ? 1 : 2.8)); }
      for (let x = 10; x < 64; x += 24) { P(im, x, y0 + 13, WD[1]); P(im, x + 1, y0 + 13, WD[2]); P(im, x, y0 + 14, WD[1]); } });
    return im;
  } },
  // 35. a ramp-stair of iron grating: diagonal flat bars in an angle-iron frame, the dark of the cellar through them
  { k: 'stair_grating_ramp', title: 'Grating treads of diagonal bars', kind: 'stair', paint() {
    const im = new Img0();
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let c = DP[0];
      if (j < 2) c = idx(IR, j === 0 ? 5 : 3.6); else if (j < 11) { const d = (x - j + 64 * 4 + n * 3) % 8; c = d < 3 ? idx(IR, d === 0 ? 1.6 : d === 1 ? 3.6 : 4.4 - (j > 8 ? 1 : 0)) : idx(DP, j > 8 ? 0 : 0.8); }
      else if (j < 13) c = idx(IR, j === 11 ? 3 : 1.6); else if (j < 15) c = idx(DP, 1.2 - (j - 13) * 0.6); else c = DP[0];
      if (j >= 2 && j < 11 && x % 32 < 2) c = idx(IR, 2.4 + (x % 32 === 1 ? 1 : 0)); P(im, x, y0 + j, c); }
      for (let x = 7; x < 64; x += 32) { P(im, x, y0 + 12, IR[5]); P(im, x + 1, y0 + 12, IR[3]); } });
    return im;
  } },
  // 36. a drain-stepped descent: flat wet stone steps, a gutter cut down the middle of every step with a trickle of green water and a worn lip
  { k: 'stair_drain_steps', title: 'Wet steps with a central drain channel', kind: 'stair', paint() {
    const im = new Img0(), F = field(141, 64, 4, 2);
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { const ch = x >= 24 && x < 40; let t;
      if (j < 8) t = 3.4 - (j > 5 ? 0.9 : 0) + (j === 0 ? 1.2 : 0) + F(x, y0 + j) * 0.4; else if (j < 15) t = 1.6; else t = 0.4; if (j === 8) t = 0.3;
      let c = idx(ST, t);
      if (ch && j > 0) { if (j < 3) c = idx(ST, 1.2 + (x < 26 ? -0.8 : x > 37 ? 1 : 0)); else if (j < 7) c = idx(j === 4 ? VG : DP, j === 4 ? 1.6 : 0.4 + (j === 3 ? 0 : 0)); else if (j < 15) c = idx(VG, j > 9 ? 1.2 : 1.8 + (x % 5 === 0 && j % 3 === 0 ? 0.7 : 0)); }
      if (ch && j === 0) c = idx(ST, 3); if (!ch && j < 8 && (x === 22 || x === 23)) c = idx(ST, x === 23 ? 1 : 2); if (!ch && j < 8 && (x === 40 || x === 41)) c = idx(ST, x === 40 ? 4.4 : 3);
      P(im, x, y0 + j, c); }
      for (let x = 0; x < 64; x++) if (!(x >= 22 && x < 42) && hash(x >> 3, n, 5) < 0.55) P(im, x, y0 + 1, idx(IC, 2.2)); }); // a wet gleam along each lit nosing
    return im;
  } },
];
import { Img } from './_surfaces_kit.mjs';
function Img0() { return new Img(64, 64); }
