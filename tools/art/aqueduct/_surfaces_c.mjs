// The Aqueduct's surfaces, part C: eight floors (channel flags, stepping stones, slime cobbles, grating over water, silt bed, drain slabs, half-sunk planks, the bell medallion).
import { mkI, P, G, rect, box, line, disc, lift, shade, field, ashlar, weep, bands, wrap, split, idx, hash, rng, ST, DP, WT, MS, GL, IC, GR, LF, WX, MB, IR, WD, BK, RU, VG, BZ, EA, Z } from './_surfaces_kit.mjs';
const TAU = Math.PI * 2;
// flat water: one tone per row from a fixed rhythm, a crisp lit row on top, and short broken glints
const water = (im, x0, y0, w, h, seed, o = {}) => {
  const rows = o.rows ?? [1, 2, 1, 1, 2, 1, 2, 2];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x0 + i, y0 + j, idx(WT, rows[j % rows.length] + (o.off ?? 0)));
  const r = rng(seed); for (let j = 2; j < h; j += o.every ?? 4) { let x = Math.floor(r() * 10); while (x < w - 3) { const L = 3 + Math.floor(r() * 4); for (let i = 0; i < L && x + i < w; i++) P(im, x0 + x + i, y0 + j, idx(IC, 2.6 + (i === 1 || i === 2 ? 0.8 : 0))); x += L + 5 + Math.floor(r() * 10); } }
};
export const PART_C = [
  // 1. 128 tile: wet flagstones either side of a worn channel: the lips are lit, the floor dished toward a band of still water
  { k: 'channel_flags_trough', title: 'Channel flags with a worn water trough', kind: 'floor', paint() {
    const S = 128, im = mkI(S, ST, 4), F = field(201, S, 4, 3), r = rng(201);
    const flagRow = (y0, h, seed) => { const ws = split(S, 26, 44, rng(seed)); let x0 = Math.floor(hash(seed, 1, 1) * S);
      for (const w of ws) { const b = hash(x0, y0, 4); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 4 + (b < 0.25 ? -0.5 : b > 0.8 ? 0.6 : 0) + F(x0 + i, y0 + j) * 0.5;
          if (j === 0) t += 1; else if (j === h - 1 || i === w - 1) t = 1.6; else if (i === w - 2) t += 0.6; else if (i === 0) t -= 0.4; P(im, x0 + i, y0 + j, idx(ST, t)); } x0 += w; } };
    flagRow(0, 22, 3); flagRow(22, 22, 4); flagRow(84, 22, 5); flagRow(106, 22, 6);
    // the trough: lip, dished slope, the water, the slope again
    const prof = [6, 5.4, 4.6, 4, 3.6, 3.2, 2.8, 2.4, 2.2, 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 'w', 2.2, 2.6, 3, 3.2, 3.6, 3.4, 3.2, 3, 2.4, 1.6, 1.2];
    for (let j = 0; j < 40; j++) for (let x = 0; x < S; x++) { const p = prof[j]; if (p === 'w') continue; P(im, x, 44 + j, idx(ST, p + (F(x, 44 + j) > 0.4 ? 0.4 : 0) - (hash(x >> 3, j, 2) < 0.1 ? 0.4 : 0))); }
    water(im, 0, 53, S, 20, 5, { rows: [1, 2, 1, 2, 2, 1, 1, 2] }); for (let x = 0; x < S; x++) { P(im, x, 53, idx(IC, 3.6)); P(im, x, 72, idx(WT, 0)); }
    for (let k = 0; k < 7; k++) { const x = 6 + k * 18 + Math.floor(hash(k, 1, 2) * 6); for (let j = 0; j < 5; j++) P(im, x + (j > 2 ? 1 : 0), 48 + j, idx(GR, j < 3 ? 3 : 2)); }   // slime where the stone meets the water
    return im;
  } },
  // 2. 128 tile: shallows crossed on stepping stones: flat stones awash, a thin pale ring where each meets the water, ripple bands between
  { k: 'stepping_stones', title: 'Stepping stones in the shallows', kind: 'floor', paint() {
    const S = 128, im = mkI(S, WT, 1);
    water(im, 0, 0, S, S, 9, { rows: [1, 2, 1, 2, 2, 1, 1, 2, 1, 2, 2, 1, 2, 1], every: 5 });
    const stones = [[22, 24, 26, 12], [62, 18, 22, 10], [100, 30, 24, 12], [38, 66, 28, 13], [82, 74, 24, 11], [10, 100, 22, 10], [60, 108, 26, 12], [108, 112, 22, 10]];
    for (const [cx, cy, a, b] of stones) { const w = a / 2, h = b / 2;
      for (let y = -h - 4; y <= h + 4; y++) for (let x = -w - 6; x <= w + 6; x++) { const d = Math.hypot(x / w, y / h);
        if (d <= 1.0) { const top = y < -h * 0.2; let t = 4.2 + (top ? 0.9 : 0) + (x > w * 0.3 ? 0.5 : 0) - (y > h * 0.55 ? 1.2 : 0); if (d > 0.82 && y > 0) t = 2.4; P(im, cx + x, cy + y, idx(ST, t + (hash(cx + (x >> 2), cy + (y >> 1), 3) < 0.15 ? -0.5 : 0))); }
        else if (d <= 1.16 && y > -h * 0.3) P(im, cx + x, cy + y, IC[4]);                                     // the ring of foam where stone meets water
        else if (d <= 1.3 && y > -h * 0.3 && x < 0) P(im, cx + x, cy + y, idx(WT, 0)); }
      for (let i = 0; i < 5; i++) P(im, cx - 4 + i, cy + h + 5, IC[1 + (i === 2 ? 1 : 0)]); }
    return im;
  } },
  // 3. 64 tile: round cobbles slick with slime: the gaps black-green, a wet glint on each crown
  { k: 'slime_cobbles', title: 'Slime-slick cobbles', kind: 'floor', paint() {
    const S = 64, N = 5, cw = S / N, pts = [], im = mkI(S, GR, 1);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) pts.push([(i + 0.5 + (hash(i, j, 31) - 0.5) * 0.45 + (j % 2 ? 0.5 : 0)) * cw, (j + 0.5 + (hash(i, j, 32) - 0.5) * 0.4) * cw, i + j * N]);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let d1 = 1e9, d2 = 1e9, b = -1, bx = 0, by = 0;
      for (const [px, py, id] of pts) for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { const dx = x - (px + ox), dy = y - (py + oy), d = Math.hypot(dx, dy); if (d < d1) { d2 = d1; d1 = d; b = id; bx = dx; by = dy; } else if (d < d2) d2 = d; }
      if (d2 - d1 < 1.5 || d1 > cw * 0.5) { P(im, x, y, idx(LF, 1 + (hash(x >> 1, y >> 1, 3) < 0.3 ? 1 : 0))); continue; }
      const sl = hash(b, 1, 6) < 0.42, R = sl ? GR : ST; let t = (sl ? 2 : 3.4) + hash(b, 2, 6) * 0.8 + (bx * 0.07 - by * 0.07); if (d1 < cw * 0.2 && bx > 0 && by < 0) t += 0.8; P(im, x, y, idx(R, t)); }
    for (const [px, py, id] of pts) { const x = Math.round(px + 2), y = Math.round(py - 3); P(im, x, y, IC[4]); P(im, x + 1, y, IC[3]); P(im, x - 1, y + 1, IC[3]); }
    return im;
  } },
  // 4. 64 tile: an iron grating over a flooded sump: broad flat bars (some rusted through to brown), cross rods, the banded water seen between
  { k: 'rusted_grating_water', title: 'Rusted walkway grating over banded water', kind: 'floor', paint() {
    const S = 64, im = mkI(S, WT, 1);
    water(im, 0, 0, S, S, 4, { rows: [1, 2, 2, 1, 1, 2, 1, 1], every: 4 });
    for (let k = 0; k < 8; k++) { const y = k * 8; for (let x = 0; x < S; x++) { const rs = hash(x >> 4, k, 7) < 0.3; P(im, x, y, rs ? RU[1] : IR[5]); P(im, x, y + 1, rs ? RU[1] : IR[3]); P(im, x, y + 2, rs ? RU[0] : IR[1]); } }
    for (let x0 = 5; x0 < S; x0 += 16) for (let y = 0; y < S; y++) { const n = y % 8; if (n < 3) { P(im, x0 - 1, y, IR[1]); P(im, x0, y, IR[3]); P(im, x0 + 1, y, IR[5]); P(im, x0 + 2, y, IR[2]); } else { P(im, x0, y, IR[0]); P(im, x0 + 1, y, IR[2]); P(im, x0 + 2, y, IR[1]); } }
    for (let k = 0; k < 8; k++) for (let x0 = 5; x0 < S; x0 += 16) { const y = k * 8; P(im, x0 + 1, y, IR[5]); P(im, x0 + 2, y, IR[4]); P(im, x0 + 1, y + 1, IR[2]); }
    return im;
  } },
  // 5. 64 tile: silt and pebbles from a drained cut: ripple-marked mud in flat bands, rounded pebbles with a dark side and a lit crown
  { k: 'silt_pebble_bed', title: 'Ripple-marked silt and pebbles', kind: 'floor', paint() {
    const S = 64, im = mkI(S, ST, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = y + 2.6 * Math.sin((x / S) * TAU * 2 + 0.7) + 1.2 * Math.sin((x / S) * TAU * 3), vv = ((v % S) + S) % S, f = vv % 8; P(im, x, y, idx(ST, 2.4 + (f < 1 ? 1.2 : f < 3 ? 0.5 : f < 6 ? 0 : -0.8) + (hash(Math.floor(vv / 8), x >> 4, 4) < 0.25 ? -0.4 : 0))); }
    for (let k = 0; k < 10; k++) { const cx = Math.floor(hash(k, 1, 5) * S), cy = Math.floor(hash(k, 2, 5) * S), w = 4 + Math.floor(hash(k, 3, 5) * 5), h = 3 + Math.floor(hash(k, 4, 5) * 3), R = k % 3 === 0 ? MB : k % 3 === 1 ? Z.dirt : ST, b = R === MB ? 3.6 : R === ST ? 4.6 : 3;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = (i === 0 || i === w - 1) && (j === 0 || j === h - 1); if (e) continue; P(im, cx + i, cy + j, idx(R, b + (j === 0 ? 1.2 : 0) + (i > w * 0.6 ? 0.6 : 0) - (j === h - 1 ? 1.6 : 0) - (i === 0 ? 0.6 : 0))); }
      for (let i = 0; i < w - 1; i++) P(im, cx + i, cy + h, ST[0]); }
    return im;
  } },
  // 6. 128 tile: big slabs with long drain slots cut across them: a dark mouth, a lit lower lip, water glimmer in the dark
  { k: 'drain_slot_slabs', title: 'Slabs cut with long drain slots', kind: 'floor', paint() {
    const S = 128, im = mkI(S, ST, 4), F = field(231, S, 4, 3);
    for (const [y0, offs] of [[0, 0], [32, 32], [64, 0], [96, 32]]) for (let x0 = offs; x0 < S + offs; x0 += 64) { const sl = Math.floor(hash(x0, y0, 7) * 3);
      for (let j = 0; j < 32; j++) for (let i = 0; i < 64; i++) { let t = 4 + F(x0 + i, y0 + j) * 0.5 + (hash(x0, y0, 9) < 0.3 ? -0.5 : 0); if (j === 0) t += 1; else if (j === 31 || i === 63) t = 1.4; else if (i === 62) t += 0.6; else if (i === 0) t -= 0.4; P(im, x0 + i, y0 + j, idx(ST, t)); }
      if (sl !== 1) { const sx = x0 + 10, sw = 44, sy = 12;
        for (let i = 0; i < sw; i++) { P(im, sx + i, y0 + sy, ST[0]); P(im, sx + i, y0 + sy + 1, DP[0]); P(im, sx + i, y0 + sy + 2, i % 14 < 6 ? idx(IC, 1) : DP[1]); P(im, sx + i, y0 + sy + 3, ST[6]); }
        for (let i = 0; i < 3; i++) P(im, sx + 6 + i * 14, y0 + sy + 4, ST[1]); for (const q of [6, 20, 34]) for (let j = 0; j < 5; j++) P(im, sx + q, y0 + sy + 4 + j, idx(ST, 2.6 - (j > 2 ? 0.6 : 0))); } }
    return im;
  } },
  // 7. 64 tile: a boardwalk gone half under: dry planks along the top half, the lower half drowned (dark boards, flat cold bands, a crisp waterline)
  { k: 'planks_half_sunk', title: 'Boards half sunk in the water', kind: 'floor', paint() {
    const S = 64, im = mkI(S, WD, 2), WL = 28, off = (x) => Math.round(Math.sin((x / S) * TAU * 2) * 1.0);
    for (let y = 0; y < S; y++) { const pl = Math.floor(y / 8), ly = y % 8, drowned = y >= WL + 1 && y < WL + 33, ox = (pl % 3) * 21;
      for (let x = 0; x < S; x++) { const w = drowned ? y >= WL + off(x) : false;
        let t; if (ly === 7) t = 0.4; else { t = 3 + (hash(pl, 1, 5) < 0.4 ? 0.5 : -0.2) + (ly === 0 ? 0.9 : ly === 6 ? -0.8 : 0); const gx = (x + ox) % 32; if (ly > 1 && ly < 6 && gx < 9 && hash(pl, gx >> 2, 6) < 0.3) t -= 0.5; }
        P(im, x, y, idx(WD, t)); }
      for (let q = 0; q < 2; q++) { const nx = (pl * 19 + q * 31) % S; P(im, nx, y - ly + 2, WD[5]); } }
    for (let y = WL; y < WL + 32; y++) for (let x = 0; x < S; x++) { if (y < WL + off(x)) continue; const j = y - WL; const c = G(im, x, y);
      P(im, x, y, y === WL + off(x) ? IC[4] : idx(WD, 0.3 + (c === WD[0] ? -0.3 : 0.3))); if (j > 0 && j % 5 === 2) { if (((x + j * 7) % 19) < 7) P(im, x, y, idx(WT, 2.4 + (j % 10 === 2 ? 0.8 : 0))); } else if (j > 0 && j % 5 === 4) { if (((x + j * 3) % 23) < 6) P(im, x, y, IC[1]); } }
    return im;
  } },
  // 8. 256 tile, the hero floor: flags with one great medallion: a ring of wedge stones, a band of waves, and the castle's bell inlaid at the centre
  { k: 'bell_medallion', title: 'Great medallion: wave ring and inlaid bell', kind: 'floor', noRoll: true, paint() {
    const S = 256, im = mkI(S, ST, 4), cx = 128, cy = 128, F = field(251, S, 4, 4);
    for (let j = 0; j < 8; j++) { const ws = split(S, 30, 52, rng(251 + j)); let x0 = Math.floor(hash(j, 3, 1) * S);
      for (const w of ws) { const b = hash(x0, j, 4); for (let jj = 0; jj < 32; jj++) for (let i = 0; i < w; i++) { let t = 4 + (b < 0.25 ? -0.5 : b > 0.8 ? 0.6 : 0) + F(x0 + i, j * 32 + jj) * 0.4; if (jj === 0) t += 1; else if (jj === 31 || i === w - 1) t = 1.6; else if (i === w - 2) t += 0.6; else if (i === 0) t -= 0.4; P(im, x0 + i, j * 32 + jj + 16, idx(ST, t)); } x0 += w; } }
    const NW = 28;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy); if (r > 112) continue; const a = Math.atan2(dy, dx), lit = Math.cos(a + Math.PI / 4);
      let c = null;
      if (r > 104) c = idx(ST, 1.4 + (r > 108 ? 0.8 : 0));                        // the outer groove
      else if (r > 90) { const q = (a / TAU + 1) * NW, f = q - Math.floor(q), seg = Math.floor(q) % NW; c = (f < 0.06 || f > 0.94) ? ST[1] : idx(ST, 4.6 + (seg % 2 ? 0.7 : -0.1) + (r > 102 ? 0.8 : r < 92 ? -0.7 : 0)); }
      else if (r > 86) c = idx(ST, 1.6);
      else if (r > 66) { const k = Math.floor((r - 66) / 4); c = idx(WT, k % 2 ? 2 : 1); if (k === 1 || k === 3) { const aa = ((a / TAU + 1) % 1) * 12; if (aa % 1 < 0.55) c = idx(IC, k === 1 ? 2.6 : 2); } if (r > 84 || r < 67) c = idx(ST, 2.4 + lit * 0.5); }
      else if (r > 62) c = idx(ST, 3.4 + lit * 0.8);
      else c = idx(ST, 3.2 + F(x, y) * 0.5 + (Math.floor((y - 66) / 10) % 2 === 0 && (y - 66) % 10 === 0 ? -1 : 0));
      if (c !== null) P(im, x, y, c);
    }
    // the bell, inlaid in verdigris bronze: crown, shoulder, waist and flared lip, a clapper
    const prof = [[0, 5], [0.05, 6], [0.09, 13], [0.16, 20], [0.28, 25], [0.48, 28], [0.62, 33], [0.76, 43], [0.86, 51], [0.93, 53]], at = (u) => { for (let i = 1; i < prof.length; i++) if (u <= prof[i][0]) { const [u0, h0] = prof[i - 1], [u1, h1] = prof[i]; return h0 + ((h1 - h0) * (u - u0)) / (u1 - u0); } return 0; };
    for (let y = 76; y <= 172; y++) { const u = (y - 76) / 96; if (u > 0.93) break; const hw = at(u);
      for (let x = Math.ceil(cx - hw); x < cx + hw; x++) { const f = (x - cx) / hw; let t = 1.5 + 0.9 * f + (u < 0.3 ? 0.3 : 0); if (Math.abs(f) > 0.9) t = f > 0 ? 2.2 : 0.4; if (u > 0.82 && u < 0.86) t = 2.4 + f * 0.4; if (u > 0.9) t = 0.6;
        P(im, x, y, idx(VG, t)); } }
    for (let i = -4; i < 4; i++) for (let j = 0; j < 4; j++) if (Math.hypot(i + 0.5, j - 1.5) <= 3.4 && Math.hypot(i + 0.5, j - 1.5) >= 1.6) P(im, cx + i, 71 + j, idx(VG, 1.6));
    for (let j = 0; j < 8; j++) for (let i = -5; i < 5; i++) if (Math.hypot(i + 0.5, j - 4 + 0.5) <= 5) P(im, cx + i, 172 + j, idx(VG, i > 0 ? 1.6 : 0.8));
    return im;
  } },
];
