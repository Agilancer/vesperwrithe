import { mk, puff, P, Ee, bar, ringArc, chair, Tx, W, at, hash, cl, E, lit, pool, Wd, Bz, Ir, Dp, Gd, Wx, Lt, Hl, Gs, BK, bookcase, shelfRow, book, ladder, rail, lampG, hangLamp, fillBox, globe, turned, pile, bundle, ironCol, panels, spr } from './_bgobj_kit.mjs';
import * as K from './_bgobj_kit.mjs';
const Mb = E.marble;

export function clockBay() { return mk(160, (T, cx) => { const FL = 156;
  bookcase(T, cx - 96, FL - 100, cx - 30, FL, { seed: 101, up: 4, top: 5, plinth: 7, near: true }); bookcase(T, cx + 30, FL - 100, cx + 96, FL, { seed: 102, up: 4, top: 5, plinth: 7, near: true });
  // the clock: plinth, a waisted trunk with a glass door and a pendulum, a hood with pillars and a dial, an arched pediment and a brass finial
  const x0 = cx - 26, w = 52;
  for (let j = 0; j < 14; j++) for (let x = x0 - 3; x < x0 + w + 3; x++) T.px(x, FL - 14 + j, at(Wd, [4.4, 3.4, 2.6, 2.4, 2.2, 2, 1.8, 1.6, 1.4, 1.2, 1, 0.8, 0.8, 0.6][j] - (x < x0 ? 0.6 : 0)));
  for (let y = FL - 98; y < FL - 14; y++) for (let x = x0 + 4; x < x0 + w - 4; x++) { const u = (x - x0 - 4) / (w - 8); T.px(x, y, at(Wd, 3 + (u < 0.1 ? -1.2 : u > 0.9 ? 1.2 : 0)));  }
  for (let y = FL - 90; y < FL - 30; y++) for (let x = x0 + 12; x < x0 + w - 12; x++) T.px(x, y, at(Dp, 1.2 + (x > x0 + w - 16 ? 0.6 : 0)));
  for (let y = FL - 90; y < FL - 30; y++) { T.px(x0 + 11, y, at(Bz, 2)); T.px(x0 + w - 12, y, at(Bz, 4)); } for (let x = x0 + 11; x < x0 + w - 11; x++) { T.px(x, FL - 91, at(Bz, 4)); T.px(x, FL - 30, at(Bz, 1.6)); }
  for (let y = FL - 86; y < FL - 46; y++) T.px(cx, y, at(Bz, 3)); T.ellipse(cx, FL - 44, 6, 6, (x, y, u, v) => at(Bz, 3.4 + (u * 0.5 - v * 0.6 > 0.3 ? 1.4 : -0.8)));
  for (const wx of [cx - 8, cx + 8]) { T.rect(wx - 2, FL - 80, 5, 14, at(Ir, 3)); for (let y = FL - 90; y < FL - 80; y++) T.px(wx, y, at(Bz, 2.4)); }
  for (let y = FL - 138; y < FL - 98; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) { const u = (x - x0 + 2) / (w + 4); T.px(x, y, at(Wd, 3.2 + (u < 0.1 ? -1.2 : u > 0.9 ? 1.2 : 0)) ); }
  T.ellipse(cx, FL - 118, 15, 15, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.88 ? at(Bz, 3 + (u * 0.5 - v * 0.6 > 0.2 ? 1.6 : -0.8)) : at(Wx, 0.9 + (d < 0.15 ? -0.4 : 0)); });
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; T.px(Math.round(cx + Math.cos(a) * 11), Math.round(FL - 118 + Math.sin(a) * 11), at(Dp, 1.2)); T.px(Math.round(cx + Math.cos(a) * 10), Math.round(FL - 118 + Math.sin(a) * 10), at(Dp, 1.2)); }
  for (let t = 0; t < 9; t++) T.px(cx + (t >> 2), FL - 118 - t, at(Dp, 0.8)); for (let t = 0; t < 7; t++) T.px(cx + t, FL - 118 + (t >> 1) * 0 - (t >> 1), at(Dp, 0.8));
  for (const s of [-1, 1]) { for (let y = FL - 138; y < FL - 98; y++) for (let i = 0; i < 4; i++) T.px(cx + s * 22 - 2 + i, y, at(Bz, 2.6 + (i === 0 ? -1 : i === 3 ? 1.4 : 0))); }
  T.ellipse(cx, FL - 140, 26, 12, (x, y, u, v) => (y < FL - 138 ? at(Wd, 3.2 + (u * 0.5 - v * 0.6 > 0.3 ? 1.2 : -0.5)) : 0));
  for (let j = 0; j < 8; j++) T.px(cx, FL - 152 - j, at(Bz, 3.4)); T.ellipse(cx, FL - 158, 3, 3, (x, y, u, v) => at(Bz, 4 + (u > 0 ? 0.8 : -0.4))); }); }

export function orrery() { return mk(160, (T, cx) => { const FL = 156, TY = FL - 44;
  // a small table: top, apron, four turned legs
  for (let j = 0; j < 5; j++) for (let x = cx - 70; x < cx + 70; x++) T.px(x, TY + j, at(Wd, [5, 4.2, 3.2, 2.2, 1.4][j]));
  for (let y = TY + 5; y < TY + 12; y++) for (let x = cx - 62; x < cx + 62; x++) T.px(x, y, at(Wd, y === TY + 5 ? 1.2 : 2.2)); T.rect(cx - 8, TY + 7, 16, 2, at(Bz, 3.4));
  for (const dx of [-60, -22, 18, 56]) K.turned(T, cx + dx, TY + 12, FL - 2, 8, dx < 0 ? 2.6 : 3);
  // the mechanism: a brass drum, a central axis, a gilt sun, arms at four heights with planets, a moon on a stalk
  for (let j = 0; j < 14; j++) for (let x = cx - 24; x < cx + 24; x++) { const u = (x - cx + 24) / 48; T.px(x, TY - 14 + j, at(Bz, 3.4 + (u < 0.15 ? -1.4 : u > 0.8 ? 1.4 : 0) + (j === 0 ? 1.2 : j > 11 ? -1 : 0))); }
  for (let y = TY - 96; y < TY - 14; y++) { T.px(cx, y, at(Bz, 2.6)); T.px(cx + 1, y, at(Bz, 4.2)); }
  K.globe(T, cx, TY - 100, 8, { seed: 2, sea: E.bronze, land: E.gold, sb: 4.2, lb: 3.2, tilt: 0.2 });
  const arms = [[TY - 28, 30, 3], [TY - 44, 46, 4], [TY - 60, 58, 5], [TY - 76, 68, 4]];
  arms.forEach(([y, L, pr], i) => { for (let x = cx - L; x <= cx + L; x++) { T.px(x, y, at(Bz, 4.4)); T.px(x, y + 1, at(Bz, 2)); } const sx = (i % 2 ? -1 : 1);
    T.ellipse(cx + sx * L, y - 2, pr, pr, (x, yy, u, v) => at([E.glass, E.carpet, Gs, E.bronze][i], 3 + (u * 0.5 - v * 0.6 > 0.3 ? 1.3 : u * 0.5 - v * 0.6 < -0.3 ? -1 : 0)));
    T.ellipse(cx - sx * (L - 12), y - 1, 2, 2, (x, yy, u, v) => at(Bz, 3.4 + (u > 0 ? 1 : 0))); });
  for (let y = TY - 38; y < TY - 28; y++) T.px(cx + 30 + (i0(y)), y, at(Bz, 3)); function i0() { return 0; }
  for (let k = 0; k < 8; k++) T.px(cx + 30 + 4, TY - 30 - k, at(Bz, 3));
  // a crank at the right of the drum
  for (let k = 0; k < 14; k++) T.px(cx + 24 + k, TY - 8, at(Bz, 3)); T.rect(cx + 36, TY - 8, 3, 10, at(Wd, 3)); }); }

export function telescopeStand() { return mk(264, (T, cx) => { const FL = 260, hw = 38, ys = 96, x0 = cx - 40;
  // the window behind: a lancet in a stone reveal, quarry glass, a sill 70 over the floor
  for (let y = 20; y < FL; y++) for (let x = cx - 62; x < cx + 62; x++) T.px(x, y, at(E.stone, 2 + (x < cx - 58 ? -0.8 : x > cx + 58 ? 0.6 : 0)));
  K.quarry(T, K.lancet(cx, ys, hw), cx - hw, 4, cx + hw, FL - 76, E.glass, 1.8, { p: 8, seed: 3 });
  K.ring(T, 'lancet', cx, ys, hw, 8, FL - 76, E.stone, 3.6, { seed: 12 });
  for (let x = cx - hw - 12; x < cx + hw + 12; x++) for (let j = 0; j < 5; j++) T.px(x, FL - 76 + j, at(E.stone, [5, 4, 3, 2, 1.2][j]));
  for (let y = FL - 72; y < FL; y++) for (let x = cx - 62; x < cx + 62; x++) { if (y > FL - 72 && ((y - FL) % 16 === 0 || (x - cx + 62) % 24 === 0)) T.px(x, y, at(E.stone, 1.2)); }
  // the tripod and the refractor, tube up and to the right, brass bands, a dew cap, an eyepiece, a finder
  const px = cx - 6, ty = FL - 110; for (const dx of [-34, 0, 34]) for (let t = 0; t <= 100; t++) { const x = Math.round(px + dx * t / 100), y = ty + t * 1.1 + 0; T.px(x, y | 0, at(Wd, 3.4)); T.px(x + 1, y | 0, at(Wd, 4.4)); T.px(x - 1, y | 0, at(Dp, 0.8)); }
  for (let j = 0; j < 8; j++) for (let x = px - 7; x < px + 7; x++) T.px(x, ty - 4 + j, at(Bz, 3 + (x > px + 3 ? 1.2 : x < px - 3 ? -1 : 0)));
  const ang = -0.72, L = 128, bx = px - 4, by = ty - 6, tx = (t) => bx + Math.cos(ang) * t, tyy = (t) => by + Math.sin(ang) * t;
  for (let t = -20; t < L; t++) { const w = t > L - 22 ? 8 : 6; for (let q = -w / 2; q <= w / 2; q += 0.5) { const x = Math.round(tx(t) - Math.sin(ang) * q), y = Math.round(tyy(t) + Math.cos(ang) * q); const u = (q + w / 2) / w; T.px(x, y, at(Bz, 3 + (u < 0.25 ? 1.8 : u > 0.75 ? -1.2 : 0.4) + (t % 28 < 3 ? 0.8 : 0))); } }
  for (let t = 20; t < 80; t++) { const x = Math.round(tx(t) + Math.sin(ang) * 6), y = Math.round(tyy(t) - Math.cos(ang) * 6); T.px(x, y, at(Bz, 3.6)); T.px(x, y + 1, at(Bz, 1.6)); }
  for (let t = 0; t < 8; t++) T.px(Math.round(tx(-24 + t)), Math.round(tyy(-24 + t)), at(Dp, 0.6)); }); }

export function greatWindow() { return mk(300, (T, cx) => { const FL = 296, hw = 22, ys = 160, ox = 26;
  for (let y = 30; y < FL; y++) for (let x = cx - 72; x < cx + 72; x++) T.px(x, y, at(E.stone, 2 + (x < cx - 68 ? -0.8 : x > cx + 68 ? 0.6 : 0)));
  const glass = (x, y) => K.lancet(cx - ox, ys, hw)(x, y) || K.lancet(cx + ox, ys, hw)(x, y);
  for (const s of [-1, 1]) K.quarry(T, K.lancet(cx + s * ox, ys, hw), cx + s * ox - hw, 90, cx + s * ox + hw, FL - 70, E.glass, 1.7 + (s > 0 ? 0.5 : 0), { p: 6, seed: 4 + s });
  for (const s of [-1, 1]) K.ring(T, 'lancet', cx + s * ox, ys, hw, 5, FL - 70, E.stone, 3.6, { seed: 20 + s });
  // the rose in the head: a circle of glass with eight spokes, a gold-amber heart
  const ry = 82; K.inside(T, (x, y) => Math.hypot(x + 0.5 - cx, y + 0.5 - ry) < 26, cx - 28, ry - 28, cx + 28, ry + 28, (x, y) => { const a = Math.atan2(y - ry, x - cx), d = Math.hypot(x - cx, y - ry); return d < 7 ? at(E.glassG, 2.4) : (Math.abs(Math.sin(a * 4)) < 0.1 ? at(E.stone, 3) : at(E.glass, 1.6 + ((Math.floor(a * 4 / Math.PI) + 8) % 2 ? 0.8 : 0))); });
  for (let a = 0; a < 360; a += 2) { const t = a * Math.PI / 180; for (const [rr, tn] of [[26, 1.6], [27, 3.6], [28, 4.4], [29, 3]]) T.px(Math.round(cx + Math.cos(t) * rr), Math.round(ry + Math.sin(t) * rr), at(E.stone, tn + (Math.cos(t) > 0.4 && Math.sin(t) < 0 ? 0.8 : 0))); }
  for (let y = ry + 28; y < FL - 70; y++) for (let i = -2; i <= 2; i++) T.px(cx + i, y, at(E.stone, 3 + (i < 0 ? -1 : i > 0 ? 1 : 0.2)));
  for (let x = cx - 72; x < cx + 72; x++) for (let j = 0; j < 8; j++) T.px(x, FL - 70 + j, at(E.stone, [5, 4.2, 3.2, 2.4, 1.8, 1.4, 1, 0.8][j]));
  for (let j = 0; j < 6; j++) for (let x = cx - 76; x < cx + 76; x++) T.px(x, 26 + j, at(E.stone, [5, 4, 3, 2.4, 1.6, 1][j])); }); }

export function clerkCounter() { return mk(170, (T, cx) => { const FL = 166, x0 = cx - 144, w = 288;
  // the wall behind: a block of pigeonholes with tags; the counter in front
  for (let y = FL - 160; y < FL - 78; y++) for (let x = x0 + 20; x < x0 + w - 20; x++) T.px(x, y, at(Wd, 0.6));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 18; c++) { const xx = x0 + 20 + c * 15, yy = FL - 158 + r * 19, hv = hash(c, r, 7);
    for (let j = 2; j < 18; j++) for (let i = 2; i < 14; i++) T.px(xx + i, yy + j, at(Wd, 0.1));
    if (hv < 0.65) { for (let q = 0; q < (hv < 0.3 ? 2 : 3); q++) T.ellipse(xx + 5 + q * 4, yy + 13, 2.4, 2.4, (x, y, u, v) => at(Wx, 0.9 + (u * 0.5 - v * 0.6 > 0.2 ? 0.6 : -0.3))); } else if (hv < 0.85) { for (let j = 0; j < 5; j++) for (let i = 0; i < 11; i++) T.px(xx + 3 + i, yy + 11 + j, at(Wx, j === 0 ? 1.1 : 0.6)); T.rect(xx + 7, yy + 11, 2, 5, at(E.carpet, 2.2)); }
    T.rect(xx + 4, yy + 18, 7, 1, at(Bz, 2.8)); }
  for (let r = 0; r <= 4; r++) for (let x = x0 + 18; x < x0 + w - 18; x++) { T.px(x, FL - 160 + r * 19, at(Wd, 4)); T.px(x, FL - 159 + r * 19, at(Wd, 2.2)); }
  for (let c = 0; c <= 18; c++) for (let y = FL - 160; y < FL - 82; y++) { T.px(x0 + 18 + c * 15, y, at(Wd, 2.2)); T.px(x0 + 19 + c * 15, y, at(Wd, 3.4)); }
  const TY = FL - 42;
  for (const px of [x0 + 10, x0 + w - 24, x0 + (w >> 1) - 7]) for (let y = FL - 160; y < TY; y++) for (let i = 0; i < 14; i++) T.px(px + i, y, at(Wd, 3 + (i < 3 ? -1.2 : i > 10 ? 1.4 : 0.2)));   // posts carry the rack down to the counter
  for (let j = 0; j < 6; j++) for (let x = x0; x < x0 + w; x++) T.px(x, TY + j, at(Wd, [5.2, 4.6, 3.6, 2.6, 1.6, 1][j]));
  for (let y = TY + 6; y < FL; y++) for (let x = x0 + 4; x < x0 + w - 4; x++) { const q = (x - x0 - 4) % 72; let t = 2.6; if (q < 3) t = 1.2; else if (q >= 69) t = 1.6; else if (y < TY + 9 || y > FL - 7) t = 3.4; else if (q === 3 || q === 68 || y === TY + 9 || y === FL - 7) t = 1.6; else if (q > 60) t = 3; T.px(x, y, at(Wd, t)); }
  for (let j = 0; j < 7; j++) for (let x = x0 + 4; x < x0 + w - 4; x++) T.px(x, FL - 7 + j, at(Wd, [1.6, 1.2, 1, 1, 0.8, 0.8, 0.6][j]));
  // on the counter: a desk bell, a ledger on a stand, a banker's lamp, an inkstand, a tray of cards
  T.ellipse(x0 + 40, TY - 1, 8, 7, (x, y, u, v) => (y < TY ? at(Bz, 3.6 + (u * 0.5 - v * 0.6 > 0.3 ? 1.6 : -0.8)) : 0)); T.rect(x0 + 39, TY - 10, 3, 3, at(Bz, 4.6)); T.rect(x0 + 32, TY - 2, 17, 2, at(Bz, 2.4));
  for (let j = 0; j < 4; j++) for (let i = 0; i < 34; i++) T.px(x0 + 84 + i, TY - 6 + j, at(Wx, i === 16 || i === 17 ? 0 : 0.6 + (j === 0 ? 0.8 : 0))); for (let j = 0; j < 4; j++) { T.px(x0 + 83, TY - 6 + j, at(E.carpet, 1.8)); T.px(x0 + 118, TY - 6 + j, at(E.carpet, 1.8)); }
  for (let k = 0; k < 8; k++) T.rect(x0 + 90 + k * 4, TY - 5, 2, 1, at(Dp, 1.4));
  K.lampG(T, x0 + 160, TY, { s: 1.4 }); K.pool(T, x0 + 160, TY - 26, 50, 36, 2, { dither: 0.5 });
  T.rect(x0 + 214, TY - 6, 6, 6, at(Dp, 1.6)); T.px(x0 + 219, TY - 6, at(Dp, 3)); for (let j = 0; j < 22; j++) T.px(x0 + 217 + (j >> 2), TY - 7 - j, at(Wx, 1.2 + (j % 4 === 0 ? -0.8 : 0)));
  for (let j = 0; j < 8; j++) for (let i = 0; i < 24; i++) T.px(x0 + 240 + i, TY - 8 + j, at(Wd, 2.6 + (j === 0 ? 1.4 : 0) + (i === 0 ? -0.8 : i === 23 ? 0.8 : 0))); for (let i = 0; i < 20; i++) T.px(x0 + 242 + i, TY - 9, at(Wx, 0.9)); }); }

export function bookMountain() { return mk(170, (T, cx) => { const FL = 166;
  const heaps = [[-130, 56, 22, 5], [-70, 46, 14, 6], [-12, 70, 30, 7], [54, 52, 18, 8], [110, 60, 26, 9]];
  for (const [dx, w, n, sd] of heaps) K.pile(T, cx + dx, FL, w, n, sd);
  { let y = FL, off = 0; for (let k = 0; k < 24; k++) { const bh = 4 + (k % 2); off += k > 5 ? 1.2 : 0; const bw = 42 - (k % 3) * 3, x = cx + 150 + Math.round(off) - (bw >> 1), set = BK[(k * 5) % BK.length]; for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) T.px(x + i, y - bh + j, at(j === 0 || j === bh - 1 || i < 2 ? set[0] : Wx, j === 0 || j === bh - 1 || i < 2 ? set[1] + (j === 0 ? 0.9 : j === bh - 1 ? -0.9 : -0.5) : 0.7 + (i === bw - 1 ? -0.4 : 0))); y -= bh; } }
  ladder(T, cx - 38, FL - 2, 130, 6, { w: 12, hooks: false, b: 4 });
  for (let j = 0; j < 30; j++) for (let i = 0; i < 40; i++) { const fr = i < 3 || i >= 37 || j < 3 || j >= 27; T.px(cx - 200 + i, FL - 30 + j, at(Wd, fr ? 3.4 : 2 + ((j - 3) % 7 === 6 ? -0.8 : 0))); }
  K.pile(T, cx - 180, FL - 30, 26, 6, 21); }); }

export function scrollRack() { return mk(260, (T, cx) => { const FL = 256, cw = 24, ch = 21, cols = 6, rows = 11, x0 = cx - cols * cw / 2, y0 = FL - rows * ch - 14;
  for (let y = y0; y < FL - 12; y++) for (let x = x0; x < x0 + cols * cw; x++) T.px(x, y, at(Wd, 0.5));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const hx = x0 + c * cw, hy = y0 + r * ch, hv = hash(c, r, 15), n = hv < 0.12 ? 0 : hv < 0.45 ? 1 : hv < 0.8 ? 2 : 3;
    for (let q = 0; q < n; q++) { const rr = n === 1 ? 7 : n === 2 ? 5 : 4, sx = hx + (n === 1 ? 12 : n === 2 ? 7 + q * 10 : 5 + q * 7), sy = hy + ch - 2 - rr - (n === 3 && q === 1 ? 6 : 0), cap = hash(c * 3 + q, r, 16);
      T.ellipse(sx, sy, rr, rr, (x, y, u, v) => { const d = Math.hypot(u, v), s2 = u * 0.5 - v * 0.6; return at(Wx, (d < 0.3 ? 0 : d < 0.55 ? 0.7 : 0.35) + (s2 > 0.3 ? 0.9 : s2 < -0.3 ? -0.3 : 0.2) + ((d > 0.55 && d < 0.7) ? -0.25 : 0)); });
      if (cap > 0.5 && rr >= 5) T.rect(sx - rr, sy + 1, rr * 2 - 1, 2, at(E.carpet, 2 + (cap > 0.8 ? 0.6 : 0))); }
    T.rect(hx + 8, hy + ch - 1, 8, 1, at(Bz, 3)); }
  for (let r = 0; r <= rows; r++) for (let x = x0 - 2; x < x0 + cols * cw + 2; x++) { T.px(x, y0 + r * ch - 1, at(Wd, 4.4)); T.px(x, y0 + r * ch, at(Wd, 2.6)); T.px(x, y0 + r * ch + 1, at(Wd, 1.4)); }
  for (let c = 0; c <= cols; c++) for (let y = y0 - 2; y < y0 + rows * ch + 2; y++) { T.px(x0 + c * cw - 1, y, at(Wd, 2.4)); T.px(x0 + c * cw, y, at(Wd, 3.6)); }
  for (let j = 0; j < 12; j++) for (let x = x0 - 6; x < x0 + cols * cw + 6; x++) T.px(x, FL - 12 + j, at(Wd, [4.6, 3.6, 2.6, 2.2, 2, 1.8, 1.6, 1.4, 1.2, 1, 0.8, 0.6][j]));
  for (let j = 0; j < 8; j++) for (let x = x0 - 6; x < x0 + cols * cw + 6; x++) T.px(x, y0 - 10 + j, at(Wd, [4.8, 4, 3, 2.4, 2, 1.6, 1.2, 0.8][j]));
  ladder(T, x0 + cols * cw + 10, FL - 2, 190, -8, { w: 12, hooks: false, b: 4 }); }); }

function busts(T, cx, yb, kind) { const mb = 4.4; const sh = yb - 34;
  // shoulders (a bust cut at the chest), neck, head with brow, nose, lips; hair or beard or laurel by kind
  const part = (parts, b, r) => puff(T, parts, Mb, b, { r });
  part([P([[cx - 17, yb], [cx - 17, sh + 14], [cx - 13, sh + 6], [cx - 6, sh + 1], [cx - 4, sh - 2], [cx + 4, sh - 2], [cx + 6, sh + 1], [cx + 13, sh + 6], [cx + 17, sh + 14], [cx + 17, yb]])], mb, 5);
  part([P([[cx - 5, sh + 1], [cx - 4, sh - 7], [cx + 4, sh - 7], [cx + 5, sh + 1]])], mb - 0.2, 2);
  part([Ee(cx, sh - 17, 7.4, 9.4), P([[cx - 5, sh - 12], [cx + 5, sh - 12], [cx + 3, sh - 6], [cx - 3, sh - 6]])], mb + 0.3, 3);
  T.rect(cx - 5, sh - 19, 3, 2, at(Mb, 1.2)); T.rect(cx + 2, sh - 19, 3, 2, at(Mb, 1.2)); T.rect(cx - 6, sh - 21, 5, 1, at(Mb, 2.2)); T.rect(cx + 1, sh - 21, 5, 1, at(Mb, 2.2));
  for (let j = 0; j < 7; j++) T.px(cx, sh - 19 + j, at(Mb, 6.4)); T.rect(cx - 1, sh - 12, 3, 1, at(Mb, 3)); T.rect(cx - 3, sh - 10, 7, 1, at(Mb, 2.6)); T.rect(cx - 2, sh - 9, 5, 1, at(Mb, 3.4));
  for (let j = 0; j < 9; j++) T.px(cx - 6, sh - 21 + j, at(Mb, 2.2));
  if (kind === 0) { part([P([[cx - 8, sh - 12], [cx - 6, sh - 3], [cx, sh + 1], [cx + 6, sh - 3], [cx + 8, sh - 12], [cx + 5, sh - 8], [cx, sh - 6], [cx - 5, sh - 8]])], mb - 0.3, 2); part([Ee(cx, sh - 24, 8, 4)], mb - 0.6, 2); }
  if (kind === 1) { part([Ee(cx, sh - 25, 8.4, 5)], mb + 0.4, 2); for (let k = 0; k < 6; k++) { T.px(cx - 8 + k * 3, sh - 26 + (k % 2), at(Mb, 6.4)); } }
  if (kind === 2) { part([P([[cx - 9, sh - 16], [cx - 8, sh - 27], [cx, sh - 31], [cx + 8, sh - 27], [cx + 9, sh - 16], [cx + 6, sh - 22], [cx - 6, sh - 22]])], mb - 0.5, 2); part([P([[cx - 7, sh + 2], [cx - 11, sh + 8], [cx - 3, sh + 6]]), P([[cx + 7, sh + 2], [cx + 11, sh + 8], [cx + 3, sh + 6]])], mb - 0.4, 1); } }
export function bustRow() { return mk(150, (T, cx) => { const FL = 146;
  for (let y = 10; y < FL; y++) for (let x = cx - 150; x < cx + 150; x++) T.px(x, y, at(E.stone, 2 + (x < cx - 146 ? -0.8 : x > cx + 146 ? 0.6 : 0) + (((y - 10) % 8) === 7 ? -0.9 : ((y - 10) % 8) === 0 ? 0.7 : 0) + ((x + (((y - 10) >> 3) & 1) * 24) % 48 === 0 ? -0.9 : 0)));
  for (const k of [-1, 0, 1]) { const nx = cx + k * 100, hw = 38, ys = 52, S = new Tx(160);
    K.paste(T, (() => { for (let y = 14; y < FL; y++) for (let x = nx - hw; x < nx + hw; x++) S.px(x, y, at(Dp, 1 + (x > nx + hw - 8 ? 0.4 : 0))); return S; })(), K.roundArch(nx, ys, hw), nx - hw, 14, nx + hw, FL);
    K.ring(T, 'round', nx, ys, hw, 6, FL, E.stone, 3.8, { seed: 30 + k });
    // the plinth: a moulded oak block with a brass name plate; the bust stands on it
    const py = FL - 8 - 40;
    for (let j = 0; j < 40; j++) for (let x = nx - 22; x < nx + 22; x++) { const u = (x - nx + 22) / 44; T.px(x, py + j, at(Wd, 3 + (u < 0.1 ? -1.2 : u > 0.9 ? 1.2 : 0) + (j < 3 ? 1.6 - j * 0.5 : j > 36 ? -1.2 : 0) + (j > 5 && j < 34 && (x === nx - 17 || x === nx + 17) ? -0.8 : 0))); }
    T.rect(nx - 10, py + 18, 20, 7, at(Bz, 3)); T.rect(nx - 10, py + 18, 20, 1, at(Bz, 4.6)); for (let q = 0; q < 4; q++) T.rect(nx - 7 + q * 4, py + 21, 3, 1, at(Bz, 1));
    for (let j = 0; j < 8; j++) for (let x = nx - 26; x < nx + 26; x++) T.px(x, FL - 8 + j, at(E.stone, [4.6, 3.6, 2.6, 2, 1.6, 1.4, 1.2, 1][j]));
    busts(T, nx, py, k + 1); } }); }
