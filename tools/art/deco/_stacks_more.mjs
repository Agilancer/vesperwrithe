// More of the Long Library (tools/art/deco/stacks.mjs takes this list in): ten pieces for the back of the room (a great
// globe in its cradle, a lectern with its chained book, a rolling ladder, a binder's press, an hourglass, the house's
// bell carved on an oak tablet, a leaded window, a shelf of chained books, a hanging of green cloth, a wheel of candles)
// and ten for the front layer, drawn over the hero: low things on the boards (an open tome, scrolls, spilled ink, a
// kick-step, a drift of books, candle stubs, the reading-room bell) and short things under the vault (a little orrery,
// a book on its chain, a velvet swag). Same oak, brass and book leathers as the stacks; one light, upper right.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, candle, flatBook, spine, BOOKS, bellG, idx, E, lerp } from './_brush.mjs';

const Wd = E.wood, G = E.gold, Hh = E.hall, I = E.iron, WX = E.wax, Bz = E.bronze, S = E.sky, GL = E.glass, Cp = E.carpet, Gr = E.grass, OL = Wd[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), flat = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
const bk = (k) => BOOKS[k % BOOKS.length];
// a bell in profile, turned: crown loop, shoulder, waist, a flared lip; its clapper under it
function bell(img, cx, y, R, b, s = 1) {
  const sh = new Shape(img.w, img.h);
  sh.rect(cx - 1, y, 2, 2 * s, 1); sh.turn(cx, [[y + 2 * s, 1.5 * s], [y + 3 * s, 2.6 * s], [y + 7 * s, 3.4 * s], [y + 10 * s, 4.4 * s], [y + 12 * s, 6 * s], [y + 13 * s, 6 * s]], 2);
  render(img, sh, { 1: box(R, b, { hi: 1 }), 2: cyl(R, b, { hi: 0, lo: 0 }) });
  for (let x = cx - 6 * s; x < cx + 6 * s; x++) if (sh.get(x, y + 11 * s) === 2) img.px(x, y + 11 * s, idx(R, b - 2));   // the line over its lip
  sphere(img, cx, y + 14 * s + 0.5, 1.5, R, b - 1);
}

// ================================================================ the back of the room
// a great globe in an oak cradle: seas of night blue, the lands in buff, a brass meridian, a turned stand on three feet
function globe() {
  const img = new Img(38, 60), cx = 19, cy = 18, sh = new Shape(38, 60);
  sh.turn(cx, [[35, 2.5], [38, 4], [40, 2], [45, 2.5], [48, 4.5], [50, 3], [52, 3]], 1);
  sh.poly([[cx - 3, 50], [cx + 3, 50], [cx + 15, 60], [cx + 10, 60], [cx, 55], [cx - 10, 60], [cx - 15, 60]], 2);
  sh.ring(cx, cy + 1, 16, 18.4, 3, 0.12, Math.PI - 0.12);                                    // the cradle: a half hoop of oak
  render(img, sh, { 1: cyl(Wd, 4), 2: box(Wd, 4), 3: box(Wd, 4, { hi: 0 }) });
  const m = new Shape(38, 60); m.ring(cx, cy, 13, 15.2, 1); render(img, m, { 1: box(Bz, 4, { hi: 1 }) });   // the meridian
  sphere(img, cx, cy, 12.6, S, 5);
  const land = (x, y) => [[cx - 6, cy - 5, 4.2, 4.6], [cx - 3, cy + 5, 2.8, 4.2], [cx + 5, cy - 4, 4.4, 3.2], [cx + 7, cy + 2, 2.6, 4.4], [cx + 1, cy - 9, 3, 1.6]].some(([a, b, rx, ry]) => ((x + 0.5 - a) / rx) ** 2 + ((y + 0.5 - b) / ry) ** 2 <= 1);
  for (let y = 4; y < 32; y++) for (let x = 5; x < 33; x++) { const c = img.get(x, y), t = S.indexOf(c); if (t >= 0 && Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < 12.6 && land(x, y)) img.px(x, y, Hh[Math.min(7, t)]); }
  for (let x = 2; x < 36; x++) { const u = (x + 0.5 - cx) / 17; if (Math.abs(u) > 1) continue; const y = Math.round(cy + 1 + Math.sqrt(1 - u * u) * 3.4); img.px(x, y, Wd[5]); img.px(x, y + 1, Wd[x > cx + 6 ? 4 : 3]); img.px(x, y + 2, Wd[1]); }   // the horizon ring, its near half
  for (const [x, y, c] of [[cx - 1, 1, Bz[4]], [cx, 1, Bz[6]], [cx - 1, 2, Bz[3]], [cx, 2, Bz[5]]]) img.px(x, y, c);                                                                                                  // the pin it turns on
  return done(img);
}
// a lectern: a sloped desk on a turned pillar, a great book open on it, chained; its marker hanging
function lectern() {
  const img = new Img(34, 56), sh = new Shape(34, 56);
  sh.rect(5, 52, 24, 4, 1); sh.rect(9, 49, 16, 3, 2);
  sh.turn(17, [[23, 2], [27, 4], [30, 2], [41, 2.5], [45, 4.5], [49, 3.5]], 3);
  sh.poly([[12, 24], [22, 24], [22, 18], [17, 17]], 4);
  sh.poly([[2, 21], [29, 8], [32, 13], [5, 26]], 5); sh.rect(2, 18, 3, 4, 6);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 4), 3: cyl(Wd, 4), 4: box(Wd, 2), 5: box(Wd, 4, { hi: 1 }), 6: box(Wd, 5) });
  const TH = [2, 3, 4, 5, 5, 6, 6, 6, 5, 4, 3, 2, 3, 4, 5, 6, 6, 6, 5, 5, 4, 3, 2];                                                      // the book: its boards, two swells of leaves, the gutter between
  for (let i = 0; i < 23; i++) { const x = 6 + i, y = Math.round(18.5 - i * 0.48), th = TH[i], gut = i === 11;
    img.px(x, y, Wd[2]); img.px(x, y + 1, Wd[1]);
    for (let k = 1; k <= th; k++) img.px(x, y - k, k === th ? (gut ? Hh[4] : Hh[6]) : gut ? Hh[4] : k === th - 1 ? WX[2] : k === 1 ? WX[0] : WX[1]); }
  for (let j = 0; j < 6; j++) { img.px(9, 20 + j, G[j < 5 ? 2 : 1]); img.px(10, 20 + j, G[j < 4 ? 3 : 2]); }                                                                  // the marker, a gold ribbon
  chainS(img, 30, 14, 20, 34, Bz, 3);
  return done(img);
}
// the rolling ladder of the stacks, leant: two rails, eight rungs, brass wheels at its foot, brass hooks at its head
function ladder() {
  const img = new Img(34, 96), sh = new Shape(34, 96), xa = (y) => lerp(17, 4, (y - 6) / 86), xb = (y) => xa(y) + 11;
  for (let y = 16; y < 88; y += 9) { const a = Math.round(xa(y)); sh.rect(a + 2, y, 10, 2, 2); }
  sh.line(17.5, 6, 4.5, 92, 1, 2); sh.line(28.5, 6, 15.5, 92, 1, 2);
  render(img, sh, { 1: { R: Wd, b: 4, mode: 'box', hi: 0, lo: 0 }, 2: box(Wd, 3, { hi: 2 }) });
  for (const x of [5, 16]) sphere(img, x, 92.5, 3, Bz, 4);
  for (const x of [18, 29]) { const h = new Shape(34, 96); h.ring(x + 1.5, 5.5, 2.4, 4.4, 1, -Math.PI, 0.6); render(img, h, { 1: box(Bz, 4, { hi: 1 }) }); }
  return done(img);
}
// a binder's standing press: two posts and a head beam, an iron screw with its bar, books under the platen
function press() {
  const img = new Img(40, 56), sh = new Shape(40, 56);
  sh.rect(2, 47, 36, 5, 1); sh.rect(4, 52, 7, 4, 2); sh.rect(29, 52, 7, 4, 2);
  sh.rect(5, 16, 5, 31, 3); sh.rect(30, 16, 5, 31, 3); sh.rect(2, 10, 36, 6, 4);
  sh.rect(10, 34, 20, 3, 5);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 2), 3: box(Wd, 3), 4: box(Wd, 4), 5: box(Wd, 4) });
  for (let y = 6; y < 34; y++) if (y < 10 || y >= 16) { img.px(19, y, I[(y >> 1) % 2 ? 4 : 3]); img.px(20, y, I[(y >> 1) % 2 ? 5 : 4]); img.px(18, y, I[2]); }   // the screw, its thread
  { const t = new Shape(40, 56); t.rect(9, 3, 22, 2, 1); t.rect(18, 1, 4, 6, 2); render(img, t, { 1: box(I, 3, { hi: 2 }), 2: box(I, 3) }); sphere(img, 8.5, 4, 2.5, I, 3); sphere(img, 31.5, 4, 2.5, I, 3); }
  flatBook(img, 11, 47, 18, bk(0), 4); flatBook(img, 12, 43, 16, bk(1), 3); flatBook(img, 11, 40, 18, bk(3), 3);
  for (const x of [5, 30]) for (let y = 18; y < 46; y++) img.px(x + 2, y, Wd[y % 12 < 2 ? 2 : 3]);
  return done(img);
}
// an hourglass as tall as a child, in a frame of turned oak: the sand half run
function hourglass() {
  const img = new Img(26, 46), sh = new Shape(26, 46);
  sh.rect(3, 0, 20, 2, 1); sh.rect(1, 2, 24, 3, 2); sh.rect(1, 39, 24, 3, 2); sh.rect(3, 42, 20, 2, 1); sh.rect(2, 44, 4, 2, 1); sh.rect(20, 44, 4, 2, 1);
  for (const x of [4, 22]) sh.turn(x, [[5, 1.5], [10, 1], [18, 2], [22, 1], [26, 2], [34, 1], [39, 1.5]], 3);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 4), 3: cyl(Wd, 4, { hi: 0, lo: 0 }) });
  const g = new Shape(26, 46); g.turn(13, [[5, 6], [8, 6.5], [14, 5.5], [20, 1.5], [22, 1]], 1); g.turn(13, [[22, 1], [24, 1.5], [30, 5.5], [36, 6.5], [39, 6]], 1);
  for (let y = 5; y < 39; y++) { let x0 = -1, x1 = -1; for (let x = 0; x < 26; x++) if (g.get(x, y)) { if (x0 < 0) x0 = x; x1 = x; } if (x0 < 0) continue;
    for (let x = x0; x <= x1; x++) { const edge = x === x0 || x === x1, sand = (y >= 31) || (y >= 13 && y < 21) || (x >= 12 && x <= 13 && y >= 21 && y < 31);
      img.px(x, y, edge ? GL[x === x1 ? 3 : 1] : sand ? G[y === 31 || y === 13 ? 3 : x > 13 ? 2 : 1] : GL[0]); } }
  for (const [x, y] of [[16, 7], [16, 8], [16, 9], [16, 33], [16, 34]]) img.px(x, y, y > 30 ? G[3] : GL[4]);
  return done(img);
}
// the house's bell carved on an oak tablet and gilded, a moulded head over it
function bellPlaque() {
  const img = new Img(32, 40), sh = new Shape(32, 40);
  sh.poly([[3, 4], [29, 4], [29, 25], [16, 37], [3, 25]], 1); sh.rect(0, 0, 32, 2, 2); sh.rect(1, 2, 30, 2, 3);
  render(img, sh, { 1: box(Wd, 4), 2: box(Wd, 4), 3: box(Wd, 3, { hi: 0 }) });
  const f = new Shape(32, 40); f.poly([[6, 7], [26, 7], [26, 24], [16, 33], [6, 24]], 1); render(img, f, { 1: { R: Wd, b: 2, mode: 'box', hi: -1, rt: 1, lo: -2, lf: 0 } });   // the sunk field
  bell(img, 16, 9, G, 2);
  for (const [x, y] of [[9, 9], [22, 9]]) stamp(img, ['gG', 'kg'], { g: G[2], G: G[3], k: G[1] }, x, y);
  return done(img);
}
// a round-headed window of small leaded panes, the night in it; an oak frame, a mullion and a sill
function window_() {
  const img = new Img(38, 68), cx = 19, r = 17, yb = 62;
  const d = (x, y, hw) => (y >= 18 ? Math.abs(x + 0.5 - cx) - hw : Math.hypot(x + 0.5 - cx, y + 0.5 - 18) - hw);
  for (let y = 0; y < yb; y++) for (let x = 0; x < 38; x++) {
    const o = d(x, y, r), i = d(x, y, r - 4), left = x + 0.5 < cx;
    if (o > 0) continue;
    if (i > 0) { img.px(x, y, Wd[i < 1 ? (left || y < 6 ? 1 : 4) : o > -1 ? (left ? 2 : 5) : y < 5 ? 5 : 4]); continue; }
    const lead = x % 6 === 0 || (y + (Math.floor(x / 6) % 2) * 4) % 8 === 0, beam = x - y * 0.5;
    let t = beam > -14 && beam < -6 ? 3 : beam >= -6 && beam < -1 ? 2 : 1; if (i > -2 && (left || y < 12)) t -= 1;
    img.px(x, y, lead ? GL[0] : idx(GL, t));
  }
  for (let y = 22; y < yb; y++) { img.px(cx - 1, y, Wd[3]); img.px(cx, y, Wd[5]); } for (let x = 6; x < 32; x++) { img.px(x, 22, Wd[5]); img.px(x, 23, Wd[3]); img.px(x, 24, Wd[1]); }
  for (let y = 7; y < 21; y++) for (let x = 11; x < 27; x++) { const q = Math.hypot(x + 0.5 - cx, y + 0.5 - 14); if (q < 6) img.px(x, y, q > 4.4 ? Wd[x > cx || y < 12 ? 4 : 3] : x === cx - 1 || x === cx || y === 13 || y === 14 ? GL[0] : GL[x > cx && y < 13 ? 3 : 2]); }   // an eye in the head
  const sh = new Shape(38, 68); sh.rect(0, 62, 38, 3, 1); sh.rect(3, 65, 32, 3, 2); render(img, sh, { 1: box(Wd, 4), 2: box(Wd, 3) });
  return done(img);
}
// a shelf of chained books: every book on its chain to the iron rod under the board; one pulled down and left hanging
function chainedShelf() {
  const img = new Img(50, 42), sh = new Shape(50, 42);
  sh.rect(0, 16, 50, 3, 1); sh.poly([[4, 19], [9, 19], [4, 27]], 2); sh.poly([[41, 19], [46, 19], [46, 27]], 2);
  render(img, sh, { 1: box(Wd, 4), 2: box(Wd, 3) });
  let x = 3; for (let k = 0; x < 45; k++) { const w = k % 3 === 1 ? 4 : 3; if (k === 7) { x += 6; continue; } spine(img, x, 16, w, 10 + ((k * 5) % 4), bk(k * 3 + 1), 1); x += w; }
  for (let i = 9; i < 42; i++) { img.px(i, 23, I[4]); img.px(i, 24, I[2]); }
  for (const cx of [6, 13, 19, 34, 40]) { for (let y = 16; y < 23; y++) img.px(cx, y, I[y % 2 ? 4 : 2]); img.px(cx - 1, 23, I[5]); }
  chainV(img, 28, 25, 31, I);
  { const b = new Shape(50, 42); b.rect(24, 31, 8, 11, 1); b.rect(26, 40, 6, 2, 2); b.rect(31, 32, 2, 10, 2); b.rect(24, 31, 2, 11, 3); render(img, b, { 1: flat(Cp, 2), 2: flat(WX, 1), 3: flat(Cp, 1) });   // it hangs shut by its board, the leaves to the east and under
    for (const y of [33, 38]) { img.px(24, y, G[2]); img.px(25, y, G[3]); } for (let y = 32; y < 42; y += 2) img.px(32, y, WX[0]); for (let x = 26; x < 31; x++) img.px(x, 31, Cp[3]); }
  return done(img);
}
// a hanging of green cloth on a brass rod: an open book over the bell, worked in gold; a fringe
function hanging() {
  const img = new Img(44, 56);
  const FOLD = [-1, 0, 1, 1, 0, 0, -1, 0];
  for (let y = 4; y < 49; y++) for (let x = 4; x < 40; x++) { const f = FOLD[(x - 4) % 8]; img.px(x, y, idx(Gr, 3 + f - (y < 7 ? 1 : 0) - (x === 4 ? 1 : 0))); }
  for (let y = 7; y < 47; y++) for (const x of [6, 37]) img.px(x, y, G[x === 37 ? 3 : 2]); for (let x = 6; x < 38; x++) { img.px(x, 7, G[2]); img.px(x, 46, G[2]); }
  stamp(img, ['.wwwww.wwwww.', 'wWWWWWwWWWWWw', 'wWhhhWwWhhhWw', 'wWWWWWwWWWWWw', 'wWhhhWwWhhhWw', 'wWWWWWwWWWWWw', 'kkkkkkkkkkkkk', '.kkkkk.kkkkk.'], { w: WX[1], W: WX[2], h: Hh[5], k: Cp[2] }, 16, 12);
  bellG(img, 22, 26, G, 2);
  for (const [x, y] of [[11, 30], [32, 30], [22, 40]]) stamp(img, ['.g.', 'gGg', '.g.'], { g: G[2], G: G[3] }, x - 1, y - 1);
  for (let x = 4; x < 40; x++) { const k = (x - 4) % 4; if (k < 2) { img.px(x, 49, G[3]); img.px(x, 50, G[2]); img.px(x, 51, G[2]); img.px(x, 52, G[1]); } else img.px(x, 49, G[1]); }
  const r = new Shape(44, 56); r.rect(1, 1, 42, 3, 1); render(img, r, { 1: cylH(Bz, 4) }); sphere(img, 2, 2.5, 2.4, Bz, 4); sphere(img, 42, 2.5, 2.4, Bz, 4);
  return done(img);
}
// a wheel of candles on its chain: a brass hoop seen from under, three lights, a turned drop
function wheel() {
  const img = new Img(52, 42), cx = 26; chainV(img, cx, 0, 12, Bz);
  const sh = new Shape(52, 42); sh.turn(cx, [[12, 2], [14, 3.5], [17, 2], [30, 1], [32, 2.5], [35, 3], [38, 1]], 1); render(img, sh, { 1: cyl(Bz, 4) });
  for (let x = 3; x < 49; x++) { const u = (x + 0.5 - cx) / 23; if (Math.abs(u) > 1) continue; const q = Math.sqrt(1 - u * u), yb = Math.round(27 - q * 4); if (!img.a(x, yb)) img.px(x, yb, Bz[2]); }
  chainS(img, cx - 1, 16, 6, 25, Bz); chainS(img, cx + 1, 16, 45, 25, Bz);
  const flames = [];
  for (let x = 3; x < 49; x++) { const u = (x + 0.5 - cx) / 23; if (Math.abs(u) > 1) continue; const q = Math.sqrt(1 - u * u), yf = Math.round(27 + q * 4); img.px(x, yf, Bz[6]); img.px(x, yf + 1, Bz[x > cx + 8 ? 5 : 4]); img.px(x, yf + 2, Bz[2]); }
  for (const x of [7, 16, 25, 34, 43]) { const u = (x + 1 - cx) / 23, yf = Math.round(27 + Math.sqrt(1 - u * u) * 4), lit = x !== 16 && x !== 34; for (let i = -1; i < 3; i++) img.px(x + i, yf - 1, Bz[i === 2 ? 6 : 5]); const f = candle(img, x, yf - 1, lit ? 6 : 4); if (lit) flames.push(f); }
  return { img: done(img), flames };
}

// ================================================================ the front layer (drawn over the hero)
// a great tome fallen open on the boards: two swells of pages, the boards of its cover under them, a marker
function openTome() {
  const img = new Img(40, 11), sh = new Shape(40, 11);
  sh.poly([[1, 9], [39, 9], [39, 11], [1, 11]], 1);
  sh.poly([[2, 8], [8, 1], [20, 1], [19, 8]], 2); sh.poly([[20, 1], [32, 1], [38, 8], [19, 8]], 3); sh.rect(2, 8, 36, 1, 4);
  render(img, sh, { 1: box(Cp, 2, { hi: 1 }), 2: flat(WX, 1), 3: flat(WX, 2), 4: flat(WX, 0) });
  for (const [y, a, b] of [[3, 8, 17], [5, 6, 17], [3, 22, 32], [5, 22, 34]]) for (let x = a; x < b; x++) if ((x - a) % 5 < 3) img.px(x, y, Hh[5]);   // lines of writing, in words
  for (let y = 1; y < 9; y++) img.px(y < 5 ? 20 : 19, y, Hh[4]);                                                                             // the gutter
  for (const [x, y, c] of [[24, 9, Cp[3]], [25, 9, Cp[4]], [24, 10, Cp[3]], [25, 10, Cp[3]]]) img.px(x, y, c);                                // its marker
  return done(img);
}
// scrolls heaped: two rolled side by side, a third on them, each tied with red, the rolled ends to the east; one run out
function scrolls() {
  const img = new Img(44, 16), sh = new Shape(44, 16);
  const S3 = [[2, 13, 14], [18, 13, 13], [9, 7, 15]];
  S3.forEach(([x0, yc, len], i) => sh.rect(x0, yc - 3, len, 6, i + 1));
  sh.rect(31, 14, 9, 2, 4);
  render(img, sh, { 1: cylH(WX, 1), 2: cylH(WX, 1), 3: cylH(WX, 1), 4: { R: WX, b: 1, mode: 'box', hi: 1, lo: 0 } });
  for (const [x0, yc, len] of S3) {
    const tx = x0 + (len >> 1) - 1; for (let j = -3; j < 3; j++) { img.px(tx, yc + j, Cp[j === -3 ? 3 : 2]); img.px(tx + 1, yc + j, Cp[j === -3 ? 4 : j < 0 ? 3 : 2]); }   // the tie
    stamp(img, ['.ab.', 'abbc', 'bkkc', 'bkbc', 'abbc', '.aa.'], { a: Hh[4], b: Hh[6], c: Hh[7], k: Hh[2] }, x0 + len - 2, yc - 3);                               // the rolled end, its core
  }
  stamp(img, ['.ab', 'abc', 'bb.'], { a: WX[0], b: WX[1], c: WX[2] }, 40, 12);                                                                                      // the loose sheet curls up at its end
  return done(img);
}
// an inkwell knocked over: the pot on its side, the ink run out in a pool, the quill beside it
function inkSpill() {
  const img = new Img(34, 13), sh = new Shape(34, 13);
  sh.poly([[9, 12], [12, 10], [27, 10], [31, 12], [30, 13], [10, 13]], 3);
  sh.ell(6, 8, 5, 4.6, 1); sh.rect(10, 6, 2, 5, 2); sh.rect(12, 5, 2, 7, 4);
  render(img, sh, { 1: { R: Hh, b: 4, mode: 'ball' }, 2: box(Hh, 3, { hi: 0 }), 3: flat(E.deep, 1), 4: box(Hh, 5, { hi: 1 }) });   // a stoneware pot: its belly, its neck, its rolled lip
  for (let y = 7; y < 10; y++) img.px(13, y, E.deep[0]);
  for (const [x, y] of [[16, 10], [17, 10], [18, 10], [23, 11], [24, 11]]) img.px(x, y, S[6]);                                             // the light on the wet
  const q = new Shape(34, 13); q.line(15, 9, 33, 1, 1, 1); q.poly([[21, 6], [33, 0], [33, 3], [24, 8]], 2);
  render(img, q, { 1: flat(WX, 1), 2: { R: WX, b: 1, mode: 'box', hi: 1, lo: 1, lf: 0, rt: 0 } });
  for (const [x, y] of [[27, 4], [28, 4], [30, 3], [31, 3]]) img.px(x, y + 1, WX[0]);
  img.px(15, 9, E.deep[0]); img.px(16, 8, E.deep[1]);
  return done(img);
}
// the kick-step of the stacks: two treads, boxed in
function kickStep() {
  const img = new Img(28, 16), sh = new Shape(28, 16);
  sh.rect(2, 9, 12, 7, 3); sh.rect(13, 3, 13, 13, 3);
  sh.rect(1, 7, 13, 2, 1); sh.rect(12, 1, 15, 2, 1); sh.rect(2, 9, 2, 7, 2); sh.rect(13, 3, 2, 13, 2); sh.rect(24, 3, 2, 13, 2);
  render(img, sh, { 1: box(Wd, 3, { hi: 2 }), 2: box(Wd, 4, { hi: 0 }), 3: flat(Wd, 2) });
  for (let x = 4; x < 13; x++) img.px(x, 9, Wd[1]); for (let x = 15; x < 24; x++) img.px(x, 3, Wd[1]);
  { const c = new Shape(28, 16); c.ring(19.5, 16, 3, 5, 1, -Math.PI, 0); render(img, c, { 1: flat(Wd, 4) }); for (let y = 12; y < 16; y++) for (let x = 17; x < 22; x++) if (Math.hypot(x + 0.5 - 19.5, y + 0.5 - 16) < 3) img.px(x, y, Wd[0]); }   // a hand hole cut in its side
  return done(img);
}
// a drift of books slid down off a shelf: a low heap of them lying, one on end against it
function bookDrift() {
  const img = new Img(54, 18);
  flatBook(img, 2, 18, 14, bk(1), 4); flatBook(img, 17, 18, 16, bk(4), 4); flatBook(img, 34, 18, 13, bk(2), 4);
  flatBook(img, 6, 14, 13, bk(3), 3); flatBook(img, 20, 14, 15, bk(0), 4); flatBook(img, 10, 11, 12, bk(6), 3); flatBook(img, 22, 10, 11, bk(5), 3);
  const sh = new Shape(54, 18); sh.poly([[46, 18], [52, 18], [42, 3], [38, 6]], 1); sh.poly([[50, 18], [52, 18], [42, 3], [41, 4]], 2);
  render(img, sh, { 1: flat(S, 5), 2: flat(WX, 1) });
  for (const t of [0.25, 0.75]) { const x = lerp(39, 47, t), y = lerp(6, 17, t); img.px(x, y, G[2]); img.px(x + 1, y - 1, G[2]); img.px(x + 2, y - 1, G[3]); }
  for (let k = 0; k < 13; k++) img.px(Math.round(lerp(38, 46, k / 12)), Math.round(lerp(6, 18, k / 12)), S[3]);
  return done(img);
}
// stubs of candle on a brass dish, the wax run together; one still alight
function candleStubs() {
  const img = new Img(24, 14), sh = new Shape(24, 14);
  sh.rect(3, 12, 18, 2, 1); sh.rect(1, 10, 3, 2, 1); sh.rect(20, 10, 3, 2, 1); sh.rect(5, 11, 14, 1, 2);
  for (const [x, h] of [[5, 3], [10, 8], [16, 5]]) sh.rect(x, 11 - h, 3, h, 3);
  render(img, sh, { 1: box(Bz, 4), 2: flat(WX, 1), 3: { R: WX, b: 1, mode: 'box', hi: 1, rt: 1, lf: 1, lo: 0 } });
  for (const x of [6, 11, 17]) img.px(x, x === 11 ? 2 : x === 6 ? 7 : 5, I[1]);
  img.px(13, 6, WX[1]); img.px(13, 7, WX[1]); img.px(13, 8, WX[1]); img.px(9, 9, WX[1]); img.px(9, 10, WX[1]);                               // the wax run down
  return { img: done(img), flames: [[11, 3]] };
}
// the reading-room bell, stood on a book: a turned oak handle, a round-shouldered bell with a flared lip
function handBell() {
  const img = new Img(20, 24); flatBook(img, 1, 24, 18, bk(0), 4);
  const sh = new Shape(20, 24);
  sh.turn(10, [[0, 1.5], [1, 2], [3, 1.5], [4, 1], [6, 1.5], [7, 1.5]], 1);
  sh.turn(10, [[7, 2.5], [8, 3.6], [9, 4.2], [13, 4.4], [16, 5.4], [18, 7], [20, 7]], 2);
  render(img, sh, { 1: cyl(Wd, 4), 2: cyl(Bz, 4, { hi: 0, lo: 0 }) });
  for (let x = 3; x < 17; x++) if (sh.get(x, 18) === 2) img.px(x, 18, Bz[2]);                                                       // the line over the lip
  for (let x = 4; x < 16; x++) if (sh.get(x, 13) === 2) img.px(x, 13, Bz[3]);                                                       // a cast band at the waist
  return done(img);
}
// a little orrery hung from the vault: a brass arm, the sun, the earth, the moon and a red wanderer on their wires
function orrery() {
  const img = new Img(38, 32); chainV(img, 19, 0, 6, Bz);
  const sh = new Shape(38, 32); sh.rect(3, 6, 32, 2, 1); sh.rect(17, 5, 4, 4, 2); render(img, sh, { 1: box(Bz, 4, { hi: 2 }), 2: box(Bz, 4) });
  for (const [x, len] of [[5, 9], [13, 15], [33, 12]]) for (let y = 8; y < 8 + len; y++) img.px(x, y, I[4]);
  sphere(img, 5, 19.5, 2.5, E.moon, 1); sphere(img, 13.5, 26.5, 3.5, S, 5); img.px(12, 25, Hh[6]); img.px(13, 25, Hh[6]); img.px(12, 26, Hh[5]); img.px(14, 28, Hh[5]); img.px(15, 28, Hh[5]);
  sphere(img, 33, 22, 2.5, Cp, 2); for (let y = 9; y < 12; y++) { img.px(23, y, I[4]); img.px(24, y, I[3]); } sphere(img, 23.5, 16.5, 5, G, 2);
  return done(img);
}
// a book left on its chain under the vault, and a second chain with nothing on its ring
function chainedBook() {
  const img = new Img(26, 34); chainV(img, 6, 0, 15, Bz); chainV(img, 17, 0, 18, Bz);
  const sh = new Shape(26, 34); sh.ring(6.5, 18, 1.8, 3.4, 1, -Math.PI * 0.35, Math.PI * 1.2);
  sh.rect(12, 20, 10, 14, 2); sh.rect(20, 21, 3, 13, 3); sh.rect(14, 32, 8, 2, 3); sh.rect(12, 20, 2, 14, 4); sh.rect(16, 18, 3, 2, 5);
  render(img, sh, { 1: box(Bz, 4, { hi: 1 }), 2: flat(Gr, 3), 3: flat(WX, 1), 4: flat(Gr, 2), 5: box(Bz, 4) });
  for (let x = 14; x < 20; x++) img.px(x, 20, Gr[4]); for (let y = 22; y < 34; y += 2) img.px(22, y, WX[0]); img.px(22, 33, WX[0]);
  for (const y of [23, 29]) { img.px(12, y, G[2]); img.px(13, y, G[3]); } stamp(img, ['gG', 'kg'], { g: G[2], G: G[3], k: G[1] }, 16, 25);
  return done(img);
}
// a swag of wine velvet under the vault on three brass bosses: two falls of cloth, short tails, a gold fringe
function swag() {
  const img = new Img(68, 26);
  for (const [x0, x1] of [[4, 34], [34, 64]]) for (let x = x0; x < x1; x++) { const t = (x + 0.5 - x0) / (x1 - x0), s = Math.sin(t * Math.PI), top = Math.round(3 + s * 3), bot = Math.round(8 + s * 9);
    for (let y = top; y <= bot; y++) { const v = (y - top) / (bot - top + 1); img.px(x, y, y === bot ? G[2] : y === bot - 1 ? Cp[0] : Cp[v < 0.22 ? 2 : v < 0.45 ? 1 : v < 0.62 ? 2 : v < 0.8 ? 1 : 0]); } if (x % 4 < 2) img.px(x, bot + 1, G[1]); }
  for (const [x0, w, len] of [[1, 8, 20], [30, 8, 14], [59, 8, 20]]) for (let i = 0; i < w; i++) { const L = len - [0, 2, 5, 3, 6, 4, 7, 9][x0 > 40 ? 7 - i : i]; for (let j = 0; j < L; j++) img.px(x0 + i, 4 + j, j >= L - 1 ? G[2] : Cp[[1, 2, 2, 0, 1, 2, 0, 1][i]]); }
  for (const x of [4.5, 34, 63.5]) { sphere(img, x, 4, 3.5, Bz, 4); img.px(Math.floor(x), 4, Bz[2]); img.px(Math.floor(x) - 1, 4, Bz[2]); }
  return done(img);
}

export const MORE = [
  { k: 'globe', at: 'floor', paint: globe, weight: 0.8 },
  { k: 'lectern', at: 'floor', paint: lectern, weight: 0.9 },
  { k: 'ladder', at: 'floor', paint: ladder, weight: 0.9 },
  { k: 'press', at: 'floor', paint: press, weight: 0.7 },
  { k: 'hourglass', at: 'floor', paint: hourglass, weight: 0.6 },
  { k: 'bellPlaque', at: 'wall', paint: bellPlaque, weight: 1, lift: [3, 5] },
  { k: 'window', at: 'wall', paint: window_, weight: 1.2, lift: [2, 4] },
  { k: 'chainedShelf', at: 'wall', paint: chainedShelf, weight: 1, lift: [2, 4] },
  { k: 'hanging', at: 'wall', paint: hanging, weight: 1, lift: [2, 4] },
  { k: 'wheel', at: 'ceil', paint: wheel, weight: 1 },
  { k: 'openTome', at: 'floor', layer: 'front', paint: openTome, weight: 1.2 },
  { k: 'scrolls', at: 'floor', layer: 'front', paint: scrolls },
  { k: 'inkSpill', at: 'floor', layer: 'front', paint: inkSpill, weight: 0.8 },
  { k: 'kickStep', at: 'floor', layer: 'front', paint: kickStep },
  { k: 'bookDrift', at: 'floor', layer: 'front', paint: bookDrift, weight: 1.2 },
  { k: 'candleStubs', at: 'floor', layer: 'front', paint: candleStubs, weight: 0.8 },
  { k: 'handBell', at: 'floor', layer: 'front', paint: handBell, weight: 0.6 },
  { k: 'orrery', at: 'ceil', layer: 'front', paint: orrery, weight: 1 },
  { k: 'chainedBook', at: 'ceil', layer: 'front', paint: chainedBook, weight: 1 },
  { k: 'swag', at: 'ceil', layer: 'front', paint: swag, weight: 1.2 },
];
