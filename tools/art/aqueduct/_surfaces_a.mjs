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
  // 3. 128 tile: travertine laid down in wavy layers by the dripping lime, cavities and a patch of the stone showing through
  { k: 'lime_travertine', title: 'Lime-crust travertine in wavy layers', kind: 'wall', paint() {
    const S = 128, F = field(31, S, 5, 3), F2 = field(33, S, 4, 5), im = mkI(S, WX, 1), SEQ = [[WX, 1], [WX, 2], [WX, 1], [MB, 5], [WX, 1], [WX, 0], [MB, 4], [WX, 1]];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const v = y + 5 * Math.sin((x / S) * TAU * 2 + 0.5) + 3 * F(x, y) + 1.5 * Math.sin((x / S) * TAU * 5), vv = ((v % S) + S) % S, b = Math.floor(vv / 8), f = vv - b * 8, [R, t] = SEQ[b % SEQ.length];
      let c = idx(R, t + (f < 1.2 ? 1 : f > 6.3 ? -1 : 0) + (F2(x, y) > 0.55 ? 0.5 : 0)); if (R === WX && f > 6.3 && t === 0) c = WX[0];
      P(im, x, y, c);
    }
    // places where the crust has flaked off and the wet stone shows, coursed
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (F(x * 1.0, y * 1.0 + 40) > 0.46 && F2(x, y) < 0.5) { const j = Math.floor(y / 8), ly = y % 8, off = (j % 2) * 12, lx = (x + off) % 24;
      P(im, x, y, ly === 7 || lx === 23 ? ST[1] : idx(ST, 3.2 + (ly === 0 ? 1 : 0) + (lx === 22 ? 0.6 : 0))); } }
    // cavities: dark inside, lit lip at the lower right
    for (let k = 0; k < 11; k++) { const cx = Math.floor(hash(k, 1, 4) * S), cy = Math.floor(hash(k, 2, 4) * S), w = 3 + Math.floor(hash(k, 3, 4) * 3);
      rect(im, cx, cy, w, 2, ST[1]); rect(im, cx + 1, cy + 2, w - 1, 1, ST[2]); rect(im, cx + 1, cy + 3, w, 1, WX[2]); P(im, cx + w, cy + 2, WX[2]); }
    // drip noses: pale cones hanging from the lip of a layer
    for (let k = 0; k < 9; k++) { const x = Math.floor(hash(k, 5, 4) * S), y = Math.floor(hash(k, 6, 4) * S), L = 3 + Math.floor(hash(k, 7, 4) * 4);
      for (let j = 0; j < L; j++) { const hw = Math.max(0, 2 - Math.floor(j / 2)); for (let i = -hw; i <= hw; i++) P(im, x + i, y + j, i > 0 ? WX[2] : i < 0 ? WX[0] : WX[1]); } }
    return im;
  } },
  // 4. 64 tile: dressed stone gone to slime: green over the faces, the joints black-green, wet glints, weed hanging from a course
  { k: 'slimed_weed_stone', title: 'Slime-green stone with hanging weed', kind: 'wall', paint() {
    const S = 64, F = field(41, S, 4, 3), im = mkI(S, GR, 2);
    const m = ashlar(im, { seed: 9, bh: 8, lo: 14, hi: 22, base: 3, R: (x, y) => (F(x, y) > -0.25 ? GR : ST), joint: [LF, 2], fx: (x, y, t) => t - 0.2 + F(x, y) * 0.5 });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x; if (m.B[i] >= 0 && m.LY[i] === 0 && m.LX[i] > 2 && m.LX[i] < m.W[i] - 5 && (m.B[i] + (m.LX[i] >> 2)) % 3 === 0) P(im, x, y, idx(IC, 3)); }
    for (const [x, y, L] of [[9, 7, 13], [30, 23, 11], [50, 39, 15], [20, 47, 9]]) for (let j = 0; j < L; j++) { const sw = Math.round(Math.sin(j * 0.6 + x) * 1.4); P(im, x + sw, y + j, idx(GR, j > L - 4 ? 1.5 : 3.4 - (j % 5 === 4 ? 1.2 : 0))); P(im, x + sw + 1, y + j, LF[j % 6 > 2 ? 3 : 2]); }
    return im;
  } },
  // 5. 128 tile: coursed stone with weep lines: dark wet runs from the joints, a lime nub at the head, moss where each run ends
  { k: 'weep_streaks', title: 'Weep lines running down from the joints', kind: 'wall', paint() {
    const S = 128, im = mkI(S, ST, 4), m = ashlar(im, { seed: 13, bh: 8, lo: 18, hi: 30, base: 4.4 });
    const col = [8, 27, 41, 58, 70, 88, 99, 114, 20, 50, 79, 106];
    col.forEach((x0, k) => { const y0 = 8 * Math.floor(hash(k, 1, 6) * 16) + 7, L = 26 + Math.floor(hash(k, 2, 6) * 44), wd = 2 + (k % 3 === 0 ? 1 : 0);
      rect(im, x0 - 1, y0, 3, 2, (i, j) => (j === 0 ? WX[1] : WX[0]));
      for (let j = 2; j < L; j++) { const t = j < 12 ? -2.1 : j < L * 0.7 ? -1.6 : -1.1; for (let i = 0; i < wd; i++) lift(im, x0 + i, y0 + j, Math.round(t) - 0);
        if (j > 3) lift(im, x0 + wd, y0 + j, j < 12 ? 0 : 1); }
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) P(im, x0 - 1 + i, y0 + L + j, idx(GR, 2.6 + (j === 0 && i > 1 ? 1 : 0))); });
    return im;
  } },
  // 6. 64 tile: sluice planking gone black in the wet: vertical oak, two iron-strapped wales, rust and weed run from the bolts
  { k: 'sluice_planking', title: 'Black wet sluice planks with iron-strapped wales', kind: 'wall', paint() {
    const S = 64, im = mkI(S, BK, 1);
    for (let k = 0; k < 8; k++) { const x0 = k * 8, w = 8, bt = 1.6 + (hash(k, 1, 3) < 0.5 ? 0.6 : 0) + (k === 3 ? -0.4 : 0);
      for (let y = 0; y < S; y++) for (let i = 0; i < w; i++) { let t = bt + (i === 0 ? -1.2 : i === 1 ? 0 : i === w - 2 ? 0.8 : i === w - 1 ? -1.4 : 0.2); const gr = hash(k, (y + (i >> 1) * 13) >> 3, 4); if (i >= 2 && i <= 5 && gr < 0.26 && y % 8 < 6) t -= 0.6; P(im, x0 + i, y, idx(WD, t)); }
      for (let y = Math.floor(hash(k, 9, 3) * 40); y < S; y += 29 + k % 3) { P(im, x0 + 3, y, WD[1]); P(im, x0 + 4, y, WD[1]); P(im, x0 + 4, y + 1, WD[0]); } }
    for (const y0 of [10, 42]) { rect(im, 0, y0, S, 10, (i, j) => idx(IR, j === 0 ? 3.4 : j === 9 ? 0.6 : j > 6 ? 1.2 : 2.2));      // the wale: an iron strap across the planks
      for (let x = 3; x < S; x += 8) { rect(im, x, y0 + 3, 3, 3, (i, j) => (j === 0 && i < 2 ? IR[5] : j === 2 || i === 0 ? IR[1] : IR[3]));
        for (let j = 0; j < 5 + (x % 3) * 2; j++) { P(im, x + 1, y0 + 7 + j, RU[j < 3 ? 2 : 1]); } } }
    for (let k = 0; k < 5; k++) { const x = 6 + k * 13, y = 21 + (k % 2) * 32, L = 7 + (k % 3) * 2; for (let j = 0; j < L; j++) { P(im, x, y + j, GR[j < 2 ? 3 : 2]); if (j > 1 && j < L - 2) P(im, x + 1, y + j, LF[3]); } }
    for (let y = 0; y < S; y += 32) for (let x = 0; x < S; x += 8) if (hash(x, y, 8) < 0.6) for (let j = 0; j < 4; j++) P(im, x + 6, y + 24 + j, idx(IC, 1 + (j < 2 ? 1 : 0)));   // wet sheen on the lit edge
    return im;
  } },
  // 7. 128 tile: riveted iron plates, lapped, rusted through in patches; rust bleeds down from every rivet row
  { k: 'rusted_plate', title: 'Lapped iron plates gone to rust', kind: 'wall', paint() {
    const S = 128, F = field(71, S, 6, 4), im = mkI(S, IR, 2), rows = [[0, 32, [48, 32, 48]], [32, 32, [24, 56, 48]], [64, 32, [56, 48, 24]], [96, 32, [40, 40, 48]]];
    for (const [y0, h, ws] of rows) { let x0 = Math.floor(hash(y0, 1, 7) * 20);
      for (const w of ws) { const id = hash(x0, y0, 5);
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + i, y = y0 + j; let R = IR, t = 2.4 + (id < 0.3 ? -0.4 : id > 0.7 ? 0.4 : 0);
          const f = F(x, y) + (j > h - 8 ? 0.25 : 0) + (i < 4 ? 0.12 : 0); if (f > 0.1) { R = RU; t = f > 0.3 ? 2 : 1; if (f > 0.5) t = 3; } else if (f > -0.02) { R = RU; t = 0.6; }
          if (j === 0) t += 1.1; else if (j === h - 1) t = 0.4; else if (j === h - 2) t -= 0.7; if (i === w - 1) t = R === IR ? 0.7 : 0.4; else if (i === w - 2) t += 0.6; else if (i === 0) t -= 0.4; P(im, x, y, idx(R, t)); }
        for (const yy of [y0 + 4, y0 + h - 6]) for (let x = x0 + 4; x < x0 + w - 3; x += 8) { P(im, x, yy, IR[5]); P(im, x + 1, yy, IR[4]); P(im, x, yy + 1, IR[2]); P(im, x + 1, yy + 1, IR[1]);
          const L = 4 + Math.floor(hash(x, yy, 9) * 10); for (let q = 0; q < L; q++) { P(im, x, yy + 2 + q, RU[q < 4 ? 2 : 1]); if (q > 2 && q < L - 2) P(im, x + 1, yy + 2 + q, RU[0]); } }
        x0 += w; } }
    return im;
  } },
  // 8. 64 tile: the tide zone of a cut stone: barnacle cones in colonies, beds of mussels, bare wet rock between
  { k: 'barnacle_stone', title: 'Barnacle colonies and mussel beds on wet stone', kind: 'wall', paint() {
    const S = 64, im = mkI(S, ST, 3), F = field(81, S, 4, 3);
    ashlar(im, { seed: 5, bh: 16, lo: 22, hi: 40, base: 3, fx: (x, y, t) => t - 0.2 + F(x, y) * 0.6 });
    const cone = (x, y, s) => { const w = s ? 5 : 4, h = s ? 4 : 3;
      for (let j = 0; j < h; j++) { const hw = w - 2 * Math.floor((h - 1 - j) / 2) ; const x0 = x + Math.floor((w - Math.min(w, 2 + j * 2)) / 2);
        for (let i = 0; i < Math.min(w, 2 + j * 2); i++) { const e = i === Math.min(w, 2 + j * 2) - 1; P(im, x0 + i, y + j, j === h - 1 ? ST[0] : e ? MB[6] : j === 0 ? MB[5] : i === 0 ? MB[3] : MB[4]); } } };
    for (const [cx, cy] of [[6, 8], [36, 14], [50, 40], [14, 44], [26, 28]]) { const n = 7; for (let k = 0; k < n; k++) { const x = cx + Math.round((hash(k, cx, 1) - 0.5) * 16), y = cy + Math.round((hash(k, cy, 2) - 0.5) * 9); cone(x, y, k % 2); } }
    for (const [mx, my] of [[48, 6], [10, 26], [30, 52]]) for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) { const x = mx + q * 5 + (r % 2) * 2, y = my + r * 3; rect(im, x, y, 5, 3, (i, j) => (j === 0 ? DP[3] : j === 1 ? (i > 2 ? DP[2] : DP[1]) : ST[0])); P(im, x + 4, y, ST[5]); }
    return im;
  } },
];
