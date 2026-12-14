// The Aqueduct's surfaces, round-two rebuilds (critic notes): stretcher brick, setts, coursed rubble, through-slab wall, opus incertum,
// segmental voussoir rings, slime films from sills, the sluice-wheel medallion, a locked grille, ochre travertine, a calmer grating, a single weir fall.
import { mkI, P, G, rect, box, line, disc, lift, shade, field, ashlar, wrap, split, idx, hash, rng, ST, DP, WT, MS, IC, GR, LF, WX, MB, IR, WD, BK, RU, VG } from './_surfaces_kit.mjs';
import { PART_C } from './_surfaces_c.mjs';
const ITEMS_BASE = Object.fromEntries(PART_C.map((i) => [i.k, i]));
const TAU = Math.PI * 2;
// courses of different heights, some with a long through-stone; returns joint mask J (1 on joints) so later passes can find the top faces
function courseWall(im, o) {
  const S = im.w, J = new Uint8Array(S * S), B = new Int32Array(S * S).fill(-1), F = field(o.seed + 5, S, 4, 3); let y0 = 0, id = 0;
  o.rows.forEach((row, j) => { const r = rng(o.seed * 31 + j), h = row.h; let ws;
    if (row.long) { const L = row.long[0] + Math.floor(r() * (row.long[1] - row.long[0] + 1)); ws = [L, ...split(S - L, row.lo, row.hi, r)]; } else ws = split(S, row.lo, row.hi, r);
    let x0 = Math.floor(r() * S);
    for (const w of ws) { const b = id++, tb = (o.base ?? 3.6) + (hash(b, j, o.seed) - 0.5) * 1.4;
      for (let ly = 0; ly < h; ly++) for (let lx = 0; lx < w; lx++) { const x = wrap(x0 + lx, S), y = y0 + ly, i = y * S + x;
        const corner = (lx < 2 && ly < 2 && row.round) || (lx > w - 4 && ly < 2 && row.round) || (lx < 2 && ly > h - 4 && row.round);
        if (ly === h - 1 || lx === w - 1 || corner) { J[i] = 1; im.d[i] = idx(o.joint ?? ST, o.jt ?? 0.6); continue; }
        B[i] = b; let t = tb + F(x, y) * 0.4; if (ly === 0) t += 1; else if (ly === h - 2) t -= 0.8; if (lx === w - 2) t += 0.6; else if (lx === 0) t -= 0.4; im.d[i] = idx(o.R ?? ST, t); }
      x0 += w; }
    y0 += h; });
  return { J, B, S };
}
const mossTops = (im, m, seed, p = 0.6, R = GR) => { const S = m.S; for (let x = 0; x < S; x++) { let run = 0; for (let y = 0; y < S * 2; y++) { const yy = y % S, i = yy * S + x; if (m.J[i]) { run = -1; continue; }
  if (run === -1) { run = hash(x >> 1, yy, seed) < p ? 1 + Math.floor(hash(x, yy, seed + 1) * 3.4) : 0; } if (run > 0) { P(im, x, yy, idx(R, (run === 1 ? 4 : 3) - (hash(x, y, 3) < 0.2 ? 1 : 0))); run--; } } } };
const ITEMS = {};
ITEMS.channel_brick_stretcher = { k: 'channel_brick_stretcher', title: 'Stretcher-bond channel brick, water-polished arrises', kind: 'wall', paint() {
  const S = 64, im = mkI(S, ST, 3), F = field(91, S, 4, 3);
  const m = ashlar(im, { seed: 41, bh: 8, lo: 16, hi: 16, base: 3, vary: 1.2, joint: [ST, 0.8], fx: (x, y, t, b, lx, ly, w) => t + F(x, y) * 0.3 });
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x, b = m.B[i]; if (b < 0) continue; const pol = hash(b, 4, 4) < 0.65;
    if (pol && m.LY[i] === 0) P(im, x, y, ST[6]); else if (pol && m.LX[i] === m.W[i] - 2) P(im, x, y, ST[5]);
    if (m.LY[i] === 3 && hash(b, 5, 5) < 0.5 && m.LX[i] > 3 && m.LX[i] < 9) P(im, x, y, IC[2]); }
  return im;
} };
ITEMS.slime_setts = { k: 'slime_setts', title: 'Setts with a slime film pooled in the joints', kind: 'floor', paint() {
  const S = 64, im = mkI(S, ST, 3), F = field(51, S, 4, 3);
  const m = ashlar(im, { seed: 51, bh: 8, lo: 12, hi: 16, base: 3.6, joint: [GR, 1], vary: 1.2, fx: (x, y, t) => t + F(x, y) * 0.4 });
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x;
    if (m.B[i] < 0) { if (hash(x >> 1, y >> 1, 7) < 0.45) P(im, x, y, GR[2]); continue; }
    if (hash(m.B[i], 9, 3) < 0.55 && (m.LY[i] >= 5 || m.LX[i] >= m.W[i] - 3)) P(im, x, y, idx(GR, 1.8 + (m.LY[i] === 5 ? 0.6 : 0)));
    if (m.LY[i] === 0 && hash(m.B[i], 2, 2) < 0.5 && m.LX[i] > 3 && m.LX[i] < 8) P(im, x, y, IC[3]); }
  return im;
} };
ITEMS.coursed_rubble_through = { k: 'coursed_rubble_through', title: 'Coursed rubble with long through-stones and moss', kind: 'wall', paint() {
  const S = 128, im = mkI(S, ST, 3), hs = [12, 16, 10, 14, 12, 16, 10, 14, 12, 12];
  const m = courseWall(im, { seed: 61, base: 3.5, round: true, rows: hs.map((h, j) => ({ h, lo: 14, hi: 32, round: true, long: j % 3 === 1 ? [50, 62] : null })) });
  mossTops(im, m, 12, 0.55); return im;
} };
ITEMS.weep_throughslabs = { k: 'weep_throughslabs', title: 'Large through-slabs with weep runs from the joints', kind: 'wall', paint() {
  const S = 128, im = mkI(S, ST, 4), rows = [16, 8, 16, 8, 16, 8, 16, 8, 16, 8, 8].map((h) => (h === 16 ? { h, lo: 36, hi: 60 } : { h, lo: 14, hi: 24 }));
  const m = courseWall(im, { seed: 71, base: 4.4, rows, jt: 1 });
  [10, 34, 52, 77, 98, 118, 22, 66, 88].forEach((x0, k) => { const y0 = 16 * Math.floor(hash(k, 1, 6) * 5) + 14, L = 24 + Math.floor(hash(k, 2, 6) * 36), wd = 3 + (k % 2);
    for (let j = 1; j < L; j++) { const w2 = j > L - 8 ? Math.max(1, wd - Math.floor((j - (L - 8)) / 3)) : wd; for (let i = 0; i < w2; i++) lift(im, x0 + i, y0 + j, j < 3 ? -1 : -2); }
    if (k % 3 !== 1) rect(im, x0 - 1, y0 - 1, wd + 2, 2, (i, j) => (j === 0 ? WX[1] : WX[0]));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) P(im, x0 - 1 + i, y0 + L + j, idx(GR, 2.6 + (j === 0 ? 1 : -0.4))); });
  return im;
} };
ITEMS.opus_incertum_lime = { k: 'opus_incertum_lime', title: 'Opus incertum: small irregular stones in pale lime mortar', kind: 'wall', paint() {
  const S = 128, N = 11, cw = S / N, pts = [], im = mkI(S, MB, 3);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) pts.push([(i + 0.5 + (hash(i, j, 81) - 0.5) * 0.9 + (j % 2 ? 0.5 : 0)) * cw, (j + 0.5 + (hash(i, j, 82) - 0.5) * 0.9) * cw, i + j * N]);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let d1 = 1e9, d2 = 1e9, b = -1, bx = 0, by = 0;
    for (const [px, py, id] of pts) for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { const dx = x - (px + ox), dy = y - (py + oy); if (Math.abs(dx) > 14 || Math.abs(dy) > 14) continue; const d = Math.hypot(dx, dy * 1.1) + 0.2 * Math.abs(dx); if (d < d1) { d2 = d1; d1 = d; b = id; bx = dx; by = dy; } else if (d < d2) d2 = d; }
    if (d2 - d1 < 3.4) { P(im, x, y, idx(MB, 3 + (hash(x >> 2, y >> 2, 3) < 0.3 ? 0.6 : 0) + (by < 0 ? 0.6 : 0))); continue; }
    P(im, x, y, idx(ST, 2.4 + hash(b, 1, 9) * 2 + (bx * 0.06 - by * 0.07) - (d2 - d1 < 5 ? 0.6 : 0))); }
  return im;
} };
ITEMS.segmental_ripple = { k: 'segmental_ripple', title: 'Segmental voussoir rings with ripple light', kind: 'wall', paint() {
  const S = 128, im = mkI(S, ST, 3); ashlar(im, { seed: 91, bh: 8, lo: 14, hi: 22, base: 2.6, fx: (x, y, t) => t - 0.2 });
  const Ro = 26, Ri = 18, A = Math.asin(15 / Ro), NV = 7;
  for (let k = 0; k < 4; k++) { const ytop = k * 32 + 1, cy = ytop + Ro;
    for (let i = 0; i < 4; i++) { const cx = i * 32 + 16 + (k % 2) * 16;
      for (let y = ytop; y < ytop + 16; y++) for (let x = cx - 16; x < cx + 16; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < Ri || d >= Ro || Math.abs(dx) > 15) continue;
        const a = Math.atan2(dx, -dy) / A, q = ((a + 1) / 2) * NV, f = q - Math.floor(q), seg = Math.floor(q); let t = 4.6 + (seg % 2 ? 0.5 : -0.2) + 0.6 * dx / 15 + (d > Ro - 1.5 ? 0.7 : 0);
        P(im, x, y, f < 0.08 ? ST[1] : idx(ST, t)); }
      for (let x = cx - 12; x < cx + 12; x++) P(im, x, ytop + 17 + Math.round(-Math.cos(((x - cx) / 12) * 1.2) * 0), ST[0]); } }
  const r = rng(91);
  for (let y = 12, kk = 0; y < S - 8; kk++, y += 6 + (kk % 3)) { const dens = Math.max(0, 1 - Math.abs(y - 64) / 52), n = Math.floor(2 + dens * 4);
    for (let q = 0; q < n; q++) { const x0 = Math.floor(r() * S), L = Math.max(4, Math.floor((5 + r() * 11) * (0.5 + dens))); for (let i = 0; i < L; i++) P(im, x0 + i, y, idx(IC, 2.4 + dens * 1.4 - (i < 2 || i > L - 3 ? 1.2 : 0))); } }
  return im;
} };
ITEMS.slime_film_sill = { k: 'slime_film_sill', title: 'Slime films running down from sills', kind: 'wall', paint() {
  const S = 128, im = mkI(S, ST, 3.6); ashlar(im, { seed: 95, bh: 8, lo: 18, hi: 30, base: 3.6 });
  for (let s = 0; s < 4; s++) { const y0 = s * 32 + 6;
    for (let x = 0; x < S; x++) { P(im, x, y0, ST[6]); P(im, x, y0 + 1, ST[5]); P(im, x, y0 + 2, ST[3]); P(im, x, y0 + 3, ST[0]); }
    let x = Math.floor(hash(s, 1, 4) * 10); while (x < S) { const w = 3 + Math.floor(hash(x, s, 5) * 5), L = 8 + Math.floor(hash(x, s, 6) * 17);
      for (let j = 0; j < L; j++) for (let i = 0; i < w; i++) { const tail = j > L - 3, e = i === w - 1; P(im, x + i, y0 + 4 + j, idx(GR, tail ? 1.6 : j < 5 ? 3 : 2.2 + (e ? 0.8 : 0))); }
      for (let i = 0; i < w; i++) P(im, x + i, y0 + 3, idx(GR, 2)); x += w + 3 + Math.floor(hash(x, s, 7) * 9); } }
  return im;
} };
ITEMS.sluice_wheel_medallion = { k: 'sluice_wheel_medallion', title: 'Great roundel: a drowned sluice hand-wheel in a wave ring', kind: 'floor', noRoll: true, paint() {
  const im = ITEMS_BASE.bell_medallion.paint(), S = 256, cx = 128, cy = 128;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy); if (r >= 62) continue; P(im, x, y, idx(ST, 3 + (((y - 66) % 10 === 0) ? -1 : 0) + (dx > 0 && dy < 0 ? 0.3 : 0))); }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
    if (r > 56) continue; let c = null;
    if (r >= 40 && r < 47) c = idx(IR, 3.2 + 1.2 * Math.cos(a + Math.PI / 4) + (r < 41.5 ? -1 : r > 45.5 ? -0.6 : 0));
    else if (r < 10) c = idx(IR, 3 + 1.2 * Math.cos(a + Math.PI / 4) + (r < 5 ? 0.5 : 0));
    else if (r >= 10 && r < 40) { for (let k = 0; k < 8; k++) { const sa = (k * TAU) / 8, d = Math.abs(Math.sin(a - sa)) * r, al = Math.cos(a - sa) > 0; if (al && d < 2.2) { c = idx(IR, 3 + (d < 0.8 ? 1.4 : -0.4) + (Math.sin(a - sa) > 0 ? -0.5 : 0.4)); } } }
    if (r >= 47 && r < 51) for (let k = 0; k < 8; k++) { const sa = (k * TAU) / 8; if (Math.hypot(dx - Math.cos(sa) * 48.5, dy - Math.sin(sa) * 48.5) < 3.6) c = idx(IR, 3.8 + Math.cos(sa + Math.PI / 4)); }
    if (c !== null) P(im, x, y, c); }
  for (let y = cy + 14; y < cy + 62; y++) for (let x = 0; x < S; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy; if (Math.hypot(dx, dy) >= 62) continue; const j = y - (cy + 14); P(im, x, y, j === 0 ? IC[3] : idx(WT, j % 6 < 3 ? 1 : 2)); if (j > 2 && j % 9 === 4 && ((x + j * 5) % 23) < 8) P(im, x, y, IC[2]); }
  for (let k = 0; k < 6; k++) for (let j = 0; j < 8; j++) P(im, cx - 25 + k * 10 + (j % 2), cy + 8 + j, RU[j < 4 ? 1 : 0]);
  return im;
} };
ITEMS.iron_grille_lock = { k: 'iron_grille_lock', title: 'Iron gate grille with a lock box and hasp', kind: 'wall', paint() {
  const S = 128, im = mkI(S, DP, 0.8);
  for (let k = 0; k < 6; k++) { const y = 10 + k * 20, x0 = 4 + hash(k, 1, 2) * 100; for (let q = 0; q < 9; q++) P(im, x0 + q, y, idx(IC, q < 2 || q > 6 ? 0.5 : 1.2)); }
  for (let x0 = 2; x0 < S; x0 += 16) for (let y = 0; y < S; y++) { P(im, x0, y, IR[1]); P(im, x0 + 1, y, IR[3]); P(im, x0 + 2, y, IR[5]); P(im, x0 + 3, y, IR[2]); }
  const rail = (y0, h) => { for (let x = 0; x < S; x++) for (let j = 0; j < h; j++) P(im, x, y0 + j, idx(IR, j === 0 ? 5 : j === h - 1 ? 0.6 : j > h - 3 ? 1.4 : 3.2)); for (let x = 9; x < S; x += 16) { P(im, x, y0 + 2, IR[5]); P(im, x + 1, y0 + 2, IR[4]); P(im, x, y0 + 3, IR[2]); } };
  rail(4, 6); rail(34, 6); rail(64, 6); rail(92, 9);
  const lx = 52, ly = 86; rect(im, lx, ly, 24, 20, (i, j) => idx(IR, j === 0 ? 5 : j === 19 ? 0.4 : i === 23 ? 4.4 : i === 0 ? 1.4 : 2.6)); rect(im, lx + 2, ly + 2, 20, 16, (i, j) => idx(IR, j === 0 ? 1 : i === 19 ? 3.4 : 2));
  for (const [bx, by] of [[lx + 3, ly + 3], [lx + 18, ly + 3], [lx + 3, ly + 14], [lx + 18, ly + 14]]) { P(im, bx, by, IR[5]); P(im, bx + 1, by, IR[4]); P(im, bx, by + 1, IR[1]); }
  for (let j = 0; j < 6; j++) { P(im, lx + 11, ly + 7 + j, IR[0]); P(im, lx + 12, ly + 7 + j, IR[0]); } for (let i = 0; i < 4; i++) P(im, lx + 10 + i, ly + 7, IR[0]);
  rect(im, lx + 24, ly + 8, 10, 5, (i, j) => idx(IR, j === 0 ? 4.6 : j === 4 ? 0.8 : 3)); rect(im, lx + 32, ly + 5, 3, 11, (i, j) => idx(IR, i === 2 ? 4 : 2.4));
  for (let j = 0; j < 11; j++) { P(im, lx + 11, ly + 20 + j, RU[j < 5 ? 1.4 : 1]); P(im, lx + 12, ly + 20 + j, RU[0]); } for (let j = 0; j < 8; j++) P(im, 28, 40 + j, RU[1]);
  return im;
} };
ITEMS.lime_travertine = { k: 'lime_travertine', title: 'Grey-ochre travertine, cream only at the drip lips', kind: 'wall', paint() {
  const S = 128, F = field(31, S, 5, 3), F2 = field(33, S, 4, 5), im = mkI(S, MB, 4), SEQ = [[MB, 3.6], [WX, 0.1], [MB, 4.2], [MB, 3.2], [WX, 0.3], [MB, 3.8], [WX, 0], [MB, 4.4]];
  const edges = [0]; while (edges[edges.length - 1] < S) edges.push(edges[edges.length - 1] + 6 + ((edges.length * 5) % 3) * 2);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = y + 3.5 * Math.sin((x / S) * TAU * 2 + 0.5) + 2 * F(x, y) + 1.2 * Math.sin((x / S) * TAU * 5), vv = ((v % S) + S) % S;
    let b = 0; while (b < edges.length - 1 && vv >= edges[b + 1]) b++; const f = vv - edges[b], h = edges[b + 1] - edges[b], [R, t] = SEQ[b % SEQ.length];
    let c = idx(R, t + (f >= h - 1 ? -1.4 : f >= h - 2 ? -0.6 : 0) + (F2(x, y) > 0.5 ? 0.4 : 0)); if (f < 1) c = idx(WX, 1.2); P(im, x, y, c); }
  for (let gy = 0; gy < S; gy += 16) for (let gx = 0; gx < S; gx += 24) { const ox = (gy / 16 % 2) * 12; if (hash(gx, gy, 11) < 0.2) for (let j = 0; j < 16; j++) for (let i = 0; i < 24; i++) P(im, gx + ox + i, gy + j, j === 15 || i === 23 ? ST[1] : idx(ST, 3.6 + (j === 0 ? 1 : 0))); }
  for (let k = 0; k < 8; k++) { const x = Math.floor(hash(k, 5, 4) * S), y = Math.floor(hash(k, 6, 4) * S), L = 4 + Math.floor(hash(k, 7, 4) * 4);
    for (let j = 0; j < L; j++) { const hw = j < L - 1 ? 2 : 1; for (let i = -hw; i <= hw; i++) P(im, x + i, y + j, i > 0 ? WX[2] : i < 0 ? WX[1] : WX[1]); } }
  return im;
} };
ITEMS.lime_stalactite_crust = { k: 'lime_stalactite_crust', title: 'Grey lime crust hung with blunt-tipped drips', kind: 'ceiling', paint() {
  const S = 128, im = mkI(S, MB, 3.6), F = field(301, S, 4, 3);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = y % 43, v = F(x, y); P(im, x, y, idx(v > 0.3 ? WX : MB, v > 0.3 ? 0.2 : 3.4 + (v < -0.35 ? -0.6 : 0.2) + (f < 2 ? 0.6 : 0))); }
  for (const y0 of [0, 43, 86]) { const yb = (y0 + 28) % S;
    for (let x = 0; x < S; x++) { const e = Math.round(2 * Math.sin((x / S) * TAU * 3 + y0)); for (let j = 0; j < 4; j++) P(im, x, yb + e + j, idx(ST, j === 0 ? 2.4 : j === 1 ? 1.2 : 0.6)); P(im, x, yb + e - 1, WX[1]); }
    for (let k = 0; k < 12; k++) { const x = 4 + k * 10 + Math.floor(hash(k, y0, 3) * 5), L = 4 + Math.floor(hash(k, y0, 4) * 10), w = 2 + (L > 9 ? 1 : 0), e = Math.round(2 * Math.sin(((x + 1) / S) * TAU * 3 + y0));
      for (let j = 0; j < L; j++) { const hw = Math.max(1, Math.round(w * (1 - 0.5 * j / L))); for (let i = -hw; i <= hw; i++) P(im, x + i, yb + e + 4 + j, j > L - 3 ? (i > 0 ? WX[2] : WX[1]) : i > 0 ? MB[5] : i < 0 ? MB[3] : MB[4]); } } }
  return im;
} };
ITEMS.rusted_grating_water = { k: 'rusted_grating_water', title: 'Rusted walkway grating, the water clear between the bars', kind: 'floor', paint() {
  const S = 64, im = mkI(S, WT, 1);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(WT, [1, 1, 2, 2, 1, 1, 2, 1][y % 8]));
  for (let k = 0; k < 8; k++) for (let x = (k % 2) * 5; x < S; x += 32) for (let i = 0; i < 9; i++) P(im, x + 3 + i, k * 8 + 6, IC[2 + (i > 3 && i < 7 ? 1 : 0)]);
  for (let k = 0; k < 8; k++) { const y = k * 8, rs = k % 2 === 1; for (let x = 0; x < S; x++) { P(im, x, y, rs ? RU[1] : IR[5]); P(im, x, y + 1, rs ? RU[1] : IR[3]); P(im, x, y + 2, rs ? RU[0] : IR[1]); } }
  for (const x0 of [6, 38]) for (let y = 0; y < S; y++) { const n = y % 8; if (n < 3) { P(im, x0, y, IR[1]); P(im, x0 + 1, y, IR[3]); P(im, x0 + 2, y, IR[5]); P(im, x0 + 3, y, IR[4]); P(im, x0 + 4, y, IR[2]); } else { P(im, x0 + 1, y, IR[0]); P(im, x0 + 2, y, IR[2]); P(im, x0 + 3, y, IR[3]); P(im, x0 + 4, y, IR[1]); } }
  return im;
} };
ITEMS.stair_weir_cascade = { k: 'stair_weir_cascade', title: 'Weir steps with one broad fall over each lip', kind: 'stair', paint() {
  const im = mkI(64, ST, 3);
  for (let n = 0; n < 4; n++) { const y0 = n * 16;
    for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let t; if (j === 0) t = 6.2; else if (j < 7) t = 4.4 - (j > 4 ? 0.8 : 0); else if (j === 7) t = 1.2; else if (j < 15) t = 2.4 - (j > 11 ? 0.6 : 0) + ((x + n * 17) % 32 === 0 ? -1 : 0); else t = 0.5; P(im, x, y0 + j, idx(ST, t)); }
    for (let j = 0; j < 7; j++) for (let x = 28; x < 38; x++) P(im, x, y0 + j, j === 0 ? idx(IC, 4.4) : idx(WT, 2.6 + (j % 2 ? 0.2 : -0.6)));
    for (let j = 7; j < 16; j++) for (let x = 28; x < 38; x++) { const e = x === 28 ? MS[2] : x === 37 ? IC[3] : x % 3 === 0 && j % 4 < 2 ? IC[3] : IC[4]; P(im, x, y0 + j, e); }
    for (let x = 25; x < 41; x++) P(im, x, y0 + 15, MB[5 - (Math.abs(x - 32) > 5 ? 1 : 0)]);
    for (let x = 6 + n * 5; x < 64; x += 26) for (let i = 0; i < 6; i++) { if (x + i > 24 && x + i < 42) continue; P(im, x + i, y0 + 6, idx(GR, i < 2 ? 2 : 3)); } }
  return im;
} };
ITEMS.barnacle_stone = { k: 'barnacle_stone', title: 'Tide-line barnacles, dense at the mark and thinning away', kind: 'wall', paint() {
  const S = 64, im = mkI(S, ST, 3), F = field(81, S, 4, 3);
  ashlar(im, { seed: 5, bh: 16, lo: 22, hi: 40, base: 3, fx: (x, y, t) => t - 0.2 + F(x, y) * 0.3 });
  const cone = (x, y, w) => { const h = w > 3 ? 4 : 3; for (let j = 0; j < h; j++) { const ww = j === 0 ? w - 2 : w, o = j === 0 ? 1 : 0; for (let i = 0; i < ww; i++) P(im, x + o + i, y + j, j === h - 1 ? ST[0] : i === ww - 1 ? MB[6] : i === 0 ? MB[3] : j === 0 ? MB[6] : MB[5]); } };
  for (let gy = 0; gy < 16; gy++) for (let gx = 0; gx < 13; gx++) { const y = gy * 4, dd = Math.min(Math.abs(y - 26), S - Math.abs(y - 26)), dens = Math.exp(-dd / 6.5); if (dens > 0.3 && hash(gx, gy, 31) < dens * 0.85) { const w = hash(gx, gy, 32) < 0.5 ? 3 : hash(gx, gy, 33) < 0.6 ? 4 : 5; cone(gx * 5 + Math.floor(hash(gx, gy, 34) * 2) + ((gy % 2) * 2), y, w); } }
  for (let q = 0; q < 6; q++) { const x = 4 + q * 10 + (q % 2) * 3, y = 40 + (q % 3) * 3; rect(im, x, y, 7, 4, (i, j) => { if ((i === 0 || i === 6) && (j === 0 || j === 3)) return G(im, x + i, y + j); return j === 0 ? DP[4] : j === 1 ? (i > 3 ? DP[3] : DP[2]) : j === 2 ? DP[1] : ST[0]; }); }
  return im;
} };
ITEMS.tufa_pitted = { k: 'tufa_pitted', title: 'Pitted tufa: big and small cavities, thickest along two seep lines', kind: 'wall', paint() {
  const S = 64, F = field(121, S, 5, 3), im = mkI(S, MB, 3);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = F(x, y) + 0.3 * Math.sin((y / S) * TAU * 4 + F(x, y) * 2); P(im, x, y, idx(MB, v > 0.3 ? 3.9 : v < -0.4 ? 3.1 : 3.5)); }
  const sizes = [13, 10, 9, 8, 7, 6, 6, 5, 5, 4, 4, 4];
  sizes.forEach((w, k) => { const line = k % 2 ? 18 : 46, cx = Math.floor(hash(k, 1, 8) * 58), cy = line + Math.round((hash(k, 2, 8) - 0.5) * (k < 6 ? 16 : 10)), h = Math.max(3, Math.round(w * 0.5)), mossy = w > 6 && hash(k, 5, 8) < 0.5;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = ((i < 1 || i >= w - 1) && (j === 0 || j === h - 1)) || (j === 0 && (i < 2 || i > w - 3)); if (e) continue; P(im, cx + i, cy + j, j === 0 ? ST[0] : j === 1 && h > 2 ? ST[1] : mossy && j >= h - 2 ? idx(GR, 2 + (i > w / 2 ? 0.8 : 0)) : idx(ST, 2 - (i < 2 ? 0.8 : 0)));}
    for (let i = 1; i < w; i++) P(im, cx + i, cy + h, idx(MB, 6)); P(im, cx + w, cy + h - 1, idx(MB, 5)); });
  return im;
} };
export const ITEMS_E = ITEMS;
