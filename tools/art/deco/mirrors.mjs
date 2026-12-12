// The Gallery of Mirrors' props: gilt, glass and crimson velvet, a gallery kept for show and left to crack. The
// tileset's marble, violet-lit stone, gold, damask and blue glass (tools/art/tiles.mjs TH.mirrors); light from the upper right.
import { Img, lerp } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { decoPack } from './_kit.mjs';
import { prop, Shape, render, ol, stamp, idx, chainV, chainS, candle, cloth, box } from './_craft.mjs';

const M = E.marble, P = E.pool, G = E.gold, CP = E.carpet, GL = E.glass, Wd = E.wood, OL = CP[0];
// a gilt frame: an outer arris lit on top and east, a bright bead, a dark rebate inside
function frame(img, x, y, w, h, t = 4) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.min(i, j, w - 1 - i, h - 1 - j); if (e >= t) continue;
  const lit = (j === e) || (w - 1 - i === e); let c = e === 0 ? (lit ? G[3] : G[1]) : e === t - 1 ? G[0] : e === 1 ? (lit ? G[3] : G[2]) : (lit ? G[4] : G[1]);
  if (e === 1 && (i + j) % 4 === 0) c = G[1]; img.px(x + i, y + j, c); } }
// glass: dark below, a raking pair of light streaks, the room's crimson caught low in it
function glass(img, x, y, w, h, o = {}) { const inside = o.mask || (() => true);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inside(i, j)) continue; const s = (i * 1.0 - j * 0.55 + 200 + (o.shift || 0)) % 26; let c = GL[s < 2 ? 4 : s < 5 ? 3 : s > 22 ? 2 : 1];
    if (j > h * 0.72) c = s < 3 ? GL[2] : j > h * 0.86 ? CP[1] : GL[0]; img.px(x + i, y + j, c); } }
function cracks(img, x, y, w, h, cx, cy, ends) { for (const [bx, by] of ends) { const n = 40; let px = -1, py = -1; for (let k = 0; k <= n; k++) { const xx = Math.round(x + lerp(cx, bx, k / n) * (w - 1)), yy = Math.round(y + lerp(cy, by, k / n) * (h - 1) + Math.sin(k * 0.9) * 0.6); if (xx === px && yy === py) continue; img.px(xx, yy, GL[5]); img.px(xx + 1, yy, GL[0]); px = xx; py = yy; } } }

// a folding mirror of three leaves, the side leaves turned toward us
function triptych() {
  const w = 46, h = 62, img = new Img(w, h);
  frame(img, 14, 4, 18, 54); glass(img, 18, 8, 10, 46);
  for (const s of [0, 1]) { const x0 = s ? 33 : 1; frame(img, x0, 10, 12, 46, 3); glass(img, x0 + 3, 13, 6, 40, { shift: s ? 9 : 3 }); }
  for (let i = 0; i < 18; i++) { const t = Math.abs(i - 8.5); if (t < 6) { img.px(14 + i, 3, G[t < 3 ? 4 : 3]); if (t < 3) img.px(14 + i, 2, G[3]); } }
  stamp(img, ['.ab.', 'abba'], { a: G[2], b: G[4] }, 21, 0);
  for (const x of [2, 12, 15, 30, 34, 43]) { img.px(x, h - 4, G[2]); img.px(x, h - 3, G[1]); img.px(x, h - 2, G[1]); img.px(x + 1, h - 2, G[0]); img.px(x, h - 1, G[0]); }
  return ol(img, OL);
}
// a pane of glass with no frame, leant on the wall and broken
function pane() {
  const w = 24, h = 54, img = new Img(w, h), in_ = (i, j) => { const x = i, y = j; return x >= (y < 4 ? 8 : 4) - Math.floor((y - 4) * 0.08) && x < 22 - Math.floor(y * 0.08) && y >= 2; };
  glass(img, 0, 0, w, h, { mask: (i, j) => i >= 4 + (j * 0.06 | 0) - 2 && i <= 20 - (j * 0.06 | 0) + 1 && j >= 2 && !(j < 10 && i > 14 + j * 0.6) });
  for (let j = 2; j < h; j++) { const x0 = 4 + (j * 0.06 | 0) - 2, x1 = 20 - (j * 0.06 | 0) + 1; img.px(x0, j, GL[0]); if (!(j < 10 && 14 + j * 0.6 < x1)) img.px(x1, j, GL[4]); }
  cracks(img, 3, 2, 18, 52, 0.45, 0.4, [[0.1, 0.1], [0.9, 0.55], [0.3, 0.98], [0.75, 0.9]]);
  return ol(img, OL);
}
// a gilt candelabrum on a tripod foot, five lights
function candelabra() {
  const w = 34, h = 74, img = new Img(w, h), sh = new Shape(w, h), cx = 17;
  sh.rect(cx - 1, 20, 3, 46, 1); sh.poly([[cx - 9, 74], [cx + 10, 74], [cx + 3, 66], [cx - 2, 66]], 1); sh.ell(cx + 0.5, 44, 3, 4, 1); sh.ell(cx + 0.5, 30, 3, 3, 1);
  for (const s of [-1, 1]) { sh.curve([[cx + 0.5, 30], [cx + s * 12, 30], [cx + s * 12, 18]], 2, 2); sh.curve([[cx + 0.5, 34], [cx + s * 7, 34], [cx + s * 6, 22]], 2, 2); }
  for (const x of [cx - 12, cx - 6, cx + 1, cx + 6, cx + 12]) sh.rect(x - 2, x === cx + 1 ? 12 : 17, 5, 2, 3);
  sh.rect(cx, 14, 1, 6, 1);
  render(img, sh, { 1: { R: G, b: 1, mode: 'cyl' }, 2: { R: G, b: 1, mode: 'box', hi: 1 }, 3: { R: G, b: 2, mode: 'box', hi: 1 } });
  const fl = []; for (const x of [cx - 12, cx - 6, cx + 1, cx + 6, cx + 12]) fl.push(candle(img, x - 1, x === cx + 1 ? 12 : 17, 6, E.wax));
  return { img: ol(img, OL), flame: fl };
}
// brass posts and a velvet rope between them, sagging
function stanchions() {
  const w = 48, h = 32, img = new Img(w, h), sh = new Shape(w, h);
  for (const x of [5, 42]) { sh.rect(x - 1, 6, 3, 22, 1); sh.ell(x + 0.5, 5, 3, 3, 2); sh.poly([[x - 5, 32], [x + 6, 32], [x + 3, 28], [x - 2, 28]], 1); }
  render(img, sh, { 1: { R: G, b: 1, mode: 'cyl' }, 2: { R: G, b: 1, mode: 'ball' } });
  for (let x = 7; x <= 40; x++) { const t = (x - 7) / 33, y = Math.round(7 + Math.sin(t * Math.PI) * 9); img.px(x, y, CP[(x >> 1) % 2 ? 3 : 4]); img.px(x, y + 1, CP[2]); img.px(x, y + 2, CP[1]); }
  for (const x of [7, 40]) { img.px(x, 7, G[4]); img.px(x, 8, G[2]); }
  return ol(img, OL);
}
// a marble bust in a laurel wreath on a fluted pedestal
function bust() {
  const w = 24, h = 58, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(6, 26, 12, 28, 1); sh.rect(4, 24, 16, 3, 2); sh.rect(4, 54, 16, 4, 2); sh.poly([[4, 24], [8, 17], [16, 17], [20, 24]], 3); sh.rect(10, 14, 5, 4, 3); sh.ell(12.5, 8, 5, 6, 4); sh.poly([[16, 8], [19, 10], [17, 11]], 4);
  render(img, sh, { 1: { R: M, b: 3, mode: 'cyl', tone: (x, y, i) => (i % 3 === 0 && i > 0 ? -1 : 0) }, 2: { R: M, b: 4, mode: 'box' }, 3: { R: M, b: 4, mode: 'ball' }, 4: { R: M, b: 4, mode: 'ball' } });
  for (let k = 0; k < 9; k++) { const x = 8 + k, y = k < 4 ? 4 - (k >> 1) : 2 + ((k - 4) >> 1); img.px(x, y, k % 2 ? G[3] : G[2]); }
  img.px(14, 7, M[2]); img.px(15, 7, M[2]); img.px(13, 12, M[3]);
  return ol(img, OL);
}
// a long mirror under a dust sheet
function veiled() {
  const w = 30, h = 64, img = new Img(w, h), sh = new Shape(w, h);
  sh.poly([[12, 1], [18, 1], [21, 4], [25, 6], [26, 56], [30, 64], [0, 64], [4, 56], [5, 6], [9, 4]], 1);
  render(img, sh, { 1: { R: M, b: 3, mode: 'flat', tone: (x, y) => { const f = [-2, -1, 0, 0, 1, 0, -1, -1, 0, 1, 1, 2, 1, 0, -1][Math.floor((x + (y > 40 ? (y - 40) * 0.1 : 0)) / 2) % 15]; return f + (y < 6 ? 1 : 0) + (y > 60 ? -1 : 0); } } });
  for (const x of [8, 22]) for (let y = 58; y < 64; y++) img.px(x, y, M[2]);
  for (let x = 10; x < 15; x++) img.px(x, 63, G[2]);
  return ol(img, OL);
}
// a gilt chaise in crimson velvet
function chaise() {
  const w = 50, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.poly([[2, 4], [9, 2], [11, 14], [4, 18]], 2); sh.rect(4, 14, 44, 6, 1); sh.rect(4, 19, 44, 3, 3); sh.ell(46, 14, 3, 4, 2);
  for (const x of [6, 22, 44]) sh.poly([[x, 22], [x + 3, 22], [x + 2, 29], [x + 1, 29]], 4);
  render(img, sh, { 1: { R: CP, b: 2, mode: 'cylH' }, 2: { R: CP, b: 2, mode: 'ball' }, 3: { R: G, b: 2, mode: 'box', hi: 1 }, 4: { R: G, b: 2, mode: 'cyl' } });
  for (const x of [14, 26, 38]) { img.px(x, 16, CP[1]); img.px(x + 1, 16, CP[4]); }
  for (let x = 4; x < 48; x += 4) img.px(x, 20, G[4]);
  return ol(img, OL);
}
// a portrait on an easel, the face cut out of it
function slashed() {
  const w = 32, h = 64, img = new Img(w, h), sh = new Shape(w, h);
  sh.line(8, 63, 15, 2, 1, 2); sh.line(24, 63, 17, 2, 1, 2); sh.line(16, 30, 16, 63, 2, 2); sh.rect(5, 44, 22, 2, 1);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: Wd, b: 2, mode: 'cyl' } });
  frame(img, 4, 8, 24, 34, 3);
  for (let j = 0; j < 28; j++) for (let i = 0; i < 18; i++) { const d = Math.hypot((i - 9) / 5, (j - 10) / 6.5); img.px(7 + i, 11 + j, j > 18 ? idx(Z.shroud, 1 + (i > 12 ? 1 : 0)) : d < 1 ? idx(Z.fleshB, 2) : idx(E.deep, 2)); }
  for (const [ax, ay, bx, by] of [[10, 14, 20, 28], [20, 15, 11, 26], [9, 21, 22, 21]]) { const n = 16; for (let k = 0; k <= n; k++) { const x = Math.round(lerp(ax, bx, k / n)), y = Math.round(lerp(ay, by, k / n)); img.px(x, y, E.deep[0]); img.px(x, y + 1, Z.fleshB[3]); } }
  return ol(img, OL);
}
// a vase of blue glass, gilt mounts, on a marble plinth
function vase() {
  const w = 22, h = 46, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(3, 28, 16, 18, 1); sh.rect(2, 26, 18, 3, 2); sh.rect(2, 43, 18, 3, 2);
  for (let y = 4; y < 26; y++) { const v = (y - 4) / 22, r = y < 7 ? 4 : Math.round(3 + Math.sin(v * Math.PI) * 5.5 - (v > 0.85 ? 1 : 0)); sh.rect(11 - r, y, r * 2, 1, 3); }
  sh.rect(6, 2, 10, 3, 4); sh.rect(6, 24, 10, 2, 4);
  render(img, sh, { 1: { R: M, b: 3, mode: 'cyl' }, 2: { R: M, b: 4, mode: 'box' }, 3: { R: GL, b: 2, mode: 'cyl' }, 4: { R: G, b: 2, mode: 'box', hi: 1 } });
  for (let x = 4; x < 18; x++) if (img.get(x, 15) >>> 24) img.px(x, 15, G[x > 12 ? 4 : 3]);
  return ol(img, OL);
}
// the chandelier that fell, its arms in a ring on the floor, its drops thrown wide
function fallen() {
  const w = 56, h = 16, img = new Img(w, h), sh = new Shape(w, h);
  sh.ring(26, 18, 14, 16.5, 1, -Math.PI, 0); sh.rect(23, 4, 6, 4, 1); sh.line(8, 15, 18, 6, 2, 2); sh.line(42, 15, 36, 6, 2, 2);
  render(img, sh, { 1: { R: G, b: 2, mode: 'box', hi: 1 }, 2: { R: G, b: 1, mode: 'cyl' } });
  for (const [x, y] of [[4, 14], [15, 13], [33, 14], [46, 14], [51, 15], [29, 12]]) stamp(img, ['.a', 'ab', 'b.'], { a: GL[5], b: GL[3] }, x, y - 2);
  return ol(img, OL);
}
// a lady's dressing table, its oval glass, her bottles
function vanity() {
  const w = 36, h = 48, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 26, 32, 4, 1); sh.rect(4, 30, 28, 6, 2); for (const x of [5, 29]) sh.poly([[x, 36], [x + 3, 36], [x + 2, 48], [x + 1, 48]], 3);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box', hi: 1 }, 3: { R: G, b: 2, mode: 'cyl' } });
  for (const x of [13, 22]) { img.px(x, 33, G[4]); img.px(x + 1, 33, G[2]); }
  const m = new Shape(w, h); m.ell(18, 13, 9, 12, 1); render(img, m, { 1: { R: G, b: 3, mode: 'ball' } });
  glass(img, 0, 0, w, h, { mask: (i, j) => Math.hypot((i + 0.5 - 18) / 7, (j + 0.5 - 13) / 10) < 1 });
  for (const [x, R, hh] of [[4, GL, 5], [8, E.glassR, 4], [28, E.glassG, 6]]) { for (let j = 0; j < hh; j++) { img.px(x, 25 - j, R[2]); img.px(x + 1, 25 - j, R[j === hh - 1 ? 4 : 3]); } img.px(x, 25 - hh, G[3]); }
  return ol(img, OL);
}
// a round mirror in a gilt sunburst
function sunburst() {
  const w = 34, h = 34, img = new Img(w, h), sh = new Shape(w, h), c = 16.5;
  for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2, r = k % 2 ? 13 : 16; sh.line(c + Math.cos(a) * 9, c + Math.sin(a) * 9, c + Math.cos(a) * r, c + Math.sin(a) * r, 1, 2); }
  sh.ell(c, c, 10, 10, 2); render(img, sh, { 1: { R: G, b: 2, mode: 'box', hi: 1 }, 2: { R: G, b: 3, mode: 'ball' } });
  glass(img, 0, 0, w, h, { mask: (i, j) => Math.hypot(i + 0.5 - c, j + 0.5 - c) < 7.5, shift: 4 });
  return ol(img, OL);
}
// an oval glass, cracked across
function oval() {
  const w = 24, h = 34, img = new Img(w, h), sh = new Shape(w, h);
  sh.ell(12, 17, 11, 15, 1); sh.poly([[9, 2], [15, 2], [12, 0]], 1); render(img, sh, { 1: { R: G, b: 2, mode: 'ball' } });
  glass(img, 0, 0, w, h, { mask: (i, j) => Math.hypot((i + 0.5 - 12) / 8, (j + 0.5 - 17) / 12) < 1 });
  cracks(img, 4, 5, 16, 24, 0.6, 0.3, [[0.0, 0.1], [0.95, 0.05], [0.2, 0.95], [1, 0.7]]);
  return ol(img, OL);
}
// a girandole: a mirror plate, two candle arms
function girandole() {
  const w = 30, h = 34, img = new Img(w, h); frame(img, 9, 2, 12, 22, 3); glass(img, 12, 5, 6, 16);
  const sh = new Shape(w, h); for (const s of [-1, 1]) sh.curve([[15, 24], [15 + s * 11, 26], [15 + s * 11, 18]], 1, 2); sh.poly([[12, 24], [18, 24], [16, 32], [14, 32]], 2);
  for (const s of [-1, 1]) sh.rect(15 + s * 11 - 2, 17, 5, 2, 2);
  render(img, sh, { 1: { R: G, b: 2, mode: 'box', hi: 1 }, 2: { R: G, b: 3, mode: 'cyl' } });
  const fl = [candle(img, 3, 17, 6), candle(img, 25, 17, 6)];
  return { img: ol(img, OL), flame: fl };
}
// a lady in a gilt frame, pale, in violet
function portrait() {
  const w = 26, h = 34, img = new Img(w, h); frame(img, 0, 0, w, h, 3);
  for (let j = 0; j < 28; j++) for (let i = 0; i < 20; i++) img.px(3 + i, 3 + j, idx(E.deep, 1 + (i > 14 ? 1 : 0)));
  const sh = new Shape(w, h); sh.poly([[5, 31], [21, 31], [18, 21], [8, 21]], 1); sh.rect(11, 17, 4, 5, 2); sh.ell(13, 13, 4, 5, 2); sh.ell(12, 10, 6, 5, 3); sh.rect(7, 10, 2, 9, 3);
  render(img, sh, { 1: { R: Z.shroud, b: 2, mode: 'cyl' }, 2: { R: Z.fleshB, b: 3, mode: 'ball' }, 3: { R: Z.hair, b: 1, mode: 'flat' } });
  img.px(14, 13, E.deep[0]); img.px(12, 13, E.deep[0]); for (let x = 9; x < 17; x += 2) img.px(x, 22, Z.bone[3]);
  return ol(img, OL);
}
// two carnival masks on a ribbon: a gilt domino, a pale full face
function masks() {
  const w = 36, h = 24, img = new Img(w, h);
  for (let x = 2; x < 34; x++) { const y = Math.round(2 + Math.sin(((x - 2) / 32) * Math.PI) * 4); img.px(x, y, CP[3]); img.px(x, y + 1, CP[1]); }
  const d = new Shape(w, h); d.poly([[1, 8], [7, 6], [10, 8], [13, 6], [19, 8], [17, 13], [12, 12], [10, 14], [8, 12], [3, 13]], 1); render(img, d, { 1: { R: G, b: 2, mode: 'ball' } });
  stamp(img, ['.dd.', 'dddd'], { d: E.deep[0] }, 4, 9); stamp(img, ['.dd.', 'dddd'], { d: E.deep[0] }, 13, 9);
  for (const [x, y] of [[1, 8], [0, 7], [19, 8], [20, 7]]) img.px(x, y, CP[3]);
  const v = new Shape(w, h); v.ell(28, 13, 6, 9, 1); render(img, v, { 1: { R: M, b: 4, mode: 'ball' } });
  stamp(img, ['dd..dd', '......', '...c..', '...c..', '......', '..ee..'], { d: E.deep[0], c: M[3], e: CP[3] }, 25, 10);
  for (let x = 23; x < 34; x++) if (img.get(x, 6) >>> 24) img.px(x, 6, G[3]);
  return ol(img, OL);
}
// a frame with its glass gone: the damask shows through
function emptyFrame() { const w = 28, h = 38, img = new Img(w, h); frame(img, 0, 3, w, h - 3, 4); stamp(img, ['..ab..', '.abba.', 'abbbba'], { a: G[2], b: G[4] }, 11, 0);
  for (const [x, y] of [[5, 34], [6, 33], [21, 8]]) { img.px(x, y, GL[4]); img.px(x + 1, y, GL[2]); } return ol(img, OL); }
// a velvet swag, gathered on gilt rosettes, a tassel at each end
function swag() {
  const w = 56, h = 26, img = new Img(w, h);
  for (let x = 3; x < 53; x++) { const t = (x - 3) / 50, sag = Math.round(Math.sin(t * Math.PI) * 9); for (let j = 0; j < 5 + sag; j++) { const f = [0, 1, 1, 0, -1][Math.floor(x / 4) % 5]; img.px(x, 2 + j, idx(CP, 2 + f + (j === 4 + sag ? -1 : j < 2 ? 1 : 0))); } }
  for (const x of [3, 52]) { const sh = new Shape(w, h); sh.ell(x, 3, 3, 3, 1); sh.rect(x - 1, 6, 2, 6, 2); sh.ell(x, 13, 2, 2, 1); sh.poly([[x - 1, 14], [x + 1, 14], [x + 3, 23], [x - 3, 23]], 3); render(img, sh, { 1: { R: G, b: 2, mode: 'ball' }, 2: { R: G, b: 1, mode: 'cyl' }, 3: { R: G, b: 1, mode: 'cyl', tone: (xx) => ((xx + 20) % 2 ? -1 : 0) } }); }
  return ol(img, OL);
}
// a cluster of crystal drops on a gilt crown
function drops() {
  const w = 28, h = 66, img = new Img(w, h); chainV(img, 14, 0, 24, G);
  const sh = new Shape(w, h); sh.rect(6, 24, 17, 3, 1); sh.rect(9, 40, 11, 2, 1); sh.poly([[11, 27], [18, 27], [15, 40], [14, 40]], 1); render(img, sh, { 1: { R: G, b: 2, mode: 'box', hi: 1 } });
  for (const [x, y0, l] of [[6, 27, 12], [9, 27, 16], [12, 27, 10], [16, 27, 10], [19, 27, 16], [22, 27, 12], [10, 42, 14], [14, 42, 20], [18, 42, 14]]) { for (let j = 0; j < l; j++) img.px(x, y0 + j, j % 4 === 3 ? GL[5] : GL[j % 4 === 0 ? 2 : 3]); img.px(x, y0 + l, GL[4]); img.px(x - 1, y0 + l, GL[2]); img.px(x + 1, y0 + l, GL[4]); img.px(x, y0 + l + 1, GL[2]); }
  return ol(img, OL);
}
// a mirror hung on two chains
function hungMirror() { const w = 28, h = 84, img = new Img(w, h); chainS(img, 14, 0, 4, 46, G); chainS(img, 14, 0, 24, 46, G); frame(img, 2, 46, 24, 34, 3); glass(img, 5, 49, 18, 28, { shift: 7 });
  stamp(img, ['.ab.', 'abba'], { a: G[2], b: G[4] }, 12, 79); return ol(img, OL); }
// a two-tier gilt chandelier, crystal hung between its lights
function chandelier() {
  const w = 52, h = 64, img = new Img(w, h), cx = 26; chainV(img, cx, 0, 18, G);
  const sh = new Shape(w, h); sh.ell(cx, 24, 4, 6, 1); sh.ell(cx, 40, 5, 4, 1); sh.rect(cx - 1, 28, 3, 14, 1);
  for (const s of [-1, 1]) { sh.curve([[cx, 40], [cx + s * 22, 42], [cx + s * 22, 33]], 2, 2); sh.curve([[cx, 30], [cx + s * 12, 30], [cx + s * 12, 22]], 2, 2); }
  for (const x of [cx - 22, cx - 12, cx + 12, cx + 22]) sh.rect(x - 2, x === cx - 12 || x === cx + 12 ? 21 : 32, 5, 2, 3);
  render(img, sh, { 1: { R: G, b: 2, mode: 'ball' }, 2: { R: G, b: 2, mode: 'box', hi: 1 }, 3: { R: G, b: 3, mode: 'box', hi: 1 } });
  for (const x of [cx - 17, cx - 6, cx + 6, cx + 17]) for (let j = 0; j < 8; j++) img.px(x, 42 + j, j % 3 === 2 ? GL[5] : GL[3]);
  for (let j = 0; j < 9; j++) img.px(cx, 44 + j, j % 3 === 2 ? GL[5] : GL[3]); img.px(cx, 54, GL[4]);
  const fl = []; for (const x of [cx - 22, cx - 12, cx + 12, cx + 22]) fl.push(candle(img, x - 1, x === cx - 12 || x === cx + 12 ? 21 : 32, 5));
  return { img: ol(img, OL), flame: fl };
}
// glass on the floor
const shards = () => { const img = new Img(34, 6); for (const [x, y, s] of [[2, 4, 0], [8, 3, 1], [13, 4, 0], [19, 2, 1], [25, 4, 0], [30, 3, 1]]) stamp(img, s ? ['.a.', 'abb', 'bbc'] : ['ab.', 'bbc'], { a: GL[5], b: GL[3], c: GL[1] }, x, y); return ol(img, OL); };
// a candlestick knocked over, its wax run out
const toppled = () => { const img = new Img(28, 7), sh = new Shape(28, 7); sh.rect(4, 3, 16, 2, 1); sh.poly([[19, 0], [23, 2], [23, 6], [19, 7]], 1); sh.ell(3, 4, 2, 2, 1); render(img, sh, { 1: { R: G, b: 2, mode: 'cyl' } });
  for (let x = 0; x < 4; x++) img.px(x, 6, E.wax[x < 2 ? 1 : 2]); img.px(1, 5, E.wax[2]); return ol(img, OL); };

export const bake = () => decoPack([
  prop('triptych', 'floor', triptych),
  prop('pane', 'floor', pane, { weight: 2 }),
  prop('candelabra', 'floor', candelabra, { weight: 2 }),
  prop('stanchions', 'floor', stanchions, { weight: 2 }),
  prop('bust', 'floor', bust, { weight: 2 }),
  prop('veiled', 'floor', veiled),
  prop('chaise', 'floor', chaise),
  prop('slashed', 'floor', slashed),
  prop('vase', 'floor', vase, { weight: 2 }),
  prop('fallen', 'floor', fallen),
  prop('vanity', 'floor', vanity),
  prop('sunburst', 'wall', sunburst, { weight: 2, lift: [3, 8] }),
  prop('oval', 'wall', oval, { weight: 2, lift: [3, 7] }),
  prop('girandole', 'wall', girandole, { weight: 2, lift: [3, 5] }),
  prop('portrait', 'wall', portrait, { lift: [3, 8] }),
  prop('masks', 'wall', masks, { lift: [3, 6] }),
  prop('emptyFrame', 'wall', emptyFrame, { lift: [3, 8] }),
  prop('swag', 'wall', swag, { lift: [7, 11] }),
  prop('drops', 'ceil', drops, { weight: 2 }),
  prop('hungMirror', 'ceil', hungMirror),
  prop('chandelier', 'ceil', chandelier, { weight: 2 }),
  prop('shards', 'floor', shards, { layer: 'front', weight: 2 }),
  prop('toppled', 'floor', toppled, { layer: 'front' }),
], { density: { floor: 20, wall: 10, ceil: 4, front: 2 } });
