// Bellmourn surfaces, part A: four timber-and-plaster walls.
//  tf_brace_panels (256) | nog_herringbone (128) | peeling_render (128) | weatherboard_whitewash (128)
import { mkI, P, G, rect, field, idx, hash, lift, beam, plaster, runs, split, HA, WO, EAR, DE, ST2, BK } from './_surfaces_kit.mjs';

export const PART_A = [
  // 1. oak frame in bays of 16 to 24 px, three storeys' worth of rails, diagonal braces in some bays, lime panels broken by weather, a patch of bare nogging at a foot
  { k: 'tf_brace_panels', title: 'Oak frame and lime panels, diagonal braces', kind: 'wall', paint() {
    const S = 256, im = mkI(S, HA, 4), F = field(31, S, 9, 7), bays = runs(S, [20, 24, 24, 28], 11), rows = split(S, 6), RH = 4, PW = 4;
    const xs = []; let ax = 0; for (const w of bays) { xs.push(ax); ax += w; }
    for (let r = 0; r < 6; r++) {
      const y0 = rows[r] + RH, y1 = rows[r + 1];
      bays.forEach((w, b) => {
        const x0 = xs[b] + PW, pw = w - PW, ph = y1 - y0;
        plaster(im, x0, y0, pw, ph, { F, b: 5.5 });
        const h = hash(b, r, 5);
        if (h < 0.3) { const flip = hash(b, r, 6) < 0.5; // brace: a 3 px oak strut, lit on its upper-right edge
          for (let j = 0; j < ph; j++) for (let i = 0; i < pw; i++) {
            const dx = flip ? i : pw - 1 - i, ln = (ph - 1 - j) * pw / ph, d = dx - ln; // distance across the strut in x
            if (Math.abs(d) < 2.2) { const edge = (flip ? d : -d) > 0.9 ? 0.9 : (flip ? d : -d) < -0.9 ? -1 : 0; P(im, x0 + i, y0 + j, idx(WO, 2 + edge + (hash(i >> 2, j >> 2, 3) < 0.2 ? -0.6 : 0))); }
          } }
        else if (h > 0.9) { // the lime has fallen: bare brick nogging in the foot of the panel
          for (let j = ph - 11; j < ph; j++) for (let i = 0; i < pw; i++) { const edge = j === ph - 11 ? 0 : 1, wob = Math.round(Math.sin(i * 0.7 + b) * 1); if (j + wob < ph - 11) continue; const jx = (i + ((j >> 2) % 2) * 5) % 10 === 0 || j % 4 === 0; P(im, x0 + i, y0 + j, jx ? idx(HA, 3.4) : idx(EAR, 4.6 - (j > ph - 5 ? 0.6 : 0) + (hash(i / 5 | 0, j >> 2, 2) < 0.3 ? -0.8 : 0))); }
        }
      });
      beam(im, 0, rows[r], S, RH, { seed: 3 + r, b: 2.2 });
      // posts
      bays.forEach((w, b) => { beam(im, xs[b], rows[r], PW, rows[r + 1] - rows[r], { vert: true, seed: 40 + b * 3 + r, b: 2.2 }); });
      // pegs in each post where it meets a rail
      bays.forEach((w, b) => { P(im, xs[b] + 1, rows[r] + 1, WO[1]); P(im, xs[b] + 2, rows[r] + 2, WO[4]); });
    }
    return im;
  } },
  // 2. brick nogging laid in herringbone between oak studs (chevron courses), pale lime joints
  { k: 'nog_herringbone', title: 'Herringbone brick nogging between oak studs', kind: 'wall', paint() {
    const S = 128, im = mkI(S, HA, 5), BW = 32, RH = 64;
    for (let py = 0; py < 2; py++) for (let px = 0; px < 4; px++) {
      const x0 = px * BW + 4, y0 = py * RH + 4, w = BW - 4, h = RH - 4;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const c = (i / 8) | 0, a = i % 8, dir = (c + px) % 2 ? -1 : 1, u = dir > 0 ? a : 7 - a, s = (u + j) % 5, k = Math.floor((u + j) / 5), p = u - j + 40 + k * 5;
        let t; const mortar = s === 0 || (p % 14) < 1;
        if (mortar) t = idx(HA, 6 - (j < 2 ? 1.5 : 0)); else { const hb = hash(k + c * 7, Math.floor(p / 14), 9 + px * 3 + py); t = idx(EAR, 4.6 + (hb < 0.25 ? -1.2 : hb > 0.8 ? 0.8 : 0) + (s === 1 ? 0.5 : s === 3 ? -0.4 : 0) - (j < 2 ? 1 : 0)); }
        P(im, x0 + i, y0 + j, t);
      }
      for (let i = 0; i < w; i++) { lift(im, x0 + i, y0, -1); lift(im, x0 + i, y0 + 1, -1); }
    }
    for (let py = 0; py < 2; py++) { beam(im, 0, py * RH, S, 4, { seed: 5 + py }); }
    for (let px = 0; px < 4; px++) { beam(im, px * BW, 0, 4, S, { vert: true, seed: 17 + px }); P(im, px * BW + 1, 1, WO[1]); P(im, px * BW + 1, RH + 1, WO[1]); }
    return im;
  } },
  // 3. old lime render on brick: whole sheets of it standing, large hard-edged holes where it has let go, the brick courses showing, wet streaks down from the holes
  { k: 'peeling_render', title: 'Peeling lime render over brick', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EAR, 3), F = field(41, S, 5, 3), F2 = field(43, S, 6, 3), M = field(47, S, 6, 4);
    const render = (x, y) => F(x, y) + F2(x, y) * 0.35 > -0.35;
    // brick underneath: 8 px courses, 14 wide, running bond
    for (let j = 0; j < 16; j++) { let x = (j % 2) * 7, n = 0; while (x < S + 7) { const w = 14, hh = hash(n, j, 61);
      for (let jj = 0; jj < 8; jj++) for (let ii = 0; ii < w; ii++) { const mortar = jj === 7 || ii === w - 1; P(im, x + ii, j * 8 + jj, mortar ? idx(HA, 2.2) : idx(EAR, 3.6 + (hh < 0.2 ? -0.8 : hh > 0.8 ? 0.8 : 0) + (jj === 0 ? 0.6 : 0))); }
      x += w; n++; } }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      if (!render(x, y)) { if (render(x, y - 1) || render(x, y - 2)) lift(im, x, y, -1.4); continue; }
      const m = M(x, y); let t = 5.4 + (m > 0.4 ? 0.9 : m < -0.35 ? -0.9 : 0);
      const e = !render(x + 1, y) || !render(x, y - 1), w = !render(x - 1, y) || !render(x, y + 1);
      if (e) t += 1.1; else if (w) t -= 1.7; P(im, x, y, idx(HA, t));
    }
    // rain stain streaks under the holes: a darker band of render running down
    for (let x = 0; x < S; x += 1) for (let y = 0; y < S; y++) { if (render(x, y) && !render(x, y - 1) && hash(x >> 3, y >> 3, 3) < 0.7) { const len = 6 + Math.floor(hash(x >> 2, y, 8) * 10); for (let k = 1; k < len; k++) { if (!render(x, y + k)) break; lift(im, x, y + k, -1); } } }
    return im;
  } },
  // 4. whitewashed wall with a belt of tarred weatherboards (lapped boards, the lower edge of each dark and shadowed)
  { k: 'weatherboard_whitewash', title: 'Whitewash and a tarred weatherboard belt', kind: 'wall', paint() {
    const S = 128, im = mkI(S, HA, 6), F = field(53, S, 8, 6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y); P(im, x, y, idx(HA, 6 + (f > 0.55 ? 0.8 : f < -0.55 ? -0.9 : 0))); }
    // brush runs: long pale strokes
    for (let k = 0; k < 14; k++) { const y = Math.floor(hash(k, 1, 7) * S), x = Math.floor(hash(k, 2, 7) * S), l = 14 + Math.floor(hash(k, 3, 7) * 22); for (let i = 0; i < l; i++) lift(im, x + i, y, 0.9); }
    const B0 = 44, NB = 6, BH = 8;
    for (let n = 0; n < NB; n++) { const y0 = B0 + n * BH;
      for (let j = 0; j < BH; j++) for (let x = 0; x < S; x++) { let t = j === 0 ? 1.4 : j < 5 ? 0.8 - (j * 0.1) : j === 5 ? 0.2 : j === 6 ? 1.2 : 0; if (j === 7) t = 0.3; if (hash(x >> 3, n * 8 + j, 6) < 0.18 && j > 0 && j < 6) t -= 0.6; P(im, x, y0 + j, idx(BK, t + 1.1)); }
      for (let x = (n % 2) * 24 + 12; x < S; x += 48) for (let j = 0; j < 6; j++) P(im, x, y0 + j, idx(BK, 0.4)); // a butt joint
      for (let x = 0; x < S; x++) P(im, x, y0 + BH, idx(HA, 3.4 - (x % 32 < 3 ? 1 : 0)));
    }
    for (let x = 0; x < S; x++) { lift(im, x, B0 + NB * BH, -1.2); lift(im, x, B0 + NB * BH + 1, -0.8); }
    for (let k = 0; k < 6; k++) { const x = 6 + k * 21 + ((k * 7) % 5), y = B0 + NB * BH + 2, l = 8 + Math.floor(hash(k, 4, 3) * 14); for (let j = 0; j < l; j++) { lift(im, x, y + j, -1); lift(im, x + 1, y + j, j < l - 4 ? -1 : 0); } } // tar-wash running down
    return im;
  } },
];
