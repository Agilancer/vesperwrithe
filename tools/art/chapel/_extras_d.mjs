import { Img, Shape, render, M, BZ, E, idx, hash, mk, bx, cy, cH, ba, done, inLancet, dimBronze, cylTone, GR } from '../cloister/_extras_kit.mjs';
const I = (k, title, at, fn) => ({ k, title, at, layer: 'back', paint: fn });
const mossFoot = (img, W, H, x0, x1) => { for (let x = x0; x < x1; x++) for (let j = 0; j < 2; j++) if (hash(x, j, 6) > 0.4) img.px(x, H - 1 - j, GR[3]); };
// clustered shaft: a core with four slender shafts, stiff-leaf capital, moulded base
const colCluster = () => { const W = 40, H = 126;
  const img = mk(W, H, (s) => { s.rect(2, 0, 36, 4, 1); s.poly([[4, 4], [36, 4], [34, 10], [30, 16], [10, 16], [6, 10]], 2); s.rect(8, 16, 24, 3, 3);
    s.rect(11, 19, 18, 90, 4); s.rect(4, 19, 6, 90, 5); s.rect(30, 19, 6, 90, 5); s.rect(8, 19, 3, 90, 6); s.rect(29, 19, 3, 90, 6);
    s.rect(7, 109, 26, 3, 3); s.rect(4, 112, 32, 4, 7); s.rect(1, 116, 38, 10, 8); },
    { 1: bx(M, 5, { hi: 1 }), 2: cy(M, 4), 3: cH(M, 4), 4: cy(M, 4), 5: cy(M, 4), 6: cy(M, 3), 7: cH(M, 4), 8: bx(M, 4, { hi: 1 }) }, (img) => {
    for (let k = 0; k < 4; k++) { const x = 6 + k * 8; for (let j = 0; j < 8; j++) { const w = 4 - Math.abs(j - 3) * 0.5; for (let i = 0; i < w; i++) img.px(x + i + (j > 4 ? 1 : 0), 6 + j + (k & 1 ? 1 : 0), M[(i === 0 ? 3 : 5) + (j < 2 ? 1 : 0)]); } img.px(x + 1, 13 + (k & 1), M[2]); }
    for (const y of [38, 66, 94]) { img.hline(11, 28, y, M[2]); img.hline(4, 35, y + 1, M[2]); }
    for (let y = 19; y < 109; y++) img.px(10, y, M[1]); img.hline(8, 31, 19, M[2]); img.hline(1, 38, 120, M[2]); img.hline(1, 38, 117, M[7]); }); mossFoot(img, W, H, 3, 14); return img; };
// plain round pier: a drum of dressed stone, a square abacus, a heavy base
const colPier = () => { const W = 36, H = 120;
  const img = mk(W, H, (s) => { s.rect(0, 0, 36, 6, 1); s.rect(3, 6, 30, 4, 2); s.rect(6, 10, 24, 98, 3); s.rect(3, 108, 30, 4, 4); s.rect(0, 112, 36, 8, 5); },
    { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 4, { hi: 1 }), 3: cy(M, 4), 4: bx(M, 3, { hi: 1 }), 5: bx(M, 4, { hi: 1 }) }, (img) => {
    for (let y = 10, c = 0; y < 108; y += 14, c++) { img.hline(6, 29, y + 13, M[2]); for (let x = 6 + ((c & 1) ? 0 : 0); x < 30; x++) if (hash(x, y, 4) > 0.97) img.px(x, y + 3, M[2]); }
    img.hline(0, 35, 6, M[2]); img.hline(0, 35, 115, M[6]); img.hline(3, 32, 10, M[2]); crack: for (let j = 0; j < 8; j++) img.px(20 + (j & 2 ? 1 : 0), 40 + j, M[1]); }); mossFoot(img, W, H, 20, 34); return img; };
// fluted marble shaft with an ionic capital: two volutes
const colFluted = () => { const W = 34, H = 128;
  const img = mk(W, H, (s) => { s.rect(1, 0, 32, 4, 1); s.rect(3, 4, 28, 5, 2); s.rect(7, 9, 20, 3, 3); s.rect(8, 12, 18, 98, 4); s.rect(6, 110, 22, 3, 3); s.rect(4, 113, 26, 4, 5); s.rect(1, 117, 32, 11, 6); },
    { 1: bx(M, 6, { hi: 1 }), 2: bx(M, 5, { hi: 1 }), 3: cH(M, 4), 4: { R: M, b: 4, mode: 'cyl', tone: (x, y, li, w) => { const u = (li + 0.5) / w, th = Math.asin(2 * u - 1), f = ((th / Math.PI) * 4 + 8) % 1; return (f < 0.18 ? -2 : f > 0.8 ? 1 : 0) + (u > 0.8 ? -1 : u > 0.55 ? 1 : 0); } }, 5: cH(M, 4), 6: bx(M, 5, { hi: 1 }) }, (img) => {
    for (const cx of [6, 27]) { for (let a = 0; a < 18; a++) { const t = a / 18 * 6.283 * 1.15, r = 4 - a * 0.14; img.px(Math.round(cx + Math.cos(t) * r), Math.round(7 + Math.sin(t) * r), M[a < 9 ? 7 : 3]); } img.px(cx, 7, M[1]); }
    img.hline(3, 30, 8, M[2]); img.hline(8, 25, 12, M[2]); img.hline(1, 32, 120, M[2]); img.hline(1, 32, 118, M[7]); for (let x = 5; x < 29; x += 4) img.px(x, 2, M[3]); }); mossFoot(img, W, H, 3, 12); return img; };
const colSpiral = () => { const W = 32, H = 124;
  const img = mk(W, H, (s) => { s.rect(2, 0, 28, 4, 1); s.poly([[4, 4], [28, 4], [25, 12], [22, 17], [10, 17], [7, 12]], 2); s.rect(7, 17, 18, 3, 3); s.rect(7, 20, 18, 84, 4); s.rect(6, 104, 20, 3, 3); s.rect(3, 107, 26, 4, 5); s.rect(1, 111, 30, 13, 6); },
    { 1: bx(M, 5, { hi: 1 }), 2: cy(M, 4), 3: cH(M, 4), 4: { R: M, b: 4, mode: 'cyl', tone: (x, y, li, w) => { const u = (li + 0.5) / w, th = Math.asin(2 * u - 1), f = (((th / Math.PI) * 2 + y * 0.09) % 1 + 1) % 1; return f < 0.2 ? -2 : f < 0.38 ? 1 : 0; } }, 5: cH(M, 4), 6: bx(M, 4, { hi: 1 }) }, (img) => {
    for (let x = 4; x < 28; x += 5) { img.px(x, 1, M[7]); img.px(x + 1, 8 + (x & 3), M[6]); } img.hline(6, 25, 20, M[2]); img.hline(6, 25, 103, M[2]); img.hline(1, 30, 113, M[2]); }); mossFoot(img, W, H, 3, 12); return img; };
// pier with a pointed niche and a robed saint standing in it, a lily in the hand
const pierSaint = () => { const W = 44, H = 130, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(0, 0, 44, 4, 1); sh.rect(2, 4, 40, 3, 2); sh.rect(4, 7, 36, 112, 3); sh.rect(2, 119, 40, 3, 2); sh.rect(0, 122, 44, 8, 4);
  render(img, sh, { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 3), 3: bx(M, 4, { hi: 0 }), 4: bx(M, 4, { hi: 1 }) });
  for (let y = 15, c = 0; y < 119; y += 8, c++) { img.hline(4, 39, y, M[2]); for (let x = 4 + (c & 1) * 12 + 12; x < 40; x += 24) img.vline(x, y - 7, y - 1, M[2]); }
  const x0 = 13, S = 18, ys = 46, R = 15, bot = 86;
  for (let y = 22; y <= bot + 2; y++) for (let x = x0 - 3; x < x0 + S + 3; x++) { const out = inLancet(x, y, x0 - 2, S + 4, ys, R + 2), inn = inLancet(x, y, x0, S, ys, R) && y <= bot; if (inn) img.px(x, y, M[x <= x0 + 1 ? 4 : x >= x0 + S - 2 ? 1 : 2]); else if (out && y < ys) img.px(x, y, M[x > W / 2 ? 5 : 6]); }
  for (let x = x0 - 1; x < x0 + S + 1; x++) { img.px(x, bot + 1, M[6]); img.px(x, bot + 2, M[3]); }
  // the saint: a robed figure, hood, hands folded, lily
  const sa = new Shape(W, H), cx = x0 + 9; sa.turn(cx, [[53, 3], [58, 3.2], [64, 5], [86, 7]], 1); sa.ell(cx, 49, 3.6, 4, 2); sa.rect(cx - 4, 83, 8, 3, 3);
  render(img, sa, { 1: cy(M, 5), 2: ba(M, 6), 3: bx(M, 4) });
  img.px(cx - 1, 49, M[1]); img.px(cx + 1, 49, M[1]); img.hline(cx - 2, cx + 2, 45, M[5]); for (let y = 64; y < 84; y += 4) img.px(cx + (y & 4 ? 2 : -2), y, M[3]);
  for (let j = 0; j < 14; j++) img.px(cx + 5, 78 - j, GR[3]); for (const [i, j] of [[-1, 0], [0, -1], [1, 0]]) img.px(cx + 5 + i, 63 + j, M[7]);
  for (let x = 10; x < 20; x++) img.px(x, 6, GR[3]); return done(img); };
const colBanded = () => { const W = 34, H = 128, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(2, 0, 30, 4, 1); sh.poly([[6, 4], [28, 4], [26, 8], [24, 12], [10, 12], [8, 8]], 2); sh.rect(9, 12, 16, 2, 3); sh.rect(9, 14, 16, 100, 4); sh.rect(7, 114, 20, 3, 5); sh.rect(3, 117, 28, 4, 6); sh.rect(1, 121, 32, 7, 7);
  render(img, sh, { 1: bx(M, 4, { hi: 1 }), 2: cy(M, 3), 3: cH(M, 3), 4: cy(M, 4), 5: cH(M, 3), 6: cH(M, 3), 7: bx(M, 4, { hi: 1 }) });
  for (const y of [26, 62, 98]) { for (let j = 0; j < 6; j++) for (let i = 0; i < 16; i++) { const u = (i + 0.5) / 16; img.px(9 + i, y + j, BZ[Math.max(1, Math.min(5, 3 + cylTone(u) + (j === 0 ? 1 : j === 5 ? -1 : 0)))]); }
    for (const x of [11, 16, 21]) { img.px(x, y + 2, BZ[6]); img.px(x + 1, y + 3, BZ[1]); } }
  img.hline(9, 24, 13, M[2]); img.hline(3, 30, 119, M[2]); for (let x = 20; x < 24; x++) img.px(x, 8, M[6]);
  mossFoot(img, W, H, 3, 10); return dimBronze(done(img)); };
export const ITEMS_D = [
  I('col_cluster', 'clustered shaft with stiff-leaf capital', 'floor', colCluster), I('col_pier', 'plain round pier', 'floor', colPier), I('col_fluted', 'fluted marble column with ionic capital', 'floor', colFluted),
  I('col_spiral', 'twisted spiral column', 'floor', colSpiral), I('pier_saint', 'pier with a saint in a niche', 'floor', pierSaint), I('col_banded', 'column banded with brass', 'floor', colBanded),
];
