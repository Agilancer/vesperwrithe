// Still more of the Long Library (tools/art/deco/stacks.mjs takes this list in after MORE): thirty pieces for the back
// of the room and thirty for the front layer, drawn over the hero. The house of the Last Archivist: what keeps the
// records (deed boxes, a book wheel, a vitrine, a cabinet of curiosities, a cask of ink), what keeps the time and the
// weather (a case clock, a barometer, a pendulum), what keeps the scholars (a stove, a gown on its stand, a reading
// table), what keeps the vermin off (a trap, lavender, an owl), and what the Archivist leaves lying (keys, seals,
// spectacles, a satchel). Same oak, brass, iron and book leathers as the stacks; one light, upper right.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, flatBook, spine, BOOKS, bellG, skull, idx, E, Z, lerp } from './_brush.mjs';

const Wd = E.wood, G = E.gold, Hh = E.hall, I = E.iron, WX = E.wax, Bz = E.bronze, S = E.sky, GL = E.glass, Cp = E.carpet, Gr = E.grass,
  Dp = E.deep, Mb = E.marble, St = E.stone, Bn = Z.bone, Gm = Z.gambeson, Fl = E.flame, Ea = E.earth, OL = Wd[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), flat = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o }), ball = (R, b) => ({ R, b, mode: 'ball' });
const bk = (k) => BOOKS[k % BOOKS.length];
// a straight bar or tube painted at its own angle: banded across its width, the band towards the light (up and east)
// the brightest. w its width in px; ends square.
function bar(img, x0, y0, x1, y1, w, R, b, o = {}) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L; let nx = -uy, ny = ux; if (ny > 0 || (ny === 0 && nx < 0)) { nx = -nx; ny = -ny; }
  const pad = w + 1;
  for (let y = Math.floor(Math.min(y0, y1) - pad); y <= Math.max(y0, y1) + pad; y++) for (let x = Math.floor(Math.min(x0, x1) - pad); x <= Math.max(x0, x1) + pad; x++) {
    const px = x + 0.5 - x0, py = y + 0.5 - y0, t = px * ux + py * uy, d = px * nx + py * ny; if (t < 0 || t > L || Math.abs(d) > w / 2) continue;
    const v = d / w; img.px(x, y, idx(R, b + (v > 0.22 ? (o.hi ?? 2) : v > -0.08 ? 1 : v > -0.3 ? 0 : -1)));
  }
}
// a little bell, turned: crown, shoulder, waist, flared lip; s scales it
function smallBell(img, cx, y, R, b, s = 1) {
  const sh = new Shape(img.w, img.h); sh.rect(cx - 1, y, 2, 2, 1);
  sh.turn(cx, [[y + 2, 1.5 * s], [y + 2 + 1 * s, 2.5 * s], [y + 2 + 4 * s, 3 * s], [y + 2 + 6 * s, 3.6 * s], [y + 2 + 7 * s, 4.6 * s], [y + 2 + 8 * s, 4.6 * s]], 2);
  render(img, sh, { 1: box(R, b, { hi: 1 }), 2: cyl(R, b, { hi: 0, lo: 0 }) });
  const yl = y + 2 + Math.round(7 * s) - 1; for (let x = cx - 5 * s; x < cx + 5 * s; x++) if (sh.get(x, yl) === 2) img.px(x, yl, idx(R, b - 2));
  return y + 2 + Math.round(8 * s);
}

// ================================================================ the back of the room: on the floor
// a long-case clock: an arched hood with three finials, a brass dial, the trunk's glass and its pendulum, a plinth
function caseClock() {
  const img = new Img(26, 76), sh = new Shape(26, 76), cx = 13;
  sh.rect(2, 66, 22, 10, 1); sh.rect(1, 64, 24, 2, 2); sh.rect(4, 31, 18, 33, 3); sh.rect(2, 28, 22, 3, 2);
  sh.rect(3, 10, 20, 18, 4); sh.ell(cx, 11, 10, 7, 4); sh.rect(1, 8, 2, 20, 5); sh.rect(23, 8, 2, 20, 5);
  sh.rect(12, 0, 2, 4, 6); sh.rect(1, 5, 2, 3, 6); sh.rect(23, 5, 2, 3, 6);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 4), 3: box(Wd, 3), 4: box(Wd, 3), 5: cyl(Wd, 4), 6: box(G, 3, { hi: 1 }) });
  const d = new Shape(26, 76); d.ell(cx, 17, 8, 8, 1); d.ell(cx, 17, 6.2, 6.2, 2); render(img, d, { 1: ball(Bz, 4), 2: flat(WX, 1) });
  for (const [x, y] of [[cx - 1, 11], [cx - 1, 21], [cx - 6, 16], [cx + 4, 16]]) { img.px(x, y, Wd[1]); img.px(x + 1, y, Wd[1]); img.px(x, y + 1, Wd[1]); img.px(x + 1, y + 1, Wd[1]); }   // the quarters, in blocks
  for (let k = 0; k < 4; k++) img.px(cx, 17 - k, Wd[0]); for (let k = 0; k < 4; k++) img.px(cx + 1 + k, 17 + (k >> 1), Wd[0]);   // the hands
  for (let y = 36; y < 58; y++) for (let x = 9; x < 17; x++) img.px(x, y, x === 16 ? Wd[1] : Dp[x > 13 && y < 42 ? 3 : 1]);                            // the trunk's glass, the dark in it
  for (let y = 36; y < 51; y++) { img.px(12, y, Bz[3]); img.px(13, y, Bz[5]); } sphere(img, 13, 52, 3, Bz, 4);                                        // the pendulum
  for (let y = 34; y < 60; y++) { img.px(8, y, Wd[5]); img.px(17, y, Wd[2]); } for (let x = 8; x < 18; x++) { img.px(x, 35, Wd[5]); img.px(x, 58, Wd[2]); }
  bellG(img, cx, 66, Wd, 4);
  return done(img);
}
// a brass telescope on its oak tripod, aimed up at the dark
function telescope() {
  const img = new Img(44, 58);
  bar(img, 21, 30, 6, 57, 3, Wd, 3); bar(img, 21, 30, 36, 57, 3, Wd, 4); bar(img, 21, 30, 22, 57, 2, Wd, 2);
  bar(img, 7, 31, 39, 9, 5, Bz, 4); bar(img, 30, 15, 41, 7, 7, Bz, 4); bar(img, 2, 35, 9, 30, 3, Bz, 3);
  for (const [x, y] of [[14, 26], [29, 16]]) bar(img, x - 1, y - 2, x + 1, y + 2, 2, Bz, 2);   // its rings
  { const s = new Shape(44, 58); s.rect(19, 24, 5, 7, 1); s.rect(17, 28, 9, 3, 2); render(img, s, { 1: box(Bz, 3), 2: box(Wd, 4) }); sphere(img, 21.5, 26, 2, Bz, 4); }
  for (const [x, y] of [[41, 5], [42, 6], [42, 7], [43, 8]]) img.px(x, y, GL[3]);   // the glass at its mouth
  return done(img);
}
// three deed boxes of black japanned tin, stacked: lids, brass handles, a card in each label frame
function deedBoxes() {
  const img = new Img(34, 38);
  const B = [[2, 26, 30, 12], [4, 15, 26, 11], [7, 4, 22, 11]];
  B.forEach(([x, y, w, h], k) => { const s = new Shape(34, 38); s.rect(x, y + 3, w, h - 3, 1); s.rect(x - 1, y, w + 2, 3, 2); render(img, s, { 1: box(I, 2), 2: box(I, 3, { hi: 2 }) });
    const lx = x + (w >> 1) - 4, ly = y + 5; stamp(img, ['gggggggg', 'gwwwwwwG', 'gwkkwwwG', 'gGGGGGGG'], { g: G[2], G: G[3], w: WX[1], k: Hh[5] }, lx, ly);
    for (const ex of [x + 1, x + w - 3]) { img.px(ex, y + 6, G[2]); img.px(ex + 1, y + 6, G[3]); }
    if (k === 1) { for (let j = 0; j < 2; j++) img.px(x + w - 1, y + 3 + j, Cp[2]); } });
  cord(img, 9, 4, 9, 14, Cp, 2); cord(img, 26, 4, 26, 14, Cp, 2);
  return done(img);
}
// a book wheel: a great wheel on an A-frame, a little shelf at each spoke, each shelf keeping its open book level
function bookWheel() {
  const img = new Img(50, 64), cx = 25, cy = 26, R = 18;
  bar(img, cx, cy, 7, 63, 3, Wd, 3); bar(img, cx, cy, 43, 63, 3, Wd, 4); bar(img, 11, 55, 39, 55, 3, Wd, 3);
  const r = new Shape(50, 64); r.ring(cx, cy, R - 2, R, 1); render(img, r, { 1: box(Wd, 4, { hi: 1 }) });
  for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + 0.26; bar(img, cx, cy, cx + Math.cos(a) * (R - 1), cy + Math.sin(a) * (R - 1), 2, Wd, 3); }
  sphere(img, cx, cy, 3.5, Bz, 4);
  for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + 0.26, x = Math.round(cx + Math.cos(a) * R), y = Math.round(cy + Math.sin(a) * R);
    stamp(img, ['.wwk.wwk.', 'wWWWkWWWw', 'ccccccccc', '...bb....'], { w: WX[1], W: WX[2], k: Hh[5], c: bk(k)[0][bk(k)[1]], b: Wd[2] }, x - 4, y - 3); }
  return done(img);
}
// a cask of ink on its cradle: hooped staves, a brass tap at its head, a pot under it and the drips
function inkCask() {
  const img = new Img(38, 36), sh = new Shape(38, 36);
  sh.ell(20, 15, 15, 12, 1); for (let y = 0; y < 36; y++) for (let x = 0; x < 38; x++) if (x < 7 || x > 33) sh.set(x, y, 0);
  sh.rect(6, 6, 2, 19, 2);
  render(img, sh, { 1: cylH(Wd, 2), 2: box(Wd, 3, { hi: 1 }) });
  for (const x of [10, 11, 18, 19, 26, 27]) for (let y = 0; y < 36; y++) if (sh.get(x, y) === 1) img.px(x, y, idx(I, 2 + (img.get(x, y) === Wd[4] || img.get(x, y) === Wd[5] ? 2 : img.get(x, y) === Wd[3] ? 1 : 0)));
  for (let y = 0; y < 36; y++) for (let x = 7; x < 34; x++) if (sh.get(x, y) === 1 && sh.get(x, y + 1) === 1 && (y === 9 || y === 21)) img.px(x, y, idx(Wd, 1));
  { const t = new Shape(38, 36); t.rect(2, 14, 5, 2, 1); t.rect(3, 12, 2, 2, 2); render(img, t, { 1: box(Bz, 4), 2: box(Bz, 5) }); }
  for (const [x, y] of [[2, 16], [2, 17], [3, 19], [3, 20]]) img.px(x, y, Dp[0]);
  const c = new Shape(38, 36); c.poly([[9, 26], [14, 26], [12, 31], [17, 36], [13, 36], [10, 32], [7, 36], [3, 36], [8, 31]], 1); c.poly([[24, 26], [29, 26], [27, 31], [32, 36], [28, 36], [26, 32], [22, 36], [18, 36], [23, 31]], 1);
  render(img, c, { 1: box(Wd, 3) });
  const p = new Shape(38, 36); p.turn(3, [[29, 2], [30, 2.6], [34, 2.6], [36, 2]], 1); render(img, p, { 1: cyl(Hh, 4) });
  for (let x = 1; x < 6; x++) img.px(x, 29, Dp[0]);
  return done(img);
}
// a long reading table on its trestles: two books open, a closed pile, a candle in a dish
function readingTable() {
  const img = new Img(62, 34), sh = new Shape(62, 34);
  sh.rect(0, 14, 62, 3, 1); sh.rect(2, 17, 58, 2, 2);
  for (const x of [6, 52]) { sh.rect(x, 19, 4, 13, 3); sh.rect(x - 3, 31, 10, 3, 2); } sh.rect(10, 26, 42, 2, 2);
  render(img, sh, { 1: box(Wd, 4), 2: box(Wd, 3), 3: box(Wd, 3) });
  for (const x0 of [4, 32]) stamp(img, ['.wwwwwkwwwww.', 'wWWWWWkWWWWWw', 'cccccccccccc.'], { w: WX[1], W: WX[2], k: Hh[5], c: x0 > 20 ? Cp[2] : Gr[3] }, x0, 11);
  flatBook(img, 19, 14, 10, bk(1), 3); flatBook(img, 20, 11, 8, bk(3), 3); flatBook(img, 19, 8, 10, bk(6), 3);
  { const d = new Shape(62, 34); d.rect(49, 12, 8, 2, 1); render(img, d, { 1: box(Bz, 4) }); }
  const f = candle(img, 52, 12, 6); return { img: done(img), flames: [f] };
}
// a standing candelabrum: a turned shaft on three feet, two pairs of arms swept up, five lights
function candelabrum() {
  const img = new Img(30, 66), cx = 15, sh = new Shape(30, 66);
  sh.turn(cx, [[14, 2], [17, 1.5], [24, 1.5], [26, 3], [28, 1.5], [46, 1.5], [48, 3], [52, 2], [56, 3.5], [60, 2]], 1);
  sh.poly([[cx - 2, 59], [cx + 2, 59], [cx + 11, 66], [cx + 7, 66], [cx, 62], [cx - 7, 66], [cx - 11, 66]], 2);
  sh.curve([[cx, 26], [cx - 6, 25], [cx - 8, 20], [cx - 8, 14]], 3, 2); sh.curve([[cx, 26], [cx + 6, 25], [cx + 8, 20], [cx + 8, 14]], 3, 2);
  sh.curve([[cx, 30], [cx - 10, 30], [cx - 13, 24], [cx - 13, 18]], 3, 2); sh.curve([[cx, 30], [cx + 10, 30], [cx + 13, 24], [cx + 13, 18]], 3, 2);
  for (const [x, y] of [[cx, 13], [cx - 8, 14], [cx + 8, 14], [cx - 13, 18], [cx + 13, 18]]) sh.rect(x - 2, y - 1, 5, 2, 4);
  render(img, sh, { 1: cyl(Bz, 4), 2: box(Bz, 3), 3: box(Bz, 4, { hi: 1 }), 4: box(Bz, 4, { hi: 2 }) });
  const flames = []; for (const [x, y, h] of [[cx, 12, 8], [cx - 8, 13, 6], [cx + 8, 13, 6], [cx - 13, 17, 5], [cx + 13, 17, 4]]) flames.push(candle(img, x - 1, y, h));
  return { img: done(img), flames };
}
// a marble muse on her plinth, head bowed over the book she holds
function muse() {
  const img = new Img(26, 66), sh = new Shape(26, 66);
  sh.rect(2, 56, 22, 10, 1); sh.rect(1, 54, 24, 2, 2); sh.rect(1, 64, 24, 2, 2);
  sh.poly([[6, 54], [20, 54], [18, 30], [16, 18], [10, 18], [7, 30]], 3);
  sh.poly([[16, 18], [19, 22], [20, 30], [17, 31], [16, 24]], 4); sh.poly([[10, 18], [7, 22], [6, 32], [9, 32], [10, 25]], 4);
  sh.ell(14, 12, 4, 5, 5); sh.poly([[10, 9], [13, 6], [18, 8], [19, 13], [17, 11], [12, 10]], 6); sh.rect(12, 16, 4, 3, 5);
  sh.poly([[5, 30], [17, 28], [18, 33], [6, 35]], 7);
  render(img, sh, { 1: box(Mb, 3), 2: box(Mb, 4), 3: cyl(Mb, 4), 4: cyl(Mb, 4), 5: ball(Mb, 4), 6: box(Mb, 5, { hi: 1 }), 7: box(Mb, 6, { hi: 1 }) });
  for (const x of [9, 13, 16]) for (let y = 37; y < 54; y++) if ((y + x) % 7 < 5) img.px(x, y, Mb[x > 14 ? 4 : 2]);   // the falls of her robe
  for (let x = 7; x < 17; x++) img.px(x, Math.round(lerp(34, 32, (x - 7) / 10)), Mb[3]);                                                       // the leaves of the book
  img.px(15, 12, Mb[2]); img.px(16, 12, Mb[2]); img.px(16, 14, Mb[3]);                                                                    // the downcast eye, the mouth
  return done(img);
}
// a vitrine: an oak case on legs, its sloped glass over a red codex laid on a cushion
function vitrine() {
  const img = new Img(40, 46), sh = new Shape(40, 46);
  sh.rect(1, 26, 38, 6, 1); sh.rect(0, 24, 40, 2, 2); for (const x of [3, 34]) sh.rect(x, 32, 3, 14, 3); sh.rect(6, 40, 28, 2, 3);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 4), 3: box(Wd, 3) });
  for (let y = 4; y < 24; y++) for (let x = 2; x < 38; x++) { const top = 4 + Math.round((38 - x) * 0.25); if (y < top) continue; img.px(x, y, Dp[1]); }
  { const c = new Shape(40, 46); c.ell(20, 21, 13, 3, 1); c.rect(9, 13, 20, 7, 2); c.rect(9, 13, 20, 2, 3); render(img, c, { 1: cylH(Cp, 1), 2: box(Cp, 2), 3: flat(WX, 2) }); stamp(img, ['gGGg', 'GgGG', 'gGGg'], { g: G[2], G: G[3] }, 17, 15); }
  for (let x = 2; x < 38; x++) { const top = 4 + Math.round((38 - x) * 0.25); img.px(x, top, GL[4]); img.px(x, top - 1, Wd[3]); }
  for (let y = 5; y < 24; y++) { img.px(2, y, Wd[3]); img.px(37, y, Wd[4]); }
  for (let k = 0; k < 10; k++) { const x = 26 + k, y = 21 - Math.round(k * 1.4); if (y > 4 + Math.round((38 - x) * 0.25)) { img.px(x, y, GL[4]); img.px(x + 1, y, GL[3]); } }
  return done(img);
}
// a basket of wicker for the spoilt sheets, crumpled balls of paper over its rim
function basket() {
  const img = new Img(20, 22), sh = new Shape(20, 22); sh.poly([[1, 7], [19, 7], [16, 22], [4, 22]], 1); sh.rect(0, 6, 20, 2, 2);
  render(img, sh, { 1: { R: Gm, b: 2, mode: 'box', tone: (x, y) => ((y % 3 === 2) ? -1 : ((x + ((y / 3 | 0) % 2) * 2) % 4 < 2 ? 1 : 0)) }, 2: box(Gm, 3) });
  for (const [x, y, r] of [[6, 4, 3.2], [12, 3, 3.6], [16, 5, 2.4]]) { sphere(img, x, y, r, WX, 1); img.px(Math.round(x) - 1, Math.round(y), WX[0]); img.px(Math.round(x), Math.round(y) + 1, WX[0]); }
  return done(img);
}
// an easel with a board on it: a tree of descent drawn out, names in roundels and the lines between
function easel() {
  const img = new Img(34, 64);
  bar(img, 13, 1, 4, 63, 3, Wd, 3); bar(img, 20, 1, 30, 63, 3, Wd, 4); bar(img, 17, 4, 22, 60, 2, Wd, 2);
  const b = new Shape(34, 64); b.rect(3, 10, 28, 30, 1); b.rect(1, 40, 32, 3, 2); render(img, b, { 1: flat(WX, 1), 2: box(Wd, 4) });
  for (let x = 3; x < 31; x++) { img.px(x, 10, WX[2]); img.px(x, 39, WX[0]); } for (let y = 10; y < 40; y++) img.px(30, y, WX[2]);
  const N = [[17, 14], [10, 22], [24, 22], [6, 31], [14, 31], [20, 31], [28, 31]], E2 = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  for (const [a, c] of E2) { const [x0, y0] = N[a], [x1, y1] = N[c]; for (let y = y0 + 2; y <= y0 + 4; y++) img.px(x0, y, Hh[4]); for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) img.px(x, y0 + 4, Hh[4]); for (let y = y0 + 4; y < y1 - 1; y++) img.px(x1, y, Hh[4]); }
  N.forEach(([x, y], i) => stamp(img, ['.kk.', 'kccK', 'kccK', '.KK.'], { k: Hh[4], K: Hh[3], c: i === 0 ? G[3] : i < 3 ? Cp[3] : WX[2] }, x - 2, y - 2));
  return done(img);
}
// a scholar's gown hung on a turned stand, the square cap on its head and the tassel down
function robeStand() {
  const img = new Img(24, 62), cx = 12, sh = new Shape(24, 62);
  sh.turn(cx, [[4, 1.5], [56, 1.5], [57, 3], [59, 2]], 1); sh.poly([[cx - 1, 59], [cx + 1, 59], [cx + 9, 62], [cx - 9, 62]], 2);
  sh.poly([[cx - 4, 10], [cx + 4, 10], [cx + 8, 16], [cx + 10, 44], [cx + 6, 46], [cx + 2, 44], [cx - 2, 46], [cx - 7, 44], [cx - 10, 42], [cx - 8, 16]], 3);
  sh.poly([[cx - 8, 16], [cx - 11, 30], [cx - 9, 32], [cx - 6, 20]], 4); sh.poly([[cx + 8, 16], [cx + 11, 30], [cx + 9, 33], [cx + 6, 20]], 4);
  sh.poly([[cx - 3, 10], [cx + 3, 10], [cx + 1, 24], [cx - 1, 24]], 5);
  sh.rect(cx - 7, 3, 14, 2, 6); sh.rect(cx - 4, 5, 8, 3, 7);
  render(img, sh, { 1: cyl(Wd, 4), 2: box(Wd, 3), 3: { R: Dp, b: 3, mode: 'cyl', tone: (x) => ((x - cx + 20) % 5 === 0 ? -1 : 0) }, 4: cyl(Dp, 2), 5: box(Cp, 2, { hi: 1 }), 6: box(Dp, 3, { hi: 2 }), 7: box(Dp, 2) });
  for (let y = 4; y < 12; y++) img.px(cx + 7, y, G[y === 11 ? 2 : 3]); img.px(cx + 6, 11, G[2]); img.px(cx + 8, 11, G[2]); img.px(cx + 7, 12, G[2]);
  return done(img);
}
// a cabinet of curiosities: glass doors, and on its shelves a skull, a coiled shell, a jar with a thing in it, a crystal
function curioCabinet() {
  const img = new Img(34, 64), sh = new Shape(34, 64);
  sh.rect(1, 6, 32, 46, 1); sh.rect(0, 3, 34, 3, 2); sh.poly([[4, 3], [17, 0], [30, 3]], 2); sh.rect(2, 52, 30, 4, 2); for (const x of [3, 28]) sh.rect(x, 56, 3, 8, 1);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 4) });
  for (let y = 8; y < 50; y++) for (let x = 3; x < 31; x++) img.px(x, y, Dp[x > 16 ? 2 : 1]);
  for (const y of [21, 35]) for (let x = 3; x < 31; x++) { img.px(x, y, Wd[4]); img.px(x, y + 1, Wd[2]); }
  skull(img, 6, 13, Bn, 2, 1); { const s = new Shape(34, 64); s.ell(23, 17, 5, 4, 1); render(img, s, { 1: ball(Gm, 3) }); for (const [x, y] of [[22, 16], [23, 16], [24, 17], [23, 18], [21, 17], [26, 15], [26, 16]]) img.px(x, y, Gm[1]); }
  { const j = new Shape(34, 64); j.turn(10, [[25, 2.5], [27, 2.5], [28, 4], [34, 4], [35, 3.5]], 1); render(img, j, { 1: cyl(Gr, 2) }); for (let x = 7; x < 13; x++) img.px(x, 25, Wd[3]); sphere(img, 10, 31, 2, Gm, 2); for (const [x, y] of [[12, 28], [12, 29], [12, 30]]) img.px(x, y, GL[4]); }
  stamp(img, ['..a..', '.aAb.', '.aAb.', 'aaAbb', '.aAb.'], { a: GL[3], A: GL[5], b: GL[2] }, 21, 30);
  flatBook(img, 5, 49, 10, bk(2), 3); flatBook(img, 6, 46, 8, bk(4), 3); stamp(img, ['.ww.', 'wWWw', 'wWWw', '.ww.'], { w: Bz[3], W: Bz[5] }, 22, 45);
  for (let y = 8; y < 50; y++) { img.px(16, y, Wd[3]); img.px(17, y, Wd[4]); }
  for (let k = 0; k < 8; k++) { img.px(27 + (k >> 2), 9 + k, GL[4]); img.px(12 + (k >> 2), 38 + k, GL[3]); }
  img.px(15, 28, G[3]); img.px(18, 28, G[3]);
  return done(img);
}
// a pot-bellied stove of black iron, its pipe up to the vault, the fire showing red through the grate
function stove() {
  const img = new Img(28, 66), cx = 14, sh = new Shape(28, 66);
  sh.rect(cx - 2, 0, 4, 28, 1); sh.rect(cx - 3, 22, 6, 2, 2);
  sh.turn(cx, [[28, 4], [30, 7], [33, 6], [36, 9], [46, 10], [52, 8], [54, 6]], 3); sh.rect(cx - 9, 54, 18, 3, 2);
  for (const x of [cx - 8, cx + 5]) sh.poly([[x, 57], [x + 3, 57], [x + 4, 66], [x - 1, 66]], 2);
  render(img, sh, { 1: cyl(I, 2), 2: box(I, 3), 3: cyl(I, 2) });
  for (let y = 40; y < 50; y++) for (let x = cx - 5; x < cx + 5; x++) { const slot = (x - cx + 5) % 3 !== 2; img.px(x, y, slot ? (y < 44 ? Fl[1] : y < 47 ? Fl[2] : Fl[3]) : I[3]); }
  for (let x = cx - 6; x < cx + 6; x++) { img.px(x, 39, I[4]); img.px(x, 50, I[1]); }
  stamp(img, ['.bb.', 'bBBb'], { b: I[3], B: I[5] }, cx - 2, 26);
  return done(img);
}
// a stuffed owl on a T-perch: the round face, two great amber eyes, the ear tufts, the speckled breast
function owlPerch() {
  const img = new Img(22, 50), cx = 11, sh = new Shape(22, 50);
  sh.rect(cx - 1, 26, 2, 21, 1); sh.rect(cx - 8, 46, 16, 2, 2); sh.rect(cx - 6, 48, 12, 2, 2); sh.rect(cx - 7, 24, 14, 2, 2);
  sh.ell(cx, 15, 7, 10, 3); sh.poly([[cx - 6, 3], [cx - 3, 7], [cx - 7, 8]], 3); sh.poly([[cx + 6, 3], [cx + 3, 7], [cx + 7, 8]], 3);
  sh.ell(cx, 11, 6, 5, 4); sh.poly([[cx - 6, 14], [cx - 8, 24], [cx - 3, 24]], 5); sh.poly([[cx + 6, 14], [cx + 8, 24], [cx + 3, 24]], 5);
  render(img, sh, { 1: cyl(Wd, 4), 2: box(Wd, 3), 3: ball(Wd, 3), 4: flat(Gm, 3), 5: cyl(Wd, 2) });
  for (const ex of [cx - 3, cx + 2]) stamp(img, ['gG', 'Gk'], { g: G[3], G: G[4], k: Dp[0] }, ex, 10);
  stamp(img, ['k', 'K'], { k: Hh[3], K: Hh[2] }, cx, 13);
  for (const [x, y] of [[cx - 3, 18], [cx + 1, 19], [cx - 1, 21], [cx + 3, 17]]) { img.px(x, y, Gm[2]); img.px(x + 1, y, Gm[2]); }
  for (let x = cx - 6; x < cx + 6; x++) if (img.a(x, 16) && img.get(x, 16) !== Gm[2]) img.px(x, 16, Gm[x < cx ? 3 : 4]);
  for (const x of [cx - 3, cx + 1]) stamp(img, ['bb', 'b.'], { b: Bz[5] }, x, 24);
  return done(img);
}

// ================================================================ the back of the room: on the panelling
// a rack of quills on a little shelf: four pens standing in a turned block, an inkpot beside them
function quillRack() {
  const img = new Img(28, 36), sh = new Shape(28, 36);
  sh.rect(0, 28, 28, 3, 1); sh.poly([[3, 31], [7, 31], [4, 36]], 2); sh.poly([[21, 31], [25, 31], [24, 36]], 2); sh.rect(4, 23, 9, 5, 3);
  render(img, sh, { 1: box(Wd, 4), 2: box(Wd, 3), 3: box(Wd, 3) });
  for (const [x0, x1, y1, R, b] of [[6, 0, 6, WX, 1], [8, 5, 0, Gm, 3], [10, 13, 1, WX, 1], [11, 19, 6, Gm, 4]]) {
    bar(img, x0, 23, x1, y1, 1, Bn, 3); const vx = lerp(x0, x1, 0.5), vy = lerp(23, y1, 0.5), wx = lerp(x0, x1, 0.95), wy = lerp(23, y1, 0.95); bar(img, vx, vy, wx, wy, 3, R, b, { hi: 1 }); }
  const p = new Shape(28, 36); p.turn(20, [[21, 1.5], [22, 2], [23, 3.5], [27, 4], [28, 3.5]], 1); render(img, p, { 1: ball(I, 3) });
  for (let x = 19; x < 22; x++) img.px(x, 21, Dp[0]);
  return done(img);
}
// a picture put away under a dust sheet: the cloth falls in folds over its frame, one gilt corner showing
function dustSheet() {
  const img = new Img(38, 46), sh = new Shape(38, 46);
  sh.rect(2, 2, 34, 34, 1);
  render(img, sh, { 1: box(G, 2) });
  const c = new Shape(38, 46); c.poly([[1, 3], [10, 0], [26, 0], [37, 4], [36, 26], [30, 38], [33, 46], [24, 43], [18, 46], [11, 42], [4, 45], [6, 36], [1, 30]], 1);
  render(img, c, { 1: { R: Gm, b: 2, mode: 'box', hi: 1, tone: (x, y) => { const a = Math.atan2(x - 8, y + 6), c = Math.atan2(x - 30, y + 6), u = x < 19 ? a : c; const k = Math.floor((u + 2) * (x < 19 ? 6 : 7)) % 4; return [0, 1, 0, -1][k]; } } });
  for (let y = 31; y < 37; y++) for (let x = 31; x < 37; x++) if (!c.get(x, y) && x - 31 + (y - 31) < 9) img.px(x, y, G[x > 33 || y < 33 ? 3 : 2]);
  for (const [x, y] of [[9, 5], [10, 6], [11, 7], [26, 4], [25, 5]]) img.px(x, y, Gm[1]);
  return done(img);
}
// a glazed case of moths pinned in rows, the greatest pale and green in the middle
function mothCase() {
  const img = new Img(34, 26), sh = new Shape(34, 26); sh.rect(0, 0, 34, 26, 1); render(img, sh, { 1: box(Wd, 3) });
  for (let y = 3; y < 23; y++) for (let x = 3; x < 31; x++) img.px(x, y, Gm[y < 5 ? 3 : 2]);
  const M = ['aa.....aa', 'aAa.k.aAa', 'aAAakaAAa', '.aAAkAAa.', '..bbkbb..', '.bBb.bBb.', '.bb...bb.'];
  for (const [x, y, R, b] of [[4, 4, Ea, 4], [21, 4, Hh, 4], [4, 14, Hh, 5], [21, 14, Ea, 5]]) stamp(img, M, { a: idx(R, b - 1), A: idx(R, b + 1), b: idx(R, b - 1), B: idx(R, b), k: Dp[1] }, x, y);
  stamp(img, ['aa.....aa', 'aAa.k.aAa', 'aAAakaAAa', 'aAAAkAAAa', '.aAAkAAa.', '..bbkbb..', '.bBb.bBb.', '.bB...Bb.', '.bb...bb.'], { a: Gr[4], A: Gr[5], b: Gr[3], B: Gr[4], k: Dp[1] }, 12, 8);
  for (let x = 3; x < 31; x++) img.px(x, 3, Wd[1]); for (let k = 0; k < 6; k++) { img.px(24 + k, 3 + k * 3, WX[1]); img.px(25 + k, 3 + k * 3, WX[1]); }
  return done(img);
}
// the founder's death mask in plaster, on an oval of black velvet in a gilt frame: the eyes shut
function deathMask() {
  const img = new Img(24, 32), sh = new Shape(24, 32); sh.ell(12, 16, 11.5, 15.5, 1); sh.ell(12, 16, 9.6, 13.6, 2);
  render(img, sh, { 1: ball(G, 2), 2: flat(Dp, 1) });
  const f = new Shape(24, 32); f.poly([[6, 9], [9, 5], [15, 5], [18, 9], [18, 18], [16, 24], [13, 27], [11, 27], [8, 24], [6, 18]], 1); render(img, f, { 1: ball(Bn, 2) });
  stamp(img, ['kkk...kkk', '.ll...ll.'], { k: Bn[1], l: Bn[0] }, 7, 11);                                           // the brows' shade, the lids shut
  const n = new Shape(24, 32); n.poly([[12, 12], [13, 12], [14, 19], [11, 19]], 1); render(img, n, { 1: box(Bn, 3, { hi: 0 }) }); img.px(11, 18, Bn[1]); img.px(10, 18, Bn[1]);   // the nose, its shade to the west
  stamp(img, ['kkkk', '.ll.'], { k: Bn[1], l: Bn[2] }, 10, 21);                                                       // the mouth
  for (let y = 10; y < 22; y++) if (f.get(7, y)) img.px(7, y, Bn[1]);
  return done(img);
}
// a leaf of a gospel book framed: a great initial in gold and blue, a vine down the margin, the lines of the text
function illumination() {
  const img = new Img(28, 36), sh = new Shape(28, 36); sh.rect(0, 0, 28, 36, 1); render(img, sh, { 1: box(Wd, 3) });
  for (let y = 3; y < 33; y++) for (let x = 3; x < 25; x++) img.px(x, y, WX[y < 4 ? 2 : 1]);
  for (let y = 5; y < 15; y++) for (let x = 7; x < 17; x++) img.px(x, y, (x === 7 || x === 16 || y === 5 || y === 14) ? G[3] : S[5]);
  stamp(img, ['.gggg.', 'gG..gG', 'gG....', 'gG.gg.', 'gG..gG', '.ggggG'], { g: G[3], G: G[4] }, 9, 7);
  for (let y = 5; y < 31; y++) img.px(5, y, Gr[4]); for (const y of [8, 15, 22, 28]) { img.px(4, y, Cp[3]); img.px(6, y - 1, Gr[4]); img.px(6, y + 2, Gr[4]); }
  for (const [y, x0, x1] of [[6, 18, 23], [9, 18, 23], [12, 18, 22], [17, 8, 23], [20, 8, 23], [23, 8, 21], [26, 8, 23], [29, 8, 16]]) for (let x = x0; x < x1; x++) if ((x - x0) % 6 < 4) img.px(x, y, Hh[x0 === 8 && y === 17 ? 3 : 4]);
  return done(img);
}
// a niche in the panelling under a round head: a skull, a candle burning on it, a book
function skullNiche() {
  const img = new Img(26, 38), sh = new Shape(26, 38);
  sh.rect(1, 12, 24, 22, 1); sh.ell(13, 13, 12, 12, 1); sh.rect(0, 32, 26, 3, 2); sh.poly([[3, 35], [23, 35], [20, 38], [6, 38]], 3);
  render(img, sh, { 1: box(Wd, 3), 2: box(Wd, 4), 3: box(Wd, 2) });
  for (let y = 4; y < 32; y++) for (let x = 4; x < 22; x++) if ((y >= 13 || Math.hypot(x + 0.5 - 13, y + 0.5 - 13) < 9) ) img.px(x, y, Dp[x > 17 ? 2 : 1]);
  flatBook(img, 5, 32, 16, bk(0), 3); flatBook(img, 7, 29, 12, bk(1), 3); skull(img, 9, 19, Bn, 2, 0); for (let x = 10; x < 16; x++) img.px(x, 26, Bn[1]);
  const f = candle(img, 12, 20, 4); for (const [x, y] of [[11, 20], [14, 20], [14, 21]]) img.px(x, y, WX[1]);
  return { img: done(img), flames: [f] };
}
// a shelf of inks: five bottles, five shapes, five colours of ink, each with its paper label
function inkShelf() {
  const img = new Img(38, 24), sh = new Shape(38, 24); sh.rect(0, 16, 38, 3, 1); sh.poly([[3, 19], [7, 19], [4, 24]], 2); sh.poly([[31, 19], [35, 19], [34, 24]], 2);
  render(img, sh, { 1: box(Wd, 4), 2: box(Wd, 3) });
  const B = [[5, [[4, 1], [6, 1], [7, 3], [16, 3]], Dp, 1], [12, [[2, 1], [5, 1], [6, 2], [9, 3.5], [16, 3.5]], S, 4], [20, [[6, 1.5], [8, 1.5], [9, 3], [16, 3]], Cp, 2], [27, [[1, 1], [6, 1], [8, 2.5], [12, 3], [16, 3]], Gr, 3], [33, [[8, 1], [10, 2], [16, 2]], Ea, 4]];
  for (const [cx, pts, R, b] of B) { const s = new Shape(38, 24); s.turn(cx, pts, 1); render(img, s, { 1: cyl(R, b) }); const y0 = pts[0][0]; img.px(cx - 1, y0 - 1, Wd[2]); img.px(cx, y0 - 1, Wd[3]);
    const ly = 12, w = Math.round(pts[pts.length - 1][1]); for (let x = cx - w + 1; x < cx + w - 1; x++) { img.px(x, ly, WX[1]); img.px(x, ly + 1, WX[x === cx - w + 1 ? 0 : 1]); } }
  return done(img);
}
// a banjo barometer: the broken pediment, the thermometer down its neck, the round dial with its hand
function barometer() {
  const img = new Img(18, 50), cx = 9, sh = new Shape(18, 50);
  sh.poly([[3, 6], [7, 2], [7, 6]], 1); sh.poly([[15, 6], [11, 2], [11, 6]], 1); sh.rect(8, 0, 2, 3, 3); sh.rect(3, 6, 12, 3, 1);
  sh.rect(5, 9, 8, 22, 2); sh.ell(cx, 38, 8.6, 9.6, 2); sh.rect(7, 47, 4, 3, 1);
  render(img, sh, { 1: box(Wd, 4), 2: box(Wd, 3), 3: box(G, 3) });
  for (let y = 11; y < 29; y++) { img.px(8, y, WX[1]); img.px(9, y, y > 19 ? Cp[3] : WX[2]); } sphere(img, 9, 29, 1.5, Cp, 3);
  const d = new Shape(18, 50); d.ell(cx, 38, 6.5, 6.5, 1); d.ell(cx, 38, 5, 5, 2); render(img, d, { 1: ball(Bz, 4), 2: flat(WX, 1) });
  for (let k = 0; k < 5; k++) img.px(cx - 1 + Math.round(k * -0.6), 38 - k, I[1]); for (let k = 0; k < 3; k++) img.px(cx + k, 38 + k, I[1]);
  return done(img);
}
// a bell pull: the little reading-room bell on its curled iron spring, the red cord down from it to a gold tassel
function bellPull() {
  const img = new Img(18, 56);
  const b = new Shape(18, 56); b.rect(2, 0, 3, 8, 1); b.curve([[4, 3], [9, 2], [12, 5], [10, 8]], 2, 2); render(img, b, { 1: box(I, 3), 2: box(I, 4, { hi: 1 }) });
  const yb = smallBell(img, 10, 8, Bz, 4, 1);
  for (let y = yb + 2; y < 44; y++) { img.px(9, y, Cp[(y >> 1) % 2 ? 2 : 3]); img.px(10, y, Cp[(y >> 1) % 2 ? 3 : 4]); }
  const t = new Shape(18, 56); t.ell(10, 45, 2.5, 2, 1); t.poly([[7, 46], [13, 46], [14, 55], [6, 55]], 2); render(img, t, { 1: ball(G, 3), 2: { R: G, b: 2, mode: 'flat', tone: (x) => (x % 2 ? 1 : 0) } });
  return done(img);
}

// ================================================================ the back of the room: under the vault
// a hoist: a pulley block hung from the vault, its rope, a basket of books halfway up, the fall of the rope beside it
function hoist() {
  const img = new Img(26, 74);
  chainV(img, 13, 0, 6, I); const p = new Shape(26, 74); p.rect(10, 6, 6, 10, 1); p.ell(13, 11, 4, 4, 2); render(img, p, { 1: box(Wd, 3), 2: ball(Bz, 4) }); img.px(13, 11, Bz[1]); img.px(12, 11, Bz[1]);
  cord(img, 9, 11, 9, 48, Gm, 2); cord(img, 17, 11, 17, 70, Gm, 2);
  const h = new Shape(26, 74); h.poly([[9, 48], [3, 54], [4, 55], [9, 50], [14, 55], [15, 54]], 1); render(img, h, { 1: flat(Gm, 2) });
  const k = new Shape(26, 74); k.poly([[2, 55], [16, 55], [14, 66], [4, 66]], 1); render(img, k, { 1: { R: Gm, b: 2, mode: 'box', tone: (x, y) => ((y % 3 === 2) ? -1 : ((x + ((y / 3 | 0) % 2) * 2) % 4 < 2 ? 1 : 0)) } });
  spine(img, 4, 56, 3, 6, bk(0)); spine(img, 7, 56, 3, 8, bk(2)); spine(img, 10, 56, 3, 5, bk(4)); spine(img, 13, 56, 2, 7, bk(1), 0);
  for (const y of [70, 71]) { img.px(16, y, Gm[3]); img.px(17, y, Gm[3]); img.px(18, y, Gm[2]); }
  return done(img);
}
// the Archivist's raven in a domed cage of brass wire, hung on a hook
function ravenCage() {
  const img = new Img(28, 54), cx = 14; chainV(img, cx, 0, 10, Bz);
  const r = new Shape(28, 54); r.ring(cx, 12, 2, 3.4, 1); render(img, r, { 1: box(Bz, 4) });
  const bd = new Shape(28, 54); bd.ell(cx + 1, 37, 6, 5, 1); bd.ell(cx - 4, 31, 3, 3, 2); bd.poly([[cx - 7, 31], [cx - 10, 32], [cx - 7, 33]], 3); bd.poly([[cx + 5, 37], [cx + 12, 43], [cx + 9, 44], [cx + 3, 41]], 4);
  render(img, bd, { 1: ball(Dp, 2), 2: ball(Dp, 2), 3: box(I, 3), 4: box(Dp, 2) }); img.px(cx - 5, 30, G[4]);
  for (let x = cx - 2; x < cx + 6; x++) img.px(x, 35, S[5]);
  for (let x = cx - 9; x < cx + 9; x++) img.px(x, 43, Wd[3]);
  for (let k = -3; k <= 3; k++) { const x0 = cx + k * 3; for (let y = 18; y < 50; y++) { const top = 16 + Math.round(Math.abs(k) ** 2 * 0.7); if (y < top) continue; if (img.a(x0, y) && y > 26 && y < 44 && img.get(x0, y) !== Wd[3]) continue; img.px(x0, y, Bz[k > 0 ? 5 : 3]); } }
  const b = new Shape(28, 54); b.rect(cx - 11, 48, 22, 3, 1); b.rect(cx - 9, 51, 18, 2, 2); b.rect(cx - 2, 14, 4, 3, 1); render(img, b, { 1: box(Bz, 4), 2: box(Bz, 3) });
  return done(img);
}
// a hanging sign of the stacks on two chains: a board with a carved open book, the gilt rubbed
function hangingSign() {
  const img = new Img(36, 40); chainV(img, 6, 0, 18, I); chainV(img, 29, 0, 18, I);
  const s = new Shape(36, 40); s.rect(1, 18, 34, 18, 1); s.rect(0, 17, 36, 2, 2); s.rect(3, 36, 30, 2, 2); render(img, s, { 1: box(Wd, 3), 2: box(Wd, 4) });
  const f = new Shape(36, 40); f.rect(4, 21, 28, 12, 1); render(img, f, { 1: { R: Wd, b: 2, mode: 'box', hi: -1, rt: 1, lo: -2, lf: 0 } });
  stamp(img, ['..gggg.gggg..', '.gGGGGgGGGGg.', 'gGGGGGgGGGGGg', 'gGGGGGgGGGGGg', 'gGGGGGgGGGGGg', 'kkkkkkGkkkkkk', '.....kGk.....'], { g: G[2], G: G[3], k: G[1] }, 12, 23);
  return done(img);
}
// a great pendulum on its rod from the vault, the brass bob swung a little east
function pendulum() {
  const img = new Img(28, 84); const p = new Shape(28, 84); p.rect(7, 0, 8, 3, 1); p.rect(9, 3, 4, 3, 2); render(img, p, { 1: box(I, 3), 2: box(I, 4) });
  bar(img, 11, 5, 15, 70, 2, Bz, 3);
  const b = new Shape(28, 84); b.ell(15.5, 74, 9, 9, 1); render(img, b, { 1: ball(Bz, 4) });
  for (let x = 8; x < 24; x++) if (b.get(x, 74)) img.px(x, 74, img.get(x, 74) === Bz[6] ? Bz[5] : Bz[2]);
  return done(img);
}
// an iron lantern on its chain: a pierced roof, four panes of horn, the candle inside
function ironLantern() {
  const img = new Img(20, 52), cx = 10; chainV(img, cx, 0, 18, I);
  const sh = new Shape(20, 52); sh.rect(cx - 2, 18, 4, 3, 1); sh.poly([[cx - 2, 21], [cx + 2, 21], [cx + 8, 28], [cx - 8, 28]], 2); sh.rect(cx - 7, 28, 14, 16, 3); sh.rect(cx - 8, 44, 16, 3, 2); sh.poly([[cx - 4, 47], [cx + 4, 47], [cx + 1, 51], [cx - 1, 51]], 2);
  render(img, sh, { 1: box(I, 3), 2: box(I, 3, { hi: 2 }), 3: flat(I, 2) });
  for (let y = 30; y < 43; y++) for (let x = cx - 5; x < cx + 5; x++) { if (x === cx - 1 || x === cx) { img.px(x, y, I[2]); continue; } img.px(x, y, y > 38 ? Fl[1] : x > cx ? Fl[2] : Fl[1]); }
  for (let y = 33; y < 43; y++) { img.px(cx - 1, y, WX[1]); img.px(cx, y, WX[2]); }
  for (const [x, y] of [[cx - 4, 24], [cx + 3, 24], [cx - 1, 23]]) { img.px(x, y, Fl[2]); img.px(x + 1, y, Fl[2]); }
  return { img: done(img), flames: [[cx, 33]] };
}
// a balance hung from the vault: the beam on its pivot, a book in one pan outweighing a heap of weights in the other
function scales() {
  const img = new Img(40, 46), cx = 20; chainV(img, cx, 0, 8, Bz);
  bar(img, 3, 13, 37, 9, 2, Bz, 4); const p = new Shape(40, 46); p.poly([[cx - 2, 8], [cx + 2, 8], [cx, 14]], 1); p.ell(cx, 11, 2.5, 2.5, 2); render(img, p, { 1: box(Bz, 4), 2: ball(Bz, 4) });
  for (const [x, yt, yp] of [[4, 13, 37], [36, 9, 29]]) { cord(img, x, yt, x - 6, yp, Bz, 3); cord(img, x, yt, x + 6, yp, Bz, 3); const s = new Shape(40, 46); s.poly([[x - 8, yp], [x + 8, yp], [x + 5, yp + 3], [x - 5, yp + 3]], 1); render(img, s, { 1: cylH(Bz, 3) }); }
  flatBook(img, -1, 37, 11, bk(0), 4);
  for (const [x, y, w] of [[31, 29, 4], [35, 29, 3], [32, 27, 3]]) for (let i = 0; i < w; i++) { img.px(x + i, y - 1, I[i === w - 1 ? 4 : 3]); img.px(x + i, y - 2, I[i === w - 1 ? 5 : 4]); }
  return done(img);
}

// ================================================================ the front layer (drawn over the hero): on the boards
// a letter sealed in red: the folded sheet, the blob of wax with its stamp, the stick of wax and the brass seal
function waxSeal() {
  const img = new Img(26, 12), sh = new Shape(26, 12);
  sh.poly([[1, 10], [4, 7], [17, 7], [15, 10]], 1); sh.rect(1, 10, 14, 2, 2);
  render(img, sh, { 1: flat(WX, 2), 2: flat(WX, 1) }); for (let x = 3; x < 15; x++) img.px(x, 9, WX[1]);
  stamp(img, ['.cc.', 'cCCc', 'cCkc', '.cc.'], { c: Cp[2], C: Cp[3], k: Cp[1] }, 7, 7);
  bar(img, 0, 6, 8, 3, 2, Cp, 3);
  const s = new Shape(26, 12); s.turn(21, [[0, 1.5], [3, 2], [4, 1], [7, 1], [8, 2.5], [10, 3]], 1); s.rect(18, 10, 6, 2, 2); render(img, s, { 1: cyl(Wd, 4), 2: cylH(Bz, 3) });
  return done(img);
}
// spectacles folded on a shut book, their round glasses catching the light
function spectacles() {
  const img = new Img(20, 9); flatBook(img, 1, 9, 18, bk(1), 4);
  const g = new Shape(20, 9); g.ring(6.5, 3, 1.4, 2.8, 1); g.ring(13.5, 3, 1.4, 2.8, 1); g.rect(9, 2, 2, 1, 1); g.rect(15, 4, 4, 1, 1); render(img, g, { 1: box(Bz, 4, { hi: 1 }) });
  for (const x of [6, 13]) { img.px(x, 2, GL[4]); img.px(x + 1, 3, GL[3]); img.px(x, 3, GL[2]); img.px(x + 1, 2, GL[2]); }
  return done(img);
}
// a rat at a book's spine: grey-brown, its ear pink, its long bare tail behind it
function rat() {
  const img = new Img(28, 11); flatBook(img, 0, 11, 9, bk(0), 4);
  const sh = new Shape(28, 11); sh.ell(16, 7, 6, 3.6, 1); sh.poly([[11, 5], [7, 8], [8, 10], [12, 10]], 2); sh.ell(12, 5, 2, 1.6, 3); sh.rect(13, 10, 2, 1, 4); sh.rect(19, 10, 2, 1, 4);
  render(img, sh, { 1: ball(Z.rag, 2), 2: box(Z.rag, 2, { hi: 1 }), 3: ball(Z.gut, 2), 4: flat(Z.gut, 2) });
  img.px(10, 6, Dp[0]); img.px(7, 8, Z.gut[2]);
  const t = new Shape(28, 11); t.curve([[21, 8], [24, 10], [27, 9], [27, 6]], 1, 1); render(img, t, { 1: flat(Z.gut, 1) });
  return done(img);
}
// the library cat asleep, curled nose to tail: a grey tabby, its ears up, its tail round its front
function cat() {
  const img = new Img(26, 13), sh = new Shape(26, 13);
  sh.ell(14, 8, 10, 5, 1); sh.ell(6, 8, 4, 3.6, 2); sh.poly([[3, 6], [4, 2], [6, 5]], 3); sh.poly([[7, 5], [9, 2], [10, 6]], 3); sh.curve([[22, 11], [16, 12.5], [8, 12.5], [4, 11.5]], 4, 2);
  const tab = (x, y) => ((x >> 1) % 3 === 0 && y > 4 ? -1 : 0);
  render(img, sh, { 1: { R: Gm, b: 2, mode: 'ball', tone: tab }, 2: ball(Gm, 2), 3: box(Gm, 2, { hi: 1 }), 4: { R: Gm, b: 1, mode: 'box', hi: 1, tone: (x) => ((x >> 1) % 2 ? -1 : 0) } });
  for (let x = 5; x < 9; x++) if (x !== 6) img.px(x, 8, Gm[0]); img.px(4, 9, Z.gut[2]);
  return done(img);
}
// three sheets screwed up into balls and thrown down
function crumpled() {
  const img = new Img(22, 9);
  for (const [x, y, r, b] of [[4, 6, 3, 1], [11, 5.5, 3.6, 1], [18, 6.5, 2.6, 0]]) { sphere(img, x, y, r, WX, b); const X = Math.round(x), Y = Math.round(y); img.px(X - 1, Y, WX[0]); img.px(X, Y, WX[0]); img.px(X + 1, Y - 1, WX[0]); }
  for (let x = 1; x < 22; x++) if (img.a(x, 8)) img.px(x, 8, WX[0]);
  return done(img);
}
// a reading glass laid on a page: the brass rim, the lens, the turned handle
function magnifier() {
  const img = new Img(28, 11), pg = new Shape(28, 11); pg.poly([[1, 11], [3, 8], [22, 8], [24, 11]], 1); render(img, pg, { 1: flat(WX, 1) });
  for (let x = 5; x < 21; x++) if ((x % 6) < 4) img.px(x, 9, Hh[5]);
  bar(img, 13, 6, 26, 2, 2, Wd, 4);
  const r = new Shape(28, 11); r.ell(8, 5.5, 6, 4.4, 1); r.ell(8, 5.5, 4.4, 3, 2); render(img, r, { 1: box(Bz, 4, { hi: 1 }), 2: flat(GL, 3) });
  for (const [x, y] of [[9, 4], [10, 4], [10, 5]]) img.px(x, y, GL[5]); for (let x = 6; x < 10; x++) img.px(x, 6, Hh[4]);
  return done(img);
}
// a bundle of letters, a dozen tied with a red tape and a bow
function letterBundle() {
  const img = new Img(22, 11);
  for (let k = 0; k < 4; k++) { const x = 2 + (k % 2), y = 10 - k * 2; for (let i = 0; i < 17; i++) { img.px(x + i, y, WX[i === 16 ? 2 : 1]); img.px(x + i, y - 1, WX[i === 16 ? 2 : k === 3 ? 2 : 1]); } img.px(x, y, WX[0]); }
  for (let y = 3; y < 11; y++) { img.px(10, y, Cp[3]); img.px(11, y, Cp[3]); } for (let x = 2; x < 20; x++) if (x < 10 || x > 11) img.px(x, 6, Cp[2]);
  stamp(img, ['cc..cc', 'cCccCc', '..cc..', '.c..c.'], { c: Cp[2], C: Cp[4] }, 8, 0);
  return done(img);
}
// a cup and its saucer set down and forgotten, a blue band round the cup
function teacup() {
  const img = new Img(18, 10), sh = new Shape(18, 10);
  sh.rect(1, 8, 16, 2, 1); sh.poly([[4, 1], [13, 1], [12, 7], [5, 7]], 2); sh.ring(14, 4, 1, 2.6, 3, -1.6, 1.6);
  render(img, sh, { 1: cylH(Bn, 2), 2: cyl(Bn, 3), 3: box(Bn, 3, { hi: 1 }) });
  for (let x = 4; x < 14; x++) if (sh.get(x, 3) === 2) img.px(x, 3, S[x > 9 ? 6 : 5]); for (let x = 5; x < 13; x++) img.px(x, 1, Ea[2]);
  return done(img);
}
// a mousetrap set by the shelves: its board, the iron spring and bar drawn back, a wedge of cheese on the plate
function mousetrap() {
  const img = new Img(22, 9), sh = new Shape(22, 9); sh.rect(1, 6, 20, 3, 1); render(img, sh, { 1: box(Wd, 3) });
  bar(img, 3, 6, 9, 0, 1, I, 4); for (let x = 9; x < 13; x++) img.px(x, 0, I[4]); bar(img, 12, 0, 12, 5, 1, I, 4);
  stamp(img, ['.ii.', 'iIIi'], { i: I[3], I: I[5] }, 7, 4);
  stamp(img, ['....gG', '..ggGG', 'gggGGG', 'kgkggk'], { g: G[3], G: G[4], k: G[2] }, 14, 2);
  return done(img);
}
// a skull set on two books, the scholar's reminder
function skullBook() {
  const img = new Img(18, 17); flatBook(img, 1, 17, 16, bk(4), 4); flatBook(img, 2, 13, 14, bk(2), 3); skull(img, 4, 1, Bn, 2, 1);
  return done(img);
}
// a floor cushion of red velvet, gold tassels at its corners, a book left on it
function cushion() {
  const img = new Img(28, 12), sh = new Shape(28, 12); sh.ell(14, 8, 12, 4, 1); sh.rect(3, 7, 22, 4, 1); render(img, sh, { 1: cylH(Cp, 1) });
  for (const x of [1, 25]) stamp(img, ['gG', 'gg', '.g'], { g: G[2], G: G[3] }, x, 8);
  stamp(img, ['..wwwkwww', '.wWWWkWWWw', 'kkkkkkkkkk'], { w: WX[1], W: WX[2], k: Gr[2] }, 9, 2);
  return done(img);
}
// a carpet rolled up and left along the wall: the roll's spiral end, its pattern, the fringe
function rolledRug() {
  const img = new Img(46, 11), sh = new Shape(46, 11); sh.rect(5, 1, 38, 10, 1); render(img, sh, { 1: { R: Cp, b: 1, mode: 'cylH', side: 0, tone: (x) => ((x - 5) % 9 < 2 ? 1 : 0) } });
  for (let x = 6; x < 42; x++) if ((x - 5) % 9 === 0) { img.px(x, 4, G[2]); img.px(x, 5, G[2]); img.px(x + 1, 4, G[2]); img.px(x + 1, 5, G[2]); }
  const e = new Shape(46, 11); e.ell(5, 6, 3.6, 5, 1); e.ring(5, 6, 1.2, 2.6, 2); render(img, e, { 1: flat(Cp, 2), 2: flat(Cp, 0) }); img.px(5, 6, Cp[0]);
  for (let y = 2; y < 11; y += 2) { img.px(43, y, Gm[3]); img.px(44, y, Gm[3]); img.px(45, y, Gm[2]); }
  return done(img);
}
// a broom put down across the boards: the long handle, the binding, the straw head
function broom() {
  const img = new Img(44, 9); bar(img, 1, 6, 28, 3, 2, Wd, 4);
  const h = new Shape(44, 9); h.poly([[28, 2], [31, 1], [43, 2], [44, 9], [30, 7]], 1); render(img, h, { 1: { R: Gm, b: 3, mode: 'box', hi: 1, tone: (x) => ((x >> 1) % 2 ? -1 : 0) } });
  for (let y = 1; y < 8; y++) { img.px(31, y, Cp[2]); img.px(32, y, Cp[3]); }
  return done(img);
}
// a fire bucket of leather, the house's bell painted on it, sand to the brim
function fireBucket() {
  const img = new Img(18, 19), sh = new Shape(18, 19); sh.poly([[2, 6], [16, 6], [14, 19], [4, 19]], 1); sh.rect(1, 5, 16, 2, 2);
  render(img, sh, { 1: cyl(Cp, 1), 2: cylH(Ea, 4) });
  for (let x = 3; x < 15; x++) img.px(x, 5, Gm[3]); bellG(img, 9, 8, G, 2);
  const a = new Shape(18, 19); a.ring(9, 6, 6, 7.2, 1, -Math.PI, 0); render(img, a, { 1: box(I, 3, { hi: 1 }) });
  return done(img);
}
// a book's chain struck off: links heaped, a padlock sprung open beside them
function looseChain() {
  const img = new Img(30, 10); chainS(img, 1, 9, 12, 8, I, -2); chainS(img, 4, 9, 18, 9, I, -3); chainS(img, 10, 8, 20, 9, I, -1);
  const p = new Shape(30, 10); p.rect(21, 4, 8, 6, 1); p.ring(26, 3, 1.4, 3, 2, -Math.PI, 0); render(img, p, { 1: box(I, 3), 2: box(I, 4, { hi: 1 }) });
  for (let y = 3; y < 5; y++) { img.px(28, y, I[4]); img.px(29, y, I[3]); } img.px(24, 6, Dp[0]); img.px(24, 7, Dp[0]);
  return done(img);
}
// the Archivist's ring of keys, dropped: the great iron ring and four keys splayed from it, wards and bows
function keyRing() {
  const img = new Img(28, 12);
  const r = new Shape(28, 12); r.ring(9, 7, 3, 4.6, 1); render(img, r, { 1: box(I, 3, { hi: 1 }) });
  for (const [x1, y1, w] of [[1, 11, 1], [20, 11, 1], [24, 7, 1], [16, 2, 1]]) bar(img, 11, 7, x1, y1, 2, I, 4);
  for (const [x, y, rows] of [[0, 9, ['ii', 'i.', 'ii']], [20, 9, ['iii', '.i.']], [25, 5, ['ii', 'i.', 'ii']], [16, 0, ['iii', 'i.i']]]) stamp(img, rows, { i: I[4] }, x, y);
  stamp(img, ['bb', 'bB'], { b: Bz[4], B: Bz[6] }, 14, 9);
  return done(img);
}
// a candle snuffer laid down: its little cone on a long brass rod, a spill of taper by it
function snuffer() {
  const img = new Img(30, 7); bar(img, 1, 4, 22, 3, 2, Bz, 4);
  const c = new Shape(30, 7); c.poly([[22, 1], [28, 0], [29, 7], [22, 5]], 1); render(img, c, { 1: box(Bz, 4) }); img.px(28, 6, Bz[2]);
  bar(img, 4, 6, 18, 6, 1, WX, 1); img.px(4, 6, I[1]);
  return done(img);
}
// a row of books held between two brass bookends
function bookends() {
  const img = new Img(26, 17); let x = 5; for (let k = 0; k < 5; k++) { const w = k === 2 ? 4 : 3; spine(img, x, 17, w, 11 + (k % 2) * 2 - (k === 4 ? 2 : 0), bk(k * 2 + 1)); x += w; }
  for (const [x0, flip] of [[1, 0], [21, 1]]) { const s = new Shape(26, 17); s.rect(x0, 15, 4, 2, 1); s.rect(flip ? x0 : x0 + 1, 5, 3, 10, 2); s.ell(x0 + 2, 5, 2.4, 2.4, 3); render(img, s, { 1: box(Bz, 3), 2: box(Bz, 4), 3: ball(Bz, 4) }); }
  return done(img);
}
// a scholar's satchel set down: a leather bag, its flap and buckle, papers out of its mouth
function satchel() {
  const img = new Img(24, 17), sh = new Shape(24, 17);
  sh.rect(5, 1, 3, 2, 4); sh.rect(15, 1, 3, 2, 4); sh.rect(3, 0, 18, 2, 4);
  sh.rect(2, 7, 20, 10, 1); sh.poly([[2, 6], [22, 6], [21, 12], [3, 12]], 2);
  render(img, sh, { 1: box(Ea, 4), 2: box(Wd, 3, { hi: 1 }), 4: box(Wd, 3) });
  for (let x = 4; x < 12; x++) { img.px(x, 5, WX[1]); img.px(x + 1, 4, WX[2]); }
  stamp(img, ['bbb', 'b.b', 'bbb'], { b: Bz[5] }, 11, 10); for (let y = 6; y < 10; y++) img.px(12, y, Wd[2]);
  return done(img);
}
// a plaster bust fallen on its back: the broken shoulders to the west, the face up, the nose struck off
function fallenBust() {
  const img = new Img(30, 15), sh = new Shape(30, 15);
  sh.poly([[1, 15], [2, 8], [5, 6], [3, 4], [6, 3], [12, 5], [13, 15]], 1);
  sh.ell(20, 10, 7, 5, 2); sh.poly([[13, 9], [16, 7], [16, 14], [13, 14]], 3); sh.poly([[20, 5], [22, 5], [23, 3], [24, 5]], 4);
  render(img, sh, { 1: box(Bn, 2), 2: ball(Bn, 3), 3: box(Bn, 2), 4: box(Bn, 3) });
  for (const [x, y] of [[4, 5], [5, 6], [3, 8], [2, 10]]) img.px(x, y, Bn[1]);                                     // the break, raw
  stamp(img, ['k..k', 'kk.kk'], { k: Bn[1] }, 17, 7); for (let x = 23; x < 26; x++) img.px(x, 7, Bn[1]);
  stamp(img, ['ww', 'wW'], { w: Bn[2], W: Bn[3] }, 4, 13); stamp(img, ['w.', 'Ww'], { w: Bn[2], W: Bn[3] }, 26, 13);  // chips of it
  return done(img);
}
// a pair of worn slippers of red velvet, kicked off, their toes turned up
function slippers() {
  const img = new Img(26, 8);
  for (const [x, f] of [[1, 0], [13, 1]]) { const s = new Shape(26, 8); s.poly([[x, 8], [x + 1, 5], [x + 6, 4], [x + 10, 2], [x + 12, 3], [x + 11, 8]], 1); s.rect(x + 1, 7, 10, 1, 2); render(img, s, { 1: box(Cp, 2, { hi: 1 }), 2: flat(Gm, 2) });
    for (let i = 1; i < 6; i++) img.px(x + i, 5, Cp[0]); }
  return done(img);
}
// a chess board left mid-game on the boards: the squares, a king fallen, the rest standing
function chess() {
  const img = new Img(26, 13), sh = new Shape(26, 13); sh.poly([[1, 13], [4, 9], [22, 9], [25, 13]], 1); render(img, sh, { 1: flat(Wd, 3) });
  for (let y = 10; y < 13; y++) for (let x = 2; x < 24; x++) if (sh.get(x, y)) img.px(x, y, ((x >> 1) + (y === 12 ? 1 : 0)) % 2 ? Wd[4] : Wd[1]);
  const P = (x, y, R, b, kind) => { const s = new Shape(26, 13); if (kind === 'k') { s.rect(x, y, 2, 6, 1); s.rect(x - 1, y + 5, 4, 2, 1); s.rect(x - 1, y + 1, 4, 1, 1); } else { s.ell(x + 0.5, y + 1.5, 1.4, 1.4, 1); s.poly([[x - 1, y + 7], [x, y + 2], [x + 1, y + 2], [x + 2, y + 7]], 1); } render(img, s, { 1: cyl(R, b) }); };
  P(6, 2, Bn, 3, 'k'); P(11, 3, Bn, 3, 'p'); P(16, 3, Dp, 3, 'p'); P(20, 2, Dp, 3, 'p');
  bar(img, 12, 11.5, 18, 11.5, 2, Dp, 3);
  return done(img);
}
// a footstool: a padded top of red, buttoned, on four turned legs
function footstool() {
  const img = new Img(22, 12), sh = new Shape(22, 12); sh.ell(11, 4, 10, 3.6, 1); sh.rect(1, 4, 20, 3, 1); sh.rect(1, 7, 20, 2, 2);
  for (const x of [2, 18]) sh.turn(x + 1, [[9, 1.5], [10, 1], [12, 1]], 3);
  render(img, sh, { 1: cylH(Cp, 1), 2: box(Wd, 4), 3: cyl(Wd, 4) });
  for (const x of [6, 11, 16]) { img.px(x, 3, Cp[1]); img.px(x + 1, 3, Cp[2]); }
  return done(img);
}

// ================================================================ the front layer: short things under the vault
// the great key of the archive hung on a chain: its bow, the long stem, the wards
function hangingKey() {
  const img = new Img(16, 34), cx = 8; chainV(img, cx, 0, 9, I);
  const r = new Shape(16, 34); r.ring(cx, 13, 2.2, 4.4, 1); render(img, r, { 1: box(I, 4, { hi: 1 }) });
  bar(img, cx, 17, cx, 33, 2, I, 4); stamp(img, ['iii.', 'i.ii', 'iii.', 'i...', 'iiii'], { i: I[4] }, cx + 1, 27);
  stamp(img, ['bb', 'bB'], { b: Bz[4], B: Bz[6] }, cx - 1, 18);
  return done(img);
}
// two bats asleep under the vault, hung by their feet, wings folded about them
function bats() {
  const img = new Img(22, 16);
  for (const [cx, h] of [[6, 12], [15, 15]]) { const s = new Shape(22, 16); s.rect(cx - 1, 0, 1, 2, 1); s.rect(cx + 1, 0, 1, 2, 1); s.poly([[cx - 3, 2], [cx + 4, 2], [cx + 3, h - 4], [cx + 1, h - 2], [cx, h - 2], [cx - 2, h - 4]], 2); s.poly([[cx - 1, h - 3], [cx + 2, h - 3], [cx + 1, h], [cx, h]], 3);
    s.poly([[cx - 2, h], [cx - 1, h - 2], [cx, h]], 3); s.poly([[cx + 1, h], [cx + 2, h - 2], [cx + 3, h]], 3);
    render(img, s, { 1: flat(Ea, 2), 2: { R: Ea, b: 3, mode: 'cyl', tone: (x, y) => (y % 4 === 1 ? -1 : 0) }, 3: ball(Ea, 3) }); img.px(cx, h - 2, Cp[3]); }
  return done(img);
}
// a small bell under the vault on its iron yoke, for the reading-room hours
function vaultBell() {
  const img = new Img(20, 28), cx = 10;
  const y = new Shape(20, 28); y.rect(cx - 1, 0, 2, 4, 1); y.rect(cx - 7, 4, 14, 2, 2); y.rect(cx - 7, 6, 2, 6, 2); y.rect(cx + 5, 6, 2, 6, 2); render(img, y, { 1: box(I, 3), 2: box(I, 3, { hi: 1 }) });
  smallBell(img, cx, 5, Bz, 4, 1.8);
  return done(img);
}
// a bunch of lavender hung head down to keep the moths from the books, tied with a red tape
function lavender() {
  const img = new Img(16, 30), cx = 8; cord(img, cx, 0, cx, 4, Gm, 2);
  for (const [x0, x1] of [[cx - 1, cx - 4], [cx, cx], [cx + 1, cx + 3], [cx, cx - 2], [cx + 1, cx + 5]]) bar(img, x0, 5, x1, 18, 1, Gr, 3);
  stamp(img, ['cc', 'Cc'], { c: Cp[2], C: Cp[3] }, cx - 1, 4); for (let x = cx - 2; x < cx + 3; x++) img.px(x, 6, Cp[2]);
  for (const [x, y] of [[cx - 5, 17], [cx - 1, 19], [cx + 2, 18], [cx - 3, 21], [cx + 5, 17], [cx + 1, 22], [cx - 1, 25]]) stamp(img, ['ab', 'bc', 'ab', 'b.'], { a: E.storm ? S[7] : S[7], b: Z.shroud[2], c: Z.shroud[3] }, x, y);
  return done(img);
}
// brass chimes on a little disc: five tubes of different lengths, the striker hanging among them
function chimes() {
  const img = new Img(22, 30), cx = 11; chainV(img, cx, 0, 4, Bz);
  const d = new Shape(22, 30); d.rect(2, 4, 18, 2, 1); render(img, d, { 1: box(Bz, 4, { hi: 1 }) });
  for (const [x, len] of [[4, 16], [7, 20], [11, 23], [15, 19], [18, 14]]) { for (let y = 6; y < 6 + len; y++) { img.px(x - 1, y, Bz[3]); img.px(x, y, Bz[y < 6 + len - 1 ? 5 : 3]); } img.px(x, 6, Bz[6]); }
  cord(img, 9, 6, 9, 15, Gm, 2); const s = new Shape(22, 30); s.ell(9, 17, 2.4, 2.4, 1); render(img, s, { 1: ball(Wd, 4) });
  return done(img);
}
// a sling of rope netting under the vault, maps rolled in it
function mapSling() {
  const img = new Img(44, 20); cord(img, 3, 0, 8, 10, Gm, 2); cord(img, 41, 0, 36, 10, Gm, 2);
  for (const [x0, y, len, R, b] of [[6, 9, 32, WX, 1], [9, 12, 28, WX, 0], [5, 14, 30, Gm, 3]]) { const s = new Shape(44, 20); s.rect(x0, y - 2, len, 4, 1); render(img, s, { 1: cylH(R, b) }); stamp(img, ['.a', 'ab', 'kb', '.a'], { a: R === WX ? Hh[5] : Gm[2], b: R === WX ? Hh[6] : Gm[3], k: Hh[3] }, x0 + len - 2, y - 2); }
  for (let x = 6; x < 40; x++) { const y = 10 + Math.round(Math.sin(((x - 6) / 34) * Math.PI) * 8); img.px(x, y, Gm[x % 4 < 2 ? 3 : 2]); if (x % 6 === 0) for (let j = 10; j < y; j++) if (!((j + x) % 3)) img.px(x, j, Gm[2]); }
  return done(img);
}
// a star lantern of pierced tin: its points, the light through its holes
function starLantern() {
  const img = new Img(22, 30), cx = 11; chainV(img, cx, 0, 7, I);
  const s = new Shape(22, 30); const pts = []; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 4.2 : 9.5; pts.push([cx + Math.cos(a) * r, 18 + Math.sin(a) * r]); } s.poly(pts, 1); render(img, s, { 1: ball(Hh, 4) });
  for (const [x, y] of [[cx - 1, 17], [cx + 1, 15], [cx - 3, 20], [cx + 2, 20], [cx, 22]]) { img.px(x, y, Fl[3]); img.px(x + 1, y, Fl[2]); }
  return { img: done(img), flames: [] };
}

export const MORE2 = [
  { k: 'caseClock', at: 'floor', paint: caseClock, weight: 0.9 },
  { k: 'telescope', at: 'floor', paint: telescope, weight: 0.7 },
  { k: 'deedBoxes', at: 'floor', paint: deedBoxes, weight: 0.8 },
  { k: 'bookWheel', at: 'floor', paint: bookWheel, weight: 0.8 },
  { k: 'inkCask', at: 'floor', paint: inkCask, weight: 0.7 },
  { k: 'readingTable', at: 'floor', paint: readingTable, weight: 0.8 },
  { k: 'candelabrum', at: 'floor', paint: candelabrum, weight: 0.8 },
  { k: 'muse', at: 'floor', paint: muse, weight: 0.7 },
  { k: 'vitrine', at: 'floor', paint: vitrine, weight: 0.7 },
  { k: 'basket', at: 'floor', paint: basket, weight: 0.7 },
  { k: 'easel', at: 'floor', paint: easel, weight: 0.6 },
  { k: 'robeStand', at: 'floor', paint: robeStand, weight: 0.6 },
  { k: 'curioCabinet', at: 'floor', paint: curioCabinet, weight: 0.7 },
  { k: 'stove', at: 'floor', paint: stove, weight: 0.6 },
  { k: 'owlPerch', at: 'floor', paint: owlPerch, weight: 0.7 },
  { k: 'quillRack', at: 'wall', paint: quillRack, weight: 0.8, lift: [2, 4] },
  { k: 'dustSheet', at: 'wall', paint: dustSheet, weight: 0.8, lift: [2, 4] },
  { k: 'mothCase', at: 'wall', paint: mothCase, weight: 0.8, lift: [3, 5] },
  { k: 'deathMask', at: 'wall', paint: deathMask, weight: 0.7, lift: [3, 5] },
  { k: 'illumination', at: 'wall', paint: illumination, weight: 0.8, lift: [3, 5] },
  { k: 'skullNiche', at: 'wall', paint: skullNiche, weight: 0.8, lift: [2, 4] },
  { k: 'inkShelf', at: 'wall', paint: inkShelf, weight: 0.8, lift: [2, 4] },
  { k: 'barometer', at: 'wall', paint: barometer, weight: 0.7, lift: [3, 4] },
  { k: 'bellPull', at: 'wall', paint: bellPull, weight: 0.8, lift: [2, 3] },
  { k: 'hoist', at: 'ceil', paint: hoist, weight: 0.8 },
  { k: 'ravenCage', at: 'ceil', paint: ravenCage, weight: 0.9 },
  { k: 'hangingSign', at: 'ceil', paint: hangingSign, weight: 0.8 },
  { k: 'pendulum', at: 'ceil', paint: pendulum, weight: 0.7 },
  { k: 'ironLantern', at: 'ceil', paint: ironLantern, weight: 0.9 },
  { k: 'scales', at: 'ceil', paint: scales, weight: 0.7 },
  { k: 'waxSeal', at: 'floor', layer: 'front', paint: waxSeal, weight: 1 },
  { k: 'spectacles', at: 'floor', layer: 'front', paint: spectacles, weight: 0.8 },
  { k: 'rat', at: 'floor', layer: 'front', paint: rat, weight: 1 },
  { k: 'cat', at: 'floor', layer: 'front', paint: cat, weight: 1 },
  { k: 'crumpled', at: 'floor', layer: 'front', paint: crumpled, weight: 0.8 },
  { k: 'magnifier', at: 'floor', layer: 'front', paint: magnifier, weight: 0.8 },
  { k: 'letterBundle', at: 'floor', layer: 'front', paint: letterBundle, weight: 0.9 },
  { k: 'teacup', at: 'floor', layer: 'front', paint: teacup, weight: 0.7 },
  { k: 'mousetrap', at: 'floor', layer: 'front', paint: mousetrap, weight: 0.7 },
  { k: 'skullBook', at: 'floor', layer: 'front', paint: skullBook, weight: 0.9 },
  { k: 'cushion', at: 'floor', layer: 'front', paint: cushion, weight: 0.8 },
  { k: 'rolledRug', at: 'floor', layer: 'front', paint: rolledRug, weight: 0.8 },
  { k: 'broom', at: 'floor', layer: 'front', paint: broom, weight: 0.7 },
  { k: 'fireBucket', at: 'floor', layer: 'front', paint: fireBucket, weight: 0.9 },
  { k: 'looseChain', at: 'floor', layer: 'front', paint: looseChain, weight: 0.8 },
  { k: 'keyRing', at: 'floor', layer: 'front', paint: keyRing, weight: 1 },
  { k: 'snuffer', at: 'floor', layer: 'front', paint: snuffer, weight: 0.6 },
  { k: 'bookends', at: 'floor', layer: 'front', paint: bookends, weight: 0.9 },
  { k: 'satchel', at: 'floor', layer: 'front', paint: satchel, weight: 0.8 },
  { k: 'fallenBust', at: 'floor', layer: 'front', paint: fallenBust, weight: 0.9 },
  { k: 'slippers', at: 'floor', layer: 'front', paint: slippers, weight: 0.6 },
  { k: 'chess', at: 'floor', layer: 'front', paint: chess, weight: 0.8 },
  { k: 'footstool', at: 'floor', layer: 'front', paint: footstool, weight: 0.8 },
  { k: 'hangingKey', at: 'ceil', layer: 'front', paint: hangingKey, weight: 1 },
  { k: 'bats', at: 'ceil', layer: 'front', paint: bats, weight: 1 },
  { k: 'vaultBell', at: 'ceil', layer: 'front', paint: vaultBell, weight: 1 },
  { k: 'lavender', at: 'ceil', layer: 'front', paint: lavender, weight: 0.9 },
  { k: 'chimes', at: 'ceil', layer: 'front', paint: chimes, weight: 0.8 },
  { k: 'mapSling', at: 'ceil', layer: 'front', paint: mapSling, weight: 0.9 },
  { k: 'starLantern', at: 'ceil', layer: 'front', paint: starLantern, weight: 0.9 },
];
