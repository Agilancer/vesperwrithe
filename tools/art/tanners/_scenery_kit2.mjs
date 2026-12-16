// Tanners' Steps: kit for the wall, ceiling and front-layer scenery (parts _scenery_w / _x / _y). Read-only for everyone else.
// The look (docs/briefs/art-tanners.md): everything SOAKED, SCRAPED, STRETCHED, DYED or STAINED. Wet oak and bark tan (wood, earth), hides and
// leather (fleshC, gambeson, leather), lime and alum crust (bone, limeH), black iron, dull dyes kept off any walking row: madder (carpet 0..2,
// carpetPool), woad (glass 0..2, pool), weld (ragB 2..3, gold 0..1), undyed (gambeson); copper (HP.rust); the Lantern Watch's black and oxblood
// (iron darks, carpet 1..2); the district guard's forest green (grass 2..4) on cloth only. One light, the moon, upper right: tops +2, east +1,
// west and feet -1. Outline ink E.earth[0], selective (deco/_brush outline). Texture in clusters of 2..6 px, never single-pixel noise.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp };
export const OL = E.earth[0];
export const WD = E.wood, EA = E.earth, BK = E.bark, I = E.iron, CP = E.carpet, CPP = E.carpetPool, GL = E.glass, PL = E.pool, GD = E.gold, ST = E.stone,
  LS = E.lampstone, LM = E.limeH, FL = E.flame, GR = E.grass, LF = E.leaf, MS = E.mist, CL = E.cloud, DP = E.deep, HL = E.hall, BZ = E.bronze, MO = E.moon;
export const FC = Z.fleshC, GB = Z.gambeson, RB = Z.ragB, RG = Z.rag, BN = Z.bone, DT = Z.dirt, ZR = Z.rust;
export const LE = HP.leather, CU = HP.rust;
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const LX = 0.6, LY = -0.8;                       // the light, upper right (screen y down)

// a prop: fn(img) paints (leave 1 px free round it for the outline) and may return flame points; after(img) paints over the outline
export function mk(w, h, fn, after, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (after) after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, at, paint, extra = {}) => ({ k, title, at, paint, ...extra });
// a wall item whose lowest edge sits `foot` px over the floor (the engine mounts wall pieces 48 px up by default; the baker crops, so the
// anchor carries the lift, as the Barracks and the Wharf do)
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)], foot }; }
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };

// ---------------------------------------------------------------- the ramps, as lookups (to step a painted pixel down or up its own ramp)
const RAMPS = [WD, EA, BK, I, CP, CPP, GL, PL, GD, ST, LS, LM, GR, LF, FC, GB, RB, RG, BN, DT, ZR, LE, CU, HL, BZ, MS, CL, DP], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
// step every painted pixel of a rect d steps down its own ramp (a stain, a wet foot, the shadow under a lap); test(x, y) limits it
export function shade(img, x, y, w, h, d = 1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; const e = LOOK.get(img.get(X, Y)); if (e) img.px(X, Y, idx(e[0], e[1] - d)); } }
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };

// ---------------------------------------------------------------- timber
// a board, horizontal (default) or vertical (o.vert): grain ALONG it in 3..8 px dashes, a lit top (east) edge, a dark foot (west) edge
export function board(img, x, y, w, h, R, b, o = {}) { const vert = !!o.vert, seed = o.seed ?? 1, L = vert ? h : w, A = vert ? w : h;
  for (let a = 0; a < A; a++) for (let s = 0; s < L; s++) { const X = vert ? x + a : x + s, Y = vert ? y + s : y + a; let t = b;
    const edgeLit = vert ? a === A - 1 : a === 0, edgeDark = vert ? a === 0 : a === A - 1;
    if (edgeLit && A > 1) t += o.hi ?? 1; else if (edgeDark && A > 2) t -= 1;
    else { const seg = Math.floor((s + H(a, 7, seed) * 9) / (4 + Math.floor(H(a, 3, seed) * 4))), g = H(seg, a, seed + 11); if (g > 0.8) t -= 1; else if (g < 0.1) t += 1; }
    if (!vert && s === 0 && o.ends !== false) t -= 1;
    img.px(X, Y, idx(R, t)); }
  return img; }
// a round pole between two points (rasterised at its angle), w thick, banded across with the lit side up-right
export function pole(img, x0, y0, x1, y1, w, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, tx = dx / L, ty = dy / L; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
  const n = Math.ceil(L * 3); for (let s = 0; s <= n; s++) { const px = x0 + dx * s / n, py = y0 + dy * s / n, al = L * s / n;
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, u = (k + 0.5) / w; let t = b + (w >= 3 ? cylTone(u) : (k === w - 1 ? 1 : 0)); if (o.grain && w >= 3 && k > 0 && k < w - 1 && H(Math.floor(al / 5), k, o.seed ?? 2) > 0.8) t -= 1; img.px(Math.round(px + nx * off), Math.round(py + ny * off), idx(R, t)); } }
  return img; }

// ---------------------------------------------------------------- iron
// a flat bar: lit on top (horizontal) or east (vertical)
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
// a lit block (top +hi, east +1, foot -1, west -1)
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += 1; if (j === h - 1 && h > 1) t -= 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a nail or bolt head, 2 x 2, lit upper right
export function bolt(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); }
// a round-bar ring seen face-on, shaded as a torus under the light
export function ring(img, cx, cy, r0, r1, R = I, b = 3, o = {}) { const rm = (r0 + r1) / 2, hw = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d > r1) continue;
    if (o.skip && o.skip(x, y)) continue; const across = (d - rm) / hw, nx = (dx / d) * across, ny = (dy / d) * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55;
    img.px(x, y, idx(R, b + (l > 0.75 ? 2 : l > 0.35 ? 1 : l > -0.1 ? 0 : -1))); }
  return img; }
// one chain link, face-on (an oval ring) or edge-on (a bar), lit on the right
export function link(img, cx, cy, face, s = 6, b = 3, R = I) { if (face) { const W = Math.max(4, Math.round(s * 0.66)), x0 = Math.round(cx - W / 2), y0 = Math.round(cy - s / 2);
    for (let j = 0; j < s; j++) for (let i = 0; i < W; i++) { const ed = j === 0 || j === s - 1 || i === 0 || i === W - 1; if (!ed) continue; if ((i === 0 || i === W - 1) && (j === 0 || j === s - 1)) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 || i === W - 1 ? 1 : i === 0 || j === s - 1 ? -1 : 0))); } }
  else { const y0 = Math.round(cy - (s - 1) / 2); for (let j = 0; j < s - 1; j++) { img.px(Math.round(cx), y0 + j, idx(R, b + 1)); img.px(Math.round(cx) - 1, y0 + j, idx(R, b - 1)); } img.px(Math.round(cx), y0, idx(R, b + 2)); } }
// a hanging chain from (x, y0) down to about y1, links alternately face and edge; returns the y of its last link's foot
export function chain(img, x, y0, y1, o = {}) { const s = o.s ?? 6, sp = o.sp ?? s - 2; let k = 0, last = y0; for (let y = y0 + s / 2; y <= y1 - s / 2 + 0.01; y += sp, k++) { link(img, x, y, (k + (o.ph ?? 0)) % 2 === 0, s, o.b ?? 3, o.R || I); last = y + s / 2; } return Math.round(last); }
// a ceiling plate and eye: a bolted strap on the top row, a forged eye under it (x centre); returns the y under the eye
export function ceilEye(img, x, w = 9, R = I) { block(img, x - (w >> 1), 0, w, 3, R, 2, { hi: 1 }); bolt(img, x - (w >> 1) + 1, 0, R, 3); bolt(img, x + (w >> 1) - 2, 0, R, 3);
  for (let j = 3; j < 5; j++) { img.px(x, j, R[4]); img.px(x - 1, j, R[2]); } ring(img, x, 7, 1.4, 3.2, R, 3); return 10; }
// a forged hook from (x, y): shank down, a curl opening to the right (o.left: to the left), lit on its back
export function hook(img, x, y, len = 5, o = {}) { const R = o.R || I, b = o.b ?? 3, f = o.left ? -1 : 1;
  for (let j = 0; j < len; j++) { img.px(x, y + j, idx(R, b - 1)); img.px(x + 1, y + j, idx(R, b + 1)); }
  const pts = [[0, len], [0, len + 2], [1, len + 3], [2, len + 4], [3, len + 4], [4, len + 3], [5, len + 2], [5, len + 1]];
  pts.forEach(([dx, dy], i) => { const X = x + (f > 0 ? dx : 1 - dx); img.px(X, y + dy, idx(R, b + (i < 2 ? -1 : i < 5 ? 0 : 1))); img.px(X + (i < 2 ? 1 : 0), y + dy + (i < 2 ? 0 : i < 5 ? -1 : 0), idx(R, b + (i > 4 ? 2 : 1))); });
  img.px(x + (f > 0 ? 5 : -4), y + len, idx(R, b + 2)); }
// a wall nail with a square head, the shank standing out (seen side-on: a short bar), 3 x 3
export function nail(img, x, y, R = I) { img.px(x, y, R[3]); img.px(x + 1, y, R[5]); img.px(x, y + 1, R[1]); img.px(x + 1, y + 1, R[3]); img.px(x + 2, y + 1, R[2]); }

// ---------------------------------------------------------------- rope, cord and yarn
// a Catmull-Rom path through pts, sampled every ~0.25 px: [[x, y, s(arc length), tx, ty]]
export function path(pts, step = 0.25) { const out = []; let s = 0, px = null, py = null;
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / step));
    for (let k = 0; k <= n; k++) { if (i > 0 && k === 0) continue; const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); if (px !== null) s += Math.hypot(x - px, y - py); px = x; py = y; out.push([x, y, s]); } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out[i].push((b[0] - a[0]) / L, (b[1] - a[1]) / L); }
  return out; }
// laid rope along pts, w px thick (1..5): the strands as diagonal dark notches every `lay` px, the up-right side lit
export function rope(img, pts, o = {}) { const w = o.w ?? 2, R = o.R || RG, b = o.b ?? 2, per = o.lay ?? 3, P = path(pts);
  for (const [x, y, s, tx, ty] of P) { if (o.from !== undefined && s < o.from) continue; if (o.to !== undefined && s > o.to) continue; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, side = w === 1 ? 0 : (k === w - 1 ? 1 : k === 0 ? -1 : 0), notch = ((Math.floor(s + k) % per) + per) % per === per - 1;
      let t = b + side; if (notch && w > 1) t = b - 1 + (side > 0 ? 0 : side < 0 ? -1 : 0); img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, t)); } }
  return P; }
// a thin cord or thong (1 px), two tones in 2 px runs
export function twine(img, pts, R = RG, b = 2) { const P = path(pts, 0.3); for (const [x, y, s] of P) img.px(Math.round(x), Math.round(y), idx(R, b + (Math.floor(s / 2) % 2 ? 0 : 1))); return P; }

// ---------------------------------------------------------------- wet things
// a drip run down from (x, y): a 1 px thread of the ramp's dark, a bead 2 px wide at its foot (a darker lower half: lit from above)
export function drip(img, x, y, len, R, b = 1, o = {}) { for (let j = 0; j < len; j++) img.px(x, y + j, idx(R, b + (j < 2 ? 1 : 0))); if (o.bead !== false) { img.px(x, y + len, idx(R, b + 1)); img.px(x + 1, y + len, idx(R, b + 2)); img.px(x, y + len + 1, idx(R, b)); img.px(x + 1, y + len + 1, idx(R, b)); } }
// a run of dye down a wall face from (x, y): 2..3 px wide at the top, narrowing, wandering one px; only a stain (darks of its ramp)
export function run(img, x, y, len, R, b = 0, seed = 1) { let X = x; for (let j = 0; j < len; j++) { if (H(j >> 2, 3, seed) > 0.75 && j > 2) X += H(j, 5, seed) > 0.5 ? 1 : -1; const w = j < len * 0.4 ? 3 : j < len * 0.8 ? 2 : 1; for (let i = 0; i < w; i++) img.px(X + i, y + j, idx(R, b + (i === 0 && w > 1 ? 0 : 1) - (j > len - 3 ? 1 : 0))); } }
// lime or alum crust: pale clusters over painted pixels inside a rect (2..3 px groups, never single pixels)
export function crust(img, x, y, w, h, seed = 1, dens = 0.3, R = BN) { for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 2) { if (H((x + i) >> 1, (y + j) >> 1, seed) > dens) continue; over(img, x + i, y + j, R[2]); over(img, x + i + 1, y + j, R[3]); if (H(i, j, seed + 1) > 0.4) over(img, x + i, y + j + 1, R[1]); } }

// ---------------------------------------------------------------- hides
// a hide hung by its neck: a mask of the hide drawn by shapeFn(sh) (part 1 = hair or grain side, part 2 = a turned-back flap showing the flesh
// side), then toned: draped in vertical folds (period P, phase ph) lit on their east flanks, edges lit on the east and dark on the west and foot.
// R/b the side we see; F/fb the flesh side. o.hair draws short down-lying hair strokes; o.scrape knife-scrape bands across a pelt.
export function hide(img, w, h, shapeFn, R, b, o = {}) { const sh = new Shape(w, h); shapeFn(sh); const P = o.P ?? 7, ph = o.ph ?? 0, seed = o.seed ?? 1, F = o.F || FC, fb = o.fb ?? 3, dx = o.dx ?? 0, dy = o.dy ?? 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = sh.get(x, y); if (!p) continue; const flap = p === 2, RR = flap ? F : R; let t = flap ? fb : b;
    // folds: radiating from the point it hangs from (o.from), so they crowd at the neck and open out below; else plain vertical folds
    let f; if (o.from) { const a = Math.atan2(x + 0.5 - o.from[0], Math.max(1, y + 0.5 - o.from[1])); f = Math.sin(a * (o.K ?? 9) + ph + Math.sin(y / 11 + seed) * 0.5); }
    else f = Math.sin((x - (o.cx ?? w / 2)) * 2 * Math.PI / P + ph + y * (o.drift ?? 0.02));
    t += f > 0.55 ? 1 : f < -0.6 ? -1 : 0;
    const rt = sh.get(x + 1, y) !== p, lf = sh.get(x - 1, y) !== p, bt = sh.get(x, y + 1) !== p, tp = sh.get(x, y - 1) !== p;
    if (rt && !lf) t += 1; else if (lf && !rt) t -= 1; if (bt) t -= 1; else if (tp && flap) t += 1;
    if (!flap && o.hair && !rt && !lf && !bt) { const cx = Math.floor((x + (y >> 2) % 2) / 3), cy = Math.floor(y / 4), hv = H(cx, cy, seed); if (hv > 0.8 && (y & 3) < 3 && x % 3 === 1) t -= 1; else if (hv < 0.12 && (y & 3) < 2 && x % 3 === 1) t += 1; }
    if (!flap && o.scrape) { const band = Math.floor((y + Math.floor(x / 6)) / 3), sv = H(band, Math.floor(x / 9), seed + 4); if (sv > 0.86 && !rt && !lf) t += 1; }
    img.px(x + dx, y + dy, idx(RR, t)); }
  return sh; }
// the outline of a hide (its right half, top down) as [v 0..1 down the length, half-width] knots; legs as tabs; built into a polygon about cx
export function hidePoly(cx, top, len, prof, o = {}) { const ptsR = [], ptsL = [], wob = o.wob ?? 0.8, seed = o.seed ?? 3, skew = o.skew ?? 0;
  for (let k = 0; k <= 40; k++) { const v = k / 40; let hw = 0; for (let i = 0; i + 1 < prof.length; i++) { const [v0, w0] = prof[i], [v1, w1] = prof[i + 1]; if (v >= v0 && v <= v1) { hw = lerp(w0, w1, (v - v0) / (v1 - v0 || 1)); break; } }
    const y = top + v * len, sx = skew * v * v; ptsR.push([cx + sx + hw + (H(k, 1, seed) - 0.5) * wob * 2, y]); ptsL.push([cx + sx - hw - (H(k, 2, seed) - 0.5) * wob * 2, y]); }
  return [...ptsR, ...ptsL.reverse()]; }

// ---------------------------------------------------------------- yarn
// a twisted hank of dyed wool hung over a pole at (x, y) (x its centre, y the pole's top): the loop over the pole, then the twisted body,
// len long and w wide, its lobes (an S twist, period per) each banded in three tones, lit on their east flanks; a folded end at the foot.
export function hank(img, x, y, len, w, R, b, o = {}) { const per = o.per ?? 6, seed = o.seed ?? 1, sway = o.sway ?? 0, ph = o.ph ?? H(seed, 9, 2) * per;
  // the loop over the pole (seen as a band across the pole's face, a lit crest on top)
  for (let i = -Math.floor(w / 2); i <= Math.floor((w - 1) / 2); i++) { img.px(x + i, y - 1, idx(R, b + (i > 0 ? 2 : 1))); img.px(x + i, y - 2, idx(R, b + (i > 0 ? 1 : 0))); }
  // the body: big lobes of the twist running down at a slant (an S twist), each lobe lit on its upper right and creased dark beneath; the
  // silhouette swells with each lobe; the folded end is a round knob
  for (let j = 0; j < len; j++) { const v = j / len, X = x + Math.round(sway * v * v), dj = ((j + ph) % per) / per, bulge = dj > 0.25 && dj < 0.8 ? 0.5 : -0.3;
    const hw = (w / 2) * (v > 0.88 ? 0.7 + (1 - v) * 1.5 : 1) + bulge;
    for (let i = Math.round(-hw); i < Math.round(hw); i++) { const u = (i + hw + 0.5) / (2 * hw), d = ((j + ph + (1 - u) * per * 0.9) % per) / per;
      let t = b + (d < 0.16 ? -1 : d < 0.5 ? 0 : d < 0.82 ? 1 : 0); if (u > 0.8 && d >= 0.16) t += 1; else if (u < 0.2) t -= 1; if (j >= len - 1) t -= 1;
      img.px(X + i, y + j, idx(R, cl(t, b - 1, o.max ?? b + 2))); } }
  // the knob of the folded end, and the loop's eye showing dark in it
  const X = x + Math.round(sway), Y = y + len; for (let i = -1; i <= 1; i++) img.px(X + i, Y, idx(R, b - (i < 0 ? 1 : 0))); img.px(X, Y - 2, idx(R, b - 2));
}
// an open skein hung over a pole: two legs of parallel strands, a slit where the pole runs through, a rounded U foot; wet and heavy
export function skein(img, x, y, len, w, R, b, o = {}) { const seed = o.seed ?? 1, gap = o.gap ?? 2, sway = o.sway ?? 0;
  for (let j = 0; j < len; j++) { const v = j / len, X = x + Math.round(sway * v * v), e = v > 0.84 ? Math.sqrt(Math.max(0, 1 - ((v - 0.84) / 0.17) ** 2)) : 1,
      hw = (w / 2 + (v < 0.1 ? -0.5 : Math.sin(v * Math.PI) * 0.6)) * e, sl = v < 0.42 ? gap * (v < 0.25 ? 1 : 1 - (v - 0.25) / 0.17) : 0;
    for (let i = Math.round(-hw); i < Math.round(hw); i++) { const u = (i + hw + 0.5) / (2 * hw); if (Math.abs(i + 0.5) < sl / 2) { if (j < 3) continue; img.px(X + i, y + j, idx(R, b - 2)); continue; }
      // the strands: each column a strand bundle, lit or shadowed for a few px at a time, so the yarn reads as many parallel threads
      const strand = H(i + 7, Math.floor((j + H(i, 3, seed) * 6) / 4), seed); let t = b + (u > 0.72 ? 1 : u < 0.22 ? -1 : 0) + (strand > 0.7 ? -1 : strand < 0.18 ? 1 : 0);
      if (j === len - 1 || e < 0.75) t -= 1; img.px(X + i, y + j, idx(R, cl(t, b - 1, o.max ?? b + 1))); } }
  // the lea tie: a figure-eight of undyed thread round the hank a third of the way down (where the dye could not take, it shows pale)
  if (o.tie !== false) { const ty = y + Math.round(len * 0.38), X = x + Math.round(sway * 0.14), hw = Math.round(w / 2); for (let i = -hw; i < hw; i++) img.px(X + i, ty, idx(o.T || GB, (o.tb ?? 2) + (i > 0 ? 1 : 0))); }
}
// re-dye: every painted pixel where test(x, y) keeps its step on its own ramp but takes ramp R2 (shifted d): a patch of another colour that
// keeps the folds and light of what it lies on (a piebald patch, a dye stain, a wet foot)
export function redye(img, x, y, w, h, test, R2, d = 0, max = 99) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || !test(X, Y)) continue; const e = LOOK.get(img.get(X, Y)); if (e) img.px(X, Y, idx(R2, Math.min(max, Math.round(e[1] * (R2.length - 1) / (e[0].length - 1)) + d))); } }
// an irregular blob test about (cx, cy) with radii rx, ry: lumpy edge from hash (for stains and patches)
export const blob = (cx, cy, rx, ry, seed = 1, j = 0.35) => (x, y) => { const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), k = Math.floor((a + Math.PI) / (Math.PI * 2) * 9), r = 1 + (H(k, 1, seed) - 0.5) * j * 2, dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry; return dx * dx + dy * dy <= r * r; };
