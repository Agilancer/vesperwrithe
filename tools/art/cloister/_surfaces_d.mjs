// The Cloister's surfaces, part D: four ceilings (ribbed vault, wisteria pergola, broken coffers, painted star lozenges) and four stairs.
import { Img, hash, idx, E, Z, HP, MB, ST, HL, WD, GR, LF, VG, BZ, EA, SK, CP, GD, M, P, Gt, rect, canvas, shift, line, masonry, wear, settle, sd, mkField, iso, leaf, leaf4, relief, circ, anyOf, glyph, stem } from './_surfaces_kit.mjs';

const SC = HP.scarf, GUT = Z.gut;
const steps = (fn) => { for (let n = 0; n < 4; n++) fn(n * 16, n); };
const bellB = (im, x, y) => glyph(im, x, y, '..aab..|.aabbc.|.abbcc.|.abbcc.|aabbccd|abbbccd|dddddd.|...ee..', { a: BZ[5], b: BZ[4], c: BZ[3], d: BZ[2], e: BZ[1] });

export const PART_D = [
  // 23. A quadripartite rib vault seen from below: diagonal and transverse ribs, four webs coursed to their ribs, a bell boss at the crossing
  { k: 'ribbed_vault_bay', title: 'Ribbed marble vault bay, bell boss', kind: 'ceiling', paint() {
    const im = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const u = sd(x - 32) + 0.5, v = sd(y - 32) + 0.5, au = Math.abs(u), av = Math.abs(v);
      let t;
      const web = av > au ? (v < 0 ? 'N' : 'S') : (u < 0 ? 'W' : 'E');
      const edge = web === 'N' || web === 'S' ? 32 - av : 32 - au;   // distance in from the transverse rib
      t = web === 'E' ? 5 : web === 'N' ? 4 : web === 'W' ? 3 : 3;
      if (Math.floor(edge / 5) % 2 === 1 && edge % 5 < 1) t -= 1; else if (edge % 5 < 1 && Math.floor(edge / 5) % 2 === 0) t += 0;
      if ((web === 'N' || web === 'S') && Math.floor(edge / 5) === Math.floor((edge + 0) / 5) && edge % 5 >= 4) t -= 1;
      // course joints running across the web, staggered
      const along = web === 'N' || web === 'S' ? u : v, row = Math.floor(edge / 5);
      if (((Math.floor((along + row * 5 + 64) / 9)) * 9 - (along + row * 5 + 64)) === 0) t -= 2;
      if (edge % 5 === 4) t -= 1;
      // webs darken a little toward the crown, lighter at the springing
      P(im, x, y, idx(MB, t + (hash(Math.floor(along / 9) + row * 3, row, 3) < 0.18 ? 1 : 0)));
    }
    const rib = (cross, hw) => { const a = Math.abs(cross); if (a > hw) return null; const k = cross / hw; return k > 0.55 ? 7 : k > 0.1 ? 6 : k > -0.35 ? 5 : k > -0.8 ? 4 : 3; };
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const u = sd(x - 32) + 0.5, v = sd(y - 32) + 0.5;
      let t = null;
      const d1 = (u - v) / 1.414, d2 = (u + v) / 1.414;
      const r1 = rib(d1, 2.6), r2 = rib(-d2, 2.6);   // NW-SE rib lit on its NE side; NE-SW rib lit on its NW side
      if (Math.abs(u) > 3.2 || Math.abs(v) > 3.2 || true) { if (r1 !== null) t = r1; if (r2 !== null && (t === null || Math.abs(d2) < Math.abs(d1))) t = r2; }
      const ax = sd(x), ay = sd(y);
      const tv = rib(ax + 0.5, 3.4), th = rib(-(ay + 0.5), 3.4);
      if (tv !== null) t = tv; if (th !== null) t = th;
      if (tv !== null && th !== null) t = 5;
      if (t !== null) P(im, x, y, idx(MB, t));
    }
    // outline shadows under the ribs (to the lower left)
    // bosses: a bell at the crossing, a round rose at the springing
    for (let y = 24; y < 41; y++) for (let x = 24; x < 41; x++) { const d = Math.hypot(x - 31.5, y - 31.5); if (d < 7.5) P(im, x, y, d > 6.2 ? MB[2] : idx(MB, 6 - Math.floor(d / 3) + (x > 32 && y < 32 ? 1 : 0))); }
    bellB(im, 28, 28);
    for (let y = -4; y < 5; y++) for (let x = -4; x < 5; x++) { const d = Math.hypot(x + 0.5 - 0.5, y + 0.5 - 0.5); if (d < 4.3) P(im, x, y, idx(MB, 6 - Math.floor(d / 2) + (x > 0 && y < 0 ? 1 : 0))); }
    return im;
  } },

  // 24. A pergola seen from below: timber rafters and cross-beams, the night between them, wisteria hanging in racemes with their leaves
  { k: 'wisteria_pergola', title: 'Timber pergola hung with wisteria', kind: 'ceiling', paint() {
    const im = canvas(SK, 2);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const t = 2 + (y % 32 > 8 && y % 32 < 30 ? 1 : 0); P(im, x, y, SK[t]); }
    for (let k = 0; k < 10; k++) rect(im, Math.floor(hash(k, 1, 90) * 62), Math.floor(hash(k, 2, 90) * 60), 2, 2, SK[7 - (k % 2)]);
    // two rafters to the tile, 8 wide, and two cross-beams 8 high
    const RX = [8, 40];
    for (const rx of RX) rect(im, rx, 0, 8, 64, (i, j) => idx(WD, i === 0 ? 2 : i === 7 ? 3 : i === 6 ? 5 : 3 + ((j + rx) % 23 < 2 ? -1 : 0)));
    for (const by of [3, 35]) { rect(im, 0, by, 64, 8, (i, j) => idx(WD, j === 0 ? 5 : j === 1 ? 4 : j === 7 ? 1 : j === 6 ? 2 : 3 + ((i + by * 3) % 19 < 3 && j > 1 && j < 6 ? -1 : 0)));
      for (const rx of RX) { rect(im, rx - 1, by - 1, 10, 10, (i, j) => idx(WD, i === 0 || j === 9 ? 1 : (i === 9 || j === 0) ? 5 : 3)); rect(im, rx + 3, by + 3, 2, 2, WD[1]); } }
    // racemes: tapered hanging clusters in wisteria purples, lit on the right, long and heavy, over the timber
    const rac = (x, y, len, w) => { for (let j = 0; j < len; j++) { const ww = Math.max(2, Math.round(w * (1 - j / (len + 2)))); const wob = Math.round(1.2 * Math.sin(j * 0.45 + x)); for (let i = 0; i < ww; i++) { const tone = i >= ww - 2 && ww > 3 ? 4 : (i + (j >> 1)) % 4 === 3 ? 1 : i === 0 ? 2 : 3; P(im, x + i - (ww >> 1) + wob, y + j, SC[tone]); } if (j % 4 === 1 && ww >= 3) { P(im, x + (ww >> 1) + wob, y + j, SC[4]); P(im, x + (ww >> 1) + wob - 1, y + j, SC[4]); } } };
    for (const [x, y, len, w] of [[5, 9, 25, 6], [14, 9, 17, 5], [25, 9, 21, 6], [33, 9, 14, 4], [48, 9, 26, 7], [58, 9, 16, 5], [1, 41, 19, 5], [19, 41, 24, 7], [29, 41, 15, 5], [51, 41, 21, 6], [60, 41, 14, 4]]) rac(x, y, len, w);
    for (let k = 0; k < 34; k++) { const x = Math.floor(hash(k, 1, 91) * 64), y = (hash(k, 2, 91) < 0.5 ? 6 : 38) + Math.floor(hash(k, 3, 91) * 6); (k % 3 === 0 ? leaf4 : leaf)(im, x, y, LF, 2 + (k % 2), k % 2); }
    return settle(im);
  } },

  // 25. Coffers of white marble, a rosette in each; a few have fallen in and the night sky shows through the breach, ivy hanging in
  { k: 'broken_coffers', title: 'Marble coffers broken open to the sky', kind: 'ceiling', paint() {
    const im = canvas(MB, 5);
    for (let cy = 0; cy < 4; cy++) for (let cx = 0; cx < 4; cx++) {
      const x0 = cx * 16, y0 = cy * 16, ox = x0 + 8, oy = y0 + 8, hv = hash(cx, cy, 14), broken = hv < 0.31;
      relief(im, (x, y) => { const dx = sd(x - x0 - 2), dy = sd(y - y0 - 2); return dx >= 0 && dx < 12 && dy >= 0 && dy < 12; }, MB, 3, { raised: false, hi: 2, lo: 2, w: 2 });
      if (!broken) { relief(im, (x, y) => Math.abs(sd(x - ox)) + Math.abs(sd(y - oy)) <= 4.5, MB, 6, { raised: true, hi: 1, lo: 2 }); rect(im, ox - 1, oy - 1, 2, 2, MB[3]); }
    }
    for (const [cx, cy] of [[0, 0], [1, 2], [2, 3], [3, 1], [2, 0]]) { if (hash(cx, cy, 14) >= 0.31 && !(cx === 1 && cy === 2) && !(cx === 3 && cy === 1)) continue; }
    const holes = [[27, 19, 6.5, 5.5], [57, 46, 7, 5.5], [9, 52, 5, 5]];
    const hole = (x, y) => holes.some(([cx, cy, a, b]) => { const dx = sd(x - cx) / a, dy = sd(y - cy) / b; return dx * dx + dy * dy + 0.22 * Math.sin(x * 1.3 + y * 0.9) * 0 <= 1 + 0.18 * Math.sin(x * 1.7 + y * 2.1); });
    const sky = mkField(30, { n: 3, maxf: 2 });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (hole(x, y)) P(im, x, y, idx(SK, 5 + (sky(x, y) > 0.3 ? 1 : 0) + (y % 16 > 8 ? 1 : 0)));
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { if (hole(x, y)) continue; const near = hole(x - 1, y) || hole(x, y + 1), nearD = hole(x + 1, y) || hole(x, y - 1); if (near && !nearD) P(im, x, y, MB[7]); else if (nearD) P(im, x, y, MB[2]); }
    for (const [cx, cy, a, b] of holes) { const x = cx - 2, y = cy - b + 1; for (let k = 0; k < 11; k++) { P(im, x, y + k, LF[3]); P(im, x + 1, y + k, LF[2]); } leaf4(im, x - 4, y + 3, GR, 2); leaf(im, x + 2, y + 5, GR, 3, 1); leaf4(im, x - 4, y + 8, GR, 2); leaf(im, x + 2, y + 10, LF, 3, 1); }
    return settle(im);
  } },

  // 26. A painted star vault: white lozenge ribs, the field between them a night-blue with a glow at each heart, a gold star or crescent in each
  { k: 'star_lozenge_vault', title: 'Lozenge ribs over a painted night, gold stars', kind: 'ceiling', paint() {
    const im = canvas(SK, 3);
    const cen = [];
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { cen.push([16 + a * 32, b * 32, 0]); cen.push([a * 32, 16 + b * 32, 1]); }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { let best = 99; for (const [cx, cy] of cen) best = Math.min(best, Math.abs(sd(x - cx)) + Math.abs(sd(y - cy))); P(im, x, y, idx(SK, best < 5 ? 5 : best < 9 ? 4 : best < 13 ? 3 : 2)); }
    const STAR = '....c....|....b....|...cbc...|cbbbabbbc|.bbbaaab.|cbbbabbbc|...cbc...|....b....|....c....';
    cen.forEach(([cx, cy], i) => {
      if ((i >> 1) % 2 === 0) glyph(im, cx - 4, cy - 4, STAR, { a: GD[5], b: GD[3], c: GD[2] });
      else { for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x + 0.5, y + 0.5), d2 = Math.hypot(x + 0.5 - 2.6, y + 0.5 + 1.2); if (d < 5 && d2 >= 4.1) P(im, cx + x, cy + y, idx(GD, d < 3.2 ? 4 : 3)); } }
    });
    // ribs: diagonals x + y = 0 and x - y = 0 mod 32, 4 px wide, lit on the north-east side
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const s1 = (((x + y) % 32) + 32) % 32, s2 = (((x - y) % 32) + 32) % 32; let t = null;
      const sa = s1 < 5 ? s1 : s1 > 28 ? s1 - 32 : 9, sb = s2 < 5 ? s2 : s2 > 28 ? s2 - 32 : 9;
      if (Math.abs(sa) <= 3) t = [3, 4, 5, 6, 7, 6, 5, 4][Math.min(7, sa + 3)] ?? 5; // sa in -3..3 : across the x + y rib (its SE side is dark)
      if (Math.abs(sb) <= 3) { const v = [7, 7, 6, 5, 4, 3, 3][sb + 3]; if (t === null || true) t = Math.abs(sa) <= 3 ? 6 : v; }
      if (t !== null) P(im, x, y, idx(MB, t));
    }
    for (const [x, y] of [[0, 0], [32, 0], [0, 32], [32, 32]]) { for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (Math.hypot(i, j) < 3.5) P(im, x + i, y + j, idx(BZ, 4 - Math.floor(Math.hypot(i, j) / 1.6) + (i > 0 && j < 0 ? 1 : 0))); }
    return settle(im);
  } },
];

export const STAIRS = [
  // 27. Worn white marble treads with a bronze nosing strip riveted along every edge, verdigris at the joins, the risers panelled
  { k: 'stair_bronze_nosing', title: 'Marble steps with bronze nosing', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      const V = mkField(40 + n, { n: 3, maxf: 4, dir: 0.6 });
      for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) {
        let c;
        if (j < 5) { const dip = Math.abs(sd(x - 30 - n * 3)) < 9 ? 1 : 0; c = idx(MB, (j === 0 ? 3 : j === 1 ? 5 : j < 4 ? 6 : 7) - dip * (j > 1 ? 1 : 0)); if (iso(V, x, j * 2 + n * 9, 0.2) && j > 1) c = idx(MB, 4); }
        else if (j < 8) c = j === 5 ? BZ[5] : j === 6 ? BZ[4] : BZ[2];
        else if (j === 8) c = MB[1];
        else if (j === 15) c = MB[3];
        else { const px = (x + 8) % 32; const panel = px > 2 && px < 30 && j > 9 && j < 14; c = panel ? idx(MB, j === 10 ? 2 : j === 13 ? 5 : x % 32 === 3 ? 5 : x % 32 === 29 ? 2 : 3) : idx(MB, j === 9 ? 5 : 4); }
        P(im, x, y0 + j, c);
      }
      for (let x = 6 + n * 5; x < 64; x += 16) { P(im, x, y0 + 5, BZ[6]); P(im, x + 1, y0 + 5, BZ[5]); P(im, x, y0 + 6, BZ[3]); P(im, x + 1, y0 + 6, BZ[1]); }
      const vx = (hash(n, 3, 5) * 40 + 8) | 0; for (let s = 0; s < 9; s++) { P(im, vx + s, y0 + 6, VG[2 - (s % 3 === 2 ? 1 : 0)]); P(im, vx + s, y0 + 7, VG[1]); }
    });
    return im;
  } },

  // 28. Garden steps of rough stone: moss cushions on the nosing, a riser stained and cracked, seedlings in the cracks
  { k: 'stair_garden_moss', title: 'Mossy garden steps', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      for (let x = 0; x < 64; x++) {
        const edge = 5 + Math.round(1.4 * Math.sin((x + n * 9) * 0.55) + (hash(x >> 2, n, 21) < 0.4 ? 1 : 0));
        for (let j = 0; j < 16; j++) {
          let c; if (j < edge) c = idx(ST, j === 0 ? 3 : j === edge - 1 ? 6 : j < 3 ? 5 : 4); else if (j < edge + 1) c = ST[1]; else c = idx(ST, 3 - (j > 12 ? 1 : 0) + (((x * 3 + j * 7 + n * 11) % 31 === 0) ? -1 : 0));
          if (j === 15) c = ST[3];
          P(im, x, y0 + j, c);
        }
        const m = Math.sin((x + n * 13) * 0.35) + 0.7 * Math.sin((x + n * 5) * 0.9); if (m > 0.15) { const d = m > 1 ? 3 : 2; for (let k = 0; k < d; k++) P(im, x, y0 + edge - 1 + k, idx(GR, 2 + (k === 0 ? 1 : 0) + (m > 1.3 && k === 0 ? 1 : 0))); }
      }
      const cx = 10 + ((n * 17) % 40); for (let s = 0; s < 8; s++) { P(im, cx + (s >> 2), y0 + 8 + s, ST[1]); }
      const sx = 34 + ((n * 11) % 20); for (let s = 0; s < 5; s++) P(im, sx, y0 + 12 - s, LF[3]); leaf(im, sx - 3, y0 + 7, GR, 2, 0); leaf(im, sx + 1, y0 + 8, GR, 3, 1);
      for (let k = 0; k < 3; k++) { const wx = 4 + ((n * 23 + k * 21) % 56); for (let j = 7; j < 14 + (k % 2) * 2; j++) { shift(im, wx, y0 + j, -1); shift(im, wx + 1, y0 + j, -1); } }
    });
    return im;
  } },

  // 29. A spiral of white stone: the newel a fluted column at the right, the treads fanning to it with their joints, the outer wall at the left
  { k: 'stair_spiral_white', title: 'Spiral stair of white stone around a newel', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) {
        let c;
        if (x < 8) c = idx(MB, x === 0 ? 1 : x < 3 ? 2 : x === 7 ? 3 : 2 + (j % 8 === 7 ? -1 : 0)); // the outer wall, in shade
        else if (x < 44) { const t = x < 20 ? 0 : x < 32 ? 0 : 0; c = j < 6 ? idx(MB, (j === 0 ? 3 : j === 1 ? 5 : j < 4 ? 6 : 7) - (x < 14 ? 1 : 0) - (j === 5 ? 0 : 0)) : idx(MB, j === 6 ? 2 : j === 15 ? 3 : 4 - (x < 18 ? 1 : 0)); }
        else c = MB[1];
        P(im, x, y0 + j, c);
      }
      // the radial joints of the wedge treads: slanting toward the newel
      for (const jx of [14 + n * 3, 29 + (n % 2) * 4]) for (let j = 0; j < 6; j++) { P(im, jx + (j >> 1) + (j >> 2), y0 + j, MB[3]); }
      // the newel: a fluted drum
      for (let x = 44; x < 62; x++) { const u = (x - 44) / 17, curve = u < 0.15 ? 2 : u < 0.4 ? 4 : u < 0.7 ? 6 : u < 0.88 ? 5 : 3, fl = (x % 3 === 0 ? -1 : 0);
        for (let j = 0; j < 16; j++) { let t = curve + fl; if (j === 15) t = 3; else if (j === 14) t -= 1; else if (j === 0) t = Math.min(t, 3); P(im, x, y0 + j, idx(MB, t)); } }
      for (let j = 0; j < 16; j++) { P(im, 62, y0 + j, j === 15 || j === 0 ? MB[3] : MB[2]); P(im, 63, y0 + j, MB[1]); }
      rect(im, 42, y0 + 3, 3, 3, (i, j) => idx(MB, j === 0 ? 7 : 5));
    });
    return im;
  } },

  // 30. A flight lined with roses: briars and blooms spill over both sides of the steps, petals on the treads
  { k: 'stair_rose_flight', title: 'Stair lined with rose briars', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) {
        let c; if (j < 5) c = idx(MB, (j === 0 ? 3 : j === 1 ? 5 : j < 4 ? 6 : 7) - (((x * 5 + n * 3) % 17 === 0 && j > 1) ? 1 : 0)); else if (j === 5) c = MB[2]; else if (j === 15) c = MB[3]; else c = idx(MB, 4 - (j > 11 ? 1 : 0) - (x % 21 === 0 ? 1 : 0));
        P(im, x, y0 + j, c);
      }
      for (const side of [0, 1]) { const x0 = side ? 48 : 0, w = 16;
        for (let k = 0; k < 11; k++) { const x = x0 + Math.floor(hash(k, n + side * 5, 61) * (w - 3)), y = y0 + Math.floor(hash(k, n + side * 5, 62) * 11); (k % 3 === 0 ? leaf4 : leaf)(im, x, y, k % 2 ? LF : GR, 2 + (k % 3 === 0 ? 1 : 0), k % 2); }
        for (let s = 0; s < 14; s++) P(im, x0 + (side ? 14 - s : s), y0 + 14 - Math.floor(s * 0.6), LF[2]);
        for (const [dx, dy, red] of [[3 + side * 4, 3, 1], [9 - side * 3, 8, 1], [6, 11, 0]]) { const x = x0 + dx, y = y0 + dy, R = red ? CP : MB; rect(im, x, y, 4, 3, (i, j) => (i === 3 && j === 0) ? idx(R, red ? 3 : 6) : idx(R, red ? (j === 0 ? 5 : 4) : (j === 0 ? 7 : 6))); P(im, x + 1, y + 1, red ? CP[2] : MB[4]); P(im, x + 3, y + 2, red ? CP[2] : MB[5]); P(im, x + 3, y + 1, red ? CP[3] : MB[5]); }
      }
      for (let k = 0; k < 3; k++) { const x = 18 + Math.floor(hash(k, n, 64) * 26), y = y0 + 1 + Math.floor(hash(k, n, 65) * 3); rect(im, x, y, 3, 2, (i, j) => idx(CP, i === 2 ? 3 : j === 0 ? 5 : 4)); }
    });
    return im;
  } },
];
