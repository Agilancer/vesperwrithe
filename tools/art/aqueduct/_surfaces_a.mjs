// The Aqueduct's surfaces, part A: eight walls of the waterworks.
import { mkI, P, G, rect, box, line, disc, lift, shade, field, ashlar, weep, bands, wrap, split, idx, hash, rng, ST, DP, WT, MS, GL, IC, GR, LF, WX, MB, IR, WD, BK, RU, VG } from './_surfaces_kit.mjs';
const TAU = Math.PI * 2;
export const PART_A = [
  // 1. 256 tile: ashlar with the high-tide mark: a crisp lime line, weed and slime just under it, the dark wet fading out below
  { k: 'tide_ashlar', title: 'Tide-marked ashlar, lime line and weed below', kind: 'wall', paint() {
    const S = 256, TIDE = 70, F = field(11, S, 5, 4), mark = (x) => TIDE + Math.round(1.6 * Math.sin((x / S) * TAU * 3) + 0.6 * Math.sin((x / S) * TAU * 7 + 1));
    const dOf = (x, y) => (((y - mark(x)) % S) + S) % S, edge = (x, y) => 92 + F(x, y) * 34;
    const wetOf = (x, y) => { const d = dOf(x, y); return d < edge(x, y) - 14 ? 1 : d < edge(x, y) ? 0.5 : 0; };
    const im = mkI(S, ST, 4);
    const m = ashlar(im, { seed: 3, bh: 8, lo: 22, hi: 40, base: 4.3, fx: (x, y, t) => t - 1.9 * wetOf(x, y) - (dOf(x, y) > S - 4 ? 0.7 : 0) });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x, d = dOf(x, y), w = wetOf(x, y);
      if (m.B[i] < 0) { if (w) lift(im, x, y, -1); if (d === S - 1 || d === S - 2) lift(im, x, y, -1); }
      if (d === 0 && m.B[i] >= 0) P(im, x, y, WX[1]); else if (d === 1 && m.B[i] >= 0) P(im, x, y, WX[0]); else if (d === 0 || d === 1) P(im, x, y, WX[0]);
      // slime and weed on the top faces just under the mark
      if (d >= 2 && d < 30 && m.B[i] >= 0 && m.LY[i] <= 1 && hash(m.B[i], 5, 2) < 0.7 && m.LX[i] > 2 && m.LX[i] < m.W[i] * (0.4 + 0.6 * hash(m.B[i], 6, 2))) P(im, x, y, idx(GR, 2.4 + (m.LY[i] === 0 ? 1.2 : 0) + (m.LX[i] > m.W[i] * 0.5 ? 0.4 : 0)));
      if (d >= 2 && d < 14 && m.B[i] < 0 && hash(x >> 2, y >> 1, 4) < 0.5) P(im, x, y, idx(LF, 3)); }
    // the lime crust hangs in short beards under the line, and the weed in strands
    for (let x = 0; x < S; x += 4) if (hash(x, 1, 8) < 0.4) { const L = 2 + Math.floor(hash(x, 2, 8) * 2); for (let j = 0; j < L; j++) for (let i = 0; i < 3; i++) P(im, x + i, mark(x + i) + 2 + j, WX[j === L - 1 ? 0 : 1]); }
    for (let k = 0; k < 12; k++) { const x = Math.floor(hash(k, 3, 9) * S), L = 6 + Math.floor(hash(k, 4, 9) * 7);
      for (let j = 0; j < L; j++) { const sw = Math.round(Math.sin(j * 0.7 + k) * 1.2), tpr = j > L - 4; P(im, x + sw, mark(x) + 3 + j, idx(GR, tpr ? 2 : 3.2 - (j % 4 === 3 ? 1 : 0))); if (!tpr && j > 1) P(im, x + sw + 1, mark(x) + 3 + j, LF[3]); } }
    return im;
  } },
  // 2. 128 tile: a blind arch whose ring is built of wedge-shaped voussoirs; a sill under the water; the lamp-black recess and the ripple bands on its soffit
  { k: 'voussoir_rings', title: 'Voussoir arch ring over a sunken recess', kind: 'wall', paint() {
    const S = 128, im = mkI(S, ST, 3), cx = 64, sp = 68, ri = 30, ro = 41, SILL = 112, WL = 92;
    ashlar(im, { seed: 7, bh: 8, lo: 18, hi: 28, base: 3.4, fx: (x, y, t) => t - 0.3 });
    const NW = 13;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const dx = x + 0.5 - cx, dy = y + 0.5 - sp, r = Math.hypot(dx, dy), up = dy <= 0;
      const inRec = (up ? r < ri : Math.abs(dx) < ri) && y < SILL, onRing = (up ? r >= ri && r < ro : Math.abs(dx) >= ri && Math.abs(dx) < ro && y < SILL + 6);
      if (onRing) {
        let seg, edge = false;
        if (up) { const a = Math.atan2(-dy, dx), q = (a / Math.PI) * NW, f = q - Math.floor(q); seg = Math.floor(q); edge = f < 0.07 || (f > 0.93); if (Math.abs(dx) < 1.6) edge = false; }
        else { const row = Math.floor((y - sp) / 6); seg = 100 + row + (dx > 0 ? 50 : 0); edge = (y - sp) % 6 === 5; }
        let t = 4.2 + (hash(seg, 3, 5) < 0.5 ? 0.5 : -0.4);
        if (up) { const a = Math.atan2(-dy, dx); t += 0.9 * Math.cos(a - 0.8) - 0.3; if (r > ro - 1.4) t += 0.8; }
        else t += dx > 0 ? 0.8 : -0.3;
        if (Math.abs(dx) < 1.6 && up && r > ri + 1 && r < ro - 1) { t += 0.9; edge = false; if (r > ri + 4 && r < ri + 5) t = 3; }   // the keystone, one stone wider and paler
        P(im, x, y, edge ? ST[1] : idx(ST, t));
      } else if (inRec) {
        let c = idx(DP, y % 8 === 7 ? 0.6 : 1.4);
        const d = (up ? ri - r : 99);
        if (x - (cx - ri) < 3) c = idx(ST, 4.4); else if (up && d < 3) c = ST[1];           // the lit west reveal and the dark soffit
        if (y >= WL) c = idx(WT, [2, 1, 2, 1, 1, 2, 1][(y - WL) % 7]);
        if (y === WL) c = IC[3];
        P(im, x, y, c);
      }
    }
    for (let k = 0; k < 6; k++) { const y = 33 + k * 4, w = 18 - k * 2 - (k % 2) * 2, x0 = cx - (w >> 1) + (k % 2 ? 3 : -2); for (let i = 0; i < w; i++) P(im, x0 + i, y, idx(IC, k < 2 ? 2 : 1)); }   // the cold ripple light thrown up on the soffit
    for (let k = 0; k < 4; k++) { const y = WL + 3 + k * 5, x0 = 42 + k * 9 + (k % 2) * 14; for (let i = 0; i < 6; i++) P(im, x0 + i, y, IC[3]); }
    box(im, cx - ri - 3, SILL, ri * 2 + 6, 7, ST, 5, { hi: 1, lo: 1.5, e: 0.5 });
    for (let i = 0; i < 30; i++) P(im, cx - 15 + i, SILL + 1, idx(GR, 3 + (i % 9 > 5 ? 1 : 0)));   // moss on the sill's lit top
    for (let k = 0; k < 5; k++) weep(im, cx - 24 + k * 12, SILL + 7, 4 + (k % 3) * 2, ST, 2);
    return im;
  } },
  // 3. 128 tile: travertine laid down in wavy layers by dripping lime, each layer a lit lip over a dark undercut; cavities, a few flaked patches of stone
  { k: 'lime_travertine', title: 'Lime-crust travertine in wavy layers', kind: 'wall', paint() {
    const S = 128, F = field(31, S, 5, 3), F2 = field(33, S, 4, 5), im = mkI(S, WX, 1), SEQ = [[WX, 1.2], [WX, 1.6], [WX, 1], [MB, 4.2], [WX, 1.4], [WX, 0.8], [WX, 1.4], [MB, 3.6]];
    const bh = (b) => 6 + ((b * 5) % 3) * 2, edges = [0]; while (edges[edges.length - 1] < S) edges.push(edges[edges.length - 1] + bh(edges.length));
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const v = y + 3.5 * Math.sin((x / S) * TAU * 2 + 0.5) + 2 * F(x, y) + 1.2 * Math.sin((x / S) * TAU * 5), vv = ((v % S) + S) % S;
      let b = 0; while (b < edges.length - 1 && vv >= edges[b + 1]) b++; const f = vv - edges[b], h = edges[b + 1] - edges[b], [R, t] = SEQ[b % SEQ.length];
      P(im, x, y, idx(R, t + (f < 1 ? 1 : f >= h - 1 ? -1.6 : f >= h - 2 ? -0.6 : 0) + (F2(x, y) > 0.5 ? 0.4 : 0)));
    }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (F(x, y + 40) > 0.62 && F2(x, y) < 0.35) { const j = Math.floor(y / 8), ly = y % 8, lx = (x + (j % 2) * 12) % 24;
      P(im, x, y, ly === 7 || lx === 23 ? ST[1] : idx(ST, 3.4 + (ly === 0 ? 1 : 0) + (lx === 22 ? 0.6 : 0))); } }
    for (let k = 0; k < 9; k++) { const cx = Math.floor(hash(k, 1, 4) * S), cy = Math.floor(hash(k, 2, 4) * S), w = 4 + Math.floor(hash(k, 3, 4) * 3);
      rect(im, cx, cy, w, 2, ST[2]); rect(im, cx + 1, cy + 2, w - 1, 1, ST[1]); rect(im, cx + 1, cy + 3, w, 1, WX[2]); P(im, cx + w, cy + 2, WX[2]); }
    for (let k = 0; k < 8; k++) { const x = Math.floor(hash(k, 5, 4) * S), y = Math.floor(hash(k, 6, 4) * S), L = 4 + Math.floor(hash(k, 7, 4) * 4);
      for (let j = 0; j < L; j++) { const hw = Math.max(0, 2 - Math.floor(j / 2)); for (let i = -hw; i <= hw; i++) P(im, x + i, y + j, i > 0 ? WX[2] : i < 0 ? WX[0] : WX[1]); } }
    return im;
  } },
  // 4. 64 tile: dressed stone gone to slime: whole blocks green-black, the others only stained at the joints, wet glints on the arrises
  { k: 'slimed_weed_stone', title: 'Slime-green stone with hanging weed', kind: 'wall', paint() {
    const S = 64, F = field(41, S, 4, 3), im = mkI(S, ST, 3);
    const m = ashlar(im, { seed: 9, bh: 8, lo: 14, hi: 22, base: 3.4, R: (x, y, b) => (hash(b, 3, 6) < 0.55 ? GR : ST), joint: [LF, 2], fx: (x, y, t, b) => (hash(b, 3, 6) < 0.55 ? t - 0.6 + F(x, y) * 0.5 : t - 0.2 + F(x, y) * 0.4) });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x; if (m.B[i] >= 0 && m.LY[i] === 0 && m.LX[i] > 2 && m.LX[i] < m.W[i] - 5 && (m.B[i] + (m.LX[i] >> 2)) % 3 === 0) P(im, x, y, idx(hash(m.B[i], 3, 6) < 0.55 ? GR : IC, hash(m.B[i], 3, 6) < 0.55 ? 4.4 : 3));
      if (m.B[i] >= 0 && hash(m.B[i], 3, 6) >= 0.55 && m.LY[i] >= 5 && m.LY[i] <= 6 && F(x, y) > 0.1) P(im, x, y, idx(GR, 2)); }
    for (const [x, y, L] of [[9, 7, 13], [30, 23, 11], [50, 39, 15], [20, 47, 9]]) for (let j = 0; j < L; j++) { const sw = Math.round(Math.sin(j * 0.6 + x) * 1.4); P(im, x + sw, y + j, idx(GR, j > L - 4 ? 1.5 : 3.4 - (j % 5 === 4 ? 1.2 : 0))); P(im, x + sw + 1, y + j, LF[j % 6 > 2 ? 3 : 2]); }
    return im;
  } },
  // 5. 128 tile: coursed stone with weep lines: bold dark wet runs from the joints, a lime nub at the head, moss where each run ends
  { k: 'weep_streaks', title: 'Weep lines running down from the joints', kind: 'wall', paint() {
    const S = 128, im = mkI(S, ST, 4); ashlar(im, { seed: 13, bh: 8, lo: 18, hi: 30, base: 4.4 });
    [8, 27, 41, 58, 70, 88, 99, 114, 20, 50, 79, 106].forEach((x0, k) => { const y0 = 8 * Math.floor(hash(k, 1, 6) * 16) + 7, L = 28 + Math.floor(hash(k, 2, 6) * 44), wd = 3 + (k % 3 === 0 ? 1 : 0);
      for (let j = 2; j < L; j++) { const d = j < 14 ? -2 : j < L * 0.7 ? -2 : -1; for (let i = 0; i < wd; i++) { lift(im, x0 + i, y0 + j, d); if (j < 10 && i > 0) lift(im, x0 + i, y0 + j, -1); } lift(im, x0 + wd, y0 + j, j > 3 ? 1 : 0); }
      rect(im, x0 - 1, y0, wd + 2, 3, (i, j) => (j === 0 ? WX[2] : j === 1 ? WX[1] : WX[0]));
      for (let i = 0; i < wd + 2; i++) for (let j = 0; j < 3; j++) P(im, x0 - 1 + i, y0 + L + j, idx(GR, 2.4 + (j === 0 ? 1 : j === 2 ? -1 : 0) + (i > 2 ? 0.5 : 0))); });
    return im;
  } },
  // 6. 64 tile: sluice planking gone black in the wet: four broad vertical oak boards, two iron-strapped wales, rust and weed run from the bolts
  { k: 'sluice_planking', title: 'Black wet sluice boards with iron-strapped wales', kind: 'wall', paint() {
    const S = 64, im = mkI(S, BK, 1);
    for (let k = 0; k < 4; k++) { const x0 = k * 16, w = 16, bt = 1.2 + (k % 2 ? 0.5 : 0);
      for (let y = 0; y < S; y++) for (let i = 0; i < w; i++) { let t = bt + (i === 0 ? -1.4 : i === 1 ? -0.4 : i === w - 2 ? 0.9 : i === w - 1 ? -1.6 : 0.1); const gr = hash(k, (y + (i >> 2) * 11) >> 3, 4); if (i >= 3 && i <= 12 && gr < 0.22 && y % 8 < 6) t -= 0.7; if ((i === 5 || i === 10) && gr > 0.5 && y % 16 < 9) t += 0.5; P(im, x0 + i, y, idx(WD, t)); }
      for (let q = 0; q < 2; q++) { const y = Math.floor(hash(k, q + 20, 3) * 50), x = x0 + 4 + q * 5; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) P(im, x + i, y + j, idx(WD, j === 1 ? 0.2 : 0.8 + (i === 1 ? 0.3 : 0))); } }
    for (const y0 of [8, 40]) { rect(im, 0, y0, S, 12, (i, j) => idx(IR, j === 0 ? 3.4 : j === 11 ? 0.4 : j > 8 ? 1 : 2));
      for (let x = 4; x < S; x += 8) { rect(im, x, y0 + 4, 3, 3, (i, j) => (j === 0 && i < 2 ? IR[5] : j === 2 || i === 0 ? IR[1] : IR[3]));
        for (let j = 0; j < 6 + (x % 3) * 2; j++) { P(im, x + 1, y0 + 12 + j, RU[j < 3 ? 2 : 1]); if (j > 1) P(im, x + 2, y0 + 12 + j, RU[0]); } } }
    for (let k = 0; k < 4; k++) { const x = 6 + k * 16, y = 54 - (k % 2) * 32, L = 7 + (k % 3) * 2; for (let j = 0; j < L; j++) { P(im, x, y + j, GR[j < 2 ? 3 : 2]); if (j > 1 && j < L - 2) P(im, x + 1, y + j, LF[3]); } }
    for (let k = 0; k < 4; k++) for (let j = 0; j < 12; j++) P(im, k * 16 + 14, 22 + j, idx(IC, j % 6 < 4 ? 1 : 0.5));
    return im;
  } },
  // 7. 128 tile: riveted iron plates, lapped; rust blooms at the edges and round the rivets, runs from each rivet row; sound plate between
  { k: 'rusted_plate', title: 'Lapped iron plates gone to rust', kind: 'wall', paint() {
    const S = 128, F = field(71, S, 7, 6), im = mkI(S, IR, 2), rows = [[0, 32, [48, 32, 48]], [32, 32, [24, 56, 48]], [64, 32, [56, 48, 24]], [96, 32, [40, 40, 48]]];
    for (const [y0, h, ws] of rows) { let x0 = Math.floor(hash(y0, 1, 7) * 20);
      for (const w of ws) { const id = hash(x0, y0, 5);
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + i, y = y0 + j; let R = IR, t = 2.5 + (id < 0.3 ? -0.5 : id > 0.7 ? 0.4 : 0);
          const f = F(x, y) + (j > h - 7 ? 0.32 : 0) + (i < 3 || i > w - 4 ? 0.1 : 0); if (f > 0.44) { R = RU; t = f > 0.6 ? 2 : 1.2; } else if (f > 0.32) { R = RU; t = 0.4; }
          if (j === 0) t += R === IR ? 1.1 : 0.8; else if (j === h - 1) t = 0.4; else if (j === h - 2) t -= 0.7; if (i === w - 1) t = R === IR ? 0.7 : 0.4; else if (i === w - 2) t += 0.5; else if (i === 0) t -= 0.4; P(im, x, y, idx(R, t)); }
        for (const yy of [y0 + 4, y0 + h - 6]) for (let x = x0 + 4; x < x0 + w - 3; x += 8) { P(im, x, yy, IR[5]); P(im, x + 1, yy, IR[4]); P(im, x, yy + 1, IR[2]); P(im, x + 1, yy + 1, IR[1]);
          if (hash(x, yy, 9) < 0.6) { const L = 4 + Math.floor(hash(x, yy, 10) * 9); for (let q = 0; q < L; q++) { P(im, x, yy + 2 + q, RU[q < 4 ? 1.4 : 1]); P(im, x + 1, yy + 2 + q, RU[0]); } } }
        x0 += w; } }
    return im;
  } },
  // 8. 64 tile: the tide zone of a cut stone: barnacle colonies in tight stagger, a mussel bed, wet rock between
  { k: 'barnacle_stone', title: 'Barnacle colonies and mussel beds on wet stone', kind: 'wall', paint() {
    const S = 64, im = mkI(S, ST, 3), F = field(81, S, 4, 3);
    ashlar(im, { seed: 5, bh: 16, lo: 22, hi: 40, base: 3, fx: (x, y, t) => t - 0.2 + F(x, y) * 0.3 });
    const cone = (x, y) => { P(im, x + 1, y, MB[5]); P(im, x + 2, y, MB[6]); for (let i = 0; i < 4; i++) P(im, x + i, y + 1, i === 3 ? MB[6] : i === 0 ? MB[3] : MB[5]); for (let i = 0; i < 4; i++) P(im, x + i, y + 2, i === 3 ? ST[1] : ST[0]); };
    for (const [cx, cy] of [[4, 6], [34, 3], [44, 36], [10, 40], [24, 26]]) for (let r = 0; r < 3; r++) for (let q = 0; q < 5 - (r % 2); q++) { if ((q + r * 3 + cx) % 7 === 0) continue; cone(cx + q * 5 + (r % 2) * 2 + (hash(q, r, cx) < 0.5 ? 1 : 0), cy + r * 3); }
    for (const [mx, my] of [[44, 6], [4, 22], [32, 52]]) for (let r = 0; r < 2; r++) for (let q = 0; q < 3; q++) { const x = mx + q * 7 + (r % 2) * 3, y = my + r * 4; rect(im, x, y, 7, 4, (i, j) => { const e = (i === 0 || i === 6) && (j === 0 || j === 3); if (e) return idx(ST, 3); return j === 0 ? DP[4] : j === 1 ? (i > 3 ? DP[3] : DP[2]) : j === 2 ? DP[1] : ST[0]; }); }
    return im;
  } },
];
