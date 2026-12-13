// Surfaces, part A: ten walls.
import { Img, idx, hash, E, HP, ST, HL, WD, IR, EA, CP, GD, SL, LE, RU, DP, FL, Tex, courses, bond, coursedP, cells, weather, paint, vary3, M, P, Gt, rect, canvas, box, streaks, rv, blob, glyph } from './_surfaces_kit.mjs';

const rowsOf = (rows, fn) => { let y0 = 0; for (const [h, ws, off] of rows) { let x0 = off || 0; for (const w of ws) { fn(x0, y0, w, h); x0 += w; } y0 += h; } };

export const WALLS = [
  { k: 'ashlar_blue', title: 'Blue-grey ashlar, chipped', kind: 'wall', paint() {
    const rows = [[14, [20, 30, 14], 6], [18, [26, 38], 20], [15, [14, 22, 28], 2], [17, [34, 30], 40]];
    const t = weather(courses(new Tex(64, 64), rows), 42, 0.3);
    const im = paint(t, ST, { base: 3, joint: 1, top: 1, east: 0, foot: 1, vary: vary3(7, 0.3, 0.8) });
    // chipped arrises: a corner bitten out of some blocks
    rowsOf(rows, (x0, y0, w, h) => { const k = hash(x0, y0, 71); if (k < 0.55) { const right = k < 0.28, cx = right ? x0 + w - 5 : x0, cy = y0;
      rect(im, cx, cy, 4, 1, ST[1]); rect(im, cx + (right ? 1 : 0), cy + 1, 3, 1, ST[2]); rect(im, cx + (right ? 2 : 0), cy + 2, 2, 1, ST[4]); } });
    return im;
  } },

  { k: 'masons_marks', title: 'Dressed blocks with masons marks', kind: 'wall', paint() {
    const rows = [[32, [32, 32], 0], [32, [32, 32], 16]];
    const t = courses(new Tex(64, 64), rows);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const id = t.get(x, y); if (id < 0) continue;
      if (t.get(x - 3, y) !== id || t.get(x + 3, y) !== id || t.get(x, y - 3) !== id || t.get(x, y + 3) !== id) t.add(x, y, -1); }
    const im = paint(t, ST, { base: 4, joint: 1, top: 1, east: 1, foot: 1, vary: vary3(12, 0.25, 0.75) });
    const mark = (x, y, rows) => { const R = rows.split('|'); R.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') { P(im, x + i, y + j, ST[1]); P(im, x + i + 1, y + j + 1, ST[5]); } }); R.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') P(im, x + i, y + j, ST[1]); }); };
    // one consistent set of masons marks: single-stroke signs, all 5 wide and 7 tall
    mark(13, 9, '..#..|.###.|#.#.#|..#..|..#..|..#..|..#..');          // arrow
    mark(45, 9, '#...#|.#.#.|..#..|..#..|..#..|..#..|#####');          // cup on a bar
    mark(28, 41, '..#..|.#.#.|#...#|.#.#.|..#..|..#..|..#..');          // lozenge on a stem
    mark(56, 41, '#####|..#..|..#..|#####|..#..|..#..|..#..');          // ladder
    return im;
  } },

  { k: 'iron_plate', title: 'Riveted iron plate wall', kind: 'wall', paint() {
    const rows = [[21, [32, 32], 0], [22, [32, 32], 0], [21, [32, 32], 0]];
    const t = courses(new Tex(64, 64), rows);
    const im = paint(t, IR, { base: 3, joint: 0, top: 1, east: 1, foot: 1, vary: vary3(11, 0.25, 0.75) });
    rowsOf(rows, (x0, y0, w, h) => {
      for (let i = 3; i < w - 4; i += 7) { rv(im, x0 + i, y0 + 2, IR); rv(im, x0 + i, y0 + h - 6, IR); }
      for (let j = 9; j < h - 8; j += 7) { rv(im, x0 + 2, y0 + j, IR); rv(im, x0 + w - 5, y0 + j, IR); }
      const k = hash(x0, y0, 5); if (k < 0.6) { const sx = x0 + 3 + Math.floor(hash(x0, y0, 6) * 4) * 7; for (let s = 0; s < 6; s++) { P(im, sx, y0 + 5 + s, RU[s < 3 ? 0 : 1]); } P(im, sx + 1, y0 + 6, RU[0]); }
    });
    return im;
  } },

  { k: 'oak_strap', title: 'Oak boards with iron straps', kind: 'wall', paint() {
    const t = courses(new Tex(64, 64), [[64, Array(8).fill(8), 0]], { jy: 0 });
    const im = paint(t, WD, { base: 3, joint: 0, top: 0, east: 1, foot: 0, vary: vary3(21, 0.3, 0.7) });
    for (let b = 0; b < 8; b++) streaks(im, b * 8 + 1, 0, 5, 64, WD, 3 + (hash(b, 1, 3) < 0.3 ? -1 : 0), 30 + b, 3, { v: true, len: [6, 16], dt: [-1, 1] });
    for (const y0 of [9, 41]) {
      rect(im, 0, y0 + 7, 64, 1, WD[0]);
      box(im, 0, y0, 64, 7, IR, 3, { hi: 2, lo: -0, t: (i, j) => (j === 1 ? 0 : j === 5 ? -1 : j === 6 ? -2 : 0) });
      for (let b = 0; b < 8; b++) rv(im, b * 8 + 3, y0 + 2, IR);
      for (let b = 0; b < 8; b++) { P(im, b * 8, y0, IR[1]); P(im, b * 8, y0 + 3, IR[1]); }
    }
    return im;
  } },

  { k: 'sooty_brick', title: 'Brick with soot plumes', kind: 'wall', paint() {
    const t = bond(new Tex(64, 64), 8, 16, 8);
    // a ragged stain: the soot line wanders (periodic value noise, two scales), darkest at the hearth line y = 0
    const vn = (x, cells, seed) => { const g = (x / 64) * cells, i = Math.floor(g), f = g - i, u = f * f * (3 - 2 * f); return hash(i % cells, 0, seed) * (1 - u) + hash((i + 1) % cells, 0, seed) * u; };
    for (let x = 0; x < 64; x++) { const d = 6 + 20 * vn(x, 5, 91) + 8 * vn(x, 11, 92);
      for (let y = 0; y < 64; y++) { const dy = Math.min(y, 64 - y), k = dy < d * 0.3 ? -3 : dy < d * 0.6 ? -2 : dy < d ? -1 : 0; if (k) t.add(x, y, k); } }
    weather(t, 5, 0.18);
    return paint(t, HL, { base: 4, joint: 1, top: 1, foot: 0, vary: vary3(31, 0.25, 0.75) });
  } },

  { k: 'rough_rubble', title: 'Rough rubble', kind: 'wall', paint() {
    const t = weather(cells(new Tex(64, 64), 7, 6, { seed: 33, gap: 0.8, jit: 0.9, k: 1.1 }), 21, 0.3);
    return paint(t, ST, { base: 3, joint: 1, top: 1, east: 1, foot: 1, vary: vary3(19, 0.25, 0.75), ramp: (id) => (hash(id, 5, 9) > 0.9 ? HL : hash(id, 6, 9) > 0.84 ? DP : ST) });
  } },

  { k: 'shield_frieze', title: 'Carved shield frieze over ashlar', kind: 'wall', paint() {
    const im = canvas(ST, 2);
    // cornice
    rect(im, 0, 0, 64, 1, ST[5]); rect(im, 0, 1, 64, 2, ST[4]); rect(im, 0, 3, 64, 1, ST[2]);
    for (let x = 0; x < 64; x += 8) { rect(im, x + 1, 4, 5, 2, ST[3]); rect(im, x + 1, 4, 5, 1, ST[5]); rect(im, x + 1, 6, 5, 1, ST[1]); }
    rect(im, 0, 7, 64, 1, ST[1]);
    // frieze ground, recessed: shadow on the west of each shield, lit east
    for (let y = 8; y < 28; y++) for (let x = 0; x < 64; x++) P(im, x, y, ST[x % 16 === 0 ? 1 : 2]);
    const sh = (cx, field, charge) => {
      const inside = (x, y) => { const j = y - 9; if (j < 0 || j > 17) return false; const hw = j < 11 ? 6.6 : 6.6 * (1 - (j - 10.5) / 7.6); return Math.abs(x - cx + 0.5) < hw; };
      for (let y = 8; y < 28; y++) for (let x = cx - 9; x < cx + 9; x++) {
        if (inside(x, y)) { const ring = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1); let c = field(x - cx, y - 9); if (ring) c = (!inside(x, y - 1) || !inside(x + 1, y)) ? ST[6] : ST[4]; P(im, x, y, c); }
        else if (inside(x + 1, y) || inside(x, y - 1)) P(im, x, y, ST[0]); }
      charge && charge(cx);
    };
    const red = (i, j) => (i > 1 ? CP[3] : CP[2]);
    const steel = (i, j) => (i > 1 ? SL[2] : SL[1]);
    const bell = (cx) => glyph(im, cx - 3, 12, '...gg...|..gggg..|..gGGg..|.gGGGGg.|.gGGGGg.|gGGGGGGg|gggggggg|...gg...', { g: GD[3], G: GD[4] });
    sh(8, red, (cx) => { rect(im, cx - 1, 11, 3, 12, GD[3]); rect(im, cx + 1, 11, 1, 12, GD[4]); });
    sh(24, steel, bell);
    sh(40, red, (cx) => { for (let j = 0; j < 4; j++) { rect(im, cx - 5 + j, 12 + j, 2, 1, GD[3]); rect(im, cx + 4 - j, 12 + j, 2, 1, GD[3]); } for (let j = 0; j < 4; j++) { rect(im, cx - 5 + j, 17 + j, 2, 1, GD[3]); rect(im, cx + 4 - j, 17 + j, 2, 1, GD[3]); } });
    sh(56, steel, (cx) => { rect(im, cx - 5, 15, 11, 2, CP[3]); rect(im, cx - 1, 11, 3, 11, CP[3]); rect(im, cx - 5, 15, 11, 1, CP[4]); });
    // ledge under the frieze
    rect(im, 0, 28, 64, 1, ST[5]); rect(im, 0, 29, 64, 2, ST[3]); rect(im, 0, 31, 64, 1, ST[0]);
    // ashlar below
    const t = weather(coursedP(new Tex(64, 32), 16, 14, 30, 61), 3, 0.25);
    const lo = paint(t, ST, { base: 3, joint: 1, top: 1, foot: 1, vary: vary3(62, 0.2, 0.8) });
    for (let y = 0; y < 32; y++) for (let x = 0; x < 64; x++) P(im, x, 32 + y, lo.d[y * 64 + x]);
    return im;
  } },

  { k: 'mail_curtain', title: 'Chainmail curtain', kind: 'wall', paint() {
    const im = canvas(SL, 2);
    // a lattice of linked rings: each ring a small diamond with a dark eye, lit top and right, shaded left and foot
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { if (((x + y) & 3) === 0 && ((x - y + 64) & 3) === 0) { const d = hash(x >> 2, y >> 2, 8) > 0.9 ? -1 : 0, c = (a) => idx(SL, a + d);
      P(im, x, y, SL[0]); P(im, x, y - 1, c(4)); P(im, x + 1, y, c(3)); P(im, x - 1, y, c(1)); P(im, x, y + 1, c(1)); P(im, x + 1, y - 1, c(3)); P(im, x - 1, y - 1, c(2)); P(im, x - 1, y + 1, c(1)); P(im, x + 1, y + 1, c(2)); } }
    // rolled leather hem
    rect(im, 0, 58, 64, 1, SL[0]); rect(im, 0, 59, 64, 1, LE[4]); rect(im, 0, 60, 64, 2, LE[3]); rect(im, 0, 62, 64, 1, LE[1]); rect(im, 0, 63, 64, 1, LE[0]);
    for (let x = 2; x < 64; x += 4) { P(im, x, 60, LE[2]); P(im, x + 1, 60, LE[2]); }
    // the rail it hangs from, lit on its upper edge
    rect(im, 0, 0, 64, 1, IR[5]); rect(im, 0, 1, 64, 1, IR[4]); rect(im, 0, 2, 64, 1, IR[3]); rect(im, 0, 3, 64, 1, IR[1]); rect(im, 0, 4, 64, 1, SL[0]);
    for (let x = 4; x < 64; x += 16) { P(im, x, 1, IR[5]); P(im, x + 1, 1, IR[5]); P(im, x, 2, IR[2]); P(im, x + 1, 2, IR[2]); }
    return im;
  } },

  { k: 'rack_panel', title: 'Weapon-rack panelling', kind: 'wall', paint() {
    const t = courses(new Tex(64, 64), [[64, [16, 16, 16, 16], 0]], { jy: 0 });
    const im = paint(t, WD, { base: 2, joint: 0, top: 0, east: 1, vary: vary3(41, 0.3, 0.7) });
    for (let b = 0; b < 4; b++) streaks(im, b * 16 + 2, 0, 12, 64, WD, 2, 50 + b, 3, { v: true, len: [8, 20] });
    for (const y0 of [17, 45]) { rect(im, 0, y0 + 5, 64, 1, WD[0]); box(im, 0, y0, 64, 5, WD, 4, { hi: 1, lo: 1 }); for (const x of [5, 15, 26, 36, 48, 59]) { box(im, x - 1, y0 + 4, 4, 3, WD, 4, { hi: 1, lo: 1, e: 1 }); } }
    let oy = 0;
    const Q = (x, y, c) => P(im, x, y + oy, c), QR = (x, y, w, h, c) => rect(im, x, y + oy, w, h, c);
    const shadowL = (x, y0, y1) => { for (let y = y0; y <= y1; y++) Q(x - 1, y, WD[0]); };
    const shaft = (x, y0, y1, A1, A2) => { shadowL(x, y0, y1); for (let y = y0; y <= y1; y++) { Q(x, y, A1); Q(x + 1, y, A2); Q(x + 2, y, WD[0]); } };
    const sword = (sx, len, gold) => { oy = 0; shadowL(sx, 4, 12 + len); QR(sx + 1, 3, 2, 2, GD[3]); Q(sx + 2, 3, GD[4]); QR(sx + 1, 5, 2, 6, LE[2]); Q(sx + 2, 7, LE[3]);
      QR(sx - 2, 11, 8, 2, gold ? GD[2] : IR[3]); QR(sx - 2, 11, 8, 1, gold ? GD[3] : IR[4]);
      for (let y = 13; y < 13 + len; y++) { Q(sx, y, SL[1]); Q(sx + 1, y, SL[2]); Q(sx + 2, y, SL[3]); Q(sx + 3, y, SL[4]); Q(sx + 4, y, SL[0]); }
      for (let y = 15; y < 11 + len; y++) Q(sx + 1, y, SL[1]); Q(sx + 1, 13 + len, SL[2]); Q(sx + 2, 13 + len, SL[3]); };
    // columns, left to right, each its own weapon and its own height on the rail (the tile wraps, so they may run off the foot)
    oy = 0; sword(4, 38, true);
    oy = 17; shaft(14, 8, 58, WD[3], WD[5]); glyph(im, 12, 0 + oy, '...x..|..xX..|.xxXX.|.xxXX.|.xxXX.|.xxXX.|..xXX.|..xX..|..kk..', { x: SL[2], X: SL[4], k: IR[3] });
    oy = 30; sword(25, 20, false);
    oy = 9; shaft(35, 26, 58, LE[2], LE[4]); for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d < 4.3) { const l = (x - y) / 6; Q(36 + x, 27 + y, IR[d > 3.5 ? 1 : l > 0.35 ? 5 : l > 0 ? 4 : 3]); } }
    for (const [dx, dy] of [[0, -6], [-5, 0], [6, 0], [0, 6]]) Q(36 + dx, 27 + dy, IR[4]);
    oy = 40; shaft(47, 10, 52, WD[3], WD[5]); glyph(im, 48, 5 + oy, '..IIII.|..IxxXI|IxxxXXI|IxxxXXI|IxxxXXI|IxxxXXI|.IxxXI.|..IIII.|..IIII.', { I: IR[1], x: SL[2], X: SL[4] });
    oy = 5; for (let y = 4; y < 60; y++) { const bx = Math.round(59 + 2.5 * Math.sin(((y - 4) / 55) * Math.PI)); Q(bx, y, WD[4]); Q(bx + 1, y, WD[5]); Q(bx + 2, y, WD[0]); Q(bx - 1, y, WD[2]); Q(bx - 2, y, WD[0]); }
    for (let y = 5; y < 59; y++) { Q(56, y, SL[2]); Q(55, y, WD[0]); }
    return im;
  } },

  { k: 'forge_banded', title: 'Banded forge wall', kind: 'wall', paint() {
    const rows = [[16, [32, 32], 0], [16, [32, 32], 16], [16, [32, 32], 0], [16, [32, 32], 16]];
    const t = courses(new Tex(64, 64), rows);
    const im = paint(t, ST, { base: 3, joint: 0, top: 1, east: 1, foot: 1, vary: vary3(73, 0.3, 0.7) });
    for (const y0 of [12, 44]) {
      rect(im, 0, y0 + 7, 64, 1, IR[0]);
      box(im, 0, y0, 64, 7, IR, 3, { hi: 2, lo: 0, t: (i, j) => (j === 5 ? -1 : j === 6 ? -2 : 0) });
      for (let x = 2; x < 64; x += 8) rv(im, x, y0 + 2, IR);
      for (let x = 0; x < 64; x += 32) rect(im, x, y0, 1, 7, IR[0]);
    }
    return im;
  } },
];
