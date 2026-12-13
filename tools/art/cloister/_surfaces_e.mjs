// The Cloister's surfaces, round two: large veined slabs (veins run on across the joints), single big designs that fill the 64 px tile once,
// and six new pieces. REPLACE overrides earlier keys of the same name (see surfaces.mjs).
import { Img, hash, idx, E, Z, HP, MB, ST, HL, WD, GR, LF, VG, BZ, EA, SK, CP, GD, M, P, Gt, rect, canvas, shift, line, masonry, settle, sd, mkField, iso, over, leaf, leaf4, relief, circ, anyOf, glyph, stem } from './_surfaces_kit.mjs';
const GUT = Z.gut;
const rectM = (x0, y0, w, h) => (x, y) => { const dx = (((x - x0) % 64) + 64) % 64, dy = (((y - y0) % 64) + 64) % 64; return dx < w && dy < h; };

// big slabs: rows [h, [widths], offset]; o.R ramp, o.joint tone, o.base(id) tone, o.vein(x, y, id) -> a colour or null (veins ignore the joints)
function slabs(rows, o) {
  const im = canvas(o.R, o.joint), list = []; let y0 = 0;
  rows.forEach(([h, ws, off]) => { let x0 = off; for (const w of ws) { list.push([((x0 % 64) + 64) % 64, y0, w, h, list.length]); x0 += w; } y0 += h; });
  for (const [x, y, w, h, id] of list) for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) {
    const gx = x + i, gy = y + j, v = o.vein ? o.vein(gx, gy, id, i, j) : null;
    P(im, gx, gy, v != null ? v : idx(o.R, o.base(id) + (j === 0 ? 1 : 0) + (i === w - 2 ? 1 : 0) - (j === h - 2 ? 1 : 0)));
  }
  return { im, list };
}
const ST3 = (id, a) => (hash(id, 3, a) < 0.3 ? -1 : hash(id, 3, a) > 0.75 ? 1 : 0);

export const REPLACE = [
  { k: 'carrara_ashlar', title: 'Carrara slabs, grey ribbons crossing the joints', kind: 'wall', paint() {
    const F0 = mkField(71, { n: 3, maxf: 2, dir: -0.5 }), G1 = mkField(72, { n: 3, maxf: 2 }), G2 = mkField(73, { n: 3, maxf: 2 }), H = mkField(74, { n: 3, maxf: 2 });
    const F = (x, y) => F0(x + 5 * G1(x, y), y + 5 * G2(x, y));
    const { im } = slabs([[26, [64], 0], [20, [36, 28], 10], [18, [64], 0]], { R: MB, joint: 3, base: (id) => 6 + (id % 3 === 1 ? -1 : 0),
      vein: (x, y) => { const h = H(x, y); const f = F(x, y); if (Math.abs(f - 0.05) < 0.035 && h > -0.5) return MB[3]; if (Math.abs(f - 0.05) < 0.09 && h > -0.2) return MB[4]; if (Math.abs(f - 0.5) < 0.04 && h > 0.0) return MB[4]; if (Math.abs(f + 0.4) < 0.07 && h > 0.2) return MB[5]; return null; } });
    return settle(im);
  } },

  { k: 'rose_strata', title: 'Rose marble slabs, flowing strata', kind: 'wall', paint() {
    const W = mkField(14, { n: 4, maxf: 3 }), G1 = mkField(15, { n: 3, maxf: 2 }), V = mkField(16, { n: 3, maxf: 2, dir: 0.6 });
    const F = (x, y) => W(x + 8 * G1(x, y * 0.7), y * 0.8 + 6 * G1(y, x));
    const { im } = slabs([[30, [64], 0], [34, [38, 26], 12]], { R: GUT, joint: 0, base: (id) => 2,
      vein: (x, y, id) => { const c = F(x, y); if (Math.abs(V(x, y) - 0.1) < 0.045) return MB[7]; return c > 0.3 ? GUT[3] : c > -0.2 ? GUT[2] : c > -0.5 ? GUT[1] : GUT[2]; } });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (Gt(im, x, y) === GUT[0] && Gt(im, x - 1, y) !== GUT[0]) { /* joint */ }
    return settle(im);
  } },

  { k: 'cracked_ivied_marble', title: 'Marble slabs split by a fault, ivy from the crack and sill', kind: 'wall', paint() {
    const V = mkField(17, { n: 3, maxf: 3, dir: 0.5 }), H = mkField(18, { n: 3, maxf: 2 });
    const path = []; let cx = 0; for (let y = 0; y < 64; y++) { path.push(cx); if (y % 2) { const r = hash(y, 5, 5); cx += r < 0.4 ? -1 : r < 0.8 ? 1 : 0; } }
    const drift = path[63]; for (let y = 0; y < 64; y++) path[y] = 36 + path[y] - Math.round((drift * y) / 63);
    const { im } = slabs([[26, [64], 0], [20, [36, 28], 10], [18, [64], 0]], { R: MB, joint: 2, base: (id) => 6 - (id % 2 ? 0 : 1),
      vein: (x, y) => { const d = sd(x - path[(y % 64 + 64) % 64]); if (d >= -1 && d <= 1) return MB[0]; if (d === 2) return MB[2]; if (d === -2) return MB[7]; if (iso(V, x, y, 0.1) && H(x, y) > 0) return MB[4]; return null; } });
    // branches from the fault
    for (const [y, dir, L] of [[20, -1, 9], [44, 1, 8]]) { let x = path[y]; for (let k = 0; k < L; k++) { x += dir; P(im, x, y + (k >> 1), MB[1]); P(im, x, y + (k >> 1) + 1, MB[3]); } }
    // ivy: a thick cluster climbing the fault from the foot, a second sprig dropping from a joint at the left
    for (let y = 63; y >= 26; y--) { const x = path[y] + 3 + (y % 9 < 4 ? 1 : 0); P(im, x, y, LF[2]); P(im, x, y - 1, LF[1]); if (y % 4 === 0) { const f = (y / 4) % 2; (y % 8 === 0 ? leaf4 : leaf)(im, x + (f ? 1 : -4), y - 2, y % 12 === 0 ? GR : LF, y % 12 === 0 ? 2 : 3, f); } }
    for (let y = 40; y < 63; y += 3) { leaf4(im, path[y] + 4 + ((y * 7) % 5), y, GR, 2); leaf(im, path[y] - 5 - ((y * 3) % 4), y + 1, LF, 3, 1); }
    for (let y = 24; y < 44; y++) { P(im, 9, y, LF[2]); P(im, 10, y, LF[1]); if (y % 5 === 0) leaf(im, 10 + ((y / 5) % 2 ? 1 : -3), y, GR, 2, y % 2); }
    return settle(im);
  } },

  { k: 'mossy_weeps', title: 'Damp marble slabs, weeping from the sills, moss on the lips', kind: 'wall', paint() {
    const H = mkField(19, { n: 3, maxf: 2 }), V = mkField(20, { n: 3, maxf: 3, dir: 1.2 }), Wf = mkField(21, { n: 3, maxf: 3, dir: 1.55 });
    const { im, list } = slabs([[26, [64], 0], [20, [36, 28], 10], [18, [64], 0]], { R: MB, joint: 1, base: (id) => 4 + (id % 2 ? 0 : -1),
      vein: (x, y) => { if (iso(V, x, y, 0.15) && H(x, y) > -0.1) return MB[2]; return null; } });
    // weeps: stains falling from the joints; their ends hard
    for (const [x, y, L, w] of [[12, 27, 16, 3], [40, 27, 20, 2], [58, 27, 10, 3], [30, 46, 14, 3], [6, 46, 14, 2], [50, 46, 12, 3]]) for (let j = 0; j < L; j++) { const ww = j > L - 4 ? 1 : w; for (let i = 0; i < ww; i++) { shift(im, x + i + (j > L * 0.6 ? 1 : 0), y + j, -1); if (i === 0) shift(im, x, y + j, -1); } }
    // moss cushions along the top of the lower slabs, and green weeping from them
    for (const [x, y, L] of [[4, 25, 20], [34, 25, 14], [50, 45, 12], [10, 45, 16], [28, 63, 14]]) for (let i = 0; i < L; i++) { const hh = 1 + (i % 5 < 2 ? 1 : 0) + (Math.sin(i * 0.8 + x) > 0.4 ? 1 : 0); for (let j = 0; j < hh; j++) P(im, x + i, y + 1 + j, idx(GR, 2 + (j === 0 ? 1 : 0))); if (i % 6 === 2) for (let j = 0; j < 7; j++) P(im, x + i, y + 3 + j, idx(GR, 1)); }
    return settle(im);
  } },

  { k: 'serpentine_net', title: 'Serpentine slabs, one flowing network of veins', kind: 'wall', paint() {
    const F0 = mkField(81, { n: 4, maxf: 3, dir: 0.4 }), G1 = mkField(82, { n: 3, maxf: 2 }), G2 = mkField(83, { n: 3, maxf: 2 }), M1 = mkField(84, { n: 4, maxf: 4 }), H = mkField(85, { n: 3, maxf: 2 });
    const F = (x, y) => F0(x + 6 * G1(x, y), y + 6 * G2(x, y));
    const { im } = slabs([[34, [64], 0], [30, [40, 24], 20]], { R: GR, joint: 0, base: (id) => 2,
      vein: (x, y) => { const h = H(x, y); if (iso(F, x, y, 0.0) && h > -0.5) return GR[4]; if (iso(F, x, y, 0.4) && h > 0) return MB[4]; const m = M1(x, y); return m > 0.35 ? GR[3] : m < -0.4 ? GR[1] : null; } });
    return settle(im);
  } },

  { k: 'bookmatch_bronze', title: 'One book-matched slab, a bronze band', kind: 'wall', paint() {
    const im = canvas(BZ, 1), F = mkField(41, { n: 4, maxf: 2 }), G = mkField(60, { n: 3, maxf: 2 }), V = mkField(70, { n: 4, maxf: 3 });
    for (let j = 0; j < 54; j++) for (let x = 0; x < 64; x++) {
      const jm = Math.abs(j - 26.5), q = G(x, jm * 0.8); let t = q > 0.3 ? 5 : q > -0.2 ? 4 : 3;
      if (iso(F, x, jm * 1.1, 0.0)) t = 7; else if (iso(V, x, jm * 1.1, 0.15) && q > 0) t = 6;
      if (j === 0) t += 1; P(im, x, 4 + j, idx(MB, t));
    }
    for (let x = 0; x < 64; x++) for (let j = 0; j < 4; j++) P(im, x, 58 + j, idx(BZ, j === 0 ? 5 : j === 1 ? 4 : j === 3 ? 1 : 3));
    for (let x = 0; x < 64; x++) for (let j = 0; j < 4; j++) P(im, x, j, idx(BZ, j === 0 ? 5 : j === 1 ? 4 : j === 3 ? 1 : 3));
    for (const x of [8, 28, 48]) { rect(im, x, 59, 3, 2, (i, j) => BZ[j ? 2 : 6]); rect(im, x, 1, 3, 2, (i, j) => BZ[j ? 2 : 6]); }
    for (let x = 0; x < 64; x++) { P(im, x, 62, MB[2]); P(im, x, 4, MB[7]); }
    return settle(im);
  } },

  // a real dado: pilaster-framed panels of three motifs, a rail above, a plinth below, plain wall over it
  { k: 'quatrefoil_dado', title: 'Carved dado: plinth, panels of three motifs, rail', kind: 'wall', paint() {
    const im = canvas(MB, 5);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 64; x++) if ((x + (y < 4 ? 0 : 0)) % 21 === 20 && y > 0) P(im, x, y, MB[3]);
    for (let x = 0; x < 64; x++) for (const [y, t] of [[8, 7], [9, 6], [10, 5], [11, 4], [12, 3], [13, 2]]) P(im, x, y, MB[t]);
    for (let y = 14; y < 50; y++) for (let x = 0; x < 64; x++) P(im, x, y, MB[(x % 21) < 2 ? 5 : 4]);
    for (let k = 0; k < 3; k++) {
      const x0 = k * 21 + 2, w = 18;
      relief(im, rectM(x0, 17, w, 30), MB, 3, { raised: false, hi: 2, lo: 2, w: 2 });
      const cx = x0 + 9, cy = 32;
      if (k === 0) { const q = anyOf(circ(cx - 3.5, cy - 3.5, 3.9), circ(cx + 3.5, cy - 3.5, 3.9), circ(cx - 3.5, cy + 3.5, 3.9), circ(cx + 3.5, cy + 3.5, 3.9), rectM(cx - 5, cy - 5, 10, 10)); relief(im, q, MB, 6, { hi: 1, lo: 2 }); relief(im, circ(cx - 0.5, cy - 0.5, 2.2), MB, 3, { raised: false }); rect(im, cx - 1, cy - 1, 2, 2, BZ[4]); }
      else if (k === 1) { relief(im, (x, y) => { const d = Math.hypot(sd(x - cx + 0.5), sd(y - cy + 0.5)); return d < 7.5 && d > 5.2; }, MB, 6, { hi: 1, lo: 2 }); glyph(im, cx - 3, cy - 4, '..aab..|.aabbc.|.abbcc.|.abbcc.|aabbccd|abbbccd|dddddd.|...ee..', { a: BZ[5], b: BZ[4], c: BZ[3], d: BZ[2], e: BZ[1] }); }
      else { relief(im, (x, y) => { const dx = sd(x - cx + 0.5), dy = sd(y - cy + 0.5); const tre = [[0, -4.5, 2.6], [-3.2, -0.5, 2.6], [3.2, -0.5, 2.6]].some(([a, b, r]) => Math.hypot(dx - a, dy - b) < r); return tre || (Math.abs(dx) < 1.2 && dy >= -1 && dy < 6) || (Math.abs(dx) < 3.4 && dy >= 4.5 && dy < 6.5 && false); }, MB, 6, { hi: 1, lo: 2 }); }
      for (let x = x0 + 2; x < x0 + w - 2; x++) { P(im, x, 44, MB[2]); }
    }
    for (let x = 0; x < 64; x++) for (const [y, t] of [[50, 7], [51, 6], [52, 3], [53, 2]]) P(im, x, y, MB[t]);
    for (let y = 54; y < 64; y++) for (let x = 0; x < 64; x++) P(im, x, y, MB[y === 54 ? 6 : y === 63 ? 2 : (x % 32 === 31 ? 2 : x % 32 === 30 ? 5 : 4)]);
    return settle(im);
  } },

  // one great compass rose, about 56 px across, on 32 px flags
  { k: 'compass_rose_inlay', title: 'A single great compass rose on plain flags', kind: 'floor', paint() {
    const im = canvas(MB, 6), V = mkField(3, { n: 4, maxf: 3, dir: 0.4 });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { if (iso(V, x, y, 0.1) && V(x + 20, y) > 0.1) P(im, x, y, MB[5]); if (x % 32 === 0 || y % 32 === 0) P(im, x, y, MB[3]); else if (x % 32 === 1 || y % 32 === 1) P(im, x, y, MB[7]); }
    const cx = 32, cy = 32;
    for (let y = 2; y < 62; y++) for (let x = 2; x < 62; x++) {
      const dx = x - cx + 0.5, dy = y - cy + 0.5, r = Math.hypot(dx, dy); let th = Math.atan2(dy, dx); if (th < 0) th += 6.2832;
      if (r > 27.5) continue;
      if (r > 25.5) { P(im, x, y, MB[1]); continue; } if (r > 24.5) { P(im, x, y, MB[7]); continue; }
      if (r > 22 && r <= 24.5) { P(im, x, y, ((Math.floor(th / 0.3927)) % 2) ? MB[1] : MB[4]); continue; }   // a ring of 16 beads
      if (r > 21 && r <= 22) { P(im, x, y, MB[1]); continue; }
      let hit = false;
      for (const [nsp, L, wid] of [[16, 15, 0.55], [8, 19, 0.9], [4, 21, 1.1]]) { const step = 6.2832 / nsp; let k = Math.round(th / step), off = th - k * step; if (Math.abs(off) * r < wid * 3.2 * (1 - r / L) + 0.3 && r < L) { P(im, x, y, off > 0 ? MB[1] : MB[6]); hit = true; break; } }
      if (hit) continue;
      if (r < 7.5 && r > 6) P(im, x, y, MB[1]); else if (r <= 6) P(im, x, y, r < 2.4 ? BZ[4] : MB[((x + y) & 1) ? 3 : 4] );
    }
    rect(im, 30, 30, 4, 4, BZ[4]); rect(im, 31, 31, 2, 2, BZ[5]);
    // the north point carries a bronze fleur-de-lis stud
    rect(im, 31, 6, 2, 4, BZ[4]); P(im, 30, 8, BZ[3]); P(im, 33, 8, BZ[3]);
    return settle(im);
  } },

  // one roundel in 4 px tesserae: ivory field, a ring of black and bronze, a star, a lost run along a fault
  { k: 'cracked_mosaic', title: 'Mosaic roundel in 4 px tesserae, cracked', kind: 'floor', paint() {
    const im = canvas(MB, 3), cell = (cx, cy, R, t, bed) => rect(im, cx * 4, cy * 4, 3, 3, (i, j) => (bed ? idx(EA, 3 + ((i + j) % 2)) : idx(R, t + (j === 0 ? 1 : 0) - (j === 2 ? 1 : 0))));
    for (let cy = 0; cy < 16; cy++) for (let cx = 0; cx < 16; cx++) {
      const dx = cx - 7.5, dy = cy - 7.5, d = Math.hypot(dx, dy), th = Math.atan2(dy, dx); let R = MB, t = 6 + (hash(cx, cy, 3) < 0.2 ? -1 : 0);
      if (d < 1.6) { R = BZ; t = 4; } else if (d < 3.2) { const spike = Math.abs(Math.cos(th * 4)) > 0.55; R = spike ? BZ : MB; t = spike ? 3 : 7; } else if (d < 4.2) { R = MB; t = 1; } else if (d < 5.2) { R = MB; t = (Math.floor((th + 3.1416) / 0.785) % 2) ? 7 : 5; } else if (d < 6.2) { R = BZ; t = 3 + (hash(cx, cy, 9) < 0.3 ? 1 : 0); } else if (d < 7.2) { R = MB; t = 1; } else { R = MB; t = (cx + cy) % 4 === 0 && d < 10 ? 4 : t; }
      cell(cx, cy, R, t, false);
    }
    const lost = new Set(); let fx = 11; for (let cy = 0; cy < 16; cy++) { if (cy % 2) fx += hash(cy, 4, 5) < 0.5 ? -1 : 1; fx = ((fx % 16) + 16) % 16; lost.add(fx + ',' + cy); if (hash(cy, 7, 5) < 0.4) lost.add(((fx + 1) % 16) + ',' + cy); }
    for (const [a, b] of [[5, 9], [6, 9], [5, 10], [2, 3], [3, 3], [9, 2]]) lost.add(a + ',' + b);
    for (const k of lost) { const [a, b] = k.split(',').map(Number); cell(a, b, MB, 3, true); }
    return settle(im);
  } },

  // big slabs with their own pools: one wide pool across a joint, a small one, a wet sheen; bright against the stone
  { k: 'wet_slabs', title: 'Wet slabs, uneven pools holding the sky', kind: 'floor', paint() {
    const Wf = mkField(5, { n: 4, maxf: 3 }), Pf = mkField(13, { n: 3, maxf: 2 });
    const pool = (x, y) => (Pf(x * 0.9, y * 1.7 + 6) > 0.4 + 0.05 * Math.sin(x * 0.8)) || (Math.hypot(sd(x - 10) / 5.5, sd(y - 12) / 3.2) < 1 + 0.15 * Math.sin(x));
    const { im } = slabs([[40, [40, 24], 0], [24, [24, 40], 14]], { R: ST, joint: 0, base: (id) => 3 + (id % 2 ? 0 : 1),
      vein: (x, y) => { if (pool(x, y)) { const edge = !pool(x, y - 1) || !pool(x + 1, y), low = !pool(x, y + 1) || !pool(x - 1, y); if (edge) return MB[7]; if (low) return ST[1]; const b = ((y + (x >> 3)) % 7); return b < 3 ? MB[5] : b < 5 ? SK[7] : MB[4]; } return Wf(x * 0.6, y * 1.2) > 0.5 ? ST[2] : null; } });
    for (const [cx, cy, r] of [[28, 30, 3], [50, 52, 3.4]]) for (let a = 0; a < 6.2832; a += 0.16) { const x = Math.round(cx + Math.cos(a) * r * 1.7), y = Math.round(cy + Math.sin(a) * r * 0.6); if (pool(x, y) && pool(x + 1, y)) P(im, x, y, MB[7]); }
    return settle(im);
  } },

  { k: 'petals_hex_flags', title: 'Hexagonal flags, rose and ivory petals drifted at the joints', kind: 'floor', paint() {
    const im = canvas(MB, 3), dj = new Float32Array(4096);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      let best = 99, second = 99, bi = 0; for (let cy = -1; cy < 5; cy++) for (let cx = -1; cx < 5; cx++) { const px = cx * 32 + ((cy & 1) ? 16 : 0), py = cy * 16, d = Math.abs(x - px) + Math.abs(y - py) * 2; if (d < best) { second = best; best = d; bi = (((cx % 2) + 2) % 2) * 7 + (((cy % 4) + 4) % 4) * 13; } else if (d < second) second = d; }
      dj[y * 64 + x] = second - best; const hv = hash(bi, 1, 14), base = 5 + (hv < 0.3 ? -1 : hv > 0.78 ? 1 : 0); P(im, x, y, idx(MB, second - best < 2 ? 2 : base));
    }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (Gt(im, x, y) !== MB[2] && (Gt(im, x + 1, y - 1) === MB[2] || Gt(im, x, y - 1) === MB[2])) shift(im, x, y, 1);
    const D = mkField(14, { n: 3, maxf: 2, dir: 0.3 });
    const cl = (x, y, k) => { const n = 3 + (k % 3); for (let q = 0; q < n; q++) { const ox = x + Math.round((hash(k, q, 1) - 0.5) * 8), oy = y + Math.round((hash(k, q, 2) - 0.5) * 4), pink = hash(k, q, 3) < 0.6; const R = pink ? (q % 2 ? GUT : GUT) : MB; const t = pink ? 2 + (q % 2) : 7; const sh = hash(k, q, 4) < 0.5 ? ['xxx', '.xx'] : ['xxxx', '.xx.'];
      sh.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'x') P(im, ox + i, oy + j, idx(R, t + (j === 0 ? 1 : 0) - (i === 0 && j === 1 ? 1 : 0))); }); } };
    let k = 0; for (let g = 0; g < 400 && k < 26; g++) { const x = Math.floor(hash(g, 1, 80) * 64), y = Math.floor(hash(g, 2, 80) * 64); if (dj[y * 64 + x] > 4.5 || D(x, y) < -0.2 + hash(g, 4, 4) * 0.5) continue; cl(x, y, k++); }
    return settle(im);
  } },

  { k: 'fluted_drums', title: 'Fluted shafts, a drum break every 32 px, chipped edges', kind: 'wall', paint() {
    const im = canvas(MB, 1);
    for (let c = 0; c < 2; c++) {
      const x0 = c * 32 + 2, W = 28, off = 10 + c * 16;
      for (let x = 0; x < W; x++) {
        const u = x / (W - 1), curve = u < 0.1 ? 1 : u < 0.28 ? 3 : u < 0.48 ? 4 : u < 0.72 ? 5 : u < 0.88 ? 6 : 4, fp = x % 4, flute = fp === 0 ? 1 : fp === 3 ? -1 : 0;
        for (let y = 0; y < 64; y++) {
          const dy = (y + off) % 32, dn = Math.floor((y + off) / 32), tint = hash(dn, c, 17) < 0.4 ? -1 : 0;
          let t = curve + flute + tint; if (dy === 31) t = 0; else if (dy === 30) t -= 1; else if (dy === 0) t += 2; else if (dy === 1) t += 1;
          if (dy > 0 && dy < 3 && hash(x >> 1, dn + c * 5, 8) < 0.3) t -= 2;
          P(im, x0 + x, y, idx(MB, t));
        }
      }
      for (let y = 0; y < 64; y++) { P(im, x0 - 1, y, MB[0]); P(im, x0 + W, y, MB[0]); }
      // chips: a bite out of the lower edge of a drum and a crack running up the shaft
      for (let b = 0; b < 2; b++) { const yb = ((b * 32 - off + 64) % 64 + 64) % 64; for (let k = 0; k < 5; k++) for (let i = 0; i <= 4 - k; i++) { P(im, x0 + (b ? W - 1 - i : i), yb + 1 + k, MB[0]); } for (let k = 0; k < 9; k++) P(im, x0 + 9 + c * 6 + (k >> 2) + b * 5, yb + 4 + k, MB[1]); }
    }
    return settle(im);
  } },
];

export const EXTRA = [
  { k: 'giallo_slabs', title: 'Siena yellow marble slabs, brown veins', kind: 'wall', paint() {
    const F0 = mkField(91, { n: 4, maxf: 3, dir: 1.0 }), G1 = mkField(92, { n: 3, maxf: 2 }), C = mkField(93, { n: 4, maxf: 3 }), H = mkField(94, { n: 3, maxf: 2 });
    const F = (x, y) => F0(x + 5 * G1(x, y), y + 4 * G1(y, x));
    const { im } = slabs([[32, [32, 32], 0], [32, [48, 16], 24]], { R: HL, joint: 1, base: (id) => 6,
      vein: (x, y) => { const h = H(x, y); if (iso(F, x, y, 0.0) && h > -0.4) return HL[3]; if (iso(F, x, y, 0.25) && h > 0.1) return HL[4]; const c = C(x, y); return c > 0.4 ? HL[7] : c < -0.45 ? HL[5] : null; } });
    return settle(im);
  } },
  { k: 'memorial_tablets', title: 'Marble wall hung with memorial tablets', kind: 'wall', paint() {
    const im = canvas(MB, 5), { } = {};
    const { im: base } = masonry([[16, [32, 32], 0], [16, [16, 32, 16], 0], [16, [32, 32], 16], [16, [16, 32, 16], 16]], MB, { base: 5, joint: 3, top: 1, east: 1, foot: 1, seed: 4 }); for (let i = 0; i < 4096; i++) im.d[i] = base.d[i];
    const tab = (x, y, w, h, kind, k) => {
      rect(im, x, y, w, h, (i, j) => idx(MB, i === 0 || j === 0 ? 7 : i === w - 1 || j === h - 1 ? 2 : 6)); rect(im, x + 1, y + 1, w - 2, h - 2, (i, j) => idx(MB, i === 0 || j === 0 ? 3 : 5 + (hash(i >> 2, j >> 2, k) < 0.15 ? -1 : 0)));
      const lines = Math.max(2, Math.floor((h - 8) / 3)); for (let l = 0; l < lines; l++) { const lw = Math.max(2, w - 7 - Math.floor(hash(k, l, 3) * 6)); rect(im, x + 3 + (w - 6 - lw) / 2 | 0, y + 6 + l * 3, lw, 1, MB[2]); }
      if (kind === 0) { rect(im, x + (w >> 1) - 1, y + 2, 2, 4, MB[2]); rect(im, x + (w >> 1) - 2, y + 3, 4, 1, MB[2]); }
      else if (kind === 1) glyph(im, x + (w >> 1) - 3, y + 1, '..aab..|.abbc..|abbbcc.', { a: BZ[5], b: BZ[4], c: BZ[3] });
      else { rect(im, x + (w >> 1) - 1, y + 3, 3, 1, MB[2]); rect(im, x + (w >> 1), y + 2, 1, 3, MB[2]); }
    };
    tab(3, 3, 14, 26, 0, 1); tab(21, 5, 18, 13, 1, 2); tab(21, 22, 18, 9, 2, 3); tab(44, 2, 16, 20, 0, 4); tab(2, 36, 22, 10, 2, 5); tab(28, 36, 12, 22, 1, 6); tab(44, 28, 17, 14, 0, 7); tab(44, 47, 17, 15, 1, 8); tab(4, 50, 18, 11, 0, 9);
    return settle(im);
  } },
  { k: 'rubble_ashlar_ruin', title: 'Ruined wall: rubble core with surviving ashlar quoins', kind: 'wall', paint() {
    const im = canvas(MB, 2), pts = [];
    for (let gy = 0; gy < 8; gy++) for (let gx = 0; gx < 8; gx++) pts.push([gx * 8 + 1 + hash(gx, gy, 3) * 6, gy * 8 + 1 + hash(gy, gx, 4) * 6, hash(gx, gy, 5)]);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { let d1 = 99, d2 = 99, k = 0; pts.forEach((p, i) => { const d = Math.hypot(sd(x + 0.5 - p[0]), sd(y + 0.5 - p[1])); if (d < d1) { d2 = d1; d1 = d; k = i; } else if (d < d2) d2 = d; }); const p = pts[k]; let t = 4 + (p[2] < 0.3 ? -1 : p[2] > 0.7 ? 1 : 0); if (d2 - d1 < 1.5) t = 1; else if (sd(x + 0.5 - p[0]) > 1.5 && sd(y + 0.5 - p[1]) < -1) t += 1; P(im, x, y, idx(MB, t)); }
    const q = masonry([[8, [16, 48], 0], [8, [24, 40], 0], [8, [16, 48], 0], [8, [24, 40], 0], [8, [16, 48], 0], [8, [24, 40], 0], [8, [16, 48], 0], [8, [24, 40], 0]], MB, { base: 6, joint: 2, top: 1, east: 1, foot: 1, seed: 8 }).im;
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (x < 14 + (y % 16 < 8 ? 0 : 8) - (y > 40 ? 6 : 0)) P(im, x, y, Gt(q, x, y));
    for (let k = 0; k < 6; k++) { const x = 24 + Math.floor(hash(k, 1, 9) * 36), y = Math.floor(hash(k, 2, 9) * 56); for (let i = 0; i < 6; i++) { P(im, x + i, y, GR[2 + (i % 3 === 0 ? 1 : 0)]); P(im, x + i, y + 1, GR[2]); } }
    return settle(im);
  } },
  { k: 'labyrinth_inlay', title: 'A labyrinth inlaid in the flags, once across the tile', kind: 'floor', paint() {
    const im = canvas(MB, 6), cx = 32, cy = 32;
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { if (x % 32 === 0 || y % 32 === 0) P(im, x, y, MB[3]); else if (x % 32 === 1 || y % 32 === 1) P(im, x, y, MB[7]); }
    for (let y = 2; y < 62; y++) for (let x = 2; x < 62; x++) {
      const dx = x - cx + 0.5, dy = y - cy + 0.5, r = Math.hypot(dx, dy); if (r > 28) continue; let th = Math.atan2(dy, dx); if (th < 0) th += 6.2832;
      const ring = Math.floor((r - 4) / 4.4), inRing = (r - 4) % 4.4;
      if (r < 4) { P(im, x, y, MB[((x + y) & 3) === 0 ? 7 : 5]); continue; }
      if (r > 26) { P(im, x, y, MB[1]); continue; }
      const gate = (th > 5.5 || th < 0.2) && ring % 2 === 0 || (th > 2.9 && th < 3.5 && ring % 2 === 1);
      if (inRing < 2.3) P(im, x, y, MB[1 + (inRing < 0.8 ? 0 : 0)]); else if (inRing < 3.3) P(im, x, y, MB[5]); else if (gate) P(im, x, y, MB[6]); else P(im, x, y, MB[3]);
      if (inRing >= 2.3 && inRing < 3.3) { /* lit lip */ }
    }
    rect(im, 31, 31, 2, 2, BZ[4]);
    return settle(im);
  } },
  { k: 'ruined_rafters', title: 'Roof timbers open to the sky, a few tiles clinging', kind: 'ceiling', paint() {
    const im = canvas(SK, 3); const S = mkField(33, { n: 3, maxf: 2 });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) P(im, x, y, SK[3 + (S(x, y) > 0.25 ? 1 : 0) + (S(x, y) > 0.5 ? 1 : 0)]);
    const rafter = (x0, w) => rect(im, x0, 0, w, 64, (i, j) => idx(WD, i === 0 ? 1 : i === w - 1 ? 2 : i === w - 2 ? 4 : 3 - ((j + x0) % 21 < 2 ? 1 : 0)));
    rafter(6, 7); rafter(26, 7); rafter(48, 7);
    for (const y of [12, 44]) { rect(im, 0, y, 64, 4, (i, j) => idx(WD, j === 0 ? 4 : j === 3 ? 1 : 3)); }
    // battens and surviving tiles between the rafters
    for (const [x, y, w, h] of [[14, 0, 12, 12], [34, 16, 14, 28], [14, 48, 12, 16], [55, 0, 9, 12]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const roll = (i % 6) >= 4; P(im, x + i, y + j, idx(HL, (roll ? 5 : 3) - (j % 6 > 3 ? 1 : 0) + (i % 6 === 5 ? 1 : 0))); } for (let j = 5; j < h; j += 6) for (let i = 0; i < w; i++) P(im, x + i, y + j, HL[1]); for (let i = 0; i < w; i++) P(im, x + i, y + h - 1, HL[0]); }
    for (const x of [12, 33, 54]) for (let j = 0; j < 7; j++) P(im, x, 16 + j * 3, LF[3]);
    for (const [x, y] of [[20, 20], [40, 50]]) { leaf4(im, x, y, GR, 2); leaf(im, x + 4, y + 2, LF, 3, 1); }
    return settle(im);
  } },
  { k: 'stair_travertine_cracked', title: 'Cracked travertine steps, a seedling in the break', kind: 'stair', paint() {
    const im = new Img(64, 64); const F = mkField(55, { n: 3, maxf: 3, dir: 0 });
    for (let n = 0; n < 4; n++) { const y0 = n * 16;
      for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) {
        let c; if (j < 6) c = idx(HL, (j === 0 ? 4 : j === 1 ? 6 : j < 4 ? 7 : 6) - (iso(F, x, j * 2 + n * 7, 0.1) && j > 1 ? 1 : 0)); else if (j === 6) c = HL[3]; else if (j === 15) c = HL[4]; else c = idx(HL, 5 - (j > 11 ? 1 : 0) - (((x * 3 + j * 5 + n * 9) % 19 === 0) ? 1 : 0) - (iso(F, x * 0.5, j * 2 + n * 11, 0.0) ? 1 : 0));
        P(im, x, y0 + j, c); }
      const cx = 14 + ((n * 23) % 36); for (let k = 0; k < 10; k++) { P(im, cx + (k >> 2) - (k > 6 ? 1 : 0), y0 + 5 + k, HL[1]); P(im, cx + 1 + (k >> 2), y0 + 5 + k, HL[3]); }
      if (n % 2 === 0) { for (let k = 0; k < 4; k++) P(im, cx + 1, y0 + 4 - k, LF[3]); leaf(im, cx - 2, y0, GR, 3, 0); leaf(im, cx + 2, y0 + 1, GR, 3, 1); }
    }
    return im;
  } },
];
