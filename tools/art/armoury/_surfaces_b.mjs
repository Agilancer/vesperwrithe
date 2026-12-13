// Surfaces, part B: eight floors.
import { Img, idx, hash, E, Z, HP, ST, HL, WD, IR, EA, CP, GD, SL, BN, RU, DP, FL, Tex, courses, bond, coursedP, cells, weather, paint, vary3, M, P, Gt, rect, canvas, box, streaks, rv, blob, glyph, td } from './_surfaces_kit.mjs';

const rowsOf = (rows, fn) => { let y0 = 0; for (const [h, ws, off] of rows) { let x0 = off || 0; for (const w of ws) { fn(x0, y0, w, h); x0 += w; } y0 += h; } };
const crack = (im, x, y, pts, R, b) => { let cx = x, cy = y; for (const [dx, dy] of pts) { for (let s = 0; s < Math.max(Math.abs(dx), Math.abs(dy)); s++) { cx += Math.sign(dx); cy += Math.sign(dy); P(im, cx, cy, idx(R, b)); } } };

export const FLOORS = [
  { k: 'flagstones', title: 'Worn flagstones', kind: 'floor', paint() {
    const rows = [[21, [26, 38], 5], [22, [19, 24, 21], 30], [21, [40, 24], 12]];
    const t = weather(courses(new Tex(64, 64), rows), 14, 0.45);
    const im = paint(t, ST, { base: 3, joint: 0, top: 2, east: 1, foot: 0, vary: vary3(15, 0.25, 0.8) });
    crack(im, 14, 6, [[3, 2], [2, 4], [-1, 3], [3, 3]], ST, 1); crack(im, 50, 30, [[-2, 3], [-3, 2], [1, 4], [-2, 3]], ST, 1);
    return im;
  } },

  { k: 'herringbone_brick', title: 'Herringbone brick', kind: 'floor', paint() {
    const t = new Tex(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const cx = x >> 2, cy = y >> 2, d = (((cx - cy) % 4) + 4) % 4; let ox, oy, w, h;
      if (d === 0) { ox = cx; oy = cy; w = 8; h = 4; } else if (d === 1) { ox = cx - 1; oy = cy; w = 8; h = 4; } else if (d === 3) { ox = cx; oy = cy; w = 4; h = 8; } else { ox = cx; oy = cy - 1; w = 4; h = 8; }
      const lx = M(x - ox * 4), ly = M(y - oy * 4), id = (((ox % 16) + 16) % 16) * 16 + (((oy % 16) + 16) % 16) + 1;
      t.set(x, y, lx === w - 1 || ly === h - 1 ? -1 : id);
    }
    return paint(weather(t, 3, 0.2), EA, { base: 4, joint: 1, top: 1, east: 1, foot: 0, vary: vary3(61, 0.3, 0.7) });
  } },

  { k: 'drill_yard', title: 'Drill-yard sand and cobble', kind: 'floor', paint() {
    const t = cells(new Tex(64, 64), 5, 6, { seed: 23, gap: 0.9, jit: 0.9, k: 1 });
    const keep = new Set(); for (let id = 0; id < t.n; id++) if (hash(id, 3, 8) < 0.3) keep.add(id);
    const im = paint(t, ST, { base: 3, joint: 1, top: 1, east: 1, foot: 1, vary: vary3(9, 0.3, 0.7) });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const id = t.get(x, y);
      if (id >= 0 && keep.has(id)) { const edge = t.get(x - 1, y) !== id || t.get(x, y + 1) !== id; if (edge && !((x + y) % 3)) P(im, x, y, ST[2]); continue; }
      // sand: two tones in drifted clusters
      const n = Math.sin(((x + 2 * y) / 64) * 6.283 + 0.4) + Math.sin(((3 * x - y) / 64) * 6.283 + 1.1) * 0.9 + Math.sin(((x - 3 * y) / 64) * 6.283) * 0.5;
      { const nb = [[-1, 0], [0, 1]].some(([a, b]) => { const q = t.get(x + a, y + b); return q >= 0 && keep.has(q) && q !== id; }) ; P(im, x, y, nb ? ST[0] : EA[n > 1.2 ? 5 : n < -1.1 ? 3 : 4]); }
    }
    // boot-scuffs and a rake's furrows
    for (const [x, y, l] of [[6, 5, 12], [37, 17, 10], [47, 33, 14], [3, 49, 9], [26, 59, 11], [18, 38, 8]]) for (let s = 0; s < l; s++) { if (Gt(im, x + s, y) === EA[4] || Gt(im, x + s, y) === EA[3] || Gt(im, x + s, y) === EA[5]) { P(im, x + s, y, EA[2]); P(im, x + s, y + 1, EA[5]); } }
    for (const [x, y] of [[21, 31], [53, 3], [9, 27], [41, 58]]) { blob(im, x, y, 'xxx|xxxx|.xx', EA[3]); blob(im, x + 1, y, 'xx', EA[5]); }
    return im;
  } },

  { k: 'iron_deck', title: 'Riveted iron deck plate', kind: 'floor', paint() {
    const rows = [[32, [32, 32], 0], [32, [32, 32], 16]];
    const t = courses(new Tex(64, 64), rows);
    const im = paint(t, IR, { base: 3, joint: 0, top: 1, east: 1, foot: 1, vary: vary3(81, 0.3, 0.7) });
    rowsOf(rows, (x0, y0, w, h) => {
      for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const lx = x0 + 5 + i * 8, ly = y0 + 5 + j * 8, hz = (i + j) % 2 === 0; if (hz) { rect(im, lx, ly, 4, 1, IR[5]); rect(im, lx, ly + 1, 4, 1, IR[1]); } else { rect(im, lx + 1, ly - 1, 1, 4, IR[1]); rect(im, lx + 2, ly - 1, 1, 4, IR[5]); } }
      rv(im, x0 + 1, y0 + 1, IR, { shadow: false }); rv(im, x0 + w - 4, y0 + 1, IR, { shadow: false }); rv(im, x0 + 1, y0 + h - 4, IR, { shadow: false }); rv(im, x0 + w - 4, y0 + h - 4, IR, { shadow: false });
    });
    return im;
  } },

  { k: 'slate_checker', title: 'Slate checker, grey and black', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
      const light = (tx + ty) % 2 === 0, R = light ? ST : IR, b = light ? 4 : 2, x0 = tx * 16, y0 = ty * 16;
      box(im, x0, y0, 16, 16, R, b, { hi: 1, lo: 0, e: 0, w: 0, t: (i, j) => (i === 15 || j === 15 ? -b : 0) });
      rect(im, x0, y0 + 1, 1, 14, idx(R, b + 1)); rect(im, x0 + 15, y0, 1, 16, R[0]); rect(im, x0, y0 + 15, 16, 1, R[0]);
      rect(im, x0 + 1, y0, 14, 1, idx(R, b + 2)); rect(im, x0 + 1, y0 + 1, 1, 13, idx(R, b));
    }
    return im;
  } },

  { k: 'plank_floor', title: 'Basket-weave boarding', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
      const horiz = (tx + ty) % 2 === 0, x0 = tx * 16, y0 = ty * 16;
      for (let k = 0; k < 4; k++) {
        const b = 3 + (hash(tx * 4 + k, ty, 51) < 0.3 ? -1 : hash(tx * 4 + k, ty, 52) > 0.75 ? 1 : 0);
        if (horiz) { box(im, x0, y0 + k * 4, 16, 4, WD, b, { hi: 1, lo: 1 }); P(im, x0 + 2, y0 + k * 4 + 1, IR[4]); P(im, x0 + 13, y0 + k * 4 + 1, IR[4]); streaks(im, x0 + 3, y0 + k * 4 + 1, 9, 2, WD, b, tx * 17 + ty * 5 + k, 1, { len: [4, 7] }); }
        else { box(im, x0 + k * 4, y0, 4, 16, WD, b, { hi: 1, lo: 1, e: 1, w: 1 }); P(im, x0 + k * 4 + 1, y0 + 2, IR[4]); P(im, x0 + k * 4 + 1, y0 + 13, IR[4]); streaks(im, x0 + k * 4 + 1, y0 + 3, 2, 9, WD, b, tx * 11 + ty * 7 + k, 1, { v: true, len: [4, 7] }); }
      }
    }
    return im;
  } },

  { k: 'forge_floor', title: 'Forge floor, cracked and glowing', kind: 'floor', paint() {
    const rows = [[22, [30, 34], 10], [21, [22, 20, 22], 44], [21, [38, 26], 26]];
    const t = courses(new Tex(64, 64), rows);
    const im = paint(t, EA, { base: 4, joint: 1, top: 1, east: 0, foot: 0, vary: vary3(97, 0.25, 0.8) });
    // cracks wander: a heading that drifts, runs of 2 to 5 steps, one branch; heat in them in three hard bands
    const crackE = (seed, x, y, heading, steps, branchAt) => {
      const path = []; let cx = x, cy = y, hd = heading; const dirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
      for (let n = 0; n < steps; ) { const run = 4 + Math.floor(hash(n, seed, 3) * 6); const [dx, dy] = dirs[((hd % 8) + 8) % 8]; for (let r = 0; r < run && n < steps; r++, n++) { cx += dx; cy += dy; path.push([cx, cy]); }
        hd = heading + (hash(n, seed, 4) < 0.5 ? -1 : hash(n, seed, 5) < 0.5 ? 0 : 1); }
      for (const [a, b] of path) { P(im, a - 1, b, FL[0]); P(im, a + 1, b, FL[0]); P(im, a, b - 1, FL[0]); P(im, a, b + 1, FL[0]); }
      path.forEach(([a, b], i) => { P(im, a, b, FL[2]); if (i % 9 > 2 && i % 9 < 7 && i > 3) P(im, a, b, FL[3]); });
      return path; };
    const main = crackE(1, 4, 8, 1, 46);
    crackE(2, main[18][0], main[18][1], 3, 20);
    crackE(3, 58, 52, 5, 30);
    crackE(4, 22, 40, 0, 11);
    return im;
  } },

  { k: 'ember_grating', title: 'Iron grating over embers', kind: 'floor', paint() {
    const im = canvas(EA, 1);
    // three coherent embers in every bay: dark red rim, orange body, a yellow heart on the hottest
    for (let by = 0; by < 4; by++) for (let bx = 0; bx < 4; bx++) {
      const x0 = bx * 16 + 10, y0 = by * 16 + 9;
      for (let e = 0; e < 3; e++) {
        const cx = x0 + 2 + [0, 5, 2][e] + Math.floor(hash(bx, by, 20 + e) * 2), cy = y0 + 2 + [1, 3, 6][e] + Math.floor(hash(bx, by, 30 + e) * 2), rx = [3.4, 3, 3.6][e], ry = [2.4, 2.2, 2.4][e];
        for (let y = -3; y <= 3; y++) for (let x = -4; x <= 4; x++) { const r = Math.hypot(x / rx, y / ry); if (r > 1) continue; P(im, cx + x, cy + y, r < 0.4 && hash(bx, by, 40 + e) < 0.5 ? FL[3] : r < 0.72 ? FL[2] : FL[0]); }
      }
    }
    for (let y0 = 3; y0 < 64; y0 += 16) { rect(im, 0, y0, 64, 6, (i, j) => (j === 0 ? IR[4] : j === 1 ? IR[3] : j === 5 ? IR[0] : IR[2])); }
    for (let x0 = 5; x0 < 64; x0 += 16) { rect(im, x0, 0, 5, 64, (i, j) => (i === 4 ? IR[1] : i === 3 ? IR[5] : i === 0 ? IR[2] : IR[4])); }
    for (let x0 = 5; x0 < 64; x0 += 16) for (let y0 = 3; y0 < 64; y0 += 16) { rect(im, x0, y0, 5, 6, (i, j) => (j === 0 ? IR[5] : i === 4 ? IR[1] : i === 3 ? IR[4] : j === 5 ? IR[1] : IR[3])); rv(im, x0 + 1, y0 + 1, IR, { shadow: false }); }
    return im;
  } },
];
