// The Cloister's surfaces, part A: marbles of different stones, each with its own veining logic (walls 1 to 7).
import { Img, hash, Z, idx, E, MB, ST, GR, LF, VG, BZ, WD, CP, SK, M, P, Gt, rect, canvas, shift, box, rv, line, masonry, coursePlan, wear, settle, sd, mkField, iso, over, leaf, leaf4, stem, pebble } from './_surfaces_kit.mjs';

const fieldOf = (cache, bx, by, seed, o) => { const k = bx + ',' + by; if (!cache[k]) cache[k] = mkField(seed + hash(bx, by, seed) * 97, o); return cache[k]; };

export const PART_A = [
  // 1. Carrara: grey ribbons that run on the diagonal; every block is cut from a different part of the quarry, so no vein carries over
  { k: 'carrara_ashlar', title: 'Carrara ashlar, grey ribbon veining', kind: 'wall', paint() {
    const rows = coursePlan(8, 8, 20, 36, 71, 7);
    const { im, blocks } = masonry(rows, MB, { base: 6, joint: 3, top: 1, east: 1, foot: 1, seed: 71, chip: 0.25, vary: (x, y, h) => (h < 0.2 ? -1 : 0) });
    for (const [bx, by, w, h] of blocks) {
      const n = hash(bx, by, 2) < 0.25 ? 0 : hash(bx, by, 3) < 0.5 ? 1 : 2;
      for (let r = 0; r < n; r++) {
        let cx = Math.floor(hash(bx, by, 10 + r) * (w - 6)), cy = r ? 1 : h - 3, dir = hash(bx, by, 20 + r) < 0.7 ? -1 : 1;   // rising to the right (light from the upper right)
        const len = 10 + Math.floor(hash(bx, by, 30 + r) * 16);
        for (let k = 0; k < len; k++) {
          cx += 1; if (k % (2 + (r + bx) % 2) === 1) cy += dir; if (cx > w - 2 || cy < 1 || cy > h - 3) break;
          const ax = bx + cx, ay = by + cy; shift(im, ax, ay, -3); if (k % 3 !== 2) shift(im, ax, ay + 1, -1); if (k > 3 && k < len - 4 && k % 4 < 2) shift(im, ax, ay - 1, -1);
        }
      }
    }
    wear(im, blocks, { share: 0.3, seed: 3, dark: 0.8 });
    return settle(im);
  } },

  // 2. Green serpentine: slabs of dark mottled green crazed all over by a network of pale veins (cell edges), pinned with bronze cramps
  { k: 'serpentine_net', title: 'Serpentine slabs, crazed vein network', kind: 'wall', paint() {
    const im = canvas(GR, 0);
    const rows = [[16, [32, 32], 0], [16, [16, 32, 16], 0], [16, [32, 32], 16], [16, [16, 32, 16], 16]];
    let y0 = 0; const slabs = [];
    rows.forEach(([h, ws, off], r) => { let x0 = off; for (const w of ws) { slabs.push([((x0 % 64) + 64) % 64, y0, w, h, r]); x0 += w; } y0 += h; });
    for (const [x, y, w, h, r] of slabs) {
      const pts = []; const n = 10 + Math.floor(hash(x, y, 4) * 4);
      for (let k = 0; k < n; k++) pts.push([hash(k, x, y) * w, hash(k, y, x + 5) * h]);
      for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) {
        let d1 = 1e9, d2 = 1e9, k1 = 0;
        for (let k = 0; k < n; k++) { const d = Math.hypot(i - pts[k][0], (j - pts[k][1]) * 1.3); if (d < d1) { d2 = d1; d1 = d; k1 = k; } else if (d < d2) d2 = d; }
        let t = 2 + (hash(k1, x, y) < 0.3 ? -1 : hash(k1, x, y) > 0.7 ? 1 : 0);
        if (d2 - d1 < 1.0) t = 4; else if (d2 - d1 < 1.9) t = t - 1;
        if (j === 0) t += 1; else if (j === h - 2) t -= 1; if (i === w - 2) t += 1;
        P(im, x + i, y + j, idx(GR, Math.min(t, 4)));
      }
      for (let i = 0; i < w; i++) P(im, x + i, y + h - 1, GR[0]); for (let j = 0; j < h; j++) P(im, x + w - 1, y + j, GR[0]);
      // a pale calcite seam through the slab
      if (hash(x, y, 8) < 0.7) { const sx = 3 + Math.floor(hash(x, y, 9) * (w - 12)), sy = 2 + Math.floor(hash(x, y, 10) * (h - 6)); for (let k = 0; k < 8; k++) { P(im, x + sx + k, y + sy + (k >> 2), MB[4]); P(im, x + sx + k, y + sy + (k >> 2) + 1, MB[3]); } }
      // a bronze cramp across the foot joint
      const cx = x + Math.floor(w / 2) - 3; if (w > 20) rect(im, cx, y + h - 2, 6, 3, (i, j) => (j === 0 ? BZ[5] : j === 1 ? BZ[4] : BZ[2])); P(im, cx, y + h - 1, BZ[1]); P(im, cx + 5, y + h - 1, BZ[1]);
    }
    return im;
  } },

  // 3. Rose marble: pale rose stone, clouded darker, crossed by fine cream veins; 8 px courses with a lit arris
  { k: 'rose_strata', title: 'Rose marble, clouded with cream', kind: 'wall', paint() {
    const GUT = Z.gut, rows = coursePlan(8, 8, 18, 30, 13, 6);
    const { im, blocks } = masonry(rows, GUT, { base: 2, joint: 0, top: 1, east: 0, foot: 1, seed: 13, vary: () => 0 });
    const W = mkField(4, { n: 4, maxf: 3 }), V = mkField(14, { n: 4, maxf: 4, dir: 0.5 });
    over(im, blocks, (x, y, i, j, w, h, bx, by) => {
      const sh = hash(bx, by, 4) * 40, c = W(x * 0.8 + sh, y * 1.8 + sh);
      if (j === 0) { P(im, x, y, GUT[3]); return; }
      if (j === h - 1) { P(im, x, y, GUT[1]); return; }
      if (iso(V, x + sh, y * 0.8 + sh, 0.1) && W(x + 17, y) > -0.1) { P(im, x, y, MB[7]); return; }
      P(im, x, y, c > 0.25 ? GUT[3] : c > -0.3 ? GUT[2] : GUT[1]);
    });
    return settle(im);
  } },

  // 4. Belgian black: polished 8 px courses, joints hair-thin, and white veins that fork like frost, running on across the joints
  { k: 'belgian_black', title: 'Black Belgian marble, white veins', kind: 'wall', paint() {
    const rows = coursePlan(8, 8, 22, 40, 27, 8);
    const { im, blocks } = masonry(rows, MB, { base: 1, joint: 0, top: 1, east: 1, foot: 0, seed: 27, vary: () => 0 });
    const F0 = mkField(33, { n: 4, maxf: 3, dir: -0.9 }), G1 = mkField(34, { n: 3, maxf: 2 }), G2 = mkField(36, { n: 3, maxf: 2 }), F = (x, y) => F0(x + 4 * G1(x, y), y + 4 * G2(x, y)), F2 = mkField(35, { n: 4, maxf: 5, dir: -0.2 }), H = mkField(37, { n: 3, maxf: 2 });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      if (iso(F, x, y, 0.1) && H(x, y) > -0.45) P(im, x, y, MB[7]);
      else if (iso(F, x, y, -0.4) && H(x, y) > -0.2) P(im, x, y, MB[5]);
      else if (iso(F2, x, y, 0.0) && Math.abs(F(x, y) - 0.1) < 0.18 && H(x + 9, y) > 0.2) P(im, x, y, MB[4]);
    }
    return im;
  } },

  // 5. A book-matched slab of grey-blue marble opened on its midline (the veins mirror), two slabs to the tile between bronze rails
  { k: 'bookmatch_bronze', title: 'Book-matched slab between bronze rails', kind: 'wall', paint() {
    const im = canvas(BZ, 1);
    for (let s = 0; s < 2; s++) {
      const y0 = s * 32 + 4, h = 28, F = mkField(41 + s * 7, { n: 4, maxf: 3 }), G = mkField(60 + s * 3, { n: 3, maxf: 2 }), V = mkField(70 + s * 5, { n: 4, maxf: 4 });
      for (let j = 0; j < h; j++) for (let x = 0; x < 64; x++) {
        const jm = Math.abs(j - 13.5), q = G(x, jm * 1.4);
        let t = q > 0.3 ? 5 : q > -0.2 ? 4 : 3;
        if (iso(F, x, jm * 1.7, 0.0)) t = 7; else if (iso(V, x, jm * 1.7, 0.12) && q > 0.2) t = 6;
        if (j === 0) t += 1; if (j === h - 1) t -= 1;
        P(im, x, y0 + j, idx(MB, t));
      }
      rect(im, 0, y0 - 4, 64, 4, (i, j) => idx(BZ, j === 0 ? 5 : j === 1 ? 4 : j === 3 ? 1 : 3));
      for (const rx of [8, 40]) { rect(im, rx + s * 8, y0 - 3, 3, 2, (i, j) => BZ[j ? 2 : 6]); P(im, rx + s * 8 + 2, y0 - 2, BZ[1]); }
    }
    return settle(im);
  } },

  // 6. A great fault: big 16 px marble blocks split top to foot, a block slipped and a corner spalled, ivy rooted in the break
  { k: 'cracked_ivied_marble', title: 'Marble blocks split by a fault, ivy in the crack', kind: 'wall', paint() {
    const rows = [[16, [24, 40], 0], [16, [40, 24], 10], [16, [18, 30, 16], 30], [16, [36, 28], 3]];
    const { im, blocks } = masonry(rows, MB, { base: 6, joint: 3, top: 1, east: 1, foot: 1, seed: 53, chip: 0.5, vary: (x, y, h) => (h < 0.3 ? -1 : 0) });
    const V = mkField(17, { n: 3, maxf: 2, dir: 0.6 });
    wear(im, blocks, { share: 0.4, seed: 8 });
    const path = []; let cx = 0;
    for (let y = 0; y < 64; y++) { path.push(cx); if (y % 2 === 1) { const r = hash(y, 5, 5); cx += r < 0.38 ? -1 : r < 0.76 ? 1 : (y % 8 === 3 ? 2 : 0); } }
    const drift = path[63]; for (let y = 0; y < 64; y++) path[y] = 24 + path[y] - Math.round((drift * y) / 63);
    for (let y = 0; y < 64; y++) { const x = path[y]; P(im, x, y, MB[0]); P(im, x + 1, y, MB[0]); P(im, x + 2, y, MB[0]); P(im, x - 1, y, MB[1]); P(im, x + 3, y, MB[2]); if (hash(y, 1, 1) < 0.5) P(im, x - 2, y, MB[3]); }
    // a spall: a corner of block bitten out where the fault meets a joint, and a side crack
    for (let k = 0; k < 6; k++) { P(im, path[20] + 2 + k, 20 + (k >> 1), MB[0]); P(im, path[20] + 2 + k, 21 + (k >> 1), MB[2]); }
    for (let k = 0; k < 7; k++) { P(im, path[44] - 2 - k, 44 + (k >> 1) + 1, MB[1]); P(im, path[44] - 2 - k, 44 + (k >> 1) + 2, MB[3]); }
    // ivy rooted at the foot, climbing the lips of the crack
    for (let y = 63; y >= 0; y--) { const x = path[y] + 4 + (y % 11 < 5 ? 1 : 0); P(im, x, y, LF[2]); P(im, x, y - 1, LF[1]); if (y % 9 === 0) { const f = (y / 9) % 2; (y % 18 === 0 ? leaf4 : leaf)(im, x + (f ? 1 : -3), y - 2, y % 18 === 0 ? GR : LF, y % 18 === 0 ? 2 : 3, f); } }
    for (let y = 56; y > 30; y -= 6) { const x = path[y] - 1; P(im, x, y, LF[2]); P(im, x - 1, y, LF[2]); leaf(im, x - 4, y - 1, GR, 2, 0); }
    return settle(im);
  } },

  // 7. An ivy curtain: three layers of leaf over the marble; only a few windows of stone show through
  { k: 'ivy_curtain', title: 'Marble drowned in ivy', kind: 'wall', paint() {
    const rows = coursePlan(8, 8, 16, 30, 61, 6);
    const { im } = masonry(rows, MB, { base: 4, joint: 2, top: 1, east: 1, foot: 1, seed: 61 });
    const D = mkField(7, { n: 4, maxf: 2 });
    for (let layer = 0; layer < 3; layer++) {
      const R = layer === 0 ? LF : GR, b = layer === 0 ? 1 : layer === 1 ? 1 : 2, st = layer === 2 ? 5 : 4;
      if (layer === 1) for (let x = 3; x < 64; x += 9) { const x0 = x + Math.floor(hash(x, 4, 4) * 3); for (let y = 0; y < 64; y++) { const xx = x0 + Math.round(1.6 * Math.sin((y / 64) * 6.2832 * (1 + (x % 2)) + x)); if (D(xx, y) > -0.5) { P(im, xx, y, LF[3]); P(im, xx + 1, y, LF[2]); } } }
      for (let gy = 0; gy < 64; gy += st) for (let gx = 0; gx < 64; gx += st) {
        const x = gx + Math.floor(hash(gx, gy, layer + 20) * 3), y = gy + Math.floor(hash(gy, gx, layer + 30) * 3), d = D(x, y);
        if (d < (layer === 0 ? -0.62 : layer === 1 ? -0.32 : 0.0)) continue;
        if (layer === 2 && hash(gx, gy, 3) < 0.35) continue;
        (hash(gx, gy, 6) < 0.45 ? leaf4 : leaf)(im, x, y, R, b + (hash(gx, gy, 2) < 0.3 ? 1 : 0), hash(gx, gy, 5) < 0.5 ? 1 : 0);
      }
    }
    return im;
  } },
];
