// The Menagerie's showpiece kit (the LARGE builder's helpers for its lg_ and ex_ pieces; the other builders keep their own kits).
// The look (docs/briefs/art-menagerie.md): the Dark Lord's beast-house, once a show. Rough-tooled GRITSTONE (a warm plum-brown sandstone:
// plum in its shadows, lampstone-brown on its lit faces), heavy round IRON bars and chains rusting where water stands, oak TIMBER worn by
// hands and gnawed by teeth, STRAW everywhere, faded show paint (big-top RED and OCHRE, dull gilt), leather tack. Everything is CLAWED,
// GNAWED, CHAINED and STRAWED. Lamplight and a high window's moon from the UPPER RIGHT: tops +2, east faces +1, west faces and feet -1,
// hard bands, contact shadows under every overhang and where one material meets another. Outline ink ENV.hall[0], selective.
// Ramps (dark to light, luma in the comments). A body sits mid-ramp; the top steps only on lit arrises, crowns and fresh cuts.
import { Img, Shape, render, outline, idx, hash, cylTone, chainV, chainS, E, Z, HP, lerp, clamp, up, dn } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, chainV, chainS, E, Z, HP, lerp, clamp };

export const GS = [E.hall[0], E.hall[1], E.hall[2], E.hall[3], E.lampstone[3], E.lampstone[4], E.lampstone[5], E.lampstone[6]]; // gritstone 14 24 37 54 68 97 129 164
export const WD = E.wood;                                                                    // oak 16 29 47 69 100 139
export const I = E.iron;                                                                     // iron 11 25 42 69 107 161
export const RU = Z.rust;                                                                    // rust 29 56 89 124 165
export const ST = [Z.ragB[0], Z.ragB[1], Z.ragB[2], Z.ragB[3], Z.gambeson[2], Z.gambeson[3]]; // straw and hemp 27 49 77 109 131 176
export const RP = [E.hall[0], E.carpet[0], E.carpet[1], E.carpet[2], E.carpet[3]];            // show red, faded 14 18 32 51 72
export const OC = [Z.ragB[0], E.gold[0], E.gold[1], E.gold[2], E.gold[3]];                   // ochre and dull gilt 27 38 75 121 (169 a glint)
export const LT = [HP.leather[0], HP.leather[1], HP.leather[2], HP.leather[3], HP.leather[4], HP.glove[3]]; // leather tack 12 24 35 52 83 120
export const BZ = E.bronze;                                                                  // the bell 15 30 49 76 108 144 191
export const DG = Z.dirt;                                                                    // dung and grime 16 31 48 72 103
export const WS = [E.hall[2], E.limeH[0], E.limeH[1], E.limeH[2]];                           // whitewash 37 62 106 153
export const SD = [Z.fleshC[0], Z.fleshC[1], Z.gambeson[1], Z.fleshC[2], Z.gambeson[2]];      // ring sand 27 55 84 89 131
export const DP = E.deep, WT = E.water, FL = E.flame, GL = E.glassG, BL = E.glass, VG = E.verdigris, HL = E.hall, LS = E.lampstone, CP = E.carpetPool;
export const OL = E.hall[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));

// step a colour along its ramp (this kit's ramps first, then any master ramp)
const LOOK = new Map(); for (const R of [GS, WD, I, RU, ST, RP, OC, LT, BZ, DG, WS, SD, DP]) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export const step = (c, d) => { if (!d) return c; const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : d > 0 ? up(c, d) : dn(c, -d); };

// ---------------------------------------------------------------- items
// a piece: fn(img) paints (keep 1 px free round it for the outline; the foot is the last opaque row) and may return flame points
export function mk(w, h, fn, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (o.after) o.after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const lg = (k, title, at, paint, extra = {}) => ({ k, title, at, layer: 'back', ...extra, paint });

// ---------------------------------------------------------------- pixels
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const on = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const clr = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, 0); };
// shift what is painted in a rect (a contact shadow, a worn band) by d ramp steps; test(x, y) may veto
export function shade(img, x, y, w, h, d = -1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; img.px(X, Y, step(img.get(X, Y), d)); } }
export const dk = (img, x, y, d = -1) => { if (img.a(x, y)) img.px(x, y, step(img.get(x, y), d)); };
// a lit block: top +hi, east +rt, foot -lo, west -lf
export function box(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1 && w > 1) t += o.rt ?? 1; if (j === h - 1 && h > 1) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= o.lf ?? 1; img.px(x + i, y + j, idx(R, t)); } }
// a polyline (one colour, w px pen)
export function line(img, x0, y0, x1, y1, c, w = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, typeof c === 'function' ? c(x + i, y + j, s / n) : c); } }
export const poly = (img, pts, c, w = 1) => { for (let i = 0; i + 1 < pts.length; i++) line(img, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], c, w); };
// rasterise a design at an angle: for every pixel of the box, fn(u, v) in the design's own frame (u along `ang` from (ox, oy), v across, down
// when ang = 0) returns a colour or 0. Nothing is rotated as a bitmap: the design is evaluated at each pixel.
export function atAngle(img, ox, oy, ang, x0, y0, x1, y1, fn) { const c = Math.cos(ang), s = Math.sin(ang);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const dx = x + 0.5 - ox, dy = y + 0.5 - oy, u = dx * c + dy * s, v = -dx * s + dy * c, col = fn(u, v, x, y); if (col) img.px(x, y, col); } }

// ---------------------------------------------------------------- timber
// grain of a member: along a, across c (lane), T lanes; returns a tone offset (streaks 7..16 long, a few lit; never single pixels)
export function grain(a, c, T, seed) { if (c <= 0 || c >= T - 1) return 0; const L = 7 + Math.floor(H(c, seed, 8) * 10), seg = Math.floor((a + H(c, seed, 7) * 31) / L), g = H(seg, c, seed); return g < 0.2 ? -1 : g > 0.94 ? 1 : 0; }
// a squared timber, axis-aligned. Vertical (h > w, or o.v): east column lit, west in shade, grain down it; horizontal: top arris lit, foot dark.
// o.checks = number of drying splits, o.knots, o.wear = [[a0, a1]] spans along it rubbed pale by hands, o.end: shade the cut end
export function timber(img, x, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, seed = o.seed ?? 1, vert = o.v ?? (h > w), L = vert ? h : w, T = vert ? w : h;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = vert ? j : i, c = vert ? i : j; let t = b;
    if (vert) { if (i === w - 1) t += 1; else if (i === 0) t -= 1; if (j === 0 && o.top !== false) t += 1; }
    else { if (j === 0) t += o.hi ?? 1; else if (j === h - 1) t -= 1; if (i === w - 1 && o.rt !== false) t += 0; }
    t += grain(a, c, T, seed);
    if (o.wear) for (const [a0, a1] of o.wear) if (a >= a0 && a < a1 && c > 0 && c < T - 1) t = Math.max(t, b + 1);
    img.px(x + i, y + j, idx(R, t)); }
  const nC = o.checks ?? Math.floor(L / 34);
  for (let k = 0; k < nC; k++) { const c = 1 + Math.floor(H(k, seed, 11) * Math.max(1, T - 2)), a0 = 2 + Math.floor(H(k, seed, 12) * L * 0.65), len = 5 + Math.floor(H(k, seed, 13) * Math.min(18, L * 0.35)), jog = Math.floor(len * (0.4 + H(k, seed, 14) * 0.3));
    for (let s = 0; s < len && a0 + s < L - 1; s++) { const cc = c + (s >= jog && c < T - 2 && H(k, seed, 15) > 0.5 ? 1 : 0), [px, py] = vert ? [x + cc, y + a0 + s] : [x + a0 + s, y + cc];
      img.px(px, py, idx(R, b - 2)); if (vert) { if (cc - 1 > 0) on(img, px - 1, py, idx(R, b + 1)); } else if (cc + 1 < T - 1) on(img, px, py + 1, idx(R, b)); } }
  const nK = o.knots ?? (L > 40 ? 1 : 0);
  for (let k = 0; k < nK; k++) { const a = 6 + Math.floor(H(k, seed, 21) * (L - 12)), c = Math.max(1, Math.min(T - 3, 1 + Math.floor(H(k, seed, 22) * (T - 3)))), [px, py] = vert ? [x + c, y + a] : [x + a, y + c];
    if (vert) { img.px(px, py, idx(R, b - 2)); img.px(px, py + 1, idx(R, b - 2)); img.px(px + 1, py, idx(R, b - 1)); img.px(px + 1, py + 1, idx(R, b - 1)); on(img, px, py - 1, idx(R, b - 1)); on(img, px, py + 2, idx(R, b + 1)); }
    else { img.px(px, py, idx(R, b - 2)); img.px(px + 1, py, idx(R, b - 2)); img.px(px, py + 1, idx(R, b - 1)); img.px(px + 1, py + 1, idx(R, b - 1)); on(img, px - 1, py, idx(R, b - 1)); on(img, px + 2, py, idx(R, b + 1)); } }
  if (o.end) { if (vert) { hl(img, x, y + h - 1, w, idx(R, b - 2)); } else { const ex = o.end > 0 ? x + w - 1 : x; vl(img, ex, y, h, idx(R, b - (o.end > 0 ? 0 : 2))); } } }
// an angled timber (a brace, a strut, a pole) from (x0, y0) to (x1, y1), t thick; its upper edge (toward the light) lit, its lower edge dark,
// grain along it. Ends cut square unless o.cut0 / o.cut1 (a function (x, y) => keep). o.round: a pole (banded across its width)
export function strut(img, x0, y0, x1, y1, t, o = {}) { const R = o.R || WD, b = o.b ?? 3, seed = o.seed ?? 3, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  let nx = -uy, ny = ux; if (ny > 0 || (ny === 0 && nx < 0)) { nx = -nx; ny = -ny; }                        // n points up (toward the light)
  const lit = nx * 0.6 - ny * 0.8 > -0.2 ? 1 : 0, pad = t + 1, X0 = Math.floor(Math.min(x0, x1) - pad), X1 = Math.ceil(Math.max(x0, x1) + pad), Y0 = Math.floor(Math.min(y0, y1) - pad), Y1 = Math.ceil(Math.max(y0, y1) + pad);
  for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const px = x + 0.5 - x0, py = y + 0.5 - y0, a = px * ux + py * uy, c = px * nx + py * ny + t / 2;
    if (a < (o.ext0 ?? 0) || a > L + (o.ext1 ?? 0) || c < 0 || c >= t) continue; if (o.cut0 && !o.cut0(x, y)) continue; if (o.cut1 && !o.cut1(x, y)) continue;
    const lane = Math.floor(c); let tn = b;
    if (o.round) tn += cylTone(1 - (c / t));
    else { if (lane === t - 1) tn += lit ? 1 : 0; else if (lane === 0) tn -= 1; }
    tn += grain(Math.floor(a), t - 1 - lane, t, seed);
    img.px(x, y, idx(R, tn)); } }

// ---------------------------------------------------------------- iron
// a round bar, vertical: banded across its width (west dark, east lit), w 3 or 4
export function barV(img, x, y, h, w = 3, o = {}) { const R = o.R || I, b = o.b ?? 2; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone((i + 0.5) / w); if (j === 0 && o.top !== false) t += 1; img.px(x + i, y + j, idx(R, t)); } }
// a round bar, horizontal: banded top to bottom (top lit)
export function barH(img, x, y, w, h = 3, o = {}) { const R = o.R || I, b = o.b ?? 2; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone(1 - (j + 0.5) / h); if (i === w - 1 && o.rt !== false) t += 0; img.px(x + i, y + j, idx(R, t)); } }
// a flat strap (2..3 rows), lit along its top, a rivet every `pitch` (0 for none)
export function strap(img, x, y, w, o = {}) { const h = o.h ?? 2, R = o.R || I, b = o.b ?? 2, p = o.pitch ?? 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, b + (j === 0 ? 2 : j === h - 1 ? 0 : 1)));
  if (p) for (let i = o.p0 ?? 2; i < w - 1; i += p) { img.px(x + i, y + (h > 2 ? 1 : 0), idx(R, b + 3)); img.px(x + i + 1, y + (h > 2 ? 1 : 0), idx(R, b + 1)); } }
export function strapV(img, x, y, h, o = {}) { const w = o.w ?? 2, R = o.R || I, b = o.b ?? 2, p = o.pitch ?? 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, b + (i === w - 1 ? 2 : i === 0 ? 0 : 1) + (j === 0 ? 1 : 0)));
  if (p) for (let j = o.p0 ?? 2; j < h - 1; j += p) { img.px(x + (w > 2 ? 1 : 0), y + j, idx(R, b + 3)); img.px(x + (w > 2 ? 1 : 0), y + j + 1, idx(R, b)); } }
// a rivet or bolt head: 2 x 2, lit up and right
export function rivet(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); }
// a ring seen face-on (radius r), lit on its upper right
export function ring(img, cx, cy, r, R = I, b = 3, th = 1) { for (let y = Math.floor(cy - r - 1); y <= Math.ceil(cy + r + 1); y++) for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r + 0.5 || d < r + 0.5 - th) continue; const l = ((x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8) / Math.max(0.5, d); img.px(x, y, idx(R, b + (l > 0.45 ? 1 : l < -0.45 ? -1 : 0))); } }
// rust: a short run down from (x, y), bright at the source, darker as it thins
export function rustRun(img, x, y, len, o = {}) { for (let j = 0; j < len; j++) { const xx = x + (j > len * 0.55 && o.jog !== false ? (o.jog ?? 1) : 0); if (o.over !== false && !img.a(xx, y + j)) continue; img.px(xx, y + j, j < 2 ? RU[o.b ?? 2] : j < len * 0.6 ? RU[(o.b ?? 2) - 1] : RU[0]); if (o.w2 && j < len * 0.5) on(img, xx + 1, y + j, RU[1]); } }
// a chain of real links (s long), from (x0, y0) to (x1, y1) with a sag: faces (rings) and edges (bars) alternate, lit on the right
export function chain(img, x0, y0, x1, y1, o = {}) { const s = o.s ?? 5, sag = o.sag ?? 0, R = o.R || I, b = o.b ?? 3;
  const P0 = (t) => [lerp(x0, x1, t), lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag]; let L = 0; for (let k = 0; k < 64; k++) { const [ax, ay] = P0(k / 64), [bx, by] = P0((k + 1) / 64); L += Math.hypot(bx - ax, by - ay); }
  // sample by arc length so links stay one size round a deep swag
  const tab = [0]; for (let k = 0; k < 256; k++) { const [ax, ay] = P0(k / 256), [bx, by] = P0((k + 1) / 256); tab.push(tab[k] + Math.hypot(bx - ax, by - ay)); }
  const P = (q) => { const d = q * tab[256]; let k = 0; while (k < 255 && tab[k + 1] < d) k++; return P0((k + (d - tab[k]) / Math.max(1e-6, tab[k + 1] - tab[k])) / 256); }, n = Math.max(1, Math.round(L / (s - 1)));
  for (let k = 0; k < n; k++) { const [ax, ay] = P(k / n), [bx, by] = P((k + 1) / n), mx = (ax + bx) / 2, my = (ay + by) / 2, ang = Math.atan2(by - ay, bx - ax), ca = Math.cos(ang), sa = Math.sin(ang);
    if (k % 2 === 0) { // a face: an oval ring along the run, its hole dark
      const hw = s / 2 + 0.3, hh = Math.max(1.6, s * 0.36);
      for (let y = Math.floor(my - s); y <= Math.ceil(my + s); y++) for (let x = Math.floor(mx - s); x <= Math.ceil(mx + s); x++) { const dx = x + 0.5 - mx, dy = y + 0.5 - my, u = dx * ca + dy * sa, v = -dx * sa + dy * ca, e = (u / hw) ** 2 + (v / hh) ** 2, ei = (u / (hw - 1.3)) ** 2 + (v / Math.max(0.5, hh - 1.1)) ** 2;
        if (e > 1 || (ei < 1 && hh > 1.7)) continue; img.px(x, y, idx(R, b + (v < -0.3 ? 1 : v > 0.6 ? -1 : 0) + (dx > hw * 0.4 ? 1 : 0))); } }
    else { line(img, ax, ay, bx, by, idx(R, b + 1)); line(img, ax, ay + 1, bx, by + 1, idx(R, b - 1)); } } }
// a hook hanging from its eye at (x, y): an eye, a shank, a curl opening to the right; returns the curl's seat [x, y]
export function hook(img, x, y, o = {}) { const R = o.R || I, b = o.b ?? 3, L = o.len ?? 6;
  ring(img, x + 0.5, y + 1.5, 1.6, R, b); for (let j = 3; j < 3 + L; j++) { img.px(x, y + j, idx(R, b - 1)); img.px(x + 1, y + j, idx(R, b + 1)); }
  const cy = y + 3 + L + 2; for (let a = Math.PI * 0.05; a <= Math.PI * 1.1; a += 0.12) { const px = Math.round(x + 3 - Math.cos(a) * 3 - 0.2), py = Math.round(cy + Math.sin(a) * 2.6); img.px(px, py, idx(R, b + (a > 0.8 ? 0 : -1))); img.px(px, py + 1, idx(R, b - 1)); }
  img.px(x + 6, cy - 1, idx(R, b + 1)); img.px(x + 6, cy - 2, idx(R, b + 2)); return [x + 3, cy + 2]; }

// ---------------------------------------------------------------- rope
// a hemp rope along a polyline, w 1 or 2: the lay shows as short lit and dark ticks marching along it
export function rope(img, pts, o = {}) { const R = o.R || ST, b = o.b ?? 2, w = o.w ?? 1; let s = 0;
  for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0)));
    for (let k = (i ? 1 : 0); k <= n; k++, s++) { const x = Math.round(lerp(x0, x1, k / n)), y = Math.round(lerp(y0, y1, k / n)), steep = Math.abs(y1 - y0) > Math.abs(x1 - x0);
      if (w === 1) img.px(x, y, idx(R, b + ((s >> 1) % 2 ? 0 : 1)));
      else { const tw = (s % 3); if (steep) { img.px(x, y, idx(R, b + (tw === 0 ? 0 : -1))); img.px(x + 1, y, idx(R, b + (tw === 1 ? 0 : 1))); } else { img.px(x, y, idx(R, b + (tw === 0 ? 0 : 1))); img.px(x, y + 1, idx(R, b + (tw === 2 ? 0 : -1))); } } } } }
// a rope hung between two points with a sag (a catenary-ish curve sampled to points)
export function swag(x0, y0, x1, y1, sag, n = 16) { const p = []; for (let k = 0; k <= n; k++) { const t = k / n; p.push([lerp(x0, x1, t), lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag]); } return p; }

// ---------------------------------------------------------------- stone
// a block of rough-tooled gritstone: top arris lit, east face +1, foot and west face -1; pick-tooling in 2 px clusters, a weathered patch, grit
// catching the light high on the face. o.chips: corner losses ('tl','tr','bl','br' each 0..3 px). o.claws: the block is clawed later by the caller.
export function grit(img, x, y, w, h, o = {}) { const R = o.R || GS, b = o.b ?? 4, seed = o.seed ?? 3;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b;
    if (j === 0 && o.top !== false) t += 2; else if (j === 1 && o.top !== false && h > 6) t += 0; else if (i === w - 1 && o.rt !== false) t += 1;
    if (j === h - 1 && o.foot !== false) t -= 1; else if (i === 0 && o.lf !== false) t -= 1;
    if (j > 0 && j < h - 1 && i > 0 && i < w - 1) { const cx = (i + (j % 2) * 2) >> 1, cy = j >> 1, hv = H(cx + x, cy + y, seed);
      if (hv < 0.14) t -= 1; else if (hv > 0.93 && j < h * 0.5) t += 1;
      if (o.patch !== false && H(Math.floor((i + x) / 9), Math.floor((j + y) / 7), seed + 5) < 0.22) t -= 1; }
    img.px(x + i, y + j, idx(R, t)); }
  const ch = o.chips || {}; const cut = (cx, cy, n, dx, dy) => { for (let k = 0; k < n; k++) for (let m = 0; m < n - k; m++) img.px(cx + dx * m, cy + dy * k, 0); };
  if (ch.tl) cut(x, y, ch.tl, 1, 1); if (ch.tr) cut(x + w - 1, y, ch.tr, -1, 1); if (ch.bl) cut(x, y + h - 1, ch.bl, 1, -1); if (ch.br) cut(x + w - 1, y + h - 1, ch.br, -1, -1);
  // re-light the chipped arrises: the new top edge of a lost corner catches the light
  if (ch.tr) for (let k = 0; k < ch.tr; k++) on(img, x + w - 1 - ch.tr + k, y + k + 1, idx(R, b + 1));
  if (ch.tl) for (let k = 0; k < ch.tl; k++) on(img, x + ch.tl - k, y + k + 1, idx(R, b + 1)); }
// a joint line between blocks (recessed: dark, with the lower block's arris lit under it)
export function joint(img, x, y, w, vert = false) { if (vert) { for (let j = 0; j < w; j++) { on(img, x, y + j, GS[1]); dk(img, x + 1, y + j, 1); } } else for (let i = 0; i < w; i++) { on(img, x + i, y, GS[1]); } }

// ---------------------------------------------------------------- the beasts' marks
// a set of n claw furrows raked from (x, y) along `ang` (radians, screen y down), each about `len` long and `gap` apart, fanned a little.
// Each furrow: a pit where the claw went in, a dark core, the wall facing the light lit (fresh: pale stone or wood), a thinning tail.
export function claws(img, x, y, o = {}) { const n = o.n ?? 4, len = o.len ?? 16, gap = o.gap ?? 3, ang = o.ang ?? 1.35, seed = o.seed ?? 5, fan = o.fan ?? 0.05, curve = o.curve ?? 0.15, fresh = o.fresh ?? 2, w2 = o.w2 ?? true;
  const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, litSide = (nx * 0.6 - ny * 0.8) > 0 ? -1 : 1;          // the side away from the light shows its lit wall
  const cuts = [];
  for (let k = 0; k < n; k++) { const off = (k - (n - 1) / 2) * gap, a = ang + (k - (n - 1) / 2) * fan, vx = Math.cos(a), vy = Math.sin(a), mid = 1 - Math.abs(k - (n - 1) / 2) / n;
    const L = Math.round(len * (0.72 + 0.28 * mid) * (0.9 + 0.2 * H(k, seed, 1))), sx = x + nx * off + vx * (1 - mid) * 3, sy = y + ny * off + vy * (1 - mid) * 3;
    for (let s = 0; s <= L; s++) { const t = s / L, bend = curve * s * t, px = Math.round(sx + vx * s + nx * bend), py = Math.round(sy + vy * s + ny * bend); if (!img.a(px, py)) continue;
      const base = img.get(px, py); cuts.push([px, py, o.dark ?? (t > 0.12 && t < 0.5 ? DP[1] : step(base, -2))]);
      const lx = Math.round(px + nx * litSide), ly = Math.round(py + ny * litSide); if (t > 0.04 && t < 0.88 && img.a(lx, ly)) cuts.push([lx, ly, o.lip ? (t < 0.7 ? o.lip : step(o.lip, -1)) : step(base, t < 0.7 ? fresh : 1), 1]);
      if (w2 && t > 0.16 && t < 0.55) { const qx = Math.round(px - nx * litSide), qy = Math.round(py - ny * litSide); if (img.a(qx, qy)) cuts.push([qx, qy, step(img.get(qx, qy), -1), 2]); } }
    const px = Math.round(sx), py = Math.round(sy); if (img.a(px, py) && o.pit !== false) cuts.push([px, py, DP[0]]); }
  // the lips first, then the shadow edges, then the cores, so a neighbour's lip never paints over a core
  for (const pass of [2, 1, undefined]) for (const c of cuts) if (c[3] === pass) img.px(c[0], c[1], c[2]); }
// gnawing: a scalloped bite out of an edge (going transparent) with tooth scrapes fanned round it (pairs of short grooves)
export function gnaw(img, cx, cy, r, o = {}) { const seed = o.seed ?? 7, dir = o.dir ?? -1; // dir: -1 the bite is out of the top edge, 1 the bottom, 2 the right, -2 the left
  for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), rr = r * (0.82 + 0.18 * Math.abs(Math.sin(a * 3 + seed))); if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < rr) img.px(x, y, 0); }
  for (let y = Math.floor(cy - r - 3); y <= cy + r + 3; y++) for (let x = Math.floor(cx - r - 3); x <= cx + r + 3; x++) { if (!img.a(x, y)) continue; const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d < r + 1.6) img.px(x, y, step(img.get(x, y), o.pale ?? 1)); }
  for (let k = 0; k < (o.n ?? 4); k++) { const a = (Math.abs(dir) === 1 ? Math.PI / 2 * dir : dir > 0 ? 0 : Math.PI) + (H(k, seed, 2) - 0.5) * 2.2, x0 = cx + Math.cos(a) * (r + 1), y0 = cy + Math.sin(a) * (r + 1), L = 2 + Math.floor(H(k, seed, 3) * 3);
    for (let s = 0; s < L; s++) { const px = Math.round(x0 + Math.cos(a) * s), py = Math.round(y0 + Math.sin(a) * s); if (img.a(px, py)) img.px(px, py, step(img.get(px, py), -2)); const qx = Math.round(px - Math.sin(a) * 2), qy = Math.round(py + Math.cos(a) * 2); if (img.a(qx, qy)) img.px(qx, qy, step(img.get(qx, qy), -2)); } } }

// ---------------------------------------------------------------- straw
// loose straw in a heap from x0 to x1 standing on yb, `hm` high: a dark matted body, stalks laid across it in strokes 3..7 long (the upper
// ones lit), a few stalks standing proud of the heap. prof(u) shapes the heap.
export function straw(img, x0, x1, yb, hm, o = {}) { const seed = o.seed ?? 4, prof = o.prof || ((u) => Math.pow(Math.sin(Math.PI * cl(u, 0, 1)), 0.7)), R = o.R || ST, b = o.b ?? 2, W = x1 - x0, tops = [];
  for (let x = x0; x <= x1; x++) { const u = (x - x0 + 0.5) / (W + 1), hh = Math.max(1, Math.round(hm * prof(u) * (0.85 + 0.3 * H(x >> 1, seed, 1)))); tops.push(hh);
    for (let j = 0; j < hh; j++) { const v = j / hh, hv = H((x + (j % 3)) >> 1, j >> 1, seed + 1); img.px(x, yb - j, idx(R, b - 1 + (v > 0.6 ? 1 : 0) + (hv < 0.2 ? -1 : 0) + (v > 0.85 && hv > 0.5 ? 1 : 0))); } }
  const n = Math.round(W * hm / (o.density ?? 5));
  for (let k = 0; k < n; k++) { const xx = x0 + Math.floor(H(k, seed, 3) * (W + 1)), hh = tops[xx - x0] || 1, v = Math.pow(H(k, seed, 4), 0.6), sy = yb - Math.floor(v * hh), a = (H(k, seed, 5) - 0.5) * (o.spread ?? 1.4) + (H(k, seed, 9) < 0.5 ? 0 : Math.PI), L = 3 + Math.floor(H(k, seed, 6) * 5), lit = v > 0.55;
    for (let s = 0; s < L; s++) { const px = Math.round(xx + Math.cos(a) * s), py = Math.round(sy - Math.abs(Math.sin(a)) * s * 0.5); if (px < x0 - 2 || px > x1 + 2 || py > yb) continue; img.px(px, py, idx(R, b + (lit ? (s < L - 1 ? 2 : 1) : 0) + (H(k, seed, 7) > 0.8 ? 1 : 0))); } }
  // stalks standing proud of the top
  for (let k = 0; k < (o.proud ?? Math.round(W / 6)); k++) { const xx = x0 + 2 + Math.floor(H(k, seed, 13) * (W - 3)), top = yb - (tops[xx - x0] || 1), L = 2 + Math.floor(H(k, seed, 14) * 4), lean = H(k, seed, 15) < 0.5 ? -1 : 1;
    for (let s = 0; s < L; s++) img.px(xx + (s > 1 ? lean * Math.floor((s - 1) / 2 + 0.5) : 0), top - s, idx(R, b + (s === L - 1 ? 1 : 2))); }
  return tops; }
// a few loose stalks lying flat on the floor line yb between x0 and x1 (strewn: one stroke at a time, never a dotted line)
export function strew(img, x0, x1, yb, n, seed = 6, R = ST, b = 2) { for (let k = 0; k < n; k++) { const x = x0 + Math.floor(H(k, seed, 1) * (x1 - x0)), L = 3 + Math.floor(H(k, seed, 2) * 5), up = H(k, seed, 3) < 0.35 ? 1 : 0;
  for (let s = 0; s < L; s++) img.px(x + s, yb - (up && s >= L - 2 ? 1 : 0), idx(R, b + (s === 0 ? 0 : 1) + (H(k, seed, 4) > 0.7 ? 1 : 0))); } }

// ---------------------------------------------------------------- the spoked wheel
// a wheel seen side-on (its face): an iron tyre, felloes (a joint every two spokes), n spokes tapering from a turned nave, iron nave
// hoops, the axle-tree cap and linchpin. Lit from the upper right in hard bands. Gaps between spokes are left clear (what is behind shows).
export function wheel(img, cx, cy, r, o = {}) { const n = o.n ?? 12, ty = o.tyre ?? 2, fw = o.felloe ?? 3, rn = o.nave ?? Math.max(4, Math.round(r * 0.24)), ph = o.ph ?? 0.13, seed = o.seed ?? 2, R = o.R || WD, b = o.b ?? 3, Rs = o.Rs || R, bs = o.bs ?? b;
  const L = (dx, dy, d) => (dx * 0.6 - dy * 0.8) / Math.max(0.5, d);
  for (let y = Math.floor(cy - r - 1); y <= Math.ceil(cy + r + 1); y++) for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r + 0.35) continue; const l = L(dx, dy, d), a = Math.atan2(dy, dx);
    if (d > r - ty) { // the iron tyre: its outer row catches the light on the upper right, its inner row in shade; nail heads every so often
      let t = 3 + (l > 0.55 ? 1 : l < -0.5 ? -1 : 0) + (d > r - 0.65 && l > 0.8 ? 1 : 0); if (d <= r - ty + 1 && ty > 1) t -= 1; img.px(x, y, idx(I, t)); continue; }
    if (d > r - ty - fw) { // the felloe: wood banded by the light, its inner edge dark, a joint every two spokes
      const seg = ((a - ph) / (Math.PI * 2) * n / 2 % 1 + 1) % 1, nearJ = Math.min(seg, 1 - seg) * (Math.PI * 2 / (n / 2)) * d;
      let t = b + (l > 0.5 ? 1 : l < -0.45 ? -1 : 0); if (d <= r - ty - fw + 1) t -= 1; if (nearJ < 0.6) t = b - 2; img.px(x, y, idx(R, t)); continue; }
    if (d > rn) { // a spoke: nearest of n, tapering from the nave (2.2 wide) to the felloe (1.5 wide); its side toward the light lit
      const k = Math.round((a - ph) / (Math.PI * 2) * n), sa = ph + k * Math.PI * 2 / n, sx = Math.cos(sa), sy = Math.sin(sa), px = -sy, py = sx, off = dx * px + dy * py, along = dx * sx + dy * sy, hw = lerp(1.25, 0.8, (along - rn) / (r - rn));
      if (Math.abs(off) > hw || along < 0) continue; const facing = (px * 0.6 - py * 0.8) * Math.sign(off); let t = bs + (Math.abs(off) > hw - 0.9 ? (facing > 0.15 ? 1 : facing < -0.15 ? -1 : 0) : 0);
      if (along < rn + 2.2) t -= 1; img.px(x, y, idx(Rs, t)); continue; }
    // the nave: an iron hoop round its face, the turned wood, the axle cap (iron) and its linchpin
    let c; if (d > rn - 1.2) c = idx(I, 2 + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0)); else if (d > 2.6) c = idx(R, b + (l > 0.35 ? 1 : l < -0.35 ? -1 : 0) + (d < rn - 2.4 && l < 0 ? -1 : 0)); else c = idx(I, 2 + (l > 0.3 ? 2 : l < -0.3 ? 0 : 1)); img.px(x, y, c); }
  img.px(Math.round(cx), Math.round(cy), I[0]); if (rn >= 5) { img.px(Math.round(cx) + 1, Math.round(cy) - 1, I[4]); }
  // nail heads on the tyre at each felloe joint
  for (let k = 0; k < n / 2; k++) { const a = ph + (k + 0.5) * Math.PI * 2 / (n / 2) - Math.PI * 2 / n * 0.5, x = Math.round(cx + Math.cos(a) * (r - ty / 2 - 0.3) - 0.5), y = Math.round(cy + Math.sin(a) * (r - ty / 2 - 0.3) - 0.5); if (img.a(x, y)) img.px(x, y, I[1]); } }

// ---------------------------------------------------------------- the bell (the castle's device)
// a bronze bell hung by its crown at (cx, y): canons, crown, shoulder, waist, sound bow and lip; a cast band at the shoulder; the clapper's
// ball just showing under the lip. h tall to the lip, w across the lip.
export function bell(img, cx, y, w, h, o = {}) { const R = o.R || BZ, b = o.b ?? 3, hw = w / 2;
  const prof = [[3, 0.4], [4, 0.56], [6, 0.66], [Math.round(h * 0.55), 0.68], [Math.round(h * 0.78), 0.82], [h - 2, 1], [h, 1]];
  const half = (j) => { for (let k = 0; k + 1 < prof.length; k++) { const [ya, a] = prof[k], [yb2, bb] = prof[k + 1]; if (j >= ya && j <= yb2) return hw * (yb2 === ya ? bb : lerp(a, bb, (j - ya) / (yb2 - ya))); } return 0; };
  for (let j = 3; j <= h; j++) { const hh = half(j), x0 = Math.round(cx - hh), x1 = Math.round(cx + hh); for (let x = x0; x < x1; x++) { let t = b + cylTone((x - x0 + 0.5) / (x1 - x0)); if (j === 3) t += 1; img.px(x, y + j, idx(R, t)); } }
  for (let x = Math.round(cx - hw * 0.32); x < Math.round(cx + hw * 0.32); x++) for (let j = 0; j < 3; j++) img.px(x, y + j, idx(R, b - 1 + (j === 0 ? 1 : 0) + (x >= Math.round(cx + hw * 0.32) - 1 ? 1 : 0)));
  if (h >= 12) for (let x = Math.round(cx - hw * 0.66) + 1; x < Math.round(cx + hw * 0.66); x++) { on(img, x, y + 7, step(img.get(x, y + 7), -1)); if ((x & 1) === 0) on(img, x, y + 8, step(img.get(x, y + 8), 1)); on(img, x, y + 9, step(img.get(x, y + 9), -1)); }
  for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { if (h >= 10) on(img, x, y + h - 3, step(img.get(x, y + h - 3), 1)); on(img, x, y + h, step(img.get(x, y + h), -2)); }
  const cb = o.clapper ?? 2; if (cb) { rc(img, Math.round(cx) - 1, y + h + 1, 3, cb, I[2]); img.px(Math.round(cx) + 1, y + h + 1, I[3]); } }

// ---------------------------------------------------------------- the pulley
// a sheave block hung from (cx, y): an iron-bound wooden shell, the sheave's rim showing at its throat, the pin; returns its throat [x, y]
export function block(img, cx, y, o = {}) { const w = o.w ?? 7, h = o.h ?? 10, x = Math.round(cx - w / 2);
  ring(img, cx, y + 1, 1.5, I, 3); for (let j = 0; j < h; j++) { const e = j < 2 || j > h - 3 ? 1 : 0; for (let i = e; i < w - e; i++) img.px(x + i, y + 3 + j, idx(WD, 3 + (i === w - 1 - e ? 1 : i === e ? -1 : 0) + (j === 0 ? 1 : 0))); }
  vl(img, Math.round(cx), y + 4, h - 2, WD[1]); strap(img, x, y + 3 + (h >> 1), w, { h: 1, b: 3 }); rivet(img, Math.round(cx) - 1, y + 3 + (h >> 1) - 1); return [Math.round(cx), y + 3 + h]; }
// a sheave seen face-on (the wheel in a block or at a jib head): a grooved rim, a web, a pin
export function sheave(img, cx, cy, r, o = {}) { for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r + 0.3) continue; const l = (dx * 0.6 - dy * 0.8) / Math.max(0.5, d);
  img.px(x, y, d > r - 1.2 ? idx(I, 3 + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0)) : d > r - 2.2 ? I[1] : d > 1.6 ? idx(o.R || WD, (o.b ?? 3) + (l > 0.3 ? 1 : l < -0.3 ? -1 : 0)) : I[d < 0.8 ? 4 : 2]); } }

// ---------------------------------------------------------------- a lantern of horn and iron (unlit: dark panes; lit: warm panes, a flame)
// x, y the top of its ring; w x h body; returns the flame point (or null)
export function lantern(img, cx, y, o = {}) { const w = o.w ?? 9, h = o.h ?? 12, lit = o.lit !== false, x = Math.round(cx - w / 2);
  ring(img, cx, y + 1, 1.6, I, 3);
  for (let j = 0; j < 3; j++) for (let i = 1 + (2 - j); i < w - 1 - (2 - j); i++) img.px(x + i, y + 3 + j, idx(I, 2 + (j === 0 ? 1 : 0) + (i > w / 2 ? 1 : 0)));   // the pierced cap
  box(img, x, y + 6, w, 2, I, 2, { hi: 1 });
  for (let j = 0; j < h - 4; j++) for (let i = 0; i < w; i++) { const fr = i === 0 || i === w - 1 || i === (w >> 1); let c;
    if (fr) c = idx(I, 2 + (i === w - 1 ? 1 : i === 0 ? -1 : 0)); else if (lit) { const u = j / (h - 4), core = Math.abs(i - w / 2 + 0.5) < 1.6 && u > 0.35 && u < 0.8; c = core ? GL[3] : u < 0.25 || i === 1 ? GL[1] : GL[2]; } else c = j < 2 ? DP[2] : i > w / 2 ? DP[2] : DP[1];
    img.px(x + i, y + 8 + j, c); }
  box(img, x, y + 4 + h, w, 2, I, 2, { hi: 1 }); for (let i = 2; i < w - 2; i++) img.px(x + i, y + 6 + h, I[1]);
  return lit ? [Math.round(cx), y + 8 + Math.round((h - 4) * 0.62)] : null; }
// a view of img moved by (dx, dy): paint in the piece's own frame and land it lower or further over (helpers only use px, get, a, in, w, h)
export function moved(img, dx, dy) { return { w: img.w - dx, h: img.h - dy, px: (x, y, c) => img.px(x + dx, y + dy, c), get: (x, y) => img.get(x + dx, y + dy), a: (x, y) => img.a(x + dx, y + dy), in: (x, y) => img.in(x + dx, y + dy), blit: (s, x, y, o) => img.blit(s, x + dx, y + dy, o) }; }
// wicker: woven rods over upright stakes; each course (2 rows) passes in front of one stake and behind the next, so the lit 3 px weaver
// clusters alternate course by course (a weave, never a checker of single pixels). prof(j) -> [x0, x1] for row j (a belly or a taper)
export function wicker(img, x, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, p = o.pitch ?? 4, prof = o.prof || (() => [0, w]);
  for (let j = 0; j < h; j++) { const [a0, a1] = prof(j); for (let i = a0; i < a1; i++) { const course = j >> 1, ph = ((i - a0 + (course % 2) * (p >> 1)) % p + p) % p, u = (i - a0 + 0.5) / (a1 - a0);
    let t = b + (ph === 0 ? -2 : ph === p - 1 ? 0 : 1) + (j % 2 ? -1 : 0) + (u > 0.72 ? 1 : u < 0.2 ? -1 : 0); img.px(x + i, y + j, idx(R, t)); } } }
// a net slung between x0 and x1: top(x) the head rope, bot(x) the foot rope (the belly hangs in a swag); an open diamond lattice of
// 1 px twine at pitch p (front twine lit, back twine dark), 2 px knots where they cross; hole(x, y) true leaves a torn gap
export function net(img, x0, x1, top, bot, o = {}) { const p = o.p ?? 6, R = o.R || ST, hole = o.hole || (() => false), D = o.depth ?? 12;
  for (let x = x0; x <= x1; x++) { const t0 = top(x), t1 = bot(x); for (let y = Math.ceil(t0) + 1; y < Math.floor(t1); y++) { if (hole(x, y)) continue; const v = (y - t0) / Math.max(1, t1 - t0), yy = Math.round(v * D * (t1 - t0) / Math.max(1, D)),
    a = ((x + yy) % p + p) % p, b = ((x - yy) % p + p) % p; if (a === 0 && b === 0) { img.px(x, y, R[3]); img.px(x + 1, y, R[2]); } else if (a === 0) img.px(x, y, R[3]); else if (b === 0) img.px(x, y, R[1]); } }
  for (let x = x0; x <= x1; x++) { if (!hole(x, Math.round(top(x)))) { img.px(x, Math.round(top(x)), R[(x >> 1) % 2 ? 3 : 4]); img.px(x, Math.round(top(x)) + 1, R[2]); } if (!hole(x, Math.round(bot(x)))) img.px(x, Math.round(bot(x)), R[(x >> 1) % 2 ? 2 : 3]); } }
