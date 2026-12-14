// Bellmourn scenery E (ceiling / overhang 1..10): things that hang from an eave, a beam or a gallows bracket, lowest edge well over his head.
//  hanging_sign 46x46 | bunting 66x26 | onion_strings 38x58 | flitch_sausages 30x52 | chain_lantern 14x58 | herb_rail 46x42
//  fish_string 30x52 | hanging_basket 28x44 | rope_pulley 24x64 | bell_chimes 30x54
import { Img, Shape, render, idx, hash, cylTone, E, PL, ST, DP, WD, BK, I, FL, GR, LF, EA, CP, WX, BZ, MB, GL, SK, done, mk, bx, cy, cH, ba, slab, boards, band, strap, wicker, ball, rod, pole, ln, lantern, bracket, curl, bell, fish, chainV, cord } from './_scenery_kit.mjs';

const nail = (img, x, y) => { img.px(x, y, I[5]); img.px(x + 1, y + 1, I[1]); };

function hangingSign() { const w = 46, h = 46, img = new Img(w, h);
  // an iron arm from the eave with a scroll, two chains to a board painted with a bell
  for (let x = 0; x < 44; x++) { img.px(x, 0, I[5]); img.px(x, 1, I[3]); } for (let k = 0; k < 10; k++) { img.px(3 + Math.round(k * 1.6), 2 + k, I[3]); img.px(4 + Math.round(k * 1.6), 2 + k, I[4]); } curl(img, 41, 1);
  for (const x of [9, 33]) for (let y = 2; y < 14; y++) { if (y % 3 === 0) { img.px(x, y, I[4]); img.px(x + 1, y, I[2]); } else { img.px(x, y, I[3]); } }
  slab(img, 4, 14, 36, 26, WD, 2, { hi: 1 });
  for (let j = 17; j < 37; j++) for (let x = 7; x < 37; x++) img.px(x, j, GL[j < 19 ? 3 : 2 + (x > 33 ? 1 : 0)]);
  bell(img, 22, 19, 14, 15, BZ, 5);
  for (let x = 20; x < 25; x++) img.px(x, 35, BZ[3]); img.px(22, 34, BZ[2]);
  for (let x = 7; x < 37; x++) { img.px(x, 17, GL[4]); }
  nail(img, 5, 15); nail(img, 37, 15); nail(img, 5, 36); nail(img, 37, 36);
  return done(img); }

function bunting() { const w = 66, h = 26, img = new Img(w, h);
  const cols = [[GL, 3], [CP, 2], [GR, 3], [BZ, 4], [MB, 5], [GL, 2], [CP, 3], [GR, 4]];
  const sag = (x) => Math.round(Math.sin(x / 65 * Math.PI) * 6);
  for (let x = 0; x < 66; x++) { img.px(x, sag(x), WD[3]); img.px(x, sag(x) + 1, WD[2]); }
  for (let k = 0; k < 8; k++) { const x0 = 3 + k * 8, [R, b] = cols[k]; for (let j = 0; j < 12; j++) for (let x = x0; x < x0 + 7 - Math.floor(j * 0.55); x++) { const xx = x + Math.floor(j * 0.27); img.px(xx, sag(x0 + 3) + 2 + j, idx(R, b + (j === 0 ? 1 : 0) + (x - x0 > 4 - j * 0.3 ? 1 : 0) - (j > 9 ? 1 : 0))); } }
  return done(img); }

function onionStrings() { const w = 38, h = 58, img = new Img(w, h);
  for (let x = 0; x < 38; x++) { img.px(x, 0, WD[5]); img.px(x, 1, WD[4]); img.px(x, 2, WD[2]); }
  // each onion: a squat bulb with a pointed neck and a papery highlight, strung one over another on a plaited cord
  const bulb = (cx, cy0, r, R, b) => { for (let y = Math.floor(cy0 - r - 2); y <= cy0 + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy0) / (r * 0.95); const neck = y < cy0 - r * 0.6 && Math.abs(x + 0.5 - cx) < 1.4 + (y - (cy0 - r - 2)) * 0.1 && y >= cy0 - r - 2; if (!neck && u * u + v * v > 1) continue; const l = u * 0.6 - v * 0.5; img.px(x, y, idx(R, b + (neck ? 0 : l > 0.45 ? 1 : l < -0.35 ? -1 : 0))); } for (let y = Math.round(cy0 - r * 0.5); y < cy0 + r * 0.7; y += 2) img.px(Math.round(cx - r * 0.2), y, idx(R, b - 1)); };
  const strand = (x, len, R, b, r, n) => { for (let y = 3; y < 3 + len; y++) { img.px(x, y, WD[(y >> 1) % 2 ? 3 : 4]); img.px(x + 1, y, WD[2]); } for (let k = 0; k < n; k++) { const cy0 = 3 + len - r - k * (r * 1.5); bulb(x + (k % 2 ? 2 : -1), cy0, r, R, b); } };
  strand(6, 42, EA, 5, 4.6, 5); strand(18, 52, PL, 6, 4.2, 6); strand(30, 36, EA, 4, 4.8, 4);
  return done(img); }

function flitchSausages() { const w = 30, h = 52, img = new Img(w, h);
  for (let x = 0; x < 30; x++) { img.px(x, 0, WD[5]); img.px(x, 1, WD[3]); img.px(x, 2, WD[1]); }
  // a flitch of bacon hung by two cords: rind edge, pale fat, red-brown lean
  for (const x of [5, 12]) for (let y = 3; y < 9; y++) img.px(x, y, WD[3]);
  for (let j = 0; j < 26; j++) for (let x = 3; x < 15; x++) { const edge = x === 3 ? 2 : x === 14 ? 5 : 0; const band = (j + (x >> 1)) % 7; let c; if (x < 5) c = EA[3 + 0]; else if (x > 12) c = MB[5 - 0]; else c = band < 2 ? PL[6] : band < 4 ? CP[1] : band < 5 ? PL[5] : CP[2]; img.px(x, 9 + j, c); }
  for (let x = 3; x < 15; x++) img.px(x, 34, EA[2]); for (let x = 4; x < 14; x++) img.px(x, 9, EA[3]);
  // a loop of sausages on a cord
  for (let k = 0; k < 5; k++) { const y = 6 + k * 8; for (let j = 0; j < 7; j++) for (let x = 19; x < 27; x++) { const hw = 3.6 * Math.sqrt(1 - ((j - 3) / 3.8) ** 2); if (Math.abs(x + 0.5 - 23) > hw) continue; img.px(x, y + j + 0, idx(EA, 3 + (x > 24 ? 1 : x < 21 ? -1 : 0) + (j < 2 ? 1 : 0))); } img.px(23, y + 7, WD[2]); }
  for (let y = 3; y < 6; y++) img.px(23, y, WD[3]); for (let y = 0; y < 50; y += 8) img.px(23, y + 6 + 0, WD[2]);
  return done(img); }

function chainLantern() { const w = 14, h = 58, img = new Img(w, h);
  for (let x = 5; x < 10; x++) { img.px(x, 0, I[5]); img.px(x, 1, I[3]); } img.px(7, 2, I[4]);
  chainV(img, 7, 3, 40);
  const f = lantern(img, 7, 41, 9, 15);
  return { img: done(img), flames: [[f[0], f[1]]] }; }

function herbRail() { const w = 46, h = 42, img = new Img(w, h);
  for (let x = 0; x < 46; x++) { img.px(x, 0, WD[5]); img.px(x, 1, WD[4]); img.px(x, 2, WD[2]); }
  const bundles = [[6, GR, 3, 32], [16, LF, 3, 26], [26, E.glassV, 3, 34], [36, GR, 4, 30]];
  for (const [x, R, b, len] of bundles) { for (let y = 3; y < 9; y++) img.px(x, y, WD[3]);
    for (let j = 0; j < len; j++) { const hw = j < 4 ? 1 : 1 + Math.round(Math.sin((j - 4) / len * Math.PI * 0.9) * 4.2); for (let xx = x - hw; xx <= x + hw; xx++) { const u = xx - (x - hw), band = ((j >> 2) % 2); img.px(xx, 9 + j, idx(R, b + (xx > x ? 1 : xx < x - 1 ? -1 : 0) + (band && xx <= x ? 0 : 0) + (j % 8 < 2 ? -1 : 0))); } }
    for (let xx = x - 2; xx <= x + 2; xx++) { img.px(xx, 12, WD[4]); img.px(xx, 13, WD[2]); } }
  return done(img); }

function fishString() { const w = 30, h = 52, img = new Img(w, h);
  for (let x = 0; x < 30; x++) { img.px(x, 0, WD[5]); img.px(x, 1, WD[3]); img.px(x, 2, WD[1]); }
  // dried fish hung by the tail, head down: a forked tail, a ribbed body, an eye and a gill line
  for (let k = 0; k < 3; k++) { const cx = 7 + k * 8 + (k % 2 ? 1 : 0), y0 = 3 + (k % 2 ? 5 : 0); for (let y = 3; y < y0 + 2; y++) img.px(cx, y, WD[3]);
    img.px(cx - 1, y0 + 2, ST[5]); img.px(cx + 1, y0 + 2, ST[5]); img.px(cx - 2, y0 + 3, ST[4]); img.px(cx + 2, y0 + 3, ST[4]);
    for (let j = 0; j < 22; j++) { const hw = j < 3 ? 1 : j < 14 ? 2 + Math.min(2, (j - 3) >> 2) : 4 - (j - 14) * 0.5; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw - 0.4); x++) { const u = (x - (cx - hw)) / (2 * hw + 0.1); img.px(x, y0 + 4 + j, idx(WD, 4 + (u > 0.65 ? 1 : u < 0.2 ? -1 : 0) + (j % 4 === 3 && x === cx ? -1 : 0) + (j < 3 ? 0 : 0))); } }
    img.px(cx + 1, y0 + 4 + 20, DP[1]); for (let y = y0 + 4 + 15; y < y0 + 4 + 19; y++) img.px(cx - 1, y, WD[2]); }
  return done(img); }

function hangingBasket() { const w = 28, h = 44, img = new Img(w, h);
  for (let x = 11; x < 17; x++) { img.px(x, 0, I[5]); } img.px(13, 1, I[4]); img.px(14, 1, I[3]);
  for (const [x1, x0] of [[4, 14], [23, 14]]) for (let k = 0; k <= 16; k++) { const x = Math.round(x0 + (x1 - x0) * k / 16), y = 2 + k; img.px(x, y, k % 2 ? I[4] : I[3]); img.px(x + 1, y, I[2]); }
  chainV(img, 13, 2, 8);
  // plants trailing over the rim
  for (let x = 4; x < 24; x++) { img.px(x, 18, GR[x % 3 ? 4 : 3]); img.px(x, 19, GR[3]); img.px(x, 17, GR[4]); }
  for (const [x, len] of [[5, 14], [10, 10], [17, 12], [22, 16]]) for (let j = 0; j < len; j++) { img.px(x + Math.round(Math.sin(j * 0.4) * 1), 20 + j + 3, GR[j % 4 < 2 ? 3 : 4]); if (j % 3 === 1) img.px(x + 1 + Math.round(Math.sin(j * 0.4)), 20 + j + 3, LF[3]); }
  for (const [x, y, R, b] of [[9, 15, MB, 6], [14, 14, GL, 4], [19, 15, MB, 5]]) { img.px(x, y, R[b]); img.px(x + 1, y, R[b - 1]); img.px(x, y - 1, R[b]); img.px(x, y + 1, R[b - 1]); }
  for (let j = 0; j < 7; j++) { const hw = 11 - j * 1.1, x0 = Math.round(14 - hw), x1 = Math.round(14 + hw); for (let x = x0; x < x1; x++) { const c = j % 3, wv = (x + (j / 3 | 0) * 2) % 4; img.px(x, 22 + j - 4 + 0, 0); } }
  for (let j = 0; j < 8; j++) { const hw = 11.5 - j * 1.05, x0 = Math.round(14 - hw), x1 = Math.round(14 + hw); for (let x = x0; x < x1; x++) { const c = j % 3, wv = (x + (j / 3 | 0) * 2) % 4; let t = 3 + (c === 0 ? 1 : c === 2 ? -1 : 0) + (wv < 2 ? 0 : -1); if (x === x1 - 1) t += 1; img.px(x, 18 + j - 2 + 1, idx(WD, t)); } }
  return done(img); }

function ropePulley() { const w = 24, h = 64, img = new Img(w, h);
  // a plate bolted under the beam, a wooden block with an iron sheave, rope in two falls, a hook at the end
  for (let x = 2; x < 22; x++) { img.px(x, 0, I[5]); img.px(x, 1, I[3]); img.px(x, 2, I[1]); } nail(img, 4, 0); nail(img, 18, 0);
  for (let y = 3; y < 8; y++) { img.px(11, y, I[4]); img.px(12, y, I[3]); }
  for (let j = 0; j < 14; j++) for (let x = 6; x < 18; x++) { const hw = 6 - (j > 10 ? (j - 10) * 0.8 : 0); if (Math.abs(x + 0.5 - 12) > hw) continue; img.px(x, 8 + j, WD[(j < 2 ? 5 : 3) + (x > 14 ? 1 : x < 8 ? -1 : 0)]); }
  for (let a = 0; a < 18; a++) { const an = a / 18 * Math.PI * 2; img.px(Math.round(12 + Math.cos(an) * 3.6 - 0.5), Math.round(15 + Math.sin(an) * 3.6), I[Math.cos(an) - Math.sin(an) > 0 ? 5 : 3]); } img.px(12, 15, I[4]);
  for (let y = 18; y < 46; y++) { img.px(7, y, WD[(y >> 1) % 2 ? 4 : 3]); img.px(8, y, WD[2]); } for (let y = 18; y < 38; y++) { img.px(16, y, WD[(y >> 1) % 2 ? 4 : 3]); img.px(17, y, WD[2]); }
  for (let k = 0; k < 9; k++) { img.px(15 + Math.round(Math.sin(k / 8 * Math.PI) * 1), 38 + k, I[3]); } for (let y = 46; y < 56; y++) { img.px(7, y, I[3]); img.px(8, y, I[4]); }
  for (let k = 0; k < 7; k++) { const an = k / 6 * Math.PI * 1.2; img.px(Math.round(8 + Math.sin(an) * 4), 56 + Math.round(Math.cos(an) * -3) + 2, I[5]); } img.px(5, 62, I[5]); img.px(4, 61, I[4]);
  for (let y = 36; y < 40; y++) for (let x = 14; x < 19; x++) img.px(x, y, WD[x > 16 ? 5 : 3]);
  return done(img); }

function bellChimes() { const w = 30, h = 54, img = new Img(w, h);
  for (let y = 0; y < 8; y++) img.px(15, y, WD[3]); for (let x = 13; x < 18; x++) { img.px(x, 0, I[5]); }
  // a turned wooden disc, five small bells of different sizes hung on strings, a wooden wind sail below
  for (let j = 0; j < 4; j++) for (let x = 3; x < 28; x++) { const t = j === 0 ? 5 : j < 3 ? 4 : 2; img.px(x, 8 + j, WD[t - (x < 6 ? 1 : 0)]); }
  for (let x = 4; x < 27; x++) { img.px(x, 12, WD[1]); }
  const hs = [[6, 14, 8, 6], [11, 14, 12, 7], [15, 14, 16, 9], [20, 14, 11, 7], [24, 14, 8, 6]];
  for (const [x, y0, len, bw] of hs) { for (let y = y0; y < y0 + len - 4; y++) img.px(x, y, WD[3]); bell(img, x, y0 + len - 5 + 0, bw, Math.round(bw * 0.9) + 2, BZ, 4); }
  for (let y = 12; y < 38; y++) img.px(15, y, WD[3]);
  for (let j = 0; j < 8; j++) for (let x = 12; x < 19; x++) img.px(x, 40 + j, WD[j < 2 ? 5 : x > 16 ? 4 : 3]);
  for (let x = 12; x < 19; x++) img.px(x, 47, WD[1]);
  return done(img); }

export const ITEMS = [
  { k: 'hanging_sign', title: 'Iron gallows arm with a scrolled end and a chained sign board painted with a bell', at: 'ceil', paint: hangingSign },
  { k: 'bunting', title: 'Festival bunting: a sagging cord hung with seven cloth pennants', at: 'ceil', paint: bunting },
  { k: 'onion_strings', title: 'Three plaited strings of onions and white garlic from a rail', at: 'ceil', paint: onionStrings },
  { k: 'flitch_sausages', title: 'Flitch of bacon and a string of sausages from a hook rail', at: 'ceil', paint: flitchSausages },
  { k: 'chain_lantern', title: 'Glass lantern on a long chain from a ring, lit', at: 'ceil', paint: chainLantern },
  { k: 'herb_rail', title: 'Four bundles of herbs hung upside-down to dry from a rail', at: 'ceil', paint: herbRail },
  { k: 'fish_string', title: 'Stockfish hung head-down from a cord', at: 'ceil', paint: fishString },
  { k: 'hanging_basket', title: 'Wicker hanging basket on three chains with trailing plants and white blooms', at: 'ceil', paint: hangingBasket },
  { k: 'rope_pulley', title: 'Pulley block under a beam plate, rope in two falls, an iron hook', at: 'ceil', paint: ropePulley },
  { k: 'bell_chimes', title: 'Wind chime: turned disc, five small bronze bells, a wooden sail', at: 'ceil', paint: bellChimes },
];
