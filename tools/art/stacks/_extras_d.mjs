// columns and pillars: see the roster in _extras_a.mjs
import { Img, Shape, render, OK, BZ, IR, ST, ER, WX, SK, GD, HL, block, hash, idx, done, Item, OL, BL } from './_extras_kit.mjs';

const P = (R, b, mode = 'cyl', o = {}) => ({ R, b, mode, ...o });
const mk = (w, h, fn, parts, ex, ol = true) => { const img = new Img(w, h), sh = new Shape(w, h); fn(sh); render(img, sh, parts); if (ex) ex(img, sh); return ol ? done(img) : img; };
const grain = (img, x0, y0, x1, y1, seed, c = OK[2]) => { for (let k = 0; k < (x1 - x0 + 1) * (y1 - y0 + 1) / 16; k++) { const x = x0 + Math.floor(hash(k, seed, 1) * (x1 - x0 + 1)), y = y0 + Math.floor(hash(k, seed, 2) * (y1 - y0 + 1)), n = 3 + Math.floor(hash(k, seed, 3) * 8); for (let i = 0; i < n; i++) if (img.a(x, y + i) && y + i <= y1) img.px(x, y + i, c); } };
const brassBand = (img, x0, x1, y, h = 3) => { for (let j = 0; j < h; j++) for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0 + 1); img.px(x, y + j, BZ[Math.max(1, Math.min(6, 4 + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) + (j === 0 ? 1 : j === h - 1 ? -1 : 0)))]); } };

function pierOak() {
  const img = new Img(30, 130);
  block(img, 0, 118, 30, 12, OK, 3, { hi: 1 }); block(img, 2, 112, 26, 6, OK, 4, { hi: 2 }); block(img, 4, 10, 22, 102, OK, 3, { hi: 0 }); block(img, 2, 4, 26, 6, OK, 4, { hi: 1 }); block(img, 0, 0, 30, 4, OK, 3, { hi: 2 });
  grain(img, 5, 11, 25, 111, 4);
  for (const y of [18, 66]) { block(img, 8, y, 14, 42, OK, 2, { hi: 0 }); block(img, 10, y + 3, 10, 36, OK, 3, { hi: 1 }); grain(img, 10, y + 4, 19, y + 38, y, OK[2]); }
  for (const y of [14, 62, 110]) img.hline(4, 25, y, OK[1]); img.vline(4, 10, 111, OK[2]); img.vline(25, 10, 111, OK[4]);
  for (const y of [38, 86]) { img.px(14, y, BZ[3]); img.px(15, y, BZ[5]); img.px(14, y + 1, BZ[2]); img.px(15, y + 1, BZ[3]); }
  for (let x = 3; x < 28; x += 4) img.px(x, 123, OK[2]); return done(img); }
function colIron() {
  const sh = new Shape(22, 130);
  return mk(22, 130, (s) => { s.rect(5, 12, 12, 100, 1); s.turn(11, [[0, 10], [4, 10], [6, 8], [10, 7], [12, 6]], 2); s.rect(3, 54, 16, 4, 3); s.rect(3, 90, 16, 4, 3); s.turn(11, [[110, 6], [114, 8], [120, 9.5], [124, 10.5], [130, 10.5]], 2); s.rect(3, 26, 16, 3, 3); },
    { 1: P(IR, 3), 2: P(IR, 3, 'cylH'), 3: P(IR, 4, 'cyl') },
    (img) => { for (let y = 16; y < 110; y += 7) { img.px(7, y, IR[5]); img.px(8, y, IR[1]); img.px(14, y + 3, IR[5]); img.px(15, y + 3, IR[1]); }
      for (const y of [26, 54, 90]) for (let x = 4; x < 18; x += 3) { img.px(x, y + 1, IR[5]); img.px(x + 1, y + 1, IR[1]); }
      for (let x = 5; x < 17; x++) for (const y of [41, 74]) img.px(x, y, IR[1]);   // plate seams
      for (let x = 2; x < 20; x += 5) { img.px(x, 122, IR[5]); img.px(x + 1, 122, IR[1]); } for (let y = 100; y < 112; y++) if (hash(y, 3) > 0.7) img.px(6, y, ER[3]);
      img.px(10, 3, IR[5]); }); }
function pierStone() {
  const img = new Img(34, 130), ex = [14, 12, 16, 11, 13, 15, 12, 14];
  let y = 128, k = 0; block(img, 0, 118, 34, 12, ST, 3, { hi: 1 }); block(img, 2, 112, 30, 6, ST, 4, { hi: 1 });
  y = 112; while (y > 10) { const h = Math.min(y - 10, ex[k % 8]), y0 = y - h; for (let x = 4; x < 30; x++) for (let j = 0; j < h; j++) { const Y = y0 + j; let t = 3 + (x < 7 ? -1 : x > 26 ? 1 : 0) + (hash(x >> 2, Y >> 2, k) > 0.7 ? 1 : 0) - (hash(x >> 1, Y, k + 5) > 0.9 ? 1 : 0); if (j === 0) t += 1; if (j === h - 1) t -= 1; img.px(x, Y, idx(ST, t)); }
    for (let x = 4; x < 30; x++) img.px(x, y0, ST[2]); const jx = 8 + ((k * 9) % 17); for (let j = 1; j < h; j++) img.px(jx, y0 + j, ST[2]); y = y0; k++; }
  block(img, 2, 4, 30, 6, ST, 4, { hi: 1 }); block(img, 0, 0, 34, 4, ST, 3, { hi: 2 });
  for (const [x, yy] of [[10, 60], [11, 60], [22, 34], [20, 90], [21, 91]]) img.px(x, yy, ST[1]); for (let j = 0; j < 14; j++) if (hash(j, 4) > 0.3) img.px(6 + (j >> 3), 96 + j, E_G(j));
  return done(img); }
const E_G = (j) => ST[1 + (j & 1)];
function postSpiral() {
  return mk(20, 130, (s) => { s.rect(6, 12, 8, 106, 1); s.rect(3, 4, 14, 8, 2); s.rect(1, 0, 18, 4, 2); s.rect(3, 118, 14, 6, 2); s.rect(1, 124, 18, 6, 2); },
    { 1: P(OK, 3, 'cyl', { tone: (x, y, lx, w) => { const ph = (y + lx * 1.8) % 12; return ph < 4 ? 1 : ph < 8 ? 0 : -1; } }), 2: P(OK, 3, 'box', { hi: 2 }) },
    (img) => { for (let y = 12; y < 118; y++) { const ph = (y + 3 * 1.8) % 12; if (ph < 1) for (let x = 6; x < 14; x++) { const q = (y + (x - 6) * 1.8) % 12; if (q < 1.2) img.px(x, y, OK[1]); } }
      img.hline(3, 16, 11, OK[1]); img.hline(3, 16, 118, OK[1]); img.hline(2, 17, 3, OK[5]); }); }
function pierNiche() {
  const img = new Img(40, 130);
  block(img, 0, 118, 40, 12, OK, 3, { hi: 1 }); block(img, 2, 112, 36, 6, OK, 4, { hi: 2 }); block(img, 4, 8, 32, 104, OK, 3, { hi: 0 }); block(img, 2, 2, 36, 6, OK, 4, { hi: 1 }); block(img, 0, 0, 40, 3, OK, 3, { hi: 2 });
  grain(img, 5, 9, 35, 111, 2);
  for (const x of [4, 35]) { img.vline(x, 8, 111, x < 20 ? OK[2] : OK[5]); }
  // the niche: an arched recess with a shelf, books standing and one lying
  const nx = 10, nw = 20, ny = 30, nh = 46;
  for (let y = ny; y < ny + nh; y++) for (let x = nx; x < nx + nw; x++) { const dx = (x + 0.5 - (nx + nw / 2)) / (nw / 2), top = y < ny + 10 && dx * dx + ((y + 0.5 - (ny + 10)) / 10) ** 2 > 1; if (top) continue; img.px(x, y, OK[y > ny + nh - 3 ? 2 : x < nx + 2 ? 0 : x > nx + nw - 3 ? 1 : 0 + (hash(x, y, 2) > 0.9 ? 1 : 0)]); }
  for (let x = nx; x < nx + nw; x++) { img.px(x, ny + nh, OK[5]); img.px(x, ny + nh + 1, OK[4]); }
  const shelfY = ny + 30; for (let x = nx; x < nx + nw; x++) { img.px(x, shelfY, OK[4]); img.px(x, shelfY + 1, OK[2]); }
  const bk = (x, yb, w, h, R, t) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - h + j, idx(R, t + (i === 0 ? -1 : i === w - 1 ? 1 : 0) + (j === 0 ? 1 : 0))); img.px(x + 1, yb - h + 2, GD[2]); img.px(x + 1, yb - 3, GD[2]); };
  bk(nx + 2, shelfY, 3, 12, HL, 3); bk(nx + 5, shelfY, 3, 14, E_SK, 3); bk(nx + 8, shelfY, 4, 11, E_GR, 3); bk(nx + 12, shelfY, 3, 13, HL, 2); bk(nx + 15, shelfY, 3, 10, E_ER, 3);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 14; i++) img.px(nx + 3 + i, ny + nh - 3 - 0 + j - 3, j === 0 ? WX[2] : idx(E_ER, 3 + (j === 3 ? -1 : 0))); for (let i = 0; i < 14; i++) img.px(nx + 3 + i, ny + nh - 5 + 1, i > 11 ? WX[1] : WX[2]);
  block(img, 8, 74 + 14, 24, 3, OK, 4, { hi: 1 }); block(img, 8, 26, 24, 2, OK, 4, { hi: 1 });
  brass(img); return done(img); }
const E_SK = SK, E_GR = ST, E_ER = ER;
const brass = (img) => { for (const y of [100]) { img.px(18, y, BZ[3]); img.px(19, y, BZ[5]); img.px(18, y + 1, BZ[2]); img.px(19, y + 1, BZ[3]); img.px(20, y, BZ[3]); img.px(21, y, BZ[5]); } };
function postBanded() {
  return mk(18, 130, (s) => { s.rect(4, 8, 10, 112, 1); s.rect(2, 2, 14, 6, 2); s.rect(0, 0, 18, 3, 2); s.rect(2, 120, 14, 4, 2); s.rect(0, 124, 18, 6, 2); },
    { 1: P(OK, 3, 'cyl'), 2: P(OK, 3, 'box', { hi: 2 }) },
    (img) => { for (const y of [12, 36, 60, 84, 108]) { img.hline(3, 14, y - 1, OK[0]); img.hline(3, 14, y + 4, OK[0]); brassBand(img, 3, 14, y, 4); img.px(6, y + 1, BZ[1]); img.px(11, y + 1, BZ[1]); img.px(8, y + 2, BZ[6]); }
      grain(img, 5, 8, 13, 119, 3); brassBand(img, 1, 16, 124, 2); }); }

export const ITEMS_D = [
  Item('pier_oak', 'oak shelf-pier with raised panels', 'floor', pierOak), Item('col_iron_stack', 'riveted iron stack column', 'floor', colIron), Item('pier_stone', 'coursed stone pier', 'floor', pierStone),
  Item('post_spiral', 'spiral-turned oak post', 'floor', postSpiral), Item('pier_niche', 'oak pier with a book niche', 'floor', pierNiche), Item('post_banded', 'oak post with brass bands', 'floor', postBanded),
];
