// The thirty spells: every effect frame and the spell book's icons, painted on the pixel grid.
//   spell_<id>   one lazy atlas per spell (src/spellfx.js asks for it with need() when the spell is readied)
//   spellbook    the 30 icons of the book, the shop and the HUD (loaded at boot: lazy false)
// Effects are heat fields pushed through master ramps in hard bands (the light of fire, frost, lightning and holy light),
// faceted solids lit from the upper left with a selective outline (ice, stone, a bell), and nothing else: no alpha, no
// rotated or scaled bitmaps (every angle, size and growth stage is painted on its own), dither only for glow and mist.
//
// preview: node tools/art/packs/spells.mjs [id filter] [out.png]   (a contact sheet of every frame, 3x)
import { Img, Atlas, grid, clamp, lerp, hash, rad, fbm, vnoise, sheet, C } from '../px.mjs';
import { ENV as E, HERO as H, ZOMBIE as Z, GORE, INK } from '../palette.mjs';
import { SPELLS } from '../../../src/spells.js';

// ---------------------------------------------------------------- ramps (all master colours), dark -> light
const R = {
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
const L = [-0.6, -0.8];                                                     // the one light: upper left

// ---------------------------------------------------------------- heat fields
// A float field painted by stamping shapes (max), then banded through a ramp: v <= lo is empty.
class Heat {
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
const heat = (w, h) => new Heat(w, h);

// a looping noise: frame t of 0..1 cross-fades two scrolls so the last frame runs into the first
const loopN = (x, y, t, sx, sy, s, oct = 3) => lerp(fbm(x + sx * t, y + sy * t, s, oct), fbm(x + sx * (t - 1), y + sy * (t - 1), s, oct), t);

// No single-pixel noise: a pixel with no neighbour of its own colour takes the colour most of its neighbours have,
// and one with nothing round it at all is dropped. Checker glow survives (its diagonals match).
function clean(img, keep = null) {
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
function outline(img, dark = INK, lit = null) {
  const src = Img.from(img), A = (x, y) => src.a(x, y);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) {
    if (A(x, y)) continue; const r = A(x + 1, y), d = A(x, y + 1), l = A(x - 1, y), u = A(x, y - 1); if (!(r || d || l || u)) continue;
    img.px(x, y, lit && (r || d) && !(l || u) ? lit : dark);
  }
  return img;
}
// an image with a margin, to paint and then outline
const pad = (w, h) => new Img(w, h);

// ---------------------------------------------------------------- solids: faceted polygons lit from the upper left
// pts: a convex outline; apex: the point the facets meet at (off centre toward the light gives a ridge). Each facet is
// lit by its outer edge's outward normal against the light; bands of the ramp, the brightest a lit edge.
function facets(img, pts, apex, ramp, o = {}) {
  const n = pts.length, k = ramp.length;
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
function rim(img, col, test = null) {
  const src = Img.from(img);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (src.a(x, y) && (!src.a(x - 1, y) || !src.a(x, y - 1)) && (!test || test(x, y))) img.px(x, y, col);
  return img;
}
// a jagged rock outline about (cx, cy): n corners, radius r, roughness j, turned by `turn` degrees
const rockPts = (cx, cy, r, n, j, seed, turn = 0, sy = 1) => Array.from({ length: n }, (_, i) => { const a = rad(turn) + (i / n) * Math.PI * 2, rr = r * (1 - j + j * 2 * hash(i, seed, 11)); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * sy]; });

// ---------------------------------------------------------------- flame
// The heat of a tongue of fire standing on (cx, by): half-width W at its belly, height Ht, phase t (0..1 loops), seed s.
function flame(hf, cx, by, W, Ht, t, s, o = {}) {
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
const FIRE_CUTS = [0.02, 0.16, 0.34, 0.54, 0.74, 0.9];
const fireImg = (hf, glow = true) => clean(hf.img(R.fire, FIRE_CUTS, glow ? [E.carpet[1], -0.08] : null));
// smoke: a lumpy grey puff lit on top
function smoke(hf, cx, cy, r, t, s) {
  return hf.stamp((x, y) => { const d = Math.hypot(x - cx, (y - cy) * 1.15) / r, n = fbm(x / 4 + s, y / 4 - t * 2, s, 2); const v = 1 - d - (n - 0.5) * 0.7; return v <= 0 ? 0 : v * 0.6 + clamp((cy - y) / r) * 0.4; }, cx - r * 1.5, cy - r * 1.5, cx + r * 1.5, cy + r * 1.5);
}

// ---------------------------------------------------------------- the frames of every spell
// Each painter gets add(part, img, ox, oy): frames of a part are numbered in the order they are added.
const P = {};

// ---- EMBER: a coal in the palm, a comet of fire, a splash and a scorch
P.ember = (add) => {
  for (let i = 0; i < 3; i++) { const hf = heat(14, 18), k = [0.55, 0.8, 1][i]; hf.blob(7, 13, 4 * k, 3 * k, 1); flame(hf, 7, 14, 3.4 * k, 12 * k, i / 3, 5); add('hand', fireImg(hf), 7, 13); }
  for (let i = 0; i < 4; i++) {   // the comet: a white-hot head, the tail streaming behind (to the left: the game mirrors it)
    const hf = heat(30, 16), t = i / 4; hf.blob(23, 8, 5.2, 5, 1.15, 0.8);
    hf.stamp((x, y) => { const u = (23 - x) / 20; if (u < 0 || u > 1.1) return 0; const wob = (loopN(u * 2, 3, t, 0, 1, 9) - 0.5) * 5 * u, hw = 4.6 * Math.pow(1 - clamp(u), 0.8); const v = 1 - Math.abs(y - 8 - wob) / Math.max(0.5, hw); return v * (1 - u * 0.6) - (loopN(x / 4, y / 4, t, 4, 0, 2) - 0.45) * 0.8 * u; }, 0, 0, 24, 16);
    add('ball', fireImg(hf), 23, 8);
  }
  for (let i = 0; i < 6; i++) {   // the splash: a white knot, a ball of fire with tongues, then broken tongues, then smoke
    const hf = heat(40, 40), t = i / 6, c = 20;
    if (i === 0) hf.blob(c, c, 7, 7, 1.3, 0.7);
    if (i >= 1 && i <= 3) { const r = [10, 13, 14][i - 1]; hf.blob(c, c + 1, r, r * 0.9, [1.1, 0.85, 0.55][i - 1], 0.9); for (let k = 0; k < 7; k++) { const a = rad(k * 51 + i * 17 - 90), L2 = r + [6, 9, 10][i - 1]; hf.capsule(c, c, c + Math.cos(a) * L2, c + Math.sin(a) * L2 - i * 2, 3.2, 0.8, [1, 0.8, 0.6][i - 1]); } }
    if (i >= 3) for (let k = 0; k < 4; k++) flame(hf, 12 + k * 5.5, 30 - i, 2.6, 12 - (i - 3) * 3, t, k * 3 + 1, { lick: 1.3 });
    if (i >= 3) hf.sub((x, y) => (i - 3) * 0.18 + (fbm(x / 3, y / 3, i, 2) > 0.62 ? 0.4 : 0));
    const img = fireImg(hf, i < 4);
    if (i >= 4) { const sm = heat(40, 40); smoke(sm, c - 2, c - 6 - (i - 4) * 4, 8 + (i - 4) * 2, t, 3); smoke(sm, c + 6, c - 2 - (i - 4) * 4, 6, t, 5); const si = clean(sm.img(R.smoke, i === 5 ? [0.3, 0.5, 0.7, 0.9] : [0.12, 0.35, 0.6, 0.85])); si.blit(img, 0, 0); add('burst', si, c, c); }
    else add('burst', img, c, c);
  }
  scorch(add, 'scorch', 24, 6, 31);
};
// a scorch on the floor: glowing, then charred, then breaking up. w x h (a flat ellipse); origin at the floor line
function scorch(add, part, w, h, seed, hot = R.coal) {
  for (let i = 0; i < 3; i++) {
    const img = new Img(w + 2, h + 2), cx = (w + 2) / 2, cy = (h + 2) / 2;
    img.fill(0, 0, w + 1, h + 1, (x, y) => {
      const d = Math.hypot((x + 0.5 - cx) / (w / 2), (y + 0.5 - cy) / (h / 2)), n = fbm(x / 3.2, y / 1.6, seed, 2); if (d + (n - 0.5) * 0.6 > 1) return 0;
      if (i === 2 && ((x >> 1) + (y >> 0)) % 3 === 0 && n > 0.45) return 0;
      if (i === 0 && n > 0.6 && d < 0.75) return hot[(n > 0.7 ? 4 : 3)];
      if (i === 1 && n > 0.66 && d < 0.6) return hot[2];
      return d < 0.55 ? R.char[0] : R.char[1];
    });
    add(part, clean(img), Math.round(cx), Math.round(cy));
  }
}

// ---- CINDER RAIN: burning stones falling slantwise, splashes of fire, flames that stand on the floor a while
P.cinderrain = (add) => {
  const dir = [0.42, 0.91];   // falling forward and down
  for (let i = 0; i < 3; i++) {
    const hf = heat(22, 30), hx = 14, hy = 22, t = i / 3;
    hf.stamp((x, y) => { const rx = x - hx, ry = y - hy, u = -(rx * dir[0] + ry * dir[1]) / 20, pe = rx * dir[1] - ry * dir[0]; if (u < 0 || u > 1.1) return 0; const wob = (loopN(u * 2, 1, t, 0, 1, 4) - 0.5) * 4 * u, hw = 4.2 * Math.pow(1 - clamp(u), 0.7); return (1 - Math.abs(pe - wob) / Math.max(0.5, hw)) * (1 - u * 0.5) - (loopN(x / 4, y / 4, t, 0, 4, 6) - 0.45) * 0.9 * u; }, 0, 0, 22, 30);
    const img = fireImg(hf);
    const rock = pad(22, 30); facets(rock, rockPts(hx, hy, 3.6, 6, 0.25, 7 + i, i * 25), [hx - 1, hy - 1], [R.char[1], E.earth[3], E.flame[0], E.flame[1]]); outline(rock, E.flame[0]);
    img.blit(rock, 0, 0); add('cinder', img, hx, hy);
  }
  for (let i = 0; i < 5; i++) {   // landing: fire thrown out low along the floor and up
    const hf = heat(40, 26), t = i / 5, by = 24, s = [1, 0.95, 0.8, 0.6, 0.4][i];
    if (i === 0) hf.blob(20, by - 2, 8, 4, 1.3, 0.7);
    if (i >= 1) { flame(hf, 20, by, 4 * s, 18 * s, t, 3); for (const sd of [-1, 1]) flame(hf, 20 + sd * (5 + i * 3.4), by, 3 * s, 11 * s, t, 5 + sd, { lean: sd * 0.4 }); hf.blob(20, by - 1, 6 + i * 3, 2.6, 0.7 * s); }
    if (i >= 3) hf.sub((x, y) => (fbm(x / 3, y / 3, i + 9, 2) > 0.6 ? 0.45 : 0.08 * (i - 2)));
    add('land', fireImg(hf), 20, by);
  }
  for (let i = 0; i < 4; i++) { const hf = heat(18, 18), t = i / 4; flame(hf, 7, 16, 2.6, 11, t, 11); flame(hf, 11, 16, 2.2, 8, t, 13); hf.blob(9, 15.5, 6, 1.8, 0.6); add('fire', fireImg(hf), 9, 16); }
  scorch(add, 'scorch', 18, 4, 77);
};

// ---- PYRE: a sigil burnt into the floor under one of them, then a column of fire as tall as the room
P.pyre = (add) => {
  // the sigil: an ellipse seen at a low angle, two rings and runes between them, written on in four strokes
  for (let i = 0; i < 4; i++) {
    const w = 64, h = 14, img = new Img(w, h), cx = w / 2, cy = h / 2, done = [0.3, 0.65, 1, 1][i];
    img.fill(0, 0, w - 1, h - 1, (x, y) => {
      const dx = (x + 0.5 - cx) / 30, dy = (y + 0.5 - cy) / 6, d = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) / (Math.PI * 2) + 1.25) % 1; if (a > done) return 0;
      const outer = Math.abs(d - 1) < 0.08 * (1 + 2 * Math.abs(dy)), inner = Math.abs(d - 0.74) < 0.07 * (1 + 2 * Math.abs(dy)), rune = d > 0.79 && d < 0.95 && ((a * 24) % 1) < 0.34 && hash(Math.floor(a * 24), Math.floor(d * 8), 3) > 0.3;
      if (!(outer || inner || rune)) return 0;
      const lit = i === 3 ? 4 : outer ? 2 : 3; return R.fire[lit - (dy > 0 ? 0 : 1)];
    });
    add('sigil', clean(img), cx, cy);
  }
  // the pillar: 0 the floor bursts, 1-2 the column climbs, 3-6 it roars (four frames, looped), 7-8 it breaks up and rises
  const W = 48, Ht = 178, by = Ht - 4;
  for (let i = 0; i < 9; i++) {
    const hf = heat(W, Ht), t = (i % 4) / 4, cx = W / 2;
    const top = [16, 70, 140, 170, 170, 170, 170, 170, 170][i], wid = [13, 11, 12, 12, 12.5, 12, 12.5, 12, 9][i];
    if (i === 0) { hf.blob(cx, by - 2, 20, 6, 1.2, 0.7); for (const k of [-12, -5, 3, 10]) flame(hf, cx + k, by, 4, 14, t, k + 40); }
    else {
      // the core column: wide at the root, licking at the edges, a white heart
      hf.stamp((x, y) => {
        const u = (by - y) / top; if (u < -0.1 || u > 1.15) return 0; const sway = (loopN(u * 2.4, 2, t, 0, 1.2, 21) - 0.5) * 7 * u;
        const prof = u < 0.06 ? 1.25 - u * 2 : 1 - 0.32 * u - (u > 0.86 ? (u - 0.86) * 4.5 : 0), hw = wid * prof;
        const n = loopN(x / 6, y / 9, t, 0, 4, 33, 3), v = (1 - Math.abs(x - cx - sway) / Math.max(0.6, hw)) * 1.15 - (n - 0.45) * (0.7 + u * 0.5);
        return v;
      }, 0, 0, W - 1, by + 4);
      // tongues peeling off the flanks
      for (let k = 0; k < 5; k++) { const yy = by - top * (0.15 + k * 0.17), sd = k & 1 ? 1 : -1; if (yy > by - 6) continue; flame(hf, cx + sd * wid * 0.9, yy + 10, 3.4, 20, (t + k * 0.21) % 1, 50 + k, { lean: sd * 0.25 }); }
      hf.blob(cx, by, 22, 5, 1.05, 0.6);                                       // the floor ablaze round its foot
      if (i >= 7) { const cut = i === 7 ? 0.35 : 0.6; hf.sub((x, y) => { const u = (by - y) / top; return u < cut ? 1.4 : ((Math.floor((u * 9 + (i - 7) * 0.5)) % 3 === 0) ? 0.8 : 0.15) + (i - 7) * 0.25; }); }
    }
    add('pillar', fireImg(hf), cx, by);
  }
  for (let i = 0; i < 4; i++) { const hf = heat(26, 24); smoke(hf, 13, 13 - i, 6 + i * 1.6, i / 4, 9); if (i >= 2) hf.sub((x, y) => (fbm(x / 3, y / 3, i, 2) > 0.58 ? 0.5 : (i - 2) * 0.15)); add('smoke', clean(hf.img(R.smoke, [0.1, 0.32, 0.56, 0.82])), 13, 13); }
  scorch(add, 'scorch', 44, 6, 52);
};

// ---- RING OF COALS: coals wheel round him, a flat ring of fire bursts out, and two walls of fire run off along the floor
P.coalring = (add) => {
  for (let i = 0; i < 2; i++) { const img = pad(10, 12), hf = heat(10, 12); flame(hf, 5, 8, 2, 6 + i * 2, i / 2, 3); const f = fireImg(hf, false); facets(img, rockPts(5, 8.5, 2.6, 5, 0.2, i + 3, i * 30), [4.4, 8], [R.char[1], E.flame[0], E.flame[2], E.flame[3]]); outline(img, E.flame[0]); f.blit(img, 0, 0); add('coal', f, 5, 9); }
  for (let i = 0; i < 6; i++) {   // the ring, seen flat: thick and white at first, then wider, thinner and broken
    const rx = [12, 24, 38, 50, 60, 66][i], ry = rx * 0.26, th = [4.5, 4.5, 4, 3.4, 2.6, 2][i], W = Math.ceil(rx * 2 + 16), Hh = Math.ceil(ry * 2 + 30), cx = W / 2, cy = Hh - ry - 6, hf = heat(W, Hh);
    hf.ring(cx, cy, rx, ry, th, [1.2, 1.1, 1, 0.85, 0.7, 0.55][i], i < 3 ? null : (a) => hash(Math.floor((a + 4) * 3), i, 2) > 0.25);
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2 + i * 0.3, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry; if (i < 5) flame(hf, x, y + 1, 2.6 - i * 0.3, [6, 12, 15, 13, 9, 6][i] * (0.75 + 0.5 * hash(k, i, 1)), (i / 6 + k * 0.13) % 1, k + 60); }
    if (i === 0) hf.blob(cx, cy, 14, 7, 1.2, 0.6);
    add('ring', fireImg(hf), Math.round(cx), Math.round(cy));
  }
  for (let i = 0; i < 4; i++) {   // the running wall: a roll of fire leaning the way it runs (right), the floor alight behind
    const hf = heat(36, 40), t = i / 4, by = 38;
    flame(hf, 22, by, 6, 30, t, 70, { lean: 0.35, taper: 0.9 }); flame(hf, 14, by, 4.4, 20, (t + 0.4) % 1, 71, { lean: 0.3 }); flame(hf, 7, by, 3, 11, (t + 0.7) % 1, 72, { lean: 0.2 });
    hf.blob(18, by - 1, 16, 3.2, 0.8);
    add('wall', fireImg(hf), 22, by);
  }
  scorch(add, 'scorch', 30, 5, 91);
};

// ---------------------------------------------------------------- the spell book's icons (16 x 16)
// A plate in the element's colours (knocked corners, lit top-left edge), and on it the spell's own picture, drawn by hand.
const PLATE = {
  fire: [E.carpet[0], E.carpet[1], E.carpet[2], E.flame[1], E.flame[2]], ice: [E.ice[0], E.ice[1], E.ice[2], E.ice[3], E.ice[4]],
  storm: [E.sky[3], E.glass[1], E.glass[2], E.glass[3], H.smear[1]], holy: [E.gold[0], E.gold[1], E.gold[2], E.gold[3], E.gold[4]],
  dark: [E.sky[0], E.glassV[0], E.glassV[1], E.glassV[2], E.glassV[3]], blood: [GORE.blood[0], GORE.blood[1], GORE.blood[2], GORE.blood[3], GORE.blood[4]],
  wind: [E.verdigris[0], E.verdigris[1], E.verdigris[2], H.verdigris[1], H.verdigris[2]], earth: [E.hall[1], E.hall[2], E.hall[3], E.hall[4], E.hall[5]],
};
const ICON_PAL = {
  fire: { 1: E.flame[0], 2: E.flame[1], 3: E.flame[2], 4: E.flame[3], 5: E.flame[4], w: E.flame[5], s: E.stone[3], c: R.char[1] },
  ice: { 1: E.ice[2], 2: E.ice[3], 3: E.ice[4], 4: E.ice[5], 5: E.ice[6], w: H.steel[4], s: E.cloud[3], c: E.ice[1] },
  storm: { 1: E.glass[2], 2: H.smear[0], 3: H.smear[1], 4: H.smear[2], 5: H.smear[3], w: '#fff', s: E.cloud[2], c: E.cloud[4] },
  holy: { 1: E.gold[2], 2: E.gold[3], 3: E.gold[4], 4: E.gold[5], 5: E.moon[3], w: E.moon[3], s: E.gold[1], c: E.moon[1] },
  dark: { 1: E.glassV[1], 2: E.glassV[2], 3: E.glassV[3], 4: E.glassV[4], 5: E.glassV[5], w: E.glassV[5], s: E.sky[0], c: Z.shroud[2] },
  blood: { 1: GORE.blood[1], 2: GORE.blood[2], 3: GORE.blood[3], 4: GORE.blood[4], 5: E.flame[4], w: E.moon[3], s: E.carpet[0], c: E.carpet[1] },
  wind: { 1: H.verdigris[0], 2: H.verdigris[1], 3: H.verdigris[2], 4: E.ice[6], 5: E.moon[3], w: E.moon[3], s: E.verdigris[0], c: E.leaf[3] },
  earth: { 1: E.hall[3], 2: E.hall[4], 3: E.hall[5], 4: E.hall[6], 5: E.hall[7], w: E.moon[2], s: E.earth[2], c: Z.dirt[3] },
};
for (const k of Object.keys(ICON_PAL)) for (const c of Object.keys(ICON_PAL[k])) if (typeof ICON_PAL[k][c] === 'string') ICON_PAL[k][c] = C(ICON_PAL[k][c] === '#fff' ? '#ffffff' : ICON_PAL[k][c]);
// 12 x 12 pictures; 1..5 the element's ramp dark to light, w its white, s and c two more, k ink
const ICONS = {};
function spellIcon(id) {
  const sp = SPELLS[id], pl = PLATE[sp.el], img = new Img(16, 16);
  img.rect(1, 1, 14, 14, pl[0]); img.hline(1, 14, 1, pl[2]); img.vline(1, 1, 14, pl[2]); img.hline(2, 14, 14, pl[1]); img.vline(14, 2, 14, pl[1]); img.px(2, 2, pl[3]);
  for (let y = 3; y < 13; y++) for (let x = 3; x < 13; x++) if (((x + y) & 1) && y > 9) img.px(x, y, pl[1]);   // a little light on the plate's floor
  const pic = ICONS[id]; if (pic) img.blit(grid(pic, { ...ICON_PAL[sp.el], k: INK }), 2, 2);
  for (const [x, y] of [[1, 1], [14, 1], [1, 14], [14, 14]]) img.px(x, y, 0);
  outline(img, INK); return img;
}

// ---------------------------------------------------------------- the bake
export function bakeSpell(id) {
  const atlas = new Atlas(1024), parts = {}, paint = P[id];
  if (paint) paint((part, img, ox, oy) => { const n = parts[part] || 0; atlas.add(`${part}_${n}`, img, { ox, oy }); parts[part] = n + 1; });
  return { atlas, meta: { parts } };
}
export function bakeBook() { const atlas = new Atlas(256); for (const id of Object.keys(SPELLS)) atlas.add('icon_' + id, spellIcon(id), { ox: 0, oy: 0 }); return { atlas, meta: {} }; }
export function bakePack({ filter = '' } = {}) {
  const out = [{ name: 'spellbook', ...bakeBook(), lazy: false }];
  for (const id of Object.keys(SPELLS)) { if (filter && !('spell_' + id).includes(filter) && filter !== 'spells') continue; if (!P[id]) continue; out.push({ name: 'spell_' + id, ...bakeSpell(id) }); }
  return out;
}

// ---------------------------------------------------------------- preview
if (process.argv[1] && process.argv[1].endsWith('spells.mjs')) {
  const only = process.argv[2] || '', outF = process.argv[3] || '/tmp/claude-0/s/590596291414/scratchpad/spells/sheet.png', sc = +(process.env.SC || 3), bg = ['#17152a', '#221f3a'];
  const rows = [];
  for (const id of Object.keys(SPELLS)) {
    if (only && !id.includes(only)) continue; if (!P[id]) continue;
    const { atlas } = bakeSpell(id), b = atlas.build(), fr = Object.keys(b.frames).map((k) => { const f = b.frames[k]; return { img: b.img.crop(f.x, f.y, f.w, f.h), ox: f.ox, oy: f.oy, k }; });
    const byPart = new Map(); for (const f of fr) { const p = f.k.replace(/_\d+$/, ''); if (!byPart.has(p)) byPart.set(p, []); byPart.get(p).push(f); }
    for (const [, fs] of byPart) { const cw = Math.max(...fs.map((f) => f.img.w)) + 6, ch = Math.max(...fs.map((f) => f.img.h)) + 6, oy = Math.max(...fs.map((f) => f.oy)) + 3, ox = Math.max(...fs.map((f) => f.ox)) + 3; rows.push(sheet(fs, { cols: Math.min(fs.length, Math.max(1, Math.floor(900 / cw))), cell: [cw, ch], origin: [ox, oy], bg })); }
  }
  const icons = bakeBook().atlas.build(); rows.push(sheet(Object.keys(icons.frames).map((k) => { const f = icons.frames[k]; return { img: icons.img.crop(f.x, f.y, f.w, f.h), ox: 0, oy: 0 }; }), { cols: 15, cell: [20, 20], origin: [2, 2], bg }));
  const out = new Img(Math.max(...rows.map((r) => r.w)), rows.reduce((a, r) => a + r.h + 2, 0)); let y = 0; for (const r of rows) { out.blit(r, 0, y); y += r.h + 2; }
  out.save(outF, sc); console.log('sheet', out.w * sc, 'x', out.h * sc, '->', outF);
}
