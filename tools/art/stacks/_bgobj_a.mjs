// The Long Library: bgobj roster (30 monumental background objects; feet at the bottom centre; 1 m = 37 px, Straker 64)
//  1 giant_globe        a terrestrial globe 150 px across in a horizon ring on turned legs, brass meridian
//  2 armillary          an armillary sphere of brass rings on a baluster stand
//  3 ladder_bay         a bay of cases to the cornice, a brass rail and a rolling ladder (rung every 16)
//  4 card_catalogue     a catalogue cabinet 10 x 10 drawers, labels, pulls, a few drawn out, a lamp on top
//  5 spiral_stair       iron spiral stair, 16 px risers, a landing and a rail
//  6 desk_bank          three reading desks between partitions with lamps, books and chairs
//  7 map_easel          a great map on an A-frame easel with a ledge, pointer and lamp
//  8 printing_press     a screw press: cheeks, head, screw and bar, platen, bed and rounce; an ink table
//  9 chained_stall      a stall of slope desks with chained books and a chain rod
// 10 gallery_bay        two storeys of case with a gallery on posts and corbels, balustrade, lamps
// 11 clock_bay          a tall-case clock between two low cases
// 12 orrery             a table orrery: a sun, arms, planets on a stand
// 13 telescope_stand    a brass refractor on a tripod before a lancet window
// 14 great_window       a traceried window of two lancets and a rose, blue glass
// 15 clerk_counter      the librarian's counter: flap, bell, ledger, lamp, pigeonholes behind
// 16 book_mountain      heaps and a leaning tower of books, a crate and a ladder
// 17 scroll_rack        a tall rack of scroll pigeonholes with a ladder
// 18 bust_row           three marble busts of scholars on plinths with name plates
// 19 reading_hearth     a chimneypiece with a banked fire, an overmantel, a fender and a wing chair
// 20 candelabrum        a standing seven-branch candelabrum of brass on a tripod foot
// 21 iron_stack_bay     a three-storey cast-iron stack bay with glass floors and ladders
// 22 bindery_bench      a binder's bench: sewing frame, press, plough, boards, hides
// 23 book_wheel         a reading wheel: a great wheel with eight book rests on a desk stand
// 24 scribe_stand       a high scribe's desk with a stool, quills, ink, a candle
// 25 portrait_console   a great portrait on cords from a rail over a console with a lamp
// 26 archivist_throne   a tall carved oak chair with a book-and-bell crest
// 27 book_hoist         a dumb-waiter frame: pulleys, rope, a basket and a counterweight
// 28 library_steps      wheeled steps of five treads with a rail
// 29 bell_post          a bell on a bracketed oak post with a pull rope
// 30 sorting_table      a long table with sorted piles, trays and labels
import { mk, ringArc, chair, Tx, W, at, hash, cl, E, lit, pool, Wd, Bz, Ir, Dp, Gd, Wx, Lt, Hl, Gs, BK, bookcase, shelfRow, book, ladder, rail, lampG, hangLamp, fillBox, globe, turned, pile, bundle, ironCol, panels } from './_bgobj_kit.mjs';
import * as K from './_bgobj_kit.mjs';
const S = 256; // cx

export function giantGlobe() { return mk(300, (T, cx) => { const FL = 296, r = 75, cy = FL - r - 62;
  for (const dx of [r * 0.45, -r * 0.45]) turned(T, Math.round(cx + dx), cy, FL - 4, 9, 2.2);
  globe(T, cx, cy, r, { seed: 3, tilt: 0.36, lb: 3, sb: 1.6 });
  ringArc(T, cx, cy, r + 5, r + 5, 3, Bz, 3.2);
  for (const s of [-1, 1]) turned(T, Math.round(cx + s * (r + 12)), cy, FL - 4, 11, 3);
  for (let x = cx - r - 20; x <= cx + r + 20; x++) for (let j = 0; j < 9; j++) T.px(x, cy - 4 + j, at(Wd, [5, 4.4, 3.6, 3, 2.6, 2.2, 1.8, 1.2, 0.6][j]));
  for (let x = cx - r - 14; x <= cx + r + 14; x++) for (let j = 0; j < 5; j++) T.px(x, FL - 44 + j, at(Wd, [4, 3.2, 2.4, 1.6, 1][j]));
  for (let j = 0; j < 10; j++) T.px(cx, cy - r - 6 - j, at(Bz, 3)); T.rect(cx - 2, cy - r - 12, 5, 3, at(Bz, 4.4)); T.ellipse(cx, cy - r - 16, 3, 3, (x, y, u, v) => at(Bz, 3.8 + (u > 0 ? 0.8 : -0.4)));
  for (const s of [-1, 1]) { T.rect(cx + s * (r + 12) - 6, FL - 6, 13, 4, at(Wd, 1.6)); T.rect(cx + s * (r * 0.45) - 5, FL - 6, 11, 4, at(Wd, 1.4)); }
  // brass hour dial on the horizon ring, in front
  for (let a = 0; a < 40; a++) { const x = cx - r + 6 + Math.round(a * (2 * r - 12) / 40); if (a % 5 === 0) T.rect(x, cy - 3, 1, 6, at(Bz, 4)); } }); }

export function armillary() { return mk(250, (T, cx) => { const FL = 246, r = 66, cy = FL - r - 50, tilt = 0.5;
  // stand: a baluster, a plinth and three scrolled feet
  K.turned(T, cx, cy + r * 0.5, FL - 12, 16, 2.8);
  for (let j = 0; j < 12; j++) for (let x = cx - 26 + j; x <= cx + 26 - j; x++) T.px(x, FL - 12 + j, at(Wd, 3.4 - j * 0.15 - (x < cx - 6 ? 0.8 : 0) + (x > cx + 12 ? 0.6 : 0)));
  for (let j = 0; j < 6; j++) for (let x = cx - 34; x < cx + 34; x++) T.px(x, FL - 6 + j, at(Wd, [4, 3.2, 2.4, 1.8, 1.2, 0.8][j]));
  // the rings: a meridian circle, two colures as narrow ellipses, a horizon band edge-on, an equator and an ecliptic at the polar axis's tilt
  ringArc(T, cx, cy, r, r, 3, Bz, 3.2); ringArc(T, cx, cy, r * 0.46, r * 0.94, 2, Bz, 2.8); ringArc(T, cx, cy, r * 0.82, r * 0.5, 2, Bz, 3, { a0: 0, a1: Math.PI * 2 });
  for (let x = cx - r - 12; x <= cx + r + 12; x++) for (let j = 0; j < 4; j++) T.px(x, cy + 2 + j, at(Bz, [4.6, 3.4, 2.4, 1.4][j]));
  const ax = Math.sin(tilt), ay = Math.cos(tilt);
  for (let t = -r - 12; t <= r + 12; t++) { T.px(Math.round(cx + ax * t), Math.round(cy - ay * t), at(Bz, 4)); T.px(Math.round(cx + ax * t) + 1, Math.round(cy - ay * t), at(Bz, 2.2)); }
  for (let t = -r * 0.96; t <= r * 0.96; t++) { const x = Math.round(cx + ay * t), y = Math.round(cy + ax * t); for (let q = 0; q < 3; q++) T.px(x, y + q - 1, at(Bz, 3.2 + (q === 0 ? 1.2 : q === 2 ? -1.2 : 0))); }
  for (let t = -r * 0.9; t <= r * 0.9; t++) { const x = Math.round(cx + Math.cos(tilt + 0.41) * t), y = Math.round(cy + Math.sin(tilt + 0.41) * t); for (let q = 0; q < 4; q++) T.px(x, y + q - 1, at(Gd, 2 + (q === 0 ? 1.2 : q === 3 ? -1 : 0))); }
  globe(T, cx, cy, 11, { seed: 4, tilt: 0.3 }); T.ellipse(cx + Math.round(ax * (r + 12)), cy - Math.round(ay * (r + 12)), 3, 3, (x, y, u, v) => at(Gd, 3.2 + (u > 0 ? 1 : 0))); }); }

export function ladderBay() { return mk(316, (T, cx) => { const x0 = cx - 110, FL = 312;
  bookcase(T, x0, 14, cx + 110, FL, { seed: 71, up: 5, top: 7, plinth: 8, near: true, b: 3 });
  rail(T, x0 + 6, cx + 104, 46, 56);
  ladder(T, cx + 6, FL - 12, 258, 10, { w: 16, wheels: true, b: 4.2 });
  for (let x = x0 + 6; x < cx + 104; x++) { T.px(x, 44, at(Bz, 4.8)); T.px(x, 47, at(Bz, 1.8)); }
  for (const hx of [cx + 17, cx + 33]) { T.rect(hx - 2, 40, 5, 4, at(Bz, 3.6)); T.rect(hx - 2, 48, 5, 2, at(Bz, 3)); T.ellipse(hx, 46, 3.4, 3.4, (x, y, u, v) => at(Bz, Math.hypot(u, v) < 0.35 ? 1 : 3.6 + (u * 0.5 - v * 0.6 > 0.2 ? 1.2 : -0.6))); }
  for (const fx of [cx + 7, cx + 23]) T.ellipse(fx, FL - 8, 3.4, 3.4, (x, y, u, v) => at(Bz, Math.hypot(u, v) < 0.35 ? 1 : 3.4 + (u * 0.5 - v * 0.6 > 0.2 ? 1.2 : -0.8)));
  for (let j = 0; j < 3; j++) T.px(cx - 12, FL - 40 + j, 0); }); }

export function cardCatalogue() { return mk(200, (T, cx) => { const cols = 10, rows = 9, dw = 24, dh = 16, w = cols * dw + 14, x0 = cx - (w >> 1), FL = 196, ytop = FL - 14 - rows * dh - 10;
  for (let y = ytop; y < FL - 12; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, at(Wd, 1.2));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = x0 + 7 + c * dw, y = ytop + 9 + r * dh, out = hash(c, r, 61) > 0.9 ? 3 : 0;
    for (let j = 0; j < dh - 1; j++) for (let i = 0; i < dw - 1; i++) { const e = j === 0 ? 1.4 : i === dw - 2 ? 0.9 : j === dh - 2 ? -1.4 : i === 0 ? -0.8 : 0; T.px(x + i, y + j + out, at(Wd, 2.9 + e + (hash(c, r, 62) < 0.15 ? -0.4 : 0))); }
    if (out) for (let i = 0; i < dw - 1; i++) { T.px(x + i, y + dh - 1 + out, at(Wd, 0.2)); T.px(x + i, y + out - 1, at(Wd, 0.5)); }
    // a label holder (brass frame, a card in it) over a brass pull with its ring
    for (let j = 0; j < 5; j++) for (let i = 0; i < 12; i++) T.px(x + 6 + i, y + 2 + j + out, at(j === 0 || j === 4 || i === 0 || i === 11 ? Bz : Wx, j === 0 || i === 11 ? 4 : j === 4 || i === 0 ? 2 : hash(c, r, 63) > 0.5 ? 0.9 : 0.5));
    T.rect(x + 10, y + 9 + out, 4, 2, at(Bz, 3.4)); T.px(x + 11, y + 11 + out, at(Bz, 4.4)); T.px(x + 12, y + 11 + out, at(Bz, 2.2)); }
  for (let j = 0; j < 9; j++) for (let x = x0 - 3; x < x0 + w + 3; x++) T.px(x, ytop + j - 9 + 9 - 9 + 0, 0);
  for (let j = 0; j < 8; j++) for (let x = x0 - 3; x < x0 + w + 3; x++) T.px(x, ytop + j, at(Wd, [4.8, 4, 3, 2.4, 2, 1.6, 1.2, 0.8][j]));
  for (let j = 0; j < 12; j++) for (let x = x0 - 2; x < x0 + w + 2; x++) T.px(x, FL - 12 + j, at(Wd, [4.4, 3.4, 2.6, 2.2, 2, 1.8, 1.6, 1.4, 1.2, 1, 0.8, 0.6][j]));
  for (const px of [x0, x0 + w - 7]) for (let y = ytop + 8; y < FL - 12; y++) for (let i = 0; i < 7; i++) T.px(px + i, y, at(Wd, 2.8 + (i === 0 ? -1 : i === 6 ? 1.2 : 0.2)));
  lampG(T, x0 + w - 24, ytop, { s: 1.4 }); }); }

export function spiralStair() { return mk(340, (T, cx) => { const FL = 336, R = 46, n = 18, ph = 0.6, dth = 0.42, rise = 16;
  const tip = (k) => cx + Math.round(R * Math.sin(k * dth + ph)), yt = (k) => FL - rise * (k + 1);
  const front = (k) => Math.cos(k * dth + ph) > 0;
  const tread = (k) => { const x1 = tip(k), y = yt(k), x0 = Math.min(cx, x1), x2 = Math.max(cx, x1), f = front(k);
    for (let x = x0; x <= x2; x++) { const u = Math.abs(x - cx) / R; for (let j = 0; j < 5; j++) T.px(x, y + j, at(Ir, [5.2, 4.4, 3.4, 2.2, 1.2][j] + (f ? 0 : -0.8) + (x > cx ? 0.2 : 0))); if (f) { T.px(x, y + 5, at(Dp, 1.4)); } }
    for (let j = 5; j < 40; j++) T.px(x1, y - j + 5 - 5 + 0, at(Ir, f ? 4 : 2.4)); for (let j = 3; j < 38; j++) { T.px(x1, y - j, at(Ir, f ? 4.2 : 2.4)); T.px(x1 + 1, y - j, at(Ir, f ? 2.4 : 1.4)); } T.rect(x1 - 1, y - 40, 4, 3, at(Bz, f ? 4 : 2.4)); };
  for (let k = 0; k < n; k++) if (!front(k)) tread(k);
  for (let y = FL - rise * n - 8; y < FL; y++) for (let i = -6; i <= 6; i++) T.px(cx + i, y, at(Ir, 3.6 + (i < -3 ? -1.4 : i > 3 ? 1.8 : 0.4) + (((y - FL) % 32 === 0 || (y - FL) % 32 === -1) ? 0.8 : 0)));
  for (let k = 0; k < n; k++) if (front(k)) tread(k);
  let prev = null; for (let k = 0; k < n; k++) { const x = tip(k), y = yt(k) - 40; if (prev) K.sLine ? 0 : 0; if (prev) T.line(prev[0], prev[1], x, y, at(Bz, front(k) ? 3.8 : 2.4)), T.line(prev[0], prev[1] + 1, x, y + 1, at(Bz, front(k) ? 2.2 : 1.4)); prev = [x, y]; }
  // base plate and newel cap, a landing at the top: a floor slab with a rail beyond the stair's turn
  for (let j = 0; j < 4; j++) for (let x = cx - 22; x < cx + 22; x++) T.px(x, FL - 4 + j, at(Ir, [4, 3, 2, 1][j])); for (let x = cx - 8; x < cx + 8; x++) T.px(x, FL - rise * n - 12, at(Bz, 3.4));
  const ly = yt(n - 1) - 0; for (let j = 0; j < 7; j++) for (let x = cx - 52; x < cx - 5; x++) T.px(x, ly + j, at(Ir, [5, 4.2, 3.2, 2.4, 1.8, 1.4, 0.8][j]));
  for (let x = cx - 52; x < cx - 5; x += 6) for (let j = 0; j < 34; j++) T.px(x + 2, ly - 34 + j, at(Ir, 3.4)); for (let x = cx - 52; x < cx - 5; x++) for (let j = 0; j < 3; j++) T.px(x, ly - 36 + j, at(Bz, [4.4, 3.4, 2][j]));
  for (let j = 0; j < 12; j++) T.px(cx - 52 + (j >> 2), ly + 7 + j, at(Ir, 2.4)); }); }

export function deskBank() { return mk(150, (T, cx) => { const FL = 146, TOP = FL - 128;
  for (let d = 0; d < 3; d++) { const x0 = cx - 138 + d * 92, w = 92;
    for (let y = TOP + 4; y < FL - 40; y++) for (let x = x0 + 6; x < x0 + w; x++) T.px(x, y, at(Wd, 0.8 + (y > FL - 60 ? -0.2 : 0)));      // the hutch's back
    for (const yb of [FL - 86, FL - 118 + 0]) { for (let j = 0; j < 3; j++) for (let x = x0 + 6; x < x0 + w; x++) T.px(x, yb + j, at(Wd, [4.4, 3.2, 1.6][j])); K.shelfRow(T, x0 + 7, x0 + w - 1, yb, 13, 120 + d * 9 + yb, { gap: 0.2 }); }
    for (let y = TOP; y < FL; y++) for (let i = 0; i < 6; i++) T.px(x0 + i, y, at(Wd, 3 + (i === 0 ? -1.2 : i === 5 ? 1.2 : 0.2)));          // the partition between desks
    for (let j = 0; j < 6; j++) for (let x = x0; x < x0 + w + 6; x++) T.px(x, FL - 40 + j, at(Wd, [5, 4.2, 3.2, 2.4, 1.4, 0.6][j]));
    for (let y = FL - 34; y < FL; y++) for (let x = x0 + 8; x < x0 + w - 2; x++) T.px(x, y, at(Wd, y === FL - 34 ? 1 : 1.8));
    for (let k = 0; k < 2; k++) { T.rect(x0 + 18 + k * 36, FL - 30, 28, 14, at(Wd, 2.6)); T.rect(x0 + 18 + k * 36, FL - 30, 28, 1, at(Wd, 4)); T.rect(x0 + 18 + k * 36, FL - 17, 28, 1, at(Wd, 1)); T.rect(x0 + 28 + k * 36, FL - 24, 8, 2, at(Bz, 3.6)); }
    for (let i = 0; i < 36; i++) T.px(x0 + 20 + i, FL - 41, at(Gs, 2.8 + (i > 30 ? 0.6 : 0)));
    for (let j = 0; j < 3; j++) { for (let i = 0; i < 20; i++) T.px(x0 + 24 + i, FL - 44 + j, at(Wx, i === 9 || i === 10 ? 0 : 0.5 + (j === 0 ? 0.8 : 0))); T.px(x0 + 23, FL - 44 + j, at(E.carpet, 1.8)); T.px(x0 + 44, FL - 44 + j, at(E.carpet, 1.8)); }
    K.lampG(T, x0 + 64 + (d % 2) * 6, FL - 40, { s: 1 }); K.pool(T, x0 + 60, FL - 56, 34, 28, 2, { dither: 0 });
    T.rect(x0 + 74, FL - 46, 5, 5, at(Dp, 1.6)); T.px(x0 + 78, FL - 46, at(Dp, 3)); for (let j = 0; j < 12; j++) T.px(x0 + 77 + (j >> 2), FL - 47 - j, at(Wx, 1.2)); }
  for (let y = TOP; y < FL; y++) for (let i = 0; i < 6; i++) T.px(cx - 138 + 3 * 92 + i, y, at(Wd, 3 + (i === 0 ? -1.2 : i === 5 ? 1.2 : 0.2)));
  for (let j = 0; j < 6; j++) for (let x = cx - 138; x < cx - 138 + 3 * 92 + 6; x++) T.px(x, TOP - 6 + j, at(Wd, [4.8, 4, 3, 2.2, 1.6, 1][j])); }); }

export function mapEasel() { return mk(290, (T, cx) => { const FL = 286, w = 130, h = 92, y0 = FL - 60 - h;
  // an A-frame easel: two splayed rear legs seen behind, two front uprights, a crossbar and a ledge
  for (const s of [-1, 1]) { for (let j = 0; j < 70; j++) { const x = Math.round(cx + s * (w / 2 + 4 + j * 0.2)); T.px(x, FL - 70 + j, at(Wd, 2.6)); T.px(x + 1, FL - 110 + j, at(Wd, 3.6)); T.px(x - 1, FL - 110 + j, at(Dp, 0.6)); } }
  for (const s of [-1, 1]) for (let y = y0 - 6; y < FL; y++) for (let i = 0; i < 7; i++) T.px(cx + s * (w / 2 + 2) - 3 + i, y, at(Wd, 3 + (i < 2 ? -1.2 : i > 4 ? 1.2 : 0.2)));
  for (let j = 0; j < 6; j++) for (let x = cx - w / 2 - 6; x < cx + w / 2 + 7; x++) T.px(x, y0 - 8 + j, at(Wd, [4.6, 4, 3, 2.2, 1.6, 1][j]));
  for (let j = 0; j < 8; j++) for (let x = cx - w / 2 - 10; x < cx + w / 2 + 11; x++) T.px(x, y0 + h + 4 + j, at(Wd, [4.8, 4, 3.2, 2.6, 2, 1.6, 1.2, 0.8][j]));
  for (let j = 0; j < 5; j++) for (let x = cx - w / 2; x < cx + w / 2; x++) T.px(x, FL - 30 + j, at(Wd, [4, 3.2, 2.4, 1.6, 1][j]));
  // the map: a frame of oak, parchment, coasts, a graticule, a compass rose, a cartouche
  for (let y = y0; y < y0 + h + 2; y++) for (let x = cx - w / 2 + 2; x < cx + w / 2 - 2; x++) T.px(x, y, at(Wx, 0.6 + (x > cx + w * 0.3 && y < y0 + h * 0.4 ? 0.3 : 0)));
  const land = (i, j) => K.fbm(i / w * 3.4 + 1.3, j / h * 3 + 0.4, 7, 5) > 0.54;
  for (let j = 4; j < h - 4; j++) for (let i = 6; i < w - 6; i++) { const X = cx - w / 2 + i, Y = y0 + j; if (land(i, j)) { const e = !land(i + 1, j) || !land(i - 1, j) || !land(i, j + 1) || !land(i, j - 1); T.px(X, Y, at(E.bronze, e ? 1.4 : 2.6 + (!land(i, j - 1) || !land(i + 1, j) ? 0.7 : 0) )); } else if (i % 14 === 7 || j % 14 === 7) T.px(X, Y, at(Wx, 0.05)); }
  const rx = cx + w / 2 - 34, ry = y0 + h - 34; for (let k = -14; k <= 14; k++) { T.px(rx + k, ry, at(Dp, 1)); T.px(rx, ry + k, at(Dp, 1)); } for (let k = -9; k <= 9; k++) { T.px(rx + k, ry + k, at(Dp, 1.6)); T.px(rx + k, ry - k, at(Dp, 1.6)); } T.rect(rx - 2, ry - 2, 5, 5, at(E.carpet, 2.4));
  for (let i = 0; i < 4; i++) { T.rect(cx - w / 2 + 2 + i, y0 + i, w - 4 - i * 2, 1, at(E.carpet, 2 + (i === 0 ? 0.8 : 0))); }
  for (let x = cx - w / 2; x < cx - w / 2 + 3; x++) for (let y = y0; y < y0 + h + 2; y++) T.px(x, y, at(Wd, 2.4)); for (let x = cx + w / 2 - 3; x < cx + w / 2; x++) for (let y = y0; y < y0 + h + 2; y++) T.px(x, y, at(Wd, 4));
  // a pointer leaning on the ledge, a lamp on the ledge (a picture-lamp on a bracket would hang from nothing)
  for (let t = 0; t < 44; t++) { T.px(cx + w / 2 - 16 + Math.round(t * 0.35), y0 + h + 4 - t, at(Wd, 3.6)); } T.rect(cx + w / 2 - 17, y0 + h - 1, 3, 4, at(Bz, 4));
  K.lampG(T, cx - w / 2 + 24, y0 + h + 4, { s: 1.2 }); }); }

export function printingPress() { return mk(190, (T, cx) => { const FL = 186, px = cx - 16;
  // a stone-weighted oak base; two cheeks with a head beam; the great screw with its bar; the platen; the bed on its carriage with a rounce handle
  for (let j = 0; j < 14; j++) for (let x = px - 50; x < px + 50; x++) T.px(x, FL - 14 + j, at(Wd, [4, 3.4, 2.6, 2.2, 2, 1.8, 1.6, 1.4, 1.2, 1, 1, 0.8, 0.8, 0.6][j] - (x < px - 44 ? 0.6 : 0)));
  for (const s of [-1, 1]) for (let y = FL - 150; y < FL - 14; y++) for (let i = 0; i < 14; i++) T.px(px + s * 36 - 7 + i, y, at(Wd, 3 + (i < 3 ? -1.2 : i > 10 ? 1.4 : 0.2) + (((y - FL) % 40 === 0) ? -0.8 : 0)));
  for (let j = 0; j < 22; j++) for (let x = px - 52; x < px + 52; x++) T.px(x, FL - 164 + j, at(Wd, j < 2 ? 4.8 : j < 6 ? 3.6 : j < 17 ? 3 : j < 20 ? 2.2 : 1.2));
  for (let y = FL - 150; y < FL - 56; y++) for (let i = -6; i <= 6; i++) T.px(px + i, y, at(Ir, 3 + (i < -2 ? -1.2 : i > 2 ? 1.6 : 0.2) + (((y - FL) % 6 === 0) ? -0.8 : 0)));   // the screw's thread
  for (let j = 0; j < 10; j++) for (let i = -9; i <= 9; i++) T.px(px + i, FL - 178 + j, at(Ir, 3 + (i > 4 ? 1 : i < -4 ? -1 : 0) + (j === 0 ? 1 : 0)));
  for (let x = px - 52; x < px + 56; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 174 + j, at(Ir, [4.4, 3.4, 2.4, 1.4][j]));   // the bar through the screw's head
  for (let i = 0; i < 20; i++) T.px(px + 56 + (i >> 2), FL - 174 + i, at(Wd, 3.6)), T.px(px + 57 + (i >> 2), FL - 174 + i, at(Wd, 2.4)); T.ellipse(px + 62, FL - 152, 3, 4, (x, y, u, v) => at(Wd, 3.4 + (u > 0 ? 1 : -0.6)));
  for (let j = 0; j < 8; j++) for (let x = px - 24; x < px + 24; x++) T.px(x, FL - 58 + j, at(Wd, [4.4, 3.6, 2.8, 2.2, 1.8, 1.4, 1, 0.6][j]));
  for (let j = 0; j < 8; j++) for (let x = px - 34; x < px + 34; x++) T.px(x, FL - 42 + j, at(Wd, [4.8, 4, 3.2, 2.6, 2, 1.6, 1.2, 0.8][j])); for (let x = px - 24; x < px + 24; x++) { T.px(x, FL - 43, at(Ir, 3.6)); T.px(x, FL - 44, at(Wx, 0.6 + ((x >> 2) & 1 ? 0.3 : 0))); }
  for (let j = 0; j < 8; j++) { T.px(px + 48 + j, FL - 40 + (j >> 1), at(Wd, 3.2)); } T.ellipse(px + 60, FL - 36, 5, 5, (x, y, u, v) => at(Bz, 3.2 + (u * 0.5 - v * 0.6 > 0.3 ? 1.4 : -0.6))); for (let q = 0; q < 6; q++) T.px(px + 60 + (q >> 1), FL - 32 + q, at(Wd, 3));
  // the ink table at the left: a stone slab on trestles, two leather ink balls on sticks, a pot
  const tx = cx - 124; for (let j = 0; j < 4; j++) for (let x = tx; x < tx + 56; x++) T.px(x, FL - 46 + j, at(E.stone, [5, 4, 3, 2][j])); for (const lx of [tx + 4, tx + 46]) for (let y = FL - 42; y < FL; y++) for (let i = 0; i < 5; i++) T.px(lx + i, y, at(Wd, 2.6 + (i === 0 ? -1 : i === 4 ? 1 : 0)));
  for (let k = 0; k < 2; k++) { const bx = tx + 16 + k * 20; T.ellipse(bx, FL - 54, 6, 5, (x, y, u, v) => at(Lt, 2 + (u * 0.5 - v * 0.6 > 0.2 ? 1 : -0.4))); for (let j = 0; j < 10; j++) T.px(bx + 2, FL - 49 + j * 0 - 0 - 0, 0); T.rect(bx - 1, FL - 50, 3, 4, at(Wd, 3)); }
  T.rect(tx + 38, FL - 52, 7, 6, at(Dp, 1.4)); T.px(tx + 44, FL - 52, at(Dp, 3)); }); }

export function chainedStall() { return mk(180, (T, cx) => { const FL = 176, w = 168, x0 = cx - w / 2;
  for (const ex of [x0, x0 + w - 10]) { for (let y = FL - 168; y < FL; y++) for (let i = 0; i < 10; i++) T.px(ex + i, y, at(Wd, 3 + (i < 2 ? -1.2 : i > 7 ? 1.2 : 0.2))); T.ellipse(ex + 5, FL - 172, 6, 6, (x, y, u, v) => at(Wd, 3.6 + (u * 0.5 - v * 0.6 > 0.2 ? 1.2 : -0.6))); }
  // the book shelf: fore-edge out, each volume chained by a staple to a rod; two boards
  for (const yb of [FL - 96]) { for (let j = 0; j < 5; j++) for (let x = x0 + 10; x < x0 + w - 10; x++) T.px(x, yb + j, at(Wd, [4.8, 3.6, 2.4, 1.6, 1][j]));
    for (let x = x0 + 12; x < x0 + w - 12;) { const bw = 6 + Math.floor(hash(x, 1, 3) * 6), bh = 22 + Math.floor(hash(x, 2, 3) * 26), set = BK[Math.floor(hash(x, 3, 3) * BK.length)];
      for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) T.px(x + i, yb - bh + j, at(i < 2 || i >= bw - 2 ? set[0] : Wx, i < 2 || i >= bw - 2 ? set[1] + (i === bw - 1 ? 0.8 : i === 0 ? -0.6 : 0.1) + (j === 0 ? 0.6 : 0) : 0.4 + (j % 5 === 4 ? -0.15 : 0) + (i === bw - 3 ? 0.3 : 0)));
      const cx2 = x + bw - 2; for (let y = yb - 56; y < yb - bh + 3; y++) T.px(cx2 + ((y >> 1) & 1), y, at(Ir, ((y >> 1) & 1) ? 4.4 : 2.6)); x += bw; }
    for (let x = x0 + 10; x < x0 + w - 10; x++) { T.px(x, yb - 57, at(Ir, 4.6)); T.px(x, yb - 56, at(Ir, 2)); } }
  for (let j = 0; j < 6; j++) for (let x = x0 + 10; x < x0 + w - 10; x++) T.px(x, FL - 52 + j, at(Wd, [5, 4.2, 3.2, 2.4, 1.8, 1.2][j]));
  for (let y = FL - 46; y < FL; y++) for (let x = x0 + 14; x < x0 + w - 14; x++) T.px(x, y, at(Wd, y === FL - 46 ? 1 : 1.8 + (((x - x0) % 40) < 2 ? -0.8 : 0)));
  for (const bx of [x0 + 24, x0 + 100]) { for (let j = 0; j < 5; j++) { for (let i = 0; i < 40; i++) T.px(bx + i, FL - 58 + j, at(Wx, i === 19 || i === 20 ? 0 : 0.5 + (j === 0 ? 0.8 : 0))); T.px(bx - 1, FL - 58 + j, at(Lt, 2.4)); T.px(bx + 40, FL - 58 + j, at(Lt, 2.4)); }
    for (let k = 0; k < 10; k++) T.px(bx + 41 + k, FL - 57 + (k & 1), at(Ir, 3 + (k & 1))); T.rect(bx + 51, FL - 59, 3, 5, at(Ir, 4)); }
  K.pile(T, cx - 2, FL - 52, 26, 5, 41); K.pile(T, cx + 70, FL - 52, 22, 3, 43); K.pile(T, cx - 68, FL - 52, 12, 2, 45);
  for (let j = 0; j < 5; j++) for (let x = x0 + 10; x < x0 + w - 10; x++) T.px(x, FL - 18 + j, at(Wd, [4, 3, 2.2, 1.6, 1][j])); }); }

export function galleryBay() { return mk(334, (T, cx) => { const FL = 330, x0 = cx - 120, x1 = cx + 120, GY = FL - 152;
  bookcase(T, x0 + 8, GY + 14, x1 - 8, FL, { seed: 81, up: 4, top: 4, plinth: 8, near: true });
  bookcase(T, x0 + 8, 8, x1 - 8, GY - 40, { seed: 91, up: 4, top: 8, plinth: 3, near: true });
  for (let j = 0; j < 14; j++) for (let x = x0; x < x1; x++) T.px(x, GY + j, at(Wd, [5, 4.4, 3.4, 2.6, 2.4, 2.4, 2.2, 2.2, 2, 1.8, 1.6, 1.4, 1, 0.6][j]));
  for (let x = x0 + 8; x < x1 - 8; x += 8) for (let j = 0; j < 38; j++) { const hw = [1, 1, 1, 2, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1][j]; for (let i = -hw; i <= hw; i++) T.px(x + 3 + i, GY - 38 + j, at(Wd, 3.2 + (i > 0 ? 1.1 : i < 0 ? -0.9 : 0.2))); }
  for (let j = 0; j < 6; j++) for (let x = x0; x < x1; x++) T.px(x, GY - 42 + j, at(Wd, [5, 4.2, 3.2, 2.4, 1.6, 1][j]));
  for (const px of [x0, x1 - 10]) for (let y = 0; y < FL; y++) for (let i = 0; i < 10; i++) T.px(px + i, y, at(Wd, 3 + (i < 2 ? -1.2 : i > 7 ? 1.4 : 0.2)));
  for (const s of [-1, 1]) for (let j = 0; j < 30; j++) for (let i = 0; i < 24 - j * 0.8; i++) T.px(s > 0 ? x1 - 10 - 1 - i : x0 + 10 + i, GY + 14 + j, at(Wd, 2.6 + (j === 0 ? 0.8 : 0) + (i < 2 ? 0.4 : 0) - j * 0.02));
  for (const [lx, d] of [[cx - 50, 26], [cx + 50, 34]]) { K.hangLamp(T, lx, GY + 14, GY + 14 + d, { r: 7 }); K.pool(T, lx, GY + 14 + d + 30, 40, 44, 2, { dither: 0 }); }
  K.rail(T, x0 + 12, x1 - 12, 70, 80); }); }
