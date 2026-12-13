import { Img, M, BZ, IR, WD, WX, E, idx, hash, dimBronze, outline } from '../cloister/_extras_kit.mjs';
const EA = E.earth, GLS = E.glass, GLR = E.glassR, GD = E.gold;
const L = (k, title, at, fn) => ({ k, title, at, layer: 'back', paint: fn });
const rectB = (img, x, y, w, h, b = 4) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, BZ[Math.max(0, Math.min(6, b + (j === 0 ? 2 : i === w - 1 ? 1 : 0) - (j === h - 1 ? 1 : i === 0 ? 1 : 0)))]); };
const candle = (img, x, yb, h) => { for (let j = 0; j < h; j++) { img.px(x, yb - 1 - j, WX[1]); img.px(x + 1, yb - 1 - j, WX[2]); } img.px(x + 1, yb - h - 1, IR[1]); return [x + 1, yb - h - 1]; };
const cup = (img, x, y) => { for (let i = 0; i < 6; i++) img.px(x + i, y, BZ[i > 3 ? 6 : 4]); for (let i = 1; i < 5; i++) img.px(x + i, y + 1, BZ[i > 3 ? 5 : 3]); img.px(x + 2, y + 2, BZ[3]); img.px(x + 3, y + 2, BZ[4]); };
const fin = (img) => outline(dimBronze(img), BZ[0], {});

function torch() { const img = new Img(22, 44);
  rectB(img, 0, 22, 4, 18, 4); for (const y of [24, 30, 37]) img.px(1, y, BZ[6]);
  for (let i = 4; i < 12; i++) { img.px(i, 31, BZ[5]); img.px(i, 32, BZ[4]); img.px(i, 33, BZ[2]); }
  for (let k = 0; k < 8; k++) { img.px(4 + k, 38 - k, BZ[3]); img.px(5 + k, 38 - k, BZ[4]); }
  for (let i = 8; i < 15; i++) { img.px(i, 28, IR[i > 11 ? 5 : 3]); img.px(i, 29, IR[i > 11 ? 4 : 2]); img.px(i, 30, IR[1]); }
  for (let j = 0; j < 26; j++) { const x = 11 + Math.floor((26 - j) / 13); for (let i = 0; i < 3; i++) img.px(x + i, 15 + j, WD[i === 0 ? 1 : i === 1 ? 2 : 3]); }
  const hx = 12.5, hy = 8.5; for (let y = 0; y < 17; y++) for (let x = 6; x < 21; x++) { const u = (x + 0.5 - hx) / 5.2, v = (y + 0.5 - hy) / 8.3; if (u * u * (1 + 0.22 * v) + v * v > 1) continue; const band = (y + (x > 12 ? 0 : 1)) % 4 === 0; img.px(x, y, band ? WD[2 + (u > 0.3 ? 1 : 0)] : EA[Math.max(0, 1 + (u > 0.3 ? 1 : 0) - (u < -0.5 ? 1 : 0))]); }
  for (const [x, y] of [[16, 3], [16, 4], [15, 6], [16, 9]]) img.px(x, y, IR[4]); img.px(10, 14, EA[1]); img.px(10, 15, EA[1]);
  return { img: fin(img), flames: [[12, 2]] }; }
// a standing candelabrum: tripod foot, turned stem, three arms ending in cups with candles
function candelabrum() { const img = new Img(36, 82);
  for (let k = 0; k < 12; k++) { img.px(18 - k, 70 + k, BZ[3]); img.px(19 - k, 70 + k, BZ[4]); img.px(18 + k, 70 + k, BZ[4]); img.px(19 + k, 70 + k, BZ[5]); } rectB(img, 15, 68, 6, 12, 4);
  for (let j = 0; j < 62; j++) { const w = [0, 1, 4, 5, 6, 7].includes(j % 16) || j < 3 ? 4 : 2; for (let i = 0; i < w; i++) img.px(18 - (w >> 1) + i, 66 - j + 4, BZ[i === 0 ? 2 : i === w - 1 ? 5 : 4]); }
  for (const j of [16, 34, 50]) { for (let i = 0; i < 8; i++) img.px(14 + i, 70 - j, BZ[i > 4 ? 6 : 3]); img.px(14, 71 - j, BZ[2]); }
  for (let i = 0; i < 14; i++) { const x = 4 + i, y = 12 + Math.round(Math.pow((14 - i) / 14, 2) * 8); img.px(x, y, BZ[4]); img.px(x, y + 1, BZ[2]); img.px(36 - 5 - i, y, BZ[5]); img.px(36 - 5 - i, y + 1, BZ[3]); }
  const fl = []; for (const x of [1, 15, 29]) { const y = x === 15 ? 4 : 18; cup(img, x, y + 4 - (x === 15 ? 0 : 0)); const f = candle(img, x + 2, y + 4, x === 15 ? 12 : 9); fl.push(f); }
  for (let j = 0; j < 7; j++) { img.px(17, 10 + j, BZ[4]); img.px(18, 10 + j, BZ[5]); }
  img.px(2, 22, BZ[3]); img.px(2, 23, BZ[3]); img.px(32, 22, BZ[4]);
  return { img: fin(img), flames: fl }; }
// a sanctuary lamp hung on a chain: a red glass cup in a brass cage, one steady flame
function sanctuaryLamp() { const img = new Img(16, 52);
  for (let j = 0; j < 22; j++) { img.px(7 + (j & 1), j, IR[3 + (j & 1)]); if (j % 3 === 2) img.px(8, j, IR[5]); }
  for (let i = 0; i < 10; i++) { img.px(3 + i, 22, BZ[i > 6 ? 6 : 4]); } for (let k = 0; k < 3; k++) { img.px(3 + k, 23 + k, BZ[3]); img.px(12 - k, 23 + k, BZ[5]); img.px(7, 22 - k, BZ[4]); }
  for (let j = 0; j < 12; j++) { const hw = 5 - Math.pow(Math.max(0, (j - 5) / 7), 2) * 2.5; for (let i = -6; i <= 6; i++) { if (Math.abs(i + 0.5) > hw) continue; const post = Math.abs(i + 0.5) > hw - 1.2; img.px(8 + i - 0, 24 + j, post ? BZ[i > 2 ? 6 : 3] : GLR[Math.max(1, Math.min(3, 2 + (i > 1 ? 1 : 0) - (j > 8 ? 1 : 0)))]); } }
  for (let i = 3; i < 13; i++) { img.px(i, 36, BZ[3]); } for (let j = 0; j < 4; j++) img.px(7 + (j & 1), 37 + j, BZ[3 + (j & 1)]);
  for (let j = 0; j < 4; j++) img.px(7, 29 + j, WX[1]), img.px(8, 29 + j, WX[2]);
  return { img: fin(img), flames: [[8, 28]] }; }
// a votive stand: a black iron frame with a tray of little cups, each with a short candle
function votiveStand() { const img = new Img(30, 38);
  for (let k = 0; k < 4; k++) { img.px(5 + k, 30 + k, IR[3]); img.px(24 - k, 30 + k, IR[4]); } for (let j = 0; j < 18; j++) { img.px(5, 18 + j, IR[2]); img.px(24, 18 + j, IR[4]); }
  for (let i = 3; i < 28; i++) { img.px(i, 17, IR[i > 20 ? 5 : 3]); img.px(i, 18, IR[2]); } for (let i = 4; i < 26; i++) img.px(i, 30, IR[2]);
  for (let i = 2; i < 28; i++) img.px(i, 12, IR[i > 20 ? 5 : 3]); img.px(2, 13, IR[1]); img.px(27, 13, IR[2]);
  const fl = []; for (let k = 0; k < 5; k++) { const x = 3 + k * 5; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(x + i, 13 + j, i === 3 ? BZ[5] : BZ[j === 0 ? 5 : 3]); if (k !== 2) { for (let j = 0; j < 3 + (k & 1); j++) { img.px(x + 1, 12 - j, WX[1]); img.px(x + 2, 12 - j, WX[2]); } fl.push([x + 2, 9 - (k & 1) + 0 + (k === 2 ? 1 : 0) + 0]); img.px(x + 2, 12 - (3 + (k & 1)) - 1 + 0, IR[1]); } }
  return { img: fin(img), flames: fl.map(([x, y]) => [x, y + (y > 8 ? 0 : 0)]) }; }
// a wall sconce with a glass chimney: a bracket arm, a cup, a candle inside a tall clear chimney
function sconceGlass() { const img = new Img(18, 36);
  rectB(img, 0, 8, 4, 24, 4); for (const y of [10, 28]) img.px(1, y, BZ[6]);
  for (let i = 4; i < 14; i++) { img.px(i, 24, BZ[5]); img.px(i, 25, BZ[3]); } for (let k = 0; k < 6; k++) { img.px(4 + k, 30 - k, BZ[3]); img.px(5 + k, 30 - k, BZ[4]); }
  cup(img, 7, 22); for (let j = 0; j < 4; j++) { img.px(9, 21 - j, WX[1]); img.px(10, 21 - j, WX[2]); } img.px(10, 16, IR[1]);
  for (let j = 0; j < 18; j++) { const hw = j < 3 ? 3 + j * 0.4 : j > 14 ? 3 : 4.2; for (let i = 0; i < 9; i++) { const dx = i - 4 + 0.5; if (Math.abs(dx) > hw) continue; const edge = Math.abs(dx) > hw - 1.1; if (!edge && j > 2 && j < 16) { if (hash(i, j, 2) > 0.8) img.px(6 + i, 4 + j, M[7]); continue; } img.px(6 + i, 4 + j, M[dx > 0 ? 6 : 4]); } }
  return { img: fin(img), flames: [[10, 16]] }; }
// a lantern on a hook: a bronze arm with a hook, a glazed cage with a candle in it
function lanternHook() { const img = new Img(26, 50);
  rectB(img, 0, 2, 4, 22, 4); for (const y of [4, 21]) img.px(1, y, BZ[6]);
  for (let i = 4; i < 20; i++) { img.px(i, 5, BZ[5]); img.px(i, 6, BZ[4]); img.px(i, 7, BZ[2]); }
  img.px(20, 6, BZ[5]); img.px(21, 7, BZ[4]); img.px(21, 8, BZ[4]); img.px(20, 9, BZ[3]);
  for (let j = 0; j < 3; j++) img.px(19 + (j & 1), 10 + j, IR[3 + (j & 1)]);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 12 - j * 2; i++) img.px(14 + i + j, 13 + j, BZ[j === 0 ? 6 : i > 6 ? 5 : 3]);
  const gx = 14, gy = 17; for (let j = 0; j < 19; j++) for (let i = 0; i < 12; i++) { const post = i < 2 || i > 9; img.px(gx + i, gy + j, post ? BZ[i > 9 ? 5 : 3] : j === 9 ? BZ[4] : GD[Math.max(1, Math.min(2, 1 + (i > 6 ? 1 : 0)))]); }
  for (let i = 0; i < 12; i++) { img.px(gx + i, gy + 19, BZ[i > 6 ? 5 : 3]); img.px(gx + i, gy + 20, BZ[2]); }
  for (let j = 0; j < 5; j++) { img.px(gx + 5, gy + 13 + j, WX[1]); img.px(gx + 6, gy + 13 + j, WX[2]); } img.px(gx + 6, gy + 11, IR[1]);
  return { img: fin(img), flames: [[gx + 6, gy + 10]] }; }
export const ITEMS_E = [
  L('torch_pitch', 'wall torch: pitch-wrapped head on an iron bracket', 'wall', torch), L('candelabrum', 'standing candelabrum with candles in cups', 'floor', candelabrum), L('sanctuary_lamp', 'sanctuary lamp on a chain', 'ceil', sanctuaryLamp),
  L('votive_stand', 'iron votive stand with cups of candles', 'floor', votiveStand), L('sconce_glass', 'wall sconce with a glass chimney', 'wall', sconceGlass), L('lantern_hook', 'lantern on a wall hook', 'wall', lanternHook),
];
