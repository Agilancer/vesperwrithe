// The Marble Cloister's props (a first few, to prove the kit: tools/art/deco/_kit.mjs).
import { Img } from '../px.mjs';
import { ENV as E } from '../palette.mjs';
import { decoPack } from './_kit.mjs';

const S = E.stone, I = E.iron, B = E.bronze;
// an urn on a square plinth, lit from the upper left
function urn() {
  const w = 18, h = 30, img = new Img(w, h), cx = 9;
  for (let y = 22; y < 30; y++) for (let x = 2; x < 16; x++) img.px(x, y, y === 22 ? S[7] : x === 2 ? S[6] : x === 15 ? S[3] : y === 29 ? S[2] : S[5]);
  for (let y = 4; y < 22; y++) { const r = Math.round(3 + Math.sin(((y - 4) / 17) * Math.PI) * 4.2); for (let x = cx - r; x < cx + r; x++) { const u = (x - (cx - r)) / (2 * r); img.px(x, y, u < 0.25 ? S[7] : u < 0.55 ? S[6] : u < 0.8 ? S[5] : S[4]); } }
  for (let x = cx - 5; x < cx + 5; x++) { img.px(x, 3, S[7]); img.px(x, 4, S[5]); }
  return img;
}
// a bronze plaque on the wall
function plaque() {
  const w = 20, h = 14, img = new Img(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = x === 0 || y === 0, d = x === w - 1 || y === h - 1; img.px(x, y, e ? B[6] : d ? B[1] : (x > 3 && x < w - 4 && (y === 5 || y === 8)) ? B[2] : B[4]); }
  return img;
}
// an iron lantern on a chain, from the vault
function lantern() {
  const w = 10, h = 40, img = new Img(w, h), cx = 5;
  for (let y = 0; y < 28; y++) img.px(cx, y, y % 3 === 2 ? I[2] : I[4]);
  for (let y = 28; y < 40; y++) for (let x = 1; x < 9; x++) { const frame = x === 1 || x === 8 || y === 28 || y === 39; if (frame) img.px(x, y, x === 1 ? I[5] : I[3]); else img.px(x, y, E.flame[y < 34 ? 3 : 2]); }
  return img;
}
// fallen marble, in front of everyone
function rubble() {
  const w = 22, h = 7, img = new Img(w, h);
  const bits = [[1, 3, 6, 4], [7, 1, 8, 6], [15, 4, 6, 3]];
  for (const [x0, y0, bw, bh] of bits) for (let y = y0; y < y0 + bh; y++) for (let x = x0; x < x0 + bw; x++) img.px(x, y, y === y0 ? S[7] : x === x0 ? S[6] : x === x0 + bw - 1 ? S[3] : S[5]);
  return img;
}
export const bake = () => decoPack([
  { k: 'urn', at: 'floor', paint: urn },
  { k: 'plaque', at: 'wall', paint: plaque },
  { k: 'lantern', at: 'ceil', paint: lantern },
  { k: 'rubble', at: 'floor', layer: 'front', paint: rubble },
]);
