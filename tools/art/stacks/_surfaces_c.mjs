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
  // 22. a compass-rose inlay: sixteen points of pale and dark woods in a bronze-lined ring set in oak boards, N marked
  { k: 'compass_inlay', title: 'Marquetry compass rose in oak boards', kind: 'floor', paint() {
    const im = mkI(S, WD, 3);
    for (let b = 0; b < 16; b++) { const off = (b * 37) % 56; for (let y = 0; y < 8; y++) for (let x = 0; x < S; x++) P(im, x, b * 8 + y, idx(WD, y === 0 ? 1 : (x + off) % 56 === 0 ? 1 : 3 + (hash(Math.floor((x + off) / 56), b, 9) < 0.3 ? 1 : 0))); }
    const c = 64;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const dx = x + 0.5 - c, dy = y + 0.5 - c, d = Math.hypot(dx, dy); if (d > 58) continue;
      let a = Math.atan2(dy, dx) + Math.PI / 2; a = (a + 6.2832) % 6.2832; const sec = a / (6.2832 / 16), k = Math.floor(sec), fr = sec - k, tier = k % 4 === 0 ? 50 : k % 2 === 0 ? 38 : 26;
      const tip = tier * (1 - Math.abs(fr - 0.5) * 2 * 0.0) * (1 - Math.abs(fr - 0.5) * 1.6);
      let col = null;
      if (d >= 54) col = d < 55.5 ? BZ[2] : WD[1]; else if (d >= 52) col = d < 53 ? BZ[4] : WD[0];
      else if (d < 15 && d >= 13) col = d < 14 ? BZ[4] : WD[1];
      else if (d < 13) col = WD[3 + (Math.floor(sec) % 2)];
      else if (d < tip) col = (k % 2 ? fr < 0.5 : fr >= 0.5) ? idx(WD, 5) : idx(WD, 1); else col = idx(WD, 2);
      if (col !== null) P(im, x, y, col); }
    for (let t = 0; t < 7; t++) { P(im, c, 4 + t, BZ[5]); P(im, c - 1, 6 + t * 0, BZ[3]); }
    for (let k = 0; k < 4; k++) { const an = k * Math.PI / 2; disc(im, Math.round(c + Math.sin(an) * 54), Math.round(c - Math.cos(an) * 54), 2, BZ, 4); }
    return im;
  } },
  // 23. slate tiles incised with big letter-signs: rows of one height, tiles of different widths, a few missing (dark gaps in the floor)
  { k: 'glyph_tiles', title: 'Slate tiles incised with large letter-signs', kind: 'floor', paint() {
    const im = mkI(S, ST, 2), rnd = rng(23), rows = [[32, 32, 32, 32], [48, 32, 48], [64, 32, 32], [32, 48, 48]];
    rows.forEach((ws, r) => { let x = r * 11 % 20; const y0 = r * 32; for (const w of ws) { const v = hash(x, r, 2), gone = (r * 7 + x) % 5 === 4 && w <= 48;
      for (let j = 0; j < 32; j++) for (let i = 0; i < w; i++) { let t = gone ? 2 : 3 + (v < 0.25 ? -1 : 0); if (j === 0 || i === w - 1) t += 1; if (j === 31 || i === 0) t = 1; if (j === 30 || i === 1) t -= 1; P(im, x + i, y0 + j, idx(ST, t)); }   // (a blank slate, worn smooth, a step down: never a black hole, which read as a gap in the floor's face)
      if (!gone) { const gx = Math.round((w - 20) / 2), pts = [[0, 0], [10, 0], [20, 0], [0, 10], [10, 10], [20, 10], [0, 20], [10, 20], [20, 20]], n = 3 + Math.floor(rnd() * 3); let a = pts[Math.floor(rnd() * 9)];
        for (let s = 0; s < n; s++) { let b; do b = pts[Math.floor(rnd() * 9)]; while (b === a); const ax = x + gx + a[0], ay = y0 + 6 + a[1], bx = x + gx + b[0], by = y0 + 6 + b[1];
          for (const [ox, oy, tt] of [[0, 0, 1], [1, 0, 1], [0, 1, 1], [-1, -1, 5]]) line(im, ax + ox, ay + oy, bx + ox, by + oy, ST[tt]); a = b; } }
      x += w; } });
    return im;
  } },
  // 24. one great carpet of tooled green leather: oak edge, gilt fillets, corner quatrefoils, a big ringed roundel with a bell
  { k: 'tooled_leather_floor', title: 'Great tooled leather field, gilt border, bell roundel', kind: 'floor', paint() {
    const im = mkI(S, WD, 2);
    for (let j = 0; j < S - 6; j++) for (let i = 0; i < S - 6; i++) { const t = 3 + (hash(i >> 2, j >> 2, 4) < 0.16 ? -1 : 0) - (j > S - 10 || i < 2 ? 1 : 0) + (j < 2 || i > S - 10 ? 1 : 0); P(im, 3 + i, 3 + j, idx(GR, t - 1)); }
    for (const m of [6, 10]) for (let i = m; i < S - 6 - m + 6; i++) { P(im, 3 + i, 3 + m, BZ[3]); P(im, 3 + i, S - 4 - m, BZ[2]); P(im, 3 + m, 3 + i, BZ[3]); P(im, S - 4 - m, 3 + i, BZ[4]); }
    for (const [cx, cy] of [[20, 20], [108, 20], [20, 108], [108, 108]]) { for (const [dx, dy] of [[-4, 0], [4, 0], [0, -4], [0, 4]]) disc(im, cx + dx, cy + dy, 3, BZ, 3); disc(im, cx, cy, 2, GR, 2); }
    for (let t = 28; t < 100; t += 8) for (const [x, y] of [[t, 15], [t, 112], [15, t], [112, t]]) { rect(im, x, y, 3, 3, BZ[3]); P(im, x + 1, y, BZ[5]); }
    disc(im, 64, 64, 36, BZ, 3, { d: -1 }); disc(im, 64, 64, 33, GR, 2);
    for (let a = 0; a < 12; a++) { const an = a * Math.PI / 6; disc(im, Math.round(64 + Math.cos(an) * 26), Math.round(64 + Math.sin(an) * 26), 4, BZ, 3, { d: -1 }); disc(im, Math.round(64 + Math.cos(an) * 26), Math.round(64 + Math.sin(an) * 26), 2, GR, 2); }
    disc(im, 64, 64, 17, BZ, 3); disc(im, 64, 64, 14, GR, 3);
    glyph(im, 59, 57, '..aab..|.aabbc.|.abbcc.|.abbcc.|aabbccd|abbbccd|dddddd.|...ee..', { a: BZ[6], b: BZ[5], c: BZ[4], d: BZ[3], e: BZ[2] });
    return im;
  } },
];
