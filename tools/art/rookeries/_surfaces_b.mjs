// Rookeries surfaces, part B: eight more walls: damp boards, brick, nogging, rubble, shutters, felt, withy, scaffold.
//  rk_damp_boards | rk_brick_breast | rk_nogging | rk_rubble_sill | rk_shutter_row | rk_felt_batten | rk_hurdle | rk_scaffold_wall
import { P, G, idx, hash, mkI, lift, SIL, LATH, FRESH, FELT, BRK, MORT, STN, ROPE, WITHY, TIN, RUST, MOSS, DK, E, Z, fit, plank, nail, streak, clump, lash, bricks } from './_surfaces_kit.mjs';

const rnd = (a, b, s) => hash(a, b, s);
// a rectangle of bevelled colour lit from the upper right
const slab = (im, x, y, w, h, R, b, o = {}) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (o.f ? o.f(i, j) : 0); if (j === 0) t += o.hi ?? 1; else if (j === h - 1) t -= o.lo ?? 1.4; if (i === w - 1) t += 0.8; else if (i === 0) t -= 0.9; P(im, x + i, y + j, idx(R, t)); } };

export const PART_B = [
  // 9. damp boards: silvered boards 8 across; a sill board at the top (a dark rain run under it every second board, 3 to 6 wide, long and fading), the boards a step darker below a
  //    ragged tide line, and moss in 2 to 4 px groups gathered along the foot joints.
  { k: 'rk_damp_boards', title: 'Rain-streaked boards, dark below a sill, mossed at the foot', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SIL, 3.1), ws = fit(S, [8, 8, 9, 8, 7, 8, 9, 8], 11); let x = 0; const xs = [];
    ws.forEach((w, n) => { const tone = 3.2 + (rnd(n, 1, 91) - 0.5) * 1.0; plank(im, x, 0, w, S, SIL, tone, { seed: n + 90, joint: 1.6 });
      const tide = 62 + Math.floor(rnd(n, 2, 92) * 6); for (let y = tide; y < S; y++) for (let i = 1; i < w; i++) P(im, x + i, y, idx(SIL, tone - 0.9 - (y > 100 ? 0.4 : 0) + (i === w - 1 ? 0.8 : 0))); xs.push([x, w]); x += w; });
    slab(im, 0, 8, S, 6, SIL, 3.9, { f: (i, j) => (i % 37 === 36 ? -1.5 : 0) });
    for (let n = 0; n < ws.length; n += 1) { const [bx, bw] = xs[n]; if (n % 2 === 0 || rnd(n, 3, 93) < 0.3) { const sw = 3 + Math.floor(rnd(n, 4, 93) * 3), sx = bx + 1 + Math.floor(rnd(n, 5, 93) * Math.max(1, bw - sw - 2)); for (let j = 0; j < 60 + Math.floor(rnd(n, 6, 93) * 24); j++) for (let i = 0; i < sw; i++) lift(im, sx + i, 14 + j, i === sw - 1 && sw > 3 ? 0 : -1); } }
    for (let n = 0; n < 26; n++) { const mx = Math.floor(rnd(n, 1, 94) * S), my = 100 + Math.floor(rnd(n, 2, 94) * 26); clump(im, mx, my, MOSS, 1.2 + rnd(n, 3, 94) * 1.6, n, 4); }
    return im;
  } },
  // 10. the chimney-breast: brick in running bond, courses 8 high, bricks 16 long in three close tones with a pale lime joint; a few chipped bricks; an iron tie-plate
  //     (a square anchor plate with a bolt) in two places.
  { k: 'rk_brick_breast', title: 'Brick chimney-breast, running bond, with tie plates', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BRK, 2);
    bricks(im, { bh: 8, bw: 16, seed: 17, joint: [E.hall, 2], pick: (n, j, h) => [BRK, 2.2 + (h < 0.25 ? -0.9 : h > 0.75 ? 0.9 : 0)] });
    for (let n = 0; n < 7; n++) { const x = Math.floor(rnd(n, 1, 101) * 30) * 4 + 2, y = Math.floor(rnd(n, 2, 101) * 15) * 8 + 1; for (let j = 0; j < 3; j++) for (let i = 0; i < 4 - j; i++) P(im, x + i, y + j, idx(E.hall, 2.0)); }
    for (const [px, py] of [[40, 24], [104, 88]]) { for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) P(im, px + i, py + j, idx(E.iron, (i === 0 || j === 6) ? 1.0 : (i === 6 || j === 0) ? 3.4 : 2.2)); P(im, px + 3, py + 3, idx(E.iron, 4.2)); P(im, px + 2, py + 3, idx(E.iron, 0.6)); for (let j = 7; j < 14; j++) P(im, px + 2 + (j % 2), py + j, idx(RUST, 1.0)); }
    return im;
  } },
  // 11. timber and brick nogging: silvered oak posts 6 wide every 32 with a rail 6 high each 64, the panels between filled with small bricks (8 x 3 and a joint) in running bond,
  //     one panel braced across by a diagonal strut. Running bond, never herringbone.
  { k: 'rk_nogging', title: 'Timber frame filled with small running-bond brick', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BRK, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const c = Math.floor(y / 4), jj = y % 4, off = (c % 2) * 4, bx = (x + off) % 8; let t = 2.1 + (rnd(Math.floor((x + off) / 8), c, 111) - 0.5) * 1.6; if (jj === 3 || bx === 7) { P(im, x, y, idx(E.hall, 2)); continue; } if (jj === 0) t += 0.7; if (bx === 6) t += 0.5; P(im, x, y, idx(BRK, t)); }
    for (const px of [0, 32, 64, 96]) plank(im, px, 0, 6, S, SIL, 2.6, { seed: px, joint: 1.2, knot: px === 64 ? [1, 40] : null });
    for (const ry of [0, 64]) plank(im, 0, ry, S, 6, SIL, 2.7, { vert: false, seed: ry + 3, joint: 1.4 });
    for (let t = 0; t < 58; t++) for (let k = 0; k < 5; k++) { const x = 38 + t + k - 1, y = 70 + 52 - Math.round(t * 1.0) - 4; if (y > 70 && y < 124) P(im, x, y, idx(SIL, 2.4 + (k === 4 ? 0.9 : k === 0 ? -0.8 : 0))); }
    for (const px of [0, 32, 64, 96]) for (const ry of [0, 64]) { P(im, px + 2, ry + 2, idx(SIL, 0.8)); P(im, px + 3, ry + 2, idx(SIL, 4)); }
    return im;
  } },
  // 12. a ground storey of rough rubble: courses 9 to 15 high of unmatched stones (14 to 34 long, a chipped corner or two, three close grey tones, one grey family), dark dirt joints,
  //     a hint of moss in joints, and a timber sill beam 12 high laid along the course 64 down with a scarf joint and two pegs.
  { k: 'rk_rubble_sill', title: 'Rough rubble ground storey with a timber sill beam', kind: 'wall', paint() {
    const S = 128, im = mkI(S, STN, 0.2), rows = [[0, 14], [14, 11], [25, 15], [40, 10], [50, 14], [64, 8], [88, 12], [100, 14], [114, 14]];
    rows.forEach(([y0, h], r) => { const ws = fit(S, (k, q) => 10 + Math.floor(q * 22), 120 + r); let x = Math.floor(rnd(r, 1, 121) * 30);
      ws.forEach((w, n) => { const b = 2.2 + (rnd(r, n, 122) - 0.5) * 1.8, hh = Math.max(6, h - 1 - Math.floor(rnd(r, n, 123) * 4)), top = y0 + (h - hh) - (rnd(r, n, 129) < 0.3 ? 1 : 0), ww = w - 1 - (rnd(r, n, 128) < 0.4 ? 1 : 0);
        for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const cut = (i + j < 2 + Math.floor(rnd(r, n, 124) * 2)) || (ww - 1 - i + hh - 1 - j < 2 + Math.floor(rnd(r, n, 125) * 3)) || (ww - 1 - i + j < 2 + Math.floor(rnd(r, n, 126) * 2)) || (i + hh - 1 - j < 2); if (cut) continue; let t = b; if (j === 0) t += 1.0; else if (j === hh - 1) t -= 0.9; if (i === ww - 1) t += 0.7; else if (i === 0) t -= 0.7; P(im, x + i, top + j, idx(STN, t)); }
        x += w; }); });
    plank(im, 0, 72, S, 12, SIL, 2.9, { vert: false, seed: 9, joint: 1.6 });
    for (let j = 0; j < 12; j++) P(im, 56, 72 + j, idx(SIL, 0.6)); for (let j = 0; j < 12; j++) P(im, 57, 72 + j, idx(SIL, 3.9));
    for (const px of [20, 96]) { P(im, px, 77, idx(E.bark, 0.4)); P(im, px + 1, 77, idx(SIL, 4.4)); P(im, px, 78, idx(E.bark, 0.4)); P(im, px + 1, 78, idx(E.bark, 1)); }
    for (let n = 0; n < 8; n++) clump(im, Math.floor(rnd(n, 1, 127) * S), [11, 22, 46, 58, 98, 112][n % 6] + 0, MOSS, 1.2, n, 3);
    return im;
  } },
  // 13. a row of shutters in a plank wall, 256 square so the windows fall at no regular pitch: a closed pair (26 x 34, each leaf of three boards with two ledges, a strap hinge and a
  //     latch), a narrow single, a pair with the left leaf open (a dark opening and the leaf flat against the wall), a garret hatch 22 x 24.
  { k: 'rk_shutter_row', title: 'Plank wall with closed and half-open shutters of unlike widths', kind: 'wall', paint() {
    const S = 256, im = mkI(S, SIL, 3.1), ws = fit(S, [8, 9, 8, 10, 8, 9, 7, 9], 13); let x = 0;
    ws.forEach((w, n) => { plank(im, x, 0, w, S, SIL, 3.1 + (rnd(n, 1, 131) - 0.5) * 1.2, { seed: n + 130, joint: 1.6 }); x += w; });
    const leaf = (lx, ly, w, h, lean) => { // a shutter leaf: vertical boards, two ledges, a strap hinge at the outer edge
      plank(im, lx, ly, w, h, SIL, 2.4, { seed: lx + ly, joint: 1.4 });
      for (let i = 4; i < w; i += 4) for (let j = 0; j < h; j++) P(im, lx + i, ly + j, idx(SIL, 1.2));
      for (const ly2 of [ly + 4, ly + h - 8]) { plank(im, lx, ly2, w, 4, SIL, 3.0, { vert: false, seed: ly2, joint: 1.2 }); }
      const hx = lean ? lx + 1 : lx + w - 6; for (const hy of [ly + 5, ly + h - 7]) { for (let i = 0; i < 5; i++) { P(im, hx + i, hy, idx(E.iron, 3.2)); P(im, hx + i, hy + 1, idx(E.iron, 1.6)); } P(im, lx + (lean ? w - 3 : 2), ly + h * 0.5, idx(E.iron, 3.8)); } };
    const frame = (fx, fy, w, h) => { slab(im, fx - 3, fy - 4, w + 6, 4, SIL, 3.5); slab(im, fx - 3, fy + h, w + 6, 4, SIL, 3.3); for (let j = 0; j < h; j++) { P(im, fx - 2, fy + j, idx(SIL, 1.6)); P(im, fx - 1, fy + j, idx(SIL, 2.2)); P(im, fx + w, fy + j, idx(SIL, 4.2)); } };
    // A closed pair
    frame(24, 40, 26, 34); leaf(24, 40, 13, 34, true); leaf(37, 40, 13, 34, false);
    // B narrow single
    frame(104, 132, 14, 34); leaf(104, 132, 14, 34, true);
    // C left leaf open
    frame(160, 28, 26, 34); for (let j = 0; j < 34; j++) for (let i = 0; i < 13; i++) P(im, 160 + i, 28 + j, idx(DK, 0.4 + (j < 3 ? -0.3 : 0))); leaf(173, 28, 13, 34, false);
    for (let j = 0; j < 34; j++) for (let i = 0; i < 3; i++) P(im, 156 + i, 28 + j, idx(SIL, i === 2 ? 4.2 : 2.2));
    // D second pair, right leaf wedged ajar by a gap
    frame(196, 150, 26, 34); leaf(196, 150, 13, 34, true); leaf(209, 150, 13, 34, false); for (let j = 4; j < 30; j++) P(im, 209, 150 + j, idx(DK, 0.2));
    // E garret hatch with a bar
    frame(36, 176, 22, 24); leaf(36, 176, 22, 24, true); plank(im, 34, 186, 26, 4, SIL, 3.6, { vert: false, seed: 4, joint: 1.2 });
    return im;
  } },
  // 14. tarred roofing felt laid up the wall in strips 14 wide with a 3 px batten over each seam, nailed every 12; each strip a step of its own black-brown, the odd lap across where
  //     two lengths meet (a lit lip over a dark shadow), and one torn corner showing grey board beneath.
  { k: 'rk_felt_batten', title: 'Tarpaper strips with battens, laps and a torn corner', kind: 'wall', paint() {
    const S = 128, im = mkI(S, FELT, 2.4), ws = fit(S, [16], 1);
    ws.forEach((w, n) => { const x0 = n * 16, t = 2.5 + (rnd(n, 1, 141) - 0.5) * 1.0;
      for (let y = 0; y < S; y++) for (let i = 3; i < 16; i++) P(im, x0 + i, y, idx(FELT, t + (i === 15 ? 0.6 : 0) + (rnd(n, y >> 3, 142) < 0.12 ? -0.5 : 0)));
      const ly = 20 + Math.floor(rnd(n, 2, 143) * 90); for (let i = 3; i < 16; i++) { P(im, x0 + i, ly, idx(FELT, t + 1.3)); P(im, x0 + i, ly + 1, idx(FELT, t - 1.1)); P(im, x0 + i, ly + 2, idx(FELT, t - 0.6)); }
      plank(im, x0, 0, 3, S, SIL, 3.0, { seed: n + 140, joint: 1.0 });
      for (let y = 5 + (n * 5) % 12; y < S; y += 12) nail(im, x0, y, TIN, 2.4); });
    for (let j = 0; j < 12; j++) for (let i = 0; i < 12 - j; i++) { P(im, 64 + i + 3 + 0, 56 + j, idx(SIL, 2.2 + (j === 0 ? 0.8 : 0) + (i === 11 - j ? -0.6 : 0))); }
    return im;
  } },
  // 15. a withy hurdle: stakes 4 wide every 12, rods 3 high on a 4 px pitch woven over one stake and under the next (the weave is the rhythm, drawn rod by rod), each rod its own
  //     brown, the stakes a step lighter; flat, no ropes.
  { k: 'rk_hurdle', title: 'Woven withy hurdle on stakes', kind: 'wall', paint() {
    const S = 128, im = mkI(S, E.bark, 1), stakes = []; for (let x = 0; x < S; x += 12) stakes.push(x === 120 ? 116 : x);
    for (let x = 4; x < S; x += 12) { const sx = x - 2; for (let y = 0; y < S; y++) for (let i = 0; i < 4; i++) P(im, sx + i, y, idx(WITHY, 2.3 + (i === 3 ? 0.9 : i === 0 ? -0.8 : 0) + (rnd(sx, y >> 4, 151) < 0.15 ? -0.4 : 0))); }
    for (let r = 0; r < S / 4; r++) for (let k = 0; k < 11; k++) { const sx = k * 12 + 2, front = (k + r) % 2 === 0, t = 1.2 + (rnd(r, k >> 1, 152) - 0.5) * 1.4; // rod from stake k to stake k+1
      for (let x = sx + (front ? 0 : 4); x < sx + 12 + (front ? 4 : 0) - (front ? 0 : 0); x++) { if (!front && ((x - 2) % 12) < 4) continue; for (let j = 0; j < 3; j++) P(im, x, r * 4 + j, idx(WITHY, t + (j === 0 ? 1.1 : j === 2 ? -1.2 : 0) + (rnd(x >> 2, r, 153) < 0.1 ? 0.5 : 0))); } }
    return im;
  } },
  // 16. a lashed pole scaffold against a dark lath wall: round standards 6 wide on a 64 pitch, ledgers 6 high on a 64 pitch, a diagonal brace 4 thick, a walking plank on the ledger,
  //     and a rope lashing (3 wraps) at every crossing. The poles are shaded as cylinders (lit on the right).
  { k: 'rk_scaffold_wall', title: 'Lashed pole scaffold against lath', kind: 'wall', paint() {
    const S = 128, im = mkI(S, E.bark, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(E.bark, 1.2 + (y % 6 < 2 ? 0.7 : 0) + (rnd(x >> 5, y >> 2, 161) < 0.1 ? -0.5 : 0)));
    const pole = (x, y, w, h, vert) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const f = (vert ? i : j) / (w - 1 || 1), a = vert ? 0 : 1; const ff = vert ? f : j / (h - 1); P(im, x + i, y + j, idx(SIL, 1.2 + (ff < 0.2 ? 0.3 : ff < 0.5 ? 1.3 : ff < 0.8 ? 2.3 : 3.2) * (vert ? 1 : 1) - (vert ? 0 : 0))); } };
    // braces first (behind), then ledgers, standards, plank, lashings
    for (let t = 0; t < 64; t++) for (let k = 0; k < 4; k++) { const x = 17 + t, y = 88 - t + k - 1; P(im, x, y, idx(SIL, 1.4 + (k === 0 ? 1.0 : k === 3 ? -0.8 : 0.2))); }
    for (const ly of [24, 88]) for (let j = 0; j < 6; j++) for (let i = 0; i < S; i++) { const f = j / 5; P(im, i, ly + j, idx(SIL, f < 0.2 ? 4.2 : f < 0.5 ? 3.5 : f < 0.8 ? 2.5 : 1.4)); }
    for (const sx of [14, 78]) for (let y = 0; y < S; y++) for (let i = 0; i < 6; i++) P(im, sx + i, y, idx(SIL, i === 0 ? 1.4 : i < 3 ? 2.4 : i < 5 ? 3.4 : 4.2));
    for (let j = 0; j < 4; j++) for (let i = 20; i < 76; i++) P(im, i, 56 + j, idx(SIL, j === 0 ? 4.4 : j === 3 ? 1.4 : 3.2));
    for (const sx of [14, 78]) for (const ly of [24, 88]) { for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) { P(im, sx + i, ly - 3 + k * 3 + (i >> 2), idx(ROPE, 3.4 + (i === 5 ? 0.8 : 0))); P(im, sx + i, ly - 3 + k * 3 + (i >> 2) + 1, idx(ROPE, 1.6)); } }
    for (const [sx, ly] of [[14, 56], [78, 56]]) for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) { P(im, sx + i, ly + k * 3, idx(ROPE, 3.4)); P(im, sx + i, ly + k * 3 + 1, idx(ROPE, 1.6)); }
    return im;
  } },
];
