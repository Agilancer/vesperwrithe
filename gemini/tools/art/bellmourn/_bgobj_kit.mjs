// Bellmourn's architecture kit, shared by the parallax strips and the background objects. Every painter works on any canvas with
// px / get / poly / map (the object canvas `Ob`, or the wrapping strip canvas `Tx` of _parallax_kit.mjs), so a far house and a near
// house are built the same way: flat side-on fronts, a plastered timber frame that carries its roof, light from the upper right.
// Units are pixels at Straker's scale (64 px tall): doorway 72, ground storey 92, upper storey 84, window 26 x 34. `S` scales a far house.
import { Img, hash as H0 } from '../px.mjs';
import { ENV as E } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, E };
export const W = 512;
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(((Math.floor(x) % W) + W) % W, Math.floor(y), s);
export class Ob extends Img {
  map(x0, y0, x1, y1, fn) { for (let y = Math.max(0, y0 | 0); y < Math.min(this.h, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x < Math.min(this.w, x1 | 0); x++) { const c = this.d[y * this.w + x]; if (c >>> 24) this.d[y * this.w + x] = fn(c, x, y); } }
}
export const fin = (img) => outline(img, E.deep[0]);

export const Hl = E.hall, Cd = E.cloud, St = E.stone, Dp = E.deep, Ea = E.earth, Wd = E.wood, Bk = E.bark, Ir = E.iron, Fl = E.flame, Gd = E.gold, Cp = E.carpet,
  Gl = E.glass, Gr = E.grass, Lf = E.leaf, Sk = E.sky, Mo = E.moon, Bz = E.bronze, Wx = E.wax, Mi = E.mist, Wt = E.water;
const WH = new Map(); for (const R of [Hl, Cd, St, Dp, Ea, Wd, Bk, Ir, Fl, Gd, Cp, Gl, Gr, Lf, Sk, Mo, Bz, Wx, Mi, Wt, E.marble]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const rampOf = (c) => (WH.get(c) || [null])[0];
export const lit = (c, d) => { const w = WH.get(c); if (!w) return c; return w[0][cl(Math.round(w[1] + d), 0, w[0].length - 1)]; };
export const idx = (c) => (WH.get(c) || [0, -1])[1];

// value noise (cell s divides 512 so it wraps)
export function vn(x, y, s, seed = 1) {
  const n = Math.max(1, Math.round(W / s)), sx = W / n, xx = ((x % W) + W) % W, gx = Math.floor(xx / sx), gy = Math.floor(y / s), fx = (xx / sx) - gx, fy = (y / s) - gy;
  const h = (i, j) => hash(((i % n) + n) % n, j, seed), sm = (t) => t * t * (3 - 2 * t);
  const a = h(gx, gy), b = h(gx + 1, gy), c = h(gx, gy + 1), d = h(gx + 1, gy + 1), u = sm(fx), v = sm(fy);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

// ---- washes: the colours a plaster front is limed in -------------------------------------------------------------------------
export const WASH = {
  cream: { R: Hl, b: 5.0 }, rose: { R: Hl, b: 3.9 }, lime: { R: Cd, b: 4.6 }, umber: { R: Ea, b: 4.5 }, bone: { R: Hl, b: 5.4 }, dusk: { R: St, b: 4.2 },
};
// plaster colour at a pixel: lime breaks, damp patches (clusters, never single pixels)
export function plasterAt(w, x, y, seed = 3, o = {}) {
  const n = vn(x, y, 8, seed), m = vn(x, y, 16, seed + 5); let t = w.b;
  if (n > 0.86) t += 0.55; else if (n < 0.1) t -= 0.55;
  if (o.damp && y > o.damp && vn(x, y, 8, seed + 9) > 0.55) t -= 0.7;
  return at(w.R, t);
}
export function plaster(T, x0, y0, x1, y1, w, o = {}) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, plasterAt(w, x, y, o.seed ?? 3, o)); }
// peeled render: a patch of brick showing through (earth + hall), with a ragged lit edge
export function peel(T, x0, y0, w, h, sd = 4) {
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (x + 0.5) / w - 0.5, dy = (y + 0.5) / h - 0.5; const e = 0.5 - Math.hypot(dx * 1.1, dy * 1.2) + (vn(x0 + x, y0 + y, 8, sd) - 0.5) * 0.35; if (e < 0.04) continue;
    const row = Math.floor((y0 + y) / 4), ry = (y0 + y) % 4, off = (row & 1) * 5, jx = (x0 + x + off) % 10; let t = 3.4 + (hash((x0 + x + off) / 10, row, sd) < 0.3 ? -0.7 : hash((x0 + x + off) / 10, row, sd + 1) > 0.75 ? 0.6 : 0);
    if (ry === 3 || jx === 0) t = 2.4; T.px(x0 + x, y0 + y, at(e < 0.1 ? Hl : Ea, e < 0.1 ? 3 : t)); } }

// ---- timber -------------------------------------------------------------------------------------------------------------------
export function beamH(T, x0, y, x1, h, b = 2.4, R = Wd) {
  for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) { let t = b; if (j === 0) t = b + 1.4; else if (j === h - 1) t = b - 1.5; else if (j === h - 2 && h > 5) t = b - 0.6; else if (hash(Math.floor(x / 9), j + y, 7) < 0.17) t = b - 0.6; T.px(x, y + j, at(R, t)); } }
export function beamV(T, x, y0, w, y1, b = 2.4, R = Wd) {
  for (let i = 0; i < w; i++) for (let y = y0; y < y1; y++) { let t = b; if (i === 0) t = b - 1.2; else if (i === w - 1) t = b + 1.3; else if (i === w - 2 && w > 4) t = b + 0.5; else if (hash(x + i, Math.floor(y / 8), 6) < 0.17) t = b - 0.6; T.px(x + i, y, at(R, t)); } }
// a diagonal brace, w wide (measured across x), from (x0, y0) to (x1, y1)
export function brace(T, x0, y0, x1, y1, w = 4, b = 2.4) {
  if (Math.abs(x1 - x0) > Math.abs(y1 - y0)) { const m = (y1 - y0) / (x1 - x0), t = Math.max(3, Math.round(w * 0.9)); const xa = Math.min(x0, x1), xb = Math.max(x0, x1);
    for (let x = xa; x < xb; x++) { const yc = Math.round(y0 + (x + 0.5 - x0) * m); for (let j = 0; j < t; j++) T.px(x, yc + j, at(Wd, b + (j === 0 ? 1.2 : j === t - 1 ? -1.2 : (hash(Math.floor(x / 4), j, 5) < 0.14 ? -0.6 : 0)))); } return; }
  const f = (x, y) => { const xl = x0 + (y - y0) / (y1 - y0) * (x1 - x0), u = x - xl; return at(Wd, u < 1 ? b - 1.2 : u >= w - 1 ? b + 1.2 : b + (hash(Math.floor(x / 3), Math.floor(y / 3), 5) < 0.14 ? -0.6 : 0)); };
  T.poly([[x0, y0], [x0 + w, y0], [x1 + w, y1], [x1, y1]], f); }
// darken plaster-ish pixels in a box by d steps (cast shadow of a proud timber, an eave, an awning)
export function shadow(T, x0, y0, x1, y1, d = 1, only) { T.map(x0, y0, x1, y1, (c) => (only && !only(c) ? c : lit(c, -d))); }

// ---- masonry ------------------------------------------------------------------------------------------------------------------
// ashlar in courses bh high, blocks bw wide; lime and moss kept light. o.R ramp, b base tone
export function ashlar(T, x0, y0, x1, y1, b = 3.6, o = {}) {
  const bw = o.bw || 22, bh = o.bh || 10, R = o.R || St, sd = o.seed || 4;
  for (let y = y0; y < y1; y++) { const r = Math.floor((y - y0) / bh), ry = (y - y0) % bh, off = (r & 1) ? Math.floor(bw / 2) : 0, wv = bw + (hash(r, 2, sd) < 0.5 ? 0 : 4);
    for (let x = x0; x < x1; x++) { const q = x - x0 + off, bx = Math.floor(q / wv), lx = q % wv, hv = hash(bx, r, sd);
      let t = b + (hv < 0.2 ? -0.7 : hv > 0.8 ? 0.7 : 0) + (vn(x, y, 16, sd + 2) > 0.8 ? 0.5 : 0);
      if (ry === bh - 1 || lx === 0) t = b - 1.9; else if (ry === 0) t = b + 0.9; else if (ry === 1 && hv > 0.5) t += 0.3;
      T.px(x, y, at(R, t)); } } }
// rubble: rows of unequal stones
export function rubble(T, x0, y0, x1, y1, b = 3.4, o = {}) {
  const R = o.R || St, sd = o.seed || 6; let y = y0, r = 0;
  while (y < y1) { const h = 6 + Math.floor(hash(r, 1, sd) * 5); let x = x0 - Math.floor(hash(r, 2, sd) * 8), k = 0;
    while (x < x1) { const w = 9 + Math.floor(hash(r, k + 3, sd) * 11), hv = hash(r, k + 40, sd);
      for (let yy = y; yy < Math.min(y + h, y1); yy++) for (let xx = Math.max(x, x0); xx < Math.min(x + w, x1); xx++) { const ry = yy - y, lx = xx - x; let t = b + (hv < 0.25 ? -0.8 : hv > 0.75 ? 0.8 : 0);
        if (ry === h - 1 || lx === 0) t = b - 1.9; else if (ry === 0) t = b + 0.9; else if (lx === w - 1) t = b - 0.9; else if (ry === 1 && lx > 1) t += 0.3; T.px(xx, yy, at(R, t)); }
      x += w; k++; }
    y += h; r++; } }
export function brick(T, x0, y0, x1, y1, b = 3.6, o = {}) {
  const bw = o.bw || 8, bh = o.bh || 4, R = o.R || Ea, sd = o.seed || 2;
  for (let y = y0; y < y1; y++) { const r = Math.floor((y - y0) / bh), ry = (y - y0) % bh, off = (r & 1) ? bw / 2 : 0;
    for (let x = x0; x < x1; x++) { const q = x - x0 + off, bx = Math.floor(q / bw), lx = q % bw, hv = hash(bx, r, sd); let t = b + (hv < 0.2 ? -0.6 : hv > 0.8 ? 0.7 : 0); if (ry === bh - 1 || lx === 0) t = b - 1.4; else if (ry === 0) t += 0.5; T.px(x, y, at(R, t)); } } }
export function slab(T, x0, y0, x1, y1, b = 3.6, R = St) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(R, y === y0 ? b + 1.7 : y === y1 - 1 ? b - 1.6 : x === x1 - 1 ? b + 0.8 : x === x0 ? b - 0.8 : b)); }

// ---- shape tests: a rectangle with a round or pointed head ---------------------------------------------------------------------
export function inShape(x, y, x0, y0, w, h, arch) {
  if (x < x0 || x >= x0 + w || y < y0 || y >= y0 + h) return false; if (!arch) return true;
  const cx = x0 + w / 2, hw = w / 2;
  if (arch === 'round') { const dy = y0 + hw - (y + 0.5); return dy <= 0 || Math.hypot(x + 0.5 - cx, dy) < hw; }
  const rise = w * 0.95, t = (y0 + rise - (y + 0.5)) / rise; return t <= 0 || Math.abs(x + 0.5 - cx) < hw * (1 - Math.pow(t, 1.8));
}

// ---- windows ------------------------------------------------------------------------------------------------------------------
// outer w x h, frame f; lit panes are warm (flame 2..3.4), dark ones are glass with a lit top and right edge
export function win(T, cx, y0, w, h, o = {}) {
  const x0 = Math.round(cx - w / 2), f = o.f ?? (w >= 22 ? 2 : 1), lt = o.lit, arch = o.arch, sd = o.seed ?? 1;
  const cols = o.cols ?? (w >= 22 ? 2 : 1), trans = o.trans ?? (h >= 28 ? Math.round(h * 0.38) : 0), glow = o.glow ?? 0;
  const ix0 = x0 + f, ix1 = x0 + w - f, iy0 = y0 + f, iy1 = y0 + h - f, mxs = []; for (let k = 1; k < cols; k++) mxs.push(Math.floor(ix0 + (ix1 - ix0) * k / cols));
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
    if (!inShape(x, y, x0, y0, w, h, arch)) continue;
    const inner = inShape(x, y, ix0, iy0, ix1 - ix0, iy1 - iy0, arch);
    if (!inner) { const edgeR = !inShape(x + 1, y, x0, y0, w, h, arch), edgeT = !inShape(x, y - 1, x0, y0, w, h, arch), edgeL = !inShape(x - 1, y, x0, y0, w, h, arch); T.px(x, y, at(o.fR || Wd, (o.fb ?? 2.5) + (edgeT ? 1.2 : edgeR ? 0.9 : edgeL ? -1 : y >= y0 + h - 1 ? -1.2 : 0))); continue; }
    // pane space
    const mm = mxs.find((m) => x >= m - 1 && x < m + 1), isMull = mm !== undefined || (trans && y >= y0 + trans && y < y0 + trans + 2);
    if (isMull) { T.px(x, y, at(o.fR || Wd, (o.fb ?? 2.5) - 0.3 + (x === mm ? 0.6 : 0))); continue; }
    // which pane (for a per-pane glow)
    let px0 = ix0, px1 = ix1; for (const m of mxs) { if (x < m - 1) { px1 = Math.min(px1, m - 1); } else if (x >= m + 1) px0 = Math.max(px0, m + 1); }
    const py0 = trans ? (y < y0 + trans ? iy0 : y0 + trans + 2) : iy0, py1 = trans ? (y < y0 + trans ? y0 + trans : iy1) : iy1;
    const pu = (x - px0 + 0.5) / Math.max(1, px1 - px0), pv = (y - py0 + 0.5) / Math.max(1, py1 - py0), pk = hash(Math.floor(px0 / 3), Math.floor(py0 / 3), sd);
    if (lt) { const e = 1 - Math.max(Math.abs(pu - 0.5), Math.abs(pv - 0.5)) * 2; let t = 1.9 + e * 1.5 + (pk - 0.5) * 0.7 + glow; if (x === ix0 || y === iy0) t -= 0.7; T.px(x, y, at(Fl, t)); }
    else { let t = 1.1 + pk * 0.6 + (arch ? 0.3 : 0); if (x === ix1 - 1 || y === iy0) t += 1.1; else if (x === ix0 || y === iy1 - 1) t -= 0.5; if (o.dim) t -= 0.6; T.px(x, y, at(Gl, t)); }
  }
  if (o.sill !== false) { const sw = w + 4, sx = x0 - 2, sy = y0 + h; slab(T, sx, sy, sx + sw, sy + 3, 3.9, o.sillR || St); shadow(T, sx + 1, sy + 3, sx + sw, sy + 6, 1, (c) => !!rampOf(c)); }
  if (o.head === 'stone') { slab(T, x0 - 3, y0 - 5, x0 + w + 3, y0, 3.9, St); }
  else if (o.head === 'timber') beamH(T, x0 - 2, y0 - 4, x0 + w + 2, 4, 2.4);
}
// a pair of plank shutters; open ones stand against the wall beside the window, closed ones cover it (a warm slit in the join)
export function shutters(T, cx, y0, w, h, o = {}) {
  const R = o.R || Gr, b = o.b ?? 1.9, lw = o.lw ?? Math.round(w / 2), x0 = Math.round(cx - (o.gap ?? w) / 2); if (o.gap) w = o.gap;
  const leaf = (xa, wd, side) => { for (let y = y0; y < y0 + h; y++) for (let x = xa; x < xa + wd; x++) { const lx = x - xa, k = Math.floor(lx / 4), rx = lx % 4; let t = b + (hash(k, 3, 8) < 0.25 ? -0.4 : 0); if (rx === 0) t = b - 1.1; else if (rx === 3) t = b + 0.4; if (y === y0) t = b + 1.2; else if (y === y0 + h - 1) t = b - 1.2; T.px(x, y, at(R, t)); }
    for (const yy of [y0 + 5, y0 + h - 7]) for (let x = xa; x < xa + wd; x++) { T.px(x, yy, at(Ir, 2.6)); T.px(x, yy + 1, at(Ir, 1.6)); } };
  if (o.closed) { leaf(x0, lw - 1, -1); leaf(x0 + lw + 1, w - lw - 1, 1); if (o.glow !== false) for (let y = y0 + 2; y < y0 + h - 2; y++) { T.px(x0 + lw - 1, y, at(Fl, 1.6)); T.px(x0 + lw, y, at(Fl, 2.2)); }
    const cy = y0 + 8; for (const xa of [x0 + Math.floor(lw / 2) - 1, x0 + lw + 1 + Math.floor((w - lw) / 2) - 1]) { T.px(xa, cy, at(Fl, 2.2)); T.px(xa + 1, cy, at(Fl, 2.6)); T.px(xa, cy + 1, at(Fl, 2.2)); T.px(xa + 1, cy + 1, at(Fl, 2.6)); T.px(xa, cy + 2, at(Fl, 1.8)); } }
  else { leaf(x0 - lw, lw, -1); leaf(x0 + w, lw, 1); }
}
export function flowerBox(T, cx, y, w, o = {}) {
  const x0 = Math.round(cx - w / 2); for (let j = 0; j < 6; j++) for (let x = x0; x < x0 + w; x++) T.px(x, y + j, at(Wd, j === 0 ? 3.4 : j === 5 ? 1 : x === x0 ? 1.6 : x === x0 + w - 1 ? 3 : 2.3));
  for (let x = x0 + 1; x < x0 + w - 1; x++) { const hgt = 2 + Math.floor(hash(x >> 1, 4, 3) * 3); for (let j = 0; j < hgt; j++) T.px(x, y - 1 - j, at(j > 1 ? Gr : Lf, j > 1 ? 3 : 2)); }
  for (let k = 0; k < Math.floor(w / 6); k++) { const fx = x0 + 3 + k * 6; T.px(fx, y - 4, at(o.flower || Hl, 6)); T.px(fx + 1, y - 4, at(o.flower || Hl, 5)); T.px(fx, y - 5, at(o.flower || Hl, 5)); T.px(fx + 1, y - 5, at(o.flower || Hl, 6)); } }

// ---- doorways: the opening is dark and open (the leaf is not painted here); the frame, lintel and stoop are -----------------------
// opening x0..x1, top y0, floor yb. interior: deep ramp bands; o.glow a warm slit on the far side
export function opening(T, x0, y0, x1, yb, o = {}) {
  const w = x1 - x0, h = yb - y0;
  for (let y = y0; y < yb; y++) for (let x = x0; x < x1; x++) { if (!inShape(x, y, x0, y0, w, h, o.arch)) continue; const u = (y - y0) / h; let t = 1.0 + u * 0.8 + (x < x0 + 3 ? -0.5 : 0) + (x >= x1 - 2 ? 0.3 : 0); if (!o.glow && u > 0.8 && x > x0 + 3) { T.px(x, y, at(Hl, 0.6 + (u - 0.8) * 5 + (x > x0 + w * 0.5 ? 0.6 : 0))); continue; }
    if (o.glow && x >= x0 + w * 0.45 && u > 0.12) { T.px(x, y, at(Hl, 1.2 + u * 1.6 + (x > x1 - 4 ? -0.6 : 0))); continue; } T.px(x, y, at(Dp, t)); }
  // the floor beyond the sill: one lighter band
  for (let x = x0; x < x1; x++) { T.px(x, yb - 4, at(Dp, 2.4)); T.px(x, yb - 3, at(Dp, 1.8)); }
}
// a flat stoop: a slab in front of the sill, lit on top
export function stoop(T, x0, x1, yb, h = 4) { slab(T, x0, yb - h, x1, yb, 3.8, St); for (let x = x0; x < x1; x++) T.px(x, yb - 1, at(St, 1.4)); }
// timber door frame: jambs are posts, lintel beam on top (o.head px), optional pediment hood on brackets
export function timberDoor(T, x0, x1, yb, o = {}) {
  const S = o.S ?? 1, r = (v) => Math.round(v * S), oh = r(72), jw = r(7), lt = r(10);
  opening(T, x0, yb - oh, x1, yb, o); beamV(T, x0 - jw, yb - oh - lt, jw, yb, 2.4); beamV(T, x1, yb - oh - lt, jw, yb, 2.5);
  beamH(T, x0 - jw - 2, yb - oh - lt, x1 + jw + 2, lt, 2.5); stoop(T, x0 - jw - r(6), x1 + jw + r(6), yb, r(4)); shadow(T, x0, yb - oh, x1, yb - oh + 3, 0.8);
}
// stone door: quoined jambs (alternate long and short blocks) and a flat or round head
export function stoneDoor(T, x0, x1, yb, o = {}) {
  const S = o.S ?? 1, r = (v) => Math.round(v * S), oh = o.oh ?? r(72), jw = r(8), ow = x1 - x0, arch = o.arch;
  opening(T, x0, yb - oh, x1, yb, { arch, glow: o.glow });
  const top = yb - oh - (arch ? 0 : r(12));
  if (!arch) { slab(T, x0 - jw - 3, top, x1 + jw + 3, top + r(12), 3.9, St); for (let x = x0 - jw - 3 + 9; x < x1 + jw + 3; x += 11) for (let y = top + 1; y < top + r(12) - 1; y++) T.px(x, y, at(St, 2)); }
  for (let y = top + (arch ? 0 : r(12)); y < yb; y++) { const k = Math.floor((yb - y - 1) / r(10)), ry = (yb - y - 1) % r(10), long = k % 2 === 0;
    for (const side of [-1, 1]) for (let i = 0; i < jw + (long ? 4 : 0); i++) { const x = side < 0 ? x0 - 1 - i : x1 + i; const e = side < 0 ? i : i, t = 3.7 + (ry === 0 ? -1.6 : 0) + (ry === r(10) - 1 ? 0.8 : 0) + (side > 0 ? 0.4 : -0.3) - (hash(k, side, 3) < 0.2 ? 0.6 : 0) + (i === jw + (long ? 3 : -1) && side > 0 ? 0.5 : 0); if (inShape(x, y, x0 - jw - 4, top, ow + 2 * jw + 8, oh + yb - top - oh, false) && !(arch && inShape(x, y, x0, yb - oh, ow, oh, arch))) T.px(x, y, at(St, t)); } }
  if (arch) { const cx = (x0 + x1) / 2, hw = ow / 2, t = r(10), n = 9; const ang0 = Math.PI;
    for (let y = yb - oh - t - 4; y < yb - oh + hw; y++) for (let x = Math.floor(x0 - t - 2); x < x1 + t + 2; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - (yb - oh + hw); const d = arch === 'round' ? Math.hypot(dx, dy) : Math.hypot(Math.abs(dx) - (arch === 'pointed' ? hw * 0.0 : 0) + 0, dy);
      if (dy > 0) continue; if (arch === 'pointed') { const rise = ow * 0.95, tt = (yb - oh + hw - (y + 0.5)) / rise; /* approx */ }
      if (d >= hw && d < hw + t) { const a = Math.atan2(-dy, dx), kk = Math.floor(a / (Math.PI / n)), fr = a / (Math.PI / n) - kk; T.px(x, y, at(St, 3.7 + (hash(kk, 7, 5) < 0.2 ? -0.6 : hash(kk, 8, 5) > 0.75 ? 0.6 : 0) + (fr * (Math.PI / n) * d < 0.9 ? -1.8 : 0) + (d > hw + t - 1.2 ? 0.8 : d < hw + 1 ? -0.7 : 0) + (dx > 0 ? 0.3 : 0))); } } }
  stoop(T, x0 - jw - r(8), x1 + jw + r(8), yb, r(5));
}
// a pent hood over a door on two carved brackets (a porch hood, front view: a little gable with tiled edges)
export function hood(T, cx, y, hw, rise, o = {}) { gableTri(T, cx, y, hw, rise, { ...o, plain: true }); const bw = 5;
  for (const sx of [cx - hw + 5, cx + hw - 5 - bw]) { for (let j = 0; j < 16; j++) { const w = bw - (j > 9 ? Math.floor((j - 9) / 2) : 0); for (let i = 0; i < w; i++) T.px(sx + i + (sx > cx ? bw - w : 0), y + 4 + j, at(Wd, 2.3 + (i === w - 1 ? 1 : i === 0 ? -1 : 0))); } } }

// ---- roofs --------------------------------------------------------------------------------------------------------------------
// the colour of a roof tile at a pixel; d counts rows up from the eave; xr the left of the roof (so joints line up)
export const ROOF = { slate: { R: St, b: 2.9, rh: 5, sw: 10 }, clay: { R: Ea, b: 4.0, rh: 6, sw: 8, clay: true }, pan: { R: Ea, b: 3.9, rh: 7, sw: 10, pan: true }, thatch: { R: Wd, b: 3.3, rh: 9, sw: 6, thatch: true }, shingle: { R: Wd, b: 2.5, rh: 5, sw: 7 }, bluslate: { R: St, b: 3.6, rh: 5, sw: 10 } };
export function roofTone(k, x, y, yE, xr, bias = 0, sd = 2) {
  const K = typeof k === 'string' ? ROOF[k] : k, d = yE - 1 - y, rh = K.rh, r = Math.floor(d / rh), ry = d % rh, off = (r & 1) ? Math.floor(K.sw / 2) : 0, q = x - xr + off, bx = Math.floor(q / K.sw), lx = q % K.sw, hv = hash(bx, r, sd);
  let t = K.R === St ? K.b + bias : K.b + bias;
  if (K.thatch) { const sk = hash(x >> 1, r, 2); t = K.b + bias + (sk < 0.2 ? -0.55 : sk > 0.82 ? 0.55 : 0); if (ry >= rh - 2) t -= 1.5; else if (ry <= 1) t += 0.6; else if (ry === 4 && (r & 1)) t += 1.0; else if (ry === 3 && (r & 1)) t -= 0.8; return at(K.R, t); }
  if (K.pan) { const lp = ((x - xr) % K.sw + K.sw) % K.sw; t = K.b + bias + (lp < 2 ? -1.1 : lp < 4 ? -0.2 : lp < 7 ? 0.9 : lp < 8 ? 0.3 : -0.7); if (ry === rh - 1 && lp < 6) t -= 1.2; else if (ry === 0 && lp >= 3 && lp < 7) t += 0.5; if (hash(Math.floor((x - xr) / K.sw), r, sd) > 0.85) t -= 0.5; return at(K.R, t); }
  t += (hv < 0.2 ? -0.6 : hv > 0.82 ? 0.7 : 0);
  if (ry === rh - 1) t -= 1.7; else if (lx === 0) t -= 1.3; else if (ry === 0) t += 0.9; else if (K.clay && hv > 0.9) { return at(Hl, 3.2); }
  if (K.R === St && hv > 0.94 && ry < 3 && ry > 0) return at(Gl, 1.6);
  return at(K.R, t);
}
// the eave-front roof, seen straight on: tile courses from the eave (yE) to the ridge (yR), a ridge cap, gable-end verges
export function roofEave(T, xa, xb, yE, yR, o = {}) {
  const k = o.kind || 'slate', K = typeof k === 'string' ? ROOF[k] : k, mid = (xa + xb) / 2, hw = (xb - xa) / 2;
  const hip = o.hip ?? 0, ins = (y) => Math.round((yE - y) / Math.max(1, yE - yR) * hip);
  for (let y = yR; y < yE; y++) for (let x = xa + ins(y); x < xb - ins(y); x++) { const bias = Math.round(((x - mid) / hw) * 0.7 * 2) / 2 + (o.tone ?? 0); T.px(x, y, roofTone(k, x, y, yE, xa, bias, o.seed ?? 2)); }
  const rb = K.b + (o.tone ?? 0);
  for (let x = xa + hip; x < xb - hip; x++) { T.px(x, yR, at(K.R, rb + 1.8)); T.px(x, yR + 1, at(K.R, rb + 0.9)); T.px(x, yR + 2, at(K.R, rb - 0.4)); T.px(x, yR + 3, at(K.R, rb - 1.5)); }
  for (let y = yR; y < yE; y++) { const n = ins(y); for (let i = 0; i < 3; i++) { T.px(xa + n + i, y, at(K.R, rb + (i === 0 ? -1.4 : i === 1 ? -0.6 : 0))); T.px(xb - 1 - n - i, y, at(K.R, rb + (i === 0 ? 1.6 : 1.0))); } }
  // fascia board and the shadow it throws on the wall
  for (let x = xa; x < xb; x++) { T.px(x, yE, at(Wd, 3.2)); T.px(x, yE + 1, at(Wd, 2.2)); T.px(x, yE + 2, at(Wd, 1.0)); }
  shadow(T, xa + 3, yE + 3, xb - 2, yE + (o.cast ?? 6), 1.6, (c) => !!rampOf(c));
}
// a gable triangle (cx, apex at yE - rise): used for the wall above the eave line; o.plain draws only the roof verge
export function gableTri(T, cx, yE, hw, rise, o = {}) {
  const k = o.kind || 'slate', K = typeof k === 'string' ? ROOF[k] : k, s = rise / hw, ov = o.ov ?? 10, vt = o.vt ?? 6, L = (x) => yE - rise * (1 - Math.abs(x - cx) / hw);
  if (!o.plain) {
    const w = o.wash || WASH.cream; T.poly([[cx - hw, yE], [cx, yE - rise], [cx + hw, yE]], (x, y) => plasterAt(w, x, y, o.seed ?? 3));
    if (o.stone) T.poly([[cx - hw, yE], [cx, yE - rise], [cx + hw, yE]], (x, y) => { const r = Math.floor((yE - y) / 9), q = x + (r & 1) * 11; const ry = (yE - y) % 9, lx = ((q % 22) + 22) % 22; const hv = hash(Math.floor(q / 22), r, 4); return at(St, 3.4 + (ry === 0 || lx === 0 ? -1.8 : ry === 8 ? 0.8 : hv < 0.2 ? -0.7 : hv > 0.8 ? 0.6 : 0)); });
  }
  if (o.chim) chimney(T, o.chim.x, Math.round(L(o.chim.x + (o.chim.w ?? 16) / 2)) + 24, o.chim.h, { ...o.chim, flash: false });
  // verge bands
  const band = (sgn) => { const xe = cx + sgn * (hw + ov), pts = [[xe, L(xe) - vt], [cx, L(cx) - vt], [cx, L(cx)], [xe, L(xe)]];
    T.poly(pts, (x, y) => { const lx = Math.abs(x - cx), seg = Math.floor(lx / 7), top = y - (L(x) - vt), rb = K.b + (sgn > 0 ? 0.6 : -0.9) + (hash(seg, sgn, 6) < 0.3 ? -0.4 : hash(seg, sgn, 7) > 0.75 ? 0.4 : 0);
      if (top <= 0) return at(K.R, rb + (sgn > 0 ? 1.6 : 0.6)); if (y >= L(x) - 1) return at(K.R, rb - 1.8); if (lx % 7 === 0) return at(K.R, rb - 1.2); return at(K.R, rb); }); };
  if (!o.plain) {
    // shadow under the verge and the rake timber
    T.map(cx - hw, yE - rise, cx + hw + 1, yE, (c, x, y) => (y >= L(x) && y < L(x) + 4 ? lit(c, -1.6) : c));
    T.poly([[cx - hw + 1, yE], [cx, yE - rise + 4], [cx, yE - rise + 10], [cx - hw + 11, yE]], (x, y) => at(Wd, 2.0 + (y < L(x) + 2 ? 0.4 : 0)));
    T.poly([[cx + hw - 1, yE], [cx, yE - rise + 4], [cx, yE - rise + 10], [cx + hw - 11, yE]], (x, y) => at(Wd, 2.7 + (y < L(x) + 2 ? 0.5 : 0)));
    if (o.truss !== false) { const yc = Math.round(yE - rise * 0.42), hwc = Math.round(hw * (1 - 0.42)) ; beamH(T, cx - hwc + 4, yc, cx + hwc - 3, 5, 2.4); beamV(T, cx - 2, yE - rise + 8, 5, yc, 2.4);
      brace(T, cx - 3, yc + 5, cx - hw * 0.45, yE - 2, 4, 2.4); brace(T, cx + 2, yc + 5, cx + hw * 0.45 - 4, yE - 2, 4, 2.4); }
  }
  band(-1); band(1);
  for (const sgn of [-1, 1]) { const xe = cx + sgn * (hw + ov); for (let y = Math.round(L(xe)) - vt; y < Math.round(L(xe)) + 1; y++) T.px(sgn > 0 ? xe - 1 : xe, y, at(K.R, K.b + (sgn > 0 ? 1.4 : -1.6))); }
  if (o.finial !== false && !o.plain) { const ya = Math.round(yE - rise - vt); for (let j = 0; j < 9; j++) { const w = j === 2 || j === 3 ? 4 : j === 6 ? 3 : 2; for (let i = 0; i < w; i++) T.px(cx - (w >> 1) + i, ya - j, at(Wd, 2.5 + (i === w - 1 ? 1 : i === 0 ? -1 : 0))); } }
}
// a stone or brick chimney stack with weathering, a cap, and pots (flues)
export function chimney(T, x, yBase, h, o = {}) {
  const w = o.w ?? 16, pots = o.pots ?? 2, top = yBase - h, R = o.R || Ea, b = o.b ?? 3.5;
  for (let y = top + 4; y < yBase; y++) for (let i = 0; i < w; i++) { const xx = x + i, row = Math.floor((y - top) / 4), ry = (y - top) % 4, off = (row & 1) * 4, jx = (i + off) % 8; let t = b + (hash(Math.floor((i + off) / 8), row, 4) < 0.2 ? -0.5 : hash(Math.floor((i + off) / 8), row, 5) > 0.8 ? 0.6 : 0);
    if (ry === 3 || jx === 0) t = b - 1.3; else if (ry === 0) t += 0.4; if (i < 2) t -= 0.9; else if (i >= w - 3) t += 0.9 + (i === w - 1 ? 0.3 : 0); T.px(xx, y, at(R, t)); }
  const wy = top + Math.round(h * 0.45); for (let i = -1; i < w + 1; i++) { T.px(x + i, wy, at(St, 4.6)); T.px(x + i, wy + 1, at(St, 3.4)); T.px(x + i, wy + 2, at(St, 1.8)); }
  for (let j = 0; j < 4; j++) for (let i = -2; i < w + 2; i++) T.px(x + i, top + j, at(St, j === 0 ? 5.3 : j === 3 ? 1.6 : 3.8 + (i > w - 4 ? 0.7 : 0)));
  if (o.flash !== false) for (let i = -1; i < w + 1; i++) { T.px(x + i, yBase, at(Ir, 3.8)); T.px(x + i, yBase + 1, at(Ir, 2)); }
  const gap = w / (pots + 1);
  for (let p = 0; p < pots; p++) { const pc = Math.round(x + gap * (p + 1)), pw = 6, ph = 9 + (p % 2); for (let j = 0; j < ph; j++) { const ww = j < 2 ? pw : j > ph - 3 ? pw - 1 : pw - 2 + (j % 5 === 0 ? 1 : 0); for (let i = 0; i < ww; i++) { const xx = pc - (ww >> 1) + i; T.px(xx, top - 1 - j + 0, at(Ea, 4.4 + (i === ww - 1 ? 0.9 : i === 0 ? -1 : 0) + (j < 1 ? 0.5 : 0))); } }
    for (let i = -2; i < 2; i++) T.px(pc + i, top - ph, at(Dp, 0.2)); for (let i = -3; i < 3; i++) T.px(pc + i, top - ph + 1, at(Ea, 5)); }
}

// ---- cloth, signs, lamps ----------------------------------------------------------------------------------------------------------
// a shop awning seen front-on: roller bar on top, stripes in two ramps, a scalloped valance; its shadow falls on what is below
export function awning(T, x0, x1, yTop, yBot, o = {}) {
  const A = o.A || [Cp, 2.7], B = o.B || [Hl, 5.2], sw = o.sw ?? 6, vh = o.vh ?? 7, h = yBot - yTop;
  for (let y = yTop; y < yBot; y++) for (let x = x0; x < x1; x++) { const k = Math.floor((x - x0) / sw), a = k % 2 === 0, [R, b] = a ? A : B, ry = (x - x0) % sw, u = (y - yTop) / h; let t = b + (u < 0.1 ? 0.6 : 0) + (ry === 0 ? -0.9 : ry === sw - 1 ? 0.6 : 0) + (x > x0 + (x1 - x0) * 0.7 ? 0.4 : 0) - (u > 0.55 && ry === 0 ? 0.4 : 0);
    const scal = y >= yBot - vh ? (() => { const sx = (x - x0) % sw, dip = Math.round(vh * 0.55 * Math.sin(Math.PI * (sx + 0.5) / sw)); return y < yBot - vh + dip + Math.round(vh * 0.2) ? t : -99; })() : t; if (scal === -99) continue; T.px(x, y, at(R, scal)); }
  // bottom edge fringe: dark line under each scallop
  for (let x = x0; x < x1; x++) { const sx = (x - x0) % sw, dip = Math.round(vh * 0.55 * Math.sin(Math.PI * (sx + 0.5) / sw)), y = yBot - vh + dip + Math.round(vh * 0.2); T.px(x, y, at(Dp, 1.2)); }
  beamH(T, x0 - 2, yTop - 3, x1 + 2, 4, 2.2, Ir === o.R ? Ir : Wd);
  shadow(T, x0 + 2, yBot + 1, x1, yBot + (o.cast ?? 8), 1.2, (c) => !!rampOf(c) && ![Fl].includes(rampOf(c)));
}
// a bracket lantern: iron arm, a cage of iron with a lit glass, a cap and a ring
export function lantern(T, x, y, dir = 1, o = {}) {
  const bw = 9, bh = 14, lx = x + dir * 13 - (dir < 0 ? bw - 1 : 0);
  for (let i = 0; i < 14; i++) { T.px(x + dir * i, y, at(Ir, 3.6)); T.px(x + dir * i, y + 1, at(Ir, 2)); } for (let i = 0; i < 9; i++) T.px(x + dir * i, y + 3 + Math.round(i * 0.9), at(Ir, 2.4));
  for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) { const edge = i === 0 || i === bw - 1 || j === 0 || j === bh - 1 || j === 2 || j === bh - 3; let c;
    if (j < 2) c = at(Ir, 3.4 + (i > bw / 2 ? 0.8 : 0)); else if (edge) c = at(Ir, i === bw - 1 ? 3.4 : 2); else { const e = 1 - Math.max(Math.abs(i - bw / 2 + 0.5) / (bw / 2), Math.abs(j - bh / 2) / (bh / 2)); c = at(Fl, 2.2 + e * 2.2); } T.px(lx + i, y + 2 + j, c); }
  T.px(lx + 4, y + 1, at(Ir, 3)); T.px(lx + 3, y, at(Ir, 3)); T.px(lx + 4, y, at(Ir, 4)); T.px(lx + 5, y, at(Ir, 3));
}
// a hanging sign on an iron bracket from the wall at (x, y): arm of length L to dir, scroll brace, board w x h on two links
export function hangSign(T, x, y, L, w, h, dir, paintBoard, o = {}) {
  for (let i = 0; i <= L; i++) { T.px(x + dir * i, y, at(Ir, 4)); T.px(x + dir * i, y + 1, at(Ir, 2.2)); }
  for (let i = 0; i < Math.round(L * 0.6); i++) { T.px(x + dir * i, y + 3 + Math.round((Math.round(L * 0.6) - i) * 0.45), at(Ir, 3)); }
  for (let j = 0; j < 4; j++) { T.px(x + dir * L, y + 1 + j, at(Ir, 3)); } T.px(x + dir * (L + 1), y + 1, at(Ir, 3.6)); T.px(x + dir * (L + 1), y, at(Ir, 3.6));
  const bx = dir > 0 ? x + L - w - 1 + (o.shift ?? 4) : x - L + 1 - (o.shift ?? 4), by = y + 6;
  for (const lx of [bx + 3, bx + w - 4]) { T.px(lx, y + 2, at(Ir, 3.4)); T.px(lx, y + 3, at(Ir, 2.4)); T.px(lx, y + 4, at(Ir, 3.4)); T.px(lx, y + 5, at(Ir, 2.4)); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = i === 0 ? -1.2 : i === w - 1 ? 1.2 : j === 0 ? 1.4 : j === h - 1 ? -1.4 : (i === 1 || j === 1 || i === w - 2 || j === h - 2) ? -0.4 : null;
    T.px(bx + i, by + j, e !== null ? at(Wd, 2.5 + e) : (o.field ? at(o.field[0], o.field[1] + (i > w * 0.7 ? 0.4 : 0)) : at(Wd, 3.2))); }
  paintBoard(T, bx + Math.floor(w / 2), by + Math.floor(h / 2), w - 4, h - 4);
  return { bx, by };
}
// a flat name board (fascia) over a door or on a bressummer
export function fascia(T, x0, y0, w, h, field = [Cp, 1.6]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = i === 0 ? -1 : i === w - 1 ? 1 : j === 0 ? 1.4 : j === h - 1 ? -1.4 : null; T.px(x0 + i, y0 + j, e !== null ? at(Wd, 2.4 + e) : at(field[0], field[1] + (j === 1 ? 0.3 : 0))); } }
// small painted emblems, centred (cx, cy); they use the sign's own two or three inks
export const EMB = {
  bell(T, cx, cy) { const rows = ['..bb..', '.bBBb.', '.bBBc.', 'bBBBcc', 'bBBBcc', 'bBBBcc', 'bbbbcc', '..dd..']; rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const k = r[i]; if (k === '.') continue; T.px(cx - 3 + i, cy - 4 + j, at(Bz, k === 'b' ? 4 : k === 'B' ? 4.4 : k === 'c' ? 3.2 : 2.2)); } }); },
  loaf(T, cx, cy) { for (const [dx, dy] of [[-4, 2], [3, -1]]) for (let j = -2; j <= 2; j++) for (let i = -4; i <= 4; i++) { if (Math.hypot(i / 4.4, j / 2.6) <= 1) T.px(cx + dx + i, cy + dy + j - 1, at(Wd, 4.1 + (j < 0 ? 0.8 : j > 1 ? -0.9 : 0) + ((i + 8) % 4 === 0 && j < 1 ? -0.8 : 0))); } },
  shears(T, cx, cy) { for (let k = -3; k <= 3; k++) { T.px(cx + k, cy - 5 + Math.abs(k) + 3, at(Ir, 5)); T.px(cx - k, cy - 5 + Math.abs(k) + 3, at(Ir, 4)); } for (const dx of [-3, 3]) { for (let i = -1; i <= 1; i++) { T.px(cx + dx + i, cy + 4, at(Ir, 5)); T.px(cx + dx + i, cy + 6, at(Ir, 4)); } T.px(cx + dx - 2, cy + 5, at(Ir, 4)); T.px(cx + dx + 2, cy + 5, at(Ir, 5)); } },
  mortar(T, cx, cy) { for (let j = 0; j < 6; j++) for (let i = -5 + Math.floor(j / 2); i <= 5 - Math.floor(j / 2); i++) T.px(cx + i, cy + j, at(Bz, 3.2 + (i > 1 ? 0.9 : i < -3 ? -0.6 : 0) + (j === 0 ? 0.6 : 0))); for (let k = 0; k < 9; k++) { T.px(cx + 3 + Math.floor(k * 0.7), cy - 5 + Math.floor(k * 0.9), at(Hl, 5.2)); T.px(cx + 4 + Math.floor(k * 0.7), cy - 5 + Math.floor(k * 0.9), at(Hl, 4)); } },
  candle(T, cx, cy) { for (let j = 0; j < 9; j++) for (let i = -2; i <= 2; i++) T.px(cx + i, cy - 1 + j, at(Wx, i > 0 ? 2 : i < -1 ? 0.2 : 1.2)); for (let i = -3; i <= 3; i++) T.px(cx + i, cy + 8, at(Bz, 3.2)); for (let j = 0; j < 5; j++) { const hw = j < 1 ? 0 : j > 3 ? 1 : 1; for (let i = -hw; i <= hw; i++) T.px(cx + i, cy - 2 - j, at(Fl, j < 2 ? 3.5 : 2.4)); } T.px(cx, cy - 1, at(Dp, 1)); },
  pig(T, cx, cy) { for (let j = -3; j <= 3; j++) for (let i = -6; i <= 5; i++) if (Math.hypot(i / 6.4, j / 3.6) <= 1) T.px(cx + i, cy + j, at(Hl, 5.4 + (j < -1 ? 0.5 : j > 1 ? -1.2 : 0))); for (const lx of [-4, -1, 2, 4]) for (let j = 0; j < 3; j++) { T.px(cx + lx, cy + 3 + j, at(Hl, 4.3)); T.px(cx + lx + 1, cy + 3 + j, at(Hl, 3.2)); } for (let j = -2; j <= 1; j++) for (let i = 5; i < 8; i++) T.px(cx + i, cy + j, at(Hl, 6)); T.px(cx + 7, cy, at(Hl, 4)); T.px(cx + 3, cy - 4, at(Hl, 6)); T.px(cx + 4, cy - 3, at(Hl, 4.4)); T.px(cx + 4, cy - 1, at(Dp, 1)); T.px(cx - 7, cy - 2, at(Hl, 4.6)); T.px(cx - 8, cy - 3, at(Hl, 4.6)); },
  barrel(T, cx, cy) { for (let j = -5; j <= 5; j++) { const hw = 4 - Math.floor(j * j / 14); for (let i = -hw; i <= hw; i++) T.px(cx + i, cy + j, at(Wd, 3.8 + (i > 1 ? 0.7 : i < -2 ? -0.8 : 0))); } for (const j of [-3, 3]) for (let i = -4; i <= 4; i++) { const hw = 4 - Math.floor(j * j / 14); if (Math.abs(i) <= hw) T.px(cx + i, cy + j, at(Ir, 3.5)); } },
  boot(T, cx, cy) { for (let j = -5; j <= 4; j++) for (let i = -3; i <= 2; i++) T.px(cx + i, cy + j, at(Wd, 2.8 + (i > 0 ? 0.7 : -0.4))); for (let j = 2; j <= 4; j++) for (let i = 3; i <= 7; i++) T.px(cx + i, cy + j, at(Wd, 3 + (j === 2 ? 0.6 : 0))); for (let i = -3; i <= 7; i++) T.px(cx + i, cy + 5, at(Dp, 1.6)); },
  hammer(T, cx, cy) { for (let j = -5; j <= 5; j++) { T.px(cx, cy + j, at(Wd, 4.2)); T.px(cx + 1, cy + j, at(Wd, 3)); } for (let j = -5; j <= -3; j++) for (let i = -4; i <= 5; i++) T.px(cx + i, cy + j, at(Ir, j === -5 ? 5 : i > 3 ? 4.4 : 3.4)); for (let i = -5; i <= 6; i++) { T.px(cx + i, cy + 3, at(Ir, 4.2)); T.px(cx + i, cy + 4, at(Ir, 3)); T.px(cx + i, cy + 5, at(Ir, 1.8)); } },
  key(T, cx, cy) { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.hypot(i, j) <= 2.4 && Math.hypot(i, j) >= 1.2) T.px(cx - 4 + i, cy + j, at(Ir, 4.6)); for (let i = -2; i < 6; i++) { T.px(cx + i, cy, at(Ir, 4.6)); T.px(cx + i, cy + 1, at(Ir, 3)); } for (const i of [3, 5]) { T.px(cx + i, cy + 2, at(Ir, 4)); T.px(cx + i, cy + 3, at(Ir, 3.4)); } },
  cloth(T, cx, cy) { for (let k = 0; k < 4; k++) for (let j = -4; j <= 4; j++) for (let i = 0; i < 4; i++) T.px(cx - 8 + k * 4 + i, cy + j, at(k % 2 ? Gl : Cp, k % 2 ? 3 : 3 + (i > 2 ? 0.5 : 0)) ); },
  horseshoe(T, cx, cy) { for (let a = 0; a <= 12; a++) { const t = Math.PI * 0.12 + a / 12 * (Math.PI * 0.76 + Math.PI * 0.0); } for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i, j); if (d <= 5.4 && d >= 3.2 && !(j > 1 && Math.abs(i) < 4.6 && d < 4.6 || (j > 3.2 && Math.abs(i) < 3))) T.px(cx + i, cy + j - 1, at(Ir, 4 + (i > 2 ? 0.7 : i < -2 ? -0.8 : 0))); } },
  wheat(T, cx, cy) { for (let j = -5; j <= 5; j++) T.px(cx, cy + j, at(Wd, 4)); for (let k = 0; k < 4; k++) { T.px(cx - 1, cy - 4 + k * 2, at(Wd, 5)); T.px(cx - 2, cy - 5 + k * 2, at(Wd, 4)); T.px(cx + 1, cy - 4 + k * 2, at(Wd, 4)); T.px(cx + 2, cy - 5 + k * 2, at(Wd, 5)); } },
};

// ---- finishing ----------------------------------------------------------------------------------------------------------------------
// run a painter on an Ob(W, H) with the ground on the last row; crop to what was drawn (width) keeping the foot at the bottom; outline
export function mk(W, H, fn, o = {}) {
  const T = new Ob(W, H); fn(T, W, H); const b = T.bounds(); const c = T.crop(Math.max(0, b.x - 1), Math.max(0, b.y - 1), Math.min(W, b.w + 2), H - Math.max(0, b.y - 1)); const out = new Ob(c.w + 2, c.h + 1); out.blit(c, 1, 1); fin(out);
  return out; }
// a dormer on a tiled roof: a small front with a window and its own little gable; its two cheeks run back into the roof as crisp
// 45-degree triangles (the left one moonlit, the right in shade), each edged with a lead flashing that steps one pixel per row
export function dormer(T, cx, yBase, w, o = {}) {
  const hF = o.hF ?? 30, wash = o.wash || WASH.cream, x0 = Math.round(cx - w / 2), k = o.kind || 'slate', ch = Math.max(5, Math.round(hF * 0.42));
  for (let j = 0; j < ch; j++) for (let i = 0; i <= j; i++) { const y = yBase - ch + j, edge = i === j;
    T.px(x0 - 1 - i, y, edge ? at(Ir, 3.6) : lit(plasterAt(wash, x0 - 1 - i, y, 9), 0.6));
    T.px(x0 + w + i, y, edge ? at(Ir, 2.2) : lit(plasterAt(wash, x0 + w + i, y, 9), -1.6)); }
  plaster(T, x0, yBase - hF, x0 + w, yBase, wash, { seed: 7 }); beamV(T, x0, yBase - hF, 3, yBase, 2.4); beamV(T, x0 + w - 3, yBase - hF, 3, yBase, 2.4); beamH(T, x0, yBase - 3, x0 + w, 3, 2.2);
  win(T, cx, yBase - hF + 5, w - 10, hF - 10, { lit: o.lit, f: 1, cols: 1, trans: 0, seed: 5, sill: false }); beamH(T, x0, yBase - hF, x0 + w, 3, 2.4);
  gableTri(T, cx, yBase - hF, Math.round(w / 2) + 1, o.rise ?? 13, { kind: k, plain: true, ov: 4, vt: 5 });
  shadow(T, x0 - 3, yBase - 2, x0 + w + 3, yBase + 4, 1.5, (c) => !!rampOf(c)); }
// a loft hoist: a beam projecting from the gable with a pulley and a rope
export function hoist(T, x, y, L = 22) { beamH(T, x, y, x + L, 4, 2.4); for (let i = 0; i < 9; i++) T.px(x + 3 + i, y + 4 + Math.floor(i * 0.9), at(Wd, 2.2 + (i > 4 ? 0.4 : 0))); const px = x + L - 3; for (let j = 0; j < 4; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j - 1.5) <= 3) T.px(px + i, y + 4 + j, at(Ir, 3.4 + (i > 0 ? 0.6 : -0.5))); for (let j = 8; j < 30; j++) { T.px(px, y + j, at(Wd, 4.2)); if (j % 3 === 0) T.px(px + 1, y + j, at(Wd, 2.4)); } for (let j = 0; j < 4; j++) { T.px(px - 1, y + 30 + j, at(Ir, 3)); T.px(px + 1, y + 30 + j, at(Ir, 3)); } T.px(px, y + 33, at(Ir, 3)); }
