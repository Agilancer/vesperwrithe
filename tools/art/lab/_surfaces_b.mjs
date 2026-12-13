// The Laboratory's surfaces, part B: eight more walls.
//  slag_clinker (64) | sulphur_crust (128) | salt_bloom_brick (64) | pipe_collar_wall (128) | mortar_relief_tiles (128) | zodiac_copper_sheets (256) | honeycomb_tile (112) | firebrick_glaze (64)
import { mkI, P, G, rect, box, line, disc, ring, lift, field, idx, drip, bricks, hash, rng, wrap, E, BZ, VG, IR, HL, DP, EA, ST, WD, WX, CU, SL, GN, IC, GV, GB, GRD, MB, BN, RG, GM, DT } from './_surfaces_kit.mjs';

// a tiny shape rasteriser for relief motifs: in(x, y) -> bool for a list of primitives
const inPoly = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
const segD = (x, y, a, b, c, d) => { const vx = c - a, vy = d - b, t = Math.max(0, Math.min(1, ((x - a) * vx + (y - b) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(x - (a + vx * t), y - (b + vy * t)); };

export const PART_B = [
  // 9. clinker: glassy slag in rounded lumps, a dark crust between them; a few lumps catch a cold teal sheen on their lit rims
  { k: 'slag_clinker', title: 'Glassy slag clinker in lumps', kind: 'wall', paint() {
    const S = 64, im = mkI(S, DP, 1), r = rng(77), pts = []; for (let k = 0; k < 15; k++) pts.push([r() * S, r() * S, 5 + r() * 4, k]);
    const near = (x, y) => { let a = 1e9, b = 1e9, id = 0, px = 0, py = 0, rr = 1; for (const [cx, cy, rad, k] of pts) { let dx = x - cx, dy = y - cy; if (dx > 32) dx -= S; if (dx < -32) dx += S; if (dy > 32) dy -= S; if (dy < -32) dy += S; const d = Math.hypot(dx, dy) / rad; if (d < a) { b = a; a = d; id = k; px = dx; py = dy; rr = rad; } else if (d < b) b = d; } return { a, b, id, px, py, rr }; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const n = near(x, y), h = hash(n.id, 1, 5), base = 1.4 + (h < 0.3 ? -0.6 : h > 0.75 ? 0.7 : 0), sheen = hash(n.id, 2, 5) < 0.2;
      if (n.b - n.a < 0.28) { P(im, x, y, DP[0]); continue; }
      const l = (n.px * 0.6 - n.py * 0.6) / n.rr; let t = base + (l > 0.5 ? 1.2 : l > 0 ? 0.5 : l < -0.5 ? -1 : 0) + (n.a > 1.15 ? -0.8 : 0);
      let c = idx(DP, t); if (t > 2.4) c = idx(EA, 2 + (t - 2.4)); if (sheen && l > 0.55 && n.a > 0.7 && n.a < 1.1) c = idx(IC, 1 + (l > 0.8 ? 0.8 : 0)); P(im, x, y, c); }
    const gl = field(8, S, 3, 3); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (gl(x, y) > 0.7 && G(im, x, y) !== DP[0]) lift(im, x, y, 1); // a band of glassy flow across the lumps
    return im;
  } },
  // 10. sulphur: cold stone furred with a yellow crust that lies in ragged patches along the bedding; the crust is raised, lit on its upper right, with a cluster of needle crystals at its edge
  { k: 'sulphur_crust', title: 'Stone crusted with sulphur along the bedding', kind: 'wall', paint() {
    const S = 128, im = mkI(S, ST, 1), F = field(3, S, 7, 4), F2 = field(4, S, 4, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F2(x, y); P(im, x, y, idx(ST, 1.6 + (f > 0.45 ? 0.7 : f < -0.45 ? -0.7 : 0))); }
    for (const y0 of [12, 40, 70, 98]) for (let x = 0; x < S; x++) { const w = Math.round(Math.sin(x * 0.1 + y0) * 2); P(im, x, y0 + w, ST[0]); P(im, x, y0 + w + 1, ST[3]); }
    const h = (x, y) => F(x, y * 2) * 0.6 + 0.12 * F2(x, y) + 0.12; // crust height, patchy and stretched along the bedding
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = h(x, y); if (v > 0.32) { const up = h(x + 1, y - 1) - v, dn = h(x - 1, y + 1) - v; let t = 1.1 + Math.min(0.6, (v - 0.32) * 1.5) + (up < -0.03 ? 0.7 : 0) + (dn < -0.03 ? -0.8 : 0); if (v < 0.38) t = 0.8; P(im, x, y, idx(SL, t)); } }
    for (let y = 1; y < S - 1; y++) for (let x = 1; x < S - 1; x++) if (h(x, y) > 0.32 && h(x, y + 1) <= 0.32 && hash(x >> 1, y, 5) < 0.5) { P(im, x, y + 1, SL[2]); if (hash(x, y, 6) < 0.5) P(im, x, y + 2, SL[1]); } // needles hanging from the lower edge
    return im;
  } },
  // 11. salt bloom: warm brick with a white crystalline efflorescence wicking out of some joints and up some brick faces, in ragged tongues
  { k: 'salt_bloom_brick', title: 'Brick furred with salt bloom', kind: 'wall', paint() {
    const S = 64, im = mkI(S, EA, 1);
    bricks(im, { bh: 8, bw: 16, bond: 'third', seed: 9, joint: [EA, 1], pick: (n, j, h) => (h < 0.3 ? [HL, 2.6] : h < 0.7 ? [HL, 2] : [EA, 4]) });
    for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) if (hash(i, j, 3) < 0.55) { const x0 = i * 16 + Math.floor(hash(i, j, 8) * 7) - 2, w = 6 + Math.floor(hash(i, j, 4) * 7), top = 2 + Math.floor(hash(i, j, 5) * 5);
      for (let a = 0; a < w; a++) { const hgt = Math.max(1, Math.round(top * Math.sin(((a + 0.7) / (w + 0.5)) * 3.1416) + hash(a >> 1, i + j * 3, 6) * 1.6)); for (let k = 0; k < hgt; k++) P(im, x0 + a, j * 8 + 7 - k, idx(MB, k === hgt - 1 ? 5.6 : k > hgt - 3 ? 5 : 4)); } }
    for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) if (hash(i, j, 7) < 0.22) for (let k = 0; k < 7; k++) { P(im, (i * 16 + 14 + (j % 3) * 5) % S, j * 8 + 1 + k, MB[5]); P(im, (i * 16 + 13 + (j % 3) * 5) % S, j * 8 + 2 + k, MB[3]); }
    return im;
  } },
  // 12. a plaster wall carrying pipes: iron, bronze and a fat bronze main, with collars and a valve; a green stain under a joint
  { k: 'pipe_collar_wall', title: 'Pipes with brass collars over plaster', kind: 'wall', paint() {
    const S = 128, im = mkI(S, DP, 2), F = field(33, S, 4, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DP, 2.2 + (F(x, y) > 0.3 ? 0.8 : F(x, y) < -0.3 ? -0.7 : 0)));
    const hp = (y0, d, R, b) => { for (let j = 0; j < d; j++) { const f = j / (d - 1), t = f < 0.12 ? b + 1.2 : f < 0.3 ? b + 2.4 : f < 0.55 ? b + 1 : f < 0.8 ? b - 0.4 : b - 1.6; for (let x = 0; x < S; x++) P(im, x, y0 + j, idx(R, t)); } for (let x = 0; x < S; x++) P(im, x, y0 + d, DP[0]); };
    const vp = (x0, d, R, b) => { for (let i = 0; i < d; i++) { const f = i / (d - 1), t = f < 0.14 ? b - 1.4 : f < 0.4 ? b - 0.4 : f < 0.62 ? b + 1 : f < 0.84 ? b + 2.4 : b + 1.2; for (let y = 0; y < S; y++) P(im, x0 + i, y, idx(R, t)); } for (let y = 0; y < S; y++) P(im, x0 - 1, y, DP[0]); };
    const collarH = (x0, y0, d, w = 6) => { rect(im, x0, y0 - 2, w, d + 4, (i, j) => (i === 0 ? BZ[3] : i === w - 1 ? BZ[2] : j === 0 ? BZ[5] : j === d + 3 ? BZ[1] : BZ[4])); rect(im, x0 + 2, y0 - 1, 2, 2, BZ[6]); rect(im, x0 + 2, y0 + d - 1, 2, 2, BZ[6]); };
    const collarV = (x0, y0, d, h = 6) => { rect(im, x0 - 2, y0, d + 4, h, (i, j) => (j === 0 ? BZ[5] : j === h - 1 ? BZ[1] : i === d + 3 ? BZ[5] : i === 0 ? BZ[2] : BZ[4])); rect(im, x0 - 1, y0 + 2, 2, 2, BZ[6]); rect(im, x0 + d - 1, y0 + 2, 2, 2, BZ[6]); };
    hp(14, 14, IR, 2.4); hp(52, 7, BZ, 3); hp(92, 18, BZ, 2.4);
    for (let x = 0; x < S; x++) if (x % 8 < 5) lift(im, x, 100, 0), P(im, x, 97, idx(VG, 1.4)); // verdigris crawling along the fat main
    for (const x of [10, 42, 74, 106]) collarH(x, 14, 14); for (const x of [26, 90]) collarH(x, 52, 7, 5); for (const x of [18, 58, 98]) collarH(x, 92, 18, 7);
    vp(34, 10, IR, 2); vp(88, 8, BZ, 3); vp(61, 4, BZ, 3.6);
    for (const y of [4, 30, 62, 78, 110]) collarV(34, y, 10); for (const y of [20, 44, 70, 104, 122]) collarV(88, y, 8);
    // the valve: a body, a stem and an edge-on hand wheel
    rect(im, 82, 72, 20, 12, (i, j) => (j === 0 ? BZ[5] : j === 11 ? BZ[1] : i > 16 ? BZ[5] : BZ[3])); rect(im, 94, 64, 2, 8, BZ[4]); rect(im, 88, 62, 14, 2, (i) => (i === 13 ? BZ[5] : BZ[4])); rect(im, 94, 60, 2, 2, BZ[3]);
    // a green stain under the joint, and a drip
    for (let j = 0; j < 22; j++) for (let i = -2; i < 4 + (j > 14 ? 1 : 0); i++) if (hash(i, j, 3) < 0.9) lift(im, 40 + i, 28 + j, -1);
    drip(im, 40, 28, 18, 2, VG, 1, {});
    return im;
  } },
  // 13. relief tiles: terracotta squares (32 px), each pressed with an apparatus of the art: mortar, flask, hourglass, crystal, bell; cracked and chipped
  { k: 'mortar_relief_tiles', title: 'Terracotta relief tiles of the apparatus', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 0), T = 32;
    const motifs = [
      (x, y) => (Math.hypot((x - 16) / 11.5, (y - 14) / 12) < 1 && y > 14) || (y > 11 && y < 16 && x > 3 && x < 29) || (y > 24 && y < 28 && x > 10 && x < 22) || segD(x, y, 15, 12, 24, 2) < 2.4, // mortar and pestle
      (x, y) => inPoly([[13, 3], [19, 3], [19, 13], [27, 27], [5, 27], [13, 13]], x, y) || (y > 1 && y < 4 && x > 11 && x < 21), // flask
      (x, y) => (y > 3 && y < 7 && x > 6 && x < 26) || (y > 25 && y < 29 && x > 6 && x < 26) || inPoly([[8, 7], [24, 7], [17, 16], [24, 25], [8, 25], [15, 16]], x, y), // hourglass
      (x, y) => inPoly([[16, 2], [21, 7], [21, 26], [11, 26], [11, 7]], x, y) || inPoly([[6, 12], [10, 9], [10, 26], [4, 26], [4, 15]], x, y) || inPoly([[26, 14], [28, 17], [28, 26], [22, 26], [22, 12]], x, y), // crystal cluster
      (x, y) => inPoly([[16, 3], [20, 5], [22, 13], [25, 23], [28, 26], [4, 26], [7, 23], [10, 13], [12, 5]], x, y) || Math.hypot(x - 16, y - 28) < 3, // the bell with its clapper
    ];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
      const x0 = i * T, y0 = j * T, m = motifs[(i * 2 + j * 3 + (j > 1 ? 1 : 0)) % 5], b = 3 + (hash(i, j, 3) < 0.3 ? -0.6 : hash(i, j, 3) > 0.7 ? 0.4 : 0);
      for (let y = 0; y < T - 1; y++) for (let x = 0; x < T - 1; x++) { const inn = m(x, y); let t = b - 0.6 + (y < 1 ? 1 : 0) + (x > T - 3 ? 0.6 : 0) - (y > T - 3 ? 0.6 : 0);
        if (inn) { t = b + 0.7; const nl = !m(x - 1, y + 1), nu = !m(x + 1, y - 1); if (nu) t = b + 2; else if (nl || !m(x - 1, y)) t = b - 0.6; }
        else if (m(x + 1, y - 1) || m(x + 2, y - 2)) t = b - 2; // the shade of the relief falls to the lower left
        P(im, x0 + x, y0 + y, idx(DT, t)); }
      for (let k = 0; k < T; k++) { P(im, x0 + k, y0 + T - 1, EA[1]); P(im, x0 + T - 1, y0 + k, EA[1]); }
      if (hash(i, j, 12) < 0.18) { let cx = x0 + 3, cy = y0 + 2; for (let k = 0; k < 22; k++) { cx += hash(k, i, 5) < 0.5 ? 1 : 0; cy += 1; P(im, cx, cy, EA[1]); P(im, cx + 1, cy, DT[4]); } }
      if (hash(i, j, 13) < 0.14) rect(im, x0 + 26, y0 + 26, 5, 5, EA[1]);
    }
    return im;
  } },
  // 14. zodiac sheets (256): sixteen copper sheets, each with a ring and a sign engraved into it, laps between, verdigris at the rivets
  { k: 'zodiac_copper_sheets', title: 'Copper sheets etched with the signs', kind: 'wall', paint() {
    const S = 256, im = mkI(S, CU, 1), SH = 64, F = field(29, S, 6, 4);
    const SIGNS = [
      [[[0, 12], [0, -2]], [[0, -2], [-3, -8], [-8, -9], [-11, -5], [-9, -1]], [[0, -2], [3, -8], [8, -9], [11, -5], [9, -1]]],
      [[[-10, -11], [-8, -6], [-3, -3], [3, -3], [8, -6], [10, -11]], [[-5, 4], [-3, 1], [3, 1], [5, 4], [3, 8], [-3, 8], [-5, 4]]],
      [[[-7, -9], [7, -9]], [[-7, 9], [7, 9]], [[-3, -9], [-3, 9]], [[3, -9], [3, 9]]],
      [[[-10, -2], [-6, -7], [0, -7], [4, -4]], [[10, 2], [6, 7], [0, 7], [-4, 4]], [[-7, -2], [-5, 0], [-3, -2], [-5, -4], [-7, -2]], [[7, 2], [5, 4], [3, 2], [5, 0], [7, 2]]],
      [[[-8, 2], [-6, -1], [-3, 0], [-3, 4], [-6, 6], [-8, 4], [-8, 2]], [[-3, 0], [0, -6], [4, -8], [8, -5], [8, 0], [5, 5], [6, 10], [10, 11]]],
      [[[-10, -8], [-10, 8]], [[-10, -6], [-6, -9], [-3, -6], [-3, 8]], [[-3, -6], [1, -9], [4, -6], [4, 6], [8, 9], [11, 5]]],
      [[[-11, 8], [11, 8]], [[-10, 3], [-5, 3], [-3, -2], [0, -6], [3, -2], [5, 3], [10, 3]]],
      [[[-10, -8], [-10, 8]], [[-10, -6], [-6, -9], [-3, -6], [-3, 8]], [[-3, -6], [1, -9], [4, -6], [4, 8], [11, 8]], [[8, 5], [11, 8], [8, 11]]],
      [[[-10, 10], [10, -10]], [[10, -10], [2, -10]], [[10, -10], [10, -2]], [[-6, 2], [2, 10]]],
      [[[-10, -6], [-6, -9], [-3, -4], [-3, 8], [3, 4], [8, 8], [11, 4], [8, 0], [4, 3]]],
      [[[-10, -4], [-6, -8], [-2, -4], [2, -8], [6, -4], [10, -8]], [[-10, 4], [-6, 0], [-2, 4], [2, 0], [6, 4], [10, 0]]],
      [[[-9, -9], [-4, -3], [-4, 3], [-9, 9]], [[9, -9], [4, -3], [4, 3], [9, 9]], [[-11, 0], [11, 0]]],
    ];
    const etch = (x, y, c1, c2) => { P(im, x, y, c1); if (G(im, x - 1, y + 1) !== c1) P(im, x - 1, y + 1, c2); };
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
      const x0 = i * SH + (j % 2) * 32 - 0, y0 = j * SH, h = hash(i, j, 3), base = 0.3 + (h < 0.3 ? -0.3 : h > 0.7 ? 0.4 : 0), cx = x0 + 32, cy = y0 + 33, sg = SIGNS[(i + j * 5) % 12];
      for (let y = 0; y < SH; y++) for (let x = 0; x < SH; x++) { const bulge = Math.round(1.0 * (1 - Math.abs(y - 24) / 34)) + (x > 44 ? 1 : 0); P(im, x0 + x, y0 + y, idx(CU, base + bulge - (y > 56 ? 1 : 0) )); }
      for (let x = 0; x < SH; x++) { P(im, x0 + x, y0, CU[0]); P(im, x0 + x, y0 + 1, idx(CU, 3)); P(im, x0 + x, y0 + 2, idx(CU, 2)); } for (let y = 0; y < SH; y++) { P(im, x0, y0 + y, CU[0]); P(im, x0 + SH - 1, y0 + y, CU[1]); }
      for (const [rx, ry] of [[6, 7], [SH - 7, 7], [6, SH - 6], [SH - 7, SH - 6], [32, 7], [32, SH - 6]]) disc(im, x0 + rx, y0 + ry, 2, (l) => idx(CU, 3 + (l > 0.3 ? 2 : l > -0.3 ? 1 : -1)));
      for (const rx of [6, 32, SH - 7]) drip(im, x0 + rx - 1, y0 + 9, 4 + Math.floor(hash(rx, i + j * 4, 6) * 9), 3, VG, 1, { taper: true, bead: false });
      const dk = CU[0], lt = CU[4];
      for (const r of [24, 21]) ring(im, cx, cy, r, (a) => dk); ring(im, cx - 1, cy + 1, 22.5, lt, { a0: 0.4, a1: 2.6 });
      for (let k = 0; k < 24; k++) { const a = (k / 24) * 6.2832; line(im, cx + Math.cos(a) * 21, cy + Math.sin(a) * 21, cx + Math.cos(a) * 24, cy + Math.sin(a) * 24, dk); }
      for (const pl of sg) for (let q = 0; q + 1 < pl.length; q++) { const [a, b] = pl[q], [c, d] = pl[q + 1]; const n = Math.ceil(Math.hypot(c - a, d - b) * 2); for (let s = 0; s <= n; s++) { const px = Math.round(cx + a * 1.25 + (c - a) * 1.25 * (s / n)), py = Math.round(cy + b * 1.25 + (d - b) * 1.25 * (s / n)); etch(px, py, dk, lt); } }
    }
    return im;
  } },
  // 15. honeycomb: hexagonal glazed tiles of bottle-green and teal, one cell in seven amber, a dark grout; a lit arris top and right
  { k: 'honeycomb_tile', title: 'Hexagonal honeycomb tile, green and amber', kind: 'wall', paint() {
    const S = 112, im = mkI(S, DP, 0), cw = 16, rh = 14;
    const cen = []; for (let j = 0; j < 8; j++) for (let i = 0; i < 7; i++) cen.push([i * cw + (j % 2) * 8 + 4, j * rh + 7, i, j]);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let a = 1e9, b = 1e9, c = null, dx0 = 0, dy0 = 0;
      for (const q of cen) { let dx = x - q[0], dy = y - q[1]; if (dx > 56) dx -= S; if (dx < -56) dx += S; if (dy > 56) dy -= S; if (dy < -56) dy += S; const d = Math.hypot(dx, dy); if (d < a) { b = a; a = d; c = q; dx0 = dx; dy0 = dy; } else if (d < b) b = d; }
      const h = hash(c[2], c[3], 17), pal = (c[2] * 3 + c[3] * 5) % 7 === 0 ? [SL, 1.0] : h < 0.5 ? [GN, 1.5] : [VG, 1.3], l = (dx0 * 0.7 - dy0 * 0.7) / 9;
      if (b - a < 1.5) { P(im, x, y, DP[0]); continue; }
      let t = pal[1] + (a > 6.2 ? (l > 0.2 ? 1 : -0.9) : a < 3 ? 0.3 : 0); P(im, x, y, idx(pal[0], t)); }
    for (const q of cen) if (hash(q[2], q[3], 19) < 0.07) { let cx = q[0] - 4, cy = q[1] - 6; for (let k = 0; k < 12; k++) { cx += hash(k, q[2], 3) < 0.5 ? 0 : 1; cy++; P(im, cx, cy, DP[0]); } } // a cracked cell
    return im;
  } },
  // 16. firebrick of the furnace lining: buff brick in stack bond, some bricks burnt dark and glassy, heat-crazing cracks
  { k: 'firebrick_glaze', title: 'Buff firebrick, some burnt glassy dark', kind: 'wall', paint() {
    const S = 64, im = mkI(S, EA, 1);
    bricks(im, { bh: 8, bw: 16, bond: 'stack', seed: 3, joint: [DT, 1], pick: (n, j, h) => (h < 0.16 ? [DT, 3.2] : h < 0.6 ? [GM, 2.2] : [GM, 1.6]) });
    for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { const h = hash(i, j, 3), x0 = i * 16, y0 = j * 8;
      if (h < 0.16) { for (let x = 0; x < 15; x++) { P(im, x0 + x, y0 + 1, idx(DT, 4.4)); } P(im, x0 + 11, y0 + 3, DT[4]); P(im, x0 + 12, y0 + 3, DT[4]); } // a burnt brick: a glassy skin, one glint
      else if (h < 0.34) { const sx = x0 + 3 + Math.floor(hash(i, j, 4) * 4); for (let k = 0; k < 7; k++) { P(im, sx + k, y0 + 1 + (k >> 1), GM[0]); P(im, sx + k + 1, y0 + 1 + (k >> 1), GM[3]); } } } // a heat crack
    return im;
  } },
];
