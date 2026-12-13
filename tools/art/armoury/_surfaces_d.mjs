// Surfaces, part D: seven stair faces (tread and riser bands that repeat).
import { Img, idx, hash, E, Z, HP, ST, HL, WD, IR, EA, CP, GD, SL, BN, RU, DP, FL, LE, Tex, courses, paint, vary3, M, P, Gt, rect, canvas, box, streaks, rv, blob, glyph, td } from './_surfaces_kit.mjs';

// run `fn(y0)` for each step of height h
const steps = (h, fn) => { for (let y0 = 0, n = 0; y0 < 64; y0 += h, n++) fn(y0, n); };

export const STAIRS = [
  { k: 'stair_stone_chipped', title: 'Stone treads, chipped nosing', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(16, (y0, n) => {
      rect(im, 0, y0, 64, 1, ST[6]); rect(im, 0, y0 + 1, 64, 3, ST[5]); rect(im, 0, y0 + 4, 64, 1, ST[1]);
      // grit on the tread
      for (let i = 0; i < 6; i++) { const x = Math.floor(hash(i, n, 3) * 60); rect(im, x, y0 + 2, 3, 1, ST[4]); }
      // riser blocks, vertical joints staggered per step
      const off = (n * 13) % 64, bw = 21;
      rect(im, 0, y0 + 5, 64, 11, (i, j) => { const lx = (i + off) % 32; const base = 3 + (hash(Math.floor((i + off) / 32), n, 4) < 0.3 ? -1 : 0); if (lx === 31) return ST[1]; if (j === 10) return ST[2]; if (j === 0) return ST[2]; return idx(ST, base + (lx === 30 ? 1 : 0)); });
      // chips out of the lit nosing: the dark of the riser shows through
      for (let c = 0; c < 2; c++) { const cx = Math.floor(hash(c, n, 9) * 56) + 2; if (hash(c, n, 10) < 0.8) { rect(im, cx, y0, 4, 1, ST[2]); rect(im, cx + 1, y0 + 1, 2, 1, ST[3]); rect(im, cx + 2, y0 + 2, 2, 1, ST[4]); } }
    });
    return im;
  } },

  { k: 'stair_oak_iron', title: 'Oak treads with iron nosing', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(16, (y0, n) => {
      rect(im, 0, y0, 64, 1, IR[5]); rect(im, 0, y0 + 1, 64, 1, IR[4]); rect(im, 0, y0 + 2, 64, 1, IR[2]);
      for (let x = 3; x < 64; x += 8) { P(im, x, y0, IR[5]); P(im, x + 1, y0, IR[5]); P(im, x, y0 + 1, IR[3]); P(im, x + 1, y0 + 1, IR[4]); }
      rect(im, 0, y0 + 3, 64, 5, (i, j) => (j === 0 ? WD[5] : j === 4 ? WD[1] : WD[4])); streaks(im, 0, y0 + 4, 64, 3, WD, 4, 170 + n, 5, { len: [8, 18] });
      rect(im, 0, y0 + 8, 64, 8, WD[3]);
      const off = (n * 5) % 16; for (let x = 0; x < 64; x += 16) { const bx = (x + off) % 64; rect(im, bx, y0 + 8, 1, 8, WD[1]); rect(im, bx + 1, y0 + 8, 1, 8, WD[4]); rect(im, bx + 2, y0 + 8, 6, 8, (i, j) => (i === 5 ? WD[4] : WD[3])); }
      rect(im, 0, y0 + 8, 64, 1, WD[2]); rect(im, 0, y0 + 15, 64, 1, WD[1]);
      streaks(im, 0, y0 + 9, 64, 6, WD, 3, 180 + n, 4, { v: true, len: [3, 5] });
      for (let x = 4; x < 64; x += 16) { const bx = (x + off) % 64; P(im, bx + 3, y0 + 10, IR[4]); P(im, bx + 3, y0 + 13, IR[3]); }
    });
    return im;
  } },

  { k: 'stair_iron_tread', title: 'Riveted iron treads', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(8, (y0, n) => {
      rect(im, 0, y0, 64, 1, IR[5]);
      rect(im, 0, y0 + 1, 64, 2, (i, j) => (((i >> 1) + n) % 2 === 0 ? (j === 0 ? IR[4] : IR[3]) : IR[2]));
      rect(im, 0, y0 + 3, 64, 1, IR[1]);
      rect(im, 0, y0 + 4, 64, 4, IR[2]); rect(im, 0, y0 + 7, 64, 1, IR[0]);
      for (let x = 3 + (n % 2) * 4; x < 64; x += 8) rv(im, x, y0 + 4, IR, { shadow: false });
      for (const sx of [(n % 2) * 16 + 6]) { rect(im, sx, y0 + 4, 1, 3, IR[0]); rect(im, sx + 1, y0 + 4, 1, 3, IR[3]); }
      if (hash(n, 1, 12) < 0.5) { const rx = Math.floor(hash(n, 2, 12) * 40) + 5; rect(im, rx, y0 + 5, 4, 2, RU[1]); rect(im, rx + 1, y0 + 5, 2, 1, RU[2]); }
    });
    return im;
  } },

  { k: 'stair_worn_marble', title: 'Worn marble steps', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(16, (y0, n) => {
      rect(im, 0, y0, 64, 1, BN[2]);
      rect(im, 0, y0 + 1, 64, 5, BN[1]);
      // the dip worn by feet in the middle of the tread: stepped hollow, one tone down
      for (let x = 12; x < 52; x++) { const e = Math.abs(x - 32); const d = e < 8 ? 3 : e < 14 ? 2 : e < 20 ? 1 : 0; if (d >= 1) rect(im, x, y0 + 1, 1, d + 1, ST[5]); if (d >= 3) rect(im, x, y0 + 1, 1, d, ST[4]); }
      rect(im, 0, y0 + 6, 64, 1, BN[0]);
      rect(im, 0, y0 + 7, 64, 9, BN[1]); rect(im, 0, y0 + 15, 64, 1, BN[0]);
      // veins and a hairline crack
      for (let v = 0; v < 2; v++) { const vx = Math.floor(hash(v, n, 14) * 50) + 4, vy = y0 + 8 + Math.floor(hash(v, n, 15) * 4); for (let s = 0; s < 9; s++) { P(im, vx + s, vy + (s >> 2), ST[4]); P(im, vx + s, vy + (s >> 2) + 1, BN[2]); } }
      if (n % 2 === 0) { const cx = 40 + n * 3; for (let s = 0; s < 7; s++) P(im, cx + (s % 2), y0 + 8 + s, ST[3]); }
    });
    return im;
  } },

  { k: 'stair_plank', title: 'Plank steps, aged', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(16, (y0, n) => {
      // tread board with end seams
      rect(im, 0, y0, 64, 7, (i, j) => (j === 0 ? WD[4] : j === 6 ? WD[0] : WD[3])); streaks(im, 0, y0 + 1, 64, 5, WD, 3, 190 + n, 6, { len: [7, 16] });
      const sx = (n * 23 + 9) % 64; rect(im, sx, y0, 1, 7, WD[0]);
      for (const nx of [sx + 3, sx - 5]) { rect(im, nx, y0 + 2, 2, 1, IR[3]); P(im, nx + 1, y0 + 2, IR[4]); rect(im, nx, y0 + 4, 2, 1, IR[3]); }
      // the gap below the tread, then two riser boards laid flat
      rect(im, 0, y0 + 7, 64, 1, EA[0]);
      rect(im, 0, y0 + 8, 64, 4, (i, j) => (j === 0 ? WD[3] : j === 3 ? WD[1] : WD[2])); rect(im, 0, y0 + 12, 64, 1, EA[1]);
      rect(im, 0, y0 + 13, 64, 3, (i, j) => (j === 0 ? WD[3] : j === 2 ? WD[0] : WD[2]));
      streaks(im, 0, y0 + 9, 64, 2, WD, 2, 200 + n, 3, { len: [6, 12], dt: [-1, 1] });
      const sy = (n * 31 + 20) % 64; rect(im, sy, y0 + 8, 1, 4, WD[0]); rect(im, (sy + 29) % 64, y0 + 13, 1, 3, WD[0]);
    });
    return im;
  } },

  { k: 'stair_brick_stencil', title: 'Bricked risers with stencilled numerals', kind: 'stair', paint() {
    const im = new Img(64, 64), G = { x: CP[3], y: CP[4] };
    const num = ['###|.#.|.#.|.#.|###', '###.###|.#..#.#|.#..#.#|.#..#.#|###.###'];
    steps(16, (y0, n) => {
      rect(im, 0, y0, 64, 1, ST[6]); rect(im, 0, y0 + 1, 64, 3, ST[4]); rect(im, 0, y0 + 4, 64, 1, ST[1]);
      for (let i = 0; i < 4; i++) rect(im, Math.floor(hash(i, n, 6) * 58), y0 + 2, 3, 1, ST[3]);
      rect(im, 0, y0 + 5, 64, 11, (i, j) => { const row = j < 5 ? 0 : 1; if (j === 4 || j === 9 || j === 10) return HL[1]; const ly = j < 5 ? j : j - 5; const lx = (i + (row ? 6 : 0)) % 12; const id = hash(Math.floor((i + (row ? 6 : 0)) / 12), row + n * 2, 8); if (lx === 11) return HL[1]; return HL[3 + (id < 0.25 ? -1 : id > 0.8 ? 1 : 0) + (ly === 0 ? 1 : 0)]; });
      // a tally painted through a stencil: n + 1 oxblood bars, one for each step of the flight
      for (let k = 0; k <= n; k++) { const bx = 8 + k * 5; rect(im, bx, y0 + 7, 2, 7, (i, j) => (i === 1 ? CP[4] : CP[3])); if (hash(k, n, 31) < 0.4) rect(im, bx, y0 + 12, 2, 2, HL[3]); }
      // a stencilled bell once in a while
      if (n % 2 === 1) glyph(im, 46, y0 + 7, '...x...|..xxx..|..xxx..|.xxxxx.|.xxxxx.|xxxxxxx|...x...', { x: GD[3] });
    });
    return im;
  } },

  { k: 'stair_cut_dip', title: 'Cut-stone steps with a wear-dip', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps(32, (y0, n) => {
      // warm, boot-polished tread with a hollow worn in the middle
      rect(im, 0, y0, 64, 9, (i, j) => { const e = Math.abs(i - 32), dip = e < 7 ? 3 : e < 13 ? 2 : e < 19 ? 1 : 0; let c = 3; if (j === 0) c = 5 - (dip ? 1 : 0); else if (j <= 1 + dip) c = 2 + (dip > 1 && j === 1 + dip ? 1 : 0) - (dip === 3 && j > 1 ? 1 : 0); else c = 3; return HL[Math.max(0, Math.min(7, c))]; });
      rect(im, 0, y0 + 9, 64, 1, HL[1]);
      // two courses of cut blocks in the riser, the lower shifted
      rect(im, 0, y0 + 10, 64, 22, (i, j) => { const row = j < 11 ? 0 : 1, ly = j < 11 ? j : j - 11, off = row ? 14 : (n ? 22 : 4); const lx = (i + off) % 28, id = hash(Math.floor((i + off) / 28), row + n * 2, 13); if (lx === 27 && ly < 10) return ST[1]; if (ly === 10) return ST[1]; if (ly === 0) return ST[4]; return ST[3 + (id < 0.3 ? -1 : id > 0.8 ? 1 : 0) - (ly > 8 ? 1 : 0)]; });
      for (let c = 0; c < 2; c++) { const x = Math.floor(hash(c, n, 21) * 50) + 4, y = y0 + 14 + c * 11; blob(im, x, y, 'xxx.|.xxxx|..xx', ST[2]); }
    });
    return im;
  } },
];
