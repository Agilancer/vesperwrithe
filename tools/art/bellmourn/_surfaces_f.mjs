// Bellmourn surfaces, part F: six stairs (64 px, four 16 px steps each: a lit tread, a riser, the shadow under the nosing).
//  stair_dipped_stone | stair_oak_spindles | stair_ladder_loft | stair_stone_handrail | stair_cathedral_worn | stair_cobble_ramp
import { mkI, P, G, rect, field, idx, hash, lift, beam, runs, stone, ST2, WO, HA, EAR, DE, IRN, GRS, BK, E } from './_surfaces_kit.mjs';
const steps = (im, f) => { for (let n = 0; n < 4; n++) f(n * 16, n); };

export const PART_F = [
  // 30. town steps of limestone: each tread dipped in the middle by a century of feet (paler where it is worn), a rounded nosing, ashlar riser with a joint, damp green in the angle
  { k: 'stair_dipped_stone', title: 'Limestone steps, treads dipped by wear', kind: 'stair', paint() {
    const im = mkI(64, ST2, 2), F = field(401, 64, 4, 3);
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let t, R = ST2;
      if (j < 7) { const dip = Math.max(0, 1 - Math.abs(((x + n * 9) % 32) - 16) / 11); t = 4.6 + (j === 0 ? 1.2 : 0) + (j > 4 ? -0.8 : 0) + dip * (j > 0 && j < 5 ? 0.9 : 0) + (F(x, y0 + j) > 0.5 ? -0.5 : 0); }
      else if (j < 15) { t = 3 + (j === 7 ? -1.2 : 0) + (j > 12 ? -0.6 : 0) + (((x + n * 11) % 32) === 0 ? -1.6 : 0) + (((x + n * 11) % 32) === 31 ? 0.5 : 0); if (j > 11 && F(x * 2, y0) > 0.15) { R = GRS; t = 1.8; } }
      else { t = 0.5; } P(im, x, y0 + j, idx(R, t)); } });
    return im;
  } },
  // 31. an oak stair: plank treads with a bullnose, boarded risers, turned spindles standing in front of it every 32 px (a bead, a vase, a bead)
  { k: 'stair_oak_spindles', title: 'Oak treads and risers, turned spindles', kind: 'stair', paint() {
    const im = mkI(64, WO, 2);
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { const g = hash((x / 10) | 0, y0 + j, 6 + n); let t;
      if (j < 6) t = 3.6 - (j > 3 ? 0.8 : 0) + (j === 0 ? 1 : 0) + (g < 0.2 ? -0.6 : 0); else if (j < 8) t = j === 6 ? 1.6 : 2.2; else if (j < 15) t = 2.4 + (g < 0.2 ? -0.6 : 0) + (j === 8 ? -0.6 : 0) + (x % 16 === 0 ? -0.6 : 0); else t = 0.3; P(im, x, y0 + j, idx(WO, t)); } });
    const prof = [1, 2, 2, 3, 3, 4, 4, 3, 2, 2, 3, 4, 5, 5, 4, 3]; // half-widths down one 16 px step: bead, neck, vase, neck
    for (const cx of [14, 46]) for (let y = 0; y < 64; y++) { const w = prof[y % 16] + 1, hw = w >> 1; for (let i = -hw - 1; i <= hw; i++) { const f = (i + hw + 1) / (w + 1); P(im, cx + i, y, idx(WO, f < 0.2 ? 0.8 : f < 0.45 ? 2.4 : f < 0.7 ? 4 : 5.2 - (f > 0.9 ? 1.4 : 0))); } }
    for (const cx of [14, 46]) for (let y = 0; y < 64; y += 16) { rect(im, cx - 3, y, 6, 2, (i, j) => idx(WO, j === 0 ? 4.8 : 2.4)); }
    return im;
  } },
  // 32. a loft ladder-stair: two oak stringers, flat treads let into them, the dark of the loft showing through the open risers, treads polished pale at the middle
  { k: 'stair_ladder_loft', title: 'Open loft ladder-stair of oak treads', kind: 'stair', paint() {
    const im = mkI(64, DE, 1);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const g = hash(x >> 3, y >> 3, 2); P(im, x, y, idx(DE, 1 + (g < 0.3 ? 0.8 : 0))); }
    steps(im, (y0, n) => { for (let j = 0; j < 6; j++) for (let x = 0; x < 64; x++) { const worn = Math.max(0, 1 - Math.abs(x - 32) / 18); const g = hash((x / 8) | 0, y0 + j, 4); P(im, x, y0 + j, idx(WO, [4.4, 4, 3.4, 3, 2.2, 1][j] + worn * (j < 4 ? 0.9 : 0) + (g < 0.2 ? -0.5 : 0))); }
      for (let x = 0; x < 64; x++) { lift(im, x, y0 + 6, -1); P(im, x, y0 + 6, idx(DE, 0.4)); } });
    for (const x0 of [0, 58]) { for (let y = 0; y < 64; y++) for (let i = 0; i < 6; i++) { const g = hash(y >> 3, i + x0, 3); P(im, x0 + i, y, idx(WO, [1.4, 2.6, 3, 3, 3.4, 0.8][i] + (g < 0.2 ? -0.5 : 0))); } for (let y = 4; y < 64; y += 16) { P(im, x0 + 2, y, IRN[4]); P(im, x0 + 3, y, IRN[2]); } }
    return im;
  } },
  // 33. granite steps with a wrought-iron handrail: round balusters every 16 px standing on each tread, a flat rail 11 px above it (it runs on into the step above), the steps ashlar with a lit nosing
  { k: 'stair_stone_handrail', title: 'Stone steps behind an iron rail and balusters', kind: 'stair', paint() {
    const im = mkI(64, ST2, 2);
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let t; if (j < 6) t = 4 + (j === 0 ? 1.4 : j > 3 ? -0.7 : 0); else if (j < 15) t = 2.8 + (j === 6 ? -1.2 : 0) + (j > 12 ? -0.5 : 0) + (((x + n * 13) % 24) === 0 ? -1.4 : 0); else t = 0.4; P(im, x, y0 + j, idx(ST2, t)); } });
    for (let n = 0; n < 4; n++) { const y0 = n * 16, yr = y0 - 11; // the rail of this step, lying along the tread's length
      for (let x = 0; x < 64; x++) { P(im, x, yr, IRN[5]); P(im, x, yr + 1, IRN[4]); P(im, x, yr + 2, IRN[2]); lift(im, x, yr + 3, -1); }
      for (let x = 6; x < 64; x += 16) for (let y = yr + 3; y < y0 + 3; y++) { const sw = y > yr + 5 && y < yr + 9; P(im, x, y, IRN[3]); P(im, x + 1, y, IRN[5]); P(im, x + 2, y, IRN[1]); if (sw) { P(im, x - 1, y, IRN[2]); P(im, x + 3, y, IRN[1]); } }
      for (let x = 6; x < 64; x += 16) { rect(im, x - 1, y0 + 3, 5, 2, (i, j) => IRN[j === 0 ? 4 : 1]); } } // the foot plate bolted to the stone
    return im;
  } },
  // 34. the cathedral steps: long shallow treads of sandstone, a worn hollow at the centre of every tread (pale, dished) and the edges untouched, riser blocks with a fine joint, a rolled nosing
  { k: 'stair_cathedral_worn', title: 'Sandstone cathedral steps, worn at the centre', kind: 'stair', paint() {
    const im = mkI(64, HA, 4), F = field(411, 64, 4, 3);
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { const c = Math.max(0, 1 - Math.abs(x - 32) / 20); let t;
      if (j < 8) t = 5 + (j === 0 ? 1.3 : j === 1 ? 0.4 : 0) - (j > 5 ? 1 : 0) + (j > 1 && j < 7 ? c * 1.0 : 0) - (j > 1 && j < 7 && c > 0.05 && c < 0.25 ? 0.7 : 0) + (F(x, y0 + j) > 0.5 ? -0.5 : 0) + (((x + n * 21) % 64) === 0 && j > 0 ? -1.6 : 0); else if (j < 15) t = 3.4 + (j === 8 ? -1.4 : 0) - c * 0.4 + (j > 12 ? -0.5 : 0) + (((x + n * 7) % 24) === 0 ? -1.6 : 0) + (j === 9 ? 0.8 : 0); else t = 1; P(im, x, y0 + j, idx(HA, t)); } });
    return im;
  } },
  // 35. a cobbled ramp-stair: round cobbles of every size laid behind a kerb of long squared stones of unequal length, each kerb stone dished along its lip, mud in the joints
  { k: 'stair_cobble_ramp', title: 'Cobbled steps with worn kerb stones', kind: 'stair', paint() {
    const im = mkI(64, EAR, 1);
    steps(im, (y0, n) => {
      for (const [yy, hh] of [[0, 5], [5, 4]]) { let x = -((n * 5 + yy * 3) % 9); while (x < 64) { const w = 6 + Math.floor(hash(x + 20, n * 2 + yy, 3) * 7), c = hash(x + 9, yy + n, 5); stone(im, x, y0 + yy, w, hh, c < 0.65 ? ST2 : HA, 3.6 + (c - 0.5) * 1.2, { cut: 1 }); x += w; } }
      for (let x = 0; x < 64; x++) P(im, x, y0 + 9, idx(EAR, 1));
      let x = -((n * 17) % 40); for (const w of [20, 36, 24, 30]) { stone(im, x, y0 + 9, w - 1, 6, ST2, 3.8, { cut: 1 }); for (let i = 4; i < w - 5; i++) lift(im, x + i, y0 + 10, 0.8); x += w; }
      for (let x2 = 0; x2 < 64; x2++) P(im, x2, y0 + 15, DE[0]);
    });
    return im;
  } },
];
