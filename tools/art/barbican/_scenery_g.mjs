// Barbican scenery G (front layer 71..80, each at most 40 px: drawn over him): low yard litter and cover.
//  sandbags_low 54x24 | rope_heap 46x12 | chain_spill 56x14 | straw_heap 48x18 | cinder_mound 52x16 | loose_staves 46x20 | bucket_mop 32x38 | spare_wheel 36x36 | shot_pile 30x30 | broken_crate 38x26
import { mk, item, box, cylV, cylH, bar, planksH, sack, wheel, rod, H, idx, cylTone, ST, DP, I, WD, BK, EA, WX } from './_scenery_kit.mjs';

const sandbagsLow = () => mk(54, 24, (img) => { for (const x of [14, 40]) sack(img, x, 24, 26, 12, EA, 2, x); sack(img, 8, 12, 14, 12, EA, 3, 3); sack(img, 27, 12, 26, 12, EA, 3, 4); sack(img, 46, 12, 14, 12, EA, 2, 5); });

const ropeHeap = () => mk(46, 12, (img) => {
  for (let x = 2; x < 36; x++) { const h = 3 + Math.round(Math.sin((x - 2) / 33 * Math.PI) * 5); for (let j = 0; j < h; j++) img.px(x, 11 - j, idx(WD, 2 + (j === h - 1 ? 1 : 0) + (((x + j * 2) >> 1) % 2 ? 0 : -1))); }
  for (let x = 36; x < 46; x++) { const y = 9 + Math.round((x - 36) / 4); for (let j = 0; j < 2; j++) img.px(x, Math.min(11, y) - j, idx(WD, 3 - j + ((x >> 1) % 2 ? 0 : -1))); } });

const chainSpill = () => mk(56, 14, (img) => {
  const link = (x, y, flat) => { if (flat) { for (let i = 0; i < 4; i++) { img.px(x + i, y, I[i > 1 ? 5 : 4]); img.px(x + i, y + 2, I[i > 1 ? 3 : 2]); } img.px(x, y + 1, I[3]); img.px(x + 3, y + 1, I[3]); } else { for (let j = 0; j < 4; j++) { img.px(x, y + j, I[3]); img.px(x + 1, y + j, I[j === 0 ? 5 : 4]); } } };
  for (let k = 0; k < 13; k++) { const x = 2 + k * 4, bump = Math.round(Math.sin(k / 12 * Math.PI) * 4); link(x, 10 - bump, k % 2 === 0); if (k % 2 && k < 11) link(x - 1, 11 - bump + 0, true); } });

const strawHeap = () => mk(48, 18, (img) => {
  for (let x = 0; x < 48; x++) { const t = Math.sin(x / 47 * Math.PI), h = Math.max(2, Math.round(4 + 13 * Math.pow(t, 0.8))); for (let j = 0; j < h; j++) { const g = H(x >> 2, j >> 1, 8); img.px(x, 17 - j, idx(WD, 3 + (j > h - 3 ? 2 : g > 0.7 ? 1 : g < 0.2 ? -1 : 0) - (j < 2 ? 1 : 0))); } }
  for (const [x, y, l] of [[8, 9, 6], [28, 7, 7], [18, 4, 5], [36, 11, 6]]) for (let i = 0; i < l; i++) img.px(x + i, y - (i >> 2), WD[5]); });

const cinderMound = () => mk(52, 16, (img) => {
  for (let x = 0; x < 52; x++) { const t = Math.sin(x / 51 * Math.PI), h = Math.max(2, Math.round(3 + 10 * Math.pow(t, 1.1) * (0.8 + 0.2 * H(x >> 3, 1, 2)))); for (let j = 0; j < h; j++) { const g = H(x >> 1, j >> 1, 5); img.px(x, 15 - j, idx(EA, 2 + (j > h - 3 ? 1 : 0) + (g > 0.8 ? 1 : g < 0.15 ? -1 : 0))); } }
  for (const [x, y, w] of [[10, 12, 4], [24, 8, 5], [36, 11, 4]]) { box(img, x, y, w, 3, ST, 2, { hi: 1 }); } });

const looseStaves = () => mk(46, 20, (img) => {
  rod(img, 3, 17, 30, 14, WD, 3, 3); rod(img, 8, 12, 38, 16, WD, 4, 3); rod(img, 14, 19, 42, 18, WD, 2, 3);
  rod(img, 26, 17, 34, 3, WD, 3, 3); rod(img, 33, 17, 40, 6, WD, 4, 3); // two staves propped on the others
  for (let a = 0; a < 18; a++) { const t = a / 18 * Math.PI * 2; img.px(Math.round(10 + Math.cos(t) * 6), Math.round(10 + Math.sin(t) * 3), I[Math.cos(t) > 0.3 ? 4 : 2]); } });

const bucketMop = () => mk(32, 38, (img) => {
  for (let j = 0; j < 13; j++) { const hw = 7 + Math.round(j / 5); for (let i = -hw; i < hw; i++) { const u = (i + hw + 0.5) / (2 * hw); img.px(14 + i, 25 + j, idx(WD, 3 + (u < 0.1 ? -2 : u < 0.26 ? -1 : u < 0.56 ? 0 : u < 0.8 ? 1 : 2) + (j === 0 ? 1 : 0) - (j === 12 ? 1 : 0))); } }
  for (const j of [27, 35]) for (let i = -8; i < 8; i++) img.px(14 + i, j, I[i > 3 ? 4 : 2]);
  rod(img, 20, 24, 28, 2, WD, 3, 2); for (let k = 0; k < 8; k++) for (let i = 0; i < 4; i++) img.px(14 + i + (k % 2), 20 + k, BK[2 + ((i + k) % 3 === 0 ? 1 : 0)]); // a mop head in the bucket, handle propped on the rim
  for (let i = 12; i < 20; i++) img.px(i, 24, WD[5]); });

const spareWheel = () => mk(36, 36, (img) => { wheel(img, 18, 18, 17, { rt: 3, n: 8, tyre: true, b: 3, hub: 4 }); box(img, 14, 33, 8, 3, ST, 2); });

const shotPile = () => mk(30, 30, (img) => {
  box(img, 0, 26, 30, 4, WD, 3, { hi: 2 }); const ball = (cx, cy) => { for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > 3.6) continue; const l = x * 0.6 - y * 0.8; img.px(cx + x, cy + y, I[Math.max(0, Math.min(4, Math.round(2 + (l > 1.6 ? 2 : l > 0 ? 1 : l < -2 ? -1 : 0))))]); } };
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4 - r; k++) ball(Math.round(5 + k * 7 + r * 3.5), 22 - r * 6); });

const brokenCrate = () => mk(38, 26, (img) => {
  box(img, 1, 14, 6, 12, WD, 3); box(img, 31, 14, 6, 12, WD, 3); planksH(img, 7, 20, 24, 6, { bh: 6, b: 3, seed: 3 });
  rod(img, 6, 17, 19, 3, WD, 3, 3); rod(img, 13, 20, 29, 6, WD, 4, 3); rod(img, 30, 15, 34, 4, WD, 2, 3); img.px(4, 16, WD[0]); img.px(34, 17, WD[0]); for (const [x, y] of [[8, 22], [27, 23]]) { img.px(x, y, I[4]); img.px(x + 1, y, I[3]); } });

export const ITEMS = [
  item('sandbags_low', 'Low sandbag cover: a course of two and a course of three burlap-and-earth bags', 'floor', sandbagsLow, 'front'),
  item('rope_heap', 'Heap of tarred rope with one end trailing on the flags', 'floor', ropeHeap, 'front'),
  item('chain_spill', 'A length of heavy chain spilled in a low arch on the flags', 'floor', chainSpill, 'front'),
  item('straw_heap', 'Heap of loose stable straw with stray stalks', 'floor', strawHeap, 'front'),
  item('cinder_mound', 'Mound of raked yard cinders with a few kerb chips in it', 'floor', cinderMound, 'front'),
  item('loose_staves', 'Fallen barrel staves, two propped on the rest, with a loose iron hoop', 'floor', looseStaves, 'front'),
  item('bucket_mop', 'Stave bucket with a mop standing in it, handle on the rim', 'floor', bucketMop, 'front'),
  item('spare_wheel', 'Spare cart wheel stood on its rim: iron tyre, ten spokes, an iron hub, a chock beneath', 'floor', spareWheel, 'front'),
  item('shot_pile', 'Pyramid of ten iron round shot on a plank tray', 'floor', shotPile, 'front'),
  item('broken_crate', 'Smashed crate: two corner posts standing, slats sprung off and a short plank base', 'floor', brokenCrate, 'front'),
];
