import {register} from './_orders.mjs';
// The painter's kit shared by the beasts and the growing things (bats, beasts, insects, plants, slimes). Files in
// tools/art/foes/ whose names start with '_' are not packs: bake_packs skips them.
//
// Every creature is built from shapes rasterised straight onto the grid at the angle and size each frame needs, lit
// from the one light (rig.mjs LIGHT: up and to the front) in hard bands of a master ramp, then outlined selectively
// (Frame.finish). Nothing is rotated or scaled as a bitmap: every pose is drawn afresh; mirroring is the only reuse.
//
// A kind is { size: [w, h, ox, oy], base: pose, draw(F, p, k), anims: { name: { loop, frames: [[dur, pose, o?], ...],
// ...extra meta } } }. Poses are plain objects: numbers and arrays blend, so `tween` makes in-betweens. Painter space
// is world space: x forward (the creature faces right), y down, the feet (or the bottom of a flier) on y = 0.
import { Img, C, grid, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, LIGHT, blend, ease, ikp } from '../rig.mjs';
import { INK } from '../palette.mjs';

export { Img, C, grid, clamp, lerp, Atlas, hash, bayer, Frame, ribbon, LIGHT, blend, ease, ikp, INK };
export const rad = (d) => (d * Math.PI) / 180;
// a unit vector at `deg` degrees: 0 = straight down, 90 = forward (x+), 180 = up, -90 = back (matches rig.mjs dir)
export const dv = (deg) => [Math.sin(rad(deg)), Math.cos(rad(deg))];
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const mid = (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const vlen = (v) => Math.hypot(v[0], v[1]);
export const unit = (a, b) => { const d = sub(b, a), l = vlen(d) || 1; return [d[0] / l, d[1] / l]; };
export const perp = (u) => [-u[1], u[0]];
export const along = (a, deg, l) => add(a, dv(deg), l);

// ---------------------------------------------------------------- light and ramps
// v in 0..1 for a surface normal (nz toward the viewer)
export const lum = (nx, ny, nz) => clamp((nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2] + 0.34) / 1.3);
export const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
// a ramp with its top `n` steps cut off (darker variants for far limbs) or bottom cut (lit details)
export const lo = (R, n = 1) => R.slice(0, Math.max(2, R.length - n));
export const hi = (R, n = 1) => R.slice(Math.min(n, R.length - 2));

// ---------------------------------------------------------------- pelts: the drawn surface of a creature
// A smooth dome or tube reads as clay. The game's first enemies are drawn: locks of hair, torn cloth, ribs. pelt()
// gives a ramp a surface that ball() and tube() then draw wherever that ramp is used, in the body's own
// coordinates (along and across the shape, in pixels), so the marks ride the limb as it moves and never swim.
//   fur: locks three or four pixels long that break every band edge into clumps, with a shadow under some locks and
//        a lit lock here and there
//   bristle: longer, sparser, harder strokes (boar, hog, rat)
//   hide: bare wrinkled skin: short creases across the form (ape's chest, mole, pink tails)
// Every mark is two pixels or more (art bible: no single-pixel noise).
const PELT = new Map();
export function pelt(type, ...ramps) { for (const R of ramps) for (const c of R) PELT.set(c, type); }
const peltOf = (R) => PELT.get(R[1]) || PELT.get(R[R.length - 2]);
// a = pixels along the form, b = pixels across it, k = the light there: returns [k shifted, step offset]
function peltAt(type, a, b, k) {
  if (type === 'fur' || type === 'bristle') {
    const W = type === 'fur' ? 4 : 5, row = Math.floor(b / 2), ax = a + (row & 1) * 2 + hash(row, 3, 71) * 3, cx = Math.floor(ax / W), lx = ax - cx * W, top = b - row * 2 < 1;
    const h = hash(cx, row, 17), h2 = hash(cx, row, 43);
    const kk = k + (h - 0.5) * (type === 'fur' ? 0.3 : 0.2);
    if (h2 < (type === 'fur' ? 0.3 : 0.2) && !top && lx < 2.2 && k > 0.12 && k < 0.9) return [kk, -1];     // the shadow under a lock
    if (h2 > (type === 'fur' ? 0.84 : 0.8) && top && lx >= 1 && lx < (type === 'fur' ? 3.2 : 4.4) && k > 0.4) return [kk, 1];   // a lit lock
    return [kk, 0];
  }
  if (type === 'hide') {
    const col = Math.floor(a / 5), h = hash(col, 5, 29), y0 = Math.floor(h * 5) - 2, la = a - col * 5;
    if (h > 0.45 && la < 1 && b >= y0 && b < y0 + 2.5 && k > 0.2) return [k, -1];
    return [k, 0];
  }
  return [k, 0];
}

// a ball: an ellipse lit as a dome. o.bias shifts the light, o.flat squashes the dome (0 = round, 1 = flat), o.pat
// (x, y, u, v, k) returns a ramp step offset, a colour, or 0 to keep the shade; o.under draws only on empty pixels.
export function ball(L, c, rx, ry, R, o = {}) {
  const fl = o.flat || 0, bias = o.bias || 0;
  L.ellipse(c[0], c[1], rx, ry, (x, y, u, v) => {
    if (o.under && L.a(x, y)) return 0;
    const r2 = u * u + v * v, nz = Math.sqrt(Math.max(0, 1 - r2)) * (1 - fl) + fl * 0.75;
    let k = lum(u * (1 - fl * 0.6), v * (1 - fl * 0.6), nz) + bias;
    if (o.rim && v > 0.55 && r2 > 0.6) k -= o.rim;   // the underside rolls away into shadow
    const pt = o.plain ? null : peltOf(R); let pd = 0; if (pt) { const q = peltAt(pt, u * rx + rx, v * ry + ry, k); k = q[0]; pd = q[1]; }
    if (o.pat) { const q = o.pat(x, y, u, v, k); if (typeof q === 'number' && q > 1000) return q; if (q) return tone(R, k, q + pd); }
    return tone(R, k, pd);
  });
}
// a limb or any tube: a ribbon through pts with per-node widths, lit as a cylinder in hard bands
export function tube(L, pts, ws, R, o = {}) {
  const bias = o.bias || 0, pt = o.plain ? null : peltOf(R), hw = Math.max(...ws) / 2;
  ribbon(L, pts, ws, (s, u, x, y, nx, ny) => {
    if (o.under && L.a(x, y)) return 0;
    const k0 = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k0 * k0 * 0.92);
    let k = lum(nx * s, ny * s, nz) + bias, pd = 0;
    if (pt) { const q = peltAt(pt, u, (s + 1) * hw, k); k = q[0]; pd = q[1]; }
    if (o.pat) { const q = o.pat(s, u, x, y, k); if (typeof q === 'number' && q > 1000) return q; if (q) return tone(R, k, q + pd); }
    return tone(R, k, pd);
  }, { flat: o.flat });
}
export const seg = (L, a, b, w0, w1, R, o) => tube(L, [a, b], [w0, w1], R, o);
// a flat shape: a polygon in one face tone (lit by its tilt `n`, a normal) with an optional pattern
export function plate(L, pts, R, o = {}) {
  const n = o.n || [0, 0, 1], k = lum(n[0], n[1], n[2]) + (o.bias || 0);
  L.poly(pts, (x, y) => { if (o.under && L.a(x, y)) return 0; if (o.pat) { const q = o.pat(x, y, k); if (typeof q === 'number' && q > 1000) return q; if (q) return tone(R, k, q); } return tone(R, k); });
}
// a curved plate: a polygon whose tone follows the distance across an axis a -> b (lit side toward the light)
export function sheetShade(L, pts, a, b, R, o = {}) {
  const u = unit(a, b), n = perp(u), side = n[0] * LIGHT[0] + n[1] * LIGHT[1] > 0 ? 1 : -1, w = o.w || 6;
  L.poly(pts, (x, y) => {
    if (o.under && L.a(x, y)) return 0;
    const px = x + 0.5 - a[0], py = y + 0.5 - a[1], t = (px * u[0] + py * u[1]) / (vlen(sub(b, a)) || 1), s = clamp((px * n[0] + py * n[1]) / w, -1, 1) * side;
    let k = 0.48 + s * 0.3 + (o.bias || 0) - (o.fade ? t * o.fade : 0);
    if (o.pat) { const q = o.pat(x, y, k, t, s); if (typeof q === 'number' && q > 1000) return q; if (q) return tone(R, k, q); }
    return tone(R, k);
  });
}
// a hand-pixelled stamp: rows of characters, '.' empty, pal maps the rest. at = the anchor pixel; flip mirrors about it
const GRIDS = new Map();
export function stamp(L, src, pal, at, q, flip = false) {
  const key = src + '|' + Object.entries(pal).join(','); let im = GRIDS.get(key); if (!im) { im = grid(src, pal); GRIDS.set(key, im); }
  L.blit(im, Math.round(q[0]) - (flip ? im.w - 1 - at[0] : at[0]), Math.round(q[1]) - at[1], { flip });
}
// a filled disc of one colour (eyes, glints, buttons): r in px
export const dot = (L, q, r, c) => { if (r <= 0.6) { L.px(Math.round(q[0]), Math.round(q[1]), c); return; } L.ellipse(q[0], q[1], r, r, c); };
// a line of pixels w px wide (claws, whiskers, veins, threads)
export function line(L, a, b, c, w = 1) { if (w <= 1) { L.line(a[0], a[1], b[0], b[1], c); return; } ribbon(L, [a, b], [w, w], () => c, { flat: true }); }
// erase pixels with a test (cut-outs: open mouths, holes in a wing)
export const erase = (L, test) => { for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (L.a(x, y) && test(x, y)) L.d[y * L.w + x] = 0; };
// dissolve a finished frame into a dither (a death that melts away); d 0..1
export const dissolve = (img, d, seed = 0) => { for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, seed) * 0.4 < d) img.d[y * img.w + x] = 0; };
// a motion smear: a crescent through pts, bright at the leading end and broken into dither toward the tail
export function smear(L, pts, ws, R) {
  let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += vlen(sub(pts[i + 1], pts[i]));
  ribbon(L, pts, ws, (s, u, x, y) => { const t = u / (tot || 1); if (t > 0.72) return Math.abs(s) < 0.6 ? R[R.length - 1] : R[R.length - 2]; return bayer(x, y) < t * 1.5 - 0.1 ? R[t > 0.4 ? R.length - 2 : R.length - 3] : 0; }, { flat: true });
}
// a pixel pattern that reads as translucency: keep the shade on a 2 x 2 checker (no lone pixels: pairs)
export const veilAt = (x, y, level) => ((((x >> 1) + (y >> 0)) & 1) === 0 ? level > 0.3 : level > 0.7);

// two-bone leg: root -> target with segments l1, l2, the knee bent to `bend` (+1 back, -1 forward, as rig ikp)
export const leg2 = (root, tgt, l1, l2, bend = -1) => { const r = ikp(root, tgt, l1, l2, bend); return [root, r.mid, r.end]; };

// ---------------------------------------------------------------- poses and timing
// in-betweens: n frames easing from pose a to pose b (not including a, including b)
export function tween(a, b, n, dur, e = 'io') { const out = []; for (let i = 1; i <= n; i++) out.push([dur, blend(a, b, ease[e](i / n))]); return out; }
// a looping cycle: f(t) for t in [0, 1) at n frames
export const cycle = (n, dur, f) => Array.from({ length: n }, (_, i) => [dur, f(i / n, i)]);

// ---------------------------------------------------------------- baking a family
// KINDS: { id: kind }. Returns { atlas, meta, preview } with meta.kinds[id][anim] = { frames, dur, loop, ...extra }.
export function bakeKinds(KINDS, prefix, atlas = new Atlas(1024)) {
  const meta = { kinds: {} }, preview = [];
  for (const [id, k] of Object.entries(KINDS)) {
    const seen = new Map(), M = (meta.kinds[id] = {}); let n = 0;
    for (const [name, an] of Object.entries(k.anims)) {
      const { frames, loop, ...extra } = an, m = (M[name] = { frames: [], dur: frames.map((f) => Math.max(1, Math.round(f[0]))), loop: !!loop, ...extra });
      for (const fr of frames) {
        const p = { ...k.base, ...fr[1] }, o = fr[2] || {}, key = JSON.stringify([p, o]);
        let hit = seen.get(key);
        if (!hit) { const F = paint(k, p, o), nm = `${prefix}${id}_${n++}`; atlas.add(nm, F.img, { ox: F.ox, oy: F.oy }); register(atlas,F,p,q=>paint(k,q,o),'wing'); hit = { nm, img: F.img, ox: F.ox, oy: F.oy }; seen.set(key, hit); }
        m.frames.push(hit.nm); preview.push({ kind: id, anim: name, img: hit.img, ox: hit.ox, oy: hit.oy, dur: m.dur[m.frames.length - 1] });
      }
    }
  }
  return { atlas, meta, preview };
}
// one pose of a kind on its own frame, outlined
export function paint(k, p, o = {}) {
  const [w, h, ox, oy] = k.size, F = new Frame(w, h, ox, oy);
  // hoist: a jump's rising frame lifts the whole body a few pixels off the line of its feet (the anchor stays there)
  if (p.hoist) { const up = Math.round(p.hoist); F.P = (q) => [q[0] + F.ox, q[1] + F.oy - up]; }
  k.draw(F, p, k, o);
  if (o.clip !== false && k.clip !== false) for (let y = F.oy + (k.clipAt || 0); y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  F.finish(k.finish || {});
  if (p.fade) dissolve(F.img, p.fade, 7);
  return F;
}
// missiles and loose bits: `n` views (angles or spin phases) drawn by draw(L, i, P) on a small frame each, outlined.
// Frames are named `${name}_${i}`; meta.shots[name] = n.
export function bakeShot(atlas, meta, preview, name, n, sz, draw, o = {}) {
  (meta.shots || (meta.shots = {}))[name] = n;
  for (let i = 0; i < n; i++) {
    const F = new Frame(sz, sz, sz >> 1, sz >> 1); F.part((L, P) => draw(L, i, P)); if (o.outline !== false) F.finish({ selout: o.selout !== false, color: o.color });
    atlas.add(`${name}_${i}`, F.img, { ox: F.ox, oy: F.oy }); preview.push({ kind: 'shots', anim: name, img: F.img, ox: F.ox, oy: F.oy, dur: 6 });
  }
}

// ---------------------------------------------------------------- the contact sheet
// a 3 x 5 label face
const GLYPH = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101',
  I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100',
  Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101',
  Y: '101101010010010', Z: '111001010100111', 0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001', 5: '111100110001110',
  6: '011100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001110', ' ': '000000000000000', '-': '000000111000000', ':': '000010000010000', '.': '000000000000010',
  '/': '001001010100100', '(': '010100100100010', ')': '010001001001010', ',': '000000000010100', "'": '010010000000000', '_': '000000000000111', '+': '000010111010000',
};
export function label(img, s, x, y, c = C('#e8e0d0'), bg = C('#0e0a16')) {
  s = String(s).toUpperCase(); img.rect(x - 1, y - 1, s.length * 4 + 1, 7, bg);
  for (let i = 0; i < s.length; i++) { const g = GLYPH[s[i]] || GLYPH[' ']; for (let j = 0; j < 15; j++) if (g[j] === '1') img.px(x + i * 4 + (j % 3), y + ((j / 3) | 0), c); }
}
// one sheet per kind: a row per animation, every frame in order, labelled with the animation, frame number and ticks
export function kindSheet(preview, kind, title, file, scale = 3, cell = null) {
  const rows = []; for (const p of preview) { if (p.kind !== kind) continue; let r = rows.find((q) => q.anim === p.anim); if (!r) rows.push((r = { anim: p.anim, fr: [] })); r.fr.push(p); }
  let left = 0, right = 0, up = 0, down = 0; for (const r of rows) for (const p of r.fr) { left = Math.max(left, p.ox); right = Math.max(right, p.img.w - p.ox); up = Math.max(up, p.oy); down = Math.max(down, p.img.h - p.oy); }
  const cw = cell ? cell[0] : left + right + 6, ch = cell ? cell[1] : up + down + 12, cols = Math.max(...rows.map((r) => r.fr.length)), LW = 52;
  const img = new Img(LW + cols * cw, 12 + rows.length * ch), b0 = C('#1f1c33'), b1 = C('#29253f'), fl = C('#3a3150');
  img.rect(0, 0, img.w, img.h, C('#120e1c')); label(img, title, 2, 3);
  rows.forEach((r, j) => {
    const y0 = 12 + j * ch; label(img, r.anim, 2, y0 + 3);
    r.fr.forEach((p, i) => { const x0 = LW + i * cw; img.rect(x0, y0, cw, ch, (i + j) & 1 ? b0 : b1); const gx = x0 + 3 + left, gy = y0 + 8 + up; img.rect(x0, gy, cw, 1, fl); img.blit(p.img, gx - p.ox, gy - p.oy); label(img, `${i} ${p.dur}`, x0 + 2, y0 + 1, C('#8f86a8'), (i + j) & 1 ? b0 : b1); });
  });
  img.save(file, scale); return img;
}
// one line of every kind of a family, its idle frame first, at 1x and 3x for scale against the hero's 54 px
export function familySheet(preview, kinds, file, scale = 3, anim = 'idle') {
  const pick = kinds.map((k) => preview.find((p) => p.kind === k && p.anim === anim) || preview.find((p) => p.kind === k)).filter(Boolean);
  const cw = Math.max(...pick.map((p) => p.img.w)) + 8, up = Math.max(...pick.map((p) => p.oy)), dn = Math.max(...pick.map((p) => p.img.h - p.oy)), ch = up + dn + 16;
  const cols = Math.min(6, pick.length), img = new Img(cols * cw, Math.ceil(pick.length / cols) * ch); img.rect(0, 0, img.w, img.h, C('#1f1c33'));
  pick.forEach((p, i) => { const x0 = (i % cols) * cw, y0 = ((i / cols) | 0) * ch; img.rect(x0, y0 + 10 + up, cw, 1, C('#3a3150')); img.blit(p.img, x0 + 4 + ((cw - 8 - p.img.w) >> 1), y0 + 10 + up - p.oy); label(img, kinds[kinds.indexOf(p.kind)], x0 + 2, y0 + 2); });
  img.save(file, scale); return img;
}
// a few frames of one kind side by side, big, for looking closely: zoom(preview, kind, [[anim, i], ...], file, scale)
export function zoom(preview, kind, picks, file, scale = 6) {
  const fr = picks.map(([a, i]) => preview.filter((p) => p.kind === kind && p.anim === a)[i]).filter(Boolean); if (!fr.length) return;
  const left = Math.max(...fr.map((p) => p.ox)), right = Math.max(...fr.map((p) => p.img.w - p.ox)), up = Math.max(...fr.map((p) => p.oy)), dn = Math.max(...fr.map((p) => p.img.h - p.oy));
  const cw = left + right + 4, ch = up + dn + 4, img = new Img(cw * fr.length, ch); img.rect(0, 0, img.w, img.h, C('#24223f'));
  fr.forEach((p, i) => { img.rect(i * cw, 0, cw, ch, i & 1 ? C('#24223f') : C('#2c2848')); img.blit(p.img, i * cw + 2 + left - p.ox, 2 + up - p.oy); });
  img.save(file, scale);
}
