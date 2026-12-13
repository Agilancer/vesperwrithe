// Stacks scenery F: ten pieces hung from the vault. Each hangs from a ring or hook at its top edge.
import { Img, Shape, render, idx, hash, E, Z, HP, Wd, I, CP, OL, done, block, bx, cy, cH, ba, rod, ringF, postV, beamH, rivets, hoop, OAK, BRS, BKS, brassH, bookRow, candleIn, cord, shade, chainV, chainS, globe } from './_scenery_kit.mjs';
const ceilHook = (img, x) => { img.rect(x - 2, 0, 5, 2, I[3]); img.hline(x - 2, x + 2, 0, I[5]); img.px(x, 2, I[4]); };

function hangLampBrass() { const img = new Img(40, 80), sh = new Shape(40, 80), cx = 20;
  ceilHook(img, cx); chainV(img, cx, 3, 30, I);
  sh.rect(cx - 3, 28, 6, 4, 1); sh.turn(cx, [[32, 7], [36, 9], [42, 7.5], [46, 5], [48, 3]], 2); sh.rect(cx - 5, 48, 10, 3, 1); sh.turn(cx, [[51, 2], [54, 4], [60, 3.5], [62, 1.5]], 2);
  render(img, sh, { 1: cy(BRS, 4, { hi: 1 }), 2: cy(BRS, 4) });
  // a glass chimney rising from the burner to a smoke bell; the flame inside
  const g = new Shape(40, 80); g.turn(cx, [[33, 4], [36, 6], [42, 5], [46, 3]], 1); render(img, g, { 1: { R: E.glassG, b: 2, mode: 'cyl', hi: 1 } });
  for (let y = 34; y < 46; y++) for (let x = cx - 3; x < cx + 4; x++) if (img.a(x, y) && Math.abs(x - cx) < 2) img.px(x, y, E.glassG[y > 40 ? 2 : 3]);
  img.hline(cx - 6, cx + 6, 31, BRS[6]); img.hline(cx - 7, cx + 7, 32, BRS[3]);
  return { img: done(img), flames: [[cx, 42]] }; }
function hangLampGreen() { const img = new Img(66, 58), sh = new Shape(66, 58);
  ceilHook(img, 14); ceilHook(img, 52); chainV(img, 14, 3, 18, I); chainV(img, 52, 3, 18, I);
  sh.rect(4, 18, 58, 3, 1); render(img, sh, { 1: cy(BRS, 4) });
  const fl = [];
  for (const x of [12, 33, 54]) { img.vline(x, 21, 25, BRS[4]); img.rect(x - 2, 24, 5, 3, BRS[5]); const g = new Shape(66, 58); g.turn(x, [[26, 1.5], [28, 4], [34, 7], [40, 9], [44, 10]], 1); render(img, g, { 1: { R: E.grass, b: 4, mode: 'cyl', hi: 1 } });
    for (let y = 30; y < 43; y++) for (let xx = x - 6; xx < x + 7; xx++) if (img.a(xx, y) && Math.abs(xx - x) < 1.5 + (y - 30) * 0.3) img.px(xx, y, E.glassG[y > 38 ? 2 : 3]); img.hline(x - 10, x + 10, 44, BRS[3] * 0 + 0); fl.push([x, 38]); }
  img.hline(4, 61, 18, BRS[6]); return { img: done(img), flames: fl }; }
function candleBeam() { const img = new Img(70, 56), sh = new Shape(70, 56);
  ceilHook(img, 6); ceilHook(img, 63); chainV(img, 6, 3, 28, I); chainV(img, 63, 3, 28, I);
  sh.rect(1, 28, 66, 6, 1); sh.rect(3, 26, 6, 10, 2); sh.rect(58, 26, 6, 10, 2); render(img, sh, { 1: bx(OAK, 4), 2: bx(OAK, 3) });
  for (let x = 6; x < 66; x += 8) img.px(x, 31, OAK[2]); const fl = [];
  for (const x of [16, 26, 36, 46, 56]) { img.hline(x - 2, x + 3, 28, BRS[5]); fl.push(candleIn(img, x, 27, 6 + (x % 3) * 2)); }
  img.rect(30, 34, 3, 6, BRS[4]); img.px(31, 40, BRS[6]); img.rect(37, 34, 3, 10, OAK[3]); return { img: done(img), flames: fl }; }
function hungGlobeLamp() { const img = new Img(40, 72), sh = new Shape(40, 72), cx = 20;
  ceilHook(img, cx); chainV(img, cx, 3, 22, I); sh.rect(cx - 3, 22, 6, 4, 1); sh.turn(cx, [[26, 4], [29, 7]], 1); render(img, sh, { 1: cy(BRS, 4) });
  chainS(img, cx, 24, 8, 30, I, 0); chainS(img, cx, 24, 32, 30, I, 0);
  img.hline(8, 32, 30, BRS[6]); img.hline(8, 32, 31, BRS[3]);
  // a brass-capped chimney of clear glass over a pear-shaped amber bowl on a tapered brass base; the flame burns in the clear pane
  const g = new Shape(40, 72); g.turn(cx, [[32, 3.5], [38, 3.5], [40, 7], [46, 10], [52, 8], [56, 4]], 1); render(img, g, { 1: { R: E.glassG, b: 1, mode: 'cyl', hi: 1 } });
  for (let y = 33; y < 52; y++) for (let x = 12; x < 29; x++) if (img.a(x, y) && Math.abs(x - cx) < 3) img.px(x, y, y < 41 ? E.glass[2] : E.glassG[Math.abs(x - cx) < 2 ? 3 : 2]);
  img.rect(cx - 6, 30, 13, 3, BRS[4]); img.hline(cx - 6, cx + 6, 30, BRS[6]);
  const bs = new Shape(40, 72); bs.turn(cx, [[56, 5], [60, 4], [66, 2.5], [70, 1.5]], 1); render(img, bs, { 1: cy(BRS, 4, { hi: 1 }) }); img.hline(cx - 6, cx + 5, 56, BRS[6]);
  img.px(cx + 5, 42, E.glass[5]); img.px(cx + 4, 44, E.glass[4]); return { img: done(img), flames: [[cx, 50]] }; }
function starMobile() { const img = new Img(52, 80), sh = new Shape(52, 80), cx = 26;
  ceilHook(img, cx); chainV(img, cx, 3, 14, I);
  sh.rect(4, 14, 44, 2, 1); sh.ell(cx, 15, 3, 3, 2); render(img, sh, { 1: cy(BRS, 4), 2: ba(BRS, 4) });
  const sun = (x, y) => { for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i, j); if (d <= 4) img.px(x + i, y + j, BRS[i - j > 2 ? 6 : i - j < -2 ? 3 : 5]); else if (d <= 6 && (Math.abs(i) < 1 || Math.abs(j) < 1 || Math.abs(Math.abs(i) - Math.abs(j)) < 1)) img.px(x + i, y + j, BRS[4]); } };
  const moon = (x, y) => { for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (Math.hypot(i, j) <= 5 && Math.hypot(i + 2.5, j - 0.5) > 4.2) img.px(x + i, y + j, BRS[i - j > 2 ? 6 : 4]); };
  const star = (x, y) => { for (let k = -5; k <= 5; k++) { img.px(x + k, y, BRS[k > 0 ? 5 : 4]); img.px(x, y + k, BRS[k > 0 ? 4 : 5]); if (Math.abs(k) < 3) { img.px(x + k, y + k, BRS[5]); img.px(x + k, y - k, BRS[4]); } } };
  for (const [x, y1, y2, f] of [[6, 16, 44, sun], [26, 16, 66, moon], [46, 16, 34, star]]) { cord(img, x, y1, x, y2, E.wax, 0); f(x, y2 + 5); }
  cord(img, 16, 16, 16, 26, E.wax, 0); img.rect(14, 27, 5, 5, BRS[3]); img.hline(14, 18, 27, BRS[5]); img.px(16, 29, BRS[1]);
  return done(img); }
function hungSign() { const img = new Img(52, 62), sh = new Shape(52, 62);
  ceilHook(img, 10); ceilHook(img, 42); chainV(img, 10, 3, 18, I); chainV(img, 42, 3, 18, I); sh.rect(2, 18, 48, 40, 1); render(img, sh, { 1: bx(OAK, 4, { hi: 1 }) });
  img.rect(6, 22, 40, 32, E.deep[2]); img.hline(6, 45, 22, E.deep[1]);
  // painted open book with a hanging bell between the pages and a rule of gilt
  for (let k = 0; k < 2; k++) { const x0 = k ? 26 : 8; for (let j = 0; j < 12; j++) for (let i = 0; i < 18; i++) img.px(x0 + i, 36 + j - Math.round(Math.abs(i - (k ? 0 : 17)) * 0.0), E.wax[j === 0 ? 2 : (i === (k ? 0 : 17) ? 0 : 1)]); for (let y = 38; y < 47; y += 3) img.hline(x0 + 2, x0 + 15, y, E.earth[3]); }
  img.vline(25, 35, 48, E.carpet[2]); img.hline(8, 43, 49, E.carpet[3]); img.hline(8, 43, 25, E.gold[2]); img.hline(8, 43, 29, E.gold[1]);
  for (let x = 10; x < 42; x += 8) img.px(x, 52, E.gold[2]); img.rect(2, 57, 48, 1, OAK[1]); return done(img); }
function bookHoist() { const img = new Img(46, 82), sh = new Shape(46, 82);
  sh.rect(8, 0, 4, 12, 1); sh.rect(0, 10, 44, 3, 2);
  render(img, sh, { 1: bx(I, 3), 2: bx(OAK, 4) });
  for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) { const d = Math.hypot(i, j); if (d <= 7 && d >= 5) img.px(34 + i, 17 + j, OAK[i - j > 3 ? 5 : i - j < -3 ? 2 : 4]); } for (let k = 0; k < 4; k++) { img.px(34 + Math.round(Math.cos(k * 0.8) * 4), 17 + Math.round(Math.sin(k * 0.8) * 4), OAK[3]); img.px(34 - Math.round(Math.cos(k * 0.8) * 4), 17 - Math.round(Math.sin(k * 0.8) * 4), OAK[3]); } img.px(34, 17, I[5]);
  rod(img, 34, 12, 34, 14, I, 3, 2); sh.rect(0, 0, 0, 0, 0);
  img.rect(31, 10, 6, 3, I[3]); cord(img, 27, 17, 27, 40, E.wax, 1); cord(img, 41, 17, 41, 52, E.wax, 0);
  // the basket on its four-cord bridle: a wicker basket packed with books, spines up
  for (const x of [28, 40]) cord(img, 27 + (x - 28) * 0, 40, x, 52, E.wax, 0); cord(img, 27, 40, 17, 56, E.wax, 0); cord(img, 27, 40, 37, 56, E.wax, 0);
  for (let y = 62; y < 80; y++) for (let x = 12 - (y > 76 ? 1 : 0); x < 44 + 0 - (y > 76 ? 1 : 0); x++) img.px(x, y, E.bronze[((x >> 1) + (y >> 1)) % 2 ? 3 : 2 + (y === 62 ? 2 : 0)]);
  img.hline(11, 40, 62, E.bronze[5]); bookRow(img, 13, 40, 62, 6, 8, 66, { gap: 0 }); img.hline(11, 40, 79, E.bronze[1]);
  return done(img); }
function hungCobwebs() { const img = new Img(56, 54), T = E.stone, cx = 28;
  // an orb web hung from a rafter at its hub: radial threads, sagging scallops between them, a spider on a drop-thread
  rod(img, 0, 0, 55, 1, OAK, 2, 2);
  const ang = [-0.55, -0.9, -1.25, -1.57, -1.89, -2.23, -2.59].map((a) => -a);
  const R = [7, 13, 19, 25];
  for (const a of ang) { const x1 = cx + Math.cos(a - Math.PI) * 0 + Math.sin(a) * 26 * 0; }
  const rays = [0.35, 0.75, 1.1, 1.57, 2.03, 2.4, 2.8]; // angle from the +x axis, measured downward
  for (const a of rays) img.line(cx, 2, Math.round(cx + Math.cos(a) * 26), Math.round(2 + Math.sin(a) * 26), T[5]);
  for (const r of R) for (let k = 0; k + 1 < rays.length; k++) { const a0 = rays[k], a1 = rays[k + 1], p0 = [cx + Math.cos(a0) * r, 2 + Math.sin(a0) * r], p1 = [cx + Math.cos(a1) * r, 2 + Math.sin(a1) * r], mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2 - 1.5;
    img.line(Math.round(p0[0]), Math.round(p0[1]), Math.round(mx), Math.round(my), T[4]); img.line(Math.round(mx), Math.round(my), Math.round(p1[0]), Math.round(p1[1]), T[4]); }
  for (let y = 18; y < 36; y++) img.px(cx + 1, y, T[3]);
  for (const [dx, dy, c] of [[0, 37, 1], [1, 37, 1], [0, 38, 1], [1, 38, 1], [-1, 39, 0], [2, 39, 0], [-2, 38, 0], [3, 38, 0], [-1, 36, 0], [2, 36, 0]]) img.px(cx + dx, dy, E.deep[c]);
  return img; }
function hungBirdcage() { const img = new Img(34, 64), sh = new Shape(34, 64), cx = 17;
  ceilHook(img, cx); chainV(img, cx, 3, 12, I); img.px(cx, 12, BRS[6]);
  sh.turn(cx, [[13, 1.5], [18, 8], [22, 12], [24, 13]], 1); sh.rect(5, 24, 24, 3, 2); sh.rect(5, 52, 24, 4, 2); sh.rect(8, 56, 18, 3, 3);
  render(img, sh, { 1: ba(BRS, 4), 2: bx(BRS, 4), 3: bx(BRS, 3) });
  for (let x = 7; x <= 27; x += 4) { img.vline(x, 27, 51, BRS[x > 17 ? 5 : 3]); } img.vline(17, 14, 24, BRS[3]);
  for (let a = 0; a < 3; a++) img.hline(5 + a, 28 - a, 32 + a * 0, 0);
  img.hline(9, 25, 43, OAK[4]); img.hline(9, 25, 44, OAK[2]); img.vline(17, 24, 33, BRS[3]); ringF(img, 17, 36, 3, BRS, 4, 1);
  img.rect(11, 38, 0, 0, 0); for (let y = 30; y < 50; y++) img.px(7, y, 0);
  img.hline(5, 28, 26, BRS[6]); img.hline(5, 28, 52, BRS[6]); img.hline(8, 25, 56, BRS[2]); img.px(14, 60, BRS[5]); img.px(20, 60, BRS[5]); return done(img); }
function hungScrollRack() { const img = new Img(66, 66), sh = new Shape(66, 66);
  for (const x of [8, 58]) { ceilHook(img, x); chainV(img, x, 3, 24, I); }
  sh.rect(2, 24, 62, 3, 1); sh.rect(2, 44, 62, 3, 1); sh.rect(2, 62, 62, 3, 1); sh.rect(4, 24, 3, 41, 2); sh.rect(59, 24, 3, 41, 2);
  render(img, sh, { 1: bx(OAK, 4), 2: bx(OAK, 3) });
  for (const [yb, n, seed] of [[44, 5, 1], [62, 6, 2]]) { let x = 9; for (let k = 0; k < n; k++) { const w = 8 + ((hash(k, seed, 1) * 3) | 0); if (x + w > 58) break; for (let j = 0; j < 9; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - 9 + j, E.wax[j < 1 ? 2 : j > 7 ? 0 : 1 + (i === w - 1 ? 0 : 0)]); img.vline(x, yb - 8, yb - 2, E.wax[0]); img.px(x + 1, yb - 6, E.earth[3]); img.px(x + 1, yb - 5, E.earth[3]); img.vline(x + (w >> 1), yb - 9, yb - 1, E.carpet[2]); img.vline(x + (w >> 1) + 1, yb - 9, yb - 1, E.carpet[3]); x += w + 1; } }
  img.rect(9, 33, 48, 11, E.deep[1]); for (let k = 0; k < 4; k++) { img.rect(10 + k * 12, 28, 2, 16, E.wax[1]); img.rect(13 + k * 12, 30, 7, 14, OAK[0]); img.hline(13 + k * 12, 19 + k * 12, 30, OAK[1]); }
  return done(img); }
export const ITEMS = [
  { k: 'hang_lamp_brass', title: 'Brass oil lamp with a glass chimney on a long chain', at: 'ceil', paint: hangLampBrass },
  { k: 'hang_lamp_green', title: 'Reading-bar lamp with three green shades on twin chains', at: 'ceil', paint: hangLampGreen },
  { k: 'candle_beam', title: 'Oak beam on two chains carrying five candles in brass cups', at: 'ceil', paint: candleBeam },
  { k: 'hung_globe_lamp', title: 'Amber glass globe lamp on three chains', at: 'ceil', paint: hungGlobeLamp },
  { k: 'star_mobile', title: 'Brass sun, moon and star mobile on cords', at: 'ceil', paint: starMobile },
  { k: 'hung_sign', title: 'Section sign with a painted book, on two chains', at: 'ceil', paint: hungSign },
  { k: 'book_hoist', title: 'Book basket on a pulley and bridle', at: 'ceil', paint: bookHoist },
  { k: 'hung_cobwebs', title: 'Cobwebs festooned from a rafter with a spider', at: 'ceil', paint: hungCobwebs },
  { k: 'hung_birdcage', title: 'Empty brass birdcage with a swing, on a chain', at: 'ceil', paint: hungBirdcage },
  { k: 'hung_scroll_rack', title: 'Hanging frame of scrolls on four chains', at: 'ceil', paint: hungScrollRack },
];
