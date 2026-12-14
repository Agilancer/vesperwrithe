// Gallowswood surfaces, part B: eight more walls (wattle and daub, hewn beam, turf, lichen boulder, river clay, river-stone mill, cordwood, fungus shelves).
import { mkI, P, G, rect, lift, field, split, idx, hash, rng, ST, DP, GR, LF, WX, IR, WD, BK, VG, EA, wave1, tube, tubes, dome, blob, cells, marks, TAU, wrap } from './_surfaces_kit.mjs';

export const PART = [
  // 256: four bays of wattle (staves and woven withies) between oak studs and rails; clay daub still holds in patches, one bay washed with lime
  { k: 'wattle_daub_bays', title: 'Wattle and daub in timber bays, daub falling out', kind: 'wall', paint() {
    const S = 256, im = mkI(S, LF, 0);
    for (let by = 0; by < 2; by++) for (let bx = 0; bx < 2; bx++) {
      const X0 = bx * 128 + 6, Y0 = by * 128 + 6, W = 116, H = 116, seed = bx * 2 + by + 5;
      im.d.length; for (let y = Y0; y < Y0 + H; y++) for (let x = X0; x < X0 + W; x++) P(im, x, y, idx(LF, 0));     // dark behind the weave
      // staves, then the withies over and under them
      const st = []; for (let x = X0 + 5; x < X0 + W - 3; x += 10) st.push(x);
      for (const x of st) tube(im, x, Y0, x, Y0 + H, 3, WD, 1.9, { k: 2 });
      for (let y = Y0 + 3, row = 0; y < Y0 + H; y += 5, row++) { const ph = hash(row, seed, 4) * TAU;
        const pts = []; for (let x = X0; x <= X0 + W; x += 6) pts.push([x, y + Math.round(0.8 * Math.sin(x * 0.3 + ph))]); tubes(im, pts, 3, WD, 2.9 + (hash(row, 1, seed) - 0.5) * 0.9, { k: 2.2, cap: false });
        st.forEach((x, i) => { if ((i + row) % 2 === 0) tube(im, x, y - 3, x, y + 3, 3, WD, 1.9, { k: 2 }); }); }
      // the daub: clay that has stayed, with a bevelled edge, finger swipes, a hairline crack
      const blobs = bx === 0 && by === 1 ? [[X0 + 62, Y0 + 34, 38], [X0 + 16, Y0 + 100, 22]] : [[X0 + W * (0.25 + 0.5 * hash(seed, 1, 6)), Y0 + H * (0.2 + 0.4 * hash(seed, 2, 6)), 30 + 10 * hash(seed, 3, 6)], [X0 + W * (0.5 + 0.4 * hash(seed, 4, 6)), Y0 + H * 0.95, 20 + 8 * hash(seed, 5, 6)]];
      const lime = bx === 1 && by === 1;
      blobs.forEach(([cx, cy, r], bi) => blob(im, cx, cy, r, seed * 7 + bi, (x, y, d) => {
        if (x < X0 || x >= X0 + W || y < Y0 || y >= Y0 + H) return; const lx = x + 0.5 - cx, ly = y + 0.5 - cy;
        const hh = hash(x >> 3, y >> 3, seed + 2); let t = 3.9 + (hh < 0.3 ? -0.8 : hh > 0.75 ? 0.7 : 0); if (d > 0.92) t = lx - ly > 0 ? 5.3 : 1.6; else if (d > 0.86) t = lx - ly > 0 ? 4.8 : 2.6;
        P(im, x, y, lime && d < 0.85 ? idx(WX, (t - 3.9) * 0.55 + 0.1) : lime && d >= 0.85 ? idx(WX, lx - ly > 0 ? 1.4 : 0) : idx(EA, t)); }));
      // finger swipes: short arcs a tone lighter, over the clay only
      for (let k = 0; k < 10; k++) { const sx = X0 + 10 + Math.floor(hash(k, bx, 31 + seed) * (W - 24)), sy = Y0 + 10 + Math.floor(hash(k, by, 41 + seed) * (H - 24)); const g = G(im, sx, sy);
        if (g === idx(EA, 4) || g === idx(EA, 3) || g === idx(WX, 0)) for (let i = 0; i < 9; i++) P(im, sx + i, sy + Math.round(Math.sin(i * 0.5) * 1.5), lime ? WX[1] : idx(EA, 5)); }
    }
    // studs (vertical, light on the right) and rails (horizontal, lit on top): oak with grain
    for (const x of [0, 128]) for (let y = 0; y < S; y++) for (let i = -6; i < 6; i++) { const f = (i + 6) / 11; let t = f < 0.15 ? 1.4 : f < 0.5 ? 2.5 : f < 0.8 ? 3.2 : 3.8; if (hash(i, Math.floor((y + x) / 11), 3) < 0.15) t -= 0.7; P(im, x + i, y, idx(WD, t)); }
    for (const y of [0, 128]) for (let x = 0; x < S; x++) for (let j = -6; j < 6; j++) { const f = (j + 6) / 11; let t = f < 0.12 ? 4 : f < 0.4 ? 3.3 : f < 0.8 ? 2.4 : 1.3; if (hash(Math.floor(x / 9), j, 7) < 0.14) t -= 0.7;
      const stud = Math.min(Math.abs(wrap(x, 128)), Math.abs(wrap(x, 128) - 128)) < 6; if (!stud) P(im, x, y + j, idx(WD, t)); }
    // a pegged joint at each crossing
    for (const x of [0, 128]) for (const y of [0, 128]) for (const [dx, dy] of [[-3, -3], [2, 2]]) { P(im, x + dx, y + dy, idx(WD, 0.6)); P(im, x + dx + 1, y + dy, idx(WD, 4.4)); P(im, x + dx, y + dy + 1, idx(WD, 0.8)); P(im, x + dx + 1, y + dy + 1, idx(WD, 1.5)); }
    return im; } },

  // 128: a squared timber face dressed with the adze: broad bands, each cut away in scalloped bites; a mortise; iron pegs with rust runs
  { k: 'hewn_beam_adze', title: 'Hewn timber: adze bites, mortise, pegs', kind: 'wall', paint() {
    const S = 128, im = mkI(S, WD, 2.6), N = 8, bw = (k) => 20 + (k % 3) * 6, off = (k) => Math.floor(hash(k, 1, 6) * 40);
    const edge = (k, x) => { const w = bw(k), u = wrap(x + off(k), w) / w; return k * 16 + 10 + Math.round(3.4 * Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2))); };   // a bite is a shallow arc
    for (let x = 0; x < S; x++) for (let y = 0; y < S; y++) { let k = N - 1; for (let i = 0; i < N; i++) if (y < edge(i, x)) { k = i; break; }
      const top = k === 0 ? edge(N - 1, x) - S : edge(k - 1, x), j = y - top, bot = edge(k, x) - y, hv = hash(k, 3, 8); let t = 2.8 + (hv - 0.5) * 0.7;
      if (j === 0) t = 4.2; else if (j === 1) t = 3.6; else if (bot <= 1) t = 1.6; else if (bot <= 3) t = 2.2; else t += (hash(x >> 3, y >> 1, k) < 0.16 ? -0.7 : 0);
      P(im, x, y, idx(WD, t)); }
    for (let k = 0; k < 14; k++) { const x = Math.floor(hash(k, 1, 5) * S), y = Math.floor(hash(k, 2, 5) * S), L = 10 + Math.floor(hash(k, 3, 5) * 26); for (let i = 0; i < L; i++) P(im, x + i, y, idx(WD, 1.8)); }
    for (let j = 0; j < 14; j++) for (let i = 0; i < 8; i++) P(im, 90 + i, 26 + j, i < 1 || j < 2 ? idx(WD, 0.4) : idx(LF, 0)); for (let i = 0; i < 8; i++) P(im, 90 + i, 40, idx(WD, 4.2)); for (let j = 0; j < 14; j++) P(im, 98, 26 + j, idx(WD, 3.9));
    for (const [px, py] of [[24, 86], [58, 104]]) { dome(im, px, py, 3.2, 3.2, IR, 3, { k: 2 }); for (let j = 4; j < 4 + 7 + (px % 3) * 3; j++) { P(im, px, py + j, idx(EA, j < 8 ? 2.6 : 2)); if (j < 8) P(im, px - 1, py + j, idx(EA, 1.6)); } }
    return im; } },

  // 128: cut sods laid like bricks, grass fringe over the sod below, earth face with root hairs
  { k: 'turf_sod_wall', title: 'Turf wall: stacked sods, roots and grass fringes', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 2);
    for (let row = 0; row < 8; row++) { const rr = rng(row * 23 + 9), ws = split(S, 30, 46, rr), off = Math.floor(rr() * S); let x0 = off; const y0 = row * 16 + 7;
      ws.forEach((w, i) => { const hv = hash(row, i, 6);
        for (let j = 0; j < 16; j++) for (let lx = 0; lx < w; lx++) { const x = x0 + lx; let t, R = EA;
          if (j < 5) { R = GR; const rag = 3 + Math.round(hash(lx >> 1, row + i, 4) * 2); if (j >= rag) { P(im, x, y0 + j, idx(EA, 1.2)); continue; } t = 2.2 + (j === 0 ? 1.2 : j === 1 ? 0.5 : -0.5) + (hash(lx >> 1, row, 3) - 0.5) * 1.1 + (lx > w * 0.6 ? 0.5 : 0); }
          else { t = 2.9 + (hv - 0.5) * 0.7 - (j - 5) * 0.06; if (j === 15) t = 1.2; if (lx === 0) t -= 0.9; else if (lx === w - 1) t = 1; else if (lx === w - 2) t += 0.5;
            if ((lx * 7 + row * 3 + j * 2) % 11 < 1 && j < 14 && lx % 3 === 1) t -= 1; if (hash(lx + 1, row, 5 + i) < 0.14 && j < 12 && lx % 3 === 2) t += 0.8; }
          P(im, x, y0 + j, idx(R, t)); }
        for (let q = 2; q < w - 2; q += 3 + (hv > 0.5 ? 1 : 0)) { const L = 1 + Math.floor(hash(q, row, i) * 3); for (let j = 0; j < L; j++) P(im, x0 + q, y0 + 5 + j, idx(GR, 2.2 - j * 0.4)); }
        x0 += w; }); }
    return im; } },

  // 256: lichen-crusted rock face, broken into facets by deep cracks; lichen crusts gather on the lit upper faces
  { k: 'lichen_boulder_face', title: 'Boulder face: facets, cracks, lichen crusts', kind: 'wall', paint() {
    const S = 256, im = mkI(S, ST, 3), c = cells(S, 4, 5, 77, 1, 0.9, 0.95), F = field(9, S, 5, 5), WX1 = field(21, S, 4, 4), WY1 = field(23, S, 4, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = wrap(y + Math.round(9 * WY1(x, y)), S) * S + wrap(x + Math.round(9 * WX1(x, y)), S), hv = hash(c.id[k], 3, 5), tx = (hash(c.id[k], 4, 5) - 0.5) * 0.05, ty = (hash(c.id[k], 5, 5) - 0.5) * 0.05;
      let t = 3.3 + (hv - 0.5) * 1.2 + c.ox[k] * tx - c.oy[k] * ty + F(x, y) * 1.2;
      if (c.e[k] < 1.4) t = 0.6; else if (c.e[k] < 3) t = c.oy[k] > 0 || c.ox[k] < -4 ? t - 1.3 : t + 0.8;
      P(im, x, y, idx(ST, t)); }
    for (let k = 0; k < 34; k++) { const cx = hash(k, 1, 31) * S, cy = hash(k, 2, 31) * S, r = 5 + hash(k, 3, 31) * 9, pale = hash(k, 4, 31) < 0.4;
      blob(im, cx, cy, r, k + 11, (x, y, d) => { const hh = hash(x >> 1, y >> 1, k); let c1 = pale ? idx(WX, 0) : idx(GR, 2.2); if (d > 0.82) c1 = pale ? idx(VG, 1) : idx(VG, 2); else if (hh < 0.22) c1 = pale ? idx(VG, 2) : idx(GR, 3.2); else if (hh > 0.9) c1 = idx(ST, 2); P(im, x, y, c1); }, { sq: 0.8 }); }
    for (let k = 0; k < 40; k++) { const x = Math.floor(hash(k, 1, 44) * S), y = Math.floor(hash(k, 2, 44) * S), g = G(im, x, y); if (g === ST[0]) for (let i = 0; i < 5; i++) P(im, x + i, y, idx(GR, 1.6 + (i === 4 ? 0.8 : 0))); }
    return im; } },

  // 256: a river-cut bank: bands of clay, silt, peat and gravel with wavy bounds, roots hanging, seep stains
  { k: 'clay_bank_strata', title: 'River-cut bank: clay, silt and gravel bands', kind: 'wall', paint() {
    const S = 256, im = mkI(S, EA, 2.5), W = [wave1(3, S, 2, 3), wave1(7, S, 2, 4), wave1(11, S, 2, 3)];
    const bands = [[0, 24, EA, 3.3], [24, 40, EA, 2.2], [40, 68, ST, 3.0], [68, 92, EA, 3.8], [92, 108, BK, 1.6], [108, 148, EA, 2.8], [148, 176, null, 2.4], [176, 204, EA, 4.0], [204, 226, ST, 2.6], [226, 256, EA, 3.0]];
    const off = 11;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const yy = wrap(y - off, S); let bi = bands.length - 1, edge = 99;
      for (let i = bands.length - 1; i >= 0; i--) { const top = bands[i][0] + Math.round(2.4 * W[i % 3](x)); if (top <= yy) { bi = i; edge = yy - top; break; } }
      const [, , R, b] = bands[bi]; const hv = hash(x >> 2, y >> 1, bi + 4); let t = b + (hv < 0.22 ? -0.6 : hv > 0.9 ? 0.5 : 0) + (edge === 0 ? 0.9 : edge === 1 ? 0.4 : 0);
      P(im, x, y, R ? idx(R, t) : idx(EA, 2.2)); }
    // the gravel band: pebbles as little domes; and two big stones
    for (let k = 0; k < 70; k++) { const cx = hash(k, 1, 9) * S, cy = 150 + off + hash(k, 2, 9) * 24, r = 2 + hash(k, 3, 9) * 2.5; dome(im, cx, cy, r, r * 0.8, ST, 3.2 + hash(k, 4, 9) * 1.2, { k: 2 }); }
    for (const [cx, cy, r] of [[60, 120, 9], [200, 54, 11], [130, 214, 8]]) dome(im, cx, cy, r, r * 0.7, ST, 3.4, { k: 2.4, f: (x, y, nx, ny, t) => (nx * 0.6 - ny * 0.6 < -0.8 ? idx(ST, 1.2) : t) });
    // roots from above, a seep stain
    for (let k = 0; k < 7; k++) { const x = Math.floor(hash(k, 1, 13) * S), L = 22 + Math.floor(hash(k, 2, 13) * 50), pts = []; for (let j = 0; j <= L; j += 5) pts.push([x + Math.round(2.4 * Math.sin(j * 0.18 + k)), j]); tubes(im, pts, j => 2.6 - j * 1.4, WD, 1.6, { k: 1.6 }); }
    for (const x of [30, 150, 228]) for (let j = 40; j < 110; j++) if (hash(x, j >> 2, 6) < 0.8) { lift(im, x + (j % 11 > 7 ? 1 : 0), j, -1); lift(im, x + 1, j, -1); }
    return im; } },

  // 128: rounded river cobbles built into dark clay mortar: a mill wall of fetched stone, lichen on the lit ones
  { k: 'river_stone_mill_wall', title: 'Mill wall of rounded river stones in clay', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1), c = cells(S, 5, 6, 91, 1, 1, 0.8);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = y * S + x, hv = hash(c.id[k], 2, 4), brown = hv > 0.78, R = brown ? EA : ST, b = brown ? 4 : 3.4 + (hv - 0.3) * 1.2;
      const ed = c.e[k]; let t;
      if (ed < 2.8) t = c.oy[k] < 0 && c.ox[k] > -3 ? 2.6 : 0.8;            // mortar: lit just under the stone above it
      else { t = b + (c.ox[k] * 0.6 - c.oy[k] * 0.6) / 12 + (ed < 5 ? (c.ox[k] - c.oy[k] > 0 ? 0.6 : -0.8) : 0.2); }
      P(im, x, y, ed < 2.8 ? idx(EA, t) : idx(R, t)); }
    for (let k = 0; k < 10; k++) { const cx = hash(k, 1, 5) * S, cy = hash(k, 2, 5) * S; dome(im, cx, cy, 3, 2.4, GR, 2.4, { k: 1.4 }); dome(im, cx + 4, cy + 1, 2, 1.6, VG, 1.5, { k: 1 }); }
    return im; } },

  // 128: a cordwood wall: log ends stacked in clay, rings and a radial check in each
  { k: 'cordwood_ends', title: 'Cordwood wall: sawn log ends set in clay', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 2.4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (hash(x >> 2, y >> 2, 3) < 0.2) P(im, x, y, idx(EA, 3.2));
    const pts = []; for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) pts.push([q * 16 + (r % 2) * 8 + 8 + (hash(q, r, 4) - 0.5) * 3, r * 16 + 8 + (hash(q, r, 5) - 0.5) * 3, 6 + hash(q, r, 6) * 2.6, r * 8 + q]);
    for (const [cx, cy, R, id] of pts) dome(im, cx - 1, cy + 1, R + 0.3, R + 0.3, EA, 1, { k: 0, f: () => idx(EA, 0.6) });      // a shadow lip under and left of each end
    for (const [cx, cy, R, id] of pts) { const hv = hash(id, 1, 3), wood = hv > 0.5 ? WD : BK, b = hv > 0.5 ? 3.2 : 2.6, crack = hash(id, 2, 3) * TAU, off = hash(id, 3, 3) * 1.4;
      dome(im, cx, cy, R, R, wood, b, { k: 0, f: (x, y, nx, ny) => { const rx = x + 0.5 - cx - off * 0.4, ry = y + 0.5 - cy, d = Math.hypot(rx, ry), ring = Math.floor(d * 0.7 + 0.5); let t = b + (ring % 2 ? -0.7 : 0.1) + (nx - ny) * 0.35;
          if (d > R - 1.6) t = hv > 0.5 ? b - 1.3 : b - 1.0; if (d < 1.4) t = b - 1.6;
          const a = Math.atan2(ry, rx); if (Math.abs(Math.sin(a - crack)) < 0.12 && Math.cos(a - crack) > 0 && d > 1.5 && d < R - 1) t = b - 2; return t; } }); }
    return im; } },

  // 128: trunk bark with bracket fungi stepping up it; side-on lenses, zoned, pale lip on top, dark under, pore shadow on the bark below
  { k: 'fungus_shelf_trunk', title: 'Trunk with bracket-fungus shelves', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BK, 2.6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const g = hash(Math.floor((x + Math.sin(y * 0.1) * 2) / 4), Math.floor(y / 9), 3); P(im, x, y, idx(BK, 2.7 + (g < 0.25 ? -1 : g > 0.8 ? 0.8 : 0) + ((x + 7) % 16 < 2 ? -1.3 : (x + 7) % 16 > 12 ? 0.5 : 0))); }
    const shelves = [[24, 20, 20, 9], [84, 40, 17, 8], [44, 66, 14, 7], [106, 84, 15, 8], [20, 100, 16, 8], [70, 118, 20, 9], [112, 10, 10, 5]];
    for (const [cx, cy, hw, th] of shelves) {
      for (let dx = -hw - 3; dx <= hw + 3; dx++) { const f = 1 - (dx / hw) ** 2; if (f <= -0.2) continue; const sf = Math.sqrt(Math.max(0, f)); const yb = Math.round(cy + th * 0.22 * sf);
        if (f > 0) { const yt = Math.round(cy - th * sf);
          for (let y = yt; y <= yb; y++) { const q = (y - yt) / Math.max(1, yb - yt); let t; if (q < 0.16) t = 4.8; else if (q > 0.84) t = 0.8; else { const z = Math.floor((q - 0.16) * 6); t = (z % 2 ? 2.4 : 3.2) + (dx > hw * 0.3 ? 0.4 : 0); } P(im, cx + dx, y, idx(q < 0.16 ? WX : WD, q < 0.16 ? 0.9 + (dx > 0 ? 0.4 : 0) : t)); } }
        for (let j = 1; j <= 3; j++) if (f > 0.05 || j === 1) P(im, cx + dx, yb + j, idx(BK, j === 1 ? 0.2 : j === 2 ? 0.8 : 1.4)); } }
    return im; } },
];
