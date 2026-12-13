import { mk, puff, P, Ee, bar, ringArc, chair, Tx, W, at, hash, cl, E, HP, lit, pool, Wd, Bz, Ir, Dp, Gd, Wx, Lt, Hl, Gs, BK, bookcase, shelfRow, book, ladder, rail, lampG, hangLamp, fillBox, globe, turned, pile, bundle, ironCol, panels, spr } from './_bgobj_kit.mjs';
import * as K from './_bgobj_kit.mjs';
const FLm = E.flame;
const FB = 0.6;

export function readingHearth() { return mk(200, (T, cx) => { const FL = 196, hw = 66, top = FL - 128;
  // the stone chimneypiece: jambs and a lintel in cut stone, a hearth slab, the opening 64 wide and 44 tall
  const stone = (x, y, w, h, b) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const r = Math.floor((y + j) / 8), ry = (y + j) % 8, off = (r & 1) * 12; let t = b + (hash(Math.floor((x + i + off) / 24), r, 5) > 0.8 ? 0.4 : hash(Math.floor((x + i + off) / 24), r, 5) < 0.2 ? -0.4 : 0); if (ry === 7) t -= 1.4; else if ((x + i + off) % 24 === 0) t -= 1.2; else if (ry === 0) t += 0.8; if (i === 0) t -= 0.5; if (i === w - 1) t += 0.5; T.px(x + i, y + j, at(Hl, t)); } };
  stone(cx - hw, top, 24, 128, 3.4); stone(cx + hw - 24, top, 24, 128, 3.6); stone(cx - hw, top, hw * 2, 24, 3.6);
  for (let y = top + 24; y < FL - 14; y++) for (let x = cx - hw + 24; x < cx + hw - 24; x++) { const br = ((y >> 2) + (((x + (((y >> 2) & 1) * 4)) >> 3))) % 5; T.px(x, y, at(Dp, 1.2 + (((y % 4) === 3 || (x + (((y >> 2) & 1) * 4)) % 8 === 0) ? -0.8 : 0.2) + (x > cx + 18 ? 0.4 : 0))); }
  for (let j = 0; j < 14; j++) for (let x = cx - hw - 12; x < cx + hw + 12; x++) T.px(x, FL - 14 + j, at(Hl, [4.4, 3.6, 2.8, 2.4, 2, 1.8, 1.6, 1.4, 1.2, 1, 0.8, 0.8, 0.6, 0.6][j]));
  // the mantel shelf, a candlestick each end, a small clock between
  for (let j = 0; j < 6; j++) for (let x = cx - hw - 10; x < cx + hw + 10; x++) T.px(x, top - 6 + j, at(Wd, [5, 4.4, 3.4, 2.4, 1.6, 1][j]));
  for (const dx of [-52, 52]) { T.rect(cx + dx - 3, top - 8, 7, 2, at(Bz, 3)); for (let j = 0; j < 12; j++) T.px(cx + dx, top - 9 - j, at(Bz, 3.4 + (j % 5 === 0 ? 0.8 : 0))), T.px(cx + dx + 1, top - 9 - j, at(Bz, 4.4)); T.rect(cx + dx - 3, top - 24, 7, 2, at(Bz, 3.4)); T.rect(cx + dx - 1, top - 34, 3, 10, at(Wx, 1.2)); }
  for (let j = 0; j < 20; j++) for (let i = -9; i <= 9; i++) T.px(cx + i, top - 26 + j, at(Wd, 3 + (i > 4 ? 1.2 : i < -5 ? -1 : 0) + (j === 0 ? 1.2 : 0))); T.ellipse(cx, top - 16, 6, 6, (x, y, u, v) => (Math.hypot(u, v) > 0.8 ? at(Bz, 3.6) : at(Wx, 0.9)));
  // the overmantel: an oak panel in a moulded frame carrying a gilt bell above an open book
  for (let y = top - 96; y < top - 30; y++) for (let x = cx - 50; x < cx + 50; x++) { const e = Math.min(x - cx + 50, cx + 49 - x, y - top + 96, top - 31 - y); T.px(x, y, at(Wd, e < 3 ? 3 + (e === 0 ? 1.2 : 0) + (x > cx ? 0.6 : -0.4) : e < 5 ? 1.6 : 2.2)); }
  K.bellBig(T, cx, top - 90, 26, Gd, 3, {}); for (let j = 0; j < 4; j++) { for (let i = 0; i < 24; i++) T.px(cx - 12 + i, top - 56 + j, at(Gd, i === 11 || i === 12 ? 0.8 : 1.8 + (j === 0 ? 0.8 : 0))); }
  // the fire: iron dogs, two logs, banked coals, flames kept low and warm
  for (const s of [-1, 1]) { for (let j = 0; j < 28; j++) { T.px(cx + s * 26, FL - 16 - j, at(Ir, 3)); T.px(cx + s * 26 + 1, FL - 16 - j, at(Ir, 4.4)); } T.ellipse(cx + s * 26, FL - 46, 3, 3, (x, y, u, v) => at(Ir, 3.6 + (u > 0 ? 1 : 0))); for (let i = 0; i < 12; i++) T.px(cx + s * (26 - (i >> 1) * 0) - (s * i), FL - 16, at(Ir, 3)); }
  for (const [x0, y0, x1, y1] of [[cx - 30, FL - 24, cx + 22, FL - 30], [cx - 20, FL - 34, cx + 28, FL - 38]]) { const n = x1 - x0; for (let i = 0; i < n; i++) { const y = Math.round(y0 + (y1 - y0) * i / n); for (let q = 0; q < 7; q++) T.px(x0 + i, y - q, at(E.bark, 2.4 + (q < 2 ? 1.4 : q > 4 ? -1.4 : 0) + (i % 9 < 2 ? -0.6 : 0))); } for (let q = 0; q < 7; q++) T.px(x0, y0 - q, at(FLm, 1 + (q < 3 ? 0.8 : 0))); }
  for (let x = cx - 24; x < cx + 20; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 18 + j, at(FLm, 0.8 + hash(x >> 1, j, 3) * 1.4));
  // flames: rounded tongues of unlike height and width, the tallest at the middle, a paler heart in each
  for (const [fx, h, wm, lean, tone] of [[cx - 16, 15, 4, -1, 0.2], [cx + 14, 18, 4, 1, 0.3], [cx - 6, 28, 6, -1, 0.5], [cx + 6, 22, 5, 1, 0.6], [cx - 1, 34, 6, 0, 0.9], [cx + 1, 17, 3, 1, 1.5], [cx - 9, 13, 3, 0, 1.4]]) for (let j = 0; j < h; j++) { const t = j / h, hw2 = Math.round(wm * (t < 0.3 ? 0.78 + t * 0.7 : Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.3) / 0.72, 2))))), sx = Math.round(Math.sin(t * 3 + fx) * lean * 1.4);
    for (let i = -hw2; i <= hw2; i++) T.px(fx + sx + i, FL - 36 - j, at(FLm, tone + (1 - t) * 1.3 + (Math.abs(i) <= hw2 * 0.4 ? 0.7 : 0) - (Math.abs(i) >= hw2 && hw2 > 2 ? 0.5 : 0))); }
  for (let x = cx - hw - 4; x < cx + hw + 4; x++) for (let j = 0; j < 8; j++) { if (j === 0 || j === 7 || x % 9 === 0) T.px(x, FL - 8 + j - 0, at(Bz, j === 0 ? 4.4 : 2.4)); }
  // a wing chair in profile, facing the fire: a leaning back with a wing, a rolled arm, a seat cushion, a skirt and turned feet, buttons on the back
  const chx = cx + hw + 36, G = E.grass; const part = (parts, b, r) => puff(T, parts, G, b, { r });
  part([P([[chx + 40, FL - 24], [chx + 38, FL - 86], [chx + 44, FL - 100], [chx + 62, FL - 98], [chx + 70, FL - 84], [chx + 62, FL - 24]])], 2.6, 6);
  part([P([[chx + 22, FL - 92], [chx + 34, FL - 104], [chx + 50, FL - 100], [chx + 48, FL - 56], [chx + 30, FL - 60]])], 2.9, 5);
  part([P([[chx - 2, FL - 24], [chx - 2, FL - 36], [chx + 44, FL - 38], [chx + 44, FL - 24]])], 2.4, 4);
  part([P([[chx + 2, FL - 38], [chx + 4, FL - 44], [chx + 40, FL - 44], [chx + 44, FL - 38]])], 3.2, 3);
  part([Ee(chx + 20, FL - 52, 22, 7), Ee(chx - 2, FL - 52, 7, 8)], 3, 4);
  for (const [bx, by] of [[chx + 52, FL - 84], [chx + 58, FL - 70], [chx + 52, FL - 56], [chx + 58, FL - 42]]) T.px(bx, by, at(Bz, 3.8));
  for (const lx of [chx + 2, chx + 56]) { for (let y = FL - 24; y < FL; y++) { T.px(lx, y, at(Wd, 2.4)); T.px(lx + 1, y, at(Wd, 3.6)); T.px(lx + 2, y, at(Wd, 3)); } }
}); }

export function candelabrum() { return mk(200, (T, cx) => { const FL = 196, top = FL - 150;
  // a tripod foot with paw feet, a turned stem, seven arms (a central candle and three each side), cups and candles
  for (const s of [-1, 1]) { for (let t = 0; t <= 24; t++) { const x = cx + s * t * 1.4, y = FL - 22 + Math.round(t * 0.7 + Math.sin(t / 24 * Math.PI) * -6); for (let q = 0; q < 3; q++) T.px(x, y + q, at(Bz, 3 + (q === 0 ? 1.4 : q === 2 ? -1.2 : 0))); } T.ellipse(cx + s * 34, FL - 3, 5, 3, (x, y, u, v) => at(Bz, 3 + (u > 0 ? 1.2 : -0.6))); }
  for (let j = 0; j < 6; j++) for (let x = cx - 6; x <= cx + 6; x++) T.px(x, FL - 28 + j, at(Bz, 3.2 + (x > cx + 2 ? 1.2 : x < cx - 3 ? -1 : 0) - j * 0.1));
  K.turned(T, cx, top + 20, FL - 28, 12, 3.2); for (let y = top + 8; y < top + 22; y++) T.px(cx, y, at(Bz, 3.4)), T.px(cx + 1, y, at(Bz, 4.4));
  const cup = (x, y, h) => { for (let j = 0; j < 4; j++) for (let i = -3 + (j >> 1); i <= 3 - (j >> 1); i++) T.px(x + i, y + j, at(Bz, 3.4 + (i > 1 ? 1.2 : -0.4))); T.rect(x - 1, y - 14, 3, 14, at(Wx, 1.1)); T.px(x + 1, y - 14, at(Wx, 1.8)); for (let j = 0; j < 7; j++) { const w2 = j < 2 ? 1 : j < 5 ? 1 : 0; for (let i = -w2; i <= w2; i++) T.px(x + i, y - 15 - j, at(FLm, 1.2 + (j < 2 ? 0.8 : j > 4 ? 0.2 : 1.6) + (i === 0 ? 0.6 : -0.2))); } };
  cup(cx, top + 8, 0);
  for (const s of [-1, 1]) for (const [yj, D, yc] of [[top + 54, 22, top + 22], [top + 74, 44, top + 24], [top + 94, 66, top + 28]]) { const n = 60; for (let i = 0; i <= n; i++) { const t = i / n * Math.PI / 2, x = cx + s * Math.round(D * Math.sin(t)), y = Math.round(yj - (yj - yc) * (1 - Math.cos(t))); for (let q = 0; q < 2; q++) T.px(x + q, y, at(Bz, 3.2 + (q ? 1.2 : -0.4))); }
    cup(cx + s * D, yc, 0); T.rect(cx - 2, yj - 2, 5, 5, at(Bz, 3.6)); }
  for (const [yy, ww] of [[top + 52, 10], [top + 72, 12], [top + 92, 14]]) for (let i = -ww / 2; i <= ww / 2; i++) T.px(cx + i, yy, at(Bz, 4.2)); }); }

export function ironStackBay() { return mk(334, (T, cx) => { const FL = 330, x0 = cx - 100, x1 = cx + 100;
  for (const [yt, yb] of [[FL - 308, FL - 206], [FL - 202, FL - 104], [FL - 100, FL]]) bookcase(T, x0 + 6, yt + 4, x1 - 6, yb - 0, { seed: 400 + yt, up: 4, top: 3, plinth: 3, near: true, mat: Ir, b: 2.8 });
  for (const yy of [FL - 206, FL - 104]) { for (let j = 0; j < 12; j++) for (let x = x0 - 6; x < x1 + 6; x++) T.px(x, yy + j, j === 0 ? at(Ir, 4.8) : j < 8 ? ((x - x0) % 12 < 2 ? at(Ir, 2.4) : at(E.verdigris, 1.4 + (((x - x0) / 12 | 0) % 2 ? 0.6 : 0) + (j === 1 ? 0.5 : 0))) : j === 8 ? at(Ir, 3.4) : at(Ir, 1.4)); for (let x = x0; x < x1; x += 16) for (let j = 0; j < 4; j++) T.px(x + 1, yy + 12 + j, at(Ir, 2.6)); }
  for (const px of [x0 - 6, x1 - 2]) for (let y = FL - 316; y < FL; y++) for (let i = 0; i < 8; i++) T.px(px + i, y, at(Ir, 3.4 + (i < 2 ? -1.2 : i > 5 ? 1.6 : 0.2)));
  for (let j = 0; j < 8; j++) for (let x = x0 - 8; x < x1 + 8; x++) T.px(x, FL - 322 + j, at(Ir, [5, 4.4, 3.4, 2.6, 2, 1.6, 1.2, 0.8][j]));
  // iron ladders up through each floor, on the left bay, and a hung lamp for each storey
  ladder(T, x0 + 40, FL - 106, 104, 0, { w: 12, hooks: false, b: 3.6 }); ladder(T, x1 - 60, FL - 210, 104, 0, { w: 12, hooks: false, b: 3.6 });
  for (const [lx, ly] of [[cx - 10, FL - 300], [cx + 30, FL - 194], [cx - 40, FL - 92]]) { for (let i = 0; i < 8; i++) T.px(lx + i, ly, at(Bz, 3)); K.lampG(T, lx + 11, ly - 3, { s: 0.8 }); } }); }

export function binderyBench() { return mk(150, (T, cx) => { const FL = 146, TY = FL - 40, x0 = cx - 115, x1 = cx + 115;
  for (let j = 0; j < 6; j++) for (let x = x0; x < x1; x++) T.px(x, TY + j, at(Wd, [5, 4.4, 3.4, 2.6, 1.8, 1.2][j]));
  for (const lx of [x0 + 6, x1 - 14]) for (let y = TY + 6; y < FL; y++) for (let i = 0; i < 8; i++) T.px(lx + i, y, at(Wd, 2.8 + (i < 2 ? -1 : i > 5 ? 1.2 : 0.2)));
  for (let y = TY + 6; y < TY + 12; y++) for (let x = x0 + 14; x < x1 - 14; x++) T.px(x, y, at(Wd, y === TY + 6 ? 1.2 : 2));
  for (let j = 0; j < 4; j++) for (let x = x0 + 14; x < x1 - 14; x++) T.px(x, FL - 24 + j, at(Wd, [3.6, 2.6, 1.6, 1][j]));
  for (let q = 0; q < 6; q++) { K.pile(T, x0 + 30 + q * 22, FL - 2, 18, 2 + (q % 3), 31 + q); }
  // a sewing frame: two posts, a crossbar, a bed, vertical tapes with a half-sewn book on them
  { const fx = x0 + 14; for (const px of [fx, fx + 50]) for (let y = TY - 72; y < TY; y++) for (let i = 0; i < 7; i++) T.px(px + i, y, at(Wd, 2.8 + (i < 2 ? -1 : i > 4 ? 1.2 : 0.2))); for (let j = 0; j < 6; j++) for (let x = fx - 2; x < fx + 59; x++) T.px(x, TY - 76 + j, at(Wd, [4.4, 3.6, 2.6, 2, 1.4, 1][j])); for (let j = 0; j < 8; j++) for (let x = fx + 2; x < fx + 54; x++) T.px(x, TY - 10 + j, at(Wd, [4.6, 3.6, 2.6, 2, 1.6, 1.2, 1, 0.8][j]));
    for (let k = 0; k < 6; k++) for (let y = TY - 70; y < TY - 10; y++) T.px(fx + 10 + k * 7, y, at(Wx, 0.8 + (y % 6 === 0 ? 0.4 : 0))); for (let j = 0; j < 14; j++) for (let i = 0; i < 40; i++) T.px(fx + 8 + i, TY - 28 + j, at(Wx, j === 0 ? 1.2 : 0.6 + (j % 4 === 3 ? -0.2 : 0))); for (let k = 0; k < 8; k++) T.px(fx + 12 + k * 5, TY - 26, at(Lt, 2.4)); }
  // a nipping press: two cheeks on a base, a wooden screw with a bar, a block of books under the platen
  { const px = cx - 12; for (let j = 0; j < 8; j++) for (let x = px - 28; x < px + 28; x++) T.px(x, TY - 8 + j, at(Wd, [4.2, 3.4, 2.6, 2.2, 1.8, 1.4, 1, 0.8][j])); for (const s of [-1, 1]) for (let y = TY - 66; y < TY - 8; y++) for (let i = 0; i < 8; i++) T.px(px + s * 20 - 4 + i, y, at(Wd, 3 + (i < 2 ? -1 : i > 5 ? 1.2 : 0.2)));
    for (let j = 0; j < 12; j++) for (let x = px - 28; x < px + 28; x++) T.px(x, TY - 74 + j, at(Wd, j < 2 ? 4.6 : j < 8 ? 3.2 : j < 11 ? 2.2 : 1.2)); for (let y = TY - 66; y < TY - 30; y++) for (let i = -3; i <= 3; i++) T.px(px + i, y, at(Wd, 3.2 + (i < 0 ? -1.2 : i > 0 ? 1 : 0.2) + ((y % 6) === 0 ? -0.8 : 0)));
    for (let x = px - 28; x < px + 34; x++) T.px(x, TY - 80, at(Wd, 3.6)), T.px(x, TY - 79, at(Wd, 2)); T.ellipse(px + 34, TY - 79, 3, 3, (x, y, u, v) => at(Wd, 3.6 + (u > 0 ? 1 : -0.6)));
    for (let j = 0; j < 8; j++) for (let x = px - 14; x < px + 14; x++) T.px(x, TY - 30 + j, at(Wd, 3.4 + (j === 0 ? 1 : 0))); for (let j = 0; j < 14; j++) for (let x = px - 12; x < px + 12; x++) T.px(x, TY - 22 + j, at(Wx, j === 0 || j === 13 ? 0.2 : 0.7)); }
  // a plough press at the right: a lying press with a cutting plough on its rails; a pot of paste, a knife, folders
  { const px = cx + 44; for (const fx of [px + 4, px + 60]) for (let y = TY - 8; y < TY; y++) for (let i = 0; i < 6; i++) T.px(fx + i, y, at(Wd, 2.6 + (i < 1 ? -1 : i > 4 ? 1 : 0))); for (let j = 0; j < 6; j++) for (let x = px; x < px + 70; x++) T.px(x, TY - 14 + j, at(Wd, [4.4, 3.4, 2.6, 2, 1.6, 1][j])); for (const sx of [px + 8, px + 54]) for (let y = TY - 34; y < TY - 14; y++) for (let i = 0; i < 5; i++) T.px(sx + i, y, at(Wd, 2.8 + (i < 1 ? -1 : i > 3 ? 1 : 0.2)));
    for (let x = px + 4; x < px + 66; x++) { T.px(x, TY - 36, at(Wd, 4)); T.px(x, TY - 35, at(Wd, 2)); } for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) T.px(px + 28 + i, TY - 44 + j, at(Wd, 3.4 + (j === 0 ? 1 : 0))); for (let j = 0; j < 6; j++) T.px(px + 33, TY - 36 + j - 6, at(Ir, 4)); for (let j = 0; j < 4; j++) for (let i = 0; i < 10; i++) T.px(px + 28 + i, TY - 48 + j * 0 + 0, 0);
    for (let j = 0; j < 5; j++) for (let i = -4; i <= 4; i++) T.px(px + 96 + i - 40, TY - 5 + j, at(Dp, 1.4 + (i > 1 ? 1.2 : 0) + (j === 0 ? 0.6 : 0))); } }); }
