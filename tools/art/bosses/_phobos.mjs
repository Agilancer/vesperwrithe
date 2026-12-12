// Painting kit for the six district bosses of the City State of Phobos painted by tools/art/bosses/{barbican, cinder,
// rookeries, chainmarket, wharf, tanners}.mjs. Not a pack (the leading underscore keeps tools/bake_packs.mjs off it).
// Everything is rasterised straight onto the grid from one light (rig.mjs LIGHT, upper front): solids are shaded as
// pillows from their own silhouettes (a distance field from the edge gives each pixel a slope), in hard bands of a
// master ramp, textured with clusters, never single pixels. Nothing is rotated or scaled as a bitmap: a thing seen at
// another angle is painted again at that angle.
import { Img, C, clamp, lerp, hash, bayer, vnoise, Atlas } from '../px.mjs';
import { Frame, ribbon, cyl, LIGHT, ikp, dir, add, sub, len, vlerp, blend, ease, track, clipBelow, OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { raster } from '../../../src/font.js';

export { Img, C, clamp, lerp, hash, bayer, vnoise, Atlas, Frame, ribbon, cyl, LIGHT, ikp, dir, add, sub, len, vlerp, blend, ease, track, clipBelow, OUTLINE, PAL };
export const { HERO, ZOMBIE, GORE, ENV, INK } = PAL;

export const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
export const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
export const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
export const perp = (u) => [-u[1], u[0]];
export const mid = (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const rot = (v, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
// a ramp cut down or stretched to n steps (for a part that should use fewer bands)
export const sub_ = (R, a, b) => R.slice(a, b);

// ---------------------------------------------------------------- the pillow shader
// Paint a silhouette as a rounded solid. mask(x, y) -> truthy inside (in the layer's pixels), within box [x0, y0, x1, y1].
// o.r: how far in from the edge the surface keeps curving (px); o.bias: lighter/darker; o.tex(x, y) -> extra bias (use
// clusters); o.flat: 0..1, how much of a plain front plane mixes in; o.dither: ramp steps of ordered dither (0 = bands);
// o.lz: weight of light from the front. Returns nothing; writes into L where the mask is.
export function pillow(L, box, mask, R, o = {}) {
  const [bx0, by0, bx1, by1] = box.map(Math.round), w = bx1 - bx0 + 3, h = by1 - by0 + 3, N = w * h, rr = o.r ?? 8;
  const M = new Uint8Array(N), D = new Float32Array(N);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = x + bx0 - 1, Y = y + by0 - 1; if (x > 0 && y > 0 && x < w - 1 && y < h - 1 && mask(X, Y)) M[y * w + x] = 1; }
  const BIG = 1e6; for (let i = 0; i < N; i++) D[i] = M[i] ? BIG : 0;
  // two-pass chamfer distance to the outside
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!M[i]) continue; D[i] = Math.min(D[i], D[i - 1] + 1, D[i - w] + 1, D[i - w - 1] + 1.414, D[i - w + 1] + 1.414); }
  for (let y = h - 2; y > 0; y--) for (let x = w - 2; x > 0; x--) { const i = y * w + x; if (!M[i]) continue; D[i] = Math.min(D[i], D[i + 1] + 1, D[i + w] + 1, D[i + w + 1] + 1.414, D[i + w - 1] + 1.414); }
  const H = (i) => { const d = Math.min(D[i], rr) / rr; return Math.sqrt(1 - (1 - d) * (1 - d)); };
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x; if (!M[i]) continue;
    const gx = (H(i + 1) - H(i - 1)) * 0.5 * rr / 2, gy = (H(i + w) - H(i - w)) * 0.5 * rr / 2, nz = 1, nl = Math.hypot(gx, gy, nz);
    const nx = -gx / nl, ny = -gy / nl, n3 = nz / nl;
    let v = (nx * LIGHT[0] + ny * LIGHT[1]) * (o.side ?? 1) + n3 * LIGHT[2] * (o.lz ?? 1);
    if (o.flat) v = lerp(v, LIGHT[2] * 0.9, o.flat);
    v = (v + 0.3) / 1.25 + (o.bias || 0);
    const X = x + bx0 - 1, Y = y + by0 - 1;
    if (o.tex) v += o.tex(X, Y, D[i]);
    if (o.grad) v += o.grad(X, Y);
    const c = o.dither ? R[clamp(Math.floor(clamp(v) * (R.length - 0.001) + (bayer(X, Y) - 0.5) * o.dither), 0, R.length - 1)] : tone(R, v);
    L.px(X, Y, o.fn ? (o.fn(X, Y, c, v, D[i]) ?? c) : c);
  }
}
// pillow over a polygon (pts in layer pixels)
export function pillowPoly(L, pts, R, o = {}) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const p of pts) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  const tmp = new Img(L.w, L.h); tmp.poly(pts, 0xffffffff);
  pillow(L, [x0 - 1, y0 - 1, x1 + 1, y1 + 1], (x, y) => tmp.a(x, y), R, o);
}
// pillow over the union of ellipses [cx, cy, rx, ry] and polygons
export function pillowShapes(L, shapes, R, o = {}) {
  const tmp = new Img(L.w, L.h); let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const s of shapes) {
    if (s.length === 4 && typeof s[0] === 'number') { tmp.ellipse(s[0], s[1], s[2], s[3], 0xffffffff); x0 = Math.min(x0, s[0] - s[2]); y0 = Math.min(y0, s[1] - s[3]); x1 = Math.max(x1, s[0] + s[2]); y1 = Math.max(y1, s[1] + s[3]); }
    else { tmp.poly(s, 0xffffffff); for (const p of s) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); } }
  }
  pillow(L, [x0 - 2, y0 - 2, x1 + 2, y1 + 2], (x, y) => tmp.a(x, y), R, o);
}
// a limb or any tapering strip (a polyline with widths), shaded as a cylinder; bias lighter or darker
export const seg = (L, a, b, w0, w1, R, bias = 0, o) => ribbon(L, [a, b], [w0, w1], cyl(R, { bias }), o);
export const rib = (L, pts, ws, R, bias = 0, o) => ribbon(L, pts, ws, cyl(R, { bias }), o);
// a lit ellipsoid
export function orb(L, cx, cy, rx, ry, R, bias = 0, fn) {
  L.ellipse(cx, cy, rx, ry, (x, y, u, v) => { const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), k = u * LIGHT[0] + v * LIGHT[1] + nz * LIGHT[2]; const c = tone(R, (k + 0.3) / 1.28 + bias); return fn ? fn(x, y, u, v, c, k) : c; });
}
// a flat plate in one tone with a lit rim along the edges facing the light and a dark one away from it
export function plate(L, pts, R, i, o = {}) {
  const tmp = new Img(L.w, L.h); tmp.poly(pts, R[i]);
  for (let y = 0; y < tmp.h; y++) for (let x = 0; x < tmp.w; x++) {
    if (!tmp.a(x, y)) continue; let c = R[i];
    if (o.rim !== false && (!tmp.a(x, y - 1) || !tmp.a(x + 1, y))) c = R[clamp(i + (o.up ?? 1), 0, R.length - 1)];
    else if (o.rim !== false && (!tmp.a(x, y + 1) || !tmp.a(x - 1, y))) c = R[clamp(i - (o.down ?? 1), 0, R.length - 1)];
    if (o.fn) c = o.fn(x, y, c) ?? c; if (c) L.px(x, y, c);
  }
}
// a glow in ordered dither, laid on empty pixels only (after the outline). R: faint edge -> core
export function glow(img, cx, cy, rx, R, o = {}) {
  const ry = o.ry || rx, k = o.k ?? 0.9;
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
    if (img.a(x, y) && !o.over) continue; const d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (d >= 1) continue;
    const t = (1 - d) * k; if (bayer(x, y) >= t * t * 1.6 + (t > 0.55 ? 0.3 : 0)) continue;
    img.px(x, y, R[clamp(Math.floor((1 - d) * R.length * 1.1), 0, R.length - 1)]);
  }
}
// clustered texture: a smooth noise in cells of `s` px (never single pixels), centred on 0, amplitude a
export const clusters = (s = 4, a = 0.12, seed = 0) => (x, y) => (vnoise(x / s, y / s, seed) - 0.5) * 2 * a;
// remove lone pixels: a pixel whose four neighbours all differ from it takes the commonest of them
export function despeckle(img) {
  const src = new Uint32Array(img.d), w = img.w, h = img.h;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x, c = src[i]; if (!(c >>> 24)) continue;
    const n = [src[i - 1], src[i + 1], src[i - w], src[i + w]]; if (n.some((q) => q === c)) continue; if (n.some((q) => !(q >>> 24))) continue;
    const cnt = new Map(); for (const q of n) cnt.set(q, (cnt.get(q) || 0) + 1); let best = n[0], bn = 0; for (const [q, k] of cnt) if (k > bn) { bn = k; best = q; }
    img.d[i] = best;
  }
  return img;
}

// ---------------------------------------------------------------- chains painted into a frame
// links along a polyline: face-on rings and edge-on bars in turn, each link `s` px long. R: iron ramp.
export function chainAlong(L, pts, s, R, o = {}) {
  const P = []; let acc = 0, carry = 0;
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], l = len(sub(b, a)); for (let t = carry; t < l; t += s * 0.78) P.push([lerp(a[0], b[0], t / l), lerp(a[1], b[1], t / l), unit(a, b)]); carry = (Math.ceil((l - carry) / (s * 0.78)) * s * 0.78) - (l - carry); acc += l; }
  P.forEach(([x, y, u], k) => link(L, x, y, u, s, R, k & 1, o));
}
// one link centred at (x, y), its long axis along u; face: 1 = seen face on (a ring), 0 = edge on (a bar)
export function link(L, x, y, u, s, R, face, o = {}) {
  const w = o.w ?? Math.max(3, s * 0.62), t = o.t ?? Math.max(1.4, s * 0.2), n = perp(u);
  if (face) {
    for (let a = 0; a < 360; a += 6) {
      const r = (a * Math.PI) / 180, cx = Math.cos(r) * (s / 2 - t / 2), cy = Math.sin(r) * (w / 2 - t / 2);
      const px = x + u[0] * cx + n[0] * cy, py = y + u[1] * cx + n[1] * cy, nx = u[0] * Math.cos(r) + n[0] * Math.sin(r), ny = u[1] * Math.cos(r) + n[1] * Math.sin(r);
      const v = (nx * LIGHT[0] + ny * LIGHT[1]) * 0.7 + 0.55 + (o.bias || 0);
      L.rect(Math.round(px - t / 2), Math.round(py - t / 2), Math.max(1, Math.round(t)), Math.max(1, Math.round(t)), tone(R, v));
    }
  } else ribbon(L, [[x - u[0] * s * 0.45, y - u[1] * s * 0.45], [x + u[0] * s * 0.45, y + u[1] * s * 0.45]], [t + 1, t + 1], cyl(R, { bias: o.bias || 0 }));
}

// ---------------------------------------------------------------- frames
// A frame canvas: w x h, the origin (feet, facing right) at (ox, oy). part(fn) paints onto a fresh layer which is laid
// over what is there with a separation line on its shadow side.
export function frame(w, h, ox, oy) { return new Frame(w, h, ox, oy); }
// finish a frame: despeckle, outline (selective), clip to the floor line if asked
export function finish(F, o = {}) { if (o.clip !== false) clipBelow(F.img, F.oy + (o.below ?? 1)); despeckle(F.img); F.finish(o); return F; }

// ---------------------------------------------------------------- the pack and its contact sheet
export class Pack {
  constructor(id, maxW = 2048) { this.id = id; this.atlas = new Atlas(maxW); this.kinds = { [id]: {} }; this.rows = []; this.names = new Map(); this.extra = {}; this.n = 0; }
  row(label) { let r = this.rows.find((q) => q.label === label); if (!r) this.rows.push((r = { label, items: [] })); return r; }
  // a single named frame (a part, a missile, an effect)
  put(name, img, ox, oy, group) { if (!this.names.has(img)) { this.atlas.add(name, img, { ox, oy }); this.names.set(img, name); this.n++; } if (group) this.row(group).items.push({ img, ox, oy, name }); return this.names.get(img); }
  // an animation from a list of { F (Frame) | img+ox+oy, dur, ...anchors }; keys: anchors to write per frame ([x, y] from
  // the origin, facing right). Frames whose picture is the very same Img are stored once.
  anim(name, list, loop = false, keys = [], o = {}) {
    const m = { frames: [], dur: [], loop }; for (const k of keys) m[k] = [];
    list.forEach((f, i) => {
      const img = f.F ? f.F.img : f.img, ox = f.F ? f.F.ox : f.ox, oy = f.F ? f.F.oy : f.oy;
      let key = this.names.get(img); if (!key) { key = `${o.prefix || ''}${name}_${i}`; this.atlas.add(key, img, { ox, oy }); this.names.set(img, key); this.n++; }
      m.frames.push(key); m.dur.push(f.dur);
      for (const k of keys) m[k].push(f[k] ? (Array.isArray(f[k][0]) ? f[k].map((q) => [Math.round(q[0]), Math.round(q[1])]) : typeof f[k][0] === 'number' && f[k].length === 2 ? [Math.round(f[k][0]), Math.round(f[k][1])] : f[k]) : null);
      if (!o.noSheet) this.row(o.row || name).items.push({ img, ox, oy, name: i + ':' + f.dur });
    });
    this.kinds[this.id][name] = m; return m;
  }
  bake() { return { atlas: this.atlas, meta: { kinds: this.kinds, ...this.extra } }; }
  sheet(file, scale = 3, maxW = 1300) { contact(file, this.rows, { scale, maxW }); const b = this.atlas.build(); return [b.img.w, b.img.h, Object.keys(b.frames).length]; }
}
const textAt = (img, s, x, y, c) => raster(s).forEach((row, j) => row.forEach((on, i) => { if (on) img.px(x + i, y + j, c); }));
export function contact(file, rows, { scale = 3, maxW = 1300 } = {}) {
  const LB = C('#f2e6c8'), SB = C('#8f98b5'), B0 = C('#3a3650'), B1 = C('#433f5c'), BG = C('#1a1830'), FL = C('#6a6488'), blocks = []; let W = 0, H = 0;
  for (const row of rows) {
    let l = 0, r = 0, u = 0, d = 0; for (const it of row.items) { l = Math.max(l, it.ox); r = Math.max(r, it.img.w - it.ox); u = Math.max(u, it.oy); d = Math.max(d, it.img.h - it.oy); }
    const cw = Math.max(l + r + 4, 30), ch = u + d + 4 + 10, per = Math.max(1, Math.floor(maxW / cw)), nr = Math.ceil(row.items.length / per);
    blocks.push({ row, l, u, cw, ch, per, y: H }); H += 12 + nr * ch + 4; W = Math.max(W, Math.min(row.items.length, per) * cw, row.label.length * 6 + 4);
  }
  const img = new Img(Math.max(W, 200), Math.max(H, 20)); img.rect(0, 0, img.w, img.h, BG);
  for (const b of blocks) {
    textAt(img, b.row.label, 2, b.y + 2, LB);
    b.row.items.forEach((it, i) => {
      const cx = (i % b.per) * b.cw, cy = b.y + 12 + Math.floor(i / b.per) * b.ch; img.rect(cx, cy, b.cw - 1, b.ch - 1, (i + Math.floor(i / b.per)) & 1 ? B0 : B1);
      img.hline(cx, cx + b.cw - 2, cy + 2 + b.u, FL);
      img.blit(it.img, cx + 2 + b.l - it.ox, cy + 2 + b.u - it.oy);
      if (it.name) textAt(img, String(it.name).slice(0, Math.max(1, Math.floor((b.cw - 2) / 6))), cx + 2, cy + b.ch - 10, SB);
    });
  }
  img.save(file, scale); return img;
}

// ---------------------------------------------------------------- keyed poses
// key(list of [ticks, pose, ease]) -> pose at tick t (poses blend number by number; see rig.mjs blend)
export function keyed(keys) { const ks = []; let t = 0; for (const [d, pose, e] of keys) { ks.push({ t, pose, e: e || 'io' }); t += d; } return { at: (tt) => track(ks, tt), len: t, ks }; }
// sample a keyed motion into frames: times = list of ticks to sample, durs = how long each frame shows
export const sampleAt = (K, times) => times.map((t) => K.at(t));

// an animation painted in layers: o.body(p) -> { F, ...anchors (named in o.keys) }; o.layers: [{ pre, fn(p) -> Frame,
// under }], each its own animation `<pre>_<name>` frame for frame with the body (the game draws it under or over the
// body, or not at all: a mantle torn off, a mask broken). The contact sheet shows them laid together.
export function layered(pk, name, poses, durs, loop, o) {
  const list = [], ls = (o.layers || []).map(() => []);
  poses.forEach((p, i) => { const d = Array.isArray(durs) ? durs[i] : durs, b = o.body(p); list.push({ ...b, dur: d }); (o.layers || []).forEach((l, k) => ls[k].push({ F: l.fn(p), dur: d })); });
  pk.anim(name, list, loop, o.keys || [], { noSheet: true });
  (o.layers || []).forEach((l, k) => pk.anim(l.pre + '_' + name, ls[k], loop, [], { noSheet: true }));
  list.forEach((f, i) => {
    const c = new Img(f.F.w, f.F.h); (o.layers || []).forEach((l, k) => { if (l.under) c.blit(ls[k][i].F.img, 0, 0); });
    c.blit(f.F.img, 0, 0); (o.layers || []).forEach((l, k) => { if (!l.under) c.blit(ls[k][i].F.img, 0, 0); });
    pk.row(name).items.push({ img: c, ox: f.F.ox, oy: f.F.oy, name: i + ':' + f.dur });
  });
}
