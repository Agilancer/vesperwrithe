// Helpers for the Armoury's large scenery: stone courses, oak, iron work, cloth, steel and the set-piece parts.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, E, Z, HP } from '../deco/_brush.mjs';
import { block } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, block, E, Z, HP };
export const Wd = E.wood, I = E.iron, St = E.stone, S = HP.steel, CP = E.carpet, G = E.gold, Lt = HP.leather, Hm = Z.helm, Rg = Z.ragB, Ea = E.earth, W = E.wax, FL = E.flame, Pl = Z.helm, BR = E.bronze, DP = E.deep, HL = E.hall, Rp = Z.gambeson, Bn = Z.bone, SM = E.mist;
export const OL = St[0];
export const done = (img, o) => outline(img, OL, o);
const ct = (u) => (u < 0.1 ? -2 : u < 0.26 ? -1 : u < 0.56 ? 0 : u < 0.8 ? 1 : u < 0.92 ? 2 : 0);
export const mk = (w, h, fn) => { const im = new Img(w, h); fn(im); return im; };
export const shp = (w, h, fn, parts) => { const im = new Img(w, h), sh = new Shape(w, h); fn(sh); render(im, sh, parts); return im; };
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const fl = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
export const mail = (x, y) => (y % 3 === 0 && (x + Math.floor(y / 3)) % 3 !== 0 ? -1 : 0);
// a vertical cylinder (post, column, barrel stave), banded across its width, lit east
export function postV(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + ct((i + 0.5) / w) + (o.grain ? o.grain(i, j) : 0); if (j === 0) t += 1; if (j === h - 1) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a horizontal cylinder (beam, barrel on its side): banded top to bottom, lit on top
export function beamH(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, t = b + (v < 0.18 ? 1 : v < 0.45 ? 2 : v < 0.65 ? 1 : v < 0.88 ? 0 : -1); for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, t + (o.grain ? o.grain(i, j) : 0) + (i === w - 1 ? 0 : 0) - (i === 0 && w > 4 ? 1 : 0))); } return img; }
// oak with grain: vertical or horizontal boards, a dark seam between, cluster grain
export function oak(img, x, y, w, h, b = 3, o = {}) { const bs = o.bs ?? 5, seed = o.seed ?? 1, vert = o.vert !== false;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = vert ? i : j, v = vert ? j : i, k = Math.floor(u / bs), pu = u - k * bs; let t = b + (hash(k, seed, 3) > 0.5 ? 0 : 1) - 1 + (hash(k, seed) > 0.7 ? 1 : 0);
    if (pu === 0) t -= 2; else if (pu === bs - 1) t += 0; else if (pu === bs - 2 && bs > 3) t += 1; if (vert ? j === 0 : i === 0) t += 1;
    const g = Math.floor(v / 6 + hash(k, seed, 9) * 5); if (hash(k, g, seed + 5) > 0.8 && pu > 0 && pu < bs - 1) t -= 1; if (hash(k, Math.floor(v / 9), seed + 2) > 0.9) t += 1;
    img.px(x + i, y + j, idx(Wd, t)); } return img; }
// stone courses: blocks of varying length, lit top edge and east face, dark mortar; b is the base tone
export function ashlar(img, x, y, w, h, o = {}) { const R = o.R || St, b = o.b ?? 3, ch = o.ch ?? 9, bw = o.bw ?? 17, seed = o.seed ?? 1;
  for (let c = 0, yy = 0; yy < h; c++, yy += ch) { const hh = Math.min(ch, h - yy); let xx = -Math.floor(hash(c, seed) * bw);
    while (xx < w) { const ww = bw - 4 + Math.floor(hash(c + xx, seed, 4) * 9), tone = b + (hash(xx, c, seed) > 0.66 ? 1 : hash(xx, c, seed) < 0.25 ? -1 : 0);
      for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const X = xx + i; if (X < 0 || X >= w) continue; let t = tone; if (j === hh - 1 || i === 0) t = b - 2; else if (j === 0) t = tone + 1; else if (i === ww - 1) t = tone - 1; else if (j === 1 && hash(X, c, seed + 3) > 0.5) t += 0;
        if (j > 1 && j < hh - 1 && i > 1 && i < ww - 1 && hash(Math.floor(X / 3), Math.floor((j + c * ch) / 3), seed + 8) > 0.86) t -= 1;
        img.px(x + X, y + yy + j, idx(R, t)); }
      xx += ww; } } return img; }
// iron strap across a rect with rivets
export function strap(img, x, y, w, h, b = 3, rv = 6) { block(img, x, y, w, h, I, b); if (w >= h) for (let i = 2; i < w - 1; i += rv) { img.px(x + i, y + (h >> 1), I[5]); img.px(x + i + 1, y + (h >> 1) + 1, I[1]); } else for (let j = 2; j < h - 1; j += rv) { img.px(x + (w >> 1), y + j, I[5]); img.px(x + (w >> 1) + 1, y + j + 1, I[1]); } }
export const rivets = (img, pts, R = I) => { for (const [x, y] of pts) { img.px(x, y, R[5]); img.px(x + 1, y + 1, R[1]); } };
// a pole / shaft from p0 to p1, 3 wide: dark, mid, lit (the lit side is the upper right)
export function rod(img, x0, y0, x1, y1, R = Wd, b = 3, w = 2) { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(L * 1.5), ux = (x1 - x0) / L, uy = (y1 - y0) / L; let nx = -uy, ny = ux; if (nx + -ny < 0) { nx = -nx; ny = -ny; } // normal toward the light (upper right)
  for (let s = 0; s <= n; s++) { const x = x0 + ux * L * s / n, y = y0 + uy * L * s / n; for (let k = 0; k < w; k++) { const o = k - (w - 1) / 2; img.px(Math.round(x + nx * o), Math.round(y + ny * o), idx(R, b + (k === w - 1 ? 1 : k === 0 && w > 1 ? -1 : 0))); } } return img; }
// a blade of steel: edge lit, fuller dark
export const blade = (img, x0, y0, x1, y1, w = 3, R = S) => rod(img, x0, y0, x1, y1, R, 2, w);
// a sword hung point-down at (x, y) top = pommel, length L: grip, guard and blade
export function swordV(img, x, y, L, o = {}) { const g = o.g || Lt, gd = o.gd || G; img.px(x, y, gd[3]); img.px(x + 1, y, gd[4]); for (let j = 1; j < 6; j++) { img.px(x, y + j, g[2 + (j % 2)]); img.px(x + 1, y + j, g[3 + (j % 2)]); }
  for (let i = -3; i <= 4; i++) { img.px(x + i, y + 6, gd[i > 0 ? 3 : 2]); img.px(x + i, y + 7, gd[1]); } for (let j = 8; j < L; j++) { const taper = j > L - 5 ? 1 : 0; img.px(x, y + j, S[taper ? 3 : 1]); img.px(x + 1, y + j, S[taper ? 4 : 3]); } img.px(x, y + L, S[3]); img.px(x + 1, y + L - 1, S[4]); }
// cloth (banner, curtain, pennon): folds in three tones; trim at the hems; tails: 'swallow' | 'point' | 'flat' | 'scallop'
export function cloth(img, x, y, w, h, R, b, o = {}) { const tails = o.tails || 'flat', ph = o.ph ?? 0, per = o.per ?? 7, trim = o.trim, tl = tails === 'swallow' ? Math.round(w * 0.6) : Math.round(w / 2);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = j - (h - tl); let cut = false;
    if (tails === 'swallow') cut = d >= 0 && Math.abs(i + 0.5 - w / 2) < (d / tl) * (w / 2) * 0.55;
    else if (tails === 'point') cut = d > 0 && Math.abs(i + 0.5 - w / 2) > (1 - d / tl) * (w / 2);
    else if (tails === 'scallop') { const sw = o.sw ?? 8, u = ((i % sw) + 0.5) / sw - 0.5, dd = j - (h - sw / 2); cut = dd > 0 && dd > sw / 2 * (1 - 4 * u * u); }
    if (cut) continue;
    const f = Math.sin((i + ph + (o.sway ? Math.sin(j / 9) * o.sway : 0)) / per * Math.PI * 2); let t = b + (f > 0.55 ? 1 : f < -0.5 ? -1 : 0);
    if (trim && (j < 2 || (tails === 'flat' && j >= h - 2) || (o.sides && (i < 1 || i >= w - 1)))) { img.px(x + i, y + j, j === 0 || (o.sides && i === w - 1) ? trim[4] : trim[2]); continue; }
    img.px(x + i, y + j, idx(R, t)); } return img; }
// the castle's bell, drawn small on cloth or stone: tone b of ramp R
export function bellMark(img, cx, y, R, b) { bellG(img, cx, y, R, b); }
// a hanging weight of chain: lengths of chainV
export const chain = (img, x, y0, y1, R = I) => chainV(img, x, y0, y1, R);
// a wheel on edge (cart, ram, ballista): rim, spokes, hub, iron tyre. cx, cy centre; r outer radius
export function wheel(img, cx, cy, r, o = {}) { const sh = new Shape(img.w, img.h), n = o.spokes ?? 8, rim = o.rim ?? 3;
  sh.ring(cx, cy, r - rim, r, 1); for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + (o.rot ?? 0.2); sh.line(cx + Math.cos(a) * 2, cy + Math.sin(a) * 2, cx + Math.cos(a) * (r - rim + 1), cy + Math.sin(a) * (r - rim + 1), 2, 2); }
  sh.ell(cx, cy, 3, 3, 3); sh.ring(cx, cy, r - 1.2, r, 4); sh.ell(cx, cy, 1.2, 1.2, 5);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(Wd, 2), 3: ba(I, 3), 4: bx(I, 3), 5: fl(I, 5) }); }
// a barrel / tub standing: staves, hoops
export function barrel(img, x, y, w, h, R = Wd, b = 3, hoops = 2) { for (let j = 0; j < h; j++) { const bulge = Math.sin((j + 0.5) / h * Math.PI) * 1.2, ww = Math.round(w - 2 + bulge * 2), xo = x + Math.round((w - ww) / 2); for (let i = 0; i < ww; i++) { let t = b + ct((i + 0.5) / ww); if (i % 4 === 0 && i) t -= 1; if (j === 0) t += 1; img.px(xo + i, y + j, idx(R, t)); } }
  for (let k = 0; k < hoops; k++) { const j = Math.round(h * (k + 0.5) / hoops - 1), bulge = Math.sin((j + 0.5) / h * Math.PI) * 1.2, ww = Math.round(w - 2 + bulge * 2), xo = x + Math.round((w - ww) / 2); for (let i = 0; i < ww; i++) { img.px(xo + i, y + j, idx(I, 2 + ct((i + 0.5) / ww))); img.px(xo + i, y + j + 1, I[1]); } } }
// steel plates of a standing suit (cx = centre, top y of helm, scale 1 = about 62 px tall)
export function suit(img, cx, y, o = {}) { const sh = new Shape(img.w, img.h), M = (a, b) => sh.set(a, b, 0);
  const P = { 1: cy(S, 2), 2: bx(S, 2, { hi: 1 }), 3: cy(HP.steel, 1), 4: fl(DP, 0), 5: cy(Pl, 3), 6: bx(I, 3), 7: cy(S, 1) };
  sh.ell(cx, y + 5, 5, 6, 1); sh.rect(cx - 5, y + 6, 11, 2, 1);                       // the helm
  sh.rect(cx - 4, y + 11, 9, 3, 2);                                                    // the gorget
  sh.ell(cx - 11, y + 17, 5, 4, 2); sh.ell(cx + 11, y + 17, 5, 4, 2);                  // pauldrons
  sh.poly([[cx - 8, y + 14], [cx + 8, y + 14], [cx + 7, y + 30], [cx - 7, y + 30]], 1); // breastplate
  sh.rect(cx - 8, y + 28, 16, 2, 6);                                                   // belt
  sh.poly([[cx - 8, y + 30], [cx + 8, y + 30], [cx + 9, y + 38], [cx - 9, y + 38]], 2); // tassets
  sh.rect(cx - 15, y + 20, 5, 12, 1); sh.rect(cx + 10, y + 20, 5, 12, 1);               // arms
  sh.rect(cx - 15, y + 32, 5, 5, 2); sh.rect(cx + 10, y + 32, 5, 5, 2);                 // gauntlets
  sh.rect(cx - 7, y + 38, 6, 17, 1); sh.rect(cx + 1, y + 38, 6, 17, 1); sh.ell(cx - 4, y + 41, 3, 3, 2); sh.ell(cx + 4, y + 41, 3, 3, 2);
  sh.rect(cx - 8, y + 55, 7, 4, 2); sh.rect(cx + 1, y + 55, 7, 4, 2);                 // sabatons
  render(img, sh, P);
  for (let i = -3; i <= 3; i++) img.px(cx + i, y + 6, DP[1]); img.px(cx - 4, y + 5, DP[1]); img.px(cx + 4, y + 5, DP[1]);   // visor slit
  for (let j = 1; j < 9; j++) img.px(cx, y - j + 2 + (j > 6 ? 1 : 0), idx(S, 4)); // helm crest ridge
  for (let j = 14; j < 28; j++) { img.px(cx, y + j, S[3]); img.px(cx + 1, y + j, S[4]); } // breast ridge
  for (let i = 0; i < 5; i++) { img.px(cx - 8 + i * 4, y + 34, S[1]); } img.hline(cx - 8, cx + 8, y + 33, S[1]);
  if (o.plume) for (let k = 0; k < 8; k++) { img.px(cx + 1 + k, y - 1 + (k > 3 ? k - 3 : 0), idx(o.plume, 3 + (k % 2))); img.px(cx + k, y - 2 + (k > 3 ? k - 3 : 0), idx(o.plume, 2)); }
  return img; }
// an anvil (side view, horn left), base x,y bottom-left, scale
export function anvil(img, x, y, o = {}) { const w = o.w ?? 30, sh = new Shape(img.w, img.h), h = 14;
  sh.poly([[x - 8, y - h + 2], [x + 2, y - h], [x + w - 6, y - h], [x + w - 2, y - h + 1], [x + w - 2, y - h + 5], [x + w - 8, y - h + 6], [x + w - 10, y - h + 8], [x + w - 10, y - 4], [x + w - 6, y], [x + 5, y], [x + 9, y - 4], [x + 9, y - h + 8], [x + 2, y - h + 5], [x - 6, y - h + 5]], 1);
  render(img, sh, { 1: bx(I, 3, { hi: 2 }) }); img.hline(x + 3, x + w - 5, y - h, I[5]); img.px(x + w - 2, y - h + 1, I[4]); img.px(x + w - 12, y - h + 3, I[1]); img.px(x + w - 11, y - h + 3, I[1]); }
// a bell turned on the lathe: crown at y, h tall, rim half-width hw; lit east; a lip band and a clapper
export function bigBell(img, cx, y, h, hw, R = BR, o = {}) { const sh = new Shape(img.w, img.h), k = h / 60, j = hw / 28;
  sh.turn(cx, [[y, 5 * j], [y + 6 * k, 8 * j], [y + 14 * k, 11 * j], [y + 32 * k, 15 * j], [y + 46 * k, 21 * j], [y + 54 * k, 26 * j], [y + h, hw]], 1); render(img, sh, { 1: cy(R, o.b ?? 3) });
  for (let x = cx - Math.round(hw); x < cx + hw; x++) { for (const [dy, t] of [[h - 6 * k, 1], [h - 5 * k, 5], [h - 4 * k, 2], [h - 2 * k, 1]]) if (img.a(x, Math.round(y + dy))) img.px(x, Math.round(y + dy), idx(R, t)); }
  for (const f of [0.38, 0.46]) for (let x = cx - Math.round(hw); x < cx + hw; x++) { const yy = Math.round(y + h * f); if (img.a(x, yy) && Math.abs(x - cx) < (f * 21 + 6) * j) img.px(x, yy, idx(R, 1)); } }

// ---- round 2 helpers --------------------------------------------------------------------------------------------
// a thick tapered bar between two points (a gun barrel, a shaft, a stave), banded across its width, lit from the upper right
export function tube(img, x0, y0, x1, y1, w0, w1, R, b, o = {}) {
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; let nx = -uy, ny = ux; if (nx - ny < 0) { nx = -nx; ny = -ny; }
  const m = Math.max(w0, w1) / 2 + 2;
  for (let y = Math.floor(Math.min(y0, y1) - m); y <= Math.ceil(Math.max(y0, y1) + m); y++) for (let x = Math.floor(Math.min(x0, x1) - m); x <= Math.ceil(Math.max(x0, x1) + m); x++) {
    const dx = x + 0.5 - x0, dy = y + 0.5 - y0, t = (dx * ux + dy * uy) / L; if (t < 0 || t > 1) continue; const u = dx * nx + dy * ny, hw = (w0 + (w1 - w0) * t) / 2; if (Math.abs(u) > hw) continue;
    img.px(x, y, idx(R, b + ct((u / hw + 1) / 2) + (o.grain ? o.grain(x, y, t) : 0))); } return img; }
// mail as ring clusters: a 4 x 3 tile (lit top arc, dark hole, shadowed lower left), rows offset by two; only where inside(x, y) is true
const RING = [[0, 1, 1, 0], [0, -1, -1, 0], [-1, 0, 0, -1]];
export function mailRings(img, x0, y0, x1, y1, inside, b = 2, shade = () => 0) {
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!inside(x, y)) continue; const r = Math.floor(y / 3), lx = (((x + (r & 1) * 2) % 4) + 4) % 4, ly = ((y % 3) + 3) % 3; img.px(x, y, idx(S, b + RING[ly][lx] + shade(x, y))); } }
// a breastplate seen from the front: a neck opening, armholes, a medial ridge, a waist break and a fauld of three lames (each lower lame
// laid over the one above). cx = middle, y = top, w x h overall (about 26 x 30)
export function breastplate(img, cx, y, w, h, o = {}) {
  const W = w / 2, sh = new Shape(img.w, img.h), V = (u, v) => [cx + u * W, y + v * h];
  const R = [[0.30, 0], [0.58, 0.02], [0.55, 0.09], [0.48, 0.17], [0.50, 0.25], [0.66, 0.31], [0.88, 0.36], [1.0, 0.44], [0.97, 0.52], [0.86, 0.57]];
  const pts = [V(0, 0.17), V(0.14, 0.14), V(0.26, 0.08), ...R.map(([u, v]) => V(u, v)), ...R.slice().reverse().map(([u, v]) => V(-u, v)), V(-0.26, 0.08), V(-0.14, 0.14)];
  sh.poly(pts, 1); const wy = y + Math.round(0.585 * h), fy = y + h, lames = o.lames ?? 3, lh = (fy - wy) / lames;
  const band = (u) => (u < -0.62 ? -2 : u < -0.2 ? -1 : u < 0.3 ? 0 : u < 0.68 ? 1 : 2), b0 = o.b ?? 2, rows = [];
  for (let k = 0; k < lames; k++) { const r0 = Math.round(wy + k * lh), r1 = k === lames - 1 ? fy : Math.round(wy + (k + 1) * lh), hw = 0.82 + k * 0.07; rows.push([r0, r1, hw]); }
  for (let j = 0; j < h; j++) for (let i = -Math.ceil(W) - 1; i <= Math.ceil(W) + 1; i++) { const X = Math.round(cx + i - 0.5), Y = y + j; let on = sh.get(X, Y) === 1, t = 0, lame = -1;
    for (let k = 0; k < rows.length; k++) if (Y >= rows[k][0] && Y < rows[k][1] && Math.abs((X + 0.5 - cx) / W) <= rows[k][2]) { on = true; lame = k; }
    if (!on) continue; const u = (X + 0.5 - cx) / W; t = b0 + band(u);
    if (lame >= 0) { const r0 = rows[lame][0]; if (Y === r0) t = Math.max(t, b0) + 2; else if (Y === r0 + 1) t += 0; else if (Y === rows[lame][1] - 1) t -= 1; if (lame > 0 && Y === r0 - 1) {} }
    else { if (sh.get(X, Y - 1) !== 1) t += 1; if (sh.get(X + 1, Y) !== 1) t += 1; if (j >= Math.round(0.585 * h) - 1) t -= 1; }
    img.px(X, Y, idx(S, t)); }
  for (const [r0] of rows) { for (let X = Math.round(cx - W) - 1; X <= Math.round(cx + W); X++) if (img.a(X, r0 - 1) && sh.get(X, r0 - 1) !== 0 || rows.some((r) => r[0] === r0 && r0 > wy && img.a(X, r0 - 1))) img.px(X, r0 - 1, S[0]); }
  for (let j = Math.round(0.2 * h); j < Math.round(0.585 * h) - 1; j++) { img.px(cx - 1, y + j, S[1]); img.px(cx, y + j, S[4]); }   // the medial ridge
  for (let k = 0; k < rows.length; k++) { const [r0, r1, hw] = rows[k]; for (let X = Math.round(cx - hw * W); X < Math.round(cx + hw * W); X++) { /* edge */ } rivets(img, [[Math.round(cx - hw * W) + 1, r0 + 1]], S); }
  return img; }
// a torch: a wrapped pitch head (rag bound with cord, pitch dripping) on a wooden shaft, its flame on top; (x, y) = middle of the head's top
export function torchHead(img, x, y, h = 12) {
  const WD = [7, 8, 8, 8, 8, 7, 7, 6, 6, 5, 4, 4];
  for (let j = 0; j < h; j++) { const wd = WD[Math.min(j, WD.length - 1)], x0 = x - (wd >> 1); for (let i = 0; i < wd; i++) { const t = 2 + (i === 0 ? -1 : i >= wd - 2 ? 1 : 0); const wrap = (j + (i >> 1) + 1) % 4 === 0; let c = wrap ? idx(Rg, t) : idx(E.bark, t + 1); if (j < 3) c = idx(E.bark, i >= wd - 2 ? 1 : 0); else if (j === 3 && i % 3 === 0) c = idx(E.bark, 1); img.px(x0 + i, y + j, c); } } }
// haze: a soft plume rising from (cx, yBottom) to yTop, widening and thinning as it climbs, fraying into dither at its edges (steam, smoke)
const bay4 = (x, y) => [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][((y & 3) << 2) | (x & 3)] / 16;
export function haze(img, cx, yBottom, yTop, o = {}) { const w0 = o.w0 ?? 3, w1 = o.w1 ?? 9, drift = o.drift ?? 5, wob = o.wob ?? 2.4, ph = o.ph ?? 0, R = o.R || SM, hi = o.hi ?? 2;
  for (let y = yTop; y < yBottom; y++) { const v = (yBottom - y) / (yBottom - yTop), cxp = cx + Math.sin(y / 6 + ph) * wob * v + v * drift, hw = w0 + v * (w1 - w0), tall = 1 - v * 0.8;
    for (let x = Math.floor(cxp - hw); x <= cxp + hw; x++) { const k = 1 - Math.abs(x + 0.5 - cxp) / hw; if (k <= 0) continue; const d = tall * 1.05 * k + (x > cxp ? 0.1 : 0); if (d > 0.62) img.px(x, y, R[hi]); else if (d > 0.3) img.px(x, y, R[1]); else if (d > 0.08 && bay4(x, y) < d * 2.2) img.px(x, y, R[1]); } } }
// a closed helm, front view, h about 17: skull, visor slit, breaths, a comb
export function helmFront(img, cx, y, o = {}) { const sh = new Shape(img.w, img.h), hw = o.hw ?? 6;
  sh.ell(cx, y + 6, hw, 7, 1); sh.rect(cx - hw, y + 6, hw * 2, 9, 2); render(img, sh, { 1: ba(Hm, 3), 2: cy(Hm, 3) });
  for (let i = -hw + 2; i <= hw - 2; i++) img.px(cx + i, y + 7, DP[0]); img.vline(cx, y + 9, y + 14, DP[0]); for (let j = 10; j < 14; j += 2) { img.px(cx - 3, y + j, DP[1]); img.px(cx + 3, y + j, DP[1]); }
  for (let j = 0; j < 5; j++) img.px(cx, y - 1 + j, Hm[5]); img.px(cx + 1, y + 1, Hm[4]); }
// a pair of greaves seen from the front: a ridge down each, a knee-cop at the top, a flare at the ankle
export function greave(img, cx, y, h = 30, w = 8) { const sh = new Shape(img.w, img.h); sh.poly([[cx - w / 2, y + 4], [cx + w / 2, y + 4], [cx + w / 2 - 1, y + h * 0.5], [cx + w / 2 - 2, y + h], [cx - w / 2 + 2, y + h], [cx - w / 2 + 1, y + h * 0.5]], 1); sh.ell(cx, y + 3, w / 2 + 1, 4, 2); render(img, sh, { 1: cy(S, 2), 2: ba(S, 3) });
  for (let j = 8; j < h - 2; j++) { img.px(cx, y + j, S[3]); img.px(cx + 1, y + j, S[4]); } img.hline(cx - w / 2 + 1, cx + w / 2 - 2, y + 7, S[1]); img.hline(cx - w / 2 + 2, cx + w / 2 - 3, y + h - 3, S[1]); }
// chain along an arc of a circle (a reeved fall round a sheave)
export function chainArc(img, cx, cy0, r, a0, a1, R = I) { const n = Math.max(2, Math.round(Math.abs(a1 - a0) * r / 2.6)); for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy0 + Math.sin(a) * r); if (i % 2) { img.px(x, y, R[4]); img.px(x + 1, y, R[2]); } else { img.px(x, y, R[3]); img.px(x, y + 1, R[1]); } } }
// a horse in profile facing left (origin top-left, about 80 x 72 at s = 1): an arched neck, a real head (ears, brow, muzzle, jaw), a barrel, a sloped croup,
// four legs with knee, cannon, fetlock and hoof (the near foreleg lifted a little when o.step), a tail and a mane as their own parts
export function horseShape(sh, ox, oy, s, pb, pl, o = {}) { const P = (pts) => pts.map(([x, y]) => [ox + x * s, oy + y * s]), pt = o.tail ?? pb, pm = o.mane ?? pb;
  sh.poly(P([[14, 1], [16, 0], [18, 4], [24, 2], [29, 4], [34, 9], [38, 14], [44, 17], [52, 17], [60, 14], [68, 13], [74, 17], [76, 25], [75, 34], [71, 40], [62, 42], [54, 43], [42, 44], [31, 44], [24, 42], [22, 36], [20, 29], [17, 23], [14, 24], [9, 27], [5, 27], [3, 24], [4, 20], [9, 14], [13, 6]]), pb);   // head, arched neck, barrel, rump
  if (o.legs !== false) {
    sh.poly(P([[20, 38], [30, 38], [30, 48], [28, 52], [28, 62], [30, 66], [31, 70], [22, 70], [22, 66], [23, 62], [23, 52], [20, 48]]), pl);                                              // near foreleg, straight
    if (o.step) sh.poly(P([[30, 40], [38, 40], [40, 48], [36, 54], [38, 60], [40, 64], [34, 64], [32, 58], [30, 52]]), pl); else sh.poly(P([[31, 40], [38, 40], [38, 50], [37, 54], [37, 62], [38, 66], [39, 70], [31, 70], [31, 66], [32, 62], [32, 54], [31, 50]]), pl);   // far foreleg
    sh.poly(P([[58, 32], [74, 28], [77, 38], [73, 48], [72, 54], [70, 58], [70, 66], [71, 70], [63, 70], [63, 66], [64, 58], [62, 52], [58, 44]]), pl);                                                // near hind, hock back
    sh.poly(P([[46, 38], [58, 38], [58, 48], [56, 56], [56, 66], [58, 70], [50, 70], [50, 66], [51, 56], [49, 48]]), pl); }                                                                      // far hind
  if (o.tailOn !== false) sh.poly(P([[73, 15], [77, 17], [80, 26], [82, 38], [81, 50], [78, 46], [77, 36], [75, 28], [72, 21]]), pt);
  if (o.maneOn !== false) sh.poly(P([[17, 3], [24, 1], [30, 3], [36, 9], [40, 15], [37, 21], [34, 17], [30, 12], [25, 10], [20, 9]]), pm); }
