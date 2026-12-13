// The Keep's surfaces, part B: eight floors (laid out as the pavement itself; every one wraps both ways).
import { Img, hash, idx, E, HL, ST, DP, WD, IR, CP, GD, MB, GR, BN, RU, WX, M, P, Gt, rect, canvas, shift, box, streaks, rv, dome, poly, line, glyph, masonry, coursePlan, wear, sd, inlay, vein, clump } from './_surfaces_kit.mjs';

export const FLOORS = [
  // 1. Rose marble and black marble in 16 px squares, each tile veined its own way, a dark joint, a lit arris
  { k: 'marble_checker', title: 'Checked rose and black marble', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
      const x0 = tx * 16, y0 = ty * 16, rose = (tx + ty) % 2 === 0, R = rose ? HL : IR, b = rose ? 4 : 2, s = tx * 5 + ty * 11;
      rect(im, x0, y0, 16, 16, (i, j) => { let t = b; if (j === 0) t += 1; else if (j === 14) t -= 1; if (i === 14) t += 1; else if (i === 0) t -= 0; return idx(R, t); });
      rect(im, x0 + 15, y0, 1, 16, R[rose ? 1 : 0]); rect(im, x0, y0 + 15, 16, 1, R[rose ? 1 : 0]);
      // veins: one long, begun on the tile's own edge, a step off the stone's own tone
      const hv = hash(tx, ty, 6) < 0.5; vein(im, x0 + (hv ? 1 : 3 + Math.floor(hash(tx, ty, 7) * 9)), y0 + (hv ? 2 + Math.floor(hash(tx, ty, 8) * 9) : 1), 12, s, rose ? HL[5] : IR[3], hv ? 1 : 2);
      if (hash(tx, ty, 9) < 0.4) vein(im, x0 + 8 + Math.floor(hash(tx, ty, 10) * 5), y0 + 12, 6, s + 3, rose ? HL[3] : IR[1], -3);
      if (hash(tx, ty, 11) < 0.6) rect(im, x0 + 10, y0 + 2, 3, 1, idx(R, b + 2));
    }
    // a chipped corner or two
    for (const [x, y] of [[48, 16], [16, 48]]) { rect(im, x + 12, y, 3, 1, HL[1]); rect(im, x + 13, y + 1, 2, 1, HL[1]); P(im, x + 14, y + 2, HL[1]); }
    return im;
  } },

  // 2. A red runner down a boarded hall: oak boards each side, the runner with a gold border and a diamond diaper, worn thin in two places
  { k: 'runner_boards', title: 'Red runner on oak boards', kind: 'floor', paint() {
    const im = new Img(64, 64);
    const board = (y0, h, seed) => { let x = Math.floor(hash(seed, 1, 5) * 30); const ends = []; while (ends.length < 3) { ends.push(x % 64); x += 24 + Math.floor(hash(ends.length, seed, 6) * 26); }
      for (let j = 0; j < h; j++) for (let i = 0; i < 64; i++) { P(im, i, y0 + j, idx(WD, j === 0 ? 4 : j === h - 1 ? 1 : 3)); }
      for (const e of ends) { for (let j = 0; j < h; j++) P(im, e, y0 + j, WD[0]); P(im, e + 2, y0 + 2, IR[4]); P(im, e + 3, y0 + 2, IR[3]); P(im, e + 2, y0 + h - 3, IR[4]); P(im, e + 3, y0 + h - 3, IR[3]); }
      streaks(im, 0, y0 + 1, 64, h - 2, WD, 3, seed, 4, { len: [8, 18], dt: [-1, 1] }); };
    // boards: rows of 7 (6 and a joint), stepping through the sixty-four
    for (let k = 0; k < 2; k++) { board(k * 7, 7, 10 + k); board(50 + k * 7, 7, 20 + k); }
    // the runner: 14..49
    for (let y = 14; y < 50; y++) for (let x = 0; x < 64; x++) {
      const j = y - 14, e = Math.min(j, 35 - j); let c;
      if (e < 2) c = j < 2 ? GD[3] : GD[1]; else if (e === 2) c = IR[1]; else if (e < 6) c = CP[e === 3 ? 1 : 2]; else if (e === 6) c = GD[1]; else c = CP[2];
      if (e > 6) { const u = (x + 8) % 16, v = (y - 32 + 0), du = Math.abs(u - 8), dv = Math.abs(v % 16 - 8 + (Math.floor(v / 16) % 2 ? 0 : 0)); const dia = du + Math.abs(((y - 14 + 4) % 16) - 8); if (dia === 6) c = CP[3]; else if (dia === 7) c = CP[1]; else if (dia < 2) c = GD[2]; else if (dia < 5) c = CP[2]; }
      P(im, x, y, c);
    }
    // the shadow the runner's own edge throws on the boards below it, and its lit lip above
    rect(im, 0, 50, 64, 1, WD[0]); rect(im, 0, 13, 64, 1, WD[0]);
    // worn thin: two threadbare patches where the pile has gone and the weft shows
    for (const [x, y] of [[14, 24], [44, 33]]) for (let j = 0; j < 5; j++) for (let i = 0; i < 12 - Math.abs(j - 2) * 3; i++) P(im, x + i + (j % 2), y + j, (i + j) % 3 === 0 ? CP[1] : CP[3]);
    return im;
  } },

  // 3. Lozenge parquet: diamonds of two oaks set on the diagonal, each laid in strips parallel to its edges, alternately across and along
  { k: 'lozenge_parquet', title: 'Oak lozenge parquet', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const u = ((x + y) % 64 + 64) % 64, v = ((x - y) % 64 + 64) % 64, iu = Math.floor(u / 16), iv = Math.floor(v / 16), lu = u % 16, lv = v % 16, par = (iu + iv) % 2;
      const along = par ? lu : lv, strip = Math.floor(along / 4), ls = along % 4, other = par ? lv : lu;
      let t = par ? 4 : 2; t += (strip % 2 ? -1 : 0);
      if (lu === 0 || lv === 0) t -= 2;                       // the border of the lozenge, set a step down
      else if (ls === 3 && strip < 3) t -= 1;                  // the joint between two strips
      else if (ls === 0 && !(lu === 1 || lv === 1)) t += 1;    // the lit arris of the strip towards the light
      if (lu === 15 || lv === 15) t -= 0;
      P(im, x, y, idx(WD, t));
    }
    // polish: a few long glints along the strips
    for (const [x, y] of [[10, 5], [41, 12], [26, 40], [55, 51], [6, 34]]) { for (let k = 0; k < 4; k++) { P(im, x + k, y + k, WD[5]); } }
    return im;
  } },

  // 4. Flagstones strewn with straw: flags laid in courses, straw gathered in the joints and the corners, a damp stain, boot-scuffed
  { k: 'flags_straw', title: 'Flagstones under straw', kind: 'floor', paint() {
    const rows = [[22, [26, 38], 5], [21, [19, 24, 21], 30], [21, [40, 24], 12]];
    const { im, blocks } = masonry(rows, HL, { base: 4, joint: 1, top: 1, east: 1, foot: 1, chip: 0.3, seed: 31, vary: (x, y, h) => (h < 0.2 ? -1 : h > 0.8 ? 1 : 0) });
    wear(im, blocks, { share: 0.7, seed: 6 });
    const heaps = [[12, 22, 0.15, 5], [32, 5, -0.2, 5], [50, 26, 0.35, 6], [18, 48, -0.1, 5], [46, 54, 0.1, 5], [58, 9, 0.5, 4], [6, 58, -0.3, 4]];
    heaps.forEach(([hx, hy, a, n], hi) => { clump(im, hx, hy, a, n, 9, [GD[2], GD[1], GD[2], WX[0]], 40 + hi); clump(im, hx + 4, hy + 3, a + 0.5, 3, 7, [GD[1], GD[2]], 60 + hi); });
    return im;
  } },

  // 5. Heraldic encaustic tiles, 16 px: the bell on oxblood, a gold chevron on black, a green cross on cream, a lozenge on rose
  { k: 'heraldic_tile', title: 'Glazed heraldic tiles', kind: 'floor', paint() {
    const im = new Img(64, 64);
    const plan = ['ABAB', 'CDCD', 'BABA', 'DCDC'];
    const kinds = { A: [CP, 1], B: [IR, 1], C: [HL, 5], D: [GR, 2] };
    for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
      const x0 = tx * 16, y0 = ty * 16, k = plan[ty][tx], [R, b] = kinds[k];
      rect(im, x0, y0, 16, 16, (i, j) => { let t = b; if (j === 0) t += 1; else if (j === 14) t -= 1; if (i === 14) t += 1; return idx(R, t); });
      rect(im, x0 + 15, y0, 1, 16, DP[0]); rect(im, x0, y0 + 15, 16, 1, DP[0]);
      rect(im, x0 + 1, y0 + 1, 13, 1, idx(R, b + 2)); rect(im, x0 + 13, y0 + 2, 1, 12, idx(R, b + 1));
      const cx = x0 + 7;
      if (k === 'A') glyph(im, cx - 3, y0 + 3, '...gg...|..gGGg..|..gGGg..|.gGGGGg.|.gGGGGg.|gGGGGGGg|gggggggg|...gg...', { g: GD[2], G: GD[3] });
      if (k === 'B') for (let q = 0; q < 6; q++) { rect(im, cx - 5 + q, y0 + 4 + q, 2, 1, GD[2]); rect(im, cx + 5 - q, y0 + 4 + q, 2, 1, GD[1]); rect(im, cx - 5 + q, y0 + 5 + q, 2, 1, GD[1]); rect(im, cx + 5 - q, y0 + 5 + q, 2, 1, GD[2]); }
      if (k === 'C') { for (let q = 0; q < 6; q++) { P(im, cx - q, y0 + 3 + q, CP[2]); P(im, cx + 1 + q, y0 + 3 + q, CP[3]); P(im, cx - q, y0 + 9 - q + 2, CP[2]); P(im, cx + 1 + q, y0 + 9 - q + 2, CP[3]); } rect(im, cx - 1, y0 + 6, 3, 3, CP[3]); P(im, cx, y0 + 6, CP[4]); }
      if (k === 'D') { rect(im, cx - 1, y0 + 3, 3, 9, BN[2]); rect(im, cx - 4, y0 + 6, 9, 3, BN[2]); rect(im, cx + 1, y0 + 3, 1, 9, BN[3]); rect(im, cx - 4, y0 + 6, 9, 1, BN[3]); rect(im, cx - 1, y0 + 8, 3, 1, BN[1]); for (const [dx, dy] of [[-4, 3], [4, 3], [-4, 11], [4, 11]]) { P(im, cx + dx, y0 + dy, GD[2]); P(im, cx + dx + 1, y0 + dy, GD[3]); } }
      if (hash(tx, ty, 77) < 0.28) { rect(im, x0 + 11, y0, 3, 1, DP[1]); rect(im, x0 + 12, y0 + 1, 2, 1, DP[1]); }
    }
    return im;
  } },

  // 6. Black marble with gold inlay: a square, its inscribed diamond, the square within that, a roundel at the heart, a lozenge in each corner
  { k: 'gold_inlay', title: 'Black marble with gold inlay', kind: 'floor', paint() {
    const im = canvas(IR, 1);
    // the stone: long, quiet bands of cloud, a few fine veins, a polish glint
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = Math.sin(((x + 3 * y) / 64) * 6.2832 + 1) + Math.sin(((2 * x - y) / 64) * 6.2832 + 3) * 0.8; if (n > 1.15) P(im, x, y, IR[2]); }
    for (const [x, y, s] of [[5, 9, 1], [38, 40, 2], [20, 58, 3]]) vein(im, x, y, 16, s, IR[3], 1);
    for (const [x, y] of [[14, 20], [46, 11], [30, 50], [58, 36]]) for (let k = 0; k < 5; k++) P(im, x + k, y - k, IR[4]);
    const mask = (x, y) => {
      const u = ((x + 0.5 + 32) % 64 + 64) % 64 - 32, v = ((y + 0.5 + 32) % 64 + 64) % 64 - 32, m = Math.max(Math.abs(u), Math.abs(v)), d = Math.abs(u) + Math.abs(v), r = Math.hypot(u, v);
      if (m >= 28.6 && m < 30.4) return true;
      if (d >= 29.4 && d < 31.4) return true;
      if (r >= 13.2 && r < 14.8) return true;
      if (r < 4.2) return true;
      if (Math.abs(Math.abs(u) - 22) + Math.abs(Math.abs(v) - 22) < 3.3) return true;
      if (r > 5.5 && r < 12.5 && Math.min(Math.abs(u), Math.abs(v)) < 0.9 + (r - 5.5) * 0.18) return true;
      return false;
    };
    inlay(im, mask, GD, { hi: 2, mid: 1, lo: 0 });
    // the dark cut the inlay sits in, on its shadow side
    const cut = []; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (!mask(x, y) && (mask(x + 1, y) || mask(x - 1, y) || mask(x, y + 1) || mask(x, y - 1) || mask(x + 2, y) && !mask(x - 1, y) || mask(x, y + 2) && !mask(x, y - 1) || mask(x + 1, y + 1) && !mask(x - 1, y - 1))) cut.push([x, y]);
    for (const [x, y] of cut) P(im, x, y, IR[0]);
    return im;
  } },

  // 7. Worn slabs: big cold flags, each dished where a thousand boots have crossed it, a hair-crack, a chipped corner, dust in the joints
  { k: 'worn_slabs', title: 'Worn slabs, dished by traffic', kind: 'floor', paint() {
    const rows = [[32, [38, 26], 4], [32, [24, 40], 20]];
    const { im, blocks } = masonry(rows, ST, { base: 4, joint: 1, top: 1, east: 1, foot: 1, chip: 0.5, seed: 52, vary: (x, y, h) => (h < 0.3 ? -1 : h > 0.75 ? 1 : 0) });
    // the path the boots have worn: a polished band across the hall, its edges hard, a second narrower band in its middle
    for (let x = 0; x < 64; x++) { const yc = 34; for (let y = yc - 8; y <= yc + 8; y++) { shift(im, x, y, 1); if (Math.abs(y - yc) < 3) shift(im, x, y, 1); } }
    wear(im, blocks, { share: 0.6, seed: 9 });
    // hair-cracks
    vein(im, 8, 6, 14, 3, ST[1], 3); vein(im, 52, 40, 12, 4, ST[1], 5);
    return im;
  } },

  // 8. Boards under rushes: vertical oak boards, rushes strewn over them in loose heaps, a gnawed bone, grease and dust
  { k: 'rush_boards', title: 'Rush-strewn boards', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let b = 0; b < 8; b++) { const x0 = b * 8; let y = Math.floor(hash(b, 1, 8) * 30); const ends = [];
      while (ends.length < 3) { ends.push(y % 64); y += 20 + Math.floor(hash(ends.length, b, 9) * 22); }
      for (let j = 0; j < 64; j++) for (let i = 0; i < 8; i++) P(im, x0 + i, j, idx(WD, 3 + (i === 7 ? 1 : 0) - (i === 0 ? 1 : 0) + (hash(b, 3, 7) < 0.3 ? -1 : 0) + (hash(b, 4, 7) > 0.8 ? 1 : 0)));
      for (const e of ends) { for (let i = 0; i < 8; i++) P(im, x0 + i, e, WD[0]); for (let i = 0; i < 8; i++) P(im, x0 + i, e + 1, idx(WD, 3)); rect(im, x0 + 3, e + 3, 2, 2, IR[3]); P(im, x0 + 4, e + 3, IR[4]); }
      streaks(im, x0 + 1, 0, 6, 64, WD, 3, 60 + b, 3, { v: true, len: [8, 20], dt: [-1, 1] }); }
    const heaps = [[12, 14, 0.3, 5], [40, 8, -0.4, 5], [26, 36, 0.1, 6], [54, 30, 0.6, 5], [8, 52, -0.2, 4], [42, 55, 0.2, 5]];
    heaps.forEach(([hx, hy, a, n], hi) => { clump(im, hx, hy, a, n, 11, [GR[3], GR[2], GD[1], GR[3]], 70 + hi); });
    // a gnawed bone among them, and a splash of grease
    glyph(im, 31, 24, 'BB.....BB|BbbbbbbbB|BB.....BB', { B: BN[2], b: BN[1] });
    glyph(im, 18, 41, 'xxxx|xxxxx|.xxxx', { x: WD[1] });
    return im;
  } },
];
