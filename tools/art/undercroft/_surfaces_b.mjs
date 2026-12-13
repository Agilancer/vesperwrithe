// The Undercroft's surfaces, part B: walls 7 to 12 (bottle ends, root earth, smoked-meat boards, chalked boards, sacks, amphorae).
import { Img, hash, idx, E, HL, ST, DP, WD, IR, CP, EA, BN, RG, LE, FC, GM, DT, FB, M, P, Gt, rect, canvas, shift, streaks, blob, glyph, line, vein, masonry, planH, pn, ball, stroke } from './_surfaces_kit.mjs';

export const WALLS_B = [
  // 7. Bottle ends: the glass bases of wine bottles laid in lime, three rows to a band, a course of brick between the bands
  { k: 'bottle_ends', title: 'Bottle-end wall, glass bases in lime', kind: 'wall', paint() {
    const im = canvas(ST, 3);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = pn(x, y, 3, 8); if (n > 0.7) P(im, x, y, ST[4]); else if (n < 0.22) P(im, x, y, ST[2]); }
    const GLASS = { g: [E.grass, 2], a: [E.glassG, 0], k: [E.leaf, 2], b: [E.glass, 1], w: [CP, 1] };
    for (const band of [0, 32]) {
      for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) {
        const cx = 3.5 + 8 * c + (r % 2) * 4 + (band ? 2 : 0), cy = band + 3.5 + 8 * r, hv = hash(c, r + band, 11), key = hv < 0.46 ? 'g' : hv < 0.58 ? 'a' : hv < 0.92 ? 'k' : hv < 0.96 ? 'b' : 'w', [R, b] = GLASS[key];
        ball(im, cx, cy, 3.6, 3.6, R, b + (hash(c, r + band, 12) > 0.75 ? 1 : 0), { fn: (x, y, t, u, v) => { const d = Math.hypot(u, v); if (d < 0.36) return idx(R, t - 2); if (d > 0.8 && u * 0.5 - v * 0.6 > 0.2) return idx(R, t + 1); } });
        P(im, cx + 1, cy - 2, idx(R, b + 2)); P(im, cx + 2, cy - 2, idx(R, b + 2));
        P(im, cx - 3, cy + 4, ST[1]); P(im, cx - 2, cy + 4, ST[1]); P(im, cx + 4, cy - 1, ST[1]);
      }
      const by = band + 24, off = band ? 8 : 0;
      rect(im, 0, by, 64, 8, (i, j) => { const bx = (i + off) % 16, bi = Math.floor((i + off) / 16), hv = hash(bi, band, 17); if (j === 7 || bx === 15) return ST[2]; let t = 4 + (hv < 0.2 ? -1 : hv > 0.85 ? 1 : 0); if (j === 0) t += 1; if (bx === 14) t += 1; return idx(HL, t); });
      rect(im, 0, by - 1, 64, 1, ST[4]);
    }
    return im;
  } },

  // 8. A cut in the earth: loam, clay, a gravel seam with cobbles, chalk, flint; tree roots coming down, grey and ropey, splitting the clay
  { k: 'root_earth', title: 'Earth wall, strata and tree roots', kind: 'wall', paint() {
    const im = new Img(64, 64), wob = (x, s) => Math.round(1.8 * Math.sin(x * 0.17 + s) + 1.2 * Math.sin(x * 0.41 + s * 2));
    const layer = (x, y) => { const yy = ((y - wob(x, 0.5)) % 64 + 64) % 64; return yy < 15 ? 0 : yy < 27 ? 1 : yy < 34 ? 2 : yy < 47 ? 0 : yy < 52 ? 3 : 4; };
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const L = layer(x, y), n = pn(x, y, 7, 8), g = pn(x * 2, y, 8, 16);
      const lit = (layer(x, y - 1) !== L) ? 1 : (layer(x, y + 1) !== L) ? -1 : 0;
      im.d[y * 64 + x] = L === 0 ? idx(EA, 2 + (n > 0.64 ? 1 : n < 0.3 ? -1 : 0) + lit) : L === 1 ? idx(DT, 2 + (n > 0.6 ? 1 : 0) + (g > 0.6 ? 0 : 0) + lit) : L === 2 ? idx(EA, 3 + (n > 0.5 ? 1 : 0) + lit) : L === 3 ? idx(GM, 1 + (n > 0.55 ? 1 : 0) + (lit > 0 ? 1 : lit < 0 ? -1 : 0)) : idx(EA, 2 + (n > 0.6 ? 1 : 0) + lit); }
    // gravel and flint: rounded stones, each its own ball of light
    const stones = [[5, 29, 4, 3, ST, 3], [13, 31, 3, 2.5, ST, 4], [21, 28, 4.5, 3.2, ST, 3], [29, 30.5, 3, 3, ST, 2], [37, 29, 4, 3, ST, 4], [46, 31, 3.5, 2.6, ST, 3], [54, 29, 4.2, 3.2, ST, 3], [61, 31, 3, 2.5, ST, 2], [9, 40, 3.5, 3, IR, 2], [41, 43, 4, 3.2, IR, 2], [24, 56, 4, 3, ST, 3], [58, 58, 3, 3, ST, 3]];
    for (const [cx, cy, rx, ry, R, b] of stones) ball(im, cx, cy, rx, ry, R, b);
    // roots: width w, drifting by whole pixels, forking
    const mask = new Uint8Array(64 * 64), mk = (x, y) => { mask[M(y) * 64 + M(x)] = 1; };
    const root = (x, y, a, len, w, d, seed) => { for (let i = 0; i < len; i++) { x += Math.cos(a); y += Math.sin(a); a += (hash(i >> 2, seed, 9) - 0.5) * 0.35 + (Math.PI / 2 - a) * 0.04; const ww = Math.max(1, w * (1 - i / (len * 1.5)));
        for (let j = 0; j < ww; j++) for (let k = 0; k < ww; k++) mk(x + j - (ww - 1) / 2, y + k - (ww - 1) / 2);
        if (d < 1 && (i === 14 || i === 33)) root(x, y, a + (hash(i, seed, 10) < 0.5 ? -0.8 : 0.8), len * 0.55, Math.max(1, w - 1.5), d + 1, seed + i + 1); } };
    root(14, -2, 1.5, 66, 3.2, 0, 1); root(47, 18, 1.75, 50, 2.6, 0, 6);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { if (!mask[y * 64 + x]) continue; const m = (a, b) => mask[M(y + b) * 64 + M(x + a)]; let t = 2; if (!m(0, -1) || !m(1, 0)) t = 3; else if (!m(0, 1) || !m(-1, 0)) t = 0; else if (hash(x >> 1, y >> 2, 4) > 0.8) t = 1; P(im, x, y, RG[t]); }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { if (mask[y * 64 + x]) continue; const m = (a, b) => mask[M(y + b) * 64 + M(x + a)]; if (m(-1, 0) || m(0, -1)) shift(im, x, y, -2); }
    vein(im, 28, 4, 14, 3, EA[0], 2); vein(im, 52, 36, 12, 4, EA[0], 3);
    return im;
  } },

  // 9. Smoked-black boards under a hanging rail: a ham, a festoon of sausages, a flitch of bacon, on iron hooks
  { k: 'ham_boards', title: 'Smoke-black boards, ham, sausages, flitch', kind: 'wall', paint() {
    const im = canvas(WD, 1);
    rect(im, 0, 0, 64, 64, (i, j) => (i % 16 === 0 ? WD[0] : i % 16 === 15 ? WD[2] : j < 22 || j > 60 ? WD[1] : WD[2]));
    streaks(im, 0, 0, 64, 64, WD, 1, 11, 26, { v: true, len: [4, 11], dt: [-1, 1] });
    rect(im, 0, 0, 64, 7, (i, j) => idx(WD, j === 0 ? 4 : j < 3 ? 3 : j < 6 ? 2 : 0));
    for (let x = 6; x < 64; x += 16) { rect(im, x, 2, 2, 2, IR[3]); P(im, x + 1, 2, IR[5]); }
    for (let x = 0; x < 64; x++) if (x % 16 === 0) P(im, x, 1, WD[1]);
    const hook = (x, y) => { rect(im, x, y, 2, 5, IR[3]); P(im, x + 1, y, IR[5]); P(im, x - 1, y + 5, IR[3]); P(im, x, y + 5, IR[3]); P(im, x - 1, y + 4, IR[2]); P(im, x + 1, y + 4, IR[1]); };
    for (const hx of [8, 24, 40, 56]) hook(hx, 7);
    // the ham: hock up, a round haunch below, skin, a cut of fat, two cord turns
    const hx = 8.5, hy = 22;
    ball(im, hx, hy + 1, 6.4, 8.6, LE, 3, { fn: (x, y, t, u, v) => { const wv = (y - 13) / 16; if (wv < 0.18 && Math.abs(x + 0.5 - hx) > 2 + wv * 14) return null; return undefined; } });
    for (let y = 13; y < 17; y++) for (let x = 0; x < 64; x++) { const dx = Math.abs(x + 0.5 - hx); if (dx > 1.8 + (y - 13) * 1.6 && Gt(im, x, y) !== WD[1] && dx < 8) P(im, x, y, WD[1]); }
    rect(im, 7, 12, 3, 4, FC[3]); P(im, 9, 12, FC[4]); rect(im, 7, 11, 3, 1, BN[1]);
    blob(im, 3, 26, 'xxxxxxxx|.xxxxxxx|..xxxxx.', FC[3]); blob(im, 4, 27, 'xxxxxx', FC[4]); P(im, 9, 26, FC[4]);
    rect(im, 5, 18, 8, 1, RG[1]); rect(im, 5, 22, 9, 1, RG[1]); P(im, 12, 19, RG[2]); P(im, 12, 23, RG[2]);
    for (let j = 7; j < 12; j++) P(im, 8, j, RG[2]);
    // sausages: a festoon of links between two hooks
    const links = 7;
    for (let k = 0; k < links; k++) { const t = (k + 0.5) / links, x = 24 + t * 16, y = 14 + Math.sin(t * Math.PI) * 11; ball(im, x, y, 3.3, 2.4, LE, 3 + (k % 2 ? 0 : -1), { d: 0 }); P(im, Math.round(x), Math.round(y) + 1, RG[1]); }
    rect(im, 23, 10, 2, 2, RG[2]); rect(im, 39, 10, 2, 2, RG[2]);
    for (let k = 0; k < 3; k++) ball(im, 24.5 + (k ? 0 : 0), 14 + k * 4 + 1, 2.6, 2.2, LE, 3 - (k % 2));
    // the flitch: a slab of streaky bacon, rind to the left
    const fx = 52, fy = 13;
    rect(im, fx, fy, 10, 25, (i, j) => { const band = Math.floor((j + 1) / 3) % 2; let t = band ? 5 : 3; if (i < 2) return LE[1]; if (j < 2) return LE[1]; if (i === 9) return band ? FC[4] : LE[4]; if (j >= 24) return LE[0]; return band ? FC[3] : LE[3]; });
    rect(im, fx, fy, 10, 1, LE[2]); rect(im, fx + 4, 9, 2, 4, RG[2]); rect(im, fx + 4, 7, 2, 2, RG[3]);
    P(im, fx + 3, fy + 4, LE[2]); P(im, fx + 7, fy + 15, LE[2]);
    // the second rail: stockfish, a short ham, a rope of links
    rect(im, 0, 36, 64, 7, (i, j) => idx(WD, j === 0 ? 4 : j < 3 ? 3 : j < 6 ? 2 : 0));
    for (let x = 2; x < 64; x += 16) { rect(im, x, 38, 2, 2, IR[3]); P(im, x + 1, 38, IR[5]); }
    for (const hx of [14, 34, 52]) hook(hx, 43);
    for (let k = 0; k < 4; k++) ball(im, 14.5, 52 + k * 3.6 - (k ? 0 : 1), 2.7, 2.1, LE, 3 - (k % 2));
    rect(im, 14, 48, 1, 2, RG[2]);
    for (const fx of [31, 36]) { const fy = 49; ball(im, fx + 0.5, fy + 6, 2.6, 6.2, GM, 2, { fn: (x, y, t, u, v) => (v < -0.78 ? undefined : undefined) }); rect(im, fx, fy - 1, 2, 2, RG[2]); P(im, fx + 1, fy + 11, GM[0]); P(im, fx, fy + 10, GM[1]); }
    rect(im, 33, 47, 1, 3, RG[2]);
    ball(im, 52.5, 56, 4.4, 5.6, LE, 3); rect(im, 52, 47, 1, 4, RG[2]); rect(im, 49, 56, 7, 1, RG[1]); P(im, 52, 51, FC[3]); P(im, 53, 51, FC[4]);
    return im;
  } },

  // 10. Horizontal oak boards of the cooper's partition, V-jointed, nailed at the butts, with the vintner's chalk: tallies, numerals, a ring round a number
  { k: 'chalk_boards', title: 'Oak partition boards with chalk tallies', kind: 'wall', paint() {
    const im = canvas(WD, 2);
    for (let c = 0; c < 8; c++) {
      const y0 = c * 8, lens = [[22, 42], [34, 30], [18, 46], [40, 24], [28, 36], [14, 50], [36, 28], [24, 40]][c], off = [0, 20, 40, 10, 50, 30, 6, 44][c];
      for (let j = 0; j < 8; j++) for (let i = 0; i < 64; i++) {
        const bx = (i + off) % 64, seg = bx < lens[0] ? 0 : 1, x0 = seg ? lens[0] : 0, w = seg ? lens[1] : lens[0], li = bx - x0;
        const hv = hash(c, seg, 41); let t = 3 + (hv < 0.3 ? -1 : hv > 0.75 ? 1 : 0);
        if (j === 0) t = 1; else if (j === 1) t += 2; else if (j === 7) t = 1;                 // V-joint: shadow at the head, light on the arris
        if (li === w - 1 || li === 0) t = 1;
        if (j > 1 && j < 7 && ((j * 5 + c * 3 + Math.floor(hash(seg, c, 44) * 7)) % 4 === 0) && hash(Math.floor(bx / 12), c * 8 + j, 45) > 0.35) t -= 1;   // grain: long runs along the board
        P(im, i, y0 + j, idx(WD, t));
      }
      for (const nx of [lens[0] - off, 0 - off + 0]) { const x = ((nx % 64) + 64) % 64; for (const ny of [2, 5]) { P(im, x + 2, y0 + ny, IR[3]); P(im, x + 3, y0 + ny, IR[1]); } }
    }
    const chalk = (x, y, s) => { const C1 = BN[2], C2 = BN[1];
      if (s === 'tally') { for (let k = 0; k < 4; k++) rect(im, x + k * 3, y, 1, 6, k === 3 ? C2 : C1); line(im, x - 1, y + 5, x + 10, y + 1, C1); }
      if (s === 'tally2') { for (let k = 0; k < 2; k++) rect(im, x + k * 3, y, 1, 5, C1); }
      if (s === 'xiv') { line(im, x, y, x + 3, y + 5, C1); line(im, x + 3, y, x, y + 5, C1); rect(im, x + 5, y, 1, 6, C1); line(im, x + 7, y, x + 9, y + 5, C1); line(im, x + 11, y, x + 9, y + 5, C2); }
      if (s === 'ring') { for (let k = 0; k < 20; k++) { const a = (k / 20) * Math.PI * 2; P(im, x + Math.cos(a) * 5, y + Math.sin(a) * 4, C1); } rect(im, x - 1, y - 2, 1, 5, C1); rect(im, x + 1, y - 2, 1, 5, C2); }
      if (s === 'bell') glyph(im, x, y, '..xx..|.xxxx.|.xxxx.|xxxxxx|xxxxxx|..xx..', { x: C2 });
    };
    chalk(5, 3, 'tally'); chalk(40, 4, 'xiv'); chalk(21, 18, 'tally2'); chalk(50, 20, 'ring'); chalk(8, 28, 'xiv'); chalk(34, 35, 'tally'); chalk(54, 44, 'bell'); chalk(14, 50, 'ring'); chalk(44, 58, 'tally2'); chalk(28, 44, 'xiv');
    rect(im, 16, 9, 4, 2, WD[0]); rect(im, 17, 9, 2, 2, WD[1]);
    return im;
  } },

  // 11. Grain and flour sacks four courses high: pillowed bellies, a tied ear at one end with a frayed tuft, creases, a stencilled bell on some, flour dust on top
  { k: 'sack_stack', title: 'Sacks stacked in bond, ears tied', kind: 'wall', paint() {
    const im = canvas(GM, 0), rows = planH([16, 16, 16, 16], 26, 40, 61, 7);
    rows.forEach(([h, ws, off], r) => { let x0 = off; ws.forEach((w, s) => {
      const hv = hash(r, s, 62), flour = hv < 0.3, old = hv > 0.78, base = flour ? 3 : old ? 1 : 2, west = (r + s) % 2 === 0, y0 = r * 16, bw = w - 7, bx = west ? x0 + 6 : x0 + 0, cx = bx + (bw - 1) / 2, cy = y0 + 8;
      for (let j = 0; j < 16; j++) for (let i = 0; i < bw; i++) {
        const u = (i + 0.5 - bw / 2) / (bw / 2), v = (j + 0.5 - 8) / 8, q = Math.abs(u) ** 3 + Math.abs(v) ** 2.6; if (q > 1) continue;
        const nz = Math.sqrt(1 - q), l = u * 0.4 - v * 0.55 + nz * 0.6; let t = base + (l > 0.95 ? 2 : l > 0.6 ? 1 : l > 0.2 ? 0 : l > -0.05 ? -1 : -2);
        P(im, bx + i, y0 + j, idx(GM, t)); }
      // the ear: gathered, a cord, a frayed tuft
      const ex = west ? x0 + 5 : x0 + bw, dir = west ? -1 : 1;
      for (let k = 0; k < 4; k++) { const hh = 3 - (k > 1 ? 1 : 0); for (let j = 0; j < hh * 2 + 1; j++) P(im, west ? x0 + 6 - 1 - k : bx + bw + k, cy - hh + j, idx(GM, base + (j === 0 ? 1 : j >= hh * 2 ? -2 : -1))); }
      const cxn = west ? x0 + 2 : bx + bw + 1; rect(im, cxn, cy - 3, 2, 7, RG[1]); P(im, cxn + (west ? 1 : 0), cy - 3, RG[3]);
      const tx = west ? x0 : bx + bw + 3; for (const [dj, ln] of [[-3, 2], [-1, 3], [1, 2], [3, 3]]) { const lx = west ? tx : tx; P(im, lx, cy + dj, idx(GM, base - 1)); if (ln > 2) P(im, lx + (west ? 1 : -1) * 0, cy + dj + 1, idx(GM, base - 2)); }
      void ex; void dir; void cx;
      // creases from the neck, and one ridge of light beside each
      const sx = west ? bx + 2 : bx + bw - 3, sg = west ? 1 : -1;
      line(im, sx, cy - 3, sx + sg * 5, cy - 6, idx(GM, base - 1)); line(im, sx, cy + 3, sx + sg * 6, cy + 5, idx(GM, base - 1)); line(im, sx, cy, sx + sg * 7, cy + 1, idx(GM, base - 1));
      line(im, sx, cy - 2, sx + sg * 5, cy - 5, idx(GM, base + 1));
      if (flour) for (let i = 5; i < bw - 5; i += 6) rect(im, bx + i, y0 + 1, 3, 1, BN[3]);
      if (!flour && !old && hash(r, s, 63) < 0.55) { const sx2 = bx + Math.round(bw * 0.52); rect(im, sx2, y0 + 4, 2, 8, CP[1]); rect(im, sx2 + 2, y0 + 5, 1, 6, CP[0]); }
      x0 += w; }); });
    return im;
  } },

  // 12. A rack of upright amphorae in two tiers: toes in wooden chocks, necks behind a rail, handles, pitch plugs, a few red wax seals
  { k: 'amphora_rack', title: 'Amphorae upright in a shelved rack', kind: 'wall', paint() {
    const im = canvas(DP, 1);
    rect(im, 0, 0, 64, 64, (i, j) => (i % 16 === 3 ? DP[0] : DP[1]));
    for (const y0 of [0, 32]) {
      rect(im, 0, y0 + 8, 64, 3, (i, j) => idx(WD, j === 0 ? 2 : j === 1 ? 1 : 0));                 // the neck rail behind
      for (let c = 0; c < 4; c++) {
        const cx = 8 + 16 * c, hv = hash(c, y0, 55), tall = hv < 0.3 ? 1 : 0, y1 = y0 + 1 - tall;
        const hw = (yy) => { if (yy < 1.5) return 2.8; if (yy < 7) return 2; if (yy < 12) return 2 + ((yy - 7) / 5) * 5.4; if (yy < 19) return 7.4; if (yy < 27) return 7.4 - ((yy - 19) / 8) * 5.4; return 1.8; };
        for (let yy = 0; yy < 28 + tall; yy++) { const w = hw(yy);
          for (let x = Math.floor(cx - w); x <= Math.ceil(cx + w); x++) { const u = (x + 0.5 - cx) / w; if (Math.abs(u) > 1) continue;
            let t = 3 + (u > 0.55 ? 1 : u > 0.0 ? 0 : u > -0.55 ? -1 : -2); if (yy === 12 || yy === 18) t -= 1; if (yy === 13 || yy === 19) t += 1;
            if (yy < 2) t += 1; if (hv > 0.75 && yy > 14 && yy < 17) t = 1 + (u > 0.5 ? 1 : 0);   // a painted band, worn
            P(im, x, y1 + yy, idx(FC, t)); } }
        for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { const hx = cx + s * (k < 1 ? 3 : 4) + (k === 5 ? s : 0) - (s < 0 ? 0 : 0), hy = y1 + 3 + k; P(im, s < 0 ? hx - 1 : hx, hy, idx(FC, s > 0 ? 4 : 2)); }
        rect(im, cx - 2, y1, 4, 2, DP[0]); P(im, cx + 1, y1, IR[2]);
        if (hv > 0.35 && hv < 0.7) { rect(im, cx - 2, y1 - 1, 4, 2, CP[2]); P(im, cx + 1, y1 - 1, CP[3]); P(im, cx - 2, y1 + 1, CP[1]); }
        const ty = y0 + 29 - 0;
        rect(im, cx - 5, ty - 1, 3, 2, WD[3]); rect(im, cx + 2, ty - 1, 3, 2, WD[3]); P(im, cx - 5, ty - 1, WD[4]); P(im, cx + 4, ty - 1, WD[4]);
      }
      rect(im, 0, y0 + 29, 64, 3, (i, j) => idx(WD, j === 0 ? 4 : j === 1 ? 2 : 0)); for (let x = 7; x < 64; x += 16) rect(im, x, y0 + 30, 1, 1, WD[1]);
    }
    return im;
  } },
];
