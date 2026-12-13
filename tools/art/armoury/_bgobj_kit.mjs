// Kit for the Armoury's large background objects (bgobj.mjs): angled bars, rings, cloth, stone, light pools, a big bell.
// Everything is rasterised at its own angle (no rotated bitmaps), lit from the upper right, master ramps only.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, up, dn, E, Z, HP } from '../deco/_brush.mjs';
import { bricks, lift } from '../undercroft_kit.mjs';
import { bayer } from '../px.mjs';
import { LIGHT } from '../rig.mjs';
export { cylTone } from '../env.mjs';
export { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, up, dn, E, Z, HP, bricks, lift, bayer };
export const Wd = E.wood, I = E.iron, St = E.stone, Dp = E.deep, S = HP.steel, CP = E.carpet, G = E.gold, Lt = HP.leather, Hm = Z.helm, Rg = Z.ragB, Ea = E.earth, WX = E.wax, FL = E.flame, Hh = E.hall, Bn = Z.bone, GL = E.glass, Sk = E.sky;
export const OL = E.deep[0];
export const fin = (img, o = {}) => outline(img, OL, o);
export const dim = (img, d) => img.recolor((c) => dn(c, d));
export const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }), ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o }), flat = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });

// a bar between two points, w wide, lit on the side that faces the upper right; o.grain (clusters), o.rings (every n px), o.cap
export function bar(img, x0, y0, x1, y1, w, R, b, o = {}) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L; let nx = -uy, ny = ux; if (nx - ny < 0) { nx = -nx; ny = -ny; }
  const hw = w / 2, pad = Math.ceil(hw) + 2, seed = o.seed ?? 3, ex = o.ext ?? 0.5;
  for (let y = Math.floor(Math.min(y0, y1) - pad); y <= Math.ceil(Math.max(y0, y1) + pad); y++) for (let x = Math.floor(Math.min(x0, x1) - pad); x <= Math.ceil(Math.max(x0, x1) + pad); x++) {
    const px = x + 0.5 - x0, py = y + 0.5 - y0, t = px * ux + py * uy, s = px * nx + py * ny; if (t < -ex || t > L + ex || Math.abs(s) > hw) continue;
    const u = s / hw; let tn = b;
    if (w >= 2) { if (u > 0.45) tn += 1; if (u > 0.8 && w >= 5) tn += 1; if (u < -0.5) tn -= 1; if (u < -0.82 && w >= 6) tn -= 1; } else if (u > 0) tn += 1;
    if (o.grain && hash(Math.floor(t / (o.gl ?? 5)), Math.floor((s + 80) / 2), seed) < 0.16) tn -= 1;
    if (o.rings && Math.floor(t) % o.rings === 0) tn -= 1;
    if (o.endcap && (t < 1 || t > L - 1)) tn -= 1;
    img.px(x, y, idx(R, tn)); } }
// a ring (a wheel rim, a hoop) lit on its upper-right outer edge and its lower-left inner edge
export function ring(img, cx, cy, r0, r1, R, b, o = {}) {
  for (let y = Math.floor(cy - r1) - 1; y <= cy + r1 + 1; y++) for (let x = Math.floor(cx - r1) - 1; x <= cx + r1 + 1; x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d >= r1) continue; const a = Math.atan2(dy, dx); if (o.a0 !== undefined && (a < o.a0 || a > o.a1)) continue;
    const l = (dx / d) * 0.6 - (dy / d) * 0.75, f = (d - r0) / (r1 - r0), outer = f > 0.5; let tn = b;
    if (r1 - r0 >= 2) { tn += outer ? (l > 0.45 ? 1 : l < -0.5 ? -1 : 0) : (l < -0.45 ? 1 : l > 0.5 ? -1 : 0); if (f < 0.25 || f > 0.8) tn += (f > 0.8 ? l > 0 : l < 0) ? 0 : 0; }
    else tn += l > 0.3 ? 1 : l < -0.4 ? -1 : 0;
    if (o.grain && hash(Math.floor((a + 4) * 6), Math.floor(d), 5) < 0.14) tn -= 1;
    img.px(x, y, idx(R, tn)); } }
// a spoked wheel: iron-shod rim, hub, n spokes
export function wheel(img, cx, cy, r, R, b, o = {}) {
  const n = o.n ?? 8, rim = o.rim ?? Math.max(3, r / 6), ph = o.ph ?? 0.3;
  for (let k = 0; k < n; k++) { const a = ph + (k * Math.PI * 2) / n; bar(img, cx, cy, cx + Math.cos(a) * (r - rim), cy + Math.sin(a) * (r - rim), o.sp ?? 3, R, b, { grain: 1, ext: 0 }); }
  ring(img, cx, cy, r - rim, r, R, b, { grain: 1 }); if (o.shod) ring(img, cx, cy, r - 0.1, r + 1.6, I, 3); const hr = o.hub ?? Math.max(3, r / 5); ring(img, cx, cy, 0, hr, R, b + 1); ring(img, cx, cy, hr - 1.5, hr, R, b - 1); img.px(Math.round(cx), Math.round(cy), I[4]); }
// a rivet / nail head, two pixels: lit above, dark below
export const rivet = (img, x, y, R = I) => { img.px(x, y, R[4] ?? R[R.length - 1]); img.px(x, y + 1, R[1]); };
export const rivets = (img, pts, R = I) => pts.forEach(([x, y]) => rivet(img, x, y, R));
// hanging cloth with folds in three tones, its hem cut by shape(i, j, w, h) -> bool; o.fold = fold width, o.emb(img, x, y, w, h)
export function cloth(img, x, y, w, h, R, b, o = {}) {
  const fw = o.fold ?? 7, seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (o.shape && !o.shape(i, j, w, h)) continue;
    const xx = i + Math.round(Math.sin(j / (o.sway ?? 22) + seed) * (o.swayA ?? 1.2)), k = Math.floor((xx + 100) / fw), ph = (((xx + 100) % fw) + fw) % fw / fw; let tn = b;
    const sh = hash(k, 0, seed) * 0.6 - 0.2; tn += ph < 0.28 ? -1 : ph > 0.7 ? 1 : 0; if (sh > 0.25 && ph > 0.55) tn += 0; if (sh < -0.08) tn -= 0;
    if (j < 2) tn -= 1; else if (o.shape && !o.shape(i, j + 2, w, h)) tn -= 1; if (i === w - 1 || (o.shape && !o.shape(i + 1, j, w, h))) tn += 1; if (i === 0) tn -= 1;
    img.px(x + i, y + j, idx(R, tn)); }
  if (o.emb) o.emb(img, x, y, w, h); }
export const swallow = (i, j, w, h) => j < h - 8 || Math.abs(i - w / 2) * 0.9 + (h - j) > w * 0.45 ? true : false;
export const pennant = (i, j, w, h) => Math.abs(i - w / 2) < (w / 2) * (1 - j / h) + 0.5;
// a stone wall field: tall courses, dark and cool
export const wall = (img, x0, y0, x1, y1, b = 2, o = {}) => bricks(img, x0, y0, x1, y1, St, b, { bw: 24, bh: 12, mortar: 1.6, seed: 4, ...o });
// light: bands lifted up the ramp around a flame (a pool cut with a dithered rim), only where something is painted
export function glow(img, cx, cy, rx, ry, steps = 3, o = {}) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const c = img.get(x, y); if (!(c >>> 24)) continue;
    const d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (d >= 1) continue; const t = (1 - d) * steps + (bayer(x, y) - 0.5) * 0.9, k = Math.floor(t + 0.001); if (k > 0) img.px(x, y, lift(c, Math.min(steps, k))); } }
// a turned bell, h tall, centre cx, top at y
export function bigBell(img, cx, y, h, R, b) { const q = (v) => v * h, sh = new Shape(img.w, img.h);
  sh.turn(cx, [[y, q(0.06)], [y + q(0.06), q(0.13)], [y + q(0.16), q(0.2)], [y + q(0.4), q(0.25)], [y + q(0.62), q(0.3)], [y + q(0.8), q(0.4)], [y + q(0.92), q(0.5)], [y + q(1), q(0.52)]], 1);
  render(img, sh, { 1: cyl(R, b, { hi: 1 }) }); for (const f of [0.34, 0.6, 0.9]) for (let x = Math.round(cx - q(0.5)); x < cx + q(0.5); x++) if (sh.get(x, Math.round(y + q(f))) === 1) img.px(x, Math.round(y + q(f)), idx(R, b - 1)); }
// the Company's bell, hung as a crest (uses the stock 9 x 10 bell scaled by the painter, so draw it at its own size)
export const crestBell = (img, cx, y, R, b) => bellG(img, cx, y, R, b);
// a horizontal run of rope-bound crosspieces etc. use bar(); a ground shadow is never baked.
export const done = (img, d = 0) => { fin(img); if (d) dim(img, d); return img; };
// arch predicates: a round arch of half-width hw whose springing line is y = sy, a lancet (pointed) arch likewise
export const roundIn = (cx, sy, hw) => (x, y) => { const dx = x + 0.5 - cx; if (Math.abs(dx) >= hw) return false; return y >= sy ? true : Math.hypot(dx, y + 0.5 - sy) < hw; };
export const lancetIn = (cx, sy, hw) => (x, y) => { const dx = x + 0.5 - cx; if (Math.abs(dx) >= hw) return false; if (y >= sy) return true; const c = dx < 0 ? cx + hw : cx - hw; return Math.hypot(x + 0.5 - c, y + 0.5 - sy) < 2 * hw; };
// fill a predicate's area with fn(x, y) -> colour
export const fillIn = (img, pred, fn, y0 = 0, y1 = img.h, x0 = 0, x1 = img.w) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pred(x, y)) { const c = fn(x, y); if (c) img.px(x, y, c); } };
// a blade-shaped polygon with its east edge lit (steel): pts, base tone
export function plate(img, pts, R, b) { img.poly(pts, idx(R, b)); for (let i = 0; i < pts.length; i++) { const a = pts[i], c = pts[(i + 1) % pts.length]; if (c[1] > a[1] && c[0] >= a[0] - 0.01 && false) img.line(a[0], a[1], c[0], c[1], idx(R, b + 1)); } }

// ---------------------------------------------------------------- round-2 additions (everything here is drawn at real size: 1 m = 37 px)
// a stone wall in 8 px courses (the castle's own course), cool and dark
export const masonry = (img, x0, y0, x1, y1, b = 2.4, o = {}) => bricks(img, x0, y0, x1, y1, St, b, { bw: 22, bh: 8, mortar: 1.5, seed: 4, ...o });
// voussoirs: the ring between two arch predicates (outer, inner), cut into n wedge stones about the centre (cxc, cyc); the stones run
// over the angles th0..th1 (radians, 0 = east, PI/2 = straight up); only y < o.y1 and x0 <= x < x1 are drawn
export function voussoirs(img, outer, inner, cxc, cyc, n, b = 3, o = {}) {
  const th0 = o.th0 ?? 0, th1 = o.th1 ?? Math.PI, x0 = o.x0 ?? 0, x1 = o.x1 ?? img.w, y1 = o.y1 ?? cyc + 1, seed = o.seed ?? 5;
  for (let y = 0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!outer(x, y) || inner(x, y)) continue;
    const dx = x + 0.5 - cxc, dy = cyc - (y + 0.5), r = Math.hypot(dx, dy), th = Math.atan2(dy, dx), u = Math.min(0.9999, Math.max(0, (th - th0) / (th1 - th0))) * n, k = Math.floor(u), f = (u - k) * ((th1 - th0) / n) * r;
    let t = b + (hash(k, 3, seed) > 0.78 ? 0.8 : hash(k, 9, seed) < 0.2 ? -0.6 : 0); if (f < 1) t = b - 1.6; else if (!outer(x, y - 1) || !outer(x - 1, y)) t += 1; if (inner(x, y + 1) || inner(x - 1, y)) t -= 0.6;
    img.px(x, y, idx(St, t)); } }
// the pointed-arch region of half-width hw (+ t of moulding) springing at y = sy: round-arched halves of radius 2 hw about the opposite springing points
export const lancetT = (cx, sy, hw, t = 0) => (x, y) => { const dx = x + 0.5 - cx; if (Math.abs(dx) >= hw + t) return false; if (y >= sy) return true; const c = dx < 0 ? cx + hw : cx - hw; return Math.hypot(x + 0.5 - c, y + 0.5 - sy) < 2 * hw + t; };
// a sword at an angle: pommel at (hx, hy), pointing along `a` (radians; -PI/2 is up). o.bl blade, o.guard, o.grip, o.bw
export function sword(img, hx, hy, a, o = {}) {
  const bl = o.bl ?? 60, gl = o.grip ?? 8, gw = o.guard ?? 14, bw = o.bw ?? 4, ux = Math.cos(a), uy = Math.sin(a); let nx = -uy, ny = ux; if (nx - ny < 0) { nx = -nx; ny = -ny; }
  const P = (t, s = 0) => [hx + ux * t + nx * s, hy + uy * t + ny * s], T = o.steel ?? S;
  let p = P(gl + 1.5), q = P(gl + bl - bw * 1.6); bar(img, p[0], p[1], q[0], q[1], bw, T, o.sb ?? 2.4, { ext: 0 });                     // the blade
  p = P(gl + bl - bw * 1.6); q = P(gl + bl); const e1 = P(gl + bl - bw * 1.6, bw / 2), e2 = P(gl + bl - bw * 1.6, -bw / 2); img.poly([e1, q, e2], idx(T, o.sb ?? 2.4));
  p = P(gl + 5); q = P(gl + bl * 0.78); bar(img, p[0], p[1], q[0], q[1], 1, T, 1, { ext: 0 });                                       // the fuller
  p = P(1); q = P(gl); bar(img, p[0], p[1], q[0], q[1], 2.2, Lt, 2.4, { ext: 0 });                                                      // the grip
  p = P(gl, -gw / 2); q = P(gl, gw / 2); bar(img, p[0], p[1], q[0], q[1], 2.2, o.fit ?? I, o.fb ?? 3.4, { ext: 0 });                    // the cross
  sphere(img, ...P(0), 1.9, o.fit ?? I, o.fb ?? 3.4); }
// an iron wall bracket for a rod end: a plate bolted to the wall (x, y) is the middle of the cup that holds the rod; dir -1 plate on the left, 1 on the right
export function bracket(img, x, y, dir, o = {}) {
  const px = x + dir * 5; bar(img, px, y - 8, px, y + 9, 5, I, 3, { ext: 0 }); rivets(img, [[px - 1, y - 6], [px - 1, y + 5]]);
  bar(img, px, y + 3, x - dir * 1, y + 3, 3, I, 3, { ext: 0 }); bar(img, x - dir * 3, y + 3, x - dir * 3, y - 1, 2, I, 3, { ext: 0 }); bar(img, x + dir * 3, y + 3, x + dir * 3, y - 1, 2, I, 3, { ext: 0 }); }
// a wooden peg / iron nail head driven into a wall, seen from the front
export const nail = (img, x, y, R = I) => { img.px(x, y, R[4]); img.px(x, y + 1, R[1]); };
// a pennon streaming right from (x, y): len long, h tall at the root, forked at the tail
export function flag(img, x, y, len, h, R, b, o = {}) { for (let i = 0; i < len; i++) { const f = i / len, hh = Math.max(2, h * (1 - f * 0.5)), wv = Math.round(Math.sin(i / 5 + (o.ph ?? 0)) * 1.6 * f);
  for (let j = 0; j < hh; j++) { if (f > 0.78 && Math.abs(j - (hh - 1) / 2) < (f - 0.78) * hh * 2.2) continue; const band = o.stripe && Math.floor(j / Math.max(2, hh / 3)) % 2 ? o.stripe : R;
    img.px(x + i, y + j + wv - Math.round(hh / 2), idx(band, (band === R ? b : o.sb ?? b) + (j < 1 ? 1 : j > hh - 2 ? -1 : 0) + ((i + wv) % 7 < 2 ? -1 : i % 7 > 5 ? 1 : 0))); } } }
