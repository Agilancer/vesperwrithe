// The Long Library's surfaces, part B: walls that are not spines (scroll racks, card drawers, parchment, maps, leather, silk bays, brick alcoves, tapestry).
import { mkI, P, G, rect, box, line, disc, glyph, bookcase, book, BOOKS, idx, lift, field, digit, scrollEnd, WD, BZ, WX, IR, HL, GR, LE, ST, DP, VG, HP, LN, RU, rng, hash, E } from './_surfaces_kit.mjs';
const S = 128;
export const PART_B = [
  // 9. scroll pigeonholes laid in brick bond: each cubby holds scroll ends (vellum discs with a spiral) and a ribbon
  { k: 'scroll_pigeonholes', title: 'Scroll cubbies in bond, vellum ends and ribbons', kind: 'wall', paint() {
    const im = mkI(S, WD, 2), rnd = rng(9), RIB = [LE, GR, ST, LN, BZ];
    const SC = [[WX, 0], [WX, 0], [BZ, 1]];
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const x0 = c * 16 + (r % 2 ? 8 : 0), y0 = r * 16;
      rect(im, x0, y0, 16, 16, (i, j) => (j < 2 ? WD[4 - (j ? 1 : 0)] : i === 0 ? WD[2] : i === 1 ? WD[3] : i === 15 ? WD[5] : WD[3]));   // frame
      rect(im, x0 + 2, y0 + 2, 13, 13, (i, j) => (j === 0 ? WD[0] : i === 0 ? WD[0] : WD[1]));                                     // the dark hollow
      rect(im, x0 + 2, y0 + 15, 13, 1, WD[1]);
      for (const [dx, dy] of [[5, 11], [12, 11], [8, 6]]) if (rnd() < 0.68) { const sc = SC[Math.floor(rnd() * 3)], rb = RIB[Math.floor(rnd() * RIB.length)]; scrollEnd(im, x0 + dx, y0 + dy, 3, rb, { R: sc[0] === WX ? [WX[0], WX[1], WX[2]] : [BZ[3], BZ[4], BZ[5]] }); }
    }
    return im;
  } },
  // 10. a wall of catalogue drawers: runs of different widths, label frames, pulls, some drawers drawn out
  { k: 'card_drawers', title: 'Card-catalogue drawers, varied runs', kind: 'wall', paint() {
    const im = mkI(S, WD, 0), rnd = rng(10);
    const runs = [[32, 32, 32, 32], [48, 16, 32, 32], [16, 16, 32, 64], [64, 32, 32], [32, 48, 48], [16, 32, 16, 64], [32, 32, 64], [48, 48, 32]];
    runs.forEach((ws, r) => { let x = r % 3 === 1 ? 8 : 0; const y = r * 16;
      // a run starts at an offset; the sum is 128, so the last drawer wraps
      for (const w of ws) { const out = rnd() < 0.14 ? 2 : 0, shade = rnd() < 0.5 ? 0 : 1;
        for (let j = 0; j < 16; j++) for (let i = 0; i < w; i++) { let t = 3 + shade; if (j === 0) t = 5 + shade - 1; else if (j === 14) t = 1; else if (j === 15) t = 0; if (i === 0) t = Math.min(t, 2); if (i === w - 1) t = j === 0 ? 5 : 4 + shade; if (out && j > 12) t = 0; P(im, x + i, y + j - out, idx(WD, t)); }
        if (out) for (let i = 1; i < w - 1; i++) { P(im, x + i, y + 15, WD[1]); }
        const cx = x + (w >> 1);
        // label holder: a brass frame with a card
        const lw = Math.min(w - 8, 12 + (w > 32 ? 4 : 0)); rect(im, cx - (lw >> 1), y + 3 - out, lw, 6, (i, j) => (j === 0 || j === 5 ? BZ[5 - (j ? 2 : 0)] : i === 0 ? BZ[3] : i === lw - 1 ? BZ[5] : WX[1]));
        for (let i = 2; i < lw - 3; i += 5) { rect(im, cx - (lw >> 1) + i, y + 5 - out, Math.min(3, lw - 2 - i), 1, WX[0]); }
        // pull: a brass loop
        rect(im, cx - 2, y + 10 - out, 5, 2, (i, j) => (j === 0 ? BZ[5] : (i === 0 || i === 4 ? BZ[3] : BZ[1]))); P(im, cx, y + 12 - out, BZ[2]);
        x += w; } });
    return im;
  } },
  // 11. pinned parchment: overlapping sheets of three stocks, ink lines in runs, wax seals
  { k: 'parchment_notices', title: 'Pinned parchment sheets, ink and seals', kind: 'wall', paint() {
    const im = mkI(S, HL, 1), rnd = rng(11);
    const sheets = []; for (let k = 0; k < 15; k++) sheets.push({ x: Math.floor(rnd() * S), y: Math.floor(rnd() * S), w: 20 + Math.floor(rnd() * 22), h: 22 + Math.floor(rnd() * 26), stock: Math.floor(rnd() * 3) });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (hash(x >> 3, y >> 3, 5) < 0.2 && (x + y) % 9 === 0) P(im, x, y, HL[0]);
    sheets.forEach((s, n) => {
      const R = [[WX, 0, 1, 2, 0], [WX, 1, 2, 2, 0], [BZ, 4, 5, 6, 1]][s.stock], tilt = Math.floor(rnd() * 3) - 1;
      for (let j = 0; j < s.h; j++) for (let i = 0; i < s.w; i++) { const e = Math.floor(j * tilt / 12); P(im, s.x + i + (e < 0 ? e : 0) + (tilt > 0 ? Math.floor(j * 0.1) : 0), s.y + j, i === s.w - 1 || j === s.h - 1 ? idx(R[0], R[1] - 1) : (j === 0 || i === s.w - 2 ? idx(R[0], R[2]) : idx(R[0], R[1]))); }
      for (let j = 0; j < s.h; j++) P(im, s.x + s.w, s.y + j + 1, HL[0]); for (let i = 0; i < s.w + 1; i++) P(im, s.x + i + 1, s.y + s.h, HL[0]);
      // lines of writing: runs of dashes
      const ink = s.stock === 2 ? WD[1] : IR[2];
      for (let j = 5; j < s.h - 8; j += 3) { let i = 3 + (j % 2); while (i < s.w - 4) { const L = 2 + Math.floor(rnd() * 5); P(im, s.x + i, s.y + j, ink); if (L > 2) for (let q = 1; q < L; q++) P(im, s.x + i + q, s.y + j, ink); i += L + 2; } }
      if (n % 3 === 0) { const cx = s.x + s.w - 7, cy = s.y + s.h - 7; disc(im, cx, cy, 3, LE, 3); P(im, cx, cy, LE[1]); }
      // a pin
      P(im, s.x + (s.w >> 1), s.y + 1, BZ[6]); P(im, s.x + (s.w >> 1), s.y + 2, BZ[2]);
    });
    return im;
  } },
  // 12. maps: framed sheets of coast and sea, sea hatched along the shore, graticule, a compass rose
  { k: 'map_sheets', title: 'Framed maps, coasts, graticule and rose', kind: 'wall', paint() {
    const im = mkI(S, HL, 1);
    [[2, 2, 0], [66, 2, 1], [2, 66, 2], [66, 66, 3]].forEach(([mx, my, sd], n) => {
      const w = 60, h = 60, F = field(61 + sd * 11, 64, 3, 2), Fv = (x, y) => F((x * 64) / w, (y * 64) / h), L = 0.05;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        let c; if (i < 2 || j < 2 || i >= w - 2 || j >= h - 2) c = i === w - 1 || j === h - 1 ? BZ[2] : (i < 1 || j < 1 ? BZ[6] : BZ[4]);
        else { const f = Fv(i, j), land = f > L, d = Math.abs(f - L);
          c = land ? (f > L + 0.22 ? BZ[3] : BZ[4]) : WX[1];
          if (!land && d < 0.2 && (j % 3 === 0) && d > 0.07) c = WX[0];                                  // hatching along the shore
          if (d < 0.035) c = WD[1];
          if (land && f > L + 0.22 && Math.abs(f - L - 0.22) < 0.03) c = BZ[2];                          // a ridge line
          if ((i - 6) % 18 === 0 && !land && j % 4 < 2) c = WX[0]; if ((j - 6) % 18 === 0 && !land && i % 4 < 2) c = WX[0]; }
        P(im, mx + i, my + j, c);
      }
      const rx = mx + (n % 2 ? 14 : w - 14), ry = my + h - 14;
      for (const [dx, dy] of [[1, 0], [0, -1], [-1, 0], [0, 1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) for (let t = 5; t < 40; t++) { const x = Math.round(rx + dx * t), y = Math.round(ry + dy * t); if (x > mx + 2 && x < mx + w - 3 && y > my + 2 && y < my + h - 3 && t % 3 === 0) P(im, x, y, IR[2]); }
      glyph(im, rx - 5, ry - 5, '....a....|....a....|...aba...|...aba...|aaabbbaaa|...aba...|...aba...|....a....|....a....', { a: WD[1], b: LE[3] }); P(im, rx, ry, BZ[5]);
    });
    return im;
  } },
  // 13. deep-buttoned leather: tall panels pillowed between oak battens, every button creased; oxblood and bottle green alternate
  { k: 'leather_buttoned', title: 'Deep-buttoned leather panels in oak battens', kind: 'wall', paint() {
    const im = mkI(S, WD, 2);
    [[0, LE, 3], [1, GR, 3]].forEach(([c, R, b]) => { for (let pc = 0; pc < 2; pc++) for (let pr = 0; pr < 2; pr++) {
      const x0 = pc * 64 + 4 + (c * 0), w = 56, y0 = pr * 64 + 3, h = 58, R2 = (pc + pr) % 2 ? GR : LE, b2 = R2 === GR ? 3 : 3;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = i / w - 0.5, v = j / h - 0.5; const dr = Math.hypot(u - 0.12, v + 0.12); let t = b2 + (j < 3 || i > w - 4 ? 1 : (i < 3 || j > h - 4 ? -1 : (dr < 0.18 ? 1 : 0))); if (j === 0 || i === w - 1) t += 1; else if (i === 0 || j === h - 1) t -= 1; if (j > 0 && i > 0 && i < w - 1 && j < h - 1 && (i < 2 || j < 2)) t = Math.min(t, b2 - 1); P(im, x0 + i, y0 + j, idx(R2, t)); }
      for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) { const bx = x0 + 14 + q * 28 + (r % 2 ? 14 - 28 * 0 : 0) * 0 + (r % 2 ? 0 : 0), by = y0 + 9 + r * 20, bxx = r % 2 ? bx + 14 : bx;
        for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (let t = 1; t < 7; t++) P(im, bxx + dx * t + (dx > 0 ? 1 : 0), by + Math.round(dy * t * 1.3) + (dy > 0 ? 1 : 0), idx(R2, b2 - 2));
        rect(im, bxx - 1, by - 1, 3, 3, BZ[3]); P(im, bxx, by - 1, BZ[6]); P(im, bxx + 1, by - 1, BZ[5]); P(im, bxx + 1, by, BZ[4]); P(im, bxx - 1, by + 1, BZ[1]); P(im, bxx, by + 1, BZ[2]); }
    } });
    return im;
  } },
  // 14. green silk bays between fluted oak pilasters, gilt mouldings
  { k: 'silk_bays_pilasters', title: 'Green silk bays between fluted pilasters', kind: 'wall', paint() {
    const im = mkI(S, GR, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const xx = (x + 64) % 128; if ((xx - 64 + 128) % 128 < 24) continue; P(im, x, y, idx(GR, 1 + ((x % 4 < 2) ? 0 : 0) + (y % 32 < 2 ? 0 : 0))); }
    // silk: soft vertical sheen stripes
    for (let x = 0; x < S; x++) for (let y = 0; y < S; y++) if ((x % 20) < 3 && (x % 128 > 28 && x % 128 < 60 || x % 128 > 92 || x % 128 < 0)) { lift(im, x, y, 1); }
    for (const px of [0, 64]) {
      for (let y = 0; y < S; y++) for (let i = 0; i < 24; i++) { let t; if (i < 2) t = 2; else if (i > 21) t = 1; else { const f = (i - 2) % 4; t = [3, 4, 5, 2][f]; if (i === 21) t = 5; } P(im, px + i, y, idx(WD, t)); }
      for (const y of [8, 40, 72, 104]) { for (let i = 0; i < 24; i++) { P(im, px + i, y, WD[1]); } rect(im, px + 8, y + 3, 8, 8, BZ[3]); rect(im, px + 9, y + 4, 6, 6, BZ[4]); P(im, px + 12, y + 7, BZ[6]); P(im, px + 11, y + 6, BZ[2]); rect(im, px + 8, y + 3, 8, 1, BZ[5]); }
    }
    // gilt frame in each bay
    for (const bx of [32, 96]) { const x0 = bx - 4, w = 40; for (let y = 8; y < 120; y++) for (let x = x0; x < x0 + w; x++) { const e = x === x0 || x === x0 + w - 1 || y === 8 || y === 119; if (e) P(im, x, y, x === x0 + w - 1 || y === 8 ? BZ[5] : BZ[3]); } }
    return im;
  } },
  // 15. brick alcoves: soot-dark brick in 8 px courses, arched niches holding books, a bust, a jar
  { k: 'brick_alcoves', title: 'Brick wall with arched book niches', kind: 'wall', paint() {
    const im = mkI(S, HL, 1);
    for (let r = 0; r < 16; r++) for (let c = 0; c < 8; c++) { const x0 = c * 16 + (r % 2 ? 8 : 0), v = hash(c, r, 4); for (let j = 0; j < 7; j++) for (let i = 0; i < 15; i++) { let t = 2 + (v < 0.2 ? -1 : v > 0.8 ? 1 : 0); if (j === 0) t += 1; if (i === 14) t += 1; if (j === 6) t -= 1; P(im, x0 + i, r * 8 + j, idx(HL, t)); } }
    const inArch = (i, j, w) => { const r = w / 2, top = j < r ? r - Math.sqrt(Math.max(0, r * r - (i + 0.5 - r) * (i + 0.5 - r))) : 0; return i >= 0 && i < w && j >= top; };
    const niches = [[10, 8, 'books'], [74, 8, 'bust'], [42, 72, 'jar'], [106, 72, 'books']];
    for (const [nx, ny, what] of niches) { const w = 24, h = 48;
      for (let j = -3; j < h + 3; j++) for (let i = -3; i < w + 3; i++) { if (inArch(i, j, w)) continue; let near = false; for (let d = 1; d <= 2 && !near; d++) for (const [a, b] of [[d, 0], [-d, 0], [0, d], [0, -d], [d, d], [-d, -d], [d, -d], [-d, d]]) if (inArch(i + a, j + b, w) && j + b < h) near = true; if (near && j < h + 2) P(im, nx + i, ny + j, i > w / 2 ? ST[5] : ST[3]); }
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (inArch(i, j, w)) P(im, nx + i, ny + j, idx(WD, j < 14 && j < 3 + Math.abs(i - 11.5) * 0.2 ? 0 : (i < 2 ? 0 : 1)));
      for (let i = -3; i < w + 3; i++) { P(im, nx + i, ny + h, ST[5]); P(im, nx + i, ny + h + 1, ST[6]); P(im, nx + i, ny + h + 2, ST[3]); }
      const yb = ny + h - 1;
      if (what === 'books') { let x = nx + 2; const r = rng(nx); for (const [w2, h2, k] of [[5, 28, 0], [4, 26, 6], [5, 30, 3], [4, 24, 8], [4, 27, 2]]) { book(im, x, yb, w2, h2, BOOKS[k], 0, k % 2 ? 'bands' : 'label'); x += w2; } book(im, x + 1, yb, 4, 22, BOOKS[5], 4, 'plain'); }
      else if (what === 'bust') { for (let j = 0; j < 10; j++) for (let i = 0; i < 14; i++) P(im, nx + 5 + i, yb - 9 + j, idx(ST, i === 0 ? 3 : i > 11 ? 6 : 5)); for (let j = 0; j < 16; j++) for (let i = 0; i < 10; i++) { const d = Math.hypot(i - 4.5, j - 8); if (d < 8) P(im, nx + 7 + i, yb - 10 - 11 + j, idx(ST, i < 3 ? 4 : i > 6 ? 7 : 6)); } for (let k = 0; k < 6; k++) { P(im, nx + 11 + k - 1, yb - 20 + 5, ST[3]); } rect(im, nx + 10, yb - 20, 2, 2, ST[3]); rect(im, nx + 14, yb - 20, 2, 2, ST[3]); rect(im, nx + 13, yb - 17, 1, 3, ST[4]); rect(im, nx + 11, yb - 12, 5, 1, ST[3]); }
      else { for (let j = 0; j < 20; j++) { const hw = [3, 4, 5, 6, 7, 7, 7, 7, 7, 7, 7, 7, 6, 6, 5, 4, 3, 2, 2, 2][19 - j]; for (let i = -hw; i < hw; i++) P(im, nx + 12 + i, yb - j, idx(BZ, 3 + (i > hw / 2 ? 2 : i < -hw / 2 ? -1 : 1))); } rect(im, nx + 9, yb - 21, 7, 2, BZ[2]); rect(im, nx + 16, yb - 8, 1, 4, BZ[1]); for (let k = 0; k < 4; k++) { P(im, nx + 5 + k, yb - 8 + (k > 1 ? 0 : 0), BZ[5]); } }
    }
    return im;
  } },
  // 16. a woven hanging of the library's learning: open books, eight-point stars, quills and inkwells in ochre and cream on teal, in bands
  { k: 'tapestry_learning', title: 'Tapestry of books, stars and quills', kind: 'wall', paint() {
    const im = mkI(S, GR, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, y % 2 === 0 && (x + y * 3) % 8 < 3 ? GR[2] : GR[1]);   // weft
    const book = (x, y, w, h) => { const m = w >> 1;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const lean = Math.abs(i - m) < 1; const edge = j === 0 || j === h - 1 || i === 0 || i === w - 1; let c = edge ? BZ[3] : lean ? BZ[1] : WX[1]; if (!edge && !lean && j > 1 && j < h - 2 && (j % 3 === 0) && i > 2 && i < w - 3 && Math.abs(i - m) > 2) c = WX[0]; if (edge && (j === 0 || i === w - 1)) c = BZ[5]; P(im, x + i, y + j + (Math.abs(i - m) * 0.25 | 0), c); }
      rect(im, x + 1, y + h + 1, w - 2, 2, BZ[3]); rect(im, x + 1, y + h + 3, w - 2, 1, BZ[1]); };
    const star = (cx, cy, r) => { for (let t = -r; t <= r; t++) { P(im, cx + t, cy, BZ[5 - (t > 0 ? 0 : 2)]); P(im, cx, cy + t, BZ[5 - (t > 0 ? 2 : 0)]); } for (let t = -(r >> 1); t <= (r >> 1); t++) { P(im, cx + t, cy + t, BZ[4]); P(im, cx + t, cy - t, BZ[4]); } rect(im, cx - 1, cy - 1, 3, 3, WX[1]); };
    const quill = (x, y) => { for (let t = 0; t < 14; t++) { P(im, x + t, y + 13 - t, WX[1]); P(im, x + t + 1, y + 13 - t, WX[1]); P(im, x + t, y + 14 - t, WX[0]); if (t > 4) P(im, x + t - 1, y + 13 - t, WX[0]); } P(im, x - 1, y + 14, IR[3]); P(im, x, y + 15, IR[2]); };
    const ink = (x, y) => { rect(im, x, y + 3, 9, 8, IR[3]); rect(im, x, y + 3, 9, 1, IR[5]); rect(im, x + 8, y + 3, 1, 8, IR[4]); rect(im, x + 2, y, 5, 3, IR[2]); rect(im, x + 3, y, 3, 1, IR[0]); };
    // bands: 0..30 books, 32..62 stars and diamonds, 64..94 books (offset), 96..126 quills and inkwells
    book(6, 6, 44, 18); book(70, 6, 44, 18);
    for (const cx of [14, 46, 78, 110]) star(cx, 46, 7); for (const cx of [30, 62, 94, 126]) { for (let t = 0; t < 5; t++) { P(im, cx + t - 2, 46 - (2 - Math.abs(t - 2)), BZ[3]); P(im, cx + t - 2, 46 + (2 - Math.abs(t - 2)), BZ[2]); } }
    book(38, 68, 44, 18); book(102, 68, 44, 18);
    for (const x of [6, 36, 70, 100]) { quill(x, 100); ink(x + 17, 108); }
    for (const y of [30, 62, 94, 126]) for (let x = 0; x < S; x++) P(im, x, y, x % 8 < 5 ? BZ[3] : BZ[2]);
    return im;
  } },
];
