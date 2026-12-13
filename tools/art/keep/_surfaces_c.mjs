// The Keep's surfaces, part C: five ceilings, seen from below.
import { Img, hash, idx, E, HL, ST, DP, WD, IR, CP, GD, SK, BN, BK, WX, M, P, Gt, rect, canvas, shift, box, streaks, rv, dome, poly, line, glyph, sd, td } from './_surfaces_kit.mjs';

const BELL = '..gg..|.gGGg.|.gGGg.|gGGGGg|gggggg|..gg..';

export const CEILINGS = [
  // 1. Coffered oak, the coffers 32 x 16, a gilt boss at every crossing; the coffers alternately carved with a lozenge and a rosette
  { k: 'coffered_bosses', title: 'Oak coffers with gilt bosses', kind: 'ceiling', paint() {
    const im = canvas(WD, 3);
    for (let cy = 0; cy < 4; cy++) for (let cx = 0; cx < 2; cx++) {
      const x0 = cx * 32, y0 = cy * 16;
      // the ribs: 4 px, north and west of each coffer; the east face of the west rib is lit, the north rib's under-edge in shade
      rect(im, x0, y0, 32, 16, (i, j) => { if (i < 4 && j >= 4) return idx(WD, i === 3 ? 3 : i === 0 ? 1 : 2); return idx(WD, j === 0 ? 4 : j === 3 ? 1 : 2); });
      // the recess
      rect(im, x0 + 4, y0 + 4, 28, 12, (i, j) => { if (j < 2 || i >= 26) return WD[0]; if (i === 0 || j === 11) return WD[3]; return WD[1]; });
      if (cy % 2 === 0) { // a lozenge cut in relief
        for (let j = -3; j <= 3; j++) for (let i = -9; i <= 9; i++) { const d = Math.abs(i) / 3 + Math.abs(j); if (d > 3.6 || d < 2.4) continue; P(im, x0 + 17 + i, y0 + 10 + j, idx(WD, i + j > 0 && j < 1 ? 3 : (i > 0 || j < 0) ? 3 : 2)); }
        rect(im, x0 + 16, y0 + 9, 3, 3, WD[2]); P(im, x0 + 17, y0 + 9, WD[3]);
      } else { // a rosette: a ring of eight petals about a button
        for (let a = 0; a < 8; a++) { const t = (a / 8) * 6.2832, X = Math.round(x0 + 17 + Math.cos(t) * 5), Y = Math.round(y0 + 10 + Math.sin(t) * 3.2); rect(im, X - 1, Y - 1, 2, 2, WD[a % 2 ? 2 : 3]); P(im, X, Y - 1, WD[4]); }
        rect(im, x0 + 16, y0 + 9, 3, 3, WD[3]); P(im, x0 + 17, y0 + 9, WD[4]);
      }
      streaks(im, x0 + 6, y0 + 6, 18, 8, WD, 1, 10 + cy * 3 + cx, 3, { len: [5, 10], dt: [-1, 1] });
    }
    // the bosses, one on each crossing
    for (let cy = 0; cy < 4; cy++) for (let cx = 0; cx < 2; cx++) { const bx = cx * 32 + 1, by = cy * 16 + 1; dome(im, bx, by, 4, GD, 1, {}); P(im, bx + 1, by - 1, GD[3]); }
    return im;
  } },

  // 2. A star vault: diagonal ribs through a bell boss, a diamond of liernes, ribs on the bay's edge; the ribs painted in oxblood and gilt stripes
  { k: 'star_vault', title: 'Star vault with painted ribs', kind: 'ceiling', paint() {
    const im = new Img(64, 64), R2 = Math.SQRT1_2;
    const info = (x, y) => {
      const u = sd(x + 0.5 - 32), v = sd(y + 0.5 - 32); let best = null;
      const cands = [
        { c: (u - v) * R2, hw: 2.6, t: (u + v) * R2, k: 0 }, { c: (u + v) * R2, hw: 2.6, t: (u - v) * R2, k: 1 },
        { c: (Math.abs(u) + Math.abs(v) - 32) * R2, hw: 2.0, t: u * v > 0 ? (u - v) * R2 : (u + v) * R2, k: 2 },
        { c: Math.abs(u) - 32, hw: 2.7, t: v, k: 3 }, { c: Math.abs(v) - 32, hw: 2.7, t: u, k: 3 },
      ];
      for (const q of cands) { const dd = Math.abs(q.c); if (dd < q.hw && (!best || dd < best.d)) best = { ...q, d: dd }; }
      return best;
    };
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const b = info(x, y), u = sd(x + 0.5 - 32), v = sd(y + 0.5 - 32);
      if (b) { const stripe = Math.floor((b.t + 200) / 6) % 2; const R = stripe ? CP : GD, base = stripe ? 2 : 1; const lit = b.k === 0 ? (b.c > 0.8 ? 1 : b.c < -0.8 ? -1 : 0) : b.k === 1 ? (b.c < -0.8 ? 1 : b.c > 0.8 ? -1 : 0) : b.k === 2 ? ((u > 0) !== (v > 0) ? (b.c > 0.6 ? 1 : b.c < -0.6 ? -1 : 0) : (b.c < -0.6 ? 1 : b.c > 0.6 ? -1 : 0)) : (b.k === 3 ? (Math.abs(u) > 30 ? (u < 0 ? 1 : -1) : (v < 0 ? 1 : -1)) * (b.d > 1.4 ? 1 : 0) : 0);
        P(im, x, y, idx(R, base + lit + (stripe ? 0 : 0))); continue; }
      // the web: plaster, a step down beside every rib, with courses of boarding breaking joint
      let near = 9; for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3], [-2, 2], [2, 2], [-2, -2], [2, -2]]) { if (info(x + dx, y + dy)) near = Math.min(near, Math.abs(dx) + Math.abs(dy)); }
      const row = Math.floor((y + (Math.abs(u) > 16 ? 3 : 0)) / 5), ly = (y + (Math.abs(u) > 16 ? 3 : 0)) % 5;
      let t = 4 - (near < 9 ? 1 : 0); if (ly === 4) t -= 1; if (hash(row, Math.floor(x / 11), 7) < 0.12) t -= 1;
      P(im, x, y, idx(HL, t));
    }
    // the bosses: a great one at the heart, a bell cut in it; a lesser at each crossing of lierne and diagonal; one at the bay's corner
    dome(im, 32, 32, 8, GD, 1, {}); dome(im, 32, 32, 5, GD, 0, {});
    glyph(im, 29, 29, BELL, { g: GD[2], G: GD[3] });
    for (const [x, y] of [[16, 16], [48, 16], [16, 48], [48, 48]]) { dome(im, x, y, 3, CP, 1, {}); }
    dome(im, 0, 0, 5, GD, 1, {});
    return im;
  } },

  // 3. Oak beams over boards painted oxblood, a gilt lozenge down each board; the beams chamfered, strapped, the boards nailed to them
  { k: 'painted_beams', title: 'Oak beams over painted boards', kind: 'ceiling', paint() {
    const im = new Img(64, 64);
    for (let b = 0; b < 8; b++) { const x0 = b * 8;
      rect(im, x0, 0, 8, 64, (i, j) => idx(CP, i === 0 ? 0 : i === 7 ? 1 : i === 6 ? 2 : 1));
      const off = (b % 2) * 8; for (let q = 0; q < 4; q++) { const cy = q * 16 + off + 4; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.abs(i) + Math.abs(j); if (d > 3) continue; P(im, x0 + 3 + i, cy + j, d === 3 ? GD[1] : d === 2 ? (i > 0 || j < 0 ? GD[2] : GD[1]) : GD[2]); } P(im, x0 + 3, cy, GD[3]); P(im, x0 + 4, cy - 1, GD[3]); rect(im, x0 + 3, cy + 5, 2, 2, CP[2]); }
    }
    for (const y0 of [8, 40]) {
      for (let x = 0; x < 64; x++) for (let j = 12; j < 16; j++) shift(im, x - 1, y0 + j, j < 14 ? -2 : -1);
      rect(im, 0, y0, 64, 12, (i, j) => idx(WD, j === 0 ? 5 : j < 3 ? 4 : j < 9 ? 3 : j < 11 ? 2 : 1));
      streaks(im, 0, y0 + 3, 64, 6, WD, 3, 40 + y0, 6, { len: [9, 20], dt: [-1, 1] });
      // dogtooth cut into the lower chamfer
      for (let x = 0; x < 64; x += 4) { P(im, x + 1, y0 + 9, WD[1]); P(im, x + 2, y0 + 9, WD[1]); P(im, x + 2, y0 + 10, WD[1]); }
      for (const hx of [16, 48]) { rect(im, hx - 3, y0, 6, 12, (i, j) => idx(IR, j === 0 ? 4 : i === 0 ? 1 : i === 5 ? 3 : j === 11 ? 0 : 2)); rv(im, hx - 1, y0 + 2, IR, { hi: 5, lo: 3, shadow: false }); rv(im, hx - 1, y0 + 7, IR, { hi: 5, lo: 3, shadow: false }); }
    }
    return im;
  } },

  // 4. Night-blue plaster, two cream mouldings crossing, a gilt fillet along each; two great stars, a crescent, a scatter of small ones
  { k: 'star_plaster', title: 'Plaster with gilt stars', kind: 'ceiling', paint() {
    const im = canvas(SK, 3);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = Math.sin(((x + y) / 64) * 6.2832 + 0.5) + Math.sin(((2 * x - y) / 64) * 6.2832 + 2) * 0.8; if (n > 1.2) P(im, x, y, SK[4]); else if (n < -1.3) P(im, x, y, SK[2]); }
    // the mouldings: cream, lit on the north and east, with a gilt fillet inside the lit edge
    rect(im, 0, 0, 64, 4, (i, j) => idx(HL, j === 0 ? 6 : j === 1 ? 5 : j === 2 ? 4 : 3)); rect(im, 0, 1, 64, 1, GD[2]);
    rect(im, 0, 0, 4, 64, (i, j) => idx(HL, i === 3 ? 6 : i === 2 ? 5 : i === 1 ? 4 : 3)); rect(im, 3, 4, 1, 60, GD[2]);
    rect(im, 0, 0, 4, 4, HL[5]);
    const star = (sx, sy, Rr) => { for (let j = -Rr; j <= Rr; j++) for (let i = -Rr; i <= Rr; i++) { const l1 = Math.abs(i) + Math.abs(j), li = Math.max(Math.abs(i), Math.abs(j)); if (l1 <= Rr || li <= Math.round(Rr * 0.7)) P(im, sx + i, sy + j, (i > 0 && j <= 0) || (i - j > Rr * 0.8) ? GD[3] : (i < 0 && j > 0) ? GD[1] : GD[2]); } P(im, sx + 1, sy - 1, GD[4]); };
    star(22, 24, 9); star(48, 46, 7);
    const small = (X, Y, r) => { for (let k = -r; k <= r; k++) { P(im, X + k, Y, k > 0 ? GD[3] : GD[2]); P(im, X, Y + k, k < 0 ? GD[3] : GD[2]); } P(im, X, Y, GD[4]); };
    for (const [X, Y, r] of [[9, 12, 2], [38, 10, 3], [55, 22, 2], [8, 44, 3], [34, 40, 2], [20, 54, 2], [58, 58, 3], [44, 28, 2], [30, 11, 1], [12, 30, 1], [50, 8, 1], [28, 56, 1], [62, 40, 1]]) small(X, Y, r);
    for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const d = Math.hypot(x + 0.5, y + 0.5), d2 = Math.hypot(x - 2, y + 0.5); if (d < 5.5 && d2 > 4.3) P(im, 46 + x, 14 + y, d > 4 || x < -2 ? GD[3] : GD[2]); }
    return im;
  } },

  // 5. Black timber and plaster: a frame of tarred oak studs and braces, the plaster between it stained brown where the smoke has lain
  { k: 'black_timber', title: 'Black timber and plaster', kind: 'ceiling', paint() {
    const im = canvas(WX, 0);
    for (let cy = 0; cy < 2; cy++) for (let cx = 0; cx < 2; cx++) {
      const x0 = cx * 32, y0 = cy * 32;
      // the plaster: lit, with the smoke's stain down from the north rail, ragged
      for (let j = 5; j < 32; j++) for (let i = 5; i < 32; i++) { const dep = 4 + Math.round(8 * hash(Math.floor(i / 3), cx + cy * 2, 31)); let c = WX[0]; if (j - 5 < dep) c = HL[4]; if (j - 5 < Math.floor(dep / 2)) c = HL[3]; if (i > 29 || j > 29) c = j - 5 < dep ? HL[3] : HL[4]; P(im, x0 + i, y0 + j, c); }
      // a brace across the cell, or a stud down it
      const dirn = (cx + cy) % 2 ? 1 : -1;
      if ((cx + cy) % 2 === 0) for (let j = 5; j < 32; j++) for (let i = 0; i < 4; i++) P(im, x0 + 15 + i, y0 + j, idx(BK, i === 3 ? 3 : i === 0 ? 1 : 2));
      else
      for (let k = 0; k < 27; k++) { const X = dirn > 0 ? x0 + 5 + k : x0 + 31 - k, Y = y0 + 5 + k; for (let w = -2; w <= 2; w++) { const xx = X + w; if (xx < x0 + 5 || xx > x0 + 31) continue; P(im, xx, Y, idx(BK, w * dirn < -1 ? 1 : w * dirn > 1 ? 3 : 2)); } }
    }
    // the frame: 5 px, north and west of each cell, tarred
    for (let cy = 0; cy < 2; cy++) for (let cx = 0; cx < 2; cx++) { const x0 = cx * 32, y0 = cy * 32;
      rect(im, x0, y0, 32, 5, (i, j) => idx(BK, j === 0 ? 4 : j === 4 ? 1 : 2)); rect(im, x0, y0 + 5, 5, 27, (i) => idx(BK, i === 4 ? 3 : i === 0 ? 1 : 2));
      streaks(im, x0 + 6, y0 + 1, 24, 3, BK, 2, 20 + cx + cy * 2, 2, { len: [6, 10], dt: [1, 1] });
    }
    // pegs through the joints, and an iron nail or two
    for (const [x, y] of [[1, 1], [33, 1], [1, 33], [33, 33]]) { rect(im, x, y, 3, 3, BK[3]); P(im, x + 1, y, BK[4]); P(im, x + 1, y + 1, BK[1]); }
    return im;
  } },
];
