// The Gallowswood's prop kit: bark, leaf-mould, moss, rough-sawn plank, withy, canvas, lantern glass. Master ramps only, one light
// from the upper right (tops +2, east faces +1, west faces and feet -1), hard-edged bands, no single-pixel noise (clumps of 2 to 4 px).
import { Img, Shape, render, outline, chainV, chainS, cord, idx, hash, cylTone, flame, E, up, dn } from '../deco/_brush.mjs';
import { postV, beamH, oak, rod, ringF, rivets, blade } from '../aqueduct/_scenery_kit.mjs';
export { Img, Shape, render, outline, chainV, chainS, cord, idx, hash, cylTone, flame, E, up, dn, postV, beamH, oak, rod, ringF, rivets, blade };

export const LF = E.leaf, GR = E.grass, BK = E.bark, WD = E.wood, EA = E.earth, ST = E.stone, WA = E.water, MS = E.mist, CL = E.cloud, FL = E.flame, GO = E.gold,
  I = E.iron, WX = E.wax, HL = E.hall, VG = E.verdigris, DP = E.deep, SK = E.sky, MN = E.moon, GL = E.glass, BZ = E.bronze;
export const OL = LF[0];
export const done = (img, o) => outline(img, OL, o);
export const lerp = (a, b, t) => a + (b - a) * t;
const H = (x, y, s = 0) => hash(x, y, s);
export { H };

// a mask polygon shaded by distance to its edges: top band +2/+1, east edge +1, west and foot -1; o.tone(x, y, up, rt, lf, dn) adds
export function lump(img, pts, R, b, o = {}) {
  const sh = new Shape(img.w, img.h); sh.poly(pts, 1); const m = (x, y) => sh.get(x, y) === 1; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const [px, py] of pts) { x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); }
  for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(img.h - 1, Math.ceil(y1)); y++) for (let x = Math.max(0, Math.floor(x0)); x <= Math.min(img.w - 1, Math.ceil(x1)); x++) { if (!m(x, y)) continue;
    let u = 0, r = 0, l = 0, d = 0; while (u < 8 && m(x, y - 1 - u)) u++; while (r < 6 && m(x + 1 + r, y)) r++; while (l < 6 && m(x - 1 - l, y)) l++; while (d < 4 && m(x, y + 1 + d)) d++;
    let t = b; if (u < (o.band ?? 2)) t += o.hi ?? 2; else if (u < (o.band ?? 2) + 2) t += 1; else if (r < 2) t += 1; if (l < 2) t -= 1; if (d < 2) t -= 1; if (o.tone) t += o.tone(x, y, u, r, l, d) || 0;
    img.px(x, y, idx(R, t)); }
  return img; }
// an irregular rock outline: flat foot, a bumpy dome
export function rockPts(cx, yb, w, h, seed = 1, o = {}) { const n = o.n ?? 7, pts = [[cx - w / 2, yb]];
  for (let i = 0; i <= n; i++) { const t = i / n, dome = Math.pow(Math.sin(Math.min(1, Math.max(0, t)) * Math.PI), o.pow ?? 0.55), jit = 0.78 + 0.22 * H(i, seed, 3); pts.push([cx - w / 2 + w * t, yb - Math.max(1.5, h * dome * jit * (o.flat ? 0.82 : 1))]); }
  pts.push([cx + w / 2, yb]); return pts; }
// a lichen boulder: facets, a crack, moss clumps on the lit crown
export function rock(img, cx, yb, w, h, seed = 1, o = {}) { const R = o.R || ST, b = o.b ?? 3;
  lump(img, rockPts(cx, yb, w, h, seed, o), R, b, { tone: (x, y, u, r, l, d) => (H(x >> 2, y >> 2, seed + 7) > 0.8 ? -1 : 0) });
  if (!o.bare) { for (let k = 0; k < Math.max(1, w / 22); k++) { let x = Math.round(cx - w / 2 + w * (0.25 + 0.5 * H(k, seed, 5))), y = Math.round(yb - h * 0.9); while (y < yb - 2 && !img.a(x, y)) y++;
      for (let j = 0; j < 7; j++) { if (!img.a(x + (j >> 1), y + 1 + j)) break; img.px(x + (j >> 1), y + 1 + j, R[Math.max(0, b - 2)]); } }
    mossCrown(img, cx - w / 2, cx + w / 2, seed + 1, o.moss ?? 0.5, 2); }
  return img; }
// moss cushions on whatever top surface the picture has: clumps two px wide, lit crest GR 4
export function mossCrown(img, x0, x1, seed = 1, dens = 0.6, depth = 2, R = GR) { for (let x = Math.floor(x0); x < x1; x++) { if (H(x >> 1, seed, 2) > dens) continue; let y = 0; while (y < img.h && !img.a(x, y)) y++; if (y >= img.h) continue;
    const dp = depth + (H(x >> 2, seed, 6) > 0.6 ? 1 : 0); for (let j = 0; j < dp; j++) if (img.a(x, y + j)) img.px(x, y + j, R[j === 0 ? 4 : j === 1 ? 3 : 2]); } return img; }
// moss down a face (a drape), top to bottom, columns of two
export function mossSide(img, x0, x1, y0, y1, seed = 1, dens = 0.5, R = GR, b = 3) { for (let x = Math.floor(x0); x <= x1; x++) { if (H(x >> 1, seed, 4) > dens) continue; const len = 3 + Math.floor(H(x >> 1, seed, 8) * (y1 - y0) * 0.5);
    for (let j = 0; j < len; j++) if (img.a(x, y0 + j)) img.px(x, y0 + j, R[j === 0 ? b + 1 : j < len - 2 ? b : b - 1]); } return img; }
// dark leaf-litter and shade at the foot so the thing sits in the ground (run before done)
export function foot(img, x0, x1, yb = img.h, seed = 1, rows = 2) { for (let x = Math.floor(x0); x < x1; x++) for (let j = 1; j <= rows; j++) { if (img.a(x, yb - j)) continue; const h = H(x >> 1, seed, 11 + j); if (h < 0.7) img.px(x, yb - j, h < 0.25 ? GR[1] : h < 0.5 ? EA[2] : LF[2]); } return img; }

// a vertical bark column with a flared foot: top y, foot yb, widths, plates of bark with broken dark fissures, a moon rim on the right
export function trunkV(img, cx, yTop, yb, wTop, wBot, o = {}) { const R = o.R || BK, b = o.b ?? 2, seed = o.seed ?? 1, flare = o.flare ?? 0.4;
  for (let y = yTop; y < yb; y++) { const t = (y - yTop) / Math.max(1, yb - yTop - 1), fl = Math.max(0, (t - (1 - flare * 0.35)) / (flare * 0.35)), w = lerp(wTop, wBot, t * 0.6) + fl * fl * (wBot * 0.35), lean = Math.round((o.lean ?? 0) * (1 - t) * (1 - t));
    const x0 = Math.round(cx + lean - w / 2), x1 = Math.round(cx + lean + w / 2);
    for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let tn = b + cylTone(u);
      const pl = Math.floor((x - x0) / 5), ph = Math.floor((y + H(pl, seed, 3) * 9) / 7); if ((x - x0) % 5 === 0 && x > x0 && H(pl, ph, seed) > 0.28) tn -= 1; else if ((x - x0) % 5 === 4 && H(pl, ph, seed + 1) > 0.5) tn += 0;
      if (y === yTop && !o.open) tn += 1; if (o.scar && H(x >> 1, y >> 2, seed + 9) > 0.93) tn -= 1; img.px(x, y, idx(R, tn)); } }
  return img; }
// a horizontal log, diameter d: banded across its height, bark grain along it; ends 'cut' (pale wood, rings), 'broken' (splintered) or 'round'
export function logH(img, x, y, l, d, o = {}) { const R = o.R || BK, b = o.b ?? 2, seed = o.seed ?? 1;
  for (let i = 0; i < l; i++) { const edge = (o.endL === 'round' && i < 2) || (o.endR === 'round' && i >= l - 2), tr = edge ? 1 : 0, ysh = o.sag ? Math.round(Math.sin(i / l * Math.PI) * -o.sag) : 0;
    for (let j = tr; j < d - tr; j++) { const v = (j + 0.5) / d; let t = b + (v < 0.14 ? 2 : v < 0.4 ? 1 : v < 0.7 ? 0 : v < 0.88 ? -1 : -2);
      const gr = Math.floor((i + H(j, seed, 1) * 13) / 9); if (H(j, gr, seed) > 0.82 && v > 0.2 && v < 0.85) t -= 1; if (v < 0.5 && H(j >> 1, (i + 4) >> 3, seed + 3) > 0.9) t += 0;
      img.px(x + i, y + j + ysh, idx(R, t)); } }
  const cut = (xx, dir, kind) => { if (kind === 'cut') for (let k = 0; k < 3; k++) for (let j = 0; j < d; j++) { const e = k === 0 ? 3 : 4; if (img.a(xx + dir * k, y + j)) img.px(xx + dir * k, y + j, idx(WD, e + (j < d * 0.3 ? 1 : j > d * 0.8 ? -1 : 0) - (k === 2 ? 1 : 0))); }
  };
  cut(x, 1, o.endL); cut(x + l - 1, -1, o.endR);
  if (o.endL === 'broken') for (let j = 0; j < d; j++) { const c = Math.round(H(j >> 1, seed, 14) * 4); for (let k = 0; k < c; k++) img.px(x + k, y + j, 0); }
  if (o.endR === 'broken') for (let j = 0; j < d; j++) { const c = Math.round(H(j >> 1, seed, 15) * 4); for (let k = 0; k < c; k++) img.px(x + l - 1 - k, y + j, 0); }
  return img; }
// a cut face seen flat-on (log ends in a stack, a stump top from the front): rings of pale wood
export function disc(img, cx, cy, r, o = {}) { const R = o.R || WD, b = o.b ?? 4;
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const dd = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (dd > r) continue;
    const ring = Math.floor(dd / (o.ring ?? 2)); let t = b - (ring % 2) + (dd > r - 1 ? -1 : 0); if (dd < 1.5) t -= 2; if ((x + 0.5 - cx) - (y + 0.5 - cy) > r * 0.9) t += 1; img.px(x, y, idx(R, t)); } return img; }
// a thick tapering limb from (x0, y0) to (x1, y1), widths w0 to w1; lit on its upper-right flank
export function limb(img, x0, y0, x1, y1, w0, w1, R = BK, b = 2) { const L = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.ceil(L * 2), ux = (x1 - x0) / L, uy = (y1 - y0) / L; let nx = -uy, ny = ux; if (nx - ny < 0) { nx = -nx; ny = -ny; }
  for (let s = 0; s <= n; s++) { const t = s / n, w = lerp(w0, w1, t), cx = x0 + ux * L * t, cy = y0 + uy * L * t, k = Math.max(1, Math.round(w));
    for (let i = 0; i < k; i++) { const o = i - (k - 1) / 2, u = (i + 0.5) / k; img.px(Math.round(cx + nx * o), Math.round(cy + ny * o), idx(R, b + (k > 2 ? cylTone(u) : i === k - 1 ? 1 : 0))); } } return img; }
// a stroke of rope or withy
export const rope = (img, x0, y0, x1, y1, sag = 0, b = 3, R = WD) => cord(img, x0, y0, x1, y1, R, b, sag);
// blades of grass or reed: n of them across `spread`, heights h*(0.6..1), lean
export function blades(img, x, yb, n, h, spread, o = {}) { const R = o.R || GR, b = o.b ?? 3, seed = o.seed ?? 1;
  for (let k = 0; k < n; k++) { const t = n === 1 ? 0.5 : k / (n - 1), bx = Math.round(x - spread / 2 + spread * t + (H(k, seed, 2) - 0.5) * 3), hh = Math.round(h * (0.55 + 0.45 * H(k, seed, 5))), lean = Math.round(((t - 0.5) * 2 * (o.fan ?? 8)) + (H(k, seed, 7) - 0.5) * 5 + (o.lean ?? 0));
    blade(img, bx, yb, hh, lean, b + (H(k, seed, 9) > 0.7 ? 1 : 0), R); } return img; }
// a fern or bracken frond: a stem arching by `lean`, leaflets in pairs getting shorter, drooping a touch; lit on the right
export function frond(img, x, yb, h, lean, o = {}) { const R = o.R || GR, b = o.b ?? 3, ll = o.ll ?? 7, step = o.step ?? 2;
  for (let j = 0; j < h; j++) { const t = j / h, sx = Math.round(x + lean * t * t), sy = yb - 1 - j; img.px(sx, sy, R[Math.max(0, b - 1)]);
    if (j > h * 0.12 && j % step === 0) { const len = Math.max(1, Math.round(ll * (1 - t) * (t < 0.2 ? 0.5 + t * 2.5 : 1) + 1)); const dir = lean < 0 ? -1 : 1;
      for (let s = -1; s <= 1; s += 2) for (let k = 1; k <= len; k++) { const px = sx + s * k, py = sy + Math.round(k * (o.droop ?? 0.35) - (1 - t) * 0.5 * k * 0.4); img.px(px, py, R[b + (s > 0 ? 1 : (k > len - 2 ? 0 : -1)) + (k === len ? -1 : 0)]); } } }
  return img; }
// a mushroom: cap width cw, stem height sh; red-brown cap on a wax stem; lit upper right
export function mush(img, cx, yb, cw, sh, o = {}) { const R = o.R || EA, b = o.b ?? 4, sw = o.sw ?? 2;
  for (let j = 0; j < sh; j++) for (let i = 0; i < sw; i++) img.px(cx - (sw >> 1) + i, yb - 1 - j, WX[i === sw - 1 ? 2 : 1]);
  const ch = Math.max(2, Math.round(cw * 0.45)), top = yb - sh - ch;
  for (let j = 0; j < ch; j++) { const t = (j + 0.5) / ch, hw = (cw / 2) * Math.sqrt(1 - Math.pow(1 - t, 2)) + (j === ch - 1 ? 0.5 : 0); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + (j === 0 ? 1 : 0) + (u > 0.65 ? 1 : u < 0.22 ? -1 : 0); if (j === ch - 1) tn -= 2; img.px(x, top + j, idx(R, tn)); } }
  if (cw >= 6) img.px(cx + 1, top + 1, WX[2]); }
// lantern: iron cap, glass with a bright core, base. cx centre, top y; returns the flame point
export function lantern(img, cx, y, w = 8, h = 14) { const x0 = cx - (w >> 1), x1 = x0 + w - 1, bot = y + h - 3;
  for (let j = 0; j < 3; j++) for (let x = x0 + 1 + (2 - j); x < x1 - (2 - j) + 1; x++) img.px(x, y + j, I[j === 0 ? 5 : x > cx ? 4 : 3]);
  for (let x = x0; x <= x1; x++) { img.px(x, y + 3, I[x > cx ? 5 : 3]); }
  for (let j = y + 4; j < bot; j++) for (let x = x0; x <= x1; x++) { if (x === x0 || x === x1) { img.px(x, j, I[x === x1 ? 4 : 2]); continue; } const dx = Math.abs(x - cx), dy = Math.abs(j - (y + 4 + bot) / 2), d = dx * 0.9 + dy * 0.6; img.px(x, j, FL[d < 1.4 ? 4 : d < 2.6 ? 3 : d < 3.6 ? 2 : 1]); }
  for (let x = x0; x <= x1; x++) { img.px(x, bot, I[x > cx ? 4 : 2]); img.px(x, bot + 1, I[1]); }
  for (let x = x0 + 1; x < x1; x++) img.px(x, bot + 2, I[2]); return [cx, Math.round((y + 4 + bot) / 2)]; }
// a still campfire flame, for the baked picture (the game lights it)
export function fire(img, cx, yb, h) { flame(img, cx, yb, h, FL); flame(img, cx - Math.round(h * 0.3), yb, Math.round(h * 0.6), FL); }
// weathered plank board, horizontal: x, y, w, h
export function board(img, x, y, w, h, b = 3, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = (j + 0.5) / h; let t = b + (h > 1 ? (v < 0.25 ? 1 : v < 0.6 ? 0 : -1) : 0); const g = Math.floor((i + H(j, seed, 2) * 17) / 11); if (H(j, g, seed + 4) > 0.8 && h > 2) t -= 1; if (i === w - 1 && !o.flat) t += 1; if (j === 0 && h > 2) t += 1; img.px(x + i, y + j, idx(o.R || WD, t)); } }
// a squared or rough post, vertical, with grain
export function post(img, x, y, w, h, b = 3, o = {}) { const seed = o.seed ?? 1; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (w > 1 ? cylTone((i + 0.5) / w) : 0); if (H(i, Math.floor((j + H(i, seed, 1) * 9) / 8), seed) > 0.8) t -= 1; if (j === 0) t += 1; img.px(x + i, y + j, idx(o.R || WD, t)); } }
// a bag/sack lump: base tone R,b; folds; tied neck
export function sackB(img, cx, yb, w, h, R = HL, b = 3, seed = 1) { const pts = [[cx - w / 2 + 1, yb], [cx - w / 2, yb - h * 0.35], [cx - w * 0.36, yb - h * 0.75], [cx - w * 0.14, yb - h * 0.8], [cx - w * 0.16, yb - h * 0.97], [cx + w * 0.16, yb - h * 0.97], [cx + w * 0.14, yb - h * 0.8], [cx + w * 0.36, yb - h * 0.75], [cx + w / 2, yb - h * 0.35], [cx + w / 2 - 1, yb]];
  lump(img, pts, R, b, { band: 2, tone: (x, y, u, r, l, d) => (((x - cx + 40) >> 2) % 3 === 0 && y > yb - h * 0.7 && u > 3 ? -1 : 0) });
  const ny = Math.round(yb - h * 0.8); for (let x = Math.round(cx - w * 0.17); x < Math.round(cx + w * 0.17); x++) { img.px(x, ny, WD[2]); img.px(x, ny + 1, WD[3]); } return img; }
// a canvas ramp: grey-lit hall tones with stone shadow
export const CV = [HL[2], ST[2], HL[3], HL[4], HL[5], ST[5]];
// quick sprite from rows: '.' empty, chars index a palette object
export function rows(img, x, y, rs, pal) { rs.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined && r[i] !== '.') img.px(x + i, y + j, c); } }); return img; }
export const mk = (w, h, fn, raw) => { const img = new Img(w, h); const r = fn(img); if (raw) return img; return r && r.img ? { img: done(r.img), flames: r.flames } : done(img); };
// a leaf or moss clump: ragged ellipse, hard bands, lit top-right (R ramp, base tone b)
export function clump(img, cx, cy, rx, ry, R = GR, b = 3, seed = 1) { for (let y = Math.floor(cy - ry - 1); y <= Math.ceil(cy + ry + 1); y++) for (let x = Math.floor(cx - rx - 1); x <= Math.ceil(cx + rx + 1); x++) {
  const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, e = 1 + (H(x >> 1, y >> 1, seed) - 0.5) * 0.45; if (u * u + v * v > e) continue; const l = u * 0.5 - v * 0.7; img.px(x, y, idx(R, b + (l > 0.55 ? 1 : l < -0.45 ? -1 : 0))); } return img; }
// a bracket fungus (shelf) growing from a trunk on its LEFT edge: domed top falling to the rim, flat gilled underside; dir -1 mirrors
export function shelfF(img, x, y, w, h, b = 4, dir = 1) { for (let i = 0; i < w; i++) { const ch = Math.max(2, Math.round(h * (1 - Math.pow(i / w, 1.8)))), xx = dir > 0 ? x + i : x - i;
  for (let j = 0; j < ch; j++) { const yy = y + h - 1 - j; let t = b + (j === ch - 1 ? 1 : 0) + (i >= w - 2 ? -1 : 0) + (j < 1 ? -3 : 0); if (j === 0 && i > 1 && i < w - 1) { img.px(xx, yy + 0, WX[0]); continue; } if (i % 4 === 3 && j === ch - 2) t -= 1; img.px(xx, yy, idx(EA, t)); } if (i === w - 1) img.px(xx, y + h - 2, WX[1]); } return img; }
// a stave barrel standing: centre cx, top y, width w, height h; bulged, iron hoops; o.water draws a rain-filled open top (seen from a little above)
export function barrelV(img, cx, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, hoops = o.hoops || [2, Math.round(h * 0.3), Math.round(h * 0.68), h - 4], top = o.water ? 3 : 0;
  for (let j = 0; j < h; j++) { const t = (j + 0.5) / h, hw = (w / 2) * (0.88 + 0.12 * Math.sin(t * Math.PI)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u); if ((x - x0) % 5 === 0 && x > x0) tn -= 1; if (j === 0) tn += 1; if (j === h - 1) tn -= 1; if (H(x - x0, j >> 3, (o.seed ?? 1)) > 0.9) tn -= 1; img.px(x, y + j, idx(R, tn)); } }
  for (const hy of hoops) for (let j = 0; j < 2; j++) { const t = (hy + j + 0.5) / h, hw = (w / 2) * (0.88 + 0.12 * Math.sin(t * Math.PI)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, y + hy + j, idx(o.hoopR || I, 2 + (j === 0 ? 1 : 0) + (u > 0.62 ? 1 : u < 0.2 ? -1 : 0))); } }
  if (o.water) { const hw = (w / 2) * 0.9; for (let j = 0; j < 4; j++) { const e = hw * (j === 0 || j === 3 ? 0.82 : 1); for (let x = Math.round(cx - e); x < Math.round(cx + e); x++) { const rim = j === 0 || j === 3 || x < Math.round(cx - e) + 1 || x >= Math.round(cx + e) - 1; img.px(x, y - 1 + j, rim ? idx(R, j === 3 ? b : b + 2) : WA[j === 1 ? 2 : 3]); } } img.px(Math.round(cx + 2), y, GL[3]); img.px(Math.round(cx + 3), y, GL[4]); } }
