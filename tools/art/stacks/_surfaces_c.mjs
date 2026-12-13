// The Long Library's surfaces, part C: floors (reading-room parquet, a worn runner, ink-spilled flags, a slotted gallery plate, boards with fallen pages, end-grain blocks, glyph tiles, tooled leather).
import { mkI, P, G, rect, box, line, disc, glyph, idx, lift, field, WD, BZ, WX, IR, HL, GR, LE, ST, DP, CP, LN, SK, rng, hash, E } from './_surfaces_kit.mjs';
const S = 128;
const inkP = (R, t) => idx(R, t);
export const PART_C = [
  // 17. reading-room parquet: 32 px panels of 4 px boards, basket weave turning each panel; a brass four-point star at every crossing of the joints
  { k: 'parquet_reading', title: 'Reading-room parquet panels with brass stars', kind: 'floor', paint() {
    const im = mkI(S, WD, 2);
    for (let py = 0; py < 4; py++) for (let px = 0; px < 4; px++) {
      const x0 = px * 32, y0 = py * 32, horiz = (px + py) % 2 === 0, tone = 3 + ((px * 3 + py * 5) % 3 === 0 ? 1 : 0);
      for (let b = 0; b < 8; b++) { const bt = tone + (hash(px, py * 8 + b, 3) < 0.35 ? 1 : hash(px, py * 8 + b, 4) < 0.3 ? -1 : 0);
        for (let k = 0; k < 4; k++) for (let l = 0; l < 32; l++) { const x = horiz ? x0 + l : x0 + b * 4 + k, y = horiz ? y0 + b * 4 + k : y0 + l; let t = bt; if (k === 0) t -= 1; else if (k === 3) t += 0; if (((l + b * 7) % 17) === 0) t -= 1; P(im, x, y, idx(WD, t)); } }
      for (let i = 0; i < 32; i++) { P(im, x0 + i, y0, WD[1]); P(im, x0, y0 + i, WD[1]); P(im, x0 + i, y0 + 1, WD[5]); P(im, x0 + 1, y0 + i, WD[5]); }
    }
    for (let py = 0; py < 4; py++) for (let px = 0; px < 4; px++) if ((px + py) % 2 === 0) { const cx = px * 32, cy = py * 32;
      for (let t = -4; t <= 4; t++) { const w = 4 - Math.abs(t); for (let u = -Math.floor(w / 2); u <= Math.floor(w / 2); u++) { P(im, cx + t, cy + u, BZ[3 + (t > 0 ? 1 : 0)]); P(im, cx + u, cy + t, BZ[3 + (t < 0 ? 1 : 0)]); } } P(im, cx, cy, BZ[5]); }
    return im;
  } },
  // 18. a worn runner: oxblood field, a guard border, medallions in turn (lozenge, rosette), threadbare patches showing the weft; bare boards each side
  { k: 'runner_worn', title: 'Worn oxblood runner on oak boards', kind: 'floor', paint() {
    const im = mkI(S, WD, 3), W = field(5, S, 5, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const row = Math.floor(y / 8) % 2, join = (x + row * 28 + Math.floor(y / 8) * 11) % 56 === 0; P(im, x, y, idx(WD, y % 8 === 0 ? 1 : join ? 1 : 3 + (hash(Math.floor((x + row * 28) / 56), Math.floor(y / 8), 2) < 0.3 ? 1 : 0))); }
    const Y0 = 20, H = 88;
    for (let y = Y0 - 2; y < Y0 + H + 2; y++) for (let x = 0; x < S; x++) { const j = y - Y0; let c;
      if (j < 0 || j >= H) c = CP[0];
      else if (j < 3 || j >= H - 3) c = j === 0 || j === H - 1 ? CP[1] : CP[3];
      else if (j < 6 || j >= H - 6) c = (x % 8 < 4) ? CP[2] : LE[2];                                      // a guard stripe in two tones
      else if (j < 8 || j >= H - 8) c = BZ[3];
      else c = CP[2];
      if (j >= 0 && j < H && (j === 4 || j === H - 5) && x % 8 === 3) c = BZ[3];
      P(im, x, y, c); }
    // medallions, a lozenge then a rosette, every 64 px; the pairs differ (the second is drawn smaller)
    [[32, 0], [96, 1]].forEach(([cx, kind]) => { const cy = Y0 + 44;
      if (kind === 0) { for (let j = -22; j <= 22; j++) { const hw = 22 - Math.abs(j) * 0.9; for (let i = -Math.floor(hw); i <= Math.floor(hw); i++) { const e = hw - Math.abs(i) < 2; P(im, cx + i, cy + j, e ? BZ[3] : (hw - Math.abs(i) < 4 ? CP[1] : CP[3])); } } for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) if (Math.abs(i) + Math.abs(j) <= 8) P(im, cx + i, cy + j, Math.abs(i) + Math.abs(j) > 6 ? BZ[4] : LE[3]); }
      else { for (let a = 0; a < 8; a++) { const ang = a * Math.PI / 4, px = Math.round(cx + Math.cos(ang) * 13), py = Math.round(cy + Math.sin(ang) * 13); disc(im, px, py, 5, a % 2 ? LE : CP, 3); } disc(im, cx, cy, 8, BZ, 3); disc(im, cx, cy, 4, CP, 2); } });
    for (let y = Y0 + 8; y < Y0 + H - 8; y++) for (let x = 0; x < S; x++) { const f = W(x, y); if (f > 0.5) lift(im, x, y, -1); }
    return im;
  } },
  // 19. flagstones in courses of different depth, ink spilled in pools with a spray of drops and a smear of footprints
  { k: 'flags_ink', title: 'Flagstones, ink spills and spatter', kind: 'floor', paint() {
    const im = mkI(S, ST, 3), rnd = rng(19);
    let y = 0; for (const h of [24, 40, 28, 36]) { let x = Math.floor(rnd() * 20); const ws = []; let sum = 0; while (sum < S - 20) { const w = 28 + Math.floor(rnd() * 34); ws.push(w); sum += w; } ws.push(S - sum);
      for (const w of ws) { const v = hash(x, y, 4);
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 3 + (v < 0.25 ? -1 : v > 0.75 ? 1 : 0); if (j === 0 || i === w - 1) t += 1; if (j === h - 1 || i === 0) t -= 2; if ((i === 1 && j > 1) || (j === h - 2 && i > 1)) t -= 1; P(im, x + i, y + j, idx(ST, t)); }
        x += w; }
      y += h; }
    const F = field(19, S, 5, 3);
    for (let yy = 0; yy < S; yy++) for (let xx = 0; xx < S; xx++) { const a = F(xx, yy), b = F(xx + 40, yy + 13); const pool = a > 0.5, pool2 = b > 0.6; if (pool || pool2) { const edge = (pool && a < 0.55) || (pool2 && b < 0.65); P(im, xx, yy, edge ? SK[2] : (G(im, xx, yy) === ST[1] ? SK[0] : SK[1])); } }
    for (let k = 0; k < 26; k++) { const cx = Math.floor(rnd() * S), cy = Math.floor(rnd() * S); if (F(cx, cy) > 0.25 && F(cx, cy) < 0.5) { rect(im, cx, cy, 2, 2, SK[1]); P(im, cx, cy, SK[3]); } }
    return im;
  } },
  // 20. a slotted brass-and-iron plate for upper galleries: staggered slots; the colours of the stacks below show through
  { k: 'gallery_slot_plate', title: 'Gallery plate, staggered slots over the stacks below', kind: 'floor', paint() {
    const im = mkI(S, IR, 3), rnd = rng(20);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(IR, (y % 16 === 0 || y % 16 === 15) ? 2 : 3 + ((x + y) % 64 === 0 ? 1 : 0)));
    for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) { const x0 = c * 32 + (r % 2 ? 16 : 0) + 4, y0 = r * 16 + 5, w = 24, h = 6;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = (i === 0 && (j === 0 || j === h - 1)) || (i === w - 1 && (j === 0 || j === h - 1)); if (e) continue;
        let col = DP[1]; const bx = (x0 + i) % 128; if (j > 0 && j < h - 1) { const bk = hash(Math.floor(bx / 3), r * 4 + c, 8); col = [LE[1], WD[1], GR[1], ST[2], DP[2], LN[0]][Math.floor(bk * 6)]; } P(im, x0 + i, y0 + j, j === 0 ? IR[0] : col); }
      for (let i = 0; i < w; i++) P(im, x0 + i, y0 + h, IR[4]); P(im, x0 - 1, y0 + 2, IR[4]); }
    for (let x = 0; x < S; x += 32) for (let y = 7; y < S; y += 32) { P(im, x, y, BZ[5]); P(im, x + 1, y, BZ[4]); P(im, x, y + 1, BZ[2]); P(im, x + 1, y + 1, BZ[3]); }
    return im;
  } },
  // 21. boards with fallen pages: 8 px oak boards, sheets lying aslant (axis-aligned, curled corners), a dropped quill
  { k: 'boards_pages', title: 'Oak boards strewn with fallen pages', kind: 'floor', paint() {
    const im = mkI(S, WD, 3), rnd = rng(21);
    for (let b = 0; b < 16; b++) { const off = Math.floor(rnd() * 40); for (let y = 0; y < 8; y++) for (let x = 0; x < S; x++) { const jn = (x + off) % 56 === 0; P(im, x, b * 8 + y, idx(WD, y === 0 ? 5 - 2 : y === 7 ? 1 : jn ? 1 : 3 + (hash(Math.floor((x + off) / 56), b, 6) < 0.3 ? 1 : hash(Math.floor((x + off) / 56), b, 7) < 0.25 ? -1 : 0))); } }
    for (let k = 0; k < 11; k++) { const x = Math.floor(rnd() * S), y = Math.floor(rnd() * S), w = 14 + Math.floor(rnd() * 12), h = 11 + Math.floor(rnd() * 10), st = rnd() < 0.7 ? 0 : 1, curl = rnd() < 0.5;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = st ? BZ[4] : WX[1]; if (i === 0 || j === 0) c = st ? BZ[5] : WX[2]; if (i === w - 1 || j === h - 1) c = st ? BZ[3] : WX[0]; if (curl && i > w - 4 && j < 3 - (w - 1 - i) + 1) c = WX[2]; if (j > 2 && j < h - 2 && j % 3 === 0 && i > 2 && i < w - 3 && (i + j * 5) % 11 !== 0) c = st ? WD[1] : IR[2]; P(im, x + i, y + j, c); }
      for (let i = 1; i <= w; i++) P(im, x + i, y + h, WD[0]); for (let j = 1; j <= h; j++) P(im, x + w, y + j, WD[0]); }
    const qx = 70, qy = 96; for (let t = 0; t < 22; t++) { P(im, qx + t, qy - (t >> 2), WX[2]); P(im, qx + t, qy + 1 - (t >> 2), WX[1]); if (t > 8) P(im, qx + t, qy + 2 - (t >> 2), WX[0]); } P(im, qx - 1, qy + 1, IR[3]); P(im, qx - 2, qy + 2, IR[1]);
    return im;
  } },
  // 22. end-grain wood blocks, 8 x 12 in bond, each block with its own growth rings and checks
  { k: 'endgrain_blocks', title: 'End-grain wood blocks with growth rings', kind: 'floor', paint() {
    const im = mkI(S, WD, 1);
    for (let r = 0; r < 10; r++) { const y0 = r * 12 + (r === 9 ? 0 : 0); if (r === 10) break; }
    const rows = 128 / 8; for (let r = 0; r < 16; r++) for (let c = 0; c < 10; c++) { const bw = r % 2 ? 13 : 13, x0 = c * 13 + (r % 2 ? 6 : 0) - 1, y0 = r * 8;
      const cx = x0 + 3 + hash(c, r, 1) * 6, cy = y0 + 2 + hash(c, r, 2) * 4, ph = hash(c, r, 3) * 3, base = 3 + (hash(c, r, 4) < 0.3 ? 1 : hash(c, r, 4) > 0.8 ? -1 : 0);
      for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) { const d = Math.hypot((x0 + i - cx) * 0.8, (y0 + j - cy) * 1.1); let t = base + ((Math.floor(d / 2.6 + ph) % 2) ? -1 : 0); if (j === 0) t += 1; if (i === 11) t += 0; if (j === 6) t -= 1; P(im, x0 + i, y0 + j, idx(WD, t)); }
      if (hash(c, r, 9) < 0.28) { const kx = x0 + 3 + Math.floor(hash(c, r, 5) * 5); for (let j = 1; j < 6; j++) P(im, kx + (j > 3 ? 1 : 0), y0 + j, WD[0]); } }
    return im;
  } },
  // 23. glyph tiles: 16 px tiles of dark slate, each with an incised letter-like sign built from strokes, no two the same
  { k: 'glyph_tiles', title: 'Slate tiles incised with letter-signs', kind: 'floor', paint() {
    const im = mkI(S, ST, 2), rnd = rng(23);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const x0 = c * 16, y0 = r * 16, v = hash(c, r, 2);
      for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { let t = 3 + (v < 0.25 ? -1 : v > 0.75 ? 0 : 0); if (j === 0 || i === 15) t += 1; if (j === 15 || i === 0) t = 1; P(im, x0 + i, y0 + j, idx(ST, t)); }
      // strokes on a 5 x 7 lattice, 2 px apart
      const pts = [[0, 0], [2, 0], [4, 0], [0, 3], [2, 3], [4, 3], [0, 6], [2, 6], [4, 6]], n = 3 + Math.floor(rnd() * 3); let a = pts[Math.floor(rnd() * 9)];
      for (let s = 0; s < n; s++) { let b; do b = pts[Math.floor(rnd() * 9)]; while (b === a); const ax = x0 + 4 + a[0] * 2, ay = y0 + 2 + a[1] * 2, bx = x0 + 4 + b[0] * 2, by = y0 + 2 + b[1] * 2;
        line(im, ax, ay, bx, by, ST[1]); line(im, ax + 1, ay, bx + 1, by, ST[1]); line(im, ax - 1, ay - 1, bx - 1, by - 1, ST[5]); a = b; } }
    return im;
  } },
  // 24. tooled leather: green hide in bordered panels between oak strips, gilt fillets and a quatrefoil at each corner, one bell-and-book roundel per two panels
  { k: 'tooled_leather_floor', title: 'Tooled green leather panels with gilt fillets', kind: 'floor', paint() {
    const im = mkI(S, WD, 2);
    for (let pc = 0; pc < 2; pc++) for (let pr = 0; pr < 2; pr++) { const x0 = pc * 64 + 3, y0 = pr * 64 + 3, w = 58, h = 58;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 3 + (hash(i >> 2, j >> 2, pc * 2 + pr) < 0.18 ? -1 : 0); if (j < 2 || i > w - 3) t += 1; if (j > h - 3 || i < 2) t -= 1; P(im, x0 + i, y0 + j, idx(GR, t - 1)); }
      for (const m of [5, 8]) for (let i = m; i < w - m; i++) { P(im, x0 + i, y0 + m, BZ[3]); P(im, x0 + i, y0 + h - 1 - m, BZ[2]); } for (const m of [5, 8]) for (let j = m; j < h - m; j++) { P(im, x0 + m, y0 + j, BZ[3]); P(im, x0 + w - 1 - m, y0 + j, BZ[4]); }
      for (const [cx, cy] of [[x0 + 5, y0 + 5], [x0 + w - 6, y0 + 5], [x0 + 5, y0 + h - 6], [x0 + w - 6, y0 + h - 6]]) for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) disc(im, cx + dx, cy + dy, 2, BZ, 3);
      const cx = x0 + 29, cy = y0 + 29;
      if ((pc + pr) % 2 === 0) { disc(im, cx, cy, 13, BZ, 3, { d: -1 }); disc(im, cx, cy, 10, GR, 2); glyph(im, cx - 5, cy - 4, '..aab..|.aabbc.|.abbcc.|.abbcc.|aabbccd|abbbccd|dddddd.|...ee..', { a: BZ[6], b: BZ[5], c: BZ[4], d: BZ[3], e: BZ[2] }); }
      else { for (let j = -8; j <= 8; j++) for (let i = -12; i <= 12; i++) { const e = Math.abs(i) === 12 || Math.abs(j) === 8 || i === 0; P(im, cx + i, cy + j, e ? BZ[4 - (i > 0 ? 0 : 1)] : (i < 0 ? WX[1] : WX[0])); } }
    }
    return im;
  } },
];
