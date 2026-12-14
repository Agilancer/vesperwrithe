// Rookeries surfaces, part D: six ceilings and six stairs (stairs are 16 px treads: tread on the top rows of each band, riser below).
//  rk_ceil_lath | rk_ceil_rafters | rk_ceil_soffit | rk_ceil_truss | rk_ceil_hooks | rk_ceil_shingle
//  rk_stair_outside | rk_stair_worn | rk_stair_ladder | rk_stair_rubble | rk_stair_shingle | rk_stair_rope
import { P, G, idx, hash, mkI, lift, shade, ragSpalls, spall, SIL, LIME, LATH, FELT, SHING, STN, ROPE, TIN, MOSS, MUD, DK, E, Z, fit, plank, nail, clump } from './_surfaces_kit.mjs';

const rnd = (a, b, s) => hash(a, b, s);

export const PART_D = [
  // 25. a joisted ceiling of lath and plaster: two joists 8 high (dark, a lit lower arris) at 0 and 64, the plaster between laid grey and sagged, spalled along the lath in places with
  //     lath and dark key showing, a brown damp stain at the joists.
  { k: 'rk_ceil_lath', title: 'Joisted lath-and-plaster ceiling with a fallen patch', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, LIME, 0.6), M = ragSpalls(S, 301, 3, { wmin: 18, wmax: 38, rmin: 2, rmax: 5, ymax: 100 });
    for (const jy of [0, 64]) for (let j = 0; j < 8; j++) for (let x = 0; x < S; x++) P(im, x, (jy + j) % S, idx(SIL, j === 0 ? 1.6 : j === 7 ? 2.6 : j === 6 ? 0.8 : 1.4 + (rnd(x >> 4, jy, 302) < 0.15 ? -0.4 : 0)));
    for (const jy of [0, 64]) for (let x = 6; x < S; x += 22) { nail(im, x, jy + 3, TIN, 2.2); }
    spall(im, M, (x, y) => { const r = y % 4, gap = r >= 2; return gap ? idx(DK, (x >> 3) % 2 ? 0.6 : 0.1) : idx(LATH, r === 0 ? 2.8 : 1.8); }, LIME);
    for (let n = 0; n < 7; n++) clump(im, Math.floor(rnd(n, 1, 303) * S), 9 + (n % 2) * 64 + Math.floor(rnd(n, 2, 303) * 8), E.wood, 1.0, n, 4);
    return im;
  } },
  // 26. bare rafters and tarpaper: rafters 6 wide every 16 (lit east face, dark west), a purlin 3 high at 0 and 48, the felt between in panels with a nail row down each rafter and a seam
  //     where two lengths overlap.
  { k: 'rk_ceil_rafters', title: 'Bare rafters and purlins over tarpaper', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, FELT, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(FELT, 2 + (rnd(x >> 3, y >> 2, 311) < 0.15 ? -0.6 : 0) + (y % 32 === 20 ? 1 : y % 32 === 21 ? -0.7 : 0)));
    for (let rx = 0; rx < S; rx += 16) plank(im, rx, 0, 6, S, SIL, 2.2 + (rnd(rx, 1, 312) - 0.5) * 0.8, { seed: rx + 310, joint: 1.2 });
    for (const py of [0, 48]) plank(im, 0, py, S, 4, SIL, 3.0, { vert: false, seed: py + 7, joint: 1.2 });
    for (let rx = 0; rx < S; rx += 16) for (let y = 8; y < S; y += 10) if (y % 48 > 5) nail(im, rx + 2, y, TIN, 2.2);
    return im;
  } },
  // 27. the soffit of a gallery: boards 8 high laid lengthwise across joists seen from below, each joist 8 wide every 32 darker with its lit east arris, a bolt pair at each crossing, the
  //     boards a step lighter at their butts.
  { k: 'rk_ceil_soffit', title: 'Plank soffit crossed by joists', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, SIL, 2);
    for (let r = 0; r < 16; r++) { const ws = fit(S, (k, q) => 40 + Math.floor(q * 40), 320 + r); let x = Math.floor(rnd(r, 1, 321) * 50); ws.forEach((w, n) => { plank(im, x, r * 8, w, 8, SIL, 2.6 + (rnd(r, n, 322) - 0.5) * 1.0, { vert: false, seed: r * 9 + n, joint: 1.5 }); x += w; }); }
    for (let jx = 12; jx < S; jx += 32) { plank(im, jx, 0, 8, S, SIL, 1.6, { seed: jx, joint: 0.6 }); for (let y = 4; y < S; y += 16) { P(im, jx + 2, y, idx(SIL, 0.6)); P(im, jx + 3, y, idx(SIL, 3.6)); P(im, jx + 5, y + 8, idx(SIL, 0.6)); P(im, jx + 6, y + 8, idx(SIL, 3.6)); } }
    return im;
  } },
  // 28. a roof truss and sacking: a tie beam 10 high across the top and two posts 10 wide at 0 and 64 (mortised, a peg in each joint); between them sacking stretched, in folds of three
  //     tones 6 to 12 wide, tacked along the beams every 8, a seam stitched down the middle of each panel, a ragged hem along the tie.
  { k: 'rk_ceil_truss', title: 'Timber truss with sacking stretched between', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, ROPE, 1);
    for (const [x0, x1] of [[10, 64], [74, 128]]) { let x = x0, k = 0; while (x < x1) { const w = Math.min(x1 - x, 6 + Math.floor(rnd(k, x0, 331) * 7)), t = [0.8, 1.4, 2.0][k % 3 === 1 ? 1 : (k + Math.floor(rnd(k, 2, 331) * 2)) % 3];
      for (let y = 10; y < S; y++) for (let i = 0; i < w; i++) P(im, x + i, y, idx(ROPE, t + (i === w - 1 ? 0.5 : i === 0 ? -0.5 : 0) - (y > 118 ? 0.6 : 0) + (rnd(x + i >> 2, y >> 3, 332) < 0.1 ? -0.4 : 0)));
      x += w; k++; } const mid = Math.floor((x0 + x1) / 2); for (let y = 12; y < S; y += 3) P(im, mid, y, idx(ROPE, 3)); }
    for (let x = 0; x < S; x++) for (let y = 0; y < 10; y++) P(im, x, y, idx(SIL, y === 0 ? 3.8 : y === 9 ? 0.8 : y < 3 ? 2.8 : 2.0 + (rnd(x >> 4, 1, 333) < 0.2 ? -0.4 : 0)));
    for (const px of [0, 64]) for (let y = 10; y < S; y++) for (let i = 0; i < 10; i++) P(im, px + i, y, idx(SIL, i === 0 ? 0.8 : i === 9 ? 3.6 : i < 3 ? 1.8 : 2.6 + (rnd(i, y >> 4, 334) < 0.15 ? -0.5 : 0)));
    for (const px of [0, 64]) { P(im, px + 4, 5, idx(SIL, 0.6)); P(im, px + 5, 5, idx(SIL, 4)); }
    for (const px of [10, 74]) for (let y = 14; y < S; y += 8) nail(im, px - 1, y, TIN, 2.2);
    return im;
  } },
  // 29. a tenement beam ceiling with hooks: floor-boards from below (boards 6 high, dark), a heavy beam 12 high at y=48 across, and from its underside, at uneven spacing, iron hooks 2 thick
  //     with a rounded 4 px bend (blunt tips), a rope loop on one; nothing taller than 7 px.
  { k: 'rk_ceil_hooks', title: 'Floorboard underside with a hooked beam', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, SIL, 1.8);
    for (let r = 0; r < 8; r++) { const y0 = r * 16; for (let q = 0; q < 2; q++) { const ws = fit(S, (k, t) => 36 + Math.floor(t * 40), 340 + r * 2 + q); let x = Math.floor(rnd(r, q, 341) * 40); ws.forEach((w, n) => { plank(im, x, y0 + q * 8, w, 8, SIL, 1.9 + (rnd(r, n + q * 9, 342) - 0.5) * 0.9, { vert: false, seed: r * 9 + n + q * 5, joint: 1.4 }); x += w; }); } }
    plank(im, 0, 48, S, 12, SIL, 2.8, { vert: false, seed: 9, joint: 1.8 });
    for (let x = 0; x < S; x++) P(im, x, 60, idx(SIL, 0.4));
    [10, 38, 71, 99].forEach((hx, n) => { for (let j = 0; j < 4; j++) { P(im, hx, 61 + j, idx(E.iron, 2.0)); P(im, hx + 1, 61 + j, idx(E.iron, 4.0)); } for (const [dx, dy] of [[0, 4], [1, 5], [2, 5], [3, 4], [3, 3]]) P(im, hx + dx, 61 + dy, idx(E.iron, dx > 1 ? 4.2 : 2.2)); P(im, hx - 1, 60, idx(E.iron, 3)); P(im, hx + 2, 60, idx(E.iron, 3)); });
    for (let j = 0; j < 5; j++) { P(im, 71 + 2 + (j > 2 ? 1 : 0), 63 + j, idx(ROPE, 3.6)); P(im, 71 + 4 + (j > 2 ? 0 : 0), 63 + j, idx(ROPE, 2)); }
    for (let x = 8; x < S; x += 24) { nail(im, x, 53, TIN, 2.2); nail(im, x + 6, 56, TIN, 2.2); }
    return im;
  } },
  // 30. the underside of a shingle roof: battens 4 high every 12 (darker), shingle butts between them in rough rows (vertical joints, a step different each), three thin slits of dim sky at
  //     joints where a shingle is split, a dark water stain running down from each slit.
  { k: 'rk_ceil_shingle', title: 'Shingle underside with battens and slits of daylight', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, SHING, 1.4);
    for (let r = 0; r < S / 12 | 0; r++) { const y0 = r * 12; } 
    const rows = fit(S, [12], 1);
    rows.forEach((h, r) => { const y0 = r * 12, ws = fit(S, (k, q) => 8 + Math.floor(q * 6), 350 + r); let x = Math.floor(rnd(r, 1, 351) * 6);
      ws.forEach((w, n) => { for (let j = 4; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y0 + j, idx(SHING, 1.3 + (rnd(r, n, 352) - 0.5) * 0.9 + (i === 0 ? -0.8 : 0) + (i === w - 1 ? 0.5 : 0) + (j === 4 ? -0.5 : 0))); x += w; });
      plank(im, 0, y0, S, 4, SIL, 1.7, { vert: false, seed: r + 355, joint: 1.2 }); });
    for (const [sx, sy, sw] of [[22, 21, 8], [84, 57, 9], [50, 93, 7]]) { for (let i = 0; i < sw; i++) { P(im, sx + i, sy, idx(E.sky, 6.0 + (i % 3 === 0 ? 0.6 : 0))); P(im, sx + i, sy + 1, idx(E.sky, 5.0)); if (i > 1 && i < sw - 2) P(im, sx + i, sy + 2, idx(E.sky, 3.4)); }
      for (let j = 3; j < 16; j++) for (let i = 2; i < 5; i++) P(im, sx + i + (j > 9 ? 1 : 0), sy + j, idx(SHING, 0.2)); }
    return im;
  } },
  // 31. an outside timber stair: a plank tread 4 high with a lit edge and a nail pair, open risers (the lath wall dark behind), two posts 4 wide every 32 carrying a hemp handrope that
  //     sags 3 px from post to post at the height of a hand.
  { k: 'rk_stair_outside', title: 'Open-riser outside timber stair with a rope rail', kind: 'stair', paint() {
    const S = 64, im = mkI(S, DK, 0.3);
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      for (let y = 4; y < 16; y++) for (let x = 0; x < S; x++) P(im, x, y0 + y, idx(DK, y < 6 ? 0 : 0.5 + (y % 4 === 1 ? 0.4 : 0)));
      plank(im, 0, y0, S, 4, SIL, 3.6, { vert: false, seed: r + 360, joint: 1.2 });
      nail(im, 10 + r * 5, y0 + 2, SIL, 2.2); nail(im, 40 - r * 3, y0 + 2, SIL, 2.2);
      for (const px of [6, 38]) plank(im, px, y0 + 4, 4, 12, SIL, 2.8, { seed: px + r, joint: 1.2 });
      for (let x = 10; x < 38; x++) { const sag = Math.round(3 * Math.sin(((x - 10) / 28) * Math.PI)); P(im, x, y0 + 7 + sag, idx(ROPE, 4.4)); P(im, x, y0 + 8 + sag, idx(ROPE, 2.4)); }
      for (let x = 42; x < 70; x++) { const sag = Math.round(3 * Math.sin(((x - 42) / 28) * Math.PI)); P(im, x % S, y0 + 7 + sag, idx(ROPE, 4.4)); P(im, x % S, y0 + 8 + sag, idx(ROPE, 2.4)); } }
    return im;
  } },
  // 32. a worn tenement stair: a plank tread 5 high whose middle is polished into a bright dip a different width on every step, the lit nosing, a dark shadow under it; the riser boards
  //     are vertical, two to a step, nailed.
  { k: 'rk_stair_worn', title: 'Plank stair worn bright down the middle of each tread', kind: 'stair', paint() {
    const S = 64, im = mkI(S, SIL, 2);
    for (let r = 0; r < 4; r++) { const y0 = r * 16, cx = 20 + Math.floor(rnd(r, 1, 371) * 24), hw = 10 + Math.floor(rnd(r, 2, 371) * 12);
      for (let j = 0; j < 5; j++) for (let x = 0; x < S; x++) { const d = Math.abs(x - cx), wear = d < hw ? (d < hw - 4 ? 1.0 : 0.5) : 0; P(im, x, y0 + j, idx(SIL, (j === 0 ? 4.4 : j === 4 ? 2.2 : 3.4) + wear * (j === 0 ? 0.3 : 1) + (rnd(x >> 3, r, 372) < 0.1 ? -0.4 : 0))); }
      for (let x = 0; x < S; x++) P(im, x, y0 + 5, idx(SIL, 0.4));
      const ws = fit(S, [16, 24, 24], 370 + r); let x = 0; ws.forEach((w, n) => { const b = 2.0 + (rnd(r, n, 373) - 0.5) * 0.7; for (let j = 6; j < 16; j++) for (let i = 0; i < w; i++) P(im, x + i, y0 + j, idx(SIL, b + (i === 0 ? -1.4 : i === w - 1 ? 0.7 : 0) + (j === 6 ? -0.6 : j === 15 ? -0.6 : 0))); nail(im, x + 3, y0 + 10, SIL, 3.4); x += w; });
      for (let x = 0; x < S; x++) P(im, x, y0 + 6, idx(SIL, 0.8)); }
    return im;
  } },
  // 33. a plank-and-pole ladder-stair: two round poles 6 wide at the edges (shaded as cylinders), rungs of split plank 5 high between them every 16, each lashed to the poles with rope wraps,
  //     the dark wall boards behind; steep, flat, no step wider than the poles.
  { k: 'rk_stair_ladder', title: 'Steep ladder-stair of lashed poles and plank rungs', kind: 'stair', paint() {
    const S = 64, im = mkI(S, SIL, 0.8);
    for (let x = 0; x < S; x++) for (let y = 0; y < S; y++) P(im, x, y, idx(SIL, 0.6 + (x % 10 === 0 ? -0.5 : 0) + (rnd(x >> 3, y >> 4, 381) < 0.2 ? 0.5 : 0)));
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      plank(im, 6, y0, 52, 5, SIL, 3.6, { vert: false, seed: r + 380, joint: 1.5 });
      for (let x = 6; x < 58; x++) P(im, x, y0 + 5, idx(SIL, 0.2));
      for (const px of [0, 58]) for (let y = 0; y < 16; y++) for (let i = 0; i < 6; i++) P(im, px + i, y0 + y, idx(SIL, i === 0 ? 1.0 : i < 2 ? 2.0 : i < 4 ? 3.0 : i === 4 ? 3.8 : 2.4));
      for (const px of [0, 58]) for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) { P(im, px + i, y0 + 1 + k * 3 + (i >> 2), idx(ROPE, 3.6)); P(im, px + i, y0 + 2 + k * 3 + (i >> 2), idx(ROPE, 1.8)); } }
    return im;
  } },
  // 34. a stone-footed rubble stair: each tread a flat slab 6 high (lit top row, dark foot) with the riser built of two rough stones 10 high, their joints dark, moss in the joint under each tread.
  { k: 'rk_stair_rubble', title: 'Rubble stair of slab treads on rough stone risers', kind: 'stair', paint() {
    const S = 64, im = mkI(S, STN, 0.4);
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      for (let j = 0; j < 6; j++) for (let x = 0; x < S; x++) P(im, x, y0 + j, idx(STN, (j === 0 ? 4.2 : j === 5 ? 1.2 : 3.0) + (x % 32 === 0 ? -1.2 : 0) + (rnd(x >> 3, r, 391) < 0.1 ? -0.4 : 0)));
      const ws = fit(S, [22, 18, 24], 390 + r), off = Math.floor(rnd(r, 1, 392) * 20); let x = off; ws.forEach((w, n) => { const hh = 9 - (rnd(r, n, 393) < 0.4 ? 1 : 0), b = 2.2 + (rnd(r, n, 394) - 0.5) * 1.2;
        for (let j = 0; j < hh; j++) for (let i = 0; i < w - 1; i++) { if ((i + j < 2) || (w - 2 - i + j < 2)) continue; P(im, x + i, y0 + 6 + j, idx(STN, b + (j === 0 ? -0.8 : j === hh - 1 ? -0.9 : 0) + (i === w - 2 ? 0.7 : i === 0 ? -0.6 : 0))); } x += w; });
      for (let k = 0; k < 4; k++) clump(im, Math.floor(rnd(r, k, 395) * S), y0 + 6, MOSS, 1.2 + rnd(k, r, 396), r * 4 + k, 3); }
    return im;
  } },
  // 35. a roof step: a flat tarpaper tread 3 high with a wet sheen row, and the riser a double course of mossed shingles (6 high each) hanging over a dark drip gap; the shingle ends are square.
  { k: 'rk_stair_shingle', title: 'Roof steps of tarpaper treads on a shingled riser', kind: 'stair', paint() {
    const S = 64, im = mkI(S, FELT, 2);
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      for (let j = 0; j < 4; j++) for (let x = 0; x < S; x++) P(im, x, y0 + j, idx(FELT, j === 0 ? 3.8 : j === 1 ? 3.0 : j === 3 ? 1.6 : 2.4));
      for (let x = 6 + r * 7; x < S; x += 22) for (let i = 0; i < 8; i++) P(im, x + i, y0 + 1, idx(E.iron, 2.4));
      for (let c = 0; c < 2; c++) { const ws = fit(S, (k, q) => 8 + Math.floor(q * 4), 400 + r * 2 + c); let x = Math.floor(rnd(r, c, 401) * 6);
        ws.forEach((w, n) => { for (let j = 0; j < 6; j++) for (let i = 0; i < w; i++) P(im, x + i, y0 + 4 + c * 6 + j, idx(SHING, 2.4 + (rnd(r * 2 + c, n, 402) - 0.5) * 0.9 + (j === 0 ? 0.6 : 0) - (j >= 4 ? (j === 5 ? 2 : 1) : 0) + (i === 0 ? -1.0 : i === w - 1 ? 0.5 : 0))); if (rnd(r * 2 + c, n, 403) < 0.2) clump(im, x + 1, y0 + 6 + c * 6, MOSS, 1.4 + rnd(n, c, 404) * 1.4, n + r, 3); x += w; }); } }
    return im;
  } },
  // 36. a narrow tenement stair with a rope rail: thick plank treads 5 high, risers of upright boards, and a hemp rail strung through iron eye-brackets every 16 on the wall (the bracket 3 wide,
  //     the rope 2 thick sagging 2 px between), the wall boards dark behind.
  { k: 'rk_stair_rope', title: 'Narrow plank stair with a rope rail through wall brackets', kind: 'stair', paint() {
    const S = 64, im = mkI(S, SIL, 1.2);
    for (let r = 0; r < 4; r++) { const y0 = r * 16;
      for (let y = 0; y < 16; y++) for (let x = 0; x < S; x++) P(im, x, y0 + y, idx(SIL, 1.0 + (x % 8 === 0 ? -0.5 : 0) + (rnd(x >> 3, y >> 3, 411 + r) < 0.2 ? 0.4 : 0)));
      plank(im, 0, y0 + 9, S, 5, SIL, 3.4, { vert: false, seed: r + 410, joint: 1.5 }); for (let x = 0; x < S; x++) P(im, x, y0 + 14, idx(SIL, 0.6));
      for (let x = 0; x < S; x++) { const sag = Math.round(2 * Math.sin(((x % 16) / 15) * Math.PI)); P(im, x, y0 + 3 + sag, idx(ROPE, 4.4)); P(im, x, y0 + 4 + sag, idx(ROPE, 2.4)); }
      for (let bx = 0; bx < S; bx += 16) for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) P(im, bx + 6 + i, y0 + 1 + j, idx(E.iron, (i === 0 || j === 4) ? 1.4 : (i === 2 || j === 0) ? 3.8 : 2.6)); }
    return im;
  } },
];
