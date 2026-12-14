// Barbican surfaces, part C: tarred timber, lime wash over rubble, barrack brick, winch-house beams.
//  bb_tarred_hoarding | bb_whitewash_peeling (128) | bb_brick_tallies (128) | bb_winch_timber (128)
import { P, G, idx, hash, lift, cloud, SN, DP, IR, EA, WD, BK, mkI, dressed, soot, tint, chip, rect, fit, rivet, rust, bar, board, blot } from './_surfaces_kit.mjs';

export const PART_C = [
  // 13. tarred hoarding: shiplap boards 8 high, each lapping the one under, black tar with a skin of glint along the lit upper edge, a stud and a nail every 32
  { k: 'bb_tarred_hoarding', title: 'Tarred shiplap hoarding on studs', kind: 'wall', paint() {
    const S = 64, im = mkI(S, BK, 1);
    for (let r = 0; r < 8; r++) { const y0 = r * 8, sh = Math.floor(hash(r, 1, 6) * 32);
      for (let j = 0; j < 8; j++) for (let x = 0; x < S; x++) { const g = hash(Math.floor((x + sh) / 12), r * 8 + (j >> 1), 3); let t = [4.2, 3.2, 2.4, 2, 1.8, 1.6, 1, 0][j] + (g < 0.22 ? -0.5 : 0); P(im, x, y0 + j, idx(BK, t)); }
      // the board's butt joint, and a tar glint on the lit lip
      for (let j = 1; j < 7; j++) P(im, (sh + 28) % S, y0 + j, idx(BK, 0.4));
      const gx = (sh * 3 + 9) % S; for (let i = 0; i < 6; i++) P(im, gx + i, y0 + 1, idx(WD, 1.8));
    }
    // two vertical battens 4 wide over the boards, lit on the east edge, three nails each
    for (const x0 of [10, 42]) { for (let j = 0; j < S; j++) for (let i = 0; i < 4; i++) P(im, x0 + i, j, idx(BK, [2.6, 3.4, 3.6, 4.2][i] + (hash(j >> 3, i, 7) < 0.15 ? -0.5 : 0))); for (const y of [6, 30, 54]) { P(im, x0 + 1, y, IR[2]); P(im, x0 + 2, y, IR[4]); } }
    return im;
  } },
  // 14. a guardroom wall: lime wash over squared rubble, the wash lifting in big scabs that show the stone, soot rising from the foot of each peel
  { k: 'bb_whitewash_peeling', title: 'Guardroom lime wash peeling off rubble', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SN, 2), F = cloud(61, S, 9, 7);
    // rubble beneath: three bands of squared stones
    let y = 0; for (let b = 0; b < 8; b++) { const h = b % 3 === 1 ? 20 : 14, w = fit(S, [14, 20, 12, 18, 24], b + 9); let x = -((b * 17) % 13); w.forEach((ww, n) => { dressed(im, x, y, ww, Math.min(h, S - y), SN, 2.6 + (hash(n, b, 4) - 0.5) * 0.9, { cut: 2, cutR: hash(n, b, 6) < 0.3 }); x += ww; }); y += h; if (y >= S) break; }
    // the wash: pale lime, with scabs of the underlayer left bare where the cloud field is high
    for (let y2 = 0; y2 < S; y2++) for (let x = 0; x < S; x++) {
      const f = F(x, y2);
      if (f > 0.22) continue;
      const edge = f > 0.14, ridge = hash(x >> 3, y2 >> 3, 4) < 0.22, t = (edge ? 4.4 : 5.2) + (ridge ? -0.5 : 0) + (y2 > 108 ? -1 - (y2 - 108) / 10 : 0) + (x % 40 === 0 ? -0.5 : 0);
      P(im, x, y2, idx(SN, Math.max(t, 3.8)));
    }
    // dust of soot over the wash under each peel
    for (const [x, y2] of [[24, 40], [80, 14], [100, 80]]) soot(im, x, y2, 26, 6, -1);
    return im;
  } },
  // 15. barrack brick, no plaster: dark brick 8 high in Flemish courses, burnt headers, a chalk tally of five-bar gates scratched at two heights
  { k: 'bb_brick_tallies', title: 'Barrack brick with chalked tally gates', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 0), F = cloud(67, S, 7, 5);
    for (let r = 0; r < 16; r++) { const y0 = r * 8, off = (r % 2) * 12; let x = -off, n = 0;
      while (x < S) { const head = n % 2 === 1, w = head ? 12 : 24, hh = hash(n, r, 8), b = (head ? 1.6 : 2.6) + (hh - 0.5) * 1.1 + 0.5 + (F(x, y0) > 0.45 ? 0.5 : 0);
        dressed(im, x, y0, w, 8, EA, b, { m: 0, face: 0.2 }); x += w; n++; } }
    // chalk: five-bar gates (four upright strokes and a slash), strokes 2 px apart, 8 tall, pale
    for (const [cx, cy, gates] of [[22, 22, 3], [78, 82, 2]]) for (let g = 0; g < gates; g++) { const gx = cx + (g % 2) * 15 + (g > 1 ? 4 : 0), gy = cy + Math.floor(g / 2) * 17;
      for (let k = 0; k < 4; k++) for (let j = 0; j < 8; j++) P(im, gx + k * 3 + (j > 5 ? 0 : 0), gy + j, idx(SN, 6.5 - (j > 5 ? 1.2 : 0)));
      for (let k = 0; k < 13; k++) P(im, gx + k, gy + 6 - Math.floor(k / 2.2), idx(SN, 6)); }
    soot(im, 100, 6, 30, 5, -0.9);
    return im;
  } },
  // 16. winch-house timber: black oak frame, 16 px posts and sills, panels of boarding between, iron pins with square washers at every joint
  { k: 'bb_winch_timber', title: 'Winch-house frame: heavy beams, boarding, iron pins', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BK, 1);
    // boarding in the panels: horizontal boards 8 high
    for (let r = 0; r < 16; r++) board(im, 0, r * 8, S, 8, WD, 1.5 + (hash(r, 3, 4) - 0.5) * 0.6, { seed: 70 + r, sh: r * 11 });
    // frame: posts at x 0 and 64, rails at y 0 and 64, each 16 wide; the rail lies over the posts
    for (const x0 of [0, 64]) board(im, x0, 0, 16, S, WD, 2.4, { vert: true, seed: 80 + x0, seam: false });
    for (const y0 of [0, 64]) board(im, 0, y0, S, 16, WD, 2.7, { seed: 90 + y0, sh: y0, seam: false });
    for (const x0 of [0, 64]) for (const y0 of [0, 64]) {
      // joint: washer plates and pins at the four corners of every crossing
      for (const [px, py] of [[x0 + 3, y0 + 3], [x0 + 10, y0 + 3], [x0 + 3, y0 + 10], [x0 + 10, y0 + 10]]) { rect(im, px, py, 4, 4, (i, j) => idx(IR, i === 0 || j === 3 ? 1.6 : (i === 3 || j === 0) ? 4.4 : 3)); rivet(im, px + 1, py + 1, IR, 5); }
    }
    for (const x0 of [0, 64]) for (let y = 0; y < S; y++) { lift(im, x0 + 16, y, -1.3); }
    for (const y0 of [0, 64]) for (let x = 0; x < S; x++) { lift(im, x, y0 + 16, -1.3); P(im, x, y0, idx(WD, 4)); }
    return im;
  } },
];
