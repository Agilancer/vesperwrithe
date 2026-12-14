// Cinder surfaces, part E: stairs. Every tile is four 16 px steps stacked: a tread (6 rows, lit top) over its riser (10 rows), the rise being the one 16 px step the game climbs.
//  ci_stair_brick_nosing | ci_stair_ribbed_plate | ci_stair_coalshed | ci_stair_slag | ci_stair_flue_rail | ci_stair_iron_ladder
import { P, idx, hash, lift, mkI, plate, bolt, rust, rect, chip, DP, EA, BK, IR, WD, AS, OB, ST, E } from './_surfaces_kit.mjs';

const steps = (f) => { for (let n = 0; n < 4; n++) f(n * 16, n); };
// a brick step: tread of brick-on-edge (a worn dip in the middle of each 32), riser of two courses of brick
function brickStep(im, y0, n, o = {}) {
  const R = o.R || EA, tone = o.tone ?? 2;
  for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) {
    let t;
    if (j < 6) { const bx = (x + n * 5) % 8, d = Math.max(0, 1 - Math.abs(((x + n * 9) % 32) - 16) / 12); t = tone + 0.8 + (j === 0 ? 0.6 : j > 3 ? -0.7 : 0) + d * 0.7 * (j > 0 && j < 5 ? 1 : 0); if (bx === 0 && j > 0) t = 0.6 + 0.8; }
    else if (j === 6) t = 0.4;
    else if (j === 15) t = 0.3;
    else { const row = j < 11 ? 0 : 1, jy = j - 7 - row * 4 - (row ? 0 : 0), bx = (x + n * 7 + row * 6) % 12; t = tone - 0.2 + (hash(Math.floor((x + n * 7 + row * 6) / 12), row + n * 2, 5) < 0.3 ? 0.6 : 0) + (j === 7 || j === 11 ? 0.5 : 0); if (bx === 0 || j === 10 || j === 14) t = 0.9 + 0.6; }
    P(im, x, y0 + j, idx(R, t));
  }
}

export const PART_E = [
  // 1. clinker brick steps with a worn cast-iron nosing along the lip, the iron scuffed bright by boots
  { k: 'ci_stair_brick_nosing', title: 'Brick steps with a worn iron nosing', kind: 'stair', paint() {
    const im = mkI(64, EA, 2);
    steps((y0, n) => { brickStep(im, y0, n, { tone: 1.9 });
      for (let x = 0; x < 64; x++) { P(im, x, y0, idx(IR, 4.2)); P(im, x, y0 + 1, idx(IR, 3)); P(im, x, y0 + 2, idx(IR, 1.2)); if (x % 16 === 7) { P(im, x, y0, idx(IR, 5)); P(im, x + 1, y0, idx(IR, 5)); } }
      rust(im, (n * 19 + 6) % 56, y0 + 3, 3, 2); });
    return im;
  } },
  // 2. cast-iron stair plate: ribs across the tread for grip (a 2 px rib every 4), a plain ribbed riser plate, bolts on the riser at each end
  { k: 'ci_stair_ribbed_plate', title: 'Ribbed cast-iron stair plates', kind: 'stair', paint() {
    const im = mkI(64, IR, 1);
    steps((y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let t;
      if (j < 6) { const xi = x % 4; t = 2 + (j === 0 ? 1.8 : j > 4 ? -1 : 0) + (xi === 0 ? 1 : xi === 1 ? 0.5 : xi === 3 ? -0.8 : 0); }
      else if (j === 6) t = 0.4; else if (j === 15) t = 0.3; else { const xi = x % 16; t = 1.7 + (xi < 2 ? -1 : xi < 4 ? 1.3 : xi === 4 ? 0.4 : xi > 12 ? -0.5 : 0); }
      P(im, x, y0 + j, idx(IR, t)); }
      for (const x of [4, 58]) bolt(im, x, y0 + 9, IR, 3.6); rust(im, (n * 17 + 12) % 50, y0 + 7, 5, 2); });
    return im;
  } },
  // 3. the coal-shed stair: oak treads burnt black on top, the wear showing pale oak in the middle where feet fall, boarded risers
  { k: 'ci_stair_coalshed', title: 'Charred coal-shed treads with worn oak showing', kind: 'stair', paint() {
    const im = mkI(64, BK, 2);
    steps((y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { const g = hash((x + n * 5) >> 3, y0 + j, 6 + n); let t, R = BK;
      if (j < 6) { t = 2 + (j === 0 ? 1.2 : j > 3 ? -0.8 : 0) + (g < 0.2 ? -0.5 : 0); const wx = (x + n * 11) % 32; if (wx > 8 && wx < 24 && j > 0 && j < 5) { R = WD; t = 0.9 + (wx > 12 && wx < 20 ? 0.5 : 0) + (j === 1 ? 0.4 : 0); } }
      else if (j === 6) t = 0.4; else if (j === 15) t = 0.3; else { t = 1.7 + (g < 0.2 ? -0.5 : 0) + ((x + n * 9) % 16 === 0 ? -1.2 : 0) + (j === 7 ? 0.4 : 0); }
      P(im, x, y0 + j, idx(R, t)); }
      for (const x of [10, 26, 42, 58]) bolt(im, x, y0 + 9, IR, 2.6); });
    return im;
  } },
  // 4. cast slag-block steps: a block a step, its tread glazed along the crown with black glass, the riser jointed every 24
  { k: 'ci_stair_slag', title: 'Cast slag-block steps with a glazed tread', kind: 'stair', paint() {
    const im = mkI(64, IR, 1);
    steps((y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let t, R = IR;
      if (j < 6) { t = 1.9 + (j === 0 ? 1.2 : j > 3 ? -0.7 : 0) + (hash(x >> 3, y0 + j, 4) < 0.14 ? -0.4 : 0); const gx = (x + n * 13) % 40; if (gx > 4 && gx < 20 && j > 0 && j < 4) { R = OB; t = 0.8 + (j === 1 ? 1.2 : 0.3) + (gx > 15 ? 0.5 : 0); } }
      else if (j === 6) t = 0.4; else if (j === 15) t = 0.3; else { const jx = (x + n * 11) % 24; t = 1.6 + (j === 7 ? 0.5 : 0) + (jx === 0 ? -1.2 : jx === 23 ? 0.5 : 0); }
      P(im, x, y0 + j, idx(R, t)); } });
    return im;
  } },
  // 5. a brick stair with a flue-pipe handrail: a 4 thick pipe run with a collar, held off the wall on cast stand-offs, one every 32
  { k: 'ci_stair_flue_rail', title: 'Brick steps behind a flue-pipe handrail', kind: 'stair', paint() {
    const im = mkI(64, EA, 2);
    steps((y0, n) => { brickStep(im, y0, n, { tone: 1.9 });
      const yr = y0 - 10; // the rail run for this step, 10 over its tread, running on into the next tile
      for (let u = 0; u < 4; u++) for (let x = 0; x < 64; x++) P(im, x, yr + u, idx(IR, [4.2, 3.2, 2, 0.8][u] + ((x % 32 > 13 && x % 32 < 17) ? 0.6 : 0)));
      for (const x of [13, 45]) { rect(im, x, yr - 1, 5, 6, (i, j) => idx(IR, i === 4 ? 4.4 : i === 0 ? 1.4 : 3.2)); }
      for (const x of [6, 38]) { for (let y = yr + 4; y < y0 + 2; y++) for (let i = 0; i < 3; i++) P(im, x + i, y, idx(IR, [2, 3.4, 4.2][i])); rect(im, x - 1, y0 + 2, 5, 2, (i, j) => idx(IR, j === 0 ? 4.2 : 1)); bolt(im, x, y0 + 2, IR, 5); }
      rust(im, 8, y0 + 4, 3, 2); });
    return im;
  } },
  // 6. a steep iron ladder-stair, seen flat: two cheeks, flat treads 4 thick with a gap between, the dark of the well behind
  { k: 'ci_stair_iron_ladder', title: 'Steep iron ladder-stair of open flat treads', kind: 'stair', paint() {
    const im = mkI(64, DP, 0);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) P(im, x, y, idx(DP, 0.7 + (((x >> 3) + (y >> 3)) % 2 ? 0.4 : 0)));
    steps((y0, n) => { for (let j = 0; j < 5; j++) for (let x = 4; x < 60; x++) P(im, x, y0 + 8 + j, idx(IR, [4.4, 3.4, 2.6, 1.6, 0.6][j] + (x > 55 ? 0.5 : 0) + (x % 8 === 0 && j < 3 ? -0.6 : 0)));
      for (const x of [14, 38]) { rect(im, x, y0 + 13, 3, 3, (i, j) => idx(IR, i === 2 ? 3.8 : 1.4)); } });
    for (const x0 of [0, 58]) for (let y = 0; y < 64; y++) for (let i = 0; i < 6; i++) P(im, x0 + i, y, idx(IR, [1, 2.4, 3, 3, 3.8, 1][i] + (y % 16 === 10 && i > 0 && i < 5 ? 0.8 : 0)));
    for (let y = 2; y < 64; y += 16) for (const x of [1, 59]) bolt(im, x + 1, y + 8, IR, 4.6);
    return im;
  } },
];
