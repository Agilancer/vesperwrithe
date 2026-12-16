// The Castle Approach, surfaces part D: the five ceilings (soffits). The engine shows a ceiling's BOTTOM rows over the air, so each puts
// its underside at the foot of the tile and repeats sensibly above it. Roster: _surfaces_a.mjs.
import { roll, rockBeds, Tx, BAS, CYC, IR, RU, THORN, OAK, WA, RIME, field, band3, fit, pvor, scatter, blocks, facets, stain, hash, wd, wrap, L, clamp } from './_surfaces_kit.mjs';

export const ITEMS = [
  // 18. the underside of a basalt overhang: the rock above it dim in two thick beds, then ONE ragged lip: its front face (lit on its
  //     upper arris, broken back in notches where pieces have dropped), wet drip streaks 2 px wide running down it to the lip, and the
  //     lip's underside in black shadow down to the soffit (nothing hangs from it)
  { k: 'ap_ceil_overhang', title: 'Basalt overhang: one ragged lip streaked by drips', kind: 'ceiling', paint() {
    const S = 64, T = new Tx(S, BAS, 2.0), F = field(221, S, 4, 2), G = field(222, S, 5, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, BAS, 1.9 + (y > 18 + F(x, 3) * 2 ? 0.3 : 0));
    for (let x = 0; x < S; x++) { const y = 18 + Math.round(F(x, 3) * 2); T.set(x, y, BAS, 0.8); T.set(x, y + 1, BAS, 2.8); }   // a parting in the rock above
    const top = (x) => 37 + Math.round(F(x + 20, 9) * 1.6), bot = (x) => { const u = wrap(x, S); let b = 54; if (u >= 12 && u < 19) b -= u < 14 || u > 16 ? 2 : 4; if (u >= 41 && u < 45) b -= 2; if (u >= 30 && u < 33) b -= 1; return b; };   // broken back in notches, never hanging
    for (let x = 0; x < S; x++) { const t0 = top(x), b0 = bot(x);
      T.set(x, t0 - 1, BAS, 0.7);                                                                    // the parting over the lip's stratum
      for (let y = t0; y < b0; y++) { const j = y - t0; T.set(x, y, BAS, j === 0 ? 4.8 : j === 1 ? 4.0 : 3.3 - (j > (b0 - t0) * 0.6 ? 0.3 : 0)); }
      T.set(x, b0 - 1, BAS, 2.4);                                                                    // the lip's lower arris, turned from the moon
      for (let y = b0; y < S; y++) T.set(x, y, BAS, y === S - 1 ? 1.6 : 0.6 + (y === b0 ? 0.2 : 0)); }  // the underside, black
    for (const [x, l] of [[6, 0], [23, 2], [33, 1], [52, 0], [58, 3]]) { const t0 = top(x), b0 = bot(x);   // drip streaks: wet and dark, a cool sheen down their east edge
      for (let y = t0 + 1 + l; y < b0 - 1; y++) { T.set(x, y, BAS, 2.2); T.set(x + 1, y, WA, y < b0 - 4 ? 2 : 1); } }
    return T.img();
  } },

  // 19. the roof of a tunnel cut through the crag: smooth-cut planes (each advance of the cut its own plane, the step between them lit),
  //     dressed in horizontal bands of diagonal pick strokes, each band struck the other way to the one before, smooth strips between
  { k: 'ap_ceil_cut_tunnel', title: 'Cut tunnel roof: smooth-cut planes dressed in bands of diagonal pick strokes', kind: 'ceiling', paint() {
    const S = 128, T = new Tx(S, BAS, 3.0);
    const adv = fit(S, (k, q) => 28 + Math.floor(q * 18), 231, 20), ax = []; let u = 0; for (const w of adv) { ax.push(u); u += w; }
    const plane = (x, y) => { const uu = wrap(x - 17 - Math.round(Math.sin((y * 6.2832) / S + ax.length) * 1.6 + Math.sin((y * 18.85) / S + 1) * 0.8), S); let k = 0; while (k + 1 < ax.length && uu >= ax[k + 1]) k++; return [k, uu - ax[k]]; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const [k, p] = plane(x, y); let t = [2.7, 3.1, 2.9, 3.4][k % 4]; if (p === 0) t = 1.2; else if (p === 1) t += 1.0; T.set(x, y, BAS, t); }
    const bands = fit(S, [16, 6, 18, 7, 15, 6, 17, 7, 16, 6, 14], 232, 6); let y0 = 0;
    bands.forEach((h, bi) => { if (bi % 2 === 0) { const s = (bi / 2) % 2 ? 1 : -1, gs = fit(S, (k, q) => 4 + Math.floor(q * 4), 233 + bi, 4); let g = 0;
        for (const w of gs) { const j0 = 1 + Math.floor(hash(g, bi, 234) * 3), j1 = h - 1 - Math.floor(hash(g, bi, 235) * 3), d = 0.9 + hash(g, bi, 236) * 0.5;   // one tooled groove across the band
          for (let j = j0; j < j1; j++) { const x = g + s * j, y = y0 + j; T.add(x, y, -d); if (s > 0) T.add(x, y + 1, 0.8); else T.add(x + 1, y, 0.6); }
          g += w; } }
      else for (let x = 0; x < S; x++) { T.add(x, y0, 0.4); T.add(x, y0 + h - 1, -0.3); }   // a smooth strip
      y0 += h; });
    return T.img();
  } },

  // 20. the crossbow gallery's plank roof from below, ONE band of it to the tile: the boards in section on top, the joist ends every 32
  //     under them (squared and sawn, one split by a check, each in an iron stirrup), the dark of the gallery between, and the wall plate
  //     the joists sit on; over the boards the roof space, black to the top of the tile
  { k: 'ap_ceil_gallery_planks', title: 'Gallery plank roof from below: one board band, joist ends every 32 on the wall plate', kind: 'ceiling', paint() {
    const S = 64, T = new Tx(S, BAS, 0.6), B = 32;
    const grain = (x, y, sd) => (hash(Math.floor((x + y * 7) / 11), y, sd) < 0.14 ? -0.6 : 0);
    for (let y = 0; y < B; y++) for (let x = 0; x < S; x++) T.set(x, y, BAS, 0.5 + (y > B - 8 ? 0.3 : 0));
    for (let x = 0; x < S; x++) { [2.0, 3.6, 3.2, 3.0, 2.6, 1.4].forEach((t, j) => T.set(x, B + j, OAK, t + (j > 0 && j < 5 ? grain(x, j, 1) : 0) + ((x + 9) % 37 === 0 && j < 5 ? -2 : 0)));   // the boards
      T.set(x, B + 6, BAS, 0.3); for (let j = 7; j < 21; j++) T.set(x, B + j, BAS, 0.5 + (j > 15 ? 0.2 : 0)); }
    [[6, false], [38, true]].forEach(([jx, check]) => {   // the joist ends: squared and sawn, an iron stirrup round each
      for (let j = 0; j < 14; j++) for (let i = 0; i < 9; i++) { const ck = check && i === 4 && j > 4 && j < 11; T.set(jx + i, B + 6 + j, OAK, (i === 0 ? 1.6 : i === 8 ? 3.4 : 2.6 + (i > 5 ? 0.3 : 0)) - (j === 13 ? 1 : 0) + (j === 0 ? -0.8 : 0) - (ck ? 1.4 : 0)); }
      for (let j = 8; j < 20; j++) { T.set(jx - 1, B + j, IR, 2.2); T.set(jx + 9, B + j, IR, 3.8); }
      for (let i = -1; i < 10; i++) T.set(jx + i, B + 20, IR, i < 4 ? 2.4 : 3.6);
      T.set(jx + 9, B + 10, IR, 4.8); T.set(jx - 1, B + 10, IR, 3.2); });
    for (let x = 0; x < S; x++) [3.6, 3.0, 3.0, 2.8, 2.8, 2.6, 2.6, 2.4, 2.2, 1.8, 1.2].forEach((t, j) => T.set(x, B + 21 + j, OAK, t + (j > 0 && j < 9 ? grain(x + 31, j, 2) : 0)));   // the wall plate
    for (const bx of [22, 54]) { T.set(bx, B + 24, IR, 2.6); T.set(bx + 1, B + 24, IR, 4.4); }
    return T.img();
  } },

  // 21. a natural rock arch, its soffit cracked; out of the cracks come black thorn roots in THREE clumps, each different (four strands
  //     braiding into one cord, three short ones twisting together and blown west, five off a long crack with a loop in the cord), every
  //     clump tapering to a single blunt tail; each strand 2 px, a dark core with its rim lit toward the moon, shadow down-left
  { k: 'ap_ceil_thorn_roots', title: 'Rock arch soffit: three clumps of black thorn roots, each tapering to one tail', kind: 'ceiling', paint() {
    const S = 128, T = new Tx(S, BAS, 2.4), F = field(241, S, 4, 2), G = field(242, S, 5, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, BAS, 2.2 + (y > 30 + F(x, 30) * 3 ? 0.3 : 0) + (y > 74 + F(x, 74) * 3 ? -0.2 : 0));
    for (const yp of [30, 74]) for (let x = 0; x < S; x++) { const y = yp + Math.round(F(x, yp) * 3); T.set(x, y, BAS, 0.8); T.set(x, y + 1, BAS, 3.0); }   // partings in the rock
    for (let x = 0; x < S; x++) { T.set(x, S - 3, BAS, 2.8); T.set(x, S - 2, BAS, 1.2); T.set(x, S - 1, BAS, 2.0); }      // the soffit's edge, turned from the moon
    const cracks = [[8, 60, 30], [52, 84, 22], [88, 58, 34]];
    for (const [cx, cy, w] of cracks) for (let i = 0; i < w; i++) { const y = cy + Math.round(Math.sin(i * 0.4 + cx) * 1.2); T.set(cx + i, y, BAS, 0.5); T.add(cx + i, y + 1, 0.9); }
    const pts = [];   // [x, y, width] along every strand
    const path = (P, w0, w1) => { for (let k = 0; k + 1 < P.length; k++) { const [ax, ay] = P[k], [bx, by] = P[k + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay) * 1.5);
      for (let s = 0; s < n; s++) { const u = (k + s / n) / (P.length - 1); pts.push([ax + ((bx - ax) * s) / n, ay + ((by - ay) * s) / n, w0 + (w1 - w0) * u]); } } };
    // A: four strands off the left crack braid into one cord, the tail hanging nearly straight
    for (const [sx, sy, jy] of [[12, 61, 80], [17, 60, 86], [26, 62, 92], [31, 61, 98]]) path([[sx, sy], [sx + (21 - sx) * 0.6, sy + (jy - sy) * 0.5], [21 + (sx > 21 ? 0.6 : -0.6), jy]], 2.2, 2);   // each joins the cord lower down
    path([[21, 78], [21, 92], [22, 102], [20, 112], [21, 120]], 3, 1);
    // B: three short strands twist together and the cord is blown west
    for (const [sx, sy] of [[57, 85], [63, 84], [70, 86]]) path([[sx, sy], [sx + (63 - sx) * 0.4 + 1, 92], [63, 99]], 2.2, 2);
    path([[63, 99], [61, 106], [56, 112], [51, 115]], 2.4, 1);
    // C: five strands off the long crack, two meet early; the cord loops once before its tail
    for (const [sx, sy, mx] of [[90, 60, 98], [95, 59, 98], [104, 61, 104], [114, 58, 108], [120, 60, 110]]) path([[sx, sy], [mx, 71], [104, 82]], 2.2, 2);   // two meet early, then all
    path([[104, 82], [106, 92], [112, 98], [114, 104], [109, 108], [104, 104], [104, 112], [102, 121]], 3, 1);
    const seen = new Set(); for (const [x, y, w] of pts) { const X = Math.round(x), Y = Math.round(y); for (let q = 0; q < Math.round(w); q++) { const kk = (X + q) + ',' + Y; if (!seen.has(kk)) { seen.add(kk); T.add(X + q - 2, Y + 2, -0.6); } } }
    for (const [x, y, w] of pts) { const X = Math.round(x), Y = Math.round(y); if (Math.round(w) >= 2) T.set(X + 1, Y, THORN, 4.6); if (Math.round(w) >= 3) T.set(X - 1, Y, THORN, 2.4); }   // the rims, then the cores
    for (const [x, y, w] of pts) T.set(Math.round(x), Math.round(y), THORN, Math.round(w) >= 2 ? 1.3 : 3.0);
    return T.img();
  } },

  // 22. a guard niche roofed in black lintel slabs, the area's rock-faced work (as the toll house and the gate curtain): every slab 48..64
  //     long and 12..16 deep, a 2 px tooled margin round a rough projecting boss (lit along its top and right, its face in two planes
  //     split by a ragged line, its shadow cast on the margin below and left), the slab's lower edge lit, a 2 px dark bed joint under
  //     it; the head joints fall where they fall (no running bond)
  { k: 'ap_ceil_niche_lintels', title: 'Guard-niche roof: black rock-faced lintel slabs 48..64 long, 12..16 deep', kind: 'ceiling', paint() {
    const S = 256, T = new Tx(S, BAS, 1.2), hs = fit(S, (k, q) => 12 + Math.floor(q * 5), 250, 12);
    let y0 = 0;
    hs.forEach((h, c) => {
      const lens = [51, 51, 51, 51, 52]; for (let i = 0; i < 4; i++) { const d = Math.round((hash(i, c, 251) - 0.5) * 14), a = lens[i] + d, b = lens[i + 1] - d; if (a >= 48 && a <= 64 && b >= 48 && b <= 64) { lens[i] = a; lens[i + 1] = b; } }
      let x = Math.floor(hash(c, 1, 252) * S); const hb = h - 3;   // the body over its lit lower edge and the bed joint
      lens.forEach((w, n) => { const t0 = 2.3 + (hash(n, c, 253) - 0.5) * 0.5, m = 2, jl = (j, s) => Math.floor(hash(c * 13 + n, j, 254 + s) * 2), split = 0.35 + hash(n, c, 255) * 0.3;
        for (let ly = 0; ly < h; ly++) for (let lx = 0; lx < w; lx++) { let v;
          if (ly >= h - 2) v = 0.4;                                                                     // the bed joint
          else if (ly === h - 3) v = lx === 0 ? 0.6 : t0 + 1.4 + (lx === w - 1 ? 0.4 : 0);              // the slab's lower edge, lit
          else if (lx === 0) v = 0.5;                                                                   // the head joint
          else { const bl = m + jl(ly >> 1, 0), br = w - m - 1 - jl(ly >> 1, 1), bt = m - 1 + jl(Math.floor(lx / 5), 2), bb = hb - m - 1 - jl(Math.floor(lx / 4), 3);   // the boss's rough edge, in runs
            if (lx < bl || lx > br || ly < bt || ly > bb) { v = t0 - 0.8; if (ly === bb + 1 || lx === bl - 1) v = t0 - 1.8; }   // the tooled margin; the boss's cast shadow
            else { const u = (lx - bl) / Math.max(1, br - bl), q = (ly - bt) / Math.max(1, bb - bt); v = t0 + (u - q > split - 0.5 ? 0.5 : 0);
              if (ly === bt) v = t0 + 2.1; else if (lx === br) v = t0 + 1.5; else if (ly === bt + 1 && u > 0.3) v = t0 + 1.1; } }
          T.set(x + lx, y0 + ly, BAS, v); }
        x += w; });
      y0 += h; });
    return T.img();
  } },
];
