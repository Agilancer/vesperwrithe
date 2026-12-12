// The skies of Phobos (ART.sky, baked by tools/bake.mjs): the twelve-sided wall far off across the city, the castle on
// its crag over everything, and for each district two bands of its own roofs, far and near, their windows lit.
// Each band is 512 px wide and tiles; src/world.js drawSky slides them by how far east he is in the whole city.
import { Img, hash, rng } from '../px.mjs';
import { ENV as E } from '../palette.mjs';
import { idx, farCastle } from '../env.mjs';
import { LOOK } from './looks.mjs';

const T = (R, t) => idx(R, t);
// the wall of the city, seen across it: curtain and towers, merlons against the night
function cityWall(w = 512, h = 120) {
  const img = new Img(w, h), S = E.sky;
  for (let x = 0; x < w; x++) { const top = 70 + ((x >> 3) % 2 ? 0 : 3); for (let y = top; y < h; y++) img.px(x, y, T(S, 1)); }
  for (let k = 0; k < 4; k++) { const tx = 40 + k * 128 + Math.floor(hash(k, 1, 9) * 30), tw = 26 + Math.floor(hash(k, 2, 9) * 10), tt = 30 + Math.floor(hash(k, 3, 9) * 20);
    for (let x = tx; x < tx + tw; x++) for (let y = tt + ((x - tx) >> 2) % 2 * 0; y < h; y++) { if (y < tt + 4 && ((x - tx) >> 2) % 2) continue; img.px(x, y, T(S, x > tx + tw - 4 ? 2 : 1)); }
    for (let y = tt + 12; y < tt + 22; y++) img.px(tx + (tw >> 1), y, T(E.flame, 1)); }
  return img;
}
// a band of roofs: gables, steps, hips, towers, chimneys; windows lit in pairs; t is the tone (0 far, 1 near)
function roofs(id, t, w = 512, h = 200) {
  const L = LOOK[id], img = new Img(w, h), R = rng(300 + id.length * 7 + t * 51), RR = t ? L.roof[0] : E.sky, b = t ? 0 : 1, W0 = t ? L.wall[0] : E.sky;
  let x = 0; while (x < w) {
    const bw = 34 + Math.floor(R() * (t ? 46 : 30)), top = (t ? 90 : 70) + Math.floor(R() * 50), kind = L.roofs[Math.floor(R() * L.roofs.length)], x1 = Math.min(w, x + bw);
    for (let xx = x; xx < x1; xx++) for (let y = top; y < h; y++) img.px(xx, y, T(W0, b + (xx === x1 - 1 ? 1 : 0)));
    const mid = (x + x1) >> 1, rh = kind === 'flat' || kind === 'merlons' || kind === 'parapet' ? 6 : kind === 'spire' ? 60 : Math.round(bw * 0.45);
    for (let j = 0; j < rh; j++) { const v = j / rh, hw = kind === 'hip' || kind === 'mansard' || kind === 'gambrel' ? (bw / 2) * (1 - v * 0.7) : kind === 'flat' || kind === 'merlons' || kind === 'parapet' ? bw / 2 : (bw / 2) * (1 - v);
      for (let xx = Math.round(mid - hw); xx < Math.round(mid + hw); xx++) { if (kind === 'crow' && Math.floor((xx - x) / 6) % 2 && j % 6 > 3) continue; if (kind === 'merlons' && j > 2 && Math.floor((xx - x) / 6) % 2) continue; if (xx >= 0 && xx < w) img.px(xx, top - j, T(RR, b + (xx > mid ? 1 : 0))); } }
    if (R() < 0.6) { const cx = x + 4 + Math.floor(R() * (bw - 12)); for (let y = top - rh * 0.4 - 14; y < top; y++) for (let i = 0; i < 5; i++) img.px(cx + i, Math.round(y), T(W0, b + (i === 4 ? 1 : 0))); }
    for (let k = 0; k < 3; k++) if (R() < (t ? 0.55 : 0.4)) { const wx = x + 5 + Math.floor(R() * (bw - 10)), wy = top + 8 + Math.floor(R() * 50); for (let j = 0; j < (t ? 4 : 3); j++) for (let i = 0; i < 2; i++) img.px(wx + i, wy + j, T(L.glass, t ? 3 : 2)); }
    x = x1 + (R() < 0.25 ? 4 + Math.floor(R() * 10) : 0);
  }
  return img;
}
export function phobosSkies() {
  const out = [['ph_wall', cityWall()], ['ph_castle', farCastle(400, 270)]];
  for (const id of Object.keys(LOOK)) { out.push(['ph_far_' + id, roofs(id, 0)]); out.push(['ph_near_' + id, roofs(id, 1)]); }
  return out;
}
