// Barracks surfaces, part A: stone and lime-wash walls with their own bonds.
//  bk_stone_flemish (256) | bk_stone_english_band (128) | bk_officers_chipped (128) | bk_limewash_quoin (128) | bk_stable_boarding | bk_bunk_pegwall (128) | bk_mess_dado (128) | bk_brick_stretcher
import { dt, P, G, rect, idx, hash, lift, field, mkI, SLATE, LIME, DEAL, OLDDEAL, BRICK, MORT, E, blk, lay, courses, fit, bt, chip, patch, nail, plank, wash, scatter, IR, wrap } from './_surfaces_kit.mjs';

// scrubbed stone over a torus: a face step per block (b -1, b, b +1 by hash), drag marks of a scrubbing brush, the odd chipped arris
const stoneBlock = (b, seed, o = {}) => (r, n, x, w, y, h) => {
  const hh = hash(r, n, seed), t = bt(hh, b, o.lo ?? 0.18, o.hi ?? 0.84);
  const drag = hash(n, r, seed + 5) < 0.5 && w > 12, dj = 3 + Math.floor(hash(r, n, seed + 7) * (h - 6)), dx = 2 + Math.floor(hash(n, r, seed + 8) * (w - 12));
  return [SLATE, t, { cut: hash(r, n, seed + 3) < 0.07 ? 3 : 0, cutR: hash(n, r, seed + 4) < 0.5, f: (i, j) => (drag && j === dj && i > dx && i < dx + 7 ? -1 : 0), ...o }];
};

export const PART_A = [
  // 1. THE signature wall: Flemish stretcher-and-header, 16 x 8 stretchers with 8 x 8 headers between them, each course stepped half a period so a header sits over a stretcher's middle
  { k: 'bk_stone_flemish', title: 'Scrubbed slate stone, stretchers and headers alternating', kind: 'wall', paint() {
    const S = 256, im = mkI(S, SLATE, 0), rows = Array.from({ length: 32 }, (_, r) => ({ h: 8, w: [...Array(10).fill([16, 8]).flat(), 16], off: (r % 2) * 12 + (r % 8 === 5 ? 0 : 0) }));
    lay(im, 0, rows, (r, n, x, w, y, h) => { const hd = w === 8, b = hd ? 2 : 2, hh = hash(r, n, 11); return [SLATE, hd ? (hh < 0.35 ? 3 : 2) : bt(hh, b, 0.1, 0.8), { m: 0, cut: hh > 0.93 ? 3 : 0, cutR: hash(n, r, 3) < 0.5, f: (i, j) => (!hd && hash(r, n, 15) < 0.5 && j === 4 && i > 3 && i < 10 ? -1 : 0) }]; });
    return im;
  } },
  // 2. English bond: a course of all stretchers (16 long), a course of all headers (8 square), with a lime-washed band across the middle chipped to the stone
  { k: 'bk_stone_english_band', title: 'English-bond stone with a chipped lime-wash band', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SLATE, 0), rows = Array.from({ length: 16 }, (_, r) => ({ h: 8, w: Array(r % 2 ? 16 : 8).fill(r % 2 ? 8 : 16), off: r % 2 ? 0 : (r >> 1) % 2 * 8 }));
    lay(im, 0, rows, (r, n, x, w) => [SLATE, bt(hash(r, n, 21), 2, 0.2, 0.85), { cut: hash(r, n, 23) < 0.06 ? 3 : 0 }]);
    const top = (x) => 40 + Math.floor(hash(x >> 2, 1, 31) * 5), bot = (x) => 90 - Math.floor(hash(x >> 2, 2, 31) * 7);
    wash(im, S, (x, y) => y >= top(x) && y < bot(x), scatter(S, 14, 35, 80, 24, 5, 14, 4).filter((r) => r[1] > 44), { st: [[20, 86, 8], [78, 84, 9]], seed: 7, strokes: 8, crack: [[44, 50, 14]] });
    return im;
  } },
  // 3. an officers' house: lime-wash over coursed stone, wearing through in 3 to 14 px patches (a heavy band low down, a few high), the stone showing in running bond under
  { k: 'bk_officers_chipped', title: "Officers' lime-wash chipped back to stone", kind: 'wall', paint() {
    const S = 128, im = mkI(S, SLATE, 0), rows = courses(S, 16, 8, [24, 16, 28, 20, 12, 24], (r) => Math.floor(hash(r, 3, 41) * 30), 41);
    lay(im, 0, rows, stoneBlock(2, 43));
    wash(im, S, null, [...scatter(S, 70, 47, 118, 36, 6, 20, 8), ...scatter(S, 8, 48, 50, 90, 3, 7, 4)], { b: 2, seed: 3, strokes: 6, ghost: true, st: [[14, 30, 14], [100, 52, 12]], crack: [[60, 8, 18]] });
    return im;
  } },
  // 4. a scrubbed lime-wash panel with a quoin column down its east end: stones long (30) and short (20) alternate, 16 high, bevelled, the lime showing beside the short ones
  { k: 'bk_limewash_quoin', title: 'Lime-wash panel with slate quoin ends', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SLATE, 2);
    wash(im, S, (x, y) => x < 100, [...scatter(S, 14, 53, 124, 20, 3, 8, 3).filter((r) => r[0] < 92)], { b: 2, seed: 5, strokes: 10, st: [[24, 8, 12], [70, 40, 14]], crack: [[40, 70, 16]] });
    for (let k = 0; k < 8; k++) { const long = k % 2 === 0, w = long ? 30 : 20; blk(im, 98 + (30 - w), k * 16, w, 16, SLATE, bt(hash(k, 1, 55), 2, 0.25, 0.8), { rim: 1, low: 1 }); if (!long) for (let j = 0; j < 16; j++) for (let i = 0; i < 10; i++) P(im, 98 + i, k * 16 + j, idx(LIME, j === 15 ? 1 : 2)); }
    return im;
  } },
  // 5. stable boarding: upright deal boards 8 wide in a pale scrubbed ladder of steps, a rail 8 deep at 32, a kick board of two horizontal boards at the foot
  { k: 'bk_stable_boarding', title: 'Deal stable boarding with a rail and a kick board', kind: 'wall', paint() {
    const S = 64, im = mkI(S, DEAL, 1);
    for (let b = 0; b < 8; b++) { const t = dt(hash(b, 2, 61)); plank(im, b * 8, 0, 8, 28, DEAL, t, { seed: b + 62, knot: b % 3 === 1 ? [3, 9 + b * 2] : null }); plank(im, b * 8, 36, 8, 18, DEAL, dt(hash(b, 9, 61)), { seed: b + 72 }); }
    plank(im, 0, 28, S, 8, OLDDEAL, 4, { vert: false, seed: 64, seam: 2 }); for (const x of [4, 20, 36, 52]) { nail(im, x, 31, IR, 4); }
    plank(im, 0, 54, S, 5, DEAL, 3, { vert: false, seed: 65, sh: 4 }); plank(im, 0, 59, S, 5, DEAL, 2, { vert: false, seed: 66, sh: 9 });
    for (const x of [10, 30, 50]) nail(im, x, 56, IR, 4);
    return im;
  } },
  // 6. a bunk-room wall: boards laid long, 8 high, joints stepping; a peg rail 10 deep at 40 with bare round pegs every 16 (a lit crown, a dark under-shade)
  { k: 'bk_bunk_pegwall', title: 'Bunk-room boards with a rail of bare pegs', kind: 'wall', paint() {
    const S = 128, im = mkI(S, DEAL, 1);
    for (let r = 0; r < 16; r++) { const y = r * 8; if (r === 5) continue; let x = -((r * 29) % 64); for (const w of fit(S, [32, 24, 40, 20], r + 5)) { plank(im, x, y, w, 8, DEAL, dt(hash(r, x, 81)), { vert: false, seed: r + 82, sh: r * 3, knot: hash(r, x, 84) < 0.15 ? [3, 14] : null }); x += w; } }
    plank(im, 0, 38, S, 10, OLDDEAL, 4, { vert: false, seed: 85, seam: 2 });
    for (let k = 0; k < 8; k++) { const px = k * 16 + 5, py = 40; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const d = Math.hypot(i - 2, j - 2); if (d < 2.6) P(im, px + i, py + j, idx(DEAL, j > 3 ? 0 : d < 1.4 ? 4 : i > 2 && j < 3 ? 5 : j > 2 ? 1 : 3)); } }
    return im;
  } },
  // 7. a mess hall: fielded panels (24 x 44, a raised field in a 4 px frame) under a dado rail 8 deep over a skirting board, lime-wash above scrubbed bare of marks
  { k: 'bk_mess_dado', title: 'Mess-hall lime-wash over a panelled dado', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SLATE, 2);
    wash(im, S, (x, y) => y < 62, [], { b: 2, seed: 9, strokes: 12, st: [[20, 6, 12], [90, 8, 10]], crack: [[70, 20, 12]] });
    plank(im, 0, 60, S, 8, OLDDEAL, 4, { vert: false, seed: 92 });
    for (let k = 0; k < 4; k++) { const x = k * 32;
      for (let j = 0; j < 52; j++) for (let i = 0; i < 32; i++) P(im, x + i, 68 + j, idx(DEAL, i === 0 ? 1 : i === 31 ? 4 : j === 0 ? 2 : j === 51 ? 1 : 3));
      for (let j = 0; j < 40; j++) for (let i = 0; i < 20; i++) { const t = j === 0 ? 5 : i === 19 ? 4 : j === 39 ? 1 : i === 0 ? 2 : (i > 1 && i < 18 && j > 1 && j < 38) ? 3 : 3; P(im, x + 6 + i, 74 + j, idx(DEAL, t)); }
      for (let j = 0; j < 40; j += 1) { P(im, x + 7, 74 + j, idx(DEAL, 1)); }
      for (let j = 0; j < 36; j += 1) if (hash(j >> 3, k, 97) < 0.4) P(im, x + 12 + (j % 2), 76 + j, idx(DEAL, 2)); }
    plank(im, 0, 120, S, 8, OLDDEAL, 3, { vert: false, seed: 93, seam: 2 });
    return im;
  } },
  // 8. a cookhouse: brick in plain stretcher bond, 16 x 8, each course half a brick along; the face tones from one earth family, a lime-grey mortar
  { k: 'bk_brick_stretcher', title: 'Cookhouse brick in stretcher bond', kind: 'wall', paint() {
    const S = 64, im = mkI(S, BRICK, 0), rows = Array.from({ length: 8 }, (_, r) => ({ h: 8, w: [16, 16, 16, 16], off: (r % 2) * 8 }));
    lay(im, 0, rows, (r, n, x, w, y, h) => [BRICK, bt(hash(r, n, 101), 3, 0.25, 0.8), { M: MORT, mt: 2, rim: 1, low: 1, e: 0 }]);
    return im;
  } },
];
