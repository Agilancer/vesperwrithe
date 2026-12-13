import { Tx, W, at, hash, cl, E, HP, lit, pool, shade, Wd, Bz, Ir, Dp, Gd, Wx, Lt, Hl, Gs, mod, bookcase, shelfRow, book, ladder, rail, lampG, hangLamp, girder, skirting, panels, fillBox, turned, dusk, BK, pile, bundle, ironCol, spr, sheet } from './_parallax_kit.mjs';
import * as K from './_parallax_kit.mjs';

export function windowSeats() { const H = 224, T = new Tx(H), FL = 216;
  for (let k = 0; k < 4; k++) { const x0 = k * 128; bookcase(T, x0 + 2, 10, x0 + 36, FL - 2, { seed: 330 + k, up: 3, top: 3, plinth: 4 }); bookcase(T, x0 + 92, 10, x0 + 126, FL - 2, { seed: 340 + k, up: 3, top: 3, plinth: 4 });
    const cx = x0 + 64, hw = 16, ys = 62;
    for (let y = 8; y < FL; y++) for (let x = x0 + 36; x < x0 + 92; x++) T.px(x, y, at(E.stone, 2 + (x < x0 + 40 ? -0.8 : x > x0 + 88 ? 0.6 : 0)));       // the stone reveal
    K.quarry(T, K.lancet(cx, ys, hw), cx - hw, 8, cx + hw, 150, E.glass, 1.5 + (k === 1 ? 0.8 : 0), { p: 6, seed: k + 2 });
    K.ring(T, 'lancet', cx, ys, hw, 5, 150, E.stone, 3.6, { seed: k + 7 });
    for (let x = cx - hw - 6; x < cx + hw + 7; x++) for (let j = 0; j < 4; j++) T.px(x, 150 + j, at(E.stone, [4.6, 3.4, 2.2, 1.2][j]));
    // moon spilled on the seat from the glass: a slanted patch
    // the seat: oak front in two panels, a green velvet cushion
    for (let y = 168; y < 212; y++) for (let x = cx - 28; x < cx + 28; x++) { const j = y - 168; let t = j < 12 ? 2.4 + (j === 0 ? 1.2 : j > 9 ? -0.8 : 0) : 2.6 + (j === 12 ? 1.4 : 0); let R = j < 12 ? Gs : Wd; if (j >= 12 && (x === cx - 28 || x === cx + 27 || x === cx || x === cx - 1 || j === 43)) t -= 1.4; if (j >= 15 && j < 41 && (x === cx - 24 || x === cx - 3 || x === cx + 2 || x === cx + 23)) t -= 1; if (j < 12 && x > cx + 18) t += 0.8; if (j < 12 && x < cx - 24) t -= 0.7; T.px(x, y, at(R, t)); }
    // two curtains of velvet on a rod, drawn back to each side
    for (let x = cx - 28; x < cx + 28; x++) for (let j = 0; j < 4; j++) T.px(x, 18 + j, at(Wd, [4.6, 3.8, 2.6, 1.4][j]));
    K.drape(T, cx - 27, 22, 13, 186, E.carpet, 1.7, { fw: 5, hem: 'straight', tail: 0, seed: k + 1 }); K.drape(T, cx + 14, 22, 13, 186, E.carpet, 1.7, { fw: 5, hem: 'straight', tail: 0, seed: k + 5 });
    for (const bx of [cx - 20, cx + 20]) { T.rect(bx - 1, 112, 3, 3, at(Bz, 3.4)); } T.rect(cx - 29, 104, 3, 3, at(Bz, 3)); }
  pool(T, 64, 160, 40, 26, 2); skirting(T, FL, 8); dusk(T, 1); return T; }

export function nave() { const H = 224, T = new Tx(H), FL = 208;
  K.ashlar(T, 0, 0, W, H, E.stone, 2.4, { seed: 17, ws: [16, 24, 24, 32] });
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64, hw = 52, ys = 96, S = new Tx(H);
    fillBox(S, cx - hw, 30, cx + hw, FL, () => at(Dp, 1));
    // beyond the arch: a farther aisle of cases, dimmer, a lamp, and farther piers
    for (let q = 0; q < 3; q++) bookcase(S, cx - hw + q * 36, 70 - q * 4 + (k % 2) * 6, cx - hw + q * 36 + 34, FL - 2, { seed: 360 + k * 5 + q, dim: 1.2, up: 2, top: 2, plinth: 3 });
    for (let x = cx - hw; x < cx + hw; x++) for (let j = 0; j < 8; j++) S.px(x, FL - 6 + j, at(Wd, [1.6, 1.4, 1, 0.8, 0.6, 0.4, 0.2, 0][j]));
    K.paste(T, S, K.roundArch(cx, ys, hw), cx - hw, 30, cx + hw, FL);
    K.ring(T, 'round', cx, ys, hw, 10, FL, E.stone, 3.6, { seed: k + 40 });
    hangLamp(T, cx, 50, 64, { r: 5 }); pool(T, cx, 104, 36, 40, 3);
    // an oculus over each pier
    const px = k * 128; K.inside(T, (x, y) => Math.hypot(x + 0.5 - px, y + 0.5 - 26) < 13, px - 14, 10, px + 14, 42, (x, y) => at(E.glass, 1.4 + (y < 26 ? 0.6 : 0)));
    for (let a = 0; a < 4; a++) { const t = a * Math.PI / 4; for (let r = 0; r < 13; r++) T.px(Math.round(px + Math.cos(t) * r), Math.round(26 + Math.sin(t) * r), at(E.stone, 3)); for (let r = 0; r < 13; r++) T.px(Math.round(px - Math.cos(t) * r), Math.round(26 - Math.sin(t) * r), at(E.stone, 3)); }
    for (let a = 0; a < 360; a += 2) { const t = a * Math.PI / 180; for (const [rr, tn] of [[13, 1.6], [14, 3.6], [15, 4.4]]) T.px(Math.round(px + Math.cos(t) * rr), Math.round(26 + Math.sin(t) * rr), at(E.stone, tn + (Math.cos(t) > 0.4 && Math.sin(t) < 0 ? 0.8 : 0))); } }
  for (let k = 0; k < 4; k++) K.shaft(T, k * 128, 96, FL, 16, E.stone, 3.4, { cap: 10, base: 10 });
  skirting(T, FL, 16, 2.4); dusk(T, 1); return T; }

// a framed portrait: oval gilt frame, a dark ground, head and shoulders: hair, brow, eyes, nose, mouth, cheek; a robe of one colour, a white collar
function portrait(T, cx, cy, w, h, sd) { const robe = [E.deep, E.carpet, Gs, E.earth][sd % 4], rb = [3.4, 1.6, 1.6, 2.6][sd % 4], grey = sd % 3 === 0;
  T.ellipse(cx, cy, w / 2, h / 2, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.86 ? at(Gd, 1.2 + (u * 0.5 - v * 0.6 > 0.1 ? 1.6 : 0) - (d > 0.95 ? 0.5 : 0)) : at(E.earth, 0.8 + (v < 0 ? 0.3 : 0)); });
  const hx = cx + (sd % 2 ? 1 : -1), hy = cy - 4, hr = Math.round(w * 0.17);
  T.ellipse(cx, cy + h * 0.34, w * 0.36, h * 0.28, (x, y, u, v) => (y < cy + h * 0.44 ? at(robe, rb + (u > 0.3 ? 0.8 : 0)) : 0));
  T.rect(cx - 3, cy + 4, 7, 2, at(Wx, 1.1)); T.rect(cx - 2, hy + hr, 4, 3, at(HP.skin, 1.4));
  T.ellipse(hx, hy, hr, hr * 1.25, (x, y, u, v) => at(HP.skin, 2.2 + (u * 0.5 - v * 0.4 > 0.3 ? 1 : u < -0.5 ? -1 : 0)));
  T.ellipse(hx, hy - hr * 0.7, hr * 1.05, hr * 0.62, (x, y, u, v) => (y < hy - hr * 0.5 ? at(grey ? E.cloud : Lt, grey ? 4 : 1.5 + (u > 0.3 ? 1 : 0)) : 0));
  const fy = Math.round(hy + hr * 1.25);
  T.rect(hx - 5, hy - 3, 4, 1, at(Dp, 1.2)); T.rect(hx + 2, hy - 3, 4, 1, at(Dp, 1.2));            // brows
  T.rect(hx - 4, hy - 1, 3, 2, at(Wx, 1.6)); T.rect(hx + 2, hy - 1, 3, 2, at(Wx, 1.6)); T.px(hx - 3, hy - 1, at(Dp, 0.3)); T.px(hx + 3, hy - 1, at(Dp, 0.3));   // eyes
  for (let q = 0; q < 5; q++) T.px(hx + 1, hy - 1 + q, at(HP.skin, 3.6)); T.px(hx, hy + 4, at(HP.skin, 1.2)); T.px(hx + 1, hy + 4, at(HP.skin, 1.2));   // the nose: a lit ridge, a shadowed tip
  for (let q = -hr + 1; q < 0; q++) for (let j = 1; j < 6; j++) T.px(hx + q, hy + j, at(HP.skin, 1.6));      // the shaded cheek
  T.rect(hx - 3, fy - 2, 7, 1, at(HP.skin, 1.2)); T.rect(hx - 4, fy - 1, 9, 1, at(HP.skin, 0.8));        // the chin's plane
 T.px(hx - 1, hy + 3, at(E.carpet, 2.4)); T.px(hx, hy + 3, at(E.carpet, 2.4)); }
function bust(T, cx, yb, sd, lamp) { // a marble bust on a bracket: shoulders, neck, head
  for (let j = 0; j < 8; j++) for (let i = -8; i <= 8; i++) { const hw = Math.round(8 - Math.max(0, j - 5) * 2); if (Math.abs(i) <= hw) T.px(cx + i, yb - 8 + j, at(E.marble, 4 + (i > 3 ? 1.4 : i < -4 ? -1 : 0) - (j === 7 ? 1 : 0))); }
  T.rect(cx - 2, yb - 12, 5, 5, at(E.marble, 4.2)); T.ellipse(cx, yb - 17, 4, 5.4, (x, y, u, v) => at(E.marble, 4.4 + (u * 0.5 - v * 0.4 > 0.3 ? 1.2 : u < -0.4 ? -1.2 : 0)));
  T.px(cx - 2, yb - 18, at(E.marble, 1.6)); T.px(cx + 1, yb - 18, at(E.marble, 1.6)); T.px(cx, yb - 15, at(E.marble, 2.6));
  for (let j = 0; j < 3; j++) for (let i = -9; i <= 9; i++) T.px(cx + i, yb + j, at(Wd, [4, 3, 1.4][j])); for (let j = 0; j < 12; j++) for (let i = 0; i < 10 - j * 0.8; i++) T.px(cx - 2 + i - 6 + 0, yb + 3 + j, at(Wd, 2.6 - (j / 12) * 1.2)); }
export function portraitRow() { const H = 224, T = new Tx(H), FL = 216;
  panels(T, 0, 0, W, H, 1.7, 32);
  for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y < 2 ? 4 : y < 5 ? 3.2 : y < 24 ? 2 + ((x >> 3) % 6 === 0 ? -0.4 : 0) : y < 27 ? 3.4 : 1.2));
  for (let x = 0; x < W; x++) { T.px(x, 40, at(Bz, 3.2)); T.px(x, 41, at(Bz, 1.8)); }
  const ps = [[40, 62, 76], [150, 56, 68], [262, 66, 82], [372, 58, 70], [468, 50, 62]];
  ps.forEach(([cx, w, h], i) => { const cy = 42 + 8 + Math.floor(h / 2); T.line(cx - 8, 42, cx - 5, cy - h / 2 + 3, at(Wd, 2.4)); T.line(cx + 8, 42, cx + 5, cy - h / 2 + 3, at(Wd, 2.4)); T.rect(cx - 9, 40, 3, 3, at(Bz, 3.4)); T.rect(cx + 7, 40, 3, 3, at(Bz, 3.4)); portrait(T, cx, cy, w, h, i);
    T.rect(cx - 8, cy + h / 2 + 4, 16, 5, at(Bz, 3)); T.rect(cx - 8, cy + h / 2 + 4, 16, 1, at(Bz, 4.6)); T.rect(cx - 5, cy + h / 2 + 6, 3, 1, at(Bz, 1)); T.rect(cx - 1, cy + h / 2 + 6, 4, 1, at(Bz, 1)); });
  for (const cx of [96, 206, 318, 420, 500]) { for (let j = 0; j < 4; j++) T.px(cx, 140 + j, 0); bust(T, cx, 124, cx, 0); }
  for (let k = 0; k < 4; k++) bookcase(T, k * 128 + 3, 150, k * 128 + 125, FL - 2, { seed: 390 + k, up: 3, top: 3, plinth: 4, pitch: 14 });
  skirting(T, FL, 8); dusk(T, 1); return T; }

export function chainedPress() { const H = 224, T = new Tx(H), FL = 216;
  panels(T, 0, 0, W, H, 1.0, 32);
  for (let s = 0; s < 4; s++) { const x0 = s * 128 + 4, x1 = x0 + 120;
    // the press: end frames with a poppyhead, a shelf of books lying fore-edge out, each chained to a rod along the shelf front
    for (const ex of [x0, x1 - 6]) for (let y = 30; y < FL - 2; y++) for (let i = 0; i < 6; i++) T.px(ex + i, y, at(Wd, 3 + (i === 0 ? -1.2 : i === 5 ? 1.2 : 0.2)));
    for (const [yb, n] of [[84, 1], [140, 2]]) { for (let j = 0; j < 4; j++) for (let x = x0 + 6; x < x1 - 6; x++) T.px(x, yb + j, at(Wd, [4.6, 3.4, 2.2, 1.2][j]));
      for (let x = x0 + 6; x < x1 - 6;) { const w = 4 + Math.floor(hash(x, yb, 4 + s) * 4), h = 22 + Math.floor(hash(x, yb, 6) * 14), set = BK[Math.floor(hash(x, yb, 8) * BK.length)];
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, yb - h + j, at(i === 0 || i === w - 1 ? set[0] : Wx, i === 0 || i === w - 1 ? set[1] - 0.5 + (i === w - 1 ? 0.8 : 0) : 0.1 + (j % 4 === 3 ? -0.1 : 0)));
        T.px(x + w - 1, yb - h + 3, at(Ir, 4)); for (let q = 0; q < 6; q++) T.px(x + w - 1 + (q & 1 ? 0 : 1), yb - h + 3 - q, at(Ir, 3 + (q & 1))); x += w; }
      for (let x = x0 + 6; x < x1 - 6; x++) { T.px(x, yb - 38, at(Ir, 4.4)); T.px(x, yb - 37, at(Ir, 2)); } }
    for (const ex of [x0 + 2, x1 - 4]) { T.rect(ex - 1, 22, 8, 8, at(Wd, 3.6)); T.ellipse(ex + 3, 24, 4, 4, (x, y, u, v) => at(Wd, 3.6 + (u * 0.5 - v * 0.6 > 0.2 ? 1 : -0.5))); }
    // the slope desk below: a bench, an open book chained by its cover
    for (let j = 0; j < 14; j++) for (let x = x0 + 6; x < x1 - 6; x++) { const t = j < 3 ? 4 : j < 12 ? 2.6 : 1.4; T.px(x, 172 + j, at(Wd, t - (j > 3 && x < x0 + 10 ? 1 : 0))); }
    for (let j = 0; j < 4; j++) for (let x = x0 + 6; x < x1 - 6; x++) T.px(x, 192 + j, at(Wd, [3.6, 2.6, 1.6, 1][j]));
    const bx = x0 + 36 + (s % 2) * 8; for (let j = 0; j < 4; j++) { for (let i = 0; i < 34; i++) T.px(bx + i, 168 + j, at(Wx, i === 16 || i === 17 ? 0 : 0.5 + (j === 0 ? 0.7 : 0))); } T.rect(bx - 1, 168, 1, 4, at(Lt, 2.4)); T.rect(bx + 34, 168, 1, 4, at(Lt, 2.4));
    for (let k = 0; k < 18; k++) T.px(bx + 34 + (k >> 1), 168 - (k >> 1) * 3 + (k & 1), at(Ir, 3 + (k & 1)));
    for (let y = 128; y < 168; y += 1) T.px(bx + 42, y, at(Ir, 3 + (y & 1))); }
  for (const cx of [68, 324]) { hangLamp(T, cx, 0, 8, { r: 5 }); pool(T, cx, 70, 42, 46, 2); }
  skirting(T, FL, 8); dusk(T, 1); return T; }
