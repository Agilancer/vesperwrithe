// Oubliette surfaces, part D: seven stairs. Every one shows a 16 px rise: a lit tread band over a dark riser, repeating each step.
//  23 stair_worn        Worn stone treads, dished       dished hollow in each tread, riser of laid blocks
//  24 stair_wet         Wet steps with a trickle        water film on the nosing, a runnel over each edge, slime at the foot
//  25 stair_spiral      Spiral stair treads             curved nosings, radial joints that step round, a newel shadow
//  26 stair_iron_grate  Iron-grated steps               open bar tread over a black open riser with a stringer
//  27 stair_plank       Plank treads on stringers       oak tread, iron nails, open riser, worn pale at the nosing
//  28 stair_rope_beam   Log risers lashed with rope     squared beam nosing, round log riser, rope lashing every 16 px
//  29 stair_rock_cut    Chiselled rock stair            steps hacked from the rock: tool marks, uneven nosing, a seep
import { Img, idx, hash, ST, DP, IR, GR, BN, MI, RU, WD, BK, RG, M, P, Gt, rect, hl, vl, canvas, line, blob, fb, rnd, crack } from './_surfaces_kit.mjs';

const steps = (fn) => { for (let n = 0; n < 4; n++) fn(n * 16, n); };

export const STAIRS = [
  { k: 'stair_worn', title: 'Worn stone treads, dished', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      const dip = 14 + Math.floor(hash(n, 1, 5) * 30);
      for (let x = 0; x < 64; x++) { const d = Math.max(0, 1 - Math.abs(x - dip) / 12); hl(im, x, y0, 1, ST[7]); P(im, x, y0 + 1, ST[6]); P(im, x, y0 + 2, ST[5]); P(im, x, y0 + 3, d > 0.4 ? ST[3] : ST[4]); P(im, x, y0 + 4, d > 0.1 ? ST[2] : ST[3]); P(im, x, y0 + 5, ST[0]); }
      const off = (n * 13) % 32;
      for (let j = 0; j < 10; j++) for (let x = 0; x < 64; x++) { const lx = (x + off) % 32; P(im, x, y0 + 6 + j, j === 9 ? ST[0] : lx === 31 ? ST[0] : j === 0 ? ST[1] : (hash(Math.floor((x + off) / 32), n, 4) < 0.4 ? ST[2] : ST[3]) - 0 + 0); }
      for (let x = 0; x < 64; x++) if (Gt(im, x, y0 + 7) !== ST[0] && (x + off) % 32 > 24) P(im, x, y0 + 7, ST[4]);
      const cx = Math.floor(hash(n, 2, 9) * 50) + 4; hl(im, cx, y0, 4, ST[1]); hl(im, cx + 1, y0 + 1, 2, ST[2]);
    });
    return im;
  } },

  { k: 'stair_wet', title: 'Wet steps with a trickle', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      for (let x = 0; x < 64; x++) { P(im, x, y0, ST[7]); P(im, x, y0 + 1, ST[6]); P(im, x, y0 + 2, ST[5]); P(im, x, y0 + 3, ST[4]); P(im, x, y0 + 4, ST[2]); P(im, x, y0 + 5, ST[0]); }
      const gx = 6 + ((n * 19) % 40);
      hl(im, gx, y0 + 1, 14, MI[2]); hl(im, gx + 2, y0 + 2, 8, MI[1]); hl(im, gx + 1, y0, 7, BN[1]);
      for (let j = 0; j < 10; j++) for (let x = 0; x < 64; x++) { const lx = (x + n * 9) % 32; P(im, x, y0 + 6 + j, j === 9 || lx === 31 ? DP[0] : j === 0 ? DP[1] : j < 5 ? DP[2] : DP[1]); }
      const rx = gx + 6; for (let j = 0; j < 9; j++) { P(im, rx, y0 + 6 + j, MI[1]); if (j % 3 < 2) P(im, rx + 1, y0 + 6 + j, MI[2]); }
      for (let x = 0; x < 64; x++) if (hash(Math.floor(x / 6), n, 3) < 0.3) { P(im, x, y0 + 15, GR[2]); P(im, x, y0 + 14, GR[1]); }
    });
    return im;
  } },

  { k: 'stair_spiral', title: 'Spiral stair round a newel', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      for (let x = 0; x < 64; x++) { const side = x < 32 ? -1 : 1, sag = Math.round(Math.abs(Math.sin((x - 32) / 32 * Math.PI)) * 0) + (x < 32 ? Math.round((32 - x) / 32 * 3) : Math.round((x - 32) / 32 * -3)) ;
        for (let j = 0; j < 16; j++) { const y = y0 + j + sag + (n % 2 ? 0 : 0); let c;
          if (j === 0) c = ST[7]; else if (j < 4) c = ST[5]; else if (j === 4) c = ST[3]; else if (j === 5) c = ST[0]; else c = j < 9 ? DP[2] : j < 14 ? DP[1] : DP[0]; P(im, x, y, c); } }
      // radial joints on the tread and a block joint in the riser
      for (let k = 0; k < 3; k++) { const x = (n * 9 + k * 21) % 64; vl(im, x, y0 + 2, 3, ST[2]); }
    });
    // the newel: a round stone post the steps wind round, lit on its right, with a drum joint every 16
    for (let y = 0; y < 64; y++) for (let i = 0; i < 12; i++) { const u = (i + 0.5) / 12, t = u < 0.12 ? 1 : u < 0.3 ? 2 : u < 0.55 ? 3 : u < 0.8 ? 4 : u < 0.92 ? 5 : 3; P(im, 26 + i, y, y % 16 === 15 ? ST[0] : ST[t]); }
    for (let y = 0; y < 64; y += 16) { hl(im, 25, y, 14, ST[5]); hl(im, 25, y + 1, 14, ST[3]); }
    return im;
  } },

  { k: 'stair_iron_grate', title: 'Iron-grated steps', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      for (let x = 0; x < 64; x++) { P(im, x, y0, IR[5]); P(im, x, y0 + 1, IR[4]); P(im, x, y0 + 2, x % 4 < 2 ? IR[3] : DP[0]); P(im, x, y0 + 3, x % 4 < 2 ? IR[2] : DP[0]); P(im, x, y0 + 4, IR[1]); P(im, x, y0 + 5, IR[0]); }
      for (let j = 6; j < 16; j++) for (let x = 0; x < 64; x++) P(im, x, y0 + j, DP[0]);
      for (let x = 0; x < 64; x += 16) { const bx = (x + n * 5) % 64; for (let j = 6; j < 16; j++) { P(im, bx, y0 + j, IR[3]); P(im, bx + 1, y0 + j, IR[1]); } }
      hl(im, 0, y0 + 12, 64, IR[1]); hl(im, 0, y0 + 11, 64, IR[3]);
      if (hash(n, 5, 5) < 0.7) { const rx = 6 + Math.floor(hash(n, 6, 5) * 44); blob(im, rx, y0 + 2, 'xxx|xxx', RU[0]); P(im, rx + 1, y0 + 2, RU[1]); }
    });
    return im;
  } },

  { k: 'stair_plank', title: 'Plank treads with riser boards', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      const jx = (n * 23 + 9) % 64;
      for (let x = 0; x < 64; x++) { P(im, x, y0, WD[5]); for (let j = 1; j < 4; j++) P(im, x, y0 + j, WD[4]); P(im, x, y0 + 4, WD[3]); P(im, x, y0 + 5, WD[1]); P(im, x, y0 + 6, WD[0]); }
      vl(im, jx, y0 + 1, 4, WD[0]); vl(im, (jx + 31) % 64, y0 + 1, 4, WD[0]);
      const r = rnd(n + 60); for (let k = 0; k < 3; k++) hl(im, Math.floor(r() * 50), y0 + 2 + (k % 2), 6 + Math.floor(r() * 8), WD[3]);
      for (const nx of [(jx + 3) % 64, (jx + 34) % 64]) { P(im, nx, y0 + 2, IR[4]); P(im, nx + 1, y0 + 2, IR[2]); }
      // riser: two horizontal boards, nailed, the upper in the tread's shadow
      for (let x = 0; x < 64; x++) { for (let j = 7; j < 16; j++) { const board = j < 12 ? 0 : 1; P(im, x, y0 + j, j === 11 || j === 15 ? WD[0] : j === 7 ? WD[0] : (j < 9 ? WD[1] : WD[2])); } }
      for (let x = 0; x < 64; x += 16) { const nx = (x + n * 5) % 64; P(im, nx, y0 + 9, IR[3]); P(im, nx + 1, y0 + 9, IR[1]); P(im, nx, y0 + 13, IR[3]); P(im, nx + 1, y0 + 13, IR[1]); }
      hl(im, (jx + 10) % 64, y0 + 10, 9, WD[3]); hl(im, (jx + 40) % 64, y0 + 14, 7, WD[3]);
    });
    return im;
  } },

  { k: 'stair_rope_beam', title: 'Log risers lashed with rope', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      for (let x = 0; x < 64; x++) { P(im, x, y0, WD[5]); P(im, x, y0 + 1, WD[4]); P(im, x, y0 + 2, WD[3]); P(im, x, y0 + 3, WD[2]); P(im, x, y0 + 4, WD[0]); }
      // the log riser: a round log, lit at the top right, split at times
      for (let j = 5; j < 16; j++) for (let x = 0; x < 64; x++) { const u = (j - 5) / 10; P(im, x, y0 + j, idx(BK, u < 0.2 ? 4 : u < 0.5 ? 3 : u < 0.8 ? 2 : 1)); }
      for (let k = 0; k < 3; k++) hl(im, Math.floor(hash(k, n, 7) * 50), y0 + 8 + k, 7, BK[1]);
      // rope lashings round tread and log, every 16
      for (const x of [(4 + n * 5) % 64, (36 + n * 5) % 64]) for (let j = 0; j < 14; j++) { P(im, x, y0 + 2 + j, RG[j % 3 === 0 ? 1 : 3]); P(im, x + 1, y0 + 2 + j, RG[2]); P(im, x + 2, y0 + 2 + j, RG[j % 3 === 1 ? 3 : 1]); }
    });
    return im;
  } },

  { k: 'stair_rock_cut', title: 'Chiselled rock stair', kind: 'stair', paint() {
    const im = new Img(64, 64), R = [DP[0], DP[1], DP[2], DP[3], ST[2], ST[3], ST[4], ST[5]];
    steps((y0, n) => {
      for (let x = 0; x < 64; x++) { const wob = Math.round(Math.sin((x + n * 7) / 5.5) * 0.7 + hash(Math.floor(x / 5), n, 1) * 1.4), t0 = y0 + wob;
        for (let j = 0; j < 16; j++) { const y = y0 + j, d = y - t0; let c; if (d < 0) c = R[1]; else if (d < 1) c = ST[7]; else if (d < 3) c = R[6]; else if (d < 5) c = R[4]; else if (d === 5) c = R[0]; else c = (j > 12 ? R[1] : R[2]); P(im, x, y, c); } }
      const r = rnd(n + 77); for (let k = 0; k < 5; k++) { const x = Math.floor(r() * 56), y = y0 + 6 + Math.floor(r() * 8); line(im, x, y, x + 3, y + 2, R[1]); line(im, x + 1, y, x + 4, y + 2, R[4]); }
      for (let k = 0; k < 3; k++) hl(im, Math.floor(r() * 50), y0 + 2, 4, R[5]);
    });
    for (let j = 0; j < 14; j++) { P(im, 40 + Math.round(Math.sin(j / 3)), 20 + j, MI[1]); if (j % 4 < 2) P(im, 41, 20 + j, MI[2]); }
    return im;
  } },
];
