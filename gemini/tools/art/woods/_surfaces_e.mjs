// Gallowswood surfaces, part E: round-two rebuilds (they replace the first-pass pieces of the same key in surfaces.mjs).
import { mkI, P, G, field, split, idx, hash, rng, ST, GR, LF, WX, WD, BK, VG, EA, SK, wave1, tube, tubes, dome, blob, wrap, TAU, cells } from './_surfaces_kit.mjs';

const shadeOf = (lx, ly, r) => (lx - ly) / (r * 2);   // -1 .. 1, the upper right bright

export const REPL = {
  // long ridges of corky alder bark: narrow rounded ridges, dark furrows between, a few short cross-cracks
  alder_bark: { k: 'alder_bark', title: 'Alder bark: narrow corky ridges, few cross-cracks', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BK, 2), r = rng(17), ws = split(S, 6, 10, r), xs = [], wA = wave1(2, S, 2, 2); let a = 0; for (const w of ws) { xs.push(a); a += w; }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const xw = wrap(x + 3 + Math.round(1.6 * wA(y)), S); let c = 0; for (let i = 0; i < xs.length; i++) if (xw >= xs[i]) c = i; const w = ws[c], lx = xw - xs[c], f = lx / (w - 1), hv = hash(c, 3, 4);
      let t = f < 0.01 || lx === 0 ? 0.3 : f < 0.2 ? 1.6 : f < 0.5 ? 2.6 : f < 0.8 ? 3.3 : lx === w - 1 ? 1.2 : 3.8; t += (hv - 0.5) * 0.6 + (hash(c, y >> 3, 6) < 0.18 ? -0.6 : 0);
      P(im, x, y, idx(BK, t)); }
    for (let k = 0; k < 14; k++) { const x = Math.floor(hash(k, 1, 9) * S), y = Math.floor(hash(k, 2, 9) * S), L = 4 + (k % 4); for (let i = 0; i < L; i++) { P(im, x + i, y + (i > L / 2 ? 1 : 0), idx(BK, 0.2)); P(im, x + i, y + 1 + (i > L / 2 ? 1 : 0), idx(BK, 3.6)); } }
    for (const [cx, cy] of [[30, 40], [95, 100]]) dome(im, cx, cy, 4, 3, ST, 3, { k: 1.6, f: (x, y, nx, ny, t) => (nx * nx + ny * ny > 0.4 ? t : t - 0.8) });
    return im; } },

  // coursed river cobbles of three sizes laid in clay: rounded stones with a hard moonlit bevel on the upper left, a flat face, a shaded
  // lower-right rim, a small glint; the clay between them dark, and a near-ink crevice shadow cast under and right of every stone. No speckle.
  river_stone_mill_wall: { k: 'river_stone_mill_wall', title: 'Mill wall: coursed river cobbles in clay', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1.4), INKD = BK[1], rows = [14, 20, 12, 18, 14, 22, 12, 16], mask = new Uint8Array(S * S); let y0 = 4; // sums to 128
    rows.forEach((h, ri) => { const rr = rng(ri * 19 + 4), ws = split(S, h + 6, h + 22, rr), off = Math.floor(rr() * S); let x0 = off;
      ws.forEach((w, si) => { const hv = hash(ri, si, 7), brown = hv > 0.8, R = brown ? EA : ST, b = brown ? 3.6 : 2.6 + Math.round(hv * 3) * 0.5, sw = w - 3, sh = h - 3;
        for (let j = 0; j < sh; j++) for (let i = 0; i < sw; i++) { const nx = (i + 0.5 - sw / 2) / (sw / 2), ny = (j + 0.5 - sh / 2) / (sh / 2), q = Math.pow(Math.abs(nx), 2.6) + Math.pow(Math.abs(ny), 2.6); if (q > 1) continue;
          const rim = Math.min((sw / 2) * (1 - Math.pow(q, 1 / 2.6)), (sh / 2) * (1 - Math.pow(q, 1 / 2.6))), side = nx * 0.55 + ny;   // rim: px from the stone's edge; side < 0 faces the moon
          let t = b; if (rim < 1.6 && side < -0.15) t += 1.2; else if (rim < 2.2 && side > 0.35) t -= 1.1; else if (side > 0.75) t -= 0.6;
          if (nx > -0.62 && nx < -0.22 && ny > -0.72 && ny < -0.42 && sw > 8) t += 2;                      // the wet glint, a small cluster
          P(im, x0 + i, y0 + j, idx(R, t)); mask[wrap(y0 + j, S) * S + wrap(x0 + i, S)] = 1; }
        if (hv < 0.12) for (let i = 3; i < 8; i++) { P(im, x0 + i, y0 + 1, idx(GR, 3)); P(im, x0 + i + 1, y0 + 2, idx(GR, 2)); }
        x0 += w; });
      y0 += h; });
    // the crevices: clay a pixel right of and below a stone falls into near-ink shadow; clay below that a step lighter than the rest
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (mask[y * S + x]) continue; const L = mask[y * S + wrap(x - 1, S)], U = mask[wrap(y - 1, S) * S + x], UL = mask[wrap(y - 1, S) * S + wrap(x - 1, S)], U2 = mask[wrap(y - 2, S) * S + x];
      if (L || U || UL) P(im, x, y, INKD); else if (U2) P(im, x, y, idx(EA, 1)); }
    return im; } },

  // one big rock face broken into flat facets, each lit by the moon from the upper left in one hard tone; a bright arris along each
  // facet's upper-left edge, a near-ink crevice along its lower-right; two long cracks (a dark core, the lit far lip); lichen as flat
  // crusts strung along the cracks and on the tops of the lit facets. No speckle.
  lichen_boulder_face: { k: 'lichen_boulder_face', title: 'Boulder face: moonlit facets, long cracks, lichen crusts', kind: 'wall', paint() {
    const S = 256, im = mkI(S, ST, 3), C = cells(S, 4, 4, 41, 1, 1.2, 0.9), INKD = BK[1];
    const tone = (id) => { const a = hash(id, 1, 13) * TAU, nx = Math.cos(a) * 0.8, ny = Math.sin(a) * 0.8 - 0.3, l = -(nx * 0.6 + ny * 0.8); return l > 0.5 ? 5 : l > 0.1 ? 4 : l > -0.35 ? 3 : 2; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = y * S + x, id = C.id[k], e = C.e[k], ul = C.ox[k] + C.oy[k] * 1.2 < 0;   // ul: this pixel lies on its facet's upper-left side
      const t = tone(id);
      if (e < 2.2 && !ul) P(im, x, y, e < 1.2 ? INKD : idx(ST, 1));
      else if (e < 3.4 && ul) P(im, x, y, idx(ST, t + (e < 1.2 ? 2 : 1)));
      else P(im, x, y, idx(ST, t)); }
    const pts = [], crack = (vert, c0, amp, ph) => { const w = wave1(ph, S, 3, 3); for (let s = 0; s < S; s++) { const o = Math.round(c0 + amp * w(s)), X = (dx, dy) => vert ? [o + dx, s + dy] : [s + dx, o + dy];
        for (const d of [0, 1]) P(im, ...X(vert ? d : 0, vert ? 0 : d), INKD); P(im, ...X(vert ? 2 : 0, vert ? 0 : 2), idx(ST, 5)); P(im, ...X(vert ? -1 : 0, vert ? 0 : -1), idx(ST, 1)); if (s % 17 === 5) pts.push(X(vert ? -3 : 0, vert ? 0 : -3)); } };
    crack(true, 84, 20, 23); crack(false, 168, 14, 31);
    for (let k = 0; k < 8; k++) pts.push([Math.floor(hash(k, 1, 77) * S), Math.floor(hash(k, 2, 77) * S)]);
    pts.forEach(([x, y], i) => { if (i % 2 && i < pts.length - 8) return; const r = 3.4 + (i % 4) * 1.6; blob(im, x, y, r, i + 9, (px, py, d) => { const ul = (px - x) + (py - y) < -r * 0.5; P(im, px, py, d > 0.78 ? idx(VG, 0) : ul ? idx(GR, 4) : idx(VG, i % 3 ? 2 : 1)); }, { sq: 0.75 }); });
    return im; } },

  // a trunk with moss on its weather side: big hummocks thick on one flank thinning to bark on the other, hanging strands under the big ones
  moss_furred_trunk: { k: 'moss_furred_trunk', title: 'Trunk mossed thickly on one flank', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BK, 2.2), F = field(3, S, 4, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const c = (x + 5) % 11; P(im, x, y, idx(BK, 2.2 + (c < 2 ? -1.2 : c > 8 ? 0.8 : 0) + F(x, y) * 0.6 + (hash(c, y >> 4, 3) < 0.2 ? -0.5 : 0))); }
    const cov = (x) => Math.pow(0.5 + 0.5 * Math.cos(((x - 96) / S) * TAU), 1.3), list = [];
    for (let k = 0; k < 320; k++) { const x = hash(k, 1, 5) * S, y = hash(k, 2, 5) * S; if (hash(k, 3, 5) < 0.1 + 0.9 * cov(x)) list.push({ x, y, r: 3 + Math.pow(hash(k, 4, 5), 2) * 9 * (0.5 + cov(x)), k }); }
    list.sort((a, b) => a.y - b.y);
    for (const { x, y, r, k } of list) { const up = 2.9 + hash(k, 6, 5) * 0.5 + cov(x) * 0.4;
      blob(im, x, y, r, k + 2, (px, py, d) => { let t = up + shadeOf(px + 0.5 - x, py + 0.5 - y, r) * 2.4 - d * 0.7; if (d > 0.85) t -= 0.7; P(im, px, py, idx(GR, t)); }, { sq: 1.5 });
      if (r > 6) for (let q = -r * 0.5; q < r * 0.5; q += 3) { const L = 2 + Math.floor(hash(k, q + 9, 4) * 4); for (let j = 0; j < L; j++) P(im, x + q, y + r * 1.4 + j, idx(GR, 1.4 + (j === 0 ? 0.8 : 0))); } }
    return im; } },

  // dead leaves banked up against roots on their upwind side, thin on the lee, in leaves of several sizes
  leaf_litter: { k: 'leaf_litter', title: 'Leaf litter drifted against roots', kind: 'floor', paint() {
    const S = 256, im = mkI(S, EA, 1.4), F = field(5, S, 6, 6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(EA, 1.3 + F(x, y) * 0.9));
    const roots = [[20, 60, 130, 110, 13], [110, 190, 236, 150, 11], [150, 20, 215, 80, 9], [30, 220, 100, 236, 8]];
    const dens = (x, y) => { let d = 0.2; for (const [x0, y0, x1, y1, w] of roots) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / (L * L))), sx = x - (x0 + dx * t), sy = y - (y0 + dy * t), dist = Math.hypot(sx, sy), side = (sx * -dy + sy * dx) / L; if (side < 0) d = Math.max(d, Math.exp(-Math.max(0, dist - w / 2) / 16)); else d = Math.max(d, 0.12 * Math.exp(-dist / 8)); } return d; };
    const cols = [[EA, 3.2], [EA, 4.0], [WD, 1.8], [WD, 2.4], [GR, 1.9], [BK, 3.2], [EA, 2.5], [GR, 2.6], [EA, 4.6]];
    for (let k = 0; k < 4200; k++) { const x = hash(k, 1, 3) * S, y = hash(k, 2, 3) * S; if (hash(k, 8, 3) > dens(x, y)) continue; const a = hash(k, 3, 3) * Math.PI, big = hash(k, 9, 3) < 0.2, L = (big ? 9 : 5.5) + hash(k, 4, 3) * 3, [R, b] = cols[Math.floor(hash(k, 5, 3) * cols.length)], w = (big ? 4.6 : 3.2) + hash(k, 6, 3) * 1.2;
      tube(im, x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2, x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2, w, R, b + (hash(k, 7, 3) - 0.5) * 0.8, { k: 1.8, f: (px, py, u, t, tone) => (Math.abs(u) < 0.18 && t > 0.1 && t < 0.9 ? tone - 0.9 : tone - (1 - Math.sin(t * Math.PI)) * 0.8) }); }
    for (const [x0, y0, x1, y1, w] of roots) { const pts = []; for (let i = 0; i <= 8; i++) pts.push([x0 + ((x1 - x0) * i) / 8, y0 + ((y1 - y0) * i) / 8 + Math.sin(i * 1.3 + x0) * 3]); tubes(im, pts, (t) => w * (1 - 0.3 * t), BK, 3, { k: 2.6, f: (x, y, u, t, tone) => tone - (hash(x >> 2, y >> 1, 4) < 0.15 ? 0.7 : 0) }); }
    return im; } },

  // moss cushions of mixed size, big domes with small ones in the gaps, each shaded to the upper right with a dark lee
  moss_cushions: { k: 'moss_cushions', title: 'Moss cushions of mixed sizes', kind: 'floor', paint() {
    const S = 128, im = mkI(S, LF, 1), list = [];
    for (let k = 0; k < 60; k++) { const big = k < 12, mid = k < 34; list.push({ x: hash(k, 1, 6) * S, y: hash(k, 2, 6) * S, r: big ? 12 + hash(k, 3, 6) * 6 : mid ? 6 + hash(k, 3, 6) * 4 : 3 + hash(k, 3, 6) * 2.5, k }); }
    list.sort((a, b) => b.r - a.r);
    for (const { x, y, r, k } of list) { blob(im, x - 1.5, y + 1.5, r * 1.05, k + 40, (px, py) => P(im, px, py, idx(LF, 0.5)), { sq: 0.8 });
      blob(im, x, y, r, k + 40, (px, py, d) => { let t = 2.7 + hash(k, 5, 6) * 0.6 + shadeOf(px + 0.5 - x, py + 0.5 - y, r) * 2.2 - d * 0.5; if (d > 0.88) t -= 0.6; P(im, px, py, idx(GR, t)); }, { sq: 0.8 }); }
    return im; } },

  // leaves seen from below, gathered on real branches: limbs fork and thin, leaf clumps ride the twig tips, far dark masses behind, the sky between
  canopy_underside: { k: 'canopy_underside', title: 'Canopy from beneath: limbs, twigs, leaf clumps, sky', kind: 'ceiling', paint() {
    const S = 256, im = mkI(S, SK, 3.2), F = field(31, S, 6, 4); let cnt = 0;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(SK, 3.1 + F(x + 40, y) * 1.0));
    for (let k = 0; k < 40; k++) blob(im, hash(k, 1, 4) * S, hash(k, 2, 4) * S, 14 + hash(k, 3, 4) * 14, k + 3, (x, y, d) => P(im, x, y, idx(LF, d > 0.85 ? 0.3 : 0.8 + hash(x >> 2, y >> 2, k) * 0.5)), { sq: 0.7 });
    const clumps = [];
    const limb = (x, y, a, len, w, depth) => { const n = Math.max(2, Math.round(len / 12)); let px = x, py = y, pa = a; for (let i = 0; i < n; i++) { const na = pa + (hash(cnt++, 1, 7) - 0.5) * 0.5, nx = px + Math.cos(na) * (len / n), ny = py + Math.sin(na) * (len / n), w0 = w * (1 - i / n * 0.5), w1 = w * (1 - (i + 1) / n * 0.5);
        tube(im, px, py, nx, ny, (w0 + w1) / 2, BK, 1.6 + (depth < 1 ? 0.5 : 0), { k: 2, cap: true }); if (depth < 3 && i > 0 && hash(cnt++, 2, 7) < 0.6) limb(nx, ny, na + (hash(cnt++, 3, 7) < 0.5 ? -1 : 1) * (0.5 + hash(cnt++, 4, 7) * 0.5), len * 0.55, Math.max(2, w * 0.55), depth + 1); px = nx; py = ny; pa = na; }
      if (depth >= 2 || len < 40) clumps.push([px, py]); };
    for (let k = 0; k < 6; k++) limb(hash(k, 1, 8) * S, hash(k, 2, 8) * S, hash(k, 3, 8) * TAU, 80 + hash(k, 4, 8) * 40, 8, 0);
    const col = [[LF, 1.2], [LF, 1.9], [LF, 2.7], [GR, 1.1], [GR, 1.7]];
    for (const [cx, cy] of clumps) for (let q = 0; q < 16; q++) { const a = hash(cnt++, 1, 9) * TAU, d = hash(cnt++, 2, 9) * 14, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.8, an = hash(cnt++, 3, 9) * Math.PI, L = 8, [R, b] = col[Math.floor(hash(cnt++, 4, 9) * col.length)];
      tube(im, x - Math.cos(an) * L / 2, y - Math.sin(an) * L / 2, x + Math.cos(an) * L / 2, y + Math.sin(an) * L / 2, 5.5, R, b, { k: 1.6, cap: true, f: (px, py, u, t, tone) => (Math.abs(u) < 0.15 && t > 0.1 && t < 0.9 ? tone + 0.6 : tone) }); }
    return im; } },

  // long narrow flakes of yew bark standing off the trunk: red-brown core, a lit right edge, the dark under-layer showing between
  yew_flakes: { k: 'yew_flakes', title: 'Yew bark: long narrow lifting flakes', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(EA, 0.9 + (((x + 3) % 9) < 2 ? -0.5 : 0.3) + (hash(x >> 1, y >> 4, 2) < 0.2 ? 0.5 : 0)));
    const order = []; for (let i = 0; i < 90; i++) order.push(i); order.sort((p, q) => hash(p, 0, 12) - hash(q, 0, 12));
    for (const i of order) { const cx = hash(i, 1, 12) * S, cy = hash(i, 2, 12) * S, hw = 2.6 + hash(i, 3, 12) * 2.6, hl = 12 + hash(i, 4, 12) * 18, bend = (hash(i, 5, 12) - 0.5) * 3, hv = hash(i, 6, 12);
      for (let dy = -hl; dy <= hl; dy++) { const f = dy / hl, w = hw * Math.pow(Math.max(0, 1 - f * f), 0.6), xc = cx + bend * f * f; for (let dx = Math.floor(-w); dx <= Math.ceil(w); dx++) { if (Math.abs(dx + 0.5) > w) continue; const e = (dx + 0.5) / Math.max(0.5, w);
          let t = 3.3 + hv * 0.7 - (Math.abs(f) > 0.85 ? 0.4 : 0); if (e < -0.55) t = 1.5; else if (e > 0.6) t = 4.8; else if (e > 0.3) t += 0.5; if (f < -0.9) t += 0.8; if (f > 0.9) t -= 1.2; P(im, xc + dx, cy + dy, idx(EA, t)); } } }
    return im; } },

  // a trunk with bracket fungi in clusters: three groups of shelves stepping down in size, two lone small ones, bark between
  fungus_shelf_trunk: { k: 'fungus_shelf_trunk', title: 'Trunk with clustered bracket fungi', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BK, 2.6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const g = hash(Math.floor((x + Math.sin(y * 0.1) * 2) / 4), Math.floor(y / 9), 3); P(im, x, y, idx(BK, 2.7 + (g < 0.25 ? -1 : g > 0.8 ? 0.8 : 0) + ((x + 7) % 16 < 2 ? -1.3 : (x + 7) % 16 > 12 ? 0.5 : 0))); }
    const shelves = [[30, 14, 18, 8], [20, 30, 12, 6], [42, 40, 9, 5], [24, 46, 6, 3], [98, 54, 16, 8], [108, 72, 11, 6], [90, 86, 8, 4], [60, 108, 13, 6], [44, 120, 9, 5], [76, 122, 7, 4], [110, 12, 6, 3], [70, 40, 5, 3]];
    for (const [cx, cy, hw, th] of shelves) {
      for (let dx = -hw - 3; dx <= hw + 3; dx++) { const f = 1 - (dx / hw) ** 2; if (f <= -0.2) continue; const sf = Math.sqrt(Math.max(0, f)), yb = Math.round(cy + th * 0.22 * sf);
        if (f > 0) { const yt = Math.round(cy - th * sf); for (let y = yt; y <= yb; y++) { const q = (y - yt) / Math.max(1, yb - yt); let t; if (q < 0.16) t = 4.8; else if (q > 0.84) t = 0.8; else { const z = Math.floor((q - 0.16) * 6); t = (z % 2 ? 2.4 : 3.2) + (dx > hw * 0.3 ? 0.4 : 0); } P(im, cx + dx, y, idx(q < 0.16 ? WX : WD, q < 0.16 ? 0.9 + (dx > 0 ? 0.4 : 0) : t)); } }
        for (let j = 1; j <= 3; j++) if (f > 0.05 || j === 1) P(im, cx + dx, yb + j, idx(BK, j === 1 ? 0.2 : j === 2 ? 0.8 : 1.4)); } }
    return im; } },

  // stumps in a stepped run, each row cut from stumps of its own widths; ringed pale top, dark bark face, black gaps
  stair_stump_steps: { k: 'stair_stump_steps', title: 'Sawn stumps stepping up, stumps of mixed girth', kind: 'stair', paint() {
    const S = 64, im = mkI(S, LF, 0);
    for (let n = 0; n < 4; n++) { const y0 = n * 16, rr = rng(n * 7 + 3), ws = split(S, 14, 30, rr); let x0 = Math.floor(rr() * S);
      ws.forEach((w, i) => { const hv = hash(n, i, 5), bw = w - 2;
        for (let j = 0; j < 16; j++) for (let lx = 0; lx < bw; lx++) { let c;
          if (j < 7) { const dx = (lx + 0.5 - bw / 2) / (bw / 2), dy = (j - 3) / 3.4, d = Math.hypot(dx, dy); if (d > 1.1 && j > 0) c = idx(LF, 0.5); else { const ring = Math.floor(d * 5); let t = 4.6 - (ring % 2 ? 0.9 : 0) - (d < 0.12 ? 1.4 : 0) + (dx - dy) * 0.3; if (j === 0) t = 5; c = idx(WD, t); } }
          else if (j === 7) c = idx(LF, 0); else { const f = lx / (bw - 1); let t = f < 0.12 ? 0.8 : f < 0.5 ? 1.6 : f < 0.8 ? 2.2 : 2.7; if (hash(Math.floor((lx + i * 3) / 3), (j + n) >> 2, 6) < 0.25) t -= 0.6; c = idx(BK, t); }
          P(im, x0 + lx, y0 + j, c); }
        for (let j = 0; j < 16; j++) { P(im, x0 + bw, y0 + j, idx(LF, 0)); P(im, x0 + bw + 1, y0 + j, idx(LF, 0)); }
        if (hv > 0.6 && bw > 12) for (let q = 0; q < 5; q++) P(im, x0 + 2 + q, y0 + 7, idx(GR, 2.4 + (q > 2 ? 0.6 : 0)));
        x0 += w; }); }
    return im; } },

  // each tread one half-round log running the width of the step, pale lit top and a dark shaded belly, driven stakes holding it, earth risers
  stair_half_log_steps: { k: 'stair_half_log_steps', title: 'Half-log treads on driven stakes', kind: 'stair', paint() {
    const S = 64, im = mkI(S, EA, 1.4), F = field(82, S, 4, 3);
    for (let n = 0; n < 4; n++) { const y0 = n * 16;
      for (let j = 0; j < 16; j++) for (let x = 0; x < S; x++) P(im, x, y0 + j, idx(EA, 1.0 + F(x, y0 + j) * 0.5));
      for (let j = 0; j < 9; j++) for (let x = 0; x < S; x++) { let t = [4.2, 3.8, 3.4, 3, 2.6, 2.2, 1.7, 1.2, 0.7][j]; if (j > 1 && j < 7 && hash((x + n * 11) >> 3, j, 4) < 0.16) t -= 0.6; P(im, x, y0 + 1 + j, idx(WD, t)); }
      for (let x = 0; x < S; x++) P(im, x, y0 + 10, idx(EA, 0.2));
      const cut = (n * 19 + 8) % 56 + 4; for (let j = 1; j < 10; j++) P(im, cut, y0 + j, idx(BK, 0.4));
      for (const sx of [10, 42]) { const x = (sx + n * 5) % 58; for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) P(im, x + i, y0 + 10 + j, idx(WD, i === 0 ? 1.4 : i < 3 ? 2.6 : 3.4)); for (let i = 0; i < 4; i++) P(im, x + i, y0 + 10, idx(WD, 4)); } }
    return im; } },
};
