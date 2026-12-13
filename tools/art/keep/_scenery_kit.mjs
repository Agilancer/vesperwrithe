// The Keep's scenery and large-piece kit: palette shorthands and the small painters every piece reaches for.
// Light from the upper right: tops +2, east faces +1, west faces and feet -1; round things are banded across their width.
// Master ramps only (tools/art/palette.mjs). Self-contained: it imports the shared brushes, nothing from another area.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, block, cylTone, E, Z, HP } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, block, cylTone, E, Z, HP };

export const Wd = E.wood, I = E.iron, St = E.stone, S = HP.steel, CP = E.carpet, G = E.gold, Lt = HP.leather, Hm = Z.helm, Rg = Z.ragB, Ea = E.earth,
  W = E.wax, FL = E.flame, DP = E.deep, BR = E.bronze, HL = E.hall, GB = Z.gambeson, BN = Z.bone, VD = E.verdigris, SK = E.sky, GL = E.glass, GG = E.glassG,
  GR = E.glassR, FS = Z.fleshC, HR = Z.hair, BT = Z.boot, TB = Z.tabard, HS = Z.hose, MS = E.mist, WA = E.water, RU = Z.rust, GS = E.grass, LF = E.leaf, BK = E.bark;
export const OL = St[0];
export const done = (img, o) => outline(img, OL, o);

// part-map shorthands
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const fl = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
// a part-map prop: fn(sh) draws the silhouette parts, parts renders them; ex(img, sh) paints details; then the outline
export function mk(w, h, fn, parts, ex) { const img = new Img(w, h), sh = new Shape(w, h); fn(sh); render(img, sh, parts); if (ex) ex(img, sh); return done(img); }
// a shape-only painter: returns the Img (no outline) so a piece can stack several
export const shp = (w, h, fn, parts) => { const im = new Img(w, h), sh = new Shape(w, h); fn(sh); render(im, sh, parts); return im; };
// paint a part-map onto an existing image
export const paint = (img, fn, parts) => { const sh = new Shape(img.w, img.h); fn(sh); render(img, sh, parts); return sh; };

const ct = cylTone;
// a vertical cylinder (post, column, bedpost, leg), banded across its width, lit east; grain(i,j) adds to the tone
export function postV(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (w > 1 ? ct((i + 0.5) / w) : 0) + (o.grain ? o.grain(i, j) : 0); if (j === 0) t += 1; if (j === h - 1) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a horizontal cylinder (beam, rail, a barrel on its side): banded top to bottom, lit on top
export function beamH(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, t = b + (h > 1 ? (v < 0.18 ? 1 : v < 0.45 ? 2 : v < 0.65 ? 1 : v < 0.88 ? 0 : -1) : 0); for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, t + (o.grain ? o.grain(i, j) : 0) - (i === 0 && w > 4 && !o.noEnd ? 1 : 0))); } return img; }
// oak boards with grain running the way the board runs: vertical or horizontal boards, a dark seam between, cluster grain
export function oak(img, x, y, w, h, b = 3, o = {}) { const bs = o.bs ?? 5, seed = o.seed ?? 1, vert = o.vert !== false, R = o.R || Wd;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = vert ? i : j, v = vert ? j : i, k = Math.floor(u / bs), pu = u - k * bs; let t = b + (hash(k, seed, 3) > 0.5 ? 0 : 1) - 1 + (hash(k, seed) > 0.7 ? 1 : 0);
    if (pu === 0) t -= 2; else if (pu === bs - 2 && bs > 3) t += 1; if (vert ? j === 0 : i === 0) t += 1;
    const g = Math.floor(v / 6 + hash(k, seed, 9) * 5); if (hash(k, g, seed + 5) > 0.8 && pu > 0 && pu < bs - 1) t -= 1; if (hash(k, Math.floor(v / 9), seed + 2) > 0.9) t += 1;
    img.px(x + i, y + j, idx(R, t)); } return img; }
// stone courses: blocks of varying length, lit top edge and east face, dark mortar
export function ashlar(img, x, y, w, h, o = {}) { const R = o.R || St, b = o.b ?? 3, ch = o.ch ?? 9, bw = o.bw ?? 17, seed = o.seed ?? 1;
  for (let c = 0, yy = 0; yy < h; c++, yy += ch) { const hh = Math.min(ch, h - yy); let xx = -Math.floor(hash(c, seed) * bw);
    while (xx < w) { const ww = bw - 4 + Math.floor(hash(c + xx, seed, 4) * 9), tone = b + (hash(xx, c, seed) > 0.66 ? 1 : hash(xx, c, seed) < 0.25 ? -1 : 0);
      for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const X = xx + i; if (X < 0 || X >= w) continue; let t = tone; if (j === hh - 1 || i === 0) t = b - 2; else if (j === 0) t = tone + 1; else if (i === ww - 1) t = tone - 1;
        if (j > 1 && j < hh - 1 && i > 1 && i < ww - 1 && hash(Math.floor(X / 3), Math.floor((j + c * ch) / 3), seed + 8) > 0.86) t -= 1;
        img.px(x + X, y + yy + j, idx(R, t)); }
      xx += ww; } } return img; }
// an iron strap across a rect with rivets
export function strap(img, x, y, w, h, b = 3, rv = 6) { block(img, x, y, w, h, I, b); if (w >= h) for (let i = 2; i < w - 1; i += rv) { img.px(x + i, y + (h >> 1), I[5]); img.px(x + i + 1, y + (h >> 1) + 1, I[1]); } else for (let j = 2; j < h - 1; j += rv) { img.px(x + (w >> 1), y + j, I[5]); img.px(x + (w >> 1) + 1, y + j + 1, I[1]); } }
export const rivets = (img, pts, R = I) => { for (const [x, y] of pts) { img.px(x, y, R[5]); img.px(x + 1, y + 1, R[1]); } };
// a pole from p0 to p1, w wide, lit on the upper-right side
export function rod(img, x0, y0, x1, y1, R = Wd, b = 3, w = 2) { const L = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.ceil(L * 1.5), ux = (x1 - x0) / L, uy = (y1 - y0) / L; let nx = -uy, ny = ux; if (nx - ny < 0) { nx = -nx; ny = -ny; }
  for (let s = 0; s <= n; s++) { const x = x0 + ux * L * s / n, y = y0 + uy * L * s / n; for (let k = 0; k < w; k++) { const o = k - (w - 1) / 2; img.px(Math.round(x + nx * o), Math.round(y + ny * o), idx(R, b + (k === w - 1 ? 1 : k === 0 && w > 1 ? -1 : 0))); } } return img; }
// a thin line with a tone (one pixel)
export const ln = (img, x0, y0, x1, y1, c) => img.line(x0, y0, x1, y1, c);
// a ring seen face-on: lit on its upper right, dark on its lower left; r is the outer radius, t its thickness
export function ringF(img, cx, cy, r, R = I, b = 3, t = 1) { for (let y = Math.floor(cy - r - 1); y <= Math.ceil(cy + r + 1); y++) for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r || d < r - t) continue; const l = ((x + 0.5 - cx) - (y + 0.5 - cy)) / (d * 1.41 + 0.01); img.px(x, y, idx(R, b + (l > 0.55 ? 2 : l > 0.1 ? 1 : l > -0.4 ? 0 : -1))); } return img; }
// cloth (banner, curtain, pennon): folds in three tones, trim at the hems; tails: 'swallow' | 'point' | 'flat' | 'scallop'
export function cloth(img, x, y, w, h, R, b, o = {}) { const tails = o.tails || 'flat', ph = o.ph ?? 0, per = o.per ?? 7, trim = o.trim, tl = tails === 'swallow' ? Math.round(w * 0.6) : Math.round(w / 2);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = j - (h - tl); let cut = false;
    if (tails === 'swallow') cut = d >= 0 && Math.abs(i + 0.5 - w / 2) < (d / tl) * (w / 2) * 0.55;
    else if (tails === 'point') cut = d > 0 && Math.abs(i + 0.5 - w / 2) > (1 - d / tl) * (w / 2);
    else if (tails === 'scallop') { const sw = o.sw ?? 8, u = ((i % sw) + 0.5) / sw - 0.5, dd = j - (h - sw / 2); cut = dd > 0 && dd > sw / 2 * (1 - 4 * u * u); }
    if (cut) continue;
    const f = Math.sin((i + ph + (o.sway ? Math.sin(j / 9) * o.sway : 0)) / per * Math.PI * 2); let t = b + (f > 0.55 ? 1 : f < -0.5 ? -1 : 0) - (j < 2 && !trim ? 1 : 0);
    if (trim && (j < 2 || (tails === 'flat' && j >= h - 2) || (o.sides && (i < 1 || i >= w - 1)))) { img.px(x + i, y + j, j === 0 || (o.sides && i === w - 1) ? trim[4] : trim[2]); continue; }
    img.px(x + i, y + j, idx(R, t)); } return img; }
// the castle's bell, small, on cloth or stone: tone b of ramp R
export const bellMark = (img, cx, y, R, b) => bellG(img, cx, y, R, b);
// a smaller bell (6 x 7), for cords and rods
const BELL6 = ['..xx..', '.xXXx.', '.xXXx.', 'xxXXxx', 'xxxxxX', '......', '..xX..'];
export function bellS(img, cx, y, R = BR, b = 4) { BELL6.forEach((row, j) => { for (let i = 0; i < 6; i++) { const ch = row[i]; if (ch !== '.') img.px(cx - 3 + i, y + j, idx(R, b + (ch === 'X' ? 1 : -(i < 2 ? 1 : 0)))); } }); }
// a rounded-end hook/peg driven into a wall (front view): dark socket and a lit end
export function peg(img, x, y, R = Wd, b = 3) { img.px(x, y, R[1]); img.px(x + 1, y, idx(R, b + 1)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); }
// a wicker or woven basket wall: cells in staggered rows, each cell lit on its top and east, dark gaps
export function woven(img, x, y, w, h, R, b, o = {}) { const cw = o.cw ?? 4, rh = o.rh ?? 2; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const row = Math.floor(j / rh), cx = (i + (row % 2) * (cw >> 1)) % cw, lj = j % rh; let t = b + (lj === 0 ? 1 : -1) + (cx === cw - 1 ? -1 : cx === 0 ? 1 : 0); if (lj === rh - 1 && cx === cw - 1) t = b - 2; img.px(x + i, y + j, idx(R, t)); } return img; }
// a flagon, tankard or jug as a turned shape: pts is a lathe profile [[y, halfWidth], ...] about cx
export function turned(img, cx, pts, R, b = 3, o = {}) { const sh = new Shape(img.w, img.h); sh.turn(cx, pts, 1); render(img, sh, { 1: { R, b, mode: 'cyl', ...o } }); return sh; }
// a bright rim/highlight line across a turned shape at row y (only where painted)
export function bandAt(img, y, x0, x1, R, b = 3) { for (let x = x0; x <= x1; x++) if (img.a(x, y)) img.px(x, y, idx(R, b + ct((x - x0 + 0.5) / (x1 - x0 + 1)))); }
// an iron hoop round a cylinder: rows y..y+h-1 from x0 to x1, banded
export function hoop(img, y, x0, x1, R = I, b = 3, h = 2) { for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) if (img.a(x, y + j)) img.px(x, y + j, idx(R, b + ct((x - x0 + 0.5) / (x1 - x0)) - (j === h - 1 ? 1 : 0))); }
// a small tassel hanging from (x, y): a knot, a skirt of strands
export function tassel(img, x, y, R = G, len = 5) { img.px(x, y, idx(R, 3)); img.px(x + 1, y, idx(R, 2)); for (let j = 1; j <= len; j++) { img.px(x - 1 + (j > 1 ? 0 : 1), y + j, idx(R, 2)); img.px(x, y + j, idx(R, 3)); img.px(x + 1, y + j, idx(R, j > 2 ? 2 : 3)); } }
// a nail / stud head, lit
export const nail = (img, x, y, R = I) => { img.px(x, y, R[4]); img.px(x + 1, y + 1, R[1]); };
// the engine's flame is the game's; a baked hot spot of embers for a fire bed: a row of coals in hard bands
export function coals(img, x0, x1, y, R = FL) { for (let x = x0; x < x1; x++) { const k = ((x - x0) >> 1) % 3; img.px(x, y, R[k === 0 ? 2 : k === 1 ? 1 : 3]); img.px(x, y + 1, R[k === 0 ? 1 : 0]); } }
