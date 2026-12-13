// The Laboratory's large-piece kit: copper vessels, soot brick, iron frames. Master ramps only.
export * from './_scenery_kit.mjs';
import { Img, Shape, render, idx, hash, E, block, bx, cy, cH, ba, CU, VG, IR, OAK, brick, band } from './_scenery_kit.mjs';
// horizontal copper cylinder body x..x+w, y..y+h: banded top to bottom, lit on top, seam rows of rivets every `pitch`
export function cuTube(img, x, y, w, h, R = CU, b = 3, pitch = 12) { for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, t = b + (v < 0.14 ? 2 : v < 0.34 ? 3 : v < 0.52 ? 2 : v < 0.74 ? 1 : v < 0.9 ? 0 : -1); for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, t + (i === 0 ? -1 : i === w - 1 ? 0 : 0))); }
  for (let i = pitch; i < w - 3; i += pitch) { for (let j = 0; j < h; j++) img.px(x + i, y + j, idx(R, b - 1)); for (let j = 2; j < h - 2; j += 4) img.px(x + i + 1, y + j, idx(R, b + 3)); } }
// soot brick arch (opening) in a wall block: centre cx, springing y, half-width hw; fills the wall rect first
export function archOpen(img, x, y, w, h, cx, spring, hw, floorY, seed = 3) { brick(img, x, y, w, h, seed, E.earth, 3); for (let yy = spring - hw; yy < floorY; yy++) for (let xx = cx - hw; xx < cx + hw; xx++) { const dy = yy - spring, inside = dy >= 0 || Math.hypot(xx + 0.5 - cx, yy + 0.5 - spring) < hw; if (inside) img.px(xx, yy, E.deep[0]); }
  for (let a = 0; a <= 40; a++) { const t = Math.PI + a / 40 * Math.PI, X = Math.round(cx + Math.cos(t) * (hw + 1)), Y = Math.round(spring + Math.sin(t) * (hw + 1)); img.px(X, Y, E.hall[3]); img.px(X, Y - 1, E.hall[4]); } }
// round-face dial for large pieces (copper rim, wax face)
export { gauge } from './_scenery_kit.mjs';
// a rivet row along y
export const rivRow = (img, x0, x1, y, step = 4, R = CU) => { for (let x = x0; x <= x1; x += step) { img.px(x, y, R[6]); img.px(x + 1, y + 1, R[1]); } };
export { Img, Shape, render, idx, hash, E, block, bx, cy, cH, ba, CU, VG, IR, OAK, brick, band };
