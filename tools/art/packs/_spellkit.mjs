// Shared painting kit for the spell effects (tools/art/packs/spells.mjs): ramps, heat fields, the despeckle pass,
// selective outlines, faceted solids, fire, smoke, lightning, shards, the wind-up glyphs and the fading aftermath.
import { Img, clamp, lerp, hash, rad, fbm } from '../px.mjs';
import { ENV as E, HERO as H, ZOMBIE as Z, GORE, INK } from '../palette.mjs';
import { SPELLS } from '../../../src/spells.js';
export { E, H, Z, GORE, INK, Img, clamp, lerp, hash, rad, fbm, SPELLS };

// ---------------------------------------------------------------- ramps (all master colours), dark -> light
export const R = {
  fire: E.flame,                                                             // red, orange, yellow, pale, white
  coal: [E.carpet[0], E.carpet[1], E.flame[0], E.flame[1], E.flame[2], E.flame[3]],
  char: [E.sky[0], INK, E.earth[1], E.earth[2]],
  smoke: [E.sky[1], E.stone[1], E.stone[2], E.stone[3]],
  ice: E.ice,                                                                 // sea-blue cores to moon-teal faces
  frost: [E.ice[3], E.ice[4], E.ice[5], E.ice[6], H.steel[4]],
  storm: [E.glass[1], E.glass[2], H.smear[0], H.smear[1], H.smear[2], H.smear[3]],
  sky: [E.sky[1], E.sky[2], E.cloud[1], E.cloud[2], E.cloud[3], E.cloud[4], E.cloud[5]],
  holy: [E.gold[1], E.gold[2], E.gold[3], E.gold[4], E.gold[5], E.moon[3]],
  moon: [E.cloud[4], E.moon[0], E.moon[1], E.moon[2], E.moon[3]],
  dark: [E.sky[0], INK, E.glassV[0], E.glassV[1], E.glassV[2], E.glassV[3], E.glassV[4]],
  shade: [E.sky[0], INK, Z.shroud[0], Z.shroud[1], Z.shroud[2], Z.shroud[3]],
  blood: GORE.blood,
  wind: [E.verdigris[0], H.verdigris[0], H.verdigris[1], H.verdigris[2], E.ice[6], E.moon[3]],
  stone: E.hall,
  dirt: Z.dirt,
};
export const L = [-0.6, -0.8];                                                     // the one light: upper left

// ---------------------------------------------------------------- heat fields
// A float field painted by stamping shapes (max), then banded through a ramp: v <= lo is empty.
export class Heat {
  constructor(w, h) { this.w = w; this.h = h; this.v = new Float32Array(w * h); }
  get(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.v[y * this.w + x] : 0; }
  // v(x, y) = f(px, py, old) for every pixel (px, py = pixel centre)
  each(f, x0 = 0, y0 = 0, x1 = this.w - 1, y1 = this.h - 1) {
    for (let y = Math.max(0, y0 | 0); y <= Math.min(this.h - 1, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x <= Math.min(this.w - 1, x1 | 0); x++) { const i = y * this.w + x, r = f(x + 0.5, y + 0.5, this.v[i]); if (r !== undefined) this.v[i] = r; }
    return this;
  }
  stamp(f, x0, y0, x1, y1) { return this.each((x, y, o) => { const v = f(x, y); return v > o ? v : o; }, Math.floor(x0), Math.floor(y0), Math.ceil(x1), Math.ceil(y1)); }
  blob(cx, cy, rx, ry, peak = 1, pw = 1) { return this.stamp((x, y) => { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); return d >= 1 ? 0 : peak * Math.pow(1 - d, pw); }, cx - rx, cy - ry, cx + rx, cy + ry); }
  // a stroke from a to b, radius ra at a and rb at b
  capsule(ax, ay, bx, by, ra, rb, peak = 1, pw = 1) {
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1, m = Math.max(ra, rb);
    return this.stamp((x, y) => { const t = clamp(((x - ax) * dx + (y - ay) * dy) / l2), r = lerp(ra, rb, t), d = Math.hypot(x - ax - dx * t, y - ay - dy * t) / Math.max(0.01, r); return d >= 1 ? 0 : peak * Math.pow(1 - d, pw); }, Math.min(ax, bx) - m, Math.min(ay, by) - m, Math.max(ax, bx) + m, Math.max(ay, by) + m);
  }
  ring(cx, cy, rx, ry, th, peak = 1, keep = null) {
    return this.stamp((x, y) => { const a = Math.atan2((y - cy) / ry, (x - cx) / rx), d = Math.hypot((x - cx) / rx, (y - cy) / ry), k = Math.abs(d - 1) * Math.min(rx, ry) / th; if (k >= 1 || (keep && !keep(a))) return 0; return peak * (1 - k); }, cx - rx - th * 2, cy - ry - th * 2, cx + rx + th * 2, cy + ry + th * 2);
  }
  mul(f) { return this.each((x, y, o) => o * f(x, y)); }
  sub(f) { return this.each((x, y, o) => o - f(x, y)); }
  // to pixels. cuts: one threshold per ramp entry (ascending; the first is the edge). glow: [colour, lo] a checker
  // of `colour` where lo < v <= cuts[0] (dither, the only soft edge there is)
  img(ramp, cuts = null, glow = null) {
    const n = ramp.length, cs = cuts || ramp.map((_, i) => 0.04 + (i * 0.92) / n), img = new Img(this.w, this.h);
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
      const v = this.v[y * this.w + x]; let k = -1; for (let i = 0; i < n; i++) if (v > cs[i]) k = i;
      if (k >= 0) img.px(x, y, ramp[k]); else if (glow && v > glow[1] && !((x + y) & 1)) img.px(x, y, glow[0]);
    }
    return img;
  }
}
export const heat = (w, h) => new Heat(w, h);

// a looping noise: frame t of 0..1 cross-fades two scrolls so the last frame runs into the first
export const loopN = (x, y, t, sx, sy, s, oct = 3) => lerp(fbm(x + sx * t, y + sy * t, s, oct), fbm(x + sx * (t - 1), y + sy * (t - 1), s, oct), t);

// No single-pixel noise: a pixel with no neighbour of its own colour takes the colour most of its neighbours have,
// and one with nothing round it at all is dropped. Checker glow survives (its diagonals match).
export function clean(img, keep = null) {
  const src = Img.from(img), w = img.w, h = img.h;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = src.get(x, y); if (!(c >>> 24) || (keep && keep(c))) continue;
    let same = 0, any = 0; const tally = new Map();
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const o = src.get(x + i, y + j); if (!(o >>> 24)) continue; any++; if (o === c) same++; else tally.set(o, (tally.get(o) || 0) + 1); }
    if (same) continue;
    if (any < 2) { img.px(x, y, 0); continue; }
    let best = 0, bc = 0; for (const [k, v] of tally) if (v > best) { best = v; bc = k; } img.px(x, y, bc);
  }
  return img;
}
// a selective outline: `dark` outside, but on the lit (upper left) side the outline takes `lit` (a tinted dark)
export function outline(img, dark = INK, lit = null) {
  const src = Img.from(img), A = (x, y) => src.a(x, y);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) {
    if (A(x, y)) continue; const r = A(x + 1, y), d = A(x, y + 1), l = A(x - 1, y), u = A(x, y - 1); if (!(r || d || l || u)) continue;
    img.px(x, y, lit && (r || d) && !(l || u) ? lit : dark);
  }
  return img;
}
// an image with a margin, to paint and then outline
export const pad = (w, h) => new Img(w, h);

// ---------------------------------------------------------------- solids: faceted polygons lit from the upper left
// pts: a convex outline; apex: the point the facets meet at (off centre toward the light gives a ridge). Each facet is
// lit by its outer edge's outward normal against the light; bands of the ramp, the brightest a lit edge.
export function facets(img, pts, apex, ramp, o = {}) {
  const n = pts.length, k = ramp.length;
  img.poly(pts, ramp[k >> 1]);                                                // no seams between the facets
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n], ex = b[0] - a[0], ey = b[1] - a[1], l = Math.hypot(ex, ey) || 1;
    // outward normal of a clockwise (screen) polygon edge
    let nx = ey / l, ny = -ex / l; const mx = (a[0] + b[0]) / 2 - apex[0], my = (a[1] + b[1]) / 2 - apex[1]; if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny; }
    const lit = nx * L[0] + ny * L[1], idx = clamp(Math.round(((lit + 1) / 2) * (k - 1) * (o.gain || 1) + (o.bias || 0)), 0, k - 1);
    img.poly([apex, a, b], ramp[idx]);
  }
  return img;
}
// a bright edge along a lit outline: pixels inside the shape whose upper-left neighbour is empty
export function rim(img, col, test = null) {
  const src = Img.from(img);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (src.a(x, y) && (!src.a(x - 1, y) || !src.a(x, y - 1)) && (!test || test(x, y))) img.px(x, y, col);
  return img;
}
// a jagged rock outline about (cx, cy): n corners, radius r, roughness j, turned by `turn` degrees
export const rockPts = (cx, cy, r, n, j, seed, turn = 0, sy = 1) => Array.from({ length: n }, (_, i) => { const a = rad(turn) + (i / n) * Math.PI * 2, rr = r * (1 - j + j * 2 * hash(i, seed, 11)); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * sy]; });

// ---------------------------------------------------------------- flame
// The heat of a tongue of fire standing on (cx, by): half-width W at its belly, height Ht, phase t (0..1 loops), seed s.
export function flame(hf, cx, by, W, Ht, t, s, o = {}) {
  const lean = o.lean || 0, taper = o.taper ?? 0.75, lick = o.lick ?? 1;
  return hf.stamp((x, y) => {
    const u = (by - y) / Ht; if (u < -0.2 || u > 1.3) return 0;
    const sway = (loopN(u * 1.6, s, t, 0, 1.4, s) - 0.5) * W * 1.2 * u + lean * u * u * Ht;
    const prof = u < 0 ? Math.max(0, 1 + u * 5) : Math.pow(Math.max(0, 1 - u), taper) * Math.min(1, 0.5 + u * 3.2), hw = W * prof;
    let v = 1 - Math.abs(x - cx - sway) / Math.max(0.6, hw);
    const n = loopN(x / 5.5, y / 6.5, t, 0, 3.2, s + 7);
    v = v * (1.12 - 0.45 * clamp(u)) - (n - 0.42) * lick * (0.25 + clamp(u) * 0.9);
    return v;
  }, cx - W * 2.4 - Math.abs(lean) * Ht, by - Ht * 1.3, cx + W * 2.4 + Math.abs(lean) * Ht, by + Ht * 0.2);
}
export const FIRE_CUTS = [0.1, 0.22, 0.38, 0.56, 0.76, 0.92];
export const fireImg = (hf, glow = true) => clean(hf.img(R.fire, FIRE_CUTS, glow ? [E.carpet[1], 0.001] : null));
// smoke: a lumpy grey puff lit on top
export function smoke(hf, cx, cy, r, t, s) {
  return hf.stamp((x, y) => { const d = Math.hypot(x - cx, (y - cy) * 1.15) / r, n = fbm(x / 4 + s, y / 4 - t * 2, s, 2); const v = 1 - d - (n - 0.5) * 0.7; return v <= 0 ? 0 : v * 0.6 + clamp((cy - y) / r) * 0.4; }, cx - r * 1.5, cy - r * 1.5, cx + r * 1.5, cy + r * 1.5);
}


// ---------------------------------------------------------------- lightning, strokes, shards
// a jagged line from a to b: n legs, each corner pushed sideways up to amp
export function zig(ax, ay, bx, by, n, amp, seed) {
  const pts = [[ax, ay]], nx = -(by - ay), ny = bx - ax, l = Math.hypot(nx, ny) || 1;
  for (let i = 1; i < n; i++) { const t = i / n, o = (hash(i, seed, 5) - 0.5) * 2 * amp * (i & 1 ? 1 : 0.6); pts.push([lerp(ax, bx, t) + (nx / l) * o, lerp(ay, by, t) + (ny / l) * o]); }
  pts.push([bx, by]); return pts;
}
export function strokes(hf, pts, r0, r1 = r0, peak = 1, pw = 0.6) { const n = pts.length - 1; for (let i = 0; i < n; i++) hf.capsule(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], lerp(r0, r1, i / n), lerp(r0, r1, (i + 1) / n), peak, pw); return hf; }
export const STORM_CUTS = [0.12, 0.26, 0.44, 0.62, 0.78, 0.9];
export const stormImg = (hf, glow = true) => clean(hf.img(R.storm, STORM_CUTS, glow ? [E.glass[1], 0.001] : null));
// a crystal of ice from base a to tip b, half-width w at its shoulder; faceted, a dark rim, the lit edge bright
export function shard(img, ax, ay, bx, by, w, ramp = R.ice, o = {}) {
  const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = -uy, ny = ux, s = o.sh ?? 0.3;
  const pts = [[ax - ux * (o.back ?? 1.2), ay - uy * (o.back ?? 1.2)], [ax + dx * s + nx * w, ay + dy * s + ny * w], [bx, by], [ax + dx * s - nx * w, ay + dy * s - ny * w]];
  facets(img, pts, [ax + dx * 0.42 + L[0] * w * 0.35, ay + dy * 0.42 + L[1] * w * 0.35], ramp.slice(o.lo ?? 1), o);
  return pts;
}

// ---------------------------------------------------------------- the aftermath, and afterimages
// a mark that fades in dithered steps: whole, then every other pixel, then one in four
export function steps(img) {
  const half = new Img(img.w, img.h), qtr = new Img(img.w, img.h);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = img.get(x, y); if (!(c >>> 24)) continue; if (!((x + y) & 1)) half.px(x, y, c); if (!(x & 1) && !(y & 1)) qtr.px(x, y, c); }
  return [img, half, qtr];
}
// an afterimage: the frame's silhouette in one dark colour, every other pixel (`sparse`: one in four)
export function ghost(img, col, sparse = false) { const o = new Img(img.w, img.h); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (img.a(x, y) && (sparse ? !(x & 1) && !(y & 1) : !((x + y) & 1))) o.px(x, y, col); return o; }
// add a frame and its two afterimages (part + 'G', part + 'H')
export function withGhosts(add, part, img, ox, oy, col) { add(part, img, ox, oy); add(part + 'G', ghost(img, col), ox, oy); add(part + 'H', ghost(img, col, true), ox, oy); }

// ---------------------------------------------------------------- the wind-up: every spell's own glyph
// A ring of runes on the floor under him (written on in three strokes, a flare, a dithered fade) and a small ring that
// stands edge-on at his palm and turns. The runes are drawn in the element's manner and laid out from the spell's id,
// so no two spells share a glyph.
export const GLY = {
  fire: [E.flame[0], E.flame[1], E.flame[2], E.flame[3], E.flame[4]], ice: [E.ice[2], E.ice[3], E.ice[4], E.ice[5], E.ice[6]],
  storm: [E.glass[2], H.smear[0], H.smear[1], H.smear[2], H.smear[3]], holy: [E.gold[2], E.gold[3], E.gold[4], E.gold[5], E.moon[3]],
  dark: [E.glassV[1], E.glassV[2], E.glassV[3], E.glassV[4], E.glassV[5]], blood: [GORE.blood[1], GORE.blood[2], GORE.blood[3], GORE.blood[4], E.flame[4]],
  wind: [E.verdigris[1], H.verdigris[1], H.verdigris[2], E.ice[6], E.moon[3]], earth: [E.bronze[3], E.bronze[4], E.bronze[5], E.bronze[6], E.gold[5]],
};
const RUNE = {
  fire: (u, w) => w < 1 - Math.abs(u - 0.5) * 2.2,
  ice: (u, w, k) => Math.abs(u - 0.5) < 0.1 || (k & 1 && Math.abs(u - 0.5) + Math.abs(w - 0.5) * 0.8 < 0.34 && Math.abs(u - 0.5) + Math.abs(w - 0.5) * 0.8 > 0.16),
  storm: (u, w) => Math.abs(w - (1 - Math.abs(((u * 2) % 1) * 2 - 1))) < 0.26,
  holy: (u, w) => Math.abs(u - 0.5) < 0.1 || (Math.abs(w - 0.62) < 0.14 && Math.abs(u - 0.5) < 0.36),
  dark: (u, w) => w > 0.12 && 1 - w < 1 - Math.abs(u - 0.5) * 2.4,
  blood: (u, w) => Math.hypot(u - 0.5, (w - 0.55) * 0.9) < 0.3 || (Math.abs(u - 0.5) < 0.09 && w < 0.4),
  wind: (u, w) => Math.abs(w - u) < 0.22,
  earth: (u, w) => { const a = Math.abs(u - 0.5), b = Math.abs(w - 0.5); return a < 0.36 && b < 0.36 && !(a < 0.14 && b < 0.14); },
};
export const seedOf = (id) => [...id].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) & 0xffff, 7);
export function glyphs(add, id) {
  const sp = SPELLS[id], g = GLY[sp.el], rune = RUNE[sp.el], seed = seedOf(id), N = 9 + (seed % 7), turn = (seed % 100) / 100;
  for (let i = 0; i < 5; i++) {
    const w = 62, h = 18, img = new Img(w, h), cx = w / 2, cy = h / 2, done = [0.34, 0.68, 1, 1, 1][i];
    img.fill(0, 0, w - 1, h - 1, (x, y) => {
      const dx = (x + 0.5 - cx) / 28, dy = (y + 0.5 - cy) / 6.6, d = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) / (2 * Math.PI) + 1.25) % 1; if (a > done) return 0;
      const th = 0.07 * (1 + 1.8 * Math.abs(dy)), outer = Math.abs(d - 1) < th, inner = Math.abs(d - 0.64) < th;
      let r = false; if (d > 0.69 && d < 0.95) { const aa = (a + turn) % 1, cell = Math.floor(aa * N), u = (aa * N) % 1, wv = (d - 0.69) / 0.26; r = hash(cell, seed, 3) > 0.2 && rune(u, wv, cell); }
      if (!(outer || inner || r)) return 0;
      if (i === 4 && (x + y) & 1) return 0;
      const k = i === 3 ? 4 : outer ? 2 : 3; return g[clamp(k - (dy > 0 ? 0 : 1), 0, 4)];
    });
    add('glyphF', clean(img), Math.round(cx), Math.round(cy));
  }
  for (let i = 0; i < 4; i++) {
    const w = 14, h = 32, img = new Img(w, h), cx = w / 2, cy = h / 2;
    img.fill(0, 0, w - 1, h - 1, (x, y) => {
      const dx = (x + 0.5 - cx) / 4.6, dy = (y + 0.5 - cy) / 13.5, d = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) / (2 * Math.PI) + 1 + i / 16 + turn) % 1;
      const ring = Math.abs(d - 1) < 0.16 * (1 + Math.abs(dx) * 0.6), cell = Math.floor(a * 8), tick = d > 0.45 && d < 0.92 && ((a * 8) % 1) < 0.4 && hash(cell, seed, 5) > 0.3;
      if (!(ring || tick)) return 0; return g[ring ? (dx < 0 ? 4 : 2) : 3];
    });
    add('glyphH', clean(img), cx, cy);
  }
}

// a crescent bowed toward +x: inside a circle of radius r about (cx, cy), outside one shifted back by `bite`
export function crescent(hf, cx, cy, r, bite, peak = 1, squash = 1) {
  return hf.stamp((x, y) => { const a = Math.hypot(x - cx, (y - cy) / squash), b = Math.hypot(x - cx + bite, (y - cy) / squash * 0.98); if (a > r || b < r * 0.96) return 0; return peak * clamp((b - r * 0.96) / (bite * 0.9)) * (1 - Math.pow(Math.abs(y - cy) / (r * squash), 6)); }, cx - r - 2, cy - r * squash - 2, cx + r + 2, cy + r * squash + 2);
}
// a bell, hung from (px, py), height h, turned by `tilt` degrees: returns its pixels (gold, lit from the left)
export function bell(img, px, py, h, tilt, ramp, o = {}) {
  const ca = Math.cos(rad(tilt)), sa = Math.sin(rad(tilt)), R0 = h * 0.5;
  const prof = (v) => (v < 0.1 ? (v > 0.02 ? 0.16 : 0) : v < 0.3 ? lerp(0.3, 0.44, (v - 0.1) / 0.2) : v < 0.74 ? lerp(0.44, 0.52, (v - 0.3) / 0.44) : lerp(0.52, 0.8, Math.pow((v - 0.74) / 0.26, 1.6)));
  const k = ramp.length;
  img.fill(Math.floor(px - h), Math.floor(py - 2), Math.ceil(px + h), Math.ceil(py + h * 1.1), (x, y) => {
    const rx = x + 0.5 - px, ry = y + 0.5 - py, lx = rx * ca + ry * sa, ly = -rx * sa + ry * ca, v = ly / h; if (v < 0 || v > 1) return 0;
    const r = prof(v) * R0 * 2, s = lx / Math.max(0.01, r); if (Math.abs(s) > 1) return 0;
    if (o.hollow && v > 0.12 && Math.abs(s) < 0.72 && v < 0.94) return 0;
    let i = Math.round((1 - (s + 1) / 2) * (k - 1) * 0.9 + 0.4); if (v > 0.93) i = Math.max(0, i - 2); if (Math.abs(v - 0.32) < 0.025 || Math.abs(v - 0.8) < 0.025) i = Math.max(0, i - 1);
    return ramp[clamp(i, 0, k - 1)];
  });
  return img;
}

// ---------------------------------------------------------------- clouds
// A bank of cloud as lit domes: each lump is a dome, the light from the upper left picks out its top, the belly is flat
// and dark, and the upper edge of every lump takes the brightest colour. `ramp` runs dark to light. o.cut(x, y) > 0.5
// takes a pixel away (the bank gathering out of nothing); o.drips hangs streaks from the belly.
export function cloudImg(W, Hh, t, seed, ramp, o = {}) {
  const n = o.lumps || 9, lumps = [], img = new Img(W, Hh), belly = Hh * (o.belly ?? 0.8);
  for (let k = 0; k < n; k++) { const r = Hh * (0.24 + 0.16 * hash(k, seed, 2)); lumps.push([W * (0.1 + 0.8 * (k / (n - 1))) + (hash(k, seed, 1) - 0.5) * 8, belly - r * 0.55 + Math.sin(t * Math.PI * 2 + k) * 1.2, r]); }
  for (let k = 0; k < (n >> 1); k++) { const r = Hh * (0.2 + 0.14 * hash(k, seed, 4)); lumps.push([W * (0.2 + 0.6 * hash(k, seed, 3)), belly - Hh * 0.38 - r * 0.3 + Math.sin(t * Math.PI * 2 + k * 2) * 1.2, r]); }
  const h = new Float32Array(W * Hh), at = (x, y) => (x < 0 || y < 0 || x >= W || y >= Hh ? 0 : h[y * W + x]);
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
    if (y > belly + (loopN(x / 7, 0, t, 2, 0, seed) - 0.5) * 3) continue;
    let m = 0; for (const [lx, ly, r] of lumps) { const rr = r * (1 + (loopN(x / 16, y / 11, t, 3, 0, seed + 1) - 0.5) * 0.2), d = Math.hypot((x + 0.5 - lx) / 1.2, y + 0.5 - ly) / rr; if (d < 1) m = Math.max(m, rr * Math.sqrt(1 - d * d)); }
    if (m > 0 && !(o.cut && o.cut(x, y) > 0.5)) h[y * W + x] = m + 1;
  }
  const lx = -0.55, ly = -0.65, lz = 0.52, top = ramp.length - 1;
  img.fill(0, 0, W - 1, Hh - 1, (x, y) => {
    const v = at(x, y); if (!v) return 0;
    const gx = at(x - 1, y) - at(x + 1, y), gy = at(x, y - 1) - at(x, y + 1), l = Math.hypot(gx, gy, 2), s = (gx * -lx + gy * -ly + 2 * lz) / l;
    let k = clamp(Math.floor((s * 0.75 + 0.2 + (1 - y / Hh) * 0.35) * (top + 0.2)), 0, top - 1);
    if (!at(x, y + 1) || !at(x, y + 2)) k = Math.min(k, 1);
    if (!at(x, y - 1) && s > 0.2) k = top;
    return ramp[k];
  });
  if (o.drips) for (let k = 0; k < o.drips; k++) { const x = Math.round(W * (0.15 + 0.7 * hash(k, seed, 7))), l = 3 + Math.round(5 * ((hash(k, seed, 8) + t) % 1)); let y = Hh - 1; while (y > 0 && !img.a(x, y)) y--; if (y > 0) for (let j = 1; j <= l; j++) img.rect(x, y + j, 2, 1, ramp[j < l - 1 ? 1 : 0]); }
  return clean(img);
}
