// Surfaces, part C: five ceilings.
import { Img, idx, hash, E, HP, ST, HL, WD, IR, EA, CP, GD, SL, BN, RU, DP, FL, BZ, Tex, courses, paint, vary3, M, P, Gt, rect, canvas, box, streaks, rv, blob, glyph, td } from './_surfaces_kit.mjs';

const sd = (a) => ((((Math.round(a) + 32) % 64) + 64) % 64) - 32;
const bark = E.bark;

export const CEILINGS = [
  { k: 'joists_boards', title: 'Oak joists and boards', kind: 'ceiling', paint() {
    const t = courses(new Tex(64, 64), [[64, Array(8).fill(8), 0]], { jy: 0 });
    const im = paint(t, WD, { base: 2, joint: 0, top: 0, east: 1, vary: vary3(101, 0.3, 0.7) });
    for (let b = 0; b < 8; b++) streaks(im, b * 8 + 1, 0, 6, 64, WD, 2, 110 + b, 3, { v: true, len: [6, 14] });
    for (const y0 of [4, 36]) {
      // shadow the beam throws on the boards
      for (let x = 0; x < 64; x++) for (let j = 14; j < 17; j++) { const c = Gt(im, x, y0 + j), i = WD.indexOf(c); if (i > 0) P(im, x, y0 + j, WD[Math.max(0, i - (j < 16 ? 2 : 1))]); }
      box(im, 0, y0, 64, 14, WD, 4, { hi: 2, lo: 1, t: (i, j) => (j >= 11 ? -1 : 0) });
      streaks(im, 0, y0 + 2, 64, 9, WD, 4, 120 + y0, 7, { len: [8, 18] });
      rect(im, 0, y0 + 13, 64, 1, WD[1]);
      for (const kx of [14, 47]) { rect(im, kx, y0 + 5, 4, 3, WD[2]); rect(im, kx + 1, y0 + 5, 2, 1, WD[1]); rect(im, kx, y0 + 7, 4, 1, WD[5]); }
      for (let x = 0; x < 64; x += 8) { P(im, x + 3, y0 + 3, IR[4]); P(im, x + 4, y0 + 3, IR[5]); P(im, x + 3, y0 + 4, IR[2]); P(im, x + 4, y0 + 4, IR[3]); }
    }
    return im;
  } },

  { k: 'groin_vault', title: 'Groin-vault brick web', kind: 'ceiling', paint() {
    const im = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const q = sd(x - y) * 0.7071, r = sd(x + y) * 0.7071, aq = Math.abs(q), ar = Math.abs(r);
      if (aq < 3.3 || ar < 3.3) {
        const m = Math.min(aq, ar), s = aq < ar ? q : r;
        P(im, x, y, ST[4 + (m < 1.2 ? 1 : 0) + (m > 2.4 ? (s > 0 ? 0 : -1) : 0) - (aq < 3.3 && ar < 3.3 ? 0 : 0)]);
        continue;
      }
      const u = sd(x - 32), v = sd(y - 32), horiz = Math.abs(v) >= Math.abs(u), side = horiz ? 0 : u > 0 ? 1 : -1;
      const a = horiz ? y : x, b = horiz ? x : y, row = a >> 2, ly = a & 3, lx = (b + (row & 1) * 4) & 7;
      const joint = ly === 3 || lx === 7, id = hash(row, (b + (row & 1) * 4) >> 3, horiz ? 3 : 4);
      let tn = 3 + (id < 0.2 ? -1 : id > 0.8 ? 1 : 0) + side;
      if (joint) tn = 1 + (side > 0 ? 1 : 0); else if (ly === 0) tn += 1;
      // the shadow a rib throws on the web beside it
      if (Math.min(aq, ar) < 4.6) tn -= 1;
      P(im, x, y, HL[Math.max(0, tn)]);
    }
    for (const [cx, cy] of [[32, 32], [0, 0]]) for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) {
      const d = Math.hypot(x + 0.5, y + 0.5); if (d > 6.6) continue;
      const nz = Math.sqrt(Math.max(0, 1 - (d / 6.6) ** 2)), l = ((x + 0.5) * 0.45 - (y + 0.5) * 0.55) / 6.6 + nz * 0.7;
      let c = ST[l > 0.8 ? 6 : l > 0.5 ? 5 : l > 0.2 ? 4 : 3]; if (d > 6) c = ST[1];
      if (d < 3.2) c = BZ[l > 0.8 ? 6 : l > 0.5 ? 5 : l > 0.2 ? 4 : 3]; if (d >= 3.2 && d < 4) c = ST[2];
      P(im, cx + x, cy + y, c);
    }
    return im;
  } },

  { k: 'iron_jack_arch', title: 'Iron beams and brick jack arches', kind: 'ceiling', paint() {
    const im = new Img(64, 64);
    for (const x0 of [10, 42]) for (let x = 0; x < 22; x++) {
      const u = (x / 21) * 2 - 1, s = Math.round(6 * (1 - u * u));
      for (let y = 0; y < 64; y++) {
        const yy = y + s, row = yy >> 3, ly = yy & 7, lx = (x + (row & 1) * 6) % 12, id = hash(row, Math.floor((x + (row & 1) * 6) / 12), 7);
        let tn = 3 + (id < 0.22 ? -1 : id > 0.8 ? 1 : 0);
        if (ly === 7 || lx === 11) tn = 1; else if (ly === 0) tn += 1;
        if (x < 3) tn -= 1; if (x > 18) tn -= 0;
        P(im, x0 + x, y, HL[Math.max(0, tn)]);
      }
    }
    for (const x0 of [0, 32]) {
      rect(im, x0, 0, 10, 64, (i, j) => (i === 0 ? IR[2] : i === 1 ? IR[4] : i === 2 ? IR[1] : i === 7 ? IR[1] : i === 8 ? IR[5] : i === 9 ? IR[3] : IR[2] + 0));
      rect(im, x0 + 3, 0, 4, 64, IR[3]); rect(im, x0 + 6, 0, 1, 64, IR[2]); rect(im, x0 + 3, 0, 1, 64, IR[4]);
      for (let y = 4; y < 64; y += 16) { rv(im, x0 + 3, y, IR, { shadow: false }); rv(im, x0 + 5, y + 8, IR, { shadow: false }); }
      // a splice plate
      box(im, x0 + 1, 26, 8, 14, IR, 3, { hi: 2, lo: 1, e: 1 });
      for (const [a, b] of [[2, 28], [6, 28], [2, 35], [6, 35]]) rv(im, x0 + a, b, IR);
    }
    return im;
  } },

  { k: 'coffered_timber', title: 'Coffered timber ceiling', kind: 'ceiling', paint() {
    const im = canvas(WD, 2);
    for (let cy = 0; cy < 2; cy++) for (let cx = 0; cx < 2; cx++) {
      const x0 = cx * 32, y0 = cy * 32, kind = (cx + cy) % 2;
      // frame: raised beams on the north and west edges of the coffer
      box(im, x0, y0, 32, 32, WD, 3, { hi: 1, lo: 0 });
      // recessed panel: dark under the north and west lips, light on the south and east
      const px0 = x0 + 5, py0 = y0 + 5, pw = 22, ph = 22;
      rect(im, px0, py0, pw, ph, (i, j) => { let c = kind ? CP[1] : WD[2]; if (j < 2 || i < 1) c = kind ? CP[0] : WD[1]; else if (j >= ph - 1) c = kind ? CP[2] : WD[3]; else if (i >= pw - 1) c = kind ? CP[2] : WD[3]; return c; });
      rect(im, x0 + 4, y0 + 4, 24, 1, WD[5]); rect(im, x0 + 4, y0 + 27, 24, 1, WD[1]); rect(im, x0 + 4, y0 + 4, 1, 24, WD[3]); rect(im, x0 + 27, y0 + 4, 1, 24, WD[5]);
      // dark seam between coffers
      rect(im, x0 + 31, y0, 1, 32, WD[0]); rect(im, x0, y0 + 31, 32, 1, WD[0]);
      if (!kind) streaks(im, px0 + 2, py0 + 3, 18, 17, WD, 2, 130 + cx * 3 + cy, 4, { len: [5, 12] });
      // rosette at the middle
      const mx = x0 + 16, my = y0 + 16;
      if (kind === 0) { for (let a = 0; a < 8; a++) { const an = (a / 8) * 6.283, X = Math.round(mx + Math.cos(an) * 5), Y = Math.round(my + Math.sin(an) * 5); rect(im, X - 1, Y - 1, 2, 2, GD[2]); P(im, X, Y - 1, GD[3]); } }
      for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const d = Math.hypot(x, y); if (d > 3.2) continue; const l = (x - y) / 4.5; P(im, mx + x, my + y, GD[d > 2.6 ? 1 : l > 0.5 ? 4 : l > 0 ? 3 : 2]); }
      if (kind === 1) glyph(im, mx - 3, my - 9, '...g...|..gg...|.ggGg..', {});
    }
    // iron studs at the crossings of the frame
    for (const [x, y] of [[0, 0], [32, 0], [0, 32], [32, 32]]) { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) < 4) P(im, x + i, y + j, IR[i > 0 && j <= 0 ? 4 : i <= 0 && j > 0 ? 1 : 3]); }
    return im;
  } },

  { k: 'sooty_rafters', title: 'Soot-black rafters with chain rings', kind: 'ceiling', paint() {
    const t = courses(new Tex(64, 64), [[8, [32, 32], 0], [8, [32, 32], 14], [8, [32, 32], 4], [8, [32, 32], 22], [8, [32, 32], 9], [8, [32, 32], 27], [8, [32, 32], 0], [8, [32, 32], 18]]);
    const im = paint(t, bark, { base: 2, joint: 0, top: 1, east: 0, vary: vary3(141, 0.3, 0.7) });
    // rafters, blackened with smoke toward the ridge (the top of the tile)
    for (const x0 of [6, 38]) { box(im, x0, 0, 12, 64, WD, 2, { hi: 0, lo: 0, e: 1, w: 1, t: (i, j) => (i > 6 ? 0 : 0) });
      rect(im, x0, 0, 12, 64, (i, j) => { const dy = Math.min(j, 64 - j) + 0, soot = j < 14 || j > 54 ? -1 : 0; return idx(WD, (i === 0 ? 0 : i === 11 ? 3 : i < 3 ? 1 : i > 9 ? 3 : 2) + soot); });
      streaks(im, x0 + 2, 0, 8, 64, WD, 2, 150 + x0, 4, { v: true, len: [8, 20], dt: [-1, 0] });
      for (let y = 6; y < 64; y += 21) { P(im, x0 + 3, y, IR[4]); P(im, x0 + 4, y, IR[5]); P(im, x0 + 3, y + 1, IR[2]); P(im, x0 + 4, y + 1, IR[3]); } }
    // a collar tie across
    box(im, 0, 28, 64, 9, WD, 2, { hi: 1, lo: 1, t: (i, j) => (j > 6 ? -1 : 0) });
    streaks(im, 0, 30, 64, 5, WD, 2, 160, 5, { len: [8, 16], dt: [-1, 0] });
    // staple, chain and the ring it carries
    const ring = (cx, cy) => { for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > 4.1 && d < 5.6) { const l = (x - y) / 7; P(im, cx + x, cy + y, IR[d > 5 ? (l > 0.2 ? 4 : 1) : l > 0.3 ? 5 : l > -0.2 ? 3 : 2]); } else if (d >= 5.6 && d < 6.4 && x - y < 3) P(im, cx + x, cy + y, bark[0]); } };
    const link = (x, y) => { P(im, x - 1, y, IR[2]); P(im, x, y, IR[4]); P(im, x + 1, y, IR[3]); P(im, x - 1, y + 1, IR[1]); P(im, x + 1, y + 1, IR[2]); P(im, x, y + 2, IR[1]); };
    rect(im, 31, 2, 3, 3, IR[3]); rect(im, 33, 2, 1, 3, IR[5]);
    for (let y = 5; y < 17; y += 3) link(32, y);
    ring(32, 23);
    rect(im, 59, 40, 3, 3, IR[3]); rect(im, 61, 40, 1, 3, IR[5]);
    for (let y = 43; y < 51; y += 3) link(60, y);
    ring(60, 56);
    return im;
  } },
];
