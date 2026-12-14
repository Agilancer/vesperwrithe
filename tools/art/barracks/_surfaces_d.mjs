// Barracks surfaces, part D: ceilings (the undersides of the roofs and vaults) and stairs (16 px treads: tread on the top rows of each band, riser under it).
//  bk_ceil_joists | bk_ceil_kingpost | bk_ceil_stable | bk_ceil_rafters | bk_ceil_vault | bk_ceil_gate
//  bk_stair_stone | bk_stair_deal | bk_stair_tower | bk_stair_gallery | bk_stair_parade | bk_stair_walk
import { dt, P, idx, hash, lift, field, mkI, SLATE, LIME, DEAL, GREYD, WARM, HONEY, BUFF, OLDDEAL, BRICK, DP, E, Z, blk, lay, courses, fit, bt, nail, plank, diag, wash, IR, wrap } from './_surfaces_kit.mjs';
const ROPE = [Z.ragB[0], Z.ragB[1], Z.ragB[2], Z.ragB[3]];
const dark = (R, t) => idx(R, t);

export const PART_D = [
  // 25. a bunk-room ceiling: dim lime plaster between deal joists 8 wide every 32, a patch fallen to show the lath, an iron lamp hook on one joist
  { k: 'bk_ceil_joists', title: 'Bunk-room plaster between joists, a lamp hook', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, LIME, 1);
    wash(im, S, null, [], { b: 1, seed: 21, strokes: 16, crack: [[18, 12, 20], [84, 70, 16]] });
    for (let k = 0; k < 4; k++) plank(im, k * 32 + 12, 0, 8, S, OLDDEAL, 3, { seed: k + 22, seam: 2 });
    for (let j = 0; j < 18; j++) for (let i = 0; i < 18; i++) { if ((i < 2 && j < 3) || (i > 14 && j > 14)) continue; P(im, 36 + i, 60 + j, idx(OLDDEAL, (j % 4 === 3 ? 0 : j % 4 === 0 ? 5 : 4))); }
    for (let j = 0; j < 20; j++) P(im, 64 + 2, 40 + j, idx(IR, 3)); for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const d = Math.hypot(i - 2.5, j - 2.5); if (d < 3 && d > 1.4) P(im, 64 + i - 1, 60 + j, idx(IR, i > 2 && j < 3 ? 4 : 2)); }
    return im;
  } },
  // 26. a mess-hall roof truss under its boarding: tie beam, two rafters rising to the apex, a king post with an iron stirrup and two struts, on dark upright boards
  { k: 'bk_ceil_kingpost', title: 'Mess-hall king-post truss over roof boarding', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, OLDDEAL, 2);
    for (let x = 0; x < S; x += 8) plank(im, x, 0, 8, S, OLDDEAL, bt(hash(x, 1, 31), 2, 0.25, 0.8), { seed: x + 32, seam: 2 });
    const T = (k, t) => idx(DEAL, k === 0 ? 4 : k === t - 1 ? 1 : 3);
    diag(im, 0, 108, 60, 10, 8, T); diag(im, 127 - 7, 108, 64, 10, 8, T);
    diag(im, 60, 96, 34, 64, 5, T); diag(im, 64 + 4, 96, 94 - 4, 64, 5, T);
    plank(im, 0, 104, S, 14, DEAL, 3, { vert: false, seed: 33, seam: 2 });
    plank(im, 60, 8, 8, 100, DEAL, 4, { seed: 34, seam: 2 });
    for (let j = 0; j < 14; j++) for (let i = 0; i < 12; i++) if (i < 2 || i > 9 || j > 11) P(im, 58 + i, 88 + j, idx(IR, i === 11 ? 4 : i < 2 ? 2 : 3)); nail(im, 63, 92, IR, 5); nail(im, 63, 98, IR, 5);
    return im;
  } },
  // 27. a stable ceiling: heavy joists 10 wide every 32 carrying the hay-loft floor boards (6 high, laid long), straw ends poking through the gaps
  { k: 'bk_ceil_stable', title: 'Stable joists under hay-loft boards, straw in the gaps', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, OLDDEAL, 2);
    for (let r = 0; r < 22; r++) { let x = -((r * 31) % 48); for (const w of fit(S, [48, 32, 40], r + 41)) { plank(im, x, r * 6, w, r === 21 ? 2 : 6, OLDDEAL, bt(hash(r, x, 42), 3, 0.25, 0.8), { vert: false, seed: r + 43, sh: r * 5 }); x += w; } }
    for (let k = 0; k < 4; k++) plank(im, k * 32 + 10, 0, 10, S, OLDDEAL, 2, { seed: k + 44, seam: 2 });
    for (const [x, y] of [[30, 28], [70, 70], [104, 100], [14, 90]]) for (let q = 0; q < 3; q++) for (let i = 0; i < 6; i++) { P(im, x + q * 2 + i, y + 3 - (i >> 1) + q, idx(Z.ragB, i > 4 ? 3 : 2)); }
    return im;
  } },
  // 28. drill-shed rafters: rafters 6 wide every 16, two purlins 8 deep crossing them (with iron straps at the crossings), dark roof boards behind with a lighter board here and there
  { k: 'bk_ceil_rafters', title: 'Drill-shed rafters and purlins under roof boards', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, OLDDEAL, 2);
    for (let r = 0; r < 16; r++) { let x = -((r * 23) % 40); for (const w of fit(S, [40, 32, 48], r + 51)) { plank(im, x, r * 8, w, 8, OLDDEAL, bt(hash(r, x, 52), 2, 0.25, 0.8), { vert: false, seed: r + 53, sh: r * 3 }); x += w; } }
    for (let k = 0; k < 4; k++) plank(im, k * 32 + 11, 0, 10, S, DEAL, 3, { seed: k + 54, seam: 2 });
    plank(im, 0, 52, S, 12, DEAL, 4, { vert: false, seed: 55, seam: 2 });
    for (let k = 0; k < 4; k++) { for (let j = 0; j < 12; j++) for (let i = 0; i < 2; i++) P(im, k * 32 + 9 + (i ? 14 : 0), 52 + j, idx(IR, i ? 4 : 2)); nail(im, k * 32 + 15, 56, IR, 5); }
    return im;
  } },
  // 29. the barrel-vaulted guardroom ceiling: long ashlar courses 8 high with joints running in step (the vault's courses), a rib 12 wide every 64 banded with a dark joint line
  { k: 'bk_ceil_vault', title: 'Barrel-vaulted guardroom stone with ribs', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, SLATE, 0), rows = courses(S, 16, 8, [32, 32], (r) => (r % 2) * 16, 61);
    lay(im, 0, rows, (r, n) => [SLATE, bt(hash(r, n, 62), 1, 0.2, 0.85) + (hash(n, r, 63) < 0.1 ? 1 : 0), { rim: 0, low: 1, e: 0 }]);
    for (const rx of [0, 64]) for (let y = 0; y < S; y++) for (let i = 0; i < 12; i++) P(im, rx + 10 + i, y, idx(SLATE, i === 0 ? 0 : i === 11 ? 0 : (y % 10 === 9 ? 1 : i === 10 ? 3 : i === 1 ? 2 : 2)));
    for (let j = 0; j < S; j++) for (const rx of [0, 64]) P(im, rx + 20, j, idx(SLATE, 3));
    return im;
  } },
  // 30. a gatehouse ceiling: beams 12 deep every 32 running across, upright boards between, and a bell-rope hole 10 square with an iron collar and the rope's tail in it
  { k: 'bk_ceil_gate', title: 'Gatehouse beams and a bell-rope hole', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, OLDDEAL, 2);
    for (let x = 0; x < S; x += 6) plank(im, x, 0, 6, S, OLDDEAL, bt(hash(x, 7, 71), 2, 0.25, 0.8), { seed: x + 72, seam: 1 });
    for (let k = 0; k < 4; k++) { plank(im, 0, k * 32 + 4, S, 12, DEAL, 3, { vert: false, seed: k + 73, seam: 2 }); for (const nx of [10, 42, 74, 106]) nail(im, nx, k * 32 + 9, IR, 4); }
    const hx = 78, hy = 48; for (let j = 0; j < 14; j++) for (let i = 0; i < 14; i++) { const edge = i === 0 || j === 0 || i === 13 || j === 13; P(im, hx + i, hy + j, edge ? idx(IR, i === 13 || j === 0 ? 4 : 2) : idx(DP, i < 3 ? 0 : 1)); }
    for (let j = 1; j < 13; j++) for (let i = 0; i < 3; i++) P(im, hx + 5 + i, hy + j, idx(ROPE, i === 0 ? 1 : i === 1 ? 2 : 3));
    return im;
  } },
  // 31. a stone stair with solid stringers: tread 6 (lit nosing, a worn dip in the middle), riser 10 of two ashlar blocks, a stringer cheek 6 wide of 8 px blocks at each edge
  { k: 'bk_stair_stone', title: 'Stone stair on solid ashlar stringers', kind: 'stair', paint() {
    const S = 64, im = mkI(S, SLATE, 1);
    for (let r = 0; r < 4; r++) { const y0 = r * 16, dipC = 28 + ((r * 7) % 12);
      for (let j = 0; j < 6; j++) for (let x = 6; x < 58; x++) { const dip = Math.abs(x - dipC) < 12 && j > 0 && j < 5 ? 1 : 0; P(im, x, y0 + j, idx(SLATE, j === 0 ? 5 : j === 5 ? 1 : 3 + dip)); }
      const ws = [26, 26].map((w, n) => w); let x = 6 + (r % 2) * 0; blk(im, 6, y0 + 6, 26, 10, SLATE, bt(hash(r, 1, 81), 2, 0.2, 0.8), { rim: 0, low: 1 }); blk(im, 32, y0 + 6, 26, 10, SLATE, bt(hash(r, 2, 81), 2, 0.2, 0.8), { rim: 0, low: 1 });
      for (const sx of [0, 58]) for (let j = 0; j < 2; j++) blk(im, sx, y0 + j * 8, 6, 8, SLATE, 3, { rim: 1, e: 0 }); }
    return im;
  } },
  // 32. a timber barrack outside stair: plank treads 6 high with a lit nosing, riser boards 10 laid long, a stringer post 6 wide at each edge, a rope run sagging between the posts' eyes
  { k: 'bk_stair_deal', title: 'Outside deal stair on stringers with a rope rail', kind: 'stair', paint() {
    const S = 64, im = mkI(S, OLDDEAL, 2);
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      plank(im, 6, y0, 52, 6, WARM, dt(hash(r, 1, 91)), { vert: false, seed: r + 92, seam: 2 }); for (let x = 6; x < 58; x++) P(im, x, y0 + 6, idx(OLDDEAL, 0));
      plank(im, 6, y0 + 7, 52, 9, OLDDEAL, 3, { vert: false, seed: r + 94, seam: 2, sh: r * 9 }); nail(im, 14, y0 + 2, IR, 4); nail(im, 46, y0 + 2, IR, 4);
      for (const sx of [0, 58]) plank(im, sx, y0, 6, 16, WARM, 3, { seed: r + sx, seam: 2 });
    }
    return im;
  } },
  // 33. a tower stair with no newel: a straight flight, narrow chamfered nosings (4 high, lit), risers of long ashlar 12 high, the whole dimmer (inside the tower)
  { k: 'bk_stair_tower', title: 'Straight tower stair of chamfered stone treads', kind: 'stair', paint() {
    const S = 64, im = mkI(S, SLATE, 2);
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      for (let j = 0; j < 4; j++) for (let x = 0; x < S; x++) P(im, x, y0 + j, idx(SLATE, j === 0 ? 5 : j === 1 ? 4 : j === 2 ? 3 : 0));
      blk(im, -(r * 10) % 40, y0 + 4, 40, 12, SLATE, 2, { rim: 0, low: 1, e: 0 }); blk(im, 40 - (r * 10) % 40, y0 + 4, 40, 12, SLATE, 2, { rim: 0, low: 1, e: 0 }); blk(im, 80 - (r * 10) % 40, y0 + 4, 40, 12, SLATE, 2, { rim: 0, low: 1, e: 0 });
      for (let x = 0; x < S; x++) if (hash(x >> 3, r, 101) < 0.3) P(im, x, y0 + 4, idx(SLATE, 1)); }
    return im;
  } },
  // 34. a gallery stair: planked treads on closed risers, two stringers 8 wide with a bolt through each step, the riser boards upright (4 wide) so it reads apart from the outside stair
  { k: 'bk_stair_gallery', title: 'Gallery stair of deal on closed risers', kind: 'stair', paint() {
    const S = 64, im = mkI(S, DEAL, 3);
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      for (let x = 8; x < 56; x++) for (let j = 0; j < 5; j++) P(im, x, y0 + j, idx(DEAL, j === 0 ? 5 : j === 4 ? 1 : (x % 16 === 8 ? 2 : 4)));
      for (let x = 8; x < 56; x += 12) plank(im, x, y0 + 5, 12, 11, DEAL, dt(hash(x, r, 111)), { vert: false, seed: x + r, seam: 2 });
      for (const sx of [0, 56]) { plank(im, sx, y0, 8, 16, OLDDEAL, 4, { seed: sx + r, seam: 2 }); nail(im, sx + 2, y0 + 7, IR, 4); } }
    return im;
  } },
  // 35. worn flagged parade steps: one long flag per tread (6 high, 2..3 to a tread, the middle worn to a pale dip) over a riser of rough-dressed stone with 2 blocks
  { k: 'bk_stair_parade', title: 'Worn flagged parade steps', kind: 'stair', paint() {
    const S = 64, im = mkI(S, SLATE, 1);
    for (let r = 0; r < 4; r++) { const y0 = r * 16, cut = 20 + ((r * 13) % 28);
      for (let j = 0; j < 7; j++) for (let x = 0; x < S; x++) { const d = Math.abs(x - 32); let t = j === 0 ? 5 : j === 6 ? 0 : j === 5 ? 1 : 3; if (j > 0 && j < 5 && d < 14) t += 1; if (x === cut && j > 0 && j < 6) t = 0; P(im, x, y0 + j, idx(SLATE, t)); }
      const w1 = 30 + (r % 2) * 8; blk(im, 0, y0 + 7, w1, 9, SLATE, 2, { rim: 0, low: 1, e: 0 }); blk(im, w1, y0 + 7, S - w1, 9, SLATE, 2 - 0, { rim: 0, low: 1 }); }
    return im;
  } },
  // 36. wall-walk steps beside a parapet: stone treads 6 over a riser of 2 blocks, the parapet's inner cheek 14 wide at the east edge with a lit coping stone, a drain slot at the foot
  { k: 'bk_stair_walk', title: 'Wall-walk steps with a parapet cheek', kind: 'stair', paint() {
    const S = 64, im = mkI(S, SLATE, 2);
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      for (let j = 0; j < 6; j++) for (let x = 0; x < 48; x++) P(im, x, y0 + j, idx(SLATE, j === 0 ? 5 : j === 5 ? 1 : (x % 24 === 0 ? 1 : 3)));
      blk(im, 0, y0 + 6, 24, 10, SLATE, 2, { rim: 0, low: 1, e: 0 }); blk(im, 24, y0 + 6, 24, 10, SLATE, bt(hash(r, 4, 121), 2, 0.2, 0.8), { rim: 0, low: 1 });
      blk(im, 48, y0, 16, 8, SLATE, 3, { rim: 1 }); blk(im, 48, y0 + 8, 16, 8, SLATE, 2, { rim: 1 });
      for (let i = 0; i < 4; i++) P(im, 52 + i, y0 + 12, idx(SLATE, 0)); }
    return im;
  } },
];
