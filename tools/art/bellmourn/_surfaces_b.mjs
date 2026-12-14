// Bellmourn surfaces, part B: stone and brick walls.
//  ashlar_town_wall | fieldstone_cottage | flint_chequer | forge_english_brick | cathedral_blind_arcade  (all 128)
import { mkI, P, G, rect, field, idx, hash, lift, stone, runs, split, blot, HA, WO, EAR, DE, ST2, IRN, GRS, LEF, box, disc } from './_surfaces_kit.mjs';

// ashlar-style courses: `hs` row heights, block widths drawn from `ws` per row; f(row, n, h, w) -> [R, base]
function courses(im, hs, ws, seed, pick, o = {}) {
  const S = im.w; let y = 0;
  hs.forEach((h, r) => {
    const off = Math.floor(hash(r, 3, seed) * S); let x = -off; const row = runs(S, ws, seed + r * 13, 8);
    row.forEach((w, n) => { const [R, b] = pick(r, n, hash(r, n, seed)); stone(im, x, y, w, h, R, b, { cut: o.cut ?? 1, f: o.f && ((i, j) => o.f(x + i, y + j, r, n)) }); x += w; });
    y += h;
  });
}

export const PART_B = [
  // 4. the town wall: big ashlar blocks in 10 to 11 px courses, joints dark, lichen crusting the sunny tops, rain-darkened blocks, chipped arrises
  { k: 'ashlar_town_wall', title: 'Town wall ashlar in 10 px courses, lichen', kind: 'wall', paint() {
    const S = 128, im = mkI(S, ST2, 1), hs = split(S, 12).slice(1).map((v, i, a) => v - (i ? a[i - 1] : 0)), F = field(61, S, 7, 5), L = field(67, S, 8, 6);
    courses(im, hs, [22, 28, 34, 40], 3, (r, n, h) => [ST2, 3.6 + (h < 0.2 ? -0.8 : h > 0.8 ? 0.7 : 0)], { f: (x, y) => (F(x, y) > 0.45 ? 0.6 : F(x, y) < -0.45 ? -0.7 : 0) });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const l = L(x, y); if (l > 0.5 && G(im, x, y) !== ST2[1]) { const c = G(im, x, y); if (c !== ST2[1]) P(im, x, y, idx(GRS, l > 0.7 ? 3.2 : 2.4)); } }
    // chipped arrises: a notch out of a block corner here and there (dark, 3 px)
    for (let k = 0; k < 9; k++) { const x = Math.floor(hash(k, 1, 9) * 124), y = Math.floor(hash(k, 2, 9) * 124); rect(im, x, y, 3, 2, ST2[1]); P(im, x + 3, y, ST2[2]); }
    return im;
  } },
  // 5. a cottage of field stones: round boulders of every size, dark mortar packed with small pinnings, rows that wander
  { k: 'fieldstone_cottage', title: 'Rough fieldstone with pinnings, cottage wall', kind: 'wall', paint() {
    const S = 128, im = mkI(S, HA, 1), F = field(71, S, 7, 5), hs = runs(S, [11, 13, 15, 12], 5, 9);
    let y = 0;
    hs.forEach((h, r) => { const row = runs(S, [13, 17, 21, 26], 20 + r * 7, 9);
      let x = -Math.floor(hash(r, 5, 31) * S);
      row.forEach((w, n) => { const hh = hash(r, n, 4), sh = Math.floor(hh * 3), hgt = h - sh - 1, oy = Math.floor(hash(r, n, 6) * (sh + 1)) + 1, hue = hash(r, n, 8);
        const R = hue < 0.5 ? ST2 : hue < 0.8 ? HA : EAR, b = R === ST2 ? 3.6 : R === HA ? 3.8 : 4.4;
        stone(im, x + 1, y + oy, w - 2, hgt, R, b + (hash(r, n, 12) - 0.5) * 1.2, { cut: 2, f: (i, j) => (F(x + i, y + j) > 0.4 ? 0.7 : F(x + i, y + j) < -0.4 ? -0.6 : 0) });
        // small pinnings in the gap above and below, fitted to the mortar
        if (sh > 0 && w > 14) stone(im, x + 3 + Math.floor(hh * 4), y + 1, 5, Math.max(2, oy - 1), ST2, 3);
        x += w; });
      y += h; });
    return im;
  } },
  // 6. flushwork chequer: squares of knapped flint (black glassy nodules, pale rinds) and squares of dressed limestone, 16 px, set in lime
  { k: 'flint_chequer', title: 'Flint and limestone chequer flushwork', kind: 'wall', paint() {
    const S = 128, im = mkI(S, HA, 5), Q = 16;
    for (let qy = 0; qy < S / Q; qy++) for (let qx = 0; qx < S / Q; qx++) {
      const x0 = qx * Q, y0 = qy * Q, flint = (qx + qy) % 2 === 0;
      if (flint) {
        rect(im, x0, y0, Q, Q, idx(HA, 5.2)); // lime bed
        const rows = runs(Q, [5, 5, 6], qx * 7 + qy * 3, 3); let yy = 0;
        rows.forEach((rh, r) => { const ws = runs(Q, [4, 6, 5, 7], 9 + r + qx * 11 + qy * 5, 3); let xx = 0;
          ws.forEach((w, n) => { const h2 = hash(r + qx, n + qy, 3);
            stone(im, x0 + xx, y0 + yy, w, rh, ST2, 1.7 + h2 * 0.8, { cut: 1, f: (i, j) => (j === 0 && i > 0 ? 1.4 : (i === w - 1 && j < 2 ? 1 : 0)) });
            P(im, x0 + xx + w - 2, y0 + yy + 1, ST2[5]); xx += w; }); yy += rh; });
      } else {
        for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { let t = 4.8 + (j === 0 ? 0.8 : 0) - (j >= Q - 2 ? 0.8 : 0); if (i === 0) t -= 0.6; if (i === Q - 1) t += 0.5; P(im, x0 + i, y0 + j, idx(ST2, t)); }
        // dressed face: a chiselled margin line
        for (let i = 2; i < Q - 2; i++) { P(im, x0 + i, y0 + 2, ST2[5]); P(im, x0 + i, y0 + Q - 3, ST2[4]); } for (let j = 2; j < Q - 2; j++) { P(im, x0 + 2, y0 + j, ST2[4]); P(im, x0 + Q - 3, y0 + j, ST2[6]); }
        if ((qx * 3 + qy) % 5 === 0) for (let i = 0; i < 6; i++) { P(im, x0 + 5 + i, y0 + 7, ST2[3]); } // a bedding crack
      }
      for (let i = 0; i < Q; i++) { P(im, x0 + i, y0, idx(HA, 4.4)); P(im, x0, y0 + i, idx(HA, 3.2)); }
    }
    return im;
  } },
  // 7. the smithy's wall: English bond (a course of stretchers, a course of headers), black-fired brick with blue clinker, lime joints gone to soot, iron wall-tie stars, soot cones above the hearth lines
  { k: 'forge_english_brick', title: 'Forge wall: English bond, clinker and soot', kind: 'wall', paint() {
    const S = 128, im = mkI(S, DE, 3), F = field(81, S, 6, 4);
    for (let j = 0; j < 16; j++) { const stretch = j % 2 === 0, w = stretch ? 16 : 8, off = stretch ? 0 : 4 + (j % 4 === 3 ? 8 : 0); let x = off - w;
      for (let n = 0; n < S / w + 2; n++, x += w) { const h = hash(n, j, 83), clk = hash(n, j, 87) < 0.06;
        for (let jj = 0; jj < 8; jj++) for (let ii = 0; ii < w; ii++) { const mortar = jj === 7 || ii === w - 1; let t;
          if (mortar) t = idx(EAR, 1 - (jj === 7 ? 0.4 : 0)); else if (clk) t = idx(IRN, 2 + (jj === 0 ? 1.2 : 0) + (ii === w - 2 ? 0.8 : 0) + (jj === 2 && ii > 2 && ii < w - 5 ? 0.9 : 0) - (jj === 6 ? 0.6 : 0)); else t = idx(EAR, 2.4 + (h < 0.2 ? -0.8 : h > 0.75 ? 0.6 : 0) + (jj === 0 ? 0.8 : jj === 6 ? -0.6 : 0) + (ii === w - 2 ? 0.5 : 0));
          P(im, x + ii, j * 8 + jj, t); } } }
    // fire-crazed brick: a hairline of cracks running through two courses
    for (let k = 0; k < 4; k++) { const x = 10 + k * 31, y = 8 + ((k * 37) % 70); for (let i = 0; i < 7; i++) P(im, x + (i >> 1), y + i, DE[1]); }
    // soot: a plume that rises from a low hearth line, narrow at the foot and breadth growing as it climbs, ragged edges, fading out
    for (const [cx, base, seed] of [[30, 110, 1], [100, 70, 2]]) for (let j = 0; j < 52; j++) { const w = 3 + Math.round(j * 0.22 + Math.sin(j * 0.45 + seed) * 1.6), y = base - j; for (let i = -w; i <= w; i++) { const d = Math.abs(i) / w; lift(im, cx + i + Math.round(Math.sin(j * 0.2 + seed * 3) * 2), y, j > 40 ? (d < 0.4 ? -1 : 0) : d < 0.6 ? -1 : -0.5); } }
    // wall-tie stars: a flat iron plate bolted through the wall, once per twenty bricks
    for (const [x, y] of [[56, 20], [8, 76], [88, 100], [112, 36]]) { rect(im, x - 4, y - 1, 9, 3, (i, j) => IRN[j === 0 ? 4 : 3]); rect(im, x - 1, y - 4, 3, 9, (i, j) => IRN[i === 2 ? 4 : 3]); P(im, x, y, IRN[5]); P(im, x - 4, y, IRN[2]); P(im, x + 4, y, IRN[2]); }
    return im;
  } },
  // 8. the cathedral front: ashlar, then a stage of pointed blind arches on slender shafts with capitals and bases, a dentil band over it
  { k: 'cathedral_blind_arcade', title: 'Sandstone with a pointed blind arcade', kind: 'wall', paint() {
    const S = 128, im = mkI(S, HA, 4), F = field(91, S, 6, 5);
    // ashlar: stage one (y 0..40) and stage three (y 104..128), 8 px courses
    for (const [y0, y1] of [[0, 40], [104, 128]]) for (let y = y0, r = 0; y < y1; y += 8, r++) { const row = runs(S, [20, 24, 32, 28], 15 + r * 3 + y0, 10); let x = -Math.floor(hash(r, y0, 33) * S);
      row.forEach((w, n) => { const h = hash(r + y0, n, 2); stone(im, x, y, w, 8, HA, 4.3 + (h < 0.2 ? -0.6 : h > 0.8 ? 0.6 : 0), { cut: 0, f: (i, j) => (F(x + i, y + j) > 0.45 ? 0.5 : F(x + i, y + j) < -0.45 ? -0.5 : 0) }); x += w; }); }
    // the dentil band (y 96..104): a bed of blocks, tooth and gap
    for (let j = 0; j < 8; j++) for (let x = 0; x < S; x++) { const tooth = x % 8 < 5; let t = j === 0 ? 5.6 : j < 3 ? (tooth ? 5 : 2.4) : j < 7 ? (tooth ? 4.4 : 2) : 1.6; if (tooth && x % 8 === 4 && j > 0) t += 0.7; P(im, x, 96 + j, idx(HA, t)); }
    // the arcade (y 40..96): four bays of 32, shafts at x = 0 of each bay
    const y0 = 40, AH = 56, BW = 32, IW = 28, SP = 28; // arch apex 24 above the springing
    for (let b = 0; b < 4; b++) { const bx = b * BW;
      for (let j = 0; j < AH; j++) for (let i = 0; i < IW; i++) {
        const hs = SP - j, d1 = Math.hypot(i - (IW - 0.5), Math.max(0, hs)), d2 = Math.hypot(i + 0.5, Math.max(0, hs));
        const inside = hs <= 0 || (d1 < 28 && d2 < 28); if (!inside) { P(im, bx + 4 + i, y0 + j, idx(HA, 4.5 + (j < 3 ? 0.4 : 0))); continue; }
        const m = hs <= 0 ? 99 : Math.min(28 - d1, 28 - d2); const side = Math.min(i, IW - 1 - i);
        let t; if (m < 1.3 || (hs <= 0 && (i === 0 || i === IW - 1))) t = i > IW / 2 ? 6.2 : 3.4; else if (m < 3.3 || (hs <= 0 && (i < 2 || i > IW - 3))) t = i > IW / 2 ? 5.2 : 2.6; else t = 1.7 + (i > IW - 6 ? 0 : 0) + (i < 4 ? -0.5 : 0) + (j > AH - 6 ? -0.4 : 0);
        P(im, bx + 4 + i, y0 + j, idx(HA, t));
      }
      // shaft: round, light on the right; capital (a block with a chamfer) and base (a stepped plinth)
      for (let j = 0; j < AH; j++) for (let i = 0; i < 4; i++) P(im, bx + i, y0 + j, idx(HA, [3.4, 4.6, 5.6, 6.4][i]));
      rect(im, bx - 1, y0 + SP - 3, 6, 3, (i, j) => idx(HA, j === 0 ? 6.4 : j === 1 ? 5 : 3.4)); rect(im, bx - 1, y0 + AH - 3, 6, 3, (i, j) => idx(HA, j === 0 ? 6 : j === 1 ? 4.6 : 3));
      P(im, bx - 1, y0 + SP - 3, HA[5]); }
    // dark streaks of rain under the capitals
    for (let b = 0; b < 4; b++) for (let k = 0; k < 4; k++) { const x = b * 32 + 8 + k * 6, l = 4 + Math.floor(hash(b, k, 3) * 7); for (let j = 0; j < l; j++) lift(im, x, y0 + SP + 4 + j, -1); }
    return im;
  } },
];
