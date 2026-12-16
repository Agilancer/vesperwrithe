// The Drowned Wharf painter kit, shared by the background objects (`_bgobj_*.mjs`) and the parallax strips (`_parallax_kit.mjs` re-exports it).
// Everything is a FLAT side-on face at Straker's scale (64 px tall): a doorway 72 x 42 inside its posts (parallax may go to 60 tall, never under 56), a storey
// 84..96, a window 22..28 x 30..38, hung things clear 88. The wharf is WATER-WORKED TIMBER and TIDE: tarred clinker strakes lapped downward with clench nails,
// black oak framing with iron knees and straps, bleached pile heads, weed beards and barnacle bands under a LEVEL tide line, black silt, still water with level
// moon glints. Light: the moon, upper right, as a cold wet sheen on top edges and right faces; warmth only in a few dim ship's-lantern panes (`flames` points mark
// a burning flame for the engine's light patch, never a baked glow). Master ramps only (ENV, ZOMBIE, HERO). Outline ink: night-water blue-black (ENV.water[0]).
import { Img, hash as H0, vnoise, bayer, mix } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HR } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, bayer, vnoise, mix };
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const Bk = E.bark, Wd = E.wood, Dp = E.deep, St = E.stone, Cd = E.cloud, Sk = E.sky, Mi = E.mist, Wt = E.water, Mo = E.moon, Ir = E.iron, Ea = E.earth, Lf = E.leaf, Gr = E.grass, Fl = E.flame, Hl = E.hall, Mb = E.marble;
export const Rg = Z.rag, Rb = Z.ragB, Sl = Z.flesh, Bn = Z.bone, Dt = Z.dirt, Ru = Z.rust, Vg = HR.verdigris;
const WH = new Map(); for (const R of [Bk, Wd, Dp, St, Sk, Cd, Mi, Wt, Mo, Ir, Ea, Lf, Gr, Fl, Hl, Mb, Rg, Rb, Sl, Bn, Dt, Ru, Vg]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
// step a colour up (+) or down (-) its own ramp
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };
export const OL = Wt[0];

// periodic value noise over the 512 wrap of a parallax strip (scale must divide 512); harmless on a plain canvas
export const PW = 512;
export const pn = (x, scale, seed = 0, y = 0) => { const n = PW / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = H0(((xi % n) + n) % n, y, seed), b = H0((((xi + 1) % n) + n) % n, y, seed); return a + (b - a) * s; };

// a canvas whose writes may wrap left-right (parallax strips); `flames` collects burning-flame points, `doors` the openings painted, `L` late passes (lights)
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.flames = []; this.doors = []; this.L = []; }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = ((x % this.w) + this.w) % this.w; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = ((x % this.w) + this.w) % this.w; return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, f ? c(x + i, y + j) : c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.px(x, y, f ? c(x, y) : c); } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) this.px(x, y, fn(c, x, y)); } }
}
export const shade = (T, x0, y0, x1, y1, d = 1) => T.map(x0, y0, x1, y1, (c) => lit(c, -d));
// the wet moon sheen on the silhouette of what is painted in a box: tops (3 px thick or more) take a cold line, right faces a cold edge
export function sheen(T, x0, y0, x1, y1, o = {}) { const top = o.top ?? Cd[3], rt = o.right ?? Cd[2], out = [];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!T.a(x, y)) continue; if (!T.a(x, y - 1) && T.a(x, y + 2)) out.push([x, y, top]); else if (!T.a(x + 1, y) && T.a(x - 2, y) && T.a(x, y - 1)) out.push([x, y, rt]); }
  for (const [x, y, c] of out) T.px(x, y, c); }

// ---- timber ---------------------------------------------------------------------------------------------------------------------------------------------------------
// a squared timber, axis-aligned: lit top and right face, dark underside and left face, checks along the grain (3..6 px, never single pixels)
export function timber(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? Wd, b = o.b ?? 1.8, sd = o.seed ?? 1, hz = o.hz ?? (x1 - x0) >= (y1 - y0), w = hz ? y1 - y0 : x1 - x0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const a = hz ? y - y0 : x - x0, q = hz ? x : y; let t = b;
    if (hz) { if (a === 0) t += 1.3; else if (a === 1 && w > 4) t += 0.4; else if (a === w - 1) t -= 1; else if (a === w - 2 && w > 6) t -= 0.4; if (o.end && x === x1 - 1) t += 0.6; }
    else { if (a === w - 1) t += 0.9; else if (a === w - 2 && w > 5) t += 0.5; else if (a === 0) t -= 0.9; }
    if (a > 0 && a < w - 1 && hash(Math.floor((q + a * 3) / 7), a, sd) > (o.check ?? 0.88) && ((q + a * 3) % 7) < 4) t -= 1.1;
    T.px(x, y, at(R, t)); }
  if (!hz && o.cap !== false) for (let x = x0; x < x1; x++) T.px(x, y0, at(R, b + (x === x1 - 1 ? 2 : 1.3))); }
// a diagonal timber of width w from (xa, ya) to (xb, yb), ends cut square; the upper face lit
export function brace(T, xa, ya, xb, yb, w = 6, o = {}) { const R = o.R ?? Wd, b = o.b ?? 1.8, dx = xb - xa, dy = yb - ya, L = Math.hypot(dx, dy); let ux = -dy / L, uy = dx / L; if (uy > 0) { ux = -ux; uy = -uy; }
  const x0 = Math.floor(Math.min(xa, xb) - w), x1 = Math.ceil(Math.max(xa, xb) + w), y0 = Math.floor(Math.min(ya, yb) - w), y1 = Math.ceil(Math.max(ya, yb) + w);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const px = x + 0.5 - xa, py = y + 0.5 - ya, al = (px * dx + py * dy) / L, ac = px * ux + py * uy; if (al < 0 || al > L || Math.abs(ac) > w / 2) continue;
    const q = (ac + w / 2) / w; let t = b + (q > 0.78 ? 1.2 : q > 0.5 ? 0.3 : q < 0.22 ? -0.9 : 0); if (q > 0.3 && q < 0.7 && hash(Math.floor(al / 8), Math.floor(q * 4), o.seed ?? 3) > 0.85 && (al % 8) < 4) t -= 1; T.px(x, y, at(R, t)); } }
// a round pole or spar between two points, tapering w0 -> w1, banded across its width (dark left/under, lit right/top)
export function spar(T, xa, ya, xb, yb, w0 = 4, w1 = 3, o = {}) { const R = o.R ?? Wd, b = o.b ?? 1.8, dx = xb - xa, dy = yb - ya, L = Math.hypot(dx, dy) || 1; let ux = -dy / L, uy = dx / L; if (uy > 0 || (uy === 0 && ux < 0)) { ux = -ux; uy = -uy; }
  const W = Math.max(w0, w1), x0 = Math.floor(Math.min(xa, xb) - W), x1 = Math.ceil(Math.max(xa, xb) + W), y0 = Math.floor(Math.min(ya, yb) - W), y1 = Math.ceil(Math.max(ya, yb) + W);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const px = x + 0.5 - xa, py = y + 0.5 - ya, al = (px * dx + py * dy) / L; if (al < 0 || al > L) continue; const w = w0 + (w1 - w0) * (al / L), ac = px * ux + py * uy; if (Math.abs(ac) > w / 2) continue;
    const q = (ac + w / 2) / w; T.px(x, y, at(R, b + (q > 0.72 ? 1.1 : q > 0.42 ? 0.3 : -0.8) + (o.band && ((al | 0) % o.band) < 2 ? -0.8 : 0))); } }
// a vertical round pole (mast, pile, post) from yTop to yb, w wide: banded across (left dark, right lit)
export function pole(T, cx, yTop, yb, w = 6, o = {}) { const R = o.R ?? Wd, b = o.b ?? 1.8, x0 = Math.round(cx - w / 2), taper = o.taper ?? 0;
  for (let y = yTop; y < yb; y++) { const q0 = (y - yTop) / Math.max(1, yb - yTop), ww = Math.max(2, Math.round(w - taper * (1 - q0))), xa = Math.round(cx - ww / 2);
    for (let x = xa; x < xa + ww; x++) { const u = (x - xa + 0.5) / ww; T.px(x, y, at(R, b + (u > 0.7 ? 1 : u > 0.4 ? 0.3 : u < 0.2 ? -0.9 : -0.3))); } } }

// tarred clinker strakes: planks `sh` tall lapped downward (each lower edge outside the plank below), the lap's shadow under every edge, clench-nail roves in
// spaced pairs along the lap, staggered butt joints, tar worn brown in patches; `lean` shifts the planking with height (a racked frame)
export function strakes(T, x0, y0, x1, y1, o = {}) { const sh = o.sh ?? 9, sd = o.seed ?? 1, ref = o.ref ?? y1, R = o.R ?? Bk, b = o.b ?? 1.7, ox = o.ox ?? x0, wear = o.wear ?? 0.7;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / sh), ry = sh - 1 - (d - row * sh), rb = hash(row, 5, sd), plen = 96 + Math.floor(hash(row, 9, sd) * 80), sh0 = Math.floor(hash(row, 4, sd) * 160);
    for (let x = x0; x < x1; x++) { const u = x - ox + sh0, seg = Math.floor(u / plen), lu = u - seg * plen; let t = b + (rb < 0.25 ? -0.3 : rb > 0.8 ? 0.3 : 0) + (hash(seg, row, sd + 1) > 0.7 ? 0.25 : 0);
      if (ry === 0) t = 0; else if (ry === 1) t -= 0.8; else if (ry === sh - 1) t += 1.3; else if (ry === sh - 2) t += 0.5; else if (ry === 2) t -= 0.3;
      let c = at(R, t);
      if (ry > 1 && ry < sh - 1 && vnoise(u / 22, (y - ry) / 9 + row * 3.1, sd + 3) > wear) c = at(Wd, t - 0.8);
      if (lu === 0 && ry > 0) c = R[0]; else if (lu === 1 && ry > 0) c = at(R, t + 0.6);
      if (ry === sh - 2 && sh > 5) { const k = (u + row * 7) % 17; if (k === 0 || k === 1) c = k ? Ir[3] : Ir[2]; }
      if (ry === sh - 1 && pn(u + row * 61, 16, sd + 9) > 0.66) c = Cd[3];
      T.px(x, y, c); } } }
// upright tarred boards with cover battens every few boards (net-lofts, sheds), nail-dark seams, checks
export function boards(T, x0, y0, x1, y1, o = {}) { const bw = o.bw ?? 6, sd = o.seed ?? 1, R = o.R ?? Bk, b = o.b ?? 1.5;
  for (let x = x0; x < x1; x++) { const s = x - x0 + (o.off ?? 0), k = Math.floor(s / bw), lx = s - k * bw, hv = hash(k, 0, sd);
    for (let y = y0; y < y1; y++) { let t = b + (hv < 0.3 ? -0.4 : hv > 0.75 ? 0.4 : 0); if (lx === 0) t = 0; else if (lx === bw - 1) t += 0.6;
      if (hash(k, Math.floor((y - y0) / 20), sd + 3) > 0.84 && lx === 2 && ((y - y0) % 20) < 7) t = 0.2;
      let c = at(R, t); if (lx > 0 && lx < bw - 1 && vnoise(s / 5, y / 9, sd + 7) > (o.wear ?? 0.78)) c = at(Wd, t - 0.2); T.px(x, y, c); } } }
// flush carvel planking crossed by curved frames (ribs) every `pitch`: the inside of a hull used as a wall
export function hullIn(T, x0, y0, x1, y1, o = {}) { const ph = o.ph ?? 7, pitch = o.pitch ?? 28, sd = o.seed ?? 1, ref = o.ref ?? y1, PR = o.R ?? Wd, FR = o.FR ?? Wd, pb = o.b ?? 1.6;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / ph), ry = d - row * ph, rb = hash(row, 2, sd);
    for (let x = x0; x < x1; x++) { let t = pb + (rb < 0.3 ? -0.4 : rb > 0.75 ? 0.4 : 0); if (ry === 0) t = 0.4; else if (ry === ph - 1) t += 0.6; T.px(x, y, at(PR, t)); } }
  for (let fx = x0 + (o.f0 ?? 10); fx < x1; fx += pitch) { const bend = o.bend ?? 6; for (let y = y0; y < y1; y++) { const q = (y - y0) / Math.max(1, y1 - y0), off = Math.round(bend * Math.sin(q * Math.PI * 0.9)), fw = 6;
      for (let i = 0; i < fw; i++) T.px(fx + off + i, y, at(FR, (o.fb ?? 2.1) + (i === fw - 1 ? 1 : i === 0 ? -1.2 : i === fw - 2 ? 0.5 : 0))); if ((y - y0) % 21 === 6) { T.px(fx + off + 2, y, Ir[3]); T.px(fx + off + 3, y, Ir[2]); } } } }

// ---- iron -----------------------------------------------------------------------------------------------------------------------------------------------------------
export function bolt(T, x, y, o = {}) { T.px(x, y, Ir[2]); T.px(x + 1, y, Ir[4]); T.px(x, y + 1, Ir[1]); T.px(x + 1, y + 1, Ir[2]); if (o.rust) { T.px(x, y + 2, Ru[1]); T.px(x, y + 3, Ru[0]); } }
// a flat iron strap along a box, bolted every `step`
export function strap(T, x0, y0, x1, y1, o = {}) { const hz = (x1 - x0) >= (y1 - y0), step = o.step ?? 12;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const a = hz ? y - y0 : x - x0, w = hz ? y1 - y0 : x1 - x0; T.px(x, y, at(Ir, 1.6 + (a === 0 ? (hz ? 1.2 : -0.6) : a === w - 1 ? (hz ? -0.8 : 1) : 0) + (vnoise(x / 4, y / 4, 9) > 0.78 ? -0.6 : 0))); }
  if (o.bolts !== false) { if (hz) { for (let x = x0 + 3; x < x1 - 2; x += step) bolt(T, x, y0 + ((y1 - y0) >> 1) - 1, { rust: o.rust }); } else for (let y = y0 + 3; y < y1 - 2; y += step) bolt(T, x0 + ((x1 - x0) >> 1) - 1, y, { rust: o.rust }); } }
// a hanging iron knee in the corner under a beam and against a post: dir +1 = the post is on the left of the knee
export function knee(T, x, y, s = 10, dir = 1) { for (let j = 0; j < s; j++) { const len = Math.max(2, Math.round((s - j) * 0.9)); for (let i = 0; i < len; i++) { const xx = dir > 0 ? x + i : x - i; T.px(xx, y + j, at(Ir, 1.6 + (j === 0 ? 1 : 0) + (i === len - 1 ? -0.7 : 0))); } }
  for (let j = 0; j < 3; j++) for (let i = 0; i < s; i++) { const xx = dir > 0 ? x + i : x - i; if (j === 0) T.px(xx, y, Ir[3]); } bolt(T, dir > 0 ? x + 1 : x - 2, y + s - 4); bolt(T, dir > 0 ? x + s - 4 : x - s + 3, y + 1); }
// a vertical chain from y0 to y1: alternate face-on links (an open oval) and edge-on links; `s` = link length (4 small, 6 heavy, 8 the sluice chains)
export function chainV(T, x, y0, y1, o = {}) { const s = o.s ?? 5, w = s >= 7 ? 5 : s >= 5 ? 4 : 3, R = o.R ?? Ir, b = o.b ?? 2;
  for (let y = y0, i = 0; y < y1; y += s - 1, i++) { if (i & 1) { for (let j = 0; j < s && y + j < y1; j++) { T.px(x, y + j, at(R, b + 1)); if (w >= 4) T.px(x + 1, y + j, at(R, b - 0.6)); } }
    else { for (let j = 0; j < s && y + j < y1; j++) { const edge = j === 0 || j === s - 1; for (let k = 0; k < w; k++) { const xx = x - ((w - 1) >> 1) + k + (w >= 4 ? 0 : 0); if (!edge && k > 0 && k < w - 1) continue; if (edge && (k === 0 || k === w - 1)) continue; T.px(xx, y + j, at(R, b + (k >= w - 2 ? 1 : 0) + (j === 0 ? 0.6 : 0))); } } } } }
// a hanging chain sagging between two points (links as 2-px dashes in two tones)
export function chainS(T, xa, ya, xb, yb, sag = 6, o = {}) { const n = Math.max(2, Math.ceil(Math.hypot(xb - xa, yb - ya) * 1.4)), R = o.R ?? Ir, b = o.b ?? 2;
  for (let i = 0; i <= n; i++) { const t = i / n, x = xa + (xb - xa) * t, y = ya + (yb - ya) * t + 4 * sag * t * (1 - t), k = Math.floor(t * n / 3); T.px(x, y, at(R, b + (k & 1 ? 1 : -0.5))); if (o.w2) T.px(x, y + 1, at(R, b - 1)); } }
// a hemp rope from a to b sagging by `sag`: two tones in a slow twist
export function rope(T, xa, ya, xb, yb, sag = 0, o = {}) { const n = Math.max(2, Math.ceil(Math.hypot(xb - xa, yb - ya) * 1.4)), R = o.R ?? Rg, b = o.b ?? 2.5, w = o.w ?? 1;
  for (let i = 0; i <= n; i++) { const t = i / n, x = xa + (xb - xa) * t, y = ya + (yb - ya) * t + 4 * sag * t * (1 - t), k = Math.floor(t * n / 2.5); T.px(x, y, at(R, b + (k & 1 ? 0.7 : -0.3))); if (w > 1) T.px(x, y + 1, at(R, b - 1.2)); } }
// a cargo hook hung at (x, y): eye, shank, the bill turned up to the right
export function hook(T, x, y, o = {}) { const R = o.R ?? Ir; T.rect(x - 1, y, 3, 2, R[3]); T.px(x, y + 1, R[0]); T.rect(x, y + 2, 2, 7, R[2]); T.px(x + 1, y + 3, R[4]); T.rect(x - 2, y + 8, 2, 3, R[2]); T.rect(x, y + 10, 4, 2, R[2]); T.rect(x + 3, y + 7, 2, 4, R[3]); T.px(x + 4, y + 6, R[3]); }
// a wooden pulley block with its iron strop: sheave pin, cheeks lit on the right
export function block(T, cx, y, s = 8, o = {}) { const w = Math.round(s * 0.75); T.rect(cx - 1, y, 3, 2, Ir[2]); for (let j = 0; j < s; j++) { const q = j / (s - 1), hw = Math.round((w / 2) * Math.sin(Math.PI * (0.15 + q * 0.7)) + 1); for (let x = cx - hw; x <= cx + hw; x++) T.px(x, y + 2 + j, at(Wd, 2.4 + (x >= cx + hw - 1 ? 1 : x <= cx - hw ? -1 : 0))); }
  T.rect(cx, y + 2 + (s >> 1) - 1, 2, 2, Ir[3]); T.px(cx - 1, y + 2 + s, Ir[2]); T.px(cx + 1, y + 2 + s, Ir[2]); }

// ---- tide: weed, barnacles, slime --------------------------------------------------------------------------------------------------------------------------------------
// a weed beard hanging from y: strands 3..len long in leaf and grass greens, denser where `dens` is high (bladders as 2-px knots on the long ones)
export function weed(T, x0, x1, y, len = 8, o = {}) { const sd = o.seed ?? 4, dens = o.dens ?? 0.55;
  for (let x = x0; x < x1; x++) { if (pn(x, 4, sd) < 1 - dens) continue; const L = Math.round(2 + (len - 2) * pn(x, 8, sd + 1) * (0.6 + 0.4 * hash(x, 0, sd))); const R = hash(x >> 1, 1, sd) > 0.45 ? Lf : Sl, b = R === Lf ? 2.4 : 1.4;
    for (let j = 0; j < L; j++) { const xx = x + (j > 4 && hash(x, 3, sd) > 0.6 ? 1 : 0); if (!T.a(xx, y + j) && !o.free) continue; T.px(xx, y + j, at(R, b - (j > L * 0.6 ? 1 : 0) + (j === 0 ? 0.5 : 0))); }
    if (L > 6 && hash(x, 5, sd) > 0.75 && (o.free || (T.a(x, y + L - 2) && T.a(x + 1, y + L - 2)))) { T.px(x, y + L - 2, Sl[2]); T.px(x + 1, y + L - 2, Sl[1]); } } }
// barnacles: 2..4 px clusters (a lit cap and a dark mouth) set only in the joints, laps and checks of what is painted (a pixel darker than its neighbours
// across), thicker near the tide line at y0 and thinning downward; the faces between stay clean
const LUM = (c) => (c >>> 24) ? 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255) : 999;
export function barnacles(T, x0, x1, y0, y1, o = {}) { const sd = o.seed ?? 6, dens = Math.min(1, (o.dens ?? 0.35) * 1.6);
  const joint = (x, y) => { const c = LUM(T.get(x, y)); if (c > 900) return false; return c + 12 < Math.min(LUM(T.get(x, y - 2)), LUM(T.get(x, y + 2))) || c + 12 < Math.min(LUM(T.get(x - 2, y)), LUM(T.get(x + 2, y))); };
  const out = []; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x += 2) { const q = (y - y0) / Math.max(1, y1 - y0); if (hash(x >> 1, y, sd) > dens * (1 - q) * (1 - q) * (0.4 + pn(x, 16, sd + 5)) * 0.5) continue; if (!joint(x, y)) continue; out.push([x, y, Math.floor(hash(x, y, sd + 2) * 3)]); }
  for (const [x, y, k] of out) { const P = k === 0 ? [[0, -1, Bn[0]], [1, -1, Bn[1]], [0, 0, Sl[0]]] : k === 1 ? [[-1, -1, Bn[0]], [0, -1, Bn[1]], [1, -1, Bn[0]], [0, 0, Sl[0]]] : [[0, -1, Bn[1]], [1, -1, Bn[0]], [0, 0, Sl[0]], [1, 0, Sl[1]]];
    for (const [dx, dy, c] of P) if (T.a(x + dx, y + dy)) T.px(x + dx, y + dy, c); } }
// a level tide line across a painted face: a thin salt-pale line at y with a slime-dark band under it (only over what is painted)
export function tideLine(T, x0, x1, y, o = {}) { const band = o.band ?? 5; for (let x = x0; x < x1; x++) { if (T.a(x, y)) T.px(x, y, o.salt ?? Bn[0]); for (let j = 1; j <= band; j++) { const c = T.get(x, y + j); if (c >>> 24) T.px(x, y + j, lit(c, -1)); } } }
// green the slime zone of a face between y0 and y1: each colour pushed toward the flesh/leaf greens by its value
export function greened(T, x0, x1, y0, y1, o = {}) { const G = [Lf[0], Lf[1], Sl[0], Sl[1], Lf[3], Sl[2], Sl[2], Sl[3]], lum = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255);
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; if (o.keep && o.keep(c)) continue; const q = (y - y0) / Math.max(1, y1 - y0), k = Math.round(lum(c) / 18 - (q > 0.6 ? 0.6 : 0) + (pn(x, 8, 31, y >> 2) - 0.5) * 0.8); T.px(x, y, G[cl(k, 0, G.length - 1)]); } }

// ---- stone: the fendered quay (big tide-greened blocks, dog-bone cramps across the joints, oak fenders bolted on every `fp`) ---------------------------------------------
export function quay(T, x0, y0, x1, y1, o = {}) { const ch = o.ch ?? 16, bw = o.bw ?? 38, sd = o.seed ?? 2, ref = o.ref ?? y1, R = o.R ?? St, b = o.b ?? 2.3, tide = o.tide ?? -1, fp = o.fp ?? 32, ox = o.ox ?? x0;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / ch), ry = ch - 1 - (d - row * ch), off = (row & 1) * (bw >> 1) + Math.floor(hash(row, 3, sd) * 7);
    for (let x = x0; x < x1; x++) { const s = x - ox + off + 1024, k = Math.floor(s / bw), lx = s - k * bw, hv = hash(k, row, sd); let t = b + (hv < 0.2 ? -0.6 : hv > 0.8 ? 0.5 : 0);
      if (ry === 0) t += 1; else if (ry === 1) t += 0.3; if (lx === bw - 1) t += 0.5; if (lx === 1) t -= 0.4;
      if (vnoise(s / 11, y / 8, sd + 4) > 0.78) t -= 0.6; if (hv > 0.9 && lx > 6 && lx < 14 && ry > 4 && ry < 9) t -= 1;
      let c = ry === ch - 1 || lx === 0 ? R[0] : at(R, t); if ((ry === ch - 1 || lx === 0) && hash(s >> 2, y, 5) > 0.7) c = R[1]; T.px(x, y, c); } }
  if (tide >= y0 && tide < y1) { greened(T, x0, x1, tide + 1, y1); for (let x = x0; x < x1; x++) T.px(x, tide, Bn[0]); barnacles(T, x0, x1, tide + 2, Math.min(y1, tide + 22), { seed: sd, dens: 0.42 }); weed(T, x0, x1, tide + 1, 7, { seed: sd + 3, dens: 0.4 }); }
  // dog-bone cramps across vertical joints, rust running from them
  if (o.cramps !== false) for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / ch), ry = ch - 1 - (d - row * ch); if (ry !== 2) continue; const off = (row & 1) * (bw >> 1) + Math.floor(hash(row, 3, sd) * 7);
    for (let x = x0; x < x1; x++) { const s = x - ox + off + 1024; if (s % bw !== 0) continue; if (hash(Math.floor(s / bw), row, sd + 8) > (o.cdens ?? 0.6)) continue; cramp(T, x, y + 1); } }
  if (fp) for (let fx = x0 + (o.f0 ?? 12); fx < x1 - 6; fx += fp) { if ((o.skip ?? []).some(([a, b]) => fx + 8 > a && fx < b)) continue; fender(T, fx, o.fTop ?? y0, y1, { tide, seed: fx }); } }
// one dog-bone cramp centred on a joint at (x, y): two round heads and a bar, a rust run under it
export function cramp(T, x, y) { for (const hx of [x - 6, x + 4]) { T.rect(hx, y - 1, 3, 3, Ir[1]); T.px(hx + 1, y - 1, Ir[3]); T.px(hx + 2, y, Ir[2]); } T.hline(x - 3, x + 3, y, Ir[2]); T.hline(x - 3, x + 3, y - 1, Ir[3]); T.vline(x - 5, y + 2, y + 5, Ru[1]); T.vline(x - 5, y + 6, y + 7, Ru[0]); T.vline(x + 5, y + 2, y + 4, Ru[1]); }
// a vertical oak fender timber bolted to a quay face: bleached and worn on its face where hulls rub, weed and barnacles under the tide
export function fender(T, x, y0, y1, o = {}) { const w = o.w ?? 8, tide = o.tide ?? -1; timber(T, x, y0, x + w, y1, { R: Wd, b: 1.6, seed: o.seed ?? 3, check: 0.82 });
  for (let y = y0 + 2; y < y1; y++) { if (vnoise(x / 3, y / 6, 11) > 0.66) { T.px(x + 3, y, Rb[2]); T.px(x + 4, y, Rb[2]); T.px(x + 5, y, Rb[3]); } }
  for (let y = y0 + 6; y < y1 - 4; y += 26) bolt(T, x + 3, y, { rust: true }); T.hline(x, x + w - 1, y0, Rb[3]);
  if (tide > y0 && tide < y1) { for (let y = tide; y < y1; y++) for (let i = 0; i < w; i++) { const c = T.get(x + i, y); if (c >>> 24) T.px(x + i, y, lit(c, -1)); } barnacles(T, x, x + w, tide + 1, Math.min(y1, tide + 16), { seed: x, dens: 0.6 }); weed(T, x, x + w, tide, 9, { seed: x + 1, dens: 0.7 }); } }

// an iron mooring ring on a plate set in a wall at (x, y), hanging down; a rust run under it
export function ring(T, x, y, r = 4) { T.rect(x - 2, y - 2, 5, 4, Ir[1]); T.hline(x - 2, x + 2, y - 2, Ir[3]); for (let a = 0; a < 24; a++) { const an = a / 24 * Math.PI * 2, px = x + Math.round(Math.cos(an) * r), py = y + r + Math.round(Math.sin(an) * r); T.px(px, py, an > Math.PI * 1.5 || an < Math.PI * 0.3 ? Ir[3] : Ir[2]); } T.vline(x - 1, y + 2 * r + 1, y + 2 * r + 6, Ru[1]); T.vline(x - 1, y + 2 * r + 7, y + 2 * r + 9, Ru[0]); }

// ---- piles ------------------------------------------------------------------------------------------------------------------------------------------------------------
// a round driven pile: bleached grey-brown above the tide (checks run up it), wet black under it with a barnacle band and a weed beard at the line; top cut, rounded or broken
export function pile(T, cx, yTop, yb, o = {}) { const w = o.w ?? 10, tide = o.tide ?? -1, sd = o.seed ?? 1, x0 = Math.round(cx - w / 2), top = o.top ?? 'round';
  const dh = (x) => { const u = (x - x0 + 0.5) / w - 0.5; return top === 'round' ? Math.round((1 - Math.sqrt(Math.max(0, 1 - 4 * u * u))) * 3) : top === 'broken' ? Math.round(hash(Math.floor((x - x0) / 2), 0, sd) * 6 * (0.4 + Math.abs(u))) : 0; };
  for (let x = x0; x < x0 + w; x++) { const y0 = yTop + dh(x), u = (x - x0 + 0.5) / w; for (let y = y0; y < yb; y++) { const wet = tide >= 0 && y > tide; let t = (u > 0.74 ? 1.1 : u > 0.46 ? 0.4 : u < 0.2 ? -1 : -0.3);
      let c; if (wet) c = at(Bk, 1.6 + t + (y > tide + 18 ? -0.5 : 0)); else { t += (o.b ?? 1.7); if (u > 0.25 && u < 0.7 && hash(x, Math.floor((y + x * 7) / 6), sd) > 0.86) t -= 1.2; c = at(o.R ?? Rb, t); }
      T.px(x, y, y === y0 ? (u > 0.5 ? Rb[3] : Rb[2]) : c); } }
  if (tide >= yTop && tide < yb) { for (let x = x0; x < x0 + w; x++) T.px(x, tide, Bn[0]); barnacles(T, x0, x0 + w, tide + 1, Math.min(yb, tide + 14), { seed: sd, dens: 0.6 }); weed(T, x0, x0 + w, tide + 1, o.weed ?? 10, { seed: sd + 2, dens: 0.75 }); }
  if (o.lash) { const ly = o.lash; for (let j = 0; j < 4; j++) for (let x = x0 - 1; x < x0 + w + 1; x++) T.px(x, ly + j, at(Rg, 2.2 + (((x + j) % 3) === 0 ? 1 : 0) - (j === 3 ? 1 : 0))); } }

// ---- water, silt, shingle ----------------------------------------------------------------------------------------------------------------------------------------------
// still water from yW down: a level skin line, three level depth bands, level glint dashes (moon tones near the moonX column), never a wave
export function water(T, x0, x1, yW, yb, o = {}) { const sd = o.seed ?? 3, mx = o.moonX ?? -999;
  for (let y = yW; y < yb; y++) { const q = (y - yW) / Math.max(1, yb - yW); for (let x = x0; x < x1; x++) { let c = q < 0.12 ? Wt[2] : q < 0.45 ? Wt[1] : Wt[1]; if (q > 0.12 && q < 0.45 && bayer(x, y) < (0.45 - q) * 1.4) c = Wt[2]; if (q >= 0.7 && bayer(x, y) < (q - 0.7) * 1.6) c = Wt[0]; T.px(x, y, c); } }
  for (let x = x0; x < x1; x++) T.px(x, yW, pn(x, 16, sd) > 0.5 ? Mi[1] : Wt[3]);
  for (let y = yW + 2; y < yb - 1; y += 2) { const q = (y - yW) / Math.max(1, yb - yW); for (let x = x0; x < x1; x++) { const near = Math.abs(((x - mx + 1536) % 512) - 256) > 256 - 22 - q * 10 ? 1 : 0, v = pn(x, 8, sd + y) * (1 - q * 0.5);
      if (near && v > 0.45 && hash(x >> 2, y, sd) > 0.35) T.px(x, y, q < 0.4 ? Mo[0] : Cd[4]); else if (v > 0.8 - (o.glint ?? 0)) T.px(x, y, q < 0.3 ? Cd[3] : Mi[1]); } } }
// reflect what stands above a water line into it (read from T at the mirrored row), as level broken dashes in water tones keyed to the source value
export function reflect(T, x0, x1, yW, depth, o = {}) { const sd = o.seed ?? 7, lum = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255), mask = o.mask, out = [];
  for (let y = yW + 1; y < yW + depth; y++) { const sy = 2 * yW - y, q = (y - yW) / depth; for (let x = x0; x < x1; x++) { const wob = Math.round((pn(x, 16, sd + y) - 0.5) * (1 + q * 3)), sx = x + wob; if (mask && !mask(sx, sy)) continue; const c = T.get(sx, sy); if (!(c >>> 24)) continue;
      if (pn(x, 8, sd + 3 + y * 7) < 0.18 + q * 0.4) continue; const L = lum(c), warm = (c & 255) > ((c >> 16) & 255) + 30 && L > 60; out.push([x, y, warm ? (q < 0.5 ? Wd[2] : Wd[1]) : L > 120 ? Mi[2] : L > 70 ? Mi[1] : L > 40 ? Wt[2] : Wt[0]]); } }
  for (const [x, y, c] of out) T.px(x, y, c); }
// black silt: level strata under a wet sheen line, shell clusters, an eel hole or two; amp = the bank's undulation (periodic for strips)
export function silt(T, x0, x1, yTop, yb, o = {}) { const sd = o.seed ?? 5, amp = o.amp ?? 3;
  for (let x = x0; x < x1; x++) { const top = yTop + Math.round((pn(x, 32, sd) - 0.5) * 2 * amp + (pn(x, 8, sd + 1) - 0.5) * 1.5);
    for (let y = top; y < yb; y++) { const d = y - top, st = Math.floor((y + Math.round(pn(x, 64, sd + 2) * 3)) / 5) % 4; let c = d === 0 ? (o.wet !== false ? Cd[2] : Dt[2]) : d === 1 ? Dt[2] : at(st === 1 ? Dt : Ea, st === 1 ? 1.4 : st === 3 ? 1.6 : 1.1);
      if (d > 2 && y > yb - 4) c = Ea[0]; T.px(x, y, c); }
    if (hash(x >> 1, 1, sd) > 0.93) { const y = top + 3 + Math.floor(hash(x, 2, sd) * Math.max(1, yb - top - 6)); T.px(x, y, Bn[1]); T.px(x + 1, y, Bn[0]); T.px(x, y + 1, Bn[0]); T.px(x + 1, y + 1, Dt[1]); }
    else if (hash(x >> 1, 3, sd) > 0.97) { const y = top + 4 + Math.floor(hash(x, 4, sd) * Math.max(1, yb - top - 8)); T.rect(x, y, 2, 2, Ea[0]); } } }
// shingle: rounded stones of several sizes, wet lit tops, packed in a level bank
export function shingle(T, x0, x1, yTop, yb, o = {}) { const sd = o.seed ?? 8; for (let y = yTop; y < yb; y++) for (let x = x0; x < x1; x++) T.px(x, y, Ea[1]);
  for (let y = yTop - 1; y < yb + 2; y += 3) for (let x = x0; x < x1; x += 4) { const r = 1.5 + hash(x, y, sd) * 2.5, cx = x + hash(x, y, sd + 1) * 4, cy = y + hash(x, y, sd + 2) * 2, R = hash(x, y, sd + 3) > 0.55 ? St : hash(x, y, sd + 4) > 0.5 ? Ea : Mb, b = R === Ea ? 3 : 2;
    for (let yy = Math.floor(cy - r); yy <= cy + r; yy++) for (let xx = Math.floor(cx - r * 1.3); xx <= cx + r * 1.3; xx++) { if (yy < yTop || yy >= yb) continue; const u = (xx + 0.5 - cx) / (r * 1.3), v = (yy + 0.5 - cy) / r; if (u * u + v * v > 1) continue; T.px(xx, yy, at(R, b + (v < -0.5 ? 1.4 : u > 0.4 ? 0.6 : v > 0.5 ? -1 : 0))); } } }

// ---- openings -----------------------------------------------------------------------------------------------------------------------------------------------------------
// a dark opening (an empty room behind): deep tones, darker at the top under the head, a dim floor line
export function opening(T, x0, y0, x1, y1, o = {}) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = (y - y0) / (y1 - y0); T.px(x, y, at(Dp, (q < 0.15 ? 0 : q > 0.86 ? 1.4 : 0.9) + (x < x0 + 3 ? -0.5 : 0))); } if (o.floor !== false) T.hline(x0, x1 - 1, y1 - 1, Dp[2]); }
// a doorway FRAME round a dark opening exactly w x h inside: tarred oak posts, a lintel beam (a salvaged spar for 'spar'), knee brackets in its corners; stoop steps outside
export function doorway(T, cx, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, J = o.j ?? 6, LH = o.lh ?? 8, x0 = Math.round(cx - w / 2), x1 = x0 + w, top = yb - h, kind = o.kind ?? 'post', R = kind === 'oak' ? Wd : Bk, b = kind === 'oak' ? 1.8 : 1.7;
  T.doors.push({ cx, yb, w, h, kind, x0, x1, y0: top }); opening(T, x0, top, x1, yb, o);
  timber(T, x0 - J, top, x0, yb, { R, b, seed: 5 }); timber(T, x1, top, x1 + J, yb, { R, b, seed: 6 });
  if (kind === 'spar') { spar(T, x0 - J - 6, top - 3, x1 + J + 6, top - 3, LH, LH, { R: Rb, b: 1.6 }); for (const [kx, d] of [[x0, 1], [x1 - 1, -1]]) for (let j = 0; j < 7; j++) for (let i = 0; i <= 6 - j; i++) T.px(kx + d * i, top + j, at(Wd, 1.8 + (j === 0 ? 1 : 0))); }
  else { timber(T, x0 - J - 4, top - LH, x1 + J + 4, top, { R, b: b + 0.3, seed: 7, end: true }); for (const [kx, d] of [[x0, 1], [x1 - 1, -1]]) for (let j = 0; j < 5; j++) for (let i = 0; i <= 4 - j; i++) T.px(kx + d * i, top + j, at(R, b + (j === 0 ? 0.6 : 0))); }
  if (o.strap !== false) { bolt(T, x0 - J + 2, top - LH + 3); bolt(T, x1 + J - 4, top - LH + 3); }
  if (o.stoop) for (let k = 0; k < o.stoop; k++) for (const side of [-1, 1]) { const sx = side < 0 ? x0 - J - 10 - k * 6 : x1 + J + k * 6; timber(T, sx, yb - (o.stoop - k) * 5, sx + 10, yb - (o.stoop - k - 1) * 5, { R: Wd, b: 2 }); }
  return { x0, x1, top }; }
// a loading door (loophole) of a warehouse storey: frame round a dark opening, a sill beam proud of the wall; the doors are not drawn (they stand open inward)
export function loophole(T, cx, yb, o = {}) { const w = o.w ?? 38, h = o.h ?? 64; const r = doorway(T, cx, yb - (o.sill ?? 6), { w, h, j: 5, lh: 7, kind: o.kind ?? 'post', floor: false }); timber(T, r.x0 - 8, yb - (o.sill ?? 6), r.x1 + 8, yb - (o.sill ?? 6) + 5, { R: Wd, b: 2.2, end: true }); return r; }
// a small window: a frame round a dark pane (or a dim lantern-lit one), a glazing bar or two, an open plank shutter hung beside it
export function window(T, cx, y0, w = 24, h = 34, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, y1 = y0 + h;
  for (let y = y0 - 3; y < y1 + 4; y++) for (let x = x0 - 3; x < x1 + 3; x++) { const fr = y < y0 || y >= y1 || x < x0 || x >= x1; if (!fr) continue; T.px(x, y, at(o.fR ?? Wd, (y < y0 ? 2.3 : y >= y1 ? (y === y1 + 3 ? 1 : 2.6) : x >= x1 ? 2.4 : 1.2) + (y === y0 - 3 ? 1 : 0))); }
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = (y - y0) / h; T.px(x, y, o.lit ? at(Wd, 3.2 - q * 1.4 - (o.dim ?? 0)) : at(Dp, q < 0.2 ? 0.4 : 1.1)); }
  const mx = x0 + (w >> 1); T.vline(mx, y0, y1 - 1, at(Wd, 1)); if (h > 26) T.hline(x0, x1 - 1, y0 + Math.round(h * 0.45), at(Wd, 1)); if (!o.lit) { T.px(x1 - 2, y0 + 2, Cd[2]); T.px(x1 - 3, y0 + 2, Cd[2]); }
  if (o.shutter) { const sx = o.shutter > 0 ? x1 + 3 : x0 - 3 - Math.round(w / 2); boards(T, sx, y0 - 1, sx + Math.round(w / 2), y1 + 1, { bw: 4, seed: cx, b: o.sb ?? 1.4, R: o.sR ?? Bk }); T.hline(sx, sx + Math.round(w / 2) - 1, y0 + 4, Ir[2]); T.hline(sx, sx + Math.round(w / 2) - 1, y1 - 5, Ir[2]); } }

// ---- roofs and eaves (flat: an eave band, a flat gable end) ---------------------------------------------------------------------------------------------------------------
export function eave(T, x0, x1, y, h = 5, o = {}) { for (let yy = y; yy < y + h; yy++) for (let x = x0; x < x1; x++) T.px(x, yy, yy === y ? (o.top ?? Cd[2]) : yy === y + h - 1 ? Bk[0] : at(o.R ?? Bk, 1.6 + (x >= x1 - 2 ? 0.8 : 0) + (((x - x0) % 24) === 0 ? -1 : 0))); }
// a flat gable end from yb up by `rise` over x0..x1: boarded (or strakes), bargeboards along both slopes, a finial post at the apex
export function gable(T, x0, x1, yb, rise, o = {}) { const xc = (x0 + x1) / 2, hw = (x1 - x0) / 2, inside = (x, y) => y < yb && y >= yb - rise * (1 - Math.abs(x + 0.5 - xc) / hw);
  const tmp = new Cv(T.w, T.h, T.wrap); if (o.fill === 'strakes') strakes(tmp, x0, yb - rise, x1, yb, { seed: o.seed ?? 3, sh: o.sh ?? 7, b: 1.4 }); else boards(tmp, x0, yb - rise, x1, yb, { seed: o.seed ?? 3, bw: o.bw ?? 7, b: 1.3 });
  for (let y = yb - rise; y < yb; y++) for (let x = Math.floor(x0); x < x1; x++) if (inside(x, y)) T.px(x, y, tmp.get(x, y));
  const bb = o.bb ?? 3; for (let x = Math.floor(x0) - 2; x < x1 + 2; x++) { const yt = yb - rise * (1 - Math.abs(x + 0.5 - xc) / hw); for (let j = 0; j < bb; j++) T.px(x, Math.floor(yt) + j - 1, at(Bk, j === 0 ? (x > xc ? 3 : 2.4) : j === bb - 1 ? 0.6 : 1.8)); if (x >= xc) T.px(x, Math.floor(yt) - 1, Cd[3]); }
  if (o.finial !== false) { timber(T, Math.round(xc) - 2, yb - rise - 8, Math.round(xc) + 2, yb - rise + 2, { R: Bk, b: 1.8 }); } }
// a hoist beam out of a gable or wall at y (dir -1 left / +1 right), a block at its end, a rope to a hook that hangs no lower than hookY
export function hoist(T, x, y, len, dir, hookY, o = {}) { const xe = x + dir * len; timber(T, Math.min(x, xe), y, Math.max(x, xe) + 1, y + 7, { R: o.R ?? Wd, b: 1.8, end: dir > 0 }); brace(T, x, y + 24, x + dir * Math.round(len * 0.5), y + 6, 4, { R: Wd, b: 1.6 });
  const bx = xe - dir * 5; block(T, bx, y + 7, 7); if (o.rope !== false) { for (let yy = y + 17; yy < hookY; yy++) T.px(bx - 1, yy, at(Rg, 2.4 + ((yy >> 1) & 1) * 0.6)); for (let yy = y + 17; yy < hookY - 10 + (o.slack ?? 0); yy++) T.px(bx + 2, yy, at(Rg, 2 + ((yy >> 1) & 1) * 0.5)); hook(T, bx - 1, hookY); } }

// ---- nets, floats, cargo -------------------------------------------------------------------------------------------------------------------------------------------------
// a net hung from a head-rope between (xa, ya) and (xb, ya) sagging `sag`, falling `drop` to a curved hem; meshes are knot lattices in three tones with folds; cork floats
export function net(T, xa, ya, xb, drop, o = {}) { const sag = o.sag ?? 4, m = o.m ?? 6, sd = o.seed ?? 9, w = xb - xa, R = o.R ?? Rg, b = o.b ?? 2.2, fw = o.fw ?? 11;
  for (let x = Math.floor(xa); x <= xb; x++) { const t = (x - xa) / w, yt = Math.round(ya + 4 * sag * t * (1 - t)), ph = (x - xa) / fw, fold = Math.sin(ph * Math.PI * 2 + sd), hem = Math.round(drop * (0.78 + 0.22 * Math.sin(t * Math.PI)) + fold * 2);
    const gath = Math.round(fold * 2), tone = fold > 0.45 ? 0.6 : fold < -0.45 ? -1 : 0;
    for (let y = yt + 1; y < yt + hem; y++) { const sx = x + gath, a1 = ((sx + y) % m + m) % m, a2 = ((sx - y) % m + m) % m; if (a1 !== 0 && a2 !== 0) { if (fold < -0.75 && ((x + y) & 1) === 0 && y > yt + 3) T.px(x, y, at(R, b - 1.6)); continue; }
      T.px(x, y, a1 === 0 && a2 === 0 ? at(R, b + 0.8 + tone) : at(R, b - 0.4 + tone)); }
    T.px(x, yt, at(Rg, 3 - (x & 1) * 0.6)); T.px(x, yt + hem, at(R, b - 0.6 + tone)); }
  if (o.floats !== false) for (let x = Math.floor(xa) + 4; x < xb - 2; x += o.fp ?? 9) { const t = (x - xa) / w, yt = Math.round(ya + 4 * sag * t * (1 - t)); T.rect(x - 1, yt - 1, 4, 3, Wd[2]); T.hline(x, x + 1, yt - 1, Wd[4]); T.px(x + 2, yt, Wd[3]); T.hline(x - 1, x + 2, yt + 1, Wd[1]); } }
// a net hung to dry over a rail at (x, y): a gathered bunch `w` wide at its foot falling `len`, meshes as long diamonds that close up where it is gathered, cork floats on the fold
export function drape(T, x, y, w, len, o = {}) { const R = o.R ?? Rg, b = o.b ?? 2, sd = o.seed ?? 3;
  for (let j = 0; j < len; j++) { const q = j / len, hw = 2 + (w / 2 - 2) * Math.pow(q, 0.6), hem = len - Math.round(3 * Math.abs(Math.sin(sd + j))), m = Math.max(3, Math.round(3 + q * 5));
    for (let i = -Math.ceil(hw); i <= hw; i++) { const xx = x + i, yy = y + j; if (j > hem) continue; const u = (i + hw) / (2 * hw), ph = Math.round(u * w * 0.5 + sd), a1 = ((ph * 2 + j) % (m * 2) + m * 2) % (m * 2), a2 = ((ph * 2 - j) % (m * 2) + m * 2) % (m * 2);
      const edge = Math.abs(i) >= hw - 0.5; if (!(a1 < 2 || a2 < 2 || edge)) continue; T.px(xx, yy, at(R, b + (u > 0.7 ? 0.6 : u < 0.25 ? -0.8 : 0) + (a1 < 2 && a2 < 2 ? 0.8 : 0) - (edge ? 0.4 : 0))); } }
  for (let i = 0; i < 3; i++) { const fy = y + Math.round(len * (0.35 + i * 0.22)), fx = x + Math.round((i - 1) * w * 0.25 * (0.4 + i * 0.2)); T.rect(fx - 1, fy, 3, 2, Wd[2]); T.px(fx + 1, fy, Wd[3]); } }
// a herring barrel standing (a level head, hoops, a salt-crust ring)
export function barrel(T, cx, yb, h = 34, w = 24, o = {}) { for (let y = yb - h; y < yb; y++) { const q = (y - (yb - h)) / h, bw = w / 2 - 1 + Math.sin(q * Math.PI) * 1.5; for (let x = Math.round(cx - bw); x < Math.round(cx + bw); x++) { const u = (x - cx) / bw; T.px(x, y, at(o.R ?? Wd, (o.b ?? 1.6) + (u > 0.4 ? 0.9 : u < -0.55 ? -0.6 : 0.1) + (((x - Math.round(cx - bw)) % 5) === 0 ? -0.5 : 0))); } }
  for (const hy of [yb - h + 4, yb - h + 11, yb - 11, yb - 4]) for (let x = Math.round(cx - w / 2 - 1); x < Math.round(cx + w / 2 + 1); x++) if (T.a(x, hy)) T.px(x, hy, at(Ir, (x - cx) > w * 0.2 ? 3 : 1.6)); T.hline(Math.round(cx - w / 2 + 2), Math.round(cx + w / 2 - 2), yb - h, o.salt ? Bn[2] : Wd[3]); if (o.salt) T.hline(Math.round(cx - w / 2 + 1), Math.round(cx + w / 2 - 2), yb - h + 1, Bn[1]); }
// a sacking bale bound with rope: soft rounded block, three tones, two cords
export function bale(T, x0, yb, w = 30, h = 22, o = {}) { for (let y = yb - h; y < yb; y++) for (let x = x0; x < x0 + w; x++) { const u = (x - x0) / (w - 1), v = (y - (yb - h)) / (h - 1); if ((u < 0.06 || u > 0.94) && (v < 0.1 || v > 0.92)) continue; T.px(x, y, at(o.R ?? Rb, (o.b ?? 1.6) + (v < 0.12 ? 1 : u > 0.82 ? 0.7 : u < 0.12 ? -0.7 : 0) + (vnoise(x / 4, y / 3, x0) > 0.7 ? -0.5 : 0))); }
  for (const cx of [x0 + Math.round(w * 0.3), x0 + Math.round(w * 0.7)]) for (let y = yb - h; y < yb; y++) { T.px(cx, y, at(Rg, 2.5 + ((y >> 1) & 1) * 0.6)); T.px(cx + 1, y, Rg[1]); } }
// a ship's lantern hung from a hook: iron frame, a dim warm pane, a flame point at its core (no baked glow)
export function lantern(T, x, y, o = {}) { T.rect(x - 1, y, 3, 2, Ir[3]); T.rect(x - 3, y + 2, 7, 2, Ir[2]); T.rect(x - 3, y + 4, 7, 9, Ir[1]); T.rect(x - 2, y + 5, 5, 7, o.lit === false ? Dp[1] : Wd[3]); if (o.lit !== false) { T.rect(x - 1, y + 7, 3, 4, Fl[2]); T.px(x, y + 8, Fl[3]); T.flames.push([x, y + 9]); } T.vline(x, y + 5, y + 11, Ir[2]); T.rect(x - 3, y + 13, 7, 2, Ir[2]); T.hline(x - 2, x + 2, y + 15, Ir[1]); }

// ---- an object: paint on a canvas, add the wet sheen, crop to its bounds, outline in night-water ink, pad to at least 100 x 100 (the foot stays bottom centre) -----------
export function mk(W, H, fn, o = {}) { const T = new Cv(W, H); fn(T, W, H); if (o.sheen !== false) sheen(T, 0, 0, W, H); const b = T.bounds(), c = T.crop(b.x - 1, b.y - 1, b.w + 2, b.h + 2); outline(c, OL);
  let f = T.flames.map(([x, y]) => [x - b.x + 1, y - b.y + 1]), out = c; const mw = Math.max(c.w, o.minW ?? 100), mh = Math.max(c.h, o.minH ?? 100);
  if (mw > c.w || mh > c.h) { out = new Img(mw, mh); const ox = (mw - c.w) >> 1, oy = mh - c.h; out.blit(c, ox, oy); f = f.map(([x, y]) => [x + ox, y + oy]); }
  return f.length ? { img: out, flames: f } : out; }

// ---- THE GREAT WHEEL: one design wherever it is drawn (wb_sluice_wheel, par_sluice_house, par_sil_wheel_rim) ----------------------------------------------------------
// a lifting wheel: twelve tarred oak spokes from a hooped nave with its ratchet ring, twelve felloes under a grooved iron tyre; the endless hauling chain lies in
// the groove over the top and hangs from both sides; the chain drum on the axle behind winds the gate chains. Proportions are fractions of the tyre's radius R.
export const GW = { n: 12, hub: 0.15, rat: 0.22, drum: 0.3, fel: 0.105, ty: 0.045, sw0: 0.07, sw1: 0.045, teeth: 24 };
export const gwAng = (i) => (i + 0.25) / GW.n * Math.PI * 2;
export const gwR = (R) => { const ty = Math.max(4, Math.round(R * GW.ty)), fe = Math.round(R * GW.fel); return { ty, fe, rIn: R - ty - fe, hub: Math.round(R * GW.hub), rat: Math.round(R * GW.rat), drum: Math.round(R * GW.drum) }; };
// the drum behind the wheel (seen end on): a tarred barrel under an iron flange with dark bolts; returns the x where the gate chains leave it (its left side)
export function gwDrum(T, cx, cy, R, o = {}) { const { drum: r } = gwR(R), clipY = o.clipY ?? 1e9;
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r || cy + y >= clipY) continue; const u = (x - y) / r; T.px(cx + x, cy + y, d > r - 3 ? at(Ir, 1 + (u > 0.9 && d > r - 1 ? 1 : 0)) : at(Bk, 1 + (u > 0.6 ? 0.6 : u < -0.6 ? -0.6 : 0) + ((Math.round(d) % 7) === 0 ? -0.6 : 0))); }
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, x = Math.round(cx + Math.cos(a) * (r - 1.5)), y = Math.round(cy + Math.sin(a) * (r - 1.5)); if (y < clipY) { T.px(x, y, Ir[2]); T.px(x - 1, y, Ir[0]); } }
  return cx - r + 3; }
// the wheel in front of it: spokes, felloes, the grooved tyre with the chain in its upper half and the moon on its rim (its only light), the nave, the ratchet, the pawl
export function gwWheel(T, cx, cy, R, o = {}) { const { ty, fe, rIn, hub, rat } = gwR(R), clipY = o.clipY ?? 1e9, P = (x, y, c) => { if (y < clipY) T.px(x, y, c); }, sh = o.shift ?? 0, A = (Rm, t) => at(Rm, t + sh);
  for (let i = 0; i < GW.n; i++) { const a = gwAng(i), ca = Math.cos(a), sa = Math.sin(a), sg = (-sa - ca) > 0 ? 1 : -1, w0 = Math.max(4, R * GW.sw0), w1 = Math.max(3, R * GW.sw1);
    for (let r = rat - 2; r < rIn + 2; r += 0.5) { const w = w0 + (w1 - w0) * (r - rat) / (rIn - rat); for (let k = -w / 2; k <= w / 2; k += 0.5) { const e = sg * k / (w / 2); P(cx + ca * r - sa * k, cy + sa * r + ca * k, e > 0.55 ? A(Wd, 2) : e < -0.55 ? Bk[0] : A(Wd, 1)); } } }
  for (let y = Math.floor(cy - R - 1); y <= cy + R + 1; y++) for (let x = Math.floor(cx - R - 1); x <= cx + R + 1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > R || d < rIn) continue;
    const ang = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), u = Math.cos(ang) - Math.sin(ang), sf = (((ang + Math.PI) / (Math.PI * 2)) * 12) % 1; let c;
    if (d >= R - ty) { const j = R - d; if (j < 1) c = u > 1.15 ? Ir[5] : u > 0.55 ? Ir[4] : u > 0.1 ? Ir[2] : Ir[1]; else if (j < 2) c = u > 0.8 ? Ir[2] : Ir[1]; else if (j < ty - 1.2) { if (o.chain !== false && y + 0.5 < cy + 1) { const lk = Math.floor(((ang + Math.PI) * (R - 3)) / 3); c = (lk & 1) ? Ir[2] : Ir[1]; if (j > ty - 2 && !(lk & 1)) c = Dp[0]; } else c = Dp[0]; } else c = Ir[1]; }
    else { let t = 1.1 + (d < rIn + 1.5 ? (u < -0.5 ? 0.9 : -0.7) : 0) + (d > R - ty - 1.5 ? -0.8 : 0); if (K_vn(x / 7, y / 7) > 0.78) t -= 0.5; c = (sf < 0.012 || sf > 0.988) ? Bk[0] : A(Wd, Math.min(2, t)); }
    P(x, y, c); }
  for (let s = 0; s < 12; s++) for (const f of [0.1, 0.9]) { const a = (s + f) / 12 * Math.PI * 2 - Math.PI, r = R - ty - fe / 2, x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r); P(x, y, Ir[2]); P(x + 1, y, Ir[1]); P(x, y + 1, Ir[0]); }
  for (let y = -rat; y <= rat; y++) for (let x = -rat; x <= rat; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > rat) continue; const ang = Math.atan2(y + 0.5, x + 0.5), u = (x - y) / rat; let c = null;
    if (d > hub) { const f = (((ang + Math.PI) / (Math.PI * 2)) * GW.teeth) % 1; if (d <= hub + 1 + (rat - hub - 1) * f) c = f > 0.8 ? Ir[2] : Ir[1]; }
    else if (d > hub - 2 || (d > hub * 0.55 && d < hub * 0.55 + 1.5)) c = u > 0.5 ? Ir[2] : Ir[1]; else if (Math.abs(x + 0.5) < hub * 0.28 && Math.abs(y + 0.5) < hub * 0.28) c = u > 0.2 ? Ir[2] : Ir[1]; else c = A(Bk, 1.4 + (u > 0.4 ? 0.6 : u < -0.4 ? -0.6 : 0));
    if (c) P(cx + x, cy + y, c); }
  if (o.pawl !== false) { const px = Math.round(cx + rat * 1.4), py = Math.round(cy - rat * 1.2), ta = -Math.PI * 0.2, tx = cx + Math.cos(ta) * (rat - 1), tyy = cy + Math.sin(ta) * (rat - 1), n = Math.ceil(Math.hypot(tx - px, tyy - py));
    for (let i = 0; i <= n; i++) { const x = Math.round(px + (tx - px) * i / n), y = Math.round(py + (tyy - py) * i / n); P(x, y - 1, Ir[2]); P(x, y, Ir[2]); P(x + 1, y, Ir[1]); P(x, y + 1, Ir[0]); }
    for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) P(px + x, py + y, Math.abs(x) + Math.abs(y) < 2 ? Ir[2] : Ir[1]); P(px, py, Ir[0]); } }
const K_vn = (x, y) => vnoise(x, y, 3);

// a slumped silt mound: rising from the water line at both ends to `h` at o.peak (a fraction across), black-brown under a wet crest that takes the moon in long
// glints, shell clusters strewn near the crest; returns the crest line (top y per x from x0)
export function siltMound(T, x0, x1, yW, h, o = {}) { const sd = o.seed ?? 5, pk = o.peak ?? 0.5, tops = [];
  for (let x = x0; x < x1; x++) { const q = (x - x0) / (x1 - x0), p = Math.pow(Math.sin((q < pk ? q / pk : (1 - q) / (1 - pk)) * Math.PI / 2), 0.8), top = yW - Math.round(h * p * (0.9 + 0.1 * pn(x, 32, sd))); tops.push(top);
    for (let y = top; y < yW + 2; y++) { const d = y - top; T.px(x, y, d === 0 ? (p > 0.6 && pn(x, 16, sd + 2) > 0.5 ? Cd[3] : Cd[2]) : d === 1 ? Dt[2] : d < 5 ? Dt[1] : y > yW - 3 ? Ea[0] : vnoise(x / 30, y / 10, sd) > 0.7 ? Ea[1] : Dt[0]); } }
  for (let x = x0 + 4; x < x1 - 6; x += 7) { if (hash(x, 1, sd) > 0.45) continue; const top = tops[x - x0], y = top + 2 + Math.floor(hash(x, 2, sd) * 6); if (y > yW - 4) continue; const k = hash(x, 3, sd);
    T.px(x, y, Bn[1]); T.px(x + 1, y, Bn[0]); T.px(x, y + 1, Bn[0]); if (k > 0.4) { T.px(x + 2, y + 1, Bn[1]); T.px(x + 1, y - 1, Bn[2]); } if (k > 0.75) { T.px(x - 1, y + 1, Bn[0]); T.px(x + 3, y + 1, Sl[0]); } }
  return tops; }

