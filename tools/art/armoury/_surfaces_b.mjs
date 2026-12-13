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

  { k: 'drill_yard', title: 'Drill-yard cobbles in sand', kind: 'floor', paint() {
    // cobbles of three sizes and three stones set in packed sand: a few have been prised out, the ruts and boot-scuffs lie where men marched
    const t = cells(new Tex(64, 64), 6, 5, { seed: 23, gap: 1.25, jit: 0.95, k: 1.15 });
    const drop = new Set(); for (let id = 0; id < t.n; id++) if (hash(id, 3, 8) < 0.08) drop.add(id);
    const stone = (id) => (hash(id, 5, 9) > 0.8 ? HL : ST), lean = (id) => (hash(id, 6, 9) < 0.3 ? -1 : hash(id, 7, 9) > 0.75 ? 1 : 0);
    const im = paint(t, ST, { base: 3, joint: 1, top: 1, east: 1, foot: 1, vary: (id) => lean(id), ramp: (id) => stone(id) });
    const isSand = (x, y) => { const q = t.get(x, y); return q < 0 || drop.has(q); };
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      if (!isSand(x, y)) continue;
      const n = Math.sin(((x + 2 * y) / 64) * 6.283 + 0.4) + Math.sin(((3 * x - y) / 64) * 6.283 + 1.1) * 0.9 + Math.sin(((x - 3 * y) / 64) * 6.283) * 0.5;
      const sh = !isSand(x + 1, y) || !isSand(x + 1, y - 1) || !isSand(x, y - 1);
      P(im, x, y, sh ? EA[2] : EA[n > 1.2 ? 5 : n < -1.1 ? 3 : 4]);
    }
    // boot-scuffs and a rake's furrows in the open sand
    for (const [x, y, l] of [[6, 5, 9], [37, 17, 8], [47, 33, 10], [3, 49, 7], [26, 59, 9], [18, 38, 6]]) for (let s = 0; s < l; s++) if (isSand(x + s, y) && isSand(x + s, y + 1)) { P(im, x + s, y, EA[2]); P(im, x + s, y + 1, EA[5]); }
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

  { k: 'slate_checker', title: 'Slate checker, grey and black, worn', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
      const light = (tx + ty) % 2 === 0, R = light ? ST : IR, drift = hash(tx, ty, 61) < 0.25 ? -1 : hash(tx, ty, 62) > 0.78 ? 1 : 0, b = (light ? 4 : 2) + drift, x0 = tx * 16, y0 = ty * 16;
      box(im, x0, y0, 16, 16, R, b, { hi: 1, lo: 0, e: 0, w: 0, t: (i, j) => (i === 15 || j === 15 ? -b : 0) });
      rect(im, x0, y0 + 1, 1, 14, idx(R, b + 1)); rect(im, x0 + 15, y0, 1, 16, R[0]); rect(im, x0, y0 + 15, 16, 1, R[0]);
      rect(im, x0 + 1, y0, 14, 1, idx(R, b + 2)); rect(im, x0 + 1, y0 + 1, 1, 13, idx(R, b));
      // wear: a scuffed patch where feet cross, a bitten corner, a chip on an edge
      if (hash(tx, ty, 63) < 0.6) { const sx = x0 + 2 + Math.floor(hash(tx, ty, 64) * 8), sy = y0 + 3 + Math.floor(hash(tx, ty, 65) * 8), v = Math.floor(hash(tx, ty, 68) * 3); blob(im, sx, sy, ['xxxx|.xxxxx|..xxx', 'xx|xxxx|xxxxx|.xxx', 'xxxxx|xxxxxx|.xxx'][v], idx(R, b + 1)); blob(im, sx + 1, sy + 1, v === 1 ? 'x|xx' : 'xx', idx(R, b + 2)); }
      if (hash(tx, ty, 66) < 0.3) { const right = hash(tx, ty, 67) < 0.5; rect(im, right ? x0 + 12 : x0 + 1, y0 + 1, 3, 2, idx(R, b - 1)); P(im, right ? x0 + 13 : x0 + 2, y0 + 3, idx(R, b - 1)); }
    }
    // hairline cracks across a few tiles
    const crack = (x, y, pts, c) => { let cx = x, cy = y; for (const [dx, dy] of pts) for (let s = 0; s < Math.max(Math.abs(dx), Math.abs(dy)); s++) { cx += Math.sign(dx); cy += Math.sign(dy); P(im, cx, cy, c); } };
    crack(21, 3, [[0, 3], [1, 3], [0, 4], [-1, 2]], ST[0]); crack(51, 36, [[0, 4], [-1, 3], [0, 3]], ST[1]); crack(8, 38, [[1, 2], [0, 4], [1, 3]], IR[0]);
    return im;
  } },

  { k: 'plank_floor', title: 'Oak floorboards, nailed', kind: 'floor', paint() {
    // eight boards deep, each a different length: butt joints fall at a different place in every row, nails sit at the joints and the grain runs along the boards
    const rows = [[8, [26, 38], 5], [8, [40, 24], 30], [8, [18, 30, 16], 12], [8, [34, 30], 50], [8, [22, 42], 8], [8, [30, 12, 22], 36], [8, [44, 20], 20], [8, [16, 28, 20], 2]];
    const t = courses(new Tex(64, 64), rows, { jy: 0 });
    const im = paint(t, WD, { base: 3, joint: 0, top: 1, east: 0, foot: 1, vary: vary3(55, 0.3, 0.7) });
    rowsOf(rows, (x0, y0, w, h) => { streaks(im, x0 + 2, y0 + 1, w - 4, 6, WD, 3 + (hash(x0, y0, 56) < 0.3 ? -1 : hash(x0, y0, 57) > 0.7 ? 1 : 0), 200 + x0 + y0 * 3, 2 + (w > 26 ? 1 : 0), { len: [6, 16], dt: [-1, 1] });
      for (const nx of [x0 + 2, x0 + w - 3]) { P(im, nx, y0 + 2, IR[4]); P(im, nx, y0 + 5, IR[3]); } });
    return im;
  } },

  { k: 'forge_floor', title: 'Forge floor, soot-black and cracked', kind: 'floor', paint() {
    const rows = [[22, [30, 34], 10], [21, [22, 20, 22], 44], [21, [38, 26], 26]];
    const t = courses(new Tex(64, 64), rows);
    const im = paint(t, EA, { base: 3, joint: 0, top: 1, east: 0, foot: 0, vary: vary3(97, 0.25, 0.8) });
    // scorch and ash first: soot-black clusters, a pale drift of ash, a stain of rust
    for (const [x, y, s] of [[8, 30, 'xxxx|xxxxx|.xxxx|..xx'], [41, 6, 'xxx|xxxx|xxxx|.xx'], [28, 54, 'xxxxx|.xxxx|..xx']]) blob(im, x, y, s, EA[1]);
    for (const [x, y] of [[48, 24], [14, 12], [58, 48]]) { blob(im, x, y, 'xxx|xxxx|.xx', EA[5]); blob(im, x + 1, y, 'xx', EA[4]); }
    blob(im, 36, 40, 'xx|xxx|xx', RU[0]);
    // five cracks, no two alike (a long wandering one with a branch, a forked one, two short ones, a hairline); only a dull red shows in them, and a spark of orange in one
    const crackE = (seed, x, y, heading, steps) => {
      const path = []; let cx = x, cy = y, hd = heading; const dirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
      for (let n = 0; n < steps; ) { const run = 3 + Math.floor(hash(n, seed, 3) * 5); const [dx, dy] = dirs[((hd % 8) + 8) % 8]; for (let r = 0; r < run && n < steps; r++, n++) { cx += dx; cy += dy; path.push([cx, cy]); }
        hd = heading + (hash(n, seed, 4) < 0.5 ? -1 : hash(n, seed, 5) < 0.5 ? 0 : 1); }
      for (const [a, b] of path) { P(im, a - 1, b + 1, EA[0]); P(im, a + 1, b - 1, EA[4]); }
      path.forEach(([a, b], i) => { P(im, a, b, EA[0]); });
      return path; };
    const heat = (path, from, len, c) => { for (let i = from; i < Math.min(path.length, from + len); i++) P(im, path[i][0], path[i][1], c); };
    const c1 = crackE(1, 4, 8, 1, 30); heat(c1, 8, 5, FL[0]); heat(c1, 22, 3, FL[0]); heat(c1, 10, 2, FL[1]);
    const c2 = crackE(2, c1[14][0], c1[14][1], 3, 14); heat(c2, 4, 4, FL[0]);
    const c3 = crackE(3, 56, 50, 5, 18); heat(c3, 6, 3, FL[0]);
    crackE(4, 24, 40, 0, 8); const c5 = crackE(5, 44, 12, 2, 11); heat(c5, 3, 3, FL[0]);
    return im;
  } },

  { k: 'ember_grating', title: 'Iron grating over embers', kind: 'floor', paint() {
    const im = canvas(EA, 0);
    // every bay is its own: dull coals, grey ash, a few live embers (dim orange, a yellow-orange spot in two bays only), a clinker
    for (let by = 0; by < 4; by++) for (let bx = 0; bx < 4; bx++) {
      const x0 = bx * 16 + 9, y0 = by * 16 + 8, kind = Math.floor(hash(bx, by, 20) * 5), jx = (n) => Math.floor(hash(bx, by, 30 + n) * 3), jy = (n) => Math.floor(hash(bx, by, 40 + n) * 3);
      const lump = (x, y, rows, rim, body, core) => { blob(im, x, y, rows, rim); blob(im, x + 1, y + 1, rows.split('|').slice(1).map((r) => r.slice(1, -1)).join('|'), body); if (core) blob(im, x + 2, y + 1, 'xx', core); };
      if (kind === 0) { lump(x0 + jx(0), y0 + jy(0), 'xxxxx|xxxxxx|.xxxxx|..xxx', FL[0], FL[1]); lump(x0 + 5 + jx(1), y0 + 4 + jy(1), 'xxxx|xxxxx|.xxx', FL[0], FL[1], hash(bx, by, 9) < 0.3 ? FL[2] : null); }
      if (kind === 1) { blob(im, x0 + jx(0), y0 + jy(0), 'xxxxx|xxxxxx|xxxxxx|.xxxx', EA[3]); blob(im, x0 + 1 + jx(0), y0 + jy(0), 'xxx', EA[5]); blob(im, x0 + 6 + jx(1), y0 + 5 + jy(1), 'xxx|xxxx|.xx', EA[2]); }
      if (kind === 2) { lump(x0 + jx(0), y0 + 1 + jy(0), 'xxxxxx|xxxxxxx|.xxxxx', FL[0], EA[3]); blob(im, x0 + 2 + jx(1), y0 + 2 + jy(1), 'xxxx', FL[0]); blob(im, x0 + 5 + jx(2), y0 + 6, 'xxx|xxx', EA[4]); }
      if (kind === 3) { lump(x0 + jx(0), y0 + jy(0), 'xxxx|xxxxx|xxxxx|.xxx', FL[0], FL[1], hash(bx, by, 11) < 0.35 ? FL[2] : null); blob(im, x0 + 6 + jx(1), y0 + 5 + jy(1), 'xxx|xxxx', EA[3]); blob(im, x0 + 7 + jx(1), y0 + 6 + jy(1), 'xx', FL[0]); }
      if (kind === 4) { blob(im, x0 + 1 + jx(0), y0 + jy(0), 'xxxxxx|xxxxxxx|xxxxxx|.xxx', EA[2]); blob(im, x0 + 2 + jx(0), y0 + 1 + jy(0), 'xxxx|xxx', EA[4]); blob(im, x0 + 7 + jx(1), y0 + 6, 'xx', FL[0]); }
    }
    for (let y0 = 3; y0 < 64; y0 += 16) { rect(im, 0, y0, 64, 6, (i, j) => (j === 0 ? IR[4] : j === 1 ? IR[3] : j === 5 ? IR[0] : IR[2])); }
    for (let x0 = 5; x0 < 64; x0 += 16) { rect(im, x0, 0, 5, 64, (i, j) => (i === 4 ? IR[1] : i === 3 ? IR[5] : i === 0 ? IR[2] : IR[4])); }
    for (let x0 = 5; x0 < 64; x0 += 16) for (let y0 = 3; y0 < 64; y0 += 16) { rect(im, x0, y0, 5, 6, (i, j) => (j === 0 ? IR[5] : i === 4 ? IR[1] : i === 3 ? IR[4] : j === 5 ? IR[1] : IR[3])); rv(im, x0 + 1, y0 + 1, IR, { shadow: false }); }
    return im;
  } },
];
