// The Keep's surfaces, part D: seven stair faces. Every one rises 16 px a step (the game's tile step), four steps to the tile:
// a lit tread and its nosing over a shaded riser, repeating every 16 px.
import { Img, hash, idx, E, HL, ST, DP, WD, IR, CP, GD, MB, BN, BK, RU, M, P, Gt, rect, canvas, shift, box, streaks, rv, dome, poly, line, glyph, sd, vein } from './_surfaces_kit.mjs';

const steps = (fn) => { for (let n = 0; n < 4; n++) fn(n * 16, n); };

export const STAIRS = [
  // 1. Stone stairs under an oxblood runner held by brass rods; the stone shows either side, worn at the nosing
  { k: 'stair_runner_stone', title: 'Stone stair, oxblood runner and rods', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      rect(im, 0, y0, 64, 6, (i, j) => idx(HL, j === 0 ? 7 : j < 3 ? 6 : j === 3 ? 5 : j === 4 ? 4 : 2));
      rect(im, 0, y0 + 6, 64, 10, (i, j) => { const row = j < 5 ? 0 : 1, off = row ? 13 + n * 7 : 3 + n * 11, lx = (i + off) % 24; if (j === 4 || j === 9) return HL[1]; if (lx === 23) return HL[1]; const t = 3 - (j % 5 === 4 ? 1 : 0) + (lx === 22 ? 1 : 0); return idx(HL, j === 0 || j === 5 ? 2 : t); });
      if (hash(n, 1, 21) < 0.8) { const cx = 4 + Math.floor(hash(n, 2, 21) * 10); rect(im, cx, y0, 5, 1, HL[4]); rect(im, cx + 1, y0 + 1, 3, 1, HL[5]); }
      const RX0 = 12, RX1 = 52;
      rect(im, RX0, y0, RX1 - RX0, 6, (i, j) => { const e = Math.min(i, RX1 - RX0 - 1 - i); if (e < 2) return GD[1]; if (j === 0) return CP[4]; return CP[j < 3 ? 3 : 2]; });
      rect(im, RX0, y0 + 6, RX1 - RX0, 10, (i, j) => { const e = Math.min(i, RX1 - RX0 - 1 - i); if (e < 2) return j < 9 ? GD[0] : GD[1]; if (j < 2) return CP[0]; if (j === 9) return CP[3]; return CP[j > 6 ? 1 : 2]; });
      for (let x = RX0 + 6; x < RX1 - 4; x += 8) { rect(im, x, y0 + 2, 2, 2, GD[1]); P(im, x + 1, y0 + 2, GD[2]); }
      rect(im, RX0 - 1, y0 + 5, RX1 - RX0 + 2, 2, (i, j) => idx(GD, j === 0 ? 4 : 2)); rect(im, RX0 - 1, y0 + 7, RX1 - RX0 + 2, 1, GD[0]);
      for (const x of [RX0 - 3, RX1 + 1]) { rect(im, x, y0 + 4, 3, 5, IR[3]); P(im, x + 1, y0 + 5, IR[5]); P(im, x, y0 + 8, IR[1]); }
      if (n % 2 === 0) { const wx = 24 + n * 3; rect(im, wx, y0 + 3, 7, 2, CP[1]); rect(im, wx + 1, y0 + 4, 5, 1, CP[0]); }
    });
    return im;
  } },

  // 2. The stair of a newel turret: the newel at the west, steps wedged into it, each riser shaded deeper where the step narrows
  { k: 'stair_newel', title: 'Newel-stair treads in a turret', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      rect(im, 11, y0, 53, 16, (i, j) => {
        const x = i + 11; let t = x < 26 ? 2 : x < 44 ? 3 : 4;
        if (j === 0) t += 3; else if (j === 1) t += 2; else if (j === 2) t += 1; else if (j < 4) t += 1; else if (j === 4) t -= 1; else if (j > 13) t -= 2; else if (j > 11) t -= 1;
        const jx = 30 + Math.round((n % 2 ? 6 : -4) + (j - 5) * 0.5); if (j > 4 && j < 15 && (x === jx)) t = 1;
        return idx(HL, t);
      });
      if (hash(n, 3, 22) < 0.9) rect(im, 40 + n * 3, y0, 6, 1, HL[5]);
      rect(im, 0, y0, 12, 16, (i, j) => { const u = (i + 0.5) / 12, t = u < 0.12 ? 1 : u < 0.3 ? 2 : u < 0.55 ? 3 : u < 0.78 ? 4 : u < 0.92 ? 3 : 2; if (j === 0) return idx(HL, 1); if (j === 1) return idx(HL, t + 2); if (j === 2) return idx(HL, t - 1); return idx(HL, t); });
      for (let x = 0; x < 12; x++) P(im, x, y0 + 15, HL[0]);
      rect(im, 9, y0 + 3, 3, 12, HL[0]);
    });
    return im;
  } },

  // 3. Carved oak stairs: a waxed tread, a bull-nose, the riser carved with a running vine-scroll between fillets
  { k: 'stair_oak_carved', title: 'Carved oak stair', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      rect(im, 0, y0, 64, 5, (i, j) => idx(WD, j === 0 ? 5 : j === 1 ? 4 : j === 2 ? 4 : j === 3 ? 3 : 1));
      streaks(im, 0, y0 + 1, 64, 2, WD, 4, 120 + n, 4, { len: [8, 18], dt: [1, 1] });
      rect(im, 0, y0 + 5, 64, 11, (i, j) => idx(WD, j === 0 ? 0 : j === 10 ? 0 : 2));
      rect(im, 0, y0 + 6, 64, 1, WD[3]); rect(im, 0, y0 + 14, 64, 1, WD[1]);
      const off = (n * 5) % 16;
      for (let x = 0; x < 64; x++) { const y = y0 + 10 + Math.round(2.4 * Math.sin(((x + off) / 16) * 6.2832)); P(im, x, y, WD[4]); P(im, x, y + 1, WD[3]); P(im, x, y + 2, WD[0]); }
      for (let c = 0; c < 4; c++) { const cx = ((c * 16 + 4 - off) % 64 + 64) % 64, cy = y0 + 8; rect(im, cx, cy, 3, 3, WD[4]); P(im, cx + 1, cy + 1, WD[1]); P(im, cx + 2, cy, WD[5]); P(im, cx - 1, cy + 3, WD[3]); }
    });
    return im;
  } },

  // 4. Cold stone steps with an angle-iron nosing, domed rivets, the riser two courses of dark stone
  { k: 'stair_iron_nosed', title: 'Stone stair, iron-nosed', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      rect(im, 0, y0, 64, 6, (i, j) => idx(ST, j === 0 ? 6 : j < 3 ? 5 : 4));
      rect(im, 0, y0 + 6, 64, 3, (i, j) => idx(IR, j === 0 ? 4 : j === 1 ? 3 : 1));
      for (let x = 4; x < 64; x += 10) { P(im, x, y0 + 6, IR[5]); P(im, x + 1, y0 + 6, IR[5]); P(im, x, y0 + 7, IR[2]); P(im, x + 1, y0 + 7, IR[4]); }
      rect(im, 0, y0 + 9, 64, 7, (i, j) => { const off = (n * 9) % 22, lx = (i + off) % 22; if (j === 6) return DP[0]; if (j === 0) return DP[0]; if (lx === 21) return DP[0]; return idx(DP, (lx > 17 ? 4 : 3) - (j > 4 ? 1 : 0)); });
      const cx = 8 + Math.floor(hash(n, 4, 23) * 40); rect(im, cx, y0, 4, 1, ST[3]); rect(im, cx + 1, y0 + 1, 2, 1, ST[4]);
      for (const x of [4 + (n * 10) % 20, 34 + n * 3]) for (let j = 0; j < 4; j++) P(im, x, y0 + 9 + j, RU[0]);
    });
    return im;
  } },

  // 5. Marble steps worn down in the middle: the nosing dips two pixels where every foot lands, a hairline crack, veins on the risers
  { k: 'stair_marble_worn', title: 'Worn marble steps', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      const dip = (x) => { const d = Math.abs(sd(x - 30 - (n % 2) * 4)); return d < 8 ? 2 : d < 15 ? 1 : 0; };
      for (let x = 0; x < 64; x++) { const d = dip(x);
        for (let j = 0; j < 16; j++) { let c;
          if (j < d) c = MB[2];
          else { const k = j - d; c = k === 0 ? MB[7] : k < 3 ? MB[6] : k === 3 ? MB[5] : k === 4 ? MB[3] : idx(MB, 3 - (j > 12 ? 1 : 0) + ((x + n * 11) % 32 === 31 ? -2 : 0)); }
          P(im, x, y0 + j, c); } }
      for (let x = 0; x < 64; x++) P(im, x, y0 + 15, MB[0]);
      vein(im, 6 + n * 13, y0 + 8, 9, 40 + n, MB[4], 1);
    });
    vein(im, 40, 2, 11, 7, MB[1], 3); vein(im, 12, 34, 9, 8, MB[1], 2);
    return im;
  } },

  // 6. Stone treads over plaster risers painted with a diaper of lozenges, oxblood and black with a gold heart
  { k: 'stair_painted', title: 'Stair with painted risers', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      rect(im, 0, y0, 64, 5, (i, j) => idx(HL, j === 0 ? 6 : j < 3 ? 5 : j === 3 ? 4 : 3));
      rect(im, 0, y0 + 5, 64, 1, HL[1]);
      rect(im, 0, y0 + 6, 64, 10, (i, j) => { const u = ((i + (n % 2) * 8) % 16) - 8, v = j - 5, d = Math.abs(u) + Math.abs(v) * 1.6; if (j === 9) return HL[1]; if (d < 7 && d >= 5.6) return GD[1]; if (d < 5.6) return d < 2 ? GD[2] : CP[d < 4 ? 2 : 1]; return IR[j < 2 ? 2 : 1]; });
      rect(im, 0, y0 + 15, 64, 1, HL[2]);
      const cx = 14 + Math.floor(hash(n, 6, 24) * 30); rect(im, cx, y0, 4, 1, HL[3]);
    });
    return im;
  } },

  // 7. A ramp of boards for the carts and the sick: boards laid up the slope, a cleat nailed across every 16 px, mud and wear between
  { k: 'stair_board_ramp', title: 'Board ramp with cleats', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      rect(im, 0, y0, 64, 5, (i, j) => idx(WD, j === 0 ? 5 : j < 3 ? 4 : j === 3 ? 3 : 1));
      for (let x = 6; x < 64; x += 14) { rect(im, x, y0 + 1, 2, 2, IR[3]); P(im, x + 1, y0 + 1, IR[5]); }
      rect(im, 0, y0 + 5, 64, 11, (i, j) => { const b = Math.floor((i + n * 3) / 8), lx = (i + n * 3) % 8; if (j < 2) return WD[0]; if (lx === 0) return WD[0]; return idx(WD, 2 + (hash(b, n, 25) < 0.3 ? -1 : 0) + (lx === 7 ? 1 : 0)); });
      for (let b = 0; b < 8; b++) { const x = ((b * 8 - n * 3) % 64 + 64) % 64; streaks(im, x + 1, y0 + 7, 6, 8, WD, 2, 130 + b + n * 9, 2, { v: true, len: [3, 6], dt: [-1, 1] }); }
      if (n % 2) { rect(im, 20, y0 + 11, 9, 3, WD[1]); rect(im, 22, y0 + 10, 5, 1, WD[1]); }
    });
    return im;
  } },
];
