// The Cloister's surfaces, part C: eight floors (basketweave inlay, compass rose, herringbone, gravel and moss, grassy flags, mosaic, wet slabs, petals).
import { Img, hash, idx, E, Z, HP, MB, ST, HL, GR, LF, VG, BZ, EA, SK, CP, GD, M, P, Gt, rect, canvas, shift, line, masonry, wear, settle, sd, mkField, iso, over, leaf, relief, circ, anyOf, pebble, stem } from './_surfaces_kit.mjs';

const GUT = Z.gut;
const strip = (im, x, y, w, h, R, b, horiz, hi = 1) => rect(im, x, y, w, h, (i, j) => { let t = b; if (horiz) { if (j === 0) t += hi; else if (j === h - 1) t = b - 3; if (i === w - 1) t -= 1; } else { if (i === w - 1) t += hi; else if (i === 0) t = b - 1; if (j === h - 1) t = b - 3; else if (j === 0) t += 0; } return idx(R, t); });

export const PART_C = [
  // 15. Basketweave: black and white marble laid in strips, the weave turning at each 16 px cell, a bronze stud at every crossing
  { k: 'basketweave_inlay', title: 'Black and white marble basketweave, bronze studs', kind: 'floor', paint() {
    const im = canvas(MB, 2);
    for (let cy = 0; cy < 4; cy++) for (let cx = 0; cx < 4; cx++) {
      const white = (cx + cy) % 2 === 0, horiz = white, h = hash(cx, cy, 5), base = white ? (h < 0.15 ? 4 : 6) : (h < 0.15 ? 3 : 1), x0 = cx * 16, y0 = cy * 16;
      for (let k = 0; k < 4; k++) { if (horiz) strip(im, x0, y0 + k * 4, 16, 4, MB, base + (hash(cx, cy, k + 9) < 0.2 ? -1 : 0), true); else strip(im, x0 + k * 4, y0, 4, 16, MB, base + (hash(cx, cy, k + 19) < 0.2 ? 1 : 0), false); }
    }
    for (let cy = 0; cy < 4; cy++) for (let cx = 0; cx < 4; cx++) { const x = cx * 16 - 1, y = cy * 16 - 1; rect(im, x, y, 3, 3, (i, j) => (i === 1 && j === 0 ? BZ[5] : i === 2 || j === 2 ? BZ[2] : (i === 1 && j === 1) ? BZ[4] : BZ[3])); }
    return settle(im);
  } },

  // 16. Compass-rose inlay in 32 px fields: a great rose, a lozenge, a quatrefoil ring, a small rose; veined white ground
  { k: 'compass_rose_inlay', title: 'Compass-rose inlay among lozenge and ring fields', kind: 'floor', paint() {
    const im = canvas(MB, 6), V = mkField(3, { n: 4, maxf: 4, dir: 0.4 });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { if (iso(V, x, y, 0.1) && V(x + 20, y) > 0) P(im, x, y, MB[5]); }
    const rose = (cx, cy, L, S, n8) => {
      for (let y = cy - L - 1; y <= cy + L + 1; y++) for (let x = cx - L - 1; x <= cx + L + 1; x++) {
        const dx = x - cx + 0.5, dy = y - cy + 0.5, r = Math.hypot(dx, dy); let th = Math.atan2(dy, dx); if (th < 0) th += 6.2832;
        const ring = r > L * 0.78 && r < L * 0.9; if (ring) { P(im, x, y, MB[1]); continue; }
        const nsp = n8 ? 8 : 4, step = 6.2832 / nsp; let k = Math.round(th / step), off = th - k * step; k = ((k % nsp) + nsp) % nsp;
        const len = (n8 ? (k % 2 === 0 ? L * 0.72 : L * 0.46) : L * 0.72) * (k === 6 ? 1.0 : 1), halfw = 0.5 * (1 - r / len) * (n8 && k % 2 === 1 ? 0.9 : 1.1);
        if (r < len && Math.abs(off) < halfw * 1.15 + 0.02) P(im, x, y, off > 0 ? MB[0] : MB[7 - 1]);
        else if (r < 2.5) P(im, x, y, MB[2]);
      }
      for (let y = cy - L - 1; y <= cy + L + 1; y++) for (let x = cx - L - 1; x <= cx + L + 1; x++) { const r = Math.hypot(x - cx + 0.5, y - cy + 0.5); if (r > L * 0.9 && r < L * 0.9 + 1.2) P(im, x, y, MB[4]); }
      rect(im, cx - 1, cy - 1, 2, 2, BZ[4]);
    };
    rose(16, 16, 15, 1, true);
    // lozenge field with a ring
    relief(im, (x, y) => Math.abs(sd(x - 48)) + Math.abs(sd(y - 16)) <= 13, MB, 1, { raised: false, hi: 2, lo: 1 });
    relief(im, (x, y) => { const d = Math.abs(sd(x - 48)) + Math.abs(sd(y - 16)); return d <= 8 && d >= 5; }, MB, 6, { raised: true, hi: 1, lo: 2 });
    rect(im, 47, 15, 2, 2, BZ[4]);
    // quatrefoil ring field
    relief(im, anyOf(circ(12, 48, 5), circ(20, 48, 5), circ(16, 44, 5), circ(16, 52, 5)), MB, 1, { raised: false, hi: 2, lo: 1 });
    relief(im, circ(16, 48, 2.5), MB, 6, { raised: true, hi: 1, lo: 2 });
    rose(48, 48, 10, 1, false);
    for (let k = 0; k < 64; k++) { if (k % 32 < 31) { P(im, k, 31, MB[4]); P(im, 31, k, MB[4]); } P(im, k, 0, MB[4]); P(im, 0, k, MB[4]); }
    return settle(im);
  } },

  // 17. Herringbone paving of warm brick in 12 x 4 pieces; moss grown in the joints; a few bricks replaced, a few cracked
  { k: 'herringbone_brick', title: 'Herringbone brick paving, moss in the joints', kind: 'floor', paint() {
    const im = canvas(HL, 1);
    const brick = (x, y, w, h, id) => {
      const hv = hash(id % 97, id % 13, 6), base = 3 + (hv < 0.2 ? -1 : hv > 0.75 ? 1 : 0) + (hash(id, 3, 8) < 0.06 ? 2 : 0);
      for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) P(im, x + i, y + j, idx(HL, base + (j === 0 ? 1 : 0) + (i === w - 2 ? 1 : 0) - (j === h - 2 ? 1 : 0) + ((i + j * 3 + id) % 17 === 0 ? -1 : 0)));
    };
    let id = 0;
    for (let i = -4; i < 20; i++) for (let sx = 0; sx < 64; sx += 16) { id++; brick(4 * i + sx, 4 * i, 12, 4, id); brick(4 * i + sx, 4 * i + 4, 4, 12, id + 500); }
    // moss in the joints: along runs of joint
    for (let k = 0; k < 16; k++) { const x = Math.floor(hash(k, 1, 31) * 64), y = Math.floor(hash(k, 2, 31) * 64), L = 4 + Math.floor(hash(k, 3, 31) * 6); for (let s = 0; s < L; s++) { P(im, x + s, y, idx(GR, 2)); P(im, x + s, y - 1, idx(GR, s % 3 === 0 ? 3 : 2)); } }
    return settle(im);
  } },

  // 18. Garden gravel: pale chips and rounded pebbles, a few larger stones, cushions of moss creeping over it
  { k: 'gravel_moss', title: 'Gravel path, moss cushions', kind: 'floor', paint() {
    const im = canvas(ST, 2), Mf = mkField(8, { n: 4, maxf: 3 });
    for (let gy = 0; gy < 64; gy += 4) for (let gx = 0; gx < 64; gx += 4) {
      const hh = hash(gx, gy, 22), x = gx + Math.floor(hash(gy, gx, 23) * 3), y = gy + Math.floor(hash(gx, gy, 24) * 3), w = 2 + Math.floor(hash(gx, gy, 25) * 3), h = 2 + (hash(gx, gy, 26) < 0.4 ? 1 : 0);
      const warm = hash(gx, gy, 27) < 0.4; pebble(im, x, y, w, Math.min(h, w), warm ? HL : ST, warm ? 4 : 4 + Math.floor(hash(gx, gy, 28) * 2), {});
    }
    for (const [x, y, w, h, wm] of [[10, 8, 7, 5, 0], [44, 22, 6, 5, 1], [24, 50, 8, 5, 0], [56, 56, 6, 4, 0]]) pebble(im, x, y, w, h, wm ? HL : MB, wm ? 5 : 4, {});
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const f = Mf(x, y); if (f > 0.42) { /* moss patch */ const k = f > 0.6 ? 3 : 2; if (hash(x >> 1, y >> 1, 3) < 0.9) P(im, x, y, idx(GR, k - (hash(x, y, 9) < 0.15 ? 1 : 0) + ((x + y) % 7 === 0 ? 1 : 0))); } }
    return settle(im);
  } },

  // 19. Crazy-paved flags with wide soil seams: the grass has come up through every joint and over the edges
  { k: 'flags_grass', title: 'Crazy flagstones, grass up through the seams', kind: 'floor', paint() {
    const im = canvas(EA, 2), pts = [];
    for (let gy = 0; gy < 3; gy++) for (let gx = 0; gx < 3; gx++) pts.push([gx * 21.33 + 4 + hash(gx, gy, 3) * 14, gy * 21.33 + 4 + hash(gy, gx, 4) * 14]);
    for (let k = 0; k < 4; k++) pts.push([hash(k, 1, 8) * 64, hash(k, 2, 8) * 64]);
    const cellAt = (x, y) => { let d1 = 1e9, d2 = 1e9, k1 = 0; pts.forEach((p, k) => { const d = Math.hypot(sd(x + 0.5 - p[0]), sd(y + 0.5 - p[1]) * 1.15); if (d < d1) { d2 = d1; d1 = d; k1 = k; } else if (d < d2) d2 = d; }); return [k1, d2 - d1]; };
    const gap = new Uint8Array(4096);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const [k, g] = cellAt(x, y); gap[y * 64 + x] = g < 2.6 ? 1 : 0; if (g >= 2.6) { const hv = hash(k, 5, 9); P(im, x, y, idx(ST, 3 + (hv < 0.3 ? -1 : hv > 0.7 ? 1 : 0) + (((x * 3 + y * 5) % 19 === 0) ? -1 : 0))); } }
    const G = (x, y) => gap[M(y) * 64 + M(x)];
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (!G(x, y)) { if (G(x - 1, y + 1) || G(x, y + 1)) shift(im, x, y, -1); else if (G(x + 1, y - 1) || G(x, y - 1)) shift(im, x, y, 1); }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (G(x, y) && hash(x >> 1, y >> 1, 12) < 0.4) P(im, x, y, idx(GR, 1));
    // grass: blades rise from the soil, leaning with the wind to the right, tips lit
    for (let k = 0; k < 120; k++) { const x = Math.floor(hash(k, 4, 77) * 64), y = Math.floor(hash(k, 5, 77) * 64); if (!G(x, y)) continue; const n = 2 + Math.floor(hash(k, 6, 77) * 3);
      for (let b = 0; b < n; b++) { const len = 4 + Math.floor(hash(k, b, 78) * 6), lean = hash(k, b, 79) < 0.6 ? 1 : 0, bx = x + b * 2 - n + (k % 2);
        for (let s = 0; s < len; s++) P(im, bx + (s > len / 2 && lean ? 1 : 0) + (s > len * 0.8 && lean ? 1 : 0), y - s, idx(GR, s === len - 1 ? 5 : s > len * 0.5 ? 4 : 3)); } }
    return settle(im);
  } },

  // 20. A cracked mosaic: 3 px tesserae with 1 px joints, a guilloche of two interlaced ribbons, a fault where tesserae are lost and the sand bed shows
  { k: 'cracked_mosaic', title: 'Cracked mosaic with a guilloche band', kind: 'floor', paint() {
    const im = canvas(MB, 3), cell = (cx, cy, c, bed) => rect(im, cx * 4, cy * 4, 3, 3, (i, j) => (bed ? idx(EA, 3 + ((i + j) % 2 ? 1 : 0)) : idx(c[0], c[1] + (j === 0 ? 1 : 0) - (j === 2 ? 1 : 0))));
    for (let cy = 0; cy < 16; cy++) for (let cx = 0; cx < 16; cx++) {
      let col = [MB, 6 + (hash(cx, cy, 3) < 0.2 ? -1 : 0)];
      const y1 = 8 + 2.6 * Math.sin((cx / 8) * 6.2832), y2 = 8 + 2.6 * Math.sin((cx / 8) * 6.2832 + 3.1416), t1 = Math.abs(cy - y1) < 1.45, t2 = Math.abs(cy - y2) < 1.45;
      if (cy >= 4 && cy <= 11) { if (t1 && t2) col = (((cx + 2) >> 2) % 2 ? [MB, 1] : [BZ, 4]); else if (t1) col = [MB, 1]; else if (t2) col = [BZ, 3]; else col = [MB, 5]; }
      if (cy === 3 || cy === 12) col = [MB, 2];
      if (cy === 2 || cy === 13) col = [MB, 7];
      if (cy === 0 || cy === 15) col = (cx % 4 < 2) ? [MB, 4] : [MB, 7];
      cell(cx, cy, col, false);
    }
    // the fault, tesserae lost along it; and a loose patch
    const lost = new Set(); let fx = 5; for (let cy = 0; cy < 16; cy++) { if (cy % 2 === 1) fx += hash(cy, 4, 5) < 0.5 ? -1 : 1; fx = ((fx % 16) + 16) % 16; lost.add(fx + ',' + cy); if (hash(cy, 7, 5) < 0.5) lost.add(((fx + 1) % 16) + ',' + cy); }
    for (const [cx, cy] of [[11, 4], [12, 4], [11, 5], [13, 10], [12, 10], [13, 11], [2, 10], [3, 10], [9, 7], [9, 6]]) lost.add(cx + ',' + cy);
    for (const k of lost) { const [cx, cy] = k.split(',').map(Number); cell(cx, cy, null, true); }
    return settle(im);
  } },

  // 21. Wet garden slabs: big dark marble slabs under a skin of rain, puddles that hold the night sky
  { k: 'wet_slabs', title: 'Wet slabs, puddles holding the sky', kind: 'floor', paint() {
    const rows = [[32, [40, 24], 0], [32, [24, 40], 14]];
    const { im } = masonry(rows, ST, { base: 3, joint: 0, top: 1, east: 1, foot: 1, seed: 9, vary: (x, y, h) => (h < 0.4 ? 0 : 1) });
    const Wf = mkField(5, { n: 4, maxf: 3 }), Pf = mkField(13, { n: 3, maxf: 2, }), Rf = mkField(12, { n: 3, maxf: 3 });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const f = Wf(x * 0.6, y * 1.2); if (f > 0.45 && Gt(im, x, y) !== ST[0]) shift(im, x, y, -1); }
    const pool = (x, y) => Pf(x * 0.9, y * 1.7 + 6) > 0.36 + 0.05 * Math.sin(x * 0.8);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (pool(x, y)) {
      const band = Math.floor((y + Rf(x, y) * 3) / 3);
      let t = 5 + (band % 4 === 0 ? 1 : 0); if (Rf(x * 0.5, y * 2) > 0.5) t = 7; P(im, x, y, idx(SK, t - (!pool(x - 1, y) ? 1 : 0)));
    }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (pool(x, y)) { if (!pool(x, y - 1) || !pool(x + 1, y)) P(im, x, y, MB[5]); else if (!pool(x, y + 1) || !pool(x - 1, y)) P(im, x, y, ST[1]); }
    // ripple rings in the pools
    for (const [cx, cy, r] of [[24, 20, 3], [52, 44, 3.5], [10, 52, 2.6]]) for (let a = 0; a < 6.2832; a += 0.16) { const x = Math.round(cx + Math.cos(a) * r * 1.7), y = Math.round(cy + Math.sin(a) * r * 0.6); if (pool(x, y) && pool(x + 1, y)) P(im, x, y, SK[7]); }
    return settle(im);
  } },

  // 22. Rose petals fallen on diagonal-laid pale flags: a drift of red, rose and white petals, thicker along the wind
  { k: 'petals_hex_flags', title: 'Rose petals drifted on hexagonal flags', kind: 'floor', paint() {
    const im = canvas(MB, 3);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      let best = 99, second = 99, bi = 0; for (let cy = -1; cy < 5; cy++) for (let cx = -1; cx < 5; cx++) { const px = cx * 32 + ((cy & 1) ? 16 : 0), py = cy * 16; const d = Math.abs(x - px) + Math.abs(y - py) * 2; if (d < best) { second = best; best = d; bi = (((cx % 2) + 2) % 2) * 7 + (((cy % 4) + 4) % 4) * 13; } else if (d < second) second = d; }
      const hv = hash(bi, 1, 14), base = 5 + (hv < 0.3 ? -1 : hv > 0.78 ? 1 : 0); let t = base; if (second - best < 2) t = 2; else if (second - best < 4) t = base + ((y - 0) % 2 === 0 ? 0 : 0) - 0;
      P(im, x, y, idx(MB, t + (second - best < 3.4 && second - best >= 2 ? 0 : 0)));
    }
    // lit edge: pixels whose upper-right neighbour is a joint
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (Gt(im, x, y) !== MB[2] && (Gt(im, x + 1, y - 1) === MB[2] || Gt(im, x, y - 1) === MB[2])) shift(im, x, y, 1);
    const D = mkField(14, { n: 3, maxf: 2, dir: 0.3 });
    const petal = (x, y, k) => { const col = k % 5; const R = col === 3 ? [MB, 7] : col === 4 ? [GUT, 3] : [CP, 4]; const shape = [['xxx', '.xx'], ['xx.', 'xxx'], ['xxxx'], ['.xx', 'xxx', 'xx.'], ['x.', 'xx', 'xx']][Math.floor(hash(k, 3, 3) * 5)];
      shape.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'x') P(im, x + i, y + j, idx(R[0], R[1] + (j === 0 && col < 3 ? 1 : 0) - (col < 3 && i === 0 && j === shape.length - 1 ? 1 : 0))); }); };
    for (let k = 0; k < 130; k++) { const x = Math.floor(hash(k, 1, 80) * 64), y = Math.floor(hash(k, 2, 80) * 64); if (D(x, y) < -0.25 + hash(k, 4, 4) * 0.6) continue; petal(x, y, k); }
    return settle(im);
  } },
];
