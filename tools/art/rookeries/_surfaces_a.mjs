// Rookeries surfaces, part A: eight walls of board, lime-wash, lath, tar and tin.
//  rk_board_batten | rk_weatherboard | rk_limewash_lath | rk_lattice_render | rk_tar_lap | rk_tin_patched | rk_shack_lashed | rk_patch_boards
import { P, G, idx, hash, mkI, field, lift, ragSpalls, SIL, LIME, LATH, FRESH, TAR, TIN, RUST, ROPE, DK, E, Z, fit, plank, nail, streak, clump, spall, shade } from './_surfaces_kit.mjs';

const rnd = (a, b, s) => hash(a, b, s);

export const PART_A = [
  // 1. the signature wall: wide silvered boards 12 across with a batten 4 wide over every joint (a 16 px bay), the whole thing 256 square so no bay repeats
  //    near its neighbour; each board its own grey step, a few boards patched with a new (warmer) length, battens nailed at uneven spacing with a rust run under some heads.
  { k: 'rk_board_batten', title: 'Silvered board-and-batten over lath, a few fresh patches', kind: 'wall', paint() {
    const S = 256, im = mkI(S, SIL, 3.4), bays = S / 16;
    for (let b = 0; b < bays; b++) { const x0 = b * 16, tone = 3.3 + (rnd(b, 1, 21) - 0.5) * 1.3, ks = rnd(b, 2, 22);
      plank(im, x0 + 4, 0, 12, S, SIL, tone, { seed: b + 40, joint: 1.2, knot: ks < 0.55 ? [3 + Math.floor(rnd(b, 5, 23) * 5), 10 + Math.floor(rnd(b, 6, 24) * 230)] : null });
      // butt joint where a board is shorter than the storey: a dark line across the board, the lower board a hair darker
      if (ks > 0.4) { const y = 20 + Math.floor(rnd(b, 7, 25) * 216); for (let i = 4; i < 16; i++) { P(im, x0 + i, y, idx(SIL, tone - 2.2)); P(im, x0 + i, y + 1, idx(SIL, tone + 0.8)); } }
      // the batten: raised, its west side throws a 1 px shadow on the board
      plank(im, x0, 0, 4, S, SIL, tone + 1.0, { seed: b + 90, joint: 1.4 });
      for (let y = 0; y < S; y++) { lift(im, x0 - 1, y, -1); lift(im, x0 - 2, y, -1); }
    }
    // fresh boards: three lengths of new wood let into a bay (a step warmer, never a random patchwork)
    for (const [b, y, h] of [[3, 40, 52], [9, 150, 40], [13, 214, 36]]) { const x0 = b * 16 + 4; plank(im, x0, y, 12, h, FRESH, 1.4, { seed: b, joint: 1.0, nails: [[2, 2], [8, 2], [2, h - 3], [8, h - 3]] }); for (let i = 0; i < 12; i++) { P(im, x0 + i, y, idx(SIL, 1.2)); P(im, x0 + i, y + h, idx(SIL, 1.6)); } }
    // nails in the battens: pairs at uneven spacing
    for (let b = 0; b < bays; b++) for (let y = 6 + Math.floor(rnd(b, 8, 26) * 20); y < S - 4; y += 22 + Math.floor(rnd(b, y, 27) * 22)) { nail(im, b * 16 + 1, y, SIL, 2.4); if (rnd(b, y, 28) < 0.4) for (let j = 1; j < 6; j++) lift(im, b * 16 + 1 + (j > 3 ? 0 : 0), y + j, -1); }
    // rain runs
    for (let n = 0; n < 22; n++) { const x = Math.floor(rnd(n, 1, 29) * S), y = Math.floor(rnd(n, 2, 29) * S); streak(im, x, y, 20 + Math.floor(rnd(n, 3, 29) * 30), 1 + (n % 2), -1); }
    return im;
  } },
  // 2. lapped weatherboard (clapboard): courses 8 high, each board lit on its top row and in its own shade under the lap, boards 28 to 56 long with the butts
  //    staggered, a rust run under a nail at some butts, the odd split board.
  { k: 'rk_weatherboard', title: 'Lapped weatherboard, silvered, butts staggered', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SIL, 3.4);
    for (let c = 0; c < S / 8; c++) { const ws = fit(S, (k, h) => 40 + Math.floor(h * 44), 100 + c); let x = Math.floor(rnd(c, 1, 31) * 40);
      ws.forEach((w, n) => { const tone = 3.3 + (rnd(c, n, 32) - 0.5) * 1.4;
        plank(im, x, c * 8, w, 8, SIL, tone, { vert: false, seed: c * 9 + n, joint: 1.7, knot: rnd(c, n, 33) < 0.18 ? [2, 6 + Math.floor(rnd(c, n, 34) * Math.max(1, w - 14))] : null });
        for (let j = 0; j < 8; j++) { P(im, x, c * 8 + j, idx(SIL, tone - 2.4)); }
        if (rnd(c, n, 35) < 0.45) { nail(im, x + 2, c * 8 + 4, SIL, 2.2); for (let j = 5; j < 8; j++) lift(im, x + 2, c * 8 + j, -1); }
        if (rnd(c, n, 36) < 0.12 && w > 30) { const sx = x + 10 + Math.floor(rnd(c, n, 37) * (w - 20)); for (let j = 1; j < 7; j++) P(im, sx + (j > 3 ? 1 : 0), c * 8 + j, idx(SIL, tone - 2.4)); }
        x += w; }); }
    return im;
  } },
  // 3. lime-wash dimmed to the grey of old milk, flaking: angular spalls where the render has broken along the lath, each showing nailed lath (2 thick every 4, a nail every 32)
  //    over a dark gap; small chips of the brown coat; a few hairline cracks; a short damp run under the largest spalls.
  { k: 'rk_limewash_lath', title: 'Lime-wash flaking to bare lath', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LIME, 1.0), M = ragSpalls(S, 61, 6, { wmin: 14, wmax: 40, rmin: 2, rmax: 6 }), C = ragSpalls(S, 91, 9, { wmin: 4, wmax: 9, rmin: 1, rmax: 2 });
    // two quiet steps of wash: a band a step darker where water runs (wide soft columns), no blobs
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if ((x + 60) % 64 < 10 && !M[y * S + x]) P(im, x, y, idx(LIME, 0.6));
    for (let n = 0; n < 4; n++) { let x = Math.floor(rnd(n, 1, 41) * S), y = Math.floor(rnd(n, 2, 41) * S); for (let i = 0; i < 16 + n * 4; i++) { if (!M[(y % S) * S + (x % S)]) P(im, x, y, idx(LIME, 0)); x += 1; if (rnd(i, n, 42) < 0.3) y += 1; } }
    spall(im, C, (x, y) => idx(E.hall, 1.8), LIME);
    spall(im, M, (x, y) => { const r = y % 4, gap = r >= 2; return gap ? idx(DK, (x >> 3) % 2 ? 0.6 : 0.1) : idx(LATH, r === 0 ? 3.2 : 2.2); }, LIME);
    for (let y = 0; y < S; y += 4) for (let x = 0; x < S; x++) if (M[y * S + x] && (x % 32 === 9) && M[(y + 1) * S + x]) nail(im, x, y, TIN, 2.6);
    for (let x = 0; x < S; x++) { let run = 0; for (let y = 0; y < S; y++) { if (M[y * S + x]) run = 3 + Math.floor(rnd(x >> 2, y >> 4, 44) * 9); else if (run > 0) { P(im, x, y, idx(LIME, 0)); run--; } } }
    return im;
  } },
  // 4. a rendered wall over riven lath laid CROSSWISE: where the render has broken away the lath lattice shows (two sets of 2 px strips on an 8 px diagonal, the upper set lit);
  //    a stained dado at the foot of every 128 with a dark tide line and damp mottles.
  { k: 'rk_lattice_render', title: 'Grey render fallen from crosswise riven lath, stained dado', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LIME, 1.0), M = ragSpalls(S, 71, 5, { wmin: 16, wmax: 38, rmin: 3, rmax: 7, ymax: 80 });
    for (let y = 100; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(LIME, y === 100 ? 0 : 0.4));
    for (let i = 0; i < 9; i++) clump(im, Math.floor(rnd(i, 1, 73) * S), 104 + Math.floor(rnd(i, 2, 73) * 18), LIME, 0, i, 4);
    for (let x = 0; x < S; x += 2) if (rnd(x, 1, 74) < 0.5) { const l = 2 + Math.floor(rnd(x, 2, 74) * 5); for (let j = 0; j < l; j++) P(im, x, 102 + j, idx(LIME, 0)); }
    for (let y = 0; y < 100; y++) if (y % 20 === 8) for (let x = 0; x < S; x++) if (!M[y * S + x]) P(im, x, y, idx(LIME, 0));
    spall(im, M, (x, y) => { const a = (x + y) % 8, b = ((x - y) % 8 + 8) % 8; if (a < 2) return idx(LATH, 3.2 + (a === 0 ? 0.6 : 0)); if (b < 2) return idx(LATH, 2.2 + (b === 0 ? 0.5 : 0)); return idx(DK, 0.4); }, LIME);
    for (let i = 0; i < 5; i++) { const x = Math.floor(rnd(i, 1, 72) * 120), y = Math.floor(rnd(i, 2, 72) * 90); for (let k = 0; k < 14; k++) if (!M[((y + (k >> 2)) % S) * S + ((x + k) % S)]) P(im, x + k, y + (k >> 2), idx(LIME, 0)); }
    return im;
  } },
  // 5. tarred board: black-brown boards lapped 8 high, tar crept to the lap edge in a thick lip, drips 2 wide running down from some laps, a wet sheen (iron) on the lit
  //    top row of a few boards, nails in 2 px groups.
  { k: 'rk_tar_lap', title: 'Tarred lapped boards with tar drips', kind: 'wall', paint() {
    const S = 128, R = [E.bark[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4]], im = mkI(S, R, 2.6);
    for (let c = 0; c < 16; c++) { const ws = fit(S, (k, h) => 30 + Math.floor(h * 34), 200 + c); let x = Math.floor(rnd(c, 1, 51) * 50);
      ws.forEach((w, n) => { const t = 2.6 + (rnd(c, n, 52) - 0.5) * 0.8; plank(im, x, c * 8, w, 8, R, t, { vert: false, seed: c * 7 + n, joint: 1.0 });
        for (let j = 0; j < 8; j++) P(im, x, c * 8 + j, idx(R, 0));
        if (rnd(c, n, 53) < 0.16) for (let i = 4; i < Math.min(w - 4, 14); i++) P(im, x + i, c * 8, idx(E.iron, 2.1 + (i % 5 === 0 ? 0.6 : 0)));
        for (let i = 0; i < w; i++) { P(im, x + i, c * 8 + 6, idx(R, 0.6)); P(im, x + i, c * 8 + 7, idx(R, 0)); }
        if (rnd(c, n, 54) < 0.5) { const dx = x + 6 + Math.floor(rnd(c, n, 55) * (w - 12)), len = 5 + Math.floor(rnd(c, n, 56) * 8); for (let j = 0; j < len; j++) for (let i = 0; i < 2; i++) P(im, dx + i, c * 8 + 8 + j, idx(R, i ? 1.4 : 0.4)); }
        if (rnd(c, n, 57) < 0.45) { P(im, x + 3, c * 8 + 3, idx(R, 0.2)); P(im, x + 4, c * 8 + 3, idx(R, 3.6)); }
        x += w; }); }
    return im;
  } },
  // 6. board wall roofed over with salvaged tin: seven sheets nailed on at irregular places (24 to 34 wide, 28 to 44 tall, each its own step of grey, half of them corrugated in
  //    4 px ribs), a row of 2 px nail heads along each head, a short rust run under some, a curl at the odd corner, the grey boards showing between. 256 so it never stamps.
  { k: 'rk_tin_patched', title: 'Board wall with nailed tin patches', kind: 'wall', paint() {
    const S = 256, im = mkI(S, SIL, 3.3), ws = fit(S, [8, 9, 8, 10, 8, 9, 7, 9], 3);
    let x = 0; ws.forEach((w, n) => { plank(im, x, 0, w, S, SIL, 3.2 + (rnd(n, 1, 61) - 0.5) * 1.2, { seed: n + 60, joint: 1.6, knot: rnd(n, 2, 62) < 0.3 ? [2, 8 + Math.floor(rnd(n, 3, 62) * 230)] : null }); x += w; });
    const cells = [[0, 0], [1, 0], [2, 1], [3, 0], [0, 2], [1, 3], [2, 2], [3, 3]];
    cells.forEach(([cx, cy], n) => { if (n === 7) return;
      const w = 24 + Math.floor(rnd(n, 1, 63) * 10), h = 28 + Math.floor(rnd(n, 2, 63) * 16), sx = cx * 64 + Math.floor(rnd(n, 3, 63) * (64 - w)), sy = cy * 64 + Math.floor(rnd(n, 4, 63) * (64 - h)), t = 1.4 + rnd(n, 5, 63) * 0.9, rib = n % 2;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = t; if (j === 0) c += 1.4; else if (j === 1) c += 0.5; else if (j === h - 1) c -= 1.8; else if (j === h - 2) c -= 0.6; if (i === w - 1) c += 0.9; else if (i === 0) c -= 1.2; if (rib && j > 1 && j < h - 2) c += [0.5, 0.2, -0.5, -0.2][i % 4]; P(im, sx + i, sy + j, idx(TIN, c)); }
      for (let i = 3; i < w - 3; i += 6) { nail(im, sx + i, sy + 3, TIN, 2.4); if (hash(i, sx, 5) < 0.4) for (let j = 4; j < 8; j++) P(im, sx + i, sy + j, idx(RUST, 1 + (j > 5 ? 0.8 : 0))); }
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - j; i++) P(im, sx + w - 1 - i, sy + h - 1 - j, idx(SIL, 1.6));
      clump(im, sx + 3, sy + h - 8, RUST, 1.6, n, 4); if (n % 3 === 0) clump(im, sx + w - 9, sy + h - 6, RUST, 2, n + 9, 4); });
    return im;
  } },
  // 7. a lodger's shack wall: upright planks 9 to 11 wide of mixed lengths of scrap, nailed to two round poles (7 across, shaded as cylinders) that run through, each plank
  //    seam bound over the pole with rope in a 4 wide twill.
  { k: 'rk_shack_lashed', title: 'Scrap planks lashed to cross poles with rope', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SIL, 3.0), ws = fit(S, [10, 9, 11, 10, 9, 10, 11, 9, 10, 9, 10], 5); let x = 0; const seams = [];
    ws.forEach((w, n) => { plank(im, x, 0, w, S, SIL, 3.0 + (rnd(n, 1, 71) - 0.5) * 1.5, { seed: n + 70, joint: 2, knot: rnd(n, 2, 72) < 0.3 ? [3, 6 + Math.floor(rnd(n, 3, 72) * 110)] : null }); if (rnd(n, 4, 73) < 0.5) { const y = 14 + Math.floor(rnd(n, 5, 73) * 100); for (let i = 1; i < w; i++) { P(im, x + i, y, idx(SIL, 1.4)); P(im, x + i, y + 1, idx(SIL, 4.2)); } } seams.push(x); x += w; });
    for (const py of [18, 82]) { const ph = 8; for (let j = 0; j < ph; j++) for (let i = 0; i < S; i++) { const f = j / (ph - 1); P(im, i, py + j, idx(E.bark, f < 0.2 ? 3.8 : f < 0.5 ? 3.2 : f < 0.8 ? 2.3 : 1.2)); } for (let i = 0; i < S; i++) if (i % 11 < 2 && hash(i, py, 5) < 0.3) P(im, i, py + 2, idx(E.bark, 2.6));
      seams.forEach((sx, n) => { if (n % 2 === (py > 50 ? 1 : 0)) for (let j = -1; j < ph + 1; j++) for (let i = -2; i < 2; i++) { const t = ((i + 2) + j + 8) % 4; P(im, sx + i, py + j, idx(ROPE, t < 2 ? 3.8 : 2.2 + (i === 1 ? 0.6 : 0))); } }); }
    return im;
  } },
  // 8. a patched plank wall of narrow boards 8 across: four boards (or lengths of board) replaced in new wood a step warmer with bright nail heads, one length nailed
  //    straight across a split over two boards; the old boards stay one grey family.
  { k: 'rk_patch_boards', title: 'Narrow silvered boards patched with fresh lengths', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SIL, 3.3), ws = fit(S, [8, 8, 9, 8, 7, 8, 9, 8], 7); let x = 0; const xs = [];
    ws.forEach((w, n) => { plank(im, x, 0, w, S, SIL, 3.2 + (rnd(n, 1, 81) - 0.5) * 1.2, { seed: n + 80, joint: 1.8, knot: rnd(n, 2, 82) < 0.35 ? [2, 6 + Math.floor(rnd(n, 3, 82) * 110)] : null, nails: rnd(n, 4, 83) < 0.6 ? [[2, 6], [2, 120]] : null }); xs.push([x, w]); x += w; });
    for (const [n, y, h] of [[2, 20, 44], [7, 78, 34], [11, 4, 30], [13, 96, 28]]) { const [px, pw] = xs[n % xs.length]; plank(im, px, y, pw, h, FRESH, 1.4 + (n % 2) * 0.2, { seed: n, joint: 1.2, nails: [[1, 2], [pw - 3, 2], [1, h - 3], [pw - 3, h - 3]] }); for (let i = 0; i < pw; i++) { P(im, px + i, y, idx(SIL, 1.2)); P(im, px + i, y + h, idx(SIL, 1.5)); } }
    // a cleat nailed across a split
    const [cx] = xs[4]; plank(im, cx - 4, 60, 26, 6, FRESH, 1.5, { vert: false, seed: 5, joint: 1.2 }); for (const nx of [cx - 2, cx + 18]) nail(im, nx, 62, E.iron, 4.2);
    return im;
  } },
];
