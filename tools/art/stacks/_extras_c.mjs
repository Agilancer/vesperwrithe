// edge and trim pieces: see the roster in _extras_a.mjs
import { Img, Shape, render, OK, BZ, IR, WX, SK, GD, block, hash, idx, done, Item, OL, BL } from './_extras_kit.mjs';

const bx = (b, o = {}) => ({ R: OK, b, mode: 'box', ...o }), cyl = (b, o = {}) => ({ R: OK, b, mode: 'cyl', ...o }), cH = (b, o = {}) => ({ R: OK, b, mode: 'cylH', ...o }), ball = (b, o = {}) => ({ R: OK, b, mode: 'ball', ...o });
const mk = (w, h, fn, parts, ex) => { const img = new Img(w, h), sh = new Shape(w, h); fn(sh); render(img, sh, parts); if (ex) ex(img, sh); return done(img); };
// grain: short dark dashes along rows (or columns when vert)
const grain = (img, x0, y0, x1, y1, seed, vert, c = OK[2]) => { for (let k = 0; k < (x1 - x0 + 1) * (y1 - y0 + 1) / 14; k++) { const x = x0 + Math.floor(hash(k, seed, 1) * (x1 - x0 + 1)), y = y0 + Math.floor(hash(k, seed, 2) * (y1 - y0 + 1)), n = 2 + Math.floor(hash(k, seed, 3) * 5); for (let i = 0; i < n; i++) { const X = vert ? x : x + i, Y = vert ? y + i : y; if (img.a(X, Y) && X <= x1 && Y <= y1) img.px(X, Y, c); } } };
const screw = (img, x, y) => { img.px(x, y, BZ[5]); img.px(x + 1, y, BZ[3]); img.px(x, y + 1, BZ[3]); img.px(x + 1, y + 1, BZ[2]); };

function capShelf() {
  const img = new Img(30, 20);
  block(img, 5, 3, 25, 3, OK, 4, { hi: 1 }); block(img, 5, 6, 25, 8, OK, 3, { hi: 1 }); block(img, 5, 14, 25, 2, OK, 2, { hi: 0 });
  block(img, 0, 3, 6, 13, OK, 4, { hi: 1 });
  for (const [rx, ry, c] of [[2.2, 5.5, 2], [1.2, 3.2, 3]]) for (let a = 0; a < 40; a++) { const t = a / 40 * 6.283; img.px(Math.round(2.5 + Math.cos(t) * rx), Math.round(9.5 + Math.sin(t) * ry), OK[c]); }
  img.px(2, 9, OK[1]); img.px(3, 9, OK[1]); img.hline(1, 4, 12, OK[2]);
  grain(img, 7, 7, 29, 12, 3); for (let x = 7; x < 29; x += 9) img.vline(x + 4, 16, 18, OK[1]); screw(img, 3, 4); screw(img, 3, 13);
  img.hline(6, 29, 17, OK[1]); img.hline(7, 28, 18, OK[2]); return done(img); }
function capGallery() {
  const img = new Img(26, 22);
  block(img, 0, 2, 22, 4, OK, 4, { hi: 1 }); block(img, 0, 6, 22, 14, OK, 3, { hi: 0 }); grain(img, 1, 7, 21, 19, 5);
  // brass shoe over the corner: a plate on the end face and a cap on the top
  block(img, 18, 0, 7, 22, BZ, 4, { hi: 1 }); block(img, 16, 0, 9, 3, BZ, 5, { hi: 1 });
  for (const y of [5, 11, 17]) { img.px(21, y, BZ[6]); img.px(22, y, BZ[3]); img.px(21, y + 1, BZ[2]); }
  for (let y = 4; y < 21; y++) if (hash(y, 4) > 0.7) img.px(19, y, BZ[3]);
  return done(img); }
function pilasterTop() {
  const img = new Img(30, 32);
  block(img, 0, 0, 30, 4, OK, 4, { hi: 2 }); block(img, 2, 4, 26, 4, OK, 3, { hi: 1 }); block(img, 4, 8, 22, 3, OK, 4, { hi: 1 }); block(img, 5, 11, 20, 21, OK, 3, { hi: 0 });
  for (let k = 0; k < 4; k++) { const x = 7 + k * 5; for (let y = 12; y < 32; y++) { img.px(x, y, OK[1]); img.px(x + 1, y, OK[2]); img.px(x + 2, y, OK[4]); } for (const y of [12, 31]) img.px(x + 1, y, OK[1]); }
  for (const x of [8, 15, 22]) { img.px(x, 5, BZ[3]); img.px(x + 1, 5, BZ[5]); img.px(x, 6, BZ[2]); img.px(x + 1, 6, BZ[3]); img.px(x + 1, 4, BZ[1]); }
  img.hline(3, 26, 1, OK[5]); for (let x = 5; x < 26; x += 4) img.px(x, 9, OK[1]);
  return done(img); }
function skirting() {
  const img = new Img(96, 14);
  block(img, 0, 0, 96, 3, OK, 4, { hi: 2 }); block(img, 0, 3, 96, 8, OK, 3, { hi: 0 }); block(img, 0, 11, 96, 3, OK, 2, { hi: 1 });
  for (let x = 0; x < 96; x += 24) { block(img, x + 3, 4, 18, 6, OK, 3, { hi: 0 }); img.hline(x + 3, x + 20, 4, OK[1]); img.vline(x + 3, 4, 9, OK[1]); img.hline(x + 4, x + 21, 9, OK[4]); img.vline(x + 21, 5, 9, OK[4]); }
  grain(img, 0, 3, 95, 10, 6); for (let x = 12; x < 96; x += 24) img.vline(x, 3, 10, OK[1]);
  for (const x of [20, 55, 76]) { img.px(x, 12, OK[1]); img.px(x + 1, 12, OK[0]); }   // scuffs
  for (let x = 6; x < 96; x += 24) img.px(x, 1, OK[5]);
  return done(img); }
function doorFrame() {
  const W = 56, H = 94, img = new Img(W, H);
  const jamb = (x) => { block(img, x, 12, 9, 70, OK, 3, { hi: 0 }); img.vline(x + (x ? 2 : 6), 14, 80, OK[2]); img.vline(x + (x ? 3 : 5), 14, 80, OK[4]); };
  jamb(0); jamb(47); for (const x of [9, 46]) img.vline(x, 12, 93, OK[0]);
  for (const x of [10, 11, 44, 45]) for (let y = 13; y < 94; y++) img.px(x, y, x === 10 || x === 45 ? OK[0] : OK[1]);
  for (const x of [0, 45]) { block(img, x, 82, 11, 12, OK, 3, { hi: 1 }); block(img, x, 82, 11, 3, OK, 4, { hi: 2 }); img.hline(x + 2, x + 8, 90, OK[2]); }
  block(img, 0, 0, 56, 5, OK, 4, { hi: 2 }); block(img, 3, 5, 50, 3, OK, 3, { hi: 1 }); block(img, 0, 8, 56, 6, OK, 3, { hi: 1 });
  for (let x = 3; x < 53; x += 5) if (x < 20 || x > 33) { img.px(x, 6, OK[1]); img.px(x, 7, OK[2]); }
  grain(img, 0, 9, 55, 13, 8);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { const d = Math.hypot(i - 3, j - 3); if (d < 3.4) img.px(25 + i, 5 + j, BZ[d < 1.2 ? 6 : d < 2.4 ? 4 : 2]); }
  img.px(14, 49, BZ[3]); return done(img); }
function lintel() {
  const img = new Img(80, 20);
  block(img, 0, 0, 80, 4, OK, 5, { hi: 1 }); block(img, 1, 4, 78, 3, OK, 3, { hi: 1 }); block(img, 0, 7, 80, 9, OK, 3, { hi: 1 }); block(img, 2, 16, 76, 4, OK, 2, { hi: 1 });
  for (let x = 6; x < 74; x += 8) { for (let k = 0; k < 4; k++) { img.px(x + k, 9 + k, OK[1]); img.px(x + 7 - k, 9 + k, OK[1]); img.px(x + k + 1, 9 + k, OK[5]); img.px(x + 6 - k, 9 + k, OK[4]); } img.px(x + 4, 13, OK[1]); }
  for (const x of [1, 76]) { for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) img.px(x + i, 9 + j, BZ[i === 2 ? 3 : j === 0 ? 6 : 4]); }
  for (let x = 4; x < 76; x += 6) { img.px(x, 5, OK[1]); } return done(img); }
function bracket() {
  return mk(24, 30, (sh) => { sh.rect(0, 0, 4, 30, 1); sh.rect(0, 0, 24, 4, 2); sh.curve([[4, 26], [6, 18], [11, 11], [21, 5]], 3, 3, 30); sh.ell(7, 24, 3.4, 3.4, 4); sh.rect(4, 20, 3, 4, 3); },
    { 1: bx(3, { hi: 0 }), 2: bx(4, { hi: 2 }), 3: cyl(3), 4: ball(4) },
    (img) => { screw(img, 1, 7); screw(img, 1, 22); img.px(7, 24, OK[1]); img.px(8, 24, OK[1]); img.px(7, 23, OK[1]); img.px(8, 22, OK[5]); for (let j = 5; j < 28; j += 4) img.px(2, j, OK[1]); }); }
function ladderRailEnd() {
  return mk(18, 42, (sh) => { sh.rect(6, 8, 6, 34, 1); sh.rect(5, 4, 8, 5, 2); sh.rect(12, 18, 6, 3, 3); sh.rect(12, 33, 6, 3, 3); sh.curve([[9, 5], [9, 1], [14, 0], [16, 4]], 4, 2, 20); },
    { 1: cyl(3), 2: { R: BZ, b: 4, mode: 'cyl' }, 3: cH(3), 4: { R: IR, b: 3, mode: 'cylH' } },
    (img) => { for (const y of [10, 14, 38]) img.hline(6, 11, y, OK[1]); img.hline(5, 12, 6, BZ[2]); img.px(6, 5, BZ[6]); img.px(7, 5, BZ[5]); for (let y = 11; y < 41; y += 3) img.px(7, y, OK[5]); img.px(13, 19, OK[1]); img.px(13, 34, OK[1]); }); }
function galleryPost() {
  return mk(16, 42, (sh) => { sh.ell(8, 4, 3.5, 3.5, 3); sh.rect(7, 7, 2, 2, 1); sh.rect(2, 9, 12, 4, 2); sh.turn(8, [[13, 3.2], [16, 3.2], [18, 2.2], [21, 2.2], [24, 4], [28, 4], [31, 2.4], [34, 3], [36, 3]], 1); sh.rect(3, 36, 10, 6, 2); },
    { 1: cyl(3), 2: bx(3, { hi: 2 }), 3: ball(4) }, (img) => { screw(img, 4, 10); screw(img, 10, 10); img.hline(5, 11, 16, OK[1]); img.hline(5, 11, 26, OK[1]); img.hline(5, 11, 28, OK[5]); img.hline(4, 12, 39, OK[1]); }); }
function newel() {
  return mk(24, 52, (sh) => { sh.ell(12, 6, 6, 6, 3); sh.rect(10, 11, 4, 2, 1); sh.rect(4, 13, 16, 4, 2); sh.turn(12, [[17, 4], [20, 3.2], [26, 4.8], [32, 3.4], [36, 3.4], [38, 4.6]], 1); sh.rect(3, 38, 18, 14, 2); },
    { 1: cyl(3), 2: bx(3, { hi: 2 }), 3: ball(4) }, (img) => { for (let k = 0; k < 5; k++) { img.hline(8, 16, 22 + k * 3 - (k > 2 ? 4 : 0), OK[k & 1 ? 2 : 1]); } img.hline(4, 19, 15, OK[1]);
      img.hline(5, 18, 39, OK[1]); for (let y = 42; y < 51; y += 4) img.hline(6, 17, y, OK[2]); img.vline(11, 41, 50, OK[2]); img.px(11, 6, OK[5]); img.px(12, 5, OK[5]); for (const [x, y] of [[8, 4], [9, 3], [15, 8]]) img.px(x, y, OK[5]); const s = 12; img.hline(7, 16, 14, BZ[4]); }); }
function corniceReturn() {
  const img = new Img(44, 26);
  block(img, 0, 0, 44, 3, OK, 5, { hi: 1 }); block(img, 0, 3, 42, 5, OK, 4, { hi: 2 }); img.hline(1, 40, 5, OK[5]);
  block(img, 0, 8, 40, 3, OK, 2, { hi: 1 }); for (let x = 1; x < 38; x += 5) block(img, x, 11, 3, 4, OK, 4, { hi: 1 }); block(img, 0, 15, 38, 3, OK, 4, { hi: 1 });
  block(img, 0, 18, 36, 5, OK, 3, { hi: 1 }); block(img, 0, 23, 34, 3, OK, 2, { hi: 0 });
  // the return: the courses turn the corner and show their ends, stepping in
  for (const [y0, h, x, t] of [[0, 3, 44, 5], [3, 5, 42, 4], [8, 3, 40, 2], [15, 3, 38, 4], [18, 5, 36, 3], [23, 3, 34, 2]]) for (let j = 0; j < h; j++) for (let i = 0; i < 4; i++) { const X = x - 4 + i; if (X < 44 && !(img.a(X, y0 + j))) img.px(X, y0 + j, idx(OK, t - 1 + (i === 3 ? 1 : 0) - (j === h - 1 ? 1 : 0))); }
  for (let y = 11; y < 15; y++) for (let i = 0; i < 3; i++) img.px(36 + i, y, OK[2]);
  return done(img); }
function fascia() {
  const img = new Img(96, 14);
  block(img, 0, 0, 96, 3, OK, 5, { hi: 1 }); block(img, 0, 3, 96, 8, OK, 3, { hi: 0 }); block(img, 0, 11, 96, 3, OK, 2, { hi: 1 }); grain(img, 0, 3, 95, 10, 4);
  for (const x of [18, 50, 77]) img.vline(x, 3, 10, OK[1]);
  for (const [x, lab] of [[6, 0], [30, 1], [58, 2], [84, 3]]) {
    block(img, x, 3, 11, 8, BZ, 4, { hi: 1 }); img.px(x + 1, 4, BZ[1]); img.px(x + 9, 4, BZ[1]);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) img.px(x + 2 + i, 5 + j, i === 6 ? WX[1] : j === 0 ? WX[2] : WX[1]);
    for (let i = 0; i < 6; i++) if (hash(i, lab, 3) > 0.3) img.px(x + 2 + i, 6, SK[1]); for (let i = 0; i < 4; i++) img.px(x + 3 + i, 8, SK[1]); }
  return done(img); }

export const ITEMS_C = [
  Item('cap_shelf', 'shelf end cap: a moulded board with end grain', 'wall', capShelf), Item('cap_gallery', 'gallery shelf end with a brass shoe', 'wall', capGallery), Item('pilaster_top', 'fluted oak pilaster with a moulded capital', 'wall', pilasterTop), Item('skirting', 'oak skirting board with panels', 'floor', skirting),
  Item('door_frame', 'oak doorway frame on plinth blocks', 'floor', doorFrame), Item('lintel', 'carved oak lintel with brass bosses', 'wall', lintel), Item('bracket', 'carved shelf bracket', 'wall', bracket), Item('ladder_rail_end', 'ladder stile end with a brass cap and rail hook', 'wall', ladderRailEnd),
  Item('gallery_post', 'turned gallery rail post', 'floor', galleryPost), Item('newel', 'turned stair newel with a ball cap', 'floor', newel), Item('cornice_return', 'cornice moulding turning its return', 'wall', corniceReturn), Item('fascia', 'shelf-edge fascia with brass label holders', 'wall', fascia),
];
