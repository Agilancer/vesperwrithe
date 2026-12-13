// Surfaces, part D: seven stair faces. Each reads as a lit tread (and nosing) over a dark riser, repeating every step.
import { Img, idx, hash, E, Z, HP, ST, HL, WD, IR, EA, CP, GD, SL, BN, RU, DP, FL, LE, Tex, courses, paint, vary3, M, P, Gt, rect, canvas, box, streaks, rv, blob, glyph, td } from './_surfaces_kit.mjs';

const steps = (h, fn) => { for (let y0 = 0, n = 0; y0 < 64; y0 += h, n++) fn(y0, n); };

export const STAIRS = [
  // 16 px: bright stone tread, chips out of the nosing, a dark riser of laid blocks
  { k: 'stair_stone_chipped', title: 'Stone treads, chipped nosing', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(16, (y0, n) => {
      rect(im, 0, y0, 64, 1, ST[7]); rect(im, 0, y0 + 1, 64, 4, ST[5]); rect(im, 0, y0 + 5, 64, 1, ST[1]);
      for (let i = 0; i < 5; i++) rect(im, Math.floor(hash(i, n, 3) * 58), y0 + 2 + (i % 2), 4, 1, ST[4]);
      const off = (n * 13) % 64;
      rect(im, 0, y0 + 6, 64, 10, (i, j) => { const lx = (i + off) % 32; if (j === 9) return ST[0]; if (lx === 31) return ST[0]; return ST[j === 0 ? 1 : hash(Math.floor((i + off) / 32), n, 4) < 0.35 ? 1 : 2]; });
      for (let c = 0; c < 2; c++) { const cx = Math.floor(hash(c, n, 9) * 54) + 3; if (hash(c, n, 10) < 0.85) { rect(im, cx, y0, 5, 1, ST[1]); rect(im, cx + 1, y0 + 1, 3, 1, ST[2]); rect(im, cx + 1, y0 + 2, 2, 1, ST[3]); } }
    });
    return im;
  } },

  // 16 px: iron-shod nosing, oak tread with its grain along the step, riser of upright boards in shade
  { k: 'stair_oak_iron', title: 'Oak treads with iron nosing', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(16, (y0, n) => {
      rect(im, 0, y0, 64, 1, IR[5]); rect(im, 0, y0 + 1, 64, 2, IR[3]); rect(im, 0, y0 + 3, 64, 1, IR[0]);
      for (let x = 3; x < 64; x += 8) { rect(im, x, y0, 2, 2, IR[4]); P(im, x + 1, y0, IR[5]); }
      rect(im, 0, y0 + 4, 64, 4, (i, j) => (j === 0 ? WD[5] : WD[4])); streaks(im, 0, y0 + 5, 64, 3, WD, 4, 170 + n, 4, { len: [8, 18] });
      rect(im, 0, y0 + 8, 64, 1, WD[0]);
      const off = (n * 5) % 16;
      for (let x = 0; x < 64; x += 8) { const bx = (x + off) % 64; rect(im, bx, y0 + 9, 8, 7, (i, j) => (i === 0 ? WD[0] : i === 7 ? WD[2] : WD[1])); streaks(im, bx + 1, y0 + 10, 5, 5, WD, 1, 180 + n + x, 1, { v: true, len: [3, 4], dt: [1, 1] }); }
      rect(im, 0, y0 + 15, 64, 1, WD[0]);
    });
    return im;
  } },

  // 16 px: a riveted plate tread with diamond lugs over a riser plate in two rivet rows
  { k: 'stair_iron_tread', title: 'Riveted iron treads', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(16, (y0, n) => {
      rect(im, 0, y0, 64, 1, IR[5]); rect(im, 0, y0 + 1, 64, 5, IR[4]);
      for (let x = 0; x < 64; x += 8) { const bx = x + (n % 2) * 4; for (let j = 0; j < 2; j++) { rect(im, bx + 1, y0 + 2 + j * 2, 3, 1, IR[5]); P(im, bx + 4, y0 + 2 + j * 2, IR[2]); } }
      rect(im, 0, y0 + 6, 64, 1, IR[0]);
      rect(im, 0, y0 + 7, 64, 9, IR[3]); rect(im, 0, y0 + 7, 64, 1, IR[1]); rect(im, 0, y0 + 15, 64, 1, IR[0]);
      const sx = (n * 21 + 8) % 64; rect(im, sx, y0 + 7, 1, 9, IR[0]); rect(im, sx + 1, y0 + 8, 1, 7, IR[4]);
      for (let x = 4; x < 64; x += 12) { rv(im, x, y0 + 9, IR, { shadow: false }); }
      if (hash(n, 1, 12) < 0.6) { const rx = Math.floor(hash(n, 2, 12) * 40) + 10; blob(im, rx, y0 + 11, 'xxxx|xxx', RU[0]); blob(im, rx + 1, y0 + 11, 'xx', RU[1]); }
    });
    return im;
  } },

  // 16 px: a red runner with brass stair-rods at the nosing, worn through to the stone on some steps
  { k: 'stair_runner_red', title: 'Oxblood runner with brass rods', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(16, (y0, n) => {
      rect(im, 0, y0, 64, 1, CP[4]); rect(im, 0, y0 + 1, 64, 2, CP[3]); rect(im, 0, y0 + 3, 64, 2, CP[2]); rect(im, 0, y0 + 5, 64, 1, CP[1]);
      rect(im, 0, y0 + 6, 64, 1, GD[3]); rect(im, 0, y0 + 7, 64, 1, GD[2]); rect(im, 0, y0 + 8, 64, 1, GD[1]);         // the brass rod holding the pile at the nosing
      rect(im, 0, y0 + 9, 64, 6, CP[1]); rect(im, 0, y0 + 15, 64, 1, CP[0]);                                              // the riser
      for (let x = (n * 9) % 16; x < 64; x += 16) rect(im, x, y0 + 9, 2, 6, CP[0]);                                        // folds in the hang of the riser
      for (const bx of [6, 56]) { rect(im, bx, y0, 1, 6, GD[1]); rect(im, bx + 1, y0, 1, 6, GD[2]); rect(im, bx, y0 + 9, 2, 6, GD[1]); }   // braid down both edges
      for (const dx of [20, 38]) { rect(im, dx, y0 + 2, 2, 1, CP[4]); rect(im, dx - 1, y0 + 3, 4, 1, CP[1]); }
      for (const rx of [3, 60]) { rect(im, rx, y0 + 6, 2, 3, GD[0]); }                                                     // the rod's end-caps
      if (hash(n, 4, 17) < 0.7) { const wx = 12 + Math.floor(hash(n, 5, 17) * 30); rect(im, wx, y0, 7, 1, ST[4]); rect(im, wx + 1, y0 + 1, 5, 2, ST[3]); rect(im, wx + 2, y0 + 3, 3, 1, ST[2]); }
    });
    return im;
  } },

  // 16 px: a tread of two boards with a lipped nosing over a closed riser board, nailed at its ends
  { k: 'stair_plank', title: 'Plank steps with nailed risers', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(16, (y0, n) => {
      rect(im, 0, y0, 64, 1, WD[5]); rect(im, 0, y0 + 1, 64, 1, WD[4]); rect(im, 0, y0 + 2, 64, 1, WD[1]); rect(im, 0, y0 + 3, 64, 3, WD[4]); rect(im, 0, y0 + 6, 64, 1, WD[0]);
      streaks(im, 0, y0 + 1, 64, 1, WD, 4, 190 + n, 3, { len: [10, 22] }); streaks(im, 0, y0 + 3, 64, 3, WD, 4, 195 + n, 4, { len: [8, 20] });
      const j = (n * 23 + 9) % 64; rect(im, j, y0 + 3, 1, 3, WD[1]); rect(im, j, y0, 1, 2, WD[2]);                                     // a butt joint in the tread
      for (const nx of [j - 3, j + 3, (j + 31) % 64]) { P(im, nx, y0 + 4, IR[4]); }
      rect(im, 0, y0 + 7, 64, 9, WD[2]); rect(im, 0, y0 + 7, 64, 2, WD[1]); rect(im, 0, y0 + 15, 64, 1, WD[0]);                         // the riser: one board, shaded under the nosing
      streaks(im, 0, y0 + 9, 64, 5, WD, 2, 210 + n, 5, { len: [10, 24], dt: [-1, 1] });
      const rj = (n * 31 + 20) % 64; rect(im, rj, y0 + 7, 1, 9, WD[0]); rect(im, rj + 1, y0 + 9, 1, 6, WD[3]);
      for (const nx of [rj - 4, rj + 3, (rj + 30) % 64, (rj + 37) % 64]) { P(im, nx, y0 + 9, IR[4]); P(im, nx, y0 + 13, IR[3]); }
    });
    return im;
  } },

  // 16 px: stone tread over brick risers with oxblood stencils (bars and a bell outline), irregularly placed; nothing gold on the steps
  { k: 'stair_brick_stencil', title: 'Bricked risers with stencils', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(16, (y0, n) => {
      rect(im, 0, y0, 64, 1, ST[7]); rect(im, 0, y0 + 1, 64, 3, ST[5]); rect(im, 0, y0 + 4, 64, 1, ST[1]);
      for (let i = 0; i < 3; i++) rect(im, Math.floor(hash(i, n, 6) * 58), y0 + 2, 3, 1, ST[4]);
      rect(im, 0, y0 + 5, 64, 11, (i, j) => { const row = j < 5 ? 0 : 1; if (j === 4 || j === 9 || j === 10) return EA[1]; const ly = j < 5 ? j : j - 5, lx = (i + (row ? 6 : 0)) % 12, id = hash(Math.floor((i + (row ? 6 : 0)) / 12), row + n * 2, 8); if (lx === 11) return EA[1]; return EA[3 + (id < 0.25 ? -1 : id > 0.8 ? 1 : 0)]; });
      const bars = (x, k, wide) => { for (let q = 0; q < k; q++) { const bx = x + q * (wide ? 6 : 4); rect(im, bx, y0 + 7, 2, 7, (i) => (i === 1 ? CP[3] : CP[2])); if (hash(q, n + x, 31) < 0.35) rect(im, bx, y0 + 12, 2, 2, EA[3]); } };
      const bell = (x) => glyph(im, x, y0 + 7, '...x...|..xxx..|..xxx..|.xxxxx.|.xxxxx.|xxxxxxx|...x...', { x: CP[2] });
      if (n === 0) { bars(5, 3, false); } else if (n === 1) { bell(23); bars(52, 1, false); } else if (n === 2) { bars(37, 2, true); } else { bell(9); bars(30, 1, false); bars(46, 3, false); }
    });
    return im;
  } },

  // 16 px (one rise for every stair): a warm worn tread with a stepped hollow, a shaded one-course riser
  { k: 'stair_cut_dip', title: 'Cut-stone steps with a wear-dip', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(16, (y0, n) => {
      rect(im, 0, y0, 64, 6, (i, j) => { const e = Math.abs(i - 32 - (n ? 5 : 0)), dip = e < 8 ? 2 : e < 16 ? 1 : 0; let c = 4; if (j === 0) c = dip ? 5 : 6; else if (j <= dip) c = 3; else if (j === 5) c = 3; return HL[c]; });
      rect(im, 0, y0 + 6, 64, 1, HL[0]);
      rect(im, 0, y0 + 7, 64, 9, (i, j) => { const off = n ? 22 : 4, lx = (i + off) % 28, id = hash(Math.floor((i + off) / 28), n, 13); if (lx === 27 && j < 8) return ST[0]; if (j === 8) return ST[0]; if (j === 0) return ST[3]; return ST[2 + (id < 0.3 ? -1 : id > 0.8 ? 1 : 0)]; });
      for (let c = 0; c < 2; c++) { const x = Math.floor(hash(c, n, 21) * 50) + 4; blob(im, x, y0 + 10 + c * 2, 'xxx.|.xxxx|..xx', ST[1]); }
    });
    return im;
  } },
];
