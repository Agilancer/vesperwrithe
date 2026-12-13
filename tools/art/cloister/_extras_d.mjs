// columns and pillars: see the roster in _extras_a.mjs. Light from the upper right; shafts are banded across their width.
import { Img, Shape, render, M, BZ, VG, GR, idx, hash, cylTone, mk, bx, cy, cH, ba, Item, inLancet, done, lerp, ivyLeaf, ivyRun, blob, E, dimBronze } from './_extras_kit.mjs';

const flute = (n) => (a, y, li, w) => { const c = Math.floor(li / (w / n)), p = li - c * (w / n); return p < 1 ? 1 : p > w / n - 2 ? -1 : 0; };
// a row of acanthus leaves over what is painted (clipped to it): n leaves from x0 to x1, base row yb, height h, tips curling to the right
function acanthus(img, x0, x1, yb, h, n, seed, R = M, b = 5) {
  const lw = (x1 - x0) / n;
  for (let k = 0; k < n; k++) { const lx = x0 + k * lw;
    for (let i = 0; i < Math.ceil(lw); i++) { const u = (i + 0.5) / lw, prof = 1 - Math.pow(Math.abs(2 * u - 1), 2.6) * 0.5, top = Math.round(yb - h * prof - (hash(k, seed) > 0.5 ? 1 : 0));
      for (let y = top; y < yb; y++) { const x = Math.round(lx + i); if (!img.a(x, y)) continue; let t = b + (u > 0.55 ? 1 : u < 0.2 ? -1 : 0) - (y > yb - 3 ? 1 : 0); if (y === top) t += 1;
        if (i === Math.floor(lw / 2) && y > top + 1) t -= 2; else if (Math.abs(i - lw / 2) > 1 && (y + i) % 4 === 0 && y > top + 2) t -= 1; img.px(x, y, idx(R, t)); }
      }
    for (let y = yb - h + 2; y < yb; y++) { const x = Math.round(lx); if (img.a(x, y)) img.px(x, y, R[1]); } } }
// a fluted shaft rectangle drawn as a cylinder
function shaftParts(n = 5, b = 4) { return { R: M, b, mode: 'cyl', tone: flute(n) }; }

function colAcanthus() {
  const W = 40, H = 130, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(1, 0, 38, 4, 1);                                                    // abacus
  sh.poly([[3, 4], [37, 4], [32, 14], [29, 22], [11, 22], [8, 14]], 2);       // the bell of the capital
  sh.rect(9, 22, 22, 2, 3); sh.rect(8, 24, 24, 2, 6);                         // astragal
  sh.rect(10, 26, 20, 90, 4);                                                 // the fluted shaft
  sh.rect(8, 116, 24, 2, 3); sh.rect(5, 118, 30, 4, 5); sh.rect(4, 122, 32, 2, 7); sh.rect(1, 124, 38, 6, 8);
  render(img, sh, { 1: bx(M, 5, { hi: 1 }), 2: cy(M, 4), 3: bx(M, 4), 4: shaftParts(5, 4), 5: cH(M, 4), 6: cH(M, 4), 7: bx(M, 2, { hi: 1 }), 8: bx(M, 4, { hi: 1 }) });
  acanthus(img, 9, 31, 22, 11, 3, 3, M, 5); acanthus(img, 6, 34, 15, 11, 4, 8, M, 6);
  for (const [cx, dir] of [[4, -1], [35, 1]]) { for (let a = 0; a < 3; a++) for (let j = 0; j < 4; j++) { img.px(cx - 2 + a, 5 + j, M[3 + (a === 2 ? 2 : 0) + (j < 1 ? 1 : 0)]); } img.px(cx, 7, M[1]); img.px(cx - 1, 6, M[2]); }
  for (let y = 26; y < 116; y += 29) img.hline(10, 29, y, M[3]);               // drum joints
  for (let x = 6; x < 35; x += 5) img.px(x, 125 + (x & 1), M[3]); img.hline(1, 38, 124, M[7]);
  for (let x = 3; x < 20; x++) for (let j = 0; j < 2 + (x & 1); j++) if (hash(x, j, 4) > 0.3) img.px(x, 129 - j, GR[3 + (x & 1)]);
  return done(img); }

function colCluster() {
  const W = 30, H = 130, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(11, 20, 8, 94, 1);                                                  // the core, behind
  for (const [x, p] of [[2, 2], [11, 3], [20, 4]]) sh.rect(x, 18, 8, 96, p);  // three attached shafts, the middle one in front
  sh.rect(0, 14, 30, 4, 5); sh.poly([[2, 4], [28, 4], [26, 14], [4, 14]], 6); sh.rect(1, 0, 28, 4, 5);
  for (const y of [46, 80]) sh.rect(0, y, 30, 3, 5);
  sh.rect(1, 114, 28, 3, 7); sh.rect(0, 117, 30, 4, 7); sh.rect(0, 121, 30, 9, 8);
  render(img, sh, { 1: cy(M, 3), 2: cy(M, 4), 3: cy(M, 5), 4: cy(M, 4), 5: bx(M, 4, { hi: 1 }), 6: cy(M, 4), 7: cH(M, 4), 8: bx(M, 4, { hi: 1 }) });
  for (let x = 2; x < 28; x++) for (const y of [18, 46, 80, 114]) if (img.a(x, y)) img.px(x, y, M[1]);
  // stiff-leaf: three trefoils on the bell
  for (const cx of [5, 15, 25]) { for (let j = 0; j < 8; j++) { const w = j < 3 ? 1 : j < 6 ? 2 : 1; for (let i = -w; i <= w; i++) img.px(cx + i, 5 + j, M[(i > 0 ? 7 : 5) - (j > 6 ? 2 : 0)]); } img.px(cx, 4, M[7]); img.px(cx, 8, M[2]); img.px(cx - 1, 11, M[3]); img.px(cx + 1, 11, M[6]); }
  for (let y = 60; y < 66; y++) { img.px(9, y, M[1]); img.px(19, y, M[1]); }
  for (const x of [3, 4, 5]) for (let j = 0; j < 2; j++) img.px(x, 129 - j, GR[3 + (x & 1)]);
  for (let y = 122; y < 130; y += 4) img.hline(0, 29, y, M[2]);
  return done(img); }

function colBrokenIvy() {
  const W = 50, H = 104, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(2, 98, 34, 6, 3); sh.rect(5, 92, 28, 6, 2);                         // plinth and torus
  sh.poly([[7, 92], [31, 92], [31, 14], [27, 9], [24, 17], [19, 7], [13, 15], [7, 11]], 1);   // the shaft, snapped at the top
  render(img, sh, { 1: shaftParts(5, 4), 2: cH(M, 4), 3: bx(M, 4, { hi: 1 }) });
  for (let y = 38; y < 92; y += 27) img.hline(7, 30, y, M[2]);
  for (let x = 7; x < 31; x++) { for (let y = 5; y < 20; y++) if (img.a(x, y) && !img.a(x, y - 1)) { img.px(x, y, M[7]); if (img.a(x, y + 1)) img.px(x, y + 1, M[2]); break; } }
  // the fallen drum on the plinth's right, on its side
  const dm = new Shape(W, H); dm.rect(34, 80, 15, 24, 1); render(img, dm, { 1: cH(M, 4) }); for (let j = 80; j < 104; j += 3) { img.px(34, j, M[7]); } img.vline(47, 82, 100, M[2]); for (let i = 0; i < 3; i++) img.px(35 + i, 99, M[2]);
  for (let x = 36; x < 47; x++) img.px(x, 79 + (x & 1), GR[3 + (x & 1)]);
  // ivy wound up the shaft in a spiral
  const pts = []; for (let t = 0; t <= 1; t += 0.02) pts.push([Math.round(19 + Math.sin(t * 17) * 10), Math.round(97 - t * 86)]);
  ivyRun(img, pts, 5, { every: 6, dirs: ['l', 'r'] });
  for (const [x, y, d] of [[27, 28, 1], [11, 52, -1]]) for (let i = 1; i < 6; i++) img.px(x + d * i, y + (i >> 1), GR[1 + (i & 1)]); ivyLeaf(img, 33, 33, 'r', 4); ivyLeaf(img, 5, 57, 'l', 4);
  for (let x = 8; x < 30; x++) for (let j = 0; j < 1 + (hash(x, 3) > 0.5 ? 1 : 0); j++) img.px(x, 91 - j, GR[3]);
  return done(img); }

function colSpiral() {
  const W = 32, H = 124, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(2, 0, 28, 4, 1); sh.poly([[4, 4], [28, 4], [25, 12], [22, 17], [10, 17], [7, 12]], 2); sh.rect(7, 17, 18, 3, 3);
  sh.rect(7, 20, 18, 84, 4); sh.rect(6, 104, 20, 3, 3); sh.rect(3, 107, 26, 4, 5); sh.rect(1, 111, 30, 13, 6);
  render(img, sh, { 1: bx(M, 5, { hi: 1 }), 2: cy(M, 4), 3: cH(M, 4), 4: { R: M, b: 4, mode: 'cyl', tone: (x, y, li, w) => { const u = (li + 0.5) / w, th = Math.asin(2 * u - 1), ph = ((th / Math.PI) * 2 + y * 0.075) % 1, f = (ph + 1) % 1; return f < 0.16 ? -2 : f < 0.3 ? 1 : 0; } }, 5: cH(M, 4), 6: bx(M, 4, { hi: 1 }) });
  acanthus(img, 8, 24, 17, 8, 4, 12, M, 5);
  for (let x = 2; x < 30; x += 5) img.px(x, 1, M[7]);
  img.hline(6, 25, 20, M[2]); img.hline(6, 25, 103, M[2]); img.hline(1, 30, 116, M[2]); img.hline(1, 30, 112, M[7]);
  for (let x = 4; x < 12; x++) for (let j = 0; j < 2; j++) if (hash(x, j, 6) > 0.35) img.px(x, 123 - j, GR[3]);
  return done(img); }

function pierNiche() {
  const W = 44, H = 130, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(0, 0, 44, 4, 1); sh.rect(2, 4, 40, 3, 2); sh.rect(4, 7, 36, 112, 3); sh.rect(2, 119, 40, 3, 2); sh.rect(0, 122, 44, 8, 4);
  render(img, sh, { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 3), 3: bx(M, 4, { hi: 0 }), 4: bx(M, 4, { hi: 1 }) });
  for (let y = 7 + 8, c = 0; y < 119; y += 8, c++) { img.hline(4, 39, y, M[2]); for (let x = 4 + (c & 1) * 12 + 12; x < 40; x += 24) img.vline(x, y - 7, y - 1, M[2]); }
  // the niche: a pointed recess, shaded as a recess (dark top and right, lit left), with a marble urn on a shelf
  const x0 = 14, S = 16, ys = 50, R = 14, top = ys - 14, bot = 80;
  for (let y = top - 3; y <= bot; y++) for (let x = x0 - 3; x < x0 + S + 3; x++) { const out = inLancet(x, y, x0 - 2, S + 4, ys, R + 2) && y <= bot + 2, inn = inLancet(x, y, x0, S, ys, R) && y <= bot; if (inn) img.px(x, y, M[x <= x0 + 1 ? 4 : x >= x0 + S - 2 ? 1 : 2]); else if (out && y < ys) img.px(x, y, M[x > W / 2 ? 5 : 6]); }
  for (let y = ys; y <= bot; y++) { img.px(x0 - 1, y, M[2]); img.px(x0 + S, y, M[1]); }
  for (let x = x0 - 1; x < x0 + S + 1; x++) { img.px(x, bot + 1, M[6]); img.px(x, bot + 2, M[3]); }
  const urn = new Shape(W, H); urn.turn(x0 + 8, [[62, 3], [64, 3.4], [68, 5.2], [74, 5.6], [78, 3.6], [80, 5]], 1); render(img, urn, { 1: cy(M, 5) }); img.hline(x0 + 4, x0 + 12, 62, M[7]); for (let y = 66; y < 73; y++) img.px(x0 + 8 + 2, y, M[7]); img.px(x0 + 6, 70, M[3]);
  for (let x = 10; x < 20; x++) for (let j = 0; j < 1 + (x & 1); j++) img.px(x, 6 - j + 1, GR[3]);
  for (let x = 28; x < 38; x++) img.px(x, 121 + 0, GR[2 + (x & 1)]);
  return done(img); }

function colBanded() {
  const W = 34, H = 130, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(2, 0, 30, 4, 1); sh.poly([[6, 4], [28, 4], [26, 8], [24, 12], [10, 12], [8, 8]], 2); sh.rect(9, 12, 16, 2, 3);
  sh.rect(9, 14, 16, 102, 4); sh.rect(7, 116, 20, 3, 5); sh.rect(3, 119, 28, 4, 6); sh.rect(1, 123, 32, 7, 7);
  render(img, sh, { 1: bx(M, 4, { hi: 1 }), 2: cy(M, 3), 3: cH(M, 3), 4: cy(M, 3), 5: cH(M, 3), 6: cH(M, 3), 7: bx(M, 3, { hi: 1 }) });
  for (const y of [26, 62, 98]) { for (let j = 0; j < 7; j++) for (let i = 0; i < 20; i++) { const u = (i + 0.5) / 20; img.px(7 + i, y + j, BZ[Math.max(1, Math.min(6, 3 + cylTone(u) + (j === 0 ? 1 : j === 6 ? -1 : 0)))]); }
    for (const x of [10, 15, 20, 24]) { img.px(x, y + 3, BZ[6]); img.px(x + 1, y + 4, BZ[1]); }
    for (const [x, len] of [[9, 7], [14, 11], [19, 5], [23, 9]]) for (let j = 0; j < len; j++) img.px(x + (j > 3 ? 1 : 0), y + 7 + j, VG[j < len - 2 ? 1 + (j & 1) : 0]); }
  for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) img.px(28 + i, 65 + j, BZ[j === 0 ? 5 : i === 3 ? 3 : 4]);
  for (let a = 0; a < 24; a++) { const t = a / 24 * 6.283; img.px(Math.round(29 + Math.cos(t) * 3), Math.round(75 + Math.sin(t) * 3), BZ[Math.cos(t) - Math.sin(t) > 0.7 ? 6 : 3]); }
  img.hline(9, 24, 13, M[2]); img.hline(3, 30, 122, M[2]); img.hline(1, 32, 124, M[6]);
  for (let x = 3; x < 12; x++) for (let j = 0; j < 2; j++) if (hash(x, j, 9) > 0.3) img.px(x, 129 - j, GR[3]);
  return dimBronze(done(img)); }

export const ITEMS_D = [
  Item('col_acanthus', 'fluted column with an acanthus capital', 'floor', colAcanthus), Item('col_cluster', 'clustered slender shaft with stiff-leaf capital', 'floor', colCluster),
  Item('col_broken_ivy', 'broken shaft wound with ivy, a drum fallen by it', 'floor', colBrokenIvy), Item('col_spiral', 'twisted spiral column', 'floor', colSpiral),
  Item('pier_niche', 'square pier with a pointed niche and urn', 'floor', pierNiche), Item('col_banded', 'column hooped with verdigris-stained bronze bands', 'floor', colBanded),
];
