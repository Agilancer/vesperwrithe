// Stacks large, part B: map table, printing press, spiral stair, scriptorium desk.
import { Img, Shape, render, idx, hash, E, Z, HP, I, CP, OL, done, block, bx, cy, cH, ba, rod, ringF, postV, beamH, rivets, hoop, OAK, BRS, BKS, bookRow, flatStack, bookcase, brassH, candleIn, cord, chainS, chainV, ladder } from './_scenery_kit.mjs';

function mapTableRack() { const W = 196, H = 128, img = new Img(W, H), sh = new Shape(W, H), fy = 128;
  // the table: a thick top, an apron with two drawers, four turned legs, a stretcher
  sh.rect(4, 88, 128, 6, 1); sh.rect(8, 94, 120, 14, 2); for (const x of [8, 118]) sh.turn(x + 5, [[108, 5], [112, 4], [118, 5.5], [122, 4], [128, 5]], 3); sh.rect(12, 116, 112, 3, 4);
  render(img, sh, { 1: bx(OAK, 4), 2: bx(OAK, 3), 3: cy(OAK, 3), 4: bx(OAK, 3) });
  img.hline(4, 131, 88, OAK[5]); img.hline(5, 130, 93, OAK[1]);
  for (const x0 of [14, 72]) { img.rect(x0, 97, 54, 9, OAK[4]); img.hline(x0, x0 + 53, 97, OAK[5]); img.vline(x0, 97, 105, OAK[2]); img.hline(x0, x0 + 53, 105, OAK[1]); img.rect(x0 + 22, 100, 10, 3, BRS[4]); img.hline(x0 + 22, x0 + 31, 100, BRS[6]); img.px(x0 + 26, 101, OAK[0]); }
  // the chart: seen edge-on across the top, falling over the front edge in a drape that shows its coast, rhumb lines and a rose
  for (let x = 12; x < 126; x++) { img.px(x, 86, E.wax[2]); img.px(x, 87, E.wax[0]); }
  for (let y = 88; y < 108; y++) for (let x = 34; x < 96; x++) { const w = (y > 100) ? Math.round(Math.sin((x - 34) / 5) * 1.2) : 0; if (y + w > 106) continue; img.px(x, y, E.wax[y === 88 ? 2 : x < 36 || y > 104 ? 0 : 1]); }
  for (let x = 38; x < 92; x++) { const yy = 96 + Math.round(Math.sin(x / 6) * 3 + Math.sin(x / 2.3)); img.px(x, yy, E.earth[3]); if (x % 9 === 0) { img.px(x, yy + 1, E.earth[2]); img.px(x, yy - 1, E.earth[2]); } }
  for (let x = 40; x < 90; x += 2) img.px(x, 103 - (x % 3), E.sky[3]); img.line(38, 105, 60, 90, E.earth[2]); img.line(62, 105, 90, 92, E.earth[2]);
  const rx = 80, ry = 95; for (let k = -4; k <= 4; k++) { img.px(rx + k, ry, E.carpet[2]); img.px(rx, ry + k, E.carpet[2]); } img.px(rx, ry - 5, E.carpet[3]);
  // four brass weights holding the chart flat, a pair of dividers, an inkpot and quill, a rolled chart, a candle
  for (const x of [18, 54, 100, 118]) { img.rect(x, 80, 8, 6, BRS[4]); img.hline(x + 1, x + 6, 79, BRS[6]); img.vline(x + 7, 80, 85, BRS[5]); img.vline(x, 80, 85, BRS[2]); img.px(x + 3, 78, BRS[5]); }
  rod(img, 40, 86, 44, 70, BRS, 4, 1); rod(img, 48, 86, 44, 70, BRS, 3, 1); img.rect(43, 68, 3, 3, BRS[5]);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 32; i++) img.px(66 + i, 79 + j, E.wax[j < 1 ? 2 : j > 5 ? 0 : 1]); for (const e of [66, 97]) { img.vline(e, 80, 84, E.wax[0]); img.px(e === 66 ? e + 1 : e - 1, 82, E.earth[3]); } img.vline(78, 79, 85, E.carpet[2]); img.vline(86, 79, 85, E.carpet[2]);
  img.rect(28, 80, 6, 6, I[2]); img.hline(28, 33, 80, I[5]); rod(img, 32, 80, 36, 66, E.wax, 1, 1);
  const w = candleIn(img, 108, 78, 10); img.hline(106, 112, 78, BRS[5]);
  // the rack: a grid of round pigeonholes holding rolled charts, brass tags under some
  const x0 = 140, y0 = 8; block(img, x0, y0, 52, 114, OAK, 3, { hi: 1 }); block(img, x0 - 2, y0 - 4, 56, 6, OAK, 4); block(img, x0 - 2, y0 + 112, 56, 8, OAK, 3);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) { const cx = x0 + 7 + c * 12, cy2 = y0 + 9 + r * 13, k = hash(r, c, 5);
    for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i, j); if (d <= 5.2) img.px(cx + i, cy2 + j, d > 4.2 ? OAK[i - j > 2 ? 1 : 0] : OAK[0]); }
    if (k < 0.7) { for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i, j); if (d <= 4) img.px(cx + i, cy2 + j, E.wax[d > 3 ? 0 : (i - j) > 2 ? 2 : 1]); } img.hline(cx - 1, cx + 1, cy2, E.earth[3]); img.px(cx, cy2 - 1, E.earth[2]); if (k < 0.25) img.px(cx + 2, cy2 + 2, E.carpet[3]); }
    if (c === 0 && r % 2 === 0) { img.rect(x0 + 2, cy2 + 6, 4, 1, BRS[5]); } }
  return { img: done(img), flames: [[w[0], w[1]]] }; }

function printingPress() { const W = 132, H = 156, img = new Img(W, H), sh = new Shape(W, H);
  // the carriage frame: two cheeks, a winter beam, a head beam; stout feet on sled rails
  sh.rect(18, 26, 14, 114, 1); sh.rect(100, 26, 14, 114, 1); sh.rect(12, 20, 108, 20, 2); sh.rect(18, 104, 96, 10, 2); sh.rect(8, 140, 116, 8, 3); sh.rect(4, 146, 16, 10, 4); sh.rect(112, 146, 16, 10, 4);
  render(img, sh, { 1: bx(OAK, 3, { hi: 1 }), 2: bx(OAK, 4), 3: bx(OAK, 3), 4: bx(OAK, 2) });
  for (const x of [22, 104]) for (let y = 44; y < 138; y += 28) { img.px(x + 4, y, I[5]); img.px(x + 5, y + 1, I[1]); }
  img.hline(12, 119, 20, OAK[5]); img.hline(14, 118, 39, OAK[1]); img.rect(46, 20, 40, 20, OAK[3]); img.hline(46, 85, 20, OAK[5]); img.vline(46, 20, 39, OAK[1]); img.vline(85, 20, 39, OAK[4]); // the head's box for the screw nut
  // the screw: a long threaded spindle through the head to the platen, with an iron collar
  for (let y = 40; y < 76; y += 2) { img.hline(60, 71, y, OAK[5]); img.hline(60, 71, y + 1, OAK[2]); } for (let x = 60; x < 72; x++) { img.px(x, 40, I[4]); }
  img.rect(58, 36, 16, 4, I[3]); img.hline(58, 73, 36, I[5]);
  block(img, 38, 76, 56, 12, OAK, 4, { hi: 2 }); img.rect(42, 88, 48, 3, I[3]); img.hline(42, 89, 88, I[5]); img.vline(42, 88, 90, I[2]);   // the platen and its iron face
  for (const x of [32, 98]) { img.rect(x, 78, 4, 10, I[3]); img.vline(x + 3, 78, 87, I[5]); }
  // the bar: a long lever through the spindle's eye, ending in a turned handle that hangs down; a short counter-arm
  rod(img, 52, 30, 118, 30, OAK, 4, 4); rod(img, 52, 30, 40, 30, OAK, 3, 3); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 9) img.px(37 + i, 31 + j, OAK[i > 0 && j < 1 ? 5 : 3]);
  img.rect(112, 30, 6, 32, OAK[3]); for (let y = 32; y < 62; y += 6) { img.hline(112, 117, y, OAK[5]); img.hline(112, 117, y + 3, OAK[1]); } img.rect(111, 62, 8, 3, OAK[4]);
  img.rect(62, 24, 8, 8, I[2]); img.hline(62, 69, 24, I[5]);
  // the bed on its rails: a coffin of oak, the stone and the forme of type in rows, a pair of ink balls on their stand
  block(img, 26, 98, 82, 6, OAK, 3, { hi: 2 }); img.rect(30, 104, 74, 2, I[2]); img.hline(30, 103, 104, I[4]);
  block(img, 38, 92, 56, 6, I, 3); for (let x = 40; x < 92; x += 4) { img.vline(x, 93, 96, I[5]); img.vline(x + 1, 93, 96, I[2]); } img.hline(38, 93, 92, I[5]);
  for (const x of [110, 122]) { img.rect(x - 1, 93, 3, 10, OAK[3]); for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i, j); if (d <= 4.2) img.px(x + i, 88 + j, d > 3.2 ? E.wax[0] : Z.boot[i > 0 && j < 0 ? 3 : 2]); } }
  // the rounce: a spoked crank wheel on the right cheek and its strap to the bed
  ringF(img, 66, 124, 14, OAK, 4, 3); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; rod(img, 66, 124, Math.round(66 + Math.cos(a) * 12), Math.round(124 + Math.sin(a) * 12), OAK, 3, 1); } for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 8) img.px(66 + i, 124 + j, BRS[i > 0 && j < 1 ? 6 : 4]);
  rod(img, 66, 124, 78, 112, OAK, 4, 2); img.rect(78, 108, 3, 8, OAK[5]);
  // a block of printed sheets, stacked, at the near end of the stone
  for (let k = 0; k < 6; k++) img.hline(14, 28, 140 - 1 - k, E.wax[k % 2 ? 1 : 2]); img.hline(14, 28, 134, E.wax[2]); img.vline(14, 134, 139, E.wax[0]);
  return { img: done(img) }; }

function spiralStair() { const W = 116, H = 216, img = new Img(W, H), cx = 58, R = 40, rise = 16, n = 11, y0 = 192;
  const steps = []; for (let k = 0; k < n; k++) { const th = k * 0.95, y = y0 - k * rise; steps.push({ k, y, th, c: Math.cos(th), s: Math.sin(th), tip: cx + Math.cos(th) * R }); }
  const tread = (st) => { const len = Math.max(7, Math.abs(st.tip - cx)), x1 = st.c >= 0 ? cx : cx - len, x2 = st.c >= 0 ? cx + len : cx;
    for (let x = Math.round(x1); x <= Math.round(x2); x++) { const e = (x - x1) / (x2 - x1 + 0.01); img.px(x, st.y, I[5]); img.px(x, st.y + 1, I[4]); img.px(x, st.y + 2, I[3 - (e > 0.9 ? 0 : 0)]); img.px(x, st.y + 3, I[1]); }
    // a lit nose on the tip and a rivet pair
    const tx = Math.round(st.c >= 0 ? x2 : x1); img.px(tx, st.y, BRS[5]); img.vline(tx, st.y + 1, st.y + 3, I[2]); img.px(Math.round((x1 + x2) / 2), st.y + 1, BRS[5]); };
  const post = (st) => { const x = Math.round(st.tip); for (let y = st.y - 30; y < st.y; y++) { img.px(x, y, I[y % 9 === 0 ? 5 : 4]); img.px(x + 1, y, I[2]); } img.rect(x - 1, st.y - 32, 4, 2, BRS[4]); img.px(x, st.y - 32, BRS[6]); };
  const back = steps.filter((s) => s.s <= 0), front = steps.filter((s) => s.s > 0);
  for (const st of back) { if (st.k % 2 === 0) post(st); tread(st); }
  // the cast-iron newel: a fluted column with a collar at every tread and a capital under the landing
  for (let y = 18; y < y0 + 6; y++) for (let i = 0; i < 10; i++) { let t = 3 + (i < 2 ? -1 : i < 4 ? 0 : i < 6 ? 1 : i < 8 ? 2 : 0); if (i === 9) t = 1; if ((i === 3 || i === 7) && y % 2) t -= 1; img.px(cx - 5 + i, y, I[Math.max(0, Math.min(5, t))]); }
  for (const st of steps) { img.rect(cx - 7, st.y - 3, 14, 3, BRS[3]); img.hline(cx - 7, cx + 6, st.y - 3, BRS[6]); img.hline(cx - 7, cx + 6, st.y - 1, BRS[2]); }
  for (const st of front) { if (st.k % 2 === 0) post(st); tread(st); }
  // the oak handrail follows the tips of the balusters
  for (let yy = y0 - (n - 1) * rise; yy <= y0 + 1; yy += 0.5) { const th = (y0 - yy) / rise * 0.95, x = Math.round(cx + Math.cos(th) * (R - 2)), y = Math.round(yy - 33); img.px(x, y, OAK[5]); img.px(x, y + 1, OAK[3]); img.px(x, y + 2, OAK[1]); }
  // the gallery floor at the top: an iron-edged slab to the right with a post-and-rail balustrade, a stone drum plinth at the foot
  const gy = y0 - n * rise + 2; block(img, cx, gy, 56, 8, I, 3, { hi: 2 }); img.hline(cx, cx + 55, gy, I[5]); for (const x of [cx + 52]) { block(img, x - 1, gy - 30, 5, 30, OAK, 4); img.rect(x - 2, gy - 32, 7, 3, BRS[4]); } for (let x = cx + 12; x < cx + 52; x += 10) img.vline(x, gy - 22, gy - 1, I[4]); img.hline(cx + 12, cx + 52, gy - 26, OAK[5]); img.hline(cx + 12, cx + 52, gy - 25, OAK[3]); img.hline(cx + 12, cx + 52, gy - 24, OAK[1]);
  for (let y = 196; y < 216; y++) for (let x = 10; x < 106; x++) { const e = Math.min(1, (y - 196) / 4); if (y < 200 && (x < 18 || x > 98)) continue; img.px(x, y, E.stone[y === 196 ? 5 : x > 90 ? 3 : 2 + (hash(x >> 3, y >> 2, 3) > 0.7 ? 1 : 0)]); }
  img.hline(10, 105, 196, E.stone[6]); for (let x = 20; x < 100; x += 18) img.vline(x, 200, 215, E.stone[1]); img.hline(10, 105, 205, E.stone[1]);
  return { img: done(img) }; }

function scriptoriumDesk() { const W = 164, H = 118, img = new Img(W, H), sh = new Shape(W, H);
  // two pedestals of drawers, a kneehole between, a thick top, a stepped back-shelf of colours and a footrail
  sh.rect(4, 82, 156, 7, 1); sh.rect(8, 89, 50, 29, 2); sh.rect(106, 89, 50, 29, 2); sh.rect(58, 89, 48, 5, 3); sh.rect(8, 114, 150, 4, 3); sh.rect(60, 106, 44, 3, 4);
  render(img, sh, { 1: bx(OAK, 4), 2: bx(OAK, 3, { hi: 1 }), 3: bx(OAK, 3), 4: bx(OAK, 4) });
  img.hline(4, 159, 82, OAK[5]); img.hline(5, 158, 88, OAK[1]);
  for (const x0 of [10, 108]) for (let k = 0; k < 3; k++) { const y = 91 + k * 9; img.rect(x0, y, 46, 8, OAK[4]); img.hline(x0, x0 + 45, y, OAK[5]); img.hline(x0, x0 + 45, y + 7, OAK[1]); img.rect(x0 + 18, y + 3, 10, 3, BRS[4]); img.hline(x0 + 18, x0 + 27, y + 3, BRS[6]); img.px(x0 + 22, y + 4, OAK[0]); }
  img.rect(60, 95, 44, 10, E.deep[0]); for (let k = 0; k < 4; k++) img.hline(62 + k * 10, 66 + k * 10, 100, E.deep[1]);
  // the illuminated manuscript on its tilted rest: a gold-and-blue initial, columns of script, a painted border
  for (let i = 0; i < 40; i++) { const yy = 78 - Math.round(i * 0.16); for (let j = 0; j < 4; j++) img.px(14 + i, yy + j, j === 0 ? E.wax[2] : E.wax[1]); }
  for (let j = 0; j < 12; j++) for (let i = 0; i < 40; i++) img.px(14 + i, 66 + j - Math.round(i * 0.16) + 4, 0);
  const page = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j - Math.round(i * 0.05), j === 0 ? E.wax[2] : i === w - 1 ? E.wax[0] : E.wax[1]); };
  page(12, 62, 22, 18); page(35, 62, 22, 18); img.vline(34, 62, 79, E.earth[1]);
  img.rect(15, 65, 7, 7, E.sky[4]); img.rect(16, 66, 5, 5, E.gold[2]); img.rect(17, 67, 3, 3, E.sky[3]); img.hline(15, 21, 65, E.gold[3]); for (let y = 66; y < 78; y += 2) { img.hline(24, 31, y, E.earth[3]); img.hline(38, 53, y, E.earth[3]); }
  img.hline(14, 31, 77, E.carpet[3]); img.hline(38, 54, 63, E.gold[2]); img.vline(14, 63, 78, E.grass[3]); img.vline(55, 63, 78, E.grass[3]);
  block(img, 8, 79, 52, 3, OAK, 4);
  // the colour shelf: a stepped stand of eight pigment pots, each a clay jar with its own colour in the mouth, and ink horns in a block
  block(img, 66, 70, 90, 12, OAK, 3, { hi: 1 }); block(img, 76, 60, 74, 10, OAK, 4, { hi: 1 }); img.hline(66, 155, 70, OAK[5]);
  const cols = [E.carpet[3], E.sky[4], E.grass[3], E.gold[2], E.hall[4], E.earth[4], E.verdigris[2], E.carpet[1], E.sky[2], E.gold[1]];
  for (let k = 0; k < 10; k++) { const x = 70 + k * 8, y = k < 2 ? 70 : 60; const yy = (k < 2) ? 62 : 52; if (k < 2) { } }
  for (let k = 0; k < 6; k++) { const x = 70 + k * 14, y = 70; for (let j = 0; j < 8; j++) for (let i = 0; i < 9; i++) { const hw = j < 2 ? 3.2 : 4.4 - (j > 5 ? 0.6 : 0); if (Math.abs(i - 4) <= hw) img.px(x + i, y - 8 + j, idx(E.earth, 4 + (i > 5 ? 1 : 0) - (i < 3 ? 1 : 0))); } img.hline(x + 2, x + 6, y - 8, cols[k]); img.hline(x + 3, x + 5, y - 9, cols[k]); img.px(x + 5, y - 7, E.wax[2]); }
  for (let k = 0; k < 5; k++) { const x = 80 + k * 14, y = 60; for (let j = 0; j < 7; j++) for (let i = 0; i < 8; i++) { const hw = j < 2 ? 2.6 : 3.8; if (Math.abs(i - 3.5) <= hw) img.px(x + i, y - 7 + j, idx(E.earth, 3 + (i > 5 ? 1 : 0) - (i < 2 ? 1 : 0))); } img.hline(x + 2, x + 5, y - 7, cols[k + 4]); img.px(x + 5, y - 6, E.wax[1]); }
  // the quill jar, a ruler lying along the top, and two candlesticks with their tall candles
  for (let j = 0; j < 10; j++) for (let i = 0; i < 9; i++) img.px(60 + i, 72 + j, idx(E.verdigris, 1 + (i > 5 ? 1 : 0))); img.hline(60, 68, 72, E.verdigris[2]); for (let k = 0; k < 4; k++) { rod(img, 62 + k * 2, 72, 60 + k * 3, 58 - (k % 2) * 3, E.wax, 1, 1); img.px(59 + k * 3, 57 - (k % 2) * 3, E.wax[2]); }
  img.hline(66, 150, 71, 0); const w1 = candleIn(img, 16, 58, 10), w2 = candleIn(img, 149, 58, 10); img.hline(13, 20, 58, BRS[5]); img.hline(146, 153, 58, BRS[5]);
  for (const x of [14, 147]) { img.rect(x + 1, 59, 2, 18, BRS[4]); img.vline(x + 2, 59, 76, BRS[6]); }
  return { img: done(img), flames: [[w1[0], w1[1]], [w2[0], w2[1]]] }; }
export const ITEMS = [
  { k: 'map_table_rack', title: 'Map table with a draped chart, weights and dividers, and a rolled-map rack', at: 'floor', paint: mapTableRack },
  { k: 'printing_press', title: 'Oak hand printing press with screw, platen, bed and bar', at: 'floor', paint: printingPress },
  { k: 'spiral_stair', title: 'Cast-iron spiral stair to a gallery, oak handrail', at: 'floor', paint: spiralStair },
  { k: 'scriptorium_desk', title: 'Scribe desk with an illuminated page, pigment pots and candles', at: 'floor', paint: scriptoriumDesk },
];
