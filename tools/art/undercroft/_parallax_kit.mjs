// The Undercroft's parallax kit: Keep's wrapping canvas and ramps (re-exported), plus what only a vintner's cellar is made of:
// Flemish-bond cellar brick with vitrified dark headers, circular brick rowlock arches, staved casks (standing, lying, end-on with
// their chime hoops and chalk marks), bottles, cheeses, hams, sacks, crocks, lanterns. Master ramps only, one light, upper right.
export * from '../keep/_parallax_kit.mjs';
import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, CP, Gd, Fl, Ea, Bz, Bn, Rg, Mb, Lt, Mi, Gl, bayer, flame, chainV, pool } from '../keep/_parallax_kit.mjs';
export const Gn = E.grass, Lf = E.leaf, Bk = E.bark, Vg = E.verdigris, Wt = E.water, Wxx = E.wax, Ma = Mb;
export const mod = (x) => ((Math.floor(x) % W) + W) % W;

// ---- Flemish bond: stretcher 10 + header 6 alternate along each course, courses of 4 px offset by half a period (16 divides 512, so it wraps).
// A third of the headers are vitrified (darker, glazed): the mark of a well-built cellar wall. o.fn(x, y, brickIdx, course) -> tone offset (stains).
export function flemish(T, x0, y0, x1, y1, R, base, o = {}) { const bh = o.bh || 4, sd = o.seed || 1, v = o.v ?? 1;
  for (let y = y0; y < y1; y++) { const r = Math.floor((y - y0) / bh), ry = (y - y0) % bh, off = (r & 1) ? 8 : 0;
    for (let x = x0; x < x1; x++) { const xx = (mod(x) + off) % W, q = xx % 16, hd = q >= 10, bi = (xx >> 4) * 2 + (hd ? 1 : 0), lx = hd ? q - 10 : q, hv = hash(bi, r, sd);
      let t = base + (hv < 0.2 ? -1 : hv > 0.84 ? 1 : 0) * v; if (hd && hv > 0.45 && hv < 0.8) t -= 0.9 * v;
      if (o.fn) t += o.fn(x, y, bi, r) || 0;
      if (ry === bh - 1) t = base - 2; else if (lx === 0) t = base - 2; else if (ry === 0) t += 0.8;
      T.px(x, y, at(R, t)); } } }

// ---- circles and arches
export const segPred = (cx, ys, hw, rise, o = 0) => { const Rr = (hw * hw + rise * rise) / (2 * rise), cy = ys - rise + Rr; return (x, y) => { const dx = x + 0.5 - cx; if (y + 0.5 >= ys) return Math.abs(dx) < hw + o; return Math.hypot(dx, y + 0.5 - cy) < Rr + o; }; };
// a ring of brick voussoirs (radial rowlocks, layers deep) above the spring line ys; rise = hw for a round arch
export function brickArch(T, cx, ys, hw, rise, th, R, base, o = {}) { const Rr = (hw * hw + rise * rise) / (2 * rise), cy = ys - rise + Rr, sd = o.seed || 3, layers = o.layers || 2, bl = o.bl || 5;
  const inner = (x, y) => Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < Rr, outer = (x, y) => Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < Rr + th;
  const kOf = (x, y) => { const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), r = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), L = Math.min(layers - 1, Math.floor((r - Rr) / (th / layers))), dA = bl / (Rr + th / 2); return L * 1000 + Math.floor((a + 10) / dA + (L & 1) * 0.5); };
  const inRing = (x, y) => y + 0.5 < ys && outer(x, y) && !inner(x, y);
  for (let y = Math.floor(ys - rise - th - 1); y < ys; y++) for (let x = Math.floor(cx - hw - th - 1); x <= Math.ceil(cx + hw + th); x++) { if (!inRing(x, y)) continue;
    const k = kOf(x, y), hv = hash(k, 5, sd); let t = base + (hv < 0.25 ? -1 : hv > 0.8 ? 1 : 0);
    if ((inRing(x - 1, y) && kOf(x - 1, y) !== k) || (inRing(x, y + 1) && kOf(x, y + 1) !== k) || (!inRing(x, y + 1) && y + 1 < ys && inner(x, y + 1))) t = base - 2;
    else if (!inRing(x, y - 1) || !inRing(x + 1, y)) t += 1;
    T.px(x, y, at(R, t)); } }

// ---- casks. A barrel is drawn from its staves: bulge across its thin axis, staves in alternating tones, hoops as bands. axis 'v' stands,
// 'h' lies on its side. (x, y) is the top-left, w x h its box. Hoops: iron or hazel ('Ir' / 'Wd').
export function barrel(T, x, y, w, h, o = {}) { const R = o.R || Wd, b = o.b ?? 3, ax = o.axis || 'v', bulge = o.bulge ?? 0.12, hoops = o.hoops || [0.12, 0.3, 0.7, 0.88], hR = o.hR || Ir, hb = o.hb ?? 2.6, sd = o.seed || 1;
  const L = ax === 'v' ? h : w, Wd_ = ax === 'v' ? w : h;
  for (let i = 0; i < L; i++) { const u = (i + 0.5) / L, k = 2 * u - 1, th = Math.round(Wd_ * (1 - bulge * (1 - (1 - k * k)) - 0 ) ); // narrower at the ends
    const half = Wd_ / 2 * (1 - bulge * k * k), a0 = Math.round(Wd_ / 2 - half), a1 = Math.round(Wd_ / 2 + half);
    let hoop = -1; hoops.forEach((hu, n) => { if (Math.abs(u - hu) * L < (o.hw ?? 1.2)) hoop = n; });
    for (let j = a0; j < a1; j++) { const v = (j - a0) / Math.max(1, a1 - a0 - 1), sv = Math.floor((j - a0) / (o.sw || 4)); let t = b + (v < 0.14 ? -1.4 : v < 0.4 ? 0 : v < 0.72 ? 0.8 : v > 0.9 ? 1.4 : 1.8 - 0.4) - (hash(sv, sd, 7) < 0.3 ? 0.7 : 0); let c;
      if ((j - a0) % (o.sw || 4) === 0 && j > a0) t -= 1.2;
      if (hoop >= 0) c = at(hR, hb + (v < 0.2 ? -1 : v > 0.55 ? 1 : 0) + (Math.abs(u - hoops[hoop]) * L < 0.5 ? 0.4 : 0)); else if (i === 0 || i === L - 1) c = at(R, b - 1.4); else c = at(R, t);
      if (ax === 'v') T.px(x + j, y + i, c); else T.px(x + i, y + j, c); } } }
// a cask head seen end-on: chime ring, head planks, a bung and a tap; r is the radius of the whole. o.mark paints on the head (chalk / brand).
export function caskEnd(T, cx, cy, r, o = {}) { const R = o.R || Wd, b = o.b ?? 3, sd = o.seed || 1, np = r >= 13 ? 4 : r >= 8 ? 3 : 2;
  T.ellipse(cx, cy, r, r, (x, y, u, v) => { const d = Math.hypot(u, v), li = u * 0.5 - v * 0.7; const rim = d > 1 - 1.1 / r, chime = d > 1 - 3.2 / r, hoopR = d > 1 - 2.2 / r && d <= 1 - 1.0 / r;
    if (rim) return at(Ir, 0.6); if (o.hoop !== false && hoopR) return at(o.hR || Ir, 2.4 + (li > 0.25 ? 1 : li < -0.3 ? -0.8 : 0)); if (chime) return at(R, b - 0.6 + (li > 0 ? 0.6 : -0.6));
    const px = Math.floor((u + 1) / 2 * np), edge = Math.floor(((u + 1) / 2 * np - px) * 2 * r / np) === 0 && px > 0; let t = b + (hash(px, sd, 3) < 0.35 ? -0.6 : hash(px, sd, 3) > 0.8 ? 0.6 : 0) + (li > 0.35 ? 0.7 : li < -0.4 ? -0.7 : 0); if (edge) t -= 1.4; return at(R, t); });
  if (o.bung !== false && r >= 8) { const bx = cx + Math.round(r * 0.3), by = cy - Math.round(r * 0.1); T.px(bx, by, at(Dp, 0)); T.px(bx + 1, by, at(Dp, 0)); T.px(bx, by + 1, at(Dp, 0.4)); T.px(bx + 1, by + 1, at(Dp, 0.4)); }
  if (o.mark) o.mark(T, cx, cy, r); }

// ---- small things. Each paints into T at (x, y) = top-left or base-centre as noted, lit upper right.
export function bottleBase(T, cx, cy, r, R = Gn, b = 1.6) { T.ellipse(cx, cy, r, r, (x, y, u, v) => { const d = Math.hypot(u, v); if (d > 0.86) return at(R, b - 0.8); const li = u * 0.5 - v * 0.7; return at(R, b + (li > 0.4 ? 1.2 : li > -0.1 ? 0.4 : -0.2)); }); }
// a cheese wheel standing side-on: a flat-sided drum, rind banded, a lit top edge
export function cheeseDrum(T, x, y, w, h, R = Gd, b = 1.8) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.min(j, h - 1 - j), c = (i === 0 || i === w - 1) ? (e === 0 ? 0 : 1) : e === 0 && j === 0 ? 0 : 1; if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; let t = b + (j === 0 ? 1.4 : j === h - 1 ? -1.6 : j < h * 0.4 ? 0.6 : -0.2) + (i > w * 0.7 ? 0.5 : 0) + (i < 2 ? -0.8 : 0); T.px(x + i, y + j, at(R, t)); } }
// a ham hung by its hock: a haunch (round at the top, tapering to the shank), a cord, rind in dark red-brown
export function ham(T, cx, y, s = 1, R = E.carpet, b = 1.6) { const h = Math.round(16 * s), w = Math.round(8 * s); for (let j = 0; j < h; j++) { const t = j / h, hw = Math.max(1, Math.round(w / 2 * (t < 0.55 ? Math.sin((t / 0.55) * Math.PI / 2 * 0.9 + 0.25) : 1 - (t - 0.55) * 1.7))); for (let i = -hw; i <= hw; i++) { const lt = i > hw * 0.35 ? 1 : i < -hw * 0.5 ? -0.8 : 0; T.px(cx + i, y + 2 + j, at(R, b + lt + (j < 2 ? 0.6 : 0) - (j > h - 3 ? 0.5 : 0))); } } T.rect(cx - 1, y, 2, 3, at(Ir, 2)); T.px(cx, y - 1, at(Ir, 3)); }
// a sack standing: a squat bag with a tied neck, folds, in sacking tones
export function sack(T, cx, yb, w, h, o = {}) { const R = o.R || Rg, b = o.b ?? 2, sd = o.seed || 1, nk = Math.max(3, Math.round(w * 0.3));
  for (let j = 0; j < h; j++) { const t = j / h; let hw = j < 4 ? nk / 2 + (j < 2 ? 0 : 0) : (w / 2) * Math.min(1, 0.5 + (j - 3) / (h * 0.45)) * (j > h - 3 ? 0.92 : 1); hw = Math.max(1, Math.round(hw)); const lean = o.lean ? Math.round((1 - t) * o.lean) : 0;
    for (let i = -hw; i <= hw; i++) { let tn = b + (i > hw * 0.35 ? 1 : i < -hw * 0.55 ? -1 : 0) + (j === h - 1 ? -1 : 0); if (j > 5 && ((i + 20 * w + Math.floor(j / 5)) % 7 === 0) && hash(i, j >> 2, sd) < 0.5) tn -= 0.8; if (j === 3 && Math.abs(i) <= nk / 2 + 1) tn = b - 1.6; T.px(cx + i + lean, yb - h + j, at(R, tn)); } } }
// a crock / stoneware jar: a belly, a collar and a lip, a band of glaze
export function crock(T, cx, yb, w, h, R = Ea, b = 3, o = {}) { for (let j = 0; j < h; j++) { const t = j / h; let hw = t < 0.12 ? w * 0.34 : t < 0.2 ? w * 0.26 : t < 0.32 ? w * 0.36 : w / 2 * Math.sin(Math.min(1, 0.55 + (t - 0.32) * 1.4) * Math.PI / 2 * 0.98 + 0.08) ; if (t > 0.86) hw *= 0.92; hw = Math.max(1, Math.round(hw)); for (let i = -hw; i <= hw; i++) { let tn = b + (i > hw * 0.3 ? 1.2 : i < -hw * 0.45 ? -1 : 0) - (j === h - 1 ? 1 : 0) + (j === 0 ? 0.6 : 0); if (o.band && j > h * 0.4 && j < h * 0.4 + 2) tn = (o.bandR ? 3.2 : tn + 1.4); T.px(cx + i, yb - h + j, at(R, tn)); } } }
// a candle on a dish / holder: tallow stub, wick, flame (small: far layers)
export function candle(T, x, yb, hgt = 4, fl = 4) { T.rect(x, yb - hgt, 2, hgt, at(Wxx, 1.6)); T.px(x + 1, yb - hgt, at(Wxx, 2.2)); T.px(x, yb - hgt - 1, at(Ir, 1)); flame(T, x, yb - hgt - 1, fl, 1); }
// an iron hanging lantern: chain to the ring, a cap, glazed sides lit warm, a base
export function lantern(T, x, y, o = {}) { const h = o.h ?? 12, w = o.w ?? 8; chainV(T, x, y - (o.len ?? 8), y, Ir, 3); T.rect(x - 1, y, 3, 1, at(Ir, 3)); T.rect(x - Math.floor(w / 2) - 1, y + 1, w + 2, 2, at(Ir, 2.6)); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = i === 0 || i === w - 1; T.px(x - Math.floor(w / 2) + i, y + 3 + j, e ? at(Ir, i ? 3 : 1.4) : at(Fl, 1.6 + (i > 1 && i < w - 2 && j > 2 && j < h - 2 ? 1.4 : 0.4))); } T.rect(x - Math.floor(w / 2) - 1, y + 3 + h, w + 2, 2, at(Ir, 2)); }
// chalk numerals scratched on a cask head or door: a few strokes of bone, never bright
export function chalk(T, x, y, n, c = at(Bn, 1.4)) { const g = [[1, 1, 1, 1, 0, 1, 1, 1, 1], [0, 1, 0, 0, 1, 0, 0, 1, 0]]; for (let i = 0; i < n; i++) { const sh = (i * 5 + n) % 3; T.rect(x + i * 4, y, 1, 4 - (sh === 0 ? 1 : 0), c); if (sh === 1) T.px(x + i * 4 + 1, y, c); if (sh === 2) T.px(x + i * 4 - 1, y + 3, c); } }
// ---- surface weathering: a wine-dark stain washing down a wall (x0..x1 at y0, running to y1) and a damp dark band; both lower the tone
export function stain(T, x0, y0, x1, y1, d = 1, o = {}) { const sd = o.seed || 2; let x = x0; while (x < x1) { const hv = hash(x, 1, sd), w = 2 + Math.floor(hash(x, 2, sd) * 4), L = Math.round((y1 - y0) * (0.3 + 0.7 * hash(x, 3, sd)));
    if (hv < (o.dens ?? 0.5)) for (let j = 0; j < L; j++) { const ww = j > L - 4 ? Math.max(1, w - 2) : w; for (let i = 0; i < ww; i++) { const c = T.get(x + i, y0 + j); if (c >>> 24) T.px(x + i, y0 + j, lit(c, -d)); } } x += w + 1 + Math.floor(hash(x, 4, sd) * 5); } }
// a light shaft: a slanted band (the light comes from the upper right so it falls to the lower left) lifting what it crosses
export function shaftOfLight(T, xTop, yTop, w, run, y1, steps = 2, o = {}) { const sl = run / (y1 - yTop); T.map(xTop - Math.ceil(Math.abs(run)) - 4, yTop, xTop + w + 4, y1, (c, x, y) => { const xa = xTop + (y - yTop) * sl, u = (x + 0.5 - xa) / w; if (u < 0 || u > 1) return c; const d = Math.min(u, 1 - u) * 2, k = d > 0.5 ? steps : d > 0.18 ? Math.max(1, steps - 1) : (bayer(x, y) < 0.5 ? 1 : 0); return k ? lit(c, k * (o.up ?? 1)) : c; }); }
// the skirting of a cellar wall: a stone plinth, wine-stained at its foot
export const floorLine = (T, y, R = Ea, b = 2) => { for (let j = 0; j < 4; j++) for (let x = 0; x < W; x++) T.px(x, y + j, at(R, [b + 1.4, b + 0.6, b - 0.6, b - 1.4][j] - ((x + (j >> 1) * 11) % 24 === 0 && j > 0 ? 1 : 0))); };
// water: a still black pool with the picture above reflected and darkened; rows below y0 mirror rows above (reflection offset)
export function mirrorWater(T, y0, y1, o = {}) { const src = new Uint32Array(T.d), dk = o.dark ?? 3; for (let y = y0; y < y1; y++) { const sy = y0 - 1 - Math.floor((y - y0) * (o.sq ?? 1.0)) - (o.gap ?? 0); for (let x = 0; x < W; x++) { const wob = (y - y0) % 5 === 3 && hash(x >> 2, y, 4) < 0.35 ? 1 : 0, sx = mod(x + wob); let c = sy >= 0 ? src[sy * W + sx] : 0; if (!(c >>> 24)) c = at(Wt, 1); else c = lit(c, -dk); if ((y - y0) % 4 === 2 && hash(x >> 3, y, 9) < 0.18) c = lit(c, -1); T.px(x, y, c); } } T.rect(0, y0, W, 1, at(Wt, 2.6)); }

// ---- more of the cellar's furniture
// mottled plaster: lumps of 6..12 px in three tones, wine-stained in places (cells wrap at 512)
export function plaster(T, x0, y0, x1, y1, R, base, o = {}) { const sd = o.seed || 7, cw = o.cw || 14, ch = o.ch || 9;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const cy = Math.floor(y / ch), cx = Math.floor(((mod(x) + ((cy & 1) ? cw >> 1 : 0)) % W) / cw), h1 = hash(cx, cy, sd); let t = base + (h1 < 0.2 ? -0.5 : h1 > 0.84 ? 0.5 : 0);
    if (o.fn) t += o.fn(x, y) || 0; T.px(x, y, at(R, t)); }
  if (o.wine) winePour(T, x0, y0 + 20, x1, y1 - 20, o.wine, { seed: sd }); }
// wine splashed and run down a wall: narrow streaks of the dark wine red, ending in a bead
export function winePour(T, x0, y0, x1, y1, d = 1, o = {}) { const sd = o.seed || 2; let x = x0; while (x < x1) { const hv = hash(x, 1, sd), w = 2 + Math.floor(hash(x, 2, sd) * 2), L = Math.round((y1 - y0) * (0.25 + 0.6 * hash(x, 3, sd))), ys = y0 + Math.floor(hash(x, 5, sd) * (y1 - y0) * 0.4);
    if (hv < (o.dens ?? 0.22)) for (let j = 0; j < L; j++) for (let i = 0; i < w; i++) { const c = T.get(x + i, ys + j); if (c >>> 24) T.px(x + i, ys + j, at(CP, 0.5 + (i === w - 1 ? 0.5 : 0) + (j > L - 3 ? 0.5 : 0))); }
    x += w + 4 + Math.floor(hash(x, 4, sd) * 22); } }
// a ladder, standing: two rails and rungs every 12 px, lit on the right rail
export function ladder(T, x, y0, y1, w = 14, R = Wd, b = 3.2) { for (let y = y0; y < y1; y++) { T.px(x, y, at(R, b - 0.6)); T.px(x + 1, y, at(R, b + 0.4)); T.px(x + w - 2, y, at(R, b)); T.px(x + w - 1, y, at(R, b + 1)); } for (let y = y0 + 6; y < y1 - 2; y += 12) { T.rect(x, y, w, 2, at(R, b + 0.6)); T.rect(x, y + 2, w, 1, at(R, b - 1.6)); } }
// a hoop or ring seen face on (a hung iron hoop, a cart wheel's tyre, a handwheel)
export function hoopFace(T, cx, cy, r, th = 2, R = Ir, b = 2.6) { T.ellipse(cx, cy, r, r, (x, y, u, v) => { if (Math.hypot(u, v) < 1 - th / r) return 0; const li = u * 0.5 - v * 0.7; return at(R, b + (li > 0.3 ? 1.2 : li < -0.3 ? -1 : 0)); }); }
// a jug / flagon: round belly, narrow neck, a handle on the left (the light is on the right)
export function jug(T, cx, yb, w, h, R = Ea, b = 3) { for (let j = 0; j < h; j++) { const t = j / h; const hw = Math.max(1, Math.round(t < 0.22 ? w * 0.2 : w / 2 * Math.sin(Math.min(1, 0.4 + (t - 0.22) * 1.3) * Math.PI / 2 * 1.02))); for (let i = -hw; i <= hw; i++) T.px(cx + i, yb - h + j, at(R, b + (i > hw * 0.3 ? 1.2 : i < -hw * 0.4 ? -1 : 0) - (j === h - 1 ? 1 : 0))); } for (let j = Math.floor(h * 0.18); j < Math.floor(h * 0.5); j++) T.px(cx - Math.round(w * 0.42) - (j === Math.floor(h * 0.18) || j === Math.floor(h * 0.5) - 1 ? 0 : 1), yb - h + j, at(R, b - 0.6)); }
// a pointed or flared timber post with a cap and a base block (wooden pier of a rack)
export const posts = (T, xs, y0, y1, w = 10, b = 3) => xs.forEach((x) => post(T, x - w / 2, y0, y1, w, Wd, b));
// a dark floor strip with its flags
export const darkFloor = (T, y, H) => { T.rect(0, y + 4, W, H - y - 4, at(Dp, 1)); for (let x = 0; x < W; x += 32) T.rect(x + ((x >> 5) % 2) * 8, y + 4 + ((x >> 5) % 3) * 2, 1, H - y, at(Dp, 0.2)); };
// rim light: lit edge on every up- or right-facing edge of what is drawn (for alpha silhouettes)
export function rim(T, d = 1) { const src = new Uint32Array(T.d), A = (x, y) => (T.get(x, y) >>> 24); const out = []; for (let y = 0; y < T.h; y++) for (let x = 0; x < W; x++) { const c = src[y * W + x]; if (!(c >>> 24)) continue; if (!A(x, y - 1) || !A(x + 1, y)) out.push([x, y, lit(c, d)]); } for (const [x, y, c] of out) T.d[y * W + x] = c; }
// a colour on the cold-light ramp: hall stone where moonlight falls on it, else a plain lift
export const moonLift = (c, k = 1) => { const i = Hl.indexOf(c); if (i >= 0) return E.pool[cl(i + k - 1, 0, E.pool.length - 1)]; const j = Wd.indexOf(c); if (j >= 0) return Mi[cl(j - 2, 0, 2)] ?? lit(c, k); return lit(c, k); };

// a bell in profile, lit on the right: h tall, a knob, a shoulder, a flared lip (the castle's device, in bronze unless told)
export function bellBig(T, cx, y0, h, R = Bz, b = 3.2) { for (let j = 0; j < h; j++) { const t = j / (h - 1); const hw = Math.max(1, Math.round(h * (t < 0.1 ? 0.07 : 0.13 + 0.26 * Math.pow(t, 0.8) + (t > 0.9 ? 0.05 : 0)))); for (let i = -hw; i <= hw; i++) { const u = i / hw; let tn = b + (u > 0.35 ? 1.2 : u > -0.1 ? 0.2 : u < -0.6 ? -1.2 : -0.6) + (j === h - 1 ? -1.2 : 0) + (t > 0.84 && t < 0.9 ? -0.7 : 0); T.px(cx + i, y0 + j, at(R, tn)); } } T.rect(cx - 1, y0 + h, 3, 3, at(R, b - 1)); }
// a bunch of grapes hanging: ball-berries in rows, a leaf
export function grapes(T, cx, y0, rows = 4, r = 2, R = Mi, b = 1) { for (let j = 0; j < rows; j++) { const n = rows - j; for (let i = 0; i < n; i++) { const x = cx + Math.round((i - (n - 1) / 2) * (r * 2 - 0.5)), y = y0 + j * (r * 2 - 1) + r; T.ellipse(x, y, r, r, (xx, yy, u, v) => at(R, b + (u * 0.5 - v * 0.7 > 0.25 ? 1.4 : u * 0.5 - v * 0.7 < -0.4 ? -0.6 : 0.3))); } } }
