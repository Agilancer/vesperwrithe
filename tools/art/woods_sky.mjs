// Fog and low foreground growth. The panoramas in woods_distance are
// bottom-aligned so the camera can climb past the entire canopy.
import { country, endWood } from './woods_distance.mjs';
import { Img, hash, rng, clamp, E, LF, BK, SKY } from './woods_kit.mjs';
const MIST = E.mist;
function mistBand(w, h, o = {}) { const img = new Img(w, h), k = o.k ?? 0, ph = o.ph ?? 0, C = o.C || [MIST[1], MIST[2]]; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = y / h, wave = Math.sin((x / w) * Math.PI * 4 + ph) * 0.12 + Math.sin((x / w) * Math.PI * 10 + 1 + ph) * 0.05, d = 1 - Math.abs(v - 0.5 - wave) * (2.4 - k); if (d > 0.8) img.px(x, y, C[1]); else if (d > 0.48) img.px(x, y, C[0]); else if (d > 0.12 && y % 3 === 0 && hash(Math.floor((x + y * 13) / 12), y, 78 + ph) > 0.8 - d * 0.7) img.px(x, y, C[0]); } return img; }   // (flat steps, wisps drawn out level above and below: no checker)
function fogBank(w, h, seed, C = [SKY[3], MIST[0], MIST[1]]) { const img = new Img(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const top = h * 0.35 + Math.sin((x / w) * Math.PI * 6 + seed) * h * 0.12 + Math.sin((x / w) * Math.PI * 14 + seed * 2) * h * 0.05, v = (y - top) / (h - top);
    if (v < -0.25) continue; const wv = Math.sin((x / w) * Math.PI * 10 + seed * 3) * 0.08;   // the bank in flat steps, each top its own; wisps level over it
    if (v > 0.7 + wv) img.px(x, y, C[2]); else if (v > 0.25 - wv) img.px(x, y, C[1]); else if (v > 0.02) img.px(x, y, C[0]); else if (y % 3 === 0 && hash(Math.floor((x + y * 11) / 14), y, seed + 79) > 0.62 - v) img.px(x, y, C[0]); }
  return img; }
function cityGlow(w, h, lvl) {
  const img = new Img(w, h), GL = [E.hall[2], E.hall[3], E.hall[4], E.bronze[3], E.bronze[4]], top = [3, 4, 5][lvl - 1];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const hx = 1 - clamp(Math.abs(x - w * 0.74) / (w * 0.62)), I = Math.pow(y / h, 1.7) * (0.3 + 0.7 * hx) * (0.72 + lvl * 0.14) * top - 0.2 + Math.sin((x / w) * Math.PI * 6 + lvl) * 0.12;   // flat bands, their edges wavering (no dither to shimmer as the view scrolls)
    if (I < 0.35) continue; img.px(x, y, GL[clamp(Math.floor(I), 0, top - 1)]); }
  return img;
}
function foreFerns(w, h) { const img = new Img(w, h);
  for (const [x0, s, len] of [[6, 1, 46], [90, -1, 40], [100, 1, 52], [425, 1, 57], [465, -1, 39]]) for (let k = 0; k < len; k++) { const x = x0 + s * k, y = h - 2 - Math.round(Math.sin((k / len) * Math.PI * 0.9) * len * 0.55); img.px(x, y, LF[1]); if (k % 3 === 0) for (let j = 1; j < 6 - k / 12; j++) { img.px(x + s * Math.round(j * 0.4), y + j, LF[0]); img.px(x - s * Math.round(j * 0.2), y - j, LF[1]); } }
  return img; }
function foreReeds(w, h) { const img = new Img(w, h), r = rng(5);
  for (const x0 of [40, 218, 415, 592]) for (let k = 0; k < 16; k++) { const x = x0 + Math.floor(r() * 70), hh = 26 + Math.floor(r() * (h - 30)), lean = (r() - 0.5) * 14; for (let j = 0; j < hh; j++) { const xx = Math.round(x + lean * (j / hh) * (j / hh)); img.px(xx, h - 1 - j, j > hh - 4 ? LF[1] : LF[0]); if (j < hh * 0.6) img.px(xx + 1, h - 1 - j, LF[0]); }
    if (k % 4 === 0) { const xx = Math.round(x + lean); for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) img.px(xx - 1 + i, h - hh - 2 + j, i === 2 ? BK[2] : BK[0]); } }
  return img; }

export function bakeWoodsSky() {
 return {
  ...country(),
  woods_mist: mistBand(768,44,{ph:1}), woods_mist2: mistBand(832,52,{k:.3,ph:3}),
  woods_fog: fogBank(832,90,4), woods_smoke: fogBank(768,80,6,[E.hall[1],E.hall[2],E.hall[3]]),
  woods_fore:foreFerns(768,40),woods_fore3:foreReeds(768,56),
  woods_endwood:endWood(), woods_glow1:cityGlow(640,154,1),
  woods_glow2:cityGlow(640,154,2),woods_glow3:cityGlow(640,154,3),
 };
}

