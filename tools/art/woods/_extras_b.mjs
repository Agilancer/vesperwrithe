// floor decals, second half (roster in _extras_a.mjs): fern_fronds | root_crawl | claw_gashes | ash_ring | silt_streak | reed_litter
import { D, Img, ST, GR, LF, WD, BK, EA, WX, SK, CL, AS, CH, hash, blob, hl, vl, rc, over, lineC, leafBit } from './_extras_kit.mjs';

// a frond lying along an arc: spine from (x0,y0) up and over to (x1,y1); leaflets in slanted pairs, shorter to the tip
const frond = (img, x0, y0, x1, y1, bow, leafL) => {
  const n = 26, pts = []; for (let i = 0; i <= n; i++) { const t = i / n; pts.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * bow]); }
  pts.forEach(([x, y], i) => { if (i < 2) return; const t = i / n, L = Math.max(1, Math.round(leafL * Math.sin(Math.min(1, (1 - t) * 1.2 + 0.1) * Math.PI * 0.5) * (t < 0.12 ? 0.5 : 1)));
    if (i % 2 === 0) { for (let k = 1; k <= L; k++) { img.px(Math.round(x + k * 0.5), Math.round(y - k * 0.8), k === L ? GR[4] : GR[3]); img.px(Math.round(x - k * 0.5), Math.round(y + k * 0.8), GR[2]); } } });
  pts.forEach(([x, y]) => img.px(Math.round(x), Math.round(y), LF[3])); };
const ferns = (img) => { frond(img, 2, 13, 17, 12, 8, 4); frond(img, 12, 13, 31, 11, 9, 4); frond(img, 8, 13, 24, 13, 5, 3); hl(img, 7, 13, 20, LF[3]); hl(img, 6, 13, 3, EA[1]); };
const rootCrawl = (img) => {
  const cy = (x) => 4.5 + 1.6 * Math.sin(x * 0.16 + 0.5) - (x > 36 ? (x - 36) * 0.3 : 0), th = (x) => (x < 4 ? 2 + x * 0.25 : x > 40 ? Math.max(2, 5 - (x - 40) * 0.5) : 5);
  for (let x = 0; x < 46; x++) { const c = cy(x), t = th(x), y0 = Math.round(c - t / 2); for (let j = 0; j < Math.round(t); j++) { const v = j / Math.round(t); img.px(x, y0 + j, v < 0.25 ? BK[4] : v < 0.55 ? BK[3] : v < 0.8 ? BK[2] : BK[1]); } if (x % 7 === 3) img.px(x, y0 + 1, BK[2]); }
  for (let x = 2; x < 44; x++) over(img, x, Math.round(cy(x) + th(x) / 2), EA[1]);
  lineC(img, 17, 5, 20, 8, BK[2]); lineC(img, 20, 8, 25, 8, BK[2]); lineC(img, 30, 4, 33, 1, BK[3]); lineC(img, 33, 1, 37, 1, BK[3]);
  hl(img, 3, 3, 3, EA[4]); hl(img, 14, 2, 3, EA[4]); for (const x of [0, 45]) vl(img, x, 4, 4, EA[3]); hl(img, 36, 7, 7, EA[3]); hl(img, 7, 8, 5, EA[3]); };
const claws = (img) => {
  for (const [x0, y0, dy] of [[2, 0, 0], [3, 3, 0], [4, 6, 0]]) for (let i = 0; i < 20; i++) { const x = x0 + i, y = y0 + Math.round(1.6 * Math.sin(i * 0.17)) + Math.round(i * 0.05), w = i < 3 || i > 16 ? 0 : 1; img.px(x, y, EA[0]); if (w) img.px(x, y + 1, EA[1]); img.px(x, y - 1, EA[4]); }
  blob(img, 24, 5.5, 4, 3, 11, (x, y, d, u, v) => img.px(x, y, v < -0.2 ? EA[5] : EA[4]), 0.25); hl(img, 21, 8, 7, EA[2]); hl(img, 22, 4, 3, EA[5]); };
const ashRing = (img) => {
  blob(img, 17, 5, 13, 2.8, 3, (x, y, d, u, v) => img.px(x, y, d > 0.7 ? AS[2] : v < -0.2 ? AS[3] : AS[2]), 0.3);
  hl(img, 11, 4, 5, AS[4]); hl(img, 19, 5, 4, AS[3]); hl(img, 13, 6, 3, AS[1]);
  rc(img, 13, 3, 6, 2, CH[2]); hl(img, 13, 3, 6, CH[4]); rc(img, 21, 5, 4, 2, CH[1]); hl(img, 21, 5, 4, CH[3]);
  for (const [x, w, y] of [[1, 5, 4], [6, 4, 6], [24, 5, 6], [28, 5, 3], [10, 5, 7], [18, 5, 7]]) { for (let j = 0; j < 2; j++) hl(img, x + (j ? 0 : 1), y + j, w - (j ? 0 : 2), ST[j ? 2 : 4]); hl(img, x + 1, y, w - 2, ST[5]); } };
const silt = (img) => {
  for (let x = 0; x < 40; x++) { const t = 1 + Math.round(1.2 * Math.sin(x * 0.2)) + (x < 3 || x > 36 ? 2 : 0); for (let y = t; y < 6; y++) img.px(x, y, y === t ? EA[5] : y < t + 2 ? EA[4] : y > 4 ? EA[2] : EA[3]); }
  for (const [x, y, w] of [[5, 3, 9], [18, 4, 8], [28, 3, 7]]) { hl(img, x, y, w, EA[2]); hl(img, x + 2, y - 1, w - 4, EA[5]); }
  hl(img, 22, 2, 6, SK[3]); hl(img, 23, 1, 3, CL[3]); for (const x of [9, 31]) { hl(img, x, 5, 4, ST[3]); } };
const reeds = (img) => {
  const r = (x0, y0, x1, y1, c) => { lineC(img, x0, y0 + 1, x1, y1 + 1, EA[1]); lineC(img, x0, y0, x1, y1, c); };
  r(1, 4, 14, 2, WD[3]); r(4, 6, 17, 5, WD[2]); r(11, 2, 26, 4, WD[3]); r(16, 6, 34, 5, WD[2]); r(22, 1, 36, 3, WD[2]); r(2, 1, 10, 1, WD[2]);
  for (const x of [6, 13, 21, 29]) { img.px(x, 3, WD[4]); img.px(x + 1, 6, WD[4]); }  };
export const ITEMS_B = [
  D('fern_fronds', 'Bracken fronds lying over the path edge', 'floor', 34, 14, ferns),
  D('root_crawl', 'A root creeping across the path and diving into earth', 'floor', 46, 9, rootCrawl),
  D('claw_gashes', 'Three claw gashes torn in the earth', 'floor', 28, 9, claws),
  D('ash_ring', 'Cold ash and charred stubs inside a ring of stones', 'floor', 34, 9, ashRing),
  D('silt_streak', 'Wet river-silt streak drying on the bank', 'floor', 40, 8, (img) => { const s = new Img(40, 6); silt(s); img.blit(s, 0, 2); }),
  D('reed_litter', 'Dead reed stalks lying where the flood left them', 'floor', 38, 8, (img) => { const s = new Img(38, 7); reeds(s); img.blit(s, 0, 1); }),
];
