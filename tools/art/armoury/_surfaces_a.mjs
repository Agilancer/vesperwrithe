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
    mark(12, 11, '#...#|.#.#.|..#..|..#..|..#..');
    mark(44, 10, '#..|#..|###|#.#|#..');
    mark(27, 44, '..#..|.###.|#.#.#|..#..|..#..');
    mark(55, 43, '###|#.#|###|..#|..#');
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
    // three plumes of different height and drift, widening as they rise, darkest at the core
    for (const [cx, yb, h, w, dr] of [[12, 46, 36, 9, 2], [36, 61, 22, 8, -2], [54, 32, 30, 10, 3]]) {
      for (let y = yb - h; y <= yb; y++) { const f = (yb - y) / h, hw = w * (0.55 + 0.6 * f), c = cx + dr * f;
        for (let x = Math.floor(c - hw - 1); x <= Math.ceil(c + hw + 1); x++) { const r = Math.abs(x + 0.5 - c) / hw; if (r > 1) continue; let d = r < 0.55 ? 2 : 1; if (f > 0.7) d -= 1; if (f > 0.88 && r > 0.5) d -= 1; if (d > 0) t.add(x, y, -Math.max(t.dt[t.i(x, y)] ? 0 : 0, d)); } }
    }
    weather(t, 5, 0.18);
    return paint(t, HL, { base: 4, joint: 1, top: 1, foot: 0, vary: vary3(31, 0.25, 0.75) });
  } },

  { k: 'rough_rubble', title: 'Rough rubble', kind: 'wall', paint() {
    const t = weather(cells(new Tex(64, 64), 7, 6, { seed: 33, gap: 0.8, jit: 0.9, k: 1.1 }), 21, 0.3);
    return paint(t, ST, { base: 3, joint: 1, top: 1, east: 1, foot: 1, vary: vary3(19, 0.25, 0.75), ramp: (id) => (hash(id, 5, 9) > 0.78 ? HL : hash(id, 6, 9) > 0.7 ? DP : ST) });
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
    const im = canvas(SL, 1);
    for (let r = 0; r < 18; r++) {
      const y = 5 + 3 * r, off = (r % 2) * 2;
      for (let k = 0; k < 16; k++) {
        const x = off + 4 * k, d = hash(k, r, 8) > 0.88 ? -1 : 0, c = (a) => idx(SL, a - 1 + d);
        // a ring: lit top, dark eye, shaded foot
        P(im, x, y, c(2)); P(im, x + 1, y, c(3)); P(im, x + 2, y, c(3)); P(im, x + 3, y, c(4));
        P(im, x, y + 1, c(2)); P(im, x + 1, y + 1, SL[0]); P(im, x + 2, y + 1, SL[0]); P(im, x + 3, y + 1, c(3));
        P(im, x, y + 2, c(1)); P(im, x + 1, y + 2, c(2)); P(im, x + 2, y + 2, c(2)); P(im, x + 3, y + 2, c(1));
      }
    }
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
    for (const y0 of [17, 45]) { rect(im, 0, y0 + 5, 64, 1, WD[0]); box(im, 0, y0, 64, 5, WD, 4, { hi: 1, lo: 1 }); for (const x of [6, 20, 33, 45, 58]) { box(im, x - 1, y0 + 4, 4, 3, WD, 4, { hi: 1, lo: 1, e: 1 }); } }
    const shadowL = (x, y0, y1) => { for (let y = y0; y <= y1; y++) P(im, x - 1, y, WD[0]); };
    const edgeR = (x, y0, y1) => { for (let y = y0; y <= y1; y++) P(im, x, y, SL[0]); };
    // sword, hilt up
    const sx = 5; shadowL(sx - 1, 4, 56); rect(im, sx + 1, 3, 2, 2, GD[3]); P(im, sx + 2, 3, GD[4]); rect(im, sx + 1, 5, 2, 6, LE[2]); P(im, sx + 2, 6, LE[3]); P(im, sx + 2, 8, LE[3]);
    rect(im, sx - 3, 11, 10, 2, GD[2]); rect(im, sx - 3, 11, 10, 1, GD[3]); P(im, sx + 6, 11, GD[4]);
    for (let y = 13; y < 52; y++) { P(im, sx, y, SL[1]); P(im, sx + 1, y, SL[2]); P(im, sx + 2, y, SL[3]); P(im, sx + 3, y, SL[4]); P(im, sx + 4, y, SL[0]); }
    for (let y = 15; y < 44; y++) P(im, sx + 1, y, SL[1]);
    P(im, sx + 1, 52, SL[2]); P(im, sx + 2, 52, SL[3]); P(im, sx + 2, 53, SL[3]);
    // spear
    const px = 19; shadowL(px, 8, 60); for (let y = 8; y < 61; y++) { P(im, px, y, WD[3]); P(im, px + 1, y, WD[5]); P(im, px + 2, y, WD[0]); }
    glyph(im, px - 2, 0, '...x..|..xX..|.xxXX.|.xxXX.|.xxXX.|.xxXX.|..xXX.|..xX..|..kk..', { x: SL[2], X: SL[4], k: IR[3] });
    // a mace on the lower pegs
    const mx = 32; shadowL(mx, 26, 58); for (let y = 30; y < 59; y++) { P(im, mx, y, LE[2]); P(im, mx + 1, y, LE[4]); P(im, mx + 2, y, WD[0]); }
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d < 4.3) { const l = (x - y) / 6; P(im, mx + 1 + x, 27 + y, IR[d > 3.5 ? 1 : l > 0.35 ? 5 : l > 0 ? 4 : 3]); } }
    for (const [dx, dy] of [[1, -6], [-5, 0], [6, 0], [1, 6]]) { P(im, mx + 1 + dx, 27 + dy, IR[4]); }
    // axe
    const ax = 44; shadowL(ax, 10, 60); for (let y = 10; y < 61; y++) { P(im, ax, y, WD[3]); P(im, ax + 1, y, WD[5]); P(im, ax + 2, y, WD[0]); }
    glyph(im, ax + 1, 5, '..IIII.|..IxxXI|IxxxXXI|IxxxXXI|IxxxXXI|IxxxXXI|.IxxXI.|..IIII.|..IIII.', { I: IR[1], x: SL[2], X: SL[4] });
    P(im, ax, 7, IR[3]); P(im, ax + 1, 7, IR[3]); P(im, ax, 14, IR[3]); P(im, ax + 1, 14, IR[3]);
    // bow and its string
    for (let y = 4; y < 60; y++) { const bx = Math.round(58 + 2.5 * Math.sin(((y - 4) / 55) * Math.PI)); P(im, bx, y, WD[4]); P(im, bx + 1, y, WD[5]); P(im, bx + 2, y, WD[0]); P(im, bx - 1, y, WD[2]); P(im, bx - 2, y, WD[0]); }
    for (let y = 5; y < 59; y++) { P(im, 55, y, SL[2]); P(im, 54, y, WD[0]); }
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
