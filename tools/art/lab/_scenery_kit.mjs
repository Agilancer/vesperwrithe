// The Laboratory's prop kit: copper (E.bronze), verdigris, black iron, soot brick, oak, and small reagent glass. Master ramps only.
// Light from the upper right. Glass is dark with a thin lit edge; liquids are muted and low (never gem bright).
export * from '../keep/_scenery_kit.mjs';
import { Img, Shape, render, idx, hash, E, I, Wd, BR, block, mk, done, bx, cy, cH, ba, rod, postV, beamH, rivets, chainV, flame } from '../keep/_scenery_kit.mjs';
import { glassVessel as gv } from '../deco/_brush.mjs';
export const CU = E.bronze, VG = E.verdigris, IR = E.iron, SOOT = E.earth, BRK = E.hall, DK = E.deep, OAK = E.wood, GLS = E.glass;
// liquids: [ramp, base tone]
export const LQ = { green: [E.verdigris, 0], teal: [E.ice, 1], amber: [E.glassG, 0], violet: [E.glassV, 1], blue: [E.glass, 2], dark: [E.earth, 2], red: [E.glassR, 0] };
// a turned glass vessel: pts = [[y, halfwidth], ...] top down; liq key; fill row
export function vessel(img, cx, pts, liq, fillY, o = {}) { const L = liq ? LQ[liq] : null; return gv(img, cx, pts, L ? L[0] : null, fillY, { lb: L ? L[1] : 1, ...o }); }
// round-bottomed flask: ball radius r centred (cx, cyb), neck of half-width nh rising to ytop
export function flaskPts(cyb, r, nh, ytop) { const p = [[ytop, nh], [cyb - r * 0.8, nh]]; for (let a = -0.8; a <= 1.0001; a += 0.2) { const y = cyb + a * r; p.push([Math.round(y), Math.max(nh, Math.round(r * Math.sqrt(Math.max(0, 1 - a * a)) * 2) / 2)]); } return p; }
// a straight bottle: body half-width w from yb-h+nh*... ; neck half-width n of height nh, shoulder 3 px
export const bottlePts = (yb, h, w, n, nh) => [[yb - h, n], [yb - h + nh, n], [yb - h + nh + 3, w], [yb - 1, w], [yb, w - 1]];
export const beakerPts = (yb, h, w) => [[yb - h, w + 0.5], [yb - h + 1, w], [yb - 1, w], [yb, w - 1]];
// a cork or bung on a vessel top
export function cork(img, cx, y, hw = 1.5, h = 2) { for (let j = 0; j < h; j++) for (let i = -Math.ceil(hw); i < Math.ceil(hw); i++) img.px(Math.round(cx + i), y + j, OAK[j === 0 ? 4 : i >= 0 ? 3 : 2]); }
// a brass/copper band across x0..x1 at row y
export const band = (img, x0, x1, y, h = 2, R = CU) => { for (let j = 0; j < h; j++) for (let x = x0; x <= x1; x++) img.px(x, y + j, R[j === 0 ? 5 : j === h - 1 ? 3 : 4]); };
// an oak plank top seen from the side: lit top edge
export const top = (img, x, y, w, h = 3, R = OAK, b = 4) => { block(img, x, y, w, h, R, b, { hi: 1 }); };
// bricks (soot): rows of 4x3 courses on a rect, the courses offset; tones from earth/hall; returns img
export function brick(img, x, y, w, h, seed = 1, R = E.earth, b = 3) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const row = Math.floor(j / 4), off = (row % 2) * 4, ci = Math.floor((i + off) / 8), jx = (i + off) % 8, jy = j % 4; let t = b + (hash(ci, row, seed) > 0.7 ? 1 : hash(ci, row, seed) < 0.25 ? -1 : 0);
  if (jy === 3 || jx === 7) t = b - 2; else if (jy === 0) t += 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a hoop barrel / tub body: staves banded, iron hoops
export function tub(img, cx, yb, w, h, hoops = [0.2, 0.8], o = {}) { const sh = new Shape(img.w, img.h); const x0 = Math.round(cx - w / 2); for (let j = 0; j < h; j++) { const bulge = Math.round(Math.sin((j + 0.5) / h * Math.PI) * (o.bulge ?? 1.5)); for (let i = -bulge; i < w + bulge; i++) sh.set(x0 + i, yb - h + j, 1); }
  render(img, sh, { 1: cy(o.R || OAK, o.b ?? 3, { hi: 1 }) }); for (const f of hoops) { const y = Math.round(yb - h + f * h), bulge = Math.round(Math.sin(f * Math.PI) * (o.bulge ?? 1.5)); for (let i = -bulge; i < w + bulge; i++) { img.px(x0 + i, y, o.hoop ? o.hoop[(i + bulge) < 2 ? 3 : i > w + bulge - 3 ? 5 : 4] : IR[i + bulge < 2 ? 2 : i > w + bulge - 3 ? 4 : 3]); img.px(x0 + i, y + 1, o.hoop ? o.hoop[2] : IR[1]); } } }
// a liquid / pile heap: filled half-ellipse of ramp R, banded by height with the light on the right
export function heap(img, cx, yb, rx, ry, R, b, o = {}) { for (let j = 0; j < ry; j++) { const hw = rx * Math.sqrt(1 - ((ry - 1 - j) / ry) ** 2 * 0 - (1 - (j + 1) / ry) ** 2); for (let i = -Math.round(hw); i < Math.round(hw); i++) { const u = (i + 0.5) / hw, v = j / ry; let t = b + (v < 0.25 ? 1 : 0) + (u > 0.3 && v < 0.55 ? 1 : 0) - (u < -0.5 || v > 0.8 ? 1 : 0); if (o.chunk && hash(Math.floor((cx + i) / 3), Math.floor(j / 2), o.seed ?? 3) > 0.72) t += hash(i, j, 4) > 0.5 ? 1 : -1; img.px(cx + i, yb - ry + j, idx(R, t)); } } }
// coal / clinker lumps: n angular lumps in a mound
export function lumps2(img, cx, yb, rx, ry, R, b, seed = 1) { heap(img, cx, yb, rx, ry, R, b, { chunk: 1, seed }); }
// a glowing crystal prism of height h, width w, tip left/right; tone 0=teal(ice) 1=violet 2=green
export function prism(img, x, yb, w, h, R, b, lean = 0) { for (let j = 0; j < h; j++) { const t = j / h, hw = w * (t < 0.2 ? 0.45 + t * 2.7 : 1), sx = Math.round(lean * (1 - t)), W = Math.round(hw);
  for (let i = 0; i < W; i++) { const u = i / Math.max(1, W - 1); let tone = b + (u > 0.65 ? 1 : u < 0.25 ? -1 : 0) - (t > 0.7 ? 1 : 0) + (j < 2 ? 1 : 0) + (t < 0.35 && u > 0.35 && u < 0.6 ? 1 : 0) - (j > h - 3 ? 1 : 0); if (W > 4 && Math.abs(i - W * 0.45) < 0.6) tone -= 1;
    img.px(x + sx + i + Math.round((w - hw) / 2), yb - h + j, idx(R, tone)); } } }
// a gauge dial in copper: face of dark/wax, a needle
export function gauge(img, cx, cy0, r, ang = 0.6, face = E.wax) { for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r) continue; const l = (x - y) / (d * 1.41 + 0.01);
  if (d > r - 1.6) img.px(cx + x, cy0 + y, idx(CU, 4 + (l > 0.4 ? 2 : l > -0.2 ? 1 : -1))); else img.px(cx + x, cy0 + y, face[d > r - 2.6 ? 0 : 1]); }
  for (let k = -2; k <= 2; k++) { const a = Math.PI * (0.75 + k * 0.25); const x = Math.round(cx + Math.cos(a) * (r - 2.2)), y = Math.round(cy0 + Math.sin(a) * (r - 2.2)); img.px(x, y, E.earth[2]); }
  const a = Math.PI * (0.75 + ang * 1.5), n = Math.max(2, r - 3); for (let s = 0; s <= n; s++) img.px(Math.round(cx + Math.cos(a) * s), Math.round(cy0 + Math.sin(a) * s), E.earth[1]); img.px(cx, cy0, CU[5]); }
export { Img, Shape, render, idx, hash, E, I, Wd, BR, block, mk, done, bx, cy, cH, ba, rod, postV, beamH, rivets, chainV, flame };
