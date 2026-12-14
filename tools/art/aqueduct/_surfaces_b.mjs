// The Aqueduct's surfaces, part B: eight more walls (channel brick, rubble, reed mats, render, carved spouts, grille, tufa, ripple light).
import { mkI, P, G, rect, box, line, disc, lift, shade, field, ashlar, weep, bands, wrap, split, idx, hash, rng, ST, DP, WT, MS, GL, IC, GR, LF, WX, MB, IR, WD, BK, RU, VG, Z } from './_surfaces_kit.mjs';
const TAU = Math.PI * 2;
// shade a relief shape lit from the upper right: mask(x, y) -> bool; draws onto the torus im around (ox, oy)
const relief = (im, x0, y0, w, h, mask, face, o = {}) => {
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
    if (mask(x, y)) { let t = face; if (!mask(x, y - 1) || !mask(x + 1, y - 1)) t += 1.4; else if (!mask(x + 1, y)) t += 1; if (!mask(x - 1, y) ) t -= 0.8; if (!mask(x, y + 1)) t -= 1.3; P(im, x, y, idx(o.R ?? ST, t + (o.t ? o.t(x, y) : 0))); }
    else if (mask(x + 1, y - 1) || mask(x + 1, y) && !mask(x - 1, y)) { /* cast shadow on the field to the lower left */ if (o.cast !== false && (mask(x + 1, y - 1) || mask(x + 1, y))) P(im, x, y, idx(o.R ?? ST, (o.bg ?? 2.4) - 1.2)); }
  }
};
export const PART_B = [
  // 9. 64 tile: engineering brick lining a channel, laid in herringbone; pale lime mortar, wet sheen on the lit arrises, lime blooms
  { k: 'channel_brick_herringbone', title: 'Herringbone channel brick, lime-bloomed', kind: 'wall', paint() {
    const S = 64, im = mkI(S, ST, 3), F = field(91, S, 4, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = x >> 2, v = y >> 2, s = (u + v) & 3; let ax, ay, hz; if (s === 0) { ax = u; ay = v; hz = true; } else if (s === 1) { ax = u - 1; ay = v; hz = true; } else if (s === 2) { ax = u; ay = v; hz = false; } else { ax = u; ay = v - 1; hz = false; }
      const lx = x - ax * 4, ly = y - ay * 4, w = hz ? 8 : 4, h = hz ? 4 : 8, id = hash(wrap(ax, 16), wrap(ay, 16), hz ? 3 : 4);
      if (lx >= w - 1 || ly >= h - 1) { P(im, x, y, idx(MB, 2.6 + (F(x, y) > 0.4 ? 0.7 : 0))); continue; }
      let t = 2.8 + (id < 0.25 ? -0.8 : id > 0.8 ? 0.8 : 0.1) + F(x, y) * 0.3; if (ly === 0) t += 1; else if (lx === w - 2) t += 0.7; else if (ly === h - 2) t -= 0.5;
      P(im, x, y, idx(ST, t));
    }
    for (const [x, y, L] of [[10, 12, 9], [35, 40, 8], [52, 8, 7], [22, 52, 8]]) for (let j = 0; j < L; j++) for (let i = 0; i < 2; i++) { if (G(im, x + i, y + j) !== idx(MB, 2.6) && G(im, x + i, y + j) !== idx(MB, 3.3)) P(im, x + i, y + j, WX[j < 2 ? 1 : 0]); }
    return im;
  } },
  // 10. 128 tile: mossy rubble: a jittered lattice of rough stones, dark joints, moss on every upward face
  { k: 'mossy_rubble', title: 'Rubble with moss on the top faces', kind: 'wall', paint() {
    const S = 128, N = 7, cw = S / N, pts = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) pts.push([(i + 0.5 + (hash(i, j, 21) - 0.5) * 0.7 + (j % 2 ? 0.5 : 0)) * cw, (j + 0.5 + (hash(i, j, 22) - 0.5) * 0.7) * cw * 0.84 + 0, i + j * N]);
    const H = S, im = mkI(S, ST, 3), own = new Int16Array(S * S), edge = new Uint8Array(S * S);
    const rowH = cw * 0.84, F = field(101, S, 4, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      let d1 = 1e9, d2 = 1e9, b = -1;
      for (const [px, py, id] of pts) for (const ox of [-S, 0, S]) for (const oy of [-N * rowH, 0, N * rowH]) { const dx = x - (px + ox), dy = (y - (py + oy)) * 1.25, d = Math.max(Math.abs(dx), Math.abs(dy)) * 0.8 + (Math.abs(dx) + Math.abs(dy)) * 0.35; if (d < d1) { d2 = d1; d1 = d; b = id; } else if (d < d2) d2 = d; }
      const i = y * S + x; own[i] = b; edge[i] = d2 - d1 < 1.9 ? 1 : 0;
      if (edge[i]) { P(im, x, y, ST[0]); continue; }
      const [px, py] = pts[b]; let u = 0, v = 0; { const dx0 = x - px, dy0 = y - py; u = ((dx0 + S * 1.5) % S) - S / 2; v = ((dy0 + N * rowH * 1.5) % (N * rowH)) - (N * rowH) / 2; }
      P(im, x, y, idx(ST, 3.6 + hash(b, 1, 9) * 1.2 - 0.5 + (u * 0.05 - v * 0.07) + F(x, y) * 0.3));
    }
    for (let x = 0; x < S; x++) { let run = 0; for (let y = 0; y < S * 2; y++) { const yy = y % S, i = yy * S + x; if (edge[i]) { run = -1; continue; }
      if (run === -1 && own[i] !== -1) { const depth = hash(own[i], x >> 1, 12) < 0.62 ? 1 + Math.floor(hash(x, own[i], 13) * 3.4) : 0; run = depth; }
      if (run > 0) { P(im, x, yy, idx(GR, (run === 1 ? 4 : 3) - (hash(x, y, 3) < 0.2 ? 1 : 0))); run--; } } }
    return im;
  } },
  // 11. 64 tile: plaited reed screens: a 2-over-2 twill of flat reed strips, lashed with black cord, green with damp
  { k: 'reed_mats', title: 'Plaited reed mats with lashing cord', kind: 'wall', paint() {
    const S = 64, im = mkI(S, Z.ragB, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = x >> 2, v = y >> 2, over = ((u + v) & 3) < 2, lx = x & 3, ly = y & 3, sid = over ? hash(v, u >> 1, 2) : hash(u, v >> 1, 3);
      const R = sid < 0.4 ? GR : Z.ragB, b = R === GR ? 2.2 : 2.6; let t = b + (sid * 0.8 - 0.3);
      if (over) { t += ly === 0 ? 1.1 : ly === 3 ? -1.2 : 0; if (lx === 3) t -= 0.7; if (ly === 1 && lx < 3) t += 0.3; } else { t += lx === 3 ? 1 : lx === 0 ? -1.2 : 0; if (ly === 3) t -= 0.7; }
      P(im, x, y, idx(R, t));
    }
    for (const y0 of [8, 40]) { rect(im, 0, y0, S, 4, (i, j) => idx(BK, j === 0 ? 3 : j === 3 ? 0.5 : 1.8)); for (let x = 5; x < S; x += 16) rect(im, x, y0 - 1, 3, 6, (i, j) => idx(BK, i === 1 ? 3.4 : 1.4)); }
    return im;
  } },
  // 12. 128 tile: hydraulic lime render, scored as ashlar and glazed; hair cracks, lime-white lips, chipped patches showing the coursed stone under
  { k: 'lime_render_cracked', title: 'Glazed hydraulic-lime render, cracked and chipped', kind: 'wall', paint() {
    const S = 128, im = mkI(S, MB, 4), F = field(111, S, 5, 3), r = rng(111);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const j = y >> 4, ly = y & 15, lx = (x + (j % 2) * 24) % 48; let t = 4 + F(x, y) * 0.5 + (hash(j, (x + (j % 2) * 24) / 48 | 0, 5) < 0.3 ? -0.4 : 0);
      if (ly === 0) t = 2.6; else if (ly === 1) t += 0.9; if (lx === 0) t = 2.8; else if (lx === 47 || lx === 1) t += 0.5; if (ly === 15) t -= 0.5; P(im, x, y, idx(MB, t)); }
    for (const [cx, cy, w, h] of [[20, 30, 26, 18], [84, 90, 30, 20], [100, 20, 16, 12]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const eg = Math.round(hash(i >> 1, j >> 1, cx) * 3); if (i < eg || i >= w - eg || j < eg || j >= h - eg) continue; const jj = (cy + j) % 8, lx = (cx + i + (((cy + j) >> 3) % 2) * 12) % 24;
      P(im, cx + i, cy + j, idx(ST, jj === 7 || lx === 23 ? 1.4 : 3.4 + (jj === 0 ? 1 : 0) + (lx === 22 ? 0.5 : 0))); if (i === eg || j === eg) P(im, cx + i, cy + j, idx(MB, 7)); }
    for (let k = 0; k < 6; k++) { let x = Math.floor(r() * S), y = Math.floor(r() * S); const L = 26 + Math.floor(r() * 26), dir = r() < 0.5 ? 1 : -1;
      for (let s = 0; s < L; s++) { P(im, x, y, MB[1]); P(im, x + 1, y, MB[6]); const q = r(); if (q < 0.5) y++; else if (q < 0.8) x += dir; else { x += dir; y++; } } }
    for (let y = 6; y < S; y += 22) { const x0 = Math.floor(hash(y, 1, 3) * 100); for (let i = 0; i < 14; i++) P(im, x0 + i, y, MB[6]); }
    return im;
  } },
  // 13. 128 tile: carved water reliefs: a leaping fish and a scallop shell in arched panels over a frieze of waves
  { k: 'spout_reliefs', title: 'Carved fish and shell panels over a wave frieze', kind: 'wall', paint() {
    const S = 128, im = mkI(S, ST, 4);
    ashlar(im, { seed: 17, bh: 8, lo: 18, hi: 26, base: 4.2 });
    const panel = (px, py, w, h) => { for (let y = py; y < py + h; y++) for (let x = px; x < px + w; x++) { const cx = px + w / 2, r = w / 2, ok = y >= py + r ? true : Math.hypot(x + 0.5 - cx, y + 0.5 - (py + r)) <= r; if (!ok) continue;
        const inset = (y >= py + r ? Math.min(x - px, px + w - 1 - x) : r - Math.hypot(x + 0.5 - cx, y + 0.5 - (py + r))); P(im, x, y, inset < 1.5 ? idx(ST, 5.6) : inset < 3.2 ? ST[1] : idx(ST, 2.2 + (y > py + h - 3 ? -0.8 : 0))); } };
    panel(8, 3, 48, 56); panel(72, 3, 48, 56);
    const poly = (pts) => (x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y + 0.5) !== (yj > y + 0.5) && x + 0.5 < ((xj - xi) * (y + 0.5 - yi)) / (yj - yi) + xi) c = !c; } return c; };
    const fish = poly([[14, 36], [20, 28], [30, 22], [42, 24], [47, 30], [52, 20], [53, 40], [47, 36], [40, 44], [28, 46], [20, 44]]);
    relief(im, 8, 3, 48, 56, fish, 4.4, { bg: 2.2 });
    for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) { const sx = 24 + k * 4 + (i % 2) * 2, sy = 28 + i * 3 + (i % 2); for (let q = 0; q < 3; q++) P(im, sx + q, sy + (q === 1 ? 1 : 0), ST[2]); }
    P(im, 19, 34, ST[0]); P(im, 20, 34, ST[0]); P(im, 20, 33, ST[6]); rect(im, 30, 22, 8, 1, ST[6]);
    for (let q = 0; q < 3; q++) for (let k = 0; k < 4; k++) rect(im, 10 + k * 11 + q * 3, 51 + q, 5, 1, IC[3 - (q === 2 ? 1 : 0)]);                 // the waves it leaps from
    const shell = (x, y) => { const cx = 96, cy = 44, dx = x + 0.5 - cx, dy = y + 0.5 - cy; if (dy > 6) return Math.abs(dx) < 6 && dy < 16 && y < 58 && dy < 14 + (Math.abs(dx) < 3 ? 2 : 0) ? Math.abs(dx) < 3 + (dy - 6) * -0.0 : false; return dy <= 6 && dy >= -22 && Math.hypot(dx, dy * 1.0) <= 21 && dy <= 6; };
    const sh2 = (x, y) => { const dx = x + 0.5 - 96, dy = y + 0.5 - 44; return (dy <= 6 && Math.hypot(dx, dy) <= 22) || (dy > 6 && dy < 12 && Math.abs(dx) < 5) || (dy >= 12 && dy < 16 && Math.abs(dx) < 3); };
    relief(im, 72, 3, 48, 56, sh2, 4.4, { bg: 2.2, t: (x, y) => { const dx = x + 0.5 - 96, dy = y + 0.5 - 44, a = Math.atan2(-dy, dx); return dy <= 6 && Math.hypot(dx, dy) > 3 && Math.floor((a / Math.PI) * 6.5) !== Math.floor(((a + 0.12) / Math.PI) * 6.5) ? -1.6 : 0; } });
    for (let y = 70; y < 98; y++) for (let x = 0; x < S; x++) { const w = 7 * Math.sin((x / S) * TAU * 4) , d = y - 84 - w; const band = Math.floor(d / 4.5); const inBand = d >= -2 && d < 11; if (inBand) { const k = ((d + 2) % 4.5); P(im, x, y, idx(ST, k < 1.2 ? 5.4 : k < 3 ? 3.4 : 1.6)); } else if (y >= 70) P(im, x, y, G(im, x, y)); }
    return im;
  } },
  // 14. 64 tile: an iron grille set in the wall; the dark behind it holds a few cold ripple glints and rust runs from the crossbars
  { k: 'iron_grille_dark', title: 'Iron grille over the dark, rust from the crossbars', kind: 'wall', paint() {
    const S = 64, im = mkI(S, DP, 0.8);
    for (let k = 0; k < 4; k++) { const y = 4 + k * 16 + (k % 2) * 3, x0 = 6 + hash(k, 1, 2) * 30; for (let q = 0; q < 8; q++) P(im, x0 + q, y, idx(IC, q < 2 || q > 5 ? 0.5 : 1.2)); }
    for (let x0 = 2; x0 < S; x0 += 16) for (let y = 0; y < S; y++) { P(im, x0, y, IR[1]); P(im, x0 + 1, y, IR[3]); P(im, x0 + 2, y, IR[4]); P(im, x0 + 3, y, IR[2]); }
    for (const y0 of [12, 44]) for (let x = 0; x < S; x++) { const on = (x - 2 + S) % 16 < 4; for (let j = 0; j < 6; j++) P(im, x, y0 + j, idx(IR, on ? (j === 0 ? 4.4 : j === 5 ? 1 : 3.2) : j === 0 ? 4.8 : j === 1 ? 3.4 : j === 5 ? 0.6 : j === 4 ? 1.4 : 2.4)); }
    for (const y0 of [12, 44]) for (let x0 = 2; x0 < S; x0 += 16) { rect(im, x0 - 1, y0 + 1, 6, 4, (i, j) => idx(IR, j === 0 ? 5 : j === 3 ? 1 : i === 4 ? 4 : 3)); for (let j = 0; j < 5 + (x0 % 3) * 3; j++) { P(im, x0 + 1, y0 + 6 + j, RU[j < 3 ? 2 : 1]); P(im, x0 + 2, y0 + 6 + j, RU[0]); } }
    return im;
  } },
  // 15. 64 tile: tufa, the pale pitted lime rock: layered grey, cavities each with a dark roof and a lit lower lip, moss in a few
  { k: 'tufa_pitted', title: 'Pitted tufa with moss in the cavities', kind: 'wall', paint() {
    const S = 64, F = field(121, S, 5, 3), im = mkI(S, MB, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = F(x, y) + 0.3 * Math.sin((y / S) * TAU * 4 + F(x, y) * 2); P(im, x, y, idx(v > 0.25 ? MB : ST, v > 0.25 ? 3.2 + (v > 0.5 ? 1 : 0) : 5.6 - (v < -0.3 ? 1 : 0))); }
    for (let k = 0; k < 14; k++) { const cx = 2 + Math.floor(hash(k, 1, 8) * 60), cy = 2 + Math.floor(hash(k, 2, 8) * 60), w = 4 + Math.floor(hash(k, 3, 8) * 5), h = 3 + Math.floor(hash(k, 4, 8) * 3), mossy = hash(k, 5, 8) < 0.35;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = (i === 0 || i === w - 1) && (j === 0 || j === h - 1); if (e) continue; P(im, cx + i, cy + j, j === 0 ? ST[0] : j === 1 ? ST[1] : (mossy && j === h - 1 ? idx(GR, 2.4) : ST[2])); }
      for (let i = 1; i < w; i++) P(im, cx + i, cy + h, idx(MB, 6)); P(im, cx + w, cy + h - 1, idx(MB, 5)); }
    return im;
  } },
  // 16. 128 tile: ashlar at the waterline of a lit channel: the cold ripple light of the water thrown up the wall in short stacked bands
  { k: 'ripple_lit_ashlar', title: 'Ashlar with ripple light thrown up from the water', kind: 'wall', paint() {
    const S = 128, im = mkI(S, ST, 3.6); ashlar(im, { seed: 23, bh: 8, lo: 20, hi: 32, base: 3.4, fx: (x, y, t) => t - 0.4 });
    const r = rng(23);
    for (let k = 0, y = 14; y < S - 8; k++, y += 5 + (k % 3)) { const dens = Math.max(0, 1 - Math.abs(y - 62) / 52), n = Math.floor(2 + dens * 5);
      for (let q = 0; q < n; q++) { const x0 = Math.floor(r() * S), L = Math.max(4, Math.floor((5 + r() * 12) * (0.5 + dens)));
        for (let i = 0; i < L; i++) { P(im, x0 + i, y, idx(IC, 2.6 + dens * 1.6 - (i < 2 || i > L - 3 ? 1.2 : 0))); if (dens > 0.45 && i > 1 && i < L - 2) P(im, x0 + i + 1, y + 1, idx(IC, 1.2)); } } }
    return im;
  } },
];
