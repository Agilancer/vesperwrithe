// The Undercroft's surfaces, round 2 (critic A): fifteen redrawn, most on a 128 x 128 torus so that nothing repeats on a short period.
// They keep their keys and replace the earlier versions (surfaces.mjs lets a later key win).
import { Img, hash, idx, E, HL, ST, DP, WD, IR, CP, EA, BN, RG, LE, FC, GM, FB, GR, DT, rampOf } from './_surfaces_kit.mjs';

const N = 128, M = (v) => ((Math.round(v) % N) + N) % N;
const P = (im, x, y, c) => { im.d[M(y) * N + M(x)] = c; };
const G = (im, x, y) => im.d[M(y) * N + M(x)];
const rect = (im, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
const mk = () => new Img(N, N);
const fill = (im, c) => { im.d.fill(c); return im; };
const pn = (x, y, seed, cell = 8) => { const n = N / cell, gx = x / cell, gy = y / cell, x0 = Math.floor(gx), y0 = Math.floor(gy), s = (t) => t * t * (3 - 2 * t), fx = s(gx - x0), fy = s(gy - y0), h = (i, j) => hash(((i % n) + n) % n, ((j % n) + n) % n, seed); const a = h(x0, y0), b = h(x0 + 1, y0), c = h(x0, y0 + 1), d = h(x0 + 1, y0 + 1); return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy; };
const dk = (c, d) => { const r = rampOf(c); return r ? idx(r[0], r[1] + d) : c; };
const line = (im, x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) P(im, x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, c); };
// a plan of rough courses: heights from hs (cycled by seed), stone widths lo..hi; every course sums to N and wraps
function courses(hs, lo, hi, seed) { const rows = []; let y = 0, k = 0; for (const h of hs) { const ws = []; let s = 0, j = 0; while (s < N) { let w = lo + Math.floor(hash(k, j, seed) * (hi - lo + 1)); if (N - s - w < lo) w = N - s; ws.push(w); s += w; j++; } rows.push({ y, h, off: Math.floor(hash(k, 99, seed) * N), ws }); y += h; k++; } return rows; }
function stones(im, rows, o) { const out = []; for (const r of rows) { let x = r.off; for (const w of r.ws) { out.push([x, r.y, w, r.h]); x += w; } }
  for (const [x, y, w, h] of out) { const hv = hash(x, y, o.seed), v = hv < 0.25 ? -1 : hv > 0.8 ? 1 : 0;
    for (let j = 0; j < h - 2; j++) for (let i = 0; i < w - 2; i++) { const ci = Math.min(i, w - 3 - i), cj = Math.min(j, h - 3 - j); if (ci + cj < 2 && (ci < 2 && cj < 2) && hash(x + i, y + j, 3) < 0.9) continue; let t = o.base + v + (j === 0 ? 1 : j === h - 3 ? -1 : 0) + (i === w - 3 ? 1 : i === 0 ? -1 : 0) + (pn(x + i, y + j, o.seed + 1, 8) > 0.68 ? 1 : pn(x + i, y + j, o.seed + 2, 8) < 0.25 ? -1 : 0); P(im, x + i, y + j, o.fn ? o.fn(x + i, y + j, t) : idx(o.R, t)); } }
  return out; }

// clean plaster: three flat tones in broad trowel bands, trowel arcs, a hairline crack or two
function plaster(im, seed) {
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const band = Math.floor((y + Math.floor(x / 40) * 5 + Math.round(3 * Math.sin(x * Math.PI * 2 / N * 2))) / 18); im.d[y * N + x] = idx(FB, 2 + (hash(band, seed, 3) < 0.15 ? -1 : hash(band, seed, 3) > 0.85 ? 1 : 0)); }
  for (let k = 0; k < 9; k++) { const cx = hash(k, seed, 4) * N, cy = hash(k, seed, 5) * N, r = 10 + hash(k, seed, 6) * 14, a0 = hash(k, seed, 7) * 6.28; for (let a = 0; a < 1.9; a += 0.04) { const x = cx + Math.cos(a0 + a) * r, y = cy + Math.sin(a0 + a) * r; P(im, x, y, dk(G(im, x, y), a < 1 ? 1 : -1)); } }
  for (let k = 0; k < 2; k++) { let x = hash(k, seed, 8) * N, y = hash(k, seed, 9) * N; for (let s2 = 0; s2 < 40; s2++) { P(im, x, y, FB[1]); x += hash(s2, k + seed, 2) < 0.7 ? 1 : 0; y += hash(s2, k + seed, 3) < 0.5 ? 1 : 0; } }
}
export const REDO = [
  // saltpetre limestone, rough courses of mixed height; the salt grows up the face from the joints in white blooms
  { k: 'saltpetre_lime', title: 'Rough limestone furred with saltpetre', kind: 'wall', paint() {
    const im = fill(mk(), GM[0]); const rows = courses([14, 10, 20, 12, 16, 10, 18, 12, 16], 12, 30, 4); stones(im, rows, { R: GM, base: 2, seed: 5 });
    for (let k = 0; k < 14; k++) { const x = Math.floor(hash(k, 1, 8) * N), y0 = Math.floor(hash(k, 2, 8) * N), L = 10 + Math.floor(hash(k, 3, 8) * 22);
      for (let j = 0; j < L; j++) { const w = Math.max(1, 4 - Math.floor(j / (L / 3.5))) + (j % 5 === 0 ? 1 : 0); for (let i = 0; i < w; i++) { const c = G(im, x + i, y0 - j); if (c !== GM[0]) P(im, x + i, y0 - j, i === w - 1 || j > L - 4 ? BN[1] : i === 0 && w > 2 ? BN[2] : BN[3]); } } }
    return im; } },
  // limewash over brick: plaster broken in irregular patches, brick and mortar showing; soot only over two sconce scars
  { k: 'soot_limewash', title: 'Limewash over brick, chipped, sconce soot', kind: 'wall', paint() {
    const im = mk(); plaster(im, 3);
    const patches = [[30, 30, 15, 9, 0.4], [86, 22, 9, 12, 1.3], [96, 92, 18, 8, 2.1], [36, 100, 10, 7, 0.9], [60, 66, 7, 5, 1.8]];
    const inp = (x, y) => { for (const [cx, cy, rx, ry, ph] of patches) { const dx = (((x - cx + 192) % N) - 64) / rx, dy = (((y - cy + 192) % N) - 64) / ry; if (dx * dx + dy * dy < 1 + 0.3 * Math.sin(x * 0.8 + ph) + 0.25 * Math.sin(y * 1.1 + ph)) return true; } return false; };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (inp(x, y)) { const c = Math.floor(y / 8), bx = (x + (c % 2) * 8) % 16, mort = y % 8 === 7 || bx === 15; P(im, x, y, mort ? ST[2] : idx(DT, 2 + (hash(Math.floor((x + (c % 2) * 8) / 16), c, 6) < 0.3 ? 1 : 0) + (y % 8 === 0 ? 1 : 0))); }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inp(x, y)) { if (inp(x, y + 1) || inp(x - 1, y + 1)) P(im, x, y, FB[1]); else if (inp(x - 1, y) && !inp(x, y - 1)) P(im, x, y, FB[4]); }
    const plume = (bx, by, hgt, w0) => { for (let j = 0; j < hgt; j++) { const hw = w0 + j * 0.28 + 0.9 * Math.sin(j * 0.5 + bx), f = j / hgt; for (let x = Math.floor(bx - hw - 2); x <= Math.ceil(bx + hw + 2); x++) { const dx = Math.abs(x + 0.5 - bx); let t = 0; if (dx < hw * 0.5 && f < 0.75) t = 3; else if (dx < hw * (f > 0.7 ? 0.65 : 1)) t = 2; else if (dx < hw + 1.5 && f < 0.85) t = 1; if (t) P(im, x, by - j, dk(G(im, x, by - j), -t)); } } };
    plume(60, 54, 30, 1.7); plume(110, 118, 20, 1.4);
    for (const [x, y] of [[58, 55], [108, 119]]) { rect(im, x, y, 5, 3, IR[0]); rect(im, x + 1, y - 1, 3, 1, IR[1]); }
    return im; } },
  // one broad wine spill on pale plaster: a dry tide line above, vertical runs of different lengths below, a pale halo
  { k: 'wine_plaster', title: 'Plaster with one great wine stain', kind: 'wall', paint() {
    const im = mk(); plaster(im, 6);
    const top = (x) => 38 + Math.round(2.4 * Math.sin(x * 0.11) + 1.6 * Math.sin(x * 0.31 + 1)), x0 = 20, x1 = 104;
    for (let x = x0; x < x1; x++) { const e = Math.min(x - x0, x1 - x); if (e < 2) continue; const y0 = top(x), th = Math.min(22, 4 + e * 1.5) | 0;
      P(im, x, y0 - 1, FB[3]);
      for (let y = y0; y < y0 + th; y++) { const f = (y - y0) / th; P(im, x, y, idx(EA, f < 0.25 ? 3 : f < 0.7 ? 2 : 3 - (hash(x >> 2, y >> 2, 4) > 0.5 ? 1 : 0))); }
      const col = Math.floor(x / 6), ln = hash(col, 5, 7) > 0.4 ? 4 + Math.floor(hash(col, 2, 7) * 14) : 0, cx = col * 6 + 1;
      if (ln && x >= cx && x < cx + 2) for (let y = y0 + th; y < y0 + th + ln; y++) P(im, x, y, x === cx ? EA[2] : EA[3]); }
    for (let y = 0; y < N; y++) for (let x = x0; x < x1; x++) { const c = G(im, x, y); if (FB.includes(c) && y > top(x) && y < top(x) + 44 && hash(x >> 3, y >> 3, 21) > 0.55) P(im, x, y, dk(c, -1)); }
    return im; } },
  // sacks of three sizes: flattened base, slack top, a gathered tied neck with a frayed tuft, creases, a woven tone
  { k: 'sack_stack', title: 'Upright sacks, necks tied, three sizes', kind: 'wall', paint() {
    const im = fill(mk(), GM[0]);
    for (let r = 0; r < 2; r++) { const yb = r * 64 + 63; let x = Math.floor(hash(r, 1, 71) * 20); const sizes = [[30, 52], [26, 40], [34, 58], [28, 46], [24, 36]]; let k = r * 2;
      while (x < N + 20) { const [w, h] = sizes[k % 5]; k++; const hv = hash(r, k, 72), flour = hv < 0.3, old = hv > 0.8, base = flour ? 3 : old ? 1 : 2, cx = x + w / 2, top = yb - h + 1;
        for (let j = 0; j < h; j++) { const t = j / h; let hw; if (t < 0.1) hw = 2; else if (t < 0.3) hw = 2 + (t - 0.1) / 0.2 * (w / 2 - 3); else hw = (w / 2) * (0.86 + 0.14 * Math.sin(Math.PI * (t - 0.3) / 0.7 * 0.9 + 0.4)); if (t > 0.94) hw -= 1;
          for (let i = -Math.ceil(hw); i < Math.ceil(hw); i++) { const u = (i + 0.5) / hw; if (Math.abs(u) > 1) continue; const l = u * 0.5 - (t - 0.5) * 0.4; let tone = base + (l > 0.45 ? 1 : l > -0.05 ? 0 : l > -0.5 ? -1 : -2); if (t > 0.9) tone -= 1; if (j % 2 === 0 && hash(Math.floor((cx + i) / 6), j, 75) > 0.5 && t > 0.3) tone -= 1; P(im, cx + i, top + j, idx(GM, tone)); } }
        rect(im, cx - 2, top + 5, 4, 2, RG[1]); P(im, cx - 2, top + 5, RG[3]); for (const dx of [-2, 0, 1]) { P(im, cx + dx, top - 1, idx(GM, base - 1)); P(im, cx + dx, top - 2, idx(GM, base - 2)); }
        for (const d of [-1, 0, 1]) { line(im, cx + d, top + 7, cx + d * 6, top + 22 + d * 2, idx(GM, base - 1)); } line(im, cx + 2, top + 8, cx + 8, top + 18, idx(GM, base + 1));
        if (!flour && !old && hash(r, k, 76) < 0.5) { rect(im, cx - 5, top + h * 0.6, 10, 1, E.deep[2]); rect(im, cx - 5, top + h * 0.6 + 4, 10, 1, E.deep[2]); }
        if (flour) rect(im, cx - 6, top + 14, 3, 1, BN[3]);
        x += w + 1; } }
    return im; } },
  // rectangular flags of mixed size, joints soaked wine-dark, three low places holding a skin of wine with a tide ring
  { k: 'wine_flags', title: 'Flagstones, wine in the joints and hollows', kind: 'floor', paint() {
    const im = fill(mk(), ST[0]); const rows = courses([24, 40, 32, 32], 28, 56, 14); const st = stones(im, rows, { R: ST, base: 3, seed: 15 });
    const pools = [[34, 20, 14, 6], [92, 66, 18, 8], [30, 106, 10, 5]];
    const pd = (x, y) => { let m = 9; for (const [cx, cy, rx, ry] of pools) { const dx = ((x - cx + 192) % N) - 64, dy = ((y - cy + 192) % N) - 64, r = dx * dx / (rx * rx) + dy * dy / (ry * ry) + 0.5 * (pn(x, y, 7, 8) - 0.5); if (r < m) m = r; } return m; };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = G(im, x, y), r = pd(x, y); if (r < 1) P(im, x, y, r > 0.8 ? E.glassV[1] : E.glassV[0]); else if (r < 1.7 && ST.includes(c) && c !== ST[0]) P(im, x, y, dk(c, -1)); else if (c === ST[0] && pn(x, y, 9, 8) > 0.45) P(im, x, y, E.glassV[0]); }
    for (let y = 1; y < N; y++) for (let x = 0; x < N; x++) if (pd(x, y) < 1 && pd(x, y - 1) >= 1) P(im, x, y, E.glassV[2]);
    for (const [x, y] of [[20, 70], [70, 44], [110, 18], [60, 118]]) { let cx = x, cy = y; for (let s = 0; s < 14; s++) { P(im, cx, cy, ST[1]); cx += hash(s, x, 3) < 0.5 ? 1 : 0; cy += 1; } }
    return im; } },
  // flagstones laid over two timber skids strapped in iron; the wine stands only in the lowest joint
  { k: 'skid_rails', title: 'Flags on timber skids, iron-strapped', kind: 'floor', paint() {
    const im = fill(mk(), ST[0]); const rows = courses([22, 30, 22, 30, 24], 26, 52, 24); stones(im, rows, { R: ST, base: 3, seed: 25 });
    for (const sy of [38, 98]) { rect(im, 0, sy, N, 14, (i, j) => idx(WD, j === 0 ? 5 : j === 1 ? 4 : j < 10 ? 3 - (hash(i >> 4, sy, 3) > 0.6 ? 1 : 0) + (j > 7 ? -1 : 0) : j === 13 ? 0 : 1)); for (let x = 0; x < N; x += 32) rect(im, x, sy, 1, 14, WD[0]);
      rect(im, 0, sy + 5, N, 3, IR[2]); rect(im, 0, sy + 5, N, 1, IR[4]); for (let x = 3; x < N; x += 10) { P(im, x, sy + 6, IR[5]); P(im, x + 1, sy + 6, IR[1]); }
      for (const sx of [18, 82]) rect(im, sx, sy + 14, 9, 5, (i, j) => idx(WD, j === 0 ? 1 : 2)); }
    for (let x = 0; x < N; x++) { const y = 125 + (pn(x, 0, 4, 8) > 0.5 ? 1 : 0); P(im, x, y, E.glassV[1]); P(im, x, y + 1, E.glassV[0]); }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (G(im, x, y) === ST[3] && pn(x, y, 6, 8) > 0.8) P(im, x, y, ST[2]);
    return im; } },
  // a herringbone laid in right angles whose rows bend; stains differ, a few bricks are glazed or lost
  { k: 'vault_herring', title: 'Brick vault, bending herringbone', kind: 'wall', paint() {
    const im = mk();
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const ux = x, uy = M(y + Math.round(4 * Math.sin(x * Math.PI * 2 / N))), cx = Math.floor(ux / 8), cy = Math.floor(uy / 8), m = (((cx - cy) % 4) + 4) % 4;
      const ox = m === 1 ? cx - 1 : cx, oy = m === 2 ? cy - 1 : cy, hor = m < 2, w = hor ? 16 : 8, h = hor ? 8 : 16, lx = ux - ox * 8, ly = uy - oy * 8, hv = hash(ox, oy, 71);
      if (lx === w - 1 || ly === h - 1) { im.d[y * N + x] = ST[(lx === w - 1 && ly < h - 1) ? 3 : 2]; continue; }
      let t = 4 + (hv < 0.15 ? -1 : hv > 0.9 ? 1 : 0) + (ly === 0 ? 1 : ly === h - 2 ? -1 : 0) + (lx === w - 2 ? 1 : 0); if (hash(ox, oy, 72) < 0.06) t = 2 + (ly === 0 ? 1 : 0);
      if (hash(ox, oy, 73) < 0.5 && lx > 2 && lx < w - 5 && ly > 1 && ly < h - 4 && lx % 7 < 2 && ly % 5 < 2) t -= 2; im.d[y * N + x] = idx(HL, t); }
    for (const [x0, y0, L, w] of [[30, 6, 40, 4], [88, 50, 22, 6], [10, 84, 30, 3], [66, 96, 26, 5], [118, 10, 18, 3]]) for (let j = 0; j < L; j++) { const k = j > 8 && j % 6 < 2 ? 1 : 0; for (let i = 0; i < w; i++) { const c = G(im, x0 + i + k, y0 + j); const r = rampOf(c); if (r && (r[0] === HL || r[0] === ST)) P(im, x0 + i + k, y0 + j, r[0] === ST ? EA[2] : idx(EA, r[1] - 1)); } if (j === L - 1) rect(im, x0 + 1, y0 + L, w - 1, 2, BN[1]); }
    return im; } },
  // brick on edge: bands of chevron herringbone between soldier-set borders, lanes of wear and a cask ring or two
  { k: 'edge_brick', title: 'Brick on edge in chevron bands, worn lanes', kind: 'floor', paint() {
    const im = mk();
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const band = Math.floor(y / 64), ly = y % 64, flip = band % 2;
      if (ly < 52) { const tri = Math.abs(((x + (flip ? 8 : 0)) % 16) - 8), v = ly - tri, k = Math.floor(v / 4), vx = (x + k * 5 + band * 3) % 12; let t = 4 + (hash(k, Math.floor((x + k * 5) / 12), 31 + band) < 0.2 ? -1 : hash(k, Math.floor((x + k * 5) / 12), 31 + band) > 0.85 ? 1 : 0); if (((v % 4) + 4) % 4 === 3 || vx === 11) t = 1; else if (((v % 4) + 4) % 4 === 0) t += 1; im.d[y * N + x] = idx(HL, t); }
      else { const r = Math.floor((ly - 52) / 4), lx = (x + r * 6 + band * 4) % 12; let t = 4 + (hash(Math.floor((x + r * 6) / 12), r + band * 3, 33) < 0.25 ? -1 : 0); if ((ly - 52) % 4 === 3 || lx === 11) t = 1; im.d[y * N + x] = idx(HL, t - 1); } }
    for (const [yc, w] of [[30, 12], [94, 9]]) for (let y = yc - w; y < yc + w; y++) for (let x = 0; x < N; x++) if (pn(x, y, 17, 8) > 0.38) P(im, x, y, dk(G(im, x, y), 1));
    const ring = (cx, cy, r, a0) => { for (let y = -r - 3; y <= r + 3; y++) for (let x = -r - 3; x <= r + 3; x++) { const d = Math.hypot(x + 0.5, y + 0.5), an = Math.atan2(y + 0.5, x + 0.5); if (d > r - 1 && d < r + 1.6 && Math.cos(an - a0) < 0.8) P(im, cx + x, cy + y, dk(G(im, cx + x, cy + y), -2)); } };
    ring(36, 26, 13, 0.8); ring(100, 90, 11, 3.9); ring(84, 28, 6, 2);
    return im; } },
  // cooper's floor: boards under four drifts of shavings, big curls and small, a few strays
  { k: 'shavings', title: "Shavings in drifts on boards", kind: 'floor', paint() {
    const im = fill(mk(), WD[1]);
    for (let c = 0; c < 16; c++) { const off = Math.floor(hash(c, 1, 4) * 64); for (let j = 0; j < 8; j++) for (let x = 0; x < N; x++) { const bx = (x + off) % N, seg = Math.floor(bx / (28 + (c % 3) * 10)), hv = hash(seg, c, 33); let t = 1 + (hv > 0.6 ? 1 : 0); if (j === 0) t = 0; else if (j === 1) t += 1; else if (j === 7) t = 0; if (bx % (28 + (c % 3) * 10) === 0) t = 0; P(im, x, c * 8 + j, idx(WD, t)); } }
    const CU = [['..hhhh..', '.hm..mh.', 'hm.hh.ms', 'm.hmmh.s', '.sm..ms.', '..ssss..'], ['.hhhh.', 'hm..mh', 'm.hhms', '.msss.'], ['hhm.', 's.m.', 'smhh', '.sss'], ['.hh.', 'h..m', '.ss.']];
    const pal = { h: WD[5], m: FC[4], s: WD[3] }, gl = (x, y, rows) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (pal[r[i]]) P(im, x + i, y + j, pal[r[i]]); });
    for (const [cx, cy, rx, ry] of [[28, 24, 22, 11], [92, 52, 26, 12], [40, 96, 24, 10], [108, 112, 14, 7]]) for (let k = 0; k < 40; k++) { const a = hash(k, cx, 5) * 6.283, d = Math.sqrt(hash(k, cy, 6)); gl(cx + Math.cos(a) * rx * d - 4, cy + Math.sin(a) * ry * d - 3, CU[hash(k, cx, 7) < 0.5 ? (k % 2) : 2 + (k % 2)]); }
    for (const [x, y] of [[70, 12], [8, 64], [120, 80], [60, 70], [74, 120]]) gl(x, y, CU[3]);
    for (const [x, y, L] of [[64, 28, 10], [12, 50, 9], [66, 84, 11], [100, 20, 8]]) { for (let i = 0; i < L; i++) { const yy = y + Math.round(Math.sin(i * 0.5) * 1.2); P(im, x + i, yy, WD[5]); P(im, x + i, yy + 1, WD[3]); } }
    return im; } },
  // end-grain blocks of every size, ring centres and spacing all different, sawdust and tar in the gaps
  { k: 'end_grain', title: 'End-grain oak blocks, sawdust between', kind: 'floor', paint() {
    const im = fill(mk(), EA[0]); const rows = courses([8, 10, 9, 11, 8, 10, 9, 10, 8, 11, 9, 10, 8, 9], 7, 15, 77); let k = 0;
    for (const r of rows) { let x = r.off; for (const w of r.ws) { const y = r.y, h = r.h, px = x + 1 + hash(x, y, 79) * (w - 3), py = y + 1 + hash(x, y, 80) * (h - 3), sp = 1.2 + hash(x, y, 81) * 1.8, hv = hash(x, y, 82), b = hv < 0.25 ? 3 : hv > 0.8 ? 5 : 4;
      for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const d = Math.hypot(x + i + 0.5 - px, y + j + 0.5 - py) / sp; let t = b + (Math.floor(d) % 2 === 0 ? 0 : -2) + (d < 0.7 ? -1 : 0) + (j === 0 ? 0 : 0); if (j === h - 2 || i === 0) t -= 1; P(im, x + i, y + j, idx(WD, t)); }
      if (hash(x, y, 83) < 0.55) { let cx = px, cy = py; const sx = hash(x, y, 84) < 0.5 ? 1 : -1; for (let s = 0; s < 7; s++) { cx += sx; cy += s % 2; if (cx > x && cx < x + w - 1 && cy < y + h - 1) P(im, cx, cy, WD[0]); } }
      x += w; k++; } }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (G(im, x, y) === EA[0] && hash(x >> 1, y >> 1, 90) > 0.62) P(im, x, y, hash(x, y, 91) > 0.5 ? FC[2] : EA[3]);
    return im; } },
  // clean plaster ceiling with a few breaks of different shape, laths and joists showing, a long sag-crack
  { k: 'lath_plaster', title: 'Plaster ceiling, a few breaks showing laths', kind: 'ceiling', paint() {
    const im = mk();
    plaster(im, 9);
    const breaks = [[34, 30, 24, 12, 0.3, 1], [96, 24, 10, 16, 1.1, 2], [70, 90, 28, 9, 2.2, 3], [16, 104, 11, 10, 0.7, 4], [118, 76, 7, 12, 1.7, 5]];
    const inb = (x, y) => { for (const [cx, cy, rx, ry, ph] of breaks) { const dx = (((x - cx + 192) % N) - 64) / rx, dy = (((y - cy + 192) % N) - 64) / ry; if (dx * dx + dy * dy < 1 + 0.35 * Math.sin(x * 0.7 + ph) + 0.25 * Math.sin(y * 0.9 + ph * 2)) return true; } return false; };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (inb(x, y)) { const lath = y % 5 < 3; P(im, x, y, lath ? idx(WD, 2 + (y % 5 === 0 ? 1 : 0) + (hash(x >> 3, y, 3) > 0.7 ? -1 : 0)) : DP[0]); }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inb(x, y)) { if (inb(x, y + 1) || inb(x - 1, y)) P(im, x, y, FB[1]); else if (inb(x, y - 1) || inb(x + 1, y)) P(im, x, y, FB[4]); }
    for (let k = 0; k < 2; k++) { let x = 6 + k * 70, y = 56 + k * 20; for (let s = 0; s < 46; s++) { if (!inb(x, y)) P(im, x, y, FB[1]); x += 1; y += hash(s, k, 5) < 0.3 ? 1 : 0; } }
    return im; } },
  // a groin vault bay: two stone ribs crossing at a carved bell boss, four webs of irregular rubble coursed to their walls
  { k: 'groin_rough', title: 'Stone groin ribs meeting at a boss, rubble webs', kind: 'ceiling', paint() {
    const im = mk(), C = 64;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = x + 0.5 - C, dy = y + 0.5 - C, ax = Math.abs(dx), ay = Math.abs(dy), vert = ay >= ax, web = vert ? (dy < 0 ? 0 : 1) : (dx < 0 ? 2 : 3), dist = vert ? (dy < 0 ? y : N - 1 - y) : (dx < 0 ? x : N - 1 - x), along = vert ? x : y;
      let k = 0, acc = 0; const hh = (i) => 7 + Math.floor(hash(i, web, 61) * 6); while (acc + hh(k) <= dist) { acc += hh(k); k++; } const ch = dist - acc, w = 9 + Math.floor(hash(k, web, 11) * 9), o = Math.floor(hash(k, web, 12) * 20), li = (along + o) % w, bi = Math.floor((along + o) / w), hv = hash(bi + 9 * k, web, 13);
      let t = 3 + [0, 0, -1, 1][web] + (hv < 0.25 ? -1 : hv > 0.8 ? 1 : 0); if (ch < 1) t = Math.min(t, 2) - 1; else if (ch < 2) t += 1; if (li === w - 1) t -= 2; else if (li === 0) t -= 1; if (pn(x, y, 21, 8) > 0.78) t -= 1; im.d[y * N + x] = idx(ST, t); }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = x + 0.5 - C, dy = y + 0.5 - C, e = Math.abs(Math.abs(dx) - Math.abs(dy)), s = (Math.abs(dx) + Math.abs(dy)); if (e < 4.2) { const seg = Math.floor(s / 10), j = s % 10 < 1, t = e < 1 ? 6 : e < 2.2 ? 5 : e < 3.2 ? 4 : 3; im.d[y * N + x] = j ? HL[1] : idx(HL, t + (hash(seg, dx < 0 ? 1 : 2, 31) > 0.75 ? 1 : 0) + ((dx > 0) === (dy < 0) ? 0 : -1)); } }
    for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d < 9) { const l = (x * 0.5 - y * 0.6) / 9; P(im, C + x, C + y, idx(HL, 4 + (d > 7.5 ? -2 : l > 0.5 ? 2 : l > 0 ? 1 : l > -0.4 ? 0 : -1))); } }
    const bell = ['..xx..', '.xxxx.', '.xxxx.', 'xxxxxx', 'xxxxxx', '..xx..']; bell.forEach((r, j) => { for (let i = 0; i < 6; i++) if (r[i] === 'x') P(im, C - 3 + i, C - 3 + j, HL[1]); });
    return im; } },
  // a lengthwise barrel vault: courses along the axis, a darker header course every fourth, light across the crown and dark at the springing, three lime chips
  { k: 'brick_barrel_vault', title: 'Barrel vault, bond courses along the axis', kind: 'ceiling', paint() {
    const im = mk(), prof = [-2, -2, -1, -1, 0, 0, 1, 1, 1, 0, 0, -1, -1, -2, -2, -2];
    for (let c = 0; c < 16; c++) { const y0 = c * 8, header = c % 4 === 3, bw = header ? 8 : 16, off = (c % 2) * (bw / 2) + Math.floor(hash(c, 1, 4) * 3);
      for (let j = 0; j < 8; j++) for (let x = 0; x < N; x++) { const lx = (x + off) % bw, bi = Math.floor((x + off) / bw), hv = hash(bi, c, 41); let t = 4 + prof[c] + (hv < 0.2 ? -1 : hv > 0.86 ? 1 : 0) - (header ? 1 : 0); if (j === 0) t += 1; if (j === 7 || lx === bw - 1) t = 1; else if (lx === bw - 2) t += 1; if (header && j === 0) t = 6; P(im, x, y0 + j, idx(HL, t)); } }
    for (const [x, y] of [[20, 44], [77, 100], [112, 12]]) { rect(im, x, y, 4, 3, BN[2]); rect(im, x + 1, y + 3, 2, 2, BN[1]); P(im, x + 3, y, BN[3]); }
    return im; } },
  // packed earth with two wide cart ruts, each with a dark upper wall and a lit lip, straw lying along them in bundles, a trace of lees
  { k: 'rut_earth', title: 'Cart ruts in earth, straw bedding', kind: 'floor', paint() {
    const im = mk();
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const n = pn(x, y, 5, 8), n2 = pn(x, y, 6, 32); im.d[y * N + x] = idx(EA, 3 + (n > 0.66 ? 1 : n < 0.28 ? -1 : 0) + (n2 > 0.72 ? 1 : 0)); }
    const rut = (y0, wob) => { const ky = (x) => Math.round(2 * Math.sin(x * Math.PI * 2 / N * 2 + wob) + 1.2 * Math.sin(x * Math.PI * 2 / N * 5 + wob * 2));
      for (let x = 0; x < N; x++) { const k = ky(x); for (let j = 0; j < 13; j++) P(im, x, y0 + j + k, idx(EA, j < 2 ? 0 : j === 2 ? 1 : j > 11 ? 5 : j > 9 ? 4 : 2 - (j === 6 && x % 9 < 4 ? 1 : 0))); }
      for (let b = 0; b < 9; b++) { const x = Math.floor(hash(b, wob * 9, 5) * N), L = 9 + Math.floor(hash(b, wob * 9, 6) * 8); for (let s = 0; s < 4; s++) for (let i = 0; i < L - s; i++) { const xx = x + i + s, yy = y0 + ky(xx) + 4 + s * 2 + (i > L / 2 ? 1 : 0); P(im, xx, yy, idx(FC, 4 - (i % 6 === 5 ? 1 : 0))); } } };
    rut(14, 0.4); rut(78, 2.1);
    for (let x = 10; x < 70; x++) P(im, x, 78 + Math.round(2 * Math.sin(x * 0.098 + 2.1) + 1.2 * Math.sin(x * 0.245 + 4.2)) + 9, x % 11 < 6 ? CP[1] : CP[0]);
    for (const [x, y] of [[40, 50], [100, 40], [20, 108], [88, 112]]) { rect(im, x, y, 6, 1, EA[1]); rect(im, x, y + 1, 2, 2, EA[1]); rect(im, x + 4, y + 1, 2, 2, EA[1]); P(im, x + 5, y + 3, EA[4]); }
    return im; } },
];

// roll a 128 picture so the wrap falls where the rows (or columns) beside it differ least
const dd = (a, b) => Math.abs((a & 255) - (b & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255));
function settle128(im) {
  const col = (a, b) => { let s = 0; for (let y = 0; y < N; y++) s += dd(im.d[y * N + M(a)], im.d[y * N + M(b)]); return s / N; }, row = (a, b) => { let s = 0; for (let x = 0; x < N; x++) s += dd(im.d[M(a) * N + x], im.d[M(b) * N + x]); return s / N; };
  let rx = 0, ry = 0, bx = 1e9, by = 1e9; for (let s = 0; s < N; s++) { const c = col(s - 1, s), r = row(s - 1, s); if (c < bx) { bx = c; rx = s; } if (r < by) { by = r; ry = s; } }
  const out = new Img(N, N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) out.d[y * N + x] = im.d[M(y + ry) * N + M(x + rx)]; return out;
}
export const REDO_SETTLED = REDO.map((it) => (['groin_rough', 'shavings', 'rut_earth'].includes(it.k) ? it : { ...it, paint: () => settle128(it.paint()) }));
