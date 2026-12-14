// Barracks surfaces, part B: walls with other bonds.
//  bk_brick_dressed (128) | bk_rubble_through (256) | bk_gate_rusticated (128) | bk_guard_planks | bk_shutter_wall (128) | bk_slate_hung | bk_shed_braced (128) | bk_parapet_drain (128)
import { dt, P, idx, hash, lift, mkI, SLATE, LIME, DEAL, GREYD, WARM, HONEY, BUFF, OLDDEAL, BRICK, MORT, SLT, E, blk, lay, courses, fit, bt, nail, plank, diag, IR, wrap } from './_surfaces_kit.mjs';

export const PART_B = [
  // 9. brick in Flemish bond (stretcher 16, header 8, alternating, each course a half period along), dressed with slate quoins on the east end and a string course of stone across it
  { k: 'bk_brick_dressed', title: 'Brick in Flemish bond with slate quoins and a string course', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BRICK, 0), rows = Array.from({ length: 16 }, (_, r) => ({ h: 8, w: [...Array(5).fill([16, 8]).flat(), 8], off: (r % 2) * 12 }));
    lay(im, 0, rows, (r, n, x, w) => [BRICK, bt(hash(r, n, 111), 3, 0.2, 0.82), { M: LIME, mt: 2, e: 0 }]);
    for (let k = 0; k < 16; k++) { if (k === 8) continue; const long = k % 2 === 0, w = long ? 28 : 16; blk(im, 100 + (28 - w), k * 8, w, 8, SLATE, bt(hash(k, 3, 113), 2, 0.25, 0.8), {}); }
    let x = -8; for (const w of fit(S + 8, [32, 28, 36], 6)) { blk(im, x, 64, w, 8, SLATE, 3, { rim: 1 }); x += w; }
    return im;
  } },
  // 10. rubble with long through-stones: uneven courses 8..16 high, stones 10..30 long with rounded corners and a thick joint, a long through-stone (36..48) in about one course in three
  { k: 'bk_rubble_through', title: 'Grey rubble with long through-stones', kind: 'wall', paint() {
    const S = 256, im = mkI(S, SLATE, 0); let y = 0, r = 0;
    while (y < S) {
      let h = 9 + Math.floor(hash(r, 1, 121) * 7); if (S - y - h < 9) h = S - y;
      const thru = hash(r, 2, 121) < 0.4, ws = []; let t = 0; const tp = Math.floor(hash(r, 3, 121) * 200);
      while (t < S) { let w = 12 + Math.floor(hash(t, r, 122) * 18); if (thru && t >= tp && !ws.some((q) => q > 34)) w = 40 + Math.floor(hash(r, 4, 121) * 8); if (t + w > S) w = S - t; if (S - t - w < 10) w = S - t; ws.push(w); t += w; }
      let x = -Math.floor(hash(r, 5, 121) * 14);
      ws.forEach((w, n) => { const tt = w > 34, hh = hash(r, n, 123), b = tt ? 3 : bt(hh, 2, 0.22, 0.8), hj = h - (hash(n, r, 124) < 0.4 ? 1 : 0);
        blk(im, x, y, w, hj, SLATE, b, { cut: hash(r, n, 125) < 0.3 ? 2 : 0, cutR: hash(n, r, 126) < 0.5, f: (i, j) => (!tt && hh > 0.6 && j > 3 && j < hj - 3 && i > 3 && i < w - 5 && hash(i >> 2, j >> 2, 127 + n) < 0.35 ? -1 : 0) });
        for (const [cx, cy] of [[1, hj - 2], [w - 1, hj - 2], [w - 1, 1]]) if (hash(cx, n + r, 128) < 0.5) P(im, x + cx, y + cy, idx(SLATE, 0)); x += w; });
      y += h; r++; }
    return im;
  } },
  // 11. parade-gate blocks: big dressed blocks 32 x 16 in running bond, each with a flat 3 px margin and a raised pecked face (lit top and east, shaded west and foot)
  { k: 'bk_gate_rusticated', title: 'Parade-gate blocks with flat margins and raised faces', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SLATE, 0);
    for (let r = 0; r < 8; r++) for (let n = 0; n < 4; n++) { const x = n * 32 - (r % 2) * 16, y = r * 16, b = bt(hash(r, n, 131), 2, 0.25, 0.8);
      for (let j = 0; j < 16; j++) for (let i = 0; i < 32; i++) { let t, ring = i < 4 || j < 4 || i > 28 || j > 11;
        if (i === 0 || j === 15) t = 0; else if (ring) t = b - 1 + (j === 1 ? 2 : 0) + (i === 31 ? 1 : 0) - (j === 14 ? 1 : 0);
        else { t = b + (j === 4 ? 1 : 0) + (i === 28 ? 1 : 0) + (j === 11 ? -1 : 0) + (i === 4 ? -1 : 0); const pk = hash(i >> 1, j >> 1, 132 + r * 5 + n); if (pk < 0.06 && i > 5 && i < 27 && j > 5 && j < 10) t -= 1; }
        P(im, x + i, y + j, idx(SLATE, t)); } }
    return im;
  } },
  // 12. a guardroom wall: dark deal planks laid long (6 high), iron straps running up every 32 with nails every 8, a hinge-eye on each strap
  { k: 'bk_guard_planks', title: 'Guardroom planks with upright iron straps', kind: 'wall', paint() {
    const S = 64, im = mkI(S, OLDDEAL, 3);
    for (let r = 0; r < 11; r++) { const h = r === 10 ? 4 : 6; let x = -((r * 19) % 32); for (const w of fit(S, [32, 24, 40], r + 140)) { plank(im, x, r * 6, w, h, OLDDEAL, dt(hash(r, x, 141)), { vert: false, seed: r + 142, sh: r * 5, seam: 2 }); x += w; } }
    const sx = 26; for (let y = 0; y < S; y++) for (let i = 0; i < 5; i++) P(im, sx + i, y, idx(IR, i === 0 ? 2 : i === 4 ? 4 : 3)); for (let y = 3; y < S; y += 10) nail(im, sx + 1, y, IR, 5);
    for (const hy of [12, 44]) { for (let j = 0; j < 5; j++) for (let i = 0; i < 12; i++) P(im, sx + 5 + i, hy + j, idx(IR, j === 0 ? 4 : j === 4 ? 1 : 3)); nail(im, sx + 8, hy + 1, IR, 5); nail(im, sx + 13, hy + 1, IR, 5); for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) P(im, sx + 17 + i, hy - 1 + j, idx(IR, i === 2 ? 4 : 2)); }
    return im;
  } },
  // 13. a shuttered-window wall in STACK bond (square 16 x 8 blocks, joints running straight up): two closed pairs of shutters, 26 x 34, a stone sill and lintel, the right leaf hung a pixel low
  { k: 'bk_shutter_wall', title: 'Stack-bond stone with closed shutters', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SLATE, 0), rows = Array.from({ length: 16 }, () => ({ h: 8, w: Array(8).fill(16), off: 0 }));
    lay(im, 0, rows, (r, n) => [SLATE, bt(hash(r, n, 151), 2, 0.2, 0.84), {}]);
    for (const [wx, wy] of [[14, 14], [78, 76]]) {
      for (let j = 0; j < 34; j++) for (let i = 0; i < 26; i++) P(im, wx + i, wy + j, idx(SLATE, 0));
      for (const [lx, lw, dy] of [[wx + 1, 11, 0], [wx + 14, 11, 1]]) for (let bnd = 0; bnd < 3; bnd++) { const bx = lx + bnd * 4 - (bnd === 2 && lw === 11 ? 0 : 0), bw = bnd === 2 ? lw - 8 : 4; plank(im, bx, wy + 1 + dy, bw, 32 - dy, GREYD, dt(hash(bnd, lx, 152)), { seed: bnd + lx, seam: 2 }); }
      for (const [lx, dy] of [[wx + 1, 0], [wx + 14, 1]]) for (const by of [6, 22]) { for (let j = 0; j < 4; j++) for (let i = 0; i < 11; i++) P(im, lx + i, wy + dy + by + j, idx(OLDDEAL, j === 0 ? 5 : j === 3 ? 2 : 4)); nail(im, lx + 2, wy + dy + by + 1, IR, 4); nail(im, lx + 8, wy + dy + by + 1, IR, 4); }
      for (let i = -2; i < 28; i++) { P(im, wx + i, wy + 34, idx(SLATE, 5)); P(im, wx + i, wy + 35, idx(SLATE, 4)); P(im, wx + i, wy + 36, idx(SLATE, 1)); P(im, wx + i, wy - 1, idx(SLATE, 4)); P(im, wx + i, wy - 2, idx(SLATE, 3)); P(im, wx + i, wy - 3, idx(SLATE, 1)); }
    }
    return im;
  } },
  // 14. slate-hung gable: slates 12 wide, courses 8 high, each course half a slate along; the foot of each slate a lit edge, a shadow on the course beneath
  { k: 'bk_slate_hung', title: 'Slate-hung wall in flat courses', kind: 'wall', paint() {
    const S = 64, im = mkI(S, SLT, 2);
    for (let r = 0; r < 8; r++) { const off = (r % 2) * 6, ws = fit(S - 4, [12], 1); let x = -off; for (let n = 0; n < 6; n++) { const w = n === 5 ? 64 - 60 + 8 : 12, hh = hash(r, n, 161);
      for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) { let t = bt(hh, 2, 0.12, 0.92); if (j < 2) t -= 1; if (j === 7) t = 4; if (i === 0) t -= 1; if (i === 11 && j < 7) t += 1; if (j === 7 && i === 0) t = 1; P(im, x + i, r * 8 + j, idx(SLT, t)); }
      x += 12; } }
    return im;
  } },
  // 15. a drill-shed wall: a braced timber frame (posts 8, girts 8, 56 square bays) over dark upright boards, a diagonal brace in each bay, the braces alternating hand
  { k: 'bk_shed_braced', title: 'Drill-shed boards in a braced frame', kind: 'wall', paint() {
    const S = 128, im = mkI(S, OLDDEAL, 2);
    for (let x = 0; x < S; x += 8) plank(im, x, 0, 8, S, OLDDEAL, bt(hash(x, 1, 171), 2, 0.25, 0.8), { seed: x + 172, seam: 2 });
    for (const [bx, by, dir] of [[0, 0, 1], [64, 0, -1], [0, 64, -1], [64, 64, 1]]) {
      if (dir > 0) diag(im, bx + 8, by + 9, bx + 62, by + 63, 8, (k, t) => idx(DEAL, k === 0 ? 1 : k < t - 2 ? 3 : 2)); else diag(im, bx + 62 - 7, by + 9, bx + 8, by + 63, 8, (k, t) => idx(DEAL, k === 0 ? 1 : k < t - 2 ? 3 : 2));
    }
    for (const px of [0, 64]) plank(im, px, 0, 8, S, DEAL, 3, { seed: px + 173, seam: 2 });
    for (const py of [0, 64]) { plank(im, 0, py, S, 8, DEAL, 3, { vert: false, seed: py + 174, seam: 2 }); for (const nx of [20, 44, 84, 108]) nail(im, nx, py + 3, IR, 4); }
    for (const px of [0, 64]) for (const ny of [20, 44, 84, 108]) nail(im, px + 3, ny, IR, 4);
    return im;
  } },
  // 16. the inner face of a parapet: ashlar in uneven long courses (24..44) over a drain channel (a dark trough 6 deep, a lit lip, weep-holes every 48) on a plinth course
  { k: 'bk_parapet_drain', title: 'Parapet inner face over a stone drain channel', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SLATE, 0), rows = courses(S, 12, 8, [44, 28, 36, 24, 40], (r) => Math.floor(hash(r, 3, 181) * 40), 181);
    lay(im, 0, rows, (r, n, x, w) => [SLATE, bt(hash(r, n, 183), 2, 0.2, 0.82), { cut: hash(r, n, 184) < 0.05 ? 3 : 0 }]);
    for (let j = 0; j < 8; j++) for (let i = 0; i < S; i++) P(im, i, 96 + j, idx(SLATE, j === 0 ? 0 : j < 6 ? 1 : j === 6 ? 3 : 5));
    for (const wx of [20, 68, 116]) for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) P(im, wx + i, 97 + j, idx(SLATE, j === 4 ? 1 : 0));
    const rows2 = courses(S, 3, 8, [32, 24, 40], (r) => r * 11, 191); lay(im, 104, rows2, (r, n) => [SLATE, bt(hash(r, n, 193), 3, 0.2, 0.84), { rim: 1 }]);
    return im;
  } },
];
