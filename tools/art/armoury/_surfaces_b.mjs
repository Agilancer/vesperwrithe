// Surfaces, part B: eight floors.
import { Img, idx, hash, E, Z, HP, ST, HL, WD, IR, EA, CP, GD, SL, BN, RU, DP, FL, Tex, courses, bond, coursedP, cells, weather, paint, vary3, M, P, Gt, rect, canvas, box, streaks, rv, blob, glyph, td } from './_surfaces_kit.mjs';

const rowsOf = (rows, fn) => { let y0 = 0; for (const [h, ws, off] of rows) { let x0 = off || 0; for (const w of ws) { fn(x0, y0, w, h); x0 += w; } y0 += h; } };
const crack = (im, x, y, pts, R, b) => { let cx = x, cy = y; for (const [dx, dy] of pts) { for (let s = 0; s < Math.max(Math.abs(dx), Math.abs(dy)); s++) { cx += Math.sign(dx); cy += Math.sign(dy); P(im, cx, cy, idx(R, b)); } } };

export const FLOORS = [
  { k: 'flagstones', title: 'Worn flagstones', kind: 'floor', paint() {
    const rows = [[21, [26, 38], 5], [22, [19, 24, 21], 30], [21, [40, 24], 12]];
    const t = weather(courses(new Tex(64, 64), rows), 14, 0.45);
    const im = paint(t, ST, { base: 3, joint: 0, top: 1, east: 0, foot: 0, vary: vary3(15, 0.25, 0.8) });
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
    return paint(weather(t, 3, 0.2), HL, { base: 3, joint: 1, top: 1, east: 1, foot: 0, vary: vary3(61, 0.3, 0.7) });
  } },

  { k: 'drill_yard', title: 'Drill-yard sand and cobble', kind: 'floor', paint() {
    const t = cells(new Tex(64, 64), 5, 5, { seed: 8, gap: 0.9, jit: 0.8, k: 1 });
    const keep = new Set(); for (let id = 0; id < t.n; id++) if (hash(id, 3, 8) < 0.42) keep.add(id);
    const im = paint(t, ST, { base: 3, joint: 1, top: 1, east: 1, foot: 1, vary: vary3(9, 0.3, 0.7) });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const id = t.get(x, y);
      if (id >= 0 && keep.has(id)) { const edge = t.get(x - 1, y) !== id || t.get(x, y + 1) !== id; if (edge && !((x + y) % 3)) P(im, x, y, ST[2]); continue; }
      // sand: two tones in drifted clusters
      const n = Math.sin((x / 64) * 6.283 * 2 + Math.sin((y / 64) * 6.283 * 3)) + Math.sin((y / 64) * 6.283 * 2 + 1.7) * 0.8;
      { const nb = [[-1, 0], [0, 1]].some(([a, b]) => { const q = t.get(x + a, y + b); return q >= 0 && keep.has(q) && q !== id; }) ; P(im, x, y, nb ? ST[0] : EA[n > 1.3 ? 5 : n < -1.2 ? 3 : 4]); }
    }
    // boot-scuffs and a rake's furrows
    for (const [x, y, l] of [[6, 6, 12], [30, 14, 10], [44, 36, 14], [10, 46, 9], [34, 56, 11]]) for (let s = 0; s < l; s++) { if (Gt(im, x + s, y) === EA[4] || Gt(im, x + s, y) === EA[3] || Gt(im, x + s, y) === EA[5]) { P(im, x + s, y, EA[2]); P(im, x + s, y + 1, EA[5]); } }
    for (const [x, y] of [[20, 30], [52, 8], [4, 24]]) { blob(im, x, y, 'xxx|xxxx|.xx', EA[3]); blob(im, x + 1, y, 'xx', EA[5]); }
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

  { k: 'marble_checker', title: 'Checker marble worn by boots', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
      const light = (tx + ty) % 2 === 0, R = light ? BN : ST, b = light ? 2 : 3;
      box(im, tx * 16, ty * 16, 16, 16, R, b, { hi: 1, lo: 1, e: 0, w: 0, t: (i, j) => (i === 0 || j === 15 ? -1 : 0) });
      for (let j = 0; j < 16; j++) P(im, tx * 16 + 15, ty * 16 + j, ST[0]); for (let i = 0; i < 16; i++) P(im, tx * 16 + i, ty * 16 + 15, ST[0]);
      // a vein, drawn as a short stepped line
      const vx = tx * 16 + 2 + Math.floor(hash(tx, ty, 1) * 6), vy = ty * 16 + 3 + Math.floor(hash(tx, ty, 2) * 6); for (let s = 0; s < 7; s++) { P(im, vx + s, vy + (s >> 1), idx(R, b - 1)); P(im, vx + s, vy + (s >> 1) + 1, idx(R, b + (light ? 1 : 1))); }
      // scuffs of boots: short flat runs a step darker
      for (let n = 0; n < 1; n++) if (hash(tx, ty, 5 + n) < 0.5) { const sx = tx * 16 + 2 + Math.floor(hash(tx, ty, 8 + n) * 5), sy = ty * 16 + 3 + Math.floor(hash(tx, ty, 11 + n) * 9), L = 6 + Math.floor(hash(tx, ty, 14 + n) * 4); for (let s2 = 0; s2 < L; s2++) { P(im, sx + s2, sy, idx(R, b - 1)); if (s2 > 1 && s2 < L - 2) P(im, sx + s2, sy + 1, idx(R, b - 1)); } }
    }
    return im;
  } },

  { k: 'plank_floor', title: 'Planked boards, nailed', kind: 'floor', paint() {
    const rows = [[11, [34, 30], 6], [10, [22, 42], 40], [11, [48, 16], 20], [10, [30, 34], 3], [11, [18, 46], 51], [11, [40, 24], 14]];
    const t = courses(new Tex(64, 64), rows);
    const im = paint(t, WD, { base: 3, joint: 0, top: 1, east: 0, foot: 0, vary: vary3(91, 0.25, 0.7) });
    rowsOf(rows, (x0, y0, w, h) => {
      streaks(im, x0 + 1, y0 + 1, w - 3, h - 3, WD, 3, Math.floor(hash(x0, y0, 4) * 999), 3, { len: [5, 12] });
      for (const nx of [x0 + 2, x0 + w - 5]) { P(im, nx, y0 + 3, IR[3]); P(im, nx + 1, y0 + 3, IR[4]); P(im, nx, y0 + h - 5, IR[3]); P(im, nx + 1, y0 + h - 5, IR[4]); }
      if (hash(x0, y0, 9) < 0.5) { const wx = x0 + 8 + Math.floor(hash(x0, y0, 10) * (w - 20)); rect(im, wx, y0 + 4, 9, 3, WD[4]); rect(im, wx + 1, y0 + 5, 5, 1, WD[5]); }
    });
    return im;
  } },

  { k: 'forge_floor', title: 'Forge floor, scorch and cinders', kind: 'floor', paint() {
    const rows = [[22, [30, 34], 10], [21, [22, 20, 22], 44], [21, [38, 26], 26]];
    const t = courses(new Tex(64, 64), rows);
    const sc = [[18, 20, 14, 9], [30, 26, 12, 8], [54, 52, 13, 10]];
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) for (const [cx, cy, rx, ry] of sc) { const r = Math.hypot(td(x, cx) / rx, td(y, cy) / ry); if (r < 1) t.add(x, y, -1); }
    const im = paint(t, EA, { base: 4, joint: 1, top: 1, east: 0, foot: 0, vary: vary3(97, 0.25, 0.8) });
    // hot joints inside the scorch
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (t.get(x, y) < 0 && sc.some(([cx, cy, rx, ry]) => Math.hypot(td(x, cx) / rx, td(y, cy) / ry) < 0.55) && hash(x >> 2, y >> 2, 4) < 0.5) P(im, x, y, FL[0]);
    for (const [x, y, rws] of [[12, 22, 'xxx|xxxx|.xx'], [27, 27, 'xx|xx'], [50, 52, 'xxx|.xx'], [38, 8, 'xx|xx'], [58, 36, 'xx|xx']]) { blob(im, x, y, rws, FL[0]); blob(im, x, y, rws.replace(/\|.*/, ''), FL[1]); P(im, x + 1, y, FL[2]); }
    for (const [x, y] of [[6, 40], [38, 12], [58, 20]]) { rect(im, x, y, 3, 2, IR[2]); rect(im, x + 1, y, 2, 1, IR[4]); }
    crack(im, 34, 36, [[2, 2], [-1, 3], [3, 2]], EA, 0);
    return im;
  } },

  { k: 'ember_grating', title: 'Iron grating over embers', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = Math.sin((x / 64) * 6.283 * 3 + 0.5) + Math.sin((y / 64) * 6.283 * 2) * 1.2 + Math.sin(((x + y) / 64) * 6.283 * 3); P(im, x, y, n > 1.7 ? FL[1] : n > 0.8 ? FL[0] : n < -0.5 ? EA[1] : EA[2]); }
    for (const [x, y, r] of [[10, 12, 'xx|xx'], [36, 4, 'xxx|.xx'], [54, 40, 'xx|xx'], [24, 52, 'xxx|xxx']]) { blob(im, x, y, r, FL[1]); blob(im, x, y, r.replace(/\|.*/, ''), FL[2]); };
    // cross bars (lower), then the bearing bars over them
    for (let y0 = 3; y0 < 64; y0 += 16) { rect(im, 0, y0, 64, 6, (i, j) => (j === 0 ? IR[4] : j === 1 ? IR[3] : j === 5 ? IR[0] : IR[2])); }
    for (let x0 = 5; x0 < 64; x0 += 16) { rect(im, x0, 0, 5, 64, (i, j) => (i === 4 ? IR[1] : i === 3 ? IR[5] : i === 0 ? IR[2] : IR[4])); for (let y = 6; y < 64; y += 16) { rect(im, x0 - 1, y - 1, 7, 1, IR[0]); } }
    for (let x0 = 5; x0 < 64; x0 += 16) for (let y0 = 3; y0 < 64; y0 += 16) { rect(im, x0, y0, 5, 6, (i, j) => (j === 0 ? IR[5] : i === 4 ? IR[1] : i === 3 ? IR[4] : j === 5 ? IR[1] : IR[3])); rv(im, x0 + 1, y0 + 1, IR, { shadow: false }); }
    return im;
  } },
];
