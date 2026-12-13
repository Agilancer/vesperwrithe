// The Oubliette's prop kit (scenery AND large): self-contained part-map shorthands, lit helpers for iron, oak, stone, cloth, straw,
// chain, rings, keys and bones. Master ramps only (ENV, ZOMBIE, HERO); one light from the upper right; hard bands; selective outline.
// Everything is drawn on the pixel grid. Do not import the Armoury's kits (they are being worked on): this file stands alone.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, block, skull, bone, lerp, clamp, E, Z, HP } from '../deco/_brush.mjs';
import { LIGHT } from '../rig.mjs';
export { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, block, skull, bone, lerp, clamp, E, Z, HP };

// ---- ramps
export const Wd = E.wood, I = E.iron, St = E.stone, DP = E.deep, Bn = Z.bone, Mo = E.grass, Lf = E.leaf, Ru = HP.rust, Lt = HP.leather, Rg = Z.ragB, Rp = Z.rag, Ea = E.earth,
  W = E.wax, FL = E.flame, WA = E.water, MS = E.mist, BR = E.bronze, G = E.gold, S = HP.steel, Hm = Z.helm, Hy = Z.gambeson, Dt = Z.dirt, Bk = E.bark, GL = E.glass, BL = E.blood, VD = E.verdigris, HR = Z.hair;
export const OL = DP[0];
export const done = (img, o) => outline(img, OL, o);
export const ct = (u) => (u < 0.1 ? -2 : u < 0.26 ? -1 : u < 0.56 ? 0 : u < 0.8 ? 1 : u < 0.92 ? 2 : 0);

// ---- part-map shorthands
export const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const flat = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
// a part-map prop: fn(sh) draws the silhouette parts, parts renders them, ex(img, sh) paints details after, then the outline
export function mk(w, h, fn, parts, ex, o) { const img = new Img(w, h), sh = new Shape(w, h); fn(sh); render(img, sh, parts); if (ex) ex(img, sh); return done(img, o); }
export const shp = (w, h, fn, parts) => { const im = new Img(w, h), sh = new Shape(w, h); fn(sh); render(im, sh, parts); return im; };
export const mail = (x, y) => (y % 3 === 0 && (x + Math.floor(y / 3)) % 3 !== 0 ? -1 : 0);
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };

// ---- straight stock
// a vertical cylinder (post, stave), banded across its width, lit east
export function postV(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + ct((i + 0.5) / w) + (o.grain ? o.grain(i, j) : 0); if (j === 0) t += 1; if (j === h - 1 && !o.noFoot) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a horizontal cylinder (beam, barrel on its side): banded top to bottom, lit on top
export function beamH(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, t = b + (v < 0.18 ? 1 : v < 0.45 ? 2 : v < 0.65 ? 1 : v < 0.88 ? 0 : -1); for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, t + (o.grain ? o.grain(i, j) : 0) - (i === 0 && w > 4 && !o.noEnd ? 1 : 0))); } return img; }
// oak with grain: vertical or horizontal boards, a dark seam between, cluster grain
export function oak(img, x, y, w, h, b = 3, o = {}) { const bs = o.bs ?? 5, seed = o.seed ?? 1, vert = o.vert !== false, R = o.R || Wd;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = vert ? i : j, v = vert ? j : i, k = Math.floor(u / bs), pu = u - k * bs; let t = b + (hash(k, seed, 3) > 0.5 ? 0 : 1) - 1 + (hash(k, seed) > 0.7 ? 1 : 0);
    if (pu === 0) t -= 2; else if (pu === bs - 2 && bs > 3) t += 1; if (vert ? j === 0 : i === 0) t += 1;
    const g = Math.floor(v / 6 + hash(k, seed, 9) * 5); if (hash(k, g, seed + 5) > 0.8 && pu > 0 && pu < bs - 1) t -= 1; if (hash(k, Math.floor(v / 9), seed + 2) > 0.9) t += 1;
    img.px(x + i, y + j, idx(R, t)); } return img; }
// stone courses: blocks of varying length, lit top edge and east face, dark mortar; b is the base tone
export function ashlar(img, x, y, w, h, o = {}) { const R = o.R || St, b = o.b ?? 3, ch = o.ch ?? 9, bw = o.bw ?? 17, seed = o.seed ?? 1;
  for (let c = 0, yy = 0; yy < h; c++, yy += ch) { const hh = Math.min(ch, h - yy); let xx = -Math.floor(hash(c, seed) * bw);
    while (xx < w) { const ww = bw - 4 + Math.floor(hash(c + xx, seed, 4) * 9), tone = b + (hash(xx, c, seed) > 0.66 ? 1 : hash(xx, c, seed) < 0.25 ? -1 : 0);
      for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const X = xx + i; if (X < 0 || X >= w) continue; let t = tone; if (j === hh - 1 || i === 0) t = b - 2; else if (j === 0) t = tone + 1; else if (i === ww - 1) t = tone - 1;
        if (j > 1 && j < hh - 1 && i > 1 && i < ww - 1 && hash(Math.floor(X / 3), Math.floor((j + c * ch) / 3), seed + 8) > 0.86) t -= 1;
        img.px(x + X, y + yy + j, idx(R, t)); }
      xx += ww; } } return img; }
// a lit bevelled block of ramp R, base b, with a dark bottom and left
export const blk = (img, x, y, w, h, R, b, o) => block(img, x, y, w, h, R, b, o);
// iron strap with rivets
export function strap(img, x, y, w, h, b = 3, rv = 6) { block(img, x, y, w, h, I, b); if (w >= h) for (let i = 2; i < w - 1; i += rv) { img.px(x + i, y + (h >> 1), I[5]); img.px(x + i + 1, y + (h >> 1) + 1, I[1]); } else for (let j = 2; j < h - 1; j += rv) { img.px(x + (w >> 1), y + j, I[5]); img.px(x + (w >> 1) + 1, y + j + 1, I[1]); } }
export const rivets = (img, pts, R = I) => { for (const [x, y] of pts) { img.px(x, y, R[5]); img.px(x + 1, y + 1, R[1]); } };
// a pole from p0 to p1, w wide: dark, mid, lit (the lit side is the upper right)
export function rod(img, x0, y0, x1, y1, R = Wd, b = 3, w = 2) { const L = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.ceil(L * 1.5), ux = (x1 - x0) / L, uy = (y1 - y0) / L; let nx = -uy, ny = ux; if (nx - ny < 0) { nx = -nx; ny = -ny; }
  for (let s = 0; s <= n; s++) { const x = x0 + ux * L * s / n, y = y0 + uy * L * s / n; for (let k = 0; k < w; k++) { const o = k - (w - 1) / 2; img.px(Math.round(x + nx * o), Math.round(y + ny * o), idx(R, b + (k === w - 1 ? 1 : k === 0 && w > 1 ? -1 : 0))); } } return img; }

// ---- iron work
// a ring (annulus) lit from the upper right: inner and outer faces banded like a torus
export function ringI(img, cx, cy, r0, r1, R = I, b = 3, o = {}) { const a0 = o.a0 ?? -Math.PI, a1 = o.a1 ?? Math.PI;
  for (let y = Math.floor(cy - r1); y <= Math.ceil(cy + r1); y++) for (let x = Math.floor(cx - r1); x <= Math.ceil(cx + r1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d >= r1) continue;
    const a = Math.atan2(dy, dx); if (a < a0 || a > a1) continue; const t = (d - r0) / (r1 - r0), n = (t - 0.5) * 2, nz = Math.sqrt(Math.max(0, 1 - n * n)), l = ((dx / d) * n * LIGHT[0] + (dy / d) * n * LIGHT[1]) + nz * LIGHT[2];
    img.px(x, y, idx(R, b + (l > 0.82 ? 2 : l > 0.52 ? 1 : l > 0.12 ? 0 : -1))); } return img; }
// a chain hanging in a catenary or straight between two points (links as short ovals): see chainS; this one draws round links in a row
export function links(img, x0, y0, x1, y1, R = I, o = {}) { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / (o.step ?? 3))), sag = o.sag ?? 0;
  for (let i = 0; i <= n; i++) { const t = i / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag; if (i % 2) { img.px(Math.round(x), Math.round(y), R[4]); img.px(Math.round(x), Math.round(y) + 1, R[2]); } else { img.px(Math.round(x) - 1, Math.round(y), R[3]); img.px(Math.round(x), Math.round(y), R[4]); img.px(Math.round(x) + 1, Math.round(y), R[2]); img.px(Math.round(x), Math.round(y) + 1, R[1]); } } return img; }
// a manacle / shackle cuff: an open C of iron with a hinge pin, `r` the outer radius; the cuff is drawn side-on (a ring)
export function cuff(img, cx, cy, r = 4, o = {}) { ringI(img, cx, cy, r - 2, r, I, 3, o); img.px(cx + (o.pinX ?? r - 1), cy - 1, I[5]); img.px(cx + (o.pinX ?? r - 1), cy + 1, I[1]); img.px(cx, cy - r + 1, I[5]); }
// a padlock: body, shackle arc, keyhole
export function padlock(img, x, y, w = 8, h = 8) { const s = new Shape(img.w, img.h); s.ring(x + w / 2, y + 1, w / 2 - 1.2, w / 2 + 0.4, 1, -Math.PI, 0); s.rect(x + 1, y + 1, 2, 2, 1); s.rect(x + w - 3, y + 1, 2, 2, 1); s.rect(x, y + 3, w, h - 3, 2);
  render(img, s, { 1: box(I, 3, { hi: 1 }), 2: box(I, 3, { hi: 2 }) }); img.px(x + (w >> 1), y + 5, I[0]); img.px(x + (w >> 1), y + 6, I[0]); img.px(x + 1, y + 4, I[5]); img.hline(x + w - 3, x + w - 2, y + 4, I[4]); }
// a keyhole escutcheon on a plate
export const keyhole = (img, x, y) => { img.px(x, y, I[0]); img.px(x + 1, y, I[0]); img.px(x, y + 1, I[0]); img.px(x + 1, y + 1, I[0]); img.px(x, y + 2, I[0]); img.px(x + 1, y + 2, I[0]); img.px(x, y - 1, I[1]); };
// rust: little warm clusters over iron that is already painted
export function rust(img, pts) { for (const [x, y, w = 2, h = 2] of pts) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (img.a(x + i, y + j)) img.px(x + i, y + j, Ru[(i + j) % 2 && w > 2 ? 0 : 1]); }
// a wet glint on iron / stone
export const glint = (img, x, y, len = 2, c = I[5], vert = false) => { for (let i = 0; i < len; i++) over(img, x + (vert ? 0 : i), y + (vert ? i : 0), c); };
// a hook: a J of iron (stem down from (x, y0), curling to the left), lit
export function hookJ(img, x, y0, len, r = 3, R = I) { for (let j = 0; j < len; j++) { img.px(x, y0 + j, R[3]); img.px(x + 1, y0 + j, R[4]); } ringI(img, x - r + 1, y0 + len, r - 1, r + 1, R, 3, { a0: -0.2, a1: Math.PI }); }

// ---- soft stuff
// cloth with folds in three tones: top y, h tall, optional ragged hem
export function cloth(img, x, y, w, h, R, b, o = {}) { const per = o.per ?? 6, ph = o.ph ?? 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (o.tatter && j > h - 5 && hash(i, 3, o.tatter) > 0.5 + (j - (h - 5)) * 0.1) continue; if (o.cut && o.cut(i, j)) continue;
    const f = Math.sin((i + ph + (o.sway ? Math.sin(j / 7) * o.sway : 0)) / per * Math.PI * 2); let t = b + (f > 0.5 ? 1 : f < -0.5 ? -1 : 0); if (j === 0) t += 1; if (i === w - 1) t += 0; img.px(x + i, y + j, idx(R, t)); } }
// straw: a mound filled in three tones, then long strokes on it (never single dots). x0..x1 along the floor line yb, height hmax
export function straw(img, x0, x1, yb, hmax, seed = 1, R = Hy, b = 2) { const w = x1 - x0;
  for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / w, hh = Math.max(2, Math.round(hmax * Math.sin(Math.PI * Math.pow(u, 0.8)) * (0.78 + 0.22 * hash(x >> 2, seed, 5)))); for (let j = 0; j < hh; j++) { const top = j > hh - 3; img.px(x, yb - 1 - j, idx(R, b + (top ? 1 : j < 2 ? -1 : 0) + (u > 0.6 ? 0 : 0))); } }
  for (let k = 0; k < Math.floor(w / 3); k++) { const sx = x0 + 2 + Math.floor(hash(k, seed, 1) * (w - 4)), sy = yb - 2 - Math.floor(hash(k, seed, 2) * (hmax - 2)), len = 3 + Math.floor(hash(k, seed, 3) * 4), dir = hash(k, seed, 4) > 0.5 ? 1 : -1, lt = hash(k, seed, 6) > 0.55;
    for (let i = 0; i < len; i++) { const px = sx + i * dir, py = sy - (i >> 1); if (img.a(px, py)) img.px(px, py, idx(R, b + (lt ? 2 : -1))); } } }
// a drip of wet down a surface (dark, two wide at its head)
export function wet(img, x, y0, len, R = St, b = 1) { for (let j = 0; j < len; j++) { over(img, x, y0 + j, idx(R, b)); if (j < 2) over(img, x + 1, y0 + j, idx(R, b)); } over(img, x, y0 + len, idx(R, b + 1)); }
// moss on a lit top: clusters (2 to 4 wide), three tones, drooping at the sides
export function moss(img, x, y, w, seed = 1, h = 3) { for (let i = 0; i < w; i++) { const hh = 1 + Math.floor(hash(i >> 1, seed, 2) * h); for (let j = 0; j < hh; j++) { const lit = j === hh - 1; img.px(x + i, y - j, idx(Mo, (lit ? 4 : 3) - (i % 5 === 0 ? 1 : 0))); } if (hash(i >> 1, seed, 7) > 0.7) img.px(x + i, y + 1, Mo[2]); } }
// a wax stub (4 wide, h tall) standing on `yb`, drips run down its east side and a pool of wax at its foot; returns [x, y] of the wick for the live flame
export function stub(img, x, yb, h = 5, w = 4) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - 1 - j, W[i === w - 1 ? 1 : j === h - 1 ? 2 : i === 0 ? 0 : 1]);
  img.px(x + w - 1, yb - h, W[2]); img.px(x + 1, yb - h, W[2]); img.px(x + 2, yb - h - 1, Ru[0]); // the wick
  for (let i = -1; i <= w; i++) img.px(x + i, yb - 1, W[i === w ? 0 : 1]); img.px(x + w - 1, yb - 2, W[2]); img.px(x + w, yb - 2, W[1]); img.px(x + w - 1, yb - 3, W[2]);
  return [x + 2, yb - h - 2]; }
// a key (hung bow-up): the bow, the shank, the bit
export function keyV(img, x, y, len = 12, o = {}) { const R = o.R || I, b = o.b ?? 4;
  ringI(img, x + 1.5, y + 2, 0.9, 2.6, R, b - 1); for (let j = 4; j < len; j++) { img.px(x + 1, y + j, idx(R, b - 1)); img.px(x + 2, y + j, idx(R, b)); }
  for (const j of o.teeth || [len - 3, len - 1]) { img.px(x + 3, y + j, idx(R, b)); img.px(x + 4, y + j, idx(R, b - 1)); } }
// a wrapped pitch torch head: rags bound with cord, black pitch running, charred crown; (x, y) its top-left, w x h
export function pitchHead(img, x, y, w, h, o = {}) { for (let j = 0; j < h; j++) { const v = j / h, hw = w / 2 * (v < 0.25 ? 0.8 + v : v > 0.85 ? 0.78 : 1), cx = x + w / 2; for (let i = Math.floor(cx - hw); i < Math.ceil(cx + hw); i++) { const u = (i - (cx - hw)) / (2 * hw); let c = Dt[1 + (u > 0.6 ? 1 : 0) + (u > 0.85 ? 1 : 0)]; if (j < 2) c = Dt[3]; if ((j === 2 || j === 5 || j === 9 || j === 12) && j < h - 1) c = Rg[u > 0.55 ? 2 : 1]; if (j >= h - 2 && u < 0.5) c = Dt[0]; img.px(i, y + j, c); } }
  img.px(x + 1, y + h, Dt[1]); img.px(x + 1, y + h + 1, Dt[1]); if (o.drip !== false) { img.px(x + w - 1, y + h - 1, Dt[2]); img.px(x + w - 1, y + h, Dt[1]); } }
// a skull, tiny, from the side-front: s 0 (7 x 7) or 1 (9 x 9)
export const skl = (img, x, y, s = 0, R = Bn, b = 2) => skull(img, x, y, R, b, s, DP[0]);
// the castle's bell, drawn small
export const bellMark = (img, cx, y, R, b) => bellG(img, cx, y, R, b);
// a bell turned on the lathe: crown at y, h tall, rim half-width hw; lit east; a lip band
export function bigBell(img, cx, y, h, hw, R = BR, o = {}) { const sh = new Shape(img.w, img.h), k = h / 60, j = hw / 28;
  sh.turn(cx, [[y, 5 * j], [y + 6 * k, 8 * j], [y + 14 * k, 11 * j], [y + 32 * k, 15 * j], [y + 46 * k, 21 * j], [y + 54 * k, 26 * j], [y + h, hw]], 1); render(img, sh, { 1: cyl(R, o.b ?? 3) });
  for (let x = cx - Math.round(hw); x < cx + hw; x++) { for (const [dy, t] of [[h - 6 * k, 1], [h - 5 * k, 5], [h - 4 * k, 2], [h - 2 * k, 1]]) if (img.a(x, Math.round(y + dy))) img.px(x, Math.round(y + dy), idx(R, t)); }
  for (const f of [0.38, 0.46]) for (let x = cx - Math.round(hw); x < cx + hw; x++) { const yy = Math.round(y + h * f); if (img.a(x, yy) && Math.abs(x - cx) < (f * 21 + 6) * j) img.px(x, yy, idx(R, 1)); } }
// a wheel on edge (rim, spokes, hub, iron tyre): cx, cy centre; r outer radius
export function wheel(img, cx, cy, r, o = {}) { const sh = new Shape(img.w, img.h), n = o.spokes ?? 8, rim = o.rim ?? 3;
  sh.ring(cx, cy, r - rim, r, 1); for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + (o.rot ?? 0.2); sh.line(cx + Math.cos(a) * 2, cy + Math.sin(a) * 2, cx + Math.cos(a) * (r - rim + 1), cy + Math.sin(a) * (r - rim + 1), 2, 2); }
  sh.ell(cx, cy, 3, 3, 3); if (o.tyre !== false) sh.ring(cx, cy, r - 1.2, r, 4); sh.ell(cx, cy, 1.2, 1.2, 5);
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }), 2: box(Wd, 2), 3: ball(I, 3), 4: box(I, 3), 5: flat(I, 5) }); }
// a barrel standing: staves, hoops
export function barrel(img, x, y, w, h, R = Wd, b = 3, hoops = 2) { for (let j = 0; j < h; j++) { const bulge = Math.sin((j + 0.5) / h * Math.PI) * 1.2, ww = Math.round(w - 2 + bulge * 2), xo = x + Math.round((w - ww) / 2); for (let i = 0; i < ww; i++) { let t = b + ct((i + 0.5) / ww); if (i % 4 === 0 && i) t -= 1; if (j === 0) t += 1; img.px(xo + i, y + j, idx(R, t)); } }
  for (let k = 0; k < hoops; k++) { const j = Math.round(h * (k + 0.5) / hoops - 1), bulge = Math.sin((j + 0.5) / h * Math.PI) * 1.2, ww = Math.round(w - 2 + bulge * 2), xo = x + Math.round((w - ww) / 2); for (let i = 0; i < ww; i++) { img.px(xo + i, y + j, idx(I, 2 + ct((i + 0.5) / ww))); img.px(xo + i, y + j + 1, I[1]); } } }
// vertical bars (round, 2 wide, lit right) between x0 and x1 every `gap`, from y0 to y1
export function bars(img, x0, x1, y0, y1, gap = 6, b = 3, w = 2) { for (let x = x0; x <= x1; x += gap) for (let j = y0; j < y1; j++) for (let i = 0; i < w; i++) img.px(x + i, j, idx(I, b + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + (j === y0 ? 1 : 0))); }
// a shaded rect of dark: the inside of something (a niche, a cell)
export function hollow(img, x, y, w, h, b = 1, R = DP) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, b + (j === 0 ? -1 : 0) + (i === 0 ? -1 : 0))); }
// rows of ashlar for a wall carved with an opening are done by the caller; this makes a stone lintel/sill: lit top, dark under
export const sill = (img, x, y, w, h = 3, b = 4) => { block(img, x, y, w, h, St, b); };
// a clear shadow line under something on a wall
export const shade = (img, x0, x1, y, R = DP, b = 1) => { for (let x = x0; x <= x1; x++) over(img, x, y, idx(R, b)); };
