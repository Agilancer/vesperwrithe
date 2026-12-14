// Gallowswood scenery G (front layer 71..80, at most 40 px tall, drawn over the hero): ground cover to walk through.
//  fern_tips 50x32 | grass_blades 60x36 | bramble_sprig 46x30 | reed_stems 38x40 | mist_wisp 92x22
//  leaf_drift 62x14 | root_hump 58x22 | twig_tangle 48x22 | stone_scatter 52x14 | nettle_clump 36x32
import { Img, idx, H, E, LF, GR, BK, WD, EA, ST, WX, I, FL, HL, WA, GL, MS, CL, lump, foot, logH, limb, rope, blades, frond, clump, rock, mossCrown, rod, blade, done, mk, cylTone } from './_scenery_kit.mjs';

// front-layer pieces are the darkest of their kind: they sit in front of the hero in shadow, with a moon rim on top
function fernTips() { return { img: mk(50, 32, (img) => {
  for (const [x, h, l, b] of [[10, 22, -14, 2], [18, 30, -6, 2], [28, 26, 8, 2], [38, 20, 14, 2], [24, 14, 0, 3], [6, 12, -10, 2], [44, 12, 8, 2]]) frond(img, x, 31, h, l, { b, ll: 6, step: 2, droop: 0.4 }); }), layer: 'front' }; }

function grassBlades() { return { img: mk(60, 36, (img) => {
  blades(img, 30, 36, 20, 34, 56, { b: 2, seed: 4, fan: 12 }); blades(img, 30, 36, 12, 20, 50, { b: 3, seed: 9, fan: 8 }); }), layer: 'front' }; }

function bramblesprig() { return { img: mk(46, 30, (img) => {
  const cane = (x0, y0, cx, cy, x1, y1, w) => { for (let i = 0; i <= 40; i++) { const t = i / 40, x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1; for (let k = 0; k < w; k++) img.px(Math.round(x), Math.round(y) + k, EA[k === 0 ? 4 : 2]); if (i % 7 === 5) { img.px(Math.round(x) + 1, Math.round(y) - 1, EA[5]); img.px(Math.round(x) + 2, Math.round(y) - 2, EA[5]); } } };
  cane(2, 29, 12, 2, 42, 14, 2); cane(14, 29, 24, 16, 32, 26, 1);
  for (const [x, y, b] of [[8, 14, 2], [16, 8, 3], [24, 6, 2], [33, 8, 3], [40, 13, 2], [24, 17, 2], [30, 24, 2]]) { clump(img, x, y, 4, 2.5, GR, b, x + y); img.px(x + 1, y - 2, GR[4]); } }), layer: 'front' }; }

function reedStems() { return { img: mk(38, 40, (img) => {
  for (let k = 0; k < 11; k++) { const x = 3 + k * 3 + ((k * 7) % 3), len = 24 + ((k * 11) % 17), lean = ((k % 5) - 2) * 2; for (let j = 0; j < len; j++) { const xo = Math.round(lean * (j / len) ** 2); img.px(x + xo, 39 - j, GR[j > len - 6 ? 2 : 1 + (k % 2) + 1]); if (k % 3 === 0) img.px(x + xo + 1, 39 - j, GR[4]); } if (k % 4 === 1) for (let j = 0; j < 7; j++) img.px(x + lean, 39 - len + j, EA[j < 5 ? 2 : 3]); } }), layer: 'front' }; }

function mistWisp() { return { img: mk(72, 22, (img) => {
  // ground fog: a flat-footed bank with a billowed top, pale cold greys; haze dither on the upper edge only
  for (let x = 0; x < 72; x++) { const e = Math.min(x, 71 - x) / 14, env = Math.min(1, e), top = 21 - Math.round(env * (6 + 2.5 * (1 + Math.sin(x / 8 + 1)) + 1.2 * Math.sin(x / 3.1))) - 1;
    for (let y = Math.max(0, top); y < 22; y++) { const d = y - top; let c; if (d < 3) { if ((x + y + (d < 1 ? 1 : 0)) % 2) continue; c = MS[2]; } else if (d < 5) c = ((x >> 1) + y) % 2 ? MS[2] : CL[3]; else if (d < 8) c = (x >> 3) % 2 ? CL[4] : CL[3]; else c = y > 18 ? MS[2] : CL[4]; if (y > 19 && (x >> 2) % 3 === 0) c = CL[3]; img.px(x, y, c); } } }, true), layer: 'front' }; }

function leafDrift() { return { img: mk(62, 14, (img) => {
  lump(img, [[0, 13], [4, 9], [12, 5], [22, 3], [34, 4], [46, 6], [56, 9], [61, 13]], EA, 3, { band: 2, hi: 1, tone: (x, y) => (H(x >> 1, y >> 1, 4) > 0.7 ? 1 : H(x >> 1, y >> 1, 5) > 0.82 ? -1 : 0) });
  for (const [x, y, c] of [[10, 8, WD[3]], [20, 5, WD[2]], [30, 6, WD[4]], [42, 8, WD[3]], [50, 10, WD[2]], [26, 10, GR[2]], [15, 11, WD[3]]]) { img.px(x, y, c); img.px(x + 1, y, c); img.px(x + 1, y + 1, c); img.px(x + 2, y + 1, EA[2]); } }), layer: 'front' }; }

function rootHump() { return { img: mk(58, 24, (img) => {
  let px = 0, py = 23; for (let i = 1; i <= 8; i++) { const t = i / 8, x = 2 + t * 54, y = 22 - Math.sin(t * Math.PI) * 15 - (t < 0.15 ? 0 : 0), w = 9 - Math.sin(t * Math.PI) * 1.5; limb(img, px, py, x, y, 8.5, w, BK, 3); px = x; py = y; }
  for (let x = 4; x < 54; x++) { let y = 0; while (y < 24 && !img.a(x, y)) y++; if (y < 24 && H(x >> 1, 4, 3) > 0.45) { img.px(x, y, GR[4]); img.px(x, y + 1, GR[3]); if (H(x >> 2, 6, 3) > 0.5) img.px(x, y + 2, GR[2]); } }
  foot(img, 0, 58, 24, 5, 2); }), layer: 'front' }; }

function twigTangle() { return { img: mk(48, 22, (img) => {
  for (const [x0, y0, x1, y1, w] of [[2, 21, 24, 6, 2], [8, 21, 40, 12, 2], [20, 20, 46, 3, 2], [30, 21, 12, 9, 1], [4, 14, 30, 19, 1], [34, 20, 24, 2, 1]]) limb(img, x0, y0, x1, y1, w, w, BK, 3);
  for (const [x, y] of [[14, 12], [28, 10], [38, 8]]) { clump(img, x, y, 3, 2, EA, 3, x); }
  rod(img, 24, 6, 30, 1, BK, 3, 1); foot(img, 0, 48, 22, 4, 1); }), layer: 'front' }; }

function stoneScatter() { return { img: mk(52, 14, (img) => {
  for (const [cx, w, h, s] of [[6, 11, 8, 1], [17, 8, 5, 2], [28, 13, 10, 3], [40, 8, 6, 4], [47, 7, 4, 5]]) rock(img, cx, 14, w, h, s, { b: 2 + (s % 2), moss: 0.2, n: 5 }); foot(img, 0, 52, 14, 5, 1); }), layer: 'front' }; }

function nettleClump() { return { img: mk(36, 32, (img) => {
  for (const [x, h, l] of [[10, 22, -6], [18, 30, 1], [26, 24, 7], [14, 14, -9], [24, 12, 9]]) { for (let j = 0; j < h; j++) { const xo = Math.round(l * (j / h) ** 2); img.px(x + xo, 31 - j, GR[2]); if (j > 5 && j % 5 === 0) { const s = (j / 5) % 2 ? 1 : -1; for (let k = 1; k <= 4; k++) { img.px(x + xo + s * k, 31 - j - (k > 2 ? 1 : 0) + (k === 4 ? 1 : 0), GR[s > 0 ? 3 : 2]); if (k > 1 && k < 4) img.px(x + xo + s * k, 31 - j + 1, GR[s > 0 ? 4 : 1]); } } } }
  foot(img, 4, 32, 32, 6); }), layer: 'front' }; }

const front = (f) => () => f().img;
export const ITEMS = [
  { k: 'fern_tips', title: 'Dark fern fronds in the foreground, tips arching across', at: 'floor', layer: 'front', paint: front(fernTips) },
  { k: 'grass_blades', title: 'Tufts of long dark grass blades in the foreground', at: 'floor', layer: 'front', paint: front(grassBlades) },
  { k: 'bramble_sprig', title: 'Sprig of bramble cane with leaves and hooked thorns crossing low', at: 'floor', layer: 'front', paint: front(bramblesprig) },
  { k: 'reed_stems', title: 'Thin reed stems, some with dead brown heads, drawn in front', at: 'floor', layer: 'front', paint: front(reedStems) },
  { k: 'mist_wisp', title: 'Bank of ground fog, hazed at its edges, drifting across the floor', at: 'floor', layer: 'front', paint: front(mistWisp) },
  { k: 'leaf_drift', title: 'Drift of fallen oak leaves heaped against the path', at: 'floor', layer: 'front', paint: front(leafDrift) },
  { k: 'root_hump', title: 'Mossy tree root arching out of the ground and back in', at: 'floor', layer: 'front', paint: front(rootHump) },
  { k: 'twig_tangle', title: 'Tangle of fallen twigs and dead leaves', at: 'floor', layer: 'front', paint: front(twigTangle) },
  { k: 'stone_scatter', title: 'Scatter of five small stones in the earth', at: 'floor', layer: 'front', paint: front(stoneScatter) },
  { k: 'nettle_clump', title: 'Clump of nettles: toothed paired leaves up thin stalks', at: 'floor', layer: 'front', paint: front(nettleClump) },
];
