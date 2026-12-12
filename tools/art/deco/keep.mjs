// The Castle Keep's props: the halls where the castle's lesser lords held court, planned their wars and hung their
// kills. The tileset's candle-warm hall stone, red runner, gilt, black iron and oak (tools/art/tiles.mjs TH.keep);
// light from the upper right.
import { Img } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { decoPack } from './_kit.mjs';
import { prop, Shape, render, ol, stamp, idx, chainV, chainS, candle, cloth, box, barrel, bellDevice } from './_craft.mjs';

const Hh = E.hall, CP = E.carpet, G = E.gold, I = E.iron, Wd = E.wood, B = Z.bone, St = E.stone, OL = Hh[0];
const HELM = Z.helm;
// a gilt frame
function frame(img, x, y, w, h, t = 3) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.min(i, j, w - 1 - i, h - 1 - j); if (e >= t) continue; const lit = j === e || w - 1 - i === e; img.px(x + i, y + j, e === 0 ? (lit ? G[3] : G[1]) : e === t - 1 ? G[0] : lit ? G[3] : G[2]); } }
// a sword at any angle: blade, guard, grip, pommel
function sword(sh, x0, y0, x1, y1, pb, pg) { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; sh.line(x0, y0, x0 + ux * L * 0.72, y0 + uy * L * 0.72, pb, 2); sh.line(x0 + ux * L * 0.72 - uy * 4, y0 + uy * L * 0.72 + ux * 4, x0 + ux * L * 0.72 + uy * 4, y0 + uy * L * 0.72 - ux * 4, pg, 2); sh.line(x0 + ux * L * 0.75, y0 + uy * L * 0.75, x1, y1, pg + 1, 2); sh.ell(x1, y1, 1.6, 1.6, pg); }

// a lesser lord's chair of state
function throne() {
  const w = 32, h = 58, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(4, 6, 24, 30, 1); sh.rect(2, 34, 28, 6, 1); sh.rect(3, 40, 4, 18, 1); sh.rect(25, 40, 4, 18, 1); sh.rect(2, 52, 28, 3, 1);
  sh.rect(7, 9, 18, 25, 2); sh.rect(5, 32, 22, 4, 3);
  for (const x of [4, 26]) sh.ell(x + 1, 4, 2.5, 3, 4); sh.poly([[12, 6], [16, 0], [20, 6]], 4);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: CP, b: 2, mode: 'flat', tone: (x, y) => ((x + y) % 6 === 0 ? 1 : x > 21 ? 1 : x < 9 ? -1 : 0) }, 3: { R: CP, b: 3, mode: 'cylH' }, 4: { R: G, b: 2, mode: 'ball' } });
  bellDevice(img, 16, 14, G, 2); for (let x = 7; x < 25; x++) { img.px(x, 9, G[2]); }
  return ol(img, OL);
}
// a suit of plate on its stand, a halberd stood by it
function armour() {
  const w = 30, h = 74, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(24, 6, 2, 66, 5); sh.poly([[22, 8], [28, 4], [29, 14], [24, 14]], 6); sh.poly([[25, 0], [26, 0], [26, 6], [25, 6]], 6);
  sh.rect(6, 68, 16, 6, 7);
  sh.rect(9, 42, 4, 26, 1); sh.rect(15, 42, 4, 26, 1); sh.rect(8, 64, 5, 4, 1); sh.rect(15, 64, 6, 4, 1);
  sh.poly([[7, 18], [21, 18], [20, 40], [8, 40]], 2); sh.poly([[6, 38], [22, 38], [21, 46], [7, 46]], 3);
  sh.ell(5, 21, 3, 4, 3); sh.ell(23, 21, 3, 4, 3); sh.rect(3, 24, 4, 16, 1); sh.rect(21, 24, 4, 14, 1);
  sh.ell(14, 11, 5, 7, 4); sh.rect(10, 16, 8, 3, 3);
  render(img, sh, { 1: { R: HELM, b: 1, mode: 'cyl' }, 2: { R: HELM, b: 2, mode: 'cyl' }, 3: { R: HELM, b: 1, mode: 'box' }, 4: { R: HELM, b: 2, mode: 'ball' }, 5: { R: Wd, b: 3, mode: 'cyl' }, 6: { R: I, b: 3, mode: 'box', hi: 2 }, 7: { R: Wd, b: 2, mode: 'box' } });
  for (let x = 11; x < 18; x++) img.px(x, 11, HELM[0]); for (let x = 12; x < 17; x += 2) img.px(x, 13, HELM[0]); for (let y = 20; y < 38; y++) img.px(14, y, HELM[y < 26 ? 4 : 3]);
  for (let x = 8; x < 21; x++) img.px(x, 42, CP[2]); img.px(23, 44, HELM[4]);
  return ol(img, OL);
}
// the war table: a map of the castle's lands, markers on it, a candle to read it by
function warTable() {
  const w = 54, h = 36, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(1, 18, 52, 4, 1); sh.rect(4, 22, 4, 14, 2); sh.rect(46, 22, 4, 14, 2); sh.rect(4, 30, 46, 2, 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } });
  for (let x = 6; x < 46; x++) { const y = 17 - (x > 8 && x < 44 ? 0 : 0); img.px(x, y, E.wax[x % 9 === 0 ? 0 : 1]); img.px(x, y - 1, (x > 7 && x < 44) ? E.wax[(x * 3) % 7 < 2 ? 0 : 2] : 0); }
  for (const [x, R] of [[12, CP], [17, CP], [28, E.sky], [33, E.sky], [36, E.sky]]) { img.px(x, 15, R[3]); img.px(x, 14, R[4]); img.px(x + 1, 15, R[2]); }
  const fl = candle(img, 42, 16, 6);
  const sw = new Shape(w, h); sw.line(18, 13, 32, 13, 1, 1); render(img, sw, { 1: { R: I, b: 4, mode: 'flat' } });
  return { img: ol(img, OL), flame: [fl] };
}
// standards furled in a cask
function furled() {
  const w = 24, h = 62, img = new Img(w, h), sh = new Shape(w, h);
  for (const [x, t, R] of [[6, 4, CP], [11, 0, E.sky], [16, 6, E.grass]]) { sh.rect(x, t + 4, 2, 44, 1); sh.poly([[x - 2, t + 12], [x + 4, t + 12], [x + 3, t + 34], [x - 1, t + 34]], R === CP ? 2 : R === E.sky ? 3 : 4); sh.ell(x + 1, t + 2, 2, 2, 5); }
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: CP, b: 2, mode: 'cyl' }, 3: { R: E.sky, b: 4, mode: 'cyl' }, 4: { R: E.grass, b: 2, mode: 'cyl' }, 5: { R: G, b: 2, mode: 'ball' } });
  for (const [x, t] of [[6, 4], [11, 0], [16, 6]]) { for (let y = t + 16; y < t + 34; y += 7) { img.px(x - 1, y, G[2]); img.px(x, y, G[3]); img.px(x + 1, y, G[3]); img.px(x + 2, y, G[2]); } }
  barrel(img, 12, 62, 20, 20, Wd, I); return ol(img, OL);
}
// a long bench, a cushion on it
function bench() { const w = 48, h = 18, img = new Img(w, h), sh = new Shape(w, h); sh.rect(0, 8, 48, 4, 1); for (const x of [4, 41]) sh.poly([[x, 12], [x + 3, 12], [x + 4, 18], [x - 1, 18]], 2); sh.rect(4, 15, 40, 2, 2); sh.rect(24, 3, 18, 5, 3);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: CP, b: 2, mode: 'ball' } }); for (const x of [24, 41]) { img.px(x, 3, G[3]); } return ol(img, OL); }
// an iron candle stand, three lights
function candleStand() { const w = 22, h = 66, img = new Img(w, h), sh = new Shape(w, h); sh.rect(10, 14, 2, 46, 1); sh.poly([[3, 66], [19, 66], [12, 58], [10, 58]], 1); sh.rect(2, 14, 18, 2, 2); for (const x of [2, 10, 18]) sh.rect(x - 1, 11, 4, 3, 2);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box', hi: 1 } }); const fl = [candle(img, 2, 11, 7), candle(img, 10, 11, 9), candle(img, 18, 11, 7)]; return { img: ol(img, OL), flame: fl }; }
// the steward's lectern and his ledger
function lectern() { const w = 26, h = 46, img = new Img(w, h), sh = new Shape(w, h); sh.poly([[2, 18], [22, 12], [23, 16], [3, 22]], 2); sh.rect(11, 20, 4, 22, 1); sh.poly([[4, 46], [22, 46], [18, 42], [8, 42]], 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl' }, 2: { R: Wd, b: 3, mode: 'box' } });
  const b = new Shape(w, h); b.poly([[3, 15], [12, 11], [12, 14], [3, 18]], 1); b.poly([[12, 11], [22, 9], [22, 12], [12, 14]], 2); render(img, b, { 1: { R: E.wax, b: 1, mode: 'flat' }, 2: { R: E.wax, b: 2, mode: 'flat' } });
  for (let k = 0; k < 3; k++) for (let x = 5; x < 11; x++) img.px(x, Math.round(15 - (x - 3) * 0.45) + k * 1, k === 1 ? 0 : E.wax[0]); for (let y = 18; y < 26; y++) img.px(12, y, CP[3]); return ol(img, OL); }
// a cask on its cradle, a tap, the tankards
function cask() { const w = 40, h = 32, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(4, 6, 26, 20, 1); sh.ell(30, 16, 4, 10, 2); sh.poly([[3, 26], [31, 26], [28, 32], [6, 32]], 3);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cylH', tone: (x) => (x % 5 === 0 ? -1 : 0) }, 2: { R: Wd, b: 3, mode: 'ball' }, 3: { R: Wd, b: 2, mode: 'box' } });
  for (const x of [8, 24]) for (let y = 6; y < 26; y++) img.px(x, y, I[y < 12 ? 4 : 2]); stamp(img, ['aa', 'ab', '.b'], { a: E.bronze[4], b: E.bronze[2] }, 33, 17);
  for (const x of [32, 36]) { box(img, x, 26, 4, 6, E.bronze, 3, { hi: 1 }); } return ol(img, OL); }
// a pavise stood on its foot, the bell painted on it
function pavise() { const w = 24, h = 40, img = new Img(w, h), sh = new Shape(w, h); sh.poly([[2, 4], [12, 0], [22, 4], [22, 38], [2, 38]], 1); sh.rect(10, 4, 4, 34, 2);
  render(img, sh, { 1: { R: CP, b: 2, mode: 'box' }, 2: { R: CP, b: 3, mode: 'cyl' } }); for (let y = 2; y < 38; y++) { img.px(2, y, G[1]); img.px(21, y, G[3]); } bellDevice(img, 12, 12, G, 2); return ol(img, OL); }
// a chessboard on a little table, two stools
function chess() { const w = 40, h = 30, img = new Img(w, h), sh = new Shape(w, h); sh.rect(10, 12, 20, 3, 1); sh.rect(18, 15, 4, 12, 2); sh.poly([[12, 30], [28, 30], [24, 27], [16, 27]], 2); for (const x of [2, 32]) { sh.rect(x, 20, 7, 3, 1); sh.rect(x + 1, 23, 2, 7, 2); sh.rect(x + 4, 23, 2, 7, 2); }
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } }); for (let x = 11; x < 29; x++) img.px(x, 12, ((x >> 1) % 2) ? E.wax[1] : Wd[1]);
  for (const [x, c] of [[13, E.wax[2]], [16, E.wax[2]], [23, Wd[1]], [26, Wd[1]]]) { img.px(x, 11, c); img.px(x, 10, c); } img.px(16, 9, E.wax[2]); return ol(img, OL); }
// the end of the high table: a platter, goblets
function feast() { const w = 48, h = 32, img = new Img(w, h), sh = new Shape(w, h); sh.rect(0, 14, 48, 4, 1); sh.rect(0, 18, 48, 6, 2); for (const x of [6, 38]) sh.rect(x, 24, 4, 8, 3);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: E.wax, b: 0, mode: 'flat', tone: (x) => [0, 1, 0, 0, -1][x % 5] }, 3: { R: Wd, b: 2, mode: 'box' } });
  const p = new Shape(w, h); p.ell(16, 12, 9, 3, 1); p.ell(16, 9, 5, 4, 2); p.rect(32, 7, 3, 7, 3); p.rect(31, 6, 5, 2, 3); p.rect(40, 9, 3, 5, 3); p.rect(39, 8, 5, 2, 3);
  render(img, p, { 1: { R: I, b: 4, mode: 'box', hi: 1 }, 2: { R: E.wood, b: 4, mode: 'ball' }, 3: { R: G, b: 2, mode: 'cyl' } }); bone12(img); return ol(img, OL); }
const bone12 = (img) => { img.px(21, 7, B[3]); img.px(22, 6, B[2]); };
// a hunt in wool: a stag running before two hounds, a border of red
function tapestry() {
  const w = 52, h = 60, img = new Img(w, h); for (let x = 0; x < w; x++) { img.px(x, 0, I[x > 44 ? 4 : 3]); img.px(x, 1, I[1]); }
  cloth(img, 2, 2, 48, 56, E.grass, 2, { trim: CP, tb: 2, hem: true, fold: [0, 0, 1, 0, -1, 0, 0, 1] });
  for (let j = 4; j < 54; j++) for (let i = 3; i < 47; i++) if (i < 6 || i > 43 || j < 7 || j > 50) img.px(2 + i, 2 + j, idx(CP, 2 + (i < 6 || j < 7 ? 0 : 1) - ((i + j) % 4 === 0 ? 1 : 0)));
  const sh = new Shape(w, h);
  sh.ell(31, 26, 7, 4, 1); sh.line(26, 28, 24, 36, 1, 2); sh.line(29, 29, 31, 36, 1, 2); sh.line(34, 28, 37, 35, 1, 2); sh.line(37, 27, 40, 34, 1, 2); sh.line(37, 24, 41, 18, 1, 3); sh.ell(42, 17, 2.5, 2, 1);
  sh.line(41, 15, 39, 9, 1, 1); sh.line(43, 15, 46, 9, 1, 1); sh.line(40, 12, 37, 10, 1, 1); sh.line(45, 12, 47, 12, 1, 1);
  for (const [x, y] of [[10, 38], [17, 42]]) { sh.ell(x, y, 5, 2, 2); sh.line(x - 4, y + 1, x - 6, y + 6, 2, 1); sh.line(x - 1, y + 1, x - 1, y + 6, 2, 1); sh.line(x + 3, y + 1, x + 5, y + 6, 2, 1); sh.line(x + 4, y - 1, x + 7, y - 3, 2, 2); sh.line(x - 5, y - 1, x - 8, y - 3, 2, 1); }
  render(img, sh, { 1: { R: E.bronze, b: 4, mode: 'flat', tone: (x, y) => (y < 25 ? 1 : 0) }, 2: { R: E.wax, b: 1, mode: 'flat', tone: (x, y) => (y < 38 ? 1 : 0) } });
  for (const [x, y] of [[12, 16], [20, 22], [8, 26], [44, 42], [36, 46], [26, 48], [14, 50]]) { img.px(x, y, CP[4]); img.px(x + 1, y, G[3]); img.px(x, y + 1, E.grass[4]); }
  return ol(img, OL);
}
// a stag's head on a shield
function stag() { const w = 40, h = 36, img = new Img(w, h), sh = new Shape(w, h); sh.poly([[12, 14], [28, 14], [28, 28], [20, 35], [12, 28]], 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' } });
  const a = new Shape(w, h); for (const s of [-1, 1]) { const X = (v) => 20 + s * v; a.curve([[X(4), 13], [X(10), 10], [X(14), 1]], 1, 2); a.line(X(8), 10, X(6), 3, 1, 2); a.line(X(12), 6, X(18), 4, 1, 1); a.line(X(10), 9, X(17), 9, 1, 1); }
  render(img, a, { 1: { R: B, b: 1, mode: 'box', hi: 1 } });
  const hd = new Shape(w, h); hd.poly([[15, 13], [25, 13], [23, 24], [20, 31], [17, 24]], 1); hd.poly([[12, 13], [16, 14], [14, 17]], 2); hd.poly([[28, 13], [24, 14], [26, 17]], 2);
  render(img, hd, { 1: { R: E.bronze, b: 3, mode: 'cyl' }, 2: { R: E.bronze, b: 2, mode: 'box' } }); stamp(img, ['d..d'], { d: E.deep[0] }, 18, 18); stamp(img, ['.dd.', 'dddd'], { d: Hh[0] }, 18, 28); return ol(img, OL); }
// a wolf's head on a board
function wolf() { const w = 30, h = 26, img = new Img(w, h), sh = new Shape(w, h); sh.ell(9, 13, 8, 12, 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'ball' } });
  const hd = new Shape(w, h); hd.poly([[6, 7], [12, 3], [20, 9], [29, 14], [28, 17], [19, 19], [10, 20], [6, 15]], 1); hd.poly([[9, 6], [11, 0], [14, 5]], 2);
  render(img, hd, { 1: { R: E.stone, b: 4, mode: 'ball' }, 2: { R: E.stone, b: 3, mode: 'box' } }); stamp(img, ['.aa.', 'abba'], { a: E.stone[6], b: E.stone[5] }, 9, 6);
  img.px(17, 10, E.glassG[3]); img.px(18, 10, E.deep[0]); img.px(28, 14, E.deep[0]); for (let x = 20; x < 28; x += 2) { img.px(x, 18, B[3]); } for (let x = 19; x < 28; x++) img.px(x, 17, E.deep[0]); return ol(img, OL); }
// two swords crossed behind a shield
function trophy() { const w = 38, h = 36, img = new Img(w, h), sh = new Shape(w, h); sword(sh, 3, 3, 33, 33, 1, 2); sword(sh, 35, 3, 5, 33, 1, 2);
  render(img, sh, { 1: { R: HELM, b: 4, mode: 'box', hi: 1 }, 2: { R: G, b: 2, mode: 'box' }, 3: { R: E.leaf, b: 3, mode: 'flat' } });
  const s = new Shape(w, h); s.poly([[10, 8], [28, 8], [28, 21], [19, 30], [10, 21]], 1); render(img, s, { 1: { R: CP, b: 2, mode: 'box' } }); for (let y = 8; y < 21; y++) { img.px(10, y, G[1]); img.px(27, y, G[3]); } for (let x = 10; x < 28; x++) img.px(x, 8, G[3]); bellDevice(img, 19, 12, G, 2);
  return ol(img, OL); }
// a lord of the keep in a gilt frame
function lord() { const w = 26, h = 34, img = new Img(w, h); frame(img, 0, 0, w, h, 3); for (let j = 0; j < 28; j++) for (let i = 0; i < 20; i++) img.px(3 + i, 3 + j, idx(Hh, 1 + (i > 14 ? 1 : 0)));
  const sh = new Shape(w, h); sh.poly([[4, 31], [22, 31], [19, 20], [7, 20]], 1); sh.rect(10, 16, 6, 5, 2); sh.ell(13, 12, 4.5, 5.5, 2); sh.poly([[8, 9], [18, 9], [17, 5], [9, 5]], 3); sh.poly([[9, 15], [17, 15], [15, 20], [11, 20]], 4);
  render(img, sh, { 1: { R: CP, b: 1, mode: 'cyl' }, 2: { R: Z.fleshC, b: 3, mode: 'ball' }, 3: { R: G, b: 2, mode: 'box' }, 4: { R: Z.hair, b: 1, mode: 'flat' } });
  img.px(11, 12, E.deep[0]); img.px(15, 12, E.deep[0]); for (let x = 7; x < 19; x++) img.px(x, 21, G[2]); return ol(img, OL); }
// an iron sconce, one candle
function sconce() { const w = 14, h = 24, img = new Img(w, h), sh = new Shape(w, h); sh.rect(0, 10, 3, 10, 1); sh.curve([[2, 16], [7, 18], [8, 12]], 1, 2); sh.rect(5, 10, 6, 2, 2);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 3, mode: 'box', hi: 1 } }); const fl = candle(img, 7, 10, 7); return { img: ol(img, OL), flame: [fl] }; }
// a pennon of the house on the wall
function pennant() { const w = 18, h = 46, img = new Img(w, h); for (let x = 0; x < 18; x++) { img.px(x, 0, G[3]); img.px(x, 1, G[1]); } cloth(img, 2, 2, 14, 42, CP, 2, { bottom: 'point', trim: G });
  for (let j = 10; j < 30; j++) { const k = (j - 10) % 10; if (k < 2) for (let i = 4; i < 14; i++) img.px(2 + i - 2, 2 + j + Math.abs(i - 8) * 0.5 | 0, G[2]); } return ol(img, OL); }
// an iron wheel of candles from the beams
function wheel() { const w = 56, h = 64, img = new Img(w, h), cx = 28; chainV(img, cx, 0, 26, I); for (const s of [-1, 1]) chainS(img, cx, 26, cx + s * 22, 44, I);
  const sh = new Shape(w, h); sh.rect(4, 44, 48, 3, 1); sh.ell(cx, 46, 3, 3, 2); render(img, sh, { 1: { R: I, b: 2, mode: 'box', hi: 1 }, 2: { R: I, b: 3, mode: 'ball' } });
  const fl = []; for (const x of [6, 16, 27, 38, 48]) { stamp(img, ['abba'], { a: I[2], b: I[4] }, x - 1, 43); fl.push(candle(img, x, 43, 6)); } for (let x = 8; x < 50; x += 6) { img.px(x, 48, E.wax[1]); img.px(x, 49, E.wax[0]); }
  return { img: ol(img, OL), flame: fl }; }
// a long banner of the house hung from the vault
function banner() { const w = 26, h = 98, img = new Img(w, h); chainS(img, 4, 0, 4, 6, I); chainS(img, 21, 0, 21, 6, I); for (let x = 1; x < 25; x++) { img.px(x, 6, G[3]); img.px(x, 7, G[1]); }
  cloth(img, 3, 8, 20, 88, CP, 2, { bottom: 'swallow', trim: G });
  for (const y0 of [22, 40, 58]) for (let i = 0; i < 16; i++) { const y = y0 + Math.abs(i - 7.5) * 0.7; img.px(5 + i, Math.round(y), G[2]); img.px(5 + i, Math.round(y) + 1, G[1]); } bellDevice(img, 13, 70, G, 3);
  return ol(img, OL); }
// a lantern hung on a chain
function lantern() { const w = 16, h = 60, img = new Img(w, h); chainV(img, 8, 0, 40, I); const sh = new Shape(w, h); sh.poly([[4, 44], [12, 44], [8, 40]], 1); sh.rect(3, 44, 10, 2, 1); sh.rect(3, 56, 10, 2, 1); for (const x of [3, 12]) sh.rect(x, 46, 1, 10, 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box', hi: 1 } }); for (let y = 46; y < 56; y++) for (let x = 4; x < 12; x++) img.px(x, y, E.glassG[y > 51 ? 1 : 0]); for (let y = 51; y < 56; y++) { img.px(7, y, E.wax[1]); img.px(8, y, E.wax[2]); }
  return { img: ol(img, OL), flame: [[8, 51]] }; }
// rushes strewn on the flags
const rushes = () => { const img = new Img(44, 6); for (const [x, y, l, d] of [[1, 4, 10, 0], [6, 5, 12, 1], [15, 3, 9, -1], [22, 5, 14, 0], [30, 4, 11, 1]]) for (let k = 0; k < l; k++) img.px(x + k, y + Math.round((k / l) * d), E.grass[k % 4 === 0 ? 4 : 3]); return ol(img, OL); };
// a goblet knocked over, its wine run out
const goblet = () => { const img = new Img(22, 6), sh = new Shape(22, 6); sh.poly([[2, 1], [7, 2], [7, 5], [2, 5]], 1); sh.rect(7, 3, 4, 1, 1); sh.rect(11, 1, 1, 5, 1); render(img, sh, { 1: { R: G, b: 2, mode: 'box', hi: 1 } }); for (let x = 0; x < 3; x++) img.px(x, 5, CP[1]); for (let x = 13; x < 20; x++) img.px(x, 5, CP[x < 17 ? 1 : 0]); return ol(img, OL); };

export const bake = () => decoPack([
  prop('throne', 'floor', throne, { weight: 0.7 }),
  prop('armour', 'floor', armour, { weight: 2 }),
  prop('warTable', 'floor', warTable),
  prop('furled', 'floor', furled),
  prop('bench', 'floor', bench, { weight: 2 }),
  prop('candleStand', 'floor', candleStand, { weight: 2 }),
  prop('lectern', 'floor', lectern),
  prop('cask', 'floor', cask),
  prop('pavise', 'floor', pavise),
  prop('chess', 'floor', chess),
  prop('feast', 'floor', feast),
  prop('tapestry', 'wall', tapestry, { weight: 2, lift: [3, 6] }),
  prop('stag', 'wall', stag, { weight: 2, lift: [5, 10] }),
  prop('wolf', 'wall', wolf, { lift: [5, 9] }),
  prop('trophy', 'wall', trophy, { weight: 2, lift: [4, 9] }),
  prop('lord', 'wall', lord, { lift: [3, 8] }),
  prop('sconce', 'wall', sconce, { weight: 2, lift: [3, 5] }),
  prop('pennant', 'wall', pennant, { lift: [5, 9] }),
  prop('wheel', 'ceil', wheel, { weight: 2 }),
  prop('banner', 'ceil', banner, { weight: 2 }),
  prop('lantern', 'ceil', lantern),
  prop('rushes', 'floor', rushes, { layer: 'front', weight: 2 }),
  prop('goblet', 'floor', goblet, { layer: 'front' }),
], { density: { floor: 20, wall: 10, ceil: 4, front: 2 } });
