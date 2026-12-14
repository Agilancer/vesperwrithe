// Cinder showpiece kit: clinker walls with a slag plinth and an iron cap, door frames for a 72 x 42 opening with stoops OUTSIDE the jambs, hoods,
// brackets, an anvil of its own form, ash drifts. Builds on the scenery kit. Heat is only dull inside mouths; each piece returns `flames`.
export * from './_scenery_kit.mjs';
import { shade, mk, box, cylV, cylH, bar, rod, rim, bricks, slagBlocks, heap, rust, soot, cage, basket, chainDrop, hook, wheel, oak, charPlanks, sack, barrel, crucible, drift, water, tongs, ladle, link,
  H, idx, cl, DP, EA, BK, I, WD, ST, HL, FL, CP, SK, WT, MS, CL } from './_scenery_kit.mjs';
export const lg = (k, title, at, paint) => ({ k, title, at, paint });
// a clinker wall panel: bricks, a slag-block plinth (8 tall) at the foot, an iron cap beam on top when o.cap
export function wallPanel(img, x, y, w, h, o = {}) { const cap = o.cap === false ? 0 : 5;
  bricks(img, x, y + cap, w, h - cap - 8, { ch: 7, bw: 15, seed: o.seed ?? 3, b: o.b ?? 2 });
  slagBlocks(img, x, y + h - 8, w, 8, { ch: 8, bw: 20, seed: (o.seed ?? 3) + 2, rim: false }); for (let i = 0; i < w; i++) img.px(x + i, y + h - 8, ST[3]);
  if (cap) { box(img, x - 1, y, w + 2, 5, I, 3, { hi: 1 }); for (let i = 6; i < w - 4; i += 24) { img.px(x + i, y + 2, I[5]); img.px(x + i + 1, y + 2, I[4]); } }
  if (o.rim !== false) for (let j = 0; j < h; j++) img.px(x + w - 1, y + j, ST[3]); }
// a doorway frame round an opening of w x h (72 x 42 by default) standing on the floor line yb; (x, yb) is the opening's bottom left. Jambs 7, brick lintel 10
// (or an iron lintel beam 8 with o.iron), stoop slabs 12 x 8 OUTSIDE the jambs only. Charred timber with o.charred. Returns the opening's rect.
export const DOORS = [];
export function doorFrame(img, x, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, jw = o.jw ?? 7, lh = o.iron ? 8 : (o.lh ?? 10), y = yb - h; DOORS.push({ x, y, w, h, yb, jw, lh, imgH: img.h });
  if (o.charred) { charPlanks(img, x - jw - 1, y - lh, jw + 1, h + lh, { vert: true, bw: jw + 1, seed: 5, rim: false }); charPlanks(img, x + w, y - lh, jw + 1, h + lh, { vert: true, bw: jw + 1, seed: 6, rim: false }); box(img, x - jw - 2, y - lh - 1, w + 2 * jw + 4, lh + 1, BK, 2, { hi: 1 }); for (let i = x - jw - 1; i < x + w + jw; i += 9) for (let j = 0; j < 3; j++) img.px(i, y - lh + 2 + j, BK[0]); }
  else { bricks(img, x - jw, y - lh, jw, h + lh, { ch: 7, bw: 12, seed: 31, rim: false }); bricks(img, x + w, y - lh, jw, h + lh, { ch: 7, bw: 12, seed: 32, rim: false });
    if (o.iron) { box(img, x - jw - 2, y - lh, w + 2 * jw + 4, lh, I, 3, { hi: 1 }); for (let i = x - jw + 2; i < x + w + jw - 2; i += 14) { img.px(i, y - lh + 3, I[5]); img.px(i + 1, y - lh + 3, I[4]); } for (let i = x - jw; i < x + w + jw; i++) img.px(i, y - lh + 7, I[1]); }
    else { bricks(img, x - jw, y - lh, w + 2 * jw, lh, { ch: lh, bw: 16, seed: 33, rim: false }); for (let i = x - jw; i < x + w + jw; i++) img.px(i, y - lh, ST[4]); }
    for (let j = y - lh; j < yb; j++) img.px(x + w + jw - 1, j, ST[3]); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j < 3 ? DP[0] : i < 2 ? EA[1] : i < 4 ? DP[1] : i >= w - 3 ? DP[0] : DP[1]);
  if (o.stoop !== false) for (const s of [-1, 1]) { const sx = s < 0 ? x - jw - 12 : x + w + jw; slagBlocks(img, sx, yb - 8, 12, 8, { ch: 8, bw: 12, seed: 40 + (s > 0 ? 1 : 0), rim: false }); for (let i = 0; i < 12; i++) img.px(sx + i, yb - 8, ST[3]); }
  return { x, y, w, h }; }
// an anvil of its own form: a forged face with a horn, a waisted block and a splayed foot, set on a slag-block plinth; face at `top` over the floor line yb (face at 34)
export function anvil(img, cx, yb, top = 34) { const plinth = top - 15, fy = yb - top;
  slagBlocks(img, cx - 10, yb - plinth, 20, plinth, { ch: Math.max(8, plinth >> 1), bw: 20, seed: 9, rim: false }); box(img, cx - 11, yb - plinth, 22, 2, I, 3, { hi: 1 });
  for (let i = -14; i <= 13; i++) { const horn = i < -6, th = horn ? Math.max(1, 4 - Math.floor((-6 - i) / 3)) : 5; for (let j = 0; j < th; j++) img.px(cx + i, fy + j, I[cl(3 + (j === 0 ? 2 : 0) - (j === th - 1 && th > 2 ? 1 : 0) + (i > 8 ? 1 : 0), 0, 5)]); }
  for (let j = 5; j < 9; j++) for (let i = -5; i <= 4; i++) img.px(cx + i, fy + j, I[cl(2 + (i > 1 ? 1 : 0) - (i < -3 ? 1 : 0), 0, 5)]);
  for (let j = 9; j < 13; j++) for (let i = -8; i <= 7; i++) img.px(cx + i, fy + j, I[cl(2 + (j === 9 ? 1 : 0) + (i > 4 ? 1 : 0) - (i < -6 ? 1 : 0), 0, 5)]);
  for (let i = -2; i < 3; i++) img.px(cx + i, fy, I[5]); img.px(cx + 6, fy + 1, DP[0]); img.px(cx + 7, fy + 1, DP[0]); }
// a flat brick/iron stack hood over a hearth (trapezoid, lower lip at yl), 30 + wide at the lip; the pipe goes up to y0
export function hood(img, cx, yl, wLip, h, y0, o = {}) { for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = 7 + (wLip / 2 - 7) * t, y = yl - h + 1 + j; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - (cx - hw)) / (2 * hw); img.px(x, y, o.R ? idx(o.R, 3 + (u > 0.8 ? 1 : u < 0.15 ? -1 : 0)) : I[cl(2 + (u > 0.8 ? 2 : u > 0.5 ? 1 : u < 0.15 ? -1 : 0) + (j === h - 1 ? 1 : 0), 0, 5)]); } }
  for (let x = Math.round(cx - wLip / 2) - 1; x < Math.round(cx + wLip / 2) + 1; x++) { img.px(x, yl, I[x > cx ? 4 : 2]); img.px(x, yl + 1, I[1]); }
  cylV(img, cx - 6, y0, 12, yl - h - y0 + 2, I, 3); for (let y = y0 + 6; y < yl - h; y += 18) bar(img, cx - 7, y, 14, 2, 4); }
// an iron wall bracket with a caged lamp hung from its end; the lamp's bottom edge at yb over the plate; returns the flame point
export function lampBracket(img, x, yTop, o = {}) { box(img, x, yTop, 5, 22, I, 3, { hi: 1 }); rod(img, x + 5, yTop + 3, x + 18, yTop + 3, I, 3, 2); rod(img, x + 5, yTop + 16, x + 15, yTop + 4, I, 3, 2); return cage(img, x + 17, yTop + 5, 10, 18); }
// a sieve frame on trestle legs: rectangular oak frame w x h with an iron mesh
export function sieve(img, x, yb, w, h, o = {}) { const top = yb - o.leg - h;
  for (const lx of [x + 2, x + w - 6]) { cylV(img, lx, top + h, 4, o.leg, WD, 2); }
  box(img, x, top, w, 3, WD, 4, { hi: 1 }); box(img, x, top + h - 3, w, 3, WD, 3); box(img, x, top, 3, h, WD, 3); box(img, x + w - 3, top, 3, h, WD, 2);
  for (let j = 3; j < h - 3; j++) for (let i = 3; i < w - 3; i++) if (i % 3 === 0 || j % 3 === 0) img.px(x + i, top + j, I[i % 3 === 0 && j % 3 === 0 ? 4 : 2]); }
// set a finished scenery sprite (an Img or { img, flames }) into a big picture at (x, y); its flame points join `fl` shifted
export function put(img, r, x, y, fl) { const im = r.img || r; img.blit(im, x, y); if (fl && r.flames) for (const [fx, fy] of r.flames) fl.push([fx + x, fy + y]); return im; }

export { shade };
