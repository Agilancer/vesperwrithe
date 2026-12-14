// Bellmourn's prop kit: plaster and oak, slate and clay, wicker, canvas, lantern glass. Master ramps only, one light from the upper right
// (tops +2, east faces +1, west faces and feet -1), hard-edged bands, no single-pixel noise.
import { Img, Shape, render, outline, chainV, chainS, cord, planks, idx, hash, block, cylTone, flame, E, Z, HP, up, dn } from '../deco/_brush.mjs';
import { postV, beamH, oak, rod, ringF, rivets, blade } from '../aqueduct/_scenery_kit.mjs';
export { Img, Shape, render, outline, chainV, chainS, cord, planks, idx, hash, block, cylTone, flame, E, Z, HP, up, dn, postV, beamH, oak, rod, ringF, rivets, blade };

export const PL = E.hall, ST = E.stone, DP = E.deep, WD = E.wood, BK = E.bark, I = E.iron, FL = E.flame, GO = E.gold, GL = E.glass, GR = E.grass, LF = E.leaf,
  EA = E.earth, CP = E.carpet, SK = E.sky, CL = E.cloud, MN = E.moon, BZ = E.bronze, WX = E.wax, WA = E.water, MB = E.marble, GG = E.glassG;
export const OL = ST[0];
export const done = (img, o) => outline(img, OL, o);
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const fl = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
// a part-map prop: fn(sh) draws the silhouette parts, parts renders them, ex(img, sh) paints details; then the outline
export function mk(w, h, fn, parts, ex, o) { const img = new Img(w, h), sh = new Shape(w, h); fn(sh); render(img, sh, parts); if (ex) ex(img, sh); return done(img, o); }

// a lit rectangle of one ramp: top row +hi, east column +1, west column -1, bottom -1
export function slab(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0 && !o.flatTop) t += o.hi ?? 2; else if (i === w - 1 && !o.flatSide) t += 1; if (j === h - 1) t -= 1; else if (i === 0 && !o.flatSide) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// wood, grain along the board (horizontal boards by default), seams between boards
export function boards(img, x, y, w, h, o = {}) { return oak(img, x, y, w, h, o.b ?? 3, { vert: !!o.vert, bs: o.bs ?? 5, seed: o.seed ?? 1, R: o.R || WD }); }
// a cast-iron or wrought band
export function band(img, x0, x1, y, h = 2, R = I, b = 3) { for (let j = 0; j < h; j++) for (let x = x0; x <= x1; x++) img.px(x, y + j, idx(R, b + (j === 0 ? 1 : j === h - 1 ? -1 : 0) + (x === x1 ? 1 : 0))); }
// a vertical iron strap
export function strap(img, x, y0, y1, w = 2, R = I, b = 3) { for (let y = y0; y <= y1; y++) for (let i = 0; i < w; i++) img.px(x + i, y, idx(R, b + (i === w - 1 ? 1 : i === 0 && w > 1 ? -1 : 0))); }

// a barrel standing: centre cx, top y, width w, height h; staves, bulge, hoops at the given rows
export function barrel(img, cx, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, hoops = o.hoops || [2, h - 4, Math.round(h * 0.3), Math.round(h * 0.68)], HR = o.hoopR || I;
  for (let j = 0; j < h; j++) { const t = (j + 0.5) / h, hw = (w / 2) * (0.88 + 0.12 * Math.sin(t * Math.PI)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u); if (j === 0) tn += 1; if (j === h - 1) tn -= 1; if ((x - x0) % 5 === 0 && x > x0) tn -= 1; img.px(x, y + j, idx(R, tn)); } }
  for (const hy of hoops) for (let j = 0; j < 2; j++) { const t = (hy + j + 0.5) / h, hw = (w / 2) * (0.88 + 0.12 * Math.sin(t * Math.PI)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, y + hy + j, idx(HR, 3 + (j === 0 ? 1 : 0) + (u > 0.6 ? 1 : u < 0.2 ? -1 : 0))); } } }
// a barrel on its side: left x, top y, length l, diameter d (staves run left-right)
export function barrelSide(img, x, y, l, d, o = {}) { const R = o.R || WD, b = o.b ?? 3;
  for (let i = 0; i < l; i++) { const t = (i + 0.5) / l, hh = (d / 2) * (0.86 + 0.14 * Math.sin(t * Math.PI)), y0 = Math.round(y + d / 2 - hh), y1 = Math.round(y + d / 2 + hh);
    for (let yy = y0; yy < y1; yy++) { const v = (yy + 0.5 - y0) / (y1 - y0); let tn = b + (v < 0.2 ? 2 : v < 0.45 ? 1 : v < 0.7 ? 0 : -1); if (i === 0) tn -= 1; if (i === l - 1) tn += 1; if ((yy - y0) % 5 === 4) tn -= 1; img.px(x + i, yy, idx(R, tn)); } }
  for (const hx of o.hoops || [3, l - 6, Math.round(l * 0.3), Math.round(l * 0.68)]) for (let k = 0; k < 2; k++) { const t = (hx + k + 0.5) / l, hh = (d / 2) * (0.86 + 0.14 * Math.sin(t * Math.PI)); for (let yy = Math.round(y + d / 2 - hh); yy < Math.round(y + d / 2 + hh); yy++) { const v = (yy - y) / d; img.px(x + hx + k, yy, I[3 + (k === 1 ? 1 : 0) + (v < 0.3 ? 1 : v > 0.8 ? -1 : 0)]); } } }
// a spoked cart wheel face-on: centre, outer radius, tyre of iron, spokes, hub
export function cartWheel(img, cx, cy0, r, o = {}) { const sp = o.spokes ?? 8, rot = o.rot ?? 0.3, th = o.rim ?? 3;
  for (let y = Math.floor(cy0 - r - 1); y <= cy0 + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy0), l = ((x + 0.5 - cx) - (y + 0.5 - cy0)) / (d * 1.41 + 0.01); if (d > r) continue;
    if (d > r - 1) img.px(x, y, I[l > 0.2 ? 4 : 2]); else if (d > r - 1 - th) img.px(x, y, idx(WD, 3 + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0))); }
  for (let k = 0; k < sp; k++) { const a = rot + k * Math.PI * 2 / sp, c = Math.cos(a), s = Math.sin(a), lit = (c - s) > 0;
    for (let t = 2.5; t < r - 1 - th + 0.5; t += 0.5) { const x = Math.round(cx + c * t - 0.5), y = Math.round(cy0 + s * t - 0.5); img.px(x, y, WD[lit ? 4 : 2]); if (Math.abs(c) < 0.8) img.px(x + 1, y, WD[lit ? 3 : 2]); } }
  for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (x * x + y * y <= 5) img.px(Math.round(cx - 0.5) + x, Math.round(cy0 - 0.5) + y, x - y > 0 ? WD[5] : WD[2]);
  img.px(Math.round(cx - 0.5), Math.round(cy0 - 0.5), I[4]); }
// wicker: woven bands in two tones with stake gaps
export function wicker(img, x, y, w, h, b = 3, R = WD) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const course = j % 3, wv = (i + (Math.floor(j / 3) % 2) * 2) % 4; let t = b + (course === 0 ? 1 : course === 2 ? -1 : 0) + (wv < 2 ? 0 : -1); if (i === w - 1) t += 1; if (i === 0) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
// a sack of cloth: silhouette parts + folds; cx centre, top y, width w, height h
export function sack(img, cx, y, w, h, R = EA, b = 4, o = {}) { const hw = w / 2;
  for (let j = 0; j < h; j++) { const t = j / h; let half = t < 0.18 ? hw * (0.38 + t * 1.2) : t < 0.55 ? hw * (0.6 + (t - 0.18) * 1.1) : hw * (1 - (t - 0.55) * 0.18); half = Math.min(hw, half);
    const x0 = Math.round(cx - half), x1 = Math.round(cx + half); for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - half)) / (2 * half); let tn = b + cylTone(u); if (j === h - 1) tn -= 1; if (o.fold && (x - x0 + j) % 6 === 3 && j > 4) tn -= 1; img.px(x, y + j, idx(R, tn)); } }
  const ny = Math.round(h * 0.2); for (let x = Math.round(cx - hw * 0.42); x < Math.round(cx + hw * 0.42); x++) { img.px(x, y + ny, idx(R, b - 2)); img.px(x, y + ny + 1, idx(R, b - 1)); }
  if (o.top !== false) for (let x = Math.round(cx - hw * 0.32); x < Math.round(cx + hw * 0.32); x++) { img.px(x, y, idx(R, b + 1)); img.px(x, y + 1, idx(R, b)); } }
// a ball of produce: lit upper right
export function ball(img, cx, cy0, r, R, b) { for (let y = Math.floor(cy0 - r); y <= Math.ceil(cy0 + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy0) / r; if (u * u + v * v > 1) continue; const l = u * 0.55 - v * 0.55 + Math.sqrt(Math.max(0, 1 - u * u - v * v)) * 0.6; img.px(x, y, idx(R, b + (l > 0.78 ? 1 : l > 0.35 ? 0 : -1))); } }
// a lantern: iron cap, four glass lights of warm glow with a bright core, iron base. cx centre, top y. returns the flame point.
export function lantern(img, cx, y, w = 9, h = 15, o = {}) { const x0 = cx - (w >> 1), x1 = x0 + w - 1, top = y + 4, bot = y + h - 3;
  for (let j = 0; j < 4; j++) for (let x = x0 + 1 + (3 - j); x < x1 - (3 - j); x++) img.px(x, y + j, I[j === 0 ? 5 : x > cx ? 4 : 3]);
  for (let x = x0; x <= x1; x++) { img.px(x, top - 1, I[x > cx ? 5 : 4]); img.px(x, top, I[2]); }
  for (let j = top + 1; j < bot; j++) for (let x = x0; x <= x1; x++) { const edge = x === x0 || x === x1, mid = x === cx;
    if (edge || mid) img.px(x, j, I[x === x1 ? 4 : 2]); else { const dx = Math.abs(x - cx), dy = Math.abs(j - (top + bot) / 2), d = dx * 0.9 + dy * 0.7; img.px(x, j, FL[d < 1.6 ? 4 : d < 3 ? 3 : d < 4.4 ? 2 : 1]); } }
  for (let x = x0; x <= x1; x++) { img.px(x, bot, I[x > cx ? 4 : 2]); img.px(x, bot + 1, I[1]); }
  for (let x = x0 + 1; x < x1; x++) img.px(x, bot + 2, I[2]);
  return [cx, Math.round((top + bot) / 2)]; }
// a bracket arm: iron bar from the wall (x0, y0) out to (x1, y0) with a diagonal stay down to (x0, y0 + drop)
export function bracket(img, x0, y0, x1, drop = 8) { for (let x = x0; x <= x1; x++) { img.px(x, y0, I[5]); img.px(x, y0 + 1, I[3]); } for (let k = 0; k <= drop; k++) { const x = x0 + Math.round(k * (x1 - x0) * 0.7 / drop); img.px(x, y0 + 1 + k, I[3]); img.px(x + 1, y0 + 1 + k, I[4]); } }
// scrolled end of a bracket: a small curl
export function curl(img, x, y) { img.px(x, y, I[4]); img.px(x + 1, y, I[5]); img.px(x + 2, y + 1, I[4]); img.px(x + 2, y + 2, I[3]); img.px(x + 1, y + 3, I[3]); img.px(x, y + 2, I[2]); }
// a bell, side-on, lit upper right: cx centre, top y, width w, height h, ramp R
export function bell(img, cx, y, w, h, R = BZ, b = 4) { for (let j = 0; j < h; j++) { const t = j / h, hw = (w / 2) * (t < 0.12 ? 0.35 : t < 0.7 ? 0.55 + (t - 0.12) * 0.55 : 0.88 + (t - 0.7) * 0.4); const x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u) + (t > 0.9 ? -1 : 0); if (t > 0.78 && t < 0.86) tn -= 1; if (j === 0) tn += 1; img.px(x, y + j, idx(R, tn)); } } }
// cloth in folds: three tones, falling folds. x, y, w, h; R ramp; b base
export function cloth(img, x, y, w, h, R, b, o = {}) { const fw = o.fw ?? 5; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = Math.floor((i + (o.sh ?? 0)) / fw), p = (i + (o.sh ?? 0)) - k * fw; let t = b + (p < 1 ? -1 : p < 3 ? 0 : 1); if ((k + (o.alt ?? 0)) % 2) t += 0; if (j === h - 1) t -= 1; if (i === w - 1) t += 0; img.px(x + i, y + j, idx(R, t)); } }
// a long stroke of a given colour (thickness 1)
export const ln = (img, x0, y0, x1, y1, c) => { img.line(x0, y0, x1, y1, c); };
// tapering diagonal board / pole of w px, lit upper right
export const pole = (img, x0, y0, x1, y1, R = WD, b = 3, w = 2) => rod(img, x0, y0, x1, y1, R, b, w);
// a small fish: side-on, w long, head to the left
export function fish(img, x, y, w, R = ST, b = 5) { const h = Math.max(3, Math.round(w / 3.4)); for (let i = 0; i < w; i++) { const t = i / w, hh = Math.round(h * (t < 0.25 ? 0.6 + t * 1.2 : t < 0.7 ? 1 : 1 - (t - 0.7) * 1.1)); for (let j = -hh >> 1; j <= hh >> 1; j++) { const v = (j + hh / 2) / hh; img.px(x + i, y + j, idx(R, b + (v < 0.3 ? 1 : v > 0.75 ? 1 : -1))); } }
  img.px(x + 1, y - 1, DP[0]); for (let k = 0; k < 3; k++) { img.px(x + w + k, y - k, idx(R, b - 1)); img.px(x + w + k, y + k, idx(R, b - 1)); } }
