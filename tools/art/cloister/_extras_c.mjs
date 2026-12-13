// edge and trim pieces: see the roster in _extras_a.mjs
import { Img, Shape, render, M, BZ, VG, GR, WD, idx, hash, mk, bx, cy, cH, ba, fl, Item, inLancet, done, lerp, ivyLeaf, E } from './_extras_kit.mjs';

// ledge end cap with a carved scroll (volute) at the end of the moulded run; the left end of a run
function capScroll() {
  return mk(30, 20, (sh) => { sh.rect(8, 0, 22, 3, 1); sh.rect(9, 3, 21, 2, 2); sh.rect(9, 5, 21, 11, 3); sh.rect(8, 16, 22, 3, 1); sh.ell(8, 10, 7, 7.5, 4); },
    { 1: bx(M, 5), 2: bx(M, 3), 3: bx(M, 4), 4: ba(M, 4) },
    (img) => { const cx = 8, cyy = 10; const sp = []; for (let t = 0; t < 22; t += 0.35) { const a = 5.4 - t * 0.55 + 0, r = 6 - t * 0.27; sp.push([Math.round(cx + Math.cos(a) * r), Math.round(cyy + Math.sin(a) * r)]); }
      for (const [x, y] of sp) if (img.a(x, y)) img.px(x, y, M[1]); for (const [x, y] of sp) if (img.a(x + 1, y - 1) && !sp.some(([a, b]) => a === x + 1 && b === y - 1)) img.px(x + 1, y - 1, M[6]);
      img.px(cx, cyy, M[2]); img.hline(11, 29, 6, M[2]); img.hline(11, 29, 15, M[2]); for (let x = 14; x < 30; x += 8) img.vline(x, 6, 14, M[3]); }); }

// a ledge end, broken off on a slant, the fresh break pale, a dentil course under the cornice, ivy hanging off the lip
function capChamfer() {
  return mk(28, 18, (sh) => { sh.poly([[0, 0], [28, 0], [28, 3], [26, 3], [26, 5], [22, 5], [14, 16], [0, 16]], 1); sh.rect(0, 0, 28, 3, 2); },
    { 1: bx(M, 4), 2: bx(M, 5) },
    (img) => { for (let x = 1; x < 24; x += 4) { img.px(x, 5, M[2]); img.px(x + 1, 5, M[2]); img.px(x, 6, M[2]); img.px(x + 1, 6, M[2]); }
      img.hline(0, 20, 8, M[2]); for (let j = 0; j < 12; j++) { const x = Math.round(lerp(22, 14, j / 11)), y = 5 + j; if (img.a(x, y)) { img.px(x, y, M[7]); if (img.a(x - 1, y)) img.px(x - 1, y, M[6]); } }
      for (let x = 2; x < 12; x++) for (let j = 0; j < 2 + (x & 1); j++) if (img.a(x, 15 - j)) img.px(x, 15 - j, GR[hash(x, j, 2) > 0.4 ? 3 : 4]);
      for (const x of [4, 5]) for (let j = 0; j < 7; j++) img.px(x, 17 + (j > 100 ? 0 : 0) - 0, img.a(x, 17) ? M[3] : 0); }); }

// a base moulding run: plinth, torus roll, scotia, fillet, and the first plain course above
function plinthMoulding() {
  return mk(64, 24, (sh) => { sh.rect(0, 16, 64, 8, 1); sh.rect(2, 12, 60, 4, 2); sh.rect(3, 9, 58, 3, 3); sh.rect(2, 7, 60, 2, 4); sh.rect(3, 0, 58, 7, 5); },
    { 1: bx(M, 4), 2: cH(M, 4), 3: bx(M, 2, { hi: 1 }), 4: bx(M, 5), 5: bx(M, 4, { hi: 1 }) },
    (img) => { for (const x of [21, 42]) { img.vline(x, 16, 23, M[2]); } img.vline(32, 0, 6, M[2]); for (let x = 0; x < 64; x += 21) img.px(x + 22, 17, M[6]);
      img.hline(5, 58, 1, M[5]); for (let x = 4; x < 60; x += 9) img.px(x + (x & 2), 22, M[3]); for (const [x, y] of [[8, 4], [9, 4], [46, 3], [47, 4]]) img.px(x, y, M[3]); }); }

// wall-to-floor skirting: a chamfered marble board with recessed panels, damp at the foot
function skirting() {
  return mk(96, 14, (sh) => { sh.rect(0, 1, 96, 13, 1); sh.rect(0, 0, 96, 1, 2); }, { 1: bx(M, 4, { hi: 1 }), 2: bx(M, 6) },
    (img) => { img.hline(0, 95, 1, M[7]); img.hline(0, 95, 2, M[6]);
      for (let k = 0; k < 4; k++) { const x0 = k * 24 + 3; img.hline(x0, x0 + 17, 4, M[2]); img.vline(x0 + 17, 4, 10, M[2]); img.hline(x0, x0 + 17, 11, M[6]); img.vline(x0, 5, 11, M[6]); img.vline(x0 + 23, 3, 12, M[2]); img.vline(x0 + 24, 3, 12, M[5]); }
      for (let x = 0; x < 96; x++) { const h = hash(x >> 1, 6) > 0.62 ? 2 : 1; for (let j = 0; j < h; j++) if (hash(x >> 2, 3) > 0.35) img.px(x, 12 + j, M[hash(x, j) > 0.5 ? 1 : 2]); }
      for (let x = 28; x < 44; x++) img.px(x, 13, GR[2 + (x & 1)]); for (let x = 70; x < 80; x++) img.px(x, 13, GR[3]); }, true); }

// a pointed-arch doorway: jambs, imposts, a moulded arch with voussoir joints and a keystone; 72 px of clear opening, 44 wide
function archFrame() {
  const W = 64, H = 92, ys = 52, X0 = 10, S = 44, R = 36, img = new Img(W, H), band = (x, y) => { for (let e = 0; e < 14; e++) if (inLancet(x, y, X0 - e, S + 2 * e, ys, R + e)) return e; return -1; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const e = band(x, y); if (e < 0) continue; if (e === 0 && inLancet(x, y, X0, S, ys, R)) continue; if (inLancet(x, y, X0, S, ys, R)) continue;
    const left = x < W / 2; let t = e < 2 ? (left ? 5 : 2) : e < 4 ? 4 : e < 5 ? 2 : e < 7 ? 5 : e < 8 ? 3 : e < 11 ? 4 : e < 12 ? 6 : 3; if (y < ys && e >= 8 && x > W / 2) t += 1;
    img.px(x, y, M[t]); }
  const ydn = (y) => y >= ys;
  for (let y = ys; y < H; y += 8) { const off = ((y - ys) / 8) % 2; img.hline(0, X0 - 1, y, M[2]); img.hline(X0 + S, W - 1, y, M[2]); img.vline(off ? 4 : 6, y, y + 7, M[2]); img.vline(X0 + S + (off ? 4 : 6), y, y + 7, M[2]); }
  for (let x = 0; x < W; x++) for (const y of [ys, ys + 1]) if (img.a(x, y) && (x < X0 || x >= X0 + S)) img.px(x, y, M[y === ys ? 7 : 3]);
  // voussoir joints, radial from the arch's centres
  for (const a of [0.35, 0.7, 1.05, 1.35]) for (const side of [-1, 1]) { const cx = side < 0 ? X0 + R : X0 + S - R, ccx = side < 0 ? cx : cx; for (let r = R + 5; r < R + 12; r += 0.5) { const x = Math.round(ccx + (side < 0 ? -1 : 1) * Math.cos(a) * r * -1 * -1 * (side < 0 ? 1 : 1) * (side < 0 ? -1 : 1)), y = Math.round(ys - Math.sin(a) * r); if (img.a(x, y) && Math.abs(x - W / 2) > 1) img.px(x, y, M[2]); } }
  // keystone
  for (let y = 3; y < 17; y++) for (let x = 29; x < 35; x++) if (img.a(x, y)) img.px(x, y, M[x === 34 ? 5 : x === 29 ? 4 : 6]); img.vline(29, 5, 16, M[2]); img.vline(34, 5, 16, M[2]);
  // plinth feet and imposts' underside
  for (const x0 of [0, X0 + S]) { for (let j = 0; j < 6; j++) for (let i = 0; i < X0; i++) img.px(x0 + i, H - 6 + j, M[j === 0 ? 6 : j === 5 ? 2 : 4 + (i > X0 - 3 ? 1 : 0)]); }
  for (const [x, n] of [[1, 7], [58, 5]]) for (let j = 0; j < n; j++) if (img.a(x, H - 7 - j)) img.px(x, H - 7 - j, GR[3 + (j & 1)]);
  return done(img); }

// a doorway lintel: stepped cornice, a frieze with a carved bell between two lily rosettes, a soffit in shadow
function lintel() {
  return mk(80, 22, (sh) => { sh.rect(0, 0, 80, 3, 1); sh.rect(2, 3, 76, 2, 2); sh.rect(3, 5, 74, 11, 3); sh.rect(2, 16, 76, 4, 4); sh.rect(0, 20, 80, 2, 5); },
    { 1: bx(M, 5), 2: bx(M, 3), 3: bx(M, 4), 4: bx(M, 4, { hi: 1 }), 5: bx(M, 2, { hi: 0 }) },
    (img) => { img.hline(4, 76, 6, M[5]); const bell = ['....XX....', '...XXXX...', '..XXXXXX..', '..XXXXXX..', '.XXXXXXXX.', '.XXXXXXXX.', 'XXXXXXXXXX', 'XXXXXXXXXX']; bell.forEach((r, j) => { for (let i = 0; i < 10; i++) if (r[i] === 'X') img.px(35 + i, 6 + j, M[i > 6 ? 7 : i < 2 ? 3 : 6]); });
      for (let i = 0; i < 10; i++) img.px(35 + i, 14, M[2]); img.px(39, 15, M[7]); img.px(40, 15, M[6]); img.px(39, 16, M[3]); img.px(40, 16, M[3]);
      for (let j = 0; j < 8; j++) img.px(34, 6 + j, M[2]); for (let i = 0; i < 10; i++) img.px(35 + i, 5, M[2]);
      for (const cx of [14, 66]) { for (let a = 0; a < 6; a++) { const an = a * 1.047, x = Math.round(cx + Math.cos(an) * 4), y = Math.round(11 + Math.sin(an) * 3.4); img.px(x, y, M[an < 3.4 && an > 0.1 ? 3 : 6]); img.px(x + 1, y, M[5]); } img.px(cx, 11, M[2]); img.px(cx + 1, 11, M[2]); img.px(cx, 10, M[6]); }
      for (const x of [20, 40, 60]) img.vline(x, 17, 19, M[2]); for (let x = 3; x < 77; x++) if (hash(x >> 2, 5) > 0.7) img.px(x, 19, M[3]); }); }

// the first stones of a pointed arch rising off an impost: pilaster head, bell-shaped capital, abacus, and the arch band
function springer() {
  const W = 40, H = 44, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(0, 30, 18, 3, 1); sh.rect(1, 33, 16, 2, 2); sh.poly([[3, 35], [15, 35], [14, 39], [4, 39]], 3); sh.rect(4, 39, 10, 5, 4);
  render(img, sh, { 1: bx(M, 5), 2: bx(M, 3), 3: bx(M, 4, { hi: 0 }), 4: cy(M, 4) });
  for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) { const d = Math.hypot(x + 0.5 - 32, y + 0.5 - 30); if (d >= 24 && d < 32) { const e = d - 24; img.px(x, y, M[e < 1.2 ? 2 : e < 3 ? 4 : e < 4 ? 3 : e < 6.5 ? 5 : e < 7.4 ? 4 : 6]); } }
  for (const a of [3.3, 3.55, 3.85, 4.2]) for (let r = 24; r < 32; r += 0.5) { const x = Math.round(32 + Math.cos(a) * r), y = Math.round(30 + Math.sin(a) * r); if (img.a(x, y)) img.px(x, y, M[2]); }
  for (let y = 33; y < 39; y++) for (let x = 4; x < 14; x++) if (img.a(x, y) && hash(x, y, 3) > 0.7) img.px(x, y, M[3]);
  img.hline(1, 16, 32, M[2]); img.px(10, 31, M[7]); img.vline(9, 40, 43, M[6]); img.vline(4, 40, 43, M[3]);
  return done(img); }

// a set of bronze door straps: two strap hinges ending in trefoils, studs, a lock plate with its keyhole and a ring pull
function strapSet() {
  const img = new Img(46, 66), st = (x, y, c = 5) => { img.px(x, y, BZ[c]); img.px(x + 1, y, BZ[c - 1]); img.px(x, y + 1, BZ[c - 2]); img.px(x + 1, y + 1, BZ[c - 3]); };
  for (const y0 of [6, 54]) { for (let i = 0; i < 34; i++) { const h = i > 24 ? 4 - Math.floor((i - 24) / 4) : 4; for (let j = 0; j < h; j++) img.px(i, y0 + j + (4 - h >> 1), BZ[j === 0 ? 5 : j === h - 1 ? 2 : 4 - (i % 11 < 1 ? 1 : 0)]); }
    for (let k = 0; k < 3; k++) { const cx = 34 + k * 3, cy = y0 + 2 - (k - 1) * 0 ; } // trefoil leaves: three blobs at the strap end
    for (const [dx, dy] of [[34, 0], [36, -3], [36, 3]]) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) if (!(i === 0 && j === 0) && !(i === 2 && j === 2)) img.px(dx + i + 1, y0 + dy + j, BZ[j === 0 ? 5 : i === 2 ? 4 : 3]);
    img.hline(35, 38, y0 + 2, BZ[3]);
    for (let x = 4; x < 32; x += 7) st(x, y0 + 1, 6);
    for (let j = 0; j < 8; j++) img.px(0, y0 - 2 + j, BZ[2]); for (let j = 0; j < 8; j++) { img.px(1, y0 - 2 + j, BZ[4]); img.px(2, y0 - 2 + j, j % 3 ? BZ[5] : BZ[3]); }
    if (y0 === 54) for (let i = 4; i < 12; i++) for (let j = 0; j < (i % 3 ? 2 : 3); j++) img.px(i, y0 + 4 + j, VG[1 + (i & 1)]); }
  for (let j = 0; j < 13; j++) for (let i = 0; i < 9; i++) img.px(32 + i, 36 + j, BZ[j === 0 ? 6 : i === 8 ? 4 : j === 12 || i === 0 ? 2 : 3]);
  for (let j = 0; j < 4; j++) img.px(36, 40 + j, BZ[0]); img.px(35, 40, BZ[0]); img.px(37, 40, BZ[0]); img.px(36, 38, BZ[5]); st(33, 37, 5); st(38, 45, 5);
  for (let a = 0; a < 40; a++) { const t = a / 40 * 6.283, x = Math.round(20 + Math.cos(t) * 5), y = Math.round(26 + Math.sin(t) * 5); img.px(x, y, BZ[Math.cos(t) - Math.sin(t) > 0.8 ? 6 : Math.cos(t) - Math.sin(t) < -0.5 ? 2 : 4]); }
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { if (j === 4 && i !== 2) continue; img.px(18 + i, 17 + j, BZ[j === 0 ? 6 : i === 4 ? 4 : i === 0 ? 2 : 3]); } img.px(20, 21, BZ[6]); img.px(20, 22, BZ[5]); img.px(21, 22, BZ[4]);
  return done(img, { sel: false }); }

// the end post of a stair balustrade: plinth, panelled shaft, collar, cap and a ball finial, with the rail stub and one turned baluster
function balPost() {
  return mk(32, 48, (sh) => { sh.rect(0, 40, 14, 8, 1); sh.rect(1, 38, 12, 2, 2); sh.rect(2, 14, 10, 24, 3); sh.rect(1, 11, 12, 3, 2); sh.rect(0, 9, 14, 2, 1); sh.ell(7, 5, 4, 4.4, 4);
      sh.rect(14, 18, 18, 4, 5); sh.turn(24, [[22, 2], [24, 2.6], [28, 3.2], [31, 2.2], [34, 3.4], [38, 3.4]], 6); sh.rect(14, 38, 18, 2, 1); sh.rect(14, 40, 18, 8, 1); },
    { 1: bx(M, 4, { hi: 1 }), 2: bx(M, 5), 3: cy(M, 4), 4: ba(M, 4), 5: cH(M, 4), 6: cy(M, 4) },
    (img) => { img.hline(4, 9, 17, M[2]); img.vline(4, 17, 35, M[2]); img.hline(4, 9, 35, M[6]); img.vline(9, 18, 34, M[6]); img.px(8, 3, M[7]); img.px(9, 4, M[6]); for (let x = 15; x < 32; x++) img.px(x, 40 + (x % 5 === 0 ? 1 : 0), M[2]); }); }

// a stair newel: slender square post, octagonal turned middle, bronze collar and an acorn finial
function newel() {
  return mk(20, 60, (sh) => { sh.rect(1, 50, 16, 10, 1); sh.rect(3, 46, 12, 4, 2); sh.rect(5, 18, 8, 28, 3); sh.rect(3, 14, 12, 4, 2); sh.turn(9, [[0, 0.1], [1, 3], [4, 4], [8, 3.2], [11, 1.8], [12, 2], [13, 0.5]], 4); },
    { 1: bx(M, 4, { hi: 1 }), 2: bx(M, 5), 3: cy(M, 4), 4: cy(BZ, 4) },
    (img) => { for (let y = 26; y < 40; y++) { img.px(5, y, M[3]); img.px(12, y, M[6]); } img.hline(5, 12, 26, M[2]); img.hline(5, 12, 40, M[2]); img.hline(5, 12, 41, M[6]); for (let x = 5; x < 13; x++) img.px(x, 19, BZ[x > 9 ? 5 : 3]); img.hline(4, 14, 19, BZ[4]); img.px(13, 19, BZ[6]); img.px(5, 19, BZ[2]);
      img.px(11, 2, BZ[6]); img.px(10, 3, BZ[5]); img.vline(5, 47, 49, M[2]); for (let x = 3; x < 13; x++) if (hash(x, 3) > 0.6) img.px(x, 59, M[2]); }); }

// a string-course band: a cornice over a frieze of carved lilies, a cavetto below
function stringCourse() {
  const L = ['....a....', '...baa...', '...bab...', '.b.bab.a.', '.bb.d.ab.', '..bbdab..', '...cdc...', '....s....', '....s....'], pal = { a: 7, b: 6, c: 4, d: 2, s: 3 };
  return mk(96, 20, (sh) => { sh.rect(0, 0, 96, 3, 1); sh.rect(0, 3, 96, 2, 2); sh.rect(0, 5, 96, 12, 3); sh.rect(0, 17, 96, 3, 4); }, { 1: bx(M, 5), 2: bx(M, 3), 3: bx(M, 4, { hi: 0 }), 4: bx(M, 3, { hi: 1 }) },
    (img) => { for (let k = 0; k < 6; k++) { const x0 = 4 + k * 16; L.forEach((r, j) => { for (let i = 0; i < 9; i++) if (r[i] !== '.') img.px(x0 + i, 7 + j, M[pal[r[i]]]); }); img.px(x0 + 3, 9, M[2]); img.px(x0 + 5, 8, M[2]); img.px(x0 + 4, 16, M[2]);
        const mx = x0 + 12; for (const [dx, dy] of [[0, 11], [-1, 12], [1, 12], [0, 13]]) img.px(mx + dx, dy, M[dx ? 6 : 7]); img.px(mx, 12, M[2]); img.px(mx - 3, 12, M[3]); img.px(mx + 3, 12, M[3]); }
      for (let x = 0; x < 96; x += 4) img.px(x + 1, 17, M[2]); for (let x = 12; x < 96; x += 32) img.vline(x + 4, 5, 16, M[2]); }); }

// a corbel: a stepped ogee bracket carved with an acanthus tip
function corbel() {
  return mk(22, 30, (sh) => { sh.rect(0, 0, 22, 4, 1); sh.rect(2, 4, 18, 3, 2); sh.poly([[3, 7], [19, 7], [18, 11], [16, 15], [14, 19], [13, 23], [11, 25], [9, 23], [8, 19], [6, 15], [4, 11]], 3); sh.ell(11, 27, 3, 2.6, 4); },
    { 1: bx(M, 5), 2: bx(M, 4), 3: cy(M, 4), 4: ba(M, 5) },
    (img) => { img.hline(0, 21, 3, M[2]); img.hline(2, 19, 6, M[2]);
      for (const [y, w] of [[10, 5], [14, 4], [18, 3]]) { for (let i = 0; i <= w; i++) { img.px(11 - i, y + i - 1, M[2]); img.px(11 + i, y + i - 1, M[2]); img.px(11 - i, y + i - 2, M[i < 2 ? 6 : 5]); img.px(11 + i, y + i - 2, M[7]); } }
      img.vline(11, 9, 22, M[3]); img.px(11, 24, M[2]); }); }

export const ITEMS_C = [
  Item('cap_scroll', 'ledge end cap with a carved scroll', 'floor', capScroll), Item('cap_chamfer', 'broken ledge end with dentils and ivy', 'floor', capChamfer),
  Item('plinth_moulding', 'base moulding run: plinth, torus, scotia', 'floor', plinthMoulding), Item('skirting', 'panelled marble skirting', 'floor', skirting),
  Item('arch_frame', 'pointed-arch doorway frame', 'floor', archFrame), Item('lintel', 'doorway lintel with a carved bell and lilies', 'wall', lintel),
  Item('springer', 'arch springer on its impost', 'wall', springer), Item('strap_set', 'bronze door strap hinges, lock plate and ring', 'wall', strapSet),
  Item('balustrade_post', 'balustrade end post with rail and baluster', 'floor', balPost), Item('newel', 'stair newel with a bronze acorn', 'floor', newel),
  Item('string_course', 'string course of carved lilies', 'wall', stringCourse), Item('corbel', 'acanthus corbel', 'wall', corbel),
];
