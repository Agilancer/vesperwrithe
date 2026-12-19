// Gallowswood surfaces, part C: eight floors (leaf litter, peat mud with puddles, root mat, moss cushions, river silt, pine needles, plank deck, cart-rut path).
import { mkI, P, G, rect, lift, field, split, idx, hash, rng, ST, DP, GR, LF, WX, IR, WD, BK, VG, EA, WT, GL, MS, wave1, tube, tubes, dome, blob, cells, marks, TAU, wrap } from './_surfaces_kit.mjs';

export const PART = [
  // 256: fallen leaves, each a 3 x 6 lozenge with a lit midrib at its own angle, over a dark mould; a few bare twigs
  { k: 'leaf_litter', title: 'Leaf litter: oak, beech and hazel over dark mould', kind: 'floor', paint() {
    const S = 256, im = mkI(S, EA, 1.4), F = field(5, S, 6, 6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(EA, 1.4 + F(x, y) * 0.9));
    const cols = [[EA, 3.2], [EA, 4.0], [WD, 1.8], [WD, 2.4], [GR, 1.9], [BK, 3.2], [EA, 2.5], [GR, 2.6], [EA, 4.6]];
    for (let k = 0; k < 1500; k++) { const x = hash(k, 1, 3) * S, y = hash(k, 2, 3) * S, a = hash(k, 3, 3) * Math.PI, L = 6.5 + hash(k, 4, 3) * 3.5, [R, b] = cols[Math.floor(hash(k, 5, 3) * cols.length)], w = 3.2 + hash(k, 6, 3) * 1.8;
      tube(im, x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2, x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2, w, R, b + (hash(k, 7, 3) - 0.5) * 0.8, { k: 1.8, f: (px, py, u, t, tone) => (Math.abs(u) < 0.18 && t > 0.1 && t < 0.9 ? tone - 0.9 : tone - (1 - Math.sin(t * Math.PI)) * 0.8) }); }
    for (let k = 0; k < 14; k++) { const x = hash(k, 1, 8) * S, y = hash(k, 2, 8) * S, a = hash(k, 3, 8) * Math.PI, L = 18 + hash(k, 4, 8) * 14; tube(im, x, y, x + Math.cos(a) * L, y + Math.sin(a) * L, 2.4, BK, 2.2, { k: 1.4 }); }
    return im; } },

  // 128: black peat, wet; puddles hold a banded sky with a moon glint; boot prints pressed in, their rims lit
  { k: 'peat_mud_puddles', title: 'Black peat mud with sky-holding puddles and prints', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 1), F = field(3, S, 6, 5);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(EA, 1.5 + F(x, y) * 1.5));
    const pud = [[30, 30, 21], [96, 22, 14], [80, 90, 24], [20, 104, 13]];
    for (const [cx, cy, r] of pud) { blob(im, cx, cy, r, cx + cy, (x, y, d) => { const lx = x + 0.5 - cx, ly = y + 0.5 - cy; let c;
        if (d > 0.9) c = lx - ly > 0 ? idx(EA, 0.5) : idx(EA, 2.8); else if (d > 0.82) c = lx - ly > 0 ? idx(EA, 3.6) : idx(EA, 0.3);
        else { const row = Math.floor((y - cy) / 2); c = idx(WT, 0.6 + (row % 3 === 0 ? 1.1 : 0) + (ly < -r * 0.15 ? 0.5 : 0)); }
        P(im, x, y, c); }, { sq: 0.5 });
      for (let i = 0; i < 7; i++) { P(im, cx + 3 + i, cy - 1, idx(WT, 3)); P(im, cx + 3 + i, cy, idx(WT, 2.4)); } for (let i = 0; i < 4; i++) P(im, cx - 8 + i, cy + 2, idx(WT, 2.4)); }
    for (const [px, py, fl] of [[54, 54, 1], [62, 68, -1], [108, 112, 1], [114, 100, -1], [12, 64, 1]]) { for (let j = -6; j <= 6; j++) for (let i = -3; i <= 3; i++) { const e = (i / 3.2) ** 2 + (j / 6.4) ** 2; if (e > 1) continue; const heel = j > 3 && Math.abs(i) < 3;
        const rim = e > 0.62; P(im, px + i * fl, py + j, rim ? ((i * fl - j * 0.3) > 0 ? idx(EA, 3) : idx(EA, 0.2)) : heel ? idx(EA, 0.4) : idx(EA, 0.7)); } }
    return im; } },

  // 256: roots lying over each other, thick to thin, bark-grey and moss-capped, the leaf-mould dark between
  { k: 'root_mat', title: 'Root mat: interlaced roots over leaf-mould', kind: 'floor', paint() {
    const S = 256, im = mkI(S, EA, 0.8);
    const F0 = field(8, S, 6, 6); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(EA, 0.9 + F0(x, y) * 0.9));
    const roots = []; for (let i = 0; i < 34; i++) roots.push(i);
    roots.sort((a, b) => hash(a, 8, 1) - hash(b, 8, 1));
    for (const i of roots) { const big = i < 14, x0 = hash(i, 1, 2) * S, y0 = hash(i, 2, 2) * S, a = hash(i, 3, 2) * TAU, L = big ? 120 + hash(i, 4, 2) * 120 : 50 + hash(i, 4, 2) * 60, W0 = big ? 19 : 8, pts = [];
      for (let t = 0; t <= 1.001; t += 1 / 14) { const d = t * L, bend = Math.sin(t * 5 + i * 2) * (big ? 22 : 12); pts.push([x0 + Math.cos(a) * d - Math.sin(a) * bend, y0 + Math.sin(a) * d + Math.cos(a) * bend]); }
      tubes(im, pts, (t) => Math.max(2.4, W0 * (1 - 0.7 * t) * (t < 0.08 ? 0.4 + t * 7 : 1)), BK, 2.7 + (big ? 0.3 : 0), { k: 2.6, f: (x, y, u, t, tone) => tone - (hash(x >> 1, y >> 2, i) < 0.18 ? 0.8 : 0) - (Math.abs(u + 0.25) < 0.08 ? 0.8 : 0) + (hash(Math.floor((x + y) / 7), i, 3) > 0.9 ? 0.4 : 0) });
      if (big) for (let m = 1; m < 4; m++) { const j = Math.floor(hash(i, m, 6) * (pts.length - 4)) + 1, [mx, my] = pts[j]; if (hash(i, m, 9) < 0.7) blob(im, mx, my - 2, 4 + hash(i, m, 3) * 3, i * 9 + m, (x, y, d) => P(im, x, y, idx(GR, 3.2 - d * 1.2 + ((x - mx) > 0 ? 0.4 : 0) - ((y - my) > 0 ? 0.5 : 0))), { sq: 0.6 }); } }
    return im; } },

  // 128: moss cushions tight together, each lit on its upper right, a moon-tip on the crest, black seams between
  { k: 'moss_cushions', title: 'Moss cushions: hummocks lit upper right, dark hollows', kind: 'floor', paint() {
    const S = 128, im = mkI(S, LF, 1), F = field(14, S, 18, 8), G2 = field(15, S, 10, 14), h = (x, y) => F(x, y) * 1.0 + G2(x, y) * 0.5;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const hv = h(x, y), em = (h(x - 1, y + 1) - h(x + 1, y - 1)) * 3.4; let t = 2.6 + hv * 2.2 + em;
      if (hv < -0.42) t = 0.9 + (hv + 0.6) * 3; P(im, x, y, idx(GR, t)); }
    for (let k = 0; k < 16; k++) { const cx = hash(k, 1, 6) * S, cy = hash(k, 2, 6) * S; if (h(cx, cy) > 0.1) for (let i = 0; i < 4; i++) { P(im, cx + i, cy, idx(GR, 4.4 - i * 0.3)); P(im, cx + i + 1, cy + 1, idx(GR, 3.8)); } }
    return im; } },

  // 128: river silt: banked ripples (crest lit, trough dark), wet pebbles with a lit cheek, straw-coloured reed litter
  { k: 'silt_pebbles_ripples', title: 'River silt: ripples, wet pebbles, reed litter', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 2.6), W = wave1(5, S, 3, 4), W2 = wave1(9, S, 2, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const ph = (y + 4 * W(x) + 2 * W2(x)) / 8, f = ph - Math.floor(ph); let t = f < 0.12 ? 3.8 : f < 0.3 ? 3 : f < 0.6 ? 2.5 : f < 0.85 ? 2.1 : 1.5; if (hash(x >> 3, y >> 2, 3) < 0.15) t -= 0.4; P(im, x, y, idx(EA, t)); }
    for (let k = 0; k < 26; k++) { const cx = hash(k, 1, 4) * S, cy = hash(k, 2, 4) * S, r = 2.4 + hash(k, 3, 4) * 3.6;
      dome(im, cx - 1, cy + 1, r + 0.8, r * 0.7 + 0.8, EA, 0.6, { k: 0, f: () => idx(EA, 0.5) });
      dome(im, cx, cy, r, r * 0.74, ST, 3 + hash(k, 4, 4) * 1.4, { k: 2.4 }); }
    for (let k = 0; k < 14; k++) { const x = hash(k, 1, 7) * S, y = hash(k, 2, 7) * S, a = (hash(k, 3, 7) - 0.5) * 0.6; tube(im, x, y, x + Math.cos(a) * 12, y + Math.sin(a) * 12, 2, WX, 0.2, { k: 1.4, cap: true }); }
    return im; } },

  // 128: pine needles over a calm dark duff: fallen bough tips lying mostly one way (down a slope), each a twig with its needles fanned
  // in pairs along it, in three layers (old brown under, russet, a few fresh green on top), the moon side of each fan a step lighter;
  // wide dark gaps of bare duff between the clusters
  { k: 'pine_needles', title: 'Pine needles: fallen bough tips in layers over dark duff', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 1), F = field(6, S, 4, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = F(x, y); P(im, x, y, idx(EA, v < -0.3 ? 0 : 1)); }
    const ln = (x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let k = 0; k <= n; k++) P(im, Math.round(x0 + (x1 - x0) * k / n), Math.round(y0 + (y1 - y0) * k / n), c); };
    const L3 = [[EA, 4, 3], [WD, 3, 2], [GR, 3, 2]], list = [];
    for (let pass = 0; pass < 2; pass++) for (let gy = 0; gy < 8; gy++) for (let gx = 0; gx < 8; gx++) { const h = hash(gx, gy, 19 + pass * 7); if (h < 0.2) continue;
      list.push({ x: (gx + 0.5 + pass * 0.5) * S / 8 + (hash(gx, gy, 3 + pass) - 0.5) * 8 + (gy % 2) * 6, y: (gy + 0.5 + pass * 0.5) * S / 8 + (hash(gx, gy, 4 + pass) - 0.5) * 6, layer: pass === 0 ? 0 : h < 0.82 ? 1 : 2, a: -0.38 + (hash(gx, gy, 5 + pass) - 0.5) * 0.5, L: 13 + Math.floor(hash(gx, gy, 6 + pass) * 8) }); }
    list.sort((p, q) => p.layer - q.layer);
    for (const { x, y, layer, a, L } of list) { const [R, lt, dk] = L3[layer], ca = Math.cos(a), sa = Math.sin(a);
      for (let s = 1; s < L; s += 2) { const px = x + ca * s, py = y + sa * s, nl = s > L - 4 ? 4 : 6;
        for (const [side, tone] of [[-0.75, lt], [0.75, dk]]) { const b = a + side - 0.35; ln(px, py, px + Math.cos(b) * nl, py + Math.sin(b) * nl, idx(R, tone)); } }
      ln(x, y, x + ca * (L - 1), y + sa * (L - 1), idx(BK, layer === 2 ? 4 : 3)); }
    return im; } },

  // 128: bridge deck seen as boards laid along the walk, gaps showing night, nails on the joists, weather-grey and green in the cracks
  { k: 'plank_deck_gaps', title: 'Bridge deck: weathered boards, gaps, nails', kind: 'floor', paint() {
    const S = 128, im = mkI(S, LF, 0), hs = [14, 16, 12, 15, 13, 16, 14, 12, 16]; let y0 = 9;
    hs.forEach((h, r) => { const rr = rng(r * 11 + 3), cut = [Math.floor(rr() * S)], base = 2.2 + (rr() - 0.5) * 0.7, gap = 2;
      for (let j = 0; j < h - gap; j++) for (let x = 0; x < S; x++) { let t = base + (j === 0 ? 1.1 : j === 1 ? 0.4 : j === h - gap - 1 ? -1.2 : 0); const g = hash(Math.floor((x + r * 31) / (10 + (j % 3) * 6)), j + r * 9, 5); if (g < 0.2 && j > 1 && j < h - gap - 1) t -= 0.8; else if (g > 0.93) t += 0.5;
        if (wrap(x - cut[0], S) < 2) t = 0.4; else if (wrap(x - cut[0], S) === 2) t += 0.8; P(im, x, y0 + j, idx(WD, t)); }
      for (let g = 0; g < gap; g++) for (let x = 0; x < S; x++) P(im, x, y0 + h - gap + g, idx(LF, g === 0 ? 0 : 1 + (hash(x >> 3, r, 2) < 0.25 ? 1 : 0)));
      for (const nx of [30, 94]) { const ny = y0 + Math.floor((h - gap) / 2); P(im, nx, ny, IR[2]); P(im, nx + 1, ny, IR[4]); P(im, nx + 2, ny, IR[3]); P(im, nx + 1, ny + 1, idx(WD, 0.8)); P(im, nx - 1, ny + 1, idx(WD, 1.4)); }
      if (r % 3 === 1) { const mx = Math.floor(rr() * S); for (let i = 0; i < 8; i++) P(im, mx + i, y0 + h - gap - 1, idx(GR, 2 + (i > 4 ? 0.8 : 0))); }
      y0 += h; });
    return im; } },

  // 256: a trodden track: two wheel ruts holding dark water, a hoof-pocked ridge with grass tufts, rough verges with stones
  { k: 'cart_rut_path', title: 'Track: wheel ruts, hoof-pocked ridge, grass verge', kind: 'floor', paint() {
    const S = 256, im = mkI(S, EA, 2.6), W = wave1(4, S, 3, 4), F = field(12, S, 6, 7);
    const ruts = [[44, 18], [138, 18]];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let t = 2.6 + F(x, y) * 0.9;
      // verge: grass over the top and bottom stretches
      const gy = y < 24 || y > 196 ? 1 : 0; if (gy && hash(x >> 2, y >> 1, 7) < 0.55 + 0.25 * (y < 24 ? (24 - y) / 24 : (y - 196) / 60)) { P(im, x, y, idx(GR, 1.6 + hash(x >> 2, y >> 2, 3) * 1.6)); continue; }
      for (const [ry, rw] of ruts) { const c = ry + 2.6 * W(x) + rw / 2, d = y + 0.5 - c, e = Math.abs(d) / (rw / 2);
        if (e < 1) { t = e > 0.8 ? (d < 0 ? 1.1 : 3.6) : e > 0.6 ? 1.2 : 0.7; if (e < 0.5 && F(x * 2 + 40, y) > 0.1) t = -1; } }
      P(im, x, y, t === -1 ? idx(WT, 0.8 + (y % 2 ? 0 : 0.9)) : idx(EA, t)); }
    for (const [ry, rw] of ruts) for (let k = 0; k < 7; k++) { const x = Math.floor(hash(k, ry, 21) * S), y = ry + rw / 2 + Math.round(2.6 * W(x)); if (G(im, x, y) === idx(WT, 0.8)) for (let i = 0; i < 6; i++) P(im, x + i, y - 1, idx(WT, 2.6)); }
    // the ridge: tufts of grass in clumps and hoof pockets
    for (let k = 0; k < 16; k++) { const x = hash(k, 1, 51) * S, y = 90 + hash(k, 2, 51) * 38; dome(im, x, y, 7, 3.6, GR, 2.0, { k: 1.8 }); }
    for (let k = 0; k < 14; k++) { const x = hash(k, 1, 52) * S, y = 92 + hash(k, 2, 52) * 34; for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const e = ((i - 2.5) / 3) ** 2 + ((j - 1.5) / 2.2) ** 2; if (e < 1) P(im, x + i, y + j, e > 0.55 ? (i > 2 ? idx(EA, 3.4) : idx(EA, 0.7)) : idx(EA, 0.8)); } }
    for (let k = 0; k < 22; k++) { const x = hash(k, 1, 53) * S, y = hash(k, 2, 53) * S; dome(im, x, y, 2.6 + hash(k, 3, 53) * 2, 2, ST, 3.4, { k: 2 }); }
    return im; } },
];
