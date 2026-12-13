// The Undercroft's surfaces, part C: eight floors (wine-flooded flags, rutted earth, cooper's shavings, a lees runnel, end-grain blocks, brick basketweave, a trapdoor in boards, cask skids).
import { Img, hash, idx, E, HL, ST, DP, WD, IR, CP, EA, BN, RG, LE, FC, GM, DT, FB, M, P, Gt, rect, canvas, shift, streaks, blob, glyph, line, vein, masonry, planH, coursePlan, pn, ball, stroke } from './_surfaces_kit.mjs';

export const FLOORS = [
  // 1. Crazy flags: slabs of every shape and size, bevelled to the light, and one low place where a cask-full of wine lies in a skin of dried lees
  { k: 'wine_flags', title: 'Irregular flags, a pool of spilt wine', kind: 'floor', paint() {
    const seeds = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) seeds.push([(i * 64) / 3 + (hash(i, j, 1) - 0.5) * 17 + 10, (j * 64) / 3 + (hash(i, j, 2) - 0.5) * 17 + 10, i, j]);
    const near = (x, y) => { let a = [1e9, null], b = [1e9, null]; for (let oy = -64; oy <= 64; oy += 64) for (let ox = -64; ox <= 64; ox += 64) for (const s of seeds) { const dx = x - (s[0] + ox), dy = y - (s[1] + oy), d = Math.abs(dx) * 0.85 + Math.abs(dy) * 0.85 + Math.max(Math.abs(dx), Math.abs(dy)) * 0.45; if (d < a[0]) { b = a; a = [d, [s[0] + ox, s[1] + oy, s[2], s[3]]]; } else if (d < b[0]) b = [d, [s[0] + ox, s[1] + oy, s[2], s[3]]]; } return [a, b]; };
    const im = new Img(64, 64);
    const POOLS = [[18, 17, 13, 7.5], [46, 44, 9, 5.5], [8, 50, 4.5, 3], [55, 11, 4, 3]];
    const pdist = (x, y) => { let m = 9; for (const [cx, cy, rx, ry] of POOLS) { const dx = ((x - cx + 96) % 64) - 32, dy = ((y - cy + 96) % 64) - 32, r = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) + 0.45 * (pn(x, y, 7, 8) - 0.5); if (r < m) m = r; } return m; };
    const pool = (x, y) => pdist(x, y) < 1;
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const [[d1, A], [d2, B]] = near(x, y), edge = d2 - d1; let t = 3 + (hash(A[2], A[3], 5) < 0.3 ? -1 : hash(A[2], A[3], 5) > 0.7 ? 1 : 0);
      const toB = (B[0] - A[0]) * 0.6 - (B[1] - A[1]) * 0.7;
      let c;
      if (edge < 1.7) c = ST[1]; else if (edge < 3.2) c = idx(ST, t + (toB > 0 ? 2 : -2) + 0); else c = idx(ST, t + (pn(x, y, 3, 8) > 0.75 ? 1 : pn(x, y, 4, 8) < 0.22 ? -1 : 0));
      if (pool(x, y) && edge >= 1.7) { const pe = !pool(x, y - 1) || !pool(x + 1, y) || !pool(x - 1, y) || !pool(x, y + 1); c = pe ? E.glassV[1] : E.glassV[0]; if (!pool(x, y - 1) && pool(x + 1, y)) c = E.glassV[2]; }
      else if (pool(x, y)) c = E.glassV[0];
      else { const r = pdist(x, y); if (r < 1.5 && edge >= 1.7) c = idx(EA, t - 1); }
      im.d[y * 64 + x] = c;
    }
    for (const [x, y, w] of [[12, 14, 5], [42, 42, 4]]) rect(im, x, y, w, 1, E.glassV[2]);
    return im;
  } },

  // 2. Trodden earth with two wheel ruts, the ridge of hoof-trodden dirt between, straw bedding in the ruts and a seep of lees in the lower one
  { k: 'rut_earth', title: 'Rutted earth, straw and a seep of lees', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = pn(x, y, 5, 8), n2 = pn(x, y, 6, 16); im.d[y * 64 + x] = idx(EA, 3 + (n > 0.66 ? 1 : n < 0.28 ? -1 : 0) + (n2 > 0.72 ? 1 : 0)); }
    const rut = (y0, wob) => { for (let x = 0; x < 64; x++) { const k = Math.round(1.2 * Math.sin(x * 0.2 + wob) + 0.8 * Math.sin(x * 0.52 + wob * 2));
      for (let j = 0; j < 9; j++) P(im, x, y0 + j + k, idx(EA, j === 0 ? 1 : j === 1 ? 0 : j === 2 ? 1 : j === 8 ? 5 : j === 7 ? 4 : 2 + (j === 4 && (x + Math.floor(wob * 9)) % 6 < 3 ? -1 : 0))); } };
    rut(8, 0.4); rut(38, 2.1);
    // lees seeping along the lower rut
    for (let x = 6; x < 46; x++) { const k = Math.round(1.2 * Math.sin(x * 0.2 + 2.1) + 0.8 * Math.sin(x * 0.52 + 4.2)); const w = x < 12 || x > 40 ? 1 : 2; for (let j = 0; j < w; j++) P(im, x, 44 + k + j, CP[j ? 0 : 1]); }
    // straw: short golden runs lying in the ruts and scattered on the ridge
    const straw = (x, y, L, dy = 0) => { for (let i = 0; i < L; i++) P(im, x + i, y + Math.round((i / L) * dy), idx(FC, 4 - (i % 5 === 4 ? 1 : 0))); P(im, x + L, y + dy, FC[2]); };
    [[2, 13, 6, 1], [14, 14, 5, -1], [30, 12, 7, 0], [47, 14, 6, 1], [55, 13, 7, 0], [8, 43, 6, 1], [22, 45, 5, 0], [36, 42, 7, -1], [52, 45, 6, 1], [18, 28, 7, 1], [40, 27, 5, 0], [58, 30, 5, -1], [6, 56, 6, 0], [30, 58, 7, 1], [46, 52, 5, 1], [12, 4, 5, -1], [44, 3, 6, 0]].forEach(([x, y, L, d]) => straw(x, y, L, d));
    // hoof prints: a cleft crescent, dark inside
    for (const [x, y] of [[26, 24], [47, 24], [20, 33], [4, 24]]) { glyph(im, x, y, 'x....x|xx..xx|.xxxx.', { x: EA[1] }); P(im, x + 5, y + 2, EA[4]); P(im, x + 4, y + 2, EA[4]); }
    // grain spilt
    for (const [x, y] of [[34, 50], [37, 52], [11, 22], [57, 8], [50, 60]]) { P(im, x, y, FC[3]); P(im, x + 1, y, FC[4]); }
    return im;
  } },

  // 3. The cooper's floor: dark boards, ankle-deep in curls of oak, long pale shavings and chips
  { k: 'shavings', title: "Cooper's shavings on boards", kind: 'floor', paint() {
    const im = canvas(WD, 1);
    for (let c = 0; c < 8; c++) { const lens = [26, 38], off = (c * 21) % 64; for (let x = 0; x < 64; x++) { const bx = (x + off) % 64, seam = bx % 32 === 0; rect(im, x, c * 8, 1, 8, (i, j) => idx(WD, seam ? 0 : j === 0 ? 0 : j === 1 ? 2 : j === 7 ? 0 : 1 + (hash(Math.floor(bx / 16), c, 33) > 0.6 ? 1 : 0))); } void lens; }
    // heaps: bigger curls piled in drifts, lit to the upper right
    const CU = [['..hhhh..', '.hm..mh.', 'hm.hh.ms', 'm.hmmh.s', '.sm..ms.', '..ssss..'], ['.hhhh.', 'hm..mh', 'm.hhms', '.msss.'], ['hhh..hh.', 'm..hh.mh', '.mhm..ms', '..sssmms'], ['..hhh.', '.hmmmh', 'hm..hm', 'sm.ms.', '.ssss.']];
    const pal = { h: WD[5], m: FC[4], s: WD[3] };
    const heaps = [[4, 3, [[0, 0, 0], [7, 2, 1], [3, 5, 2]]], [30, 2, [[0, 1, 3], [6, 0, 0], [10, 4, 1]]], [48, 8, [[0, 0, 2], [5, 4, 3]]], [12, 24, [[0, 0, 1], [6, 3, 0], [2, 6, 3]]], [38, 22, [[0, 0, 0], [8, 3, 2]]], [56, 30, [[0, 0, 3], [-3, 4, 1]]], [4, 44, [[0, 0, 2], [7, 2, 3], [3, 5, 0]]], [30, 44, [[0, 0, 1], [6, 2, 0], [11, 5, 2]]], [52, 52, [[0, 0, 0], [4, 4, 1]]], [18, 56, [[0, 0, 3], [-2, 3, 0]]]];
    for (const [hx, hy, cs] of heaps) for (const [dx, dy, k] of cs) glyph(im, hx + dx, hy + dy, CU[k].join('|'), pal);
    // long shavings: a curved strip with a lit edge
    for (const [x, y, L] of [[22, 16, 10], [8, 36, 9], [40, 40, 9], [24, 33, 11], [58, 18, 5]]) { for (let i = 0; i < L; i++) { const yy = y + Math.round(Math.sin(i * 0.5) * 1.2); P(im, x + i, yy, i < L - 2 ? WD[5] : FC[4]); P(im, x + i, yy + 1, WD[3]); } P(im, x + L, y, WD[4]); }
    for (const [x, y] of [[20, 10], [46, 24], [57, 41], [38, 56], [26, 20]]) { rect(im, x, y, 3, 2, WD[4]); P(im, x + 2, y, WD[5]); P(im, x, y + 1, WD[2]); }
    return im;
  } },

  // 4. A runnel for the lees: flags either side, brick kerbs on edge, a bed of red-black sludge with a thread of wine in it
  { k: 'lees_runnel', title: 'Brick-kerbed runnel with lees, flags beside', kind: 'floor', paint() {
    const { im } = masonry([[8, [20, 24, 20], 0], [8, [26, 18, 20], 10], [8, [18, 22, 24], 4], [20, [64], 0], [10, [22, 20, 22], 7], [10, [16, 26, 22], 17]], ST, { base: 3, joint: 1, top: 1, east: 1, foot: 1, seed: 8, chip: 0.2, vary: (x, y, h) => (h < 0.25 ? -1 : h > 0.8 ? 1 : 0) });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if ((y < 24 || y >= 44) && pn(x, y, 14, 8) > 0.74) shift(im, x, y, -1);
    const k0 = 24;
    for (const [ky, flip] of [[k0, 0], [k0 + 16, 1]]) for (let x = 0; x < 64; x++) { const bi = Math.floor((x + (flip ? 4 : 0)) / 8), bx = (x + (flip ? 4 : 0)) % 8, hv = hash(bi, flip, 66); for (let j = 0; j < 4; j++) P(im, x, ky + j, bx === 7 ? ST[1] : j === 3 ? HL[2] : idx(HL, 4 + (j === 0 ? 1 : 0) + (hv < 0.25 ? -1 : hv > 0.8 ? 1 : 0) - (bx === 0 ? 0 : 0))); }
    for (let x = 0; x < 64; x++) { const w = Math.round(0.8 * Math.sin(x * 0.3)); for (let j = 0; j < 12; j++) { const y = 28 + j; let c = idx(CP, j < 2 ? 0 : j > 9 ? 0 : 0 + (pn(x + j * 5, j * 3, 19, 8) > 0.72 ? 1 : 0)); if (j === 0) c = DP[0]; if (j === 11) c = CP[1]; P(im, x, y, c); }
      const ty = 32 + w + (x % 23 < 9 ? 1 : 0); P(im, x, ty, CP[2]); if (x % 7 < 4) P(im, x, ty + 1, CP[1]); }
    for (const x of [8, 31, 52]) { rect(im, x, 30, 5, 1, ST[3]); rect(im, x + 1, 38, 4, 1, EA[4]); }     // crusted lees and a dry rim
    for (const [x, y] of [[14, 35], [43, 34]]) { glyph(im, x, y, '.xxx.|xxxxx|.xxx.', { x: CP[2] }); P(im, x + 3, y, CP[3]); }
    return im;
  } },

  // 5. End-grain paving: blocks of oak offcut stood on end in tar, each face showing its growth rings off-centre, split by a shake
  { k: 'end_grain', title: 'End-grain oak block paving', kind: 'floor', paint() {
    const { im, blocks } = masonry(coursePlan(8, 8, 8, 14, 77, 3), WD, { base: 3, joint: 0, top: 0, east: 0, foot: 0, west: 0, seed: 78 });
    for (const [x, y, w, h] of blocks) {
      const px = x + 2 + hash(x, y, 79) * (w - 5), py = y + 1.5 + hash(x, y, 80) * (h - 4), sp = 1.7 + hash(x, y, 81) * 0.7, hv = hash(x, y, 82), b = hv < 0.25 ? 3 : hv > 0.8 ? 5 : 4;
      for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const d = Math.hypot(x + i + 0.5 - px, y + j + 0.5 - py) / sp, ring = Math.floor(d) % 2 === 0; let t = b + (ring ? 0 : -2) + (d < 0.8 ? -1 : 0);
        if (j === 0 || i === w - 2) t += 0; if (j === h - 2 || i === 0) t -= 1; P(im, x + i, y + j, idx(WD, t)); }
      if (hash(x, y, 83) < 0.6) { const sx = hash(x, y, 84) < 0.5 ? 1 : -1; let cx = px, cy = py; for (let s = 0; s < 6; s++) { cx += sx * (s % 2 ? 1 : 0) + sx; cy += s % 3 === 0 ? 0 : -0 + (hash(s, x, 85) < 0.5 ? 0 : 0); if (cx > x && cx < x + w - 1 && cy > y && cy < y + h - 1) P(im, cx, cy, WD[0]); } }
    }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (Gt(im, x, y) === WD[0] && hash(x, y, 90) > 0.6 && (Gt(im, x + 1, y + 1) !== WD[0])) P(im, x, y, EA[1]);
    return im;
  } },

  // 6. Brick set on edge in basketweave, four to a square: the squares alternate lying and standing, and the casks that stood here left their rings
  { k: 'edge_brick', title: 'Brick on edge, basketweave, cask rings', kind: 'floor', paint() {
    const im = canvas(ST, 2);
    for (let cy = 0; cy < 4; cy++) for (let cx = 0; cx < 4; cx++) { const hor = (cx + cy) % 2 === 0; for (let k = 0; k < 4; k++) { const hv = hash(cx, cy * 4 + k, 91), v = hv < 0.2 ? -1 : hv > 0.86 ? 1 : 0, x0 = cx * 16 + (hor ? 0 : k * 4), y0 = cy * 16 + (hor ? k * 4 : 0), w = hor ? 15 : 3, h = hor ? 3 : 15;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 4 + v + (hor ? (j === 0 ? 1 : j === h - 1 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 ? -1 : 0)) + ((hor ? i === w - 1 : j === 0) ? 1 : 0); P(im, x0 + i, y0 + j, idx(HL, t)); } } }
    const ring = (cx, cy, r, s) => { for (let y = -r - 3; y <= r + 3; y++) for (let x = -r - 3; x <= r + 3; x++) { const d = Math.hypot(x + 0.5, y + 0.5); const an = Math.atan2(y + 0.5, x + 0.5), gap = Math.cos(an - s) > 0.82; if (d > r - 1 && d < r + 1.6 && !gap) shift(im, cx + x, cy + y, -2); else if (d >= r + 1.6 && d < r + 2.6 && Math.cos(an - s) < 0.3 && !gap) shift(im, cx + x, cy + y, -1); } };
    ring(18, 22, 11, 0.8); ring(47, 47, 11, 3.9); ring(54, 14, 6, 2.2);
    for (const [x, y, h] of [[12, 46, 6], [58, 36, 4]]) { rect(im, x, y, 2, h, EA[2]); P(im, x + 1, y, EA[3]); }
    return im;
  } },

  // 7. Boards of the cellar floor with a trapdoor let into them: leaf of vertical boards, two strap hinges, a ring in a dished plate, a lipped frame
  { k: 'trap_planks', title: 'Floor boards with a hatch and ring', kind: 'floor', paint() {
    const im = canvas(WD, 2);
    for (let c = 0; c < 8; c++) { const off = [0, 23, 41, 9, 52, 30, 14, 45][c]; for (let j = 0; j < 8; j++) for (let x = 0; x < 64; x++) { const bx = (x + off) % 64, seam = bx % 40 === 0, hv = hash(Math.floor((x + off) / 40), c, 33); let t = 3 + (hv < 0.3 ? -1 : hv > 0.78 ? 1 : 0); if (j === 0) t = 1; else if (j === 1) t += 1; else if (j === 7) t = 1; if (seam) t = 0; if (j > 1 && j < 7 && (j * 3 + c * 5 + Math.floor(hv * 9)) % 4 === 0 && hash(bx >> 3, c * 8 + j, 3) > 0.4) t -= 1; P(im, x, c * 8 + j, idx(WD, t)); }
      for (const nx of [0, 40]) { const x = (nx - off + 128) % 64; P(im, x + 2, c * 8 + 3, IR[2]); P(im, x + 3, c * 8 + 3, IR[1]); } }
    const X0 = 8, Y0 = 12, W = 48, H = 40;
    rect(im, X0 - 2, Y0 - 2, W + 4, H + 4, WD[0]);
    for (let i = 0; i < W + 4; i++) { P(im, X0 - 2 + i, Y0 - 2, WD[2]); P(im, X0 - 2 + i, Y0 - 1, WD[4]); }
    for (let j = 0; j < H + 4; j++) { P(im, X0 + W + 1, Y0 - 2 + j, WD[4]); P(im, X0 - 2, Y0 - 2 + j, WD[1]); }
    rect(im, X0, Y0, W, H, (i, j) => { const pl = Math.floor(i / 8), px = i % 8, hv = hash(pl, 4, 61); let t = 3 + (hv < 0.3 ? -1 : hv > 0.75 ? 1 : 0); if (px === 0) t = 1; else if (px === 7) t += 1; if (j === 0) t += 1; if (j >= H - 2) t -= 1; if (px > 1 && px < 6 && (i * 3 + j) % 11 === 0) t -= 1; return idx(WD, t); });
    rect(im, X0, Y0 + 8, W, 4, WD[2]); rect(im, X0, Y0 + 8, W, 1, WD[4]); rect(im, X0, Y0 + 11, W, 1, WD[0]); rect(im, X0, Y0 + 28, W, 4, WD[2]); rect(im, X0, Y0 + 28, W, 1, WD[4]); rect(im, X0, Y0 + 31, W, 1, WD[0]);
    for (const y of [Y0 + 9, Y0 + 29]) for (const x of [X0 + 6, X0 + 14, X0 + 22, X0 + 30, X0 + 38, X0 + 44]) { P(im, x, y, IR[4]); P(im, x + 1, y, IR[2]); }
    for (const sy of [Y0 + 4, Y0 + 34]) { rect(im, X0, sy, 22, 3, IR[2]); rect(im, X0, sy, 22, 1, IR[4]); rect(im, X0, sy + 2, 22, 1, IR[0]); rect(im, X0 + 19, sy - 1, 4, 5, IR[3]); P(im, X0 + 21, sy, IR[5]); P(im, X0 + 21, sy + 1, IR[2]); for (const rx of [4, 10, 15]) { P(im, X0 + rx, sy + 1, IR[5]); } }
    const rx = X0 + W - 9, ry = Y0 + 20;
    ball(im, rx + 0.5, ry + 0.5, 4.5, 4.5, IR, 2); rect(im, rx - 2, ry - 1, 5, 3, IR[0]);
    for (let a = 0; a < 16; a++) { const an = (a / 16) * Math.PI * 2; P(im, rx + 0.5 + Math.cos(an) * 6.2, ry + 0.5 + Math.sin(an) * 6.2 + 1, idx(IR, 2 + (Math.cos(an) * 0.5 - Math.sin(an) * 0.6 > 0.2 ? 2 : Math.cos(an) * 0.5 - Math.sin(an) * 0.6 < -0.4 ? -1 : 1))); }
    return im;
  } },

  // 8. Cask skids: two oak rails strapped in iron where the casks are rolled, over trodden sand, with sleepers, rope-worn grooves and a spill of lees
  { k: 'skid_rails', title: 'Cask skid rails over sand', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = pn(x, y, 15, 8), n2 = pn(x, y, 16, 16); im.d[y * 64 + x] = idx(GM, n > 0.7 ? 2 : n < 0.3 || n2 > 0.75 ? 0 : 1); }
    for (let k = 0; k < 14; k++) { const x = Math.floor(hash(k, 1, 17) * 60), y = Math.floor(hash(k, 2, 17) * 60); if (Gt(im, x, y)) rect(im, x, y, 4 + (k % 3), 1, GM[0]); }
    for (const [ry] of [[6], [38]]) {
      for (const sx of [10, 42]) { rect(im, sx, ry - 4, 8, 18, (i, j) => idx(WD, i === 0 ? 1 : i === 7 ? 3 : 2 - (j > 14 ? 1 : 0))); rect(im, sx, ry - 4, 8, 1, WD[4]); rect(im, sx + 7, ry - 4, 1, 18, WD[4]); }      // the sleepers
      rect(im, 0, ry, 64, 10, (i, j) => { const hv = hash(i >> 5, ry, 24), t = 3 + (hv > 0.5 ? 1 : 0); return idx(WD, j === 0 ? 5 : j === 1 ? t + 1 : j === 9 ? 0 : j === 8 ? 1 : j > 5 ? t - 1 : t); });
      for (let x = 0; x < 64; x++) if (x % 32 === 0) rect(im, x, ry, 1, 10, WD[0]);
      rect(im, 0, ry + 4, 64, 2, IR[2]); rect(im, 0, ry + 4, 64, 1, IR[4]); for (let x = 3; x < 64; x += 8) { P(im, x, ry + 4, IR[5]); P(im, x + 1, ry + 5, IR[1]); }
      for (let x = 0; x < 64; x++) if (hash(x >> 1, ry, 4) > 0.85) P(im, x, ry + 2, WD[2]);
    }
    for (const [x, y] of [[26, 22], [30, 26], [20, 28], [48, 56], [52, 53], [4, 30], [58, 24]]) { glyph(im, x, y, '.xx.|xxxx|xxx.', { x: CP[1] }); P(im, x + 2, y, CP[2]); }
    for (let x = 0; x < 64; x += 2) if ((x * 7) % 5 < 2) P(im, x, 26 + ((x * 3) % 4), GM[0]);
    return im;
  } },
];
