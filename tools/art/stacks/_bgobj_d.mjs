import { mk, puff, P, Ee, bar, ringArc, chair, Tx, W, at, hash, cl, E, HP, lit, pool, Wd, Bz, Ir, Dp, Gd, Wx, Lt, Hl, Gs, BK, bookcase, shelfRow, book, ladder, rail, lampG, hangLamp, fillBox, globe, turned, pile, bundle, ironCol, panels, spr } from './_bgobj_kit.mjs';
import * as K from './_bgobj_kit.mjs';

export function bookWheel() { return mk(250, (T, cx) => { const FL = 246, R = 74, cy = FL - R - 44;
  // a frame of two uprights on a base carrying the axle; a great wheel: a felloe ring, eight spokes, a hub; eight level book rests hung from pins on the rim
  for (let j = 0; j < 14; j++) for (let x = cx - 70; x < cx + 70; x++) T.px(x, FL - 14 + j, at(Wd, [4.4, 3.6, 2.8, 2.2, 1.8, 1.4, 1.2, 1, 0.8, 0.8, 0.6, 0.6, 0.4, 0.4][j] - (x < cx - 64 ? 0.5 : 0)));
  for (const s of [-1, 1]) for (let y = cy - 4; y < FL - 14; y++) for (let i = 0; i < 12; i++) { const k = Math.min(1, (y - cy) / 40); T.px(cx + s * (10 + (y - cy) * 0.42) - 6 + i, y, at(Wd, 3 + (i < 2 ? -1.2 : i > 9 ? 1.2 : 0.2))); }
  for (let i = 0; i < 10; i++) { T.px(cx - 20 + i * 4, FL - 40 - Math.round(i * 0), 0); }
  ringArc(T, cx, cy, R, R, 7, Wd, 3.4);
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + 0.2; for (let t = 8; t < R - 7; t++) for (let q = -1; q <= 1; q++) T.px(Math.round(cx + Math.cos(a) * t - Math.sin(a) * q), Math.round(cy + Math.sin(a) * t + Math.cos(a) * q), at(Wd, 2.8 + (q > 0 ? 1.2 : q < 0 ? -1 : 0.2))); }
  T.ellipse(cx, cy, 11, 11, (x, y, u, v) => at(Wd, 3.2 + (u * 0.5 - v * 0.6 > 0.3 ? 1.4 : -0.8))); T.ellipse(cx, cy, 4, 4, (x, y, u, v) => at(Bz, 3.6 + (u > 0 ? 1 : -0.6)));
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + 0.2, px = Math.round(cx + Math.cos(a) * (R - 3)), py = Math.round(cy + Math.sin(a) * (R - 3));
    // the pin on the rim, a hanger down to a level tray, a book lying on it open
    T.rect(px - 1, py - 1, 3, 3, at(Bz, 4)); for (let j = 3; j < 13; j++) T.px(px, py + j, at(Bz, 3 + (j & 1))); for (let j = 0; j < 3; j++) for (let i = -12; i <= 12; i++) T.px(px + i, py + 13 + j, at(Wd, [4.4, 3, 1.8][j]));
    for (let j = 0; j < 3; j++) { for (let i = -9; i <= 9; i++) T.px(px + i, py + 10 + j, at(Wx, Math.abs(i) < 1 ? 0 : 0.6 + (j === 0 ? 0.8 : 0))); T.px(px - 10, py + 10 + j, at(E.carpet, 1.8)); T.px(px + 10, py + 10 + j, at(E.carpet, 1.8)); } }
  K.lampG(T, cx + 52, FL - 14, { s: 1.2 }); }); }

export function scribeStand() { return mk(150, (T, cx) => { const FL = 146;
  // a standing writing desk with a sloped top, a hutch of two shelves above, a stool at the side
  const x0 = cx - 70, x1 = cx + 52;
  for (const lx of [x0, x1 - 10]) for (let y = FL - 130; y < FL; y++) for (let i = 0; i < 10; i++) T.px(lx + i, y, at(Wd, 3 + (i < 2 ? -1.2 : i > 7 ? 1.2 : 0.2)));
  for (let y = FL - 126; y < FL - 62; y++) for (let x = x0 + 10; x < x1 - 10; x++) T.px(x, y, at(Wd, 0.7));
  for (const yb of [FL - 96, FL - 66]) { for (let j = 0; j < 4; j++) for (let x = x0 + 10; x < x1 - 10; x++) T.px(x, yb + j, at(Wd, [4.6, 3.4, 2.2, 1.4][j])); K.shelfRow(T, x0 + 11, x1 - 11, yb, 22, 140 + yb, { gap: 0.18 }); }
  for (let j = 0; j < 8; j++) for (let x = x0 - 4; x < x1 + 4; x++) T.px(x, FL - 138 + j, at(Wd, [5, 4.4, 3.4, 2.6, 1.8, 1.4, 1, 0.8][j]));
  for (let j = 0; j < 10; j++) for (let x = x0 - 6; x < x1 + 6; x++) T.px(x, FL - 58 + j, at(Wd, [5, 4.6, 4, 3.4, 2.8, 2.2, 1.8, 1.4, 1, 0.8][j] + (j < 3 ? 0 : 0)));
  for (let y = FL - 46; y < FL; y++) for (let x = x0 + 10; x < x1 - 10; x++) T.px(x, y, at(Wd, y === FL - 46 ? 1 : 1.8 + ((x - x0) % 40 < 2 ? -0.8 : 0)));
  for (let j = 0; j < 4; j++) for (let i = 0; i < 40; i++) T.px(x0 + 20 + i, FL - 62 + j, at(Wx, i === 19 || i === 20 ? 0 : 0.6 + (j === 0 ? 0.8 : 0)));
  T.rect(x0 + 70, FL - 66, 6, 6, at(Dp, 1.6)); T.px(x0 + 75, FL - 66, at(Dp, 3)); for (let j = 0; j < 20; j++) T.px(x0 + 73 + (j >> 2), FL - 67 - j, at(Wx, 1.2 + (j % 4 === 0 ? -0.8 : 0)));
  T.rect(x0 + 88, FL - 62, 7, 2, at(Bz, 3)); T.rect(x0 + 90, FL - 70, 3, 8, at(Wx, 1.2)); T.px(x0 + 91, FL - 72, at(FLm1(), 2)); T.px(x0 + 91, FL - 73, at(FLm1(), 1));
  const sx = x1 + 22; for (let j = 0; j < 4; j++) for (let i = -10; i <= 10; i++) T.px(sx + i, FL - 30 + j, at(Lt, 2 + (j === 0 ? 1 : 0) + (i > 6 ? 0.8 : 0))); for (const s of [-8, 8]) { K.turned(T, sx + s, FL - 26, FL, 4, 3); } for (let i = -8; i <= 8; i++) T.px(sx + i, FL - 12, at(Wd, 2)); }); }
const FLm1 = () => E.flame;

export function portraitConsole() { return mk(230, (T, cx) => { const FL = 226;
  // a wall bay: oak panelling and a short brass picture rail; the portrait hangs from two chains from the rail; a console table below with a lamp
  for (let y = FL - 222; y < FL - 44; y++) for (let x = cx - 70; x < cx + 70; x++) { const q = (x - cx + 70) % 28; T.px(x, y, at(Wd, 1.5 + (q === 0 ? -0.8 : q === 27 ? 0.5 : 0) + (y < FL - 214 ? 1.2 : 0))); }
  for (let x = cx - 74; x < cx + 74; x++) { T.px(x, FL - 214, at(Bz, 3.6)); T.px(x, FL - 213, at(Bz, 1.8)); }
  const fx = cx - 40, fy = FL - 190, fw = 80, fh = 122;
  for (const s of [-1, 1]) for (let y = FL - 212; y < fy; y++) T.px(cx + s * 26, y, at(Ir, 2 + (y & 1))); T.rect(cx - 28, FL - 215, 5, 4, at(Bz, 3.6)); T.rect(cx + 24, FL - 215, 5, 4, at(Bz, 3.6));
  for (let y = fy; y < fy + fh; y++) for (let x = fx; x < fx + fw; x++) { const e = Math.min(x - fx, fx + fw - 1 - x, y - fy, fy + fh - 1 - y); if (e < 7) T.px(x, y, at(Gd, e === 0 ? 0.8 : e < 2 ? 3 : e < 4 ? 2 : e < 5 ? 1.2 : 2.4 + (x > cx ? 0.8 : 0))); else T.px(x, y, at(E.earth, 0.8 + (y < fy + 30 ? 0.2 : 0))); }
  // the sitter: a robed archivist, body in oxblood, a pale collar, a hand on a closed book, face with brow, eyes, nose, a grey beard
  const bx = cx, by = fy + 60;
  T.poly([[bx - 30, fy + fh - 8], [bx - 26, by + 6], [bx - 12, by - 4], [bx + 12, by - 4], [bx + 26, by + 6], [bx + 30, fy + fh - 8]], (x, y) => at(E.carpet, 1.4 + (x > bx + 8 ? 0.8 : x < bx - 12 ? -0.5 : 0) + (((x - bx + 60) % 9 < 1) ? -0.5 : 0)));
  T.poly([[bx - 9, by - 4], [bx + 9, by - 4], [bx + 6, by + 8], [bx - 6, by + 8]], (x, y) => at(Wx, 0.9 + (x > bx ? 0.4 : 0)));
  T.ellipse(bx, by - 18, 10, 13, (x, y, u, v) => at(HP.skin, 2.2 + (u * 0.5 - v * 0.4 > 0.3 ? 1.2 : u < -0.5 ? -1 : 0)));
  T.ellipse(bx, by - 30, 11, 6, (x, y, u, v) => (y < by - 26 ? at(E.cloud, 4.2 + (u > 0 ? 0.6 : 0)) : 0));
  T.poly([[bx - 10, by - 14], [bx - 8, by - 4], [bx, by + 4], [bx + 8, by - 4], [bx + 10, by - 14], [bx + 6, by - 8], [bx, by - 6], [bx - 6, by - 8]], (x, y) => at(E.cloud, 4 + (x > bx ? 0.6 : 0)));
  T.rect(bx - 8, by - 25, 6, 2, at(Dp, 1.2)); T.rect(bx + 2, by - 25, 6, 2, at(Dp, 1.2));            // brows
  T.rect(bx - 7, by - 22, 5, 3, at(Wx, 1.6)); T.rect(bx + 2, by - 22, 5, 3, at(Wx, 1.6)); T.rect(bx - 5, by - 22, 2, 3, at(Dp, 0.3)); T.rect(bx + 4, by - 22, 2, 3, at(Dp, 0.3));
  for (let j = 0; j < 9; j++) T.px(bx + 1, by - 22 + j, at(HP.skin, 3.8)); T.rect(bx - 1, by - 14, 4, 1, at(HP.skin, 1)); T.px(bx - 2, by - 15, at(HP.skin, 1.4));  // nose
  for (let j = 0; j < 12; j++) for (let i = 1; i < 4; i++) T.px(bx - 10 + i, by - 24 + j, at(HP.skin, 1.5));   // the shaded cheek
  T.rect(bx - 5, by - 10, 11, 2, at(HP.skin, 1.1));   // under the lip and chin T.rect(bx - 2, by - 10, 5, 1, at(E.carpet, 2.4));
  T.rect(bx - 16, by + 24, 32, 22, at(Lt, 2.6)); T.rect(bx - 16, by + 24, 32, 2, at(Lt, 3.6)); T.rect(bx - 16, by + 44, 32, 2, at(Lt, 1.4)); T.rect(bx - 16, by + 30, 32, 2, at(Gd, 2.4)); T.ellipse(bx + 20, by + 22, 5, 4, (x, y, u, v) => at(HP.skin, 2.4 + (u > 0 ? 1 : -0.4)));
  // a brass plate under the frame
  T.rect(cx - 14, fy + fh + 4, 28, 7, at(Bz, 3)); T.rect(cx - 14, fy + fh + 4, 28, 1, at(Bz, 4.6)); for (let q = 0; q < 6; q++) T.rect(cx - 10 + q * 4, fy + fh + 7, 3, 1, at(Bz, 1));
  // the console: a narrow table with a turned pair of legs and a drawer, a lamp and a pair of books on it
  const TY = FL - 40; for (let j = 0; j < 5; j++) for (let x = cx - 64; x < cx + 64; x++) T.px(x, TY + j, at(Wd, [5, 4.2, 3.2, 2.2, 1.4][j]));
  for (let y = TY + 5; y < TY + 13; y++) for (let x = cx - 58; x < cx + 58; x++) T.px(x, y, at(Wd, y === TY + 5 ? 1.2 : 2.4)); T.rect(cx - 8, TY + 8, 16, 2, at(Bz, 3.4));
  for (const dx of [-56, 50]) K.turned(T, cx + dx, TY + 13, FL - 1, 8, 3);
  for (let j = 0; j < 3; j++) { for (let i = 0; i < 22; i++) T.px(cx - 54 + i, TY - 3 + j, at(BK[4][0], BK[4][1] + (j === 0 ? 0.8 : 0))); for (let i = 0; i < 18; i++) T.px(cx - 52 + i, TY - 6 + j, at(BK[10][0], BK[10][1] + (j === 0 ? 0.8 : 0))); }
  K.lampG(T, cx + 36, TY, { s: 1.3 }); }); }

export function archivistThrone() { return mk(240, (T0, cx) => { const T = new Tx(240), FL = 236;
  // a high-backed oak chair: turned legs with stretchers, a studded oxblood seat and back panel, arms on turned posts, a crest of a bell over an open book
  const hw = 36;
  for (const s of [-1, 1]) for (let y = FL - 176; y < FL; y++) for (let i = 0; i < 9; i++) T.px(cx + s * hw - (s > 0 ? 8 : 0) + i, y, at(Wd, 3 + (i < 2 ? -1.2 : i > 6 ? 1.4 : 0.2) + ((y - FL) % 30 === 0 ? -0.8 : 0)));
  for (let y = FL - 170; y < FL - 40; y++) for (let x = cx - hw + 9; x < cx + hw - 8; x++) { const e = Math.min(x - cx + hw - 9, cx + hw - 9 - x, y - FL + 170); T.px(x, y, at(e < 3 ? Wd : E.carpet, e < 3 ? 2.2 + (e === 0 ? 1.4 : 0) : 1.6 + (x > cx + 8 ? 0.7 : 0) + (y < FL - 160 ? 0.4 : 0))); }
  for (let y = FL - 160; y < FL - 50; y += 12) for (let x = cx - hw + 14; x < cx + hw - 12; x += 12) { T.rect(x, y + 4, 2, 2, at(Bz, 4)); }
  for (let j = 0; j < 18; j++) for (let x = cx - hw - 4; x < cx + hw + 5; x++) { const e = Math.min(j, 17 - j); T.px(x, FL - 188 + j, at(Wd, 3.2 + (j < 2 ? 1.6 : j > 14 ? -1.4 : 0) + (x > cx + 20 ? 0.6 : 0))); }
  K.bellBig(T, cx, FL - 206, 22, Bz, 3.6, {}); for (let j = 0; j < 3; j++) for (let i = 0; i < 18; i++) T.px(cx - 9 + i, FL - 178 + j, at(Gd, i === 8 || i === 9 ? 0.8 : 2.4 + (j === 0 ? 0.8 : 0)));
  for (let j = 0; j < 4; j++) for (let x = cx - hw; x < cx + hw + 1; x++) T.px(x, FL - 76 + j, at(Wd, [4.4, 3.4, 2.4, 1.4][j]));
  for (let j = 0; j < 10; j++) for (let x = cx - hw + 5; x < cx + hw - 4; x++) T.px(x, FL - 70 + j, at(E.carpet, [3, 2.2, 1.8, 1.6, 1.6, 1.4, 1.4, 1.2, 1, 0.8][j] + (x > cx + 20 ? 0.5 : 0)));
  for (const s of [-1, 1]) { const ax = cx + s * (hw + 2); K.turned(T, ax, FL - 98, FL - 74, 6, 3); for (let j = 0; j < 7; j++) for (let i = -6; i <= 6; i++) T.px(ax + i, FL - 106 + j, at(Wd, [5, 4.4, 3.4, 2.6, 2, 1.4, 1][j] + (i > 3 ? 0.4 : 0))); T.ellipse(ax, FL - 103, 7, 4, (x, y, u, v) => at(Wd, 3.6 + (u * 0.5 - v * 0.6 > 0.3 ? 1.4 : -0.6))); }
  for (const dx of [-hw + 2, hw - 6]) K.turned(T, cx + dx + 2, FL - 74, FL, 8, 3);
  for (let x = cx - hw; x < cx + hw; x++) { T.px(x, FL - 24, at(Wd, 3.4)); T.px(x, FL - 23, at(Wd, 1.6)); }
  // shorten the legs: the band between the seat's underside and the stretcher holds only posts, so cut 44 rows out of it (a seat 32 over the floor)
  for (let y = 0; y < 240; y++) { if (y >= FL - 60 && y < FL - 16) continue; const ny = y < FL - 60 ? y + 44 : y; for (let x = 0; x < W; x++) { const c = T.d[y * W + x]; if (c >>> 24) T0.d[ny * W + x] = c; } }
  // a footstool and a small table with a lamp
  const fx = cx + hw + 22; for (let j = 0; j < 6; j++) for (let i = 0; i < 40; i++) T0.px(fx + i, FL - 18 + j, at(E.carpet, [3, 2.2, 1.8, 1.6, 1.2, 0.8][j] + (i > 34 ? 0.5 : 0))); for (const s of [2, 34]) K.turned(T0, fx + s + 2, FL - 12, FL, 5, 3);
  const tx = cx - hw - 62; for (let j = 0; j < 4; j++) for (let i = -22; i <= 22; i++) T0.px(tx + i, FL - 62 + j, at(Wd, [5, 4, 2.6, 1.4][j])); K.turned(T0, tx - 14, FL - 58, FL, 6, 3); K.turned(T0, tx + 14, FL - 58, FL, 6, 3); K.lampG(T0, tx, FL - 62, { s: 1.2 }); }); }

export function bookHoist() { return mk(312, (T, cx) => { const FL = 308, hw = 52, top = FL - 296;
  // two oak posts, a back board, a head beam carrying two pulley wheels on iron axles; a basket cage on a four-part sling, a counterweight on the other fall of the rope
  for (let y = top + 10; y < FL - 6; y++) for (let x = cx - hw + 10; x < cx + hw - 10; x++) T.px(x, y, at(Wd, 0.6 + (((x - cx) % 14) === 0 ? -0.4 : 0)));
  for (const s of [-1, 1]) for (let y = top; y < FL; y++) for (let i = 0; i < 14; i++) T.px(cx + s * hw - (s > 0 ? 14 : 0) + i, y, at(Wd, 3 + (i < 3 ? -1.2 : i > 10 ? 1.4 : 0.2) + (((y - FL) % 48) === 0 ? -0.8 : 0)));
  for (let j = 0; j < 14; j++) for (let x = cx - hw - 6; x < cx + hw + 6; x++) T.px(x, top - 10 + j, at(Wd, [5, 4.4, 3.6, 3, 2.6, 2.4, 2.2, 2, 1.8, 1.6, 1.4, 1.2, 1, 0.8][j]));
  for (let j = 0; j < 12; j++) for (let x = cx - hw - 4; x < cx + hw + 4; x++) T.px(x, FL - 6 + j - 6 + 0, 0);
  for (let j = 0; j < 8; j++) for (let x = cx - hw - 6; x < cx + hw + 6; x++) T.px(x, FL - 8 + j, at(Wd, [4.4, 3.4, 2.6, 2, 1.6, 1.2, 1, 0.8][j]));
  const wl = cx - 22, wr = cx + 22, wy = top + 14;
  for (const wx of [wl, wr]) { T.rect(wx - 8, top + 3, 16, 5, at(Wd, 2.8)); ringArc(T, wx, wy, 10, 10, 3, Ir, 3.4); T.ellipse(wx, wy, 2, 2, (x, y, u, v) => at(Bz, 4)); for (const a of [0, 1.05, 2.1]) for (let t = 2; t < 9; t++) T.px(Math.round(wx + Math.cos(a) * t), Math.round(wy + Math.sin(a) * t), at(Ir, 3)), T.px(Math.round(wx - Math.cos(a) * t), Math.round(wy - Math.sin(a) * t), at(Ir, 3)); }
  // the rope: left fall of the wheel 1 goes down to the basket; over the wheels to the right fall; down to the counterweight; a hand rope hangs at the right
  const rope = (x, y0, y1, b = 4.4) => { for (let y = y0; y < y1; y++) { T.px(x, y, at(Wx, b - 3.4 + ((y >> 1) & 1) * 0.6)); T.px(x + 1, y, at(E.earth, 4)); } };
  for (let t = 0; t <= 44; t++) { const x = wl + Math.round(t), y = wy - 10 - 0; if (x <= wr) T.px(x, y, at(E.earth, 4.6)), T.px(x, y + 1, at(E.earth, 3)); }
  const by = FL - 150; rope(wl - 10, wy, by - 18); rope(wr + 10, wy, FL - 120);
  for (const s of [-1, 1]) for (let t = 0; t <= 18; t++) T.px(wl - 10 + Math.round(s * t * 0.9) + (s < 0 ? 0 : 0), by - 18 + t * 1, at(E.earth, 4));
  for (let j = 0; j < 36; j++) for (let i = 0; i < 40; i++) { const x = wl - 30 + i, fr = i < 3 || i >= 37 || j < 3 || j >= 33 || j === 16; T.px(x, by + j, at(Wd, fr ? 3.6 + (i === 0 ? -1 : i === 39 ? 1 : 0) : 1.4 + (j < 16 ? 0.8 : 0))); }
  for (let x = wl - 28; x < wl + 8; x += 5) { for (let q = 0; q < 12; q++) T.px(x + 1, by + 4 + q, at(Wd, 2.4)); }
  K.pile(T, wl - 10, by + 3 + 0, 28, 3, 77); T.rect(wl - 30, by + 15, 40, 1, at(Bz, 3)); T.rect(wl - 30, by + 31, 40, 1, at(Bz, 3));
  for (let j = 0; j < 30; j++) for (let i = 0; i < 18; i++) { const fr = i < 2 || i >= 16 || j < 2 || j >= 28; T.px(wr + 4 + i - 12 + 12, FL - 120 + j, at(E.stone, fr ? 3 : 2.4 + (j < 2 ? 1 : 0))); }
  for (let y = wy; y < FL - 90; y++) T.px(wr + 22, y, 0);
  // the hand rope: a long fall at the right with a loop at hand height tied off to an iron cleat on the post
  rope(wr + 16, wy, FL - 70, 4.2); for (let j = 0; j < 5; j++) T.px(wr + 15 + (j & 1) * 2, FL - 70 + j, at(Wx, 1.6)); T.rect(cx + hw - 12, FL - 74, 9, 3, at(Ir, 4)); T.rect(cx + hw - 10, FL - 71, 5, 2, at(Ir, 2.6)); }); }

export function libraryStepsB() { return mk(130, (T, cx) => { const FL = 126, n = 5, rise = 16, run = 15, x0 = cx - 50;
  // side-on: a raked stringer, five treads of oak with a nosing, a post and a rail at the head, a back strut, and brass casters at the foot
  for (let k = 0; k < n; k++) { const y = FL - 6 - (k + 1) * rise + 0, x = x0 + k * run; for (let j = 0; j < 4; j++) for (let i = 0; i < 70 - k * run; i++) T.px(x + i, y + j, at(Wd, [5, 4.4, 3.4, 2.4][j] - (i < 2 ? 0.4 : 0))); for (let j = 4; j < rise; j++) for (let i = 0; i < 3; i++) T.px(x + i + (n - k) * 0, y + j, at(Wd, 2.6 + (i === 2 ? 1 : 0))); }
  for (let t = 0; t < 80; t++) { const x = x0 - 2 + Math.round(t * (n * run) / 80), y = FL - 8 - Math.round(t * (n * rise) / 80); for (let q = 0; q < 5; q++) T.px(x, y + q, at(Wd, 3 + (q === 0 ? 1.4 : q === 4 ? -1.4 : 0))); }
  const top = FL - 6 - n * rise;
  for (let y = top - 38; y < FL - 6; y++) for (let i = 0; i < 5; i++) T.px(x0 + n * run + 54 + i - 4, y, at(Wd, 3 + (i < 1 ? -1.2 : i > 3 ? 1.4 : 0.2)));
  for (let y = top - 34; y < top; y++) for (let i = 0; i < 4; i++) T.px(x0 + n * run - 12 + i + 2, y, at(Wd, 3 + (i < 1 ? -1 : i > 2 ? 1.2 : 0.2)));
  for (let j = 0; j < 5; j++) for (let x = x0 + n * run - 12; x < x0 + n * run + 54; x++) T.px(x, top - 38 + j, at(Wd, [5, 4.2, 3.2, 2.4, 1.6][j]));
  T.ellipse(x0 + n * run - 10, top - 38, 4, 4, (x, y, u, v) => at(Bz, 3.8 + (u * 0.5 - v * 0.6 > 0.2 ? 1.2 : -0.6))); T.ellipse(x0 + n * run + 50, top - 38, 4, 4, (x, y, u, v) => at(Bz, 3.8 + (u * 0.5 - v * 0.6 > 0.2 ? 1.2 : -0.6)));
  for (let j = 0; j < 4; j++) for (let x = x0 + n * run - 12; x < x0 + n * run + 54; x++) T.px(x, top + j, at(Wd, [5, 4.2, 3, 2][j]));
  for (let y = top + 4; y < FL - 6; y++) for (let x = x0 + n * run + 4; x < x0 + n * run + 54; x++) T.px(x, y, at(Wd, 1.2 + (x > x0 + n * run + 48 ? 1 : 0) + ((y - top) % 16 === 0 ? 0.8 : 0)));
  for (const wx of [x0 + 4, x0 + n * run + 8, x0 + n * run + 48]) { T.ellipse(wx, FL - 3, 4, 4, (x, y, u, v) => at(Bz, 2.8 + (u * 0.5 - v * 0.6 > 0.2 ? 1.2 : -0.8))); T.px(wx, FL - 3, at(Dp, 1)); } }); }

export function bellPost() { return mk(250, (T, cx) => { const FL = 246, px = cx - 36;
  for (let j = 0; j < 12; j++) for (let x = px - 24; x < px + 24; x++) T.px(x, FL - 12 + j, at(Wd, [4.4, 3.6, 2.8, 2.4, 2, 1.8, 1.6, 1.4, 1.2, 1, 0.8, 0.6][j] - (x < px - 18 ? 0.5 : 0)));
  for (let y = FL - 236; y < FL - 12; y++) for (let i = 0; i < 18; i++) T.px(px - 9 + i, y, at(Wd, 3 + (i < 3 ? -1.2 : i > 14 ? 1.4 : 0.2) + (((y - FL) % 56) === 0 ? -0.8 : 0)));
  for (let j = 0; j < 6; j++) for (let x = px - 12; x < px + 12; x++) T.px(x, FL - 244 + j, at(Wd, [4.8, 4, 3.2, 2.4, 1.6, 1][j]));
  for (let j = 0; j < 8; j++) for (let x = px + 9; x < px + 112; x++) T.px(x, FL - 232 + j, at(Wd, [5, 4.4, 3.4, 2.6, 2, 1.6, 1.2, 0.8][j]));
  for (let t = 0; t < 54; t++) { const x = px + 9 + Math.round(t * 1.5), y = FL - 200 + Math.round(t * -0.5) - 0; for (let q = 0; q < 7; q++) T.px(x, y + q - 6 + 0, at(Wd, 3 + (q < 2 ? 1.4 : q > 4 ? -1.2 : 0))); }
  for (let t = 0; t < 36; t++) { const x = px + 9 + t, y = FL - 164 - Math.round(t * 1.0); }
  const bx = px + 78; K.bellBig(T, bx, FL - 196, 56, E.bronze, 3.6, { verd: true });
  for (let j = 0; j < 6; j++) T.px(bx - 3, FL - 224 + j, at(Ir, 3)), T.px(bx + 3, FL - 224 + j, at(Ir, 3)); for (let x = bx - 8; x <= bx + 8; x++) T.px(x, FL - 226, at(Wd, 3)), T.px(x, FL - 225, at(Wd, 1.6));
  for (let y = FL - 138; y < FL - 70; y++) T.px(bx + 1, y, at(Wx, 1 + ((y >> 1) & 1) * 0.5)), T.px(bx, y, at(E.earth, 4)); for (let j = 0; j < 8; j++) for (let i = -3; i <= 3; i++) if (Math.abs(i) + (j >> 1) < 5) T.px(bx + i, FL - 70 + j, at(E.earth, 3.6 + (i > 0 ? 1 : -0.5)));
  T.rect(px - 4, FL - 120, 9, 14, at(Bz, 3)); T.rect(px - 4, FL - 120, 9, 1, at(Bz, 4.6)); for (let q = 0; q < 4; q++) T.rect(px - 2 + (q & 1) * 0, FL - 117 + q * 2, 5, 1, at(Bz, 1)); }); }

export function sortingTable() { return mk(130, (T, cx) => { const FL = 126, TY = FL - 38, x0 = cx - 130, x1 = cx + 130;
  for (let j = 0; j < 6; j++) for (let x = x0; x < x1; x++) T.px(x, TY + j, at(Wd, [5, 4.4, 3.4, 2.6, 1.8, 1.2][j]));
  for (const lx of [x0 + 8, x0 + 124, x1 - 16]) for (let y = TY + 6; y < FL; y++) for (let i = 0; i < 8; i++) T.px(lx + i, y, at(Wd, 2.8 + (i < 2 ? -1 : i > 5 ? 1.2 : 0.2)));
  for (let y = TY + 6; y < TY + 12; y++) for (let x = x0 + 14; x < x1 - 14; x++) T.px(x, y, at(Wd, y === TY + 6 ? 1.2 : 2));
  for (let j = 0; j < 4; j++) for (let x = x0 + 14; x < x1 - 14; x++) T.px(x, FL - 22 + j, at(Wd, [3.6, 2.6, 1.6, 1][j]));
  // unsorted heaps on the left, sorted trays in the middle (labelled), a tall stack and a ticket box on the right
  K.pile(T, x0 + 34, TY, 40, 11, 61); K.pile(T, x0 + 84, TY, 30, 5, 62);
  for (let k = 0; k < 5; k++) { const tx = x0 + 120 + k * 24; for (let j = 0; j < 14; j++) for (let i = 0; i < 22; i++) { const fr = i < 2 || i >= 20 || j < 2 || j >= 12; T.px(tx + i, TY - 14 + j, at(Wd, fr ? 3 : 1.4 + (j > 6 ? 0.4 : 0))); }
    for (let q = 0; q < 4; q++) { const set = BK[(k * 3 + q * 2) % BK.length]; for (let j = 0; j < 10; j++) for (let i = 0; i < 4; i++) T.px(tx + 3 + q * 4 + i - (q > 0 ? q - 0 : 0) * 0, TY - 12 + j + 0, at(set[0], set[1] + (i === 0 ? -0.6 : i === 3 ? 0.8 : 0))); }
    T.rect(tx + 6, TY - 7, 10, 5, at(Wx, 0.8)); for (let q = 0; q < 3; q++) T.rect(tx + 7 + q * 3, TY - 5, 2, 1, at(Dp, 1.2)); }
  K.pile(T, x1 - 36, TY, 22, 20, 63); T.rect(x1 - 70, TY - 14, 18, 14, at(Wd, 2.6)); T.rect(x1 - 70, TY - 14, 18, 2, at(Wd, 4)); T.rect(x1 - 66, TY - 8, 10, 4, at(Wx, 0.8));
  K.lampG(T, x0 + 90, TY, { s: 1.2 }); K.pool(T, x0 + 90, TY - 24, 40, 30, 2, { dither: 0.5 }); }); }
