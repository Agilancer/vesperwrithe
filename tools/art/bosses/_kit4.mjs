// Painting kit shared by five boss painters (observatory, ramparts, oubliette, keep, spire). Not a pack itself (the
// leading underscore keeps tools/bake_packs.mjs off it). Everything here is rasterised on the grid: shaded solids,
// rings seen at any turn, glows in ordered dither, every angle a missile flies at drawn on its own, and a labelled
// contact sheet. Built on tools/art/px.mjs and tools/art/rig.mjs; one light, as rig.mjs has it.
import { Img, C, clamp, lerp, hash, bayer, Atlas } from '../px.mjs';
import { Frame, ribbon, cyl, LIGHT, ikp, dir, add, sub, len } from '../rig.mjs';
import { raster } from '../../../src/font.js';

export { Img, C, clamp, lerp, hash, bayer, Frame, ribbon, cyl, LIGHT, ikp, dir, add, sub, len };
export const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
export const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
export const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
export const perp = (u) => [-u[1], u[0]];
export const mid = (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const seg = (L, a, b, w0, w1, R, bias = 0, o) => ribbon(L, [a, b], [w0, w1], cyl(R, { bias }), o);
export const rib = (L, pts, ws, R, bias = 0, o) => ribbon(L, pts, ws, cyl(R, { bias }), o);
// cloth: the cylinder light with folds running down the strip
export const folds = (R, o = {}) => (s, u, x, y, nx, ny) => tone(R, lit(s, nx, ny) + Math.sin(s * (o.n || 2.4) * Math.PI + (o.ph || 0) + u * (o.tw || 0.05)) * (o.d ?? 0.16) + (o.bias || 0));

// a lit ellipsoid; fn(x, y, u, v, colour, k) may change any pixel (k = how square-on to the light it is)
export function orb(L, cx, cy, rx, ry, R, bias = 0, fn) {
  L.ellipse(cx, cy, rx, ry, (x, y, u, v) => { const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), k = u * LIGHT[0] + v * LIGHT[1] + nz * LIGHT[2]; const c = tone(R, (k + 0.3) / 1.28 + bias); return fn ? fn(x, y, u, v, c, k) : c; });
}
// a flat plate (a polygon) facing the way n points (x, y, z toward the eye): one tone, a lit rim on the edge that faces
// the light and a dark one on the edge away from it
export function plate(L, pts, R, i, o = {}) {
  const tmp = new Img(L.w, L.h); tmp.poly(pts, R[i]);
  const lx = LIGHT[0] >= 0 ? 1 : -1;
  for (let y = 0; y < tmp.h; y++) for (let x = 0; x < tmp.w; x++) {
    if (!tmp.a(x, y)) continue; let c = R[i];
    if (o.rim !== false && (!tmp.a(x, y - 1) || !tmp.a(x + lx, y))) c = R[clamp(i + (o.up ?? 1), 0, R.length - 1)];
    else if (o.rim !== false && (!tmp.a(x, y + 1) || !tmp.a(x - lx, y))) c = R[clamp(i - (o.down ?? 1), 0, R.length - 1)];
    if (o.fn) c = o.fn(x, y, c) ?? c; if (c) L.px(x, y, c);
  }
}
// one ring of radius r about (cx, cy), w px thick: its plane tipped `tilt` deg about the x axis, then turned `turn` deg
// about the upright. half: 1 the near half only, -1 the far half only, 0 the whole. gap: [a0, a1] (deg) left out.
export function ring(L, cx, cy, r, tilt, turn, R, o = {}) {
  const ti = (tilt * Math.PI) / 180, tu = (turn * Math.PI) / 180, w = o.w || 2, half = o.half || 0, n = Math.ceil(r * 10);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, deg = (a * 180) / Math.PI; if (o.gap && deg > o.gap[0] && deg < o.gap[1]) continue;
    const x = Math.cos(a) * r, y = Math.sin(a) * r, y1 = y * Math.cos(ti), z1 = y * Math.sin(ti), x2 = x * Math.cos(tu) + z1 * Math.sin(tu), z2 = -x * Math.sin(tu) + z1 * Math.cos(tu);
    if (half > 0 && z2 < 0) continue; if (half < 0 && z2 >= 0) continue;
    const k = (x2 * LIGHT[0] + y1 * LIGHT[1] + z2 * LIGHT[2]) / r, c = tone(R, (k + 0.75) / 1.6 - (z2 < 0 ? 0.3 : 0) + (o.bias || 0));
    L.rect(Math.round(cx + x2 - w / 2), Math.round(cy + y1 - w / 2), w, w, c);
  }
}
// a glow in ordered dither, laid only on empty pixels (after the outline, so the outline never rings it).
// R runs from the faint edge to the bright core. k: how full it is at the core (1 = solid).
export function glow(img, cx, cy, rx, R, o = {}) {
  const ry = o.ry || rx, k = o.k ?? 0.9, x0 = Math.floor(cx - rx), x1 = Math.ceil(cx + rx), y0 = Math.floor(cy - ry), y1 = Math.ceil(cy + ry);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    if (img.a(x, y) && !o.over) continue; const d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (d >= 1) continue;
    const t = (1 - d) * k; if (bayer(x + (o.ph || 0), y) >= t * t * 1.6 + (t > 0.55 ? 0.3 : 0)) continue;
    img.px(x, y, R[clamp(Math.floor((1 - d) * R.length * 1.1), 0, R.length - 1)]);
  }
}
// n directions round the clock, y down: direction i points at angle i * 360 / n from +x (so i = 0 flies right)
export const DIRS = (n) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return [Math.cos(a), Math.sin(a)]; });
// a ragged edge: true where column x is cut short by up to n px (clusters two pixels wide, never one)
export const tatter = (x, n, seed = 0) => Math.floor(hash(x >> 1, seed, 7) * (n + 1));
// erase pixels in a dissolving pattern (a body coming apart), clusters of two
export function dissolve(img, d, seed = 0) { for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (bayer(x >> 1, y >> 1) * 0.55 + hash(x >> 2, y >> 2, seed) * 0.45 < d) img.px(x, y, 0); return img; }

// ---------------------------------------------------------------- the pack: frames, animations and the contact sheet
export class Pack {
  constructor(id, maxW = 1024) { this.id = id; this.atlas = new Atlas(maxW); this.kinds = { [id]: {} }; this.rows = []; this.keyOf = new Map(); this.extra = {}; }
  row(label) { let r = this.rows.find((q) => q.label === label); if (!r) this.rows.push((r = { label, items: [] })); return r; }
  // a single named frame (a missile, a part, an effect); shown on the sheet under `group`
  put(name, img, ox, oy, group) { if (!this.keyOf.has(img)) { this.atlas.add(name, img, { ox, oy }); this.keyOf.set(img, name); } if (group) this.row(group).items.push({ img, ox, oy, name }); return this.keyOf.get(img); }
  // a Frame (rig.mjs) stored under name
  frame(name, F, group) { return this.put(name, F.img, F.ox, F.oy, group); }
  // an animation: list of { F (a Frame) | img + ox + oy, dur, ...anchors }. anchors: per-frame [x, y] (from the origin, facing
  // right) for any key listed in `keys`, written into the meta as arrays the game reads (head, hand...)
  anim(name, list, loop = false, keys = []) {
    const m = { frames: [], dur: [], loop }; for (const k of keys) m[k] = [];
    list.forEach((f, i) => {
      const img = f.F ? f.F.img : f.img, ox = f.F ? f.F.ox : f.ox, oy = f.F ? f.F.oy : f.oy;
      let key = this.keyOf.get(img); if (!key) { key = `${this.id}_${name}_${i}`; this.atlas.add(key, img, { ox, oy }); this.keyOf.set(img, key); }
      m.frames.push(key); m.dur.push(f.dur); for (const k of keys) m[k].push(f[k] ? [Math.round(f[k][0]), Math.round(f[k][1])] : [0, 0]);
      this.row(name).items.push({ img, ox, oy, name: i + ':' + f.dur });
    });
    this.kinds[this.id][name] = m; return m;
  }
  bake() { return { atlas: this.atlas, meta: { kinds: this.kinds, ...this.extra } }; }
  sheet(file, scale = 2) { contact(file, this.rows, { scale }); const b = this.atlas.build(); return [b.img.w, b.img.h, Object.keys(b.frames).length]; }
}

// labelled contact sheet: each row its own baseline, every frame at its origin, names under the frames
const textAt = (img, s, x, y, c) => raster(s).forEach((row, j) => row.forEach((on, i) => { if (on) img.px(x + i, y + j, c); }));
export function contact(file, rows, { scale = 2, maxW = 1100 } = {}) {
  const LB = C('#f2e6c8'), SB = C('#8f98b5'), B0 = C('#2b2840'), B1 = C('#34314c'), BG = C('#16142a'), blocks = []; let W = 0, H = 0;
  for (const row of rows) {
    let l = 0, r = 0, u = 0, d = 0; for (const it of row.items) { l = Math.max(l, it.ox); r = Math.max(r, it.img.w - it.ox); u = Math.max(u, it.oy); d = Math.max(d, it.img.h - it.oy); }
    const cw = Math.max(l + r + 4, 14), ch = u + d + 4 + 10, per = Math.max(1, Math.floor(maxW / cw)), nr = Math.ceil(row.items.length / per);
    blocks.push({ row, l, u, cw, ch, per, y: H }); H += 12 + nr * ch + 4; W = Math.max(W, Math.min(row.items.length, per) * cw, row.label.length * 6 + 4);
  }
  const img = new Img(Math.max(W, 200), Math.max(H, 20)); img.rect(0, 0, img.w, img.h, BG);
  for (const b of blocks) {
    textAt(img, b.row.label, 2, b.y + 2, LB);
    b.row.items.forEach((it, i) => {
      const cx = (i % b.per) * b.cw, cy = b.y + 12 + Math.floor(i / b.per) * b.ch; img.rect(cx, cy, b.cw - 1, b.ch - 1, (i + Math.floor(i / b.per)) & 1 ? B0 : B1);
      img.blit(it.img, cx + 2 + b.l - it.ox, cy + 2 + b.u - it.oy);
      if (it.name) { const s = String(it.name).slice(0, Math.max(1, Math.floor((b.cw - 2) / 6))); textAt(img, s, cx + 2, cy + b.ch - 10, SB); }
    });
  }
  img.save(file, scale); return img;
}
