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
